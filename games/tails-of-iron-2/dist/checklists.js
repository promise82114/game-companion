import {evidence} from './world.js';
import {hunts,tarotIds} from './collections.js';
import {rareIds} from './route.js';

export const enemies=[
 ['frogs','青蛙','Frogs','golden','any','先看主線累積；仍不足就回黃金森林找青蛙。'],
 ['birds','鳥類','Birds','outskirts','night','夜間回郊區。'],
 ['mudwyrms','泥蟲','Mudwyrms','outskirts','any','先試白日的郊區；不同區段的出沒記錄有差異。'],
 ['backstabbers','背刺者','BackStabbers','outskirts','day','白日出入郊區，查敵人是否重生。'],
 ['deathmarch','冥王蟲','Death Marches','golden','day','白日查看黃金森林。攻略也有在郊區農取的記錄。'],
 ['owls','貓頭鷹邪教徒','Owl Cultists','golden','night','夜間回黃金森林。'],
 ['tailspinners','絲尾','Tailspinners','rift','night','夜間前往峽谷，可先看主線累積數。'],
].map(([key,nameZh,nameOriginal,region,period,actions])=>({
 id:'enemy-'+key,nameZh,nameOriginal,regionId:'region-'+region,period,actions,group:'counts',minimum:25,...evidence('S03 S04 S05'),
}));
const materialRows=[
 ['log','原木','Wood Log','沿途採伐。'],
 ['stone','石頭','Stone','沿途採集石點。'],
 ['clay','黏土','Clay','查看沿路可挖掘的資源。'],
 ['plank','木板','Wood Plank','記下實際庫存，並預留路標修復用量。'],
 ['small-bone','小骨','Small Bone','戰後撿拾敵人掉落。'],
 ['large-bone','大骨','Large Bone','戰後撿拾敵人掉落。'],
 ['iron','鐵錠','Iron Ingot','查看採礦和基地可用材料。'],
 ['gloves','鐵匠皮手套','Smiths Leather Gloves','招募鐵匠的主線物品。','mq-smith'],
 ['tongs','鐵匠夾','Smith’s Tongs','推進錘與夾任務。','mq-hammer'],
 ['lamp','隱爪燈','Stealth Claw Lamp','向短舌接隱爪狩獵。','hunt-rift-stealth'],
 ['apron','鐵匠圍裙','Smith Apron','依工具主線日誌取得。','mq-tools'],
 ['tools','鐵匠工具','Smith’s Tools','依工具主線日誌取得。','mq-tools'],
 ['pot','廚師鍋','Chef’s Pot','招募廚師的主線物品。','mq-chef'],
 ['slither-tail','滑鱗尾','Slither Scale Tail','向希格莉接滑鱗怪狩獵。','hunt-gold-slither'],
 ['fire-tail','巨型冥王蟲火尾','Giant Death March Fire Tail','查看冥王蟲狩獵及日誌。','hunt-gold-centipede'],
 ['beak','金喙','Golden Beak','沿塔克商店任務取得。','mq-tuck'],
 ['quill','背刺者羽刺','Backstabber Quill','查郊區狩獵掉落；確切場次待核。'],
 ['mud-tail','毒泥蟲尾','Poison Mudwyrm Tail','查郊區狩獵掉落；確切場次待核。'],
];
export const materials=materialRows.map(([key,nameZh,nameOriginal,actions,ref])=>({
 id:'mat-'+key,nameZh,nameOriginal,actions,ref,group:'inventory',...evidence('S03 S05'),
}));
export const buildings=[
 ['builder','建築工坊','Builder',[
  ['mq-builder',{log:5,stone:5}],[null,{log:5,clay:5,stone:5,'small-bone':5}],[null,{plank:5,stone:10,clay:10,'large-bone':5}],
 ]],
 ['smith','鐵匠鋪','Smith',[
  ['mq-smith',{gloves:1,stone:5,clay:5}],['mq-hammer',{tongs:1,stone:5,clay:5,lamp:1}],['mq-tools',{apron:1,tools:1,stone:5,clay:5}],
 ]],
 ['chef','廚房','Chef',[
  ['mq-chef',{pot:1,stone:5,log:5}],[null,{stone:5,log:5,'slither-tail':1}],['mq-farmer',{'slither-tail':1,'fire-tail':1}],
 ]],
 ['shop','商店','Shop',[
  ['mq-tuck',{beak:1,log:5,stone:5,'small-bone':5}],[null,{plank:5,iron:5,'small-bone':10,quill:1}],[null,{plank:5,'large-bone':5,quill:1,'mud-tail':1}],
 ]],
].map(([key,nameZh,nameOriginal,levels])=>({
 id:'b-'+key,nameZh,nameOriginal,group:'buildings',minimum:3,chapterId:'r04',scope:'base',priority:'required',
 regionId:'region-hub',poiIds:['poi-town'],actions:'在遊戲建物選單確認已升到三級。各級勾選、材料與取得線索見重建與製作。',...evidence('S03 S05'),
 levels:levels.map(([quest,requirements],index)=>({id:'b-'+key+'-'+(index+1),buildingId:'b-'+key,level:index+1,
  questPrereqIds:quest?[quest]:[],materials:Object.entries(requirements).map(([id,qty])=>({itemId:'mat-'+id,qty})),...evidence('S03 S05')})),
}));
export const crafting=[
 ['meal-1','第一道料理','Meal 1','跟主線開廚房，請廚師煮第一道料理。',['mq-chef'],'meals','r01'],
 ['meal-2','第二道料理','Meal 2','馬可救回後，在廚房旁分別購買所需三種食材，再請二級以上廚房製作。',['mq-farmer','b-chef-2'],'meals','r04'],
 ['meal-3','第三道料理','Meal 3','向馬可查看第三道料理的三種新食材，帶到三級廚房製作。',['mq-farmer','b-chef-3'],'meals','r04'],
 ['craft-weapon','製作三級武器','Level 3 Weapon','在三級鐵匠鋪的等級 3 區段製作任一武器。',['b-smith-3'],'steps','r04'],
 ['craft-cuirass','製作三級胸甲','Level 3 Cuirass','在三級鐵匠鋪的等級 3 區段製作任一胸甲。',['b-smith-3'],'steps','r04'],
].map(([id,nameZh,nameOriginal,actions,prereqIds,group,chapterId])=>({
 id,nameZh,nameOriginal,actions,prereqIds,group,chapterId,priority:'required',scope:'base',
 regionId:'region-hub',poiIds:['poi-town'],...evidence('S03 S05'),
}));
const trophyRows=[
 ['platinum','收集所有獎牌','Collect All Medals','確認 PS5 本體其餘 26 杯，再核對白金。',[]],
 ['tournament','拿下緋紅城堡的角鬥賽','Win The Crimson Keep Tournament','贏得三輪競技場並取得瑞基國王信任。',['arena-win']],
 ['flight','飛天烏龜','Flying Turtle','搭乘伯托的飛行器。',['mq-fellowship']],
 ['kazak','進軍冰山之巔','In The Ice Peaks Bind Them','擊敗鍋爐山頂峰的卡札克伯爵。',['base-clear']],
 ['builder','建造等級 3 的建築工坊','Build Level 3 Builder','把建築工坊升到三級。',['b-builder']],
 ['smith','建造等級 3 的鐵匠鋪','Build Level 3 Smith','把鐵匠鋪升到三級。',['b-smith']],
 ['chef','建造等級 3 的廚房','Build Level 3 Chef','把廚房升到三級。',['b-chef']],
 ['shop','建造等級 3 的商店','Build Level 3 Shop','把商店升到三級。',['b-shop']],
 ['weapon','製作等級 3 的武器','Craft A Level 3 Weapon','製作一件三級武器。',['craft-weapon']],
 ['cuirass','製作等級 3 的胸甲','Craft A Level 3 Cuirass','製作一件三級胸甲。',['craft-cuirass']],
 ['meals','飽餐一頓','Full Belly','完成三道料理。',['meal-1','meal-2','meal-3']],
 ...[['out','郊區','Outskirts','outskirts'],['gold','黃金森林','Golden Forest','golden'],
  ['rift','峽谷','Rift','rift'],['white','白鬚','White Whiskers','white']].map(([key,zh,en,region])=>[
   'hunt-'+key,'完成'+zh+'狩獵','Complete '+en+' Hunts','完成本區所有必要狩獵與侵擾。',
   hunts.filter(row=>row.regionId==='region-'+region).map(row=>row.id),
 ]),
 ['rod','找到蒼鷺的釣竿','Find The Herons Fishing Pole','將釣竿交還給湖畔的厄內斯特。',['deliver-rod']],
 ['glasses','找到喜鵲的眼鏡','Find The Magpies Spectacles','將眼鏡交還給沼澤鐵匠鋪的瑪姬。',['deliver-glasses']],
 ['food','完成鼠當勞歡樂送','Deliver The Late Moledonalds','把餐點送給地堡內的麥特和納斯。',['deliver-food']],
 ['tarot','收集所有塔羅牌','Collect All Tarot Cards','收集八張牌並交給梅林。',[...tarotIds,'deliver-tarot']],
 ['harat','擊敗藍牙哈拉特','Defeat Harat Bluefang','解鎖古代帝王陵並擊敗屍鬼。',['boss-harat']],
 ...enemies.map((row,index)=>['kill-'+row.id.slice(6),'擊敗 25 '+['隻青蛙','隻鳥','條泥蟲','隻背刺者','條冥王蟲','名邪教徒','隻絲尾'][index],
  'Defeat 25 '+row.nameOriginal,'在戰鬥中累計 25 次擊殺。',[row.id]]),
 ['dlc-fish','魚來魚往','Here Fishy Fishy Fishy','完成四個罕見目擊後，回水族館交付。',[...rareIds,'aquarium-turnin']],
 ['dlc-kraken','水下墓園','A Watery Grave','登船擊退海怪。',['dlc-kraken']],
 ['dlc-swamp','擊敗沼澤踐踏者','Axolotl Damage!','在鱘魚目擊任務中擊敗沼澤踐踏者。',['dlc-sturgeon']],
 ['dlc-moon','血月','Blood Moon','擊敗月織陷阱。',['dlc-moon']],
 ['dlc-hiss','嘶鳴教派之敗','A Hiss-toric Victory','完成嘶鳴復仇，擊敗嘶鳴教派。',['dlc-hiss']],
 ['dlc-satellite','鼴鼠的一大步','One Giant Leap For Molekind','擊敗失控衛星。',['dlc-satellite']],
];
const goldKeys=new Set(['builder','smith','chef','shop','harat','kazak','dlc-kraken']);
const bronzeKeys=new Set(['rod','glasses','food','dlc-moon','dlc-hiss','dlc-satellite']);
const tierOf=key=>{
 if(key==='platinum')return 'platinum';
 if(goldKeys.has(key))return 'gold';
 if(key.startsWith('kill-')||bronzeKeys.has(key))return 'bronze';
 return 'silver';
};
export const trophies=trophyRows.map(([key,nameZh,nameOriginal,actions,prereqIds])=>({
 id:'t-'+key,nameZh,nameOriginal,actions,prereqIds,group:'trophies',scope:key.startsWith('dlc-')?'blood-brine':'base',
 tier:tierOf(key),
 translation:key.startsWith('dlc-')?'本站參考譯名':'PS5 繁中清單',
 ...evidence(key.startsWith('dlc-')?'S19 S10 S32':'S19 S20 S03 S32'),
}));
trophies[0].prereqIds=trophies.filter(row=>row.scope==='base'&&row.id!=='t-platinum').map(row=>row.id);

export const trophyMilestones={
 't-tarot':{label:'塔羅牌',unit:'張',ids:tarotIds,handoff:'deliver-tarot',handoffLabel:'梅林交付'},
 't-dlc-fish':{label:'罕見目擊',unit:'個',ids:rareIds,handoff:'aquarium-turnin',handoffLabel:'水族館交付'},
};
export const trophyGuideLinks={
 't-tarot':['side-rod','deliver-rod','side-glasses','deliver-glasses'],
 't-harat':['rune-silver','rune-death','rune-earth','rune-life'],
};
