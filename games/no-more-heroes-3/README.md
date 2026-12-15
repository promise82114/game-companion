# 英雄不再3／No More Heroes 3

PS5本體白金攻略手帳，模組1.0.0、進度schema1、攻略2026-12-15.2。十章Bitter普通路線、G1–G8研磨、收藏查漏、晶片材料計算、劇情／時光機／防衛評價，以及51盃均可操作。

收藏九類共264項：11幼貓、20蛻殼、20蠍子、21卡片、9分身、100植樹、67具名扭蛋、10公廁、6種外帶。另有8項支線／前置及3項交付，共275筆實體；44個指定戰入口與六場機車最高評價獨立追蹤。逐點地標有來源，外圖只提供連結；中文採本站參考譯名，保留原文與穩定ID。

52份晶片材料、Uc與效果均已收錄，工坊可計算選定未製作目標的總需求、扣除庫存並連回刷取來源。8、10號材料來源存在明確分歧，可切換來源版本計算；40號效果倍率的50%／100%分歧直接顯示，沒有冒稱PS5已裁定。詳見[驗收紀錄](docs/IMPLEMENTATION.md)。公開來源查核與工程驗收不等於PS5實機跳盃驗收。

Roadmap與收藏使用同一紀錄；劇情分周目、時光機分Boss及難度、防衛保存最高評價。閱讀章節不代填進度，條件達成不自動勾獎盃。製作狀態、持有數及庫存分開，確認製作才單交易扣料；過期確認停止，支援精準撤銷。手動勾製作不扣料。

保留0.1.0的ID、schema與IndexedDB `game-companion.no-more-heroes-3.progress.v1`，不清空原進度。備份匯入先封存雙端原文、顯示差異、下載復原包並確認，再條件交易套用；未知資料保留。沒有Google同步或其他遊戲寫入。SW只處理本模組scope及自己的快取前綴。

在repo根目錄執行：

```powershell
node games/no-more-heroes-3/scripts/build-data.mjs
node scripts/build.mjs
node games/no-more-heroes-3/verify.mjs
node scripts/verify.mjs
node scripts/verify-site.mjs
$env:PORT='4194'; node server.mjs
# 另一終端機；測試僅用全新context與合成資料
$env:TEST_BASE_URL='http://127.0.0.1:4194/game-companion/'
node scripts/verify-nmh3-browser.mjs
```

[本機入口](http://127.0.0.1:4194/game-companion/games/no-more-heroes-3/)。一般build已納入本模組，GitHub Pages子路徑及深連結已驗證；這只產生本機檔案。本次沒有commit、push或部署。

資料由根規格、`research/expansion.json`與兩個資料產生腳本離線重建；外部HTML／CSV研究快照在忽略的outputs內，網站只有原創摘要與外連，沒有鏡像來源圖片／影片。[實作、來源差異與驗收](docs/IMPLEMENTATION.md)。

2026-12-15後續授權：使用者已要求commit及push；本批僅提交NMH3及必要整合，沿既有main Pages流程執行。實際推送／發布結果以對應提交與GitHub Actions為準，攻略來源分歧及PS5實機界線不變。
