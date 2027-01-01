import { routes } from './routes.js';

export const categories = {
  file: ['文件',75,'tr-42'], raccoon: ['浣熊公仔',25,'tr-43'], safe: ['保險箱',5,'tr-40'],
  bsaa: ['BSAA 貨櫃',3,'tr-41'], seed: ['43 號植物幼株',9,'tr-39'], coin: ['古董硬幣',22,null]
};

// 實地標記的節點鍵沿用原文房名；順序用於閱讀，並不表示房門直接相連。
const roomRows = `
inventory|初始道具|Starting Inventory|旅館
street|街道|Wrenwood Street|旅館
hotel-lobby|旅館大廳|Hotel Lobby|旅館
hotel-office|旅館辦公室|Hotel Office|旅館
hotel-hall|旅館下層走道|Hotel Lower Hall|旅館
room203|203 病房|Room 203|療養院・病房 2F
room202|202 病房|Room 202|療養院・病房 2F
nurses|護理站|Nurses' Station|療養院・病房 2F
fireplace|壁爐房|Fireplace Room|療養院・病房 2F
guard|警衛室|Guard Office|療養院・西翼 1F
west-corridor|西翼走廊|West Corridor|療養院・西翼 1F
kitchen|西翼廚房|Kitchen|療養院・西翼 1F
dining|西翼餐廳|Dining Room|療養院・西翼 1F
restroom|西翼洗手間|Restroom|療養院・西翼 1F
filing|檔案室北側走廊|Filing Room Corridor|療養院・西翼 1F
parlor|娛樂室|Parlor|療養院・西翼 1F
bar|酒吧休息室|Bar & Lounge|療養院・西翼 2F
gallery|展覽廊|Gallery|療養院・西翼 2F
chairman|院長辦公室|Chairman's Office|療養院・西翼 2F
east-lobby|東翼大廳|East Wing Lobby|療養院・東翼 1F
exam|診察室|Examination Room|療養院・東翼 1F
treatment|治療室|Treatment Room|療養院・東翼 1F
blood|血液實驗室|Blood Lab|療養院・東翼 1F
waiting|候診室|Waiting Room|療養院・東翼 1F
waiting-hall|候診室東廊|Waiting Room East Corridor|療養院・東翼 1F
northeast-corridor|東北走廊|North East Corridor|療養院・東翼 1F
connecting-corridor|連接走廊|Connecting Corridor|療養院・東翼 1F
isolation|隔離病區|Isolation Ward|療養院・東翼 1F
research|首席研究員辦公室|Lead Researcher's Office|療養院・東翼 2F
research-stairs|研究員辦公室外樓梯|Lead Researcher's Office Stairwell|療養院・東翼 2F
chunk-room|巨怪出現房間|Chunk Encounter Room|療養院・東翼 2F
locker-room|更衣室|Locker Room|療養院・東翼 2F
research-lab|研究實驗室|Research Lab|療養院・東翼 2F
conference|會議室|Conference Room|療養院・東翼 2F
custodian|管理員室旁走廊|Custodian's Office Corridor|療養院・西翼 1F
care-office|西翼辦公室|Office|療養院・西翼 2F
records|資料室|Records Room|療養院・西翼 2F
kitchenette|茶水間|Kitchenette|療養院・西翼 2F
medication|用藥室|Medication Room|療養院・西翼 1F
attic|閣樓|Attic|療養院・閣樓
attic-exit|離開閣樓後的走道|Attic Exit Corridor|療養院・閣樓
basement-tunnel|地下入口通道|Basement Tunnel|療養院・地下
security|保全室|Security Room|療養院・地下
cells|拘留室|Holding Cells|療養院・地下
workshop|工坊|Workshop|療養院・地下
furnace|焚化區側辦公室|Furnace Side Office|療養院・地下
bunkroom|寢室|Bunkroom|療養院・地下
courtyard|庭院階梯|Courtyard Stairs|療養院・庭院
vip|貴賓套房|VIP Suite|療養院・庭院
reception|地下接待區|Reception|療養院・庭院研究區
testing|採樣與測試區|Collection & Testing|療養院・庭院研究區
private-lab|私人實驗室|Private Lab|療養院・庭院研究區
rooftop|屋頂外側階梯|Rooftop Stairs|療養院・庭院
storage|儲物區|Storage Bay|淨水廠
east-street|東區入口街道|East Raccoon City Street|東拉昆市・街道
cafe|綠洲咖啡館|Café Oasis|東拉昆市・街道
camp|中央營地|Central Camp|東拉昆市・街道
warehouse|物流倉庫屋頂|Logistics Warehouse Roof|東拉昆市・屋頂
garage|地下停車場|Underground Parking Garage|東拉昆市・地下
cedar-street|雪松公寓外|Cedarbrook Apartments Street|東拉昆市・街道
cedar-upper|雪松公寓上層|Cedarbrook Apartments Upper Floor|東拉昆市・屋頂
cedar-roof|雪松公寓屋頂|Cedarbrook Apartments Roof|東拉昆市・屋頂
gas|加油站|Gas Station|東拉昆市・街道
truck|主路東端卡車後|East Road Truck|東拉昆市・街道
crane|主路西端吊車|West Road Crane|東拉昆市・街道
station|里奇伍德站|Ridgewood Station|東拉昆市・地下
applegate|阿普蓋特旅館外|The Applegate Hotel|東拉昆市・街道
willis|威利斯大樓|Willis Tower|東拉昆市・屋頂
tanker|油罐車殘骸|Tanker Wreck|拉昆市中心・街道
rpd|警局大廳|R.P.D. Main Hall|警局・1F
west-office|警局西側辦公室|West Office|警局・1F
rpd-ops|警局作戰室|Operations Room|警局・1F
stars|特種部隊辦公室|S.T.A.R.S. Office|警局・2F
library|圖書館藏書區|Library|警局・2F
library-upper|圖書館上層走道|Library Upper Walkway|警局・上層
chapel|地下禮拜堂|Underground Chapel|孤兒院・地下
orphan-lab|孤兒院實驗室|Orphanage Lab|孤兒院・地下
rpd-upper|警局大廳上層東側|R.P.D. Main Hall Upper East|警局・2F
kendo|肯多槍店側巷|Gun Shop Kendo Alley|拉昆市中心・街道
train|列車|Train|拉昆市中心・列車
cave-entry|洞窟入口|Cave Entrance|拉昆市中心・洞窟
cave-main|洞窟主道|Cave Main Passage|拉昆市中心・洞窟
cave-side|洞窟左支路|Cave Left Branch|拉昆市中心・洞窟
cave-water|洞窟水區|Flooded Cave|拉昆市中心・洞窟
cave-exit|洞窟出口前|Cave Exit Approach|拉昆市中心・洞窟
ark-save|除污通道後安全室|Decontamination Save Room|方舟・B1 里昂
ark-hall|安全室外走道|Decontamination Corridor|方舟・B1 里昂
guest|接待休息室|Guest Lounge|方舟・B1 里昂
sterilization|滅菌室|Sterilization Chamber|方舟・B2 葛蕾斯
monitor|監控室|Monitor Control Room|方舟・B2 葛蕾斯
anteroom|前室|Anteroom|方舟・B2 葛蕾斯
repo05|生化兵器倉庫 05|Bioweapon Repository 05|方舟・B3 葛蕾斯
ark-ops|方舟作戰室|Operations Room|方舟・B2 葛蕾斯
archives|檔案庫|Archives|方舟・B2 葛蕾斯`;

