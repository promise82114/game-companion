import {weaponTypes, weaponRows, artRows} from './catalog-rows.js';
import {englishNames} from './catalog-names.js';
import {people, events, train, request} from './bond-rows.js';
import {supplementalTraining} from './training-extra.js';
import {locateBond} from './bond-windows.js';

const checkedOn = '2026-12-27';
export function evidence(sourceId, confidence = 'community', fields = {}) {
  return [{sourceId, checkedOn, confidence, version: '來源未逐筆標記 PS5 版本', ...fields}];
}

const record = (id, kind, nameZh, action, source, extra = {}) => ({
  id, scope: 'base', kind, nameZh, action, evidence: evidence(source), ...extra
});

export const regions = [
  ['you', '幽州', ['粕毛', '共鳴耳墜', '仙丹']], ['ji', '冀州', ['蘆毛', '武藝書・鼓哮', '武藝書・明月陣']],
  ['yan', '兗州', ['活力香', '武藝書・奮迅', '玄武甲']], ['yu', '豫州', ['回生環', '武藝書・把雲連斬', '駿足香']],
  ['jing', '荊州', ['黑鹿毛', '武藝書・伏虎擊', '白虎牙']], ['liang', '涼州', ['武藝書・千龍亂突', '栗毛', '30,000 金']],
  ['sili', '司隸', ['勇往戰鼓', '吳子兵法', '無雙紐帶']], ['qing', '青州', ['剛力束帶', '武藝書・虎亂擊', '練氣丸']],
  ['xu', '徐州', ['武藝書・虎口', '武藝書・流形', '鬥神杯']], ['yang', '揚州', ['虎韜兵法', '孫子兵法', '50,000 金']]
];

const groundPoints = [
  ['you', [[1,'幽州道標旁','ch01-zhang-fei'],[16,'白狼山南側','ch02-you']]],
  ['ji', [[2,'黎陽港北邊','ch01-guangyang'],[3,'黎陽港西北側','ch01-guangyang'],[4,'黎陽港西邊','ch01-guangyang']]],
  ['yan', [[5,'濮陽西側','ch01-yingchuan'],[6,'濮陽東側','ch01-yingchuan'],[7,'兗州道標以東','ch01-yingchuan'],[15,'虎牢關東南','ch02-hulao'],[30,'小沛北邊','wei-ch03-xu']]],
  ['yu', [[8,'兗州道標以南','ch01-yingchuan'],[9,'豫州道標以東（圖示 09）','ch01-yingchuan'],[10,'豫州道標以東（圖示 10）','ch01-yingchuan'],[46,'汝南西北','shu-ch05-runan'],[47,'汝南南面','shu-ch05-runan']]],
  ['jing', [[11,'宛城東北','ch01-wan'],[12,'宛城正面（圖示 12）','ch01-wan'],[13,'宛城正面（圖示 13）','ch01-wan'],[14,'宛城側面','ch01-wan'],[20,'江夏西面','ch02-jing'],[21,'長沙西邊','ch02-jing'],[22,'長沙東邊','ch02-jing'],[44,'襄陽西邊','wu-ch03-xiangyang'],[45,'襄陽東南','wu-ch03-xiangyang']]],
  ['liang', [[48,'涼州道標以西空地','ch02-liang']]],
  ['sili', [[17,'安邑北面','ch02-white-wave'],[18,'長安南邊','ch02-assassination'],[19,'虎牢關西邊','ch02-hulao'],[23,'洛陽以東','ch02-assassination']]],
  ['qing', [[24,'平原東邊','shu-ch03-jieqiao'],[25,'北海西南','shu-ch03-beihai'],[26,'青州道標以東','shu-ch03-beihai']]],
  ['xu', [[27,'下邳城以東','wei-ch03-xu'],[28,'下邳城邊（圖示 28）','wei-ch03-xu'],[29,'小沛以南','shu-ch03-xiaopei'],[34,'下邳城南面','shu-ch04-interception'],[35,'下邳東南','shu-ch04-interception']]],
  ['yang', [[31,'壽春西北','wu-ch03-lujiang'],[32,'壽春東南','wu-ch03-lujiang'],[33,'濡須港以北','wu-ch03-lujiang'],[36,'柴桑西北','wu-ch04-niuzhu'],[37,'柴桑西南','wu-ch04-niuzhu'],[38,'虎林港以南（圖示 38）','wu-ch04-niuzhu'],[39,'虎林港以南（圖示 39）','wu-ch04-niuzhu'],[40,'虎林港東南','wu-ch04-niuzhu'],[41,'吳城南面（圖示 41）','wu-ch04-conquest-wu'],[42,'吳城南面（圖示 42）','wu-ch04-conquest-wu'],[43,'吳城西面','wu-ch04-conquest-wu']]]
];

