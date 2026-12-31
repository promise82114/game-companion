# Monster Hunter Stories｜PS4 白金與遊玩夥伴規格

研究基準：2026-12-31；目標版本：2024 Remaster（PS4，於 PS5 相容遊玩）；繁體中文介面、完整劇透可開啟。交付對象：Codex。這是研究與實作規格，不是已完成網站。未核實內容不得顯示成完整攻略。

## 1. 定位與決策

- 白金 51 杯（1 白金、2 金、10 銀、38 銅），1 周目＋破關後回收；PS4 攻略估 60 小時、3/10、無永久錯過／難度／線上杯 [S1][S2]。個人規劃預留 60–90 小時，非實測；配方查漏、稀有護石、終局能力與收藏意願影響很大。
- 2024 版包含原版後續更新（如鋼龍、炎王龍、金獅子及擴充終局）；不要照搬國際 3DS 版、二代或三代數據。聯動蛋逐項確認平台，不把其他平台特典算在白金分母 [S3]。
- 白金路線優先，但主動提供隨行獸、蛋、基因、怪物行為與配隊工具。全孵化、全基因、全裝備、全部支線均不是白金必要條件；不要製造額外工作。
- 這次是 GitHub Pages 公開靜態站：不做後端、帳號、付費 API，不下載／嵌入第三方攻略圖、遊戲截圖、音樂或影片檔；原站外連優先。自己製作原創符號、蛋紋分類示意、抽象區域節點圖（非重製遊戲地圖），不得照抄現成網站 UI。資料文字用自行整理的事實與步驟，不鏡像第三方頁面；資料授權未確定則只連結來源。外部圖片只有確認允許 hotlink／授權且有實際價值才用，失效要有文字替代。
- 主要價值：從第一次進地區、遇怪、抓蛋、打 Boss 到回收缺項，讓玩家不切換十個攻略網站。戰鬥助手需能手機單手查詢。
- 不強制全清才進主線。移動手段開放前標「待回收」；可拿但非必要的選擇性收集提供開關。主線先推到終局再刷稀有裝備。
- 階段標題為本工具自訂章節，不是假稱遊戲章節編號。

## 2. 介面與使用流程

|頁面|能做什麼|驗收|
|---|---|---|
|首頁/繼續遊玩|顯示當前主線步驟、附近可拿與需回收、白金實際進度、終局解鎖條件|返回可定位第一個未完成步驟，不把閱讀位置當進度|
|主線 Roadmap|依故事進展逐段開放顯示，仍能自由瀏覽；每段有準備／行動／Boss／離開前檢查／可回收|勾選步驟收合，不影響同章未完成內容；取消復原全文|
|戰鬥速查|輸入中英名稱、編號、別名，立即顯示通常攻擊傾向、反制、怒／特殊狀態、弱點、部位、危險技能、道具、出現地|能從 Roadmap Boss 或圖鑑直達；資料不足顯示未知，不把傾向當固定循環|
|怪物討伐／隨行獸／蛋|分三種視圖，怪物擊敗、孵化與蛋入手是獨立紀錄；可用區域、屬性、騎乘能力、稀有度、可取得時點篩選|討伐勾選同步道路與缺項，孵化不會自動填討伐|
|培養／隊伍|六格故事隊伍含劇情鎖定槽、三格競技場自選；依當前章節給易取得替代；比較元素、傾向、騎乘技能、耐性、成長、特技、基因格|不推薦尚未能用的高稀有隨行獸；切隊提示探索能力缺口|
|收集|噗吱豬 100、調合書與珠子書、蛋碎片、選做圖鑑；按區域及可取得能力過濾|已取得立即移出未完成；圖表及清單同 ID|
|支線|100 任務門檻、配方與 NPC 友情任務優先；區域、解鎖、交付、獎勵、前置、回報位置|支線完成獨立於友情杯，需要回訪時保留提醒|
|終局|高階、影之迷宮、幻影之塔、騎士競技場、特殊任務、刷級與刷護石|塔逐樓層、迷宮逐區段、競技場逐杯；可直達缺怪出處|
|獎盃|51 杯 grouped list、實際跳盃手動確認、預估條件滿足、依原因查漏|不自動授予；已滿條件但尚無盃標為待確認|
|來源／設定|資料版本、資料缺口、連結、備份、匯出匯入|外鏈失效仍可文字閱讀；匯入有預覽、備份及確認|

手機主導覽建議：繼續、戰鬥、收藏、更多；桌面側欄依上表。各功能初進預設未完成（戰鬥查詢與養成圖鑑則預設全部可查），已完成精簡、搜尋留在當前頁；跨主功能重新套用預設。所有 ID 關聯深連結可落到已完成項。避免小字、小方框、卡片牆；一物一列，勾選區 44px 可點面積，長資料用折疊與固定表頭，手機優先全寬。色彩原創暖褐與青綠調，攻擊圖示同時有字，不能只靠紅藍綠。

## 3. 主線 Roadmap

共同規則：每到新區域先開傳送點、接可順手完成的討伐／採集支線（配方獎勵優先）、開紅箱、查可拿噗吱豬、遇未討伐的小怪先打一組、遇金色珍稀巢穴按需取蛋；不要在每張地圖刷到滿。每次離開區域檢查待回收項並記錄阻塞能力。對戰結果、獎盃實際跳盃分離。以下主線骨幹取自初代 3DS 流程 [S4] 並與 PS4 獎盃地點核對 [S1]；精確任務中文名、物品座標與完整步驟需補核重製版。

