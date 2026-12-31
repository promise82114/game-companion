import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chapters,dataVersion,regions,pois,sources} from './dist/world.js';
import {collectionWindows,steps,rareIds} from './dist/route.js';
import {collectibles,coverage,hunts,tarotIds} from './dist/collections.js';
import {buildings,crafting,trophies} from './dist/checklists.js';
import {byId,envelope,fresh,isDone,mergeImport,nextStep,parseBackup,records,storagePrefix,verifyProgress} from './dist/model.js';
import {defaultRoute,destination,makeViews,mapDestination,pages} from './dist/views.js';
import {diagrams} from './dist/exploration.js';

const config=JSON.parse(await fs.readFile(new URL('./module.json',import.meta.url),'utf8'));
assert.equal(config.storagePrefix,storagePrefix);
assert.equal(config.moduleVersion,dataVersion);
assert.equal(config.progressSchema,1);
assert.equal(config.cloudWritesEnabled,false);
assert.equal(byId.size,records.length+regions.length+pois.length+chapters.length+sources.length+12);
assert.equal(trophies.filter(row=>row.scope==='base').length,27);
assert.equal(trophies.filter(row=>row.scope==='blood-brine').length,6);
assert.equal(byId.get('t-platinum').prereqIds.length,26);
for(const [scope,counts] of [['base',[1,6,10,10]],['blood-brine',[0,1,2,3]]]){
 assert.deepEqual(['platinum','gold','silver','bronze'].map(tier=>trophies.filter(row=>row.scope===scope&&row.tier===tier).length),counts);
}
const marked=new Set();
let routeLinks=0;
for(const region of regions){
 const diagram=diagrams[region.id];
 const plotted=new Set(diagram.nodes.map(([id])=>id));
 assert.equal(plotted.size,diagram.nodes.length);
 for(const [id,x,y] of diagram.nodes){
  assert.equal(byId.get(id).regionId,region.id);
  assert.ok(x>45&&x<955&&y>50&&y<520,id);
 }
 for(const path of diagram.paths){
  routeLinks++;
  assert.ok(plotted.has(path.from)&&plotted.has(path.to));
  assert.ok(path.sourceIds.length&&path.sourceIds.every(id=>sources.some(source=>source.id===id)));
  if(path.clip)assert.ok(path.sourceIds.includes(path.clip[0])&&Number.isInteger(path.clip[1]));
 }
 for(const [poi,x,y,ids] of diagram.markers){
  assert.ok(plotted.has(poi)&&x>=0&&x<=812&&y>80&&ids.length,poi);
  for(const id of ids){
   const row=byId.get(id);
   assert.ok(row.poiIds.includes(poi),id);
   assert.ok(['acquired','delivered'].includes(row.group),id);
   assert.ok(!marked.has(id),id);
   marked.add(id);
  }
 }
 for(const [index,[,x,y,ids]] of diagram.markers.entries()){
  const overlap=diagram.markers.slice(index+1).find(([,otherX,otherY,otherIds])=>
   Math.abs(x-otherX)<188&&y<otherY+otherIds.length*56&&otherY<y+ids.length*56);
  assert.equal(overlap,undefined,region.id+' overlapping collectible controls');
 }
}
assert.ok(tarotIds.every(id=>marked.has(id)));
assert.deepEqual(['outskirts','golden','rift','white'].map(region=>hunts.filter(row=>row.regionId==='region-'+region).length),[4,7,6,2]);
assert.equal(tarotIds.length,8);
assert.equal(collectibles.filter(row=>row.category==='rune').length,4);
assert.equal(chapters.length,16);
assert.equal(steps.filter(row=>row.id.startsWith('mq-')).length,16);
assert.equal(collectibles.filter(row=>row.category==='request').length,17);
assert.equal(rareIds.length,4);
assert.deepEqual(byId.get('aquarium-turnin').prereqIds,rareIds);
assert.deepEqual(byId.get('t-dlc-fish').prereqIds,[...rareIds,'aquarium-turnin']);
assert.deepEqual(byId.get('t-tarot').prereqIds,[...tarotIds,'deliver-tarot']);
const timedIds=new Set();
for(const [anchor,label,ids] of collectionWindows){
 const step=steps.find(row=>row.id===anchor);
 assert.ok(step&&label,anchor);
 for(const id of ids){
  assert.equal(byId.get(id).chapterId,step.chapterId,id);
  assert.ok(!timedIds.has(id),id);
  timedIds.add(id);
 }
}
assert.ok(tarotIds.every(id=>timedIds.has(id)));
for(const hunt of hunts.filter(row=>row.id.endsWith('scorch')))assert.deepEqual(hunt.prereqIds,['base-clear']);
for(const source of sources)assert.match(new URL(source.url).protocol,/^https?:$/);
for(const row of [...byId.values(),...coverage].filter(row=>!row.url)){
 for(const id of [...(row.prereqIds??[]),...(row.relatedIds??[]),...(row.questPrereqIds??[]),
  ...[row.regionId,row.chapterId,row.questRef,row.ref,row.buildingId,row.deliveryPoiId].filter(Boolean),...(row.poiIds??[])])assert.ok(byId.has(id),row.id+' → '+id);
 for(const id of row.sourceIds)assert.ok(sources.some(source=>source.id===id),row.id+' → '+id);
 for(const material of row.materials??[])assert.equal(byId.get(material.itemId).group,'inventory');
 if(row.video)assert.equal(new URL(byId.get(row.video[0]).url).hostname,'www.youtube.com');
 assert.ok(row.retrievedAt&&row.version&&row.confidence,row.id);
}
for(const row of [...steps,...collectibles,...crafting,...hunts]){
 const route=defaultRoute(mapDestination(row));
 assert.equal(route.target,row.id);
 assert.equal(route.region,row.regionId);
}
for(const row of records.filter(row=>row.group!=='inventory'||row.id.startsWith('mat-'))){
 assert.ok(Object.hasOwn(pages,defaultRoute(destination(row.id)).page));
}
const current=fresh();
verifyProgress(current);
verifyProgress({...current,contentVersion:'1.0.0',acquired:{'card-farmer':true},trophies:{'t-tarot':true}});
current.acquired['card-farmer']=true;
current.acquired['legacy-collected']=true;
current.future={unknown:true};
current.delivered['fish-marlin']=true;
verifyProgress(current);
assert.equal(nextStep(current,'base').id,'mq-intro');
assert.equal(nextStep(current,'blood-brine').id,'dlc-ship-shape');
assert.equal(isDone(current,'deliver-tarot'),false);
assert.equal(isDone(current,'t-tarot'),false);
const payload=envelope(fresh());
const imported=parseBackup(JSON.stringify(payload));
const merged=mergeImport(current,imported);
assert.equal(merged.acquired['card-farmer'],undefined);
assert.equal(merged.acquired['legacy-collected'],true);
assert.deepEqual(merged.future,{unknown:true});
assert.throws(()=>parseBackup(JSON.stringify({...payload,platform:'PS4'})));
assert.throws(()=>parseBackup(JSON.stringify({...payload,schemaVersion:2})));
assert.throws(()=>verifyProgress({...current,buildings:{'b-shop':4}}));
for(const page of Object.keys(pages)){
 const html=makeViews({progress:current,route:defaultRoute('#'+page),zoom:100,filters:{
  query:'',status:'pending',priority:'all',category:'all',region:'all',gate:'all',period:'all',tier:'all',
 }});
 assert.match(html,/<h1>/);
 assert.doesNotMatch(html,/(undefined|<iframe|<audio|<video)/);
}
console.log(JSON.stringify({slug:config.slug,trophies:[27,6],hunts:19,tarot:8,runes:4,chapters:16,pois:pois.length,
 routeLinks,mapChecks:marked.size,records:records.length}));
