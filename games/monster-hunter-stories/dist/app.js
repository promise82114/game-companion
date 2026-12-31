import {createStore} from '../../shared/roadmap-store.js';
import {assign,download,setupBackup} from './backup.js';
import {books} from './guide.js';
import {catalogVersion,counterInfo,firstStep,fresh,gameId,groups,reached,storagePrefix,validateProgress} from './model.js';
import {fillParty,geneKey,party,showTransfer} from './party.js';
import {stages} from './story.js';
import {battle,bestiary,collection,end,home,quests,roadmap,settings,titles,trophies} from './views.js';

const $ = id=>document.getElementById(id);
const main=$('main'), menu=$('menu');
const changed = (a,b)=>JSON.stringify(a)!==JSON.stringify(b);
const pageViews = {home,roadmap,battle,collection,quests,party,trophies,sources:settings,endgame:end,
  monsters:(s,v)=>bestiary(s,v,'monsters'),monsties:(s,v)=>bestiary(s,v,'monsties'),eggs:(s,v)=>bestiary(s,v,'eggs')};
const history=[];
let state=fresh(), route='home', view=null, ready=false, pendingWrite=0, retry=null;
const store=createStore({gameId,storagePrefix,fresh,validateProgress,exportSyncState:false},
  {clone:value=>structuredClone(value)},()=>refresh());
const status = text=>$('save-status').textContent=text;
const revisionKey = (group,id)=>group+':'+id;
const readRevision = (value,group,id)=>value.edits[revisionKey(group,id)]||0;

function say(text,retryAction=null) {
  retry=retryAction;
  $('notice-text').textContent=text;
  $('retry').hidden=!retry;
  $('notice').hidden=false;
  $('undo').hidden=!history.length;
}
$('retry').onclick=()=>retry?.();
$('dismiss').onclick=()=>{$('notice').hidden=true;};

function applyRevision(before,next,edits) {
  const revision=before.revision+1;
  for (const group of groups) {
    for (const id of new Set([...Object.keys(before[group]),...Object.keys(next[group])])) {
      if (!changed(before[group][id],next[group][id])) continue;
      edits.push({group,id,before:before[group][id],after:next[group][id],revision,oldRevision:readRevision(before,group,id)});
      assign(next.edits,revisionKey(group,id),revision);
    }
  }
  next.revision=revision;
  next.catalogVersion=catalogVersion;
  return next;
}

async function commit(update,stamp,undoable=true) {
  if (!ready) throw Error('本機資料庫尚未開啟。');
  const activeView=view;
  pendingWrite++;
  status('正在儲存…');
  const edits=[];
  try {
    const next=await store.update(current=>{
      const before=structuredClone(current);
      return applyRevision(before,update(current),edits);
    },stamp);
    if (stamp!==undefined) history.length=0;
    else if (undoable&&edits.length) {
      history.push(edits);
      if (history.length>30) history.shift();
    }
    if (next.revision>=state.revision) state=next;
    $('undo').hidden=!history.length;
    status('已儲存到這台裝置');
    const edit=edits[0];
    const rowLeavesFilter=undoable&&stamp===undefined&&view===activeView&&edits.length===1&&
      (route==='collection'||route==='trophies')&&edit.group===route&&
      (view.status==='open'&&edit.after===true||view.status==='done'&&edit.after===false);
    if (rowLeavesFilter&&view.target===edit.id) view.target='';
    render(true);
    if (rowLeavesFilter&&!document.getElementById(edit.id)) {
      document.dispatchEvent(new CustomEvent('gc:progress-saved',{detail:[edit.id]}));
    }
  } catch (error) {
    status('變更未套用');
    throw error;
  } finally {
    pendingWrite--;
    if (!pendingWrite) refresh();
  }
}

$('undo').onclick=async()=>{
  const last=history.at(-1);
  if (!last||pendingWrite) return;
  const undo=$('undo');
  undo.disabled=true;
  try {
    await commit(current=>{
      for (const x of last) {
        if (readRevision(current,x.group,x.id)!==x.revision||changed(current[x.group][x.id],x.after)) throw Error('該項在其他分頁已有新變更。');
      }
      for (const x of last) {
        if (x.before===undefined) delete current[x.group][x.id];
        else assign(current[x.group],x.id,x.before);
      }
      return current;
    },undefined,false);
    history.pop();
    for (const x of last) {
      const prior=history.findLast(entry=>entry.some(y=>y.group===x.group&&y.id===x.id))?.find(y=>y.group===x.group&&y.id===x.id);
      if (prior?.revision===x.oldRevision) prior.revision=readRevision(state,x.group,x.id);
    }
    say('已撤銷上一步。');
  } catch (error) {
    status('撤銷未套用');
    say('撤銷已停止。'+error.message);
  } finally {undo.disabled=false;}
};

