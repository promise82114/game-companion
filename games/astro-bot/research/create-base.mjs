import { writeFileSync } from 'node:fs';
const out={sources:[],trophies:[],levels:[],collectibles:[],steps:[],gaps:[]};
function source(id,url,title,evidence,confidence='交叉核對'){out.sources.push({id,url,title,accessedAt:'2026-12-02',platform:'PS5',version:'本體；遊戲執行版本未實機讀取',evidence,confidence});return id;}
const pp=source('base-powerpyx','https://www.powerpyx.com/astro-bot-trophy-guide-roadmap/','PowerPyx — Trophy Guide & Roadmap','本體44杯、白金不含DLC、施設門檻、特殊操作與扭蛋前置。');
const ps=source('base-pushsquare','https://www.pushsquare.com/guides/astro-bot-trophy-guide-all-ps5-trophies-and-how-to-get-the-platinum','Push Square — PS5 Trophy Guide','本體杯單、劇情杯與全星系救援杯。');
const pg=source('base-platget','https://platget.com/guides/astro-bot-trophy-guide/','PlatGet — Trophy Guide','回基地安裝零件；關卡條件杯及基地互動交叉核對。');
const fb=source('base-fuzion','https://www.fuzionbyte.com/astro-bot-trophy-guide/','FuzionByte — Trophy Guide','本體杯單、關卡杯、基地杯與設施門檻；估時與其他指南不同，不採用。');
const bx=source('base-psx','https://psxbrasil.com.br/trophy-guide-astro-bot/','PSX Brasil — Trophy Guide','44杯分級、可重玩、重玩補收藏可離關；不替實機驗證。');
const photo=source('base-photo','https://www.pushsquare.com/guides/astro-bot-is-there-a-photo-mode','Push Square — Photo Mode','拍照模式與Safari Park。','單一來源');
const lab=source('base-gacha','https://www.pushsquare.com/guides/astro-bot-gatcha-lab-all-prizes-and-how-to-unlock','Push Square — Gatcha Lab','具名角色道具與隨機扭蛋；現行清單已含追加獎品。');
const thief=source('base-thieves','https://twinfinite.net/guides/how-to-find-legendary-explorers-in-crash-site-in-astro-bot-thick-as-thieves-trophy-guide/','Twinfinite — Thick As Thieves','Nathan/Lara來源與同框拍照；可不依賴角色扭蛋拍照。');
const raven=source('base-ravens','https://www.pushsquare.com/guides/astro-bot-all-ravens-locations-in-bot-of-war','Push Square — All Ravens','戰神關8隻烏鴉逐點位置。','單一來源');
const egg=source('base-eggs','https://www.pushsquare.com/guides/astro-bot-all-egg-artefacts-locations-in-dude-raiding','Push Square — All Egg Artefacts','秘境關3顆蛋文物逐點位置。','單一來源');
const butterfly=source('base-butterfly','https://www.pushsquare.com/guides/astro-bot-how-to-catch-the-gold-butterfly-in-apes-on-the-loose','Push Square — Gold Butterfly','廣場後方右側草叢、金蝶沿雕像飛行、網捕方式。');
const crash=source('base-crash-ps','https://www.pushsquare.com/guides/astro-bot-crash-site-all-collectibles-bots-puzzle-pieces','Push Square — Crash Site','基地逐件位置與回訪解鎖；其列表包含額外Playroom角色及動物蛋。');
const crashpp=source('base-crash-pp','https://www.powerpyx.com/astro-bot-crash-site-hub-area-bots-puzzle-pieces-locations/','PowerPyx — Crash Site','基地人數門檻與分區；摘要30與正文42項計數口徑不同，保留差異。');
const crashgp=source('base-crash-gp','https://gamerpillar.com/crash-site-collectibles-guide-all-bots-puzzle-pieces-locations-astro-bot/','Gamerpillar — Crash Site','基地四區、普通Bot與動物蛋位置交叉核對。');
const crashfb=source('base-crash-fb','https://www.fuzionbyte.com/astro-bot-crash-site-bot-locations/','FuzionByte — Crash Site Bots','明示實際救援項與遊戲計數不一致；人數門檻。');
const safari=source('base-safari','https://www.pushsquare.com/guides/astro-bot-safari-park-all-collectibles-bots','Push Square — Safari Park','兩隻Aibo動物蛋位置。');
const gmc=source('base-gmc','https://www.powerpyx.com/astro-bot-great-master-challenge-walkthrough/','PowerPyx — Great Master Challenge','300救援與120拼圖解鎖、鈴鐺至按鍵鳥群分段操作。');
const gmcb=source('base-gmc-ps','https://www.pushsquare.com/guides/astro-bot-great-master-challenge-all-collectibles-bots','Push Square — Great Master Challenge','終點洋蔥大師1隻。');
const play=source('base-playsquadron','https://www.powerpyx.com/astro-bot-playsquadron-go-puzzle-pieces-locations/','PowerPyx — PlaySquadron Go!','4拼圖、無Bot及秘密出口。');
const playb=source('base-dejavu','https://platget.com/guides/astro-bot-deja-vu-dimension-collectible-guide/','PlatGet — Déjà Vu Dimension','4拼圖位置交叉核對；其泛用UFO提醒不採納。');
const boss=source('base-nebulax','https://www.powerpyx.com/astro-bot-space-bully-nebulax-walkthrough/','PowerPyx — Space Bully Nebulax','最終序列入口、輪盤與三種能力反擊，無收藏。','單一來源');
const credits=source('base-credits','https://www.powerpyx.com/astro-bot-credits-clash-walkthrough/','PowerPyx — Credits Clash','擊敗最終Boss後字幕關；無收藏。','單一來源');
const slug=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function trophy(originalName,name,grade,condition,instructions,levelIds=[],sourceIds=[ps,pp],prerequisiteText='',timing='到達相關操作點時；實際跳盃後再勾選。',recovery='可從星圖重玩相關關卡，或返回基地補做；不必重開遊戲。'){
const id='trophy-'+slug(originalName);out.trophies.push({id,scope:'base',name,originalName,translationStatus:'本站參考譯名',grade,condition,instructions,levelIds,sourceIds,prerequisiteIds:[],prerequisiteText,timing,recovery});return id;}
trophy('Astro-nomical!','天文級成就！','platinum','取得其餘43座本體獎盃。','先逐杯核對PS5獎盃頁；免費追加群組不阻塞白金。',[],[bx,ps]);
for(const [en,zh,l,part] of [
['Unforgettable!','難以忘懷！','apes-on-the-loose','記憶體'],['Solid Performance','穩定效能','bot-of-war','SSD'],['Doing It For You','為你運算','dude-raiding','GPU'],['Keep It Cool','保持冷靜','going-loco','風扇'],['Take Cover!','裝上護蓋！','machine-learning','外殼']])trophy(en,zh,'silver',`取回母艦${part}。`,`完成該星系角色主題關，返回基地依提示裝回${part}。`,[l,'crash-site'],[ps,pg]);
trophy('A Lot To Process','有好多要處理','gold','救回CPU小子。','完成五大星系主線，返回基地修復母艦，擊打前方紅色容器進入最終序列並打倒Nebulax。',['space-bully-nebulax'],[ps,boss]);
trophy('One Bot Down…','救援第一步……','bronze','救回第一隻機器人。','天空花園最初主路上靠近受困機器人並拳擊救援。',['sky-garden'],[ps,pg]);
for(const [en,zh,g] of [['Monkey See, Monkey Rescue','猴看猴救','gorilla-nebula'],['Tentacular Spectacular','觸手大救援','tentacle-system'],['Fangs Very Much!','非常感蟒！','serpent-starway'],['Nowhere To Hide','無處可藏','camo-cosmos'],['Back To The Nest','重返巢穴','feather-cluster'],['Lost And Found','失而復得','lost-galaxy']]){
 trophy(en,zh,'silver','救回該星系所有機器人。','逐關補齊機器人；也要巡航星圖解開小行星、按鍵虛空與附加挑戰。只過主線不等於全救援。',[],[ps,pg],'',`清掃${g}後核對星系總表。`);out.trophies.at(-1).galaxyId=g;
}
trophy('The Golden Bot','金色機器人','gold','完成最終大師挑戰並救回特殊大師。','集齊120拼圖建成金像，召集300機器人搭牆進入挑戰，穿過最終鳥群後拳擊終點洋蔥大師。',['great-master-challenge'],[gmc,gmcb],'120拼圖、300救援；攻略分母不以DLC補足本體查漏。');
trophy('A Puzzling Start','拼圖起步','bronze','取得第一塊拼圖。','在天空花園開場飛行段移動Dual Speeder碰到拼圖；漏掉可重開該關。',['sky-garden'],[ps,pg]);
for(const [en,zh,n,facility] of [['Licence To Spend','消費許可',16,'扭蛋研究所'],['Animal Attraction','動物魅力',64,'野生動物園'],['Splash My Dash','飛船新塗裝',32,'Dual Speeder車庫'],['Time For A Change','換裝時間',48,'更衣室'],['Monumental Achievement','紀念碑成就',120,'金色雕像']]){
 trophy(en,zh,'silver',`開啟${facility}。`,`取得${n}塊拼圖後返回基地，前往對應建築完成開啟。`,['crash-site'],[pp,fb],`${n}塊拼圖。`);out.trophies.at(-1).requirements={counter:'basePuzzles',gte:n};
}
trophy('First Prize','第一份獎品','bronze','從扭蛋研究所取得第一件獎品。','16拼圖開門後，進入研究所拉動操縱桿、夾出並打開扭蛋。',['crash-site'],[pp,pg]);
trophy('Money Well Spent','花得值得','silver','取得150件扭蛋獎品。','每次抽取花100金幣；以研究所獎品計數到150為準，空罐不算。缺錢時重玩關卡收金幣與離關寶箱，救援更多Bot可擴充獎池。',['crash-site'],[pp,lab],'16拼圖解鎖研究所；150為獎盃門檻，不是現行全部獎品總量。');
trophy('Strike A Pose!','擺個姿勢！','bronze','在拍照點拍攝一次。','64拼圖開啟Safari Park，首次入園拿相機。站在藍色拍照點，按方向鍵上進相機，再按R2拍攝。',['safari-park'],[photo,pp],'64拼圖；已進入Safari Park領相機。');
trophy('SingStars','群星合唱','bronze','在基地觀看母艦零件合唱。','主線完成後爬上母艦左側小梯架，靠近打開的外殼等待零件一起唱歌。',['crash-site'],[fb,pg],'主線通關，母艦零件修復完畢。');
trophy('What Is He Saying?','他在唱什麼？','bronze','在Papa Tree唱歌時向臉部噴水。','開場以水柱讓幼苗長成大樹後，繼續把水瞄準樹的嘴臉，直到觸發。',['trunk-of-funk'],[pg,fb]);
trophy('Um Jammer Slammy','灌籃高手','bronze','在工地關把籃球打入籃框。','拿到火箭狗後進入籃球場區，撞碎木箱露出球；面向籃框拳擊一顆球入網。',['construction-derby'],[pp,fb]);
trophy('Net Profit','網有所得','bronze','捕捉金色蝴蝶。','捕完第一隻猴、爬牆進廣場後，走到後方樓梯與梯子附近，撞入右草叢放出金蝶；繞中央雕像追趕，靠近按R2揮網。',['apes-on-the-loose'],[butterfly,pp]);
trophy('Eyes Of The All-Father','眾神之父的眼睛','bronze','打落戰神關全部8隻烏鴉。','開場飛行時就留意左方第一隻；取得斧頭後邊前進邊查兩側高處，逐點清單列於路線。',['bot-of-war'],[raven,pp]);
trophy('The Lost Eggacy','失落蛋文物','bronze','找到秘境關全部3顆蛋文物。','不要滑坡後才回頭找第一顆：先在墜機下方左側跳到低台，轉四塊石頭成橫線眼睛。其餘兩顆見路線。',['dude-raiding'],[egg,pp]);
trophy('What A Trip!','絆倒好戲','bronze','用絆線陷阱擊倒7個敵人。','在有三道紫絆線、七個敵人的區域繞行引怪穿線；不要用腳底雷射破壞陷阱，也別先射殺目標。',['machine-learning'],[pp,pg],'同一條命內完成；電擊敵人不受絆線影響。','進入三道絆線區前先看提醒。','失敗或死亡後重試此關，重新完成同命7個。');
trophy('Double Dug-in','雙蟲拔起','bronze','同時拔出兩隻Wormy。','蛙手套左右手各抓住一隻地面蠕蟲，保持兩邊抓握後一齊往後拉。',['wormy-passage'],[pg,fb]);
trophy('Time To Cash In!','兌現時間！','bronze','減速並讓四台吃角子機全中大獎。','進賭場布簾後，逐台減速觀察轉輪，在三個黃色Astro頭像同列時打停止鍵；失敗可再試，直到四台都中獎。',['slo-mo-casino'],[pp,pg]);
trophy('Jumping Through Hoops','躍過圓環','bronze','在海底關躍過水上圓環。','到需破壞鎖鏈救海星的開闊海域後浮上水面，找海豚群旁的空中圓環；用企鵝能力加速躍水穿過中央。',['bubbling-under'],[pg,fb]);
trophy('Thick As Thieves','傳奇探險搭檔','bronze','拍到Nathan Drake與Lara Croft同框。','救回兩人並領取相機後，在基地按三角召集；將鏡頭對準兩人並拍照。沒跳杯時靠近推攏、換角度再拍。',['crash-site','hieroglitch-pyramid','lady-venomara'],[thief,pp],'Nathan：Lady Venomara後；Lara：Hieroglitch Pyramid第三座壓塊後罐子底下挖沙，慢走穿刺；相機：64拼圖Safari Park。');
trophy('Thaw, God of Thunder!','雷神凍起來！','bronze','讓斧頭在基地凍住Thor。','拳擊Kratos引他丟斧，立刻躲到Thor另一側，使Thor擋在你與Kratos之間。',['crash-site','bot-of-war','wako-tako'],[pp,pg],'Kratos、Thor與Well-Stocked Campfire扭蛋道具。');
trophy('Royally Stuck','王子黏住你','bronze','在基地被黏球黏住。','找到王子與塊魂球，拳擊王子讓他滾球，再接觸滾動的球。',['crash-site','downsize-surprise'],[pp,pg],'Downsize Surprise的王子、Rolling Star道具。');
trophy("Let's Twist Again",'再跳一支舞','bronze','在基地與Crash Bandicoot一起跳舞。','靠近已戴上Aku-Aku面具、正在跳舞的Crash，按方向鍵下跳舞。',['crash-site','az-tech-trail'],[pp,pg],'Az-Tech Trail的Crash、Protective Spirit道具。');
trophy('Deep-Pocket Dragon','深口袋之龍','bronze','讓基地的桐生一馬掉出全部物品。','找到神室町入口前的桐生，持續拳擊，直到物品掉完並跳盃。',['crash-site','boing-bonanza'],[pp,pg],'Boing! Bonanza的桐生、Iconic Gate道具。');
trophy('KO!','擊倒！','bronze','在基地挑戰兩位街頭格鬥家。','拳擊Ryu與Ken後站到兩人中間，讓攻擊打到Astro。',['crash-site','retro-rampage-1','retro-rampage-2'],[pp,pg],'Retro Rampage 1救Ryu；Retro Rampage 2救Ken。');
trophy('Wall Buster','機器人牆破壞者','bronze','打散機器人牆。','在基地藍標召集夥伴搭成可跑上的牆後，拳擊牆體。',['crash-site'],[pg,fb]);
trophy('Keep It Together!','站穩別散！','bronze','敲走塔底一隻Bot而不令塔倒塌。','在主區10人搬石平台處召集，選至少兩層的承重塔，拳擊底層一隻。',['crash-site'],[pg,fb]);
trophy('Bot Bot Revolution','百人舞蹈革命','bronze','在基地與100機器人共舞。','救援至少100隻後按三角召集，等大家靠近，再按方向鍵下跳舞。',['crash-site'],[pg,fb],'100救援。');
trophy('At The Top Of My Game','登上母艦頂端','bronze','爬上母艦頂端。','完成主線修復後，沿母艦右側施工架一路攀上PS5頂端。',['crash-site'],[pp,pg],'指南對最早時機有GPU後與修復完成兩說；採通關後穩妥補做。');

