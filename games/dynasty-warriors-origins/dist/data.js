import {battlePaths, psnOrder, trophyRows} from './catalog-rows.js';
import {battles, fates, routeNames, stages} from './roadmap.js';
import * as collection from './collections.js';
import {challenges} from './challenges.js';
import {visionGear, visionTraining, trainingGround, secretTactics, visionCompanions} from './visions.js';
import {additionalStory} from './story-records.js';
import {missions as baseMissions} from './missions.js';
import {music} from './music.js';

const g = 'https://gamenowwhat.com/zh-hant/dynasty-warriors-origins/';
export const sources = {
  psn:['PS5 獎盃清單（Exophase）','https://www.exophase.com/game/dynasty-warriors-origins-psn/trophies/','共 56 座，含夢幻四英傑。'],
  psnine:['PSNine 中文 PSN 對照','https://www.psnine.com/psngame/38805','中文依簡中清單作繁中參照；非台港版逐字核對。'],
  grades:['VGTimes PS5 本篇等級','https://vgtimes.com/games/dynasty-warriors-origins/achievements-and-trophies/ps5/','逐盃等級與 PSNine 44＋12 分包統計交叉。'],
  official:['光榮特庫摩繁中 DLC', 'https://www.gamecity.com.tw/smusou_origins/tch/dlc/','四篇 IF、武器、同行、鍛鍊場。'],
  updates:['光榮特庫摩更新紀錄','https://www.koeitecmoamerica.com/dw_origins/us/update/','PS5 1.003.000 黃金蛇矛、1.007.000 DLC、1.008.000 金兔。'],
  routes:['繁中戰役索引',g,'戰役名、地標與作戰提示。'],
  missions:['GameCap 日文主線','https://gamecap.jp/smusou_origins/chart.html','逐章對照，部分勝敗欄欠缺。'],
  'mission-catalog':['日文任務目錄與解鎖條件','https://ffxiv.main.jp/origins_mokuroku/','48 筆本篇任務的發生章節、地區及報酬。'],
  'mission-crosscheck':['日文本篇任務報酬及敵我陣營','https://al-gest.com/smusou-origins/smusou-origins-missions/','以任務名、勢力及領獎對照；個別列未補齊。'],
  fates:['Push Square 三國真結局','https://www.pushsquare.com/guides/dynasty-warriors-origins-how-to-unlock-all-true-endings','六次分歧的行進、時間壓力與確認訊號。'],
  records:['GuidaTrofei 故事與對話','https://www.guidatrofei.it/dynasty-warriors-origins-storia/','同行對話、故事分歧、吳真線後日談。'],
  'story-branches':['繁中故事特殊對話索引','https://www.vgover.com/zh-tw/news/151991','章 3 到 5 的具名分歧。以故事目錄核對，原來源為 PC 玩家。'],
  'story-catalog':['本篇故事日文逐章索引','https://ffxiv.main.jp/origins_monogatari/','逐章列戰役、幕間、分歧及部分交流前置。'],
  'story-ps5':['PS5 故事、台詞與任務查漏','https://trozo.hateblo.jp/entry/musoO.Storyevent','各自的戰鬥、夢的終結、同行過場及旅店百分比。'],
  'music-catalog':['遊戲內音樂曲名對照','https://wikiwiki.jp/musouorigins/BGM','本篇 92 首與夢幻 10 首的目錄順序、英文曲名和分類。'],
  'music-battles':['繁中戰役曲目對照','https://forum.gamer.com.tw/C.php?bsn=218&snA=85722','查主戰役與任務的換曲時機。'],
  hidden:['夢幻激鬥與全太平尾聲示範','https://www.youtube.com/watch?v=ItrTLDidVCE&t=1036s','17:16 尾聲。片段支持可看到的結果，前置順序仍有差異。'],
  coins:['繁中地區與古錢圖索引',g+'coins/','47 個圖點、10 州太平獎勵。'],
  'coins-jp':['Game8 日文地面古錢','https://game8.jp/sangokumusou-origins/663700','地面編號 01–47 的位置和雙圖。涼州從 Pro Game Guides 第 32 號查。'],
  'coins-early':['Pro Game Guides 前三章古錢','https://progameguides.com/dynasty-warrior-origins/old-coin-locations-dynasty-warriors-origins/','早期來信與交談；來源只涵蓋前三章早段，定位編號各表不同。'],
  'request-coins':['GameCap 具名委託與報酬','https://gamecap.jp/smusou_origins/irai.html','逐項列有 3 枚古錢的曹操軍委託、龐統採草等，部分委託發出人以人物表交叉比對。'],
  'request-fetch':['ファミ蔵通信 尋物委託位置與報酬','https://trozo.hateblo.jp/entry/musoO.request','荀彧的三略、呂蒙的六韜第二卷及甄姬的七星廓落帶。'],
  'request-sanlue':['遊民星空 荀彧三略觸發與地圖','https://www.gamersky.com/handbook/202501/1874661.shtml','魏官渡之後、情誼第 3 階，豫州許縣東側水邊。'],
  'bond-letters':['推し活手帳 武將情誼與讀信條件','https://oshikatsu-techo.com/games/musou-series/works/musou-origins/','本篇情誼表列有武將寄信或讀信後赴約的節點；信件附件需另證實。'],
  'wei-bond-letters':['トロ活 魏線情誼與來信','https://ffxiv.main.jp/origins_sousou/','曹操的修練邀約、荀彧兩個讀信節點，以及荀攸與甄姬委託。三略地圖位置另外以兩份有位置描述的專篇比對。'],
  'dian-wei-coins':['ゲーム神殿 典韋各階段古錢','https://game-shinden.com/dynasty-warriors-origins-dian-wei-survival-guide-bonds/','兩輪修練後的交流及存活路線最後交流各 1 枚。與其他攻略交叉比對修練和存活條件。'],
  'early-liu-letter':['娛樂計程車 第二章初流程','https://www.entertainment14.net/blog/post/110996807-%E7%9C%9F-%E4%B8%89%E5%9C%8B%E7%84%A1%E9%9B%99-%E8%B5%B7%E6%BA%90-%E5%85%A8%E9%97%9C%E5%8D%A1%E6%B5%81%E7%A8%8B%E5%9C%96%E6%96%87%E6%94%BB%E7%95%A5','劉備在第二章剛開幕就有一封來信，需以遊戲畫面辨認信名和附件。'],
  'coins-zh-screen':['Wuke 繁中委託結算與書信畫面','https://wuke.app/article/how-to-get-old-coins-and-level-list-in-dynasty-warriors-origins','陳宮委託的遊戲結算與繁中正式名稱，以及許褚寄件人和信名。書信畫面未顯示古錢領取。'],
  'wu-lujiang-requests':['AMU 吳第五章委託章節索引','https://www.youtube.com/watch?v=109MHiipUaM&t=3450s','章節標示 57:30 為平定孫吳叛亂，可用來比對出戰和結算。'],
  'bond-detail':['Raider King 人物交流與信件條件','https://raiderking.com/dynasty-warriors-origins-all-bonds-guide/','交叉驗證人物何時寄信、需要哪場戰役或先解哪個委託。通則不直接套入逐件古錢。'],
  'coins-types':['Prima Games 古錢來源判讀','https://primagames.com/tips/how-to-find-and-use-old-coins-in-dynasty-warriors-origins','說明握手、委託、書信等管道。逐筆數量以實際報酬為準。'],
  'coins-ps5':['PS5 武神帶鈎與古錢實作','https://www.psnine.com/trophy/38805024','15 場挑戰合計 160 枚，並有玩家回報漏拾點。'],
  retreat:['Shacknews 水鏡庵累計獎勵','https://www.shacknews.com/article/142718/what-to-do-with-old-coins-dynasty-warriors-origins','兌換門檻與取得管道。'],
  bonds:['武將交流、修練與委託',g+'bonds/','本篇具名人物、已報告的章節與地點。部分事件只列接取條件。'],
  'training-guide':['GuidaTrofei 本篇 162 修練','https://www.guidatrofei.it/dynasty-warriors-origins-allenamenti/','按人物與情誼階段逐個比對動作和數量。與繁中表衝突時保留來源差異。'],
  'training-windows':['Steam 社群 54 組受注點','https://steamcommunity.com/sharedfiles/filedetails/?id=3409789758','依章節與勢力找同一人物的多組接取點。'],
  'ps5-community':['巴哈 PS5 白金實作紀錄','https://forum.gamer.com.tw/C.php?bsn=60645&snA=13561','具名部分任務、戰利品、情誼與分歧。'],
  items:['物品取得索引',g+'items/','飾品、坐騎與部分任務出處。'],
  gems:['五種寶玉與等級','https://xin.18183.com/steam/4455269.html','名稱和重複煉成的效果，滿級 30 為社群來源。'],
  weapons:['武器品級與來源',g+'weapons/','本篇原始、免費追加及夢幻武器。'],
  arts:['武藝取得與鬥氣',g+'arts/','武器分類、取得方式、精通門檻。'],
  tactics:['Koei Tecmo Wiki 戰術','https://koeitecmo.wiki/wiki/Dynasty_Warriors:_Origins/Tactics','戰術名與部隊編成。'],
  ultimate:['GameFAQs 究極 PS5 指南','https://gamefaqs.gamespot.com/ps5/467677-dynasty-warriors-origins/faqs/81708','達成條件及走法，原作者明示只涵蓋部分。'],
  'ultimate-all':['究極挑戰社群整理','https://steamcommunity.com/sharedfiles/filedetails/?id=3429681828','含高品、武藝、古錢和部分兵員報酬；平台為社群來源。'],
  'coin-chibi':['吳赤壁古錢實戰','https://www.youtube.com/watch?v=PLl0oGLobsg','以曹操船隊登岸為轉攻黃蓋的訊號。'],
  'red-hare':['下邳赤兔實戰','https://www.youtube.com/watch?v=YERc2E10TEI','高難呂布及攜帶品限制。'],
  visions:['繁中 DLC 四篇與修練索引',g+'battles/four-heroes/','四篇 20 流程和 38 修練。'],
  'vision-ultimate':['夢幻究極挑戰日文實戰','https://trozo.hateblo.jp/entry/musoO.DLCrare8','包含十三項條件，個別人數提及版本或通關差異。'],
  'vision-ultimate-routes':['夢幻究極挑戰地圖與條件','https://ffxiv.main.jp/s_origins_dmusou/','十三戰條件與走法；穿鸞九名、緋炎簪二十名。'],
  'vision-training':['夢幻修練與受注時機','https://trozo.hateblo.jp/entry/musoO.DLC.traning','受注時點、達成例與畫面證據。'],
  'vision-compendium':['DLC 逐部隊秘策與修練窗口','https://steamcommunity.com/sharedfiles/filedetails/?id=3416680226&l=schinese','十四種秘策的部隊與 38 修練節點；需 PS5 遊戲畫面複核。'],
  'vision-trials':['繁中鍛鍊場索引',g+'challenges/training-ground/','比對既有 24 項用詞，另兩種武器練武見 PS5 解法。'],
  'vision-trials-rewards':['GameCap 鍛鍊場目標與報酬','https://gamecap.jp/smusou_origins/dlc_tanren.html','七場一般鍛鍊、武器練武及七場試練的目標與報酬。'],
  'vision-trials-repeat':['鍛鍊場再戰報酬與推薦境界','https://wikiwiki.jp/musouorigins/%E9%8D%9B%E9%8C%AC%E5%A0%B4','再戰報酬、難度所對應的試練境界及弓、繩鏢練武。'],
  'vision-training-ps5':['PS5 演武霸主逐類解法','https://www.truetrophies.com/t1056217/master-of-the-training-ground-trophy','含弓與繩鏢、武器練武 3:30、黃忠試練及武將激鬥。'],
  'vision-ps5':['PS5 夢幻四英傑實作','https://forum.gamer.com.tw/C.php?bsn=60645&snA=16170','PS5 武藝解鎖、黃忠試練和挑戰實作。'],
  'vision-rope':['夢幻繩鏢首次掉落實作','https://trozo.hateblo.jp/entry/musoO.DLCnawa','袁紹官渡或呂布許都的繩鏢掉落地點。取得武器後再查商店及練武。'],
  'vision-trophy-alt':['日文 DLC 獎盃查漏','https://ffxiv.main.jp/origins_trophy/','首勝咒符、三個技能盤試練與馬鐙歸類的不同回報。'],
  secrets:['DLC 秘策與完成實測（Steam 社群）','https://steamcommunity.com/sharedfiles/filedetails/?id=3652622214&l=schinese','變體、荀攸與重新入軍略方式；PS5 獎盃條件另核。'],
  'vision-award':['TrueTrophies 夢幻飾品盃','https://www.truetrophies.com/t1056220/vision-collection-trophy','PS5 玩家解法列三件飾品。'],
  farm:['Gameranx 刷取方式','https://gameranx.com/features/id/525149/article/dynasty-warriors-origins-how-to-farm-everything-fast/','社群容量與效率有版本差異。'],
  'farm-dlc':['夢幻熟練度社群實測','https://www.reddit.com/r/dynastywarriors/comments/1r2z8ms','5,000 為社群觀察，請看結算差值。'],
  'tactic-success':['Siliconera 戰術大成功','https://www.siliconera.com/HOW-TO-GET-DRAMATIC-SUCCESS-IN-DYNASTY-WARRIORS-ORIGINS-TACTICS/','地形優勢及顏色提示。'],
  'base-guide':['本篇 PS5 獎盃攻略','https://www.playstationtrophies.org/game/dynasty-warriors-origins/guide/','獎盃核對。請用故事回溯保留累積紀錄。'],
  'side-missions':['48 項任務與夢幻激鬥參照','https://www.youtube.com/watch?v=xab7nT1LZm8','玩家影片提供計數；完整 PS5 任務目錄待逐列核。']
};

