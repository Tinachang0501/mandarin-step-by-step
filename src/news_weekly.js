// Weekly current-affairs news (每週時事), rewritten in simple Chinese by the weekly schedule. Newest at the bottom.
// Same fields as news.js, plus: weekly: true, date: "YYYY-MM-DD", sources: [{ t: "source title", u: "https://…" }]. ids from 3001.
EXTRAS.push({
  id: 3001, track: "news", weekly: true, date: "2026-12-17", zh: "十二月還像夏天", py: "shí'èr yuè hái xiàng xiàtiān", en: "December still feels like summer",
  goal: "Talk about unusual weather: record heat, El Niño and a warm winter.",
  sources: [
    { t: "中央社：冬天受超強聖嬰影響 台日韓等多地高溫刷新紀錄", u: "https://www.cna.com.tw/news/ahel/202612170223.aspx" },
    { t: "環境資訊中心：強聖嬰現象發威 台北、台南等五縣市12月高溫破紀錄", u: "https://e-info.org.tw/node/244181" },
    { t: "客新聞：「超強聖嬰」影響成暖冬！台日韓等多地高溫破紀錄", u: "https://hakkanews.tw/2026/12/17/317989/" }
  ],
  dialogue: [
    ["主播", "各位觀眾晚安。現在是十二月，可是天氣還是很熱。", "gèwèi guānzhòng wǎn'ān. xiànzài shì shí'èr yuè, kěshì tiānqì háishì hěn rè.", "Good evening. It's December now, but the weather is still very hot."],
    ["主播", "中央氣象署說，今年冬天受到超強聖嬰現象的影響，很多地方都是暖冬。", "zhōngyāng qìxiàngshǔ shuō, jīnnián dōngtiān shòudào chāoqiáng shèngyīng xiànxiàng de yǐngxiǎng, hěn duō dìfāng dōu shì nuǎndōng.", "The Central Weather Administration says this winter has been affected by a super El Niño, and many places are having a warm winter."],
    ["主播", "十二月五日到八日，台北連續四天超過三十度，打破了以前的紀錄。", "shí'èr yuè wǔ rì dào bā rì, Táiběi liánxù sì tiān chāoguò sānshí dù, dǎpò le yǐqián de jìlù.", "From 5 to 8 December, Taipei was above thirty degrees for four days in a row, breaking the previous record."],
    ["主播", "全台有九個氣象站，創下了十二月最高溫的紀錄。", "quán Tái yǒu jiǔ ge qìxiàngzhàn, chuàngxià le shí'èr yuè zuì gāowēn de jìlù.", "Nine weather stations around Taiwan set new December high-temperature records."],
    ["主播", "不只台灣，日本、韓國和香港也有很多地方打破了高溫紀錄。", "bù zhǐ Táiwān, Rìběn, Hánguó hé Xiānggǎng yě yǒu hěn duō dìfāng dǎpò le gāowēn jìlù.", "It isn't only Taiwan: many places in Japan, Korea and Hong Kong have also broken heat records."],
    ["主播", "氣象署說，之後還是可能會有冷空氣。", "qìxiàngshǔ shuō, zhīhòu háishì kěnéng huì yǒu lěng kōngqì.", "The weather service says cold air could still arrive later on."],
    ["主播", "所以出門的時候，最好還是帶一件外套。", "suǒyǐ chūmén de shíhòu, zuìhǎo háishì dài yí jiàn wàitào.", "So when you go out, it's still best to take a jacket."]
  ],
  quiz: [
    { q: "台北連續幾天超過三十度？;For how many days in a row was Taipei above thirty degrees?", opts: ["四天;Four days", "三天;Three days", "九天;Nine days"], a: 0 },
    { q: "為什麼今年冬天這麼熱？;Why is this winter so warm?", opts: ["受到超強聖嬰現象的影響;Because of a super El Niño", "因為颱風來了;Because a typhoon came", "因為下了很多雨;Because it rained a lot"], a: 0 },
    { q: "新聞說，還有哪些地方也打破了高溫紀錄？;According to the report, where else broke heat records?", opts: ["日本、韓國和香港;Japan, Korea and Hong Kong", "英國和法國;Britain and France", "美國和加拿大;The US and Canada"], a: 0 }
  ],
  vocab: [
    "暖冬|nuǎndōng|warm winter|",
    "中央氣象署|zhōngyāng qìxiàngshǔ|Central Weather Administration|Often shortened to 氣象署.",
    "受到|shòudào|to be affected by; to receive|受到…的影響 = to be affected by …",
    "超強|chāoqiáng|super strong|",
    "聖嬰現象|shèngyīng xiànxiàng|El Niño|聖嬰 means “holy infant”, a translation of El Niño.",
    "影響|yǐngxiǎng|influence; effect|",
    "連續|liánxù|in a row; consecutive|",
    "超過|chāoguò|to go over; more than|",
    "度|dù|degree (temperature)|",
    "打破|dǎpò|to break|",
    "紀錄|jìlù|record|",
    "氣象站|qìxiàngzhàn|weather station|",
    "創下|chuàngxià|to set (a record)|",
    "高溫|gāowēn|high temperature|",
    "冷空氣|lěng kōngqì|cold air|",
    "外套|wàitào|jacket; coat|"
  ],
  tw: [
    "好熱喔|hǎo rè o|It's so hot!|喔 makes it sound friendly.",
    "冷氣團|lěngqìtuán|cold air mass|Weather reports use this when a strong cold spell arrives.",
    "東北季風|dōngběi jìfēng|north-east monsoon|Brings cool, wet weather to northern Taiwan in winter.",
    "穿短袖|chuān duǎnxiù|to wear short sleeves|",
    "洋蔥式穿法|yángcōng shì chuānfǎ|dressing in layers|Literally “onion-style dressing”."
  ],
  sentences: [
    "今年|冬天|是|暖冬|。;jīnnián dōngtiān shì nuǎndōng.;This winter is a warm one.",
    "台北|連續|四|天|超過|三十|度|。;Táiběi liánxù sì tiān chāoguò sānshí dù.;Taipei was above thirty degrees four days in a row.",
    "這|打破|了|以前|的|紀錄|。;zhè dǎpò le yǐqián de jìlù.;This broke the previous record.",
    "天氣|受到|聖嬰現象|的|影響|。;tiānqì shòudào shèngyīng xiànxiàng de yǐngxiǎng.;The weather is affected by El Niño.",
    "之後|還是|可能|會|有|冷空氣|。;zhīhòu háishì kěnéng huì yǒu lěng kōngqì.;Cold air could still come later.",
    "出門|最好|帶|一|件|外套|。;chūmén zuìhǎo dài yí jiàn wàitào.;It's best to take a jacket when you go out.",
    "*十二月|還|穿|短袖|，|好|熱|喔|！;shí'èr yuè hái chuān duǎnxiù, hǎo rè o!;Still in short sleeves in December — it's so hot!"
  ],
  grammar: [
    { t: "受到 + … + 的影響", en: "“To be affected by …”. 受到 shows that something happens to the subject.", ex: ["今年冬天受到超強聖嬰現象的影響。"] },
    { t: "連續 + number + 天", en: "“… days in a row”: 連續四天 = four days running.", ex: ["台北連續四天超過三十度。"] },
    { t: "不只 A，B 也 …", en: "“Not only A — B too …”.", ex: ["不只台灣，日本、韓國和香港也有很多地方打破了高溫紀錄。"] }
  ],
  roleplay: [
    { npc: "你看新聞了嗎？台北十二月還超過三十度！;nǐ kàn xīnwén le ma? Táiběi shí'èr yuè hái chāoguò sānshí dù!;Did you see the news? Taipei was over thirty degrees in December!", expect: [["看"], ["知道"], ["沒"], ["熱"]], hint: "看了，今年是暖冬。;kàn le, jīnnián shì nuǎndōng.;Yes — it's a warm winter this year.", ok: "對啊，聽說是聖嬰現象的影響。;duì a, tīngshuō shì shèngyīng xiànxiàng de yǐngxiǎng.;Right — apparently it's because of El Niño.",
      reacts: [
        { if: [["沒看"], ["沒有"], ["不知道"], ["還沒"]], say: "真的！連續四天超過三十度耶！;zhēn de! liánxù sì tiān chāoguò sānshí dù ye!;Really! Four days in a row over thirty!" },
        { if: [["為什麼"]], say: "對啊，好奇怪！;duì a, hǎo qíguài!;I know, so strange!" },
        { if: [["好熱"], ["很熱"], ["太熱"], ["熱死"]], say: "對啊，熱得像夏天一樣！;duì a, rè de xiàng xiàtiān yíyàng!;Yeah, it's like summer!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "聽說是超強聖嬰現象的影響。;tīngshuō shì chāoqiáng shèngyīng xiànxiàng de yǐngxiǎng.;Apparently it's down to a super El Niño." },
        { if: [["幾度"], ["多熱"]], say: "超過三十度，打破紀錄了！;chāoguò sānshí dù, dǎpò jìlù le!;Over thirty — a new record!" },
        { if: [["冷"]], say: "氣象署說之後可能會有冷空氣。;qìxiàngshǔ shuō zhīhòu kěnéng huì yǒu lěng kōngqì.;The weather service says cold air may come later." },
        { if: [["日本"], ["韓國"], ["香港"], ["其他"]], say: "日本、韓國和香港也很熱！;Rìběn, Hánguó hé Xiānggǎng yě hěn rè!;Japan, Korea and Hong Kong are hot too!" }
      ] },
    { npc: "你今天穿什麼？;nǐ jīntiān chuān shénme?;What are you wearing today?", expect: [["穿"], ["短袖"], ["外套"]], hint: "我穿短袖，可是我帶了外套。;wǒ chuān duǎnxiù, kěshì wǒ dài le wàitào.;Short sleeves, but I've brought a jacket.", ok: "很好，穿得舒服最重要！;hěn hǎo, chuān de shūfú zuì zhòngyào!;Good — comfort comes first!",
      reacts: [
        { if: [["外套"]], say: "好主意，早晚可能會比較涼。;hǎo zhǔyì, zǎowǎn kěnéng huì bǐjiào liáng.;Good idea — mornings and evenings might be cooler." },
        { if: [["短袖"], ["短褲"], ["T恤"]], say: "我也是，今天穿短袖剛剛好！;wǒ yě shì, jīntiān chuān duǎnxiù gānggāng hǎo!;Me too — short sleeves are just right today!" },
        { if: [["毛衣"], ["長袖"]], say: "哇，你不怕熱耶！;wā, nǐ bú pà rè ye!;Wow, you don't mind the heat!" }
      ],
      qa: [
        { if: [["要帶"], ["外套"]], say: "最好帶一件，早晚可能會涼。;zuìhǎo dài yí jiàn, zǎowǎn kěnéng huì liáng.;Best to bring one — it might be cool morning and evening." },
        { if: [["你呢"], ["你穿"]], say: "我穿短袖，包包裡有一件外套。;wǒ chuān duǎnxiù, bāobāo lǐ yǒu yí jiàn wàitào.;Short sleeves — and a jacket in my bag." }
      ] },
    { npc: "你喜歡暖冬還是冷一點的冬天？;nǐ xǐhuān nuǎndōng háishì lěng yìdiǎn de dōngtiān?;Do you prefer a warm winter or a colder one?", expect: [["喜歡"], ["暖"], ["冷"], ["都"]], hint: "我喜歡冷一點的冬天。;wǒ xǐhuān lěng yìdiǎn de dōngtiān.;I like a slightly colder winter.", ok: "每個人都不一樣嘛！;měi ge rén dōu bù yíyàng ma!;Everyone's different!",
      reacts: [
        { if: [["都喜歡"], ["都可以"], ["都好"]], say: "哈哈，都好！;hāhā, dōu hǎo!;Haha, fair enough!" },
        { if: [["不喜歡暖"], ["不喜歡熱"], ["怕熱"]], say: "我也是，冬天就要吃火鍋！;wǒ yě shì, dōngtiān jiù yào chī huǒguō!;Me too — winter is hotpot season!" },
        { if: [["不喜歡冷"], ["怕冷"]], say: "暖冬很舒服，可是十二月三十度太熱了！;nuǎndōng hěn shūfú, kěshì shí'èr yuè sānshí dù tài rè le!;Warm winters are nice — but thirty in December is too much!" },
        { if: [["冷"]], say: "我也是，冬天就要吃火鍋！;wǒ yě shì, dōngtiān jiù yào chī huǒguō!;Me too — winter is hotpot season!" },
        { if: [["暖"]], say: "暖冬很舒服，可是十二月三十度太熱了！;nuǎndōng hěn shūfú, kěshì shí'èr yuè sānshí dù tài rè le!;Warm winters are nice — but thirty in December is too much!" }
      ],
      qa: [
        { if: [["火鍋"]], say: "冬天吃火鍋最棒了！;dōngtiān chī huǒguō zuì bàng le!;Hotpot is best in winter!" },
        { if: [["英國"]], say: "聽說英國的冬天很冷！;tīngshuō Yīngguó de dōngtiān hěn lěng!;I hear UK winters are cold!" },
        { if: [["你呢"], ["你喜歡"]], say: "我喜歡冷一點，才可以吃火鍋！;wǒ xǐhuān lěng yìdiǎn, cái kěyǐ chī huǒguō!;I like it colder — then it's hotpot weather!" }
      ] }
  ]
});
EXTRAS.push({
  id: 3002, track: "news", weekly: true, date: "2026-12-23", zh: "走路也能領運動幣", py: "zǒulù yě néng lǐng yùndòngbì", en: "Earn sports coins just by walking",
  goal: "Talk about exercise habits, steps and kilometres, and a new reward scheme for keeping fit.",
  sources: [
    { t: "中央社：2027揮汗有禮參加規則一次看　每週完成運動任務領50元運動幣", u: "https://www.cna.com.tw/news/aspt/202612225003.aspx" },
    { t: "今周刊：2027揮汗有禮1/18開跑，最新4任務、65歲以上門檻放寬…最高領2400元", u: "https://www.businesstoday.com.tw/article/category/183029/post/202612220025/" }
  ],
  dialogue: [
    ["主播", "各位觀眾晚安。運動部公布了明年的「揮汗有禮」活動。", "gèwèi guānzhòng wǎn'ān. yùndòngbù gōngbù le míngnián de “huīhàn yǒulǐ” huódòng.", "Good evening. The Ministry of Sports has announced next year's “Sweat for Rewards” campaign."],
    ["主播", "活動從明年一月十八日開始，一年分成四季，每季十二週。", "huódòng cóng míngnián yī yuè shíbā rì kāishǐ, yì nián fēnchéng sì jì, měi jì shí'èr zhōu.", "The campaign starts on 18 January next year. The year is split into four quarters of twelve weeks each."],
    ["主播", "民眾每個星期只要完成一個運動任務，再上傳紀錄，通過審核以後，就可以領五十元運動幣。", "mínzhòng měi ge xīngqí zhǐyào wánchéng yí ge yùndòng rènwù, zài shàngchuán jìlù, tōngguò shěnhé yǐhòu, jiù kěyǐ lǐng wǔshí yuán yùndòngbì.", "Each week, people just need to complete one exercise task and upload a record. Once it passes the check, they get fifty dollars in sports coins."],
    ["主播", "任務有四種：一次運動三十分鐘、一天走八千步、走路或跑步五公里，或是騎腳踏車十五公里。", "rènwù yǒu sì zhǒng: yí cì yùndòng sānshí fēnzhōng, yì tiān zǒu bāqiān bù, zǒulù huò pǎobù wǔ gōnglǐ, huòshì qí jiǎotàchē shíwǔ gōnglǐ.", "There are four kinds of task: exercise for thirty minutes in one go, walk eight thousand steps in a day, walk or run five kilometres, or cycle fifteen kilometres."],
    ["主播", "六十五歲以上的長者，門檻比較低，例如一天走六千步就可以了。", "liùshíwǔ suì yǐshàng de zhǎngzhě, ménkǎn bǐjiào dī, lìrú yì tiān zǒu liùqiān bù jiù kěyǐ le.", "For people aged sixty-five and over, the bar is lower — for example, six thousand steps a day is enough."],
    ["主播", "如果每個星期都完成，一年最多可以領兩千四百元，可是每季的數量有限，發完就沒有了。", "rúguǒ měi ge xīngqí dōu wánchéng, yì nián zuì duō kěyǐ lǐng liǎngqiān sìbǎi yuán, kěshì měi jì de shùliàng yǒuxiàn, fā wán jiù méiyǒu le.", "If you complete a task every week, you can get up to 2,400 dollars a year — but numbers are limited each quarter, and when they're gone, they're gone."],
    ["主播", "運動幣可以在超商、量販店等商店，用來買指定的健康商品。", "yùndòngbì kěyǐ zài chāoshāng, liàngfàndiàn děng shāngdiàn, yònglái mǎi zhǐdìng de jiànkāng shāngpǐn.", "Sports coins can be used at convenience stores, hypermarkets and other shops to buy selected health products."]
  ],
  quiz: [
    { q: "明年的活動什麼時候開始？;When does next year's campaign start?", opts: ["一月十八日;18 January", "十二月二十二日;22 December", "四月十一日;11 April"], a: 0 },
    { q: "每週完成任務，通過審核以後可以領多少運動幣？;How much in sports coins do you get for each week's task once it passes the check?", opts: ["五十元;Fifty dollars", "五百元;Five hundred dollars", "兩千四百元;2,400 dollars"], a: 0 },
    { q: "六十五歲以上的長者，一天要走多少步？;How many steps a day do people aged 65 and over need to walk?", opts: ["六千步;Six thousand steps", "八千步;Eight thousand steps", "一萬步;Ten thousand steps"], a: 0 }
  ],
  vocab: [
    "運動部|yùndòngbù|Ministry of Sports|",
    "公布|gōngbù|to announce; to make public|",
    "季|jì|quarter (of a year); season|",
    "週|zhōu|week|Written style. In speech people say 星期 or 禮拜.",
    "任務|rènwù|task; mission|",
    "完成|wánchéng|to complete|",
    "上傳|shàngchuán|to upload|",
    "紀錄|jìlù|record|",
    "審核|shěnhé|to check; to review|",
    "領|lǐng|to receive; to collect|",
    "運動幣|yùndòngbì|sports coins|Digital vouchers, not real cash. 幣 = currency.",
    "步|bù|step|",
    "公里|gōnglǐ|kilometre|",
    "騎腳踏車|qí jiǎotàchē|to ride a bicycle|",
    "長者|zhǎngzhě|older person; senior|A polite word for the elderly.",
    "門檻|ménkǎn|threshold; requirement|Literally “door sill”."
  ],
  tw: [
    "超商|chāoshāng|convenience store|People also just say 小七 (7-Eleven) or 全家 (FamilyMart).",
    "微笑單車|wéixiào dānchē|YouBike (public bikes)|Literally “smile bike”. Most people just say YouBike.",
    "手機計步|shǒujī jìbù|phone step counter|",
    "爬山|pá shān|to go hiking|A very popular weekend activity in Taiwan.",
    "健身房|jiànshēnfáng|gym|"
  ],
  sentences: [
    "活動|從|一月|十八|日|開始|。;huódòng cóng yī yuè shíbā rì kāishǐ.;The campaign starts on 18 January.",
    "每|個|星期|完成|一|個|任務|。;měi ge xīngqí wánchéng yí ge rènwù.;Complete one task every week.",
    "上傳|紀錄|以後|，|就|可以|領|運動幣|。;shàngchuán jìlù yǐhòu, jiù kěyǐ lǐng yùndòngbì.;Once you upload your record, you can get sports coins.",
    "一|天|走|八千|步|。;yì tiān zǒu bāqiān bù.;Walk eight thousand steps in a day.",
    "長者|的|門檻|比較|低|。;zhǎngzhě de ménkǎn bǐjiào dī.;The requirements for older people are lower.",
    "一|年|最多|可以|領|兩千四百|元|。;yì nián zuì duō kěyǐ lǐng liǎngqiān sìbǎi yuán.;You can get up to 2,400 dollars a year.",
    "*我|今天|走|了|一萬|步|，|好|累|喔|！;wǒ jīntiān zǒu le yíwàn bù, hǎo lèi o!;I walked ten thousand steps today — I'm shattered!"
  ],
  grammar: [
    { t: "只要 A，就 B", en: "“As long as A, then B”. 只要 sets a simple condition, 就 gives the result.", ex: ["民眾每個星期只要完成一個運動任務，再上傳紀錄，通過審核以後，就可以領五十元運動幣。"] },
    { t: "從 + time + 開始", en: "“Starting from …”: 從一月十八日開始 = starting on 18 January.", ex: ["活動從明年一月十八日開始。"] },
    { t: "最多 + 可以 + verb", en: "“Can … at most / up to”: 最多可以領兩千四百元 = can get up to NT$2,400.", ex: ["一年最多可以領兩千四百元。"] }
  ],
  roleplay: [
    { npc: "你聽說了嗎？明年運動也可以領運動幣！;nǐ tīngshuō le ma? míngnián yùndòng yě kěyǐ lǐng yùndòngbì!;Have you heard? Next year you can get sports coins for exercising!", expect: [["聽說"], ["知道"], ["沒"], ["真的"]], hint: "真的嗎？要做什麼？;zhēn de ma? yào zuò shénme?;Really? What do you have to do?", ok: "每個星期完成一個運動任務就可以了！;měi ge xīngqí wánchéng yí ge yùndòng rènwù jiù kěyǐ le!;You just complete one exercise task each week!",
      reacts: [
        { if: [["沒聽說"], ["沒有"], ["不知道"]], say: "是真的！運動部剛公布的。;shì zhēn de! yùndòngbù gāng gōngbù de.;It's true! The Ministry of Sports just announced it." },
        { if: [["聽說了"], ["知道"]], say: "你消息很快耶！;nǐ xiāoxí hěn kuài ye!;You're well informed!" }
      ],
      qa: [
        { if: [["多少"]], say: "每個星期五十元，一年最多兩千四百元。;měi ge xīngqí wǔshí yuán, yì nián zuì duō liǎngqiān sìbǎi yuán.;Fifty a week, up to 2,400 a year." },
        { if: [["什麼時候"], ["幾號"], ["哪天"]], say: "明年一月十八日開始。;míngnián yī yuè shíbā rì kāishǐ.;It starts on 18 January next year." },
        { if: [["忘記"], ["忘了"]], say: "忘記上傳的話，可以在下個星期一上傳。;wàngjì shàngchuán dehuà, kěyǐ zài xià ge xīngqí yī shàngchuán.;If you forget to upload, you can do it the following Monday." }
      ] },
    { npc: "你平常做什麼運動？;nǐ píngcháng zuò shénme yùndòng?;What exercise do you usually do?", expect: [["走"], ["跑"], ["騎"], ["游泳"], ["爬山"], ["健身"], ["運動"], ["不"], ["沒"]], hint: "我常常走路，一天走八千步。;wǒ chángcháng zǒulù, yì tiān zǒu bāqiān bù.;I walk a lot — eight thousand steps a day.", ok: "那你一定可以領運動幣！;nà nǐ yídìng kěyǐ lǐng yùndòngbì!;Then you'll definitely get sports coins!",
      reacts: [
        { if: [["不運動"], ["沒有運動"], ["不太運動"], ["很少"]], say: "那明年我們一起開始運動吧！;nà míngnián wǒmen yìqǐ kāishǐ yùndòng ba!;Then let's start exercising together next year!" },
        { if: [["騎"]], say: "騎腳踏車十五公里也可以喔！;qí jiǎotàchē shíwǔ gōnglǐ yě kěyǐ o!;Cycling fifteen kilometres counts too!" },
        { if: [["跑"]], say: "跑步五公里就算完成一個任務！;pǎobù wǔ gōnglǐ jiù suàn wánchéng yí ge rènwù!;Running five kilometres counts as one task!" }
      ],
      qa: [
        { if: [["你呢"], ["你做"]], say: "我喜歡騎腳踏車，週末常常去河邊騎。;wǒ xǐhuān qí jiǎotàchē, zhōumò chángcháng qù hébiān qí.;I like cycling — I often ride along the river at weekends." },
        { if: [["幾步"], ["多少步"]], say: "一天八千步，六十五歲以上六千步。;yì tiān bāqiān bù, liùshíwǔ suì yǐshàng liùqiān bù.;Eight thousand a day, or six thousand if you're 65 or over." }
      ] },
    { npc: "如果有運動幣，你想買什麼？;rúguǒ yǒu yùndòngbì, nǐ xiǎng mǎi shénme?;If you had sports coins, what would you buy?", expect: [["買"], ["想"], ["要"], ["不知道"]], hint: "我想買健康的東西。;wǒ xiǎng mǎi jiànkāng de dōngxi.;I'd like to buy something healthy.", ok: "不錯喔！不過只能買指定的健康商品。;búcuò o! búguò zhǐ néng mǎi zhǐdìng de jiànkāng shāngpǐn.;Nice! But you can only buy selected health products.",
      reacts: [
        { if: [["不知道"]], say: "沒關係，可以去超商看看。;méi guānxi, kěyǐ qù chāoshāng kànkan.;No worries — you can have a look in a convenience store." }
      ],
      qa: [
        { if: [["哪裡"], ["在哪"]], say: "可以在超商和量販店用。;kěyǐ zài chāoshāng hé liàngfàndiàn yòng.;You can use them at convenience stores and hypermarkets." },
        { if: [["你呢"], ["你想"]], say: "我也想買健康的東西！;wǒ yě xiǎng mǎi jiànkāng de dōngxi!;I'd like something healthy too!" }
      ] }
  ]
});
