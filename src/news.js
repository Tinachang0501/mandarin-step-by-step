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
    { npc: "你看新聞了嗎？颱風要來了！;nǐ kàn xīnwén le ma? táifēng yào lái le!;Did you see the news? A typhoon's coming!", expect: [["看"], ["知道"], ["沒"]], hint: "看了，明天放颱風假嗎？;kàn le, míngtiān fàng táifēngjià ma?;Yes — is tomorrow a typhoon day off?", ok: "對，明天停班停課。;duì, míngtiān tíngbān tíngkè.;Yes, no work or school tomorrow." },
    { npc: "你家有沒有準備水和吃的？;nǐ jiā yǒu méiyǒu zhǔnbèi shuǐ hé chī de?;Have you got water and food in?", expect: [["有"], ["沒"], ["準備"], ["買"]], hint: "還沒，我等一下去超市買。;hái méi, wǒ děng yíxià qù chāoshì mǎi.;Not yet — I'll pop to the supermarket in a bit.", ok: "快去吧，人很多喔！;kuài qù ba, rén hěn duō o!;Go now — it's really busy!" },
    { npc: "颱風天你要做什麼？;táifēng tiān nǐ yào zuò shénme?;What will you do on the typhoon day?", expect: [["在家"], ["看"], ["睡"], ["吃"], ["玩"], ["做"]], hint: "我要在家看電視，吃泡麵。;wǒ yào zài jiā kàn diànshì, chī pàomiàn.;Stay in, watch TV and eat instant noodles.", ok: "很好，注意安全喔！;hěn hǎo, zhùyì ānquán o!;Good plan — stay safe!" }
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
    { npc: "你今年要去哪裡跨年？;nǐ jīnnián yào qù nǎlǐ kuànián?;Where are you seeing in the New Year?", expect: [["去"], ["在家"], ["跨年"], ["看"]], hint: "我要去101看煙火。;wǒ yào qù yīlíngyī kàn yānhuǒ.;I'm going to watch the fireworks at 101.", ok: "人會很多喔，早點去！;rén huì hěn duō o, zǎo diǎn qù!;It'll be packed — go early!" },
    { npc: "你的新年新希望是什麼？;nǐ de xīnnián xīn xīwàng shì shénme?;What's your New Year's resolution?", expect: [["希望"], ["想"], ["要"]], hint: "我希望中文越來越好。;wǒ xīwàng zhōngwén yuè lái yuè hǎo.;I hope my Chinese keeps getting better.", ok: "一定可以的！加油！;yídìng kěyǐ de! jiāyóu!;You definitely can! Keep going!" },
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["新年快樂"], ["快樂"]], hint: "新年快樂！;xīnnián kuàilè!;Happy New Year!", ok: "新的一年也請多多指教！;xīn de yì nián yě qǐng duōduō zhǐjiào!;Here's to another year together!" }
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
    { npc: "中秋節你要烤肉嗎？;Zhōngqiūjié nǐ yào kǎoròu ma?;Are you having a barbecue for Mid-Autumn?", expect: [["要"], ["烤肉"], ["不"], ["會"]], hint: "要啊，我跟朋友一起烤肉。;yào a, wǒ gēn péngyǒu yìqǐ kǎoròu.;Yes, with friends.", ok: "好棒，記得帶烤肉醬！;hǎo bàng, jìde dài kǎoròujiàng!;Brilliant — don't forget the sauce!" },
    { npc: "你吃過月餅嗎？;nǐ chī guò yuèbǐng ma?;Have you ever had a mooncake?", expect: [["吃過"], ["沒"]], hint: "吃過，我最喜歡蛋黃酥。;chī guò, wǒ zuì xǐhuān dànhuángsū.;Yes — egg-yolk pastries are my favourite.", ok: "我也是！;wǒ yě shì!;Me too!" },
    { npc: "英國有中秋節嗎？;Yīngguó yǒu Zhōngqiūjié ma?;Is there a Mid-Autumn Festival in the UK?", expect: [["沒有"], ["有"], ["英國"]], hint: "沒有，可是倫敦的中國城會慶祝。;méiyǒu, kěshì Lúndūn de Zhōngguóchéng huì qìngzhù.;No, but London's Chinatown celebrates it.", ok: "真有意思！;zhēn yǒu yìsi!;How interesting!" }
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
    { npc: "你聽到音樂了嗎？垃圾車來了！;nǐ tīngdào yīnyuè le ma? lèsèchē lái le!;Can you hear the music? The rubbish truck's coming!", expect: [["聽到"], ["垃圾"], ["來了"], ["好"], ["快"]], hint: "聽到了！我馬上拿垃圾出去。;tīngdào le! wǒ mǎshàng ná lèsè chūqù.;I hear it! I'll take the rubbish out right now.", ok: "快一點，它不會等你喔！;kuài yìdiǎn, tā bú huì děng nǐ o!;Hurry — it won't wait for you!" },
    { npc: "塑膠瓶要怎麼丟？;sùjiāopíng yào zěnme diū?;What do you do with plastic bottles?", expect: [["回收"], ["分"]], hint: "要做資源回收。;yào zuò zīyuán huíshōu.;They go in the recycling.", ok: "對，你很懂喔！;duì, nǐ hěn dǒng o!;Right — you know your stuff!" },
    { npc: "英國的垃圾車也會放音樂嗎？;Yīngguó de lèsèchē yě huì fàng yīnyuè ma?;Do rubbish trucks in the UK play music too?", expect: [["不會"], ["沒有"], ["會"]], hint: "不會，我們把垃圾桶放在門口。;bú huì, wǒmen bǎ lèsètǒng fàng zài ménkǒu.;No — we put our bins out by the door.", ok: "那很方便耶！;nà hěn fāngbiàn ye!;That's handy!" }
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
    { npc: "你騎過YouBike嗎？;nǐ qí guò YouBike ma?;Have you ever ridden a YouBike?", expect: [["騎過"], ["沒"]], hint: "騎過，很方便！;qí guò, hěn fāngbiàn!;Yes — it's really handy!", ok: "對啊，我每天都騎。;duì a, wǒ měi tiān dōu qí.;I know — I ride one every day." },
    { npc: "你上班都怎麼去？;nǐ shàngbān dōu zěnme qù?;How do you usually get to work?", expect: [["坐"], ["騎"], ["走路"], ["開車"], ["捷運"], ["公車"]], hint: "我都坐捷運，有時候騎腳踏車。;wǒ dōu zuò jiéyùn, yǒu shíhòu qí jiǎotàchē.;I usually take the MRT, and sometimes cycle.", ok: "很環保耶！;hěn huánbǎo ye!;Very green!" },
    { npc: "週末要不要一起去河濱騎車？;zhōumò yào bú yào yìqǐ qù hébīn qí chē?;Fancy cycling by the river at the weekend?", expect: [["好"], ["要"], ["不"]], hint: "好啊！幾點見？;hǎo a! jǐ diǎn jiàn?;Sure! What time shall we meet?", ok: "早上九點，捷運站見！;zǎoshàng jiǔ diǎn, jiéyùn zhàn jiàn!;Nine a.m. — see you at the MRT station!" }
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
    { npc: "過年你要回家嗎？;guònián nǐ yào huí jiā ma?;Are you going home for New Year?", expect: [["回"], ["要"], ["不"], ["台灣"]], hint: "不回去，我在台灣跟朋友一起過年。;bù huíqù, wǒ zài Táiwān gēn péngyǒu yìqǐ guònián.;No — I'm spending New Year in Taiwan with friends.", ok: "那來我家吃年夜飯吧！;nà lái wǒ jiā chī niányèfàn ba!;Then come to mine for the reunion dinner!" },
    { npc: "你拿過紅包嗎？;nǐ ná guò hóngbāo ma?;Have you ever been given a red envelope?", expect: [["拿過"], ["沒"]], hint: "還沒拿過，好想要！;hái méi ná guò, hǎo xiǎng yào!;Not yet — I'd love one!", ok: "哈哈，今年給你一個！;hāhā, jīnnián gěi nǐ yí ge!;Ha ha — I'll give you one this year!" },
    { npc: "新年快樂！;xīnnián kuàilè!;Happy New Year!", expect: [["新年快樂"], ["恭喜"], ["快樂"]], hint: "新年快樂，恭喜發財！;xīnnián kuàilè, gōngxǐ fācái!;Happy New Year — wishing you prosperity!", ok: "你也是！;nǐ yě shì!;You too!" }
  ]
}
);