export const scopeNames = {base:'本篇',visions:'夢幻四英傑','free-update':'免費更新'};
export const categories = {
  coin:'古錢', 'peace-level':'太平等級','peace-reward':'道標領獎',waymark:'道標',exchange:'水鏡庵兌換',
  officer:'情誼上限',bond:'交流',letter:'書信',request:'委託',training:'修練',weapon:'武器',art:'武藝',
  accessory:'飾品',mount:'坐騎',tactic:'戰術',companion:'同行勝場','weapon-win':'武器勝場',
  record:'故事與台詞',music:'音樂目錄',mission:'任務', 'training-ground':'鍛鍊場',secret:'秘策',outfit:'服飾'
};
export const replayNames = {'story-start':'旅店故事・從此開始','battle-replay':'旅店故事・重播此戰',
  'mission-replay':'旅店紀錄・任務','map-revisit':'大地圖回訪'};

export const counters = [
  ['coins','遊戲內古錢累計',500],['kills','累計擊破',200000],['battle-kills','單場最多擊破',1000],
  ['pyroxene','輝石取得數',100],['skirmish','突發戰勝場',30],['duel','單挑勝場',10],
  ['rescue','救援次數',50],['chain','武藝協同',10],['bodyguard','護衛兵人數',30],
  ['forge','單把最高強化',99],['secret-kills','秘策擊破',1000],['rank','境界',null],
  ['gold','目前金錢',null],['skill','可用戰功',null],
  ['gem-lift','升風玉等級',null],['gem-vortex','真空玉等級',null],
  ['gem-flash','閃火玉等級',null],['gem-source','湧水玉等級',null],['gem-guardian','昂地玉等級',null]
];

