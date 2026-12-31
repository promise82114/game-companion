import data,{bookById,eggHabit,eggPattern,formulaByName,itemName,monsterRegion,monstersById,regionName} from './catalog.js';
import {abilities,attacks,books,counterTo,elements,endgame} from './guide.js';
import {behaviors,sources,stages,variants} from './story.js';
import {abilityEntries,abilityState,catalogVersion,estimate,firstStep,isManualCondition,reached,stepList} from './model.js';
import {expansionMonsterIds,finalBossPhases,lateHuntIds,limitedEggs,specialEggVariants,wildCountNote,wildCountSources} from './ps4-evidence.js';

export const titles = {home:'繼續遊玩',roadmap:'故事路線',battle:'戰鬥速查',monsters:'討伐圖鑑',monsties:'隨行獸圖鑑',
  eggs:'蛋圖鑑',collection:'收藏清單',quests:'支線任務',party:'隊伍與培養',endgame:'終局攻略',trophies:'獎盃列表',sources:'來源與設定'};
export const h = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normal = value => String(value??'').normalize('NFKC').toLowerCase();
export const internal = (page,id,label) => '<a href="#'+page+(id?'/'+encodeURIComponent(id):'')+'">'+h(label)+'</a>';
const button = (page,id,label) => internal(page,id,label).replace('<a ','<a class="button primary" ');
export const external = (url,label) => '<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(label)+' ↗</a>';
export const refs = (...keys) => '<div class="source-links">'+keys.map(key=>external(sources[key][1],sources[key][0])).join('')+'</div>';
export const title = (zh,en) => h(zh)+(en?'<span class="en">'+h(en)+'</span>':'');
export const head = (name,lead='') => '<header class="page-head"><h1>'+h(name)+'</h1>'+(lead?'<p class="lead">'+h(lead)+'</p>':'')+'</header>';
const tag = (name,kind='') => name?'<span class="tag '+kind+'">'+h(name)+'</span>':'';
const empty = text => '<p class="lead empty">'+h(text)+'</p>';
export const selected = (value,actual) => String(value)===String(actual)?' selected':'';
export function options(values,value) {
  return values.map(([id,name])=>'<option value="'+h(id)+'"'+selected(id,value)+'>'+h(name)+'</option>').join('');
}
export const select = (label,key,values,value) => '<label class="field">'+h(label)+'<select data-view="'+key+'"'+
  (key==='status'?' data-filter="status"':key==='chapter'?' id="chapter-select"':'')+'>'+options(values,value)+'</select></label>';
const search = (view,placeholder) => '<label class="field search">搜尋<input type="search" data-view="query" value="'+h(view.query)+'" placeholder="'+h(placeholder)+'"></label>';
const status = (view,missing='未完成',done='已完成') => select('進度','status',[['open',missing],['all','全部'],['done',done]],view.status);
const tabbar = (tabs,view) => '<div class="tabbar collection-tabs">'+tabs.map(([id,name])=>'<button type="button" data-tab="'+id+'" aria-pressed="'+(id===view.tab)+'">'+h(name)+'</button>').join('')+'</div>';
const filters = (...fields) => '<div class="filters">'+fields.join('')+'</div>';
const list = contents => '<div class="list">'+contents+'</div>';
const check = (group,id,text,checked,aria=text) =>
  '<label class="check"><input type="checkbox" data-check="'+group+'" data-id="'+h(id)+'" aria-label="'+h(aria)+'"'+(checked?' checked':'')+'><span>'+text+'</span></label>';
export const manual = (group,id,text,checked,aria) => check(group,id,h(text),checked,aria||text);
const row = (view,id,heading,body,action='') => '<article class="row'+(view.target===id?' target':'')+'" id="'+h(id)+'" tabindex="-1"><div class="row-head">'+heading+action+'</div>'+body+'</article>';
const rowTitle = (zh,en) => '<h3 class="row-title">'+title(zh,en)+'</h3>';
const body = content => '<div class="row-body">'+content+'</div>';
const visible = (view,id,done=false,fields=[]) => {
  if (view.target===id) return true;
  if (view.status==='open'&&done||view.status==='done'&&!done) return false;
  const hay = normal(fields.flat(Infinity).join(' '));
  return normal(view.query).trim().split(/\s+/).every(word=>hay.includes(word));
};
const regionOptions = (rows,name=x=>regionName(x))=>[['','所有區域'],...Array.from(new Set(rows.map(x=>x.region))).filter(Boolean).map(x=>[x,name(x)])];
const available = (row,state) => !row.stage||row.stage<=reached(state);
const showSpoiler = (m,state,view) => state.settings.spoilers||view.target===m.id||!['m100','m101'].includes(m.id)||reached(state)>=9;
const time = seconds => {
  const mins=Math.floor(seconds/60), rest=String(seconds%60).padStart(2,'0');
  return mins<60?mins+':'+rest:Math.floor(mins/60)+':'+String(mins%60).padStart(2,'0')+':'+rest;
};
const video = (source,seconds,label='看影片定位') => external(sources[source][1]+'&t='+seconds+'s',label+' '+time(seconds));
const titlesById = new Map([...data.monsters,...data.trophies,...books,...data.poogies].map(r=>[r.id,r]));
const linkedPage = id => id.startsWith('m')?'battle':id.startsWith('t')?'trophies':'collection';
const related = ids => '<div class="actions">'+ids.map(id=>{
  const item=titlesById.get(id);
  return item?internal(linkedPage(id),id,id.startsWith('p')?'#'+item.no+' '+item.en:item.zh):'';
}).join('')+'</div>';
const getCount = (rows,map) => rows.filter(x=>map[x.id]).length;
const meter = (current,max) => '<progress value="'+current+'" max="'+max+'" aria-hidden="true"></progress>';
const stat = (page,id,label,current,max,active=false) => '<a class="metric" href="#'+page+(id?'/'+encodeURIComponent(id):'')+'"'+
  (active?' aria-current="true"':'')+'><span>'+h(label)+'</span><strong>'+current+' / '+max+'</strong><span class="meta">'+
  Math.floor(current/max*100)+'%</span>'+meter(current,max)+'</a>';
