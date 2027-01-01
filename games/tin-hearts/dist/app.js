import {levels,acts,checks,trophies,sources,gaps,levelId,trophyId,videoUrl,warning44,research} from './data.js';
import {config,gameId,clone,isDone,count,chickenEvidence,nextLevel,hintState,conditionReady,edit,undoEdit,envelope,importData,differences,applyDifferences} from './model.js';
import {diagram} from './diagrams.js';
const allSteps=()=>levels.flatMap(l=>l.phases.flatMap(p=>[p,...(p.operations||[])]));
const source=import.meta.url.includes('/dist/');
const {createStore}=await import(new URL(source?'../../../shared/roadmap-store.js':'../../shared/roadmap-store.js',import.meta.url));
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={roadmap:'逐關路線',checklist:'查漏清單',trophies:'獎盃列表',sources:'操作與來源'};
const kinds={chicken:'雞',death:'死亡方式',strategy:'序章三解',event:'L44 補救',soldiers:'全員'};
const readRoute=()=>{const [path,query='']=location.hash.slice(1).split('?'),[,v,id]=path.split('/');return {view:names[v]?v:'roadmap',id:levelId(Number(id?.replace(/^l/,''))||1),target:new URLSearchParams(query).get('target')||''};};
let progress,ready=false,busy=false,refreshPending=false,lastUndo,retry,review,search='',status='pending',category='all',detailsState=new Set();
const peeks=new Set(),closedDetails=new Set();let variant='normal';
const visiblePhases=l=>l.phases.filter(p=>!p.variantId||p.variantId===variant);
const exitTarget=l=>l.variants?.find(v=>v.id===variant)?.exitTarget??l.exitTarget;
const exitLabel=l=>l.soldierApplicability==='na'?'N/A・無士兵出口':l.n===37?'六名安全・劇情停時':l.exitRule?l.exitRule:l.variants?'多層1／新版6':l.exitTarget!=null?String(l.exitTarget):'依畫面分母核對';
const videoAuthor=p=>p.sourceIds?.includes('new44')?'X7X Vendetta':'The Welsh Hunter';
const store=createStore(config,{clone},()=>{if(!ready)return;if(busy){refreshPending=true;return;}refresh().catch(e=>message('更新失敗：'+e.message));});
const message=s=>{$('feedback').textContent=s;};
const current=()=>levels.find(l=>l.id===readRoute().id)||levels[0];
const url=(view='roadmap',l=current(),target='')=>'#/'+view+(view==='roadmap'?'/l'+String(l.n).padStart(2,'0'):'')+(target?'?target='+encodeURIComponent(target):'');
const link=(view,label,l=current(),target='')=>`<a data-route href="${url(view,l,target)}">${esc(label)}</a>`;
const external=(href,label)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const fullAnswers=()=>progress.settings.answers?.value!=='hide';
const check=(g,id,label,en='')=>`<label class="check"><input id="${esc(g+'-'+id)}" type="checkbox" data-group="${g}" data-id="${esc(id)}" ${isDone(progress,g,id)?'checked':''} ${busy?'disabled':''}><span><strong>${esc(label)}</strong>${en?'<span class="en" lang="en">'+esc(en)+'</span>':''}</span></label>`;
const options=(rows,v)=>rows.map(([id,label])=>`<option value="${esc(id)}" ${v===id?'selected':''}>${esc(label)}</option>`).join('');
const sourceRefs=ids=>`<p class="source-refs">文字參考・未實機 ${ids.map(id=>{const s=sources.find(s=>s.id===id);return s?external(s.url,s.title):'';}).join(' · ')}</p>`;
const levelLink=(l,target='')=>link('roadmap','L'+l.n+' '+l.displayName,l,target);
function levelNavigation(level) {
 const neighbors = [
  ['prev', '←', '上一關', levels[level.n - 2]],
  ['next', '→', '下一關', levels[level.n]]
 ];
 return `<nav class="level-navigation" aria-label="相鄰關卡">${neighbors.map(([rel, arrow, label, destination]) => destination ? `
  <a data-route rel="${rel}" href="${url('roadmap', destination)}">
   <strong><span aria-hidden="true">${arrow}</span> ${label}</strong>
   <span>L${destination.n} ${esc(destination.displayName)}</span>
  </a>` : '').join('')}</nav>`;
}
const routeSteps = level => visiblePhases(level).flatMap(phase => phase.operations ?? [phase]);
const pendingStep = step => !isDone(progress, 'steps', step.id);

function nextInstruction(level) {
 if (!fullAnswers()) return '';
 const step = routeSteps(level).find(pendingStep);
 if (!step) return '';
 return `<section class="next-instruction" aria-labelledby="next-instruction-title">
  <h2 id="next-instruction-title">接下來做什麼</h2>
  <h3>${esc(step.title)}</h3>
  ${step.look ? `<p><strong>先看哪裡：</strong>${esc(step.look)}</p>` : ''}
  <p>${esc(step.before ?? step.instructions[0])}</p>
  ${link('roadmap', '看這一步的完整操作', level, step.id)}
 </section>`;
}

