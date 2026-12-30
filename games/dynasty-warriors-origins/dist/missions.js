import {evidence, regions} from './collections.js';
import {battles, stages} from './roadmap.js';

// Task names and unlock windows are indexed by chapter in the Japanese catalog.
const rows = [
  ["yu","平定豫州之任","豫洲鎮圧の任","yu","ch01-yingchuan","猛虎牙"],
  ["ji-yellow","平定冀州黃巾之任","冀州黄巾制圧の任","ji","ch01-wan","金剛鎧"],
  ["rescue","救援討伐軍之任","討伐軍救援の任","ji","ch01-guangzong","化勁手甲"],
  ["ji","平定冀州之任","冀州鎮圧の任","ji","@ch02","麒麟角"],
  ["ji-bandits","冀州討伐賊寇之任","賊徒討伐の任・冀州","ji","@ch02","破城戦鼓"],
  ["jing-revolt","平定荊州反賊之任","荊州反徒制圧の任","jing","ch02-you","鐵甲手","元化加入後。"],
  ["wei-training-1","操練曹操軍之任","曹操軍調練の任","yan","ch02-you","活力香","元化加入後。"],
  ["sili-rescue","村落救援之任・司隸","村里救援の任・司隷","sili","ch02-white-wave","剛力丹"],
  ["yuan-training","操練袁紹軍之任","袁紹軍調練の任","ji","@3","神醫青囊"],
  ["wei-exercise-1","曹操軍演習之任","曹操軍演習の任","yan","wei-ch03-yan","護衛兵 2 名"],
  ["you-rescue","村落救援之任・幽州","村里救援の任・幽州","you","!wei-ch03-xu","護衛兵 2 名"],
  ["yang-siege","揚州攻城之任","揚州攻城の任","yang","!wei-ch03-xu","護衛兵 2 名"],
  ["xu","平定徐州之任","徐州鎮圧の任","xu","wei-ch03-xu","靈虎牙"],
  ["qing-bandits","青州討伐賊寇之任","賊徒討伐の任・青洲","qing","wei-ch03-xu","護衛兵 2 名"],
  ["shu-occupy","占領敵地之任・劉備軍","敵地制圧の任・劉備軍","yang","@shu-ch04","護衛兵 2 名"],
  ["shu-qing-defense","青州守城之任・劉備軍","青洲守城の任・劉備軍","qing","@shu-ch04","護衛兵 2 名"],
  ["wei-occupy","占領敵地之任・曹操軍","敵地制圧の任・曹操軍","yu","@wei-ch04","護衛兵 2 名"],
  ["wu-wu-defense","吳郡守城之任・孫家軍","呉郡守城の任・孫家軍","yang","@wu-ch04","護衛兵 2 名"],
  ["wei-qing-defense","青州守城之任・曹操軍","青洲守城の任・曹操軍","qing","@wei-ch04","護衛兵 2 名"],
  ["wu-revolt","平定反賊之任・孫家軍","反徒制圧の任・孫家軍","yang","@wu-ch04","護衛兵 2 名"],
  ["shu-training-1","操練劉備軍之任","劉備軍調練の任","xu","shu-ch04-yuan-shu","護衛兵 2 名"],
  ["wu-training-1","操練孫家軍之任","孫家軍調練の任","jing","wu-ch04-shenting","護衛兵 2 名"],
  ["wei-training-2","操練曹操軍之任・其二","曹操軍調練の任・二","yan","@wei-ch04","護衛兵 2 名","魏第四章查兗州的任務圖示。日文目錄寫袁術討伐戰後，同一攻略的魏故事路線未列該戰，精確開放節點待實機核對。"],
  ["wu-you","幽州義勇之任・孫家軍","幽州義勇の任・孫家軍","you","wu-ch04-conquest-wu","護衛兵 2 名"],
  ["wei-you","幽州義勇之任・曹操軍","幽州義勇の任・曹操軍","you","wei-ch04-xiapi","護衛兵 2 名"],
  ["shu-you","幽州義勇之任・劉備軍","幽州義勇の任・劉備軍","you","shu-ch04-xiaopei","護衛兵 2 名"],
  ["wu-yan","兗州義勇之任・孫家軍","兗州義勇の任・孫家軍","yan","wu-ch04-xisai","護衛兵 2 名"],
  ["wei-yan","平定兗州之任","兗州鎮圧の任","yan","wei-ch04-baima","護衛兵 2 名"],
  ["shu-yan","兗州義勇之任・劉備軍","兗州義勇の任・劉備軍","yan","shu-ch04-defense-xiapi","護衛兵 2 名"],
  ["dream-battle","夢幻激鬥","夢幻激闘","sili","@post","黃龍玉璧","十州太平滿後讀白鸞來信。從司隸或旅店紀錄進場，敵軍匯流前先打單一軍團，匯流後優先中斷大戰術。"],
  ["wu-exercise","孫家軍演習之任","孫家軍演習の任","yang","@wu-ch05","戰神玉刀"],
  ["wei-exercise-2","曹操軍演習之任・其二","曹操軍演習の任・二","yan","@wei-ch05","戰神玉刀"],
  ["wu-siege","揚州攻城之任・孫家軍","揚州攻城の任・孫家軍","yang","@wu-ch05","護衛兵 3 名"],
  ["wei-siege","幽州攻城之任・曹操軍","幽州攻城の任・曹操軍","you","@wei-ch05","護衛兵 3 名"],
  ["shu-exercise","劉備軍演習之任","劉備軍演習の任","xu","@shu-ch05","戰神玉刀"],
  ["shu-siege","豫州攻城之任・劉備軍","豫洲攻城の任・劉備軍","yu","@shu-ch05","護衛兵 3 名"],
  ["wu-xu","徐州義勇之任・孫家軍","徐州義勇の任・孫家軍","xu","wu-ch05-huangzu","青龍膽"],
  ["shu-xu","徐州義勇之任・劉備軍","徐州義勇の任・劉備軍","xu","shu-ch05-xinye","青龍膽"],
  ["wu-yang-defense","揚州守城之任・孫家軍","揚州守城の任・孫家軍","yang","wu-ch05-kuaiji","護衛兵 3 名"],
  ["wei-qing-rescue","村落救援之任・青州","村里救援の任・青洲","qing","wei-ch05-bailang","青龍膽"],
  ["wei-sili","司隸守城之任・曹操軍","司隷守城の任・曹操軍","sili","wei-ch05-bowangpo","護衛兵 3 名"],
  ["wu-training-2","操練孫家軍之任・其二","孫家軍調練の任・二","yang","wu-ch05-xiakou","護衛兵 3 名"],
  ["shu-jing-defense","荊州守城之任・劉備軍","荊州守城の任・劉備軍","jing","shu-ch05-bowangpo","護衛兵 3 名"],
  ["wei-training-3","操練曹操軍之任・其三","曹操軍調練の任・三","yu","wei-ch05-changban","護衛兵 3 名"],
  ["shu-training-2","操練劉備軍之任・其二","劉備軍調練の任・二","jing","shu-ch05-changban","護衛兵 3 名"],
  ["shu-tournament","比武大賽・劉備軍","武闘大会・劉備軍","jing","!shu-ch05-chibi","赤龍爪"],
  ["wu-tournament","比武大賽・孫家軍","武闘大会・孫家軍","yang","!wu-ch05-chibi","赤龍爪"],
  ["wei-tournament","比武大賽・曹操軍","武闘大会・曹操軍","sili","!wei-ch05-chibi","赤龍爪"]
];

