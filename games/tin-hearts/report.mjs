import fs from 'node:fs/promises';
import {levels,checks,trophies} from './dist/data.js';
import {diagram} from './dist/diagrams.js';
const ops=l=>l.phases.flatMap(p=>p.operations||[]);
const all=levels.flatMap(ops),figures=all.filter(p=>diagram(p)).length;
const exit=l=>l.soldierApplicability==='na'?'N/A・敘事':l.n===37?'六名安全；劇情停時':l.variants?'舊1／新6':l.exitRule?'全隊＋自由兵回風磨；數字分母未讀取':l.n===49?'娃娃屋6/18':l.n===50?'娃娃屋12/18':l.n===51?'娃娃屋18/18':String(l.exitTarget);
const md=`# Tin Hearts 逐關來源覆蓋

2026-12-15（台灣）・1.0.0。由 node games/tin-hearts/report.mjs 產生。

52個導航單元均有文字：42個解謎型單元、10個敘事單元；${all.length}個可獨立勾選操作、${figures}張實際渲染的原創SVG。不是宣稱遊戲只有42個謎題或52個獨立關卡；序章與L49／50保留來源分組別名。

42個適用士兵檢查均有驗收要求；41個有數字目標，L23用來源明示的「普通隊伍與自由兵全部返回風磨」，尚無可讀數字分母。L37為六名安全後劇情停時，不要求不可能的入洞／書房六兵。

30座PS5本體獎盃（1／6／7／16）、18個原雞ID、1個新版L44額外位置、5種死亡與3種序章解法皆有定位。19個來源位置對應獎盃18隻需求；新版位置不代勾舊三雞。

「來源覆核」指文字、公開字幕、重點畫面及圖文關係的編輯查核。**PS5實玩驗收為0關**，不代表新玩家已實際走通或台灣版本必定跳盃。程式檢查也不能證明文字解答正確。

|導航單元／地標|操作|SVG|出口／本段目標|主要來源|
|---|---:|---:|---|---|
${levels.map(l=>`|L${l.n} ${l.displayName}|${ops(l).length}|${ops(l).filter(p=>diagram(p)).length}|${exit(l)}|${[...new Set(l.sourceIds)].join('、')}|`).join('\n')}

## 核對重點

- L44舊三層${ops(levels[43]).filter(p=>!p.id.includes('.normal.')).length}步、新單層${ops(levels[43]).filter(p=>p.id.includes('.normal.')).length}步；切換僅改顯示，不重編雞15／16／17或清除進度。官方Restart、PS5示範、舊三雞與新版雞來源分列。
- L51 ${ops(levels[50]).length}步：臥室／音樂室／餐廳／粉紅臥室／前廳分段；雞、樓梯、左右鼓分流、雙綠燈、隊尾出管後搬電球皆有操作時點。
- L4相片房主影片4名，早期TA文字5名；保留版本差異，不把較大分母當作可犧牲額度。L11為7、L15為9、L36為11，已有額外畫面證據。
- 外部原圖僅連結，所有圖解為本站抽象SVG；沒有打包影片、原圖或字幕。

詳細版本、來源、功能及測試範圍見 [IMPLEMENTATION.md](IMPLEMENTATION.md)。
`;
await fs.writeFile(new URL('./docs/COVERAGE.md',import.meta.url),md);
console.log(JSON.stringify({navigationUnits:levels.length,operations:all.length,diagrams:figures,trophies:trophies.length,checkPositions:checks.length}));