function continueFrom(step) {
 if (!fullAnswers() || pendingStep(step)) return '';
 const steps = routeSteps(current());
 const index = steps.findIndex(item => item.id === step.id);
 if (index === -1) return '';
 const next = steps.slice(index + 1).find(pendingStep) ?? steps.find(pendingStep);
 const href = url('roadmap', current(), next?.id ?? 'exit-check');
 const label = next ? (steps.indexOf(next) > index ? '下一步' : '回到未完成步驟') : '離開前核對';
 return `<a class="step-continue" data-route href="${href}">${label}${next ? `：${esc(next.title)}` : ''}</a>`;
}

function instructionBody(step) {
 return `<div class="instruction-body">
  ${step.look ? `<p><strong>先看哪裡：</strong>${esc(step.look)}</p>` : ''}
  ${step.before ? `<p class="warning"><strong>動手前：</strong>${esc(step.before)}</p>` : ''}
  <div class="instruction-text"><strong>照順序做</strong><ol>${step.instructions.map(action => `<li>${esc(action)}</li>`).join('')}</ol></div>
  <p class="success"><strong>看到這個結果再往下</strong>${esc(step.expected)}</p>
  ${diagram(step)}
  ${step.sceneUrl ? `<p>${external(step.sceneUrl, '對照原攻略的遊戲畫面')}</p>` : ''}
  <details class="step-help" id="help-${step.id}"><summary>卡住時怎麼辦</summary>
   ${step.screenTerms.map(([word, explanation])=>`<p><strong>${esc(word)}：</strong>${esc(explanation)}</p>`).join('')}
   <p><strong>時間控制：</strong>${esc(step.timeControl)}</p>
   <p><strong>出錯時：</strong>${esc(step.fallback)}</p>
   ${step.videoUrl ? `<p>${external(step.videoUrl, '看這一步的遊戲畫面 · ' + step.videoTime + ' · ' + videoAuthor(step))}</p>` : ''}
  </details>
 </div>`;
}
function stats(){const applicable=levels.filter(l=>l.soldierApplicability==='applicable'),unknown=levels.filter(l=>l.soldierApplicability==='unknown').length;
 return `<section class="stats" aria-label="進度摘要">${[['roadmap','通關・來源單元',count(progress,'levels',levels),52,'候選編號，非獨立謎題數'],['checklist','全員・適用檢查',count(progress,'soldiers',applicable),applicable.length,unknown?`另${unknown}個單元適用性未核`:'逐關核對目標與書房；不是兵數總和'],['trophies','實際跳盃',count(progress,'trophies',trophies),30,'獨立手動確認'],['checklist','不同雞',Math.min(18,chickenEvidence(progress)),18,'需求18；新版替代位置另記，不代勾舊雞']].map(([v,title,n,total,note],i)=>`<a data-route class="stat" href="${url(v,current(),i===1?'soldiers':i===3?'chicken':'')}"><span>${title}</span><strong>${n}<small> / ${total} · ${Math.floor(n/total*100)}%</small></strong><progress value="${n}" max="${total}" aria-label="${title}"></progress><small>${note}</small></a>`).join('')}</section>`;
}
function empty(){return '<div class="empty" tabindex="-1"><p>目前條件沒有項目。</p><button data-reset>清除搜尋與篩選</button><button data-all>顯示全部</button></div>';}
function toolbar(extra=''){return `<div class="toolbar"><label>搜尋目前清單<input id="search" type="search" value="${esc(search)}" placeholder="L10、Tunneller、穿隧道"></label><label>顯示<select id="status">${options([['pending','未完成'],['all','全部'],['done','已完成']],status)}</select></label>${extra}<button data-reset>清除搜尋與篩選</button></div>`;}
const norm=v=>String(v).toLowerCase().replace(/\bl0*(\d+)\b/g,'l$1');
const matchesText=row=>!search||norm(JSON.stringify(row)).includes(norm(search));
const matches=(r,g)=>matchesText({...r,levelLabel:'L'+(levels.find(l=>l.id===r.levelId)?.n||'')})&&(status==='all'||isDone(progress,g,r.id)===(status==='done'));
function inline(c){const done=isDone(progress,'checks',c.id);return `<div class="embedded ${done?'recorded':''}" id="entry-${c.id}">${check('checks',c.id,c.title)}<div ${done&&!peeks.has(c.id)?'hidden':''}><p><strong>定位：</strong>${esc(c.locator)}</p><p>${esc(c.action)}</p><p class="success">${esc(c.verify)}</p><p class="recovery">${esc(c.recovery)}</p>${c.coverage==='partial'?'<p class="warning">此項操作仍有研究缺口，不能當已核實完整路線。</p>':''}</div>${done?`<button data-peek="${c.id}">回看定位／收合</button>`:''}</div>`;}
function operationRow(step) {
 const done = !pendingStep(step);
 const target = readRoute().target;
 const id = 'answer-' + step.id;
 const targeted = target === step.id || step.checkIds.includes(target);
 const show = !done || peeks.has(step.id) || targeted;
 const open = (fullAnswers() && !closedDetails.has(id)) || detailsState.has(id) || targeted;
 const answer = show ? `<details class="answer" id="${id}" ${open ? 'open' : ''}>
  <summary>操作與圖解</summary>${instructionBody(step)}</details>` : '';
 return `<section class="operation" id="entry-${step.id}" aria-labelledby="heading-${step.id}">
  <h4 id="heading-${step.id}" tabindex="-1">${step.number}. ${esc(step.title)}</h4>
  ${answer}
  ${step.checkIds.map(id => inline(checks.find(item => item.id === id))).join('')}
  ${trophies.filter(t => t.operationId === step.id).map(t => check('trophies', t.id, '實際跳盃・' + t.titleZh, t.titleOriginal)).join('')}
  <div class="operation-controls">
   ${check('steps', step.id, '此步完成')}
   ${done ? continueFrom(step) + `<button data-peek="${step.id}">回看／收合操作</button>` : ''}
  </div>
 </section>`;
}
function phaseRow(p){const done=isDone(progress,'steps',p.id),target=readRoute().target,pendingChildren=p.operations?.some(x=>!isDone(progress,'steps',x.id)),show=!done||pendingChildren||peeks.has(p.id)||p.checkIds.includes(target)||p.operations?.some(x=>x.id===target),open=(fullAnswers()&&!closedDetails.has('answer-'+p.id))||detailsState.has('answer-'+p.id)||target===p.id||p.checkIds.includes(target);
 const head='<div class="step-head"><h3 tabindex="-1">'+p.number+'. '+esc(p.title)+'</h3>'+check('steps',p.id,'此段操作完成')+(done?(p.operations?.length?'':continueFrom(p))+'<button data-peek="'+p.id+'">回看／收合</button>':'')+'</div>';
 const body=p.operations?p.operations.map(operationRow).join(''):'<details class="answer" id="answer-'+p.id+'" '+(open?'open':'')+'><summary>'+(fullAnswers()?'完整操作與驗收':'顯示這一段解答')+'</summary>'+instructionBody(p)+'</details>';
 return '<article class="step '+(done?'done':'')+'" id="entry-'+p.id+'">'+head+(show?'<div>'+body+'</div>':p.operations?.length?continueFrom(p.operations.at(-1)):'')+p.checkIds.filter(id=>id!=='th.event.l44-restart'&&(!checks.find(c=>c.id===id).operationId||!show)).map(id=>inline(checks.find(c=>c.id===id))).join('')+(!show&&p.operations?trophies.filter(t=>p.operations.some(op=>t.operationId===op.id)).map(t=>check('trophies',t.id,'實際跳盃・'+t.titleZh,t.titleOriginal)).join(''):'')+'</article>';
}

