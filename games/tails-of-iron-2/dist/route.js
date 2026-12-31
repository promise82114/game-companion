import {chapters,evidence,pois} from './world.js';

export const steps = [];
function step(chapterId,id,nameZh,nameOriginal,poi,actions,verification,sources,options={}) {
 const chapter=chapters.find(item=>item.id===chapterId);
 steps.push({id,chapterId,nameZh,nameOriginal,scope:chapter.scope,actions,verification,sortOrder:steps.length,
 regionId:options.region?'region-'+options.region:poi?pois.find(item=>item.id==='poi-'+poi).regionId:chapter.regionId,
 poiIds:poi?['poi-'+poi]:[],priority:'required',group:'steps',prereqIds:[],relatedIds:[],
 ...evidence(sources),...options});
}
step('r00','mq-intro','序章與冬境基地','Introduction','throne','跟隨國王到郊區練鉤索和戰鬥，擊敗背刺者母獸後回城。黑翼襲擊時搜查王座附近的遺骸取得逃生鑰匙；初遇卡札克是劇情敗戰。醒來後跟叔叔走，打完追兵再回王座接招募。','已取得冬境王冠，日誌開放招募任務。','S03 S09 S28',{video:['S09',0],warning:'含完整劇透。Fairy Tail 難度可完成白金。'});
step('r01','mq-chef','招募廚師','Recruit Chef','mushroom','到黃金森林協助獾兄弟並找到廚師芙蕾。交談後折回蘑菇農場，取得獾身上的鑰匙並打開農舍深處的門。完成農舍地下路線，帶回鍋具開廚房。','基地可與廚師互動，能建造或使用一級廚房。','S03 S05 S23',{group:'quests',video:['S09',1385]});
step('r02','mq-smith','招募鐵匠','Recruit Smith','forge','在鍛造所擊敗羅恩後進屋與他交談。跟他走下方地道到實驗室領雙手武器，回前一區打碎右側障礙，再用鉤索上行。進遺跡擊敗蛙族首領後搜鑰匙救出麗塔與魯比。回程遇到短舌時可順手開狩獵。','完成救援，基地可使用鐵匠鋪。','S03 S05 S24',{group:'quests',video:['S09',4410]});
step('r03','mq-builder','救出建設者比利',"A Builder’s Yard",'farm','兩項招募結束後回王座接任務，前往莫斯巴格農場。沿日誌打倒背刺者母獸，搜取尖牙後查看戰場上裝死的河狸。帶比利回基地，再備原木與石頭開工坊。','比利回基地且可開啟工坊選單。','S03 S05 S26',{group:'quests',video:['S09',6638],prereqIds:['mq-chef','mq-smith']});
step('r04','mq-forge','推進鍛造與烹調','Forge and Stove','town','回基地看工坊日誌與廚房，完成當前的鐵匠及廚房建造要求，再追蹤後續任務。','鍛造與烹調任務已結算。','S05 S15',{group:'quests'});
step('r04','mq-rangers','營救遊俠','Rescue the Rangers',null,'按營救任務的森林標記推進，每次救援後看日誌刷新目標。','遊俠救援任務已結算。','S15',{group:'quests',region:'golden'});
step('r04','mq-bats','擊退回襲黑翼','Return of the Bats','throne','結束遊俠線後查看基地任務。補充治療與換裝後接黑翼回襲事件。','日誌已結算黑翼回襲。','S15',{group:'quests'});
step('r04','mq-hammer','工坊與鐵匠鋪升到二級','Hammer and Tongs','town','在王座開任務。先升二級建築工坊，再以鐵匠夾與所需素材升二級鐵匠鋪。缺隱爪燈時回峽谷找短舌領狩獵。','鐵匠鋪可製作和升級二級武防。','S05 S29',{group:'quests',relatedIds:['b-builder-2','hunt-rift-stealth','b-smith-2']});
step('r04','mq-farmer','帶農夫回基地','A Farmer for the Keep','town','按日誌救出馬可。回基地找廚房旁的馬可，查看第二、三道料理的材料。','馬可已在基地開放交易。','S05 S15',{group:'quests',video:['S09',11280]});
step('r04','mq-tools','祝福鐵匠工具','These Blessed Tools','merlin','跟鐵匠到峽谷祭壇，再到右方梅林小屋清敵取塔鑰匙。沿原路用鑰匙找鼴鼠；往左進洞停機拿保險絲，交回後走新通道取刺蝟茶草。把茶草給梅林並清掉復生的敵人。','任務已結算，查看三級鐵匠鋪的工具需求及梅林新商品。','S05 S30',{group:'quests'});
step('r04','mq-tuck','塔克商店','Tuck’s Emporium','town','照日誌完成塔克的工作，取金喙並開商店。升級商店後查找死亡符石；若仍未販售，依日誌推進。','基地商店可使用。','S03 S05 S15',{group:'quests'});
step('r04','mq-gear','升級工坊與鍛造','Top Notch Gear','town','帶齊農夫、工具和塔克相關的任務進度，升三級建築工坊及鐵匠鋪，再看後續日誌。','頂級裝備任務已結算，鐵匠鋪可選三級品項。','S05 S15',{group:'quests',prereqIds:['mq-farmer','mq-tools','mq-tuck']});
step('r05','mq-whisker','進入白鬚','A Whisker Away','warren','跟任務標記進白鬚，查看通往地穴的目標並抵達聚落。','已找出地穴與灰耳。','S15 S09',{group:'quests',video:['S09',17040]});
step('r05','mq-beasts','處理雪境猛獸','The Beasts of White Whiskers','warren','按日誌處理雪境主線，再找灰耳查看冰上狩獵。完成冰上洞口有助於後續彩繪支線。前往地穴途中可查找毒素強化祭壇。','雪境主線已進入尋找盟友階段。','S03 S15 S17 S27',{group:'quests'});
step('r05','mq-finding','尋找盟友','Finding Fellowship',null,'完成雪境的主線要求，接續尋找盟友，跟隨日誌轉往緋紅城堡。','已開放緋紅城堡的主線事件。','S15',{group:'quests'});
step('r06','arena-win','連勝競技場三輪','Crimson Keep Tournament','arena','依序挑戰達格、丹尼斯、瑞基國王。打完一輪先補位，再專心看下一位對手的重擊預警。','瑞基給予信任，核對競技場杯。','S03 S15');
step('r07','mq-fellowship','搭乘伯托的飛行器','Fellowship of the Wing',null,'在同行任務中與伯托會合並乘上飛行器，抵達鍋爐山方向。','已搭乘飛行龜，可前往終戰點。','S03 S15 S09',{group:'quests',video:['S09',20100]});
step('r07','base-clear','擊敗卡札克並通關','Count Kazak','summit','在山頂迎戰卡札克。耗盡第一條血量後他會變身，先保留治療和迴避空間，再打完第二階段。','看完終章並回到可自由行動的通關存檔。','S03 S15');
step('r08','platinum-audit','對照白金前的 26 杯','Platinum review','town','先補三個通關狩獵、古墓及未達 25 擊殺的類別。回基地確認四座三級建物、三級武器與胸甲，以及三次料理。最後逐項對照 PS5 清單。','PS5 本體其他 26 杯都已取得，再確認白金。','S03 S19',{prereqIds:['base-clear'],relatedIds:['t-platinum','t-harat','t-meals','t-weapon','t-cuirass']});
step('d00','dlc-ship-shape','造船準備','Ship Shape','throne','通關後回王座廳接新任務，前往硬殼溪找傑米與山姆，再到水族館查看釣魚與罕見目擊。','水族館可接罕見目擊。','S01 S05 S10',{group:'quests',prereqIds:['base-clear'],relatedIds:['dlc-marlin','dlc-salmon','dlc-sturgeon','dlc-puffer']});

