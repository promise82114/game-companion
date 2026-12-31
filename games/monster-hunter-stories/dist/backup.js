import {catalogVersion,gameId,groups,record,validateProgress} from './model.js';
import {h} from './views.js';

const $ = id=>document.getElementById(id);
const metadata = new Set(['gameId','schema','catalogVersion','revision','updatedAt','edits']);
const groupNames = {steps:'故事',trophies:'PSN 獎盃',collection:'收藏',defeated:'討伐',hatched:'孵化',eggs:'蛋',
  quests:'支線',endgame:'終局',conditions:'條件',counters:'計數',party:'隊伍',genes:'基因',observations:'筆記',settings:'設定',extras:'額外欄位'};
const equal = (a,b)=>JSON.stringify(a)===JSON.stringify(b);
const own = (object,key)=>Object.hasOwn(object,key)?object[key]:undefined;
export const assign = (object,key,value)=>Object.defineProperty(object,key,{value,enumerable:true,writable:true,configurable:true});
export const envelope = progress=>({gameId,schemaVersion:1,catalogVersion,exportedAt:new Date().toISOString(),progress});

export function download(value,label) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=gameId+'-'+label+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
  document.body.append(link);
  try { link.click(); } finally {link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
}

export function parseBackup(raw) {
  const imported=JSON.parse(raw);
  if (!record(imported)||imported.gameId!==gameId||imported.schemaVersion!==1||
    typeof imported.catalogVersion!=='string'||!imported.catalogVersion||!Number.isFinite(Date.parse(imported.exportedAt))) {
    throw Error('請選擇這款遊戲的 schema 1 進度備份。');
  }
  const stack=[];
  for (const [token] of raw.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}\[\]]/gs)) {
    if (token==='{') stack.push(new Set());
    else if (token==='[') stack.push(null);
    else if (token==='}'||token===']') stack.pop();
    else if (token.endsWith(':')&&stack.at(-1)) {
      const key=JSON.parse(token.slice(0,-1));
      if (stack.at(-1).has(key)) throw Error('備份內有重複欄位。');
      stack.at(-1).add(key);
    }
  }
  validateProgress(imported.progress);
  return imported.progress;
}

function merge(left,right) {
  if (!record(left)||!record(right)) return structuredClone(right);
  const result=structuredClone(left);
  for (const [key,value] of Object.entries(right)) assign(result,key,merge(own(left,key),value));
  return result;
}

export function importEdits(current,incoming) {
  const edits=[];
  for (const group of groups) {
    for (const [id,value] of Object.entries(incoming[group])) {
      const before=own(current[group],id), after=merge(before,value);
      if (!equal(before,after)) edits.push({group,id,before,after});
    }
  }
  for (const [id,value] of Object.entries(incoming)) {
    if (metadata.has(id)||groups.includes(id)) continue;
    const before=own(current,id),after=merge(before,value);
    if (!equal(before,after)) edits.push({group:'extras',id,before,after});
  }
  return edits;
}

function display(value) {
  if (value===undefined) return '空白';
  if (typeof value==='boolean') return value?'已勾選':'未勾選';
  if (typeof value==='object') return JSON.stringify(value);
  return value;
}

export function setupBackup(store,commit,report) {
  const backup=$('backup-dialog'), compare=$('compare-dialog'), file=$('import-file');
  const saved=$('backup-confirmed'), apply=$('apply-backup'), recovery=$('download-recovery');
  let pending=null, busy=false, returnToBackup=false;
  const status=(text,preview=false)=>$(preview?'compare-status':'backup-status').textContent=text;
  const selected=()=>[...$('differences').querySelectorAll('.pick:checked')].map(el=>pending.edits[+el.value]);
  const refresh=()=>{apply.disabled=busy||!pending?.downloaded||!saved.checked||!selected().length;};
  $('open-backup').onclick=()=>backup.showModal();
  $('export-progress').onclick=async()=>{
    try {download(envelope(await store.get()),'progress');status('已啟動進度下載。');}
    catch (error) {status('匯出失敗。'+error.message);}
  };
  $('export-all').onclick=async()=>{
    try {
      const all=await store.exportAll();
      download({...envelope(all.records.find(x=>x.key==='progress')?.value),recovery:all},'complete');
      status('已啟動完整復原備份下載。');
    } catch (error) {status('匯出失敗。'+error.message);}
  };
  $('import-open').onclick=()=>file.click();
  file.onchange=async()=>{
    const input=file.files[0];
    file.value='';
    if (!input||busy) return;
    if (input.size>10*1024*1024) {status('備份超過 10 MiB。');return;}
    busy=true;
    try {
      const incomingRaw=await input.text();
      const incoming=parseBackup(incomingRaw);
      const current=await store.raw();
      validateProgress(current);
      const originals={before:envelope(current),incomingRaw,archivedAt:new Date().toISOString()};
      const edits=importEdits(current,incoming);
      await store.archive(originals);
      pending={edits,originals,stamp:JSON.stringify(current),downloaded:false};
      $('differences').innerHTML='<p>'+edits.length+' 筆差異。勾選要套用的資料，再下載復原備份。</p>'+
        (edits.length?'<div class="table-scroll"><table><thead><tr><th scope="col">套用</th><th scope="col">項目</th><th scope="col">目前</th><th scope="col">匯入後</th></tr></thead><tbody>'+
          edits.map((x,i)=>'<tr><td><input class="pick" type="checkbox" value="'+i+'" aria-label="套用 '+h(x.id)+'" checked></td><td>'+
            h(groupNames[x.group])+'<span class="en">'+h(x.id)+'</span></td><td>'+h(display(x.before))+'</td><td>'+h(display(x.after))+'</td></tr>').join('')+
          '</tbody></table></div>':'');
      status('',true);
      recovery.disabled=false;
      saved.checked=false;
      saved.disabled=true;
      returnToBackup=true;
      backup.close();
      compare.showModal();
    } catch (error) {status('無法建立匯入預覽。'+error.message);}
    finally {busy=false;refresh();}
  };
  $('back-backup').onclick=()=>compare.close();
  compare.addEventListener('close',()=>{
    pending=null;
    if (returnToBackup) {backup.showModal();$('import-open').focus();}
    else $('open-backup').focus();
  });
  recovery.onclick=()=>{
    if (!pending) return;
    try {
      download({...pending.originals.before,incomingRaw:pending.originals.incomingRaw},'before-import');
      pending.downloaded=true;
      saved.disabled=false;
      status('下載已啟動。請確認檔案已保存。',true);
    } catch (error) {
      pending.downloaded=false;
      saved.checked=false;
      saved.disabled=true;
      status('復原備份下載失敗。'+error.message,true);
    }
    refresh();
  };
  compare.addEventListener('change',refresh);
  apply.onclick=async()=>{
    if (apply.disabled||!pending) return;
    const changes=selected();
    busy=true;
    refresh();
    try {
      await commit(current=>{
        for (const {group,id,after} of changes) assign(group==='extras'?current:current[group],id,after);
        return current;
      },pending.stamp);
      returnToBackup=false;
      compare.close();
      report('已套用 '+changes.length+' 筆差異。');
    } catch (error) {
      if (error.message.includes('過期')) {
        pending.downloaded=false;
        recovery.disabled=true;
        saved.checked=false;
        saved.disabled=true;
      }
      status('套用已停止。'+error.message,true);
    } finally {busy=false;refresh();}
  };
}