const storyRecords = [
  ['wei-normal','魏普通結局','wei-ch05-huarong','放行火攻，撤離赤壁後續打華容道並看完片尾。'],
  ['wei-true','魏真結局','wei-ch05-chibi','同一故事救典韋、郭嘉，赤壁攔黃蓋後完成真片尾。'],
  ['wu-normal','吳普通結局','wu-ch05-chibi','孫堅、孫策按普通命運發展，清赤壁與片尾。'],
  ['wu-true','吳真結局','wu-ch05-chibi','同一故事救孫堅、孫策，帶著分歧推完赤壁與片尾。'],
  ['shu-normal','蜀普通結局','shu-ch05-huarong','長阪送劉備撤離，再打後續戰役到普通片尾。'],
  ['shu-true','蜀真結局','shu-ch05-changban','在長阪劉備撤離前擊退曹操，從此故事向後推到真片尾。'],
  ['wei-dream-end','夢的終結（魏分歧）','wei-ch05-bailang','沿典韋未救的曹操故事推到白狼山，改命救郭嘉。戰後留在同一故事與郭嘉對話，確認「夢の終わり」。'],
  ['wu-postlude','孫家後日談','wu-ch05-chibi','孫堅、孫策滿情誼後，從吳真線赤壁開始打到片尾並查去村落的後續。'],
  ['hidden-peace','怒放的花朵之下・全太平尾聲','wu-ch05-chibi','先滿十州太平，旅店讀白鸞信，完成夢幻激鬥，再重看任一真結局並回村查後續。觸發順序仍需逐項核對。'],
  ['shu-companion-changban','胸中的意志','shu-ch05-changban','在旅店選蜀長阪單場重播，戰前選趙雲同行。看完開場過場後回故事核對「胸に抱くは」。'],
  ['xun-you-rescue','救出荀攸','ch02-assassination','東南牢房擊破王方後救荀攸，再沿出口線護曹操撤離。'],
  ['base-skills','本篇武俠至無雙技能盤','wei-ch04-wan','檢查武俠至無雙各盤均已學完。取得無雙覺醒，並與真・無雙額外投資分開核對。'],
  ['vision-skills','夢幻技能盤','dlc-zhang-final','先累積夢幻戰功，清朱和、貂蟬、飛衛試練開分支，再在夢幻技能盤確認全部點完。'],
  ['vision-directory','夢幻故事與目錄','dlc-lu-xu','回本篇旅店查故事與目錄的夢幻增量。補兩種武器各九款，並查音樂、台詞與同行解鎖。']
].map(([id,nameZh,battleId,action])=>({
  id:'record-'+id, kind:'record', scope:id.startsWith('vision')?'visions':'base', nameZh, battleId, action,
  replay:id==='shu-companion-changban'?'battle-replay':'story-start',
  evidence:collection.evidence(id==='hidden-peace'?'hidden':id.startsWith('vision')?'secrets':
    ['wei-dream-end','shu-companion-changban'].includes(id)?'story-ps5':'records',
    id==='hidden-peace'?'community-partial':'community')
}));

