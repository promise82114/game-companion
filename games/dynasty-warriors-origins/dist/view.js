import {allRows,awardItems,battles,byId,byStage,categories,challenges,counters,entries,fates,gaps,ps5Checks,replayNames,routeNames,
  scopeNames,sources,sourceURL,stageOf,stages,trophies} from './data.js';
import {clearedBase,coinTotal,currentRun,dataVersion,done,fatesFor,isChecked,nextBattle,read,runBattles,tally,trophyStats,visionPrerequisite} from './model.js';
import {regions} from './collections.js';
import {tips} from './tips.js';

export const esc = value => String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export const external = (url,label) => url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':'';
const optionList = (options, selected) => Object.entries(options).map(([id,label])=>'<option value="'+esc(id)+'" '+(id===selected?'selected':'')+'>'+esc(label)+'</option>').join('');
const link = (href,label) => '<a href="'+esc(href)+'">'+esc(label)+'</a>';
const title = (a,b='') => '<h1>'+esc(a)+'</h1>'+(b?'<p class="muted">'+esc(b)+'</p>':'');
const sub = row => row.nameEn?'<small>'+esc(row.nameEn)+'</small>':'';
const wrapper = (id,html,cl='row') => '<article class="'+cl+'" id="entry-'+esc(id)+'" tabindex="-1">'+html+'</article>';
const para = value => value?'<p>'+esc(value)+'</p>':'';
const warning = value => value?'<p class="warning">'+esc(value)+'</p>':'';
const labelFor = row => row.scope==='base'?categories[row.kind]||'本篇':scopeNames[row.scope];
const stageTitle = stage => (stage.chapter?'第 '+stage.chapter+' 章 · ':'')+(stage.route==='shared'?'':routeNames[stage.route]+' · ')+stage.title;
const roadLink=(stage,target='')=>'#/'+(stage.scope==='visions'?'dlc':'roadmap')+'/'+stage.id+(target?'/'+target:'');
export function rowHref(row) {
  if (!row) return '#/data';
  if (row.kind==='trophy') return '#/trophies/'+row.scope+'/'+row.id;
  if (row.kind==='challenge') return '#/ultimate/'+row.scope+'/'+row.id;
  if (row.kind==='battle'||row.kind==='fate') return roadLink(stageOf(row),row.id);
  return '#/collections/'+(row.coins?'coin':row.kind)+'/'+row.id;
}
const go = (id,label) => link(rowHref(byId.get(id)),label||byId.get(id)?.nameZh||id);
const source = row => {
  const ref=row.evidence[0];
  return external(sourceURL(row),sources[ref.sourceId]?.[0])+' <span class="muted">'+esc(ref.checkedOn)+' · '+esc(ref.version)+'</span>';
};
const empty = '<div class="empty" tabindex="-1"><p>目前條件沒有符合項目。</p><button data-action="reset">清除搜尋與篩選</button></div>';
const listScopes={all:'所有內容',...scopeNames};
const statBox = (href,label,value,max) => '<a href="'+href+'"><span>'+esc(label)+'</span><b>'+value+'/'+max+'</b><progress aria-label="'+esc(label)+'" max="'+max+'" value="'+value+'"></progress><span class="meta">'+Math.round(value*100/max)+'%</span></a>';
const compactBox = (href,label,value,detail) => '<a href="'+href+'"><span>'+esc(label)+'</span><b>'+value+'</b><span class="meta">'+esc(detail)+'</span></a>';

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
    row.objective,row.type,row.after,row.reward,row.aliases?.join(' '),routeNames[stageOf(row)?.route],row.kind==='challenge'?'Ultimate Warrior 勇戰無雙之人':'',row.kind==='coin'?'old coin 古錢':''].join(' ')));
  return normalize(term).split(' ').every(word=>searchable.get(row.id).includes(word));
}

