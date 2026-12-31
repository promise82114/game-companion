# Tails of Iron 2: Whiskers of Winter — Game Companion
研究與工程交付規格｜2026-12-31｜繁體中文｜PS5

## 1. 範圍、產品定位與決策
- 本體白金 27 杯；Blood & Brine 免費通關後擴充 6 杯，合計 33。PS5 版為目標；不要混合 PS4/Steam 的個人進度。無須計算付費外觀/特典；可另列但不計必要分母。
- 一輪主線、按區域順路探索、通關補漏、再接 DLC；白金/全杯與自選完整收藏三條獨立進度。完整劇透；沒有已知永久錯過杯或難度杯，Fairy Tail 低難度可白金。Knoef 估白金 8h（非保證），DLC 成就站估 1–2h，額外全魚、裝備與探索時間另計、目前未核實。
- 發行於 GitHub Pages，靜態站，桌面/手機皆可操作。沿用既有 repo 規則；若新模組無架構，Vue 3 + TypeScript + Vite，Hash Router 或等效可於子路徑刷新、深連結機制。不得為此改變其他遊戲。
- 原創 SVG 圖解（導航、依賴、區域節點）；不復刻遊戲地圖、場景、畫面與原作美術。外部攻略、圖片、影片採來源連結，預設不內嵌第三方檔案或熱連圖片；除非核實授權及穩定性，選擇連結而非 iframe。文字攻略自行綜整，不將公眾來源整份拷貝。
- 下列章節是**攻略編輯分段**非官方章節；早期順序可有彈性，主線觸發以遊戲任務日誌為準。未核實的細部站位不可假造。

