import {levels,checks,trophies,acts} from './data.js';
export const gameId='tin-hearts',storagePrefix='game-companion.tin-hearts.';
export const groups=['levels','steps','soldiers','checks','trophies','settings'];
export const clone=v=>v===undefined?undefined:structuredClone(v);
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const safe=k=>!['__proto__','prototype','constructor'].includes(k);
export const known={levels:new Set(levels.map(r=>r.id)),steps:new Set(levels.flatMap(l=>l.phases.flatMap(p=>[p.id,...(p.operations||[]).map(x=>x.id)]))),soldiers:new Set(levels.map(l=>l.id)),checks:new Set(checks.map(r=>r.id)),trophies:new Set(trophies.map(r=>r.id)),settings:new Set(['answers','version','region','readCursor','estimatedDeaths',...acts.filter(a=>a.limit).map(a=>'hints.'+a.id)])};
export function fresh(){return {gameId,platform:'ps5',schema:1,schemaVersion:1,moduleVersion:'1.0.0',dataVersion:'2026-12-15.2',revision:0,updatedAt:Date.now(),levels:{},steps:{},soldiers:{},checks:{},trophies:{},settings:{}};}
function safeTree(v,depth=0){if(depth>40)throw Error('資料巢狀過深');if(!v||typeof v!=='object')return;for(const [k,x] of Object.entries(v)){if(!safe(k))throw Error('不安全的資料鍵');safeTree(x,depth+1);}}
export function validateProgress(p){
 safeTree(p);
 if(!object(p)||p.gameId!==gameId||p.platform!=='ps5'||p.schema!==1||p.schemaVersion!==1)throw Error('遊戲、平台或進度版本不支援；原紀錄保留。');
 if(!Number.isSafeInteger(p.revision)||p.revision<0||!Number.isFinite(p.updatedAt)||p.updatedAt<0)throw Error('修訂或時間無效');
 for(const g of groups){if(!object(p[g]))throw Error('缺少進度欄位：'+g);for(const [id,r] of Object.entries(p[g])){
  if(!safe(id)||!object(r))throw Error('紀錄型別無效：'+id);
  if(g==='settings'){
   if(id.startsWith('hints.')||id==='estimatedDeaths'){
    if(r.value!==null&&(!Number.isSafeInteger(r.value)||r.value<0||r.value>1000000))throw Error('計數須為0到1000000的整數或未知');
   }else{
    if(typeof r.value!=='string'||r.value.length>100)throw Error('偏好型別無效');
    if(id==='answers'&&!['','show','hide'].includes(r.value))throw Error('解答偏好無效');
    if(id==='readCursor'&&r.value&&!known.levels.has(r.value))throw Error('閱讀位置無效');
   }
  }else if(typeof r.done!=='boolean')throw Error('完成狀態無效：'+id);
  if(r.keyRevision!==undefined&&(!Number.isSafeInteger(r.keyRevision)||r.keyRevision<0))throw Error('項目修訂無效');
  if(r.updatedAt!==undefined&&(!Number.isFinite(r.updatedAt)||r.updatedAt<0))throw Error('項目時間無效');
 }}return p;
}
export const config={gameId,moduleVersion:'1.0.0',storagePrefix,exportSyncState:false,fresh,validateProgress};
export const isDone=(p,g,id)=>p[g]?.[id]?.done===true;
export const chickenEvidence=p=>checks.filter(c=>(c.kind==='chicken'||c.chickenAlternative)&&isDone(p,'checks',c.id)).length;
export const count=(p,g,rows)=>rows.filter(r=>isDone(p,g,r.id)).length;
export const nextLevel=p=>levels.find(l=>!isDone(p,'levels',l.id));
export const hintState=(p,actId)=>{const a=acts.find(a=>a.id===actId),n=p.settings['hints.'+actId]?.value;return n===null||n===undefined?'unknown':n<a.limit?'safe':'over';};
export function conditionReady(p,t){
 if(t.id==='th.trophy.no-harm-no-fowl')return chickenEvidence(p)>=18;
 if(t.id==='th.trophy.stop-yolking')return chickenEvidence(p)>0;
 const soldierActs={'th.trophy.lofty-ambitions':'act1','th.trophy.full-house':'act2','th.trophy.well-oiled-machine':'act3'};
 if(soldierActs[t.id]||t.id==='th.trophy.complete-collection')return levels.filter(l=>l.soldierApplicability==='applicable'&&(!soldierActs[t.id]||l.actId===soldierActs[t.id])).every(l=>isDone(p,'soldiers',l.id));
 if(t.checkIds.length)return t.checkIds.every(id=>isDone(p,'checks',id));
 if(t.id==='th.trophy.greatest-toymaker')return trophies.filter(x=>x.id!==t.id).every(x=>isDone(p,'trophies',x.id));
 const hintActs={'th.trophy.craftsman':'act1','th.trophy.provider':'act2','th.trophy.industrialist':'act3','th.trophy.enlightened':'act4'};
 return hintActs[t.id]?hintState(p,hintActs[t.id])==='safe'&&levels.filter(l=>l.actId===hintActs[t.id]).every(l=>isDone(p,'levels',l.id)):false;
}
export function writeRecord(p,g,id,value){
 if(!groups.includes(g)||!safe(id)||!known[g].has(id))throw Error('未知項目：'+id);
 p[g][id]={...p[g][id],...clone(value),keyRevision:p.revision+1,updatedAt:Date.now()};return p;
}
export async function editMany(store,changes){
 const seen=new Set();let undo;
 const progress=await store.update(p=>{
  undo={changes:[],revision:p.revision+1};
  for(const {group,id,value} of changes){const key=group+'/'+id;if(seen.has(key))throw Error('重複修改項目');seen.add(key);undo.changes.push({group,id,before:clone(p[group]?.[id])});writeRecord(p,group,id,value);}
  return p;
 });return {progress,undo};
}
export const edit=(store,group,id,value)=>editMany(store,[{group,id,value}]);
export async function undoEdit(store,op){if(!op)throw Error('沒有可撤銷操作');return store.update(p=>{
 for(const {group,id} of op.changes)if(p[group]?.[id]?.keyRevision!==op.revision)throw Error('同欄位已有後續變更；已停止整批撤銷，保留較新紀錄。');
 for(const {group,id,before} of op.changes)p[group][id]={...clone(before||(group==='settings'?{value:id.startsWith('hints.')||id==='estimatedDeaths'?null:''}:{done:false})),keyRevision:p.revision+1,updatedAt:Date.now()};
 return p;
});}
export function envelope(p){return {format:'game-companion-backup',gameId,platform:'ps5',schemaVersion:1,revision:p.revision,exportedAt:new Date().toISOString(),progress:clone(p)};}
export function importData(v){
 let p=v;
 if(v?.recoveryBundle?.localRaw){if(v.gameId!==gameId)throw Error('遊戲不符');p=JSON.parse(v.recoveryBundle.localRaw);}
 else if(v?.format){if(v.format!=='game-companion-backup'||v.gameId!==gameId||v.platform!=='ps5'||v.schemaVersion!==1)throw Error('備份遊戲或版本不支援');p=v.progress;}
 else if(Array.isArray(v?.records)){if(v.gameId!==gameId)throw Error('遊戲不符');p=v.records.find(r=>r.key==='progress')?.value;}
 p=validateProgress(clone(p));
 for(const g of groups)for(const id of Object.keys(p[g]))if(!known[g].has(id))throw Error('未知ID '+g+'/'+id+'；原文已保護，停止覆蓋。');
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