function control(progress,group,id,label,extra='') {
  return '<label class="check '+extra+'"><input type="checkbox" data-group="'+group+'" data-id="'+esc(id)+'" '+(isChecked(progress,group,id)?'checked':'')+
    ' aria-label="'+esc(label)+'"><span>'+esc(label)+'</span></label>';
}
function rowControls(progress,row,single=false) {
  if (row.kind==='trophy') return control(progress,'trophies',row.id,'實際跳盃・'+row.nameZh,'primary');
  if (single) return control(progress,'done',row.id,row.nameZh,'primary');
  const label=({battle:'曾完成',challenge:'挑戰結算確認',coin:'已拾取','peace-reward':'已領取',exchange:'已領取',
    officer:'情誼已滿',request:'完成並確認交付',training:'完成修練','training-ground':'首勝確認',
    music:'目錄已解鎖',waymark:'已解鎖'})[row.kind]||
    (['art','secret','tactic','weapon','mount','accessory','outfit'].includes(row.kind)?'已取得':'已完成');
  const controls=[control(progress,'done',row.id,label)];
  if (['art','secret','tactic'].includes(row.kind)) controls.push(control(progress,'used',row.id,row.kind==='secret'?'已發動':'已使用'));
  if (row.kind==='art') controls.push(control(progress,'mastered',row.id,'已精通'));
  if (['request','training'].includes(row.kind)) controls.unshift(control(progress,'accepted',row.id,'已接受'));
  return '<div class="checks">'+controls.join('')+'</div>';
}
const directLinks=row=>{
  const battle=byId.get(row.battleId);
  const returns=battle?link(rowHref(battle),stageOf(battle).title+'・'+battle.nameZh):'';
  return '<div class="links">'+returns+
    (row.stageId?link(roadLink(byStage.get(row.stageId)),'前往章節'):'')+
    (row.postgame?link('#/roadmap/fates','改命與通關後'):'')+
    (row.beforeId?go(row.beforeId,'出戰前查 '+byId.get(row.beforeId)?.nameZh):'')+
    (row.extraWindows||[]).map(id=>{
      const battle=byId.get(id.replace(/^!/,''));
      return go(battle.id,routeNames[stageOf(battle).route]+'・'+battle.nameZh);
    }).join('')+
    (row.officer&&row.kind!=='officer'&&byId.has('officer-'+row.officer)?go('officer-'+row.officer,'人物情誼'):'')+
    awardItems(row).map(item=>go(item.id,'確認取得 '+item.nameZh)).join('')+
    (row.requires||[]).filter(id=>byId.has(id)).map(id=>go(id,'前置 '+byId.get(id).nameZh)).join('')+'</div>';
};
function rowDetail(row) {
  return para(row.action)+para(row.window)+para(row.replay?replayNames[row.replay]:'')+directLinks(row)+
    '<div class="links">'+source(row)+row.evidence.slice(1).map(ref=>external(sources[ref.sourceId]?.[1],sources[ref.sourceId]?.[0])).join('')+'</div>';
}
function itemRow(progress,row,target) {
  const ref=row.evidence[0];
  return wrapper(row.id,'<h3>'+esc(row.nameZh)+'</h3>'+sub(row)+'<p class="muted">'+esc([
    labelFor(row),row.type,row.rank?'品 '+row.rank:'',row.bravery?'鬥氣 '+row.bravery:'',
    row.mastery?'精通 '+row.mastery+' 次':'',row.coins?row.coins+' 枚':'',
    row.optional?'選配':'',ref.confidence==='conflict'?'來源有差異':ref.confidence.endsWith('partial')?'部分待核':''].filter(Boolean).join(' · '))+'</p>'+
    rowControls(progress,row)+'<details '+(row.id===target?'open':'')+'><summary>取得與回溯</summary>'+rowDetail(row)+'</details>');
}

function stageOptions(scope) {
  return Object.fromEntries(stages.filter(stage=>stage.scope===scope).map(stage=>[stage.id,stageTitle(stage)]));
}
function toolbar(filters,kindOptions=null,extra='') {
  return '<div class="toolbar"><label>搜尋<input type="search" id="search" value="'+esc(filters.search)+'" placeholder="名稱、原文、地點、編號"></label>'+
    '<label>顯示<select id="state">'+optionList({pending:'未完成／未取得',all:'全部',done:'已完成／已取得'},filters.state)+'</select></label>'+
    (kindOptions?'<label>分類<select id="category">'+optionList(kindOptions,filters.category)+'</select></label>':'')+extra+
    '<button data-action="reset">重設條件</button></div>';
}
const filterSelect=(id,label,options,selected)=>'<label>'+label+'<select id="'+id+'">'+optionList(options,selected)+'</select></label>';
function matches(progress, row, filters, target) {
  if (row.id===target) return true;
  const group=row.kind==='trophy'?'trophies':filters.track||'done';
  return (!filters.scope||filters.scope==='all'||row.scope===filters.scope) &&
    (filters.state==='all'||isChecked(progress,group,row.id)===(filters.state==='done')) && searchHit(row,filters.search) &&
    (!row.optional||read(progress,'settings','mode')==='all'||filters.optional==='all') &&
    (!filters.region||filters.region==='all'||row.region===filters.region) &&
    (!filters.route||filters.route==='all'||stageOf(row)?.route===filters.route) &&
    (!filters.chapter||filters.chapter==='all'||String(stageOf(row)?.chapter)===filters.chapter);
}
const list = (rows,label,body,large=false) => rows.length?'<div class="'+(large?'long-list':'list')+'" aria-label="'+esc(label)+'">'+
  (large?'<div class="list-title">'+esc(label)+' · '+rows.length+' 筆</div>':'')+rows.map(body).join('')+'</div>':empty;
