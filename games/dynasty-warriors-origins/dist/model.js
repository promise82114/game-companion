import {battles, byId, challenges, counters, fates, stageOf, stages, trophies} from './data.js';

export const gameId = 'dynasty-warriors-origins';
export const version = '0.4.0';
export const dataVersion = '2026-12-27.4';
export const storagePrefix = 'game-companion.' + gameId + '.';
export const groups = ['done','used','mastered','accepted','trophies','counters','runs','runSteps','runFates','runEndings','settings'];
const booleanGroups = new Set(['done','used','mastered','accepted','trophies','runSteps','runFates','runEndings']);
const routeIds = ['wei','wu','shu'];
const blocked = new Set(['__proto__','constructor','prototype']);
const safe = key => !blocked.has(key) && key.length > 0 && key.length <= 180;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const copy = value => value === undefined ? undefined : structuredClone(value);
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const validNumber = n => Number.isSafeInteger(n) && n >= 0;
const activeDefault = 'first';

export function fresh() {
  const initial=Object.fromEntries(groups.map(key=>[key,{}]));
  initial.runs.first={value:{route:'shu',start:'ch01-village',mode:'first'}};
  initial.settings.activeRun={value:activeDefault};
  return {gameId,platform:'ps5',schema:1,schemaVersion:1,dataVersion,moduleVersion:version,revision:0,updatedAt:Date.now(),...initial};
}

function checkTree(value, depth=0) {
  if (depth>36) throw Error('JSON 巢狀過深。');
  if (!value || typeof value!=='object') return;
  for (const [key,child] of Object.entries(value)) {
    if (!safe(key)) throw Error('JSON 包含不安全或過長的鍵。');
    checkTree(child,depth+1);
  }
}

export function validateProgress(progress) {
  checkTree(progress);
  if (!object(progress) || progress.gameId!==gameId || progress.platform!=='ps5' ||
      progress.schema!==1 || progress.schemaVersion!==1) throw Error('遊戲、平台或進度格式不相容。');
  if (!validNumber(progress.revision) || !validNumber(progress.updatedAt) || typeof progress.dataVersion!=='string') {
    throw Error('版本或時間欄位無效。');
  }
  for (const group of groups) {
    if (!object(progress[group])) throw Error('進度缺少欄位 '+group+'。');
    for (const [id,value] of Object.entries(progress[group])) {
      if (!object(value)) throw Error('紀錄不是物件：'+id);
      if (value.keyRevision!==undefined && !validNumber(value.keyRevision)) throw Error('項目修訂無效。');
      if (value.updatedAt!==undefined && !validNumber(value.updatedAt)) throw Error('項目時間無效。');
      if (booleanGroups.has(group) && typeof value.value!=='boolean') throw Error('勾選狀態無效。');
      if (group==='counters' && value.value!==null && !validNumber(value.value)) throw Error('計數須為非負整數。');
      if (group==='runs' && (!object(value.value) || !routeIds.includes(value.value.route) ||
        !['first','story-start'].includes(value.value.mode) || typeof value.value.start!=='string')) throw Error('故事周目格式無效。');
      if (group==='settings' && id==='activeRun' && typeof value.value!=='string') throw Error('故事周目設定無效。');
    }
  }
  return progress;
}

export const config = {gameId,storagePrefix,moduleVersion:version,exportSyncState:false,fresh,validateProgress};
export const read = (progress,group,id) => progress[group]?.[id]?.value;
const coinChallenge = row => row?.kind==='challenge'&&row.coins>0;
export const challengeResultId = row => coinChallenge(row)?'settled-'+row.id:row.id;
export const challengeRewardId = row => row.rewardId||(coinChallenge(row)?row.id:'reward-'+row.id);
const challengeFieldsByReward=new Map();
for (const row of challenges) {
  const reward=challengeRewardId(row);
  if (!challengeFieldsByReward.has(reward)) challengeFieldsByReward.set(reward,new Set());
  const fields=challengeFieldsByReward.get(reward);
  fields.add(row.id);
  fields.add(challengeResultId(row));
  fields.add(reward);
}
const linkedChallengeFields=new Map();
for (const fields of challengeFieldsByReward.values()) {
  const ids=[...fields];
  for (const id of ids) linkedChallengeFields.set(id,ids);
}
export function done(progress,id) {
  const linked=linkedChallengeFields.get(id);
  // Either side of a legacy split record confirms the challenge and reward.
  if (linked) return linked.some(key=>read(progress,'done',key)===true);
  const value=read(progress,'done',id);
  if (value!==undefined) return value===true;
  // Older previews could store a changed fate solely against a story run.
  return byId.get(id)?.kind==='fate'&&Object.entries(progress.runFates)
    .some(([key,entry])=>key.endsWith('~'+id)&&entry.value===true);
}
export const isChecked = (progress,group,id) => group==='done'?done(progress,id):read(progress,group,id)===true;
export function coinTotal(progress) {
  return [...byId.values()].reduce((total,row)=>total+(row.coins&&done(progress,row.id)?row.coins:0),0);
}
export const tally = (progress,rows,group='done') => rows.filter(row=>isChecked(progress,group,row.id)).length;
export const trophyStats = progress => {
  const base=trophies.filter(row=>row.scope==='base');
  const visions=trophies.filter(row=>row.scope==='visions');
  return {base:tally(progress,base,'trophies'),visions:tally(progress,visions,'trophies'),
    platinum:isChecked(progress,'trophies','trophy-base-01') && tally(progress,base,'trophies')===44};
};

