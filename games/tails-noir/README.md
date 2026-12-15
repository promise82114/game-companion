# Tails Noir（Backbone）白金手冊

PS5 本體、繁體中文、完整劇透的 GitHub Pages 靜態模組。**1.2.0 已補公開來源對話導航：35 張卡、93 個獨立核對項**；公開文字、影片作者說明、畫面抽查及 PS5 未實測分開記錄，見 [研究與驗收](docs/RESEARCH_AND_ACCEPTANCE.md)。

筆的實驗台拾取窗口、取藥後製茶、夢境兩分支、Henry 徽章告別與 Belle 兩種脫困均有當下導航。公開來源支持路線不等於本次 PS5 跑通；True connection 隱藏算法仍有矛盾回報，網站照一般模組公開，PS5實測狀態另行標示。

提供 27 座共用獎盃紀錄、三輪獨立章節路線、54 組同輪條件（含 19 段感情核對）、實際跳盃分流與額外補漏輪。第二輪止於 Act IV Belle，第三輪止於 Act II Samson；有漏杯時不宣稱三輪必定白金。

獨立原生 ES modules，沿用共用 `roadmap-store.js` 和版面呈現層；沒有新增框架、登入、Drive 或 SW。已載入頁面可在斷網後操作，首次離線開啟／離線重新整理不保證。外部影片、攻略只用連結，不載入第三方圖片或嵌入播放器。

## 本機使用

從 repo 根目錄：

```powershell
node games/tails-noir/prepare-data.mjs
node games/tails-noir/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node server.mjs
```

開啟 `/game-companion/games/tails-noir/`。若工作區有人並行重建 `_site`，可另外執行 `node games/tails-noir/preview.mjs`，使用 `http://127.0.0.1:4199/game-companion/games/tails-noir/` 的只讀模組預覽；此入口不提供遊戲目錄。根規格 `TAILS_NOIR_GAME_COMPANION_SPEC.md` 是使用者提供的資料產生來源，不應刪除；`prepare-data.mjs` 僅離線讀取規格，輸出追蹤的 `dist/data.json` 與規格 SHA256。分支行為在 `dist/data.js`，原創短選項與證據在 `dist/dialogues.js`，`dist/app.js` 負責呈現，參考譯名在 `dist/words.js`。根 build 直接複製可維護的 dist，不呼叫外部來源。module標為published，一般建置納入正式目錄，不需 --include-research。

隔離合成資料驗收：

```powershell
$env:TEST_BASE_URL='http://127.0.0.1:4199/game-companion/'
node scripts/verify-tails-noir-browser.mjs
```

沿用既有 Playwright／Microsoft Edge，支援 `PLAYWRIGHT_REQUIRE_FROM`、`TEST_BASE_URL`。截圖及結果放在忽略追蹤的 `outputs/tails-noir/`；不測試個人瀏覽器 profile 或正式備份。

## 路線導覽

左側常駐第1輪、第2輪、第3輪與各自章節，依遊玩順序由上往下排列；章末的上一章／下一章可直接跨到下一輪，不需輪次下拉。額外補漏輪建立後列於第三輪後。閱讀其他輪次不修改遊玩輪次或既有方案；開始下一輪仍由章末獎盃核對與備份入口處理。

## 資料與操作

- IndexedDB：`game-companion.tails-noir.progress.v1`。主要進度、snapshot、import.raw 與 BroadcastChannel 都限本遊戲前綴；無 localStorage／SW／雲端讀寫。
- schema1：steps、operations、trackers、trophies、settings 分開。路線步驟 `tn.r1.a1.01`，獎盃 `tn.t.connection`，條件子項 `r1.tn.tc.19.01`；輪次即獨立 run instance，追加嘗試保留原輪所有紀錄。
- 讀章與遊玩進度分開；「返回遊玩進度」找 activeRun 第一個未完成步驟。轉輪先列實際缺杯、下載備份並確認，再改 activeRun；單純閱讀不改輪次、不清進度。
- 本輪第一次記錄或正式轉入時固定方案。R1 TC 未跳 → R2 混名／信任重試；R1 TC 已跳 → R2 全假名／懷疑。R3 按當時實際身分杯補 Wallace 或混名。開始後不因勾盃改寫該輪路線。
- 姓名以 Howard／Wallace 直接記錄實際選擇；與預期不符時提醒。完成步驟與條件都不代勾 PSN 獎盃。
- 保存交易失敗顯示錯誤並還原有效畫面，可重試。跨頁由 BroadcastChannel 更新；撤銷比較該鍵版本，同鍵已有後續寫入則停止，不覆蓋其他鍵。
- JSON 匯入先封存兩端原文、比較差異、下載復原包並確認；交易檢查原始進度 stamp，過期停止。未知ID／欄位保留並可再匯出，不計入完成率。不支援其他遊戲、平台或schema版本。
- 不提供刪除PS5存檔或自動清理網站紀錄；以新補漏輪取代覆寫舊嘗試。網站JSON不是主機存檔。

使用者已授權本批 commit／push；推送 main 觸發既有 Pages 流程，本模組已納入一般建置與正式目錄，結果以對應 Actions 為準。其他遊戲模組未修改。