function coinPanel(progress) {
  const actual=read(progress,'counters','coins');
  const subtotal=coinTotal(progress);
  return '<section class="panel"><h2>古錢對帳</h2><p>已勾來源合計 <strong id="coin-total">'+subtotal+'</strong> 枚 · 水鏡庵末獎門檻 500 枚</p>'+
    (actual!==null&&actual!==undefined?'<p id="coin-actual">遊戲累計 '+actual+' 枚 · 與勾選事件差額 '+(actual-subtotal)+' 枚'+
      (actual>=500?' · 可去水鏡庵核對武神帶鈎':'')+'</p>':'')+counterControl(progress,['coins','遊戲內古錢累計',500])+
    '<p class="muted">可按來源對帳 '+allRows.reduce((sum,row)=>sum+(row.coins||0),0)+
    ' 枚。回旅店逐封核查領取提示，再按水鏡庵情誼和地圖上的握手圖示排查。</p>'+
    '<div class="links">'+link('#/collections/bond','交流與來信')+link('#/collections/request','委託')+
    link('#/data','PS5 應截取的畫面')+'</div></section>';
}
function home(progress,filters) {
  const stats=trophyStats(progress), run=currentRun(progress), next=nextBattle(progress);
  const eligible=runBattles(run);
  const firstChapterDone=done(progress,'ch01-zhang-jiao');
  return title('繼續遊玩','PS5 本篇與夢幻四英傑 · 完整劇透')+
    '<section class="summary" aria-label="獎盃完成度">'+statBox('#/trophies/base','本篇獎盃',stats.base,44)+
    statBox('#/trophies/visions','夢幻四英傑獎盃',stats.visions,12)+statBox('#/trophies/all','PS5 合計',stats.base+stats.visions,56)+
    compactBox('#/collections/coin','已勾古錢',coinTotal(progress),'500 枚兌換武神帶鈎')+'</section>'+
    '<section class="panel"><h2>目前故事・'+esc(routeNames[run.route])+'</h2>'+
    (next?'<p id="current-battle">下一場 '+go(next.id)+'</p>'+warning(next.warning):'<p id="current-battle">這個周目的戰役已記錄。請確認結局或使用回溯。</p>')+
    '<div class="links">'+(next?go(next.id,'繼續下一場'):'')+link('#/roadmap/ch01','前往第一章')+
    link('#/roadmap/fates','真結局與回溯')+link('#/recovery','查漏未完成內容')+'</div>'+
    '<div class="toolbar">'+filterSelect('first-route','首輪勢力',{shu:'劉備・蜀（建議）',wei:'曹操・魏',wu:'孫家・吳'},run.route)+
    filterSelect('mode','追蹤範圍',{trophy:'白金＋DLC 全盃',all:'含選配全收藏'},read(progress,'settings','mode')||'trophy')+'</div>'+
    '<p class="muted">網站記錄目前周目與章節。遊戲勢力以第三章戰前的對立提示為準；網站閱讀可以自由切章。</p>'+
    '<p>本周目已確認 '+eligible.filter(row=>isChecked(progress,'runSteps',run.id+'~'+row.id)).length+' 場 · '+
    (stats.platinum?'本篇白金已確認':'本篇白金待確認')+' · '+(stats.visions===12?'DLC 全盃已確認':'DLC 獎盃進行中')+'</p></section>'+
    '<section class="panel"><h2>首輪安排</h2><p>先走一條普通路線。戰前接修練，戰後掃握手圖示、信件和道標。首通後補其他普通線，再按故事回溯逐條改命。先把高難獎勵與自然擊破做完，再集中刷數值。</p>'+
    '<p>夢幻四英傑 '+(firstChapterDone?link('#/dlc/dlc-zhang','到旅店後可讀張角篇'):'本篇第一章結束後開放張角篇。')+'</p></section>'+
    '<section class="panel"><h2>查攻略與收藏</h2><div class="toolbar"><label>全站搜尋<input id="search" type="search" value="'+
    esc(filters.search)+'" placeholder="例如 長阪、Gold Hare、古錢 #01"></label><button data-action="reset">清除搜尋</button></div>'+
    (filters.search?globalResults(filters.search):'')+'</section>'+
    warning('研究預覽。完整故事目錄、古錢剩餘來源、部分窗口與挑戰待核。')+link('#/data','查看資料覆蓋與缺口');
}

function globalResults(search) {
  const rows=allRows.filter(row=>searchHit(row,search));
  return list(rows,'全站搜尋',row=>wrapper(row.id,link(rowHref(row),row.nameZh)+sub(row)+'<p class="muted">'+
    esc(scopeNames[row.scope]+' · '+(stageOf(row)?.title||categories[row.kind]||'攻略'))+'</p>'),rows.length>=30);
}

