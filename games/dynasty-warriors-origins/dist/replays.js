import {entries} from './data.js';

export const replayLabels={
  postgame:'通關後',
  'fate-wei':'改命 曹操・魏',
  'fate-wu':'改命 孫家・吳',
  'fate-shu':'改命 劉備・蜀'
};

const zhangJiao=entries.filter(row=>row.officer==='zhang-jiao'&&/通關後重玩|達成一個結局後重玩/.test(row.window||''));
const zhangGroup=row=>Number(row.id.split('zhang-jiao-')[1].split('-')[0]);
const zhangRows=chapter=>zhangJiao.filter(row=>row.chapter===chapter||row.stageId==='ch0'+chapter)
  .sort((a,b)=>zhangGroup(a)-zhangGroup(b)).map(row=>row.id);

export const replaySections={
  postgame:[
    {title:'旅店回溯',text:'完成任一本篇結局後，回旅店開啟「故事」。只想重打某一場取獎時，選單場重播；要接著玩分歧、來信與後續對話，選「從此開始」。'},
    {title:'第 1 章・張角',battle:'ch01-guangyang',text:'完成任一結局後，回第一章，廣陽之戰後找張角。先完成上一組修練，再補後續交流。',items:zhangRows(1)},
    {title:'第 2 章・張角',text:'補完第一章的修練後，續進第二章開幕查張角交流。',items:zhangRows(2)},
    {title:'第 2 章・虎牢關與方天戟',battle:'ch02-hulao',text:'首通後查看武器店的方天戟。要拿八品滅鸞，從旅店以勇戰無雙之人重打虎牢關，擊敗呂布後完成戰役。',items:['weapon-halberd-8'],links:[['#/ultimate/base/challenge-ch02-hulao-weapon','虎牢關挑戰']]},
    {title:'第 2 章・荀攸救援補查',battle:'ch02-assassination',text:'首輪漏救荀攸，可回董卓暗殺選「從此開始」。出城前走東南牢房救人，沿曹操故事續打到第四章宛城戰後，再找荀攸接委託。'},
    {title:'第 3 章・呂布修練',text:'完成任一勢力的故事後，回第三章查呂布交流與修練。',items:['training-supplement-lu-bu-635']},
    {title:'太平與全州尾聲',text:'補滿十州太平，再回旅店讀白鸞來信、完成夢幻激鬥。要補尾聲時，可沿已完成的結局回查片尾與村落。',items:['mission-dream-battle','accessory-huanglong','record-hidden-peace','record-peace-sky']},
    {title:'通關後查漏',text:'同一場的兩種故事版本可以分次回收。先看目前缺的是單場報酬，還是需要續玩的故事事件。',
      links:[['#/collections','從收藏清單查漏'],['#/ultimate','究極挑戰'],['#/data/guide/coin-ps5','古錢回收窗口']]}
  ],
  'fate-wei':[
    {title:'第 4 章・宛城逃脫戰',battle:'wei-ch04-wan',text:'從宛城逃脫戰選「從此開始」。救出典韋後，留在同一故事繼續向白馬延津推進。',items:['fate-wei-ch04-wan','record-close-call','record-savior','record-reasonable','record-share-burden']},
    {title:'第 4 章・小沛逃亡戰後',battle:'wei-ch04-xiaopei',items:['record-strategist-branch']},
    {title:'第 4 章・白馬延津之戰後',battle:'wei-ch04-baima',text:'在官渡以前回大地圖找元化與典韋。要補故事和情誼時，先看完再跳章。',items:['record-each-battle','bond-event-dian-wei-4']},
    {title:'第 5 章・鄴之戰後至白狼山戰前',battle:'wei-ch05-ye',items:['record-weight-of-life']},
    {title:'第 5 章・白狼山之戰',battle:'wei-ch05-bailang',text:'救郭嘉後看完戰後交流與來信，沿這份故事推過博望坡、長阪，再進赤壁。',items:['fate-wei-ch05-bailang','record-clear-road','record-cloud-gap','record-no-rank','letter-guo-jia-3','bond-event-guo-jia-3']},
    {title:'第 5 章・赤壁與片尾',battle:'wei-ch05-chibi',text:'出戰前確認故事保留救援結果，並選郭嘉同行。阻火成功後走完片尾；要補華容道時另回普通故事。',items:['record-premonition','fate-wei-ch05-chibi','record-toast','record-hegemony','record-wei-true']},
    {title:'其他分歧補查',fold:true,items:['record-never-turn','record-no-return','record-only-reason','record-mourning','record-strategist-normal','record-stormy-road','record-snow','record-wei-dream-end','record-entrusted-fate','record-paths','record-one-road','record-wei-normal'],
      links:[['#/ultimate/base/challenge-wei-ch05-huarong-gear','魏普通華容道・爪黃飛電']]}
  ],
  'fate-wu':[
    {title:'第 3 章・襄陽之戰',battle:'wu-ch03-xiangyang',text:'從襄陽之戰選「從此開始」，完成救援後沿孫家同一故事續推。',items:['fate-wu-ch03-xiangyang','record-rescue-tiger','record-sun-jian-choice','record-left-behind-branch']},
    {title:'第 4 章・牛渚與神亭',battle:'wu-ch04-shenting',text:'進入江東後先查交流；神亭結算後找元化與孫堅，接續採草委託。',items:['record-consolation-branch','request-sun-jian-5']},
    {title:'第 4 章・吳郡鎮壓戰',battle:'wu-ch04-suppression-wu',text:'救孫策後保留這個分歧，繼續推進第五章。',items:['fate-wu-ch04-suppression-wu','record-mountains-branch','record-seen','record-one-life-branch','record-hard-choice-branch','bond-event-sun-ce-4']},
    {title:'第 5 章・廬江平定戰後',battle:'wu-ch05-lujiang',text:'結算後讀來信，再分別赴約。要補孫家後日談，先處理兩人的情誼。',items:['letter-sun-jian-4','bond-event-sun-jian-4','letter-sun-ce-5','bond-event-sun-ce-5']},
    {title:'第 5 章・三江口後至赤壁與片尾',battle:'wu-ch05-chibi',items:['record-crossing-again','record-yin-yang','record-wu-reunion','record-victory-fire-branch','record-inheritance','record-bailuan','record-wu-true','record-wu-postlude','accessory-zhuhe']},
    {title:'其他分歧補查',fold:true,items:['record-broken-fang','record-left-behind','record-consolation','record-mountains','record-fog','record-one-life','record-hard-choice','record-victory-fire','record-wu-normal']}
  ],
  'fate-shu':[
    {title:'第 5 章・長阪之戰',battle:'shu-ch05-changban',text:'從長阪之戰選「從此開始」。改命後走完本場，再沿原故事繼續打赤壁、華容道與片尾。',items:['fate-shu-ch05-changban']},
    {title:'第 5 章・華容道與片尾',battle:'shu-ch05-huarong',items:['record-benevolence','record-shu-true']},
    {title:'其他分歧補查',fold:true,items:['record-zhang-fei-changban','record-world-events','record-shu-normal']}
  ]
};

const replayUnits=new Map(Object.entries(replaySections).flatMap(([unit,sections])=>
  sections.flatMap(section=>(section.items||[]).map(id=>[id,unit]))));
export const replayUnitFor=id=>replayUnits.get(id);
