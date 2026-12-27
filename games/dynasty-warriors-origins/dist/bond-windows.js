import {battles,stages} from './roadmap.js';

const baseBattles=battles.filter(row=>row.scope==='base').sort((a,b)=>b.nameZh.length-a.nameZh.length);
const stageById=new Map(stages.map(stage=>[stage.id,stage]));
const chapterNumber={一:1,二:2,三:3,四:4,五:5};
const sides=[[/曹操|曹軍|魏線/,'wei'],[/孫家|孫策軍|吳線/,'wu'],[/劉備|蜀線/,'shu']];

export function locateBond(text) {
  const chapterLabel=text.match(/第\s*([1-5一二三四五])\s*章/)?.[1];
  const chapter=chapterNumber[chapterLabel]||Number(chapterLabel)||undefined;
  const route=chapter&&chapter<3?'shared':sides.find(([pattern])=>pattern.test(text))?.[1];
  const matches=baseBattles.filter(row=>{
    const stage=stageById.get(row.stageId);
    if (chapter&&stage.chapter!==chapter||route&&stage.route!==route) return false;
    const name=row.nameZh.replace('吳郡壓制戰','吳郡(?:壓制|攻略)戰');
    return new RegExp('(?:完成|通過|結束|打完|在)'+name).test(text);
  });
  const battle=matches.length&&matches.filter(row=>row.nameZh.length===matches[0].nameZh.length).length===1?matches[0]:undefined;
  if (battle) return {stageId:battle.stageId,battleId:battle.id};
  const stage=stages.find(item=>item.chapter===chapter&&item.route===route);
  return stage?{stageId:stage.id}:chapter?{chapter}:{};
}

// These entries are PS5 verification steps. They carry no coin quantities or completion flags.
export const coinChecks=[
  {battleId:'ch01-guangzong',title:'第一章末・旅店書信',action:'從廣宗之戰開始，結算後先開旅店「書信」。打完黃巾軍決戰及張角對決後各再查一次。記下夾帶 3 枚古錢的那封信的標題、寄件人和讀取前後累計。',source:'coins-early'},
  {battleId:'ch02-attendants',title:'第二章・袁紹邀約',action:'從十常侍之亂開始。結算後在旅店讀袁紹來信，再赴約接修練。書信、見面與修練分開記錄。這封武將邀約與第二章末 3 枚古錢信的對應尚待核對。',source:'bonds'},
  {battleId:'ch02-sishui',title:'第二章末・旅店書信與陳宮',action:'從汜水關之戰開始。戰後查長安附近的陳宮委託和後續握手，交付與交流分開記錄。虎牢關戰後回旅店核對章末另有 3 枚古錢的書信，記寄件人與標題。',source:'coins-early'},
  {battleId:'ch02-hulao',title:'第三章開幕・劉備、孫堅、甘寧',action:'從虎牢關之戰開始，打完進第三章。逐封核對劉備、孫堅和甘寧的信；甘寧在長沙的交流另有一枚，讀信和到場握手分開量差值。',source:'bonds'},
  {battleId:'wei-ch03-yan',title:'魏第三章・典韋來信',action:'從兗州鎮壓戰前開旅店，找典韋寄來的修練邀請。讀信後、見典韋後、完成修練後分別看提示，後續握手也單獨對帳。',source:'bond-detail'},
  {battleId:'shu-ch03-jieqiao',title:'蜀第三章・張郃來信',action:'走劉備軍的界橋之戰。結算後在旅店找張郃的邀約，讀完到大地圖赴約。書信與首次交流各拍一次古錢差值；第五章的後續交流另走曹操線。',source:'story-catalog'},
  {battleId:'wu-ch03-fan',title:'吳第三章・太史慈與兩孫',action:'從樊城攻略戰開始，戰後巡長沙找孫策、孫權。續推襄陽及小沛後，留意太史慈的交流和來信；找不到邀約時可回蜀北海先看他早期事件。',source:'bond-detail'},
  {battleId:'wei-ch04-wan',title:'魏第四章・荀攸和典韋',action:'先在第二章董卓暗殺救荀攸，再由魏第四章宛城逃脫開始。讀荀攸來信並交付「平定南陽叛亂」；若救活典韋，推到白馬延津後找元化與典韋，區分書信與對話的領取提示。',source:'ps5-community'},
  {battleId:'shu-ch04-interception',title:'蜀第四章・龐統、月英及劉備',action:'從下邳迎擊戰前回村找龐統，等「尋找深山草」交付再查他的後續對話。下邳迎擊後找月英，打完袁術討伐後找劉備；逐件對照委託結算與返店後來信。',source:'ps5-community'},
  {battleId:'wu-ch04-shenting',title:'吳第四章・孫堅與孫策',action:'從襄陽走孫堅存活路線，再到神亭結算後找孫堅、元化，查看「尋找金瘡小草」。再推到吳郡鎮壓，走孫策獲救分歧，回旅店查兩人的後續來信或輪到的握手。',source:'ps5-community'},
  {battleId:'wei-ch05-ye',title:'魏第五章・夏侯惇、李典、荀彧及甄姬',action:'從鄴之戰前開旅店，找已完成前置委託的夏侯惇來信。到水鏡庵確認可交流名單；查李典「尋找禮記」及荀彧「尋找三略」。鄴之戰後找兵士接「尋找甄姬」，讀來信與交付時分別對帳。',source:'request-coins'},
  {battleId:'wei-ch05-bailang',title:'魏第五章・郭嘉存活後來信',action:'從白狼山之戰開始並救郭嘉。在同一故事續玩，戰後先看郭嘉來信再找他談話，每一步各拍累計。',source:'bond-detail'},
  {battleId:'shu-ch05-bowangpo',title:'蜀第五章・諸葛亮的第二個委託',action:'先確認第三章諸葛亮的初次「擾亂太平之人」已交付。從蜀博望坡開始，結算後找諸葛亮接「擾亂太平之人・再」，並核對交付後旅店的信、領取提示與先後順序。',source:'bonds'},
  {battleId:'wu-ch05-lujiang',title:'吳第五章・周瑜、魯肅和呂蒙',action:'從廬江平定戰開始。打完先讀旅店來信，查周瑜「擾亂曹操軍」、魯肅「平定孫吳叛亂」、呂蒙「尋找六韜第二卷」。夏口決戰後再查呂蒙的平亂及凌統的第二次切磋。',source:'request-coins'},
  {battleId:'wu-ch05-lujiang',title:'吳第五章・太史慈、程普、孫尚香和兩孫來信',action:'從廬江平定戰前開旅店找太史慈與程普的來信；結算後查孫尚香。若孫堅與孫策在這條故事都獲救，接著讀兩孫的來信，再個別赴約。',source:'bonds'},
  {battleId:'wu-ch05-chibi',title:'吳第五章・黃蓋片尾後交流',action:'從吳赤壁之戰開始，打完並看完片尾，在大地圖查黃蓋最後一次交流。若還沒開放，先在水鏡庵核對他的修練。',source:'bond-detail'}
];
