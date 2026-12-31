# Minecraft 傳奇 · PS5 Game Companion

從 [本機模組](http://127.0.0.1:4190/game-companion/games/minecraft-legends/) 開始。依序走 Storied 故事戰役、正式 Legendary、自訂戰役；也可直接開多人指引預檢公開對戰。遊戲錦標與挑戰含劇透，網站使用繁中參考譯名及英文原名。

- **獎盃**涵蓋本體 31 座及免費 Holiday 2023 Update 10 座。PS5 跳盃勾選在各世界間共用，網站收藏達標後由玩家核對實際獎盃。
- **戰役**共 24 個戰役段落與 6 個多人段落。可提前閱讀；目前閱讀章節的未完成段落預設展開。路線與收藏清單共用同世界的 38 個收藏核對項。
- **戰術**包含 9 個兵種、4 尊初始魔像、11 類常用建物、13 種資源和紅石發射器配置。失落傳奇獨立核對 9 個挑戰和外觀。
- **戰役世界**可新增、改名、封存與重新開啟。收藏及戰役階段分世界保存，獎盃與挑戰紀錄屬這個模組。

## 啟動與驗證

在 repo 根目錄用 Node.js 24 執行。

```powershell
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

在另一個終端執行 `node scripts/verify-minecraft-legends-browser.mjs`。使用既有 Playwright／Edge 測試環境與全新的 browser context。可用 `PLAYWRIGHT_REQUIRE_FROM` 指定 Playwright 的 require 起點，`TEST_BASE_URL` 指定隔離測試伺服器，`TEST_SCREENSHOT_DIR` 指定截圖目錄。

模組為純靜態，隨一般 build 納入 `_site/games/minecraft-legends/`，Portal 標示為研究預覽。路由使用 hash，Pages 子路徑可直接重整。遊戲原始圖片與影片只透過公開來源連結。

## 本機備份

進度使用獨立 IndexedDB `game-companion.minecraft-legends.ps5.progress.v1`，不同分頁收到已提交變更後會更新。撤銷檢查該筆紀錄的修訂資訊。可下載一般進度 JSON 或附原文的完整復原備份。匯入可勾選差異，須先存兩端原文、下載復原備份並確認；預覽後其他分頁若有新提交，須重新比較。預設保留來源缺少的本機紀錄，從舊備份還原時可明確選擇移除該份備份缺少的已知勾選。使用者建立的世界仍可封存。

詳見[研究與驗收](docs/RESEARCH_AND_ACCEPTANCE.md)。
