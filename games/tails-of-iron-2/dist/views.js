import {chapters,dataVersion,pois,regions,sources} from './world.js';
import {collectionWindows,steps,rareIds} from './route.js';
import {categories,collectibles,coverage,extras,hunts,tarotIds} from './collections.js';
import {buildings,crafting,enemies,materials,trophies,trophyGuideLinks,trophyMilestones} from './checklists.js';
import {byId,isDone,nextStep,value} from './model.js';
import {diagrams,drawExploration} from './exploration.js';

export const pages={home:'首頁',roadmap:'冒險路線',map:'探索地圖',collection:'收藏圖鑑',hunts:'狩獵與 Boss',town:'重建與製作',trophies:'獎盃列表',sources:'來源與設定'};
export const scopeLabels={base:'本體', 'blood-brine':'Blood & Brine'};
const priorityLabels={required:'獎盃路線',recommended:'順路推薦',optional:'額外探索'};
const tiers={platinum:'白金',gold:'金',silver:'銀',bronze:'銅'};
const trophyIcon=row=>'<svg viewBox="0 0 24 24" width="20" height="20" class="trophy-icon" data-tier="'+row.tier+
 '" role="img" aria-label="'+tiers[row.tier]+'獎盃"><path d="M8 4h8v7a4 4 0 0 1-8 0zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 2v5m-4 0h8"/>'+
 (row.tier==='platinum'?'<path d="m12 6 2 2-2 2-2-2z"/>':row.tier==='gold'?'<path d="M10 8h4m-2-2v4"/>':'')+'</svg>';
