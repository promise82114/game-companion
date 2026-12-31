import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from './browser-runtime.mjs';

const base=process.env.TEST_BASE_URL??'http://127.0.0.1:4190/game-companion/';
const entry=new URL('games/minecraft-legends/',base).href;
const browser=await chromium.launch({channel:'msedge'});
const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
const errors=[];
const open=async(hash='')=>{
 const page=await context.newPage();
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(entry+hash);
 try{await page.getByText('本機進度已就緒',{exact:true}).waitFor({timeout:5000});}
 catch(error){throw new Error((await page.locator('#save-status').textContent({timeout:1000}))+' · '+errors.join(' · '),{cause:error});}
 return page;
};
const page=await open();
const go=async(tab,hash,heading)=>{
 await tab.evaluate(value=>{location.hash=value;},hash);
 await tab.getByRole('heading',{name:heading,exact:true,level:1}).waitFor();
 if(hash.includes('/roadmap/')&&hash.split('/').length>3)await tab.waitForFunction(()=>document.activeElement.id===location.hash.split('/').at(-1));
};
const record=(tab,id)=>tab.locator('#'+id+' input[type=checkbox]').first();
const status=async(tab,contains)=>tab.waitForFunction(value=>document.querySelector('#save-status').textContent.includes(value),contains);
async function mark(tab,id,toggle=true){
 const input=record(tab,id);
 await input.click();
 await status(tab,toggle?'已':'已取消');
}
async function criteria(tab,key,amount){
 const input=tab.locator('[data-criterion="'+key+'"]');
 if(typeof amount==='number')await input.fill(String(amount));
 else if(await input.isChecked()!==amount)await input.click();
}
const noSearch=async(tab)=>assert.equal(await tab.locator('input[type=search], textarea').count(),0);
const checked=async(tab,id,value)=>tab.waitForFunction(({id,value})=>
 document.querySelector('#'+id+' input[type=checkbox]')?.checked===value,{id,value});
