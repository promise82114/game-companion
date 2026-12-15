// 與正式部署相同的子路徑；只讀本模組與共用來源，避免並行建置重建_site影響驗收。
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./',import.meta.url)),shared=fileURLToPath(new URL('../../shared/',import.meta.url)),base='/game-companion/',modulePath=base+'games/tails-noir/',port=Number(process.env.PORT||4199);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{try{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const directory=name.startsWith(modulePath)?path.join(root,'dist'):name.startsWith(base+'shared/')?shared:null;
 if(!directory)throw Error('路徑不符');
 const part=name.slice(name.startsWith(modulePath)?modulePath.length:(base+'shared/').length)||'index.html',file=path.resolve(directory,part);
 if(!file.startsWith(path.resolve(directory)+path.sep))throw Error('路徑不符');
 const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:bytes);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('此預覽僅提供Tails Noir與共用資源；遊戲目錄請開啟根server。');}
}).listen(port,'127.0.0.1',()=>console.log(`Tails Noir preview: http://127.0.0.1:${port}${modulePath}`));
