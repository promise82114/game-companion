import {createStore} from '../../shared/roadmap-store.js';
import data from './catalog.js';
import {applyEdits,diff,fresh,gameId,keyFor,prefix,progress,revert,stageIds,validateProgress} from './model.js';
import {home,link,mapView,missions,planner,roadmap,sources,titles,trophies} from './views.js';
import {setupBackup} from './backup.js';
import {addRoomPlayer,setRoomAttendance,setRoomObtained,setRoomTeam} from './room-model.js';
import {room} from './room.js';

const $=id=>document.getElementById(id);
const main=$('main'), menu=$('menu');
const stageShortcuts=$('roadmap-shortcuts');
stageShortcuts.innerHTML=data.stages.map(stage=>'<li>'+link('roadmap',stage.title,stage.id)+'</li>').join('');
const pages={home,roadmap,trophies,planner,maps:mapView,room,missions,sources};
const retiredRoutes={weekly:'t-keep-on-keeping-on',custom:'t-fight-everywhere'};
const newView=(target,page)=>({target,query:'',status:['planner','maps','room'].includes(page)?'all':'open',category:'',
  roadStage:'',roomPlayer:'',openStages:new Map(),openDetails:new Map()});
const historyEntries=[];
let state=fresh(), route='home', view=newView(''), ready=false, saving=false, pendingRefresh=false;
let retry=null, draggedPlayer='';
const store=createStore({gameId,storagePrefix:prefix,fresh,validateProgress,exportSyncState:false}, {clone:value=>structuredClone(value)}, ()=>refresh());

function say(message,again=null){
  retry=again;
  $('notice-text').textContent=message;
  $('retry').hidden=!retry;
  $('undo').hidden=!historyEntries.length;
  $('notice').hidden=false;
}
function saveStatus(text='已儲存到這台裝置'){$('save-status').textContent=text;}
$('dismiss').onclick=()=>{$('notice').hidden=true;};
$('retry').onclick=()=>retry?.();
$('undo').onclick=async()=>{
  const entry=historyEntries.at(-1);
  if(!entry||saving)return;
  await run(async()=>{
    const newState=await store.update(current=>revert(current,entry.edits,entry.revision));
    historyEntries.pop();
    // A preceding edit to the same key can now be undone against the new revision.
    for(const change of entry.edits){
      const previous=historyEntries.findLast(item=>item.edits.some(edit=>keyFor(edit.group,edit.id)===keyFor(change.group,change.id)));
      if(previous){
        const edit=previous.edits.find(edit=>edit.group===change.group&&edit.id===change.id);
        if((edit.undoRevision??previous.revision)===change.beforeRevision) edit.undoRevision=newState.revision;
      }
    }
    state=newState;
    if(route==='roadmap')for(const {group,id} of entry.edits){
      if(group==='steps')view.openStages.delete(id);
      else view.openDetails.delete(id);
    }
    say('已撤銷上一步。');
    render(true);
  });
};

