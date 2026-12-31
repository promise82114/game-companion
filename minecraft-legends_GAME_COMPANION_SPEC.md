# Minecraft Legends｜PS5 Game Companion 完整規格
版本 1.0 · 研究查閱基準 2026-12-31（台灣時間） · 交付 Codex，非已實作網站

## 0. 範圍及決策
- PS5 原生獎盃組；本體 31（含白金）、Holiday 2023 Update 10，共 41；銅 24、銀 11、金 5、白金 1。[S01–02] 免費更新不是須購買的 DLC。另有 9 個免費 Lost Legends，獨立選玩，不列入 41 分母。[S05,S15]
- 目標白金優先、兼顧免費更新 100%；完整劇透。保留三個戰役周目：Storied 新手收集、Legendary 挑戰、Custom 特殊條件。多人是獨立分支，**實際應在開始前先測連線**。Lost Legends 不阻塞任何獎盃。
- 三周目是可靠性與學習成本取捨，而非遊戲強制最低次數。不將第二周目改為 Lost Legends；高難獎盃要求完整正式戰役。若擔心需多打，可採一周目直接 Legendary、第二個自訂世界收集，但不作預設。
- GitHub Pages 公開靜態站；繁中為主，英文名稱對照；無登入、無後端、無付費 API、無遊戲資料大圖或影片下載內嵌。外連來源、影片、圖片；文字足以獨立操作。不得重製遊戲原始地圖、美術或介面。世界隨機生成，沒有固定座標。可畫原創抽象戰術圖。
- 既有 repo 路徑、框架、UI 規範未提供，開工後確認，不能假裝已讀。預設 Vue 3 + TS + Vite，沿用現有 Game Companion 模組契約。
- 官方 2024 年 1 月宣告停止製作新內容，不等於關閉連線；2026-12-31 實際配對及商城可用性未測。[S05] 不保證多人可解。
- 本文件為研究與產品／工程交付。資料狀態：41/41 PS5 獎盃名稱、級別、目標已核對；所有 41 有路線歸屬及解法；並非 41 項 PS5 實機驗證。各表中文名稱為工作用翻譯。資料等級：A=PS5 名錄或官方；B=多攻略支持或可靠攻略；C=單一跨平台回報／合理戰術；U=待核實。數字與條件以遊戲當前 PS5 選單為準。

## 1. 遊玩成本與路線選擇
預估為規劃區間（非計時實測），隨地圖、操作和連線變動：
| 階段 | 建議時間 | 主目標 |
|---|---:|---|
| P0 多人預檢 | 15–45 分，配對等待另計 | 先判斷能否白金，找一名朋友 |
| P1 Storied | 10–16 小時 | 25 本體非白金、6 更新獎盃（清理不足可延至 P3） |
| P2 Legendary | 12–20 小時 | Legendary Hero |
| P3 Custom | 1–3 小時，視設定而定 | 2 自訂通關杯，補漏 |
| M 多人 | 1.5–4 小時，配對無上限 | 4 本體＋2 更新 |
| L Lost Legends | 自選，逐項記錄 | 9 挑戰／外觀，不計入獎盃 |
估計總遊玩 25–43 小時，不含無法預估的候房、重開、選玩挑戰。源 S07 的 Xbox 全成就參考約 27–33h；此處三輪策略增加學習／清理時間。多人若無法解，可改「單人畢業」自訂目標，但不能稱白金。P1/P2/P3 是獨立戰役，不跨世界加總獎盃計數。P1 25 + P2 1 + M 4 = 30 本體非白金，白金另 1；P1 6 + P3 2 + M 2 = 10 更新。

## 2. PS5 獎盃資料母表（完整）
來源 S01/S02 核對 PS5 順序、名稱、獎盃級別。用 t01–t41 作穩定 ID；獎盃條件以中文自主改寫。每列最後兩欄為實際操作單元、額外花費粗估（通常可順路，勿加總作總時數）。B=銅、S=銀、G=金、P=白金。所有條件 A，解法另見各單元的證據。模式欄是主路線，不代表所有其他模式皆無效。
| ID | 英文名稱 | 級 | 目標 | 首選單元／模式 | 額外時間估計 |
|---|---|---|---|---|---|
| t01 | True Legend | P | 本體其他 30 杯全得 | END／PSN | 自動 |
| t02 | With Light Comes Hope | B | 摧毀 Night Beacon 基地 | P1-02 | 主線 |
| t03 | Became the Hunted | S | 擊倒 The Beast | P1-08 | 主線 |
| t04 | Broken | S | 擊倒 The Unbreakable | P1-08 | 主線 |
| t05 | More Than It Could Chew | S | 擊倒 The Devourer | P1-08 | 主線 |
| t06 | Defender of the Overworld | G | 擊倒 The Great Hog | P1-09 | 主線 |
| t07 | Riding in Style | B | 同世界騎乘所有不同坐騎 | P1-03 | 20–60 分 |
| t08 | Variety is the Spice of Life | S | 同世界在命運之井建造所有不同改良 | P1-07 | 30–90 分 |
| t09 | Working Together | B | 遊玩合作遊戲 | M-01 | 5–10 分 |
| t10 | I Can See My Village From Here | B | 同世界彈跳蘑菇增益共 20 分鐘 | P1-03 | 最多 20 分 |
| t11 | Legendary Hero | G | 傳奇難度戰役通關 | P2-06 | 整輪 |
| t12 | Bulldozer | G | 7 分鐘內摧毀一座基地（嚴格小於） | P1-04 | 5–15 分 |
| t13 | Wheeeeeeeeeee! | B | 大嘴鳥或甲蟲連續滑翔 30 秒 | P1-03 | 5–15 分 |
| t14 | Resource Reinforcements | B | 同世界開 5 悅靈寶箱 | P1-03 | 10–30 分 |
| t15 | The Way of the Sword | B | Versus 用劍最後一擊擊殺另一玩家 | M-02 | 變動，公開配對 |
| t16 | Soothe the Scars | S | 同世界淨化 20,000 地獄石格 | P1-06 | 20–60 分 |
| t17 | No Time for Swine | S | 同世界擊倒 1,000 豬布林 | P1-06 | 順路 |
| t18 | Are These Made of Nether Wart? | S | 同世界摧毀 250 豬布林建築 | P1-06 | 順路至 60 分 |
| t19 | Nailbiter | G | Versus 勝利時己方 HQ 血量嚴格低於 10% | M-04 | 15–30 分／人 |
| t20 | Ridin’ the Grain Train | B | 同世界速度小麥增益共 2 分鐘 | P1-03 | 2–5 分 |
| t21 | Excitable New Friends | B | 與苦力怕結盟 | P1-05 | 事件 |
| t22 | Unnatural Aim | B | 與骷髏結盟 | P1-05 | 事件 |
| t23 | They REALLY Like That Flower | B | 與殭屍結盟 | P1-05 | 事件 |
| t24 | Impressive Gifts | B | 完成教學 | P1-01 | 5–15 分 |
| t25 | Bringing Out the Big Blocks | S | 三座 Host Towers 互在攻擊範圍內 | P1-07 | 15–45 分 |
| t26 | All-Star Cast | S | 同世界取得四大 Firsts | P1-07 | 30–60 分 |
| t27 | Bounty of the Overworld | B | 同世界採木 1000、石 1000、鐵煤紅石鑽石各 125 | P1-03/07 | 順路 |
| t28 | Feed the Flames | B | Versus 30 分鐘內累積取得青金石 2400 | M-03 | 30 分／次 |
| t29 | Banner Expert | B | 同世界旗幟視角下指令 25 次 | P1-02/05 | 順路 |
| t30 | One Boom at a Time | B | 同世界旗幟視角給苦力怕個別指令 10 次 | P1-05 | 5 分 |
| t31 | Full Force | G | 一次向至少 80 名部隊下令 | P1-07 | 15–30 分 |
| t32 | Petting Zoo | B | 同世界摸遍各種動物 | P1-01/03 | 10–30 分 |
| t33 | Witchy Business | B | 同世界召喚女巫 50 次（個體數） | P1-05/07，P3 補救 | 5–20 分 |
| t34 | Cauldron Connoisseur | B | 同世界建造 10 座大鍋 | P1-07，P3 補救 | 5–15 分 |
| t35 | Not A Fan | B | 同世界摧毀 Air Chopper 10 座 | P1-06 | 順路／補刷 |
| t36 | Quiet the Clanging | B | 同世界擊倒 Clanger 10 隻 | P1-06 | 順路／補刷 |
| t37 | Amphibian | B | 同世界騎青蛙游泳累積 10 分鐘 | P1-03 | 10 分 |
| t38 | The Best Defense is... No Defense | B | 至少 2 玩家，自訂 Versus 禁牆及門，獲勝 | M-05 | 5–15 分／人 |
| t39 | Head Start | B | 至少 2 玩家，自訂 Versus 解鎖科技且至少兩種初始資源設 9999，獲勝 | M-05 | 同場候選 |
| t40 | When Pig(lins) Fly | S | 自訂戰役擊退設定至少 200%，通關 | P3-03 | 整輪 |
| t41 | Elytra Envy | S | 自訂戰役重力 ≤60% 且 High Jump，通關 | P3-03 | 同輪 |
注意：No Time for Swine 是數量杯，並不是某個首領；不是必然劇情杯。PS5 名錄與 Steam 有描述差異的報告（t35/t36），以 PS5 為準。t07 原本四坐騎；更新後是否必須第五青蛙未獨立核實，保險做五種，不能將四種自動認定跳盃。

