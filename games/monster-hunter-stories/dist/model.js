import {abilities, books, friendship} from './guide.js';
import {stages} from './story.js';

export const gameId = 'monster-hunter-stories';
export const storagePrefix = 'game-companion.monster-hunter-stories.';
export const catalogVersion = '0.1.1';
export const checkGroups = ['steps','trophies','collection','defeated','hatched','eggs','quests','endgame','conditions'];
export const groups = [...checkGroups,'counters','party','genes','observations','settings'];
export const fresh = () => ({
  gameId, schema:1, catalogVersion, revision:0, updatedAt:Date.now(), edits:{},
  ...Object.fromEntries(groups.map(group=>[group,{}])),
});
export const record = value => value!==null && typeof value==='object' && !Array.isArray(value);
const idPattern = /^[\p{L}\d][\p{L}\d_.:-]{0,119}$/u;
const maxCounter = {level:99, fragments:9, zenny:999999999};
const elements = ['','Fire','Water','Thunder','Ice','Dragon','None'];
const types = ['','Power','Technical','Speed'];
export const bingoLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

export function validateProgress(data) {
  if (!record(data)||data.gameId!==gameId||data.schema!==1) throw Error('遊戲或進度版本不相容。');
  if (!Number.isSafeInteger(data.revision)||data.revision<0||!Number.isFinite(data.updatedAt)||data.updatedAt<0) throw Error('進度修訂或時間無效。');
  for (const group of [...groups,'edits']) {
    if (!record(data[group])||Object.keys(data[group]).some(key=>{
      if (group!=='edits') return !idPattern.test(key);
      const split=key.indexOf(':');
      return !groups.includes(key.slice(0,split))||!idPattern.test(key.slice(split+1));
    })) throw Error('欄位格式無效：'+group);
  }
  for (const group of checkGroups) if (Object.values(data[group]).some(value=>typeof value!=='boolean')) throw Error('核取狀態無效：'+group);
  for (const [id,value] of Object.entries(data.counters)) {
    if (!Number.isSafeInteger(value)||value<0||value>(maxCounter[id]||999999)) throw Error('手動計數超出範圍：'+id);
  }
  if (Object.values(data.party).some(x=>typeof x!=='string'||x.length>120)) throw Error('隊伍的隨行獸 ID 無效。');
  if (Object.values(data.observations).some(x=>typeof x!=='string'||x.length>600)) throw Error('戰鬥筆記過長。');
  if (Object.entries(data.settings).some(([key,value])=>(key==='spoilers'||key.startsWith('ability-'))&&typeof value!=='boolean')) {
    throw Error('劇透或騎乘能力欄位無效。');
  }
  if (Object.values(data.edits).some(x=>!Number.isSafeInteger(x)||x<0||x>data.revision)) throw Error('紀錄修訂無效。');
  for (const cell of Object.values(data.genes)) {
    if (!record(cell)||typeof cell.name!=='string'||cell.name.length>60||!elements.includes(cell.element)||
      !types.includes(cell.type)||typeof cell.locked!=='boolean') throw Error('個體基因格格式不相容。');
  }
}

export const stepList = stages.flatMap(chapter=>chapter.steps.map(step=>({...step,chapter})));
export const firstStep = state => stepList.find(step=>!state.steps[step.id]);
export const reached = state => firstStep(state)?.chapter.stage || stages.length;
export const regionsAt = (rows,stage) => rows.filter(row=>row.stage===stage);

export function abilityState(row,state) {
  const fly = Boolean(state.steps['r05-01']);
  if (row.stage>reached(state)) return '待到達';
  if (!row.gate?.length) return '可查看';
  if (row.gate.some(gate=>state.settings['ability-'+gate.replaceAll(' ','-')]||(gate==='Fly'&&fly))) return '能力已就緒';
  return '待回收';
}

const thresholds = {
  t09:['quests',1],t10:['quests',10],t11:['quests',100],t20:['barrels',10],t21:['heads',5],
  t22:['doubles',1],t23:['kinship',10],t24:['wins',500],t25:['rankS',50],t27:['eggs',50],
  t30:['level',99],t38:['fragments',9],t47:['gathers',100],t48:['zenny',1000000],
  t50:['catavan',10],t51:['fishing',10],
};
const ends = {t18:'floor-50',t19:'labyrinth-boss',t43:'cup-bronze',t44:'cup-silver',t45:'cup-gold',t46:'cup-platinum'};
const storyConditions = {t02:'r02-01',t03:'r03-01',t04:'r04-01',t05:'r04-03',t06:'r05-01',t07:'r06-01',t08:'r09-04',t17:'r04-04',t28:'r02-02'};
const count = (map, rows) => rows.filter(row=>map[row.id]).length;
export function estimate(id,state,data) {
  if (id==='t01') return {done:data.trophies.filter(t=>t.id!=='t01'&&state.trophies[t.id]).length, total:50};
  if (id==='t40') return {done:count(state.collection,books),total:books.length};
  if (id==='t41') return {done:count(state.collection,data.poogies),total:100};
  if (id==='t42') return {done:data.monsters.filter(m=>m.required!==false&&state.defeated[m.id]).length, total:null};
  if (thresholds[id]) {
    const [key,total] = thresholds[id];
    // The checklist records distinct quests. The in-game counter can include repeat completions.
    return {done:key==='quests'?count(state.quests,data.quests):null,total,inGame:true};
  }
  if (ends[id]) return {done:Number(Boolean(state.endgame[ends[id]])),total:1};
  if (storyConditions[id]) return {done:Number(Boolean(state.steps[storyConditions[id]])),total:1};
  if (friendship.some(q=>q.trophy===id)) {
    const done = count(state.quests,friendship.filter(q=>q.trophy===id));
    return {done:done+Number(Boolean(state.conditions[id])),total:friendship.filter(q=>q.trophy===id).length+1};
  }
  return {done:Number(Boolean(state.conditions[id])),total:1};
}

export function requireCell(cell) {
  return cell && cell.name.trim() && !cell.locked;
}
export function bingos(cells) {
  return bingoLines.flatMap(line=>{
    const cellsInLine=line.map(i=>cells[i]);
    if (!cellsInLine.every(requireCell)) return [];
    const [first] = cellsInLine;
    return [{line, element:first.element&&cellsInLine.every(x=>x.element===first.element)?first.element:'',
      type:first.type&&cellsInLine.every(x=>x.type===first.type)?first.type:''}];
  });
}

export function previewTransfer(cells,donor,target,mode) {
  if (!donor?.name?.trim()) throw Error('請輸入供體基因名稱。');
  if (mode==='gene'&&donor.slot!==target) throw Error('初代供體與受體必須使用同一格。');
  if (cells[target]?.locked) throw Error('受體目標格已鎖住。');
  const result=cells.slice();
  result[target]={name:donor.name,type:donor.type,element:donor.element,locked:false};
  return {result,replaced:cells[target]?.name||'',bingos:bingos(result)};
}
export const isManualCondition = id => !['t01','t40','t41','t42'].includes(id) &&
  !Object.hasOwn(thresholds,id) && !Object.hasOwn(ends,id) && !Object.hasOwn(storyConditions,id);
export const abilityEntries = Object.entries(abilities).filter(([name])=>['Jump','Fly','Swim','Ground Dive','Ivy Climb','Rock Breaker','Mega Breaker','Lava Dive'].includes(name));
