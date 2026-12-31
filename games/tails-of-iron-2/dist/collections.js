import {evidence,pois,chapters} from './world.js';
import {steps} from './route.js';

export const categories={
 tarot:'塔羅牌',rune:'古墓符石',side:'支線道具與交付',gear:'武器與護甲',altar:'元素能力與強化',
 fish:'水族館與魚類',chest:'寶箱與秘藏',sign:'旅行路標',request:'區域委託',
};
export const collectibles=[];
function item(id,category,chapterId,nameZh,nameOriginal,poi,actions,sources,options={}){
 const chapter=chapters.find(entry=>entry.id===chapterId);
 collectibles.push({id,category,chapterId,nameZh,nameOriginal,actions,scope:chapter.scope,group:'acquired',
  poiIds:poi?['poi-'+poi]:[],regionId:poi?pois.find(entry=>entry.id==='poi-'+poi).regionId:chapter.regionId,
  priority:'optional',aliases:[],prereqIds:[],relatedIds:[],...evidence(sources),...options});
}
const platinum={priority:'required'};
item('card-farmer','tarot','r01','農夫牌','Farmer','mushroom','協助獾兄弟後，向蘑菇農場的獾商人購買。','S03 S05 S06',platinum);
item('side-rod','side','r01','拾回蒼鷺的釣竿','Ernest’s Fishing Pole','mole','先在湖畔向厄內斯特接任務，買一罐蜂蜜，再到地下用蜂蜜向鼴鼠換釣竿。','S03 S05',platinum);
item('deliver-rod','side','r01','交還蒼鷺的釣竿','Heron By The Lake','lake','帶釣竿回湖畔找厄內斯特，交付後查看商店。','S03 S05',{...platinum,group:'delivered',prereqIds:['side-rod']});
item('card-beggar','tarot','r01','乞者牌','Beggar','lake','交還釣竿後向厄內斯特購買。','S03 S05 S06',{...platinum,prereqIds:['deliver-rod'],aliases:['Mendicant']});
item('side-glasses','side','r02','挖出瑪姬的眼鏡','Maggi’s Spectacles','bridge','鍛造所開放後先找瑪姬接任務，再往右一區，到橋下挖掘眼鏡。','S03 S05',platinum);
item('deliver-glasses','side','r02','交還瑪姬的眼鏡','The Magpie’s Silver Spectacles','forge','回沼澤鐵匠鋪交還眼鏡，查看兩張新增的塔羅。','S03 S05',{...platinum,group:'delivered',prereqIds:['side-glasses']});
item('card-knight','tarot','r02','騎士牌','Knight','merlin','爬梅林小屋右側梯子，往左以鉤索越過缺口，搜查遺骸。','S03 S05 S06',{...platinum,poiIds:['poi-merlin-upper','poi-merlin']});
item('card-council','tarot','r02','謀士牌','Council','forge','交還眼鏡後向瑪姬購買。','S03 S05 S06',{...platinum,prereqIds:['deliver-glasses'],aliases:['Counselor']});
item('card-death','tarot','r02','死神牌','Death','forge','交還眼鏡後另買一張死神牌。','S03 S05 S06',{...platinum,prereqIds:['deliver-glasses']});
item('side-food','side','r03','拾取鼴鼠外賣','Moledonalds','meal-remains','在建設者任務期間搜尋城堡左側地下的鼴鼠遺骸，拾取外賣。','S03 S05 S34',platinum);
item('deliver-food','side','r03','送達遲到的外賣','Missing Mole Meal','bunker','從城堡入口右一區往下，用雙手武器破障礙，再以鉤索行進至地下掩體找麥特與納斯。把外賣交給兩人。','S03 S05 S15',{...platinum,group:'delivered',prereqIds:['side-food']});
item('rune-silver','rune','r03','銀符石','Silver','tomb','到古代帝王陵入口下方尋找。','S03',platinum);
item('card-druid','tarot','r04','德魯伊牌','Druid','merlin','推進鐵匠工具任務後，回小屋向梅林查看是否能買。','S03 S05 S06',{...platinum,prereqIds:['mq-tools']});
item('rune-death','rune','r04','死亡符石','Death','town','完成塔克任務並升商店後，查看基地商店。確切最低商店等級待核。','S03 S05',{...platinum,prereqIds:['mq-tuck']});
item('rune-earth','rune','r04','大地符石','Earth','earth-altar','完成農夫任務並取得長老夜鴞頭骨後，回黃金森林地下把頭骨放在祭壇上。從開啟的通道取大地符石。','S03 S25',{...platinum,prereqIds:['mq-farmer']});
item('card-king','tarot','r06','國王牌','King','docks','在碼頭鐵匠附近向商人購買。','S03 S05 S06',platinum);
item('card-smith','tarot','r06','鐵匠牌','Smith','docks','向碼頭同一商人另購鐵匠牌。','S03 S05 S06',{...platinum,aliases:['Blacksmith']});
export const tarotIds=collectibles.filter(row=>row.category==='tarot').map(row=>row.id);
item('deliver-tarot','side','r06','交付八張塔羅','On the Cards','merlin','取得八張後到梅林小屋交付。交出去的卡片仍可保留已取得紀錄。','S03 S05 S06',{...platinum,group:'delivered',prereqIds:tarotIds});
item('rune-life','rune','r06','生命符石','Life','merlin','完成八張塔羅交付後，核對梅林給的生命符石。','S03 S05',{...platinum,prereqIds:['deliver-tarot']});
item('boss-harat','side','r08','擊敗藍牙哈拉特','Harat Bluefang','tomb','把四顆符石放在陵墓外的凹槽。建議帶火焰武器及抗毒護甲；哈拉特向前吐毒時繞背，斧頭會飛回，閃避或防禦時留意回程。地面出現落雷預警就先離開。','S03 S19 S25',{...platinum,group:'quests',prereqIds:['rune-silver','rune-death','rune-earth','rune-life']});
item('paint-legs','side','r05','彩繪支線','Paint of Legs','warren','完成冰上洞口後，查看雪境支線圖示。具體接取及交付點待核。','S15 S27',{group:'quests',confidence:'partial',prereqIds:['hunt-white-holes']});
item('chest-old-hunter','chest','r00','背刺者巢穴的埋藏箱','Old Hunter treasure',null,'序章擊敗背刺者母獸後進巢穴挖掘。箱內有舊獵人斧與獵人盾。','S28',{regionId:'region-outskirts'});
item('chest-emerald','chest','r01','農舍洞窟的祖母綠','Emerald chest','farm-cellar','穿越農舍深處的洞窟，攀到平台開箱，可取得祖母綠。','S23',{poiIds:['poi-farm-cellar','poi-mushroom']});
item('sign-nestminster','sign','r01','聖巢村傳送路標','Nestminster signpost','nest','確認聖巢村已能作為傳送點。路標未開時依遊戲提示修復。','S07 S31',{priority:'recommended'});
item('sign-rangers','sign','r01','廢棄遊俠營地傳送路標','Abandoned Rangers Camp signpost','camp','確認可傳送至廢棄遊俠營地，從此向左到河岸找厄內斯特。','S07 S31',{priority:'recommended'});
item('power-fire','altar','r01','取得火焰能力','Fire Elementa','farm-cellar','找到芙蕾後回蘑菇農場，用獾身上的鑰匙打開農舍深處的門，在新區域取得火焰能力。','S23',{priority:'recommended',poiIds:['poi-farm-cellar','poi-mushroom']});
item('power-ice','altar','r02','取得冰霜能力','Ice Elementa',null,'在招募鐵匠途中，找到羅恩妻子遺骸後續行，去遺跡前查看路上的冰霜雕像。','S24',{priority:'recommended'});
item('power-poison','altar','r03','取得毒素能力','Poison Elementa',null,'執行建設者任務時，在郊區對付背刺者母獸前依路線查毒素能力。確切雕像位置待核。','S26',{priority:'recommended'});

