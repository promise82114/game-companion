import {battles} from './roadmap.js';
import {evidence, weapons, arts} from './collections.js';

export const challengeRewardTypes={
  coin:'古錢',weapon:'武器',art:'武藝',mount:'坐騎',accessory:'飾品',
  bodyguard:'護衛兵擴充',item:'攜帶品',money:'金錢'
};
const extraRewardTypes={'護衛兵 +1':'bodyguard','無雙紐帶':'item','練氣丸':'item','仙丹':'item','50,000 金':'money'};
const challengeHints={
  'challenge-wei-ch05-huarong-gear':'請選魏普通故事的華容道。',
  'challenge-wu-ch05-chibi-coins':'請選挑戰面板顯示古錢報酬的赤壁戰況。',
  'challenge-wei-ch05-chibi-weapon':'赤壁有不同戰況，出戰前先核對挑戰面板。',
  'challenge-dlc-zhang-final-weapon':'另有來源寫八名，請依所選戰況的挑戰面板。',
  'challenge-dlc-lu-xiapi-extra':'旅店與戰中曾分別顯示十九、二十名，請以本次戰中面板核對。'
};

const coinChallenges = [
  ['ch01-wan',10,'五分鐘內由衝車破門。','先清中南據點與砲車路上的將領；車到門前時留下護衛，先打貼近衝車的敵人。'],
  ['ch01-zhang-jiao',10,'張角獨立對決七分鐘內獲勝。','第一段保留鬥氣；黃風天雷時集中清兵解除後立刻回打張角。'],
  ['ch02-attendants',10,'主角擊破九名宦官。','左側暗門、東廊暗門、南廳、東南監牢都查；搶在友軍前取最後一擊。'],
  ['wei-ch03-puyang',10,'十分鐘內取得十個據點。','連續清據點，不追呂布；看戰場資訊確保未遺漏靠邊的旗。'],
  ['wu-ch03-fan',10,'成功執行火箭齊射。','先保衝車到位。戰術可用後對密集敵軍找判定，再收黃祖。'],
  ['wu-ch03-lujiang',10,'十分鐘內擊敗陸康。','直接開往陸康的城門，給孫權孫策解圍後迅速突入。'],
  ['shu-ch03-xu',10,'曹操軍團開拔前擊敗曹操。','保住劉備與陶謙的最低安全線後，沿可通的路趕往曹操，別等軍團移動。'],
  ['wei-ch04-xiaopei',10,'勝利時至少九名友將存活。','提前上北峽谷高台清弓兵，隨時回看走散的友軍。'],
  ['wu-ch04-conquest-wu',10,'王朗與嚴白虎合軍前擊破兩人。','中央擊退董襲後查北方捷徑，從東北嚴白虎殺到西北王朗。'],
  ['shu-ch04-yuan-shu',10,'阻止袁術軍團每一次大戰術。','等戰術提示後循標的打斷，還有未處理的戰術時別先收尾。'],
  ['wei-ch05-bowangpo',10,'阻止全部火計。','火攻預警出現就標記執行將領，依次去截，再打劉備。'],
  ['wu-ch05-kuaiji',10,'三分鐘內佔領中央據點。','開局趕往中央，以打斷與爆發把守將清掉，再回孫權周邊。'],
  ['wu-ch05-chibi',15,'十分鐘內擊敗黃蓋。','先處理東西來敵使曹操船隊登岸；黃蓋可到達後立刻轉打。用可看見古錢報酬的戰況進場。'],
  ['shu-ch05-xinye',10,'十分鐘內獲勝。','東側據點拿下後循風入陣，出陣再查下一個入口，保住徐庶與劉備。'],
  ['shu-ch05-huarong',15,'十五分鐘內獲勝。','追向最後軍團交戰區；前段不要折回清所有小兵，收尾直攻曹操。']
];
const highWeapons = [
  ['ch01-yellow-turbans','sword','十五分鐘內瓦解張寶軍團。','先推主戰線，避開與條件無關的零散據點；用範圍武藝瓦解軍團。'],
  ['shu-ch03-jieqiao','spear','三分鐘內擊敗麴義。','開戰即往麴義方向急行，留爆發給目標。'],
  ['shu-ch03-xiaopei','gauntlets','十分鐘內擊敗孫策。','保持劉備本陣安全後集中讓通往孫策的路打開。'],
  ['wu-ch03-xiangyang','wheels','擊敗劉表。','先通向劉表所在戰區；孫堅的改命與本挑戰分開安排。'],
  ['shu-ch05-bowangpo','podao','在李典和于禁進入火攻據點前擊破兩人。','不要等射火提示才找路；按軍團移動方向提早攔截。'],
  ['wei-ch05-chibi','staff','二十一分鐘內獲勝。','先對照赤壁所用戰況，火起時護撤退路，備機動武藝並避免遠距追擊。'],
  ['wei-ch04-xiapi','pikes','先擊敗張遼，全程不發動水攻。','開局跳過東水閘，走可達路線先打張遼。'],
  ['wei-ch05-changban','lance','十一分鐘內擊敗張飛和趙雲。','路口以打通行軍為主，確認兩人都已擊破再追劉備。'],
  ['wei-ch04-assault-xiapi','crescent','關羽抵下邳城前擊敗他。','先取西側據點，開通道後立刻截關羽。'],
  ['ch02-hulao','halberd','擊破呂布，再擊敗董卓完成戰役。','在張遼之後注意呂布出現位置；保留覺醒，在最後一段用。'],
  ['dlc-zhang-final','bow','保住至少九名黃巾武將。','先救右上何儀、何曼，再回中央西側替周倉解圍。擊破馬騰後趕赴北東據點，最後拆曹操與董卓大軍。另有來源列八名，先確認自己面板。'],
  ['dlc-lu-revolt','rope','郭汜軍團出發前瓦解李傕軍團。','首個點後不跟大隊繞南側，走西路直闖李傕軍團。']
];
const highGear = [
  ['wei-ch04-wan','mount-shadow','阻止南方據點的投石準備。','先守南方據點，截要架投石車的敵將；驗證欄以遊戲所顯示波次為準。'],
  ['wei-ch04-lu-bu','mount-red-hare','不撿肉包、不用攜帶品並獲勝。','肉包掉落區用側閃離開。留覺醒到呂布最後階段；蜀同場也能取得同一獎勵。'],
  ['shu-ch04-lu-bu','mount-red-hare','不撿肉包、不用攜帶品並獲勝。','可從蜀線對呂布回放；已在魏線拿到赤兔時此場可選做。'],
  ['wei-ch05-huarong','mount-lightning','曹操撤離成功，至少七名友將存活。','從魏普通華容道回放，優先清正在壓迫落單友將的追兵。魏真線會跳過。'],
  ['shu-ch05-chibi','mount-dilu','獲勝時至少六名友將存活。','保敵徐庶無法回士氣，回援黃血友軍再跟北面聯軍攻曹操。'],
  ['ch01-guangzong','猛虎爬咬亂','黃巾援軍抵達前瓦解張角大軍。','由西面逼近張角，避免先斬會觸發援軍的裴元紹。'],
  ['ch02-wang-yun','空旋舞','護送王允到終點，全程體力維持至少六成。','王允到每個轉角時先靠近再前進，立刻擊回貼他出現的刺客。'],
  ['ch02-assassination','裂空輪','脫離前擊破賈詡與張遼。','先到東南牢房救荀攸分散呂布注意，再往西擊破兩個目標，最後護曹操撤離。'],
  ['wei-ch03-puyang-2','鬼哭滅牙','進入濮陽城內後擊敗呂布。','先讓呂布退回城內；等可進城後再用爆發。'],
  ['shu-ch04-baima','不壞一刀','十五分鐘內救援白馬城。','先在東邊截王修，確認救援戰況後進白馬城，不要只追擊顏良。'],
  ['shu-ch04-xiapi','旋刃疾風','袁術援兵抵達前獲勝。','走東路先清水閘、保工兵開水攻，再直入城找陳宮和呂布。'],
  ['wu-ch05-huangzu','地裂崩擊','凌統存活至結算。','黃祖退出時不要只追甘寧，先看凌統所處戰線。'],
  ['wu-ch05-xiakou','虎嘯風炎舞','不擊敗甘寧，瓦解黃祖的大軍團。','甘寧繞襲時只解本陣壓力，留住他回頭打黃祖軍團。'],
  ['shu-ch05-changban','氣炎沖天矛','八分鐘內讓全部友軍與劉備會合。','先清橋頭與撤離道路的威脅，每隊均確認已會合。'],
  ['shu-ch04-guan-yu','六合神氣功','六分鐘內突破第五關隘。','去第三關前跳過溝壑避盾兵；打掉第五關秦琪後立刻回頭截夏侯惇，讓第五關開門。']
];
const otherChallenges = [
  ['shu-ch03-rescue-lu','護衛兵 +1','擊敗袁紹。','跳過單純護送勝法，往東北袁紹主陣攻擊。'],
  ['wei-ch05-bailang','護衛兵 +1','二十分鐘內擊敗袁尚。','顧曹操主隊後掃開去袁尚軍團的路；想單純做此項可以用普通故事。'],
  ['wu-ch04-yuan-shu','無雙紐帶','瓦解兩個軍團且不能讓它們先會合。','先去東門外看由東南北上的楊弘，攔下後再拆橋蕤。'],
  ['dlc-zhang-rescue','練氣丸','張角全程體力至少六成。','解包圍後貼著張角走，敵軍再追上時先打貼身武將。'],
  ['dlc-zhang-qing','accessory-tactician','沒有任何平民敗走。','開場中央清三將，先短援較近營地再騎馬到遠處清光圍軍；第三波回第一處。'],
  ['dlc-dong-zhang-rang','50,000 金','董卓抵達前擊敗張讓。','王允開門後不要再和董卓並行，直找張讓。'],
  ['dlc-dong-hulao','練氣丸','三分鐘內瓦解顏良軍團。','開場直奔東側顏良大軍，先用攜帶品和範圍武藝拆軍團，達標後再清其他敵軍。'],
  ['dlc-dong-luoyang','無雙紐帶','董卓全程至少六成血，且擊破敵方全部武將。','貼近護送，遇追兵先清再查名單，把漏將補在撤離前。'],
  ['dlc-dong-luoyang-boss','mount-red-hare-reins','十分鐘內擊敗呂布與貂蟬。','不要連續追閃避中的敵人；等出招後回擊，把覺醒留來收尾。'],
  ['dlc-yuan-jieqiao','50,000 金','擊破趙雲。','穩住中央本陣，趙雲出現後轉目標，別先讓戰役結束。'],
  ['dlc-yuan-emperor','鬥霸蓋世','十八分鐘內獲勝，馬車體力全程至少七成。','貼車沿路斬將；出口混戰時先趕離壓車部隊，再打曹操。'],
  ['dlc-yuan-guandu','仙丹','擊破呂布。','先護東北據點，呂布上場後留爆發擊破再收官渡。'],
  ['dlc-lu-xiapi','緋炎簪','以戰中至少二十名友方武將存活為目標。','旅店有玩家讀到十九名，戰中讀到二十名。解圍後截東北水閘，回中央清掉壓迫友軍的敵將，結算前核對存活人數。'],
  ['dlc-lu-xu','無雙紐帶','十八分鐘內獲勝。','先用軍略削弱決戰前的曹軍，計時開始後朝曹操推進。']
];