function inline(progress,row) {
  const stepDone=done(progress,row.id);
  const catalogRow=['mission','record','music','training-ground'].includes(row.kind);
  return '<div class="tracked" data-inline="'+row.id+'">'+
    (row.kind==='trophy'?rowControls(progress,row):rowControls(progress,row,true))+
    (stepDone||row.kind==='trophy'?'':'<div class="details">'+para(catalogRow?row.action:row.objective||row.action)+para(row.window)+
      (row.coins?'<p class="muted">古錢 '+row.coins+' 枚</p>':'')+
      (catalogRow?go(row.id,'收藏清單與來源'):'')+'</div>')+'</div>';
}
function chapterWindow(row) {
  const window=row.window;
  if (!window || row.scope!=='base'||row.battleId||row.beforeId||row.stageId) return null;
  const chapter=window.match(/第\s*(\d)\s*章/)?.[1];
  const route=window.includes('曹操')?'wei':window.includes('孫家')?'wu':window.includes('劉備')?'shu':null;
  const battle=battles.find(b=>b.scope==='base'&&window.includes('完成'+b.nameZh)&&
    (!chapter||String(stageOf(b).chapter)===chapter)&&(!route||[route,'shared'].includes(stageOf(b).route)));
  return battle?{battleId:battle.id}:chapter?{chapter:+chapter,route}:null;
}
const windowsByBattle=new Map(), windowsByChapter=new Map();
for (const row of entries) {
  const rule=chapterWindow(row);
  if (rule?.battleId) {
    const group=windowsByBattle.get(rule.battleId)||[];
    group.push(row); windowsByBattle.set(rule.battleId,group);
  } else if (rule?.chapter) {
    const group=windowsByChapter.get(rule.chapter)||[];
    group.push([row,rule.route]); windowsByChapter.set(rule.chapter,group);
  }
}
const directlyLinked = new Map(battles.map(battle=>[battle.id,entries.filter(row=>
  row.battleId===battle.id||row.extraWindows?.includes(battle.id))]));
const beforeBattle = new Map(battles.map(battle=>[battle.id,entries.filter(row=>
  row.beforeId===battle.id||row.extraWindows?.includes('!'+battle.id))]));