for(const [id,chapter,nameZh,nameOriginal,poi,actions,time] of [
 ['dc-pauldron','r01','黑暗十字軍肩甲','Pauldrons','pauldron-altar','在黃金森林下井；向高處鉤索跨越後往左採礦開路，再向上抵祭壇。',2385],
 ['dc-helmet','r02','黑暗十字軍頭盔','Helmet','helmet-altar','從小屋旁爬梯，往左找放有頭盔的祭壇。',5185],
 ['dc-armor','r03','黑暗十字軍護甲','Armor','armor-altar','從郊區斷橋下經過，用雙手武器破開障礙，再由右側小洞抵祭壇。',7738],
 ['dc-sword','r05','黑暗十字軍雙手劍','Two-handed Sword','snow-sword','在白鬚雪地找劍祭壇；可看本體影片 5:02:10 附近核對戶外地標。',18130],
])item(id,'gear',chapter,nameZh,nameOriginal,poi,actions,'S16 S09',{
 video:['S09',time],
 ...(id==='dc-helmet'?{poiIds:['poi-helmet-altar','poi-merlin-upper','poi-merlin']}:{})
});

for(const [key,chapter,nameZh,nameOriginal,actions,poi=null] of [
 ['ice','r01','冰霜強化','Ice','取得冰霜後，到黃金森林地下攀梯尋祭壇。'],
 ['fire','r02','火焰強化','Fire','取得火焰後，至峽谷最東邊遺跡前查看祭壇。','rift-fire'],
 ['electric','r03','電擊強化','Electric','跟塔克從農場向左過橋，鑽進黑足洞穴。下降時留意最後一段下滑之前的左側房間。','blackfoot'],
 ['poison','r05','毒素強化','Poison','取得毒素後，在前往地穴的路上查找祭壇。','snow-poison'],
])item('altar-'+key,'altar',chapter,nameZh,nameOriginal,poi,actions,key==='electric'?'S17 S33':'S17');
for(const [key,chapter,poi,nameZh,nameOriginal] of [
 ['marlin','d01','marlin','馬林魚','Marlin'],['salmon','d02','merlin','鮭魚','Salmon'],
 ['sturgeon','d03','camp','鱘魚','Sturgeon'],['puffer','d04','ice','河豚','Pufferfish'],
]){
 item('fish-'+key,'fish',chapter,nameZh,nameOriginal,poi,'依罕見目擊任務擊敗對應遭遇，再核對水族館紀錄。','S05 S10 S11',{
  priority:'recommended',questRef:'dlc-'+key,relatedIds:['dlc-'+key],species:nameOriginal,time:null,deliveryPoiId:'poi-aquarium',
 });
}

