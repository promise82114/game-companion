export const wildMonsterCount = 108;
export const expansionMonsterIds = ['m110','m111','m112'];
export const lateHuntIds = ['m065','m103','m104','m105','m106','m107','m108',...expansionMonsterIds];

export const ps4Sources = {
  ps4Wild: ['PS4 野生圖鑑 108/108 與末頁編號 · 10:20','https://www.youtube.com/watch?v=8To28ob9ZNk&t=620s'],
  ps4MoltenReport: ['PS4 玩家回報 · 108/108 後仍缺 #111','https://www.reddit.com/r/MonsterHunterStories/comments/1fklt5w/'],
  ps4TrophyGuide: ['Gamerbase · PS4 討伐與友情攻略','https://gamerbase.net/guias/monster-hunter-stories-817'],
  ps5Finale: ['PS5 相容版 · 最終戰頭、本體與尾','https://www.youtube.com/watch?v=nILfg-olJ9U'],
  remasterFinale: ['2024 英文介面 · 最終戰完整錄影','https://www.youtube.com/watch?v=eY6yWJmDrB4'],
  ps4TigrexEX: ['重製版改造轟龍 · 封速與投石 3:11–3:19','https://www.youtube.com/watch?v=2sJP7gvfKdM&t=191s'],
  ps4Channeler: ['PS4 · 第九問結算與獎盃清單','https://www.youtube.com/watch?v=yE4VQ4DNmm0&t=75s'],
  ps4Eggs: ['2024 日文 PlayStation 畫面 · 取蛋與孵化','https://www.youtube.com/watch?v=tijTN9Bbz5M'],
  specialQuests: ['初代特殊委託 · 目標與委託等級','https://mhs.mtwildwood.net/quests/'],
  generationGap: ['Generation Gap · 五星討伐火龍','https://mhs.mtwildwood.net/quests/generation-gap/'],
  specialRideRemaster: ['重製版玩家回報 · 特殊騎乘與舊版連線蛋','https://www.reddit.com/r/MonsterHunterStories/comments/1dgs9b9/'],
  specialRideLegacy: ['初代 3DS 特殊委託 · 飛行大怪鳥','https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/answers/497889-yian-kut-ku-with-fly-nani'],
};

export const wildCountNote =
  'PS4 野生魔物圖鑑可顯示 108/108，同一畫面仍未列 #111 熔岩轟龍，且已有 #110、#112。PS4 玩家另回報補打 #111 後找齊缺項。請用編號及 PSN 跳盃查漏，108 是已確認的圖鑑顯示值，跳盃實際要求的總數仍待驗收。';
export const wildCountSources = ['ps4Wild','ps4MoltenReport','ps4TrophyGuide'];

export const limitedEggs = {
  'monstie-glavenus': {
    unlock:'到達科普尼後可查五星特殊委託，通關後可再查高階巢穴。',
    quest:'Generation Gap', rank:5, target:'火龍 Rathalos',
    den:'蒙索尼平原、庫巴沙漠的高階巢穴。',
    proof:'1:32:37 顯示深藍底橙紅色鋸齒橫紋，1:32:51 孵出斬龍。畫面可確認稀有巢穴取得與孵化結果。',
    seconds:5550, source:'generationGap',
  },
  m104: {
    unlock:'正式開放高階後。',quest:'Beneath the Moon',rank:7,target:'金火龍 Gold Rathian',
    reward:'幻影之塔 19 樓的蛋獎勵。想換基因位置時可改刷特殊委託巢穴。',
    den:'優先採塔或特殊委託兩條有據路線。',
  },
  m105: {
    unlock:'正式開放高階後。',quest:'Fire in the Sky',rank:7,target:'銀火龍 Silver Rathalos',
    reward:'幻影之塔 29 樓的蛋獎勵。想換基因位置時可改刷特殊委託巢穴。',
    den:'優先採塔或特殊委託兩條有據路線。',
  },
  m106: {unlock:'正式開放高階後。',den:'寒冰雪原或塞利昂山高階巢穴。鋼龍討伐另可查 Storm’s Advent，蛋優先走野外巢穴。'},
  m107: {unlock:'正式開放高階後。',den:'多凡火山高階巢穴。炎王龍討伐另可查 Flame King’s Arrival，蛋優先走野外巢穴。'},
  m098: {unlock:'正式開放高階後。',den:'先查札拉姆遺跡的高階巢穴。金獅子的低階劇情遭遇與重製版高階蛋池各自核對。'},
  m110: {
    unlock:'正式開放高階後。',quest:'One-Horned Menace',rank:7,target:'白一角龍 White Monoblos',
    den:'蒙索尼平原、庫巴沙漠的高階巢穴。',
    proof:'57:30 顯示高階稀有巢穴，58:02 可見灰白底淡紫爪紋，58:19 孵出白一角龍。',
    seconds:3450,
  },
  m111: {
    unlock:'正式開放高階後。',quest:'Earth-rending Roar',rank:7,target:'熔岩轟龍 Molten Tigrex',
    den:'多凡火山高階巢穴。要補討伐時，到任務板接特殊委託。',
    proof:'1:05:57 的蛋盒顯示紅色與深紅爪紋，1:06:14 孵出熔岩轟龍。',
    seconds:3950,
  },
  m112: {
    unlock:'正式開放高階後。',quest:'Snowfield Phantom',rank:7,target:'冰麒麟 Oroshi Kirin',
    den:'寒冰雪原的高階巢穴。',
    proof:'1:44:18 的蛋盒顯示深藍底淺藍六角星紋，1:44:34 孵出冰麒麟。',
    seconds:6250,
  },
};

export const specialEggVariants = [
  {monster:'m009',quest:'Terror in Flight',rank:4,title:'可飛行的大怪鳥',ride:'飛行',status:'初代資料與重製版玩家回報'},
  {monster:'m032',quest:'Secret Spy Skills',rank:3,title:'可潛行的影蜘蛛',ride:'潛行',status:'初代資料與重製版玩家回報'},
];

export const finalBossPhases = [
  {
    title:'開場辨認頭、尾與本體',
    text:'PlayStation 版同時顯示三條目標血量。先用能打部位的技能，屏障在時優先打頭；若雙動壓力大，先削尾，再按當下血條重選目標。破頭與屏障、破尾與額外行動的精確對應仍需逐回合對帳。',
    source:'ps5Finale',
  },
  {
    title:'尾部破壞後',
    text:'約 8:53 只剩頭與本體血條。不要照已破的尾部繼續下指令；之後若尾部恢復，要重新選定集火部位。',
    source:'remasterFinale',seconds:533,
  },
  {
    title:'部位再生與劇情收尾',
    text:'約 15:27 同時可見首領的 Partial Regrowth（局部再生）與火龍的 Sky-High Dive。進入劇情提示後以火龍羈絆技收尾；較早的再生觸發與部位復原順序仍需驗收。',
    source:'remasterFinale',seconds:927,
  },
];
