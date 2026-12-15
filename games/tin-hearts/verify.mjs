import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {levels,checks,trophies,acts,sources,research,levelId} from './dist/data.js';
import {fresh,validateProgress,importData,envelope,differences,applyDifferences,writeRecord,hintState,conditionReady,nextLevel,undoEdit,edit,known,chickenEvidence} from './dist/model.js';
import {diagram} from './dist/diagrams.js';
const ids=rows=>new Set(rows.map(x=>x.id));
assert.equal(levels.length,52);assert.equal(ids(levels).size,52);assert.equal(trophies.length,30);assert.equal(ids(trophies).size,30);
assert.equal(checks.filter(c=>c.kind==='chicken').length,18);assert.equal(checks.filter(c=>c.kind==='death').length,5);assert.equal(checks.filter(c=>c.kind==='strategy').length,3);assert.equal(ids(checks).size,checks.length);
assert.deepEqual(acts.filter(a=>a.limit).map(a=>a.limit),[3,5,5,3]);
const sourceIds=ids(sources),phaseIds=new Set(levels.flatMap(l=>l.phases.map(p=>p.id)));
const moduleConfig=JSON.parse(await fs.readFile(new URL('./module.json',import.meta.url),'utf8'));
assert.ok(!research.publicationBlocked||moduleConfig.publicationStatus==='research','內容有發布阻塞時，module.json必須維持research');
for(const l of levels){assert.ok(l.sourceIds.every(id=>sourceIds.has(id)));assert.ok(l.landmarks);assert.ok(l.exitTarget===null||Number.isInteger(l.exitTarget));for(const p of l.phases){assert.ok(p.action&&p.expected&&p.fallback&&p.timeControl);assert.ok(p.checkIds.every(id=>checks.some(c=>c.id===id&&c.phaseId===p.id)));}}
for(const c of checks){assert.ok(ids(levels).has(c.levelId));assert.ok(phaseIds.has(c.phaseId),c.id+' phase');assert.ok(c.locator&&c.action&&c.verify&&c.recovery);assert.ok(c.sourceIds.every(id=>sourceIds.has(id)));}
for(const t of trophies){assert.ok(ids(levels).has(t.levelId));assert.ok(t.sourceIds.every(id=>sourceIds.has(id)));}
const l44chickens=checks.filter(c=>c.kind==='chicken'&&c.levelId===levelId(44));assert.equal(l44chickens.length,3);assert.equal(ids(l44chickens).size,3);
let p=fresh();assert.equal(hintState(p,'act1'),'unknown');assert.equal(nextLevel(p).n,1);
for(const a of acts.filter(a=>a.limit)){p.settings['hints.'+a.id]={value:a.limit-1};assert.equal(hintState(p,a.id),'safe');p.settings['hints.'+a.id]={value:a.limit};assert.equal(hintState(p,a.id),'over');}
writeRecord(p,'levels',levelId(10),{done:true});assert.equal(p.soldiers[levelId(10)],undefined);assert.equal(p.trophies['th.trophy.complete-collection'],undefined);
for(const c of checks.filter(c=>c.kind==='chicken'))writeRecord(p,'checks',c.id,{done:true});assert.ok(conditionReady(p,trophies.find(t=>t.id==='th.trophy.no-harm-no-fowl')));assert.equal(p.trophies['th.trophy.no-harm-no-fowl'],undefined);
const alternate=fresh();for(const c of checks.filter(c=>c.kind==='chicken'&&c.id!=='th.chicken.17'))writeRecord(alternate,'checks',c.id,{done:true});writeRecord(alternate,'checks','th.event.l44-new-chicken',{done:true});assert.equal(chickenEvidence(alternate),18);assert.ok(conditionReady(alternate,trophies.find(t=>t.id==='th.trophy.no-harm-no-fowl')));assert.equal(alternate.checks['th.chicken.17'],undefined);
const legacy=fresh();legacy.soldiers['th.level.l22']={done:true};assert.equal(importData(envelope(legacy)).soldiers['th.level.l22'].done,true);
validateProgress(p);assert.deepEqual(importData(envelope(p)),p);
for(const bad of [{...p,gameId:'grounded'},{...p,schemaVersion:99},{...p,settings:{estimatedDeaths:{value:-1}}},{...p,settings:{'hints.act1':{value:1.5}}},JSON.parse('{"__proto__":{"polluted":true}}')])assert.throws(()=>importData(bad));
assert.throws(()=>importData({...p,checks:{'future.id':{done:true}}}),/未知ID/);
const incoming=structuredClone(p);incoming.futureMetadata={synthetic:'retain'};incoming.checks['th.chicken.01']={done:false};const rows=differences(p,incoming);const merged=applyDifferences(structuredClone(p),rows,new Set(rows.map(r=>r.group+'/'+r.id)));assert.deepEqual(merged.futureMetadata,{synthetic:'retain'});assert.equal(merged.checks['th.chicken.01'].done,false);
const absent=structuredClone(p);delete absent.checks['th.chicken.01'];const missingRows=differences(p,absent);const retained=applyDifferences(structuredClone(p),missingRows,new Set(missingRows.map(r=>r.group+'/'+r.id)));assert.equal(retained.checks['th.chicken.01'].done,true);
// 模擬交易內更新：精準撤銷不覆蓋其他欄位，且拒絕同欄位後續修訂（包含ABA）。
let state=fresh();const memoryStore={update:async fn=>{const draft=structuredClone(state);const next=fn(draft);validateProgress(next);next.revision=state.revision+1;state=next;return structuredClone(state);}};
const first=await edit(memoryStore,'checks','th.chicken.15',{done:true});await edit(memoryStore,'checks','th.chicken.16',{done:true});await undoEdit(memoryStore,first.undo);assert.equal(state.checks['th.chicken.15'].done,false);assert.equal(state.checks['th.chicken.16'].done,true);
const initial=await edit(memoryStore,'checks','th.chicken.15',{done:true});await edit(memoryStore,'checks','th.chicken.15',{done:false});await edit(memoryStore,'checks','th.chicken.15',{done:true});await assert.rejects(undoEdit(memoryStore,initial.undo),/後續變更/);
const hintEdit=await edit(memoryStore,'settings','hints.act4',{value:0});await undoEdit(memoryStore,hintEdit.undo);assert.equal(hintState(state,'act4'),'unknown');
const operations=levels.flatMap(l=>l.phases.flatMap(p=>p.operations||[]));
assert.equal(new Set(operations.map(p=>p.id)).size,operations.length);
for(const p of operations){assert.ok(known.steps.has(p.id));assert.ok(p.action&&p.expected&&p.fallback&&p.timeControl);assert.ok(['h1Vh9Iw8rwI','92jHqafLcSY'].includes(new URL(p.videoUrl).searchParams.get('v')));assert.ok(p.sourceIds.every(id=>sourceIds.has(id)));}
assert.deepEqual(levels[43].variants.map(v=>v.exitTarget),[1,6]);assert.ok(levels[43].phases.some(p=>p.variantId==='normal'));assert.ok(levels[43].phases.some(p=>p.variantId==='reload'));assert.equal(levels[50].exitTarget,18);
assert.equal(trophies.filter(t=>t.tier==='金').length,6);assert.equal(trophies.filter(t=>t.tier==='銀').length,7);assert.equal(trophies.filter(t=>t.tier==='銅').length,16);
const diagrams=operations.filter(p=>diagram(p));
for(const p of diagrams){const svg=diagram(p);assert.match(svg,/<title /);assert.match(svg,/<desc /);assert.match(svg,/viewBox=/);assert.doesNotMatch(svg,/<(?:image|script|foreignObject)\b/);}
const soldiers=fresh();for(const l of levels.filter(l=>l.soldierApplicability==='applicable'))writeRecord(soldiers,'soldiers',l.id,{done:true});assert.ok(conditionReady(soldiers,trophies.find(t=>t.id==='th.trophy.complete-collection')));assert.equal(soldiers.trophies['th.trophy.complete-collection'],undefined);
for(const l of levels){assert.ok(l.phases.every(p=>p.operations?.length));assert.ok(l.review&&!l.review.ps5Played);assert.ok(l.soldierApplicability==='na'||l.exitTarget!==null||l.variants||l.exitRule,'missing exit '+l.n);}
const report={passed:true,navigationUnits:52,puzzleUnits:levels.filter(l=>l.type==='puzzle').length,transitionUnits:levels.filter(l=>l.type==='transition').length,operations:operations.length,phases:phaseIds.size,diagrams:diagrams.length,sourceReviewed:research.sourceReviewedLevels,ps5Played:research.ps5PlayedLevels,exitRequirements:levels.filter(l=>l.soldierApplicability==='applicable').length,numericExits:levels.filter(l=>l.soldierApplicability==='applicable'&&(l.exitTarget!==null||l.variants)).length,exitRuleOnly:levels.filter(l=>l.exitRule).map(l=>l.n),chickens:18,chickenPositions:checks.filter(c=>c.kind==='chicken'||c.chickenAlternative).length,sourceLocatedChickens:checks.filter(c=>c.kind==='chicken'&&c.coverage==='source-located').length,deaths:5,strategies:3,trophies:30,publicationBlocked:research.publicationBlocked};
if(process.argv.includes('--artifact')){for(const name of (await fs.readdir(new URL('./dist/',import.meta.url))).filter(name=>/\.(html|css|js)$/.test(name)))assert.equal(await fs.readFile(new URL('../../_site/games/tin-hearts/'+name,import.meta.url),'utf8'),await fs.readFile(new URL('./dist/'+name,import.meta.url),'utf8'));}
if(process.argv.includes('--release')){assert.ok(!research.publicationBlocked&&levels.every(l=>l.coverage==='source-checked'),'逐關來源內容檢查未完成');assert.equal(checks.filter(c=>['chicken','death','strategy'].includes(c.kind)&&c.coverage!=='source-located').length,0);for(const v of levels[43].variants)assert.ok(levels[43].phases.filter(p=>p.variantId===v.id).every(p=>p.operations.length));assert.ok(['ready','published'].includes(moduleConfig.publicationStatus));}
console.log(JSON.stringify(report));
