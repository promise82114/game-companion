import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);
const spec=await fs.readFile(new URL('../../../titanfall-2_GAME_COMPANION_SPEC.md',import.meta.url),'utf8');
const missionNames=[['鐵馭試煉',"The Pilot's Gauntlet"],['BT-7274','BT-7274'],['鮮血與鏽蝕','Blood and Rust'],['深入深淵','Into the Abyss'],['因果效應','Effect and Cause'],['信標','The Beacon'],['烈火試煉','Trial by Fire'],['聖櫃','The Ark'],['折疊時空武器','The Fold Weapon']];
const missions=missionNames.map(([title,original],i)=>({id:'M'+String(i+1).padStart(2,'0'),order:i+1,title,original,parts:[4,5,6].includes(i+1)?[1,2,3]:[1]}));
const sources=[
 ['S1','PowerPyx 獎盃攻略','https://www.powerpyx.com/titanfall-2-trophy-guide-roadmap/','本次重讀文字；內嵌影片未逐幀觀看。'],
 ['S2','PowerPyx 46 頭盔影片','https://www.youtube.com/watch?v=xfof8OTG1N4','時間軸承接使用者規格；本次影片頁無法讀取，未重新逐幀驗證。'],
 ['S3','Gameranx 頭盔攻略','https://gameranx.com/features/id/80007/article/titanfall-2-all-43-collectible-locations-every-nook-and-cranny-guide/','規格的逐點文字基準；本次複核末章頁。URL 雖含43，頁面標題與清單為46。'],
 ['S4','randomChievos 頭盔影片','https://www.youtube.com/watch?v=J0A7GnAnh7E','子章依使用者已查規格；本次影片頁不可讀，選章名稱待實機。'],
 ['S5','Achievement Guides','https://achievementguides.com/guides/titanfall-2','本次補查三組 Stalker 架文字地標；屬次級文字來源，未實機。'],
 ['S6','Robot Army 補充攻略','https://www.powerpyx.com/titanfall-2-robot-army-pied-piper-trophy-achievement-guide/','確認 M06.3 取得模組目標期間；影片 U1P9wSErrGA。'],
 ['S7','Titanfall Wiki：Robot Army','https://titanfall.wiki.gg/wiki/Robot_Army','交叉確認碟形天線起重機區；無逐架精確座標。'],
 ['S8','Gameranx：末章三頭盔','https://gameranx.com/features/id/80007/article/titanfall-2-all-43-collectible-locations-every-nook-and-cranny-guide/10/','確認 A30 → B4 → R5 的頭盔順序；與核心場景精確交錯仍未證實。'],
 ['S9','EA PS4 繁體中文手冊','https://eaassets-a.akamaihd.net/eahelp/manuals/titanfall-2-ps4-cn.pdf','官方可核對鐵馭、泰坦、任務選擇、網路、配置等一般用語；不含逐一獎盃／配置名稱，不能據此宣稱全部官方中譯。']
].map(([id,title,url,note])=>({id,title,url,note,checkedAt:'2026-12-02',confidence:'網頁／規格對照，非實機'}));
const helmets=[...spec.matchAll(/^\s+(H\d{2})\s+(M\d{2}(?:\.\d)?)\s+(.+?)\s+(\d+):(\d{2})\s*$/gm)].map(([,id,part,description,m,s])=>({id,missionId:part.slice(0,3),part:part.includes('.')?Number(part.split('.')[1]):1,title:'鐵馭頭盔 '+id,original:'Pilot Helmet '+Number(id.slice(1)),landmark:description.split('；')[0],method:description,videoSeconds:Number(m)*60+Number(s),sourceIds:['S2','S3','S4'],kind:'helmet'}));
const loadoutRows=[
 ['L01','遠征','Expedition','M02',1,'裝好電池後首次登上 BT','爆發核心','Burst','T26','先用機槍削弱單一泰坦，再以爆發核心連射收尾。'],
 ['L02','強力','Tone','M03',1,'初戰後進入污水道，沿主路取得','齊射核心','Salvo','T28','用屏障保護自己，鎖定敵泰坦後以追蹤飛彈核心收尾。'],
 ['L03','烈焰','Scorch','M04',1,'水池後沿上坡取得','火焰核心','Flame','T32','保留一台低血敵人，調整到前方地面火浪可命中的距離後啟動。'],
 ['L04','蠻力','Brute','M04',1,'三泰坦戰後的停機坪武器架','飛行核心','Flight','T27','保留低血泰坦；升空後持續把火箭集中在同一目標，確保核心擊殺。'],
 ['L05','離子','Ion','M05',3,'後段反應爐控制台房：切到過去，查看泰坦機庫牆面武器架','雷射核心','Laser','T30','用普通攻擊削血，再保持射線對準單一泰坦直至擊毀。此配置容易走過頭。'],
 ['L06','浪人','Ronin','M06',1,'進入毒霧前沿主路取得','劍核心','Sword','T29','先削血、清理周圍威脅，再開核心貼近揮劍擊毀；危險時以劍格擋／相位脫離。'],
 ['L07','北極星','Northstar','M07',1,'升降梯後沿主路取得','飛行核心','Flight','T27','與蠻力共用 Flight 核心盃，只有一座獎盃；建議先用蠻力確認，不再重複計算。'],
 ['L08','軍團','Legion','M09',1,'召喚新 BT 時預設取得','智慧核心','Smart','T31','泰坦戰先保留低血目標，用智慧核心擊毀。25步兵另需一次兩秒擊殺，不以同一勾選代替。']
];
const loadouts=loadoutRows.map(([id,title,original,missionId,part,trigger,core,coreOriginal,trophyId,guide])=>({id,title,original,missionId,part,trigger,core,coreOriginal,trophyId,guide,kind:'loadout',sourceIds:['S1']}));
const trophyZh=['代言人的印記','學生……','……成為大師','畢業生','BT 完全供電','燙手山芋','驚險保全','這算哪門子捷徑！','層層攀升','被困住的可不是我','塵歸塵','牠朝我們衝過來了','追隨足跡','秘密計畫','無照核子加速器','呼叫 CQ','訊號滿格','派對見','吹笛手','珍貴貨物','拔除毒牙','聖櫃','泰坦降臨！','真正的鐵馭試煉','不留殘骸','火力過剩','死亡天使','全面開火！','力量在我手！','熔面雷射','自動瞄準','烈焰燃起！','最後一擊','帽子戲法','殲滅','隨時當你的僚機','我懂功夫','動力滑行','牛仔上陣','頂級獵食者','機器人大軍','合格鐵馭','知名鐵馭','傳奇鐵馭','全能好手','離開常道','收藏家','每個角落','就此開始……','整裝待發','自由結社'];
const story=new Set([4,5,6,8,9,10,11,13,14,15,16,17,18,20,21,22,23,24,25]);
const trophies=[...spec.matchAll(/^\s+(T\d{2})\s+(.+?)\s{2,}(.+?)\s{2,}(.+?)\s*$/gm)].map(([,id,name,condition,location])=>{const n=Number(id.slice(1));return {id,title:trophyZh[n-1],name,original:name,condition,location,category:n===1?'白金':n<4?'計時':n>=49?'多人':n>=46||n===45?'收藏':n>=42?'難度':n>=26&&n<=32?'核心':story.has(n)?'故事':'特殊',missionRefs:[...new Set([...location.matchAll(/M\d{2}/g)].map(m=>m[0]))],sourceIds:['S1','S5']};});
// Stable editorial suffixes. Every semicolon action in the spec has its own record or canonical entity.
const rows=[];
function step(m,suffix,title,instructions,refs=[],part=1,optional=false,risk='離開前核對本段收藏與實際跳盃；閱讀不代表完成。',recovery='戰役後可用選章補回；條件盃建議通關後 Easy 重玩。'){
 rows.push({id:m+'-'+suffix,missionId:m,part,order:rows.length+1,title,trigger:rows.filter(s=>s.missionId===m).at(-1)?.title||'本章第一段可操作畫面',instructions,acceptance:'完成上述動作，並以遊戲畫面或暫停／選章統計確認；再勾選此步驟。',risk,recovery,entityRefs:refs,optional});
}
step('M01','difficulty','決定本輪難度','首個可操作畫面即暫停設定難度。Master 可一次涵蓋三座難度盃，但不是個人畢業強制條件；以遊玩體驗為先，目標可選 Hard／Regular／Easy。',[],1,false,'若以 Master 通關為目標，後續勿為條件盃降難度；失敗項目留到選章補完。');
step('M01','tutorial','完成基本教學','練習移動、牆跑、二段跳、滑行與射擊；先求順暢，不必在這裡反覆追計時。');
step('M01','helmet','練習圈順路取頭盔','從終點前的平台利用牆跑接近左側石柱；先取收藏再離開。',['H01']);
step('M01','timing','選做：鐵馭計時','先熟記15個目標，再嘗試56.65秒；前三名需低於33.65秒。EVA-8、電弧手榴彈，牆間連跳維持速度。完整分段練習見補完＆挑戰。',['T02','T03'],1,true,'選做；未完成不阻擋主線，也不計入必做路線完成率。');
step('M01','depart','向教官確認離開','向 Lastimosa 表示已準備好，確認訓練完成後的實際跳盃。',['T04']);
step('M02','battery-first','沿電池路線回收第一頭盔','前往電池途中檢查墜落逃生艙附近。',['H02']);
step('M02','cloak','隱形近戰背向步兵','開啟隱形，從背面接近步兵並近戰觸發處決動畫。',['T40']);
step('M02','wreck','船骸出口回收頭盔','最後一顆電池後離開船骸，先抬頭看左側懸吊殘片。',['H03']);
step('M02','power','返回 BT 裝好電池','清掉伏兵、裝回電池並登上 BT；確認配置選單已解鎖遠征。',['L01','T05']);
step('M03','allies','開場保護兩名友軍泰坦','迅速前壓吸引敵火，清掉步兵與敵泰坦，保持 Shaver 與 Freeborn 兩台友軍存活至首戰結束。',['T07'],1,false,'開打前先看：任一友軍死亡須重啟任務；Master 不順可留到 Easy 補。','重啟整個 M03；Master 首輪勿中途降難度。');
step('M03','rodeo','孤立敵泰坦後嘗試騎乘','先在 BT 內削血；安全時下機跳上敵泰坦，第一次取電池，之後反覆騎乘投雷，直到以鐵馭身份擊毀。危險時延後，不必為此反覆中斷首輪。',['T39','T36']);
step('M03','burst','以爆發核心收尾','留下低血敵泰坦，切遠征並以 Burst 核心造成最後一擊。',['T26']);
step('M03','sewer','進污水道取得強力','進下水道沿路確認配置，並回收網內及圓槽頭盔。',['L02','H04','H05']);
step('M03','infantry','離開 BT 後逐室搜集','友軍入口高走道 → 腐蝕液後左門高管 → Inlet 13 標牌 → 圓形排水室頂，依序核對。',['H06','H07','H08','H09']);
step('M03','kane','遠距對付 Kane','用強力屏障與遠程火力保持距離；留低血階段以齊射核心收尾，確認 Boss 跳盃。',['T28','T06']);
step('M04','scorch','水池後上坡取得烈焰','進第一個大洞窟前確認烈焰配置；收藏都要下 BT 拾取。',['L03']);
step('M04','cave','搜集洞窟兩側頭盔','依中央島右側暗凹窟、左側植被岩台檢查。',['H10','H11','T46']);
step('M04','transport','運輸走廊繞上岩壁','到走廊末端先看左窄路，利用白柱與岩壁方管繞角。',['H12']);
step('M04','hat-trick','三敵出閘前準備一次核心三殺','切遠征，以普通攻擊把三台都削到極低血，保持三台存活，再用一次爆發核心連續收尾。',['T34'],1,false,'第一批泰坦後閘門會放出三台；不要先擊毀其中一台。','失敗重讀檢查點；亦可 M07 開場 Easy 補。');
step('M04','flame','以火焰核心完成一殺','保留低血敵泰坦，調整到正前方火浪可命中的位置再啟動核心。',['T32']);
step('M04','hangar','停機坪取得蠻力並下探','戰後看武器架，再從飛行器右側下落到黑管與支柱。',['L04','H13']);
step('M04','separated','失去 BT 後攀右側尖岩','到管橋前利用垂直大管牆跑，先拿右方岩石上的收藏。',['H14'],2);
step('M04','foundry','進入工廠','搭平台追蹤 BT，牆跑前進到世界鑄造廠，確認事件跳盃。',['T08'],2);
step('M04','assembly','沿組裝線攀橫向城鎮','草皮輸送板旁登藍貨櫃到高管；橫向城鎮組裝後沿斜結構與岩壁爬出。',['H15','H16','T09'],2);
step('M04','reapers','從屋頂迎擊模擬場 Reaper','利用屋頂與距離迴避近戰，武器箱可取 L-STAR；持續移動並清掉 Reaper。',['T10'],2);
step('M04','pillars','離開模擬場啟動平台','出口三根黑柱，開開關使平台伸出，再爬中央柱。',['H17'],3);
step('M04','moving-wall','跨移動牆前後檢查崖石','跨谷後、回 BT 戰場前，查看右側崖石上的頭盔。',['H18'],3);
step('M04','flight','與 BT 會合後補飛行核心','切蠻力，在可用的敵泰坦身上先削血，再用飛行核心收尾。',['T27'],3);
step('M04','ash','迎戰 Ash 並留意處決','保持距離，對方相位移動後看身後；有黃黑處決狀態時接近近戰，不要用遠程把她打爆。',['T33','T11'],3,false,'Ash 可作處決機會；不成功仍可在末章 Slone 補。');
step('M05','reunion','重逢 BT 後搜街道','檢查02街道牆邊及反應爐門外路燈。',['H19','H20']);
step('M05','prowler','取得時空裝置後檢查籠子','第一室切現代走入破籠，再切過去擊殺籠內 Prowler。',['T12'],2,false,'取得裝置後第一室即有機會；不要直接越過。','選 M05 Part 2 可從裝置附近重玩。');
step('M05','elevator','沿電梯井攀上頭盔','四電梯大廳走到左末電梯，交替時空攀至井頂。',['H21'],2);
step('M05','hologram','觀看 Anderson 第一段全像','進 Ark 模型室看完整事件，確認實際跳盃。',['T13'],2);
step('M05','firehall','火廊與地下炮塔區搜集','現代火廊牆跑，再到地下炮塔後的天花板圓槽，按需要切換時空。',['H22','H23'],2);
step('M05','freezer','冷凍庫與交替牆跑三收藏','大室平台 → 出口懸牆 → 末端玻璃牆，分別核對時空與頭盔。',['H24','H25','H26','T47'],2);
step('M05','ion','控制台前取離子配置','回 BT 後進反應爐控制台房，切到過去並看機庫牆上配置架；先確認解鎖再操作控制台離開。',['L05'],3,false,'容易漏掉的配置：只有過去時空可見，不以通關代替取得。');
step('M05','operation','完成217行動','照目標完成本章，確認 Secret Plans。',['T14'],3);
step('M06','ronin','毒霧前確認浪人配置','沿主線接近毒霧前取得配置，再進入徒步區。',['L06']);
step('M06','substation','變電站雙圓筒搜集','到雙旋轉圓筒區，攀右筒上方取得頭盔。',['H27'],2);
step('M06','arc','取得電弧工具','依主目標取 Arc Tool，確認跳盃；後續綠開關都用此工具啟動。',['T15'],2);
step('M06','silo','利用升力攀筒倉高梁','第二筒倉啟動升力，升到 L 與3標誌間的高梁。',['H28'],2);
step('M06','antenna','返回天線區搜平台與白塔','離開變電站後搜天線平台柱旁，再借黑筒跳外側白塔。',['H29','H30'],3);
step('M06','power','回去恢復信標供電','回 Cole 處依目標啟動電力，確認 Calling CQ；以遊戲事件為準，不以頭盔勾選代替。',['T16'],3);
step('M06','throw','BT 首次投擲後開鎖門','落到塔後以電弧工具開一樓鎖門。',['H31'],3);
step('M06','crane','用起重機鋪牆並搜屋頂','移動 Elevator 起重機後開門上樓，查看左鄰屋頂；再沿施工平台通路到最高屋頂。',['H32','H33'],3);
step('M06','building','04建築前後搜高處','沿鷹架牆跑到門後走廊上方；再檢查 Restricted Area 標誌右平台與斜梁角。',['H34','H35'],3);
step('M06','stalkers','取模組前啟動三組 Stalker 架','目標顯示「Get a working module from the dish」時先清敵。文字補查走法：目標更新的陽台下、通往圓形區的門旁第一架；穿門右轉、跨欄到庭院對面第二架；往04建築內上樓，左側第三架。各綠面板用電弧工具啟動，每架兩台，六台須同時存活。',['T19','T41'],3,false,'從本章 Part 3 開始持續提醒。逐架走法為單一文字來源補查，與H29–37精確交錯未實機確認；勿先取模組離開。','選 M06 Part 3；若機器人已死亡，重讀可回到開架前的檢查點再嘗試。');
step('M06','module','取得可用天線模組','在碟形天線處取模組，確認4 Bars；確定機器人大軍已處理或決定留待補完後再離開。',['T17'],3);
step('M06','return','回 BT 後第二次投擲搜天線','看對側高走道階梯，再繞到碟形天線內側白支架。',['H36','H37'],3);
step('M06','cores','敵泰坦戰補離子與浪人核心','分兩次選低血敵人，用雷射核心及劍核心各造成最終擊殺。',['T30','T29'],3);
step('M06','richter','以掩體迎戰 Richter','用掩體分隔敵人，迴避齊射核心；擊敗 Richter 後核對實際跳盃。',['T18'],3);
step('M07','advance','隨友軍推進泰坦戰','大型泰坦戰可補前六配置的核心與一次核心三殺；先削血、留敵，再用核心收尾，不要為條件盃中途降難度。',['T26','T27','T28','T29','T30','T32','T34']);
step('M07','base','基地風扇與維修孔搜集','Briggs 聯絡基地找兩風扇間高台，再沿地面黃管進貨櫃間維修孔爬一層。',['H38','H39']);
step('M07','northstar','升降梯後取北極星','確認配置選單解鎖；飛行核心盃與蠻力共用，並非第八種核心。',['L07']);
step('M07','spheres','道路左彎搜兩白球後方','升降梯出室外後到左彎，檢查右側兩白球設備後的管道。',['H40']);
step('M07','ark','推進至聖櫃所在地','完成本章主目標，確認 Precious Cargo。',['T20']);
step('M08','boarding','登敵艦先看機庫斜窗','跳上敵艦後檢查右後方斜窗，牆跑上去取頭盔。',['H41']);
step('M08','door','友軍抵達後先取門內頭盔','友軍泰坦運輸機抵達時，立刻到紅色友軍泰坦後方拿頭盔。',['H42'],1,false,'艙門會關閉；先取頭盔再推進。','未取可重讀尚在門開啟前的檢查點；否則選 M08 重玩。');
step('M08','hangar','大機庫走道搜集','走到機庫後壁飛行器連接的走道確認。',['H43']);
step('M08','viper','利用掩體迎戰 Viper','保持遠距輸出、躲開飛彈與核心，等安全窗口反擊。',['T21']);
step('M08','secure','確認取得聖櫃','完成本章事件並核對實際跳盃。',['T22']);
step('M09','wallrun','智慧手槍先做牆跑三殺','取得 Smart Pistol 後第一批步兵，牆跑中保持視線並連續射殺三人。',['T37'],1,false,'先處理技巧盃再清完這批敵人；失敗可重讀檢查點。');
step('M09','slide','重讀後做滑行三殺','若尚未跳盃，重讀檢查點，等三名敵人聚集時滑行並用智慧手槍連續射殺。',['T38']);
step('M09','new-bt','召喚新 BT 並確認軍團','依目標呼叫新 BT，檢查預設軍團配置及 Titanfall!。',['L08','T23']);
step('M09','a30','A30屋頂回收頭盔','炮塔區登 A30 屋頂，爬上接黑色粗線纜的高設備。',['H44']);
step('M09','smart','敵泰坦戰用智慧核心一殺','保留低血敵泰坦，以軍團智慧核心造成最終擊殺。與25步兵條件獨立確認。',['T31']);
step('M09','b4','B4炮位首室回收頭盔','看後壁高管，利用左標誌及貨櫃接牆跑攀上。',['H45']);
step('M09','annihilation','大量步兵通道前準備殲滅','先別清步兵。站通道另一端，等30餘敵聚集且在視線內，啟動智慧核心在兩秒內擊殺至少25名。',['T35'],1,false,'從新 BT 開始持續提醒；與 A30／B4／R5 精確交錯未證實，看到大量步兵通道就先停。','失敗重讀該檢查點；通關後可 Easy 選章補。');
step('M09','r5','發光球體室最後頭盔','在 R5 辦公室附近下 BT，攀辦公室上方黑線纜到右上壁。',['H46']);
step('M09','slone','Slone 戰保留處決機會','用掩體、迴避核心攻擊；若未取得處決盃，看到黃黑血條時近戰，不要遠程打爆。',['T33','T25']);
step('M09','escape','完成最後逃生跑酷','依路線持續牆跑、二段跳到終點；本段不是教學計時排行榜。',['T24']);
step('M09','ending','核對通關難度及收藏','確認遊戲通關、九章難度標記與46頭盔統計；難度盃按實際跳盃逐一勾選。達標推定不代勾。',['T42','T43','T44','T45','T48']);
for(const m of missions)step(m.id,'review','離章核對與查漏','核對本章頭盔、配置及故事跳盃；缺項可點往收藏或補完，允許繼續主線。未完成選做不阻擋下一章。',[],m.parts.at(-1));
// Sort chapter reviews to each chapter end, without renumbering persisted IDs.
rows.sort((a,b)=>a.missionId.localeCompare(b.missionId)||a.order-b.order);rows.forEach((r,i)=>r.order=i+1);
for(const t of trophies){t.stepIds=rows.filter(s=>s.entityRefs.includes(t.id)).map(s=>s.id);if(!t.missionRefs.length)t.missionRefs=[...new Set(rows.filter(s=>s.entityRefs.includes(t.id)).map(s=>s.missionId))];}
const data={gameId:'titanfall-2',dataVersion:'2026-12-02.1',specHash:createHash('sha256').update(spec).digest('hex'),translationNotice:'章節、配置與獎盃中文均為本站參考譯名；保留英文辨識，未逐項核對官方中文。',missions,helmets,loadouts,trophies,steps:rows,sources,gaps:[
 {title:'Beacon 三組架與頭盔交錯',status:'部分補查',body:'S5 提供三架文字地標；S6/S7 確認起重機碟形天線區。逐架相對H29–37順序仍未實機證實，Part 3 持續顯示提示。',sourceIds:['S5','S6','S7']},
 {title:'末章條件盃與三頭盔交錯',status:'保留待核',body:'S8確認A30→B4→R5；S1確認泰坦戰後大量步兵通道。兩組精確交錯未證實，登新BT起持續警示，不能把編輯排列當實測順序。',sourceIds:['S1','S8']},
 {title:'Beacon 子章命名',status:'待遊戲選章核對',body:'採規格S4分組：H27–28 Part 2、H29–37 Part 3；不跟隨S3相異標號。本次影片頁不可讀。',sourceIds:['S3','S4']},
 {title:'實機與多人',status:'未驗收',body:'PS4／PS5逐點操作、跳盃、Master選章異常及即時配對未測試；未確認目前伺服器可用性。',sourceIds:['S1']},
 {title:'影片與譯名',status:'未逐幀／未官方對照',body:'46秒數承接規格已查時間軸，未重新播放逐件確認；中文參考翻譯不代表官方名稱。',sourceIds:['S2','S4']}
]};
await fs.mkdir(new URL('dist/',root),{recursive:true});await fs.writeFile(new URL('dist/data.json',root),JSON.stringify(data,null,2)+'\n');
await fs.copyFile(new URL('../../shared/roadmap-store.js',root),new URL('dist/store.js',root));
console.log(JSON.stringify({missions:missions.length,helmets:helmets.length,loadouts:loadouts.length,trophies:trophies.length,steps:rows.length}));
