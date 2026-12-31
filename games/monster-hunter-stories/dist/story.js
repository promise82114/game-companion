import {ps4Sources} from './ps4-evidence.js';

export const sources = {
  ps: ['PlayStation 台灣・2024 重製版', 'https://www.playstation.com/zh-hant-tw/games/monster-hunter-stories/'],
  trophy: ['PlatGet・PS4 白金攻略', 'https://platget.com/guides/monster-hunter-stories-trophy-guide/'],
  psn: ['Exophase・PS4 繁中獎盃對照', 'https://www.exophase.com/game/monster-hunter-stories-psn/trophies/zh-TW/'],
  story: ['GameFAQs・初代流程', 'https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/faqs/75535/about-the-game'],
  island: ['GameFAQs・島上流程', 'https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/faqs/75535/naubaka-island'],
  island24: ['Galaxy Soul・2024 肉球海灘與修瓦爾', 'https://universeandspirit.com/2024/06/21/mhstories-paupaubeach/'],
  finale: ['Galaxy Soul・2024 終章前段', 'https://universeandspirit.com/2024/06/23/mhstories-makilipietru/'],
  poogie: ['PlatGet・PS4 噗吱豬位置', 'https://platget.com/guides/monster-hunter-stories-poogie-locations/'],
  poogieText: ['ゲームセカイ・初代噗吱豬方向', 'https://game-sekai.com/archives/718.html'],
  poogieVideo: ['BakeNation・2024 噗吱豬逐隻影片', 'https://www.youtube.com/watch?v=34BevvDpsL0'],
  recipes: ['Kiranico・初代調合', 'https://mhst.kiranico.com/combine'],
  books: ['Mufik・2024 調合書影片', 'https://www.youtube.com/watch?v=2pdWXLSLrVg'],
  bookItems: ['Kiranico・書目與配方對照', 'https://mhst.kiranico.com/item'],
  booksXbox: ['TrueAchievements・重製版配方任務與寶箱', 'https://www.trueachievements.com/a604931/combination-cookbook-achievement'],
  battles: ['Monster Hunter Blog・重製版行動對照', 'https://www.mhw-blog.com/%E3%83%A2%E3%83%B3%E3%83%8F%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AA%E3%83%BC%E3%82%BA%E6%94%BB%E7%95%A53%E3%81%99%E3%81%8F%E3%81%BF%E8%A1%8C%E5%8B%95%E4%B8%80%E8%A6%A7/'],
  monster: ['Monster Buddy・初代／重製版魔物', 'https://mhst1.monsterbuddy.app/monsters/'],
  monstie: ['Monster Buddy・初代／重製版隨行獸', 'https://mhst1.monsterbuddy.app/monsties/'],
  egg: ['Jadebell・Remaster 與舊版蛋池對照', 'https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/faqs/74891?print=1'],
  eggPatterns: ['ゲームセカイ・初代蛋紋與種族', 'https://game-sekai.com/archives/682.html'],
  officialBattle: ['Capcom 手冊・戰鬥', 'https://game.capcom.com/manual/MHST_Multi/en/steam/page/6/2'],
  officialGenes: ['Capcom 手冊・傳承與 Bingo', 'https://game.capcom.com/manual/MHST_Multi/en/steam/page/8/3'],
  officialEggs: ['Capcom 手冊・取蛋', 'https://game.capcom.com/manual/MHST_Multi/en/steam/page/2/5'],
  officialArena: ['Capcom 手冊・競技場', 'https://game.capcom.com/manual/MHST_Multi/en/steam/page/10/2'],
  quests: ['Kiranico・初代任務', 'https://mhst.kiranico.com/quest'],
  tower: ['Kiranico・幻影之塔', 'https://mhst.kiranico.com/tower'],
  fragments: ['TrueAchievements・離線蛋碎片', 'https://www.trueachievements.com/a604930/egg-cup-achievement'],
  monsterscope: ['Steam 社群・魔物圖鑑缺格', 'https://steamcommunity.com/app/2356560/discussions/0/4417550330722657478/?l=english'],
  remasterEnd: ['Steam 社群・重製版塔與迷宮', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3715574078'],
  xp: ['TrueAchievements・即死練級候選', 'https://www.trueachievements.com/a604922/top-rider-prize-achievement'],
  ...ps4Sources,
};

const chapters = [
  ['哈庫木村與騎士教學', 'Hakum Village / Pondry Hills', [
    ['村內受訓', '先在村內完成村長與丹的騎士教學，往丘陵春季採集路線前進，見到小型魔物可先打一組。', '可自由探索丘陵並接村民委託。', 'm002 m007 t09'],
    ['初次取蛋與孵化', '依教學進洞，取一顆蛋後離巢，回村獸欄孵化。初期帶藍速龍王跨過岩階，試著用雙人普通攻擊填羈絆槽。', '確認獸欄可用且第一顆蛋已孵化。', 'm007 p001 t22 t26'],
    ['丘陵歷練與村外事件', '依主線進草地與靜風森林。遇侵蝕事件先留心數，回村看完劇情再往雪原。先順路拿丘陵紅箱和瀑布附近的豬。', '主線目標指向寒冰雪原。', 'm078 p031 b-res-bead'],
  ]],
  ['寒冰雪原與傳承', 'Darj Snowfields / Mountain Cabins', [
    ['開雪原與山中據點', '進雪原後啟用計程貓站，沿路可抓白兔獸備破岩。找到山小屋的傳承師，備一隻可割捨的供體。', '能進山小屋和秘湯通路。', 'm015 p057 t02'],
    ['完成傳承教學', '用多餘隨行獸試傳承。對照兩隻的同一格，想拿 Bingo 時選能補齊第三格的基因。', '完成教學並在獸欄看到傳承功能。', 't28 t29', '供體會消失。紅怪龍等友情線需要的物種至少留一隻。'],
    ['突破寒冬洞窟', '經四向岔路找紅箱，北側下層順查噗吱豬。與洞末的奇怪龍交手，暫停加攻時可治療，並留意全體麻痺。', '走出洞窟抵達常青山道，前往公會城。', 'm018 m019 p058 b-attack-bead'],
  ]],
  ['公會與巴布達密林', 'Gildegaran / Monsonne Plains / Babda Rainforest', [
    ['向公會報到', '先進獵人公會，再去利維特住處接故事任務。武防商可用後先鍛造常用裝備，其他武器逐步補。', '公會發出平原調查目標。', 't03 t31 t32 t33 t34 t35'],
    ['平原水獸', '往蒙索尼平原完成水獸戰。日後要走水路可留水獸，沿路查回避珠子書及橋下水道。', '主線引導前往巴布達密林。', 'm030 p030 b-evasion-bead'],
    ['調查密林', '沿主路穿過蛛網地帶，打影蜘蛛後繼續追主線。備解毒，巨大蛛網附近可順查綠盾蟲與附近三隻豬。', '打開可繼續深入密林的主線路徑。', 'm032 m065 p042 p083 p094'],
    ['應對彩鳥與侵蝕雌火龍', '彩鳥有支援技能與改變戰局的叫聲。侵蝕雌火龍戰備解毒與治療，交戰後回公會推進。', '接受沙漠方向的主線。', 'm034 m035'],
  ]],
  ['庫巴沙漠與村落復興', 'Oasum / Trese Desert / Albarax', [
    ['先荒漠據點再分頭調查', '進奧薩姆找利維特，向旅行商人接配方任務。出發前裝備破岩隨行獸並補冷飲。', '能從村內往砂地西東兩側行動。', 't04 b-mega p007 p075'],
    ['西側盾蟹與東側土砂龍', '先查西側盾蟹，遇防禦反擊時補給。東側進岩窟找土砂龍，泥滾後重新判斷攻擊傾向。打完回奧薩姆。', '回村後主線指向流沙。', 'm037 m039 p084'],
    ['流沙連戰與阿爾布拉克斯', '依主線從流沙入口下洞，打完連戰再到受侵蝕的村落。角龍憤怒可能連動，先補足心數。', '完成角龍戰並淨化羈絆礦石。', 'm041 m044 t05 p089'],
    ['讓泉水恢復並回訪', '用能破岩的隨行獸清掉阻路岩石，按村民要求交付及復興。離區再回村，查看競技場、村東噗吱豬與派遣。', '村落運作恢復，可向離線競技場 NPC 報名。', 't17 t49 p091 b-speed-bead b-tech-bead'],
  ]],
  ['飛行、火山與研究所', 'Geo-Fulkright / Dovan Volcano', [
    ['讓火龍歸隊並試飛', '回公會過劇情，將火龍固定帶在第六格。用飛行前往火山城鎮，也可順路回丘陵高台。', '可騎火龍起飛，前往吉歐弗庫萊特。', 'm080 t06 p003 p015'],
    ['礦山切軌與爆鎚龍 EX', '進礦坑依軌道及轉轍前進，收必需礦料。廢坑道帶破岩，接火山城鎮兩本配方書。遇爆炸岩先處理。', '取得礦料並打通研究所入口。', 'm058 p012 b-flaming-bead b-torrential-bead b-lavish b-assassin'],
    ['研究所內解鎖與救援', '沿中央大廳分區打開路徑，救出艾路並清掉改造魔物。火山相關攻擊及異常多，留下治療和解狀態回合。', '擊敗炎戈龍 EX，撤離研究所。', 'm056 m057 m059 p010 b-frigid-bead b-draconic-bead'],
    ['港口出航', '完成與修瓦爾的事件後回公會城港口，依主線搭船去島上。', '能進科普尼村。', 't07 p096'],
  ]],
  ['瑙巴卡島與科普尼村', 'Naubaka Island / Koapni / Aowa Valley', [
    ['進村、找村長與納比路', '先開村內計程貓站，拜訪村長後循指標去肉球海灘找納比路，接續島上事件。', '主線目標更新到奧瓦山谷。', 't07 p037 b-speed-jewel b-evasion-jewel'],
    ['奧瓦山谷狩丸鳥', '往山谷第一區找丸鳥，從背面開戰及早用高傷害技，避免牠逃走。拿 4 枚丸鳥羽毛後回科普尼向 Pansy 交付。可爬藤時順取大樹上的閃雷寶珠書。', '回村找山坡上的 Mallerie 村長，收到調查海灘的指示。', 'm060 m061 m062 m063 p055 b-flashing-jewel'],
    ['海灘奇猿狐與侵蝕黑狼鳥', '從山谷森林岔路向左進肉球海灘，打會封鎖攻擊類型的奇猿狐。回村依序找村長、Tiger、Pansy，再到海灘處理侵蝕黑狼鳥。牠能連動，優先集火尾部。', '海灘事件結束，可搭船返公會城。', 'm069 m071'],
    ['搭船回公會城', '回科普尼完成對話後搭船，到公會城找書士隊。梅拉露據點若未開放，留給之後兩處礦石的回訪。', '主線重新指向大陸書士隊。', 'm070'],
  ]],
  ['雷丹遺跡與故鄉深處', 'Ruins of Redan / Hakum', [
    ['密林深處的雷丹遺跡', '由書士隊取線索後回密林，走稀有棲地及雷丹遺跡一帶。帶攀藤，雷狼龍戰可備冰屬輸出。', '完成遺跡雷狼龍戰，村內出現下一段劇情。', 'm076 p063 p078 b-attack-jewel'],
    ['回哈庫木與山洞深處', '進山洞試練室，再沿開放的路進深處。順便收試練室水窪的豬及技巧寶珠書。', '到主線事件位置並進入與修瓦爾的交戰。', 'p071 p017 p032 p040 b-tech-jewel'],
    ['火龍羈絆與改造轟龍', '保留火龍以羈絆技推故事，準備下一場 EX 戰。改造轟龍有開場特殊技能及共鳴，必要時先補心。', '打完改造轟龍，返回公會城。', 'm080 m082'],
  ]],
  ['兩處礦石', 'Aowa Valley / Fog-Laden Trail', [
    ['島嶼分支・數字艾路', '返科普尼，照劇情提示走數字艾路的事件順序，由谷地往梅拉露據點。遭遇侵蝕海龍時優先處理蓄電相關部位。', '完成島上礦石主線並回報。', 'm085 p033 p059 b-power-jewel b-torrential-jewel'],
    ['森林分支・霧徑', '從雷丹方向到霧中小徑，追閃光提示前進。麒麟會換招，頭部可以成為優先目標。', '完成森林礦石主線並回報。', 'm099'],
    ['合流與回訪', '兩線都達成後回書士隊推進。科普尼若已出現後期委託，可接德布利友情線。', '書士隊指示前往雪原北部。', 't12 t13'],
  ]],
  ['塞利昂山與札拉姆遺跡', 'Mt. Celion / Ruins of Zalam', [
    ['雪原遺跡門', '書士隊對話後進寒冰雪原北段，走到札拉姆之門看完馬涅爾加事件。登塞利昂山，與莉莉亞對話並追修瓦爾。', '到山上階梯觸發首場白龍戰。', 'p061 b-flaming-jewel b-draconic-jewel'],
    ['白龍戰與遺跡追擊', '白龍可用三種攻擊，留意白色吐息並優先試破頭尾。戰後沿遺跡追擊黑龍化白龍，打沿途的獄狼龍等守路魔物。', '到遺跡最終區並觸發火龍劇情。', 'm100 m096 b-frigid-jewel b-res-jewel'],
    ['救回火龍並擊破最終 Boss', '完成侵蝕火龍戰後迎戰最終 Boss。留回心道具，切換頭、尾與本體；看到部位再生時重選目標。劇情進入騎乘後使用火龍的 Sky-High Dive 羈絆技收尾。', '打完最終戰、看完結局並建立通關存檔。', 'm101', '第一輪精確變招順序、屏障與頭尾行動的逐回合判定仍待核對。'],
    ['讀通關存檔回丘陵', '讀取通關存檔後回波爾德丘陵觸發訪問事件。', '在 PSN 實際確認閃耀的羈絆石。', 't08'],
  ]],
  ['通關後解鎖', 'High Rank / Postgame', [
    ['修復羈絆石並查看高階巢穴', '讀通關存檔後繼續完成羈絆石回訪劇情，跟到雷丹遺跡完成放置羈絆石的事件，再查高階巢穴和任務板特殊委託。先挑能穩定打的目標換裝。', '高階巢穴及相應任務入口可用。', 't36 m102'],
    ['確認終局入口並開始查漏', '到港口查幻影之塔，在雷丹遺跡附近查影之迷宮，並回復興村落查競技場。先利用塔的桶艾路補級。', '能在終局頁選擇下一個可執行項目。', 't18 t19 t20 t46'],
  ]],
];

export const stages = chapters.map(([zh, en, rows], index) => ({
  id: 'r' + String(index + 1).padStart(2, '0'),
  stage: index + 1, zh, en,
  sourceIds: index === 8 ? ['finale', 'ps5Finale', 'remasterFinale'] : index === 5 ? ['island', 'island24'] : index===9 ? ['trophy','ps4TrophyGuide'] : ['story', 'trophy'],
  steps: rows.map(([name, action, success, related, warning], order) => ({
    id: 'r' + String(index + 1).padStart(2, '0') + '-' + String(order + 1).padStart(2, '0'),
    zh: name, action, success, links: related.split(' '), warning,
  })),
}));

export const behaviors = {
  m007: '觀察連續速度出手後的力量變招。',
  m009: '常用技巧，連用後可能改用速度。',
  m010: '可用速度或技巧。先看開場後是否切換。',
  m015: '速度後有力量變招。別讓隊伍只剩一種攻擊選擇。',
  m017: '主要技巧，也會出速度。留意吐息後的攻擊。',
  m018: '力量與技巧都能出現。遇全體放電要為麻痺留回復手段。',
  m019: '雷光陷阱後有力量普通攻擊或帶技巧的雷牙，不能套用白種的回合序列。',
  m020: '優先用大桶爆彈的固定傷害，並在牠逃走前處理。',
  m030: '常用力量。觀察水壓吐息後是否接技巧。',
  m034: '技巧為主，可能轉速度。補血或叫來援軍時注意戰鬥線。',
  m037: '遇蟹爪反擊姿勢可先補給或增益，再擇機輸出。',
  m039: '野生個體通常出速度，先從技巧反制，再依對手已用的招式調整。',
  m041: '一般角龍常用力量，血量降低後也可能使用技巧。',
  m042: '黑角龍有不同的憤怒行動，別照搬一般角龍的劇情打法。',
  m043: '可能在力量之外使用速度突進與技巧。先追蹤已出招式。',
  m053: '力量為主，留意技巧變招。看到岩石機制先確認是否需要轉火。',
  m058: '研究所改造版的爆炸岩會增加壓力。出現可打的岩石時優先清理。',
  m059: '開幕有強襲型吐息，會用三類攻擊並隨共鳴切換。準備火耐性及治療。',
  m076: '力量連用後可能改技巧，可用冰屬輸出補傷。',
  m078: '以速度為主，會變力量。磨爪後須留意甩尾。',
  m082: '開幕可見力量、甩石與技巧。速度共鳴後重看實際出招，避免從一般轟龍推導固定循環。',
  m085: '主線侵蝕版有蓄電與多種共鳴。優先辨識電鱗，破壞部位後重新判斷。',
  m087: '力量之外會用技巧，劇情侵蝕版強化後有數種分支。',
  m093: '較高血量常見速度，血量降低後會混用力量。',
  m095: '初代重製資料記載奇數回合技巧、偶數回合速度。其他變體或特殊技能另判。',
  m096: '有三類攻擊，觀察循環是否開始；遺跡故事侵蝕版另外處理。',
  m097: '留意黏菌蓄力與部位。故事侵蝕版頭、尾被破後可影響相應行動。',
  m098: '先觀察當前氣焰。蓄力後的招式類型可能隨氣焰而變。',
  m099: '速度為主要參考，之後可能改技巧，低血或憤怒也可能用力量。破頭可作減壓選擇。',
  m100: '三類指令皆可能出現。留意白色吐息，頭和尾是優先部位。',
  m101: '屏障、多動、部位再生會改變優先目標。進入劇情騎乘後，選火龍羈絆技收尾。',
  m106: '同時注意速度及技巧。旋風技能出現後，勿沿用原先的出招權重。',
  m108: '迷宮版的 PS4 實錄在約 9:00 有一次範圍爆發，之後立刻補血。配招、血量閾值和特殊委託版是否相同仍待核對。',
  m111: 'PS4 攻略記載憤怒時一回合可出手三次，常見速度。先保命，按當回合的戰鬥線用技巧或適用陷阱，別把三次視作固定循環。',
};

export const variants = [
  {id:'v-barroth-trese',monster:'m039',zh:'庫巴故事戰',trigger:'泥滾後',rule:'力量候選 · 以速度反制',advice:'通過泥滾再推測變招，別把故事戰當成野生固定循環。',source:'story'},
  {id:'v-diablos-blight',monster:'m041',zh:'侵蝕角龍',trigger:'憤怒或行動次數增加',rule:'先補心並觀察下一個實際指令',advice:'可能連動。潛地時再依實際戰況判斷音爆彈是否適用。',source:'story'},
  {id:'v-garuga-paupau',monster:'m071',zh:'海灘侵蝕黑狼鳥',trigger:'尾部完整時',rule:'先處理雙動',advice:'按島上流程，集中尾部能解除額外行動。',source:'island'},
  {id:'v-tigrex-ex-seal',monster:'m082',zh:'改造轟龍・速度封鎖時',trigger:'己方影蜘蛛以 Speedseal 封鎖普通速度攻擊',rule:'封速後仍能使用 Stone Toss 投石',advice:'重製版約 3:11–3:19 可見封速後緊接著出現投石。封速可限制普通速度攻擊，準備另應對技能傷害。',source:'ps4TigrexEX'},
  {id:'v-lagiacrus-blight',monster:'m085',zh:'島上侵蝕海龍',trigger:'電鱗開始蓄電',rule:'優先處理電鱗',advice:'共鳴與破部位會改變招式，避免連按同一反制。',source:'battles'},
  {id:'v-brachydios-blight',monster:'m097',zh:'遺跡侵蝕碎龍',trigger:'黏菌充能與部位破壞',rule:'先處理頭或尾，再依行動選招',advice:'來源記載頭破後減少力量行動，尾破後影響技巧行動。',source:'battles'},
  {id:'v-molten-enraged',monster:'m111',zh:'特殊委託・憤怒熔岩轟龍',trigger:'憤怒後',rule:'攻略記載至多三動，速度為候選',advice:'帶好陷阱與回心道具。實際出手順序、陷阱能扣掉幾次行動均應按該回合核對。',source:'ps4TrophyGuide'},
];

export const observedSmallMonsters = {
  m003:{attack:'Technical'},m013:{attack:'Technical',weak:'Fire'},m014:{attack:'Technical',weak:'Fire'},
  m027:{attack:'Technical',weak:'Fire'},m047:{attack:'Technical',weak:'Water'},m064:{attack:'Power',weak:'Fire'},
  m088:{attack:'Speed',weak:'Fire'},
};
