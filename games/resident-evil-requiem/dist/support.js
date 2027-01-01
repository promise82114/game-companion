const powerpyx = 'https://www.powerpyx.com/resident-evil-requiem-';
const rows = [
  ['S1','PowerPyx 獎盃條件、周目與 CP',powerpyx+'trophy-guide-roadmap/','攻略覆核'],
  ['S2','PowerPyx 逐點收藏路線',powerpyx+'all-collectible-locations-guide/','位置主來源'],
  ['S3','PowerPyx 主線分區',powerpyx+'100-walkthrough/','房間及轉場順序'],
  ['S4','PowerPyx 解謎、分析儀與雙難度箱碼',powerpyx+'all-puzzle-solutions-guide/','解謎及密碼'],
  ['S5','PowerPyx 最終謎題',powerpyx+'the-final-puzzle-solution/','選玩跨輪分支'],
  ['S6','阿亮遊戲：三限制中文影片','https://www.youtube.com/watch?v=OLr_c_Y3IRk','影片索引可查，完整章標未取得'],
  ['S6b','Steam 社群：高速狂魔分段路線','https://steamcommunity.com/sharedfiles/filedetails/?id=3682702149','速通文字核對'],
  ['S6c','陳小N：繁中速通影片','https://www.youtube.com/watch?v=dahFMZmCAus','已見部分章標'],
  ['S6d','PowerPyx 逐點收藏影片','https://www.youtube.com/watch?v=x5NWiTo5DZk','延伸查找'],
  ['S7','Gamer Guides 互動地圖索引','https://steamcommunity.com/sharedfiles/filedetails/?id=3674532783','外部圖資入口'],
  ['S8a','殭屍互攻操作影片','https://www.youtube.com/watch?v=4jjC9og2YNk','延伸查找'],
  ['S8b','嗜血補刷影片','https://www.youtube.com/watch?v=Oavibu3Cn74','延伸查找'],
  ['S9','PowerPyx 古董硬幣',powerpyx+'all-antique-coin-locations/','普通布局與難度差異'],
  ['S10','PSN Trophy Leaders 美國 PS5 本體','https://psntrophyleaders.com/game/view/resident-evil-requiem-ps5-1','獎盃條件與等級交叉'],
  ['S11','Epic 製作與材料','https://store.epicgames.com/news/resident-evil-requiem-crafting-guide-recipes-craftable-items-blood-collector-upgrades','製作材料交叉'],
  ['S12','Capcom 免費模式預告','https://www.youtube.com/watch?v=tYd5DfcGyS4','免費模式外連'],
  ['S13','Mythras 無限彈藥與 CP','https://gamertagmythras.com/blog/resident-evil-requiem/resident-evil-requiem-infinite-ammo','選單價格參考'],
  ['S14','GameFAQs Insanity 專用攻略','https://gamefaqs.gamespot.com/ps5/473093-resident-evil-requiem/faqs/82432/remarkable-agent','索引可查，部分全文不可達'],
  ['S15','PowerPyx 方舟波次與結局',powerpyx+'ark-100-walkthrough/','Insanity 防守異動'],
  ['S16','RE Guide 王戰弱點與招架','https://artemiop.com/resident-evil-guide/en/re9/bosses/','王戰文字交叉'],
  ['S17','PlayStation 台灣 PS5 產品頁','https://www.playstation.com/zh-hant-tw/games/resident-evil-requiem/','平台與名稱對照'],
  ['S18','VGC 警局與克蘿伊段','https://www.videogameschronicle.com/guide/resident-evil-9-requiem-walkthrough-leon-rpd-orphanage/','操控角色交叉'],
  ['S19','VGC 高難度硬幣來源','https://www.videogameschronicle.com/guide/resident-evil-9-requiem-antique-coin-locations-parlor-upgrades/','高難度硬幣子集'],
  ['S20','GameFAQs 依難度的收藏','https://gamefaqs.gamespot.com/ps5/473093-resident-evil-requiem/faqs/82432/collectables','固定位置與掉落區分'],
  ['S21','Gamer Guides 古董硬幣資料庫','https://www.gamerguides.com/resident-evil-requiem/database/items/resources/antique-coin/','高難度硬幣子集'],
  ['S22','Evil Resource 方舟實驗室入口','https://www.evilresource.com/resident-evil-requiem/maps/ark/ark-b2/lab-entrance','備用採血器位置'],
  ['S23','PlayStation Store：Echoes of Spencer','https://store.playstation.com/en-us/product/UP0102-PPSA30803_00-REREQUIEMDLC0100','預購頁，本體獎盃分母獨立'],
  ['S24','Exophase：PS5 獎盃繁中','https://www.exophase.com/game/resident-evil-requiem-psn/trophies/zh-TW/','PSN 公開鏡像，逐盃比對原文'],
  ['S25','Evil Resource：Insanity 硬幣','https://www.evilresource.com/resident-evil-requiem/items/antique-coin','37 枚逐筆對帳，含四枚跨輪條件掉落'],
  ['S26','Maka91：休閒三限制實況','https://www.youtube.com/watch?v=uEvX38RhJho','英文影片，遊戲內計時 3:22:16'],
  ['S27','We Are PlayStation：實況章標','https://www.weareplaystation.fr/communautes/resident-evil-requiem/astuces/wiki/resident-evil-9-requiem-speedrun-3-22-16-no-healing-no-blood-collector-casual-difficulty','核對 Maka91 原影片及章標'],
  ['S28','Evil Resource：獨角獸飾盒','https://www.evilresource.com/resident-evil-requiem/items/unicorn-trinket-box','依難度比較擺放位置'],
  ['S29','Evil Resource：儲藏室鑰匙','https://www.evilresource.com/resident-evil-requiem/items/pantry-key','依難度比較廚師掉落與候診室儲藏櫃'],
  ['S30','PlayStation Store 台灣 PS5 本體','https://store.playstation.com/zh-hant-tw/product/UP0102-PPSA30803_00-REREQUIEM0000000/','本體商品 PPSA30803 及繁中支援'],
  ['S31','Exophase：同套 PS5 獎盃英文','https://www.exophase.com/game/resident-evil-requiem-psn/trophies/','繁中和英文的 50 座逐項比對'],
  ['G3a','RE Guide：療養院抵達段','https://artemiop.com/resident-evil-guide/en/re9/chapters/ch02/','病房、護理站與色帶'],
  ['S32','RE Guide：血液樣本位置','https://artemiop.com/resident-evil-guide/en/re9/collectibles/','凝聚樣本移位、聚合樣本新增'],
  ['S33','Evil Resource：可逆樣本','https://www.evilresource.com/resident-evil-requiem/crafting/blood-specimen-reversible','三種難度對照'],
  ['S34','RE Guide：武器與防護','https://artemiop.com/resident-evil-guide/en/re9/arsenal/','Insanity 專有裝備']
];
for (const [chapter,label] of [[3,'療養院主樓'],[4,'里昂閣樓'],[5,'療養院地下'],[6,'庭院研究區'],
  [7,'屋頂與墓園'],[8,'淨水廠'],[9,'東拉昆市'],[10,'警局'],[11,'孤兒院'],[12,'後街與車站'],
  [13,'方舟上層'],[14,'方舟葛蕾斯段'],[15,'方舟防守與結局']]) {
  rows.push(['G'+chapter,'RE Guide：'+label,'https://artemiop.com/resident-evil-guide/en/re9/chapters/ch'+String(chapter).padStart(2,'0')+'/','分章 Insanity 配置對照']);
}
export const sources = Object.fromEntries(rows.map(([id,label,url,status])=>[id,{id,label,url,status,accessedAt:'2026-12-31',scope:'PS5 本體，攻略版本以來源標示為準'}]));

