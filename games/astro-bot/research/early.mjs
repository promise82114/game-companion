// 原創繁中摘要。各條目的位置事實來自實際查閱的逐關頁；非官方中文。
const levels=[],sources=[];
const recovery='漏拿時從星圖重進本關，對照地標補取；確認遊戲收集提示後再離開。本站勾選不會修改遊戲。';
function level(id,name,galaxy,order,rows,entry='',walk='',sourceSlug=id+'-bots-puzzle-pieces-locations'){
 const sid='pp-'+id;
 sources.push({id:sid,url:'https://www.powerpyx.com/astro-bot-'+sourceSlug+'/',title:'Astro Bot '+id.replaceAll('-',' ')+' collectibles / walkthrough',accessedAt:'2026-12-02',platform:'PS5',version:'本體；安裝版本號未實機核對',evidence:'關卡逐件位置及操作；本次查閱原頁',confidence:'單一來源'});
 const ordinal={bot:0,puzzle:0,secretExit:0};
 const steps=rows.map(([kind,landmark,action,originalName='',targetLevelId=''],i)=>({id:id+'-'+kind+'-'+(++ordinal[kind]),kind,ordinal:ordinal[kind],order:i+1,landmark,action,originalName,targetLevelId,success:kind==='secretExit'?'蟲洞啟動，失落星系關卡出現在星圖；正常出口仍需另跑。':kind==='bot'?'成功救援並出現機器人收集提示。':'碰觸拼圖並出現收集提示。',risk:kind==='secretExit'?'進入蟲洞會立即離開本關；先記下未拿收藏，正常出口另一次完成。':'',recovery,sourceIds:[sid]}));
 levels.push({id,name,originalName:id==='go-go-archipelago'?'Go-Go Archipelago!':id.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '),scope:'base',galaxyId:galaxy,order,entry:entry||'推進本星系主線，星圖出現後可自由進入；Boss另有機器人人數門檻，以遊戲星圖顯示為準。',walk:walk||'依下方地標順序前進，先清支路再越過不可返回的跳台。抵達終點旗幟完成正常通關。',counts:ordinal,steps,sourceIds:[sid]});
}
level('sky-garden','天空花園','gorilla-nebula',10,[
 ['bot','第一條主路','向前走，揮拳救起擋在前方的第一位機器人。'],
 ['bot','跳過平台後的岩石','到抱著岩石的機器人旁揮拳。'],
 ['puzzle','第一批帶電敵人後','爬梯，沿路碰觸第一片拼圖。'],
 ['bot','拼圖後的電線','拉出彈簧跳台，彈上樹邊救人。','Ratchet'],
 ['bot','滑水道落水後','潛進彩色泡泡，蓄力旋轉開路；到水箱背面拉開拉鍊。','Rivet'],
 ['puzzle','章魚前的電線','拉線開章魚拉鍊取得充氣能力，按R2追上叼拼圖的紅鶴。'],
 ['bot','回看剛離開的水池','游向被烏龜拖著的機器人。'],
 ['puzzle','大水箱上層','游到魟魚背上碰觸拼圖。'],
 ['bot','同一水箱底部','下潛進泡泡，救出裡面的機器人。'],
 ['bot','關卡末端花盆','救起倒插在花盆裡的最後一位。']
],'基地序章後進入第一個星系。');
level('az-tech-trail','阿茲科技步道','gorilla-nebula',20,[
 ['bot','左側高崖','打翻瓢蟲當跳台，彈到左邊救人。'],
 ['bot','取得青蛙拳套後的樹','考拉樹後下方有平台，用拳套打開藏身處。'],
 ['bot','第二隻仙人掌旁','右側水果木箱打碎後救出。','Crash Bandicoot'],
 ['puzzle','紅色黏桿上方','拳套拉上去後，按左方按鈕放水，池中拼圖會露出。'],
 ['secretExit','小神殿四個火盆','將牆上的四盆火全部打熄；高處用瓢蟲彈上去。進入浮現的蟲洞。','','fan-club'],
 ['bot','神殿金色門','用拳套打破金門，救出門內機器人。'],
 ['bot','彈射越過缺口後','走左邊跳台，打倒敵人後救樹上的機器人。'],
 ['puzzle','下一個檢查點右側','打開猴臉通路，爬到頂端收取。'],
 ['bot','兩座移動猴子平台之前','先拉開第一座猴子的嘴，救出口中的機器人。'],
 ['puzzle','兩根紅色擺盪桿後','檢查小壁龕並碰觸拼圖。'],
 ['bot','第二個彈射器之前','先攀左側建築，開猴嘴、清敵人，再完成隱藏平台路線。','Jak']
]);
level('creamy-canyon','奶油峽谷','gorilla-nebula',30,[
 ['bot','起點左方冰淇淋樹','到樹旁救人。','Solid Snake'],
 ['puzzle','同一棵樹後方','走到雪人處，拉出藏著的電線。'],
 ['bot','起點右側下坡','沿小路滑冰到末端救人。'],
 ['bot','被UFO帶走的機器人','追到圓形平台，用瓢蟲彈上高處。','Psycho Mantis'],
 ['puzzle','同一圓台的高邊','彈上邊緣取得。'],
 ['secretExit','冰海豹雕像','往前抓豬尾巴旋轉，把豬丟回雕像；上去蓄力旋轉鑽地進入蟲洞。','','funky-fungi'],
 ['bot','豬活動區的冰柱','用豬破冰，再旋轉鑽入雪地救人。'],
 ['puzzle','破冰牆後的圓台','用瓢蟲跳台碰觸空中拼圖。'],
 ['bot','同一平台邊的小梯子','下梯旋轉開隧道；在裡面打瓢蟲破冰救人。','Gray Fox'],
 ['bot','同區上方冰柱後','打瓢蟲撞碎冰柱，再彈上頂端。'],
 ['bot','終點巨大瓢蟲','把豬扔向巨大瓢蟲，救出出現的機器人。']
]);
level('construction-derby','工地大賽','gorilla-nebula',40,[
 ['puzzle','飛入關卡左側','一開始向左傾斜控制器，飛過拼圖。'],
 ['bot','起重機繩索平台後','在右方紅柱上救人。'],
 ['bot','水泥攪拌機','拉電線放出機器人。'],
 ['puzzle','拿到火箭狗的大房間右側','拉線取磁鐵，吸廢鐵投向起重機；平台下降後用狗衝上去。'],
 ['bot','同一大房間最高處','串接狗衝刺與懸浮，登頂救人。'],
 ['bot','UFO抓人的路段','追數步到它停下的位置救人。'],
 ['bot','第一隻相撲敵人後','踩開關等油漆通道出現；進隱藏房用體感噴漆造三平台，趁消失前攀上。','PaRappa'],
 ['bot','下一隻相撲敵人後','用狗衝上右側高台。'],
 ['bot','玻璃平台之後右方','救起倒掛繩上的機器人。','Lammy'],
 ['puzzle','回到前一個檢查點下層','沿下層找觸覺地板，踏過辨識震動最強的格子，用懸浮腳雷射壓開。']
]);
level('mighty-chewy','巨猩嚼嚼','gorilla-nebula',50,[['bot','Boss倒下後','拿狗能力；跳過落下紅柱，衝鐘敲暈後打眼睛。衝破玻璃、跨破屋頂、跳橘色震波，再反覆撞牙齒，最後攻擊嘴。救出獎勵機器人。','Spike']],'完成本星系前四主關；機器人門檻以星圖顯示為準。','Boss攻擊依序見救援步驟；失敗重試本戰。','mighty-chewy-walkthrough');
level('apes-on-the-loose','猴子大逃脫','gorilla-nebula',60,[
 ['bot','取得網子的圓形庭院','按L2雷達定位，用R2捕捉主路上的猴子。','Nervous Ape'],
 ['bot','爬牆後中央結構','追繞中央結構跑的猴子，用網子捕捉。','Natural Ape'],
 ['bot','廣場左側噴泉','到噴泉附近抓猴子。','Cheeky Ape'],
 ['puzzle','噴泉水柱上方','站進噴泉向上浮起取得拼圖。'],
 ['bot','噴泉前方史萊姆下','打敵人拉線拿炸藥，投向繞岩石的UFO，再抓落地猴子。','Aerial Ape'],
 ['bot','方形草叢格子','按L2雷達找藏身草叢，靠近揮網。','Crazy Ape'],
 ['puzzle','右側梯子上方玻璃橋','清梯前史萊姆，上梯後持續走過易碎玻璃拿拼圖。'],
 ['bot','玻璃橋末端','追到橋另一端揮網。','Sky-Walking Ape'],
 ['puzzle','廣場三角形建築','彈跳後打史萊姆拿花，旋轉升上三角平台，再落下取拼圖。'],
 ['bot','三角形三條通道','回到頂部，堵截繞通道跑的猴子。','Self-Aware Ape'],
 ['bot','有向下箭頭的斜坡','爬右側平台，追牠滑下後捕捉。','Goofy Ape'],
 ['bot','香蕉箱圍著的水泥堆','打破中央香蕉箱，沿圓圈追捕。','Shy Ape'],
 ['bot','中央雕像頂','九隻抓完後滑粉紅軌道上去，清敵人並扔炸藥擊落，揮網收尾。','Specter']
],'打敗 Mighty Chewy。');
// 本關逐隻猴子的位置採 Push Square 補足，避免以雷達提示代替攻略。
sources.push({id:'ps-apes',url:'https://www.pushsquare.com/guides/astro-bot-apes-on-the-loose-all-collectibles-bots-puzzle-pieces',title:'Apes on the Loose – All Collectibles',accessedAt:'2026-12-02',platform:'PS5',version:'本體',evidence:'十隻猴子的逐項位置、三片拼圖',confidence:'交叉核對（拼圖及終點）；猴子細位置單源'});
levels.at(-1).sourceIds.push('ps-apes');levels.at(-1).steps.forEach(s=>s.sourceIds=['ps-apes']);
level('rolling-star-sola','滾球之星・索拉','gorilla-nebula',70,[['bot','滾球路線終點','射藍球撞牆再站上球，跨尖刺、避彈簧敵人，末端跳下斜坡並射球擊中抓人的UFO。','Toro']],'星圖左上撞出現的隕石。','小心球的慣性，跨尖刺時保持在球上。','rolling-star-sola-walkthrough');
level('retro-rampage-1','復古暴走1','gorilla-nebula',71,[['bot','像素競技場','打倒場內全部兔子敵人，救出終點機器人。','Ryu']],'星圖左上摧毀整圈小行星。','進場清敵。','retro-rampage-1-walkthrough');
level('crumble-rumble-1','崩塌亂鬥1','gorilla-nebula',72,[['bot','帶電敵人的地板','懸浮用腳底雷射切開地板，讓帶電敵人落下，再救機器人。','MLB The Show player']],'撞星圖右上出現的大隕石。','不要直接拳打帶電敵人。','crumble-rumble-1-walkthrough');
level('go-go-archipelago','前進群島','tentacle-system',110,[
 ['puzzle','入場飛行的鳥','用扳機加速追撞叼拼圖的鳥。'],
 ['bot','起點右側海豚雕像','從雕像攀到崖上樹邊救人。'],
 ['bot','起點左方小島','懸浮越過水面，到營火旁救人。'],
 ['puzzle','猴子能力攀牆後','開貝殼拿石頭，丟右方機關讓拼圖平台下降。'],
 ['bot','同區左側','清流星錘敵人，用猴子能力拉起三平台，爬上開貝殼。'],
 ['bot','下方沙灘','由高台降到沙灘，拿石頭轉身破牆；解震動牆救人。'],
 ['bot','回到橋上的籠子','打碎籠子四周橋面，讓籠落下摔開。','Yorda'],
 ['bot','海盜船頂','打炮放繩索過對岸，再攀上樹救人。','Ico'],
 ['bot','下一檢查點的木桶','返回主路，拉桶中電線。'],
 ['puzzle','最後大攀爬木牆後','跳到左側石頭，扔石破牆。'],
 ['secretExit','擊敗關底Boss後右方','到斷鉗落點旋轉鑽地，進地下蟲洞。','','light-bulb-limbo']
]);
level('downsize-surprise','縮小驚喜','tentacle-system',120,[
 ['bot','第一個高台樹上籠子','縮小進籠，恢復原尺寸撐破籠子。'],
 ['puzzle','同區左邊樹幹','清敵人拉樹幹電線，縮小鑽進洞中。'],
 ['bot','木箱後的小房','打箱縮小進房，破牆救蛛網裡的機器人。'],
 ['puzzle','臥室空調頂','縮小到右側旋轉小盆，利用升高的盆跳上空調取拼圖。'],
 ['bot','床被下方','縮小鑽被，變大掀開被子救人。'],
 ['bot','臥室外的通風口','出風口後救從上方跳下來的機器人。'],
 ['bot','必經樹頂鳥巢','縮小爬樹到巢內。','Prince (Katamari)'],
 ['bot','樹後左邊風扇板','懸浮雷射打破藍地板，縮小乘風；打青蛙吹泡泡，乘泡泡入籠後變大。'],
 ['secretExit','同一泡泡高處樹枝','持續乘泡泡到樹枝高度，跳到樹枝並按側面的紅開關，啟動蟲洞。','','boxel-bust-up'],
 ['bot','鐘塔攀爬途中','先縮小進掛鎖，再變大破鎖；進房按紅鈕開移動平台，攀上救邊緣懸掛的機器人。','Quill'],
 ['puzzle','鐘塔指針上方','站順時針轉的指針，接近上方時起跳拿拼圖。']
]);
level('trunk-of-funk','放克樹幹','tentacle-system',130,[
 ['puzzle','入場右側隧道','飛入時向右傾斜通過拼圖。'],
 ['puzzle','澆水長樹的廣場','將高爾夫球打進旗杆洞，取出現的拼圖。'],
 ['bot','大樹後方牛旁','救騎在附近的機器人。'],
 ['bot','大樹廣場右方菇上','到蘑菇上救人。','Deacon'],
 ['bot','出樹後的鳥巢','用吸塵能力造平台到蛋旁，打開蛋。'],
 ['bot','再次離開樹內之前','先用能力攀到上方鳥巢。'],
 ['bot','外側高平台毛毛蟲群','造平台向高處延伸，救假裝毛毛蟲的機器人。'],
 ['bot','第一條從樹探出的蟲左方','走到左支路末端拉線，解震動牆後救人。','Kena'],
 ['puzzle','離開蜂巢後的花','吸開擋門蜜塊，打倒門外花，吸乾它腳下蜂蜜。'],
 ['bot','下一段跳台後樹拉鍊','拉開拉鍊沿左路救最後一位。']
]);
level('wormy-passage','蠕蟲通道','tentacle-system',140,[
 ['bot','金門左側石頭','進門前先到左側救人。','Ellie'],
 ['puzzle','洞內第二檢查點','打碎旁邊金水晶。'],
 ['bot','左邊彈簧跳台','先上跳台，打蘑菇將崖上的機器人震落。'],
 ['bot','跳舞大黃菇左手','等左手抬高時揮拳救人。'],
 ['bot','兩隻仙人掌擋平台後','爬到頂端打大仙人掌。','Joel'],
 ['bot','打大蟲後的跳台','先打破較低的薄牆，救牆後機器人。'],
 ['bot','後段仙人掌與蠕蟲後','左邊石路救人。','Infected'],
 ['puzzle','同一石路右下方','按放水按鈕淹高水位，再到右下方收取拼圖。'],
 ['bot','進入巨蟲身體後','沿入口主路立即救起。'],
 ['puzzle','蟲體內上升途中','留意上升途中的拼圖，碰觸後繼續逃出。']
]);
level('wako-tako','章魚拳王','tentacle-system',150,[
 ['bot','Boss終戰後海中小船','拳套避拳等手落地再打；雙拉觸手反彈打臉，再打耳朵。避刺球與黑泥，等浪過再擺盪紅桿。擊敗後游到船救人。','Kratos'],
 ['bot','同一艘小船','Boss擊敗後到船上救第二位角色。','Atreus']
],'完成本星系前四主關；星圖人數門檻另核對。','Boss倒地後不要忘了游到海中小船。','wako-tako-walkthrough');
level('bot-of-war','機器人戰神','tentacle-system',160,[
 ['bot','大門內右側裂隙','擠進牆縫救人。','Angrboda'],
 ['puzzle','黃色巨型結構前水邊','打開水邊寶箱。'],
 ['bot','黃色結構頂端','左側彈簧彈上頂端。','Thrud'],
 ['bot','大烏龜下方','翻轉烏龜救底下的人。','Freya'],
 ['bot','小水池冰面後','破冰拉線，吹號角召世界蛇；用跳台登蛇頭。','Thor'],
 ['bot','門內檢查點回頭支路','破冰彈上去、打破數面牆到烏鴉樹，用斧頭打飛行烏鴉救人。','Mimir'],
 ['puzzle','同一烏鴉樹後','繞到樹背收取。'],
 ['bot','滑冰及凍結平台之後右方','打破右方橋進支路。','Brok'],
 ['puzzle','丟大木樁造路後','走到對岸往下找藍花，蓄力旋轉升起，再投斧凍住齒輪，跳入取拼圖。'],
 ['bot','爬倒下鐵鎚後的檢查點','先爬右側柱子跳到牆上的金箱，打開救人；在凍兩噴泉和瀑布之前。','Sindri']
],'打敗 Wako Tako。');
level('lost-triangle-void','失落三角虛空','tentacle-system',170,[],'星圖左上撞隕石，繞花圈直到中央出新隕石，再撞它。','進入後完成短小平台路線，解鎖四個三角挑戰。本關沒有機器人、拼圖或秘密出口。','lost-triangle-void-walkthrough');
const triangle='完成 Lost Triangle Void 後自由選挑戰；失敗從本關起點重試。';
level('cut-n-grind','跳躍與滑軌','tentacle-system',171,[['bot','三角平台與綠滑軌','跳避鋸片，上綠軌後等電雷出空隙才跳；可在軌上多繞等待，完成救人。','Leon Kennedy']],triangle,'避免急跳進電雷。','cut-n-grind-walkthrough');
level('dashing-dillo','疾衝犰狳球','tentacle-system',172,[['bot','尖刺滾球路段','站藍球過尖刺，用小跳修正避彈簧敵人；移動地台看電雷間隙再跳，滾台末端持續跳躍。','Teddie']],triangle,'利用小跳避免撞擊失控。','dashing-dillo-walkthrough');
level('fragile-frenzy','脆裂狂奔','tentacle-system',173,[['bot','易碎玻璃環','快速走玻璃外緣避電雷；第二片圓玻璃蓄力旋轉甩掉黏身爆彈，滑到末端起跳救人。','Aigis']],triangle,'玻璃會碎，不在上面等。','fragile-frenzy-walkthrough');
level('pumpkin-peril','南瓜危機','tentacle-system',174,[['bot','南瓜射手與旋轉三角台','開場斜向懸浮躲直射彈，跨輸送帶尖刺，清史萊姆及南瓜；冰面後跳四座旋轉台，避電並先打射手，末端再避南瓜。']],triangle,'確認三角台轉向再落腳。','pumpkin-peril-walkthrough');
level('retro-rampage-2','復古暴走2','tentacle-system',175,[['bot','大史萊姆與兔敵人','蓄力旋轉打倒大史萊姆，再清掉兔子。','Ken Masters']],'撞星圖左上飛入的隕石。','先處理大敵人。','retro-rampage-2-walkthrough');
level('crumble-rumble-2','崩塌亂鬥2','tentacle-system',176,[['bot','兩個火焰敵人平台','懸浮繞敵人一圈，用腳雷射切出包住敵人的洞，使整塊地板落下。','Pro Golfer']],'先撞星圖右上星群，再回中央依序撞小行星帶及末端大隕石。','勿碰火焰。','crumble-rumble-2-walkthrough');
for(const [galaxy,name,order] of [['gorilla-nebula','猩猩星雲',80],['tentacle-system','觸手星系',180]]){
 const sid='pp-index';
 levels.push({id:galaxy+'-space',name:name+'星圖巡航',originalName:galaxy+' space map',scope:'base',galaxyId:galaxy,order,entry:'回到本星系星圖。',walk:'沿星圖繞行，撞可疑隕石解鎖短挑戰；下方拼圖由星圖UFO攜帶。',counts:{bot:0,puzzle:1,secretExit:0},sourceIds:[sid],steps:[{id:galaxy+'-space-puzzle-1',kind:'puzzle',ordinal:1,landmark:'飛行星圖的UFO',action:'在星圖繞行等待叼拼圖的UFO出現，駕雙重飛行器追上並撞它。',success:'星系拼圖計數增加。',recovery,sourceIds:[sid]}]});
}
sources.push({id:'pp-index',url:'https://www.powerpyx.com/astro-bot-100-walkthrough-all-bots-puzzle-pieces-secret-levels/',title:'Astro Bot 100% Walkthrough',accessedAt:'2026-12-02',platform:'PS5',version:'本體',evidence:'五主星系各一星圖拼圖、隱藏短關概觀',confidence:'單一來源'});
export default {levels,sources,gaps:[]};
