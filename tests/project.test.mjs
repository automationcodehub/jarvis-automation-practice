import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { access, readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { modules } from '../js/catalog.js';
import { explorerEntries } from '../js/explorer-registry.js';
import { createMockApi } from '../js/mock-api.js';
import { testingModules } from '../js/testing-catalog.js';
import { startPreview } from '../tools/preview.mjs';

const root = new URL('../', import.meta.url);
const file = name => new URL(name, root);
// Fetch's UTF-8 decoder strips a BOM before response.json() parses a fixture.
const fixture = async name => JSON.parse(new TextDecoder().decode(await readFile(file('data/' + name))));
const request = (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(4000) });

test('all project JavaScript parses', async () => {
  const files = ['playwright.config.mjs', 'tests/project.test.mjs'];
  for (const folder of ['js', 'tools', 'tests/browser']) {
    for (const name of await readdir(file(folder))) {
      if (/\.[cm]?js$/.test(name)) files.push(folder + '/' + name);
    }
  }
  for (const name of files) {
    execFileSync(process.execPath, ['--check', fileURLToPath(file(name))], { stdio: 'pipe' });
  }
});

test('all fixtures parse and the practice, audit and logo records agree with their consumers', async () => {
  for (const name of await readdir(file('data'))) {
    if (name.endsWith('.json')) await fixture(name);
  }
  const { records } = await fixture('practice-sample.json');
  assert.ok(records.length >= 2);
  assert.equal(new Set(records.map(record => record.id)).size, records.length);
  for (const { id, name, status } of records) {
    assert.ok(Number.isSafeInteger(id) && id > 0);
    assert.ok(name.trim());
    assert.ok(['Active', 'Paused'].includes(status));
  }
  const logos = await fixture('logo-sources.json');
  const linkAudit = await fixture('explorer-link-audit.json');
  const releaseAudit = await fixture('explorer-release-audit.json');
  assert.ok(Object.keys(linkAudit.records).length > 0);
  assert.equal(Object.keys(releaseAudit.records).length, releaseAudit.checked);
  for (const logo of Object.values(logos)) {
    assert.ok(logo.path.startsWith('./assets/logos/'));
    assert.equal(new URL(logo.sourceUrl).protocol, 'https:');
    await access(file(logo.path));
  }
  for (const { logo } of explorerEntries) {
    if (logo) assert.ok(Object.values(logos).some(source => source.path === logo.path));
  }
});

test('catalog identifiers and course lesson bindings are consistent', () => {
  assert.equal(modules.length, 11);
  assert.equal(new Set(modules.map(module => module.id)).size, modules.length);
  assert.equal(testingModules.length, 7);
  for (const { courses } of testingModules) {
    assert.equal(new Set(courses.map(course => course.id)).size, courses.length);
    for (const { topics, published } of courses) {
      assert.equal(new Set(topics.map(topic => topic.href)).size, topics.length);
      assert.deepEqual(published, topics.filter(topic => topic.lesson));
    }
  }
  assert.equal(new Set(explorerEntries.map(item => item.id)).size, explorerEntries.length);
});

test('mock API validates requests and keeps mock sessions independent', async () => {
  const { records } = await fixture('practice-sample.json');
  const api = createMockApi(records);
  const token = 'Bearer jarvis-demo-token';
  const body = JSON.stringify({ name: 'Phase 1', status: 'Active' });
  assert.deepEqual(api({ method: 'GET', path: '/records' }), { status: 200, body: records });
  assert.equal(api({ method: 'POST', path: '/records', body }).status, 401);
  assert.equal(api({ method: 'POST', path: '/records', token, body: '{' }).status, 400);
  assert.equal(api({ method: 'POST', path: '/records', token, body: '{}' }).status, 422);
  const created = api({ method: 'POST', path: '/records', token, body });
  assert.equal(created.status, 201);
  const path = '/records/' + created.body.id;
  assert.equal(api({ method: 'PATCH', path, token, body: '{"status":"Paused"}' }).body.status, 'Paused');
  assert.equal(api({ method: 'DELETE', path, token }).status, 204);
  assert.equal(api({ method: 'GET', path }).status, 404);
  assert.deepEqual(createMockApi(records)({ method: 'GET', path: '/records' }).body, records);
});

