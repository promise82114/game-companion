import {createStore} from '../../shared/roadmap-store.js';
import {installUndo} from '../../shared/progress-undo.js';
import {chapters} from './world.js';
import {steps} from './route.js';
import {byId,fresh,isDone,nextStep,groups,storeConfig,value} from './model.js';
import {defaultRoute,h,makeViews,pages} from './views.js';
import {setupBackup} from './backup.js';

const $=id=>document.getElementById(id);
const main=$('main'), menu=$('menu'), nav=$('navigation'), status=$('save-status'), retry=$('retry');
const media=matchMedia('(max-width:720px)');
const initialFilters=page=>({
 query:'',status:page==='roadmap'?'all':'pending',priority:'all',category:'all',region:'all',gate:'all',period:'all',tier:'all',
});
const state={progress:fresh(),route:defaultRoute(location.hash),filters:initialFilters('home'),zoom:100,collectionDetails:new Map()};
state.filters=initialFilters(state.route.page);
state.filters.category=state.route.category??'all';
let ready=false,writing=false,retryEdit=null,opening=false,readToken=0;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const store=createStore(storeConfig,{clone:data=>structuredClone(data)},()=>{void refreshProgress();});

function say(message){status.textContent=message;}
function errorMessage(error){
 return error?.name==='QuotaExceededError'?'儲存空間不足。':error?.message||'本機資料庫目前不可用。';
}
function failure(error){
 say('儲存未完成。'+errorMessage(error)+' 可重試或匯出目前進度。');
 retry.hidden=false;
}
function readRoute(){
 const route=defaultRoute(location.hash);
 const previous=state.route;
 if(previous.page!==route.page||previous.scope!==route.scope)state.filters=initialFilters(route.page);
 if(previous.page!==route.page||previous.scope!==route.scope||previous.category!==route.category||previous.target!==route.target){
  state.collectionDetails.clear();
 }
 if(route.page==='collection'&&(route.category||previous.category))state.filters.category=route.category??'all';
 if(route.page==='map'&&previous.region!==route.region)state.zoom=100;
 state.route=route;
}
function buildNav(){
 const {page,scope,chapter}=state.route;
 const active=chapter??nextStep(state.progress,scope)?.chapterId??(scope==='base'?'r00':'d00');
 nav.innerHTML=Object.entries(pages).map(([id,label])=>{
  const link='<a href="#'+id+'" '+(page===id?'aria-current="page"':'')+'>'+h(label)+'</a>';
  if(id!=='roadmap'||page!=='roadmap')return link;
  const chaptersHtml=chapters.filter(row=>row.scope===scope).map(row=>{
   const task=steps.filter(step=>step.chapterId===row.id);
   return '<a href="#roadmap/'+row.id+'" '+(active===row.id?'aria-current="location"':'')+'>'+h(row.nameZh)+
    '<small>主線 '+task.filter(step=>isDone(state.progress,step.id)).length+'/'+task.length+'</small></a>';
  }).join('');
  return link+'<div class="chapter-nav">'+chaptersHtml+'</div>';
 }).join('');
}
function render({navigate=false,replaceFocused=false}={}){
 const active=document.activeElement;
 const control=main.contains(active)?{id:active.id,key:active.dataset.key,group:active.dataset.group,action:active.dataset.action,
  href:active.getAttribute('href'),mapMarker:!!active.closest('.map-collectible')}:{};
 const position=active.id==='query'?active.selectionStart:null;
 const visibleRows=[...main.querySelectorAll('.record[id]')].map(row=>row.id);
 const oldRow=active.closest?.('.record[id]')?.id;
 const detailStates=new Map([...main.querySelectorAll('details[data-detail]')].map(el=>[el.dataset.detail,el.open]));
 const detailKey=active.closest?.('details[data-detail]')?.dataset.detail;
 const oldMapScroll=main.querySelector('.map-overflow')?.scrollLeft??0;
 const collectionScrolls=new Map([...main.querySelectorAll('[data-collection-frame]')].map(el=>[el.dataset.collectionFrame,el.scrollTop]));
 const oldTop=scrollY;
 main.innerHTML=makeViews(state);
 if(!navigate){
  for(const detail of main.querySelectorAll('details[data-detail]')){
   if(detailStates.has(detail.dataset.detail))detail.open=detailStates.get(detail.dataset.detail);
  }
  const diagram=main.querySelector('.map-overflow');
  if(diagram)diagram.scrollLeft=oldMapScroll;
  for(const frame of main.querySelectorAll('[data-collection-frame]')){
   frame.scrollTop=collectionScrolls.get(frame.dataset.collectionFrame)??0;
  }
 }
 const navScroll=nav.parentElement.scrollTop;
 const navHref=nav.contains(active)?active.getAttribute('href'):null;
 buildNav();
 nav.parentElement.scrollTop=navScroll;
 if(navigate){
  const id=state.route.target??state.route.poi;
  const diagram=main.querySelector('.map-overflow');
  const pin=id&&byId.has(id)?diagram?.querySelector('[data-map-item="'+id+'"] input'):null;
  if(pin){
   pin.focus({preventScroll:true});
   pin.scrollIntoView({block:'nearest',inline:'center'});
   return;
  }
  const point=diagram?.querySelector('.map-node[aria-current="location"]');
  if(point){
   const bounds=diagram.getBoundingClientRect();
   const markerBounds=point.getBoundingClientRect();
   diagram.scrollLeft+=(markerBounds.left+markerBounds.width/2)-(bounds.left+bounds.width/2);
  }
  const target=id&&(byId.has(id)||id==='coverage'||(state.route.page==='roadmap'&&id.startsWith('route-')))?$(id):null;
  const landing=target??main.querySelector('h1');
  if(landing){landing.tabIndex=-1;landing.focus({preventScroll:true});landing.scrollIntoView({block:'start'});}
  return;
 }
 if(active===main)main.focus({preventScroll:true});
 const candidate=control.id?$(control.id):[...main.querySelectorAll('input[data-key],button[data-action],a[href],summary')].find(el=>{
  if(el.closest('details[data-detail]')?.dataset.detail!==detailKey||el.closest('.record[id]')?.id!==oldRow)return false;
  if(control.key)return el.dataset.key===control.key&&el.dataset.group===control.group&&!!el.closest('.map-collectible')===control.mapMarker;
  if(control.action)return el.dataset.action===control.action;
  if(control.href)return el.getAttribute('href')===control.href;
  return active.tagName==='SUMMARY'&&el.tagName==='SUMMARY';
 });
 let focus=candidate;
 if(!focus&&oldRow){
  const index=visibleRows.indexOf(oldRow);
  const neighbor=visibleRows.slice(index+1).find(id=>$(id))??visibleRows.slice(0,index).reverse().find(id=>$(id));
  focus=replaceFocused&&neighbor?$(neighbor).querySelector('input')??$(neighbor):$(oldRow)??$('status')??main;
 }
 if(!focus&&navHref)focus=[...nav.querySelectorAll('a')].find(el=>el.getAttribute('href')===navHref);
 focus?.focus({preventScroll:true});
 if(position!==null&&focus?.id==='query')focus.setSelectionRange(position,position);
 scrollTo(0,oldTop);
}
async function refreshProgress(){
 if(!ready||writing)return;
 const token=++readToken;
 try{
  const latest=await store.get();
  if(token!==readToken||latest.revision<=state.progress.revision||writing)return;
  state.progress=latest;
  if(!retryEdit)say('已更新此裝置的進度。');
  render();
 }catch(error){failure(error);}
}
async function open(){
 if(opening)return;
 opening=true;
 try{
  state.progress=await store.open();
  ready=true;
  say('已開啟此裝置的進度。');
  render();
  retry.hidden=true;
 }catch(error){failure(error);}
 finally{opening=false;}
}
const undo=installUndo(store,{
 groups,button:$('undo-last'),
 onError:error=>say(errorMessage(error)),
 onSuccess:message=>{say(message);void refreshProgress();},
});
setupBackup(store,()=>state.progress,()=>ready,saved=>{
 state.progress=saved;
 undo.clear();
 say('已匯入進度並保留匯入前原文。');
 render();
});
async function applyEdit(edit){
 if(writing)return;
 if(!ready){retryEdit=edit;failure(Error('資料庫尚未開啟。'));render();return;}
 writing=true;
 const editRoute=state.route;
 try{
  const saved=await store.update(current=>{
   if(!same(value(current,edit.group,edit.key),edit.before))
    throw Error('另一個分頁已變更同一項目。請核對新的狀態後再編輯。');
   if(edit.after===false||edit.after===0)delete current[edit.group][edit.key];
   else current[edit.group][edit.key]=edit.after;
   return current;
  });
  state.progress=saved;
  retryEdit=null;
  retry.hidden=true;
  const onMap=editRoute.page==='map'&&main.querySelector('[data-map-item="'+edit.key+'"]');
  if(state.route===editRoute&&state.filters.status==='pending'&&state.route.target===edit.key&&!onMap&&isDone(saved,edit.key)){
   state.route.target=null;
   const parts=location.hash.split('/');
   if(parts.at(-1)===edit.key)history.replaceState(null,'',parts.slice(0,-1).join('/'));
  }
  say('已儲存到這台裝置。');
  render({replaceFocused:true});
 }catch(error){
  retryEdit=error.message.includes('另一個分頁')?null:edit;
  failure(error);
  if(!retryEdit)retry.hidden=true;
  render();
 }finally{
  writing=false;
  void refreshProgress();
 }
}
retry.onclick=async()=>{
 if(!ready)await open();
 if(retryEdit&&ready)await applyEdit(retryEdit);
 else if(ready){await refreshProgress();retry.hidden=true;}
};
function search(event){
 if(event.target.id==='query'&&!event.isComposing){
  state.filters.query=event.target.value;
  render();
 }
}
main.addEventListener('input',search);
main.addEventListener('compositionend',search);
main.addEventListener('change',event=>{
 const input=event.target;
 const {group,key}=input.dataset;
 if(group&&key&&input.type==='checkbox'){
  if(writing){render();return;}
  if(group==='buildings'){
   const row=byId.get(key);
   const buildingId=row.buildingId??row.id;
   const level=row.level??row.minimum;
   const before=value(state.progress,group,buildingId);
   const after=input.checked?Math.max(before??0,level):level-1;
   void applyEdit({group,key:buildingId,before,after});
  }else{
   void applyEdit({group,key,before:value(state.progress,group,key),after:input.checked});
  }
  return;
 }
 if(input.id==='chapter'){location.hash='roadmap/'+input.value;return;}
 if(input.id==='roadmap-section'){
  const chapter=$('chapter').value;
  location.hash='roadmap/'+chapter+(input.value?'/'+input.value:'');
  return;
 }
 if(input.id==='collection-category'){
  const category=input.value==='all'?'':'/'+input.value;
  location.hash='collection/'+state.route.scope+category;
  return;
 }
 if(input.id==='map-region'){location.hash=input.value==='world'?'map':'map/'+input.value;return;}
 if(Object.hasOwn(state.filters,input.id)){
  state.filters[input.id]=input.value;
  render();
 }
});
main.addEventListener('click',event=>{
 const button=event.target.closest('[data-action]');
 if(!button)return;
 const action=button.dataset.action;
 if(action==='collection-detail'){
  state.collectionDetails.set(button.dataset.collectionKey,button.getAttribute('aria-expanded')==='false');
 }
 if(action==='reset-filters'||action==='show-all'){
  state.filters=initialFilters(state.route.page);
  state.filters.category=state.route.category??'all';
  if(action==='show-all')state.filters.status='all';
 }
 if(action==='clear-target'){
  const parts=location.hash.split('/');
  if(parts.at(-1)===state.route.target)history.replaceState(null,'',parts.slice(0,-1).join('/')||'#home');
  state.route.target=null;
 }
 if(action==='zoom-in')state.zoom=Math.min(180,state.zoom+20);
 if(action==='zoom-out')state.zoom=Math.max(80,state.zoom-20);
 if(action==='zoom-reset')state.zoom=100;
 render();
});
function resizeMenu(){menu.open=!media.matches;}
media.addEventListener('change',resizeMenu);
resizeMenu();
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus();});
nav.addEventListener('click',event=>{
 if(media.matches&&event.target.closest('a'))menu.open=false;
});
window.addEventListener('hashchange',()=>{
 readRoute();
 render({navigate:true});
});
window.addEventListener('focus',()=>{void refreshProgress();});
render();
await open();
if(location.hash)render({navigate:true});
