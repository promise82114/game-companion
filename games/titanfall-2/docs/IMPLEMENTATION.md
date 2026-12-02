# Titanfall 2 實作與驗收紀錄

日期：2026-12-02；模組1.0.0；攻略2026-12-02.1；schema1。

## 範圍與規範

已讀repo AGENTS.md、README、ARCHITECTURE、MODULE_CONTRACT、UI_PREFERENCES及完整Titanfall規格；參考Cat Quest III的本機交易／保護匯入與共用store。必讀外部 `G:\git\AGENTS.md` 無法讀取，環境沒有G槽，已向使用者回報；未宣稱已讀。

本機原生ES modules，沒有新增框架、中央帳號或同步。四功能與兩個共用對話框；正文14px、次要12～13px、標題24px（手機22px）、區塊18px，控制點擊範圍獨立保留。沿用現有導航與內容布局；使用者的緊湊攻略閱讀規範優先於design-taste技能的行銷頁大圖、每螢幕一區及動態展示規則。圖示／Portal封面為原創示意，不冒稱遊戲官方素材。

## 正式資料覆蓋

| 項目 | 數量 | 備註 |
| --- | ---: | --- |
| 戰役 | 9章 | 逐章自由導航，M04～06可依Part切換 |
| 路線步驟 | 81 | 80必做、1選做；關聯收藏及跳盃各自確認 |
| 頭盔 | 46 | 分章1/2/6/9/8/11/3/3/3；地標、方法、影片秒數 |
| 配置 | 8 | L01～L08；解鎖與核心擊殺分開 |
| 核心盃 | 7 | Flight共用，沒有以配置數當核心數 |
| PS4獎盃 | 51 | 正式總數含白金不變；個人目標集合獨立推導 |
| 來源 | 9 | 逐筆sourceIds，網站來源抽屜；非實機證明 |

## 研究缺口補查

- [PowerPyx主攻略](https://www.powerpyx.com/titanfall-2-trophy-guide-roadmap/)及[Robot Army專頁](https://www.powerpyx.com/titanfall-2-robot-army-pied-piper-trophy-achievement-guide/)重讀：M06.3取得模組目標期間啟動三組架；保留六台同時存活的要求。內嵌影片ID為 `U1P9wSErrGA`，瀏覽工具無法讀取embed，沒有逐幀觀看。
- [Achievement Guides](https://achievementguides.com/guides/titanfall-2)補到三架文字地標：目標更新陽台下門旁、穿門右轉跨欄到庭院對面、04建築樓梯上左側。路線明示為單一文字補查。[Wiki](https://titanfall.wiki.gg/wiki/Robot_Army)可交叉確認起重機碟形天線區，但未提供三架精確順序。與H29～37交錯仍未證實，Part3全程警示。
- [Gameranx末章頁](https://gameranx.com/features/id/80007/article/titanfall-2-all-43-collectible-locations-every-nook-and-cranny-guide/10/)重讀，確認A30、B4、R5三地標及依序排列。主攻略確認大量步兵通道位於泰坦戰後，但沒有足夠證據把該場景精確插入三頭盔之間；新BT起持續提示，不把編輯排列說成實測順序。殲滅影片ID `Q-QH4GSr8rM`。
- [Gameranx Beacon頁](https://gameranx.com/features/id/80007/article/titanfall-2-all-43-collectible-locations-every-nook-and-cranny-guide/7/)重讀，確有子章差異：該文H27～28標Part1、H29～30標Part2，其餘Part3；本模組依使用者規格S4採27～28 Part2、29～37 Part3。位置文字與分組來源分開，遊戲選章仍待核對。
- [PowerPyx頭盔影片](https://www.youtube.com/watch?v=xfof8OTG1N4)及[randomChievos影片](https://www.youtube.com/watch?v=J0A7GnAnh7E)本次頁面不可讀；46秒數承接使用者規格已核時間軸，驗證URL格式和秒數，沒有聲稱重新播放或確認影片永遠可用。
- [EA PS4繁中手冊](https://eaassets-a.akamaihd.net/eahelp/manuals/titanfall-2-ps4-cn.pdf)可支持鐵馭、泰坦、任務選擇、網路、配置等用語，但不含逐項章／配置／獎盃名稱；本站中譯仍保留參考標示。
- 本次搜尋多人現況只有非官方動態狀態／舊報導，無PS4即時配對成功證據；未登入帳號或做真實連線驗收，因此不宣稱現在一定能配對。多人可從個人目標排除。

## 測試證據

記錄最終執行結果於本節；全部僅合成資料與隔離context。正式個人資料未讀取。

- `verify.mjs`：最終1,135項計數檢查通過（含規格hash、ID、關聯、目標48/47/46/45/49/51、單筆與批次撤銷、整批衝突原子拒絕、過期拒絕、未知欄位及錯誤版本／ID）。另逐字比對產生的store與共用正本、逐個核對M/H/L/T連續穩定ID及同章無重複DOM ID。
- `verify-browser.mjs`：最終134項檢查通過；四頁切換、同步／同欄撤銷衝突、快速連續勾選皆保存、寫入失敗與重試、匯入先備份／過期／下載失敗、超過10MB／壞JSON／重複鍵／錯誤版本與未知ID拒絕、全新context還原、閱讀位置重載、鍵盤與焦點、來源對話框、離線重整及保存。零pageerror、零自動外站請求。前兩輪122項為較早的基線。
- 320／390／768／1024／1440／1920／2560px檢查沒有整頁水平溢出；寬螢幕工具列右緣與正文對齊。1440與390截圖已人工檢視。
- 整站資料 `scripts/verify.mjs` 已通過，包含既有模組回歸。
- 最終 `scripts/build.mjs` 與 `scripts/verify-site.mjs` 通過：17模組、954檔、242個本機連結。早期COCOON缺檔及並行重建 `_site/` 曾造成暫時失敗；沒有修改其他模組避開檢查。根build由各模組共同使用，需避免同時刪除／重建產物。
- `git diff --check` 通過。
- design-taste技能gate的quick檢查回報「0 FAIL, some checks did not run」；consistency無法完成1440／390步行檢查，layout checker逾時（exit2），未取得可lint的頁面。因此不能當作完整設計gate通過；採用已實際通過的Edge隔離檢查與人工截圖核對。該技能行銷頁的版面／效果規則與使用者指定攻略UI不一致的部分不套用。

## 尚未實機驗證

PS4／PS5逐件跑酷、手把操作與PSN跳盃；Master選章補盃；多人即時配對；Beacon三架相對頭盔的精確交錯；末章條件盃與三頭盔精確交錯；Beacon實際子章分組；影片逐幀與官方逐項名稱。不以資料完整或瀏覽器通過冒充遊戲實機驗收。

本批已獲使用者授權commit／push，沿既有main GitHub Pages流程發布；實際部署結果以對應Actions為準。根規格及其他並行開發的遊戲檔案維持原任務所有權；本次只新增Titanfall模組、封面、必要build／verify註冊及README／架構索引。最終產物檢查逐檔確認Titanfall來源與artifact一致。測試伺服器已停止，可依README自行啟動。

## 發布前隔離快照驗證

使用者於2026-12-02授權commit／push。只從原HEAD加入Titanfall模組及必要註冊，排除ASTRO BOT／COCOON未提交內容。該實際提交快照的整站verify、verify-sync、build及verify-site均通過：15模組、942檔、223本機連結；Titanfall仍為1,135項邏輯檢查。既有134項隔離瀏覽器檢查適用未變更的產品程式。部署結果另以本次提交的GitHub Actions為準。
