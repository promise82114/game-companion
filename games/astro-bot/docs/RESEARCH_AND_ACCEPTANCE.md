# ASTRO BOT 研究與驗收 · 2026-12-02

本次完整閱讀根規格、repo AGENTS、README、架構、UI偏好及模組契約。使用者明確指示忽略外部磁碟規範，以本repo為主。沿用原生ES模組、緊湊14px正文及獨立交易儲存；保留其他遊戲與同時進行的COCOON／Titanfall 2工作。初次開發未公開部署；使用者後續已明確授權commit、push及既有GitHub Pages發布。

## 內容覆蓋與驗收結論

**本體逐件文字與全部杯單已收錄；整體完整攻略驗收尚未通過。** 不能把下表的收錄率當作逐件雙源或PS5實機驗證率。

| 類別 | 預期 | 已收錄 | 查證範圍 |
|---|---:|---:|---|
| 本體獎盃含白金 | 44 | 44 | 杯單及條件跨來源核對；1白金、2金、17銀、24銅；未PS5跳盃實測 |
| 本體一般船員 | 300 | 300 | 全部有位置、操作、判定、補救、來源；多數單一逐關來源 |
| 最終特殊機器人 | 1 | 1 | 與前置300分開 |
| 本體拼圖 | 120 | 120 | 包含五星系各1、最終飛行4、基地11；逐件引用可查 |
| 秘密出口 | 10 | 10 | 全部有目的地、操作與離關警告 |
| 失落星系關卡 | 11 | 11 | 前10關完成後的Final Encore獨立記錄 |
| 動物夥伴 | 14 | 14 | 基地12、動物園2，獨立於300門檻 |
| 扭蛋具名關鍵道具 | 6 | 6 | 不與手填已抽數量相加；150是杯門檻 |
| 追加群組／獎盃 | 4／19 | 4／19 | STELLAR SPEEDWAY 6、WINTER WONDER 3、VICIOUS VOID 5、VICIOUS VOID 2 5 |
| 追加關卡 | 16 | 16 | 12關有分段文字重點；4關仍缺完整連續路線，見下文 |
| 追加機器人 | 27 | 27 | 競速10、冬日7、兩批虛空10 |
| 冬日禮物 | 15 | 15 | 逐件文字地標與操作 |

合計102閱讀單元（含星圖、基地與動物園，不是102個遊戲關卡）、570步、493筆收藏、63杯、182筆來源登錄。來源登錄含重複網址的不同支持結論，不宣稱182個獨立網站。資料版 `2026-12-02.1`，查閱日期逐筆為2026-12-02。

逐件明示 `confidence:交叉核對` 的保守標記數：一般船員73、拼圖37、出口5。基地等多來源紀錄尚未全部逐項標記同一confidence欄位，故這是明示標記下限，不是整體已讀來源數。其餘位置均有至少一個實際查閱來源，但不能宣稱全數獨立雙源。所有項目仍未PS5實機逐點驗證。