|ID／階段|順序與驗收|收集／養成／戰鬥提示|
|---|---|---|
|r01 Hakum／Pondry Hills 教學與一年後|完成初期教學、孵蛋、採集、主線事件，直到引導離開村莊往 Darj；在祈禱壺開放後理解加成|Velocidrome 跳躍、Yian Kut-Ku 技巧型候選、Arzuros 力量型候選（確切騎乘／取得時點查圖鑑）；Mt. Pondry Caves #001 Marshmallow、丘陵 #031 Arthur 可列待核精確進入路線；#002 跳躍／飛行，#003 飛行、#006 潛地／飛行、#015 爬藤／飛行，先記阻塞。丘陵紅箱 Res-Elem Bd Lore；支線 A Spoonful of Sugar、Mellow Mushroom 等可順手做。|
|r02 Darj Snowfields／Mountain Cabins|進雪原→完成山中傳承師教學→突破 Wintertide Tunnel→前往 Gildegaran|Traveler's Charm；挑一隻多餘隨行獸傳承並嘗試 Bingo（供體消失，先確認）；留 Lagombi 破岩；Khezu／Red Khezu 蛋、Popo、Zamtrios、雪原小怪變種；Power Bead Lore 雪原、Attack Bead Lore 隧道；隧道分岔先收寶箱；The Beguiler 的吼叫由頭部相關，注意倒地。傳承師後續要求開始記錄。|
|r03 Gildegaran／Monsonne Plains／Babda Rainforest|公會→Reverto 住處→Royal Ludroth→雨林 Nerscylla→Qurupeco＋被侵蝕 Rathian→回公會|Guild Emblem；解鎖武器、防具鍛造，四武器各做一把＋一防具可漸進；獲得 Qurupeco 支援／引怪，Royal Ludroth 水路候選，留 Nerscylla 供傳承師；雨林異常狀態先準備解毒等。平原 Evasion Bead Lore；雨林 Flashing Jwl Lore。別漏蟲類、小型怪物與不同色種。|
|r04 Oasum／Trese Desert／Albarax|Oasum 找 Reverto→西側盾蟹、東側洞穴土砂龍→回 Oasum→流沙處連戰→Albarax 被侵蝕角龍→淨化礦石→破岩恢復泉水→村落復興→回 Gildegaran|Autumnal Bookmark、Withered Tree Branch、Beautiful Tree Branch（完整復興後回訪確認）；Lagombi 破岩；盾蟹防禦反擊時治療／增益，土砂龍泥滾前後傾向不同，角龍憤怒雙動。領取 Oasum 商人 Fruits of the Desert 的 Mega Potions 配方；沙漠 Speed／Tech Bead Lore。開派遣後按地區推薦元素派隊（同元素可加分），記得領回結果。|
|r05 飛行／Geo-Fulkright／Dovan Volcano|回公會、Ratha 成為劇情第六槽並可飛行 → Geo-Fulkright → 礦坑切軌取材料 → Uragaan EX → Manelger’s Laboratory 分室解鎖、救艾路、擊敗 Agnaktor EX → Cheval 劇情戰 → 港口出發|Mineral Brooch；飛行開放後一次回收先前飛行限制的噗吱豬（其他特殊動作仍可能必要）；火山、礦道及轉轍場珠子書（Flaming Bead、Torrential Bead、Flashing Bd Lore）；研究所 Frigid Bead／Draconic Bd Lore；爆鎚龍 EX 爆炸石優先處理，高傷警告；雷火／異常耐性依 Boss 切換。Geo-Fulkright 的 Out of Your Shell 配方。|
|r06 Naubaka Island／Koapni／Aowa Valley|村長→Navirou 海灘→Aowa Valley 狩 Gargwa，依故事指示完成島上事件→推進回大陸|Cat's Powerstone；新區域小怪及水生種優先打一遍；Paupau Beachfront Speed Jewel／Evasion Jewel Lore，Melynx Den Power／Torrential Jewel Lore 待相應通路可用；保留攀藤能力，供 Debli 任務。|
|r07 Ruins of Redan／Hakum 回訪|Hall of Scriveners → Babda Rainforest 深處 → 遺跡與 Zinogre → Hakum → Pondry 深處 → Cheval 戰以 Ratha 羈絆技推進 → Tigrex EX → 回 Gildegaran|遺跡 Attack Jewel Lore；注意侵蝕怪物強化，轟龍 EX 可先破頭尾；回收前期洞穴 #071 Miriam、Tech Jewel Lore。隊伍更新 Nargacuga（潛行避怪）、雷狼龍等，實際取得／稀有度依解鎖核對。|
|r08 兩處礦石／島嶼與森林|兩線可任選：Koapni 解 Numbers 敘事順序→Aowa/Melynx → Blighted Lagiacrus；或 Redan → Fog-Laden Trail 跟閃光路線→Kirin → 回報；兩者完成|海龍電鱗蓄電時打鱗；麒麟多動，破頭處理額外動作；稀有度提升後考慮新蛋。回訪島上與公會等 NPC 查友情線，未觸發者保留終局待辦。|
|r09 終章 Darj／Mt. Celion 等終局區|Hall of Scriveners → Darj 北側壁畫→順主線至最終區與最終 Boss → 通關；讀取通關存檔後回 Pondry Hills|Shining Kinship Stone；最終 Boss 有屏障與額外攻擊，先處理控制屏障的頭部、影響雙動的尾部（適用階段待核）；Mt. Celion Flaming Jewel／Draconic Jwl Lore；Ruins of Zalam Res-Elem Jwl Lore；先調整屬性、備回心／治療道具。|
|r10 通關後啟動|修復羈絆石的回訪劇情、確認高階巢穴／幻影塔／影之迷宮／特殊任務及最高稀有度權限|只要能穩定打高階怪就先刷級；依下章「終局順序」同步查漏，最後檢查 51 杯。|