function level(id,name,originalName,galaxyId,order,sourceIds,prerequisiteText='') {const l={id,scope:'base',name,originalName,translationStatus:'本站參考譯名',galaxyId,order,sourceIds,prerequisiteIds:[],prerequisiteText,stepIds:[],collectibleIds:[]};out.levels.push(l);return l;}
const hub=level('crash-site','墜落基地','Crash Site','crash-site',0,[crash,crashpp,crashgp],'隨故事與救援數回訪；東北叢林25人與記憶體、東南海岸60人與SSD、西南雪地90人與GPU、西北神殿120人與風扇。');
const park=level('safari-park','野生動物園','Safari Park','crash-site',620,[safari,crashpp],'64拼圖開放；初次入園領相機。');
const plane=level('playsquadron-go','遊戲中隊出擊！','PlaySquadron Go!','deja-vu-dimension',600,[play,playb],'五主星系完成後修復母艦，擊打基地前方紅色容器進最終序列。');
const neb=level('space-bully-nebulax','宇宙惡霸Nebulax','Space Bully Nebulax','deja-vu-dimension',601,[boss],'完成PlaySquadron Go!。');
const cred=level('credits-clash','製作名單大亂鬥','Credits Clash','deja-vu-dimension',602,[credits],'擊敗Space Bully Nebulax。');
const master=level('great-master-challenge','終極大師挑戰','Great Master Challenge','crash-site',700,[gmc,gmcb],'120拼圖與300救援，在金像前按三角搭牆。');
function step(l,id,title,landmark,action,sourceIds,{order,collectibleIds=[],trophyIds=[],risk='',success='完成操作，核對遊戲顯示後再勾選。',prerequisiteText=''}={}){const s={id,levelId:l.id,order:order??(l.stepIds.length+1)*10,title,landmark,action,success,risk,recovery:'可返回基地或由星圖重玩本關；不要把本站勾選當作遊戲存檔。',prerequisiteIds:[],prerequisiteText,collectibleIds,trophyIds,sourceIds};out.steps.push(s);l.stepIds.push(id);return s;}
function collectible(l,kind,id,name,action,sourceIds,options={}) {const c={id,scope:'base',levelId:l.id,kind,name,sourceIds,...options};out.collectibles.push(c);l.collectibleIds.push(id);step(l,'step-'+id,name,options.landmark||name,action,sourceIds,{collectibleIds:[id],prerequisiteText:options.prerequisiteText||'',order:options.order});return c;}
const hubSources=[crash,crashpp,crashgp,crashfb];
let ordinal=0;
function hubBot(name,action,region,required=0,animal=false){ordinal++;const nameSlug=slug(name);const regionId={'中央':'central','東北叢林':'jungle','東南海岸':'coast','西南雪地':'snow','西北神殿':'temple'}[region];const stableSuffix=/^\d+$/.test(nameSlug)?`${regionId}-${nameSlug}`:(nameSlug||ordinal);const id=`crash-site-${animal?'animal':'bot'}-${stableSuffix}`;return collectible(hub,'bot',id,name,action,hubSources,{ordinal,vip:animal,counterClass:animal?'animal':'crew',region,prerequisiteText:required?`此藍標需${required}人；分區仍需先完成對應主星系。`:'先開放此分區。',landmark:region});}
hubBot('主區北側石下機器人1','主區北橋圓台前按三角，以10人抬起壓石後救出。','中央',10);
hubBot('主區北側石下機器人2','與前一隻同塊壓石，抬起後分別救出兩隻。','中央',10);
hubBot('叢林樹上機器人','東北入口向左清敵，拳擊樹幹讓懸掛Bot落下。','東北叢林');
hubBot('叢林岩壁機器人','沿樹旁外圍岩壁繞行，清敵後跳起拳擊掛在牆面的Bot。','東北叢林');
for(let n=1;n<=4;n++)hubBot(`叢林牢籠機器人${n}`,'叢林中央牢籠前以25人抬起鐵欄，確認四隻皆釋放。','東北叢林',25);
hubBot('史派羅／Spyro','牢籠後以20人舉起彈床，跳上石建築頂打開蛋。','東北叢林',20,true);
hubBot('天照／Amaterasu','雙狐猴石盤以50人抬起，再用20人繩梯攀上，打開頂端蛋。','東北叢林',50,true);
hubBot('小惡魔／Imp','穿石拱門至樹旁，以20人組繩向下滑進洞穴打開蛋。','東北叢林',20,true);
hubBot('叢林高崖機器人','30人組成跑牆後上到高地，向右清敵救援。','東北叢林',30);
hubBot('海岸入口機器人','東南入口沿左側找被章魚敵人圍住的Bot，清敵救援。','東南海岸');
hubBot('蚊先生／Mister Mosquito','大海龜後以80人轉動木製曲柄，落入低處的蛋內。','東南海岸',80,true);
hubBot('海岸池邊岩壁機器人','轉曲柄後去下方水池，踩海龜跳向岩壁上的Bot。','東南海岸');
hubBot('海岸石台後機器人','回上層，沿石台後方清敵找貼牆Bot。','東南海岸');
for(let n=1;n<=4;n++)hubBot(`海岸籠內機器人${n}`,'海岸上層以60人推落鐵籠，落地破籠後確認四隻皆釋放。','東南海岸',60);
hubBot('柴犬／Shiba Inu','60人抬貝殼形成跳台，跨過後用50人踩破地面，打開下層蛋。','東南海岸',60,true);
hubBot('迷途貓／Stray Cat','入口旁以100人拉藍線開噴泉，乘水上升到蛋。','東南海岸',100,true);
hubBot('雪地入口機器人','西南入口向左清除金屬鳥，救岩壁Bot。','西南雪地');
hubBot('雪地外圍機器人','繼續沿左外圍走，清除敵人再救牆上Bot。','西南雪地');
for(let n=1;n<=4;n++)hubBot(`雪地冰封機器人${n}`,'入口右前冰塊處以80人翻碎冰塊，確認四隻皆釋放；下面露出彈床。','西南雪地',80);
hubBot('博美犬／Pomeranian','冰塊下彈床上高地，80人組繩橋通往左方蛋。','西南雪地',80,true);
hubBot('花朵／Flower','入口右以100人拉線破冰牆，再以90人搭平台上升到蛋。','西南雪地',100,true);
hubBot('雪地衛星旁機器人','90人抬起彈床與冰台，過河至墜毀衛星平台；右方樹上救援。','西南雪地',90);
hubBot('神殿石柱機器人','西北入口前循坡上升，跳過石柱到中間柱頂。','西北神殿');
hubBot('神殿入口左側機器人','進神殿向左清敵，救被包圍的Bot。','西北神殿');
hubBot('費洛克斯／Ferox','入口右以100人拉藍線拆牆，越過柱台打開蛋。','西北神殿',100,true);
hubBot('大鷲／Trico','斜坡右方150人踩破布棚，進洞跨平台到蛋。','西北神殿',150,true);
hubBot('小金字塔機器人','主區繼續往深處，右側小金字塔頂救援。','西北神殿');
for(let n=1;n<=4;n++)hubBot(`神殿高台機器人${n}`,'120人推動有圖紋與梯子的牆，爬梯到高台清敵，確認四隻皆救援。','西北神殿',120);
hubBot('跳躍機器人／Robbit','回雪地入口左側圓冰盤，以200人抬冰塔，沿彈床攀頂打開蛋。','西南雪地回訪',200,true);
hubBot('亞格羅／Agro','神殿最深處四座小金字塔中央，以250人組大金字塔後救援。','西北神殿回訪',250,true);
const puzzles=[['犬石下','靠近母艦旁被壓機械犬，以2人抬石取拼圖。',2],['出生點右後壓石','以10人搬起出生點右後大石。',10],['主區西柱','母艦左方10人舉石台，逐層跳到柱頂。',10],['北橋圓台柱','救北側雙Bot後，以10人組攀繩爬同台高柱。',10],['主區東柱','以10人組繩，抓住後盪到東側遠柱拼圖。',10],['飛鳥攜帶','先抽Squawky；鳥群會搬拼圖繞主區。登高等靠近，再跳起碰觸。',0],['保齡球','先抽Heavy Roller，回出生點後方對準全部球瓶擊球，打全倒出拼圖。',0],['叢林升降台','叢林岩壁Bot附近，以100人拉巨大藍線，升台到牆後取拼圖。',100],['海岸翻龜','入口左側翻肚海龜前，以40人協助翻回取背上拼圖。',40],['雪地高台','80人翻碎冰救四隻後，踩露出的彈床上高台。',80],['神殿布棚','120人組跑牆上高地，沿路過巨石到100人布棚；召集踩破落下。',120]];
for(let i=0;i<puzzles.length;i++){const [n,a,c]=puzzles[i];collectible(hub,'puzzle',`crash-site-puzzle-${i+1}`,`基地拼圖${i+1}：${n}`,a,hubSources,{ordinal:i+1,landmark:n,prerequisiteText:c?`${c}人；對應分區已開放。`: '需先抽出具名道具。'});}
collectible(park,'bot','safari-park-aibo-old','Aibo舊型／Pup Pal','前往冰雪角落，沿冰台跳上高處，打開蛋。',[safari,crashpp],{vip:true,counterClass:'animal',originalName:'Aibo Old'});
collectible(park,'bot','safari-park-aibo-new','Aibo新型／Pup Pal+','到後方草原抓鳥腳懸繩，乘鳥升至樹冠，打開蛋。',[safari,crashpp],{vip:true,counterClass:'animal',originalName:'Aibo New'});
for(const [originalName,name]of [['Well-Stocked Campfire','裝備齊全的營火'],['Rolling Star','滾動之星'],['Protective Spirit','守護靈'],['Iconic Gate','標誌性大門'],['Squawky','吵鬧鳥'],['Heavy Roller','重量級保齡球']])collectible(hub,'gachaKey','gacha-'+slug(originalName),name+'（參考譯名）',`救回對應角色、擴充獎池後在研究所隨機抽到${originalName}；沒有固定抽取順序。`,[lab,pp],{originalName});
for(const [n,a]of [['飛行開場','操控Dual Speeder靠向右側紅外星人，接觸上方拼圖。'],['PS2記憶卡區','在綠色背景PS2段射爆大型發光小行星，接住掉出的拼圖。'],['PS Move段','進入紫色背景PS3段，擊落追逐Move控制器的敵人，收取控制器上的拼圖。'],['PS4船內','進入船艙後靠左沿主路飛行，碰到明顯的拼圖。']])collectible(plane,'puzzle',`playsquadron-go-puzzle-${plane.collectibleIds.length+1}`,`拼圖${plane.collectibleIds.length+1}：${n}`,a,[play,playb]);
step(plane,'step-playsquadron-finish','突破歷代主機區域','四塊拼圖後','持續射擊沿路敵人，避開障礙，跟隨支援隊伍完成飛行序列，進入Nebulax決戰。',[play,boss]);
step(neb,'step-nebulax-wheel','輪盤決定能力','Boss前輪盤','投擲發光球打停輪盤；猴子、磁鐵、火箭狗、蛙拳分別對應不同反擊。第三次會比你打中的格子再前進一格。每段破防後跳上飛船，打手部再打紫色鎖。',[boss]);
step(neb,'step-nebulax-monkey','猴子能力反擊','岩石攻擊','抓住Boss射來的岩石，反向投回臉部；完成該段破防。',[boss]);
step(neb,'step-nebulax-magnet','磁鐵能力反擊','金屬散落區','收集金屬聚成大球，再把大球擲向Boss臉部。',[boss]);
step(neb,'step-nebulax-dog','火箭狗能力反擊','巨大劍攻擊','由場邊向對角移動避劍；停砍時衝撞劍刃，兩次破劍後把擲來的金色劍柄撞回。',[boss],{risk:'不要在揮劍落點停留；不同輪盤次序仍用相同對應能力。',trophyIds:['trophy-a-lot-to-process']});
step(neb,'step-nebulax-frog','蛙拳能力反擊','大鎚攻擊','跳過紫色衝擊波，拳擊大鎚破壞外殼，再抓住鎚子拉回並擲向Boss。',[boss]);
step(neb,'step-nebulax-minigun','最後機槍戰','Boss遠處投擲物','傾斜控制器瞄準機槍，擊碎飛來物；最後持續射擊巨大飛船，將它打回Boss完成決戰。',[boss],{trophyIds:['trophy-a-lot-to-process']});
step(cred,'step-credits-end','完成製作名單','終局字幕段','修好Astro後沿標有開發者名的PS1記憶卡前進，使用沿路重新提供的能力越過平台，完成互動字幕與結尾。本段沒有Bot、拼圖或秘密出口。',[credits]);
step(master,'step-gmc-bells','鈴鐺與拉線鳥','開場','噴射跳越鈴鐺波與揮球敵；避開第二組音波後誘鳥出手，迅速拉掉電線。',[gmc],{risk:'死後由開場重試；先穩定躲完音波再拉線。'});
step(master,'step-gmc-glass','玻璃台連跳','兩層玻璃','踩彈床前蓄力方塊，落上玻璃時放開旋轉甩掉黏附爆彈；立刻去下一彈床再做一次，別等玻璃碎。',[gmc]);
step(master,'step-gmc-metal','冰道、移動金屬塊','玻璃後','滑過冰道，跳滑越小電敵；在兩個移動方塊上落穩再噴射到下一台。可先清射手，避免站到方塊背面被壓。',[gmc]);
step(master,'step-gmc-birds','移動按鍵台與鳥陣','末段','用短噴射逐台定位落點。鳥群依叉、三角、方、圓來襲：叉陣繞側或走下方空隙，後三種對準中空處跳噴穿越；踩金色彈床抵終點。',[gmc],{risk:'不要提前跳高撞鳥；看清本波中空位置再出手。'});
collectible(master,'bot','great-master-challenge-master','洋蔥大師／Chop Chop Master Onion','通過全部障礙後，拳擊終點等待的特殊大師。',[gmc,gmcb],{vip:true,counterClass:'master',originalName:'Chop Chop Master Onion'});
for(const t of out.trophies.filter(t=>t.grade==='bronze'&&t.levelIds.length&&t.id!=='trophy-one-bot-down'&&t.id!=='trophy-a-puzzling-start')){
 const target=out.levels.find(l=>l.id===t.levelIds[0]);
 if(target)step(target,'reminder-'+t.id,'獎盃提醒：'+t.name,t.prerequisiteText||t.condition,t.instructions,t.sourceIds,{trophyIds:[t.id],prerequisiteText:t.prerequisiteText});
 else if(!['trophy-eyes-of-the-all-father','trophy-the-lost-eggacy'].includes(t.id))out.steps.push({id:'reminder-'+t.id,levelId:t.levelIds[0],order:0,title:'入關前提醒：'+t.name,landmark:t.prerequisiteText||t.condition,action:t.instructions,success:'實際跳盃後手動勾選；這個提醒不代填獎盃。',risk:t.id==='trophy-what-a-trip'?'同一條命內完成，勿用腳底雷射燒毀絆線。':'離開操作區前先完成，避免回頭重玩。',recovery:t.recovery,prerequisiteIds:[],prerequisiteText:t.prerequisiteText,collectibleIds:[],trophyIds:[t.id],sourceIds:t.sourceIds});
}
const ravens=['飛入關卡時看左側，操控飛船撞到第一隻。','開場雪地巨型機器人屍體旁登高，左木板上用斧擊落。','過繩橋後右去巨龜旁，查看左側石柱。','回主平台看左側冰檐，用斧擊落。','左前破冰、吹號召喚大蛇；登蛇頭朝對面冰面投斧。','進下一區打敗大敵後，回看左側冰面。','右側破冰露彈床，越過可破牆後找到烏鴉樹，瞄準繞樹飛行的鳥。','推倒巨錘後走到錘根，從另一側看最後一隻。'];
ravens.forEach((action,i)=>out.steps.push({id:`bot-of-war-raven-${i+1}`,levelId:'bot-of-war',order:[0,15,35,36,37,65,66,85][i],title:`烏鴉${i+1}／8`,landmark:`戰神關第${i+1}隻烏鴉`,action,success:'烏鴉消散；8隻全數完成後確認PS5跳盃。',recovery:'漏開場飛行鳥時從星圖重玩；其餘依地標回找。',prerequisiteIds:[],collectibleIds:[],trophyIds:['trophy-eyes-of-the-all-father'],sourceIds:[raven]}));
['墜機平台最左下跳到低台，將四塊轉石都轉成橫線眼睛，入內取蛋。','滑坡結束後右過海龜，沿平台往上找蛋。','古廟長繩爬到中途回看身後，跳至守衛所在側台取蛋。'].forEach((action,i)=>out.steps.push({id:`dude-raiding-egg-${i+1}`,levelId:'dude-raiding',order:[35,55,85][i],title:`蛋文物${i+1}／3`,landmark:['墜機下方','滑坡後水邊','古廟長繩'][i],action,success:'蛋文物入手；3顆後確認PS5跳盃。',risk:i===0?'滑坡前先取；別直接衝下坡。':'',recovery:'可由星圖重玩補找。',prerequisiteIds:[],collectibleIds:[],trophyIds:['trophy-the-lost-eggacy'],sourceIds:[egg]}));
out.thresholds={baseTrophies:44,grades:{platinum:1,gold:2,silver:17,bronze:24},baseCrew:300,puzzles:120,secretExits:10,gachaTrophy:150,facilities:{gacha:16,garage:32,changingRoom:48,safari:64,goldenStatue:120}};
out.gaps.push('基地實體救援與星圖Bot分母有口徑差異：本文逐件收錄42個基地救援、Safari2個動物蛋與GMC1；30個一般船員、12個動物蛋分開，不能直接把44相加冒充300分母。動物蛋是否計入當前遊戲總救援需實機核對。','PowerPyx基地摘要30與正文逐件數量不同；PS5未實機逐點及跳盃驗收。','官方繁中獎盃名與角色名未逐項對照，中文一律本站參考譯名。','烏鴉與蛋文物是獎盃操作子項，不混入機器人或拼圖分母。');
for(const kind of ['sources','trophies','levels','collectibles','steps']){const ids=out[kind].map(x=>x.id);if(new Set(ids).size!==ids.length)throw new Error(`Duplicate ${kind} IDs: ${ids.filter((id,i)=>ids.indexOf(id)!==i).join(',')}`);}
for(const l of out.levels){for(const field of ['stepIds','collectibleIds'])if(new Set(l[field]).size!==l[field].length)throw new Error(`Duplicate ${l.id}.${field}`);}
const crew=out.collectibles.filter(c=>c.levelId==='crash-site'&&c.counterClass==='crew');
if(crew.length!==30||new Set(crew.map(c=>c.id)).size!==30)throw new Error('Crash Site must contain 30 uniquely identified crew records');
writeFileSync(new URL('./base.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
console.log({trophies:out.trophies.length,grades:out.trophies.reduce((m,t)=>(m[t.grade]=(m[t.grade]||0)+1,m),{}),levels:out.levels.length,collectibles:out.collectibles.length,steps:out.steps.length});
