export const gameId='no-more-heroes-3',dataVersion='2026-12-15.2',storagePrefix='game-companion.'+gameId+'.';
export const groups=['steps','entities','trophies','crafted','owned','targets','inventory','counters','runs','story','machine','defense','settings'];
export const difficulties=['Berry Sweet','Bitter','Spicy','Carolina Reaper'];
export const machineDifficulties=['Berry Sweet','Bitter','Spicy','Carolina Reaper','Death'];
export const ranks=['','C','B','A','S','SS'];
export const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v),safe=id=>!['__proto__','prototype','constructor'].includes(id);
const integer=v=>Number.isSafeInteger(v)&&v>=0;
export const isDone=(p,g,id)=>p[g]?.[id]?.done===true;
export const rankLevel=r=>ranks.indexOf(r);
export function fresh(){return {gameId,platform:'ps5',schema:1,schemaVersion:1,dataVersion,moduleVersion:'1.0.0',revision:0,updatedAt:Date.now(),profileId:crypto.randomUUID(),...Object.fromEntries(groups.map(g=>[g,{}])),runs:{'run-1':{difficulty:'Bitter',parentRunId:null,cleared:false,clearSaveLabel:'',startedAt:Date.now()}},settings:{run:{value:'run-1'}}};}
function safeTree(v,depth=0){if(depth>60)throw Error('資料巢狀過深');if(!v||typeof v!=='object')return;for(const[k,x]of Object.entries(v)){if(!safe(k))throw Error('不安全資料鍵');safeTree(x,depth+1);}}
export function validateProgress(p){
 safeTree(p);if(!object(p)||p.gameId!==gameId||p.platform!=='ps5'||p.schema!==1||p.schemaVersion!==1)throw Error('遊戲、PS5平台或進度版本不符');
 if(!integer(p.revision)||!Number.isFinite(p.updatedAt)||p.updatedAt<0||typeof p.profileId!=='string'||typeof p.dataVersion!=='string'||p.dataVersion>dataVersion)throw Error('修訂、資料版本或個人識別不支援');
 for(const g of groups){if(!object(p[g]))throw Error('缺少紀錄群組：'+g);for(const[id,r]of Object.entries(p[g])){
  if(!safe(id)||!object(r))throw Error('無效紀錄：'+id);
  if(['steps','entities','trophies','crafted','targets'].includes(g)&&typeof r.done!=='boolean')throw Error('無效完成狀態');
  if(['owned','inventory'].includes(g)&&!integer(r.value))throw Error('數量必須是非負整數');
  if(g==='counters'&&(!Number.isFinite(r.value)||r.value<0||r.value>1e9||r.history!==undefined&&(!Array.isArray(r.history)||r.history.some(h=>!object(h)||!Number.isFinite(h.value)||h.value<0||!Number.isFinite(h.at)))))throw Error('Records數值／歷史無效');
  if(g==='settings'&&(typeof r.value!=='string'||r.value.length>120))throw Error('設定值無效');
  if(g==='settings'&&/^recipe:chip-(?:0[1-9]|[1-4]\d|5[0-2])$/.test(id)&&!(['reference',...(['recipe:chip-08','recipe:chip-10'].includes(id)?['pc-guide']:[])].includes(r.value)))throw Error('配方來源設定無效');
  if(g==='settings'&&/^race:race-(?:tale|purple)-0[1-3]$/.test(id)&&!['','Bronze','Silver','Gold'].includes(r.value))throw Error('機車任務評價無效');
  if(g==='counters'&&['throws','dodges','slots','crashes','destroymen','catch','combo'].includes(id)&&!integer(r.value))throw Error('次數紀錄必須為非負整數');
  if(g==='runs'&&(!difficulties.includes(r.difficulty)||typeof r.cleared!=='boolean'||typeof r.clearSaveLabel!=='string'||r.clearSaveLabel.length>100||!Number.isFinite(r.startedAt)))throw Error('周目紀錄無效');
  if(['story','machine','defense'].includes(g)&&(!ranks.includes(r.rank)||typeof r.cleared!=='boolean'||r.history!==undefined&&(!Array.isArray(r.history)||r.history.some(h=>!object(h)||!ranks.includes(h.rank)||!Number.isFinite(h.at)))))throw Error('評價無效；請依實際結算記錄C/B/A/S/SS');
  if(g==='machine'&&(!integer(r.attempts)||!integer(r.drops)))throw Error('嘗試／掉落數無效');
  if(r.keyRevision!==undefined&&!integer(r.keyRevision))throw Error('欄位修訂無效');
  if(r.updatedAt!==undefined&&(!Number.isFinite(r.updatedAt)||r.updatedAt<0))throw Error('欄位時間無效');
 }}
 if(!p.runs[p.settings.run?.value])throw Error('目前周目不存在');
 return p;
}
export const config={gameId,moduleVersion:'1.0.0',storagePrefix,exportSyncState:false,fresh,validateProgress};
export function writeRecord(p,group,id,value){if(!groups.includes(group)||!safe(id))throw Error('無效紀錄鍵');p[group][id]={...p[group][id],...clone(value),keyRevision:p.revision+1,updatedAt:Date.now()};return p;}
export async function editMany(store,changes){let undo;const progress=await store.update(p=>{undo={changes:changes.map(({group,id})=>({group,id,before:clone(p[group][id]),revision:p.revision+1}))};for(const{group,id,value}of changes)writeRecord(p,group,id,value);return p;});return{progress,undo};}
export const edit=(store,group,id,value)=>editMany(store,[{group,id,value}]);
export async function undoEdit(store,op){return store.update(p=>{for(const c of op.changes){if(p[c.group]?.[c.id]?.keyRevision!==c.revision)throw Error('此項已有後續變更，停止撤銷並保留新紀錄');if(c.group==='runs'&&c.before===undefined&&['steps','story'].some(g=>Object.keys(p[g]).some(k=>k.startsWith(c.id+'|'))))throw Error('新周目已有進度，停止撤銷建立操作');}for(const c of op.changes){if(c.before===undefined)delete p[c.group][c.id];else p[c.group][c.id]={...clone(c.before),keyRevision:p.revision+1,updatedAt:Date.now()};}return p;});}
export function selectedRecipe(p,c){const key=p.settings['recipe:'+c.id]?.value||'reference';if(key==='reference')return c.recipe;const variant=c.variants?.find(v=>v.id===key);if(!variant)throw Error('不支援的配方來源，請重新選擇：'+c.id);return variant;}
export function requirements(p,d,ids){const needs={},unknown=[],unknownCosts=[];let costUc=0;
 for(const id of ids){if(isDone(p,'crafted',id))continue;const c=d.chips.find(c=>c.id===id),recipe=c?selectedRecipe(p,c):null;if(!recipe){unknown.push(id);continue;}if(recipe.costUc===null)unknownCosts.push(id);else costUc+=recipe.costUc;for(const i of recipe.ingredients)needs[i.materialId]=(needs[i.materialId]||0)+i.qty;}
 return{rows:Object.entries(needs).map(([materialId,qty])=>({materialId,qty,owned:p.inventory[materialId]?.value||0,missing:Math.max(0,qty-(p.inventory[materialId]?.value||0))})),unknown,unknownCosts,costUc,complete:!unknown.length&&!unknownCosts.length};
}
export async function craftWithDeduction(store,d,id,expected){let undo;const progress=await store.update(p=>{const c=d.chips.find(x=>x.id===id),recipe=c?selectedRecipe(p,c):null;if(!recipe||recipe.costUc===null)throw Error('完整配方／Uc尚未核實，停止自動扣料');if(isDone(p,'crafted',id))throw Error('已製作；不重複扣料');const changes=[];for(const i of recipe.ingredients){const v=p.inventory[i.materialId]?.value||0;if(v<i.qty)throw Error('庫存不足，停止扣料');changes.push({group:'inventory',id:i.materialId,value:{value:v-i.qty}});}changes.push({group:'crafted',id,value:{done:true,recipeSource:p.settings['recipe:'+id]?.value||'reference'}},{group:'owned',id,value:{value:(p.owned[id]?.value||0)+1}});undo={changes:changes.map(c=>({...c,before:clone(p[c.group][c.id]),revision:p.revision+1}))};for(const c of changes)writeRecord(p,c.group,c.id,c.value);return p;},expected);return{progress,undo};}
export function storyBest(p,bossId){return Object.entries(p.story).filter(([k])=>k.endsWith('|'+bossId)).flatMap(([,r])=>[r.rank,...(r.history||[]).map(h=>h.rank)]).reduce((best,r)=>rankLevel(r)>rankLevel(best)?r:best,'');}
export const nextStep=(p,d)=>d.steps.find(s=>!isDone(p,'steps',s.phase==='story'?p.settings.run.value+'|'+s.id:s.id));
export function envelope(p){return{format:'game-companion-backup',gameId,platform:'ps5',schemaVersion:1,dataVersion,revision:p.revision,exportedAt:new Date().toISOString(),progress:clone(p)};}
export function parseImport(raw){
 const parsed=JSON.parse(raw),stack=[];for(const t of raw.match(/"(?:\\.|[^"\\])*"|[{}\[\]:,]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/g)||[]){const f=stack.at(-1);if(t==='{'||t==='['){stack.push({object:t==='{',keys:new Set(),key:t==='{'});if(stack.length>60)throw Error('巢狀過深');}else if(t==='}'||t===']')stack.pop();else if(t===','){if(f?.object)f.key=true;}else if(f?.object&&f.key&&t.startsWith('"')){const k=JSON.parse(t);if(f.keys.has(k))throw Error('JSON重複鍵：'+k);f.keys.add(k);f.key=false;}}return parsed;
}
export function importData(value){let p=value;if(value?.recoveryBundle?.localRaw){if(value.gameId!==gameId)throw Error('遊戲不符');p=parseImport(value.recoveryBundle.localRaw);}else if(value?.format){if(value.format!=='game-companion-backup'||value.gameId!==gameId||value.platform!=='ps5'||value.schemaVersion!==1)throw Error('備份遊戲、平台或版本不符');p=value.progress;}else if(Array.isArray(value?.records)){if(value.gameId!==gameId)throw Error('遊戲不符');p=value.records.find(r=>r.key==='progress')?.value;}return validateProgress(clone(p));}
export function differences(a,b){const rows=[];for(const g of groups)for(const id of new Set([...Object.keys(a[g]),...Object.keys(b[g])])){if(JSON.stringify(a[g][id])!==JSON.stringify(b[g][id]))rows.push({group:g,id,local:clone(a[g][id]),incoming:clone(b[g][id]),missing:b[g][id]===undefined,older:(b[g][id]?.updatedAt||0)<(a[g][id]?.updatedAt||0)});}for(const id of new Set([...Object.keys(a),...Object.keys(b)]))if(!groups.includes(id)&&!['gameId','platform','schema','schemaVersion','dataVersion','moduleVersion','revision','updatedAt'].includes(id)&&JSON.stringify(a[id])!==JSON.stringify(b[id]))rows.push({group:'metadata',id,local:clone(a[id]),incoming:clone(b[id]),missing:b[id]===undefined});return rows;}
export function applyDifferences(p,rows,selected,older=false){for(const r of rows){if(!selected.has(r.group+'/'+r.id)||r.missing)continue;if(r.older&&!older)throw Error('來源紀錄較舊，請核對後確認');if(!safe(r.id))throw Error('不安全ID');if(r.group==='metadata')p[r.id]=clone(r.incoming);else writeRecord(p,r.group,r.id,r.incoming);}return validateProgress(p);}
