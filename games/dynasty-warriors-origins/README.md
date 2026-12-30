# 真・三國無雙 起源

PS5 本篇白金與《夢幻四英傑》攻略研究預覽。收錄逐章 Roadmap、分歧、收藏、究極挑戰和刷取路線。本篇 44 座與 DLC 12 座各自確認實際 PSN 跳盃。攻略含完整劇透。

## 本機預覽

在 repo 根目錄使用 Node.js 24 執行。

```powershell
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

開啟 [《起源》攻略](http://127.0.0.1:4190/game-companion/games/dynasty-warriors-origins/)。自訂 `PORT` 時同步設定驗證用的 `TEST_BASE_URL`。以同一個本機網址使用才能讀回該來源的 IndexedDB。

在 server 運行時執行 `node scripts/verify-origins-browser.mjs`。沿用專案既有 Playwright，用 `BROWSER_CHANNEL=chrome` 可選已安裝的 Chrome。測試只操作新 browser context 的合成紀錄。

## 遊玩記錄

- 首頁可跨章搜尋攻略和收藏，並直達本篇第一章、兩組獎盃缺項及古錢對帳。章內用段落捷徑定位。首通後的究極條件、回放提醒與報酬集中在「究極挑戰」。
- Roadmap 可從側欄直接開任一章節，包含魏、吳、蜀各線。戰役依順序在同頁展開，章內按鈕可跳到對應段落。整段核對完成後收合成可展開的摘要。按鈕的已勾選／總數與比例底色沿用收藏清單的紀錄。改命與通關後分魏、吳、蜀及共通分頁，各項可個別勾選。遊戲提示要求同一故事時，請在 PS5 旅店使用「從此開始」。
- 戰役通關在「戰中」勾記，可收起戰中操作說明並保留獨立的改命核對。戰前、戰後各自完成才收合。已知章初可處理的事項排在首戰前，有明確戰役時機的事項排在對應戰前或戰後；時機仍不明確的項目保留在章級查漏。
- 點「戰前」或「戰後」可展開或收合，標題保留完成數及待核對數。手動收合只影響閱讀畫面，全部核對完成時自動收合。可用「只看未核對」補漏，計量分母沿用完整清單。
- 宛城逃脫戰等清單較長的戰役，在標題下提供「戰前／戰中／戰後」同頁捷徑，可直接定位到子段落。
- 章初可做的任務與委託先列在首戰前。共用同一次故事回放條件的紀錄會合組，各項仍分別勾選。純研究備註集中於「來源與覆蓋 → 項目查證備註」。
- 收藏清單先選本篇或夢幻四英傑，再選有資料的分類。搜尋可在同一版本跨分類查找。免費更新列在原類型並加上標記。武將情誼可按人檢查關鍵條件、書信、交流、修練與委託，各條可回對應章節或戰役。
- Roadmap、武將情誼及收藏清單共用收集 ID。章內「古錢」可直接勾選每筆已確認來源的取得進度，並可查看枚數和詳情。段落計量以來源筆數計算，可逐筆對帳的古錢共 396 枚。其餘 104 枚的 16 個回收窗口另列，無勾選框且不進入分母。填寫 PS5 顯示的枚數可比對差額。
- 收藏、路線圖的可勾選項目、武將情誼與回溯清單皆直接顯示時機、觸發、地點及獎勵。各列可直接勾選，手機將補充資訊排在名稱下方。「詳情」提供完整走法、備註、來源及其他核對欄，同一戰役的共用時機與觸發只寫一次。
- 同源分頁共享 `game-companion.dynasty-warriors-origins.progress.v1`。每次寫入以 IndexedDB 交易讀最新版本，撤銷按欄位修訂比對。網站資料與主機存檔分別保存。
- 「備份與還原」可下載進度、完整復原備份或建立快照。匯入先封存兩端原文，再選差異、下載備份並確認保存。舊資料與未知 ID 可保留，預覽過期需重新比較。

## GitHub Pages

`dist/` 是靜態模組來源，`_site/` 是根建置產物。網站使用本機攻略資源，外部圖像和影片透過來源頁連結。

模組維持 `publicationStatus: research`，以 `publishResearchPreview` 納入 GitHub Pages 建置。0.4.0 補入荀彧委託、典韋交流古錢、武將來信回溯點和收藏清單緊湊檢視。 [Pages 研究預覽](https://promise82114.github.io/game-companion/games/dynasty-warriors-origins/) · [PS5 古錢查核](https://promise82114.github.io/game-companion/games/dynasty-warriors-origins/#/data/guide/coin-ps5) · [研究與驗收](docs/RESEARCH_AND_ACCEPTANCE.md)
