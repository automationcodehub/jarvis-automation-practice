import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const host = '127.0.0.1';
const defaultPort = 8000;
const sourceRoot = new URL('../', import.meta.url);
const publicAsset = /^(?:index\.html|(?:assets|js|data|frames)\/[a-zA-Z0-9-]+\.(?:css|js|json|svg|html)|assets\/logos\/[a-zA-Z0-9-]+\.(?:svg|png))$/;

export const isPublicAsset = path => publicAsset.test(path);

const types={
  '.html':'text/html; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8',
  '.svg':'image/svg+xml',
  '.png':'image/png'
};

export function createPreviewServer({ prefix='', root=sourceRoot }={}) {
  return createServer(async (request,response)=>{
    if(!['GET','HEAD'].includes(request.method)){
      response.writeHead(405,{Allow:'GET, HEAD'}).end();return;
    }
    let pathname;
    try {
      pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
      response.writeHead(400).end('Invalid request URL');
      return;
    }
    const target=pathname===prefix+'/'?'index.html':pathname.slice(prefix.length+1);
    if(!pathname.startsWith(prefix+'/')||!isPublicAsset(target)){
      response.writeHead(404).end('Practice resource not found');return;
    }
    try{
      const content=await readFile(new URL(target,root));
      response.writeHead(200,{'Content-Type':types[extname(target)],'Cache-Control':'no-store'});
      response.end(request.method==='HEAD'?undefined:content);
    }catch(error){
      response.writeHead(error.code==='ENOENT'?404:500).end('Practice resource unavailable');
    }
  });
}

function listen(server, port) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve();
    });
  });
}

export async function startPreview({ port, prefix = '', root } = {}) {
  const server = createPreviewServer({ prefix, root });
  let usedFallback = false;
  try {
    await listen(server, port ?? defaultPort);
  } catch (error) {
    if (port !== undefined || error.code !== 'EADDRINUSE') throw error;
    await listen(server, 0);
    usedFallback = true;
  }

  return {
    url: `http://${host}:${server.address().port}${prefix}/`,
    usedFallback,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
      server.closeIdleConnections();
    })
  };
}

async function main() {
  const { values } = parseArgs({
    options: { port: { type: 'string' }, help: { type: 'boolean', short: 'h' } }
  });
  if (values.help) {
    console.log('Usage: node tools/preview.mjs [--port 0–65535]');
    return;
  }

  const port = values.port === undefined ? undefined : Number(values.port);
  if (port !== undefined && (!/^\d+$/.test(values.port) || port > 65535)) {
    throw new Error('--port must be an integer between 0 and 65535.');
  }

  const preview = await startPreview({ port });
  if (preview.usedFallback) console.warn('Port 8000 is in use. Using a free loopback port.');
  console.log(`Jarvis Practice Lab: ${preview.url}`);

  async function shutdown() {
    process.off('SIGINT', shutdown);
    process.off('SIGTERM', shutdown);
    try {
      await preview.close();
      console.log('Jarvis preview stopped.');
    } catch (error) {
      console.error(`Could not stop Jarvis preview: ${error.message}`);
      process.exitCode = 1;
    }
  }
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    const message = error.code === 'EADDRINUSE'
      ? 'The requested port is in use. Try --port 0 for a free loopback port.'
      : error.message;
    console.error(`Could not start Jarvis preview: ${message}`);
    process.exitCode = 1;
  });
}
