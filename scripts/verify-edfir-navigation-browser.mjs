import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from './browser-runtime.mjs';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:4190/game-companion/';
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL||'msedge'});
const context=await browser.newContext({serviceWorkers:'block',viewport:{width:1440,height:700}});
const page=await context.newPage();page.setDefaultTimeout(15000);
const errors=[];page.on('pageerror',e=>errors.push(e.message));await context.route('https://**',r=>r.abort());
const read=()=>page.evaluate(async()=>{const {createStore}=await import('../../shared/roadmap-store.js'),{config}=await import('./model.js'),store=createStore(config,window.SideProjectSync);try{return await store.open();}finally{store.close();}});
const arm=()=>page.evaluate(()=>{
 window.navChanges=0;window.pageRenders=0;window.navLinks=[...document.querySelectorAll('.rail-shortcuts a')];
 window.navObserver?.disconnect();window.pageObserver?.disconnect();
 window.navObserver=new MutationObserver(rows=>{window.navChanges+=rows.filter(row=>row.type==='childList').length;});window.navObserver.observe(document.querySelector('#handbook-nav'),{childList:true,subtree:true});
 window.pageObserver=new MutationObserver(rows=>{window.pageRenders+=rows.length;});window.pageObserver.observe(document.querySelector('#app'),{childList:true});
});
const stable=async(scroll,oneRender=true)=>{
 const state=await page.evaluate(()=>({same:window.navLinks.every(el=>el.isConnected),changes:window.navChanges,renders:window.pageRenders,scroll:document.querySelector('.rail').scrollTop,groups:[...document.querySelectorAll('.rail-shortcuts')].map(el=>({hidden:el.hidden,count:el.querySelectorAll('a').length,display:getComputedStyle(el).display}))}));
 assert.equal(state.same,true);assert.equal(state.changes,0);if(oneRender)assert.equal(state.renders,1);assert.ok(Math.abs(state.scroll-scroll)<1,JSON.stringify(state));assert.deepEqual(state.groups.map(g=>[g.hidden,g.count,g.display]),[[false,6,'grid'],[false,6,'grid']]);
};
try{
 await page.goto(base+'games/edfir/');await page.locator('#platinum-stage').waitFor();const before=await read();assert.equal(await page.locator('#progress-overview').count(),1);
 await page.evaluate(()=>document.querySelector('.rail').scrollTop=80);const initialScroll=await page.locator('.rail').evaluate(el=>el.scrollTop);assert.ok(initialScroll>0);await arm();
 await page.locator('#platinum-shortcuts [data-stage="cleanup"]').click();await page.locator('#platinum-cleanup').waitFor();await stable(initialScroll);
 await arm();await page.locator('#platinum-stage').selectOption('story');await page.locator('#platinum-story').waitFor();await stable(initialScroll);
 await page.locator('#mission-shortcuts [data-mission-link="m11"]').scrollIntoViewIfNeeded();const missionScroll=await page.locator('.rail').evaluate(el=>el.scrollTop);await arm();
 await page.locator('#mission-shortcuts [data-mission-link="m11"]').click();await page.locator('#mission-m11').waitFor();await stable(missionScroll,false);assert.equal(await page.locator('[data-mission-row]').count(),10);
 await arm();await page.locator('#range-filter').selectOption('2');await page.locator('#mission-m21').waitFor();await stable(missionScroll,false);
 await page.locator('#handbook-nav [data-view="drones"]').scrollIntoViewIfNeeded();const mainScroll=await page.locator('.rail').evaluate(el=>el.scrollTop);await arm();await page.locator('#handbook-nav [data-view="drones"]').click();await page.locator('h1').filter({hasText:'收集中心'}).waitFor();await stable(mainScroll);
 await page.goBack();await page.locator('#mission-m21').waitFor();
 assert.deepEqual(await read(),before);
 // 明確勾選合成任務引發 refresh，也不得重建或收起導覽。
 await arm();await page.locator('[data-mission="m21"]').check();await page.locator('#mission-m21 .mission-body').waitFor({state:'hidden'});await stable(missionScroll,false);
 for(const width of [2560,1920,1440,1024,768,390,320]){
  await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width);
 }
 // 手機只收起外層功能選單；再次打開時兩組子分類仍全部可用。
 await page.setViewportSize({width:390,height:900});await page.locator('#nav-toggle').click();await page.locator('#platinum-shortcuts [data-stage="upgrade"]').click();await page.locator('#platinum-upgrade').waitFor();assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'false');await page.locator('#nav-toggle').click();assert.equal(await page.locator('.rail-shortcuts a:visible').count(),12);
 await page.locator('#handbook-nav [data-view="platinum"]').click();assert.equal(await page.locator('#handbook-nav [data-view="overview"]').count(),0);assert.equal(await page.locator('#handbook-nav>a').count(),9);assert.equal(await page.locator('#progress-overview').count(),1);assert.match(await page.locator('.summary-goals').innerText(),/推薦下一步|剩餘目標/);assert.equal(await page.evaluate(()=>document.getElementById('progress-overview').compareDocumentPosition(document.querySelector('.platinum-stage'))&Node.DOCUMENT_POSITION_FOLLOWING),4);
 // 總覽網址相容、整合區段不重複；更新目前任務保持階段與原有完成紀錄。
 const savedBefore=await read();await page.goto(base+'games/edfir/?view=overview');await page.locator('#progress-overview').waitFor();assert.deepEqual(await read(),savedBefore);assert.match(await page.locator('h1').innerText(),/白金/);
 await page.locator('#platinum-stage').selectOption('upgrade');await page.locator('#current-select').selectOption('m25');await page.waitForFunction(()=>document.getElementById('current-mission').textContent==='M25');assert.equal(await page.locator('#platinum-upgrade').count(),1);assert.deepEqual((await read()).missions,savedBefore.missions);
 for(const width of [2560,1920,1440,1024,768,390,320]){await page.setViewportSize({width,height:900});assert.equal(await page.locator('#progress-overview').count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'integrated overview overflow '+width);}
 await fs.mkdir('outputs/edfir',{recursive:true});await page.setViewportSize({width:1440,height:700});await page.locator('#handbook-nav [data-view="platinum"]').click();await page.locator('#platinum-start').waitFor();await page.screenshot({path:'outputs/edfir/navigation-stable-1440.png'});
 assert.deepEqual(errors,[]);console.log(JSON.stringify({passed:true,checks:['persistent expanded subcategories','zero sidebar child mutations','single stage render','sidebar scroll retained','main navigation without reload','mission group and filter navigation','manual progress refresh','read-only browsing','7 viewport widths','mobile outer menu and 12 child links','overview integrated above route / 9 menu entries']}));
}finally{await context.close();await browser.close();}
