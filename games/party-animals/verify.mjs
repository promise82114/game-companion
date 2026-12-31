import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import data from './dist/catalog.js';
import {applyEdits,candidates,diff,fresh,mapKey,parseBackup,recommend,revert,totals,validCustomMaps,validateProgress,weekStreak} from './dist/model.js';

const generator=spawnSync(process.execPath,[fileURLToPath(new URL('./prepare-data.mjs',import.meta.url)),'--check'],{encoding:'utf8'});
assert.equal(generator.status,0,generator.stderr);
const unique=items=>new Set(items.map(item=>item.id));
for(const list of [data.achievements,data.trophies,data.maps,data.stages,data.sources])assert.equal(unique(list).size,list.length);
assert.equal(data.trophies.length,28);
assert.deepEqual(Object.fromEntries(['金','銀','銅'].map(color=>[color,data.trophies.filter(item=>item.grade===color).length])),{金:4,銀:11,銅:13});
assert.equal(data.trophies.find(t=>t.id==='t-platinum-animal').grade,'金');
assert.equal(data.achievements.length,116);
assert.equal(candidates.length,115);
assert.equal(candidates.filter(item=>item.trophyId).length,27);
assert.equal(candidates.filter(item=>item.updateId==='base').length,92);
assert.deepEqual(['1.3.2.0','1.6.0.0','1.7.0.0','1.8.0.0','1.13.4.0'].map(id=>candidates.filter(item=>item.updateId===id).length),[2,7,3,3,8]);
assert.equal(data.maps.length,19);
assert.equal(data.maps.filter(map=>map.mode==='生存賽').length,10);
assert.equal(data.maps.flatMap(map=>map.achievementIds).length,66);
const achievementIds=unique(data.achievements),trophyIds=unique(data.trophies),sourceIds=unique(data.sources);
for(const trophy of data.trophies){
  assert.equal(data.achievements.find(item=>item.id===trophy.achievementId)?.trophyId,trophy.id);
  assert.ok(trophy.methodZh&&trophy.estimatedRange&&trophy.nameZh&&trophy.nameEn);
}
for(const map of data.maps){
  assert.equal(mapKey(map.nameEn),map.id);
  assert.equal(mapKey(map.nameZh),map.id);
  assert.equal(map.achievementIds.filter(id=>data.achievements.find(item=>item.id===id)?.target===5).length,1);
  for(const id of map.achievementIds) assert.equal(data.achievements.find(item=>item.id===id)?.mapId,map.id);
}
assert.equal(data.stages.length,10);
for(const stage of data.stages){
  assert.ok(stage.achievementIds.every(id=>achievementIds.has(id)));
  assert.ok(stage.trophyIds.every(id=>trophyIds.has(id)));
}
for(const list of [data.achievements,data.trophies,data.stages,data.maps])for(const item of list)assert.ok(item.sourceIds.length&&item.sourceIds.every(id=>sourceIds.has(id)));
assert.ok(data.achievements.every(item=>item.nameZh&&item.requirementZh&&item.eligibleOnPS5==='unknown'));
const state=fresh();
assert.equal(totals(state).projected,0);
assert.equal(totals(state).projectedUnknown,27);
assert.equal(totals(state,recommend(state)).projectedUnknown,92);
const entries=candidates.slice(0,92);
for(const item of entries.slice(0,91))state.achievements[item.id]={obtained:true,eligible:'yes',version:'test'};
state.achievements[entries[91].id]={obtained:true,eligible:'unknown'};
state.achievements['a-platinum-animal']={obtained:true};
assert.equal(totals(state).acquiredEligible,91);
assert.equal(totals(state).acquiredUnknown,1);
state.achievements[entries[91].id]={obtained:true,eligible:'yes',version:'test'};
assert.equal(totals(state).acquiredEligible,92);
assert.equal(totals(state).earned,0);
state.settings.profile={version:'other'};
assert.equal(totals(state).acquiredEligible,0);
assert.equal(totals(state).acquiredUnknown,92);
state.achievements[entries[0].id].plan='reserve';
assert.throws(()=>validateProgress(state),/成就紀錄/);
delete state.achievements[entries[0].id].plan;
const timestamp='2026-12-31T11:00:00+08:00';
const rows=Array.from({length:20},(_,i)=>['test'+i,{mapId:'ichiban',mapName:i%2?'一番街':'Ichiban',room:'',people:7,win:true,confirmed:true,playedAt:timestamp}]);
state.custom=Object.fromEntries(rows);
assert.equal(validCustomMaps(state).size,1);
state.custom.small={...state.custom.test0,mapName:'颱風',mapId:'typhoon',people:6,confirmed:false};
state.custom.loss={...state.custom.small,mapName:'冬夜',mapId:'extra-冬夜',people:8,win:false};
state.custom.pending={...state.custom.small,people:7};
assert.equal(validCustomMaps(state).size,1);
state.custom.pending.confirmed=true;
assert.equal(validCustomMaps(state).size,2);
state.custom.small.confirmed=true;
assert.throws(()=>validateProgress(state),/至少 7/);
state.custom.small.confirmed=false;
const week=(startAt,endAt)=>({startAt,endAt,taskTotal:1,sourceOfReset:'合成遊戲週期',allConfirmed:true,tasks:[{id:'task',title:'測試',current:1,target:1,done:true}]});
state.weeks={
  a:week('2026-12-10T08:00:00+08:00','2026-12-17T08:00:00+08:00'),
  b:week('2026-12-17T00:00:00Z','2026-12-24T00:00:00Z'),
  c:week('2026-12-24T08:00:00+08:00','2026-12-31T08:00:00+08:00')
};
assert.equal(weekStreak(state,Date.parse('2026-12-30T08:00:00+08:00')).streak,3);
assert.equal(weekStreak(state,Date.parse('2026-12-31T08:01:00+08:00')).streak,0);
assert.equal(weekStreak(state,Date.parse('2026-12-31T08:01:00+08:00')).best,3);
state.weeks.b.allConfirmed=false;
assert.deepEqual(weekStreak(state,Date.parse('2026-12-30T08:00:00+08:00')),{streak:1,best:1});
validateProgress(state);
state.weeks.c.startAt='2026-12-23T08:00:00+08:00';
assert.throws(()=>validateProgress(state),/重疊/);
delete state.weeks.c;
const fmt=progress=>JSON.stringify({gameId:'party-animals',schemaVersion:1,exportedAt:timestamp,dataVersion:'1.0.0',progress});
assert.deepEqual(parseBackup(fmt(state)),state);
assert.throws(()=>parseBackup(fmt(state).replace('"schema":1','"schema":1,"schema":1')),/重複/);
assert.throws(()=>parseBackup(fmt({...state,schema:5})),/進度版本/);
assert.deepEqual(parseBackup(fmt({...state,futureData:{key:42}})).futureData,{key:42});
const original=fresh(),edited=structuredClone(original);
edited.steps.R00=true;
const changes=diff(original,edited);
applyEdits(original,changes);
original.revision++;
applyEdits(original,[{group:'steps',id:'R01',after:true}]);
original.revision++;
revert(original,changes,1);
assert.equal(original.steps.R01,true);
assert.equal(original.steps.R00,undefined);
assert.throws(()=>revert(original,changes,1),/撤銷已停止/);
console.log(JSON.stringify({slug:'party-animals',trophies:28,achievements:116,candidates:115,maps:19,mapAchievements:66,stages:10,model:'passed'}));
