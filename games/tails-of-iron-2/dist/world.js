export const retrievedAt = '2026-12-31';
export const dataVersion = '1.0.0';

const sourceRows = [
 ['S01','PlayStation Blog｜Blood & Brine','https://blog.playstation.com/2026/08/21/tails-of-iron-2-blood-brine-free-expansion/','PS5 / PS4','通關門檻、版本總量、合作主題和官方圖像'],
 ['S03','Knoef｜白金攻略','https://knoef.info/trophy-guides/ps5/tails-of-iron-2-whiskers-of-winter-trophy-guide/','PS5','狩獵、塔羅、符石與擊殺'],
 ['S04','misthic｜成就與位置說明','https://steamcommunity.com/sharedfiles/filedetails/?id=3419683205','Steam','本體位置與擴充任務，跨平台參考'],
 ['S05','Gooder Boy｜成就與材料索引','https://steamcommunity.com/sharedfiles/filedetails/?id=3418192142','Steam','建材、交付、區域狩獵與 DLC 路線'],
 ['S06','Gamer Social Club｜塔羅','https://gamersocialclub.ca/2025/02/03/collect-all-tarot-cards-in-tails-of-iron-2-whiskers-of-winter/','跨平台','卡片商人和鉤索路線'],
 ['S07','Gamer Social Club｜探索技巧','https://gamersocialclub.ca/2025/01/31/tips-for-tails-of-iron-2-whiskers-of-winter/','跨平台','路標、日夜、素材與換裝'],
 ['S09','本體流程影片','https://www.youtube.com/watch?v=6HbEW_rojgw','跨平台','規格記錄的任務章標，站位未逐幀核對'],
 ['S10','DLC 獎盃流程影片','https://www.youtube.com/watch?v=T_f9w8YsFtQ','PS5','四目擊、水族館杯、區域普通魚獎勵箱'],
 ['S11','DLC 收藏流程影片','https://www.youtube.com/watch?v=_i2zubX_3vQ','未確認','任務章標，完整名錄未核實'],
 ['S15','SuperSoluce｜主線、狩獵與委託目錄','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/soluce-tails-iron-ii-whiskers-winter','跨平台','逐任務法文圖文與委託索引'],
 ['S16','SuperSoluce｜黑暗十字軍裝備','https://www.supersoluce.com/astuce/tails-iron-2-whiskers-winter/astuces-tails-iron-2-whiskers-winter','跨平台','四件裝備的原攻略圖片及路線'],
 ['S17','SuperSoluce｜元素強化','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/amelioration-des-pouvoirs','跨平台','四種強化祭壇'],
 ['S18','DLC 遭遇影片','https://www.youtube.com/watch?v=MiTFwIOznB0','未確認','規格記錄的遭遇別名，官方分類未核對'],
 ['S19','Exophase｜PS5 英文獎盃','https://www.exophase.com/game/tails-of-iron-2-whiskers-of-winter-psn/trophies/','PS5','27 本體、6 擴充與英文杯名'],
 ['S20','Exophase｜PS5 繁中獎盃','https://www.exophase.com/game/tails-of-iron-2-whiskers-of-winter-psn/trophies/zh-TW/','PS5','本體 27 座繁中名稱'],
 ['S21','DLC 任務與獎盃影片','https://www.youtube.com/watch?v=EAR9a-UiOFk','未確認','可搜尋的章標補充 Wing 與水族館交付'],
 ['S22','台灣 PlayStation Store','https://store.playstation.com/zh-hant-tw/concept/10009898','PS5 / PS4','官方商店名稱、繁中支援及官方圖像'],
 ['S23','SuperSoluce｜招募廚師','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/recruter-un-cuisinier?support=switch','跨平台','芙蕾、蘑菇農場內的火焰能力、洞窟寶箱'],
 ['S24','SuperSoluce｜招募鐵匠','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/recruter-un-forgeron?support=pc','跨平台','羅恩、雙手武器破障礙、峽谷冰霜能力及救援'],
 ['S25','SuperSoluce｜古代帝王陵','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/le-tombeau-du-roi-harat-croc-bleu','跨平台','大地符石的地下祭壇、死亡符石商店及哈拉特戰法'],
 ['S26','Digital Phablet｜建設者與毒素能力','https://digitalphablet.com/unlocking-the-poison-element-in-tails-of-iron-2-winters-whiskers/','跨平台','搜尋索引可查毒素能力在郊區建設者任務取得'],
 ['S27','SuperSoluce｜冰上洞口','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/des-trous-dans-la-glace','跨平台','雪境冰泥蟲戰迎擊及彩繪支線前置'],
 ['S28','SuperSoluce｜序章','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/introduction','跨平台','劇情敗戰及郊區首個可挖掘寶箱'],
 ['S29','SuperSoluce｜鉗與錘','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/pinces-et-marteau?support=ps5','PS5 攻略索引','先升二級工坊才可升二級鐵匠鋪'],
 ['S30','SuperSoluce｜祝福工具','https://www.supersoluce.com/soluce/tails-iron-2-whiskers-winter/des-outils-benis','跨平台','梅林小屋、峽谷塔鑰匙、鼴鼠保險絲與刺蝟茶草'],
];
export const sources = sourceRows.map(([id,name,url,platform,evidenceSummary])=>({
 id,name,url,platform,evidenceSummary,retrievedAt,version:'公開頁面，遊戲建置號未核對',
}));
export const evidence = (ids, confidence='supported') => ({
 sourceIds: ids.split(' '),confidence,version:dataVersion,retrievedAt,
});
export const regions = [
 ['hub','冬境基地',"Winter’s Edge / Winter Threshold",'S15'],
 ['golden','黃金森林','Golden Forest','S03 S15'],
 ['rift','峽谷','The Rift','S03 S15'],
 ['outskirts','郊區','The Outskirts','S03 S15'],
 ['white','白鬚','White Whiskers','S03 S15'],
 ['crimson','緋紅城堡','Crimson Keep','S03 S15'],
 ['cauldron','鍋爐山','Mount Cauldron','S03'],
 ['hardshell','硬殼溪','Hardshell Brook','S01'],
].map(([key,nameZh,nameOriginal,ids],sortOrder)=>({
 id:'region-'+key,nameZh,nameOriginal,sortOrder,scope:key==='hardshell'?'blood-brine':'base',...evidence(ids),
}));

