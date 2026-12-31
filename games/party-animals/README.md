# 猛獸派對｜Party Animals

PS5 全獎盃手帳。涵蓋 10 階段時程、28 座 PSN 獎盃（4 金、11 銀、13 銅）、115 個候選成就、19 張 Classic 地圖與 66 項地圖成就。Platinum Animal 是金盃，另外作為遊戲內總結成就記錄。

- **規劃器**預設顯示全部 116 項，可直接勾選遊戲內已取得的成就。可預覽動態推薦，也能在各列詳情查看解法、手動替換計畫及選用計入核對。已核可計入、待核與總結成就分開統計。標註障礙會讓動態推薦略過暫時無法完成的候補。
- **賽前查圖**可比較最多三張圖，各圖顯示時間窗、特殊條件、五勝及相關獎盃。
- **獎盃列表**採緊湊表格，直接勾選 PSN 實際跳盃。週任務、等級、收藏及自訂房條件在獎盃詳情和時程 Roadmap 查閱。舊版的手填紀錄可隨 JSON 備份與還原。
- **本機資料**由獨立 IndexedDB 保存，同一瀏覽器的分頁透過 BroadcastChannel 更新。跨裝置用手動 JSON。匯入須驗證、封存雙方原文、選擇差異、下載備份及確認，最後以交易檢查原進度有無改變。相同項目的後續修改會阻止舊撤銷。

## 本機啟動

在 repo 根目錄使用 Node.js 24。

```powershell
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

開啟 [本機猛獸派對攻略](http://127.0.0.1:4190/game-companion/games/party-animals/)。深連結範例為 `#roadmap/R06`、`#maps/ichiban` 及 `#planner/a-ichiban-sayonara`。若本機 loopback 受限，設 `TEST_FROM_ARTIFACT=1` 可在隔離瀏覽器對相同 Pages 路徑完成建置產物驗證。

```powershell
node games/party-animals/verify.mjs
node scripts/verify-party-animals-browser.mjs
```

瀏覽器驗證沿用根 README 的 Edge 與 Playwright 設定。規格更新後執行 `node games/party-animals/prepare-data.mjs` 重產 `dist/catalog.js`，保留原有 ID。線上發布可沿既有 Pages GitHub Actions，正式部署待使用者授權。

## 檔案與資料來源

- `module.json` 定義目錄入口及獨立儲存命名空間。schema 1，資料版本 1.0.0。
- `prepare-data.mjs` 將根目錄規格的 ID、條件與參考方法轉成可驗證的目錄。
- `dist/` 為 Pages 會發布的靜態模組，使用既有共用版面與本機交易 store。
- `verify.mjs` 驗證資料、規劃與舊版備份相容性。根 `scripts/verify-party-animals-browser.mjs` 驗證隔離瀏覽器操作。
- [研究與驗收](docs/RESEARCH.md) 列出證據及 PS5 待查事項。