function battleCard(progress,battle,filters,target) {
  const run=currentRun(progress),flag=fates.find(row=>row.battleId===battle.id);
  const high=challenges.filter(row=>row.battleId===battle.id);
  const linked=directlyLinked.get(battle.id);
  const treasury=linked.filter(row=>row.id.startsWith('coin-ground-'));
  const after=[...linked.filter(row=>row.kind==='bond'&&row.coins||row.id.startsWith('coin-letter-')||
    ['accessory','mount','record','music','mission','companion','training','secret'].includes(row.kind)),
    ...(windowsByBattle.get(battle.id)||[])];
  const ground=linked.filter(row=>row.kind==='training-ground');
  const attachedTrophies=trophies.filter(row=>row.guide===battle.id);
  const complete=done(progress,battle.id);
  const canMark=battle.scope==='base'&&runBattles(run).some(row=>row.id===battle.id);
  const flagInRun=canMark&&flag;
  const showDetails=!complete||filters.peek.has(battle.id)||target===flag?.id;
  const labels=stageOf(battle).route;
  const jump=run.route!==labels&&labels!=='shared'&&battle.scope==='base'?' · 其他勢力待回溯':'';
  return wrapper(battle.id,'<div class="battle-title"><h2>'+esc(battle.nameZh)+'</h2><div class="actions">'+
    control(progress,'done',battle.id,'曾完成・'+battle.nameZh)+(complete?'<button data-peek="'+battle.id+'">'+(showDetails?'收合':'回看')+'</button>':'')+
    '</div></div><div class="battle-body">'+warning(battle.warning)+
    (showDetails?'<section class="phase"><h3>戰前</h3>'+
      para(battle.scope==='base'?'先確認旅店來信、修練及大地圖的交流圖示。'+jump:'出戰前到夢幻旅店查看同篇修練與武器。')+
      [...treasury,...beforeBattle.get(battle.id)].map(row=>inline(progress,row)).join('')+'</section><section class="phase"><h3>戰中</h3>'+
      (battle.objective?'<p><strong>目標與保護對象</strong> '+esc(battle.objective)+'</p>':'')+para(battle.action)+'</section>':'')+
    (flag?'<section class="phase" id="entry-'+flag.id+'" tabindex="-1"><h3>'+esc(flag.nameZh)+'</h3>'+
      (showDetails?para(flag.action):'')+
      control(progress,'done',flag.id,'曾改命／單場紀錄')+
      (flagInRun?control(progress,'runFates',run.id+'~'+flag.id,'本次故事確認改命'):'<p class="muted">切到對應故事周目後才可記本次旗標。</p>')+
      (battle.id==='wei-ch05-chibi'?'<p>'+go('fate-wei-ch05-bailang','白狼山・郭嘉存活前置')+'</p>':'')+'</section>':'')+
    '<section class="phase"><h3>戰後</h3>'+(showDetails?para(battle.after):'')+
      (showDetails?[]:[...treasury,...beforeBattle.get(battle.id)].filter(row=>!done(progress,row.id))).map(row=>inline(progress,row)).join('')+
      after.map(row=>inline(progress,row)).join('')+attachedTrophies.map(row=>inline(progress,row)).join('')+
      (ground.length?'<details><summary>鍛鍊場 · '+ground.filter(row=>!done(progress,row.id)).length+' 場待確認</summary>'+
        ground.map(row=>inline(progress,row)).join('')+'</details>':'')+
      (canMark?control(progress,'runSteps',run.id+'~'+battle.id,'本次故事確認通過・'+battle.nameZh):'')+'</section>'+
    (high.length?'<section class="phase"><details '+(clearedBase(progress)&&filters.showChallenges?'open':'')+'><summary>究極挑戰 · '+
      (clearedBase(progress)?'已解鎖後回來':'本篇通關後回來')+'</summary>'+high.map(row=>'<p>'+go(row.id,row.objective)+' · '+
      esc(row.reward||byId.get(row.rewardId)?.nameZh||'')+'</p>').join('')+'</details></section>':'')+
    '<p class="muted">'+source(battle)+'</p></div>','battle');
}
function storyPanel(progress) {
  const run=currentRun(progress);
  const next=nextBattle(progress);
  const recent=Object.fromEntries(Object.entries(progress.runs).map(([id,entry])=>
    [id,routeNames[entry.value.route]+' · '+(byId.get(entry.value.start)?.nameZh||'舊版節點')+' · '+(entry.value.mode==='first'?'初次':'故事回溯')]));
  return '<section class="panel"><h2>故事周目</h2><p>在遊戲旅店選「從此開始」後，再建立對應周目。單場重播的改命只勾「曾改命」。</p>'+
    '<div class="toolbar">'+filterSelect('active-run','目前故事',recent,run.id)+'</div>'+
    '<p>目前 '+esc(routeNames[run.route])+' · '+(next?go(next.id,'下一場 '+next.nameZh):'此周目戰役已記完')+'</p>'+
    '<form id="start-run" class="toolbar">'+filterSelect('replay-route','回溯勢力',{wei:routeNames.wei,wu:routeNames.wu,shu:routeNames.shu},'wei')+
    filterSelect('start-battle','故事起點',Object.fromEntries(runBattles({route:'wei',start:'wei-ch03-yan'})
      .map(row=>[row.id,'第 '+stageOf(row).chapter+' 章 '+row.nameZh])),'wei-ch03-yan')+
    '<button type="submit">記錄新的回溯周目</button></form>'+
    '<div class="checks">'+['normal','true'].map(key=>control(progress,'runEndings',run.id+'~record-'+run.route+'-'+key,key==='normal'?'本周目普通片尾已看完':'本周目真片尾已看完')).join('')+'</div>'+
    '<div class="links">'+fatesFor(run.route).map(row=>go(row.id,row.nameZh+(isChecked(progress,'runFates',run.id+'~'+row.id)?' ✓':''))).join('')+'</div></section>';
}
function fatesPage(progress) {
  return title('改命、結局與通關後')+storyPanel(progress)+
    warning('先留一條魏普通線到華容道，爪黃飛電只能從該戰的存活挑戰取得。')+
    fates.map(flag=>wrapper(flag.id,'<h3>'+esc(routeNames[stageOf(flag).route]+'・'+flag.nameZh)+'</h3>'+
      para(flag.action)+go(flag.battleId,'前往回溯節點')+control(progress,'done',flag.id,'曾改命／單場紀錄'))).join('')+
    '<h2>片尾、夢幻與補漏</h2>'+entries.filter(row=>row.postgame).map(row=>itemRow(progress,row,'')).join('')+
    '<div class="links">'+link('#/collections/record','故事與台詞清單')+link('#/collections/music','音樂目錄')+'</div>'+
    entries.filter(row=>row.kind==='record'&&row.scope==='base'&&
      /normal$|true$|postlude$|^record-hidden-peace$|^record-peace-sky$/.test(row.id))
      .map(row=>itemRow(progress,row,'')).join('');
}
function roadmap(progress,route,filters) {
  if (route.unit==='fates') return fatesPage(progress);
  const stage=byStage.get(route.unit)||byStage.get(route.view==='dlc'?'dlc-zhang':'ch01');
  const running=currentRun(progress);
  const isBase=stage.scope==='base';
  const rows=battles.filter(row=>row.stageId===stage.id&&(row.id===route.target||searchHit(row,filters.search)));
  const next=nextBattle(progress);
  const condition=!isBase?visionPrerequisite(progress,stage.id):stage.chapter===3?
    '第 3 章可以先幫未敵對的勢力。魏兗州、蜀界橋與北海、吳南陽樊城襄陽先做完再選邊。進徐州或小沛前依遊戲確認對立提示。':'';
  const allWindows=(windowsByChapter.get(stage.chapter)||[]).filter(([,side])=>!side||side===stage.route).map(([row])=>row);
  const chapterTasks=entries.filter(row=>row.kind==='mission'&&
    (row.stageId===stage.id||row.chapter===stage.chapter&&row.chapter!==undefined));
  const heading=title(stageTitle(stage),isBase?'戰前準備、戰役操作、戰後回收':'夢幻四英傑・旅店與軍略');
  const options={...stageOptions(stage.scope),...(isBase?{fates:'改命、結局與通關後'}:{})};
  const chapterBar='<div class="chapter-bar links">'+filterSelect('chapter-jump','快速章節定位',options,stage.id)+
    (next?go(next.id,'返回遊玩進度'):'')+(isBase?
      link('#/roadmap/fates','回溯與結局')+link('#/collections/mission','任務清單'):link('#/collections/training-ground','鍛鍊場'))+
    link('#/collections/music','音樂目錄')+'</div>';
  const extra=isBase&&stage.route!=='shared'&&stage.route!==running.route?
    '<p class="muted">其他勢力待回溯。目前故事 '+esc(routeNames[running.route])+'，可先讀本章。</p>':'';
  const phaseLinks='<div class="links">'+rows.map(row=>go(row.id,row.nameZh)).join('')+'</div>';
  const chapterSetup='<div class="toolbar"><label>本章搜尋<input type="search" id="search" value="'+esc(filters.search)+'"></label>'+
    '<label class="check"><input type="checkbox" id="show-high" '+(filters.showChallenges?'checked':'')+'>通關後展開究極</label>'+
    '<button data-action="reset">重設條件</button></div>';
  const after=!isBase?'<h2>本篇章夢幻修練</h2>'+list(entries.filter(row=>row.scope==='visions'&&row.kind==='training'&&row.route===stage.route),
    '夢幻修練',row=>itemRow(progress,row,'')):'';
  return heading+chapterBar+warning(condition)+extra+
    '<p>本章曾通過 '+tally(progress,battles.filter(row=>row.stageId===stage.id))+' / '+battles.filter(row=>row.stageId===stage.id).length+' 個節點</p>'+
    chapterSetup+phaseLinks+
    (chapterTasks.length?'<section class="panel"><h2>本章地圖任務</h2>'+
      chapterTasks.filter(row=>searchHit(row,filters.search)).map(row=>inline(progress,row)).join('')+'</section>':'')+
    (allWindows.length?'<details class="panel" '+(stageOf(next)?.id===stage.id?'open':'')+'><summary>章內交流與修練查漏 '+allWindows.filter(row=>!done(progress,row.id)).length+' 筆待辦</summary>'+
      allWindows.filter(row=>searchHit(row,filters.search)).map(row=>inline(progress,row)).join('')+'</details>':'')+
    (rows.length?rows.map(row=>battleCard(progress,row,filters,route.target)).join(''):empty)+after;
}