const guidesBase = [
  ['trophies','逐項查看本篇 PS5 跳盃，DLC 可獨立完成。'],
  ['ch01-village','跟關羽離開序章村落後查跳盃。'],
  ['ch01-zhang-jiao','擊敗張角並看完章末。'],['ch02-hulao','完成虎牢關後續劇情。'],
  ['wei-ch03-emperor','任一勢力完成第三章並進入第四章。'],
  ['wei-ch04-guandu','任一路線結束第四章，過完章末對話。'],
  ['record-wei-normal','魏赤壁放行火攻，走華容道。'],['record-wei-true','同一魏真線推完三次改命。'],
  ['record-wu-normal','吳赤壁前走普通故事，結算後看完片尾。'],['record-wu-true','孫堅、孫策皆救活並完成吳篇。'],
  ['record-shu-normal','長阪護送劉備離開，續打赤壁到片尾。'],['record-shu-true','長阪揍退曹操後續打真結局。'],
  ['peace-level','先補不足州，涼州可用董卓委託與羌賊突發戰。太平已滿與獎已領分開。'],
  ['mission','從大地圖黃圈解 48 個任務。回旅店紀錄比對勢力與未清項，全太平後收夢幻激鬥。'],
  ['request','按發出者和章節補委託；看到委託先完成再進下場。'],
  ['training','先接再打，可帶同類修練和換武器勝場一起做。'],
  ['waymark','列十個道標，開啟地圖上未啟用的傳送點。'],
  ['record-base-skills','查看無雙覺醒學習條件，並確認能在戰中啟動。'],
  ['record-base-skills','由武俠一路查至無雙各技能盤。'],
  ['tips','路過道標領太平獎、用靈鳥之眼找輝石。'],
  ['tips','鍛造開放後帶兩把相容武器，確認完成一次特性重鑄。'],
  ['tips','挑便宜同類武器集中提升一把至 +99。'],
  ['weapon','商店優先補低品及同品鍛鍊款，其餘照七、八品取得條件回收。'],
  ['accessory','先核對太平、古錢 500、白鸞夢幻戰及朱和後日談。'],
  ['mount','先跑魏普通華容道。下邳赤兔上究極時避肉包與攜帶品。'],
  ['ultimate','先領護衛兵獎勵，再在技能盤及兵員頁查人數。'],
  ['officer','專注一位常同行者，做完修練、委託及後續對話。'],
  ['officer','水鏡庵查未滿，荀攸救援、兩孫與魏改命後的情誼優先。'],
  ['record','查旅店兩個百分比頁，特別是獨立改命、村落記憶及音樂。'],
  ['tips','最後才刷袁術高密度戰，先打三線、委託和挑戰累積自然擊破。'],
  ['tips','在大軍團戰中保留主將，清足 1,000 名後才結算。'],
  ['tips','缺州太平時併做突發戰，重覆勝場依遊戲實際統計。'],
  ['tips','地方比武或王允一帶的單挑機會；章五比武回放可集中做。'],
  ['fates','先用低難度做任一救人分歧，看到改變天命。'],
  ['ch02-hulao','首輪可放過呂布，裝備提升後回虎牢關。'],
  ['art','把使用次數為零的武藝每戰換四招，已取得與已用分開。'],
  ['art','選低消耗且容易重複發動的一招，查看精通計量到上限。'],
  ['tips','高處向低處齊射或投石，對應戰術提示看大成功。'],
  ['tactic','出戰前交替換尚未使用的戰術。'],
  ['tips','優先靠近黃血危急的友將，實際救起再計一次。'],
  ['tips','同行提示武藝協同時，及時接對應武藝打出協同。'],
  ['weapon-win','以指定九類各獲勝一次；方天戟、弓、繩鏢不列入此杯。'],
  ['companion','每位同行武將各選一次並取勝。'],
  ['ultimate','首通後選勇戰無雙之人，打贏任一戰。可和第一個有用獎勵一起做。']
];
const guidesVision = [
  ['dlc','先打張角，再完成另三篇並看完片尾。'],
  ['dlc-zhang-rescue','救張角並護送脫離第一戰，確認跳盃。'],
  ['dlc-zhang-final','真黃巾軍決戰後把張角篇結束。'],
  ['record-vision-directory','回本篇旅店對夢幻目錄核查，武器缺件先補低品、鍛鍊款及兩把八品。'],
  ['record-vision-skills','先勝三名新增同行的試練，再把夢幻盤補滿。'],
  ['training-ground','一般鍛鍊 7、武器練武 12、試練 7。弓與繩鏢取得後各補一勝；全數可在低難度完成。'],
  ['art','練每種舊武器到熟練 12，補弓、繩鏢、試練與四本商店書，逐招實際使用。'],
  ['training','每戰出入旅店看新修練。最後缺項優先查單挑完勝與軍略秘策使用。'],
  ['accessory','先拿三件已知飾品，逐件查 PS5 跳盃。若仍未跳，再打洛陽後半領赤兔馬鐙並核對。'],
  ['dlc-zhang-strategy-liu','在軍略大地圖留敵隊殘血，用騎馬突擊或齊射等部隊行動消滅。'],
  ['tips','軍略決戰在密集大軍中施放範圍秘策，核對累計 1,000。'],
  ['secret','拿到秘策後必須實際發動，火矢、投石和烈風各變體都要做。']
];
export const trophies = trophyRows.map(([scope,number,nameZh,nameEn,tier,objective],i)=>{
  const [guide,action]=(scope==='base'?guidesBase:guidesVision)[Number(number)-1];
  return {id:'trophy-'+(scope==='base'?'base':'dlc')+'-'+number,kind:'trophy',scope,nameZh,nameEn,tier,objective,action,guide,
    psnOrder:psnOrder[scope+'-'+number],evidence:collection.evidence('psn','cross-checked',{version:'PS5 NPWR38805'})};
});