for(const [region,chapter,poi,entries] of [
 ['hub','r04','town',[
  ['iron','鐵匠要鐵礦','Iron Ore','採集鐵礦後在基地交給鐵匠。'],
  ['herbs','廚師要香草袋','Bag of Herbs','到聖巢村商人買香草袋，再帶回基地廚房。'],
  ['logs','建設工坊要原木','Wood Logs','路上採伐原木，回基地交付。'],
 ]],
 ['rift','r02','forge',[
  ['clay','峽谷黏土委託','Clay','採黏土後回委託點。'],
  ['platter','峽谷魚拼盤委託','Fish Platter','在黃金森林交還釣竿後，向湖畔蒼鷺購買魚拼盤。'],
 ]],
 ['golden','r01',null,[
  ['clay','森林黏土委託','Clay','採黏土，照日誌確認數量。'],
  ['hops','森林啤酒花委託','Hops','向蘑菇農場獾商人購買。'],
  ['wood','森林木材委託','Logs and Planks','依日誌準備原木和木板。'],
  ['tail','羅倫佐的尾部素材','Giant Death March Fire Tail','後期狩獵取得巨型冥王蟲火尾後交羅倫佐。先查廚房是否也需要。'],
 ]],
 ['outskirts','r03',null,[
  ['bones','郊區黏土與小骨委託','Clay and Small Bones','沿路採黏土，撿拾敵人掉落的小骨。'],
  ['flower','郊區刺鼻花委託','Pungent Flower','從峽谷梅林處購買。'],
  ['wood','郊區木材委託','Logs and Planks','依日誌準備原木和木板。'],
  ['seeds','郊區種子袋委託','Bag of Seeds','向峽谷鍛造所的瑪姬買種子袋。'],
 ]],
 ['white','r05','warren',[
  ['wood','雪境木材委託','Logs and Planks','依日誌準備原木和木板。'],
  ['carrots','雪境胡蘿蔔委託','Carrots','交還眼鏡後向瑪姬查看胡蘿蔔。'],
  ['ores','雪境礦物委託','Iron, Copper and Tin Ore','備鐵、銅、錫礦，按日誌核對各數量。'],
  ['tea','雪境茶包委託','Tea Bags','向峽谷梅林購茶包。'],
 ]],
])for(const [key,nameZh,nameOriginal,actions] of entries){
 item('request-'+region+'-'+key,'request',chapter,nameZh,nameOriginal,poi,actions+' 實際數量與交付點以日誌為準。','S15',
  {group:'quests',confidence:'partial',regionId:'region-'+region});
}
export const hunts = [
 ['out-root','outskirts','r03','根源問題','The Root of the Problem','Boss'],
 ['out-flock','outskirts','r03','驅散鳥群','Flocked Off','Boss'],
 ['out-sky','outskirts','r03','仰望天空','Fear the Sky','Boss'],
 ['out-scorch','outskirts','r08','焚灼郊區','Scorch the Outskirts','Boss'],
 ['gold-slither','golden','r01','獵殺滑鱗怪','Hunt the Slither Scale','Boss'],
 ['gold-centipede','golden','r04','獵殺冥王蟲','Hunt the Death March','Boss',['hunt-gold-marching']],
 ['gold-court','golden','r04','貓頭鷹法庭','Court of Owls','Boss'],
 ['gold-scorch','golden','r08','焚灼森林','Scorch the Forest','Boss'],
 ['gold-pit','golden','r01','滑鱗坑','The Slither Scale Pit','Infestation'],
 ['gold-marching','golden','r04','冥王蟲出沒','Death Marching','Infestation'],
 ['gold-wereowls','golden','r04','夜鴞止步','WereOwls Fear to Tread','Infestation'],
 ['rift-web','rift','r02','邪惡蛛網','A Wicked Web','Boss'],
 ['rift-stealth','rift','r02','獵殺隱爪','Hunt the Stealth Claw','Boss'],
 ['rift-pace','rift','r04','長眠安息','Requiescat in Pace','Boss'],
 ['rift-frog','rift','r04','蛙之復仇','Revenge of the Frog','Boss'],
 ['rift-scorch','rift','r08','焚灼峽谷','Scorch the Rift','Boss'],
 ['rift-brood','rift','r04','絲尾的巢穴',"Tailspinner’s Brood",'Infestation'],
 ['white-ice','white','r05','破冰者','Ice Breaker','Boss'],
 ['white-holes','white','r05','冰上洞口','Holes in the Ice','Boss'],
].map(([key,region,chapterId,nameZh,nameOriginal,kind,prereqIds=[]])=>{
 const [poi,npc]=({outskirts:['farm','莫斯巴格農場長老'],golden:['nest','聖巢村的希格莉'],rift:['forge','鍛造所的短舌'],white:['warren','地穴的灰耳']})[region];
 const postgame=key.endsWith('scorch');
 return {id:'hunt-'+key,regionId:'region-'+region,chapterId,nameZh,nameOriginal,kind,scope:'base',
  group:'quests',priority:'required',repeatable:false,poiIds:['poi-'+poi],prereqIds:postgame?['base-clear']:prereqIds,
  actions:(postgame?'主線通關後回訪。':'完成區域主線後查看是否開放。')+'向'+npc+'接取，跟日誌標記處理'+(kind==='Boss'?'狩獵。敵人逃走時追至下一個交戰點，再回報。':'侵擾，完成後回報。')+
   (key==='white-holes'?'冰泥蟲戰可準備火焰或電擊武器、抗冰護甲。見牠甩尾先拉開；牠鑽頭進地面時繞背。':''),
  ...evidence(key==='white-holes'?'S03 S05 S27':'S03 S05 S15')};
});
export const extras = [
 ['repeat-batch','r03','又一批麻煩','A Bad Batch','farm','重複農素材的後續活動。'],
 ['repeat-web','r02','新蛛網','A New Web','forge','峽谷可重複狩獵；用來補素材。'],
].map(([id,chapterId,nameZh,nameOriginal,poi,actions])=>({
 id,chapterId,nameZh,nameOriginal,actions,repeatable:true,scope:'base',group:'quests',priority:'optional',poiIds:['poi-'+poi],
 regionId:pois.find(row=>row.id==='poi-'+poi).regionId,...evidence('S03'),
}));

