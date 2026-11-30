// 發布格式只省略可無損還原的重複欄位；不改進度格式或內容 ID。
const annotationKeys=['verification','nameVerification','nameJaVerification','fieldVerification','recommendationBasis'];
export function compactEquipment(input){
 const data=JSON.parse(JSON.stringify(input)),defaults={};
 for(const key of annotationKeys){
  if(!data.weapons.every(w=>Object.hasOwn(w,key)))continue;
  const counts=new Map();for(const w of data.weapons){const text=JSON.stringify(w[key]),entry=counts.get(text)||{value:w[key],count:0};entry.count++;counts.set(text,entry);}
  const [text,best]=[...counts].sort((a,b)=>b[1].count-a[1].count)[0];if(best.count<2)continue;
  defaults[key]=best.value;for(const w of data.weapons)if(JSON.stringify(w[key])===text)delete w[key];
 }
 for(const w of data.weapons){if(!Object.hasOwn(w,'cost')||!Object.hasOwn(w,'price'))throw Error('裝備成本欄缺漏：'+w.id);if(JSON.stringify(w.cost)===JSON.stringify(w.price))delete w.cost;}
 if(JSON.stringify(data.appearance)===JSON.stringify(data.cosmetics))delete data.appearance;
 data._compact={version:1,weaponDefaults:defaults};return data;
}
export function expandEquipment(data){
 if(!Object.hasOwn(data,'_compact'))return data;
 if(data._compact.version!==1)throw Error('裝備發布格式不相容');
 const defaults=data._compact.weaponDefaults;
 for(const w of data.weapons){for(const [key,value]of Object.entries(defaults))if(!Object.hasOwn(w,key))w[key]=value;if(!Object.hasOwn(w,'cost'))w.cost=w.price;}
 if(!Object.hasOwn(data,'appearance'))data.appearance=data.cosmetics;
 delete data._compact;return data;
}
