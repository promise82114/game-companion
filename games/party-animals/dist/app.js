import catalog from './catalog.js';
import {createStore} from '../../shared/roadmap-store.js';
import {achievements,applyEdits,assign,candidates,collectionFields,diff,eligibility,fresh,gameId,keyFor,localFields,mapKey,
  prefix,progress,recommend,revert,settings,validateProgress,xpFields} from './model.js';
import {button,h,home,mapView,missions,num,planner,roadmap,recommendationPreview,
  selectField,sources,textField,titles,trophies} from './views.js';
import {custom,customForm,settingsEdits,taskForm,weekForm,weekly} from './trackers.js';
import {setupBackup} from './backup.js';

const $=id=>document.getElementById(id);
const main=$('main'), menu=$('menu'), tool=$('tool-dialog'), toolBody=$('tool-body');
const pages={home,roadmap,trophies,planner,maps:mapView,weekly,custom,missions,sources};
const newView=target=>({target,query:'',status:'open',category:'',planFilter:'',vote:['','',''],closedStages:new Set(),openStages:new Set(),overviewOpen:null});
const historyEntries=[];
let state=fresh(), route='home', view=newView(''), ready=false, saving=false, pendingRefresh=false;
let toolModel=null, retry=null;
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
    say('已撤銷上一步。');
    render(true);
  });
};

function identity(element){
  if(!element||!main.contains(element))return null;
  for(const key of ['check','counter','view','action']){
    if(element.dataset[key])return {key,value:element.dataset[key],id:element.dataset.id};
  }
  return null;
}
function render(preserve=false){
  const focused=document.activeElement, marker=preserve?identity(focused):null;
  const oldChecks=marker?.key==='check'?[...main.querySelectorAll('[data-check="'+marker.value+'"]:not(:disabled)')]:[];
  const oldIndex=oldChecks.indexOf(focused);
  const selection=focused?.type==='search'?[focused.selectionStart,focused.selectionEnd]:null;
  const top=window.scrollY;
  main.innerHTML=pages[route](state,view);
  for(const a of $('navigation').querySelectorAll('a')){
    if(a.hash==='#'+route)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  if(!preserve)return;
  if(marker){
    const matches=[...main.querySelectorAll('[data-'+marker.key+']')];
    const match=matches.find(el=>el.dataset[marker.key]===marker.value&&el.dataset.id===marker.id);
    const similar=matches.filter(el=>el.dataset[marker.key]===marker.value&&!el.disabled);
    const fallback=marker.value==='steps'?document.getElementById(marker.id)?.querySelector('summary'):null;
    const next=match&&!match.disabled&&match.getClientRects().length?match:fallback||
      similar[Math.min(oldIndex,similar.length-1)]||main.querySelector('[data-view="status"], [data-view="query"]')||main;
    next.focus({preventScroll:true});
    if(selection&&next.type==='search')next.setSelectionRange(...selection);
  }
  window.scrollTo({top,behavior:'instant'});
}
function readRoute(initial=false){
  const [page,target='']=location.hash.slice(1).split('/');
  const next=Object.hasOwn(pages,page)?page:'home';
  let id='';
  try{id=decodeURIComponent(target);}catch{}
  if(next!==route||initial) view=newView(id);
  else if(id!==view.target){
    if(next==='trophies'||next==='planner')view=newView(id);
    else view.target=id;
  }
  route=next;
  render();
  const destination=route==='roadmap'?document.getElementById(view.target):null;
  if(destination) {
    destination.open=true;
    destination.scrollIntoView();
    destination.querySelector('summary').focus({preventScroll:true});
  }else{
    window.scrollTo({top:0,behavior:'instant'});
    if(!initial)main.focus({preventScroll:true});
  }
  if(matchMedia('(max-width:720px)').matches)menu.open=false;
  document.title=titles[route]+'｜猛獸派對 PS5 攻略';
}
addEventListener('hashchange',()=>readRoute());
matchMedia('(max-width:720px)').addEventListener('change',()=>render(true));
document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();};
$('navigation').addEventListener('click',event=>{
  if(event.target.closest('a')?.hash===location.hash&&matchMedia('(max-width:720px)').matches)menu.open=false;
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
    if(tool.open) toolBody.querySelector('[role="alert"]').textContent=error.message;
    saveStatus('變更尚未儲存');
    render(true);
  }finally{
    saving=false;
    if(pendingRefresh){pendingRefresh=false;await refresh();}
  }
}
async function edit(mutate,base=state,{message='已儲存。',globalRevision=false,close=false}={}){
  let edits;
  try{
    const next=structuredClone(base);
    mutate(next);
    edits=diff(base,next).map(change=>({...change,beforeRevision:base.keyRevision[keyFor(change.group,change.id)]}));
  }catch(error){
    say(error.message);
    if(tool.open) toolBody.querySelector('[role="alert"]').textContent=error.message;
    render(true);
    return;
  }
  if(!edits.length){if(close)tool.close();return;}
  const write=async()=>{
    const result=await store.update(current=>{
      if(globalRevision&&current.revision!==base.revision)throw Error('推薦預覽已過期，請關閉後重新預覽。');
      for(const {group,id} of edits){
        const key=keyFor(group,id);
        if(current.keyRevision[key]!==base.keyRevision[key]) throw Error('這項紀錄已在其他分頁或後續操作更新，請重新核對。');
      }
      return applyEdits(current,edits);
    });
    historyEntries.push({edits,revision:result.revision});
    if(historyEntries.length>30)historyEntries.shift();
    state=result;
    if(close&&tool.open)tool.close();
    say(message);
    render(true);
  };
  await run(write,()=>run(write));
}