## 3. P0：連線可行性先決
P0-01 更新遊戲到可用最新版，確認遊戲中有 Custom、青蛙及女巫，開啟 PS5 獎盃組確認 41。若剛入遊戲先玩教學。
P0-02 PS Plus 為 PS 線上多人必要條件；跨平台需連結 Microsoft 帳號（S17），同平台先用原生好友；不記錄登入資料。PS5 1 本機玩家，不能假設同機雙人。測試 Campaign 邀請、Private Versus、Public Versus 能否進入。公開場等候 10–15 分可先退回主線，另約時間；不將等待視作完成。記錄測試日期、房間類型、實際人數、成功與錯誤。
P0-03 首先嘗試 t15；見 M-02。若公開配對一直失敗，把白金狀態設為「多人待解」（衍生顯示、非獎盃第三狀態），仍可玩單人，不強制開第三輪。

## 4. P1 Storied 主世界：事件式 Roadmap
地圖／基地動態生成。步驟應可自由切換，行動事件如防守及結盟可插隊；每條含觸發、操作、完成、離開檢查、補救。S03,S06–S09,S11–S13 作主要證據。

### P1-01 教學與動物（開始時）
- 新建正常 Campaign，Storied，不跳第一次教學；練採集、建築、召喚、移動及指揮。第一個村莊事件前可在 Well of Fate 周圍走幾圈摸動物（互動後出現愛心才記錄），先湊 10 種；黑貓在村莊，守住第一村後找不到就傳送另一村。不要把坐騎算進動物。
- 成功：t24 跳盃、能呼叫部隊，動物清單按實際摸到勾選。漏教學重開短教學；若最終井遭破壞動物不好找，在新 Storied 開局短補漏；11 種必須同世界。t32。
### P1-02 前傳、防守、Night Beacon
- 依任務引導保村、建木牆／塔／Carpenter Hut，井邊開採鐵改良。先練旗幟視角指定目標和不同兵種；累計 25 次有效指令。集結部隊破夜間信標傳送門。
- 成功：t02、t29（未達 25 可續）。在進入自由戰役前先存好木石，熟悉地圖和傳送。時間推進後夜晚可能有襲擊，查攻略時用 Save & Leave，不以暫停畫面保證凍結。
### P1-03 探索循環
- 看地圖問號，依 biome 找坐騎／Firsts／塔／悅靈寶箱；先騎全部 5 種（含青蛙保險），寶箱開 5 個。進度一定分世界。
- 甲蟲或鳥到 Jagged Peaks 高峰往低地跳下，持續按滑翔，避開地面／樹，連續 30 秒，著地核對 t13。失敗找更高落差。
- 蘑菇觸碰後維持增益；可站在蘑菇上讓增益反覆刷新，觀察狀態持續至 20 分鐘（S03）；速度小麥累積 2 分鐘。青蛙到深水持續游動 10 分鐘，非在岸上待機。
- 採集六種資源，先建對應 Gathering Improvement，別因容量滿停收，消耗後繼續。採集量不等於現有庫存。摸剩下動物。
- 完成：t07/t10/t13/t14/t20/t27/t32/t37；未跳盃不要以估計紀錄標成已得。補救：回原世界繼續，若生成異常再用短新世界完整重做同世界條件。
### P1-04 第一座小基地：保留速拆機會
- 第一或其他低級 Hunt 基地優先挑戰 Bulldozer。先在外圍備足 lapis、Cobblestone Golem 和召喚點；抵達後用旗幟視角瞄準門／傳送門，別被無關敵人拖延，持續補兵，英雄清場。
- 手動計時以正式接戰前為保守起點，7 分鐘內摧毀傳送門。計時起算的精確遊戲內規則 U，不保證玩家秒錶等同內部計時。t12 跳盃即成功；超時不要消滅所有其他小基地，換一座，必要時新 Storied。
- 本階段可快速打門；其他基地反過來先拆外圍設施，以累積 t18。
### P1-05 結盟與女巫
- 地圖顯示生物家園受襲時，依當前事件優先前往；救出囚禁的盟友，防守家園，完成附近敵方基地目標，確認結盟事件。骷髏、殭屍、苦力怕各自有獎盃 t22/23/21。
- 苦力怕事件時用 Banner View 選個別單位單次指令，不用整群長按；重複 10 次有效命令，配合 t29。可按單位逐個補，若數量不夠重新召喚；不要求一定是 10 個不同個體。
- 新版本村莊有 Witch Hut；擊退該村豬布林襲擊後建立信任，前往屋旁召喚女巫。累計 50 隻；在戰鬥中自然消耗、擴容量後再召喚。舊更新前存檔可能沒有女巫屋，須新世界。P3 可用自由放置補救。[S12]
- 成功：結盟獎盃逐一核對，Witchy Business 不以已解鎖女巫屋代替 50。
### P1-06 常態攻城／數量追蹤
- 地圖根據敵族與難度挑基地；先攻外圍哨站、拆資源建築及防禦，再打傳送門；每處確認有無扇形 Air Chopper（風扇）及 Clanger（擊鼓／鈸類暈眩敵），目標優先擊破。Air Chopper 存在基地內、可擊退一般部隊；Firsts 較適合承壓。[S11]
- 開 Cure Netherrack 改良，從正常土地邊緣鋪淨化區，讓多個悅靈工作；擴張建築區並採集淨化後資源。t16 20,000 格，工具不自行估算每塊實際格數；可人工粗記，最終以 PSN 為準。
- 累計 t17 1000、t18 250、t35 10、t36 10。打掉傳送門可能使基地消失，**消滅最後一批基地／最後勢力前顯示缺項警告**。已完成前不要只 rush portal。在原世界缺怪或設施時，新開 Storied 或 P3 輔助設定再整個世界重新做該杯；不能加總不同世界。
### P1-07 全改良、Firsts、塔、80 大軍
- 首次發現 First 解鎖 Wake the Firsts，回井建造，再回問號支付物資；4 個都醒來 t26。先 Stone、Brick 有助攻城與防護。
- 找至少三座 Host Tower（同種類也有成功跨平台經驗 S09），建 Collect Power Towers 後回收；帶資材在同一平整地點緊密部署三座，相互射程覆蓋，建完確認 t25。不是三座普通箭塔。
- 依資料表建齊 15 種基本改良，建好後先別拆，兩種 Flames 都要；如空間不夠拆掉**重複項**並留每種一座。同時存在是 S13 的保守策略。新版條件可能含增補改良，若不跳查 PS5 選單及新版資料。
- Full Force：先增加 Banner 容量；S03 建議五座 Banner（實際容量 HUD 確認），再增加 Flames 容量，集結召喚兵與村莊 Warriors／生物，直到旗幟實際顯示至少 80；在 Banner View 選全軍一次下令，t31。80 是單次，不是累積。
- 在平地累建 10 Cauldrons，資源夠才建，待建成再拆重建（跨平台補救路線，PS5 若不觸發改同時造 10）。大鍋的用途是提升附近盟友輸出。t34。女巫不足續 P1-05。
### P1-08 三族與首領（順序隨世界調整）
- Hunt：基地偏開放、敵軍多，Cobblestone 攻建築，Plank／Skeleton 清雜兵，Firsts 扛壓，避免陷入圍攻。清除 Hunt 相關基地後對應 The Beast；留意其進攻村莊的提示，先抵達、布塔／Host Towers、部隊分散並補兵，集中擊倒後 t03。
- Spore：高差、毒區，甲蟲偵察、斜坡讓兵能達到高處；Mossy 治療、Skeleton 遠程、紅石發射器掃關鍵防禦。The Devourer 出現後沿可走道路上層，利用可安全部署的地方補兵，旗幟指定首領，避免站毒區；t05。
- Bastion：多層城牆與火力密集，優先解除威脅塔、使用 Creeper／Stone First 攻城，或遠端紅石發射器配射程加成。The Unbreakable：保持遠程火力、繞避危險正面攻擊、靠淨化區及補兵點持續輸出；t04。
- 這三場順序不鎖死；每打完一勢力確認首領與該勢力限定敵／建築缺項。戰術屬 S03/S08 的實用概括，不宣稱某種固定攻擊週期。
### P1-09 最終首領
- 三勢力清除後 Great Hog 最終事件出現在命運之井區域；先儲存資源、建 Wellhouse 及前線防守，召回軍隊、攻破入口，用 Banner View 集火 Boss；戰損後在淨化區召喚殭屍／苦力怕及其他適合兵種。t06。
- 通關前檢查 t12/17/18/35/36 已得或已安排補救，避免全敵方消失後無法刷。通關並不保證所有敵可重生。
### P1-10 通關後查漏
- S03 指出可回載原世界，先補坐騎／收集／資源／增益與改良；若井損壞、地圖目標消失，另新開短世界。顯示 25 個本體非白金 P1 杯及 6 更新杯；未得的移至下一輪候選，但保留 PSN 未取得。手動檢查 t01 尚不應已取得除非其餘皆取得。