章內正式資料粒度：每行再拆 2–10 個獨立步驟；記錄 locationId、trigger、prerequisites、action、success、warningBefore、recovery、sourceIds、relatedIds、estimatedMin（未知則 null）。上述為已研究主線骨架，並非逐格全任務完成資料；Codex 先核實每個子段，尤其 r06、r09，不能將此骨架當完整逐步攻略。

### 收集示例（非完整表）
以原創方向敘述取代圖片。噗吱豬資料 [S5]：#001 Marshmallow 於 Mt. Pondry Caves 起始分岔附近，#002 Pumpkin 丘陵南側石拱需跳／飛；#003 Jackal 丘陵南高台需飛，#006 Marmalade 中部岩階需潛地／飛；#015 Soda 西側礦場與傳送點附近高台需爬藤／飛；#031 Arthur 丘陵北端瀑布下；#045 Edmund 西北島需跳／飛；#067 Cobra Proving Grounds 北側島需游泳；#071 Miriam Room of Trials 西北角小水池。實機繁中名稱待核，來源名和編號優先。100 全取得可領 Great Poogie 蛋；不等同討伐。完整 100 清單需按來源逐筆獨立摘要及交叉查證，含必要能力、取得時點與回收路線，切勿只列 100 個空 ID。

### 支線策略
優先接 NPC 配方任務（例如 Oasum Fruits of the Desert、Geo-Fulkright Out of Your Shell）；其次友情線、村落復興、與主線共用怪／材料的任務。每到城鎮交付已完成任務，保留任務名稱、NPC、前置、獎勵、回報位置。100 任務不代表 100 張指定支線，是否重複委託計數按實機驗證；預設以不同任務追蹤。資料站列 339 項含多分類 [S10]，不先宣稱 PS4 全量一致。友情線：Debli 在 Koapni 後期、Aowa 爬藤並討伐特殊桃毛獸後回訪；Avinia（Koapni）、Reverto（住處）、Simone（Scriveners）、Channeler（Darj Cabins）需完成其各自任務後回訪；傳承師要求 Apceros、Red Khezu、Nerscylla、Barroth，後續完整順序再補查 [S1]，不要誤吃作基因。完整五線逐任務核實為發布門檻。

### 調合配方優先清單
配方獎勵與紅箱來源必須分開。已確認範例 Beginner’s Set、Rider’s Memo 隨主線；Mega Potions（Fruits of the Desert、Oasum 商人）、Lavish Recipes（Out of Your Shell、Geo-Fulkright Bashful Hunter）；珠子／寶珠書見 Roadmap [S1]。Frigid Jewel Lore 在現有 PS4 攻略仍缺位置；不能以 Frigid Jewel 成品或 Tower of Recollection 23F 成品獎勵冒充書。使用 Key Items 中的書目對照、PS4 調合選單交叉比對 [S9]，補完整書→配方對應、任務與箱子來源。另有 2024 全配方定位影片 [S16] 的 10:47 明確標示 Frigid Jewel Lore；Codex 應查看該段實際畫面確認位置後補入，不以影片標題當定位證據。這是堵住白金攻略完整性的重大缺口，必須列為「待核」而非假裝完成。

## 4. 終局優先順序與省時打法

建議先練級和裝備 → 影之迷宮 → 競技場各杯 → 幻影塔衝頂 → 缺怪／配方／護石等回收；按實際難度交錯（塔低樓層先練級）。非唯一解。

