export const abilities = {
  Jump:'跳躍', Fly:'飛行', 'Ivy Climb':'爬藤', Swim:'游泳', 'Rock Breaker':'破岩',
  'Mega Breaker':'強力破岩', 'Ground Dive':'潛地', 'Lava Dive':'熔岩移動',
  Stealth:'潛行', Roar:'咆哮', 'Monster Call':'引怪',
  'Plant Search':'植物搜尋', 'Ore Search':'礦石搜尋', 'Bug Search':'昆蟲搜尋',
  'Nest Search':'巢穴搜尋', 'Monster Search':'魔物搜尋', 'Mushroom Search':'菇類搜尋',
  'Honey Search':'蜂蜜搜尋', 'Bone Search':'骨塚搜尋', 'Egg Search':'蛋搜尋', Dash:'衝刺',
  'Ore & Bone Search':'礦石及骨塚搜尋', 'Fish Search':'魚群搜尋',
};

export const elements = {Fire:'火', Water:'水', Thunder:'雷', Ice:'冰', Dragon:'龍', None:'無屬性'};
export const attacks = {Power:'力量', Speed:'速度', Technical:'技巧'};
export const counterTo = {Power:'Speed', Speed:'Technical', Technical:'Power'};

// Book IDs are shared by the collection list, story and the quests that award them.
const bookRows = [
  ['beginner','入門調合組',"Beginner's Set",81,1,'哈庫木村','隨初期故事取得','Potion|Raw Meat Sushi'],
  ['memo','騎士筆記',"Rider's Memo",96,2,'寒冰雪原','隨雪原主線取得','Paintball|Smoke Bomb'],
  ['mega','回復藥・大','Mega Potions',111,4,'奧薩姆','旅行商人｜Fruits of the Desert','Mega Potion','交熱帶莓果 1 個。'],
  ['group1','團體治療入門','Group Healing 101',126,3,'獵人公會','穆菲｜Rubicund Rapscallion','Lifesoot','接受公會的青熊獸討伐委託，勝利後回穆菲。'],
  ['group2','團體治療中級','Group Healing Int',141,6,'科普尼村','膽小艾路｜Violet Venom','Lifepowder','往肉球海灘討伐任務目標 Demon Blossom。'],
  ['group3','團體治療進階','Group Healing: Adv',156,10,'王立書士隊廳','西蒙娜隊長｜Infernal Emperor (+)','Dust of Life','找炎王龍高階委託。未出現時查書士隊其他任務與通關後權限。'],
  ['essence','生命精華','Essence Vitale',171,2,'寒冰秘湯','泡湯獵人｜A Cooling Crystal','Vital Essence','按任務要求交付冰結晶。'],
  ['cool','消暑與健康','Cool and Healthy',186,4,'阿爾布拉克斯','家居艾路｜Purrplexing Puzzles','Cool Mist','與艾路完成問答，向同一位 NPC 領取。'],
  ['warm','禦寒與健康','Warm and Healthy',201,3,'基爾德卡蘭','和善老爺爺｜Secret to Well-being','Hot Mist','在自宅一帶找老爺爺，依任務所列材料交付。'],
  ['heal1','治療手冊一',"Healer's Comp V.1",216,3,'獵人公會','梅爾｜Dance to My Tuna','Antidote|Anti-para Potion|Zest Pill','按委託釣魚或從已有素材交付指定魚。'],
  ['heal2','治療手冊二',"Healer's Comp V.2",231,4,'阿爾布拉克斯','粗心的獵人｜Mighty Machalite','Energy Drink|Eye Drops','沿沙漠及岩窟採礦，回村交付燕雀石。'],
  ['heal3','治療手冊三',"Healer's Comp V.3",246,5,'吉歐弗庫萊特','心軟的獵人｜Dragon Felling','Burn Ointment|Blast-Be-Gone','採用任務板名稱 Dragon Felling，部分攻略寫作 Dragon Feeling。朝火山委託目標前進並回報。'],
  ['heal4','治療手冊四',"Healer's Comp V.4",261,7,'哈庫木村','村長奧姆納｜Blue Sky King','Nulberry Elixir','回故鄉接蒼火龍相關委託；查村長任務是否已開。'],
  ['spring','獵人生活・春',"Hunter's Life: Spr",276,4,'阿爾布拉克斯','新手獵人｜A Crumpled Horn','Demondrug|Armorskin|Fleetfoot Potion','接沙漠角龍委託，打指定目標後回村找委託人。'],
  ['summer','獵人生活・夏',"Hunter's Life: Smr",291,8,'科普尼村','火爆艾路｜Raging Charge','Super Whetstone|Immunizer','向同一位艾路回報其討伐委託。'],
  ['fall','獵人生活・秋',"Hunter's Life: Fall",306,7,'獵人公會','熟練獵人｜The Emerald Ape','Max Potion','到密林打委託指定的綠毛獸王。'],
  ['winter','獵人生活・冬',"Hunter's Life: Wint",321,10,'哈庫木村','丹｜Fresh Trials 3 (+)','Ancient Potion','完成丹的前置歷練，查通關後的高階第三項。'],
  ['trapper','陷阱師手記',"Trpper's Teachings",336,9,'王立書士隊廳','西蒙娜｜Simone’s Past','Pitfall Trap|Shock Trap|Tranq Trap','晚期或通關後找西蒙娜，往波爾德丘陵任務巢穴挑戰紅岩龍。'],
  ['boom','爆炸物手冊','Boom Boom Book',351,4,'奧薩姆','旅行商人｜Toxic Toadstool','Flash Bomb|Sonic Bomb|Big Barrel Bomb','採毒菇後交給奧薩姆旅行商人。'],
  ['assassin','暗器季刊',"Assassin's Qtly",366,5,'吉歐弗庫萊特','心軟的獵人｜Uroktor Hunting','Poison Knife|Paralysis Knife|Sleep Knife','火山討伐熔岩獸後回城找心軟的獵人。'],
  ['delicious','美味食譜','Delicious Recipes',381,1,'哈庫木村','愛操心的騎士｜Over? Easy!','Dragon Noodles|Extra-fresh Sushi','從同一位騎士接蛋任務，核對 Enigma of the Egg 是否已交。'],
  ['scrummy','爽口食譜','Scrummy Recipes',396,2,'寒冰秘湯','痠痛獵人｜Vicious Vultures','Shroom and Larva|Tonguemato Salad','依任務討伐指定魔物，返回秘湯回報。'],
  ['piquant','辛香食譜','Piquant Recipes',411,3,'基爾德卡蘭','敏銳男孩｜A Royal Pain','Rock Salt Tuna|Spicy Meatballs','到平原討伐指名水獸。未出現時先查同一人的 Ludroth Habitat。'],
  ['lavish','豪華食譜','Lavish Recipes',426,5,'吉歐弗庫萊特','靦腆的獵人｜Out of Your Shell','Stone-roasted Fish|Frozen Mushroom','交盾蟲殼 30 個。各地不同色盾蟲可一併查漏。'],
  ['royal','王家食譜','Royal Recipes',441,7,'利維特住處','波波拉｜Between Jobs','Queenly Paella|Kingly Steak','在利維特住處接委託並回報。'],
  ['flaming-bead','火焰珠子書','Flaming Bead Lore',456,5,'多凡火山礦道','礦道支線。查可破的大岩後再往深處開紅箱。','Fire Res Bead|Flaming Bead','',['Mega Breaker']],
  ['flaming-jewel','火焰寶珠書','Flaming Jewel Lore',477,9,'塞利昂山','沿影片標記的山路支線搜紅箱。','Fire Res Jewel|Flaming Jewel'],
  ['draconic-jewel','龍屬寶珠書','Draconic Jwl Lore',477,9,'塞利昂山','沿影片同一段山路，順查另一只紅箱。','D Res Jewel|Draconic Jewel'],
  ['torrential-bead','流水珠子書','Torrential Bead Lore',560,5,'多凡礦山轉轍場','從轉轍場走支路查紅箱。','W Res Bead|Torrential Bead'],
  ['frigid-bead','冰結珠子書','Frigid Bead Lore',578,5,'馬涅爾加研究所','從中央廳分區搜紅箱。','Ice Res Bead|Frigid Bead'],
  ['frigid-jewel','冰結寶珠書','Frigid Jewel Lore',647,9,'札拉姆遺跡','從雪地入口進遺跡，找入口區東側石牆凹室，靠 #065 噗吱豬的小門內開紅箱。影片 11:23 可見地圖及書名。','Ice Res Jewel|Frigid Jewel'],
  ['flashing-bead','閃雷珠子書','Flashing Bd Lore',685,5,'多凡火山','在火山區找紅箱，照影片對比地圖位置。','T Res Bead|Flashing Bead'],
  ['flashing-jewel','閃雷寶珠書','Flashing Jwl Lore',747,6,'奧瓦山谷','從科普尼村出來後找右側大樹，繞樹根沿藤蔓攀高，開頂部紅箱。影片 13:09 可見奧瓦山谷及取得提示。','T Res Jewel|Flashing Jewel','',['Ivy Climb']],
  ['draconic-bead','龍屬珠子書','Draconic Bd Lore',792,5,'馬涅爾加研究所','跟影片確認所屬實驗室的分室及紅箱。','D Res Bead|Draconic Bead'],
  ['res-bead','全屬耐性珠子書','Res-Elem Bd Lore',825,1,'波爾德丘陵','丘陵紅箱，遊玩初期列入順路清單。','All-Res Bead|All-Elem Bead'],
  ['res-jewel','全屬耐性寶珠書','Res-Elem Jwl Lore',855,9,'札拉姆遺跡','比對影片所示遺跡區域紅箱，與冰結書分開。','All-Res Jewel|All-Elem Jewel'],
  ['power-bead','力量珠子書','Power Bead Lore',942,2,'寒冰雪原','沿雪原探索紅箱。','Power Bead|Pwr Res Bead'],
  ['power-jewel','力量寶珠書','Power Jewel Lore',972,8,'梅拉露據點','由奧瓦山谷進梅拉露據點，和流水書同一段影片查兩箱。','Power Jewel|Pwr Res Jewel'],
  ['torrential-jewel','流水寶珠書','Torrential Jewel Lore',972,8,'梅拉露據點','往最後一區走，帶能打開大岩石的隨行獸。','W Res Jewel|Torrent Jewel','',['Mega Breaker']],
  ['speed-bead','速度珠子書','Speed Bead Lore',1122,4,'庫巴沙漠','庫巴沙漠紅箱。','Speed Bead|Spd Res Bead'],
  ['speed-jewel','速度寶珠書','Speed Jewel Lore',1146,6,'肉球海灘','肉球海灘紅箱，對照影片地圖。','Speed Jewel|Spd Res Jewel'],
  ['tech-bead','技巧珠子書','Tech Bead Lore',1184,4,'庫巴沙漠','沙漠紅箱，與速度書分開查。','Tech Bead|Tech Res Bead'],
  ['tech-jewel','技巧寶珠書','Tech Jewel Lore',1215,7,'波爾德山洞窟','劇情回故鄉開放深處後，對照影片查洞內紅箱。','Tech Jewel|Tech Res Jewel'],
  ['evasion-bead','迴避珠子書','Evasion Bead Lore',1310,3,'蒙索尼平原','平原紅箱。','Evasion Bead|Critical Bead'],
  ['evasion-jewel','迴避寶珠書','Evasion Jewel Lore',1337,6,'肉球海灘','肉球海灘紅箱，與速度寶珠書分開查。','Evasion Jewel|Critical Jewel'],
  ['attack-bead','攻擊珠子書','Attack Bead Lore',1357,2,'寒冬洞窟','隧道分岔先開紅箱。','Attack Bead|Defense Bead|Health Bead'],
  ['attack-jewel','攻擊寶珠書','Attack Jewel Lore',1394,7,'雷丹遺跡','探索密林深處遺跡時找紅箱。','Attack Jewel|Defense Jewel|Health Jewel'],
];

