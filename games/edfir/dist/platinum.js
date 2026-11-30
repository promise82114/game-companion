// 路線是閱讀導覽；所有勾選仍使用既有獎盃、武器與任務紀錄。
export const platinumStages=[
 ['start','先確認白金範圍'],['story','首輪 Easy＋順路收集'],['upgrade','通關後先補強'],
 ['unlocks','按缺項補難度解鎖'],['farm','集中刷取與購買'],['cleanup','線上與最後查漏']
];
export function platinumHtml({stage,progress,weapons,trophies,missions,escape,itemName,button,sourceLinks,trophyMini,check}){
 const at=Math.max(0,platinumStages.findIndex(([id])=>id===stage));
 const weapon=id=>{const w=weapons.find(w=>w.id===id);return w?`<a href="?view=weapons#weapon-${w.id}" data-weapon-link="${w.id}">${escape(itemName(w))}</a>`:'';};
 const trophy=ids=>`<div class="route-checks">${ids.map(id=>trophyMini(trophies.find(t=>t.id===id))).join('')}</div>`;
 const aa=weapons.filter(w=>w.platinumRequired&&w.unlock.kind==='enemy-kills');
 const missing=weapons.filter(w=>w.platinumRequired&&!progress.weapons[w.id]?.unlocked&&!progress.weapons[w.id]?.purchased);
 const unlockTable=['Normal','Hard','Hardest'].map(d=>{const rows=missions.map(m=>({m,ws:missing.filter(w=>w.unlock.kind==='mission'&&w.unlock.missionId===m.id&&w.unlock.reportedDifficulty===d)})).filter(r=>r.ws.length);return `<details class="unlock-group route-evidence" id="route-unlocks-${d}"><summary>${d}：${rows.length} 關仍有未確認解鎖武器</summary><div class="route-table"><table><thead><tr><th>關卡</th><th>本體武器缺項</th></tr></thead><tbody>${rows.map(({m,ws})=>`<tr><td>${button('roadmap','M'+String(m.number).padStart(2,'0'),m.id)}</td><td>${ws.map(w=>weapon(w.id)).join('、')}</td></tr>`).join('')||'<tr><td colspan="2">本站武器已無此難度的未確認解鎖；仍須核對遊戲道具與外觀。</td></tr>'}</tbody></table></div></details>`;}).join('');
 const bodies=[
 `<p class="route-lead">先用 Easy 完成 M01–M52，沿途拿 Drone、輪換裝備累積獎盃；通關後先補強，再按商店缺項補難度與擊殺，最後集中購買。</p>
 <div class="warning"><strong>不用把 52 關 Disaster 全破。</strong><p>難度盃只要求線上 Hardest 一關、線上 Disaster 一關、離線 Disaster 一關。但全武器、全道具與全外觀仍要補解鎖並實際取得，不能只打三關高難度就收工。</p></div>
 <ul><li><strong>Easy 首輪：</strong>先開全關、裝甲與後續路線；Normal 不是另一個必掃周目。</li><li><strong>Hard／Hardest：</strong>目前逐關獎勵表每關都有對應獎勵，預期會廣泛重打；先看缺項再安排，不預設只挑少數關。</li><li><strong>Disaster：</strong>處理兩個模式的獎盃與需要的刷取即可；額外挑戰留給自己想玩。</li><li><strong>線上先確認：</strong>Mercenary 有對戰／稱號需求，先安排可配合玩家；現行服務可用性須自行進遊戲確認。</li></ul>
 ${button('overview','查看我的白金進度')}${trophy(['t02','t08','t09','t10'])}${sourceLinks(['ps4-exophase','gamefaqs'])}`,
 `<p class="route-lead">主線以 Easy 推 M01–M52；先把能順路完成的事情一起做，不為了買齊每把槍停下來刷錢。</p>
 <ol><li><strong>每關順路拿一架 Drone：</strong>拾取後必須成功完成任務，結算確認才勾選。Practice 另有三架，高處等 Jet Lifter 可用再補。</li><li><strong>四種 PA-Gear 各完成 10 場：</strong>新裝甲開放後輪換；順便做翻滾、飛行、空中移動與護盾挑戰。本站不會從關卡勾選推算裝甲場次。</li><li><strong>武器分類各 100 殺：</strong>某類跳盃就換另一類，同時累積總 3,000 殺與敵種擊殺。保留一格能應付本關威脅，別為刷數硬帶不合適武器。</li><li><strong>卡關才繞路：</strong>M02 Normal 解鎖便宜的 ${weapon('weapon-aw-outrage')}；或累計 3／5 架 Drone 選購清群／控場武器。能順推就繼續。</li></ol>
 <div class="panel"><h3>可選升級：早期火力不足再做</h3><p>M02 Hard → 解鎖並購買 ${weapon('weapon-tf-anger-gd')} → M01 Hard → 解鎖並購買 ${weapon('weapon-aw-furious-2')} → 回 Easy 推主線。兩把各 48,000 Credits，另需 Gems；不穩或資金不足就暫緩。</p>${button('advice','查看開局小撇步','m02')}</div>
 <p class="warning">收集到 11 架 Drone 後可查看 Sonic Pile 先行量產型作遠射候選；解鎖不等於已持有。先保留養成資金。</p>${button('roadmap','開始 M01–M10','m01')}${button('drones','補 Drone')}${trophy(['t03','t04','t05','t06','t33','t38'])}${sourceLinks(['advice-recommended','ps4-exophase'])}`,
 `<p class="route-lead">一輪結束先盤點，補一組能穩定清場的裝備；不用立刻從 M01 再掃一輪 Normal。</p>
 <ol><li>確認 M52 結算、四種裝甲各 10 場與 55 架 Drone 缺項。Disaster 通關後開放，具體開放狀態以遊戲選單為準。</li><li>有能力就挑 M28 Hard，解鎖並購買 ${weapon('weapon-pt-linked-energy-blaster')}；後續能穩過 Hardest 再挑 M36，取得 ${weapon('weapon-pt-linked-super-blaster')}。先 B 級、後 A 級，不要求一開始直接跳最難。</li><li>先補輸出和生存，再利用重打收集缺漏、補分類 100 殺與 AA 敵種擊殺；收益暫時不夠就回自己能穩過的關。</li><li>準備好後往 Hard／Hardest 缺項前進；高難度關卡攻略在「52關 關卡內容」，這裡只決定先做什麼。</li></ol>
 <p class="warning">PT 連射武器不能裝填，射擊時無法移動；換槍可停止連射。帶回復與自救手段，不將定點爆發當作每關通用配裝。</p>${button('roadmap','M28 Hard 關卡內容','m28')}${button('roadmap','M36 Hardest 關卡內容','m36')}${button('advice','看配裝與刷取前置','m28')}${sourceLinks(['gamefaqs','advice-farming'])}`,
 `<p class="route-lead">下一輪以「商店還缺什麼」排程。先處理會補強火力的解鎖，再補其餘本體武器、道具和外觀。</p>
 <p>下方從既有圖鑑列出尚未確認解鎖／持有的武器，不以任務完成勾選推定已拿到獎勵。Normal 是圖鑑表列難度；逐關 Easy／Normal 共用獎勵可回關卡頁核對。</p>
 <p class="warning">Hard／Hardest 每關均有表列獎勵。本站尚未確認高難度是否一併解鎖全部較低難度獎勵，不預先保證可省掉 Hard；先檢查商店，再重打仍缺條件。道具／外觀目前為部分庫，武器缺項清空不表示這兩類完成。</p>${unlockTable}
 <h3>AA 隱藏武器：把敵種擊殺一起累積</h3><p>先在主線與補關累積，再針對不足敵種刷取。與「武器分類各 100 殺」不同；要擊倒指定敵種並成功結算，解鎖後仍要購買。低難度可作穩定刷取起點，先核對遊戲統計。</p>
 <p>優先候選：Storm Ants 2,500 隻 → AE-2030；Harvester 150 隻 → SQ-Curtain Call；Mystic Spider 200 隻 → MR-Super Missile: Galileo II（後期 M52 刷取候選）。不用先刷齊全部 AA 才繼續補關。</p>
 <details class="route-evidence" id="route-aa"><summary>本體 ${aa.length} 把敵種擊殺武器與共用持有勾選</summary><div class="route-table"><table><thead><tr><th>武器</th><th>解鎖條件</th><th>已持有</th></tr></thead><tbody>${aa.map(w=>`<tr><td>${weapon(w.id)}</td><td>${escape(w.unlockCondition)}</td><td>${check('data-weapon',w.id,progress.weapons[w.id]?.purchased,'已持有').replace('type="checkbox"','type="checkbox" data-key="purchased"')}</td></tr>`).join('')}</tbody></table></div></details>
 ${button('weapons','查武器解鎖與成本')}${button('equipment','查道具與外觀')}${sourceLinks(['gamefaqs'])}`,
 `<p class="route-lead">能穩定結算後才集中刷資源。先買一組能提高效率的裝備，再補所有本體收藏與 10,000 HP。</p>
 <ul><li><strong>前期短缺：</strong>重打熟悉的已開放關；M13 低難度可慢補藍／黃 Gems，不是最快 Credits 路線。</li><li><strong>紅 Gems：</strong>M35 Hardest 是後期候選；其 PT Super Blaster 配置須先完成 M36 Hardest 並購買武器。</li><li><strong>Credits＋黃 Gems：</strong>M46 Disaster，先備妥 PT 爆發裝備並熟悉運輸船弱點。</li><li><strong>藍 Gems：</strong>M47 Disaster，先準備高階非爆炸火力、回復與施工樓走法。</li><li><strong>純 Credits 後期候選：</strong>M52 Disaster，先累計 Mystic Spider 200 殺、購買 Galileo II；不是首輪完成後立刻能照抄的刷法。</li></ul>
 <p class="warning">先以自己的總耗時與結算實拿比較；重試、道具扣款及版本會影響收益。全武器需實際持有本體 312 款，DLC／特典不計；全道具與全外觀以遊戲商店查漏。</p>${button('advice','查看刷取步驟與限制','m46')}${button('resources','規劃採購與記錄收益')}${trophy(['t07','t08','t09','t10','t11','t12'])}${sourceLinks(['advice-farming','ps4-exophase'])}`,
 `<p class="route-lead">裝備成形後，補指定模式的難度盃，再核對 PSN 尚缺項目。這些可穿插前面階段，不必等全部刷完才約人。</p>
 <ul><li><strong>Online Campaign：</strong>Hardest 任意一關、Disaster 任意一關，各自成功結算。可先從熟悉的早期關挑選；來源未要求全 52 關或每種裝甲各打一遍。</li><li><strong>Offline Campaign：</strong>Disaster 任意一關。線上那一場不能代替離線；本站難度紀錄不區分模式，PSN 分別確認。</li><li><strong>Mercenary：</strong>參加對戰並取得 Ensign 稱號；先看遊戲內條件與可配合玩家，不用未核實固定勝場估算。</li><li><strong>救援與零星挑戰：</strong>補救援玩家 10 次、無傷、NPC 無撤退、零報酬、支援呼叫與載具被毀等。神祕機械位置仍待核實，從獎盃中心查看限制。</li><li><strong>收尾：</strong>55 架 Drone、本體 312 武器實際持有、全道具／外觀購買及 10,000 HP；最後逐項核對 PSN。</li></ul>
 <p class="warning">只求白金，不用補完每關 Disaster，也不用為網站所有難度格填滿而重打。保留尚缺裝備解鎖、資源刷取與三個難度盃需要的場次即可；DLC 全清也不是本體白金條件。</p>${button('roadmap','查看 M01 攻略與獎勵','m01')}${button('trophies','查看剩餘獎盃')}${trophy(['t31','t39','t40','t41','t42','t43'])}${sourceLinks(['ps4-exophase','multiplayer'])}`
 ];
 return `<p class="muted">先看目前階段的遊玩順序與提醒；需要敵人、打法或 Drone 位置時，再開「52關 關卡內容」。</p><label class="route-picker">目前閱讀階段<select id="platinum-stage">${platinumStages.map(([id,title],i)=>`<option value="${id}" ${i===at?'selected':''}>${i+1}. ${title}</option>`).join('')}</select></label><article class="platinum-stage" id="platinum-${platinumStages[at][0]}"><p class="eyebrow">白金遊玩路線 · ${at+1} / ${platinumStages.length}</p><h2>${platinumStages[at][1]}</h2>${bodies[at]}</article><nav class="actions route-next" aria-label="白金階段切換">${at?`<button data-stage="${platinumStages[at-1][0]}">上一階段</button>`:''}${at<platinumStages.length-1?`<button data-stage="${platinumStages[at+1][0]}">下一階段：${platinumStages[at+1][1]}</button>`:''}</nav>`;
}