export const rooms = Object.fromEntries(roomRows.trim().split('\n').map(line => {
  const [id, name, original, map] = line.split('|');
  return [id, {id, name, original, map}];
}));

// 編號屬來源索引；進度鍵由具名識別組成。
const fileRows = `
investigation-report|調查報告|Investigation Report|1|1|inventory|從物品欄檢查報告，轉動並放大資料夾，點選露出的照片。持有後還要讀過。
wrenwood-city-guide|城鎮指南|Wrenwood City Guide|2|1|street|走在街上時調查右側的城市地圖。
hotel-pamphlet|旅館手冊|Hotel Pamphlet|3|1|hotel-lobby|用舊鑰匙開門進大廳，查看樓梯旁地板上的紙張。
notice-of-closure|停業通知|Notice of Closure|4|1|hotel-office|從接待櫃檯後方進小辦公室，拉開藍色抽屜。
alyssa-journal|雅莉莎的日誌|Alyssa's Journal|5|1|hotel-hall|取剪線工具後下樓，調查畫作觸發劇情並取得。
victor-report|維克多・吉迪恩調查報告|Report on Victor Gideon|6|2||里昂序章演出自動登錄，換回葛蕾斯後可查文件選單。
progress-notes|進度筆記|Progress Notes|7|3|room203|甦醒後查小桌。
cardboard-note|紙箱上的紙條|Note on Cardboard Box|8|3|room202|打開 202 病房內的櫃子。
care-pamphlet|療養院手冊|Care Center Pamphlet|9|5|guard|下樓至安全室，查看沙發前的小桌。
whiteboard-scrawl|白板塗記|Whiteboard Scrawl|10|5|guard|出門前讀牆面白板。
folded-note|摺好的紙條|Folded Note|11|5|gallery|通過酒吧後走廊左轉，翻查掛在牆上的白袍。
manager-email|給經理的郵件副本|Copy of an Email to a Manager|12|5|chairman|看辦公室櫃子上的文件。
chairman-message|給院長的留言|Note to a Chairman|13|5|chairman|有殭屍的內室，翻垃圾桶。
chairman-note|院長筆記|Chairman's Note|14|5|chairman|拿內室桌上鉛筆塗寫壓痕顯現圖案，即使知道密碼仍要做。
blood-synthesis|血液化合物合成|Blood Compound Synthesis|15|6|blood|查看採血器所在桌子的另一側。
safe-replacements|更換保險箱|Safe Replacements|16|6|waiting|查櫃檯後打開的保險箱旁。
research-picture-2|首席研究員的照片 2|Lead Researcher's Picture 2|17|6|research|安全室內側房間的櫃子上。
research-picture-1|首席研究員的照片 1|Lead Researcher's Picture 1|18|6|research|查看辦公桌照片。
research-picture-3|首席研究員的照片 3|Lead Researcher's Picture 3|19|6|research|找桌上的相框。
research-message|首席研究員留言|Lead Researcher's Message|20|6|research|翻查另一座櫃子上的留言。
victor-journal|維克多日誌|Victor's Journal Entry|21|7|blood|用一級腕帶開實驗室附室，讀桌上文件。
construction|施工通知|Construction Notice|22|7|custodian|廚房南方用一級腕帶開門，讀右側白板。
bar-code|酒吧保險箱密碼|Bar & Lounge Safe Code|23|7|care-office|離開車庫往樓上，查辦公室第一張桌子。
background-check|背景調查|Background Check|24|7|care-office|查看右後方的辦公桌。
disposal-report|處置小隊報告|Disposal Team Report|25|7|records|在中間排架子底端翻紙箱，斧頭櫃留給里昂。
exam-code|診察室保險箱密碼|Examination Room Safe Code|26|7|chunk-room|回東翼二樓，查巨怪從裡面現身的房間內置物櫃。
patient-records|病患紀錄|Patient Medical Records|27|7|conference|查歌手所在會議室的桌子。
organ-box-instructions|器官運輸箱解鎖方法|Unlocking the Organ Transport Box|28|7|research|以腐蝕劑開辦公室內側盒鎖，輸入星日月日，翻開盒內皮面筆記。
spencer-1|史賓賽的研究 I|Spencer's Research I|29|7|research|打開太陽石英盒後讀同一本皮面筆記的另一份文件。
double-mutation|雙重突變|Double Mutation|30|7|isolation|用二級腕帶從東翼進隔離區，查右側辦公室紙箱。
nurse-log|護理日誌|Nurse's Log|31|7|isolation|查同一間隔離區辦公室桌上。
satiety|抑制飽腹感醫療紀錄|Satiety Suppression Medical Records|32|8|attic|走到要推櫃子的房間，先查櫃子對面的房間後方。
basement-code|地下保險箱密碼|Basement Safe Code|33|8|attic-exit|下樓前用斧打開右手邊第一個櫃子，可同時取補償器。
dishwasher-note|洗碗工筆記|Dishwasher's Note|34|8|chairman|從院長辦公室往左走，用斧劈開可破壞的櫃門。
special-directive|拉昆市特別指令|Special Directive for Raccoon City|35|9||切回葛蕾斯時自動登錄。
syndrome-report|拉昆市症候群報告|Report on Raccoon City Syndrome|36|9||地下段開始時隨劇情登錄。
staff-last-words|職員遺言|Staff Member's Last Words|37|9|basement-tunnel|接手後沿隧道前走幾步，搜屍體旁。
eliminate-girl|消滅女孩行動|Operation to Eliminate “The Girl”|38|9|security|查看有監視器的安全室。
unlock-cells|拘留室解鎖說明|Unlocking the Cells|39|9|cells|走廊盡頭事件後，查必拉的拉桿上方。
technician-note|技師筆記|Technician's Note|40|9|workshop|用聯結插頭開門，查看工作檯上公仔旁。
security-report|警衛報告|Security Guard's Report|41|9|furnace|用插頭開焚化區，查右側有保險箱的小辦公室。
visitor-record|訪客紀錄|Visitor Record|42|10|vip|庭院演出後進小屋，查木櫃。
research-results|研究結果備註|Note Regarding Research Results|43|10|vip|進下一個房間檢查主桌。
spencer-2|史賓賽的研究 II|Spencer's Research II|44|10|reception|用雙螺旋開升降機後，在打字機旁接待桌查看。
subject-170|170 號受試者紀錄|Subject 170 Record|45|10|testing|從接待區下樓，查採樣區出口旁的擔架。
grace-blood|葛蕾斯・艾許考福特血檢報告|Grace Ashcroft Blood Analysis Report|46|10|private-lab|採樣區後上樓進私人實驗室，查看桌面。
roof-hatch|屋頂艙門手冊|Roof Hatch Manual|47|12|storage|放下艾蜜莉後查安全室打字機旁。
incident-report|拉昆市事件報告|Report on the Raccoon City Incident|48|13||里昂進東拉昆市時自動登錄。
incident-newspaper|拉昆市事件報紙|Raccoon City Incident Newspaper|49|13|east-street|從入口走幾步，查看右側垃圾袋旁地面。
engineer-orders|工兵團命令|Orders for the Engineer Corps|50|13|camp|從未完成炸彈往左進營地，查有存檔電腦的藍帳篷。
battery-locations|電池存放位置|Battery Storage Locations|51|13|garage|在積水區找到有單一殭屍的鐵門，調查門右邊亮紅燈的盒子。
inventory-list|庫存清單|Inventory List|52|14|cedar-street|取得貨櫃鑰匙演出結束，查看左側已開的貨櫃。這座不列入三座鎖櫃。
engineer-note|工兵團紙條|Engineer Corps Note|53|14|cedar-roof|抵達屋頂後查訊號接收器黃色箱子右側。
rpd-perimeter|警局周界報告|R.P.D Perimeter Report|54|16|rpd|進警局後查存檔點對面的箱子。
top-secret|機密行動|Top Secret Operation|55|16|west-office|進存檔點旁辦公室，查右手第一桌。
events|事件紀錄|Record of Events|56|16|rpd-ops|查看作戰室黑板。
scavenger-2|尋寶線索 2|Scavenger Hunt – Clue 2|57|16|stars|接待區擊落梯子後直走二樓外廊到辦公室，右架物件需翻面。
library-card|借書證|Library Card|58|16|stars|左側獨立辦公室書桌，拉開抽屜稍候。
scavenger-1|尋寶線索 1|Scavenger Hunt – Clue 1|59|16|stars|查入口對面牆上棕色外套，將紙條翻面閱讀。
barry-list|貝瑞的待辦清單|Barry's To Do List|60|16|stars|查最左邊的桌子。
photograph|相片|Photograph|61|16|library-upper|讀齊特種部隊辦公室四份文件才出現。上樓走左側步道，翻開鎖住的木門右側書架上的棕皮書。
toe-tag|遺體腳牌|Toe Tag|62|17|chapel|拉牆上拉桿後走側門，開右側黑棺，翻看腳牌背面。
series-60|60 系列結果|Series 60 Results|63|17|orphan-lab|離開禮拜堂到白走廊，進右邊第一道亮綠燈的門。
researcher-notebook|新研究員筆記本|New Researcher's Notebook|64|17|orphan-lab|查看上述實驗室右後方的桌子。
guide-pamphlet|導覽手冊|Guide Pamphlet|65|18|rpd-upper|換回里昂跑回警局大廳後，演出完回頭查東側上層長椅。
noah-status|N0-AH 狀態報告|N0-AH Status Report|66|19|ark-save|除污通道後左轉進綠門安全室，檢查壁掛螢幕。
bioweapon-research|拉昆市生化兵器研究報告|Raccoon City Bioweapon Research – Report|67|19|guest|走過金色骨架樓梯，右邊綠門內查三台壁掛螢幕之一。
catalog-1|2026 年產品型錄 1|Product Catalog 1 (2026)|68|19|guest|同個接待休息室，逐一操作三台壁掛螢幕。
catalog-2|2026 年產品型錄 2|Product Catalog 2 (2026)|69|19|guest|同個接待休息室，逐一操作三台壁掛螢幕。
access-51|存取紀錄：第 51 次會議紀要|Access Log: 51st Assembly Minutes|70|20|monitor|以磁卡開紅門進紅地板大廳，再從左邊第一道綠門進監控室，查右側螢幕。
sterilization-code|滅菌室保險箱密碼|Sterilization Chamber Safe|71|20|anteroom|往作戰室途中進綠門下樓，查前室第一個轉角右手箱子。
monitor-code|監控室保險箱密碼|Monitor Control Room Safe|72|20|repo05|查中排最右側已開貨櫃，先處理擋路的舔食者。
access-first|存取紀錄：第一次會議紀要|Access Log: First Assembly Minutes|73|20|archives|兩顆寶珠開門後，查右牆最後一台螢幕，再動操作台。
alyssa-interview|雅莉莎的訪談筆記|Alyssa's Interview Notes|74|22||里昂防守後搭升降機，接續演出自動取得。
patrick-letter|派翠克的信|Letter from Patrick|75|22||與訪談筆記一起在終局演出登錄。`;

