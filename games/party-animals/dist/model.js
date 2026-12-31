import catalog from './catalog.js';

export const gameId = 'party-animals';
export const prefix = 'game-companion.party-animals.';
export const goal = 92;
export const candidates = catalog.achievements.filter(item => !item.excludedFromTarget);
export const achievements = new Map(catalog.achievements.map(item => [item.id,item]));
export const trophyIds = new Set(catalog.trophies.map(item=>item.id));
export const stageIds = new Set(catalog.stages.map(item=>item.id));
export const groups = ['achievements','trophies','steps','weeks','custom','settings'];
export const defaults = {minutes:10, winRate:50, teammates:0, gameCount:null, gameTotal:null, version:'', goalMode:'all'};
export const fresh = () => ({
  gameId,schema:1,moduleVersion:'1.0.0',catalogVersion:catalog.dataVersion,revision:0,updatedAt:Date.now(),
  achievements:{},trophies:{},steps:{},weeks:{},custom:{},settings:{},keyRevision:{}
});

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const int = (value,min,max) => Number.isSafeInteger(value) && value>=min && value<=max;
const bool = value => typeof value === 'boolean';
const str = (value,max) => typeof value === 'string' && value.length<=max;
const optional = (value,test) => value===undefined || test(value);
const require = (condition,message) => { if(!condition) throw Error(message); };
export const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
export const settings = state => ({...defaults,...state.settings.profile});
export const collectionFields = {level:[1,100,'動物等級'],animals:[0,10000,'角色'],outfits:[0,10000,'造型'],avatars:[0,10000,'頭像']};
export const xpFields = {sampleMatches:[1,1000,'樣本場數'],sampleXp:[1,1000000000,'樣本總 XP'],sampleMinutes:[1,100000,'樣本總分鐘'],remainingXp:[0,1000000000,'到 100 級剩餘 XP']};
const localFields = {split:[0,2,'分割畫面自訂結算'],rules:[0,1,'修改規則後結算'],spectator:[0,5,'觀戰投擲擊暈'],podium:[0,1,'頒獎台擊暈'],photo:[0,1,'拍照時唯一站立']};
export {localFields};

const isoDate = value => str(value,35) && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d{3})?)?(?:Z|[+-]\d\d:\d\d)$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value.slice(0,10)+'T00:00:00Z').toJSON()?.slice(0,10)===value.slice(0,10);
function validateWeek(week) {
  if(!object(week)||!isoDate(week.startAt)||!isoDate(week.endAt)||Date.parse(week.endAt)<=Date.parse(week.startAt)||
     !str(week.sourceOfReset,160)||!week.sourceOfReset.trim()||!int(week.taskTotal,1,100)||!Array.isArray(week.tasks)||week.tasks.length>week.taskTotal||!bool(week.allConfirmed)) return false;
  return new Set(week.tasks.map(task=>task?.id)).size===week.tasks.length &&
    week.tasks.every(task=>object(task)&&str(task.id,120)&&task.id&&str(task.title,160)&&task.title.trim()&&int(task.target,1,1000000)&&int(task.current,0,task.target)&&bool(task.done));
}
export const normalizeMap = text => text.normalize('NFKD').toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu,'');
const mapAlias = new Map(catalog.maps.flatMap(map=>[map.nameZh,map.nameEn,map.id].map(name=>[normalizeMap(name),map.id])));
export function mapKey(name) {
  const normalized=normalizeMap(name);
  return mapAlias.get(normalized) || (normalized?'extra-'+normalized:'');
}
export function validateProgress(state) {
  require(object(state)&&state.gameId===gameId&&state.schema===1,'遊戲識別或進度版本不相容。');
  require(int(state.revision,0,Number.MAX_SAFE_INTEGER-1)&&int(state.updatedAt,0,8640000000000000),'修訂或日期格式不符。');
  for(const group of groups) require(object(state[group]),'進度欄位格式不符：'+group);
  require(object(state.keyRevision)&&Object.values(state.keyRevision).every(value=>int(value,0,state.revision+1)),'項目修訂不相容。');
  for(const [id,row] of Object.entries(state.achievements)){
    if(!achievements.has(id)) continue;
    const item=achievements.get(id);
    require(object(row)&&optional(row.obtained,bool)&&optional(row.blocked,value=>str(value,200))&&
      optional(row.eligible,value=>['yes','no','unknown'].includes(value))&&
      optional(row.plan,value=>['planned','reserve'].includes(value)&&(!item.trophyId||value==='planned')&&!item.excludedFromTarget)&&
      optional(row.counter,value=>Boolean(item.target)&&int(value,0,item.target))&&
      optional(row.version,value=>str(value,80))&&optional(row.verifiedAt,value=>str(value,35)&&isoDate(value)),
      '成就紀錄格式不符：'+id);
  }
  for(const [id,value] of Object.entries(state.trophies)) if(trophyIds.has(id)) require(bool(value),'獎盃紀錄格式不符：'+id);
  for(const [id,value] of Object.entries(state.steps)) if(stageIds.has(id)) require(bool(value),'路線紀錄格式不符：'+id);
  const weeks = Object.values(state.weeks);
  require(weeks.every(validateWeek),'週期、任務或重複任務 ID 格式不符。');
  weeks.sort((a,b)=>Date.parse(a.startAt)-Date.parse(b.startAt));
  require(weeks.every((week,i)=>i===0||Date.parse(weeks[i-1].endAt)<=Date.parse(week.startAt)),'週期重疊。請確認實際起訖時間。');
  for(const row of Object.values(state.custom)) {
    require(object(row)&&str(row.mapId,250)&&row.mapId&&str(row.mapName,100)&&row.mapName.trim()&&
      str(row.room,100)&&int(row.people,0,8)&&bool(row.win)&&bool(row.confirmed)&&isoDate(row.playedAt),
      '自訂房結算資料格式不符。');
    require(row.mapId===mapKey(row.mapName),'自訂地圖識別與名稱不符。');
    require(!row.confirmed||row.people>=7&&row.win,'核對計數須在至少 7 名真人結算且獲勝後。');
  }
  const profile = state.settings.profile;
  if(profile!==undefined) require(object(profile)&&optional(profile.minutes,v=>int(v,1,120))&&optional(profile.winRate,v=>int(v,1,100))&&
    optional(profile.teammates,v=>int(v,0,7))&&optional(profile.gameCount,v=>v===null||int(v,0,10000))&&
    optional(profile.gameTotal,v=>v===null||int(v,0,10000))&&optional(profile.version,v=>str(v,80))&&optional(profile.goalMode,v=>['all','casual'].includes(v))&&
    (profile.gameCount==null||profile.gameTotal==null||profile.gameCount<=profile.gameTotal),'版本與估時設定格式不符。');
  for(const fields of [collectionFields,xpFields,localFields]){
    for(const [id,[min,max]] of Object.entries(fields)) require(optional(state.settings[id],value=>int(value,min,max)),'計數格式不符：'+id);
  }
  if(state.settings.encounters!==undefined) require(object(state.settings.encounters)&&Object.values(state.settings.encounters).every(value=>
    object(value)&&optional(value.appear,v=>int(v,1,100))&&optional(value.win,v=>int(v,1,100))),'地圖估時計數格式不符。');
  if(state.settings.reading!==undefined) require(str(state.settings.reading,120),'閱讀位置格式不符。');
}

