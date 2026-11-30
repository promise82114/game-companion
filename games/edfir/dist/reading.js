import {cf} from './chinese-first.js';
// 只調整 EDFIR 閱讀顯示，保留詞彙表、原始資料、搜尋別名與其他遊戲。
const common=new Set(['easy','normal','hard','hardest','disaster','drone','m.i.a. drone','roadmap','practice','pa-gear','credits','energy gems']);
export function decorateReading(root){
 cf.decorate(root);
 const seen=new Set();
 for(const original of root.querySelectorAll('.cf-original')){
  const key=original.textContent.replace(/^[（(]|[）)]$/g,'').trim().toLowerCase();
  if(!common.has(key)||original.closest('.difficulty-list,[data-preserve-original]'))continue;
  // 遊玩文章首次提供常用詞原文；選單與摘要直接讀中文。
  if(original.closest('.platinum-stage')&&!seen.has(key)){seen.add(key);continue;}
  original.remove();
 }
}
