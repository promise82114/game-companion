// Original side-view diagrams. Coordinates belong to the diagram, not to the game.
export const diagrams={
 'region-golden':{
  terrain:'forest',
  nodes:[
   ['poi-lake',94,143],['poi-camp',242,143],['poi-nest',456,94],['poi-mushroom',709,94],
   ['poi-mole',706,253],
  ],
  paths:[
   {from:'poi-camp',to:'poi-lake',via:[[186,143]],label:'向左至河岸',sourceIds:['S31']},
   {from:'poi-nest',to:'poi-mushroom',via:[[534,94],[562,121],[626,121],[652,94]],label:'向右前往農場',sourceIds:['S31']},
  ],
  notes:[
   {x:528,y:248,text:'區域右下・地下通道',sourceIds:['S03','S31']},
  ],
 },
 'region-rift':{
  terrain:'ravine',
  nodes:[['poi-forge',144,151],['poi-bridge',354,224],['poi-merlin',633,159],['poi-merlin-upper',605,61]],
  paths:[
   {from:'poi-forge',to:'poi-bridge',via:[[221,151],[262,184],[309,184],[332,224]],label:'右一區，再到橋下',sourceIds:['S03','S05']},
   {from:'poi-merlin',to:'poi-merlin-upper',via:[[691,159],[691,61]],label:'爬梯後往左',sourceIds:['S06','S16']},
  ],
 },
 'region-outskirts':{
  terrain:'moor',
  nodes:[['poi-farm',438,124],['poi-tomb',700,124],['poi-blackfoot',152,245],['poi-marlin',103,95],['poi-broken-bridge',355,251]],
  paths:[
   {from:'poi-tomb',to:'poi-farm',via:[[612,124],[582,149],[510,149],[490,124]],label:'從陵墓一帶向左',sourceIds:['S26']},
   {from:'poi-farm',to:'poi-blackfoot',via:[[388,124],[355,148],[272,148],[244,178],[244,245]],label:'向左過橋後下洞',sourceIds:['S33']},
  ],
 },
 'region-hub':{terrain:'keep',nodes:[['poi-throne',200,125],['poi-town',585,125]],paths:[]},
 'region-white':{terrain:'snow',nodes:[['poi-warren',215,177],['poi-ice',601,116]],paths:[]},
 'region-crimson':{terrain:'keep',nodes:[['poi-arena',230,137],['poi-docks',612,205]],paths:[]},
 'region-cauldron':{terrain:'snow',nodes:[['poi-summit',410,101]],paths:[]},
 'region-hardshell':{terrain:'coast',nodes:[['poi-aquarium',257,140],['poi-ship',590,168]],paths:[]},
};
const levels={
 forest:['M16 193Q65 166 120 178T220 192L322 192M375 141Q443 125 500 139T649 140L784 140',
  'M447 287Q532 265 577 280T784 284','M53 107l13-28 13 28m42-13 18-38 18 38m584-25 17-37 17 37'],
 ravine:['M17 198H185l52 35h221m47-24h158l42-23h77','M514 97h103l75-15h92','M24 270Q83 235 158 263m303 14q60-30 101-10'],
 moor:['M16 172l94-19 66 22 106-4m40 21h191l63-35h207','M49 286q71-39 170-11h208','M601 97l35-45 35 45m10 0 35-47 43 47'],
 keep:['M42 187V87h60v83m21 18v-51h39V73h105v105m49 58h166m74-16v-61h58v58m28 45h120','M38 252h244m307-31h192'],
 snow:['M23 173l106-116 86 99 116-100 77 73 93-88 84 94 106-78 88 109','M35 223q147-37 284-13m130-4q155-29 320-12'],
 coast:['M18 204h343l65 28h354m-300 14h112m-46 15h171','M60 202v-66l76-52 63 52v60m339 8 46 16h74l32-30'],
};

export function drawExploration({region,world,selected,zoom=100,pin,sourceLink}){
 const diagram=region?diagrams[region.id]:null;
 const nodes=diagram?diagram.nodes:world.map((row,index)=>[row.id,106+(index%4)*196,index<4?105:237]);
 const locations=new Map(nodes.map(([id,x,y])=>[id,[x,y]]));
 const terrain=diagram?levels[diagram.terrain]:['M0 158Q115 128 226 161T456 157T800 154M0 269Q110 259 214 279T445 269T800 281'];
 const pathHtml=(diagram?.paths??[]).map(row=>{
  const points=[locations.get(row.from),...(row.via??[]),locations.get(row.to)];
  const center=Math.floor(points.length/2);
  const [x,y]=points[center-1], [endX,endY]=points[center];
  const angle=Math.atan2(endY-y,endX-x)*180/Math.PI;
  return '<g><title>'+row.label+'</title><polyline points="'+points.map(point=>point.join(',')).join(' ')+'"/>'+
   '<path class="direction-arrow" d="M-5-5 1 0-5 5" transform="translate('+((x+endX)/2)+' '+((y+endY)/2)+') rotate('+angle+')"/></g>';
 }).join('');
 const drawing='<div class="map-overflow" tabindex="0" aria-label="2D 地圖，可水平捲動">'+
  '<svg class="relationship side-map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 328" style="--map-zoom:'+zoom+'%" aria-label="'+
  (region?'區域 2D 路線圖':'世界區域索引')+'"><rect width="800" height="328" class="map-paper"/>'+
  '<g class="terrain" aria-hidden="true">'+terrain.map(d=>'<path d="'+d+'"/>').join('')+'</g>'+
  '<g class="surveyed-paths">'+pathHtml+'</g>'+
  nodes.map(([id,x,y])=>pin(id,x,y,id===selected)).join('')+
  (diagram?.notes??[]).map(row=>'<text class="terrain-caption" x="'+row.x+'" y="'+row.y+'">'+row.text+'</text>').join('')+
  '</svg></div>';
 const directions=(diagram?.paths??[]).map(row=>'<li>'+row.label+' · '+row.sourceIds.map(sourceLink).join('、')+'</li>').join('');
 return drawing+(directions?'<details class="map-directions"><summary>圖上路段的方向與來源</summary><ul>'+directions+'</ul></details>':'');
}
