## 2026-12-16 · 1.2.0 三輪常駐導覽

依使用者要求，第1／2／3輪各自成為左側常駐分組，章節依遊玩順序排列，第二輪與第三輪各列4章與2章，標明終止點。章末可直接連至下一章／下一輪；頁內輪次下拉改為可見直達連結，手機選章後收合導覽。閱讀位置不改activeRun、不固定未開始輪方案；既有ID、schema1及紀錄保留。

專用瀏覽器回歸新增三組5／4／2章、跨輪章節、前後頁歷史、搜尋重設、手機直達及閱讀不改遊玩進度檢查。

# Tails Noir 公開來源與驗收紀錄

2026-12-15 · module 1.1.1 · data 2026-12-15.2 · schema 1

## 本次實作結果

已由概要研究版補成可逐段操作的公開來源導航：`dist/dialogues.js` 有 **35 張對話卡、93 個獨立操作核對項**，涵蓋 TC01–19、信任／懷疑、Louis 兩段態度、六份文件分析、兩種夢境、Henry 徽章問答、Samson 保密、Florence 希望、Larry 兩次取柴前後對話及找人、藥草製茶、Eddie 兩種態度、取筆、回信、Belle 兩種逃離。卡片直接出現在相應 Roadmap 段落，不需另找研究文件。

三輪仍為 R1 45、R2 43、R3 24 段獨立路線；27 座獎盃、54 組條件、實際 TC 跳盃分流、固定輪次方案及額外補漏輪保留。R2 最短止於 Belle，R3 最短止於 Samson 姓名杯。漏杯保留缺項，不能為湊三輪自行判定取得。

**公開來源導航已實作並完成網站回歸；本次 PS5 實機遊玩與跳盃未驗收。** 這兩項不是同一種證據，不能用工程測試或 Xbox 影片宣稱 PS5 三輪保證白金。依使用者要求，manifest 改為 `publicationStatus: published`，一般建置及正式目錄納入；另記 `contentStatus: public-source-navigation`、`ps5ValidationStatus: not-tested`。使用者已授權本批 commit／push；推送 main 觸發既有 Pages 流程，本模組納入正式目錄，PS5實測狀態另行標示，結果以對應 Actions 為準。

## 查證方式

已讀 G:/git/AGENTS.md、repo AGENTS、README、架構、模組契約及 UI 偏好／版面文件；沒有適用的子目錄 AGENTS。只改本模組、專用回歸腳本與根文件的 Tails Noir 段落，未改其他遊戲模組。

TrueAchievements 直接頁面仍有存取限制；本次以公開搜尋索引取得對應段落，沒有將它寫成成功直接讀取。PSNProfiles 仍受阻，沒有假設其內容。TA 的導讀明言文字攻略以 The Welsh Hunter 影片為基礎，所以兩者不能算獨立成功樣本。另讀 EternalSlaya 影片作者完整說明與更正，並在 YouTube 串流抽查畫面；未下載、嵌入或打包第三方媒體。

每張卡分列文字來源、影片作者時碼／說明、是否抽查畫面、PS5 是否實測；畫面抽查不等於全段逐句看片。中文是本站短意譯，保留原文關鍵字，不冒充官方繁中，也不用未核實的跨版本選項序號。

## 重要核對與修正

