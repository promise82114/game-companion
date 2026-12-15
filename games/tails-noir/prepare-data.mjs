// 離線編輯來源：使用者提供規格；不抓取、下載或打包第三方攻略。
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('./',import.meta.url),spec=await fs.readFile(new URL('../../TAILS_NOIR_GAME_COMPANION_SPEC.md',root),'utf8');
const clean=s=>s.replace(/\*\*/g,'').trim();
const tables=[...spec.matchAll(/### R1 Act (I|II|III|IV) [^\n]+\n([\s\S]*?)(?=\n###)/g)];
const acts=['序章','連結','異物','凋亡','尾聲'];
const steps=[];
for(const [ai,m] of tables.entries())for(const line of m[2].split('\n')){
 const cells=line.split('|').slice(1,-1).map(clean);if(!/^\d\d$/.test(cells[0]||''))continue;
 const [num,text,success]=cells,act=ai+1;
 steps.push({id:`tn.r1.a${act}.${num}`,act,number:num,title:text.split(/[；，。]/)[0],location:text.split(/[：；，。]/)[0],actions:text.split('；').map(clean),success,sourceIds:['SPEC',`TA${act+2}`],warning:'',confidence:'spec-route'});
}
steps.push({id:'tn.r1.a5.01',act:5,number:'01',title:'故事尾聲與片尾',location:'尾聲',actions:['操作 Clarissa 完成與部長、Renee 的對話。','操作 Renee：查看公寓，泡茶、讀 Howard 的信、打電話給他的母親。','最後操作 Howard 持續向左，直至片尾；劇情選項自由選。'],success:'確認 PS5 Act 5 已跳；完整故事結束。',sourceIds:['SPEC','TA6'],warning:'本輪結束前核對實際獎盃；沒有跳盃就保留缺項。',confidence:'spec-route'});
steps.find(s=>s.id==='tn.r1.a2.18').actions.push('密碼重設若沒有 Ignus 選項：先離開電腦再與鳥交談，關心牠、提牠思念主人，說知道牠名字有助找人；得知 Ignus 後返回電腦作答。');
steps.find(s=>s.id==='tn.r1.a4.06').actions=['麻醉後在實驗台醒來，Belle 靠近時交談；筆掉落推床，立即拾取後再推進檢驗。','回容器互動書本，讀封面、打開中間取空白紙、讀封底與其餘內容。'];
steps.find(s=>s.id==='tn.r1.a4.09').actions=['取羽毛；第一餐先保存奶油，再吃其餘，繼續與 Belle 交談及檢驗至最後逃離日。','最後敲門保持同理，等魚飯送來，強行吃下、留魚骨並拿空餐盤；水槽浸濕保存的繃帶。','濕繃帶堵通風口防麻醉，互動門及床，確認假昏迷；Belle 入內後溫和交談、不攻擊。'];
const trophyRows=spec.split('## 4.')[1].split('## 5.')[0].split('\n').filter(s=>/^\| [a-z]/.test(s));
const translations=['全部完成','第一章','第二章','第三章','第四章','第五章','霍華德・洛托','華萊士・布洛托','混合身分','初次信任','不再輕信','心靈相通','心靈良藥','苦口之藥','縱容者','與魚對話','父輩之罪','榮譽徽章','徹底窺探','保留希望','討好吉澤','獨處時光','嗅覺視界','書介達人','肯定之火','嚴厲的善意','新習慣易改'];
const at={platinum:'a2.15',act1:'a1.09',act2:'a2.21',act3:'a3.04',act4:'a4.10',act5:'a5.01',howard:'a2.15',wallace:'a2.15',mixed:'a2.15',trust:'a2.01',distrust:'a2.01',connection:'a4.08',tonic:'a2.06',badmed:'a2.06',enabler:'a2.04',trout:'a2.05',sins:'a2.09',badge:'a2.14',snoop:'a2.19',hope:'a2.19',geezer:'a4.04',me:'a4.04',smell:'a4.07',books:'a4.06',affirm:'a4.09',cruel:'a4.09',habits:'a4.03'};
const trophies=trophyRows.map((line,i)=>{const [key,nameEn,condition]=line.split('|').slice(1,-1).map(clean);return {id:'tn.t.'+key,key,nameEn,nameZh:translations[i],condition,baseStep:at[key],act:Number(at[key][1]),category:['platinum'].includes(key)?'platinum':key.startsWith('act')?'story':'missable',exclusive:['howard','wallace','mixed','trust','distrust','tonic','badmed','affirm','cruel','me','habits'].includes(key),sourceIds:['SPEC','S1']};});
const trackers=[];
function tracker(category,n,label,baseStep,children=[label]){trackers.push({id:`tn.${category}.${String(n).padStart(2,'0')}`,category,label,baseStep,children:children.map((label,i)=>({id:String(i+1).padStart(2,'0'),label})),sourceIds:['SPEC']});}
['Banker','Johnny','Renee','Ingrid','Clarissa','Superintendent','Beverly','Samson'].forEach((x,i)=>tracker('id',i+1,'姓名介紹 · '+x,['a1.02','a1.03','a1.04','a1.05','a1.05','a2.12','a2.13','a2.15'][i]));
[['辦公室廁所全部書','a1.01',['閱讀廁所所有書籍']],['加斯鎮書店','a2.03',['詢問 Renee 著作','詢問書名與評價','購買 Kill Me If You Can']],['部長書櫃','a2.09',['閱讀壁爐左側書櫃','閱讀壁爐右側書櫃']],['西區五樓書籍','a2.13',['閱讀兩門之間書籍']],['Rose 花卉書','a2.18',['閱讀第一筆','閱讀第二筆','閱讀第三筆']],['容器書籍','a4.06',['閱讀封面','閱讀內頁（首輪取空白紙）','閱讀封底','繼續閱讀直到放下']]].forEach(([l,s,c],i)=>tracker('book',i+1,l,s,c));
[['Jeremy 屍身','a1.09',['檢查屍身並嗅聞']],['酒舖庫房','a2.06',['嗅聞包裝','嗅聞肉']],['部長桌面','a2.09',['嗅聞桌面']],['科學城花園','a3.02',['嗅聞園丁左邊的花']],['帳篷鏡面','a4.01',['嗅聞空氣','嗅聞腫瘤相關選項']],['容器繃帶','a4.07',['拆下繃帶','嗅聞繃帶']]].forEach(([l,s,c],i)=>tracker('smell',i+1,l,s,c));
[['屋頂撫摸','a2.08'],['外送給 1 loon 小費','a2.11'],['橋下尊重並撫摸','a4.04']].forEach(([l,s],i)=>tracker('geezer',i+1,l,s));
const tcSteps=['a1.04','a2.01','a2.02','a2.03','a2.03','a2.07','a2.10','a2.11','a2.11','a2.12','a2.15','a2.16','a2.20','a2.20','a4.01','a4.02','a4.02','a4.03','a4.08'];
const tcText=['初遇真名與友善告別','信任、合作、洛神花茶','茶煮好後坦白及電話回報','貨車前打給 Renee 聽聲音','詢問 Poochie 她的著作','酒舖後回報地址與送貨計畫','分析部長與新生命研究','飲酒：同理往事、工作、夢、家人與關係','睡前替 Renee 蓋被','西區起始電話','Henry 後回報 Mai','Samson 後回報 Rose 母親','分析 The Bite、Eddie、Artefact 與 Deo','杯子分支與供詞保護 Renee','異物內心想著她、不想改變','告訴 Larry 需要保護她','取柴後說她是搭檔、有危險','拜託 Larry 找 Renee','容器讀信與表白回信'];
tcText.forEach((l,i)=>tracker('tc',i+1,l,tcSteps[i],i===18?['麻醉醒來立即取筆','讀完 Renee 來信','確認本輪紙張方案','回信感謝、不後悔','回信表白並交回']:undefined));
for(const [cat,label] of [['affirm','友善'],['cruel','強硬']])for(const [i,s] of ['a3.03','a4.09'].entries())tracker(cat,i+1,label+' · '+(i?'Belle':'Eddie'),s);
for(const key of ['enabler','trout','sins','badge','snoop','hope','me','habits']){const t=trophies.find(t=>t.key===key);tracker('special',trackers.filter(t=>t.category==='special').length+1,t.nameZh,t.baseStep);}
const sources=[
 ['SPEC','使用者提供規格','','PS5 研究規格','本機 TAILS_NOIR_GAME_COMPANION_SPEC.md；本版路線基準，非遊戲實測。'],
 ['S1','Exophase PS5 獎盃','https://www.exophase.com/game/backbone-psn/trophies/','PS5','清單平台與27座原名；不支持隱藏條件算法。'],
 ...Array.from({length:7},(_,i)=>['TA'+(i+3),'TrueAchievements 第'+(i+3)+'頁','https://www.trueachievements.com/game/backbone/walkthrough/'+(i+3),'Xbox','直接頁面讀取失敗；部分段落由搜尋索引補查。未將清除Xbox雲端存檔納入操作。']),
 ['S4','True connection 多版本回報','https://trophieshunter.com/games/tails-noir-ps5/achievements/true-connection','PS5 分類／跨平台轉載','本次讀取成功；杯子與紙張成功回報互相矛盾，非官方條件。'],
 ['S5','Vulgar Knight 流程交叉核對','https://vulgarknight.com/backbone-tails-noir-walkthrough/','跨平台','讀取成功；核對Blue Falls與Beverly電梯，未當成PS5逐句選項證據。'],
 ['S6','PSNProfiles PS 專用指南','https://psnprofiles.com/guide/18059-tails-noir-trophy-guide','PlayStation','本次直接存取仍受阻；未聲稱讀過。'],
 ['S8','True connection 社群補救','https://www.trueachievements.com/a329853/true-connection-achievement','Xbox／PC','2024回報經S4轉載核對；Renee杯與來信背面方案不是保證。'],
 ['V1','The Welsh Hunter 影片','https://www.youtube.com/watch?v=SYXpjCopjN0','跨平台影片','已讀作者章節時碼並抽查容器餐點、兩種逃離與第三輪姓名；已見2:26:20友善杯、4:10:40感情杯、4:41:50假名杯通知（Xbox），不是PS5實測或全片逐句觀看。TA文字攻略以此影片為基礎，不能算獨立成功樣本。R1約2:19回信，R2約4:10回信；1:18:40杯子時碼屬V2。'],
 ['V2','身分與感情專用影片','https://www.youtube.com/watch?v=OvA2-wukA_Q','跨平台影片','已讀完整作者說明及更正、抽查公寓／Henry／Rose分析畫面。1:18:40為杯子、1:50:50起容器筆紙信；Henry 14步為作者更正，與原片徽章長線不同。抽查不等於逐句或PS5實測。']
].map(([id,title,url,platform,detail])=>({id,title,url,platform,detail,accessDate:'2026-12-15'}));
const data={schemaVersion:1,dataVersion:'2026-12-15.2',specHash:createHash('sha256').update(spec).digest('hex'),acts,steps,trophies,trackers,sources};
await fs.mkdir(new URL('dist/',root),{recursive:true});
await fs.writeFile(new URL('dist/data.json',root),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({steps:steps.length,trophies:trophies.length,trackers:trackers.length}));
