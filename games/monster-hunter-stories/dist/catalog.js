import {books, friendship} from './guide.js';
import {observedSmallMonsters} from './story.js';
import {limitedEggs} from './ps4-evidence.js';

async function json(file) {
  const result = await fetch(new URL(file,import.meta.url));
  if (!result.ok) throw Error('無法載入攻略檔 '+file);
  return result.json();
}

const [reference, poogies, trophies, board] = await Promise.all(
  ['./reference.json','./poogies.json','./trophies.json','./board.json'].map(json),
);
const {monsters,floors,recipes,regions} = reference;
const later = {m020:'幻影之塔與常青山道',m044:'沙漠主線連戰',m056:'研究所主線',m057:'研究所主線',m058:'多凡礦山主線',m059:'研究所主線',
  m082:'波爾德山深處主線',m100:'塞利昂山終章',m101:'札拉姆遺跡終章',m108:'終局特殊任務',m109:'100 隻噗吱豬收藏獎勵'};
const regionAliases = {'Plains':'蒙索尼平原','Rainforest':'巴布達密林','Pondry Caves':'波爾德山洞窟','W. Tunnel':'寒冬洞窟',
  'Unknown':'詳細位置待核實','Anywhere':'沿路取得','Tower':'幻影之塔','Labyrinth':'影之迷宮'};
export function regionName(name) {
  const main = name?.replace(/ etc\.$/,'')||'Unknown';
  return regions[main]||regionAliases[main]||main;
}
export const monsterRegion = m => later[m.id]||regionName(m.region);
export const monstersById = new Map(monsters.map(row=>[row.id,row]));
export const bookById = new Map(books.map(row=>[row.id,row]));
export const formulasZh = `回復藥|回復藥・大|秘藥|生命精華|冷飲|熱飲|生命粉煙|生命粉塵|生命大粉塵|活力劑|古老秘藥|解毒藥|燒傷藥|解麻痺藥|元氣飲料|清醒丸|眼藥|爆破解除藥|打消果藥|染色球|煙霧彈|鬼人藥|硬化藥|急跑藥|高級磨刀石|閃光彈|音爆彈|毒投擲刀|麻痺投擲刀|睡眠投擲刀|落穴陷阱|麻痺陷阱|捕獲陷阱|大桶爆彈|生肉壽司|龍麵|鮮魚壽司|菇與幼蟲|舌番茄沙拉|岩鹽鮪魚|辣肉丸|石烤魚|凍菇|女王燉飯|國王牛排|火耐性珠子|火耐性寶珠|水耐性珠子|水耐性寶珠|冰耐性珠子|冰耐性寶珠|雷耐性珠子|雷耐性寶珠|龍耐性珠子|龍耐性寶珠|全耐性珠子|全耐性寶珠|火焰珠子|火焰寶珠|流水珠子|流水寶珠|冰結珠子|冰結寶珠|閃雷珠子|閃雷寶珠|龍屬珠子|龍屬寶珠|全屬性珠子|全屬性寶珠|力量珠子|力量寶珠|速度珠子|速度寶珠|技巧珠子|技巧寶珠|力量耐性珠子|力量耐性寶珠|速度耐性珠子|速度耐性寶珠|技巧耐性珠子|技巧耐性寶珠|迴避珠子|迴避寶珠|會心珠子|會心寶珠|攻擊珠子|攻擊寶珠|防禦珠子|防禦寶珠|體力珠子|體力寶珠`.split('|');
const recipeByName = new Map(recipes.map((row,i)=>{
  const name = row.en.replace(/ x\d+$/,'');
  return [name,{...row,zh:formulasZh[i],book:books.find(book=>book.formula.includes(name))?.id}];
}));
const aliases = {
  m018:['Khezu','白電龍','夫魯夫魯'],m019:['紅電龍','赤電龍'],m071:['黑狼鳥'],m100:['Versa Nowa','維爾薩諾瓦'],
  m101:['Makili Nowa','瑪基利諾瓦'],m080:['Ratha','里奧雷烏斯'],m020:['木桶艾路'],m106:['鋼龍庫沙爾'],
};
for (const m of monsters) {
  m.aliases = aliases[m.id]||[];
  if (observedSmallMonsters[m.id]) {
    Object.assign(m,observedSmallMonsters[m.id]);
    m.observed = true;
  }
}
const commonMaterials = {'Herb':'藥草','Blue Mushroom':'青菇','Honey':'蜂蜜','Godbug':'神蟲','Dragon Toadstool':'龍毒菇',
  'Raw Meat':'生肉','Toadstool':'毒菇','Girthy Garlic':'粗壯大蒜','Stone':'石頭','Bitterbug':'苦蟲','Ice Crystal':'冰結晶',
  'Flashbug':'光蟲','Large Barrel':'大桶','Gunpowder':'火藥','Tropical Berry':'熱帶莓果','Konchu Shell':'盾蟲殼',
  'Frost Sac':'冰結袋','Flame Sac':'火炎袋','Aqua Sac':'水袋','Electro Sac':'電氣袋','Fire Herb':'火藥草'};
