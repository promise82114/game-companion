# Tails of Iron 2: Whiskers of Winter｜PS5 攻略

本體白金、免費擴充 Blood & Brine 與額外探索的獨立 Game Companion 模組。攻略包含劇透。資料依公開來源綜整，PS5 實機驗收待完成。

## 本機開啟

從 Game Companion 根目錄以 Node.js 24 執行。

```powershell
node scripts/build.mjs
node server.mjs
```

開啟 [PS5 攻略](http://127.0.0.1:4190/game-companion/games/tails-of-iron-2/)。模組使用靜態 ES modules 及雜湊路由，網址和資源保留 GitHub Pages 的子路徑。模組以研究預覽加入本機遊戲目錄。正式網站沿用 repo 的 Pages 工作流程。

## 使用

- 從首頁的「繼續遊玩」回到下一個必要故事步驟。任何章節都可以提前閱讀。
- 2D 區域圖依相對位置分層，用箭頭標示已核對的步行、上下行、鉤索、鑽洞與登船。直接點圖上的收藏名稱可勾選或取消；攻略、圖鑑與地圖共用紀錄。
- 收藏圖鑑可依分類、地區與取得狀態查漏。名稱前可勾選，地點可跳地圖，詳情可回到攻略並查看來源。
- 獎盃列表展開「追蹤進度」可直接核對條件；攻略、地圖或圖鑑有相關杯時，也能原處記錄實際跳盃。物品取得、交付、任務完成和跳盃各自確認。
- 在地點勾選「標記回訪」可從首頁重開。右上「備份與還原」可匯出 JSON、預覽匯入差異並下載原文備份。
- 來源頁列出證據、研究日期與缺口。每筆條目可用深連結定位，便於回報差異。

進度存於此瀏覽器的獨立 IndexedDB。相同站址的分頁可更新同一份進度。在另一台裝置使用時，可透過 JSON 搬移。

## 驗證

```powershell
node games/tails-of-iron-2/verify.mjs
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node scripts/verify-tails-of-iron-2-browser.mjs
```

瀏覽器檢查沿用 repo 的 Playwright 與 Edge。以 `PLAYWRIGHT_REQUIRE_FROM` 指向已安裝 Playwright 的 require 起點；預設在隔離瀏覽器中把 `_site` 下的檔案路由至 Pages 子路徑。若設定 `TEST_BASE_URL`，則走指定的 HTTP 站址。

[實作與驗收報告](docs/IMPLEMENTATION.md)
