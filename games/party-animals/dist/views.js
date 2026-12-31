import data from './catalog.js';
import {achievementGroups,achievements,candidates,goal,progress,settings,totals} from './model.js';

export const titles={home:'首頁',roadmap:'時程 Roadmap',trophies:'獎盃列表',planner:'遊戲成就清單',maps:'地圖與賽前速查',missions:'任務與技巧',sources:'來源與設定'};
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
export const stat = (label,value,note='',bar) => '<div class="stat"><span>'+h(label)+'</span><strong>'+h(value)+'</strong>'+(note?'<small>'+h(note)+'</small>':'')+(bar?'<progress aria-label="'+h(label)+'" value="'+bar[0]+'" max="'+bar[1]+'"></progress>':'')+'</div>';
const scope = {round:'單回合',match:'單場或條件窗口',cumulative:'累計',week:'週期',mission:'任務'};
const grade = {'金':'gold','銀':'silver','銅':'bronze'};
const trophyById = new Map(data.trophies.map(item=>[item.id,item]));
const mapById = new Map(data.maps.map(map=>[map.id,map]));
const match = (query,...values) => {
  const simplify = value=>String(value??'').normalize('NFKD').toLocaleLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{Letter}\p{Number}]/gu,'');
  const haystack = values.map(simplify).join(' ');
  return query.trim().split(/\s+/u).every(token=>haystack.includes(simplify(token)));
};
const found = (item,query) => match(query,item.id,item.nameEn,item.nameZh,item.category,item.requirementZh,mapById.get(item.mapId)?.nameZh,mapById.get(item.mapId)?.nameEn);
const visible = (value,status) => status==='all'||(status==='done'?Boolean(value):!value);
const options = (items,current) => items.map(([value,text])=>'<option value="'+h(value)+'"'+selected(value,current)+'>'+h(text)+'</option>').join('');
export const selectField = (label,field,items,current) => '<label>'+h(label)+'<select name="'+field+'">'+options(items,current)+'</select></label>';
const viewSelect = (label,field,items,current,id='') => '<label>'+h(label)+'<select'+(id?' id="'+h(id)+'"':'')+
  ' data-view="'+field+'">'+options(items,current)+'</select></label>';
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
  const next=data.stages.find(stage=>!state.steps[stage.id]);
  const focus=next||data.stages.at(-1);
  const emblem=document.querySelector('.brand svg')?.outerHTML||'';
  const cards=[['roadmap','現在要玩什麼','先看 '+focus.title+'。',focus.id],
    ['trophies','獎盃列表','查閱取得條件並核對實際跳盃。'],
    ['maps','地圖與賽前速查','按地圖查看條件，遊戲內解鎖後直接勾選。'],
    ['planner',titles.planner,'按全獎盃必做、優先推薦及較難項目查看與勾選。']];
  return '<header class="hero"><div><h1>猛獸派對 PS5 全獎盃攻略</h1><p class="lead">從第一次上線到 PSN 28/28。先查看遊戲內的週任務倒數，再把地圖、等級和好友場一起累積。</p></div><div class="hero-mark" aria-hidden="true">'+emblem+'</div></header>'+
    '<section class="metrics" aria-label="個人進度">'+
    stat('PSN 實得',t.earned+' / 28','4 金、11 銀、13 銅',[t.earned,28])+
    stat('已勾的成就',t.obtained+' / '+candidates.length,'總結成就另列')+
    '</section><section><h2>接著去哪裡</h2><div class="actions-grid">'+cards.map(([route,label,detail,id])=>
      '<a class="action-card" href="#'+route+(id?'/'+id:'')+'"><strong>'+label+' →</strong><span>'+h(detail)+'</span></a>').join('')+
    '</div></section><section class="panel">'+(profile.goalMode==='casual'?
      '<h2>享受遊戲</h2><p>目前 PSN 實得 '+t.earned+' 座，還有 '+(28-t.earned)+' 座留待之後。進度照常累積，今天可只挑想玩的模式。</p><div class="controls">'+
      link('trophies','查看尚未取得的獎盃')+link('sources','調整遊玩目標')+'</div>':
      '<h2>'+h(focus.title)+'</h2><p>'+h(focus.actions)+'</p><div class="controls">'+
      link('roadmap',next?'前往下一步':'回顧畢業核對',focus.id)+'</div>')+'</section>';
}

