import {awardItems,battles,byId,byStage,categories,challenges,entries,gaps,identifiedCoinTotal,ps5Checks,replayNames,routeNames,
  scopeNames,sources,sourceURL,stageOf,stages,trophies} from './data.js';
import {clearedBase,coinTotal,dataVersion,done,isChecked,read,tally,trophyStats,visionPrerequisite} from './model.js';
import {challengeRewardTypes} from './challenges.js';
import {regions} from './collections.js';
import {tips} from './tips.js';
import {people} from './bond-rows.js';
import {coinChecks} from './bond-windows.js';
import {kindIcon} from './kind-icons.js';
import {battleChallengeNotes} from './roadmap.js';
import {replayLabels,replaySections,replayUnitFor} from './replays.js';

export const esc = value => String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export const external = (url,label) => url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':'';
const optionList = (options, selected) => Object.entries(options).map(([id,label])=>'<option value="'+esc(id)+'" '+(id===selected?'selected':'')+'>'+esc(label)+'</option>').join('');
const link = (href,label) => '<a href="'+esc(href)+'">'+esc(label)+'</a>';
const pageTabs=(name,options,active,href)=>'<nav class="page-tabs" aria-label="'+esc(name)+'">'+
  Object.entries(options).map(([key,label])=>'<a href="'+esc(href(key))+'"'+
    (key===active?' aria-current="page"':'')+'>'+esc(label)+'</a>').join('')+'</nav>';
const title = (a,b='') => '<h1>'+esc(a)+'</h1>'+(b?'<p class="muted">'+esc(b)+'</p>':'');
const sub = row => row.nameEn?'<small>'+esc(row.nameEn)+'</small>':'';
const wrapper = (id,html,cl='row') => '<article class="'+cl+'" id="entry-'+esc(id)+'" tabindex="-1">'+html+'</article>';
const para = value => value?'<p>'+esc(value)+'</p>':'';
const warning = value => value?'<p class="warning">'+esc(value)+'</p>':'';
const labelFor = row => row.scope==='base'?categories[row.kind]||'本篇':scopeNames[row.scope];
const trophyTiers={bronze:'銅',silver:'銀',gold:'金',platinum:'白金'};
const trophyTierLabel=row=>row.kind==='trophy'&&trophyTiers[row.tier]?trophyTiers[row.tier]+'獎盃':'';
const iconFor = row => kindIcon(row.kind,esc(trophyTierLabel(row)||categories[row.kind]||
  {challenge:'究極挑戰',battle:'戰役',fate:'改命',trophy:'獎盃'}[row.kind]),row.tier);
const stageTitle = stage => (stage.chapter?'第 '+stage.chapter+' 章 · ':'')+(stage.route==='shared'?'':routeNames[stage.route]+' · ')+stage.title;
const roadLink=(stage,target='')=>'#/'+(stage.scope==='visions'?'dlc':'roadmap')+'/'+stage.id+(target?'/'+target:'');
const replayLink=(unit,target='')=>'#/roadmap/'+unit+(target?'/'+target:'');
export function rowHref(row) {
  if (!row) return '#/data';
  if (row.kind==='trophy') return '#/trophies/'+row.scope+'/'+row.id;
  if (row.kind==='challenge') return '#/ultimate/'+row.scope+'/'+row.id;
  if (row.kind==='battle') return roadLink(stageOf(row),row.id);
  if (row.kind==='fate') return replayLink(replayUnitFor(row.id),row.id);
  if (row.kind==='officer') return '#/officers/'+row.officer;
  return '#/collections/'+(row.coins?'coin':row.kind)+'/'+row.id;
}
const go = (id,label) => link(rowHref(byId.get(id)),label||byId.get(id)?.nameZh||id);
const source = row => external(sourceURL(row),sources[row.evidence[0].sourceId]?.[0]);
const empty = '<div class="empty" tabindex="-1"><p>目前條件沒有符合項目。</p><button data-action="reset">清除搜尋與篩選</button></div>';
const listScopes={all:'所有內容',...scopeNames};
const statBox = (href,label,value,max,active=false) => '<a href="'+href+'"'+(active?' aria-current="page"':'')+
  '><span>'+esc(label)+'</span><b>'+value+'/'+max+'</b><progress aria-label="'+esc(label)+'" max="'+max+'" value="'+value+
  '"></progress><span class="meta">'+Math.round(value*100/max)+'%</span></a>';

const aliases = {'长坂':'長阪','長坂':'長阪','武艺':'武藝','古钱币':'古錢','古錢幣':'古錢','古幣':'古錢',
  '赤壁之战':'赤壁之戰','红兔':'赤兔','荀彧':'荀彧','武将':'武將','练武场':'鍛鍊場','練武場':'鍛鍊場','诸葛亮':'諸葛亮',
  '张':'張','刘':'劉','孙':'孫','云':'雲','关':'關','黄':'黃','战':'戰','东':'東','飞':'飛','马':'馬','书':'書',
  '吴':'吳','蜀军':'蜀軍','曹军':'曹軍','练':'練','铁':'鐵','剑':'劍','吕':'呂','击':'擊','华容':'華容','梦幻':'夢幻'};