const stagesOptions = stages.map(s=>[s.id,s.zh]);
const gradeOptions = ['白金','金','銀','銅'];
const trophiesById = new Map(data.trophies.map(t=>[t.id,t]));
const poogiesById = new Map(data.poogies.map(p=>[p.id,p]));
const scopeNotice = label => label?'<div class="scope-notice actions"><span>'+h(label)+'</span><button type="button" data-clear-scope>移除查漏條件</button></div>':'';
const trophyTerms = {
  Hakum:'哈庫木村','Darj 雪原':'寒冰雪原','Darj 山小屋':'寒冰雪原的山小屋',Gildegaran:'公會城',
  Oasum:'奧薩姆',Albarax:'阿爾布拉克斯','Geo-Fulkright':'吉歐弗庫萊特',Koapni:'科普尼村','Pondry Hills':'波爾德丘陵',
  Debli:'德布利',Avinia:'亞尤利婭',Reverto:'李維特',Simone:'斯蒙娜',Scriveners:'王立書士隊廳',Catavan:'計程貓站',
};
const trophyCondition = item => item.condition.replace(/Hakum|Darj (?:雪原|山小屋)|Gildegaran|Oasum|Albarax|Geo-Fulkright|Koapni|Pondry Hills|Debli|Avinia|Reverto|Simone|Scriveners|Catavan/g,
  name=>trophyTerms[name]);

function checklistTable(label,headers,rows,long=false) {
  return '<div class="checklist-frame'+(long?' table-scroll':'')+'" data-list-scroll><table class="checklist-table" role="table" aria-label="'+h(label)+'">'+
    '<thead><tr>'+headers.map(name=>'<th scope="col">'+h(name)+'</th>').join('')+'<th scope="col">詳情</th></tr></thead>'+
    '<tbody role="rowgroup">'+rows.join('')+'</tbody></table></div>';
}

function checklistRow(view,id,label,mark,fields,summary,details) {
  const open=!view.collapsed.has(id)&&(view.target===id||view.expanded.has(id));
  return '<tr role="row" tabindex="-1" id="'+h(id)+'" class="row checklist-item'+(view.target===id?' target':'')+'">'+
    '<td role="cell" class="checklist-name">'+mark+'</td>'+
    fields.map(field=>'<td role="cell" class="checklist-field">'+field+'</td>').join('')+
    '<td role="cell" class="checklist-action"><button type="button" class="plain" data-expand="'+h(id)+'" aria-expanded="'+open+
    '" aria-controls="detail-'+h(id)+'" aria-label="'+(open?'收合 ':'詳情 ')+h(label)+'">'+(open?'收合':'詳情')+'</button></td>'+
    '<td role="cell" class="checklist-mobile">'+summary+'</td></tr>'+
    '<tr role="row" id="detail-'+h(id)+'" class="checklist-detail"'+(open?'':' hidden')+'><td role="cell" colspan="'+(fields.length+2)+'">'+
    (open?body(details):'')+'</td></tr>';
}

function routeItems(step) {
  return step.links.flatMap(id=>{
    const item=poogiesById.get(id)||bookById.get(id);
    if (item) return [{group:'collection',item}];
    const trophy=trophiesById.get(id);
    if (trophy) return [{group:'trophies',item:trophy}];
    const monster=monstersById.get(id);
    return monster&&monster.required!==false&&id!=='m020'?[{group:'defeated',item:monster}]:[];
  });
}

function chapterCount(chapter,state) {
  const entries=new Map();
  for (const step of chapter.steps) {
    entries.set('steps:'+step.id,Boolean(state.steps[step.id]));
    for (const {group,item} of routeItems(step)) entries.set(group+':'+item.id,Boolean(state[group][item.id]));
  }
  return {done:[...entries.values()].filter(Boolean).length,total:entries.size};
}

export function chapterLinks(state,active) {
  return stages.map(chapter=>{
    const {done,total}=chapterCount(chapter,state);
    return '<a href="#roadmap/'+chapter.id+'"'+(chapter.id===active?' aria-current="location"':'')+
      '><span>'+h(chapter.zh)+'</span><small>'+done+' / '+total+'</small></a>';
  }).join('');
}

function routeChecklist(step,state) {
  const items=routeItems(step);
  if (!items.length) return '';
  return '<ul class="route-checklist" aria-label="順路核對">'+items.map(({group,item})=>{
    const done=state[group][item.id];
    const poogie=poogiesById.has(item.id);
    const label=group==='collection'?(poogie?noLabel(item.no)+' 噗吱豬':item.zh):item.zh;
    const caption=group==='trophies'?'確認 PSN ':group==='collection'?'取得 ':'已討伐 ';
    const hint=group==='trophies'?'PSN 跳盃後確認。'+trophyCondition(item):
      group==='collection'?collectionPlace(item,poogie)+' · '+item.directions:'';
    return '<li>'+check(group,item.id,title(label,item.en),done,caption+label)+
      (!done&&hint?'<p>'+h(hint)+'</p>':'')+
      internal(linkedPage(item.id),item.id,group==='defeated'?'戰鬥速查':'詳情')+'</li>';
  }).join('')+'</ul>';
}

function nearby(rows,state,page) {
  return rows.length?'<ul>'+rows.slice(0,6).map(x=>'<li>'+internal(page,x.id,x.id.startsWith('p')?'#'+x.no+' '+x.en:x.zh)+' <span class="meta">'+h(x.zh&&x.id.startsWith('p')?x.zh:x.region)+'</span></li>').join('')+'</ul>':'<p class="lead">這個階段暫無未完成項目。</p>';
}

