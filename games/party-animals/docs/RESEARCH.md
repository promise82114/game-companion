# 猛獸派對 PS5 查證紀錄

研究基準見 [使用者規格](../../../PARTY_ANIMALS_GAME_COMPANION_SPEC.md)。網站中的 S1 至 S23 保留證據入口，另含 S1b。中文成就與地圖名稱為本站參考譯名，保留英文名稱以便對照。取得方法依獎盃條件及社群攻略編寫，個人估時可調。

| 區域 | 本次查證 | 玩家端仍需核對 |
| --- | --- | --- |
| PS5 獎盃 | 28 座，13 銅、11 銀、4 金。Platinum Animal 是 92 項成就的金盃。征戰四方與觀戰投擲皆以結算超過 6 名人類玩家的正文為準。 | 個別跳盃時點、平台資料同步及重登後的補跳。 |
| PS5 版本 | 台灣 PS Store 確認正式譯名《猛獸派對》、常時連線、PS Plus 及八人上限。官方支援確認 PS 手把在有空位的自訂房按 L1 + R1 可加入分割畫面。PlayStation 預告確認危機模式登上 PS5。 | 分割畫面的 PSN 跳盃細節、危機角色勝利計數和房型。 |
| 成就 92 計數 | Xbox 與 Steam 顯示 116 項。Xbox 本體含總結共 93 項，五批免費更新共 23 項。Xbox 社群曾用更新的實驗室或擂台成就湊足 92。 | PS5 清單的實際總量、追加可計入範圍，以及哪些模式與設定合法計入。全部候選初始為待核，玩家核對時可留下版本。更改遊戲版本後，其他版本的判定會暫列待核。 |
| 自訂地圖 | PSN 確認每張不同地圖一勝及結算 7+ 真人。舊 Xbox 攻略列出 9 生存＋9 得分＋2 街機，與本站 19 張 Classic 候選分屬不同時期及用途。Xbox 社群另有以魚投擲達成觀戰成就的案例。 | PS5 實際可計入地圖與變體、是否可跨場累積觀戰擊暈、拍照杯的房型與最低人數。 |
| 週任務與 XP | 官方早期 FAQ 指出週任務在快速對戰完成、自訂 XP 有每日上限。獎盃正文要求單週 4 項及連三週全清。 | 當前重置時間、每週實際任務數、首尾週認定、XP 曲線與各模式上限。 |
| 任務與地圖 | 比對跨平台條件。另以 Xbox 社群攻略補上冰槍反彈、荒島排球、觀戰投魚來源。 | 三星精確門檻、19 圖現行分組、地圖輪替、PS5 物理判定與官方繁中用詞。 |

- PS5 盃色與條件。[PlayStationTrophies](https://www.playstationtrophies.org/game/party-animals/trophies/) · [The Hunt](https://trophies.fbritoferreira.com/games/party-animals-npwr42319-00) · [TrueTrophies](https://www.truetrophies.com/game/party-animals/trophies)
- PS5 平台規格、分割畫面及危機模式。[台灣 PS Store](https://store.playstation.com/zh-hant-tw/concept/10010023) · [官方分割畫面 FAQ](https://wp-support.partyanimals.com/2025/05/08/how-do-i-play-local-split-screen-with-multiple-players/) · [PlayStation 官方預告](https://www.youtube.com/watch?v=4W3ZBnnsCfY)
- 跨平台成就、Xbox 追加計數和舊地圖經驗。[Xbox 成就總表](https://www.trueachievements.com/game/Party-Animals/achievements) · [Steam 成就總表](https://steamcommunity.com/achievements/1260320?l=english) · [Xbox 的 92 項計數](https://www.trueachievements.com/a405862/platinum-animal-achievement) · [Xbox 自訂地圖案例](https://www.trueachievements.com/a405886/fight-everywhere-achievement)
- 遊戲模式。[快速對戰 FAQ](https://wp-support.partyanimals.com/2023/08/22/quick-match-faq/) · [自訂房 FAQ](https://wp-support.partyanimals.com/2023/08/22/custom-game-faq/)

`G:\git\AGENTS.md` 在本機沒有對應磁碟。已依 repo 的 AGENTS.md、架構、模組契約、介面偏好與版面規範完成本機實作，PS5 真實跳盃及線上配對尚待實機驗收。

## 本機驗收

2026-12-31 使用 Node.js 24.22.3，根資料驗證、建置與產物驗證通過。Pages 產物包含 22 個模組，檢查 1,032 個檔案與 333 個站內連結。

- 資料與模型驗證涵蓋 28 盃、92 個本體候選＋23 個追加候選、另 1 個總結成就、19 圖／66 項專屬成就、10 階段、91→92 計數、三週中斷、時區與自訂地圖去重。
- 隔離 Edge 以 Pages 子路徑載入同一份 `_site/` 產物，量測 390 到 2560px 間的 10 個指定寬度，驗證 9 個手機功能頁。以合成進度確認跨頁與跨分頁更新、衝突撤銷、儲存錯誤重試、備份跨瀏覽器 context 往返、過期匯入阻擋及版本變更後重新列為待核。
- 本機未提交、推送或公開部署。
