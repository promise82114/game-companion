import {groups,byId,envelope,gameId,mergeImport,parseBackup} from './model.js';
import {h} from './views.js';

const $=id=>document.getElementById(id);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const present=value=>value===undefined?'空白':value===true?'已勾選':value===false?'未勾選':JSON.stringify(value);
const groupNames={steps:'步驟',quests:'任務',acquired:'取得',delivered:'交付',trophies:'獎盃',meals:'料理',buildings:'建築',counts:'擊殺',inventory:'庫存',visited:'到訪',revisit:'回訪'};
function download(payload,label){
 const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
 const anchor=document.createElement('a');
 anchor.href=url;
 anchor.download=gameId+'-'+label+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
 document.body.append(anchor);
 try{anchor.click();}finally{anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
}
function differences(current,next){
 const result=[];
 function compare(group,before,after){
  for(const key of new Set([...Object.keys(before),...Object.keys(after)])){
   const previous=Object.hasOwn(before,key)?before[key]:undefined;
   const incoming=Object.hasOwn(after,key)?after[key]:undefined;
   if(!same(previous,incoming))result.push({group,key,previous,incoming});
  }
 }
 for(const group of groups)compare(group,current[group],next[group]);
 const extra=data=>Object.fromEntries(Object.entries(data).filter(([key])=>!groups.includes(key)));
 compare('其他',extra(current),extra(next));
 return result;
}
export function setupBackup(store,getProgress,ready,onApplied){
 const backup=$('backup-dialog'),compare=$('compare-dialog');
 const confirm=$('confirm-originals'),apply=$('confirm-import'),file=$('import-file');
 let preview,working=false,returning=true;
 const say=message=>$('backup-status').textContent=message;
 const compareStatus=message=>$('compare-status').textContent=message;
 const picks=()=>[...$('differences').querySelectorAll('input:checked')];
 const updateApply=()=>{apply.disabled=working||!preview?.downloaded||!confirm.checked||!picks().length;};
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
   download({...envelope(raw),recovery},'complete');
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
   const next=mergeImport(current,incoming);
   const delta=differences(current,next);
   if(!delta.length){say('這份備份與目前進度相同。');return;}
   const originals={gameId,archivedAt:new Date().toISOString(),before:envelope(current),incomingRaw};
   await store.archive(originals);
   if(!backup.open)return;
   preview={stamp,delta,originals,downloaded:false};
   $('differences').innerHTML='<p>'+delta.length+' 筆變更。勾選要套用的差異，下載復原備份並確認後再匯入。</p><div class="table-scroll"><table><thead><tr><th scope="col">紀錄</th><th scope="col">本機</th><th scope="col">匯入結果</th></tr></thead><tbody>'+
    delta.map(({group,key,previous,incoming},index)=>'<tr><th scope="row"><label class="check"><input type="checkbox" checked value="'+index+'">'+h((groupNames[group]??group)+' · '+(byId.get(key)?.nameZh??key))+'</label></th><td>'+h(present(previous))+'</td><td>'+h(present(incoming))+'</td></tr>').join('')+'</tbody></table></div>';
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
  download({...preview.originals.before,originals:preview.originals},'before-import');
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
   const saved=await store.update(current=>{
    for(const {group,key,incoming} of changes){
     const target=Object.hasOwn(groupNames,group)?current[group]:current;
     if(incoming===undefined)delete target[key];
     else Object.defineProperty(target,key,{value:incoming,enumerable:true,configurable:true,writable:true});
    }
    return current;
   },chosen.stamp);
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
