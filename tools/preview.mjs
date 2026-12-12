import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const types={
  '.html':'text/html; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8',
  '.svg':'image/svg+xml',
  '.png':'image/png'
};

export function createPreviewServer({ prefix='' }={}) {
  return createServer(async (request,response)=>{
    if(!['GET','HEAD'].includes(request.method)){
      response.writeHead(405,{Allow:'GET, HEAD'}).end();return;
    }
    const pathname=new URL(request.url,'http://localhost').pathname;
    const target=pathname===prefix+'/'?'index.html':pathname.slice(prefix.length+1);
    if(!pathname.startsWith(prefix+'/')||!/^(?:index\.html|(?:assets|js|data|frames)\/[a-zA-Z0-9-]+\.(?:css|js|json|svg|html)|assets\/logos\/[a-zA-Z0-9-]+\.(?:svg|png))$/.test(target)){
      response.writeHead(404).end('Practice resource not found');return;
    }
    try{
      const content=await readFile(new URL('../'+target,import.meta.url));
      response.writeHead(200,{'Content-Type':types[extname(target)],'Cache-Control':'no-store'});
      response.end(request.method==='HEAD'?undefined:content);
    }catch(error){
      response.writeHead(error.code==='ENOENT'?404:500).end('Practice resource unavailable');
    }
  });
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  createPreviewServer().listen(8000,'127.0.0.1',()=>{
    console.log('Jarvis Practice Lab: http://localhost:8000/');
  });
}
