# NMH3 實作與驗收紀錄

日期2026-12-15；模組1.0.0，攻略2026-12-15.2，進度schema1。資料逐項收錄及工程驗收完成；下列來源分歧仍明示，沒有宣稱PS5實機全白金驗收。沒有commit、push或部署。

## 完成內容

| 範圍 | 本版內容 | 證據界線 |
| --- | --- | --- |
| 首輪／研磨 | Bitter十章、G1–G8、44個指定戰入口／敵人、11個戰鬥Boss摘要 | 區域開放章是探索下限，不代替支線前置；指定戰並非每個都必打 |
| 探索 | 幼貓11、蛻殼20、蠍子20、具名卡21、分身9 | 保留原來源位置異說與回訪提示，未宣稱逐點PS5實測 |
| 植樹 | 100個不同來源導航點、中文地標、逐點外部現場圖 | 導航編號不是遊戲編號；相鄰點仍各有圖，不填無名位置 |
| 扭蛋 | Assassin33、Battle10、Alien24，具名／機台內編號／價格 | 19900Uc＋4800WESN只是無重複理論下限；以具名項勾選去重 |
| 公廁／外帶 | 公廁10，五區3／2／2／2／1；六種外帶品名、效果、UFO參考價 | 地圖小馬桶逐點辨識；旅館／戰前廁所另列提示、不加公廁分母 |
| 支線 | 六段寶石、植樹接取、龍一與三項獨立交付 | 收齊不代交付；六場機車最高評價，PS5採六金安全路線 |
| 晶片 | 52份完整材料／Uc／效果、63種材料、來源活動反查 | 8、10號兩套來源用量可切換，40號倍率分歧明示，見下表 |
| 戰鬥 | 故事／時光機／57防衛分開；藍／粉Boss素材反查 | 11個戰鬥Boss；音樂椅附於歐瑪，不另灌Boss分母；Death不要求SS |
| 平台機制 | 高難度不疊加、NG+清關檔／歷史SS、四特殊戰前置、龍一版本差異 | PS5社群證據與跨平台攻略分列，沒有本作者PS5硬體測試 |
| 獎盃／Records | 51盃，43B／4S／3G／1P；九項Records及修改歷史 | 中文為本站參考譯名，跳盃完全手動確認 |

核心收藏264項，加8項支線／前置與3交付，共275筆實體。新增資料沒有改動0.1版已使用的實體、晶片、材料及防衛ID。

## 補查結果與來源

先讀入口／repo AGENTS、README、架構、UI偏好與版面規範，沿用原生ES modules、共用交易store與共用版面。沒有改中央登入、同步、既有遊戲進度或原repo。

