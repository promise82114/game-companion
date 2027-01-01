import {enrichAttic} from './attic-solutions.js';
import {enrichEnding} from './ending-solutions.js';
import {enrichLateBasement} from './late-basement-solutions.js';
import {enrichBasement} from './basement-solutions.js';
import {enrichHome} from './home-solutions.js';
import {enrichEarly} from './early-solutions.js';
import {enrichExitEvidence} from './exit-evidence.js';
import {enrichNewLayout} from './new-layout-solutions.js';
import {reviewContent} from './content-review.js';
import {applyBeginnerGuide} from './beginner-solutions.js';
// 原創操作說明。舊 phase ID 保留；新增 operation ID 不繼承舊段落的完成勾選。
const video='https://www.youtube.com/watch?v=h1Vh9Iw8rwI';
const fallback='先暫停並倒帶到本步尚未分流的位置；重新看第一兵投影，正常速度驗證後再放行隊尾。若只是自由兵墜落，回到最近安全平台重走，先保住普通隊伍。';
function operations(phase,rows){phase.operations=rows.map(([title,action,expected,time,route=[]],i)=>({id:phase.id+'.step.'+String(i+1).padStart(2,'0'),number:i+1,title,action,expected,videoUrl:video+'&t='+time.split(':').reduce((a,v)=>a*60+Number(v),0)+'s',videoTime:time,route,timeControl:'配置與改向時暫停；自由兵先停安全處、退出控制，才可暫停或搬機關。分兵、引出蜘蛛及跳躍用正常速度。',fallback,checkIds:[],sourceIds:['video']}));phase.action='本段按下列操作逐步完成；每一步都有定位、動作、觀察與對應影片時點。';phase.expected=rows.at(-1)[2];phase.timeControl='先暫停配置，正常速度驗證第一兵；切橋或搬塊前核對隊尾。';phase.fallback=fallback;}
function enrichL44(l,checks){
 l.landmarks='先看出口與空間：多層配置有0／1／2樓電梯與三次自由兵中央區；新版單層沿桌、木桶橋與中央圓塔推進，出口0/6。勿只以牆色判斷。';
 l.exitNote='多層配置最後出口要求1；新版單層要求6。供能機犧牲與複製器會改變人數，不能用開箱兵數推算。完成後回書房確認L44收藏，未登錄才執行官方Restart補救。';
 l.sourceIds.push('wired44','ps5video','psthc','new44');
 for(const p of l.phases)p.variantId='reload';
 operations(l.phases[0],[
  ['首輪一兵供能，餘隊踩跑步機','地下起點，兵箱在首桌上方木架。紅稜柱先接木箱下坡，另一塊導首兵進供能輪；首兵進輪後暫停，轉紅塊把餘隊帶上跑步機，沿箭頭走，開右側橋。','橋已展開，一兵留在首輪供電，餘隊未掉到地面。','5:06:49'],
  ['過橋供第二輪，再回踩切管','紅塊接到右橋對岸輪，放一兵進第二輪。餘隊返回跑步機，反向踩使橋收回、真空管啟動；再改向進管。','隊伍由遠端角落出管，橋／管切換成功。','5:08:26',['S 起點供能輪','跑步機 → 右橋','① 一兵進第二輪','餘隊回踩：收橋開管','② 進管到遠角']],
  ['避壓機、上梯落鼓','遠角管出口先放紅塊擋住直走壓機的方向，轉左沿木板上梯。把梯後鼓對準壓機旁機關桌，隊伍落桌後先困住。','所有人落在桌面安全區，未進運轉壓機。','5:10:54'],
  ['炮彈經鼓切白箭頭','此桌旋轉閘需要8兵，現有兵不足，先別硬撞。炮瞄鼓，再調鼓的炮彈落點到對面白箭頭供能樞紐稍上方。引一兵踩炮，觀察蒸汽改吹另一側；接氣球到下一桌。','炮彈命中白箭頭，氣球跨桌路可用。','5:12:12',['S 壓機旁炮','炮彈 → 可調鼓','虛線：鼓改瞄白箭頭上方','蒸汽換向','士兵 → 氣球 → 下一桌']],
  ['增員到八，再回閘','下一桌一兵進輪供電；其餘用紅塊轉入複製器，四兵增員為八。讓八兵回前桌經旋轉閘；再把炮與鼓改回相反側白箭頭切供能。壓機前留紅塊防誤入。','八兵過閘，真空管與電梯亮起；別用初始兵數勾全員。','5:13:19'],
  ['餘隊入管，上二樓','確認隊伍在安全區且能進下一真空管，放行入管後，主視角到電梯選2樓；沿亮管找到該層唯一機關房。','隊伍與視角均到2樓；不是在1樓尋找第一城堡。','5:15:41']
 ]);
 operations(l.phases[1],[
  ['二樓供輪、集齊七兵過閘','二樓房先分一兵進輪，餘隊跨左側能量橋。以紅塊在桌面兩端折返壓縮隊距，使七兵集中通過旋轉閘，再走城堡。城堡後設安全迴圈。','普通兵在城堡後等待，可接管第一個自由兵。','5:17:23'],
  ['漆罐梯與中央區管','自由兵跳木箱、漆罐、爬梯上架，進正前方真空管，抵中央管線區。沿木箱取氣球向前飛，左轉落下再上下一把梯。','到有氣球袋、蒸汽與高低綠管的中央區。','5:21:03'],
  ['雞15：炮旁左木板坡','取下一氣球跳向中央高台。先別改風向：雞在前方偏左，從小木板斜坡爬上堆箱頂，踢中雞15。回原平台的炮邊。','第一隻雞已踢；普通隊伍仍在二樓城堡迴圈。','5:22:30',['S 二樓中央氣球落點','先不反轉風向','左側小木板坡 ↑ 木箱','C 雞15','回炮旁']],
  ['切供能、鼓與氣球入管','炮瞄帶白箭頭的供能樞紐，讓自由兵踩炮切換。回鼓彈上較高平台，取氣球沿蒸汽飛到出口管，進管完成中央第一供能位置。','第一中央供能完成；返回房間前普通隊伍安全。','5:23:00'],
  ['二樓普通兵進下一管','主視角回剛才二樓城堡房，解除迴圈，把普通兵導向房末真空管。最後一兵進管後搭電梯到1樓，循亮管進唯一房間。','隊伍由一樓管口出來，經下一城堡。','5:24:55']
 ]);
 operations(l.phases[2],[
  ['一樓先取得第二自由兵','普通兵穿城堡後先困住，避免返回出發管。自由兵走木尺、漆罐、木架到跑步機，沿箭頭踩，開對岸橋。','橋開且普通隊伍留在桌上；跑步方向錯會切錯管路。','5:27:09'],
  ['普通隊伍跨橋進管','以紅塊擋住原管入口，改送普通兵跨剛開的橋，再進真空管到右桌。右桌一兵進輪，餘隊繞行等待；用跑步機切至下一個管目的地。','自由兵可反覆回踩跑步機；目標是送普通兵往底層，別在新橋上提前切電。','5:28:18'],
  ['自由兵進中央氣球區','自由兵走同房真空管，抵一樓中央區。確認普通隊伍下一管可用；若不亮，回房以正確箭頭方向踩跑步機，讓隊伍轉進管後再處理中央支路。','普通隊伍安全轉管，不會在自由兵離開時掉落。','5:29:44'],
  ['雞16：第一次滑翔後右後方','中央區取氣球，等旋轉風扇葉片過去才跳進蒸汽。落到右側高架後先回頭／向右後方走到架另一端，踢雞16。不要直接取下一氣球飛走。','第二雞已踢，回同一高架氣球袋。','5:31:17',['S 一樓中央氣球袋','等風扇葉片過去','第一次滑翔 → 右側高架','C 回頭走右後端雞16','回袋繼續飛']],
  ['避扇連飛完成第二供能','取氣球，沿餘下蒸汽和高架飛向末端真空管；每次等扇葉讓路再跳，進管完成中央第二供能。返回機關房，轉紅塊讓普通兵沿正確方向過跑步機，再入管往0樓。','兩次中央供能已完成，0樓右房打開。','5:31:42']
 ]);
 operations(l.phases[3],[
  ['底層三梯與城堡','電梯回0樓進右房；出口在本配置標1。紅塊接氣球跨到箱梯區，逐級沿三把梯上高架，其中一段以紅稜柱立成斜坡。高處再接氣球去城堡，城堡後先困住餘隊。','第三自由兵產生，普通隊伍在桌面迴圈。','5:34:22'],
  ['先修正困兵紅塊','城堡後不要把紅塊只放在桌邊。移到桌面中央，調成能讓全部普通兵一直繞圈的方向，正常速度看完整一圈。取手套之後才發現死人再長倒帶，來源曾遇電球消失卡關。','所有普通兵在自由兵離開後仍安全；此步在拿手套之前完成。','5:36:25',['S 底層城堡後','⚠ 桌邊紅塊可能漏兵','暫停移到桌面中央','看完整安全迴圈','再離開拿手套']],
  ['雞17：城堡背後','接管第三自由兵，從城堡左側繞到背後下方平台，先踢第三雞。再回城堡正面鼓。若已取得18雞且此處不出現，先核對PS5雞盃，別據此重置存檔。','雞15／16／17各自記錄；本處不出現與已滿18的版本回報分開看。','5:37:02',['S 第三自由兵城堡','左側 ↓ 城堡背後','C 雞17','回正面鼓']],
  ['中央壓機區取得手套','自由兵由城堡前鼓上箱，沿木板、管線與梯越過中央壓機區；只在壓頭抬起時走通路，進最後真空管到手套機。完成第三中央供能後取能力手套。','可選取藍色電球，核對 Fine, I\'ll Do It Myself。','5:37:33']
 ]);
 operations(l.phases[4],[
  ['電球開柵，再開普通兵橋','拿手套處藍電球放右側機器，開門柵。進門拿下一顆電球，放到普通兵側供能機，開隊伍橋；再檢查桌面中央困兵紅塊。','隊伍仍活著且橋已展開；別因取手套而省略活兵檢查。','5:40:05'],
  ['先記蜘蛛死亡，再倒帶','若尚缺第五死亡方式，先讓一普通兵接近氣球機，等機械蜘蛛下降殺死該兵。記錄目擊後倒帶至蜘蛛未觸兵前；確認士兵復活。','死亡方式與全員通關分開記；實際死亡盃另核對。','5:40:54'],
  ['蜘蛛下降才電擊','重新放行普通兵，手持電球等待蜘蛛下降；暫停選中張開呈紅色的目標再攻擊。若在天花板上電擊無效，退回正常速度觸發下降再打。紅塊轉隊伍進氣球袋跨到下一桌。','蜘蛛清除，全隊無死亡抵達下一桌。','5:41:27',['S 普通兵氣球機前','⚠ 蜘蛛下降','暫停選紅色目標 → 電擊','恢復時間','氣球跨桌']]
 ]);
 operations(l.phases[5],[
  ['一兵入升降供能機','下一桌用紅塊分一兵進升降供能機，產生下一顆電球並開橋。餘兵轉向新橋；橋上另有蜘蛛，先備好上方電球。','只有指定供能兵進機器，餘兵未走入蜘蛛。','5:42:07'],
  ['第二蜘蛛與增員','橋上蜘蛛下降即用電球清除。此時餘兩兵；下一桌先一兵進供能機，另一兵經複製器，複製出口旁紅塊分一兵去下一升降機供電，其餘末兵走左側梯。','不能見只餘兩兵就認為漏兵；本配置經供能與複製，最後只要求1。','5:42:58',['S 橋上第二蜘蛛 → 電擊','兩兵：① 供能機','② 複製器 → 分兵','一兵再供能','末兵 → 左梯']],
  ['末蜘蛛與1/1出口','取最後電球，紅塊導末兵向梯、氣球及鼠洞。等出口蜘蛛下降後電擊；讓最後一兵進洞，確認本配置1/1。回書房另核對L44收藏及Well-Oiled Machine。','通關不等於書房已登錄；未登錄使用上方官方Restart流程。','5:44:05',['S 末兵左梯','氣球 → 鼠洞前','⚠ 最後蜘蛛：下降才電擊','E 多層出口1/1']]
 ]);
 const chickenNotes=[
  '二樓中央區：第一自由兵氣球到炮旁高台；先不改風，走左側小木板坡上堆箱頂。踢後回炮，切白箭頭供能再走鼓／氣球。',
  '一樓中央區：第一次滑翔落到右側高架，先回頭走右後端架子找雞；踢後回氣球袋，等風扇葉片過去再繼續飛。',
  '0樓第三自由兵城堡背後：從左側落到背後平台先踢，再回城堡前鼓。拿手套之前先確認普通兵已在桌中央安全迴圈。'
 ];
 chickenNotes.forEach((locator,i)=>Object.assign(checks.find(c=>c.id==='th.chicken.'+(15+i)),{locator,sourceIds:['video','ta6','psthc'],coverage:'source-located'}));
 l.variants=[{id:'reload',title:'多層配置・0／1／2樓，出口1',exitTarget:1,description:'有電梯、三次城堡自由兵與三段中央區；從二樓向一樓、底層依序取三雞。官方Restart可能載入此配置，以實際地標辨認。'},{id:'normal',title:'新版單層配置・中央圓塔，出口6',exitTarget:6,description:'單層桌路、木桶橋與中央圓塔；可見新單雞位置。原三雞與新單雞的遊戲旗標對應未證明，不把新位置自動勾成雞15／16／17。'}];
 const titles=['起點城堡與登高','首輪供能與高艙','第二輪及跨桌','信件桌與木桶橋','末桌六兵整隊','新版雞與中央塔','手套後清路與出口'];
 titles.forEach((title,i)=>l.phases.push({id:l.id+'.phase.normal.'+(i+1),number:i+1,title,action:'',expected:'',route:[],variantId:'normal',sourceIds:['new44','psthc'],checkIds:[],timeControl:'先暫停配置；控制自由兵前先留普通兵於安全迴圈。',fallback,coverage:'source-routed'}));

}
export function enrichGuide(levels,checks,trophies,sources){
 sources.find(s=>s.id==='video').licenseUrl='https://www.youtube.com/t/creative_commons';
 sources.find(s=>s.id==='video').limitation='Xbox 平面模式；本次逐段字幕與重點畫面查核。影片頁標示 Creative Commons 姓名標示、允許再利用；作者 The Welsh Hunter。本站另寫繁中操作與抽象SVG，未打包原影像。';
 sources.push({id:'psthc',title:'PSTHC・PS5 build 1.001.002 指南',url:'https://www.psthc.fr/unjeu/tin-hearts-ps5/guide-trophees.htm',accessedAt:'2026-12-15',limitation:'TrickshotNoobi，2026-10-29／30；搜尋索引可讀、直接頁受驗證阻擋。記錄新版單雞／舊版三雞差異；不能保證台灣同build。'});
 sources.push({id:'new44',title:'X7X Vendetta・新版單層 L44',url:'https://www.youtube.com/watch?v=92jHqafLcSY',accessedAt:'2026-12-15',limitation:'PC／VR，00:00–34:00新配置；只比對機關拓撲，不能套用操作按鍵。33:28出口畫面0/6。'});
 sources.push({id:'ps44full',title:'Talespin Ballu・PS平面新版L44',url:'https://www.youtube.com/watch?v=hq29gEgQ-Qc',accessedAt:'2026-12-15',limitation:'實際PlayStation操作畫面，含探索與失敗；用起點城堡、綠抽屜輪機及高台梯對照，不將試錯次序當最短解。'});
 sources.push({id:'chicken44alt',title:'L44 第二自由兵回頭・綠架雞支路',url:'https://www.youtube.com/watch?v=c275lbQMM1E',accessedAt:'2026-12-15',limitation:'PS平面模式29秒示範；0:23綠開架頂的雞可見。與舊三雞內部旗標對應未證明，不另加總為第19雞。'});
 const silver=new Set(['plan-in-motion','running-out-of-steam','parting-gift','instruments-of-death','lofty-ambitions','strategist','provider']);
 const gold=new Set(['no-harm-no-fowl','full-house','well-oiled-machine','complete-collection','industrialist','enlightened']);
 for(const t of trophies){t.tier=t.id.endsWith('greatest-toymaker')?'白金':gold.has(t.id.slice(10))?'金':silver.has(t.id.slice(10))?'銀':'銅';t.sourceIds.push('psthc');}
 const locations={1:'床旁鼓跳到高處木架；雞在架上的球拍旁。先在床上城堡困住普通隊伍，再讓自由兵走鼓支路，踢後回到床與城堡。',2:'戲偶舞台的鼓→氣球，飛往棋盤旁椅子；雞在椅上。踢完藉同一段氣球回到桌面主線。',3:'綠沙發背後；氣球上沙發，落到靠牆背面，踢後返回沙發坐墊再走主線。',4:'落地鐘頂；鋼琴氣球配合豎琴旁風車，把自由兵吹到鐘頂。踢完返回鋼琴／風車桌，垃圾桶支路另做。',5:'起始士兵箱背後；先讓普通兵在城堡等待，再以自由兵繞過箱背踢雞，返回飛船操舵路。',7:'供能機右側的牆上木架；沿漆罐、尺與梯爬高，到架上後先踢，再跳回供能桌。',8:'中央平台的書堆上；自由兵乘船到橋右桌後，先沿書堆取雞，再飛往出口雙炮台。',9:'兩座供能機之間、末段閥門旁的架上；停壓機後先踢，再回氣球／鼓主線。',11:'第一房間、自由兵城堡右側的書架上；先困住普通隊伍，沿自由兵登架支路取雞，回到船與尺橋。',12:'出口門旁桌面木箱頂；以氣球到桌，雞在門左側，踢後返回桌面普通隊伍。'};
 for(const [n,locator] of Object.entries(locations)){const c=checks.find(c=>c.id==='th.chicken.'+n.padStart(2,'0'));c.locator=locator;c.coverage='source-located';c.sourceIds.push('psthc');}
 const strategies=[
  ['解法一：先右後左','① 先讓士兵走到上方寶箱，拿到能搬木塊的能力。把留在路上的士兵收回起始兵箱。\n② 拿起左插點的黃色T形塊，左右轉到能插進右插點，再放兵。\n③ 等士兵越過空的左插點，立刻把塊拿起，轉到能插回左插點的角度並放下。','士兵碰左點的木塊轉向鼠洞，走進去才算完成。'],
  ['解法二：上下翻，再左右轉，放回左點','① 重播到雙插點，先解鎖搬木塊。收兵後保留黃塊在左點，再放兵。\n② 等士兵碰到左點黃塊、轉向上方寶箱，趁他還沒折返回左點，拿起黃塊。\n③ 上下翻兩格，再左右轉兩格，對準原本的左插點放回。面向桌面看，斜面應朝右。','看折返的士兵碰到黃塊後轉向鼠洞。如果往回走或走偏，收兵再核對斜面。'],
  ['解法三：先擺右點，再放兵','① 重播、解鎖搬木塊後，把路上的士兵收回起始兵箱。\n② 士兵還在箱內時，拿起左點原始姿勢的黃塊，上下翻兩格，再左右轉到能插入右點。Xbox 成就攻略的參考是向左轉一格。\n③ 插好右點再放兵。','士兵會走過右點，直接到鼠洞。若撞木塊掉頭，先收兵再核對右點擺法。']
 ];
 const l2=levels[1];l2.landmarks='同一黃色方向塊、左右兩個固定插點、上方箱子與出口；Extended Tutorial 首個路徑題。';
 const strategyRoutes=[
  ['轉到能插入右點 → 放兵','越過左點 → 轉回左點','進鼠洞'],
  ['左點放兵 → 轉向上方寶箱','上下翻兩格 → 左右轉兩格','原左插點，斜面朝右 → 進鼠洞'],
  ['先把士兵收回箱','上下翻兩格 → 左右轉到右點能放','先放右點 → 開箱讓士兵直走']
 ];
 const timeControl='這題先用正常速度。解法二、三的轉動格數依 Xbox 來源；PS5 請用畫面上的翻轉／旋轉提示，核對插點與走向。';
 const recovery='擺錯或錯過時機就用起始兵箱收兵，再照該解法的起始擺法放兵。要做下一解，先確認本次已進鼠洞，再回書房重播。';
 operations(l2.phases[0],strategies.map(([title,action,expected],i)=>[title,action,expected,'1:30',strategyRoutes[i]]));
 l2.phases[0].operations.forEach(step=>Object.assign(step,{timeControl,fallback:recovery,sourceIds:['video','ta3','strategist-guide']}));
 l2.phases[0].action='以下三種解法分三次重播完成；不要把同一次中途倒帶的三次擺法當成三次已通關。先做解法一，第一次抵達書房就用製造機重播另外兩解。';
 l2.phases[1].action='到書房角落的紅色製造機（Marvelous Fabricator），選擇設定檔，再選「重播序章」（Replay Prologue）→「完整教學」（Extended Tutorial）。回到雙插點場景後做解法二。進鼠洞完成後，回書房用同一路徑重播解法三。晚期重播前先保護主機遊戲存檔。';
 strategies.forEach(([title,action,expected],i)=>Object.assign(checks.find(c=>c.id==='th.strategy.0'+(i+1)),{locator:title,action,verify:expected,recovery,coverage:'source-located',sourceIds:['video','ta3','strategist-guide']}));
 const l=levels[50];l.landmarks='前廳娃娃屋→二樓走廊左臥室→走廊盡頭鋼琴音樂室→粉紅臥室；自由兵另去一樓餐廳啟動跑步機。';
 l.videoTime='5:58:03';l.videoPrecision='本關起點；各操作另有事件時間戳';l.exitTarget=18;l.exitNote='娃娃屋累計18/18；來源進L51時已12/18，本關最後一批6名。不要要求起始箱一次出18兵；分流供能及複製後依最終累計驗收。';
 l.sourceIds=['video','ta7','psthc'];l.gaps=['路線已補至娃娃屋18/18；台灣PS5安裝build與實際跳盃仍未實機驗收。'];
 operations(l.phases[0],[
  ['前廳取電球，上樓左臥室','在娃娃屋房間角落拿藍色電球，沿樓梯上二樓，進走廊左側臥室。把電球放到壁爐右側發電機，啟動本房真空管。','管路亮起；本房有床、梳妝台士兵箱、床腳木箱與壁爐。','5:58:12',['S 娃娃屋房角落電球','↑ 樓梯到二樓左臥室','壁爐右發電機 → 管路開']],
  ['先搭好鼓路與擋落木塊','梳妝台在門右側。把箱前第一鼓瞄向木箱上的第二鼓；第二鼓瞄向床邊機械桌。桌上紅稜柱先擋住通往桌緣的直線，讓隊伍轉向供能管與氣球。','投影落在第二鼓與床邊桌；尚無士兵落地。','5:58:29'],
  ['只讓首兵進供能管','開梳妝台士兵箱。首兵到床邊桌時暫停，用紅稜柱只放他進機器管；首兵進管後再改紅塊，把其餘兵引往氣球袋。','一兵供能，餘兵走氣球；不能全隊進供能管。','6:00:13',['S 床邊機械桌','① 一兵入供能管','暫停改紅稜柱','② 餘兵 → 氣球']],
  ['風送到床腳箱上管','把床對面的風車瞄向床腳木箱上的真空管。氣球兵飛過床，到管口落下；查看壁爐出口落點，鼓應把出管兵彈到壁爐台。','第一兵由壁爐出管，沿鼓上壁爐台；不是吹向地板。','6:01:00'],
  ['壁爐三蜘蛛先電擊','等首兵在壁爐台引出機械蜘蛛後暫停。拿起剛才壁爐右發電機的電球，攻擊張開、可選成紅色的蜘蛛。一次有效電擊可帶走旁邊蜘蛛；確認三隻均不再阻路。','士兵通過壁爐台且沒有死亡；攻擊無效時退出快轉，以正常速度引出再試。','6:02:44',['S 壁爐出管','鼓 ↑ 壁爐台','⚠ 三機械蜘蛛','暫停：電球攻擊張開目標','安全後才放行']],
  ['送進下一管，到音樂室困住','用壁爐台紅稜柱引兵去下一個真空管，別把隊伍困回床邊桌。到走廊盡頭音樂室：兵由鋼琴上的管出來，經城堡產生自由兵後，以轉向塊將普通兵困在鋼琴安全區。','普通兵在鋼琴等待；可接管自由兵。','6:04:39',['壁爐台 → 下一真空管','跨房：音樂室鋼琴出口','城堡 → 自由兵','普通兵安全迴圈']],
  ['最後一雞：反向穿管','自由兵不要先跳下鋼琴。轉身反向穿剛才普通兵使用的管，回二樓左臥室桌角，雞在管口旁桌面。踢中後由同一管回鋼琴。','看到雞倒下／踢中反應，核對雞18；普通兵仍在音樂室等待。','6:05:24',['S 鋼琴自由兵','反穿同一真空管','C 臥室桌角雞18','原管回鋼琴']]
 ]);
 operations(l.phases[1],[
  ['安全落地再走樓梯','自由兵從鋼琴氣球袋取氣球，先降到琴凳／房間地板；不要直接從鋼琴邊緣墜下。向音樂室門口走，左轉到樓梯，實際沿階梯往下一樓走至約半途。','核對 I\'ll take the stairs 實際跳盃；不是從欄杆跳下。','6:06:11',['S 鋼琴氣球','↓ 琴凳／地板','出音樂室門 → 左轉','沿樓梯向一樓','核對樓梯盃']],
  ['回鋼琴啟動上方蒸汽','完成樓梯支路後可倒帶回鋼琴安全位置，先確認跳盃已登錄。把鋼琴管旁炮瞄向頭頂白箭頭電力樞紐；自由兵跳上漆罐，踩炮按鈕。','蒸汽通道啟動，可用氣球繼續跨桌。','6:07:30'],
  ['氣球到壁爐木箱與圓桌','從鋼琴氣球袋飛到中央桌，取下一袋氣球向前到壁爐木箱區；爬到最高箱，落上鼓彈到圓桌。','自由兵站上有蜘蛛與炮的圓桌。','6:08:00'],
  ['保住自由兵，再炮降飛船','先在圓桌邊緣停住自由兵。退出附身，把先前臥室電球搬來；重新附身引蜘蛛下降時暫停並電擊。清除後，把圓桌炮瞄向高處飛船，踩按鈕。','蜘蛛已清除、飛船下降；退出附身會使自由兵自行走，拿球前先選安全邊緣。','6:08:39',['S 壁爐最高箱','鼓 ↓ 圓桌','⚠ 蜘蛛：先備電球','炮 → 高處飛船下降']]
 ]);
 operations(l.phases[2],[
  ['先完整配置三鼓與分流','第一鼓沿木箱軌道移到能接第二鼓的位置；第二鼓接第三鼓。第三鼓稍微拉出，避免投影撞飛船。末鼓先對準左邊發電機桌，右邊是旋轉閘／真空管桌。','投影依序落三鼓，末段先去左桌。','6:09:57'],
  ['一兵向左，隊尾改右','解除鋼琴普通兵的困住路線，放第一兵沿鼓鏈到左發電機桌；紅木塊送首兵進供能機。第一兵離開末鼓後立刻暫停，把末鼓改瞄右側旋轉閘桌，其餘兵通過閘門與真空管。','左桌一兵供電，其餘兵往粉紅臥室；橋仍亮著直到隊尾跨過。','6:10:22',['S 音樂室末鼓','① 首兵 → 左供能桌','暫停：末鼓改瞄右桌','② 餘兵 → 旋轉閘 → 管']],
  ['粉紅臥室先困普通兵','到粉紅臥室的管出口桌；使用三角形固定木塊把出管兵引到左下鼓，落到床旁士兵箱桌，繞成安全迴圈。這裡用三角塊，不用後段出口的T塊。','所有普通兵在床旁桌等待，未提前進未啟動的複製器。','6:12:49'],
  ['自由兵改走另一管到餐廳','回音樂室接管自由兵，走飛船／高木箱通路，進入另一條真空管。這條管通往一樓第一間右側餐廳，出口在後方木箱，旁有藍色發電機與跑步機。','到的是餐廳機關，不是普通兵所在粉紅臥室。','6:13:29',['S 音樂室自由兵','飛船／高木箱 → 另一管','跨房：一樓右餐廳','木箱旁藍機器／跑步機']],
  ['餐廳跑步機亮第一綠燈','爬木箱上的梯、跨過架子，走上跑步機，沿箭頭方向行走到啟動。不要把靠近機器當作已觸發。','粉紅臥室管路控制器第一盞綠燈亮起；沒有亮就留在餐廳查跑步方向。','6:13:55',['S 餐廳木箱','梯 ↑ 木架','沿箭頭走跑步機','粉紅臥室：① 綠燈亮']],
  ['原管返音樂室，換普通兵管','從餐廳回原管，返回音樂室。經圓桌、鼓、飛船通路，改進之前普通兵去粉紅臥室的那條管。','自由兵與普通兵同在粉紅臥室；餐廳第一綠燈保留。','6:14:47'],
  ['自由兵進電管亮第二綠燈','粉紅臥室中自由兵跳漆罐、爬梯上木架，再進電力管。這會消耗自由兵，勿倒帶抹除這段供能。','第二盞綠燈亮，兩盞均亮才表示真空管前置完成。','6:15:41',['S 粉紅臥室自由兵','漆罐 → 梯 ↑ 木架','自由兵入電力管','① 餐廳＋② 此管＝雙綠燈']],
  ['搬電球、放隊伍去複製器','把音樂室電球帶到粉紅臥室發電機。月形塊先放機器旁插點，送普通兵由床旁箱桌落鼓，彈上木箱、爬梯去複製器。尾兵上梯後暫停，把月形塊搬到壁爐左插點。','隊伍經複製器增員；回收木塊時尾兵已離開舊轉向點。','6:16:15',['S 床旁箱桌','月形塊 → 鼓 ↑ 箱梯','複製器供電 → 增員','尾兵上梯才搬月塊','壁爐左插點']],
  ['壁爐落鼓接出口管','月形塊引複製後隊伍沿壁爐走，再落到鼓；在落點木箱上放T塊，送兵進真空管往一樓前廳。保持粉紅臥室發電機有球。','普通兵逐一出現在前廳，最後一兵尚未離管前不能拔電球。','6:16:50',['複製器 → 壁爐','鼓 ↓ 落點木箱','T塊 → 真空管','跨房：一樓前廳']]
 ]);
 operations(l.phases[3],[
  ['前廳留安全等待路','下樓右側前廳，先用轉向塊把管口士兵導去角落繞行，避免走上尚未供電的最後橋。核對管口還有沒有隊尾。','最後一批在橋前等待；粉紅臥室已無兵困在管路。','6:17:29'],
  ['隊尾出管後搬球開末橋','只有當最後一兵完全離開粉紅臥室真空管後，才拿走該房電球；帶回前廳角落機器，啟動娃娃屋前的橋。再轉木塊放行等待隊伍。','6名最後一批跨橋，娃娃屋由12逐漸增加到18。','6:17:55',['S 前廳等待隊伍','① 隊尾完全出管','② 拔粉紅臥室電球','③ 前廳角落供電開橋','E 娃娃屋18/18']],
  ['18/18後再進尾聲','確認娃娃屋累計18/18、雞18與樓梯支路已完成。查看 Complete Collection 與 Better Late Than Never 實際跳盃；Parting Gift、Enlightened 要繼續尾聲與片尾才核對。','三項事實分開勾記；沒有自動代填全員或PSN。','6:19:25']
 ]);
 enrichL44(levels[43],checks);
 enrichNewLayout(levels[43],operations);
 enrichEarly(levels,trophies,operations);
 enrichAttic(levels,operations);
 enrichHome(levels,checks,operations);
 enrichBasement(levels,checks,operations);
 enrichLateBasement(levels,checks,operations);
 enrichEnding(levels,operations);
 enrichExitEvidence(levels,sources);
 checks.push({id:'th.event.l44-new-chicken',kind:'event',chickenAlternative:true,title:'新版L44・氣球桌單雞',levelId:levels[43].id,phaseId:levels[43].id+'.phase.normal.6',locator:'新版末段氣球袋所在桌；在把第二自由兵送進中央發電機以前，先走到氣球袋旁踢雞。',action:'普通隊伍先留在安全桌路。親眼踢中新版單雞才勾；這是額外實體位置，未證明對應舊三雞中的哪一個，不代勾雞15／16／17。',verify:'此位置連同舊版三處共有19個來源位置，獎盃只要求18。已滿18時，舊底層第三雞可能不再出現。',recovery:'若本處已拿但舊第三處缺席，先看PS5雞盃；不為湊網站18個舊ID而刪存檔。',coverage:'source-located',sourceIds:['psthc','new44']});
 levels[43].phases.find(p=>p.id.endsWith('.normal.6')).checkIds.push('th.event.l44-new-chicken');
 const alternative=checks.at(-1),altPhase=levels[43].phases.find(p=>p.id===alternative.phaseId);
 alternative.operationId=altPhase.operations[0].id;altPhase.operations[0].checkIds.push(alternative.id);
 const placements={
  'th.chicken.01':[20,2,2],'th.chicken.02':[23,2,3],'th.chicken.03':[24,1,3],'th.chicken.04':[25,2,1],
  'th.chicken.05':[26,2,1],'th.chicken.06':[29,1,2],'th.chicken.07':[33,2,1],'th.chicken.08':[34,1,3],
  'th.chicken.09':[36,3,1],'th.chicken.10':[37,1,1],'th.chicken.11':[40,2,1],'th.chicken.12':[41,3,2],
  'th.chicken.13':[42,1,1],'th.chicken.14':[43,2,2],'th.chicken.15':[44,2,3],'th.chicken.16':[44,3,4],
  'th.chicken.17':[44,4,3],'th.chicken.18':[51,1,7],
  'th.death.fall':[10,1,1],'th.death.jack-box':[14,1,1],'th.death.crusher':[36,1,1],'th.death.spider-legs':[41,2,1],'th.death.mechanical-spider':[44,5,2],
  'th.strategy.01':[2,1,1],'th.strategy.02':[2,1,2],'th.strategy.03':[2,1,3]
 };
 for(const [id,[n,phase,step]] of Object.entries(placements)){
  const c=checks.find(c=>c.id===id),parent=levels[n-1].phases[phase-1],op=parent.operations[step-1];
  for(const l of levels)for(const p of l.phases)p.checkIds=p.checkIds.filter(x=>x!==id);
  c.phaseId=parent.id;c.operationId=op.id;parent.checkIds.push(id);op.checkIds.push(id);
 }
 const trophyPlacements={'maestro':[4,1,2],'first-steps':[6,1,1],'tunneller':[10,2,2],'friend-in-me':[20,1,1],'stop-yolking':[20,2,2],'get-in-bin':[25,1,2],'ahoy':[26,1,2],'laying-foundations':[30,1,3],'its-alive':[43,1,7],'stairs':[51,2,1],'dollhouse':[51,4,3],'complete-collection':[51,4,3],'no-harm-no-fowl':[51,1,7]};
 for(const [slug,[n,phase,step]] of Object.entries(trophyPlacements)){const t=trophies.find(t=>t.id==='th.trophy.'+slug);t.operationId=levels[n-1].phases[phase-1].operations[step-1].id;}
 // 同一死亡種類在兩個互斥配置都可提醒；查漏深連結仍保留原多層入口。
 levels[43].phases.find(p=>p.id.endsWith('.normal.7')).operations[1].checkIds.push('th.death.mechanical-spider');
 for(const c of checks.filter(c=>c.kind==='death')){c.coverage='source-located';if(!c.sourceIds.includes('video'))c.sourceIds.push('video');}
 reviewContent(levels,operations);
 applyBeginnerGuide(levels);

}