## 5. P2 Legendary 正式挑戰
獨立世界，從 New Story 選 Legendary，**全程不得降低或更改難度**，不靠最後換難度或加入別人末王存檔。S07/S16 支持教學已有可跳過，前傳仍必須打；另一攻略措辭要求教學在同世界，保守可不跳。合作進度資格與斷線恢復有不一致報告；預設自己主機單人全程。舊遊戲版本與更新版本的難度差異須留意。
| ID | 觸發／操作 | 完成與退路 |
|---|---|---|
| P2-01 | 建世界截記 Legendary、先完成引導；在前傳腳本尚未進入動態夜襲時先探索、獲坐騎、佈村莊 | t11 資格提醒；若更改難度，不承諾仍有效，另開新世界 |
| P2-02 | 找資源、初始魔像，先建鐵、Wake Firsts、煤／紅石／鑽石與 Cure；優先 Stone／Brick；先拆低級哨站補金、prismarine | 能建立可反覆補兵的經濟；金不足拆採礦設備，村莊箱補 lapis |
| P2-03 | 先保三個資源／傳送核心村，木牆與塔→Carpenter Hut→Masonry，射程／攻速依情況加；看夜襲預告優先救生物家園及核心村 | 能維持主要資源來源；非核心村落陷可待後續重建，不為全地圖完美而拖慢戰役 |
| P2-04 | 依小到大打基地；可先清最小 Hunt 再 Spore 初級以開資源與進階科技；對應 P1-05 解鎖強兵，擴 Banner / Flames；優先使用 Firsts | 有混合兵、治療、攻城與至少一個安全前線 |
| P2-05 | 三勢力依配置逐個攻破，參照 P1-08；對 Bastion 用下列遠砲法、Spore 用可走斜坡與遠程、Hunt 防海量敵；不要為已有獎盃浪費時間 | 三個 Boss 實際倒下；村落警報優先處理，失敗補兵重來，不調難度 |
| P2-06 | Great Hog：先建立前線 Wellhouse，清入口，利用村莊 Warriors 成軍及可補兵地面持續集火 | t11 和 t06 核對；若未跳，查難度改動／連線紀錄，無可靠補救則重打一輪 |

### 高難攻城偷吃步：紅石發射器
S08 的完整遠程炮攻略支持：三座 Launcher 各需 100 Redstone，Observation Post 需 200 Diamond（攻略版本，PS5 實際成本以建造 UI 為準）。提早將儲存量升到至少 300 紅石、200 鑽石；木石等其他成本另備。在敵方塔射程外從乾淨地淨化開立前線土地；以熔岩溝或地形隔敵，建三炮＋觀測站＋維修小屋；先擺少量防守塔及 Skeleton，保護設施而不是突入敵軍。手動操作炮瞄準傳送門，交替發射、冷卻期間補防守，威脅到炮時先拆敵塔。確定戰勝後主動拆炮及觀測站回收可退資材，再搬下一處；被打爆可能損失昂貴資材。不要承諾特定傷害或完全退款，檢查遊戲顯示。此法在第一周目可練習，第二輪主要省兵損。
原創 SVG 戰術圖：敵門、射程圈、地獄石、淨化區、三炮、觀測站、修理小屋、骷髏防線、撤退方向；不標固定遊戲座標／精確比例。
其他技巧：官方 S06 提供在樹／石柱頂建 Wellhouse 再採掉下方地形使其浮空，藉傳送抵達，帶滑翔坐騎離開（版本相容性需實機）。Firsts 倒下後通常能在友方據點重新召回，不要再付第一次喚醒費。村莊箱比單純打小怪快補 lapis；開 shared chest 減少巡迴。優先選合適目標，不把所有兵一股腦分派。遊戲沒有 RPG 等級刷取，不設虛構練級頁。

## 6. P3 Custom 戰役：兩個物理設定獎盃
跨平台已有兩杯同時取得的回報 S10；PS5 同場未實測，但條件無矛盾，保留兩輪補救。自訂戰役通常跳過前傳。不要拿 Custom 的結果當 Legendary 證據。
| 設定路徑（英名參考） | 推薦 | 意義 |
|---|---|---|
| World > Gravity > Global Gravity | 50% | t41 必須 ≤60% |
| World > Knockback > Player Knockback | 250% | t40 必須 ≥200% |
| Player > Bonuses > High Jump | ON | t41 必需 |
| Player > Bonuses > Invulnerability | ON | 降低戰損；跨平台案例 |
| Player > Modifiers > Player Damage | 500% | 快速輸出 |
| Resources > Starting Resources | 每類約 3000 或最大 | 資源起步；以 UI 範圍為準 |
| Player Tools > Tech Tree > Unlock All | ON | 省科技解鎖 |
| Piglins > Modifiers | 最低（例如 10%） | 弱化敵軍；不混淆特殊 Knockback |
| Piglins > Invasion Settings | Slow、Low | 降低襲擊 |
| 各 Horde 基地數 | 各 1（按選項） | 減少攻城輪次 |
| Simple World Size | 70% 可選 | 縮短探索；非必要，PS5 合併相容性待測 |
| Mob/Structure Build Cost | 降低或 0（可選） | 補漏便利；PS5 相容性待測 |
| Witch Hut Placement | Free Form（有需要才開） | P1 女巫補漏 |
P3-01 建立新 Custom Campaign 前逐項核對三個必需參數，保存設定快照及來源等級；網站可檢查門檻但不寫入遊戲。建議優先採 S10 已回報組合，不隨意套用未驗證額外設定。若設定沿用上次 Versus，不得誤用；不要改用全局 Resistance 當 Player Knockback。
P3-02 開始後集中清各族最小基地和首領、Great Hog；順便補 P1 漏掉 t33/t34/t08 等（跨平台證據，不保證 PS5）。女巫屋 Free Form 可在 combat melodies 選建築，Unlock All 後造足夠 Large Flames，再由 Witch Hut 召喚滿 50。[S12] 大鍋、改良以同世界實際建造，別只勾清單。
P3-03 最終 Boss 倒下時檢查 t40/t41 兩杯是否同時取得；若只有一個，核對設定截記；必要時只保留缺杯必要設定重開，不聲稱已保證合併。若兩杯都未得查 Custom 非正式戰役、版本、是否打完、設定是否保存。切勿自動勾杯。
P3-04 另行短補漏世界（非必需第四輪完整戰役），可從 P1 缺項連入；重做同世界條件全部數量，不移植計數。

