// 直接預覽追蹤的 dist，避免其他任務重建共用 _site 時中斷本模組測試。
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const repo=fileURLToPath(new URL('../../',import.meta.url));
const port=Number(process.env.PORT||4293),base='/game-companion/';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8'};
http.createServer(async(req,res)=>{try{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(name==='/'){res.writeHead(302,{Location:base+'games/tin-hearts/'});res.end();return;}
 const roots=[[base+'games/tin-hearts/',path.join(repo,'games/tin-hearts/dist')],[base+'shared/',path.join(repo,'shared')],[base,path.join(repo,'_site')]];
 const entry=roots.find(([prefix])=>name.startsWith(prefix));if(!entry)throw Error();
 const [prefix,root]=entry;let file=path.resolve(root,name.slice(prefix.length)||'.');
 if(file!==root&&!file.startsWith(root+path.sep))throw Error();
 if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');
 const body=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('找不到頁面');}
}).listen(port,'127.0.0.1',()=>console.log(`Tin Hearts: http://127.0.0.1:${port}${base}games/tin-hearts/`));