export function home(state) {
  const step = firstStep(state);
  const stage = step?.chapter.stage||10;
  const inArea = [...data.poogies,...books].filter(x=>x.stage===stage&&!state.collection[x.id]);
  const blocked = [...data.poogies,...books].filter(x=>x.stage<=stage&&!state.collection[x.id]&&x.gate.length);
  const canReturn = blocked.filter(x=>abilityState(x,state)==='能力已就緒');
  const waiting = blocked.filter(x=>abilityState(x,state)==='待回收');
  return '<section class="hero" aria-labelledby="home-head"><p class="meta">2024 重製版 · PS4／PS5 相容遊玩</p><h1 id="home-head">魔物獵人物語</h1>'+
    '<h2>'+h(step?step.chapter.zh+'・'+step.zh:'故事路線已完成')+'</h2>'+
    '<p class="lead">'+h(step?step.action:'進終局頁面選擇塔、迷宮、競技場，或用獎盃手帳查漏。')+'</p>'+
    button(step?'roadmap':'endgame',step?.id,step?'回到第一個未完成步驟':'查看終局攻略')+'</section>'+
    '<section aria-labelledby="progress-title"><h2 id="progress-title">遊玩進度</h2><div class="dash">'+
    stat('trophies','','獎盃列表',getCount(data.trophies,state.trophies),51)+
    stat('collection','poogies','噗吱豬',getCount(data.poogies,state.collection),100)+
    stat('collection','books','調合書',getCount(books,state.collection),books.length)+
    stat('roadmap',step?.id,'故事步驟',stages.reduce((n,s)=>n+getCount(s.steps,state.steps),0),stages.flatMap(s=>s.steps).length)+
    '</div></section>'+
    '<section><h2>目前階段附近</h2>'+nearby(inArea.filter(x=>abilityState(x,state)!=='待回收'),state,'collection')+'</section>'+
    '<section><h2>可回去拿</h2>'+nearby(canReturn,state,'collection')+'<h2>還需騎乘能力</h2>'+nearby(waiting,state,'collection')+
    '<p class="meta">'+internal('sources','','設定已有的騎乘能力')+'</p></section>'+
    '<section><h2>通關後</h2><p class="lead">回丘陵確認通關事件，再找港口、雷丹遺跡及復興的阿爾布拉克斯入口。</p>'+
    internal('endgame','','塔、迷宮與競技場')+' · '+internal('sources','','研究範圍與待核項目')+'</section>';
}

export function roadmap(state,view) {
  const first = firstStep(state);
  const active = stages.find(s=>s.id===view.chapter)||first?.chapter||stages.at(-1);
  const chapters = view.query ? stages : [active];
  const items = chapters.map(chapter=>{
    const unlocked = chapter.stage<=reached(state)||state.settings.spoilers||view.revealed.has(chapter.id);
    const shown = chapter.steps.filter(s=>visible(view,s.id,state.steps[s.id],[s.zh,s.action,s.success,chapter.zh,chapter.en]));
    if (view.query&&!shown.length) return '';
    const {done,total}=chapterCount(chapter,state);
    const placed=new Set(chapter.steps.flatMap(s=>s.links));
    const nearbyItems = [...data.poogies,...books].filter(x=>x.stage===chapter.stage&&!placed.has(x.id)&&!state.collection[x.id]);
    return '<section id="'+chapter.id+'" tabindex="-1"><h2>'+title(chapter.zh,chapter.en)+'</h2>'+
      '<p class="meta">'+getCount(chapter.steps,state.steps)+' / '+chapter.steps.length+' 步 · '+done+' / '+total+' 核對項</p>'+
      '<div class="chapter-meter">'+meter(done,total)+'</div>'+
      (!unlocked?'<button type="button" data-reveal="'+chapter.id+'">顯示本段劇透</button>':'')+
      list(shown.map(s=>{
        const done=state.steps[s.id], reveal=unlocked||view.target===s.id, expanded=!done||view.expanded.has(s.id);
        const label = reveal?s.zh:'尚未到達的故事步驟';
        const mark = check('steps',s.id,h(label),done,label);
        const warning=s.warning?'<p class="warning route-warning">'+h(s.warning)+'</p>':'';
        const content=expanded?body('<p>'+h(s.action)+'</p><p><strong>確認</strong> '+h(s.success)+'</p>'):'';
        return row(view,s.id,reveal?mark:rowTitle(label),reveal?warning+content+routeChecklist(s,state):'',
          done&&reveal?'<button class="plain" type="button" data-expand="'+s.id+'" aria-expanded="'+expanded+'">'+(expanded?'收合':'詳情')+'</button>':'');
      }).join('')||empty('沒有符合條件的可見步驟。'))+
      (unlocked&&nearbyItems.length?'<details><summary>同區其他收藏</summary>'+nearby(nearbyItems,state,'collection')+'</details>':'')+
      (unlocked?refs(...chapter.sourceIds):'')+'</section>';
  }).join('');
  return head(titles.roadmap,'按故事推進，遇到能力門檻可先記下回收。已完成的步驟會收合。')+
    filters(search(view,'章節、地區或主線動作'),select('行進段落','chapter',stagesOptions,active.id),status(view))+
    '<div class="actions">'+(first?internal('roadmap',first.id,'返回遊玩進度'):'')+
    (active.stage>1?internal('roadmap',stages[active.stage-2].id,'上一段'):'')+
    (active.stage<10?internal('roadmap',stages[active.stage].id,'下一段'):'')+'</div>'+
    (items||empty('沒有符合條件的可見步驟。'));
}

const monsterFields = m => [m.zh,m.en,m.id,m.no&&'#'+String(m.no).padStart(3,'0'),m.no,m.region,monsterRegion(m),
  m.aliases,m.special,limitedEggs[m.id]?.quest,specialEggVariants.find(v=>v.monster===m.id)?.quest];
const noLabel = no => '#'+String(no).padStart(3,'0');
function monsterLinks(m,page) {
  const links = [page!=='battle'&&m.no&&m.required!==false&&internal('battle',m.id,'戰鬥速查'),page!=='monsters'&&m.required!==false&&internal('monsters',m.id,'討伐紀錄'),
    m.monstie&&page!=='monsties'&&internal('monsties',m.id,'隨行獸'),m.monstie&&page!=='eggs'&&internal('eggs',m.id,'蛋圖鑑')];
  return '<div class="actions">'+links.filter(Boolean).join('')+'</div>';
}
const elementNames = value => value?value.split(' ').map(x=>elements[x]||x).join('、'):'未核實';
function monsterTags(m) {
  return '<div class="tags">'+tag(monsterRegion(m))+tag(m.attack?attacks[m.attack]||m.attack:'傾向待核')+
    (counterTo[m.attack]?tag('反制用'+attacks[counterTo[m.attack]],'accent'):'')+(m.weak?tag('弱 '+elementNames(m.weak)):'')+'</div>';
}