## 7. M 多人：房間資格與互助腳本
| 獎盃 | 公開 | 私人標準 Versus | Custom Versus | 最少實際需要 |
|---|---|---|---|---|
| t09 | 不適用 | 不適用 | 不依賴 | 戰役 Co-op 2 人 |
| t15 | 優先、PS攻略明示 | PS 與 Xbox 攻略均回報失敗；勿當保證 | 未證實 | 至少對立玩家；Xbox 指南標 4 玩家公開門檻，PS5 實際開場人數 U |
| t19 | 可，難 | PS 指南建議朋友；Xbox 私房 1v1 成功 | U | 建議 2 人 |
| t28 | 可 | Xbox 私房 1v1 成功，PS 攻略描述標準 Versus | U | 建議 2 人 |
| t38/t39 | 標準房不符 | 普通私人房不符 | 必須，至少 2 真人 | 2 人 |
證據 S03,S07,S17。沒有本機分割畫面。PS Plus 需求已官方確認，實際 PS5 公開房開場人數、私房更新後變動、跨平台邀請、伺服器狀態未實機核對。
- M-01：建立標準戰役邀請朋友進入，兩人實際載入地圖確認 Working Together；沒跳先換主持者、重新加入，不用打完整故事。
- M-02：先進標準公開 Versus，尋找另一陣營玩家；使用英雄劍造成最後一擊，勿由塔／兵收尾。Regal Tiger 可追擊，若對手死亡卻沒跳先確定最後一擊。正常公平對戰；不騷擾不配合玩家。可先與同意的朋友約同時配對，但敵對隊與配對成功非保證。實在無人改期，不捏造單人方案。
- M-03：標準私房 1v1，彼此同意 30 分鐘不互攻。開始計時前先熟悉科技，進場即採木石／打豬布林與設施賺 Lapis 和 Prismarine，建 Lapis Flags、Allay Storage／Banner／Flames，持續花 Lapis 召喚以避免達容量，回收附近掉落。2400 是總取得非現有；全程平均至少 80/min。每 5 分可檢視手記估算（400、800、1200、1600、2000、2400），非遊戲遙測；若先達成就確認 PSN，可再接 M-04，若沒跳不靠網站自動推斷。
- M-04：A 先拿 Nailbiter，B 協助。兩方不建會自動傷及對方或修復 HQ 的設施。先準備 A 的攻城部隊與 B 的 HQ 殘血，撤離所有可能提早結束比賽的兵。B 再讓 A HQ 維持約 5–8%，撤兵；A 在己方仍低於 10% 時摧毀 B HQ。注意可能回血與第三方豬布林。A 若先被打爆或血回 10% 以上，重開；交換角色另打一場。若 t28 尚欠，先完成資源收集再終結。每局一個勝者，不能雙方同時獲勝。
- M-05：新 Custom Versus，邀對方至少 2 玩家進場。確保 Walls 和 Gates 均 disabled、科技 Unlock All、兩種或更多 Starting Resources 各 9999（不是只改 Max Resources）；例如木石各 9999。開場前核對截記。允許 A 摧毀 B HQ，勝利後檢查 t38/t39。兩項邏輯相容但 PS 同局案例未獨立證實；若只得一杯按缺杯條件單獨新局。交換角色再打一場。不要假定投降或斷線算勝利。
- 房間紀錄：模式、設定快照、當前 A/B（匿名代號）、己方／敵方 HQ%、Lapis 估計、經過時間、對戰結果、各杯是否實際跳、備註。每局獨立，不要求玩家精確輸入每次收集。不建配對外掛、不收 PSN 帳密。

## 8. 收集／資源／戰術圖鑑
此章為可直接轉資料的行列，不要求下載遊戲圖片。所有 ID 可前綴 ml.；引用到同一項，進度須共用。收集名單分母：坐騎 5（原版 4＋青蛙）、Firsts 4、動物 11（社群）、塔類 3（不是整張世界塔數）、改良基礎 15（初期版本攻略，最新版完整性待核對）、同世界採集杯資源 6、資源圖鑑 13 種含三種塔核心、Lost Legends 9。地圖採生態區索引與自用標記，不製作固定世界地圖。

### 8.1 坐騎／探索（S06,S11,S18）
| ID | 英名／暫譯 | 優先尋找位置 | 特性與操作 |
|---|---|---|---|
| mount.horse | Horse／馬 | 初始，友方據點 | 標準移動 |
| mount.beak | Big Beak／大嘴鳥 | Jagged Peaks | 長滑翔，t13 |
| mount.beetle | Brilliant Beetle／甲蟲 | Jungle | 可攀壁滑翔，t13 |
| mount.tiger | Regal Tiger／皇家虎 | Dry Savanna | 地面移動迅速，刷路線 |
| mount.frog | Fearless Frog／青蛙 | Swamp、沿河 | 高跳、水中快速，t37 |
各自去問號處靠近互動換乘，實際騎過才確認。已解鎖通常可在村附近換。不同攻略描述部分 biome 有差異，上表為優先搜尋而非唯一生成地；不採攻略作者單一世界的方位。t07 需核對更新後青蛙是否必要，保險選 5/5。

### 8.2 Firsts（S14，多來源一致除少數回憶誤差）
先發現一具遺骸，建 Wake the Firsts（100 Stone +100 Prismarine），回遺骸付費。總喚醒費 400 Gold + 500 Stone +500 Wood +125 Iron +125 Coal。擴容量避免不足。
| ID | 名稱 | Biome | 喚醒成本 | 戰場職能 |
|---|---|---|---|---|
| first.stone | First of Stone | Meadow | 100金＋500石 | 投巨石、攻建築 |
| first.oak | First of Oak | Badlands | 100金＋500木 | 遠程火力 |
| first.brick | First of Brick | Dry Savanna | 100金＋125鐵 | 護盾支援 |
| first.diorite | First of Diorite | Jagged Peaks | 100金＋125煤 | 召喚魔像補充部隊 |
死後回友方據點查找，不需初次支付費用；區分「曾喚醒」及當前是否跟隨，後者非收集完成條件。t26 關聯全四。

### 8.3 Host Towers（S06,S09,S08）
| ID | 種類 | 用途 |
|---|---|---|
| tower.blast | Blast Tower | 爆破傷害 |
| tower.frost | Frost Tower | 凍結敵群 |
| tower.stun | Stun Tower | 擾亂／暈眩 |
問號探索、Collect Power Towers 改良、靠近回收後部署。不同種類分別使用煤／鑽石／紅石等特殊材料；S08 回報三種各準備 100 對應資源，確切類型映射及回收／建造成本以 PS5 選單再補。可查錄「已回收幾座」及本次部署，以三座相互攻擊半徑重疊為 t25 操作，不固定世界總塔數、無需收齊每個生成位置。建築類型欄不等於唯一物件取得。

### 8.4 動物 Petting Zoo（S19，11 種跨平台玩家回報）
| ID | 英名／暫譯 | 搜尋 |
|---|---|---|
| pet.badger | Badger／獾 | 井周圍 |
| pet.chicken | Chicken／雞 | 井周圍 |
| pet.fox | Fox／狐狸 | 井周圍、雪區 |
| pet.llama | Llama／羊駝 | 井周圍、乾燥區 |
| pet.marmot | Marmot／土撥鼠 | 井周圍 |
| pet.ocelot | Ocelot／豹貓 | 井周圍、森林 |
| pet.pig | Pig／豬 | 井周圍 |
| pet.rabbit | Rabbit／兔 | 井周圍、乾燥區 |
| pet.turtle | Turtle／龜 | 井周圍、沼澤 |
| pet.wolf | Wolf／狼 | 井周圍、雪區 |
| pet.cat | Cat／黑貓 | 村莊；第一村沒有就到其他村 |
新 Storied 世界開局最有效率，互動顯示愛心才完成。井已被攻破或 Custom 禁用某設定可能不生成動物／貓，不宣稱保證。進度 11/11 只是預期達標；若無杯回查重複摸過並重新確認。

### 8.5 井改良（S13 基礎清單）
初期攻略 15 種同時完成，非官方更新後新版本承諾。使用 cost 欄拆原子資源；以下不含自訂折扣。
| ID | Improvement | Stone | Prismarine | 其他 | 用途 |
|---|---|---:|---:|---|---|
| imp.iron | Gather Iron |100|100|—|開鐵 |
| imp.coal | Gather Coal |100|100|—|開煤 |
| imp.redstone | Gather Redstone |100|100|—|開紅石 |
| imp.diamond | Gather Diamond |100|100|—|開鑽石 |
| imp.cure | Cure Netherrack |100|100|—|淨化 |
| imp.storage | Allay Storage |100|100|金10|資源容量 |
| imp.allays | Abundant Allays |100|50|金10|採建悅靈 |
| imp.banner | Banner |100|100|金25|指揮容量 |
| imp.flames | Flames of Creation |200|200|金25|召喚容量 |
| imp.largeflames | Large Flames of Creation |400|400|金100|大容量 |
| imp.firsts | Wake the Firsts |100|100|—|初始魔像 |
| imp.shared | Shared Village Chests |100|100|四礦各25|村箱共享 |
| imp.towers | Collect Power Towers |100|100|—|回收塔 |
| imp.carpentry | Expert Carpentry |200|200|金50|維修強化 |
| imp.mason | Expert Mason |200|200|金50|石化強化 |
上表逐列合加為 2100 Stone、2050 Prismarine、270 Gold、四種礦各 25；來源正文另報不同總數（2150 Prismarine、370 Gold），不照抄矛盾總計，採逐列值作暫估並附差異警示。實際以遊戲 UI 核對。若 t08 不跳，先確認所有 15 均已建成且同時存在、前置已解鎖，再查新版專屬改良。可額外建重複 Banner/Flames，計算「曾建過」和「現存數」，不要用歷史建造代替同時存在的驗收。

