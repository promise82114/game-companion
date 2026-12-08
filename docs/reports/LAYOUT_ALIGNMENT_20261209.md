# 全模組版面與資料面板統一紀錄

日期為 2026-12-09。依 [共通規範](../UI_LAYOUT_STANDARD.md)套用全部 17 款遊戲。調整前差異保留於 [2026-12-08 清點報告](LAYOUT_BACKUP_SYNC_AUDIT_20261208.md)。

## 實作範圍

- 全部側欄採 244／195px，720px 以下轉收合選單。主工作區採 1620px 最大外框、靠側欄右側起算、相同斷點內距。資料工具列與正文共用左右邊緣。
- 備份入口與標題統一為「備份與還原」，視窗採 850px、85dvh、桌面 24px／手機 16px 內距。標題右側關閉，支援 Escape、焦點返回與窄螢幕操作。
- 本機匯出／匯入集中排列，原有完整備份能力如實標示，復原來源與快照集中在進階復原。初始化保留獨立區塊及原本的保護程序。
- 已有 Drive 的 EDF WB／WB2、IRON RAIN、Talos II、Thank Goodness 統一右上及備份內的 Google Drive 同步入口、850px 面板及資訊順序。沿用原有連接、授權驗證、配對、衝突與復原事件。
- Google 面板依序呈現連接狀態、本次授權安全驗證、同步操作、配對差異、操作結果。從備份轉入同步時關閉背景備份視窗。
- 其他 12 款依既有設定提供本機備份。各遊戲主題、資料、ID、schema、namespace 與雲端 adapter 沿用原契約。

## 共用來源與跨電腦維護

`shared/ui-layout.css` 管理外框與面板尺寸，`shared/ui-layout.js` 接合既有 DOM 控制項；資料保存與同步仍由各模組處理。HTML 的遊戲名稱與同步能力來自各模組設定，資料／建置檢查驗證入口與實際設定一致。

四款 SW 模組使用同來源產生的本地副本。建置自動更新、verify 逐字核對，SW 新增兩個共用資源並遞增自己的 cache 版本，清理前綴保持各遊戲隔離。其餘模組使用網站根 `shared/`。共用呈現版本可由 HTML 根節點的 `data-gc-layout-version` 核對。

## 驗證紀錄

所有瀏覽器資料使用合成資料與全新 context，Google 同步使用既有合成服務。完整回歸後，針對面板收尾及取消選檔修正另行重跑受影響套件，以下記錄各套件的最後結果。

| 檢查 | 結果 |
| --- | --- |
| `node scripts/verify.mjs` | 通過 17 款資料／模型、來源保護、既有識別與共用副本一致性檢查 |
| `node scripts/build.mjs` | 成功產生全部 17 款本機網站與四款 scope 內副本 |
| `node scripts/verify-site.mjs` | 通過，964 檔案、276 個本機連結 |
| `node scripts/verify-sync.mjs` | EDF 兩款合成三方比較、412、競爭、帳號隔離與結果未知復原通過 |
| `node scripts/verify-cloud-guard.mjs` | 兩款 adapter 在未驗證前阻擋寫入通過 |
| `node scripts/verify-layout-browser.mjs` | 17 款 × 10 尺寸共 170 組幾何通過，沒有整頁水平溢出或 pageerror |
| 備份面板 | 17 款各反覆開關三次，標題、18px 字級、850px 桌面寬度、Escape、焦點返回、無重複 ID、JSON 下載與取消選檔皆通過 |
| 手機面板 | 390px 視窗下全部備份與五款同步面板皆為 358px；備份內距 16px、高度不超過 85dvh，沒有內部水平溢出 |
| Google 面板 | 五款右上入口皆只有一份；從右上或備份內開啟時保持單一前景視窗，未連接時上傳停用 |
| 離線 | EDF WB／WB2、Thank Goodness、Titanfall 2 在新 context 安裝自己的 SW 後，斷網重開仍載入共用 JS／CSS 並維持共同幾何 |

