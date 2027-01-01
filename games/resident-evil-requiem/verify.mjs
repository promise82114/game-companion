import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {categories,collectibles,insanityCoins,rooms,safeCodes} from './dist/collectibles.js';
import {edges,mapNames,markers} from './dist/maps.js';
import {routes} from './dist/routes.js';
import {trophies} from './dist/trophies.js';
import {config,fresh,importDifferences,itemKey,mergeBackup,readBackup,validateProgress} from './dist/progress.js';
import {recipes,sources,stageSaves} from './dist/support.js';

const manifest=JSON.parse(await readFile(new URL('module.json',import.meta.url),'utf8'));
assert.equal(manifest.gameId,config.gameId);
assert.equal(manifest.storagePrefix,config.storagePrefix);
assert.equal(manifest.moduleVersion,config.moduleVersion);
assert.equal(manifest.progressSchema,fresh().schema);
assert.equal(manifest.cloudWritesEnabled,false);
assert.equal(manifest.publishResearchPreview,true);
assert.equal(manifest.entry,'dist/index.html');

const stages=Object.values(routes).flat();
const stagesById=new Map(stages.map(stage=>[stage.id,stage]));
assert.deepEqual(Object.values(routes).map(route=>route.length),[23,11,9]);
const ids=new Set();
function unique(id) {
  assert.ok(!ids.has(id),'重複 ID '+id);
  ids.add(id);
}
function evidence(refs) {
  assert.ok(refs.length);
  for (const ref of refs) assert.equal(new URL(sources[ref].url).protocol,'https:');
}
for (const [run,route] of Object.entries(routes)) {
  route.forEach((stage,index)=>{
    assert.equal(stage.id,run.toUpperCase()+'-'+String(index+1).padStart(2,'0'));
    assert.ok(stage.character&&stage.warning&&stage.title&&stage.steps.length);
    unique(stage.id);
    evidence(stage.sourceRefs);
    for (const step of stage.steps) {unique(step.id);assert.ok(step.label&&step.text.length>10);}
  });
}
assert.deepEqual(Object.fromEntries(['P','G','S','B'].map(g=>[g,trophies.filter(t=>t.grade===g).length])),{P:1,G:3,S:6,B:40});
trophies.forEach((item,index)=>{
  assert.equal(item.id,'tr-'+String(index+1).padStart(2,'0'));
  unique(item.id);evidence(item.sourceRefs);
  assert.ok(stagesById.has(item.stageId)&&item.condition&&item.original&&item.localizedName['zh-Hant']);
  assert.equal(item.localizationStatus,'psn-zh-tw-mirror');
  assert.ok(item.sourceRefs.includes('S24'));
});
assert.equal(trophies.find(item=>item.id==='tr-12').name,'菜鳥特務');
assert.deepEqual(trophies.find(item=>item.id==='tr-49').aliases,['滴藥不沾']);
for (const stage of routes.r2) {
  assert.ok(stage.videos.some(([, ,source])=>source==='S26'));
  for (const [time,label,source] of stage.videos) {
    assert.match(time,/^(?:\d+:)?\d{1,2}:[0-5]\d$/);
    assert.ok(label&&sources[source].url.startsWith('https://www.youtube.com/watch?v='));
  }
}
for (const stage of routes.r3) {
  assert.ok(stage.insanityNotes.length);
  for (const [kind,area,description,...refs] of stage.insanityNotes) {
    assert.ok(area&&description);
    if (kind==='待查') assert.equal(refs.length,0);
    else {
      assert.ok(['道具','敵人'].includes(kind));
      evidence(refs);
    }
  }
}
assert.equal(collectibles.length,139);
for (const [type,[,total,trophyId]] of Object.entries(categories)) {
  const items=collectibles.filter(i=>i.type===type);
  assert.equal(items.length,total);
  assert.deepEqual(items.map(i=>i.ordinal),Array.from({length:total},(_,i)=>i+1));
  for (const item of items) {
    assert.ok(item.id.startsWith(type+'-')&&stagesById.has(item.stageId)&&item.method&&item.warning&&item.recovery);
    unique(item.id);evidence(item.sourceRefs);
    assert.equal(item.character,stagesById.get(item.stageId).character);
    assert.ok(stagesById.get(item.stageId).steps.some(step=>step.id===item.stepId));
    assert.deepEqual(item.trophyRefs,trophyId?[trophyId]:[]);
    if(trophyId) assert.ok(ids.has(trophyId));
    if(item.room) assert.ok(rooms[item.room]);
    else assert.equal(type,'file');
  }
}
assert.equal(insanityCoins.length,37);
assert.equal(insanityCoins.filter(coin=>coin.prerequisite).length,4);
for (const coin of insanityCoins) {
  unique(coin.id);evidence(coin.sourceRefs);
  assert.ok(coin.insanityOnly&&rooms[coin.room]&&stagesById.get(coin.insanityStage)?.run==='r3');
}
assert.equal(markers.length,166);
assert.equal(new Set(markers.map(row=>row.collectibleId)).size,markers.length);
for (const marker of markers) {
  assert.ok(ids.has(marker.collectibleId)&&rooms[marker.nodeId]);
  assert.equal(marker.locationPrecision,'room');
}
for (const [from,to,label,source] of edges) {
  assert.ok(rooms[from]&&rooms[to]&&from!==to&&label);
  evidence([source]);
}
assert.ok(mapNames.length>=12);
assert.equal(safeCodes.length,5);
assert.deepEqual(safeCodes.map(row=>row.slice(3,5)),[
  ['左 10 → 右 80 → 左 30','右 20 → 左 50 → 右 30'],
  ['右 30 → 左 10 → 右 50','左 50 → 右 30 → 左 90'],
  ['右 60 → 左 40 → 右 80','左 70 → 右 50 → 左 20'],
  ['右 10 → 左 90 → 右 20','左 80 → 右 50 → 左 0'],
  ['左 50 → 右 60 → 左 80','右 20 → 左 0 → 右 70']
]);
assert.equal(new Set(recipes.map(row=>row[0])).size,9);
assert.equal(stageSaves.length,12);
for (const [id] of stageSaves) assert.ok(stagesById.has(id));