本次透過公開HTML及CSV成功讀取原先工具未能讀取的[Game8全晶片](https://game8.co/games/NoMoreHeroes3/archives/340773)、[材料](https://game8.co/games/NoMoreHeroes3/archives/341440)及[52晶片試算表](https://docs.google.com/spreadsheets/d/13tgw3se4TVAsE_dHSXvf7ajhMiIFXx2yaT2EmBJZVtY/edit)。試算表作者引用Game8，不能把兩者當獨立實測。與[PC材料指南](https://steamcommunity.com/sharedfiles/filedetails/?id=2882038530)逐項比較後保留明確差異。

[植樹表](https://game8.co/games/NoMoreHeroes3/archives/341214)逐點整理100地標及外部現場圖URL；[扭蛋表](https://game8.co/games/NoMoreHeroes3/archives/341266)逐機台轉錄67品名及編號；[外帶價格](https://game8.co/games/NoMoreHeroes3/archives/341023)整理六種效果與分店差異。網站不載入遠端圖片或iframe，也沒有下載影片／來源圖片。

公廁按[聖塔毀滅市](https://game8.co/games/NoMoreHeroes3/archives/340793)、[完美世界](https://game8.co/games/NoMoreHeroes3/archives/341035)、[雷霆巨蛋／新大阪](https://game8.co/games/NoMoreHeroes3/archives/341179)、[戰鬥呼喚](https://game8.co/games/NoMoreHeroes3/archives/341216)、[新巴西](https://game8.co/games/NoMoreHeroes3/archives/341277)的原圖及圖例目視辨識，排除大白手形地圖游標；小馬桶白色未修、粉紅已修。十點有地標及區域原圖連結，不虛構遊戲編號。

[指定戰](https://game8.co/games/NoMoreHeroes3/archives/341090)補44入口、實際敵人與太空戰前置；[防衛表](https://game8.co/games/NoMoreHeroes3/archives/341024)及新巴西分區表校正44／45為新巴西地下停車場，保留def-44／45舊ID。Extra入口仍採PS5報告的海灘位置，沒有把戰鬥場景名當入口。[Boss索引](https://game8.co/games/NoMoreHeroes3/archives/340393)將音樂椅和歐瑪戰分辨，保留兩事件的攻略。

[PS5玩家紀錄](https://gamerch.com/ps5trophies/408049)支持故事SS與時光機分開、NG+歷史評價及1.004六金龍一條件；[PS5難度問答](https://www.reddit.com/r/nomoreheroes/comments/1aggthq)支持Spicy／Carolina Reaper分別通關；[NG+](https://game8.co/games/NoMoreHeroes3/archives/341796)、[難度](https://game8.co/games/NoMoreHeroes3/archives/341160)及[龍一](https://game8.co/games/NoMoreHeroes3/archives/341780)補操作流程。社群說法不升格成官方／實機驗收。

[PS版全晶片影片](https://www.youtube.com/watch?v=6lC2wzYxcfM)查看編號與Uc；沒有逐配方素材彈窗，不能據此宣稱材料均經PS5錄影核定。[材料研磨影片](https://www.youtube.com/watch?v=ue6BbZylDKE&t=280s)確認裝備Dyna EX的配裝畫面，但沒有8／10號製作素材畫面，因此未用它強行消除差異。

原81點沿用Samurai Gamers幼貓／蠍子／卡片、otoki蛻殼／寶石與kakin分身及終章攻略；每筆資料含sourceIds，來源索引含平台、可信層級及查閱日。`research/expansion.json`保存原創摘要、來源與文字頁SHA256；研究HTML／CSV留在忽略的outputs，沒有進部署產物。

## 具體來源分歧

| 項目 | 完整攻略表／預設 | 另一來源 | 處理 |
| --- | --- | --- | --- |
| 8 Dyna EX | 銅7、月塵4、球棒4、石板4、毀滅引擎1、Death Drive Mk-I1；2500Uc | PC指南：銅7、月塵7、球棒4、石板2、引擎2、Mk-I1 | 工坊兩套具體用量可切換，不改原庫存，製作確認列實際採用值 |
| 10 Death Kick EX | 文學8、衛星天線7、太空孔雀核心2、死亡人攻略本1；3000Uc | PC指南核心1，其餘相同 | 同上；沒有斷言哪套為PS5版本 |
| 40 Ginga EX | Game8慢動作延長50% | [角色資料](https://vsbattles.fandom.com/wiki/Travis_Touchdown)100% | 兩值直接顯示，倍率不參與材料計算，無PS5畫面裁定 |

49號試算表誤列遙控器5，Game8與PC指南列塑膠人偶5；本版採後者並附更正。50號試算表漏冰刨核心6，採Game8完整表且顯示更正。這些是具體來源差異，不以空配方、零成本或無名物件補分母。52/52表示材料／Uc／效果已收錄，不表示52/52已由作者PS5實測。

## 保存及相容性

保留獨立IndexedDB／BroadcastChannel前綴`game-companion.no-more-heroes-3.progress.v1`、schema1及舊ID；0.1.0進度可直接驗證／匯入，未知欄位及ID保留。新增配方來源與機車評價使用settings獨立鍵，不重寫其他群組。

故事步驟／評價分周目，研磨／收藏／晶片為全局；故事保留輸入歷史與最佳，時光機分Boss難度，防衛／機車保存最高。材料庫存、製作與持有分開；確認製作原子更新，預覽後任何新修訂使扣料停止。精準撤銷逐欄核對keyRevision，不回寫整份舊進度。

匯入先封存兩端原文、驗證身分／版本／數值／危險鍵／重複JSON鍵，差異選擇、下載復原包及確認後，使用原文條件交易；來源缺項不刪本機。下載失敗、過期預覽或錯平台均停止。沒有新增OAuth／Drive，SW僅自己的scope／快取。

## 工程驗收

- `node games/no-more-heroes-3/verify.mjs`通過：離線可重建、分母／名稱／來源／關聯、來源用量切換、63材料來源、舊0.1資料保留、未知保留、合成未知配方及未知Uc阻擋、Z缺1、原子扣料、精準撤銷、過期扣料拒絕、扭蛋冪等。
- `node scripts/verify.mjs`、`node scripts/build.mjs`、`node scripts/verify-site.mjs`通過；一般build納入NMH3。子路徑`/game-companion/`及深連結正確，網站不含研究HTML／CSV、私人進度或來源媒體。
- `node scripts/verify-nmh3-browser.mjs`以全新Edge context、合成進度通過10組情境，page errors=0。獨立快照預覽只綁127.0.0.1，避免其他工作中的build改動測試檔案；沒有使用正式profile。
- 跨頁同ID、收藏／步驟到獎盃的穩定關聯、收藏完成即移除、取消／重整／離線保存、自由閱讀／返回下一步、三套戰鬥隔離、NG+保留、Records歷史、來源切換、具名扭蛋去重、機車最高評價、多分頁增量、同欄撤銷衝突、模擬IDB失敗／回復／重試、匯入下載失敗及過期預覽皆通過。最後另新增確認製作後他頁寫入的測試：停止扣料，庫存／製作／持有數保持原值。
- 390、720、721、768、1100、1101、1440、1500、1920、2560px檢查無整頁水平溢出；側欄244／195、16px識別、14px正文、850px備份面板、鍵盤／Escape／焦點返回、手機全部功能通過。人工檢視首頁桌面及手機工坊截圖。
- 最後的獎盃關聯／存檔點提示另用全新context檢查7個入口×390／1440px；十處公廁皆可連到tr-39，100植樹數及40號倍率差異正確，無水平溢出或頁面錯誤。
- SW離線深連結與編輯／刷新通過；其他遊戲合成storage哨兵未變。攻略HTTP503時停止初始化，不建立空進度DB。

未做PS5硬體跑通、實際PSN跳盃或公開Pages部署；沒有用工程測試冒充這些結果。完整核查上述三項來源分歧仍需能清楚顯示配方／效果的PS5證據，站內已明示，不隱藏為「全核實」。

最終資料SHA256（JSON重新序列化）：`bba826f42d8c32a161f8cbf1252b6ea80abb66610e550237b1efa365becde8fc`。資料生成器`--check`、JS語法及`git diff --check`通過；staged無新增內容。過期扣料回歸初次因測試將Node變數誤用於頁面作用域而失敗，修正測試傳參後完整重跑通過，沒有將該失敗計為成功。

2026-12-15後續授權：使用者已要求commit及push；本批僅提交NMH3及必要整合，沿既有main Pages流程執行。實際推送／發布結果以對應提交與GitHub Actions為準，攻略來源分歧及PS5實機界線不變。

## 2026-12-15 PS5晶片分歧追加查證（未裁定）

本次使用者授權條件為：取得可核對的PS5實機證據後修正8／10配方與40效果，測試後commit／push。本次補查尚未取得足以裁定三項數值的PS5畫面，因此沒有更改攻略數值、進度schema或已發布計算行為，也未據此建立提交／推送。

### 官方版本紀錄

直接讀取官方更新索引及公告文字：

- [PS5 1.002／2022-10-06](https://news-cs.marv.jp/article/17161)：操作配置、UI、文字及輕微修正。
- [PS5 1.003／2022-10-28](https://news-cs.marv.jp/article/17616)：部分獎盃與文字修正，當時仍在調查Full Power／Galactic Power。
- [PS5 1.004／2022-12-21](https://news-cs.marv.jp/article/18213)：教學／引導文字追加、包括Full Power／Galactic Power的獎盃修正、部分語音及輕微修正。

這三篇沒有明列8／10號配方用量或40號效果倍率的變更。未明列不代表數值從未改變，不能據此宣布攻略分歧已解決，也不能反推Steam指南那套就是PS5用量。索引另列的17872／17961／18058／18227分別是PS4、Switch、Xbox公告，沒有拿來冒充PS5更新。原始HTML文字留於忽略的outputs/nmh3/patch-*.html，沒有下載來源媒體。

### 影片候選及排除理由

| 來源 | 本次實際查看範圍 | 能支持／不能支持 |
| --- | --- | --- |
| [DevilMayAsian全晶片清單](https://www.youtube.com/watch?v=6lC2wzYxcfM) | 展開說明；約1:05的製作清單、2:08的Records畫面 | 有PlayStation按鍵及遊戲內持有數；不是材料彈窗或40號效果說明，且本片說明未明確確認原生PS5與版本號，不能裁定三項數值 |
| [MongooseDave2 PS5 Combat](https://www.youtube.com/watch?v=1p-whjlTlW0&t=100s) | 約1:42戰鬥末段 | 標題聲明PS5；所查看段落是戰鬥，不是指定晶片說明欄 |
| [Rubhen925 PS5全流程](https://www.youtube.com/watch?v=2lMvVev7HME) | 展開說明／作者留言；查看52:55至52:58段落；匯出文字轉錄稿搜尋晶片／手套／Naomi／computer | 作者明確聲明PS5流程；所查看的「Training and preparation」章節實際是戰鬥，轉錄稿無上述關鍵詞命中。沒有逐段看完6小時影片，不能宣稱全片不存在所需畫面；亦未核出遊戲版本號 |

YouTube英語PS5晶片、Galactic Power、後期白金研磨搜尋及中／英／日文網頁補查沒有取得可直接判讀這三項的更強候選。搜尋未命中不等於不存在；以上是本次實際取得證據的界線。

### 裁定所需的最小證據

同一公開PS5錄影需可核對原生PS5版本及遊戲更新號，並清楚顯示：8號Dyna EX完整材料欄（超出畫面須捲動）、10號Death Kick EX完整材料欄、40號Ginga EX效果說明。逐項記錄URL、時間點、原文與用量；若要聲稱「版本差異」，還需另一版本的對照畫面。只看到選單敘述只能證明顯示值，不能代替效果時長的實際量測。

在取得上述證據前維持三項未裁定：8／10號兩套來源用量可選、40號50%／100%並列；不提升為PS5 verified、不刪掉已保存的來源選擇、不改玩家庫存或製作紀錄。本次僅追加查證紀錄，未修改正式資料；資料產生器--check及模組verify通過。
