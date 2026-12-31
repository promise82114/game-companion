import data from './catalog.js';
import {achievements} from './model.js';
import {roomObtained,roomRoster,roomTeams} from './room-model.js';
import {check,detailButton,h,link,name,refs,selected,title,viewSelect} from './views.js';

const mapOptions=data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn]);
const options=(items,value)=>items.map(([id,label])=>'<option value="'+h(id)+'"'+selected(id,value)+'>'+h(label)+'</option>').join('');

function teamBoard(players,missingByPlayer){
  return '<div class="room-board">'+roomTeams.map(([team,label])=>{
    const teammates=players.filter(player=>player.team===team);
    return '<section class="room-team" data-drop-team="'+team+'"><h3>'+label+
      ' <span class="meta">'+teammates.length+' 人</span></h3>'+
      (teammates.length?teammates.map(player=>
        '<div class="room-player" data-room-player="'+player.id+'"><div class="room-player-handle" draggable="true"><strong>'+h(player.name)+
        '</strong> <span class="meta">'+missingByPlayer.get(player.id)+' 項未勾</span></div>'+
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
  return '<article class="room-goal"><div class="room-goal-head"><h3>'+name(item)+'</h3>'+
    detailButton(item,open)+'</div><p>'+h(item.requirementZh)+'</p>'+
    '<p class="meta">'+h(item.modeConstraint)+' · 已勾 '+count+' / '+players.length+' 人</p>'+
    '<div class="room-checks" role="group" aria-label="'+h(item.nameZh)+'的玩家取得狀態">'+
    checks.map(player=>check(h(player.name),'room-achievements',player.id+'|'+item.id,roomObtained(state,player,item.id))).join('')+
    '</div><div class="room-goal-detail" id="detail-'+item.id+'"'+(open?'':' hidden')+'>'+
    (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+refs(item.sourceIds)+'</div></article>';
}

export function room(state,view){
  const roster=roomRoster(state);
  const players=roster.filter(player=>player.attending);
  const map=data.maps.find(item=>item.id===view.target)??data.maps[0];
  const goals=map.achievementIds.map(id=>achievements.get(id));
  const missingByPlayer=new Map(players.map(player=>[player.id,goals.filter(item=>!roomObtained(state,player,item.id)).length]));
  const playerId=players.some(player=>player.id===view.roomPlayer)?view.roomPlayer:'';
  const filtered=playerId?players.filter(player=>player.id===playerId):players;
  const rows=goals.map(item=>roomGoal(state,item,filtered,view)).join('');
  return title('room','先勾本次參與者，再選地圖、分隊與查缺項。玩家在遊戲內確認取得後，再勾選對應名字。')+
    '<section class="panel room-roster"><h2>參與者</h2>'+
    '<form class="controls room-add" data-form="room-player"><label for="room-name">隊員暱稱</label>'+
    '<input id="room-name" name="name" data-field="room-name" required maxlength="32" autocomplete="off">'+
    '<button type="submit">新增隊員</button></form>'+
    '<div class="room-checks" role="group" aria-label="本次參與者">'+
    roster.map(player=>check(h(player.name),'room-attendance',player.id,player.attending)).join('')+'</div></section>'+
    '<section class="room-session"><div class="toolbar">'+viewSelect('本場地圖','roomMap',mapOptions,map.id)+'</div>'+
    '<h2>目前配隊 <span class="meta">'+players.length+' 人參與</span></h2>'+
    '<p class="meta">拖曳隊員名稱到其他隊伍，或用隊員旁的選單移動。未勾數量依本場地圖計算。</p>'+
    teamBoard(players,missingByPlayer)+'</section>'+
    '<section class="room-goals"><h2>'+h(map.nameZh)+'的成就</h2>'+
    '<p class="warning">請依每項成就標示的模式遊玩。標為快速對戰的成就需在快速對戰解鎖。</p>'+
    '<div class="toolbar">'+viewSelect('玩家','roomPlayer',[['','全體參與者'],...players.map(player=>[player.id,player.name])],playerId)+
    viewSelect('取得狀態','status',[['open','只看未勾選'],['all','全部'],['done','只看已勾選']],view.status)+
    link('maps','查看這張地圖的賽前速查',map.id)+'</div>'+
    (rows||'<div class="panel"><p>'+(players.length?'目前沒有符合篩選的成就。':'先在參與者名單勾選本次玩家。')+
    '</p></div>')+'</section>';
}
