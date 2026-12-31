import {applyChanges,byId,changesBetween,entryInfo,envelope,gameId,parseBackup} from './model.js';
import {h} from './views.js';

const $=id=>document.getElementById(id);
const present=value=>value===undefined?'空白':value===true?'已勾選':value===false?'未勾選':JSON.stringify(value);
const groupNames={worlds:'世界',steps:'步驟',collection:'收藏',trophies:'獎盃',lost:'失落傳奇',rewards:'外觀'};
function download(payload,label){
 const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
 const anchor=document.createElement('a');
 anchor.href=url;
 anchor.download=gameId+'-'+label+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
 document.body.append(anchor);
 try{anchor.click();}finally{anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
}
function describe({group,key},current,incoming){
 const {id,world}=entryInfo(group,key);
 const worldName=world&&(incoming.worlds[world]??current.worlds[world])?.name;
 return [groupNames[group],worldName,byId.get(id)?.zh??id].filter(Boolean).join(' · ');
}
export function setupBackup(store,getProgress,ready,onApplied){
 const backup=$('backup-dialog'),compare=$('compare-dialog');
 const replace=$('replace-progress');
 const confirm=$('confirm-originals'),apply=$('confirm-import'),file=$('import-file');
 let preview,working=false,returning=true;
 const say=message=>$('backup-status').textContent=message;
 const compareStatus=message=>$('compare-status').textContent=message;
 const picks=()=>[...$('differences').querySelectorAll('input:checked')];
 const updateApply=()=>{apply.disabled=working||!preview?.downloaded||!confirm.checked||!picks().length;};
 function showDifferences(){
  const {current,incoming}=preview;
  preview.delta=changesBetween(current,incoming).filter(change=>
   change.after!==undefined||replace.checked&&change.group!=='worlds'&&byId.has(entryInfo(change.group,change.key).id));
  $('differences').innerHTML='<p>'+preview.delta.length+' 筆變更。來源未識別欄位保留於原文備份。勾選要套用的差異。</p>'+
   '<div class="backup-table"><table><thead><tr><th scope="col">紀錄</th><th scope="col">本機</th><th scope="col">匯入結果</th></tr></thead><tbody>'+
   preview.delta.map((change,index)=>'<tr><th scope="row"><label class="check"><input type="checkbox" checked value="'+index+'">'+h(describe(change,current,incoming))+'</label></th><td>'+h(present(change.before))+'</td><td>'+h(present(change.after))+'</td></tr>').join('')+'</tbody></table></div>';
  updateApply();
 }
 replace.onchange=showDifferences;
 $('open-backup').onclick=()=>{say('');backup.showModal();};
 backup.addEventListener('close',()=>{if(!preview)$('open-backup').focus();});
 $('close-compare').onclick=()=>compare.close();
 compare.addEventListener('close',()=>{
  preview=undefined;
  if(returning){backup.showModal();$('import-open').focus();}
  else $('open-backup').focus();
 });
 $('export-progress').onclick=()=>{
  download(envelope(getProgress()),'progress');
  say('已啟動進度 JSON 下載。');
 };
 $('export-all').onclick=async()=>{
  try{
   const recovery=await store.exportAll();
   const raw=recovery.records.find(row=>row.key==='progress')?.value;
   download({...envelope(raw??getProgress()),recovery},'complete');
   say('已啟動完整復原備份下載。');
  }catch(error){
   download({...envelope(getProgress()),recoveryError:error.message},'in-memory');
   say('目前無法讀取完整歷史。已匯出畫面上的進度。');
  }
 };
 $('import-open').onclick=()=>file.click();
 file.onchange=async()=>{
  const selected=file.files[0];
  file.value='';
  if(!selected||working)return;
  if(!ready()){say('本機資料庫目前未就緒。請先重試讀取。');return;}
  if(selected.size>10*1024*1024){say('匯入檔案超過 10 MiB。');return;}
  working=true;
  try{
   const incomingRaw=await selected.text();
   const incoming=parseBackup(incomingRaw);
   const current=await store.raw();
   const stamp=JSON.stringify(current);
   const originals={gameId,archivedAt:new Date().toISOString(),before:envelope(current),incomingRaw};
   await store.archive(originals);
   if(!backup.open)return;
   preview={stamp,current,incoming,originals,downloaded:false};
   replace.checked=false;
   showDifferences();
   confirm.disabled=true;
   confirm.checked=false;
   $('download-originals').disabled=false;
   compareStatus('');
   returning=true;
   backup.close();
   compare.showModal();
  }catch(error){say('無法建立匯入預覽。'+error.message);}
  finally{working=false;updateApply();}
 };
 $('download-originals').onclick=()=>{
  if(!preview)return;
  try{download({...preview.originals.before,originals:preview.originals},'before-import');}
  catch(error){compareStatus('無法啟動備份下載。'+error.message);return;}
  preview.downloaded=true;
  confirm.disabled=false;
  compareStatus('下載已啟動。請核對檔案已保存。');
  updateApply();
 };
 confirm.onchange=updateApply;
 $('differences').onchange=updateApply;
 apply.onclick=async()=>{
  if(!preview||apply.disabled)return;
  const chosen=preview;
  const changes=picks().map(input=>chosen.delta[Number(input.value)]);
  working=true;
  updateApply();
  try{
   const saved=await store.update(current=>applyChanges(current,changes),chosen.stamp);
   returning=false;
   if(compare.open)compare.close();
   onApplied(saved);
  }catch(error){
   compareStatus('匯入停止。'+error.message);
   if(error.message.includes('過期')&&preview===chosen){
    preview.downloaded=false;
    confirm.checked=false;
    confirm.disabled=true;
    $('download-originals').disabled=true;
   }
  }finally{working=false;updateApply();}
 };
}
