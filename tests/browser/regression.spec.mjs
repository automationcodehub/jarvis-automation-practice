import { test as base, expect } from '@playwright/test';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { modules } from '../../js/catalog.js';
import { hubCatalog } from '../../js/hub-catalog.js';
import { testingModules } from '../../js/testing-catalog.js';
import { automationCourses } from '../../js/automation-catalog.js';
import { automationIndex } from '../../js/automation-pages.js';
import { studioHref, studioLessons, studioSupports } from '../../js/studio-lessons.js';
import { explorerEntries } from '../../js/explorer-registry.js';
import { startPreview } from '../../tools/preview.mjs';

const test = base.extend({
  previewUrl: [async ({}, use) => {
    const packagePath = process.env.JARVIS_PAGES_ROOT;
    const root = packagePath ? pathToFileURL(resolve(packagePath) + sep) : undefined;
    const preview = await startPreview({ port: 0, prefix: '/jarvis-automation-practice', root });
    try {
      await use(preview.url);
    } finally {
      await preview.close();
    }
  }, { scope: 'worker' }],
  visit: async ({ page, previewUrl }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', response => {
      if (new URL(response.url()).origin === new URL(previewUrl).origin && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    page.on('requestfailed', request => {
      const failure = request.failure()?.errorText;
      if (new URL(request.url()).origin === new URL(previewUrl).origin && failure !== 'net::ERR_ABORTED') {
        errors.push(`${failure} ${request.url()}`);
      }
    });
    await use(async route => {
      await page.goto(previewUrl + route);
      await expect(page.locator('#view')).toHaveAttribute('data-route', route.slice(1));
      await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
    });
    expect(errors).toEqual([]);
  }
});

const mainHeading = page => page.getByRole('main').getByRole('heading', { level: 1 });
const axeScript = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

test('accessibility audit of the hub, courses, and labs', async ({ page, visit }) => {
  test.setTimeout(240000);
  const course = automationCourses.find(studioSupports);
  const routes = [
    ...hubRoutes.map(([route]) => route),
    ...modules.map(module => '#' + module.id),
    '#learn/programming/javascript/values-and-variables',
    '#testing/automation',
    studioHref(course, studioLessons[0], 'practice')
  ];
  const failures = [];
  for (const route of routes) {
    await visit(route);
    if (!await page.evaluate(() => Boolean(window.axe))) await page.addScriptTag({ path: axeScript });
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
      });
      return result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }));
    });
    if (violations.length) failures.push({ route, violations });
  }
  expect(failures).toEqual([]);
});

test('Explorer notes download contains the official Extent Reports repository', async ({ page, visit }) => {
  const entry = explorerEntries.find(item => item.id === 'extent');
  await visit(entry.href);
  const pending = page.waitForEvent('download');
  await page.locator('#explorer-notes').click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('jarvis-explorer-extent.md');
  expect(await readFile(await download.path(), 'utf8')).toContain(entry.website);
});

test('topic, course and Studio notes contain their authored material', async ({ page, visit }) => {
  test.setTimeout(90000);
  const automation = automationCourses.find(studioSupports);
  const testing = testingModules.flatMap(track => track.courses).find(course => course.published.length);
  const topic = testing.published[0];
  const lesson = studioLessons[0];
  const cases = [
    ['#learn/programming/javascript/values-and-variables', 'hub-notes', '.txt', /values and variables/i],
    [testing.href + '?section=downloads', 'testing-course-notes', '.md', testing.title],
    [topic.href, 'testing-download-notes', '.md', topic.title],
    [automation.href + '?section=notes', 'automation-download', '.md', automation.title],
    [studioHref(automation, lesson, 'notes'), 'studio-download', '.md', lesson.title]
  ];
  for (const [route, buttonId, extension, content] of cases) {
    await visit(route);
    const pending = page.waitForEvent('download');
    await page.getByTestId(buttonId).click();
    const download = await pending;
    expect(download.suggestedFilename()).toMatch(/^jarvis-/);
    expect(download.suggestedFilename().endsWith(extension)).toBe(true);
    const notes = await readFile(await download.path(), 'utf8');
    if (typeof content === 'string') expect(notes).toContain(content);
    else expect(notes).toMatch(content);
  }
});

async function checkWidth(page, route) {
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width, route + ' horizontal document overflow').toBeLessThanOrEqual(page.viewportSize().width + 1);
}

for (const module of modules) {
  test(`lab renders and fits: ${module.title}`, async ({ page, visit }) => {
    await visit('#' + module.id);
    await expect(mainHeading(page)).toHaveText(module.title);
    await expect(page.locator('#practice > section').first()).toBeVisible();
    await checkWidth(page, module.id);
  });
}

const hubRoutes = [
  ['#dashboard', /IT Learning &\s*Practice Hub/],
  ['#lab', /Automation\s*Practice Lab/],
  ['#explorer', 'Technology Explorer'],
  ['#my-learning', 'My learning'],
  ['#search?q=javascript', 'Search the hub'],
  ['#category/testing', 'Software Testing']
];