export const h=text=>String(text??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const names=row=>h(row.nameZh)+(row.nameOriginal?'<small class="original">'+h(row.nameOriginal)+'</small>':'');
const labelOf=id=>{
 const row=byId.get(id);
 return row?.nameZh??(row?.buildingId?byId.get(row.buildingId).nameZh+' 等級 '+row.level:id);
};
const textName=id=>h(labelOf(id));
const external=(url,label)=>'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(label)+'</a>';
const select=(id,label,options,chosen)=>'<label>'+h(label)+'<select id="'+id+'">'+Object.entries(options).map(([key,text])=>
 '<option value="'+h(key)+'"'+(key===chosen?' selected':'')+'>'+h(text)+'</option>').join('')+'</select></label>';
const link=(href,label)=>'<a href="'+h(href)+'">'+h(label)+'</a>';
const searchable=text=>String(text??'').normalize('NFKC').replace(/[‘’]/g,"'").toLowerCase().trim();
const percent=(amount,total)=>Math.floor(amount/total*100);
const check=(group,id,label,checked,accessibleLabel='')=>'<label class="check"><input type="checkbox" data-group="'+group+'" data-key="'+id+'" '+
 (accessibleLabel?'aria-label="'+h(accessibleLabel)+'" ':'')+(checked?'checked':'')+'>'+label+'</label>';
const count=(list,progress)=>list.filter(row=>isDone(progress,row.id)).length;
const wiki=(row)=>row.sourceIds.map(id=>link('#sources/'+id,id)).join(' · ');
const videoLink=(id,seconds)=>{
 const minutes=Math.floor(seconds/60);
 const tail=[minutes%60,seconds%60].map(part=>String(part).padStart(2,'0')).join(':');
 const time=minutes>=60?Math.floor(minutes/60)+':'+tail:tail;
 return external(byId.get(id).url+'&t='+seconds+'s','影片 '+time);
};
const video=row=>row.video?videoLink(...row.video):'';
const chapterScope=scope=>chapters.filter(row=>row.scope===scope);

export function defaultRoute(hash){
 const [page,first,second,third]=hash.replace(/^#/,'').split('/');
 if(!Object.hasOwn(pages,page))return {page:'home',scope:'base',target:null};
 if(page==='roadmap'){
  const chapter=chapters.find(row=>row.id===first);
  return {page,chapter:chapter?.id,scope:chapter?.scope??'base',target:second??null};
 }
 if(page==='map'){
  const region=regions.find(row=>row.id===first);
  const poi=pois.find(row=>row.id===second&&row.regionId===region?.id);
  return {page,scope:region?.scope??'base',region:region?.id,poi:poi?.id,target:third??null};
 }
 const scope=first==='blood-brine'?'blood-brine':'base';
 if(['sources','town','hunts'].includes(page))return {page,scope,target:first??null};
 if(page==='home')return {page,scope,target:null};
 return {page,scope,category:page==='collection'&&Object.hasOwn(categories,second)?second:null,target:page==='collection'?(third??null):(second??null)};
}
export function destination(id){
 const row=byId.get(id);
 if(!row)return '#home';
 if(row.group==='trophies')return '#trophies/'+row.scope+'/'+id;
 if(row.category)return '#collection/'+row.scope+'/'+row.category+'/'+id;
 if(hunts.includes(row)||extras.includes(row)||enemies.includes(row))return '#hunts/'+id;
 if(buildings.includes(row)||row.buildingId||crafting.includes(row)||materials.includes(row))return '#town/'+id;
 return '#roadmap/'+(row.chapterId??row.id)+'/'+id;
}
export function mapDestination(row){
 return row.regionId?'#map/'+row.regionId+'/'+(row.poiIds?.[0]??'region-notes')+'/'+row.id:'';
}
export function makeViews(state){
 const {progress,route,filters}=state;
 const done=id=>isDone(progress,id);
 const target=route.target;
 const next=nextStep(progress,route.scope);
 const status=row=>done(row.id)?'done':'pending';
 const scopeSwitch=(page,base,blood)=>'<nav class="switch" aria-label="攻略範圍">'+
  [['base',base],['blood-brine',blood]].map(([scope,href])=>'<a href="'+href+'" '+(route.scope===scope?'aria-current="page"':'')+'>'+scopeLabels[scope]+'</a>').join('')+'</nav>';
 const risk='<p class="callout">擴充入口需先完成本體主線。可以先閱讀，遊戲內開放後再回基地王座廳接「造船準備」。</p>';
 const scopeNotice=()=>route.scope==='blood-brine'&&!done('base-clear')?risk:'';
 const title=(name,original='')=>'<h1>'+h(name)+(original?'<small class="original">'+h(original)+'</small>':'')+'</h1>';
 const badge=text=>'<span class="tag">'+h(text)+'</span>';
 const targetNote=()=>target&&byId.has(target)?'<p class="target-note">目前定位 '+textName(target)+' <button data-action="clear-target">清除定位</button></p>':'';
 const filterBar=(fields={})=>'<div class="filters"><label>搜尋<input id="query" type="search" value="'+h(filters.query)+'" placeholder="中文、原文或別名"></label>'+
  (fields.status?select('status','顯示',{pending:'未完成',all:'全部',done:'已完成'},filters.status):'')+
  (fields.tier?select('tier','等級',{all:'全部等級',...tiers},filters.tier):'')+
  (fields.priority?select('priority','路線範圍',{all:'全部內容',...priorityLabels},filters.priority):'')+
  (fields.category?select('category','分類',{all:'全部分類',...categories},filters.category):'')+
  (fields.region?select('region','區域',{all:'全部區域',...Object.fromEntries(regions.map(row=>[row.id,row.nameZh]))},filters.region):'')+
  (fields.gate?select('gate','前置',{all:'全部前置',ready:'已符合本站紀錄',waiting:'需核對前置'},filters.gate):'')+
  (fields.period?select('period','出沒',{all:'所有時段',day:'白日',night:'夜間',any:'不限／待核'},filters.period):'')+
  '<button data-action="reset-filters">重設篩選</button></div>'+targetNote();
 const pendingRefs=row=>(row.prereqIds??[]).filter(id=>!done(id));
 const trophyStatus=row=>{
  const missing=pendingRefs(row);
  const milestone=trophyMilestones[row.id];
  const requirement=byId.get(row.prereqIds[0]);
  let metric;
  if(milestone){
   const collected=milestone.ids.filter(done).length;
   const remaining=milestone.ids.length-collected;
   metric=milestone.label+' '+collected+' / '+milestone.ids.length+
    (remaining?' · 還差 '+remaining+' '+milestone.unit:'')+' · '+milestone.handoffLabel+'：'+(done(milestone.handoff)?'已完成':'待交付');
  }else if(row.prereqIds.length===1&&requirement.group==='counts'){
   const recorded=value(progress,'counts',requirement.id);
   metric='擊殺門檻 '+requirement.minimum+' 次 · 到遊戲內核對';
   if(recorded!==undefined)metric+=' · 先前記錄 '+recorded+' 次';
  }else if(row.prereqIds.length===1&&requirement.group==='buildings'){
   const amount=value(progress,'buildings',requirement.id)??0;
   metric='等級 '+amount+' / '+requirement.minimum+
    (amount<requirement.minimum?' · 還差 '+(requirement.minimum-amount):'');
  }else{
   const required=row.prereqIds.length;
   metric=(row.id==='t-platinum'?'本體已跳盃 ':'條件已核對 ')+(required-missing.length)+' / '+required+
    (missing.length?' · 還差 '+missing.length+' 項':'');
  }
  const confirmation=done(row.id)?'PS5 已跳盃':!missing.length?'站內條件已齊，請確認 PS5 跳盃':'';
  return {metric,confirmation,missing};
 };
 const matches=(row,fields={})=>{
  if(row.id===target)return true;
  if(fields.status&&filters.status!=='all'&&filters.status!==status(row))return false;
  if(fields.tier&&filters.tier!=='all'&&row.tier!==filters.tier)return false;
  if(fields.priority&&filters.priority!=='all'&&row.priority!==filters.priority)return false;
  if(fields.category&&filters.category!=='all'&&row.category!==filters.category)return false;
  if(fields.region&&filters.region!=='all'&&row.regionId!==filters.region)return false;
  if(fields.period&&filters.period!=='all'&&(row.period??'any')!==filters.period)return false;
  if(fields.gate&&filters.gate!=='all'&&(pendingRefs(row).length?'waiting':'ready')!==filters.gate)return false;
  const query=searchable(filters.query);
  return [row.nameZh,row.nameOriginal,row.id,...(row.aliases??[])].some(text=>searchable(text).includes(query));
 };
 const empty=(hasRows=true)=>'<p class="empty">'+(hasRows?'目前篩選沒有結果。 <button data-action="show-all">查看全部</button>':'此範圍尚無可列出的查證條目。 '+link('#sources/coverage','查看資料缺口'))+'</p>';
 const labelFor=row=>row.group==='acquired'?'已取得':row.group==='delivered'?'已交付':row.group==='trophies'?'確認 PS5 跳盃':
  row.group==='meals'?'已製作':row.repeatable?'至少完成一次':'已完成';
 const killRequirement=row=>{
  const recorded=value(progress,'counts',row.id);
  return '<p class="verification">擊殺 '+row.minimum+' 次。到遊戲「選單 → 額外 → 獎牌」核對。'+
   (recorded!==undefined?' 先前記錄 '+recorded+' 次。':'')+'</p>';
 };
 const progressInput=(row,body='')=>{
  if(row.group==='buildings'||row.buildingId)
   return check('buildings',row.id,body||'已建造',done(row.id),labelOf(row.id)+(row.buildingId?'':' 等級 '+row.minimum)+' · 已建造');
  return check(row.group,row.id,body||labelFor(row),done(row.id),labelOf(row.id)+' · '+labelFor(row));
 };
 const refs=(list)=>'<ul class="check-links">'+list.map(id=>{
  const row=byId.get(id);
  const name=labelOf(id);
  const content=row.group==='counts'?'<div><strong>'+h(name)+'</strong>'+killRequirement(row)+'</div>':
   progressInput(row,(row.group==='trophies'?trophyIcon(row):'')+h(name)+(row.group==='buildings'?' 等級 '+row.minimum:''));
  return '<li>'+content+
   (row.category==='fish'?check('delivered',id,'水族館已交付',value(progress,'delivered',id),name+' · 水族館已交付'):'')+
   '<a href="'+h(destination(id))+'" aria-label="查看'+h(name)+'的攻略">查看攻略</a></li>';
 }).join('')+'</ul>';
 const references=(row,context)=>{
  const ids=pendingRefs(row);
  if(!row.prereqIds?.length)return '';
  if(context==='roadmap'&&ids.length){
   return '<div class="refs roadmap-inline"><strong>待核對 '+ids.length+' 項前置</strong>'+refs(ids)+'</div>';
  }
  return '<details class="refs" data-detail="prereq-'+row.id+'" '+(target===row.id?'open':'')+'><summary>'+
   (ids.length?'先核對 '+ids.length+' 項前置':'前置已核對')+'</summary>'+refs(row.prereqIds)+'</details>';
 };
 const relatedTrophies=(row)=>{
  const matches=trophies.filter(trophy=>trophy.id!=='t-platinum'&&
   (trophy.prereqIds.includes(row.id)||trophyGuideLinks[trophy.id]?.includes(row.id)));
  if(!matches.length)return '';
  return '<ul class="linked-trophies" aria-label="相關 PS5 獎盃">'+matches.map(trophy=>{
   const {metric,confirmation}=trophyStatus(trophy);
   return '<li>'+progressInput(trophy,'<span class="visually-hidden">確認 PS5 跳盃</span>')+
    '<div>'+link(destination(trophy.id),trophy.nameZh)+'<small>'+h(metric)+
    (confirmation?' · '+h(confirmation):'')+'</small></div></li>';
  }).join('')+'</ul>';
 };
 const rowLinks=(row,context)=>{
  const links=[];
  if(row.regionId&&context!=='map')links.push(link(mapDestination(row),row.poiIds?.length?'在地圖看':'查看區域線索'));
  if(row.chapterId&&context!=='roadmap')links.push(link('#roadmap/'+row.chapterId+'/'+row.id,'回到攻略步驟'));
  if(row.category&&context!=='collection')links.push(link(destination(row.id),'在圖鑑查看'));
  if((row.group==='buildings'||row.group==='meals'||crafting.includes(row))&&context!=='town')links.push(link(destination(row.id),'重建與製作'));
  if(hunts.includes(row)&&context!=='hunts')links.push(link(destination(row.id),'狩獵列表'));
  if(row.video)links.push(video(row));
  links.push(wiki(row));
  return '<div class="links">'+links.join('')+'</div>';
 };
 const relatedChecks=(row,context)=>{
  const ids=row.relatedIds??[];
  if(!ids.length)return '';
  if(context==='roadmap'){
   const placed=collectionWindows.filter(([anchor])=>anchor===row.id).flatMap(([, ,items])=>items);
   const nearby=ids.filter(id=>!placed.includes(id));
   return nearby.length?'<div class="refs roadmap-inline"><strong>相關核對</strong>'+refs(nearby)+'</div>':'';
  }
  return '<details class="refs" data-detail="related-'+row.id+'"><summary>相關核對</summary>'+refs(ids)+'</details>';
 };
 const recordBody=(row,context,showActions=true)=>(showActions?'<p>'+h(row.actions)+'</p>':'')+
   (row.group==='counts'?killRequirement(row):'')+
   (row.verification?'<p class="verification"><strong>完成核對</strong> '+h(row.verification)+'</p>':'')+
   references(row,context)+
   (context==='roadmap'?'':relatedChecks(row,context))+
   (row.category==='fish'?'<div class="links">'+check('delivered',row.id,'已在水族館核對交付',value(progress,'delivered',row.id)===true)+
    link('#map/region-hardshell/poi-aquarium/aquarium-turnin','水族館地圖')+'<small>時段未核對</small></div>':'')+rowLinks(row,context);
 const rowView=(row,context)=>{
  const completed=done(row.id);
  const focused=target===row.id;
  const reduced=context==='roadmap'&&completed&&!focused;
  const heading=row.group==='counts'?'<h3>'+names(row)+'</h3>':
   '<h3 class="record-check-heading">'+progressInput(row,'<span>'+names(row)+
    (row.group==='buildings'?' <small class="original">等級 '+row.minimum+' 已建造</small>':'')+'</span>')+'</h3>';
  return '<article class="record'+(focused?' focused':'')+'" id="'+row.id+'" tabindex="-1">'+heading+
   (context==='roadmap'?relatedTrophies(row):'')+
   (row.warning?'<p class="callout">'+h(row.warning)+'</p>':'')+
   (reduced?'<details data-detail="'+row.id+'"><summary>查看完成步驟</summary>'+recordBody(row,context)+'</details>':recordBody(row,context))+
   (context==='roadmap'?relatedChecks(row,context):'')+
   (context==='roadmap'?'':relatedTrophies(row))+'</article>';
 };
 const listed=(rows,fields,context)=>rows.filter(row=>matches(row,fields)).map(row=>rowView(row,context)).join('');
 const section=(heading,body)=>'<section><h2>'+h(heading)+'</h2>'+body+'</section>';
 const tile=(href,label,amount,total,active=false)=>'<a class="tile" href="'+href+'" '+(active?'aria-current="page"':'')+'><span>'+h(label)+'</span><strong>'+amount+
  (total?' / '+total:'')+'</strong>'+(total?'<span>'+percent(amount,total)+'%</span><progress value="'+amount+'" max="'+total+'" aria-label="'+h(label)+'"></progress>':'<span>已記錄 · 全量未查明</span>')+'</a>';
 function home(){
  const known=trophies.filter(row=>row.scope==='base');
  const optional=collectibles.filter(row=>row.group==='acquired'&&row.priority==='optional');
  const back=pois.filter(row=>value(progress,'revisit',row.id));
  const upcoming=route.scope==='blood-brine'&&rareIds.every(done)&&!done('aquarium-turnin')?byId.get('aquarium-turnin'):next;
  return '<div class="intro">'+title('北境冒險手冊','Tails of Iron 2: Whiskers of Winter')+
   '<p>PS5 白金、Blood &amp; Brine 擴充與順路探索。攻略含完整劇透。</p>'+
   scopeSwitch('home','#home/base','#home/blood-brine')+'</div>'+scopeNotice()+
   (upcoming?'<section class="continue"><h2>繼續遊玩</h2><p>'+textName(upcoming.chapterId)+' · '+textName(upcoming.id)+'</p>'+
     link(destination(upcoming.id),'前往下一個攻略步驟')+'</section>':section('繼續遊玩','<p>本範圍的必要故事步驟已完成。可前往獎盃列表或探索查漏。</p>'))+
   '<div class="tiles">'+tile('#trophies/base','本體白金路線',count(known,progress),27)+
   tile('#trophies/blood-brine','PS5 全獎盃',count(trophies,progress),33)+
   tile('#collection/base/tarot','塔羅牌',tarotIds.filter(done).length,8)+
   tile('#collection/base/gear','額外收藏',count(optional,progress),null)+'</div>'+
   section('回訪清單',back.length?'<ul>'+back.map(row=>'<li>'+link('#map/'+row.regionId+'/'+row.id,row.nameZh)+'</li>').join('')+'</ul>':
    '<p>可在探索地圖標記暫時進不去或打算稍後回來的地點。</p>'+link('#map','開啟探索地圖'));
 }
 const roadmapRows=[...steps,...collectibles,...hunts,...extras,...crafting,...buildings];
 function roadmap(){
  const chapter=byId.get(route.chapter)??byId.get(next?.chapterId)??chapterScope(route.scope)[0];
  const rows=roadmapRows.filter(row=>row.chapterId===chapter.id);
  const chapterSteps=steps.filter(row=>row.chapterId===chapter.id);
  const windows=collectionWindows.filter(([anchor])=>chapterSteps.some(row=>row.id===anchor));
  const placed=new Set(chapterSteps.map(row=>row.id));
  const shortcuts={};
  const timed=chapterSteps.map(row=>{
   shortcuts[row.id]=row.nameZh;
   const nearby=windows.filter(([anchor])=>anchor===row.id).map(([,label,ids])=>{
    ids.forEach(id=>placed.add(id));
    const anchor='route-'+ids[0];
    shortcuts[anchor]=label;
    return '<section class="route-window"><h2 id="'+anchor+'">'+h(label)+'</h2>'+
     ids.map(id=>rowView(byId.get(id),'roadmap')).join('')+'</section>';
   }).join('');
   return rowView(row,'roadmap')+nearby;
  }).join('');
  const flexible=rows.filter(row=>!placed.has(row.id));
  if(flexible.length)shortcuts['route-revisit']='本章可回訪與查漏';
  const list=timed+(flexible.length?'<section><h2 id="route-revisit">本章可回訪與查漏</h2>'+
   flexible.map(row=>rowView(row,'roadmap')).join('')+'</section>':'');
  const siblings=chapterScope(chapter.scope);
  const index=siblings.indexOf(chapter);
  return title(chapter.nameZh)+scopeSwitch('roadmap','#roadmap/r00','#roadmap/d00')+scopeNotice()+
   (chapter.id==='d05'&&rareIds.every(done)&&!done('aquarium-turnin')?'<p class="callout">四個罕見目擊已完成，可以回水族館交付。</p>':'')+
   '<p>'+h(chapter.trigger)+'</p><div class="chapter-tools">'+
   select('chapter','章節',Object.fromEntries(siblings.map(row=>[row.id,row.nameZh])),chapter.id)+
   '<span>本章核對 '+count(rows,progress)+' / '+rows.length+'</span>'+
   (Object.keys(shortcuts).length?select('roadmap-section','段落',{'':'跳到本章段落',...shortcuts},target):'')+
   (next?link(destination(next.id),'回到下一個必要步驟'):'')+'</div>'+list+
   '<nav class="switch" aria-label="前後章節">'+(siblings[index-1]?link('#roadmap/'+siblings[index-1].id,'← '+siblings[index-1].nameZh):'')+
   (siblings[index+1]?link('#roadmap/'+siblings[index+1].id,siblings[index+1].nameZh+' →'):'')+'</nav>';
 }
 function collection(){
  const fields={category:true,status:true,region:true};
  const rows=collectibles.filter(row=>row.scope===route.scope);
  const keys=Object.keys(categories).filter(key=>rows.some(row=>row.category===key));
  const categoriesNav='<nav class="collection-categories" aria-label="收藏分類">'+['all',...keys].map(key=>{
   const category=key==='all'?rows:rows.filter(row=>row.category===key);
   return '<a href="#collection/'+route.scope+(key==='all'?'':'/'+key)+'" '+(filters.category===key?'aria-current="page"':'')+'>'+
    h(categories[key]??'全部')+' <small>'+count(category,progress)+' / '+category.length+'</small></a>';
  }).join('')+'</nav>';
  const categoryOptions=Object.fromEntries(['all',...keys].map(key=>{
   const category=key==='all'?rows:rows.filter(row=>row.category===key);
   return [key,(categories[key]??'全部')+' '+count(category,progress)+' / '+category.length];
  }));
  const renderRow=row=>{
   const focus=target===row.id;
   const expanded=state.collectionDetails?.get(row.id)??focus;
   const detailId='collection-detail-'+row.id;
   const location=row.poiIds?.[0]?labelOf(row.poiIds[0]):labelOf(row.regionId)+'・位置待核';
   const place=link(mapDestination(row),location);
   const timing=row.chapterId?'<small class="original">'+textName(row.chapterId)+'</small>':'';
   return '<tbody class="record collection-record'+(focus?' focused':'')+'" id="'+row.id+'" tabindex="-1">'+
    '<tr class="collection-item"><th scope="row">'+progressInput(row,'<span>'+names(row)+'</span>')+'</th>'+
    '<td class="collection-location">'+place+timing+'</td><td class="collection-condition">'+h(row.actions)+'</td>'+
    '<td class="collection-action"><button type="button" id="collection-toggle-'+row.id+'" data-action="collection-detail" data-collection-key="'+
    row.id+'" aria-expanded="'+expanded+'" aria-controls="'+detailId+'" aria-label="'+h(row.nameZh)+'・詳情">詳情</button></td></tr>'+
    '<tr class="collection-extras" id="'+detailId+'" '+(expanded?'':'hidden')+'><td colspan="4">'+
    '<div class="collection-mobile-location">'+place+timing+'</div>'+relatedTrophies(row)+
    recordBody(row,'collection',false)+'</td></tr></tbody>';
  };
  const renderTable=(key,label,list)=>'<div class="collection-table-frame'+(list.length>9?' long-list':'')+'" data-collection-frame="'+key+'">'+
   '<table class="collection-table" aria-label="'+h(label)+'"><thead><tr><th scope="col">收集項目</th>'+
   '<th scope="col">地點／章節</th><th scope="col">取得條件</th><th scope="col">詳情</th></tr></thead>'+list.map(renderRow).join('')+'</table></div>';
  return title('收藏圖鑑')+scopeSwitch('collection','#collection/base','#collection/blood-brine')+
   categoriesNav+
   '<div class="collection-filters">'+select('collection-category','收藏分類',categoryOptions,filters.category)+
   filterBar({status:true,region:true})+'</div>'+
   (route.scope==='blood-brine'?'<p class="callout">官方列有 32 種水生生物。目前可追蹤四種罕見目擊；是否納入 32 種及普通魚名錄待核。攻略影片有提到區域魚抓齊後可開附近獎勵箱。 '+link('#sources/S10','查看影片來源')+'</p>':'')+
   (keys.map(key=>{
    const visible=rows.filter(row=>row.category===key&&matches(row,fields));
    const trophy=key==='tarot'?byId.get('t-tarot'):key==='fish'?byId.get('t-dlc-fish'):null;
    if(!visible.length&&(!trophy||filters.category!==key))return '';
    const progressNote=trophy?'<p class="collection-metric">'+h(trophyStatus(trophy).metric)+' · '+
     link(destination(trophy.id),'查看獎盃缺項與交付')+'</p>':'';
    return section(categories[key],progressNote+(visible.length?renderTable(key,categories[key],visible):empty()));
   }).join('')||empty(rows.some(row=>filters.category==='all'||row.category===filters.category)));
 }
 function trophyPage(){
  const fields={status:true,tier:true};
  const rows=trophies.filter(row=>row.scope===route.scope);
  const renderRow=row=>{
   const {metric,confirmation,missing}=trophyStatus(row);
   const focus=target===row.id;
   const completed=row.prereqIds.filter(done);
   const breakdown=(missing.length?'<strong>尚缺 '+missing.length+' 項</strong>'+refs(missing):'')+
    (completed.length?'<strong>已核對 '+completed.length+' 項</strong>'+refs(completed):'');
   return '<tr class="record trophy-row'+(focus?' focused':'')+'" id="'+row.id+'" tabindex="-1"><th scope="row">'+
    progressInput(row,trophyIcon(row)+'<span>'+names(row)+'</span>')+'</th>'+
    '<td class="trophy-condition">'+h(row.actions)+'</td><td class="trophy-tracking"><p class="trophy-metric">'+h(metric)+
    (confirmation?'<small class="trophy-confirmation">'+h(confirmation)+'</small>':'')+'</p>'+
    '<details data-detail="requirement-'+row.id+'" '+(focus?'open':'')+'><summary>'+
    (missing.length?'查看缺項與攻略':'查看核對紀錄')+'</summary>'+
    '<div class="requirement-detail">'+breakdown+'<div class="links">'+wiki(row)+'</div></div></details></td></tr>';
  };
  const list=rows.filter(row=>matches(row,fields)).map(renderRow).join('');
  return title('獎盃列表','PS5')+'<p>站內進度顯示還差的條件。可展開缺項直接核對，實際跳盃後勾選杯名。</p>'+
   '<nav class="tiles trophy-scopes" aria-label="本體與擴充">'+Object.keys(scopeLabels).map(scope=>{
    const scopeRows=trophies.filter(row=>row.scope===scope);
    return tile('#trophies/'+scope,scopeLabels[scope],count(scopeRows,progress),scopeRows.length,route.scope===scope);
   }).join('')+'</nav>'+filterBar(fields)+(list?'<div class="trophy-scroll"><table class="trophy-table"><caption class="visually-hidden">'+
    scopeLabels[route.scope]+'獎盃</caption><thead><tr><th scope="col">獎盃</th><th scope="col">條件</th><th scope="col">追蹤進度</th></tr></thead>'+
    '<tbody>'+list+'</tbody></table></div>':empty());
 }
 function mapPin(id,x,y,selected){
  const point=byId.get(id);
  const world=regions.includes(point);
  const diagram=diagrams[world?id:point.regionId];
  const markerIds=diagram?.markers.filter(([poi])=>world||poi===id).flatMap(([, , ,items])=>items)??[];
  const rows=markerIds.map(key=>byId.get(key));
  const complete=count(rows,progress);
  const revisit=world?pois.some(poi=>poi.regionId===id&&value(progress,'revisit',poi.id)):value(progress,'revisit',id);
  const label=point.nameZh+(rows.length?'，已勾選 '+complete+' / '+rows.length:'')+(revisit?'，待回訪':'');
  const href=world?'#map/'+id:'#map/'+point.regionId+'/'+id;
  const allDone=rows.length>0&&complete===rows.length;
  return '<a class="map-node" href="'+href+'" role="link" aria-label="'+h(label)+'" '+
   (selected?'aria-current="location" ':'')+(allDone?'data-complete="true" ':'')+'transform="translate('+x+' '+y+')">'+
   '<circle class="map-pin-hit" r="28"/><circle class="map-pin-dot" r="10"/>'+
   (allDone?'<path class="map-pin-check" d="m-4 0 3 3 6-6"/>':'<path class="map-pin-check" d="M-3 0h6"/>')+
   '<text class="map-pin-name" y="-25" text-anchor="middle">'+h(point.nameZh)+'</text>'+
   (rows.length||revisit?'<text class="map-meta" y="30" text-anchor="middle">'+
    (rows.length?complete+' / '+rows.length:'')+(revisit?' · 回訪':'')+'</text>':'')+'</a>';
 }
 function mapPage(){
  const region=byId.get(route.region);
  const poi=byId.get(route.poi);
  const locations=region?pois.filter(row=>row.regionId===region.id):[];
  const diagram=region?diagrams[region.id]:null;
  const plotted=new Set((diagram?.nodes??[]).map(([id])=>id));
  const fields={status:true,priority:true,gate:true,period:true};
  const rows=region?[...roadmapRows,...enemies].filter(row=>row.regionId===region.id&&(!poi||row.poiIds?.includes(poi.id))):[];
  const found=rows.filter(row=>matches(row,fields));
  const grouped=poi?listed(rows,fields,'map'):
    [...locations.map(row=>[row.nameZh,found.filter(item=>item.poiIds?.[0]===row.id)]),['區域線索 · 站位待核',found.filter(item=>!item.poiIds?.length)]]
    .map(([name,list])=>list.length?section(name,list.map(row=>rowView(row,'map')).join('')):'').join('');
  const quickRows=poi?rows.filter(row=>row.group==='acquired'||row.group==='delivered'):[];
  const quick=quickRows.filter(row=>matches(row,fields));
  const locationLinks=points=>points.map(row=>'<a '+(row.id===poi?.id?'aria-current="location" ':'')+
   'href="'+(region?'#map/'+region.id+'/'+row.id:'#map/'+row.id)+'">'+names(row)+'</a>').join('');
  return title(region?.nameZh??'探索地圖',region?.nameOriginal)+
   '<p>'+(region?'點圖上的收藏名稱可勾選或取消。實線標示已核對走向，虛線表示流程順序；線段與圖釘依相對位置排版。':'選擇區域，查看 2D 行進圖與可勾選的蒐集品。')+'</p>'+
   '<div class="map-controls"><button data-action="zoom-out">縮小</button><button data-action="zoom-in">放大</button>'+
   '<button data-action="zoom-reset" aria-label="還原地圖縮放">還原 '+state.zoom+'%</button>'+
   select('map-region','區域',{world:'世界區域',...Object.fromEntries(regions.map(row=>[row.id,row.nameZh]))},region?.id??'world')+'</div>'+
   (region?link('#map','← 世界區域'):'')+
   drawExploration({region,world:regions,selected:poi?.id,zoom:state.zoom,pin:mapPin,
    sourceLink:id=>link('#sources/'+id,id),clipLink:videoLink,
    markerControl:id=>'<div class="map-collectible'+(target===id?' map-collectible-target':'')+'" data-map-item="'+id+'">'+
     progressInput(byId.get(id),h(labelOf(id)))+'</div>'})+
   '<nav class="map-list" aria-label="'+(region?'已繪地點':'區域')+'文字列表">'+
   locationLinks(region?locations.filter(row=>plotted.has(row.id)):regions)+'</nav>'+
   (locations.some(row=>!plotted.has(row.id))?'<div><h2>位置待核的地標</h2><nav class="map-list" aria-label="位置待核的地標">'+
    locationLinks(locations.filter(row=>!plotted.has(row.id)))+'</nav></div>':'')+
   (poi?'<div class="map-location"><h2 id="'+poi.id+'" tabindex="-1">'+names(poi)+'</h2><p>'+h(poi.relativeHint)+'</p>'+
    '<div class="links">'+check('visited',poi.id,'已到訪',value(progress,'visited',poi.id))+
    check('revisit',poi.id,'標記回訪',value(progress,'revisit',poi.id))+link('#map/'+region.id,'查看整個區域')+'</div>'+
    (quick.length?'<h3>地點收藏速勾</h3>'+refs(quick.map(row=>row.id)):'')+'</div>':'')+
   (region?scopeNotice()+'<section aria-labelledby="map-checklist"><h2 id="map-checklist">下方區域清單</h2>'+
    '<p>搜尋與篩選只套用於下方清單，圖上仍顯示已取得和未取得的收藏。</p>'+filterBar(fields)+
    (grouped||empty(rows.length>0))+'</section>':'');
 }
 function huntPage(){
  const fields={region:true,status:true,period:true};
  const encounters=[
   ['剪鉗怪','Snip Snap','dlc-marlin'],['大魷怪','Dhalsquid','dlc-salmon'],['沼澤踐踏者','Swampstomp','dlc-sturgeon'],
   ['烈焰駒','Blaze Pony','dlc-puffer'],['海怪','Kraken','dlc-kraken'],['阿佩普','Apep','dlc-hiss'],
   ['嘶鳴勇士','Hiss Champion','dlc-hiss'],['失控衛星','Rogue Satellite','dlc-satellite'],['月織陷阱','Moon Weaver Trap','dlc-moon'],
  ];
  return title('狩獵與 Boss')+'<p>狩獵依日誌接取及回報。沒開放時先推區域主線；焚灼系列在本體通關後開放。</p>'+filterBar(fields)+
   ['region-outskirts','region-golden','region-rift','region-white'].map(id=>{
    const rows=hunts.filter(row=>row.regionId===id);
    const list=listed(rows,fields,'hunts');
    return list?section(byId.get(id).nameZh+' '+count(rows,progress)+' / '+rows.length,list):'';
   }).join('')+
   section('擊殺查漏','<p>在遊戲「選單 → 額外 → 獎牌」核對實際計數。可在床上切換日夜，再出入區域刷新；有需要時先存檔再讀取。</p>'+
    (listed(enemies,fields,'hunts')||empty()))+
   section('可重複狩獵',listed(extras,fields,'hunts')||empty())+
   section('主要戰鬥與擴充遭遇','<p>出發前用圖鑑核對敵人弱點，再按抗性換裝。角色太重時調整裝備，留足閃避空間。擴充遭遇的官方分類待實機確認。</p><div class="links">'+
    ['arena-win','base-clear','boss-harat'].map(id=>link(destination(id),byId.get(id).nameZh)).join('')+'</div><ul>'+
    encounters.map(([zh,en,id])=>'<li>'+link(destination(id),zh)+' <small>'+h(en)+'</small></li>').join('')+'</ul>');
 }
 function town(){
  return title('重建與製作')+'<p>在遊戲裡完成建造後勾選等級，較低等級會一併勾選。取消某級也會取消更高等級。每級列出升級用量，請在遊戲內核對持有素材。</p>'+
   buildings.map(row=>{
    const level=value(progress,'buildings',row.id)??0;
    return '<section id="'+row.id+'" tabindex="-1"><h2>'+names(row)+'</h2>'+relatedTrophies(row)+rowLinks(row,'town')+
     '<div class="level-grid">'+row.levels.map(item=>'<div class="record" id="'+item.id+'" tabindex="-1"><h3 class="record-check-heading">'+
      progressInput(item,'等級 '+item.level+' 已建造')+' '+(item.level===level+1?badge('下次升級'):'')+'</h3>'+
      (item.questPrereqIds.length?'<details data-detail="materials-'+item.id+'"><summary>關聯任務</summary>'+refs(item.questPrereqIds)+'</details>':'')+
      '<ul>'+item.materials.map(({itemId,qty})=>'<li>'+link('#town/'+itemId,byId.get(itemId).nameZh)+' × '+qty+'</li>').join('')+
      '</ul>'+wiki(item)+'</div>').join('')+'</div></section>';
   }).join('')+
   section('料理與三級裝備',crafting.map(row=>rowView(row,'town')).join(''))+
   section('素材與取得線索',materials.map(row=>{
    const inventory=value(progress,'inventory',row.id);
    return '<article class="record" id="'+row.id+'" tabindex="-1"><h3>'+names(row)+'</h3><p>'+h(row.actions)+'</p>'+
     (inventory!==undefined?'<small>先前庫存記錄 '+inventory+' · 以遊戲內為準</small>':'')+'<div class="links">'+
     (row.ref?link(destination(row.ref),byId.get(row.ref).nameZh):'')+wiki(row)+'</div></article>';
   }).join(''));
 }
 function sourcePage(){
  return title('來源與設定')+'<p>模組資料 '+h(dataVersion)+'。2026-12-31 公開來源整理。PS5 尚未實機驗收。本體杯名採 PS5 繁中清單；擴充杯名及未核對的遊戲用語採本站參考譯名。遊戲圖像與影片開啟原站。</p>'+
   '<section id="coverage" tabindex="-1"><h2>資料覆蓋</h2>'+coverage.map(row=>'<article class="record"><h3>'+h(row.nameZh)+'</h3><p>'+
    (row.officialTotal===null?'全量未查明，已核實 '+row.verifiedCount+' 項':
     row.confidence==='partial'?'官方公布 '+row.officialTotal+' 項，已有 '+row.verifiedCount+' 項公開來源線索':
     '已核實 '+row.verifiedCount+' / '+row.officialTotal)+
    (row.entryCount!==row.verifiedCount?'（已收錄 '+row.entryCount+' 則）':'')+'。'+h(row.notes)+'</p>'+wiki(row)+'</article>').join('')+'</section>'+
   section('資料查證與更正','<p>要回報錯誤，可提供條目深連結或畫面中的資料 ID、PS5 版本、日誌顯示及實際地標。來源失效仍可使用站內文字攻略。</p>'+
    sources.map(row=>'<article class="record" id="'+row.id+'" tabindex="-1"><h3>'+h(row.id)+' · '+external(row.url,row.name)+'</h3><p>'+h(row.evidenceSummary)+'</p>'+
    '<small>'+h(row.platform)+' · '+h(row.retrievedAt)+'</small></article>').join(''));
 }
 return {home,roadmap,map:mapPage,collection,hunts:huntPage,town,trophies:trophyPage,sources:sourcePage}[route.page]();
}
