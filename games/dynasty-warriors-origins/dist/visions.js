import {evidence} from './collections.js';
import {people} from './bond-rows.js';

function vision(id, kind, nameZh, action, sourceId, extra = {}) {
  return {id, kind, nameZh, action, scope:'visions', evidence:evidence(sourceId), ...extra};
}

export const visionGear = [
  vision('accessory-dreamseeker','accessory','求幻咒符','首勝鍛鍊場的將星比武大賽・其三。提高夢幻戰功，同時增加承傷。','vision-trials',
    {nameEn:'Dreamseeker’s Amulet',requires:['training-ground-officer-3']}),
  vision('accessory-auspicious','accessory','招福護符','首勝鍛鍊場試練「武將激鬥」。','vision-trials',
    {nameEn:'Auspicious Amulet',requires:['training-ground-officer-duels']}),
  vision('accessory-tactician','accessory','妙計簡','張角篇討伐青州黃巾軍究極，全平民無敗走。','vision-ultimate',
    {nameEn:'Tactician’s Wit',battleId:'dlc-zhang-qing'}),
  vision('mount-red-hare-reins','mount','赤兔馬・鐙','洛陽後半究極十分鐘內擊敗呂布、貂蟬。PS5 飾品杯是否包括此項待核，與本篇赤兔分開。','vision-ultimate',
    {nameEn:'Red Hare upgrade',battleId:'dlc-dong-luoyang-boss',optional:true,evidence:evidence('vision-ultimate','conflict')})
];

const targets = [
  ['zhang','張飛','矛無雙擊破 300','朴刀無雙擊破 300'],
  ['zhang','陳宮','佔領要地 10','發動秘策 5'],
  ['zhang','張角','單挑完勝 5','覺醒擊破 1,000'],
  ['zhang','朱和','弓射擊 100','弓武藝 100','發勁 25','棍無雙擊破 300'],
  ['zhang','周倉','攻克大軍 4','手甲無雙擊破 300'],
  ['dong','呂布','方天戟無雙擊破 300','看破 20'],
  ['dong','貂蟬','繩鏢蓄力 100','繩鏢武藝 100','繩鏢蓄力 200','繩鏢武藝 200'],
  ['dong','賈詡','發動秘策 10','飛圈無雙擊破 300'],
  ['dong','張遼','重攻擊 500','繩鏢無雙擊破 300'],
  ['yuan','郭嘉','劍無雙擊破 300','反彈 20'],
  ['yuan','張郃','槍無雙擊破 300','弓閃避反擊 100','收擊 20','武藝協同 10'],
  ['yuan','飛衛','弓閃避反擊 200','弓武藝 200','弓射擊 200','弓無雙擊破 300'],
  ['lu','呂布','反彈 30','偃月刀無雙擊破 300'],
  ['lu','陳宮','發動秘策 15','使用戰術 20'],
  ['lu','張遼','雙戟無雙擊破 300','騎乘擊破 500']
];

const trainingWindows = [
  ['zhang-strategy-liu'], ['zhang-strategy-liu'], ['zhang-strategy-liu'],
  ['zhang-strategy-liu','zhang-strategy-liu','zhang-strategy-dong','zhang-strategy-dong'], ['zhang-strategy-dong'],
  ['dong-zhang-rang'], ['dong-zhang-rang','dong-zhang-rang','dong-strategy-sun','dong-strategy-sun'],
  ['dong-zhang-rang'], ['dong-strategy-sun'],
  ['yuan-strategy-gongsun'], ['yuan-strategy-gongsun','yuan-strategy-gongsun','yuan-strategy-cao','yuan-strategy-cao'],
  ['yuan-strategy-gongsun','yuan-strategy-gongsun','yuan-strategy-cao','yuan-strategy-cao'],
  ['lu-strategy-cao'], ['lu-strategy-cao'], ['lu-strategy-cao']
];
export const visionTraining = targets.flatMap(([route,officer,...goals],group) => goals.map((goal,i) => {
  const sequence=trainingWindows[group];
  const battleId='dlc-'+(sequence[i]||sequence[0]);
  const extras=officer==='張角'?'另有玩家在首戰後已接到。進旅店往商店旁查張角，首次對話後再談一次。':
    route==='lu'&&officer==='陳宮'?'最晚在許都決戰前先接，之後可到其他篇的軍略補秘策或重走本篇軍略。':
    officer==='飛衛'?'若未出現，先在公孫瓚軍略完成神秘弓手事件。':'';
  return vision('vision-training-' + route + '-' + (group+1) + '-' + (i+1),
    'training',officer+'・'+goal,
    '完成連結節點後，在夢幻旅店找'+officer+'接受。再核對指定動作的實際計數，離開前查修練畫面。'+extras,
    'vision-compendium',{route,battleId,officer:people.find(([,name])=>name===officer)?.[0]||
      (officer==='朱和'?'zhuhe':'fei-wei'),eventType:'修練',window:'社群受注點，實際是否已出現以旅店為準。',replay:'story-start'});
}));