const detailButton = (item,open) => '<button type="button" data-action="trophy-detail" data-id="'+item.id+
  '" aria-controls="detail-'+item.id+'" aria-expanded="'+open+'" aria-label="'+h(item.nameZh)+'・詳情">詳情</button>';
const stageHasGoals = (stage,state) => stage.trophyIds.some(id=>!state.trophies[id])||
  stage.achievementIds.some(id=>!progress(state,id).obtained);
function stageGoals(label,items,group,state,view){
  if(!items.length)return '';
  const trophy=group==='trophies';
  const obtained=item=>trophy?state.trophies[item.id]:progress(state,item.id).obtained;
  const done=items.filter(obtained).length;
  return '<section class="stage-goals"><h3>'+label+' <span class="meta">'+done+' / '+items.length+'</span></h3>'+
    '<div class="trophy-frame stage-goals-frame"><table role="table" class="trophy-table" aria-label="'+label+'">'+
    '<thead><tr><th scope="col">'+label+'</th><th scope="col">取得條件</th>'+
    '<th scope="col" class="trophy-action">攻略</th></tr></thead><tbody role="rowgroup">'+
    items.map(item=>{
      const completed=obtained(item);
      const open=view.openDetails.get(item.id)??false;
      const detail=trophy?link('trophies','查看獎盃列表',item.id):sectionLink(item,'查看遊戲成就清單');
      return '<tr role="row" class="trophy-row"><td role="cell" class="trophy-name">'+check(name(item),group,item.id,completed)+
        '</td><td role="cell" class="trophy-condition">'+(completed?'':h(item.requirementZh))+
        '</td><td role="cell" class="trophy-action">'+detailButton(item,open)+'</td></tr>'+
        '<tr role="row" class="trophy-detail" id="detail-'+item.id+'"'+(open?'':' hidden')+'><td role="cell" colspan="3">'+
        (completed?'<p>'+h(item.requirementZh)+'</p>':'')+
        (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
        '<div class="controls">'+detail+'</div>'+refs(item.sourceIds)+'</td></tr>';
    }).join('')+'</tbody></table></div></section>';
}
export function roadmap(state,view){
  return title('roadmap','至少跨三個連續週期，未必滿 21 天。可先花 2–3 小時體驗配對，並評估能否湊到 7–8 名真人。估計固定隊友約 60–100 小時，單排約 100–150 小時以上。階段完成勾在標題左側，PSN 實際跳盃後再勾該座獎盃。')+
    '<div class="list">'+
    data.stages.map(stage=>{
      const done=Boolean(state.steps[stage.id]);
      const current=view.roadStage===stage.id;
      const open=view.openStages.get(stage.id)??(current&&!done);
      const showWarning=open||current||(done&&stageHasGoals(stage,state));
      const body='stage-body-'+stage.id;
      return '<article class="stage'+(current?' stage-current':'')+'" id="'+stage.id+'"><header class="stage-header">'+
        '<label class="stage-check" title="階段完成"><input type="checkbox" data-check="steps" data-id="'+stage.id+'"'+
        checked(done)+' aria-label="'+h(stage.title)+'・階段完成"></label>'+
        '<h2><button type="button" class="stage-toggle" data-action="stage-detail" data-id="'+stage.id+'" aria-controls="'+body+
        '" aria-expanded="'+open+'"><span>'+h(stage.title)+'<small>'+h(stage.time)+'</small></span>'+
        '<span class="meta">'+(open?'收合攻略':'展開攻略')+'</span></button></h2></header>'+
        '<p class="warning stage-warning"'+(showWarning?'':' hidden')+'>'+h(stage.warnings)+'</p>'+
        '<div class="stage-body" id="'+body+'"'+(open?'':' hidden')+'><p>'+h(stage.actions)+'</p>'+
        '<div class="controls">'+link(stage.route,titles[stage.route])+'</div>'+refs(stage.sourceIds)+'</div>'+
        stageGoals('PSN 獎盃',stage.trophyIds.map(id=>trophyById.get(id)),'trophies',state,view)+
        stageGoals('遊戲成就',stage.achievementIds.map(id=>achievements.get(id)),'achievements',state,view)+
        (stage.id==='R09'?'<p class="stage-finish">'+link('trophies','PSN 已跳 '+totals(state).earned+' / '+data.trophies.length+'，查看獎盃列表')+'</p>':'')+
        '</article>';
    }).join('')+'</div>';
}

const trophyIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 1h8"/></svg>';
function checklistRow(item,view,{group,value,label,icon='',condition,metric,details}){
  const id=item.id, open=view.openDetails.get(id)??view.target===id;
  return '<tbody role="rowgroup" class="trophy-record" id="'+id+'"><tr role="row" class="trophy-row"><td role="cell" class="trophy-name">'+
    '<label class="check"><input type="checkbox" data-check="'+group+'" data-id="'+id+'" aria-label="'+
    h(label)+'"'+checked(value)+'>'+icon+'<span>'+name(item)+'</span></label></td>'+
    '<td role="cell" class="trophy-condition">'+h(condition)+'</td><td role="cell" class="trophy-metric">'+metric+'</td>'+
    '<td role="cell" class="trophy-action">'+detailButton(item,open)+'</td></tr>'+
    '<tr role="row" class="trophy-detail" id="detail-'+id+'"'+(open?'':' hidden')+'><td role="cell" colspan="4">'+details+'</td></tr></tbody>';
}
function checklistTable(label,nameLabel,metricLabel,rows,variant=''){
  return '<div class="trophy-frame '+variant+'" tabindex="0" role="region" aria-label="'+h(label)+'">'+
    '<table role="table" class="trophy-table" aria-label="'+h(label)+'"><thead><tr><th scope="col">'+h(nameLabel)+'</th>'+
    '<th scope="col" class="trophy-condition">條件</th><th scope="col" class="trophy-metric">'+h(metricLabel)+'</th>'+
    '<th scope="col" class="trophy-action">詳情</th></tr></thead>'+
    rows.join('')+'</table></div>';
}
function trophyRow(state,item,view,counts){
  const row=progress(state,item.achievementId);
  const metric=item.achievementId==='a-platinum-animal'
    ? link('planner','已記錄 '+counts.obtained+' 項候選成就')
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

function achievementEstimate(item){
  return item.estimatedRange?'估計 '+item.estimatedRange:'';
}
function achievementCard(state,item){
  const row=progress(state,item.id),estimate=achievementEstimate(item);
  return '<article class="record" id="'+item.id+'"><h3>'+check(name(item),'achievements',item.id,row.obtained)+'</h3>'+
    '<p>'+h(item.requirementZh)+'</p>'+(item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
    '<div class="chips">'+chip(item.modeConstraint)+chip(scope[item.scope])+(item.urgent?chip('留意時間窗口'):'')+(item.updateId!=='base'?chip('更新 '+item.updateId):'')+'</div>'+
    (estimate?'<p class="meta">'+h(estimate)+'</p>':'')+
    '<div class="controls">'+sectionLink(item,'查看'+titles.planner)+
    (item.trophyId?link('trophies','對應 PSN 獎盃',item.trophyId):'')+'</div>'+refs(item.sourceIds)+'</article>';
}

function plannerRow(state,item,view){
  const row=progress(state,item.id),estimate=achievementEstimate(item);
  const condition=item.trophyId||item.mapId?item.requirementZh:item.modeConstraint+' · '+scope[item.scope];
  return checklistRow(item,view,{
    group:'achievements',value:row.obtained,label:item.nameZh+'・遊戲內已取得',condition,
    metric:h(item.excludedFromTarget?'總結 · 不列入 92':mapById.get(item.mapId)?.nameZh||item.category),
    details:'<p class="instruction-text">'+h(item.requirementZh)+'</p>'+
      (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
      (estimate?'<p class="meta">'+h(estimate)+'</p>':'')+
      '<div class="controls">'+(item.mapId?link('maps','查看地圖',item.mapId):'')+
      (item.trophyId?link('trophies','對應 PSN 獎盃',item.trophyId):'')+'</div>'+refs(item.sourceIds)
  });
}
export function planner(state,view){
  const rows=achievementGroups.flatMap(group=>{
    const shown=group.items.filter(item=>found(item,view.query));
    if(!shown.length)return [];
    const count=group.items.filter(item=>progress(state,item.id).obtained).length;
    const header='<tbody class="checklist-group planner-group"><tr><th colspan="4">'+h(group.title)+
      ' <span class="meta">'+count+' / '+group.items.length+'</span></th></tr></tbody>';
    return [header,...shown.map(item=>plannerRow(state,item,view))];
  });
  const summary=achievements.get('a-platinum-animal');
  if(found(summary,view.query))rows.push(plannerRow(state,summary,view));
  const count=totals(state).obtained;
  const clearSearch=button('清除搜尋','clear');
  return title('planner','共收錄 '+data.achievements.length+' 項遊戲成就，解鎖後可直接勾選。Platinum Animal 需要 '+goal+' 項，達成進度以遊戲內顯示為準。')+
    '<p class="meta" id="planner-count">已勾 '+count+' / '+candidates.length+' 項候選成就 · 總結成就另列於清單末尾</p>'+
    '<div class="toolbar">'+search(view.query)+clearSearch+'</div>'+
    (rows.length?checklistTable(titles.planner,'成就','類別',rows,'planner-frame'):
      '<div class="panel"><p>沒有符合搜尋的成就。</p>'+clearSearch+'</div>');
}

export function mapView(state,view){
  const choices=[['','所有地圖'],...data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn])];
  const rows=data.maps.flatMap(map=>{
    const items=map.achievementIds.map(id=>achievements.get(id));
    const shown=match(view.query,map.nameEn,map.nameZh,map.id)?items:items.filter(item=>found(item,view.query));
    if(!shown.length)return [];
    const count=items.filter(item=>progress(state,item.id).obtained).length;
    const heading='<tbody class="checklist-group map-group" id="map-'+map.id+'"><tr><th scope="rowgroup" tabindex="-1" colspan="4">'+
      h(map.nameZh)+' <span class="meta" lang="en">'+h(map.nameEn)+'</span> <span class="meta">'+
      h(map.mode)+' · '+count+' / '+items.length+'</span></th></tr></tbody>';
    return [heading,...shown.map(item=>checklistRow(item,view,{
      group:'achievements',value:progress(state,item.id).obtained,label:item.nameZh+'・遊戲內已取得',
      condition:item.requirementZh,metric:h(item.modeConstraint+' · '+scope[item.scope]),
      details:(item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
        '<div class="controls">'+sectionLink(item,'查看'+titles.planner)+'</div>'+refs(item.sourceIds)
    }))];
  });
  const clearSearch=button('清除搜尋','clear');
  return title('maps','19 張地圖、66 項成就。五勝按快速對戰 Classic 的整場勝利計算，遊戲內解鎖後再勾選。')+
    '<div class="toolbar">'+search(view.query,'搜尋地圖或成就')+viewSelect('跳到地圖','map',choices,view.target,'section-select')+clearSearch+'</div>'+
    (rows.length?checklistTable('地圖成就清單','成就','模式與範圍',rows,'map-frame'):
      '<div class="panel"><p>沒有符合搜尋的地圖或成就。</p>'+clearSearch+'</div>');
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
    '<section class="panel"><h2>遊玩目標</h2><form data-form="profile"><div class="form-grid">'+
    selectField('遊玩目標','goalMode',[['all','PS5 全獎盃'],['casual','享受遊戲']],p.goalMode)+
    '</div><div class="controls"><button class="primary">儲存設定</button></div></form></section>'+
    '<section class="panel"><h2>待查範圍</h2><ul><li>PS5 遊戲內清單、追加可計入的範圍與跳盃同步。Xbox 有含追加的 92 項案例，PlayStation 危機模式預告只證明模式存在。</li>'+
    '<li>自訂地圖及變體、房間設定與 AI 計數、觀戰擊暈跨場計數、拍照杯房型及人數。舊 Xbox 紀錄的 9 生存＋9 得分＋2 街機只能當找圖線索。</li>'+
    '<li>現版週重置時間、週任務總數、三星精確門檻與 XP 曲線。以遊戲內倒數及結算為準。</li>'+
    '<li>遊戲內官方繁中獎盃、地圖與成就名稱尚未逐項核實。本站以參考中文加原文顯示。</li></ul></section>'+
    '<section><h2>資料與外部攻略</h2><div class="list">'+data.sources.map(source=>'<article class="record"><h3>'+external(source,source.id+' · '+source.kind)+'</h3><p>'+h(source.note)+'</p></article>').join('')+'</div></section>';
}
