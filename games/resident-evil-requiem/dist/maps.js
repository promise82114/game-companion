import {rooms,allCollectibles} from './collectibles.js';

export const mapNames = [...new Set(Object.values(rooms).map(room=>room.map))];
export const mapKey = name => 'area-'+(mapNames.indexOf(name)+1);
export const markers = allCollectibles.filter(item=>item.room&&!item.id.startsWith('coin-insanity-chunk-')).map(item=>({
  collectibleId:item.id,nodeId:item.room,locationPrecision:'room',evidenceStatus:item.evidenceStatus
}));

// 只連出資料來源有指出通路的房間。其他節點獨立顯示。
export const edges = [
  ['hotel-lobby','hotel-office','從接待區穿過櫃檯','S2'],
  ['bar','gallery','穿過酒吧續走，沿走廊左轉','S2'],
  ['gallery','chairman','展覽廊往院長辦公室','S3'],
  ['east-lobby','exam','從大廳沿東翼走廊','S3'],
  ['exam','blood','由治療室側走廊到尾端','S2'],
  ['waiting','waiting-hall','進候診區東側走廊','S2'],
  ['blood','isolation','實驗室及候診室之間用二級腕帶','S2'],
  ['chunk-room','conference','從巨怪出現房間到相鄰會議室','S2'],
  ['care-office','records','從辦公室向右入資料室','S2'],
  ['care-office','kitchenette','從辦公室北出口入茶水間','S2'],
  ['security','cells','沿保全室外走廊到底','S2'],
  ['cells','workshop','走廊對端，使用聯結插頭','S2'],
  ['reception','testing','自接待下樓至採樣區','S2'],
  ['testing','private-lab','採樣區出口上樓，走下一道門','S2'],
  ['east-street','cafe','路口右轉後左手第一間店','S2'],
  ['gas','truck','加油站與公寓之間主路向東','S2'],
  ['gas','crane','加油站與公寓之間主路向西','S2'],
  ['crane','camp','放下吊臂形成捷徑','S2'],
  ['rpd','west-office','從大廳進存檔點旁門','S2'],
  ['cave-entry','cave-main','洞窟入口至下一個洞區','S2'],
  ['cave-main','cave-side','左側可折回支路','S2'],
  ['cave-main','cave-water','循主路至積水洞區','S2'],
  ['cave-water','cave-exit','循光往出口','S2'],
  ['ark-save','ark-hall','離開安全室直走，下樓前','S2'],
  ['monitor','anteroom','離開監控室，過綠門下樓','S2'],
  ['anteroom','repo05','轉角之後進貨櫃區','S2'],
  ['repo05','ark-ops','貨櫃區下一室，進門觸發警報','S2']
];