主要來源：[PowerPyx逐關索引](https://www.powerpyx.com/astro-bot-100-walkthrough-all-bots-puzzle-pieces-secret-levels/)、[本體獎盃解法](https://www.powerpyx.com/astro-bot-trophy-guide-roadmap/)、[Push Square攻略索引](https://www.pushsquare.com/guides/astro-bot-guide-full-walkthrough-and-all-collectibles)、[官方2025追加公告](https://blog.playstation.com/2025/06/04/astro-bot-five-new-vicious-void-galaxy-levels-special-bots-launch-this-july/)、[官方繁中追加關名](https://blog.zh-hant.playstation.com/2025/06/05/20250605-astrobot/)、[繁中PSN轉錄](https://www.exophase.com/game/astro-bot-psn/trophies/zh-TW/)。全部實際查閱頁面與支持結論在研究JSON及網站設定頁。

## 尚未通過的內容閘門

1. **雙蛙危機／Twin-Frog Trouble、吸力全開／Suck It Up、掌管乾坤／Handhold Havoc、高度膨脹／High Inflation**：目前有救援條件、能力、局部障礙及精確外部影片章節；缺全程連續障礙順序、跳躍時機與安全落點文字。UI逐關顯示警告，不以終點救人一句話冒充完整攻略。
2. **混亂大集合／Megamix Mastery**：已收錄犬→鈸→雄雞分段、L形台反轉及末箱把手，完整落點與視角仍待逐段影像／實機驗證。屬validation pending，不能因此聲稱五關全攻略驗收通過。
3. Helium Heights藍鳥精確秒數仍待查；其他競速藍鳥部分為單源。紅鳥全救援門檻已收錄，單關獎盃只需任一救援；遊戲中先於鳥抵達為準。
4. 查得2026-05新聞版本 `1.019.000`；沒有讀取PS5目前安裝資訊，不宣稱它是2026-12最新執行檔。四群組63杯可交叉核對；未知未來追加不會混入base。
5. 官方繁中名稱非全庫逐項核對。DLC有官方公告／PSN轉錄證據；其餘依範圍標示本站參考譯名。保留原文與aliases。

已擴查英文、日文、繁中、官方公告、PSN轉錄、作者實玩文章、Fandom四關及影片章節。可讀文本不足以補四關全路線；Fandom頁無法存取。影片視讀工具回傳 `GetCursorPos failed / 0x80070005`，未取得可用影片畫面或策略字幕，沒有聲稱看過影片。具體搜尋範圍與補查方法保存在 `research/dlc.json` 的 `researchSearchAudit`／`researchBlockers`，後續應實看關卡影片或PS5逐段重玩，再以觀察記錄補文字及來源信度。

已修正來源差異：基地30一般船員與12動物蛋分計；Machine Learning引言10件與逐項8件衝突採5機器人+3拼圖；Djinny及Go-Go序號按本站路線，不冒充遊戲欄位。前兩星系獨立複核補鐘塔掛鎖／紅按鈕、地板雷射、凍結齒輪與Boss20／60門檻。

## 功能與測試

已完成總覽、下一關／返回閱讀位置、星系側欄、逐關文字與內嵌勾選、完成收合及暫時回看、基地分區、收藏／獎盃預設未完成、即時移除、搜尋與下拉、深連結顯示已完成目標、獨立DLC頁、來源／缺口、版本記錄、備份／預覽匯入與逐鍵撤銷。隱藏關卡解鎖／通關可分別記錄，秘密出口不代填正常出口或目標關。條件樹只提示可執行，不代勾實際跳盃。

| 檢查 | 結果 |
|---|---|
| `games/astro-bot/verify.mjs` | PASS：重現hash、唯一ID、引用、群組、逐關分母、依賴無循環、位置與解法、未知進度保留及錯誤schema拒絕 |
| 根 `scripts/verify.mjs` | PASS；其他既有模組必要資料檢查通過 |
| 根 `scripts/build.mjs` | PASS；含17模組的 `_site/` 已建立，未部署 |
| 根 `scripts/verify-site.mjs` | PASS：954檔、242本機連結、Pages base `/game-companion/` |
| `scripts/verify-astro-bot-browser.mjs` | PASS；全新Edge contexts、合成進度；原始來源預覽及Pages產物兩種路徑均執行 |
| 桌面／手機 | 320、390、768、1440、1920、2560px無橫向溢出；14px正文與右上工具對齊；鍵盤skip link可操作 |
| 資料安全情境 | PASS：收藏跨頁／首頁一致、獎盃獨立、步驟收合、秘密出口分離、跨分頁通知、同欄位衝突、撤銷不覆蓋後續其他欄、保存失敗與重試、重整、JSON匯出、無效／未知schema、未知ID／欄位保留、兩端原文下載、過期預覽及備份失敗停止 |
| 外部載入與隔離 | 0外部請求、0頁面JS錯誤，其他遊戲合成sentinel不變；沒有使用正式備份／profile |
| design-taste-frontend finish gate | **GATE: ERROR**；consistency無法walk1440／390，check逾時exit2；未全部執行，不宣稱技能閘門PASS。遵工具指示不重跑；上列獨立瀏覽器功能／版面檢查另有通過證據 |
| PS5逐點與實際跳盃 | 未驗收 |

瀏覽器結果與截圖放repo忽略的 `outputs/astro-bot/`，不含正式個人進度。初次整站產物檢查曾因另一並行模組缺封面失敗；該封面出現後重新build與驗證已通過，未代改其他模組。

## 交付與公開範圍

本次新增 `games/astro-bot/`、Portal原創文字軌道SVG封面、專屬隔離測試；根build／verify／verify-site僅接入本模組。未改其他遊戲儲存、未讀正式備份、開發階段未commit／push／部署；後續已獲本次發布授權，未修改遠端設定。repo中其他並行變更不屬本次成果。

沿用既有GitHub Pages workflow，Source設GitHub Actions、輸出 `_site/`，相對資源加hash路由。使用者已明確授權本批發布；完整內容驗收尚有上述四關文字缺口及實機限制。

## 本次發布授權

2026-12-02 使用者明確要求「commit push 部屬上線」。發布提交從隔離checkout組成，僅含ASTRO BOT模組及其整合，不包含COCOON／Titanfall 2未提交開發。既有資料缺口保留；正式結果以本批提交的GitHub Actions及線上資源核對為準。
