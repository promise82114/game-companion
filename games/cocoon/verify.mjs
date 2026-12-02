import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {data,steps,ancestors,trophies,stages,sources} from './dist/data.js';
import {fresh,clone,validateProgress,edit,editMany,undoEdit,importData,envelope,differences,applyDifferences,nextStep,config} from './dist/model.js';
const tests=[];const test=(name,fn)=>{tests.push([name,fn]);};
test('data graph and authored instructions',()=>{
 assert.equal(ancestors.length,11);assert.equal(trophies.length,18);assert.equal(stages.length,10);
 for(const rows of [steps,ancestors,trophies,stages,sources])assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 assert.equal(trophies.filter(t=>t.grade==='金').length,8);assert.equal(trophies.filter(t=>t.grade==='銀').length,9);
 const src=new Set(sources.map(s=>s.id));
 for(const [i,s] of steps.entries()){
  assert.equal(s.order,i+1);assert.ok(stages.some(r=>r.id===s.stageId&&r.stepIds.includes(s.id)));
  for(const key of ['checkpointLabel','trigger','prerequisites','landmarks','objective','success','hint','solution','recovery'])assert.ok(s[key].length>=2,s.id+' '+key);
  assert.ok(s.actions.length>=2);assert.equal(s.evidenceStatus,'verified-source');assert.ok(s.sourceIds.length);
  for(const id of s.sourceIds)assert.ok(src.has(id),id);
  for(const id of s.collectibleIds)assert.ok(ancestors.some(a=>a.id===id&&a.stepId===s.id));
  for(const id of s.trophyIds)assert.ok(trophies.some(t=>t.id===id&&t.relatedStepIds.includes(s.id)));
 }
 for(const a of ancestors){assert.equal(trophies.filter(t=>t.ancestorId===a.id).length,1);assert.equal(steps.filter(s=>s.collectibleIds.includes(a.id)).length,1);assert.ok(a.actions.length>=2);assert.ok(a.recovery&&a.success&&a.videoUrl);for(const id of a.sourceIds)assert.ok(src.has(id));}
 for(const t of trophies)for(const id of t.relatedStepIds)assert.ok(steps.some(s=>s.id===id));
 assert.match(steps.find(s=>s.id==='c098').actions.join(' '),/綠 → 紫 → 白 → 橙/);
 assert.equal(data.gaps.filter(g=>g.blocking).length,1);
 assert.ok(steps.every(s=>s.sourceIds.length>=2));
 assert.match(steps.find(s=>s.id==='c011').actions[0],/三角形、六角形、五角形、蝴蝶形、菱形/);
 assert.match(steps.find(s=>s.id==='c068').actions[0],/蝴蝶形、三角形、五角形、菱形、六角形/);
});
function fake(){let p=fresh();return {get:()=>clone(p),update:async(fn,expected)=>{if(expected!==undefined&&expected!==JSON.stringify(p))throw Error('預覽已過期');const n=fn(clone(p));validateProgress(n);n.revision=p.revision+1;p=n;return clone(p);}};}
test('independent progress and next main step',async()=>{const s=fake();await edit(s,'ancestors','a01',{done:true});assert.deepEqual(s.get().trophies,{});assert.deepEqual(s.get().steps,{});assert.equal(nextStep(s.get()).id,steps[0].id);await edit(s,'trophies','t-a01',{done:true});assert.equal(s.get().ancestors.a01.done,true);assert.equal(config.storagePrefix,'game-companion.cocoon.');});
test('precise undo across later unrelated write',async()=>{const s=fake(),a=await edit(s,'ancestors','a01',{done:true});await edit(s,'trophies','t-a01',{done:true});await undoEdit(s,a.undo);assert.equal(s.get().ancestors.a01.done,false);assert.equal(s.get().trophies['t-a01'].done,true);});
test('same field ABA undo conflict',async()=>{const s=fake(),a=await edit(s,'ancestors','a01',{done:true});await edit(s,'ancestors','a01',{done:false});await edit(s,'ancestors','a01',{done:true});await assert.rejects(undoEdit(s,a.undo),/後續變更/);});
test('batch undo atomic conflict and unrelated preservation',async()=>{const s=fake(),a=await editMany(s,[{group:'ancestors',id:'a01',value:{done:true}},{group:'ancestors',id:'a02',value:{done:true}}]);await edit(s,'trophies','t-a01',{done:true});await undoEdit(s,a.undo);assert.equal(s.get().ancestors.a01.done,false);assert.equal(s.get().ancestors.a02.done,false);assert.equal(s.get().trophies['t-a01'].done,true);const b=await editMany(s,[{group:'ancestors',id:'a01',value:{done:true}},{group:'ancestors',id:'a02',value:{done:true}}]);await edit(s,'ancestors','a02',{done:false});const before=s.get();await assert.rejects(undoEdit(s,b.undo),/後續變更/);assert.deepEqual(s.get(),before);});
test('backup roundtrip, unknown fields, strict identity and types',()=>{const p=fresh();p.future={retained:[1,2]};p.ancestors.a01={done:true,future:'keep'};const restored=importData(envelope(p));assert.deepEqual(restored,p);for(const change of [q=>q.gameId='grounded',q=>q.schema=2,q=>q.schemaVersion=2,q=>q.ancestors.a01.done='yes',q=>q.ancestors.unknown={done:true},q=>q.revision=-1]){const q=clone(p);change(q);assert.throws(()=>importData(q));}assert.throws(()=>importData(JSON.parse('{"__proto__":{}}')));});
test('import selected differences and stale transaction',async()=>{const s=fake(),incoming=fresh();incoming.ancestors.a02={done:true};const local=s.get(),stamp=JSON.stringify(local),rows=differences(local,incoming);await edit(s,'ancestors','a01',{done:true});await assert.rejects(s.update(p=>applyDifferences(p,rows,new Set(['ancestors/a02'])),stamp),/過期/);assert.equal(s.get().ancestors.a02,undefined);const r=differences(s.get(),incoming);await s.update(p=>applyDifferences(p,r,new Set(r.map(x=>x.group+'/'+x.id))));assert.equal(s.get().ancestors.a01.done,true);assert.equal(s.get().ancestors.a02.done,true);});
test('older import requires explicit extra acknowledgement',()=>{const a=fresh(),b=fresh();a.ancestors.a01={done:false,updatedAt:200};b.ancestors.a01={done:true,updatedAt:100};const rows=differences(a,b);assert.throws(()=>applyDifferences(clone(a),rows,new Set(['ancestors/a01'])),/較舊/);assert.equal(applyDifferences(clone(a),rows,new Set(['ancestors/a01']),true).ancestors.a01.done,true);});
test('module isolation and no external runtime',async()=>{const app=await fs.readFile(new URL('./dist/app.js',import.meta.url),'utf8'),html=await fs.readFile(new URL('./dist/index.html',import.meta.url),'utf8');assert.ok(!app.includes('serviceWorker'));assert.ok(!html.includes('accounts.google.com'));assert.match(html,/href="\.\.\/\.\.\/"/);assert.ok(!app.includes('localStorage.clear'));});
for(const [name,fn] of tests){await fn();console.log('PASS '+name);}
console.log(JSON.stringify({passed:true,checks:tests.length,steps:steps.length,actions:steps.reduce((n,s)=>n+s.actions.length,0),ancestors:ancestors.length,trophies:trophies.length,strictResearchGaps:data.gaps.filter(g=>g.blocking).map(g=>g.id)}));