for (const prefix of ['', '/jarvis-automation-practice']) {
  test(`HTTP routes work at ${prefix || '/'} and the listener closes`, async t => {
    const preview = await startPreview({ port: 0, prefix });
    let closed = false;
    t.after(() => closed ? undefined : preview.close());
    const paths = {
      '': 'text/html',
      'index.html': 'text/html',
      'js/app.js': 'text/javascript',
      'assets/styles.css': 'text/css',
      'assets/logos/git.svg': 'image/svg+xml',
      'data/practice-sample.json': 'application/json',
      'frames/outer.html': 'text/html',
      'frames/inner.html': 'text/html',
      'frames/window.html': 'text/html'
    };
    for (const [path, type] of Object.entries(paths)) {
      const response = await request(preview.url + path);
      assert.equal(response.status, 200, path);
      assert.equal(response.headers.get('content-type').split(';')[0], type);
      assert.ok((await response.text()).length > 0, path);
    }
    const head = await request(preview.url, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    const missing = await request(preview.url + 'assets/missing-practice-page.html');
    assert.equal(missing.status, 404);
    await missing.text();
    const unsupported = await request(preview.url, { method: 'POST' });
    assert.equal(unsupported.status, 405);
    assert.equal(unsupported.headers.get('allow'), 'GET, HEAD');
    await unsupported.text();
    await preview.close();
    closed = true;
    const rebound = await startPreview({ port: Number(new URL(preview.url).port) });
    await rebound.close();
  });
}

test('default preview falls back when 8000 is busy and explicit ports fail clearly', async t => {
  try {
    const occupied = await startPreview({ port: 8000 });
    t.after(() => occupied.close());
  } catch (error) {
    if (error.code !== 'EADDRINUSE') throw error;
  }
  const preview = await startPreview();
  t.after(() => preview.close());
  assert.equal(preview.usedFallback, true);
  assert.notEqual(new URL(preview.url).port, '8000');
  const response = await request(preview.url);
  assert.equal(response.status, 200);
  await response.text();
  await assert.rejects(startPreview({ port: 8000 }), { code: 'EADDRINUSE' });
  const child = spawn(process.execPath, ['tools/preview.mjs', '--port', '8000'], {
    cwd: fileURLToPath(root)
  });
  let stderr = '';
  child.stderr.on('data', chunk => { stderr += chunk; });
  const [exitCode] = await once(child, 'close');
  assert.equal(exitCode, 1);
  assert.match(stderr, /requested port is in use.*--port 0/);
});

test('CLI starts on a free port and releases it when stopped', { timeout: 10000 }, async t => {
  const child = spawn(process.execPath, ['tools/preview.mjs', '--port', '0'], {
    cwd: fileURLToPath(root),
    signal: t.signal
  });
  const closed = once(child, 'close');
  let stdout = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => { stdout += chunk; });
  t.after(() => { if (child.exitCode === null && child.signalCode === null) child.kill(); });
  const url = await Promise.race([
    new Promise(resolve => child.stdout.on('data', () => {
      const match = stdout.match(/http:\/\/127\.0\.0\.1:\d+\//);
      if (match) resolve(match[0]);
    })),
    closed.then(([code]) => { throw new Error(`Preview exited early with code ${code}`); })
  ]);
  const response = await request(url);
  assert.equal(response.status, 200);
  await response.text();
  child.kill('SIGTERM');
  const [exitCode] = await closed;
  // Windows child.kill terminates the process directly. POSIX delivers the signal handler.
  if (process.platform !== 'win32') {
    assert.equal(exitCode, 0);
    assert.match(stdout, /Jarvis preview stopped/);
  }
  const rebound = await startPreview({ port: Number(new URL(url).port) });
  await rebound.close();
});