export const groundCoins = groundPoints.flatMap(([region, points]) => points.map(([number, position, battleId]) => {
  const ref = String(number).padStart(2, '0');
  const area = regions.find(([id]) => id === region)[1];
  return record('coin-ground-' + region + '-' + ref, 'coin', area + '古錢幣 ' + ref,
    position + '。到近處用靈鳥之眼掃地面金光；沒開路時回頭補。所列戰役是順路提醒。',
    number === 48 ? 'coins-early' : 'coins', {
      region, location: position, battleId, coins: 1, aliases: ['古錢', '古幣', 'old coin', '#' + number, '古钱币'], replay: 'map-revisit',
      evidence: number === 48?evidence('coins-early','community',{sourceLocator:'32'}):
        [...evidence('coins','community',{sourceLocator:ref}),...evidence('coins-jp','community',{sourceLocator:ref})]
    });
}));

export const peace = regions.flatMap(([region, name, rewards]) => [
  record('waymark-' + region, 'waymark', name + '道標', '到州內道標互動並確認大地圖已解鎖。', 'coins', {region, replay:'map-revisit'}),
  ...rewards.flatMap((reward, i) => {
    const tier = i + 1;
    return [
      record('peace-level-' + region + '-' + tier, 'peace-level', name + '太平 ' + tier + ' 級',
        '完成本州的戰役、任務或突發戰。以地圖顯示的太平階級確認。', 'coins', {region, replay:'map-revisit'}),
      record('peace-' + region + '-tier-' + tier, 'peace-reward', name + '太平 ' + tier + ' 級領獎',
        '地圖道標顯示禮盒後，到當地領取 ' + reward + '、古錢 3、輝石 5。', 'coins',
        {region, coins:3, reward, requires:['peace-level-' + region + '-' + tier], replay:'map-revisit'})
    ];
  })
]);

export const exchanges = [
  [5,'1,000 金'], [10,'吸生護符'], [20,'輝石 10'], [40,'10,000 金'],
  [70,'輝石 20'], [100,'求錢咒符'], [140,'30,000 金'], [180,'求功咒符'],
  [230,'輝石 50'], [280,'求器咒符'], [350,'輝石 100'], [400,'無雙紐帶'], [450,'仙丹'], [500,'武神帶鈎']
].map(([threshold, reward]) => record('coin-reward-' + threshold, 'exchange', reward + ' · ' + threshold + ' 古錢',
  '累計古錢達 ' + threshold + '，到薊附近的水鏡庵找司馬徽領取 ' + reward + '。', 'retreat',
  {threshold, reward, replay:'map-revisit'}));

