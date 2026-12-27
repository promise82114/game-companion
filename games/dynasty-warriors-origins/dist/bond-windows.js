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
  {battleId:'ch01-guangzong',title:'第一章末・旅店書信',action:'從廣宗之戰開始，結算後先開旅店「書信」。打完黃巾軍決戰及張角對決後各再查一次；回冀州村落進第二章時也查劉備來信。記下實際夾帶 3 枚的寄件人、信名和讀取前後累計。',source:'coins-early',related:['coin-letter-ch01','letter-liu-bei-2']},
  {battleId:'ch02-attendants',title:'第二章・袁紹邀約',action:'從十常侍之亂開始。結算後在旅店讀袁紹來信，再赴約接修練。書信、見面與修練分開記錄。這封武將邀約與第二章末 3 枚古錢信的對應尚待核對。',source:'bonds'},
  {battleId:'ch02-sishui',title:'第二章末・旅店書信與陳宮',action:'從汜水關之戰開始，戰後去長安附近找陳宮。「阻止皇帝暗殺計畫」的 3 枚已核對，下一次握手的提示要分開確認。虎牢關戰後回旅店查章末 3 枚古錢信的寄件人和標題。',source:'coins-early',related:['request-chen-gong-4','coin-letter-ch02']},
  {battleId:'ch02-hulao',title:'第三章開幕・劉備、孫堅、甘寧',action:'虎牢關戰後進第三章，確認水鏡庵開放，逐封讀劉備、孫堅和甘寧的信並記附件。長沙的甘寧交流另有一枚，赴約時分開記。',source:'bond-letters',related:['letter-liu-bei-3','letter-sun-jian-3','letter-gan-ning-2']},
  {battleId:'wei-ch03-yan',title:'魏第三章・典韋修練邀約及交流',action:'兗州鎮壓戰前確認水鏡庵已開放，回旅店讀曹操來信，再找典韋接修練。先核對信件的附件；首組修練後與濮陽再戰後第二組修練的兩次交流，各已有 1 枚可對帳。',source:'wei-bond-letters',related:['letter-dian-wei-1','bond-event-dian-wei-2','bond-event-dian-wei-3']},
  {battleId:'shu-ch03-jieqiao',title:'蜀第三章・張郃來信',action:'走劉備軍的界橋之戰。結算後在旅店找張郃的邀約，讀完到大地圖赴約。書信與首次交流各拍一次古錢差值；第五章的後續交流另走曹操線。',source:'story-catalog'},
  {battleId:'wu-ch03-fan',title:'吳第三章・太史慈與兩孫',action:'從樊城攻略戰開始，戰後巡長沙找孫策、孫權。續推襄陽及小沛後，留意太史慈的交流和來信；找不到邀約時可回蜀北海先看他早期事件。',source:'bond-detail'},
  {battleId:'wei-ch04-wan',title:'魏第四章・荀攸、典韋及荀彧來信',action:'先在第二章董卓暗殺救荀攸，再打魏第四章宛城逃脫。戰後找荀攸接「平定南陽叛亂」，分開拍委託交付和接續交流。白馬延津後讀荀彧來信；若宛城救活典韋，這時找元化與典韋，最後交流另有一枚。',source:'wei-bond-letters',related:['request-xun-you-4','letter-xun-yu-2','bond-event-dian-wei-4']},
  {battleId:'shu-ch04-interception',title:'蜀第四章・龐統、月英及劉備',action:'從下邳迎擊戰前回村找龐統，等「尋找深山草」交付再查他的後續對話。下邳迎擊後找月英，打完袁術討伐後找劉備；逐件對照委託結算與返店後來信。',source:'ps5-community'},
  {battleId:'wu-ch04-shenting',title:'吳第四章・甘寧、孫堅與孫策',action:'先在牛渚出戰前查甘寧的章初來信。孫堅須自襄陽救起；神亭結算後找孫堅與元化接採草，到江夏附近找金瘡小草。再推到吳郡鎮壓救孫策，並續玩至第五章廬江平定後讀兩孫的信。',source:'request-fetch',related:['letter-gan-ning-3','request-sun-jian-5']},
  {battleId:'wei-ch05-ye',title:'魏第五章・夏侯惇、許褚、荀攸及尋物委託',action:'從官渡打完進魏第五章，鄴出戰前讀夏侯惇和許褚來信。許褚那封查「一起飽餐一頓吧」。荀攸「阻止徐州叛亂」交付時拍報酬；荀彧《三略》交付的 3 枚已對帳，交完再讀荀彧來信並另記附件。鄴戰後找兵士尋甄姬，再向甄姬接尋帶委託。',source:'request-sanlue',related:['letter-xu-chu-5','request-xun-you-5','request-li-dian-5','request-xun-yu-5','letter-xun-yu-3','request-zhenji-5']},
  {battleId:'wei-ch05-bailang',title:'魏第五章・郭嘉存活後來信',action:'從白狼山之戰開始並救郭嘉。在同一故事續玩，戰後先看郭嘉來信再找他談話，每一步各拍累計。',source:'bond-detail'},
  {battleId:'shu-ch05-bowangpo',title:'蜀第五章・諸葛亮的第二個委託',action:'先確認第三章諸葛亮的初次「擾亂太平之人」已交付。從蜀博望坡開始，結算後找諸葛亮接「擾亂太平之人・再」，並核對交付後旅店的信、領取提示與先後順序。',source:'bonds'},
  {battleId:'wu-ch05-lujiang',title:'吳第五章・周瑜、魯肅和呂蒙',action:'廬江平定戰後找周瑜「擾亂曹操軍」、魯肅「平定孫吳叛亂」和呂蒙「尋找六韜第二卷」。六韜與周瑜委託的各 3 枚已對帳，優先拍魯肅交付結算。夏口決戰後讀魯肅來信，再查呂蒙的平亂及凌統第二次切磋。',source:'wu-lujiang-requests',related:['request-zhou-yu-5','request-lu-su-5','request-lu-meng-4','letter-lu-su-3']},
  {battleId:'wu-ch05-lujiang',title:'吳第五章・太史慈、程普、孫尚香和兩孫來信',action:'廬江出戰前先確認太史慈與程普前置修練已交，回旅店查信。廬江平定後分開讀孫堅與孫策的信，再各自赴約。孫尚香先完成修練，廬江平定及黃祖討伐戰後都查她的來信。',source:'bond-letters',related:['letter-taishi-ci-3','letter-cheng-pu-3','letter-sun-jian-4','letter-sun-ce-5','letter-sun-shangxiang-3']},
  {battleId:'wu-ch05-chibi',title:'吳第五章・黃蓋片尾後交流',action:'從吳赤壁之戰開始，打完並看完片尾，在大地圖查黃蓋最後一次交流。若還沒開放，先在水鏡庵核對他的修練。',source:'bond-detail'}
];
