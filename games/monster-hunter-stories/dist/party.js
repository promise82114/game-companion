import data,{monsterRegion,monstersById} from './catalog.js';
import {abilities,attacks,elements,presets} from './guide.js';
import {bingos,previewTransfer,reached} from './model.js';
import {stages} from './story.js';
import {h,head,internal,options,refs,select,title} from './views.js';

const emptyCell = () => ({name:'',element:'',type:'',locked:false});
export const geneKey = (profile,i) => profile+'-cell-'+i;
const elementOpts = [['','待填'],...Object.entries(elements)];
const typeOpts = [['','無／待填'],...Object.entries(attacks)];
const profiles = Array.from({length:6},(_,i)=>['individual-'+(i+1),'個體 '+(i+1)]);
const reading = '<p>先選受體，再選供體。初代一次傳一個基因，普通傳承只能放同一個位置，並會消耗供體。已填格會覆蓋，鎖格須先用對應種族的解鎖道具。</p>'+
  '<p>傳承珠可選任何已解鎖位置，每隻最多使用兩顆。三個有基因的格連成橫、直或斜線可增加生命；元素與類型一致還有額外效果。雷、火等羈絆技變更需要該元素攻擊超過物種門檻，並高於其他屬性。</p>'+
  '<p>白金只需一次傳承、用傳承做出一次 Bingo、並取得一個傳承道具。先用多餘個體練習，傳承師要看的隨行獸先留著。</p>';
const needed = ['Jump','Rock Breaker','Mega Breaker','Swim','Ground Dive','Ivy Climb','Fly','Lava Dive','Stealth','Roar','Monster Call'];
const early = {m080:5};
function canSelect(monster,stage,state) {
  if (monster.id==='m109') return data.poogies.every(x=>state.collection[x.id])||state.hatched[monster.id];
  return Boolean(state.hatched[monster.id]||(early[monster.id]||monster.stage)>0&&(early[monster.id]||monster.stage)<=stage);
}
function memberOptions(stage,state,current) {
  const roster=data.monsties.filter(m=>canSelect(m,stage,state)||m.id===current);
  const choices=[['','空位'],...roster.map(m=>[m.id,m.zh+' · '+(m.monstie.ride.map(a=>abilities[a]||a).join('／')||monsterRegion(m))])];
  if (current&&!roster.some(m=>m.id===current)) choices.push([current,'備份保留的物種 '+current]);
  return choices;
}
const valueBox = (label,attrs,value,max) => '<label class="field">'+h(label)+'<input type="text" maxlength="'+max+'" '+attrs+' value="'+h(value)+'"></label>';

function geneEditor(state,view) {
  const profile=view.profile||profiles[0][0];
  const cells=Array.from({length:9},(_,i)=>state.genes[geneKey(profile,i)]||emptyCell());
  const opts=Array.from({length:9},(_,i)=>[i,'第 '+(i+1)+' 格']);
  const lines = bingos(cells);
  return '<section class="reading"><h2>個體基因與傳承預覽</h2>'+reading+refs('officialGenes')+
    '<div class="filters">'+select('本機個體紀錄','profile',profiles,profile)+'</div>'+
    '<div class="genes">'+cells.map((cell,i)=>{
      const key=geneKey(profile,i), attrs=' data-gene="'+key+'"';
      return '<div class="gene-cell"><label class="check"><input type="checkbox"'+attrs+' data-part="locked"'+(cell.locked?' checked':'')+
        ' aria-label="鎖住第 '+(i+1)+' 格">鎖格 '+(i+1)+'</label>'+
        valueBox('基因名稱',attrs+' data-part="name"',cell.name,60)+
        '<label class="field">屬性<select'+attrs+' data-part="element">'+options(elementOpts,cell.element)+'</select></label>'+
        '<label class="field">攻擊類型<select'+attrs+' data-part="type">'+options(typeOpts,cell.type)+'</select></label></div>';
    }).join('')+'</div>'+
    '<p class="meta" id="bingo-total">目前 '+lines.length+' 道連線'+(lines.length?' · '+describeBingo(lines):'')+'</p>'+
    '<div class="actions"><button type="button" id="download-genes">匯出目前個體</button><button type="button" id="clear-genes">清空目前個體</button></div>'+
    '<form id="gene-preview" class="reading"><h3>模擬一個基因或傳承珠</h3><p class="meta">預覽只顯示可放位置、被覆蓋的基因及形成的連線。</p>'+
    '<div class="grid"><label class="field">方式<select name="mode"><option value="gene">同格基因傳承</option><option value="gem">傳承珠</option></select></label>'+
    valueBox('供體 ID（選填）','name="donor"','',60)+valueBox('基因／珠名稱','name="name" required','',60)+
    '<label class="field">基因屬性<select name="element">'+options(elementOpts,'')+'</select></label>'+
    '<label class="field">基因類型<select name="type">'+options(typeOpts,'')+'</select></label>'+
    '<label class="field">供體格<select name="slot">'+options(opts,0)+'</select></label>'+
    '<label class="field">受體格<select name="target">'+options(opts,0)+'</select></label>'+
    '<label class="field">已使用傳承珠數<input type="number" name="gemsUsed" min="0" max="2" value="0" required></label></div>'+
    '<div class="actions"><button type="submit">查看預覽</button></div><p role="status" id="gene-result"></p></form></section>';
}

const describeBingo = lines => lines.map(({line,element,type})=>
  line.map(i=>i+1).join('–')+' 格 '+[elements[element],attacks[type]].filter(Boolean).join('／')).join('，');