const baseAccessories = [
  ['ziluan','紫鸞帶鈎','初始裝備','ch01-village'],['bird','大鳥翼','潁川後讀旅店信','ch01-yingchuan'],
  ['divine-bird','神鳥翼','宛城後讀旅店信','ch01-wan'],['turtle','古龜甲','宛城後讀旅店信','ch01-wan'],
  ['vermillion','朱雀翼','孫尚香情誼滿後讀來信'],['tiger','猛虎牙','完成平定豫州之任'],
  ['spirit-tiger','靈虎牙','完成平定徐州之任'],['white-tiger','白虎牙','荊州太平第三級領獎'],
  ['divine-turtle','神龜甲','虎牢關後讀旅店信','ch02-hulao'],['xuanwu','玄武甲','兗州太平第三級領獎'],
  ['armor','金剛鎧','完成平定冀州黃巾之任'],['qilin','麒麟角','完成平定冀州之任'],
  ['bracers','化勁手甲','完成救援討伐軍之任'],['advance','勇往戰鼓','司隸太平第一級領獎'],
  ['siege','破城戰鼓','完成冀州討伐賊寇之任'],['healing','吸生護符','水鏡庵累計 10 枚領獎'],
  ['iron','鐵甲手','完成平定荊州反賊之任'],['physician','神醫青囊','完成操練袁紹軍之任'],
  ['revival','回生環','豫州太平第一級領獎'],['cup','鬥神杯','徐州太平第三級領獎'],
  ['might','剛力束帶','青州太平第一級領獎'],['tiger-strategy','虎韜兵法','揚州太平第一級領獎'],
  ['wuzi','吳子兵法','司隸太平第二級領獎'],['sunzi','孫子兵法','揚州太平第二級領獎'],
  ['jade-blade','戰神玉刀','完成章 5 任一路線勢力演習'],
  ['fortune','求錢咒符','水鏡庵累計 100 枚領獎'],['merit','求功咒符','水鏡庵累計 180 枚領獎'],
  ['equipment','求器咒符','水鏡庵累計 280 枚領獎'],['resonance','共鳴耳墜','幽州太平第二級領獎'],
  ['seven-stars','七星廓落帶','完成甄姬委託'],['red-dragon','赤龍爪','完成任一勢力的比武大賽'],
  ['blue-dragon','青龍膽','魏章 5 村落救援青州，或吳、蜀完成徐州義勇之任'],
  ['war-god','武神帶鈎','水鏡庵累計 500 枚領獎'],
  ['zhuhe','朱和帶鈎','先補孫堅、孫策滿情誼，從吳真線赤壁開始續打片尾。回村核對後日談；全太平與夢幻激鬥是否前置仍有分歧。','wu-ch05-chibi'],
  ['huanglong','黃龍玉璧','全州太平滿後，讀旅店白鸞來信並完成夢幻激鬥。']
];
export const accessories = baseAccessories.map(([slug, name, action, battleId]) =>
  record('accessory-' + slug, 'accessory', name, action, 'items', {
    battleId, ...(slug === 'zhuhe' ? {evidence:evidence('records','conflict')} : {})
  }));

export const mounts = [
  ['bay','鹿毛','宛城之戰後，討伐軍營地以西找馬商。','ch01-wan'],
  ['dapple','粕毛','領幽州太平一級獎。'],['chestnut','栗毛','領涼州太平二級獎。'],
  ['gray','蘆毛','領冀州太平一級獎。'],['black','黑鹿毛','領荊州太平一級獎。'],
  ['dilu','的盧','蜀赤壁究極通關，保至少六名友將。','shu-ch05-chibi'],
  ['lightning','爪黃飛電','走魏普通線華容道究極，保至少七名友將。','wei-ch05-huarong'],
  ['shadow','絕影','魏宛城逃脫戰究極；依挑戰提示守南據點，阻止投石。','wei-ch04-wan'],
  ['red-hare','赤兔馬','魏或蜀章 4 下邳對呂布，選究極，避開肉包且全程不用攜帶品。','wei-ch04-lu-bu']
].map(([slug,name,action,battleId]) => record('mount-' + slug,'mount',name,action,'items',{battleId}));

export const weapons = weaponRows.map(([id, name, type, rank, unlock, place]) => {
  const scope = type >= 10 ? 'visions' : id.endsWith('-gold') ? 'free-update' : 'base';
  return record(id,'weapon',name,[unlock,place].filter(Boolean).join(' · '),'weapons',{
    scope, nameEn:englishNames[id], type:weaponTypes[type][1], rank, optional:scope === 'free-update',
    evidence:scope === 'free-update' ? evidence('updates','official',{version:'PS5 1.003.000'}) : evidence('weapons')
  });
});