|ID|做法|完成判斷／效率|
|---|---|---|
|e01|從 Koapni 等港口進 Tower of Illusion，準備 Training Charm／Training Charm+、大桶爆彈及返程道具，反覆 1–5F 擊敗桶艾路；10 倍數樓層存檔點。|每輪 5F 目標一隻；15／25F 一隻、35F 兩隻、45F 三隻 [S1][S11]。高階單隻約 50k 基礎 EXP 為社群數值，依版本實測；先完成救 10 隻，不必先刷到 99。若後段隊伍穩定改刷 41–45F。|
|e02|高階巢穴取實戰能用的隊員，打一隻可鍛造稀有度 7 的怪（如 Sand Barioth 高階素材），強化武防；補回心、復活、屬性抗性道具|實際獲得 7 星武防；視耐久與傷害調整，不要求全裝備滿。|
|e03|Redan 遺跡傳送點附近進 Shadow Labyrinth，逐生態區走到末端巢穴、打守關怪，沿路收黃礦與箱；最後擊敗 Teostra 或 Kushala Daora（塔通關後可能 Fatalis）|Secret Scroll of Adventurers；每次刷新怪物／蛋／護石，記錄這次實際遇怪；不因「到過」勾討伐。|
|e04|Arena 在 Albarax 完整復興後，找離線 NPC 參賽；編 3 隻最成熟隨行獸，Bronze→Silver→Gold→Platinum|各杯全勝，各自實際跳盃。敵我三心，掉心後可重整戰術。不是玩家對玩家，不需要 PS Plus。|
|e05|幻影之塔 50 層，按 10 層檢查裝備、道具與缺怪；第 19 層金火龍、第 29 層銀火龍，第 50 層雙龍；打前查弱點及狀態|最高樓層獲勝。攻略建議終點隊伍 90+，並非硬門檻；迷宮建議約 70，視配置而異。避免只刷級不練生存。|
|e06|怪物圖鑑查漏，含小型怪、色種、EX、追加古龍與特殊任務；查 #106–112，#109 Great Poogie 無討伐，不得直接以 112 作擊殺分母|Monster Encyclopedia 跳盃。112 是最大編號線索，實際 PS4 應擊殺分母待逐項核；圖鑑灰底表示未擊敗的社群觀察需核實。Fatalis 戰需安排在適當終局解鎖後。PS4 攻略另列：#065 綠色 Konchu 在 Babda 巨型蜘蛛網；#106 鋼龍 Storm’s Advent、#107 炎王龍 Flame King’s Arrival、#108 黑龍 The End is Nigh、#110 白一角龍 One-Horned Menace、#111 熔岩轟龍 Earth-rending Roar、#112 冰麒麟 Snowfield Phantom，均查任務板特殊任務的解鎖條件。攻略同時說 108 隻卻列到 112，資料分母有明顯矛盾，需按 PS4 實際擊殺格逐筆核對。|
|e07|稀有度 8 飾品：Gathering Charm，反覆高階巢穴或迷宮黃礦與寶箱；高等級 Roar 可減少雜戰，無效就改避開|獲得 R8 飾品即可。機率未核，不承諾時間；先隨迷宮／收集順路，再專刷。|
|e08|99 級一隻即可。做完塔／迷宮／缺怪再補最後等級，500 勝、50 次 S、100 支線、100 採集等等最後對帳|獎盃紀錄驗收。1,000,000z 留到裝備完成後，可賣多餘素材；先存檔，確認跳盃再視需要恢復存檔（不要覆蓋唯一進度）。|

其他省時法：社群提出 White Monoblos 的 Vital Stabs 即死打法配合特殊任務 The End is Nigh；先透過 One-Horned Menace 取蛋、學會技能，確認敵人是否吃即死、失敗機率與 PS4 實機版本，存檔後試，不作必勝或唯一練級法 [S12]。高階鋼龍快速任務、銀火龍特殊任務 Training Charm+ 來源均需核實才寫成可執行刷法；先使用已交叉支持的塔桶艾路。
碎蛋：採集稀有骨堆（Pondry Hills 舊礦入口至 Crossroads 路線，Gathering Charm）可離線取得碎片 [S13]；拼成九塊不同形狀，不必線上競技。若夥伴阻路可使用潛行、飛行或 Roar（不保證全部敵人有效）。

## 5. 戰鬥速查與培養

### 初代戰鬥規則（S6 官方手冊）
- 力量勝技巧、技巧勝速度、速度勝力量；戰鬥線表示目標。依實際同時互打才觸發正面對決。敵人可能變招，不能看傾向無限按一鍵。
- 初代 Double Attack：玩家與隨行獸都用同種普通攻擊，攻擊同一敵人並克制；技能不是普通攻擊雙人條件。成功後羈絆槽大量增加。
- 騎乘、羈絆技能作為危險回合應對；實際補血、取消特定技能、先後手與雙動的例外逐 Boss 驗證。隊伍共享心數，準備 Vital Essence 等道具（確切取得／調合先核）。
- 部位破壞可影響某些敵人技能，例如麒麟頭、最終 Boss 頭尾；並不是把二代斬打刺三武器弱點套過來。初代四種武器：大劍、片手劍、鐵鎚、狩獵笛。前期主武器與護甲有實質改善才升，終局針對屬性耐性換裝。
- 每怪不要只填「紅藍綠」：列 normal tendency、phase、phaseTrigger、turnRule（固定回合或機率傾向）、skill、target/part、counter、element、resistance、item、evidenceConfidence。沒證據的 phase 只顯示未知、可自行記觀察。通常傾向不是逐回合指令。
- 戰鬥速查示例：#039 Barroth 通常速度→選技巧；弱火；故事版泥滾後轉力量→改速度（來源 [S4][S7]，一般版與劇情變體分開以 battleVariantId）。#041 Diablos 通常力量→速度；弱冰；#042 黑角龍、侵蝕版另存，不能共用怒後規律。

### 隨行獸組隊：用「戰鬥＋移動覆蓋」，而非盲抓最高星
下列為策劃建議，具體傾向、元素值、稀有度、技能學習等級及最早取得時點需用 [S7][S8][S9] 補表。實際造隊優先可用性。Ratha 劇情中佔第六格，別預先擠滿六名自選。