export const pois = [
 ['throne','hub','基地王座廳','Throne Room','通關後查看造船任務。','S05 S10'],
 ['town','hub','重建工坊與商店','Winter Threshold','在基地各工坊確認建物現況。','S03 S05'],
 ['mushroom','golden','蘑菇農場','Mushroom Farm','協助獾兄弟後可和商人交易。','S06'],
 ['lake','golden','湖畔蒼鷺','Ernest’s Lake','依湖畔釣竿標誌找厄內斯特。','S03 S05'],
 ['mole','golden','地下鼴鼠','Mole Underground','帶蜂蜜去交換釣竿。','S03 S05'],
 ['nest','golden','聖巢村','Nestminster','找希格莉或查看獵人委託。','S03 S05'],
 ['hollow','golden','空心樹','Hollow Tree','擴充嘶鳴教派任務由此往左救援。','S05'],
 ['pit','golden','滑鱗坑','Slither Scale Pit','擴充嘶鳴教派任務由此往右追擊。','S05'],
 ['camp','golden','廢棄遊俠營地','Abandoned Rangers Camp','鱘魚目擊的交戰地標。','S05 S10'],
 ['earth-altar','golden','森林地下頭骨祭壇','Underground skull altar','取得長老夜鴞的頭骨後，回地下祭壇開通道。','S25'],
 ['merlin','rift','梅林小屋',"Merlin’s Hut",'小屋供塔羅交付與購買；右側梯上方另有探索路線。','S03 S06 S05'],
 ['forge','rift','沼澤鐵匠鋪','Bogmire Forge','向瑪姬與短舌接任務。','S03 S05'],
 ['bridge','rift','鍛造所右方橋下','Bridge near Bogmire Forge','接眼鏡任務後往右一區，下到橋底。','S03 S05'],
 ['farm','outskirts','莫斯巴格農場','Mossbug Farm','找長老或接擴充墜落任務。','S03 S05'],
 ['tomb','outskirts','古代帝王陵','Tomb of the Old King','入口下方查找銀符石，集齊四符石再進墓。','S03'],
 ['bunker','outskirts','鼴鼠地下掩體','Mole Bunker','依外賣袋標誌找麥特和納斯。','S03 S05'],
 ['marlin','outskirts','郊區西側目擊','Western Outskirts','依當前馬林魚目擊任務標記前往。','S05 S11'],
 ['warren','white','兔子窟','The Warren','灰耳提供兩場狩獵。','S03 S05'],
 ['ice','white','冰原','The Ice Field','河豚目擊任務的交戰區。','S05 S11'],
 ['arena','crimson','緋紅城堡競技場','Crimson Keep Arena','依主線挑戰三輪。','S03'],
 ['docks','crimson','碼頭鐵匠旁','Docks near the Forge','找鐵匠附近的商人。','S03 S06'],
 ['summit','cauldron','鍋爐山頂','Mount Cauldron Summit','主線終戰。','S03'],
 ['aquarium','hardshell','水族館','Aquarium','接罕見目擊，完成後回來交付。','S01 S05 S10'],
 ['ship','hardshell','船上競技場','Ship Arena','接到獵殺海怪後登船。','S01 S05 S10'],
].map(([key,region,nameZh,nameOriginal,relativeHint,ids])=>({
 id:'poi-'+key,regionId:'region-'+region,nameZh,nameOriginal,relativeHint,
 mapLayout:null,precision:'landmark',...evidence(ids),
}));

