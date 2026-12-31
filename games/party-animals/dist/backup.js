import data from './catalog.js';
import {achievements,applyEdits,collectionFields,diff,gameId,groups,localFields,parseBackup,stageIds,trophyIds,xpFields} from './model.js';
import {h} from './views.js';
import {isRoomPlayer} from './room-model.js';

const $=id=>document.getElementById(id);
const backup=$('backup-dialog'), compare=$('compare-dialog'), file=$('import-file'), saved=$('backup-confirmed'), apply=$('apply-backup');
const groupNames={achievements:'成就',trophies:'獎盃',steps:'路線',weeks:'週期',custom:'自訂結算',settings:'設定',extras:'額外欄位'};
const limit=10*1024*1024;
const fileName=label=>'party-animals-'+label+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
const envelope=progress=>({gameId,schemaVersion:1,dataVersion:data.dataVersion,exportedAt:new Date().toISOString(),progress});
const structured = value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const merge=(base,incoming)=>structured(base)&&structured(incoming)?
  Object.fromEntries([...new Set([...Object.keys(base),...Object.keys(incoming)])].map(key=>[
    key,Object.hasOwn(incoming,key)?merge(Object.hasOwn(base,key)?base[key]:undefined,incoming[key]):base[key]
  ])):structuredClone(incoming);