export function validCustomMaps(state){
  return new Set(Object.values(state.custom).filter(row=>row.win&&row.people>=7&&row.confirmed).map(row=>row.mapId));
}
export function finishedWeek(week,now=Date.now()){
  return Date.parse(week.startAt)<=now && week.allConfirmed && week.tasks.length===week.taskTotal && week.tasks.every(task=>task.done);
}
export function weekStreak(state,now=Date.now()){
  const weeks=Object.values(state.weeks).filter(w=>Date.parse(w.startAt)<=now).sort((a,b)=>Date.parse(a.startAt)-Date.parse(b.startAt));
  let streak=0,best=0,previousEnd=null;
  for(const week of weeks){
    const start=Date.parse(week.startAt),end=Date.parse(week.endAt);
    if(start!==previousEnd) streak=0;
    if(finishedWeek(week,now)) streak++;
    else if(end<=now) streak=0;
    best=Math.max(streak,best);
    previousEnd=end;
  }
  if(previousEnd!==null&&now>previousEnd) streak=0;
  return {streak,best};
}
export const progress = (state,id) => state.achievements[id] || {};
export function eligibility(state,id){
  const row=progress(state,id), version=settings(state).version;
  if(version&&row.version!==version)return 'unknown';
  return row.eligible||'unknown';
}
export const planned = (state,item,plan) => Boolean(item.trophyId || (plan?plan.has(item.id):progress(state,item.id).plan==='planned'));
export function totals(state,plan){
  const result={earned:catalog.trophies.filter(t=>state.trophies[t.id]).length,obtained:0,acquiredEligible:0,acquiredUnknown:0,excluded:0,
    projected:0,projectedUnknown:0,reserves:0,blocked:0,hardRemaining:0};
  for(const item of candidates){
    const row=progress(state,item.id),status=eligibility(state,item.id),isPlanned=planned(state,item,plan);
    if(row.obtained){
      result.obtained++;
      if(status==='yes') result.acquiredEligible++;
      if(status==='unknown') result.acquiredUnknown++;
      if(status==='no') result.excluded++;
    }
    if(status==='yes'&&(row.obtained||isPlanned)) result.projected++;
    if(status==='unknown'&&(row.obtained||isPlanned)) result.projectedUnknown++;
    if(!row.obtained&&!isPlanned&&status!=='no') result.reserves++;
    if(item.trophyId&&!state.trophies[item.trophyId]){
      result.hardRemaining++;
      if(row.blocked) result.blocked++;
    }
  }
  return result;
}
export function mapMinutes(state,item){
  const profile=settings(state),rates=state.settings.encounters?.[item.mapId]||{};
  const remaining=Math.max(0,item.target-(progress(state,item.id).counter||0));
  return remaining*profile.minutes/((rates.win||profile.winRate)/100)/((rates.appear||100/catalog.maps.length)/100);
}
export function rankItem(state,item){
  const row=progress(state,item.id);
  let cost=item.priority*24;
  if(item.mapId&&item.target) cost=24+Math.log2(1+mapMinutes(state,item))*6;
  if(item.mapId&&!item.target) cost+=Math.max(0,Math.log2(10/(state.settings.encounters?.[item.mapId]?.appear||100/catalog.maps.length)))*8;
  if(item.coOp&&!settings(state).teammates) cost+=25;
  if(item.target&&!item.mapId) cost+=Math.max(0,item.target-(row.counter||0))*2;
  const status=eligibility(state,item.id);
  if(status==='unknown') cost+=20;
  if(status==='no'||row.blocked) cost+=1000;
  return cost;
}
export function recommend(state){
  const confirmed=new Set();
  const entries=candidates.filter(item=>!item.trophyId&&!progress(state,item.id).obtained&&
    !progress(state,item.id).blocked&&eligibility(state,item.id)!=='no').sort((a,b)=>rankItem(state,a)-rankItem(state,b));
  let counts=totals(state,confirmed);
  for(const item of entries.filter(item=>eligibility(state,item.id)==='yes')){
    if(counts.projected>=goal) break;
    confirmed.add(item.id);
    counts.projected++;
  }
  const provisional=new Set(confirmed);
  counts=totals(state,provisional);
  for(const item of entries.filter(item=>eligibility(state,item.id)==='unknown')){
    if(counts.projected+counts.projectedUnknown>=goal) break;
    provisional.add(item.id);
    counts.projectedUnknown++;
  }
  return provisional;
}
export const keyFor = (group,id) => group+'/'+id;
export function diff(before,after){
  return groups.flatMap(group=>[...new Set([...Object.keys(before[group]),...Object.keys(after[group])])]
    .filter(id=>!same(before[group][id],after[group][id]))
    .map(id=>({group,id,before:before[group][id],after:after[group][id]})));
}
export function assign(target,key,value){
  if(value===undefined) delete target[key];
  else Object.defineProperty(target,key,{value:structuredClone(value),enumerable:true,writable:true,configurable:true});
}
export function applyEdits(state,edits){
  for(const {group,id,after} of edits){
    assign(state[group],id,after);
    state.keyRevision[keyFor(group,id)]=state.revision+1;
  }
  return state;
}
export function revert(state,edits,revision){
  for(const {group,id,after,undoRevision} of edits){
    if(state.keyRevision[keyFor(group,id)]!==(undoRevision??revision)||!same(state[group][id],after)) throw Error('此紀錄已被後續操作或其他分頁修改，撤銷已停止。');
  }
  return applyEdits(state,edits.map(edit=>({...edit,after:edit.before})));
}
export function parseBackup(raw){
  const envelope=JSON.parse(raw);
  // Valid JSON may still contain duplicate keys. Reject them before comparing
  // the parsed snapshot, where the earlier values would have disappeared.
  const containers=[];
  const tokens=raw.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}\[\]]/gs);
  for(const [token] of tokens){
    if(token==='{')containers.push(new Set());
    else if(token==='[')containers.push(null);
    else if(token==='}'||token===']')containers.pop();
    else if(token.endsWith(':')&&containers.at(-1)){
      const key=JSON.parse(token.slice(0,-1));
      const keys=containers.at(-1);
      require(!keys.has(key),'備份內含重複 ID 或欄位：'+key);
      keys.add(key);
    }
  }
  require(object(envelope)&&envelope.gameId===gameId&&envelope.schemaVersion===1&&isoDate(envelope.exportedAt)&&str(envelope.dataVersion,80),'備份遊戲、時間或格式不相容。');
  if(envelope.recovery!==undefined){
    require(object(envelope.recovery)&&envelope.recovery.gameId===gameId&&Array.isArray(envelope.recovery.records),'復原封存格式不符。');
    const keys=envelope.recovery.records.map(row=>row?.key);
    require(new Set(keys).size===keys.length&&keys.every(key=>key==='progress'||typeof key==='string'&&key.startsWith(prefix)),'復原封存含無效或重複 ID。');
  }
  const state=envelope.progress;
  validateProgress(state);
  return state;
}
