# ASTRO BOT 攻略手帳

PS5 本體逐關白金攻略與獨立免費追加內容。原生 ES modules／靜態 JSON，沿用 repo 的 `dist/`、Portal 與 IndexedDB 交易機制，沒有新增產品套件、帳號或雲端同步。使用者已授權本批 commit／push；main push 會觸發既有 Pages 流程，發布結果以對應 Actions 為準。

目前是可使用的本機研究版，**尚未達成規格的全部內容驗收**：16關追加均有救援與獎盃資料，其中4關缺完整連續障礙路線，另一關完整性仍待逐段驗證。介面直接標明，未以影片取代缺少的文字。完整狀態見 [研究與驗收](docs/RESEARCH_AND_ACCEPTANCE.md)。

## 本機啟動

使用 Node.js 24。此電腦 PATH 的 `node` 是20；已安裝的24位於 `C:/Users/jin5001/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe`。以下可將 `node` 改成該路徑執行。

在 repo 根目錄：

```powershell
node games/astro-bot/scripts/prepare-data.mjs
node games/astro-bot/verify.mjs
node games/astro-bot/server.mjs
```

開啟 <http://127.0.0.1:4196/game-companion/games/astro-bot/>。這是獨立模組預覽；Portal 連結使用最近一次 `_site/`。停止伺服器按 Ctrl+C。

完整 repo 產物預覽：

```powershell
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

開啟 <http://127.0.0.1:4190/game-companion/games/astro-bot/>。各埠為不同 origin，進度不會自動互通；移轉前先下載備份。

隔離合成瀏覽器驗收：啟動4196預覽後執行 `node scripts/verify-astro-bot-browser.mjs`。`PLAYWRIGHT_REQUIRE_FROM` 可指定既有 Playwright 安裝起點，`ASTRO_TEST_URL` 可改為完整產物網址。使用全新 browser context，禁止正式備份或既有瀏覽器 profile。

## 工程與資料

- `research/early.mjs`：前兩星系原創文字；`early-audit.json`：獨立複核與必要操作修正證據。
- `research/base.json`：本體44杯、基地／動物園／最終序列與特殊條件操作。`create-base.mjs` 為該檔離線產生器。
- `research/levels-late.json`：後三主星系、失落星系及星圖事件。
- `research/dlc.json`：四個PSN追加群組、16關、19杯、來源及明示缺口。
- `scripts/prepare-data.mjs`：離線整合；研究檔 SHA256 與來源隨 `dist/data.json` 發布。先補研究再重產，不直接修產物資料。
- `verify.mjs`：來源、引用、ID、逐關分母、依賴循環、資料重現與保存模型驗證；已接入根verify。
- `dist/` 是追蹤的可維護網站來源。Portal 自動讀 `module.json`；沒有搬移舊站，故沒有虛構 `source-manifest.json`。

ID沿用原文slug，與顯示翻譯、陣列順序分離。本文序號依行進路線排列，不冒充遊戲收集欄位號。顯示名稱以具證據官方繁中／PSN轉錄優先，其餘明示本站參考譯名。

進度 DB：`game-companion.astro-bot.progress.v1`。`steps`、`acquired`、`trophies`、`unlocked`、`cleared`、`counters`、`settings` 分開。未知ID及欄位保留；無SW、OAuth、Drive或其他遊戲儲存讀寫。操作採IndexedDB交易與逐欄位修訂，撤銷拒絕同欄位後續修改；匯入需原文封存、差異選擇、下載兩端備份及確認，過期預覽停止。

未來追加內容新增資料群組、關卡、收藏、步驟及獎盃，再重產即可；本體分母固定由base集合驗證，儲存namespace與已發布ID不變。UI不硬編追加群組數量。維護預期分母應填資料group的 `expectedTrophies`／`expectedLevels`。

## GitHub Pages

沿用 `.github/workflows/deploy.yml`，Pages Source 為 **GitHub Actions**，artifact 為根 `_site/`。模組路徑 `/game-companion/games/astro-bot/`，資源用相對路徑，路由使用hash，例如 `#view=roadmap&level=sky-garden`；深連結重整不要求伺服器rewrite。既有流程main push可觸發部署，**使用者已授權本批 commit／push；main push 自動觸發既有 Pages 流程，未修改遠端設定，發布結果以對應 Actions 為準**。
