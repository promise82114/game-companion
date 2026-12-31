import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from './browser-runtime.mjs';

const base=process.env.TEST_BASE_URL||'http://127.0.0.1:4190/game-companion/';
const url=new URL('games/party-animals/',base).href;
const browser=await chromium.launch({channel:'msedge',headless:true});
const errors=[];
const context=await browser.newContext({viewport:{width:1440,height:950},acceptDownloads:true});
const root=fileURLToPath(new URL('../_site/',import.meta.url));
async function configure(context){
  context.setDefaultTimeout(9000);
  await context.route('**/*',async route=>{
    const address=route.request().url();
    if(!address.startsWith(base))return route.abort();
    if(process.env.TEST_FROM_ARTIFACT!=='1')return route.continue();
    const relative=decodeURIComponent(new URL(address).pathname.slice(new URL(base).pathname.length));
    const file=path.resolve(root,relative.endsWith('/')||!relative?relative+'index.html':relative);
    if(!file.startsWith(path.resolve(root)+path.sep))return route.abort();
    try {await fs.access(file);await route.fulfill({path:file});}
    catch {await route.fulfill({status:404,body:'Missing local artifact'});}
  });
}
await configure(context);
const page=await context.newPage();
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
const wait=(page,selector,text)=>page.waitForFunction(([selector,text])=>document.querySelector(selector)?.textContent.includes(text),[selector,text]);
const go=async(page,hash)=>{
  if(!page.url().startsWith(url))await page.goto(url+'#'+hash);
  else await page.evaluate(hash=>{location.hash=hash;},hash);
  await page.locator('h1').waitFor();
};
const action=(page,value)=>page.locator('[data-action="'+value+'"]');
const saved=page=>wait(page,'#save-status','已儲存');
const testId='a-ichiban-sayonara';
const mapCounter='a-ichiban-hooray-the-earths-strongest-animal';
const checkItem=(page,id)=>page.locator('input[type="checkbox"][data-id="'+id+'"]');
const confirmable=page=>page.locator('#compare-dialog[open]');
const fileImport=(page,raw)=>page.locator('#import-file').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(raw)});
async function assertTableWidth(page){
  const columns=await page.locator('.trophy-table').evaluate(table=>{
    const cells=[...table.tHead.rows[0].cells];
    const right=table.getBoundingClientRect().right;
    const wideCells=[...table.querySelectorAll('.checklist-group th, .trophy-detail:not([hidden]) td')];
    return {
      headers:cells.length,
      rightGap:Math.abs(right-cells.at(-1).getBoundingClientRect().right),
      spans:wideCells.map(cell=>cell.colSpan),
      overflows:table.parentElement.scrollWidth>table.parentElement.clientWidth
    };
  });
  assert.equal(columns.headers,4);
  assert.ok(columns.rightGap<=1,'right-side table gap: '+columns.rightGap);
  assert.ok(columns.spans.every(span=>span===4));
  assert.equal(columns.overflows,false);
}

