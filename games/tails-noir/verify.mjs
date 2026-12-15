import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {data,trophies,trackers,stepsFor,trackersFor,proposedPlan,planFor,nameFor,runTargets} from './dist/data.js';
import {fresh,validateProgress,edit,editMany,undoEdit,importData,envelope,differences,applyDifferences,known} from './dist/model.js';
import {dialogueCards,videoUrl} from './dist/dialogues.js';
import {zh} from './dist/words.js';
const p=fresh();
assert.equal(zh('Project Artefact'),'異物計畫（Project Artefact）','複合名稱不重複翻譯內部單字');
assert.equal(zh('Furman & Sons'),'弗曼父子商號（Furman & Sons）');
assert.equal(new Set(dialogueCards.map(c=>c.id)).size,dialogueCards.length);
for(const c of dialogueCards){
 assert.ok(c.text.every(id=>data.sources.some(s=>s.id===id)),c.id);
 assert.ok(c.rows.length&&c.rows.every(r=>r.answer&&r.id));
 assert.equal(c.ps5Tested,false,'公開查證不能代替PS5實測');
 assert.ok(c.authorIndex&&Number.isInteger(c.seconds)&&c.seconds>0);
 assert.match(videoUrl(c),/^https:\/\/www.youtube.com\/watch\?v=(SYXpjCopjN0|OvA2-wukA_Q)&t=\d+s$/);
}
for(const n of [1,2]){
 const rows=stepsFor(fresh(),n),cards=rows.flatMap(s=>s.dialogues),ids=cards.flatMap(c=>c.rows.map(r=>r.operationId));
 assert.deepEqual([...new Set(cards.flatMap(c=>c.tc))].sort((a,b)=>a-b),Array.from({length:19},(_,i)=>i+1),'每輪完整感情19段均有當下導航');
 assert.equal(new Set(ids).size,ids.length);for(const id of ids)assert.ok(known.operations.has(id),id);
 assert.ok(cards.some(c=>c.id===(n===1?'dream-doors':'dream-mother')));
 assert.ok(!cards.some(c=>c.id===(n===1?'dream-mother':'dream-doors')));
 assert.ok(!cards.some(c=>c.when===(n===1?'harsh':'calm')),'不得混入另一態度選項');
 assert.match(rows.find(s=>s.base==='a4.06').actions.join(''),/實驗台/);
}
const shortRun=fresh();shortRun.trophies['tn.t.connection']={done:true};
const shortRows=stepsFor(shortRun,2);
assert.match(shortRows.find(s=>s.base==='a2.03').actions.join(''),/Kill Me If You Can/,'補漏書店自含操作');
assert.doesNotMatch(shortRows.find(s=>s.base==='a2.06').actions.join(''),/想買新箱貨/,'強硬線不混友善開場');
assert.match(shortRows.find(s=>s.base==='a4.04').actions.join(''),/eat/);
assert.ok(!shortRows.flatMap(s=>s.dialogues).some(c=>c.id==='henry-badge'));
assert.match(shortRows.flatMap(s=>s.dialogues).find(c=>c.id==='henry-safe').rows.map(r=>r.answer).join(''),/Stay in school/);
assert.match(stepsFor(fresh(),1).flatMap(s=>s.dialogues).find(c=>c.id==='escape-peace').rows[0].answer,/通風口/);
assert.match(shortRows.flatMap(s=>s.dialogues).find(c=>c.id==='escape-attack').rows.map(r=>r.answer).join(''),/羽管.*張力/);
assert.ok(known.operations.has('tn.r1.a2.11.op.A.01'),'保留既有操作ID');
assert.equal(trophies.length,27);assert.equal(new Set(trophies.map(t=>t.id)).size,27);
assert.equal(data.steps.length,45);assert.equal(trackers.length,54);
assert.deepEqual(Object.fromEntries(['id','book','smell','geezer','tc','affirm','cruel'].map(c=>[c,trackers.filter(t=>t.category===c).length])),{id:8,book:6,smell:6,geezer:3,tc:19,affirm:2,cruel:2});
const spec=await fs.readFile(new URL('../../TAILS_NOIR_GAME_COMPANION_SPEC.md',import.meta.url),'utf8');assert.equal(data.specHash,createHash('sha256').update(spec).digest('hex'));
const earn=(q,key,run=1)=>q.trophies['tn.t.'+key]={done:true,run};
assert.equal(proposedPlan(p,2).variant,'B');assert.equal(proposedPlan(p,2).identity,'mixed');assert.equal(proposedPlan(p,3).identity,'wallace');
const allTC=trackersFor(1).filter(t=>t.category==='tc');for(const t of allTC)for(const c of t.children)p.trackers[c.id]={done:true};assert.equal(proposedPlan(p,2).variant,'B');assert.equal(p.trophies['tn.t.connection'],undefined);
earn(p,'connection');assert.equal(proposedPlan(p,2).variant,'A');assert.equal(proposedPlan(p,2).trust,false);assert.equal(proposedPlan(p,2).identity,'wallace');
earn(p,'wallace',2);assert.equal(proposedPlan(p,3).identity,'mixed');delete p.trophies['tn.t.wallace'];earn(p,'mixed',2);assert.equal(proposedPlan(p,3).identity,'wallace');
const saved=proposedPlan(p,2);p.settings['plan.r2']={value:JSON.stringify(saved)};delete p.trophies['tn.t.connection'];assert.deepEqual(planFor(p,2),saved,'已開始輪不因勾盃回頭改方案');
for(const variant of ['A','B'])for(const run of [1,2,3,4]){
 const q=fresh();if(variant==='A')earn(q,'connection');
 const rows=stepsFor(q,run),ids=new Set(rows.map(s=>s.id));assert.equal(ids.size,rows.length);
 for(const s of rows){assert.ok(s.actions.length&&s.success&&s.sourceIds.length);for(const pre of s.prereqIds)assert.ok(ids.has(pre),pre);for(const t of s.trophyIds)assert.ok(trophies.some(t2=>t2.id===t));}
 for(const t of trackersFor(run)){assert.equal(new Set(t.children.map(c=>c.id)).size,t.children.length);if(run!==3||Number(t.baseStep[1])<2||Number(t.baseStep[1])===2&&Number(t.baseStep.slice(-2))<=15)assert.ok(ids.has(t.stepId),t.stepId);}
 if(run===2){assert.equal(rows.at(-1).base,'a4.09');assert.match(rows.find(s=>s.base==='a3.03').actions.join(''),/酸液/);assert.match(rows.find(s=>s.base==='a4.09').actions.join(''),/餐盤/);assert.match(rows.find(s=>s.base==='a4.03').actions.join(''),/抽煙/);}
 if(run===3)assert.equal(rows.at(-1).base,'a2.15');
 if(run===1){assert.equal(rows.at(-1).act,5);assert.equal(runTargets(q,1).length,20);assert.match(rows.find(s=>s.base==='a4.02').actions.join(''),/不要搭話/);}
 if(!planFor(q,run).harsh&&run!==3)assert.match(rows.find(s=>s.base==='a4.09').actions.join(''),/通風口/,'和平摘要與影片導航一致');
}
const b=proposedPlan(fresh(),2);assert.deepEqual(Array.from({length:8},(_,i)=>nameFor(b,i+1)),['Wallace','Wallace','Howard','Wallace','Wallace','Wallace','Wallace','Wallace']);
const cleanup=fresh();assert.equal(proposedPlan(cleanup,4).goal,'books');assert.equal(proposedPlan(cleanup,4).tc,false);assert.equal(proposedPlan(cleanup,4).quiet,true);assert.match(stepsFor(cleanup,4).find(s=>s.base==='a4.03').actions.join(''),/放空/);earn(cleanup,'books');assert.equal(proposedPlan(cleanup,4).tc,true);earn(cleanup,'me');assert.equal(proposedPlan(cleanup,4).quiet,false);assert.match(stepsFor(cleanup,4).find(s=>s.base==='a4.03').actions.join(''),/抽煙/);
const earned=q=>trophies.filter(t=>q.trophies[t.id]?.done).length;
for(const scenario of ['A','B']){const q=fresh();for(const t of runTargets(q,1))if(scenario==='A'||t.key!=='connection')earn(q,t.key);assert.equal(earned(q),scenario==='A'?20:19);q.settings['plan.r2']={value:JSON.stringify(proposedPlan(q,2))};for(const t of runTargets(q,2))earn(q,t.key,2);assert.equal(earned(q),scenario==='A'?25:24);q.settings['plan.r3']={value:JSON.stringify(proposedPlan(q,3))};for(const t of runTargets(q,3))earn(q,t.key,3);assert.equal(earned(q),26);assert.equal(q.trophies['tn.t.platinum'],undefined);earn(q,'platinum',3);assert.equal(earned(q),27);}
const mem={value:fresh(),async update(fn){const n=fn(structuredClone(this.value));validateProgress(n);n.revision++;this.value=n;return structuredClone(n);}};
let op=await edit(mem,'steps','tn.r1.a1.01',{done:true});await edit(mem,'steps','tn.r1.a1.02',{done:true});await undoEdit(mem,op.undo);assert.equal(mem.value.steps['tn.r1.a1.02'].done,true);assert.equal(mem.value.steps['tn.r1.a1.01'].done,false);
op=await edit(mem,'steps','tn.r1.a1.01',{done:true},structuredClone(mem.value.steps['tn.r1.a1.01']));await edit(mem,'steps','tn.r1.a1.01',{done:false},structuredClone(mem.value.steps['tn.r1.a1.01']));await assert.rejects(undoEdit(mem,op.undo),/後續/);
await assert.rejects(edit(mem,'steps','tn.r1.a1.01',{done:true}),/其他分頁/);
const raw=envelope(mem.value);raw.progress.futureMetadata={keep:'synthetic'};raw.progress.trackers['future-key']={done:true,extra:[1,2]};assert.deepEqual(importData(raw).trackers['future-key'].extra,[1,2]);assert.throws(()=>importData({...raw,gameId:'cocoon'}));assert.throws(()=>importData({...raw,schemaVersion:2}));assert.throws(()=>validateProgress(JSON.parse('{"__proto__":{}}')));
const incoming=importData(raw),local=fresh(),diff=differences(local,incoming),selected=new Set(diff.filter(r=>!r.missing).map(r=>r.group+'/'+r.id));const result=applyDifferences(local,diff,selected,true);assert.equal(result.futureMetadata.keep,'synthetic');assert.equal(result.trackers['future-key'].done,true);
console.log(JSON.stringify({gameId:'tails-noir',trophies:27,baseSteps:45,trackers:54,variants:'A/B',routes:'R1/R2/R3/extra',checks:'links,run-isolation,actual-trophy-routing,undo-conflict,unknown-import'}));
