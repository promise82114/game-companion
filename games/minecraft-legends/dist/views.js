import {trophies,tiers} from './trophies.js';
import {categories,collections} from './collection.js';
import {chapters,modes,steps,stepById,stepLink,multiplayer} from './route.js';
import {lost,resources,units,buildings,sources,gaps} from './reference.js';
import {collectionCount,collectionTotal,done,trackedCategories} from './model.js';

export const h=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const pages={home:'首頁',roadmap:'戰役路線',multiplayer:'多人指引',trophies:'獎盃列表',collections:'收藏清單',tactics:'戰術與兵種',lost:'失落傳奇',worlds:'戰役世界',sources:'來源與版本'};
const sectionTitle={trophies:'相關獎盃',collection:'順路收藏'};
const stateOptions={pending:'尚未完成',all:'全部',done:'已完成'};
const editionOptions={all:'全部',base:'本體',update:'免費更新'};
const chapterModes={all:'全部',storied:'Storied 故事',legendary:'Legendary 傳奇',custom:'Custom 自訂',multiplayer:'多人'};
const normalize=value=>value.normalize('NFKC').toLowerCase().trim();
const title=(zh,intro)=>'<div class="page-title"><h1>'+h(zh)+'</h1>'+(intro?'<p>'+h(intro)+'</p>':'')+'</div>';
const name=({zh,en})=>'<strong>'+h(zh)+'</strong>'+(en?'<small class="original" lang="en">'+h(en)+'</small>':'');
const details=(summary,content,key)=>'<details'+(key?' data-detail="'+key+'"':'')+'><summary>'+summary+'</summary>'+content+'</details>';
const manual=(state,key,open)=>state.open.has(key)?state.open.get(key):open;
const sourceLink=id=>'<a href="'+h(sources[id].url)+'" target="_blank" rel="noopener noreferrer">'+h(sources[id].name)+' ↗</a>';
const stepAnchor=id=>'<a href="'+stepLink(id)+'">前往'+h(stepById.get(id).zh)+'</a>';
const bar=(count,total)=>'<progress aria-label="完成比例" value="'+count+'" max="'+total+'"></progress>';
const metric=(label,count,total,url)=>'<a class="metric" href="'+url+'"><span>'+h(label)+'</span><strong>'+count+'<small> / '+total+'</small></strong><small>'+Math.round(count/total*100)+'%</small>'+bar(count,total)+'</a>';
const select=(id,label,options,value)=>'<label>'+label+'<select id="'+id+'">'+Object.entries(options).map(([key,row])=>
 '<option value="'+h(key)+'"'+(key===value?' selected':'')+'>'+h(row)+'</option>').join('')+'</select></label>';
const check=(state,row,world,label,dataGroup=row.group)=>'<input type="checkbox" data-row="'+row.id+'" data-group="'+dataGroup+
 '" aria-label="'+h(label+' '+row.zh)+'"'+(world?' data-world="'+world+'"':'')+
 (done(state.data,{...row,group:dataGroup},world)?' checked':'')+(state.ready?'':' disabled')+'>';
