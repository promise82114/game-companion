# 魔物獵人物語 · 騎士手帳

《Monster Hunter Stories》2024 重製版，適用 PS4 與 PS5 相容遊玩。0.1.1 為研究預覽，補入圖鑑 108/108 畫面、最終戰、友情回報及限定蛋的對照證據。

## 本機預覽

從 Game Companion 根目錄以 Node.js 24 執行。

```powershell
node games/monster-hunter-stories/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

開啟 [本機遊戲目錄](http://127.0.0.1:4190/game-companion/)、[本機騎士手帳](http://127.0.0.1:4190/game-companion/games/monster-hunter-stories/) 或 [GitHub Pages 研究預覽](https://promise82114.github.io/game-companion/games/monster-hunter-stories/)。一般建置會將此研究預覽納入 `_site/`，遊戲目錄標為「開啟研究預覽」。

隔離瀏覽器驗收可讀取本機伺服器或直接攔截同網址並從建置產物供檔。沿用 repo 的 Playwright 執行環境定位方式。

```powershell
$env:TEST_FROM_ARTIFACT = '1'
node scripts/verify-monster-hunter-stories-browser.mjs
```

需要指定既有 Playwright 套件位置時，將 `PLAYWRIGHT_REQUIRE_FROM` 指到該套件所在 `node_modules` 下的定位檔名。可設定 `MHST_SCREENSHOT_DIR` 保存驗收截圖。

## 使用方式

- 從「繼續遊玩」回到最早的未完成步驟，也可在「故事路線」下選任一階段。路線內可直接核對相關收藏、討伐與已跳盃項目，各清單共用同一筆紀錄。已完成的步驟收合說明，重要警告仍可見。
- 收藏預設未完成，勾完立即移出。可個別核取或批次選取，整批更新可一次撤銷。區域索引依故事順序列出項目，可跳到已取得或未取得的清單列。
- 戰鬥可搜尋數字、名稱與常用別名。故事變體和一般傾向各有出招提示。
- 隊伍可分別記故事戰鬥、故事探索及競技場。基因預覽用於比較格位、覆蓋和 Bingo。
- 獎盃依玩家在 PSN 上看到的結果勾選確認。完成度方塊可按品級或收藏類型查缺項。遊戲內累計次數請在遊戲確認；舊版手填計數仍會隨進度 JSON 和復原備份保留。
- 「備份與還原」支援進度 JSON 及完整復原備份。匯入可逐項勾選差異，下載兩份原文的復原包並確認後套用。

使用 `game-companion.monster-hunter-stories.progress.v1` IndexedDB 和 schema 1。匯入封存及逐筆修訂均保存在同一模組。兩分頁改同項時可辨識過期操作，撤銷只反轉仍相符的項目。網站資源為靜態文字、程式與原創符號，遊戲畫面及影片以外連提供。

見 [研究覆蓋與驗收](docs/RESEARCH_AND_ACCEPTANCE.md) 與 [PS4 逐項驗收清單](docs/PS4_ACCEPTANCE_CHECKLIST.md)。