const sightings=[
 ['marlin','d01','馬林魚','Marlin','marlin','剪鉗怪（Snip Snap）','依目擊標記到郊區西側。',69],
 ['salmon','d02','鮭魚','Salmon','merlin','大魷怪（Dhalsquid）','回峽谷梅林小屋一帶。',353],
 ['sturgeon','d03','鱘魚','Sturgeon','camp','沼澤踐踏者（Swampstomp）','到廢棄遊俠營地，留意戰鬥結束後的目擊紀錄。',581],
 ['puffer','d04','河豚','Pufferfish','ice','烈焰駒（Blaze Pony）','前往白鬚冰原。',756],
];
export const rareIds=sightings.map(([key])=>'dlc-'+key);
for(const [key,chapter,nameZh,nameOriginal,poi,boss,direction,time] of sightings){
 step(chapter,'dlc-'+key,'罕見目擊｜'+nameZh,'Rare Sighting: '+nameOriginal,poi,
   '從水族館追蹤'+nameZh+'的目擊。'+direction+'擊敗'+boss+'，完成目擊目標並確認魚已登記。',
   '該目擊在日誌完成。', 'S05 S10 S11',
   {group:'quests',prereqIds:['dlc-ship-shape'],relatedIds:['fish-'+key],video:['S11',time]});
}
step('d01','dlc-satellite','墜落事件','Crash Land','farm','在莫斯巴格農場接墜落事件，依標記前往交戰，擊敗失控衛星。','任務完成並核對衛星杯。','S05 S10 S18',{group:'quests',prereqIds:['dlc-ship-shape'],video:['S10',1885]});
step('d02','dlc-moon','月下起舞','Dancing in the Moonlight','forge','查看峽谷獵人委託，跟進月下起舞，擊敗月織陷阱。敵人未出現時先查本區是否已有其他活動任務。','獵人任務結算並核對血月杯。','S05 S10',{group:'quests',prereqIds:['dlc-ship-shape'],video:['S10',2075]});
step('d03','dlc-hiss','嘶鳴復仇','Revenge of the Hiss','nest','找聖巢村獵人接任務。傳到空心樹向左救出貓頭鷹獵人；再由滑鱗坑往右，依序迎戰阿佩普及嘶鳴勇士。','嘶鳴教派任務結算並核對獎盃。','S05 S10',{group:'quests',prereqIds:['dlc-ship-shape'],poiIds:['poi-nest','poi-hollow','poi-pit'],video:['S10',1720]});
step('d04','dlc-wing','死亡之翼','A Wing of Death',null,'影片可定位這段支線；以目前版本的日誌核對觸發點，再追蹤目標。','遊戲內對應支線已完成。','S11 S21',{group:'quests',priority:'optional',confidence:'partial',video:['S11',1622]});
step('d05','aquarium-turnin','交付水族館罕見目擊','Aquarium hand-in','aquarium','完成四項罕見目擊後回水族館交付，確認獎盃與新任務圖示。可把各魚的歷史取得與交付一併核對。','水族館交付已完成，可查獵殺海怪。','S05 S10 S21',{group:'delivered',prereqIds:rareIds,relatedIds:sightings.map(([key])=>'fish-'+key),video:['S10',1560]});
step('d05','dlc-kraken','獵殺海怪','Hunt The Kraken','ship','在水族館附近接到獵殺海怪後登船。遭遇海怪時優先閃避攻擊預警，再於安全空檔輸出。','船戰完成，核對海怪杯。','S01 S05 S10',{group:'quests',prereqIds:['aquarium-turnin'],video:['S10',1580]});
step('d06','dlc-krask','溺亡者克拉斯克｜遭遇定位','Krask The Drowned',null,'可用影片章標對照遭遇。與海怪船戰的分類與觸發關係仍待實機確認。','已對照遊戲內遭遇。','S11 S18',{group:'quests',priority:'optional',confidence:'partial',video:['S11',984]});
step('d06','dlc-audit','核對擴充六杯','Blood & Brine review','aquarium','回看水族館與五場對應戰鬥的獎盃。普通魚與附近獎勵箱可依喜好另外追蹤。','PS5 擴充清單六杯逐一核對。','S10 S19',{priority:'recommended',relatedIds:['t-dlc-fish','t-dlc-kraken','t-dlc-swamp','t-dlc-hiss','t-dlc-satellite','t-dlc-moon']});