export const coverage=[
 ['base','本體獎盃',27,27,27,'PS5 英文及本體繁中清單。','S19 S20'],
 ['base','區域必要狩獵',19,19,hunts.length,'郊區 4、森林 7、峽谷 6、雪境 2。另列可重複活動。','S03 S05'],
 ['base','塔羅',8,8,tarotIds.length,'八張收集與交付分開。','S03 S06'],
 ['base','古墓符石',4,4,4,'大地符石已定位至地下祭壇。死亡符石最低商店等級待核。','S03 S25'],
 ['base','黑暗十字軍裝備',null,4,4,'有四件具名路線。全武器、護甲、盾牌與外觀總量未查明。','S16'],
 ['base','元素強化祭壇',null,4,4,'已收錄四種祭壇。初次能力解鎖及完整等級仍待逐項核對。','S17'],
 ['base','寶箱',null,2,2,'已核實序章埋藏箱與農舍洞窟箱。全量及其餘房間待核。','S23 S28'],
 ['base','路標',null,2,2,'已核實聖巢村及廢棄遊俠營地傳送點，完整名錄待核。','S07 S31'],
 ['base','區域委託',null,17,17,'來源目錄的已知條目。個別用量、啟動時機和確切 NPC 待核。','S15'],
 ['blood-brine','擴充獎盃',6,6,6,'PS5 六座。','S19'],
 ['blood-brine','擴充任務',11,9,steps.filter(row=>row.id.startsWith('dlc-')&&row.group==='quests').length,'9 條有可操作路線；另 2 則有影片章標，是否獨立任務仍待核。','S01 S05 S11 S21'],
 ['blood-brine','擴充 Boss',10,9,9,'9 個具名交戰目標。是否各自計入官方十個、遭遇別名及階段關係待核。','S01 S05 S10 S18'],
 ['blood-brine','水生生物',32,4,4,'四種罕見目擊有可用位置。是否計入官方 32、普通魚種、釣點、時段及手法待核。','S01 S05 S10 S11'],
 ['blood-brine','護甲套裝',9,0,0,'官方公布六個合作主題：Blasphemous、Cult of the Lamb、Dave the Diver、Death’s Door、Moonlighter、Beyond Galaxyland。套裝正式名稱、取得方式及其餘三套待核。','S01'],
].map(([scope,nameZh,officialTotal,verifiedCount,entryCount,notes,ids],index)=>({
 id:'coverage-'+index,scope,nameZh,officialTotal,verifiedCount,entryCount,notes,...evidence(ids,officialTotal===verifiedCount?'supported':'partial'),
}));