### 8.6 資源／生態索引（S06,S20）
| ID | 名稱 | 來源／地形 | 常用 |
|---|---|---|---|
| res.wood | Wood 木 | 樹木，多生態區 | 基礎建築、魔像 |
| res.stone | Stone 石 | 石堆、地面 | 改良、魔像 |
| res.iron | Iron 鐵 | Forest、Dry Savanna | Mossy/Grindstone、Masonry |
| res.coal | Coal 煤 | Meadow、Badlands | Creeper、爆炸防禦 |
| res.redstone | Redstone 紅石 | Jungle、部分 Swamp（來源有差異） | 發射器、戰鼓、殭屍 |
| res.diamond | Diamond 鑽石 | Tundra、Jagged Peaks | 骷髏、射程支援 |
| res.lapis | Lapis 青金石 | 豬布林、村箱；Versus Flags | 召喚 |
| res.prismarine | Prismarine 海磷石 | 敵方建築、部分寶箱 | 井改良 |
| res.gold | Gold 金 | Campaign 敵方據點、礦設施／淨化後地面 | Firsts、升級 |
| res.key | Piglin Key 豬布林鑰匙 | 擊倒豬布林，強者掉落機會較大 | 敵方寶箱 |
| res.blastcore | Blast Tower Core | 回收對應塔 | 特殊塔部署 |
| res.frostcore | Frost Tower Core | 回收對應塔 | 同上 |
| res.stuncore | Stun Tower Core | 回收對應塔 | 同上 |
資源前六與 t27 綁定門檻 1000/1000/125/125/125/125。礦需開對應井改良；提高礦容量需相關改良，其他庫存靠 Allay Storage（鍵、塔核心例外）。地圖生態篩選原始名稱：Fatelands、Forests、Dry Savanna、Meadow、Badlands、Jungle、Swamp、Tundra、Jagged Peaks。標籤為導航，不代表所有生物或物品只能在此生成。悅靈箱 5 是獎盃需求，不是總量；可用「箱 #1...#5」與自由新增備忘，而非預造固定位置。

### 8.7 兵種／建築戰術資料
| ID | 兵種 | 定位 | 使用時機 |
|---|---|---|---|
| unit.plank | Plank Golem | 遠程對怪 | 初期護衛 |
| unit.cobble | Cobblestone Golem | 攻建築 | 前期速拆 |
| unit.grindstone | Grindstone Golem | 控制／衝擊敵群 | 避免被怪包圍 |
| unit.mossy | Mossy Golem | 恢復與支援 | 高難續戰 |
| unit.skeleton | Skeleton | 遠距輸出 | 城防／遠程壓制 |
| unit.zombie | Zombie | 近戰耐久 | 正面持續作戰 |
| unit.creeper | Creeper | 一次性爆破 | 門、防禦／門戶 |
| unit.warrior | Warrior | 村民戰士 | 後期成軍，Full Force／Boss |
| unit.witch | Witch | 投藥支援攻擊 | 有大鍋 buff 時 |
四 Firsts 直接連既有 ID。常用建築：Wall + Gate（阻隔）、Arrow／Scatter Tower（輸出）、Carpenter Hut（維修）、Masonry（木構轉石）、Battle Drum（塔攻速）、Spyglass／Observation Post（射程，對應模式英文顯示核對）、Kaboomery（爆炸強化）、Wellhouse（前線傳送和重整）、Redstone Launcher（主動遠程攻城）、Cauldron（範圍增益）、Witch Hut（女巫召喚條件）。這是獎盃／攻略需要的實用核心圖鑑，非聲稱所有建築和敵人的完整遊戲百科；精確數值／兵種成本缺少新版來源時僅顯示用途及遊戲內核對提示。
優先建設路線：前期能穩定木石→鐵與治療→Wake the Firsts→煤／鑽石／紅石→Cure→Banner／Flames→進階防禦與遠炮。實際資源短缺時可插入採集或防守，非硬性序列。

### 8.8 數量追蹤資料（統一欄位 id, unit, target, trophyId, scope）
world: piglins 1000/隻/t17；structures 250/座/t18；netherrack 20000/格/t16；wood 1000、stone 1000、iron 125、coal 125、redstone 125、diamond 125/t27；allay-chest 5/個/t14；banner-orders 25/次/t29；creeper-orders 10/次/t30；bouncecap 1200/秒/t10；speedwheat 120/秒/t20；witches 50/隻/t33；cauldrons 10/座/t34；air-choppers 10/座/t35；clangers 10/隻/t36；frog-swim 600/秒/t37。
attempt: bulldozer <420秒/t12、glide ≥30秒且連續/t13、fullforce ≥80隻單次/t31、host-tower 3 同時且射程互覆/t25。
match: lapis ≥2400 且 ≤1800秒/t28；勝利且己HQ <10%/t19。
計數無遊戲 API，不要求玩家輸入未知數據，可用「條件自認已完成」勾選（不是 PSN 跳杯），數值標明手記／估計。時間計算器僅便於手動管理，背景不假裝偵測遊戲狀態。可由 PSN 實際跳杯後手動確認達標，仍不捏造精確數字。

## 9. Lost Legends（9/9 名稱、目標概括及獎勵已核對 S15；詳細打法屬建議）
遊戲 Lost Legends 選單／Marketplace 免費取得，下載的是遊戲內挑戰而非網站內嵌檔案；目前 PS5 商城是否仍可逐項下載待實測。官方首個挑戰支援最多三友（總 4 人合作）。網站僅記錄挑戰、皮膚或坐騎造型，不跟 t40 名稱混淆。
| ID | 名稱 | 勝利方向 | 建議戰術 | 外觀獎勵 |
|---|---|---|---|---|
| lost.01 | The Portal Pile | 泉水存活至 20 波結束 | 每波補村箱、疊修理與塔，分線防守 | Portal Buster |
| lost.02 | The Breakout | 救援友軍、對抗 Unbreakable | 優先救援補軍、避免孤軍深入 | Prison Break（Big Beak） |
| lost.03 | Legend of the Llama | 扮羊駝率隊攻四門 | 保持隊伍、逐門清理 | Honorary Camelid（Horse） |
| lost.04 | The Hunting Season | 防守五村並對抗 Beast | 依襲擊先後輪轉，保重要村 | Piglin Pursuer |
| lost.05 | The Crucible | 通過九個挑戰房間 | 保存部隊、區分房內威脅，逐室 | Crucible Champion |
| lost.06 | Treetop Trampoline... of DOOM! | 叢林彈跳與 Spore 基地 | 利用 bouncecaps、判斷高度與落點 | Obsidian Beetle |
| lost.07 | Creeper Clash | 只用苦力怕攻據點 | 分批爆破、確保補兵來源 | Spooky Swathe |
| lost.08 | When Pigs Fly | 競技場抵擋 10 波彈射豬布林 | 依落點調整防守、保資源 | Emerald Cheetah |
| lost.09 | Snow vs Snouts | 保泉水且摧毀末端傳送門 | 用特殊雪球炮；先破護甲塔取增益，再破四熔岩線圈解門防護；留意敵方強化 | Snow Guardian |
獎勵原名保留，其中未指定角色種別的為 hero 外觀。選玩頁按難度不做虛假排行：先提示 Portal Pile 有 20 波，建議玩完 P1 再挑；每個可勾完成與外觀取得兩個獨立事實。詳細關卡條件若有精確血量、波次、時間限制未核實，不顯示編造數字；開工補官方各挑戰頁連結／實測。完成 9/9 不等於 41/41。