const raccoonRows = `
care-first-leon-fireplace|4|fireplace|電鋸開門後進下一間房，查看正前方壁爐。
east-lobby-counter|6|east-lobby|以東翼卡開門，在正前方接待桌找公仔。
waiting-east-hall|6|waiting-hall|候診室東側走廊走到底，在上樓前查看。
kitchenette-sink|7|kitchenette|從西翼辦公室北口進茶水間，找水槽旁。
medication-bed|7|medication|用三級腕帶開艾蜜莉牢房左側空房，找床後。
records-locker|8|records|里昂找資料室有聲響的櫃門，用斧打開。
workshop-bench|9|workshop|拘留走廊另一端用插頭開工坊，公仔在進門正前方工作檯。
bunkroom-tv|9|bunkroom|保全室右側走廊的插座供電後進右手邊寢室，找電視機。
private-lab-desk|10|private-lab|在取直升機鑰匙的房間，查看另一張桌子。
rooftop-lamp|11|rooftop|越窗過屋頂，左側落下後走到樓梯頂。進木門前朝左下瞄準庭園第二盞燈下方的底座。
cafe-counter|13|cafe|入口路口右轉，進左手第一間可進建築，找櫃檯後。
warehouse-van|13|warehouse|拿分電器後轉向升降機，用狙擊鏡看西側高架路上貨車前的廂型車頂。
garage-box|13|garage|從營地門進地下，第一隻可暗殺的敵人旁走左室，公仔在箱上。
cedar-bus|14|cedar-street|從已開貨櫃旁的公車往駕駛座看。
cedar-fridge|14|cedar-upper|搖柄打開公寓陽台柵門，爬梯右轉入上層，沿樓梯間走到內側開門冰箱。
gas-shelf|14|gas|從公寓對面射下梯子越牆進站，搜尋室內金屬架。
crane-pipe|14|crane|切換吊車開關搭捷徑，過橋向左下瞄排水管口。
station-seat|14|station|吊車旁發電機加油後進鐵門並下梯，查地下列車車廂座位。
willis-shelf|14|willis|營地屋頂下梯供電並搭滑索；抵樓後上樓右轉沿沙發進房搜架子。
tanker-rubble|16|tanker|摩托段後徒步時稍向左轉，查毀壞油罐車前的瓦礫。
rpd-ops-rubble|16|rpd-ops|從作戰室左側木擋板後的碎石間找公仔。
library-books|16|library|取得千斤頂旁中央高書架，從北側瞄底排左數第二格的書堆後。
kendo-window|18|kendo|槍店演出後轉身進側巷，瞄巷底保護傘看板左方開窗。
ark-boxes|19|ark-hall|出除污通道後的安全室直走，下樓前查看右側箱子後。
ark-ops-monitor|20|ark-ops|進作戰室響警報，公仔在大螢幕前。`;