export const arts = artRows.map(([id,name,type,scope,bravery,mastery,action]) => record(id,'art',name,action,'arts',{
  scope, type:weaponTypes[type]?.[1] || '通用', bravery, mastery, nameEn:englishNames[id]
}));

export const tactics = [
  ['突擊','Charge'],['齊射','Volley'],['防衛命令','Order to Defend'],['鼓舞','Encouragement'],
  ['防禦陣形','Defensive'],['火箭齊射','Flaming Volley'],['騎馬突擊','Mounted Charge'],
  ['護衛命令','Order to Protect'],['槍壁陣形','Spear Wall'],['激勵','Invigoration'],
  ['投石','Stone Throw'],['包圍陣形','Encirclement'],['進軍命令','Order to March'],
  ['威喝','Battle Roar'],['猛擊陣形','Ceaseless Fury'],['粉碎岩彈','Catapult Barrage'],['戰車突擊','Chariot Charge']
].map(([name, nameEn], i) => record('tactic-' + (i+1),'tactic',name,
  i < 2 ? '初期可用。編入部隊之後，進戰實際發動一次。' : '增加護衛兵上限後到部隊編成核查；達門檻再編入戰鬥實際發動。',
  'tactics',{nameEn}));

export const officers = people.filter(([slug]) => slug !== 'yuanhua').map(([slug,name,nameEn,chapter,route]) =>
  record('officer-' + slug,'officer',name,'在水鏡庵查看情誼，完成交流、修練及相關委託，再確認是否已到上限。',
    'bonds',{nameEn,chapter,route,officer:slug,replay:'story-start',sourcePath:'officers/'+slug+'/'}));
const personName = id => people.find(([slug]) => slug === id)[1];
const linkOfficer = officer => ({officer, replay:'story-start', sourcePath:'officers/'+officer+'/'});

const bondCoinLocations = {
  'xiahou-yuan-1':'第一章後期討伐軍營地旁','zhang-fei-2':'第二章初北平附近',
  'xiahou-dun-3':'第二章後期聯合軍營地旁','yue-jin-1':'第三章初濮陽南側',
  'zhou-cang-1':'第三章初鄴附近',
  'han-dang-1':'第一章末濮陽附近','li-dian-1':'第二章末濮陽附近','chen-gong-1':'第二章末長安附近',
  'gan-ning-1':'第二章後期長沙附近','gan-ning-2':'第三章初長沙附近','cheng-pu-1':'第二章後期江夏附近',
  'jia-xu-1':'第三章初徐城附近','zhang-liao-1':'第三章初濮陽東側','zhenji-1':'第三章初平原附近'
};
const dianWeiCoinEvents = {
  'dian-wei-2':['wei-ch03-yan','第三章開放水鏡庵後讀曹操來信，找典韋接首組修練。完成後再找典韋看第一次情誼交流，核對古錢 1 枚。兗州鎮壓是回溯起點。'],
  'dian-wei-3':['wei-ch03-puyang-2','濮陽再戰後找典韋接第二組修練。完成後再找典韋看第二次情誼交流，核對古錢 1 枚。'],
  'dian-wei-4':['wei-ch04-baima','從宛城逃脫戰開始救典韋，留在同一故事推至白馬延津結算。找元化及典韋看最後一次情誼交流，核對古錢 1 枚。']
};
export const bondEvents = events.map(([slug,officer,label,window]) => {
  const location=bondCoinLocations[slug];
  const dianWei=dianWeiCoinEvents[slug];
  const coinBattle={
    'xiahou-yuan-1':'ch01-guangzong','zhang-fei-2':'ch02-you',
    'xiahou-dun-3':'ch02-sishui','yue-jin-1':'ch02-hulao','zhou-cang-1':'ch02-hulao'
  }[slug];
  return record('bond-event-' + slug,'bond',personName(officer) + '・' + label + ' ' + slug.split('-').at(-1),
    dianWei?.[1]||'在大地圖找握手圖示，讀信後再確認交流。'+(location?'在'+location+'核對古錢 1 枚。':''),
    'bonds',{window,...linkOfficer(officer),...locateBond(window),...(coinBattle?{battleId:coinBattle,stageId:undefined}:{}),
      ...(!dianWei?{roadRoutine:'bond',roadAction:location?'地點：'+location+'。':''}:{}),
      eventType:window.includes('來信')?'書信與交流':label==='交流'?'情誼對話':'修練受注',...(location?{
      coins:1,evidence:[...evidence('coins-early'),...evidence('bonds')]
    }:dianWei?{battleId:dianWei[0],coins:1,sourcePath:undefined,
      evidence:[...evidence('dian-wei-coins'),...evidence('bond-detail'),...evidence('wei-bond-letters')]}:{})});
});

