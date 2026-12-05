// Book 1 lessons 9–12 and Book 2 lessons 1–12, adapted from 《學華語向前走》第一、二冊 © 僑務委員會 (OCAC, Taiwan), open licence.
LESSONS.push(
{
  id: 9, zh: "玩具在哪裡？", py: "wánjù zài nǎlǐ?", en: "Where are the toys?",
  goal: "Ask where things are; say on / under / inside / behind.",
  dialogue: [
    ["大文", "文文，我的玩具在哪裡？", "Wénwen, wǒ de wánjù zài nǎlǐ?", "Vivian, where are my toys?"],
    ["文文", "在桌子上面吧！", "zài zhuōzi shàngmiàn ba!", "Probably on the table!"],
    ["大文", "桌子上面、下面都沒有。", "zhuōzi shàngmiàn, xiàmiàn dōu méiyǒu.", "They're not on the table or under it."],
    ["文文", "你的房間裡面呢？", "nǐ de fángjiān lǐmiàn ne?", "What about in your room?"],
    ["大文", "也沒有。", "yě méiyǒu.", "Not there either."],
    ["文文", "你去沙發後面找一下。", "nǐ qù shāfā hòumiàn zhǎo yíxià.", "Go and have a look behind the sofa."]
  ],
  vocab: [
    "在|zài|to be at / in|東西 + 在 + place.",
    "哪裡|nǎlǐ|where|Taiwan says 哪裡; mainland often says 哪兒.",
    "上面|shàngmiàn|on top of|",
    "下面|xiàmiàn|under, below|",
    "裡面|lǐmiàn|inside|",
    "後面|hòumiàn|behind|",
    "前面|qiánmiàn|in front|",
    "桌子|zhuōzi|table|",
    "沙發|shāfā|sofa|",
    "房間|fángjiān|room|",
    "沒有|méiyǒu|not there; don't have|",
    "都|dōu|all, both|Goes before the verb.",
    "去|qù|to go|",
    "找|zhǎo|to look for|",
    "一下|yíxià|(do) quickly / a bit|Softens a verb: 看一下 = have a quick look."
  ],
  tw: [
    "在這裡|zài zhèlǐ|it's here|",
    "在那裡|zài nàlǐ|it's over there|",
    "廁所|cèsuǒ|toilet|廁所在哪裡？ — a must-know question in Taiwan.",
    "捷運站|jiéyùn zhàn|MRT station|",
    "找不到|zhǎo bú dào|can't find it|",
    "等一下|děng yíxià|wait a moment|Also means “later”."
  ],
  sentences: [
    "我|的|玩具|在|哪裡|？;wǒ de wánjù zài nǎlǐ?;Where are my toys?",
    "在|桌子|上面|吧|！;zài zhuōzi shàngmiàn ba!;Probably on the table!",
    "桌子|上面|、|下面|都|沒有|。;zhuōzi shàngmiàn, xiàmiàn dōu méiyǒu.;Not on or under the table.",
    "你|的|房間|裡面|呢|？;nǐ de fángjiān lǐmiàn ne?;What about in your room?",
    "你|去|沙發|後面|找|一下|。;nǐ qù shāfā hòumiàn zhǎo yíxià.;Go and look behind the sofa.",
    "牛奶|、|麵包|我|都|喜歡|。;niúnǎi, miànbāo wǒ dōu xǐhuān.;I like both milk and bread.",
    "*請問|，|廁所|在|哪裡|？;qǐngwèn, cèsuǒ zài nǎlǐ?;Excuse me, where's the toilet?",
    "*我|的|手機|找不到|。;wǒ de shǒujī zhǎo bú dào.;I can't find my phone."
  ],
  grammar: [
    { t: "Thing + 在 + 哪裡？", en: "“Where is …?” Answer with 在 + place + position word: 在桌子上面 (on the table).", ex: ["我的玩具在哪裡？", "在桌子上面。"] },
    { t: "Place + 上面 / 下面 / 裡面 / 後面", en: "Position words come AFTER the place in Chinese: table-top (桌子上面), sofa-behind (沙發後面).", ex: ["沙發後面", "房間裡面"] },
    { t: "都 = all / both", en: "List the things first, then 都 + verb.", ex: ["桌子上面、下面都沒有。"] },
    { t: "Verb + 一下", en: "Makes an action quick and casual: 找一下 (have a look), 等一下 (wait a sec).", ex: ["你去沙發後面找一下。"] }
  ],
  roleplay: [
    { npc: "你的手機在哪裡？;nǐ de shǒujī zài nǎlǐ?;Where's your phone?", expect: [["在"]], hint: "在桌子上面。;zài zhuōzi shàngmiàn.;On the table.", ok: "好！;hǎo!;OK!" },
    { npc: "（Ask where the toilet is）;;", expect: [["廁所"], ["哪裡"]], hint: "請問，廁所在哪裡？;qǐngwèn, cèsuǒ zài nǎlǐ?;Excuse me, where's the toilet?", ok: "在後面。;zài hòumiàn.;It's at the back." },
    { npc: "我的鑰匙找不到！;wǒ de yàoshi zhǎo bú dào!;I can't find my keys!", expect: [["找"], ["看"], ["在"]], hint: "你去沙發後面找一下。;nǐ qù shāfā hòumiàn zhǎo yíxià.;Have a look behind the sofa.", ok: "找到了！謝謝！;zhǎodào le! xièxie!;Found them! Thanks!" }
  ]
},
{
  id: 10, zh: "他們是誰？", py: "tāmen shì shéi?", en: "Who are they?",
  goal: "Talk about family in a photo; say left / right / middle and ages.",
  dialogue: [
    ["爸爸", "心美，來看看這張照片。", "Xīnměi, lái kànkan zhè zhāng zhàopiàn.", "May, come and look at this photo."],
    ["心美", "爸爸，他們是誰？", "bàba, tāmen shì shéi?", "Dad, who are they?"],
    ["爸爸", "中間是爺爺和奶奶。", "zhōngjiān shì yéye hàn nǎinai.", "In the middle are Grandpa and Grandma."],
    ["心美", "右邊這兩個人呢？", "yòubiān zhè liǎng ge rén ne?", "And these two people on the right?"],
    ["爸爸", "是你的姑姑和叔叔。", "shì nǐ de gūgu hàn shúshu.", "Your aunt and uncle."],
    ["心美", "左邊這個小孩是你，對不對？", "zuǒbiān zhè ge xiǎohái shì nǐ, duì bú duì?", "The kid on the left is you, right?"],
    ["爸爸", "是，那時候我五歲。", "shì, nà shíhòu wǒ wǔ suì.", "Yes, I was five then."]
  ],
  vocab: [
    "誰|shéi|who|Taiwan: shéi; also heard as shuí.",
    "這|zhè|this|",
    "張|zhāng|measure word for flat things|一張照片, 兩張紙.",
    "照片|zhàopiàn|photo|",
    "中間|zhōngjiān|in the middle|",
    "右邊|yòubiān|right side|",
    "左邊|zuǒbiān|left side|",
    "爺爺|yéye|grandpa (dad's dad)|",
    "奶奶|nǎinai|grandma (dad's mum)|",
    "姑姑|gūgu|aunt (dad's sister)|",
    "叔叔|shúshu|uncle (dad's younger brother)|Taiwan pronounces it shú-shu. Kids also call any man “叔叔”.",
    "小孩|xiǎohái|child|",
    "對不對|duì bú duì|right? / isn't it?|",
    "那時候|nà shíhòu|at that time|",
    "歲|suì|years old|我五歲 — no 是 needed."
  ],
  tw: [
    "你幾歲？|nǐ jǐ suì?|how old are you? (to kids)|To adults, asking age is less common; polite: 請問您多大？",
    "阿公|āgōng|grandpa (Taiwanese)|Very common in Taiwan, from Taiwanese Hokkien.",
    "阿嬤|āmà|grandma (Taiwanese)|",
    "拍照|pāi zhào|take a photo|",
    "自拍|zìpāi|selfie|",
    "長得很像|zhǎng de hěn xiàng|look very alike|"
  ],
  sentences: [
    "來|看看|這|張|照片|。;lái kànkan zhè zhāng zhàopiàn.;Come and look at this photo.",
    "爸爸|，|他們|是|誰|？;bàba, tāmen shì shéi?;Dad, who are they?",
    "中間|是|爺爺|和|奶奶|。;zhōngjiān shì yéye hàn nǎinai.;In the middle are Grandpa and Grandma.",
    "右邊|這|兩|個|人|呢|？;yòubiān zhè liǎng ge rén ne?;And the two people on the right?",
    "左邊|這|個|小孩|是|你|，|對不對|？;zuǒbiān zhè ge xiǎohái shì nǐ, duì bú duì?;The kid on the left is you, right?",
    "那時候|我|五|歲|。;nà shíhòu wǒ wǔ suì.;I was five then.",
    "*我們|一起|拍照|吧|！;wǒmen yìqǐ pāi zhào ba!;Let's take a photo together!",
    "*你|跟|你|媽媽|長得很像|。;nǐ gēn nǐ māma zhǎng de hěn xiàng.;You look a lot like your mum."
  ],
  grammar: [
    { t: "…是誰？", en: "“Who is / are …?” 誰 stays where the answer goes.", ex: ["他們是誰？", "他是我爸爸。"] },
    { t: "這 + measure word + noun", en: "“This …” needs a measure word: 這個人, 這張照片 (張 for flat things like photos and paper).", ex: ["這張照片", "這個小孩"] },
    { t: "左邊 / 右邊 / 中間", en: "Use them at the start to point things out: 左邊這個 = this one on the left.", ex: ["左邊這個小孩是你。"] },
    { t: "…，對不對？", en: "Tag question “…, right?” Answer 對 (yes) or 不對 (no).", ex: ["左邊這個小孩是你，對不對？"] }
  ],
  roleplay: [
    { npc: "他們是誰？;tāmen shì shéi?;Who are they? (showing a photo)", expect: [["是"]], hint: "他們是我爸爸和媽媽。;tāmen shì wǒ bàba hàn māma.;They're my dad and mum.", ok: "喔，好可愛！;ō, hǎo kě'ài!;Aww, cute!" },
    { npc: "左邊這個小孩是你，對不對？;zuǒbiān zhè ge xiǎohái shì nǐ, duì bú duì?;The kid on the left is you, right?", expect: [["對"], ["是"], ["不"]], hint: "對，那時候我五歲。;duì, nà shíhòu wǒ wǔ suì.;Yes, I was five then.", ok: "哈哈！;hāhā!;Haha!" },
    { npc: "我們一起拍照吧！;wǒmen yìqǐ pāi zhào ba!;Let's take a photo together!", expect: [["好"]], hint: "好啊！;hǎo a!;Sure!", ok: "一、二、三，笑！📸;yī, èr, sān, xiào!;One, two, three, smile!" }
  ]
},
{
  id: 11, zh: "你怎麼去學校？", py: "nǐ zěnme qù xuéxiào?", en: "How do you get to school?",
  goal: "Talk about transport: walk, drive, bus, bike; near and far.",
  dialogue: [
    ["心美", "東明，你平常怎麼去學校？", "Dōngmíng, nǐ píngcháng zěnme qù xuéxiào?", "Tony, how do you usually get to school?"],
    ["東明", "我坐校車，你呢？", "wǒ zuò xiàochē, nǐ ne?", "I take the school bus. You?"],
    ["心美", "我家很遠，媽媽開車送我去。", "wǒ jiā hěn yuǎn, māma kāi chē sòng wǒ qù.", "I live far away, so Mum drives me."],
    ["東明", "大文呢？", "Dàwén ne?", "What about Devin?"],
    ["大文", "我家很近，我走路去，可是我想騎自行車去。", "wǒ jiā hěn jìn, wǒ zǒulù qù, kěshì wǒ xiǎng qí zìxíngchē qù.", "I live close, so I walk — but I'd like to cycle."]
  ],
  vocab: [
    "平常|píngcháng|usually|",
    "怎麼|zěnme|how|怎麼去？ = how do you get there?",
    "學校|xuéxiào|school|",
    "坐|zuò|to sit; to take (transport)|坐校車, 坐公車.",
    "校車|xiàochē|school bus|",
    "遠|yuǎn|far|",
    "近|jìn|near|",
    "開車|kāi chē|to drive|",
    "送|sòng|to take someone; to give|",
    "走路|zǒulù|to walk|",
    "想|xiǎng|would like to; to think|",
    "騎|qí|to ride (bike, horse)|",
    "自行車|zìxíngchē|bicycle|In Taiwan people say 腳踏車."
  ],
  tw: [
    "腳踏車|jiǎotàchē|bicycle (Taiwan word)|Rent one with YouBike — 騎YouBike.",
    "機車|jīchē|scooter, motorbike|Taiwan's most common transport.",
    "捷運|jiéyùn|MRT, metro|搭捷運 dā jiéyùn = take the MRT.",
    "公車|gōngchē|city bus|",
    "高鐵|gāotiě|high-speed rail|",
    "計程車|jìchéngchē|taxi|",
    "上班|shàngbān|go to work|你怎麼去上班？"
  ],
  sentences: [
    "你|平常|怎麼|去|學校|？;nǐ píngcháng zěnme qù xuéxiào?;How do you usually get to school?",
    "我|坐|校車|，|你|呢|？;wǒ zuò xiàochē, nǐ ne?;I take the school bus. You?",
    "我|家|很|遠|，|媽媽|開車|送|我|去|。;wǒ jiā hěn yuǎn, māma kāi chē sòng wǒ qù.;I live far away, so Mum drives me.",
    "我|家|很|近|，|我|走路|去|。;wǒ jiā hěn jìn, wǒ zǒulù qù.;I live close, so I walk.",
    "我|想|騎|自行車|去|。;wǒ xiǎng qí zìxíngchē qù.;I'd like to cycle there.",
    "*你|怎麼|去|上班|？;nǐ zěnme qù shàngbān?;How do you get to work?",
    "*我|搭|捷運|去|上班|。;wǒ dā jiéyùn qù shàngbān.;I take the MRT to work.",
    "*我們|騎|腳踏車|去|吧|！;wǒmen qí jiǎotàchē qù ba!;Let's go by bike!"
  ],
  grammar: [
    { t: "怎麼 + 去？", en: "“How do you get there?” Answer with transport BEFORE 去: 坐校車去, 走路去, 開車去.", ex: ["你平常怎麼去學校？", "我走路去。"] },
    { t: "坐 / 騎 / 開", en: "坐 for things you sit in as a passenger (bus, train), 騎 for things you straddle (bike, scooter), 開 for driving.", ex: ["坐校車", "騎自行車", "開車"] },
    { t: "想 + verb", en: "“Would like to …” — softer than 要 (want).", ex: ["我想騎自行車去。"] }
  ],
  roleplay: [
    { npc: "你怎麼去上班？;nǐ zěnme qù shàngbān?;How do you get to work?", expect: [["去"], ["坐"], ["開車"], ["走路"], ["騎"], ["搭"]], hint: "我開車去。/ 我搭捷運去。;wǒ kāi chē qù. / wǒ dā jiéyùn qù.;I drive. / I take the MRT.", ok: "喔，好方便！;ō, hǎo fāngbiàn!;Oh, that's convenient!" },
    { npc: "你家遠不遠？;nǐ jiā yuǎn bù yuǎn?;Is your home far?", expect: [["遠"], ["近"]], hint: "我家很近。;wǒ jiā hěn jìn.;My home is close.", ok: "真好！;zhēn hǎo!;Lucky you!" },
    { npc: "週末我們騎腳踏車去河邊，好不好？;zhōumò wǒmen qí jiǎotàchē qù hébiān, hǎo bù hǎo?;Shall we cycle to the riverside at the weekend?", expect: [["好"]], hint: "好啊！;hǎo a!;Sure!", ok: "太好了！🚲;tài hǎo le!;Great!" }
  ]
},
{
  id: 12, zh: "陳太太在家嗎？", py: "Chén tàitai zài jiā ma?", en: "Is Mrs Chen at home?",
  goal: "Answer the phone, ask for someone politely, give your surname.",
  dialogue: [
    ["心美", "喂，你好。", "wéi, nǐ hǎo.", "Hello?"],
    ["林阿姨", "你好，請問陳太太在家嗎？", "nǐ hǎo, qǐngwèn Chén tàitai zài jiā ma?", "Hello, may I ask if Mrs Chen is at home?"],
    ["心美", "我媽媽不在家，請問您是誰？", "wǒ māma bú zài jiā, qǐngwèn nín shì shéi?", "My mum isn't home. May I ask who's calling?"],
    ["林阿姨", "我是你媽媽的朋友，我姓林。", "wǒ shì nǐ māma de péngyǒu, wǒ xìng Lín.", "I'm your mum's friend. My surname is Lin."],
    ["心美", "林阿姨好，請您打她的手機。", "Lín āyí hǎo, qǐng nín dǎ tā de shǒujī.", "Hello Auntie Lin, please call her mobile."],
    ["林阿姨", "好，謝謝，再見。", "hǎo, xièxie, zàijiàn.", "OK, thanks. Bye."],
    ["心美", "林阿姨，再見。", "Lín āyí, zàijiàn.", "Bye, Auntie Lin."]
  ],
  vocab: [
    "喂|wéi|hello (on the phone)|Often said wéi or wèi.",
    "請問|qǐngwèn|excuse me, may I ask|",
    "太太|tàitai|Mrs; wife|陳太太 = Mrs Chen.",
    "在家|zài jiā|be at home|",
    "嗎|ma|yes/no question marker|",
    "您|nín|you (polite)|For older people and strangers.",
    "朋友|péngyǒu|friend|",
    "姓|xìng|surname; to be surnamed|",
    "阿姨|āyí|auntie|Kids call mum's friends 阿姨.",
    "打|dǎ|to call (a phone)|打電話 = make a call.",
    "手機|shǒujī|mobile phone|",
    "謝謝|xièxie|thank you|",
    "再見|zàijiàn|goodbye|"
  ],
  tw: [
    "打電話|dǎ diànhuà|make a phone call|",
    "LINE我|LINE wǒ|message me on LINE|LINE is Taiwan's WhatsApp.",
    "加LINE|jiā LINE|add on LINE|我們加LINE好不好？",
    "不好意思|bù hǎoyìsi|sorry / excuse me|The most useful polite phrase in Taiwan.",
    "沒關係|méi guānxi|no problem, that's OK|",
    "先生|xiānshēng|Mr; husband|陳先生 = Mr Chen."
  ],
  sentences: [
    "喂|，|你好|。;wéi, nǐ hǎo.;Hello? (on the phone)",
    "請問|陳|太太|在家|嗎|？;qǐngwèn Chén tàitai zài jiā ma?;May I ask if Mrs Chen is home?",
    "我|媽媽|不|在家|。;wǒ māma bú zài jiā.;My mum isn't home.",
    "請問|您|是|誰|？;qǐngwèn nín shì shéi?;May I ask who's calling?",
    "我|是|你|媽媽|的|朋友|，|我|姓|林|。;wǒ shì nǐ māma de péngyǒu, wǒ xìng Lín.;I'm your mum's friend, my surname is Lin.",
    "請|您|打|她|的|手機|。;qǐng nín dǎ tā de shǒujī.;Please call her mobile.",
    "*我們|加LINE|好不好|？;wǒmen jiā LINE hǎo bù hǎo?;Shall we add each other on LINE?",
    "*不好意思|，|我|聽不懂|。;bù hǎoyìsi, wǒ tīng bù dǒng.;Sorry, I don't understand."
  ],
  grammar: [
    { t: "請問…嗎？", en: "請問 at the start makes any question polite: “May I ask …?”", ex: ["請問陳太太在家嗎？"] },
    { t: "Person + 在 / 不在 + place", en: "在 also means “to be at”. 不在家 = not at home.", ex: ["我媽媽不在家。", "他在學校。"] },
    { t: "我姓… / 我叫…", en: "姓 gives your surname only; 叫 gives your name. Polite question: 您貴姓？", ex: ["我姓林。", "我姓李，我叫李大文。"] },
    { t: "你 vs 您", en: "您 is the polite “you” for elders, customers and strangers.", ex: ["請問您是誰？"] }
  ],
  roleplay: [
    { npc: "（Phone rings — answer it!）;;", expect: [["喂"], ["你好"]], hint: "喂，你好。;wéi, nǐ hǎo.;Hello?", ok: "你好！請問小美在嗎？;nǐ hǎo! qǐngwèn Xiǎoměi zài ma?;Hi! Is Xiaomei there?" },
    { npc: "請問您貴姓？;qǐngwèn nín guì xìng?;May I ask your surname?", expect: [["姓"], ["我叫"]], hint: "我姓 ___。;wǒ xìng ___.;My surname is ___.", ok: "好，謝謝您。;hǎo, xièxie nín.;OK, thank you." },
    { npc: "我們加LINE好不好？;wǒmen jiā LINE hǎo bù hǎo?;Shall we add each other on LINE?", expect: [["好"], ["可以"]], hint: "好啊！;hǎo a!;Sure!", ok: "掰掰！;bāi bāi!;Bye!" }
  ]
},
// ===================== BOOK 2 =====================
{
  id: 13, book: 2, num: 1, zh: "新同學", py: "xīn tóngxué", en: "New classmates",
  goal: "Introduce yourself: name, age, what you like most; welcome people.",
  dialogue: [
    ["老師", "今天，我們有兩個新同學，現在請他們介紹自己。", "jīntiān, wǒmen yǒu liǎng ge xīn tóngxué, xiànzài qǐng tāmen jièshào zìjǐ.", "Today we have two new classmates. Now let's ask them to introduce themselves."],
    ["友朋", "大家好，我叫方友朋，今年八歲，我最喜歡跟爸爸一起游泳。", "dàjiā hǎo, wǒ jiào Fāng Yǒupéng, jīnnián bā suì, wǒ zuì xǐhuān gēn bàba yìqǐ yóuyǒng.", "Hi everyone, I'm Joe Fang. I'm eight. I love swimming with my dad most of all."],
    ["張莉", "大家好，我叫張莉，今年七歲，我比較喜歡看書。", "dàjiā hǎo, wǒ jiào Zhāng Lì, jīnnián qī suì, wǒ bǐjiào xǐhuān kàn shū.", "Hi everyone, I'm Lily Zhang. I'm seven. I prefer reading."],
    ["大文", "你們好，我叫李大文。很高興認識你們！", "nǐmen hǎo, wǒ jiào Lǐ Dàwén. hěn gāoxìng rènshì nǐmen!", "Hi, I'm Devin Li. Nice to meet you!"],
    ["老師", "歡迎你們來中文學校學中文！", "huānyíng nǐmen lái zhōngwén xuéxiào xué zhōngwén!", "Welcome to Chinese school to learn Chinese!"]
  ],
  vocab: [
    "新|xīn|new|",
    "現在|xiànzài|now|",
    "介紹|jièshào|to introduce|",
    "自己|zìjǐ|oneself|",
    "大家|dàjiā|everyone|大家好 = hi everyone.",
    "今年|jīnnián|this year|",
    "最|zuì|most|最喜歡 = like best.",
    "跟|gēn|with|跟 A 一起 = together with A.",
    "游泳|yóuyǒng|to swim|",
    "比較|bǐjiào|rather, more|比較喜歡 = prefer.",
    "看書|kàn shū|to read|",
    "高興|gāoxìng|happy, glad|",
    "認識|rènshì|to get to know|",
    "歡迎|huānyíng|welcome|",
    "中文|zhōngwén|Chinese language|",
    "學|xué|to learn|"
  ],
  tw: [
    "自我介紹|zìwǒ jièshào|self-introduction|",
    "我來自英國|wǒ láizì Yīngguó|I'm from the UK|",
    "我是英國人|wǒ shì Yīngguó rén|I'm British|",
    "倫敦|Lúndūn|London|",
    "請多指教|qǐng duō zhǐjiào|please be kind to me (polite)|Said after introducing yourself in Taiwan.",
    "歡迎來臺灣|huānyíng lái Táiwān|welcome to Taiwan|"
  ],
  sentences: [
    "現在|請|他們|介紹|自己|。;xiànzài qǐng tāmen jièshào zìjǐ.;Now let's ask them to introduce themselves.",
    "大家好|，|我|叫|方友朋|。;dàjiā hǎo, wǒ jiào Fāng Yǒupéng.;Hi everyone, I'm Joe Fang.",
    "我|最|喜歡|跟|爸爸|一起|游泳|。;wǒ zuì xǐhuān gēn bàba yìqǐ yóuyǒng.;I love swimming with my dad most.",
    "我|比較|喜歡|看書|。;wǒ bǐjiào xǐhuān kàn shū.;I prefer reading.",
    "很|高興|認識|你們|！;hěn gāoxìng rènshì nǐmen!;Nice to meet you all!",
    "歡迎|你們|來|中文|學校|學|中文|！;huānyíng nǐmen lái zhōngwén xuéxiào xué zhōngwén!;Welcome to Chinese school!",
    "*我|是|英國人|，|請多指教|。;wǒ shì Yīngguó rén, qǐng duō zhǐjiào.;I'm British — nice to meet you all.",
    "*歡迎|來|臺灣|！;huānyíng lái Táiwān!;Welcome to Taiwan!"
  ],
  grammar: [
    { t: "最 + adjective / verb", en: "“The most …”: 最喜歡 = like best, 最好 = best.", ex: ["我最喜歡跟爸爸一起游泳。"] },
    { t: "A 跟 B 一起 + verb", en: "“A does … together with B.”", ex: ["我跟爸爸一起游泳。"] },
    { t: "比較 + verb / adjective", en: "“Rather / more” — a gentle way to say what you prefer.", ex: ["我比較喜歡看書。"] }
  ],
  roleplay: [
    { npc: "請你自我介紹一下。;qǐng nǐ zìwǒ jièshào yíxià.;Please introduce yourself.", expect: [["我叫"], ["我是"]], hint: "大家好，我叫 ___，我是英國人。;dàjiā hǎo, wǒ jiào ___, wǒ shì Yīngguó rén.;Hi everyone, I'm ___, I'm British.", ok: "歡迎歡迎！;huānyíng huānyíng!;Welcome!" },
    { npc: "你最喜歡做什麼？;nǐ zuì xǐhuān zuò shénme?;What do you like doing most?", expect: [["喜歡"]], hint: "我最喜歡游泳。;wǒ zuì xǐhuān yóuyǒng.;I like swimming most.", ok: "我也是！;wǒ yě shì!;Me too!" },
    { npc: "歡迎來臺灣！;huānyíng lái Táiwān!;Welcome to Taiwan!", expect: [["謝"], ["高興"]], hint: "謝謝！很高興認識你。;xièxie! hěn gāoxìng rènshì nǐ.;Thanks! Nice to meet you.", ok: "😊" }
  ]
},
{
  id: 14, book: 2, num: 2, zh: "我爸爸做生意", py: "wǒ bàba zuò shēngyì", en: "My dad runs a business",
  goal: "Talk about jobs and future plans; maternal grandparents.",
  dialogue: [
    ["大文", "張莉，照片裡面的人是誰？", "Zhāng Lì, zhàopiàn lǐmiàn de rén shì shéi?", "Lily, who are the people in the photo?"],
    ["張莉", "左邊是我外公，他以前是醫生，右邊是我外婆。", "zuǒbiān shì wǒ wàigōng, tā yǐqián shì yīshēng, yòubiān shì wǒ wàipó.", "On the left is my grandpa (mum's dad) — he used to be a doctor. On the right is my grandma."],
    ["大文", "你爸爸媽媽做什麼工作？", "nǐ bàba māma zuò shénme gōngzuò?", "What do your parents do?"],
    ["張莉", "我爸爸做生意，我媽媽幫他。你爸爸媽媽呢？", "wǒ bàba zuò shēngyì, wǒ māma bāng tā. nǐ bàba māma ne?", "My dad runs a business and my mum helps him. What about yours?"],
    ["大文", "我爸爸在電腦公司上班，我媽媽在銀行工作。你以後想做什麼？", "wǒ bàba zài diànnǎo gōngsī shàngbān, wǒ māma zài yínháng gōngzuò. nǐ yǐhòu xiǎng zuò shénme?", "My dad works at a computer company and my mum works at a bank. What do you want to do in the future?"],
    ["張莉", "我以後想跟爸爸一樣。", "wǒ yǐhòu xiǎng gēn bàba yíyàng.", "I want to be like my dad."]
  ],
  vocab: [
    "外公|wàigōng|grandpa (mum's dad)|",
    "外婆|wàipó|grandma (mum's mum)|",
    "以前|yǐqián|before, in the past|",
    "醫生|yīshēng|doctor|",
    "工作|gōngzuò|job; to work|",
    "做生意|zuò shēngyì|to run a business|",
    "幫|bāng|to help|",
    "電腦|diànnǎo|computer|",
    "公司|gōngsī|company|",
    "上班|shàngbān|to work (at an office)|",
    "銀行|yínháng|bank|",
    "以後|yǐhòu|in the future|",
    "一樣|yíyàng|the same|跟 A 一樣 = same as A."
  ],
  tw: [
    "老師|lǎoshī|teacher|",
    "工程師|gōngchéngshī|engineer|",
    "上班族|shàngbānzú|office worker|",
    "退休|tuìxiū|retired|",
    "自己開店|zìjǐ kāi diàn|run my own shop|",
    "你做哪一行？|nǐ zuò nǎ yì háng?|what line of work are you in?|"
  ],
  sentences: [
    "照片|裡面|的|人|是|誰|？;zhàopiàn lǐmiàn de rén shì shéi?;Who are the people in the photo?",
    "他|以前|是|醫生|。;tā yǐqián shì yīshēng.;He used to be a doctor.",
    "你|爸爸|媽媽|做|什麼|工作|？;nǐ bàba māma zuò shénme gōngzuò?;What do your parents do?",
    "我|爸爸|做生意|，|我|媽媽|幫|他|。;wǒ bàba zuò shēngyì, wǒ māma bāng tā.;My dad runs a business and my mum helps him.",
    "我|媽媽|在|銀行|工作|。;wǒ māma zài yínháng gōngzuò.;My mum works at a bank.",
    "我|以後|想|跟|爸爸|一樣|。;wǒ yǐhòu xiǎng gēn bàba yíyàng.;I want to be like my dad.",
    "*你|做|什麼|工作|？;nǐ zuò shénme gōngzuò?;What do you do for work?",
    "*我|是|工程師|。;wǒ shì gōngchéngshī.;I'm an engineer."
  ],
  grammar: [
    { t: "在 + place + 工作 / 上班", en: "Where you work: 在 + place comes BEFORE the verb.", ex: ["我媽媽在銀行工作。"] },
    { t: "以前 / 以後", en: "以前 = in the past, 以後 = in the future. Put them near the start.", ex: ["他以前是醫生。", "你以後想做什麼？"] },
    { t: "A 跟 B 一樣", en: "“A is the same as / like B.”", ex: ["我以後想跟爸爸一樣。"] },
    { t: "爺爺奶奶 vs 外公外婆", en: "Dad's parents = 爺爺、奶奶. Mum's parents = 外公、外婆 (外 = outside the father's family).", ex: ["左邊是我外公。"] }
  ],
  roleplay: [
    { npc: "你做什麼工作？;nǐ zuò shénme gōngzuò?;What do you do for work?", expect: [["是"], ["在"], ["工作"], ["上班"]], hint: "我是老師。/ 我在銀行工作。;wǒ shì lǎoshī. / wǒ zài yínháng gōngzuò.;I'm a teacher. / I work at a bank.", ok: "好厲害！;hǎo lìhài!;Impressive!" },
    { npc: "你爸爸媽媽呢？;nǐ bàba māma ne?;What about your parents?", expect: [["爸爸"], ["媽媽"], ["退休"]], hint: "我爸爸媽媽退休了。;wǒ bàba māma tuìxiū le.;My parents are retired.", ok: "真好！;zhēn hǎo!;Nice!" },
    { npc: "你以後想做什麼？;nǐ yǐhòu xiǎng zuò shénme?;What do you want to do in the future?", expect: [["想"]], hint: "我以後想住在臺灣。;wǒ yǐhòu xiǎng zhù zài Táiwān.;I'd like to live in Taiwan.", ok: "加油！;jiāyóu!;Go for it!" }
  ]
},
{
  id: 15, book: 2, num: 3, zh: "去超級市場", py: "qù chāojí shìchǎng", en: "Going to the supermarket",
  goal: "Shop for food; say what you want to buy; ask permission with 可以.",
  dialogue: [
    ["大文", "媽媽，你要去哪裡？", "māma, nǐ yào qù nǎlǐ?", "Mum, where are you going?"],
    ["媽媽", "我要去附近的超級市場買東西，你要跟我一起去嗎？", "wǒ yào qù fùjìn de chāojí shìchǎng mǎi dōngxi, nǐ yào gēn wǒ yìqǐ qù ma?", "I'm going to the supermarket nearby to do some shopping. Do you want to come with me?"],
    ["大文", "要，我想去買巧克力冰淇淋。你今天要買什麼？", "yào, wǒ xiǎng qù mǎi qiǎokèlì bīngqílín. nǐ jīntiān yào mǎi shénme?", "Yes! I want to buy chocolate ice cream. What are you buying today?"],
    ["媽媽", "我今天要買魚、牛肉、青菜，還要買米。", "wǒ jīntiān yào mǎi yú, niúròu, qīngcài, hái yào mǎi mǐ.", "Fish, beef, greens, and also rice."],
    ["大文", "我也可以買糖果嗎？", "wǒ yě kěyǐ mǎi tángguǒ ma?", "Can I buy sweets too?"],
    ["媽媽", "我們去看一下吧！", "wǒmen qù kàn yíxià ba!", "Let's go and have a look!"]
  ],
  vocab: [
    "要|yào|to want; going to|",
    "附近|fùjìn|nearby|",
    "超級市場|chāojí shìchǎng|supermarket|Usually shortened to 超市.",
    "買|mǎi|to buy|",
    "東西|dōngxi|things, stuff|買東西 = go shopping.",
    "巧克力|qiǎokèlì|chocolate|",
    "冰淇淋|bīngqílín|ice cream|",
    "魚|yú|fish|",
    "牛肉|niúròu|beef|",
    "青菜|qīngcài|green vegetables|",
    "米|mǐ|rice (uncooked)|",
    "可以|kěyǐ|may, can|",
    "糖果|tángguǒ|sweets, candy|"
  ],
  tw: [
    "超市|chāoshì|supermarket|",
    "便利商店|biànlì shāngdiàn|convenience store|7-11 and FamilyMart are everywhere in Taiwan.",
    "多少錢？|duōshǎo qián?|how much is it?|",
    "太貴了|tài guì le|too expensive|",
    "要袋子嗎？|yào dàizi ma?|do you need a bag?|Bags cost extra in Taiwan.",
    "刷卡|shuā kǎ|pay by card|",
    "悠遊卡|yōuyóukǎ|EasyCard (transport card)|Also pays at convenience stores."
  ],
  sentences: [
    "媽媽|，|你|要|去|哪裡|？;māma, nǐ yào qù nǎlǐ?;Mum, where are you going?",
    "我|要|去|附近|的|超級市場|買|東西|。;wǒ yào qù fùjìn de chāojí shìchǎng mǎi dōngxi.;I'm going to the supermarket nearby to shop.",
    "你|要|跟|我|一起|去|嗎|？;nǐ yào gēn wǒ yìqǐ qù ma?;Do you want to come with me?",
    "我|想|去|買|巧克力|冰淇淋|。;wǒ xiǎng qù mǎi qiǎokèlì bīngqílín.;I want to buy chocolate ice cream.",
    "我|今天|要|買|魚|、|牛肉|、|青菜|，|還要|買|米|。;wǒ jīntiān yào mǎi yú, niúròu, qīngcài, hái yào mǎi mǐ.;Today I'm buying fish, beef, greens and rice.",
    "我|也|可以|買|糖果|嗎|？;wǒ yě kěyǐ mǎi tángguǒ ma?;Can I buy sweets too?",
    "*這個|多少錢|？;zhè ge duōshǎo qián?;How much is this?",
    "*我|可以|刷卡|嗎|？;wǒ kěyǐ shuā kǎ ma?;Can I pay by card?"
  ],
  grammar: [
    { t: "要 + verb", en: "“Going to / want to …”: 我要去超市 = I'm going to the supermarket.", ex: ["你要去哪裡？"] },
    { t: "去 + place + 做 something", en: "Chinese strings actions in order: go to the supermarket, buy things.", ex: ["我要去超級市場買東西。"] },
    { t: "可以…嗎？", en: "Ask permission: “May I …?” Answer 可以 (yes) or 不可以 (no).", ex: ["我也可以買糖果嗎？"] },
    { t: "Place + 的 + noun", en: "附近的超級市場 = the supermarket nearby. The describing part comes first.", ex: ["附近的超級市場"] }
  ],
  roleplay: [
    { npc: "歡迎光臨！你要買什麼？;huānyíng guānglín! nǐ yào mǎi shénme?;Welcome! What would you like?", expect: [["要"], ["買"]], hint: "我要買水果。;wǒ yào mǎi shuǐguǒ.;I'd like some fruit.", ok: "好的！;hǎo de!;Sure!" },
    { npc: "還要別的嗎？;hái yào bié de ma?;Anything else?", expect: [["要"], ["不用"], ["沒有"]], hint: "不用了，謝謝。這個多少錢？;bú yòng le, xièxie. zhè ge duōshǎo qián?;No thanks. How much is it?", ok: "一百塊。;yìbǎi kuài.;100 dollars." },
    { npc: "要袋子嗎？;yào dàizi ma?;Do you need a bag?", expect: [["要"], ["不用"]], hint: "不用，謝謝。;bú yòng, xièxie.;No, thanks.", ok: "謝謝光臨！;xièxie guānglín!;Thanks for coming!" }
  ]
},
{
  id: 16, book: 2, num: 4, zh: "我想吃漢堡", py: "wǒ xiǎng chī hànbǎo", en: "I want a hamburger",
  goal: "Say what food you fancy; first … then …; already; hungry.",
  dialogue: [
    ["文文", "我想吃漢堡跟薯條，我們可不可以出去吃？", "wǒ xiǎng chī hànbǎo gēn shǔtiáo, wǒmen kě bù kěyǐ chūqù chī?", "I want a burger and chips. Can we eat out?"],
    ["媽媽", "今天先在家吃，週末再出去吃吧！今天晚餐想吃什麼？", "jīntiān xiān zài jiā chī, zhōumò zài chūqù chī ba! jīntiān wǎncān xiǎng chī shénme?", "Let's eat at home today and go out at the weekend. What do you want for dinner tonight?"],
    ["大文", "我想吃麵。文文，你呢？", "wǒ xiǎng chī miàn. Wénwen, nǐ ne?", "I'd like noodles. Vivian, what about you?"],
    ["文文", "我想吃蛋炒飯，有湯嗎？", "wǒ xiǎng chī dàn chǎofàn, yǒu tāng ma?", "I'd like egg fried rice. Is there soup?"],
    ["媽媽", "我已經做了玉米湯。", "wǒ yǐjīng zuò le yùmǐ tāng.", "I've already made corn soup."],
    ["大文", "媽，我現在很餓，想快點吃晚飯，好嗎？", "mā, wǒ xiànzài hěn è, xiǎng kuài diǎn chī wǎnfàn, hǎo ma?", "Mum, I'm starving now. Can we have dinner soon?"]
  ],
  vocab: [
    "漢堡|hànbǎo|hamburger|",
    "薯條|shǔtiáo|chips, fries|",
    "出去|chūqù|to go out|",
    "先|xiān|first|先…再… = first … then ….",
    "再|zài|then; again|",
    "週末|zhōumò|weekend|",
    "晚餐|wǎncān|dinner|",
    "麵|miàn|noodles|",
    "蛋炒飯|dàn chǎofàn|egg fried rice|",
    "湯|tāng|soup|",
    "已經|yǐjīng|already|",
    "了|le|(completed action)|做了 = made.",
    "玉米|yùmǐ|corn|",
    "餓|è|hungry|",
    "快點|kuài diǎn|quickly, hurry|"
  ],
  tw: [
    "牛肉麵|niúròu miàn|beef noodle soup|Taiwan's signature dish.",
    "滷肉飯|lǔròu fàn|braised pork rice|",
    "小籠包|xiǎolóngbāo|soup dumplings|",
    "好吃|hǎochī|delicious|超好吃！",
    "我吃飽了|wǒ chī bǎo le|I'm full|",
    "不要辣|bú yào là|not spicy, please|微辣 wēi là = mild."
  ],
  sentences: [
    "我|想|吃|漢堡|跟|薯條|。;wǒ xiǎng chī hànbǎo gēn shǔtiáo.;I want a burger and chips.",
    "我們|可不可以|出去|吃|？;wǒmen kě bù kěyǐ chūqù chī?;Can we eat out?",
    "今天|先|在|家|吃|，|週末|再|出去|吃|吧|！;jīntiān xiān zài jiā chī, zhōumò zài chūqù chī ba!;Eat at home today, go out at the weekend!",
    "今天|晚餐|想|吃|什麼|？;jīntiān wǎncān xiǎng chī shénme?;What do you want for dinner tonight?",
    "我|想|吃|蛋炒飯|，|有|湯|嗎|？;wǒ xiǎng chī dàn chǎofàn, yǒu tāng ma?;I'd like egg fried rice. Is there soup?",
    "我|已經|做|了|玉米|湯|。;wǒ yǐjīng zuò le yùmǐ tāng.;I've already made corn soup.",
    "我|現在|很|餓|。;wǒ xiànzài hěn è.;I'm really hungry now.",
    "*牛肉麵|超|好吃|！;niúròu miàn chāo hǎochī!;Beef noodles are super tasty!",
    "*我|吃飽了|。;wǒ chī bǎo le.;I'm full."
  ],
  grammar: [
    { t: "先…，再…", en: "“First …, then …” for the order of actions.", ex: ["今天先在家吃，週末再出去吃吧！"] },
    { t: "可不可以…？", en: "Another way to ask permission: verb–not–verb. Same as 可以…嗎？", ex: ["我們可不可以出去吃？"] },
    { t: "Verb + 了", en: "Shows an action is done: 做了 (made), 吃了 (ate). 已經 (already) often comes with it.", ex: ["我已經做了玉米湯。"] }
  ],
  roleplay: [
    { npc: "你餓不餓？;nǐ è bú è?;Are you hungry?", expect: [["餓"]], hint: "我很餓！;wǒ hěn è!;I'm starving!", ok: "那我們去吃飯吧！;nà wǒmen qù chī fàn ba!;Then let's go eat!" },
    { npc: "你想吃什麼？;nǐ xiǎng chī shénme?;What do you fancy?", expect: [["想吃"], ["吃"]], hint: "我想吃牛肉麵。;wǒ xiǎng chī niúròu miàn.;I fancy beef noodles.", ok: "好選擇！;hǎo xuǎnzé!;Good choice!" },
    { npc: "要辣嗎？;yào là ma?;Spicy?", expect: [["辣"], ["要"], ["不"]], hint: "不要辣，謝謝。;bú yào là, xièxie.;Not spicy, thanks.", ok: "好喔！;hǎo o!;OK!" },
    { npc: "好吃嗎？;hǎochī ma?;Is it good?", expect: [["好吃"]], hint: "超好吃！;chāo hǎochī!;Super tasty!", ok: "😋" }
  ]
},
{
  id: 17, book: 2, num: 5, zh: "秋天快到了", py: "qiūtiān kuài dào le", en: "Autumn is almost here",
  goal: "Seasons, colours and weather; things changing; “comfortable”, “pretty”.",
  dialogue: [
    ["大文", "你看！樹葉變黃了，秋天快到了。", "nǐ kàn! shùyè biàn huáng le, qiūtiān kuài dào le.", "Look! The leaves have turned yellow. Autumn is almost here."],
    ["張莉", "可是草還是綠色的。", "kěshì cǎo háishì lǜsè de.", "But the grass is still green."],
    ["心美", "秋天天氣很好，我覺得很舒服。", "qiūtiān tiānqì hěn hǎo, wǒ juéde hěn shūfú.", "Autumn weather is lovely. I feel really comfortable."],
    ["東明", "春天也不錯。", "chūntiān yě búcuò.", "Spring is nice too."],
    ["大文", "春天的時候，我們家院子有很多顏色的花，紅色的、白色的都有。", "chūntiān de shíhòu, wǒmen jiā yuànzi yǒu hěn duō yánsè de huā, hóngsè de, báisè de dōu yǒu.", "In spring our garden has flowers of lots of colours — red ones, white ones."],
    ["心美", "我覺得紅色的花最漂亮。", "wǒ juéde hóngsè de huā zuì piàoliàng.", "I think the red flowers are the prettiest."]
  ],
  vocab: [
    "秋天|qiūtiān|autumn|",
    "春天|chūntiān|spring|",
    "樹葉|shùyè|leaves|",
    "變|biàn|to change, turn|",
    "黃|huáng|yellow|",
    "草|cǎo|grass|",
    "還是|háishì|still|Also means “or” in questions.",
    "綠色|lǜsè|green|",
    "紅色|hóngsè|red|",
    "白色|báisè|white|",
    "顏色|yánsè|colour|",
    "天氣|tiānqì|weather|",
    "舒服|shūfú|comfortable|",
    "不錯|búcuò|pretty good|",
    "時候|shíhòu|time, when|…的時候 = when ….",
    "院子|yuànzi|garden, yard|",
    "花|huā|flower|",
    "漂亮|piàoliàng|pretty|"
  ],
  tw: [
    "藍色|lánsè|blue|",
    "黑色|hēisè|black|",
    "梅雨季|méiyǔ jì|plum-rain season (May–June)|",
    "櫻花|yīnghuā|cherry blossom|Taiwan has them in early spring, e.g. at 陽明山.",
    "好舒服喔|hǎo shūfú o|so comfortable / so nice|",
    "天氣真好|tiānqì zhēn hǎo|the weather's great|"
  ],
  sentences: [
    "你|看|！|樹葉|變|黃|了|。;nǐ kàn! shùyè biàn huáng le.;Look! The leaves have turned yellow.",
    "秋天|快到了|。;qiūtiān kuài dào le.;Autumn is almost here.",
    "可是|草|還是|綠色|的|。;kěshì cǎo háishì lǜsè de.;But the grass is still green.",
    "秋天|天氣|很|好|，|我|覺得|很|舒服|。;qiūtiān tiānqì hěn hǎo, wǒ juéde hěn shūfú.;Autumn weather is lovely, I feel comfortable.",
    "春天|也|不錯|。;chūntiān yě búcuò.;Spring is nice too.",
    "我|覺得|紅色|的|花|最|漂亮|。;wǒ juéde hóngsè de huā zuì piàoliàng.;I think the red flowers are the prettiest.",
    "夏天|的|時候|天氣|太|熱|了|。;xiàtiān de shíhòu tiānqì tài rè le.;In summer the weather is too hot.",
    "*今天|天氣|真|好|！;jīntiān tiānqì zhēn hǎo!;The weather's great today!"
  ],
  grammar: [
    { t: "變 + adjective + 了", en: "“Has become …”: 樹葉變黃了 (the leaves turned yellow). 了 marks the change.", ex: ["樹葉變黃了。", "奶奶說我變漂亮了。"] },
    { t: "…的時候", en: "“When … / during …”, placed at the start.", ex: ["春天的時候，院子有很多花。"] },
    { t: "Colour + 的", en: "綠色的 = a green one / is green. 紅色的、白色的都有 = there are red ones and white ones.", ex: ["草還是綠色的。"] }
  ],
  roleplay: [
    { npc: "你喜歡什麼顏色？;nǐ xǐhuān shénme yánsè?;What colour do you like?", expect: [["色"]], hint: "我喜歡藍色。;wǒ xǐhuān lánsè.;I like blue.", ok: "我也喜歡！;wǒ yě xǐhuān!;I like it too!" },
    { npc: "你最喜歡哪個季節？;nǐ zuì xǐhuān nǎ ge jìjié?;Which season do you like best?", expect: [["天"]], hint: "我最喜歡秋天，很舒服。;wǒ zuì xǐhuān qiūtiān, hěn shūfú.;Autumn — it's comfortable.", ok: "對啊！;duì a!;Yeah!" },
    { npc: "英國的春天漂亮嗎？;Yīngguó de chūntiān piàoliàng ma?;Is spring in the UK pretty?", expect: [["漂亮"], ["不錯"], ["很"]], hint: "很漂亮，有很多花。;hěn piàoliàng, yǒu hěn duō huā.;Very pretty — lots of flowers.", ok: "我好想去看！;wǒ hǎo xiǎng qù kàn!;I'd love to see it!" }
  ]
},
{
  id: 18, book: 2, num: 6, zh: "中國新年", py: "Zhōngguó xīnnián", en: "Lunar New Year",
  goal: "Talk about Lunar New Year customs; say “will”, “every”, “if”.",
  dialogue: [
    ["大文", "老師說中國新年快到了。", "lǎoshī shuō Zhōngguó xīnnián kuài dào le.", "The teacher says Chinese New Year is coming."],
    ["爸爸", "對，下個星期五是中國新年。", "duì, xià ge xīngqíwǔ shì Zhōngguó xīnnián.", "Yes, next Friday is New Year."],
    ["大文", "媽媽會去超市買年糕嗎？", "māma huì qù chāoshì mǎi niángāo ma?", "Will Mum go to the supermarket to buy New Year cake?"],
    ["爸爸", "會，那天我們還要給爺爺奶奶拜年。", "huì, nà tiān wǒmen hái yào gěi yéye nǎinai bàinián.", "Yes. And that day we'll also visit Grandpa and Grandma to wish them a happy New Year."],
    ["大文", "太好了！爺爺每年都會給我紅包。", "tài hǎo le! yéye měi nián dōu huì gěi wǒ hóngbāo.", "Great! Grandpa gives me a red envelope every year."],
    ["爸爸", "如果在台灣，我們還會貼春聯、放鞭炮。", "rúguǒ zài Táiwān, wǒmen hái huì tiē chūnlián, fàng biānpào.", "If we were in Taiwan, we'd also put up spring couplets and set off firecrackers."]
  ],
  vocab: [
    "說|shuō|to say|",
    "新年|xīnnián|New Year|",
    "下個星期|xià ge xīngqí|next week|",
    "星期五|xīngqíwǔ|Friday|In Taiwan 期 is said qí.",
    "會|huì|will|",
    "年糕|niángāo|New Year rice cake|",
    "那天|nà tiān|that day|",
    "給|gěi|to give; for|",
    "拜年|bàinián|pay a New Year visit|",
    "每年|měi nián|every year|",
    "紅包|hóngbāo|red envelope (money gift)|",
    "如果|rúguǒ|if|",
    "台灣|Táiwān|Taiwan|Also written 臺灣.",
    "貼春聯|tiē chūnlián|put up spring couplets|",
    "放鞭炮|fàng biānpào|set off firecrackers|"
  ],
  tw: [
    "過年|guònián|celebrate New Year|What people in Taiwan usually say.",
    "農曆新年|nónglì xīnnián|Lunar New Year|Taiwan rarely says 中國新年.",
    "新年快樂|xīnnián kuàilè|Happy New Year|",
    "恭喜發財|gōngxǐ fācái|wishing you prosperity|The classic New Year greeting.",
    "年夜飯|niányè fàn|New Year's Eve dinner|",
    "回娘家|huí niángjiā|(wife) visits her parents|On day 2 of New Year."
  ],
  sentences: [
    "老師|說|中國|新年|快到了|。;lǎoshī shuō Zhōngguó xīnnián kuài dào le.;The teacher says Chinese New Year is coming.",
    "下個星期|五|是|中國|新年|。;xià ge xīngqí wǔ shì Zhōngguó xīnnián.;Next Friday is New Year.",
    "媽媽|會|去|超市|買|年糕|嗎|？;māma huì qù chāoshì mǎi niángāo ma?;Will Mum go and buy New Year cake?",
    "那天|我們|還要|給|爺爺|奶奶|拜年|。;nà tiān wǒmen hái yào gěi yéye nǎinai bàinián.;That day we'll visit Grandpa and Grandma for New Year.",
    "爺爺|每年|都|會|給|我|紅包|。;yéye měi nián dōu huì gěi wǒ hóngbāo.;Grandpa gives me a red envelope every year.",
    "如果|在|台灣|，|我們|還|會|貼春聯|、|放鞭炮|。;rúguǒ zài Táiwān, wǒmen hái huì tiē chūnlián, fàng biānpào.;In Taiwan we'd also put up couplets and set off firecrackers.",
    "*新年|快樂|，|恭喜發財|！;xīnnián kuàilè, gōngxǐ fācái!;Happy New Year, wishing you prosperity!",
    "*過年|你|要|回|家|嗎|？;guònián nǐ yào huí jiā ma?;Are you going home for New Year?"
  ],
  grammar: [
    { t: "會 = will", en: "會 + verb talks about the future or what usually happens. (In Lesson 7 會 meant “can”.)", ex: ["媽媽會去超市買年糕。"] },
    { t: "給 + person + verb", en: "Do something for / to someone: 給爺爺奶奶拜年.", ex: ["爸爸給我們做晚飯。"] },
    { t: "每 … 都 …", en: "“Every … ” always pairs with 都 before the verb.", ex: ["爺爺每年都會給我紅包。"] },
    { t: "如果 …，…", en: "“If …, then …” — 如果 starts the condition.", ex: ["如果在台灣，我們還會貼春聯。"] }
  ],
  roleplay: [
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["快樂"], ["恭喜"]], hint: "新年快樂，恭喜發財！;xīnnián kuàilè, gōngxǐ fācái!;Happy New Year, prosperity to you!", ok: "紅包拿來！哈哈！;hóngbāo ná lái! hāhā!;Red envelope, please! Haha!" },
    { npc: "過年你會做什麼？;guònián nǐ huì zuò shénme?;What will you do at New Year?", expect: [["會"], ["吃"], ["去"]], hint: "我會跟朋友一起吃年夜飯。;wǒ huì gēn péngyǒu yìqǐ chī niányè fàn.;I'll have New Year's Eve dinner with friends.", ok: "好棒！;hǎo bàng!;Lovely!" },
    { npc: "英國人過年會放鞭炮嗎？;Yīngguó rén guònián huì fàng biānpào ma?;Do British people set off firecrackers at New Year?", expect: [["會"], ["煙火"], ["不"]], hint: "我們會看煙火。;wǒmen huì kàn yānhuǒ.;We watch fireworks.", ok: "哇，好漂亮！;wa, hǎo piàoliàng!;Wow, pretty!" }
  ]
},
{
  id: 19, book: 2, num: 7, zh: "先刷牙再洗臉", py: "xiān shuāyá zài xǐliǎn", en: "Brush your teeth, then wash your face",
  goal: "Daily routine; tired / sleepy; should; don't forget; past experience 過.",
  dialogue: [
    ["媽媽", "大文，該起床了！", "Dàwén, gāi qǐchuáng le!", "Devin, time to get up!"],
    ["大文", "我很累，還想睡覺。", "wǒ hěn lèi, hái xiǎng shuìjiào.", "I'm so tired, I want to sleep more."],
    ["媽媽", "來不及了，趕快先去刷牙，再洗澡。", "láibùjí le, gǎnkuài xiān qù shuāyá, zài xǐzǎo.", "No time! Hurry and brush your teeth first, then have a shower."],
    ["大文", "我昨天晚上洗過澡了。", "wǒ zuótiān wǎnshàng xǐ guò zǎo le.", "I already had a shower last night."],
    ["媽媽", "還有，別忘了用肥皂洗臉。", "hái yǒu, bié wàng le yòng féizào xǐliǎn.", "And don't forget to wash your face with soap."],
    ["大文", "我知道了，要洗乾淨。", "wǒ zhīdào le, yào xǐ gānjìng.", "I know — wash it clean."]
  ],
  vocab: [
    "該…了|gāi … le|it's time to…|",
    "起床|qǐchuáng|to get up|",
    "累|lèi|tired|",
    "睡覺|shuìjiào|to sleep|",
    "來不及|láibùjí|not enough time|",
    "趕快|gǎnkuài|hurry|",
    "刷牙|shuāyá|brush teeth|",
    "洗澡|xǐzǎo|have a shower / bath|",
    "洗臉|xǐliǎn|wash your face|",
    "昨天|zuótiān|yesterday|",
    "晚上|wǎnshàng|evening, night|",
    "過|guò|(have done before)|",
    "別|bié|don't|",
    "忘|wàng|to forget|",
    "用|yòng|to use|",
    "肥皂|féizào|soap|",
    "知道|zhīdào|to know|",
    "乾淨|gānjìng|clean|"
  ],
  tw: [
    "早安|zǎo ān|good morning|",
    "晚安|wǎn ān|good night|",
    "好睏|hǎo kùn|so sleepy|睏 is the everyday Taiwan word for sleepy.",
    "賴床|lài chuáng|lie in bed after waking|",
    "遲到|chídào|to be late|",
    "我知道了|wǒ zhīdào le|got it|"
  ],
  sentences: [
    "大文|，|該|起床|了|！;Dàwén, gāi qǐchuáng le!;Devin, time to get up!",
    "我|很|累|，|還|想|睡覺|。;wǒ hěn lèi, hái xiǎng shuìjiào.;I'm so tired, I want to sleep more.",
    "趕快|先|去|刷牙|，|再|洗澡|。;gǎnkuài xiān qù shuāyá, zài xǐzǎo.;Hurry, brush your teeth first, then shower.",
    "我|昨天|晚上|洗|過|澡|了|。;wǒ zuótiān wǎnshàng xǐ guò zǎo le.;I had a shower last night.",
    "別|忘|了|用|肥皂|洗臉|。;bié wàng le yòng féizào xǐliǎn.;Don't forget to wash your face with soap.",
    "我|知道|了|，|要|洗|乾淨|。;wǒ zhīdào le, yào xǐ gānjìng.;Got it — wash it clean.",
    "*很|晚|了|，|該|睡覺|了|。;hěn wǎn le, gāi shuìjiào le.;It's late, time for bed.",
    "*我|今天|好睏|喔|！;wǒ jīntiān hǎo kùn o!;I'm so sleepy today!"
  ],
  grammar: [
    { t: "該 + verb + 了", en: "“It's time to …”", ex: ["該起床了！", "很晚了，該睡覺了。"] },
    { t: "別 + verb", en: "“Don't …” — a friendly command. 別忘了 = don't forget.", ex: ["別忘了用肥皂洗臉。"] },
    { t: "Verb + 過", en: "Says you've done something (at some point). 洗過澡了 = already showered.", ex: ["我昨天晚上洗過澡了。"] },
    { t: "Split verbs: 洗澡, 睡覺", en: "Some verbs split around 過 / 了: 洗過澡, 睡了覺.", ex: ["洗過澡"] }
  ],
  roleplay: [
    { npc: "早安！你昨天睡得好嗎？;zǎo ān! nǐ zuótiān shuì de hǎo ma?;Morning! Did you sleep well?", expect: [["好"], ["睏"], ["累"]], hint: "還好，可是我還是很睏。;hái hǎo, kěshì wǒ háishì hěn kùn.;OK, but I'm still sleepy.", ok: "喝杯咖啡吧！;hē bēi kāfēi ba!;Have a coffee!" },
    { npc: "你平常幾點起床？;nǐ píngcháng jǐ diǎn qǐchuáng?;What time do you usually get up?", expect: [["點"]], hint: "我平常七點起床。;wǒ píngcháng qī diǎn qǐchuáng.;I usually get up at seven.", ok: "好早喔！;hǎo zǎo o!;So early!" },
    { npc: "很晚了，該睡覺了。晚安！;hěn wǎn le, gāi shuìjiào le. wǎn ān!;It's late — time for bed. Good night!", expect: [["晚安"]], hint: "晚安！;wǎn ān!;Good night!", ok: "😴" }
  ]
},
{
  id: 20, book: 2, num: 8, zh: "我的寵物", py: "wǒ de chǒngwù", en: "My pet",
  goal: "Talk about pets; measure word 隻; have you ever …? (過).",
  dialogue: [
    ["心美", "昨天我爸爸的朋友送給我一隻狗，你們家有寵物嗎？", "zuótiān wǒ bàba de péngyǒu sòng gěi wǒ yì zhī gǒu, nǐmen jiā yǒu chǒngwù ma?", "Yesterday my dad's friend gave me a dog. Do you have pets at home?"],
    ["大文", "有，我家也有兩隻狗，我每天都帶牠們去散步。", "yǒu, wǒ jiā yě yǒu liǎng zhī gǒu, wǒ měi tiān dōu dài tāmen qù sànbù.", "Yes, we have two dogs too. I take them for a walk every day."],
    ["心美", "張莉，你養過狗嗎？", "Zhāng Lì, nǐ yǎng guò gǒu ma?", "Lily, have you ever had a dog?"],
    ["張莉", "我沒養過狗，我去年養過一隻貓，上個月不見了。", "wǒ méi yǎng guò gǒu, wǒ qùnián yǎng guò yì zhī māo, shàng ge yuè bú jiàn le.", "I've never had a dog. Last year I had a cat, but it went missing last month."],
    ["友朋", "我也養過貓，非常可愛，我每天都餵牠。", "wǒ yě yǎng guò māo, fēicháng kě'ài, wǒ měi tiān dōu wèi tā.", "I've had a cat too — so cute. I fed it every day."],
    ["張莉", "以後我想養一隻兔子。", "yǐhòu wǒ xiǎng yǎng yì zhī tùzi.", "In the future I'd like to have a rabbit."]
  ],
  vocab: [
    "送給|sòng gěi|to give (as a present)|",
    "隻|zhī|measure word for animals|一隻狗, 兩隻貓.",
    "狗|gǒu|dog|",
    "貓|māo|cat|",
    "兔子|tùzi|rabbit|",
    "寵物|chǒngwù|pet|",
    "帶|dài|to take, bring|",
    "牠們|tāmen|they (animals)|",
    "散步|sànbù|to go for a walk|",
    "養|yǎng|to keep (a pet), raise|",
    "去年|qùnián|last year|",
    "上個月|shàng ge yuè|last month|",
    "不見了|bú jiàn le|is gone, missing|",
    "非常|fēicháng|very, extremely|",
    "可愛|kě'ài|cute|",
    "餵|wèi|to feed|"
  ],
  tw: [
    "毛小孩|máo xiǎohái|“furry kid” (pet)|What many Taiwanese call their pets.",
    "柴犬|cháiquǎn|Shiba Inu|",
    "遛狗|liù gǒu|walk the dog|",
    "好可愛喔|hǎo kě'ài o|so cute!|",
    "我對貓過敏|wǒ duì māo guòmǐn|I'm allergic to cats|"
  ],
  sentences: [
    "我|爸爸|的|朋友|送給|我|一|隻|狗|。;wǒ bàba de péngyǒu sòng gěi wǒ yì zhī gǒu.;My dad's friend gave me a dog.",
    "你們|家|有|寵物|嗎|？;nǐmen jiā yǒu chǒngwù ma?;Do you have pets at home?",
    "我|每天|都|帶|牠們|去|散步|。;wǒ měi tiān dōu dài tāmen qù sànbù.;I take them for a walk every day.",
    "你|養|過|狗|嗎|？;nǐ yǎng guò gǒu ma?;Have you ever had a dog?",
    "我|沒|養|過|狗|。;wǒ méi yǎng guò gǒu.;I've never had a dog.",
    "我|去年|養|過|一|隻|貓|。;wǒ qùnián yǎng guò yì zhī māo.;Last year I had a cat.",
    "以後|我|想|養|一|隻|兔子|。;yǐhòu wǒ xiǎng yǎng yì zhī tùzi.;In the future I'd like a rabbit.",
    "*你|的|狗|好|可愛|喔|！;nǐ de gǒu hǎo kě'ài o!;Your dog is so cute!"
  ],
  grammar: [
    { t: "Number + 隻 + animal", en: "隻 is the measure word for most animals.", ex: ["一隻狗", "兩隻貓"] },
    { t: "Verb + 過 / 沒 + verb + 過", en: "Have done … (ever) / have never done ….", ex: ["你養過狗嗎？", "我沒養過狗。", "我沒去過台灣。"] },
    { t: "帶 + someone + 去 + do", en: "Take someone (or a pet) to do something.", ex: ["我每天都帶牠們去散步。"] }
  ],
  roleplay: [
    { npc: "你家有寵物嗎？;nǐ jiā yǒu chǒngwù ma?;Do you have pets?", expect: [["有"], ["沒有"]], hint: "有，我有一隻貓。/ 沒有。;yǒu, wǒ yǒu yì zhī māo. / méiyǒu.;Yes, a cat. / No.", ok: "好可愛喔！;hǎo kě'ài o!;So cute!" },
    { npc: "你去過台灣嗎？;nǐ qù guò Táiwān ma?;Have you ever been to Taiwan?", expect: [["去過"], ["沒"]], hint: "去過！/ 還沒去過。;qù guò! / hái méi qù guò.;Yes! / Not yet.", ok: "一定要來玩！;yídìng yào lái wán!;You must come and visit!" },
    { npc: "你吃過臭豆腐嗎？;nǐ chī guò chòu dòufu ma?;Have you ever eaten stinky tofu?", expect: [["吃過"], ["沒"]], hint: "沒吃過，可是我想吃吃看！;méi chī guò, kěshì wǒ xiǎng chī chī kàn!;Never, but I'd like to try!", ok: "哈哈，很好吃喔！;hāhā, hěn hǎochī o!;Haha, it's tasty!" }
  ]
},
{
  id: 21, book: 2, num: 9, zh: "教室在北方", py: "jiàoshì zài běifāng", en: "The classroom is to the north",
  goal: "Directions: north, south, east, west; because … so …; tell someone.",
  dialogue: [
    ["友朋", "東明，這是什麼？", "Dōngmíng, zhè shì shénme?", "Tony, what's this?"],
    ["東明", "指南針，也叫指北針，它告訴我們南方和北方在哪裡。", "zhǐnánzhēn, yě jiào zhǐběizhēn, tā gàosù wǒmen nánfāng hàn běifāng zài nǎlǐ.", "A compass. It tells us where south and north are."],
    ["友朋", "前面的教室是什麼方向？", "qiánmiàn de jiàoshì shì shénme fāngxiàng?", "Which direction is the classroom in front?"],
    ["東明", "前面的教室是北方，後面的校門口是南方。", "qiánmiàn de jiàoshì shì běifāng, hòumiàn de xiàoménkǒu shì nánfāng.", "The classroom in front is north; the school gate behind is south."],
    ["友朋", "足球場在東方，還是在西方？", "zúqiúchǎng zài dōngfāng, háishì zài xīfāng?", "Is the football pitch to the east or the west?"],
    ["東明", "因為教室在北方，所以足球場在東方。", "yīnwèi jiàoshì zài běifāng, suǒyǐ zúqiúchǎng zài dōngfāng.", "Because the classroom is north, the football pitch is east."]
  ],
  vocab: [
    "這|zhè|this|",
    "指南針|zhǐnánzhēn|compass|",
    "它|tā|it|",
    "告訴|gàosù|to tell|",
    "北方|běifāng|north|",
    "南方|nánfāng|south|",
    "東方|dōngfāng|east|",
    "西方|xīfāng|west|",
    "教室|jiàoshì|classroom|",
    "方向|fāngxiàng|direction|",
    "校門口|xiàoménkǒu|school entrance|",
    "足球場|zúqiúchǎng|football pitch|",
    "還是|háishì|or (in questions)|",
    "因為|yīnwèi|because|",
    "所以|suǒyǐ|so, therefore|"
  ],
  tw: [
    "往前走|wǎng qián zǒu|go straight ahead|",
    "右轉|yòu zhuǎn|turn right|",
    "左轉|zuǒ zhuǎn|turn left|",
    "紅綠燈|hónglǜdēng|traffic lights|",
    "出口|chūkǒu|exit|捷運一號出口 = MRT exit 1.",
    "迷路了|mílù le|got lost|"
  ],
  sentences: [
    "這|是|什麼|？;zhè shì shénme?;What's this?",
    "它|告訴|我們|南方|和|北方|在|哪裡|。;tā gàosù wǒmen nánfāng hàn běifāng zài nǎlǐ.;It tells us where south and north are.",
    "前面|的|教室|是|什麼|方向|？;qiánmiàn de jiàoshì shì shénme fāngxiàng?;Which direction is the classroom in front?",
    "後面|的|校門口|是|南方|。;hòumiàn de xiàoménkǒu shì nánfāng.;The school gate behind is south.",
    "足球場|在|東方|，|還是|在|西方|？;zúqiúchǎng zài dōngfāng, háishì zài xīfāng?;Is the pitch to the east or the west?",
    "因為|教室|在|北方|，|所以|足球場|在|東方|。;yīnwèi jiàoshì zài běifāng, suǒyǐ zúqiúchǎng zài dōngfāng.;Because the classroom is north, the pitch is east.",
    "*往前走|，|然後|右轉|。;wǎng qián zǒu, ránhòu yòu zhuǎn.;Go straight, then turn right.",
    "*不好意思|，|我|迷路了|。;bù hǎoyìsi, wǒ mílù le.;Excuse me, I'm lost."
  ],
  grammar: [
    { t: "告訴 + person + thing", en: "Tell someone something: 老師告訴我們… (the teacher told us …).", ex: ["指南針告訴我們南方和北方在哪裡。"] },
    { t: "A，還是 B？", en: "“A or B?” in questions. (或 / 或是 is used in statements.)", ex: ["足球場在東方，還是在西方？"] },
    { t: "因為…，所以…", en: "“Because …, (so) …” — Chinese often uses both words together.", ex: ["因為教室在北方，所以足球場在東方。"] }
  ],
  roleplay: [
    { npc: "（You're lost — ask for help）;;", expect: [["迷路"], ["請問"], ["不好意思"]], hint: "不好意思，我迷路了。請問捷運站在哪裡？;bù hǎoyìsi, wǒ mílù le. qǐngwèn jiéyùn zhàn zài nǎlǐ?;Excuse me, I'm lost. Where's the MRT station?", ok: "往前走，然後左轉。;wǎng qián zǒu, ránhòu zuǒ zhuǎn.;Go straight, then turn left." },
    { npc: "你要喝咖啡還是茶？;nǐ yào hē kāfēi háishì chá?;Coffee or tea?", expect: [["咖啡"], ["茶"]], hint: "我要喝茶。;wǒ yào hē chá.;Tea, please.", ok: "好！;hǎo!;OK!" },
    { npc: "你為什麼想學中文？;nǐ wèishénme xiǎng xué zhōngwén?;Why do you want to learn Chinese?", expect: [["因為"]], hint: "因為我有臺灣朋友。;yīnwèi wǒ yǒu Táiwān péngyǒu.;Because I have Taiwanese friends.", ok: "好棒喔！;hǎo bàng o!;That's great!" }
  ]
},
{
  id: 22, book: 2, num: 10, zh: "外公外婆住在台灣", py: "wàigōng wàipó zhù zài Táiwān", en: "Grandpa and Grandma live in Taiwan",
  goal: "Say where people live; originally … now …; how often (once a year).",
  dialogue: [
    ["心美", "暑假的時候，我會去台灣看外公、外婆。", "shǔjià de shíhòu, wǒ huì qù Táiwān kàn wàigōng, wàipó.", "In the summer holidays I'll go to Taiwan to see my grandparents."],
    ["張莉", "你外公、外婆家在哪裡？", "nǐ wàigōng, wàipó jiā zài nǎlǐ?", "Where do your grandparents live?"],
    ["心美", "他們本來住在台北，退休以後，跟我的舅舅住在台南。", "tāmen běnlái zhù zài Táiběi, tuìxiū yǐhòu, gēn wǒ de jiùjiu zhù zài Táinán.", "They used to live in Taipei; after retiring they live with my uncle in Tainan."],
    ["張莉", "你們每年都去看外公、外婆嗎？", "nǐmen měi nián dōu qù kàn wàigōng, wàipó ma?", "Do you visit them every year?"],
    ["心美", "我們每年都去看他們一次，你外公、外婆住在哪裡？", "wǒmen měi nián dōu qù kàn tāmen yí cì, nǐ wàigōng, wàipó zhù zài nǎlǐ?", "We visit them once every year. Where do your grandparents live?"],
    ["張莉", "我外公、外婆現在住在上海，他們下個月會來看我們。", "wǒ wàigōng, wàipó xiànzài zhù zài Shànghǎi, tāmen xià ge yuè huì lái kàn wǒmen.", "Mine live in Shanghai now. They're coming to see us next month."],
    ["心美", "我外公、外婆喜歡旅行，常常來看我們，也常去法國看阿姨。", "wǒ wàigōng, wàipó xǐhuān lǚxíng, chángcháng lái kàn wǒmen, yě cháng qù Fǎguó kàn āyí.", "My grandparents love travelling. They often come to see us, and often go to France to see my aunt."]
  ],
  vocab: [
    "暑假|shǔjià|summer holidays|",
    "看|kàn|to visit (see)|去看外婆 = go and visit Grandma.",
    "本來|běnlái|originally|",
    "住在|zhù zài|to live in|",
    "台北|Táiběi|Taipei|",
    "台南|Táinán|Tainan|Famous for street food and temples.",
    "退休|tuìxiū|to retire|",
    "舅舅|jiùjiu|uncle (mum's brother)|",
    "一次|yí cì|once|",
    "現在|xiànzài|now|",
    "上海|Shànghǎi|Shanghai|",
    "旅行|lǚxíng|to travel|",
    "法國|Fǎguó|France|",
    "阿姨|āyí|aunt (mum's sister); auntie|"
  ],
  tw: [
    "英國|Yīngguó|the UK|",
    "倫敦|Lúndūn|London|",
    "我住在…|wǒ zhù zài…|I live in…|",
    "高雄|Gāoxióng|Kaohsiung|",
    "台中|Táizhōng|Taichung|",
    "一年一次|yì nián yí cì|once a year|",
    "出國|chū guó|go abroad|"
  ],
  sentences: [
    "暑假|的|時候|，|我|會|去|台灣|看|外公|、|外婆|。;shǔjià de shíhòu, wǒ huì qù Táiwān kàn wàigōng, wàipó.;In the summer holidays I'll visit my grandparents in Taiwan.",
    "你|外公|、|外婆|家|在|哪裡|？;nǐ wàigōng, wàipó jiā zài nǎlǐ?;Where do your grandparents live?",
    "他們|本來|住在|台北|。;tāmen běnlái zhù zài Táiběi.;They used to live in Taipei.",
    "退休|以後|，|跟|我|的|舅舅|住在|台南|。;tuìxiū yǐhòu, gēn wǒ de jiùjiu zhù zài Táinán.;After retiring they live with my uncle in Tainan.",
    "我們|每年|都|去|看|他們|一次|。;wǒmen měi nián dōu qù kàn tāmen yí cì.;We visit them once a year.",
    "他們|下個月|會|來|看|我們|。;tāmen xià ge yuè huì lái kàn wǒmen.;They're coming to see us next month.",
    "*我|住在|倫敦|。;wǒ zhù zài Lúndūn.;I live in London.",
    "*你|住在|哪裡|？;nǐ zhù zài nǎlǐ?;Where do you live?"
  ],
  grammar: [
    { t: "住在 + place", en: "“Live in …”", ex: ["他們住在台南。", "我住在倫敦。"] },
    { t: "本來…，…以後，現在…", en: "Tell a change over time: originally …, after …, now ….", ex: ["他們本來住在台北，退休以後，跟我的舅舅住在台南。"] },
    { t: "每 … 都 … 一次", en: "How often: 每年都去一次 = once every year. 次 counts times and goes after the verb.", ex: ["我們每年都去看他們一次。"] },
    { t: "舅舅 / 阿姨", en: "Mum's brother = 舅舅, mum's sister = 阿姨. Dad's sister = 姑姑, dad's younger brother = 叔叔.", ex: ["跟我的舅舅住在台南。"] }
  ],
  roleplay: [
    { npc: "你住在哪裡？;nǐ zhù zài nǎlǐ?;Where do you live?", expect: [["住在"], ["在"]], hint: "我住在倫敦。;wǒ zhù zài Lúndūn.;I live in London.", ok: "好遠喔！;hǎo yuǎn o!;So far away!" },
    { npc: "你常常回英國嗎？;nǐ chángcháng huí Yīngguó ma?;Do you often go back to the UK?", expect: [["次"], ["常常"], ["不"]], hint: "我一年回去一次。;wǒ yì nián huíqù yí cì.;I go back once a year.", ok: "了解！;liǎojiě!;I see!" },
    { npc: "你去過台南嗎？;nǐ qù guò Táinán ma?;Have you been to Tainan?", expect: [["去過"], ["沒"]], hint: "還沒去過，我很想去！;hái méi qù guò, wǒ hěn xiǎng qù!;Not yet — I'd love to go!", ok: "台南的小吃很好吃喔！;Táinán de xiǎochī hěn hǎochī o!;Tainan street food is great!" }
  ]
},
{
  id: 23, book: 2, num: 11, zh: "去動物園", py: "qù dòngwùyuán", en: "Going to the zoo",
  goal: "Animals; hope / wish; not only … but also; describe appearance.",
  dialogue: [
    ["心美", "下個星期五，學校要帶我們去動物園玩。", "xià ge xīngqíwǔ, xuéxiào yào dài wǒmen qù dòngwùyuán wán.", "Next Friday the school is taking us to the zoo."],
    ["心美哥哥", "太好了！你可以看到你喜歡的大象和老虎。", "tài hǎo le! nǐ kěyǐ kàndào nǐ xǐhuān de dàxiàng hàn lǎohǔ.", "Great! You can see the elephants and tigers you like."],
    ["心美", "這一次我希望可以看到熊貓和猴子。", "zhè yí cì wǒ xīwàng kěyǐ kàndào xióngmāo hàn hóuzi.", "This time I hope I can see pandas and monkeys."],
    ["心美哥哥", "對，以前我去的時候，動物園沒有熊貓。", "duì, yǐqián wǒ qù de shíhòu, dòngwùyuán méiyǒu xióngmāo.", "Right — when I went before, the zoo didn't have pandas."],
    ["爸爸", "現在不但有熊貓，還有企鵝。", "xiànzài búdàn yǒu xióngmāo, hái yǒu qì'é.", "Now it has not only pandas but penguins too."],
    ["心美", "我覺得熊貓胖胖的，真可愛。", "wǒ juéde xióngmāo pàngpàng de, zhēn kě'ài.", "I think pandas are chubby and really cute."],
    ["心美哥哥", "我喜歡長頸鹿，脖子長長的。", "wǒ xǐhuān chángjǐnglù, bózi chángcháng de.", "I like giraffes, with their long, long necks."]
  ],
  vocab: [
    "動物園|dòngwùyuán|zoo|",
    "玩|wán|to have fun, play|",
    "看到|kàndào|to see|",
    "大象|dàxiàng|elephant|",
    "老虎|lǎohǔ|tiger|",
    "這一次|zhè yí cì|this time|",
    "希望|xīwàng|to hope|",
    "熊貓|xióngmāo|panda|",
    "猴子|hóuzi|monkey|",
    "不但|búdàn|not only|不但…還… = not only … but also ….",
    "企鵝|qì'é|penguin|",
    "胖|pàng|fat, chubby|",
    "真|zhēn|really|",
    "長頸鹿|chángjǐnglù|giraffe|",
    "脖子|bózi|neck|",
    "長|cháng|long|"
  ],
  tw: [
    "木柵動物園|Mùzhà dòngwùyuán|Taipei Zoo|Home to the pandas 圓仔 Yuan Zai's family.",
    "台灣黑熊|Táiwān hēixióng|Formosan black bear|Taiwan's iconic animal.",
    "拍照打卡|pāi zhào dǎkǎ|take photos & check in (social media)|",
    "門票|ménpiào|entrance ticket|",
    "好萌|hǎo méng|so cute (slang)|"
  ],
  sentences: [
    "學校|要|帶|我們|去|動物園|玩|。;xuéxiào yào dài wǒmen qù dòngwùyuán wán.;The school is taking us to the zoo.",
    "你|可以|看到|你|喜歡|的|大象|和|老虎|。;nǐ kěyǐ kàndào nǐ xǐhuān de dàxiàng hàn lǎohǔ.;You can see the elephants and tigers you like.",
    "這一次|我|希望|可以|看到|熊貓|和|猴子|。;zhè yí cì wǒ xīwàng kěyǐ kàndào xióngmāo hàn hóuzi.;This time I hope to see pandas and monkeys.",
    "現在|不但|有|熊貓|，|還|有|企鵝|。;xiànzài búdàn yǒu xióngmāo, hái yǒu qì'é.;Now there are not only pandas but also penguins.",
    "我|覺得|熊貓|胖胖的|，|真|可愛|。;wǒ juéde xióngmāo pàngpàng de, zhēn kě'ài.;I think pandas are chubby and really cute.",
    "我|喜歡|長頸鹿|，|脖子|長長的|。;wǒ xǐhuān chángjǐnglù, bózi chángcháng de.;I like giraffes with their long necks.",
    "*我|希望|可以|去|台灣|玩|。;wǒ xīwàng kěyǐ qù Táiwān wán.;I hope I can visit Taiwan.",
    "*門票|多少錢|？;ménpiào duōshǎo qián?;How much is the ticket?"
  ],
  grammar: [
    { t: "希望 + sentence", en: "“I hope …” — just put what you hope after 希望.", ex: ["這一次我希望可以看到熊貓。"] },
    { t: "不但…，還…", en: "“Not only …, but also …”", ex: ["現在不但有熊貓，還有企鵝。", "妹妹不但喜歡唱歌，還喜歡跳舞。"] },
    { t: "Doubled adjective + 的", en: "胖胖的, 長長的 — doubling makes a description vivid and cute.", ex: ["熊貓胖胖的。", "脖子長長的。"] }
  ],
  roleplay: [
    { npc: "你最喜歡什麼動物？;nǐ zuì xǐhuān shénme dòngwù?;What's your favourite animal?", expect: [["喜歡"]], hint: "我最喜歡熊貓，胖胖的，真可愛。;wǒ zuì xǐhuān xióngmāo, pàngpàng de, zhēn kě'ài.;Pandas — chubby and so cute.", ok: "我也是！;wǒ yě shì!;Me too!" },
    { npc: "你希望今年做什麼？;nǐ xīwàng jīnnián zuò shénme?;What do you hope to do this year?", expect: [["希望"], ["想"]], hint: "我希望可以去台灣玩。;wǒ xīwàng kěyǐ qù Táiwān wán.;I hope I can visit Taiwan.", ok: "歡迎歡迎！;huānyíng huānyíng!;You're welcome any time!" },
    { npc: "我們週末去木柵動物園，好不好？;wǒmen zhōumò qù Mùzhà dòngwùyuán, hǎo bù hǎo?;Shall we go to Taipei Zoo at the weekend?", expect: [["好"]], hint: "好啊！我想看熊貓。;hǎo a! wǒ xiǎng kàn xióngmāo.;Sure! I want to see the pandas.", ok: "🐼" }
  ]
},
{
  id: 24, book: 2, num: 12, zh: "打網路電話", py: "dǎ wǎnglù diànhuà", en: "Making a video call",
  goal: "Video-call family; “looks like”; haven't … for ages; promises.",
  dialogue: [
    ["爸爸", "大文，我現在要用網路給姑姑打電話。", "Dàwén, wǒ xiànzài yào yòng wǎnglù gěi gūgu dǎ diànhuà.", "Devin, I'm going to call your aunt over the internet now."],
    ["大文", "可以看到姑姑嗎？我很久沒跟姑姑說話了。", "kěyǐ kàndào gūgu ma? wǒ hěn jiǔ méi gēn gūgu shuōhuà le.", "Can we see her? I haven't talked to her for ages."],
    ["爸爸", "可以看到她的影像，快一點過來。", "kěyǐ kàndào tā de yǐngxiàng, kuài yìdiǎn guòlái.", "Yes, you can see her on video. Come over quickly."],
    ["姑姑", "大文，你看起來瘦了。", "Dàwén, nǐ kàn qǐlái shòu le.", "Devin, you look thinner."],
    ["大文", "我沒瘦，我長高了。", "wǒ méi shòu, wǒ zhǎng gāo le.", "I'm not thinner — I've grown taller."],
    ["姑姑", "文文現在也跟你一起去學中文嗎？", "Wénwen xiànzài yě gēn nǐ yìqǐ qù xué zhōngwén ma?", "Does Vivian go to learn Chinese with you now too?"],
    ["大文", "去啊！上中文課很有意思。", "qù a! shàng zhōngwén kè hěn yǒu yìsi.", "Yes! Chinese class is really interesting."],
    ["姑姑", "你好好學中文，以後可以用網路給我寫信。", "nǐ hǎohǎo xué zhōngwén, yǐhòu kěyǐ yòng wǎnglù gěi wǒ xiě xìn.", "Study Chinese well, and later you can write to me online."],
    ["大文", "沒問題，我一定會好好學中文。", "méi wèntí, wǒ yídìng huì hǎohǎo xué zhōngwén.", "No problem — I'll definitely study hard."]
  ],
  vocab: [
    "網路|wǎnglù|internet|Taiwan says 網路; mainland says 网络.",
    "打電話|dǎ diànhuà|make a phone call|",
    "很久|hěn jiǔ|a long time|",
    "說話|shuōhuà|to talk|",
    "影像|yǐngxiàng|image, video|",
    "過來|guòlái|come over (here)|",
    "看起來|kàn qǐlái|looks, seems|",
    "瘦|shòu|thin|",
    "長高|zhǎng gāo|to grow taller|",
    "上課|shàng kè|have / attend class|",
    "有意思|yǒu yìsi|interesting|",
    "好好|hǎohǎo|properly, well|",
    "寫信|xiě xìn|write a letter / message|",
    "沒問題|méi wèntí|no problem|",
    "一定|yídìng|definitely|"
  ],
  tw: [
    "視訊|shìxùn|video call|The everyday Taiwan word: 我們視訊吧！",
    "傳訊息|chuán xùnxí|send a message|",
    "收訊不好|shōuxùn bù hǎo|bad signal|",
    "聽得到嗎？|tīng de dào ma?|can you hear me?|",
    "好久不見|hǎo jiǔ bú jiàn|long time no see|",
    "想你|xiǎng nǐ|miss you|"
  ],
  sentences: [
    "我|現在|要|用|網路|給|姑姑|打電話|。;wǒ xiànzài yào yòng wǎnglù gěi gūgu dǎ diànhuà.;I'm going to call your aunt over the internet.",
    "我|很久|沒|跟|姑姑|說話|了|。;wǒ hěn jiǔ méi gēn gūgu shuōhuà le.;I haven't talked to my aunt for ages.",
    "快|一點|過來|。;kuài yìdiǎn guòlái.;Come over quickly.",
    "你|看起來|瘦|了|。;nǐ kàn qǐlái shòu le.;You look thinner.",
    "我|沒|瘦|，|我|長高|了|。;wǒ méi shòu, wǒ zhǎng gāo le.;I'm not thinner, I've grown taller.",
    "上|中文|課|很|有意思|。;shàng zhōngwén kè hěn yǒu yìsi.;Chinese class is interesting.",
    "沒問題|，|我|一定|會|好好|學|中文|。;méi wèntí, wǒ yídìng huì hǎohǎo xué zhōngwén.;No problem, I'll definitely study Chinese hard.",
    "*好久不見|！|聽得到嗎|？;hǎo jiǔ bú jiàn! tīng de dào ma?;Long time no see! Can you hear me?",
    "*我們|晚上|視訊|吧|！;wǒmen wǎnshàng shìxùn ba!;Let's video call tonight!"
  ],
  grammar: [
    { t: "很久沒…了", en: "“Haven't … for a long time.”", ex: ["我很久沒跟姑姑說話了。", "爸爸很久沒運動了。"] },
    { t: "看起來 + adjective", en: "“Looks …”: 你看起來瘦了 = you look thinner.", ex: ["你看起來瘦了。"] },
    { t: "一定會…", en: "A promise: “will definitely …”.", ex: ["我一定會好好學中文。"] },
    { t: "給 + person + 打電話 / 寫信", en: "Call / write TO someone: 給 comes before the person.", ex: ["給姑姑打電話", "給我寫信"] }
  ],
  roleplay: [
    { npc: "喂？聽得到嗎？;wéi? tīng de dào ma?;Hello? Can you hear me?", expect: [["聽得到"], ["可以"], ["聽"]], hint: "聽得到！好久不見！;tīng de dào! hǎo jiǔ bú jiàn!;Yes! Long time no see!", ok: "好久不見！;hǎo jiǔ bú jiàn!;Long time no see!" },
    { npc: "你看起來很好！最近怎麼樣？;nǐ kàn qǐlái hěn hǎo! zuìjìn zěnmeyàng?;You look great! How have you been?", expect: [["好"], ["忙"], ["不錯"]], hint: "還不錯，我在學中文。;hái búcuò, wǒ zài xué zhōngwén.;Not bad — I'm learning Chinese.", ok: "真的嗎？好棒！;zhēn de ma? hǎo bàng!;Really? Great!" },
    { npc: "學中文有意思嗎？;xué zhōngwén yǒu yìsi ma?;Is learning Chinese interesting?", expect: [["有意思"], ["很"]], hint: "很有意思！我一定會好好學。;hěn yǒu yìsi! wǒ yídìng huì hǎohǎo xué.;Very! I'll definitely keep at it.", ok: "加油！下次見！;jiāyóu! xià cì jiàn!;Keep it up! See you next time!" }
  ]
}
);
// labels: Book 1 lessons have no book/num set
LESSONS.forEach(L => { if (!L.book) { L.book = 1; L.num = L.id; } L.label = `Book ${L.book} · L${L.num}`; });
