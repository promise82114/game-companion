import data from './data.json' with {type:'json'};
import {dialoguesFor} from './dialogues.js';
export {data};
export const {trophies,trackers,sources}=data;
export const categoryNames={id:'姓名八點',book:'閱讀六段',smell:'嗅聞六段',geezer:'吉澤三次',tc:'感情十九段',affirm:'友善連動',cruel:'強硬連動',special:'特殊互動'};
const done=(p,key)=>p.trophies['tn.t.'+key]?.done===true;
export function proposedPlan(p,run){
 const retry=!done(p,'connection');
 const readingFirst=run>3&&!done(p,'books');
 const identity=run===1?'howard':run===2?(retry?'mixed':'wallace'):!done(p,'wallace')?'wallace':!done(p,'mixed')?'mixed':!done(p,'howard')?'howard':'mixed';
 return {variant:run===1?'A':retry?'B':'A',identity,trust:run===1||run===2&&retry||run>3&&retry,harsh:run===2||run>3&&done(p,'affirm'),quiet:run===1||run>3&&!done(p,'me'),tc:run===1||run!==3&&retry&&!readingFirst,paper:run===1||readingFirst?'blank':'letter',goal:readingFirst?'books':'remaining'};
}
export function planFor(p,run){const saved=p.settings['plan.r'+run]?.value;return saved?JSON.parse(saved):proposedPlan(p,run);}
export const runCount=p=>Number(p.settings.attempts?.value||3);
export const activeRun=p=>Number(p.settings.activeRun?.value||1);
export function nameFor(plan,index){return plan.identity==='howard'?'Howard':plan.identity==='wallace'?'Wallace':plan.tc?(index===3?'Howard':'Wallace'):(index%2?'Howard':'Wallace');}
export function trackersFor(run){return trackers.map(t=>({...t,run,id:`r${run}.${t.id}`,stepId:`tn.r${run}.${t.baseStep}`,children:t.children.map(c=>({...c,id:`r${run}.${t.id}.${c.id}`}))}));}
const override=(s,title,actions,success,warning='')=>Object.assign(s,{title,actions,success,warning});
export function stepsFor(p,run){
 const plan=planFor(p,run),r=structuredClone(data.steps).filter(s=>run!==3||s.act<2||s.act===2&&Number(s.number)<=15).filter(s=>run!==2||s.act<4||s.act===4&&Number(s.number)<=9);
 const get=id=>r.find(s=>s.id.endsWith(id));
 const set=(id,...args)=>{const s=get(id);if(s)override(s,...args);};
 set('a1.04','夜店：先與 Renee 交談',['接納稱讚，按本步姓名卡自我介紹；不要跳過本次姓名詢問。',plan.tc&&run!==1?'感情重試：指出這是慣用搭訕、稱讚她機智，問調查記者身分，禮貌告別。':'依所報姓名繼續確認身分，問記者工作並友善告別；本輪初遇分支見對話卡。'],'核對本輪姓名第3點；感情輪另記TC01。','感情重試必須對Renee報Howard，該輪是混名；全Wallace輪不要沿用Howard摘要。');
 if(run!==1){
  set('a2.01','公寓：'+(plan.trust?'信任與合作':'保持懷疑'),plan.trust?['醒來先確認安全；承認需要振作，詢問她的計畫，接受冒險與搭檔。','明確表達信任，泡洛神花茶並正面評價她。']:['醒來確認是否被跟蹤；拒絕玩笑、繼續喝酒，質疑何時成了共同計畫。','不想知道計畫、追問細節，表明遠離 Clarissa，質疑她是否在拉攏、自己不欠她。','指出 Clarissa 在找自己；對合作保持保留，請主人泡茶，再按劇情開壺。','茶種自由；心中評價選不確定能否信任她（trust）。'],plan.trust?'確認 First trust（若尚缺）。':'泡茶時確認 Not born yesterday。','本輪信任與懷疑互斥；不靠退遊戲回讀。');
  if(!plan.tc){set('a2.03','貨車到達前的補漏窗口',['閱讀杯尚缺：到電器行旁書店找 Poochie，問 Renee 作品、書名與評價，再問猿族、其他推薦及他在讀什麼，購買 Kill Me If You Can。','閱讀杯已取得可略書店；先完成下段買煙給孩子，再等貨車。本輪不累積感情，無需為 TC 打電話。'],'開始本輪酒舖分支。','Enabler 尚缺就先買煙、給孩子；貨車到後不能保證補做。');}
  set('a2.06',plan.harsh?'酒舖：兩段強硬對話':'酒舖：兩段安撫對話',plan.harsh?['貨車到後問新口味，指出根本沒有新口味；表明私家偵探要談談，追問 Clarissa、貨源與買主並拒絕酒賄。','拆穿肉品交易；兩次交談均選施壓、責備與威脅，不安撫或承諾站在他那邊。依下方兩段短選項依序操作。','拿到庫房入口後檢查箱子；回店再次逼問去向、買主及電話，接替 Joey 送雪茄。','不要選只能自報 Howard 的額外介紹，尤其是全 Wallace 輪。']:['貨車到後問 Starling Cider 與新貨；追問 Clarissa、買主、貨源及 The Bite 的箱子。','坦言知道人肉，但願意幫忙、共同面對；進庫房檢查箱子及嗅聞。','出庫房聽苦衷、承諾保密、接替送雪茄，安全離開。'],plan.harsh?'確認 Bad medicine；拿到雪茄才能離開。':'確認 Tonic for the soul；取得雪茄。','兩段態度須一致；尚缺嗅聞杯就檢查肉及包裝。');
  if(plan.tc)set('a2.20','回公寓分析、Renee 杯與保護供詞',['先充分討論目擊事件，再串連 The Bite、Rose、Eddie Hung、Project Artefact、Deo。','討論部長等人吃人的證據，表明親眼目睹；不要提早結束討論。','選 Renee 杯，面對 Clarissa 保持鎮定；先否認搭檔，必須報姓名時選 Ellen Abramson。'],'保護 Renee 身分，完成 TC13／14。','此杯子為社群重試方案；並非官方確定條件。');
  set('a3.03',plan.harsh?'Eddie：酸液威脅':'Eddie：耐心詢問',plan.harsh?['用電線綁好 Eddie，先檢查設備、顯微鏡、植物。','質問 Artefact、Clarissa、部長，拆穿謊言，表明會傷害他並尋找尖銳物。','拿植物旁的酸液，威脅潑臉；他屈服後解開並警告噤聲，不需實際潑灑。']:['用電線束縛；查看設備、顯微鏡、植物。','問 Artefact、Clarissa、部長及他的處境，保持耐心同理；不威脅傷害或拿酸液。'],'記錄本輪 '+(plan.harsh?'Cruel':'Affirm')+' 1/2；接著進左側秘密實驗室。','Eddie 與 Belle 要同輪匹配；表情僅來源觀察，不能代替跳盃。');
  set('a4.02','取柴與搭檔對話',['先與 Larry 談感染及必須警告、保護 Renee；往最左的樹取柴。','回帳篷告訴 Larry：她是搭檔、可能有危險、沒有她辦不到。'],'TC16／17（本輪需要時）。','本輪準備告發 Joshua，不走首輪全避讓獨處路線。');
  set('a4.03','尋找 Renee 與告發 Joshua',['醒來請 Larry 追查 Renee；描述她穿綠衣，確認要他去找她。','出帳篷往右與 Roger 談病情並主動幫忙，帶 Joshua 尋藥草。','往左取百里香 Thyme；與 Deo 談話並取鼠尾草 Sage，再往左取金盞花 Calendula。','問 Joshua 父親是否知道他抽煙；回 Roger，指出他在森林抽煙（smoking）。'],'確認 New habits die easy。','與 Me time 分輪；藥草及對話不可整段跳過。');
  set('a4.04','讓時間前進至晚餐',['藥草製茶交給 Roger 後，與居民交談、探索等待；Roger 邀晚餐時接受一起吃（Let’s eat），接劇情追逐。'],'追逐後進容器。','若 Geezer 尚缺：仍須完成前兩次善待，本輪此處耐心接近並撫摸；不能把跨輪勾選相加。');
  set('a4.05','容器：初談與麻醉',['調查容器物品並與 Clarissa 對話；窗邊偷聽兩次接 Belle。','詢問職責與被關原因，按劇情互動直到麻醉。'],'醒來立即取筆。');
  if(plan.tc)set('a4.06','容器：重試方案的筆與紙',['麻醉後在實驗台主動與靠近的 Belle 交談；筆掉落推床時立即取走，再繼續檢驗。','回容器後不要打開書中間，不取空白紙；若已取得閱讀杯，可完全不碰書。','準備用 Renee 來信背面回覆。'],'本輪紙張方案與首輪分開記錄。','若閱讀杯仍缺，這輪略書無法保證補齊；請另開閱讀補漏輪。');
  set('a4.08',plan.tc?'容器：用來信背面表白':'容器：信件與羽毛',plan.tc?['敲窗詢問檢驗結果、體諒 Belle，表明她並不孤單並要求透氣。','Geezer 出現後讀完信，用筆在來信背面回覆：感謝 Renee、不後悔、我愛她；交由 Geezer 帶回。','查看 PS5 實際有無 True connection；未跳保留缺杯，不能用 TC19 已勾代替。']:['與吉澤互動讀完來信；本輪無感情目標可不表白回信，讓牠離開後才能取落下羽毛。','Geezer 離開後拾取羽毛。'],'核對實際跳盃並保留羽毛。','19/19 不是遊戲內部計數；不保證三輪結束。');
  set('a4.09',plan.harsh?'強硬逃離與第二輪止點':'和平逃離',plan.harsh?['拆繃帶留著、拾羽毛；首次餐點先收起奶油再吃其餘，繼續檢驗到最後逃離日。','用水槽浸濕繃帶；晚餐魚食強行吃下，保留魚骨，拿餐盤。','濕繃帶塞進床上方通風口；床邊先想可以假裝昏迷，下一層改選另想辦法，不能確認真的假昏迷。','門互動進撬鎖，慢且仔細並用奶油潤滑；出門以餐盤擊昏背對自己的 Belle。']:['先完成餐點與檢驗至最後逃離日；水槽浸濕繃帶堵通風口，互動門與床，確認假昏迷。','Belle 入內後溫和交談，不攻擊。'],plan.harsh?'確認 Cruel to be kind；R2 最短止點就是這裡，不必再通關。':'確認 Affirming flame。','本輪 Eddie 必須先走同一態度；錯走後不能靠勾表修復。');
 }
 if(run>3&&plan.quiet)for(const base of ['a4.02','a4.03','a4.04']){const original=data.steps.find(s=>s.id==='tn.r1.'+base),row=get(base);if(row)Object.assign(row,structuredClone(original),{warning:'本輪優先補Me time：不與其他居民交談，不告發Joshua；需要告發杯時另開下一輪。'});}
 if(run!==1)set('a2.14','Henry：徽章與安全告別',['敲五樓門找 Henry；走下方徽章及水果問答卡取得 Mai 線索。','交徽章後選留在學校、鼓勵他，結束對話；不沿用首輪 Howard 告別。'],'取得線索後回報 Renee；姓名杯在 Samson 核對。','V1第三輪已見此告別與後續Wallace成就；仍未PS5實測。');
 const ts=trackersFor(run);
 return r.map((s,i)=>{
  const base=s.id.replace('tn.r1.','');s.id=`tn.r${run}.${base}`;s.run=run;s.base=base;s.stageId=`r${run}.a${s.act}`;
  s.trackerIds=ts.filter(t=>t.baseStep===base).map(t=>t.id);
  s.trophyIds=trophies.filter(t=>t.baseStep===base&&t.key!=='platinum').map(t=>t.id);
  s.prereqIds=i?[`tn.r${run}.${r[i-1].id.replace(/^tn.r\d+\./,'')}`]:[];
  s.warning ||= /a2\.0[34]/.test(base)?'限時：電話→書店→購煙→給孩子，貨車到達前先做。':/a4\.0[234]/.test(base)&&run===1?'獨處輪：避開其他居民；Joshua 告發放第二輪。':'';
  s.identity=ts.filter(t=>t.category==='id'&&t.baseStep===base).map(t=>({id:t.id,name:t.label.split(' · ')[1],expected:nameFor(plan,Number(t.id.match(/tn.id.(\d+)/)[1]))}));
  if(s.identity.length){s.actions=s.actions.map(x=>x.replace(/報 (?:Howie\/)?Howard|答 Howard|使用 Howard|給真名/g,'依本步姓名卡自我介紹'));if(base==='a2.15')s.success='姓名八點完成；核對PS5實際跳盃：'+trophies.find(t=>t.key===plan.identity).nameEn+'。未跳不要自行當成功。';}
  s.operations=s.actions.map((text,j)=>({id:s.id+`.op.${plan.variant}.${String(j+1).padStart(2,'0')}`,zh:text,verified:s.confidence==='source-checked',branch:plan.variant}));
  s.dialogues=dialoguesFor(base,plan,run);
  return s;
 });
}
export function stopText(run){return run===1?'完整看完 Act V 片尾後核對本輪獎盃。':run===2?'Act IV 擊昏 Belle 且確認本輪缺杯後即可停止；不用再看結局。':run===3?'Act II 向 Samson 自介後核對身分杯；只有 PS5 實際 27/27 才畢業。':'依缺項走到最後一個所需觸發點；保留本輪獨立紀錄。';}
export function relevantTracker(p,run,t){const plan=planFor(p,run);if(run===3&&(Number(t.baseStep[1])>2||Number(t.baseStep[1])===2&&Number(t.baseStep.slice(-2))>15))return false;if(t.category==='tc')return plan.tc;if(t.category==='affirm')return !plan.harsh;if(t.category==='cruel')return plan.harsh;if(t.category==='special'){if(t.baseStep==='a4.04')return !!plan.quiet||run===1;if(t.baseStep==='a4.03')return !plan.quiet&&run!==1;}return true;}
export function runTargets(p,run){const pl=planFor(p,run);return trophies.filter(t=>run===1?!['platinum','wallace','mixed','distrust','badmed','cruel','habits'].includes(t.key):run===2?[pl.identity,pl.trust?'trust':'distrust','badmed','habits','cruel',...(pl.tc?['connection']:[])].includes(t.key):run===3?[pl.identity,...(!done(p,'distrust')?['distrust']:[])].includes(t.key):!done(p,t.key));}
export function nextStep(p,run=activeRun(p)){return stepsFor(p,run).find(s=>!p.steps[s.id]?.done);}