## 10. 網站資訊架構／交互
原則：「現在做什麼」是主畫面，不要將全部系統堆單頁。符合 Game Companion v3.0。繁中清單一項一列、桌面主欄＋（可選）側欄，手機單欄短導航，避免大量標籤、巨型插圖、重複說明。
| 頁面路由（既有架構可調） | 使用者能做什麼／驗收 |
|---|---|
| Home | 選目前世界、見本體 x/31、更新 x/10、總 x/41、核心下一步與等待多人提示，按繼續定位；把多人風險、剩餘條件步驟直接連去內容 |
| Roadmap | 周目→事件單元→操作與完成清單；自由預讀、返回遊玩進度；未完成展開、完成收合可展開；點獎盃詳情保持上下文。警告在摧毀最後勢力或改難度前始終可見 |
| Multiplayer | 房間資格表、預檢、M-01～05 劇本；設定檢查、每場記錄、計時與 HQ 低血量提醒；無人時標記待解日期，不改獎盃 |
| Trophies | 41 全名錄；預設未取得，群組本體／更新／模式；可搜尋英／繁中、級別、周目、ID；顯示條件、粗估、跳盃確認、對應步驟、來源、風險；勾掉立即移出，已完成可取消 |
| Collection | 坐騎、Firsts、動物、塔、改良、資源、箱子按分類，世界選擇清楚，缺項點入 Roadmap；分類分母與證據，未知不假裝完備 |
| Worlds | 世界列表／重新命名／封存、選當前、計數及條件確認；自訂設定快照、同世界分組、已保存時間；刪除需明確確認及先備份（預設封存） |
| Tactics | 對各 Horde、Boss、防禦、兵種及資源的短卡片與抽象 SVG，篩選場景、跳往相關步驟；不虛構 RPG 練級 |
| Lost Legends | 九挑戰、勝利方向、攻略、外觀、勾完成；分母獨立 |
| Settings/Sources | 來源、證據狀態、覆蓋缺口、版本、資料安全、匯出／匯入檢視／備份；無登入 |
- 路線工具可呈現 P1、P2、P3、M 四段，章內先列實際操作和驗收。閱讀位置、收合、勾選獨立。完成步驟可收合但不自動完成任何其他事實。
- 預設未完成清單；主要功能切換清空搜尋並重置篩選；功能內勾選保留搜尋與篩選，合理焦點落到下一列。同一條收藏只保存一處，跨頁同時同步。
- 每個獎盃允許明確操作「已跳盃」與撤回；只達條件會顯示「請確認 PSN」，不把計數、步驟或通關推算成白金。白金取得與本體條件滿足分別顯示。可點擊實際 PSN 名錄外連（非帳密抓取）。
- 數值使用非負有限整數，百分比 0–100、時間秒／分；估計與實際手記分辨。首次空狀態提供建立對應世界／套用預設；沒有收藏時顯示「全部已確認」與切回全部；未支持的遊戲設定不用假表單。
- 自訂檢查器：P3 明確 Player Knockback ≥200、Global Gravity ≤60、High Jump=true；M-05 分開檢查 2+ 人、牆＋門 off、tech unlock、兩類 starting=9999；不可聲稱輸入已改遊戲。計時器本機使用開始時戳、暫停選項、重置確認，清楚聲明非遊戲計時；頁籤隱藏回來正確顯示。
- 重要風險分類：可回原世界、保留敵目標、重開世界、多人；採非阻塞式提示，不鎖玩家勾選。深連結清楚固定 ID，顯示當前世界，不跨世界切換卻不告知。

## 11. 資料契約、持久化及安全
共用資料與進度完全分離。靜態 records: Trophy{id,group,tier,nameEn,nameZh,conditionZh,primaryStepId,mode,scope,estimate,risk,sourceIds,evidence}; Step{id,phase,prerequisites,trigger,actions,success,beforeLeave,recovery,trophyIds,collectibleIds,sourceIds}; Collectible{id,category,biome,requirements,notes,trophyIds,sourceIds}; CounterDefinition{id,target,unit,comparison,scope,trophyIds}; Challenge{id,name,goal,tactics,reward,sourceIds}; Source{id,url,checkedAt,platform,claims,evidence}; ResearchGap{id,impact,method,blocking}.
個人資料 schemaVersion、contentVersion、revision、updatedAt：
- trophyProgress[trophyId]: { earned:boolean, earnedAt?:ISO, revision } 全域（不是 worldId map）。
- worlds[worldId]: {name,mode,difficulty,settingsSnapshot,createdAt,archived,notes}；每世界各有 stepStatus[stepId], collectionStatus[itemId], counters[counterId]: {value?:number,manualConfirmed:boolean,estimate:boolean}, improvementCounts, milestone, revision。worldId 隨機唯一，不用名稱當鍵。不同周目可有多世界。
- matches[matchId]: {mode,playerCount,settingsSnapshot,anonymousRoles,result,notes,timestamps,conditions,revision}；不保存登入資訊。
- lostProgress[challengeId]: {completed,rewardReceived}；preferences: readingLocationByPage, selectedWorldId, expandedByStep；filter/search 是暫態非完成狀態。
- 每個 record 關聯及 schema 驗證，資料升級保留以前發布的 ID／無法轉換項保留為 orphan 並明示，不刪除。未知版本停在匯入預覽。
- IndexedDB（或既有成熟儲存契約）跨分頁使用 transaction 加 revision compare-and-set；BroadcastChannel 或既有同步；跨分頁收到事件重新讀 committed record。儲存失敗顯示錯誤以及重試，不把樂觀 UI 當已保存。localStorage 若使用，須有可驗證避免寫入競爭的機制，不能整份覆蓋。
- 撤銷為單次 mutation 的實體差異與提交後 revision / expected values；只反轉該次欄位。若同欄位被新更改，安全拒絕並提示；其他欄位／其他世界新變更保留。批次勾選有一次撤銷；批次衝突採原子拒絕或明示部分結果，不靜默覆寫。
- JSON 匯出完整 schemaVersion、遊戲識別、revision、data、匯出日期；下載備份；匯入先解析 JSON、安全 schema 驗證、所有 ID／數值／型別及重複 key 策略，再顯示新增、改動、衝突、未知版本及預計覆蓋範圍；保護原檔，先備份當前資料，明確選擇合併或取代且再次確認，若預覽後 revision 變動需重做預覽；失敗不寫入，交易成功後才顯示結果。匯入後可由備份還原同樣流程。XSS：使用文字渲染，不將匯入 notes 當 HTML；來源連結 https、外連 rel noreferrer/noopener。
- GitHub Pages 同源不同遊戲需 namespace（如既有 repo 規則＋minecraft-legends）隔離。公開 bundle、測試資料、repo 不包含真實個人進度、PSN/帳號。不同瀏覽器、不同主機或不同網域的資料不自動同步，以 JSON 搬遷。

## 12. 工程邊界、分階段實作
先讀適用 AGENTS.md、README、既有模組契約、docs/UI_PREFERENCES.md（若存在）。確認路徑、框架、路由、部署 base、既有儲存及備份格式；無檔則回報缺項。限制在 Minecraft Legends 模組及確實必要的共用註冊，無授權時不重構別款。不要造原始遊戲素材或複製攻略原文/網站風格。所有精確遊戲文字、翻譯、媒體與連結需確認可公開使用，採自己整理的攻略、合理連結。
示意結構（不是強制路徑）：games/minecraft-legends/data/{trophies,roadmap,collectibles,counters,challenges,sources}.json；views/{Home,Roadmap,Multiplayer,Trophies,Collection,Worlds,Tactics,LostLegends,Settings}；store/progress；tests；README。使用 repo 約定，不硬改構建工具。Pages base 跟 repo path、hash router 或靜態相容路由，深連結重開正確。外連失效不阻斷文字；無跨網域抓圖依賴及第三方追蹤。
分階段：
1. 盤點 repo、建資料契約，先補阻塞查證（PS5 獎盃名錄、多人資格、設定名、資料分母）。可在查證等待時完成獨立架構，不把不確定條目當已實測；若 PSNP 可讀，核對完整獎盃頁及攻略；若受限記錄實際結果，採其他來源。
2. 靜態資料完整化：41 唯一 trophy ID、9 挑戰、所有 P/M 步驟關聯、收集表及來源／警告；驗證 reference integrity。缺口維持明示，不新增虛構列。
3. 本地 progress store、schema migration、同步、undo、備份；合成測試。
4. Home／Roadmap／Trophy／Collection／World 核心可操作，續做 Multiplayer／Tactics／Lost Legends／Settings；沒有空頁。資料只定義一次，所有列表查同 ID。
5. 手機鍵盤／桌面操作、離線保存、外鏈以及 GitHub Pages 靜態構建驗證。若 repo 已設定 GitHub Pages，依原流程產生部署產物；未授權公開發布或推送時只交付可部署版本、不要擅自 publish。不得把 build 成功當已公開上線。
6. 回報實際已做、測試結果、尚未核實遊戲條件、已知缺陷、檔案變更與啟動命令，區分網站驗收與遊戲實機驗證。