function download(value,label){
  const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;
  a.download=fileName(label);
  document.body.append(a);
  try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
}
function previewText(value){
  if(value===undefined)return '空白';
  if(typeof value==='boolean')return value?'已勾選':'未勾選';
  return typeof value==='object'?JSON.stringify(value):String(value);
}
function knownOnlyReset(current){
  const next=structuredClone(current);
  for(const id of trophyIds) delete next.trophies[id];
  for(const id of stageIds) delete next.steps[id];
  for(const [id,row] of Object.entries(next.achievements)){
    if(!achievements.has(id))continue;
    for(const key of ['obtained','counter','eligible','plan','blocked','version','verifiedAt'])delete row[key];
    if(!Object.keys(row).length)delete next.achievements[id];
  }
  next.weeks={};
  next.custom={};
  for(const id of [...Object.keys(collectionFields),...Object.keys(xpFields),...Object.keys(localFields),'reading','encounters','profile'])delete next.settings[id];
  for(const id of Object.keys(next.settings).filter(isRoomPlayer))delete next.settings[id];
  return next;
}
export function setupBackup(store,onApplied){
  let pending=null, busy=false, returning=true;
  const syncApply=()=>{apply.disabled=busy||!saved.checked||!pending?.downloaded||
    !$('differences').querySelector('.pick:checked');};
  const say=(message,dialog=backup)=>$(dialog===compare?'compare-status':'backup-status').textContent=message;
  $('open-backup').onclick=()=>backup.showModal();
  $('export-progress').onclick=async()=>{
    try{download(envelope(await store.get()),'progress');say('已啟動進度 JSON 下載。');}
    catch(error){say('匯出失敗：'+error.message);}
  };
  $('export-all').onclick=async()=>{
    try{
      const recovery=await store.exportAll();
      download({...envelope(recovery.records.find(record=>record.key==='progress')?.value),recovery},'complete');
      say('已啟動完整復原備份下載。');
    }catch(error){say('匯出失敗：'+error.message);}
  };
  $('import-open').onclick=()=>file.click();
  async function prepare(raw,reset=false){
    if(busy)return;
    busy=true;
    say('正在驗證與保護原始資料…');
    try{
      const current=await store.raw(), stamp=JSON.stringify(current);
      const incoming=reset?null:parseBackup(raw), next=reset?knownOnlyReset(current):merge(current,incoming);
      if(!reset){
        for(const key of ['revision','updatedAt','keyRevision','moduleVersion','catalogVersion'])next[key]=current[key];
      }
      if(reset)store.validate(next);
      const edits=diff(current,next);
      const metadata=new Set([...groups,'gameId','schema','revision','updatedAt','keyRevision','moduleVersion','catalogVersion']);
      for(const [id,after] of Object.entries(next)){
        if(!metadata.has(id)&&JSON.stringify(current[id])!==JSON.stringify(after)) edits.push({group:'extras',id,before:current[id],after});
      }
      const originals={gameId,archivedAt:new Date().toISOString(),before:envelope(current),incomingRaw:raw};
      await store.archive(originals);
      pending={stamp,edits,originals,downloaded:false,reset};
      $('compare-title').textContent=reset?'預覽重設':'預覽匯入差異';
      apply.textContent=reset?'確認重設':'確認套用所選差異';
      $('download-recovery').textContent=reset?'下載重設前備份':'下載本機與來源原文備份';
      $('differences').innerHTML='<p>'+edits.length+' 筆差異。勾選要套用的紀錄，下載復原備份後再確認。</p>'+
        (edits.length?'<div class="delta"><table><thead><tr><th scope="col">選擇</th><th scope="col">紀錄</th><th scope="col">此裝置</th><th scope="col">套用後</th></tr></thead><tbody>'+
        edits.map((edit,index)=>{
          const roomPlayer=edit.group==='settings'&&isRoomPlayer(edit.id);
          const group=roomPlayer?'好友開房':groupNames[edit.group];
          const label=roomPlayer?edit.after?.name??edit.before?.name??edit.id:
            data.achievements.find(a=>a.id===edit.id)?.nameZh||data.trophies.find(t=>t.id===edit.id)?.nameZh||edit.id;
          return '<tr><td><input class="pick" type="checkbox" value="'+index+'" checked aria-label="套用 '+h(group+' '+label)+'"></td>'+
            '<td>'+h(group)+'<br>'+h(label)+'</td>'+
            '<td>'+h(previewText(edit.before))+'</td><td>'+h(previewText(edit.after))+'</td></tr>';
        }).join('')+'</tbody></table></div>':'');
      saved.checked=false;
      saved.disabled=true;
      say('',compare);
      say('');
      returning=true;
      backup.close();
      compare.showModal();
    }catch(error){say('無法建立預覽，進度仍保留。'+error.message);}
    finally{busy=false;syncApply();}
  }
  file.onchange=async()=>{
    const chosen=file.files[0];
    file.value='';
    if(!chosen)return;
    if(chosen.size>limit){say('檔案超過 10 MiB，請選擇較小的備份。');return;}
    try{await prepare(await chosen.text());}
    catch(error){say('讀取匯入檔案失敗：'+error.message);}
  };
  $('begin-reset').onclick=()=>prepare(null,true);
  $('back-backup').onclick=()=>compare.close();
  compare.addEventListener('close',()=>{
    pending=null;
    if(returning) {backup.showModal();$('import-open').focus();}
  });
  $('download-recovery').onclick=()=>{
    if(!pending)return;
    try{
      download(pending.reset?pending.originals.before:{...pending.originals.before,...pending.originals},'before-change');
      pending.downloaded=true;
      saved.disabled=false;
      say('下載已啟動。請確認檔案已保存。',compare);
    }catch(error){
      pending.downloaded=false;saved.checked=false;saved.disabled=true;
      say('無法啟動備份下載，請重試。'+error.message,compare);
    }
    syncApply();
  };
  compare.addEventListener('change',syncApply);
  apply.onclick=async()=>{
    if(apply.disabled||!pending)return;
    busy=true;
    syncApply();
    const snapshot=pending;
    const chosen=[...$('differences').querySelectorAll('.pick:checked')].map(input=>snapshot.edits[Number(input.value)]);
    try{
      await store.update(current=>{
        for(const {id,after} of chosen.filter(edit=>edit.group==='extras'))
          Object.defineProperty(current,id,{value:after,enumerable:true,configurable:true,writable:true});
        return applyEdits(current,chosen.filter(edit=>edit.group!=='extras'));
      },snapshot.stamp);
      returning=false;
      compare.close();
      $('open-backup').focus();
      onApplied(snapshot.reset?'已重設所選進度。':'已匯入所選進度。');
    }catch(error){
      if(error.message.includes('過期')){
        pending.downloaded=false;
        saved.checked=false;
        saved.disabled=true;
        $('download-recovery').disabled=true;
      }
      say('套用停止。'+error.message,compare);
    }finally{busy=false;syncApply();}
  };
  compare.addEventListener('close',()=>{$('download-recovery').disabled=false;});
}
