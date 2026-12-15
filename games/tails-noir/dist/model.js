import {trophies,trackers,stepsFor,nextStep as findNext} from './data.js';
export const gameId='tails-noir',storagePrefix='game-companion.tails-noir.';
export const groups=['steps','operations','trackers','trophies','settings'];
export const clone=v=>v===undefined?undefined:structuredClone(v);
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const safe=k=>!['__proto__','prototype','constructor'].includes(k);
export function fresh(){return {gameId,platform:'ps5',schema:1,schemaVersion:1,moduleVersion:'1.2.0',dataVersion:'2026-12-15.2',revision:0,updatedAt:Date.now(),steps:{},operations:{},trackers:{},trophies:{},settings:{}};}
const validId=(g,id)=>g==='trophies'?trophies.some(t=>t.id===id):g==='settings'?/^(activeRun|attempts|version|readingStageId|readingStepId|plan\.r[1-9]\d*)$/.test(id):g==='steps'?/^tn\.r[1-9]\d*\.a[1-5]\.\d{2}$/.test(id):g==='operations'?/^tn\.r[1-9]\d*\.a[1-5]\.\d{2}\.op\.[AB]\.(?:\d{2}|d\.[a-z][a-z-]+\.\d{2})$/.test(id):/^r[1-9]\d*\.tn\.(id|book|smell|geezer|tc|affirm|cruel|special)\.\d{2}\.\d{2}$/.test(id);
export const known=Object.fromEntries(groups.map(g=>[g,{has:id=>validId(g,id)}]));
function safeTree(v,depth=0){if(depth>40)throw Error('資料巢狀過深');if(!v||typeof v!=='object')return;for(const [k,x] of Object.entries(v)){if(!safe(k))throw Error('不安全的資料鍵');safeTree(x,depth+1);}}
export function validateProgress(p){
 safeTree(p);
 if(!object(p)||p.gameId!==gameId||p.platform!=='ps5'||p.schema!==1||p.schemaVersion!==1)throw Error('遊戲、平台或進度版本不支援；原紀錄保留。');
 if(!Number.isSafeInteger(p.revision)||p.revision<0||!Number.isFinite(p.updatedAt)||p.updatedAt<0)throw Error('修訂或時間無效');
 for(const g of groups){if(!object(p[g]))throw Error('缺少進度欄位：'+g);for(const [id,r] of Object.entries(p[g])){
  if(!safe(id)||!object(r))throw Error('紀錄型別無效：'+id);
  if(g==='settings'){
   if(typeof r.value!=='string'||r.value.length>1000)throw Error('偏好型別無效');
   if(['activeRun','attempts'].includes(id)&&(!/^[1-9]\d*$/.test(r.value)||Number(r.value)>1000||id==='attempts'&&Number(r.value)<3))throw Error('輪次無效');
   if(id.startsWith('plan.')){const v=JSON.parse(r.value);if(!['A','B'].includes(v.variant)||!['howard','wallace','mixed'].includes(v.identity)||!['blank','letter'].includes(v.paper)||['trust','harsh','tc'].some(k=>typeof v[k]!=='boolean')||v.quiet!==undefined&&typeof v.quiet!=='boolean'||v.goal!==undefined&&!['books','remaining'].includes(v.goal))throw Error('路線方案無效');}
   if(id==='readingStageId'&&r.value&&!/^r[1-9]\d*\.a[1-5]$/.test(r.value))throw Error('閱讀階段無效');
   if(id==='readingStepId'&&r.value&&!known.steps.has(r.value))throw Error('閱讀步驟無效');
  }else if(typeof r.done!=='boolean')throw Error('完成狀態無效：'+id);
  if(g==='trackers'&&r.choice!==undefined&&!['Howard','Wallace'].includes(r.choice))throw Error('姓名紀錄無效');
  if(r.keyRevision!==undefined&&(!Number.isSafeInteger(r.keyRevision)||r.keyRevision<0))throw Error('項目修訂無效');
  if(r.updatedAt!==undefined&&(!Number.isFinite(r.updatedAt)||r.updatedAt<0))throw Error('項目時間無效');
 }}if(Number(p.settings.activeRun?.value||1)>Number(p.settings.attempts?.value||3))throw Error('遊玩輪次超出既有嘗試');return p;
}
export const config={gameId,moduleVersion:'1.2.0',storagePrefix,exportSyncState:false,fresh,validateProgress};
export const isDone=(p,g,id)=>p[g]?.[id]?.done===true;
export const count=(p,g,rows)=>rows.filter(r=>isDone(p,g,r.id)).length;
export const nextStep=findNext;
export function writeRecord(p,g,id,value){
 if(!groups.includes(g)||!safe(id)||!known[g].has(id))throw Error('未知項目：'+id);
 p[g][id]={...p[g][id],...clone(value),keyRevision:p.revision+1,updatedAt:Date.now()};return p;
}
export async function editMany(store,changes){
 const seen=new Set();let undo;
 const progress=await store.update(p=>{
  undo={changes:[],revision:p.revision+1};
  for(const change of changes){const {group,id,value}=change;const key=group+'/'+id;if(seen.has(key))throw Error('重複修改項目');seen.add(key);if(Object.hasOwn(change,'expected')&&JSON.stringify(p[group]?.[id])!==JSON.stringify(change.expected))throw Error('此項已有其他分頁變更；重新載入後再操作。');undo.changes.push({group,id,before:clone(p[group]?.[id])});writeRecord(p,group,id,value);}
  return p;
 });return {progress,undo};
}
export const edit=(store,group,id,value,expected)=>editMany(store,[{group,id,value,expected}]);
export async function undoEdit(store,op){if(!op)throw Error('沒有可撤銷操作');return store.update(p=>{
 for(const {group,id} of op.changes)if(p[group]?.[id]?.keyRevision!==op.revision)throw Error('同欄位已有後續變更；已停止整批撤銷，保留較新紀錄。');
 for(const {group,id,before} of op.changes)p[group][id]={...clone(before||(group==='settings'?{value:''}:{done:false})),keyRevision:p.revision+1,updatedAt:Date.now()};
 return p;
});}
export function envelope(p){return {format:'game-companion-backup',gameId,platform:'ps5',schemaVersion:1,revision:p.revision,exportedAt:new Date().toISOString(),progress:clone(p)};}
export function importData(v){
 let p=v;
 if(v?.recoveryBundle?.localRaw){if(v.gameId!==gameId)throw Error('遊戲不符');p=JSON.parse(v.recoveryBundle.localRaw);}
 else if(v?.format){if(v.format!=='game-companion-backup'||v.gameId!==gameId||v.platform!=='ps5'||v.schemaVersion!==1)throw Error('備份遊戲或版本不支援');p=v.progress;}
 else if(Array.isArray(v?.records)){if(v.gameId!==gameId)throw Error('遊戲不符');p=v.records.find(r=>r.key==='progress')?.value;}
 p=validateProgress(clone(p));
 // 未知ID保留於原群組及封存，只由已知定義計入統計；未來版本仍可復原。
 return p;
}
export function differences(a,b){const rows=[];
 for(const g of groups)for(const id of new Set([...Object.keys(a[g]),...Object.keys(b[g])])){
  const local=a[g][id],incoming=b[g][id];if(JSON.stringify(local)!==JSON.stringify(incoming))rows.push({group:g,id,local:clone(local),incoming:clone(incoming),missing:incoming===undefined,older:incoming?.updatedAt<local?.updatedAt});
 }
 for(const id of new Set([...Object.keys(a),...Object.keys(b)]))if(!groups.includes(id)&&!['gameId','platform','schema','schemaVersion','moduleVersion','dataVersion','revision','updatedAt'].includes(id)&&JSON.stringify(a[id])!==JSON.stringify(b[id]))rows.push({group:'metadata',id,local:clone(a[id]),incoming:clone(b[id]),missing:b[id]===undefined});
 return rows;
}
export function applyDifferences(p,rows,selected,allowOlder=false){for(const r of rows){
 if(r.missing||!selected.has(r.group+'/'+r.id))continue;
 if(r.older&&!allowOlder)throw Error('來源較舊，請先核對並確認');if(!safe(r.id))throw Error('不安全的資料鍵');
 if(r.group==='metadata')p[r.id]=clone(r.incoming);else p[r.group][r.id]={...p[r.group][r.id],...clone(r.incoming),keyRevision:p.revision+1,updatedAt:Date.now()};
 }return p;}
