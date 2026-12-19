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
    { npc: "你的手機在哪裡？;nǐ de shǒujī zài nǎlǐ?;Where's your phone?", expect: [["在"]], hint: "在桌子上面。;zài zhuōzi shàngmiàn.;On the table.", ok: "好！;hǎo!;OK!",
      reacts: [
        { if: [["不知道"], ["找不到"]], say: "沒關係，我們一起找！;méi guānxi, wǒmen yìqǐ zhǎo!;No worries, let's look together!" },
        { if: [["上面"], ["下面"], ["裡面"], ["旁邊"], ["後面"]], say: "好，我看到了！;hǎo, wǒ kàndào le!;OK, I can see it!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "因為我想用一下。;yīnwèi wǒ xiǎng yòng yíxià.;Because I'd like to use it for a sec." },
        { if: [["你的"], ["你呢"]], say: "我的手機在包包裡面。;wǒ de shǒujī zài bāobāo lǐmiàn.;Mine's in my bag." }
      ] },
    { npc: "（Ask where the toilet is）;;", expect: [["廁所"], ["哪裡"]], hint: "請問，廁所在哪裡？;qǐngwèn, cèsuǒ zài nǎlǐ?;Excuse me, where's the toilet?", ok: "在後面。;zài hòumiàn.;It's at the back.",
      reacts: [
        { if: [["廁所", "哪"], ["廁所", "嗎"]], say: "廁所喔？很近！;cèsuǒ o? hěn jìn!;The toilet? It's close by!" }
      ],
      qa: [
        { if: [["廁所"], ["洗手間"]], say: "就在後面，右邊。;jiù zài hòumiàn, yòubiān.;Just at the back, on the right." },
        { if: [["哪"]], say: "你看，就在那裡！;nǐ kàn, jiù zài nàlǐ!;Look, it's just there!" }
      ] },
    { npc: "我的鑰匙找不到！;wǒ de yàoshi zhǎo bú dào!;I can't find my keys!", expect: [["找"], ["看"], ["在"]], hint: "你去沙發後面找一下。;nǐ qù shāfā hòumiàn zhǎo yíxià.;Have a look behind the sofa.", ok: "找到了！謝謝！;zhǎodào le! xièxie!;Found them! Thanks!",
      reacts: [
        { if: [["不知道"]], say: "怎麼辦……啊，找到了！;zěnme bàn…… a, zhǎodào le!;What do I do… oh, found them!" },
        { if: [["沙發"], ["桌子"], ["包包"], ["後面"], ["下面"], ["裡面"]], say: "我看看……找到了！謝謝！;wǒ kànkàn…… zhǎodào le! xièxie!;Let me look… found them! Thanks!" }
      ],
      qa: [
        { if: [["你找"], ["你看"], ["找過"]], say: "找過了，可是剛剛沒看到。;zhǎo guò le, kěshì gānggāng méi kàndào.;I had looked, but I didn't spot them." },
        { if: [["哪"]], say: "在我的包包裡面，哈哈！;zài wǒ de bāobāo lǐmiàn, hāhā!;They were in my bag all along, haha!" }
      ] }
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
    { npc: "他們是誰？;tāmen shì shéi?;Who are they? (showing a photo)", expect: [["是"]], hint: "他們是我爸爸和媽媽。;tāmen shì wǒ bàba hàn māma.;They're my dad and mum.", ok: "喔，好可愛！;ō, hǎo kě'ài!;Aww, cute!",
      reacts: [
        { if: [["不是"], ["不知道"]], say: "喔，這樣啊！;ō, zhèyàng a!;Oh, I see!" },
        { if: [["爸爸"], ["媽媽"]], say: "你爸爸媽媽好可愛喔！;nǐ bàba māma hǎo kě'ài o!;Your mum and dad look lovely!" },
        { if: [["哥哥"], ["姐"], ["姊"], ["弟弟"], ["妹妹"]], say: "你們長得很像！;nǐmen zhǎng de hěn xiàng!;You look so alike!" },
        { if: [["朋友"], ["同學"]], say: "喔，是你的好朋友啊！;ō, shì nǐ de hǎo péngyǒu a!;Oh, your good friends!" }
      ],
      qa: [
        { if: [["你呢"], ["你家"], ["你的"]], say: "我家有爸爸、媽媽和一個弟弟。;wǒ jiā yǒu bàba, māma hé yí ge dìdi.;My family is Mum, Dad and a younger brother." },
        { if: [["可愛嗎"], ["好看嗎"]], say: "很可愛啊！;hěn kě'ài a!;Very cute!" }
      ] },
    { npc: "左邊這個小孩是你，對不對？;zuǒbiān zhè ge xiǎohái shì nǐ, duì bú duì?;The kid on the left is you, right?", expect: [["對"], ["是"], ["不"]], hint: "對，那時候我五歲。;duì, nà shíhòu wǒ wǔ suì.;Yes, I was five then.", ok: "哈哈！;hāhā!;Haha!",
      reacts: [
        { if: [["不是"], ["不對"]], say: "啊，我看錯了！;a, wǒ kàn cuò le!;Oops, I got that wrong!" },
        { if: [["對"], ["是"]], say: "你小時候好可愛喔！;nǐ xiǎo shíhòu hǎo kě'ài o!;You were so cute as a kid!" }
      ],
      qa: [
        { if: [["怎麼知道"], ["為什麼"]], say: "因為你們笑得一樣啊！;yīnwèi nǐmen xiào de yíyàng a!;Because you've got the same smile!" },
        { if: [["你呢"], ["你小時候"]], say: "我小時候很胖，哈哈！;wǒ xiǎo shíhòu hěn pàng, hāhā!;I was chubby as a kid, haha!" }
      ] },
    { npc: "我們一起拍照吧！;wǒmen yìqǐ pāi zhào ba!;Let's take a photo together!", expect: [["好"]], hint: "好啊！;hǎo a!;Sure!", ok: "一、二、三，笑！📸;yī, èr, sān, xiào!;One, two, three, smile!",
      reacts: [
        { if: [["不好"], ["不要"]], say: "好啦，那下次再拍！;hǎo la, nà xià cì zài pāi!;OK, next time then!" }
      ],
      qa: [
        { if: [["手機"], ["相機"]], say: "用我的手機拍吧！;yòng wǒ de shǒujī pāi ba!;Let's use my phone!" },
        { if: [["哪"]], say: "就在這裡拍吧！;jiù zài zhèlǐ pāi ba!;Let's take it right here!" },
        { if: [["好看嗎"], ["可以嗎"]], say: "很好看！;hěn hǎokàn!;Looks great!" }
      ] }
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
    { npc: "你怎麼去上班？;nǐ zěnme qù shàngbān?;How do you get to work?", expect: [["去"], ["坐"], ["開車"], ["走路"], ["騎"], ["搭"]], hint: "我開車去。/ 我搭捷運去。;wǒ kāi chē qù. / wǒ dā jiéyùn qù.;I drive. / I take the MRT.", ok: "喔，好方便！;ō, hǎo fāngbiàn!;Oh, that's convenient!",
      reacts: [
        { if: [["不去"], ["不上班"], ["沒有工作"], ["退休"]], say: "喔，那你不用早起，真好！;ō, nà nǐ bú yòng zǎo qǐ, zhēn hǎo!;Oh, so no early mornings — lovely!" },
        { if: [["走路"]], say: "走路去？那一定很近！;zǒulù qù? nà yídìng hěn jìn!;You walk? It must be close!" },
        { if: [["騎"]], say: "騎車要小心喔！;qí chē yào xiǎoxīn o!;Be careful on the bike!" },
        { if: [["開車"]], say: "開車很方便，可是停車很難！;kāi chē hěn fāngbiàn, kěshì tíngchē hěn nán!;Driving's handy, but parking's a pain!" }
      ],
      qa: [
        { if: [["多久"], ["幾分鐘"]], say: "我搭捷運要二十分鐘。;wǒ dā jiéyùn yào èrshí fēnzhōng.;The MRT takes me twenty minutes." },
        { if: [["在哪"], ["哪裡"]], say: "我在台北車站附近上班。;wǒ zài Táiběi chēzhàn fùjìn shàngbān.;I work near Taipei Main Station." },
        { if: [["你呢"], ["你怎麼"]], say: "我搭捷運去上班。;wǒ dā jiéyùn qù shàngbān.;I take the MRT to work." }
      ] },
    { npc: "你家遠不遠？;nǐ jiā yuǎn bù yuǎn?;Is your home far?", expect: [["遠"], ["近"]], hint: "我家很近。;wǒ jiā hěn jìn.;My home is close.", ok: "這樣啊！;zhèyàng a!;I see!",
      reacts: [
        { if: [["不遠"], ["近"]], say: "真好！很方便！;zhēn hǎo! hěn fāngbiàn!;Lucky you! Very handy!" },
        { if: [["遠"]], say: "辛苦了！;xīnkǔ le!;That must be tiring!" }
      ],
      qa: [
        { if: [["住在哪"], ["哪裡"]], say: "我住在台北。;wǒ zhù zài Táiběi.;I live in Taipei." },
        { if: [["你家"], ["你呢"]], say: "我家不遠，走路十分鐘。;wǒ jiā bù yuǎn, zǒulù shí fēnzhōng.;Mine's not far — ten minutes on foot." }
      ] },
    { npc: "週末我們騎腳踏車去河邊，好不好？;zhōumò wǒmen qí jiǎotàchē qù hébiān, hǎo bù hǎo?;Shall we cycle to the riverside at the weekend?", expect: [["好"]], hint: "好啊！;hǎo a!;Sure!", ok: "太好了！🚲;tài hǎo le!;Great!",
      reacts: [
        { if: [["沒有腳踏車"], ["沒有車"]], say: "沒關係，可以騎YouBike！;méi guānxi, kěyǐ qí YouBike!;No worries, we can ride YouBikes!" },
        { if: [["不會"]], say: "沒關係，我教你！;méi guānxi, wǒ jiāo nǐ!;No worries, I'll teach you!" },
        { if: [["不好"], ["不要"], ["不能"], ["不行"]], say: "沒關係，下次再去！;méi guānxi, xià cì zài qù!;No worries, another time!" }
      ],
      qa: [
        { if: [["幾點"], ["什麼時候"]], say: "星期六早上九點見！;xīngqíliù zǎoshàng jiǔ diǎn jiàn!;See you Saturday at nine a.m.!" },
        { if: [["哪"], ["河邊"]], say: "我們去淡水河邊騎。;wǒmen qù Dànshuǐ hébiān qí.;Let's ride along the Tamsui River." },
        { if: [["你有"]], say: "有啊，我有一台藍色的。;yǒu a, wǒ yǒu yì tái lánsè de.;Yes, I've got a blue one." }
      ] }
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
    { npc: "（Phone rings — answer it!）;;", expect: [["喂"], ["你好"]], hint: "喂，你好。;wéi, nǐ hǎo.;Hello?", ok: "你好！請問小美在嗎？;nǐ hǎo! qǐngwèn Xiǎoměi zài ma?;Hi! Is Xiaomei there?",
      qa: [
        { if: [["哪位"], ["誰"]], say: "我是她的同學，我姓王。;wǒ shì tā de tóngxué, wǒ xìng Wáng.;I'm her classmate — my surname's Wang." },
        { if: [["好嗎"]], say: "我很好，謝謝！;wǒ hěn hǎo, xièxie!;I'm fine, thanks!" }
      ] },
    { npc: "請問您貴姓？;qǐngwèn nín guì xìng?;May I ask your surname?", expect: [["姓"], ["我叫"]], hint: "我姓 ___。;wǒ xìng ___.;My surname is ___.", ok: "好，謝謝您。;hǎo, xièxie nín.;OK, thank you.",
      reacts: [
        { if: [["姓陳"]], say: "姓陳啊，跟陳太太一樣！;xìng Chén a, gēn Chén tàitai yíyàng!;Chen — same as Mrs Chen!" },
        { if: [["姓"], ["我叫"]], say: "好，我知道了，謝謝您！;hǎo, wǒ zhīdào le, xièxie nín!;Right, got it — thank you!" }
      ],
      qa: [
        { if: [["什麼事"], ["為什麼"]], say: "我想請小美吃飯。;wǒ xiǎng qǐng Xiǎoměi chī fàn.;I'd like to take Xiaomei out for a meal." },
        { if: [["你呢"], ["您呢"], ["你貴姓"], ["您貴姓"], ["你姓"]], say: "我姓王，叫我小王就好。;wǒ xìng Wáng, jiào wǒ Xiǎo Wáng jiù hǎo.;I'm Wang — just call me Xiao Wang." }
      ] },
    { npc: "我們加LINE好不好？;wǒmen jiā LINE hǎo bù hǎo?;Shall we add each other on LINE?", expect: [["好"], ["可以"]], hint: "好啊！;hǎo a!;Sure!", ok: "掰掰！;bāi bāi!;Bye!",
      reacts: [
        { if: [["不好"], ["不要"], ["不可以"], ["不行"]], say: "沒關係，打電話也可以！;méi guānxi, dǎ diànhuà yě kěyǐ!;No problem — phoning works too!" },
        { if: [["好"], ["可以"]], say: "太好了！我加你，掰掰！;tài hǎo le! wǒ jiā nǐ, bāi bāi!;Great! I'll add you — bye!" }
      ],
      qa: [
        { if: [["號碼"], ["ID"], ["id"]], say: "我用手機號碼加你。;wǒ yòng shǒujī hàomǎ jiā nǐ.;I'll add you by phone number." },
        { if: [["你有"], ["你也"]], say: "有啊，台灣很多人都用LINE！;yǒu a, Táiwān hěn duō rén dōu yòng LINE!;Sure — lots of people in Taiwan use LINE!" }
      ] }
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
    { npc: "請你自我介紹一下。;qǐng nǐ zìwǒ jièshào yíxià.;Please introduce yourself.", expect: [["我叫"], ["我是"]], hint: "大家好，我叫 ___，我是英國人。;dàjiā hǎo, wǒ jiào ___, wǒ shì Yīngguó rén.;Hi everyone, I'm ___, I'm British.", ok: "歡迎歡迎！;huānyíng huānyíng!;Welcome!",
      reacts: [
        { if: [["英國"]], say: "英國人啊，歡迎來我們班！;Yīngguó rén a, huānyíng lái wǒmen bān!;British — welcome to our class!" },
        { if: [["美國"], ["加拿大"], ["澳洲"], ["愛爾蘭"]], say: "好遠喔！歡迎歡迎！;hǎo yuǎn o! huānyíng huānyíng!;That's a long way! Welcome!" }
      ],
      qa: [
        { if: [["你呢"], ["你叫"], ["你是"]], say: "我叫小美，我是臺灣人。;wǒ jiào Xiǎoměi, wǒ shì Táiwān rén.;I'm Xiaomei — I'm Taiwanese." }
      ] },
    { npc: "你最喜歡做什麼？;nǐ zuì xǐhuān zuò shénme?;What do you like doing most?", expect: [["喜歡"]], hint: "我最喜歡游泳。;wǒ zuì xǐhuān yóuyǒng.;I like swimming most.", ok: "真不錯！;zhēn búcuò!;Sounds great!",
      reacts: [
        { if: [["不喜歡"]], say: "這樣啊，了解！;zhèyàng a, liǎojiě!;I see — got it!" },
        { if: [["游泳"]], say: "游泳很好！我也喜歡游泳！;yóuyǒng hěn hǎo! wǒ yě xǐhuān yóuyǒng!;Swimming's great! I love it too!" },
        { if: [["看電影"], ["唱歌"], ["打球"], ["運動"], ["爬山"]], say: "我也喜歡！下次一起去吧！;wǒ yě xǐhuān! xià cì yìqǐ qù ba!;Me too! Let's go together next time!" },
        { if: [["吃"], ["睡覺"]], say: "哈哈，我也是！;hāhā, wǒ yě shì!;Haha, me too!" }
      ],
      qa: [
        { if: [["你呢"], ["你最喜歡"], ["你喜歡"]], say: "我最喜歡唱歌和看電影。;wǒ zuì xǐhuān chàng gē hé kàn diànyǐng.;I love singing and watching films." }
      ] },
    { npc: "歡迎來臺灣！;huānyíng lái Táiwān!;Welcome to Taiwan!", expect: [["謝"], ["高興"]], hint: "謝謝！很高興認識你。;xièxie! hěn gāoxìng rènshì nǐ.;Thanks! Nice to meet you.", ok: "😊",
      reacts: [
        { if: [["高興"], ["認識"]], say: "我也很高興認識你！;wǒ yě hěn gāoxìng rènshì nǐ!;Nice to meet you too!" }
      ],
      qa: [
        { if: [["好吃"], ["吃什麼"]], say: "一定要吃牛肉麵和小籠包！;yídìng yào chī niúròu miàn hé xiǎolóngbāo!;You must try beef noodles and xiaolongbao!" },
        { if: [["好玩"], ["哪裡"]], say: "台北101和夜市都很好玩！;Táiběi yī líng yī hé yèshì dōu hěn hǎowán!;Taipei 101 and the night markets are great fun!" }
      ] }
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
    { npc: "你做什麼工作？;nǐ zuò shénme gōngzuò?;What do you do for work?", expect: [["是"], ["在"], ["工作"], ["上班"]], hint: "我是老師。/ 我在銀行工作。;wǒ shì lǎoshī. / wǒ zài yínháng gōngzuò.;I'm a teacher. / I work at a bank.", ok: "好厲害！;hǎo lìhài!;Impressive!",
      reacts: [
        { if: [["沒有工作"], ["沒工作"], ["不工作"], ["退休"]], say: "那你有很多時間，真好！;nà nǐ yǒu hěn duō shíjiān, zhēn hǎo!;So you've got lots of time — lovely!" },
        { if: [["學生"]], say: "學生啊，加油喔！;xuéshēng a, jiāyóu o!;A student — keep it up!" },
        { if: [["老師"]], say: "老師很辛苦喔！;lǎoshī hěn xīnkǔ o!;Teaching is hard work!" }
      ],
      qa: [
        { if: [["忙不忙"], ["忙嗎"], ["累"]], say: "有時候很忙，可是我很喜歡。;yǒu shíhòu hěn máng, kěshì wǒ hěn xǐhuān.;Sometimes busy, but I like it." },
        { if: [["你呢"], ["你做"], ["你是"]], say: "我在一家公司上班。;wǒ zài yì jiā gōngsī shàngbān.;I work at a company." }
      ] },
    { npc: "你爸爸媽媽呢？;nǐ bàba māma ne?;What about your parents?", expect: [["爸爸"], ["媽媽"], ["退休"]], hint: "我爸爸媽媽退休了。;wǒ bàba māma tuìxiū le.;My parents are retired.", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["不在"], ["過世"], ["走了"]], say: "喔，對不起。;ō, duìbùqǐ.;Oh, I'm so sorry." },
        { if: [["退休"]], say: "退休了，真好！可以常常出去玩。;tuìxiū le, zhēn hǎo! kěyǐ chángcháng chūqù wán.;Retired — lovely! They can get out and about." },
        { if: [["生意"]], say: "做生意喔，好厲害！;zuò shēngyì o, hǎo lìhài!;Running a business — impressive!" }
      ],
      qa: [
        { if: [["你爸爸"], ["你媽媽"], ["你呢"]], say: "我爸爸是老師，媽媽做生意。;wǒ bàba shì lǎoshī, māma zuò shēngyì.;My dad's a teacher and my mum runs a business." }
      ] },
    { npc: "你以後想做什麼？;nǐ yǐhòu xiǎng zuò shénme?;What do you want to do in the future?", expect: [["想"]], hint: "我以後想住在臺灣。;wǒ yǐhòu xiǎng zhù zài Táiwān.;I'd like to live in Taiwan.", ok: "加油！;jiāyóu!;Go for it!",
      reacts: [
        { if: [["不知道"], ["不想"]], say: "沒關係，慢慢想！;méi guānxi, mànmàn xiǎng!;No rush — take your time!" },
        { if: [["臺灣"], ["台灣"]], say: "太好了，歡迎你來！;tài hǎo le, huānyíng nǐ lái!;Brilliant — you'd be very welcome!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "因為我想多認識你！;yīnwèi wǒ xiǎng duō rènshì nǐ!;Because I'd like to get to know you!" },
        { if: [["你呢"], ["你想"], ["你以後"]], say: "我想開一家小咖啡店。;wǒ xiǎng kāi yì jiā xiǎo kāfēi diàn.;I'd like to open a little café." }
      ] }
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
    { npc: "歡迎光臨！你要買什麼？;huānyíng guānglín! nǐ yào mǎi shénme?;Welcome! What would you like?", expect: [["要"], ["買"]], hint: "我要買水果。;wǒ yào mǎi shuǐguǒ.;I'd like some fruit.", ok: "好的！;hǎo de!;Sure!",
      reacts: [
        { if: [["不要"], ["不買"]], say: "好，慢慢看！;hǎo, mànmàn kàn!;Sure, take your time!" },
        { if: [["水果"], ["蘋果"], ["香蕉"]], say: "水果在後面喔！;shuǐguǒ zài hòumiàn o!;The fruit's at the back!" },
        { if: [["牛奶"], ["麵包"], ["飲料"]], say: "在那邊，左邊！;zài nàbiān, zuǒbiān!;Over there, on the left!" }
      ],
      qa: [
        { if: [["多少錢"], ["幾塊"], ["貴"]], say: "蘋果一個三十塊。;píngguǒ yí ge sānshí kuài.;Apples are 30 dollars each." },
        { if: [["有沒有"], ["有賣"]], say: "有啊，在那邊。;yǒu a, zài nàbiān.;Yes, over there." },
        { if: [["在哪"], ["哪裡"]], say: "在那邊，我帶你去。;zài nàbiān, wǒ dài nǐ qù.;Over there — I'll show you." }
      ] },
    { npc: "還要別的嗎？;hái yào bié de ma?;Anything else?", expect: [["要"], ["不用"], ["沒有"]], hint: "不用了，謝謝。這個多少錢？;bú yòng le, xièxie. zhè ge duōshǎo qián?;No thanks. How much is it?", ok: "好的！;hǎo de!;Sure!",
      reacts: [
        { if: [["不用"], ["不要"], ["沒有"]], say: "好的，沒問題！;hǎo de, méi wèntí!;Sure, no problem!" },
        { if: [["要"]], say: "好，你慢慢看！;hǎo, nǐ mànmàn kàn!;Sure, take your time!" }
      ],
      qa: [
        { if: [["多少錢"], ["幾塊"], ["一共"]], say: "一共一百塊。;yígòng yìbǎi kuài.;That's 100 dollars altogether." },
        { if: [["刷卡"]], say: "可以，刷卡也可以。;kěyǐ, shuākǎ yě kěyǐ.;Yes, cards are fine too." }
      ] },
    { npc: "要袋子嗎？;yào dàizi ma?;Do you need a bag?", expect: [["要"], ["不用"]], hint: "不用，謝謝。;bú yòng, xièxie.;No, thanks.", ok: "謝謝光臨！;xièxie guānglín!;Thanks for coming!",
      reacts: [
        { if: [["不用"], ["不要"]], say: "好，那你自己拿喔，謝謝光臨！;hǎo, nà nǐ zìjǐ ná o, xièxie guānglín!;OK, you'll carry them then — thanks for coming!" },
        { if: [["要"]], say: "好，袋子一塊錢。謝謝光臨！;hǎo, dàizi yí kuài qián. xièxie guānglín!;OK, the bag is one dollar. Thanks for coming!" }
      ],
      qa: [
        { if: [["多少錢"], ["要錢"], ["幾塊"]], say: "袋子一個一塊錢。;dàizi yí ge yí kuài qián.;Bags are one dollar each." }
      ] }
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
    { npc: "你餓不餓？;nǐ è bú è?;Are you hungry?", expect: [["餓"]], hint: "我很餓！;wǒ hěn è!;I'm starving!", ok: "那我們去吃飯吧！;nà wǒmen qù chī fàn ba!;Then let's go eat!",
      reacts: [
        { if: [["不餓"], ["不太餓"], ["還好"]], say: "那我們吃一點點就好！;nà wǒmen chī yì diǎndiǎn jiù hǎo!;Then let's just have a little something!" }
      ],
      qa: [
        { if: [["吃什麼"]], say: "你想吃什麼，我們就吃什麼！;nǐ xiǎng chī shénme, wǒmen jiù chī shénme!;Whatever you fancy, we'll have!" },
        { if: [["去哪"], ["哪裡"]], say: "附近有一家很好吃的店。;fùjìn yǒu yì jiā hěn hǎochī de diàn.;There's a really good place nearby." },
        { if: [["你呢"], ["你餓"]], say: "我也好餓喔！;wǒ yě hǎo è o!;I'm starving too!" }
      ] },
    { npc: "你想吃什麼？;nǐ xiǎng chī shénme?;What do you fancy?", expect: [["想吃"], ["吃"]], hint: "我想吃牛肉麵。;wǒ xiǎng chī niúròu miàn.;I fancy beef noodles.", ok: "好選擇！;hǎo xuǎnzé!;Good choice!",
      reacts: [
        { if: [["不想吃"], ["都可以"], ["隨便"]], say: "那我們吃牛肉麵吧！;nà wǒmen chī niúròu miàn ba!;Let's have beef noodles, then!" },
        { if: [["漢堡"], ["薯條"]], say: "好，我們去吃漢堡！;hǎo, wǒmen qù chī hànbǎo!;OK, burgers it is!" },
        { if: [["牛肉麵"]], say: "我也很喜歡牛肉麵！;wǒ yě hěn xǐhuān niúròu miàn!;I love beef noodles too!" }
      ],
      qa: [
        { if: [["哪裡"], ["哪家"]], say: "前面那家就很好吃。;qiánmiàn nà jiā jiù hěn hǎochī.;The place just ahead is really good." },
        { if: [["你呢"], ["你想"]], say: "我想吃牛肉麵！;wǒ xiǎng chī niúròu miàn!;I fancy beef noodles!" }
      ] },
    { npc: "要辣嗎？;yào là ma?;Spicy?", expect: [["辣"], ["要"], ["不"]], hint: "不要辣，謝謝。;bú yào là, xièxie.;Not spicy, thanks.", ok: "好喔！;hǎo o!;OK!",
      reacts: [
        { if: [["不要"], ["不辣"], ["不能"], ["不吃"]], say: "好，不辣！;hǎo, bú là!;OK, not spicy!" },
        { if: [["一點"], ["小辣"]], say: "好，一點點辣！;hǎo, yì diǎndiǎn là!;OK, just a little spicy!" },
        { if: [["要"], ["很辣"], ["大辣"]], say: "哇，你很會吃辣喔！;wa, nǐ hěn huì chī là o!;Wow, you can handle your spice!" }
      ],
      qa: [
        { if: [["辣不辣"], ["很辣嗎"], ["會辣嗎"]], say: "有一點辣，可是很好吃。;yǒu yìdiǎn là, kěshì hěn hǎochī.;A bit spicy, but delicious." },
        { if: [["你呢"], ["你要"], ["你吃"]], say: "我很喜歡辣，要大辣！;wǒ hěn xǐhuān là, yào dà là!;I love it hot — extra spicy for me!" }
      ] },
    { npc: "好吃嗎？;hǎochī ma?;Is it good?", expect: [["好吃"]], hint: "超好吃！;chāo hǎochī!;Super tasty!", ok: "😋",
      reacts: [
        { if: [["不好吃"], ["不太好吃"]], say: "真的嗎？下次我們吃別的！;zhēn de ma? xià cì wǒmen chī bié de!;Really? Next time we'll try something else!" },
        { if: [["太辣"], ["好辣"]], say: "哈哈，喝點水吧！;hāhā, hē diǎn shuǐ ba!;Haha, have some water!" },
        { if: [["好吃"]], say: "對吧！我最喜歡這家！;duì ba! wǒ zuì xǐhuān zhè jiā!;Right? This is my favourite place!" }
      ],
      qa: [
        { if: [["多少錢"], ["貴"]], say: "不貴，我請你！;bú guì, wǒ qǐng nǐ!;Not expensive — my treat!" },
        { if: [["你的"], ["你呢"]], say: "我的也很好吃！;wǒ de yě hěn hǎochī!;Mine's tasty too!" }
      ] }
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
    { npc: "你喜歡什麼顏色？;nǐ xǐhuān shénme yánsè?;What colour do you like?", expect: [["色"]], hint: "我喜歡藍色。;wǒ xǐhuān lánsè.;I like blue.", ok: "很好看的顏色！;hěn hǎokàn de yánsè!;Lovely colour!",
      reacts: [
        { if: [["不喜歡"]], say: "哈哈，好，了解！;hāhā, hǎo, liǎojiě!;Haha, OK, noted!" },
        { if: [["藍"]], say: "我也喜歡藍色，像天空一樣！;wǒ yě xǐhuān lánsè, xiàng tiānkōng yíyàng!;I like blue too — like the sky!" },
        { if: [["紅"]], say: "紅色很漂亮，過年都用紅色！;hóngsè hěn piàoliàng, guònián dōu yòng hóngsè!;Red's lovely — it's everywhere at New Year!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "因為我想買新衣服！;yīnwèi wǒ xiǎng mǎi xīn yīfú!;Because I want to buy some new clothes!" },
        { if: [["你呢"], ["你喜歡"]], say: "我最喜歡綠色。;wǒ zuì xǐhuān lǜsè.;Green's my favourite." }
      ] },
    { npc: "你最喜歡哪個季節？;nǐ zuì xǐhuān nǎ ge jìjié?;Which season do you like best?", expect: [["天"]], hint: "我最喜歡秋天，很舒服。;wǒ zuì xǐhuān qiūtiān, hěn shūfú.;Autumn — it's comfortable.", ok: "不錯喔！;búcuò o!;Nice!",
      reacts: [
        { if: [["秋天"]], say: "對啊，秋天不冷也不熱！;duì a, qiūtiān bù lěng yě bú rè!;Yes, autumn's neither cold nor hot!" },
        { if: [["夏天"]], say: "夏天可以去海邊玩！;xiàtiān kěyǐ qù hǎibiān wán!;Summer's great for the beach!" },
        { if: [["冬天"]], say: "冬天可以吃火鍋，我也喜歡！;dōngtiān kěyǐ chī huǒguō, wǒ yě xǐhuān!;Winter means hotpot — I love it too!" },
        { if: [["春天"]], say: "春天有很多花，好漂亮！;chūntiān yǒu hěn duō huā, hǎo piàoliàng!;Spring has loads of flowers — so pretty!" }
      ],
      qa: [
        { if: [["下雪"], ["雪"]], say: "台灣的高山有時候會下雪。;Táiwān de gāoshān yǒu shíhòu huì xià xuě.;It sometimes snows on Taiwan's high mountains." },
        { if: [["臺灣"], ["台灣"]], say: "台灣的夏天很熱，冬天不太冷。;Táiwān de xiàtiān hěn rè, dōngtiān bú tài lěng.;Taiwan's summers are hot and its winters aren't too cold." },
        { if: [["你呢"], ["你最喜歡"]], say: "我最喜歡秋天，很舒服。;wǒ zuì xǐhuān qiūtiān, hěn shūfú.;Autumn — it's so comfortable." }
      ] },
    { npc: "英國的春天漂亮嗎？;Yīngguó de chūntiān piàoliàng ma?;Is spring in the UK pretty?", expect: [["漂亮"], ["不錯"], ["很"]], hint: "很漂亮，有很多花。;hěn piàoliàng, yǒu hěn duō huā.;Very pretty — lots of flowers.", ok: "我好想去看！;wǒ hǎo xiǎng qù kàn!;I'd love to see it!",
      reacts: [
        { if: [["不漂亮"], ["不太"]], say: "真的嗎？我還是想去看看！;zhēn de ma? wǒ háishì xiǎng qù kànkàn!;Really? I'd still like to see it!" },
        { if: [["雨"]], say: "哈哈，下雨也沒關係！;hāhā, xià yǔ yě méi guānxi!;Haha, a bit of rain's fine!" },
        { if: [["花"]], say: "我好想去看花！;wǒ hǎo xiǎng qù kàn huā!;I'd love to go and see the flowers!" }
      ],
      qa: [
        { if: [["去過"]], say: "還沒有，我很想去！;hái méiyǒu, wǒ hěn xiǎng qù!;Not yet — I'd love to go!" },
        { if: [["臺灣"], ["台灣"]], say: "台灣的春天也很漂亮，陽明山有很多花。;Táiwān de chūntiān yě hěn piàoliàng, Yángmíngshān yǒu hěn duō huā.;Spring's lovely in Taiwan too — Yangmingshan is full of flowers." }
      ] }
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
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["快樂"], ["恭喜"]], hint: "新年快樂，恭喜發財！;xīnnián kuàilè, gōngxǐ fācái!;Happy New Year, prosperity to you!", ok: "紅包拿來！哈哈！;hóngbāo ná lái! hāhā!;Red envelope, please! Haha!",
      reacts: [
        { if: [["恭喜發財"]], say: "恭喜發財，紅包拿來！哈哈！;gōngxǐ fācái, hóngbāo ná lái! hāhā!;Prosperity to you — red envelope, please! Haha!" },
        { if: [["你也"]], say: "謝謝！紅包拿來，哈哈！;xièxie! hóngbāo ná lái, hāhā!;Thanks! Red envelope, please — haha!" }
      ],
      qa: [
        { if: [["什麼意思"]], say: "恭喜發財就是希望你有很多錢！;gōngxǐ fācái jiù shì xīwàng nǐ yǒu hěn duō qián!;It means I hope you get rich!" },
        { if: [["紅包"]], say: "過年的時候，大人會給小孩紅包。;guònián de shíhòu, dàrén huì gěi xiǎohái hóngbāo.;At New Year, grown-ups give kids red envelopes." }
      ] },
    { npc: "過年你會做什麼？;guònián nǐ huì zuò shénme?;What will you do at New Year?", expect: [["會"], ["吃"], ["去"]], hint: "我會跟朋友一起吃年夜飯。;wǒ huì gēn péngyǒu yìqǐ chī niányè fàn.;I'll have New Year's Eve dinner with friends.", ok: "好棒！;hǎo bàng!;Lovely!",
      reacts: [
        { if: [["不會"], ["在家"], ["休息"], ["睡覺"]], say: "在家休息也很好！;zài jiā xiūxí yě hěn hǎo!;Resting at home is nice too!" },
        { if: [["年夜飯"], ["吃"]], say: "年夜飯很好吃，有很多菜！;niányè fàn hěn hǎochī, yǒu hěn duō cài!;New Year's Eve dinner is so good — lots of dishes!" },
        { if: [["旅行"], ["出國"], ["玩"]], say: "好棒，玩得開心！;hǎo bàng, wán de kāixīn!;Lovely — have fun!" }
      ],
      qa: [
        { if: [["吃什麼"]], say: "我們會吃魚，希望年年有餘。;wǒmen huì chī yú, xīwàng niánnián yǒu yú.;We eat fish — it stands for plenty every year." },
        { if: [["放幾天"], ["放假"]], say: "春節大概放一個星期。;Chūnjié dàgài fàng yí ge xīngqí.;Lunar New Year is usually about a week off." },
        { if: [["你呢"], ["你會"]], say: "我會回家跟家人吃年夜飯。;wǒ huì huí jiā gēn jiārén chī niányè fàn.;I'll go home for dinner with my family." }
      ] },
    { npc: "英國人過年會放鞭炮嗎？;Yīngguó rén guònián huì fàng biānpào ma?;Do British people set off firecrackers at New Year?", expect: [["會"], ["煙火"], ["不"]], hint: "我們會看煙火。;wǒmen huì kàn yānhuǒ.;We watch fireworks.", ok: "好有意思！;hǎo yǒu yìsi!;How interesting!",
      reacts: [
        { if: [["煙火"]], say: "哇，煙火好漂亮！;wa, yānhuǒ hǎo piàoliàng!;Wow, fireworks are so pretty!" },
        { if: [["不會"], ["不放"], ["沒有"]], say: "喔，這樣啊。台灣過年很熱鬧喔！;ō, zhèyàng a. Táiwān guònián hěn rènào o!;Oh, I see. New Year in Taiwan is really lively!" },
        { if: [["會"]], say: "真的嗎？好熱鬧喔！;zhēn de ma? hǎo rènào o!;Really? How lively!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "聽說是要把年獸嚇走！;tīngshuō shì yào bǎ niánshòu xià zǒu!;Legend says it scares off the Nian beast!" },
        { if: [["你們"], ["臺灣"], ["台灣"]], say: "會啊，有些人過年會放鞭炮。;huì a, yǒuxiē rén guònián huì fàng biānpào.;Yes, some people set off firecrackers at New Year." }
      ] }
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
    { npc: "早安！你昨天睡得好嗎？;zǎo ān! nǐ zuótiān shuì de hǎo ma?;Morning! Did you sleep well?", expect: [["好"], ["睏"], ["累"]], hint: "還好，可是我還是很睏。;hái hǎo, kěshì wǒ háishì hěn kùn.;OK, but I'm still sleepy.", ok: "早安！;zǎo ān!;Morning!",
      reacts: [
        { if: [["不好"], ["還好"], ["睏"], ["累"], ["沒睡"]], say: "喝杯咖啡吧！;hē bēi kāfēi ba!;Have a coffee!" },
        { if: [["好"], ["不錯"]], say: "太好了！;tài hǎo le!;Great!" }
      ],
      qa: [
        { if: [["幾點睡"]], say: "我昨天十一點就睡了。;wǒ zuótiān shíyī diǎn jiù shuì le.;I went to bed at eleven last night." },
        { if: [["你呢"], ["你睡"]], say: "我睡得很好，八個小時！;wǒ shuì de hěn hǎo, bā ge xiǎoshí!;I slept well — eight hours!" }
      ] },
    { npc: "你平常幾點起床？;nǐ píngcháng jǐ diǎn qǐchuáng?;What time do you usually get up?", expect: [["點"]], hint: "我平常七點起床。;wǒ píngcháng qī diǎn qǐchuáng.;I usually get up at seven.", ok: "了解！;liǎojiě!;Got it!",
      reacts: [
        { if: [["四點"], ["五點"], ["六點"]], say: "哇，好早喔！;wa, hǎo zǎo o!;Wow, that's early!" },
        { if: [["七點"], ["八點"]], say: "跟我差不多！;gēn wǒ chàbùduō!;About the same as me!" },
        { if: [["九點"], ["十點"], ["十一點"], ["十二點"], ["中午"]], say: "哈哈，你可以睡很久，真好！;hāhā, nǐ kěyǐ shuì hěn jiǔ, zhēn hǎo!;Haha, you get a good lie-in — lucky you!" }
      ],
      qa: [
        { if: [["週末"], ["星期六"]], say: "週末我睡到九點，哈哈！;zhōumò wǒ shuì dào jiǔ diǎn, hāhā!;At weekends I sleep till nine, haha!" },
        { if: [["你呢"], ["你幾點"]], say: "我平常七點半起床。;wǒ píngcháng qī diǎn bàn qǐchuáng.;I usually get up at half seven." }
      ] },
    { npc: "很晚了，該睡覺了。晚安！;hěn wǎn le, gāi shuìjiào le. wǎn ān!;It's late — time for bed. Good night!", expect: [["晚安"]], hint: "晚安！;wǎn ān!;Good night!", ok: "😴",
      reacts: [
        { if: [["明天見"]], say: "明天見，好夢！;míngtiān jiàn, hǎo mèng!;See you tomorrow — sweet dreams!" },
        { if: [["好夢"]], say: "你也是，好夢！;nǐ yě shì, hǎo mèng!;You too — sweet dreams!" }
      ],
      qa: [
        { if: [["明天"]], say: "明天早上八點見！;míngtiān zǎoshàng bā diǎn jiàn!;See you at eight tomorrow morning!" },
        { if: [["幾點"]], say: "已經十二點了！;yǐjīng shí'èr diǎn le!;It's already midnight!" }
      ] }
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
    { npc: "你家有寵物嗎？;nǐ jiā yǒu chǒngwù ma?;Do you have pets?", expect: [["有"], ["沒有"]], hint: "有，我有一隻貓。/ 沒有。;yǒu, wǒ yǒu yì zhī māo. / méiyǒu.;Yes, a cat. / No.", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["沒有"], ["沒"]], say: "沒關係，你可以來看我的狗！;méi guānxi, nǐ kěyǐ lái kàn wǒ de gǒu!;No worries — come and see my dog!" },
        { if: [["貓"]], say: "貓好可愛喔！;māo hǎo kě'ài o!;Cats are so cute!" },
        { if: [["狗"]], say: "我也有一隻狗！;wǒ yě yǒu yì zhī gǒu!;I've got a dog too!" },
        { if: [["有"]], say: "好可愛喔！;hǎo kě'ài o!;So cute!" }
      ],
      qa: [
        { if: [["你呢"], ["你家"], ["你有"]], say: "我有一隻小狗，叫豆豆。;wǒ yǒu yì zhī xiǎo gǒu, jiào Dòudòu.;I've got a little dog called Doudou." },
        { if: [["你喜歡"]], say: "我很喜歡狗！;wǒ hěn xǐhuān gǒu!;I love dogs!" }
      ] },
    { npc: "你去過台灣嗎？;nǐ qù guò Táiwān ma?;Have you ever been to Taiwan?", expect: [["去過"], ["沒"]], hint: "去過！/ 還沒去過。;qù guò! / hái méi qù guò.;Yes! / Not yet.", ok: "歡迎來玩！;huānyíng lái wán!;Come and visit any time!",
      reacts: [
        { if: [["沒去過"], ["還沒"], ["沒有"]], say: "那你一定要來玩！;nà nǐ yídìng yào lái wán!;Then you must come and visit!" },
        { if: [["去過"]], say: "真的嗎？歡迎再來玩！;zhēn de ma? huānyíng zài lái wán!;Really? Come back again soon!" }
      ],
      qa: [
        { if: [["英國"]], say: "還沒有，我很想去倫敦！;hái méiyǒu, wǒ hěn xiǎng qù Lúndūn!;Not yet — I'd love to go to London!" },
        { if: [["好玩"], ["哪裡"]], say: "台北、台南和花蓮都很好玩！;Táiběi, Táinán hé Huālián dōu hěn hǎowán!;Taipei, Tainan and Hualien are all great fun!" }
      ] },
    { npc: "你吃過臭豆腐嗎？;nǐ chī guò chòu dòufu ma?;Have you ever eaten stinky tofu?", expect: [["吃過"], ["沒"]], hint: "沒吃過，可是我想吃吃看！;méi chī guò, kěshì wǒ xiǎng chī chī kàn!;Never, but I'd like to try!", ok: "哈哈，很好吃喔！;hāhā, hěn hǎochī o!;Haha, it's tasty!",
      reacts: [
        { if: [["不喜歡"], ["不好吃"], ["很臭"], ["好臭"]], say: "哈哈，很多人都覺得很臭！;hāhā, hěn duō rén dōu juéde hěn chòu!;Haha, lots of people think it stinks!" },
        { if: [["沒吃過"], ["還沒"], ["沒有"]], say: "下次我帶你去吃吃看！;xià cì wǒ dài nǐ qù chī chī kàn!;Next time I'll take you to try it!" },
        { if: [["喜歡"], ["好吃"]], say: "我也是，臭臭的很好吃！;wǒ yě shì, chòuchòu de hěn hǎochī!;Me too — stinky but delicious!" }
      ],
      qa: [
        { if: [["好吃嗎"]], say: "外面脆脆的，很好吃！;wàimiàn cuìcuì de, hěn hǎochī!;It's crispy outside — really tasty!" },
        { if: [["哪裡"], ["在哪"]], say: "夜市就有賣。;yèshì jiù yǒu mài.;You can get it at night markets." },
        { if: [["你呢"], ["你吃過"], ["你喜歡"]], say: "我很喜歡，常常吃！;wǒ hěn xǐhuān, chángcháng chī!;I love it — I have it all the time!" }
      ] }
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
    { npc: "（You're lost — ask for help）;;", expect: [["迷路"], ["請問"], ["不好意思"]], hint: "不好意思，我迷路了。請問捷運站在哪裡？;bù hǎoyìsi, wǒ mílù le. qǐngwèn jiéyùn zhàn zài nǎlǐ?;Excuse me, I'm lost. Where's the MRT station?", ok: "沒關係，我幫你！;méi guānxi, wǒ bāng nǐ!;No worries, I'll help you!",
      reacts: [
        { if: [["捷運"]], say: "捷運站喔？往前走，然後左轉。;jiéyùn zhàn o? wǎng qián zǒu, ránhòu zuǒ zhuǎn.;The MRT? Go straight, then turn left." },
        { if: [["廁所"], ["洗手間"]], say: "廁所在前面，右邊。;cèsuǒ zài qiánmiàn, yòubiān.;The toilet's straight ahead, on the right." },
        { if: [["火車站"], ["公車站"]], say: "往前走，然後右轉。;wǎng qián zǒu, ránhòu yòu zhuǎn.;Go straight, then turn right." }
      ],
      qa: [
        { if: [["遠"]], say: "不遠，很近！;bù yuǎn, hěn jìn!;Not far — very close!" },
        { if: [["捷運"], ["廁所"], ["洗手間"], ["火車站"], ["公車站"]], say: "走路五分鐘就到了。;zǒulù wǔ fēnzhōng jiù dào le.;It's just a five-minute walk." },
        { if: [["哪"]], say: "我帶你去吧！;wǒ dài nǐ qù ba!;Let me take you there!" }
      ] },
    { npc: "你要喝咖啡還是茶？;nǐ yào hē kāfēi háishì chá?;Coffee or tea?", expect: [["咖啡"], ["茶"]], hint: "我要喝茶。;wǒ yào hē chá.;Tea, please.", ok: "好！;hǎo!;OK!",
      reacts: [
        { if: [["不要"], ["都不"], ["不喝"]], say: "好，那喝水吧！;hǎo, nà hē shuǐ ba!;OK, have some water then!" },
        { if: [["咖啡"]], say: "好，我也想喝咖啡！;hǎo, wǒ yě xiǎng hē kāfēi!;OK, I fancy a coffee too!" },
        { if: [["茶"]], say: "好，台灣的茶很好喝喔！;hǎo, Táiwān de chá hěn hǎohē o!;OK — Taiwanese tea is lovely!" }
      ],
      qa: [
        { if: [["奶茶"], ["珍珠"]], say: "有啊，珍珠奶茶也可以！;yǒu a, zhēnzhū nǎichá yě kěyǐ!;Sure, bubble tea's fine too!" },
        { if: [["冰"], ["熱"]], say: "冰的熱的都有喔！;bīng de rè de dōu yǒu o!;We've got both iced and hot!" },
        { if: [["糖"]], say: "糖在旁邊，自己加喔！;táng zài pángbiān, zìjǐ jiā o!;Sugar's next to it — help yourself!" },
        { if: [["你呢"], ["你要"], ["你喝"]], say: "我要喝咖啡。;wǒ yào hē kāfēi.;I'll have coffee." }
      ] },
    { npc: "你為什麼想學中文？;nǐ wèishénme xiǎng xué zhōngwén?;Why do you want to learn Chinese?", expect: [["因為"]], hint: "因為我有臺灣朋友。;yīnwèi wǒ yǒu Táiwān péngyǒu.;Because I have Taiwanese friends.", ok: "好棒喔！;hǎo bàng o!;That's great!",
      reacts: [
        { if: [["朋友"]], say: "好棒喔，你的朋友一定很高興！;hǎo bàng o, nǐ de péngyǒu yídìng hěn gāoxìng!;Great — your friends must be so pleased!" },
        { if: [["工作"]], say: "好厲害，工作上很有用！;hǎo lìhài, gōngzuò shàng hěn yǒuyòng!;Impressive — it'll be really useful for work!" },
        { if: [["臺灣"], ["台灣"]], say: "太好了，歡迎你來台灣！;tài hǎo le, huānyíng nǐ lái Táiwān!;Brilliant — you'd be very welcome in Taiwan!" },
        { if: [["喜歡"], ["有意思"], ["好玩"]], say: "對啊，中文很有意思！;duì a, zhōngwén hěn yǒu yìsi!;Yes, Chinese is so interesting!" }
      ],
      qa: [
        { if: [["難"]], say: "中文有一點難，可是很有意思！;zhōngwén yǒu yìdiǎn nán, kěshì hěn yǒu yìsi!;Chinese is a bit hard, but really interesting!" },
        { if: [["你呢"], ["你學"], ["英文"]], say: "我在學英文，因為我想去英國。;wǒ zài xué Yīngwén, yīnwèi wǒ xiǎng qù Yīngguó.;I'm learning English because I want to go to the UK." }
      ] }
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
    { npc: "你住在哪裡？;nǐ zhù zài nǎlǐ?;Where do you live?", expect: [["住在"], ["在"]], hint: "我住在倫敦。;wǒ zhù zài Lúndūn.;I live in London.", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["台北"], ["臺北"]], say: "我也住在台北耶！;wǒ yě zhù zài Táiběi ye!;I live in Taipei too!" },
        { if: [["台灣"], ["臺灣"], ["台中"], ["台南"], ["高雄"], ["新北"]], say: "喔，那我們很近！;ō, nà wǒmen hěn jìn!;Oh, so we're not far apart!" },
        { if: [["倫敦"], ["英國"], ["美國"], ["澳洲"], ["加拿大"]], say: "好遠喔！我好想去看看！;hǎo yuǎn o! wǒ hǎo xiǎng qù kànkàn!;So far away! I'd love to visit!" }
      ],
      qa: [
        { if: [["你去過"]], say: "還沒有，可是我很想去！;hái méiyǒu, kěshì wǒ hěn xiǎng qù!;Not yet, but I'd love to!" },
        { if: [["你呢"], ["你住"]], say: "我住在台北。;wǒ zhù zài Táiběi.;I live in Taipei." }
      ] },
    { npc: "你常常回英國嗎？;nǐ chángcháng huí Yīngguó ma?;Do you often go back to the UK?", expect: [["次"], ["常常"], ["不"]], hint: "我一年回去一次。;wǒ yì nián huíqù yí cì.;I go back once a year.", ok: "了解！;liǎojiě!;I see!",
      reacts: [
        { if: [["不常"], ["很少"], ["不回"], ["沒有"]], say: "英國很遠，真的不容易。;Yīngguó hěn yuǎn, zhēn de bù róngyì.;The UK's so far — it really isn't easy." },
        { if: [["次"]], say: "你的家人一定很想你！;nǐ de jiārén yídìng hěn xiǎng nǐ!;Your family must miss you lots!" },
        { if: [["常常"]], say: "真好，可以常常看到家人！;zhēn hǎo, kěyǐ chángcháng kàndào jiārén!;Lovely — you get to see your family often!" }
      ],
      qa: [
        { if: [["多久"], ["幾個小時"], ["飛機"]], say: "坐飛機要十幾個小時。;zuò fēijī yào shí jǐ ge xiǎoshí.;The flight's well over ten hours." },
        { if: [["你呢"], ["你常常"], ["你回"]], say: "我一個月回家一次。;wǒ yí ge yuè huí jiā yí cì.;I go home once a month." }
      ] },
    { npc: "你去過台南嗎？;nǐ qù guò Táinán ma?;Have you been to Tainan?", expect: [["去過"], ["沒"]], hint: "還沒去過，我很想去！;hái méi qù guò, wǒ hěn xiǎng qù!;Not yet — I'd love to go!", ok: "台南的小吃很好吃喔！;Táinán de xiǎochī hěn hǎochī o!;Tainan street food is great!",
      reacts: [
        { if: [["沒去過"], ["還沒"], ["沒有"]], say: "下次一起去，台南小吃很好吃！;xià cì yìqǐ qù, Táinán xiǎochī hěn hǎochī!;Let's go together next time — Tainan street food is great!" },
        { if: [["去過"]], say: "好棒！台南很好玩吧！;hǎo bàng! Táinán hěn hǎowán ba!;Great! Tainan's fun, isn't it!" }
      ],
      qa: [
        { if: [["吃什麼"], ["小吃"], ["什麼好吃"]], say: "牛肉湯和擔仔麵都很有名！;niúròu tāng hé dànzǎi miàn dōu hěn yǒumíng!;Beef soup and danzai noodles are famous!" },
        { if: [["怎麼去"], ["多久"]], say: "坐高鐵大概兩個小時。;zuò gāotiě dàgài liǎng ge xiǎoshí.;About two hours by high-speed rail." },
        { if: [["你呢"], ["你去過"]], say: "去過啊，我外婆住在台南！;qù guò a, wǒ wàipó zhù zài Táinán!;Yes — my grandma lives in Tainan!" }
      ] }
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
    { npc: "你最喜歡什麼動物？;nǐ zuì xǐhuān shénme dòngwù?;What's your favourite animal?", expect: [["喜歡"]], hint: "我最喜歡熊貓，胖胖的，真可愛。;wǒ zuì xǐhuān xióngmāo, pàngpàng de, zhēn kě'ài.;Pandas — chubby and so cute.", ok: "好可愛！;hǎo kě'ài!;So cute!",
      reacts: [
        { if: [["不喜歡"]], say: "哈哈，好，了解！;hāhā, hǎo, liǎojiě!;Haha, OK, noted!" },
        { if: [["熊貓"]], say: "我也是！熊貓胖胖的，好可愛！;wǒ yě shì! xióngmāo pàngpàng de, hǎo kě'ài!;Me too! Pandas are so chubby and cute!" },
        { if: [["狗"], ["貓"]], say: "我也很喜歡，我家有一隻狗！;wǒ yě hěn xǐhuān, wǒ jiā yǒu yì zhī gǒu!;Me too — I've got a dog at home!" },
        { if: [["老虎"], ["獅子"]], say: "哇，好酷喔！;wa, hǎo kù o!;Wow, so cool!" }
      ],
      qa: [
        { if: [["動物園"], ["哪裡"]], say: "木柵動物園有熊貓喔！;Mùzhà dòngwùyuán yǒu xióngmāo o!;Taipei Zoo has pandas!" },
        { if: [["你呢"], ["你最喜歡"], ["你喜歡"]], say: "我最喜歡熊貓！;wǒ zuì xǐhuān xióngmāo!;Pandas are my favourite!" }
      ] },
    { npc: "你希望今年做什麼？;nǐ xīwàng jīnnián zuò shénme?;What do you hope to do this year?", expect: [["希望"], ["想"]], hint: "我希望可以去台灣玩。;wǒ xīwàng kěyǐ qù Táiwān wán.;I hope I can visit Taiwan.", ok: "加油！;jiāyóu!;Go for it!",
      reacts: [
        { if: [["不知道"]], say: "沒關係，慢慢想！;méi guānxi, mànmàn xiǎng!;No rush — take your time!" },
        { if: [["台灣"], ["臺灣"]], say: "歡迎歡迎！;huānyíng huānyíng!;You're welcome any time!" },
        { if: [["中文"]], say: "加油，你一定可以！;jiāyóu, nǐ yídìng kěyǐ!;Go for it — you can do it!" },
        { if: [["旅行"], ["玩"]], say: "好棒，玩得開心！;hǎo bàng, wán de kāixīn!;Lovely — have fun!" }
      ],
      qa: [
        { if: [["你呢"], ["你希望"], ["你想"]], say: "我希望今年可以去英國玩！;wǒ xīwàng jīnnián kěyǐ qù Yīngguó wán!;I hope I can visit the UK this year!" }
      ] },
    { npc: "我們週末去木柵動物園，好不好？;wǒmen zhōumò qù Mùzhà dòngwùyuán, hǎo bù hǎo?;Shall we go to Taipei Zoo at the weekend?", expect: [["好"]], hint: "好啊！我想看熊貓。;hǎo a! wǒ xiǎng kàn xióngmāo.;Sure! I want to see the pandas.", ok: "🐼",
      reacts: [
        { if: [["不好"], ["不要"], ["不行"], ["不能"]], say: "好吧，那下次再去！;hǎo ba, nà xià cì zài qù!;OK, next time then!" },
        { if: [["熊貓"]], say: "好，我們一起去看熊貓！;hǎo, wǒmen yìqǐ qù kàn xióngmāo!;Yes, let's go and see the pandas!" }
      ],
      qa: [
        { if: [["怎麼去"]], say: "坐捷運就可以到。;zuò jiéyùn jiù kěyǐ dào.;You can get there by MRT." },
        { if: [["幾點"], ["什麼時候"]], say: "星期六早上九點見！;xīngqíliù zǎoshàng jiǔ diǎn jiàn!;See you Saturday at nine a.m.!" },
        { if: [["多少錢"], ["票"]], say: "門票不貴喔！;ménpiào bú guì o!;Tickets aren't expensive!" }
      ] }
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
    { npc: "喂？聽得到嗎？;wéi? tīng de dào ma?;Hello? Can you hear me?", expect: [["聽得到"], ["可以"], ["聽"]], hint: "聽得到！好久不見！;tīng de dào! hǎo jiǔ bú jiàn!;Yes! Long time no see!", ok: "好久不見！;hǎo jiǔ bú jiàn!;Long time no see!",
      reacts: [
        { if: [["聽不到"], ["不清楚"]], say: "等一下……現在好一點了！;děng yíxià…… xiànzài hǎo yìdiǎn le!;Hang on… that's a bit better now!" },
        { if: [["好久不見"]], say: "對啊，好久不見！;duì a, hǎo jiǔ bú jiàn!;Yes, long time no see!" }
      ],
      qa: [
        { if: [["看得到"], ["看到"]], say: "看得到，你那邊很清楚！;kàn de dào, nǐ nàbiān hěn qīngchǔ!;Yes, I can see you clearly!" },
        { if: [["你呢"], ["你聽得到"]], say: "我也聽得到，很清楚！;wǒ yě tīng de dào, hěn qīngchǔ!;I can hear you too — loud and clear!" },
        { if: [["好嗎"]], say: "我很好，謝謝！;wǒ hěn hǎo, xièxie!;I'm fine, thanks!" }
      ] },
    { npc: "你看起來很好！最近怎麼樣？;nǐ kàn qǐlái hěn hǎo! zuìjìn zěnmeyàng?;You look great! How have you been?", expect: [["好"], ["忙"], ["不錯"]], hint: "還不錯，我在學中文。;hái búcuò, wǒ zài xué zhōngwén.;Not bad — I'm learning Chinese.", ok: "太好了！;tài hǎo le!;Great!",
      reacts: [
        { if: [["不好"], ["不太好"], ["累"]], say: "喔，要好好休息喔！;ō, yào hǎohǎo xiūxí o!;Oh, make sure you get some rest!" },
        { if: [["中文"]], say: "真的嗎？你的中文很好耶！;zhēn de ma? nǐ de zhōngwén hěn hǎo ye!;Really? Your Chinese is really good!" },
        { if: [["忙"]], say: "辛苦了，別太累喔！;xīnkǔ le, bié tài lèi o!;Sounds tiring — don't overdo it!" }
      ],
      qa: [
        { if: [["家人"], ["爸爸"], ["媽媽"]], say: "他們都很好，謝謝！;tāmen dōu hěn hǎo, xièxie!;They're all well, thanks!" },
        { if: [["你呢"], ["你最近"]], say: "我很好，最近工作有點忙。;wǒ hěn hǎo, zuìjìn gōngzuò yǒudiǎn máng.;I'm good — work's a bit busy lately." }
      ] },
    { npc: "學中文有意思嗎？;xué zhōngwén yǒu yìsi ma?;Is learning Chinese interesting?", expect: [["有意思"], ["很"]], hint: "很有意思！我一定會好好學。;hěn yǒu yìsi! wǒ yídìng huì hǎohǎo xué.;Very! I'll definitely keep at it.", ok: "加油！下次見！;jiāyóu! xià cì jiàn!;Keep it up! See you next time!",
      reacts: [
        { if: [["沒有意思"], ["沒意思"]], say: "沒關係，慢慢來！加油！;méi guānxi, mànmàn lái! jiāyóu!;No worries, take it slowly! Keep going!" },
        { if: [["難"]], say: "中文很難，可是你很棒！加油！;zhōngwén hěn nán, kěshì nǐ hěn bàng! jiāyóu!;It's hard, but you're doing brilliantly! Keep going!" },
        { if: [["有意思"], ["好玩"]], say: "太好了！加油，下次見！;tài hǎo le! jiāyóu, xià cì jiàn!;Brilliant! Keep it up — see you next time!" }
      ],
      qa: [
        { if: [["下次"], ["什麼時候"]], say: "下個星期再打給你！;xià ge xīngqí zài dǎ gěi nǐ!;I'll call you again next week!" },
        { if: [["幫"], ["教"]], say: "當然！我可以教你中文。;dāngrán! wǒ kěyǐ jiāo nǐ zhōngwén.;Of course! I can teach you Chinese." },
        { if: [["你呢"], ["英文"]], say: "我也在學英文，我們一起加油！;wǒ yě zài xué Yīngwén, wǒmen yìqǐ jiāyóu!;I'm learning English too — let's keep at it together!" }
      ] }
  ]
}
);
// labels: Book 1 lessons have no book/num set
LESSONS.forEach(L => { if (!L.book) { L.book = 1; L.num = L.id; } L.label = `Book ${L.book} · L${L.num}`; });
