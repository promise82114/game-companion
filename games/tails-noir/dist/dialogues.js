// 公開攻略的操作導航；中文為本站短意譯，不是遊戲官方譯文。
// frameSampled 只代表抽查該段畫面；authorIndex 只代表作者時碼／說明。
const cards=[];
function card(id,base,title,rows,{when='always',tc=[],text=['TA4'],video='V2',seconds=0,frameSampled=false,note=''}={}){
 cards.push({id,base,title,rows:rows.map((answer,i)=>({id:String(i+1).padStart(2,'0'),answer})),when,tc,text,video,seconds,frameSampled,authorIndex:true,ps5Tested:false,note});
}
card('first-name','a1.04','初遇：姓名與感情分流',[
 '接納稱讚 → 依本步姓名卡介紹。',
 '首輪真名線：再次確認今晚也是 Howard → 問記者工作 → 禮貌告別。重試感情線：指出這是慣用搭訕 → 稱讚她機智 → 問調查記者身分 → 以全名友善告別。'
],{tc:[1],text:['SPEC','TA3','TA7'],seconds:718,note:'只有感情重試輪對 Renee 固定 Howard；其餘七點 Wallace。這是混名輪，不能同時算全假名。'});
card('trust','a2.01','公寓：建立合作',[
 '先確認沒有被跟蹤；談身體不適、權力與癖好，承認尚不明白但要振作。',
 '共同計畫？→ 問計畫內容 → 願意冒險 → 能做什麼 → 明確信任 → 接受搭檔 → 答應泡茶。',
 '泡茶選洛神花（Hibiscus）；心中評價她很酷，接續問她指的是誰。'
],{when:'trust',tc:[2],seconds:1768,frameSampled:true,note:'前段閒談會隨初遇回答改變；不要把調查書籍、訪客與照片的問句當作拒絕合作。信任與懷疑杯分輪。'});
card('doubt','a2.01','公寓：保留懷疑',[
 '確認未被跟蹤 → 沒心情玩笑 → 質疑她如何知道 → 繼續喝酒。',
 '何時成了共同計畫 → 不想知道 → 要求具體 → 遠離 Clarissa → 質疑拉攏 → 不欠她 → 指出自己正被找 → 保留答應 → 請主人泡茶。',
 '茶種自由；心中評價選不確定能否信任她。檢查 Not born yesterday 實際跳盃。'
],{when:'doubt',text:['TA4'],video:'V1',seconds:2030,note:'不要依影片退出重讀另一杯；本手冊用獨立輪次。'});
card('kettle','a2.02','水開後：坦白貨車與電話',[
 '拿壺、承認調查；貨車運肉 → 質疑推論跨度 → 請她解釋 → 跟蹤嗎 → 不知貨車離開夜店後去哪 → 問精確送貨地點。',
 '明天到 Gastown → 蹲點 → 肯定偵探思考 → 必須做 → 一起想辦法 → 打給 Odette → 有認識的人。',
 '依序完成母親、Odette、Anatoly 電話；告訴 Renee：Odette 是委託人，找到已死的丈夫、處理得尷尬；接受關心後告別。'
],{when:'tc',tc:[3],seconds:2073,frameSampled:true});
card('gastown-call','a2.03','限時窗口：電話與書店',[
 '貨車到前先打 Renee：自報 Howard、問她近況 → 只是想聽她聲音 → 感謝、稍後聯絡。',
 '電器行旁書店找 Poochie：問 Renee 作品、書名、年輕作家與評價；再問猿族、其他推薦與他在讀什麼，購買 Kill Me If You Can。',
 '完成後立刻買 Red Apple 煙交給 Den 外孩子；不要訓誡吸煙有害。'
],{when:'tc',tc:[4,5],seconds:2268});
card('louis-calm','a2.06','酒舖：兩次都安撫',[
 '貨車到後問新貨、買新箱貨 → 追問慌張、Clarissa 與貨源 → 說知道箱內是人肉。',
 '願意幫忙 → 不需獨自承擔 → 支持他 → 調查 Clarissa；拿鑰匙進庫房查箱，嗅包裝與肉。',
 '回店：願意相信 → 願意聽苦衷 → 問讓誰活著、箱子去向及來電者 → 承諾保密。',
 '安慰能撐過 → 拒絕牽連 → 問 Bajwa 送貨時間 → 接替 Joey 送雪茄 → 承諾不追溯到他。拿到雪茄再走。'
],{when:'calm',text:['TA4'],video:'V1',seconds:3375,note:'兩段態度不能一好一壞。不要選額外只提供 Howard 的自我介紹。'});
card('louis-harsh','a2.06','酒舖：兩次都施壓',[
 '問新口味 → 指出根本沒有新口味 → 表明私家偵探要談談。這裡不要沿用安撫線的新箱貨開場。',
 '問 Clarissa、是否見過、箱子貨源、財務與買主 → 拒絕酒賄 → 逼問箱內物 → 威脅傷害、折小指 → 警告別動。進庫房查箱。',
 '回店：拒絕被耍 → 威脅鼻子 → 牧者救不了 → 問人肉由來 → 斥責自欺 → 問勒索 → 逼說 → 指出弱點、洗腦。',
 '問箱子用途、交貨、女人聲音 → 暫放他 → 警告反省 → 問 Bajwa 時間 → 接替 Joey → 拿雪茄並警告小心。'
],{when:'harsh',text:['TA4','TA7'],video:'V1',seconds:2940,note:'影片首輪曾用退出重讀展示互斥杯；本站不採用該操作。'});
card('delivery-call','a2.07','離開酒舖先回報',[
 '打 Renee：找到地址 → Bajwa → 350 W Georgia St. → 雪茄送貨計畫。通話完才找 Anatoly 出發。'
],{when:'tc',tc:[6],seconds:2754});
card('minister-docs','a2.10','六份文件：各份讀完再分析',[
 '警務往來：Tanner 是警察首長 → 命令需高權限 → 頂尖生化學家 → 科學部長。',
 '研發報告：未分類基因、新生命；蛋白質不正常，研究不能被部長催促。',
 '宴會回函：好友也是部長；美食是人肉，月度聚會帶有古老儀式意味。手寫便條也要讀。',
 '簡報：健康安全報告遭操弄，高層已知情；不定罪有利 Clarissa。警務便條：有人受保護，失蹤案被壓下，警員畏懼部長。',
 '孩子給父親的信也讀完。收束：兩人合作 → 人肉 → 怪物 → 豁免 → Clarissa 可讓人消失 → West End → 別拖 → 科技、生化 → 秘密合作與權力 → 試著查 → 答門取餐。'
],{tc:[7],seconds:3301,note:'文件標題以英文介面為對照。此卡是論點導航；文件內的敘事文字仍需讀完。'});
card('drinks-common','a2.11','飲酒上半：支持搭檔',[
 '先給送餐吉澤 1 loon 小費。接受喝酒、選高杯，為 Renee 乾杯；表達從未如此活著、沒有她辦不到、此刻正是該在的地方。',
 '問寫作，聽創傷、階級與往事；同理情緒與未處理的痛苦，不要求變正常，表明相信兩人。',
 '說睡得不多 → 願意聽夢 → 問是否預言；接著只走下方本輪夢境卡。'
],{when:'tc',tc:[8],seconds:3301});
card('dream-doors','a2.11','首輪夢境：千扇門',[
 '童年房子 → 找房間的門 → 千扇門卻沒有要找的 → 陌生房間 → 憤怒。',
 '談母親：關係複雜、生活艱難 → 問如何面對 → 也許會試 → 想一想。',
 '她了解自己 → 仍感到連結 → 自己也有同感 → 問是否快樂 → 願意同行 → 閉眼。'
],{when:'firstDream',tc:[8],text:['TA4'],video:'V1',seconds:4670,note:'這是首輪文字／影片路線；不要中途插入重試輪的母親夢。'});
card('dream-mother','a2.11','重試夢境：尋找母親',[
 '童年房子 → 找母親 → 許多長得像她的陌生女子 → 母親聲音叫人安靜 → 那也算一種說法。',
 '談母親：關係複雜、生活艱難 → 問如何面對 → 也許會試 → 想一想。',
 '很高興自己在她心中 → 她也在自己心中 → 問是否快樂 → 希望一直如此 → 閉眼。'
],{when:'retryDream',tc:[8],text:['TA7'],video:'V1',seconds:12045,note:'重試線與 V2 作者說明一致；尚未逐句以 PS5 遊戲選單重現。'});
card('blanket','a2.11','離開前別漏蓋被',[
 '對話結束回到可操作畫面，先互動 Renee 替她蓋被（blanket），再去沙發睡；不要直接睡掉這一步。'
],{when:'tc',tc:[9],text:['TA4','TA7'],video:'V1',seconds:4880});
card('west-call','a2.12','西區起始電話',[
 '問何時開始用代號 → 已接近最後兩戶、狀況不佳 → 陌生人難信任 → 值得試、有好預感 → 給機會 → 我能處理 → 感謝後告別。'
],{when:'tc',tc:[10],seconds:3817});
card('henry-badge','a2.14','首輪 Henry：徽章長線',[
 '找 Leslie 的偵探 → 提議看徽章 → 先答幾問 → 獨自在家害怕嗎 → 誰知道 Leslie → 會盡力、保密 → 回問剛才想說什麼 → 稱讚他 → 問 Mai。',
 '水果謎題：問哪種水果 → Sparkle drops → 酸甜 → 長條紋 → Puckergrapes → 亮黃 → Fizzleboopers → 稱讚解謎。',
 '回到 Mai 全名、住哪、是否附近 → 謝謝 → 答應請她來訪 → 他值得徽章 → 交出徽章 → 稱讚照顧家人 → 告別。'
],{when:'badge',text:['TA4'],video:'V1',seconds:5175,note:'本輪 Howard；長線結尾會出現 Howard 告別。不要把整串複製進全 Wallace 輪。'});
card('henry-safe','a2.14','後續輪 Henry：徽章與不再自報真名的告別',[
 '找 Leslie 的偵探 → 提議看徽章 → 先答幾問 → 獨自在家怕嗎 → 不扯進 Mr. Floofo → 偵探站在大家這邊 → 問誰知道 Leslie、承諾盡力及保密 → 回問剛才的事 → 問 Mai。',
 '水果謎題：問哪種 → Sparkle drops → 酸甜 → 長條紋 → Puckergrapes → 亮黃 → Fizzleboopers → 稱讚 → 拉回 Mai 全名、住處、是否附近。',
 '感謝並答應請 Mai 探望 → 他值得看徽章 → 交徽章 → 只是亮亮的證件 → 希望如此，要留在學校（Stay in school）→ 鼓勵他（Attaboy）後結束；不接「只有你能照顧家人／叫我Howard」的另一串。',
 '回電話亭再找 Samson；V1 第三輪在這條路徑後，4:41:50 可見 Wallace Brotor 成就通知。這是影片的 Xbox 成功證據，非本次 PS5 跳盃。'
],{when:'shortHenry',text:['TA4','TA9'],video:'V1',seconds:16836,frameSampled:true,note:'使用V1第三輪4:40:36–4:41:12的實際演出，取代V2作者另行更正、原片未演出的14步短線。請依選項內容，不套用英文版序號。'});
card('mai-call','a2.15','Henry 後：進 Samson 前先電話',[
 '回報 Beverly → 保母 Mai 是 Leslie 的朋友 → Mai 有兄弟 → 可疑線索不能忽略 → 想像可改變現實 → 棋局第一步 → 校隊冠軍 → 相信、出發、告別。',
 '走車庫旁紅門找 Samson，依姓名卡自介；此刻檢查姓名杯。第三輪最短止點在這裡，不必繼續問 Mai。'
],{tc:[11],seconds:3930});
card('samson','a2.16','Samson：保護搭檔、離開後電話',[
 '查看照片、劍、魚缸，問 Mai；問誰在幫忙時保留姓名、不提 Renee。',
 '離開後打給 Renee：見過 Samson → 他的妹妹 Mai → 也在 The Bite → 第一位失蹤者 Rose Klimenko → 找母親 → 很快回來、先燒水 → 告別。'
],{when:'tc',tc:[12],seconds:4145});
card('florence-hope','a2.19','檔案讀全、給母親希望',[
 'secret、work 與每個子資料夾全部打開，逐檔閱讀，包含私密內容；不要只看主線檔。',
 '離房向 Florence 解釋 Rose 發現不該知道的事、有隱藏檔案；肯定抱負與敏感 → 相信她躲起來 → 安全後會回母親身邊 → 承諾盡力、安慰。'
],{text:['TA4','S5'],video:'V1',seconds:6095});
card('find-florence','a2.17','Gabriela：取得工廠位置',[
 '問 Florence、是否認識與去向 → 解釋在查失蹤女孩、Rose 是第一位 → 問是否朋友 → 理解大家的感受 → 表明想幫忙 → 感謝信任 → 工廠在哪 → 道謝。',
 'Samson 家左側巷道進工廠；蹲下穿過警衛區，操作閥門把守衛引向左邊，再往右找 Florence，告知正在找 Rose。'
],{text:['TA4','S5'],video:'V1',seconds:5730});
card('rose-analysis','a2.20','回公寓：線索逐層串起',[
 '先關心兩人是否安好；姑娘都在 The Bite、Rose 招募、替 Clarissa 蒐集敏感情報。',
 '客人兩類：富人被勒索（警察首長、科學城），窮人變肉（Jeremy）；Eddie Hung 與部長的 Project Artefact，研究基因、蛋白質。',
 '女孩可能逃城、Deo 協助；重試線額外展開「科學部長吃人」並表明親眼目睹，其他可討論線索也展開，最後才說暫無線索。'
],{when:'tc',tc:[13],seconds:4514,frameSampled:true,note:'TA 文字指南源自 V1，並非獨立實測來源；V2 為另一位作者。'});
card('mug-denial','a2.20','杯子與供詞分支',[
 '首輪用猿族年度杯／紅杯；感情重試用 Renee 杯。',
 'Clarissa 到來保持鎮定；否認搭檔，必須提供人名時選 Ellen Abramson，別交出 Renee。'
],{when:'tc',tc:[14],text:['TA4','S4','S8'],seconds:4720,note:'1:18:40 屬於 V2，並非 V1。V2 舊畫面仍用猿族杯；Renee 杯是後續社群補救回報，成功條件有矛盾，非已確認必要旗標。'});
card('artifact','a4.01','異物：心中想著她',[
 '內心選在公寓 → 不想孤單 → 想被觸摸 → 尋找她 → 想再感受一次 → 不想改變 → 再次存在。',
 '鏡子：看臉、眼、觸臉、認識自己、重新聚焦；到身體檢查時別漏嗅空氣、觸摸與聆聽腫瘤，再聚焦、離鏡。'
],{tc:[15],text:['TA6'],seconds:5500});
card('larry-protect','a4.02','Larry：取柴前與取柴後分兩次',[
 '初談感染與失去 Anatoly：必須警告 Renee；她是自己要保護的人。取柴時獨處輪不和其他居民談話。',
 '回帳篷：談幽默、他人戒心與麻煩；首輪說相信他、只信他和 Renee，重試說聽起來像 Renee。',
 '她是搭檔、可能有危險 → 她會小心、但會試著勸 → 沒她辦不到 → 恢復力氣後回去 → 之後如何 → 請示範 → 答應今晚談／無奈答應 → 明天離開。'
],{when:'tc',tc:[16,17],text:['TA6','TA8'],seconds:5710});
card('larry-find','a4.03','醒來：明確請 Larry 找人',[
 '叫醒 Larry，談安穩、睡眠、共同計畫與知道真相；解釋 Bloodworth、吃人、科學城、接觸異物。',
 '轉回追查 Renee → 她為何躲起來 → 年輕綠衣狐狸 → 準備決定 → 明確選找 Renee → 不會太久 → 問自己有沒有受邀 → 告別。',
 '若選單出現猜地點，重試方案採 Burning Park 的直覺；這是另一項社群成功回報，不當作每版本必出選項。'
],{when:'tc',tc:[18],text:['TA6','TA8','S4'],seconds:5710,note:'請求追查不能只停在描述外觀；要完成委託。Burning Park 未有 PS5 本次實測。'});
card('herbs','a4.03','告發輪：藥草、製茶與煙',[
 '找 Roger 談病情並主動幫忙，帶 Joshua：左側百里香 → 與 Deo 談園藝取鼠尾草 → 更左取金盞花。',
 '問 Joshua 父親知不知道他抽煙；回 Roger 明說森林抽煙，核對告發杯。三種草齊後，在 Roger 與帳篷間茶桌製茶交給 Roger。'
],{when:'snitch',text:['TA8','S5'],video:'V1',seconds:14485});
card('camp-dinner','a4.04','告發輪：推進晚餐',[
 '完成藥草與茶後和營地居民交談、休息；Roger 來邀晚餐時接受一起吃（Let’s eat）。不另向他透露 Larry 的事；隨後劇情進入追逐。'
],{when:'snitch',text:['TA8'],seconds:5710,note:'這是 V2 作者對感情重試的建議，取代舊摘要「晚餐時選協助 Larry」；後續追逐本身依演出前進。'});
card('eddie-kind','a3.03','Eddie：保留同理，不拿酸液',[
 '綁好後查看設備、顯微鏡、植物；問異物與部長文件，問 Clarissa、勒索，提夜店見面、可能認錯人及喜歡的女孩。',
 '部長關係 → 棋子也有用、也可能是騎士 → 不喜歡政客？→ 直接報告與保密命令。再問入行、穩定工作與照顧者，指出受利用。',
 '追問 Clarissa 得益與真假、別小看她；理解困境，問研究、異物及重構，提醒冷靜。不要威脅傷害、不要取酸液。'
],{when:'calm',text:['TA5'],video:'V1',seconds:6845});
card('eddie-cruel','a3.03','Eddie：威脅酸液後解綁',[
 '綁好並看三件物品；問異物 → 夜店說過 → 會傷害嗎／Clarissa → 不是夜店？→ 樓上 → Rose 檔案全知道 → 夜店女孩 → 拆穿謊言。',
 '問部長與秘密命令 → 警告別說謊 → 自己判斷 → 不是實話 → 威脅傷害 → 真話或痛苦 → 找尖物。',
 '取植物旁酸液 → 威脅潑臉 → 接受屈服 → 解綁、警告安靜 → 離開。不必真的潑酸。'
],{when:'harsh',text:['TA8'],video:'V1',seconds:13620});
card('pen','a4.06','取筆的真正窗口：在實驗台上',[
 '容器麻醉後醒在實驗台，Belle 靠近時主動交談；她俯身後筆掉到推床上，立刻互動拾取，然後才讓檢驗推進。',
 '不要等回到容器、看到書才找筆；那已不是這次掉筆的窗口。'
],{text:['TA6','TA8'],seconds:6650,note:'修正舊摘要「醒來立即取筆」可能誤認為在容器醒來。'});
card('air-letter','a4.07','爭取窗戶：兩種逃離方案都要做',[
 '拆繃帶、嗅聞、觸碰背面後收好。敲窗問檢驗結果 → 她也很難受 → 她不孤單 → 自己也背負重擔 → 快窒息 → 要新鮮空氣。',
 '窗開後找吉澤讀完來信；這段同理請求同樣用於強硬逃離輪，並不等於已選和平逃離。'
],{text:['TA6','TA8'],seconds:6650});
card('reply','a4.08','回信：表白並交出去',[
 '筆已取、信讀完：首輪用書中空白紙，重試不用空白紙而寫在來信背面。',
 '選感謝她 → 不後悔相識 → 明確表達愛（love）→ 把回信交給吉澤；不要選公事信或只道別。',
 '此處查看 PS5 True connection；19 段核對全勾不能代替跳盃。拾取落下羽毛。'
],{when:'tc',tc:[19],text:['TA6','TA8','S4'],video:'V1',seconds:15035,frameSampled:true,note:'已在V1 4:10:35看見感謝、無悔及表白選項，4:10:40看見True connection通知；這只支持該影片成功，不證明來信背面是必要條件。紙張重試方案來自社群回報。第一句不用跨版本序號。'});
card('escape-prep','a4.09','逃離前的餐點與最後一天',[
 '吉澤走後第一餐把奶油收入口袋，再吃其餘；繼續與 Belle 談話及檢驗，直到下一個逃離日。',
 '以書上署名問 Belle：書是 Bloodworth 給的；要求鑰匙／止痛藥，問真實的自己、被老闆利用、不知想要什麼、靠謊言維持、老闆切人賣肉與權力；體諒、盼有別的辦法、休息並道謝。',
 '最後敲門談已平靜、不責怪她、準備好了；等送魚飯 → 強行吃下 → 察覺嘴裡東西 → 留魚骨 → 放下食物。餐盤空後取走。',
 '把保存的繃帶在水槽浸濕；下方只走本輪指定逃離方式。'
],{text:['TA6','TA8','S5'],video:'V1',seconds:8615,frameSampled:true,note:'道具分不同日取得；不要拿到筆就立刻找最後一餐或假昏迷選項。'});
card('escape-peace','a4.09','和平逃離：假昏迷、溫和交談',[
 '在通風口選把濕繃帶塞入並確認；互動門與床，先想「可以假裝昏迷」，下一層確認假昏迷。',
 'Belle 入內後：請她停下 → 我們就是異物 → 沒有傷害 → 去找 Renee，她最重要。拿鑰匙後告別離開，檢查 Affirming flame。'
],{when:'calm',text:['TA6','S5'],video:'V1',seconds:8705,frameSampled:true,note:'V1 2:25:05–2:26:20實際演出堵通風口、假昏迷與和平交談，末尾出現Affirming flame。S5另述覆口鼻法，主線採已見影片的堵口法；必須搭配本輪Eddie友善。'});
card('escape-attack','a4.09','強硬逃離：堵通風口、潤滑門、擊昏',[
 '把濕繃帶塞進床上方通風口並確認。看門後到床邊先想「可以假裝昏迷」，下一層改選「另想辦法」，不能確認真正假昏迷。',
 '再互動門，想有何物可撬鎖 → 用羽管輕輕旋轉建立張力 → 推鎖栓直到找到卡住的一根 → 維持張力直到開鎖。不可選用力推每一根鎖栓。',
 '開鎖後選用奶油潤滑門軸，帶上餐盤再開門出去。',
 'Belle 應背對自己，選以餐盤擊昏並取鑰匙；若她已面向自己進入談話，不能當作擊昏成功。檢查 Cruel to be kind 後，第二輪可停。'
],{when:'harsh',text:['TA8','S5'],video:'V1',seconds:15220,frameSampled:true,note:'V1 4:13:40–4:14:25已見另想辦法、羽管／魚骨、奶油與擊昏選項；缺奶油、魚骨、羽毛或餐盤時先補道具。影片畫面不代替本次PS5跳盃。'});
export const dialogueCards=cards;
export function dialoguesFor(base,plan,run){
 const active={always:true,tc:plan.tc,trust:plan.trust,doubt:!plan.trust,calm:!plan.harsh,harsh:plan.harsh,firstDream:plan.tc&&run===1,retryDream:plan.tc&&run!==1,badge:run===1,shortHenry:run!==1,snitch:run!==1&&!plan.quiet};
 return cards.filter(c=>c.base===base&&active[c.when]).map(c=>({...c,rows:c.rows.map(r=>({...r,answer:c.id==='first-name'&&r.id==='02'?(plan.tc&&run!==1?'重試感情線：指出這是慣用搭訕 → 稱讚機智 → 問調查記者身分 → 用她全名友善告別。':'姓名線：確認本次仍是剛才給的名字 → 問記者工作 → 禮貌告別。'):r.answer,operationId:`tn.r${run}.${base}.op.${plan.variant}.d.${c.id}.${r.id}`}))}));
}
export const videoUrl=c=>`https://www.youtube.com/watch?v=${c.video==='V1'?'SYXpjCopjN0':'OvA2-wukA_Q'}&t=${c.seconds}s`;
