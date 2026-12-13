import http from 'node:http';import {readFile,stat} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const scriptRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const rootIndex=process.argv.indexOf('--root');
const root=path.resolve(rootIndex>=0?process.argv[rootIndex+1]:scriptRoot);
const portIndex=process.argv.indexOf('--port');const port=Number(process.env.PORT??(portIndex>=0?process.argv[portIndex+1]:4175));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.ttf':'font/ttf','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.webm':'audio/webm','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer(async(request,response)=>{
 response.setHeader('X-Content-Type-Options','nosniff');response.setHeader('Cache-Control','no-store');response.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 if(!['GET','HEAD'].includes(request.method)){response.writeHead(405,{Allow:'GET, HEAD'});response.end();return;}
 let relative;try{relative=decodeURIComponent(new URL(request.url,'http://localhost').pathname).replace(/^\/+/, '');}catch{response.writeHead(400);response.end('Bad path');return;}
 if(!relative)relative='index.html';
 const allowed=['index.html','styles.css','favicon.svg','release.json','.nojekyll'].includes(relative)||/^(?:src|vendor)\/[A-Za-z0-9_./-]+$/.test(relative);
 if(!allowed||relative.split('/').some(part=>part==='..'||part.startsWith('.')&&part!=='.nojekyll')||relative.includes('\\')){response.writeHead(404);response.end('Not found');return;}
 const target=path.resolve(root,relative);if(target!==root&&!target.startsWith(root+path.sep)){response.writeHead(404);response.end();return;}
 try{const info=await stat(target);if(!info.isFile())throw new Error('Not file');const bytes=await readFile(target);response.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Content-Length':bytes.length});response.end(request.method==='HEAD'?undefined:bytes);}catch{response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});response.end('Not found');}
});
server.listen(port,'127.0.0.1',()=>console.log(JSON.stringify({server:'bio-geology-lab',root,url:`http://localhost:${server.address().port}/`,pid:process.pid})));