function patchAchievement(state,id,patch){
  state.achievements[id]={...progress(state,id),...patch};
}
function resetView(){
  const target=route==='maps'?view.target:'';
  view=newView(target);
  if(route!=='maps'&&location.hash.includes('/'))location.hash=route;
  else render(true);
}
function openTool(title,markup,details={}){
  $('tool-title').textContent=title;
  toolBody.innerHTML=markup+'<p role="alert" class="error"></p>';
  toolModel={base:state,...details};
  if(!tool.open)tool.showModal();
}
$('close-tool').onclick=()=>tool.close();

const countFields={collection:collectionFields,xp:xpFields,local:localFields};
function updateCounters(next,values){
  for(const [key,value] of Object.entries(values))assign(next.settings,key,value);
}
function need(condition,message){if(!condition)throw Error(message);}
function updateWeek(next,id,fields){
  const key=id||crypto.randomUUID(), before=next.weeks[key];
  const startAt=fields.get('startAt')+'+08:00',endAt=fields.get('endAt')+'+08:00';
  const taskTotal=Number(fields.get('taskTotal'));
  need(taskTotal>=(before?.tasks.length||0),'任務總數不得少於已登錄的任務。');
  const unchanged=before&&Date.parse(before.startAt)===Date.parse(startAt)&&Date.parse(before.endAt)===Date.parse(endAt)&&before.taskTotal===taskTotal;
  next.weeks[key]={...before,startAt,endAt,taskTotal,sourceOfReset:fields.get('sourceOfReset').trim(),tasks:before?.tasks||[],allConfirmed:Boolean(unchanged&&before.allConfirmed)};
}
function updateTask(next,id,fields){
  const [weekId,taskId]=id.split('/');
  const week=next.weeks[weekId], tasks=week.tasks;
  const existing=tasks.find(task=>task.id===taskId);
  const current=Number(fields.get('current')),target=Number(fields.get('target'));
  need(current<=target,'目前數值不得超過目標。');
  const task={...existing,id:taskId||crypto.randomUUID(),title:fields.get('title').trim(),current,target,done:fields.has('done')};
  const index=tasks.findIndex(row=>row.id===task.id);
  if(index===-1)tasks.push(task);else tasks[index]=task;
  week.allConfirmed=false;
}
function updateCustom(next,id,fields){
  const map=catalog.maps.find(map=>map.id===fields.get('known'));
  const mapName=map?.nameZh||fields.get('mapName').trim();
  const mapId=mapKey(mapName);
  need(mapId,'請選擇地圖或輸入遊戲內地圖名稱。');
  const people=Number(fields.get('people')),win=fields.has('win'),confirmed=fields.has('confirmed');
  need(!confirmed || win&&people>=7,'確認計入前須獲勝，且結算至少有 7 名真人。');
  const key=id||crypto.randomUUID();
  const previous=next.custom[key];
  next.custom[key]={...previous,mapId,mapName,room:fields.get('room').trim(),people,win,confirmed,playedAt:previous?.playedAt||new Date().toISOString()};
}
function verifyEligibility(next,id,fields){
  const eligible=fields.get('eligible');
  const version=fields.get('version').trim();
  need(eligible==='unknown'||version,'請填入你核對的 PS5 版本。');
  patchAchievement(next,id,{eligible,version,blocked:fields.get('blocked').trim(),verifiedAt:eligible==='unknown'?null:new Date().toISOString()});
  if(eligible==='unknown')delete next.achievements[id].verifiedAt;
}
function batch(next,fields){
  const chosen=fields.getAll('items');
  need(chosen.length,'請先勾選已核對的成就。');
  const version=fields.get('version').trim();
  need(version,'請填入你核對的 PS5 版本。');
  const eligible=fields.get('eligible');
  for(const id of chosen)patchAchievement(next,id,{eligible,version,verifiedAt:new Date().toISOString()});
}
const formActions={
  profile(next,id,fields){
    next.settings.profile={...next.settings.profile,version:fields.get('version').trim(),goalMode:fields.get('goalMode'),minutes:Number(fields.get('minutes')),
      winRate:Number(fields.get('winRate')),teammates:Number(fields.get('teammates')),
      gameCount:fields.get('gameCount')===''?null:Number(fields.get('gameCount')),
      gameTotal:fields.get('gameTotal')===''?null:Number(fields.get('gameTotal'))};
  },
  week:updateWeek,task:updateTask,custom:updateCustom,eligibility:verifyEligibility,
  batch(next,id,fields){batch(next,fields);},
  rates(next,id,fields){
    const values=settingsEdits(fields,{appear:[1,100],win:[1,100]});
    next.settings.encounters??={};
    const rates={...next.settings.encounters[id]};
    for(const [key,value] of Object.entries(values))assign(rates,key,value);
    next.settings.encounters[id]=rates;
  }
};
document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-form]');
  if(!form)return;
  event.preventDefault();
  const action=form.dataset.form, id=form.dataset.id||'', fields=new FormData(form);
  const close=tool.contains(form), base=close?toolModel.base:state;
  edit(next=>{
    if(Object.hasOwn(countFields,action))updateCounters(next,settingsEdits(fields,countFields[action]));
    else formActions[action](next,id,fields);
  },base,{close});
});

