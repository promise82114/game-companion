import data from './catalog.js';
import {collectionFields,finishedWeek,localFields,validCustomMaps,weekStreak,xpFields} from './model.js';
import {button,check,checked,chip,dateText,h,link,num,refs,selectField,stat,textField,title} from './views.js';

const fields = (schema,state) => Object.entries(schema).map(([key,[min,max,label]])=>num(label,key,state.settings[key],min,max)).join('');
const tasksDone = week => week.tasks.filter(task=>task.done).length;
const shortDate = value => dateText(value).replace(/\s+\S+$/,'');
const numberValue = (value,min,max) => Number.isSafeInteger(value)&&value>=min&&value<=max;
export function weekly(state){
  const {streak,best}=weekStreak(state);
  const weeks=Object.entries(state.weeks).sort(([,a],[,b])=>Date.parse(b.startAt)-Date.parse(a.startAt));
  const s=state.settings;
  const canEstimate=Object.keys(xpFields).every(key=>s[key]!==undefined);
  const xpEstimate=canEstimate?Math.ceil(s.remainingXp*s.sampleMinutes/s.sampleXp):0;
  return title('weekly','照遊戲畫面抄錄週期、任務總數和實際進度。時間皆以台灣時間顯示，沒有預設的重置日。')+
    '<div class="metrics">'+stat('目前連續',Math.min(streak,3)+' / 3','歷史最佳 '+best+' 週')+
    stat('等級',(s.level??'—')+' / 100','另有 50 級獎盃')+stat('角色',(s.animals??'—')+' / 20')+stat('造型',(s.outfits??'—')+' / 30','另有 20 套造型獎盃')+
    stat('頭像',(s.avatars??'—')+' / 15')+'</div>'+
    '<section><h2>每週任務</h2><p>在快速對戰先清 4 項，再完成整週。三個週期的前後邊界須相接。完成的週及 PSN 獎盃請各自確認。</p>'+
    '<div class="controls">'+button('新增週期','week-edit','','primary')+link('trophies','單週 4 項','t-punch-in')+
    link('trophies','連續三週','t-keep-on-keeping-on')+'</div>'+
    '<div class="list section-list">'+(weeks.length?weeks.map(([id,week])=>weekCard(id,week)).join(''):'<p class="panel">還沒有週期。先用遊戲內倒數記下第一週起訖與總任務數。</p>')+'</div></section>'+
    '<section class="panel"><h2>等級與收藏紀錄</h2><form data-form="collection"><div class="form-grid">'+fields(collectionFields,state)+
    '</div><div class="controls"><button class="primary">儲存等級與收藏</button></div></form></section>'+
    '<section class="panel"><h2>XP 估時</h2><p>'+(canEstimate?'近期 '+s.sampleMatches+' 場平均 '+Math.round(s.sampleXp/s.sampleMatches)+' XP；照此速率約需 '+xpEstimate+' 分鐘。':'填入近期實際樣本和剩餘 XP 後可估計。缺資料時耗時未知。')+'</p>'+
    '<form data-form="xp"><div class="form-grid">'+fields(xpFields,state)+'</div><div class="controls"><button>儲存 XP 樣本</button></div></form>'+
    '<p class="meta">自訂有每日 XP 上限，PS5 的數值與精確曲線待核。</p>'+refs(['S5','S20','S9'])+'</section>';
}
function weekCard(id,week){
  const hasSpace=week.tasks.length<week.taskTotal;
  const now=Date.now();
  const effective=finishedWeek(week,now);
  const complete=week.tasks.length===week.taskTotal&&week.tasks.every(task=>task.done);
  const badge=effective?'已確認全清':Date.parse(week.startAt)>now?'尚未開始':Date.parse(week.endAt)<=now?'已截止':'進行中';
  return '<article class="record" id="week-'+h(id)+'"><h3>'+h(shortDate(week.startAt))+' ～ '+h(shortDate(week.endAt))+'</h3>'+
    '<p class="meta">'+h(dateText(week.startAt))+' 至 '+h(dateText(week.endAt))+' · '+h(week.sourceOfReset)+'</p>'+
    '<p>'+chip(badge,effective?'yes':'')+'　'+tasksDone(week)+' / '+week.taskTotal+' 已完成'+(tasksDone(week)>=4?' · 站內已記滿 4 項':'')+'</p>'+
    '<div class="controls">'+button('編輯週期','week-edit',id)+(hasSpace?button('新增任務','task-edit',id):'')+button('移除週期','week-remove',id)+'</div>'+
    (week.tasks.length?'<ul class="bare">'+week.tasks.map(task=>'<li class="controls">'+check(h(task.title)+' <span class="meta">'+task.current+' / '+task.target+'</span>','task',id+'/'+task.id,task.done)+
      button('編輯','task-edit',id+'/'+task.id)+'</li>').join('')+'</ul>':'')+
    '<label class="check"><input type="checkbox" data-check="week-confirm" data-id="'+h(id)+'"'+checked(week.allConfirmed)+
    (complete&&Date.parse(week.startAt)<=now||week.allConfirmed?'':' disabled')+'>我已在遊戲內確認全週完成</label></article>';
}
function taipeiInput(value){
  if(!value)return '';
  const date=new Date(Date.parse(value)+8*60*60*1000).toISOString();
  return date.slice(0,19);
}
export function weekForm(id,week){
  return '<form data-form="week" data-id="'+h(id)+'"><div class="form-grid">'+
    '<label>開始（台灣時間）<input name="startAt" type="datetime-local" step="1" required value="'+taipeiInput(week?.startAt)+'"></label>'+
    '<label>截止（台灣時間）<input name="endAt" type="datetime-local" step="1" required value="'+taipeiInput(week?.endAt)+'"></label>'+
    num('遊戲內任務總數','taskTotal',week?.taskTotal,1,100,true)+textField('起訖依據','sourceOfReset',week?.sourceOfReset||'遊戲內週任務倒數',160,true)+
    '</div><div class="controls"><button class="primary">儲存週期</button></div></form>';
}
export function taskForm(id,task){
  return '<form data-form="task" data-id="'+h(id)+'"><div class="form-grid">'+
    textField('遊戲內任務名稱','title',task?.title,160,true)+num('目前數值','current',task?.current??0,0,1000000,true)+
    num('目標數值','target',task?.target,1,1000000,true)+
    '<label class="check"><input type="checkbox" name="done"'+checked(task?.done)+'>已在遊戲內完成</label></div>'+
    '<div class="controls"><button class="primary">儲存任務</button>'+(task?button('移除任務','task-remove',id):'')+'</div></form>';
}
export function custom(state){
  const valid=validCustomMaps(state);
  const records=Object.entries(state.custom).sort(([,a],[,b])=>Date.parse(b.playedAt)-Date.parse(a.playedAt));
  const counted=new Set();
  return title('custom','征戰四方需要在 20 張不同地圖各取得一場自訂勝利，且每場結算至少有 7 名真人。')+
    '<div class="metrics">'+stat('已核對的不同地圖',valid.size+' / 20','重複地圖最多計 1 次',[Math.min(20,valid.size),20])+
    stat('結算紀錄',records.length,'包含待核、不符及重複場次')+'</div>'+
    '<section class="panel"><h2>安排私房場次</h2><ol><li>約 7–8 名真人在同一伺服器。先測一張地圖，對照結算前後的遊戲內計數。</li>'+
    '<li>每張地圖輪流安排隊伍，獲勝並確認入帳後再換圖。本機第二手把和 AI 名額不拿來湊真人。</li>'+
    '<li>同房可輪流試觀戰道具與頒獎台。觀戰擊暈成就也要求結算 7+ 真人，是否跨場可累計待核。</li>'+
    '<li>在有空位的自訂房，用第二手把按 L1 + R1，加入後完成兩場。另修改一個設定後打完整場，拍照前確認其餘玩家被擊暈。</li></ol>'+
    '<div class="controls">'+button('記錄自訂結算','custom-edit','','primary')+link('trophies','征戰四方','t-fight-everywhere')+
    link('trophies','雙倍樂趣','t-twice-the-fun')+link('trophies','誰丟的？','t-who-did-that')+'</div>'+refs(['S8','S16','S18','S20'])+'</section>'+
    '<section><h2>逐場紀錄</h2><div class="list">'+(records.length?records.map(([id,row])=>{
      const validRow=row.win&&row.confirmed&&row.people>=7;
      const status=validRow?(counted.has(row.mapId)?'同圖已有有效勝':'有效地圖勝'):!row.win?'未勝':row.people<7?'真人少於 7 人':'待核結算計數';
      if(validRow)counted.add(row.mapId);
      return '<article class="record"><h3>'+h(row.mapName)+'</h3><p>'+chip(status,validRow?'yes':'')+'　'+row.people+' 位真人 · '+h(dateText(row.playedAt))+'</p>'+
        (row.room?'<p class="meta">房間備註 '+h(row.room)+'</p>':'')+button('編輯結算','custom-edit',id)+'</article>';
    }).join(''):'<p class="panel">先記第一場。19 張 Classic 地圖僅是候選，街機或新地圖可另外填入實際名稱。</p>')+'</div></section>'+
    '<section class="panel"><h2>其他自訂與結算目標</h2><p>依實際結算登錄。獎盃與遊戲成就仍在各自清單核對。</p>'+
    '<form data-form="local"><div class="form-grid">'+fields(localFields,state)+'</div><div class="controls"><button>儲存其他目標</button></div></form></section>';
}
export function customForm(id,row){
  const choices=[['','自行輸入遊戲內名稱'],...data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn])];
  const known=data.maps.find(map=>map.id===row?.mapId);
  return '<form data-form="custom" data-id="'+h(id)+'"><div class="form-grid">'+
    selectField('Classic 地圖候選','known',choices,known?.id||'')+textField('其他地圖名稱','mapName',known?'':row?.mapName,100)+
    textField('房間備註（選填）','room',row?.room,100)+num('結算真人數','people',row?.people,0,8,true)+
    '<label class="check"><input type="checkbox" name="win"'+checked(row?.win)+'>本場勝利</label>'+
    '<label class="check"><input type="checkbox" name="confirmed"'+checked(row?.confirmed)+'>已核對遊戲計數</label></div>'+
    '<p class="meta">同圖在清單中只計一勝。其他地圖請沿用同一名稱，房間備註請省略帳號及密碼。</p>'+
    '<div class="controls"><button class="primary">儲存結算</button>'+(row?button('移除此場','custom-remove',id):'')+'</div></form>';
}

export function settingsEdits(form,schema){
  const values={};
  for(const [key,[min,max]] of Object.entries(schema)){
    const field=form.get(key);
    if(field===''){ values[key]=undefined; continue; }
    const value=Number(field);
    if(!numberValue(value,min,max)) throw Error('數值超出範圍。');
    values[key]=value;
  }
  return values;
}
