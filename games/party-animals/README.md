# 猛獸派對｜Party Animals

PS5 全獎盃手帳。涵蓋 9 階段時程、28 座 PSN 獎盃（4 金、11 銀、13 銅）、115 個候選成就、19 張 Classic 地圖與 66 項地圖成就。Platinum Animal 是金盃，另外作為遊戲內總結成就記錄。

- **遊戲成就清單**按固定順序列出全獎盃必做、優先推薦及較難或需累積的項目，總結成就另列於末尾。全 116 項共用既有勾選紀錄，展開詳情即可查看解法。舊版的計入、障礙與排程註記仍可隨備份保留。
- **賽前查圖**按 19 張地圖分組，直接顯示成就條件，解法與來源放在詳情。地圖和遊戲成就清單共用勾選紀錄，兩頁都能篩選尚未取得或已取得的項目。舊版手填勝場資料可隨備份保留。
- **獎盃列表**採緊湊表格，直接勾選 PSN 實際跳盃。週任務、等級、收藏及自訂房條件在獎盃詳情和時程 Roadmap 查閱。舊版的手填紀錄可隨 JSON 備份與還原。
- **時程 Roadmap**由實驗室通關與探索開始。側欄 Roadmap 下的捷徑可直接定位階段，階段完成勾選位於標題左側。相關獎盃與遊戲成就的詳情在列下展開，勾選和對應清單同步。完成列收合，未取得項目及必要警告仍可查閱。
- **任務與技巧**按六類任務分組列成表格，可直接看成就條件與適用模式，解法在原列下方展開。遊戲內解鎖後逐項勾選，舊版手填資料仍可隨備份還原。
- **好友開房**可記錄參加者、在待分隊與四隊間拖移隊員，或用選單調整配隊。由參與者、配隊與模式提醒進到地圖成就，可選單張 Classic 地圖或全部地圖。成就列直接顯示全體參與者的取得狀態，仍可按取得狀態查缺項。玩家方塊下方的多人解法提供分工、同時嘗試與輪替建議，部分參考[巴哈姆特「再幫我撐10分鐘」的得分賽與生存賽心得](https://forum.gamer.com.tw/C.php?bsn=38629&snA=129)。每項依遊戲標示的模式解鎖，協作建議尚未逐項在 PS5 實測。自己的勾選與成就清單共用，好友進度分開保存，均可隨 JSON 備份還原。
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