export function currentRun(progress) {
  const stored=read(progress,'settings','activeRun');
  const id=read(progress,'runs',stored)?stored:activeDefault;
  return {id,...(read(progress,'runs',id)||fresh().runs.first.value)};
}
export function runBattles(run) {
  const eligible=battles.filter(row=>row.scope==='base'&&['shared',run.route].includes(stageOf(row).route));
  const start=eligible.findIndex(row=>row.id===run.start);
  return eligible.slice(start<0?0:start);
}
export function nextBattle(progress) {
  const run=currentRun(progress);
  const alteredChibi=isChecked(progress,'runFates',run.id+'~fate-wei-ch05-chibi');
  return runBattles(run).find(battle=>(battle.id!=='wei-ch05-huarong'||!alteredChibi)&&
    !isChecked(progress,'runSteps',run.id+'~'+battle.id));
}
export const clearedBase = progress => ['wei','wu','shu'].some(route=>['normal','true']
  .some(ending=>done(progress,'record-'+route+'-'+ending)));
export const fatesFor = route => fates.filter(row=>stageOf(row).route===route);
export function routeChanges(progress,route) {
  const run=currentRun(progress);
  if (run.mode!=='first' || runBattles(run).some(battle=>stageOf(battle).chapter>=3 &&
     isChecked(progress,'runSteps',run.id+'~'+battle.id))) throw Error('目前故事已進勢力戰；請使用故事回溯建立新周目。');
  return [{group:'runs',id:run.id,value:{route,start:run.start,mode:run.mode}}];
}
export function startRunChanges(route,start) {
  if (!routeIds.includes(route)||!runBattles({route,start}).some(row=>row.id===start)) throw Error('此戰不屬於選定勢力。');
  const id=crypto.randomUUID();
  return [{group:'runs',id,value:{route,start,mode:'story-start'}},{group:'settings',id:'activeRun',value:id}];
}
export function runStepChanges(progress,id,value) {
  const run=currentRun(progress);
  if (!runBattles(run).some(row=>row.id===id)) throw Error('此戰不在目前故事範圍，請先在遊戲內回溯。');
  const changes=[{group:'runSteps',id:run.id+'~'+id,value}];
  if (value&&!done(progress,id)) changes.push({group:'done',id,value:true});
  return changes;
}
export function fateChanges(progress,id,value) {
  const run=currentRun(progress);
  const fate=byId.get(id);
  if (!fate || fate.kind!=='fate' || !runBattles(run).some(row=>row.id===fate.battleId)) throw Error('這不是目前故事的改命。');
  if (value && id==='fate-wei-ch05-chibi' && !isChecked(progress,'runFates',run.id+'~fate-wei-ch05-bailang')) {
    throw Error('請先確認這一條故事的郭嘉存活旗標。');
  }
  return [{group:'runFates',id:run.id+'~'+id,value}];
}
export function endingChanges(progress,route,ending,value) {
  const run=currentRun(progress);
  if (route!==run.route || !['normal','true'].includes(ending)) throw Error('請為目前勢力記錄結局。');
  if (value && ending==='true' && fatesFor(route).some(row=>!isChecked(progress,'runFates',run.id+'~'+row.id))) {
    throw Error('目前故事仍缺改命旗標。若已在遊戲中完成，請先依實際故事補錄。');
  }
  const id='record-'+route+'-'+ending;
  const changes=[{group:'runEndings',id:run.id+'~'+id,value}];
  if (value&&!done(progress,id)) changes.push({group:'done',id,value:true});
  return changes;
}

export function visionPrerequisite(progress,stageId) {
  if (!done(progress,'ch01-zhang-jiao')) return '本篇第一章後從旅店進入。';
  if (stageId==='dlc-zhang') return '';
  if (!done(progress,'dlc-zhang-final')) return '待完成張角篇。可先閱讀。';
  const chapter=stageId==='dlc-dong'?3:5;
  return stages.filter(row=>row.chapter>=chapter).some(stage=>battles.some(row=>row.stageId===stage.id&&done(progress,row.id)))
    || (chapter===3&&done(progress,'ch02-hulao')) || clearedBase(progress) ? '' : '本篇須進入第 '+chapter+' 章。';
}