export function battle(state,view) {
  const rows = data.monsters.filter(m=>m.required!==false&&showSpoiler(m,state,view)&&
    visible(view,m.id,false,monsterFields(m)));
  const detail = m => {
    const defaultNote = '狀態切換、部位與危險技能尚未逐招核對。';
    const expanded = !view.collapsed.has(m.id)&&(view.target===m.id||view.expanded.has(m.id)||Boolean(view.query));
    return row(view,m.id,rowTitle(noLabel(m.no)+' '+m.zh,m.en),monsterTags(m)+
      (expanded?body('<p>攻擊屬性 '+h(elementNames(m.element))+' · 抗性 '+h(elementNames(m.resist))+' · 弱點 '+h(elementNames(m.weak))+'</p>'+
        '<p>'+h(behaviors[m.id]||defaultNote)+'</p>'+
        variants.filter(v=>v.monster===m.id).map(v=>'<section id="'+v.id+'" class="variant"><h3>'+h(v.zh)+'</h3><p>'+h(v.trigger)+' · '+h(v.rule)+'</p><p>'+h(v.advice)+'</p>'+refs(v.source)+'</section>').join('')+
        (m.id==='m101'?finalBossPhases.map(phase=>'<section class="variant"><h3>'+h(phase.title)+'</h3><p>'+h(phase.text)+'</p>'+
          (phase.seconds?'<div class="source-links">'+video(phase.source,phase.seconds)+'</div>':refs(phase.source))+'</section>').join(''):'')+
        (m.id==='m108'?'<div class="source-links">'+external('https://www.youtube.com/watch?v=8To28ob9ZNk&t=543s','迷宮版範圍爆發 9:03')+'</div>':'')+
        (m.special?'<p>特殊任務 <strong>'+h(m.special)+'</strong></p>':'')+
        (m.loc.length?'<p class="meta">出沒地對照 '+h(m.loc.join('／'))+'</p>':'')+
        '<label class="field">本機實戰筆記<textarea maxlength="600" rows="2" data-value="observations" data-id="'+m.id+'" placeholder="例如：憤怒後第一次行動">'+h(state.observations[m.id])+'</textarea></label>'+
        monsterLinks(m,'battle')+'<div class="source-links">'+external(m.source,'魔物來源')+
        (behaviors[m.id]||m.observed?external(sources.battles[1],sources.battles[0]):'')+'</div>'):''),
      '<button type="button" class="plain" data-expand="'+m.id+'" aria-expanded="'+expanded+'">'+(expanded?'收合':'詳情')+'</button>');
  };
  return head(titles.battle,'力量勝技巧，技巧勝速度，速度勝力量。看敵方戰鬥線與當下狀態；傾向只供選招參考。')+
    filters(search(view,'例如 Barroth、土砂龍、039'))+'<p class="meta">'+rows.length+' 筆符合</p>'+
    list(rows.length?rows.map(detail).join(''):empty('找不到符合的魔物。'))+
    '<details class="reading"><summary>初代戰鬥與四種武器</summary><p>雙人攻擊需要騎士與隨行獸用同一類普通攻擊，對同一目標形成有利正面對決。敵方沒瞄準你時先看戰鬥線；技能有各自的判定。</p><p>初代有大劍、片手劍、鐵鎚、狩獵笛。先看效果、異常、屬性及魔物部位機制；同伴共享心數，必要時備生命精華及全隊回復。</p>'+refs('officialBattle')+'</details>';
}

function eggRoutes(m) {
  const route=limitedEggs[m.id];
  const variant=specialEggVariants.find(v=>v.monster===m.id);
  const primary=route?'<section class="variant"><h3>限定蛋取得路線</h3><p>'+h(route.unlock)+'</p>'+
    (route.quest?'<p>任務板特殊委託 <strong>'+h(route.quest)+'</strong> · '+route.rank+' 星。打倒巢穴內的 '+h(route.target)+' 後，先到巢底取蛋再離開。</p>':'')+
    (route.reward?'<p>'+h(route.reward)+'</p>':'')+
    (route.proof?'<p>'+h(route.proof)+'</p><div class="source-links">'+video('ps4Eggs',route.seconds,'取蛋與孵化畫面')+'</div>':'')+
    refs('egg',route.source||'specialQuests')+'</section>':'';
  const special=variant?'<section class="variant"><h3>'+h(variant.title)+'</h3><p>'+variant.rank+' 星特殊委託 '+h(variant.quest)+
    '。打完任務後進巢底取蛋，孵化後在能力頁核對 '+h(variant.ride)+'。'+h(variant.status)+'，PS4 的解鎖時機、固定能力及重刷條件待驗收。</p>'+
    refs('specialRideRemaster','specialRideLegacy','specialQuests')+'</section>':'';
  return primary+special;
}