|階段|建議候選|理由／替代|
|---|---|---|
|Hakum 初期|Velocidrome、Arzuros、Yian Kut-Ku|先覆蓋速／力／技；保留 Aptonoth 等有用探索／支援夥伴，不必為基因刷蛋|
|Darj 到公會|Lagombi、Zamtrios 或 Khezu、原本好用成員|破岩、補技巧與元素；留 Red Khezu 友情任務需求|
|平原／雨林|Qurupeco、Royal Ludroth、Nerscylla、Rathian（稀有度允許）|Qurupeco 群補及防禦歌，還可 Monster Call；水路、攀藤等能力先查。帶 Nerscylla／Apceros 給傳承師；不必把功能獸刷至極限。|
|沙漠／火山至通關|Ratha、Diablos（力／潛地）、Nargacuga（潛行）、Zinogre、Barioth、保留一隻水／技巧支援|按故事鎖定或蛋取得時點替換，飛行後回收收集品，冰／雷／水傷可替換；若捕不到先用現有隊。|
|終局白金|Stygian Zinogre 龍屬性候選、Ivory Lagiacrus 雷／水技能候選、Kushala Daora 冰候選、Seregios、Glavenus 或 Ratha 火候選、依缺類型選支援／速攻|社群推薦而非官方排名 [S11]；Glavenus 的 PS4 可得途徑及是否基於特殊任務蛋要核實，不當必要途徑。塔通關不要求古龍全套。|
|競技場三人|先各自覆蓋主要傾向、不同元素與治療／控場，挑己方最熟悉 3 隻|不是故事六人全上，依對手變更。|

隊伍檢查器：至少具備能打三種剋制的選擇（不是強制每種類一隻；可從基因技能補足）、不同屬性輸出、耐久／補給、障礙能力覆蓋；在章節允許時可選「戰鬥優先」與「探索優先」兩個手動編成。探索能力項需包含跳躍、破岩、飛行、游泳、潛地、爬藤、潛行、吼叫、引怪及採集搜尋等真實能力；繁中暫譯需校對。不能聲稱全功能同時裝 6 隻就能涵蓋全部。

### 蛋／基因
- 金巢穴、有特定目標則戰鬥使怪物撤退 → 追到回巢巢穴取蛋。用 Paintball 後在有效回合內擊敗能提高撤退機會；特定部位、異常或武器條件依怪物查。非保證退卻，古龍、特殊怪等例外單獨記錄。蛋重影響強度的傾向、氣味影響稀有基因機率 [S6]；別將氣味重量當保證。
- 初代傳承限制：供體消失；一般基因位置需對應，鎖格不可放入，既有不同基因會覆蓋；Ritual Item 可作為特殊配置手段。以同性質排列 Bingo，實際種類／元素倍率待官方或實測；不要套二代任意搬動基因、升星、彩虹基因。編排工具應先提示合法格位、列 donor ID、顯示被覆蓋基因及可用材料，產出建議不改遊戲。
- 白金只要至少做一次傳承並親自形成一次 Bingo（蛋出生自帶 Bingo 不算）及取得 Ritual Item。主線使用廉價供體教學；終局才做必要的同元素／類型連線、抗性或主動技。不要為 99 級杯把六人全練滿。
- 可做簡化 3×3 基因預覽，玩家手動填現有基因、鎖格；預覽／清空／匯出，若尚無完整基因數值就不顯示精確 DPS。物種圖鑑與玩家個體資料各自分離。

## 6. 獎盃完整條件索引（51/51 名稱與條件核對 S1/S2；描述自行改寫）

ID 前綴 t；獎盃名稱保留 PSN 英文，繁中名未核不偽造。群組與出現階段如下。獎盃確認 = 手動核對 PSN，不以這份清單自動給杯。原始品級依 S2，避免 Insider Gaming 文章品級統計錯誤。

|ID|獎盃|條件／最佳動作|時點|
|---|---|---|---|
|t01|Master Rider|其他 50 杯全取得|最後|
|t02|Traveler's Charm|由 Hakum 進入 Darj 雪原|r02|
|t03|Guild Emblem|抵達 Gildegaran|r03|
|t04|Autumnal Bookmark|到 Oasum|r04|
|t05|Withered Tree Branch|到 Albarax|r04|
|t06|Mineral Brooch|到 Geo-Fulkright|r05|
|t07|Cat's Powerstone|到 Koapni|r06|
|t08|Shining Kinship Stone|通關並回 Pondry Hills|r09|
|t09|Wood Medal|1 支線|r01|
|t10|Copper Medal|10 支線|全程|
|t11|Silver Medal|100 支線，配方和友情優先|全程|
|t12|Friend of Debli|完成 Debli 任務後回 Koapni|後期|
|t13|Friend of Avinia|完成 Avinia 任務後回 Koapni|後期|
|t14|Friend of Reverto|完成 Reverto 任務後回其住處|後期|
|t15|Friend of Simone|完成 Simone 任務後回 Scriveners|後期|
|t16|Friend of The Channeler|完成傳承師任務後回 Darj 山小屋|後期|
|t17|Beautiful Tree Branch|完整復興 Albarax 並回訪|r04+|
|t18|Secret Scroll of Bonds|幻影塔頂層勝利|e05|
|t19|Secret Scroll of Adventurers|影之迷宮終點 Boss 勝利|e03|
|t20|A Mewing (?) Barrel|擊敗／救出 10 桶艾路|e01|
|t21|Gambler's Shield|連續贏 5 次正面對決|全程|
|t22|Coordination Shield|一次雙人普通攻擊|r01+|
|t23|Kinship Shield|成功使用 10 次羈絆技能|全程|
|t24|Victor's Crest|500 場戰鬥勝利|全程/e08|
|t25|Supreme Crest|50 次 S 評價|全程|
|t26|Mark of the First Cry|孵一蛋|r01|
|t27|Courier Master's Statue|洞巢取得 50 蛋（不必 50 種）|全程|
|t28|Inheritance Token|一次基因傳承|r02|
|t29|Ancient Bingo Card|傳承過程造出 Bingo|r02+|
|t30|Top Rider Prize|任一隨行獸升 99|e01/e08|
|t31|Great Sword Trophy|鍛造大劍|r03+|
|t32|Sword & Shield Trophy|鍛造片手劍|r03+|
|t33|Hammer Trophy|鍛造鐵鎚|r03+|
|t34|Hunting Horn Trophy|鍛造狩獵笛|r03+|
|t35|Armor Trophy|鍛造防具|r03+|
|t36|Battle Gear Royalty|取得稀有度 7 武器或防具|e02|
|t37|Accessory Royalty|取得稀有度 8 飾品|e07|
|t38|Egg Cup|九塊碎片拼蛋|全程/e08|
|t39|Ruby Crystal|取得一個傳承道具|全程|
|t40|Combination Cookbook|全部調合配方|全程/回收|
|t41|Encyclopoogia|100 隻噗吱豬|全程/回收|
|t42|Monster Encyclopedia|討伐每種要求的怪物|全程/e06|
|t43|Bronze Lunar Cup|離線競技場銅杯勝利|r04+|
|t44|Silver Star Cup|離線競技場銀杯勝利|r04+|
|t45|Golden Sun Cup|離線競技場金杯勝利|e04|
|t46|Platinum Paradise Cup|離線競技場白金杯勝利|e04|
|t47|Silver Forager's Badge|採集 100 次|全程|
|t48|Zenny-Pinching Pouch|累積持有 1,000,000z（攻略建議一次達餘額，實際計數核對）|最後|
|t49|Monstie Adventure Tales|派遣結果 Awesome|r04+|
|t50|Catavaner's Cap|使用 Catavan 10 次|全程|
|t51|Angler's Statue|Great 釣魚結果 10 次|全程|