export const recipes = [
  ['混合草藥 G+G','綠草 ×2'],
  ['混合草藥 G+G+G（三株）','綠草 ×3'],
  ['混合草藥 G+G+G（混合後再加）','混合草藥 G+G ＋ 綠草 ×1'],
  ['手槍彈 ×10','廢料 ×1 ＋ 小火藥 ×1'],
  ['霰彈 ×3','廢料 ×1 ＋ 大火藥 ×1'],
  ['步槍彈 ×5','廢料 ×2 ＋ 大火藥 ×1'],
  ['衝鋒槍彈 ×40','廢料 ×2 ＋ 小火藥 ×1'],
  ['手榴彈','廢料 ×1 ＋ 大火藥 ×2'],
  ['雙重手榴彈','手榴彈 ×2']
];

export const runInfo = {
  r1:{name:'第一周目・探索',title:'休閒難度探索',hint:'建議 10–15 小時。依角色順序走，確認全局及同輪收藏，並選擇釋放 Elpis。',difficulty:'casual'},
  r2:{name:'第二周目・三限制',title:'休閒三限制速通',hint:'遊戲挑戰時間 ≤ 4 小時、不消耗草藥或醫療注射器、不使用採血器。全程採休閒，選擇釋放 Elpis。',difficulty:'casual'},
  r3:{name:'第三周目・Insanity',title:'Insanity 難度通關',hint:'無時間限制，可補血及採血。普通色帶存一次，啟用無限槍彈並備好葛蕾斯後期手槍。',difficulty:'insanity'}
};
export const difficultyNames = {casual:'休閒',standard:'標準（現代）',insanity:'Insanity'};

export const stageSaves = [
  ['R1-05','警衛室打字機'],['R1-05','西翼後保留最近存檔，進東翼前可用警衛室'],
  ['R1-06','東翼二樓首席研究員辦公室打字機'],['R1-08','閣樓前後保留最接近的可用存檔或自動存檔'],
  ['R1-09','地下保全室打字機'],['R1-10','庭院進貴賓套房後，地下接待處打字機'],
  ['R1-13','中央營地藍帳篷電腦'],['R1-14','東區出發前保留營地存檔及摩托段自動存檔'],
  ['R1-16','警局大廳存檔點'],['R1-19','方舟除污通道後綠門安全室'],
  ['R1-20','葛蕾斯方舟入口打字機'],['R1-22','終局留最近可用存檔，選擇前確認自動存檔']
];

export const trophyNotes = {
  'tr-01':'在 PS5 核對其餘 49 座，再勾選白金。',
  'tr-17':'第一次保存使用消耗品色帶，等確認跳盃再換無限色帶。',
  'tr-31':'保留廢料、各尺寸火藥、三株綠草和兩顆手榴彈；取得衝鋒槍後核對配方。可存檔後製作一組，讀檔取回素材再做另一組。兩種三綠草混法要各做一次。',
  'tr-37':'必須在清掉盲敵與女僕之前嘗試。西翼餐廳的空瓶先帶著。',
  'tr-38':'跨輪累計，直接看遊戲 Challenges。',
  'tr-45':'中央營地先取得追蹤器。擊倒敵人才產生 credits，接觸補給箱確認進帳，跨輪累計。',
  'tr-46':'第一輪在冷藏室等處收輸血袋後留檔。先製作清空血液，使用輸血袋再讀檔；看遊戲挑戰計數是否累進至 5,000。速通輪跳過。',
  'tr-47':'獎勵選單預留 4,400 CP，每個模型買後逐一開啟觀看。',
  'tr-48':'獎勵選單預留 5,600 CP，每張美術買後逐一開啟觀看。'
};
