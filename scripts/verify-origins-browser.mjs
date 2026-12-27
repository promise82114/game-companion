import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from './browser-runtime.mjs';
import {fresh,storagePrefix} from '../games/dynasty-warriors-origins/dist/model.js';
import {trophies} from '../games/dynasty-warriors-origins/dist/data.js';

const base=(process.env.TEST_BASE_URL||'http://127.0.0.1:4190/game-companion/').replace(/\/?$/,'/');
const url=base+'games/dynasty-warriors-origins/';
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:960},acceptDownloads:true});
context.setDefaultTimeout(8000);
const cases=[];
const errors=[];
try {
  await context.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
  const tab=await context.newPage();
  const other=await context.newPage();
  for(const page of [tab,other]) page.on('pageerror',error=>errors.push(error.message));
  const visit=async(page,hash)=>{
    await page.goto(url+hash);
    await page.locator('.gc-game-home').waitFor();
    await page.waitForFunction(()=>document.querySelector('#main h1')?.textContent!=='真・三國無雙 起源');
  };
  const navigate=async(page,hash,pattern)=>{
    await page.evaluate(hash=>location.hash=hash,hash);
    await page.waitForFunction(pattern=>document.querySelector('#main h1')?.textContent.includes(pattern),pattern);
  };
  const checkbox=(page,group,id)=>page.locator('[data-group="'+group+'"][data-id="'+id+'"]');
  async function check(page,group,id,value=true) {
    const input=checkbox(page,group,id).first();
    if (await input.isChecked()===value) return;
    // A completed pending item can disappear before setChecked re-reads its DOM state.
    await input.click();
    await page.waitForFunction(({database,group,id,value})=>new Promise((resolve,reject)=>{
      const open=indexedDB.open(database);
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>{
        const db=open.result;
        const tx=db.transaction('records','readonly');
        const record=tx.objectStore('records').get('progress');
        tx.oncomplete=()=>{
          db.close();
          resolve(record.result[group]?.[id]?.value===value);
        };
        tx.onerror=()=>{db.close();reject(tx.error);};
      };
    }),{database:storagePrefix+'progress.v1',group,id,value});
    await page.waitForFunction(()=>document.getElementById('feedback').textContent.includes('已保存'));
  }
  async function text(page,selector,pattern) {
    await page.waitForFunction(({selector,pattern,flags})=>new RegExp(pattern,flags).test(document.querySelector(selector)?.innerText||''),
      {selector,pattern:pattern.source,flags:pattern.flags},{timeout:8000});
    assert.match(await page.locator(selector).first().innerText(),pattern);
  }
  const restore=async(page,payload,name='合成測試.json')=>{
    await page.locator('#open-backup').click();
    await page.locator('#import-file').setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(JSON.stringify(payload))});
  };
  const closeBackup=async page=>page.locator('#backup-dialog .gc-dialog-heading button').click();
  await visit(tab,'#/');
  await text(tab,'#feedback',/進度儲存在此瀏覽器/);
  await text(tab,'#main h1',/攻略首頁/);
  assert.equal(await tab.locator('#first-route, #current-battle').count(),0);
  const readGeometry=()=>{const b=document.querySelector('.workspace').getBoundingClientRect();return {x:b.x,w:b.width,over:document.documentElement.scrollWidth>innerWidth};};
  assert.deepEqual(await tab.evaluate(readGeometry),{x:244,w:1196,over:false});
  await tab.locator('#main a[href="#/roadmap/ch01"]').click();
  await tab.locator('#entry-ch01-village .battle-body .phase').first().waitFor({state:'visible'});
  await tab.locator('#chapter-jump').selectOption('shu-ch05');
  await text(tab,'main h1',/第 5 章/);
  await navigate(tab,'#/','攻略首頁');
  await navigate(tab,'#/roadmap/wei-ch05','第 5 章');
  assert.equal(await tab.locator('[data-group="runSteps"], a:has-text("返回遊玩進度")').count(),0);
  cases.push('首頁無遊玩定位／自由切章／桌面外框');

  await navigate(tab,'#/roadmap/ch01','第 1 章');
  await check(tab,'done','ch01-wan');
  assert.equal(await tab.locator('#entry-ch01-wan .phase h3').getByText('戰中',{exact:true}).count(),0);
  assert.equal(await checkbox(tab,'done','mount-bay').first().isChecked(),false);
  await check(tab,'done','ch01-wan',false);
  await tab.locator('#entry-ch01-wan .phase h3').getByText('戰中',{exact:true}).waitFor();
  await navigate(tab,'#/roadmap/ch02/ch02-assassination','第 2 章');
  await text(tab,'#entry-ch02-assassination .warning',/東南牢房救荀攸/);
  assert.ok(await checkbox(tab,'done','record-xun-you-rescue').count());
  cases.push('戰役收合與掉落獨立／荀攸提醒');

  await navigate(tab,'#/roadmap/fates','改命、結局與通關後');
  await tab.locator('.page-tabs a[href="#/roadmap/fates/shu"]').click();
  await tab.locator('#entry-fate-shu-ch05-changban').waitFor();
  assert.equal(await tab.locator('#entry-fate-wei-ch05-bailang').count(),0);
  await tab.locator('.page-tabs a[href="#/roadmap/fates/wu"]').click();
  await tab.locator('#entry-fate-wu-ch03-xiangyang').waitFor();
  await tab.locator('.page-tabs a[href="#/roadmap/fates/wei"]').click();
  await tab.locator('#entry-fate-wei-ch05-bailang').waitFor();
  assert.equal(await tab.locator('#start-run, #active-run, [data-group="runFates"]').count(),0);
  await check(tab,'done','fate-wei-ch05-chibi');
  await navigate(tab,'#/roadmap/wei-ch05/wei-ch05-chibi','第 5 章');
  await text(tab,'#entry-fate-wei-ch05-chibi',/郭嘉存活前置/);
  assert.equal(await checkbox(tab,'done','fate-wei-ch05-chibi').isChecked(),true);
  assert.equal(await checkbox(tab,'done','fate-wei-ch05-bailang').isChecked(),false);
  await navigate(tab,'#/recovery','回溯查漏');
  await tab.locator('#main a[href="#/ultimate/base/challenge-wei-ch05-huarong-gear"]').click();
  await text(tab,'#entry-challenge-wei-ch05-huarong-gear',/魏普通華容道/);
  cases.push('改命勢力分頁／獨立勾選／普通華容道查漏');

  await navigate(tab,'#/roadmap/ch01','第 1 章');
  await visit(other,'#/collections/coin');
  await other.locator('#search').fill('#1 幽州');
  await check(tab,'done','coin-ground-you-01');
  await other.waitForFunction(()=>document.getElementById('coin-total')?.textContent==='1');
  assert.equal(await other.locator('#entry-coin-ground-you-01').count(),0);
  assert.equal(await other.locator('#search').inputValue(),'#1 幽州');
  await other.locator('#state').selectOption('all');
  await check(other,'done','coin-ground-you-01',false);
  await tab.waitForFunction(()=>!document.querySelector('[data-id="coin-ground-you-01"]').checked);
  await tab.locator('#undo').click();
  await text(tab,'#feedback',/同一欄位/);
  assert.equal(await other.locator('#category').count(),0);
  await other.locator('.page-tabs a[href="#/collections/peace-reward"]').click();
  await text(other,'#main h1',/道標領獎/);
  assert.equal(await other.locator('#search').inputValue(),'');
  await other.locator('#search').fill('幽州');
  await check(other,'done','peace-you-tier-1');
  await other.locator('#entry-peace-you-tier-1').waitFor({state:'detached'});
  await other.locator('.page-tabs a[href="#/collections/coin"]').click();
  await text(other,'#coin-total',/^3$/);
  await other.locator('[data-counter="coins"]').fill('500');
  await other.locator('[data-counter="coins"]').press('Tab');
  await text(other,'#coin-actual',/500 枚.*差額 497/);
  await navigate(other,'#/collections/accessory/accessory-war-god','收藏清單');
  assert.equal(await checkbox(other,'done','accessory-war-god').isChecked(),false);
  await navigate(other,'#/trophies/base','PS5 獎盃');
  assert.equal(await other.locator('#search').inputValue(),'');
  assert.equal(await other.locator('#state').inputValue(),'pending');
  cases.push('同 ID 跨分頁／取消與撤銷衝突／古錢、太平及 500 對帳／跨功能清除篩選');

  await navigate(tab,'#/roadmap/ch02','第 2 章');
  await text(tab,'[data-inline="mission-wei-training-1"]',/元化加入後.*活力香/);
  await check(tab,'done','mission-wei-training-1');
  await navigate(other,'#/collections/mission/mission-wei-training-1','收藏清單');
  await other.waitForFunction(()=>document.querySelector('#entry-mission-wei-training-1 input[data-id="mission-wei-training-1"]')?.checked===true);
  await check(other,'done','mission-wei-training-1',false);
  await tab.waitForFunction(()=>document.querySelector('[data-id="mission-wei-training-1"]')?.checked===false);
  await navigate(other,'#/trophies/base/trophy-base-14','PS5 獎盃');
  await text(other,'#entry-trophy-base-14',/0 \/ 48/);
  await navigate(tab,'#/roadmap/ch01','第 1 章');
  await check(tab,'done','bond-event-xiahou-yuan-1');
  await navigate(other,'#/collections/coin/bond-event-xiahou-yuan-1','收藏清單');
  await text(other,'#coin-total',/^4$/);
  await text(other,'#entry-bond-event-xiahou-yuan-1',/討伐軍營地旁/);
  cases.push('任務共用 ID、章初定位與 48 分母／新增古錢進帳一次');

  await navigate(tab,'#/officers','武將情誼');
  await tab.locator('#officer-jump').selectOption('li-dian');
  await text(tab,'#main h1',/李典/);
  await text(tab,'#entry-request-li-dian-4',/魏第四章.*老人.*古錢 3 枚/);
  await check(tab,'accepted','request-li-dian-4');
  await tab.locator('#entry-request-li-dian-4 a[href="#/roadmap/wei-ch04/request-li-dian-4"]').click();
  await text(tab,'[data-inline="request-li-dian-4"]',/尋找司馬法/);
  await navigate(other,'#/collections/coin/request-li-dian-4','收藏清單');
  await other.waitForFunction(()=>document.querySelector('#entry-request-li-dian-4 [data-group="accepted"]')?.checked===true);
  await check(tab,'done','request-li-dian-4');
  await text(other,'#coin-total',/^7$/);
  await navigate(tab,'#/officers/li-dian/request-li-dian-4','李典');
  await tab.waitForFunction(()=>document.querySelector('#entry-request-li-dian-4 [data-group="done"]')?.checked===true);
  await navigate(tab,'#/officers/zhang-he/letter-zhang-he-1','張郃');
  await check(tab,'done','letter-zhang-he-1');
  assert.equal(await checkbox(tab,'done','bond-event-zhang-he-1').isChecked(),false);
  await navigate(other,'#/roadmap/shu-ch03/letter-zhang-he-1','第 3 章');
  await other.waitForFunction(()=>document.querySelector('[data-id="letter-zhang-he-1"]')?.checked===true);
  assert.equal(await checkbox(other,'done','bond-event-zhang-he-1').isChecked(),false);
  await navigate(other,'#/data/guide/coin-ps5','來源、版本與覆蓋');
  await text(other,'#entry-coin-ps5',/390|郭嘉存活後來信/);
  cases.push('武將、戰役、古錢共用紀錄／具名委託加 3 枚／PS5 回收窗口');

  await navigate(tab,'#/roadmap/wu-ch05/wu-ch05-chibi','第 5 章');
  await text(tab,'[data-inline="record-wu-chibi-music"]',/聯軍組成大軍/);
  await navigate(other,'#/collections/music/record-wu-chibi-music','收藏清單');
  await text(other,'#entry-record-wu-chibi-music',/TALES OF WU/);
  await check(other,'done','record-wu-chibi-music');
  await tab.waitForFunction(()=>document.querySelector('[data-id="record-wu-chibi-music"]')?.checked===true);
  await navigate(tab,'#/roadmap/wei-ch04/wei-ch04-baima','第 4 章');
  await text(tab,'[data-inline="record-each-battle"]',/郭嘉附近、普通標記的元化/);
  await navigate(tab,'#/dlc/dlc-zhang/dlc-zhang-rescue','張角');
  await tab.locator('#entry-dlc-zhang-rescue summary').getByText(/鍛鍊場/).click();
  await text(tab,'[data-inline="training-ground-weapon-bow"]',/3 分 30 秒/);
  await check(tab,'done','training-ground-weapon-bow');
  await navigate(other,'#/collections/training-ground/training-ground-weapon-bow','收藏清單');
  await other.waitForFunction(()=>document.querySelector('#entry-training-ground-weapon-bow input[data-id="training-ground-weapon-bow"]')?.checked===true);
  await navigate(other,'#/trophies/visions/trophy-dlc-06','PS5 獎盃');
  await text(other,'#entry-trophy-dlc-06',/1 \/ 26/);
  assert.equal(await checkbox(other,'trophies','trophy-dlc-06').isChecked(),false);
  cases.push('吳赤壁音樂舊 ID／魏故事補漏／DLC 弓練武跨頁與 26 分母');

  await navigate(tab,'#/collections/art/art-base-sword-1','收藏清單');
  await check(tab,'done','art-base-sword-1');
  assert.equal(await checkbox(tab,'used','art-base-sword-1').isChecked(),false);
  await check(tab,'used','art-base-sword-1');
  assert.equal(await checkbox(tab,'mastered','art-base-sword-1').isChecked(),false);
  await navigate(tab,'#/dlc/dlc-dong','董卓');
  await text(tab,'#main',/本篇第一章後|待完成張角篇/);
  await navigate(tab,'#/collections/secret/secret-rain-chaos','收藏清單');
  await check(tab,'done','secret-rain-chaos');
  assert.equal(await checkbox(tab,'used','secret-rain-chaos').isChecked(),false);
  await check(tab,'used','secret-rain-chaos');
  cases.push('武藝取得、發動、精通獨立／DLC 待解鎖可讀／秘策取得與發動分開');

  const payload=fresh();
  for(const row of trophies.filter(row=>row.id!=='trophy-base-01')) payload.trophies[row.id]={value:true};
  payload.done['legacy-origins-note']={value:true,note:'僅合成資料'};
  payload.runSteps['first~ch01-village']={value:true,note:'合成舊周目'};
  payload.runFates['first~fate-shu-ch05-changban']={value:true,note:'合成舊改命'};
  await restore(tab,{gameId:'another-game'});
  await text(tab,'#backup-status',/匯入驗證失敗/);
  await closeBackup(tab);
  await restore(tab,payload);
  await tab.locator('#import-dialog').waitFor({state:'visible'});
  assert.equal(await tab.locator('#apply-import').isDisabled(),true);
  await tab.locator('#select-differences').click();
  await tab.locator('#download-before').click();
  await tab.locator('#backup-ack').check();
  assert.equal(await tab.locator('#apply-import').isEnabled(),true);
  await navigate(other,'#/roadmap/ch02/ch02-assassination','第 2 章');
  await check(other,'done','ch02-assassination');
  await text(tab,'#import-status',/重新比較/);
  assert.equal(await tab.locator('#apply-import').isDisabled(),true);
  await tab.locator('#cancel-import').click();
  await closeBackup(tab);
  await restore(tab,payload);
  await tab.locator('#select-differences').click();
  await tab.evaluate(()=>{
    const original=URL.createObjectURL;
    URL.createObjectURL=()=>{throw Error('合成下載失敗');};
    window.restoreTestDownload=()=>{URL.createObjectURL=original;};
  });
  await tab.locator('#download-before').click();
  await text(tab,'#import-status',/合成下載失敗/);
  assert.equal(await tab.locator('#apply-import').isDisabled(),true);
  await tab.evaluate(()=>window.restoreTestDownload());
  const downloaded=tab.waitForEvent('download');
  await tab.locator('#download-before').click();
  assert.match((await downloaded).suggestedFilename(),/before-import/);
  await tab.locator('#backup-ack').check();
  await tab.locator('#apply-import').click();
  await tab.locator('#backup-dialog').waitFor({state:'visible'});
  const exportEvent=tab.waitForEvent('download');
  await tab.locator('#export-progress').click();
  const backup=JSON.parse(await fs.readFile(await (await exportEvent).path(),'utf8'));
  assert.equal(backup.progress.done['legacy-origins-note'].note,'僅合成資料');
  assert.equal(backup.progress.runSteps['first~ch01-village'].note,'合成舊周目');
  assert.equal(backup.progress.runFates['first~fate-shu-ch05-changban'].note,'合成舊改命');
  assert.equal(backup.progress.done['ch02-assassination'].value,true);
  await closeBackup(tab);
  await navigate(tab,'#/roadmap/fates/shu','改命、結局與通關後');
  await tab.waitForFunction(()=>document.querySelector('#entry-fate-shu-ch05-changban [data-group="done"]')?.checked===true);
  await navigate(tab,'#/','攻略首頁');
  await text(tab,'.summary',/55\/56/);
  await text(tab,'.summary',/43\/44[\s\S]*12\/12/);
  await navigate(tab,'#/trophies/base/trophy-base-01','PS5 獎盃');
  await check(tab,'trophies','trophy-base-01');
  await navigate(tab,'#/','攻略首頁');
  await text(tab,'.summary',/56\/56/);
  cases.push('拒絕其他遊戲／下載失敗停止套用／過期預覽／未知 ID 保留／43＋12 與實際白金');

  await tab.evaluate(()=>{
    const original=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){
      if (args[1]==='progress') throw new DOMException('合成空間不足','QuotaExceededError');
      return original.apply(this,args);
    };
    window.restoreTestPut=()=>{IDBObjectStore.prototype.put=original;};
  });
  await navigate(tab,'#/collections/coin/coin-ground-you-16','收藏清單');
  await checkbox(tab,'done','coin-ground-you-16').check();
  await text(tab,'#feedback',/未保存.*合成空間不足/);
  assert.equal(await checkbox(tab,'done','coin-ground-you-16').isChecked(),false);
  await tab.evaluate(()=>window.restoreTestPut());
  await tab.locator('#retry').click();
  await text(tab,'#feedback',/已保存/);
  assert.equal(await checkbox(tab,'done','coin-ground-you-16').isChecked(),true);
  const local=await tab.evaluate(async()=>({stores:(await indexedDB.databases()).map(db=>db.name),localKeys:Object.keys(localStorage)}));
  assert.deepEqual(local,{stores:[storagePrefix+'progress.v1'],localKeys:[]});
  cases.push('保存失敗可重試／資料庫命名隔離');

  await tab.setViewportSize({width:390,height:844});
  await visit(tab,'#/roadmap/shu-ch05/shu-ch05-changban');
  await text(tab,'#entry-shu-ch05-changban',/護百姓/);
  assert.equal(await tab.locator('#menu').evaluate(el=>el.open),false);
  assert.equal(await tab.locator('.gc-game-home').isVisible(),true);
  assert.deepEqual(await tab.evaluate(readGeometry),{x:0,w:390,over:false});
  await tab.locator('#chapter-jump').selectOption('wei-ch05');
  await text(tab,'#main h1',/曹操/);
  await tab.locator('#open-backup').click();
  assert.equal(Math.round((await tab.locator('#backup-dialog').boundingBox()).width),358);
  await tab.keyboard.press('Escape');
  await tab.locator('#backup-dialog').waitFor({state:'hidden'});
  assert.equal(await tab.locator('#open-backup').evaluate(el=>document.activeElement===el),true);
  for(const [width,x,w] of [[768,195,573],[1920,244,1620],[2560,244,1620]]) {
    await tab.setViewportSize({width,height:900});
    assert.deepEqual(await tab.evaluate(readGeometry),{x,w,over:false});
  }
  assert.deepEqual(errors,[]);
  cases.push('390px 導覽與備份視窗／Pages 子路徑深連結／外站斷線時攻略仍可讀');
  console.log(JSON.stringify({passed:true,cases}));
} finally {
  await context.close();
  await browser.close();
}
