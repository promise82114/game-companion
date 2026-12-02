# ASTRO BOT — Game Companion 完整交付規格

版本：1.0｜2026-12-02｜PS5｜繁體中文｜完整劇透

## 1. 目標與交付邊界
建立可部署 GitHub Pages、亦可本機啟動的私人遊玩進度控制台。以本體白金為主線，免費追加內容獨立追蹤。文字攻略優先，不收錄大量圖片、不盜連圖片、不自動載入影片；外部圖文與影片只作補充。無帳號、後端、付費 API、排行榜或自動研究排程。保留既有 repo 規範及功能。本文是完整產品與工程需求，並非已完成的逐關攻略資料庫；資料研究是本次開工範圍的一部分。

## 2. 資料基準與研究閘門
以下為前輪規劃基準，尚未於本次交付重新查閱原頁，不得當作已核實資料：本體44杯（含白金）、300個本體機器人加最終特殊機器人、120拼圖、10秘密出口、11失落星系關卡、扭蛋150個白金門檻；追加四組19杯、16關，合計63杯。不得將追加機器人計入本體300個門檻。最新版本可能另有追加內容，開工時重新確認 PS5 獎盃群組與遊戲版本。預估15–20小時、難度3/10僅供參考。無永久錯過、可重玩等結論也須核實。

研究入口（候選，尚未於本次驗證網址有效性）：
- https://www.powerpyx.com/astro-bot-trophy-guide-roadmap/ — 獎盃、前置、白金路線。
- https://www.powerpyx.com/astro-bot-100-walkthrough-all-bots-puzzle-pieces-secret-levels/ — 逐關收藏索引；若失效從站內搜尋。
- https://www.truetrophies.com/game/ASTRO-BOT/trophies — PS5獎盃群組核對。
- https://www.pushsquare.com/ — 搜尋 ASTRO BOT 獎盃與關卡攻略。
- https://www.polygon.com/ — 搜尋秘密出口攻略。
- https://blog.playstation.com/ — 官方免費更新公告、關卡與版本範圍。
- https://psnprofiles.com/ — 核對獎盃列表與群組。

逐項記錄 sourceId、URL、標題、實際查閱日期、平台、版本、支持結論、可信度（官方明示／交叉核對／單一來源／推論／待查／實機驗證）。不得宣稱未實際查閱的來源已查證。自行撰寫繁中攻略，不大量轉載。原文名稱保留；未核實中文標暫譯。影片連結需驗證對應關卡與時間點，不能猜測。網路受限時列出缺項及補查方式，繼續可驗收的架構工作，不假裝內容完整。

## 3. 資訊架構
- 首頁：本體獎盃、收藏分類進度、下一步、DLC分組進度、返回遊玩位置；各統計可點擊查漏。
- Roadmap：星系→關卡→按行進順序的操作單元；關卡內混排機器人、拼圖、秘密出口、特殊操作及獎盃提醒。可任意跳章。
- 收藏：機器人（一般／VIP）、拼圖、秘密出口、隱藏關卡、扭蛋數量與具名關鍵道具。預設未完成；關卡及類型篩選。
- 本體獎盃：逐杯條件、前置、最佳時機、補救、關聯關卡及實際跳盃勾選。
- 免費追加內容：依獎盃群組分段，獨立關卡攻略、收藏與獎盃，未來資料驅動擴充。
- 資料與設定：版本、來源、缺口、備份、匯入預覽與還原。

## 4. Roadmap 主幹與研究清單
以下為導航骨架而非完整關卡清單。各星系須研究全部正常關、Boss、角色主題關、隱藏挑戰、星圖飛行事件及解鎖條件；按實際可進入時機排列，不能只按獎盃分類。