const counterIds=new Set(counters.map(([id])=>id));
const useKinds=new Set(['art','tactic','secret']);
const knownSettingIds=new Set(['activeRun','mode','collectionLayout']);
export function known(progress,group,id) {
  const row=byId.get(id);
  if (group==='settings') return knownSettingIds.has(id);
  if (group==='runs') return /^[a-z0-9-]{1,64}$/.test(id);
  if (group==='counters') return counterIds.has(id);
  if (group==='trophies') return row?.kind==='trophy';
  if (group==='used') return useKinds.has(row?.kind);
  if (group==='mastered') return row?.kind==='art';
  if (group==='accepted') return ['request','training'].includes(row?.kind);
  if (group==='done') {
    if (row) return row.kind!=='trophy';
    return linkedChallengeFields.has(id);
  }
  const [run,target]=id.split('~');
  const kind=byId.get(target)?.kind;
  if (!read(progress,'runs',run)) return false;
  if (group==='runSteps') return kind==='battle';
  if (group==='runFates') return kind==='fate';
  return group==='runEndings' && kind==='record';
}

export async function edit(store,callback) {
  let undo;
  const progress=await store.update(current=>{
    const changes=new Map();
    for (const change of callback(current)) {
      const linked=change.group==='done'&&linkedChallengeFields.get(change.id);
      for (const id of linked||[change.id]) changes.set(change.group+'/'+id,{...change,id});
    }
    if (!changes.size) throw Error('沒有變更。');
    undo={revision:current.revision+1,fields:[]};
    for (const {group,id,value} of changes.values()) {
      if (!known(current,group,id)) throw Error('未知欄位：'+id);
      undo.fields.push({group,id,before:copy(current[group][id])});
      const previousValue=group==='counters'?{previousValue:read(current,group,id)??null}:{};
      current[group][id]={...current[group][id],...previousValue,value:copy(value),keyRevision:undo.revision,updatedAt:Date.now()};
    }
    return current;
  });
  return {progress,undo};
}
export function revert(store,undo) {
  return store.update(current=>{
    if (undo.fields.some(({group,id})=>current[group][id]?.keyRevision!==undo.revision)) {
      throw Error('同一欄位已被其他操作更新，停止撤銷。');
    }
    for (const field of undo.fields.filter(row=>row.group==='runs'&&row.before===undefined)) {
      if (['runSteps','runFates','runEndings'].some(group=>Object.keys(current[group]).some(id=>id.startsWith(field.id+'~')))) {
        throw Error('此周目已新增其他進度，停止撤銷周目。');
      }
    }
    for (const {group,id,before} of undo.fields) {
      if (before===undefined) delete current[group][id];
      else current[group][id]={...copy(before),keyRevision:current.revision+1,updatedAt:Date.now()};
    }
    return current;
  });
}

export function envelope(progress) {
  return {format:'game-companion-backup',gameId,platform:'ps5',schemaVersion:1,
    dataVersion:progress.dataVersion,exportedAt:new Date().toISOString(),progress};
}
export function incomingProgress(parsed) {
  checkTree(parsed);
  let progress=parsed;
  if (parsed?.format) {
    if (parsed.format!=='game-companion-backup'||parsed.gameId!==gameId||parsed.platform!=='ps5'||parsed.schemaVersion!==1) {
      throw Error('備份屬其他遊戲、平台或進度版本。');
    }
    progress=parsed.progress;
  } else if (parsed?.gameId===gameId && parsed?.recoveryBundle?.localRaw) {
    progress=JSON.parse(parsed.recoveryBundle.localRaw);
  } else if (parsed?.gameId===gameId && Array.isArray(parsed.records)) {
    progress=parsed.records.find(row=>row.key==='progress')?.value;
  }
  return validateProgress(progress);
}
const reserved=new Set(['gameId','platform','schema','schemaVersion','dataVersion','moduleVersion','revision','updatedAt',...groups]);
export function differences(local,incoming) {
  const rows=[];
  for (const group of [...groups,'metadata']) {
    const a=group==='metadata'?local:local[group], b=group==='metadata'?incoming:incoming[group];
    for (const id of new Set([...Object.keys(a),...Object.keys(b)])) {
      if (group==='metadata'&&reserved.has(id)||same(a[id],b[id])) continue;
      rows.push({group,id,local:a[id],incoming:b[id],missing:b[id]===undefined,
        unknown:group==='metadata'||!known(incoming,group,id),older:b[id]?.updatedAt<a[id]?.updatedAt});
    }
  }
  return rows;
}
export function applyDifferences(progress,rows,selected,allowOlder) {
  for (const [index,row] of rows.entries()) {
    if (row.missing||!selected.has(index)) continue;
    if (row.older&&!allowOlder) throw Error('所選包含較舊紀錄。請逐項核對並確認。');
    if (row.group==='metadata') progress[row.id]=copy(row.incoming);
    else progress[row.group][row.id]={...progress[row.group][row.id],...copy(row.incoming),
      keyRevision:progress.revision+1,updatedAt:Date.now()};
  }
  progress.dataVersion=dataVersion;
  return progress;
}