const worldControl=(state,mode,includeAll=false)=>{
 const options=Object.fromEntries(Object.entries(state.data.worlds).filter(([id,world])=>
  (includeAll||world.mode===mode)&&(!world.archived||id===state.world))
  .map(([id,world])=>[id,world.name+(world.archived?'（封存）':'')]));
 return '<div class="world-control">'+(Object.keys(options).length?select('world-control','核對世界',options,state.world):'<p>先新增此模式的戰役世界，便可保存階段與收藏。</p>')+
  '<a href="#/worlds">管理戰役世界</a></div>';
};
function rowTracking(state,row){
 if(!row.track||!state.world)return '';
 const count=collectionCount(state.data,row.track,state.world), total=collectionTotal(row.track);
 return '<small class="tracking"><a href="#/collections/'+row.track+'">'+h(categories[row.track].zh)+' '+count+'/'+total+'</a>'+
  (count===total?' · 請核對 PS5 獎盃':'')+'</small>';
}
function recordRow(state,row,inline=null){
 const isTrophy=row.group==='trophies';
 const world=row.group==='collection'?state.world:undefined;
 const compact=inline&&done(state.data,row,world);
 const tier=isTrophy?'<span class="tier" data-tier="'+row.tier+'" aria-label="'+tiers[row.tier]+'盃">'+tiers[row.tier]+'</span>':'';
 const rowId=inline?inline+'-'+row.id:row.id;
 const detailKey='details-'+rowId;
 const related=isTrophy
  ?stepAnchor(row.step)+' · '+sourceLink('ps')+' · '+sourceLink(stepById.get(row.step).source)
  :stepAnchor(row.step)+' · '+sourceLink(row.source);
 const what=isTrophy?'確認實際跳盃':'核對已取得';
 const expand=manual(state,detailKey,false);
 return '<div class="record'+(compact?' compact':'')+'" role="row" id="'+rowId+'">'+
  '<div class="record-name" role="cell">'+(world||isTrophy?'<label class="check-target">'+check(state,row,world,what)+'</label>':'')+tier+'<span>'+name(row)+'</span></div>'+
  '<div class="record-condition" role="cell">'+(compact?'':h(row.condition)+rowTracking(state,row))+'</div>'+
  '<div class="record-action" role="cell"><button type="button" data-detail-button="'+detailKey+'" aria-expanded="'+expand+'" aria-controls="'+detailKey+'" aria-label="詳情 '+h(row.zh)+'">詳情</button>'+
  '</div><div class="row-extra" role="cell" id="'+detailKey+'"'+(expand?'':' hidden')+'>'+
    (row.guide?'<p>'+h(row.guide)+'</p>':'')+(compact?'<p>'+h(row.condition)+'</p>':'')+'<p>'+related+'</p></div></div>';
}
function table(state,rows,group,{inline=false,scroll=false}={}){
 if(!rows.length)return '<p class="empty" tabindex="-1">目前沒有符合條件的項目。可切換狀態、分類或清除搜尋。</p>';
 return '<div class="table-frame'+(scroll?' scroll-frame':'')+'"><div role="table" aria-label="'+h(sectionTitle[group])+'" class="check-table">'+
 '<div class="table-head" role="row"><span role="columnheader">名稱</span><span role="columnheader">'+(group==='trophies'?'跳盃條件':'取得線索')+'</span><span role="columnheader">攻略</span></div>'+
 rows.map(row=>recordRow(state,row,inline)).join('')+'</div></div>';
}
function trophyCount(state,edition){
 return trophies.filter(row=>(!edition||row.edition===edition)&&done(state.data,row)).length;
}
function nextFor(state,mode=state.mode){
 const world=state.pickWorld(mode);
 return steps.find(row=>chapters[row.chapter]?.mode===mode&&!done(state.data,row,world));
}
function home(state){
 const next=nextFor(state);
 const six=trophies.filter(t=>stepById.get(t.step).chapter==='multiplayer'&&!done(state.data,t)).length;
 const hasPlatinum=done(state.data,trophies[0]);
 const base=trophyCount(state,'base');
 return title('Minecraft 傳奇','PS5 戰役與全獎盃攻略。內含劇透。')+
 '<div class="metrics">'+metric('本體獎盃',base,31,'#/trophies/base')+metric('免費更新',trophyCount(state,'update'),10,'#/trophies/update')+
 metric('全部獎盃',trophyCount(state),41,'#/trophies')+metric('失落傳奇',lost.filter(row=>done(state.data,row)).length,9,'#/lost')+'</div>'+
 '<section class="next-panel"><h2>繼續遊玩</h2>'+worldControl(state,state.mode,true)+
 (next?'<a class="primary action" href="'+stepLink(next.id)+'">繼續'+h(next.zh)+' →</a>':
  '<a class="primary action" href="#/trophies">前往獎盃查漏 →</a>')+
 (hasPlatinum?'<p>已確認 PS5 白金。</p>':base===30?'<p>本體 30 個條件已勾選，請確認實際白金跳盃。</p>':'')+
 (six?'<p>還有 '+six+' 座連線獎盃可核對。<a href="#/multiplayer/preflight">先做多人預檢</a></p>':'')+'</section>'+
 '<div class="feature-grid">'+[
  ['#/roadmap/opening','Storied 故事戰役','從教學和探索走到三勢力與通關查漏。'],
  ['#/roadmap/legendary','Legendary 傳奇戰役','獨立開局，從村莊防守到最終首領。'],
  ['#/roadmap/custom','Custom 自訂戰役','開局前核對物理設定，再安排雙盃與補漏。'],
  ['#/collections','收藏清單','按世界找坐騎、魔像、動物、特殊塔及井改良。'],
  ['#/tactics','兵種與攻城','找前線配置、資源和遠距紅石發射器。'],
  ['#/lost','失落傳奇','從九個挑戰選關，核對通關與外觀。'],
 ].map(([url,heading,copy])=>'<a class="feature" href="'+url+'"><strong>'+heading+'</strong><span>'+copy+'</span></a>').join('')+'</div>';
}
export function listResults(state){
 const isTrophy=state.route.page==='trophies';
 const isLost=state.route.page==='lost';
 const {query,status,category,edition,tier,mode}=state.filters;
 const items=isTrophy?trophies:isLost?lost:collections;
 const needsWorld=!isTrophy&&!isLost;
 const rows=items.filter(row=>{
  if(isTrophy&&(edition!=='all'&&row.edition!==edition||tier!=='all'&&row.tier!==tier||
    mode!=='all'&&(chapters[stepById.get(row.step).chapter]?.mode??'multiplayer')!==mode))return false;
  if(needsWorld&&row.category!==category)return false;
  const marked=done(state.data,row,needsWorld?state.world:undefined);
  return (status==='all'||marked===(status==='done'))&&normalize(row.id+' '+row.zh+' '+row.en+(isLost?' '+row.reward:'')).includes(normalize(query));
 });
 return '<div id="results-caption" tabindex="-1"><strong>'+rows.length+' 項</strong>'+
  '<span id="inline-feedback" role="status">'+h(state.listNotice)+'</span>'+
  (state.undo&&state.listNotice?'<button type="button" data-action="undo">撤銷</button>':'')+'</div>'+
  (isLost?lostRows(state,rows):table(state,rows,isTrophy?'trophies':'collection',{scroll:isTrophy}));
}
function filters(state){
 const isTrophy=state.route.page==='trophies', isLost=state.route.page==='lost';
 return '<div class="filters"><label>搜尋'+(isTrophy?'獎盃':isLost?'挑戰':'此類收藏')+'<input id="query" type="search" value="'+h(state.filters.query)+'" placeholder="輸入名稱或編號"></label>'+
  select('status','狀態',stateOptions,state.filters.status)+
  (isTrophy?select('edition','範圍',editionOptions,state.filters.edition)+select('tier','級別',{all:'全部',...tiers},state.filters.tier)+
   select('mode','遊玩路線',chapterModes,state.filters.mode):'')+'</div>';
}
function checklist(state){
 const isTrophy=state.route.page==='trophies';
 if(isTrophy)return title('獎盃列表','PS5 本體 31 座、免費更新 10 座。遊戲實際跳盃後再勾選。')+
 '<div class="metrics trophy-metrics">'+metric('本體',trophyCount(state,'base'),31,'#/trophies/base')+metric('免費更新',trophyCount(state,'update'),10,'#/trophies/update')+
 metric('全部',trophyCount(state),41,'#/trophies')+'</div>'+
 (!done(state.data,trophies[0])&&trophyCount(state,'base')===30?'<p class="warning">本體其他 30 座已勾選，請確認 PS5 白金是否跳出。</p>':'')+
 filters(state)+'<div id="results">'+listResults(state)+'</div>';
 const category=state.filters.category;
 return title('收藏清單','每個戰役世界有獨立收藏紀錄。從路線或這裡勾選都會同步。')+
 worldControl(state,state.mode,true)+'<nav class="metrics" aria-label="收藏分類">'+trackedCategories.map(id=>
 metric(categories[id].zh,collectionCount(state.data,id,state.world),collectionTotal(id),'#/collections/'+id)).join('')+'</nav>'+
 '<h2>'+h(categories[category].zh)+'</h2><p>'+h(categories[category].note)+'</p>'+
 '<p><a href="#/tactics/resources">資源與生態速查</a></p>'+filters(state)+'<div id="results">'+listResults(state)+'</div>';
}
function routeRows(step){
 const cups=trophies.filter(row=>row.step===step.id);
 if(step.id==='terrain')cups.push(trophies[6]);
 if(step.id==='legend-finale')cups.push(trophies[5]);
 const items=collections.filter(row=>row.category===step.category);
 return {cups,items};
}
function progressFor(state,step){
 const {cups,items}=routeRows(step);
 const group=[step,...cups,...items];
 const count=group.filter(row=>done(state.data,row,state.world)).length;
 return {count,total:group.length};
}
function stage(state,step){
 const {cups,items}=routeRows(step);
 const sameWorld=step.chapter==='multiplayer'||state.world;
 const complete=[step,...cups,...items].every(row=>done(state.data,row,state.world));
 const open=manual(state,step.id,!complete)||state.route.target===step.id&&!state.open.has(step.id);
 const warning=step.warning?'<p class="warning">'+h(step.warning)+'</p>':'';
 const targets=items.length?'<h3>順路收藏</h3><p>'+h(categories[step.category].note)+'</p>'+table(state,items,'collection',{inline:step.id}):'';
 return '<section class="stage" id="'+step.id+'" tabindex="-1">'+warning+
 '<div class="stage-heading">'+(sameWorld?'<label class="check-target">'+check(state,step,step.chapter==='multiplayer'?undefined:state.world,'完成階段')+'</label>':'')+
 '<h2>'+h(step.zh)+'</h2><button type="button" class="toggle" data-detail-button="'+step.id+'" aria-controls="body-'+step.id+
 '" aria-expanded="'+open+'" aria-label="收合或展開 '+h(step.zh)+'">'+(open?'收合':'展開')+'</button></div>'+
 '<div id="body-'+step.id+'" class="stage-body"'+(open?'':' hidden')+'><p class="trigger">'+h(step.trigger)+'</p>'+
 '<ol>'+step.actions.map(action=>'<li>'+h(action)+'</li>').join('')+'</ol><p>'+h(step.finish)+'</p>'+
 (step.id==='custom-setup'?setupChecks('campaign'):step.id==='custom-versus'?setupChecks('versus'):'')+
 (cups.length?'<h3>相關獎盃</h3>'+table(state,cups,'trophies',{inline:step.id}):'')+targets+
 (step.id==='legend-front'||step.id==='bastion'?'<p><a href="#/tactics/launcher">前往遠距發射器打法</a></p>':'')+
 (step.id==='review'?'<p><a href="#/trophies">查看尚未取得的獎盃</a></p>':'')+'</div></section>';
}
function setupChecks(mode){
 const flags=mode==='campaign'?[['jump','高跳已開啟']]:
  [['players','已安排至少 2 名真人'],['walls','牆已停用'],['gates','門已停用'],['tech','全部科技已解鎖']];
 const resourceLabels={wood:'木',stone:'石',iron:'鐵',coal:'煤',redstone:'紅石',diamond:'鑽石',lapis:'青金石',prismarine:'海磷石'};
 const settings=mode==='campaign'?'<div class="settings-inputs"><label>玩家擊退 %<input type="number" data-criterion="knockback" min="0" placeholder="建議 250"></label>'+
  '<label>全局重力 %<input type="number" data-criterion="gravity" min="10" max="500" placeholder="建議 50"></label></div>':
  '<div class="settings-resources"><strong>勾選初始量已設 9999 的資源</strong><div class="actions">'+Object.entries(resourceLabels).map(([key,label])=>
   '<label class="check"><input type="checkbox" data-criterion="'+key+'" data-resource>'+label+'</label>').join('')+'</div></div>';
 return '<fieldset data-checks="'+mode+'"><legend>開局設定核對</legend><p>依遊戲畫面核對。這些選項只用於本次準備，勝利或通關後再查看跳盃。</p>'+
 settings+flags.map(([key,label])=>'<label class="check"><input type="checkbox" data-criterion="'+key+'">'+label+'</label>').join('')+
 '<output aria-live="polite">逐項核對設定。</output></fieldset>';
}
function sectionNav(state,rows){
 return '<nav aria-label="遊玩段落" class="section-nav">'+rows.map(step=>{
  const {count,total}=progressFor(state,step);
  return '<a href="'+stepLink(step.id)+'"'+(state.route.target===step.id?' aria-current="location"':'')+'>'+
   '<strong>'+h(step.zh)+'</strong><small>'+count+' / '+total+'</small>'+bar(count,total)+'</a>';
 }).join('')+'</nav>';
}
function roadmap(state){
 const {chapter}=state.route;
 const rows=steps.filter(step=>step.chapter===chapter);
 const next=nextFor(state,chapters[chapter].mode);
 return title(chapters[chapter].zh,chapters[chapter].intro)+worldControl(state,chapters[chapter].mode)+
 '<nav class="chapter-links" aria-label="戰役章節">'+Object.entries(chapters).map(([id,row])=>'<a href="#/roadmap/'+id+'"'+
 (id===chapter?' aria-current="page"':'')+'>'+h(row.zh)+'</a>').join('')+'</nav>'+
 (next?'<p><a href="'+stepLink(next.id)+'">繼續'+h(next.zh)+' →</a></p>':'')+
 (chapter==='finale'&&['t12','t16','t17','t18','t35','t36'].some(id=>!done(state.data,trophies.find(row=>row.id===id)))
  ?'<p class="warning">最後一族的基地還在時，先<a href="#/roadmap/campaign/siege">核對易缺的攻城獎盃</a>。通關後敵人與設施可能無法補刷。</p>':'')+
 sectionNav(state,rows)+rows.map(step=>stage(state,step)).join('');
}
function multiplayerPage(state){
 return title('多人指引','先確認公開房能開局，再用合作、標準私房與自訂對戰處理其餘獎盃。')+
 '<div class="room-grid"><p><strong>合作戰役</strong><br>兩人載入同一世界</p><p><strong>標準公開對戰</strong><br>劍擊最後一擊</p>'+
 '<p><strong>標準私人對戰</strong><br>青金石與殘血獲勝</p><p><strong>自訂對戰</strong><br>禁牆門與開局優勢</p></div>'+
 sectionNav(state,multiplayer)+multiplayer.map(step=>stage(state,step)).join('');
}
function lostRows(state,rows){
 if(!rows.length)return '<p>目前沒有符合條件的挑戰。</p>';
 return rows.map(row=>'<article class="lost-card record" id="'+row.id+'"><h2>'+name(row)+'</h2><p>'+h(row.condition)+'</p><p>'+h(row.guide)+'</p>'+
 '<div class="lost-actions"><label class="check">'+check(state,row,undefined,'完成挑戰')+'完成挑戰</label><label class="check">'+
 check(state,row,undefined,'取得外觀','rewards')+'已取得外觀 <small lang="en">'+h(row.reward)+'</small></label></div><p>'+sourceLink(row.source)+
 (row.id==='lost-snow'?' · '+sourceLink('snowVideo'):'')+'</p></article>').join('');
}
function lostPage(state){
 const completed=lost.filter(row=>done(state.data,row)).length,rewards=lost.filter(row=>done(state.data,{...row,group:'rewards'})).length;
 return title('失落傳奇','在遊戲的 Lost Legends 或市集找免費挑戰。過關與領到外觀可分別核對。')+
 '<p><strong>挑戰 '+completed+'/9</strong> · <strong>外觀 '+rewards+'/9</strong></p>'+filters(state)+'<div id="results">'+listResults(state)+'</div>';
}
const referenceRows=rows=>'<dl class="reference-list">'+rows.map(([zh,en,desc])=>'<div><dt>'+name({zh,en})+'</dt><dd>'+h(desc)+'</dd></div>').join('')+'</dl>';
function tactics(){
 return title('戰術與兵種','依作戰問題找合用部隊、前線配置及資源。')+
 '<nav class="chapter-links" aria-label="戰術段落"><a href="#/tactics/launcher">遠砲配置</a><a href="#/tactics/units">兵種</a><a href="#/tactics/buildings">建築</a><a href="#/tactics/resources">資源</a></nav>'+
 '<section id="launcher"><h2>高難攻城 · 遠距紅石發射器</h2><ol>'+
 '<li>先提高紅石與鑽石容量。舊攻略以三砲共 300 紅石、觀測站 200 鑽石備料，木石等另備，到建造選單核對。</li>'+
 '<li>從敵塔射程外淨化，選有熔岩溝或地形阻隔的安全區。發射器置於觀測站與維修小屋有效範圍，外側以骷髏和防禦塔守護。</li>'+
 '<li>手動瞄準威脅砲位的塔，再打傳送門。砲各自交替發射，冷卻期間補防線。</li>'+
 '<li>戰勝後確認遊戲顯示的拆除回收，搬下一處。先撤前線增援，再拆支援設施。</li></ol>'+
 '<div class="battle-diagram" aria-label="攻城配置示意，從己方到敵方"><b>維修小屋＋觀測站</b><span>→</span><b>發射器交替射擊</b><span>→</span><b>淨化邊界／敵塔／傳送門</b></div>'+
 '<p>'+stepAnchor('legend-front')+' · '+sourceLink('bastion')+'</p></section>'+
 '<section id="units"><h2>兵種搭配</h2>'+referenceRows(units)+'<p><a href="#/collections/firsts">查四尊初始魔像</a></p></section>'+
 '<section id="buildings"><h2>常用戰術建築</h2>'+referenceRows(buildings)+'</section>'+
 '<section id="resources"><h2>資源與生態</h2>'+referenceRows(resources)+'<p>'+sourceLink('resources')+'</p></section>';
}
function worlds(state){
 const entries=Object.entries(state.data.worlds);
 return title('戰役世界','戰役階段、坐騎和其他收藏按世界保存。獎盃則對應這份 PS5 獎盃組。')+
 '<form id="world-form" class="world-form" aria-label="新增戰役世界"><label>世界名稱<input name="world-name" required maxlength="48"></label>'+
 select('world-mode','世界類型',modes,state.mode)+'<button type="submit">新增世界</button></form>'+
 entries.map(([id,world])=>'<form class="world-row" data-world-form="'+id+'">'+
 '<p><strong>'+h(modes[world.mode])+'</strong>'+(world.archived?' · 已封存':id===state.pickWorld(world.mode)?' · 目前選用':'')+'</p>'+
 '<label>世界名稱<input name="world-name" value="'+h(world.name)+'" required maxlength="48"></label><div class="actions">'+
 '<button type="submit">重新命名</button><button type="button" data-action="archive" data-world-id="'+id+'">'+(world.archived?'解除封存':'封存')+'</button>'+
 '<button type="button" data-action="open-world" data-world-id="'+id+'">'+(world.archived?'查看封存攻略':'開啟世界攻略')+'</button></div></form>').join('');
}
function evidence(){
 return title('來源與版本','網站資料以 PS5 獎盃組為準，戰術與部分達成方法有跨平台參考。')+
 '<h2>目前的實機查證範圍</h2><ul>'+gaps.map(gap=>'<li>'+h(gap)+'</li>').join('')+'</ul>'+
 '<h2>公開來源</h2><ul class="source-list">'+Object.entries(sources).map(([id,source])=>'<li>'+sourceLink(id)+'<p>'+h(source.note)+'</p></li>').join('')+'</ul>';
}
export function view(state){
 const render={home,roadmap,multiplayer:multiplayerPage,trophies:checklist,collections:checklist,tactics,lost:lostPage,worlds,sources:evidence};
 return render[state.route.page](state);
}