export const coinLetters = [
  ['ch01','ch01-yellow-turbans','第一章末'],['ch02','ch02-hulao','第二章末']
].map(([chapter,battleId,name])=>record('coin-letter-'+chapter,'coin',name+'旅店來信・古錢',
  '於'+name+'查旅店來信，有一封記錄夾帶古錢 3 枚。寄件人與精確發送節點待核，依實際領取確認。','coins-early',
  {coins:3,battleId,eventType:'書信',replay:'story-start',evidence:evidence('coins-early','community-partial')}));

export const officerLetters = [
  ['yuan-shao-1','yuan-shao','十常侍之亂後的邀約','ch02-attendants','結算後進旅店，讀袁紹的書信並查大地圖交流。'],
  ['yuan-shao-2','yuan-shao','界橋之戰後的邀約','shu-ch03-jieqiao','完成劉備軍界橋後，讀袁紹寫來的邀約，再去赴約。'],
  ['yuan-shao-3','yuan-shao','白馬延津後的來信','wei-ch04-baima','魏白馬延津結算後進旅店讀信，留意後續袁紹交流。'],
  ['zhang-he-1','zhang-he','界橋之戰後的邀約','shu-ch03-jieqiao','完成劉備軍界橋後，讀張郃的邀約再赴約。','bond-detail'],
  ['dian-wei-1','dian-wei','第三章修練邀約','!wei-ch03-yan','第三章開放水鏡庵後先讀曹操的來信，赴約後再找典韋接修練。','wei-bond-letters'],
  ['xiahou-dun-4','xiahou-dun','第五章初的來信','wei-ch05-ye','完成魏第四章夏侯惇的委託及訓練後，推到第五章初，進旅店讀夏侯惇來信。','bond-detail'],
  ['guo-jia-3','guo-jia','白狼山救援後的來信','wei-ch05-bailang','同一故事在白狼山救郭嘉，戰後讀郭嘉來信再赴約。','bond-detail'],
  ['yueying-3','yueying','第四章委託交付後的來信','shu-ch04-interception','完成月英的委託，打完一場後回旅店讀月英來信，再回去確認情誼。下邳迎擊是回溯起點。','bond-detail'],
  ['liu-bei-2','liu-bei','第二章初來信','!ch02-you','從第一章張角對決後回冀州村落，推到第二章開幕，在幽州鎮壓戰前讀劉備來信。與第二章末信分開核對。','early-liu-letter'],
  ['liu-bei-3','liu-bei','第三章初來信','ch02-hulao','從虎牢關之戰推到第三章開幕，進旅店讀劉備來信，再赴約。','bonds'],
  ['sun-jian-3','sun-jian','第三章初來信','ch02-hulao','虎牢關戰後推進第三章，確認水鏡庵已開放，讀孫堅來信，再去見他。','bond-letters'],
  ['gan-ning-2','gan-ning','第三章初來信','ch02-hulao','虎牢關戰後推進第三章，先讀甘寧來信，再去長沙附近找他，分開核對兩次取得提示。','bond-letters'],
  ['gan-ning-3','gan-ning','吳第四章初來信','!wu-ch04-niuzhu','走孫家線到第四章，在牛渚出戰前先讀甘寧來信，再赴約。','bond-detail'],
  ['xu-chu-5','xu-chu','一起飽餐一頓吧','!wei-ch05-ye','從魏第五章鄴之戰前查旅店。完成許褚的前置修練或斡旋後查這封信，再找許褚赴約。','coins-zh-screen'],
  ['xun-yu-2','xun-yu','白馬延津後來信','wei-ch04-baima','先交「曹操軍操練・再」，白馬延津戰後回旅店讀荀彧的來信，再赴約。','wei-bond-letters'],
  ['xun-yu-3','xun-yu','三略交付後來信','!wei-ch05-ye','魏第五章初找荀彧接「尋找三略」。交付後回旅店讀荀彧來信，再找他談話，逐次核對取得提示。','wei-bond-letters'],
  ['cheng-pu-3','cheng-pu','吳第五章修練後來信','!wu-ch05-lujiang','從廬江出戰前開始。確認襄陽後那組修練已交付，再查程普來信和赴約地點。','bond-detail'],
  ['taishi-ci-3','taishi-ci','吳第五章修練後來信','!wu-ch05-lujiang','先走蜀北海完成早期見面，再從吳神亭接後續修練。到第五章初讀太史慈來信，再赴約。','bond-letters'],
  ['sun-jian-4','sun-jian','廬江平定後來信','wu-ch05-lujiang','同一故事救孫堅與孫策，完成神亭後的採草委託。廬江平定後讀孫堅來信，再個別赴約。','bond-letters'],
  ['sun-ce-5','sun-ce','廬江平定後來信','wu-ch05-lujiang','在吳郡鎮壓救孫策並續玩同一故事。廬江平定後讀孫策來信，再去見他。','bond-letters'],
  ['sun-shangxiang-3','sun-shangxiang','吳第五章修練後來信','wu-ch05-lujiang','完成孫尚香的前置修練。武將表列廬江平定後讀信，另一份攻略讀到的時點是黃祖討伐後。兩戰結算後都可查旅店，再赴約。','bond-detail'],
  ['lu-su-3','lu-su','夏口決戰後來信','wu-ch05-xiakou','完成魯肅的平亂委託，夏口決戰後回旅店讀魯肅來信，再確認後續交流。','bonds']
].map(([slug,officer,label,battleId,action,source])=>record('letter-'+slug,'letter',
  personName(officer)+'・'+label,action,source||'bonds',
  {officer,...(battleId.startsWith('!')?{beforeId:battleId.slice(1)}:{battleId}),eventType:'書信',replay:'story-start',
    researchNote:slug==='xu-chu-5'?'附件待 PS5 核對。':'信名與附件待 PS5 核對。',
    sourcePath:source==='bonds'?'officers/'+officer+'/':undefined,
    evidence:[...evidence(source||'bonds',slug==='sun-shangxiang-3'?'conflict':'community-partial'),
      ...(slug==='xu-chu-5'?evidence('bond-detail'):slug==='sun-shangxiang-3'?evidence('bonds'):[])]}));