export function showTransfer(form,state,view) {
  const input = Object.fromEntries(new FormData(form));
  const profile=view.profile||profiles[0][0];
  const cells=Array.from({length:9},(_,i)=>state.genes[geneKey(profile,i)]||emptyCell());
  const output = form.querySelector('#gene-result');
  try {
    if (input.mode==='gem'&&+input.gemsUsed>=2) throw Error('這隻已使用兩顆傳承珠。');
    const preview=previewTransfer(cells,{...input,slot:+input.slot},+input.target,input.mode);
    output.textContent=(input.mode==='gene'?'會消耗供體'+(input.donor?' '+input.donor:''):'會消耗 1 顆傳承珠')+'。'+
      (preview.replaced?'會覆蓋 '+preview.replaced+'。':'放入空格。')+'預覽 '+preview.bingos.length+' 道連線。'+describeBingo(preview.bingos);
  } catch (error) { output.textContent=error.message; }
}

export function party(state,view) {
  const stage=+(view.stage||reached(state));
  const arena=view.tab==='arena';
  const explore=view.tab==='explore';
  const mode=arena?'arena':explore?'explore':'story';
  const lock = !arena&&stage>=5&&stage<10;
  const size=arena?3:6;
  const slots=Array.from({length:size},(_,i)=>lock&&i===5?'m080':state.party[mode+'-'+i]||'');
  const loaded=slots.map(id=>monstersById.get(id)).filter(Boolean);
  const covered=new Set(loaded.flatMap(m=>m.monstie.ride));
  const typeNames = [...new Set(loaded.map(m=>attacks[m.attack]).filter(Boolean))];
  const elemental = [...new Set(loaded.map(m=>elements[m.element]).filter(Boolean))];
  const [name, ids, reason] = presets[stage-1];
  const recommended=ids.map(id=>monstersById.get(id)).filter(m=>m&&canSelect(m,stage,state));
  const choiceButtons=[['story','故事・戰鬥優先'],['explore','故事・探索優先'],['arena','競技場三格']];
  return head('隊伍與培養','按實際可取得的成員編隊，隨時比較元素、普通攻擊傾向、騎乘和支援。')+
    '<div class="tabbar">'+choiceButtons.map(([id,label])=>'<button type="button" data-tab="'+id+'" aria-pressed="'+(id===mode)+'">'+label+'</button>').join('')+'</div>'+
    '<div class="filters">'+select('隊伍參考階段','stage',stages.map(s=>[s.stage,s.zh]),stage)+'</div>'+
    (lock?'<p class="meta">這段故事的第六格由火龍佔用。</p>':'')+
    '<div class="grid">'+slots.map((id,i)=>{
      const m=monstersById.get(id), locked=lock&&i===5;
      return '<div><label class="field">'+(i+1)+' 號位'+(locked?'・劇情火龍':'')+
        '<select data-value="party" data-id="'+mode+'-'+i+'"'+(locked?' disabled':'')+'>'+options(memberOptions(stage,state,id),id)+'</select></label>'+
        (m?'<p class="meta">'+[attacks[m.attack],elements[m.element],m.monstie.ride.map(a=>abilities[a]||a).join('／')].filter(Boolean).map(h).join(' · ')+'</p>':'')+'</div>';
    }).join('')+'</div>'+
    '<section class="reading"><h2>目前覆蓋</h2><p>出招 '+h(typeNames.join('、')||'尚未選擇')+' · 屬性 '+h(elemental.join('、')||'尚無記錄')+'</p>'+
    (arena?'<p>帶一隻有續戰技能或抗性的隨行獸，另外兩格安排能輪流剋制的輸出。</p>':
      '<p>騎乘 '+h([...covered].map(a=>abilities[a]||a).join('、')||'尚未選擇')+'</p><p>可考慮補 '+h(needed.filter(a=>!covered.has(a)).map(a=>abilities[a]||a).join('、')||'已覆蓋常用能力')+'</p>')+
    (loaded.length?'<div class="table-scroll"><table><thead><tr><th scope="col">隨行獸</th><th scope="col">成長與抗性</th><th scope="col">羈絆技</th></tr></thead><tbody>'+
      loaded.map(m=>'<tr><td>'+internal('monsties',m.id,m.zh)+'</td><td>'+h(({Quick:'早熟',Regular:'一般',Normal:'一般',Slow:'慢熟',Late:'晚熟'})[m.monstie.growth]||'成長待核')+' · '+
        h(m.resist?m.resist.split(' ').map(x=>elements[x]||x).join('、'):'抗性待核')+'</td><td>'+h(m.monstie.kin||'招式待核')+'</td></tr>').join('')+
      '</tbody></table></div>':'')+
    '</section><section class="reading"><h2>'+h(name)+'</h2><p>'+h(reason)+'</p><ul>'+recommended.map(m=>
      '<li>'+internal('monsties',m.id,m.zh)+' <span class="meta">'+title([attacks[m.attack],elements[m.element],...m.monstie.ride.map(a=>abilities[a]||a)].filter(Boolean).join(' · '),m.en)+'</span></li>').join('')+
    '</ul><div class="actions"><button type="button" data-preset="'+mode+'">填入候選至空位</button></div></section>'+geneEditor(state,view);
}

export function fillParty(current,mode,stage) {
  const count=mode==='arena'?3:stage>=5&&stage<10?5:6;
  const candidates=presets[stage-1][1].filter(id=>canSelect(monstersById.get(id),stage,current));
  const selected=new Set(Array.from({length:count},(_,i)=>current.party[mode+'-'+i]));
  for (let i=0;i<count;i++) {
    const key=mode+'-'+i;
    if (current.party[key]) continue;
    const next=candidates.find(id=>!selected.has(id));
    if (!next) break;
    current.party[key]=next;
    selected.add(next);
  }
  return current;
}