function filters(input){
  if(route==='maps'&&input.dataset.view==='map'){
    location.hash=input.value?'maps/'+input.value:'maps';
    return;
  }
  const key=input.dataset.view;
  if(key.startsWith('vote'))view.vote[Number(key.at(-1))]=input.value;
  else view[key]=input.value;
  if(view.target&&(route==='trophies'||route==='planner')){
    view.target='';
    window.history.replaceState(null,'','#'+route);
  }
  render(true);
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
  task(next,id,value){
    const [weekId,taskId]=id.split('/');
    const week=next.weeks[weekId];
    week.tasks.find(task=>task.id===taskId).done=value;
    if(!value)week.allConfirmed=false;
  },
  'week-confirm'(next,id,value){next.weeks[id].allConfirmed=value;}
};
main.addEventListener('change',event=>{
  const input=event.target;
  if(input.matches('select[data-view]'))filters(input);
  if(input.dataset.check){
    const {check,id}=input.dataset,value=input.checked;
    if(check==='steps'){
      view.openStages.delete(id);
      if(value)view.closedStages.add(id);else view.closedStages.delete(id);
    }
    edit(next=>checkActions[check](next,id,value));
  }
  if(input.dataset.counter){
    const id=input.dataset.counter,value=input.valueAsNumber;
    edit(next=>{
      need(input.validity.valid&&Number.isSafeInteger(value),'請輸入有效的整數勝場或次數。');
      patchAchievement(next,id,{counter:value});
    });
  }
});