export const books = bookRows.map(([key,zh,en,seconds,stage,region,directions,formula,objective,gate=[]]) => {
  const [npc, quest] = directions.split('｜');
  return {id:'b-'+key, zh, en, seconds, stage, region, directions, formula:formula.split('|'), quest, npc:quest?npc:null, objective, gate,
    kind:quest?'NPC 委託':stage<=2&&seconds<100?'故事':'紅箱',
  };
});

const friendshipRows = [
  ['debli',12,8,'德布利','科普尼村',"Debli's Ambition",'德布利的志向','村內獸欄附近接委託。帶爬藤到奧瓦山谷大樹根部，沿藤蔓上去找他，擊敗 The Fetid Stink（任務桃毛獸王），回科普尼完成對話。','m072',5,'晚期可先回科普尼探查。承接需要德布利在獸欄旁開出任務；首次開放的主線旗標待確認，通關後可補。'],
  ['avinia1',13,8,'亞尤利婭','科普尼村',"Avinia's Memento 1",'亞尤利婭的紀念物・一','拿紫水獸鱗 1 枚回科普尼村找亞尤利婭，肉球海灘可打紫水獸。','m070',5,'先完成德布利的志向並回訪科普尼，之後找亞尤利婭。', 'q-debli'],
  ['avinia2',13,8,'亞尤利婭','科普尼村',"Avinia's Memento 2",'亞尤利婭的紀念物・二','多凡火山打炎戈龍，密林稀有棲地打綠毛獸王。交甲殼與爪各 1，領 Eternal Strife 片手劍並確認 PSN。','m055 m073',5,'先向亞尤利婭回報第一件紀念物。','q-avinia1'],
  ['reverto',14,10,'李維特','利維特住處',"Reverto's Teacher",'李維特的老師','去庫巴沙漠任務巢穴打骸蜘蛛，跟神祕獵人到蒙索尼平原的任務巢穴打轟龍。等劇情退卻事件結束，再回李維特家。此段按流程打完即可，手動染色球是否有影響可另外核對。','m033 m043',4,'通關後從公會城東出口附近回李維特住處接任務。是否在正式解鎖高階前已可接仍待確認。'],
  ['simone',15,9,'斯蒙娜','王立書士隊廳',"Simone's Past",'斯蒙娜的往事','由公會主廳右側門進書士隊。往波爾德丘陵指定任務巢穴擊敗 The Unbreakable（紅岩龍），回斯蒙娜處交付。','m077',4,'晚期先回書士隊看任務。攻略亦確認可在通關後取得，首次出現的故事旗標待驗收。'],
];
const channelers = [
  ['apceros',21,3,'背甲龍','Apceros','蒙索尼平原'],
  ['red-khezu',19,3,'紅怪龍','Red Khezu','寒冰雪原或寒冬洞窟'],
  ['nerscylla',32,3,'影蜘蛛','Nerscylla','巴布達密林'],
  ['barroth',39,4,'土砂龍','Barroth','庫巴沙漠'],
  ['uragaan',53,5,'爆鎚龍','Uragaan','多凡火山'],
  ['garuga',71,6,'黑狼鳥','Yian Garuga','肉球海灘'],
  ['congalala',72,7,'桃毛獸王','Congalala','密林稀有棲地'],
  ['lagiacrus',85,8,'海龍','Lagiacrus','後期的肉球海灘珍稀巢穴'],
  ['kirin',99,10,'麒麟','Kirin','通關後珍稀巢穴，辨認星紋'],
];
const riddleRanks = [3,3,3,4,4,5,5,6,7];
export const friendship = friendshipRows.map(([key,t,stage,npc,region,en,zh,objective,links,rank,prerequisite,previous])=>({
  id:'q-'+key, trophy:'t'+t, stage,npc,region,en,zh,objective,rank,prerequisite,previous,links:links.split(' '),kind:'友情',
  book:key==='simone'?'b-trapper':null,
})).concat(channelers.map(([key,no,stage,zh,en,where],index)=>({
  id:'q-show-'+key,trophy:'t16',stage,npc:'傳承爺爺',region:'雪原山小屋',rank:riddleRanks[index],
  zh:'傳承爺爺第 '+(index+1)+' 問・'+zh,en:'Riddle Me This '+(index+1)+' · '+en,kind:'友情',links:['m'+String(no).padStart(3,'0')],
  previous:index?'q-show-'+channelers[index-1][0]:null,
  prerequisite:index===0?'先完成雪原山小屋的故事傳承。首題為三星，背甲龍可到平原後再找。':
    index===8?'完成第八問，並走完通關後高階解鎖流程再查第九問。':'先回報前一問，再依故事進度檢查本題是否出現。',
  evidence:index===8?'PS4 實錄約 1:17 在山小屋回報最後一問，隨後開啟主機清單就能看到友情盃。錄影中未另外離開山小屋再進入。':null,
  objective:'在'+where+'找蛋，孵化後編入目前隊伍，向雪原山小屋的傳承師展示。'+
    (index===8?'第九問用普通麒麟。回報後即可打開 PSN 確認。':''),
})));

