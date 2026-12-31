import {createStore} from '../../shared/roadmap-store.js';
import {setupBackup} from './backup.js';
import {applyChanges,byId,done,fresh,keyFor,revert,same,storagePrefix,storeConfig} from './model.js';
import {categories} from './collection.js';
import {chapters,modes,stepById} from './route.js';
import {h,listResults,pages,view} from './views.js';

const $=id=>document.getElementById(id);
const main=$('main'), nav=$('navigation'), menu=$('menu'), retry=$('retry'), undo=$('undo-last');
const narrow=matchMedia('(max-width:720px)');
const filters=()=>({query:'',status:'pending',edition:'all',tier:'all',mode:'all',category:'mounts'});
const state={
 data:fresh(),mode:'storied',activeMode:'storied',world:null,open:new Map(),filters:filters(),listNotice:'',ready:false,undo:null,
 pickWorld(mode){
  const match=state.data.worlds[preferred[mode]];
  if(match?.mode===mode)return preferred[mode];
  return Object.keys(state.data.worlds).find(id=>state.data.worlds[id].mode===mode&&!state.data.worlds[id].archived);
 },
};
let preferred={};
try{
 const reading=JSON.parse(sessionStorage.getItem(storagePrefix+'reading')??'{}');
 preferred=Object.fromEntries(Object.keys(modes).filter(mode=>typeof reading?.preferred?.[mode]==='string')
  .map(mode=>[mode,reading.preferred[mode]]));
 if(Object.hasOwn(modes,reading?.mode))state.mode=reading.mode;
 if(Object.hasOwn(modes,reading?.activeMode))state.activeMode=reading.activeMode;
}catch{ /* Session selection is optional. */ }
let busy=false,opening=false,retryAction=null,composing=false,repaintLater=false;
const say=message=>{$('save-status').textContent=message;};
const store=createStore(storeConfig,{clone:data=>structuredClone(data)},()=>{void refresh();});