function normalize(value) {
  let text=String(value??'').normalize('NFKC').toLocaleLowerCase();
  for(const [alias,name] of Object.entries(aliases)) text=text.replaceAll(alias,name);
  return text.replace(/[#・·]/g,' ').replace(/\s+/g,' ').trim();
}
const searchable = new Map();
function searchHit(row,term) {
  if (!term) return true;
  if (!searchable.has(row.id)) searchable.set(row.id,normalize([row.id,row.nameZh,row.nameEn,row.action,
    row.objective,row.type,row.after,row.reward,row.window,row.eventType,row.aliases?.join(' '),
    routeNames[stageOf(row)?.route],row.kind==='challenge'?['Ultimate Warrior 勇戰無雙之人',challengeRewardTypes[row.rewardKind],
      byId.get(row.rewardId)?.nameZh,battleChallengeNotes[row.battleId]].filter(Boolean).join(' '):'',
    row.coins?'old coin 古錢':''].join(' ')));
  return normalize(term).split(' ').every(word=>searchable.get(row.id).includes(word));
}

function control(progress,group,id,label,extra='',icon='') {
  return '<label class="check '+extra+'"><input type="checkbox" data-group="'+group+'" data-id="'+esc(id)+'" '+(isChecked(progress,group,id)?'checked':'')+
    ' aria-label="'+esc(label)+'">'+icon+'<span>'+esc(label)+'</span></label>';
}
function rowStates(row) {
  const label=({battle:'曾完成',challenge:'已確認取得獎勵',coin:'已拾取','peace-reward':'已領取',exchange:'已領取',
    officer:'情誼已滿',bond:'已確認交流',letter:'已讀書信',request:'完成並確認交付',training:'完成修練','training-ground':'首勝確認',
    music:'目錄已解鎖',waymark:'已解鎖'})[row.kind]||
    (['art','secret','tactic','weapon','mount','accessory','outfit'].includes(row.kind)?'已取得':'已完成');
  const states=[['done',label]];
  if (['art','secret','tactic'].includes(row.kind)) states.push(['used',row.kind==='secret'?'已發動':'已使用']);
  if (row.kind==='art') states.push(['mastered','已精通']);
  if (['request','training'].includes(row.kind)) states.unshift(['accepted','已接受']);
  return states;
}
function rowControls(progress,row,single=false,omitGroup='') {
  if (row.kind==='trophy') return control(progress,'trophies',row.id,'實際跳盃・'+row.nameZh,'primary',iconFor(row));
  if (single) return control(progress,'done',row.id,row.nameZh,'primary',iconFor(row));
  const states=rowStates(row).filter(([group])=>group!==omitGroup);
  return states.length?'<div class="checks">'+states.map(([group,label])=>control(progress,group,row.id,label)).join('')+'</div>':'';
}
const directLinks=(row,showPerson)=>{
  const battle=byId.get(row.battleId);
  const before=byId.get(row.beforeId);
  const replay=replayUnitFor(row.id);
  const stage=stageOf(row);
  const placements=chapterPlacements.get(row.id)||[];
  const preferred=placements.find(item=>item.stage===stage);
  const destinations=preferred?[preferred]:placements.length===1?placements:placements.filter(item=>item.battle);
  const returns=replay?link(replayLink(replay,row.id),replayLabels[replay]):
    destinations.length?destinations.map(item=>link(roadLink(item.stage,row.id),
      (destinations.length>1?stageTitle(item.stage)+' · ':'')+item.label+' · Roadmap')).join(''):
    battle?link(rowHref(battle),battle.nameZh+' · Roadmap'):
    stage&&!before?link(roadLink(stage),'前往章節'):'';
  return '<div class="links">'+returns+
    (before&&!replay&&!destinations.some(item=>item.battle===before)?link(rowHref(before),'出戰前查 '+before.nameZh):'')+
    (row.extraWindows||[]).map(id=>{
      const battle=byId.get(id.replace(/^!/,''));
      return go(battle.id,routeNames[stageOf(battle).route]+'・'+battle.nameZh);
    }).join('')+
    (showPerson&&row.officer&&row.kind!=='officer'?link('#/officers/'+row.officer+'/'+row.id,'人物情誼'):'')+
    awardItems(row).map(item=>go(item.id,row.kind==='challenge'?'查看收藏・'+item.nameZh:'確認取得 '+item.nameZh)).join('')+
    (challengeRewards.get(row.id)||[]).map(challenge=>go(challenge.id,'究極挑戰・'+challenge.nameZh)).join('')+
    (row.requires||[]).filter(id=>byId.has(id)).map(id=>go(id,'前置 '+byId.get(id).nameZh)).join('')+'</div>';
};
function rowDetail(row,showPerson=true) {
  return para(row.action)+para(row.window)+para(row.replay?replayNames[row.replay]:'')+directLinks(row,showPerson)+
    '<div class="links">'+source(row)+row.evidence.slice(1).map(ref=>external(sources[ref.sourceId]?.[1],sources[ref.sourceId]?.[0])).join('')+'</div>';
}
function itemMeta(row) {
  const ref=row.evidence[0];
  return '<p class="muted">'+esc([
    row.eventType||labelFor(row),row.type,row.rank?'品 '+row.rank:'',row.bravery?'鬥氣 '+row.bravery:'',
    row.mastery?'精通 '+row.mastery+' 次':'',row.coins?row.coins+' 枚':'',
    row.optional?'選配':'',ref.confidence==='conflict'?'來源有差異':ref.confidence.endsWith('partial')&&!row.researchNote?'部分待核':''].filter(Boolean).join(' · '))+'</p>';
}
function itemRow(progress,row,target,showPerson=true) {
  const fields=[row.window,itemLocation(row),quickTrigger(row,rowAction(row)),itemReward(row)];
  return wrapper(row.id,rowControls(progress,row,true)+itemSummary(fields)+
    '<details class="road-row-detail" '+(row.id===target?'open':'')+'><summary aria-label="'+esc(row.nameZh)+'・詳情">詳情</summary>'+
    '<div class="details">'+sub(row)+itemMeta(row)+rowControls(progress,row,false,'done')+rowDetail(row,showPerson)+'</div></details>',
    'row road-item');
}
function toolbar(filters,kindOptions=null,extra='',states={pending:'未完成／未取得',all:'全部',done:'已完成／已取得'}) {
  return '<div class="toolbar"><label>搜尋<input type="search" id="search" value="'+esc(filters.search)+'" placeholder="名稱、原文、地點、編號"></label>'+
    '<label>顯示<select id="state">'+optionList(states,filters.state)+'</select></label>'+
    (kindOptions?'<label>分類<select id="category">'+optionList(kindOptions,filters.category)+'</select></label>':'')+extra+
    '<button data-action="reset">重設條件</button></div>';
}
const filterSelect=(id,label,options,selected)=>'<label>'+label+'<select id="'+id+'">'+optionList(options,selected)+'</select></label>';
function matches(progress, row, filters, target) {
  if (row.id===target) return true;
  const group=row.kind==='trophy'?'trophies':filters.track||'done';
  const checked=isChecked(progress,group,row.id);
  return (!filters.scope||filters.scope==='all'||row.scope===filters.scope) &&
    (filters.state==='all'||checked===(filters.state==='done')) && searchHit(row,filters.search) &&
    (!row.optional||filters.includeUpdates&&row.scope==='free-update'||read(progress,'settings','mode')==='all'||filters.optional==='all') &&
    (!filters.region||filters.region==='all'||row.region===filters.region) &&
    (!filters.route||filters.route==='all'||stageOf(row)?.route===filters.route) &&
    (!filters.chapter||filters.chapter==='all'||String(stageOf(row)?.chapter||row.chapter)===filters.chapter);
}
function coinPanel(progress) {
  const subtotal=coinTotal(progress);
  return '<details class="panel collection-coin-panel" data-view-fold="collection-coins"><summary>古錢對帳 · 已勾 <strong id="coin-total">'+subtotal+
    '</strong> 枚</summary><p>水鏡庵末獎門檻 500 枚</p>'+
    '<p class="muted">可按來源對帳 '+identifiedCoinTotal+' 枚 · 仍待逐項確認 '+(500-identifiedCoinTotal)+
    ' 枚。</p>'+
    '<div class="links">'+link('#/officers','武將情誼')+link('#/collections/request','委託')+
    link('#/data/guide/coin-ps5','PS5 古錢回收窗口')+'</div></details>';
}
function home(progress) {
  const stats=trophyStats(progress);
  const mainBattles=battles.filter(row=>row.scope==='base');
  const baseCollections=collectionPool.filter(row=>collectionScope(row)==='base');
  const feature=(href,name,description)=>'<a class="home-feature" href="'+esc(href)+'"><strong>'+esc(name)+
    '</strong><small>'+esc(description)+'</small></a>';
  return '<div class="home-content">'+title('首頁')+
    '<nav class="home-primary" aria-label="主要功能">'+
    '<a class="home-entry home-story home-roadmap" href="#/roadmap/ch01"><span><strong>本篇 Roadmap</strong>'+
    '<small>從第一章開始，按戰前、戰中、戰後順序遊玩。</small></span>'+
    '<span class="home-count">已勾戰役 <b>'+tally(progress,mainBattles)+' / '+mainBattles.length+'</b></span></a>'+
    '<a class="home-entry home-story" href="#/dlc/dlc-zhang"><span><strong>夢幻四英傑</strong>'+
    '<small>從張角篇開始，查看追加故事與各篇軍略。</small></span></a>'+
    '<a class="home-entry" href="#/collections/base"><span><strong>收藏清單</strong><small>按分類查缺項，從詳情跳回取得位置。</small></span>'+
    '<span class="home-count">本篇已勾 <b>'+tally(progress,baseCollections)+' / '+baseCollections.length+'</b></span></a>'+
    '<a class="home-entry" href="#/trophies/base"><span><strong>獎盃列表</strong><small>查看跳盃條件，從追蹤進度查缺項。</small></span>'+
    '<span class="home-count">本篇已跳盃 <b>'+stats.base+' / '+trophies.filter(row=>row.scope==='base').length+'</b></span></a></nav>'+
    '<div class="home-guide">'+
    '<nav aria-labelledby="home-reference"><h2 id="home-reference">遊玩查閱</h2>'+
    feature('#/officers','武將情誼','按武將查交流、書信、修練和委託。')+
    feature('#/tips','攻略與刷取','查看練等、刷取和特定條件的做法。')+
    feature('#/data','來源與覆蓋','查資料來源、收錄範圍與待查證項目。')+'</nav>'+
    '<nav class="home-secondary" aria-labelledby="home-postgame"><h2 id="home-postgame">首通後再看</h2>'+
    feature(replayLink('postgame'),'通關後','找首通後解鎖的內容與跨章補漏位置。')+
    feature('#/ultimate','究極挑戰','查看指定戰役的挑戰條件與獎勵種類。')+
    '<div class="home-fates"><strong>改命</strong><small>依勢力查看改命條件與後續流程。</small>'+
    '<div class="links">'+['wei','wu','shu'].map(route=>link(replayLink('fate-'+route),replayLabels['fate-'+route])).join('')+
    '</div></div></nav></div></div>';
}

const roadRoutines={
  bond:{title:'武將交流',action:'在大地圖找握手圖示，有來信時先讀信。'},
  training:{title:'武將修練',action:'先向武將接取修練。'}
};
function rowAction(row) {
  const catalogRow=['mission','record','music','training-ground','bond','letter','request','training'].includes(row.kind);
  return row.roadAction??(row.kind==='training-ground'?row.action.replace('最高難度的推薦境界另列。',''):
    catalogRow?row.action:row.objective||row.action);
}
function quickTrigger(row,action) {
  if (row.kind==='trophy') return '';
  if (row.roadTrigger) return row.roadTrigger;
  if (row.kind==='coin'&&row.location) return '以靈鳥之眼掃地面金光';
  if (row.roadRoutine&&roadRoutines[row.roadRoutine].action) return roadRoutines[row.roadRoutine].action.replace(/。$/,'');
  return (action||'').split(/。| · /,1)[0].trim();
}
const itemLocation=row=>row.location||regionLabels[row.region]||(row.kind==='exchange'?'水鏡庵':'');
const itemReward=row=>[row.reward,row.coins&&!/古錢/.test(row.reward||'')?'古錢 '+row.coins+' 枚':'',
  row.kind==='training-ground'&&row.repeatReward?'再戰 '+row.repeatReward.split('。',1)[0]:''].filter(Boolean).join(' · ');
function itemSummary(fields) {
  const values=fields.filter(Boolean);
  return values.length?'<div class="road-item-meta">'+values.map(value=>'<span>'+esc(value)+'</span>').join('')+'</div>':'';
}

function inline(progress,row,target,options={}) {
  const action=rowAction(row);
  const window=options.window??row.window;
  const location=itemLocation(row);
  const reward=itemReward(row);
  const trigger=options.sharedTrigger?'':quickTrigger(row,action);
  const sameInstruction=action?.replace(/。$/,'')===trigger;
  const links=(row.kind!=='trophy'?go(row.id,'收藏清單與來源'):'')+
    (row.officer?link('#/officers/'+row.officer+'/'+row.id,'前往武將情誼'):'');
  const body=(sameInstruction||options.sharedAction?'':para(action))+
    (row.requires?.length?directLinks(row,false):'')+(links?'<div class="links">'+links+'</div>':'');
  const details=body&&row.kind!=='trophy'?'<details class="road-row-detail"'+(target===row.id?' open':'')+
    '><summary aria-label="'+esc(row.nameZh)+'・詳情">詳情</summary><div class="details">'+body+'</div></details>':'';
  return '<div class="road-item" data-inline="'+row.id+'" tabindex="-1">'+rowControls(progress,row,true)+
    itemSummary([window,location,trigger,reward])+details+'</div>';
}
const bondKinds=new Set(['bond','letter','request','training']);
const challengeRewards=new Map();
for (const challenge of challenges) {
  for (const item of awardItems(challenge)) {
    if (!challengeRewards.has(item.id)) challengeRewards.set(item.id,[]);
    challengeRewards.get(item.id).push(challenge);
  }
}
const storyEntries=entries.filter(row=>!row.postgame&&!replayUnitFor(row.id));
const directlyLinked = new Map(battles.map(battle=>[battle.id,storyEntries.filter(row=>
  !challengeRewards.has(row.id)&&(row.battleId===battle.id||row.extraWindows?.includes(battle.id)))]));
const beforeBattle = new Map(battles.map(battle=>[battle.id,storyEntries.filter(row=>
  row.beforeId===battle.id||row.extraWindows?.includes('!'+battle.id))]));

const chapterBattleWindows = {
  'request-xiahou-dun-5':['wei-ch04-wan','before'],
  'request-li-dian-4':['wei-ch04-wan','before'],
  'request-li-dian-5':['wei-ch05-ye','before'],
  'request-pang-tong-4':['shu-ch04-interception','before'],
  'request-zhenji-5':['wei-ch05-ye','after']
};

function battleSegment(battle,chapterWindows) {
  const linked=directlyLinked.get(battle.id);
  const treasury=linked.filter(row=>row.id.startsWith('coin-ground-'));
  const {opening}=chapterWindows;
  const before=[...chapterWindows.before,...treasury,...beforeBattle.get(battle.id)];
  const after=linked.filter(row=>row.id.startsWith('coin-letter-')||bondKinds.has(row.kind)||
    ['accessory','mount','record','music','mission','companion','secret','coin'].includes(row.kind)&&!treasury.includes(row))
    .concat(chapterWindows.after);
  const ground=linked.filter(row=>row.kind==='training-ground');
  const attachedTrophies=trophies.filter(row=>row.guide===battle.id);
  return {id:'segment-'+battle.id,label:battle.nameZh,battle,opening,before,after,ground,attachedTrophies,
    rows:[battle,...opening,...before,...after,...attachedTrophies,...ground]};
}
const roadmapDone=(progress,row)=>isChecked(progress,row.kind==='trophy'?'trophies':'done',row.id);
const pendingRoadRows=(progress,rows,filters)=>filters.roadPending?rows.filter(row=>!roadmapDone(progress,row)):rows;
const battlePhaseLabels={before:'戰前',combat:'戰中',after:'戰後'};
const battlePhaseTarget=(battle,phase)=>'phase-'+battle.id+'-'+phase;
const battlePhaseAnchor=(battle,phase)=>' id="entry-'+battlePhaseTarget(battle,phase)+'" tabindex="-1"';
const phaseNavThreshold=8;
function battlePhaseNav(segment,target) {
  if (!segment.battle||Math.max(segment.opening.length+segment.before.length,
    segment.after.length+segment.ground.length+segment.attachedTrophies.length)<phaseNavThreshold) return '';
  const battle=segment.battle;
  const stage=stageOf(battle);
  return '<nav class="battle-phase-nav" aria-label="'+esc(battle.nameZh+'段內捷徑')+'">'+
    Object.entries(battlePhaseLabels).map(([phase,label])=>{
      const anchor=battlePhaseTarget(battle,phase);
      return '<a data-road-phase-link href="'+roadLink(stage,anchor)+'"'+
        (target===anchor?' aria-current="location"':'')+'>'+label+'</a>';
    }).join('')+'</nav>';
}
function phaseSummary(progress,rows) {
  const checks=[...new Map(rows.map(row=>[row.id,row])).values()];
  return {total:checks.length,count:checks.filter(row=>roadmapDone(progress,row)).length};
}
function phasePart(progress,battle,phase,rows,content,filters) {
  const {count,total}=phaseSummary(progress,rows);
  const complete=total>0&&count===total;
  const key=phase+'-'+battle.id;
  const manual=filters.roadFolds?.get(key);
  const open=manual?.complete===complete?manual.open:!complete;
  const status=total?count+' / '+total+' · '+(complete?'已核對完':'還缺 '+(total-count)+' 項'):'';
  return '<section class="phase battle-phase"'+battlePhaseAnchor(battle,phase)+'><details data-road-phase="'+key+
    '" data-phase-complete="'+complete+'"'+(open?' open':'')+'><summary class="road-phase-summary"><strong>'+
    battlePhaseLabels[phase]+'</strong><span class="segment-count">'+status+'</span></summary>'+content+'</details></section>';
}
const noPending='<p class="muted">目前沒有待核對項目。</p>';
function groupRows(rows,keyOf) {
  const groups=new Map();
  for (const row of rows) {
    const key=keyOf(row);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(row);
  }
  return groups;
}
function roadWindow(row,battle,phase) {
  const window=row.kind==='training-ground'?row.window?.replace(/／\d+（究極）/,''):row.window;
  if (!window||!battle) return window||'';
  if (window.includes(' ／ ')) return window;
  const stage=stageOf(battle);
  const sides=routeNames[stage.route].split('・');
  const chapter=new RegExp('^第\\s*'+stage.chapter+'\\s*章$');
  return window.split(' ・ ').filter(part=>
    !sides.includes(part)&&!chapter.test(part)&&
    !(phase==='opening'&&part==='章節開始')&&!(phase==='after'&&part==='完成'+battle.nameZh)).join(' ・ ');
}
function roadItems(progress,rows,filters,target,battle,phase,render=inline) {
  const visible=pendingRoadRows(progress,rows,filters);
  const groupKey=row=>row.roadReplayGroup||row.roadRoutine&&row.roadRoutine+'|'+roadWindow(row,battle,phase);
  const groups=groupRows(rows.filter(groupKey),groupKey);
  const shown=new Set();
  return visible.map(row=>{
    const key=groupKey(row);
    const group=groups.get(key);
    const routine=roadRoutines[row.roadRoutine];
    const window=roadWindow(row,battle,phase);
    if (!group||group.length<2) return render(progress,row,target,{window});
    if (shown.has(key)) return '';
    shown.add(key);
    const members=pendingRoadRows(progress,group,filters);
    if (row.roadReplayGroup) return '<section class="road-replay-group"><h4>'+esc(row.roadReplayGroup)+'</h4>'+para(row.action)+
      members.map(member=>render(progress,member,target,{sharedTrigger:true,sharedAction:true,window:''})).join('')+
      '<div class="links">'+link('#/collections/record','故事與台詞清單')+'</div></section>';
    return '<section class="road-routine-group"><h4>'+routine.title+'</h4>'+para(window)+para(routine.action)+
      members.map(member=>render(progress,member,target,{sharedTrigger:true,window:''})).join('')+'</section>';
  }).join('');
}
function battleCard(progress,segment,filters,target) {
  const {battle,opening,before,after,ground,attachedTrophies}=segment;
  const openingItems=roadItems(progress,opening,filters,target,battle,'opening');
  const prepare=((openingItems?'<div class="road-chapter-start"><h4>章節開始</h4>'+openingItems+'</div>':'')+
    roadItems(progress,before,filters,target,battle,'before'))||(filters.roadPending?noPending:'');
  const instructions='<div class="battle-instructions">'+(battle.objective?'<p><strong>目標與保護對象</strong> '+esc(battle.objective)+'</p>':'')+
    para(battle.action)+'</div>';
  const combat='<section class="phase battle-phase battle-combat"'+battlePhaseAnchor(battle,'combat')+'><h3>'+battlePhaseLabels.combat+'</h3>'+
    (filters.roadPending&&done(progress,battle.id)?'<p class="muted">已通關</p>':control(progress,'done',battle.id,'曾完成・'+battle.nameZh))+
    (done(progress,battle.id)?'<details data-view-fold="combat-'+battle.id+'"><summary>回看戰中攻略</summary>'+instructions+'</details>':instructions)+
    '</section>';
  const training=roadItems(progress,ground,filters,target,battle,'after');
  const rewards=para(battle.after)+(roadItems(progress,[...after,...attachedTrophies],filters,target,battle,'after')+
    (training?'<h4>鍛鍊場</h4>'+training:'')||(filters.roadPending?noPending:''));
  return '<div class="battle-body" id="entry-'+battle.id+'" tabindex="-1">'+
    phasePart(progress,battle,'before',[...opening,...before],prepare,filters)+combat+
    phasePart(progress,battle,'after',[...after,...attachedTrophies,...ground],rewards,filters)+
    '<p class="muted">'+source(battle)+'</p></div>';
}

function timedBondWindow(row,stageBattles) {
  if (!bondKinds.has(row.kind)||!row.window||row.window.includes(' ／ ')) return [];
  const timing=row.window.split(' ・ ').at(-1).replace(/^(?:曹操|孫家|劉備|魏|吳|蜀)?第\s*[一二三四五1-5]\s*章\s*/,'');
  const matches=[];
  for (const battle of stageBattles) {
    const names=[battle.nameZh,battle.nameZh.replace(/之戰$/,'戰')];
    if (names.some(name=>timing==='完成'+name||timing.startsWith(name+'後'))) matches.push([battle.id,'after']);
    if (names.some(name=>timing.startsWith(name+'前'))) matches.push([battle.id,'before']);
  }
  return matches.length===1?matches[0]:[];
}

function chapterContent(stage) {
  const stageBattles=battles.filter(row=>row.stageId===stage.id);
  const chapterRows=storyEntries.filter(row=>!row.battleId&&!row.beforeId&&
    (row.stageId===stage.id||!row.stageId&&row.scope===stage.scope&&
      (row.chapter!==undefined&&row.chapter===stage.chapter&&(!row.route||row.route===stage.route)||
        stage.scope==='visions'&&row.kind==='training'&&row.route===stage.route)));
  const firstBattle=stageBattles[0]?.id;
  const windows=new Map(stageBattles.map(row=>[row.id,{opening:[],before:[],after:[]}]));
  const unplaced=chapterRows.filter(row=>{
    const startsChapter=row.chapterStart||row.window?.split(/ ・ | ／ /).includes('章節開始')||
      /^第\s*[一二三四五1-5]\s*章(?:初|開始|開幕)/.test(row.window||'');
    const [battleId,timing]=chapterBattleWindows[row.id]||(startsChapter?[firstBattle,'before']:timedBondWindow(row,stageBattles));
    const placement=windows.get(battleId);
    if (!placement) return true;
    placement[startsChapter&&battleId===firstBattle&&timing==='before'?'opening':timing].push(row);
    return false;
  });
  const battleSections=stageBattles.map(row=>battleSegment(row,windows.get(row.id)));
  const missions=unplaced.filter(row=>row.kind==='mission');
  const coins=storyEntries.filter(row=>row.coins&&stageOf(row)?.id===stage.id);
  const segments=[...battleSections,...(missions.length?[{id:'segment-missions',label:'地圖任務',rows:missions}]:[])];
  const groups=battleSections.flatMap(({battle,opening,before,after,ground})=>[
    {label:'章節開始',rows:opening,battle,phase:'opening'},
    {label:battle.nameZh+'・戰前與順路',rows:before,battle,phase:'before'},
    {label:battle.nameZh+'・戰後',rows:[...after,...ground],battle,phase:'after'}
  ]);
  groups.push({label:'章內地圖任務',rows:missions,road:true},
    {label:'全章與回溯補查',rows:[...unplaced,...coins]});
  const seen=new Set();
  const overview=groups.map(group=>({...group,rows:group.rows.filter(row=>{
    if (seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  })})).filter(group=>group.rows.length);
  return {segments,overview};
}
const chapters=new Map(stages.map(stage=>[stage.id,chapterContent(stage)]));
const chapterPlacements=new Map();
for (const stage of stages) {
  for (const {label,battle,rows} of chapters.get(stage.id).overview) {
    for (const row of rows) {
      if (!chapterPlacements.has(row.id)) chapterPlacements.set(row.id,[]);
      chapterPlacements.get(row.id).push({stage,battle,label});
    }
  }
}

function chapterOverview(progress,stage,groups,filters,target) {
  const {count,total}=phaseSummary(progress,groups.flatMap(group=>group.rows));
  if (!total) return '';
  const content=groups.map(({label,rows,battle,phase,road})=>{
    const render=(progress,row,_target,{window,sharedTrigger})=>{
      const onRoad=Boolean(battle||road);
      const label=onRoad?'跳到路線':'查看收藏';
      const href=onRoad?roadLink(stage,row.id):rowHref(row);
      const destination='<a '+(onRoad?'data-road-item-link ':'')+'href="'+esc(href)+'" aria-label="'+esc(row.nameZh+'・'+label)+'">'+label+'</a>';
      const id=onRoad?'':' id="entry-'+esc(row.id)+'" tabindex="-1"';
      return '<div class="road-item chapter-overview-row"'+id+'>'+rowControls(progress,row,true)+
        itemSummary([window,itemLocation(row),sharedTrigger?'':quickTrigger(row,rowAction(row)),itemReward(row)])+
        '<div class="chapter-overview-link">'+destination+'</div></div>';
    };
    const items=roadItems(progress,rows,filters,target,battle,phase,render);
    return items?'<section class="chapter-overview-group"><h3>'+esc(label)+'</h3>'+items+'</section>':'';
  }).join('');
  return '<details class="chapter-overview panel" id="entry-chapter-collections" data-view-fold="chapter-collections" tabindex="-1">'+
    '<summary><strong>本章收集總整</strong> <span class="segment-count">'+count+' / '+total+'</span></summary>'+
    (content||(filters.roadPending?noPending:''))+'</details>';
}

function segmentNav(progress,stage,segments,active) {
  return '<nav class="segment-nav" aria-label="章內段落">'+segments.map(segment=>{
    const {count,total}=phaseSummary(progress,segment.rows);
    const measure=total?' style="--segment-progress:'+100*count/total+'%"':'';
    const status=total?count+' / '+total:'待核對';
    return '<a data-road-segment href="'+roadLink(stage,segment.id)+'"'+measure+
      (segment===active?' aria-current="location"':'')+'><span>'+esc(segment.label)+'</span><span class="segment-count">'+status+'</span></a>';
  }).join('')+'</nav>';
}

function chapterSection(progress,segment,filters,target) {
  const {count,total}=phaseSummary(progress,segment.rows);
  const rows=pendingRoadRows(progress,segment.rows,filters);
  const heading=(segment.battle?iconFor(segment.battle):'')+esc(segment.label);
  const phaseNav=battlePhaseNav(segment,target);
  const content=segment.battle?battleCard(progress,segment,filters,target):
    '<div class="chapter-list">'+(roadItems(progress,rows,filters,target)||(filters.roadPending?noPending:''))+'</div>';
  const alert=warning(segment.battle?.warning);
  const body=total&&count===total?alert+'<details data-view-fold="'+segment.id+'"><summary class="segment-summary" id="summary-'+segment.id+'">'+
    heading+' <span class="segment-count">'+count+' / '+total+' · 回看</span></summary>'+phaseNav+content+'</details>':
    '<h2 class="battle-title kind-heading">'+heading+'</h2>'+phaseNav+alert+content;
  return '<article class="battle chapter-section" id="entry-'+segment.id+'" tabindex="-1">'+body+'</article>';
}
function replayPage(progress,route) {
  const unit=route.unit;
  const sections=replaySections[unit];
  const stepId=index=>'replay-step-'+(index+1);
  const sectionLinks=sections.map((section,index)=>'<a data-road-segment href="'+replayLink(unit,stepId(index))+'"'+
    (route.target===stepId(index)?' aria-current="location"':'')+'>'+esc(section.title)+'</a>').join('');
  const render=row=>row.kind==='fate'?wrapper(row.id,'<h3 class="kind-heading">'+iconFor(row)+esc(row.nameZh)+'</h3>'+
    para(row.action)+control(progress,'done',row.id,'已完成此改命')):itemRow(progress,row,route.target);
  const content=sections.map((section,index)=>{
    const id='entry-'+stepId(index);
    const rows=(section.items||[]).map(id=>byId.get(id)).map(render).join('');
    const links=(section.battle?go(section.battle,'查看原戰役'):'')+
      (section.links||[]).map(([href,label])=>link(href,label)).join('');
    const body=para(section.text)+rows+(links?'<div class="links">'+links+'</div>':'');
    return section.fold?'<details id="'+id+'" class="panel replay-section" tabindex="-1" data-view-fold="'+stepId(index)+'"><summary>'+
      esc(section.title)+'</summary>'+body+'</details>':
      '<section class="panel replay-section" id="'+id+'" tabindex="-1"><h2>'+esc(section.title)+'</h2>'+body+'</section>';
  }).join('');
  return title(replayLabels[unit],unit==='postgame'?'完成任一本篇結局後查閱':
    '從這條路線的第一個改命節點選「從此開始」，沿同一故事依序推進。')+
    pageTabs('通關後與改命',replayLabels,unit,id=>replayLink(id))+
    '<nav class="segment-nav" aria-label="頁內節點">'+sectionLinks+'</nav>'+content;
}
function roadmap(progress,route,filters,mobile) {
  if (Object.hasOwn(replaySections,route.unit)) return replayPage(progress,route);
  const stage=byStage.get(route.unit)||byStage.get(route.view==='dlc'?'dlc-zhang':'ch01');
  const isBase=stage.scope==='base';
  const {segments,overview}=chapters.get(stage.id);
  const target=byId.get(route.target);
  const battleTarget=target?.beforeId||target?.battleId||target?.guide;
  const active=segments.find(segment=>segment.id===route.target||segment.battle?.id===route.target||
    segment.battle&&Object.keys(battlePhaseLabels).some(phase=>battlePhaseTarget(segment.battle,phase)===route.target))||
    segments.find(segment=>segment.rows.some(row=>row.id===route.target))||
    segments.find(segment=>segment.battle?.id&&segment.battle.id===battleTarget)||segments[0];
  const condition=!isBase?visionPrerequisite(progress,stage.id):stage.chapter===3?
    '第 3 章可以先幫未敵對的勢力。魏兗州、蜀界橋與北海、吳南陽樊城襄陽先做完再選邊。進徐州或小沛前依遊戲確認對立提示。':'';
  const heading=title(stageTitle(stage),isBase?'戰前準備、戰役操作、戰後回收':'夢幻四英傑・旅店與軍略');
  const related='<div class="links">'+
    (isBase?
      link('#/collections/mission','任務清單'):link('#/collections/training-ground','鍛鍊場'))+
    link('#/collections/music','音樂目錄')+'</div>';
  const chapterSetup='<div class="toolbar roadmap-toolbar">'+
    '<button type="button" id="road-pending" aria-pressed="'+Boolean(filters.roadPending)+'">只看未核對</button></div>';
  const ending=isBase&&stage.chapter===5?'<section class="panel"><h2>片尾</h2>'+
    control(progress,'done','record-'+stage.route+'-normal','已看完普通片尾')+'<div class="links">'+
    link(replayLink('postgame'),'通關後可做的事')+'</div></section>':'';
  const shortcuts=chapterOverview(progress,stage,overview,filters,route.target)+segmentNav(progress,stage,segments,active);
  const directory=mobile?'<details class="chapter-directory" data-view-fold="chapter-directory"><summary>章節目錄</summary>'+
    shortcuts+'<details class="chapter-switcher" data-view-fold="chapter-switcher"><summary>其他章節</summary>'+
    '<nav class="links" aria-label="其他章節">'+navLinks(stage.scope,{excludeStage:stage.id,includeReplay:false})+
    '</nav></details></details>':shortcuts;
  return heading+warning(condition)+chapterSetup+directory+
    segments.map(segment=>chapterSection(progress,segment,filters,route.target)).join('')+ending+related;
}

const gearTarget = row => row.reward||byId.get(row.rewardId)?.nameZh||'結算獎勵待核';
const trophyCounts={
  base:{13:['peace-level','done',10],14:['mission','done',48],17:['waymark','done',10],23:['weapon','done',88],
    24:['accessory','done',35],25:['mount','done',9],28:['officer','done',45],36:['art','used',109],
    37:['art','mastered',1],39:['tactic','used',10],42:['weapon-win','done',9],43:['companion','done',9]},
  visions:{6:['training-ground','done',26],7:['art','used',33],8:['training','done',38],9:['accessory','done',3],
    12:['secret','used',14]}
};
function trophyRule(row) {
  return row?.kind==='trophy'?trophyCounts[row.scope]?.[Number(row.id.slice(-2))]:undefined;
}
function trophyItems(row,kind) {
  return entries.filter(item=>item.kind===kind&&item.scope===row.scope&&
    (kind!=='peace-level'||item.id.endsWith('-3')));
}
function trophyMetric(progress,row) {
  const unearned=!isChecked(progress,'trophies',row.id);
  const reminder=' · 待確認跳盃';
  if (row.tier==='platinum') {
    const requirements=trophies.filter(item=>item.scope===row.scope&&item.id!==row.id);
    const n=tally(progress,requirements,'trophies');
    const status='已跳盃 '+n+' / '+requirements.length;
    return n<requirements.length?'<a href="#/trophies/base/missing-platinum" aria-label="'+
      esc(row.nameZh+'・'+status+'，查看缺項')+'">'+status+'</a>':status+(unearned?reminder:'');
  }
  const countRule=trophyRule(row);
  if (!countRule) return '';
  const [kind,field,total]=countRule;
  const n=tally(progress,trophyItems(row,kind),field);
  const status='本站核對 '+Math.min(n,total)+' / '+total;
  return n<total?'<a href="#/collections/missing/'+row.id+'" aria-label="'+esc(row.nameZh+'・'+status+'，查看缺項')+'">'+
    status+'</a>':status+(unearned?reminder:'');
}
function trophyGuide(row) {
  const replay=replayUnitFor(row.guide);
  if (replay) return link(replayLink(replay,row.guide),'前往'+replayLabels[replay]);
  if (byId.has(row.guide)) return go(row.guide,'前往攻略與核對項目');
  if (row.guide==='officer') return link('#/officers','前往武將情誼');
  if (Object.hasOwn(categories,row.guide)) return link('#/collections/'+row.guide,'前往'+categories[row.guide]+'查漏');
  const href=row.guide==='fates'?replayLink('postgame'):'#/'+row.guide;
  return link(href,'前往相關攻略');
}
function trophyPage(progress,route,filters) {
  const stats=trophyStats(progress);
  const scope=route.unit==='visions'?'visions':'base';
  const rows=trophies.filter(row=>row.scope===scope&&row.id!==route.trophyCheck&&matches(progress,row,filters,route.target));
  const countersHtml='<nav class="summary trophy-scopes" aria-label="獎盃版本">'+
    statBox('#/trophies/base','本篇',stats.base,44,scope==='base')+
    statBox('#/trophies/visions','夢幻四英傑',stats.visions,12,scope==='visions')+'</nav>';
  const table=rows.length?checklistTable(scopeNames[scope]+'獎盃',['獎盃','條件','追蹤進度','條件與追蹤進度'],
    rows.map(row=>{
      const metric=trophyMetric(progress,row);
      return checklistRecord(row,route.target,{
        name:checklistLabel(progress,row,'trophies',trophyTierLabel(row)+'・實際跳盃',{original:row.nameEn}),
        fields:'<td class="collection-field trophy-condition">'+esc(row.objective)+'</td>'+
          '<td class="collection-field trophy-metric">'+(metric||'—')+'</td>',
        mobile:esc(row.objective)+(metric?' · '+metric:''),
        details:para(row.action)+'<div class="links">'+trophyGuide(row)+' '+source(row)+'</div>',
        columns:5
      });
    }).join(''),'trophy-table'):empty;
  const context=route.trophyCheck?'<div class="links trophy-check-context"><strong>白金獎盃查漏</strong>'+
    link('#/trophies/base','查看本篇獎盃')+'</div>':'';
  return title('獎盃列表','只在 PS5 實際跳盃後勾選。繁中名稱為參考譯名。')+countersHtml+context+
    '<div class="collection-controls">'+toolbar(filters,null,'',{pending:'未跳盃',all:'全部',done:'已跳盃'})+'</div>'+table;
}

function timeline(rows,render) {
  const groups=new Map();
  for (const row of rows) {
    const stage=stageOf(row);
    const key=stage?.id||(row.chapter?'chapter-'+row.chapter:'unplaced');
    if (!groups.has(key)) groups.set(key,{
      label:stage?stageTitle(stage):row.chapter?'第 '+row.chapter+' 章 · 共通窗口':'接取戰役待核',
      order:stage?stages.indexOf(stage):row.chapter?stages.findIndex(item=>item.chapter===row.chapter):stages.length,
      rows:[]
    });
    groups.get(key).rows.push(row);
  }
  return [...groups.values()].sort((a,b)=>a.order-b.order).map(group=>'<section class="timeline-group"><h3>'+
    esc(group.label)+'</h3>'+group.rows.map(render).join('')+'</section>').join('');
}

function coinCheckContent(row) {
  return '<section class="coin-check"><h3>'+esc(row.title)+'</h3>'+para(row.action)+
    '<div class="links">'+go(row.battleId,'打開回溯戰役')+(row.related||[]).map(id=>go(id)).join('')+
    external(sources[row.source][1],sources[row.source][0])+'</div></section>';
}
function coinCheckGuide() {
  return '<details class="panel" id="entry-coin-ps5" data-view-fold="coin-ps5" tabindex="-1"><summary>PS5 待核對的書信、交流與委託</summary>'+
    para('在旅店用「從此開始」。每次只讀一封信或做一次互動，記下地圖右上古錢累計、領取提示與寄件人／人物。以下窗口的未證實枚數不進入合計。')+
    timeline(coinChecks,coinCheckContent)+'</details>';
}

const roster=[
  ...people,
  ['zhuhe','朱和','Zhuhe',null,'visions'],
  ['fei-wei','飛衛（黃忠）','Fei Wei / Huang Zhong',null,'visions']
];
const officerSides={wei:routeNames.wei,wu:routeNames.wu,shu:routeNames.shu,shared:'群雄與其他人物',visions:scopeNames.visions};
const bondKeys={
  'xun-you':[['第二章在東南牢房先救荀攸，才查到魏線後續交流。','ch02-assassination']],
  'dian-wei':[['在魏宛城救典韋，留在同一故事推到白馬延津後找元化。','fate-wei-ch04-wan','record-each-battle']],
  'guo-jia':[['魏白狼山救郭嘉後讀他的來信，再赴約。','fate-wei-ch05-bailang']],
  'zhang-he':[['先在蜀界橋後讀信，完成初次交流，再回魏第五章看後續。','shu-ch03-jieqiao','wei-ch05-ye']],
  'sun-jian':[['襄陽救孫堅並續推到吳神亭，查元化和採草委託。','fate-wu-ch03-xiangyang','request-sun-jian-5']],
  'sun-ce':[['吳郡鎮壓時跟入林救孫策，戰後查同一故事的信件和交流。','fate-wu-ch04-suppression-wu']],
  'zhang-jiao':[['本篇張角特殊交流可從通關後重走第一章查找；夢幻修練按張角篇的旅店節點查。','ch01-village','dlc-zhang-rescue']],
  'yuanhua':[['採草後回元化交付，部分草藥須回村看記憶再讀書信，才能核對商店上架。','request-yuanhua-1','request-yuanhua-2']],
  'zhuhe':[['張角篇結束後可查同行、修練與朱和試練。','dlc-zhang-final','training-ground-zhuhe']],
  'fei-wei':[['先在袁紹篇的公孫瓚軍略查神秘弓手，再打完官渡查看試練。','dlc-yuan-strategy-gongsun','training-ground-archer']]
};

function officerPage(progress,route,filters) {
  const current=roster.find(([id])=>id===route.unit);
  if (!current) {
    const term=normalize(filters.search);
    const directory=Object.entries(officerSides)
        .map(([side,label])=>{
          const members=roster.filter(([id,name,original,,sideId])=>side===sideId&&normalize([id,name,original].join(' ')).includes(term));
          return members.length?'<section class="panel"><h2>'+esc(label)+'</h2><div class="officer-links">'+
            members.map(([id,name])=>link('#/officers/'+id,name+(done(progress,'officer-'+id)?' ✓':''))).join('')+'</div></section>':'';
        }).join('');
    return title('武將情誼')+
      '<div class="toolbar"><label>搜尋武將<input id="search" type="search" value="'+esc(filters.search)+'"></label>'+
      '<button data-action="reset">清除搜尋</button></div>'+(directory||empty);
  }
  const [id,name,original,,currentSide]=current;
  const side=filters.officerSide||currentSide;
  const members=roster.filter(([, , , ,memberSide])=>memberSide===side);
  const picker='<div class="toolbar officer-picker">'+
    filterSelect('officer-side','勢力',officerSides,side)+
    filterSelect('officer-jump','武將',{'':'選擇武將',...Object.fromEntries(members.map(([key,label])=>[key,label]))},side===currentSide?id:'')+
    link('#/officers','返回武將名單')+'</div>';
  const officer=byId.get('officer-'+id);
  const related=entries.filter(row=>row.officer===id&&bondKinds.has(row.kind));
  const rows=related.filter(row=>matches(progress,row,filters,route.target));
  const keys=bondKeys[id]||[];
  const milestones=related.filter(row=>row.kind==='request'||row.kind==='letter'||row.eventType==='書信與交流'||row.coins)
    .sort((a,b)=>Number(Boolean(b.coins))-Number(Boolean(a.coins))).slice(0,5);
  return title(name+'・武將情誼',original)+picker+'<div class="officer-overview">'+
    (officer?'<section class="panel"><h2 class="kind-heading">'+iconFor(officer)+'水鏡庵確認</h2>'+rowControls(progress,officer)+
      '<p class="muted">交流、修練與委託 '+tally(progress,related)+'／'+related.length+' 筆已確認</p></section>':'')+
    (keys.length||milestones.length?'<section class="panel"><h2>情誼關鍵</h2>'+keys.map(([hint,...refs])=>para(hint)+
      '<div class="links">'+refs.map(ref=>go(ref)).join('')+'</div>').join('')+
      '<div class="links">'+milestones.map(row=>link('#/officers/'+id+'/'+row.id,row.nameZh+(row.coins?' · 古錢 '+row.coins+' 枚':''))).join('')+
      '</div></section>':'')+'</div>'+
    '<h2>交流、書信、修練與委託</h2>'+toolbar(filters)+
    (rows.length?timeline(rows,row=>itemRow(progress,row,route.target,false)):empty);
}

const collectionGroups={
  coin:{label:'古錢',kinds:['coin','exchange']},
  map:{label:'地圖與太平',kinds:['mission','waymark','peace-level','peace-reward']},
  bonds:{label:'武將情誼',kinds:['officer','bond','letter','request','training']},
  equipment:{label:'裝備與招式',kinds:['weapon','weapon-win','art','accessory','mount','tactic','companion','secret','outfit']},
  records:{label:'紀錄',kinds:['record','music']},
  training:{label:'鍛鍊場',kinds:['training-ground']}
};
const collectionKinds={...categories,mission:'地圖任務',challenge:'究極挑戰'};
const collectionScopes={base:'本篇',visions:'夢幻四英傑'};
const collectionScope=row=>row.scope==='visions'?'visions':'base';
const collectionPool=[...entries,...challenges.filter(row=>row.coins>0)];
const collectionGroupOf=kind=>Object.keys(collectionGroups).find(key=>collectionGroups[key].kinds.includes(kind));
const collectionBelongs=(row,group)=>collectionGroups[group]?.kinds.includes(row.kind)||group==='coin'&&row.coins>0;
const collectionLink=(scope,group='',target='')=>'#/collections/'+scope+(group?'/'+group:'')+(target?'/'+target:'');
const regionLabels=Object.fromEntries(regions);

export function collectionAddress(unit,value,detail) {
  if (unit==='missing') {
    const trophy=byId.get(value);
    const rule=trophyRule(trophy);
    if (rule) return {unit:trophy.scope,collectionGroup:collectionGroupOf(rule[0]),trophyCheck:trophy.id,target:''};
  }
  if (Object.hasOwn(collectionScopes,unit)) return {unit,collectionGroup:value,target:detail};
  const row=byId.get(value);
  const matching=collectionPool.filter(item=>item.kind===unit);
  const scope=row?collectionScope(row):matching.length&&matching.every(item=>item.scope==='visions')?'visions':'base';
  return {unit:scope,collectionGroup:unit==='coin'?'coin':collectionGroupOf(unit),collectionKind:unit==='coin'?'':unit,target:value};
}

function checklistLabel(progress,row,group,status,{original=''}={}) {
  const originalName=original?'<small class="trophy-original" lang="en">'+esc(original)+'</small>':'';
  return '<label class="check"><input type="checkbox" data-group="'+group+'" data-id="'+esc(row.id)+'" aria-label="'+
    esc(row.nameZh+'・'+status)+'" '+(isChecked(progress,group,row.id)?'checked':'')+'>'+iconFor(row)+'<span>'+
    esc(row.nameZh)+originalName+'</span></label>';
}
function checklistRecord(row,target,{name,fields,mobile,details,columns}) {
  const open=row.id===target;
  const detailId='collection-detail-'+row.id;
  return '<tbody class="collection-record" id="entry-'+row.id+'" tabindex="-1"><tr class="collection-item">'+
    '<td class="collection-name">'+name+'</td>'+fields+'<td class="collection-mobile-meta">'+mobile+'</td>'+
    '<td class="collection-action"><button id="collection-toggle-'+row.id+'" type="button" data-collection-detail="'+detailId+
    '" aria-expanded="'+open+'" aria-controls="'+detailId+'" aria-label="'+esc(row.nameZh)+'・詳情">詳情</button></td></tr>'+
    '<tr class="collection-detail" id="'+detailId+'"'+(open?'':' hidden')+'><td colspan="'+columns+'">'+details+'</td></tr></tbody>';
}
function checklistTable(label,headings,rows,variant='') {
  const header=headings.map((name,index)=>'<th scope="col"'+(index===headings.length-1?' class="collection-mobile-meta"':'')+
    '>'+esc(name)+'</th>').join('');
  return '<div class="collection-table-frame long-list"><table class="collection-table '+variant+'" role="table" aria-label="'+
    esc(label)+'"><thead><tr>'+header+'<th scope="col">詳情</th></tr></thead>'+rows+'</table></div>';
}

const collectionColumnLabels={time:'時期',trigger:'觸發／目標',location:'地點',reward:'獎勵'};
function collectionFields(row) {
  const stage=stageOf(row);
  const battle=byId.get(row.beforeId||row.battleId);
  return {
    time:row.window||(battle?battle.nameZh+(row.beforeId?'戰前':''):stage?stageTitle(stage):''),
    trigger:quickTrigger(row,rowAction(row)), location:itemLocation(row), reward:itemReward(row)
  };
}
function collectionRow(progress,row,tracking,target,columns,fields) {
  const states=rowStates(row);
  const [group,status]=states.find(([key])=>key===tracking)||states.find(([key])=>key==='done');
  const {time,trigger,location,reward}=fields;
  const hint=row.kind==='coin'&&location?location:trigger||location||reward||time||row.type||'';
  const more=[[row.window?'':time,'時期'],[location,'地點'],[reward,'獎勵']]
    .filter(([value])=>value).map(([value,label])=>label+' '+value);
  return checklistRecord(row,target,{
    name:checklistLabel(progress,row,group,status)+(row.scope==='free-update'?'<small class="collection-update">免費更新</small>':''),
    fields:columns.map(key=>'<td class="collection-field collection-'+key+'"><span>'+esc(fields[key]||'—')+'</span></td>').join(''),
    mobile:esc(hint),
    details:sub(row)+itemMeta(row)+(more.length?'<p class="muted">'+esc(more.join(' · '))+'</p>':'')+
      (row.kind==='challenge'?para(row.objective)+go(row.id,'前往究極挑戰'):'')+
      rowControls(progress,row,false,group)+rowDetail(row),
    columns:columns.length+3
  });
}

function collectionPage(progress,route,filters) {
  const scope=route.unit;
  const scopePool=collectionPool.filter(row=>collectionScope(row)===scope);
  const available=Object.entries(collectionGroups).filter(([key])=>scopePool.some(row=>collectionBelongs(row,key)));
  const active=available.some(([key])=>key===route.collectionGroup)?route.collectionGroup:available[0][0];
  const searching=Boolean(filters.search.trim());
  const linkedTrophy=byId.get(route.trophyCheck);
  const rule=trophyRule(linkedTrophy);
  const groupRows=rule?trophyItems(linkedTrophy,rule[0]):scopePool.filter(row=>collectionBelongs(row,active));
  const types=Object.fromEntries([...new Set(groupRows.map(row=>row.kind))].map(kind=>[kind,collectionKinds[kind]]));
  const requestedType=filters.collectionKind||route.collectionKind;
  const category=Object.hasOwn(types,requestedType)?requestedType:'all';
  const tracking=rule?.[1]||(['art','tactic','secret'].includes(category)?filters.track:'done');
  const covered=groupRows.filter(row=>category==='all'||row.kind===category);
  const included=new Set(covered);
  const listFilters={...filters,track:tracking,includeUpdates:true,optional:rule?'all':filters.optional};
  const doneCount=covered.filter(row=>isChecked(progress,tracking,row.id)).length;
  const goalMet=Boolean(rule&&doneCount>=rule[2]);
  const rows=goalMet&&filters.state==='pending'?[]:
    scopePool.filter(row=>(row.id===route.target||included.has(row))&&matches(progress,row,listFilters,route.target));
  const extra=(!rule&&Object.keys(types).length>1?filterSelect('collection-kind','類型',{all:'所有類型',...types},category):'')+
    (!rule&&['art','tactic','secret'].includes(category)?filterSelect('track','核對欄',{done:'取得',used:'使用／發動',
      ...(category==='art'?{mastered:'精通'}:{})},tracking):'')+
    (groupRows.some(row=>row.region)?filterSelect('region','州',{all:'所有州',...regionLabels},filters.region):'')+
    (rule?'':filterSelect('mode','額外選配',{trophy:'隱藏選配',all:'顯示選配'},read(progress,'settings','mode')||'trophy'));
  const count=rule?Math.min(doneCount,rule[2]):doneCount;
  const label=rule?linkedTrophy.nameZh+'・獎盃查漏':collectionGroups[active].label;
  const trophyContext=rule?'<div class="links trophy-check-context"><strong>'+esc(label)+'</strong>'+
    link(rowHref(linkedTrophy),'返回獎盃')+link(collectionLink(scope,active),'清除獎盃條件')+'</div>':'';
  const equipment=active==='equipment';
  const fieldsByRow=new Map(covered.map(row=>[row,collectionFields(row)]));
  const columns=equipment?['trigger']:Object.keys(collectionColumnLabels)
    .filter(key=>[...fieldsByRow.values()].some(fields=>fields[key]));
  const headings=equipment?['取得方式']:columns.map(key=>collectionColumnLabels[key]);
  const table=rows.length?checklistTable(label,['項目',...headings,'提示'],
    rows.map(row=>collectionRow(progress,row,tracking,route.target,columns,
      fieldsByRow.get(row)||collectionFields(row))).join(''),'collection-items'):
    goalMet&&filters.state==='pending'?'<p class="empty" tabindex="-1">已達本站追蹤條件，請確認 PS5 是否跳盃。</p>':
    !searching&&doneCount===covered.length&&filters.state==='pending'?'<p class="empty" tabindex="-1">這個分類已全部勾選。</p>':empty;
  return title('收藏清單・'+collectionGroups[active].label)+'<div class="collection-nav">'+pageTabs('收藏版本',collectionScopes,scope,
    id=>collectionLink(id,collectionPool.some(row=>collectionScope(row)===id&&collectionBelongs(row,active))?active:''))+
    pageTabs('收藏分類',Object.fromEntries(available.map(([key,{label}])=>[key,label])),active,key=>collectionLink(scope,key))+'</div>'+
    (active==='coin'?coinPanel(progress):'')+trophyContext+
    '<div class="collection-controls">'+toolbar(filters,null,extra)+'</div>'+
    '<p class="collection-summary muted">'+label+' · '+count+' / '+(rule?.[2]||covered.length)+
    ' · 顯示 '+rows.length+' 筆</p>'+table+(active==='coin'&&!searching?coinCheckGuide():'');
}
function challengeRow(progress,row,target) {
  const stage=stageOf(row);
  const note=battleChallengeNotes[row.battleId];
  const context=[stage.chapter?'第 '+stage.chapter+' 章':'夢幻四英傑',routeNames[stage.route]].join(' · ');
  const gear=byId.get(row.rewardId);
  const type=challengeRewardTypes[row.rewardKind];
  const subtype=row.rewardKind==='weapon'&&gear?.type?'（'+gear.type+'）':'';
  const amount=row.coins?row.coins+' 枚':row.rewardKind==='bodyguard'?gearTarget(row).replace(/^護衛兵\s*/,'')+' 名':gearTarget(row);
  const reward='<span class="challenge-reward-kind">'+esc(type+subtype)+'</span> · '+esc(amount);
  const hint=row.hint||(row.evidence[0].confidence==='conflict'?'條件有來源差異，請以本次 PS5 戰況面板為準。':'');
  const condition=esc(row.objective)+(hint?'<small class="challenge-hint">'+esc(hint)+'</small>':'');
  return checklistRecord(row,target,{
    name:'<div class="challenge-name-line">'+checklistLabel(progress,row,'done','已完成挑戰並取得獎勵')+
      '<span class="challenge-reward-mobile">'+reward+'</span></div>'+
      '<small class="challenge-stage">'+esc(context)+'</small>',
    fields:'<td class="collection-field challenge-condition">'+condition+'</td>'+
      '<td class="collection-field challenge-reward">'+reward+'</td>',
    mobile:esc(context)+' · '+condition,
    details:(note?'<h4>戰役回放提醒</h4>'+para(note):'')+rowDetail(row),
    columns:5
  });
}
function ultimate(progress,route,filters) {
  const rows=challenges.filter(row=>(row.id===route.target||filters.category==='all'||row.rewardKind===filters.category)&&
    matches(progress,row,filters,route.target));
  const types=Object.fromEntries(Object.entries(challengeRewardTypes).filter(([kind])=>challenges.some(row=>row.rewardKind===kind)));
  return title('究極挑戰','勇戰無雙之人 · Ultimate Warrior')+
    (clearedBase(progress)?'':warning('待本篇首通解鎖。夢幻挑戰也要先打過對應普通戰。'))+
    '<p class="muted">挑戰結算達標或已取得對應獎勵，勾選同一項即可。</p>'+
    '<div class="collection-controls">'+toolbar(filters,null,filterSelect('category','獎勵種類',{all:'所有獎勵',...types},filters.category)+
      filterSelect('scope','範圍',{all:'所有內容',base:scopeNames.base,visions:scopeNames.visions},filters.scope)+
      filterSelect('route-filter','勢力',{all:'全部勢力',...routeNames},filters.route)+
      filterSelect('chapter-filter','章節',{all:'所有章',1:'第 1 章',2:'第 2 章',3:'第 3 章',4:'第 4 章',5:'第 5 章'},filters.chapter),
      {pending:'待核對',all:'全部',done:'已核對'})+'</div>'+
    (rows.length?checklistTable('究極挑戰',['戰役','挑戰條件','獎勵','獎勵與挑戰條件'],
      rows.map(row=>challengeRow(progress,row,route.target)).join(''),'challenge-table'):empty);
}
function tipsPage() {
  return title('攻略與效率刷取')+
    tips.map(([name,pre,setup,action,stop,sourceId,id])=>'<section class="panel"><h2>'+name+'</h2>'+
      para('前置 '+pre)+para('配置 '+setup)+para(action)+para('停手條件 '+stop)+
      '<div class="links">'+go(id,'前往路線')+external(sources[sourceId][1],sources[sourceId][0])+'</div></section>').join('');
}
function dataPage(progress) {
  const categoriesList=Object.entries(categories).map(([kind,name])=>{
    const rows=kind==='coin'?[...entries,...challenges].filter(row=>row.coins):entries.filter(row=>row.kind===kind);
    return '<li>'+link('#/collections/'+kind,name)+' · 已收錄 '+rows.length+' 筆 · 已勾 '+tally(progress,rows)+' 筆</li>';
  }).join('');
  const itemNotes=groupRows(entries.filter(row=>row.researchNote),row=>row.researchNote);
  const research='<details class="panel" id="entry-item-research" tabindex="-1"><summary>項目查證備註</summary>'+
    [...itemNotes].map(([note,rows])=>'<section class="row"><h3>'+esc(note)+'</h3><div class="links">'+
      rows.map(row=>go(row.id)).join('')+'</div></section>').join('')+'</details>';
  return title('來源、版本與覆蓋','研究預覽 · PS5 1.008.000 官方更新基準 · 資料 '+dataVersion)+
    warning('目前是來源覆核版，PS5 實機覆核及全收藏分母尚有缺口。中文採繁中優先，未核官方的名稱以來源或參考譯名呈現。')+
    '<h2>研究缺口</h2>'+gaps.map(([label,detail])=>'<article class="row"><h3>'+esc(label)+'</h3>'+para(detail)+'</article>').join('')+research+
    '<h2>PS5 實機核對</h2>'+coinCheckGuide()+ps5Checks.map(([label,detail])=>'<article class="row"><h3>'+esc(label)+'</h3>'+para(detail)+'</article>').join('')+
    '<h2>資料收錄</h2><p>已收錄 '+battles.filter(row=>row.scope==='base').length+' 本篇戰役節點、20 夢幻流程及 '+challenges.length+' 條究極紀錄。'+
    '獎盃 PS5 44＋12 已對照，實機驗證另待完成。追蹤項目中來源只明示部分條件的條目仍做個人勾選。</p><ul>'+categoriesList+'</ul>'+
    '<h2>來源外連</h2>'+Object.values(sources).map(([name,url,note])=>'<article class="row"><h3>'+external(url,name)+'</h3>'+para(note)+'</article>').join('');
}

export function page(progress,route,filters,mobile=false) {
  if (route.view==='roadmap'||route.view==='dlc') return roadmap(progress,route,filters,mobile);
  if (route.view==='trophies') return trophyPage(progress,route,filters);
  if (route.view==='collections') return collectionPage(progress,route,filters);
  if (route.view==='officers') return officerPage(progress,route,filters);
  if (route.view==='ultimate') return ultimate(progress,route,filters);
  if (route.view==='tips') return tipsPage();
  if (route.view==='data') return dataPage(progress);
  return home(progress);
}
export function navLinks(scope,{excludeStage='',includeReplay=true}={}) {
  const available=stages.filter(stage=>stage.scope===scope&&stage.id!==excludeStage);
  if (scope==='visions') return available.map(stage=>link(roadLink(stage),routeNames[stage.route]+'篇')).join('');
  return available.map(stage=>link(roadLink(stage),'第 '+stage.chapter+' 章 '+
    (stage.route==='shared'?stage.title:routeNames[stage.route]))).join('')+
    (includeReplay?Object.entries(replayLabels).map(([unit,label])=>link(replayLink(unit),label)).join(''):'');
}
