# 錫之心｜Tin Hearts・PS5 白金攻略

2026-12-15（台灣）・1.0.0。可供 GitHub Pages 建置；使用者已授權本批 commit、push 與沿既有 main Pages 流程發布，結果以對應提交及正式站核對為準。

52個導航單元都有繁中操作：42個解謎型、10個敘事型單元，264個獨立操作、83張原創SVG、30座PS5本體獎盃、18個原雞ID及新版L44額外位置、5種死亡、序章3解。通關、操作、全員、雞與實際跳盃分開記錄。

L44包含舊三層26步、新單層16步、出口1／6、官方Restart補救及各雞支路；L51有23步，拆開雞、樓梯、鼓左右分兵、餐廳與粉紅臥室雙綠燈、隊尾出管後搬電球。影片提供段落時間；第三方圖片及影片僅外鏈。

來源覆核不等於主機實玩：PS5實玩0關。數字目標41/42；L23用文字來源明示的「普通隊伍及自由兵全部返回起點風磨」，尚無可讀數字分母。台灣build、Enlightened現況及倒帶後收集／死亡持久性仍有明列限制。見 [逐關覆蓋](docs/COVERAGE.md) 與 [實作與測試](docs/IMPLEMENTATION.md)。

## 本機啟動

repo根目錄執行：

```powershell
node games/tin-hearts/preview.mjs
```

開啟 [攻略首頁](http://127.0.0.1:4293/game-companion/games/tin-hearts/)、[L44](http://127.0.0.1:4293/game-companion/games/tin-hearts/#/roadmap/l44)、[L51](http://127.0.0.1:4293/game-companion/games/tin-hearts/#/roadmap/l51)。預覽直接服務本模組dist與shared，不受其他任務重建 `_site` 影響。可設定PORT更換4293。

整站預覽：

```powershell
node scripts/build.mjs
$env:PORT = '4292'
node server.mjs
```

開啟 [整站攻略](http://127.0.0.1:4292/game-companion/games/tin-hearts/)。使用HTTP；Hash深連結刷新不需rewrite。

## 驗證

```powershell
node games/tin-hearts/verify.mjs --release
node games/tin-hearts/report.mjs
node scripts/verify.mjs
node scripts/build.mjs
node games/tin-hearts/verify.mjs --artifact --release
node scripts/verify-site.mjs
$env:TEST_BASE_URL = 'http://127.0.0.1:4293/game-companion/'
node scripts/verify-tin-hearts-browser.mjs
```

沿用現有Playwright／Edge，不安裝依賴。測試只用全新context與合成資料，結果／截圖在忽略追蹤的 `outputs/tin-hearts/`。命令檢查資料與互動，不能證明文字已由新玩家或PS5走通。

## GitHub Pages

本模組 `publicationStatus: ready`，一般build加入 `_site/games/tin-hearts/`。沿用根 `.github/workflows/deploy.yml`：驗證→build→檢查artifact→上傳Pages artifact。GitHub repo的Pages來源選GitHub Actions；之後取得使用者發布授權，再提交並推送main或啟動既有workflow。正式入口為 `/game-companion/games/tin-hearts/`。

本次將沿既有workflow發布，不更改Pages權限或其他模組。`dist/`是追蹤的網站來源；docs、原規格、驗證工具及測試輸出不部署。

## 進度與授權

維持schema1、原關卡／段落／雞／獎盃ID及 `game-companion.tin-hearts.` namespace。新操作不因舊段落完成而代勾；原先列為出口、現在辨識為敘事的舊紀錄仍可匯入保留。匯入先封存兩端原文、比較差異、下載備份並確認；過期或下載失敗停止。沒有Google同步、登入、SW或其他遊戲storage存取。

主要影片The Welsh Hunter頁面標示Creative Commons姓名標示／可再利用；來源頁具作者、影片及授權連結。本站另寫繁中、分段及SVG；其他攻略只作事實交叉核對與外鏈，沒有搬入全文或媒體本體。

不同連接埠、HTTP／HTTPS或網域屬不同瀏覽器origin，不共用IndexedDB。已有4292或其他原網址進度時，請沿用原網址；要搬到4293或GitHub Pages，先在原網址匯出，再於新網址使用保護式匯入。改用預覽埠不會刪除原origin資料，也不會自動搬移。