const coinRows = `
care-nurse-station-locker|3|nurses|移推車前先從左側爬上去，檢查置物櫃頂。搬動後若拿不到，讀移車前存檔。
guard-desk|5|guard|警衛安全室桌面。
filing-corridor|5|filing|檔案室以北走廊。
bar-piano|5|bar|酒吧內鋼琴上。
bar-singer|5|bar|擊倒酒吧的白衣歌手後拾取掉落物。
bar-safe-a|5|bar|開啟吧檯後方保險箱，整組取出三枚。
bar-safe-b|5|bar|與同箱第一枚一併取出。
bar-safe-c|5|bar|與同箱第一枚一併取出。
parlor-roulette|5|parlor|紅寶石開門後查輪盤桌。
parlor-counter|5|parlor|娛樂室吧檯桌面。
parlor-pot|5|parlor|打碎吧檯後陶瓷容器。
exam-safe-a|6|exam|開診察室角落櫃中的保險箱，取出三枚。
exam-safe-b|6|exam|與診察室同箱第一枚一併取出。
exam-safe-c|6|exam|與診察室同箱第一枚一併取出。
waiting-table|6|waiting|候診室入口正前方桌面。
waiting-safe-a|6|waiting|在櫃檯後已開的保險箱內取兩枚。
waiting-safe-b|6|waiting|與候診室同箱第一枚一併取得。
waiting-hall-table|6|waiting-hall|候診室東廊最深處的公仔旁小桌。
waiting-hall-vase|6|waiting-hall|打破東廊末端角落的白花瓶。
conference-desk|7|conference|進會議室查白色桌面。
conference-singer|7|conference|擊倒會議室歌手後拾取掉落物。
courtyard-chair|10|courtyard|三顆石英開中央門後走下圓階，回頭查階梯之間的椅子。`;