// A window changes reading order while each row keeps its original ID.
export const collectionWindows=[
 ['mq-intro','序章打完背刺者母獸後',['chest-old-hunter']],
 ['mq-chef','招募途中與折返蘑菇農場',['power-fire','chest-emerald','card-farmer']],
 ['mq-chef','黃金森林主線後回湖畔',['sign-nestminster','sign-rangers','side-rod','deliver-rod','card-beggar']],
 ['mq-chef','基地廚房開張後',['meal-1']],
 ['mq-smith','招募鐵匠途中，前往遺跡前',['power-ice']],
 ['mq-smith','沼澤鐵匠鋪開放後',['side-glasses','deliver-glasses','card-council','card-death']],
 ['mq-smith','到梅林小屋上層時',['card-knight','dc-helmet']],
 ['mq-builder','建設者任務途中與回報',['power-poison','side-food','deliver-food']],
 ['mq-builder','經過古代帝王陵與斷橋時',['rune-silver','dc-armor']],
 ['mq-farmer','農夫任務後取得長老夜鴞頭骨時',['rune-earth']],
 ['mq-farmer','馬可開始交易後',['meal-2','meal-3']],
 ['mq-tools','祝福工具任務後回梅林小屋',['card-druid']],
 ['mq-tuck','塔克商店開張與升級後',['rune-death']],
 ['mq-gear','鐵匠鋪升到三級後',['craft-weapon','craft-cuirass']],
 ['mq-whisker','前往地穴途中',['altar-poison']],
 ['mq-beasts','冰上洞口狩獵後',['paint-legs']],
 ['arena-win','到緋紅城堡碼頭時',['card-king','card-smith']],
 ['arena-win','集齊八張後回梅林小屋',['deliver-tarot','rune-life']],
 ...sightings.map(([key])=>['dlc-'+key,'完成罕見目擊後核對',['fish-'+key]]),
];
