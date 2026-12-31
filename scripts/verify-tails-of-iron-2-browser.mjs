import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from './browser-runtime.mjs';

const url=(process.env.TEST_BASE_URL||'http://127.0.0.1:4190/game-companion/').replace(/\/?$/,'/')+'games/tails-of-iron-2/';
const browser=await chromium.launch({channel:'msedge',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
const site=fileURLToPath(new URL('../_site/',import.meta.url));
async function serve(context){
 if(process.env.TEST_BASE_URL)return;
 // Route the generated site at a Pages-shaped URL in restricted test environments.
 const origin=new URL(url).origin;
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
 await context.route('**/*',async route=>{
  const request=new URL(route.request().url());
  if(request.origin!==origin||!request.pathname.startsWith('/game-companion/'))return route.abort();
  const relative=request.pathname.slice('/game-companion/'.length);
  const file=path.resolve(site,relative,relative.endsWith('/')?'index.html':'');
  if(!file.startsWith(path.resolve(site)+path.sep))return route.abort();
  try{await route.fulfill({body:await fs.readFile(file),contentType:(types[path.extname(file)]??'text/plain')+'; charset=utf-8'});}
  catch{await route.fulfill({status:404,body:'Missing test asset'});}
 });
}
await serve(context);
const page=await context.newPage();
page.setDefaultTimeout(12000);
const errors=[];
context.on('page',tab=>tab.on('pageerror',error=>errors.push(error.message)));
page.on('pageerror',error=>errors.push(error.message));
const open=async(hash='',tab=page)=>{
 await tab.goto(url+hash);
 try{await tab.waitForFunction(()=>/^已/.test(document.querySelector('#save-status').textContent),null,{timeout:5000});}
 catch(error){throw new Error('Module did not start: '+await tab.locator('#save-status').innerText()+' '+errors.join(' | '),{cause:error});}
};
const wait=async(tab,selector)=>tab.locator(selector).waitFor({state:'visible'});
const checked=(id,tab=page)=>tab.locator('#'+id+' input[data-key="'+id+'"]');
const assertCheck=async(id,checkedState,tab=page)=>{
 await tab.waitForFunction(([key,expected])=>document.querySelector('#'+key+' input[data-key="'+key+'"]')?.checked===expected,[id,checkedState]);
};
const write=async(tab,group,id,entry)=>tab.evaluate(async({group,id,entry})=>{
 const {createStore}=await import('../../shared/roadmap-store.js');
 const {storeConfig}=await import('./model.js');
 const store=createStore(storeConfig,{clone:data=>structuredClone(data)});
 await store.open();
 await store.update(current=>{current[group][id]=entry;return current;});
 store.close();
 },{group,id,entry});
const snapshot=async tab=>tab.evaluate(async()=>{
 const {createStore}=await import('../../shared/roadmap-store.js');
 const {storeConfig}=await import('./model.js');
 const store=createStore(storeConfig,{clone:data=>structuredClone(data)});
 const progress=await store.open();
 store.close();
 return progress;
});
try{
 await open();
 for(const [width,x,mainWidth,gutter] of [[390,0,390,16],[768,195,573,26],[1440,244,1196,46],[1920,244,1620,64],[2560,244,1620,64]]){
  await page.setViewportSize({width,height:900});
  const box=await page.locator('main').evaluate(main=>({
   x:main.getBoundingClientRect().x,width:main.getBoundingClientRect().width,padding:parseFloat(getComputedStyle(main).paddingLeft),
   overflow:document.documentElement.scrollWidth>innerWidth,reading:parseFloat(getComputedStyle(main.querySelector('p')).fontSize),
  }));
  assert.deepEqual(box,{x,width:mainWidth,padding:gutter,overflow:false,reading:16},String(width));
 }
 await page.setViewportSize({width:1440,height:900});
 await open('#map');
 assert.equal(await page.locator('.relationship .map-node').count(),8);
 await page.locator('.relationship a[href="#map/region-golden"]').focus();
 await page.keyboard.press('Enter');
 await wait(page,'.relationship a[href="#map/region-golden/poi-mushroom"]');
 assert.ok(await page.locator('.surveyed-paths polyline').count()>2);
 assert.ok(await page.locator('.surveyed-paths [data-travel="climb"]').count());
 assert.ok(await page.locator('.surveyed-paths [data-travel="crawl"]').count());
 assert.equal(await page.locator('.relationship a[href="#map/region-golden/poi-hollow"]').count(),0);
 await page.locator('.relationship a[href="#map/region-golden/poi-mushroom"]').click();
 await wait(page,'#card-farmer');
 await page.getByLabel('標記回訪').check();
 await page.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已儲存'));
 const mapCard=page.locator('.map-collectible input[data-key="card-farmer"]');
 await mapCard.focus();
 await page.keyboard.press('Space');
 await page.waitForFunction(()=>document.querySelector('.map-collectible input[data-key="card-farmer"]')?.checked);
 await page.locator('#card-farmer').waitFor({state:'detached'});
 assert.equal(await mapCard.isChecked(),true);
 await open('#collection/base/tarot/card-farmer');
 await assertCheck('card-farmer',true);
 assert.equal(await page.locator('#card-farmer.collection-record').count(),1);
 assert.equal(await page.locator('.collection-categories [aria-current]').innerText().then(text=>text.includes('塔羅牌')),true);
 const farmerDetail=page.locator('#collection-toggle-card-farmer');
 await farmerDetail.click();
 assert.equal(await farmerDetail.getAttribute('aria-expanded'),'false');
 await farmerDetail.click();
 await page.locator('#card-farmer').getByRole('link',{name:'回到攻略步驟'}).click();
 await assertCheck('card-farmer',true);
 await page.waitForFunction(()=>location.hash==='#roadmap/r01/card-farmer'&&document.activeElement?.id==='card-farmer');
 const farmerTitle=page.locator('#card-farmer .record-check-heading label');
 assert.equal(await farmerTitle.evaluate(label=>label.firstElementChild?.matches('input[type="checkbox"]')),true);
 await farmerTitle.locator(':scope > span').click();
 await assertCheck('card-farmer',false);
 assert.match(await page.locator('#card-farmer').locator('xpath=..').locator('h2').innerText(),/蘑菇農場/);
 await page.waitForFunction(()=>document.querySelector('#card-farmer .linked-trophies')?.innerText.includes('塔羅牌 0 / 8 · 還差 8 張'));
 assert.equal(await page.locator('#card-farmer .linked-trophies input[data-key="t-tarot"]').isVisible(),true);
 assert.equal(await page.locator('#card-farmer .linked-trophies li').evaluate(row=>row.firstElementChild?.matches('label')),true);
 assert.equal(await page.locator('#card-farmer .linked-trophies').evaluate(row=>row.previousElementSibling?.matches('.record-check-heading')),true);
 await open('#map/region-golden/poi-mushroom/card-farmer');
 await assertCheck('card-farmer',false);
 await page.waitForFunction(()=>document.activeElement?.matches('.map-collectible input[data-key="card-farmer"]'));
 assert.equal(await page.getByLabel('標記回訪').isChecked(),true);
 for(const checkedOnMap of [true,false]){
  await open('#map/region-golden/poi-mushroom/card-farmer');
  await mapCard.setChecked(checkedOnMap);
  const cardCount=checkedOnMap?'塔羅牌 1 / 8 · 還差 7 張':'塔羅牌 0 / 8 · 還差 8 張';
  await page.waitForFunction(metric=>document.querySelector('#card-farmer .linked-trophies')?.innerText.includes(metric),cardCount);
  await open('#roadmap/r01/card-farmer');
  await assertCheck('card-farmer',checkedOnMap);
  await open('#collection/base/tarot/card-farmer');
  await assertCheck('card-farmer',checkedOnMap);
  await open('#trophies/base/t-tarot');
  assert.ok((await page.locator('#t-tarot .trophy-metric').innerText()).includes(cardCount));
  assert.equal(await page.locator('#t-tarot input[data-key="card-farmer"]').isChecked(),checkedOnMap);
  await assertCheck('t-tarot',false);
 }
 await open('#roadmap/r06');
 assert.equal((await snapshot(page)).quests['mq-chef'],undefined);
 await page.getByRole('link',{name:'回到下一個必要步驟'}).click();
 await wait(page,'#mq-intro');
 await open('#roadmap/d00');
 assert.match(await page.locator('.callout').innerText(),/先完成本體主線/);
 await open('#hunts/hunt-out-scorch');
 assert.match(await page.locator('#hunt-out-scorch').innerText(),/主線通關/);
 assert.match(await page.locator('#hunt-out-scorch').innerText(),/先核對/);
 await open('#collection/base/tarot');
 await page.locator('#query').fill('Mendicant');
 assert.equal(await page.locator('.record').count(),1);
 await page.locator('#navigation a[href="#trophies"]').click();
 await page.getByRole('heading',{name:'獎盃列表 PS5'}).waitFor();
 assert.equal(await page.locator('#query').inputValue(),'');
 assert.equal(await page.locator('#status').inputValue(),'pending');
 await page.locator('#tier').selectOption('gold');
 assert.equal(await page.locator('.trophy-row').count(),6);
 await page.locator('#tier').selectOption('all');
 await write(page,'buildings','b-builder',2);
 await write(page,'inventory','mat-stone',10);
 await open('#trophies/base/t-builder');
 const builderLevel=page.locator('#t-builder input[data-key="b-builder"]');
 assert.match(await page.locator('#t-builder .trophy-metric').innerText(),/2 \/ 3/);
 await builderLevel.check();
 await page.waitForFunction(()=>document.querySelector('#t-builder .trophy-metric')?.innerText.includes('3 / 3'));
 await assertCheck('t-builder',false);
 await open('#town');
 for(const id of ['b-builder-1','b-builder-2','b-builder-3'])await assertCheck(id,true);
 assert.match(await page.locator('#b-builder-3').innerText(),/石頭 × 10/);
 assert.match(await page.locator('#mat-stone').innerText(),/先前庫存記錄 10/);
 await checked('b-builder-3').uncheck();
 await page.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已儲存'));
 await open('#roadmap/r04/b-builder');
 await assertCheck('b-builder',false);
 assert.equal(await page.locator('#query, main input[type="number"]').count(),0);
 assert.deepEqual((await snapshot(page)).buildings,{'b-builder':2});
 for(const id of ['card-farmer','card-beggar','card-knight','card-council','card-death','card-druid','card-king']){
  await write(page,'acquired',id,true);
 }
 await open('#trophies/base/t-tarot');
 assert.match(await page.locator('#t-tarot .trophy-metric').innerText(),/塔羅牌 7 \/ 8 · 還差 1 張 · 梅林交付：待交付/);
 await page.locator('#t-tarot input[data-key="card-smith"]').check();
 await page.waitForFunction(()=>document.querySelector('#t-tarot .trophy-metric').innerText.includes('塔羅牌 8 / 8'));
 assert.match(await page.locator('#t-tarot .trophy-metric').innerText(),/梅林交付：待交付/);
 await page.locator('#t-tarot input[data-key="deliver-tarot"]').check();
 await page.waitForFunction(()=>document.querySelector('#t-tarot .trophy-metric').innerText.includes('請確認 PS5 跳盃'));
 await assertCheck('t-tarot',false);
 assert.equal((await snapshot(page)).acquired['rune-life'],undefined);
 await open('#roadmap/r06/deliver-tarot');
 await assertCheck('deliver-tarot',true);
 await page.locator('#deliver-tarot input[data-key="t-tarot"]').check();
 await open('#trophies/base/t-tarot');
 await assertCheck('t-tarot',true);
 await checked('t-tarot').uncheck();
 await write(page,'steps','base-clear',true);
 for(const id of ['dlc-marlin','dlc-salmon','dlc-sturgeon','dlc-puffer'])await write(page,'quests',id,true);
 await open('#roadmap/d01');
 assert.equal(await page.locator('#fish-marlin input[data-group="acquired"]').isVisible(),true);
 assert.equal(await page.locator('#dlc-marlin details[data-detail="dlc-marlin"]').evaluate(element=>element.open),false);
 await open('#trophies/blood-brine/t-dlc-fish');
 assert.match(await page.locator('#t-dlc-fish .trophy-metric').innerText(),/罕見目擊 4 \/ 4 · 水族館交付：待交付/);
 await open('#home/blood-brine');
 assert.match(await page.locator('.continue').innerText(),/交付水族館/);
 for(const id of ['t-dlc-fish','t-dlc-kraken','t-dlc-swamp','t-dlc-moon','t-dlc-hiss','t-dlc-satellite'])await write(page,'trophies',id,true);
 await open('#trophies/blood-brine');
 assert.match(await page.locator('.trophy-scopes [aria-current]').innerText(),/6 \/ 6/);
 await open('#collection/blood-brine/fish/fish-marlin');
 await page.locator('#fish-marlin').getByLabel('已在水族館核對交付').check();
 await page.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已儲存'));
 assert.equal((await snapshot(page)).delivered['fish-marlin'],true);
 assert.equal((await snapshot(page)).acquired['fish-marlin'],undefined);

 const second=await context.newPage();
 await open('#collection/base/tarot/card-farmer',second);
 await open('#collection/base/tarot/card-farmer');
 await checked('card-farmer').uncheck();
 await checked('card-farmer',second).waitFor();
 await assertCheck('card-farmer',false,second);
 await write(second,'counts','enemy-frogs',3);
 await page.locator('#undo-last').click();
 await page.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('撤銷已停止'));
 assert.equal((await snapshot(page)).counts['enemy-frogs'],3);
 assert.equal((await snapshot(page)).acquired['card-farmer'],undefined);

 await second.close();
 const current=await snapshot(page);
 const upload=async payload=>page.locator('#import-file').setInputFiles({
  name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(typeof payload==='string'?payload:JSON.stringify(payload)),
 });
 const envelope={gameId:current.gameId,platform:'PS5',schemaVersion:1,progress:{...current,counts:{'enemy-frogs':20},acquired:{...current.acquired,'future-card':true}}};
 await page.locator('#open-backup').click();
 await upload('{broken');
 await page.waitForFunction(()=>document.querySelector('#backup-status').textContent.includes('無法建立'));
 for(const wrong of [{...envelope,gameId:'other'},{...envelope,schemaVersion:0}]){
  await upload(wrong);
  assert.equal(await page.locator('#compare-dialog').isVisible(),false);
 }
 await upload(envelope);
 await wait(page,'#compare-dialog');
 assert.equal((await snapshot(page)).counts['enemy-frogs'],3);
 assert.equal(await page.locator('#confirm-import').isDisabled(),true);
 const firstDownload=page.waitForEvent('download');
 await page.locator('#download-originals').click();
 await firstDownload;
 await page.locator('#confirm-originals').check();
 await write(page,'counts','enemy-birds',5);
 await page.locator('#confirm-import').click();
 await page.waitForFunction(()=>document.querySelector('#compare-status').textContent.includes('過期'));
 assert.equal((await snapshot(page)).counts['enemy-frogs'],3);
 await page.locator('#close-compare').click();
 await upload({...envelope,progress:{...envelope.progress,counts:{'enemy-frogs':20,'enemy-birds':5}}});
 await wait(page,'#compare-dialog');
 const download=page.waitForEvent('download');
 await page.locator('#download-originals').click();
 await download;
 await page.locator('#confirm-originals').check();
 await page.locator('#confirm-import').click();
 await page.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已匯入'));
 assert.equal((await snapshot(page)).counts['enemy-frogs'],20);
 assert.equal((await snapshot(page)).acquired['future-card'],true);
 assert.equal((await snapshot(page)).inventory['mat-stone'],10);
 assert.equal((await snapshot(page)).buildings['b-builder'],2);
 await page.locator('#open-backup').click();
 const progressDownload=page.waitForEvent('download');
 await page.locator('#export-progress').click();
 const exported=JSON.parse(await fs.readFile(await (await progressDownload).path(),'utf8')).progress;
 assert.deepEqual(exported.buildings,{'b-builder':2});
 assert.equal(exported.inventory['mat-stone'],10);
 assert.equal(exported.counts['enemy-frogs'],20);
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('#open-backup').evaluate(el=>el===document.activeElement),true);

 await page.setViewportSize({width:390,height:844});
 await open('#roadmap/r04');
 assert.match(await page.locator('.chapter-nav a[href="#roadmap/r04"][aria-current]').textContent(),/主線 \d+\/8/);
 assert.match(await page.locator('.chapter-tools').innerText(),/本章核對 \d+ \/ 29/);
 await page.locator('#roadmap-section').selectOption('route-card-druid');
 await page.waitForFunction(()=>document.activeElement?.id==='route-card-druid');
 assert.equal(await page.locator('#card-druid input[data-key="card-druid"]').isVisible(),true);
 await open('#collection/base/tarot');
 assert.equal(await page.locator('.collection-categories').isVisible(),false);
 assert.equal(await page.locator('#collection-category').isVisible(),true);
 await page.locator('#collection-category').selectOption('all');
 await page.waitForURL('**/#collection/base');
 await page.locator('#collection-category').selectOption('tarot');
 await page.waitForURL('**/#collection/base/tarot');
 await open('#collection/base/tarot/card-farmer');
 const layout=await page.locator('#card-farmer').evaluate(row=>{
  const bounds=selector=>row.querySelector(selector).getBoundingClientRect();
  const check=bounds('th .check');
  const details=bounds('.collection-action button');
  return {sameLine:Math.abs(check.top-details.top)<4,hitHeight:details.height,
   hintBelow:bounds('.collection-condition').top>=check.bottom};
 });
 assert.deepEqual(layout,{sameLine:true,hitHeight:44,hintBelow:true});
 await open('#roadmap/r01');
 const heading=page.locator('#mq-chef .record-check-heading label');
 const headingLayout=await heading.evaluate(label=>({
  checkOnLeft:label.querySelector('input').getBoundingClientRect().right<label.querySelector('span').getBoundingClientRect().left,
  hitHeight:label.getBoundingClientRect().height,
 }));
 assert.equal(headingLayout.checkOnLeft,true);
 assert.ok(headingLayout.hitHeight>=44);
 await open('#trophies/base/t-tarot');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('#t-tarot input[data-key="deliver-tarot"]').isVisible(),true);
 await open('#map/region-golden/poi-mushroom');
 const mapCanvas=page.locator('.side-map');
 const baseMapWidth=await mapCanvas.evaluate(el=>el.getBoundingClientRect().width);
 await page.getByRole('button',{name:'放大',exact:true}).click();
 assert.ok(await mapCanvas.evaluate(el=>el.getBoundingClientRect().width)>baseMapWidth);
 assert.equal(await page.locator('#menu').evaluate(el=>el.open),false);
 assert.equal(await page.locator('[data-gc-identity]').isVisible(),true);
 assert.equal(await page.locator('.map-list a[href="#map/region-golden/poi-lake"]').isVisible(),true);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 const mobileMarker=page.locator('[data-map-item="power-fire"] .check');
 await mobileMarker.click();
 await page.waitForFunction(()=>document.querySelector('[data-map-item="power-fire"] input').checked);
 await open('#collection/base/altar/power-fire');
 await assertCheck('power-fire',true);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await open('#map/region-golden/poi-mushroom');
 await page.locator('.map-list a[href="#map/region-golden/poi-lake"]').click();
 await wait(page,'.map-list a[href="#map/region-golden/poi-lake"][aria-current="location"]');
 await page.goBack();
 await wait(page,'.map-list a[href="#map/region-golden/poi-mushroom"][aria-current="location"]');

 const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await serve(touch);
 const phone=await touch.newPage();
 const mapUrl='#map/region-golden/poi-mushroom/card-farmer';
 const marker=phone.locator('[data-map-item="card-farmer"] .check');
 for(const [selected,metric] of [[true,'1 / 8'],[false,'0 / 8']]){
  await open(mapUrl,phone);
  await phone.getByRole('button',{name:'縮小',exact:true}).tap();
  assert.ok(await marker.evaluate(el=>el.getBoundingClientRect().height)>=44);
  await marker.tap();
  await phone.waitForFunction(expected=>document.querySelector('[data-map-item="card-farmer"] input')?.checked===expected,selected);
  await phone.waitForFunction(()=>document.querySelector('#save-status')?.textContent.includes('已儲存'));
  await open('#roadmap/r01/card-farmer',phone);
  await assertCheck('card-farmer',selected,phone);
  await open('#collection/base/tarot/card-farmer',phone);
  await assertCheck('card-farmer',selected,phone);
  await open('#trophies/base/t-tarot',phone);
  await phone.waitForFunction(expected=>document.querySelector('#t-tarot .trophy-metric')?.textContent.includes(expected),metric);
  await assertCheck('t-tarot',false,phone);
  assert.equal(await phone.locator('main input[type="number"]').count(),0);
 }
 await open('#map/region-golden',phone);
 await phone.locator('#query').fill('無符合項目-review');
 assert.equal(await phone.locator('.empty').isVisible(),true);
 assert.equal(await marker.isVisible(),true);
 assert.match(await phone.locator('#map-checklist + p').innerText(),/只套用於下方清單/);
 await open('#hunts/enemy-frogs',phone);
 assert.match(await phone.locator('#enemy-frogs p.verification').innerText(),/擊殺 25 次.*到遊戲/);
 await write(phone,'counts','enemy-frogs',20);
 await phone.waitForFunction(()=>document.querySelector('#enemy-frogs p.verification')?.textContent.includes('先前記錄 20 次'));
 assert.match(await phone.locator('#enemy-frogs p.verification').innerText(),/先前記錄 20 次/);
 assert.equal(await phone.locator('main input[type="number"]').count(),0);
 await touch.close();

 const failure=await browser.newContext();
 await serve(failure);
 await failure.addInitScript(()=>{
  const put=IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put=function(value,...args){
   if(window.simulateQuota)throw new DOMException('Test quota','QuotaExceededError');
   return put.call(this,value,...args);
  };
 });
 const offline=await failure.newPage();
 await open('#map/region-golden/poi-mushroom/card-farmer',offline);
 await offline.evaluate(()=>window.simulateQuota=true);
 await checked('card-farmer',offline).check();
 await offline.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('儲存空間不足'));
 assert.equal((await snapshot(offline)).acquired['card-farmer'],undefined);
 await offline.locator('#open-backup').click();
 const exportEvent=offline.waitForEvent('download');
 await offline.locator('#export-progress').click();
 await exportEvent;
 await offline.keyboard.press('Escape');
 await offline.evaluate(()=>window.simulateQuota=false);
 await offline.locator('#retry').click();
 await offline.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已儲存'));
 assert.equal((await snapshot(offline)).acquired['card-farmer'],true);
 await failure.close();
 const unavailable=await browser.newContext();
 await serve(unavailable);
 await unavailable.addInitScript(()=>{
  const open=IDBFactory.prototype.open;
  IDBFactory.prototype.open=function(...args){
   if(!window.enableTestDatabase)throw new DOMException('Test storage disabled','SecurityError');
   return open.apply(this,args);
  };
 });
 const blocked=await unavailable.newPage();
 await blocked.goto(url+'#roadmap/r01');
 await blocked.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('儲存未完成'));
 await wait(blocked,'#mq-chef');
 await blocked.evaluate(()=>window.enableTestDatabase=true);
 await blocked.locator('#retry').click();
 await blocked.waitForFunction(()=>document.querySelector('#save-status').textContent.includes('已開啟'));
 await unavailable.close();
 assert.deepEqual(errors,[]);
 console.log('PASS PS5 module: map check and uncheck propagate to roadmap, collection and trophy requirements; layout, cross-tab, backup and quota verified');
}finally{
 await context.close();
 await browser.close();
}