20 套瀏覽器回歸各自的最新結果均通過。包含新版面套件、Portal／EDF 整合、EDF 合成同步、共通介面、Thank Goodness、Talos II 與導航、Grounded、IRON RAIN 與導航、Mycopunk、無双OROCHI Z、BALL x PIT、DQ3、靠左一些些、人中之龍８、Cat Quest II／III、ASTRO BOT、COCOON。Titanfall 2 的本次呈現與離線範圍由跨模組版面套件檢查，資料與模型由根 verify 覆蓋。

證據在忽略追蹤的 `outputs/layout-alignment/`，包含 `results.json` 的逐尺寸量測、`regression-summary.json` 的 20 套彙整、各遊戲桌面／手機／平板／1920／2560px 截圖、備份與同步面板圖、各次回歸日誌及對照圖。已檢視最後截圖中的側欄、內容邊緣、手機收合與面板排列，修正同步入口重複及舊選檔控制項仍露出的情形。

`git diff --check` 通過，文件相對連結已核對。2026-12-09 使用者已授權將本批提交、推送至 main，沿既有 GitHub Pages workflow 部署；發布結果以對應提交的 Actions 與正式資源核對為準。

## 既有測試的必要校正

- ASTRO BOT 的 Playwright 路徑原本寫死另一台電腦的使用者資料夾，改用 repo 既有 `browser-runtime.mjs`，保留原本環境變數並支援共通 `TEST_BASE_URL`。
- Talos 的標題斷言對齊本次統一名稱；EDF 同步測試由保留的狀態 title 檢查完成狀態，按鈕同時顯示共同名稱與目前狀態。
- 無双OROCHI Z 的摘要測試原本仍搜尋舊 `div`，改用目前摘要按鈕的穩定識別。
- 人中之龍８的測試預期對齊既有「椰奶糕（Haupia）」中文優先內容。
- 靠左一些些、Cat Quest III 與 Mycopunk 的查漏測試改為點擊後驗證保存值及項目移除，符合勾完立即移出未完成清單的行為。

另修正 Mycopunk 的實際取消選檔行為。`previewImport` 在沒有檔案時先返回，保留備份面板；有檔案時繼續原有原文保護及差異確認流程。完整 Mycopunk 套件與跨模組選檔取消測試在修正後皆通過。

## 左上識別區補正（同日）

使用者指出上一批只統一側欄外框，遺漏了內部返回入口、圖標及名稱樣式。本次將全部 17 款左上識別區改由同一呈現層產生：上方「← 遊戲目錄」，下方遊戲首頁連結、32px 共用圖標、16px／600 遊戲名稱與 12px 副標，圖文間距 12px。沿用現有名稱，雙語名稱中文先顯示，長名稱換行。

Mycopunk 的手機選單收進 dialog 時，識別區留在頁面上，桌面時移回側欄；保留跳至主內容入口的鍵盤順序。原品牌節點隱藏，保留既有模組裝飾程式的查找相容。工具列原先重複的遊戲目錄入口一併隱藏。四款 SW 快取各遞增一版，共用呈現版本為 `20261209.2`。

本次隔離版面套件增加 17 款 × 10 尺寸的識別區可見性、左緣、圖標寬高、主副標字級，以及實際點擊遊戲首頁／遊戲目錄連結驗證；同時重跑原有備份、同步面板與四款離線檢查。Mycopunk、Cat Quest II／III、COCOON 的操作回歸亦通過，資料、建置及網站產物檢查通過。

COCOON 測試的 `setChecked` 會在勾選後項目即時移除時等待已消失的 checkbox；改為確認原狀態、點擊並等待已保存修訂，保留原有保存及後續狀態斷言。這是測試等待方式的校正，遊戲保存流程沿用。

截圖與逐尺寸量測保存在忽略追蹤的 `outputs/layout-alignment/`；17 款左上區域對照為 `identity-contact.png`，本次回歸日誌另見 `outputs/identity-regressions/` 及 `outputs/layout-alignment/regressions/`。

## 人工與環境驗證範圍

本機隔離測試能驗證幾何、互動、合成同步與離線資源。另一台實體電腦、真實 Google 授權與正式網域的條件寫入仍需由使用者實測。既有遊戲資料與研究限制沿用各模組說明。