export const safeCodes = [
  ['bar-lounge',5,'bar','左 10 → 右 80 → 左 30','右 20 → 左 50 → 右 30','櫃檯內側，歌手活動區後方。普通難度有三枚硬幣。'],
  ['examination',6,'exam','右 30 → 左 10 → 右 50','左 50 → 右 30 → 左 90','診察室角落的櫃子，普通難度有三枚硬幣。'],
  ['basement',9,'furnace','右 60 → 左 40 → 右 80','左 70 → 右 50 → 左 20','在焚化區入口插電，進去找右側小辦公室。'],
  ['sterilization',20,'sterilization','右 10 → 左 90 → 右 20','左 80 → 右 50 → 左 0','從打字機旁右側門進去，正對入口的窗旁。'],
  ['monitor-control',20,'monitor','左 50 → 右 60 → 左 80','右 20 → 左 0 → 右 70','紅地板大廳左手第一道綠門內，在室內櫃檯上。']
];

const bsaaRows = `
east-road|14|truck|從加油站與公寓之間主路走到東端，翻過卡車後開藍色鎖櫃，可得 Marksman 1A。
central-camp|14|camp|中央營地帳篷旁的角落，開櫃拿修理包，可修已組合的雷管零件。
applegate|14|applegate|吊車發電機加油，穿越里奇伍德站回初始街區，在旅館外開箱取 BSAA 徽章吊飾。`;

