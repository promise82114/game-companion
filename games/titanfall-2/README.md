# Titanfall 2 首輪戰役手冊

PS4 獎盃、PS5 相容遊玩。目標是一次戰役盡量拿盃，兼顧遊玩節奏；不強迫白金、Master、計時或多人。

## 本機啟動

需要 Node.js 24。獨立預覽不受其他尚在開發的模組影響：

```powershell
node games/titanfall-2/server.mjs
```

開啟 <http://127.0.0.1:4192/game-companion/games/titanfall-2/>。獨立預覽只提供本模組及共用資源，返回 Portal 請使用整站啟動方式。

若系統 `node --version` 仍是 v20，本機已存在的 v24 可這樣使用：

```powershell
& 'C:\Users\jin5001\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' games/titanfall-2/server.mjs
```

整站：`node scripts/build.mjs` 後 `node server.mjs`，入口為 <http://127.0.0.1:4190/game-companion/games/titanfall-2/>。`PORT` 可改埠。不同埠是不同瀏覽器儲存區，切換前可匯出、再走保護式匯入。

## 已提供功能

- 四頁：戰役 Roadmap、收藏、獎盃、補完＆挑戰；共用來源抽屜與備份視窗。
- 九章、81個穩定步驟（80必做、1選做計時）；章節及長章子段落可直接切換。每步有前置、具體操作、成功判定、風險及補救。章末核對收藏／故事盃，不鎖下一章。
- 46/46頭盔都有地標、取得方法及帶秒數的影片連結；路線內引用同一筆資料與進度。
- 8/8配置及7/7核心盃攻略；蠻力／北極星共用飛行核心，不多算第八盃。
- 51/51 PS4獎盃含白金。PSN跳盃、路線、頭盔、配置及手填章難度分開確認；達標只提示核對。
- 預設個人目標48座（Master、含多人、排兩計時）；選Hard／Regular各47／46；Master再排多人為45。兩計時全納且不排除其他盃才有白金分母51。
- 未完成內容展開；已完成收藏保留可辨識勾選摘要、可回看／取消。若步驟已勾但關聯項尚未完成，關聯內容仍可見。
- 搜尋涵蓋繁中、英文、ID及M1/M01；收藏／獎盃預設未取得，勾完即移除；切功能重設條件，深連結可顯示已完成項。收藏可批次勾選目前結果。
- 獨立本機交易儲存、跨分頁廣播、單筆／批次條件撤銷、保存失敗回復與重試。連續快速操作依序保存。
- 備份、完整原文封存、逐差異選擇還原；先保護兩端原文、下載復原備份並明確確認，交易時重驗預覽。壞JSON、重複鍵、錯誤遊戲／版本／型別、未知ID與過期預覽拒絕套用。未知欄位保留，未知ID原文可匯出。
- 首次在線載入並安裝本模組Service Worker後，可離線重新整理與閱讀／勾選；外連影片需網路。不下載攻略圖片或影片。

## 儲存與安全範圍

`game-companion.titanfall-2.progress.v1` IndexedDB；只使用此模組的 `records`。schema1的 `steps`／`helmets`／`loadouts`／`trophies`／`settings`／`missions` 各自保存，附 `profileId`、`readingPosition`、`expandedOverrides`。進度、快照、匯入原文與SW快取皆限定 `game-companion.titanfall-2.`；不讀寫其他遊戲、舊站、PSN或Google Drive。

`dist/store.js` 由產生器從 `shared/roadmap-store.js` 原樣產生，驗證逐字一致，讓離線依賴也位於自己的scope內；共用正本未修改。SW只攔截本模組scope的GET，只清本模組cache前綴。來源與schema不變時不遷移，不提供破壞性歸零功能。備份是網站紀錄，不是遊戲存檔。

攻略正本是根規格與 `scripts/prepare-data.mjs` 的編輯補充；固定M/H/L/T和步驟後綴不隨排序變更。`data.json` 保存規格SHA256。中文章節／配置／獎盃為本站參考譯名，不冒稱官方。

## 驗證命令

```powershell
node games/titanfall-2/scripts/prepare-data.mjs
node games/titanfall-2/verify.mjs
node games/titanfall-2/verify-browser.mjs
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
```

瀏覽器測試先啟動4192伺服器，使用Edge／Playwright，全為全新context及合成資料。`PLAYWRIGHT_REQUIRE_FROM` 可指定已安裝的Playwright起點；`TEST_URL` 可改驗證網址。產出截圖在本模組 `outputs/`（不追蹤）。不安裝套件、不使用現有profile或正式備份。

研究、驗證證據與未驗收事項見 [交付紀錄](docs/IMPLEMENTATION.md)。本批已獲使用者授權commit／push，沿既有main GitHub Pages流程發布；實際部署結果以對應Actions為準。
