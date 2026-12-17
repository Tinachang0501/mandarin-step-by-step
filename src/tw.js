// Taiwan Life conversations (臺灣生活會話) — original content written for this site, a step above the textbook.
// Same format as LESSONS. track: "tw", ids from 1001. 大衛 (David) is a British visitor; 小美 is his Taiwanese friend.
const EXTRAS = [];
EXTRAS.push(
{
  id: 1001, track: "tw", num: 1, zh: "在超商", py: "zài chāoshāng", en: "At the convenience store",
  goal: "Get food heated, pay by EasyCard, and cope with the famous “載具” question.",
  dialogue: [
    ["店員", "歡迎光臨！", "huānyíng guānglín!", "Welcome!"],
    ["大衛", "你好，這個便當可以幫我加熱嗎？", "nǐ hǎo, zhège biàndāng kěyǐ bāng wǒ jiārè ma?", "Hi, could you heat up this lunch box for me?"],
    ["店員", "可以，大概要等兩分鐘。還需要什麼嗎？", "kěyǐ, dàgài yào děng liǎng fēnzhōng. hái xūyào shénme ma?", "Sure, it'll take about two minutes. Anything else?"],
    ["大衛", "再一杯熱美式，中杯。", "zài yì bēi rè měishì, zhōng bēi.", "And a hot Americano, medium."],
    ["店員", "好的。需要袋子嗎？袋子要另外付錢喔。", "hǎo de. xūyào dàizi ma? dàizi yào lìngwài fù qián o.", "OK. Do you need a bag? Bags cost extra."],
    ["大衛", "不用，謝謝。我可以用悠遊卡付嗎？", "bú yòng, xièxie. wǒ kěyǐ yòng yōuyóukǎ fù ma?", "No thanks. Can I pay with my EasyCard?"],
    ["店員", "可以，請在這裡感應。有載具嗎？", "kěyǐ, qǐng zài zhèlǐ gǎnyìng. yǒu zàijù ma?", "Yes, please tap it here. Do you have an e-receipt barcode?"],
    ["大衛", "載具？那是什麼？", "zàijù? nà shì shénme?", "A “zàijù”? What's that?"],
    ["店員", "就是手機條碼，可以把發票存在手機裡。沒有的話，我給你紙本發票。", "jiù shì shǒujī tiáomǎ, kěyǐ bǎ fāpiào cún zài shǒujī lǐ. méiyǒu de huà, wǒ gěi nǐ zhǐběn fāpiào.", "It's a barcode on your phone that stores your receipts. If you haven't got one, I'll give you a paper receipt."],
    ["大衛", "那給我紙本的就好。", "nà gěi wǒ zhǐběn de jiù hǎo.", "A paper one's fine, then."],
    ["店員", "好，便當熱好了，小心燙！", "hǎo, biàndāng rè hǎo le, xiǎoxīn tàng!", "Right — your lunch box is ready. Careful, it's hot!"]
  ],
  vocab: [
    "歡迎光臨|huānyíng guānglín|welcome (shop greeting)|You'll hear it every time a shop door opens.",
    "便當|biàndāng|lunch box (boxed meal)|",
    "加熱|jiārè|to heat up|",
    "需要|xūyào|to need|",
    "美式|měishì|Americano|",
    "中杯|zhōng bēi|medium (cup)|",
    "袋子|dàizi|bag|",
    "另外|lìngwài|separately, extra|",
    "付|fù|to pay|",
    "感應|gǎnyìng|to tap (a card)|",
    "載具|zàijù|e-receipt barcode|A Taiwan-only word: a barcode on your phone that stores your receipts.",
    "手機條碼|shǒujī tiáomǎ|mobile barcode|",
    "發票|fāpiào|receipt|Taiwanese receipts double as lottery tickets, drawn every two months.",
    "紙本|zhǐběn|paper copy|",
    "燙|tàng|(scalding) hot|"
  ],
  tw: [
    "小七|xiǎoqī|7-Eleven|",
    "全家|Quánjiā|FamilyMart|",
    "集點|jí diǎn|collect points|",
    "對發票|duì fāpiào|check your receipt lottery numbers|A Taiwanese pastime every other month.",
    "第二件六折|dì èr jiàn liù zhé|second item 40% off|六折 means you pay 60%.",
    "繳費|jiǎofèi|pay bills|You can pay phone and utility bills at convenience stores."
  ],
  sentences: [
    "這個|便當|可以|幫|我|加熱|嗎|？;zhège biàndāng kěyǐ bāng wǒ jiārè ma?;Could you heat up this lunch box for me?",
    "還|需要|什麼|嗎|？;hái xūyào shénme ma?;Anything else?",
    "需要|袋子|嗎|？;xūyào dàizi ma?;Do you need a bag?",
    "我|可以|用|悠遊卡|付|嗎|？;wǒ kěyǐ yòng yōuyóukǎ fù ma?;Can I pay with my EasyCard?",
    "請|在|這裡|感應|。;qǐng zài zhèlǐ gǎnyìng.;Please tap it here.",
    "有|載具|嗎|？;yǒu zàijù ma?;Do you have an e-receipt barcode?",
    "給|我|紙本|的|就好|。;gěi wǒ zhǐběn de jiù hǎo.;A paper one is fine.",
    "*小心|燙|！;xiǎoxīn tàng!;Careful, it's hot!",
    "*這個|有|第二件|六折|嗎|？;zhège yǒu dì èr jiàn liù zhé ma?;Is this one second-item 40% off?"
  ],
  grammar: [
    { t: "幫 + person + verb", en: "Do something for someone: 幫我加熱 = heat it up for me.", ex: ["這個便當可以幫我加熱嗎？"] },
    { t: "用 + tool + verb", en: "Say what you use to do something.", ex: ["我可以用悠遊卡付嗎？"] },
    { t: "把 + object + verb + 在 + place", en: "把 brings the object before the verb when you put something somewhere.", ex: ["可以把發票存在手機裡。"] },
    { t: "…的話", en: "“If …”, added after the condition: 沒有的話 = if you haven't got one.", ex: ["沒有的話，我給你紙本發票。"] }
  ],
  roleplay: [
    { npc: "歡迎光臨！需要加熱嗎？;huānyíng guānglín! xūyào jiārè ma?;Welcome! Shall I heat that up?", expect: [["要"], ["加熱"], ["不用"], ["好"], ["麻煩"]], hint: "要，麻煩你。;yào, máfan nǐ.;Yes, please.", ok: "好，請稍等。;hǎo, qǐng shāo děng.;OK, just a moment." },
    { npc: "需要袋子嗎？;xūyào dàizi ma?;Do you need a bag?", expect: [["不用"], ["要"], ["需要"]], hint: "不用，謝謝。;bú yòng, xièxie.;No thanks.", ok: "好的。;hǎo de.;OK." },
    { npc: "有載具嗎？;yǒu zàijù ma?;Do you have an e-receipt barcode?", expect: [["沒有"], ["有"], ["紙本"]], hint: "沒有，給我紙本發票就好。;méiyǒu, gěi wǒ zhǐběn fāpiào jiù hǎo.;No — a paper receipt is fine.", ok: "好，發票給你。;hǎo, fāpiào gěi nǐ.;OK, here's your receipt." },
    { npc: "要怎麼付？;yào zěnme fù?;How would you like to pay?", expect: [["悠遊卡"], ["現金"], ["刷卡"], ["付"], ["手機"]], hint: "用悠遊卡。;yòng yōuyóukǎ.;By EasyCard.", ok: "請在這裡感應。謝謝光臨！;qǐng zài zhèlǐ gǎnyìng. xièxie guānglín!;Please tap here. Thanks for coming!" }
  ]
},
{
  id: 1002, track: "tw", num: 2, zh: "點飲料", py: "diǎn yǐnliào", en: "Ordering bubble tea",
  goal: "Order a drink the Taiwanese way: size, sugar level, ice level, here or takeaway.",
  dialogue: [
    ["店員", "你好，要點什麼？", "nǐ hǎo, yào diǎn shénme?", "Hi, what can I get you?"],
    ["大衛", "我要一杯珍珠奶茶，大杯。", "wǒ yào yì bēi zhēnzhū nǎichá, dà bēi.", "A bubble milk tea, large please."],
    ["店員", "甜度冰塊呢？", "tiándù bīngkuài ne?", "Sugar and ice?"],
    ["大衛", "嗯……甜度冰塊是什麼意思？", "ǹg…… tiándù bīngkuài shì shénme yìsi?", "Er… what do you mean, sugar and ice?"],
    ["店員", "甜度有全糖、少糖、半糖、微糖和無糖，冰塊有正常冰、少冰、微冰和去冰。", "tiándù yǒu quán táng, shǎo táng, bàn táng, wéi táng hé wú táng, bīngkuài yǒu zhèngcháng bīng, shǎo bīng, wéi bīng hé qù bīng.", "For sugar there's full, less, half, a little and none. For ice there's normal, less, a little and no ice."],
    ["大衛", "那我要半糖少冰。", "nà wǒ yào bàn táng shǎo bīng.", "Then half sugar, less ice."],
    ["店員", "內用還是外帶？", "nèiyòng háishì wàidài?", "For here or to take away?"],
    ["大衛", "外帶，謝謝。一共多少錢？", "wàidài, xièxie. yígòng duōshǎo qián?", "Takeaway, thanks. How much is that?"],
    ["店員", "六十五元。要不要加入會員？可以集點。", "liùshíwǔ yuán. yào bú yào jiārù huìyuán? kěyǐ jí diǎn.", "Sixty-five dollars. Would you like to join our membership? You can collect points."],
    ["大衛", "不用了，謝謝。", "bú yòng le, xièxie.", "No thanks."],
    ["店員", "好，請拿號碼牌，好了會叫你。", "hǎo, qǐng ná hàomǎpái, hǎo le huì jiào nǐ.", "OK, please take a number — we'll call you when it's ready."]
  ],
  vocab: [
    "點|diǎn|to order|",
    "杯|bēi|cup (measure word)|",
    "甜度|tiándù|sweetness level|",
    "冰塊|bīngkuài|ice (cubes)|",
    "意思|yìsi|meaning|",
    "全糖|quán táng|full sugar|",
    "半糖|bàn táng|half sugar|",
    "微糖|wéi táng|a little sugar|Taiwan reads 微 as wéi.",
    "無糖|wú táng|no sugar|",
    "少冰|shǎo bīng|less ice|",
    "去冰|qù bīng|no ice|",
    "內用|nèiyòng|for here (eat in)|",
    "外帶|wàidài|takeaway|",
    "元|yuán|dollar (written / formal)|塊 in speech, 元 on price tags.",
    "會員|huìyuán|member|",
    "號碼牌|hàomǎpái|number ticket|"
  ],
  tw: [
    "手搖飲|shǒuyáoyǐn|“hand-shaken” drinks|The Taiwanese word for bubble-tea-shop drinks.",
    "大杯還是中杯？|dà bēi háishì zhōng bēi?|large or medium?|",
    "常溫|chángwēn|room temperature|For a drink with no ice that isn't hot either.",
    "加料|jiā liào|add toppings|Pearls, pudding, grass jelly…",
    "波霸|bōbà|large tapioca pearls|",
    "好喝|hǎohē|tasty (drinks)|好吃 is for food, 好喝 for drinks."
  ],
  sentences: [
    "我|要|一|杯|珍珠奶茶|，|大杯|。;wǒ yào yì bēi zhēnzhū nǎichá, dà bēi.;A bubble milk tea, large please.",
    "甜度|冰塊|呢|？;tiándù bīngkuài ne?;Sugar and ice?",
    "這|是|什麼|意思|？;zhè shì shénme yìsi?;What does that mean?",
    "我|要|半糖|少冰|。;wǒ yào bàn táng shǎo bīng.;Half sugar, less ice, please.",
    "內用|還是|外帶|？;nèiyòng háishì wàidài?;For here or to take away?",
    "外帶|，|謝謝|。;wàidài, xièxie.;Takeaway, thanks.",
    "好|了|會|叫|你|。;hǎo le huì jiào nǐ.;We'll call you when it's ready.",
    "*我|要|一|杯|綠茶|，|無糖|去冰|。;wǒ yào yì bēi lǜchá, wú táng qù bīng.;A green tea, no sugar, no ice.",
    "*這|杯|好|好喝|喔|！;zhè bēi hǎo hǎohē o!;This is so good!"
  ],
  grammar: [
    { t: "…呢？", en: "A short follow-up question: “And …?” — 甜度冰塊呢？ = and the sugar and ice?", ex: ["甜度冰塊呢？"] },
    { t: "A 還是 B？", en: "An either/or question.", ex: ["內用還是外帶？"] },
    { t: "…是什麼意思？", en: "Ask what something means — very useful!", ex: ["甜度冰塊是什麼意思？"] },
    { t: "…了會…", en: "“Once … , (we) will …”: 好了會叫你 = we'll call you once it's ready.", ex: ["好了會叫你。"] }
  ],
  roleplay: [
    { npc: "你好，要點什麼？;nǐ hǎo, yào diǎn shénme?;Hi, what can I get you?", expect: [["要"], ["杯"]], hint: "我要一杯珍珠奶茶。;wǒ yào yì bēi zhēnzhū nǎichá.;A bubble milk tea, please.", ok: "好的，大杯還是中杯？;hǎo de, dà bēi háishì zhōng bēi?;Sure — large or medium?" },
    { npc: "甜度冰塊呢？;tiándù bīngkuài ne?;Sugar and ice?", expect: [["糖"], ["冰"]], hint: "半糖少冰。;bàn táng shǎo bīng.;Half sugar, less ice.", ok: "沒問題！;méi wèntí!;No problem!" },
    { npc: "內用還是外帶？;nèiyòng háishì wàidài?;For here or to take away?", expect: [["內用"], ["外帶"]], hint: "外帶，謝謝。;wàidài, xièxie.;Takeaway, thanks.", ok: "好，五十五元。;hǎo, wǔshíwǔ yuán.;OK, that's 55 dollars." }
  ]
},
{
  id: 1003, track: "tw", num: 3, zh: "搭捷運", py: "dā jiéyùn", en: "Taking the MRT",
  goal: "Ask which line and stop, whether to change, top up your card — and the no-eating rule.",
  dialogue: [
    ["大衛", "不好意思，請問去台北101要坐哪一條線？", "bù hǎoyìsi, qǐngwèn qù Táiběi yīlíngyī yào zuò nǎ yì tiáo xiàn?", "Excuse me, which line do I take to Taipei 101?"],
    ["路人", "你可以坐紅線，在「台北101／世貿站」下車。", "nǐ kěyǐ zuò hóng xiàn, zài “Táiběi yīlíngyī / Shìmào zhàn” xià chē.", "Take the red line and get off at “Taipei 101/World Trade Center”."],
    ["大衛", "要換車嗎？", "yào huàn chē ma?", "Do I need to change?"],
    ["路人", "你現在在台北車站，紅線直達，不用換車。", "nǐ xiànzài zài Táiběi chēzhàn, hóng xiàn zhídá, bú yòng huàn chē.", "You're at Taipei Main Station — the red line goes straight there, no need to change."],
    ["大衛", "大概要坐幾站？", "dàgài yào zuò jǐ zhàn?", "About how many stops?"],
    ["路人", "七站，差不多十幾分鐘。", "qī zhàn, chàbuduō shí jǐ fēnzhōng.", "Seven stops — a bit over ten minutes."],
    ["大衛", "我的悠遊卡好像沒錢了，在哪裡加值？", "wǒ de yōuyóukǎ hǎoxiàng méi qián le, zài nǎlǐ jiāzhí?", "I think my EasyCard's run out — where can I top it up?"],
    ["路人", "那邊的機器就可以加值，便利商店也可以。", "nàbiān de jīqì jiù kěyǐ jiāzhí, biànlì shāngdiàn yě kěyǐ.", "The machines over there, or any convenience store."],
    ["大衛", "謝謝！對了，車上可以喝水嗎？", "xièxie! duì le, chē shàng kěyǐ hē shuǐ ma?", "Thanks! Oh, by the way — can I drink water on the train?"],
    ["路人", "不行喔，進站以後和車上都不能吃東西、喝東西。", "bù xíng o, jìn zhàn yǐhòu hé chē shàng dōu bù néng chī dōngxi, hē dōngxi.", "No — once you're through the gates, and on the train, you can't eat or drink."],
    ["大衛", "好，我知道了。謝謝你！", "hǎo, wǒ zhīdào le. xièxie nǐ!", "OK, got it. Thank you!"],
    ["路人", "不客氣，祝你玩得開心！", "bú kèqì, zhù nǐ wán de kāixīn!", "You're welcome — have fun!"]
  ],
  vocab: [
    "不好意思|bù hǎoyìsi|excuse me; sorry|",
    "請問|qǐngwèn|may I ask|",
    "條|tiáo|(measure word for lines, roads)|",
    "線|xiàn|(metro) line|",
    "下車|xià chē|to get off|",
    "換車|huàn chē|to change (trains)|",
    "車站|chēzhàn|station|",
    "直達|zhídá|to go direct|",
    "站|zhàn|stop, station|",
    "加值|jiāzhí|to top up|Taiwan word; mainland China says 充值.",
    "機器|jīqì|machine|",
    "便利商店|biànlì shāngdiàn|convenience store|",
    "對了|duì le|oh, by the way|",
    "不行|bù xíng|no; not allowed|",
    "進站|jìn zhàn|to go through the gates|",
    "祝|zhù|to wish|"
  ],
  tw: [
    "博愛座|bó'àizuò|priority seat|Locals take these seriously — leave them for those who need them.",
    "閘門|zhámén|ticket gates|",
    "出口|chūkǒu|exit|Stations have numbered exits: 二號出口 = Exit 2.",
    "轉乘|zhuǎnchéng|transfer (official word)|",
    "末班車|mòbānchē|last train|",
    "站在右邊|zhàn zài yòubiān|stand on the right|On Taipei escalators people stand on the right."
  ],
  sentences: [
    "請問|去|台北101|要|坐|哪|一|條|線|？;qǐngwèn qù Táiběi yīlíngyī yào zuò nǎ yì tiáo xiàn?;Which line do I take to Taipei 101?",
    "要|換車|嗎|？;yào huàn chē ma?;Do I need to change?",
    "紅線|直達|，|不用|換車|。;hóng xiàn zhídá, bú yòng huàn chē.;The red line goes direct — no need to change.",
    "大概|要|坐|幾|站|？;dàgài yào zuò jǐ zhàn?;About how many stops?",
    "在|哪裡|加值|？;zài nǎlǐ jiāzhí?;Where can I top up?",
    "車|上|可以|喝水|嗎|？;chē shàng kěyǐ hē shuǐ ma?;Can I drink water on the train?",
    "進站|以後|不|能|吃|東西|。;jìn zhàn yǐhòu bù néng chī dōngxi.;You can't eat once you're through the gates.",
    "*請|讓|座|給|需要|的|人|。;qǐng ràng zuò gěi xūyào de rén.;Please give your seat to those who need it.",
    "*我|要|從|二號|出口|出去|。;wǒ yào cóng èr hào chūkǒu chūqù.;I want to go out of Exit 2."
  ],
  grammar: [
    { t: "坐 + transport", en: "Take a means of transport: 坐紅線, 坐捷運, 坐公車.", ex: ["你可以坐紅線。"] },
    { t: "在 + place + 下車", en: "Get off at …", ex: ["在「台北101／世貿站」下車。"] },
    { t: "好像…了", en: "A guess about a change: 好像沒錢了 = seems to have run out.", ex: ["我的悠遊卡好像沒錢了。"] },
    { t: "不行 / 不能", en: "不行 on its own = “no, you can't”. 不能 goes before a verb.", ex: ["不行喔，進站以後和車上都不能吃東西、喝東西。"] }
  ],
  roleplay: [
    { npc: "你要去哪裡？;nǐ yào qù nǎlǐ?;Where are you heading?", expect: [["去"], ["要"]], hint: "我要去台北101。;wǒ yào qù Táiběi yīlíngyī.;I'm going to Taipei 101.", ok: "坐紅線就可以到了。;zuò hóng xiàn jiù kěyǐ dào le.;Just take the red line." },
    { npc: "你有悠遊卡嗎？;nǐ yǒu yōuyóukǎ ma?;Have you got an EasyCard?", expect: [["有"], ["沒有"]], hint: "有，可是好像沒錢了。;yǒu, kěshì hǎoxiàng méi qián le.;Yes, but I think it's run out.", ok: "那邊可以加值。;nàbiān kěyǐ jiāzhí.;You can top up over there." },
    { npc: "你知道捷運上不能吃東西嗎？;nǐ zhīdào jiéyùn shàng bù néng chī dōngxi ma?;Did you know you can't eat on the MRT?", expect: [["知道"], ["不能"]], hint: "知道，謝謝你提醒我。;zhīdào, xièxie nǐ tíxǐng wǒ.;Yes, thanks for reminding me.", ok: "不客氣！;bú kèqì!;You're welcome!" }
  ]
},
{
  id: 1004, track: "tw", num: 4, zh: "逛夜市", py: "guàng yèshì", en: "At the night market",
  goal: "Order street food, say how spicy, eat on the go, and deal with cash-only stalls.",
  dialogue: [
    ["小美", "哇，人好多！我們先去吃什麼？", "wa, rén hǎo duō! wǒmen xiān qù chī shénme?", "Wow, it's packed! What shall we eat first?"],
    ["大衛", "我想試試看臭豆腐，可是聽說味道很重。", "wǒ xiǎng shìshi kàn chòudòufu, kěshì tīngshuō wèidào hěn zhòng.", "I want to try stinky tofu, but I've heard the smell is really strong."],
    ["小美", "聞起來臭，吃起來很香！走，那攤排隊的人最多。", "wén qǐlái chòu, chī qǐlái hěn xiāng! zǒu, nà tān páiduì de rén zuì duō.", "It smells bad but tastes great! Come on — that stall's got the longest queue."],
    ["老闆", "要幾份？要不要辣？", "yào jǐ fèn? yào bú yào là?", "How many portions? Spicy?"],
    ["大衛", "一份，小辣就好。", "yí fèn, xiǎo là jiù hǎo.", "One portion, just a little spicy."],
    ["老闆", "內用還是帶走？", "nèiyòng háishì dàizǒu?", "Eat here or take away?"],
    ["小美", "帶走，我們邊走邊吃。", "dàizǒu, wǒmen biān zǒu biān chī.", "Take away — we'll eat as we walk."],
    ["老闆", "一份六十塊。", "yí fèn liùshí kuài.", "Sixty dollars a portion."],
    ["大衛", "老闆，可以用手機付嗎？", "lǎobǎn, kěyǐ yòng shǒujī fù ma?", "Can I pay by phone?"],
    ["老闆", "不好意思，我們只收現金。", "bù hǎoyìsi, wǒmen zhǐ shōu xiànjīn.", "Sorry, cash only."],
    ["小美", "沒關係，我有零錢。", "méi guānxi, wǒ yǒu língqián.", "No worries, I've got change."],
    ["大衛", "嗯，真的很好吃！外酥內軟。", "ǹg, zhēn de hěn hǎochī! wài sū nèi ruǎn.", "Mmm, it really is good! Crispy outside, soft inside."]
  ],
  vocab: [
    "逛|guàng|to stroll, browse|",
    "試試看|shìshi kàn|to give it a try|",
    "臭豆腐|chòudòufu|stinky tofu|",
    "味道|wèidào|smell, flavour|",
    "重|zhòng|strong (of flavours)|",
    "聞起來|wén qǐlái|to smell (+ adjective)|",
    "香|xiāng|fragrant; tasty|",
    "攤|tān|stall|",
    "份|fèn|portion|",
    "辣|là|spicy|",
    "帶走|dàizǒu|to take away|",
    "邊…邊…|biān… biān…|while … (two things at once)|",
    "老闆|lǎobǎn|boss|How you address any stallholder.",
    "現金|xiànjīn|cash|",
    "零錢|língqián|small change|",
    "酥|sū|crispy|",
    "軟|ruǎn|soft|"
  ],
  tw: [
    "算便宜一點啦！|suàn piányí yìdiǎn la!|give me a better price!|Fine at clothes stalls, not for food.",
    "試吃|shìchī|free tasting|",
    "銅板美食|tóngbǎn měishí|cheap eats (“coin food”)|",
    "雞排|jīpái|fried chicken cutlet|",
    "大腸包小腸|dàcháng bāo xiǎocháng|sausage in a sticky-rice sausage|A night-market classic.",
    "不要香菜|bú yào xiāngcài|no coriander|"
  ],
  sentences: [
    "我|想|試試看|臭豆腐|。;wǒ xiǎng shìshi kàn chòudòufu.;I want to try stinky tofu.",
    "聞起來|臭|，|吃起來|很|香|。;wén qǐlái chòu, chī qǐlái hěn xiāng.;It smells bad but tastes great.",
    "要|幾|份|？;yào jǐ fèn?;How many portions?",
    "一|份|，|小辣|就好|。;yí fèn, xiǎo là jiù hǎo.;One portion, just a little spicy.",
    "我們|邊|走|邊|吃|。;wǒmen biān zǒu biān chī.;We'll eat as we walk.",
    "可以|用|手機|付|嗎|？;kěyǐ yòng shǒujī fù ma?;Can I pay by phone?",
    "我們|只|收|現金|。;wǒmen zhǐ shōu xiànjīn.;We only take cash.",
    "*老闆|，|不要|香菜|，|謝謝|！;lǎobǎn, bú yào xiāngcài, xièxie!;No coriander, please!",
    "*這|攤|的|雞排|很|有名|。;zhè tān de jīpái hěn yǒumíng.;This stall's fried chicken is famous."
  ],
  grammar: [
    { t: "Verb + 起來 + adjective", en: "How something seems when you … it: 聞起來臭 = smells bad, 吃起來香 = tastes good.", ex: ["聞起來臭，吃起來很香！"] },
    { t: "邊…邊…", en: "Doing two things at the same time.", ex: ["我們邊走邊吃。"] },
    { t: "試試看", en: "Verb doubled + 看 = give it a try.", ex: ["我想試試看臭豆腐。"] },
    { t: "只 + verb", en: "“Only …”.", ex: ["我們只收現金。"] }
  ],
  roleplay: [
    { npc: "要吃什麼？;yào chī shénme?;What would you like?", expect: [["要"], ["份"], ["臭豆腐"], ["雞排"]], hint: "我要一份臭豆腐。;wǒ yào yí fèn chòudòufu.;One stinky tofu, please.", ok: "好！;hǎo!;OK!" },
    { npc: "要不要辣？;yào bú yào là?;Spicy?", expect: [["辣"], ["不要"], ["要"]], hint: "小辣就好。;xiǎo là jiù hǎo.;Just a little spicy.", ok: "沒問題。;méi wèntí.;No problem." },
    { npc: "內用還是帶走？;nèiyòng háishì dàizǒu?;Eat here or take away?", expect: [["內用"], ["帶走"], ["外帶"]], hint: "帶走，謝謝。;dàizǒu, xièxie.;Take away, thanks.", ok: "好，六十塊。;hǎo, liùshí kuài.;OK, sixty dollars." }
  ]
},
{
  id: 1005, track: "tw", num: 5, zh: "在餐廳", py: "zài cāntīng", en: "Eating out",
  goal: "Get a table, ask for recommendations, order, and pay separately.",
  dialogue: [
    ["服務生", "歡迎光臨，請問幾位？", "huānyíng guānglín, qǐngwèn jǐ wèi?", "Welcome — how many?"],
    ["大衛", "兩位。我們沒有訂位，還有位子嗎？", "liǎng wèi. wǒmen méiyǒu dìngwèi, hái yǒu wèizi ma?", "Two. We haven't booked — have you got a table?"],
    ["服務生", "有，這邊請。這是菜單，點好了再叫我。", "yǒu, zhèbiān qǐng. zhè shì càidān, diǎn hǎo le zài jiào wǒ.", "Yes, this way please. Here's the menu — call me when you're ready."],
    ["小美", "你有沒有不吃的東西？", "nǐ yǒu méiyǒu bù chī de dōngxi?", "Is there anything you don't eat?"],
    ["大衛", "我什麼都吃，只是不太能吃辣。你有推薦的菜嗎？", "wǒ shénme dōu chī, zhǐshì bú tài néng chī là. nǐ yǒu tuījiàn de cài ma?", "I eat everything — I just can't handle very spicy food. Any dishes you'd recommend?"],
    ["小美", "這家的三杯雞和炒青菜都很不錯。", "zhè jiā de sānbēijī hé chǎo qīngcài dōu hěn búcuò.", "The three-cup chicken and stir-fried greens here are both very good."],
    ["大衛", "好，那就點這兩個，再加兩碗白飯。", "hǎo, nà jiù diǎn zhè liǎng ge, zài jiā liǎng wǎn báifàn.", "OK, let's order those two, plus two bowls of rice."],
    ["服務生", "好的。飲料要不要？我們的冬瓜茶是自己煮的。", "hǎo de. yǐnliào yào bú yào? wǒmen de dōngguāchá shì zìjǐ zhǔ de.", "Sure. Any drinks? Our winter melon tea is homemade."],
    ["小美", "那來兩杯冬瓜茶。", "nà lái liǎng bēi dōngguāchá.", "Two winter melon teas, then."],
    ["大衛", "不好意思，我們要買單。可以分開付嗎？", "bù hǎoyìsi, wǒmen yào mǎidān. kěyǐ fēnkāi fù ma?", "Excuse me, could we have the bill? Can we pay separately?"],
    ["服務生", "可以，請到櫃檯結帳。", "kěyǐ, qǐng dào guìtái jiézhàng.", "Yes, please pay at the counter."]
  ],
  vocab: [
    "服務生|fúwùshēng|waiter, waitress|",
    "位|wèi|(polite measure word for people)|",
    "訂位|dìngwèi|to book a table|",
    "位子|wèizi|seat, table|",
    "這邊請|zhèbiān qǐng|this way, please|",
    "菜單|càidān|menu|",
    "推薦|tuījiàn|to recommend|",
    "菜|cài|dish|",
    "家|jiā|(measure word for restaurants, shops)|",
    "三杯雞|sānbēijī|three-cup chicken|Named after a cup each of sesame oil, rice wine and soy sauce.",
    "青菜|qīngcài|green vegetables|",
    "碗|wǎn|bowl|",
    "白飯|báifàn|plain rice|",
    "冬瓜茶|dōngguāchá|winter melon tea|",
    "來|lái|to have (when ordering)|那來兩杯 = we'll have two.",
    "買單|mǎidān|to get the bill|",
    "分開付|fēnkāi fù|to pay separately|",
    "櫃檯|guìtái|counter|",
    "結帳|jiézhàng|to pay the bill|"
  ],
  tw: [
    "白飯吃到飽|báifàn chī dào bǎo|free rice refills|Many small restaurants let you help yourself to rice.",
    "吃到飽|chī dào bǎo|all-you-can-eat|",
    "服務費|fúwùfèi|service charge|Tipping isn't expected; some restaurants add 10%.",
    "外送|wàisòng|food delivery|",
    "打包|dǎbāo|take leftovers home|",
    "請客|qǐngkè|to treat someone|今天我請客！ = It's on me today!"
  ],
  sentences: [
    "請問|幾|位|？;qǐngwèn jǐ wèi?;How many of you?",
    "我們|沒有|訂位|。;wǒmen méiyǒu dìngwèi.;We haven't booked.",
    "你|有|推薦|的|菜|嗎|？;nǐ yǒu tuījiàn de cài ma?;Are there any dishes you'd recommend?",
    "我|不|太|能|吃|辣|。;wǒ bú tài néng chī là.;I can't handle very spicy food.",
    "再|加|兩|碗|白飯|。;zài jiā liǎng wǎn báifàn.;And two bowls of rice.",
    "我們|要|買單|。;wǒmen yào mǎidān.;We'd like the bill.",
    "可以|分開|付|嗎|？;kěyǐ fēnkāi fù ma?;Can we pay separately?",
    "*今天|我|請客|！;jīntiān wǒ qǐngkè!;It's on me today!",
    "*剩下|的|可以|打包|嗎|？;shèngxià de kěyǐ dǎbāo ma?;Could we take the leftovers home?"
  ],
  grammar: [
    { t: "…了再…", en: "“Once …, then …”: 點好了再叫我 = call me once you've decided.", ex: ["點好了再叫我。"] },
    { t: "什麼都 + verb", en: "“… anything”: 我什麼都吃 = I eat anything.", ex: ["我什麼都吃。"] },
    { t: "只是…", en: "“It's just that …” — softens a limitation.", ex: ["我什麼都吃，只是不太能吃辣。"] },
    { t: "有沒有…？", en: "A yes/no question with 有沒有.", ex: ["你有沒有不吃的東西？"] }
  ],
  roleplay: [
    { npc: "歡迎光臨，請問幾位？;huānyíng guānglín, qǐngwèn jǐ wèi?;Welcome — how many?", expect: [["位"], ["個"], ["人"]], hint: "兩位。;liǎng wèi.;Two.", ok: "這邊請。;zhèbiān qǐng.;This way, please." },
    { npc: "有沒有不吃的東西？;yǒu méiyǒu bù chī de dōngxi?;Anything you don't eat?", expect: [["沒有"], ["不吃"], ["都吃"], ["辣"]], hint: "我什麼都吃，只是不太能吃辣。;wǒ shénme dōu chī, zhǐshì bú tài néng chī là.;I eat everything — just not very spicy food.", ok: "那我推薦三杯雞。;nà wǒ tuījiàn sānbēijī.;Then I'd recommend the three-cup chicken." },
    { npc: "還需要什麼嗎？;hái xūyào shénme ma?;Anything else?", expect: [["不用"], ["買單"], ["要"], ["再"]], hint: "不用了，我們要買單。;bú yòng le, wǒmen yào mǎidān.;No thanks — could we have the bill?", ok: "好的，請到櫃檯結帳。;hǎo de, qǐng dào guìtái jiézhàng.;Sure, please pay at the counter." }
  ]
},
{
  id: 1006, track: "tw", num: 6, zh: "問路", py: "wèn lù", en: "Asking the way",
  goal: "Ask for directions, check you've understood, and reply modestly to compliments.",
  dialogue: [
    ["大衛", "不好意思，請問附近有沒有藥局？", "bù hǎoyìsi, qǐngwèn fùjìn yǒu méiyǒu yàojú?", "Excuse me, is there a pharmacy near here?"],
    ["阿姨", "有啊，你從這裡直走，過兩個紅綠燈，再右轉。", "yǒu a, nǐ cóng zhèlǐ zhí zǒu, guò liǎng ge hónglǜdēng, zài yòu zhuǎn.", "Yes — go straight on from here, past two sets of traffic lights, then turn right."],
    ["大衛", "過兩個紅綠燈再右轉，對嗎？", "guò liǎng ge hónglǜdēng zài yòu zhuǎn, duì ma?", "Past two sets of lights, then right — is that right?"],
    ["阿姨", "對，右轉以後，藥局就在左手邊，在銀行旁邊。", "duì, yòu zhuǎn yǐhòu, yàojú jiù zài zuǒshǒubiān, zài yínháng pángbiān.", "Yes. After you turn right, the pharmacy's on your left, next to the bank."],
    ["大衛", "走路要多久？", "zǒulù yào duō jiǔ?", "How long does it take on foot?"],
    ["阿姨", "不遠，大概五分鐘。你是外國人吧？中文說得很好耶！", "bù yuǎn, dàgài wǔ fēnzhōng. nǐ shì wàiguórén ba? zhōngwén shuō de hěn hǎo ye!", "Not far, about five minutes. You're not from here, are you? Your Chinese is really good!"],
    ["大衛", "哪裡哪裡，我還在學。", "nǎlǐ nǎlǐ, wǒ hái zài xué.", "Oh, not really — I'm still learning."],
    ["阿姨", "如果找不到，可以再問人，台灣人都很熱心。", "rúguǒ zhǎo bú dào, kěyǐ zài wèn rén, Táiwān rén dōu hěn rèxīn.", "If you can't find it, just ask someone else — people in Taiwan are very helpful."],
    ["大衛", "好，謝謝您！", "hǎo, xièxie nín!", "OK, thank you!"]
  ],
  vocab: [
    "藥局|yàojú|pharmacy|",
    "直走|zhí zǒu|to go straight on|",
    "過|guò|to go past|",
    "紅綠燈|hónglǜdēng|traffic lights|",
    "右轉|yòu zhuǎn|to turn right|",
    "左轉|zuǒ zhuǎn|to turn left|",
    "左手邊|zuǒshǒubiān|on the left-hand side|",
    "銀行|yínháng|bank|",
    "走路|zǒulù|to walk|",
    "多久|duō jiǔ|how long|",
    "外國人|wàiguórén|foreigner|",
    "耶|ye|(particle showing surprise)|Very Taiwanese.",
    "哪裡哪裡|nǎlǐ nǎlǐ|oh, not at all (modest reply)|",
    "熱心|rèxīn|warm-hearted, helpful|"
  ],
  tw: [
    "阿姨|āyí|auntie|A friendly way to address any woman a bit older than you.",
    "路口|lùkǒu|junction|",
    "巷子|xiàngzi|lane, alley|",
    "對面|duìmiàn|opposite|",
    "騎樓|qílóu|covered arcade walkway|Shopfronts have covered walkways — handy in the rain.",
    "開導航|kāi dǎoháng|use the map app|"
  ],
  sentences: [
    "請問|附近|有沒有|藥局|？;qǐngwèn fùjìn yǒu méiyǒu yàojú?;Is there a pharmacy near here?",
    "從|這裡|直走|。;cóng zhèlǐ zhí zǒu.;Go straight on from here.",
    "過|兩|個|紅綠燈|，|再|右轉|。;guò liǎng ge hónglǜdēng, zài yòu zhuǎn.;Go past two sets of lights, then turn right.",
    "藥局|就|在|左手邊|。;yàojú jiù zài zuǒshǒubiān.;The pharmacy's right there on your left.",
    "走路|要|多久|？;zǒulù yào duō jiǔ?;How long does it take on foot?",
    "你|中文|說|得|很|好|耶|！;nǐ zhōngwén shuō de hěn hǎo ye!;Your Chinese is really good!",
    "哪裡哪裡|，|我|還|在|學|。;nǎlǐ nǎlǐ, wǒ hái zài xué.;Oh, not really — I'm still learning.",
    "*藥局|在|銀行|對面|。;yàojú zài yínháng duìmiàn.;The pharmacy is opposite the bank.",
    "*我|開|導航|看看|。;wǒ kāi dǎoháng kànkan.;Let me check the map app."
  ],
  grammar: [
    { t: "從 + place + 直走", en: "“From … go straight on”.", ex: ["你從這裡直走。"] },
    { t: "…以後", en: "“After …”.", ex: ["右轉以後，藥局就在左手邊。"] },
    { t: "…吧？", en: "A guess you want confirmed: “…, aren't you?”", ex: ["你是外國人吧？"] },
    { t: "還在 + verb", en: "“Still …-ing”.", ex: ["我還在學。"] }
  ],
  roleplay: [
    { npc: "你在找什麼嗎？;nǐ zài zhǎo shénme ma?;Are you looking for something?", expect: [["藥局"], ["找"], ["請問"], ["哪裡"]], hint: "請問附近有沒有藥局？;qǐngwèn fùjìn yǒu méiyǒu yàojú?;Is there a pharmacy near here?", ok: "有，從這裡直走，再右轉。;yǒu, cóng zhèlǐ zhí zǒu, zài yòu zhuǎn.;Yes — straight on from here, then turn right." },
    { npc: "你聽懂了嗎？;nǐ tīng dǒng le ma?;Did you understand?", expect: [["懂"], ["再說"], ["對嗎"]], hint: "懂了，直走再右轉，對嗎？;dǒng le, zhí zǒu zài yòu zhuǎn, duì ma?;Yes — straight on, then right, is that right?", ok: "對！;duì!;That's right!" },
    { npc: "你的中文說得很好！;nǐ de zhōngwén shuō de hěn hǎo!;Your Chinese is really good!", expect: [["哪裡"], ["謝謝"], ["學"]], hint: "哪裡哪裡，我還在學。;nǎlǐ nǎlǐ, wǒ hái zài xué.;Oh, not really — I'm still learning.", ok: "加油喔！;jiāyóu o!;Keep it up!" }
  ]
},
{
  id: 1007, track: "tw", num: 7, zh: "搭計程車", py: "dā jìchéngchē", en: "Taking a taxi",
  goal: "Give a destination, chat with the driver, pay and ask for a receipt.",
  dialogue: [
    ["大衛", "你好，麻煩到松山機場。", "nǐ hǎo, máfan dào Sōngshān jīchǎng.", "Hello — Songshan Airport, please."],
    ["司機", "好。請繫好安全帶喔。", "hǎo. qǐng jì hǎo ānquándài o.", "OK. Please fasten your seat belt."],
    ["大衛", "請問從這裡過去大概要多久？", "qǐngwèn cóng zhèlǐ guòqù dàgài yào duō jiǔ?", "Roughly how long will it take from here?"],
    ["司機", "現在是下班時間，比較塞車，可能要二十幾分鐘。", "xiànzài shì xiàbān shíjiān, bǐjiào sāichē, kěnéng yào èrshí jǐ fēnzhōng.", "It's rush hour, so the traffic's heavier — maybe twenty-odd minutes."],
    ["大衛", "沒關係，我不趕時間。", "méi guānxi, wǒ bù gǎn shíjiān.", "That's fine, I'm not in a hurry."],
    ["司機", "你從哪裡來的？來台灣玩嗎？", "nǐ cóng nǎlǐ lái de? lái Táiwān wán ma?", "Where are you from? Here on holiday?"],
    ["大衛", "我從英國來，來看朋友，順便學中文。", "wǒ cóng Yīngguó lái, lái kàn péngyǒu, shùnbiàn xué zhōngwén.", "I'm from the UK — visiting friends, and learning Chinese while I'm here."],
    ["司機", "歡迎歡迎！好，到了，一共兩百八十元。", "huānyíng huānyíng! hǎo, dào le, yígòng liǎngbǎi bāshí yuán.", "Welcome! Right, here we are — 280 dollars altogether."],
    ["大衛", "給你三百，不用找了。可以給我收據嗎？", "gěi nǐ sānbǎi, bú yòng zhǎo le. kěyǐ gěi wǒ shōujù ma?", "Here's 300 — keep the change. Could I have a receipt?"],
    ["司機", "好，收據給你，東西別忘了拿喔！", "hǎo, shōujù gěi nǐ, dōngxi bié wàng le ná o!", "Sure, here's your receipt — don't forget your things!"]
  ],
  vocab: [
    "計程車|jìchéngchē|taxi|",
    "麻煩|máfan|(polite) please; to trouble someone|",
    "機場|jīchǎng|airport|",
    "司機|sījī|driver|",
    "繫|jì|to fasten|",
    "安全帶|ānquándài|seat belt|",
    "下班|xiàbān|to finish work|下班時間 = evening rush hour.",
    "塞車|sāichē|traffic jam; heavy traffic|",
    "趕時間|gǎn shíjiān|to be in a hurry|",
    "順便|shùnbiàn|while you're at it|",
    "到了|dào le|we've arrived|",
    "找|zhǎo|to give change|不用找了 = keep the change.",
    "收據|shōujù|receipt|",
    "拿|ná|to take, pick up|"
  ],
  tw: [
    "小黃|xiǎohuáng|taxi (“little yellow”)|Taiwanese taxis are yellow.",
    "叫車|jiào chē|call a taxi (app or phone)|",
    "跳錶|tiàobiǎo|run the meter|",
    "靠邊停|kàobiān tíng|pull over|",
    "前面停就好|qiánmiàn tíng jiù hǎo|just stop up ahead|",
    "夜間加成|yèjiān jiāchéng|night surcharge|"
  ],
  sentences: [
    "麻煩|到|松山|機場|。;máfan dào Sōngshān jīchǎng.;Songshan Airport, please.",
    "請|繫好|安全帶|。;qǐng jì hǎo ānquándài.;Please fasten your seat belt.",
    "大概|要|多久|？;dàgài yào duō jiǔ?;Roughly how long will it take?",
    "現在|比較|塞車|。;xiànzài bǐjiào sāichē.;The traffic's heavier now.",
    "我|不|趕|時間|。;wǒ bù gǎn shíjiān.;I'm not in a hurry.",
    "不用|找|了|。;bú yòng zhǎo le.;Keep the change.",
    "可以|給|我|收據|嗎|？;kěyǐ gěi wǒ shōujù ma?;Could I have a receipt?",
    "*司機|大哥|，|前面|停|就好|。;sījī dàgē, qiánmiàn tíng jiù hǎo.;Just stop up ahead, thanks.",
    "*我|叫|了|一|台|小黃|。;wǒ jiào le yì tái xiǎohuáng.;I've called a taxi."
  ],
  grammar: [
    { t: "麻煩 + place / verb", en: "A polite way to ask for something: 麻煩到機場 = to the airport, please.", ex: ["麻煩到松山機場。"] },
    { t: "從…來的", en: "Where someone comes from; 是…的 stresses the detail.", ex: ["你從哪裡來的？"] },
    { t: "順便", en: "“While I'm at it”.", ex: ["來看朋友，順便學中文。"] },
    { t: "不用…了", en: "“No need to … (any more)”.", ex: ["不用找了。"] }
  ],
  roleplay: [
    { npc: "你好，要去哪裡？;nǐ hǎo, yào qù nǎlǐ?;Hello — where to?", expect: [["到"], ["去"], ["麻煩"]], hint: "麻煩到台北車站。;máfan dào Táiběi chēzhàn.;Taipei Main Station, please.", ok: "好，請繫好安全帶。;hǎo, qǐng jì hǎo ānquándài.;OK, please fasten your seat belt." },
    { npc: "你趕時間嗎？;nǐ gǎn shíjiān ma?;Are you in a hurry?", expect: [["趕"], ["不"]], hint: "不趕，慢慢開就好。;bù gǎn, mànmàn kāi jiù hǎo.;No hurry — take your time.", ok: "好。;hǎo.;OK." },
    { npc: "到了，一共兩百元。;dào le, yígòng liǎngbǎi yuán.;Here we are — 200 dollars.", expect: [["給"], ["收據"], ["謝謝"], ["好"]], hint: "好，給你。可以給我收據嗎？;hǎo, gěi nǐ. kěyǐ gěi wǒ shōujù ma?;Here you are. Could I have a receipt?", ok: "收據給你，謝謝！;shōujù gěi nǐ, xièxie!;Here's your receipt, thanks!" }
  ]
},
{
  id: 1008, track: "tw", num: 8, zh: "看醫生", py: "kàn yīshēng", en: "At the clinic",
  goal: "Register at a clinic, describe symptoms, and understand how to take medicine.",
  dialogue: [
    ["護士", "你好，請問是初診嗎？", "nǐ hǎo, qǐngwèn shì chūzhěn ma?", "Hello — is this your first visit?"],
    ["大衛", "對，我第一次來。", "duì, wǒ dì yī cì lái.", "Yes, it's my first time."],
    ["護士", "請給我健保卡或護照，先填這張表。", "qǐng gěi wǒ jiànbǎokǎ huò hùzhào, xiān tián zhè zhāng biǎo.", "Please give me your health card or passport, and fill in this form first."],
    ["大衛", "好，填好了。", "hǎo, tián hǎo le.", "OK, done."],
    ["醫生", "你哪裡不舒服？", "nǐ nǎlǐ bù shūfú?", "What seems to be the trouble?"],
    ["大衛", "我昨天開始咳嗽，喉嚨很痛，還有一點流鼻水。", "wǒ zuótiān kāishǐ késòu, hóulóng hěn tòng, hái yǒu yìdiǎn liú bíshuǐ.", "I started coughing yesterday, my throat's very sore, and I've got a bit of a runny nose."],
    ["醫生", "有沒有發燒？", "yǒu méiyǒu fāshāo?", "Any temperature?"],
    ["大衛", "好像沒有。", "hǎoxiàng méiyǒu.", "I don't think so."],
    ["醫生", "我看一下……喉嚨有點發炎。我開三天的藥給你，一天吃三次，飯後吃。", "wǒ kàn yíxià…… hóulóng yǒudiǎn fāyán. wǒ kāi sān tiān de yào gěi nǐ, yì tiān chī sān cì, fàn hòu chī.", "Let me have a look… your throat's a little inflamed. I'll give you three days of medicine — three times a day, after meals."],
    ["大衛", "需要打針嗎？", "xūyào dǎzhēn ma?", "Do I need an injection?"],
    ["醫生", "不用。多喝溫水，早點睡，三天後如果還沒好，再回來看。", "bú yòng. duō hē wēnshuǐ, zǎo diǎn shuì, sān tiān hòu rúguǒ hái méi hǎo, zài huílái kàn.", "No. Drink plenty of warm water, get an early night, and if you're not better in three days, come back."],
    ["大衛", "好，謝謝醫生。", "hǎo, xièxie yīshēng.", "OK, thank you, doctor."]
  ],
  vocab: [
    "護士|hùshì|nurse|",
    "初診|chūzhěn|first visit (to a clinic)|",
    "健保卡|jiànbǎokǎ|health insurance card|",
    "護照|hùzhào|passport|",
    "填|tián|to fill in|",
    "表|biǎo|form|",
    "咳嗽|késòu|to cough|",
    "流鼻水|liú bíshuǐ|runny nose|Taiwan word; mainland China says 流鼻涕.",
    "發炎|fāyán|inflamed|",
    "開藥|kāi yào|to prescribe medicine|",
    "飯後|fàn hòu|after meals|",
    "打針|dǎzhēn|to have an injection|",
    "溫水|wēnshuǐ|warm water|",
    "早點|zǎo diǎn|a bit earlier|"
  ],
  tw: [
    "掛號費|guàhàofèi|registration fee|",
    "部分負擔|bùfèn fùdān|co-payment|With NHI a clinic visit usually costs only a few hundred dollars.",
    "藥袋|yàodài|medicine envelope|The instructions are printed on the bag.",
    "看診號碼|kànzhěn hàomǎ|consultation number|Watch the screen for your number.",
    "喉嚨沙啞|hóulóng shāyǎ|hoarse voice|",
    "多喝溫水|duō hē wēnshuǐ|drink warm water|Taiwanese advice for almost any illness!"
  ],
  sentences: [
    "請問|是|初診|嗎|？;qǐngwèn shì chūzhěn ma?;Is this your first visit?",
    "先|填|這|張|表|。;xiān tián zhè zhāng biǎo.;Fill in this form first.",
    "你|哪裡|不|舒服|？;nǐ nǎlǐ bù shūfú?;What seems to be the trouble?",
    "我|昨天|開始|咳嗽|。;wǒ zuótiān kāishǐ késòu.;I started coughing yesterday.",
    "有沒有|發燒|？;yǒu méiyǒu fāshāo?;Any temperature?",
    "一|天|吃|三|次|，|飯後|吃|。;yì tiān chī sān cì, fàn hòu chī.;Three times a day, after meals.",
    "如果|還|沒|好|，|再|回來|看|。;rúguǒ hái méi hǎo, zài huílái kàn.;If you're not better, come back.",
    "*我|要|掛號|。;wǒ yào guàhào.;I'd like to register to see the doctor.",
    "*藥|一|天|吃|幾|次|？;yào yì tiān chī jǐ cì?;How many times a day do I take the medicine?"
  ],
  grammar: [
    { t: "開始 + verb", en: "“Start …-ing”.", ex: ["我昨天開始咳嗽。"] },
    { t: "還有一點…", en: "“And a bit of … too”.", ex: ["還有一點流鼻水。"] },
    { t: "Time period + 吃 + number + 次", en: "How often: 一天吃三次 = three times a day.", ex: ["一天吃三次，飯後吃。"] },
    { t: "還沒 + verb / adjective", en: "“Not … yet”: 還沒好 = not better yet.", ex: ["三天後如果還沒好，再回來看。"] }
  ],
  roleplay: [
    { npc: "你哪裡不舒服？;nǐ nǎlǐ bù shūfú?;What seems to be the trouble?", expect: [["痛"], ["咳嗽"], ["不舒服"], ["發燒"], ["鼻水"]], hint: "我喉嚨很痛，還有點咳嗽。;wǒ hóulóng hěn tòng, hái yǒu diǎn késòu.;My throat's sore and I've got a bit of a cough.", ok: "我看一下。;wǒ kàn yíxià.;Let me have a look." },
    { npc: "什麼時候開始的？;shénme shíhòu kāishǐ de?;When did it start?", expect: [["昨天"], ["前天"], ["開始"], ["天"], ["早上"], ["晚上"]], hint: "昨天開始的。;zuótiān kāishǐ de.;It started yesterday.", ok: "好，我開藥給你。;hǎo, wǒ kāi yào gěi nǐ.;OK, I'll give you some medicine." },
    { npc: "藥一天吃三次，記得嗎？;yào yì tiān chī sān cì, jìde ma?;Three times a day — got that?", expect: [["記得"], ["三次"], ["好"], ["知道"]], hint: "記得，一天三次，飯後吃。;jìde, yì tiān sān cì, fàn hòu chī.;Yes — three times a day, after meals.", ok: "很好，多喝溫水喔！;hěn hǎo, duō hē wēnshuǐ o!;Good — drink plenty of warm water!" }
  ]
},
{
  id: 1009, track: "tw", num: 9, zh: "在郵局寄包裹", py: "zài yóujú jì bāoguǒ", en: "Posting a parcel",
  goal: "Send a parcel home: contents, airmail or sea mail, how long, and filling in the form.",
  dialogue: [
    ["大衛", "你好，我想寄這個包裹到英國。", "nǐ hǎo, wǒ xiǎng jì zhège bāoguǒ dào Yīngguó.", "Hello, I'd like to send this parcel to the UK."],
    ["職員", "裡面是什麼東西？", "lǐmiàn shì shénme dōngxi?", "What's inside?"],
    ["大衛", "是茶葉和一些衣服，送給家人的。", "shì cháyè hé yìxiē yīfú, sòng gěi jiārén de.", "Tea leaves and some clothes — presents for my family."],
    ["職員", "要寄航空還是海運？航空比較快，海運比較便宜。", "yào jì hángkōng háishì hǎiyùn? hángkōng bǐjiào kuài, hǎiyùn bǐjiào piányí.", "Airmail or sea mail? Air is quicker, sea is cheaper."],
    ["大衛", "航空大概幾天會到？", "hángkōng dàgài jǐ tiān huì dào?", "Roughly how many days for airmail?"],
    ["職員", "大概一到兩個星期。我先秤一下……兩公斤。", "dàgài yí dào liǎng ge xīngqí. wǒ xiān chèng yíxià…… liǎng gōngjīn.", "About one to two weeks. Let me weigh it first… two kilos."],
    ["大衛", "那寄航空好了。", "nà jì hángkōng hǎo le.", "Airmail, then."],
    ["職員", "好，請填這張單子，寫收件人的姓名、地址和電話。", "hǎo, qǐng tián zhè zhāng dānzi, xiě shōujiànrén de xìngmíng, dìzhǐ hé diànhuà.", "OK, please fill in this form — the recipient's name, address and phone number."],
    ["大衛", "地址要寫英文嗎？", "dìzhǐ yào xiě Yīngwén ma?", "Should I write the address in English?"],
    ["職員", "對，寫英文就可以。填好以後給我，我算一下運費。", "duì, xiě Yīngwén jiù kěyǐ. tián hǎo yǐhòu gěi wǒ, wǒ suàn yíxià yùnfèi.", "Yes, English is fine. Give it to me when you're done and I'll work out the postage."]
  ],
  vocab: [
    "郵局|yóujú|post office|",
    "寄|jì|to send, post|",
    "包裹|bāoguǒ|parcel|",
    "職員|zhíyuán|clerk|",
    "裡面|lǐmiàn|inside|",
    "茶葉|cháyè|tea leaves|",
    "家人|jiārén|family|",
    "航空|hángkōng|airmail|",
    "海運|hǎiyùn|sea mail|",
    "秤|chèng|to weigh|",
    "公斤|gōngjīn|kilogram|",
    "單子|dānzi|form, slip|",
    "收件人|shōujiànrén|recipient|",
    "姓名|xìngmíng|full name|",
    "地址|dìzhǐ|address|",
    "運費|yùnfèi|postage|",
    "算|suàn|to calculate|"
  ],
  tw: [
    "掛號信|guàhàoxìn|registered letter|",
    "寄件人|jìjiànrén|sender|",
    "超商取貨|chāoshāng qǔhuò|collect at a convenience store|Online orders are often collected at 7-Eleven.",
    "宅配|zháipèi|home delivery|",
    "郵遞區號|yóudì qūhào|postcode|",
    "抽號碼牌|chōu hàomǎpái|take a queue number|"
  ],
  sentences: [
    "我|想|寄|這|個|包裹|到|英國|。;wǒ xiǎng jì zhège bāoguǒ dào Yīngguó.;I'd like to send this parcel to the UK.",
    "裡面|是|什麼|東西|？;lǐmiàn shì shénme dōngxi?;What's inside?",
    "要|寄|航空|還是|海運|？;yào jì hángkōng háishì hǎiyùn?;Airmail or sea mail?",
    "航空|比較|快|，|海運|比較|便宜|。;hángkōng bǐjiào kuài, hǎiyùn bǐjiào piányí.;Air is quicker, sea is cheaper.",
    "大概|幾|天|會|到|？;dàgài jǐ tiān huì dào?;Roughly how many days will it take?",
    "請|填|這|張|單子|。;qǐng tián zhè zhāng dānzi.;Please fill in this form.",
    "地址|要|寫|英文|嗎|？;dìzhǐ yào xiě Yīngwén ma?;Should I write the address in English?",
    "*我|要|寄|掛號信|。;wǒ yào jì guàhàoxìn.;I'd like to send a registered letter.",
    "*我|的|包裹|在|超商|取貨|。;wǒ de bāoguǒ zài chāoshāng qǔhuò.;I'm collecting my parcel at the convenience store."
  ],
  grammar: [
    { t: "寄 + thing + 到 + place", en: "Send something to somewhere.", ex: ["我想寄這個包裹到英國。"] },
    { t: "A 比較…，B 比較…", en: "Compare two options.", ex: ["航空比較快，海運比較便宜。"] },
    { t: "…好了", en: "Making a decision: “… then (I'll do that)”.", ex: ["那寄航空好了。"] },
    { t: "是…的", en: "Explains purpose: 送給家人的 = (they're) for my family.", ex: ["是茶葉和一些衣服，送給家人的。"] }
  ],
  roleplay: [
    { npc: "你要寄什麼？;nǐ yào jì shénme?;What would you like to send?", expect: [["寄"], ["包裹"], ["信"]], hint: "我想寄一個包裹到英國。;wǒ xiǎng jì yí ge bāoguǒ dào Yīngguó.;A parcel to the UK, please.", ok: "好，裡面是什麼？;hǎo, lǐmiàn shì shénme?;OK, what's inside?" },
    { npc: "要寄航空還是海運？;yào jì hángkōng háishì hǎiyùn?;Airmail or sea mail?", expect: [["航空"], ["海運"]], hint: "航空，比較快。;hángkōng, bǐjiào kuài.;Airmail — it's quicker.", ok: "好，請填這張單子。;hǎo, qǐng tián zhè zhāng dānzi.;OK, please fill in this form." },
    { npc: "地址寫好了嗎？;dìzhǐ xiě hǎo le ma?;Have you written the address?", expect: [["好了"], ["寫好"], ["還沒"], ["好"]], hint: "寫好了，給你。;xiě hǎo le, gěi nǐ.;Done — here you are.", ok: "謝謝，我算一下運費。;xièxie, wǒ suàn yíxià yùnfèi.;Thanks, I'll work out the postage." }
  ]
},
{
  id: 1010, track: "tw", num: 10, zh: "交新朋友", py: "jiāo xīn péngyǒu", en: "Making a new friend",
  goal: "Small talk with a local: where you're from, how long you've been here, and swapping LINE.",
  dialogue: [
    ["小美", "你好，我叫小美。你是第一次來台灣嗎？", "nǐ hǎo, wǒ jiào Xiǎoměi. nǐ shì dì yī cì lái Táiwān ma?", "Hi, I'm Xiaomei. Is this your first time in Taiwan?"],
    ["大衛", "不是，這是第二次了。我叫大衛，從倫敦來的。", "bú shì, zhè shì dì èr cì le. wǒ jiào Dàwèi, cóng Lúndūn lái de.", "No, it's my second time. I'm David, from London."],
    ["小美", "你來台灣多久了？", "nǐ lái Táiwān duō jiǔ le?", "How long have you been in Taiwan?"],
    ["大衛", "快一個月了。", "kuài yí ge yuè le.", "Nearly a month."],
    ["小美", "你最喜歡台灣的什麼？", "nǐ zuì xǐhuān Táiwān de shénme?", "What do you like most about Taiwan?"],
    ["大衛", "我最喜歡這裡的小吃，還有人很友善。", "wǒ zuì xǐhuān zhèlǐ de xiǎochī, hái yǒu rén hěn yǒushàn.", "The street food most of all — and people are so friendly."],
    ["小美", "你的中文怎麼這麼好？在哪裡學的？", "nǐ de zhōngwén zěnme zhème hǎo? zài nǎlǐ xué de?", "How is your Chinese so good? Where did you learn it?"],
    ["大衛", "我在倫敦跟一位台灣老師學的，每個星期上一次課。", "wǒ zài Lúndūn gēn yí wèi Táiwān lǎoshī xué de, měi ge xīngqí shàng yí cì kè.", "In London, from a Taiwanese teacher — one lesson a week."],
    ["小美", "好厲害！我們加個LINE吧，有空可以一起去爬山。", "hǎo lìhài! wǒmen jiā ge LINE ba, yǒu kòng kěyǐ yìqǐ qù páshān.", "Impressive! Let's add each other on LINE — when you're free we can go hiking."],
    ["大衛", "好啊！我掃你的QR code。", "hǎo a! wǒ sǎo nǐ de QR code.", "Sure! I'll scan your QR code."],
    ["小美", "那我們再約時間！", "nà wǒmen zài yuē shíjiān!", "Let's fix a time, then!"]
  ],
  vocab: [
    "交朋友|jiāo péngyǒu|to make friends|",
    "第一次|dì yī cì|the first time|",
    "從…來|cóng… lái|to come from|",
    "多久|duō jiǔ|how long|",
    "快…了|kuài… le|nearly|",
    "友善|yǒushàn|friendly|",
    "這麼|zhème|so (this much)|",
    "位|wèi|(polite measure word for people)|",
    "加LINE|jiā LINE|to add someone on LINE|",
    "有空|yǒu kòng|to be free|",
    "爬山|páshān|to go hiking|Taipei has trails a short MRT ride away.",
    "掃|sǎo|to scan|",
    "約|yuē|to arrange to meet|"
  ],
  tw: [
    "你吃飽了嗎？|nǐ chī bǎo le ma?|have you eaten? (greeting)|Older people often greet you this way.",
    "真的假的？|zhēn de jiǎ de?|really? no way!|",
    "超好吃|chāo hǎochī|super tasty|超 = super, used everywhere.",
    "改天|gǎitiān|another day|",
    "下次見|xià cì jiàn|see you next time|",
    "揪團|jiū tuán|get a group together (for an outing)|Taiwan slang."
  ],
  sentences: [
    "你|是|第一次|來|台灣|嗎|？;nǐ shì dì yī cì lái Táiwān ma?;Is this your first time in Taiwan?",
    "我|是|從|倫敦|來|的|。;wǒ shì cóng Lúndūn lái de.;I'm from London.",
    "你|來|台灣|多久|了|？;nǐ lái Táiwān duō jiǔ le?;How long have you been in Taiwan?",
    "快|一|個|月|了|。;kuài yí ge yuè le.;Nearly a month.",
    "你|最|喜歡|台灣|的|什麼|？;nǐ zuì xǐhuān Táiwān de shénme?;What do you like most about Taiwan?",
    "我們|加|個|LINE|吧|！;wǒmen jiā ge LINE ba!;Let's add each other on LINE!",
    "有空|可以|一起|去|爬山|。;yǒu kòng kěyǐ yìqǐ qù páshān.;When we're free we can go hiking together.",
    "*真的假的|？|好|厲害|！;zhēn de jiǎ de? hǎo lìhài!;No way! That's amazing!",
    "*那|我們|改天|再|約|！;nà wǒmen gǎitiān zài yuē!;Let's arrange another day, then!"
  ],
  grammar: [
    { t: "是…的", en: "Gives details about a past event (where, how, when).", ex: ["我是從倫敦來的。", "在哪裡學的？"] },
    { t: "Duration + 了", en: "How long so far: 多久了？ — 快一個月了.", ex: ["你來台灣多久了？", "快一個月了。"] },
    { t: "怎麼這麼 + adjective", en: "“How come it's so …!” — surprise or a compliment.", ex: ["你的中文怎麼這麼好？"] },
    { t: "Verb + 個 + object + 吧", en: "A casual, light suggestion.", ex: ["我們加個LINE吧。"] }
  ],
  roleplay: [
    { npc: "你是從哪裡來的？;nǐ shì cóng nǎlǐ lái de?;Where are you from?", expect: [["從"], ["來"], ["英國"], ["倫敦"]], hint: "我是從英國來的。;wǒ shì cóng Yīngguó lái de.;I'm from the UK.", ok: "歡迎你！;huānyíng nǐ!;Welcome!" },
    { npc: "你來台灣多久了？;nǐ lái Táiwān duō jiǔ le?;How long have you been in Taiwan?", expect: [["了"], ["天"], ["月"], ["年"], ["星期"]], hint: "快一個月了。;kuài yí ge yuè le.;Nearly a month.", ok: "時間過得好快！;shíjiān guò de hǎo kuài!;Time flies!" },
    { npc: "我們加個LINE吧！;wǒmen jiā ge LINE ba!;Let's add each other on LINE!", expect: [["好"], ["加"], ["掃"]], hint: "好啊！我掃你的QR code。;hǎo a! wǒ sǎo nǐ de QR code.;Sure! I'll scan your QR code.", ok: "太好了，改天一起去爬山！;tài hǎo le, gǎitiān yìqǐ qù páshān!;Great — let's go hiking some time!" }
  ]
}
);
