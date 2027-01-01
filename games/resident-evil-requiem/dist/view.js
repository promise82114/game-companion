import {categories,collectibles,allCollectibles,insanityCoins,rooms,safeCodes} from './collectibles.js';
import {routes} from './routes.js';
import {trophies} from './trophies.js';
import {difficultyNames,recipes,runInfo,sources,stageSaves,trophyNotes} from './support.js';
import {edges,mapKey,mapNames,markers} from './maps.js';
import {globalItem,itemKey,version} from './progress.js';

const entities = new Map([...allCollectibles,...trophies].map(item=>[item.id,item]));
const stages = new Map(Object.values(routes).flat().map(stage=>[stage.id,stage]));
export const getItem = id => entities.get(id);
export const getStage = id => stages.get(id);
export const gradeNames = {B:'銅',S:'銀',G:'金',P:'白金'};
const mapGlyph = {file:'文',raccoon:'浣',safe:'箱',bsaa:'櫃',seed:'苗',coin:'幣'};
export const esc = value => String(value??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const option = (id,name,value) => '<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(name)+'</option>';
const links = (ids) => ids.map(id=>external(sources[id].url,sources[id].label)).join(' · ');
const pageHead = (title,text='') => '<header class="page-head"><h1>'+esc(title)+'</h1>'+(text?'<p>'+esc(text)+'</p>':'')+'</header>';
export const external = (url,label) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const routeLink = (stage,label,target='') => '<a href="#/roadmap/'+stage+(target?'/'+target:'')+'">'+esc(label)+'</a>';
const listLink = item => '#/collections/'+item.type+'/'+item.id;
const mapLink = item => '#/maps/'+mapKey(rooms[item.room].map)+'/'+item.id;
const percent = (n,total) => Math.round(n/total*100);
const stat = (label,n,total,href) => '<a class="stat-card" href="'+href+'"><span>'+esc(label)+'</span><strong>'+n+'／'+total+'</strong><span class="meta">'+percent(n,total)+'%</span><progress value="'+n+'" max="'+total+'" aria-label="'+esc(label)+'完成度"></progress></a>';
export const templateFromStage = stage => stage.slice(0,2).toLowerCase();

export function applicable(item,difficulty) {
  if (item.insanityOnly) return difficulty==='insanity';
  return !item.normalOnly||difficulty!=='insanity';
}

export function nextStage(state, template) {
  return routes[template].find(stage=>stage.steps.some(step=>!done(state,'steps',state.activeRuns[template]+':'+step.id)))||routes[template].at(-1);
}
function runId(state,template=state.run) {
  return state.activeRuns[template];
}
function difficulty(state) {
  if (state.view==='maps'&&state.filters.mapDifficulty) return state.filters.mapDifficulty;
  return state.progress.runs[runId(state)]?.difficulty||runInfo[state.run].difficulty;
}
function done(state,group,key) {
  return state.progress[group][key]===true;
}
function checked(state,item) {
  const [group,key] = item.grade?['trophies',item.id]:itemKey(item,runId(state));
  return done(state,group,key);
}
function checkbox(state,group,key,label) {
  const mapMode=state.view==='maps'&&state.filters.mapDifficulty;
  const selectedMode=state.progress.runs[runId(state)]?.difficulty;
  return '<input type="checkbox" data-group="'+group+'" data-id="'+esc(key)+'" aria-label="'+esc(label)+'"'+
    (done(state,group,key)?' checked':'')+(state.writable&&!(group==='runCollectibles'&&mapMode&&mapMode!==selectedMode)?'':' disabled')+'>';
}
function nameOf(item) {
  return '<span class="name">'+(item.grade?'<span class="badge">'+gradeNames[item.grade]+'</span>':'')+
    esc(item.name)+'</span><span class="original" lang="en">'+esc(item.original)+'</span>';
}
function count(state,type) {
  if (type==='trophy') return trophies.filter(i=>checked(state,i)).length;
  return collectibles.filter(item=>item.type===type&&applicable(item,difficulty(state))&&checked(state,item)).length;
}
function marks(state,type,item) {
  const [group,key] = type==='trophy'?['trophies',item.id]:itemKey(item,runId(state));
  return checkbox(state,group,key,(type==='trophy'?'已實際跳盃：':'已取得：')+item.name);
}
function trophyTracking(state,item) {
  const type = Object.keys(categories).find(key=>categories[key][2]===item.id);
  if (!type) return '';
  const [name,total] = categories[type];
  const current = count(state,type);
  return '<p class="meta"><a href="#/collections/'+type+'">'+esc(name)+' '+current+'／'+total+' · 查漏</a>'+
    (current===total?' · 請在遊戲確認實際跳盃':'')+'</p>';
}
function itemDetails(state,item,showMap=true) {
  if (item.grade) return '<div class="item-detail">'+
    (trophyNotes[item.id]?'<p>'+esc(trophyNotes[item.id])+'</p>':'')+
    (item.id==='tr-31'?'<p><a href="#/support/recipes">核對九種配方</a></p>':'')+
    (item.id==='tr-37'?'<p>'+links(['S8a'])+'</p>':'')+
    '<p>'+routeLink(item.stageId,'前往取得段落：'+getStage(item.stageId).title,item.id)+'</p>'+
    '<p class="sources">'+links(item.sourceRefs)+'</p></div>';
  const code = item.type==='safe'?'<p><strong>'+esc(difficultyNames[difficulty(state)])+'箱碼</strong> '+esc(difficulty(state)==='insanity'?item.insanity:item.normal)+'</p>':'';
  return '<div class="item-detail"><p>'+esc(item.method)+'</p>'+code+
    (item.prerequisite?'<p>'+esc(item.prerequisite)+'</p>':'')+
    '<p class="meta">'+esc(item.character)+' · '+esc(rooms[item.room]?.map||'劇情事件')+' · '+esc(globalItem(item.type)?'跨周目共用':'目前周目')+'</p>'+
    '<p>'+esc(item.warning)+'</p><p>'+esc(item.recovery)+'</p>'+
    '<div class="map-links">'+routeLink(item.insanityStage||item.stageId,item.insanityOnly?'前往 Insanity 對應段落':'前往第一周目取得段落',item.id)+
    (showMap&&item.room&&markers.some(marker=>marker.collectibleId===item.id)?'<a href="'+mapLink(item)+'">在示意圖上定位</a>':'')+
    (showMap?'':'<a href="'+listLink(item)+'">開啟收藏清單</a>')+'</div>'+
    '<p class="sources">'+links(item.sourceRefs)+'</p></div>';
}
function queryMatch(item,q) {
  const normalize = v => String(v).normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’‘]/g,"'").toLowerCase();
  const num = item.ordinal;
  if (num && /^#?0*\d+$/.test(q)) return Number(q.replace(/^#/,''))===num;
  return normalize([item.id,item.name,item.original,item.location,rooms[item.room]?.original,item.method,
    item.condition,item.character,num&&'#'+num,...(item.aliases||[])].filter(Boolean).join(' ')).includes(normalize(q));
}
export function table(state,items,type,{inline=false}={}) {
  if (!items.length) return '<p class="panel" id="empty-result" tabindex="-1">目前條件下沒有項目。'+
    (!inline?'<button type="button" data-action="reset-list">清除搜尋與篩選</button> <button type="button" data-action="show-done">查看已完成</button>':'')+'</p>';
  const rows = items.map(item=>{
    const detailsOpen = state.target===item.id||state.openRows.has(item.id);
    const detailId = 'detail-'+item.id;
    const location = item.grade?esc(item.condition)+trophyTracking(state,item):inline&&checked(state,item)?
      '<span class="meta">已取得</span>':
      '<span>'+esc(item.location)+'</span> · '+esc(item.method);
    return '<tr id="'+item.id+'" data-item-row><td><label class="check">'+marks(state,type,item)+'</label></td>'+
      '<td>'+nameOf(item)+'</td><td class="condition">'+location+'</td>'+
      '<td><button type="button" class="row-more" data-action="details" data-target="'+item.id+'" aria-expanded="'+detailsOpen+'" aria-controls="'+detailId+'">'+(detailsOpen?'收合':'詳情')+'</button></td></tr>'+
      '<tr class="details-row" id="'+detailId+'"'+(detailsOpen?'':' hidden')+'><td colspan="4">'+itemDetails(state,item)+'</td></tr>';
  });
  return '<div class="table-frame'+(items.length>20?' scroll':'')+'"><table class="checklist" aria-label="'+
    (type==='trophy'?'獎盃核對':'收藏核對')+'"><colgroup><col class="checkcol"><col class="namecol"><col><col class="detailscol"></colgroup>'+
    '<thead><tr><th scope="col">完成</th><th scope="col">名稱</th><th scope="col">'+(type==='trophy'?'達成條件':'取得位置與方法')+
    '</th><th scope="col">操作</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
}
export function listResults(state) {
  const type = state.view==='trophies'?'trophy':state.filters.type;
  const q = state.filters.search.trim();
  const base = (type==='trophy'?trophies:allCollectibles.filter(item=>item.type===type&&applicable(item,difficulty(state))))
    .filter(item=>type==='trophy'?(state.filters.grade==='all'||state.filters.grade===item.grade):true);
  const items = base.filter(item=>{
    if (state.target===item.id&&!q) return true;
    if (state.filters.status==='missing'&&checked(state,item)||state.filters.status==='done'&&!checked(state,item)) return false;
    return !q||queryMatch(item,q);
  });
  const gap = type==='coin'&&difficulty(state)==='insanity'?
    '<p class="warning">依資料庫核對 '+insanityCoins.length+' 枚。巨怪的 4 枚需較早周目取得眼影吊飾。娛樂室全換物需 19 枚。<a href="#/roadmap/R3-02">查看換物與路線</a></p>':'';
  return '<p class="meta" id="result-count" role="status">'+items.length+' 筆符合條件</p>'+gap+table(state,items,type);
}
function runControls(state, full=false) {
  const variants = Object.entries(state.progress.runs).filter(([,run])=>run.template===state.run)
    .sort((a,b)=>a[1].number-b[1].number);
  const selected = runId(state);
  return '<div class="route-select"><label>周目<select id="run-template" data-field="run">'+
    Object.entries(runInfo).map(([key,run])=>option(key,run.name,state.run)).join('')+
    '</select></label><label>紀錄<select id="run-record" data-field="record">'+
    variants.map(([id,run])=>option(id,'紀錄 '+run.number+' · '+difficultyNames[run.difficulty],selected)).join('')+
    '</select></label>'+(full&&state.run==='r1'?'<label>新紀錄難度<select id="new-difficulty">'+
    option('casual','休閒','casual')+option('standard','標準（現代）','casual')+'</select></label>':'')+
    (full?'<button type="button" data-action="new-run"'+(state.writable?'':' disabled')+'>新增本周目紀錄</button>':'')+'</div>';
}
function cards(state,includeTrophies=true) {
  return '<div class="progress-grid">'+(includeTrophies?stat('獎盃',count(state,'trophy'),50,'#/trophies'):'')+
    Object.entries(categories).filter(([type])=>type!=='coin'||difficulty(state)!=='insanity')
      .map(([type,[label,total]])=>stat(label,count(state,type),total,'#/collections/'+type)).join('')+'</div>';
}
function renderList(state) {
  const isTrophy = state.view==='trophies';
  const f = state.filters;
  return pageHead(isTrophy?'獎盃列表':'收藏清單',
    isTrophy?'PS5 本體 50 座，名稱依 PSN 繁中公開鏡像核對。請在實際跳盃後勾選。':'文件與公仔跨周目共用；保險箱、貨櫃、幼株及硬幣依選取的紀錄核對。')+
    (isTrophy?'<p class="status-line">實跳 '+count(state,'trophy')+'／50 · 白金 1、金 3、銀 6、銅 40</p>':cards(state,false)+runControls(state))+
    '<div class="filters"><label class="search">搜尋<input type="search" id="list-search" autocomplete="off" value="'+esc(f.search)+'" placeholder="中文、英文、編號或 ID"></label>'+
    (isTrophy?'<label>等級<select data-field="grade">'+option('all','全部等級',f.grade)+Object.entries(gradeNames).map(([key,n])=>option(key,n,f.grade)).join('')+'</select></label>':
      '<label>類別<select data-field="type">'+Object.entries(categories).map(([key,[n]])=>option(key,n,f.type)).join('')+'</select></label>')+
    '<label>狀態<select data-field="status">'+option('missing',isTrophy?'尚未跳盃':'尚未取得',f.status)+option('all','全部',f.status)+option('done','已完成',f.status)+
    '</select></label><button data-action="reset-list" type="button">重設篩選</button></div><section id="list-results" aria-label="查找結果">'+listResults(state)+'</section>';
}
function routeVideos(videos) {
  if (!videos?.length) return '';
  return '<section class="panel" aria-label="速通影片時間戳"><h2>速通影片時間戳</h2>'+
    '<p class="meta">以下時間用來跳到影片章節。路線標題的參考時間以遊戲內計時為準。</p><ul class="link-list">'+
    videos.map(([time,label,source])=>{
      const seconds=time.split(':').reduce((sum,part)=>sum*60+Number(part),0);
      const language=source==='S26'?'英文三限制':'繁中';
      return '<li>'+external(sources[source].url+'&t='+seconds+'s',time+' · '+label+'（'+language+'）')+'</li>';
    }).join('')+'</ul><p class="sources">'+links(['S27','S6b'])+'</p></section>';
}
function routeInsanityNotes(notes) {
  if (!notes?.length) return '';
  return '<section class="panel" aria-label="Insanity 配置補查"><h2>Insanity 配置補查</h2><ul class="link-list">'+
    notes.map(([kind,area,description,...refs])=>'<li><strong>'+esc(kind+' · '+area)+'</strong><p>'+esc(description)+'</p>'+
      (refs.length?'<p class="sources">'+links(refs)+'</p>':'')+'</li>').join('')+'</ul></section>';
}
function roadmap(state) {
  const stage = getStage(state.unit)||nextStage(state,state.run);
  const set = routes[stage.run], i = set.indexOf(stage);
  const cols = state.run==='r1'?collectibles.filter(item=>item.stageId===stage.id&&applicable(item,difficulty(state))):
    state.run==='r3'?insanityCoins.filter(item=>item.insanityStage===stage.id):[];
  const t = trophies.filter(item=>item.stageId===stage.id);
  const firstItemStep=stage.steps.find(step=>cols.some(item=>item.stepId===step.id))?.id;
  const steps = stage.steps.map(step=>{
    const key = runId(state)+':'+step.id;
    const description = '<p class="path-instructions">'+esc(step.text)+'</p>';
    const items = cols.filter(item=>item.stepId===step.id);
    const showItems = items.length&&state.run==='r1';
    return '<article class="step" id="'+step.id+'"><div class="step-head"><label class="check">'+checkbox(state,'steps',key,'完成步驟：'+step.label)+'</label><h3>'+esc(step.label)+'</h3></div>'+
      (done(state,'steps',key)?'<details'+(state.openSteps.has(step.id)?' open':'')+' data-step-fold="'+step.id+'"><summary>回看走法</summary>'+description+'</details>':description)+
      (showItems?'<div class="step-collectibles" '+(firstItemStep===step.id?'id="stage-checklist" tabindex="-1"':'')+'>'+table(state,items,'collection',{inline:true})+'</div>':'')+'</article>';
  }).join('');
  const stageMissing = cols.filter(item=>!checked(state,item)).length;
  const references = [...stage.sourceRefs,...(stage.id==='R1-17'?['S18']:[]),...(['R1-18','R1-19','R1-22','R3-07'].includes(stage.id)?['S16']:[]),...(stage.id==='R3-09'?['S15']:[])];
  return pageHead(stage.title,runInfo[stage.run].name+' · '+stage.character+' · '+stage.region+(stage.time?' · 累計參考 '+stage.time:''))+
    runControls(state,true)+
    '<div class="route-navigation">'+(i?routeLink(set[i-1].id,'← 上一段'):'')+
    routeLink(nextStage(state,state.run).id,'回到未完成進度')+(i<set.length-1?routeLink(set[i+1].id,'下一段 →'):'')+
    '<a href="#/support">周目支援</a></div>'+
    '<p class="warning">'+esc(stage.warning)+'</p>'+
    (cols.length?'<div class="actions"><p class="meta">這段仍需確認 '+stageMissing+'／'+cols.length+' 項收藏。</p><button type="button" data-action="checks">直接查看本段核對</button></div>':'')+
    routeVideos(stage.videos)+
    '<section aria-label="操作步驟">'+steps+'</section>'+
    routeInsanityNotes(stage.insanityNotes)+
    (cols.length&&state.run==='r3'?'<section id="stage-checklist" tabindex="-1"><h2>高難度硬幣核對</h2>'+table(state,cols,'collection',{inline:true})+'</section>':'')+
    (t.length?'<section><h2>本段可核對的獎盃</h2>'+table(state,t,'trophy',{inline:true})+'</section>':'')+
    '<p class="sources">'+links(references)+'</p>'+
    (i<set.length-1?'<div class="route-navigation">'+routeLink(set[i+1].id,'下一段：'+set[i+1].title+' →')+'</div>':'');
}
function home(state) {
  const stage = nextStage(state,state.run);
  const missed = collectibles.filter(item=>item.stageId===stage.id&&applicable(item,difficulty(state))&&!checked(state,item));
  return '<section class="hero"><img class="mark" width="96" height="96" src="./mark.svg" alt=""><div class="hero-content"><h1>惡靈古堡 安魂曲</h1>'+
    '<p class="meta">Resident Evil Requiem · PS5 本體 · 完整劇透</p><p>目前周目：'+esc(runInfo[state.run].name)+'</p>'+
    '<div class="actions"><a class="button primary" href="#/roadmap/'+stage.id+'">接續'+esc(stage.title)+'</a><a class="button" href="#/collections">查看收藏缺項</a></div></div></section>'+
    cards(state)+
    (missed.length?'<p class="warning">本段離開前還有 '+missed.length+' 個收藏待確認。'+routeLink(stage.id,'打開本段核對')+'</p>':'')+
    '<section><h2>三周目路線</h2><div class="card-grid">'+Object.entries(runInfo).map(([key,run])=>{
      const stages = routes[key];
      const all = stages.flatMap(stage=>stage.steps);
      const completed = all.filter(step=>done(state,'steps',runId(state,key)+':'+step.id)).length;
      return '<article class="run-card"><h3>'+esc(run.name)+'</h3><p>'+esc(run.hint)+'</p><span class="meta">'+completed+'／'+all.length+' 個行進步驟</span>'+
        routeLink(nextStage(state,key).id,'閱讀'+run.title+' →')+'</article>';
    }).join('')+'</div></section>';
}