## 13. 可觀察驗收（自動化＋人工）
| ID | Given / When | Then |
|---|---|---|
| A01 | 載入資料 | 31 本體、10 更新、41 唯一 ID；1P/5G/11S/24B，9 Lost Legends；所有引用有效；無未說明空項 |
| A02 | 新訪問 | 可選或建 P1 世界，未完成步驟展開、下一步直達；沒有強制登入 |
| A03 | 在 P1 Roadmap 勾甲蟲 | P1 收藏同一 ID 已取得；P2 仍未取得，t07 仍未跳 |
| A04 | P1 記 600 擊殺,P2 記 400 | 不得合算 t17 達標；各自顯示 600/1000、400/1000 |
| A05 | t27 六數都滿 | 顯示可查 PSN，不自動 t27 已得；手動確認後首頁與所有頁一致 |
| A06 | 獎盃未取得列表勾 t24，撤銷 | 立即移出、焦點不跳頂，撤銷重新出現；保留查詢 |
| A07 | 切至 Collection 再回 Trophy | 搜尋重置，目標功能預設未完成；用深連結可找到已得目標 |
| A08 | 看 P2 未完成單元，再返回進度 | 不改 P1/P2 完成事實；恢復真實下一步 |
| A09 | 正要打最後勢力但 t18/t35 缺 | 步驟之前明確警示，不以通關鎖清單 |
| A10 | P3 200%/60%/高跳=true，分別改為199、61、false | 合格結果逐項正確；從未自動跳杯 |
| A11 | M Custom 2 人、tech=true、兩種 9999、牆門 off | 兩資格均可檢查；1 人／一種資源／牆或門 on 則相應失格；不判定勝利或取得 |
| A12 | Nailbiter 9.9% vs 10%，Feed 2400/1800秒 vs 1801 | 門檻正確，勝利要求可見；明示手記 |
| A13 | 關閉再開、同 origin 兩 tab | committed 變更保留、另一頁更新；跨遊戲不污染 |
| A14 | 同時變更不同世界；撤銷其中一次 | 只反轉指定差異；若同值被新 revision 改過，拒絕覆蓋 |
| A15 | 模擬 quota/IDB transaction fail | 顯示保存失敗及重試，不顯示假成功，不破壞原資料 |
| A16 | 匯入合法備份 | 預覽新增與差異、先備份、確認才套用；原檔不變 |
| A17 | 匯入無效 JSON、跨遊戲、未知 schema、負數或壞 ID | 阻止寫入，現有資料仍在 |
| A18 | 匯入預覽後另一 tab 寫入 | 偵測 revision 衝突，重做預覽 |
| A19 | 內容版本升級、舊 ID | 保留舊進度；遷移測試成功，不清空 |
| A20 | 9 Lost Legends 都勾 | 9/9 独立，獎盃分母與完成度不變 |
| A21 | 手機 360px、桌面、鍵盤焦點 | 可勾選、切世界、切頁、返回、匯入，不溢出文字、不只靠顏色 |
| A22 | Pages 子路徑、深連結、刷新 | 靜態 deploy 正常，無本機絕對路徑；外鏈失效仍能讀完整操作 |
| A23 | 遊戲獎盃全條件但 t01 未實得 | 清楚顯示「本體條件完成，待確認白金」，不宣稱白金已取得 |
| A24 | 封存任一世界、切換 active world | 數據不丟失；歷史可回復查看，其他世界不受影響 |
| A25 | 來源頁看 U 或跨平台 C | 明示來源、日期與未實測，沒有以範例替代真實完整資料 |
實機補驗：PS5 實際建立公開／私房／自訂房，t15 最後一擊、t19 低血勝利、t28 計時；自訂兩杯及多人雙杯合併；P1 t08 新版改良數、t07 青蛙是否硬要求、女巫與塔 UI 成本；不要求 Codex 假裝有 PS5 控制權。合成測試不得污染玩家資料。