export function bestiary(state,view,page) {
  const collect = page==='monsters'?'defeated':page==='monsties'?'hatched':'eggs';
  const candidates = page==='monsters'?data.monsters:data.monsties;
  const result = candidates.filter(m=>showSpoiler(m,state,view)&&
    (!view.scope||m.required!==false)&&
    (view.target===m.id||(!view.region||view.region===m.region)&&(!view.element||[m.element,m.weak].includes(view.element))&&
    (!view.ability||m.monstie?.ride.includes(view.ability))&&(!view.rarity||+view.rarity===m.monstie?.rarity)&&
    (!view.available||available(m,state))&&(!view.category||(
      page==='monsters'?lateHuntIds.includes(m.id):limitedEggs[m.id]||specialEggVariants.some(v=>v.monster===m.id))))
    &&visible(view,m.id,state[collect][m.id],monsterFields(m)));
  const caption = page==='monsters'?'討伐':page==='monsties'?'孵化':'取蛋';
  const item = m => {
    const heading = m.required===false&&page==='monsters'?rowTitle(noLabel(m.no)+' '+m.zh,m.en):
      check(collect,m.id,title((m.no?noLabel(m.no)+' ':'')+m.zh,m.en),state[collect][m.id],caption+' '+m.zh);
    const more = !view.collapsed.has(m.id)&&(view.target===m.id||view.expanded.has(m.id));
    const details = m.required===false&&page==='monsters'?'<p>大噗吱豬為收藏獎勵，無獨立討伐戰。</p>':
      page==='monsters'?(m.special?'<p>特殊任務 '+h(m.special)+'</p>':'')+(m.loc.length?'<p>'+h(m.loc.join('／'))+'</p>':'')+
        (expansionMonsterIds.includes(m.id)?'<p>追加編號，108/108 時仍應查這一格。</p>':'')+
        (m.id==='m111'?'<p>在特殊任務 Earth-rending Roar 擊倒後，對照圖鑑 #111 與 PSN 是否跳盃。</p>'+refs('ps4MoltenReport'):''):
      page==='monsties'?'<p>騎乘能力 '+h(m.monstie.ride.map(a=>abilities[a]||a).join('、')||'未核實')+'</p>'+
        '<p>羈絆技 '+h(m.monstie.kin||'未核實')+' · 成長 '+h(({Quick:'早熟',Regular:'一般',Normal:'一般',Slow:'慢熟',Late:'晚熟'})[m.monstie.growth]||'未核實')+' · 抗性 '+h(elementNames(m.resist))+'</p>'+eggRoutes(m):
        '<p><svg class="egg-icon" viewBox="0 0 32 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 2c-5 0-12 10-12 20a12 12 0 0 0 24 0C28 12 21 2 16 2Z"/><path d="m5 17 6 3 6-5 5 4 5-2"/></svg>'+h(eggPattern(m))+'</p><p>'+h(eggHabit(m))+'</p>'+
        '<p class="meta">'+(m.monstie.eggCount?'來源附 '+m.monstie.eggCount+' 款示例，有些配色會混淆。':'詳細配色請外連核對。')+'</p>'+eggRoutes(m);
    return row(view,m.id,heading, '<div class="tags">'+tag(monsterRegion(m))+
      (m.monstie&&page!=='monsters'?tag(m.monstie.rarity?'稀有度 '+m.monstie.rarity:'稀有度待核'):'')+
      (m.monstie&&page==='monsties'?tag(m.monstie.ride.map(a=>abilities[a]||a).join('、')):'')+
      (page!=='monsters'&&!available(m,state)?tag('後續階段','warn'):'')+'</div>'+
      (more?body(details+monsterLinks(m,page)+'<div class="source-links">'+external(m.source,page==='eggs'?'查個別蛋樣與退卻條件':'魔物資料來源')+'</div>'):''),
      '<button type="button" class="plain" data-expand="'+m.id+'" aria-expanded="'+more+'">詳情</button>');
  };
  return head(titles[page],page==='monsters'?'手帳索引涵蓋 #001–112，#109 大噗吱豬無須討伐。':
    page==='monsties'?'可搜尋、篩選與勾選已孵化的物種。到隊伍頁依故事進展找可用成員。':'紀錄已帶回的蛋。比較同族蛋紋、顏色與巢穴來源，再依實際內容確認種類。')+
    (page==='monsters'?'<p class="warning">'+h(wildCountNote)+'</p><p class="meta">追加編號 #110–112 已記錄 '+
      expansionMonsterIds.filter(id=>state.defeated[id]).length+' / '+expansionMonsterIds.length+'</p>'+refs(...wildCountSources):'')+
    scopeNotice(view.scope&&'討伐獎盃查漏 · 可討伐的圖鑑項目（PSN 跳盃分母待核）')+
    filters(search(view,'繁中、英文、編號或委託名'),select('區域','region',regionOptions(candidates),view.region),status(view),
      select('查漏範圍','category',[['','全部'],['focus',page==='monsters'?'高優先缺格':'限定蛋與特殊騎乘']],view.category),
      select('攻擊／弱點屬性','element',[['','全部'],...Object.entries(elements).filter(([k])=>k!=='None')],view.element),
      ...(page==='monsters'?[]:[select('騎乘能力','ability',[['','全部'],...Object.entries(abilities)],view.ability),
        select('稀有度','rarity',[['','全部'],...Array.from({length:9},(_,i)=>[i+1,i+1])],view.rarity),
        select('出現時點','available',[['','全部'],['yes','可能已開放']],view.available)]))+
    '<p class="meta">'+result.length+' 筆符合 · 已'+caption+' '+candidates.filter(m=>state[collect][m.id]).length+' 筆</p>'+
    list(result.length?result.map(item).join(''):empty('沒有符合條件的紀錄。'))+(page==='eggs'?
      '<details class="reading"><summary>挑蛋、退卻與孵化</summary><p>金色珍稀巢穴、紅色高階巢穴與退卻巢穴的蛋池不同。從巢中挑一顆帶走，氣味與重量可參考稀有基因和可用格數，孵化後再核對個體。</p><p>有指定目標時可先查是否能退卻，對有效的魔物使用染色球並在時效內擊倒，再進牠退回的巢。</p>'+
      refs('egg','eggPatterns','officialEggs')+'</details><details class="reading"><summary>跨平台聯動蛋</summary><p>伊波娜屬 Nintendo 限定內容。庫瑪熊與紅蓮豪神為舊版聯動，PS4 重製版使用上方的限定蛋路線。</p>'+refs('egg')+'</details>':'');
}

const collectionTabs = [['poogies','噗吱豬'],['books','調合書'],['formulas','調合材料'],['map','區域索引'],['extra','拼蛋與其他']];
const collectionStats = (state,view) => '<div class="dash collection-stats">'+stat('collection','poogies','噗吱豬',getCount(data.poogies,state.collection),100,view.tab==='poogies')+
  stat('collection','books','調合書',getCount(books,state.collection),books.length,view.tab==='books')+'</div>';
const collectionPlace = (item,poogie) => poogie?item.zh:regionName(item.region);
function collectionMap(state,view) {
  const map = '<svg class="map" viewBox="0 0 640 172" role="group" aria-label="按故事順序的區域索引，連線表示章節相接">'+
    '<path d="M64 44h512v83H64" fill="none" stroke="#a6b7a9" stroke-width="3"/>'+
    stages.map((s,i)=>{
      const x=(i<5?i:9-i)*128+4, y=i<5?20:103;
      const label = ['丘陵','雪原','公會','沙漠','火山','島嶼','遺跡','霧徑','終章','終局'][i];
      const active=view.target==='area-'+s.stage;
      return '<a href="#collection/area-'+s.stage+'" aria-label="'+h(s.zh)+'"'+(active?' aria-current="location"':'')+
        '><rect x="'+x+'" y="'+y+'" rx="9" width="120" height="46" fill="#edf3e8" stroke="#a6b7a9"/>'+
        '<text x="'+(x+60)+'" y="'+(y+28)+'">'+label+'</text></a>';
    }).join('')+'</svg>';
  return map+stages.map(s=>{
    const entries=[...data.poogies,...books].filter(x=>x.stage===s.stage);
    return '<section id="area-'+s.stage+'" class="row'+(view.target==='area-'+s.stage?' target':'')+'" tabindex="-1"><h2>'+h(s.zh)+'</h2><p class="meta">'+getCount(entries,state.collection)+' / '+entries.length+' 已取得</p><ul>'+
      entries.map(x=>'<li>'+internal('collection',x.id,x.id.startsWith('p')?noLabel(x.no)+' '+x.en:x.zh)+' · '+h(x.id.startsWith('p')?x.zh:x.region)+
        (state.collection[x.id]?' <span class="meta">已取得</span>':'')+'</li>').join('')+'</ul></section>';
  }).join('');
}