function selectWorld(id){
 const world=state.data.worlds[id];
 if(!world)return;
 state.mode=world.mode;
 state.activeMode=world.mode;
 preferred[world.mode]=id;
 rememberReading();
}
function rememberReading(){
 try{sessionStorage.setItem(storagePrefix+'reading',JSON.stringify({mode:state.mode,activeMode:state.activeMode,preferred}));}catch{ /* Keep selection for this page. */ }
}
function resolveWorld(){
 state.world=state.pickWorld(state.mode);
}
function readRoute(){
 const [requested='',parent='',child='']=location.hash.replace(/^#\/?/,'').split('/');
 const page=Object.hasOwn(pages,requested)?requested:'home';
 const chapter=page==='roadmap'?(Object.hasOwn(chapters,parent)?parent:'opening'):null;
 const candidate=chapter?stepById.get(child):stepById.get(parent);
 let target='';
 if(chapter&&candidate?.chapter===chapter)target=candidate.id;
 if(page==='multiplayer'&&candidate?.chapter==='multiplayer')target=candidate.id;
 if(page==='tactics'&&['launcher','units','buildings','resources'].includes(parent))target=parent;
 if(state.route?.page!==page||state.route?.chapter!==chapter){
  state.filters=filters();
  state.open.clear();
  state.listNotice='';
 }
 if(page==='trophies'){
  state.filters.edition=['base','update'].includes(parent)?parent:'all';
  state.filters.status='pending';
  state.filters.query='';
 }
 if(page==='collections'){
  state.filters.category=Object.hasOwn(categories,parent)?parent:'mounts';
  state.filters.status='pending';
  state.filters.query='';
 }
 if(chapter)state.mode=chapters[chapter].mode;
 if(page==='home')state.mode=state.activeMode;
 if(target)state.open.delete(target);
 state.route={page,chapter,target};
 resolveWorld();
}
function links(){
 const {page,chapter}=state.route;
 return Object.entries(pages).map(([key,label])=>{
  const pageLink='<a href="#/'+(key==='home'?'':key==='roadmap'?'roadmap/opening':key)+'"'+
   (key===page?' aria-current="page"':'')+'>'+h(label)+'</a>';
  return key==='roadmap'?pageLink+'<div class="side-chapters">'+Object.entries(chapters).map(([id,record])=>
   '<a href="#/roadmap/'+id+'"'+(chapter===id?' aria-current="location"':'')+'>'+h(record.zh)+'</a>').join('')+'</div>':pageLink;
 }).join('');
}
const focusedKey=el=>[el.id,el.dataset.row,el.dataset.group,el.dataset.detailButton,el.dataset.criterion,el.getAttribute('href')].join('|');
function paint({navigate=false,keepScroll=true,focusRow}={}){
 const active=document.activeElement,within=main.contains(active);
 const focusedTarget=within&&active.id===state.route.target?active.id:null;
 const beforeRow=focusRow??active.closest?.('.record')?.id;
 const beforeRows=[...main.querySelectorAll('#results .record')].map(row=>row.id);
 const index=beforeRows.indexOf(beforeRow);
 const control=within?focusedKey(active):null;
 const top=scrollY, frame=main.querySelector('.scroll-frame')?.scrollTop??0;
 const criteria=new Map([...main.querySelectorAll('[data-criterion]')].map(input=>[
  input.dataset.criterion,input.type==='checkbox'?input.checked:input.value,
 ]));
 const typedWorldNames=new Map([...main.querySelectorAll('input[name="world-name"]')].filter(input=>input.value!==input.defaultValue)
  .map(input=>[input.form.dataset.worldForm??'create',input.value]));
 main.innerHTML=view(state);
 if(navigate){
  nav.innerHTML=links();
  const landing=$(state.route.target)||main.querySelector('h1');
  landing.tabIndex=-1;
  landing.focus({preventScroll:true});
  if(state.route.target)landing.scrollIntoView({block:'start'});
  else scrollTo(0,0);
  return;
 }
 for(const field of main.querySelectorAll('fieldset[data-checks]')){
  for(const input of field.querySelectorAll('[data-criterion]')){
   if(input.type==='checkbox')input.checked=criteria.get(input.dataset.criterion)??false;
   else input.value=criteria.get(input.dataset.criterion)??'';
  }
  checkSetup(field);
 }
 for(const input of main.querySelectorAll('input[name="world-name"]')){
  const draft=typedWorldNames.get(input.form.dataset.worldForm??'create');
  if(draft!==undefined)input.value=draft;
 }
 const newFrame=main.querySelector('.scroll-frame');
 if(newFrame)newFrame.scrollTop=frame;
 let focusable;
 if(beforeRow&&focusRow)focusable=$(beforeRow)?.querySelector('input');
 if(!focusable&&focusedTarget){
  focusable=$(focusedTarget);
  if(focusable)focusable.tabIndex=-1;
 }
 if(within&&!focusable){
  const scope=beforeRow?$(beforeRow):main;
  focusable=[...scope?.querySelectorAll('input,select,button,a[href]')??[]].find(el=>focusedKey(el)===control);
 }
 if(!focusable&&index>=0){
  const available=beforeRows.slice(index+1).concat(beforeRows.slice(0,index).reverse());
  focusable=available.map(id=>$(id)?.querySelector('input')).find(Boolean)||$('results-caption');
 }
 focusable?.focus({preventScroll:true});
 if(keepScroll)scrollTo(0,top);
 const rect=focusable?.getBoundingClientRect();
 if(rect&&(rect.bottom<0||rect.top>=innerHeight))focusable.scrollIntoView({block:'nearest'});
}
function rerender(){
 resolveWorld();
 undo.hidden=!state.undo;
 if(composing){repaintLater=true;return;}
 paint();
}
function resultPaint(){
 const results=$('results');
 if(results)results.innerHTML=listResults(state);
}
async function refresh(){
 if(!state.ready)return;
 try{
  const data=await store.get();
  if(data.revision<=state.data.revision)return;
  state.data=data;
  rerender();
 }catch(error){
  if(!busy)failure(error,open);
 }
}
function failure(error,action){
 retryAction=action;
 retry.hidden=!action;
 say('未能保存或讀取進度。'+(error?.name==='QuotaExceededError'?'儲存空間不足。':error?.message??'請重試。'));
}
function clearFailure(){retryAction=null;retry.hidden=true;}
async function open(){
 if(opening)return;
 opening=true;
 try{
  state.data=await store.open();
  state.ready=true;
  clearFailure();
  say('本機進度已就緒');
  rerender();
 }catch(error){failure(error,open);}
 finally{opening=false;}
}
function afterMutation(data,message){
 if(data.revision>=state.data.revision)state.data=data;
 clearFailure();
 say(message);
 state.listNotice=message;
}
async function commit(group,key,makeValue,message,{onSuccess,focusRow}={}){
 if(busy||!state.ready)return;
 busy=true;
 let change;
 let intended;
 try{
  const saved=await store.update(current=>{
   const before=Object.hasOwn(current[group],key)?current[group][key]:undefined;
   const after=makeValue(before);
   change={group,key,before,after};
   intended=after;
   return same(before,after)?current:applyChanges(current,[change]);
  });
  if(!same(change.before,change.after))state.undo={changes:[change],revision:saved.revision,focusRow};
  afterMutation(saved,message);
  onSuccess?.();
  rerender();
 }catch(error){
  const command=()=>commit(group,key,before=>{
   if(change&&!same(before,change.before))throw Error('原紀錄已更新，請回原處重新選擇。');
   return change?intended:makeValue(before);
  },message,{onSuccess,focusRow});
  failure(error,error?.message==='原紀錄已更新，請回原處重新選擇。'?null:command);
  if(focusRow)paint({focusRow});
 }finally{busy=false;}
}
async function undoAction(){
 if(!state.undo||busy)return;
 busy=true;
 const entry=state.undo;
 try{
  const saved=await store.update(data=>revert(data,entry));
  afterMutation(saved,'已撤銷上一步。');
  state.undo=null;
  undo.hidden=true;
  paint({focusRow:entry.focusRow});
 }catch(error){
  const conflict=error.message.startsWith('相同紀錄');
  if(conflict){state.undo=null;undo.hidden=true;state.listNotice='相同紀錄已再次變更，請回原處核對。';paint();}
  failure(error,conflict?null:undoAction);
 }finally{busy=false;}
}
function checkSetup(field){
 const control=key=>field.querySelector('[data-criterion="'+key+'"]');
 const checked=key=>control(key).checked;
 const amount=key=>control(key).validity.valid?control(key).valueAsNumber:NaN;
 const campaign=field.dataset.checks==='campaign';
 const labels=campaign
  ?[['擊退盃',amount('knockback')>=200],['鞘翅盃',amount('gravity')<=60&&checked('jump')]]
  :[['禁牆門盃',checked('players')&&checked('walls')&&checked('gates')],
    ['科技起步盃',checked('players')&&checked('tech')&&field.querySelectorAll('[data-resource]:checked').length>=2]];
 field.querySelector('output').textContent=labels.map(([label,met])=>label+' '+(met?'已核對設定':'待核對設定')).join(' · ');
}
main.addEventListener('compositionstart',()=>{composing=true;});
main.addEventListener('compositionend',event=>{
 composing=false;
 if(event.target.id==='query'){state.filters.query=event.target.value;resultPaint();}
 if(repaintLater){repaintLater=false;rerender();}
});
main.addEventListener('input',event=>{
 if(event.target.dataset.criterion)checkSetup(event.target.closest('fieldset'));
 if(event.target.id==='query'&&!event.isComposing&&!composing){
  state.filters.query=event.target.value;
  state.listNotice='';
  resultPaint();
 }
});
main.addEventListener('change',event=>{
 const el=event.target;
 if(el.dataset.criterion){checkSetup(el.closest('fieldset'));return;}
 if(el.id==='world-control'){
  selectWorld(el.value);state.listNotice='';rerender();return;
 }
 if(el.matches('select')&&Object.hasOwn(state.filters,el.id)){
  state.filters[el.id]=el.value;state.listNotice='';resultPaint();return;
 }
 if(!el.dataset.row)return;
 const {row:id,group,world}=el.dataset;
 const row={...byId.get(id),group};
 const target=el.checked;
 el.checked=done(state.data,row,world);
 if(group==='steps')state.open.delete(id);
 else if(state.route.chapter||state.route.page==='multiplayer'){
  const enclosing=el.closest('.stage');
  if(enclosing&&!target)state.open.delete(enclosing.id);
 }
 const label=group==='trophies'?(target?'已確認跳盃':'已取消跳盃勾選'):
  (target?'已勾選':'已取消勾選');
 void commit(group,keyFor(row,world),()=>target,label+' · '+row.zh,{focusRow:el.closest('.record')?.id});
});
main.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const detail=button.dataset.detailButton;
 if(detail){
  const open=button.getAttribute('aria-expanded')!=='true';
  const panel=$(button.getAttribute('aria-controls'));
  panel.hidden=!open;
  button.setAttribute('aria-expanded',String(open));
  if(button.classList.contains('toggle'))button.textContent=open?'收合':'展開';
  state.open.set(detail,open);
 }
 const id=button.dataset.worldId;
 if(button.dataset.action==='archive'){
  const archived=!state.data.worlds[id].archived;
  void commit('worlds',id,world=>({...world,archived}),archived?'已封存世界。':'已解除封存。');
 }
 if(button.dataset.action==='open-world'){
  selectWorld(id);
  location.hash='#/roadmap/'+Object.keys(chapters).find(chapter=>chapters[chapter].mode===state.mode);
 }
 if(button.dataset.action==='undo')void undoAction();
});
main.addEventListener('submit',event=>{
 const form=event.target;
 if(form.id!=='world-form'&&!form.dataset.worldForm)return;
 event.preventDefault();
 const name=new FormData(form).get('world-name').trim();
 if(!name){say('請輸入世界名稱。');return;}
 const id=form.dataset.worldForm??'w-'+crypto.randomUUID();
 if(form.dataset.worldForm){
  void commit('worlds',id,world=>({...world,name}),'已更新世界名稱。',{onSuccess:()=>{form.elements['world-name'].defaultValue=name;}});
 }else{
  const mode=$('world-mode').value;
  void commit('worlds',id,()=>({name,mode,archived:false}),'已新增戰役世界。',{onSuccess:()=>{selectWorld(id);form.reset();}});
 }
});
function syncMenu(){
 menu.open=!narrow.matches;
}
narrow.addEventListener('change',syncMenu);
nav.addEventListener('click',event=>{if(narrow.matches&&event.target.closest('a'))menu.open=false;});
main.addEventListener('click',event=>{
 const anchor=event.target.closest('a[href^="#/"]');
 if(!anchor||anchor.hash!==location.hash)return;
 event.preventDefault();
 readRoute();
 paint({navigate:true});
});
window.addEventListener('hashchange',()=>{
 composing=false;
 repaintLater=false;
 readRoute();
 rememberReading();
 paint({navigate:true});
});
window.addEventListener('pageshow',()=>{void refresh();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh();});
retry.onclick=()=>retryAction?.();
undo.onclick=()=>{void undoAction();};
setupBackup(store,()=>state.data,()=>state.ready,data=>{afterMutation(data,'已套用選定的匯入差異。');rerender();});
readRoute();
syncMenu();
paint({navigate:true});
void open();
