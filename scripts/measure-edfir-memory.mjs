import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {chromium} from './browser-runtime.mjs';
const label=process.env.BENCH_LABEL||'current',base=process.env.TEST_BASE_URL||'http://127.0.0.1:4197/game-companion/';
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL||'msedge'}),context=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'}),page=await context.newPage();page.setDefaultTimeout(30000);
await context.route('https://**',r=>r.abort());const cdp=await context.newCDPSession(page),measurements=[],stages={};
async function sample(view){const before=await cdp.send('Runtime.getHeapUsage');await cdp.send('HeapProfiler.collectGarbage');const heap=await cdp.send('Runtime.getHeapUsage'),dom=await cdp.send('Memory.getDOMCounters');measurements.push({view,jsHeapMiBBeforeGC:+(before.usedSize/1048576).toFixed(2),jsHeapMiBAfterGC:+(heap.usedSize/1048576).toFixed(2),domNodes:dom.nodes,liveElements:await page.locator('*').count()});}
try{
 await page.goto(base+'games/edfir/');await page.locator('#platinum-start').waitFor();await sample('platinum-initial');
 for(const stage of ['start','story','upgrade','unlocks','farm','cleanup']){await page.locator('#platinum-stage').selectOption(stage);const html=await page.locator('.platinum-stage').innerHTML();stages[stage]=createHash('sha256').update(html).digest('hex');}
 for(let n=0;n<12;n++)await page.locator('#platinum-stage').selectOption(['story','upgrade','farm','cleanup'][n%4]);await sample('platinum-after-18-stage-changes');
 await page.locator('#handbook-nav [data-view="weapons"]').click();await page.locator('.weapon-row').first().waitFor();await sample('weapons-list');
 await page.locator('[data-weapon-peek="weapon-aw-outrage"]').click();await page.locator('#detail-weapon-aw-outrage').waitFor({state:'visible'});await sample('weapons-one-open');
 await page.locator('[data-weapon-peek="weapon-aw-outrage"]').click();await sample('weapons-closed-again');
 const files=[];for(const name of ['catalog','drones','equipment','advice']){const raw=await fs.readFile(new URL('../games/edfir/dist/data/'+name+'.json',import.meta.url));files.push({name,bytes:raw.length,gzipBytes:gzipSync(raw).length});}
 const result={label,browser:browser.version(),scope:'isolated Edge JS heap after forced garbage collection; not Chrome tab OS memory',measurements,files,totalDataBytes:files.reduce((n,f)=>n+f.bytes,0),stages};await fs.mkdir('outputs/edfir/performance',{recursive:true});await fs.writeFile('outputs/edfir/performance/'+label+'.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await context.close();await browser.close();}
