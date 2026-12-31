import {categories,collections} from './collection.js';
import {chapters,modes,steps} from './route.js';
import {lost} from './reference.js';
import {trophies} from './trophies.js';

export const gameId='minecraft-legends';
export const platform='PS5';
export const storagePrefix='game-companion.minecraft-legends.ps5.';
export const dataVersion='1.0.0';
export const groups=['worlds','steps','collection','trophies','lost','rewards'];
export const byId=new Map([...steps,...collections,...trophies,...lost].map(row=>[row.id,row]));
const defaultWorlds=Object.fromEntries(Object.keys(modes).map(mode=>[mode,{name:modes[mode],mode,archived:false}]));
const validId=/^[a-z][a-z0-9-]{0,95}$/;
const map=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const own=(value,key)=>Object.hasOwn(value,key)?value[key]:undefined;
export const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const fresh=()=>({
 gameId,platform,schema:1,contentVersion:dataVersion,revision:0,updatedAt:Date.now(),
 ...Object.fromEntries(groups.map(group=>[group,{}])),
 worlds:structuredClone(defaultWorlds),edits:{},
});

export function entryInfo(group,key){
 if(group==='worlds')return {id:key};
 if(group==='collection'||group==='steps'&&key.includes(':')){
  const [world,id,...extra]=key.split(':');
  if(id&&validId.test(world)&&validId.test(id)&&!extra.length)return {id,world};
 }else if(validId.test(key)){
  return {id:key};
 }
 throw Error('紀錄 ID 格式有誤。');
}
export function verifyProgress(data){
 if(!map(data)||data.gameId!==gameId||data.platform!==platform||data.schema!==1)
  throw Error('遊戲、平台或進度結構版本不符。');
 if(typeof data.contentVersion!=='string'||!/^1\.\d+\.\d+$/.test(data.contentVersion)||
    !Number.isSafeInteger(data.revision)||data.revision<0||!Number.isFinite(data.updatedAt)||data.updatedAt<0)
  throw Error('內容版本或修訂資訊有誤。');
 for(const group of groups){
  if(!map(data[group]))throw Error('進度分類格式有誤。');
  for(const [key,value] of Object.entries(data[group])){
   const {id,world}=entryInfo(group,key);
   if(group==='worlds'){
    if(!validId.test(key)||!map(value)||typeof value.name!=='string'||!value.name.trim()||
       value.name.length>48||!Object.hasOwn(modes,value.mode)||typeof value.archived!=='boolean')
     throw Error('世界資料有誤。');
    continue;
   }
   const row=byId.get(id);
   if(row&&row.group!==(group==='rewards'?'lost':group))throw Error('項目與進度分類不符。');
   if(world&&!own(data.worlds,world))throw Error('紀錄所屬的世界不存在。');
   if(row?.group==='steps'){
    const mode=chapters[row.chapter]?.mode;
    if(mode!==data.worlds[world]?.mode)throw Error('階段與世界模式不符。');
   }
   if(typeof value!=='boolean')throw Error('勾選資料有誤。');
  }
 }
 if(!map(data.edits))throw Error('修訂紀錄有誤。');
 for(const [key,revision] of Object.entries(data.edits)){
  const split=key.indexOf('/');
  if(!groups.includes(key.slice(0,split))||!Number.isSafeInteger(revision)||revision<1||revision>data.revision)
   throw Error('修訂紀錄有誤。');
  entryInfo(key.slice(0,split),key.slice(split+1));
 }
}
export const storeConfig={gameId,storagePrefix,fresh,validateProgress:verifyProgress,exportSyncState:false};
export const envelope=progress=>({gameId,platform,schemaVersion:1,dataVersion,exportedAt:new Date().toISOString(),progress});
export function parseBackup(raw){
 const archive=JSON.parse(raw);
 if(archive?.gameId!==gameId||archive.platform!==platform||archive.schemaVersion!==1)
  throw Error('此檔與本模組 PS5 備份版本不符。');
 verifyProgress(archive.progress);
 return archive.progress;
}
export function changesBetween(current,next,selectedGroups=groups){
 return selectedGroups.flatMap(group=>[...new Set([...Object.keys(current[group]),...Object.keys(next[group])])].flatMap(key=>{
  const before=own(current[group],key),after=own(next[group],key);
  return same(before,after)?[]:[{group,key,before,after}];
 }));
}
export function applyChanges(data,changes){
 const revision=data.revision+1;
 for(const {group,key,after} of changes){
  if(after===undefined)delete data[group][key];
  else Object.defineProperty(data[group],key,{value:after,writable:true,enumerable:true,configurable:true});
  data.edits[group+'/'+key]=revision;
 }
 // The shared store validates before it stamps the committed revision.
 data.revision=revision;
 return data;
}
export function revert(data,entry){
 if(entry.changes.some(({group,key})=>data.edits[group+'/'+key]!==entry.revision))
  throw Error('相同紀錄已再次變更，請回原處核對。');
 return applyChanges(data,entry.changes.map(change=>({...change,after:change.before})));
}
export const keyFor=(row,world)=>row.group==='collection'||row.group==='steps'&&row.chapter!=='multiplayer'
 ?world+':'+row.id:row.id;
export const done=(data,row,world)=>own(data[row.group],keyFor(row,world))===true;
export const collectionCount=(data,category,world)=>collections.filter(row=>row.category===category&&done(data,row,world)).length;
export const collectionTotal=category=>collections.filter(row=>row.category===category).length;
export const trackedCategories=Object.keys(categories);
