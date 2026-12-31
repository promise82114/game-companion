import data from './catalog.js';
import {achievements,candidates,eligibility,goal,mapMinutes,planned,progress,settings,totals} from './model.js';

export const titles={home:'首頁',roadmap:'時程 Roadmap',trophies:'獎盃列表',planner:'92 成就規劃器',maps:'地圖與賽前速查',missions:'任務與技巧',sources:'來源與設定'};
export const h = value => String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const selected = (a,b) => a===b?' selected':'';
export const checked = value => value?' checked':'';
export const chip = (text,kind='') => '<span class="chip '+kind+'">'+h(text)+'</span>';
export const name = item => h(item.nameZh)+'<small lang="en">'+h(item.nameEn)+'</small>';
export const button = (text,action,id='',classes='') => '<button type="button" class="'+classes+'" data-action="'+action+'" data-id="'+h(id)+'">'+h(text)+'</button>';
export const link = (route,text,id='') => '<a href="#'+route+(id?'/'+encodeURIComponent(id):'')+'">'+h(text)+'</a>';
export const title = (route,lead) => '<header class="page-head"><h1>'+h(titles[route])+'</h1><p class="lead">'+h(lead)+'</p></header>';
export const labels = Object.fromEntries(data.sources.map(source=>[source.id,source]));
export const external = (source,text=source.id) => '<a href="'+h(source.url)+'" target="_blank" rel="noopener noreferrer">'+h(text)+'</a>';
export const refs = ids => '<div class="sources">'+ids.map(id=>external(labels[id])).join('')+'</div>';
export const check = (label,group,id,value) => '<label class="check"><input type="checkbox" data-check="'+group+'" data-id="'+h(id)+'"'+checked(value)+'><span>'+label+'</span></label>';
export const num = (label,field,value,min,max,required=false) => '<label>'+h(label)+'<input name="'+field+'" type="number" min="'+min+'" max="'+max+'" value="'+h(value)+'"'+(required?' required':'')+'></label>';
export const textField = (label,field,value='',max=160,required=false) => '<label>'+h(label)+'<input name="'+field+'" value="'+h(value)+'" maxlength="'+max+'"'+(required?' required':'')+'></label>';
export const stat = (label,value,note='',bar) => '<div class="stat"><span>'+h(label)+'</span><strong>'+h(value)+'</strong>'+(note?'<small>'+h(note)+'</small>':'')+(bar?'<progress aria-label="'+h(label)+'" value="'+bar[0]+'" max="'+bar[1]+'"></progress>':'')+'</div>';
export const dateText = value => new Intl.DateTimeFormat('zh-TW',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Taipei'}).format(new Date(value));
const scope = {round:'單回合',match:'單場或條件窗口',cumulative:'累計',week:'週期',mission:'任務'};
const grade = {'金':'gold','銀':'silver','銅':'bronze'};
const trophyById = new Map(data.trophies.map(item=>[item.id,item]));
const mapById = new Map(data.maps.map(map=>[map.id,map]));
const format = value => value<60?Math.ceil(value)+' 分鐘':(value/60).toFixed(1)+' 小時';
const match = (query,...values) => {
  const simplify = value=>String(value??'').normalize('NFKD').toLocaleLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{Letter}\p{Number}]/gu,'');
  const haystack = values.map(simplify).join(' ');
  return query.trim().split(/\s+/u).every(token=>haystack.includes(simplify(token)));
};
const found = (item,query) => match(query,item.id,item.nameEn,item.nameZh,item.category,item.requirementZh,mapById.get(item.mapId)?.nameZh,mapById.get(item.mapId)?.nameEn);
const visible = (value,status) => status==='all'||(status==='done'?Boolean(value):!value);
const options = (items,current) => items.map(([value,text])=>'<option value="'+h(value)+'"'+selected(value,current)+'>'+h(text)+'</option>').join('');
export const selectField = (label,field,items,current) => '<label>'+h(label)+'<select name="'+field+'">'+options(items,current)+'</select></label>';
const viewSelect = (label,field,items,current) => '<label>'+h(label)+'<select data-view="'+field+'">'+options(items,current)+'</select></label>';
const search = (value,text='搜尋名稱或條件') => '<label>'+h(text)+'<input type="search" data-view="query" value="'+h(value)+'" autocomplete="off"></label>';
const statusSelect = value => viewSelect('取得狀態','status',[['open','尚未取得'],['all','全部'],['done','已取得']],value);
const clear = () => button('清除搜尋與篩選','clear');
const empty = view => '<div class="panel"><p>目前沒有符合條件的項目。</p>'+(view.status==='open'?button('查看已取得','show-done'):'')+' '+clear()+'</div>';
function grouped(list,key,render){
  const groups = new Map();
  for(const item of list){
    const group=key(item);
    if(!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(item);
  }
  return [...groups].map(([group,items])=>'<section class="section-list"><h2>'+h(group)+'</h2><div class="list">'+items.map(render).join('')+'</div></section>').join('');
}
const targetBanner = (route,target) => target?'<p class="warning">目前以連結定位指定項目。 '+link(route,'查看完整清單')+'</p>':'';
const sectionLink = (a,text) => link('planner',text,a.id);

export function home(state){
  const t=totals(state),profile=settings(state);
  const savedStage=data.stages.find(stage=>stage.id===state.settings.reading);
  const next=data.stages.find(stage=>!state.steps[stage.id]);
  const focus=next||data.stages.at(-1);
  const emblem=document.querySelector('.brand svg')?.outerHTML||'';
  const cards=[['roadmap','現在要玩什麼','先看 '+focus.title+'，或續讀上次的位置。',focus.id],
    ['trophies','獎盃列表','查閱取得條件並核對實際跳盃。'],
    ['maps','選下一張地圖','用投票比較找出這場能補的成就。'],
    ['planner','打開 92 規劃器','核對已取得、可計入及可替換項目。']];
  return '<header class="hero"><div><h1>猛獸派對 PS5 全獎盃攻略</h1><p class="lead">從第一次上線到 PSN 28/28。先查看遊戲內的週任務倒數，再把地圖、等級和好友場一起累積。</p></div><div class="hero-mark" aria-hidden="true">'+emblem+'</div></header>'+
    '<section class="metrics" aria-label="個人進度">'+
    stat('PSN 實得',t.earned+' / 28','4 金、11 銀、13 銅',[t.earned,28])+
    stat('可計入的成就',t.acquiredEligible+' / 92','差 '+Math.max(0,goal-t.acquiredEligible)+' 項 · 已得待核 '+t.acquiredUnknown,[t.acquiredEligible,92])+
    '</section><section><h2>接著去哪裡</h2><div class="actions-grid">'+cards.map(([route,label,detail,id])=>
      '<a class="action-card" href="#'+route+(id?'/'+id:'')+'"><strong>'+label+' →</strong><span>'+h(detail)+'</span></a>').join('')+
    '</div></section><section class="panel">'+(profile.goalMode==='casual'?
      '<h2>享受遊戲</h2><p>目前 PSN 實得 '+t.earned+' 座，還有 '+(28-t.earned)+' 座留待之後。進度照常累積，今天可只挑想玩的模式。</p><div class="controls">'+
      link('trophies','查看尚未取得的獎盃')+link('sources','調整遊玩目標')+'</div>':
      '<h2>'+h(focus.title)+'</h2><p>'+h(focus.actions)+'</p><div class="controls">'+
      link('roadmap',next?'前往下一步':'回顧畢業核對',focus.id)+(savedStage?link('roadmap','繼續閱讀：'+savedStage.title,savedStage.id):'')+'</div>')+'</section>';
}

export function roadmap(state,view){
  return title('roadmap','至少跨三個連續週期，未必滿 21 天。先花 2–3 小時感受配對，並評估能否湊齊 7–8 名真人。固定隊友約 60–100 小時，單排約 100–150 小時以上，均為規劃估計。')+
    '<nav class="controls" aria-label="階段捷徑">'+data.stages.map(stage=>link('roadmap',stage.title,stage.id)).join('')+'</nav><div class="list">'+
    data.stages.map(stage=>'<details class="stage" id="'+stage.id+'" data-stage="'+stage.id+'"'+
      ((!state.steps[stage.id]||view.target===stage.id)&&!view.closedStages.has(stage.id)||view.openStages.has(stage.id)?' open':'')+
      '><summary>'+h(stage.title)+' · '+h(stage.time)+(state.steps[stage.id]?'<label class="inline step-complete"><input type="checkbox" data-check="steps" data-id="'+stage.id+'" checked aria-label="'+h(stage.title)+' 已完成">已完成</label>':'')+'</summary><div class="stage-body"><p>'+h(stage.actions)+'</p><p class="warning">'+h(stage.warnings)+'</p>'+
      '<div class="controls">'+link(stage.route,titles[stage.route])+button('記為續讀位置','bookmark',stage.id)+'</div>'+
      '<div class="sources">'+stage.trophyIds.map(id=>link('trophies',trophyById.get(id).nameZh,id)).join('')+
      stage.achievementIds.map(id=>sectionLink(achievements.get(id),achievements.get(id).nameZh)).join('')+'</div>'+
      refs(stage.sourceIds)+(state.steps[stage.id]?'':check('我已完成此階段','steps',stage.id,false))+'</div></details>').join('')+'</div>';
}

const trophyIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 1h8"/></svg>';
function checklistRow(item,view,{group,value,label,icon='',condition,metric,details}){
  const id=item.id, open=view.openDetails.get(id)??view.target===id;
  return '<tbody role="rowgroup" class="trophy-record" id="'+id+'"><tr role="row" class="trophy-row"><td role="cell" class="trophy-name">'+
    '<label class="check"><input type="checkbox" data-check="'+group+'" data-id="'+id+'" aria-label="'+
    h(label)+'"'+checked(value)+'>'+icon+'<span>'+name(item)+'</span></label></td>'+
    '<td role="cell" class="trophy-condition">'+h(condition)+'</td><td role="cell" class="trophy-metric">'+metric+'</td>'+
    '<td role="cell" class="trophy-mobile">'+h(condition)+'<div>'+metric+'</div></td>'+
    '<td role="cell" class="trophy-action"><button type="button" data-action="trophy-detail" data-id="'+id+'" aria-controls="detail-'+id+
    '" aria-expanded="'+open+'" aria-label="'+h(item.nameZh)+'・詳情">詳情</button></td></tr>'+
    '<tr role="row" class="trophy-detail" id="detail-'+id+'"'+(open?'':' hidden')+'><td role="cell" colspan="5">'+details+'</td></tr></tbody>';
}
function checklistTable(label,nameLabel,metricLabel,rows,variant=''){
  return '<div class="trophy-frame '+variant+'" tabindex="0" role="region" aria-label="'+h(label)+'">'+
    '<table role="table" class="trophy-table" aria-label="'+h(label)+'"><thead><tr><th scope="col">'+h(nameLabel)+'</th>'+
    '<th scope="col" class="trophy-condition">條件</th><th scope="col" class="trophy-metric">'+h(metricLabel)+'</th>'+
    '<th scope="col" class="trophy-mobile">條件與'+h(metricLabel)+'</th><th scope="col" class="trophy-action">詳情</th></tr></thead>'+
    rows.join('')+'</table></div>';
}
function trophyRow(state,item,view,counts){
  const row=progress(state,item.achievementId);
  const metric=item.achievementId==='a-platinum-animal'
    ? link('planner',counts.acquiredEligible+' / 92 項已核可計入')
    : link('planner',row.obtained?'遊戲內成就已取得':'核對遊戲內成就',item.achievementId);
  return checklistRow(item,view,{
    group:'trophies',value:state.trophies[item.id],label:item.nameZh+'・'+item.grade+'盃・實際跳盃',
    icon:'<span class="trophy-icon '+grade[item.grade]+'" title="'+item.grade+'盃">'+trophyIcon+'</span>',
    condition:item.requirementZh,metric,
    details:'<p class="instruction-text">'+h(item.methodZh)+'</p><p class="meta">估計 '+h(item.estimatedRange)+'</p>'+refs(item.sourceIds)
  });
}
export function trophies(state,view){
  const list=data.trophies.filter(item=>view.target?view.target===item.id:
    visible(state.trophies[item.id],view.status)&&found(item,view.query)&&(!view.category||item.category===view.category));
  const counts=totals(state), total=data.trophies.length;
  return title('trophies','共 28 座（4 金、11 銀、13 銅）。Platinum Animal 是金盃；各盃請在 PSN 實際解鎖後勾選。耗時均為估計，中文小標為本站參考譯名。')+
    '<div class="metrics trophy-summary">'+stat('PS5 已跳盃',counts.earned+' / '+total,Math.round(counts.earned/total*100)+'%',[counts.earned,total])+'</div>'+
    targetBanner('trophies',view.target)+
    '<div class="toolbar">'+search(view.query)+viewSelect('跳盃狀態','status',[['open','未跳盃'],['all','全部'],['done','已跳盃']],view.status)+
    viewSelect('分類','category',[['','全部'],...[...new Set(data.trophies.map(item=>item.category))].map(text=>[text,text])],view.category)+clear()+'</div>'+
    (list.length?checklistTable('PS5 獎盃','獎盃','追蹤進度',list.map(item=>trophyRow(state,item,view,counts))):empty(view));
}

function achievementEstimate(state,item,row){
  if(item.mapId&&item.target) return (row.counter??0)===item.target?'已登錄 5 勝，請核對解鎖':'剩餘約 '+format(mapMinutes(state,item))+'（含等到此圖）';
  return item.estimatedRange?'估計 '+item.estimatedRange:'';
}
function achievementCounter(item,row){
  return item.target?'<label class="inline">'+(item.mapId?'整場勝數':'計數')+' <input type="number" min="0" max="'+item.target+
    '" value="'+(row.counter??0)+'" data-counter="'+item.id+'"> / '+item.target+'</label>':'';
}
const eligibleLabel={yes:'PS5 已核可計入',no:'PS5 不計入',unknown:'PS5 計入待核'};
const planLabel=(state,item)=>item.excludedFromTarget?'總結 · 不列入 92':item.trophyId?'全獎盃必做':planned(state,item)?'已列計畫':'候補';
const eligibilityButton=item=>item.excludedFromTarget?'':button('設定計入與障礙','eligibility',item.id);
function achievementCard(state,item){
  const row=progress(state,item.id),elig=eligibility(state,item.id),estimate=achievementEstimate(state,item,row);
  return '<article class="record" id="'+item.id+'"><div class="item-head"><h3>'+check(name(item),'achievements',item.id,row.obtained)+
    '</h3><div class="chips">'+chip(planLabel(state,item))+
    (item.excludedFromTarget?'':chip(eligibleLabel[elig],elig==='yes'?'yes':''))+'</div></div>'+
    '<p>'+h(item.requirementZh)+'</p>'+(item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
    '<div class="chips">'+chip(item.modeConstraint)+chip(scope[item.scope])+(item.urgent?chip('留意時間窗口'):'')+(item.updateId!=='base'?chip('更新 '+item.updateId):'')+
    (row.blocked?chip('障礙：'+row.blocked):'')+'</div>'+
    (estimate?'<p class="meta">'+h(estimate)+'</p>':'')+
    '<div class="controls">'+achievementCounter(item,row)+eligibilityButton(item)+sectionLink(item,'開啟規劃器')+
    (item.trophyId?link('trophies','對應 PSN 獎盃',item.trophyId):'')+'</div>'+refs(item.sourceIds)+'</article>';
}

function plannerRow(state,item,view){
  const row=progress(state,item.id),elig=eligibility(state,item.id),estimate=achievementEstimate(state,item,row);
  const plan=planLabel(state,item);
  const condition=item.trophyId||item.mapId&&item.target?item.requirementZh:item.modeConstraint+' · '+scope[item.scope];
  const showPlan=!item.excludedFromTarget&&!item.trophyId&&!row.obtained&&elig!=='no';
  const evidence=item.excludedFromTarget?'':eligibleLabel[elig]+
    (row.verifiedAt?' · '+row.version+' · '+dateText(row.verifiedAt):'')+
    (row.eligible&&row.eligible!=='unknown'&&elig==='unknown'?' · 版本已變更，須重新核對':'');
  return checklistRow(item,view,{
    group:'achievements',value:row.obtained,label:item.nameZh+'・遊戲內已取得',condition,
    metric:chip(plan)+(row.blocked?chip('有障礙'):''),
    details:'<p class="instruction-text">'+h(item.requirementZh)+'</p>'+
      (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
      (estimate?'<p class="meta">'+h(estimate)+'</p>':'')+
      (evidence?'<p class="meta">'+h(evidence)+'</p>':'')+
      (row.blocked?'<p class="meta">障礙 '+h(row.blocked)+'</p>':'')+
      '<div class="controls">'+achievementCounter(item,row)+
      (showPlan?button(planned(state,item)?'移回候補':'列入計畫','plan',item.id):'')+eligibilityButton(item)+
      (item.mapId?link('maps','查看地圖',item.mapId):'')+
      (item.trophyId?link('trophies','對應 PSN 獎盃',item.trophyId):'')+'</div>'+refs(item.sourceIds)
  });
}
function planTotals(state,plan){
  const t=totals(state,plan);
  return '<div class="metrics">'+stat('已得且可計入',t.acquiredEligible+' / 92','差 '+Math.max(0,goal-t.acquiredEligible)+' 項')+
    stat('已得待核',t.acquiredUnknown,'已得但不計入 '+t.excluded)+stat('確定預計',t.projected+' / 92','尚缺 '+Math.max(0,goal-t.projected)+' 項確定')+
    stat('預計待核',t.projectedUnknown,'含待核合計 '+(t.projected+t.projectedUnknown))+
    stat('剩餘候補',t.reserves,'可考慮替換的未取得項目')+stat('PSN 必做尚缺',t.hardRemaining,'已標障礙 '+t.blocked)+'</div>'+
    (t.projected+t.projectedUnknown<goal?'<p class="warning">方案即使加上待核項目仍少 '+(goal-t.projected-t.projectedUnknown)+' 項。請加入候補或預覽新推薦。</p>':'')+
    (t.acquiredEligible>=goal?'<p class="warning">已核的成就達到 92 項。請回遊戲與 PSN 檢查 Platinum Animal 金盃。</p>':'');
}
export function planner(state,view){
  const subset = data.achievements.filter(item=>{
    const row=progress(state,item.id);
    return visible(row.obtained,view.status)&&found(item,view.query)&&
      (!view.category||view.category===item.category)&&(!view.planFilter||({
        hard:Boolean(item.trophyId), planned:planned(state,item), reserve:!planned(state,item)&&!row.obtained,
        unknown:eligibility(state,item.id)==='unknown', blocked:Boolean(row.blocked)
      })[view.planFilter]&&!item.excludedFromTarget);
  });
  const counts=totals(state),totalObtained=counts.obtained+Number(Boolean(progress(state,'a-platinum-animal').obtained));
  return title('planner','對照遊戲清單，看到成就已解鎖就勾選。本站收錄 116 項，含不列入 92 的總結成就。')+
    '<details class="overview" id="planner-overview"'+(view.overviewOpen?' open':'')+'><summary>已取得 '+totalObtained+' / '+data.achievements.length+
    ' · 已核可計入 '+counts.acquiredEligible+' / 92</summary>'+planTotals(state)+
    '<p class="meta">勾選記錄遊戲內取得狀態。計入核對是選用功能，用來分開統計 PS5 已核與待核項目。標註障礙可讓推薦略過暫時做不了的候補。</p>'+
    '<div class="controls">'+button('批次核對 PS5 計入','batch')+link('sources','調整推薦參數')+'</div></details>'+
    (settings(state).gameTotal!==null&&![115,116].includes(settings(state).gameTotal)?'<p class="warning">你填寫的遊戲清單總量和候選庫不同。請依該版本逐項核對。</p>':'')+
    '<div class="controls">'+button('預覽動態推薦','recommend','','primary')+'</div>'+
    '<div class="toolbar">'+search(view.query)+statusSelect(view.status)+
    viewSelect('分類','category',[['','全部'],...[...new Set(data.achievements.map(item=>item.category))].map(text=>[text,text])],view.category)+
    viewSelect('計畫與查漏','planFilter',[['','全部'],['hard','必做 27 項'],['planned','已列計畫'],['reserve','候補'],['unknown','計入待核'],['blocked','有障礙']],view.planFilter)+clear()+'</div>'+
    (subset.length?checklistTable('遊戲內成就清單','成就','計畫',subset.map(item=>plannerRow(state,item,view)),'planner-frame'):empty(view));
}

export function recommendationPreview(state,plan){
  const additions=candidates.filter(item=>!item.trophyId&&plan.has(item.id)&&!progress(state,item.id).obtained&&!planned(state,item));
  const removals=candidates.filter(item=>!item.trophyId&&!plan.has(item.id)&&!progress(state,item.id).obtained&&planned(state,item));
  const display=items=>items.map(item=>item.nameZh).join('、')||'無';
  return '<p>以剩勝、遇圖比例、估時、同伴與計入核對排序。套用會更新候補計畫，取得紀錄原樣保留。可在清單手動替換。</p>'+planTotals(state,plan)+
    '<p><strong>加入 '+additions.length+' 項</strong> '+h(display(additions))+'</p><p><strong>移出 '+removals.length+' 項</strong> '+h(display(removals))+'</p>'+
    button('套用推薦','apply-plan','','primary');
}

function availableMapItems(state,map){
  return map.achievementIds.map(id=>achievements.get(id)).filter(item=>!progress(state,item.id).obtained);
}
export function mapView(state,view){
  const active=mapById.get(view.target);
  const items=data.maps.filter(map=>match(view.query,map.nameEn,map.nameZh,map.id)&&(!view.category||map.mode===view.category));
  const choices=[['','未選地圖'],...data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn])];
  const vote='<section class="panel"><h2>投票比較</h2><p>選入畫面顯示的最多三張圖。依剩餘可做的特殊項、當場能推進的五勝及時間窗排列。</p>'+
    '<div class="form-grid">'+view.vote.map((value,i)=>viewSelect('選項 '+(i+1),'vote'+i,choices,value)).join('')+'</div>'+voteResults(state,view)+'</section>';
  if(!active) return title('maps','19 張 Classic 參考地圖。五勝以整場為單位。現版地圖池與分組請以遊戲畫面為準，譯名為本站參考。')+
    '<div class="toolbar">'+search(view.query,'搜尋地圖')+viewSelect('模式','category',[['','全部'],['生存賽','生存賽'],['得分賽','得分賽']],view.category)+clear()+'</div>'+vote+
    (items.length?grouped(items,map=>map.mode,map=>{
      const open=availableMapItems(state,map);
      const win=progress(state,map.achievementIds[0]).counter||0;
      return '<article class="record"><h3>'+link('maps',map.nameZh,map.id)+'<small lang="en">'+h(map.nameEn)+'</small></h3><p class="meta">Classic '+win+' / 5 勝 · '+open.filter(item=>!item.target).length+' 個特殊條件待取得</p></article>';
    }):empty(view));
  const all = active.achievementIds.map(id=>achievements.get(id));
  const list=all.filter(item=>visible(progress(state,item.id).obtained,view.status)&&found(item,view.query)).sort((a,b)=>Number(b.urgent)-Number(a.urgent));
  return title('maps','先看回合或開場時間窗，賽後再核對成就結果。五勝為快速對戰 Classic 的整場勝利。')+
    '<div class="toolbar">'+link('maps','← 所有地圖')+viewSelect('快速切圖','map',choices,active.id)+'</div>'+
    '<section class="panel"><h2>'+name(active)+'</h2><p>'+h(active.mode)+' · Classic 整場勝數 '+(progress(state,active.achievementIds[0]).counter||0)+' / 5</p>'+
    '<div class="controls">'+button('設定此圖遇到率與勝率','map-rates',active.id)+link('trophies','快速對戰十勝','t-10-quick-match-wins')+
    link('trophies','五連勝','t-hot-shot')+(active.mode==='生存賽'?link('trophies','生存賽三回合','t-piece-of-cake')+' '+link('trophies','生存賽九回合','t-match-point'):'')+'</div>'+
    (active.id==='gator-valley'?'<p class="warning">不落水與在水中取勝分開嘗試。</p>':'')+'</section>'+
    '<div class="toolbar">'+search(view.query,'搜尋本圖成就')+statusSelect(view.status)+clear()+'</div>'+
    (list.length?'<div class="list">'+list.map(item=>achievementCard(state,item)).join('')+'</div>':empty(view))+vote;
}
function voteResults(state,view){
  const chosen=[...new Set(view.vote.filter(id=>mapById.has(id)))];
  const eligible=chosen.map(id=>{
    const map=mapById.get(id),open=availableMapItems(state,map);
    const special=open.filter(item=>!item.target&&!progress(state,item.id).blocked);
    const win=open.find(item=>item.target&&(progress(state,item.id).counter||0)<5);
    const urgent=special.filter(item=>item.urgent).length;
    return {map,special,win,urgent,score:special.length*2+Boolean(win)+urgent/10};
  }).sort((a,b)=>b.score-a.score);
  return eligible.length?'<ol>'+eligible.map(({map,special,win,urgent})=>'<li>'+link('maps',map.nameZh,map.id)+' · 特殊 '+special.length+' 項'+(urgent?'（'+urgent+' 項含時間窗）':'')+(win?' · 可推進五勝':'')+'</li>').join('')+'</ol>':'';
}

export function missions(state,view){
  const categories=['實驗室','黑帆','荒島求生','卡丁車','太空危機','工廠危機'];
  const list=candidates.filter(item=>categories.includes(item.category)&&visible(progress(state,item.id).obtained,view.status)&&found(item,view.query));
  return title('missions','實驗室第一輪通關、找畫像與石碑，第二輪再挑戰三星。黑帆和荒島先熟悉流程，以現版結算星級為準。危機模式先讀角色目標，房型與計入方式待核。')+
    '<p class="warning">黑帆雙人 Beast 通關後，請分別核對 Beast 與 Hard 或 Beast 兩個成就。卡丁車漂移以成功加速計次。</p>'+
    '<div class="toolbar">'+search(view.query)+statusSelect(view.status)+clear()+'</div>'+
    (list.length?grouped(list,item=>item.category,item=>achievementCard(state,item)):empty(view));
}
export function sources(state){
  const p=settings(state);
  return title('sources','資料版本 '+data.dataVersion+'。PS5 獎盃清單已交叉核對，遊戲內成就及計數仍需要按實際版本核對。')+
    '<section class="panel"><h2>版本與規劃參數</h2><form data-form="profile"><div class="form-grid">'+
    textField('PS5 遊戲版本','version',p.version,80)+num('遊戲內 Platinum Animal 計數','gameCount',p.gameCount,0,10000)+
    num('遊戲內清單總量','gameTotal',p.gameTotal,0,10000)+num('含排隊的單場分鐘','minutes',p.minutes,1,120,true)+
    num('整體勝率（%）','winRate',p.winRate,1,100,true)+num('已約到的同伴（不含自己）','teammates',p.teammates,0,7,true)+
    selectField('遊玩目標','goalMode',[['all','PS5 全獎盃'],['casual','享受遊戲']],p.goalMode)+
    '</div><div class="controls"><button class="primary">儲存設定</button></div></form>'+
    '<p class="meta">初始均以 10 分鐘、50% 勝率及 19 圖均勻遭遇作情境估計。可在地圖覆寫實測比率。各估時有重疊。</p></section>'+
    '<section class="panel"><h2>待查範圍</h2><ul><li>PS5 遊戲內清單、追加可計入的範圍與跳盃同步。Xbox 有含追加的 92 項案例，PlayStation 危機模式預告只證明模式存在。</li>'+
    '<li>自訂地圖及變體、房間設定與 AI 計數、觀戰擊暈跨場計數、拍照杯房型及人數。舊 Xbox 紀錄的 9 生存＋9 得分＋2 街機只能當找圖線索。</li>'+
    '<li>現版週重置時間、週任務總數、三星精確門檻與 XP 曲線。以遊戲內倒數及結算為準。</li>'+
    '<li>遊戲內官方繁中獎盃、地圖與成就名稱尚未逐項核實。本站以參考中文加原文顯示。</li></ul></section>'+
    '<section><h2>資料與外部攻略</h2><div class="list">'+data.sources.map(source=>'<article class="record"><h3>'+external(source,source.id+' · '+source.kind)+'</h3><p>'+h(source.note)+'</p></article>').join('')+'</div></section>';
}
