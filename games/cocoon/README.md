# COCOON 私人白金手帳（本機版）

2026-12-02，PS5 本體。74個機關／遭遇單元、11位月亮先祖、18座獎盃；有完整操作文字，並非只有流程摘要或外連。**本機功能已驗證，但規格要求的收集影片逐項核對仍未完成，不宣稱完整攻略內容已驗收。**

## Windows 啟動

從repo根目錄執行：

```powershell
powershell -ExecutionPolicy Bypass -File .\games\cocoon\Start-Local.ps1
```

此腳本優先找本機Codex附帶的Node 24，否則用PATH中的Node（須24以上），執行COCOON資料檢查及既有repo建置，再以原有`server.mjs`啟動。保留終端視窗，結束時Ctrl+C。

網址：[COCOON 本機攻略](http://127.0.0.1:4190/game-companion/games/cocoon/)。若4190已有本repo服務在執行，建置後直接開網址即可，不用再開第二個服務。

也可用Node 24在repo根目錄執行：

```powershell
node games/cocoon/verify.mjs
node scripts/build.mjs
node server.mjs
```

伺服器只綁定127.0.0.1，攻略素材均本機提供。外部來源與影片由使用者點連結另開；沒有登入、後端、Drive、SW或網站執行期套件下載。

## 使用

- 「繼續下一步」跳到第一個未完成主線機關；閱讀後章不代填前章。完成故事但漏81%先祖時可直接查漏。
- 路線未完成內容展開、解答預設收合；勾「顯示全部完整解答」可保存偏好。完成機關會收合，取消完成恢復；已完成也可回看。
- 先祖與獎盃是獨立欄位；見釋放動畫勾先祖，見PS5列表確認後再勾獎盃。白金不自動填寫。
- 先祖／獎盃預設未取得，勾完立即移出；切主要功能重設搜尋、狀態及種類。深連結可顯示已完成目標。
- 「勾選本階段路線完成」只改路線；可以整批精準撤銷。後續修改同欄位會阻擋舊撤銷，不覆蓋新紀錄。
- 操作即保存，失敗回復畫面、顯示錯誤及重試。請定期下載JSON；這不是遊戲存檔備份。

## 儲存與架構

原生ES modules，遵循repo各遊戲獨立頁面模式；直接使用唯一本機交易store `../../shared/roadmap-store.js`，未重構其他模組。追蹤來源在`dist/`，不是可刪產物。

- `dist/data.js`：自行整理的繁中機關操作、來源、收集與獎盃關聯；無外部圖片副本。
- `dist/model.js`：schema1，steps／ancestors／trophies／settings分開。ID沿用規格a01～a11、t-a01～t-a11與7個指定獎盃ID；機關ID另穩定定義。
- IndexedDB `game-companion.cocoon.progress.v1`。snapshot、import.raw與BroadcastChannel皆使用`game-companion.cocoon.`前綴。沒有讀寫舊站或其他遊戲。
- 匯入先在本DB封存兩端原文，再驗證遊戲／版本／型別／ID。未知欄位保留；未知ID依本遊戲規格停止覆蓋，原文仍可匯出。
- 顯示差異、逐筆或全選來源、下載兩端備份、確認保存後，用原始本機JSON作條件交易提交；過期即拒絕。匯入前快照獨立保存。
- 初版沒有既存COCOON舊schema可遷移；不把拒收未知版本稱為完成舊版遷移。不清空有效紀錄；損壞資料可下載原始封存。

## 驗證

```powershell
node games/cocoon/verify.mjs
node scripts/verify.mjs
node scripts/build.mjs
node scripts/verify-site.mjs
node scripts/verify-cocoon-browser.mjs
```

瀏覽器驗證沿用repo的Playwright與Windows Edge，全新context及合成資料。若預設Playwright位置不在本機，先設定：

```powershell
$env:PLAYWRIGHT_REQUIRE_FROM = "$env:USERPROFILE/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/placeholder.js"
```

沒有root package.json、lint或TypeScript專案；以Node語法檢查、資料／模型測試、根驗證、建置與瀏覽器驗證取代不存在的指令。

詳見[研究紀錄](docs/RESEARCH.md)及[驗收紀錄](docs/ACCEPTANCE.md)。2026-12-02 後續使用者已授權本模組commit／push；main推送會觸發既有Pages流程，發布結果以該次Actions為準。
