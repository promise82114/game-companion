import {evidence} from './collections.js';

const patterns = {
  normalWan:'旅店回魏宛城逃脫，走未救典韋的故事，從該節點續打並看後續對話。',
  savedWan:'從魏宛城逃脫救典韋，看到改命後在同一故事續打，再核對該對話。',
  normalXiangyang:'回吳襄陽走普通線，讓孫堅按普通故事退場，續打到出現這段對話。',
  savedXiangyang:'從吳襄陽救孫堅並續推，離開章節前核對對話。',
  normalWu:'吳郡鎮壓戰走孫策未獲救路徑，通關後照故事向第五章推。',
  savedWu:'吳郡鎮壓在孫策入西林後尋路救人，續看章末劇情。',
  bothSun:'同一條吳故事保住孫堅、孫策，繼續第五章直到該段。',
  normalBailang:'回魏白狼山讓郭嘉按普通線退場，打完再推後續對話。',
  savedBailang:'走西路趕在時限前救郭嘉，持續同一故事到後續對話。',
  normalChibi:'魏赤壁讓黃蓋火攻成功，護曹操退到華容道後核對對話。',
  trueChibi:'用郭嘉存活的故事進魏赤壁，擊破黃蓋並阻火，戰後查對話。'
};
const replayGroups={
  normalWan:'未救典韋的故事紀錄',savedWan:'救典韋後的故事紀錄',
  normalXiangyang:'孫堅普通線的故事紀錄',savedXiangyang:'救孫堅後的故事紀錄',
  normalWu:'孫策普通線的故事紀錄',savedWu:'救孫策後的故事紀錄',bothSun:'救孫堅與孫策的故事紀錄',
  normalBailang:'郭嘉普通線的故事紀錄',savedBailang:'救郭嘉後的故事紀錄',
  normalChibi:'魏赤壁普通線的故事紀錄',trueChibi:'阻止火攻後的故事紀錄'
};
const rows = [
  ['talent-normal','賢才群聚','wei-ch03-xu','先由第二章董卓暗殺走未救荀攸的故事，推到魏第三章的對話。'],
  ['talent-branch','賢才群聚（分支）','wei-ch03-xu','董卓暗殺由東南牢房救荀攸，保留此次救援向後推到魏第三章。'],
  ['brothers','兄弟一生一起走','shu-ch03-xu','若開局跑曹操線，通關再回第三章換劉備線觀看。'],
  ['broken-fang','利牙碎裂','wu-ch03-xiangyang','normalXiangyang'],
  ['rescue-tiger','虎口逃生','wu-ch03-xiangyang','savedXiangyang'],
  ['sun-jian-choice','孫堅的選擇','wu-ch03-xiangyang','savedXiangyang'],
  ['left-behind','被留下之人','wu-ch03-xiangyang','在襄陽之戰以擊敗劉表結束戰鬥，續查「遺された者たち」。保留兩個故事分支的原紀錄，實機確認各自的登錄。'],
  ['left-behind-branch','被留下之人（分支）','wu-ch03-xiangyang','救活孫堅後擊敗劉表，在同一故事續推並核對「遺された者たち」對話。'],
  ['xu-huang-normal','自強不息之人','wei-ch04-wan','從魏第四章起進場，按徐晃情誼未推進的狀態查看初始版本。已推進玩家需先看遊戲是否能補回。'],
  ['xu-huang-branch','自強不息之人（分支）','wei-ch04-wan','魏第三章徐州結算後，在水鏡庵前與徐晃交流，再推進魏第四章開幕幕間。'],
  ['never-turn','絕不回頭','wei-ch04-wan','normalWan'],
  ['close-call','千鈞一髮','wei-ch04-wan','savedWan'],
  ['no-return','前路無法回頭','wei-ch04-wan','normalWan'],
  ['only-reason','唯理是尊','wei-ch04-wan','normalWan'],
  ['mourning','哀悼與決心','wei-ch04-wan','normalWan'],
  ['savior','救命恩人','wei-ch04-wan','savedWan'],
  ['reasonable','明理者','wei-ch04-wan','savedWan'],
  ['share-burden','分擔重擔','wei-ch04-wan','從魏宛城逃脫開始救典韋。在同一故事續玩，戰後找許褚交談，查「分かち合う重荷」。'],
  ['strategist-normal','謀略之才子','wei-ch04-xiaopei','normalWan'],
  ['strategist-branch','謀略之才子（分支）','wei-ch04-xiaopei','savedWan'],
  ['consolation','慰勞','wu-ch04-niuzhu','normalXiangyang'],
  ['consolation-branch','慰勞（分支）','wu-ch04-niuzhu','savedXiangyang'],
  ['mountains','將因緣交給山河','wu-ch04-suppression-wu','normalWu'],
  ['mountains-branch','將因緣交給山河（分支）','wu-ch04-suppression-wu','savedWu'],
  ['fog','消失於迷霧之中','wu-ch04-suppression-wu','normalWu'],
  ['seen','眼中之物','wu-ch04-suppression-wu','savedWu'],
  ['one-life','保住的性命','wu-ch04-suppression-wu','在吳郡鎮壓保住孫策，前面襄陽維持孫堅未獲救的故事。'],
  ['one-life-branch','保住的性命（分支）','wu-ch04-suppression-wu','bothSun'],
  ['hard-choice','艱難的決斷','wu-ch04-suppression-wu','normalWu'],
  ['hard-choice-branch','艱難的決斷（分支）','wu-ch04-suppression-wu','bothSun'],
  ['turbulence','亂世的常態','wei-ch05-ye','魏第五章初核對張郃情誼未推進時的對話版本。'],
  ['turbulence-branch','亂世的常態（分支）','wei-ch05-ye','先補蜀第三章界橋之戰後張郃情誼事件，再從魏第五章開幕推進。'],
  ['survivors','劫後餘生的意義','wei-ch05-ye','魏鄴之戰前後查甄姬情誼未推進時的版本。'],
  ['survivors-branch','劫後餘生的意義（分支）','wei-ch05-ye','先推甄姬情誼，再從鄴之戰周邊的故事節點核對。'],
  ['stormy-road','天氣惡劣的歸途','wei-ch05-bailang','normalBailang'],
  ['clear-road','天氣絕佳的歸途','wei-ch05-bailang','savedBailang'],
  ['snow','如雪花落掌心','wei-ch05-bailang','normalBailang'],
  ['cloud-gap','雲層間隙','wei-ch05-bailang','savedBailang'],
  ['conflicted','糾結','wei-ch05-bowangpo','查徐庶情誼未推進的魏後期故事版本。'],
  ['conflicted-branch','糾結（分支）','wei-ch05-bowangpo','先在第三章看徐庶第一次情誼事件，再查魏白狼山後、博望坡前的幕間。'],
  ['no-rank','成為無官之將','wei-ch05-bailang','savedBailang'],
  ['dragon-phoenix','臥龍鳳雛','wei-ch05-bowangpo','查李典情誼未推進時的版本。'],
  ['dragon-phoenix-branch','臥龍鳳雛（分支）','wei-ch05-bowangpo','日文目錄把此段條件列為第三章已看諸葛亮第一次情誼，另有繁中分歧資料指向李典。先補諸葛亮，再查白狼山後、博望坡前的幕間，並依台港版畫面確認差異。'],
  ['premonition','郭嘉的預感','wei-ch05-chibi','savedBailang'],
  ['entrusted-fate','託付的命運','wei-ch05-chibi','normalChibi'],
  ['toast','極致的一杯','wei-ch05-chibi','trueChibi'],
  ['hegemony','成就霸業','wei-ch05-chibi','trueChibi'],
  ['paths','彼此的道路','wei-ch05-huarong','normalChibi'],
  ['one-road','一路行將至','wei-ch05-huarong','normalChibi'],
  ['peace-sky','真太平的天空','wu-ch05-chibi','全州太平滿、做過夢幻激鬥，另已完成任一真結局後再看結局，核對三線共通的尾聲。先保留全太平紀錄。'],
  ['crossing-again','再度相交的道路','wu-ch05-sanjiangkou','bothSun'],
  ['yin-yang','陰與陽','wu-ch05-sanjiangkou','bothSun'],
  ['victory-fire','勝利之火','wu-ch05-chibi','襄陽、吳郡鎮壓任一人未救，走普通片尾。'],
  ['victory-fire-branch','勝利之火（分支）','wu-ch05-chibi','bothSun'],
  ['inheritance','繼承','wu-ch05-chibi','bothSun'],
  ['bailuan','白鸞','wu-ch05-chibi','bothSun'],
  ['zhang-fei-changban','大喝一聲','shu-ch05-changban','從旅店單場重播蜀長阪即可。戰前選張飛同行，看完開場過場再回故事核對「大喝」。'],
  ['world-events','天下大事','shu-ch05-huarong','長阪送劉備撤離，不提前斬曹操，完成普通故事後查對話。'],
  ['benevolence','仁義之世','shu-ch05-huarong','長阪在劉備撤出前擊敗曹操，續看蜀真結局並在旅店對照。']
];

