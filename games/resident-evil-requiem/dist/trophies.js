const rows = `
tr-01|P|安魂曲|Requiem|其餘49座實際獲得，最後PSN跳盃|R1-23
tr-02|B|似曾相識|Déjà vu|Wrenwood 爆發事件|R1-02
tr-03|B|向黑暗下行|Descent Into Darkness|抵達療養院地下|R1-09
tr-04|B|漫漫長夜|It's Been a Long Night|到庭院|R1-10
tr-05|B|殘酷現實|A Harsh Reality|離開療養院|R1-12
tr-06|B|往下走嗎？|Going Down?|搭吊台落地|R1-14
tr-07|B|英雄歸來|The Hero Returns|抵達RPD|R1-16
tr-08|B|我也記得|I Remember That, Too|打倒Super Tyrant|R1-18
tr-09|B|保護傘的遺產|Umbrella's Legacy|找到ARK|R1-19
tr-10|B|最後任務|The Final Mission|探索ARK下層|R1-20
tr-11|B|希望與安魂曲|Hope and Requiem|選擇釋放Elpis通關|R1-22
tr-12|B|新手探員|Rookie Agent|Casual以上通關|R1-22
tr-13|B|新銳探員|Rising Agent|Standard Modern以上通關|R3-09
tr-14|S|堅毅探員|Resolute Agent|Standard Classic以上通關|R3-09
tr-15|G|傑出探員|Remarkable Agent|Insanity通關|R3-09
tr-16|B|眼不見為淨|Out of Sight, Out of Mind|Grace存物品進箱|R1-05
tr-17|B|老派存檔法|The Ol' Fashioned Way|用色帶在打字機存檔|R3-01
tr-18|B|有其母必有其女|Like Mother, Like Daughter|開鎖器打開抽屜|R1-06
tr-19|B|致命劑量|Fatal Dose|溶血注射器擊殺一殭屍|R1-06
tr-20|B|以科學之名！|Science!|分析解鎖製作配方|R1-06
tr-21|B|血液的力量|The Power of Blood|透過採血器製作物品|R1-06
tr-22|B|還要更多血！|Blood! More Blood!|使用300血液微量樣本|R1-06
tr-23|B|出動重火力|Bring Out the Big Guns|Requiem擊暈Girl|R1-12
tr-24|B|狩獵開始|The Hunt Begins|摧毀1浣熊|R1-04
tr-25|B|無懈可擊|Untouchable|招架敵人攻擊|R1-08
tr-26|B|能借我一下嗎？|Can I Borrow This?|投擲敵人掉落武器|R1-04
tr-27|B|斧起斧落|Chop Chop|斧頭終結3隻殭屍|R1-08
tr-28|B|購物療法|Retail Therapy|補給箱購物|R1-13
tr-29|B|量身改裝|Tailor Made|升級武器|R1-08
tr-30|B|公路怒火|Road Rage|高速路阻止Victor一次攻擊|R1-15
tr-31|B|製作大師|Master Craftsman|Leon全部製作配方（9）|R1-13
tr-32|B|一發抵三發|Bang For Your Buck|一發Requiem擊殺至少3敵|R1-06
tr-33|B|舌頭呢？|Cat Got Your Tongue?|斧頭切斷Licker β2舌頭|R1-21
tr-34|B|上菜了！|Order Up!|擊敗療養院廚師|R1-05
tr-35|B|致命二重唱|Deadly Duet|擊敗兩名歌手|R1-07
tr-36|B|葛蕾斯與巨人|Grace and Goliath|Grace擊敗Chunk|R1-07
tr-37|B|內部糾紛|Internal Dispute|病房讓殭屍互攻|R1-06
tr-38|B|身經百戰|Seasoned Pro|累計消滅300敵人|R1-23
tr-39|B|今天不行，小苗！|Not Today, Buds!|9幼株|R1-18
tr-40|B|沒有安全的保險箱|No Safe is Safe|5保險箱|R1-20
tr-41|B|開箱有禮|Crate Expectations|3 BSAA箱|R1-13
tr-42|B|結案|Case Closed|75文件|R1-22
tr-43|B|你這小淘氣！|You Little Rascal!|25浣熊|R1-20
tr-44|S|高速狂魔|Speed Demon|4h內釋放Elpis通關|R2-11
tr-45|S|功勞歸功勞|Credit Where Credit Is Due|累計200,000 credits|R1-13
tr-46|S|嗜血|Bloodlust|採集5000血液微量樣本|R1-23
tr-47|S|模型狂熱|Model Mania|44模型全部觀看|R3-09
tr-48|S|館藏管理員|Curator|56概念美術全部觀看|R3-09
tr-49|G|滴藥不沾|Never Touch the Stuff|不使用草藥或醫療注射器通關|R2-11
tr-50|G|極簡主義者|Minimalist|Grace不使用血液採集器通關|R2-11`;

// 同一 Exophase PSN 清單的原文／繁中兩頁逐項對照。舊譯留供搜尋。
const psnNames = {
  'tr-01':'安魂曲',
  'tr-02':'似曾相識',
  'tr-03':'墮入黑暗',
  'tr-04':'夜長夢多',
  'tr-05':'絕望真相',
  'tr-06':'要下去嗎？',
  'tr-07':'英雄回歸',
  'tr-08':'我也記得這招',
  'tr-09':'保護傘的遺產',
  'tr-10':'最終任務',
  'tr-11':'希望與安魂曲',
  'tr-12':'菜鳥特務',
  'tr-13':'潛能特務',
  'tr-14':'堅定特務',
  'tr-15':'非凡特務',
  'tr-16':'眼不見為淨',
  'tr-17':'延續傳統',
  'tr-18':'有其母必有其女',
  'tr-19':'致命劑量',
  'tr-20':'這就是科學！',
  'tr-21':'血的力量',
  'tr-22':'還要更多血！',
  'tr-23':'大麻煩用大槍',
  'tr-24':'狩獵開始',
  'tr-25':'觸不可及',
  'tr-26':'借我用用',
  'tr-27':'手起斧落',
  'tr-28':'購物療法',
  'tr-29':'量身打造',
  'tr-30':'少擋路',
  'tr-31':'巧手工匠',
  'tr-32':'一舉數得',
  'tr-33':'說不出話來了？',
  'tr-34':'上菜！',
  'tr-35':'死亡二重唱',
  'tr-36':'葛蕾斯與歌利亞',
  'tr-37':'內鬨',
  'tr-38':'經驗老到',
  'tr-39':'抱歉了，小花蕊！',
  'tr-40':'妙手空空',
  'tr-41':'物資回收',
  'tr-42':'結案',
  'tr-43':'小頑皮鬼',
  'tr-44':'高速狂魔',
  'tr-45':'大客戶',
  'tr-46':'嗜血',
  'tr-47':'模型狂迷',
  'tr-48':'美術館管理員',
  'tr-49':'死撐達人三世',
  'tr-50':'簡約主義者',
};

export const trophies = rows.trim().split('\n').map(line => {
  const [id,grade,previousName,original,condition,stageId] = line.split('|');
  const name = psnNames[id];
  return {id,grade,name,original,condition,stageId,localizedName:{'zh-Hant':name},
    aliases:name===previousName?[]:[previousName],localizationStatus:'psn-zh-tw-mirror',sourceRefs:['S24','S1','S10']};
});
