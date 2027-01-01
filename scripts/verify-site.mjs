import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../_site/',import.meta.url));
let files=0,links=0;
const originsConfig=JSON.parse(await fs.readFile(new URL('../games/dynasty-warriors-origins/module.json',import.meta.url),'utf8'));
const originsDir=path.join(root,originsConfig.publicPath);
const originsExpected=originsConfig.publicationStatus!=='research'||originsConfig.publishResearchPreview===true||process.argv.includes('--include-research');
const originsPortal=await fs.readFile(path.join(root,'index.html'),'utf8');
const requiemDir=path.join(root,'games/resident-evil-requiem');
const requiemDist=new URL('../games/resident-evil-requiem/dist/',import.meta.url);
assert.match(originsPortal,/href="games\/resident-evil-requiem\/"[^>]*>開啟研究預覽/);
assert.deepEqual((await fs.readdir(requiemDir)).sort(),(await fs.readdir(requiemDist)).sort());
for(const name of await fs.readdir(requiemDist)){
 assert.deepEqual(await fs.readFile(path.join(requiemDir,name)),await fs.readFile(new URL(name,requiemDist)));
}
const requiemEntry=await fs.readFile(path.join(requiemDir,'index.html'),'utf8');
assert.match(requiemEntry,/data-cloud="false"/);
assert.doesNotMatch(requiemEntry,/ps5-acceptance|data-drive-/);
const legendsConfig=JSON.parse(await fs.readFile(new URL('../games/minecraft-legends/module.json',import.meta.url),'utf8'));
const legendsSource=new URL('../games/minecraft-legends/dist/',import.meta.url);
assert.match(originsPortal,/href="games\/minecraft-legends\/"[^>]*>開啟研究預覽/);
for(const file of await fs.readdir(legendsSource)){
 assert.deepEqual(await fs.readFile(path.join(root,legendsConfig.publicPath,file)),await fs.readFile(new URL(file,legendsSource)));
}
assert.equal(originsPortal.includes('href="'+originsConfig.publicPath+'"'),originsExpected);
assert.equal(await fs.access(originsDir).then(()=>true,()=>false),originsExpected);
if(originsExpected){
 assert.match(originsPortal,/href="games\/dynasty-warriors-origins\/"[^>]*>開啟研究預覽/);
 for(const file of await fs.readdir(new URL('../games/dynasty-warriors-origins/dist/',import.meta.url))){
  assert.equal(await fs.readFile(path.join(originsDir,file),'utf8'),await fs.readFile(new URL('../games/dynasty-warriors-origins/dist/'+file,import.meta.url),'utf8'));
 }
}
const tailsConfig=JSON.parse(await fs.readFile(new URL('../games/tails-noir/module.json',import.meta.url),'utf8'));
const tailsPublished=await fs.access(path.join(root,'games/tails-noir/index.html')).then(()=>true,()=>false);
assert.equal(tailsConfig.publicationStatus,'published');
assert.ok(tailsPublished,'正式建置必須包含Tails Noir');
{
 for(const file of ['index.html','app.js','model.js','data.js','data.json','dialogues.js','words.js','style.css'])assert.equal(await fs.readFile(path.join(root,'games/tails-noir',file),'utf8'),await fs.readFile(new URL('../games/tails-noir/dist/'+file,import.meta.url),'utf8'),'Tails Noir來源與產物一致：'+file);
 assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/tails-noir/"'));
}
const tinConfig=JSON.parse(await fs.readFile(new URL('../games/tin-hearts/module.json',import.meta.url),'utf8'));
const tinPublished=await fs.access(path.join(root,'games/tin-hearts/index.html')).then(()=>true,()=>false);
if(tinPublished){
 for(const name of (await fs.readdir(new URL('../games/tin-hearts/dist/',import.meta.url))).filter(name=>/\.(html|css|js)$/.test(name)))assert.equal(await fs.readFile(path.join(root,'games/tin-hearts',name),'utf8'),await fs.readFile(new URL('../games/tin-hearts/dist/'+name,import.meta.url),'utf8'));
 assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/tin-hearts/"'));
}else assert.equal(tinConfig.publicationStatus,'research');
const nmh3=path.join(root,'games/no-more-heroes-3');
const nmh3Published=await fs.access(path.join(nmh3,'index.html')).then(()=>true,()=>false);
if(nmh3Published){
 for(const file of ['index.html','app.js','model.js','store.js','style.css','data.json','sw.js','ui-layout.css','ui-layout.js'])assert.equal(await fs.readFile(path.join(nmh3,file),'utf8'),await fs.readFile(new URL('../games/no-more-heroes-3/dist/'+file,import.meta.url),'utf8'),'NMH3來源與產物一致：'+file);
 assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/no-more-heroes-3/"'));
}else assert.equal(JSON.parse(await fs.readFile(new URL('../games/no-more-heroes-3/module.json',import.meta.url),'utf8')).publicationStatus,'research');
const cocoon=path.join(root,'games/cocoon');
for(const file of ['index.html','app.js','data.js','model.js','style.css'])assert.equal(await fs.readFile(path.join(cocoon,file),'utf8'),await fs.readFile(new URL('../games/cocoon/dist/'+file,import.meta.url),'utf8'),'COCOON來源與產物一致：'+file);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/cocoon/"'));
const astro=path.join(root,'games/astro-bot');
for(const file of ['index.html','app.js','model.js','astro-bot.css','data.json'])await fs.access(path.join(astro,file));
const astroData=JSON.parse(await fs.readFile(path.join(astro,'data.json'),'utf8'));
assert.equal(astroData.trophies.filter(r=>r.scope==='base').length,44);assert.equal(astroData.collectibles.filter(r=>r.scope==='base'&&r.kind==='puzzle').length,120);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/astro-bot/"'));
const tf2=path.join(root,'games/titanfall-2');
for(const file of ['index.html','app.js','model.js','store.js','style.css','data.json','sw.js'])await fs.access(path.join(tf2,file));
for(const file of ['index.html','app.js','model.js','store.js','style.css','data.json','sw.js'])assert.equal(await fs.readFile(path.join(tf2,file),'utf8'),await fs.readFile(new URL('../games/titanfall-2/dist/'+file,import.meta.url),'utf8'),'Titanfall artifact與來源一致：'+file);
const tf2Data=JSON.parse(await fs.readFile(path.join(tf2,'data.json'),'utf8'));assert.equal(tf2Data.missions.length,9);assert.equal(tf2Data.helmets.length,46);assert.equal(tf2Data.loadouts.length,8);assert.equal(tf2Data.trophies.length,51);
assert.equal(await fs.readFile(path.join(tf2,'store.js'),'utf8'),await fs.readFile(path.join(root,'shared/roadmap-store.js'),'utf8'));
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/titanfall-2/"'));
const cq3=path.join(root,'games/cat-quest-iii');
for(const file of ['index.html','app.js','model.js','style.css','data.json'])await fs.access(path.join(cq3,file));
const cq3Data=JSON.parse(await fs.readFile(path.join(cq3,'data.json'),'utf8'));assert.equal(cq3Data.trophies.length,31);assert.equal(cq3Data.steps.length,19);assert.equal(cq3Data.entities.filter(e=>e.kind==='equipment').length,96);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/cat-quest-iii/"'));