const seedRows = `
train-first|18|train|擊敗超級暴君後進列車，首次遭藤蔓襲擊時瞄張口的部位。
cave-entry|18|cave-entry|沿繩索下到洞窟，進洞初段的主路。
cave-main-near|18|cave-main|緊接入口的下一個洞區，主路先遇的一株。
cave-main-far|18|cave-main|與前株同洞區，繼續主路確認第二株也已擊倒。
cave-left-side|18|cave-side|從兩株主路幼株所在區轉左進支路，提防腳邊藤蔓。
cave-water|18|cave-water|離開支路，走到下一區積水主路。
cave-water-left|18|cave-water|緊鄰積水區前一株的左邊。
cave-exit-near|18|cave-exit|往出口光源靠近時，確認主路最後兩株的第一株。
cave-exit-far|18|cave-exit|越過前一株後，出洞前確認最後一株。`;

const parse = rows => rows.trim().split('\n').map(line => line.split('|'));
const stageId = number => 'R1-' + String(number).padStart(2,'0');
const routeTiming = {
  1:[['inventory','street'],['hotel-lobby','hotel-office'],['hotel-hall']],
  3:[['room203'],['room202','nurses']],
  4:[[],['fireplace']],
  5:[['guard'],['filing','bar'],['gallery','chairman'],['parlor']],
  6:[['east-lobby','exam'],['blood'],[],['waiting','waiting-hall'],['research']],
  7:[[],['blood','custodian','care-office','records','kitchenette'],['chunk-room','conference','research'],['isolation'],['medication']],
  8:[['attic'],['attic-exit','chairman','records']],
  9:[['','basement-tunnel','security','cells','workshop','furnace'],['bunkroom']],
  10:[['courtyard'],['vip','reception','testing'],['private-lab']],
  11:[['rooftop']],
  12:[['storage']],
  13:[['','east-street','cafe'],['camp'],['warehouse'],['garage']],
  14:[['cedar-street','cedar-upper','cedar-roof','gas'],['truck','crane','camp','station','applegate'],['willis']],
  16:[['tanker','rpd','west-office','rpd-ops'],['stars'],['library','library-upper']],
  17:[[],[],['chapel'],['orphan-lab']],
  18:[['rpd-upper','kendo'],['train'],['cave-entry','cave-main','cave-side','cave-water','cave-exit']],
  19:[[],['ark-save','ark-hall'],[],['guest']],
  20:[['sterilization'],['monitor','anteroom','repo05'],['ark-ops'],['archives']]
};
const item = (type, slug, stage, room, method, ordinal, name, original, extra={}) => {
  const id = stageId(stage), route = routes.r1.find(step => step.id === id);
  const stepIndex=routeTiming[stage]?.findIndex(rooms=>rooms.includes(room));
  return {id: type+'-'+slug, type, stageId:id, room: room || null, character:route.character,
    stepId:route.steps[stepIndex]?.id||route.steps.at(-1).id,
    location:rooms[room]?.name || '劇情自動登錄', method, ordinal, name, original,
    localizedName:{'zh-Hant':name}, localizationStatus:'provisional',
    trophyRefs:categories[type][2]?[categories[type][2]]:[],
    evidenceStatus:'source-checked', sourceRefs:['S2'],
    warning:route.warning, recovery:type==='file'||type==='raccoon'?'切換角色或離開後，回讀對應角色的存檔或留到下一輪。':'建議留在同一輪核對；已離開時先讀該段前的存檔，並重新驗證遊戲內條件。',
    ...extra};
};
function numbered(rows,type,label,original,extra) {
  return parse(rows).map(([slug,stage,room,method],index) => item(type,slug,stage,room,method,index+1,
    label+' '+(index+1),original+' #'+(index+1),extra));
}