| 階段 | 操作與驗收 | 順路及補救 |
|---|---|---|
| Crash Site 初期 | 熟悉基地、解鎖系統、進入第一星系 | 記錄基地可取得收藏與需回訪門檻 |
| Gorilla Nebula | 逐關正常通關，取得當下可取得收藏 | 特別核對 Az-Tech Trail 秘密出口、VIP與基地互動前置 |
| Tentacle System | 主關、Boss、角色關與可解鎖挑戰 | 插入特殊能力條件杯與秘密出口 |
| Serpent Starway | 逐關清掃及隱藏挑戰 | 記錄星圖事件及回訪需求 |
| Camo Cosmos | 逐關清掃及角色關 | 對應角色、扭蛋與特殊操作 |
| Feather Cluster | 清掃最後主星系 | 補齊挑戰與主線前置 |
| 最終主線 | 通關最終Boss及劇情 | 不將劇情完成等同白金 |
| Lost Galaxy | 逐一從原關卡解鎖秘密出口，再完成失落星系關卡 | 可在主線途中完成；秘密出口與正常出口分開追蹤 |
| Crash Site 回訪 | 補齊基地收藏、扭蛋、拍照、角色互動 | 前置達成時即提示，缺道具時定位扭蛋 |
| Great Master Challenge | 核對300機器人及120拼圖等實際解鎖條件，完成挑戰 | 最終特殊機器人獨立記錄；提供分段操作及失敗重試技巧 |
| 白金查漏 | 確認每座實際跳盃 | 缺項直接定位關卡／基地，不要求重開周目 |
| 免費追加內容 | 按群組完成挑戰與獎盃 | 不阻塞本體白金 |

每個關卡必須提供：進入前置、正常通關目標、收藏總數、依實際路線排序的逐項位置、地標與方向、所需能力、操作、成功判定、錯過後重玩方式、關聯獎盃、外部精確參考。分歧出口前先提示是否會結束關卡；核對取得物是否立即保存。不得以「看影片」代替文字解法。關卡無收藏亦需明示。所有正常出口、秘密出口、隱藏關卡解鎖及完成是不同事實。

研究示例（不是正式攻略）：Az-Tech Trail 的四火把秘密出口、Crash Bandicoot VIP 與 Let's Twist Again；Thick As Thieves 的 Nathan Drake、Lara Croft 與拍照功能。前輪曾提出64拼圖解鎖拍照，必須重新核對，不可直接寫入正式資料。逐一核對所有關卡特殊操作杯、基地互動杯、扭蛋門檻與道具前置。特殊杯應在操作點之前提示，完成後仍須手動確認跳盃。

## 5. 免費追加內容
| 群組（暫定） | 基準 | 研究與攻略要求 |
|---|---|---|
| Stellar Speedway（2024-10~11） | 5關、10機器人、6杯 | 每關限時門檻、救援條件、捷徑、能力操作、失敗重試 |
| Winter Wonder（2024-12） | 1關、3杯 | 解鎖條件、逐件禮物與機器人位置、特殊條件 |
| Vicious Void 第一批（2025-02~03） | 5關、5杯 | 每關障礙分段、跳躍時機、能力與安全落點 |
| Vicious Void 第二批（2025-07） | 5關、5杯 | 同上，另核對最終挑戰及解鎖條件 |

以實際 PSN 群組名稱與官方發布範圍修正上述暫名。競速不需個人排行榜；若獎盃要求秒數則顯示目標及可選實際成績。每關須有具體文字路線與可選影片；未核實門檻不得猜測。新增群組只需新增資料，不改本體分母、不重置進度。若有無獎盃免費內容，獨立標示為體驗項目，不混入獎盃分母。

## 6. 資料契約
依 repo 決定實際檔案結構，以下為邏輯契約。所有 ID 穩定、唯一、不依賴翻譯或陣列順序；已發布 ID 不重編。