const gearTarget = row => row.reward||byId.get(row.rewardId)?.nameZh||'結算獎勵待核';
const trophyThresholds={19:'record-base-skills',20:['pyroxene',100],22:['forge',99],26:['bodyguard',30],
  30:['kills',200000],31:['battle-kills',1000],32:['skirmish',30],33:['duel',10],40:['rescue',50],41:['chain',10]};
function trophyMetric(progress,row) {
  const number=Number(row.id.slice(-2));
  const base=row.scope==='base';
  const group=base?trophyThresholds[number]:number===11?['secret-kills',1000]:null;
  if (Array.isArray(group)) return para('遊戲計數 '+(read(progress,'counters',group[0])??'未填')+' / '+group[1]);
  const countRule=(base?({
    13:['peace-level','done',10],14:['mission','done',48],17:['waymark','done',10],23:['weapon','done',88],24:['accessory','done',35],
    25:['mount','done',9],28:['officer','done',45],36:['art','used',109],37:['art','mastered',1],
    39:['tactic','used',10],42:['weapon-win','done',9],43:['companion','done',9]
  }):({6:['training-ground','done',26],7:['art','used',33],8:['training','done',38],9:['accessory','done',3],12:['secret','used',14]}))[number];
  if (!countRule) return '';
  const [kind,field,total]=countRule;
  const options=entries.filter(item=>item.kind===kind&&item.scope===row.scope&&
    (kind!=='peace-level'||item.id.endsWith('-3')));
  const n=tally(progress,options,field);
  return para('本站核對 '+n+' / '+total+(n>=total?' · 請回 PS5 確認是否跳盃':''));
}
function trophyGuide(row) {
  if (byId.has(row.guide)) return go(row.guide,'前往攻略與核對項目');
  if (Object.hasOwn(categories,row.guide)) return link('#/collections/'+row.guide,'前往'+categories[row.guide]+'查漏');
  const href=row.guide==='fates'?'#/roadmap/fates':'#/'+row.guide;
  return link(href,'前往相關攻略');
}
function trophyPage(progress,route,filters) {
  const stats=trophyStats(progress);
  const tier={bronze:'銅',silver:'銀',gold:'金',platinum:'白金'};
  const rows=trophies.filter(row=>matches(progress,row,filters,route.target));
  const countersHtml='<section class="summary">'+statBox('#/trophies/base','本篇',stats.base,44)+statBox('#/trophies/visions','夢幻四英傑',stats.visions,12)+
    statBox('#/trophies/all','合計',stats.base+stats.visions,56)+'</section>';
  return title('PS5 獎盃','只在 PS5 實際跳盃後勾選。中文名稱採參考譯名。')+countersHtml+
    toolbar(filters,null,filterSelect('scope','範圍',listScopes,filters.scope))+
    list(rows,'獎盃與最快補法',row=>wrapper(row.id,rowControls(progress,row)+sub(row)+
      '<p class="muted">'+esc(scopeNames[row.scope])+' · '+tier[row.tier]+'</p>'+para(row.objective)+para(row.action)+
      trophyMetric(progress,row)+'<div class="links">'+trophyGuide(row)+' '+source(row)+'</div>'),true);
}

