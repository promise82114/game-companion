import {byId,byStage,scopeNames} from './data.js';
import {applyDifferences,config,dataVersion,differences,edit,envelope,fresh,gameId,
  incomingProgress,read,revert} from './model.js';
import {collectionAddress,esc,navLinks,page} from './view.js';
import {replayUnitFor} from './replays.js';

const {createStore}=await import('../../shared/roadmap-store.js');
const $=id=>document.getElementById(id);
const media=matchMedia('(max-width:720px)');
const views=new Set(['home','roadmap','dlc','trophies','collections','officers','ultimate','tips','recovery','data']);
const listViews=new Set(['trophies','collections','ultimate','recovery']);
const filterFields={'state':'state','category':'category','scope':'scope','optional':'optional',
  'collection-kind':'collectionKind','track':'track','region':'region','route-filter':'route','chapter-filter':'chapter'};
let progress=fresh(), ready=false, blocked=false, pending=false, refreshNeeded=false, undo=null, retry=null, review=null;
let route=readRoute(), filters=defaultFilters(route);
const store=createStore(config,{clone:value=>structuredClone(value)},()=> {
  if (pending||!ready) refreshNeeded=true;
  else refresh().catch(error=>feedback(error.message,true));
});

function readRoute() {
  const [raw='home',unit='',target='',detail='']=location.hash.replace(/^#\/?/,'').split('/');
  const view=views.has(raw)?raw:'home';
  const slug=value=>/^[a-z0-9-]+$/.test(value)?value:'';
  if (view==='trophies') {
    if (unit==='base'&&target==='missing-platinum') return {view,unit:'base',trophyCheck:'trophy-base-01',target:''};
    const trophy=byId.get(target);
    if (trophy?.kind==='trophy') return {view,unit:trophy.scope,target:trophy.id};
    return {view,unit:unit==='visions'?'visions':'base',target:''};
  }
  if (view==='roadmap'&&unit==='fates') {
    return {view,unit:['wei','wu','shu'].includes(target)?'fate-'+target:'postgame',target:''};
  }
  const replay=view==='roadmap'&&replayUnitFor(target);
  if (replay) return {view,unit:replay,target};
  const chapterOverview=(view==='roadmap'||view==='dlc')&&['segment-coins','segment-bonds'].includes(target);
  return view==='collections'?{view,...collectionAddress(slug(unit),slug(target),slug(detail))}:
    {view,unit:slug(unit),target:chapterOverview?'chapter-collections':slug(target)};
}
function defaultFilters(address) {
  return {
    search:'', state:listViews.has(address.view)?'pending':'all', category:'all',
    scope:address.view!=='collections'&&Object.hasOwn(scopeNames,address.unit)?address.unit:'all',optional:'default',track:'done',
    region:'all',route:'all',chapter:'all',roadPending:false,roadFolds:new Map()
  };
}
function feedback(message,error=false) {
  $('feedback').textContent=message;
  $('feedback').classList.toggle('error',error);
}
function navigation() {
  $('stage-nav').innerHTML=navLinks('base');
  $('dlc-nav').innerHTML=navLinks('visions');
  for (const node of $('navigation').querySelectorAll('a')) {
    const [view='',unit]=node.hash.slice(2).split('/');
    const current=(view||'home')===route.view;
    const lead=node.parentElement.id==='navigation';
    const exact=unit&&unit===route.unit;
    if (current&&(!lead&&exact||lead&&!unit)) node.setAttribute('aria-current','page');
    else if (current&&lead) node.setAttribute('aria-current','location');
    else node.removeAttribute('aria-current');
  }
}
function focusKey(element) {
  if (element?.dataset?.group) return '[data-group="'+element.dataset.group+'"][data-id="'+CSS.escape(element.dataset.id)+'"]';
  if (element?.dataset?.counter) return '[data-counter="'+element.dataset.counter+'"]';
  if (element?.id) return '#'+CSS.escape(element.id);
  if (element?.tagName==='SUMMARY') {
    const phase=element.parentElement.dataset.roadPhase;
    if (phase) return '[data-road-phase="'+CSS.escape(phase)+'"] > summary';
    const fold=element.parentElement.dataset.viewFold;
    if (fold) return '[data-view-fold="'+CSS.escape(fold)+'"] > summary';
    const article=element.parentElement.parentElement;
    if (article.matches('article[id]')) return '#'+CSS.escape(article.id)+' > details > summary';
    if (article.dataset.inline) return '[data-inline="'+CSS.escape(article.dataset.inline)+'"] > details > summary';
  }
  return '';
}
function render(preserve=false) {
  const main=$('main');
  const active=document.activeElement;
  const keepsFocus=preserve&&main.contains(active);
  const selector=keepsFocus?focusKey(active):'';
  const selection=active?.type==='search'?[active.selectionStart,active.selectionEnd]:null;
  const oldRows=[...main.querySelectorAll('article, .collection-item')];
  const rowIndex=oldRows.findIndex(row=>row.contains(active));
  const activePhase=keepsFocus&&active.closest('[data-road-phase]');
  const activeOverview=keepsFocus&&active.closest('.chapter-overview');
  const roadList=activePhase||activeOverview;
  const roadIndex=roadList?[...roadList.querySelectorAll('input[data-group]')].indexOf(active):-1;
  const frame=main.querySelector('.long-list');
  const frameTop=frame?.scrollTop;
  const windowTop=scrollY;
  const open=[...main.querySelectorAll('article[id] > details[open]:not([data-view-fold])')].map(x=>x.parentElement.id);
  const openFolds=[...main.querySelectorAll('details[data-view-fold][open]:not([data-search-open])')].map(el=>el.dataset.viewFold);
  const openItems=[...main.querySelectorAll('.chapter-section .road-row-detail[open]')]
    .map(el=>[el.closest('.chapter-section').id,el.closest('[data-road-phase]')?.dataset.roadPhase,el.parentElement.dataset.inline]);
  const calculator=preserve?Object.fromEntries([...main.querySelectorAll('.estimate')].map(el=>[el.id,el.value])):{};
  const collectionDetails=preserve?[...main.querySelectorAll('[data-collection-detail]')]
    .map(button=>[button.id,button.getAttribute('aria-expanded')==='true']):[];
  main.innerHTML=page(progress,route,filters);
  for (const phase of main.querySelectorAll('[data-road-phase]')) {
    const manual=filters.roadFolds.get(phase.dataset.roadPhase);
    if (manual&&manual.complete!==(phase.dataset.phaseComplete==='true')) filters.roadFolds.delete(phase.dataset.roadPhase);
  }
  if (blocked) for(const node of main.querySelectorAll('[data-group], [data-counter], [data-bump], #mode')) node.disabled=true;
  navigation();
  if (!preserve) return;
  for (const id of open) {
    const detail=$(id)?.querySelector(':scope > details:not([data-view-fold])');
    if (detail) detail.open=true;
  }
  for(const id of openFolds) {
    const fold=main.querySelector('[data-view-fold="'+CSS.escape(id)+'"]');
    if (fold) fold.open=true;
  }
  for (const [id,phase,item] of openItems) {
    const section=$(id);
    const scope=phase?section?.querySelector('[data-road-phase="'+CSS.escape(phase)+'"]'):section;
    const detail=scope?.querySelector('[data-inline="'+CSS.escape(item)+'"] > details');
    if (detail) detail.open=true;
  }
  for (const [id,value] of Object.entries(calculator)) if ($(id)) $(id).value=value;
  for (const [id,expanded] of collectionDetails) if ($(id)) setCollectionDetail($(id),expanded);
  estimate();
  const newFrame=main.querySelector('.long-list');
  if (newFrame&&frameTop!==undefined) newFrame.scrollTop=frameTop;
  scrollTo(0,windowTop);
  if (keepsFocus) {
    const rows=[...main.querySelectorAll('article, .collection-item')];
    const following=rows[Math.min(rowIndex,rows.length-1)];
    const phase=activePhase&&main.querySelector('[data-road-phase="'+CSS.escape(activePhase.dataset.roadPhase)+'"]');
    const overview=activeOverview&&$('entry-chapter-collections');
    const newRoadList=phase||overview;
    const focusScope=roadList?newRoadList:main;
    const nextChecks=newRoadList?.querySelectorAll('input[data-group]');
    const target=(selector&&focusScope?.querySelector(selector))||
      nextChecks?.[Math.min(roadIndex,nextChecks.length-1)]||newRoadList?.querySelector(':scope > summary')||
      following?.querySelector('summary, input, a')||main.querySelector('.empty')||main;
    const summary=target.closest('details:not([open])')?.querySelector(':scope > summary');
    (summary||target).focus({preventScroll:true});
    if (summary) summary.scrollIntoView({block:'nearest'});
    if (selection&&target.type==='search') target.setSelectionRange(...selection);
  }
}
function locate() {
  const target=route.target&&($('entry-'+route.target)||document.querySelector('[data-inline="'+CSS.escape(route.target)+'"]'));
  if (target) {
    for(let parent=target;parent&&parent!==$('main');parent=parent.parentElement) {
      if (parent.tagName==='DETAILS') parent.open=true;
    }
    target.scrollIntoView({block:target.matches('.chapter-section, .battle-phase, .replay-section')?'start':'center'});
    const focusTarget=target.querySelector(':scope > details > .road-phase-summary')||target;
    focusTarget.focus({preventScroll:true});
  } else {
    scrollTo(0,0);
    $('main').focus({preventScroll:true});
  }
}
function navigate() {
  const next=readRoute();
  const sameChapter=route.view===next.view&&route.unit===next.unit&&
    (next.view==='dlc'||next.view==='roadmap'&&next.unit!=='fates');
  if (route.view!==next.view || route.unit!==next.unit||
      route.collectionGroup!==next.collectionGroup||route.collectionKind!==next.collectionKind||route.trophyCheck!==next.trophyCheck) {
    const previous=filters;
    filters=defaultFilters(next);
    if (route.view===next.view&&(next.view==='roadmap'||next.view==='dlc')) {
      filters.roadPending=previous.roadPending;
      filters.roadFolds=previous.roadFolds;
    }
  }
  route=next;
  render(sameChapter);
  if (media.matches) $('menu').open=false;
  locate();
}
function updateMenu() { $('menu').open=!media.matches; }
media.addEventListener('change',updateMenu);
updateMenu();
addEventListener('hashchange',navigate);
$('skip').onclick=event=>{event.preventDefault();$('main').focus();};

async function refresh() {
  const next=await store.get();
  if (next.revision<progress.revision) return;
  if (review&&next.revision!==review.revision) expireReview();
  progress=next;
  render(true);
}
function drain() {
  if (!refreshNeeded) return;
  refreshNeeded=false;
  refresh().catch(error=>feedback(error.message,true));
}
function busyState(saving) {
  pending=saving;
  $('undo').disabled=saving;
  $('retry').disabled=saving;
}
async function change(callback) {
  if (pending||blocked) {render(true);return;}
  busyState(true);
  try {
    const result=await edit(store,callback);
    progress=result.progress;undo=result.undo;retry=null;
    document.dispatchEvent(new CustomEvent('gc:progress-saved',{detail:result.undo.fields.map(field=>field.id)}));
    if (review) expireReview();
    feedback('已保存於本機。');
  } catch(error) {
    retry=callback;
    feedback('未保存：'+error.message+' 原有紀錄仍保留。',true);
  } finally {
    busyState(false);
    $('undo').hidden=!undo;
    $('retry').hidden=!retry;
    render(true);
    drain();
  }
}
function toggleInput(node) {
  const group=node.dataset.group,id=node.dataset.id,value=node.checked;
  return change(()=>[{group,id,value}]);
}
function counterValue(node) {
  if (!node.validity.valid||!Number.isSafeInteger(Number(node.value))) {
    feedback('計數須為非負整數。',true); render(true); return;
  }
  const id=node.dataset.counter;
  const value=node.value===''?null:Number(node.value);
  if (read(progress,'counters',id)!==value) change(()=>[{group:'counters',id,value}]);
}
function estimate() {
  if (!$('estimate-result')) return;
  const inputs=['current','goal','gain','minutes'].map(key=>$('estimate-'+key).value);
  const [current,goal,gain,minutes]=inputs.map(Number);
  if (inputs.some(value=>value==='')||current<0||goal<0||gain<=0||minutes<0) {
    $('estimate-result').textContent='缺少數值或每場增量為零，無法估算。';
  } else {
    const games=Math.ceil(Math.max(0,goal-current)/gain);
    $('estimate-result').textContent='約剩 '+games+' 場，'+Math.round(games*minutes)+' 分鐘。';
  }
}
$('main').addEventListener('input',event=>{
  const {target}=event;
  if (target.id==='search') {filters.search=target.value;render(true);}
  if (target.classList.contains('estimate')) estimate();
});
$('main').addEventListener('change',event=>{
  const node=event.target;
  if (node.dataset.group) return toggleInput(node);
  if (node.dataset.counter) return counterValue(node);
  if (Object.hasOwn(filterFields,node.id)) {
    filters[filterFields[node.id]]=node.value;
    if (node.id==='category'||node.id==='collection-kind') { filters.track='done'; filters.region='all'; }
    route={...route,target:''};
    render(true); return;
  }
  if (node.id==='mode') {
    return change(()=>[{group:'settings',id:'mode',value:node.value}]);
  }
  if (node.id==='officer-jump') location.hash='#/officers'+(node.value?'/'+node.value:'');
});
$('main').addEventListener('click',event=>{
  const phase=event.target.closest('[data-road-phase] > summary')?.parentElement;
  if (phase&&!event.defaultPrevented) {
    filters.roadFolds.set(phase.dataset.roadPhase,{open:!phase.open,complete:phase.dataset.phaseComplete==='true'});
  }
  const jump=event.target.closest('[data-road-segment], [data-road-phase-link], [data-road-item-link]');
  if (jump?.hash===location.hash&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey) {
    event.preventDefault();
    locate();
  }
  const button=event.target.closest('button');
  if (!button) return;
  if (button.id==='road-pending') {
    filters.roadPending=!filters.roadPending;
    render(true);return;
  }
  if (button.dataset.collectionDetail) return setCollectionDetail(button,button.getAttribute('aria-expanded')!=='true');
  if (button.dataset.action==='reset') {
    if (route.view!=='roadmap'&&route.view!=='dlc') route={...route,target:''};
    filters=defaultFilters(route);
    render(true);
  }
  if (button.dataset.bump) {
    const id=button.dataset.bump,by=Number(button.dataset.by);
    change(current=>[{group:'counters',id,value:(read(current,'counters',id)||0)+by}]);
  }
});
function setCollectionDetail(button,expanded) {
  button.setAttribute('aria-expanded',String(expanded));
  $(button.dataset.collectionDetail).hidden=!expanded;
}
$('retry').onclick=()=>{if(retry) change(retry);};
$('undo').onclick=async()=>{
  if (!undo||pending||blocked) return;
  busyState(true);
  try {
    progress=await revert(store,undo);undo=null;retry=null;
    $('undo').hidden=true;$('retry').hidden=true;
    feedback('已撤銷上次變更。');
  } catch(error){feedback(error.message,true);}
  finally {busyState(false);render(true);drain();}
};

function download(value,name) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;a.download=gameId+'-'+name+'-'+Date.now()+'.json';
  document.body.append(a);
  try {a.click();}
  finally {a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
}
const backupStatus=message=>{$('backup-status').textContent=message;};
async function snapshots() {
  const data=await store.exportAll();
  const rows=data.records.filter(row=>row.key.startsWith(config.storagePrefix+'snapshot.'));
  $('snapshot').replaceChildren(...rows.reverse().map(row=>new Option(row.value.label+' · '+row.value.at,row.key)));
  $('review-snapshot').disabled=blocked||!rows.length;
  return rows;
}
function openBackup() {
  backupStatus(blocked?'進度庫無法驗證。可嘗試匯出完整復原備份。':'');
  $('export-progress').disabled=blocked;
  $('import-open').disabled=blocked;
  $('create-snapshot').disabled=blocked;
  if (!$('backup-dialog').open) $('backup-dialog').showModal();
  snapshots().catch(error=>backupStatus(error.message));
}
$('open-backup').onclick=openBackup;
$('export-progress').onclick=async()=>{
  try {download(envelope(await store.get()),'progress');backupStatus('已開始下載進度 JSON。');}
  catch(error){backupStatus('匯出失敗：'+error.message);}
};
$('export-all').onclick=async()=>{
  try {download(await store.exportAll(),'recovery');backupStatus('已開始下載完整復原備份。');}
  catch(error){backupStatus('匯出失敗：'+error.message);}
};
$('create-snapshot').onclick=async()=>{
  try {await store.checkpoint('手動快照');await snapshots();backupStatus('已建立本機快照。');}
  catch(error){backupStatus('快照失敗：'+error.message);}
};
$('review-snapshot').onclick=async()=>{
  try {
    const selected=$('snapshot').value;
    const row=(await snapshots()).find(item=>item.key===selected);
    if (!row) throw Error('快照已無法讀取。');
    await preview(JSON.stringify(row.value.raw));
  } catch(error){backupStatus(error.message);}
};
$('import-open').onclick=()=>$('import-file').click();
$('import-file').onchange=async()=>{
  const file=$('import-file').files[0];
  try{
    if(!file)return;
    if(file.size>8*1024*1024)throw Error('檔案超過 8 MiB，匯入已停止。');
    await preview(await file.text());
  }catch(error){backupStatus(error.message);}
  finally{$('import-file').value='';}
};

const compareText=value=>value===undefined?'—':esc(JSON.stringify(value?.value??value));
async function preview(sourceRaw) {
  const local=await store.raw(),localRaw=JSON.stringify(local);
  await store.archive({at:new Date().toISOString(),gameId,localRaw,sourceRaw});
  let incoming;
  try {incoming=incomingProgress(JSON.parse(sourceRaw));}
  catch(error){throw Error('匯入驗證失敗。原文已封存。'+error.message);}
  const rows=differences(local,incoming);
  review={rows,localRaw,sourceRaw,revision:local.revision,expired:false,downloaded:false};
  $('diff-rows').innerHTML='<table><thead><tr><th>採用</th><th>項目</th><th>本機</th><th>來源</th></tr></thead><tbody>'+
    rows.map((row,i)=>'<tr><td><input type="checkbox" data-diff="'+i+'" aria-label="採用 '+esc(row.id)+'" '+(row.missing?'disabled':'')+'></td><td>'+
      esc(byId.get(row.id)?.nameZh||row.id)+'<small>'+esc(row.group+(row.unknown?' · 未知資料':'')+(row.older?' · 來源較舊':''))+
      '</small></td><td>'+compareText(row.local)+'</td><td>'+compareText(row.incoming)+'</td></tr>').join('')+'</tbody></table>';
  $('backup-ack').checked=false;$('backup-ack').disabled=true;$('older-ack').checked=false;
  $('import-status').textContent='差異 '+rows.length+' 筆。資料版本 '+incoming.dataVersion+' → '+dataVersion+'。兩端原文已保護。';
  $('backup-dialog').close();
  $('import-dialog').showModal();
  if (await store.stamp()!==localRaw) expireReview();
  gate();
}
function expireReview() {
  if (!review) return;
  review.expired=true;
  $('import-status').textContent='本機紀錄已變更，請返回後重新比較。';
  gate();
}
const selectedRows=()=>[...$('diff-rows').querySelectorAll('[data-diff]:checked')].map(node=>Number(node.dataset.diff));
function gate() {
  const selected=selectedRows();
  $('apply-import').disabled=!review||review.expired||!review.downloaded||!$('backup-ack').checked||
    selected.length===0||(!$('older-ack').checked&&selected.some(index=>review.rows[index]?.older));
  $('download-before').disabled=!review||review.expired;
}
$('diff-rows').onchange=gate;
$('backup-ack').onchange=gate;
$('older-ack').onchange=gate;
$('select-differences').onclick=()=>{
  for (const node of $('diff-rows').querySelectorAll('[data-diff]:enabled')) node.checked=true;
  gate();
};
$('clear-differences').onclick=()=>{
  for (const node of $('diff-rows').querySelectorAll('[data-diff]:checked')) node.checked=false;
  gate();
};
$('download-before').onclick=()=>{
  if (!review||review.expired) return;
  try {
    download({gameId,recoveryBundle:{localRaw:review.localRaw,sourceRaw:review.sourceRaw}},'before-import');
    review.downloaded=true;
    $('backup-ack').disabled=false;
    $('import-status').textContent='已開始下載，確認檔案保存後勾選。';
  } catch(error) {
    review.downloaded=false;$('backup-ack').disabled=true;$('backup-ack').checked=false;
    $('import-status').textContent='備份下載失敗：'+error.message;
  }
  gate();
};
$('apply-import').onclick=async()=>{
  if (!review||$('apply-import').disabled||pending) return;
  const current=review,selected=new Set(selectedRows()),allowOlder=$('older-ack').checked;
  busyState(true);
  $('apply-import').disabled=true;
  try {
    await store.checkpoint('匯入套用前');
    progress=await store.update(p=>applyDifferences(p,current.rows,selected,allowOlder),current.localRaw);
    undo=null;retry=null;$('undo').hidden=true;$('retry').hidden=true;
    $('import-dialog').close();
    feedback('已套用所選差異，匯入前快照及兩端原文已保存。');
  } catch(error) {
    $('import-status').textContent=error.message;
    if (error.message.includes('過期')) expireReview();
    gate();
  } finally {busyState(false);render(true);drain();}
};
$('cancel-import').onclick=()=>$('import-dialog').close();
$('import-dialog').addEventListener('close',()=>{review=null;openBackup();$('import-open').focus();});

try {
  progress=await store.open();
  feedback('進度儲存在此瀏覽器。');
} catch(error) {
  blocked=true;
  feedback('進度無法開啟：'+error.message+' 攻略可閱讀，可嘗試匯出原始紀錄。',true);
} finally {
  ready=true;
  render();
  if (route.target) locate();
  if (!blocked) drain();
}