function mapItems(state) {
  const name = mapNames.find(n=>mapKey(n)===state.filters.area)||mapNames[0], mode = difficulty(state);
  const available = markers.map(marker=>getItem(marker.collectibleId)).filter(item=>rooms[item.room].map===name&&applicable(item,mode)&&
    (state.filters.character==='all'||item.character===state.filters.character));
  const visible = available.filter(item=>state.filters.status==='all'||!checked(state,item));
  return {name,mode,available,visible};
}
function diagram(state,name,visible,narrow) {
  const nodes = Object.values(rooms).filter(room=>room.map===name);
  const columns = narrow?2:Math.min(4,Math.max(2,nodes.length));
  const width=columns*184+12, height=Math.ceil(nodes.length/columns)*103+18;
  const positions=Object.fromEntries(nodes.map((room,index)=>[room.id,{x:10+(index%columns)*184,y:10+Math.floor(index/columns)*103}]));
  const paths = edges.filter(([from,to])=>positions[from]&&positions[to]).map(([from,to])=>{
    const a=positions[from], b=positions[to];
    return '<path class="edge" d="M '+(a.x+84)+' '+(a.y+44)+' L '+(b.x+84)+' '+(b.y+44)+'"/>';
  }).join('');
  const parts = nodes.map(room=>{
    const {x,y}=positions[room.id];
    const pins = visible.filter(item=>item.room===room.id).map((item,j)=>{
      const found=checked(state,item), px=20+(j%6)*26, py=49+Math.floor(j/6)*27;
      const shape=found?'<rect class="pin" x="-9" y="-9" width="18" height="18" rx="2"/>':'<circle class="pin" r="10"/>';
      return '<a href="'+mapLink(item)+'" data-pin="'+item.id+'" data-done="'+found+'" aria-label="'+esc(item.name+' · '+(found?'已取得':'未取得'))+'"'+
       (state.target===item.id?' aria-current="true"':'')+' transform="translate('+px+' '+py+')"><title>'+
       esc(item.name+' · '+item.location)+'</title><rect x="-13" y="-15" width="26" height="29" fill="transparent"/>'+shape+
       '<text class="pin-label" text-anchor="middle" y="4">'+mapGlyph[item.type]+'</text></a>';
    }).join('');
    return '<g transform="translate('+x+' '+y+')"><rect class="node" width="170" height="90" rx="6"/><text class="node-label" x="10" y="25">'+esc(room.name)+'</text>'+pins+'</g>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" class="diagram" width="'+Math.round(width*state.zoom)+'" height="'+Math.round(height*state.zoom)+
    '" viewBox="0 0 '+width+' '+height+'" style="'+(state.zoom>1?'max-width:none':'')+'" aria-label="'+esc(name+'房間示意圖')+'">'+paths+parts+'</svg>';
}
function mapPage(state,narrow) {
  const {name,mode,available,visible}=mapItems(state);
  const item=visible.find(item=>item.id===state.target);
  const relations = edges.filter(([from,to])=>rooms[from].map===name||rooms[to].map===name);
  const characters=[...new Set(collectibles.filter(item=>item.room).map(item=>item.character))];
  return pageHead('區域示意圖','示意，不代表遊戲實際比例。線段只表示有來源記載的通路，標記用來定位房間。')+
    runControls(state)+
    '<div class="filters"><label>區域與樓層<select id="map-area" data-field="area">'+mapNames.map(n=>option(mapKey(n),n,state.filters.area)).join('')+'</select></label>'+
    '<label>角色<select data-field="character">'+option('all','所有角色',state.filters.character)+characters.map(n=>option(n,n,state.filters.character)).join('')+'</select></label>'+
    '<label>難度檢視<select data-field="map-difficulty">'+Object.entries(difficultyNames).map(([k,n])=>option(k,n,state.filters.mapDifficulty||mode)).join('')+'</select></label>'+
    '<label class="check"><input id="map-missing" type="checkbox" data-field="map-missing"'+(state.filters.status==='missing'?' checked':'')+'>只看未取得</label>'+
    '<button type="button" data-action="zoom">圖面：'+Math.round(state.zoom*100)+'%</button></div>'+
    (mode==='insanity'?'<p class="warning">Insanity 不顯示普通硬幣點位；保險箱顯示高難度密碼。</p>':'')+
    (state.filters.mapDifficulty&&state.filters.mapDifficulty!==state.progress.runs[runId(state)]?.difficulty?
      '<p class="meta">目前圖面採其他難度。切換到同難度周目紀錄後即可勾選同輪收藏。</p>':'')+
    '<div class="map-layout"><figure><div class="map-scroll" id="map-scroll">'+diagram(state,name,visible,narrow)+'</div>'+
    '<figcaption>未取得為圓形，已取得為方形。文 文件、浣 公仔、箱 保險箱、櫃 貨櫃、苗 幼株、幣 硬幣。</figcaption></figure>'+
    '<section class="map-detail" id="map-detail" tabindex="-1"><h2>'+esc(item?item.name:'收藏位置')+'</h2>'+
    (item?'<p>'+esc(item.location)+' <span class="meta">房間索引</span></p><label class="check">'+marks(state,'collection',item)+' 已取得</label>'+itemDetails(state,item,false):
      '<p>'+(visible.length?'點選圖上標記，或從下方清單開啟。':available.length?'此區在目前條件下沒有缺項。':'此區與角色條件下沒有點位。')+'</p>')+
    '</section></div>'+
    '<section class="panel map-list"><h2>區域收藏及通路</h2><ul>'+visible.map(item=>'<li><a href="'+mapLink(item)+'">'+esc(item.name)+' · '+esc(item.location)+'</a></li>').join('')+'</ul>'+
    (relations.length?'<ul>'+relations.map(([from,to,label])=>'<li>'+esc(rooms[from].name+' → '+rooms[to].name+' · '+label)+'</li>').join('')+'</ul>':'')+
    '<p class="sources">'+links(['S7'])+'</p></section>';
}
function support() {
  const codes = safeCodes.map(([,stage,room,normal,insanity])=>'<tr><th scope="row">'+routeLink('R1-'+String(stage).padStart(2,'0'),rooms[room].name)+'</th><td>'+esc(normal)+'</td><td>'+esc(insanity)+'</td></tr>').join('');
  return pageHead('周目支援','速通核對、Insanity 裝備、謎題和通關後補漏。')+
    '<section class="panel"><h2>第二周目｜三限制</h2><p>休閒難度不吃草藥、不打醫療注射器，血液實驗室桌上的採血器留在原處。可以撿、放、賣或製作補血品，未使用才符合。自動回黃血和劇情回復可繼續。Pause 可停遊戲計時。</p>'+
    '<p>每段查 Speed Demon 時間及 Never Touch the Stuff、Minimalist 的兩個零。超出路線參考點而仍在四小時內可繼續；計數增加時回讀早期存檔再查。超過四小時可先取兩限制盃，速通稍後補。</p>'+
    '<p>挑戰約給 90,000 CP（速通 20,000，其餘各 35,000）。通關前選釋放 Elpis。第一輪約 27,000 CP 視挑戰而定，可先花 5,000 買不壞刀 Koketsu，卡在敵人身上時取回。</p>'+
    '<p>'+routeLink('R2-01','開始專屬流程')+' · '+links(['S1','S6','S6b'])+'</p></section>'+
    '<section class="panel"><h2>第三周目｜獎勵順序</h2><p>一次通關解鎖 Insanity。目標依序為槍械無限彈藥 50,000 CP、RPG-7 15,000、無限火箭 35,000。以當前遊戲獎勵選單核對。速通送無限色帶，先用普通色帶跳盃。</p>'+
    '<p>葛蕾斯方舟前保留手槍，或花 4,000 CP 買 Freya’s Needle 後到她的置物箱領取。里昂從補給箱領火箭筒。純難度通關可選摧毀 Elpis；若尚欠釋放結局，選釋放再打終局。難度跳盃逐一查 PSN。</p>'+
    '<p>'+routeLink('R3-01','前往 Insanity 流程')+' · '+links(['S1','S13','S15'])+'</p></section>'+
    '<section class="panel" id="recipes" tabindex="-1"><h2>里昂的九種製作</h2><p>地下車庫銀箱可拿 Gal 衝鋒槍。製作前留一個手動存檔，材料不足可讀檔重配。兩種三綠草配方各做一次，在遊戲挑戰確認。</p>'+
    '<table class="plain-table"><thead><tr><th>成品</th><th>原料</th></tr></thead><tbody>'+recipes.map(([n,m])=>'<tr><th scope="row">'+esc(n)+'</th><td>'+esc(m)+'</td></tr>').join('')+'</tbody></table>'+
    '<p class="sources">'+links(['S1','S11'])+'</p></section>'+
    '<section class="panel"><h2>保險箱雙難度速查</h2><p>左右指旋鈕方向。即使提前輸入箱碼，文件仍需另外讀。</p>'+
    '<table class="plain-table"><thead><tr><th>地點</th><th>普通</th><th>Insanity</th></tr></thead><tbody>'+codes+'</tbody></table><p class="sources">'+links(['S4'])+'</p></section>'+
    '<section class="panel"><h2>12 個存檔時點</h2><ol class="link-list">'+stageSaves.map(([stage,n])=>'<li>'+routeLink(stage,n)+'</li>').join('')+'</ol></section>'+
    '<section class="panel"><h2>挑戰補漏與展覽</h2><ul class="link-list">'+['tr-38','tr-45','tr-46','tr-47','tr-48'].map(id=>'<li><a href="#/trophies/'+id+'">'+esc(getItem(id).name)+'</a> · '+esc(trophyNotes[id])+'</li>').join('')+'</ul>'+
    '<p>Insanity 通關約可領 40,000 CP；模型及概念美術共預留 10,000 CP。通關獎勵及文件、公仔可跨輪；普通武器與道具會重置。沒有章節選擇。</p></section>'+
    '<section class="panel"><h2>選玩｜最終謎題及免費模式</h2>'+
    '<details><summary>跨輪謎題（約 20,000 CP）</summary><p>第一輪在地下處理區排水前先等輸送區落下約 115 具屍體（來源約 15 分鐘，玩家回報判定有差異）。讓研磨機擊殺這段敵人，自己不補刀。到通風口下方扳開排血開關，核對大量血流出的字幕。</p>'+
    '<p>救出艾蜜莉後抱她進西翼廁所，同一座馬桶沖八次。私人實驗室取鑰匙後，採樣區血槽破裂時，在金屬梯腳左側血泊拿瑪莉娃娃。保留物品並選釋放通關。</p>'+
    '<p>下一輪救出地下的艾蜜莉後，抱著她並帶娃娃去東翼二樓首席研究員盒，輸入日、日、星、日、月、星、日、月、日、月、星、月，等笑聲及完成通知。</p>'+
    '<p class="sources">'+links(['S5'])+'</p></details>'+
    '<p>免費的 Leon Must Die Forever 由通關後選單進入。故事擴充 Echoes of Spencer 已開放預購，美區商店列 2027 年 3 月 19 日。兩者均未列入本體 50 盃。'+links(['S12','S23'])+'</p></section>';
}
function dataPage() {
  const numbers = Object.entries(categories).map(([type,[label,total,trophy]])=>{
    const matching = collectibles.filter(item=>item.type===type);
    const mapped = matching.filter(item=>item.room).length;
    return '<tr><th scope="row">'+esc(label)+'</th><td>'+(trophy?total:'選玩 '+total)+'</td><td>'+matching.length+'</td><td>'+mapped+'</td></tr>';
  }).join('');
  const insanityMarkerCount=markers.filter(marker=>marker.collectibleId.startsWith('coin-insanity-')).length;
  const notes=routes.r3.flatMap(stage=>stage.insanityNotes);
  const equipment=notes.filter(([kind])=>kind==='道具').length;
  const enemies=notes.filter(([kind])=>kind==='敵人').length;
  const pending=notes.filter(([kind])=>kind==='待查').length;
  return pageHead('來源與覆蓋','模組 '+version+' · PS5 本體')+
    '<section class="panel"><h2>資料覆蓋</h2><p>117 項白金相關世界收藏、22 枚普通布局硬幣均有逐項來源。圖上標記定位至房間或路段，具體角落用文字辨識。六筆劇情自動登錄沒有插圖點位。</p>'+
    '<table class="plain-table"><thead><tr><th>分類</th><th>分母</th><th>核對資料</th><th>具圖示</th></tr></thead><tbody>'+numbers+
    '<tr><th scope="row">Insanity 硬幣</th><td>資料庫列 '+insanityCoins.length+'</td><td>'+insanityCoins.length+'</td><td>'+insanityMarkerCount+'</td></tr></tbody></table>'+
    '<p>Insanity 道具與資源核對 '+equipment+' 則、敵人配置 '+enemies+' 則、待查 '+pending+' 則。巨怪四枚硬幣已列條件，掉落點會隨交戰位置改變。</p>'+
    '<p>第二周目 '+routes.r2.filter(stage=>stage.videos.length).length+'／'+routes.r2.length+' 段有影片時間戳，以英文三限制影片覆蓋全部路段，部分補繁中章標。</p>'+
    '<p>PS5 獎盃 50／50 名稱經 PSN 繁中和英文公開鏡像對照。台灣商店用來確認 PS5 本體及繁中支援，台灣主機顯示與遊戲內實玩仍待驗收。'+links(['S24','S30','S31'])+'</p></section>'+
    '<section class="panel"><h2>查閱來源</h2><ul class="link-list">'+Object.values(sources).map(({url,label,id,accessedAt,status})=>
      '<li>'+external(url,label)+' <span class="meta">'+esc(id+' · '+accessedAt+' · '+status)+'</span></li>').join('')+'</ul></section>';
}
export function page(state,narrow) {
  switch(state.view) {
    case 'roadmap':return roadmap(state);
    case 'trophies':case 'collections':return renderList(state);
    case 'maps':return mapPage(state,narrow);
    case 'support':return support();
    case 'data':return dataPage();
    default:return home(state);
  }
}
