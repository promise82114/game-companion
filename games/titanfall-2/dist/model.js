export const gameId='titanfall-2';
export const storagePrefix='game-companion.'+gameId+'.';
export const groups=['steps','helmets','loadouts','trophies','settings','missions'];
export const clone=value=>value===undefined?undefined:JSON.parse(JSON.stringify(value));
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const safe=id=>!['__proto__','prototype','constructor'].includes(id);
export function fresh(){return {gameId,platform:'ps4',schema:1,schemaVersion:1,moduleVersion:'1.0.0',dataVersion:'2026-12-02.1',revision:0,updatedAt:Date.now(),profileId:globalThis.crypto.randomUUID(),readingPosition:{},expandedOverrides:{},...Object.fromEntries(groups.map(g=>[g,{}]))};}
function safeTree(value){if(!value||typeof value!=='object')return;for(const [key,item] of Object.entries(value)){if(!safe(key))throw Error('不安全的資料鍵');safeTree(item);}}
export function validateProgress(p){
 safeTree(p);
 if(!object(p)||p.gameId!==gameId||p.platform!=='ps4'||p.schema!==1||p.schemaVersion!==1)throw Error('遊戲識別、平台或進度版本不符，已停止寫入。');
 if(!Number.isSafeInteger(p.revision)||p.revision<0||!Number.isFinite(p.updatedAt)||p.updatedAt<0)throw Error('修訂或時間欄位損壞。');
 if(typeof p.profileId!=='string'||!object(p.readingPosition)||!object(p.expandedOverrides)||typeof p.dataVersion!=='string'||p.dataVersion>'2026-12-02.1')throw Error('個人資料或攻略版本不支援');
 for(const group of groups){if(!object(p[group]))throw Error('缺少進度欄位：'+group);for(const [id,row] of Object.entries(p[group])){
  if(!safe(id)||!object(row))throw Error('無效紀錄：'+id);
  if(group==='settings'){if(typeof row.value!=='string'||row.value.length>100)throw Error('閱讀偏好無效');}
  else if(group==='missions'){if(!['','Easy','Regular','Hard','Master'].includes(row.value))throw Error('章節難度無效');}
  else if(typeof row.done!=='boolean')throw Error('完成狀態無效：'+id);
  if(row.keyRevision!==undefined&&(!Number.isSafeInteger(row.keyRevision)||row.keyRevision<0))throw Error('項目修訂無效');
  if(row.updatedAt!==undefined&&(!Number.isFinite(row.updatedAt)||row.updatedAt<0))throw Error('項目時間無效');
 }}return p;
}
export const config={gameId,moduleVersion:'1.0.0',storagePrefix,driveProjectId:'game-companion.'+gameId,exportSyncState:false,fresh,validateProgress};
export const isDone=(p,group,id)=>p[group]?.[id]?.done===true;
export const count=(p,group,rows)=>rows.filter(r=>isDone(p,group,r.id)).length;
export const nextStep=(p,d)=>d.steps.find(s=>!s.optional&&!isDone(p,'steps',s.id));
export function targetIds(p,d){
 const difficulty=p.settings.difficulty?.value||'Master',rank=['Easy','Regular','Hard','Master'].indexOf(difficulty);
 const ids=d.trophies.filter(t=>t.id!=='T01'&&(!['T02','T03'].includes(t.id)||p.settings[t.id]?.value==='yes')&&(t.category!=='多人'||p.settings.multiplayer?.value!=='no')&&(!['T42','T43','T44'].includes(t.id)||Number(t.id.slice(1))-41<=rank)).map(t=>t.id);
 if(ids.length===50)ids.unshift('T01');return ids;
}
export function suggestions(p,d){const n=count(p,'helmets',d.helmets),out={};for(const [id,min] of [['T46',10],['T47',25],['T48',46]])if(n>=min)out[id]='頭盔紀錄達標，請核對實際跳盃';if(count(p,'loadouts',d.loadouts)===8)out.T45='8配置紀錄達標，請核對實際跳盃';
 const levels=['Easy','Regular','Hard','Master'];for(let i=1;i<=3;i++)if(d.missions.every(m=>levels.indexOf(p.missions[m.id]?.value)>=i))out['T'+(41+i)]='九章手填難度紀錄達標，請核對實際跳盃';return out;}
let catalog;
export function setCatalog(d){catalog=d;}
export function validateIds(p){if(!catalog)throw Error('攻略尚未載入，停止匯入');for(const [g,rows] of [['steps',catalog.steps],['helmets',catalog.helmets],['loadouts',catalog.loadouts],['trophies',catalog.trophies],['missions',catalog.missions]])for(const id of Object.keys(p[g]))if(!rows.some(r=>r.id===id))throw Error('未知項目ID：'+g+'/'+id+'；原文已封存，停止套用');
 for(const [id,row] of Object.entries(p.settings)){if(!['difficulty','T02','T03','multiplayer'].includes(id))throw Error('未知設定ID：'+id);if(id==='difficulty'?!['Easy','Regular','Hard','Master'].includes(row.value):!['yes','no'].includes(row.value))throw Error('設定值無效');}return p;}