const cq2=path.join(root,'games/cat-quest-ii');
for(const file of ['index.html','app.js','model.js','style.css','data.json','locations.js'])await fs.access(path.join(cq2,file));
const cq2Data=JSON.parse(await fs.readFile(path.join(cq2,'data.json'),'utf8'));
assert.equal(cq2Data.trophies.length,20);assert.equal(cq2Data.phases.length,6);assert.equal(cq2Data.entities.filter(e=>e.kind==='sideQuest').length,67);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/cat-quest-ii/"'));
const alttl=path.join(root,'games/a-little-to-the-left');
for(const file of ['index.html','app.js','model.js','style.css','data.json'])await fs.access(path.join(alttl,file));
const alttlData=JSON.parse(await fs.readFile(path.join(alttl,'data.json'),'utf8'));
assert.equal(alttlData.trophies.length,48);assert.equal(alttlData.puzzles.length,79);assert.equal(alttlData.solutions.length,108);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/a-little-to-the-left/"'));
const lad8=path.join(root,'games/like-a-dragon-infinite-wealth');
for(const file of ['index.html','app.js','model.js','style.css','data.json'])await fs.access(path.join(lad8,file));
const lad8Data=JSON.parse(await fs.readFile(path.join(lad8,'data.json'),'utf8'));
assert.equal(lad8Data.trophies.length,65);assert.equal(lad8Data.substories.length,52);assert.equal(lad8Data.chapters.length,14);
assert.equal(lad8Data.collectibles.filter(r=>r.type==='photos').length,110);assert.equal(lad8Data.collectibles.filter(r=>r.type==='memoirs').length,90);
await fs.access(path.join(lad8,'collectibles.js'));
await fs.access(path.join(lad8,'substories.js'));assert.ok(lad8Data.substories.every(r=>r.location&&r.unlock&&r.steps.length>=2&&r.completion&&r.sourceRefs.length>=2));
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/like-a-dragon-infinite-wealth/"'));
const dq3=path.join(root,'games/dragon-quest-iii-hd-2d-remake');
for(const name of ['index.html','app.js','model.js','style.css','data.json'])await fs.access(path.join(dq3,name));
const dq3Data=JSON.parse(await fs.readFile(path.join(dq3,'data.json'),'utf8'));
assert.equal(dq3Data.trophies.length,42);assert.equal(dq3Data.collectibles.length,394);assert.equal(dq3Data.skills.length,135);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/dragon-quest-iii-hd-2d-remake/"'));
async function visit(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory()){assert.ok(!['.git','.openai','upstream','outputs'].includes(entry.name));await visit(file);continue;}files++;
 if(file.endsWith('.html')){const html=await fs.readFile(file,'utf8');for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){const url=match[1];if(/^(https?:|#|data:|mailto:)/.test(url))continue;const target=path.resolve(path.dirname(file),url.split(/[?#]/)[0]||'.');assert.ok(target===path.resolve(root)||target.startsWith(path.resolve(root)+path.sep));await fs.access(target);links++;}}
}}
await visit(root);
for(const slug of ['edf-wb','edf-wb2']){
 const dir=path.join(root,'games',slug),app=await fs.readFile(path.join(dir,'app.js'),'utf8'),sw=await fs.readFile(path.join(dir,'sw.js'),'utf8'),cloud=await fs.readFile(path.join(dir,'cloud-sync.js'),'utf8');
 assert.ok(app.includes('game-companion.'+slug+'.progress.v1'));assert.ok(!app.includes("KEY='edfwb"));
 assert.ok(sw.includes('game-companion.'+slug+'.assets.'));assert.ok(sw.includes('caches.open(CACHE).then(c=>c.match(e.request))'));assert.ok(sw.includes('self.registration.scope'));assert.ok(!/startsWith\('edfwb/.test(sw));
 for(const match of sw.matchAll(/'\.\/([^']*)'/g)){const target=path.join(dir,match[1]);await fs.access(target);}
 assert.ok(!/await drive\.write\(/.test(cloud));assert.ok(!cloud.includes('setInterval('));
 const adapter=await fs.readFile(path.join(dir,'shared/drive-appdata.js'),'utf8');assert.ok(adapter.includes("'If-Match':etag"));assert.ok(adapter.includes('!this.verified'));
 assert.ok((await fs.readFile(path.join(dir,'shared/sync-session.js'),'utf8')).includes('commitSync'));
 assert.ok((await fs.readFile(path.join(dir,'shared/sync-core.js'),'utf8')).includes('preserveConcurrent'));
}
const mycopunk=path.join(root,'games/mycopunk'),model=await fs.readFile(path.join(mycopunk,'model.js'),'utf8'),app=await fs.readFile(path.join(mycopunk,'app.js'),'utf8'),html=await fs.readFile(path.join(mycopunk,'index.html'),'utf8');
assert.ok(model.includes("storagePrefix = 'game-companion.mycopunk.'"));assert.ok(!model.includes('mycopunk-checklist:collection:v1'));assert.ok(!model.includes('mycopunk-checklist:before-import:v1'));
assert.ok(!app.includes('serviceWorker'));assert.ok(!html.includes('accounts.google.com'));assert.ok(html.includes('href="../../"'));
for(const name of ['catalogue','upgrades','field-guide','recommendations','build-rules'])await fs.access(path.join(mycopunk,'data',name+'.json'));
const thankGoodness=path.join(root,'games/thank-goodness-youre-here');
const roadmap=JSON.parse(await fs.readFile(path.join(thankGoodness,'guide.json'),'utf8'));
assert.equal(roadmap.trophies.length,33);
for(const file of ['model.js','app.js','sw.js','shared/sync-core.js','shared/sync-session.js','shared/drive-appdata.js'])await fs.access(path.join(thankGoodness,file));
assert.ok((await fs.readFile(path.join(thankGoodness,'index.html'),'utf8')).includes('href="../../"'));
const talos=path.join(root,'games/talos2');
for(const file of ['index.html','puzzle-audit.js','story-data.js','story-maps.js','roadmap/story.js','data.js','trophy-names.js','mayor-research.js','puzzle-data.js','region-maps.js','trophy-guide-data.js','roadmap/navigation.js','roadmap/completion.js','roadmap/maps.js','roadmap/trophies.js','collection-data.js','app.js','roadmap/model.js','roadmap/evidence.js','roadmap/solutions.js','roadmap/collections.js','roadmap/store.js','roadmap/sync.js','shared/sync-core.js','shared/sync-session.js','shared/drive-appdata.js'])await fs.access(path.join(talos,file));
assert.ok((await fs.readFile(path.join(talos,'index.html'),'utf8')).includes('href="../../"'));
assert.ok((await fs.readFile(path.join(talos,'data.js'),'utf8')).includes("storagePrefix:'game-companion.talos2.'"));
assert.ok((await fs.readFile(path.join(root,'shared/roadmap-store.js'),'utf8')).includes('indexedDB.open'));
assert.ok((await fs.readFile(path.join(talos,'roadmap/store.js'),'utf8')).includes('shared/roadmap-store.js'));
assert.ok((await fs.readFile(path.join(talos,'shared/drive-appdata.js'),'utf8')).includes("'If-Match':etag"));
const moduleCount=(await fs.readdir(path.join(root,'games'),{withFileTypes:true})).filter(entry=>entry.isDirectory()).length;
for(const file of ['index.html','app.js','data.js','model.js','map.js','style.css'])await fs.access(path.join(root,'games/grounded',file));
for(const file of ['roadmap-store.js','merge-core.js'])await fs.access(path.join(root,'shared',file));
assert.ok(!(await fs.readFile(path.join(root,'games/grounded/index.html'),'utf8')).includes('accounts.google.com'));
const edfir=path.join(root,'games/edfir');
for(const name of ['index.html','boot.js','app.js','model.js','guide.js','weapons.js','advice.js','style.css','data-format.js','data/catalog.json','data/drones.json','data/equipment.json','data/advice.json'])await fs.access(path.join(edfir,name));
assert.equal(JSON.parse(await fs.readFile(path.join(edfir,'data/catalog.json'),'utf8')).trophies.length,44);
assert.equal(JSON.parse(await fs.readFile(path.join(edfir,'data/drones.json'),'utf8')).drones.length,55);
// boot 動態引用既有來源，避免重複實作共用 UI、OAuth、store、同步。
for(const file of ['grounded/style.css','talos2/roadmap/sync.js',...['sync-core','sync-session','google-auth','drive-appdata','progress-envelope'].map(n=>'talos2/shared/'+n+'.js')])await fs.access(path.join(root,'games',file));
const ball=path.join(root,'games/ball-x-pit'),ballData=JSON.parse(await fs.readFile(path.join(ball,'data/catalog.json'),'utf8'));
assert.equal(ballData.trophies.length,64);assert.equal(ballData.characters.filter(c=>c.contentSet==='base').length*ballData.levels.length,128);
for(const file of ['index.html','app.js','model.js','style.css'])await fs.access(path.join(ball,file));
assert.ok(!(await fs.readFile(path.join(ball,'index.html'),'utf8')).includes('accounts.google.com'));
assert.ok(!(await fs.readFile(path.join(ball,'app.js'),'utf8')).includes('serviceWorker'));

const orochi=path.join(root,'games/musou-orochi-z');
for(const file of ['index.html','app.js','model.js','style.css','catalog.json'])await fs.access(path.join(orochi,file));
const orochiData=JSON.parse(await fs.readFile(path.join(orochi,'catalog.json'),'utf8'));
assert.equal(orochiData.characterSkills.length,325);
assert.equal(orochiData.stages.length,140);
assert.ok((await fs.readFile(path.join(root,'index.html'),'utf8')).includes('href="games/musou-orochi-z/"'));

const partyDir=path.join(root,'games/party-animals');
for(const file of ['index.html','style.css','app.js','model.js','catalog.js','views.js','backup.js']){
 const published=await fs.readFile(path.join(partyDir,file));
 assert.deepEqual(published,await fs.readFile(new URL('../games/party-animals/dist/'+file,import.meta.url)));
}
assert.match(await fs.readFile(path.join(root,'index.html'),'utf8'),/href="games\/party-animals\/"[^>]*>開啟全獎盃攻略/);
const ironDir=path.join(root,'games/tails-of-iron-2');
for(const file of await fs.readdir(new URL('../games/tails-of-iron-2/dist/',import.meta.url))){
 assert.deepEqual(await fs.readFile(path.join(ironDir,file)),await fs.readFile(new URL('../games/tails-of-iron-2/dist/'+file,import.meta.url)));
}
assert.match(await fs.readFile(path.join(root,'index.html'),'utf8'),/href="games\/tails-of-iron-2\/"/);
const storiesConfig=JSON.parse(await fs.readFile(new URL('../games/monster-hunter-stories/module.json',import.meta.url),'utf8'));
const storiesDir=path.join(root,storiesConfig.publicPath);
const storiesExpected=storiesConfig.publicationStatus!=='research'||storiesConfig.publishResearchPreview===true||process.argv.includes('--include-research');
assert.equal(await fs.access(storiesDir).then(()=>true,()=>false),storiesExpected);
assert.equal(originsPortal.includes('href="'+storiesConfig.publicPath+'"'),storiesExpected);
if(storiesExpected){
 if(storiesConfig.publicationStatus==='research')assert.match(originsPortal,/href="games\/monster-hunter-stories\/"[^>]*>開啟研究預覽/);
 for(const file of await fs.readdir(new URL('../games/monster-hunter-stories/dist/',import.meta.url))){
  assert.deepEqual(await fs.readFile(path.join(storiesDir,file)),await fs.readFile(new URL('../games/monster-hunter-stories/dist/'+file,import.meta.url)));
 }
}
console.log(JSON.stringify({passed:true,files,localLinks:links,basePath:'/game-companion/',modules:moduleCount}));
