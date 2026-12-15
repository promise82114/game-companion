// 出口分母為畫面觀察值，不由起始兵箱或複製倍率推算。
export function enrichExitEvidence(levels,sources){
 sources.push({id:'backup-video',title:'UntilTammaro・全程備援攻略',url:'https://www.youtube.com/watch?v=k4vMsjKSIIQ',accessedAt:'2026-12-15',limitation:'用於交叉核對出口計數與場景；來源編號較早期教學少一段。僅外部連結，不打包影片或截圖。'});
 sources.push({id:'act2-counter',title:'TurnBuster65・第二幕27–29',url:'https://www.youtube.com/watch?v=OEfxenm8clo',accessedAt:'2026-12-15',limitation:'8:10壁爐台出口可見3/6；只用於交叉確認L27分母，不沿用盲玩失敗順序。'});
 const rows=[[11,7,'36:08','7/7'],[13,10,'42:00','0/10'],[16,10,'49:40','0/10'],[18,10,'59:20','6/10'],[19,10,'1:06:50','0/10'],[20,6,'1:15:01','5/6'],[21,6,'1:18:16','5/6'],[25,6,'1:50:00','0/6'],[30,4,'2:17:54','4/4'],[31,6,'2:20:40','0/6'],[33,6,'2:39:40','1/6'],[36,11,'3:00:30','0/11'],[41,6,'3:35:55','5/6']];
 for(const [n,target,time,counter] of rows){
  const l=levels[n-1];l.exitTarget=target;l.exitEvidence='observed';
  l.exitEvidenceUrl='https://www.youtube.com/watch?v=k4vMsjKSIIQ&t='+time.split(':').reduce((a,v)=>60*a+Number(v),0)+'s';
  l.exitEvidenceNote=`備援影片 ${time} 可見 ${counter}；驗收要求分子達 ${target}。`;
  if(!l.sourceIds.includes('backup-video'))l.sourceIds.push('backup-video');
 }
 for(const [n,target,note] of [[5,5,'四固定插點房，Into Indie Games 序章文字列五兵。'],[6,6,'主影片18:52滑輪鞋房出口顯示0/6。'],[9,10,'主影片32:43口述最後出口10/10。']]){
  const l=levels[n-1];l.exitTarget=target;l.exitEvidenceNote=note;
 }
 levels[3].exitEvidenceNote='主影片14:07相片房顯示0/4；較早TA文字寫五兵。若實機分母不同，以該次出口分母為準，勿把多出的一兵視為可犧牲。';
 Object.assign(levels[14],{exitTarget:9,exitEvidence:'observed',exitEvidenceUrl:'https://www.youtube.com/watch?v=h1Vh9Iw8rwI&t=3162s',exitEvidenceNote:'主影片52:42清楚顯示0/9；出口要求九名。'});
 Object.assign(levels[13],{exitTarget:10,exitEvidence:'observed',exitEvidenceUrl:'https://i0.wp.com/intoindiegames.com/wp-content/uploads/Tin_Hearts_2023-05-16_17-05-32.jpg',exitEvidenceNote:'Into Indie Games L14綠箱／出口原尺寸參考圖可讀0/10；影片遠景較難判讀。僅提供外部圖連結，不下載打包。'});
 levels[35].exitNote='出口11名：十名普通兵及自由兵皆進洞。備援3:00:30清楚顯示0/11，已與複製流程交叉核對。';
 Object.assign(levels[26],{exitTarget:6,exitEvidence:'observed',exitEvidenceUrl:'https://www.youtube.com/watch?v=OEfxenm8clo&t=490s',exitEvidenceNote:'TurnBuster65影片8:10壁爐台出口顯示3/6；要求六名。'});levels[26].sourceIds.push('act2-counter');
}