## 14. 來源登錄（查閱 2026-12-31；網址可直接外連）
來源為官方、PS5 獎盃庫及攻略的網頁結果；沒有將 Xbox 成就等同於 PS5 實機。採自行改寫，沒有複製攻略段落或下載圖像。
| ID | 來源 | 平台／支持結論 |
|---|---|---|
| S01 | [PSRay PS5 complete set](https://psray.net/trophies/21267?lang=en) | PS5 41 名稱／級別／分組，A |
| S02 | [TrueTrophies](https://www.truetrophies.com/game/Minecraft-Legends/trophies) / [Holiday 2023](https://www.truetrophies.com/game/Minecraft-Legends/dlc/Holiday-2023-Update) | PS5 31+10，A |
| S03 | [PlatGet guide](https://platget.com/guides/minecraft-legends-trophy-guide/) | PS4/PS5 低難度→高難度、多人劍杯公房限制、累積解法、通關回載，B；部分頁面再次開啟遇驗證牆 |
| S04 | [PlayStation 官方遊戲頁](https://www.playstation.com/en-us/games/minecraft-legends/) | PS Plus、1 本機玩家、最多 8 線上玩家，A |
| S05 | [官方 Snow vs Snouts 最終內容公告](https://www.minecraft.net/sv-se/article/lost-legends-snow-vs-snouts) | 停止新內容，最終挑戰、不是停服公告，A |
| S06 | [Mojang campaign tips](https://www.minecraft.net/en-us/article/minecraft-legends-campaign-tips) | 防禦、村箱、改良、浮空 Wellhouse，A |
| S07 | [TrueAchievements multiplayer](https://www.trueachievements.com/game/Minecraft-Legends/walkthrough/14) | Xbox 私房與公開房證據、1v1、無同機合作，B/C |
| S08 | TrueAchievements [準備](https://www.trueachievements.com/game/minecraft-legends/walkthrough/7)、[入侵](https://www.trueachievements.com/game/minecraft-legends/walkthrough/8)、[防守](https://www.trueachievements.com/game/minecraft-legends/walkthrough/9)、[Bastion](https://www.trueachievements.com/game/minecraft-legends/walkthrough/11)、[Hunt](https://www.trueachievements.com/game/minecraft-legends/walkthrough/12)、[最終戰](https://www.trueachievements.com/game/minecraft-legends/walkthrough/13) | Xbox 戰役攻略，可移植戰術但按鍵需對照，B/C |
| S09 | [XboxAchievements guide](https://www.xboxachievements.com/game/minecraft-legends/guide/) / [print](https://www.xboxachievements.com/game/minecraft-legends/print-guide/) | 蘑菇、滑翔、速拆、塔、難度；原頁直開受限，搜尋索引及列印摘要可讀，B/C |
| S10 | [Elytra Envy community solution](https://www.trueachievements.com/a418619/elytra-envy-achievement) / [Custom Game options](https://wiki.ronlab.site/content/minecraftwiki_en_all_maxi_2025-11/Legends%3ACustom_Game) | 同輪成功回報與設定選項，C |
| S11 | [官方 Steam November Update](https://steamcommunity.com/app/1928870/announcements/) / [TU2 Wiki](https://minecraft.wiki/w/Legends%3ATU2) / [Mojang TU1](https://www.minecraft.net/en-us/article/a-major-update-and-new-lost-legend) | 更新內容、青蛙、女巫、風扇、自訂參數，A/B |
| S12 | [Witchy Business guide](https://www.trueachievements.com/a418611/witchy-business-achievement) | 女巫屋及 Free Form 補漏，C |
| S13 | [Variety is the Spice of Life guide](https://www.trueachievements.com/a389511/variety-is-the-spice-of-life-achievement) | 15 種、同時建成、成本總計矛盾需核對，C |
| S14 | [Firsts GamingBolt](https://gamingbolt.com/minecraft-legends-guide-how-to-wake-all-first-of) / [Gamepressure](https://www.gamepressure.com/newsroom/minecraft-legends-how-to-get-first-of-stone-legendary-mobs-explai/zd54b2) / [Minecraft Wiki Golem](https://minecraft.wiki/w/Legends%3AGolems) | Firsts 四種、biome、費用、職能，B |
| S15 | [Lost Legends Wiki](https://minecraft.wiki/w/Legends%3ALost_Legends) / [Portal Pile 官方](https://www.minecraft.net/zh-hans/article/lost-legends-portal-pile) / [Snow vs Snouts Wiki](https://minecraft.wiki/w/Snow_vs_Snouts) | 九挑戰、免費、外觀，A/B |
| S16 | [Legendary Hero](https://www.trueachievements.com/a389514/legendary-hero-achievement) | 新建傳奇，難度不可更改，合作不確定，B/C |
| S17 | [Minecraft Help 帳號連結](https://help.minecraft.net/hc/es-mx/articles/14751500900877-C%C3%B3mo-conectar-una-cuenta-de-Microsoft-en-Minecraft-Legends) | 跨平台需 Microsoft 連結，A |
| S18 | [Mounts Gameranx](https://gameranx.com/features/id/464152/article/minecraft-legends-how-to-find-flying-faster-mounts-all-mount-locations/) | 初版坐騎地形，B |
| S19 | [Petting Zoo guide](https://www.trueachievements.com/a418610/petting-zoo-achievement) | 11 動物、開局及村貓，C |
| S20 | [Resource Wiki](https://minecraft.wiki/w/Legends%3AResource) / [Windows Central 資源](https://www.windowscentral.com/gaming/minecraft/minecraft-legends-resource-locations-how-to-get-iron-redstone-diamond-and-more) / [EarlyGame](https://earlygame.com/gaming/minecraft-legends-all-resource-locations) | 資源與採集地形，B，有部分 biome 差異 |
| S21 | [Xbox achievement list](https://www.trueachievements.com/game/Minecraft-Legends/achievements) | 免費更新 10、完成時間參考，C |
| S22 | [GameFAQs PS5 trophies](https://gamefaqs.gamespot.com/ps5/370664-minecraft-legends/trophies) | 本體名錄交叉核對，B |
PSNProfiles：已嘗試搜尋 PSNProfiles 專屬獎盃及 guide，未取得可採用頁面。本輪不宣稱已讀或被網站永久封鎖；Codex 若可透過使用者授權瀏覽器，優先補查，記錄實際可讀狀態。可用 PSRay、TrueTrophies 與 PS5 內建列表作主核對。

## 15. 缺口與風險（實際未完成之研究，非佔位資料）
| ID | 缺口／影響 | 補查方法 | 阻塞 |
|---|---|---|---|
| G01 | PS5 2026 線上伺服器、公開場最低開場人數、配對時間；多人是白金風險 | 進遊戲試配對、朋友邀請；記日期與版本 | 阻塞無條件宣稱白金可達，不阻塞 UI |
| G02 | t15 私房是否隨更新改變、t19/t28 PS5 私人房當前有效、Custom 能否得本體多人杯 | PS5 實機與 PSNP 最新回報；標準公房／私房分別驗證 | 不阻塞保守路線，禁止保證 |
| G03 | 自訂兩戰役杯及兩追加 Versus 同場 PS5 可重現、可降低至何種設置 | S10 為 Xbox 合併案例；以 PS5 設定截記及實際 trophy pop 驗證 | 不阻塞檢查器；禁止宣稱 PS5 實測 |
| G04 | t08 新版是否仍 15 種、成本總和矛盾、需否同時存在；t07 青蛙是否必需 | PS5 井選單、實機、更新攻略 | 阻塞「最新版全改良已核實」；保守顯示基礎 15、5 坐騎 |
| G05 | PS5 t12 精確內部計時起點、t35/36 終局生成、重建大鍋計數、女巫返還計數 | 實機／更新後攻略；保留基地，先做數量 | 不阻塞，不能填假計數 |
| G06 | 全特殊塔回收／部署費、所有精確兵種成本及 PS5 按鍵 | 讀最新版遊戲 Journal/build menu；僅用功能名與畫面提示 | 不阻塞獎盃核心，精確成本欄勿填假 |
| G07 | 9 Lost Legends PS5 目前可下載、除已核對波次之外的逐關細節／完整影片 | 官方各篇、遊戲及商城清單，按可用項目外連；目前 9/9 名錄不等於逐關全攻略 | 不阻塞選玩頁，禁止聲稱全實測 |
| G08 | 實際 repo、既有 ID、UI 規範和 Pages 發布路徑 | Codex 開工本機盤點 | 阻塞任何實際工程修改，需先讀 repo |
| G09 | PSNProfiles 可用性、繁中官方翻譯、最新 patch 精確版本號（跨平台版本號不同） | 查官方及 PS5 獎盃 UI、PSNP（授權瀏覽器） | 不阻塞英文名與暫譯 |
研究覆蓋總結：獎盃名錄 41/41、級別 41/41、Roadmap 歸屬 41/41；Lost Legends 名錄 9/9；Firsts 4/4；坐騎 5/5（獎盃條件邊界 U）；動物 11/11 社群名單；三種塔類 3/3；資源 13 種功能索引；井改良 15/15 基礎名單但新版分母 U。PS5 實機驗證 0（本次無主機控制），多人/自訂合併等不冒充。精確全兵種數值、關卡逐步遊戲內圖像不在已核實範圍。

## 16. Codex 開工指令（直接複製）
> 請在既有 Game Companion repo（路徑：由我提供或於當前工作區確認）新增或完成 **Minecraft Legends | PS5** 獨立攻略模組。完整入口規格是 **minecraft-legends_GAME_COMPANION_SPEC.md**（請從我提供的檔案位置讀取；不要假設 repo 路徑）。先讀適用 AGENTS.md、README、現有模組契約、docs/UI_PREFERENCES.md（存在才讀），盤點實際框架、路由、儲存、既有資料 ID、GitHub Pages base 與部署規則，回報缺失，不假裝已讀。以本規格為產品與資料需求，遵循 Game Companion v3.0，保留其他遊戲與所有個人紀錄；不得無故重構。
>
> 本次為 PS5 本體 31 含白金＋Holiday 2023 Update 10（41）＋9 Lost Legends 選玩，不需付費 DLC；完整劇透，繁中對照英文，GitHub Pages 靜態可部署，圖片影片以外部連結為主，禁止下載整套素材。製作 Storied 主世界收集、Legendary 正式挑戰、Custom 物理設定雙杯、安全補漏及獨立多人預檢／互助流程。每杯要有實際操作、風險、適當時機、補救與來源，不只是名稱；探索以 biome/事件/問號為導航而非固定地圖；所有資料同 ID 跨頁互通。多世界、場次跟蹤、PSN 跳盃全域獨立，不能由勾選或條件滿自動標已得。
>
> 實作首頁下一步、Roadmap 漸進收合、獎盃未完成預設、收集、世界進度、多人資格及設定檢查、戰術、Lost Legends、來源及備份。遵循現有 UI 偏好、手機／桌面、鍵盤焦點、搜尋重置及深連結。進度本地立即保存、跨分頁同步、細粒度撤銷、schema 遷移、JSON 匯出及安全匯入預覽／確認／備份還原，所有測試用合成資料。
>
> 研究缺口依第 15 節續查：優先 PSNProfiles 若可用，並交叉查 PS5 名錄、官方改版、真實多人規則、自訂雙杯、傳奇資格、更新後收藏分母與精確設定。可由授權瀏覽器查公開來源，禁止繞過限制；無法實機時標未驗證，禁止虛構，不把 Xbox 案例當 PS5 已測。已核實資料可先建，不讓缺口阻塞其他模組；公開顯示來源與可信度。若發現有實證修正本規格，更新資料與來源，保留決策差異、不得改錯分母。
>
> 在已授權模組範圍內連續完成研究、資料建置、實作、測試、修正與交付；逐一執行第 13 節驗收，測試 data integrity、衝突、匯入、保存失敗、撤銷、路由、手機及 Pages build。保護原始資料，超範圍、破壞性修改、公開推送/發布另需授權。最終回報變更路徑、實際操作/啟動命令、測試通過/未通過、已知問題、仍未實機核對項與 GitHub Pages 部署狀態。不要把未核實或未開發內容宣稱完成。

## 17. 交付自檢
- 本體非白金分配 P1 25、P2 1、M 4；更新 P1 6、P3 2、M 2。P1 的複數關聯不重複計算。41 只據 PS5；Lost Legends 另 9。
- 研究結論與網站功能分離，沒有遊戲實際數值／連線遙測；所有未知明示，保守條件與平台差異放在操作前。
- 未進行任何 repo 修改、公開發布或 PS5 實機測試。交付的是可開工的規格，並不等於完成網站與保證白金。
