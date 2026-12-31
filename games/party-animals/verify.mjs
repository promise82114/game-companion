import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import data from './dist/catalog.js';
import {roomGuides} from './dist/room-guides.js';
import {achievementGroups,applyEdits,candidates,diff,fresh,mapKey,parseBackup,revert,totals,validateProgress} from './dist/model.js';
import {addRoomPlayer,roomObtained,roomRoster,selfId,setRoomAttendance,setRoomObtained,setRoomTeam} from './dist/room-model.js';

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
assert.deepEqual(achievementGroups.map(group=>group.title),['全獎盃必做','優先推薦','較難或需累積']);
assert.deepEqual(achievementGroups[0].items,candidates.filter(item=>item.trophyId));
const grouped=achievementGroups.flatMap(group=>group.items);
assert.equal(grouped.length,candidates.length);
assert.deepEqual(unique(grouped),unique(candidates));
assert.ok(achievementGroups[1].items.every(item=>item.priority<=2&&!item.coOp&&!item.target));
assert.ok(achievementGroups[2].items.some(item=>item.priority===3));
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
assert.deepEqual(data.stages.map(stage=>stage.id),['R01','R02','R03','R04','R05','R06','R07','R08','R09']);
for(const stage of data.stages){
  assert.ok(!['weekly','custom'].includes(stage.route));
  assert.ok(stage.achievementIds.every(id=>achievementIds.has(id)));
  assert.ok(stage.trophyIds.every(id=>trophyIds.has(id)));
}
assert.deepEqual(new Set(data.stages.flatMap(stage=>stage.trophyIds)),trophyIds);
assert.equal(data.stages.flatMap(stage=>stage.trophyIds).length,data.trophies.length);
for(const list of [data.achievements,data.trophies,data.stages,data.maps])for(const item of list)assert.ok(item.sourceIds.length&&item.sourceIds.every(id=>sourceIds.has(id)));
assert.ok(data.achievements.every(item=>item.nameZh&&item.requirementZh&&item.eligibleOnPS5==='unknown'));
const state=fresh();
assert.deepEqual(totals(state),{earned:0,obtained:0});
const entries=candidates.slice(0,92);
for(const item of entries.slice(0,91))state.achievements[item.id]={obtained:true,eligible:'yes',version:'test'};
state.achievements[entries[91].id]={obtained:true,eligible:'no',blocked:'缺隊友',plan:'planned'};
state.achievements['a-platinum-animal']={obtained:true};
assert.deepEqual(totals(state),{earned:0,obtained:92});
state.achievements[entries[0].id].plan='reserve';
assert.throws(()=>validateProgress(state),/成就紀錄/);
delete state.achievements[entries[0].id].plan;
const timestamp='2026-12-31T11:00:00+08:00';
const rows=Array.from({length:20},(_,i)=>['test'+i,{mapId:'ichiban',mapName:i%2?'一番街':'Ichiban',room:'',people:7,win:true,confirmed:true,playedAt:timestamp}]);
state.custom=Object.fromEntries(rows);
state.custom.small={...state.custom.test0,mapName:'颱風',mapId:'typhoon',people:6,confirmed:false};
state.custom.loss={...state.custom.small,mapName:'冬夜',mapId:'extra-冬夜',people:8,win:false};
state.custom.pending={...state.custom.small,people:7};
state.custom.pending.confirmed=true;
state.custom.small.confirmed=true;
assert.throws(()=>validateProgress(state),/至少 7/);
state.custom.small.confirmed=false;
const week=(startAt,endAt)=>({startAt,endAt,taskTotal:1,sourceOfReset:'合成遊戲週期',allConfirmed:true,tasks:[{id:'task',title:'測試',current:1,target:1,done:true}]});
state.weeks={
  a:week('2026-12-10T08:00:00+08:00','2026-12-17T08:00:00+08:00'),
  b:week('2026-12-17T00:00:00Z','2026-12-24T00:00:00Z'),
  c:week('2026-12-24T08:00:00+08:00','2026-12-31T08:00:00+08:00')
};
state.weeks.b.allConfirmed=false;
validateProgress(state);
state.weeks.c.startAt='2026-12-23T08:00:00+08:00';
assert.throws(()=>validateProgress(state),/重疊/);
delete state.weeks.c;
const fmt=progress=>JSON.stringify({gameId:'party-animals',schemaVersion:1,exportedAt:timestamp,dataVersion:'1.0.0',progress});
assert.deepEqual(parseBackup(fmt(state)),state);
assert.equal(totals(state).earned,0);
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
const room=fresh();
assert.deepEqual(new Set(Object.keys(roomGuides)),new Set(data.maps.flatMap(map=>map.achievementIds.slice(1))));
assert.ok(Object.values(roomGuides).every(([roles,steps,floor])=>roles&&steps&&(floor===undefined||[2,3].includes(floor))));
const guest='room-player:11111111-2222-4333-8444-555555555555';
const roomGoal=data.maps[0].achievementIds[0];
addRoomPlayer(room,guest,'合成隊員');
setRoomTeam(room,guest,'two');
setRoomObtained(room,guest,roomGoal,true);
assert.equal(room.achievements[roomGoal],undefined);
setRoomObtained(room,selfId,roomGoal,true);
assert.equal(room.achievements[roomGoal].obtained,true);
setRoomAttendance(room,guest,false);
assert.throws(()=>setRoomTeam(room,guest,'one'),/本次開房/);
setRoomAttendance(room,guest,true);
const revived=roomRoster(parseBackup(fmt(room))).find(player=>player.id===guest);
assert.equal(revived.team,'waiting');
assert.equal(roomObtained(room,revived,roomGoal),true);
assert.throws(()=>setRoomObtained(room,guest,'a-unknown',true),/地圖成就/);
assert.throws(()=>validateProgress({...room,settings:{[guest]:{...revived,team:'invalid'}}}),/配隊/);
console.log(JSON.stringify({slug:'party-animals',trophies:28,achievements:116,candidates:115,maps:19,mapAchievements:66,stages:data.stages.length,model:'passed'}));