const catalog = [
  ['prologue-sword','義俠之刃','義侠の刃','ch01-village','從序章開始，觀看初戰前的開場。'],
  ['prologue-fire','篝火夜話','焚火に語らう','ch01-village','序章守完村落後繼續故事，看到篝火幕間。'],
  ['prologue-peace','太平的關鍵','太平の要','ch01-village','序章初戰後繼續推到主標題出現，回旅店確認序章幕間。'],
  ['first-inn','旅店之中','旅の宿にて','ch01-zhang-fei','從第一章開幕開始，到薊縣旅店並繼續開場故事。'],
  ['meet-brothers','與三義兄弟相遇','三義兄弟との出会い','ch01-zhang-fei','從第一章開幕推到張飛模擬戰前，在薊縣和劉關張會合。'],
  ['first-ziluan','紫鸞','紫鸞','ch01-yingchuan','潁川結算後繼續觀看幕間。'],
  ['first-jiangdong-tiger','江東之虎','江東の虎','ch01-wan','從潁川後續走荊州，查宛城上陣前的孫堅幕間。'],
  ['first-zhang-jiao','天公將軍','天公将軍','ch01-guangzong','在廣宗結算後繼續第一章，查黃巾決戰前的幕間。'],
  ['first-memory','記憶的碎片','記憶の欠片','ch01-zhang-jiao','完成第一章張角對決後繼續看完章末幕間。'],
  ['second-reunion','三義兄弟重逢','三義兄弟との再会','ch02-you','從第二章開幕進旅店，繼續到幽州鎮壓前。'],
  ['second-yuanhua','元化','元化','ch02-you','幽州鎮壓後推進找藥草商的故事，在涼州鎮壓前核對。'],
  ['second-retreat','水鏡庵','水鏡の庵','ch02-jing','荊州鎮壓後循故事打開水鏡庵，白波討伐前先到訪。'],
  ['second-wang-yun','王允的口信','王允の言伝','ch02-white-wave','白波討伐後查王允保衛戰前的幕間。'],
  ['second-xun-you','荀攸的獻策','荀攸の献言','ch02-assassination','十常侍之亂後推進幕間，董卓暗殺出戰前確認。'],
  ['second-escape','洛陽脫逃','洛陽脱出','ch02-assassination','董卓暗殺結束，繼續看撤離後的幕間。'],
  ['second-alliance-wei','反董卓聯盟・曹操','反董卓連合・曹操','ch02-assassination','反董卓聯盟集結期間，查汜水關戰前的曹操版本。'],
  ['second-alliance-wu','反董卓聯盟・孫堅','反董卓連合・孫堅','ch02-assassination','反董卓聯盟集結期間，查汜水關戰前的孫堅版本。'],
  ['second-alliance-shu','反董卓聯盟・劉備','反董卓連合・劉備','ch02-assassination','反董卓聯盟集結期間，查汜水關戰前的劉備版本。'],
  ['second-burning-capital','燃燒的都城','燃え盛る都','ch02-hulao','虎牢關結算後繼續故事並看第二章收尾。'],
  ['each-battle','各自的戰鬥','それぞれの戦い','wei-ch04-baima','從宛城逃脫開始救典韋，再續打到白馬延津。回兗州推到日誌要求找郭嘉時，先跟郭嘉附近、普通標記的元化說話。','story-ps5'],
  ['weight-of-life','生命的重量','命の重さ','wei-ch05-ye','在魏宛城救典韋，同一故事進入第五章，於白狼山出戰前看典韋存活的幕間。'],
  ['wu-reunion','重逢','再会','wu-ch05-sanjiangkou','同一故事救孫堅和孫策，三江口後續推到赤壁正戰前。'],
  ['vision-zhang-ending','張角篇片尾',null,'dlc-zhang-final','打完真・黃巾軍決戰並看完片尾，回夢幻旅店核對篇章完成。','vision-trophy-alt'],
  ['vision-dong-ending','董卓篇片尾',null,'dlc-dong-luoyang-boss','打完洛陽後半的對決並看完片尾，再回旅店確認故事紀錄。','vision-trophy-alt'],
  ['vision-yuan-ending','袁紹篇片尾',null,'dlc-yuan-guandu','打完官渡並看完片尾，確認神秘弓手後續。','vision-trophy-alt'],
  ['vision-lu-ending','呂布篇片尾',null,'dlc-lu-xu','打完許都決戰並看完片尾；四篇都確認後回本篇旅店查看夢幻目錄。','vision-trophy-alt']
];

const verifiedWindows = new Set(['share-burden','zhang-fei-changban']);
const catalogWindows = new Set(['left-behind','left-behind-branch','xu-huang-branch','turbulence-branch','conflicted-branch','dragon-phoenix-branch']);
export const additionalStory = [...rows.map(([id,nameZh,battleId,action])=>({
  id:'record-'+id, nameZh, battleId, action:patterns[action]||action, kind:'record',scope:'base',replay:'story-start',
  ...(replayGroups[action]?{roadReplayGroup:replayGroups[action]}:{}),
  ...(id==='zhang-fei-changban'?{replay:'battle-replay'}:{}),
  evidence:[
    ...evidence(verifiedWindows.has(id)?'story-ps5':catalogWindows.has(id)?'story-catalog':'story-branches',
      id==='peace-sky'?'community-partial':id==='dragon-phoenix-branch'?'conflict':'community'),
    ...(catalogWindows.has(id)?evidence('story-branches'):[])
  ]
})),...catalog.map(([id,nameZh,nameEn,battleId,action,source])=>({
  id:'record-'+id,nameZh,nameEn,battleId,action,kind:'record',scope:id.startsWith('vision-')?'visions':'base',
  replay:'story-start',evidence:evidence(source||'story-catalog')
}))];