export function collection(state,view) {
  const top = head(titles.collection,'按地區和騎乘能力安排回收。配方書使用道具欄的重點道具核對。')+
    collectionStats(state,view)+tabbar(collectionTabs,view);
  if (view.tab==='map') return top+'<p class="meta">節點依故事相接，地圖用於導覽各區清單。</p>'+collectionMap(state,view);
  if (view.tab==='extra') return top+'<section class="reading"><h2>蛋碎片</h2><p>攜採集護符往波爾德舊礦及岔路採骨塚，找不同形狀的碎片，湊九種可在獸欄拼成一顆蛋。請在遊戲內核對種類。</p>'+
    refs('fragments')+internal('trophies','t38','前往相關獎盃')+'</section>';
  if (view.tab==='formulas') {
    const items = data.recipes.filter(r=>visible({...view,status:'all'},r.id,false,[r.en,r.zh,r.materials,bookById.get(r.book)?.en]));
    return top+filters(search(view,'成品、材料或調合書名'))+'<p class="meta">'+items.length+' 筆調合公式</p>'+
      (items.length?'<div class="table-scroll"><table><thead><tr><th scope="col">成品</th><th scope="col">材料</th><th scope="col">調合書</th></tr></thead><tbody>'+
      items.map(r=>'<tr><td>'+title(r.zh,r.en)+'</td><td>'+r.materials.map(x=>h(itemName(x))).join(' ＋ ')+'</td><td>'+
        (r.book?internal('collection',r.book,bookById.get(r.book).zh):'待核')+'</td></tr>').join('')+'</tbody></table></div>':empty('沒有符合條件的調合公式。'))+refs('recipes','bookItems');
  }
  const poogie = view.tab==='poogies';
  const all = poogie?data.poogies:books;
  const rows = all.filter(x=>(view.target===x.id||(!view.region||view.region===x.region)&&
    (!view.ability||x.gate.includes(view.ability))&&(!view.available||abilityState(x,state)===view.available)&&
    (!view.category||view.category===x.kind))&&visible(view,x.id,state.collection[x.id],[x.no,x.no&&noLabel(x.no),x.zh,x.en,x.ja,x.directions,x.region,x.formula]));
  const render = x => {
    const area = collectionPlace(x,poogie);
    const ability = abilityState(x,state);
    const step = stepList.find(s=>s.links.includes(x.id));
    const label = poogie?noLabel(x.no)+' 噗吱豬':x.zh;
    const details = title(label,poogie?x.en+' · '+x.ja:x.en);
    const mark = view.batchMode?'<label class="check"><input type="checkbox" data-pick="'+x.id+'" aria-label="選取 '+h(label)+'"'+
      (view.batch.has(x.id)?' checked':'')+'><span>'+details+'</span></label>':
      check('collection',x.id,details,state.collection[x.id],'取得 '+label);
    const hint=tag(ability,ability==='待回收'?'warn':'accent');
    return checklistRow(view,x.id,label,mark,
      [h(stages[x.stage-1]?.zh||'時期待核'),h(area)+(poogie?'':' · '+h(x.kind)),hint],
      h(area)+(poogie?'':' · '+h(x.kind))+' '+hint,
      '<div class="tags">'+tag(stages[x.stage-1]?.zh)+tag(x.gate.map(a=>abilities[a]||a).join('／'))+'</div>'+
        '<p>'+h(x.directions)+'</p>'+
        (poogie?'':'<p class="meta">解鎖 '+x.formula.map(n=>h(formulaByName(n)?.zh||n)).join('、')+'</p>')+
        '<div class="source-links">'+video(poogie?'poogieVideo':'books',x.seconds)+
        (step?internal('roadmap',step.id,'前往故事段落'):'')+
        (x.id==='b-frigid-jewel'?external(sources.books[1]+'&t=683s','開箱取得 11:23'):'')+
        (x.id==='b-flashing-jewel'?external(sources.books[1]+'&t=789s','開箱取得 13:09'):'')+
        (x.quest?internal('quests',x.id==='b-trapper'?'q-simone':'q-recipe-'+x.id.slice(2),'查看委託'):'')+
        (x.id==='b-frigid-jewel'?internal('collection','p065','附近 #065 噗吱豬'):'')+'</div>');
  };
  return top+scopeNotice(view.scope&&'獎盃查漏 · '+ (poogie?'噗吱豬':'調合書'))+filters(search(view,poogie?'噗吱豬編號、地區或名稱':'調合書、任務或配方'),
    select('區域','region',regionOptions(all,x=>poogie?(all.find(p=>p.region===x)?.zh||x):regionName(x)),view.region),status(view,'未取得','已取得'),
    select('能力需求','ability',[['','全部'],...abilityEntries],view.ability),
    select('回收時點','available',[['','全部'],['能力已就緒','能力已就緒'],['待回收','待回收'],['待到達','待到達']],view.available),
    ...(!poogie?[select('入手方式','category',[['','全部'],['紅箱','紅箱'],['故事','故事'],['NPC 委託','NPC 委託']],view.category)]:[]))+
    '<div class="actions"><span class="meta">'+rows.length+' 筆符合</span>'+
    '<button type="button" data-batch="toggle">'+(view.batchMode?'取消批次選取':'批次選取')+'</button>'+
    (view.batchMode?'<button type="button" data-batch="apply"'+(!view.batch.size?' disabled':'')+'>'+
      (view.status==='done'?'標為未取得':'標為已取得')+'（'+view.batch.size+'）</button>':'')+'</div>'+
    (rows.length?checklistTable(poogie?'噗吱豬':'調合書',['收藏','故事階段','地點／取得方式','回收時點'],rows.map(render),true):empty('沒有符合條件的收藏。'))+
    (poogie?refs('poogie','poogieText','poogieVideo'):refs('trophy','booksXbox','bookItems'));
}