function hintPanel(act){if(!act.limit)return '<p class="warning">首次到書房就補序章三解；晚期重玩前保護PS5存檔，網站JSON不是主機存檔。</p>';
 const value=progress.settings['hints.'+act.id]?.value,state=hintState(progress,act.id);
 return `<section class="hint-panel"><label>本幕「遊戲內」提示用量（留白＝未知）<input id="hint-count" type="number" min="0" max="1000000" value="${value??''}" data-act="${act.id}"></label><p class="${state==='over'?'warning':'meta'}">${state==='unknown'?'未確認；不當作0次':state==='safe'?`已記${value}次，在門檻內`:`已記${value}次，超過門檻`}。必須少於${act.limit}次，最多${act.limit-1}次；推薦0。本站解答不計遊戲提示，不承諾重玩會清零。</p></section>`;
}
function variantChooser(){const l=levels[43],v=l.variants.find(v=>v.id===variant);return '<section class="callout"><h2>先確認你看到哪種配置</h2><label>依場景選擇路線<select id="variant">'+options(l.variants.map(v=>[v.id,v.title]),variant)+'</select></label><div id="variant-text"><p>'+esc(v.description)+'</p><p>本配置出口要求：'+v.exitTarget+'。這是來源路線對照，PS5台灣build尚未實機驗收。</p></div></section>';}
function variantPanel(){return '<section class="callout"><h2>L44 補救與收集</h2><p>'+external('https://www.youtube.com/watch?v=vajuR7jsQT8&t=222s','PS5示範 3:42 Restart')+'</p>'+inline(checks.find(c=>c.id==='th.event.l44-restart'))+'<p>多層舊版三雞各用原ID，不隨配置加倍：'+checks.filter(c=>c.levelId===levelId(44)&&c.kind==='chicken').filter(c=>isDone(progress,'checks',c.id)).length+'/3。</p><p>新版單雞若已拿，仍請逐一查看舊版三處；來源回報已滿18時底層第三雞可能不顯示。第二自由兵回頭、過橋找綠開架頂雞的PS短片另列為位置差異。</p>'+external('https://www.youtube.com/watch?v=c275lbQMM1E&t=6s','綠開架雞支路 0:06–0:23')+'</section>';}