function identity(element){
  if(!element||!main.contains(element))return null;
  for(const key of ['check','view','action','team','field']){
    if(element.dataset[key])return {key,value:element.dataset[key],id:element.dataset.id};
  }
  return null;
}
function render(preserve=false,{resetTable=false,pinFocus=false}={}){
  draggedPlayer='';
  const focused=document.activeElement, marker=preserve?identity(focused):null;
  const oldChecks=marker?.key==='check'?[...main.querySelectorAll('[data-check="'+marker.value+'"]:not(:disabled)')]:[];
  const oldIndex=oldChecks.indexOf(focused);
  const rosterDraft=preserve?$('room-name')?.value:undefined;
  const selection=focused?.type==='search'?[focused.selectionStart,focused.selectionEnd]:null;
  let top=window.scrollY;
  const focusTop=pinFocus&&marker?focused.getBoundingClientRect().top:null;
  const tableTop=resetTable?0:main.querySelector('.trophy-frame')?.scrollTop;
  main.innerHTML=pages[route](state,view);
  if(rosterDraft!==undefined&&$('room-name'))$('room-name').value=rosterDraft;
  stageShortcuts.hidden=route!=='roadmap';
  for(const a of $('navigation').querySelectorAll('a')){
    if(a.hash==='#'+route)a.setAttribute('aria-current','page');
    else if(route==='roadmap'&&a.hash==='#roadmap/'+view.roadStage)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  if(!preserve)return;
  const table=main.querySelector('.trophy-frame');
  if(table&&tableTop!==undefined)table.scrollTop=tableTop;
  if(marker){
    const matches=[...main.querySelectorAll('[data-'+marker.key+']')];
    const match=matches.find(el=>el.dataset[marker.key]===marker.value&&el.dataset.id===marker.id);
    const similar=matches.filter(el=>el.dataset[marker.key]===marker.value&&!el.disabled);
    const next=match&&!match.disabled&&match.getClientRects().length?match:
      similar[Math.min(oldIndex,similar.length-1)]||main.querySelector('[data-view="status"], [data-view="query"]')||main;
    next.focus({preventScroll:true});
    if(focusTop!==null)top=window.scrollY+next.getBoundingClientRect().top-focusTop;
    if(selection&&next.type==='search')next.setSelectionRange(...selection);
  }
  window.scrollTo({top,behavior:'instant'});
}
function focusStage(id){
  const stage=document.getElementById(id);
  stage.scrollIntoView();
  stage.querySelector('.stage-toggle').focus({preventScroll:true});
}
function readRoute(initial=false){
  let [page,target='']=location.hash.slice(1).split('/');
  if(Object.hasOwn(retiredRoutes,page)){
    target=retiredRoutes[page];
    page='trophies';
    window.history.replaceState(null,'','#trophies/'+target);
  }
  const next=Object.hasOwn(pages,page)?page:'home';
  let id='';
  try{id=decodeURIComponent(target);}catch{}
  if(next==='roadmap'&&id==='R00'){
    id='R01';
    window.history.replaceState(null,'','#roadmap/'+id);
  }
  if(next!==route||initial||id!==view.target){
    const keepMapStatus=!initial&&next==='maps'&&route==='maps';
    const previousStatus=view.status;
    view=newView(id,next);
    if(keepMapStatus)view.status=previousStatus;
  }
  route=next;
  if(route==='roadmap'){
    view.roadStage=stageIds.has(id)?id:data.stages.find(stage=>!state.steps[stage.id])?.id??data.stages.at(-1).id;
    if(stageIds.has(id))view.openStages.set(id,true);
  }
  if(matchMedia('(max-width:720px)').matches)menu.open=false;
  render();
  if(route==='roadmap'&&stageIds.has(id)) {
    focusStage(id);
  }else{
    window.scrollTo({top:0,behavior:'instant'});
    if(!initial)main.focus({preventScroll:true});
    const achievement=route==='planner'?document.getElementById(view.target):null;
    if(achievement?.matches('.trophy-record')){
      achievement.querySelector('[data-check="achievements"]').focus({preventScroll:true});
      achievement.scrollIntoView({block:'nearest'});
    }
    const mapHeading=route==='maps'&&view.target?document.getElementById('map-'+view.target)?.querySelector('th'):null;
    if(mapHeading){
      mapHeading.focus({preventScroll:true});
      mapHeading.scrollIntoView({block:'start'});
    }
  }
  document.title=titles[route]+'｜猛獸派對 PS5 攻略';
}
addEventListener('hashchange',()=>readRoute());
matchMedia('(max-width:720px)').addEventListener('change',()=>render(true));
document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();};
$('navigation').addEventListener('click',event=>{
  const anchor=event.target.closest('a');
  if(anchor?.hash!==location.hash)return;
  if(matchMedia('(max-width:720px)').matches)menu.open=false;
  if(stageShortcuts.contains(anchor))focusStage(view.roadStage);
});

async function refresh(){
  if(!ready)return;
  if(saving){pendingRefresh=true;return;}
  try{
    const next=await store.get();
    if(next.revision>state.revision){
      state=next;
      render(true);
      saveStatus('已同步此瀏覽器的其他分頁');
    }
  }catch(error){say('讀取本機進度失敗。'+error.message);}
}
async function run(write,again=null){
  if(!ready){say('本機進度無法開啟。可在備份面板嘗試匯出復原資料，或重新載入。');render(true);return;}
  if(saving){say('正在儲存，請稍後重試這項操作。');render(true);return;}
  saving=true;
  saveStatus('正在儲存…');
  try{await write();saveStatus();}
  catch(error){
    const conflict=error.message.includes('後續')||error.message.includes('其他分頁')||error.message.includes('預覽');
    say('未儲存。'+error.message,conflict?null:again);
    saveStatus('變更尚未儲存');
    render(true);
  }finally{
    saving=false;
    if(pendingRefresh){pendingRefresh=false;await refresh();}
  }
}
async function edit(mutate,base=state,{onSaved}={}){
  let edits;
  try{
    const next=structuredClone(base);
    mutate(next);
    edits=diff(base,next).map(change=>({...change,beforeRevision:base.keyRevision[keyFor(change.group,change.id)]}));
  }catch(error){
    say(error.message);
    render(true);
    return;
  }
  if(!edits.length)return;
  const write=async()=>{
    const result=await store.update(current=>{
      for(const {group,id} of edits){
        const key=keyFor(group,id);
        if(current.keyRevision[key]!==base.keyRevision[key]) throw Error('這項紀錄已在其他分頁或後續操作更新，請重新核對。');
      }
      return applyEdits(current,edits);
    });
    historyEntries.push({edits,revision:result.revision});
    if(historyEntries.length>30)historyEntries.shift();
    state=result;
    onSaved?.();
    say('已儲存。');
    render(true);
  };
  await run(write,()=>run(write));
}

