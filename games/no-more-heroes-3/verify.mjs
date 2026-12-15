import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {fresh,validateProgress,writeRecord,isDone,requirements,storyBest,edit,undoEdit,craftWithDeduction,parseImport,importData,differences,applyDifferences} from './dist/model.js';
const d=JSON.parse(await fs.readFile(new URL('./dist/data.json',import.meta.url),'utf8'));
const reproducible=spawnSync(process.execPath,[fileURLToPath(new URL('./scripts/build-data.mjs',import.meta.url)),'--check'],{encoding:'utf8'});
assert.equal(reproducible.status,0,reproducible.stdout+reproducible.stderr);
assert.equal(await fs.readFile(new URL('./dist/store.js',import.meta.url),'utf8'),await fs.readFile(new URL('../../shared/roadmap-store.js',import.meta.url),'utf8'));
assert.ok((await fs.readFile(new URL('./dist/sw.js',import.meta.url),'utf8')).includes('if(!url.href.startsWith(scope))return;'));
for(const[g,n]of [['episodes',10],['grind',8],['entities',275],['chips',52],['materials',63],['defense',57],['trophies',51],['matches',44],['races',6]]){assert.equal(d[g].length,n,g);assert.equal(new Set(d[g].map(x=>x.id)).size,n);}
for(const [k,n]of [['kitten',11],['shell',20],['scorpion',20],['card',21],['dop',9],['seed',100],['capsule',67],['toilet',10],['sushi',6],['quest',8],['report',3]])assert.equal(d.entities.filter(x=>x.kind===k).length,n,k);
assert.deepEqual(d.trophies.reduce((a,t)=>(a[t.grade]=(a[t.grade]||0)+1,a),{}),{P:1,B:43,S:4,G:3});
assert.equal(d.chips.filter(c=>c.recipe&&c.effect&&c.recipe.costUc>0).length,52);
assert.deepEqual(d.gaps,[]);for(const row of d.coverage)assert.equal(row.recorded,row.total,row.id);
assert.equal(d.collectionGroups.reduce((sum,g)=>sum+g.total,0),264);
assert.deepEqual(['sd','pw','td','cb','nb'].map(id=>d.entities.filter(e=>e.kind==='toilet'&&e.areaId===id).length),[3,2,2,2,1]);
for(const [machine,count]of [['assassin',33],['battle',10],['alien',24]]){const rows=d.entities.filter(e=>e.machine===machine);assert.equal(rows.length,count);assert.deepEqual(rows.map(e=>e.gameNumber),Array.from({length:count},(_,i)=>i+1));for(const e of rows)assert.ok(e.nameZh&&e.nameEn&&!/^扭蛋\d+$/.test(e.nameZh));}
for(const e of d.entities.filter(e=>e.kind==='seed'))assert.ok(e.position&&e.externalImageUrl&&e.guideNumber&&e.gameNumber===null);
for(const e of d.matches){assert.ok(e.position&&e.enemies.length);for(const enemy of e.enemies)assert.ok(enemy.nameZh);}
for(const id of ['def-44','def-45'])assert.equal(d.defense.find(e=>e.id===id).areaId,'nb');
for(const rows of [d.steps,d.entities,d.chips,d.materials,d.defense,d.bosses,d.trophies])for(const e of rows){assert.ok(e.sourceIds.length,e.id);for(const id of e.sourceIds)assert.ok(d.sources.some(s=>s.id===id),id);if(e.availableFrom)assert.ok(e.availableFrom>=1&&e.availableFrom<=10);}
for(const s of d.steps)for(const id of s.entityIds)assert.ok(d.entities.some(e=>e.id===id));
const relatedItems=[...d.steps,...d.entities,...d.chips,...d.bosses,...d.defense];
for(const r of d.relations){assert.ok(relatedItems.some(e=>e.id===r.entityId));assert.ok(d.trophies.find(t=>t.id===r.trophyId)?.relatedIds.includes(r.entityId));}
for(const e of relatedItems)for(const id of e.relatedTrophyIds)assert.ok(d.trophies.some(t=>t.id===id));
for(const c of d.chips)if(c.recipe){assert.ok(c.recipe.ingredients.length);for(const i of c.recipe.ingredients){assert.ok(d.materials.some(m=>m.id===i.materialId));assert.ok(Number.isInteger(i.qty)&&i.qty>0);}}
const activityIds=new Set([...d.bosses,...d.defense,...d.entities,...d.activities].map(e=>e.id));
for(const m of d.materials){assert.ok(m.nameZh&&m.activityIds.length,m.id);for(const id of m.activityIds)assert.ok(activityIds.has(id),id);}
const p=fresh();validateProgress(p);assert.throws(()=>validateProgress({...p,platform:'ps4'}));assert.throws(()=>validateProgress({...p,schemaVersion:2}));assert.throws(()=>parseImport('{"a":1,"a":2}'));
const unknown={...clone(p),future:{preserved:[1,2]},entities:{'future-entity':{done:true,custom:'keep'}}};assert.equal(importData(unknown).entities['future-entity'].custom,'keep');
const z=requirements(p,d,['chip-46']);assert.equal(z.rows.length,7);assert.equal(z.rows.reduce((n,r)=>n+r.missing,0),8);assert.equal(z.costUc,5000);assert.equal(z.complete,true);for(const row of z.rows)writeRecord(p,'inventory',row.materialId,{value:row.qty});writeRecord(p,'inventory',z.rows[0].materialId,{value:z.rows[0].qty-1});assert.equal(requirements(p,d,['chip-46']).rows.reduce((n,r)=>n+r.missing,0),1);assert.equal(isDone(p,'crafted','chip-46'),false);
const incomplete=clone(d);incomplete.chips[44].recipe=null;incomplete.chips[45].recipe.costUc=null;assert.equal(requirements(p,incomplete,['chip-45']).unknown.length,1);assert.equal(requirements(p,incomplete,['chip-46']).complete,false);
writeRecord(p,'machine','blackhole|Death',{rank:'SS',cleared:true,attempts:1,drops:0});assert.equal(storyBest(p,'blackhole'),'');assert.deepEqual(p.trophies,{});
const legacy=clone(p);legacy.dataVersion='2026-12-15.1';legacy.moduleVersion='0.1.0';legacy.entities['card-01']={done:true};assert.equal(importData(legacy).entities['card-01'].done,true);
const variant=fresh();assert.equal(requirements(variant,d,['chip-08']).rows.find(r=>r.materialId==='mat-moon-dust').qty,4);writeRecord(variant,'settings','recipe:chip-08',{value:'pc-guide'});assert.equal(requirements(variant,d,['chip-08']).rows.find(r=>r.materialId==='mat-moon-dust').qty,7);validateProgress(variant);assert.throws(()=>validateProgress({...variant,settings:{...variant.settings,'recipe:chip-08':{value:'invented'}}}));
const combined=fresh();writeRecord(combined,'inventory','mat-radio',{value:4});const shared=requirements(combined,d,['chip-01','chip-11']).rows.find(r=>r.materialId==='mat-radio');assert.equal(shared.qty,9);assert.equal(shared.missing,5);writeRecord(combined,'crafted','chip-01',{done:true});assert.equal(requirements(combined,d,['chip-01','chip-11']).rows.find(r=>r.materialId==='mat-radio').missing,2);
const memory={value:fresh(),async update(fn,stamp){if(stamp!==undefined&&stamp!==JSON.stringify(this.value))throw Error('預覽已過期');const current=structuredClone(this.value);const next=fn(current);validateProgress(next);next.revision=this.value.revision+1;this.value=next;return structuredClone(next);}};
const a=await edit(memory,'entities','card-01',{done:true});await edit(memory,'entities','card-02',{done:true});await undoEdit(memory,a.undo);assert.equal(isDone(memory.value,'entities','card-01'),false);assert.equal(isDone(memory.value,'entities','card-02'),true);
const b=await edit(memory,'entities','card-01',{done:true});await edit(memory,'entities','card-01',{done:false});await assert.rejects(undoEdit(memory,b.undo),/後續變更/);
const c=d.chips.find(c=>c.id==='chip-01');for(const i of c.recipe.ingredients)await edit(memory,'inventory',i.materialId,{value:10});const crafted=await craftWithDeduction(memory,d,c.id);assert.equal(memory.value.inventory[c.recipe.ingredients[0].materialId].value,7);assert.equal(memory.value.owned[c.id].value,1);await undoEdit(memory,crafted.undo);assert.equal(memory.value.inventory[c.recipe.ingredients[0].materialId].value,10);assert.equal(isDone(memory.value,'crafted',c.id),false);
await assert.rejects(craftWithDeduction(memory,incomplete,'chip-45'),/尚未核實/);await assert.rejects(craftWithDeduction(memory,incomplete,'chip-46'),/尚未核實/);
const stamp=JSON.stringify(memory.value);await edit(memory,'entities','capsule-assassin-01',{done:true});await assert.rejects(craftWithDeduction(memory,d,c.id,stamp),/過期/);const capsuleCount=()=>Object.entries(memory.value.entities).filter(([id,r])=>id.startsWith('capsule-')&&r.done).length;await edit(memory,'entities','capsule-assassin-01',{done:true});assert.equal(capsuleCount(),1);
const before=JSON.stringify(memory.value);for(const i of c.recipe.ingredients)await edit(memory,'inventory',i.materialId,{value:0});const empty=JSON.stringify(memory.value);await assert.rejects(craftWithDeduction(memory,d,c.id),/庫存不足/);assert.equal(JSON.stringify(memory.value),empty);
const incoming=structuredClone(memory.value);incoming.future={retained:true};incoming.entities['future-entity']={done:true};const rows=differences(memory.value,incoming),selected=new Set(rows.map(r=>r.group+'/'+r.id));const merged=applyDifferences(structuredClone(memory.value),rows,selected,true);assert.deepEqual(merged.future,{retained:true});assert.equal(merged.entities['future-entity'].done,true);
for(const name of ['app.js','model.js','sw.js']){const text=await fs.readFile(new URL('./dist/'+name,import.meta.url),'utf8');assert.ok(!text.includes('accounts.google.com'));}
console.log(JSON.stringify({slug:d.gameId,passed:true,collections:264,entities:275,defense:57,trophies:51,fullRecipes:52,sourceVariants:2,catalogSha256:createHash('sha256').update(JSON.stringify(d)).digest('hex')}));
function clone(v){return structuredClone(v);}