export const entries = [
  ...collection.groundCoins,...collection.coinLetters,...collection.peace,...collection.exchanges,...collection.requests,...collection.accessories,
  ...collection.mounts,...collection.weapons,...collection.arts,...collection.tactics,...collection.officers,
  ...collection.bondEvents,...collection.officerLetters,...collection.baseTraining,...collection.companionWins,...collection.weaponWins,...collection.updates,
  ...storyRecords,...additionalStory,...music,...baseMissions,...visionGear,...visionTraining,...trainingGround,...secretTactics,...visionCompanions
];
export const allRows = [...battles,...fates,...entries,...challenges,...trophies];
export const identifiedCoinTotal = allRows.reduce((sum,row)=>sum+(row.coins||0),0);
export const byId = new Map(allRows.map(row=>[row.id,row]));
export const byStage = new Map(stages.map(stage=>[stage.id,stage]));
export const stageOf = row => byStage.get(row?.stageId || byId.get(row?.battleId || row?.beforeId)?.stageId);

export function sourceURL(row) {
  const {sourceId,sourceLocator}=row.evidence[0];
  const path=battlePaths[(row.scope==='base'?'b':'d')+sourceLocator];
  if (row.kind==='battle' && path) return g+'battles/'+path+'/';
  if (row.sourcePath) return g+row.sourcePath;
  return sources[sourceId]?.[1];
}