const actions={
  clear:resetView,
  'show-done'(){view.status='done';render(true);},
  bookmark(id){edit(next=>{next.settings.reading=id;},state,{message:'已記為首頁續讀位置。'});},
  plan(id){edit(next=>{
    const item=achievements.get(id),row=progress(next,id);
    need(item&&!item.trophyId&&!row.obtained&&eligibility(next,id)!=='no','此成就的計畫目前不能變更。');
    patchAchievement(next,id,{plan:row.plan==='planned'?'reserve':'planned'});
  });},
  recommend(){
    const plan=recommend(state);
    openTool('動態推薦預覽',recommendationPreview(state,plan),{plan});
  },
  'apply-plan'(){
    const {base,plan}=toolModel;
    edit(next=>{
      for(const item of candidates){
        const row=progress(next,item.id);
        if(item.trophyId||row.obtained)continue;
        if(plan.has(item.id))patchAchievement(next,item.id,{plan:'planned'});
        else if(row.plan==='planned')patchAchievement(next,item.id,{plan:'reserve'});
      }
    },base,{close:true,globalRevision:true,message:'已套用推薦計畫。'});
  },
  eligibility(id){
    const item=achievements.get(id),row=progress(state,id);
    openTool('核對 '+item.nameZh,'<p>只有你已在 PS5 核對可計入 Platinum Animal 的項目，才設定為可計入。已取得請在清單另外確認。</p>'+
      '<form data-form="eligibility" data-id="'+id+'"><div class="form-grid">'+
      selectField('PS5 計入狀態','eligible',[['unknown','待核對'],['yes','可計入'],['no','不計入']],row.eligible||'unknown')+
      textField('核對版本','version',row.version||settings(state).version,80)+textField('目前障礙（選填）','blocked',row.blocked,200)+
      '</div><div class="controls"><button class="primary">儲存核對</button></div></form>');
  },
  batch(){
    const version=settings(state).version;
    openTool('批次核對 PS5 計入','<p>只勾選該版本中已逐項核對計入結果的成就。這裡只修改計入狀態，不會標成已取得。</p>'+
      '<form data-form="batch"><div class="form-grid">'+textField('核對版本','version',version,80,true)+
      selectField('PS5 計入結果','eligible',[['yes','可計入'],['no','不計入']],'yes')+'</div>'+
      '<div class="batch-list">'+candidates.map(item=>'<label class="check"><input type="checkbox" name="items" value="'+item.id+'"><span>'+h(item.nameZh)+
      ' <span class="meta">'+h(item.nameEn)+'</span>'+ (item.updateId==='base'?'':' · '+h(item.updateId))+'</span></label>').join('')+
      '</div><div class="controls"><button class="primary">儲存勾選項目</button></div></form>');
  },
  'map-rates'(id){
    const rates=state.settings.encounters?.[id]||{};
    openTool('這張圖的估時','<p>遇到率以所有快速對戰為分母，勝率只以實際進場的該圖場次計。留白沿用整體估計。</p>'+
      '<form data-form="rates" data-id="'+id+'"><div class="form-grid">'+num('遇到率（%）','appear',rates.appear,1,100)+
      num('進到此圖的勝率（%）','win',rates.win,1,100)+'</div><div class="controls"><button class="primary">儲存地圖估時</button></div></form>');
  },
  'week-edit'(id){openTool(id?'編輯週期':'新增週期',weekForm(id,state.weeks[id]));},
  'week-remove'(id){
    openTool('移除這個週期','<p>此週的任務會一併移除。移除後可用撤銷恢復。</p>'+button('確認移除','week-delete',id,'primary'));
  },
  'week-delete'(id){edit(next=>{delete next.weeks[id];},toolModel.base,{close:true});},
  'task-edit'(id){
    const [weekId,taskId]=id.split('/');
    const task=state.weeks[weekId].tasks.find(row=>row.id===taskId);
    openTool(task?'編輯週任務':'新增週任務',taskForm(id,task));
  },
  'task-remove'(id){
    const [weekId,taskId]=id.split('/');
    edit(next=>{
      const week=next.weeks[weekId];
      week.tasks=week.tasks.filter(task=>task.id!==taskId);
      week.allConfirmed=false;
    },toolModel.base,{close:true});
  },
  'custom-edit'(id){openTool(id?'編輯自訂房結算':'記錄自訂房結算',customForm(id,state.custom[id]));},
  'custom-remove'(id){edit(next=>{delete next.custom[id];},toolModel.base,{close:true});}
};
document.addEventListener('click',event=>{
  const target=event.target.closest('[data-action]');
  if(target&&Object.hasOwn(actions,target.dataset.action))actions[target.dataset.action](target.dataset.id);
  const summary=event.target.closest('[data-stage] > summary');
  if(summary&&!event.target.closest('label,input')){
    const stage=summary.parentElement;
    const id=stage.dataset.stage;
    if(stage.open){view.openStages.delete(id);view.closedStages.add(id);}
    else{view.closedStages.delete(id);view.openStages.add(id);}
  }
  if(event.target.closest('#planner-overview > summary'))view.overviewOpen=!document.getElementById('planner-overview').open;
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