## 2. 來源、核實與缺口
查閱 2026-12-31；來源適用範圍如下（正式資料每列需 sourceIds、confidence、版本及查閱日）。
| ID | 來源及 URL | 範圍、證據 |
|---|---|---|
| S01 | [PS Blog / Odd Bug CEO](https://blog.playstation.com/2026/08/21/tails-of-iron-2-blood-brine-free-expansion/) | 官方 PS5/PS4：2026-08-21 免費更新、主線後才開放、11任務/10Boss/32水生生物/9護甲套裝 |
| S02 | [發行商 CI Games](https://cigames.com/en/indie-icons-invade-the-ratdom-in-free-blood-brine-expansion-out-today-for-tails-of-iron-2/) | 官方與 S01 交叉 |
| S03 | [Knoef PS5 Trophy Guide](https://knoef.info/trophy-guides/ps5/tails-of-iron-2-whiskers-of-winter-trophy-guide/) | 本體白金、建造、塔羅、四區狩獵、刷怪；攻略所估 8h、2/10 |
| S04 | [Steam 社群指南（misthic）](https://steamcommunity.com/sharedfiles/filedetails/?id=3419683205) | 本體與 DLC，位置及任務，對照 PS5；頁面可用性有疑，不作唯一來源 |
| S05 | [Steam 社群指南（Gooder Boy）](https://steamcommunity.com/sharedfiles/filedetails/?id=3418192142) | 四建築成本、卡片商店、Medals 統計、DLC |
| S06 | [Gamer Social Club 塔羅](https://gamersocialclub.ca/2025/02/03/collect-all-tarot-cards-in-tails-of-iron-2-whiskers-of-winter/) | 8 張塔羅精確線索 |
| S07 | [Gamer Social Club 新手技巧](https://gamersocialclub.ca/2025/01/31/tips-for-tails-of-iron-2-whiskers-of-winter/) | 路標、素材、換裝、日夜及回收 |
| S08 | [TrueTrophies DLC](https://www.truetrophies.com/game/Tails-of-Iron-2-Whiskers-of-Winter/dlc) | PS 獎盃分母 27+6，擴充日期 |
| S09 | [完整版流程影片](https://www.youtube.com/watch?v=6HbEW_rojgw) | 本體，有任務章節時間碼，非逐幀實機核實 |
| S10 | [PS5 DLC 獎盃影片](https://www.youtube.com/watch?v=T_f9w8YsFtQ) | 6杯、普通魚非全杯必須、區域任務互斥提示 |
| S11 | [DLC 全收藏流程影片](https://www.youtube.com/watch?v=_i2zubX_3vQ) | 罕見魚支線等時間碼，需核對細節 |
| S12 | [TrueAchievements DLC](https://www.trueachievements.com/game/tails-of-iron-2-whiskers-of-winter/dlc) | DLC 成就時間估計、任務杯對照 |
| S13 | [PlayStationTrophies 獎盃列表](https://www.playstationtrophies.org/game/tails-of-iron-2-whiskers-of-winter/trophies/) | 33杯；頁面搜尋結果可見，全文存取有限 |
| S15 | [SuperSoluce 主線與支線目錄](https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/soluce-tails-iron-ii-whiskers-winter) | 法文詳細流程、區域 Requests，對照 S09 |
| S16 | [SuperSoluce Dark Crusader 套裝](https://www.supersoluce.com/astuce/tails-iron-2-whiskers-winter/astuces-tails-iron-2-whiskers-winter) | 四件祕藏路線 |
| S17 | [SuperSoluce 元素強化](https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/amelioration-des-pouvoirs) | 四祭壇；取得本體能力與升級分開 |
| S18 | [Boss 戰影片](https://www.youtube.com/watch?v=MiTFwIOznB0) | DLC 遭遇名稱/階段，不能以影片遭遇數代替官方10Boss |
| S14 | [PS5 評測](https://www.keengamer.com/articles/reviews/ps5-reviews/tails-of-iron-2-whiskers-of-winter-review-a-cold-dark-ratventure-ps5/) | 武裝重量、屬性與狩獵玩法 |

已核實：本體杯 27/27、DLC Cup 6/6（S03/S05/S08/S10/S13）；塔羅 8/8、符石 4/4、獎盃狩獵 19/19、料理 3 個條件、4 建築的三級成本（S03/S05）；DLC 總分母官方明示，現有任務/Boss/魚種/護甲逐項名錄非完整。
不以本文件視同遊戲實機：章節詳細任務順序、分支解鎖、地圖方位、全武器防具/Rare fish 是否計入 32、全魚名及釣點/日夜、全寶箱、路標、魔法等級、DLC 其餘任務/護甲取得方式需 Codex 補查。正式 SVG 精確路段不能在未核實前上架；可先交付原創區域關係圖與確定地點清單。未知總量顯示「已核實 N 項／全量未查明」，不能宣稱100%。若外部資源失效，保留獨立文字攻略；不伺服器抓取遊戲圖檔。

## 3. 網站資訊架構
- 首頁：繼續遊玩（章節及下一個未完成必要單元）、白金 0/27 / 全杯 0/33、選填收藏摘要與可回訪清單、切換本體/擴充；不是所有資料的大雜燴。
- Roadmap：章節側欄/手機下拉、當前步驟全文、已完成收合、先顯示地點與具體操作，沿途按需顯示寶箱/卡片/任務/商店/素材與相應地圖連結。白金必須、順路推薦、額外收藏三切換；可切 DLC 章節閱讀但主線未完須提示，不鎖網頁。
- 探索地圖：世界區域圖＋選定區域的 SVG 原創節點導航（非比例尺）。位置清單、收藏及當地前置連動。顯示待回訪或缺項；可標記個人回訪點與解除。
- 收藏圖鑑：特殊道具（塔羅/符石）、武器/護甲/盾牌/外觀、寶箱/秘藏、路標、料理/魔法、魚類/水族館（DLC）；由有資料的分類開始，不新增只有空白的獨立頁。無精確條目時只顯示資料缺口，不虛造清單。
- 狩獵與 Boss：四區 19 次必要狩獵、DLC 任務、可重複狩獵/Requests 另列，Boss 弱點/應對、7 類 25 殺、日夜條件與刷點（有來源才標位置）。
- 重建與製作：4 個建築各 Lv1–3，材料需求、手動庫存、材料取得線索、差額、三料理及三級武防進度；不要求玩家把每個掉落記錄進網站。
- 獎盃：本體/免費擴充、未取得預設，条件摘要、關聯章節與缺項。手動確認 PS 實際跳杯。
- 來源與設定：資料可信度、來源、缺口、版本、備份還原；可查看全量覆蓋。避免把此頁資訊塞進遊玩頁。

## 4. Roadmap（編輯分段；穩定 IDs）
通用：每節離開前完成或手動標為回訪，尚未觸發不算漏；返回章節補救。完成步驟不等同收藏或跳杯。初次進某區先修路標、遇礦木石挖掘、拾取敵人材料，查看任務日誌。非關鍵支線和重複刷取等可稍後。

| ID/章 | 時機、地點 | 實際行動及通過條件 | 順路檢查及回訪 |
|---|---|---|---|
| r00 序章：北境之災 | 開新檔至 Winter's Edge / Winter Threshold 基地 | 熟悉防禦、閃避、元素與裝備重量；Fairy Tail 可用；接基地任務 | 第一批資源、初期武防、休息點；不追求開場全圖 |
| r01 黃金森林：尋找廚師 | 主線指向 Golden Forest | 跟任務找廚師及協助獾兄弟，回基地開廚房；可做第一道料理 | Mushroom Farm 購 Farmer；湖找 Ernest，買 Honey 後找右下地底鼴鼠換釣竿，交回再買 Beggar；領 Nestminster Sigrid 已開狩獵；Day Death March/Frogs、Night Owl Cultists；寶箱門檻可標回訪 |
| r02 裂谷：尋找鐵匠 | The Rift / Bogmire Forge 開放 | 取主線鐵匠相關物品、重建 Smithy；依日誌解鎖 Merlin；完成 Maggi 眼鏡支線 | Maggi 右側區域橋下挖眼鏡後交回，再買 Council/Death；Merlin's Hut 旁向右梯上攀再向左過鉤點取 Knight；Druid 未開放就稍後；Short Tongue 已開狩獵；火元素及其強化祭壇線索、夜間 Tailspinners |
| r03 郊外：拯救建設者 | The Outskirts / Mossbug Farm | 救 Billy、建立 Builder；順路找到 Moledonalds，交地下 bunker 的 Matt/Nath；到古墓入口附近拾 Silver 符石 | Mossbug Farm Elder 已開狩獵；白日 Backstabbers、夜 Birds、Mudwyrms 晝夜隨區段；路標及元素強化祭壇（見下節）；古墓另列回訪 |
| r04 城鎮重建與北境巡迴 | Hammer and Tongs / A Farmer for the Keep / These Blessed Tools / Tuck's Emporium 等主線開放時 | 按日誌救 Marco、取 Smith Tongs/Apron/Tools、Golden Beak；升級 4 建築；Lv3 Smith 後製武器及胸甲；廚房三級與三道料理 | 商店購 Death 符石；Golden Forest 取得 Elder Strygid / WereOwl Skull 後開相應箱取 Earth；Rift Merlin 買 Druid 卡；重訪 Golden/Rift/Outskirts 先打能開的必要 hunt/infestation；電元素依實際解鎖 |
| r05 White Whiskers：雪境危機 | 主線開放 White Whiskers / The Warren | 照主線進 The Warren，領 Gray Ears 的 Ice Breaker/Holes in the Ice 並完成交付；毒魔法與 Paint of Legs 依遊戲日誌解鎖 | 雪地路標、裝備、探索點；完成兩次 hunt 可獲對應杯 |
| r06 Crimson Keep：南方援軍 | 主線前往 Crimson Keep | 完成競技場三波 Dug、Denis、King Redgi，確認信任及杯； docks near forge 的商人買 King/Smith | 檢查 8 張全數到手；交 Merlin 取得 Life 符石、確認塔羅杯。按下節條件打古墓或留通關後。 |
| r07 北境終戰 | Fellowship of Wing / Mount Cauldron | 搭 Burtle 飛行器（Flying Turtle），前往 Mount Cauldron 打 Count Kazak；第一條血量打完仍有變身第二階段；完成主線、片尾 | 查看 Resist/元素與補給；完成 In The Ice Peaks Bind Them；解鎖通關狩獵與 DLC |
| r08 終章後白金查漏 | 主線通關 | 回三區完成 Scorch 系列（先前未開），完成 19 必要狩獵、確認 4 杯；完成古墓、建造/烹飪/製作、雜項及 7×25 殺；26 非白金杯確認後檢查白金 | 可先打 DLC 但建議白金收束；遊戲內 Menu → Extra → Medals 查真實擊殺數。保留可選收藏 |
| d00 海岸冒險 | 破關新任務 Ship Shape；基地 throne room | 接任務去 Hardshell Brook，認識 Jaimie/Sam 與水族館，開啟稀有目擊及釣魚 | 記下新商人/船/釣點，普通魚獨立於獎盃 |
| d01 郊外回訪 | Aquarium 發布罕見 Marlin | Outskirts 西側目擊，完成 Snip Snap 對戰並交任務；可同步 Mossbug Farm Crash Land 打 rogue satellite | One Giant Leap For Molekind；可選釣魚與地方獎勵 |
| d02 裂谷回訪 | Salmon 目擊及新增 hunter quest | Merlin's Hut 完成 Salmon / Dhalsquid；接 Dancing in the Moonlight 按任務完成 Moon Weaver Trap | Blood Moon；該區普通魚可選，確認當前任務不阻塞另一個 |
| d03 黃金森林回訪 | Sturgeon | Abandoned Rangers Camp 擊敗 Swampstomp，完成罕見目擊；Nestminster 接 Revenge of the Hiss，依序 Hollow Tree 往左救 owl hunter、Slither Scale Pit 往右打 Apep、Hiss Champion | Axolotl Damage!、A Hiss-toric Victory；可選區域魚 |
| d04 雪地回訪 | Pufferfish | White Whiskers / The Ice Field 完成 Blaze Pony 戰及目擊，另有 A Wing of Death 的順路選項（任務關係待核） | 普通魚、額外任務 |
| d05 水族館與海上戰 | 四稀有目擊完成後 | 回 Aquarium 交付、核對 Here Fishy Fishy Fishy；Hunt The Kraken 開啟後上船完成戰鬥、確認 A Watery Grave | 其他支線 Krask The Drowned 等依日誌核對，切換地圖補漏 |
| d06 全杯與自選收藏 | DLC 主線收束 | 核對 6 DLC 杯；全杯總 33；若想完整體驗，再做全部魚種/9套甲/11任務/10Boss 的查漏 | 普通魚區域全抓可開附近獎勵箱（S10）；不把32全魚當作杯必要 |

前三章首訪/中段回訪的具體官方任務分拆需照 S09 影片時間碼及實機日誌補齊；上述為可導航宏觀流程，不宣稱逐房間完整。每列展開成可獨立勾選的原子單元（接取、拾取、回報、完成）；可用已核實地點提示，不用假裝已查明座標。

### 主線任務索引（S09、S15）
依宏觀章節分組的 16 個入口；前兩個招募任務可交換順序，序章不是正式任務名。影片時間是外連定位，並非時間預算。
| ID | 任務／階段 | Roadmap |
|---|---|---|
| mq-intro | Introduction | r00 |
| mq-chef | Recruit Chef | r01 |
| mq-smith | Recruit Smith | r02 |
| mq-builder | A Builder's Yard | r03 |
| mq-forge | Forge and Stove | r04 |
| mq-rangers | Rescue the Rangers | r04 |
| mq-bats | Return of the Bats | r04 |
| mq-hammer | Hammer and Tongs | r04 |
| mq-farmer | A Farmer for the Keep | r04 |
| mq-tools | These Blessed Tools | r04 |
| mq-tuck | Tuck's Emporium | r04 |
| mq-gear | Top Notch Gear | r04 |
| mq-whisker | A Whisker Away | r05 |
| mq-beasts | The Beasts of White Whiskers | r05 |
| mq-finding | Finding Fellowship | r05–06 |
| mq-fellowship | Fellowship of the Wing | r07 |

Top Notch Gear 前置三條 Farmer/Tools/Tuck，升 Builder3、Smith3；主線詳細觸發及交付以任務日誌確認。影片章標：Recruit Chef 23:05、Recruit Smith 1:13:30、A Builder's Yard 1:50:38、A Farmer for the Keep 後段 3:08–4:38、White Whiskers 4:44–5:15、Fellowship 5:35。選取連結加時間碼方便逐段查。

## 5. 獎盃資料（PS5 27+6）
每列 ID 固定、原文顯示、繁中說明另欄。scope base / blood-brine；關聯原子任務、物品及地點。名稱大小寫與遊戲獎盃清單再次核對。
| ID | 名稱 | 條件/關聯 |
|---|---|---|
| t-platinum | Collect All Medals | 本體其他26杯 |
| t-tournament | Win The Crimson Keep Tournament | r06 三波 |
| t-flight | Flying Turtle | r07 Burtle |
| t-kazak | In The Ice Peaks Bind Them | r07 Kazak |
| t-builder | Build Level 3 Builder | r03–04 |
| t-smith | Build Level 3 Smith | r02–04 |
| t-chef | Build Level 3 Chef | r01–04 |
| t-shop | Build Level 3 Shop | r04 |
| t-weapon | Craft A Level 3 Weapon | r04 三級武器 |
| t-cuirass | Craft A Level 3 Cuirass | r04 三級胸甲 |
| t-meals | Full Belly | r01–04 三料理 |
| t-hunt-out | Complete Outskirts Hunts | 4 hunt |
| t-hunt-gold | Complete Golden Forest Hunts | 7 hunt/infestation |
| t-hunt-rift | Complete Rift Hunts | 6 hunt/infestation |
| t-hunt-white | Complete White Whiskers Hunts | 2 hunt |
| t-rod | Find The Herons Fishing Pole | r01 |
| t-glasses | Find The Magpies Spectacles | r02 |
| t-food | Deliver The Late Moledonalds | r03 |
| t-tarot | Collect All Tarot Cards | 8張並交付 |
| t-harat | Defeat Harat Bluefang | 四符石、打古墓 |
| t-kill-frogs | Defeat 25 Frogs | 25 |
| t-kill-birds | Defeat 25 Birds | 25 |
| t-kill-mudwyrms | Defeat 25 Mudwyrms | 25 |
| t-kill-backstabbers | Defeat 25 BackStabbers | 25 |
| t-kill-deathmarch | Defeat 25 Death Marches | 25 |
| t-kill-owls | Defeat 25 Owl Cultists | 25 |
| t-kill-tailspinners | Defeat 25 Tailspinners | 25 |
| t-dlc-fish | Here Fishy Fishy Fishy | d01–05 水族館任務交付 |
| t-dlc-kraken | A Watery Grave | d05 Kraken |
| t-dlc-swamp | Axolotl Damage! | d03 Swampstomp |
| t-dlc-moon | Blood Moon | d02 Moon Weaver Trap |
| t-dlc-hiss | A Hiss-toric Victory | d03 Hiss Cult |
| t-dlc-satellite | One Giant Leap For Molekind | d01 rogue satellite |

## 6. 明確可建立的收藏、狩獵、重建資料
### 6.1 塔羅與古墓
| ID | 卡片 | 區域／位置與前置 |
|---|---|---|
| card-farmer | Farmer | Golden Forest / Mushroom Farm，獾商人；S05 報5c，實機確認 |
| card-beggar | Beggar / Mendicant | Golden Forest 湖，Ernest 的釣竿任務交付後買 |
| card-knight | Knight | Rift / Merlin's Hut 右邊梯上去向左，鉤索橫過缺口 |
| card-council | Council / Counselor | Rift / Bogmire Forge，Maggi 眼鏡交付後買 |
| card-death | Death | 同上、獨立一張 |
| card-druid | Druid | Rift / Merlin's Hut，Blessed Tools 相關進程後購買 |
| card-king | King | Crimson Keep / docks near forge 商人 |
| card-smith | Smith / Blacksmith | 同上 |
| rune-silver | Silver | Outskirts / Tomb of the Old King 入口下方 |
| rune-death | Death | Winter Threshold 商店（Tuck's Emporium、商店升級後再檢查；確切最低級待核） |
| rune-earth | Earth | Golden Forest 需 Elder Strygid / WereOwl Skull，解鎖對應箱（精確房間待核） |
| rune-life | Life | 8 張交給 Merlin 的獎勵 |

獎盃條件鏈：釣竿 → Beggar；眼鏡 → Council + Death；8張取得 → Merlin 交付（獨立任務事實及 t-tarot）→ Life；與另外三顆符石 → Tomb of the Old King → 擊敗 Harat Bluefang (Draugr) → t-harat。卡片交出去仍保留歷史「已取得」狀態。不要將 Death 塔羅和 Death 符石混 ID。可實作依賴 SVG、按節點跳轉。

### 6.2 必要區域狩獵（ID 前綴 hunt-；S03 S04 S05）
| ID | 任務名 | 區域 / 任務提供者 | 類別與前置 |
|---|---|---|---|
| hunt-out-root | The Root of the Problem | Outskirts / Elder | Boss |
| hunt-out-flock | Flocked Off | 同上 | Boss |
| hunt-out-sky | Fear the Sky | 同上 | Boss |
| hunt-out-scorch | Scorch the Outskirts | 同上 | 通關後 Boss |
| hunt-gold-slither | Hunt the Slither Scale | Golden Forest / Sigrid | Boss |
| hunt-gold-centipede | Hunt the Death March | 同上 | Boss，Death Marching 後 |
| hunt-gold-court | Court of Owls | 同上 | Boss |
| hunt-gold-scorch | Scorch the Forest | 同上 | 通關後 Boss |
| hunt-gold-pit | The Slither Scale Pit | 同上 | Infestation |
| hunt-gold-marching | Death Marching | 同上 | Infestation |
| hunt-gold-wereowls | WereOwls Fear to Tread | 同上 | Infestation |
| hunt-rift-web | A Wicked Web | Rift / Short Tongue | Boss |
| hunt-rift-stealth | Hunt the Stealth Claw | 同上 | Boss |
| hunt-rift-pace | Requiescat in Pace | 同上 | Boss |
| hunt-rift-frog | Revenge of the Frog | 同上 | Boss |
| hunt-rift-scorch | Scorch the Rift | 同上 | 通關後 Boss |
| hunt-rift-brood | Tailspinner's Brood | 同上 | Infestation |
| hunt-white-ice | Ice Breaker | White Whiskers / Gray Ears | Boss |
| hunt-white-holes | Holes in the Ice | 同上 | Boss |

任務有前置，從各區主線完成後查看 NPC；狩獵多段戰鬥、敵人逃走需跟至目的地，回報後再確認完成。Requests、重複農 A Bad Batch、A New Web 不算19；若未開放不能當錯過。補漏時顯示通關後3項。狩獵名稱大小寫、拼字別名保留。
擊殺計數：Frogs（一路自然擊殺、Golden Forest）；Birds（Outskirts 夜）；Mudwyrms（Outskirts 晝夜皆可能、不同區段；先看 Medals）；BackStabbers（Outskirts 晝）；Death Marches（Golden Forest 晝）；Owl Cultists（Golden Forest 夜）；Tailspinners（Rift 夜）。手動輸入真實 0–25+，查遊戲 Menu→Extra→Medals；出入區域可重刷，必要時床上切日夜，若無刷新可依攻略存檔重讀。地圖顯示建議刷點僅在核對影片/遊戲位置後。

### 6.3 城鎮建造材料（S03/S05）
每個等級獨立驗收遊戲建築，表以遊戲 Lv1/2/3 表示；材料為各次消耗（不是累計）。數量可追蹤，使用者需自行回填庫存。
| Building ID | Lv1 | Lv2 | Lv3 |
|---|---|---|---|
| b-builder | Billy; Wood Log 5, Stone 5 | Wood Log 5, Clay 5, Stone 5, Small Bone 5 | Wood Plank 5, Stone 10, Clay 10, Large Bone 5 |
| b-smith | Smiths Leather Gloves; Stone 5, Clay 5 | Smith Tongs; Stone 5, Clay 5, Stealth Claw Lamp 1 | Smith Apron, Smith Tools; Stone 5, Clay 5 |
| b-chef | Chef's Pot; Stone 5, Wood Log 5 | Stone 5, Wood Log 5, Slither Scale Tail 1 | Marco; Slither Scale Tail 1, Giant Death March Fire Tail 1 |
| b-shop | Golden Beak; Wood Log 5, Stone 5, Small Bone 5 | Wood Plank 5, Iron Ingot 5, Small Bone 10, Backstabber Quill 1 | Wood Plank 5, Large Bone 5, Backstabber Quill 1, Poison Mudwyrm Tail 1 |

三料理：meal-1 主線開廚房；meal-2 Marco 救回後購三種材料、廚房至少 Lv2；meal-3 廚房 Lv3、Marco 再購三種材料。S05 報單個10c，材料精確名稱待核；確認三次料理實際完成，勿自動打勾獎盃。Smith Lv3 後各製一件 Lv3 武器/胸甲（非頭盔），不強迫大量製作。優先保留建造專用狩獵素材；看需求再農。
素材來源類型：路上木/石/黏土/礦點、敵人掉落、狩獵指定素材、任務道具、商店。正確材料關係需 canonical item ID，不能以文字同義直接重複建資料。

### 6.4 DLC 逐項種子（S01、S04、S10、S11）
| ID | 已核實項 | 地點/關聯 |
|---|---|---|
| dlc-ship-shape | Ship Shape | 主線後基地→Hardshell Brook |
| dlc-marlin | Rare Sighting: Marlin | Outskirts 左側；Snip Snap |
| dlc-salmon | Rare Sighting: Salmon | Rift Merlin's Hut；Dhalsquid |
| dlc-sturgeon | Rare Sighting: Sturgeon | Golden Forest Abandoned Rangers Camp；Swampstomp |
| dlc-puffer | Rare Sighting: Pufferfish | White Whiskers Ice Field；Blaze Pony |
| dlc-kraken | Hunt The Kraken | Aquarium 後續，船戰 Kraken |
| dlc-hiss | Revenge of the Hiss | Nestminster / Hollow Tree / Slither Scale Pit；Apep、Hiss Champion |
| dlc-satellite | Crash Land | Mossbug Farm；rogue satellite |
| dlc-moon | Dancing in the Moonlight | Rift hunter quests；Moon Weaver Trap |
| dlc-krask | Krask The Drowned | S11時間碼 16:24；如何觸發待查 |
| dlc-wing | A Wing of Death | S11時間碼 27:02；前置/位置待查 |

以上 11 個名稱/活動有來源，但需實機確認是否等同官方 11 任務的逐筆清單（尤其 Ship Shape 是否獨立、Krask/A Wing 具體分類）；未核實不可當11/11完整。Boss/遭遇已核實名稱 Snip Snap、Dhalsquid、Swampstomp、Blaze Pony、Kraken（Krask the Drowned，S18）、Apep、Hiss Champion（另稱 Chaplain/Captain，待真機核）、rogue satellite（Kosmole 2524，S18）、Moon Weaver Trap。S18 另有 Moon Weaver、Hiss Cultists、Corverus Snape 等遭遇；不要把影片中的個別階段/舊敵當獨立10新Boss。。四個罕見魚任務、普通魚、水族館交付、區域全魚獎勵箱分開。32 生物官方總數，完整名錄、稀有魚是否計入及普通魚出產點必須補查。六種合作護甲主題：Blasphemous、Cult of the Lamb、Dave the Diver、Death's Door、Moonlighter、Beyond Galaxyland；另3套尚無完整名錄。合作主題不等於已核實正式套裝名稱或取得方式。
參考 S11 影片：01:09 Marlin、05:53 Salmon、09:41 Sturgeon、12:36 Pufferfish、16:24 Krask、19:00 Hiss、22:13 satellite、24:46 Moon、27:02 Wing；使用外連時間碼。S10：15:20 Swampstomp、26:00 水族館杯、26:20 Kraken、28:40 Hiss、31:25 satellite、34:35 Moon。若新迷你Boss任務未顯示，查看該區是否已有未結束任務。

### 6.5 額外探索：已核實的專屬裝備、強化與支線
Dark Crusader 裝備 4 件（S16/S09）；獨立收藏／路段提示，不是白金必要：
| ID | 部位 | 原創文字導航與來源定位（S09 秒數） |
|---|---|---|
| dc-pauldron | Pauldrons | Golden Forest 下井→鉤往高層→向左採礦打開通道→上行祭壇；39:45 |
| dc-helmet | Helmet | Rift Merlin 小屋上方梯子→左側祭壇；1:26:25 |
| dc-armor | Armor | Outskirts 斷橋下，用雙手武器破障礙→右側小洞至祭壇；2:08:58 |
| dc-sword | Two-handed Sword | White Whiskers 祭壇；5:02:10；精確進房路徑查 S16 |
元素強化祭壇（S17），先取得各對應能力才可強化；不要混淆初次取得與升級：
- altar-ice：Golden Forest 地下爬梯（精確區域與 S09 1:53:20 待再核）。
- altar-fire：Rift 最東 Ruins 前（1:27:33）。
- altar-electric：Outskirts 地下（2:45:30）。
- altar-poison：White Whiskers 前往 Warren 前（5:02:46）。

獨立次要任務（S15）：On the Cards（塔羅）、The Magpie's Silver Spectacles、Missing Mole Meal、Heron By The Lake、Tomb of King Harat Bluefang、Paint of Legs（與 Holes in the Ice 關聯，詳細前置待核）。前三類道具與前文共享 ID。Missing Mole Meal 可按任務圖示在城堡入口右一屏下方用雙手武器破障礙、入礦坑鉤到洞口接任務；A Builder's Yard 時城堡左側地下拾餐，交給鼴鼠。

Requests 非白金必要，S15 目錄有 17 項（版本總數未核實），可做採買待辦。按區域建穩定 ID；前置與精確材料數待每項連結查證。
| 區域 | 已核實需求線索／各項獨立 |
|---|---|
| Winter's Edge 3 | Smith iron ore、Chef Bag of Herbs（Nestminster 商人）、Builder wood logs |
| Rift 2 | clay、Fish Platter（Golden Forest Ernest 交釣竿後） |
| Golden Forest 4 | clay、Hops（Mushroom Farm 獾商人）、wood logs/planks、Lorenzo endgame giant death march fire tail |
| Outskirts 4 | clay/small bones、Pungent Flower（Merlin）、logs/planks、Bag of Seeds（Maggi） |
| White Whiskers 4 | logs/planks、Carrots（Maggi 交眼鏡後）、iron/copper/tin ore、Tea Bags（Merlin） |

購買與交付為不同事實，不自動算完成；跨區提示可整合「下次路過找這商人」。其他武防具、一般寶箱完整名錄依然待核。

## 7. SVG 探索圖：原創資訊架構，不複製關卡
兩層：世界區域導航（以主線/回訪關係排列，不代表地理方位）及區域地點卡片節點圖。節點位置是 UI 排版坐標，非遊戲座標；須經證據得知實際相鄰才可畫實線路段，否則用虛線表示「關聯」及文字。禁止將攻略的截圖描圖重製。
- 世界節點 region-hub（Winter's Edge / Winter Threshold）、region-golden、region-rift、region-outskirts、region-white、region-crimson、region-cauldron（終戰點）、region-hardshell（DLC）。術語、漢譯待真機確認。各節點可點、鍵盤Enter、顯示核實條目及待回訪數；區域按遊玩順序，不假造比例尺。
- 例：Golden Forest 的地點維度（不等同實際相鄰）：Mushroom Farm（Farmer）、Lake/Ernest（釣竿交付/Beggar）、Mole underground（蜂蜜換竿）、Nestminster（狩獵）、Hollow Tree（DLC救援）、Slither Scale Pit（狩獵/DLC Boss）、Abandoned Rangers Camp（DLC稀有魚）、Earth 符石位置未核→未定位清單。
- Rift：Merlin's Hut（Druid/交牌/Knight 線索/DLC Salmon）、Bogmire Forge（Maggi、Short Tongue）、bridge to right（眼鏡）、其餘待核。Outskirts：Mossbug Farm、Tomb of Old King、地下 bunker、Marlin 目擊。White：The Warren、Ice Field；Crimson：docks、arena；Hardshell：Aquarium、ship arena。
- 地圖標記類型：故事/支線/卡片/符石/獵殺/Boss/路標/商人/材料/魚/寶箱/自訂回訪。用圖形＋文字區分，不只顏色；未確認定位的資料不放偽精準 pin。
- 選點顯示可操作清單（每件一列，前置、時段、操作、來源跳轉），勾選取得/完成後同步 Roadmap 和圖鑑；地圖收藏圖層預設缺項，不可因自動移除讓使用者迷失。可顯示全部/完成、必要/額外、可完成/鎖定、日夜。
- 從 Roadmap「在地圖看」進特定 region/poi，覆蓋預設篩選確保可見；從圖鑑「獲取位置」同樣定位。手機用可捲節點圖+下方列表，提供縮放/還原、鍵盤與純列表等效操作；不依賴 hover。
- 例圖設計：以 HUB 為中心，四首訪/回訪區域與 Crimson/終戰/DLC 區分；每個節點列核實收藏數與狩獵分母。地圖與故事導航不是同一完成事實。

## 8. 資料模型與持久化
共用資料與個人進度分離。不可將 user 狀態寫入共用 JSON。穩定 ID（既有已發布 ID 優先，不擅改；別名映射）。所有外鍵檢查，未知用 null/coverage 註記，禁止假設座標。
- Region {id, names, scope, sortOrder, sourceIds}
- Poi {id, regionId, names, relativeHint, mapLayout:{x,y}|null, precision:'region'|'landmark'|'verified-link', sourceIds}, MapEdge {from,to,kind:'association'|'verified-route',sourceIds}.
- Quest {id,scope,regionId,poiIds,kind,prereqIds,steps,objectiveText,completionText,sourceIds,confidence}; RoadmapChapter/Step {id,chapterId,sortOrder,title,locationIds,trigger,prereqIds,actions,verification,warning,recovery,relatedIds,priority:'required'|'recommended'|'optional',sourceIds}.
- Collectible {id,scope,category,nameOriginal,nameZh,aliases,poiIds,acquisition,prereqIds,sourceIds,confidence,coverageGroup}; Fish 使用同模型擴充 species/spot/time/questRef（未知 null），與捕獲、交付分開。裝備類別及等級經驗證才建立；是否同套裝的多件用 relation，不能混套裝數與件數。
- Trophy {id,scope,originalName,zhCondition,requirementRefs,sourceIds}; Hunt/Boss {id,questRef,regionId,weakness,patterns,repeatable,sourceIds}; 建物 BuildingLevel {id,buildingId,level,materials[].itemId/qty,questPrereqIds}. Source {id,url,retrievedAt,platform,version,evidenceSummary}.
- coverage {scope,category,officialTotal:number|null,verifiedCount,entryCount,notes,sourceIds}。魚32且具體名錄未完成→顯示已核實 N/32、另標未核實關係；未知總分母不出百分比。不得以「已核實數/目前錄入數」冒充全量。
- UserProgress 分開：completedSteps, completedQuestIds, acquiredIds（已取得歷史）, deliveredIds, actualTrophyIds, buildingLevels, mealIds, enemyCounts, inventoryCounts（可選）, visitedPoiIds, revisitPins, currentReading, preferences；同一實體各頁使用同一 store。相同物品/任務/魚/寶箱在多處顯示一個進度。
- 推定達標僅提醒「可確認獎盃」，實際跳杯手動。回鍋「繼續」依下一個未完成必要步驟，不等於最後閱讀位置。不可將單次打Boss/完成Chapter自動視為確認全收藏。
- 持久化：按實際 repo 選 localStorage 小型資料或 IndexedDB（原子交易等）；以 game namespace + contentVersion + schemaVersion 隔離。GitHub Pages 同 origin 多遊戲需隔離，跨瀏覽器/裝置不承諾同步。儲存狀態顯示失敗且保留可匯出內容；捕獲例外、quota、安全模式。純前端不外傳紀錄。
- 每次進度變更原子寫入；撤銷只反轉該事件，在同欄位版本不符時拒絕，不覆寫其他變更。跨分頁廣播/重讀版本，持久化衝突不得默默丟資料。測試合成資料。備份 JSON 帶版本/遊戲 ID/日期/可驗證結構；匯入驗證類型、ID、版本、大小、未知欄位，預覽新增/移除/衝突，提供先下載備份、確認；失敗原資料不動。遷移保留已知與可追溯未知 ID，版本回退拒絕不相容。
- 公開站無登入/後端；無個人 PSN、工作路徑或真實紀錄入 repo。外連 URL 限 http(s)，不插入不可信 HTML，noopener noreferrer；外部被阻擋仍保留文字說明。

## 9. UI 和互動驗收
- 桌面：左小側欄/章節、主欄正文、可選當前檢查側欄；手機：主導航/章節下拉、單欄/抽屜。優先緊湊一項一列、足夠大字和點擊範圍，介面主要繁中，保留原名別名。視覺可用深藍/暖棕/米白或淺色風格，原創圖示，不模仿官方UI、素材或藝術。
- Roadmap 選中章節未完成步驟與子項預設展開；完成收合、取消後復原。可隨時閱讀其他章節，未完成不阻擋導航，警告操作之前可見。閱讀、展開、完成互相獨立；搜尋繁中/原文/別名。
- 清單預設未完成；完成即移除，保留焦點與閱讀位置，取消可在全部/完成篩選進行。切主功能清搜尋及預設篩選，同功能內操作保留條件。深連結優先顯示指定目標；查漏大類/子類一次呈現連續捲動，不分頁。空結果提示清篩選或已核實內容不足，避免誤報「全收集」。
- 收藏 Maggi spectacles→進度全站同步；塔羅8張取得但未交付時仍不可視為完成塔羅杯；DLC普通魚不阻塞全杯。
- 魚圖鑑：區域/魚名/時段、收藏及交付狀態、獎勵箱；未知名稱/位置的缺口在來源頁展示，不製造虛構魚。等名錄完整才能宣稱32全收。
- 技巧：床切日夜、從路標傳送且用 wood planks/stone 修復，及時撿素材；可用 Beastiary 看敵人弱點、依火冰電毒調整武裝與抗性，重量影響操作，背包可換裝，優先建造、料理與正確元素。不推薦未查證的固定最強 Build。
- 原創地圖可以精簡、圖層/列表同步；實際遊玩可不看地圖，全部操作均可文字完成。
- 內容錯誤來源回報方式：在來源頁列資料ID、證據與版本；更正資料保留穩定 ID。
 
## 10. Codex 實作計畫、驗收與待查
先讀適用 AGENTS.md、README、既有模組/共用契約、docs/UI_PREFERENCES.md（有才讀）。盤點是否已有共用路由、資料庫與備份，路徑未知勿硬編。建議新模組資料責任（依 repo 調整）：data/tails-of-iron-2/{regions,locations,quests,roadmap,trophies,collectibles,hunts,buildings,sources,coverage}.json；types/store/views/components 遵守既有架構。公開 asset 只放原創 UI、SVG、必要 icon；不下載遊戲截圖/影片/音樂作為站內檔案。
1. Phase 0 資料補查：PS5 33/33 重新比對，確認源名；S09對照實際遊玩每段觸發、地點及驗收，確認魔法、區域、NPC、路標、寶箱/裝備/requests；DLC 11任務/10Boss/32魚/9套服逐項核對，精確釣點和方法。不完整列 coverage、缺口，不阻塞已驗證功能；正式逐點地圖/完整圖鑑聲稱必須等核實。
2. Phase 1 schema、資料關聯、來源與驗證、遊戲命名空間持久化、路由、首頁、白金 Roadmap 及獎盃。
3. Phase 2 地圖、塔羅符石/狩獵/建造/料理、跨頁定位；回訪點，擊殺計數。
4. Phase 3 DLC Roadmap、6杯、魚圖鑑與新增收藏、完整探索查漏；無法核實項只標缺口，不能填空白行冒充完整。
5. Phase 4 響應式、無障礙、備份/匯入/撤銷/跨分頁測試、GitHub Pages 子路徑 build 測試、連結檢查；產出實作報告。不要自行推送/發布遠端（未獲外部操作授權）；提供部署方法，若 repo 有流程則沿用。
6. Phase 5 實際使用者驗收：核對遊戲最新版本（2026-12-31 後可能改版），修正來源差異與章節順序，保留進度。

必測可觀察情境：
- 獎盃實體資料共33（base27/dlc6），白金計本體26非白金；狩獵4+7+6+2=19，卡8、符石4不重複。無孤兒外鍵/ID 衝突，Scope/coverage 正確。
- 初始未完成，從 Golden Forest 地圖勾 Farmer，圖鑑/ Roadmap 即反映，刷新保留；取消後三處復原。最後一張卡取得、交 Merlin、Life 取得和實際杯為四個可分離事件。
- 通關前 Scorch 顯示前置，不能誤列已錯過；通關後未完成狩獵可立即定位；DLC 未通關可預覽但提示入口鎖定。
- DLC 完成4個稀有目擊而普通魚仍缺，顯示水族館下一步而不要求全32；6杯實際勾齊，普通魚未滿仍能全獎盃。
- 篩選只見未完成，勾後移除不跳頁首；使用全部取消，搜尋保持；切功能清除搜尋，深連結精確定位。手機與鍵盤可操作地圖標記、地點列表。
- 建造 Lv3 缺素材提示並連取得途徑；製作步驟不能無意聲稱實際完成建築或獎盃。
- 閱讀 r06 不改 r01 完成，也不改下一步；復原後自動定位未完成處。
- 存檔失敗明示；測 quota 與不可用，匯出可恢復。兩分頁同實體衝突安全處理；撤銷一次不抹去另一更新。備份匯入壞 JSON/錯遊戲/舊版本及合法檔；先預覽，確認前不改資料。
- GitHub Pages base path 含資源、導航、刷新、回上一頁及外連時間碼；無外連時核心攻略仍可用；檢查 bundle 無原作檔案、無私密資料。
- 研究缺口：本體全裝備/寶箱/路標/魔法與 DLC 精確魚清單、套裝與Boss完整名錄尚缺，影響完整探索100%與精確地圖，不阻塞白金先行。正式發布不得將未驗證 seed 假稱全量；若仍不足，報告已核實比數、阻塞欄位與實機補查步驟。

## 11. Codex 開工指令（直接交付）
請在我的既有 Game Companion repo（實際路徑由我在 Codex 選定，不要假設本機路徑）實作《Tails of Iron 2: Whiskers of Winter》PS5 Game Companion 模組。先讀本規格 TAILS_OF_IRON_2_GAME_COMPANION_SPEC.md、repo 適用 AGENTS.md、README、既有模組契約及若存在的 docs/UI_PREFERENCES.md，盤點後遵循既有架構與資料保護規定；報告缺檔。
目標為一輪遊玩白金27杯＋Blood & Brine免費通關後擴充6杯，以及可選的全收藏探索控制台。使用繁中、原文對照、故事分段 Roadmap、順路收藏提示、原創SVG關係地圖及區域清單，一致的進度資料、多頁同步，區域狩獵、Boss、重建/素材、擊殺、魚圖鑑與來源缺口。採 GitHub Pages 靜態相容方案，外連有證據的攻略/影片/圖片頁，不下載內嵌遊戲原作資源，不重製關卡。先補查規格標記缺口，完成所有已核實內容，完整名錄未證實則明確標示並可部分交付；不可編造或用假資料充數。
依 Phase 0–4 執行研究、資料建模、功能開發、測試、修正及本地 build，既有發布ID、使用者進度及其他遊戲模組不得破壞。完全符合既有架構並保護進度；公開部署或推送若未授權先回報。獨立交付驗收報告：實際變更、可啟動方式、各功能測試、33杯/19狩獵/8卡/4符石與DLC覆蓋率、缺口與後續實機驗證路徑。不可將靜態示意或未核實資料冒稱完成。