品級索引：白金 t01；金 t41、t42；銀 t11、t18、t19、t24、t30、t36、t37、t40、t46、t48；其餘 38 杯為銅。

估計投入（彼此重疊不可直接相加）：主線約 30–40h，順路配方／豬／支線額外 8–18h，終局練級／塔／迷宮／競技場 15–30h，稀有飾品和缺怪依運氣及查漏程度 2–10h+。對個人而言優先避免 RNG 與配方回頭跑，提高順路密度。單盃的「順路」「集中補」「隨機」比假裝精準分鐘數實用。

## 7. 資料契約、保存與路由

優先沿用 repo。建議 Vue 3 + TS + Vite，GitHub Pages project base，hash routing 或既有靜態路由方案，深連結重新整理不得 404。不必使用遠端 API 查每個怪；可授權的事實整理成小型靜態 JSON，外部原文/圖以連結。純本機進度不出現在 URL、紀錄或 Git；不得上傳真實玩家存檔。

- catalog: schemaVersion, catalogVersion, sourceIds, verifiedAt, platform, availability, confidence (official/crosschecked/community/estimate/pending), localizedName, aliases, scope (platinum/optional/unknown)。
- trophy {id, psnName, grade, condition, stageIds, requirementIds, sourceIds}; roadmapStep {id, stageId, order, preconditions, action, success, linkedEntityIds, warnings, recovery}; region {id, parentId, unlockStepId, travelLinks, sourceIds}; routeAnnotation {regionId, entityId, schematicAnchor?, abilityGate?, directions, sourceIds}。
- monster {id, monsterpediaNo, variants, locations, questIds, defeatRequired: true/false/unknown}; battlePattern {monsterId, variantId, phase, trigger, tendency, counter, sequence?, skills?, elementalWeakness?, parts?, evidence}; monstie {id, speciesMonsterId?, rarity, availableFrom, rideActions, skillUnlocks, genes, stats, eggIds}; egg {id, speciesId, patternsText, denTypes, habitat, availability, retreatConditions, externalLinks}; gene {id,type,element,slotRules,skillId,sourceIds}; partyPreset {id, stageId, roles, members, alternatives, requirements}。
- collectible {id, kind: poogie/recipeBook/recipe/loreBook/other, gameNo?, regionId, gate, directions, sourceIds, linkedTrophies}; quest {id, name, npc, region, prerequisites, objectives, rewardIds, repeatable, returnTo}; floor {towerId, floorNo, encounters, rest, sourceIds}; farmingMethod {id, prerequisite, supplies, loop, expectedGain?, risk, sourceIds}。
- 不因沒有本體編號而重複用 #000：以唯一 slug 並附原版編號，聯動版本另有 availability。舊編號永久維持，遷移保留映射。
- progress: perEntity 完成/取得/討伐/孵化/跳盃分開布林；counterValues {key,value,updatedAt,source:manual}；partyPersonal、individualGeneGrid、readingPosition、currentStep、uiPreferences 分離。計數不可用採集記錄異步自動冒充遊戲內數據；可提供手動同步。
- storage：小量用 IndexedDB 或既有 storage adapter；適配 schemaVersion、revision，寫入失敗保留畫面狀態/提供重試並明示未存。跨分頁用 storage/BroadcastChannel 通知，對實體級 revision 衝突拒絕覆蓋。批次操作以變更集記錄前後值，undo 僅反轉未被後續修改的項；有衝突安全拒絕。
- JSON 備份帶 gameId、schemaVersion、catalogVersion、exportedAt、entityId revisions；匯入解析、校驗類型範圍及 ID 映射、舊版遷移、未知 ID 保留或明示隔離，錯誤停止；先下載原始備份、顯示差異、確認後原子套用。不得以重新部署刪除進度。不同 GitHub Pages repo 路徑同 origin，storage key 用 app/game/user profile namespace，避免污染其他遊戲。
- 地圖使用區域拓撲（自繪 SVG 節點，不描摹遊戲圖），區域→分支→障礙類型→來源與指引；不是精密座標也不代表比例。點擊噗吱豬／配方標記跳清單，共用 ID，取得後即更新。手機不用 SVG 也可用區域清單直接操作。精確位置未核實只用列項，不捏造座標。

