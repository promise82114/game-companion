import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {prepareUiLayout} from './prepare-ui-layout.mjs';
import {prepareAssets as prepareNmh3Assets} from '../games/no-more-heroes-3/scripts/prepare-assets.mjs';
await prepareNmh3Assets();
await prepareUiLayout();
const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.join(root,'_site');
// 唯一可清除的產物為 repo 內 _site；不接受外部傳入的刪除路徑。
assert.equal(path.dirname(output),path.resolve(root));
await fs.rm(output,{recursive:true,force:true});await fs.mkdir(output,{recursive:true});
const modules=[];
for(const item of await fs.readdir(path.join(root,'games'),{withFileTypes:true})){
 if(!item.isDirectory())continue;
 const moduleRoot=path.join(root,'games',item.name);
 const config=JSON.parse(await fs.readFile(path.join(moduleRoot,'module.json'),'utf8'));
 if(config.publicationStatus==='research'&&config.publishResearchPreview!==true&&!process.argv.includes('--include-research'))continue;
 assert.equal(config.slug,item.name);assert.match(config.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
 assert.equal(config.publicPath,'games/'+config.slug+'/');assert.equal(config.entry,'dist/index.html');
 if(config.cloudWritesEnabled)assert.equal(config.cloudSafety,'per-grant-conditional-probe','寫入必須有逐次授權條件驗證閘門');
 await fs.access(path.join(moduleRoot,config.entry));
 await fs.cp(path.join(moduleRoot,'dist'),path.join(output,'games',config.slug),{recursive:true});modules.push(config);
}
await fs.cp(path.join(root,'tools/sync-safety'),path.join(output,'sync-safety'),{recursive:true});
await fs.cp(path.join(root,'shared'),path.join(output,'shared'),{recursive:true});
// Grounded 僅使用既有純合併 core，不載入登入或 Drive adapter。
await fs.copyFile(path.join(root,'games/talos2/dist/shared/sync-core.js'),path.join(output,'shared/merge-core.js'));
assert.ok(modules.length>0);assert.equal(new Set(modules.map(m=>m.gameId)).size,modules.length);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let html=await fs.readFile(path.join(root,'portal/index.html'),'utf8');
const presentation={
 'resident-evil-requiem':{kind:'roadmap',features:['三周目導航','PS5 本體 50 座獎盃','收藏查漏與區域示意圖']},
 'minecraft-legends':{kind:'roadmap',features:['PS5 本體 31 座與免費更新 10 座','三輪戰役、多人房與收集查漏','九個失落傳奇挑戰']},
 'monster-hunter-stories':{kind:'roadmap',features:['51 座 PS4 獎盃與故事路線','100 隻噗吱豬、調合書與支線','戰鬥速查、培養與終局']},
 'tails-of-iron-2':{kind:'roadmap',features:['PS5 本體 27 座與擴充 6 座','原創探索圖與跨頁收藏','研究預覽，逐項標記資料缺口']},
 'party-animals':{kind:'roadmap',features:['28 座 PS5 獎盃','116 項成就分組查閱與勾選','19 張地圖賽前速查']},
 'dynasty-warriors-origins':{kind:'roadmap',features:['PS5 本篇 44 座與 DLC 12 座','逐章攻略、改命與收藏查漏','研究預覽，逐項標記資料缺口']},
 'tails-noir':{kind:'roadmap',features:['27座PS5本體獎盃','三輪章節路線與TC動態分流','35張對話卡與獨立條件核對']},
 'tin-hearts':{kind:'roadmap',features:['逐關文字解答與原創SVG','L44兩配置／L51跨房路線','30盃、全員及雞查漏']},
 'no-more-heroes-3':{kind:'roadmap',features:['普通十章與八階段研磨路線','100植樹、67扭蛋與52配方','故事SS、時光機Death與57防衛']},
 cocoon:{kind:'roadmap',features:['18座PS5本體獎盃','百分比機關與Boss路線','11位月亮先祖與獨立跳盃追蹤']},
 'astro-bot':{kind:'roadmap',features:['44 座本體／19 座追加獎盃','300 救援、120 拼圖與10秘密出口','逐關文字路線與獨立追加攻略']},
 'titanfall-2':{kind:'roadmap',features:['九章首輪戰役路線','46頭盔、8配置與7核心','51盃與個人畢業目標']},
 'cat-quest-iii':{kind:'roadmap',features:['31 座 PS5 本體獎盃','19 段航海路線','原版96裝備與專項查漏']},
 'cat-quest-ii':{kind:'roadmap',features:['20 座 PS4 本體獎盃','六階段路線與67支線','地城、法術與裝備查漏']},
 'a-little-to-the-left':{kind:'roadmap',features:['48 座 PS5 本體獎盃','五章逐題文字與解法查漏','每日整理與乾淨首輪提醒']},
 'like-a-dragon-infinite-wealth':{kind:'roadmap',features:['65 座 PS5 本體獎盃','110 攝影、90 追憶逐點查漏','14 章路線與52支線']},
 'dragon-quest-iii-hd-2d-remake':{kind:'roadmap',features:['42 座 PS5 獎盃','110 徽章、121 魔物、163 討伐','全技能與試煉查漏']},
 'musou-orochi-z':{kind:'checklist',features:['96 名武將與武器','140 個劇本激難紀錄','特技與鍊成素材']},
 'ball-x-pit':{kind:'roadmap',features:['64 個 PS5 獎盃','128 格本體通關','基地、配方與圖鑑']},
 'edf-wb':{kind:'checklist',features:['武器與角色','配件收集','手動 Drive 同步']},
 'edf-wb2':{kind:'checklist',features:['救出分布','關卡筆記','手動 Drive 同步']},
 mycopunk:{kind:'checklist',features:['雙語裝備攻略','隱藏解鎖','配裝模擬']},
 talos2:{kind:'roadmap',features:['60 個本體獎盃','8 階段','三市長分歧']},
 grounded:{kind:'roadmap',features:['46 個本體獎盃','庭院示意圖','章節直達與周目追蹤']},
 edfir:{kind:'roadmap',features:['52 關任務','55 架 Drone','44 盃含白金']},
 'thank-goodness-youre-here':{kind:'roadmap',features:['33 個本體獎盃','8 階段','跨階段追蹤']}
};
html=html.replace('<!--GAME_COUNT-->',String(modules.length)).replace('<!--GAME_LIST-->',modules.map(m=>{
 const info=presentation[m.slug]||{kind:'checklist',features:[]};
 const openLabel=m.slug==='party-animals'?'開啟全獎盃攻略':['dynasty-warriors-origins','monster-hunter-stories','tails-of-iron-2','minecraft-legends','resident-evil-requiem'].includes(m.slug)&&m.publicationStatus==='research'?'開啟研究預覽':info.kind==='roadmap'?'開啟白金攻略':'開啟收集手帳';
 return `<article class="game" data-kind="${info.kind}"><a class="game-cover" href="${m.publicPath}" tabindex="-1" aria-hidden="true"><img src="covers/${m.slug}.svg" alt="" width="600" height="360"></a><div class="game-body"><h3>${escape(m.title)}</h3><p>${escape(m.description||'武器、角色、配件與關卡收集手帳')}</p><ul class="game-features">${info.features.map(label=>`<li>${escape(label)}</li>`).join('')}</ul><div class="game-footer"><a class="open-game" href="${m.publicPath}">${openLabel} <span aria-hidden="true">→</span></a>${m.legacyUrl?`<a class="original" href="${escape(m.legacyUrl)}">舊站 ↗</a>`:''}</div></div></article>`;
}).join('\n'));
await fs.cp(path.join(root,'portal/covers'),path.join(output,'covers'),{recursive:true});
await fs.copyFile(path.join(root,'portal/catalogue.js'),path.join(output,'catalogue.js'));
await fs.writeFile(path.join(output,'index.html'),html);await fs.copyFile(path.join(root,'portal/portal.css'),path.join(output,'portal.css'));await fs.writeFile(path.join(output,'.nojekyll'),'');
console.log(JSON.stringify({built:true,directory:'_site',modules:modules.map(m=>m.slug)}));