const trainingUnlock = '張角篇首段軍略後先與張角交談，再到旅店外廣場找鍛鍊場。仍鎖定就推完張角篇再回來。';
const trialUnlock = '夢幻技能盤開放後查試練。日文表列境界 102，另有攻略寫 101 以後，依實機首度開放時點核對。';
const trainingBase = 'dlc-zhang-strategy-liu';
const trials = [
  {id:'practice-1',name:'操練兵馬・其一',objective:'參加大軍戰並擊敗敵將。',reportedReward:'無雙紐帶',repeatReward:'練氣丸',levels:[102,110]},
  {id:'practice-2',name:'操練兵馬・其二',objective:'參加大軍戰並擊敗敵將。',reward:'弓武藝書・凍穹墜',rewardId:'art-visions-bow-9',repeatReward:'練氣丸',levels:[102,110]},
  {id:'diaochan',name:'貂蟬的試練',objective:'單挑並擊敗貂蟬。',reward:'解鎖夢幻技能盤分支；再投入戰功學月天繚亂舞',rewardId:'art-visions-rope-10',repeatReward:'夢幻戰功 20',levels:[102,120],battleId:'dlc-dong-luoyang-boss',unlock:'董卓篇結束後，確認貂蟬加入同行。'},
  {id:'zhuhe',name:'朱和的試練',objective:'單挑並擊敗朱和。',reward:'解鎖夢幻技能盤分支；再投入戰功學鸞和鳴絕',rewardId:'art-visions-sword-2',repeatReward:'夢幻戰功 20',levels:[102,120],battleId:'dlc-zhang-final',unlock:'通過張角篇後確認朱和同行。'},
  {id:'archer',name:'黃忠的試練',aliases:['飛衛的試練','謎之武藝者的試練'],objective:'單挑並擊敗黃忠。',reward:'解鎖夢幻技能盤分支；再投入戰功學應射',rewardId:'art-visions-bow-10',repeatReward:'夢幻戰功 20',levels:[102,120],battleId:'dlc-yuan-guandu',unlock:'在公孫瓚軍略處理神秘弓手事件，續打完袁紹篇再回鍛鍊場。'},
  {id:'officer-duels',name:'武將激鬥',objective:'逐波擊敗武將。PS5 玩家列 49 名，最後是呂布。',reward:'招福護符',rewardId:'accessory-auspicious',repeatReward:'無雙紐帶',levels:[110,125]},
  {id:'true-dream',name:'真・夢幻激鬥',objective:'擊敗全部敵將。中央軍團潰散後兩側會合，先保張角再迎擊。',reward:'繩鏢武藝書・爪繩',rewardId:'art-visions-rope-9',repeatReward:'仙丹',levels:[120,130]}
];
const generalTraining = [
  ['zhuhe-spar','與朱和切磋','單挑並擊敗朱和。',null,'夢幻戰功 5'],
  ['tournament-1','比武大賽・其一','擊敗山賊副頭目。',null,'2,000 金','GameCap 也記載 2,000 金'],
  ['tournament-2','比武大賽・其二','擊敗山賊頭目。',null,'3,000 金','7,000 金'],
  ['tournament-3','比武大賽・其三','擊敗山賊頭目。',null,'夢幻戰功 10','夢幻戰功 50'],
  ['officer-1','將星比武大賽・其一','擊敗全部敵將。',null,'輝石 15','輝石 15–50'],
  ['officer-2','將星比武大賽・其二','擊敗全部敵將。',null,'輝石 20','輝石 80'],
  ['officer-3','將星比武大賽・其三','擊敗全部敵將。','求幻咒符','夢幻戰功 15',null,'accessory-dreamseeker']
].map(([id,name,objective,reward,repeatReward,reportedReward,rewardId])=>({
  id,name,objective,reward,repeatReward,reportedReward,rewardId,type:'一般鍛鍊'
}));
const weaponTraining = [
  ...['劍','槍','手甲','飛圈','朴刀','棍','雙戟','矛','偃月刀','方天戟'].map((name,i)=>['weapon-'+(i+1),name]),
  ['weapon-bow','弓','dlc-zhang-rescue'],['weapon-rope','繩鏢','dlc-yuan-guandu']
].map(([id,name,battleId])=>({
  id,name:'武器練武・'+name, type:'武器練武', battleId,
  objective:'使用系統指定的鍛鍊用'+name+'，在 3 分 30 秒內打倒三名敵方武將。可用武藝與攜帶品。',
  roadTrigger:(battleId?'先取得'+name+'；':'')+'使用指定武器，3 分 30 秒內擊敗三名敵將',
  repeatReward:'敵將掉落同種類武器。品級隨掉落判定。',
  unlock:id==='weapon-rope'?'取得繩鏢後開放。未入手可打袁紹官渡的賈詡，或呂布許都的夏侯惇，再檢查掉落。':
    battleId?'先取得'+name+'，再回鍛鍊場查武器練武。':'開啟鍛鍊場後查此類武器的練武場次。',
  ...(id==='weapon-rope'?{extraWindows:['dlc-lu-xu']}:{}),
}));

