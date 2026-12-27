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

- 首輪可選蜀、魏或吳。點章節只改閱讀位置，使用「本次故事確認通過」才推進首頁的下一場。戰役曾通關、取得武器和實際跳盃各自操作。
- 單場改命用「曾改命／單場紀錄」。在遊戲用旅店「從此開始」後，於網站「改命與通關後」建立周目，勾實際旗標與片尾。魏普通華容道獨立追蹤。
- Roadmap、古錢和收藏頁共用收集 ID。太平等級、道標獎勵、飾品及坐騎各自確認，古錢來源只合計一次。填寫遊戲枚數供對帳。
- 同源分頁共享 `game-companion.dynasty-warriors-origins.progress.v1`。每次寫入以 IndexedDB 交易讀最新版本，撤銷按欄位修訂比對。網站資料與主機存檔分別保存。
- 「備份與還原」可下載進度、完整復原備份或建立快照。匯入先封存兩端原文，再選差異、下載備份並確認保存。舊資料與未知 ID 可保留，預覽過期需重新比較。

## GitHub Pages

`dist/` 是靜態模組來源，`_site/` 是根建置產物。網站使用本機攻略資源，外部圖像和影片透過來源頁連結。

模組維持 `publicationStatus: research`，以 `publishResearchPreview` 納入 main 的 GitHub Pages 建置。遊戲目錄入口與模組來源頁標記研究預覽。待查資料、PS5 實機操作與測試結果見驗收紀錄。 [Pages 研究預覽](https://promise82114.github.io/game-companion/games/dynasty-warriors-origins/) · [研究與驗收](docs/RESEARCH_AND_ACCEPTANCE.md)
