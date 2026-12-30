import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {allRows,battles,byId,byStage,categories,challenges,entries,fates,sources,sourceURL,trophies} from './dist/data.js';
import {coinChecks} from './dist/bond-windows.js';
import {kindIcon} from './dist/kind-icons.js';
import {applyDifferences,challengeResultId,coinTotal,currentRun,differences,done,edit,endingChanges,fateChanges,fresh,
  incomingProgress,nextBattle,revert,runStepChanges,trophyStats,validateProgress,visionPrerequisite} from './dist/model.js';

const config=JSON.parse(await fs.readFile(new URL('./module.json',import.meta.url),'utf8'));
assert.equal(config.cloudWritesEnabled,false);
assert.equal(config.publicationStatus,'research');
assert.equal(config.publishResearchPreview,true);
assert.equal(config.publicPath,'games/dynasty-warriors-origins/');
assert.equal(config.storagePrefix,'game-companion.dynasty-warriors-origins.');
assert.equal(allRows.length,byId.size,'所有追蹤項目使用獨立 ID');
for(const row of allRows) {
  assert.match(row.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(['base','visions','free-update'].includes(row.scope));
  assert.ok(row.nameZh&&row.evidence.length);
  if(['weapon','art'].includes(row.kind)) assert.ok(row.nameEn,row.id);
  for(const item of row.evidence){
    assert.ok(sources[item.sourceId],row.id);
    assert.match(item.checkedOn,/^\d{4}-\d{2}-\d{2}$/);
    assert.ok(item.confidence&&item.version,row.id);
  }
  assert.equal(new URL(sourceURL(row)).protocol,'https:');
  if(row.stageId) assert.ok(byStage.has(row.stageId),row.id);
  if(row.battleId) assert.equal(byId.get(row.battleId)?.kind,'battle',row.id);
  if(row.beforeId) assert.equal(byId.get(row.beforeId)?.kind,'battle',row.id);
  for(const extra of row.extraWindows||[])assert.equal(byId.get(extra.replace(/^!/,''))?.kind,'battle',row.id);
  if(row.rewardId) assert.ok(byId.has(row.rewardId),row.id);
  for(const required of row.requires||[])assert.ok(byId.has(required)||required==='base-clear',row.id);
  if(row.coins)assert.ok(Number.isInteger(row.coins)&&row.coins>0,row.id);
}
assert.equal(new Set(trophies.map(row=>row.psnOrder)).size,56);
const count=(kind,scope)=>entries.filter(row=>row.kind===kind&&(!scope||row.scope===scope)).length;
assert.deepEqual(Object.fromEntries(['platinum','gold','silver','bronze'].map(tier=>
  [tier,trophies.filter(row=>row.scope==='base'&&row.tier===tier).length])),{platinum:1,gold:3,silver:12,bronze:28});
assert.equal(trophies.filter(row=>row.scope==='visions'&&row.tier==='bronze').length,11);
assert.equal(trophies.filter(row=>row.scope==='visions'&&row.tier==='silver').length,1);
assert.equal(entries.filter(row=>row.id.startsWith('coin-ground-')).length,48);
assert.equal(count('peace-reward'),30);assert.equal(count('waymark'),10);
assert.equal(challenges.filter(row=>row.coins).length,15);
assert.equal(challenges.reduce((sum,row)=>sum+(row.coins||0),0),160);
assert.equal(byId.get('challenge-wei-ch03-puyang-2-gear').rewardId,'weapon-podao-7');
assert.equal(byId.get('challenge-wei-ch03-puyang-2-gear').rewardKind,'weapon');
assert.equal(byId.get('challenge-dlc-dong-luoyang-boss-extra').rewardKind,'mount');
const oldCoinChallenge=byId.get('challenge-ch01-wan-coins');
const oldResult=challengeResultId(oldCoinChallenge);
const legacyCoinProgress=fresh();
legacyCoinProgress.done[oldCoinChallenge.id]={value:true};
assert.equal(coinTotal(legacyCoinProgress),10);
assert.equal(done(legacyCoinProgress,oldResult),true);
const coinStore={update:async callback=>callback(legacyCoinProgress)};
const {progress:uncheckedCoinProgress,undo:coinUndo}=await edit(coinStore,
  ()=>[{group:'done',id:oldCoinChallenge.id,value:false}]);
assert.equal(coinTotal(uncheckedCoinProgress),0);
assert.equal(done(uncheckedCoinProgress,oldResult),false);
await revert(coinStore,coinUndo);
assert.equal(coinTotal(legacyCoinProgress),10);
assert.equal(done(legacyCoinProgress,oldResult),true);
const legacyRedHare=fresh();
legacyRedHare.done['challenge-shu-ch04-lu-bu-gear']={value:true};
assert.equal(done(legacyRedHare,'mount-red-hare'),true);
assert.equal(done(legacyRedHare,'challenge-wei-ch04-lu-bu-gear'),true);
const identifiedCoins=allRows.reduce((sum,row)=>sum+(row.coins||0),0);
assert.equal(identifiedCoins,396);
for (const id of ['xiahou-dun-5','li-dian-4','li-dian-5','xun-yu-4','zhenji-4','pang-tong-4']) {
  const row=byId.get('request-'+id);
  assert.equal(row.coins,3,id);
  assert.equal(row.evidence[0].sourceId,'request-coins',id);
  assert.ok(row.battleId||row.stageId,id);
}
const sanlue=byId.get('request-xun-yu-5');
assert.equal(sanlue.coins,3);
assert.equal(sanlue.beforeId,'wei-ch05-ye');
assert.equal(sanlue.region,'yu');
assert.deepEqual(sanlue.evidence.map(ref=>ref.sourceId),['request-fetch','request-sanlue','wei-bond-letters']);
for(const [number,battleId] of [[2,'wei-ch03-yan'],[3,'wei-ch03-puyang-2'],[4,'wei-ch04-baima']]) {
  const row=byId.get('bond-event-dian-wei-'+number);
  assert.equal(row.coins,1);
  assert.equal(row.battleId,battleId);
  assert.equal(row.evidence[0].sourceId,'dian-wei-coins');
}
for(const id of ['request-xun-you-4','request-xun-you-5','request-lu-su-5']) {
  assert.equal(byId.get(id).coins,0);
  assert.match(byId.get(id).researchNote,/報酬待 PS5 核對/);
  assert.doesNotMatch(byId.get(id).action,/報酬待 PS5 核對/);
}
assert.equal(byId.get('request-zhenji-5').reward,'七星廓落帶');
assert.equal(byId.get('request-zhenji-5').coins,0);
assert.equal(coinChecks.length,16);
for (const row of coinChecks) {
  assert.equal(byId.get(row.battleId)?.kind,'battle',row.title);
  assert.ok(sources[row.source],row.title);
  assert.equal(row.coins,undefined,row.title);
  for(const id of row.related||[]) assert.ok(byId.has(id),id);
}
const officerLetters=entries.filter(row=>row.kind==='letter');
assert.equal(officerLetters.length,22);
assert.ok(officerLetters.every(row=>row.officer&&(row.battleId||row.beforeId)&&row.coins===undefined));
const categoryDrawings=Object.keys(categories).map(kind=>kindIcon(kind).replace(/^<svg[^>]*>/,''));
assert.equal(new Set(categoryDrawings).size,categoryDrawings.length);
for(const kind of ['all',...Object.keys(categories),'challenge','trophy','battle','fate']) {
  assert.match(kindIcon(kind),/<svg.+<\/svg>/);
}
for(const [kind,scope,total] of [['weapon','base',88],['weapon','visions',18],['art','base',109],['art','visions',33],
  ['mount','base',9],['accessory','base',35],['officer','base',45],['secret','visions',14],['training','visions',38],
  ['training','base',162],['training-ground','visions',26],['tactic','base',17],['companion','base',9],
  ['mission','base',48],['music','base',92],['music','visions',10]]) assert.equal(count(kind,scope),total,kind+scope);
const missions=entries.filter(row=>row.kind==='mission');
assert.equal(new Set(missions.map(row=>row.nameEn)).size,48);
assert.ok(missions.every(row=>row.reward&&row.region&&(row.stageId||row.chapter||row.battleId||row.beforeId||row.postgame)));
const ground=entries.filter(row=>row.kind==='training-ground');
assert.deepEqual(['一般鍛鍊','武器練武','試練'].map(type=>ground.filter(row=>row.type===type).length),[7,12,7]);
assert.ok(ground.every(row=>row.objective&&row.repeatReward&&row.battleId));
assert.equal(byId.get('training-ground-practice-2').rewardId,'art-visions-bow-9');
assert.equal(byId.get('record-each-battle').battleId,'wei-ch04-baima');
assert.equal(byId.get('record-wu-chibi-music').kind,'music');
assert.equal(battles.filter(row=>row.scope==='visions').length,20);
assert.equal(challenges.filter(row=>row.scope==='visions').length,13);
assert.equal(fates.length,6);

let progress=fresh();
const store={async update(mutator) {
  const next=mutator(structuredClone(progress));
  validateProgress(next);
  next.revision=progress.revision+1;
  progress=next;
  return next;
}};
assert.equal(nextBattle(progress).id,'ch01-village');
assert.equal(currentRun(progress).route,'shu');
const marked=await edit(store,p=>runStepChanges(p,'ch01-village',true));
assert.equal(nextBattle(progress).id,'ch01-zhang-fei');
assert.equal(done(progress,'ch01-village'),true);
assert.equal(trophyStats(progress).base,0);
await revert(store,marked.undo);
assert.equal(nextBattle(progress).id,'ch01-village');
const coin='coin-ground-you-01', award='peace-you-tier-1';
await edit(store,()=>[{group:'done',id:coin,value:true},{group:'done',id:award,value:true}]);
await edit(store,()=>[{group:'counters',id:'coins',value:500}]);
assert.equal(coinTotal(progress),4);
assert.equal(done(progress,'accessory-war-god'),false);
assert.equal(done(progress,'peace-level-you-1'),false);
const edited=await edit(store,()=>[{group:'done',id:coin,value:false}]);
await edit(store,()=>[{group:'done',id:coin,value:true}]);
await assert.rejects(revert(store,edited.undo),/同一欄位/);

const baseline=structuredClone(progress);
const preview=structuredClone(progress);
preview.dataVersion='2026-12-27.1';
preview.moduleVersion='0.1.0';
preview.runFates['first~fate-shu-ch05-changban']={value:true,note:'舊版故事改命'};
for(const id of ['mission-ji-yellow','record-wu-chibi-music','training-ground-weapon-10','bond-event-xiahou-yuan-1']){
  preview.done[id]={value:true,note:'研究預覽舊資料'};
}
const restored=incomingProgress(preview);
for(const id of Object.keys(preview.done))assert.equal(done(restored,id),true,id);
assert.equal(coinTotal(restored),5);
assert.equal(done(restored,'fate-shu-ch05-changban'),true);
restored.done['fate-shu-ch05-changban']={value:false};
assert.equal(done(restored,'fate-shu-ch05-changban'),false);
assert.equal(restored.runFates['first~fate-shu-ch05-changban'].note,'舊版故事改命');
const incoming=structuredClone(progress);
incoming.done['retired-id']={value:true,note:'合成舊版欄位'};
incoming.metadata={localTest:true};
const diff=differences(progress,incoming);
assert.equal(diff.length,2);
assert.ok(diff.every(row=>row.unknown));
const merged=applyDifferences(structuredClone(progress),diff,new Set([0,1]),false);
assert.equal(merged.done['retired-id'].note,'合成舊版欄位');
assert.ok(merged.metadata.localTest);
assert.equal(nextBattle(merged).id,'ch01-village');
assert.throws(()=>incomingProgress({...baseline,gameId:'other'}),/不相容/);
assert.throws(()=>incomingProgress({...baseline,schemaVersion:0}),/不相容/);
assert.throws(()=>incomingProgress(JSON.parse('{"__proto__":{"polluted":true}}')),/不安全/);
assert.throws(()=>incomingProgress({...baseline,counters:{kills:{value:-1}}}),/非負整數/);

await edit(store,()=>[{group:'runs',id:'wei-test',value:{route:'wei',start:'wei-ch05-bailang',mode:'story-start'}},
  {group:'settings',id:'activeRun',value:'wei-test'}]);
await edit(store,()=>[{group:'done',id:'fate-wei-ch05-bailang',value:true}]);
assert.throws(()=>fateChanges(progress,'fate-wei-ch05-chibi',true),/郭嘉/);
await edit(store,p=>fateChanges(p,'fate-wei-ch05-bailang',true));
await edit(store,p=>fateChanges(p,'fate-wei-ch05-chibi',true));
assert.throws(()=>endingChanges(progress,'wei','true',true),/仍缺改命/);
assert.match(visionPrerequisite(progress,'dlc-dong'),/本篇第一章/);
assert.equal(byId.get('challenge-wei-ch05-huarong-gear').rewardId,'mount-lightning');

console.log(JSON.stringify({game:config.gameId,battles:battles.length,collections:entries.length,ultimate:challenges.length,trophies:trophies.length,
  groundCoins:entries.filter(row=>row.id.startsWith('coin-ground-')).length,baseTraining:count('training','base'),requests:count('request'),
  identifiedCoins,missions:count('mission'),story:count('record'),music:count('music'),trainingGround:ground.length,publication:config.publicationStatus}));