const xuWindows = {
  'you-rescue':['!shu-ch03-xu'],
  'yang-siege':['!shu-ch03-xu'],
  xu:['shu-ch03-xu'],
  'qing-bandits':['shu-ch03-xu']
};
const sectionNames = new Map(stages.map(row=>[row.id,row]));
const battleNames = new Map(battles.map(row=>[row.id,row.nameZh]));

export const missions = rows.map(([id,nameZh,nameJa,region,window,reward,note])=>{
  const stageId = /^@(?!3$|post$)/.test(window)?window.slice(1):undefined;
  const chapter = window==='@3'?3:undefined;
  const beforeId = window.startsWith('!')?window.slice(1):undefined;
  const battleId = window.startsWith('@')||beforeId?undefined:window;
  const area = regions.find(([key])=>key===region)[1];
  const unlock = note || (stageId?'第 '+sectionNames.get(stageId).chapter+' 章開始時。':chapter?'第 3 章開始時。':
    beforeId?battleNames.get(beforeId)+'出現在戰役地圖後、出戰前可查。':battleNames.get(battleId)+'結算後。');
  return {id:'mission-'+id, kind:'mission', scope:'base', nameZh, nameEn:nameJa, region, stageId, chapter, beforeId, battleId,
    chapterStart:!note&&Boolean(stageId||chapter),
    extraWindows:xuWindows[id], postgame:window==='@post', reward, replay:'mission-replay',
    action:unlock+' 從'+area+'的大地圖任務進場，結算確認 '+reward+'。再到旅店紀錄核對。',
    roadTrigger:[note?.replace(/。$/,''),'從大地圖進場'].filter(Boolean).join(' · '),
    roadAction:(note?note+' ':'')+'從'+area+'的大地圖進場。報酬 '+reward+'。',
    evidence:[
      ...evidence('mission-catalog',id==='wei-training-2'?'conflict':'community',{sourceLocator:nameJa}),
      ...evidence(id==='wei-training-2'?'story-catalog':'mission-crosscheck')
    ]};
});
