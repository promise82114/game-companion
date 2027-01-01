export const gameId = 'resident-evil-requiem';
export const version = '0.1.1';
export const groups = ['runs','trophies','global','steps','runCollectibles'];
export const initialRun = {r1:'first',r2:'speed',r3:'insanity'};
export const fresh = () => ({
  gameId, schema:1, moduleVersion:version, updatedAt:Date.now(), revision:0,
  runs:{
    first:{template:'r1',difficulty:'casual',number:1},
    speed:{template:'r2',difficulty:'casual',number:1},
    insanity:{template:'r3',difficulty:'insanity',number:1}
  },
  trophies:{},global:{},steps:{},runCollectibles:{}
});

const isObject = value => value !== null && typeof value==='object' && !Array.isArray(value);
const safeKey = /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,175}$/;
const validKey = key => safeKey.test(key) && !['constructor','prototype'].includes(key);

export function validateProgress(data) {
  if (!isObject(data)||data.gameId!==gameId||data.schema!==1) throw Error('遊戲識別或進度版本不符。');
  if (!Number.isSafeInteger(data.revision)||data.revision<0||!Number.isFinite(data.updatedAt)||data.updatedAt<0 ||
      typeof data.moduleVersion!=='string'||!/^\d+\.\d+\.\d+$/.test(data.moduleVersion)) throw Error('進度版本或修訂欄位無法識別。');
  for (const group of groups) {
    if (!isObject(data[group])) throw Error('進度欄位格式不符：'+group);
    for (const [key,value] of Object.entries(data[group])) {
      if (!validKey(key)) throw Error('資料包含無效的識別鍵。');
      if (group!=='runs'&&typeof value!=='boolean') throw Error('勾選紀錄須為布林值。');
      if (group==='runs'&&(!isObject(value)||!['r1','r2','r3'].includes(value.template)||
        !(value.template==='r3'?['insanity']:value.template==='r2'?['casual']:['casual','standard']).includes(value.difficulty)||
        !Number.isSafeInteger(value.number)||value.number<1)) throw Error('周目紀錄格式不符。');
    }
  }
  for (const [template,id] of Object.entries(initialRun)) {
    if (!Object.hasOwn(data.runs,id)||data.runs[id].template!==template) throw Error('預設周目缺失或身分不符。');
  }
  for (const group of ['steps','runCollectibles']) for (const key of Object.keys(data[group])) {
    const [id,item,...rest] = key.split(':');
    if (!Object.hasOwn(data.runs,id)||!validKey(item??'')||rest.length) throw Error('進度列的周目識別不符。');
  }
}

export const config = {gameId,moduleVersion:version,storagePrefix:'game-companion.'+gameId+'.',
  exportSyncState:false,fresh,validateProgress};
export const globalItem = type => type==='file'||type==='raccoon';
export const itemKey = (item,runId) => globalItem(item.type)?['global',item.id]:['runCollectibles',runId+':'+item.id];

export function readBackup(raw) {
  const incoming = JSON.parse(raw,(key,value)=>{
    if (['__proto__','prototype','constructor'].includes(key)) throw Error('資料包含保留識別鍵。');
    return value;
  });
  // JSON.parse 會採最後一個同名欄位。語法驗證後再檢查每個物件的鍵。
  const objects=[];
  for (const match of raw.matchAll(/"(?:\\.|[^"\\])*"|[{}\[\]]/g)) {
    const token=match[0];
    if (token==='{') objects.push(new Set());
    else if (token==='[') objects.push(null);
    else if (token==='}'||token===']') objects.pop();
    else if (objects.at(-1)&&/^\s*:/.test(raw.slice(match.index+token.length))) {
      const keys=objects.at(-1), key=JSON.parse(token);
      if (keys.has(key)) throw Error('JSON 內有重複欄位。');
      keys.add(key);
    }
  }
  if (!incoming||incoming.gameId!==gameId) throw Error('遊戲識別不符。');
  if (!Array.isArray(incoming.records)) return incoming;
  const keys = incoming.records.map(row=>row?.key);
  if (new Set(keys).size!==keys.length||keys.filter(key=>key==='progress').length!==1) throw Error('復原包有重複或缺少進度紀錄。');
  return incoming.records.find(row=>row.key==='progress').value;
}

export function importDifferences(local,incoming) {
  const differences=[];
  for (const group of groups) for (const [key,value] of Object.entries(incoming[group])) {
    const old = Object.hasOwn(local[group],key)?local[group][key]:undefined;
    if (JSON.stringify(old)!==JSON.stringify(value)) differences.push({group,key,old,value});
  }
  return differences;
}
export function mergeBackup(local,incoming,changes) {
  for (const {group,key,value} of changes) Object.defineProperty(local[group],key,
    {value:structuredClone(value),enumerable:true,writable:true,configurable:true});
  for (const [key,value] of Object.entries(incoming)) if (!Object.hasOwn(local,key)) Object.defineProperty(local,key,
    {value:structuredClone(value),enumerable:true,writable:true,configurable:true});
  return local;
}