function patchAchievement(state,id,patch){
  state.achievements[id]={...progress(state,id),...patch};
}
function resetView(){
  const target=route==='maps'?view.target:'';
  view=newView(target,route);
  if(route!=='maps'&&location.hash.includes('/'))location.hash=route;
  else render(true,{resetTable:true});
}
document.addEventListener('submit',event=>{
  const roster=event.target.closest('[data-form="room-player"]');
  if(roster){
    event.preventDefault();
    const nickname=roster.elements.namedItem('name').value;
    const id='room-player:'+crypto.randomUUID();
    edit(next=>addRoomPlayer(next,id,nickname),state,{onSaved:()=>{
      const input=$('room-name');
      if(input?.value===nickname)input.value='';
    }});
    return;
  }
  const form=event.target.closest('[data-form="profile"]');
  if(!form)return;
  event.preventDefault();
  const fields=new FormData(form);
  edit(next=>{next.settings.profile={...next.settings.profile,goalMode:fields.get('goalMode')};});
});

function filters(input){
  if(route==='maps'&&input.dataset.view==='map'){
    location.hash=input.value?'maps/'+input.value:'maps';
    return;
  }
  if(route==='room'&&input.dataset.view==='roomMap'){
    view.target=input.value;
    window.history.replaceState(null,'','#room/'+encodeURIComponent(input.value));
    render(true);
    return;
  }
  view[input.dataset.view]=input.value;
  if(view.target&&(['trophies','planner'].includes(route)||(route==='maps'&&input.dataset.view==='query'))){
    view.target='';
    window.history.replaceState(null,'','#'+route);
  }
  render(true,{resetTable:true});
}
main.addEventListener('input',event=>{
  if(event.target.matches('[type=search][data-view]')&&!event.isComposing)filters(event.target);
});
main.addEventListener('compositionend',event=>{
  if(event.target.matches('[type=search][data-view]'))filters(event.target);
});
const checkActions={
  achievements(next,id,value){patchAchievement(next,id,{obtained:value});},
  steps(next,id,value){next.steps[id]=value;},
  trophies(next,id,value){next.trophies[id]=value;},
  'room-attendance':setRoomAttendance,
  'room-achievements'(next,id,value){
    const [player,achievement]=id.split('|');
    setRoomObtained(next,player,achievement,value);
  }
};
const moveRoomPlayer=(id,team)=>edit(next=>setRoomTeam(next,id,team));
main.addEventListener('change',event=>{
  const input=event.target;
  if(input.matches('select[data-view]'))filters(input);
  if(input.dataset.team==='room')moveRoomPlayer(input.dataset.id,input.value);
  if(input.dataset.check){
    const {check,id}=input.dataset,value=input.checked;
    const activeView=view;
    edit(next=>checkActions[check](next,id,value),state,{
      onSaved:()=> {
        if(check==='steps')activeView.openStages.set(id,!value);
        else if(activeView.roadStage)activeView.openDetails.delete(id);
      }
    });
  }
});

main.addEventListener('dragstart',event=>{
  const player=event.target.closest('[data-room-player]');
  if(!player)return;
  draggedPlayer=player.dataset.roomPlayer;
  event.dataTransfer.effectAllowed='move';
  event.dataTransfer.setData('text/plain',player.querySelector('strong').textContent);
});
main.addEventListener('dragover',event=>{
  const team=event.target.closest('[data-drop-team]');
  if(!draggedPlayer||!team)return;
  event.preventDefault();
  event.dataTransfer.dropEffect='move';
  team.dataset.dropActive='';
});
main.addEventListener('dragleave',event=>{
  const team=event.target.closest('[data-drop-team]');
  if(team&&!team.contains(event.relatedTarget))delete team.dataset.dropActive;
});
main.addEventListener('drop',event=>{
  const team=event.target.closest('[data-drop-team]');
  if(!draggedPlayer||!team)return;
  event.preventDefault();
  delete team.dataset.dropActive;
  const player=draggedPlayer;
  draggedPlayer='';
  moveRoomPlayer(player,team.dataset.dropTeam);
});
main.addEventListener('dragend',()=>{
  draggedPlayer='';
  for(const team of main.querySelectorAll('[data-drop-active]'))delete team.dataset.dropActive;
});

const actions={
  clear:resetView,
  'show-done'(){view.status='done';render(true,{resetTable:true});},
  'trophy-detail'(id,button){
    const open=button.getAttribute('aria-expanded')!=='true';
    view.openDetails.set(id,open);
    button.setAttribute('aria-expanded',String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden=!open;
  },
  'stage-detail'(id,button){
    const open=button.getAttribute('aria-expanded')!=='true';
    if(open&&view.roadStage!==id){
      view.openStages.delete(view.roadStage);
      view.roadStage=id;
      view.target=id;
      window.history.replaceState(null,'','#roadmap/'+id);
    }
    view.openStages.set(id,open);
    button.focus({preventScroll:true});
    render(true,{pinFocus:true});
  }
};
document.addEventListener('click',event=>{
  const target=event.target.closest('[data-action]');
  if(target&&Object.hasOwn(actions,target.dataset.action))actions[target.dataset.action](target.dataset.id,target);
});

setupBackup(store,message=>{
  historyEntries.length=0;
  say(message);
  refresh();
});
try{
  state=await store.open();
  ready=true;
  saveStatus();
}catch(error){saveStatus('本機資料無法讀取');say(error.message);}
readRoute(true);
