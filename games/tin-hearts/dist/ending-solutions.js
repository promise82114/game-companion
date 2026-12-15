export function enrichEnding(levels,operations){
 const phase=(l,title)=>{const p={id:l.id+'.phase.1',number:1,title,action:'跟隨光線，完成本段演出後再前進。',expected:'下一段光線／房門出現。',timeControl:'不需使用遊戲內提示；讓對話與演出播放完。',fallback:'若門未開，返回光停留的位置等演出結束，不需重開全章。',checkIds:[],route:[],sourceIds:['video','ta6']};l.phases=[p];return p;};
 const rows={
 45:['離開地下室的對話','L44出口後上樓，等Lydia與Rose的對話結束；沿光離開，不需找新的兵箱。','跟隨演出進工廠回憶通道。','5:44:37'],
 46:['第一趟工廠通道','沿工廠隧道走到光線前，看完第一組工作場景。下一次通道出現後繼續前進。','這是回憶演出，沒有可滿員的鼠洞。','5:46:35'],
 47:['第二趟工廠通道','第二次穿同一段隧道，看場景改變；等光移動，回到通道繼續第三次。','場景再次轉換，第三次通道將有左支樓梯。','5:46:35'],
 48:['第三趟改走左階梯','第三次穿隧道不要一路走到底；在左側支路轉入樓梯，上到房屋主層。核對第三幕故事與提示盃，來源PS5可能早在L44結束登錄。','回到主樓層；不把工廠演出列為全員出口。','5:46:35'],
 49:['回家後進娃娃屋房','跟光看Rose與Violet回家，進娃娃屋所在房。等Albert說完話，才會開放下一批士兵操作。這一單元不另送六兵。','能操控壁爐兵箱時，改讀L50的第一批；來源把45–49合併為過場。','5:49:16']
 };
 for(const [n,row] of Object.entries(rows).filter(([n])=>n!=='49')){const l=levels[Number(n)-1];l.type='transition';l.soldierApplicability='na';l.sourceIds=['video','ta6','ta7'];l.exitTarget=null;l.exitNote='N/A：連續敘事單元，無獨立士兵出口；不增加全員分母。來源分段不同，45–49可連續讀完。';l.gaps=[];const p=l.phases[0]||phase(l,row[0]);p.title=row[0];p.action=row[1];p.expected=row[2];operations(p,[row]);l.videoPrecision='連續過場合併時間，不是每段獨立起點';l.sourceLabels.push('S5 45–49合併過場／TA 46–50合併過渡');}
 const first=levels[48];first.type='puzzle';first.soldierApplicability='applicable';first.exitTarget=6;first.videoTime='5:51:18';first.videoPrecision='S5合併在Level50片段；TA分為L49第一房';first.sourceLabels.push('TA L49／S5 Level50第一房');first.exitNote='娃娃屋第一批6/18；本導航單元只處理第一房，第二房續讀L50。';first.gaps=[];
 const l=levels[49],p=l.phases[0];l.landmarks='娃娃屋房第一批六名→相鄰房分出供能兵→電球移到門後機器；本導航單元把6/18補到12/18。';l.videoTime='5:53:25';l.exitTarget=12;l.exitNote='娃娃屋累計12/18：第一房6/18，第二房再送6到12/18。剩下六名在L51，不能在本關把18當成必須達到的數字。';l.sourceIds.push('video');l.gaps=['兩房路線已補，台灣PS5安裝build與跳盃未實機驗收。'];
 operations(p,[
  ['第一房先排箱梯與氣球','等回家演出結束，壁爐兵箱放行。沙發／木箱上紅稜柱讓士兵跳下爬梯，下一紅塊接氣球袋，再接第二段氣球到娃娃屋桌。','首隊能安全登娃娃屋桌，不從箱梯間墜落。','5:51:18'],
  ['第一批六名進娃娃屋','等隊尾跨完氣球段，再回收一紅塊到娃娃屋桌，把士兵轉進屋內。','娃娃屋計數6/18；接著跟光去相鄰兵箱房。','5:53:01',['S 壁爐第一兵箱','木箱紅塊 ↓ 梯 ↑ 氣球','第二氣球 → 桌','E 娃娃屋6/18']],
  ['第二房只分首兵向右','開第二房兵箱，月形／U塊與T塊先接鼓。第一兵離開分流點後立刻暫停，翻月形與T塊把餘隊困住，首兵獨自走右側鼓與炮，其餘保留直向椅坡路。','只有一兵在右側炮路，隊尾安全等候。','5:53:33'],
  ['炮擊椅旁直板成坡','鼓瞄炮按鈕，炮瞄椅旁直立板；首兵踩炮使木板倒成坡。落點三角塊接下一架，頂端U塊預先接後續鼓與氣球。','木板已倒，普通主隊將有椅上坡路；首兵繼續獨走供能。','5:54:29'],
  ['首兵走高架電管產電球','紅塊／固定塊讓首兵經鼓、木架與氣球，進末端電力管。確認新藍電球出現後再搬電，不能把首兵在半途獨走視為已供能。','出現可用能力手套搬移的電球。','5:55:20'],
  ['球放隔壁門後，開跨房橋','拿新電球，走到隔壁房門後右側機器供電。第二房三角塊接旋轉閘，月形塊接管與橋。先確認橋亮、主隊投影接椅上倒板、梯、閘與管，才解除困住。','普通隊伍能跨房回娃娃屋桌。','5:56:34',['S 首兵電力管','① 電球出現','② 搬到隔壁門後右機器','橋展開','③ 主隊椅坡／梯／閘／管']],
  ['第二批補到十二','主隊跨橋後，兩個出口轉向塊接娃娃屋。等末兵進屋，查看累計12/18；下一段才上二樓左臥室。','12/18，沒有因首兵分流供能就少送一個出口名額。','5:57:12']
 ]);
 const combined=p.operations;first.phases[0].action='壁爐第一兵箱經沙發箱、梯與氣球，把首批六名送進娃娃屋。影片把此房合併在Level50，文字攻略分為L49；本站保留原L49 ID。';operations(first.phases[0],combined.slice(0,2).map(x=>[x.title,x.action,x.expected,x.videoTime,x.route]));operations(p,combined.slice(2).map(x=>[x.title,x.action,x.expected,x.videoTime,x.route]));l.sourceLabels.push('TA L50／S5 Level50第二房');
 const e=levels[51];e.sourceIds.push('video');e.exitNote='N/A：尾聲與片尾沒有新的士兵出口。故事、低提示與片尾後獎盃要各自核對，完成娃娃屋不代表已全部跳盃。';
 operations(e.phases[0],[
  ['依光逐房看尾聲','娃娃屋完成後，依光逐房觀看演出，從粉紅臥室下樓，開前門回書房；劇情未播放完時先等光移動。','房間演出逐一結束，前門可再次選取。','6:20:11'],
  ['選前門、接受Helen的手','回書房演出後再選前門，跟光到白衣女士，選取她伸出的手，等片尾開始。','核對Parting Gift；本幕提示最多2的Enlightened亦在此後核對。','6:22:09'],
  ['看片尾後短片，再檢查三十盃','不要在片尾開始就退遊戲。讓名單播放到片尾後驚嚇盒短片，核對Machinations。回PS5清單逐一確認其餘29盃與白金；若低提示條件符合卻沒跳，先保留版本和存檔再查補救。','實際PSN三十盃獨立記錄；不由網站條件自動勾白金。','6:22:56']
 ]);e.gaps=[];
}
