// Hand-lettered route panels. These positions describe relative travel and UI placement.
const segment=(from,to,label,sourceIds,{via=[],kind='walk',clip=null}={})=>({from,to,label,sourceIds,via,kind,clip});
export const diagrams={
 'region-golden':{
  bands:[[152,'地表'],[296,'地下上段'],[438,'深層']],
  nodes:[
   ['poi-lake',115,152],['poi-camp',314,152],['poi-nest',550,152],['poi-mushroom',840,152],
   ['poi-farm-well',705,227],['poi-farm-cellar',885,291],['poi-pauldron-altar',493,331],
   ['poi-forest-crawl',755,438],['poi-mole',885,398],['poi-earth-altar',207,351],
  ],
  paths:[
   segment('poi-camp','poi-lake','從廢棄遊俠營地向左到河岸',['S31']),
   segment('poi-nest','poi-mushroom','由聖巢村往右到農場',['S31']),
   segment('poi-mushroom','poi-farm-well','農場旁找井口，下第一段梯',['S31'],{via:[[705,152]],kind:'climb'}),
   segment('poi-farm-well','poi-pauldron-altar','井下走上方支路，鉤上高處，往左鑿開礦脈再攀上祭壇',['S16','S09'],{via:[[635,325],[580,325],[553,295]],kind:'grapple',clip:['S09',2385]}),
   segment('poi-farm-well','poi-forest-crawl','井下沿右側走，下第二段梯，在梯底找矮洞',['S31'],{via:[[735,283],[735,407],[704,407]],kind:'climb'}),
   segment('poi-forest-crawl','poi-mole','爬過矮洞，進掩體後沿右梯往上找鼴鼠',['S31'],{via:[[835,438],[835,398]],kind:'crawl'}),
   segment('poi-mushroom','poi-farm-cellar','用鑰匙打開農舍內側門，進洞窟取火焰能力和祖母綠',['S23'],{via:[[916,152],[916,291]],kind:'sequence'}),
  ],
  markers:[
   ['poi-lake',60,188,['deliver-rod','card-beggar']],['poi-camp',256,188,['sign-rangers','fish-sturgeon']],
   ['poi-nest',474,186,['sign-nestminster']],['poi-mushroom',780,188,['card-farmer']],
   ['poi-farm-cellar',522,336,['power-fire','chest-emerald']],['poi-pauldron-altar',324,371,['dc-pauldron']],
   ['poi-mole',809,444,['side-rod']],['poi-earth-altar',105,393,['rune-earth']],
  ],
 },
 'region-rift':{
  bands:[[119,'上層'],[272,'地表'],[403,'下層']],
  nodes:[
   ['poi-forge',127,270],['poi-bridge',353,387],['poi-merlin',671,270],['poi-merlin-ladder',814,121],
   ['poi-merlin-upper',585,121],['poi-helmet-altar',351,121],['poi-rift-fire',875,397],
  ],
  paths:[
   segment('poi-forge','poi-bridge','從鐵匠鋪往右一區，到斷橋下挖眼鏡',['S03','S05'],{via:[[289,270],[289,387]],kind:'climb'}),
   segment('poi-merlin','poi-merlin-ladder','小屋右側爬梯到上層',['S06','S16'],{via:[[814,270]],kind:'climb'}),
   segment('poi-merlin-ladder','poi-merlin-upper','梯頂向左，用天花板鉤點跨缺口找騎士牌',['S06'],{via:[[754,121],[728,95],[664,95],[639,121]],kind:'grapple'}),
   segment('poi-merlin-ladder','poi-helmet-altar','爬梯後向左查看頭盔祭壇；祭壇與騎士牌之間的相鄰關係待核',['S16','S09'],{via:[[787,64],[392,64]],kind:'sequence',clip:['S09',5185]}),
  ],
  markers:[
   ['poi-forge',53,310,['deliver-glasses','card-council','card-death']],['poi-bridge',263,421,['side-glasses']],
   ['poi-merlin',560,303,['card-druid','deliver-tarot','rune-life','fish-salmon']],['poi-merlin-upper',485,161,['card-knight']],
   ['poi-helmet-altar',254,158,['dc-helmet']],['poi-rift-fire',781,432,['altar-fire']],
  ],
 },
 'region-outskirts':{
  bands:[[145,'地表'],[303,'橋下與洞口'],[429,'地下']],
  nodes:[
   ['poi-marlin',106,83],['poi-farm',486,145],['poi-tomb',768,145],['poi-blackfoot',208,364],
   ['poi-broken-bridge',407,301],['poi-armor-altar',530,411],
   ['poi-highrock-entrance',863,240],['poi-bunker',885,378],['poi-meal-remains',647,379],
  ],
  paths:[
   segment('poi-tomb','poi-farm','由陵墓一帶往左到莫斯巴格農場',['S26']),
   segment('poi-farm','poi-blackfoot','跟塔克往左過橋，從小洞下黑足洞穴；末段下滑前轉左',['S33'],{via:[[346,145],[286,211],[286,364]],kind:'climb'}),
   segment('poi-broken-bridge','poi-armor-altar','橋下先用雙手武器破障，再鑽右側小洞取護甲',['S16','S09'],{via:[[449,301],[449,411]],kind:'crawl',clip:['S09',7738]}),
   segment('poi-highrock-entrance','poi-bunker','城門右一區下方破障，下礦坑後鉤至掩體',['S34'],{via:[[812,278],[812,378]],kind:'grapple'}),
  ],
  markers:[
   ['poi-marlin',58,116,['fish-marlin']],['poi-tomb',703,177,['rune-silver']],['poi-blackfoot',109,401,['altar-electric']],
   ['poi-armor-altar',401,448,['dc-armor']],['poi-meal-remains',594,425,['side-food']],['poi-bunker',791,420,['deliver-food']],
  ],
 },
 'region-hub':{
  bands:[[152,'城內'],[281,'基地外圍']],
  nodes:[['poi-hub-departure',245,281],['poi-throne',524,152],['poi-town',835,230]],
  paths:[segment('poi-throne','poi-hub-departure','離開王座廳向左找海盜，再用路標出發',['S24'],{via:[[245,152]]})],
  markers:[['poi-town',745,268,['rune-death']]],
 },
 'region-white':{
  bands:[[154,'雪原地表'],[297,'祭壇地標']],
  nodes:[['poi-ice',186,154],['poi-warren',774,154],['poi-snow-poison',605,257],['poi-snow-sword',344,298]],
  paths:[segment('poi-snow-poison','poi-warren','在前往地穴之前核對毒素祭壇；兩處之間的轉向未核',['S17'],{via:[[774,257]],kind:'sequence'})],
  markers:[['poi-ice',92,189,['fish-puffer']],['poi-snow-poison',512,295,['altar-poison']],['poi-snow-sword',249,335,['dc-sword']]],
 },
 'region-crimson':{
  bands:[[151,'城堡主線'],[316,'碼頭商人']],
  nodes:[['poi-crimson-entry',142,151],['poi-crimson-audience',467,151],['poi-arena',803,151],['poi-docks',439,316]],
  paths:[
   segment('poi-crimson-entry','poi-crimson-audience','抵達後跟羅賓前往城堡見瑞基',['S35'],{kind:'sequence'}),
   segment('poi-crimson-audience','poi-arena','覲見後依主線前往競技場',['S35'],{kind:'sequence'}),
  ],
  markers:[['poi-docks',351,353,['card-king','card-smith']]],
 },
 'region-cauldron':{
  bands:[[121,'山頂'],[216,'堡壘內部'],[309,'山道']],
  nodes:[['poi-mount-landing',148,309],['poi-mount-interior',521,216],['poi-summit',798,121]],
  paths:[
   segment('poi-mount-landing','poi-mount-interior','從西側飛行器營地往右，循山道進堡壘。上坡與轉折依遊戲畫面',['S36'],{via:[[390,309],[390,216]],kind:'sequence',clip:['S36',64]}),
   segment('poi-mount-interior','poi-summit','穿越堡壘後往高處推進，到山頂迎戰卡札克',['S03','S36'],{via:[[689,216],[689,121]],kind:'sequence',clip:['S36',999]}),
  ],
  markers:[],
 },
 'region-hardshell':{
  bands:[[156,'岸上'],[295,'臨水碼頭']],
  nodes:[['poi-aquarium',215,156],['poi-harbour-dock',525,295],['poi-ship',832,223]],
  paths:[
   segment('poi-aquarium','poi-harbour-dock','獵殺海怪開放後，出水族館往右至臨水碼頭',['S10'],{via:[[417,156],[417,295]],clip:['S10',1580]}),
   segment('poi-harbour-dock','poi-ship','由碼頭登船進入海怪戰',['S01','S10'],{via:[[733,295],[733,223]],kind:'board',clip:['S10',1580]}),
  ],
  markers:[['poi-aquarium',111,197,['aquarium-turnin']]],
 },
};

