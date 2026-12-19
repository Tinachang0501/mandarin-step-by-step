// Easy News (簡易新聞) — practice news reports about everyday life in Taiwan, written for learners.
// track: "news", ids from 2001. Extra field quiz: [{ q: "中文;English", opts: ["中文;English", …], a: index }].
// practice: true marks a written-for-learners report (not a real news story).
EXTRAS.push(
{
  id: 2001, track: "news", num: 1, practice: true, zh: "颱風要來了", py: "táifēng yào lái le", en: "A typhoon is on the way",
  goal: "News words for weather warnings, typhoon days off and staying safe.",
  dialogue: [
    ["主播", "各位觀眾晚安，歡迎收看今天的新聞。", "gèwèi guānzhòng wǎn'ān, huānyíng shōukàn jīntiān de xīnwén.", "Good evening, and welcome to today's news."],
    ["主播", "今年的第一個颱風，明天早上會靠近台灣東部。", "jīnnián de dì yī ge táifēng, míngtiān zǎoshàng huì kàojìn Táiwān dōngbù.", "This year's first typhoon will approach eastern Taiwan tomorrow morning."],
    ["主播", "氣象署說，風雨會越來越大，請大家不要去海邊和山上。", "qìxiàngshǔ shuō, fēngyǔ huì yuè lái yuè dà, qǐng dàjiā bú yào qù hǎibiān hé shān shàng.", "The weather service says the wind and rain will keep getting stronger, and asks people to stay away from the coast and the mountains."],
    ["主播", "很多縣市已經宣布，明天停班停課。", "hěn duō xiànshì yǐjīng xuānbù, míngtiān tíngbān tíngkè.", "Many cities and counties have already announced that work and school are cancelled tomorrow."],
    ["主播", "今天晚上，超市裡很多人在買水、泡麵和麵包。", "jīntiān wǎnshàng, chāoshì lǐ hěn duō rén zài mǎi shuǐ, pàomiàn hé miànbāo.", "This evening, supermarkets were full of people buying water, instant noodles and bread."],
    ["主播", "有民眾說：「放颱風假很開心，可是也要注意安全。」", "yǒu mínzhòng shuō: “fàng táifēngjià hěn kāixīn, kěshì yě yào zhùyì ānquán.”", "One member of the public said: “A typhoon day off is nice, but we have to stay safe too.”"],
    ["主播", "氣象署提醒，颱風天請待在家裡，把窗戶關好。", "qìxiàngshǔ tíxǐng, táifēng tiān qǐng dāi zài jiālǐ, bǎ chuānghù guān hǎo.", "The weather service reminds everyone to stay at home on typhoon days and shut their windows properly."]
  ],
  quiz: [
    { q: "颱風什麼時候會靠近台灣？;When will the typhoon approach Taiwan?", opts: ["明天早上;Tomorrow morning", "今天晚上;This evening", "下個星期;Next week"], a: 0 },
    { q: "明天很多人不用做什麼？;What don't many people have to do tomorrow?", opts: ["上班、上課;Go to work or school", "買東西;Go shopping", "關窗戶;Shut the windows"], a: 0 },
    { q: "超市裡的人在買什麼？;What are people buying at the supermarket?", opts: ["水和泡麵;Water and instant noodles", "衣服和鞋子;Clothes and shoes", "蛋糕和汽水;Cake and fizzy drinks"], a: 0 }
  ],
  vocab: [
    "各位|gèwèi|everyone (formal)|",
    "觀眾|guānzhòng|viewers|",
    "收看|shōukàn|to watch (a programme)|",
    "新聞|xīnwén|news|",
    "颱風|táifēng|typhoon|",
    "靠近|kàojìn|to approach|",
    "東部|dōngbù|the east|",
    "氣象署|qìxiàngshǔ|Central Weather Administration|",
    "越來越|yuè lái yuè|more and more|",
    "宣布|xuānbù|to announce|",
    "停班停課|tíngbān tíngkè|work and school cancelled|",
    "泡麵|pàomiàn|instant noodles|",
    "民眾|mínzhòng|member of the public|",
    "注意|zhùyì|to pay attention to|",
    "安全|ānquán|safety|",
    "提醒|tíxǐng|to remind|",
    "待|dāi|to stay|"
  ],
  tw: [
    "颱風假|táifēngjià|typhoon day off|Announced the evening before by each city or county.",
    "停電|tíngdiàn|power cut|",
    "防颱|fángtái|typhoon preparation|",
    "淹水|yānshuǐ|flooding|",
    "風雨很大|fēngyǔ hěn dà|strong wind and rain|"
  ],
  sentences: [
    "颱風|明天|早上|會|靠近|台灣|。;táifēng míngtiān zǎoshàng huì kàojìn Táiwān.;The typhoon will approach Taiwan tomorrow morning.",
    "風雨|會|越來越|大|。;fēngyǔ huì yuè lái yuè dà.;The wind and rain will keep getting stronger.",
    "明天|停班|停課|。;míngtiān tíngbān tíngkè.;Work and school are cancelled tomorrow.",
    "很多|人|在|買|水|和|泡麵|。;hěn duō rén zài mǎi shuǐ hé pàomiàn.;Lots of people are buying water and instant noodles.",
    "颱風天|請|待|在|家裡|。;táifēng tiān qǐng dāi zài jiālǐ.;Please stay at home on typhoon days.",
    "請|把|窗戶|關好|。;qǐng bǎ chuānghù guān hǎo.;Please shut the windows properly.",
    "*明天|放|颱風假|嗎|？;míngtiān fàng táifēngjià ma?;Is tomorrow a typhoon day off?"
  ],
  grammar: [
    { t: "越來越 + adjective", en: "“More and more …”.", ex: ["風雨會越來越大。"] },
    { t: "把 + object + verb + 好", en: "Do something properly / completely: 把窗戶關好 = shut the windows properly.", ex: ["把窗戶關好。"] },
    { t: "News openings", en: "各位觀眾晚安 is how evening news begins; 歡迎收看 = welcome to (the programme).", ex: ["各位觀眾晚安，歡迎收看今天的新聞。"] }
  ],
  roleplay: [
    { npc: "你看新聞了嗎？颱風要來了！;nǐ kàn xīnwén le ma? táifēng yào lái le!;Did you see the news? A typhoon's coming!", expect: [["看"], ["知道"], ["沒"]], hint: "看了，明天放颱風假嗎？;kàn le, míngtiān fàng táifēngjià ma?;Yes — is tomorrow a typhoon day off?", ok: "對啊，大家要小心喔！;duì a, dàjiā yào xiǎoxīn o!;Yeah — everyone needs to be careful!",
      reacts: [
        { if: [["沒看"], ["沒有"], ["不知道"], ["還沒"]], say: "真的啦！聽說明天早上會到。;zhēn de la! tīngshuō míngtiān zǎoshàng huì dào.;It's true! Apparently it arrives tomorrow morning." },
        { if: [["看了"], ["看到"], ["知道"]], say: "新聞說風雨會越來越大喔！;xīnwén shuō fēngyǔ huì yuè lái yuè dà o!;The news says the wind and rain will keep getting worse!" }
      ],
      qa: [
        { if: [["放假"], ["颱風假"], ["停班"], ["停課"], ["上班"], ["上課"]], say: "對，明天停班停課。;duì, míngtiān tíngbān tíngkè.;Yes — no work or school tomorrow." },
        { if: [["什麼時候"], ["幾點"]], say: "明天早上會靠近台灣東部。;míngtiān zǎoshàng huì kàojìn Táiwān dōngbù.;It'll approach eastern Taiwan tomorrow morning." },
        { if: [["哪"]], say: "聽說會先到東部。;tīngshuō huì xiān dào dōngbù.;Apparently it'll reach the east first." },
        { if: [["怕"]], say: "有一點，可是待在家裡就好。;yǒu yìdiǎn, kěshì dāi zài jiālǐ jiù hǎo.;A bit — but staying at home is fine." }
      ] },
    { npc: "你家有沒有準備水和吃的？;nǐ jiā yǒu méiyǒu zhǔnbèi shuǐ hé chī de?;Have you got water and food in?", expect: [["有"], ["沒"], ["準備"], ["買"]], hint: "還沒，我等一下去超市買。;hái méi, wǒ děng yíxià qù chāoshì mǎi.;Not yet — I'll pop to the supermarket in a bit.", ok: "颱風天要準備好喔！;táifēng tiān yào zhǔnbèi hǎo o!;Be ready for typhoon days!",
      reacts: [
        { if: [["還沒"], ["沒有"], ["沒"]], say: "快去吧，超市人很多喔！;kuài qù ba, chāoshì rén hěn duō o!;Go now — the supermarket's really busy!" },
        { if: [["泡麵"]], say: "泡麵是颱風天必備！;pàomiàn shì táifēng tiān bìbèi!;Instant noodles are a typhoon-day must!" },
        { if: [["有"], ["準備好"], ["買了"]], say: "很好，這樣就不用出門了！;hěn hǎo, zhèyàng jiù búyòng chūmén le!;Great — then you won't need to go out!" }
      ],
      qa: [
        { if: [["買什麼"], ["準備什麼"]], say: "水、泡麵、麵包，還有手電筒。;shuǐ, pàomiàn, miànbāo, hái yǒu shǒudiàntǒng.;Water, instant noodles, bread — and a torch." },
        { if: [["哪裡買"], ["在哪"]], say: "超市或便利商店都有。;chāoshì huò biànlì shāngdiàn dōu yǒu.;Supermarkets or convenience stores have it all." },
        { if: [["你呢"], ["你家"], ["你有"]], say: "我買了水、泡麵和麵包。;wǒ mǎi le shuǐ, pàomiàn hé miànbāo.;I've bought water, instant noodles and bread." }
      ] },
    { npc: "颱風天你要做什麼？;táifēng tiān nǐ yào zuò shénme?;What will you do on the typhoon day?", expect: [["在家"], ["看"], ["睡"], ["吃"], ["玩"], ["做"]], hint: "我要在家看電視，吃泡麵。;wǒ yào zài jiā kàn diànshì, chī pàomiàn.;Stay in, watch TV and eat instant noodles.", ok: "很好，注意安全喔！;hěn hǎo, zhùyì ānquán o!;Good plan — stay safe!",
      reacts: [
        { if: [["出去"], ["出門"], ["海邊"], ["山"]], say: "颱風天不要出門啦，很危險！;táifēng tiān bú yào chūmén la, hěn wéixiǎn!;Don't go out in a typhoon — it's dangerous!" },
        { if: [["泡麵"]], say: "颱風天就是要吃泡麵！;táifēng tiān jiù shì yào chī pàomiàn!;Typhoon days mean instant noodles!" },
        { if: [["睡"]], say: "睡覺最好了，哈哈！;shuìjiào zuì hǎo le, hāhā!;Sleeping's the best, haha!" },
        { if: [["電視"], ["追劇"], ["電影"], ["影集"]], say: "在家追劇也不錯！;zài jiā zhuījù yě búcuò!;Binge-watching at home sounds good!" }
      ],
      qa: [
        { if: [["上班"], ["上課"]], say: "不用，明天停班停課！;búyòng, míngtiān tíngbān tíngkè!;No — work and school are off tomorrow!" },
        { if: [["你呢"], ["你要"]], say: "我要在家追劇，吃泡麵！;wǒ yào zài jiā zhuījù, chī pàomiàn!;I'm staying in to binge-watch and eat instant noodles!" }
      ] }
  ]
},
{
  id: 2002, track: "news", num: 2, practice: true, zh: "跨年看煙火", py: "kuànián kàn yānhuǒ", en: "New Year's Eve fireworks",
  goal: "Talk about seeing in the New Year: crowds, countdowns, extra trains.",
  dialogue: [
    ["主播", "今天是十二月三十一日，很多人都在準備跨年。", "jīntiān shì shí'èr yuè sānshíyī rì, hěn duō rén dōu zài zhǔnbèi kuànián.", "Today is the 31st of December, and lots of people are getting ready to see in the New Year."],
    ["主播", "台北101附近從下午開始，就有很多民眾在等煙火。", "Táiběi yīlíngyī fùjìn cóng xiàwǔ kāishǐ, jiù yǒu hěn duō mínzhòng zài děng yānhuǒ.", "Since the afternoon, crowds have been waiting near Taipei 101 for the fireworks."],
    ["主播", "晚上十二點，大家會一起倒數：「五、四、三、二、一，新年快樂！」", "wǎnshàng shí'èr diǎn, dàjiā huì yìqǐ dàoshǔ: “wǔ, sì, sān, èr, yī, xīnnián kuàilè!”", "At midnight everyone will count down together: “Five, four, three, two, one — Happy New Year!”"],
    ["主播", "煙火只有幾分鐘，可是非常漂亮，每年都吸引很多外國遊客。", "yānhuǒ zhǐ yǒu jǐ fēnzhōng, kěshì fēicháng piàoliàng, měi nián dōu xīyǐn hěn duō wàiguó yóukè.", "The fireworks last only a few minutes, but they're stunning and attract lots of foreign visitors every year."],
    ["主播", "捷運今天晚上會加開班次，方便大家回家。", "jiéyùn jīntiān wǎnshàng huì jiākāi bāncì, fāngbiàn dàjiā huí jiā.", "The MRT will run extra trains tonight to help everyone get home."],
    ["主播", "警察提醒，人很多的時候，要小心自己的東西，也不要推擠。", "jǐngchá tíxǐng, rén hěn duō de shíhòu, yào xiǎoxīn zìjǐ de dōngxi, yě bú yào tuījǐ.", "Police remind people to look after their belongings in the crowds, and not to push."]
  ],
  quiz: [
    { q: "大家在哪裡等煙火？;Where are people waiting for the fireworks?", opts: ["台北101附近;Near Taipei 101", "台北車站;Taipei Main Station", "松山機場;Songshan Airport"], a: 0 },
    { q: "大家幾點一起倒數？;What time does everyone count down?", opts: ["晚上十二點;Midnight", "下午五點;5 p.m.", "早上八點;8 a.m."], a: 0 },
    { q: "捷運今天晚上會怎麼樣？;What will the MRT do tonight?", opts: ["加開班次;Run extra trains", "停駛;Stop running", "提早關門;Close early"], a: 0 }
  ],
  vocab: [
    "跨年|kuànián|to see in the New Year|",
    "煙火|yānhuǒ|fireworks|",
    "附近|fùjìn|near, nearby|",
    "倒數|dàoshǔ|to count down|",
    "新年快樂|xīnnián kuàilè|Happy New Year|",
    "吸引|xīyǐn|to attract|",
    "遊客|yóukè|tourist, visitor|",
    "加開|jiākāi|to add (extra services)|",
    "班次|bāncì|(train / bus) services|",
    "方便|fāngbiàn|convenient; to make it easy|",
    "警察|jǐngchá|police|",
    "小心|xiǎoxīn|to be careful|",
    "推擠|tuījǐ|to push and shove|"
  ],
  tw: [
    "跨年晚會|kuànián wǎnhuì|New Year's Eve concert|",
    "人擠人|rén jǐ rén|packed with people|",
    "新年新希望|xīnnián xīn xīwàng|New Year's resolution|",
    "元旦|Yuándàn|New Year's Day|A public holiday in Taiwan.",
    "卡位|kǎwèi|bag a good spot|"
  ],
  sentences: [
    "很多|人|在|準備|跨年|。;hěn duō rén zài zhǔnbèi kuànián.;Lots of people are getting ready to see in the New Year.",
    "大家|在|等|煙火|。;dàjiā zài děng yānhuǒ.;Everyone's waiting for the fireworks.",
    "晚上|十二|點|，|大家|會|一起|倒數|。;wǎnshàng shí'èr diǎn, dàjiā huì yìqǐ dàoshǔ.;At midnight everyone counts down together.",
    "煙火|非常|漂亮|。;yānhuǒ fēicháng piàoliàng.;The fireworks are stunning.",
    "捷運|會|加開|班次|。;jiéyùn huì jiākāi bāncì.;The MRT will run extra trains.",
    "要|小心|自己|的|東西|。;yào xiǎoxīn zìjǐ de dōngxi.;Look after your belongings.",
    "*新年|快樂|！|你|的|新年|新|希望|是|什麼|？;xīnnián kuàilè! nǐ de xīnnián xīn xīwàng shì shénme?;Happy New Year! What's your resolution?"
  ],
  grammar: [
    { t: "從…開始，就…", en: "“Ever since …, already …”.", ex: ["從下午開始，就有很多民眾在等煙火。"] },
    { t: "…的時候", en: "“When …”.", ex: ["人很多的時候，要小心自己的東西。"] },
    { t: "方便 + someone + verb", en: "Make it easy for someone to do something.", ex: ["方便大家回家。"] }
  ],
  roleplay: [
    { npc: "你今年要去哪裡跨年？;nǐ jīnnián yào qù nǎlǐ kuànián?;Where are you seeing in the New Year?", expect: [["去"], ["在家"], ["跨年"], ["看"]], hint: "我要去101看煙火。;wǒ yào qù yīlíngyī kàn yānhuǒ.;I'm going to watch the fireworks at 101.", ok: "人會很多喔，早點去！;rén huì hěn duō o, zǎo diǎn qù!;It'll be packed — go early!",
      reacts: [
        { if: [["在家"], ["不去"], ["不出"]], say: "在家看電視轉播也很好！;zài jiā kàn diànshì zhuǎnbò yě hěn hǎo!;Watching it on TV at home is nice too!" },
        { if: [["101"], ["一零一"]], say: "101的煙火很漂亮喔！;yīlíngyī de yānhuǒ hěn piàoliàng o!;The 101 fireworks are stunning!" }
      ],
      qa: [
        { if: [["捷運"], ["回家"]], say: "捷運晚上會加開班次。;jiéyùn wǎnshàng huì jiākāi bāncì.;The MRT runs extra trains that night." },
        { if: [["多久"], ["幾分鐘"]], say: "煙火只有幾分鐘，可是很漂亮！;yānhuǒ zhǐ yǒu jǐ fēnzhōng, kěshì hěn piàoliàng!;The fireworks only last a few minutes, but they're beautiful!" },
        { if: [["幾點"], ["什麼時候"]], say: "煙火是晚上十二點。;yānhuǒ shì wǎnshàng shí'èr diǎn.;The fireworks are at midnight." },
        { if: [["你呢"], ["你要"], ["你去"]], say: "我要跟朋友去看101煙火！;wǒ yào gēn péngyǒu qù kàn yīlíngyī yānhuǒ!;I'm going to see the 101 fireworks with friends!" }
      ] },
    { npc: "你的新年新希望是什麼？;nǐ de xīnnián xīn xīwàng shì shénme?;What's your New Year's resolution?", expect: [["希望"], ["想"], ["要"]], hint: "我希望中文越來越好。;wǒ xīwàng zhōngwén yuè lái yuè hǎo.;I hope my Chinese keeps getting better.", ok: "一定可以的！加油！;yídìng kěyǐ de! jiāyóu!;You definitely can! Keep going!",
      reacts: [
        { if: [["沒有"], ["不想"], ["不要"]], say: "哈哈，那就開心過每一天吧！;hāhā, nà jiù kāixīn guò měi yì tiān ba!;Haha, then just enjoy every day!" },
        { if: [["中文"], ["華語"]], say: "你的中文已經很好了，加油！;nǐ de zhōngwén yǐjīng hěn hǎo le, jiāyóu!;Your Chinese is already good — keep it up!" },
        { if: [["瘦"], ["運動"], ["健身"]], say: "我也想多運動，一起加油！;wǒ yě xiǎng duō yùndòng, yìqǐ jiāyóu!;I want to exercise more too — let's both go for it!" }
      ],
      qa: [
        { if: [["你呢"], ["你的"]], say: "我希望今年可以去旅行！;wǒ xīwàng jīnnián kěyǐ qù lǚxíng!;I'm hoping to travel this year!" }
      ] },
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["新年快樂"], ["快樂"]], hint: "新年快樂！;xīnnián kuàilè!;Happy New Year!", ok: "新的一年也請多多指教！;xīn de yì nián yě qǐng duōduō zhǐjiào!;Here's to another year together!",
      reacts: [
        { if: [["身體健康"], ["健康"]], say: "謝謝，你也身體健康！;xièxie, nǐ yě shēntǐ jiànkāng!;Thanks — good health to you too!" },
        { if: [["萬事如意"], ["如意"]], say: "你也萬事如意！;nǐ yě wànshì rúyì!;May everything go your way too!" }
      ],
      qa: [
        { if: [["幾點"]], say: "快十二點了，要倒數了！;kuài shí'èr diǎn le, yào dàoshǔ le!;It's nearly midnight — time for the countdown!" },
        { if: [["做什麼"], ["你呢"]], say: "我希望今年可以去旅行！;wǒ xīwàng jīnnián kěyǐ qù lǚxíng!;I'm hoping to travel this year!" }
      ] }
  ]
},
{
  id: 2003, track: "news", num: 3, practice: true, zh: "中秋節烤肉", py: "Zhōngqiūjié kǎoròu", en: "Mid-Autumn barbecues",
  goal: "Festival customs: barbecues, mooncakes, pomelos — and taking your rubbish home.",
  dialogue: [
    ["主播", "這個週末是中秋節，很多家庭會一起烤肉、賞月。", "zhège zhōumò shì Zhōngqiūjié, hěn duō jiātíng huì yìqǐ kǎoròu, shǎng yuè.", "This weekend is the Mid-Autumn Festival, and many families will get together to barbecue and admire the moon."],
    ["主播", "在台灣，中秋節烤肉已經變成很多人的習慣。", "zài Táiwān, Zhōngqiūjié kǎoròu yǐjīng biànchéng hěn duō rén de xíguàn.", "In Taiwan, a Mid-Autumn barbecue has become a habit for many people."],
    ["主播", "這幾天，超市的烤肉醬和木炭都賣得很好。", "zhè jǐ tiān, chāoshì de kǎoròujiàng hé mùtàn dōu mài de hěn hǎo.", "Supermarkets have been selling lots of barbecue sauce and charcoal over the past few days."],
    ["主播", "除了烤肉，大家也會吃月餅和柚子。", "chúle kǎoròu, dàjiā yě huì chī yuèbǐng hé yòuzi.", "Besides barbecues, people also eat mooncakes and pomelos."],
    ["主播", "有小朋友說，他最喜歡把柚子皮戴在頭上當帽子。", "yǒu xiǎopéngyǒu shuō, tā zuì xǐhuān bǎ yòuzi pí dài zài tóu shàng dāng màozi.", "One child said his favourite thing is wearing the pomelo peel on his head as a hat."],
    ["主播", "環保局提醒，烤肉以後要把垃圾帶走，也要注意用火安全。", "huánbǎojú tíxǐng, kǎoròu yǐhòu yào bǎ lèsè dàizǒu, yě yào zhùyì yòng huǒ ānquán.", "The environmental protection bureau reminds people to take their rubbish with them after barbecuing, and to be careful with fire."]
  ],
  quiz: [
    { q: "中秋節很多家庭會做什麼？;What do many families do at Mid-Autumn?", opts: ["烤肉、賞月;Barbecue and admire the moon", "放煙火;Let off fireworks", "去海邊游泳;Swim at the beach"], a: 0 },
    { q: "中秋節大家會吃什麼水果？;Which fruit do people eat at Mid-Autumn?", opts: ["柚子;Pomelo", "草莓;Strawberries", "香蕉;Bananas"], a: 0 },
    { q: "烤肉以後要做什麼？;What should you do after a barbecue?", opts: ["把垃圾帶走;Take your rubbish with you", "去買月餅;Go and buy mooncakes", "把柚子皮戴在頭上;Wear pomelo peel on your head"], a: 0 }
  ],
  vocab: [
    "週末|zhōumò|weekend|",
    "中秋節|Zhōngqiūjié|Mid-Autumn Festival|",
    "家庭|jiātíng|family, household|",
    "烤肉|kǎoròu|to barbecue; barbecue|",
    "賞月|shǎng yuè|to admire the moon|",
    "習慣|xíguàn|habit, custom|",
    "烤肉醬|kǎoròujiàng|barbecue sauce|",
    "木炭|mùtàn|charcoal|",
    "賣|mài|to sell|",
    "月餅|yuèbǐng|mooncake|",
    "柚子|yòuzi|pomelo|",
    "皮|pí|peel, skin|",
    "戴|dài|to wear (on the head)|",
    "當|dāng|as|",
    "帽子|màozi|hat|",
    "垃圾|lèsè|rubbish|Taiwan says lèsè; mainland China lājī."
  ],
  tw: [
    "中秋節快樂|Zhōngqiūjié kuàilè|Happy Mid-Autumn Festival|",
    "一家烤肉萬家香|yì jiā kǎoròu wàn jiā xiāng|“one family barbecues, the whole street smells it”|A famous 1980s sauce advert slogan, often credited with starting the custom.",
    "蛋黃酥|dànhuángsū|egg-yolk pastry|",
    "文旦|wéndàn|Wendan pomelo|Taiwan's favourite Mid-Autumn pomelo.",
    "連假|liánjià|long weekend|"
  ],
  sentences: [
    "這個|週末|是|中秋節|。;zhège zhōumò shì Zhōngqiūjié.;This weekend is the Mid-Autumn Festival.",
    "很多|家庭|會|一起|烤肉|。;hěn duō jiātíng huì yìqǐ kǎoròu.;Many families barbecue together.",
    "烤肉醬|賣|得|很|好|。;kǎoròujiàng mài de hěn hǎo.;Barbecue sauce is selling well.",
    "除了|烤肉|，|大家|也|會|吃|月餅|。;chúle kǎoròu, dàjiā yě huì chī yuèbǐng.;Besides barbecues, people eat mooncakes too.",
    "他|把|柚子|皮|戴|在|頭|上|。;tā bǎ yòuzi pí dài zài tóu shàng.;He wears the pomelo peel on his head.",
    "要|把|垃圾|帶走|。;yào bǎ lèsè dàizǒu.;Take your rubbish with you.",
    "*中秋|連假|你|要|去|哪裡|烤肉|？;Zhōngqiū liánjià nǐ yào qù nǎlǐ kǎoròu?;Where are you barbecuing over the Mid-Autumn long weekend?"
  ],
  grammar: [
    { t: "變成", en: "“Become”, for a change in what something is.", ex: ["中秋節烤肉已經變成很多人的習慣。"] },
    { t: "Verb + 得 + 很好", en: "How well something is done: 賣得很好 = selling well.", ex: ["烤肉醬和木炭都賣得很好。"] },
    { t: "把 + object + verb + 在 + place + 當…", en: "Put something somewhere as (something else).", ex: ["把柚子皮戴在頭上當帽子。"] }
  ],
  roleplay: [
    { npc: "中秋節你要烤肉嗎？;Zhōngqiūjié nǐ yào kǎoròu ma?;Are you having a barbecue for Mid-Autumn?", expect: [["要"], ["烤肉"], ["不"], ["會"]], hint: "要啊，我跟朋友一起烤肉。;yào a, wǒ gēn péngyǒu yìqǐ kǎoròu.;Yes, with friends.", ok: "好棒，記得帶烤肉醬！;hǎo bàng, jìde dài kǎoròujiàng!;Brilliant — don't forget the sauce!",
      reacts: [
        { if: [["不要"], ["不烤"], ["不會"], ["沒有"]], say: "沒關係，吃月餅、看月亮也很好！;méi guānxi, chī yuèbǐng, kàn yuèliàng yě hěn hǎo!;No worries — mooncakes and moon-watching are lovely too!" }
      ],
      qa: [
        { if: [["哪"], ["什麼地方"]], say: "很多人在家門口或河濱公園烤肉。;hěn duō rén zài jiā ménkǒu huò hébīn gōngyuán kǎoròu.;Lots of people barbecue outside their homes or in riverside parks." },
        { if: [["吃什麼"], ["烤什麼"]], say: "烤肉、香腸、玉米，還有吐司！;kǎoròu, xiāngcháng, yùmǐ, hái yǒu tǔsī!;Meat, sausages, corn on the cob — and toast!" },
        { if: [["為什麼"]], say: "聽說是因為以前的烤肉醬廣告，後來大家都烤肉了。;tīngshuō shì yīnwèi yǐqián de kǎoròujiàng guǎnggào, hòulái dàjiā dōu kǎoròu le.;Apparently it started with barbecue-sauce adverts years ago — now everyone does it." },
        { if: [["你呢"], ["你要"], ["你會"]], say: "我要跟家人在家門口烤肉。;wǒ yào gēn jiārén zài jiā ménkǒu kǎoròu.;I'm barbecuing with my family outside our house." }
      ] },
    { npc: "你吃過月餅嗎？;nǐ chī guò yuèbǐng ma?;Have you ever had a mooncake?", expect: [["吃過"], ["沒"]], hint: "吃過，我最喜歡蛋黃酥。;chī guò, wǒ zuì xǐhuān dànhuángsū.;Yes — egg-yolk pastries are my favourite.", ok: "好吃吧！;hǎochī ba!;Tasty, aren't they!",
      reacts: [
        { if: [["沒吃過"], ["沒有"], ["還沒"]], say: "那你一定要試試看，很好吃喔！;nà nǐ yídìng yào shìshìkàn, hěn hǎochī o!;Then you must try one — they're delicious!" },
        { if: [["不喜歡"], ["不好吃"], ["太甜"]], say: "真的嗎？很多人也覺得月餅太甜了。;zhēn de ma? hěn duō rén yě juéde yuèbǐng tài tián le.;Really? Lots of people find mooncakes too sweet." },
        { if: [["喜歡"], ["好吃"]], say: "我也是，月餅真的很好吃！;wǒ yě shì, yuèbǐng zhēn de hěn hǎochī!;Me too — mooncakes are so good!" }
      ],
      qa: [
        { if: [["蛋黃酥"]], say: "對！蛋黃酥裡面有鹹蛋黃和紅豆沙。;duì! dànhuángsū lǐmiàn yǒu xiándànhuáng hé hóngdòushā.;Yes! Egg-yolk pastries have a salted egg yolk and red bean paste inside." },
        { if: [["口味"], ["哪一種"], ["你最喜歡"], ["你呢"]], say: "我最喜歡蛋黃酥，鹹鹹甜甜的。;wǒ zuì xǐhuān dànhuángsū, xiánxián tiántián de.;Egg-yolk pastries are my favourite — salty and sweet." },
        { if: [["哪裡買"], ["在哪"]], say: "麵包店和超市都買得到。;miànbāodiàn hé chāoshì dōu mǎi de dào.;You can get them at bakeries and supermarkets." }
      ] },
    { npc: "英國有中秋節嗎？;Yīngguó yǒu Zhōngqiūjié ma?;Is there a Mid-Autumn Festival in the UK?", expect: [["沒有"], ["有"], ["英國"]], hint: "沒有，可是倫敦的中國城會慶祝。;méiyǒu, kěshì Lúndūn de Zhōngguóchéng huì qìngzhù.;No, but London's Chinatown celebrates it.", ok: "真有意思！;zhēn yǒu yìsi!;How interesting!",
      reacts: [
        { if: [["中國城"], ["慶祝"]], say: "真有意思！;zhēn yǒu yìsi!;How interesting!" },
        { if: [["沒有"], ["沒"]], say: "這樣啊，那你可以來臺灣過中秋節！;zhèyàng a, nà nǐ kěyǐ lái Táiwān guò Zhōngqiūjié!;I see — then come and spend it in Taiwan!" }
      ],
      qa: [
        { if: [["你去過"]], say: "還沒有，我很想去倫敦看看！;hái méiyǒu, wǒ hěn xiǎng qù Lúndūn kànkàn!;Not yet — I'd love to see London!" },
        { if: [["放假"], ["放幾天"]], say: "有放假，中秋節是國定假日。;yǒu fàngjià, Zhōngqiūjié shì guódìng jiàrì.;Yes, Mid-Autumn is a public holiday." }
      ] }
  ]
},
{
  id: 2004, track: "news", num: 4, practice: true, zh: "垃圾車來了", py: "lèsèchē lái le", en: "Here comes the rubbish truck",
  goal: "Taiwan's musical rubbish trucks, recycling and food waste.",
  dialogue: [
    ["主播", "在台灣，很多城市的垃圾車會放音樂。", "zài Táiwān, hěn duō chéngshì de lèsèchē huì fàng yīnyuè.", "In Taiwan, rubbish trucks in many cities play music."],
    ["主播", "最常聽到的是「給愛麗絲」和「少女的祈禱」。", "zuì cháng tīngdào de shì “Gěi Àilìsī” hé “Shàonǚ de Qídǎo”.", "The tunes you hear most are Für Elise and A Maiden's Prayer."],
    ["主播", "聽到音樂，大家就要拿著垃圾出門，在路邊等垃圾車。", "tīngdào yīnyuè, dàjiā jiù yào názhe lèsè chūmén, zài lùbiān děng lèsèchē.", "When they hear the music, people head out with their rubbish and wait by the road for the truck."],
    ["主播", "垃圾不能直接放在路邊，要自己丟上車。", "lèsè bù néng zhíjiē fàng zài lùbiān, yào zìjǐ diū shàng chē.", "You can't just leave rubbish on the street — you have to throw it onto the truck yourself."],
    ["主播", "塑膠瓶、紙和鐵罐要做資源回收，廚餘也要分開。", "sùjiāopíng, zhǐ hé tiěguàn yào zuò zīyuán huíshōu, chúyú yě yào fēnkāi.", "Plastic bottles, paper and tins must be recycled, and food waste kept separate."],
    ["主播", "很多外國人覺得很特別，可是這個方法讓街上更乾淨。", "hěn duō wàiguórén juéde hěn tèbié, kěshì zhège fāngfǎ ràng jiē shàng gèng gānjìng.", "Many foreigners find it unusual, but this system keeps the streets cleaner."]
  ],
  quiz: [
    { q: "垃圾車會放什麼？;What does the rubbish truck play?", opts: ["音樂;Music", "新聞;The news", "廣告;Adverts"], a: 0 },
    { q: "聽到音樂，大家要做什麼？;What do people do when they hear the music?", opts: ["拿垃圾出門;Take their rubbish out", "關窗戶;Shut the windows", "去睡覺;Go to bed"], a: 0 },
    { q: "為什麼這個方法很好？;Why is this system good?", opts: ["街上更乾淨;The streets are cleaner", "音樂很好聽;The music is nice", "垃圾車很快;The truck is fast"], a: 0 }
  ],
  vocab: [
    "城市|chéngshì|city|",
    "垃圾車|lèsèchē|rubbish truck|",
    "放音樂|fàng yīnyuè|to play music|",
    "最常|zuì cháng|most often|",
    "拿著|názhe|holding, carrying|",
    "出門|chūmén|to go out|",
    "路邊|lùbiān|roadside|",
    "直接|zhíjiē|directly, just|",
    "丟|diū|to throw|",
    "塑膠瓶|sùjiāopíng|plastic bottle|",
    "鐵罐|tiěguàn|tin, can|",
    "資源回收|zīyuán huíshōu|recycling|",
    "廚餘|chúyú|food waste|",
    "方法|fāngfǎ|method, system|",
    "讓|ràng|to make, let|",
    "乾淨|gānjìng|clean|"
  ],
  tw: [
    "倒垃圾|dào lèsè|take out the rubbish|",
    "追垃圾車|zhuī lèsèchē|chase the rubbish truck|What you do when you're late!",
    "專用垃圾袋|zhuānyòng lèsèdài|official rubbish bags|In Taipei you must buy special bags — the fee is in the price.",
    "回收車|huíshōuchē|recycling truck|",
    "分類|fēnlèi|to sort (rubbish)|"
  ],
  sentences: [
    "垃圾車|會|放|音樂|。;lèsèchē huì fàng yīnyuè.;The rubbish truck plays music.",
    "聽到|音樂|，|大家|就|要|出門|。;tīngdào yīnyuè, dàjiā jiù yào chūmén.;When they hear the music, people head out.",
    "在|路邊|等|垃圾車|。;zài lùbiān děng lèsèchē.;Wait by the road for the rubbish truck.",
    "垃圾|不|能|直接|放|在|路邊|。;lèsè bù néng zhíjiē fàng zài lùbiān.;You can't just leave rubbish on the street.",
    "塑膠瓶|要|做|資源回收|。;sùjiāopíng yào zuò zīyuán huíshōu.;Plastic bottles must be recycled.",
    "這個|方法|讓|街上|更|乾淨|。;zhège fāngfǎ ràng jiē shàng gèng gānjìng.;This system keeps the streets cleaner.",
    "*我|要|去|倒|垃圾|了|！;wǒ yào qù dào lèsè le!;I'm off to take the rubbish out!"
  ],
  grammar: [
    { t: "聽到…，就…", en: "“As soon as (you) hear …, (you) …”.", ex: ["聽到音樂，大家就要拿著垃圾出門。"] },
    { t: "Verb + 著", en: "Doing something while holding / in a state: 拿著垃圾 = carrying the rubbish.", ex: ["拿著垃圾出門"] },
    { t: "讓 + thing + adjective", en: "“Make … (more) …”.", ex: ["這個方法讓街上更乾淨。"] }
  ],
  roleplay: [
    { npc: "你聽到音樂了嗎？垃圾車來了！;nǐ tīngdào yīnyuè le ma? lèsèchē lái le!;Can you hear the music? The rubbish truck's coming!", expect: [["聽到"], ["垃圾"], ["來了"], ["好"], ["快"]], hint: "聽到了！我馬上拿垃圾出去。;tīngdào le! wǒ mǎshàng ná lèsè chūqù.;I hear it! I'll take the rubbish out right now.", ok: "快一點，它不會等你喔！;kuài yìdiǎn, tā bú huì děng nǐ o!;Hurry — it won't wait for you!",
      reacts: [
        { if: [["沒聽到"], ["沒有"]], say: "你聽，是「給愛麗絲」！;nǐ tīng, shì “Gěi Àilìsī”!;Listen — it's Für Elise!" },
        { if: [["愛麗絲"]], say: "對，就是這首！;duì, jiù shì zhè shǒu!;Yes, that's the one!" },
        { if: [["拿垃圾"], ["我拿"], ["丟"]], say: "好，我們一起去吧！;hǎo, wǒmen yìqǐ qù ba!;OK, let's go together!" }
      ],
      qa: [
        { if: [["什麼音樂"], ["什麼歌"], ["哪一首"]], say: "好像是「給愛麗絲」！;hǎoxiàng shì “Gěi Àilìsī”!;Sounds like Für Elise!" },
        { if: [["為什麼"]], say: "放音樂是要告訴大家垃圾車來了。;fàng yīnyuè shì yào gàosù dàjiā lèsèchē lái le.;The music tells everyone the truck's coming." },
        { if: [["幾點"], ["什麼時候"]], say: "我們這裡大概晚上七點來。;wǒmen zhèlǐ dàgài wǎnshàng qī diǎn lái.;Round here it comes at about seven p.m." },
        { if: [["你呢"], ["你要"]], say: "我也要倒垃圾！;wǒ yě yào dào lèsè!;I've got rubbish to take out too!" }
      ] },
    { npc: "塑膠瓶要怎麼丟？;sùjiāopíng yào zěnme diū?;What do you do with plastic bottles?", expect: [["回收"], ["分"]], hint: "要做資源回收。;yào zuò zīyuán huíshōu.;They go in the recycling.", ok: "對，你很懂喔！;duì, nǐ hěn dǒng o!;Right — you know your stuff!",
      reacts: [
        { if: [["洗"]], say: "對，洗乾淨再回收更好！;duì, xǐ gānjìng zài huíshōu gèng hǎo!;Right — rinse them first, even better!" },
        { if: [["分開"], ["分類"]], say: "沒錯，分類很重要！;méicuò, fēnlèi hěn zhòngyào!;Exactly — sorting really matters!" }
      ],
      qa: [
        { if: [["廚餘"]], say: "廚餘要另外分開丟。;chúyú yào lìngwài fēnkāi diū.;Food waste goes out separately." },
        { if: [["紙"], ["鐵罐"], ["罐"]], say: "紙和鐵罐也要回收喔。;zhǐ hé tiěguàn yě yào huíshōu o.;Paper and tins get recycled too." },
        { if: [["垃圾袋"], ["袋子"]], say: "台北要用專用垃圾袋。;Táiběi yào yòng zhuānyòng lèsèdài.;In Taipei you have to use official rubbish bags." }
      ] },
    { npc: "英國的垃圾車也會放音樂嗎？;Yīngguó de lèsèchē yě huì fàng yīnyuè ma?;Do rubbish trucks in the UK play music too?", expect: [["不會"], ["沒有"], ["會"]], hint: "不會，我們把垃圾桶放在門口。;bú huì, wǒmen bǎ lèsètǒng fàng zài ménkǒu.;No — we put our bins out by the door.", ok: "真有意思！;zhēn yǒu yìsi!;How interesting!",
      reacts: [
        { if: [["冰淇淋"]], say: "哈哈，那是冰淇淋車吧！;hāhā, nà shì bīngqílín chē ba!;Haha, that's the ice-cream van!" },
        { if: [["門口"], ["垃圾桶"]], say: "那很方便耶，不用等垃圾車！;nà hěn fāngbiàn ye, búyòng děng lèsèchē!;That's handy — no waiting for the truck!" },
        { if: [["不會"], ["沒有"]], say: "這樣啊，台灣的垃圾車很特別吧！;zhèyàng a, Táiwān de lèsèchē hěn tèbié ba!;I see — so Taiwan's trucks really are special!" },
        { if: [["會"]], say: "真的嗎？我不知道耶！;zhēn de ma? wǒ bù zhīdào ye!;Really? I had no idea!" }
      ],
      qa: [
        { if: [["去過"]], say: "還沒有，我很想去英國看看！;hái méiyǒu, wǒ hěn xiǎng qù Yīngguó kànkàn!;Not yet — I'd love to visit the UK!" },
        { if: [["每天"], ["幾次"], ["哪一天"]], say: "台北的垃圾車禮拜三、禮拜天不來喔。;Táiběi de lèsèchē lǐbài sān, lǐbài tiān bù lái o.;In Taipei the truck doesn't come on Wednesdays or Sundays." },
        { if: [["為什麼"]], say: "因為大家要自己把垃圾丟上車。;yīnwèi dàjiā yào zìjǐ bǎ lèsè diū shàng chē.;Because everyone has to throw their own rubbish onto the truck." }
      ] }
  ]
},
{
  id: 2005, track: "news", num: 5, practice: true, zh: "騎YouBike上班", py: "qí YouBike shàngbān", en: "Cycling to work on YouBike",
  goal: "Public bikes, commuting, and words like 所以 / 不過 for linking ideas.",
  dialogue: [
    ["主播", "最近越來越多人騎YouBike上班、上學。", "zuìjìn yuè lái yuè duō rén qí YouBike shàngbān, shàngxué.", "More and more people have recently been riding YouBikes to work and school."],
    ["主播", "YouBike是公共腳踏車，用悠遊卡或手機就可以租。", "YouBike shì gōnggòng jiǎotàchē, yòng yōuyóukǎ huò shǒujī jiù kěyǐ zū.", "YouBike is a public bike scheme — you can rent one with an EasyCard or your phone."],
    ["主播", "騎短程的話很便宜，所以很多人騎到捷運站再坐車。", "qí duǎnchéng de huà hěn piányí, suǒyǐ hěn duō rén qí dào jiéyùn zhàn zài zuò chē.", "Short rides are cheap, so many people cycle to an MRT station and then take the train."],
    ["主播", "有一位上班族說：「騎車可以運動，又不用等公車，很方便。」", "yǒu yí wèi shàngbānzú shuō: “qí chē kěyǐ yùndòng, yòu bú yòng děng gōngchē, hěn fāngbiàn.”", "One office worker said: “Cycling is exercise, and I don't have to wait for the bus — it's really convenient.”"],
    ["主播", "不過，下雨天或是上下班時間，有些站常常沒有車可以借。", "búguò, xià yǔ tiān huòshì shàngxiàbān shíjiān, yǒuxiē zhàn chángcháng méiyǒu chē kěyǐ jiè.", "However, on rainy days or at rush hour, some docks often have no bikes left."],
    ["主播", "交通局提醒，騎車要注意安全，晚上要開車燈。", "jiāotōngjú tíxǐng, qí chē yào zhùyì ānquán, wǎnshàng yào kāi chēdēng.", "The transport department reminds riders to stay safe and use their lights at night."]
  ],
  quiz: [
    { q: "用什麼可以租YouBike？;What can you use to rent a YouBike?", opts: ["悠遊卡或手機;An EasyCard or your phone", "護照;Your passport", "健保卡;Your health card"], a: 0 },
    { q: "很多人騎YouBike到哪裡？;Where do many people ride YouBikes to?", opts: ["捷運站;MRT stations", "機場;The airport", "海邊;The beach"], a: 0 },
    { q: "什麼時候常常沒有車可以借？;When are there often no bikes left?", opts: ["下雨天和上下班時間;Rainy days and rush hour", "星期天早上;Sunday mornings", "中秋節;The Mid-Autumn Festival"], a: 0 }
  ],
  vocab: [
    "最近|zuìjìn|recently|",
    "騎|qí|to ride|",
    "上班|shàngbān|to go to work|",
    "上學|shàngxué|to go to school|",
    "公共|gōnggòng|public|",
    "腳踏車|jiǎotàchē|bicycle|",
    "租|zū|to rent|",
    "短程|duǎnchéng|short trip|",
    "所以|suǒyǐ|so, therefore|",
    "上班族|shàngbānzú|office worker|",
    "運動|yùndòng|exercise|",
    "公車|gōngchē|bus|",
    "不過|búguò|however|",
    "借|jiè|to borrow|",
    "交通局|jiāotōngjú|transport department|",
    "車燈|chēdēng|bike light|"
  ],
  tw: [
    "微笑單車|wéixiào dānchē|“Smile Bike” (YouBike's Chinese name)|",
    "還車|huán chē|return the bike|",
    "自行車道|zìxíngchē dào|cycle lane|",
    "河濱|hébīn|riverside|Taipei's riverside cycle paths are lovely at weekends.",
    "機車|jīchē|scooter|Taiwan's favourite way to get around."
  ],
  sentences: [
    "越來越|多|人|騎|YouBike|上班|。;yuè lái yuè duō rén qí YouBike shàngbān.;More and more people cycle to work on YouBikes.",
    "用|悠遊卡|就|可以|租|。;yòng yōuyóukǎ jiù kěyǐ zū.;You can rent one with just an EasyCard.",
    "很多|人|騎|到|捷運站|再|坐|車|。;hěn duō rén qí dào jiéyùn zhàn zài zuò chē.;Many people cycle to the MRT station and then take the train.",
    "騎車|可以|運動|。;qí chē kěyǐ yùndòng.;Cycling is good exercise.",
    "不用|等|公車|，|很|方便|。;bú yòng děng gōngchē, hěn fāngbiàn.;No waiting for the bus — very convenient.",
    "晚上|要|開|車燈|。;wǎnshàng yào kāi chēdēng.;Use your lights at night.",
    "*週末|一起|去|河濱|騎車|吧|！;zhōumò yìqǐ qù hébīn qí chē ba!;Let's cycle by the river at the weekend!"
  ],
  grammar: [
    { t: "…的話，…", en: "“If …”: 騎短程的話 = if you ride a short distance.", ex: ["騎短程的話很便宜。"] },
    { t: "所以 / 不過", en: "Linking words: 所以 = so; 不過 = however (softer than 但是).", ex: ["所以很多人騎到捷運站再坐車。", "不過，下雨天常常沒有車可以借。"] },
    { t: "又 + verb", en: "“And also …” — adds another good point.", ex: ["騎車可以運動，又不用等公車。"] }
  ],
  roleplay: [
    { npc: "你騎過YouBike嗎？;nǐ qí guò YouBike ma?;Have you ever ridden a YouBike?", expect: [["騎過"], ["沒"]], hint: "騎過，很方便！;qí guò, hěn fāngbiàn!;Yes — it's really handy!", ok: "YouBike真的很方便！;YouBike zhēn de hěn fāngbiàn!;YouBikes are so handy!",
      reacts: [
        { if: [["沒騎過"], ["沒有"], ["還沒"]], say: "下次一起騎吧，很方便！;xià cì yìqǐ qí ba, hěn fāngbiàn!;Let's ride together next time — it's really handy!" },
        { if: [["方便"], ["好騎"], ["很好"]], say: "對啊，我每天都騎。;duì a, wǒ měi tiān dōu qí.;I know — I ride one every day." },
        { if: [["騎過"]], say: "我也常常騎！;wǒ yě chángcháng qí!;I ride them a lot too!" }
      ],
      qa: [
        { if: [["多少錢"], ["貴"], ["便宜"]], say: "短程很便宜喔！;duǎnchéng hěn piányí o!;Short rides are cheap!" },
        { if: [["怎麼借"], ["怎麼租"], ["怎麼用"], ["悠遊卡"]], say: "用悠遊卡或手機就可以租。;yòng yōuyóukǎ huò shǒujī jiù kěyǐ zū.;You can rent one with an EasyCard or your phone." },
        { if: [["哪裡"], ["在哪"]], say: "捷運站旁邊常常有。;jiéyùn zhàn pángbiān chángcháng yǒu.;There's often a dock next to MRT stations." },
        { if: [["你呢"], ["你騎"]], say: "我每天都騎！;wǒ měi tiān dōu qí!;Every day!" }
      ] },
    { npc: "你上班都怎麼去？;nǐ shàngbān dōu zěnme qù?;How do you usually get to work?", expect: [["坐"], ["騎"], ["走路"], ["開車"], ["捷運"], ["公車"]], hint: "我都坐捷運，有時候騎腳踏車。;wǒ dōu zuò jiéyùn, yǒu shíhòu qí jiǎotàchē.;I usually take the MRT, and sometimes cycle.", ok: "很環保耶！;hěn huánbǎo ye!;Very green!",
      reacts: [
        { if: [["開車"]], say: "開車很方便，不過上下班常常塞車。;kāi chē hěn fāngbiàn, búguò shàngxiàbān chángcháng sāichē.;Driving's handy, but rush hour gets jammed." },
        { if: [["機車"], ["摩托車"]], say: "騎機車要小心喔！;qí jīchē yào xiǎoxīn o!;Be careful on the scooter!" },
        { if: [["走路"], ["騎"], ["腳踏車"], ["YouBike"], ["youbike"]], say: "很環保，又可以運動！;hěn huánbǎo, yòu kěyǐ yùndòng!;Green, and exercise too!" }
      ],
      qa: [
        { if: [["多久"]], say: "大概二十分鐘。;dàgài èrshí fēnzhōng.;About twenty minutes." },
        { if: [["你呢"], ["你都"], ["你怎麼"]], say: "我都騎YouBike到捷運站。;wǒ dōu qí YouBike dào jiéyùn zhàn.;I ride a YouBike to the MRT station." }
      ] },
    { npc: "週末要不要一起去河濱騎車？;zhōumò yào bú yào yìqǐ qù hébīn qí chē?;Fancy cycling by the river at the weekend?", expect: [["好"], ["要"], ["不"]], hint: "好啊！幾點見？;hǎo a! jǐ diǎn jiàn?;Sure! What time shall we meet?", ok: "太好了，早上九點，捷運站見！;tài hǎo le, zǎoshàng jiǔ diǎn, jiéyùn zhàn jiàn!;Great — nine a.m., see you at the MRT station!",
      reacts: [
        { if: [["不要"], ["不行"], ["沒空"], ["不好意思"], ["不能"]], say: "沒關係，下次再約！;méi guānxi, xià cì zài yuē!;No worries — another time!" },
        { if: [["下雨"]], say: "下雨的話就改天吧！;xià yǔ de huà jiù gǎitiān ba!;If it rains, we'll do another day!" },
        { if: [["幾點"], ["什麼時候"], ["哪"]], say: "太好了！;tài hǎo le!;Great!" }
      ],
      qa: [
        { if: [["去哪"], ["哪個"], ["河濱"]], say: "去大稻埕河濱公園吧！;qù Dàdàochéng hébīn gōngyuán ba!;Let's go to Dadaocheng Riverside Park!" },
        { if: [["幾點"], ["什麼時候"], ["哪裡見"], ["在哪"]], say: "早上九點，在捷運站見！;zǎoshàng jiǔ diǎn, zài jiéyùn zhàn jiàn!;Nine a.m. at the MRT station!" },
        { if: [["腳踏車"], ["YouBike"], ["youbike"]], say: "我們騎YouBike就好！;wǒmen qí YouBike jiù hǎo!;We can just use YouBikes!" }
      ] }
  ]
},
{
  id: 2006, track: "news", num: 6, practice: true, zh: "回家過年", py: "huí jiā guònián", en: "Home for Lunar New Year",
  goal: "Lunar New Year travel, the reunion dinner and red envelopes.",
  dialogue: [
    ["主播", "再過一個星期就是農曆新年了，很多人準備回家過年。", "zài guò yí ge xīngqí jiù shì nónglì xīnnián le, hěn duō rén zhǔnbèi huí jiā guònián.", "Lunar New Year is just a week away, and lots of people are getting ready to go home for it."],
    ["主播", "高鐵和火車很多班次的票都已經賣完了。", "gāotiě hé huǒchē hěn duō bāncì de piào dōu yǐjīng mài wán le.", "Tickets for many high-speed rail and train services have already sold out."],
    ["主播", "高鐵公司說，過年期間會加開班次。", "gāotiě gōngsī shuō, guònián qíjiān huì jiākāi bāncì.", "The high-speed rail company says it will add extra services over the holiday."],
    ["主播", "開車回家的人也要注意，高速公路可能會很塞。", "kāi chē huí jiā de rén yě yào zhùyì, gāosù gōnglù kěnéng huì hěn sāi.", "People driving home should be aware the motorways may be very congested."],
    ["主播", "除夕晚上，家人會一起吃年夜飯，小朋友會拿到紅包。", "chúxì wǎnshàng, jiārén huì yìqǐ chī niányèfàn, xiǎopéngyǒu huì ná dào hóngbāo.", "On New Year's Eve, families eat the reunion dinner together and children receive red envelopes."],
    ["主播", "祝大家新年快樂，平安回家！", "zhù dàjiā xīnnián kuàilè, píng'ān huí jiā!", "We wish everyone a happy New Year and a safe journey home!"]
  ],
  quiz: [
    { q: "很多人準備做什麼？;What are lots of people getting ready to do?", opts: ["回家過年;Go home for New Year", "出國旅行;Travel abroad", "搬家;Move house"], a: 0 },
    { q: "高鐵公司說會怎麼樣？;What did the high-speed rail company say?", opts: ["加開班次;It will add extra services", "票會比較便宜;Tickets will be cheaper", "高鐵會停駛;Trains will stop running"], a: 0 },
    { q: "除夕晚上，小朋友會拿到什麼？;What do children get on New Year's Eve?", opts: ["紅包;Red envelopes", "月餅;Mooncakes", "聖誕襪;Christmas stockings"], a: 0 }
  ],
  vocab: [
    "再過|zài guò|in (a period of time)|再過一個星期 = in a week's time.",
    "農曆新年|nónglì xīnnián|Lunar New Year|",
    "過年|guònián|to celebrate New Year|",
    "高鐵|gāotiě|high-speed rail|",
    "火車|huǒchē|train|",
    "票|piào|ticket|",
    "賣完|mài wán|to sell out|",
    "期間|qíjiān|period|",
    "高速公路|gāosù gōnglù|motorway|",
    "塞|sāi|congested|",
    "除夕|chúxì|Lunar New Year's Eve|",
    "年夜飯|niányèfàn|reunion dinner|",
    "紅包|hóngbāo|red envelope (gift of money)|",
    "平安|píng'ān|safe and sound|"
  ],
  tw: [
    "恭喜發財|gōngxǐ fācái|wishing you prosperity|",
    "搶票|qiǎng piào|scramble for tickets|",
    "回娘家|huí niángjiā|(a married woman) visits her parents|Traditionally on the second day of New Year.",
    "大掃除|dàsǎochú|big spring clean|",
    "壓歲錢|yāsuìqián|New Year money for children|"
  ],
  sentences: [
    "再|過|一|個|星期|就是|農曆|新年|了|。;zài guò yí ge xīngqí jiù shì nónglì xīnnián le.;Lunar New Year is just a week away.",
    "很多|人|準備|回家|過年|。;hěn duō rén zhǔnbèi huí jiā guònián.;Lots of people are getting ready to go home for New Year.",
    "很多|班次|的|票|已經|賣完|了|。;hěn duō bāncì de piào yǐjīng mài wán le.;Tickets for many services have sold out.",
    "高速公路|可能|會|很|塞|。;gāosù gōnglù kěnéng huì hěn sāi.;The motorways may be very congested.",
    "家人|會|一起|吃|年夜飯|。;jiārén huì yìqǐ chī niányèfàn.;Families eat the reunion dinner together.",
    "小朋友|會|拿到|紅包|。;xiǎopéngyǒu huì ná dào hóngbāo.;Children get red envelopes.",
    "*恭喜|發財|，|紅包|拿來|！;gōngxǐ fācái, hóngbāo ná lái!;Happy New Year — now where's my red envelope! (a cheeky greeting)"
  ],
  grammar: [
    { t: "再過 + time + 就是…了", en: "“In … it'll be …”.", ex: ["再過一個星期就是農曆新年了。"] },
    { t: "Verb + 完", en: "Finish doing something: 賣完 = sold out, 吃完 = finished eating.", ex: ["很多班次的票都已經賣完了。"] },
    { t: "可能會…", en: "“Might / may …” for something likely to happen.", ex: ["高速公路可能會很塞。"] }
  ],
  roleplay: [
    { npc: "過年你要回家嗎？;guònián nǐ yào huí jiā ma?;Are you going home for New Year?", expect: [["回"], ["要"], ["不"], ["台灣"]], hint: "不回去，我在台灣跟朋友一起過年。;bù huíqù, wǒ zài Táiwān gēn péngyǒu yìqǐ guònián.;No — I'm spending New Year in Taiwan with friends.", ok: "好，祝你過個好年！;hǎo, zhù nǐ guò ge hǎo nián!;OK — have a great New Year!",
      reacts: [
        { if: [["不回"], ["不要"], ["不會"], ["在台灣"], ["沒有"]], say: "那來我家吃年夜飯吧！;nà lái wǒ jiā chī niányèfàn ba!;Then come to mine for the reunion dinner!" },
        { if: [["回英國"], ["回家"], ["要回"], ["回去"]], say: "一路順風！;yílù shùnfēng!;Have a safe trip!" }
      ],
      qa: [
        { if: [["票"], ["高鐵"], ["火車"]], say: "很多票都賣完了，要早點買！;hěn duō piào dōu mài wán le, yào zǎo diǎn mǎi!;Lots of tickets have sold out — book early!" },
        { if: [["年夜飯"], ["吃什麼"]], say: "有魚、雞，還有火鍋！;yǒu yú, jī, hái yǒu huǒguō!;Fish, chicken and hotpot!" },
        { if: [["什麼時候"], ["幾號"]], say: "再過一個星期就過年了！;zài guò yí ge xīngqí jiù guònián le!;New Year's just a week away!" },
        { if: [["你呢"], ["你要"]], say: "我要回台南跟家人過年。;wǒ yào huí Táinán gēn jiārén guònián.;I'm going home to Tainan to be with my family." }
      ] },
    { npc: "你拿過紅包嗎？;nǐ ná guò hóngbāo ma?;Have you ever been given a red envelope?", expect: [["拿過"], ["沒"]], hint: "還沒拿過，好想要！;hái méi ná guò, hǎo xiǎng yào!;Not yet — I'd love one!", ok: "哈哈，今年給你一個！;hāhā, jīnnián gěi nǐ yí ge!;Ha ha — I'll give you one this year!",
      reacts: [
        { if: [["沒拿過"], ["沒有"], ["還沒"]], say: "哈哈，今年給你一個！;hāhā, jīnnián gěi nǐ yí ge!;Ha ha — I'll give you one this year!" },
        { if: [["很多"]], say: "哇，你好幸運！;wā, nǐ hǎo xìngyùn!;Wow, you're lucky!" },
        { if: [["拿過"]], say: "哇，真好！;wā, zhēn hǎo!;Ooh, lucky you!" }
      ],
      qa: [
        { if: [["多少"]], say: "要給雙數，不要有四喔！;yào gěi shuāngshù, bú yào yǒu sì o!;It should be an even amount — and avoid fours!" },
        { if: [["誰"]], say: "大人會給小朋友，工作以後也會給爸媽。;dàrén huì gěi xiǎopéngyǒu, gōngzuò yǐhòu yě huì gěi bàmā.;Adults give them to kids — and once you work, you give your parents one too." },
        { if: [["什麼時候"]], say: "過年的時候，常常是除夕晚上。;guònián de shíhòu, chángcháng shì chúxì wǎnshàng.;At New Year — often on New Year's Eve." },
        { if: [["你呢"], ["你有"], ["你拿"]], say: "我現在工作了，要給爸媽紅包！;wǒ xiànzài gōngzuò le, yào gěi bàmā hóngbāo!;I'm working now, so I give my parents one!" }
      ] },
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["新年快樂"], ["恭喜"], ["快樂"]], hint: "新年快樂，恭喜發財！;xīnnián kuàilè, gōngxǐ fācái!;Happy New Year — wishing you prosperity!", ok: "你也是！;nǐ yě shì!;You too!",
      reacts: [
        { if: [["紅包"]], say: "哈哈，紅包拿去！;hāhā, hóngbāo ná qù!;Haha, here's your red envelope!" },
        { if: [["恭喜發財"], ["發財"]], say: "恭喜恭喜，你也發大財！;gōngxǐ gōngxǐ, nǐ yě fā dà cái!;Same to you — may you get rich!" },
        { if: [["身體健康"], ["健康"], ["萬事如意"], ["如意"]], say: "謝謝，你也一樣！;xièxie, nǐ yě yíyàng!;Thanks — same to you!" }
      ],
      qa: [
        { if: [["吃什麼"], ["年夜飯"]], say: "年夜飯一定有魚，代表年年有餘！;niányèfàn yídìng yǒu yú, dàibiǎo niánnián yǒu yú!;There's always fish at the reunion dinner — it stands for abundance every year!" },
        { if: [["去哪"], ["你呢"]], say: "我要回台南跟家人過年！;wǒ yào huí Táinán gēn jiārén guònián!;I'm going home to Tainan to be with my family!" }
      ] }
  ]
}
);