function roadmap(){const l=current(),a=acts.find(a=>a.id===l.actId),reading=levels.find(x=>x.id===progress.settings.readCursor?.value),next=nextLevel(progress),related=trophies.filter(t=>t.levelId===l.id);
 return `<div class="page-heading"><div><p class="eyebrow">${esc(a.title)} · PS5 平面模式</p><h1>L${l.n} ${esc(l.displayName)}</h1><p class="meta">本站導航標題・${esc(l.sourceLabels.join(' / '))}</p></div><button class="primary" id="continue">返回實際進度${next?' L'+next.n:''}</button></div><p class="research-banner">逐關文字 ${research.sourceReviewedLevels}/52導航單元・來源路線及原創SVG查核。PS5實玩驗收 ${research.ps5PlayedLevels} 關；區域版本與跳盃限制見「操作與來源」。</p>${l.n===44?variantChooser():''}${nextInstruction(l)}${stats()}${reading&&reading.id!==l.id?'<p class="meta">上次閱讀：'+levelLink(reading)+'；閱讀不代表完成。</p>':''}<div class="toolbar"><label>本幕關卡<select id="level-select">${options(levels.filter(x=>x.actId===l.actId).map(x=>[x.id,'L'+x.n+' '+x.displayName]),l.id)}</select></label><label>閱讀模式<select id="answer-mode">${options([['show','攻略模式・未完成段落展開'],['hide','自己解・保留白金警示']],fullAnswers()?'show':'hide')}</select></label></div>${l.n===44?'<p class="warning">'+warning44+'</p>':''}${l.n===51?'<p class="warning">最後一雞與走樓梯先做，再完成娃娃屋。Enlightened 版本故障尚無台灣PS5全面修復證據。</p>':''}${hintPanel(a)}<section class="callout"><h2>進關先辨認</h2><p>${esc(l.landmarks)}</p><p>本關必做：${l.soldierApplicability==='na'?'敘事段，無獨立士兵出口證據':l.soldierApplicability==='unknown'?'出口適用性待核；不要先勾全員':'全員到出口；本配置目標 '+(exitTarget(l)??l.exitRule??'依畫面分母核對')}${checks.filter(c=>c.levelId===l.id&&(c.kind!=='event'||c.chickenAlternative)&&(l.n!==44||visiblePhases(l).some(p=>p.checkIds.includes(c.id)||p.operations?.some(op=>op.checkIds.includes(c.id))))).map(c=>' · '+esc(c.title)).join('')}${related.length?' · '+related.map(t=>esc(t.titleZh)).join('／'):''}</p><details><summary>我卡住了・第一級站內提示</summary><p>先確認本段的目標機關：${esc(l.phases[0]?.title||'此候選段落的實際分組仍待核')}。${esc(l.phases.length>1?'逐段查看下面解答，普通兵安全等待後再控制自由兵。':'先看投影路線與地標，再放行第一兵。')}</p><button id="show-answers">第三級・展開全部站內解答</button></details></section>${l.n===44?variantPanel():''}${visiblePhases(l).length>1?'<div class="stage-links" aria-label="本關階段捷徑">'+visiblePhases(l).map(p=>link('roadmap',p.number+'. '+p.title,l,p.id)).join('')+'</div>':''}${l.gaps.length?'<div class="warning"><strong>來源差異與限制：</strong>'+l.gaps.map(esc).join('；')+'</div>':''}${visiblePhases(l).length?visiblePhases(l).map(phaseRow).join(''):'<p class="warning">此段尚無足夠證據建立完整解答；不以共通提示或影片連結充作答案。</p>'}<section class="exit-check" id="entry-exit-check"><h2 id="heading-exit-check" tabindex="-1">離開前核對</h2><p><strong>出口要求：${esc(l.n===44?String(exitTarget(l)):exitLabel(l))}</strong></p>${l.exitEvidenceNote?'<p class="meta">'+esc(l.exitEvidenceNote)+(l.exitEvidenceUrl?' · '+external(l.exitEvidenceUrl,'出口畫面時間戳'):'')+'</p>':''}<p>${esc(l.exitNote||'核對出口要求與實際抵達數、雞與特殊事件、供能輪內是否仍留兵，以及本幕遊戲內提示。重玩不會自動刪除本站勾選。')}</p>${check('levels',l.id,'此來源單元已通關／看完')}${l.soldierApplicability!=='na'?check('soldiers',l.id,l.n===37?'六名安全到劇情停時段・本關書房無兵屬設計':l.soldierApplicability==='unknown'?'我已在遊戲確認此段適用且全員抵達（適用性未核）':'此關全員抵達・另確認書房登錄'):'<p class="meta">全員 N/A：敘事單元，排除出口進度分母。</p>'}${related.filter(t=>!t.operationId).map(t=>check('trophies',t.id,'實際跳盃・'+t.titleZh,t.titleOriginal)).join('')}</section>${levelNavigation(l)}<h2>本關參考</h2><p>${external(l.n===44&&variant==='normal'?'https://www.youtube.com/watch?v=92jHqafLcSY&t=212s':videoUrl(l),l.n===44&&variant==='normal'?'X7X Vendetta 新版3:32':'The Welsh Hunter '+l.videoTime)} · ${esc(l.videoPrecision)}</p>${sourceRefs(l.sourceIds)}`;
}
function checklist(){const soldierRows=levels.filter(l=>l.soldierApplicability!=='na').map(l=>({id:l.id,kind:'soldiers',title:'L'+l.n+' '+l.displayName,levelId:l.id,locator:l.soldierApplicability==='unknown'?'適用性未核，請先核對畫面是否有士兵出口':'出口要求：'+exitLabel(l)+'。核對實際到達數及書房登錄。'})),rows=[...checks,...soldierRows].filter(c=>(category==='all'||c.kind===category||(category==='chicken'&&c.chickenAlternative))&&matches(c,c.kind==='soldiers'?'soldiers':'checks'));
 return `<h1>白金查漏</h1><p>雞盃要求18；來源記載19個位置（含新版L44），不自動代勾舊雞。死亡5・策略3・L44補救1。預設只看未完成。</p>${stats()}${toolbar('<label>種類<select id="category">'+options([['all','全部'],...Object.entries(kinds)],category)+'</select></label>')}<p class="meta">目前 ${rows.length} 項・完成後立即移出未完成清單，切換全部可取消。</p>${rows.map(c=>`<article class="list-row" id="entry-${c.id}">${check(c.kind==='soldiers'?'soldiers':'checks',c.id,c.title)}<p>${esc(c.locator)}</p><p>${levelLink(levels.find(l=>l.id===c.levelId),c.kind==='soldiers'?'':c.id)}</p>${c.verify?'<p class="meta">'+esc(c.verify)+'</p>':''}</article>`).join('')||empty()}<h2>250死亡・手動估計</h2><p>通關後才建議於L10重玩墜落。保留全員紀錄，每輪親眼確認十兵死亡才按＋10；未滿十可直接改數字，直到實際跳盃才停止。</p><label>估計累計（留白＝未知）<input type="number" min="0" max="1000000" id="estimated-deaths" value="${progress.settings.estimatedDeaths?.value??''}"></label><div class="actions"><button data-death-delta="10">估計 +10</button><button data-death-delta="-10">估計 −10</button></div>${check('trophies',trophyId('cannon-fodder'),'已實際跳盃・炮灰','Cannon Fodder')}`;
}
function trophyList(){const rows=trophies.filter(t=>matches(t,'trophies'));return `<h1>獎盃列表</h1><p>中文為本站參考譯名。白金1／金6／銀7／銅16的總數沿規格；逐盃階級依PS5清單對照。條件只提示，從不自動代勾跳盃。</p>${toolbar()}${rows.map(t=>`<article class="list-row" id="entry-${t.id}">${check('trophies',t.id,t.titleZh,t.titleOriginal)}<p><span class="meta">${esc(t.tier)}盃</span> · ${esc(t.conditionZh)}</p>${conditionReady(progress,t)?'<p class="success">本站條件已勾記，仍請查看PS5清單確認實際跳盃。</p>':''}<p>${levelLink(levels.find(l=>l.id===t.levelId),t.id===trophyId('well-oiled-machine')?'th.event.l44-restart':t.operationId||'')}</p>${t.checkIds.length?'<p>查漏：'+t.checkIds.map(id=>{const c=checks.find(c=>c.id===id);return link('roadmap',c.title,levels.find(l=>l.id===c.levelId),id);}).join(' · ')+'</p>':''}${t.id===trophyId('enlightened')?'<p class="warning">近期解鎖紀錄不能證明台灣目前版本修復；未跳盃先保留存檔與版本，不直接建議降版／刪檔。</p>':''}</article>`).join('')||empty()}`;}
function sourcePage(){return `<h1>操作、版本與研究</h1><p>非官方手冊・PS5平面模式・來源補查2026-12-16。操作名稱是語意指引，未核實的PS5按鍵不從Xbox按鍵換算。</p><h2>初玩先記這些</h2><dl><dt>方向木塊／自由稜柱</dt><dd>固定塊配對形狀插點；稜柱可自由擺。先暫停看投影，確認第一兵轉向與落點；立起的稜柱可成坡。</dd><dt>懷錶／倒帶</dt><dd>L8解鎖暫停及倒帶。物件擺放與時間是否一起復原請看畫面重新核對；不要假設倒帶會清提示或保留死亡。</dd><dt>鼓／氣球／風</dt><dd>鼓決定彈跳落點；氣球延長滑行，風車可推兵或飛船。改風前先確認自由兵與隊伍各在哪裡。</dd><dt>城堡與自由兵</dt><dd>L20後可獨立控制Mr. Soldier。普通兵先困在兩塊間或安全循環，再離隊解機關。自由兵操作時遊戲持續行進；先停安全位置並退出控制，才暫停、搬物件或改炮。離開前自由兵也要進出口。</dd><dt>供能輪／踏板／旋轉閘／真空管</dt><dd>一兵可能留在輪中供電；踏板切換管線，會收回舊橋。旋轉閘有數量與時限，必要時縮短兵距；真空管目的地會隨供能改變。</dd><dt>能力手套</dt><dd>拿取與搬移藍電球供機器或攻擊蜘蛛；蜘蛛出現可暫停，選中紅色目標再攻擊。</dd></dl><h2>PS5版本記錄</h2><p>台灣商店已確認：PS5 Standard Edition・GAME SOURCE ENTERTAINMENT・PPSA15719・2023-09-27發售。這是商品身分，並非目前安裝build；商店未提供Enlightened修復證據。詳見下方「台灣 PlayStation Store・PS5 商品辨識」來源。</p><label class="setting">安裝build<input type="text" id="observed-version" maxlength="100" value="${esc(progress.settings.version?.value||'')}"></label><label class="setting">區域／版本來源<input type="text" id="observed-region" maxlength="100" value="${esc(progress.settings.region?.value||'')}"></label><p class="warning">Enlightened歷史故障尚未找到台灣PS5目前build全面修復的正式證據。各平台、區域與離線光碟不能互相代證。</p><h2>研究限制與版本差異</h2>${gaps.map(g=>'<p class="warning">'+esc(g)+'</p>').join('')}<h2>逐關覆蓋</h2><div class="coverage-table"><table><thead><tr><th>單元</th><th>段落</th><th>出口要求</th><th>研究狀態</th></tr></thead><tbody>${levels.map(l=>`<tr><td>${levelLink(l)}</td><td>${l.phases.length}</td><td>${esc(exitLabel(l))}</td><td>${l.gaps.length?esc(l.gaps.join('；')):'來源文字／路線已覆核；未PS5實玩'}</td></tr>`).join('')}</tbody></table></div><h2>來源登錄</h2>${sources.filter(s=>s.id!=='spec').map(s=>`<article class="source-row"><h3>${external(s.url,s.title)}</h3><p>${esc(s.limitation)}</p><p class="meta">查閱 ${s.accessedAt}${s.licenseUrl?' · '+external(s.licenseUrl,'來源影片授權說明'):''}</p></article>`).join('')}<h2>個人資料與備份</h2><p>進度只存本遊戲獨立IndexedDB；不登入、不連雲端、不讀其他遊戲、不註冊SW。下載JSON不是PS5存檔。匯入會先封存兩端、顯示差異、下載並確認備份，過期預覽停止。未知ID拒絕覆蓋且保留原文。</p><button data-open-backup>開啟備份與還原</button>`;}
function reset(){search='';status='pending';category='all';detailsState=new Set();closedDetails.clear();const t=readRoute().target;const targetPhase=levels[43].phases.find(p=>p.id===t||p.operations?.some(x=>x.id===t)||p.checkIds.includes(t));if(t==='th.event.l44-restart')variant='normal';else if(targetPhase?.variantId)variant=targetPhase.variantId;if(kinds[t])category=t;else if(t)status='all';}
function render(preserve=false){if(!ready)return;const active=document.activeElement,focusId=active?.id,y=scrollY,selection=active?.type==='search'?[active.selectionStart,active.selectionEnd]:null,old=[...$('main').querySelectorAll('article')],removed=old.findIndex(el=>el.contains(active)),anchor=old.find(el=>el.getBoundingClientRect().bottom>0),anchorId=anchor?.id,top=anchor?.getBoundingClientRect().top;
 if(preserve)for(const el of $('main').querySelectorAll('details[id]')){if(el.open){detailsState.add(el.id);closedDetails.delete(el.id);}else{detailsState.delete(el.id);closedDetails.add(el.id);}}
 $('main').innerHTML=({roadmap,checklist,trophies:trophyList,sources:sourcePage}[readRoute().view])();
 $('stage-nav').innerHTML=acts.map(a=>`<a data-route href="${url('roadmap',levels[a.start-1])}" ${current().actId===a.id&&readRoute().view==='roadmap'?'aria-current="location"':''}>${esc(a.title)} <small>${count(progress,'levels',levels.filter(l=>l.actId===a.id))}/${a.end-a.start+1}</small></a>`).join('');
 document.querySelectorAll('aside nav>a').forEach(a=>a.setAttribute('aria-current',a.hash.startsWith('#/'+readRoute().view)?'page':'false'));
 $('save-state').textContent='本機進度・修訂 '+progress.revision;$('undo').hidden=!lastUndo;
 if(preserve){const el=focusId&&$(focusId);if(el){el.focus({preventScroll:true});if(selection)el.setSelectionRange(...selection);}else if(removed>=0){const rows=[...$('main').querySelectorAll('article')];(rows[Math.min(removed,rows.length-1)]?.querySelector('input,a')||$('main')).focus({preventScroll:true});}const newAnchor=anchorId&&$(anchorId);if(active?.matches('.operation-controls input')&&el){const yNow=el.getBoundingClientRect().top;if(yNow<0||yNow>innerHeight-130)el.scrollIntoView({block:'center'});}else if(newAnchor&&top!==undefined)scrollBy(0,newAnchor.getBoundingClientRect().top-top);else scrollTo(0,y);}
}
async function refresh(){progress=await store.get();if(review){review.expired=true;gate();$('import-status').textContent='進度已變更，預覽已過期，請重新匯入比較。';}render(true);}
function drain(){if(refreshPending){refreshPending=false;refresh().catch(e=>message(e.message));}}
function locate(){const target=readRoute().target,el=target&&$('entry-'+target);if(el){el.scrollIntoView();(el.querySelector('h4,h2,input,h3,a')||el).focus({preventScroll:true});}else{scrollTo(0,0);$('main').focus({preventScroll:true});}}
async function navigate(href){history.pushState({},'',href);reset();if(readRoute().view==='roadmap'){const c=checks.find(c=>c.id===readRoute().target);if(c)peeks.add(c.id);}render();if(matchMedia('(max-width:720px)').matches)$('menu').open=false;locate();if(readRoute().view==='roadmap')await save('settings','readCursor',{value:current().id},false);}
async function save(g,id,value,rerender=true){if(busy){render(true);return;}busy=true;retry=()=>save(g,id,value);try{const r=await edit(store,g,id,value);progress=r.progress;if(g!=='settings'||id!=='readCursor'){lastUndo=r.undo;document.dispatchEvent(new CustomEvent('gc:progress-saved',{detail:[id]}));}if(g==='steps'&&value.done)peeks.delete(id);if(g==='settings'&&id==='answers'){detailsState=new Set();closedDetails.clear();}retry=null;$('retry').hidden=true;message('已保存於本機。');}catch(e){message('保存失敗：'+e.message+'；原紀錄保留，可重試。');$('retry').hidden=false;}finally{busy=false;if(rerender)render(!(g==='settings'&&id==='answers'));drain();}}
function download(value,name){const blob=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'})),a=document.createElement('a');try{a.href=blob;a.download=name;a.click();}finally{setTimeout(()=>URL.revokeObjectURL(blob),1000);}}
function openBackup(){$('backup-status').textContent='只包含錫之心網站紀錄，不是PS5遊戲存檔。';$('backup-dialog').showModal();}
const safely=fn=>async e=>{try{await fn(e);}catch(err){message(err.message);}};
document.addEventListener('click',safely(async e=>{
 const a=e.target.closest('[data-route]');if(a){e.preventDefault();await navigate(a.href);return;}
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='continue'){const l=nextLevel(progress);await navigate(l?url('roadmap',l):url('checklist'));}
 if(b.id==='show-answers')await save('settings','answers',{value:'show'});
 if(b.hasAttribute('data-reset')){history.replaceState({},'',location.href.split('?')[0]);reset();render(true);}
 if(b.hasAttribute('data-all')){status='all';search='';render(true);}
 if(b.dataset.peek){peeks.has(b.dataset.peek)?peeks.delete(b.dataset.peek):peeks.add(b.dataset.peek);render(true);}
 if(b.dataset.zoom){const p=allSteps().find(p=>p.id===b.dataset.zoom);let d=$('zoom-dialog');if(!d){d=document.createElement('dialog');d.id='zoom-dialog';document.body.append(d);}d.setAttribute('aria-labelledby','zoom-title');d.innerHTML='<div class="step-head"><h2 id="zoom-title">機關順序圖</h2><button id="zoom-close">關閉圖解</button></div><p class="meta">窄螢幕可左右滑動查看原尺寸圖。</p><div class="zoom-scroll">'+diagram(p,'zoom')+'</div>';d.querySelector('[data-zoom]').remove();d.showModal();d.querySelector('#zoom-close').onclick=()=>d.close();d.onclose=()=>document.querySelector(`[data-zoom="${p.id}"]`)?.focus();}
 if(b.dataset.deathDelta){const n=progress.settings.estimatedDeaths?.value;if(n===null||n===undefined){message('先輸入已確認的估計起點；未知不自動當0。');}else await save('settings','estimatedDeaths',{value:Math.max(0,n+Number(b.dataset.deathDelta))});}
 if(b.id==='undo'&&lastUndo&&!busy){busy=true;try{progress=await undoEdit(store,lastUndo);lastUndo=null;message('已精準撤銷；其他欄位的新紀錄保留。');}finally{busy=false;render(true);drain();}}
 if(b.id==='retry'&&retry)await retry();
 if(b.id==='open-backup'||b.hasAttribute('data-open-backup'))openBackup();
 if(b.id==='backup-close')$('backup-dialog').close();if(b.id==='import-open')$('import-file').click();
 if(b.id==='export-progress'||b.id==='export-all'){try{download(b.id==='export-all'?await store.exportAll():envelope(await store.get()),'tin-hearts-'+(b.id==='export-all'?'all':'progress')+'-'+Date.now()+'.json');$('backup-status').textContent='備份已開始下載，請確認保存。';}catch(err){$('backup-status').textContent='匯出失敗：'+err.message;}}
}));
document.addEventListener('change',safely(async e=>{const el=e.target;
 if(el.dataset.group){await save(el.dataset.group,el.dataset.id,{done:el.checked});return;}
 if(el.id==='answer-mode')await save('settings','answers',{value:el.value});
 if(el.id==='observed-version'||el.id==='observed-region')await save('settings',el.id==='observed-version'?'version':'region',{value:el.value});
 if(el.id==='hint-count'||el.id==='estimated-deaths'){if(!el.checkValidity()){message('計數須為有效的非負整數。');render(true);return;}await save('settings',el.id==='hint-count'?'hints.'+el.dataset.act:'estimatedDeaths',{value:el.value===''?null:Number(el.value)});}
 if(el.id==='status'){status=el.value;render(true);}if(el.id==='category'){category=el.value;render(true);}
 if(el.id==='level-select')await navigate(url('roadmap',levels.find(l=>l.id===el.value)));
 if(el.id==='variant'){variant=el.value;history.replaceState({},'',url('roadmap',current()));render(true);}
 if(el.id==='import-file'&&el.files[0]){const f=el.files[0];$('backup-dialog').close();try{await preview(f);}finally{el.value='';}}
}));
document.addEventListener('input',e=>{if(e.target.id==='search'){search=e.target.value;render(true);}});
window.addEventListener('popstate',()=>{reset();render();locate();});
$('backup-dialog').addEventListener('close',()=>$('open-backup').focus());

