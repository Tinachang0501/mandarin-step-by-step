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
