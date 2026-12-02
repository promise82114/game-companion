import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as m from './dist/model.js';
const data=JSON.parse(await fs.readFile(new URL('./dist/data.json',import.meta.url))),manifest=JSON.parse(await fs.readFile(new URL('./module.json',import.meta.url)));m.setCatalog(data);
assert.equal(await fs.readFile(new URL('./dist/store.js',import.meta.url),'utf8'),await fs.readFile(new URL('../../shared/roadmap-store.js',import.meta.url),'utf8'));
let checks=0;const ok=(value,note)=>{assert.ok(value,note);checks++;};
assert.equal(data.specHash,createHash('sha256').update(await fs.readFile(new URL('../../titanfall-2_GAME_COMPANION_SPEC.md',import.meta.url))).digest('hex'));checks++;
assert.equal(manifest.storagePrefix,m.storagePrefix);assert.equal(manifest.cloudWritesEnabled,false);checks+=2;
for(const [group,n] of [['missions',9],['helmets',46],['loadouts',8],['trophies',51],['steps',81]]){assert.equal(data[group].length,n);ok(new Set(data[group].map(r=>r.id)).size===n,group);}
for(const [group,prefix,n] of [['missions','M',9],['helmets','H',46],['loadouts','L',8],['trophies','T',51]])assert.deepEqual(data[group].map(r=>r.id),Array.from({length:n},(_,i)=>prefix+String(i+1).padStart(2,'0')));
for(const mission of data.missions){const refs=data.steps.filter(s=>s.missionId===mission.id).flatMap(s=>s.entityRefs);assert.equal(refs.length,new Set(refs).size,'同章不得產生重複DOM ID：'+mission.id);}
assert.deepEqual(data.missions.map(x=>data.helmets.filter(h=>h.missionId===x.id).length),[1,2,6,9,8,11,3,3,3]);checks++;
const all=[...data.missions,...data.helmets,...data.loadouts,...data.trophies,...data.steps],ids=new Set(all.map(r=>r.id));ok(ids.size===all.length,'stable unique IDs');
for(const h of data.helmets){ok(h.landmark&&h.method&&Number.isInteger(h.videoSeconds)&&h.videoSeconds>=0,h.id);ok(data.steps.some(s=>s.entityRefs.includes(h.id)),h.id+' referenced');const u=new URL('https://www.youtube.com/watch?v=xfof8OTG1N4&t='+h.videoSeconds+'s');ok(u.searchParams.get('t')===h.videoSeconds+'s','timestamp');}
for(const r of [...data.helmets,...data.loadouts,...data.trophies]){ok(r.sourceIds.length>0);for(const id of r.sourceIds)ok(data.sources.some(s=>s.id===id));}
for(const s of data.steps){for(const field of ['trigger','instructions','acceptance','risk','recovery'])ok(s[field]?.length>3,s.id+' '+field);for(const id of s.entityRefs)ok(ids.has(id),s.id+' -> '+id);ok(data.missions.some(m=>m.id===s.missionId));}
ok(new Set(data.loadouts.map(l=>l.trophyId)).size===7);assert.equal(data.trophies.filter(t=>t.category==='核心').length,7);checks++;
const fresh=m.fresh();assert.equal(m.targetIds(fresh,data).length,48);checks++;
for(const [difficulty,n] of [['Master',48],['Hard',47],['Regular',46],['Easy',45]]){const p=m.clone(fresh);m.writeRecord(p,'settings','difficulty',{value:difficulty});assert.equal(m.targetIds(p,data).length,n);checks++;}
const targets=m.clone(fresh);m.writeRecord(targets,'settings','multiplayer',{value:'no'});assert.equal(m.targetIds(targets,data).length,45);m.writeRecord(targets,'settings','multiplayer',{value:'yes'});m.writeRecord(targets,'settings','T02',{value:'yes'});assert.equal(m.targetIds(targets,data).length,49);m.writeRecord(targets,'settings','T03',{value:'yes'});assert.equal(m.targetIds(targets,data).length,51);assert.deepEqual(targets.trophies,{});checks+=4;
assert.deepEqual(m.importData(m.envelope(fresh)),fresh);checks++;
for(const bad of [{...fresh,schema:2},{...fresh,schemaVersion:2},{...fresh,gameId:'grounded'},{...fresh,dataVersion:'2099-01-01'}, {...fresh,helmets:{H01:{done:'yes'}}},{...fresh,helmets:{H99:{done:true}}},{...fresh,settings:{difficulty:{value:'invalid'}}}]){assert.throws(()=>m.importData(bad));checks++;}
for(const raw of ['{"a":1,"a":2}','{"x":{"z":1,"z":2}}']){assert.throws(()=>m.parseImport(raw),/重複鍵/);checks++;}assert.deepEqual(m.parseImport('{"x":{},"y":{"x":1}}'),{x:{},y:{x:1}});checks++;
let current=m.clone(fresh);const store={async update(fn,expected){if(expected!==undefined&&JSON.stringify(current)!==expected)throw Error('預覽已過期');const p=fn(m.clone(current));m.validateProgress(p);p.revision=current.revision+1;current=p;return m.clone(p);}};
const first=await m.edit(store,'helmets','H01',{done:true});await m.edit(store,'helmets','H02',{done:true});await m.undoEdit(store,first.undo);assert.equal(current.helmets.H01.done,false);assert.equal(current.helmets.H02.done,true);checks+=2;
const second=await m.edit(store,'helmets','H01',{done:true});await m.edit(store,'helmets','H01',{done:false});await assert.rejects(m.undoEdit(store,second.undo),/後續變更/);checks++;
const batch=await m.editMany(store,[{group:'helmets',id:'H03',value:{done:true}},{group:'loadouts',id:'L01',value:{done:true}}]);await m.edit(store,'trophies','T04',{done:true});await m.undoEdit(store,batch.undo);assert.equal(current.helmets.H03.done,false);assert.equal(current.loadouts.L01.done,false);assert.equal(current.trophies.T04.done,true);checks+=3;
const filled=m.clone(fresh);for(const h of data.helmets)m.writeRecord(filled,'helmets',h.id,{done:true});for(const l of data.loadouts)m.writeRecord(filled,'loadouts',l.id,{done:true});for(const mission of data.missions)m.writeRecord(filled,'missions',mission.id,{value:'Master'});assert.equal(Object.keys(m.suggestions(filled,data)).length,7);assert.deepEqual(filled.trophies,{});checks+=2;
const original=m.clone(fresh),incoming=m.clone(fresh);incoming.helmets.H01={done:true};incoming.unknown={preserved:['future']};incoming.helmets.H01.unknown='retained';const rows=m.differences(original,incoming),merged=m.applyDifferences(m.clone(original),rows,new Set(rows.map(r=>r.group+'/'+r.id)));assert.equal(merged.helmets.H01.unknown,'retained');assert.deepEqual(merged.unknown,incoming.unknown);checks+=2;
await assert.rejects(store.update(p=>p,JSON.stringify(original)),/過期/);checks++;
const before=m.clone(current);await assert.rejects(m.edit({update(){throw Error('synthetic disk failure');}},'helmets','H04',{done:true}),/disk/);assert.deepEqual(current,before);checks+=2;
const conflictBatch=await m.editMany(store,[{group:'helmets',id:'H07',value:{done:true}},{group:'helmets',id:'H08',value:{done:true}}]);await m.edit(store,'helmets','H08',{done:false});await assert.rejects(m.undoEdit(store,conflictBatch.undo),/後續變更/);assert.equal(current.helmets.H07.done,true);checks+=2;
for(const s of data.steps.filter(s=>!s.optional))m.writeRecord(filled,'steps',s.id,{done:true});assert.equal(m.nextStep(filled,data),undefined);assert.equal(m.isDone(filled,'steps','M01-timing'),false);checks+=2;
console.log(JSON.stringify({passed:true,checks,missions:9,steps:81,helmets:46,loadouts:8,cores:7,trophies:51,defaultTarget:48}));