const boardAction = text => text.replace(/^Slay (an? )?/,'討伐 ').replace(/^Deliver (an? )?/,'交付 ').replace(/^Show the client /,'向委託人展示 ');
function boardZh(q) {
  const match = data.monsters.find(m=>new RegExp('\\b'+m.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(q.objective||''));
  return match?q.objective.startsWith('Deliver')?'交付'+match.zh+'素材':'討伐'+match.zh:
    q.objective?.startsWith('Deliver')?'交付任務素材':q.objective?.startsWith('Slay')?'討伐委託目標':'完成委託';
}
export function quests(state,view) {
  const rows = data.quests.filter(q=>(view.target===q.id||(!view.category||view.category===q.kind)&&
    (!view.region||view.region===q.region))&&visible(view,q.id,state.quests[q.id],[q.zh,q.en,q.npc,q.region,regionName(q.region),q.objective]));
  return head(titles.quests,'先做配方和友情線。白銀獎章以遊戲內完成 100 次為目標，這裡逐筆記已回報的委託。')+
    '<p class="meta">手帳已記錄 '+getCount(data.quests,state.quests)+' / '+data.quests.length+' 種委託。獎盃次數請在遊戲內核對。</p>'+
    filters(search(view,'任務名、地區或委託人'),status(view),
      select('種類','category',[['','全部'],...['配方','友情','任務板','裝備交付'].map(x=>[x,x])],view.category),
      select('區域','region',regionOptions(data.quests),view.region))+
    '<p class="meta">'+rows.length+' 筆符合</p>'+list(rows.length?rows.map(q=>{
      const caption=q.zh||boardZh(q);
      return row(view,q.id,check('quests',q.id,title(caption,q.en),state.quests[q.id],'回報 '+(q.zh||q.en)),
        body('<div class="tags">'+tag(q.kind)+tag(regionName(q.region))+tag(q.npc)+tag(q.rank?q.rank+' 星':'')+
          (q.stage&&!available(q,state)?tag('後續階段','warn'):'')+'</div>'+
          (q.prerequisite?'<p><strong>前置</strong> '+h(q.prerequisite)+(q.previous?' '+internal('quests',q.previous,'查看前一項'):'')+'</p>':'')+
          '<p>'+h(q.zh?q.objective:boardAction(q.objective))+'</p>'+
          (q.evidence?'<p>'+h(q.evidence)+'</p>'+refs('ps4Channeler'):'')+
          (q.reward?'<p class="meta">獎勵 '+h(itemName(q.reward))+' · '+h(q.xp)+'</p>':'')+
          (q.npc?'<p class="meta">回報 '+h(q.npc)+' · '+h(q.region)+'</p>':'<p class="meta">可接到時，回原任務板確認交付。</p>')+
          (q.book||q.trophy?related([q.book,q.trophy,...q.links||[]].filter(Boolean)):'')+
          (q.kind==='友情'?refs('trophy','ps4TrophyGuide','specialQuests'):refs('quests'))));
    }).join(''):empty('沒有符合條件的委託。'));
}

export function end(state,view) {
  const methods = endgame.filter(e=>visible(view,e.id,state.endgame[e.id],[e.zh,e.action]));
  const tower = data.floors.filter(f=>visible(view,'floor-'+f.no,state.endgame['floor-'+f.no],[f.no,f.no+'F',f.enemies.map(id=>monstersById.get(id)?.zh)]));
  const floorRow = f=>{
    const id='floor-'+f.no;
    const enemies=new Map();
    for (const key of f.enemies) enemies.set(key,(enemies.get(key)||0)+1);
    return '<tr id="'+id+'" tabindex="-1"><td>'+manual('endgame',id,f.no+' 樓',state.endgame[id],f.no+' 樓完成')+'</td><td>'+
      (f.rest?'計程貓站':Array.from(enemies,([key,n])=>internal('battle',key,monstersById.get(key).zh)+(n>1?' ×'+n:'')).join('、')||'待核')+
      '</td><td>'+h(itemName(f.reward)||'—')+'</td></tr>';
  };
  return head(titles.endgame,'先用易打的高階怪與塔低樓層補裝備、等級，再按隊伍狀況安排迷宮、競技場和塔頂。')+
    filters(search(view,'終局目標、樓層或魔物'),status(view))+
    '<div class="actions">'+internal('endgame','floor-1','直達幻影之塔')+internal('endgame','cup-bronze','離線競技場')+
    internal('endgame','special','特殊任務查漏')+'</div>'+
    list(methods.map(e=>row(view,e.id,check('endgame',e.id,h(e.zh),state.endgame[e.id],e.zh),body('<p>'+h(e.action)+'</p>'+related(e.links)))).join(''))+
    '<section><h2>幻影之塔 1–50 樓</h2><p class="lead">每樓獨立勾選。5／15／25／35／45 樓可找桶艾路。</p>'+
    '<div class="table-scroll"><table><thead><tr><th scope="col">樓層</th><th scope="col">遭遇</th><th scope="col">獎勵資料</th></tr></thead><tbody>'+
    tower.map(floorRow).join('')+'</tbody></table></div>'+refs('tower','trophy','remasterEnd','officialArena')+'</section>'+
    '<details class="reading"><summary>其他練級方法的驗證狀態</summary><p>白一角龍 Vital Stabs 在特定任務的即死打法是跨平台社群經驗。PS4 目標是否可即死、成功率及報酬仍待核。可先用塔內桶艾路。</p>'+refs('xp')+'</details>';
}

function trophyLink(id) {
  const link = ({t01:['trophies','platinum-missing','查其他獎盃'],t40:['collection','books-missing','查調合書'],t41:['collection','poogies-missing','查噗吱豬'],
    t42:['monsters','t42-missing','查討伐缺項'],t18:['endgame','floor-50','查塔頂'],t19:['endgame','labyrinth-boss','查影之迷宮'],
    t38:['collection','extra','查離線碎蛋'],t11:['quests','','查支線'],t12:['quests','q-debli','查友情委託'],
    t13:['quests','q-avinia1','查友情委託'],t14:['quests','q-reverto','查友情委託'],t15:['quests','q-simone','查友情委託'],
    t16:['quests','q-show-apceros','查傳承師九問'],t46:['endgame','cup-platinum','查競技場']})[id];
  if (link) return link;
  const step=stepList.find(s=>s.links.includes(id));
  return step?['roadmap',step.id,'前往故事段落']:null;
}

function gradeLabel(grade) {
  return '<span class="trophy-grade"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">'+
    '<path d="M5 3h8v4a4 4 0 0 1-8 0V3ZM5 4H2v2a3 3 0 0 0 3 3m8-5h3v2a3 3 0 0 1-3 3m-4 2v4m-3 0h6"/>'+
    '</svg>'+h(grade)+'</span>';
}

export function trophies(state,view) {
  const rows = data.trophies.flatMap(t=>{
    const earned=state.trophies[t.id], calc=estimate(t.id,state,data);
    const ready=!calc.inGame&&calc.total!==null&&calc.done>=calc.total;
    const condition=trophyCondition(t);
    if (view.target!==t.id&&(
      (view.scope&&t.id==='t01')||(view.category&&t.grade!==view.category)||
      (view.available&&(earned||!ready))||!visible(view,t.id,earned,[t.zh,t.en,condition,t.condition,t.grade,t.id,t.group])
    )) return [];
    const link=trophyLink(t.id);
    const progress=earned?'已確認 PSN':calc.total===null?'手帳已討伐 '+calc.done+' · 跳盃分母待核':
      calc.inGame?(calc.done===null?'請在遊戲內核對':'已記錄 '+calc.done+' 種委託 · 次數以遊戲為準'):
      ready?'條件已記錄 · 待確認 PSN':calc.done+' / '+calc.total+' 條件';
    const checkText='<span class="trophy-progress">'+h(progress)+'</span>';
    const missing=link?internal(...link):'';
    const mobile=gradeLabel(t.grade)+' '+h(condition)+'<br>'+checkText+(missing?' · '+missing:'');
    return [checklistRow(view,t.id,t.zh,check('trophies',t.id,title(t.zh,t.en),earned,'確認 PSN '+t.zh),
      [gradeLabel(t.grade),h(condition),checkText+(missing?'<br>'+missing:'')],mobile,
      '<p class="meta">'+h(t.group)+'</p>'+
      (condition!==t.condition?'<p class="meta">'+h(t.condition)+'</p>':'')+
      (t.id==='t42'?'<p class="warning">'+h(wildCountNote)+'</p>'+refs(...wildCountSources):'')+
      (isManualCondition(t.id)?manual('conditions',t.id,t.id>='t12'&&t.id<='t16'?'已確認友情事件完成':'已達成遊戲內條件',state.conditions[t.id]):'')+
      (missing?'<div class="source-links">'+missing+'</div>':'')+refs('psn','trophy'))];
  });
  return head(titles.trophies,'51 座 PS4 獎盃。遊戲內跳盃後，在這裡確認 PSN；手帳可追蹤的條件會提示待確認。')+
    '<div class="dash summary-grid">'+stat('trophies','','已確認',getCount(data.trophies,state.trophies),data.trophies.length,!view.category&&!view.scope)+gradeOptions.map(grade=>{
      const tier=data.trophies.filter(t=>t.grade===grade);
      return stat('trophies','grade-'+grade,grade,getCount(tier,state.trophies),tier.length,view.category===grade);
    }).join('')+'</div>'+
    '<section>'+scopeNotice(view.scope&&'白金查漏 · 其他 50 座獎盃')+filters(search(view,'獎盃名稱或條件'),status(view,'未跳盃','已跳盃'),
      select('品級','category',[['','全部'],...gradeOptions.map(x=>[x,x])],view.category),
      select('核對','available',[['','所有條件狀態'],['yes','達條件、待確認 PSN']],view.available))+
    '<p class="meta">'+rows.length+' 座符合</p>'+
    (rows.length?checklistTable('PS4 獎盃',['獎盃','品級','達成條件','追蹤進度'],rows,true):empty('目前沒有符合條件的獎盃。'))+'</section>';
}

export function settings(state) {
  return head(titles.sources,'資料版本 '+catalogVersion+' · 2024 PS4 重製版 · 繁中獎盃依 PS4 名單，其他名稱可用原文對照。')+
    '<section><h2>劇透與探索設定</h2>'+manual('settings','spoilers','顯示尚未到達的主線細節與終章 Boss',state.settings.spoilers)+
    '<p class="lead">章節可自由跳轉，直接連結會顯示對應項。勾選已配備的騎乘能力，供收藏頁判斷回收。</p><div class="check-group">'+
    abilityEntries.map(([key,label])=>manual('settings','ability-'+key.replaceAll(' ','-'),label,state.settings['ability-'+key.replaceAll(' ','-')])).join('')+'</div></section>'+
    '<section class="reading"><h2>資料覆蓋與待核</h2><ul>'+
    '<li>51 座 PS4 獎盃、100 隻噗吱豬、47 本調合書與 91 條公式可查。冰結與閃雷寶珠書已核對影片開箱，其餘精準路徑與 PS4 道具欄待複核。</li>'+
    '<li>討伐索引涵蓋 #001–112，#109 不追蹤擊殺。PS4 畫面證實野生圖鑑顯示 108/108 時仍可缺 #111。實際跳盃分母、部分狀態與特殊任務門檻待核。</li>'+
    '<li>67 個有編號的隨行獸候選及 2024 版可取得的斬龍。庫瑪熊與紅蓮豪神屬舊版聯動，伊波娜限 Nintendo 系列平台。個別蛋池、技能等級與色樣仍需補核。</li>'+
    '<li>主線以初代和 2024 資料整理，未逐段上 PS4 比對。支線表用於選擇達到 100 次的任務，裝備交付與重複項是否計數請依遊戲判斷。</li>'+
    '<li>終局提供 50 樓索引、影之迷宮流程與四盃。迷宮含隨機遭遇，競技場逐輪對手與即死練級法待核。</li></ul></section>'+
    '<section><h2>來源</h2><ul>'+Object.values(sources).map(([name,url])=>'<li>'+external(url,name)+'</li>').join('')+'</ul></section>';
}
