// 2026-12-15 編輯覆核：來源路線查核與主機實玩分開，不以欄位筆數冒充跳盃驗收。
export function reviewContent(levels,operations){
 const prologueLabels=[['S5 1:30開箱引導','TA L1'],['S5 3:58黃色塊首題','TA L2／Strategist'],['S5 9:35時鐘教學','TA L3'],['S5 11:45相片教學','TA L4／PS獎盃攻略L3'],['S5 14:35四固定插點','TA L5'],['S5 16:25滑輪鞋','TA L6／PS指南L5']];
 prologueLabels.forEach((labels,i)=>levels[i].sourceLabels=['本站導航L'+(i+1),...labels]);
 const split=(n,from,to,index)=>{const l=levels[n-1],a=l.phases[from-1],b=l.phases[to-1];b.operations=a.operations.splice(index);b.operations.forEach((op,i)=>op.number=i+1);b.action='接續前段，依下面操作完成；原段落與操作ID保持相容。';b.expected=b.operations.at(-1).expected;};
 split(6,1,2,1);split(30,1,2,3);split(32,2,3,3);split(33,2,3,2);
 const replay=levels[1].phases[1];operations(replay,[[replay.title,replay.action,'解法二、三各完整進洞，核對Strategist；重播不代清遊戲內提示或主章進度。','19:20']]);
 const firstStrategy=levels[1].phases[0].operations[0];
 Object.assign(replay.operations[0],{timeControl:'每次確認士兵進洞後才回書房重播。',fallback:firstStrategy.fallback});
 // 到 L8 碰到第一個寶箱裡的懷錶後，才可暫停及倒帶士兵。
 const beforePocketWatch=levels.filter(l=>l.n<8&&l.n!==2).flatMap(l=>l.phases.flatMap(p=>p.operations??[p]));
 beforePocketWatch.push(levels[7].phases[0].operations[0]);
 for(const step of beforePocketWatch){
  step.timeControl='先擺好再開箱，用正常速度看第一兵走向。暫停和倒帶在取得懷錶後才可用。';
  step.fallback='先檢查木塊是否插對位置，再確認士兵會碰到哪一面。走錯時可用起始兵箱收兵，再重新放行。';
 }
 for(const step of levels[0].phases[0].operations){
  step.timeControl='用正常速度跟著第一名士兵，等他走進鼠洞。';
  step.fallback='找不到可操作的兵箱時，先等開場演出結束，依畫面高亮選取箱子。';
 }
 for(const n of [28,35,38]){const l=levels[n-1],p=l.phases[0];operations(p,[[p.title,p.action,p.expected,l.videoTime]]);}
 const garden=levels[22];
 garden.exitRule='普通隊伍及自由兵全部返回起點風磨';
 garden.exitEvidence='source-instruction';
 garden.exitNote='風磨出口要求普通隊伍與自由兵全部返回；沒有供能犧牲或複製。回程是玩偶小凳→紅白花床→獨輪車→起點工作臺。來源明示自由兵也要進入；參考畫面未提供可辨識的出口分母，因此本站不填推測數字，實機若顯示計數，仍須分子達分母。';
 garden.exitEvidenceNote='Into Indie Games L23末段明示所有士兵回風磨、自由兵亦需入洞；主影片1:53:55–1:54:40展示最後回程。2026-12-16另查TurnBuster65 52:02風磨畫面，最高720p仍無法可靠辨識分母；不推填數字。';
 garden.exitEvidenceUrl='https://www.youtube.com/watch?v=h1Vh9Iw8rwI&t=6835s';
 garden.sourceIds.push('garden23');
 for(const l of levels){
  l.sourceIds=[...new Set([...l.sourceIds,...l.phases.flatMap(p=>(p.operations||[]).flatMap(op=>op.sourceIds))])];
  l.coverage='source-checked';
  l.review={kind:'editorial-source-review',reviewedAt:'2026-12-15',ps5Played:false,hasRoute:true,exitRequirement:l.soldierApplicability==='na'?'narrative':l.variants?'variant-specific':l.exitRule?'all-return-rule':'numeric'};
  if(l.n!==44)l.gaps=[];
  for(const p of l.phases){p.coverage='source-checked';if(p.operations)p.operations.forEach(op=>op.coverage='source-checked');}
 }
}
