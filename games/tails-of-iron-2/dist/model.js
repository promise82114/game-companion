import {chapters,dataVersion,pois,regions,sources} from './world.js';
import {steps} from './route.js';
import {collectibles,extras,hunts} from './collections.js';
import {buildings,crafting,enemies,materials,trophies} from './checklists.js';

export const gameId='tails-of-iron-2';
export const platform='PS5';
export const storagePrefix='game-companion.tails-of-iron-2.ps5.';
export const records=[...steps,...collectibles,...hunts,...extras,...buildings,...crafting,...enemies,...materials,...trophies];
export const byId=new Map([...records,...chapters,...pois,...regions,...sources,...buildings.flatMap(row=>row.levels)].map(row=>[row.id,row]));
export const numeric={buildings:3,counts:999999,inventory:999999};
export const groups=['steps','quests','acquired','delivered','trophies','meals','buildings','counts','inventory','visited','revisit'];
const own=(obj,key)=>Object.hasOwn(obj,key)?obj[key]:undefined;
export const value=(progress,group,key)=>own(progress[group],key);
export function isDone(progress,id){
 const row=byId.get(id);
 if(row?.buildingId)return (value(progress,'buildings',row.buildingId)||0)>=row.level;
 if(!row?.group)return false;
 const stored=value(progress,row.group,id);
 return row.minimum?stored>=row.minimum:stored===true;
}
export const nextStep=(progress,scope)=>steps.find(row=>row.scope===scope&&row.priority==='required'&&!isDone(progress,row.id));
export const fresh=()=>({
 gameId,platform,schema:1,contentVersion:dataVersion,revision:0,updatedAt:Date.now(),
 ...Object.fromEntries(groups.map(group=>[group,{}])),
});
const isObject=object=>object!==null&&typeof object==='object'&&!Array.isArray(object);
const keyPattern=/^[a-z][a-z0-9-]{0,95}$/;
export function verifyProgress(progress){
 if(!isObject(progress)||progress.gameId!==gameId||progress.platform!==platform||progress.schema!==1)
  throw Error('遊戲、平台或進度結構版本不符。');
 const version=progress.contentVersion;
 if(typeof version!=='string'||!/^\d+\.\d+\.\d+$/.test(version)||
   Number(version.split('.')[0])>Number(dataVersion.split('.')[0]))
  throw Error('內容版本不相容。');
 if(!Number.isSafeInteger(progress.revision)||progress.revision<0||
   !Number.isFinite(progress.updatedAt)||progress.updatedAt<0)throw Error('進度修訂資訊有誤。');
 for(const group of groups){
  if(!isObject(progress[group]))throw Error('進度分類格式有誤。');
  for(const [key,entry] of Object.entries(progress[group])){
   const known=byId.get(key);
   const expected=group==='revisit'||group==='visited'?pois.some(poi=>poi.id===key):
     known?.group===group||(group==='delivered'&&known?.category==='fish');
   if(!keyPattern.test(key)||(known&&!expected))throw Error('項目與進度分類不符（'+key+'）。');
   if(Object.hasOwn(numeric,group)){
    if(!Number.isSafeInteger(entry)||entry<0||entry>numeric[group])throw Error('數值超出範圍（'+key+'）。');
   }else if(typeof entry!=='boolean')throw Error('勾選格式有誤（'+key+'）。');
  }
 }
}
export const storeConfig={gameId,storagePrefix,fresh,validateProgress:verifyProgress,exportSyncState:false};
export const envelope=progress=>({gameId,platform,schemaVersion:1,dataVersion,exportedAt:new Date().toISOString(),progress});
export function parseBackup(raw){
 const archive=JSON.parse(raw);
 if(archive?.gameId!==gameId||archive.platform!==platform||archive.schemaVersion!==1)throw Error('此檔案與 PS5 模組或備份版本不符。');
 verifyProgress(archive.progress);
 return archive.progress;
}
export function mergeImport(current,incoming){
 // Missing known rows are removals. Unknown rows and fields remain recoverable.
 const next=structuredClone(current);
 const metadata=new Set(['gameId','platform','schema','contentVersion','revision','updatedAt',...groups]);
 for(const [key,entry] of Object.entries(incoming)){
  if(!metadata.has(key))Object.defineProperty(next,key,{value:entry,enumerable:true,writable:true,configurable:true});
 }
 for(const group of groups){
  for(const key of Object.keys(next[group]))if(byId.has(key)&&!Object.hasOwn(incoming[group],key))delete next[group][key];
  Object.assign(next[group],incoming[group]);
 }
 verifyProgress(next);
 return next;
}
