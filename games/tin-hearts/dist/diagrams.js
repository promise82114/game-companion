const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 節點來自對應段落的 route；不生成沒有證據的座標、機關擺放或雞位置。
export function diagram(phase,scope='inline'){
 const markup=renderDiagram(phase);if(scope==='inline')return markup;
 return markup.replace(/ id="([^"]+)"/g,(_,id)=>' id="'+id+'-'+scope+'"').replace(/aria-labelledby="([^"]+)"/g,(_,ids)=>'aria-labelledby="'+ids.split(' ').map(id=>id+'-'+scope).join(' ')+'"').replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+id+'-'+scope+')');
}
function renderDiagram(phase){
 if(/^th\.level\.l02\.phase\.1\.step\.0[123]$/.test(phase.id))return strategyDiagram(phase);
 if(mechanisms[phase.id])return mechanismDiagram(phase,mechanisms[phase.id]);
 if(phase.operations)return '';
 if(!phase.route.length)return '';
 if(phase.operations||phase.id.includes('.step.')||phase.variantId==='normal')return operationDiagram(phase);
 const id=phase.id.replaceAll('.','-'),rows=phase.route;
 if(phase.id==='th.level.l32.phase.1')return `<figure class="diagram"><svg viewBox="0 0 560 310" role="img" aria-labelledby="t-${id} d-${id}"><title id="t-${id}">五加一分隊・動作1</title><desc id="d-${id}">六兵先過旋轉閘。五兵跨橋後，暫停旋轉轉向塊，把最後一兵留在踏板平台；未到換橋時機不可讓單兵踩踏板。</desc><defs><marker id="a-${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#d3b185"/></marker></defs><g stroke="#d3b185" fill="#22201d" stroke-width="2"><circle cx="42" cy="110" r="24"/><rect x="103" y="85" width="112" height="50"/><path d="m280 80 35 30-35 30-35-30Z"/><rect x="385" y="50" width="155" height="50"/><rect x="385" y="194" width="155" height="50"/></g><g stroke="#d3b185" fill="none" stroke-width="2" marker-end="url(#a-${id})"><path d="M66 110h34M216 110h26M315 110h35V75h33"/><path d="M280 140v79h103" stroke-dasharray="7 5"/></g><g fill="#efece6" text-anchor="middle" font-size="18"><text x="42" y="117">S</text><text x="159" y="116">閘門 ×6</text><text x="280" y="170">暫停轉向塊</text><text x="461" y="80">① 五兵跨橋</text><text x="462" y="224">② 單兵留平台</text><text x="280" y="284">警示：單兵此時不可踩踏板</text></g></svg><figcaption>段落1・實線＝五兵路；虛線＝暫停後切換給末兵。拓撲已對文字；精確幾何待核（partial）。</figcaption><button data-zoom="${phase.id}">放大此圖</button></figure>`;
 return `<figure class="diagram"><svg viewBox="0 0 480 ${rows.length*76+20}" role="img" aria-labelledby="title-${id} desc-${id}"><title id="title-${id}">${esc(phase.title)}・階段關係圖</title><desc id="desc-${id}">只表示文字已記載的機關順序，不是地形或精確擺位。${esc(rows.join('，接著'))}</desc><defs><marker id="arrow-${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#d3b185"/></marker></defs>${rows.map((label,i)=>`<g><rect x="90" y="${i*76+12}" width="300" height="48" rx="${i===0?24:3}" fill="#22201d" stroke="#d3b185"/><text x="240" y="${i*76+43}" text-anchor="middle" fill="#f1ede7" font-size="19">${i+1} ${esc(label)}</text>${i<rows.length-1?`<path d="M240 ${i*76+60}v24" stroke="#d3b185" stroke-width="2" marker-end="url(#arrow-${id})"/>`:''}</g>`).join('')}</svg><figcaption>段落 ${phase.number} · 原創抽象順序圖（partial）・非比例位置圖；完整擺位仍待驗證。</figcaption><button data-zoom="${phase.id}">放大此圖</button></figure>`;
}
const mechanisms={
 'th.level.l05.phase.1.step.01':{title:'先擺門邊和鼠洞旁的兩個插點',left:['門邊的 U 形底座','拿 U 塊 → 對形放下'],right:['鼠洞旁的 T 形底座','拿 T 塊 → 讓兵轉進洞'],bottom:'兵箱暫時關著，另有兩個插點要補',arrows:'split'},
 'th.level.l23.phase.1.step.02':{title:'用士兵落點找到要調的車',left:['腳踏車旁的鼓 → 高架氣球','日晷邊緣 ↓ 第一個車載鼓'],right:['後續車載鼓逐段接住','最後彈向涼亭旁固定鼓'],bottom:'先對日晷下方第一個落點，再往涼亭調後面的車',arrows:'merge'},
 'th.level.l44.phase.normal.2.step.01':{title:'普通兵供輪，不佔自由兵艙',left:['① 一普通兵進桌上輪機','藍線供電 → 高艙亮起'],right:['② 改紅塊，餘兵去氣球','自由兵仍在高艙前平台'],bottom:'首兵已進輪才改向；自由兵等通電後另進高艙',arrows:'split'},
 'th.level.l44.phase.normal.6.step.02':{title:'中央塔：分高度走',left:['低處箱／木板平台','彩梯 ↑ 圓形泵頂'],right:['棕色橫管／木板','中央塔側平台 → 入艙'],bottom:'先取新版雞；普通六兵留末桌安全迴圈',arrows:'merge'},
 'th.level.l23.phase.2.step.01':{title:'花園前進與回程分開改風',left:['前進：長凳 → 涼亭','噴泉 → 鞦韆 → 風磨'],right:['回程：紅白花床','獨輪車 → 起點工作臺'],bottom:'回程只改必要兩段，不把噴泉整條風鏈反轉',arrows:'split'},
 'th.level.l32.phase.1.step.02':{title:'數第五次碰紅塊，再轉同一塊',left:['前五名 → 碰紅塊轉向橋','第 5 名已轉向 → 暫停'],right:['轉紅塊 → 第 6 名去磚牆','在磚牆側留住單兵'],bottom:'五兵離橋前，不可切電',arrows:'split'},
 'th.level.l42.phase.2.step.04':{title:'雙側十兵同步夾擊',left:['左端十兵先困住','① 翻塊，碰左書本'],right:['右端十兵先困住','① 同時翻塊，碰右書本'],bottom:'蜘蛛轉向分散火力 → E 10/10',arrows:'merge'},
 'th.level.l51.phase.3.step.02':{title:'末鼓只給首兵走左桌',left:['① 首兵落左桌','紅塊 → 供能管'],right:['② 暫停改末鼓','餘兵 → 右桌閘／管'],bottom:'首兵過末鼓才改向；尾兵過橋前保留供能',arrows:'split'},
 'th.level.l51.phase.3.step.07':{title:'兩房前置缺一不可',left:['一樓餐廳','① 跑步機：第一綠燈'],right:['粉紅臥室高架','② 自由兵入電管'],bottom:'兩綠燈都亮 → 管路前置完成',arrows:'merge'},
 'th.level.l24.phase.2.step.02':{title:'炮彈與士兵使用不同落點',left:['① 瓷櫃炮 → 列車鼓','鼓瞄藍花瓶：取綠塊'],right:['② 花瓶破後調鼓','士兵投影 → 瓷櫃出口'],bottom:'先取綠塊；再改成普通兵的雙鼓路',arrows:'split'}
};
function strategyDiagram(p){
 const n=Number(p.id.slice(-2)),key=p.id.replaceAll('.','-');
 const states=n===1?[['右插點','轉到能插進右點'],['左插點','轉到能插回左點']]:n===2?[['左插點','原始面向'],['左插點','上下翻兩格＋左右轉兩格']]:[['左插點','士兵收在起始箱'],['右插點','上下翻兩格＋轉到右點能放']];
 const box=(x,label,side,face)=>`<rect x="${x}" y="52" width="244" height="210" rx="5" fill="#22201d" stroke="#d3b185"/><text x="${x+122}" y="81" text-anchor="middle" fill="#efece6" font-size="17">${label}</text><rect x="${x+75}" y="98" width="96" height="30" fill="#3c352b"/><text x="${x+123}" y="119" text-anchor="middle" fill="#efece6" font-size="14">上方箱子</text>${['左插點','右插點'].map((s,i)=>`<circle cx="${x+60+i*125}" cy="169" r="24" fill="${s===side?'#c5a74c':'#22201d'}" stroke="#d3b185"/><text x="${x+60+i*125}" y="213" text-anchor="middle" fill="#efece6" font-size="15">${s}</text>`).join('')}<text x="${x+122}" y="245" text-anchor="middle" fill="#f3d4b0" font-size="15">${face}</text>`;
 return `<figure class="diagram"><svg viewBox="0 0 550 348" role="img" aria-labelledby="st-${key} sd-${key}"><title id="st-${key}">三解之${n}・黃色塊前後位置</title><desc id="sd-${key}">黃色實心圈為放有木塊的插點，空心圈為空插點。${esc(p.action)}。只表示操作前後狀態，沒有推測碰撞角度。</desc><text x="275" y="30" text-anchor="middle" fill="#efece6" font-size="19">同一黃色塊・兩個固定插點</text>${box(12,'① 起手',...states[0])}${box(292,'② 擺好後',...states[1])}<text x="275" y="293" text-anchor="middle" fill="#f3d4b0" font-size="15">${n===1?'士兵越過左點後：右 → 左':n===2?'士兵轉向寶箱後：趁折返前改左點':'士兵還在箱內：先擺右點再放兵'}</text><text x="275" y="325" text-anchor="middle" fill="#efece6" font-size="14">每種解法各自進洞成功，再重播下一解</text></svg><figcaption>原創操作狀態圖・黃色為木塊所在插點；上下翻與左右轉依正文，不按比例。</figcaption><button data-zoom="${p.id}">放大此圖</button></figure>`;
}
function mechanismDiagram(p,m){
 const id=p.id.replaceAll('.','-'),box=(x,y,label)=>`<rect x="${x}" y="${y}" width="232" height="54" rx="4" fill="#22201d" stroke="#d3b185"/><text x="${x+116}" y="${y+33}" fill="#efece6" text-anchor="middle" font-size="17">${esc(label)}</text>`;
 const description=[m.title,...m.left,...m.right,m.bottom].join('；');
 const arrows=m.arrows==='merge'?'<path d="M138 250v18h270v-18M273 268v18"/>':'<path d="M273 62v26H138v24M273 88h135v24" stroke-dasharray="6 4"/>';
 return `<figure class="diagram"><svg viewBox="0 0 550 364" role="img" aria-labelledby="mt-${id} md-${id}"><title id="mt-${id}">${esc(m.title)}</title><desc id="md-${id}">${esc(description)}。左右為兩條不同路徑，不表示相同高度或地理比例。虛線為暫停後切換。</desc><defs><marker id="ma-${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#d3b185"/></marker></defs><text x="275" y="38" text-anchor="middle" font-size="20" fill="#efece6">${esc(m.title)}</text>${box(22,112,m.left[0])}${box(292,112,m.right[0])}${box(22,196,m.left[1])}${box(292,196,m.right[1])}<g stroke="#d3b185" stroke-width="2" fill="none" marker-end="url(#ma-${id})"><path d="M138 166v27M408 166v27"/>${arrows}</g><rect x="22" y="289" width="502" height="54" fill="#2a2219" stroke="#f3bd80"/><text x="273" y="321" text-anchor="middle" fill="#f3d4b0" font-size="15">${esc(m.bottom)}</text></svg><figcaption>原創機關分段圖・左右為分隊／前置條件；先後依①②③與相鄰操作。非比例地圖。</figcaption><button data-zoom="${p.id}">放大此圖</button></figure>`;
}
function operationDiagram(p){
 const key=p.id.replaceAll('.','-'),rows=p.route,height=rows.length*82+34;
 const nodes=rows.map((label,i)=>{
  const y=20+i*82,isStart=label.startsWith('S '),isExit=label.startsWith('E '),isChicken=label.startsWith('C '),isSwitch=/暫停|①|②|③|切|供電|電擊|反穿|反轉/.test(label),danger=label.includes('⚠'),color=danger?'#f3bd80':isChicken?'#c4b9e5':'#d3b185';
  const shape=isStart?`<ellipse cx="270" cy="${y+25}" rx="192" ry="25"/>`:isSwitch?`<path d="M70 ${y+25}l25-25h350l25 25-25 25H95Z"/>`:`<rect x="70" y="${y}" width="400" height="50" rx="${isExit?0:4}"/>`;
  return `<g stroke="${color}" fill="#22201d" stroke-width="${isExit?3:1.7}" ${danger?'stroke-dasharray="6 4"':''}>${shape}</g><text x="270" y="${y+31}" text-anchor="middle" fill="#efece6" font-size="16">${esc(label)}</text>${i<rows.length-1?`<path d="M270 ${y+50}v30" stroke="${color}" stroke-width="2" fill="none" ${isSwitch?'stroke-dasharray="5 4"':''} marker-end="url(#op-${key})"/>`:''}${/↑|↓/.test(label)?`<path d="M52 ${y+3}v44m-6-44v44" stroke="${color}" fill="none"/>`:''}`;
 }).join('');
 return `<figure class="diagram"><svg viewBox="0 0 540 ${height}" role="img" aria-labelledby="ot-${key} od-${key}"><title id="ot-${key}">${esc(p.title)}・分段機關圖</title><desc id="od-${key}">${esc(rows.join('；'))}。S為起點、E為出口、C為雞，虛線為機關操作，雙線為高度變化。依文字逐步操作，不按比例。</desc><defs><marker id="op-${key}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#d3b185"/></marker></defs>${nodes}</svg><figcaption>${esc(p.title)}・原創拓撲。實線＝行進；虛線＝操作／切換；雙線＝高低；C＝雞；⚠＝危險。位置依相鄰文字辨認。</figcaption><button data-zoom="${p.id}">放大此圖</button></figure>`;
}