function defaultView(page,target) {
  const tab = page==='collection'?(target.startsWith('b-')||target==='books'?'books':target.startsWith('area-')?'map':'poogies'):page==='party'?'story':'';
  const chapter=page==='roadmap'?(stages.find(c=>target.startsWith(c.id))?.id||firstStep(state)?.chapter.id||stages.at(-1).id):'';
  return {target,tab,chapter,query:'',category:'',region:'',element:'',ability:'',rarity:'',available:'',stage:'',profile:'',
    status:['roadmap','battle','monsties','eggs','endgame'].includes(page)?'all':'open',expanded:new Set(),collapsed:new Set(),
    batchMode:false,batch:new Set()};
}

function routeFromHash() {
  const [page,raw=''] = location.hash.slice(1).split('/');
  route=Object.hasOwn(pageViews,page)?page:'home';
  let target='';
  try { target=decodeURIComponent(raw); } catch {}
  view=defaultView(route,target);
  render();
  menu.open=!matchMedia('(max-width:720px)').matches;
  $('more').setAttribute('aria-expanded',String(menu.open));
  document.title=titles[route]+'｜魔物獵人物語';
  const destination=target?document.getElementById(target):null;
  if (destination) {
    destination.scrollIntoView({block:'nearest'});
    destination.focus({preventScroll:true});
  } else {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
}

const focusAttrs = ['check','view','value','expand','gene','tab','preset','batch','pick'];
function render(preserve=false) {
  if (!view) return;
  const focus=document.activeElement;
  const mark=preserve&&main.contains(focus)&&focusAttrs.find(key=>focus.dataset[key]);
  const keyValue=mark&&focus.dataset[mark];
  const focusId=mark&&focus.dataset.id;
  const part=mark&&focus.dataset.part;
  const selector=mark?'[data-'+mark+']':'';
  const peers=mark?[...main.querySelectorAll(selector)].filter(x=>mark!=='check'||x.dataset.check===keyValue):[];
  const index=peers.indexOf(focus);
  const y=window.scrollY;
  const caret=mark==='view'&&keyValue==='query'?[focus.selectionStart,focus.selectionEnd]:null;
  main.innerHTML=pageViews[route](state,view);
  for (const link of document.querySelectorAll('#navigation a,.mobile-shortcuts a')) {
    if (link.hash==='#'+route) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  if (!preserve) return;
  if (mark) {
    const now=[...main.querySelectorAll(selector)].filter(x=>mark!=='check'||x.dataset.check===keyValue);
    const node=now.find(x=>x.dataset[mark]===keyValue&&x.dataset.id===focusId&&x.dataset.part===part)||
      now[Math.max(0,Math.min(index,now.length-1))]||main.querySelector('[data-view="status"]')||main;
    node.focus({preventScroll:true});
    if (caret&&node.type==='search') node.setSelectionRange(...caret);
  }
  window.scrollTo(0,y);
}

async function refresh() {
  if (!ready||pendingWrite) return;
  try {
    const next=await store.get();
    if (next.revision<=state.revision) return;
    state=next;
    status('已更新此瀏覽器的分頁進度');
    render(true);
  } catch (error) {say('無法重新讀取進度。'+error.message);}
}

async function persist(edits,success='已儲存。') {
  try {
    await commit(current=>{
      for (const {group,id,value,revision} of edits) {
        if (readRevision(current,group,id)!==revision) throw Error('該項已在其他分頁更新，請核對後再試。');
        if (value===undefined) delete current[group][id];
        else assign(current[group],id,value);
      }
      return current;
    });
    if (success==='已儲存。') $('notice').hidden=true;
    else say(success);
  } catch (error) {
    render(true);
    status('有變更未儲存');
    say('儲存失敗。'+error.message,()=>persist(edits,success));
  }
}

const change = (group,id,value)=>({group,id,value,revision:readRevision(state,group,id)});

main.addEventListener('input',event=>{
  const field=event.target;
  if (field.dataset.view!=='query') return;
  view.query=field.value;
  view.target='';
  view.batch.clear();
  render(true);
});
main.addEventListener('change',event=>{
  const field=event.target;
  const {check,value,id,view:key,gene,part,pick}=field.dataset;
  if (key&&key!=='query') {
    if (key==='chapter') location.hash='roadmap/'+field.value;
    else {view[key]=field.value;view.target='';view.batch.clear();render(true);}
    return;
  }
  if (pick) {
    if (field.checked) view.batch.add(pick);
    else view.batch.delete(pick);
    render(true);
    return;
  }
  if (check) {persist([change(check,id,field.checked)]);return;}
  if (gene) {
    const cell=state.genes[gene]||{name:'',element:'',type:'',locked:false};
    persist([change('genes',gene,{...cell,[part]:part==='locked'?field.checked:field.value})]);
    return;
  }
  if (!value) return;
  if (!field.checkValidity()) {
    field.reportValidity();
    status('此欄位尚未儲存');
    return;
  }
  const input=value==='counters'?(field.value===''?undefined:field.valueAsNumber):field.value;
  if (value==='counters'&&!counterInfo.has(id)) return;
  if (!changed(state[value][id],input)) return;
  persist([change(value,id,input)]);
});

main.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (!button) return;
  const {tab,expand,preset,batch}=button.dataset;
  if (batch==='toggle') {
    view.batchMode=!view.batchMode;
    view.batch.clear();
    render(true);
  }
  if (batch==='apply'&&view.batch.size) {
    const obtained=view.status!=='done';
    const edits=[...view.batch].filter(id=>Boolean(state.collection[id])!==obtained).map(id=>change('collection',id,obtained));
    view.batchMode=false;
    view.batch.clear();
    view.target='';
    render(true);
    if (edits.length) persist(edits,'已更新 '+edits.length+' 筆收藏。');
  }
  if (tab) {
    if (tab===view.tab) return;
    const stage=view.stage, profile=view.profile;
    view=defaultView(route,'');
    view.tab=tab;
    view.stage=stage;
    view.profile=profile;
    render(true);
  }
  if (expand) {
    if (view.expanded.has(expand)||button.getAttribute('aria-expanded')==='true') {
      view.expanded.delete(expand);
      view.collapsed.add(expand);
    } else {
      view.collapsed.delete(expand);
      view.expanded.add(expand);
    }
    render(true);
  }
  if (preset) {
    const next=fillParty(structuredClone(state),preset,+(view.stage||reached(state)));
    const edits=Object.keys(next.party).filter(key=>changed(next.party[key],state.party[key])).map(key=>change('party',key,next.party[key]));
    if (edits.length) persist(edits,'已把候選隨行獸填入空位。');
    else say('目前沒有可填入的空位或候選成員。');
  }
  const profile=view.profile||'individual-1';
  if (button.id==='download-genes') {
    download({gameId,catalogVersion,profile,genes:Array.from({length:9},(_,i)=>state.genes[geneKey(profile,i)]||null)},'gene-grid');
  }
  if (button.id==='clear-genes') {
    const edits=Array.from({length:9},(_,i)=>geneKey(profile,i)).filter(key=>state.genes[key]).map(key=>change('genes',key,undefined));
    if (edits.length) persist(edits,'已清空此個體。可撤銷。');
  }
});

main.addEventListener('submit',event=>{
  if (event.target.id!=='gene-preview') return;
  event.preventDefault();
  showTransfer(event.target,state,view);
});
window.addEventListener('hashchange',routeFromHash);
document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();};
$('more').onclick=()=>{
  menu.open=!menu.open;
  $('more').setAttribute('aria-expanded',String(menu.open));
  if (menu.open) menu.querySelector('a[aria-current="page"], a').focus();
};
menu.addEventListener('toggle',()=>$('more').setAttribute('aria-expanded',String(menu.open)));
matchMedia('(max-width:720px)').addEventListener('change',event=>{menu.open=!event.matches;});
$('navigation').onclick=event=>{
  if (matchMedia('(max-width:720px)').matches&&event.target.closest('a')) menu.open=false;
};
setupBackup(store,(update,stamp)=>commit(update,stamp,false),say);
try {
  state=await store.open();
  ready=true;
  status('已連接本機進度');
} catch (error) {
  status('本機進度無法讀取');
  say('本機進度無法讀取。'+error.message+'。可從備份面板匯出完整復原資料。');
}
routeFromHash();