export const counters = [
  ['quests','已回報支線',100], ['barrels','救出桶艾路',10], ['heads','連續正面對決勝利',5],
  ['doubles','雙人攻擊成功',1], ['kinship','羈絆技成功',10], ['wins','戰鬥勝場',500],
  ['rankS','S 評價場次',50], ['eggs','從巢穴帶回蛋',50], ['level','最高隨行獸等級',99],
  ['fragments','完成一顆蛋所需碎片形狀',9], ['gathers','採集次數',100],
  ['zenny','目前持有金額',1000000], ['catavan','搭乘計程貓',10], ['fishing','釣魚大成功',10],
];

export const endgame = [
  ['high-rank','高階巢穴與稀有度 7 裝備','通關回到丘陵後確認高階入口。挑一隻可穩定打的高階怪，例如風牙龍，收集素材後在鍛造選單確認成品為稀有度 7。武器或防具一件即可。','m094 t36'],
  ['barrels','桶艾路練級','從港口進幻影之塔。以 1–5 樓短循環打桶艾路，出發前準備大桶爆彈、練習護符和返程道具。可穩定走後段再刷 41–45 樓。10、20、30、40 樓可利用計程貓站。','m020 t20 t30'],
  ['labyrinth-approach','影之迷宮・進入與前段','依通關引導前往雷丹遺跡附近入口。帶好治療、返程和採集護符，進場後記錄本輪出現的生態區段。','t19'],
  ['labyrinth-route','影之迷宮・逐區推進','第一至四區各有隨機守關怪，第五區打終點古龍。每區沿通往守關巢穴的路走，搜黃礦與箱，打倒魔物往下走。地形組合與遭遇會刷新。','t19 t37'],
  ['labyrinth-boss','影之迷宮・終點','最後準備應對鋼龍或炎王龍。塔完成後另有黑龍的社群記錄。以實際進場與跳盃為準。','m106 m107 m108 t19'],
  ['cup-bronze','競技場・銅盃','復興阿爾布拉克斯後到上層大樹右邊找競技場 NPC，選離線銅級。用已登錄的三隻隨行獸，從八種預設道具袋擇一。官方手冊記載一般錦標賽採無限制規則，勝後領獎勵。','t43'],
  ['cup-silver','競技場・銀盃','銅盃全勝後選銀級。開場確認對手的常用類型，用替換補剋制，保留補心策略。','t44'],
  ['cup-gold','競技場・金盃','銀盃全勝後選金級。使用具三類選擇的成熟隊伍，把羈絆技留給高風險回合。','t45'],
  ['cup-platinum','競技場・白金盃','金盃全勝後挑戰白金。三心耗光前用輪替與續戰手段保住主輸出。各輪名單和規則例外待核。','t46'],
  ['special','特殊任務與缺怪','開放高階後看任務板特殊分類。即使野生圖鑑已顯示 108/108，還是逐一查 #110–112。#111 熔岩轟龍用 Earth-rending Roar 補打，另外驗證特殊委託是否還有前置。','m103 m106 m107 m108 m110 m111 m112 t42'],
  ['accessory','稀有度 8 飾品','用採集護符從高階巢穴與影之迷宮找黃礦、箱子。把飾品留到刷裝和查圖鑑後集中檢查。掉率及時間未核。','t37'],
  ['fragments','碎蛋與最後帳目','波爾德舊礦至岔路，配採集護符刷骨塚，收集不同形狀共九塊再拼蛋。最後逐一確認等級、勝場、評價、支線、金錢與實際獎盃。','t38 t30 t24 t25 t11 t48'],
].map(([id,zh,action,links])=>({id,zh,action,links:links.split(' ')}));