## 8. 來源與研究覆蓋

查閱 2026-12-31，外部頁面內容仍可能變更。每筆正式資料需要 sourceIds 指向具體頁面，資料核實時記版本。不得整頁重製第三方內容。

- S1 [PlatGet PS4 攻略](https://platget.com/guides/monster-hunter-stories-trophy-guide/)：路線、終局、全盃條件、配方與稀有裝備；配方有已知缺口，不能當唯一完備來源。
- S2 [PlatPrices PS4 獎盃清單](https://platprices.com/guides/platget/monster-hunter-stories-trophy-guide/) 與 [TrueTrophies](https://www.truetrophies.com/game/monster-hunter-stories/trophies)：51 杯名稱、品級、條件交叉。
- S3 [PlayStation 台灣官方](https://www.playstation.com/en-tw/games/monster-hunter-stories/)：2024 PS4 重製、PS5 相容、繁中、追加內容與線上選用。
- S4 [GameFAQs 初代攻略](https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/faqs/75535/about-the-game)：故事與地區順序、Boss 招式，3DS 版，需重製核合。
- S5 [PlatGet 100 噗吱豬定位](https://platget.com/guides/monster-hunter-stories-poogie-locations/)：完整來源索引、部分位置與騎乘門檻已核；不下載圖。
- S6 [Capcom 官方手冊戰鬥](https://game.capcom.com/manual/MHST_Multi/en/steam/page/6/2)、[傳承](https://game.capcom.com/manual/MHST_Multi/en/steam/page/8/3)、[蛋](https://game.capcom.com/manual/MHST_Multi/en/steam/page/2/5)、[狀態與稀有](https://game.capcom.com/manual/MHST_Multi/en/steam/page/4/6)：跨平台初代 Remaster 原理。PS 手把按鍵另核對。
- S7 [Monster Buddy 初代](https://mhst1.monsterbuddy.app/)／[怪物](https://mhst1.monsterbuddy.app/monsters/)／[隨行獸](https://mhst1.monsterbuddy.app/monsties/)／[程式與授權](https://github.com/te1/monsterbuddy-mhst1)：適用多版、怪物傾向弱點、騎乘、蛋、塔；MIT 不是遊戲資產授權，資料/圖各自核許可，不直接搬 UI。
- S8 [Jadebell Egg List](https://gamefaqs.gamespot.com/3ds/146555-monster-hunter-stories/faqs/74891/egg-list-all-versions)：2024 更新，混合平台共 71 種（來源總量非 PS4 必需／可孵化分母）；包含聯動差異。
- S9 [Kiranico 初代隨行獸](https://mhst.kiranico.com/monstie)、[調合](https://mhst.kiranico.com/combine)：技能、基因、能力曲線與調合材料；與 2024 版核對。
- S10 [任務資料站](https://mhs.mtwildwood.net/quests/)、[Monster Hunter Wiki 任務](https://www.monsterhunterwiki.org/wiki/MHST1/Subquests)：任務獎勵、委託人與連鎖；339 是前者收錄不是 PS4 已證明分母。
- S11 [終局社群經驗](https://www.reddit.com/r/MonsterHunterStories/comments/1ra5o3r/)／[刷等討論](https://www.reddit.com/r/MonsterHunterStories/comments/1e5a86i/)：隊伍、塔與練級估計，非官方保證。
- S12 [TrueAchievements 99 級技巧](https://www.trueachievements.com/a604922/top-rider-prize-achievement)：即死刷任務候選，Xbox 成就攻略，PS4 重製要實測。
- S13 [TrueAchievements 蛋碎片](https://www.trueachievements.com/a604930/egg-cup-achievement)：骨堆路線及採集護符，跨平台待 PS4 核實。
- S14 [Monsterpedia 缺漏討論](https://steamcommunity.com/app/2356560/discussions/0/4417550330722657478/?l=english)：#109 非討伐、舊／新編號與缺怪查漏提示，社群來源。
- S15 [Capcom Steam 官方 Monstie Diaries #2](https://store.steampowered.com/news/posts/?enddate=1720445192&feed=steam_community_announcements)：早期 Qurupeco 支援建議。

- S16 [Combination Cookbook 全配方定位影片](https://www.youtube.com/watch?v=2pdWXLSLrVg)：時間戳 10:47 Frigid Jewel Lore，需核對畫面及平台；僅提供外連。

|資料|本規格已收錄/核實|需求/完整分母|缺口與補查|是否阻塞|
|---|---|---|---|---|
|PS4 獎盃|51 名稱＋條件概要|51|核各盃官方繁中/品級、部分統計細節|不阻塞骨架；細節未核不得假定|
|主線|10 階段骨架|正式任務及操作單元數待核|重製版逐任務步驟、Boss、解鎖時機|阻塞完整主線發布|
|噗吱豬|100 需求已核；9 條示例方向|100|逐筆查 S5 及實機，含能力、回收順序、中英名|阻塞全收集發布|
|調合|若干配方／珠子書位置|PS4 完整配方數未知|所有配方與書對照、Frigid Jewel Lore、NPC 後續與箱座標，實機 Key Items|阻塞白金完整發布|
|友情支線|5 盃條件，部分傳承師與 Debli|每條完整鏈未知|S1 與實機任務板、回訪條件|阻塞友情指南完備|
|怪物討伐|編號 112 線索、2 怪戰鬥樣本|實際要求分母未知|依 PS4 圖鑑逐項核、EX、特殊任務、Fatalis、Great Poogie 排除|阻塞討伐圖鑑完成|
|隨行獸／蛋／基因|數個隊伍候選|來源混版 71 蛋；PS4 分母待核|每物種稀有度、故事門檻、能力、技能、蛋與限定取得；基因規則數值|阻塞宣稱全圖鑑；可先交付已核部分|
|戰鬥行為|通常傾向示例與幾個劇情 Boss 提示|每實體／變體未知|S7 原始事實、S4 與實機比對；狀態、招式、部位|阻塞宣稱完整戰鬥助手|
|塔與迷宮|50 層、10 層儲存節點、桶艾路層及部分怪|塔 50 層；其他路線待核|逐層敵人／Boss/寶箱，迷宮隨機規則、競技場對手|阻塞完整終局頁|
|快速練級|塔法可執行，其他社群技巧待驗|不適用|實測 EXP 倍率、消耗、每輪耗時、即死相容|不阻塞核心塔法|

## 9. Codex 開發及驗收

分階段：A 讀 repo 規則和現有資料、核對本規格與平台；建立 source registry、coverage report、穩定 ID；B 共用進度 store、匯入匯出／撤銷／跨頁、路由與測試；C 研究並完整化 PS4 獎盃、故事、噗吱豬、配方、支線、討伐圖鑑資料；D 主線／戰鬥速查／培養與蛋／收集聯動；E 終局塔、迷宮、競技場與刷取指南；F 手機與桌面可用性、資料與外鏈核查、GitHub Pages 靜態構建。研究未完先保留入口和覆蓋率，不要宣稱 ready；正式發布的白金清單必須補 C 的重大缺口。

自動化（單元＋整合＋Playwright 或 repo 既有測試）：51 個唯一 trophy ID，品級加總，所有外鍵可解析；同種怪孵化不填擊殺、步驟不填獎盃；100 噗吱豬 ID/編號無重複（完整資料通過前顯示不足）；缺圖替代；章節搜尋跨語言；深連結、重新整理、回鍋定位；勾選後未完成移除且保持焦點；取消完成後恢復；保存失敗可見、不靜默；匯出再匯入同資料一致；異版、非法資料與未知 ID 保護；兩分頁修改後舊撤銷安全拒絕；模擬編譯更新後進度不丟。手機視窗 390px、桌面 1280px 操作戰鬥速查、清單批勾、回進度；無橫向頁面溢出。無網路第三方資源失效時核心文字與進度仍正常；不要求整站離線 PWA。環境測試資料隔離，絕非真實個人存檔。

人工場景：首次進 Darj 查未取噗吱豬→某項需 Fly 則待回收→到 r05 勾 Fly 解鎖→回收建議出現；在沙漠開戰鬥頁搜 Barroth，看到速度反制與泥滾後狀態提示，點來源；遇新怪後打勾但未孵蛋，兩個圖鑑各自正確；全程瀏覽器操作；勾滿豬時僅提示可驗證 trophy，玩家手動勾；收藏選做關閉後白金必需保留；R8 飾品無掉落時持續顯示查漏；手機搜尋結果一次呈現，不頁碼切割；匯入前備份、預覽、確認、回復；公開站無個人資料、無第三方素材內嵌及無絕對路徑。

## 10. 開工指令（直接交 Codex）

請依 MONSTER_HUNTER_STORIES_GAME_COMPANION_SPEC.md，在既有 Game Companion repo 中建置 Monster Hunter Stories（2024 PS4 Remaster，PS5 遊玩）獨立模組。repo 路徑：[待填實際 path]。讀取適用 AGENTS.md、README、實際模組契約、若有 docs/UI_PREFERENCES.md；不存在的回報。先盤點共用架構與資料安全，遵循既有技術，不預先強迫重構其他遊戲。範圍為本體加該重製已包含的更新、全 51 PS 獎盃、按故事的操作 Roadmap、100 噗吱豬、全部配方、討伐圖鑑、支線 100 與友情線、培養與隊伍、蛋／隨行獸／基因初代資料、戰鬥反制速查和終局。網站將部署 GitHub Pages，使用靜態資料、外連資源，不下載內嵌原作資產。來源授權不明則外連；自行整理事實。讀取本規格第 8 節並補查所有阻塞缺口，記錄證據、平台版與覆蓋率；不可臆造、不可直接套第二代或 3DS 特典。照第 9 節連續研究、開發、測試、修正；保護既有資料及 ID，真實進度隔離，提供自動保存／匯入預覽／先備份／確認／遷移／撤銷。先核對現況再改；只在獲授權範圍實作驗收，新增公共部署、破壞性變更或資料風險必須另外確認。最後回報實際改動路徑、已驗收項、資料覆蓋、未解缺口、測試結果、啟動及 GitHub Pages build 指令；不要把佔位 UI 或不完整資料當完成。本指令不授權直接發布到遠端。