export const collectibles = [
  ...parse(fileRows).map(([slug,name,original,ordinal,stage,room,method]) => item('file',slug,stage,room,method,+ordinal,name,original)),
  ...numbered(raccoonRows,'raccoon','浣熊公仔','Mr. Raccoon Memoriam'),
  ...safeCodes.map(([slug,stage,room,normal,insanity,method],index) => item('safe',slug,stage,room,method,index+1,
    rooms[room].name+'保險箱',rooms[room].original+' Safe',{normal,insanity,sourceRefs:['S2','S4']})),
  ...numbered(bsaaRows,'bsaa','BSAA 貨櫃','BSAA Container',{prerequisite:'先完成地下停車場雙電池門事件，取得 BSAA 貨櫃鑰匙。'}),
  ...numbered(seedRows,'seed','43 號植物幼株','Plant 43 Seedling',{prerequisite:'擊倒超級暴君；幼株張口時射擊，九株於同一輪核對。'}),
  ...numbered(coinRows,'coin','古董硬幣','Antique Coin',{normalOnly:true,sourceRefs:['S2','S9']})
];

// 依 S25 逐筆對帳。新增列放在既有 25 枚之後，保留舊序號與進度鍵。
const insanityCoinRows = `
street-step|1|street|開局沿街朝旅館移動時查左側第一道階梯。
hotel-counter|1|hotel-lobby|進旅館大廳查接待台後方。
nurses-locker|3|nurses|先爬上推車拿北側櫃頂的硬幣，再移動推車。
kitchen-scale|5|kitchen|檢查廚房秤重器上的碗。
kitchen-chef-1|5|kitchen|追蹤廚房大廚，打倒後在倒地位置撿兩枚。
kitchen-chef-2|5|kitchen|與大廚掉落的第一枚一起取。
dining-jug|5|dining|擊破餐桌上的水壺。
restroom-cleaner|5|restroom|擊倒洗手間清潔工並撿掉落物。
restroom-toilet|5|restroom|查洗手間中間隔間的馬桶。
bar-safe-1|5|bar|用 Insanity 箱碼開酒吧箱，取出三枚。
bar-safe-2|5|bar|與酒吧同箱第一枚一起取。
bar-safe-3|5|bar|與酒吧同箱第一枚一起取。
east-drawer|6|east-lobby|從東翼大廳往北找未鎖的抽屜查硬幣。
treatment-gurney|6|treatment|查治療室擔架床。
waiting-cleaner|6|waiting|擊倒遊走候診室附近的清潔工後拾取。
waiting-bucket|6|waiting|在一級門旁翻倒的水桶內。
research-planter|6|research-stairs|上東翼樓梯，查研究員辦公室外的盆栽。
exam-safe-1|6|exam|用 Insanity 箱碼開診察室箱，取出三枚。
exam-safe-2|6|exam|與診察室同箱第一枚一起取。
exam-safe-3|6|exam|與診察室同箱第一枚一起取。
chunk-1|7|chunk-room|取一級腕帶後遇到巨怪。曾在較早周目拿過巨怪的眼影吊飾（Eye Spy Charm）才會改掉四枚硬幣；以實際掉落位置拾取。
chunk-2|7|chunk-room|與巨怪掉落的第一枚一起取。
chunk-3|7|chunk-room|與巨怪掉落的第一枚一起取。
chunk-4|7|chunk-room|與巨怪掉落的第一枚一起取。
courtyard-chair|10|courtyard|出石英門後下樓梯，查下層庭院西南側的椅子。
west-corridor-zombie|5|west-corridor|打倒遊走在西翼走廊東段的殭屍，撿牠掉的硬幣。
bar-singer|5|bar|打倒酒吧休息室唱歌的殭屍後拾取。
chairman-zombie|5|chairman|查看院長辦公室南側。那裡的殭屍倒下後掉一枚。
parlor-wheel|5|parlor|在輪盤的 7、15、29 號中挑一個數字射擊，旋轉輪盤。球停在射中的數字時到桌上拿一枚；每輪可領一次。
northeast-corridor-zombie|6|northeast-corridor|找東北走廊中央偏南的殭屍，擊倒後撿取。
blood-lab-teapot|6|blood|打破血液實驗室中央工作檯南側地上的小茶壺。
connecting-corridor-zombie|6|connecting-corridor|連接走廊出現的殭屍中，有一隻會掉硬幣。確認是哪一隻仍待實機，清理後逐一檢查掉落。
waiting-second-zombie|6|waiting|候診室除了清潔工外，另一隻殭屍也會掉一枚；若要補互攻獎盃，先保留兩隻。
locker-room-breakable|7|locker-room|查看更衣室主區東北側、已打開的置物櫃，打破裡面的小容器。
research-lab-singer|7|research-lab|在研究實驗室打倒唱歌的殭屍，撿一枚。
records-zombie|7|records|資料室出現的殭屍中，有一隻會掉硬幣。確認是哪一隻仍待實機，清理後檢查地面。
records-shelf|7|records|擊破資料室東北側架上的容器。`;

const insanityCoinStages = {1:'R3-01',3:'R3-01',5:'R3-02',6:'R3-03',7:'R3-03',10:'R3-04'};
export const insanityCoins = parse(insanityCoinRows).map(([slug,stage,room,method],index) =>
  item('coin','insanity-'+slug,stage,room,method,index+1,'高難度硬幣 '+(index+1),'Insanity Antique Coin #'+(index+1),
    {insanityOnly:true,insanityStage:insanityCoinStages[stage],sourceRefs:['S25'],
      ...(slug.startsWith('chunk-')?{prerequisite:'較早周目已取得眼影吊飾（Eye Spy Charm）。'}:{})}));
export const allCollectibles = [...collectibles,...insanityCoins];