```ts
type Scope = 'base' | string // string 為已登錄追加群組 ID
interface Source { id:string; url:string; title:string; accessedAt:string; platform:string; version:string; evidence:string; confidence:string }
interface Group { id:string; name:string; originalName:string; releaseDate?:string; sourceIds:string[] }
interface Level { id:string; scope:Scope; galaxyId:string; name:string; originalName:string; order:number; prerequisiteIds:string[]; stepIds:string[]; collectibleIds:string[]; sourceIds:string[] }
interface Collectible { id:string; scope:Scope; levelId:string; kind:'bot'|'puzzle'|'secretExit'|'gachaKey'; name:string; originalName?:string; ordinal?:number; vip?:boolean; targetLevelId?:string; sourceIds:string[] }
interface Step { id:string; levelId:string; order:number; title:string; prerequisiteIds:string[]; landmark:string; action:string; success:string; risk?:string; recovery:string; collectibleIds:string[]; trophyIds:string[]; sourceIds:string[]; mediaLinks?:{url:string; label:string}[] }
interface Trophy { id:string; scope:Scope; name:string; originalName:string; grade:string; condition:string; prerequisiteIds:string[]; levelIds:string[]; instructions:string; recovery:string; sourceIds:string[] }
interface Progress { schemaVersion:number; revision:number; completedSteps:Record<string,boolean>; acquired:Record<string,boolean>; clearedLevels:Record<string,boolean>; unlockedLevels:Record<string,boolean>; earnedTrophies:Record<string,boolean>; counters:Record<string,number>; readingLocation?:string; preferences:Record<string,unknown> }
```
前置若包含數量或 AND/OR 條件，使用可驗證的條件樹而非任意字串執行；資料驗證引用存在、群組一致、依賴無循環、數量與來源可追溯。扭蛋數量與具名道具避免重複計數；扭蛋150是獎盃門檻而非總量。共用資料與個人進度完全分離。Roadmap 勾收藏直接修改同一 acquired ID；步驟完成、關卡完成、收藏取得、實際跳盃獨立，不以推定條件自動跳盃。已取得條件可顯示「可執行／待確認」。

## 7. UI 與互動驗收
Roadmap 選定關卡後未完成步驟及子項全部展開，完成後收合為標題與必要摘要；可暫時展開、取消完成恢復全文。閱讀位置、展開狀態、完成進度分離。下一步依實際未完成狀態定位；不強制線性解鎖。重要警告在操作前可見。關卡進度顯示機器人、拼圖、秘密出口各自分母；未核實分母標未知，不以0冒充。
收藏與獎盃預設未完成；勾選即移出結果，保留合理焦點與捲動位置；全部／已完成可取消。主要功能切換清搜尋並套用預設篩選；同頁更新保留條件；深連結覆寫預設以顯示目標。搜尋繁中、原文、別名、編號；分類統計可點擊。結果一次呈現不分頁，必要時虛擬化。桌面緊湊一列一項，手機可直接勾選、無橫向溢出；鍵盤可操作。空狀態區分已完成、搜尋無結果、資料未收錄。外連明示第三方，失效不阻塞主攻略。

## 8. 保存、安全、部署
預設 Vue3/TS/Vite、Hash Router、靜態資料；既有 repo 優先。localStorage 為小型資料暫定方案；若跨分頁原子性難以保障，使用 IndexedDB transaction 或其他可靠方案，不犧牲資料安全。操作即保存，失敗提示並保留可重試狀態，不宣稱成功。撤銷只反轉該次欄位變更，檢查 revision/欄位版本；衝突拒絕，不能回寫舊快照。跨分頁同步與衝突測試必做。JSON 匯出含 schemaVersion、資料版本與進度；匯入先解析、驗證、預覽差異、提供下載備份、明確確認後原子套用；過期預覽、未知版本、衝突或驗證失敗停止。保留未知歷史 ID 或明確遷移，不靜默丟棄。遷移可驗證且可還原。測試只用合成資料。
GitHub Pages 設定正確 Vite base 與 hash 路由，重新整理深連結可用；不提交個人進度、秘密或大型媒體。公開部署需確認授權與隱私；本次可完成部署設定與本機 build，未明確授權不得自行公開發布或修改遠端設定。不同瀏覽器／裝置／origin 不自動同步，設定頁說明備份轉移方式。