for (const [route, title] of hubRoutes) {
  test(`hub view renders and fits: ${title}`, async ({ page, visit }) => {
    await visit(route);
    await expect(mainHeading(page)).toHaveText(title);
    await checkWidth(page, route);
  });
}

test('dashboard catalog, mobile navigation and persistent theme', async ({ page, visit, colorScheme }) => {
  await visit('#dashboard');
  await expect(page.locator('.hub-category-card')).toHaveCount(hubCatalog.length);
  const sidebar = page.getByTestId('sidebar-toggle');
  const mobile = page.viewportSize().width <= 700;
  await expect(sidebar).toHaveAttribute('aria-expanded', String(!mobile));
  await sidebar.click();
  await expect(sidebar).toHaveAttribute('aria-expanded', String(mobile));
  if (mobile) {
    await expect(page.locator('.brand')).toBeFocused();
    const toolbar = await page.locator('.toolbar').boundingBox();
    const navigation = await page.locator('#sidebar').boundingBox();
    expect(navigation.y).toBeGreaterThanOrEqual(toolbar.y + toolbar.height - 1);
    await page.keyboard.press('Escape');
    await expect(sidebar).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toBeFocused();
  }
  const theme = await page.locator('html').getAttribute('data-theme');
  expect(theme).toBe(colorScheme);
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');
  await checkWidth(page, 'dashboard with alternate theme');
});

test('keyboard navigation reaches main content and announces sidebar state', async ({ page, visit }) => {
  await visit('#dashboard');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/#dashboard$/);

  const sidebar = page.getByRole('button', { name: 'Toggle sidebar' });
  const expanded = await sidebar.getAttribute('aria-expanded');
  await sidebar.focus();
  await page.keyboard.press('Enter');
  await expect(sidebar).toHaveAttribute('aria-expanded', String(expanded === 'false'));
});

for (const track of testingModules) {
  test(`testing track and published routes: ${track.title}`, async ({ page, visit }) => {
    test.setTimeout(90000);
    await visit(track.href);
    await expect(mainHeading(page)).toHaveText(track.title);
    if (track.id === 'automation') {
      await expect(page.getByTestId('automation-tool')).toBeVisible();
    } else {
      await expect(page.getByTestId('testing-course-cards').locator('a')).toHaveCount(track.courses.length);
    }
    for (const course of track.courses) {
      await visit(course.href + '?section=syllabus');
      await expect(mainHeading(page)).toHaveText(course.title);
      await expect(page.locator('#testing-course-panel')).toContainText(/syllabus|practice/i);
      for (const topic of course.published) {
        await visit(topic.href);
        await expect(mainHeading(page)).toHaveText(topic.title);
        await checkWidth(page, topic.href);
      }
    }
  });
}

for (const course of automationCourses.filter(studioSupports)) {
  test(`all Studio practice pages fit: ${course.title}`, async ({ page, visit }) => {
    test.setTimeout(90000);
    for (const lesson of studioLessons) {
      const route = studioHref(course, lesson, 'practice');
      await visit(route);
      await expect(page.getByRole('heading', { name: lesson.title, exact: true })).toBeVisible();
      await expect(page.getByTestId('studio-complete')).toBeVisible();
      await checkWidth(page, route);
    }
  });
}

test('dynamic automation courses and published scenarios resolve', async ({ page, visit }) => {
  test.setTimeout(90000);
  for (const item of automationIndex) {
    await visit(item.href);
    await expect(page.getByTestId('automation-course-title')).toHaveText(
      item.type === 'Course' ? item.title : item.description
    );
    if (item.type === 'Topic') {
      await expect(page.locator('#automation-section-body > h3')).toContainText(item.title);
      await expect(page.locator('#automation-practice-code')).not.toBeEmpty();
    }
    await checkWidth(page, item.href);
  }
});

test('Explorer cards link to all registered destinations', async ({ page, visit }) => {
  await visit('#explorer');
  const cards = await page.getByTestId('explorer-results').locator('a[data-testid^="explorer-card-"]')
    .evaluateAll(links => links.map(link => [link.dataset.testid, link.getAttribute('href')]));
  expect(new Map(cards)).toEqual(new Map(explorerEntries.map(entry => ['explorer-card-' + entry.id, entry.href])));
});