async function screenshots(tab,name){
 const folder=process.env.TEST_SCREENSHOT_DIR;
 if(folder){
  await fs.mkdir(folder,{recursive:true});
  await tab.screenshot({path:path.join(folder,name+'.png')});
 }
}
try{
 const deepLink=await open('#/roadmap/campaign/improvements');
 assert.equal(await deepLink.evaluate(()=>document.activeElement.id),'improvements');
 await deepLink.reload();
 await status(deepLink,'本機進度已就緒');
 assert.equal(await deepLink.evaluate(()=>document.activeElement.id),'improvements');
 await deepLink.keyboard.press('Tab');
 assert.equal(await deepLink.evaluate(()=>document.activeElement.dataset.row),'improvements');
 await deepLink.close();

 await noSearch(page);
 assert.equal(await page.getByRole('heading',{name:'Minecraft 傳奇',level:1}).count(),1);
 assert.equal(await page.locator('[data-gc-sidebar]').evaluate(el=>el.getBoundingClientRect().width),244);
 await screenshots(page,'minecraft-legends-desktop-home');
 await page.evaluate(()=>localStorage.setItem('game-companion.synthetic-other.progress','sentinel'));
 await go(page,'#/roadmap/opening/explore','Storied · 開局與探索');
 await noSearch(page);
 assert.equal(await page.locator('.stage-body:visible').count(),5);
 assert.equal(await page.locator('#explore .check-table').count(),2);
 assert.deepEqual(await page.locator('[id]').evaluateAll(nodes=>{
  const ids=nodes.map(node=>node.id);
  return [...new Set(ids.filter((id,i)=>ids.indexOf(id)!==i))];
 }),[]);
 await screenshots(page,'minecraft-legends-desktop-roadmap');
 await mark(page,'explore-mounts-horse');
 await checked(page,'explore-mounts-horse',true);
 assert.equal(await page.locator('#explore-mounts-horse.compact').count(),1);
 assert.equal(await record(page,'explore-t07').isChecked(),false);
 const tab=await open('#/collections/mounts');
 assert.equal(await record(tab,'mounts-horse').count(),0);
 await tab.locator('#status').selectOption('done');
 await checked(tab,'mounts-horse',true);
 await mark(tab,'mounts-horse',false);
 await checked(page,'explore-mounts-horse',false);
 await mark(page,'explore-t07');
 await checked(page,'explore-t07',true);
 await go(tab,'#/trophies/base','獎盃列表');
 assert.equal(await record(tab,'t07').count(),0);
 await go(page,'#/roadmap/legendary/legend-front','Legendary · 傳奇通關');
 assert.equal(await page.locator('.stage-body:visible').count(),4);
 await go(page,'#/collections/mounts','收藏清單');
 assert.match(await page.locator('#world-control option:checked').innerText(),/Legendary/);
 await checked(page,'mounts-horse',false);
 await go(page,'#/','Minecraft 傳奇');
 assert.match(await page.locator('#world-control option:checked').innerText(),/Storied/);
 await go(tab,'#/trophies/update','獎盃列表');
 assert.equal(await tab.locator('#results .record').count(),10);
 await tab.locator('#query').fill('Amphibian');
 assert.equal(await tab.locator('#results .record').count(),1);
 await tab.locator('#query').evaluate(el=>{
  el.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
  el.value='青';
  el.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));
 });
 assert.equal(await tab.locator('#t37').count(),1);
 await tab.locator('#query').evaluate(el=>{
  el.value='兩棲';
  el.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true}));
 });
 assert.equal(await tab.locator('#t37').count(),1);
 await tab.locator('#query').evaluate(el=>{
  el.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
  el.value='不存在';
  el.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));
  el.value='兩棲';
  el.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:''}));
 });
 assert.equal(await tab.locator('#t37').count(),1);
 await tab.locator('#query').fill('Head Start');
 assert.equal(await tab.locator('#t39').count(),1);
 await go(tab,'#/roadmap/finale','Storied · 首領與查漏');
 assert.equal(await tab.locator('.page-title + .world-control').count(),1);
 assert.ok(await tab.getByText('最後一族的基地還在時',{exact:false}).isVisible());
 await go(tab,'#/trophies/update','獎盃列表');
 assert.equal(await tab.locator('#query').inputValue(),'');
 await mark(tab,'t32');
 await tab.locator('#t32').waitFor({state:'detached'});
 assert.equal(await tab.evaluate(()=>document.activeElement.closest('.record')?.id),'t33');
 await tab.getByRole('button',{name:'撤銷',exact:true}).click();
 await tab.locator('#t32').waitFor();
 await screenshots(tab,'minecraft-legends-desktop-trophies');

 await go(page,'#/worlds','戰役世界');
 await page.locator('#world-form [name="world-name"]').fill('合成世界');
 await page.locator('#world-mode').selectOption('storied');
 await page.getByRole('button',{name:'新增世界'}).click();
 const worldForm=page.locator('.world-row').filter({has:page.locator('input[value="合成世界"]')});
 await worldForm.waitFor();
 await worldForm.locator('input').fill('合成改名');
 await worldForm.getByRole('button',{name:'重新命名'}).click();
 await status(page,'已更新世界名稱');
 await page.locator('.world-row').filter({has:page.locator('input[value="合成改名"]')}).getByRole('button',{name:'封存',exact:true}).click();
 await status(page,'已封存世界');
 await page.getByText('· 已封存',{exact:false}).waitFor();
 await page.getByRole('button',{name:'查看封存攻略',exact:true}).click();
 await page.getByRole('heading',{name:'Storied · 開局與探索',exact:true,level:1}).waitFor();
 assert.match(await page.locator('#world-control option:checked').innerText(),/合成改名（封存）/);
 await mark(page,'tutorial');
 await checked(page,'tutorial',true);
 assert.equal(await page.locator('#body-tutorial').isVisible(),true);
 await page.reload();
 await status(page,'本機進度已就緒');
 assert.equal(await record(page,'tutorial').isChecked(),true);
 await page.getByRole('button',{name:'收合或展開 開局教學與井邊動物'}).click();
 assert.equal(await page.locator('#body-tutorial').isVisible(),false);
 await page.getByRole('button',{name:'收合或展開 開局教學與井邊動物'}).click();
 assert.equal(await page.locator('#body-tutorial').isVisible(),true);

 await go(page,'#/roadmap/custom/custom-setup','Custom · 自訂戰役');
 await criteria(page,'knockback',200);
 await criteria(page,'gravity',60);
 await criteria(page,'jump',true);
 const campaignOutput=page.locator('[data-checks="campaign"] output');
 assert.match(await campaignOutput.innerText(),/擊退盃 已核對設定 · 鞘翅盃 已核對設定/);
 await criteria(page,'knockback',199);
 await criteria(page,'gravity',61);
 assert.match(await campaignOutput.innerText(),/擊退盃 待核對設定 · 鞘翅盃 待核對設定/);
 await criteria(page,'gravity',60);
 await criteria(page,'jump',false);
 assert.match(await campaignOutput.innerText(),/鞘翅盃 待核對設定/);
 await checked(page,'custom-finale-t40',false);
 await go(page,'#/multiplayer/custom-versus','多人指引');
 await noSearch(page);
 for(const key of ['players','walls','gates','tech','wood','stone'])await criteria(page,key,true);
 const versus=page.locator('[data-checks="versus"] output');
 assert.match(await versus.innerText(),/禁牆門盃 已核對設定 · 科技起步盃 已核對設定/);
 await criteria(page,'stone',false);
 assert.match(await versus.innerText(),/科技起步盃 待核對設定/);
 await criteria(page,'gates',false);
 assert.match(await versus.innerText(),/禁牆門盃 待核對設定/);
 await criteria(page,'players',false);
 await checked(page,'custom-versus-t38',false);

 // An unrelated tab mutation must survive Undo. A same-key ABA edit must block it.
 await go(page,'#/trophies','獎盃列表');
 await go(tab,'#/trophies','獎盃列表');
 await mark(page,'t11');
 await page.locator('#t11').waitFor({state:'detached'});
 await mark(tab,'t12');
 await tab.locator('#t12').waitFor({state:'detached'});
 await page.getByRole('button',{name:'撤銷',exact:true}).click();
 await page.locator('#t11').waitFor();
 assert.equal(await page.locator('#t12').count(),0);
 await mark(page,'t11');
 await page.locator('#t11').waitFor({state:'detached'});
 await tab.locator('#status').selectOption('done');
 await checked(tab,'t11',true);
 await mark(tab,'t11',false);
 await page.locator('#t11').waitFor();
 await tab.locator('#status').selectOption('pending');
 await checked(tab,'t11',false);
 await mark(tab,'t11');
 await page.locator('#t11').waitFor({state:'detached'});
 await page.getByRole('button',{name:'撤銷',exact:true}).click();
 await status(page,'相同紀錄已再次變更');

 // Import only a synthetic copy, including unknown rows and fields.
 await page.locator('#open-backup').click();
 const exported=page.waitForEvent('download');
 await page.locator('#export-progress').click();
 const archive=JSON.parse(await fs.readFile(await (await exported).path(),'utf8'));
 const upload=async data=>page.locator('#import-file').setInputFiles({
  name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data)),
 });
 await upload({...archive,gameId:'other-game'});
 await page.locator('#backup-status').filter({hasText:'不符'}).waitFor();
 archive.progress.trophies.t38=true;
 archive.progress.trophies['future-id']=true;
 archive.progress.future={value:'保留原文'};
 await upload(archive);
 await page.locator('#compare-dialog').waitFor();
 assert.equal(await page.locator('#confirm-import').isEnabled(),false);
 const protect=async()=>{
  const downloaded=page.waitForEvent('download');
  await page.locator('#download-originals').click();
  const copy=JSON.parse(await fs.readFile(await (await downloaded).path(),'utf8'));
  assert.equal(JSON.parse(copy.originals.incomingRaw).progress.future.value,'保留原文');
  await page.locator('#confirm-originals').check();
 };
 await protect();
 await mark(tab,'t13');
 await tab.locator('#t13').waitFor({state:'detached'});
 await page.locator('#confirm-import').click();
 await page.locator('#compare-status').filter({hasText:'過期'}).waitFor();
 await page.locator('#close-compare').click();
 await page.locator('#backup-dialog').waitFor();
 await upload(archive);
 await page.locator('#compare-dialog').waitFor();
 await protect();
 await page.locator('#confirm-import').click();
 await status(page,'已套用選定');
 await page.locator('#status').selectOption('done');
 await checked(page,'t38',true);
 assert.equal(await page.locator('#t13').count(),1);

 await go(page,'#/lost','失落傳奇');
 assert.equal(await page.locator('#results .lost-card').count(),9);
 await page.locator('#status').selectOption('all');
 for(const id of await page.locator('.lost-card').evaluateAll(nodes=>nodes.map(row=>row.id))){
  await mark(page,id);
  await checked(page,id,true);
 }
 assert.equal(await page.getByText('挑戰 9/9',{exact:true}).count(),1);
 assert.equal(await page.getByText('外觀 0/9',{exact:true}).count(),1);
 await go(page,'#/trophies','獎盃列表');
 await page.locator('#status').selectOption('all');
 assert.equal(await page.locator('#results .record').count(),41);
 assert.equal(await page.evaluate(()=>localStorage.getItem('game-companion.synthetic-other.progress')),'sentinel');

 // Inject an IndexedDB write failure and verify it rolls back and can retry.
 await page.evaluate(()=>{
  const put=IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put=function(...args){
   if(args[1]==='progress')throw new DOMException('synthetic quota','QuotaExceededError');
   return put.apply(this,args);
  };
  window.restoreSyntheticPut=()=>{IDBObjectStore.prototype.put=put;};
 });
 await record(page,'t14').click();
 await status(page,'儲存空間不足');
 assert.equal(await record(page,'t14').isChecked(),false);
 await page.evaluate(()=>window.restoreSyntheticPut());
 await page.locator('#retry').click();
 await checked(page,'t14',true);

 const mobileContext=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
 const mobile=await mobileContext.newPage();
 mobile.on('pageerror',error=>errors.push(error.message));
 await mobile.goto(entry+'#/roadmap/campaign/improvements');
 await status(mobile,'本機進度已就緒');
 assert.equal(await mobile.locator('#menu').evaluate(el=>el.open),false);
 assert.equal(await mobile.locator('.gc-game-name').isVisible(),true);
 assert.equal(await mobile.locator('#improvements .record').count(),17);
 await screenshots(mobile,'minecraft-legends-mobile-roadmap');
 const exceeds=tab=>tab.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 for(const width of [320,360,390,721,768,1440,1920]){
  await mobile.setViewportSize({width,height:800});
  for(const [hash,heading] of [
   ['#/','Minecraft 傳奇'],['#/roadmap/campaign/improvements','Storied · 結盟與攻城'],['#/multiplayer/custom-versus','多人指引'],
   ['#/trophies','獎盃列表'],['#/collections/improvements','收藏清單'],['#/worlds','戰役世界'],
   ['#/tactics/launcher','戰術與兵種'],['#/lost','失落傳奇'],['#/sources','來源與版本'],
  ]){
   await go(mobile,hash,heading);
   assert.equal(await exceeds(mobile),false,width+' '+hash);
  }
 }
 await mobile.setViewportSize({width:360,height:800});
 await go(mobile,'#/trophies','獎盃列表');
 await screenshots(mobile,'minecraft-legends-mobile-trophies');
 await mobile.locator('#t01 button').focus();
 await mobile.keyboard.press('Enter');
 assert.equal(await mobile.locator('#details-t01').isVisible(),true);
 await mobile.getByRole('button',{name:'備份與還原',exact:true}).click();
 assert.equal(await exceeds(mobile),false);
 await screenshots(mobile,'minecraft-legends-mobile-backup');
 await mobile.keyboard.press('Escape');
 assert.equal(await mobile.locator('#backup-dialog').isVisible(),false);
 await mobileContext.close();
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({passed:true,checks:['desktop and seven widths','cross-page and cross-tab state','IME and scoped filters','world creation, naming and archive','trophy and Lost Legends separation','custom setting boundaries','undo including stale ABA','safe import with stale preview','synthetic quota rollback and retry','keyboard, layout and deep links']}));
}finally{await browser.close();}
