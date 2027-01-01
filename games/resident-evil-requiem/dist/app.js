import {createStore} from '../../shared/roadmap-store.js';
import {installUndo} from '../../shared/progress-undo.js';
import {routes} from './routes.js';
import {categories} from './collectibles.js';
import {mapKey,mapNames} from './maps.js';
import {runInfo} from './support.js';
import {config,fresh,gameId,groups,initialRun,importDifferences,mergeBackup,readBackup} from './progress.js';
import {esc,getItem,getStage,listResults,nextStage,page,templateFromStage} from './view.js';

const $ = id => document.getElementById(id);
const main = $('main');
const narrow = matchMedia('(max-width:720px)');
const preferenceKey = config.storagePrefix+'navigation';
const templates = Object.keys(runInfo);
const views = new Set(['roadmap','trophies','collections','maps','support','data']);
function loadPreferences() {
  try { return JSON.parse(sessionStorage.getItem(preferenceKey))||{}; }
  catch { return {}; }
}
const preferences = loadPreferences();
const state = {
  progress:fresh(), writable:false, run:templates.includes(preferences.run)?preferences.run:'r1',
  activeRuns:{...initialRun,...preferences.activeRuns}, readStages:{...preferences.readStages},
  view:'home',unit:'',target:'',filters:{},zoom:1,openRows:new Set(),openSteps:new Set()
};
let ready=false, pending=false, queued=false, composing=false, preview=null;
let lastHash='';
let writeQueue=Promise.resolve();
const store = createStore(config,{clone:value=>structuredClone(value)},()=>{
  if (!ready||pending) queued=true;
  else refresh().catch(error=>notice(error.message,true));
});
const undo = installUndo(store,{groups,button:$('undo'),onError:error=>notice(error.message,true),onSuccess:message=>notice(message)});