export function parseImport(raw){
 const parsed=JSON.parse(raw),stack=[];const tokens=raw.match(/"(?:\\.|[^"\\])*"|[{}\[\]:,]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/g)||[];
 for(const t of tokens){const f=stack.at(-1);if(t==='{'||t==='['){stack.push({object:t==='{',keys:new Set(),key:t==='{'});if(stack.length>80)throw Error('JSON巢狀過深');}else if(t==='}'||t===']')stack.pop();else if(t===','){if(f?.object)f.key=true;}else if(f?.object&&f.key&&t.startsWith('"')){const key=JSON.parse(t);if(f.keys.has(key))throw Error('JSON重複鍵：'+key);f.keys.add(key);f.key=false;}}
 return parsed;
}
export function writeRecord(p,group,id,value){
 if(!groups.includes(group)||!safe(id))throw Error('無效項目');
 p[group][id]={...p[group][id],...clone(value),keyRevision:p.revision+1,updatedAt:Date.now()};return p;
}
export async function edit(store,group,id,value){let undo;const p=await store.update(p=>{undo={group,id,before:clone(p[group][id]),revision:p.revision+1};return writeRecord(p,group,id,value);});return {progress:p,undo};}
export async function editMany(store,changes){let undo;const progress=await store.update(p=>{undo={changes:changes.map(({group,id})=>({group,id,before:clone(p[group][id]),revision:p.revision+1}))};for(const {group,id,value} of changes)writeRecord(p,group,id,value);return p;});return {progress,undo};}
export async function undoEdit(store,op){return store.update(p=>{
 const changes=op.changes||[op];
 for(const change of changes)if(p[change.group]?.[change.id]?.keyRevision!==change.revision)throw Error('此項目已有後續變更，撤銷已停止；保留較新的紀錄。');
 for(const change of changes){const blank=['settings','missions'].includes(change.group)?{value:change.group==='missions'?'':change.id==='difficulty'?'Master':change.id==='multiplayer'?'yes':'no'}:{done:false};p[change.group][change.id]={...clone(change.before||blank),keyRevision:p.revision+1,updatedAt:Date.now()};}return p;
 });}
export function envelope(p){return {format:'game-companion-backup',gameId,platform:'ps4',schemaVersion:1,dataVersion:p.dataVersion,exportedAt:new Date().toISOString(),progress:clone(p)};}
export function importData(value){
 let p=value;if(value?.recoveryBundle?.localRaw){if(value.gameId!==gameId)throw Error('遊戲識別不符');p=JSON.parse(value.recoveryBundle.localRaw);}
 else if(value?.format){if(value.format!=='game-companion-backup'||value.gameId!==gameId||value.platform!=='ps4'||value.schemaVersion!==1)throw Error('備份格式或版本不支援');p=value.progress;}
 else if(Array.isArray(value?.records)){if(value.gameId!==gameId)throw Error('遊戲識別不符');p=value.records.find(r=>r.key==='progress')?.value;}
 return validateIds(validateProgress(clone(p)));
}
export function differences(local,incoming){const rows=[];
 for(const group of groups)for(const id of new Set([...Object.keys(local[group]),...Object.keys(incoming[group])])){
  const a=local[group][id],b=incoming[group][id];if(JSON.stringify(a)!==JSON.stringify(b))rows.push({group,id,local:clone(a),incoming:clone(b),missing:b===undefined,older:b?.updatedAt!==undefined&&a?.updatedAt!==undefined&&b.updatedAt<a.updatedAt});
 }
 for(const id of new Set([...Object.keys(local),...Object.keys(incoming)]))if(!groups.includes(id)&&!['gameId','platform','schema','schemaVersion','moduleVersion','dataVersion','revision','updatedAt'].includes(id)&&JSON.stringify(local[id])!==JSON.stringify(incoming[id]))rows.push({group:'metadata',id,local:clone(local[id]),incoming:clone(incoming[id]),missing:incoming[id]===undefined});
 return rows;
}
export function applyDifferences(p,rows,selected,allowOlder=false){for(const row of rows){if(!selected.has(row.group+'/'+row.id)||row.missing)continue;if(row.older&&!allowOlder)throw Error('來源較舊；請先核對舊紀錄再重新確認。');if(!safe(row.id))throw Error('無效鍵');if(row.group==='metadata')p[row.id]=clone(row.incoming);else p[row.group][row.id]={...p[row.group][row.id],...clone(row.incoming),keyRevision:p.revision+1,updatedAt:Date.now()};}validateProgress(p);return p;}