const current=fresh(), incoming=fresh();
const file={type:'file',id:'file-future'}, safe={type:'safe',id:'safe-future'};
assert.deepEqual(itemKey(file,'first'),itemKey(file,'insanity'));
assert.notDeepEqual(itemKey(safe,'first'),itemKey(safe,'insanity'));
current.global['file-known']=true;
current.global['file-keep']=true;
incoming.global['file-known']=false;
incoming.global['file-future']=true;
incoming.future={memo:'合成未知欄位'};
const changes=importDifferences(current,incoming);
assert.deepEqual(changes.map(change=>change.key),['file-known','file-future']);
const merged=mergeBackup(current,incoming,changes);
assert.equal(merged.global['file-known'],false);
assert.equal(merged.global['file-keep'],true);
assert.equal(merged.global['file-future'],true);
assert.deepEqual(merged.future,incoming.future);
assert.deepEqual(readBackup(JSON.stringify({gameId:config.gameId,records:[{key:'progress',value:merged}]})),merged);
validateProgress(merged);
assert.doesNotThrow(()=>validateProgress({...merged,moduleVersion:'0.1.0',
  trophies:{'tr-12':true},runCollectibles:{'insanity:coin-insanity-street-step':true}}));
assert.doesNotThrow(()=>validateProgress({...merged,steps:{'first:R1-01-1':true}}));
assert.throws(()=>validateProgress({...merged,schema:2}));
assert.throws(()=>validateProgress({...merged,gameId:'other'}));
assert.throws(()=>validateProgress({...merged,steps:{'another:R1-01-1':true}}));
assert.throws(()=>readBackup('{"gameId":"resident-evil-requiem","__proto__":{}}'));
assert.throws(()=>readBackup('{"gameId":"resident-evil-requiem","global":{"x":true,"x":false}}'));
assert.throws(()=>readBackup('{"gameId":"resident-evil-requiem","records":[{"key":"progress"},{"key":"progress"}]}'));
console.log(JSON.stringify({slug:manifest.slug,trophies:trophies.length,collectibles:collectibles.length,
  stages:Object.fromEntries(Object.entries(routes).map(([key,route])=>[key,route.length])),
  steps:stages.flatMap(stage=>stage.steps).length,diagrams:mapNames.length,markers:markers.length,insanityCoins:insanityCoins.length,passed:true}));