function notice(message,error=false) {
  $('feedback').textContent=message;
  $('feedback').classList.toggle('error',error);
}
function remember() {
  try { sessionStorage.setItem(preferenceKey,JSON.stringify({run:state.run,activeRuns:state.activeRuns,readStages:state.readStages})); }
  catch { /* 勾選交易與閱讀偏好各自保存。 */ }
}
function ensureRuns() {
  for (const template of templates) {
    const id=state.activeRuns[template];
    if (!Object.hasOwn(state.progress.runs,id)||state.progress.runs[id].template!==template) state.activeRuns[template]=initialRun[template];
  }
}
function defaultFilters(view) {
  return {type:'file',grade:'all',search:'',status:'missing',area:mapKey(mapNames[0]),character:'all',mapDifficulty:''};
}
function parseAddress() {
  const [raw='',first='',second='']=location.hash.replace(/^#\/?/,'').split('/');
  const view=views.has(raw)?raw:'home';
  let unit='',target='';
  if (view==='roadmap') {
    const fromLink=getStage(first);
    if (fromLink) unit=fromLink.id;
    else unit=getStage(state.readStages[state.run])?.id||nextStage(state,state.run).id;
    const linked=getItem(second);
    if (linked&&(linked.insanityStage||linked.stageId)===unit) target=second;
  }
  if (view==='trophies'&&getItem(first)?.grade) target=first;
  if (view==='collections'&&Object.hasOwn(categories,first)) {
    unit=first;
    if (getItem(second)?.type===first) target=second;
  }
  if (view==='maps'&&mapNames.some(name=>mapKey(name)===first)) {
    unit=first;
    if (getItem(second)?.room) target=second;
  }
  if (view==='support'&&first==='recipes') target=first;
  return {view,unit,target};
}
function updateAddress() {
  const address=parseAddress(), changed=state.view!==address.view;
  if (changed) {
    composing=false;
    state.filters=defaultFilters(address.view);
    state.openRows.clear();
    state.openSteps.clear();
    state.zoom=1;
  }
  if (address.view==='roadmap') {
    state.run=templateFromStage(address.unit);
    state.readStages[state.run]=address.unit;
  }
  if (address.view==='collections'&&address.unit&&(changed||state.unit!==address.unit||address.target)) {
    state.filters.type=address.unit;
    state.filters.search='';
    state.filters.status='missing';
  }
  if (address.view==='maps'&&address.unit) {
    if (address.unit!==state.filters.area) state.filters.character='all';
    state.filters.area=address.unit;
    if (changed&&address.target) state.filters.status='all';
  }
  if (address.view==='trophies'&&address.target) {
    state.filters.search='';
    state.filters.grade='all';
  }
  Object.assign(state,address);
  remember();
}
function navigation() {
  $('route-nav').innerHTML=templates.map(template=>{
    const entry=getStage(state.readStages[template])||nextStage(state,template);
    const active=state.view==='roadmap'&&state.run===template;
    return '<div class="route-set"><a class="route-lead" href="#/roadmap/'+entry.id+'"'+(active?' aria-current="location"':'')+'>'+esc(runInfo[template].name)+'</a>'+
      (active?'<div class="stage-links">'+routes[template].map(stage=>'<a href="#/roadmap/'+stage.id+'"'+
        (stage.id===state.unit?' aria-current="page"':'')+'>'+esc(stage.title)+'</a>').join('')+'</div>':'')+'</div>';
  }).join('');
  for (const link of $('navigation').querySelectorAll(':scope > a')) {
    if (!link.hash) continue;
    const view=link.hash.slice(2)||'home';
    if (view===state.view) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
function focusTarget(element, scroll=false) {
  if (!element) return;
  if (!element.matches('button,input,select,a[href],[tabindex]')) element.tabIndex=-1;
  element.focus({preventScroll:true});
  if (scroll) element.scrollIntoView({block:'nearest',inline:'nearest'});
}
function captureFocus() {
  const current=document.activeElement;
  if (!main.contains(current)) return {};
  const inputs=[...main.querySelectorAll('[data-group][data-id]')];
  const index=inputs.indexOf(current);
  const keyOf=input=>[input.dataset.group,input.dataset.id];
  return {id:current.id, key:index>=0?keyOf(current):null, near:index>=0?
    [...inputs.slice(index+1),...inputs.slice(0,index).reverse()].map(keyOf):[], field:current.dataset.field,
    action:current.dataset.action,target:current.dataset.target,dynamic:current.matches('#map-detail, #stage-checklist')};
}
function restoreFocus(saved) {
  if (saved.id&&$(saved.id)) return focusTarget($(saved.id));
  if (saved.key) {
    for (const [group,key] of [saved.key,...saved.near]) {
      const match=main.querySelector('[data-group="'+CSS.escape(group)+'"][data-id="'+CSS.escape(key)+'"]');
      if (match) return focusTarget(match,true);
    }
    return focusTarget(state.view==='maps'?$('map-detail'):$('empty-result')||$('list-search')||main.querySelector('h1'));
  }
  if (saved.field) return focusTarget(main.querySelector('[data-field="'+CSS.escape(saved.field)+'"]'));
  if (saved.action) {
    const query='[data-action="'+CSS.escape(saved.action)+'"]'+(saved.target?'[data-target="'+CSS.escape(saved.target)+'"]':'');
    focusTarget(main.querySelector(query));
  }
}
function render({deep=false,keep=true,focusMain=true}={}) {
  if (composing&&keep) { queued=true; return; }
  const focus=keep?captureFocus():{};
  const box=$('map-scroll'), offset=box?[box.scrollLeft,box.scrollTop]:null;
  const savedScroll=[...main.querySelectorAll('.table-frame.scroll')].map(e=>e.scrollTop);
  navigation();
  main.innerHTML=page(state,narrow.matches);
  if (keep&&offset&&$('map-scroll')) $('map-scroll').scrollTo(...offset);
  if (keep) [...main.querySelectorAll('.table-frame.scroll')].forEach((e,i)=>e.scrollTop=savedScroll[i]||0);
  if (deep&&state.target) {
    const target=state.view==='maps'?$('map-detail'):$(state.target);
    focusTarget(target,true);
  } else if (keep) restoreFocus(focus);
  else if (focusMain) focusTarget(main);
}
function navigate() {
  if (location.hash===lastHash) return;
  const prior=state.view;
  const oldArea=state.filters.area;
  lastHash=location.hash;
  updateAddress();
  if (narrow.matches) $('menu').open=false;
  if (!(prior==='maps'&&state.view==='maps'&&state.filters.area===oldArea)) window.scrollTo(0,0);
  render({keep:prior==='maps'&&state.view==='maps'&&state.filters.area===oldArea,deep:true});
}
function replaceHash(hash) {
  history.replaceState(null,'',hash);
  lastHash=location.hash;
}
function clearTarget() {
  if (!state.target) return;
  state.openRows.delete(state.target);
  state.target='';
  if (state.view==='trophies') replaceHash('#/trophies');
  if (state.view==='collections') replaceHash('#/collections/'+state.filters.type);
  if (state.view==='maps') replaceHash('#/maps/'+state.filters.area);
  if (state.view==='roadmap') replaceHash('#/roadmap/'+state.unit);
}
async function refresh() {
  if (pending) { queued=true; return; }
  const current=await store.get();
  if (current.revision<state.progress.revision) return;
  state.progress=current;
  ensureRuns();
  render();
}
function save(change,onSuccess=()=>{}) {
  writeQueue=writeQueue.then(()=>writeProgress(change,onSuccess));
  return writeQueue;
}
async function writeProgress(change,onSuccess) {
  if (!state.writable||pending) { render(); return; }
  pending=true;
  try {
    state.progress=await store.update(change);
    onSuccess();
    notice('已儲存在此裝置');
  } catch (error) {
    notice('未儲存，請重試。'+error.message,true);
  } finally {
    pending=false;
    render();
    if (queued&&!composing) {
      queued=false;
      refresh().catch(error=>notice(error.message,true));
    }
  }
}
function showList() {
  const list=$('list-results');
  if (list) list.innerHTML=listResults(state);
}
function handleSearch(input) {
  if (state.filters.search===input.value) return;
  clearTarget();
  state.filters.search=input.value;
  showList();
}
main.addEventListener('compositionstart',event=>{
  if (event.target.id==='list-search') composing=true;
});
main.addEventListener('compositionend',event=>{
  if (event.target.id!=='list-search') return;
  composing=false;
  handleSearch(event.target);
  if (queued&&!pending) {
    queued=false;
    refresh().catch(error=>notice(error.message,true));
  }
});
main.addEventListener('input',event=>{
  if (event.target.id==='list-search'&&!composing&&!event.isComposing) handleSearch(event.target);
});
main.addEventListener('toggle',event=>{
  const fold=event.target.dataset.stepFold;
  if (fold) event.target.open?state.openSteps.add(fold):state.openSteps.delete(fold);
},true);
main.addEventListener('change',event=>{
  const field=event.target.dataset.field;
  if (field) {
    let value=event.target.value;
    if (field==='run') {
      state.run=value;
      if (state.view==='roadmap') {
        const stage=getStage(state.readStages[value])||nextStage(state,value);
        location.hash='#/roadmap/'+stage.id;
        return;
      }
      state.filters.mapDifficulty='';
    } else if (field==='record') {
      state.activeRuns[state.run]=value;
      state.filters.mapDifficulty='';
    } else {
      clearTarget();
      if (field==='map-missing') {
        value=event.target.checked?'missing':'all';
        state.filters.status=value;
      } else if (field==='map-difficulty') state.filters.mapDifficulty=value;
      else {
        state.filters[field]=value;
        if (field==='area') replaceHash('#/maps/'+value);
        if (field==='type') {
          state.filters.search='';
          state.unit=value;
          replaceHash('#/collections/'+value);
        }
      }
    }
    remember();
    render();
    return;
  }
  const {group,id}=event.target.dataset;
  if (!group||!id) return;
  const value=event.target.checked;
  const origin=state.view;
  save(current=>{
    current[group][id]=value;
    return current;
  },()=>{
    const item=getItem(id.includes(':')?id.split(':')[1]:id);
    if (value&&state.view===origin&&state.target===item?.id&&state.filters.status==='missing') clearTarget();
  });
});
main.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');
  if (!button) return;
  const {action,target}=button.dataset;
  if (action==='details') {
    const row=$('detail-'+target);
    row.hidden=!row.hidden;
    button.textContent=row.hidden?'詳情':'收合';
    button.setAttribute('aria-expanded',String(!row.hidden));
    if (row.hidden) {
      state.openRows.delete(target);
      if (state.target===target) clearTarget();
    } else state.openRows.add(target);
  }
  if (action==='checks') focusTarget($('stage-checklist'),true);
  if (action==='reset-list'||action==='show-done') {
    clearTarget();
    const type=state.filters.type;
    state.filters={...defaultFilters(state.view),type,status:action==='show-done'?'done':'missing'};
    render();
    focusTarget($('list-search'));
  }
  if (action==='zoom') {
    state.zoom=state.zoom===1?1.45:1;
    render();
  }
  if (action==='new-run') {
    const id='run-'+crypto.randomUUID(), template=state.run;
    const difficulty=$('new-difficulty')?.value||runInfo[template].difficulty;
    save(current=>{
      const used=Object.values(current.runs).filter(run=>run.template===template);
      const number=Math.max(0,...used.map(run=>run.number))+1;
      current.runs[id]={template,difficulty,number};
      return current;
    },()=>{state.activeRuns[template]=id;remember();});
  }
});
window.addEventListener('hashchange',navigate);
narrow.addEventListener('change',()=>render());
window.addEventListener('focus',()=>{if (state.writable&&!preview) refresh().catch(error=>notice(error.message,true));});

function download(label,data) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.download=gameId+'-'+label+'.json';
  a.href=url;
  document.body.append(a);
  try { a.click(); }
  finally { a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000); }
}
const backupDialog=$('backup-dialog'), importDialog=$('import-dialog');
const backupStatus=message=>{$('backup-status').textContent=message;};
const importStatus=message=>{$('import-status').textContent=message;};
$('open-backup').onclick=()=>{backupStatus('');backupDialog.showModal();};
$('export-progress').onclick=async()=>{
  try { download('progress',await store.raw());backupStatus('已送出下載。'); }
  catch(error) {backupStatus(error.message);}
};
$('export-all').onclick=async()=>{
  try { download('recovery',await store.exportAll());backupStatus('已送出完整復原包下載。'); }
  catch(error) {backupStatus(error.message);}
};
$('import-open').onclick=()=>$('import-file').click();
const labelValue = value => value===undefined?'未登錄':value===true?'已完成':value===false?'取消完成':'第 '+value.number+' 筆 '+runInfo[value.template].name;
function renderPreview() {
  $('diff-rows').innerHTML=preview.diffs.length?
    '<table class="plain-table"><thead><tr><th>選取</th><th>紀錄</th><th>目前</th><th>匯入後</th></tr></thead><tbody>'+
    preview.diffs.map(({group,key,old,value},i)=>{
      const item=getItem(key.split(':').at(-1));
      const name=(item?.name||key)+(group==='runCollectibles'||group==='steps'?' · '+key.split(':')[0]:'');
      return '<tr><td><label class="check"><input type="checkbox" data-diff="'+i+'" checked aria-label="'+esc('採用 '+name)+'"></label></td><th scope="row">'+esc(name)+
        '</th><td>'+esc(labelValue(old))+'</td><td>'+esc(labelValue(value))+'</td></tr>';
    }).join('')+'</tbody></table>':'<p>沒有已知紀錄差異。未知欄位會保留在復原包。</p>';
  $('backup-ack').checked=false;
  $('backup-ack').disabled=true;
  $('apply-import').disabled=true;
  importStatus('已保存兩端原文。請下載備份並確認後套用。');
}
$('import-file').onchange=async event=>{
  const file=event.target.files[0];
  event.target.value='';
  if (!file||preview) return;
  try {
    if (!state.writable) throw Error('目前進度無法寫入，請先匯出原始資料。');
    if (file.size>8*1024*1024) throw Error('檔案超過 8 MiB。');
    const original=await file.text();
    const parsed=readBackup(original);
    const incoming=store.validate(parsed).data;
    const local=await store.raw();
    const stamp=JSON.stringify(local);
    const bundle={gameId,local,original,at:new Date().toISOString()};
    await store.archive(bundle);
    preview={bundle,stamp,incoming,diffs:importDifferences(local,incoming),downloaded:false};
    renderPreview();
    backupDialog.close();
    importDialog.showModal();
  } catch(error) {backupStatus('匯入已停止。'+error.message);}
};
$('cancel-import').onclick=()=>importDialog.close();
importDialog.addEventListener('close',()=>{
  preview=null;
  if (!backupDialog.open) backupDialog.showModal();
  $('import-open').focus();
});
backupDialog.addEventListener('close',()=>{
  if (!importDialog.open) $('open-backup').focus();
});
$('download-before').onclick=async()=>{
  if (!preview) return;
  const current=preview;
  try {
    const all=await store.exportAll();
    if (preview!==current) return;
    download('before-import',all);
    preview.downloaded=true;
    $('backup-ack').disabled=false;
    importStatus('請確認下載已完成，再勾選保存確認。');
  } catch(error) {
    importStatus(error.message);
  }
};
$('backup-ack').onchange=()=>$('apply-import').disabled=!preview?.downloaded||!$('backup-ack').checked;
$('apply-import').onclick=async()=>{
  if (!preview?.downloaded||!$('backup-ack').checked||pending) return;
  const review=preview;
  const adopted=[...$('diff-rows').querySelectorAll('[data-diff]:checked')].map(input=>review.diffs[Number(input.dataset.diff)]);
  pending=true;
  $('apply-import').disabled=true;
  try {
    state.progress=await store.update(current=>mergeBackup(current,review.incoming,adopted),review.stamp);
    ensureRuns();
    undo.clear();
    importDialog.close();
    backupStatus('已套用所選紀錄。');
    notice('匯入完成，已儲存在此裝置');
  } catch(error) {
    importStatus('匯入已停止。'+error.message);
  } finally {
    pending=false;
    render();
    if (queued) { queued=false;refresh().catch(error=>notice(error.message,true)); }
  }
};

try {
  state.progress=await store.open();
  state.writable=true;
  notice('本機進度已載入');
} catch(error) {
  notice('無法開啟本機進度，勾選已停用。'+error.message,true);
}
ready=true;
state.filters=defaultFilters('home');
ensureRuns();
updateAddress();
lastHash=location.hash;
render({deep:true,keep:false,focusMain:false});
