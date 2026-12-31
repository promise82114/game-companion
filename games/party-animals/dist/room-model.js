import data from './catalog.js';

export const roomTeams=[
  ['waiting','待分隊'],['one','第 1 隊'],['two','第 2 隊'],['three','第 3 隊'],['four','第 4 隊']
];
export const selfId='room-player:self';
const settingPattern=/^room-player:(?:self|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/;
const defaultSelf={name:'我',attending:true,team:'waiting',obtained:{}};
const mapAchievements=new Set(data.maps.flatMap(map=>map.achievementIds));
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const normalizedName=name=>name.normalize('NFKC').toLocaleLowerCase();

export const isRoomPlayer=id=>settingPattern.test(id);
export const roomPlayer=(state,id)=>id===selfId&&!Object.hasOwn(state.settings,id)?defaultSelf:state.settings[id];
export const roomRoster=state=>[selfId,...Object.keys(state.settings).filter(id=>id!==selfId&&isRoomPlayer(id))]
  .map(id=>({...roomPlayer(state,id),id}));
export const roomObtained=(state,player,id)=>Boolean(player.id===selfId?state.achievements[id]?.obtained:player.obtained[id]);

export function validateRoom(state){
  const names=new Set();
  for(const [id,player] of [[selfId,roomPlayer(state,selfId)],...Object.entries(state.settings)
    .filter(([key])=>key!==selfId&&isRoomPlayer(key))]){
    if(!object(player)||typeof player.name!=='string'||!player.name.trim()||player.name!==player.name.trim()||
       player.name.length>32||(id===selfId&&player.name!==defaultSelf.name)||typeof player.attending!=='boolean'||
       !roomTeams.some(([team])=>team===player.team)||(!player.attending&&player.team!=='waiting')||
       !object(player.obtained)||Object.values(player.obtained).some(value=>typeof value!=='boolean')){
      throw Error('好友開房的名單、配隊或成就紀錄格式不符。');
    }
    const name=normalizedName(player.name);
    if(names.has(name))throw Error('好友名單已有同名暱稱，請用不同名稱辨識隊員。');
    names.add(name);
  }
}

export function addRoomPlayer(state,id,name){
  if(!isRoomPlayer(id)||id===selfId||Object.hasOwn(state.settings,id)) throw Error('無法加入這位玩家。');
  state.settings[id]={name:name.trim(),attending:true,team:'waiting',obtained:{}};
  validateRoom(state);
}

function updatePlayer(state,id,update){
  if(!isRoomPlayer(id)||!roomPlayer(state,id))throw Error('找不到這位玩家。');
  state.settings[id]={...roomPlayer(state,id),...update};
}

export function setRoomAttendance(state,id,attending){
  updatePlayer(state,id,attending?{attending}:{attending,team:'waiting'});
}

export function setRoomTeam(state,id,team){
  if(!isRoomPlayer(id)||!roomPlayer(state,id)?.attending)throw Error('請先將這位玩家加入本次開房。');
  if(!roomTeams.some(([value])=>value===team))throw Error('找不到這支隊伍。');
  updatePlayer(state,id,{team});
}

export function setRoomObtained(state,id,achievement,obtained){
  if(!isRoomPlayer(id)||!roomPlayer(state,id)?.attending)throw Error('請先將這位玩家加入本次開房。');
  if(!mapAchievements.has(achievement))throw Error('找不到這項地圖成就。');
  if(id===selfId)state.achievements[achievement]={...state.achievements[achievement],obtained};
  else updatePlayer(state,id,{obtained:{...roomPlayer(state,id).obtained,[achievement]:obtained}});
}
