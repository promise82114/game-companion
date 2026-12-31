import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';

const spec = (await fs.readFile(new URL('../../PARTY_ANIMALS_GAME_COMPANION_SPEC.md', import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
const section = (from, to) => spec.slice(spec.indexOf('\n'+from), spec.indexOf('\n'+to));
const rows = text => text.split('\n').filter(line => line.startsWith('|')).slice(2)
  .map(line => line.slice(1,-1).split('|').map(cell => cell.trim()));
const slug = name => name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const sources = rows(section('## 2.', '## 3.')).map(([id,url,note]) => ({
  id,url,note, kind: ['S5','S6'].includes(id) ? '官方' : ['S2','S3','S13','S15'].includes(id) ? '跨平台清單' : ['S1','S1b'].includes(id) ? 'PSN 清單' : '社群／開發者討論'
}));
sources.push(
  {id:'S16',url:'https://wp-support.partyanimals.com/2025/05/08/how-do-i-play-local-split-screen-with-multiple-players/',note:'PS 主機接上第二手把，在有空位的自訂房按 L1 + R1 加入本機玩家。',kind:'官方'},
  {id:'S17',url:'https://store.playstation.com/zh-hant-tw/concept/10010023',note:'台灣商店名稱、PS5、常時連線、PS Plus 和最多八名線上玩家。',kind:'官方'},
  {id:'S18',url:'https://www.truetrophies.com/game/party-animals/trophies',note:'PS5 28 杯、杯色與條件的額外比對。自訂房以獎盃正文「超過六名」為準。',kind:'PSN 清單'},
  {id:'S19',url:'https://www.youtube.com/watch?v=4W3ZBnnsCfY',note:'PlayStation 官方危機模式預告可證明 PS5 支援該模式；追加成就計數未證實。',kind:'官方'},
  {id:'S20',url:'https://wp-support.partyanimals.com/2023/08/22/custom-game-faq/',note:'官方自訂規則、伺服器分流與每日 XP 上限說明。',kind:'官方'},
  {id:'S21',url:'https://www.trueachievements.com/a405888/who-did-that-achievement',note:'Xbox 玩家用觀戰投擲的魚達成；PS5 房型、跨場累計及其他道具待核。',kind:'社群攻略'},
  {id:'S22',url:'https://www.trueachievements.com/a405891/ice-block-achievement',note:'Xbox 社群冰槍反彈的做法，PS5 現版碰撞與判定待驗。',kind:'社群攻略'},
  {id:'S23',url:'https://www.trueachievements.com/a432121/hey-wilson-achievement',note:'Xbox 社群對照荒島排球路徑及過關結算。',kind:'社群攻略'}
);
const names = '成就大師|動物 50 級|動物 100 級|解鎖 20 名角色|解鎖 20 套造型|時尚達人|頭像大師|打卡上班|持之以恆|嘿，朋友|好友滿堂|旗開得勝|快速對戰十勝|我有朋友|擊掌慶祝|並肩獲勝|兄弟連|連勝高手|夢幻隊伍|毫髮無傷|小菜一碟|決勝點|征戰四方|雙倍樂趣|我的規則|誰丟的？|運動家精神|誰笑到最後'.split('|');
const groups = ['總結','等級與收藏','週任務','好友組隊','快速對戰','自訂房','頒獎台'];
const trophies = rows(section('## 4.','## 5.')).map(([id,name,req,method,time],i) => ({
  id:'t-'+id, achievementId:'a-'+id, nameEn:name.slice(0,-3), nameZh:names[i], grade:name.at(-2),
  category:groups[i===0?0:i<7?1:i<9?2:i<11?3:i<13?4:i<17?3:i===18?3:i<22?4:i<26?5:6],
  requirementZh:req,
  methodZh:id==='twice-the-fun'?'在有空位的自訂房，用第二手把按 L1 + R1 加入本機玩家。確認分割畫面，完成兩場到結算。':id==='platinum-animal'?'在規劃器核對遊戲內的 92 項進度，再到 PSN 手動確認金盃。':id==='level-100'?'搭配週任務、地圖與好友場累積 XP。若等級落後，量測近期 XP 再補進度。':id==='who-did-that'?'淘汰後轉為觀戰，場內能投擲時優先試魚，結算至少保留七名真人。Xbox 玩家有單場達成案例，PS5 能否跨場累計仍待核。':method,
  estimatedRange:time, sourceIds:['S1','S1b','S18',...({'twice-the-fun':['S16'],'fight-everywhere':['S8'],'ohhhhhh':['S12'],'my-rules':['S20'],'platinum-animal':['S4'],'who-did-that':['S21']}[id]||[])]
}));
const achievements = trophies.map(({id,achievementId,...entry},i) => ({
  ...entry,id:achievementId,trophyId:id,excludedFromTarget:i===0,updateId:'base',
  priority:i===0||[8,17,18,22,25,27].includes(i)?3:i>=19?2:1,
  scope:i===7||i===8?'week':[11,13,15,19,20,21,24,26,27].includes(i)?'match':'cumulative',
  modeConstraint:i===20||i===21?'快速對戰生存賽 Classic':i>=11&&i<=19?'快速對戰':i>=22&&i<=25?'自訂房／觀戰':'依條件',
}));
const missionNames = '歡迎來到派對|尼莫飆速|四位科學家|我悟了|遵命，船長！|尼莫船長|稱職船員|猛獸船員|保持呼吸|我的島！|嘿，威爾森'.split('|');
rows(section('### 5.1','### 5.2')).forEach(([id,nameEn,requirementZh,time],i) => {
  const task = ['實驗室','黑帆','荒島求生'][i<4?0:i<8?1:2];
  achievements.push({id:'a-'+id,nameEn,nameZh:missionNames[i],category:task,requirementZh,
    updateId:i<2?'base':i<4?'1.3.2.0':'1.6.0.0',coOp:i===6||i===7,priority:Number(time[1]),estimatedRange:time.slice(3),
    scope:'mission',modeConstraint:'任務 · '+task,sourceIds:i===2||i===3?['S2','S11']:i===10?['S2','S10','S23']:['S2','S10','S15']});
});
const mapNames = '一番街|颱風|斷箭|凜冬將至|風洞|黑洞實驗室|破橋|鱷魚谷|破冰船|棒棒糖工廠|毛茸茸的救贖|走進遊戲|安全漂浮|投石機|電擊球|猛獸冰球|猛獸美式足球|猛獸足球|加法特擂台'.split('|');
const mapAchievementNames = [
 '地表最強動物|冰塊|再見了|正義從天而降','海軍水獺|滴水不沾|關上艙口|煙火',
 '終極警探|安全著陸|螺旋槳特技','生還者|荒野求生|熱狗','風中之犬|迎風取勝|門後的狗|破壞王',
 '神秘人|黑洞倖存者|亞瑟的夢|不可能的任務','滑鐵盧橋|和平菁英|泰山',
 '逃離鱷魚|風平浪靜|衝浪狗|水庫狗','冰上之犬|傑克與蘿絲|穩如泰山',
 '糖果工廠主人|少即是多|我回來了','火車進站|工作犬|生質燃料|達奇的計畫',
 '一級玩家|鑽石商人|淘金客|不朽格鬥','帶我飛向月球|天外奇蹟|礦車墜落|氣球快攻',
 '全面戰爭|拆彈專家|投石機貴賓','霹靂一擊|電擊傷害|一人包辦|壓哨進球',
 '威猛鴨隊|完美防守|保齡球貓','超級盃|球即武器|快跑，阿甘','金足|帽子戲法|開場閃擊','毛量級冠軍|靈巧如貓|鐵拳麥克',
];
const roundIds = new Set('ice-block justice-rains-from-above superdry fireworks touch-down not-like-pat-roach man-vs-wild hot-dog chill-in-the-wind dog-behind-the-door wreck-it-ralph the-vortigaunts mission-impossible peace-elite tarzan still-waters surfer-dogs reservoir-dogs jack-and-rose smooth-operator the-klaw run-forrest-run roy-makaay nimble-as-a-cat iron-mike'.split(' '));
const urgentIds = new Set('fireworks mission-impossible still-waters balloon-runner the-klaw run-forrest-run roy-makaay iron-mike'.split(' '));
const commaBeforeMethod = new Set('superdry chill-in-the-wind dog-behind-the-door arthurs-dream jack-and-rose working-dog balloon-runner bowling-alley-cat run-forrest-run roy-makaay'.split(' '));
function mapGuide(text,suffix,first){
  if(first) return {requirementZh:'在本圖的快速對戰 Classic 贏 5 整場。'};
  const separator=commaBeforeMethod.has(suffix)?'，':'；';
  const offset=text.indexOf(separator);
  const requirementZh=offset<0?text:text.slice(0,offset)+'。';
  const tip=offset<0?'':text.slice(offset+1);
  const knownMethod=suffix==='ice-block'?'Xbox 社群做法是在霧覆蓋場地後，以冰槍朝牆反彈凍住自己。先用一般遊玩確認冰槍機制與時機，PS5 未實測。':'';
  const methodZh=knownMethod||tip;
  return methodZh?{requirementZh,methodZh}:{requirementZh};
}
const maps = section('### 5.2','### 5.3').split('\n#### ').slice(1).map((block,i) => {
  const nameEn = block.split('\n')[0].replace(/\s*[（(]\d+[）)]$/, '');
  const id=slug(nameEn);
  const achievementIds = rows(block).map(([nameEn,priority,requirementZh],j) => {
    const suffix=slug(nameEn);
    const achievementId='a-'+id+'-'+suffix;
    achievements.push({id:achievementId,nameEn,nameZh:mapAchievementNames[i].split('|')[j],mapId:id,category:'地圖',
      ...mapGuide(requirementZh,suffix,j===0),
      priority:Number(priority[1]),scope:j===0?'cumulative':roundIds.has(suffix)?'round':'match',
      ...(j===0?{target:5}:{}),urgent:urgentIds.has(suffix),updateId:i===18?'1.8.0.0':'base',
      modeConstraint:j===0?'快速對戰 Classic':'快速對戰',sourceIds:['S2','S13','S15',...(suffix==='ice-block'?['S22']:[])]});
    return achievementId;
  });
  return {id,nameEn,nameZh:mapNames[i],mode:i<9||i===18?'生存賽':'得分賽',achievementIds,customEligible:'unknown',sourceIds:['S2','S8','S10']};
});
const kartNames = ['安全第一','飛快又毛茸茸','秋名山猛獸'];
rows(section('### 5.3','### 5.4')).forEach(([id,nameEn,requirementZh,estimatedRange],i) => achievements.push({
  id:'a-'+id,nameEn,nameZh:kartNames[i],category:'卡丁車',requirementZh,estimatedRange,priority:i===0?1:2,scope:'match',
  updateId:'1.7.0.0',modeConstraint:'快速對戰 · 尼莫卡丁車',sourceIds:['S2','S13','S15']
}));
const crisisNames = '飛向無限|新曙光|抱歉，戴夫|巨石碑|呼喚|督察傳說|陶土恐懼|海中瘋狂'.split('|');
rows(section('### 5.4','### 5.5')).forEach(([id,nameEn,requirementZh],i) => achievements.push({
  id:'a-'+id,nameEn,nameZh:crisisNames[i],category:i<4?'太空危機':'工廠危機',requirementZh,priority:3,scope:'cumulative',
  estimatedRange:'每組數小時至十多小時，依角色與隊伍變動',updateId:'1.13.4.0',target:[20,15,5,3][i%4],
  coOp:true,modeConstraint:'危機模式 · 有效房型待核',sourceIds:['S2','S13','S15','S19']
}));
const stageNames = '確認版本與遊玩條件|實驗室通關與探索|啟動三週任務|好友組隊與快速對戰|黑帆與荒島求生|Classic 地圖與賽前速查|七人私房與分割畫面|領取獎勵與補等級|補到 92 項成就|確認全獎盃'.split('|');
const stageRoutes = ['sources','missions','trophies','trophies','missions','maps','trophies','trophies','planner','trophies'];
const stageActions = {
  R02:'在遊戲內確認週任務與重置倒數。先完成 4 項，再在同一週清完全部。每週結束前回遊戲核對，累計三次連續全清。',
  R05:'進入快速對戰 Classic，投票或開場前按地圖名稱查閱成就條件，先做時間窗較短的項目。賽後在遊戲內確認成就已解鎖，再勾選該項；五勝條件以整場勝利為單位。',
  R06:'私房先安排 7–8 名真人並保留至結算。先贏一張測試圖並核對遊戲內是否計入，再替換不同地圖、輪流安排隊伍，直到遊戲確認 20 勝。可順做觀戰投擲與頒獎台；分割畫面和修改設定杯另依獎盃條件完成。',
  R07:'邊玩邊領等級、成就及週任務獎勵。在遊戲內查看目前等級、已解鎖的角色、造型和頭像。若等級落後，繼續快速對戰；自訂 XP 可能有每日上限。',
  R08:'先對照遊戲內已取得的成就，在遊戲成就清單逐項勾選。全獎盃必做列於最前，其他項目可從優先推薦開始，再依個人擅長的地圖或模式挑選較難項目。'
};
const mapTrophyIds = ['t-ohhhhhh','t-piece-of-cake','t-match-point'];
const stages = rows(section('## 3.','## 4.')).map(([time,actions,warnings],i) => ({
  id:time.split(' / ')[0],time:time.split(' / ')[1],title:stageNames[i],actions:stageActions[time.split(' / ')[0]]||actions,warnings,route:stageRoutes[i],
  achievementIds: i===1?achievements.filter(a=>a.category==='實驗室').map(a=>a.id):i===4?achievements.filter(a=>['黑帆','荒島求生'].includes(a.category)).map(a=>a.id):[],
  trophyIds:i===5?mapTrophyIds:[[],[],['週任務'],['好友組隊','快速對戰'],[],[],['自訂房','頒獎台'],['等級與收藏'],['總結'],[]][i]
    .flatMap(category=>trophies.filter(t=>t.category===category&&!mapTrophyIds.includes(t.id)).map(t=>t.id)),
  sourceIds:[['S17','S7'],['S11'],['S5'],['S5','S18'],['S10'],['S2','S5'],['S8','S16','S18'],['S5','S9'],['S4','S18'],['S18']][i]
}));
for(const achievement of achievements) {
  achievement.eligibleOnPS5 = 'unknown';
  achievement.verification = achievement.trophyId ? 'PSN 條件已對照；遊戲內計數待核' : '跨平台清單；PS5 待核';
  achievement.recommendedReason = achievement.priority===1?'可控或順路':achievement.priority===2?'依場次、地圖或任務表現':'需要較多協作、時間或時機';
}
const data = {dataVersion:'1.0.0',sourceHash:createHash('sha256').update(spec).digest('hex'),sources,trophies,achievements,maps,stages};
const output = 'export default '+JSON.stringify(data,null,2)+';\n';
if (process.argv.includes('--check')) {
  if ((await fs.readFile(new URL('./dist/catalog.js',import.meta.url),'utf8')).replace(/\r\n/g,'\n')!==output) throw Error('攻略資料需重產');
} else await fs.writeFile(new URL('./dist/catalog.js',import.meta.url),output);