export const trainingGround = [...generalTraining,...weaponTraining,...trials].map(row=>{
  const {id,name,levels,unlock,battleId,...details} = row;
  const isTrial = Boolean(levels);
  const type = isTrial?'試練':details.type;
  const action = [
    row.objective,unlock||(!isTrial?trainingUnlock:''),
    isTrial?'可先在低難度打首勝。最高難度的推薦境界另列。':'',
    row.reward?'首勝 '+row.reward+'。':'',
    row.reportedReward?'攻略報酬欄另記 '+row.reportedReward+'，初次發放時點待核。':'',
    row.repeatReward?'再戰 '+row.repeatReward+(row.repeatReward.endsWith('。')?'':'。'):''
  ].filter(Boolean).join(' ');
  return vision('training-ground-'+id,'training-ground',name,action,'vision-trials-rewards',{
    ...details,type,battleId:battleId||trainingBase,requires:[trainingBase,...(battleId&&id!=='weapon-rope'?[battleId]:[])],
    recommendedLevels:levels,
    window:isTrial?trialUnlock+' 推薦境界 '+levels[0]+'（歷史至逆境）／'+levels[1]+'（究極）。':undefined,
    evidence:[
      ...evidence('vision-training-ps5','community',{version:'PS5'}),
      ...evidence('vision-trials-rewards'),...evidence('vision-trials-repeat'),
      ...(id==='weapon-rope'?evidence('vision-rope'):[])
    ]
  });
});

const secrets = [
  ['attack','攻擊之陣','Attack Formation','dlc-zhang-strategy-liu','張角對劉備找程普部隊，或袁紹對曹操找于禁部隊。'],
  ['rain','火矢灰燼','Rain of Fire','dlc-zhang-strategy-liu','張角對劉備找張飛部隊，或董卓篇找閻象部隊。'],
  ['bombardment','豪炎投石','Blazing Bombardment','dlc-zhang-strategy-liu','張角對劉備找關羽，或袁紹對曹操找李典部隊。'],
  ['unbreakable','無敵之陣','Unbreakable Formation','dlc-zhang-strategy-liu','張角對劉備找關羽。若同場先選投石，可在下一段查程普。'],
  ['gale','幻影烈風','Phantom Gale','dlc-zhang-strategy-dong','張角第二段找夏侯惇，或董卓篇找紀靈。'],
  ['recovery','恢復之陣','Recovery Formation','dlc-zhang-strategy-dong','張角對董卓找黃蓋，或呂布對袁術時查閻象。'],
  ['musou','無雙之陣','Musou Formation','dlc-zhang-strategy-dong','張角對董卓找程普，或袁紹對公孫瓚找趙雲。'],
  ['bravery','鬥氣之陣','Bravery Formation','dlc-zhang-strategy-dong','張角對董卓時查夏侯惇部隊。'],
  ['defense','防禦之陣','Defense Formation','dlc-dong-strategy-sun','董卓篇查袁術，或袁紹對公孫瓚找劉備。'],
  ['unstoppable','肉包之陣（英名待核）','Unstoppable Formation','dlc-dong-strategy-sun','董卓篇找程普，或袁紹對曹操找樂進。'],
  ['gale-lightning','幻影烈風・雷','Phantom Gale (Lightning)','dlc-dong-strategy-sun','董卓篇找袁術，或袁紹對曹操找徐晃。'],
  ['bombardment-destruction','豪炎投石・滅','Blazing Bombardment (Destruction)','dlc-yuan-strategy-gongsun','袁紹對公孫瓚查呂布、對曹操查樂進；呂布對曹操可查劉備。'],
  ['rain-chaos','火矢灰燼・亂','Rain of Fire (Chaos)','dlc-lu-strategy-cao','查呂布篇最末軍略的荀攸隊。'],
  ['avatar','鬼神召喚','Avatar of War','dlc-yuan-strategy-gongsun','袁紹軍略公孫瓚查呂布部隊，或呂布軍略袁術查紀靈。']
];
export const secretTactics = secrets.map(([id,name,nameEn,battleId,hint]) => vision('secret-'+id,'secret',name,
  hint+' 部隊戰前用靈鳥之眼核對報酬。入下一場軍略戰鬥後選中並發動，最晚本輪決戰結束前確認。','vision-compendium',
  {nameEn,battleId,replay:'story-start'}));

export const visionCompanions = [
  ['zhuhe','朱和','dlc-zhang-final'],['diaochan','貂蟬','dlc-dong-luoyang-boss'],['feiwei','飛衛','dlc-yuan-strategy-gongsun']
].map(([id,name,battleId])=>vision('vision-companion-'+id,'companion',name,
  '開放後選為同行武將，隨行勝一次供個人查漏。','visions',{battleId,optional:true}));
