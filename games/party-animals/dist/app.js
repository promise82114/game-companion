import {createStore} from '../../shared/roadmap-store.js';
import {achievements,applyEdits,candidates,diff,eligibility,fresh,gameId,keyFor,
  prefix,progress,recommend,revert,settings,validateProgress} from './model.js';
import {h,home,mapView,missions,num,planner,roadmap,recommendationPreview,
  selectField,sources,textField,titles,trophies} from './views.js';
import {setupBackup} from './backup.js';

const $=id=>document.getElementById(id);
const main=$('main'), menu=$('menu'), tool=$('tool-dialog'), toolBody=$('tool-body');
const pages={home,roadmap,trophies,planner,maps:mapView,missions,sources};
const retiredRoutes={weekly:'t-keep-on-keeping-on',custom:'t-fight-everywhere'};
const newView=(target,page)=>({target,query:'',status:page==='planner'?'all':'open',category:'',planFilter:'',vote:['','',''],
  closedStages:new Set(),openStages:new Set(),openDetails:new Map(),overviewOpen:false});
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
function render(preserve=false,{resetTable=false}={}){
  const focused=document.activeElement, marker=preserve?identity(focused):null;
  const oldChecks=marker?.key==='check'?[...main.querySelectorAll('[data-check="'+marker.value+'"]:not(:disabled)')]:[];
  const oldIndex=oldChecks.indexOf(focused);
  const selection=focused?.type==='search'?[focused.selectionStart,focused.selectionEnd]:null;
  const top=window.scrollY;
  const tableTop=resetTable?0:main.querySelector('.trophy-frame')?.scrollTop;
  main.innerHTML=pages[route](state,view);
  for(const a of $('navigation').querySelectorAll('a')){
    if(a.hash==='#'+route)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  if(!preserve)return;
  const table=main.querySelector('.trophy-frame');
  if(table&&tableTop!==undefined)table.scrollTop=tableTop;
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
  let [page,target='']=location.hash.slice(1).split('/');
  if(Object.hasOwn(retiredRoutes,page)){
    target=retiredRoutes[page];
    page='trophies';
    window.history.replaceState(null,'','#trophies/'+target);
  }
  const next=Object.hasOwn(pages,page)?page:'home';
  let id='';
  try{id=decodeURIComponent(target);}catch{}
  if(next!==route||initial) view=newView(id,next);
  else if(id!==view.target){
    if(next==='trophies'||next==='planner')view=newView(id,next);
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
    const achievement=route==='planner'?document.getElementById(view.target):null;
    if(achievement?.matches('.trophy-record')){
      achievement.querySelector('[data-check="achievements"]').focus({preventScroll:true});
      achievement.scrollIntoView({block:'nearest'});
    }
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
  view=newView(target,route);
  if(route!=='maps'&&location.hash.includes('/'))location.hash=route;
  else render(true,{resetTable:true});
}
function openTool(title,markup,details={}){
  $('tool-title').textContent=title;
  toolBody.innerHTML=markup+'<p role="alert" class="error"></p>';
  toolModel={base:state,...details};
  if(!tool.open)tool.showModal();
}
$('close-tool').onclick=()=>tool.close();

function need(condition,message){if(!condition)throw Error(message);}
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
  eligibility:verifyEligibility,
  batch(next,id,fields){batch(next,fields);},
  rates(next,id,fields){
    next.settings.encounters??={};
    const rates={...next.settings.encounters[id]};
    for(const key of ['appear','win']){
      const value=fields.get(key);
      if(value==='')delete rates[key];
      else rates[key]=Number(value);
    }
    next.settings.encounters[id]=rates;
  }
};
document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-form]');
  if(!form)return;
  event.preventDefault();
  const action=form.dataset.form, id=form.dataset.id||'', fields=new FormData(form);
  const close=tool.contains(form), base=close?toolModel.base:state;
  edit(next=>formActions[action](next,id,fields),base,{close});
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
  trophies(next,id,value){next.trophies[id]=value;}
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
  'show-done'(){view.status='done';render(true,{resetTable:true});},
  'trophy-detail'(id,button){
    const open=button.getAttribute('aria-expanded')!=='true';
    view.openDetails.set(id,open);
    button.setAttribute('aria-expanded',String(open));
    document.getElementById('detail-'+id).hidden=!open;
  },
  bookmark(id){edit(next=>{next.settings.reading=id;},state,{message:'已記為首頁續讀位置。'});},
  plan(id){edit(next=>{
    const item=achievements.get(id),row=progress(next,id);
    need(item&&!item.excludedFromTarget&&!item.trophyId&&!row.obtained&&eligibility(next,id)!=='no','此成就的計畫目前不能變更。');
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
    openTool(item.nameZh+' · 計入與障礙',
      '<p><strong>PS5 計入</strong>用於統計已核對可算進 Platinum Animal 的 92 項。沒有把握時可留在「待核對」。</p>'+
      '<p><strong>障礙</strong>可選填，例如缺隊友或暫時無法遊玩。自動推薦會略過有障礙的候補，清空後可再次推薦。</p>'+
      '<p>遊戲內是否已取得，由清單的勾選框單獨記錄。</p>'+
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
  }
};
document.addEventListener('click',event=>{
  const target=event.target.closest('[data-action]');
  if(target&&Object.hasOwn(actions,target.dataset.action))actions[target.dataset.action](target.dataset.id,target);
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
