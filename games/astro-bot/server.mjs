import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const repo=fileURLToPath(new URL('../../',import.meta.url)),moduleRoot=fileURLToPath(new URL('dist/',import.meta.url)),base='/game-companion/',port=Number(process.env.PORT||4196);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{try{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname);let dir,relative;
 if(name===base+'games/astro-bot'){res.writeHead(301,{Location:name+'/'}).end();return;}
 if(name.startsWith(base+'games/astro-bot/')){dir=moduleRoot;relative=name.slice((base+'games/astro-bot/').length);}
 else if(name.startsWith(base+'shared/')){dir=path.join(repo,'shared');relative=name.slice((base+'shared/').length);}
 else{dir=path.join(repo,'_site');relative=name.startsWith(base)?name.slice(base.length):'index.html';}
 let file=path.resolve(dir,relative||'index.html');if(!file.startsWith(path.resolve(dir)+path.sep))throw Error();if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');const body=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('找不到頁面');}}).listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}${base}games/astro-bot/`));