function challenge(battleId, key, reward, objective, action, extra) {
  const battle = battles.find(row => row.id === battleId);
  const id='challenge-' + battleId + '-' + key;
  return {
    id, nameZh:battle.nameZh, kind:'challenge', scope:battle.scope,
    battleId, reward, objective, action, hint:challengeHints[id], requiresPostgame:true, replay:'battle-replay',
    evidence:battle.scope==='base'?evidence(key==='gear'?'ultimate-all':'ultimate',extra.confidence||'community'):
      [...evidence('vision-ultimate-routes',extra.confidence||'community'),...evidence('vision-ultimate')], ...extra
  };
}
export const challenges = [
  ...coinChallenges.map(([id,coins,objective,action]) => challenge(id,'coins',coins+' 古錢',objective,action,{coins,rewardKind:'coin'})),
  ...highWeapons.map(([id,key,objective,action]) => {
    const gear = weapons.find(row=>row.id==='weapon-' + key + '-8');
    return challenge(id,'weapon',gear.nameZh,objective,action,{rewardId:gear.id,rewardKind:'weapon',confidence:key==='bow'?'conflict':'community'});
  }),
  ...highGear.map(([id,gear,objective,action]) => {
    const item=arts.find(row=>row.nameZh===gear)||weapons.find(row=>row.nameZh===gear);
    return challenge(id,'gear',gear.startsWith('mount-')?null:gear,objective,action,{
      rewardId:item?.id||(gear.startsWith('mount-')?gear:null),
      rewardKind:item?.kind||'mount'});
  }),
  ...otherChallenges.map(([id,gear,objective,action]) => {
    const art=arts.find(row=>row.nameZh===gear);
    const rewardId=art?.id||(['accessory-','mount-'].some(prefix=>gear.startsWith(prefix))?gear:null);
    return challenge(id,'extra',rewardId?null:gear,objective,action,{
      rewardId,rewardKind:art?.kind||(rewardId?rewardId.split('-')[0]:extraRewardTypes[gear]),
      confidence:id==='dlc-lu-xiapi'?'conflict':'community'
    });
  })
];