const kindLabels={walk:'步行',climb:'上下行',grapple:'鉤索',crawl:'鑽洞',board:'登船',sequence:'流程順序'};
const markerWidth=188;
export function drawExploration({region,world,selected,zoom=100,pin,sourceLink,clipLink,markerControl}){
 const diagram=region?diagrams[region.id]:null;
 const nodes=diagram?diagram.nodes:world.map((row,index)=>[row.id,129+(index%4)*250,index<4?93:222]);
 const locations=new Map(nodes.map(([id,x,y])=>[id,[x,y]]));
 const width=1000;
 const minWidth=zoom*8;
 // SVG contents scale with the viewBox. Reserve 44 CSS pixels at the smallest rendered width.
 const markerHeight=Math.max(55,Math.ceil(44*width/minWidth));
 const markerStackHeight=ids=>ids.length*(markerHeight+1);
 const height=diagram?Math.max(345,...nodes.map(([, ,y])=>y+72),
  ...diagram.markers.map(([, ,y,ids])=>y+markerStackHeight(ids)+16)):290;
 const lanes=(diagram?.bands??[]).map(([y,label])=>'<path d="M20 '+(y+51)+'h960"/><text x="20" y="'+(y+43)+'">'+label+'</text>').join('');
 const pathHtml=(diagram?.paths??[]).map(row=>{
  const points=[locations.get(row.from),...row.via,locations.get(row.to)];
  const center=Math.floor(points.length/2);
  const [x,y]=points[center-1], [endX,endY]=points[center];
  const angle=Math.atan2(endY-y,endX-x)*180/Math.PI;
  return '<g data-travel="'+row.kind+'"><title>'+kindLabels[row.kind]+' · '+row.label+'</title>'+
   '<polyline points="'+points.map(point=>point.join(',')).join(' ')+'"/>'+
   '<path class="direction-arrow" d="M-5-5 1 0-5 5" transform="translate('+((x+endX)/2)+' '+((y+endY)/2)+') rotate('+angle+')"/></g>';
 }).join('');
 const markers=(diagram?.markers??[]).map(([poi,x,y,ids])=>{
  const [px,py]=locations.get(poi);
  const rows=ids.map(markerControl).join('');
  return '<path class="marker-tether" d="M '+px+' '+(py+34)+' L '+(x+markerWidth/2)+' '+y+'"/>'+
   '<foreignObject class="map-collectibles" x="'+x+'" y="'+y+'" width="'+markerWidth+'" height="'+markerStackHeight(ids)+'">'+
   '<div xmlns="http://www.w3.org/1999/xhtml" class="map-collectible-list">'+rows+'</div></foreignObject>';
 }).join('');
 const drawing='<div class="map-overflow" tabindex="0" aria-label="2D 地圖，可水平捲動">'+
  '<svg class="relationship side-map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" style="--map-zoom:'+zoom+'%;--map-min-width:'+minWidth+'px;--marker-height:'+markerHeight+'px" aria-label="'+
  (region?'區域 2D 路線圖':'世界區域索引')+'"><rect width="'+width+'" height="'+height+'" class="map-paper"/>'+
  '<g class="map-lanes" aria-hidden="true">'+lanes+'</g><g class="surveyed-paths">'+pathHtml+'</g>'+
  nodes.map(([id,x,y])=>pin(id,x,y,id===selected)).join('')+markers+
  '</svg></div>';
 const directions=(diagram?.paths??[]).map(row=>'<li><strong>'+kindLabels[row.kind]+'</strong> '+row.label+' <span class="route-evidence">'+
  row.sourceIds.map(sourceLink).join('、')+(row.clip?' · '+clipLink(...row.clip):'')+'</span></li>').join('');
 return drawing+(directions?'<section class="map-directions"><h2>路段走法與來源</h2><ol>'+directions+'</ol></section>':'');
}