export const presets = [
  ['開局速力技',['m007','m008','m009','m001'],'跳躍與三類出招，草食龍留作採集或支援。'],
  ['雪原破岩',['m007','m015','m017','m018','m008'],'白兔獸處理碎岩。化鮫或奇怪龍補水／雷；紅怪龍保留作友情。'],
  ['平原與密林',['m007','m015','m030','m032','m034'],'水獸處理水路，彩鳥能支援。進洞前另外檢查攀藤。'],
  ['沙漠探索',['m007','m015','m039','m030','m034'],'土砂龍補潛地，遇沙漠 Boss 可按弱點換隊。'],
  ['火龍歸隊',['m015','m030','m039','m034','m032'],'第六格由劇情火龍佔用。用飛行回收高處，保留水路與破岩。'],
  ['海灘與山谷',['m015','m030','m039','m069','m034'],'加入奇猿狐可補爬藤，依需要換出支援或純輸出。'],
  ['遺跡攻防',['m076','m078','m030','m069','m034'],'雷狼龍補雷、迅龍潛行，續留具支援的隊員。'],
  ['雙線補隊',['m076','m078','m085','m069','m034'],'海龍線完成並拿到蛋後再考慮入隊。'],
  ['終章屬性覆蓋',['m076','m078','m085','m093','m034'],'冰牙龍補冰，按最終戰耐性換裝並保留一格補給。'],
  ['通關養成',['m093','m096','m086','m103','m106','m034'],'通關後依實際巢穴和任務可取得成員逐步替換，競技場先挑現有最成熟的三隻。'],
];