export function awardItems(row) {
  if (row.rewardId && byId.has(row.rewardId)) return [byId.get(row.rewardId)];
  return entries.filter(item=>['mount','accessory','art'].includes(item.kind)
    && item.nameZh===row.reward?.replace(/^武藝書・/,''));
}

export {stages,battles,fates,routeNames,challenges};

export const gaps = [
  ['逐戰與結局','主戰與分歧有各自的回溯入口。一些戰役的完整勝敗、信件、過場、同行特殊對白及最晚節點仍待 PS5 故事目錄逐段核對。'],
  ['古錢 500','可按來源對帳 '+identifiedCoinTotal+' 枚，另 '+(500-identifiedCoinTotal)+' 枚待逐項確認。已補荀彧「尋找三略」3 枚及典韋三次交流各 1 枚。新增可定位的武將來信，附件待 PS5 核對。'],
  ['武將、委託與修練','人物主表含 45 名情誼與另列元化委託。委託具名來源 40 筆對照候選 42；修練依兩份表合併為 162 個具名目標，部分人物、次數或接取有分歧，請用 PS5 畫面複核。'],
  ['任務、故事、紀錄','48 筆本篇任務已有具名索引。魏第四章第二個操練的精確開放點有差異。故事與台詞仍以已具名的查漏項目呈現；音樂收錄本篇 92、夢幻 10 首。PS5 台港用詞和部分曲目的觸發仍待逐列核對。'],
  ['究極挑戰與白金範圍','優先高品、古錢、武藝、坐騎。多數一般武器或資源報酬仍未逐戰核對。各戰不同分支可能有不同報酬；列表不代表整個挑戰目錄。'],
  ['DLC 夢幻四英傑','26 場鍛鍊場、38 修練、33 武藝、18 武器及 14 秘策具名。鍛鍊場已列目標、再戰報酬與可核的首獎。個別解鎖點、未註明的初勝報酬、赤兔馬鐙跳盃歸類及兩戰存活數仍需 PS5 複核。'],
  ['更新及額外收藏','更新物品獨立列示，五寶玉可記等級。技能節點、消耗品、兵員門檻、服飾及寶玉上限尚待 PS5 版面逐項核對。']
];