async function preview(file){
 if(file.size>10*1024*1024)throw Error('JSON超過10MB，停止匯入');const sourceRaw=await file.text(),local=await store.raw(),localRaw=JSON.stringify(local);
 await store.archive({sourceRaw,localRaw,at:new Date().toISOString(),name:file.name});
 let incoming;try{incoming=importData(JSON.parse(sourceRaw));}catch(err){throw Error('匯入JSON驗證失敗：'+err.message+'；原文已封存，可匯出含封存的備份。');}
 review={sourceRaw,localRaw,stamp:localRaw,rows:differences(local,incoming),downloaded:false,expired:false};
 $('diff-rows').innerHTML=review.rows.map((r,i)=>`<div class="diff-row"><label class="check"><input type="checkbox" data-diff="${i}" ${r.missing?'disabled':''}><span>${esc(r.group+'/'+r.id)}${r.missing?' · 來源缺少，保留本機':r.older?' · 來源較舊':''}</span></label><pre>本機：${esc(JSON.stringify(r.local)??'無紀錄')}\n來源：${esc(JSON.stringify(r.incoming)??'無紀錄')}</pre></div>`).join('')||'<p>進度值相同，無需套用。</p>';
 $('import-status').textContent=review.rows.length+'筆差異，尚未套用。';$('import-ack').checked=false;$('import-ack').disabled=true;$('older-ack').checked=false;gate();$('import-dialog').showModal();
}
function gate(){$('import-apply').disabled=!review||review.expired||!review.downloaded||!$('import-ack').checked||!document.querySelector('[data-diff]:checked');}
$('diff-rows').addEventListener('change',gate);
$('choose-source').onclick=()=>{document.querySelectorAll('[data-diff]:not(:disabled)').forEach(x=>x.checked=true);gate();};
$('choose-local').onclick=()=>{document.querySelectorAll('[data-diff]').forEach(x=>x.checked=false);gate();};
$('download-recovery').onclick=async()=>{try{if(review.expired)throw Error('預覽已過期');download({gameId,recoveryBundle:{localRaw:review.localRaw,sourceRaw:review.sourceRaw},progress:JSON.parse(review.localRaw)},'tin-hearts-before-import-'+Date.now()+'.json');review.downloaded=true;$('import-ack').disabled=false;$('import-status').textContent='備份已開始下載，請確認檔案保存後勾選。';}catch(err){review.downloaded=false;$('import-ack').checked=false;$('import-ack').disabled=true;$('import-status').textContent='備份失敗：'+err.message;}gate();};
$('import-ack').onchange=gate;
$('import-apply').onclick=async()=>{
 if(!review||$('import-apply').disabled||busy)return;const selected=new Set([...document.querySelectorAll('[data-diff]:checked')].map(x=>{const r=review.rows[Number(x.dataset.diff)];return r.group+'/'+r.id;}));busy=true;
 try{await store.checkpoint('錫之心匯入前');progress=await store.update(p=>applyDifferences(p,review.rows,selected,$('older-ack').checked),review.stamp);lastUndo=null;$('import-dialog').close();review=null;message('已套用所選差異；兩端原文與匯入前快照保留。');}
 catch(err){$('import-status').textContent=err.message;if(err.message.includes('過期'))review.expired=true;gate();}finally{busy=false;render(true);drain();}
};
$('import-close').onclick=()=>$('import-dialog').close();
$('import-dialog').addEventListener('close',()=>{review=null;$('open-backup').focus();});
try{
 progress=await store.open();ready=true;reset();
 if(!location.hash){const bookmark=levels.find(l=>l.id===progress.settings.readCursor?.value)||nextLevel(progress)||levels[0];history.replaceState({},'',url('roadmap',bookmark));}
 $('menu').open=matchMedia('(min-width:721px)').matches;render();message('本機進度已載入；請依遊戲實際結果分別勾記。');if(readRoute().target)locate();
}catch(err){$('main').innerHTML='<h1>無法開啟本機進度</h1><p>'+esc(err.message)+'</p><p>原紀錄保留，已停止寫入。</p><button id="reload">重新載入</button><button id="raw-export">下載原始封存</button>';$('reload').onclick=()=>location.reload();$('raw-export').onclick=safely(async()=>download(await store.exportAll(),'tin-hearts-unreadable-original.json'));message('載入失敗，請先下載原始封存。');}
