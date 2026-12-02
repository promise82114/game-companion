import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import early from '../research/early.mjs';
const root=new URL('../',import.meta.url),files=['base.json','levels-late.json','dlc.json','early-audit.json'];
const chunks=[early];for(const file of files)chunks.push(JSON.parse(await fs.readFile(new URL('research/'+file,root),'utf8')));
const d={gameId:'astro-bot',dataVersion:'2026-12-02.1',researchedAt:'2026-12-02',sources:[],groups:[{id:'base',name:'PS5 本體',originalName:'ASTRO BOT'}],galaxies:[
 ['crash-site','墜落基地'],['gorilla-nebula','猩猩星雲'],['tentacle-system','觸手星系'],['serpent-starway','巨蛇星路'],['camo-cosmos','迷彩宇宙'],['feather-cluster','羽毛星團'],['deja-vu-dimension','似曾相識次元'],['lost-galaxy','失落星系'],['final-challenge','最終大師挑戰']
].map(([id,name])=>({id,name,scope:'base'})),levels:[],steps:[],collectibles:[],trophies:[],gaps:[],coverage:[],researchHashes:{}};
const kinds={bot:'機器人',puzzle:'拼圖',secretExit:'秘密出口',present:'禮物',gachaKey:'扭蛋關鍵道具'};
for(const chunk of chunks){d.sources.push(...chunk.sources);d.groups.push(...(chunk.groups||[]));d.trophies.push(...(chunk.trophies||[]));d.steps.push(...(chunk.steps||[]));d.collectibles.push(...(chunk.collectibles||[]));d.gaps.push(...(chunk.gaps||[]).map(g=>typeof g==='string'?{title:'研究範圍與差異',detail:g}:{...g,title:g.title||g.id,detail:g.detail||g.message||g.description}));
 for(const raw of chunk.levels||[]){const l={...raw,entry:raw.entry||raw.prerequisiteText||'依星圖提示進入。',walk:raw.walk||raw.normalGoal||'依下方地標順序前進，取得收藏後抵達終點完成正常出口；支路及秘密出口另有提醒。'};
  if(raw.steps){for(const [index,s] of raw.steps.entries()){
   const isItem=Object.hasOwn(kinds,s.kind),id=s.id;
   if(isItem)d.collectibles.push({...s,id,levelId:l.id,scope:l.scope,name:(s.kind==='bot'&&s.originalName?`${s.originalName} 機器人`:`${kinds[s.kind]} ${s.ordinal}`),vip:!!s.originalName,counterClass:s.kind==='bot'?'crew':undefined});
   d.steps.push({...s,id:'step-'+id,levelId:l.id,scope:l.scope,title:kinds[s.kind]+' '+s.ordinal+'｜'+s.landmark,order:(s.order||index+1)*10,collectibleIds:isItem?[id]:[],trophyIds:[]});
  }}
  delete l.steps;d.levels.push(l);
 }
}
// 原始來源列表保留各信度；相同來源ID只能對應同一頁。
const sourceMap=new Map();for(const s of d.sources){const old=sourceMap.get(s.id);if(old&&old.url!==s.url)throw Error('來源ID重複且網址不同：'+s.id);sourceMap.set(s.id,s);}d.sources=[...sourceMap.values()];
// 特殊收集以實際路線錨點插入，不以兩份資料各自的序號直接拼接。
for(const [i,value] of [0,35,36,45,55,56,59,95].entries()){const s=d.steps.find(s=>s.id==='bot-of-war-raven-'+(i+1));if(s)s.order=value;}
for(const id of ['mighty-chewy','wako-tako']){const l=d.levels.find(l=>l.id===id);l.botRequirement=id==='mighty-chewy'?20:60;l.entry+=` 需至少${l.botRequirement}個機器人。`;}
const glossary={Ratchet:'拉捷特',Rivet:'蕾薇特','Crash Bandicoot':'袋狼克拉修',Jak:'傑克','Solid Snake':'固蛇','Psycho Mantis':'精神螳螂','Gray Fox':'灰狐',PaRappa:'巴拉巴',Lammy:'拉米',Spike:'史派克',Toro:'多樂貓',Ryu:'隆','MLB The Show player':'棒球選手',Yorda:'優爾妲',Ico:'伊寇',Deacon:'迪肯',Kena:'凱娜',Quill:'奎爾',Ellie:'艾莉',Joel:'喬爾',Infected:'感染者',Kratos:'克雷多斯',Atreus:'阿特柔斯',Angrboda:'安格爾波達',Thrud:'斯露德',Freya:'芙蕾雅',Thor:'索爾',Mimir:'密米爾',Brok:'布羅克',Sindri:'辛德里','Leon Kennedy':'里昂',Teddie:'熊田',Aigis:'埃癸斯','Ken Masters':'肯','Pro Golfer':'職業高爾夫球手','Nervous Ape':'緊張猴','Natural Ape':'自然猴','Cheeky Ape':'頑皮猴','Aerial Ape':'空中猴','Crazy Ape':'瘋狂猴','Sky-Walking Ape':'空行猴','Self-Aware Ape':'自覺猴','Goofy Ape':'傻氣猴','Shy Ape':'害羞猴',Specter:'斯貝達'};
for(const c of d.collectibles)if(glossary[c.originalName])c.name=glossary[c.originalName]+'機器人';
const audit=chunks.at(-1);for(const audited of audit.verifiedLevels||[]){const levelId=audited.levelId,sid='audit-ps-'+levelId;if(!sourceMap.has(sid))continue;const l=d.levels.find(l=>l.id===levelId);if(l)l.sourceIds=[...new Set([...l.sourceIds,sid])];for(const c of d.collectibles.filter(c=>c.levelId===levelId)){if(levelId==='apes-on-the-loose'&&c.kind==='bot')continue;c.sourceIds=[...new Set([...c.sourceIds,sid])];c.confidence='交叉核對';}}
for(const finding of audit.findings||[]){const c=d.collectibles.find(c=>c.id===finding.target);if(c)c.sourceIds=[...new Set([...c.sourceIds,...finding.sourceIds])];}
for(const t of d.trophies){
 if(t.requirements?.counter==='basePuzzles')t.conditionTree={kind:'puzzle',scope:'base',min:t.requirements.gte};
 if(t.id==='trophy-money-well-spent')t.conditionTree={counter:'gacha',min:150};
 if(t.id==='trophy-the-golden-bot')t.conditionTree={all:[{kind:'puzzle',scope:'base',min:120},{kind:'bot',scope:'base',counterClass:'crew',min:300}]};
}
const order=['crash-site','gorilla-nebula','tentacle-system','serpent-starway','camo-cosmos','feather-cluster','deja-vu-dimension','lost-galaxy','final-challenge',...d.groups.filter(g=>g.id!=='base').map(g=>g.id)];
for(const l of d.levels){if(l.id==='great-master-challenge')l.galaxyId='final-challenge';if(l.scope!=='base'&&!d.galaxies.some(g=>g.id===l.galaxyId))d.galaxies.push({id:l.galaxyId,name:d.groups.find(g=>g.id===l.scope)?.name||l.galaxyId,scope:l.scope});
 if(/(?:space|map)$/.test(l.id)||l.originalName?.includes('Space Map'))l.isMap=true;
 l.counts=l.counts||{};l.prerequisiteIds=l.prerequisiteIds||[];
 l.steps=d.steps.filter(s=>s.levelId===l.id).sort((a,b)=>(a.order||0)-(b.order||0)).map(s=>s.id);
 l.collectibles=d.collectibles.filter(r=>r.levelId===l.id).map(r=>r.id);
 for(const k of Object.keys(kinds))if(l.counts[k]===undefined)l.counts[k]=d.collectibles.filter(r=>r.levelId===l.id&&r.kind===k).length;
 const gap=d.gaps.find(g=>g.levelId===l.id&&g.severity==='content-gate');if(gap)l.gap=gap.detail;
 if(l.routeStatus?.includes('待'))l.gap=l.gap||l.routeStatus;
 if(l.redBirdSeconds)l.walk+=` 全救援需快於紅鳥：${l.redBirdSeconds}秒；單關獎盃只需救任一名。`;
 if(l.blueBirdSeconds)l.walk+=` 藍鳥門檻：${l.blueBirdSeconds}秒。`;
}
d.levels.sort((a,b)=>order.indexOf(a.galaxyId)-order.indexOf(b.galaxyId)||(a.order||0)-(b.order||0));
for(const s of d.steps){const l=d.levels.find(l=>l.id===s.levelId);s.scope=s.scope||l?.scope;s.collectibleIds=s.collectibleIds||[];s.trophyIds=s.trophyIds||[];s.prerequisiteIds=s.prerequisiteIds||[];}
for(const c of d.collectibles){const s=d.steps.find(s=>s.collectibleIds?.includes(c.id));for(const key of ['action','landmark','success','recovery','risk'])c[key]=c[key]||s?.[key]||'';c.counterClass=c.counterClass||(c.kind==='bot'?'crew':undefined);if(c.counterClass==='animal')c.name+='（動物夥伴，獨立計數）';if(c.counterClass==='master')c.name+='（最終特殊機器人）';}
for(const t of d.trophies){t.prerequisiteIds=t.prerequisiteIds||[];t.levelIds=t.levelIds||[];t.recovery=t.recovery||'回星圖重玩本關；以PS5實際跳盃確認。';}
for(const file of ['early.mjs',...files])d.researchHashes[file]=createHash('sha256').update((await fs.readFile(new URL('research/'+file,root),'utf8')).replace(/\r\n/g,'\n')).digest('hex');
const base=d.collectibles.filter(c=>c.scope==='base');const crew=base.filter(c=>c.kind==='bot'&&c.counterClass==='crew');
d.coverage=[`本體獎盃 ${d.trophies.filter(t=>t.scope==='base').length}/44；追加獎盃 ${d.trophies.filter(t=>t.scope!=='base').length}/19。`,
 `本體一般救援 ${crew.length}/300；最終特殊機器人 ${base.filter(c=>c.counterClass==='master').length}/1；動物夥伴 ${base.filter(c=>c.counterClass==='animal').length} 獨立記錄。`,
 `本體拼圖 ${base.filter(c=>c.kind==='puzzle').length}/120；秘密出口 ${base.filter(c=>c.kind==='secretExit').length}/10。`,
 `追加關卡 ${d.levels.filter(l=>l.scope!=='base').length}/16；追加機器人 ${d.collectibles.filter(c=>c.scope!=='base'&&c.kind==='bot').length}/27；冬日禮物 ${d.collectibles.filter(c=>c.kind==='present').length}/15。`,
 `${d.sources.length}筆實際查閱來源。逐件位置多為單一攻略來源，交叉核對範圍見各筆來源信度；完整關卡清單不等於全路線已交叉核實。`,
 `PS5安裝版本號、逐點取得與跳盃尚未實機驗收。最新追加範圍依本次官方公告及獎盃清單研究，不以搜尋無結果當作不存在後續更新的證明。`];
const output=JSON.stringify(d,null,2)+'\n',url=new URL('dist/data.json',root);
if(process.argv.includes('--check')){if(await fs.readFile(url,'utf8')!==output)throw Error('data.json與研究檔不一致，請執行prepare-data');}else await fs.writeFile(url,output);
console.log(JSON.stringify({levels:d.levels.length,steps:d.steps.length,collectibles:d.collectibles.length,trophies:d.trophies.length,baseCrew:crew.length}));