const destinationBatchSize = 36;
for (let offset = 0; offset < explorerEntries.length; offset += destinationBatchSize) {
  const destinations = explorerEntries.slice(offset, offset + destinationBatchSize);
  test(`Explorer destinations ${offset + 1}–${offset + destinations.length}`, async ({ page, visit }) => {
    test.setTimeout(90000);
    for (const entry of destinations) {
      await visit(entry.href);
      const profile = page.locator(`[data-technology="${entry.id}"]`);
      await expect(profile.getByRole('heading', { name: entry.name + ' resources', exact: true })).toBeVisible();
      await expect(profile.getByRole('link', { name: 'Official website', exact: true })).toHaveAttribute('href', entry.website);
      await expect(profile.getByRole('link', { name: 'Official documentation', exact: true })).toHaveAttribute('href', entry.docs);
      await expect(profile.getByRole('link', { name: 'Back to Technology Explorer' })).toHaveAttribute('href', /^#explorer/);
      const externalLinks = await profile.locator('a[target="_blank"]').evaluateAll(links =>
        links.map(link => ({ protocol: link.protocol, safe: link.relList.contains('noopener') }))
      );
      expect(externalLinks.every(link => link.protocol === 'https:' && link.safe)).toBe(true);
      await checkWidth(page, entry.href);
    }
  });
}

test('Explorer filtering and account-free progress survive navigation', async ({ page, visit }) => {
  await visit('#explorer');
  await page.locator('#explorer-search').fill('postgres');
  await expect(page.getByTestId('explorer-results')).toContainText('PostgreSQL');
  await expect(page.locator('#explorer-count')).not.toHaveText('213 of 213 technologies');
  await visit('#learn/programming/javascript/values-and-variables');
  await page.getByTestId('hub-bookmark').click();
  await page.getByTestId('hub-complete').click();
  await page.reload();
  await expect(page.getByTestId('hub-progress')).toHaveText('Topic completed');
  await visit('#my-learning');
  await expect(page.getByRole('main').getByRole('link', { name: /values and variables/i }).first()).toBeVisible();
});

test('basics, forms, and dropdowns preserve working controls', async ({ page, visit }) => {
  const control = id => page.getByTestId(id);
  await visit('#basics');
  await control('basic-text').fill('Jarvis');
  await control('basic-echo').click();
  await expect(control('basic-result')).toHaveText('Jarvis');
  await control('module-reset').click();
  await expect(control('basic-text')).toHaveValue('');
  await visit('#forms');
  await control('login-email').fill('student@example.test');
  await control('login-password').fill('wrong');
  await control('login-submit').click();
  await expect(control('login-result')).toHaveText('Invalid practice email or password');
  await control('login-password').fill('JarvisDemo123!');
  await control('login-submit').click();
  await expect(control('login-result')).toHaveText('Signed in successfully');
  await visit('#dropdowns');
  await expect(control('drop-city')).toBeDisabled();
  await control('drop-country').selectOption('India');
  await control('drop-city').selectOption('Chennai');
  await expect(control('drop-city-result')).toHaveText('Chennai');
});

test('browser frames, tables, mouse and keyboard controls', async ({ page, visit }) => {
  await visit('#browser');
  const nested = page.frameLocator('#browser-frame').frameLocator('#nested-frame');
  await nested.getByTestId('nested-input').fill('Nested message');
  await expect(nested.getByTestId('nested-input')).toHaveValue('Nested message');
  const popup = page.waitForEvent('popup');
  await page.getByTestId('browser-tab').click();
  const child = await popup;
  await expect(child.getByTestId('child-input')).toBeVisible();
  await child.close();
  await visit('#tables');
  await expect(page.getByTestId('static-table')).toContainText('Firefox');
  await page.getByTestId('table-sort-name').click();
  await expect(page.locator('#table-head-name')).toHaveAttribute('aria-sort', 'ascending');
  await visit('#actions');
  await page.getByTestId('action-move').click();
  await expect(page.getByTestId('action-drop-result')).toHaveText('Token moved');
  await page.getByTestId('action-key').press('Enter');
  await expect(page.getByTestId('action-key-result')).toHaveText('Enter detected');
});

test('waits, Shadow DOM, and file exercises', async ({ page, visit }) => {
  await visit('#waits');
  await page.getByTestId('wait-start').click();
  await expect(page.getByTestId('wait-delayed')).toHaveText('Delayed element ready');
  await visit('#advanced');
  await page.getByTestId('shadow-button').click();
  await expect(page.getByTestId('shadow-result')).toHaveText('Shadow action complete');
  await page.getByTestId('advanced-upload').setInputFiles({
    name: 'sample.txt', mimeType: 'text/plain', buffer: Buffer.from('Jarvis')
  });
  await expect(page.getByTestId('advanced-file-result')).toHaveText('sample.txt · 6 bytes');
  const downloaded = page.waitForEvent('download');
  await page.getByTestId('advanced-download').click();
  expect((await downloaded).suggestedFilename()).toBe('jarvis-practice-sample.json');
});

test('project enrollment simulation, mock API, and intentional bug behavior', async ({ page, visit }) => {
  await visit('#projects');
  await page.getByTestId('project-select').selectOption('Student registration');
  const row = page.getByTestId('project-row-1');
  await row.getByRole('button', { name: 'Enroll student' }).click();
  await expect(row).toContainText('Enrolled');
  await visit('#api');
  await page.getByTestId('api-send').click();
  await expect(page.getByTestId('api-status')).toHaveText('200 OK');
  await expect(page.getByTestId('api-response')).toContainText('Browser smoke suite');
  await visit('#bugs');
  await page.getByTestId('bug-cart').click();
  await expect(page.getByTestId('bug-cart-result')).toHaveText('Cart quantity: 2');
  await page.getByTestId('bug-quantity').fill('10');
  await page.getByTestId('bug-submit').click();
  await expect(page.getByTestId('bug-result')).toHaveText('Quantity rejected');
});
