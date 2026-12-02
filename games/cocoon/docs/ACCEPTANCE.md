# COCOON 本機交付與驗收

日期：2026-12-02。狀態：**Windows本機功能可用；嚴格內容完整驗收仍未完成（S6影片0/11未能核對）**。

## 本次變更

- 新增`games/cocoon/`獨立模組：module契約、74路線／271操作／11先祖／18獎盃資料、原生ES模組介面、進度模型、啟動腳本、研究與驗收文件。
- 既有Portal自動登錄外，僅為COCOON增加cover及build的功能摘要、根資料與產物驗證入口。
- 新增`scripts/verify-cocoon-browser.mjs`。共用交易store維持原樣；其他遊戲資料、ID、儲存與程式未由此工作修改。
- 開工時根目錄已有COCOON／ASTRO BOT／Titanfall規格；工作期間另有其他模組同時變動。它們的檔案與整合差異保留，不算本次COCOON開發成果。
- 2026-12-02 後續使用者授權COCOON範圍commit／push；main推送會觸發既有Pages流程，實際發布結果另依Actions確認。

## 功能狀態

| 項目 | 狀態 |
|---|---|
| 總覽、下一主線步驟、下一缺先祖、完成度 | 已實作 |
| 百分比階段、逐機關正文、提示／解答分層、全顯偏好 | 已實作 |
| 4世界Boss及3射擊遭遇嵌入路線 | 已實作 |
| 11先祖完整文字路線、18杯各自確認 | 已實作 |
| 搜尋、未取得即移出、切功能重設、深連結顯示完成項 | 已實作 |
| IndexedDB、雙分頁、失敗回復及重試 | 已實作 |
| 單筆／整批逐鍵撤銷與衝突阻擋 | 已實作 |
| JSON匯出、原文封存、差異選擇、下載備份確認、過期停止 | 已實作 |
| schema／型別／遊戲／未知ID驗證、未知欄位保留 | 已實作 |
| 舊schema遷移 | 初版無既存舊schema；保留原文並拒收未知版本，沒有清空 |
| 遊戲實機／官方繁中／現行安裝版驗證 | 未完成，不冒稱 |

## 已執行檢查

執行主機Windows；系統PATH的Node是20.18，因此正式資料／建置／瀏覽器檢查皆使用Codex附帶Node **24.22.3**。啟動腳本也會優先取該Node。

| 命令 | 結果 |
|---|---|
| `node --check games/cocoon/dist/{data,model,app}.js`（逐檔） | 通過 |
| `node games/cocoon/verify.mjs` | 9組通過；ID／外鍵、74單元必備欄位、11先祖唯一關聯、18杯、符號修正、獨立進度、精準與整批撤銷、ABA衝突、匯入驗證及保留資料 |
| `node scripts/verify.mjs` | repo全量通過，包含既有遊戲及本次COCOON入口 |
| `node scripts/build.mjs` | 通過，COCOON發布產物建立於本機`_site/games/cocoon/`；這不是公開部署 |
| `node scripts/verify-site.mjs` | 通過；本次觀察17模組、954檔、242本機連結；COCOON的HTML／JS／CSS來源與產物逐檔一致 |
| `node scripts/verify-cocoon-browser.mjs` | Windows Microsoft Edge，7組功能情境，獨立合成context；詳見下表 |
| `git diff --check` | 通過；只有現有CRLF轉LF提示 |

沒有root package.json、lint或TypeScript設定，因此沒有杜撰npm lint／typecheck執行結果。

### 隔離Edge觀察

| 情境組 | 觀察 |
|---|---|
| 路線、劇透與完成 | 初章全部未完成正文可見、解答預設收合；全顯設定有效，關閉可收合；完成收合、取消恢復；整批勾選可撤銷；讀後章不填前章；下一步正確 |
| 跨頁與篩選 | a01在路線勾選後獨立清單減一，刷新保留，獎盃不自動勾；英文／81%／ID搜尋有效；勾完即移出且保留搜尋；切功能重設；完成項深連結可見 |
| 雙分頁與撤銷 | 第二頁收到變更；撤銷A保留另一欄B；同欄後續修改拒絕撤銷 |
| 寫入錯誤 | 合成IDB put失敗，畫面回復未勾選、原進度未變，有錯誤及重試；恢復put後重試成功 |
| 匯入防護 | 確認前進度不變、下載兩端備份、原文／快照保留；另一分頁修改後過期停止；下載失敗禁用套用；錯遊戲、錯版本、壞JSON、未知ID、錯型別拒收 |
| 備份與查漏 | 新context匯入往返值一致；已通關只缺a08顯示81%路線；17杯已勾只提示白金、未自動勾All Done |
| 版面、鍵盤與隔離 | 320／390／768／1024／1440／1920／2560px，每尺寸7種頁面均無水平溢出；鍵盤勾完焦點到下一項、對話框關閉回按鈕；大螢幕工具列與正文右緣對齊；零pageerror、零外部執行期請求；其他遊戲合成哨兵未變 |

結果與截圖在repo ignored `outputs/cocoon/`。人工實際檢視了1440px總覽與390px展開機關截圖，字級依repo14px正文／12–13px次要／18px區塊／24或22px頁標題。

最後回歸曾發現測試腳本把初始「正在開啟本機進度」誤判為載入完成，白金提示斷言偶發提早執行；已將visit等待條件收窄到「本機進度 · 修訂數字」，重跑7組全部通過。不是忽略失敗後沿用前次結果。啟動腳本已通過PowerShell語法解析；本機COCOON網址最後確認HTTP200。

## 設計技能檢查限制

`design-taste-frontend` gate已執行，原工具要求出錯後不要重跑，故保留原結果：

```text
GATE: ERROR (consistency.mjs gave no report (exit 1: Error: Node 22+ is required (no built-in WebSocket in v20.18.0)); check.mjs could not run (exit 2: check: fetch failed))
```

這項Gate未通過，不能用人工或Edge測試冒稱Gate通過。其檢查子程序採PATH Node20且抓取失敗；另外的repo／Node24／Edge測試結果獨立記錄如上。技能的整屏行銷版型、16px字級等與使用者明定的緊湊攻略介面衝突處，以本repo規範為準。

## 尚未解決

- S6影片播放失敗，11項影片核對仍未完成；研究內容不能宣稱全部已完成驗收。
- 真實PS5現版、官方繁中、跳盃未實測；少數Boss計數與92%搬球路序差異明示。
- `G:\git\AGENTS.md`缺失，未假裝讀取。詳見RESEARCH。

本機啟動命令與網址見模組README；現在的攻略功能可使用，請依可見來源限制判讀。