try{
  await go(page,'home');
  await saved(page);
  assert.match(await page.locator('h1').textContent(),/猛獸派對/);
  const portal=await context.newPage();
  await portal.goto(base);
  assert.match(await portal.locator('a.open-game[href="games/party-animals/"]').textContent(),/全獎盃攻略/);
  await portal.close();
  const dimensions=[[390,0,390,16],[720,0,720,16],[721,195,526,221],[768,195,573,221],[1100,195,905,221],
    [1101,244,857,290],[1440,244,1196,290],[1500,244,1256,308],[1920,244,1620,308],[2560,244,1620,308]];
  for(const [width,x,size,left] of dimensions){
    await page.setViewportSize({width,height:900});
    const metrics=await page.evaluate(()=>{
      const rect=document.querySelector('.workspace').getBoundingClientRect();
      const main=document.querySelector('main'),toolbar=document.querySelector('.workspace-bar');
      const attr=(element,prop)=>parseFloat(getComputedStyle(element)[prop]);
      return [rect.x,rect.width,main.getBoundingClientRect().x+attr(main,'paddingLeft'),
        toolbar.getBoundingClientRect().right-attr(toolbar,'paddingRight')-document.querySelector('#open-backup').getBoundingClientRect().right,
        document.documentElement.scrollWidth];
    });
    assert.deepEqual(metrics.map(Math.round),[x,size,left,0,width]);
  }
  await page.setViewportSize({width:1440,height:950});
  await go(page,'roadmap/R05');
  await page.locator('#R05[open]').waitFor();
  assert.equal(await checkItem(page,'R05').isChecked(),false);
  await checkItem(page,'R05').check();
  await page.waitForFunction(()=>!document.querySelector('#R05').open);
  await page.locator('#R05 summary').click();
  assert.equal(await checkItem(page,'R05').isChecked(),true);
  await page.locator('#R05 [data-action=bookmark]').click();
  await saved(page);
  await go(page,'home');
  await wait(page,'main','繼續閱讀');
  await go(page,'trophies');
  await page.locator('#t-level-50').waitFor();
  assert.equal(await page.locator('.trophy-row').count(),28);
  assert.equal(await page.locator('.trophy-table th.trophy-condition').isVisible(),true);
  const firstTrophy=page.locator('#t-level-50');
  assert.equal(await firstTrophy.locator('.trophy-detail').isVisible(),false);
  await firstTrophy.getByRole('button',{name:'動物 50 級・詳情'}).click();
  await firstTrophy.locator('.trophy-detail').waitFor();
  await assertTableWidth(page);
  await checkItem(page,'t-level-50').click();
  await firstTrophy.waitFor({state:'detached'});
  await page.locator('#undo').click();
  await firstTrophy.locator('.trophy-detail').waitFor();
  assert.equal(await checkItem(page,'t-level-50').isChecked(),false);
  await page.locator('[type=search]').fill('Animal Unlock');
  assert.equal(await page.locator('.trophy-row').count(),1);
  await page.locator('#navigation a[href="#maps"]').click();
  await page.locator('h1').getByText('地圖與賽前速查').waitFor();
  assert.equal(await page.locator('[type=search]').inputValue(),'');
  assert.equal(await page.locator('.map-group').count(),19);
  assert.equal(await page.locator('.map-frame .trophy-row').count(),66);
  assert.equal(await page.locator('main input[type=number]').count(),0);
  await page.locator('[data-view=map]').selectOption('ichiban');
  await page.waitForFunction(()=>document.activeElement?.closest('#map-ichiban'));
  await page.locator('#'+testId).waitFor();
  await wait(page,'#'+mapCounter+' .trophy-condition','贏 5 整場');
  const mapRow=page.locator('#'+testId);
  assert.match(await mapRow.locator('.trophy-condition').textContent(),/擊出場地造成淘汰/);
  assert.doesNotMatch(await mapRow.locator('.trophy-condition').textContent(),/僅擊暈/);
  assert.equal(await mapRow.locator('.trophy-detail').isVisible(),false);
  await mapRow.locator('[data-action=trophy-detail]').click();
  await mapRow.locator('.trophy-detail').waitFor();
  await wait(page,'#detail-'+testId,'確認不是僅擊暈');
  await assertTableWidth(page);
  const remote=await context.newPage();
  await go(remote,'planner/'+testId);
  await checkItem(remote,testId).waitFor();
  assert.equal(await checkItem(remote,testId).isChecked(),false);
  await checkItem(page,testId).check();
  await wait(page,'#map-ichiban','1 / 4');
  await wait(remote,'#planner-count','已勾 1 / 115');
  assert.equal(await checkItem(remote,testId).isChecked(),true);
  assert.equal(await page.locator('.map-frame .trophy-row').count(),66);
  await page.locator('#undo').click();
  await wait(page,'#map-ichiban','0 / 4');
  assert.equal(await checkItem(page,testId).isChecked(),false);
  await checkItem(page,testId).check();
  await wait(remote,'#planner-count','已勾 1 / 115');
  await checkItem(remote,testId).uncheck();
  await saved(remote);
  await wait(page,'#map-ichiban','0 / 4');
  await page.locator('#undo').click();
  await wait(page,'#notice-text','撤銷已停止');
  await go(page,'planner');
  await page.locator('.planner-frame .trophy-row').first().waitFor();
  assert.equal(await page.locator('.planner-frame .trophy-row').count(),116);
  for(const width of [721,768,1100,1440,1920,2560]){
    await page.setViewportSize({width,height:950});
    await assertTableWidth(page);
  }
  await page.setViewportSize({width:1440,height:950});
  assert.deepEqual((await page.locator('.planner-group th').allTextContents()).map(text=>text.replace(/ \d+ \/ \d+$/,'')),
    ['全獎盃必做','優先推薦','較難或需累積']);
  assert.equal(await page.locator('.planner-frame .trophy-record').last().getAttribute('id'),'a-platinum-animal');
  assert.equal(await page.locator('[data-action=eligibility], [data-action=batch], [data-action=recommend], [data-action=plan]').count(),0);
  assert.equal(await page.locator('#'+testId+' .trophy-detail').isVisible(),false);
  assert.equal(await page.locator('#a-platinum-animal .trophy-metric').textContent(),'總結 · 不列入 92');
  await go(page,'planner/'+testId);
  const row=page.locator('#'+testId);
  await row.locator('.trophy-detail').waitFor();
  await assertTableWidth(page);
  assert.equal(await page.locator('.planner-frame .trophy-row').count(),116,'deep link keeps the full checklist');
  const orderedIds=()=>page.locator('.planner-frame .trophy-record').evaluateAll(items=>items.map(item=>item.id));
  const beforeCheck=await orderedIds();
  await checkItem(page,testId).check();
  await wait(page,'#planner-count','已勾 1 / 115');
  assert.deepEqual(await orderedIds(),beforeCheck,'checking an achievement does not move its row');
  assert.equal(await checkItem(page,testId).isChecked(),true);
  await page.locator('[type=search]').fill('Sayonara');
  assert.equal(await page.locator('.planner-frame .trophy-row').count(),1);
  await assertTableWidth(page);
  await action(page,'clear').click();
  await page.waitForFunction(()=>document.querySelectorAll('.planner-frame .trophy-row').length===116);
  await go(page,'trophies/t-platinum-animal');
  await checkItem(page,'t-platinum-animal').waitFor();
  assert.equal(await checkItem(page,'t-platinum-animal').isChecked(),false);
  await go(page,'weekly');
  await page.locator('#t-keep-on-keeping-on .trophy-detail').waitFor();
  assert.ok(page.url().endsWith('#trophies/t-keep-on-keeping-on'));
  await go(page,'custom');
  await page.locator('#t-fight-everywhere .trophy-detail').waitFor();
  assert.ok(page.url().endsWith('#trophies/t-fight-everywhere'));
  assert.equal(await page.locator('#navigation a[href="#weekly"], #navigation a[href="#custom"]').count(),0);
  await go(page,'roadmap/R06');
  await page.locator('#R06 a[href="#trophies/t-fight-everywhere"]').waitFor();
  await page.locator('#open-backup').click();
  const download=page.waitForEvent('download');
  await page.locator('#export-progress').click();
  const raw=await fs.readFile(await (await download).path(),'utf8');
  const envelope=JSON.parse(raw);
  await fileImport(page,raw.replace('"schema": 1','"schema": 9'));
  await wait(page,'#backup-status','進度版本不相容');
  envelope.progress.moduleVersion='1.0.0';
  envelope.progress.settings.level=53;
  envelope.progress.weeks.legacy={startAt:'2026-12-01T09:00:00+08:00',endAt:'2026-12-08T09:00:00+08:00',
    taskTotal:1,sourceOfReset:'合成週期',tasks:[{id:'task',title:'合成任務',current:1,target:1,done:true}],allConfirmed:true};
  envelope.progress.custom.legacy={mapId:'ichiban',mapName:'Ichiban',room:'',people:7,win:true,confirmed:true,playedAt:'2026-12-05T09:00:00+08:00'};
  envelope.progress.extraFutureField={knownLater:5};
  envelope.progress.trophies['t-level-50']=true;
  const legacyAchievement={obtained:true,eligible:'no',blocked:'合成障礙',plan:'planned',version:'Synthetic-PS5'};
  envelope.progress.achievements[testId]=legacyAchievement;
  envelope.progress.achievements[mapCounter]={counter:5};
  await fileImport(page,JSON.stringify(envelope));
  await confirmable(page).waitFor();
  assert.equal(await page.locator('#apply-backup').isDisabled(),true);
  const before=page.waitForEvent('download');
  await page.locator('#download-recovery').click();
  const originals=JSON.parse(await fs.readFile(await (await before).path(),'utf8'));
  assert.equal(originals.before.progress.settings.level,undefined);
  assert.equal(JSON.parse(originals.incomingRaw).progress.settings.level,53);
  await page.locator('#backup-confirmed').check();
  await go(remote,'roadmap/R00');
  await checkItem(remote,'R00').check();
  await saved(remote);
  await page.locator('#apply-backup').click();
  await wait(page,'#compare-status','預覽已過期');
  await page.locator('#back-backup').click();
  await page.locator('#backup-dialog[open]').waitFor();
  await fileImport(page,JSON.stringify(envelope));
  await confirmable(page).waitFor();
  const second=page.waitForEvent('download');
  await page.locator('#download-recovery').click();
  await second;
  await page.locator('#backup-confirmed').check();
  await page.locator('#apply-backup').click();
  await confirmable(page).waitFor({state:'detached'});
  await go(page,'trophies/t-level-50');
  await checkItem(page,'t-level-50').waitFor();
  assert.equal(await checkItem(page,'t-level-50').isChecked(),true);
  await go(page,'home');
  await wait(page,'main','PSN 實得');
  assert.doesNotMatch(await page.locator('main').innerText(),/自訂房有效地圖|最佳.*週|53 \/ 100/);
  await page.locator('#open-backup').click();
  const fullPromise=page.waitForEvent('download');
  await page.locator('#export-all').click();
  const full=JSON.parse(await fs.readFile(await (await fullPromise).path(),'utf8'));
  assert.equal(full.progress.extraFutureField.knownLater,5);
  assert.equal(full.progress.settings.level,53);
  assert.deepEqual(full.progress.achievements[testId],legacyAchievement);
  assert.deepEqual(full.progress.achievements[mapCounter],{counter:5});
  assert.deepEqual(full.progress.weeks.legacy,envelope.progress.weeks.legacy);
  assert.deepEqual(full.progress.custom.legacy,envelope.progress.custom.legacy);
  assert.equal(full.progress.trophies['t-keep-on-keeping-on'],undefined);
  assert.equal(full.progress.trophies['t-fight-everywhere'],undefined);
  assert.ok(full.recovery.records.some(row=>row.key.startsWith('game-companion.party-animals.import.raw.')));
  await page.keyboard.press('Escape');
  await page.locator('#backup-dialog[open]').waitFor({state:'detached'});
  assert.equal(await page.locator('#open-backup').evaluate(el=>el===document.activeElement),true);
  await go(page,'sources');
  await page.locator('form[data-form=profile]').waitFor();
  assert.equal(await page.locator('.record a[rel="noopener noreferrer"]').count(),24);
  await page.locator('form[data-form=profile] [name=goalMode]').selectOption('casual');
  await page.locator('form[data-form=profile] button').click();
  await saved(page);
  await go(page,'planner/'+testId);
  await row.locator('.trophy-detail').waitFor();
  assert.equal(await checkItem(page,testId).isChecked(),true);
  assert.doesNotMatch(await row.innerText(),/合成障礙/);
  await go(page,'home');
  await wait(page,'main','享受遊戲');
  await go(page,'missions');
  await page.locator('#a-lab-welcome').waitFor();
  assert.equal(await page.locator('main article').count(),22);

  const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await configure(mobile);
  const phone=await mobile.newPage();
  phone.on('pageerror',error=>errors.push(error.message));
  await phone.goto(url+'#maps');
  await phone.locator('[data-view=map]').selectOption('gator-valley');
  await phone.waitForFunction(()=>document.activeElement?.closest('#map-gator-valley'));
  const reservoir=phone.locator('#a-gator-valley-reservoir-dogs');
  await reservoir.locator('.trophy-condition').waitFor();
  await reservoir.locator('[data-action=trophy-detail]').click();
  await wait(phone,'#detail-a-gator-valley-reservoir-dogs','分開試');
  await phone.locator('[type=search]').fill('Gator Valley');
  assert.equal(await phone.locator('.map-group').count(),1);
  assert.equal(await phone.locator('.map-frame .trophy-row').count(),4);
  assert.equal(await phone.locator('main input[type=number]').count(),0);
  await go(phone,'trophies');
  await phone.locator('#t-level-50 .trophy-condition').waitFor();
  assert.equal(await phone.locator('#t-level-50 .trophy-row td').count(),4);
  await phone.locator('#t-level-50 [data-action=trophy-detail]').click();
  await phone.locator('#t-level-50 .trophy-detail').waitFor();
  await go(phone,'planner');
  await phone.locator('.planner-frame').waitFor();
  assert.equal(await phone.locator('.planner-frame .trophy-row').count(),116);
  const phoneRow=phone.locator('#a-level-50');
  await phoneRow.locator('.trophy-condition').waitFor();
  await phoneRow.locator('[data-action=trophy-detail]').click();
  await phoneRow.locator('.trophy-detail').waitFor();
  await checkItem(phone,'a-level-50').check();
  await wait(phone,'#planner-count','已勾 1 / 115');
  assert.equal(await phone.locator('.planner-frame .trophy-row').count(),116);
  const phonePages=['home','roadmap/R06','planner','trophies','maps/gator-valley','missions','sources'];
  for(const target of phonePages){
    await phone.goto(url+'#'+target);
    await phone.locator('h1').waitFor();
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,'mobile overflow: '+target);
  }
  await phone.locator('#open-backup').click();
  assert.equal(Math.round((await phone.locator('#backup-dialog').boundingBox()).width),358);
  await phone.keyboard.press('Escape');
  await phone.locator('#menu > summary').click();
  await phone.locator('#navigation a[href="#home"]').click();
  await phone.locator('h1').getByText('猛獸派對 PS5 全獎盃攻略').waitFor();
  assert.equal(await phone.locator('#menu').getAttribute('open'),null);
  assert.equal(await phone.locator('.gc-game-icon svg').isVisible(),true);
  await phone.locator('#open-backup').click();
  await fileImport(phone,JSON.stringify(full));
  await confirmable(phone).waitFor();
  const phoneDownload=phone.waitForEvent('download');
  await phone.locator('#download-recovery').click();
  await phoneDownload;
  await phone.locator('#backup-confirmed').check();
  await phone.locator('#apply-backup').click();
  await confirmable(phone).waitFor({state:'detached'});
  await go(phone,'trophies/t-level-50');
  await checkItem(phone,'t-level-50').waitFor();
  assert.equal(await checkItem(phone,'t-level-50').isChecked(),true);

  const blocked=await browser.newContext();
  await configure(blocked);
  await blocked.addInitScript(()=>{
    const open=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(value,...args){
      if(globalThis.rejectTestWrites&&args[0]==='progress')throw Error('合成儲存失敗');
      return open.call(this,value,...args);
    };
  });
  const fault=await blocked.newPage();
  await fault.goto(url+'#trophies/t-level-50');
  await saved(fault);
  await fault.evaluate(()=>{globalThis.rejectTestWrites=true;});
  await checkItem(fault,'t-level-50').check();
  await wait(fault,'#notice-text','合成儲存失敗');
  assert.equal(await checkItem(fault,'t-level-50').isChecked(),false);
  await fault.evaluate(()=>{globalThis.rejectTestWrites=false;});
  await fault.locator('#retry').click();
  await saved(fault);
  assert.equal(await checkItem(fault,'t-level-50').isChecked(),true);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({passed:true,geometry:dimensions.map(row=>row[0]),mobilePages:phonePages.length,checks:'portal, roadmap, trophy table, planner, map lookup, retired links, legacy recovery, persistence, storage failure'}));
}catch(error){
  console.error(JSON.stringify({url:page.url(),errors,body:(await page.locator('body').innerText()).slice(0,700)}));
  throw error;
}finally{
  await browser.close();
}