function collectionPage(progress,route,filters) {
  const category=filters.category;
  const supportsTracking=['art','tactic','secret'].includes(category);
  const filterKind=category==='coin'?r=>r.coins>0:r=>category==='all'||r.kind===category;
  const pool=category==='coin'?[...entries,...challenges]:entries;
  const rows=pool.filter(row=>(row.id===route.target||filterKind(row))&&matches(progress,row,filters,route.target));
  const covered=pool.filter(filterKind);
  const scopeSummary=category==='music'?'<p class="muted">本篇 92 首 · 夢幻 10 首。可用範圍切換；未登錄的曲目請回旅店「紀錄 → 音樂」比對。</p>':'';
  const extra=filterSelect('scope','範圍',listScopes,filters.scope)+
    filterSelect('optional','內容',{default:'依設定顯示',all:'含選配與更新'},filters.optional)+
    (supportsTracking?filterSelect('track','核對欄',{done:'取得',used:'使用／發動',...(category==='art'?{mastered:'精通'}:{})},filters.track):'')+
    (['coin','mission','waymark','peace-level','peace-reward'].includes(category)?
      filterSelect('region','州',{all:'所有州',...Object.fromEntries(regions.map(([id,name])=>[id,name]))},filters.region):'');
  return title('收藏清單','本篇、夢幻與免費更新分列；來源不足的分類以已收錄筆數呈現。')+
    (category==='coin'?coinPanel(progress):'')+scopeSummary+toolbar(filters,{all:'全部種類',...categories},extra)+
    '<p class="muted">本分類已收錄 '+covered.length+' 筆 · 顯示 '+rows.length+' 筆</p>'+
    list(rows,'收藏項目',row=>row.kind==='challenge'?challengeRow(progress,row):itemRow(progress,row,route.target),covered.length>=30);
}
const priorities={all:'所有獎勵',coin:'古錢',weapon:'武器',art:'武藝',mount:'坐騎',accessory:'飾品',tactic:'護衛兵',optional:'其餘報酬'};
function challengeRow(progress,row) {
  const stage=stageOf(row);
  return wrapper(row.id,'<h3>'+esc(row.nameZh)+'</h3><p class="muted">'+esc(stageTitle(stage)+' · '+gearTarget(row))+'</p>'+
    para(row.objective)+para(row.action)+rowControls(progress,row)+directLinks(row)+
    (row.evidence[0].confidence==='conflict'?warning('此條件有來源差異，請在選定的 PS5 戰況中看挑戰面板。'):'')+
    '<p class="muted">'+source(row)+'</p>');
}
function ultimate(progress,route,filters) {
  const rows=challenges.filter(row=>(row.id===route.target||filters.category==='all'||row.priority===filters.category)&&matches(progress,row,filters,route.target))
    .sort((a,b)=>(a.priority==='optional')-(b.priority==='optional'));
  return title('究極挑戰','勇戰無雙之人 · Ultimate Warrior')+
    warning(clearedBase(progress)?'選戰前查條件和報酬，結算後分別勾挑戰及領到的裝備。':'待本篇首通解鎖。夢幻挑戰也要先打過對應普通戰。可先閱讀。')+
    toolbar(filters,priorities,filterSelect('scope','範圍',listScopes,filters.scope)+
      filterSelect('route-filter','勢力',{all:'全部勢力',...routeNames},filters.route)+
      filterSelect('chapter-filter','章節',{all:'所有章',1:'第 1 章',2:'第 2 章',3:'第 3 章',4:'第 4 章',5:'第 5 章'},filters.chapter))+
    list(rows,'挑戰條件與報酬',row=>challengeRow(progress,row),true);
}
function recover(progress,route,filters) {
  const run=currentRun(progress), next=nextBattle(progress), chapter=stageOf(next)?.chapter;
  const result={
    chapter:entries.filter(row=>chapter!==undefined&&row.kind!=='record'&&(stageOf(row)?.chapter===chapter||chapterWindow(row)?.chapter===chapter)&&
      (!stageOf(row)||['shared',run.route].includes(stageOf(row).route))),
    replay:entries.filter(row=>['request','officer','mission','record'].includes(row.kind)&&row.scope==='base'),
    fate:fates,
    ultimate:challenges.filter(row=>row.priority!=='optional')
  };
  const labels={chapter:'目前章節',replay:'需回溯的節點',fate:'需改命',ultimate:'需究極難度'};
  const category=filters.category==='all'?'chapter':filters.category;
  const rows=(result[category]||[]).filter(row=>matches(progress,row,filters,route.target));
  return title('回溯查漏','從目前故事、需回溯節點、改命或高難篩出下一步。')+
    '<div class="links">'+(next?go(next.id,'目前戰役 '+next.nameZh):'')+link('#/roadmap/fates','故事回溯與旗標')+
    go('challenge-wei-ch05-huarong-gear','魏普通華容道・爪黃飛電')+'</div>'+
    toolbar({...filters,category},labels)+
    (category==='ultimate'&&!clearedBase(progress)?warning('目前顯示待解鎖，首通後才可補究極。'):'')+
    list(rows,labels[category],row=>row.kind==='challenge'?challengeRow(progress,row):
      row.kind==='fate'?wrapper(row.id,'<h3>'+esc(row.nameZh)+'</h3>'+para(row.action)+go(row.battleId,'前往改命節點')+
        control(progress,'done',row.id,'曾改命／單場紀錄')):itemRow(progress,row,route.target),rows.length>=35);
}