const conflictingTraining = {
  'xu-shu-2-3':{
    trigger:'另有矛強化蓄力 200 的紀錄，依遊戲修練欄為準',
    action:'另一份表為矛強化蓄力 200，繁中表列魏第 4 章，另有蜀下邳迎擊前的窗口。請先看本人遊戲的修練欄。'
  },
  'zhang-jiao-1-1':{
    trigger:'另有收擊 10 次的紀錄，依遊戲修練欄為準',
    action:'另一份表寫收擊 10 次，繁中表寫 20。此項用同一紀錄，請依 PS5 委託面板確認。'
  }
};
export const baseTraining = [
  ...train.map(([slug,officer,target,count,window]) => {
    const conflict=conflictingTraining[slug];
    return record('training-' + slug,'training',personName(officer) + '・' + target + ' ' + count,
      '先受注，再依遊戲完成指定動作。回旅店或對話確認登錄。'+(conflict?.action||''),'bonds',{
        window,...linkOfficer(officer),...locateBond(window),eventType:'修練',
        ...(conflict?{roadAction:conflict.action,roadTrigger:conflict.trigger,
          evidence:[...evidence('bonds','conflict'), ...evidence('training-guide','conflict')]}:{roadRoutine:'training',roadAction:''})
      });
  }),
  ...supplementalTraining.map(([officer,rank,target,count,beforeId,window,locator,uncertainty])=>
    record('training-supplement-'+officer+'-'+locator,'training',personName(officer)+'・'+target+' '+count,
      '接受修練後完成標示的動作與次數，再確認登錄。'+uncertainty,'training-guide',{
        ...linkOfficer(officer),...locateBond(window||''),sourcePath:undefined,beforeId,eventType:'修練',
        window:window||undefined,
        roadAction:uncertainty||'',...(!uncertainty?{roadRoutine:'training'}:{}),
        researchNote:'來源列於情誼第 '+rank+' 階的目標。'+(window?'':'最晚接取節點待核。'),
        evidence:evidence('training-guide',uncertainty?'conflict':'community',{sourceLocator:locator})}))
];

