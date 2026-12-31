import data from './catalog.js';
import {achievements} from './model.js';
import {classicWinsGuide,coordinationSource,roomGuides} from './room-guides.js';
import {roomObtained,roomRoster,roomTeams} from './room-model.js';
import {button,check,checked,h,link,name,refs,selected,title,viewSelect} from './views.js';

const mapOptions=[['all','全部地圖'],...data.maps.map(map=>[map.id,map.nameZh+' / '+map.nameEn])];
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

function roomGoal(state,item,players,status){
  const checks=players.filter(player=>{
    const done=roomObtained(state,player,item.id);
    return status==='all'||(status==='done'?done:!done);
  });
  if(!checks.length)return '';
  const count=players.filter(player=>roomObtained(state,player,item.id)).length;
  const [roles,steps,floor]=roomGuides[item.id]??classicWinsGuide;
  return '<article class="room-goal" id="room-'+item.id+'"><div class="room-goal-head"><h4>'+name(item)+'</h4>'+
    '<p class="room-goal-condition">'+h(item.requirementZh)+'</p>'+
    '<p class="meta room-goal-mode">'+h(item.modeConstraint)+' · '+count+' / '+players.length+' 人已取得</p></div>'+
    '<div class="room-checks room-player-toggles" role="group" aria-label="'+h(item.nameZh)+'的玩家取得狀態">'+
    checks.map(player=>'<label class="room-player-toggle"><input type="checkbox" data-check="room-achievements" data-id="'+
      player.id+'|'+item.id+'"'+checked(roomObtained(state,player,item.id))+'><span>'+h(player.name)+'</span></label>').join('')+
    '</div><div class="room-goal-detail">'+
    '<p class="room-guide-roles"><strong>多人解法 · '+h(roles)+'</strong></p><p class="instruction-text">'+h(steps)+'</p>'+
    (item.methodZh?'<p class="instruction-text">'+h(item.methodZh)+'</p>':'')+
    (floor?'<p class="meta">參考 <a href="'+h(coordinationSource)+'" target="_blank" rel="noopener noreferrer">巴哈姆特第 '+floor+' 樓舊版心得</a>，PS5 現版計數待核。</p>':'')+
    refs(item.sourceIds)+'</div></article>';
}

function mapGoals(state,map,players,status){
  const rows=map.achievementIds.map(id=>roomGoal(state,achievements.get(id),players,status)).join('');
  if(!rows)return '';
  return '<section class="room-map-group"><h3>'+name(map)+'</h3>'+
    '<div class="room-goal-list"><div class="room-goal-head room-goal-columns" aria-hidden="true">'+
    '<span>成就</span><span>取得條件</span><span>模式與進度</span></div>'+rows+'</div></section>';
}

export function room(state,view){
  const roster=roomRoster(state);
  const players=roster.filter(player=>player.attending);
  const map=view.target==='all'?null:data.maps.find(item=>item.id===view.target)??data.maps[0];
  const maps=map?[map]:data.maps;
  const goalIds=maps.flatMap(item=>item.achievementIds);
  const obtainedByPlayer=new Map(players.map(player=>[player.id,goalIds.filter(id=>roomObtained(state,player,id)).length]));
  const obtained=players.reduce((count,player)=>count+obtainedByPlayer.get(player.id),0);
  const rows=maps.map(item=>mapGoals(state,item,players,view.status)).join('');
  const scope=map?'本圖':'全部地圖';
  const empty=players.length
    ? view.status==='open'
      ? '<p>參與者已取得所選地圖的全部成就。</p>'+button('查看已取得','show-done')
      : '<p>參與者還沒有在所選地圖的取得紀錄。</p>'
    : '<p>先在參與者名單勾選本次玩家。</p>';
  return title('room','先確認參與者並分隊，再選地圖查缺項。遊戲內確認取得後勾選對應名字，紀錄會按玩家和地圖保存在此瀏覽器。')+
    '<section class="panel room-roster"><h2>參與者</h2>'+
    '<form class="controls room-add" data-form="room-player"><label for="room-name">隊員暱稱</label>'+
    '<input id="room-name" name="name" data-field="room-name" required maxlength="32" autocomplete="off">'+
    '<button type="submit">新增隊員</button></form>'+
    '<div class="room-checks" role="group" aria-label="本次參與者">'+
    roster.map(player=>check(h(player.name),'room-attendance',player.id,player.attending)).join('')+'</div></section>'+
    '<section class="room-session">'+
    '<h2>目前配隊 <span class="meta">'+players.length+' 人參與</span></h2>'+
    '<p class="meta">拖曳隊員名稱到其他隊伍，或用選單移動。卡片顯示各玩家在所選地圖的取得數。</p>'+
    teamBoard(players,obtainedByPlayer,goalIds.length)+'</section>'+
    '<section class="room-mode"><h2>模式提醒</h2>'+
    '<p class="warning">請依每項成就標示的模式遊玩。標為快速對戰的成就需在快速對戰解鎖。</p>'+
    '</section><section class="room-goals"><h2>地圖成就</h2>'+
    '<div class="toolbar">'+viewSelect('選擇地圖','roomMap',mapOptions,map?.id??'all')+
    viewSelect('取得狀態','status',[['all','全部'],['open','尚未取得'],['done','已取得']],view.status)+
    link('maps',map?'查看這張地圖的賽前速查':'查看地圖與賽前速查',map?.id)+'</div>'+
    (players.length?'<p class="meta" id="room-map-progress">全體參與者 · '+scope+'已取得 '+obtained+' / '+
      goalIds.length*players.length+'（按玩家逐項計算）</p>':'')+
    (rows||'<div class="panel">'+empty+'</div>')+'</section>';
}