| 項目 | 公開證據與路線修正 | 實測範圍 |
| --- | --- | --- |
| 信任、茶、水開後電話 | [TA4](https://www.trueachievements.com/game/backbone/walkthrough/4)、[V2 29:28](https://www.youtube.com/watch?v=OvA2-wukA_Q&t=1768s)及34:33；補貨車、合作與三通電話的前後順序 | 公開文字、作者說明，公寓段落畫面抽查；無PS5 |
| 六份文件與夢境 | TA4／[TA7](https://www.trueachievements.com/game/backbone/walkthrough/7)；六份文件逐份論點、首輪門夢／重試母親夢及不同感情回應各自呈現，不能拼串 | 公開文字與作者時碼；未全段逐句看片 |
| Louis | 安撫／施壓各兩次；強硬線改為新口味開場，不再混入友善的新箱貨開場 | TA4／TA7 與影片索引；無PS5 |
| Henry 後續輪 | 原先 V2 作者更正14步未在原片演出，不採作主線。改用 [V1 第三輪4:40:36](https://www.youtube.com/watch?v=SYXpjCopjN0&t=16836s) 起徽章、水果、留在學校及鼓勵告別；[4:41:50](https://www.youtube.com/watch?v=SYXpjCopjN0&t=16910s)實際有 Wallace Brotor 通知 | 直接抽查門口問答、Mai、交徽章與告別畫面及 Xbox 通知；非PS5 |
| Larry 與營地 | [TA6](https://www.trueachievements.com/game/backbone/walkthrough/6)、[TA8](https://www.trueachievements.com/game/backbone/walkthrough/8)及V2說明；找人要明確完成委託；三草後製茶交 Roger，邀晚餐接受一起吃。獨處輪與告發輪分開 | 公開文字／作者說明；無PS5 |
| 取筆 | 修正模糊的「醒來取筆」：麻醉後在實驗台主動交談，筆掉到推床時拾取；不是回容器看到書才找筆 | TA6／TA8，V1/V2作者筆時碼；未把時碼當逐句畫面證明 |
| TC 回信 | [V1 4:10:35](https://www.youtube.com/watch?v=SYXpjCopjN0&t=15035s)可見感謝、無悔、表白；[4:10:40](https://www.youtube.com/watch?v=SYXpjCopjN0&t=15040s)實際有 True connection 通知 | Xbox 影片成功樣本；不能證明特定杯或紙張必要，更不是PS5實測 |
| Belle 和平 | [V1 2:25:05](https://www.youtube.com/watch?v=SYXpjCopjN0&t=8705s)起實際堵通風口、假昏迷、和平交談；2:26:20有 Affirming flame 通知。主線改採影片已演出的堵口法；覆臉是 [Vulgar Knight](https://vulgarknight.com/backbone-tails-noir-walkthrough/) 所述替代路徑 | 直接抽查操作、交談與Xbox通知；非PS5 |
| Belle 強硬 | [V1 4:13:40](https://www.youtube.com/watch?v=SYXpjCopjN0&t=15220s)起確認床邊先想裝昏、下一層另想辦法；羽管建立張力、魚骨找卡栓、奶油潤滑、背後擊昏。補掉原先「慢且仔細」過於籠統的鎖操作 | 直接抽查4:13:40–4:14:30；已見擊昏選項與倒地，未把它寫成PS5跳盃 |

另修正後續輪仍缺書時沒有展開書店操作、Renee 初遇繼承 Howard 摘要、非感情輪取羽毛前仍須處理吉澤來信，以及 V1/V2 杯子時碼誤歸。1:18:40 杯子是 V2，不是 V1。

## 仍需區分的限制

[S4 社群回報](https://trophieshunter.com/games/tails-noir-ps5/achievements/true-connection) 對杯子、紙張及 Burning Park 有成功與失敗例外。R1 空白紙兼顧閱讀；感情未取得才在 R2 採 Renee 杯、來信背面及適用時的 Burning Park 建議。它們是可追溯的重試方案，未被證實為必要或充分條件。影片實際成功不能自動證明這些補救變因。

PS5 目前遊戲版本、每段實際選單、跨輪旗標／New Game 殘留與27杯跳盃，仍無本次主機證據。不能聲稱全片逐句核對完成或PS5照做保證白金。網站不採Xbox指南的刪除主機／雲端資料及強退重讀。所有實際跳盃仍手動核對。

## 保存與測試

新增對話使用 `tn.rN.aX.nn.op.A/B.d.<card>.<row>`，保留原 `op.A/B.nn`、步驟／條件／獎盃ID及schema1。既有未知欄位保留，匯入仍先封存兩端原文、比較、下載復原包並確認；交易 stamp 過期或備份失敗停止。舊步驟勾選不自動勾選新增對話，來源查證也不代勾玩家進度。

- `node games/tails-noir/prepare-data.mjs`：離線產生45基礎段、27杯、54組條件及specHash。
- `node games/tails-noir/verify.mjs`：原有輪次／隔離／TC實際分流／撤銷衝突／匯入保留回歸，加35卡來源、93個新操作ID、R1/R2十九段覆蓋、夢境互斥、態度互斥、Henry告別、取筆、撬鎖及舊ID相容檢查。
- 專用瀏覽器回歸：全新合成 Edge contexts、4199只讀模組預覽；原有保存、跨頁同步、撤銷、備份／匯入、失敗重試、轉輪固定、R2/R3止點、額外輪與實際27杯核對，再加新對話跨頁保存、夢境分開、Henry分支及證據矩陣。
- 11種寬度320–2560px、七個功能／路線狀態，檢查水平溢出、850px備份面板、Escape回焦及工具列對齊。無第三方自動請求；截圖與結果在忽略追蹤的 `outputs/tails-noir/`。
- sandbox內Edge啟動失敗；使用經允許的sandbox外新context重跑，未使用個人profile。工程與瀏覽器結果不能替代PS5遊玩。

本次發布以獨立暫存目錄執行一般建置、全站資料／同步及產物檢查，再用全新合成瀏覽器context檢查部署產物。只提交Tails Noir及其必要整合段落，不修改其他遊戲模組；main推送後追蹤Actions並核對正式目錄與資源。