export const ps5Checks = [
  ['古錢增量','在大地圖拍右上古錢累計。每次只做一件事，再拍領取提示與累計。優先查章末旅店來信的寄件人、標題和枚數，及水鏡庵仍未滿人物的下一次握手或委託交付。'],
  ['任務與勢力','旅店 → 紀錄 → 任務，逐章拍清單與獎勵。魏第四章每戰結算後到兗州看「操練曹操軍之任・其二」何時首次出現，連同日誌目前進度一起記。'],
  ['故事、台詞與音樂','故事頁拍左上完成率與空格所在路線。紀錄 → 台詞 → 武將和紀錄 → 音樂分別拍本篇及夢幻區的「？？？」相鄰項。重播後回到同一列，記下最後觸發的過場或戰中事件。'],
  ['鍛鍊場與首勝','夢幻旅店 → 廣場 → 鍛鍊場，逐張拍一般鍛鍊、武器練武、試練的清單、鎖定說明以及首勝與再勝結算。另拍境界 101、102 的試練頁，以及弓、繩鏢首次取得前後的練武頁。'],
  ['究極與馬鐙','選勇戰無雙之人，拍張角真黃巾和呂布下邳的旅店挑戰詳情、戰中條件及結算。三件夢幻飾品領完先看 PS5 獎盃卡；未跳盃則領馬鐙，再拍獎盃卡和遊戲中馬匹、飾品分類。']
];
