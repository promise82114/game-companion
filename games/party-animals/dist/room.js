import data from './catalog.js';
import {achievements} from './model.js';
import {classicWinsGuide,coordinationSource,roomGuides} from './room-guides.js';
import {roomObtained,roomRoster,roomTeams} from './room-model.js';
import {button,check,checked,detailButton,h,link,name,refs,selected,title,viewSelect} from './views.js';

const mapOptions=data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn]);
const options=(items,value)=>items.map(([id,label])=>'<option value="'+h(id)+'"'+selected(id,value)+'>'+h(label)+'</option>').join('');

function teamBoard(players,obtainedByPlayer,totalGoals){
  return '<div class="room-board">'+roomTeams.map(([team,label])=>{
    const teammates=players.filter(player=>player.team===team);
    return '<section class="room-team" data-drop-team="'+team+'"><h3>'+label+
      ' <span class="meta">'+teammates.length+' 人</span></h3>'+
      (teammates.length?teammates.map(player=>
        '<div class="room-player" data-room-player="'+player.id+'"><div class="room-player-handle" draggable="true"><strong>'+h(player.name)+
        '</strong> <span class="meta">已取得 '+obtainedByPlayer.get(player.id)+' / '+totalGoals+'</span></div>'+
        '<select aria-label="移動 '+h(player.name)+' 到隊伍" data-team="room" data-id="'+player.id+'">'+
        options(roomTeams,team)+'</select></div>').join(''):'<p class="meta room-team-empty">目前無人</p>')+
      '</section>';
  }).join('')+'</div>';
}

function roomGoal(state,item,players,view){
  const checks=players.filter(player=>{
    const done=roomObtained(state,player,item.id);
    return view.status==='all'||(view.status==='done'?done:!done);
  });
  if(!checks.length)return '';
  const open=view.openDetails.get(item.id)??false;
  const count=players.filter(player=>roomObtained(state,player,item.id)).length;
  const [roles,steps,floor]=roomGuides[item.id]??classicWinsGuide;
  return '<article class="room-goal"><div class="room-goal-head"><h3>'+name(item)+'</h3>'+
    '<p class="room-goal-condition">'+h(item.requirementZh)+'</p>'+
    '<p class="meta room-goal-mode">'+h(item.modeConstraint)+' · '+count+' / '+players.length+' 人已取得</p>'+
    detailButton(item,open,'多人解法')+'</div>'+
    '<div class="room-checks room-player-toggles" role="group" aria-label="'+h(item.nameZh)+'的玩家取得狀態">'+
    checks.map(player=>'<label class="room-player-toggle"><input type="checkbox" data-check="room-achievements" data-id="'+
      player.id+'|'+item.id+'"'+checked(roomObtained(state,player,item.id))+'><span>'+h(player.name)+'</span></label>').join('')+
    '</div><div class="room-goal-detail" id="detail-'+item.id+'"'+(open?'':' hidden')+'>'+
    '<p class="room-guide-roles"><strong>'+h(roles)+'</strong></p><p class="instruction-text">'+h(steps)+'</p>'+
    (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
    (floor?'<p class="meta">參考 <a href="'+h(coordinationSource)+'" target="_blank" rel="noopener noreferrer">巴哈姆特第 '+floor+' 樓舊版心得</a>，PS5 現版計數待核。</p>':'')+
    refs(item.sourceIds)+'</div></article>';
}

export function room(state,view){
  const roster=roomRoster(state);
  const players=roster.filter(player=>player.attending);
  const map=data.maps.find(item=>item.id===view.target)??data.maps[0];
  const goals=map.achievementIds.map(id=>achievements.get(id));
  const obtainedByPlayer=new Map(players.map(player=>[player.id,goals.filter(item=>roomObtained(state,player,item.id)).length]));
  const playerId=players.some(player=>player.id===view.roomPlayer)?view.roomPlayer:'';
  const filtered=playerId?players.filter(player=>player.id===playerId):players;
  const obtained=filtered.reduce((count,player)=>count+obtainedByPlayer.get(player.id),0);
  const total=goals.length*filtered.length;
  const rows=goals.map(item=>roomGoal(state,item,filtered,view)).join('');
  const empty=players.length
    ? view.status==='open'
      ? '<p>目前顯示的玩家已取得這張地圖的全部成就。</p>'+button('查看已取得','show-done')
      : '<p>目前顯示的玩家還沒有這張地圖的取得紀錄。</p>'
    : '<p>先在參與者名單勾選本次玩家。</p>';
  return title('room','選地圖、分隊與查缺項。遊戲內確認取得後勾選對應名字，紀錄會按玩家和地圖保存在此瀏覽器。')+
    '<section class="panel room-roster"><h2>參與者</h2>'+
    '<form class="controls room-add" data-form="room-player"><label for="room-name">隊員暱稱</label>'+
    '<input id="room-name" name="name" data-field="room-name" required maxlength="32" autocomplete="off">'+
    '<button type="submit">新增隊員</button></form>'+
    '<div class="room-checks" role="group" aria-label="本次參與者">'+
    roster.map(player=>check(h(player.name),'room-attendance',player.id,player.attending)).join('')+'</div></section>'+
    '<section class="room-session"><div class="toolbar">'+viewSelect('本場地圖','roomMap',mapOptions,map.id)+'</div>'+
    '<h2>目前配隊 <span class="meta">'+players.length+' 人參與</span></h2>'+
    '<p class="meta">拖曳隊員名稱到其他隊伍，或用選單移動。卡片顯示各玩家在本場地圖的取得數。</p>'+
    teamBoard(players,obtainedByPlayer,goals.length)+'</section>'+
    '<section class="room-goals"><h2>'+h(map.nameZh)+'的成就</h2>'+
    '<p class="warning">請依每項成就標示的模式遊玩。標為快速對戰的成就需在快速對戰解鎖。</p>'+
    '<div class="toolbar">'+viewSelect('玩家','roomPlayer',[['','全體參與者'],...players.map(player=>[player.id,player.name])],playerId)+
    viewSelect('取得狀態','status',[['all','全部'],['open','尚未取得'],['done','已取得']],view.status)+
    link('maps','查看這張地圖的賽前速查',map.id)+'</div>'+
    (filtered.length?'<p class="meta" id="room-map-progress">'+(playerId?h(filtered[0].name):'全體參與者')+
      ' · 本圖已取得 '+obtained+' / '+total+'（按玩家逐項計算）</p>':'')+
    (rows?'<div class="room-goal-list"><div class="room-goal-head room-goal-columns" aria-hidden="true">'+
      '<span>成就</span><span>取得條件</span><span>模式與進度</span><span>解法</span></div>'+rows+'</div>':
      '<div class="panel">'+empty+'</div>')+'</section>';
}