const requestCoinChecks = {
  'xiahou-dun-5':'從魏第四章宛城逃脫戰前開始，找夏侯惇接個人委託「曹操軍操練」。',
  'li-dian-4':'從魏第四章宛城逃脫戰前開始，找李典接委託。去地圖指示處和老人交談取《司馬法》，回李典交付。',
  'li-dian-5':'從魏第五章鄴之戰前開始；先完成《司馬法》委託。找李典接取後，往平原附近找老人取《禮記》。',
  'xun-yu-4':'從魏第四章下邳進攻戰開始，戰後找荀彧。核對個人委託「曹操軍操練・再」的標題，和大地圖上的勢力任務各自確認。',
  'zhenji-4':'從魏第五章鄴之戰開始。結算後先查地圖上找人的兵士，完成搜尋後再跟甄姬推進情誼。',
  'pang-tong-4':'從蜀第四章下邳迎擊戰前開始。回村找龐統接受，循委託標示採集，交付後進旅店再出來查後續對話。'
};
const requestResearch = {
  'xun-yu-5':{
    action:'魏第四章官渡之戰後、進第五章時查荀彧情誼（來源記為第 3 階）。鄴之戰前找荀彧接取，往豫州許縣東側水邊找老人取《三略》，回荀彧交付。',
    roadTrigger:'進第五章查荀彧情誼，鄴之戰前找荀彧接委託',
    beforeId:'wei-ch05-ye',region:'yu',coins:3,evidence:[...evidence('request-fetch'),...evidence('request-sanlue'),...evidence('wei-bond-letters')]
  },
  'lu-meng-4':{
    action:'吳第五章廬江平定後找呂蒙。到揚州壽春附近的水田和老人交談，取《六韜》第二卷，再回呂蒙交付。',
    evidence:[...evidence('request-fetch'),...evidence('bonds')]
  },
  'zhenji-5':{
    action:'魏第五章從鄴之戰開始。戰後先做「尋找甄姬」並見甄姬，再查第二項尋物委託；到司隸虎牢關一帶找帶，交還甄姬。',
    region:'sili',reward:'七星廓落帶',evidence:[...evidence('request-fetch'),...evidence('bonds')]
  },
  'xun-you-4':{
    action:'先在第二章董卓暗殺戰救出荀攸；宛城逃脫結算後到大地圖找他並完成委託。交付與後續交流分開看古錢差值。',
    evidence:evidence('wei-bond-letters','community-partial')
  },
  'xun-you-5':{
    action:'先交第四章的「平定南陽叛亂」。官渡後進魏第五章，在鄴出戰前找荀攸，逐次核對交付與接續交流的提示。',
    beforeId:'wei-ch05-ye',evidence:evidence('wei-bond-letters','community-partial')
  },
  'lu-su-5':{
    action:'吳第五章廬江平定後找魯肅，交付「平定孫吳叛亂」。交付與夏口戰後收到的魯肅來信分開核對。',
    evidence:[...evidence('bonds','community-partial'),...evidence('wu-lujiang-requests','community-partial')]
  },
  'chen-gong-4':{
    nameZh:'阻止皇帝暗殺計畫',
    action:'第二章汜水關之後先看長安附近的陳宮。若沒出現，推到虎牢關戰後再找他。交付委託後，再分開確認後續握手。',
    evidence:[...evidence('coins-zh-screen'),...evidence('bonds')]
  }
};
export const requests = request.map(([slug,officer,name,windows,location,rewards,coins])=>{
  const hint=requestCoinChecks[slug];
  const research=requestResearch[slug];
  const window=[...new Set(windows)].join(' ／ ');
  const where=windows.map(locateBond).find(item=>item.battleId)||locateBond(window);
  const confirmedCoins=hint?3:research?.coins??coins;
  const reward=research?.reward??rewards.find(r=>!/古錢/.test(r));
  const rewardText=confirmedCoins?'交付確認古錢 '+confirmedCoins+' 枚。':reward?'已知報酬 '+reward:'';
  const roadAction=[research?.action||hint?.replace(/^從魏第四章宛城逃脫戰前開始，/,'')||
    ('找'+personName(officer)+'接委託。'+(location?'地點：'+location+'。':'')),
    !confirmedCoins&&reward?'報酬：'+reward+'。':''].join('');
  return record('request-'+slug,'request',research?.nameZh||name,
    [research?.action||hint||personName(officer)+'的委託',research?.action?'':location,'交付後核對紀錄',rewardText].filter(Boolean).join(' · '),
    'bonds',{...where,window,region:research?.region??regions.find(([,label])=>label===location)?.[0],eventType:'委託',
      reward,coins:confirmedCoins,roadAction,...linkOfficer(officer),
      roadTrigger:research?.roadTrigger||(slug==='xiahou-dun-5'?'找夏侯惇接委託':undefined),
      ...(rewardText?{}:{researchNote:'交付報酬待 PS5 核對。'}),
      ...(research?.nameZh?{aliases:[name]}:{}),
      ...(research?.beforeId?{beforeId:research.beforeId}:{}),
      ...(research?.evidence?{sourcePath:undefined,evidence:research.evidence}:hint?
        {sourcePath:undefined,evidence:[...evidence('request-coins'),...evidence('bonds'),...evidence('bond-detail')]}:
        research?{evidence:evidence('bonds','community-partial')}:{})});
});