## 9. 實作階段與驗收
1. 讀 repo、盤點現況、既有 ID 與保存機制；確認差異與風險。
2. 研究資料：列出全部獎盃群組與關卡清冊，逐關核對收藏、特殊出口及條件杯；建立來源與覆蓋率報告。可與架構開發並行，但內容驗收不可跳過。
3. 資料契約、驗證器、保存與遷移、跨頁 store、備份及撤銷。
4. 首頁、Roadmap、收藏、獎盃、追加內容、設定；以正式資料串接。
5. 自動化測試、人工瀏覽器驗收、production build、Pages 路徑測試、修正後回報。

可觀察驗收情境：
- 在 Roadmap 勾機器人，收藏頁與首頁同步；取消後三處同步；實際跳盃不受影響。
- 完成步驟收合，取消恢復全文；跳到其他章不改完成進度，返回下一步正確。
- 未完成清單勾選後立即移出，焦點合理；同頁搜尋保留，切頁重置，深連結可定位已完成項。
- 秘密出口完成不等於正常出口完成；解鎖與通關分離。
- 特殊杯前置齊備只提示可執行，手動勾實際跳盃才增加獎盃數。
- 新增 DLC 群組後本體分母與舊進度不變，全獎盃分母正確。
- 重整與關閉重開保留進度；模擬保存失敗明確提示。
- 撤銷 A 不覆蓋後續 B；另一分頁修改同欄位時安全拒絕衝突。
- 無效 JSON、未知版本、過期預覽均不覆蓋有效進度；有效匯入經備份與確認後可還原。
- 手機及桌面操作、鍵盤焦點、長清單、外連失效、空狀態與 Pages 深連結均通過。
- 每個正式收藏有唯一 ID、位置與操作及來源；每杯有解法與來源；每關收藏分母與逐項數一致；無假資料、無佔位攻略宣稱完成。

## 10. 覆蓋率與阻塞事項
本文件已完成產品規格與導航骨架；逐項核實獎盃、收藏、關卡、DLC 攻略資料在本次交付中尚未建立（不能把前輪數字視為逐項核實）。研究報告需逐類列出預期總量、已收錄、已核實、未核實、差異原因及來源。優先補齊：完整 PS5 獎盃列表、全部關卡及星圖事件、逐件機器人與拼圖、秘密出口、基地道具前置、最終挑戰、全部追加關卡及最新更新。這些不阻塞架構，但阻塞完整攻略驗收。若來源無法存取，明列缺項、影響與補查方法；正式 UI 標明缺口。繁中譯名與影片時間點不足不阻塞核心功能，但不可冒充已核實。

## 11. Codex 開工指令（可直接使用）
請讀取 `astro-bot_GAME_COMPANION_SPEC.md`，在目前 ASTRO BOT Game Companion repo（實際路徑由工作目錄確認）完成研究、資料整理、網站實作與驗收。先讀適用 AGENTS.md、README、既有架構、模組契約及若存在的 docs/UI_PREFERENCES.md；不存在則回報。保留既有功能、資料、ID 與遷移，不修改其他遊戲模組。依本文補查 PS5 本體及所有免費追加內容，建立完整逐關繁中原創文字攻略與來源紀錄，核對分母，不得虛構資料。完成 Roadmap、收藏、獎盃、DLC、首頁、設定與保存安全功能，提供 GitHub Pages 相容 build。授權範圍內連續研究、實作、測試、修正，不需為一般可逆細節逐步請示；破壞性變更、公開部署、遠端操作與個人資料風險須另確認。最終回報實際修改檔案、研究覆蓋率、來源、測試結果、啟動方式、部署設定、尚未完成事項與阻塞原因。未核實內容不得標為完成。