export function itemName(value) {
  const base = value?.replace(/ x\d+$/,'')||'';
  const zh = recipeByName.get(base)?.zh||commonMaterials[base];
  return zh ? zh+value.slice(base.length) : value;
}
export function formulaByName(name) { return recipeByName.get(name); }
export function eggPattern(monster) {
  const patterns = {'Bird Wyvern':'不規則點斑','Brute Wyvern':'橫向波形條紋','Flying Wyvern':'像爪痕的鋸齒帶紋',
    'Fanged Wyvern':'縱向波形條紋','Elder Dragon':'六角星紋','Fanged Beast':'尖角手裏劍形斑紋','Herbivore':'橫向長橢圓',
    'Amphibian':'直向長橢圓','Carapaceon':'直向長條紋','Piscine Wyvern':'圓點','Leviathan':'橫向條紋'};
  if (monster.id==='m109') return '收齊 100 隻噗吱豬後領取的特殊蛋';
  if (monster.id==='monstie-glavenus') return '比較斬龍蛋的原站配色；委託巢穴可優先辨認';
  if (monster.id==='m099') return '星形紋，配合珍稀巢穴及地區排查';
  return patterns[monster.kind]||'比對原站的蛋紋與配色';
}
export function eggHabit(monster) {
  if (monster.id==='m109') return '噗吱豬全收集獎勵。到收藏頁核對逐隻進度。';
  if (limitedEggs[monster.id]) return limitedEggs[monster.id].den;
  return '先查出沒地附近普通或珍稀巢穴。隊伍羈絆石等級與劇情門檻會限制蛋池。'+
    (monster.monstie.paint?'此物種可試染色球，生效期間擊敗以增加退卻機會。':'此物種的退卻條件請查看原站；進退巢決定前先留意戰況。');
}
const questBooks = books.filter(b=>b.quest&&b.id!=='b-trapper').map(b=>({
  id:'q-recipe-'+b.id.slice(2),en:b.quest,zh:b.zh+'・配方委託',stage:b.stage,region:b.region,npc:b.npc,
  book:b.id,objective:b.objective,kind:'配方',
}));
const bookQuests = new Set(questBooks.map(q=>q.en.toLowerCase()));
const catalog = {monsters,poogies,trophies,floors,recipes:[...recipeByName.values()],
  monsties:monsters.filter(m=>m.monstie).concat({
    id:'monstie-glavenus',no:null,en:'Glavenus',zh:'斬龍',region:'Trese Desert',stage:6,
    kind:'Brute Wyvern',attack:'Power',element:'Fire',resist:'Fire',weak:'Water',required:false,
    aliases:['Generation Gap'],source:'https://mhst1.monsterbuddy.app/monsters/glavenus/',
    monstie:{ride:['Mega Breaker','Monster Search'],rarity:7,eggCount:2},
  }),
  quests:[...friendship,...questBooks,...board.filter(q=>!bookQuests.has(q.en.toLowerCase()))],
};
export default catalog;