export const companionWins = [
  ['xiahou-dun','夏侯惇','wei-ch03-puyang-2'],['guo-jia','郭嘉','wei-ch03-puyang-2'],['zhang-liao','張遼','wei-ch04-assault-xiapi'],
  ['huang-gai','黃蓋','wu-ch03-xiangyang'],['zhou-yu','周瑜','wu-ch03-danyang'],['sun-shangxiang','孫尚香','wu-ch05-lujiang'],
  ['guan-yu','關羽','shu-ch03-jieqiao'],['zhang-fei','張飛','shu-ch05-changban'],['zhao-yun','趙雲','shu-ch05-changban']
].map(([id,name,battleId]) => record('companion-win-' + id,'companion',name,'出戰前選為同行武將，完成一場勝利。','routes',{battleId}));

export const weaponWins = weaponTypes.slice(0,9).map(([id,name]) => record('weapon-win-' + id,
  'weapon-win',name + '勝利一次','以這類武器帶入一場戰鬥並取得勝利，再用不同武器補下一場。','psn'));

export const updates = [
  record('mount-gold-hare','mount','金兔','坐騎功能開放後讀旅店來信。','updates',{
    scope:'free-update', optional:true, nameEn:'Gold Hare', evidence:evidence('updates','official',{version:'PS5 1.008.000'})}),
  record('outfit-lion-dragon','outfit','獅龍鎧','於據點更換服裝選擇；官方英語名 Lion Dragon Armor。','updates',{
    scope:'free-update', optional:true, nameEn:'Lion Dragon Armor', evidence:evidence('updates','official',{version:'PS5 1.005.000'})}),
  record('outfit-yellow-turban','outfit','黃巾裝束','更新後於據點更換服裝查看。','updates',{
    scope:'free-update', optional:true, nameEn:'Yellow Turban Attire', evidence:evidence('updates','official',{version:'PS5 1.007.000'})})
];