export const chapters = [
 ['r00','序章｜北境之災','hub','在冬境基地站穩腳步。'],
 ['r01','黃金森林｜尋找廚師','golden','先招募廚師；有空時沿途交還釣竿。招募鐵匠可先做。'],
 ['r02','峽谷｜尋找鐵匠','rift','開沼澤鐵匠鋪後再找瑪姬。'],
 ['r03','郊區｜拯救建設者','outskirts','救比利並建好工坊，沿途查看外賣與古墓入口。'],
 ['r04','重建｜北境巡迴','hub','依日誌輪流推進工坊、農夫、鐵匠工具與商店任務。'],
 ['r05','白鬚｜雪境危機','white','跟主線進地穴，找灰耳並留意雪地狩獵。'],
 ['r06','緋紅城堡｜南方援軍','crimson','完成競技場，順手買最後兩張塔羅。'],
 ['r07','鍋爐山｜北境終戰','cauldron','登上飛行器後，前往鍋爐山頂。'],
 ['r08','通關後｜白金查漏','hub','補齊三區通關狩獵、古墓與零散獎盃。'],
 ['d00','硬殼溪｜海岸冒險','hardshell','更新遊戲並通關後，回基地王座廳接任務。'],
 ['d01','郊區｜馬林魚與墜落衛星','outskirts','先看水族館是否已登記馬林魚目擊。'],
 ['d02','峽谷｜鮭魚與月下之戰','rift','查看當前活動任務，必要時先結束同區任務再接新的。'],
 ['d03','黃金森林｜鱘魚與嘶鳴教派','golden','安排兩次回訪，分別完成營地目擊與救援。'],
 ['d04','白鬚｜河豚目擊','white','依目擊標記回冰原。'],
 ['d05','硬殼溪｜水族館與海戰','hardshell','四項罕見目擊完成後回水族館。'],
 ['d06','通關後｜擴充查漏','hardshell','手動對照六杯，再選做一般魚與區域獎勵。'],
].map(([id,nameZh,region,trigger],sortOrder)=>({
 id,nameZh,regionId:'region-'+region,trigger,sortOrder,scope:id.startsWith('d')?'blood-brine':'base',
 ...evidence(id.startsWith('d')?'S01 S05 S10':'S03 S15'),
}));
