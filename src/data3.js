// Book 3 lessons 1–12, adapted from 《學華語向前走》第三冊 © 僑務委員會 (OCAC, Taiwan), open licence.
LESSONS.push(
{
  id: 25, book: 3, num: 1, zh: "上課了", py: "shàng kè le", en: "Class has begun",
  goal: "Say what you did in the holidays; morning / afternoon; classroom requests.",
  dialogue: [
    ["老師", "同學們，歡迎你們回來上課。", "tóngxuémen, huānyíng nǐmen huílái shàng kè.", "Welcome back to class, everyone."],
    ["學生", "老師好！", "lǎoshī hǎo!", "Hello, Teacher!"],
    ["老師", "你們放假的時候做了什麼？", "nǐmen fàngjià de shíhòu zuò le shénme?", "What did you do in the holidays?"],
    ["友朋", "上午我在家練習寫字，下午我去游泳。", "shàngwǔ wǒ zài jiā liànxí xiě zì, xiàwǔ wǒ qù yóuyǒng.", "In the mornings I practised writing characters at home, and in the afternoons I went swimming."],
    ["張莉", "我天天在家寫書法，也跟爸爸下棋。", "wǒ tiāntiān zài jiā xiě shūfǎ, yě gēn bàba xiàqí.", "I did calligraphy at home every day, and played chess with my dad."],
    ["老師", "很好！很有意思！我們現在開始上課吧！", "hěn hǎo! hěn yǒu yìsi! wǒmen xiànzài kāishǐ shàng kè ba!", "Very good! How interesting! Let's start the lesson now!"],
    ["大文", "老師，我們今天會玩遊戲嗎？", "lǎoshī, wǒmen jīntiān huì wán yóuxì ma?", "Teacher, will we play games today?"],
    ["老師", "等一下，請先打開課本，大家跟我一起念。", "děng yíxià, qǐng xiān dǎkāi kèběn, dàjiā gēn wǒ yìqǐ niàn.", "In a moment. First, please open your textbooks and read aloud with me."]
  ],
  vocab: [
    "回來|huílái|to come back|",
    "上課|shàng kè|to have class; class starts|",
    "放假|fàngjià|to be on holiday|",
    "上午|shàngwǔ|morning|",
    "下午|xiàwǔ|afternoon|",
    "練習|liànxí|to practise|",
    "寫字|xiě zì|to write characters|",
    "天天|tiāntiān|every day|",
    "書法|shūfǎ|calligraphy|",
    "下棋|xiàqí|to play chess|Covers Chinese chess (象棋) and Go (圍棋) too.",
    "開始|kāishǐ|to begin|",
    "遊戲|yóuxì|game|",
    "等一下|děng yíxià|wait a moment; in a moment|",
    "打開|dǎkāi|to open|",
    "課本|kèběn|textbook|",
    "念|niàn|to read aloud|"
  ],
  tw: [
    "開學|kāixué|school / term starts|",
    "寒假|hánjià|winter holidays|Taiwan's winter break falls around Chinese New Year.",
    "下課|xià kè|class is over|",
    "補習班|bǔxíbān|cram school|Most Taiwanese pupils go to one after school.",
    "等我一下|děng wǒ yíxià|wait for me a sec|",
    "我先走了|wǒ xiān zǒu le|I'm off now|The polite way to leave work or a class."
  ],
  sentences: [
    "你們|放假|的|時候|做|了|什麼|？;nǐmen fàngjià de shíhòu zuò le shénme?;What did you do in the holidays?",
    "上午|我|在|家|練習|寫字|。;shàngwǔ wǒ zài jiā liànxí xiě zì.;In the morning I practised writing characters at home.",
    "下午|我|去|游泳|。;xiàwǔ wǒ qù yóuyǒng.;In the afternoon I went swimming.",
    "我|天天|在|家|寫|書法|。;wǒ tiāntiān zài jiā xiě shūfǎ.;I did calligraphy at home every day.",
    "我們|現在|開始|上課|吧|！;wǒmen xiànzài kāishǐ shàng kè ba!;Let's start the lesson now!",
    "請|先|打開|課本|。;qǐng xiān dǎkāi kèběn.;Please open your textbooks first.",
    "*寒假|你|去|哪裡|玩|？;hánjià nǐ qù nǎlǐ wán?;Where did you go in the winter holidays?",
    "*等我一下|，|我|馬上|來|！;děng wǒ yíxià, wǒ mǎshàng lái!;Wait for me a sec, I'm coming!"
  ],
  grammar: [
    { t: "Time + 在 + place + action", en: "Chinese order is time first, then place, then the action — the reverse of English “I swam in the afternoon”.", ex: ["上午我在家練習寫字。", "他天天跟爸爸在公園運動。"] },
    { t: "…的時候", en: "“When / during …”: 放假的時候 = during the holidays.", ex: ["你們放假的時候做了什麼？"] },
    { t: "Verb + 了", en: "了 after a verb marks a completed action: 做了什麼 = what did you do?", ex: ["你們放假的時候做了什麼？"] },
    { t: "請先…", en: "Polite instruction: 請 = please, 先 = first.", ex: ["請先打開課本。"] }
  ],
  roleplay: [
    { npc: "放假的時候你做了什麼？;fàngjià de shíhòu nǐ zuò le shénme?;What did you do in the holidays?", expect: [["去"], ["在家"], ["了"]], hint: "我去台灣玩了。;wǒ qù Táiwān wán le.;I went to Taiwan.", ok: "好棒喔！;hǎo bàng o!;Brilliant!",
      reacts: [
        { if: [["在家"], ["沒有"], ["沒去"]], say: "在家休息也很好啊！;zài jiā xiūxí yě hěn hǎo a!;Resting at home is nice too!" },
        { if: [["台灣"]], say: "台灣很好玩吧！;Táiwān hěn hǎowán ba!;Taiwan's great fun, isn't it!" },
        { if: [["玩"], ["旅行"]], say: "哇，聽起來好好玩喔！;wa, tīngqǐlái hǎo hǎowán o!;Wow, that sounds like great fun!" }
      ],
      qa: [
        { if: [["你呢"], ["你做"], ["你去"]], say: "我回南部看爺爺奶奶了。;wǒ huí nánbù kàn yéye nǎinai le.;I went down south to see my grandparents." },
        { if: [["好玩嗎"], ["怎麼樣"]], say: "很好玩，我吃了很多好吃的！;hěn hǎowán, wǒ chī le hěn duō hǎochī de!;Great fun — I ate loads of good food!" }
      ] },
    { npc: "你天天練習中文嗎？;nǐ tiāntiān liànxí zhōngwén ma?;Do you practise Chinese every day?", expect: [["天天"], ["練習"], ["不"], ["有時候"]], hint: "對，我天天練習寫字。;duì, wǒ tiāntiān liànxí xiě zì.;Yes, I practise writing characters every day.", ok: "很好！;hěn hǎo!;Very good!",
      reacts: [
        { if: [["不"], ["沒有"], ["有時候"]], say: "沒關係，有空就練習吧！;méi guānxi, yǒu kòng jiù liànxí ba!;No worries — just practise when you're free!" },
        { if: [["天天"], ["對"], ["是"]], say: "你好認真喔！;nǐ hǎo rènzhēn o!;You're so hard-working!" }
      ],
      qa: [
        { if: [["怎麼練習"], ["怎麼"]], say: "每天聽一點、說一點，就會進步！;měitiān tīng yìdiǎn, shuō yìdiǎn, jiù huì jìnbù!;Listen a bit and speak a bit every day, and you'll improve!" },
        { if: [["你呢"], ["你天天"], ["你也"]], say: "我天天練習英文，可是好難喔！;wǒ tiāntiān liànxí yīngwén, kěshì hǎo nán o!;I practise English every day, but it's so hard!" }
      ] },
    { npc: "我們現在開始上課吧！;wǒmen xiànzài kāishǐ shàng kè ba!;Let's start the lesson now!", expect: [["好"], ["遊戲"], ["等"]], hint: "好！今天會玩遊戲嗎？;hǎo! jīntiān huì wán yóuxì ma?;OK! Will we play games today?", ok: "好，請打開課本！;hǎo, qǐng dǎkāi kèběn!;Right, please open your books!",
      reacts: [
        { if: [["等"]], say: "好，我等你一下喔！;hǎo, wǒ děng nǐ yíxià o!;OK, I'll wait a moment for you!" },
        { if: [["遊戲"]], say: "好啊，先打開課本喔！;hǎo a, xiān dǎkāi kèběn o!;Sure — open your book first!" }
      ],
      qa: [
        { if: [["遊戲"]], say: "會，下課前我們玩遊戲！;huì, xià kè qián wǒmen wán yóuxì!;Yes — we'll play a game before the end of class!" },
        { if: [["幾頁"], ["第幾課"]], say: "我們從第十頁開始。;wǒmen cóng dì shí yè kāishǐ.;We'll start from page ten." },
        { if: [["學什麼"], ["什麼"]], say: "今天我們學新的生字。;jīntiān wǒmen xué xīn de shēngzì.;Today we're learning new characters." }
      ] }
  ]
},
{
  id: 26, book: 3, num: 2, zh: "我跑得最快", py: "wǒ pǎo de zuì kuài", en: "I run the fastest",
  goal: "Say how well you do something with 得; ask “tired? hungry?”; first … then ….",
  dialogue: [
    ["張莉", "媽媽，我回來了。", "māma, wǒ huílái le.", "Mum, I'm home."],
    ["媽媽", "你回來了，今天在學校怎麼樣？", "nǐ huílái le, jīntiān zài xuéxiào zěnmeyàng?", "You're back! How was school today?"],
    ["張莉", "我很開心！上體育課的時候，我跑得最快。", "wǒ hěn kāixīn! shàng tǐyù kè de shíhòu, wǒ pǎo de zuì kuài.", "I had a great day! In PE I ran the fastest."],
    ["媽媽", "太好了！你累不累？餓不餓？", "tài hǎo le! nǐ lèi bú lèi? è bú è?", "Brilliant! Are you tired? Are you hungry?"],
    ["張莉", "我很累，也很餓。", "wǒ hěn lèi, yě hěn è.", "I'm tired, and hungry too."],
    ["媽媽", "要不要吃一點東西？", "yào bú yào chī yìdiǎn dōngxi?", "Would you like something to eat?"],
    ["張莉", "要，我想先吃餅乾，再做功課。今天老師叫我們讀一本書。", "yào, wǒ xiǎng xiān chī bǐnggān, zài zuò gōngkè. jīntiān lǎoshī jiào wǒmen dú yì běn shū.", "Yes. I'd like some biscuits first, then I'll do my homework. Today the teacher told us to read a book."],
    ["媽媽", "那麼，吃了餅乾，我們再一起看書。", "nàme, chī le bǐnggān, wǒmen zài yìqǐ kàn shū.", "Right then — after your biscuits, we'll read the book together."],
    ["張莉", "好，我先去洗手。", "hǎo, wǒ xiān qù xǐ shǒu.", "OK, I'll go and wash my hands first."]
  ],
  vocab: [
    "怎麼樣|zěnmeyàng|how is it? how was it?|",
    "開心|kāixīn|happy|",
    "體育課|tǐyù kè|PE (physical education)|",
    "得|de|(links a verb to how it's done)|跑得快 = run fast.",
    "快|kuài|fast|",
    "最|zuì|most|",
    "累|lèi|tired|",
    "餓|è|hungry|",
    "一點|yìdiǎn|a little|",
    "東西|dōngxi|thing(s)|",
    "餅乾|bǐnggān|biscuit|",
    "功課|gōngkè|homework|",
    "叫|jiào|to tell (someone to do something)|",
    "讀|dú|to read|",
    "本|běn|(measure word for books)|",
    "那麼|nàme|well then|",
    "洗手|xǐ shǒu|to wash your hands|"
  ],
  tw: [
    "我回來了|wǒ huílái le|I'm home!|Said as you walk in the door.",
    "肚子餓了|dùzi è le|I'm hungry|Literally “my tummy's hungry”.",
    "吃點心|chī diǎnxīn|have a snack|",
    "寫作業|xiě zuòyè|do homework|Taiwanese kids say 寫作業 more than 做功課.",
    "累死了|lèi sǐ le|I'm shattered|Literally “tired to death” — casual and very common.",
    "好累喔|hǎo lèi o|so tired|"
  ],
  sentences: [
    "今天|在|學校|怎麼樣|？;jīntiān zài xuéxiào zěnmeyàng?;How was school today?",
    "我|跑|得|最|快|。;wǒ pǎo de zuì kuài.;I ran the fastest.",
    "你|累|不|累|？;nǐ lèi bú lèi?;Are you tired?",
    "我|很|累|，|也|很|餓|。;wǒ hěn lèi, yě hěn è.;I'm tired, and hungry too.",
    "要不要|吃|一點|東西|？;yào bú yào chī yìdiǎn dōngxi?;Would you like something to eat?",
    "我|想|先|吃|餅乾|，|再|做|功課|。;wǒ xiǎng xiān chī bǐnggān, zài zuò gōngkè.;I want to have biscuits first, then do my homework.",
    "吃|了|餅乾|，|我們|再|一起|看書|。;chī le bǐnggān, wǒmen zài yìqǐ kàn shū.;After the biscuits, we'll read together.",
    "*我|肚子|餓|了|。;wǒ dùzi è le.;I'm hungry.",
    "*今天|好|累|喔|！;jīntiān hǎo lèi o!;I'm so tired today!"
  ],
  grammar: [
    { t: "Verb + 得 + adjective", en: "Says how well or how fast you do something: 跑得快 = run fast, 跑得最快 = run the fastest.", ex: ["我跑得最快。"] },
    { t: "Adj + 不 + Adj?", en: "A yes/no question made by repeating with 不: 累不累 = tired or not?", ex: ["你累不累？餓不餓？", "要不要吃一點東西？"] },
    { t: "先…，再…", en: "“First …, then …”.", ex: ["我想先吃餅乾，再做功課。"] },
    { t: "Verb + 了 + object，再…", en: "“After doing X, (then) …”.", ex: ["吃了餅乾，我們再一起看書。"] }
  ],
  roleplay: [
    { npc: "你回來了！今天怎麼樣？;nǐ huílái le! jīntiān zěnmeyàng?;You're back! How was today?", expect: [["開心"], ["好"], ["累"], ["不錯"]], hint: "我很開心！;wǒ hěn kāixīn!;I had a great day!", ok: "這樣啊！;zhèyàng a!;Ah, I see!",
      reacts: [
        { if: [["不好"], ["不開心"], ["不太"]], say: "唉，辛苦你了，休息一下吧！;āi, xīnkǔ nǐ le, xiūxí yíxià ba!;Aw, poor you — have a little rest!" },
        { if: [["累"]], say: "辛苦了，快坐下來吧！;xīnkǔ le, kuài zuò xiàlái ba!;You must be tired — come and sit down!" },
        { if: [["開心"], ["不錯"], ["好"]], say: "太好了！看你笑得好開心！;tài hǎo le! kàn nǐ xiào de hǎo kāixīn!;Brilliant! You look so happy!" }
      ],
      qa: [
        { if: [["你呢"], ["你今天"]], say: "我今天也很好，謝謝！;wǒ jīntiān yě hěn hǎo, xièxie!;I've had a good day too, thanks!" },
        { if: [["跑"], ["比賽"]], say: "聽說你跑得最快，好厲害！;tīngshuō nǐ pǎo de zuì kuài, hǎo lìhài!;I hear you were the fastest — amazing!" }
      ] },
    { npc: "你累不累？;nǐ lèi bú lèi?;Are you tired?", expect: [["累"]], hint: "我很累，也很餓。;wǒ hěn lèi, yě hěn è.;I'm tired, and hungry too.", ok: "那我們去吃點東西吧！;nà wǒmen qù chī diǎn dōngxi ba!;Let's go and get something to eat, then!",
      reacts: [
        { if: [["不累"], ["不會"]], say: "哇，你精神真好！;wa, nǐ jīngshén zhēn hǎo!;Wow, you're full of beans!" },
        { if: [["餓"]], say: "那我們快去吃東西吧！;nà wǒmen kuài qù chī dōngxi ba!;Then let's hurry and get some food!" },
        { if: [["累"]], say: "辛苦了，今天早點睡喔！;xīnkǔ le, jīntiān zǎo diǎn shuì o!;Poor you — get an early night tonight!" }
      ],
      qa: [
        { if: [["吃什麼"]], say: "我想吃牛肉麵！;wǒ xiǎng chī niúròumiàn!;I fancy beef noodles!" },
        { if: [["你呢"], ["你累"]], say: "我還好，不太累。;wǒ hái hǎo, bú tài lèi.;I'm OK, not too tired." }
      ] },
    { npc: "你想先吃東西，還是先休息？;nǐ xiǎng xiān chī dōngxi, háishì xiān xiūxí?;Do you want to eat first, or rest first?", expect: [["先"], ["吃"], ["休息"]], hint: "我想先吃東西，再休息。;wǒ xiǎng xiān chī dōngxi, zài xiūxí.;I'd like to eat first, then rest.", ok: "好啊！;hǎo a!;Sure!",
      reacts: [
        { if: [["先休息"], ["先睡"]], say: "好，你先休息，我等你。;hǎo, nǐ xiān xiūxí, wǒ děng nǐ.;OK, you rest first — I'll wait for you." },
        { if: [["吃"]], say: "好，我們去吃好吃的！;hǎo, wǒmen qù chī hǎochī de!;OK, let's go and eat something tasty!" },
        { if: [["休息"]], say: "好，你先好好休息吧！;hǎo, nǐ xiān hǎohǎo xiūxí ba!;OK, have a good rest first!" }
      ],
      qa: [
        { if: [["吃什麼"]], say: "冰箱裡有水餃喔！;bīngxiāng lǐ yǒu shuǐjiǎo o!;There are dumplings in the fridge!" },
        { if: [["你呢"], ["你想"]], say: "我想先吃，我好餓喔！;wǒ xiǎng xiān chī, wǒ hǎo è o!;I'd eat first — I'm starving!" }
      ] }
  ]
},
{
  id: 27, book: 3, num: 3, zh: "我要買鉛筆", py: "wǒ yào mǎi qiānbǐ", en: "I want to buy pencils",
  goal: "Go shopping; ask the price and the total; measure words; cheap vs expensive.",
  dialogue: [
    ["爸爸", "你要買什麼？", "nǐ yào mǎi shénme?", "What do you want to buy?"],
    ["文文", "我要買鉛筆、蠟筆和筆記本。", "wǒ yào mǎi qiānbǐ, làbǐ hé bǐjìběn.", "I want to buy pencils, crayons and notebooks."],
    ["爸爸", "你自己選，不要買太貴的。", "nǐ zìjǐ xuǎn, bú yào mǎi tài guì de.", "Choose them yourself, but don't buy anything too expensive."],
    ["文文", "爸爸，我還想買這個藍色的背包。", "bàba, wǒ hái xiǎng mǎi zhège lánsè de bēibāo.", "Dad, I'd also like this blue rucksack."],
    ["爸爸", "這個背包79塊，太貴了。", "zhège bēibāo qīshíjiǔ kuài, tài guì le.", "This rucksack is 79 dollars — that's too expensive."],
    ["文文", "爸爸，你看，那黃色的背包58塊，又便宜又好看。", "bàba, nǐ kàn, nà huángsè de bēibāo wǔshíbā kuài, yòu piányí yòu hǎokàn.", "Dad, look — that yellow rucksack is 58 dollars. It's cheap and it looks nice."],
    ["爸爸", "好，一共多少錢？", "hǎo, yígòng duōshǎo qián?", "OK. How much is it altogether?"],
    ["文文", "一個背包58塊、兩盒蠟筆20塊、三本筆記本12塊、十枝鉛筆9塊，一共99塊，不到100塊錢。", "yí ge bēibāo wǔshíbā kuài, liǎng hé làbǐ èrshí kuài, sān běn bǐjìběn shí'èr kuài, shí zhī qiānbǐ jiǔ kuài, yígòng jiǔshíjiǔ kuài, bú dào yìbǎi kuài qián.", "One rucksack 58, two boxes of crayons 20, three notebooks 12, ten pencils 9 — 99 dollars altogether, under 100."]
  ],
  vocab: [
    "鉛筆|qiānbǐ|pencil|",
    "蠟筆|làbǐ|crayon|",
    "筆記本|bǐjìběn|notebook|",
    "自己|zìjǐ|yourself, oneself|",
    "選|xuǎn|to choose|",
    "貴|guì|expensive|",
    "藍色|lánsè|blue|",
    "背包|bēibāo|rucksack, backpack|",
    "塊|kuài|dollar (spoken)|In Taiwan 塊 means NT dollars: 100 塊 is roughly £2–3.",
    "黃色|huángsè|yellow|",
    "又…又…|yòu… yòu…|both … and …|",
    "便宜|piányí|cheap|Taiwan says piányí, with a second tone on 宜.",
    "好看|hǎokàn|good-looking, nice|",
    "一共|yígòng|altogether|",
    "多少錢|duōshǎo qián|how much (money)?|",
    "盒|hé|box (measure word)|",
    "枝|zhī|(measure word for pens and pencils)|",
    "不到|bú dào|under, less than|"
  ],
  tw: [
    "這個多少錢？|zhège duōshǎo qián?|how much is this?|",
    "可以算便宜一點嗎？|kěyǐ suàn piányí yìdiǎn ma?|could you do it a bit cheaper?|Fine at night markets, not in shops with price tags.",
    "文具店|wénjùdiàn|stationery shop|",
    "超商|chāoshāng|convenience store|7-Eleven and FamilyMart are everywhere; many people just say 小七 for 7-Eleven.",
    "刷卡|shuā kǎ|pay by card|",
    "悠遊卡|yōuyóukǎ|EasyCard|Taipei's travel card — tap it on the MRT and in convenience stores.",
    "找錢|zhǎo qián|give change|"
  ],
  sentences: [
    "你|要|買|什麼|？;nǐ yào mǎi shénme?;What do you want to buy?",
    "我|要|買|鉛筆|、|蠟筆|和|筆記本|。;wǒ yào mǎi qiānbǐ, làbǐ hé bǐjìběn.;I want to buy pencils, crayons and notebooks.",
    "不要|買|太|貴|的|。;bú yào mǎi tài guì de.;Don't buy anything too expensive.",
    "這個|背包|太|貴|了|。;zhège bēibāo tài guì le.;This rucksack is too expensive.",
    "那|黃色|的|背包|又|便宜|又|好看|。;nà huángsè de bēibāo yòu piányí yòu hǎokàn.;That yellow rucksack is cheap and looks nice.",
    "一共|多少|錢|？;yígòng duōshǎo qián?;How much is it altogether?",
    "一共|九十九|塊|，|不到|一百|塊|錢|。;yígòng jiǔshíjiǔ kuài, bú dào yìbǎi kuài qián.;99 altogether — under 100.",
    "*這個|多少|錢|？;zhège duōshǎo qián?;How much is this?",
    "*可以|刷卡|嗎|？;kěyǐ shuā kǎ ma?;Can I pay by card?"
  ],
  grammar: [
    { t: "Number + measure word + noun", en: "Every counted noun needs a measure word: 個 (general), 盒 (boxes), 本 (books), 枝 (pens and pencils).", ex: ["一個背包", "兩盒蠟筆", "三本筆記本", "十枝鉛筆"] },
    { t: "又…又…", en: "“Both … and …” for two qualities at once.", ex: ["那黃色的背包又便宜又好看。"] },
    { t: "太…了", en: "“Too …”: 太貴了 = too expensive.", ex: ["這個背包79塊，太貴了。"] },
    { t: "Adjective + 的", en: "“The … one”: the noun can be dropped — 太貴的 = an expensive one.", ex: ["不要買太貴的。"] }
  ],
  roleplay: [
    { npc: "歡迎光臨！你要買什麼？;huānyíng guānglín! nǐ yào mǎi shénme?;Welcome! What would you like?", expect: [["買"], ["要"]], hint: "我要買筆記本。;wǒ yào mǎi bǐjìběn.;I'd like a notebook.", ok: "好，在這裡。;hǎo, zài zhèlǐ.;OK, here you are.",
      reacts: [
        { if: [["不要"], ["看看"]], say: "沒問題，慢慢看！;méi wèntí, mànmàn kàn!;No problem — take your time!" },
        { if: [["鉛筆"]], say: "鉛筆在這裡，有很多顏色喔！;qiānbǐ zài zhèlǐ, yǒu hěn duō yánsè o!;Pencils are here — lots of colours!" },
        { if: [["筆記本"], ["本子"]], say: "筆記本在這邊，請看看。;bǐjìběn zài zhèbiān, qǐng kànkàn.;The notebooks are over here — have a look." }
      ],
      qa: [
        { if: [["多少錢"], ["幾塊"]], say: "鉛筆一枝十塊，筆記本一本十二塊。;qiānbǐ yì zhī shí kuài, bǐjìběn yì běn shí'èr kuài.;Pencils are 10 dollars each, notebooks 12." },
        { if: [["有"]], say: "有啊，在這邊！;yǒu a, zài zhèbiān!;Yes, over here!" }
      ] },
    { npc: "你要幾本？;nǐ yào jǐ běn?;How many would you like?", expect: [["本"]], hint: "我要三本。;wǒ yào sān běn.;Three, please.", ok: "沒問題！;méi wèntí!;No problem!",
      reacts: [
        { if: [["一本"]], say: "一本，沒問題！;yì běn, méi wèntí!;Just one — no problem!" },
        { if: [["十"]], say: "哇，買這麼多！;wa, mǎi zhème duō!;Wow, that's a lot!" }
      ],
      qa: [
        { if: [["多少錢"], ["幾塊"]], say: "一本十二塊。;yì běn shí'èr kuài.;Twelve dollars each." },
        { if: [["顏色"]], say: "有紅色、藍色和黃色。;yǒu hóngsè, lánsè hé huángsè.;There's red, blue and yellow." }
      ] },
    { npc: "還要別的嗎？;hái yào bié de ma?;Anything else?", expect: [["不用"], ["多少錢"], ["要"]], hint: "不用了，一共多少錢？;bú yòng le, yígòng duōshǎo qián?;No thanks. How much is that altogether?", ok: "好的，謝謝你！;hǎo de, xièxie nǐ!;Right — thank you!",
      reacts: [
        { if: [["不用"], ["不要"], ["沒有"]], say: "好的，馬上幫你算。;hǎo de, mǎshàng bāng nǐ suàn.;Right, I'll add it up for you." },
        { if: [["要"]], say: "好，你慢慢看！;hǎo, nǐ mànmàn kàn!;Sure, take your time!" }
      ],
      qa: [
        { if: [["多少錢"], ["一共"], ["幾塊"]], say: "一共三十六塊，謝謝！;yígòng sānshíliù kuài, xièxie!;That's 36 dollars altogether. Thank you!" },
        { if: [["刷卡"], ["信用卡"]], say: "可以啊，刷卡也可以。;kěyǐ a, shuākǎ yě kěyǐ.;Sure, cards are fine too." }
      ] }
  ]
},
{
  id: 28, book: 3, num: 4, zh: "我的生日會", py: "wǒ de shēngrì huì", en: "My birthday party",
  goal: "Plan a party; invite friends; party food and drinks; if … then ….",
  dialogue: [
    ["媽媽", "下個星期天是你的生日，你想做什麼？", "xià ge xīngqítiān shì nǐ de shēngrì, nǐ xiǎng zuò shénme?", "Next Sunday is your birthday. What would you like to do?"],
    ["張莉", "我想請朋友來家裡玩，可以嗎？", "wǒ xiǎng qǐng péngyǒu lái jiālǐ wán, kěyǐ ma?", "I'd like to invite some friends round. Can I?"],
    ["媽媽", "可以，我們要準備一些吃的東西。", "kěyǐ, wǒmen yào zhǔnbèi yìxiē chī de dōngxi.", "Yes, you can. We'll need to get some food ready."],
    ["張莉", "如果有炸雞和洋芋片，就太好了！", "rúguǒ yǒu zhájī hé yángyùpiàn, jiù tài hǎo le!", "If there's fried chicken and crisps, that would be brilliant!"],
    ["媽媽", "你們要喝什麼飲料？", "nǐmen yào hē shénme yǐnliào?", "What would you all like to drink?"],
    ["張莉", "汽水或是可樂。媽媽，能不能幫我們做春捲和珍珠奶茶？", "qìshuǐ huòshì kělè. māma, néng bù néng bāng wǒmen zuò chūnjuǎn hé zhēnzhū nǎichá?", "Fizzy drinks or cola. Mum, could you make us spring rolls and bubble tea?"],
    ["媽媽", "好，我還可以準備一點沙拉。", "hǎo, wǒ hái kěyǐ zhǔnbèi yìdiǎn shālā.", "OK, and I can make a little salad too."],
    ["張莉", "謝謝媽媽。別忘了還要買草莓蛋糕。", "xièxie māma. bié wàng le hái yào mǎi cǎoméi dàngāo.", "Thanks, Mum. Don't forget we need a strawberry cake as well."]
  ],
  vocab: [
    "生日會|shēngrì huì|birthday party|",
    "星期天|xīngqítiān|Sunday|Taiwan reads 期 as qí.",
    "請|qǐng|to invite|",
    "家裡|jiālǐ|at home|",
    "準備|zhǔnbèi|to prepare|",
    "一些|yìxiē|some|",
    "如果…就…|rúguǒ… jiù…|if … then …|",
    "炸雞|zhájī|fried chicken|",
    "洋芋片|yángyùpiàn|crisps|Taiwan word; mainland China says 薯片.",
    "飲料|yǐnliào|drink(s)|",
    "汽水|qìshuǐ|fizzy drink|",
    "或是|huòshì|or|",
    "可樂|kělè|cola|",
    "春捲|chūnjuǎn|spring roll|",
    "珍珠奶茶|zhēnzhū nǎichá|bubble tea|Invented in Taiwan in the 1980s.",
    "沙拉|shālā|salad|",
    "別忘了|bié wàng le|don't forget|",
    "草莓|cǎoméi|strawberry|",
    "蛋糕|dàngāo|cake|"
  ],
  tw: [
    "珍奶|zhēnnǎi|bubble tea (short form)|",
    "半糖少冰|bàn táng shǎo bīng|half sugar, less ice|Drinks shops always ask your sugar and ice levels.",
    "慶生|qìngshēng|celebrate a birthday|",
    "壽星|shòuxīng|the birthday boy / girl|",
    "吹蠟燭|chuī làzhú|blow out the candles|",
    "許願|xǔyuàn|make a wish|Taiwanese often make three wishes and keep the last one secret.",
    "切蛋糕|qiē dàngāo|cut the cake|"
  ],
  sentences: [
    "下|個|星期天|是|你|的|生日|。;xià ge xīngqítiān shì nǐ de shēngrì.;Next Sunday is your birthday.",
    "我|想|請|朋友|來|家裡|玩|。;wǒ xiǎng qǐng péngyǒu lái jiālǐ wán.;I'd like to invite friends round.",
    "我們|要|準備|一些|吃|的|東西|。;wǒmen yào zhǔnbèi yìxiē chī de dōngxi.;We need to get some food ready.",
    "如果|有|炸雞|，|就|太|好|了|！;rúguǒ yǒu zhájī, jiù tài hǎo le!;If there's fried chicken, that would be brilliant!",
    "你們|要|喝|什麼|飲料|？;nǐmen yào hē shénme yǐnliào?;What would you like to drink?",
    "能不能|幫|我們|做|春捲|？;néng bù néng bāng wǒmen zuò chūnjuǎn?;Could you make us spring rolls?",
    "別|忘了|買|草莓|蛋糕|。;bié wàng le mǎi cǎoméi dàngāo.;Don't forget to buy a strawberry cake.",
    "*我|要|一|杯|珍奶|，|半糖|少冰|。;wǒ yào yì bēi zhēnnǎi, bàn táng shǎo bīng.;One bubble tea, half sugar, less ice, please.",
    "*我們|一起|幫|他|慶生|吧|！;wǒmen yìqǐ bāng tā qìngshēng ba!;Let's celebrate his birthday together!"
  ],
  grammar: [
    { t: "如果…，就…", en: "“If …, then …”. 就 introduces the result.", ex: ["如果有炸雞和洋芋片，就太好了！"] },
    { t: "能不能 + verb？", en: "A polite request: “Could you …?”", ex: ["媽媽，能不能幫我們做春捲和珍珠奶茶？"] },
    { t: "A 或是 B", en: "“A or B” in a statement. In a question use 還是 instead.", ex: ["汽水或是可樂。"] },
    { t: "別 + verb", en: "“Don't …” — 別忘了 = don't forget.", ex: ["別忘了還要買草莓蛋糕。"] }
  ],
  roleplay: [
    { npc: "你的生日是幾月幾號？;nǐ de shēngrì shì jǐ yuè jǐ hào?;When is your birthday?", expect: [["月"], ["號"]], hint: "我的生日是五月十號。;wǒ de shēngrì shì wǔ yuè shí hào.;My birthday is 10 May.", ok: "我記住了！;wǒ jìzhù le!;Got it — I'll remember!",
      reacts: [
        { if: [["九月"], ["十月"], ["十一月"]], say: "是秋天的生日耶！;shì qiūtiān de shēngrì ye!;An autumn birthday!" },
        { if: [["十二月"], ["一月"], ["二月"]], say: "是冬天的生日耶！;shì dōngtiān de shēngrì ye!;A winter birthday!" },
        { if: [["三月"], ["四月"], ["五月"]], say: "是春天的生日耶！;shì chūntiān de shēngrì ye!;A spring birthday!" },
        { if: [["六月"], ["七月"], ["八月"]], say: "是夏天的生日耶！;shì xiàtiān de shēngrì ye!;A summer birthday!" }
      ],
      qa: [
        { if: [["你呢"], ["你的生日"], ["你的"]], say: "我的生日快到了喔！;wǒ de shēngrì kuài dào le o!;Mine's coming up soon!" },
        { if: [["為什麼"]], say: "因為我要祝你生日快樂啊！;yīnwèi wǒ yào zhù nǐ shēngrì kuàilè a!;Because I want to wish you happy birthday!" }
      ] },
    { npc: "生日的時候你想做什麼？;shēngrì de shíhòu nǐ xiǎng zuò shénme?;What would you like to do on your birthday?", expect: [["想"], ["請"], ["吃"]], hint: "我想請朋友來家裡玩。;wǒ xiǎng qǐng péngyǒu lái jiālǐ wán.;I'd like to have friends round.", ok: "好好玩喔！;hǎo hǎowán o!;Sounds fun!",
      reacts: [
        { if: [["不想"], ["不知道"], ["沒有"]], say: "沒關係，慢慢想！;méi guānxi, mànmàn xiǎng!;No rush — have a think!" },
        { if: [["吃"]], say: "好棒，生日就是要吃好吃的！;hǎo bàng, shēngrì jiù shì yào chī hǎochī de!;Brilliant — birthdays are for good food!" },
        { if: [["朋友"], ["請"]], say: "好熱鬧喔，一定很好玩！;hǎo rènào o, yídìng hěn hǎowán!;How lively — it'll be great fun!" }
      ],
      qa: [
        { if: [["可以來"], ["你要來"], ["你來"], ["你會來"]], say: "好啊，我一定去！;hǎo a, wǒ yídìng qù!;Sure, I'll definitely come!" },
        { if: [["你呢"], ["你想"]], say: "我想跟家人去吃火鍋。;wǒ xiǎng gēn jiārén qù chī huǒguō.;I'd like to go for hot pot with my family." }
      ] },
    { npc: "你要喝什麼飲料？;nǐ yào hē shénme yǐnliào?;What would you like to drink?", expect: [["奶茶"], ["可樂"], ["汽水"], ["茶"], ["水"], ["咖啡"], ["要"]], hint: "我要珍珠奶茶，半糖少冰。;wǒ yào zhēnzhū nǎichá, bàn táng shǎo bīng.;Bubble tea, half sugar, less ice.", ok: "好，馬上來！;hǎo, mǎshàng lái!;Coming right up!",
      reacts: [
        { if: [["不要"], ["不用"], ["不喝"]], say: "好，想喝再跟我說喔！;hǎo, xiǎng hē zài gēn wǒ shuō o!;OK — just tell me if you want something!" },
        { if: [["奶茶"]], say: "好，奶茶馬上來！;hǎo, nǎichá mǎshàng lái!;OK, one milk tea coming up!" },
        { if: [["可樂"], ["汽水"]], say: "好，給你冰的！;hǎo, gěi nǐ bīng de!;OK, a nice cold one for you!" }
      ],
      qa: [
        { if: [["有什麼"], ["有沒有"], ["哪些"]], say: "有奶茶、可樂和果汁。;yǒu nǎichá, kělè hé guǒzhī.;There's milk tea, cola and juice." },
        { if: [["你呢"], ["你喝"], ["你要"]], say: "我要一杯紅茶。;wǒ yào yì bēi hóngchá.;I'll have a black tea." }
      ] }
  ]
},
{
  id: 29, book: 3, num: 5, zh: "天氣變涼了", py: "tiānqì biàn liáng le", en: "It's turned cool",
  goal: "Talk about the weather and temperature; about / roughly; “extremely”.",
  dialogue: [
    ["心美", "喂，奶奶，我是心美，您好嗎？您那裡的天氣變涼了嗎？", "wéi, nǎinai, wǒ shì Xīnměi, nín hǎo ma? nín nàlǐ de tiānqì biàn liáng le ma?", "Hello? Grandma, it's May. How are you? Has the weather turned cool where you are?"],
    ["奶奶", "我很好。現在的溫度大概是十八度，很涼快。你那裡呢？", "wǒ hěn hǎo. xiànzài de wēndù dàgài shì shíbā dù, hěn liángkuài. nǐ nàlǐ ne?", "I'm very well. It's about 18 degrees at the moment — nice and cool. What about where you are?"],
    ["心美", "我們這裡已經開始下雪了，天氣非常冷，差不多是零下三度。", "wǒmen zhèlǐ yǐjīng kāishǐ xià xuě le, tiānqì fēicháng lěng, chàbuduō shì língxià sān dù.", "It's already started snowing here. It's freezing — about minus three."],
    ["奶奶", "你得多穿一點衣服，別感冒了！", "nǐ děi duō chuān yìdiǎn yīfú, bié gǎnmào le!", "You must wrap up warm — don't catch a cold!"],
    ["心美", "我不喜歡冬天，冷得不得了！希望春天快點來。", "wǒ bù xǐhuān dōngtiān, lěng de bùdéliǎo! xīwàng chūntiān kuài diǎn lái.", "I don't like winter — it's so cold! I hope spring comes soon."],
    ["奶奶", "我們這裡的春天很暖和，但是常常下雨。", "wǒmen zhèlǐ de chūntiān hěn nuǎnhuo, dànshì chángcháng xià yǔ.", "Spring here is warm, but it often rains."],
    ["心美", "還是夏天好，比較舒服。", "háishì xiàtiān hǎo, bǐjiào shūfú.", "Summer's better after all — it's more comfortable."]
  ],
  vocab: [
    "天氣|tiānqì|weather|",
    "變|biàn|to become, turn|",
    "涼|liáng|cool|",
    "喂|wéi|hello? (on the phone)|Taiwan says wéi, with a second tone.",
    "您|nín|you (polite)|Used for grandparents, teachers and customers.",
    "溫度|wēndù|temperature|",
    "大概|dàgài|about, roughly|",
    "度|dù|degree(s)|Taiwan uses Celsius, like the UK.",
    "涼快|liángkuài|pleasantly cool|",
    "已經|yǐjīng|already|",
    "下雪|xià xuě|to snow|",
    "差不多|chàbuduō|about, more or less|",
    "零下|língxià|below zero|",
    "得|děi|must, have to|Same character as 跑得快, but read děi here.",
    "穿|chuān|to wear|",
    "衣服|yīfú|clothes|",
    "感冒|gǎnmào|to catch a cold; a cold|",
    "不得了|bùdéliǎo|extremely (after 得)|",
    "希望|xīwàng|to hope|",
    "暖和|nuǎnhuo|warm|",
    "下雨|xià yǔ|to rain|",
    "比較|bǐjiào|more, comparatively|",
    "舒服|shūfú|comfortable|"
  ],
  tw: [
    "好冷喔|hǎo lěng o|it's so cold!|",
    "好熱喔|hǎo rè o|it's so hot!|Taiwan summers often go above 35 degrees.",
    "颱風|táifēng|typhoon|Summer to autumn; on bad days schools and offices close for a 颱風假.",
    "梅雨|méiyǔ|plum rains|The rainy season in May and June.",
    "寒流|hánliú|cold snap|",
    "帶傘|dài sǎn|take an umbrella|",
    "多穿一點|duō chuān yìdiǎn|wrap up warm|What every Taiwanese grandma says."
  ],
  sentences: [
    "天氣|變|涼|了|。;tiānqì biàn liáng le.;The weather's turned cool.",
    "現在|的|溫度|大概|是|十八|度|。;xiànzài de wēndù dàgài shì shíbā dù.;It's about 18 degrees now.",
    "我們|這裡|已經|開始|下雪|了|。;wǒmen zhèlǐ yǐjīng kāishǐ xià xuě le.;It's already started snowing here.",
    "差不多|是|零下|三|度|。;chàbuduō shì língxià sān dù.;It's about minus three.",
    "你|得|多|穿|一點|衣服|。;nǐ děi duō chuān yìdiǎn yīfú.;You must wear more layers.",
    "冬天|冷|得|不得了|！;dōngtiān lěng de bùdéliǎo!;Winter is terribly cold!",
    "還是|夏天|好|，|比較|舒服|。;háishì xiàtiān hǎo, bǐjiào shūfú.;Summer's better — it's more comfortable.",
    "*今天|好|熱|喔|！;jīntiān hǎo rè o!;It's so hot today!",
    "*外面|在|下雨|，|記得|帶傘|。;wàimiàn zài xià yǔ, jìde dài sǎn.;It's raining outside — remember your umbrella."
  ],
  grammar: [
    { t: "變 + adjective + 了", en: "A change of state: 天氣變涼了 = the weather has turned cool.", ex: ["您那裡的天氣變涼了嗎？"] },
    { t: "大概 / 差不多 + number", en: "Approximate amounts: about 18 degrees, about minus three.", ex: ["現在的溫度大概是十八度。", "差不多是零下三度。"] },
    { t: "Adjective + 得 + 不得了", en: "“Extremely …”: 冷得不得了 = unbearably cold.", ex: ["我不喜歡冬天，冷得不得了！"] },
    { t: "還是…好 / 比較…", en: "還是 X 好 = X is better after all; 比較 = more (by comparison).", ex: ["還是夏天好，比較舒服。"] }
  ],
  roleplay: [
    { npc: "倫敦今天天氣怎麼樣？;Lúndūn jīntiān tiānqì zěnmeyàng?;What's the weather like in London today?", expect: [["冷"], ["熱"], ["雨"], ["涼"], ["好"], ["暖"]], hint: "今天很冷，還下雨。;jīntiān hěn lěng, hái xià yǔ.;It's cold today, and it's raining too.", ok: "這樣啊！;zhèyàng a!;Ah, I see!",
      reacts: [
        { if: [["不冷"], ["不太冷"], ["不熱"], ["不太熱"], ["暖"]], say: "真好，很舒服吧！;zhēn hǎo, hěn shūfú ba!;Lovely — nice and comfy!" },
        { if: [["雨"]], say: "下雨啊，記得帶傘喔！;xià yǔ a, jìde dài sǎn o!;Rain? Remember your umbrella!" },
        { if: [["不好"], ["不太好"]], say: "那今天就待在家吧！;nà jīntiān jiù dāi zài jiā ba!;Stay in today, then!" },
        { if: [["冷"], ["涼"]], say: "要多穿一點衣服喔！;yào duō chuān yìdiǎn yīfú o!;Make sure you wrap up warm!" },
        { if: [["熱"]], say: "要多喝水喔！;yào duō hē shuǐ o!;Make sure you drink lots of water!" },
        { if: [["好"]], say: "天氣好，可以出去走走！;tiānqì hǎo, kěyǐ chūqù zǒuzǒu!;Nice weather — you can go out for a stroll!" }
      ],
      qa: [
        { if: [["台北"], ["台灣"], ["你那裡"], ["你呢"]], say: "台北今天不冷不熱，很舒服。;Táiběi jīntiān bù lěng bú rè, hěn shūfú.;It's neither hot nor cold in Taipei today — lovely." }
      ] },
    { npc: "現在大概幾度？;xiànzài dàgài jǐ dù?;Roughly what's the temperature now?", expect: [["度"]], hint: "差不多五度。;chàbuduō wǔ dù.;About five degrees.", ok: "台北現在二十度。;Táiběi xiànzài èrshí dù.;It's 20 degrees in Taipei now.",
      reacts: [
        { if: [["三十"]], say: "哇，好熱！台北現在才二十度。;wa, hǎo rè! Táiběi xiànzài cái èrshí dù.;Wow, that's hot! It's only 20 in Taipei now." },
        { if: [["二十"]], say: "跟台北差不多耶！台北現在二十度。;gēn Táiběi chàbuduō ye! Táiběi xiànzài èrshí dù.;About the same as Taipei! It's 20 here now." },
        { if: [["十"]], say: "有點涼喔！台北現在二十度。;yǒudiǎn liáng o! Táiběi xiànzài èrshí dù.;A bit cool! It's 20 in Taipei now." },
        { if: [["零"], ["負"], ["一度"], ["兩度"], ["二度"], ["三度"], ["四度"], ["五度"], ["六度"], ["七度"], ["八度"], ["九度"]], say: "哇，好冷！台北現在二十度。;wa, hǎo lěng! Táiběi xiànzài èrshí dù.;Wow, that's cold! It's 20 in Taipei now." }
      ],
      qa: [
        { if: [["下雪"]], say: "台北不太會下雪喔。;Táiběi bú tài huì xià xuě o.;It hardly ever snows in Taipei." },
        { if: [["台北"], ["你那裡"], ["你呢"]], say: "我這裡二十度，不冷不熱。;wǒ zhèlǐ èrshí dù, bù lěng bú rè.;It's 20 here — not hot, not cold." }
      ] },
    { npc: "你喜歡什麼季節？;nǐ xǐhuān shénme jìjié?;Which season do you like?", expect: [["天"], ["喜歡"]], hint: "我喜歡春天，比較舒服。;wǒ xǐhuān chūntiān, bǐjiào shūfú.;I like spring — it's more comfortable.", ok: "很好啊！;hěn hǎo a!;Nice!",
      reacts: [
        { if: [["不喜歡"]], say: "每個人都不一樣嘛！;měi ge rén dōu bù yíyàng ma!;Everyone's different!" },
        { if: [["春天"]], say: "我也是！春天的花好漂亮。;wǒ yě shì! chūntiān de huā hǎo piàoliàng.;Me too! Spring flowers are so pretty." },
        { if: [["夏天"]], say: "夏天可以去海邊玩！;xiàtiān kěyǐ qù hǎibiān wán!;You can go to the beach in summer!" },
        { if: [["秋天"]], say: "秋天很涼快，很舒服！;qiūtiān hěn liángkuài, hěn shūfú!;Autumn's nice and cool — so pleasant!" },
        { if: [["冬天"]], say: "冬天可以吃火鍋，真棒！;dōngtiān kěyǐ chī huǒguō, zhēn bàng!;You can have hot pot in winter — great!" }
      ],
      qa: [
        { if: [["台灣"], ["台北"]], say: "台灣的夏天很長，很熱喔！;Táiwān de xiàtiān hěn cháng, hěn rè o!;Summers in Taiwan are long and hot!" },
        { if: [["你呢"], ["你喜歡"], ["你最喜歡"]], say: "我最喜歡春天，不冷不熱。;wǒ zuì xǐhuān chūntiān, bù lěng bú rè.;I like spring best — not too hot, not too cold." },
        { if: [["為什麼"]], say: "因為天氣很舒服啊！;yīnwèi tiānqì hěn shūfú a!;Because the weather's so nice!" }
      ] }
  ]
},
{
  id: 30, book: 3, num: 6, zh: "聖誕節快到了", py: "Shèngdànjié kuài dào le", en: "Christmas is nearly here",
  goal: "Christmas shopping; presents and cards; measure words 棵 / 輛 / 張 / 隻.",
  dialogue: [
    ["大文", "哇！今天人好多，跟平常不一樣。", "wa! jīntiān rén hǎo duō, gēn píngcháng bù yíyàng.", "Wow! There are loads of people today — it's not normally like this."],
    ["媽媽", "下個月就是聖誕節了，大家都來買東西。", "xià ge yuè jiù shì Shèngdànjié le, dàjiā dōu lái mǎi dōngxi.", "Christmas is next month, so everyone's here shopping."],
    ["文文", "媽媽，你看那棵聖誕樹好漂亮！", "māma, nǐ kàn nà kē shèngdànshù hǎo piàoliàng!", "Mum, look how pretty that Christmas tree is!"],
    ["爸爸", "我們也要買一些彩色的燈掛在窗戶上。今年你想要什麼禮物？", "wǒmen yě yào mǎi yìxiē cǎisè de dēng guà zài chuānghù shàng. jīnnián nǐ xiǎng yào shénme lǐwù?", "We need to buy some coloured lights to hang in the window too. What present would you like this year?"],
    ["大文", "我想要一輛玩具車，聖誕老人會送給我嗎？", "wǒ xiǎng yào yí liàng wánjù chē, Shèngdàn lǎorén huì sòng gěi wǒ ma?", "I'd like a toy car. Will Father Christmas give me one?"],
    ["爸爸", "如果你聽話，聖誕老人就會送給你。", "rúguǒ nǐ tīnghuà, Shèngdàn lǎorén jiù huì sòng gěi nǐ.", "If you're good, Father Christmas will bring you one."],
    ["文文", "我想買一個洋娃娃，再買一張卡片寄給外公、外婆。", "wǒ xiǎng mǎi yí ge yáng wáwa, zài mǎi yì zhāng kǎpiàn jì gěi wàigōng, wàipó.", "I'd like to buy a doll, and also a card to send to Grandpa and Grandma."],
    ["媽媽", "我們還要買一隻聖誕襪掛在房間裡。", "wǒmen hái yào mǎi yì zhī shèngdànwà guà zài fángjiān lǐ.", "We also need a Christmas stocking to hang in the bedroom."]
  ],
  vocab: [
    "哇|wa|wow!|",
    "好|hǎo|so, very|好多 = so many (casual for 很多).",
    "平常|píngcháng|usually|",
    "聖誕節|Shèngdànjié|Christmas|Not a day off in Taiwan, but shopping centres go all out.",
    "棵|kē|(measure word for trees)|",
    "聖誕樹|shèngdànshù|Christmas tree|",
    "漂亮|piàoliàng|pretty|",
    "彩色|cǎisè|colourful|",
    "燈|dēng|light(s)|",
    "掛|guà|to hang|",
    "窗戶|chuānghù|window|",
    "禮物|lǐwù|present|",
    "輛|liàng|(measure word for vehicles)|",
    "玩具車|wánjù chē|toy car|",
    "聖誕老人|Shèngdàn lǎorén|Father Christmas|",
    "送給|sòng gěi|to give (as a present)|",
    "聽話|tīnghuà|well-behaved|",
    "洋娃娃|yáng wáwa|doll|",
    "卡片|kǎpiàn|card|",
    "寄|jì|to post, send|",
    "隻|zhī|(measure word for one of a pair; animals)|",
    "聖誕襪|shèngdànwà|Christmas stocking|"
  ],
  tw: [
    "聖誕快樂|Shèngdàn kuàilè|Merry Christmas|",
    "交換禮物|jiāohuàn lǐwù|gift exchange|Taiwan's version of Secret Santa — at school, work and parties.",
    "跨年|kuànián|see in the New Year|The Taipei 101 fireworks are the big event.",
    "百貨公司|bǎihuò gōngsī|department store|",
    "週年慶|zhōuniánqìng|anniversary sale|Department stores' biggest sale of the year, usually in autumn.",
    "人好多|rén hǎo duō|it's so crowded|",
    "寄卡片|jì kǎpiàn|send a card|"
  ],
  sentences: [
    "今天|人|好|多|！;jīntiān rén hǎo duō!;There are so many people today!",
    "下|個|月|就是|聖誕節|了|。;xià ge yuè jiù shì Shèngdànjié le.;Christmas is next month.",
    "你|看|那|棵|聖誕樹|好|漂亮|！;nǐ kàn nà kē shèngdànshù hǎo piàoliàng!;Look how pretty that Christmas tree is!",
    "今年|你|想要|什麼|禮物|？;jīnnián nǐ xiǎng yào shénme lǐwù?;What present would you like this year?",
    "我|想要|一|輛|玩具車|。;wǒ xiǎng yào yí liàng wánjù chē.;I'd like a toy car.",
    "如果|你|聽話|，|聖誕老人|就|會|送給|你|。;rúguǒ nǐ tīnghuà, Shèngdàn lǎorén jiù huì sòng gěi nǐ.;If you're good, Father Christmas will bring you one.",
    "我|想|買|一|張|卡片|寄給|外公|、|外婆|。;wǒ xiǎng mǎi yì zhāng kǎpiàn jì gěi wàigōng, wàipó.;I want to buy a card to send to Grandpa and Grandma.",
    "*聖誕|快樂|！;Shèngdàn kuàilè!;Merry Christmas!",
    "*我們|公司|有|交換|禮物|。;wǒmen gōngsī yǒu jiāohuàn lǐwù.;We're doing a gift exchange at work."
  ],
  grammar: [
    { t: "Measure words 棵 / 輛 / 張 / 隻", en: "Trees take 棵, vehicles 輛, flat things such as cards 張, and one of a pair (socks, shoes) or animals 隻.", ex: ["那棵聖誕樹", "一輛玩具車", "一張卡片", "一隻聖誕襪"] },
    { t: "就是…了", en: "“(It) is … (already/soon)”: 下個月就是聖誕節了 = it's Christmas next month.", ex: ["下個月就是聖誕節了。"] },
    { t: "如果…，就會…", en: "Condition + result: “If …, (then) … will …”.", ex: ["如果你聽話，聖誕老人就會送給你。"] },
    { t: "Verb + 在 + place", en: "Where something ends up: 掛在窗戶上 = hang on the window.", ex: ["買一些彩色的燈掛在窗戶上。", "買一隻聖誕襪掛在房間裡。"] }
  ],
  roleplay: [
    { npc: "聖誕節快到了！你想要什麼禮物？;Shèngdànjié kuài dào le! nǐ xiǎng yào shénme lǐwù?;Christmas is nearly here! What present would you like?", expect: [["想要"], ["要"], ["禮物"]], hint: "我想要一本中文書。;wǒ xiǎng yào yì běn zhōngwén shū.;I'd like a Chinese book.", ok: "好主意！;hǎo zhǔyì!;Good idea!",
      reacts: [
        { if: [["不要"], ["不想"], ["不用"], ["沒有"]], say: "真的嗎？你好特別喔！;zhēn de ma? nǐ hǎo tèbié o!;Really? You're one of a kind!" },
        { if: [["書"]], say: "看書很好，我也喜歡！;kàn shū hěn hǎo, wǒ yě xǐhuān!;Reading's great — I love it too!" },
        { if: [["手機"], ["電腦"]], say: "哇，那個很貴耶！;wa, nàge hěn guì ye!;Wow, that's pricey!" }
      ],
      qa: [
        { if: [["你呢"], ["你想要"], ["你要"]], say: "我想要一條新的圍巾。;wǒ xiǎng yào yì tiáo xīn de wéijīn.;I'd like a new scarf." },
        { if: [["送我"], ["給我"]], say: "好啊，我會想想看！;hǎo a, wǒ huì xiǎngxiǎngkàn!;OK, I'll have a think!" }
      ] },
    { npc: "英國人聖誕節做什麼？;Yīngguó rén Shèngdànjié zuò shénme?;What do British people do at Christmas?", expect: [["吃"], ["家"], ["禮物"], ["看"], ["送"]], hint: "我們跟家人一起吃飯，送禮物。;wǒmen gēn jiārén yìqǐ chī fàn, sòng lǐwù.;We have a meal with family and give presents.", ok: "好溫馨喔！;hǎo wēnxīn o!;How lovely!",
      reacts: [
        { if: [["火雞"]], say: "火雞！我還沒吃過耶！;huǒjī! wǒ hái méi chī guò ye!;Turkey! I've never had it!" },
        { if: [["電視"]], say: "一起看電視，好輕鬆喔！;yìqǐ kàn diànshì, hǎo qīngsōng o!;Watching telly together — so relaxing!" },
        { if: [["禮物"], ["送"]], say: "收到禮物一定很開心！;shōudào lǐwù yídìng hěn kāixīn!;Getting presents must be so exciting!" }
      ],
      qa: [
        { if: [["台灣"], ["你們"], ["你呢"]], say: "台灣也有人過聖誕節，可是不放假。;Táiwān yě yǒu rén guò Shèngdànjié, kěshì bú fàngjià.;People celebrate Christmas in Taiwan too, but there's no day off." },
        { if: [["你家"], ["你會"]], say: "我會跟朋友去吃大餐！;wǒ huì gēn péngyǒu qù chī dàcān!;I'm going out for a big meal with friends!" }
      ] },
    { npc: "你會寄聖誕卡片嗎？;nǐ huì jì shèngdàn kǎpiàn ma?;Do you send Christmas cards?", expect: [["會"], ["寄"], ["不"]], hint: "會，我會寄卡片給朋友。;huì, wǒ huì jì kǎpiàn gěi péngyǒu.;Yes, I send cards to friends.", ok: "那也寄一張給我吧！;nà yě jì yì zhāng gěi wǒ ba!;Then send one to me too!",
      reacts: [
        { if: [["不會"], ["不寄"], ["不"], ["沒有"]], say: "沒關係，現在大家都傳訊息了。;méi guānxi, xiànzài dàjiā dōu chuán xùnxí le.;No worries — everyone sends messages now." }
      ],
      qa: [
        { if: [["地址"]], say: "我等一下傳給你！;wǒ děng yíxià chuán gěi nǐ!;I'll send it to you in a bit!" },
        { if: [["你呢"], ["你會"], ["你寄"]], say: "我會寄卡片給英國的朋友。;wǒ huì jì kǎpiàn gěi Yīngguó de péngyǒu.;I send cards to friends in the UK." }
      ] }
  ]
},
{
  id: 31, book: 3, num: 7, zh: "東明生病了", py: "Dōngmíng shēngbìng le", en: "Tony is ill",
  goal: "Say what hurts; guess what's wrong; ask to go to the toilet.",
  dialogue: [
    ["老師", "東明，你怎麼了？為什麼趴在桌子上？", "Dōngmíng, nǐ zěnme le? wèishénme pā zài zhuōzi shàng?", "Tony, what's wrong? Why have you got your head down on the desk?"],
    ["張莉", "老師，東明說他身體不舒服，好像生病了。", "lǎoshī, Dōngmíng shuō tā shēntǐ bù shūfú, hǎoxiàng shēngbìng le.", "Teacher, Tony says he doesn't feel well. I think he's ill."],
    ["老師", "東明，你的臉有點紅，可能是發燒了。你什麼時候開始覺得不舒服？", "Dōngmíng, nǐ de liǎn yǒudiǎn hóng, kěnéng shì fāshāo le. nǐ shénme shíhòu kāishǐ juéde bù shūfú?", "Tony, your face is a bit red — you might have a temperature. When did you start feeling unwell?"],
    ["東明", "早上的時候就有點不舒服，現在喉嚨痛，頭也很痛。", "zǎoshàng de shíhòu jiù yǒudiǎn bù shūfú, xiànzài hóulóng tòng, tóu yě hěn tòng.", "I felt a bit poorly this morning. Now I've got a sore throat and a bad headache."],
    ["老師", "我想你是感冒了。你先休息一下，我給你媽媽打電話。", "wǒ xiǎng nǐ shì gǎnmào le. nǐ xiān xiūxí yíxià, wǒ gěi nǐ māma dǎ diànhuà.", "I think you've caught a cold. Have a rest, and I'll ring your mum."],
    ["心美", "老師，我的肚子很痛，很想吐。我想去上廁所，可以嗎？", "lǎoshī, wǒ de dùzi hěn tòng, hěn xiǎng tù. wǒ xiǎng qù shàng cèsuǒ, kěyǐ ma?", "Teacher, my tummy really hurts and I feel sick. May I go to the toilet?"],
    ["張莉", "老師，我陪心美去。", "lǎoshī, wǒ péi Xīnměi qù.", "Teacher, I'll go with May."],
    ["老師", "東明，等一下你媽媽會來接你，帶你去看醫生。", "Dōngmíng, děng yíxià nǐ māma huì lái jiē nǐ, dài nǐ qù kàn yīshēng.", "Tony, your mum will come and pick you up soon and take you to the doctor."]
  ],
  vocab: [
    "生病|shēngbìng|to be ill|",
    "怎麼了|zěnme le|what's wrong?|",
    "為什麼|wèishénme|why|",
    "趴|pā|to lie face down; put your head down|",
    "桌子|zhuōzi|desk, table|",
    "身體|shēntǐ|body; health|",
    "好像|hǎoxiàng|seem to|",
    "臉|liǎn|face|",
    "有點|yǒudiǎn|a bit|",
    "可能|kěnéng|maybe, probably|",
    "發燒|fāshāo|to have a temperature|",
    "覺得|juéde|to feel|",
    "喉嚨|hóulóng|throat|",
    "痛|tòng|to hurt; sore|",
    "頭|tóu|head|",
    "休息|xiūxí|to rest|Taiwan says xiūxí; mainland xiūxi.",
    "肚子|dùzi|stomach, tummy|",
    "吐|tù|to be sick, vomit|",
    "上廁所|shàng cèsuǒ|to go to the toilet|",
    "陪|péi|to go with, keep company|",
    "接|jiē|to pick up (someone)|",
    "看醫生|kàn yīshēng|to see a doctor|"
  ],
  tw: [
    "我不太舒服|wǒ bú tài shūfú|I don't feel very well|",
    "診所|zhěnsuǒ|clinic|In Taiwan you can walk into a local clinic — no appointment needed.",
    "健保卡|jiànbǎokǎ|health insurance card|Taiwan's NHI card — take it to every clinic.",
    "掛號|guàhào|register (at a clinic)|",
    "藥局|yàojú|pharmacy|",
    "請病假|qǐng bìngjià|take sick leave|",
    "多喝水|duō hē shuǐ|drink plenty of water|"
  ],
  sentences: [
    "你|怎麼|了|？;nǐ zěnme le?;What's wrong?",
    "他|好像|生病|了|。;tā hǎoxiàng shēngbìng le.;He seems to be ill.",
    "你|的|臉|有點|紅|。;nǐ de liǎn yǒudiǎn hóng.;Your face is a bit red.",
    "你|什麼|時候|開始|覺得|不|舒服|？;nǐ shénme shíhòu kāishǐ juéde bù shūfú?;When did you start feeling unwell?",
    "我|喉嚨|痛|，|頭|也|很|痛|。;wǒ hóulóng tòng, tóu yě hěn tòng.;I've got a sore throat and a headache too.",
    "你|先|休息|一下|。;nǐ xiān xiūxí yíxià.;Have a rest first.",
    "我|想|去|上|廁所|，|可以|嗎|？;wǒ xiǎng qù shàng cèsuǒ, kěyǐ ma?;May I go to the toilet?",
    "*我|今天|不|太|舒服|，|想|請|病假|。;wǒ jīntiān bú tài shūfú, xiǎng qǐng bìngjià.;I'm not feeling well today — I'd like to take sick leave.",
    "*你|要|多|喝|水|喔|！;nǐ yào duō hē shuǐ o!;Drink plenty of water!"
  ],
  grammar: [
    { t: "Body part + 痛", en: "“X hurts”: 頭痛 = headache, 肚子痛 = stomach ache, 喉嚨痛 = sore throat.", ex: ["現在喉嚨痛，頭也很痛。", "我的肚子很痛。"] },
    { t: "有點 + adjective", en: "“A bit …”, usually for something unwelcome.", ex: ["你的臉有點紅。", "早上的時候就有點不舒服。"] },
    { t: "好像 / 可能", en: "Guessing: 好像 = seems to; 可能 = might be.", ex: ["好像生病了。", "可能是發燒了。"] },
    { t: "給 + person + 打電話", en: "Ring someone — 給 comes before the person.", ex: ["我給你媽媽打電話。"] }
  ],
  roleplay: [
    { npc: "你怎麼了？臉色不太好。;nǐ zěnme le? liǎnsè bú tài hǎo.;What's wrong? You don't look well.", expect: [["痛"], ["不舒服"], ["感冒"], ["發燒"], ["累"]], hint: "我頭很痛，好像感冒了。;wǒ tóu hěn tòng, hǎoxiàng gǎnmào le.;I've got a bad headache — I think I've caught a cold.", ok: "真糟糕！;zhēn zāogāo!;Oh no!",
      reacts: [
        { if: [["發燒"]], say: "發燒了？快去休息吧！;fāshāo le? kuài qù xiūxí ba!;A fever? Go and rest!" },
        { if: [["頭"]], say: "真可憐，頭痛最難受了。;zhēn kělián, tóutòng zuì nánshòu le.;Poor you — headaches are the worst." },
        { if: [["肚子"]], say: "真可憐，肚子痛很難受吧！;zhēn kělián, dùzi tòng hěn nánshòu ba!;Poor you — tummy aches are horrible!" },
        { if: [["累"]], say: "你太累了，今天早點睡吧！;nǐ tài lèi le, jīntiān zǎo diǎn shuì ba!;You're worn out — get an early night!" }
      ],
      qa: [
        { if: [["藥"]], say: "家裡有藥，可是先問醫生比較好。;jiālǐ yǒu yào, kěshì xiān wèn yīshēng bǐjiào hǎo.;There's medicine at home, but best to ask a doctor first." },
        { if: [["你呢"], ["你還好"], ["你有沒有"]], say: "我很好，謝謝你！;wǒ hěn hǎo, xièxie nǐ!;I'm fine, thank you!" }
      ] },
    { npc: "你什麼時候開始覺得不舒服？;nǐ shénme shíhòu kāishǐ juéde bù shūfú?;When did you start feeling unwell?", expect: [["早上"], ["昨天"], ["晚上"], ["今天"], ["下午"], ["時候"]], hint: "昨天晚上就有點不舒服。;zuótiān wǎnshàng jiù yǒudiǎn bù shūfú.;I felt a bit poorly last night already.", ok: "你要多喝水，多休息。;nǐ yào duō hē shuǐ, duō xiūxí.;Drink lots of water and get plenty of rest.",
      reacts: [
        { if: [["昨天"], ["前天"], ["好幾天"]], say: "那你一定很累，要多休息！;nà nǐ yídìng hěn lèi, yào duō xiūxí!;You must be worn out — get plenty of rest!" },
        { if: [["今天"], ["早上"], ["剛剛"], ["下午"]], say: "那今天要多喝水、多休息喔！;nà jīntiān yào duō hē shuǐ, duō xiūxí o!;Then drink lots of water and rest today!" }
      ],
      qa: [
        { if: [["怎麼辦"]], say: "多休息，還不舒服就去看醫生。;duō xiūxí, hái bù shūfú jiù qù kàn yīshēng.;Rest, and if you still feel poorly, see a doctor." },
        { if: [["你呢"], ["你有沒有"], ["你會"]], say: "我沒事，可是好像很多人感冒了。;wǒ méi shì, kěshì hǎoxiàng hěn duō rén gǎnmào le.;I'm fine, but it seems lots of people have colds." }
      ] },
    { npc: "要不要我陪你去看醫生？;yào bú yào wǒ péi nǐ qù kàn yīshēng?;Shall I come to the doctor with you?", expect: [["要"], ["好"], ["謝謝"], ["不用"]], hint: "好，謝謝你！;hǎo, xièxie nǐ!;Yes please, thank you!", ok: "別客氣，記得帶健保卡！;bié kèqì, jìde dài jiànbǎokǎ!;No problem — remember your health card!",
      reacts: [
        { if: [["不用"], ["不要"], ["沒關係"]], say: "好，那你好好休息，有事打給我！;hǎo, nà nǐ hǎohǎo xiūxí, yǒu shì dǎ gěi wǒ!;OK — rest well, and ring me if you need anything!" }
      ],
      qa: [
        { if: [["健保卡"]], say: "健保卡就是看病要用的卡片。;jiànbǎokǎ jiù shì kànbìng yào yòng de kǎpiàn.;A health card is the card you use to see a doctor." },
        { if: [["醫院"], ["診所"], ["哪"]], say: "我家附近有一家診所，很近。;wǒ jiā fùjìn yǒu yì jiā zhěnsuǒ, hěn jìn.;There's a clinic near my place — very close." },
        { if: [["什麼時候"], ["幾點"], ["現在"]], say: "我們現在就去吧！;wǒmen xiànzài jiù qù ba!;Let's go right now!" }
      ] }
  ]
},
{
  id: 32, book: 3, num: 8, zh: "我們來玩吧", py: "wǒmen lái wán ba", en: "Let's play",
  goal: "Suggest games; say you daren't; can't find; decide with rock, paper, scissors.",
  dialogue: [
    ["心美", "下課了，我們去教室外面玩吧！", "xià kè le, wǒmen qù jiàoshì wàimiàn wán ba!", "Class is over — let's go and play outside!"],
    ["大文", "我們來玩捉迷藏，好不好？", "wǒmen lái wán zhuōmícáng, hǎo bù hǎo?", "Let's play hide-and-seek, shall we?"],
    ["東明", "我總是找不到你們，不好玩。我們去溜滑梯。", "wǒ zǒngshì zhǎo bú dào nǐmen, bù hǎowán. wǒmen qù liū huátī.", "I can never find you — it's no fun. Let's go on the slide."],
    ["張莉", "我不敢溜滑梯，因為太高了。", "wǒ bù gǎn liū huátī, yīnwèi tài gāo le.", "I daren't go on the slide — it's too high."],
    ["心美", "我們上個星期才學了扯鈴，今天練習一下吧！", "wǒmen shàng ge xīngqí cái xué le chělíng, jīntiān liànxí yíxià ba!", "We only learnt the diabolo last week — let's practise a bit today!"],
    ["友朋", "我不想扯鈴，我們來跳繩，看看誰跳得久。", "wǒ bù xiǎng chělíng, wǒmen lái tiàoshéng, kànkan shéi tiào de jiǔ.", "I don't want to do diabolo. Let's skip and see who can keep going longest."],
    ["心美", "那麼，我們猜拳決定吧！來！剪刀、石頭、布。", "nàme, wǒmen cāiquán juédìng ba! lái! jiǎndāo, shítou, bù.", "Right then, let's decide with rock, paper, scissors! Ready? Scissors, rock, paper!"],
    ["大文", "哈哈！我贏了！今天玩捉迷藏吧！", "hāhā! wǒ yíng le! jīntiān wán zhuōmícáng ba!", "Ha ha! I won! Hide-and-seek today, then!"]
  ],
  vocab: [
    "下課|xià kè|class ends|",
    "教室|jiàoshì|classroom|",
    "外面|wàimiàn|outside|",
    "捉迷藏|zhuōmícáng|hide-and-seek|",
    "總是|zǒngshì|always|",
    "找不到|zhǎo bú dào|can't find|",
    "好玩|hǎowán|fun|",
    "溜滑梯|liū huátī|to go down the slide; slide|",
    "敢|gǎn|to dare|",
    "因為|yīnwèi|because|",
    "高|gāo|high, tall|",
    "才|cái|only just|",
    "扯鈴|chělíng|diabolo (Chinese yo-yo)|A traditional toy many Taiwanese pupils learn at school.",
    "跳繩|tiàoshéng|to skip (with a rope)|",
    "誰|shéi|who|",
    "久|jiǔ|long (time)|",
    "猜拳|cāiquán|rock, paper, scissors|",
    "決定|juédìng|to decide|",
    "剪刀|jiǎndāo|scissors|",
    "石頭|shítou|rock, stone|",
    "布|bù|cloth (“paper” in the game)|",
    "贏|yíng|to win|"
  ],
  tw: [
    "剪刀石頭布|jiǎndāo shítou bù|rock, paper, scissors|Taiwan's order: scissors, rock, cloth.",
    "輸了|shū le|lost|",
    "換你|huàn nǐ|your turn|",
    "再來一次|zài lái yí cì|one more go|",
    "不公平|bù gōngpíng|not fair!|",
    "好無聊|hǎo wúliáo|so boring|",
    "我不敢|wǒ bù gǎn|I daren't|"
  ],
  sentences: [
    "下課|了|，|我們|去|外面|玩|吧|！;xià kè le, wǒmen qù wàimiàn wán ba!;Class is over — let's go and play outside!",
    "我們|來|玩|捉迷藏|，|好不好|？;wǒmen lái wán zhuōmícáng, hǎo bù hǎo?;Let's play hide-and-seek, shall we?",
    "我|總是|找不到|你們|。;wǒ zǒngshì zhǎo bú dào nǐmen.;I can never find you.",
    "我|不|敢|溜滑梯|，|因為|太|高|了|。;wǒ bù gǎn liū huátī, yīnwèi tài gāo le.;I daren't go on the slide because it's too high.",
    "我們|上個星期|才|學|了|扯鈴|。;wǒmen shàng ge xīngqí cái xué le chělíng.;We only learnt the diabolo last week.",
    "看看|誰|跳|得|久|。;kànkan shéi tiào de jiǔ.;Let's see who can skip the longest.",
    "我們|猜拳|決定|吧|！;wǒmen cāiquán juédìng ba!;Let's decide with rock, paper, scissors!",
    "*換|你|了|！;huàn nǐ le!;Your turn!",
    "*再|來|一次|！;zài lái yí cì!;One more go!"
  ],
  grammar: [
    { t: "我們來 + verb", en: "“Let's …” — 來 here means getting started, not coming.", ex: ["我們來玩捉迷藏，好不好？", "我們來跳繩。"] },
    { t: "Verb + 不到 / 得到", en: "Can or can't manage it: 找不到 = can't find, 找得到 = can find.", ex: ["我總是找不到你們。"] },
    { t: "…，因為…", en: "“…, because …” — the reason can come after the result.", ex: ["我不敢溜滑梯，因為太高了。"] },
    { t: "才 = only just", en: "Stresses that something happened very recently.", ex: ["我們上個星期才學了扯鈴。"] }
  ],
  roleplay: [
    { npc: "下課了！我們來玩什麼？;xià kè le! wǒmen lái wán shénme?;Break time! What shall we play?", expect: [["玩"], ["來"], ["捉迷藏"], ["跳繩"]], hint: "我們來玩捉迷藏吧！;wǒmen lái wán zhuōmícáng ba!;Let's play hide-and-seek!", ok: "好啊！;hǎo a!;OK!",
      reacts: [
        { if: [["不想"], ["不要"], ["不玩"]], say: "好吧，那我們休息一下。;hǎo ba, nà wǒmen xiūxí yíxià.;Fair enough — let's have a rest, then." },
        { if: [["捉迷藏"]], say: "好啊！你先當鬼，我去躲！;hǎo a! nǐ xiān dāng guǐ, wǒ qù duǒ!;OK! You're 'it' — I'll go and hide!" },
        { if: [["跳繩"]], say: "好啊！我們比賽誰跳得多！;hǎo a! wǒmen bǐsài shéi tiào de duō!;OK! Let's see who can skip the most!" }
      ],
      qa: [
        { if: [["多久"], ["幾分鐘"]], say: "下課有十分鐘，快一點！;xià kè yǒu shí fēnzhōng, kuài yìdiǎn!;Break's ten minutes — hurry!" },
        { if: [["你呢"], ["你想"], ["你喜歡"]], say: "我最喜歡玩捉迷藏！;wǒ zuì xǐhuān wán zhuōmícáng!;I love hide-and-seek best!" }
      ] },
    { npc: "你敢不敢溜滑梯？;nǐ gǎn bù gǎn liū huátī?;Do you dare go on the slide?", expect: [["敢"]], hint: "我敢！一點都不怕。;wǒ gǎn! yìdiǎn dōu bú pà.;I dare! I'm not scared at all.", ok: "你好厲害！;nǐ hǎo lìhài!;You're amazing!",
      reacts: [
        { if: [["不敢"], ["好怕"], ["很怕"], ["害怕"]], say: "沒關係，我陪你一起溜！;méi guānxi, wǒ péi nǐ yìqǐ liū!;No worries — I'll go down with you!" }
      ],
      qa: [
        { if: [["你呢"], ["你敢"]], say: "我敢啊，我最喜歡溜滑梯了！;wǒ gǎn a, wǒ zuì xǐhuān liū huátī le!;I dare — I love the slide!" },
        { if: [["高"]], say: "不會很高啦，別擔心！;bú huì hěn gāo la, bié dānxīn!;It's not that high — don't worry!" }
      ] },
    { npc: "我們猜拳決定吧！剪刀、石頭、布！;wǒmen cāiquán juédìng ba! jiǎndāo, shítou, bù!;Let's decide with rock, paper, scissors!", expect: [["贏"], ["輸"], ["剪刀"], ["石頭"], ["布"], ["再"]], hint: "哈哈！我贏了！;hāhā! wǒ yíng le!;Ha ha! I won!", ok: "不公平！再來一次！;bù gōngpíng! zài lái yí cì!;Not fair! One more go!",
      reacts: [
        { if: [["你輸"], ["我贏"]], say: "不公平！再來一次！;bù gōngpíng! zài lái yí cì!;Not fair! One more go!" },
        { if: [["我輸"], ["輸了"], ["你贏"]], say: "耶！我贏了！;yē! wǒ yíng le!;Yay! I won!" },
        { if: [["再"]], say: "好，再來一次！剪刀、石頭、布！;hǎo, zài lái yí cì! jiǎndāo, shítou, bù!;OK, again! Rock, paper, scissors!" }
      ],
      qa: [
        { if: [["出什麼"]], say: "我出剪刀！;wǒ chū jiǎndāo!;I did scissors!" },
        { if: [["誰贏"]], say: "好像是你贏了！;hǎoxiàng shì nǐ yíng le!;Looks like you won!" }
      ] }
  ]
},
{
  id: 33, book: 3, num: 9, zh: "我的鄰居", py: "wǒ de línjū", en: "My neighbours",
  goal: "Say where you live and what's nearby; far / near; talk about neighbours.",
  dialogue: [
    ["張莉", "聽說你搬家了？新家離學校遠不遠？", "tīngshuō nǐ bānjiā le? xīn jiā lí xuéxiào yuǎn bù yuǎn?", "I heard you've moved house? Is your new home far from school?"],
    ["心美", "離學校有一點遠，我搬到公園路100號。", "lí xuéxiào yǒu yìdiǎn yuǎn, wǒ bān dào Gōngyuán Lù yìbǎi hào.", "It's a bit far from school. I've moved to 100 Park Road."],
    ["東明", "你家附近有公園嗎？", "nǐ jiā fùjìn yǒu gōngyuán ma?", "Is there a park near your house?"],
    ["心美", "有一個大公園，就在我家前面。我家旁邊都是房子。", "yǒu yí ge dà gōngyuán, jiù zài wǒ jiā qiánmiàn. wǒ jiā pángbiān dōu shì fángzi.", "There's a big park right in front of my house. There are houses either side of mine."],
    ["張莉", "你認識你的鄰居嗎？", "nǐ rènshì nǐ de línjū ma?", "Do you know your neighbours?"],
    ["心美", "我認識右邊的鄰居，他家有兩個小朋友，還有一隻鳥。", "wǒ rènshì yòubiān de línjū, tā jiā yǒu liǎng ge xiǎopéngyǒu, hái yǒu yì zhī niǎo.", "I know the neighbours on the right. They've got two children and a bird."],
    ["東明", "那麼，你認識左邊的鄰居嗎？", "nàme, nǐ rènshì zuǒbiān de línjū ma?", "And do you know the neighbours on the left?"],
    ["心美", "我家左邊是一棟很舊的房子，現在沒有人住。", "wǒ jiā zuǒbiān shì yí dòng hěn jiù de fángzi, xiànzài méi yǒu rén zhù.", "To the left of us there's a very old house. Nobody lives there now."]
  ],
  vocab: [
    "鄰居|línjū|neighbour|",
    "聽說|tīngshuō|I heard (that)|",
    "搬家|bānjiā|to move house|",
    "離|lí|(distance) from|",
    "遠|yuǎn|far|",
    "搬到|bān dào|to move to|",
    "路|lù|road|",
    "號|hào|number (in an address)|",
    "附近|fùjìn|nearby|",
    "公園|gōngyuán|park|",
    "前面|qiánmiàn|in front|",
    "旁邊|pángbiān|beside, next to|",
    "房子|fángzi|house|",
    "認識|rènshì|to know (a person)|Taiwan says rènshì.",
    "右邊|yòubiān|right side|",
    "左邊|zuǒbiān|left side|",
    "小朋友|xiǎopéngyǒu|child, children|",
    "鳥|niǎo|bird|",
    "棟|dòng|(measure word for buildings)|",
    "舊|jiù|old (for things)|For old people use 老."
  ],
  tw: [
    "大樓|dàlóu|block of flats|Most Taiwanese live in flats rather than houses.",
    "管理員|guǎnlǐyuán|building concierge|Many blocks have a front desk that takes in your parcels.",
    "隔壁|gébì|next door|Next-door neighbours are 隔壁鄰居.",
    "樓上|lóushàng|upstairs|",
    "巷|xiàng|lane|Taiwanese addresses go 路 → 段 → 巷 → 弄 → 號.",
    "捷運站|jiéyùnzhàn|MRT station|",
    "走路五分鐘|zǒulù wǔ fēnzhōng|five minutes' walk|"
  ],
  sentences: [
    "聽說|你|搬家|了|？;tīngshuō nǐ bānjiā le?;I heard you've moved house?",
    "新|家|離|學校|遠|不|遠|？;xīn jiā lí xuéxiào yuǎn bù yuǎn?;Is your new home far from school?",
    "離|學校|有|一點|遠|。;lí xuéxiào yǒu yìdiǎn yuǎn.;It's a bit far from school.",
    "你|家|附近|有|公園|嗎|？;nǐ jiā fùjìn yǒu gōngyuán ma?;Is there a park near your house?",
    "有|一|個|大|公園|，|就|在|我|家|前面|。;yǒu yí ge dà gōngyuán, jiù zài wǒ jiā qiánmiàn.;There's a big park right in front of my house.",
    "你|認識|你|的|鄰居|嗎|？;nǐ rènshì nǐ de línjū ma?;Do you know your neighbours?",
    "現在|沒有|人|住|。;xiànzài méi yǒu rén zhù.;Nobody lives there now.",
    "*我|家|離|捷運站|走路|五|分鐘|。;wǒ jiā lí jiéyùnzhàn zǒulù wǔ fēnzhōng.;My home is five minutes' walk from the MRT station.",
    "*我|住|在|一|棟|大樓|裡|。;wǒ zhù zài yí dòng dàlóu lǐ.;I live in a block of flats."
  ],
  grammar: [
    { t: "A 離 B + 遠 / 近", en: "Distance: A is far from / near to B.", ex: ["新家離學校遠不遠？", "離學校有一點遠。"] },
    { t: "聽說…", en: "“I heard (that) …” — passing on news.", ex: ["聽說你搬家了？"] },
    { t: "Place + 有 + thing", en: "“There is … (at / near) …”.", ex: ["你家附近有公園嗎？", "他家有兩個小朋友，還有一隻鳥。"] },
    { t: "就在…", en: "就 stresses “right (there)”.", ex: ["有一個大公園，就在我家前面。"] }
  ],
  roleplay: [
    { npc: "你家離這裡遠不遠？;nǐ jiā lí zhèlǐ yuǎn bù yuǎn?;Is your home far from here?", expect: [["遠"], ["近"]], hint: "有一點遠。;yǒu yìdiǎn yuǎn.;It's a bit far.", ok: "這樣啊！;zhèyàng a!;Ah, I see!",
      reacts: [
        { if: [["不遠"], ["不太遠"], ["近"]], say: "真方便！;zhēn fāngbiàn!;How handy!" },
        { if: [["遠"]], say: "辛苦了！;xīnkǔ le!;That's quite a trek!" }
      ],
      qa: [
        { if: [["怎麼來"]], say: "我走路來的。;wǒ zǒulù lái de.;I walked." },
        { if: [["你呢"], ["你家"]], say: "我家很近，走路十分鐘。;wǒ jiā hěn jìn, zǒulù shí fēnzhōng.;Mine's close — ten minutes on foot." }
      ] },
    { npc: "你家附近有什麼？;nǐ jiā fùjìn yǒu shénme?;What's near your home?", expect: [["有"]], hint: "我家附近有一個大公園。;wǒ jiā fùjìn yǒu yí ge dà gōngyuán.;There's a big park near my home.", ok: "真好，很方便！;zhēn hǎo, hěn fāngbiàn!;Nice — very handy!",
      reacts: [
        { if: [["沒有"], ["什麼都沒"]], say: "很安靜吧！;hěn ānjìng ba!;Nice and quiet, I bet!" },
        { if: [["公園"]], say: "真好！可以去散步。;zhēn hǎo! kěyǐ qù sànbù.;Lovely! You can go for walks." },
        { if: [["超市"], ["商店"]], say: "買東西很方便耶！;mǎi dōngxi hěn fāngbiàn ye!;Shopping must be really easy!" },
        { if: [["餐廳"]], say: "那吃飯很方便耶！;nà chī fàn hěn fāngbiàn ye!;Handy for eating out, then!" }
      ],
      qa: [
        { if: [["你呢"], ["你家"]], say: "我家附近有夜市，很熱鬧！;wǒ jiā fùjìn yǒu yèshì, hěn rènào!;There's a night market near me — really lively!" },
        { if: [["夜市"]], say: "夜市有很多小吃，晚上才開。;yèshì yǒu hěn duō xiǎochī, wǎnshàng cái kāi.;Night markets have loads of snacks — they only open in the evening." }
      ] },
    { npc: "你認識你的鄰居嗎？;nǐ rènshì nǐ de línjū ma?;Do you know your neighbours?", expect: [["認識"]], hint: "我認識右邊的鄰居。;wǒ rènshì yòubiān de línjū.;I know the neighbours on the right.", ok: "有好鄰居很重要！;yǒu hǎo línjū hěn zhòngyào!;Good neighbours really matter!",
      reacts: [
        { if: [["不認識"], ["不太認識"]], say: "沒關係，下次可以打個招呼！;méi guānxi, xià cì kěyǐ dǎ ge zhāohū!;No worries — say hello next time!" },
        { if: [["都認識"], ["很好"], ["朋友"]], say: "哇，你們感情真好！;wa, nǐmen gǎnqíng zhēn hǎo!;Wow, you must get on well!" }
      ],
      qa: [
        { if: [["你呢"], ["你認識"]], say: "我認識我家樓上的阿姨，她很好。;wǒ rènshì wǒ jiā lóushàng de āyí, tā hěn hǎo.;I know the lady upstairs — she's lovely." },
        { if: [["名字"], ["叫什麼"]], say: "她姓王，我叫她王阿姨。;tā xìng Wáng, wǒ jiào tā Wáng āyí.;Her surname's Wang — I call her Auntie Wang." }
      ] }
  ]
},
{
  id: 34, book: 3, num: 10, zh: "文化週", py: "wénhuà zhōu", en: "Culture Week",
  goal: "Say what you're good at; besides … also …; how to do something.",
  dialogue: [
    ["老師", "下個禮拜是文化週，你們要介紹什麼？", "xià ge lǐbài shì wénhuà zhōu, nǐmen yào jièshào shénme?", "Next week is Culture Week. What would you each like to present?"],
    ["張莉", "我可以帶毛筆來，教大家寫書法。", "wǒ kěyǐ dài máobǐ lái, jiāo dàjiā xiě shūfǎ.", "I can bring a calligraphy brush and teach everyone calligraphy."],
    ["東明", "我想介紹台灣小吃，請媽媽幫我做炒米粉。", "wǒ xiǎng jièshào Táiwān xiǎochī, qǐng māma bāng wǒ zuò chǎo mǐfěn.", "I'd like to present Taiwanese snacks. I'll ask Mum to help me make fried rice noodles."],
    ["大文", "我很會扯鈴，我要表演扯鈴。", "wǒ hěn huì chělíng, wǒ yào biǎoyǎn chělíng.", "I'm really good at diabolo — I'll do a diabolo show."],
    ["心美", "我要教大家怎麼用筷子夾豆子。", "wǒ yào jiāo dàjiā zěnme yòng kuàizi jiā dòuzi.", "I'll teach everyone how to pick up beans with chopsticks."],
    ["大文", "除了扯鈴，我還可以踢毽子，我踢毽子也很厲害。", "chúle chělíng, wǒ hái kěyǐ tī jiànzi, wǒ tī jiànzi yě hěn lìhài.", "As well as diabolo, I can do shuttlecock kicking — I'm brilliant at that too."],
    ["老師", "非常好！大家回去好好準備吧！", "fēicháng hǎo! dàjiā huíqù hǎohǎo zhǔnbèi ba!", "Excellent! Everyone go home and prepare properly!"],
    ["友朋", "我什麼都不會，怎麼辦？", "wǒ shénme dōu bú huì, zěnme bàn?", "I can't do anything — what shall I do?"],
    ["心美", "沒關係，你跟我一起夾豆子就好了。", "méi guānxi, nǐ gēn wǒ yìqǐ jiā dòuzi jiù hǎo le.", "Don't worry — you can just pick up beans with me."]
  ],
  vocab: [
    "禮拜|lǐbài|week|Very common in Taiwan alongside 星期.",
    "文化週|wénhuà zhōu|Culture Week|",
    "介紹|jièshào|to introduce, present|",
    "帶|dài|to bring|",
    "毛筆|máobǐ|calligraphy brush|",
    "教|jiāo|to teach|",
    "小吃|xiǎochī|snacks, street food|",
    "炒米粉|chǎo mǐfěn|fried rice noodles|Hsinchu (新竹) is famous for its rice noodles.",
    "很會|hěn huì|to be good at|",
    "表演|biǎoyǎn|to perform; a show|",
    "筷子|kuàizi|chopsticks|",
    "夾|jiā|to pick up (with chopsticks)|",
    "豆子|dòuzi|beans|",
    "除了…還…|chúle… hái…|as well as …, also …|",
    "踢|tī|to kick|",
    "毽子|jiànzi|shuttlecock (kicked with the feet)|",
    "厲害|lìhài|brilliant, impressive|",
    "好好|hǎohǎo|properly|",
    "怎麼辦|zěnme bàn|what shall I do?|",
    "沒關係|méi guānxi|never mind, don't worry|",
    "就好了|jiù hǎo le|that'll do|"
  ],
  tw: [
    "夜市|yèshì|night market|The best place to try 小吃.",
    "好厲害|hǎo lìhài|amazing!|Taiwan's go-to compliment.",
    "我不太會|wǒ bú tài huì|I'm not very good at it|",
    "教我好不好？|jiāo wǒ hǎo bù hǎo?|will you teach me?|",
    "滷肉飯|lǔròufàn|braised pork rice|Taiwan's favourite comfort food.",
    "臭豆腐|chòudòufu|stinky tofu|Smells strong, tastes great."
  ],
  sentences: [
    "下|個|禮拜|是|文化週|。;xià ge lǐbài shì wénhuà zhōu.;Next week is Culture Week.",
    "你們|要|介紹|什麼|？;nǐmen yào jièshào shénme?;What would you like to present?",
    "我|可以|教|大家|寫|書法|。;wǒ kěyǐ jiāo dàjiā xiě shūfǎ.;I can teach everyone calligraphy.",
    "我|想|介紹|台灣|小吃|。;wǒ xiǎng jièshào Táiwān xiǎochī.;I'd like to present Taiwanese snacks.",
    "我|要|教|大家|怎麼|用|筷子|夾|豆子|。;wǒ yào jiāo dàjiā zěnme yòng kuàizi jiā dòuzi.;I'll teach everyone how to pick up beans with chopsticks.",
    "除了|扯鈴|，|我|還|可以|踢|毽子|。;chúle chělíng, wǒ hái kěyǐ tī jiànzi.;As well as diabolo, I can kick a shuttlecock.",
    "我|什麼|都|不會|，|怎麼辦|？;wǒ shénme dōu bú huì, zěnme bàn?;I can't do anything — what shall I do?",
    "*你|中文|說|得|好|厲害|！;nǐ zhōngwén shuō de hǎo lìhài!;Your Chinese is amazing!",
    "*我們|晚上|去|夜市|吃|小吃|吧|！;wǒmen wǎnshàng qù yèshì chī xiǎochī ba!;Let's go to the night market for snacks tonight!"
  ],
  grammar: [
    { t: "很會 + verb", en: "“Be good at …”.", ex: ["我很會扯鈴。"] },
    { t: "除了…，還…", en: "“As well as …, also …”.", ex: ["除了扯鈴，我還可以踢毽子。"] },
    { t: "怎麼 + verb", en: "“How to …”: 怎麼用筷子 = how to use chopsticks.", ex: ["我要教大家怎麼用筷子夾豆子。"] },
    { t: "什麼都不…", en: "Question word + 都 + negative = “nothing at all”.", ex: ["我什麼都不會，怎麼辦？"] }
  ],
  roleplay: [
    { npc: "文化週你想介紹什麼？;wénhuà zhōu nǐ xiǎng jièshào shénme?;What would you like to present for Culture Week?", expect: [["介紹"], ["教"], ["表演"], ["想"]], hint: "我想介紹英國的下午茶。;wǒ xiǎng jièshào Yīngguó de xiàwǔchá.;I'd like to present British afternoon tea.", ok: "好特別喔！;hǎo tèbié o!;How unusual!",
      reacts: [
        { if: [["不知道"], ["不想"], ["還沒"]], say: "沒關係，慢慢想！;méi guānxi, mànmàn xiǎng!;No rush — have a think!" },
        { if: [["下午茶"], ["茶"]], say: "下午茶！我好想試試看！;xiàwǔchá! wǒ hǎo xiǎng shìshìkàn!;Afternoon tea! I'd love to try it!" },
        { if: [["表演"], ["唱歌"], ["跳舞"]], say: "好期待你的表演！;hǎo qídài nǐ de biǎoyǎn!;Can't wait to see your performance!" },
        { if: [["教"]], say: "好啊，我想學！;hǎo a, wǒ xiǎng xué!;Great — I want to learn!" }
      ],
      qa: [
        { if: [["什麼時候"], ["哪一天"]], say: "文化週在下個星期。;wénhuà zhōu zài xià ge xīngqí.;Culture Week is next week." },
        { if: [["你呢"], ["你想"], ["你要"]], say: "我想介紹台灣的珍珠奶茶！;wǒ xiǎng jièshào Táiwān de zhēnzhū nǎichá!;I want to present Taiwanese bubble tea!" }
      ] },
    { npc: "你會用筷子嗎？;nǐ huì yòng kuàizi ma?;Can you use chopsticks?", expect: [["會"]], hint: "會，可是夾豆子不太會。;huì, kěshì jiā dòuzi bú tài huì.;Yes, but I'm not very good at picking up beans.", ok: "沒關係，我教你！;méi guānxi, wǒ jiāo nǐ!;Never mind, I'll teach you!",
      reacts: [
        { if: [["不會"], ["不太會"]], say: "沒關係，我教你！;méi guānxi, wǒ jiāo nǐ!;Never mind, I'll teach you!" },
        { if: [["會"]], say: "哇，你好厲害！;wa, nǐ hǎo lìhài!;Wow, impressive!" }
      ],
      qa: [
        { if: [["怎麼"]], say: "上面那枝動，下面那枝不動。;shàngmiàn nà zhī dòng, xiàmiàn nà zhī bú dòng.;The top one moves, the bottom one stays still." },
        { if: [["你呢"], ["你會"]], say: "我當然會啊，天天用！;wǒ dāngrán huì a, tiāntiān yòng!;Of course — I use them every day!" }
      ] },
    { npc: "你最喜歡哪個台灣小吃？;nǐ zuì xǐhuān nǎ ge Táiwān xiǎochī?;Which Taiwanese snack do you like best?", expect: [["喜歡"], ["飯"], ["豆腐"], ["米粉"], ["奶茶"], ["雞"]], hint: "我最喜歡滷肉飯。;wǒ zuì xǐhuān lǔròufàn.;I like braised pork rice best.", ok: "好吃吧！;hǎochī ba!;Tasty, isn't it!",
      reacts: [
        { if: [["不喜歡"]], say: "那你一定要試試滷肉飯！;nà nǐ yídìng yào shìshì lǔròufàn!;Then you must try braised pork rice!" },
        { if: [["臭豆腐"]], say: "哇，你敢吃臭豆腐，好厲害！;wa, nǐ gǎn chī chòudòufǔ, hǎo lìhài!;Wow, you dare eat stinky tofu — impressive!" },
        { if: [["滷肉飯"]], say: "我也是！滷肉飯好好吃！;wǒ yě shì! lǔròufàn hǎo hǎochī!;Me too! Braised pork rice is so tasty!" },
        { if: [["奶茶"]], say: "珍珠奶茶我天天都想喝！;zhēnzhū nǎichá wǒ tiāntiān dōu xiǎng hē!;I could drink bubble tea every day!" },
        { if: [["雞"]], say: "我也很喜歡，好香喔！;wǒ yě hěn xǐhuān, hǎo xiāng o!;I love it too — smells amazing!" }
      ],
      qa: [
        { if: [["多少錢"]], say: "不太貴，大概幾十塊。;bú tài guì, dàgài jǐ shí kuài.;Not expensive — a few dozen dollars, roughly." },
        { if: [["你呢"], ["你最喜歡"], ["你喜歡"]], say: "我最喜歡滷肉飯！;wǒ zuì xǐhuān lǔròufàn!;Braised pork rice is my favourite!" },
        { if: [["哪裡"], ["在哪"]], say: "夜市常常買得到喔！;yèshì chángcháng mǎi de dào o!;You can often get them at night markets!" }
      ] }
  ]
},
{
  id: 35, book: 3, num: 11, zh: "去遊樂園玩", py: "qù yóulèyuán wán", en: "Going to the theme park",
  goal: "Say what you've done before; how many times; what's fun or scary.",
  dialogue: [
    ["心美", "上星期我去遊樂園玩，你們去過嗎？", "shàng xīngqí wǒ qù yóulèyuán wán, nǐmen qù guò ma?", "Last week I went to a theme park. Have you been?"],
    ["友朋", "我去過很多次，今年又去了一次。", "wǒ qù guò hěn duō cì, jīnnián yòu qù le yí cì.", "I've been lots of times — I went again this year."],
    ["心美", "你們覺得什麼最好玩？", "nǐmen juéde shénme zuì hǎowán?", "What do you think is the most fun?"],
    ["友朋", "我喜歡旋轉木馬，一會兒上，一會兒下，很好玩。", "wǒ xǐhuān xuánzhuǎn mùmǎ, yìhuǐ'ér shàng, yìhuǐ'ér xià, hěn hǎowán.", "I like the merry-go-round — up one moment, down the next. It's great fun."],
    ["東明", "我最喜歡碰碰車，撞來撞去很有趣。", "wǒ zuì xǐhuān pèngpèngchē, zhuàng lái zhuàng qù hěn yǒuqù.", "I like the bumper cars best — bumping into everyone is great fun."],
    ["心美", "我覺得摩天輪最好玩，可是到了最高的地方，有點可怕。", "wǒ juéde mótiānlún zuì hǎowán, kěshì dào le zuì gāo de dìfāng, yǒudiǎn kěpà.", "I think the big wheel is the most fun, but when you get to the very top it's a bit scary."],
    ["東明", "你們敢不敢坐雲霄飛車？那個更可怕！", "nǐmen gǎn bù gǎn zuò yúnxiāo fēichē? nà ge gèng kěpà!", "Do you dare go on the roller coaster? That's even scarier!"],
    ["心美", "我不敢，它太快了，聽到別人大叫，我就很緊張。", "wǒ bù gǎn, tā tài kuài le, tīngdào biérén dà jiào, wǒ jiù hěn jǐnzhāng.", "I daren't — it's too fast. When I hear other people screaming, I get really nervous."]
  ],
  vocab: [
    "遊樂園|yóulèyuán|theme park|",
    "上星期|shàng xīngqí|last week|",
    "過|guò|(have done before)|去過 = have been.",
    "次|cì|time(s)|",
    "又|yòu|again|",
    "旋轉木馬|xuánzhuǎn mùmǎ|merry-go-round|",
    "一會兒|yìhuǐ'ér|a moment|In everyday Taiwan speech 一下 is more common.",
    "碰碰車|pèngpèngchē|bumper cars|",
    "撞|zhuàng|to bump, crash|",
    "有趣|yǒuqù|fun, interesting|",
    "摩天輪|mótiānlún|big wheel, Ferris wheel|",
    "地方|dìfāng|place|",
    "可怕|kěpà|scary|",
    "坐|zuò|to ride (sit on)|",
    "雲霄飛車|yúnxiāo fēichē|roller coaster|Taiwan word; mainland China says 過山車.",
    "更|gèng|even more|",
    "它|tā|it|",
    "聽到|tīngdào|to hear|",
    "別人|biérén|other people|",
    "大叫|dà jiào|to scream|",
    "緊張|jǐnzhāng|nervous|"
  ],
  tw: [
    "排隊|páiduì|to queue|Taiwanese queue patiently — even for bubble tea.",
    "好刺激|hǎo cìjī|what a thrill!|",
    "嚇死我了|xià sǐ wǒ le|that scared me to death!|",
    "六福村|Liùfúcūn|Leofoo Village|A well-known theme park in Hsinchu County.",
    "門票|ménpiào|entry ticket|",
    "我怕高|wǒ pà gāo|I'm scared of heights|"
  ],
  sentences: [
    "上星期|我|去|遊樂園|玩|。;shàng xīngqí wǒ qù yóulèyuán wán.;Last week I went to a theme park.",
    "你們|去|過|嗎|？;nǐmen qù guò ma?;Have you been?",
    "我|去|過|很|多|次|，|今年|又|去|了|一|次|。;wǒ qù guò hěn duō cì, jīnnián yòu qù le yí cì.;I've been lots of times, and I went again this year.",
    "你們|覺得|什麼|最|好玩|？;nǐmen juéde shénme zuì hǎowán?;What do you think is the most fun?",
    "一會兒|上|，|一會兒|下|，|很|好玩|。;yìhuǐ'ér shàng, yìhuǐ'ér xià, hěn hǎowán.;Up one moment, down the next — great fun.",
    "我|最|喜歡|碰碰車|。;wǒ zuì xǐhuān pèngpèngchē.;I like the bumper cars best.",
    "你們|敢|不|敢|坐|雲霄飛車|？;nǐmen gǎn bù gǎn zuò yúnxiāo fēichē?;Do you dare go on the roller coaster?",
    "*排隊|排|好|久|喔|！;páiduì pái hǎo jiǔ o!;We queued for ages!",
    "*好|刺激|！|再|坐|一次|！;hǎo cìjī! zài zuò yí cì!;What a thrill! Let's go again!"
  ],
  grammar: [
    { t: "Verb + 過", en: "Experience: 去過 = have been (at some time).", ex: ["你們去過嗎？", "我去過很多次。"] },
    { t: "又 + verb + 了", en: "“Again”, for something that has already happened.", ex: ["今年又去了一次。"] },
    { t: "一會兒…，一會兒…", en: "“One moment …, the next …”.", ex: ["一會兒上，一會兒下，很好玩。"] },
    { t: "更 + adjective", en: "“Even more …”.", ex: ["那個更可怕！"] }
  ],
  roleplay: [
    { npc: "你去過遊樂園嗎？;nǐ qù guò yóulèyuán ma?;Have you been to a theme park?", expect: [["去過"], ["沒"]], hint: "我去過很多次。;wǒ qù guò hěn duō cì.;I've been lots of times.", ok: "真好！;zhēn hǎo!;Nice!",
      reacts: [
        { if: [["沒"]], say: "那下次我們一起去！;nà xià cì wǒmen yìqǐ qù!;Then let's go together next time!" },
        { if: [["很多次"], ["常常"]], say: "哇，你一定很喜歡！;wa, nǐ yídìng hěn xǐhuān!;Wow, you must love them!" }
      ],
      qa: [
        { if: [["哪"]], say: "台灣有好幾個遊樂園喔！;Táiwān yǒu hǎo jǐ ge yóulèyuán o!;Taiwan has quite a few theme parks!" },
        { if: [["你呢"], ["你去過"]], say: "我去過，好好玩喔！;wǒ qù guò, hǎo hǎowán o!;I have — so much fun!" }
      ] },
    { npc: "你覺得什麼最好玩？;nǐ juéde shénme zuì hǎowán?;What do you think is the most fun?", expect: [["好玩"], ["喜歡"], ["車"], ["輪"], ["木馬"]], hint: "我覺得摩天輪最好玩。;wǒ juéde mótiānlún zuì hǎowán.;I think the big wheel is the most fun.", ok: "我也喜歡！;wǒ yě xǐhuān!;I like that too!",
      reacts: [
        { if: [["不好玩"], ["都不"]], say: "這樣啊，那我們去吃東西吧！;zhèyàng a, nà wǒmen qù chī dōngxi ba!;Oh well — let's go and eat, then!" },
        { if: [["雲霄飛車"]], say: "哇，你好勇敢！;wa, nǐ hǎo yǒnggǎn!;Wow, you're brave!" },
        { if: [["摩天輪"]], say: "摩天輪上面看得好遠喔！;mótiānlún shàngmiàn kàn de hǎo yuǎn o!;You can see so far from the big wheel!" },
        { if: [["木馬"]], say: "旋轉木馬好可愛！;xuánzhuǎn mùmǎ hǎo kě'ài!;The carousel is so cute!" }
      ],
      qa: [
        { if: [["你呢"], ["你覺得"], ["你喜歡"]], say: "我覺得摩天輪最好玩！;wǒ juéde mótiānlún zuì hǎowán!;I think the big wheel's the most fun!" },
        { if: [["為什麼"]], say: "因為可以看到很漂亮的風景。;yīnwèi kěyǐ kàndào hěn piàoliàng de fēngjǐng.;Because you can see lovely views." }
      ] },
    { npc: "你敢不敢坐雲霄飛車？;nǐ gǎn bù gǎn zuò yúnxiāo fēichē?;Do you dare go on the roller coaster?", expect: [["敢"]], hint: "我不敢，太可怕了！;wǒ bù gǎn, tài kěpà le!;I daren't — it's too scary!", ok: "哈哈，我也有點緊張。;hāhā, wǒ yě yǒudiǎn jǐnzhāng.;Ha ha, I get a bit nervous too.",
      reacts: [
        { if: [["不敢"], ["好怕"], ["很怕"], ["害怕"]], say: "哈哈，我也有點緊張。;hāhā, wǒ yě yǒudiǎn jǐnzhāng.;Ha ha, I get a bit nervous too." },
        { if: [["敢"]], say: "哇，你好勇敢！我們一起坐！;wa, nǐ hǎo yǒnggǎn! wǒmen yìqǐ zuò!;Wow, you're brave! Let's ride it together!" }
      ],
      qa: [
        { if: [["你呢"], ["你敢"]], say: "我有點怕，可是想試試看！;wǒ yǒudiǎn pà, kěshì xiǎng shìshìkàn!;I'm a bit scared, but I want to give it a go!" },
        { if: [["可怕"], ["快"]], say: "很快，可是也很刺激！;hěn kuài, kěshì yě hěn cìjī!;It's fast, but really thrilling!" }
      ] }
  ]
},
{
  id: 36, book: 3, num: 12, zh: "特別的生日卡片", py: "tèbié de shēngrì kǎpiàn", en: "A special birthday card",
  goal: "Ask someone to teach you; describe a design; give birthday wishes.",
  dialogue: [
    ["大文", "張莉的生日快到了，我想送一張特別的卡片給她。", "Zhāng Lì de shēngrì kuài dào le, wǒ xiǎng sòng yì zhāng tèbié de kǎpiàn gěi tā.", "Lily's birthday is coming up. I want to give her a special card."],
    ["爸爸", "你要自己畫一張卡片嗎？", "nǐ yào zìjǐ huà yì zhāng kǎpiàn ma?", "Do you want to draw a card yourself?"],
    ["大文", "我同學說可以用電腦做卡片。你可以教我做嗎？", "wǒ tóngxué shuō kěyǐ yòng diànnǎo zuò kǎpiàn. nǐ kěyǐ jiāo wǒ zuò ma?", "My classmate says you can make cards on the computer. Can you show me how?"],
    ["爸爸", "你可以在網路上選一張卡片，你要什麼圖案？", "nǐ kěyǐ zài wǎnglù shàng xuǎn yì zhāng kǎpiàn, nǐ yào shénme tú'àn?", "You can choose a card online. What design would you like?"],
    ["大文", "我想要有蛋糕、蠟燭、氣球的圖案。", "wǒ xiǎng yào yǒu dàngāo, làzhú, qìqiú de tú'àn.", "I'd like a design with a cake, candles and balloons."],
    ["爸爸", "選好了。你要在卡片上寫幾句祝福的話嗎？", "xuǎn hǎo le. nǐ yào zài kǎpiàn shàng xiě jǐ jù zhùfú de huà ma?", "Done. Would you like to write a few good wishes on the card?"],
    ["大文", "我要寫「祝你生日快樂、天天開心」。", "wǒ yào xiě “zhù nǐ shēngrì kuàilè, tiāntiān kāixīn”.", "I'll write “Happy birthday, and be happy every day”."],
    ["爸爸", "好，我幫你打字，張莉收到這張卡片應該很高興。", "hǎo, wǒ bāng nǐ dǎzì, Zhāng Lì shōudào zhè zhāng kǎpiàn yīnggāi hěn gāoxìng.", "OK, I'll type it for you. Lily should be really pleased to get this card."]
  ],
  vocab: [
    "特別|tèbié|special|",
    "快到了|kuài dào le|is coming soon|",
    "送|sòng|to give (as a present)|",
    "畫|huà|to draw|",
    "同學|tóngxué|classmate|",
    "電腦|diànnǎo|computer|",
    "圖案|tú'àn|design, pattern|",
    "蠟燭|làzhú|candle|",
    "氣球|qìqiú|balloon|",
    "選好|xuǎn hǎo|to finish choosing|",
    "句|jù|(measure word for sentences)|",
    "祝福|zhùfú|good wishes|",
    "話|huà|words|",
    "祝|zhù|to wish|",
    "生日快樂|shēngrì kuàilè|happy birthday|",
    "天天開心|tiāntiān kāixīn|be happy every day|",
    "打字|dǎzì|to type|",
    "收到|shōudào|to receive|",
    "應該|yīnggāi|should, ought to|",
    "高興|gāoxìng|pleased, happy|"
  ],
  tw: [
    "傳LINE|chuán LINE|send a LINE message|LINE is Taiwan's main messaging app.",
    "貼圖|tiētú|sticker (in chat apps)|Birthday wishes often arrive as a LINE sticker.",
    "祝你心想事成|zhù nǐ xīn xiǎng shì chéng|may all your wishes come true|A classic wish for birthdays and New Year.",
    "身體健康|shēntǐ jiànkāng|good health|Usually added when wishing older people well.",
    "謝謝你的祝福|xièxie nǐ de zhùfú|thanks for your good wishes|",
    "驚喜|jīngxǐ|surprise|"
  ],
  sentences: [
    "張莉|的|生日|快|到|了|。;Zhāng Lì de shēngrì kuài dào le.;Lily's birthday is coming up.",
    "我|想|送|一|張|特別|的|卡片|給|她|。;wǒ xiǎng sòng yì zhāng tèbié de kǎpiàn gěi tā.;I want to give her a special card.",
    "你|可以|教|我|做|嗎|？;nǐ kěyǐ jiāo wǒ zuò ma?;Can you show me how to do it?",
    "你|要|什麼|圖案|？;nǐ yào shénme tú'àn?;What design would you like?",
    "我|想要|有|蛋糕|、|蠟燭|、|氣球|的|圖案|。;wǒ xiǎng yào yǒu dàngāo, làzhú, qìqiú de tú'àn.;I'd like a design with a cake, candles and balloons.",
    "祝|你|生日|快樂|、|天天|開心|！;zhù nǐ shēngrì kuàilè, tiāntiān kāixīn!;Happy birthday, and be happy every day!",
    "她|收到|這|張|卡片|應該|很|高興|。;tā shōudào zhè zhāng kǎpiàn yīnggāi hěn gāoxìng.;She should be really pleased to get this card.",
    "*祝|你|心想事成|、|身體|健康|！;zhù nǐ xīn xiǎng shì chéng, shēntǐ jiànkāng!;Wishing you every success and good health!",
    "*我|用|LINE|傳|貼圖|給|你|。;wǒ yòng LINE chuán tiētú gěi nǐ.;I'll send you a sticker on LINE."
  ],
  grammar: [
    { t: "快…了", en: "“Soon / nearly”: 生日快到了 = the birthday is nearly here.", ex: ["張莉的生日快到了。", "聖誕節快到了。"] },
    { t: "送 + thing + 給 + person", en: "Give something to someone.", ex: ["我想送一張特別的卡片給她。"] },
    { t: "你可以教我…嗎？", en: "Asking someone to teach or show you how.", ex: ["你可以教我做嗎？"] },
    { t: "祝你…", en: "Wishes start with 祝 (wish): 祝你生日快樂.", ex: ["祝你生日快樂、天天開心。"] }
  ],
  roleplay: [
    { npc: "今天是我的生日！;jīntiān shì wǒ de shēngrì!;It's my birthday today!", expect: [["生日快樂"], ["快樂"], ["祝"]], hint: "祝你生日快樂、天天開心！;zhù nǐ shēngrì kuàilè, tiāntiān kāixīn!;Happy birthday — be happy every day!", ok: "謝謝你的祝福！;xièxie nǐ de zhùfú!;Thank you for your good wishes!",
      reacts: [
        { if: [["禮物"]], say: "哇，還有禮物！謝謝你！;wa, hái yǒu lǐwù! xièxie nǐ!;Wow, a present too! Thank you!" },
        { if: [["開心"]], say: "謝謝，我今天真的很開心！;xièxie, wǒ jīntiān zhēn de hěn kāixīn!;Thanks — I'm really happy today!" }
      ],
      qa: [
        { if: [["幾歲"]], say: "這是秘密喔！;zhè shì mìmì o!;That's a secret!" },
        { if: [["怎麼過"], ["做什麼"], ["要去"]], say: "晚上要跟朋友去吃蛋糕！;wǎnshàng yào gēn péngyǒu qù chī dàngāo!;I'm having cake with friends tonight!" }
      ] },
    { npc: "你會用電腦做卡片嗎？;nǐ huì yòng diànnǎo zuò kǎpiàn ma?;Can you make cards on the computer?", expect: [["會"]], hint: "會，我可以教你。;huì, wǒ kěyǐ jiāo nǐ.;Yes, I can show you.", ok: "太好了！;tài hǎo le!;Brilliant!",
      reacts: [
        { if: [["不會"], ["不太會"]], say: "沒關係，我們一起學！;méi guānxi, wǒmen yìqǐ xué!;No worries — let's learn together!" },
        { if: [["教"]], say: "太好了，那你教我！;tài hǎo le, nà nǐ jiāo wǒ!;Brilliant — then you teach me!" }
      ],
      qa: [
        { if: [["給誰"], ["什麼卡片"]], say: "我想做一張謝謝卡給朋友。;wǒ xiǎng zuò yì zhāng xièxie kǎ gěi péngyǒu.;I want to make a thank-you card for my friends." },
        { if: [["你呢"], ["你會"]], say: "我不太會，所以要問你啊！;wǒ bú tài huì, suǒyǐ yào wèn nǐ a!;Not really — that's why I'm asking you!" }
      ] },
    { npc: "你想要什麼圖案？;nǐ xiǎng yào shénme tú'àn?;What design would you like?", expect: [["要"], ["圖案"], ["蛋糕"], ["氣球"], ["花"], ["貓"], ["狗"]], hint: "我想要有蛋糕和氣球的圖案。;wǒ xiǎng yào yǒu dàngāo hé qìqiú de tú'àn.;I'd like a design with a cake and balloons.", ok: "好可愛喔！;hǎo kě'ài o!;How cute!",
      reacts: [
        { if: [["不要"]], say: "好，那我幫你選一個！;hǎo, nà wǒ bāng nǐ xuǎn yí ge!;OK, I'll pick one for you!" },
        { if: [["蛋糕"], ["氣球"]], say: "好，很有生日的感覺！;hǎo, hěn yǒu shēngrì de gǎnjué!;Great — that feels really birthdayish!" },
        { if: [["貓"], ["狗"]], say: "好可愛喔！我也喜歡小動物。;hǎo kě'ài o! wǒ yě xǐhuān xiǎo dòngwù.;So cute! I love little animals too." },
        { if: [["花"]], say: "花好漂亮，很適合！;huā hǎo piàoliàng, hěn shìhé!;Flowers are lovely — perfect!" }
      ],
      qa: [
        { if: [["顏色"]], say: "我覺得粉紅色很可愛！;wǒ juéde fěnhóngsè hěn kě'ài!;I think pink is lovely!" },
        { if: [["你呢"], ["你想要"], ["你喜歡"]], say: "我喜歡小貓的圖案！;wǒ xǐhuān xiǎo māo de tú'àn!;I like kitten designs!" }
      ] }
  ]
}
);
LESSONS.forEach(L => { if (!L.book) { L.book = 1; L.num = L.id; } L.label = `Book ${L.book} · L${L.num}`; });
