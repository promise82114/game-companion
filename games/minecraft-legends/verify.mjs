import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {trophies} from './dist/trophies.js';
import {categories,collections} from './dist/collection.js';
import {chapters,steps,stepById,stepLink} from './dist/route.js';
import {buildings,lost,resources,sources,units} from './dist/reference.js';
import {applyChanges,byId,collectionCount,done,envelope,fresh,gameId,parseBackup,revert,storagePrefix,verifyProgress} from './dist/model.js';
import {view} from './dist/views.js';

const config=JSON.parse(await fs.readFile(new URL('./module.json',import.meta.url),'utf8'));
assert.equal(config.gameId,gameId);
assert.equal(config.entry,'dist/index.html');
assert.equal(config.storagePrefix,storagePrefix);
assert.equal(config.cloudWritesEnabled,false);
for(const [edition,count] of [['base',31],['update',10]])
 assert.equal(trophies.filter(row=>row.edition===edition).length,count);
for(const [tier,count] of [['P',1],['G',5],['S',11],['B',24]])
 assert.equal(trophies.filter(row=>row.tier===tier).length,count);
const expectedModes={storied:{base:25,update:6},legendary:{base:1,update:0},custom:{base:0,update:2},multiplayer:{base:4,update:2}};
for(const [mode,counts] of Object.entries(expectedModes)){
 for(const [edition,count] of Object.entries(counts)){
  assert.equal(trophies.filter(row=>{
   const step=stepById.get(row.step);
   return row.id!=='t01'&&row.edition===edition&&(chapters[step.chapter]?.mode??'multiplayer')===mode;
  }).length,count,mode+'/'+edition);
 }
}
for(const row of trophies){
 assert.ok(row.zh&&row.en&&row.condition&&row.guide&&stepById.has(row.step));
 assert.ok(stepLink(row.step).endsWith('/'+row.step));
 if(row.track)assert.ok(categories[row.track]);
}
const counts={mounts:5,animals:11,firsts:4,towers:3,improvements:15};
for(const [category,count] of Object.entries(counts))assert.equal(collections.filter(row=>row.category===category).length,count);
const records=[...trophies,...steps,...collections,...lost];
assert.equal(byId.size,records.length);
assert.equal(steps.length,30);
assert.equal(lost.length,9);
assert.equal(new Set(lost.map(row=>row.reward)).size,9);
assert.equal(units.length,9);
assert.equal(buildings.length,11);
assert.equal(resources.length,13);
for(const row of [...steps,...collections,...lost])assert.ok(sources[row.source],row.id);
for(const row of steps)assert.ok(row.actions.length>=2&&row.finish&&row.trigger);
for(const source of Object.values(sources))assert.equal(new URL(source.url).protocol,'https:');

const empty=fresh();
const data=fresh();
verifyProgress(data);
assert.deepEqual(parseBackup(JSON.stringify(envelope(data))),data);
assert.throws(()=>parseBackup(JSON.stringify({...envelope(data),schemaVersion:2})));
assert.throws(()=>verifyProgress({...data,trophies:{t01:-1}}));
assert.throws(()=>verifyProgress({...data,collection:{'legendary:t01':true}}));
assert.throws(()=>verifyProgress({...data,steps:{'fake:tutorial':true}}));
assert.throws(()=>verifyProgress({...data,steps:{'legendary:tutorial':true}}));
assert.throws(()=>verifyProgress({...data,steps:{'storied:sword':true}}));
assert.throws(()=>verifyProgress({...data,worlds:{'bad/id':{mode:'storied',name:'測試',archived:false}}}));
assert.doesNotThrow(()=>verifyProgress({...data,trophies:{'future-id':true},extra:{durable:true}}));
const mount=byId.get('mounts-horse');
const change={group:'collection',key:'storied:mounts-horse',before:undefined,after:true};
applyChanges(data,[change]);
const entry={changes:[change],revision:data.revision};
applyChanges(data,[{group:'trophies',key:'t02',after:true},{group:'lost',key:'lost-snow',after:true}]);
verifyProgress(data);
assert.equal(collectionCount(data,'mounts','storied'),1);
assert.equal(collectionCount(data,'mounts','legendary'),0);
assert.equal(done(data,byId.get('t07')),false);
revert(data,entry);
assert.equal(done(data,mount,'storied'),false);
assert.equal(done(data,byId.get('t02')),true);
assert.equal(done(data,byId.get('lost-snow')),true);
assert.throws(()=>revert(data,entry),/再次變更/);
applyChanges(data,[{...change,after:true}]);
applyChanges(data,[{...change,after:false}]);
applyChanges(data,[{...change,after:true}]);
assert.throws(()=>revert(data,entry),/再次變更/);
assert.equal(done(empty,mount,'storied'),false);
verifyProgress(data);
const platinum=fresh();
for(const trophy of trophies.filter(row=>row.edition==='base'&&row.id!=='t01'))platinum.trophies[trophy.id]=true;
const rendered=view({
 data:platinum,route:{page:'trophies'},world:'storied',ready:true,open:new Map(),
 filters:{query:'',edition:'base',tier:'all',mode:'all',status:'pending'},
});
assert.match(rendered,/本體其他 30 座已勾選/);
assert.match(rendered,/data-row="t01" data-group="trophies" aria-label="確認實際跳盃 真正的傳奇">/);
assert.equal(done(platinum,byId.get('t01')),false);
console.log(JSON.stringify({slug:gameId,trophies:41,steps:steps.length,collectibles:collections.length,lostLegends:lost.length}));