function counterControl(progress,[id,name,goal]) {
  const value=read(progress,'counters',id),previous=progress.counters[id]?.previousValue;
  return '<div class="counter"><label class="field">'+esc(name)+(goal?'（目標 '+goal+'）':'')+
     '<div class="count-control"><input aria-label="'+esc(name)+'" data-counter="'+id+'" type="number" min="0" step="1" value="'+
    (value??'')+'" placeholder="未填"><button data-bump="'+id+'" data-by="1">+1</button><button data-bump="'+id+'" data-by="10">+10</button></div></label>'+
    (Number.isSafeInteger(previous)?'<small>上次 '+previous+'</small>':'')+'</div>';
}
function tipsPage(progress) {
  return title('攻略與效率刷取','按結算實際增量調整地點及停手目標。')+
    '<section class="panel"><h2>刷取估算</h2><div class="toolbar">'+
    [['current','目前值'],['goal','目標'],['gain','一場淨增'],['minutes','一場分鐘']].map(([id,name])=>
      '<label>'+name+'<input type="number" min="0" id="estimate-'+id+'" class="estimate"></label>').join('')+
    '</div><p id="estimate-result" aria-live="polite">輸入四個實際數值即可估算。</p></section>'+
    '<section class="panel"><h2>個人遊戲數值</h2><div class="counters">'+counters.map(row=>counterControl(progress,row)).join('')+'</div></section>'+
    tips.map(([name,pre,setup,action,stop,sourceId,id])=>'<section class="panel"><h2>'+name+'</h2>'+
      para('前置 '+pre)+para('配置 '+setup)+para(action)+para('停手條件 '+stop)+
      '<div class="links">'+go(id,'前往路線')+external(sources[sourceId][1],sources[sourceId][0])+'</div></section>').join('');
}
function dataPage(progress) {
  const categoriesList=Object.entries(categories).map(([kind,name])=>{
    const rows=kind==='coin'?[...entries,...challenges].filter(row=>row.coins):entries.filter(row=>row.kind===kind);
    return '<li>'+link('#/collections/'+kind,name)+' · 已收錄 '+rows.length+' 筆 · 已勾 '+tally(progress,rows)+' 筆</li>';
  }).join('');
  return title('來源、版本與覆蓋','研究預覽 · PS5 1.008.000 官方更新基準 · 資料 '+dataVersion)+
    warning('目前是來源覆核版，PS5 實機覆核及全收藏分母尚有缺口。中文採繁中優先，未核官方的名稱以來源或參考譯名呈現。')+
    '<h2>研究缺口</h2>'+gaps.map(([label,detail])=>'<article class="row"><h3>'+esc(label)+'</h3>'+para(detail)+'</article>').join('')+
    '<h2>PS5 實機核對</h2>'+ps5Checks.map(([label,detail])=>'<article class="row"><h3>'+esc(label)+'</h3>'+para(detail)+'</article>').join('')+
    '<h2>資料收錄</h2><p>已收錄 '+battles.filter(row=>row.scope==='base').length+' 本篇戰役節點、20 夢幻流程及 '+challenges.length+' 條究極紀錄。'+
    '獎盃 PS5 44＋12 已對照，實機驗證另待完成。追蹤項目中來源只明示部分條件的條目仍做個人勾選。</p><ul>'+categoriesList+'</ul>'+
    '<h2>來源外連</h2>'+Object.values(sources).map(([name,url,note])=>'<article class="row"><h3>'+external(url,name)+'</h3>'+para(note)+'</article>').join('');
}

export function page(progress,route,filters) {
  if (route.view==='roadmap'||route.view==='dlc') return roadmap(progress,route,filters);
  if (route.view==='trophies') return trophyPage(progress,route,filters);
  if (route.view==='collections') return collectionPage(progress,route,filters);
  if (route.view==='ultimate') return ultimate(progress,route,filters);
  if (route.view==='tips') return tipsPage(progress);
  if (route.view==='recovery') return recover(progress,route,filters);
  if (route.view==='data') return dataPage(progress);
  return home(progress,filters);
}
export function navLinks(scope) {
  return stages.filter(stage=>stage.scope===scope).map(stage=>link(roadLink(stage),
    (stage.chapter?'第 '+stage.chapter+' 章':'')+' '+(stage.route==='shared'?stage.title:routeNames[stage.route]))).join('')+
    (scope==='base'?link('#/roadmap/fates','改命與通關後'):'');
}
