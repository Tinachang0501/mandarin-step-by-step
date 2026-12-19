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
    { npc: "歡迎光臨！需要加熱嗎？;huānyíng guānglín! xūyào jiārè ma?;Welcome! Shall I heat that up?", expect: [["要"], ["加熱"], ["不用"], ["好"], ["麻煩"]], hint: "要，麻煩你。;yào, máfan nǐ.;Yes, please.", ok: "好的。;hǎo de.;Right.",
      reacts: [
        { if: [["不用"], ["不要"], ["不需要"], ["不必"]], say: "好的，那不加熱喔。;hǎo de, nà bù jiārè o.;Sure, I won't heat it then." },
        { if: [["要"], ["加熱"], ["好"], ["麻煩"]], say: "好，請稍等一下喔。;hǎo, qǐng shāo děng yíxià o.;OK, just a moment." }
      ],
      qa: [
        { if: [["多久"], ["幾分鐘"], ["要等"]], say: "大概一分鐘就好了。;dàgài yì fēnzhōng jiù hǎo le.;It only takes about a minute." },
        { if: [["筷子"], ["湯匙"], ["叉子"], ["餐具"]], say: "好，餐具我放在這裡喔。;hǎo, cānjù wǒ fàng zài zhèlǐ o.;Sure, I'll leave the cutlery here." },
        { if: [["多少錢"], ["多少"]], say: "價錢在螢幕上，請看一下。;jiàqián zài yíngmù shàng, qǐng kàn yíxià.;The price is on the screen — take a look." }
      ] },
    { npc: "需要袋子嗎？;xūyào dàizi ma?;Do you need a bag?", expect: [["不用"], ["要"], ["需要"]], hint: "不用，謝謝。;bú yòng, xièxie.;No thanks.", ok: "好的。;hǎo de.;OK.",
      reacts: [
        { if: [["不用"], ["不要"], ["不需要"]], say: "好的，那直接給你喔。;hǎo de, nà zhíjiē gěi nǐ o.;Sure, here it is, then." },
        { if: [["要"], ["需要"], ["一個"]], say: "好，袋子要另外收費喔。;hǎo, dàizi yào lìngwài shōufèi o.;OK, bags cost a little extra." }
      ],
      qa: [
        { if: [["多少錢"], ["多少"], ["要錢"], ["收費"]], say: "很便宜，一兩塊錢而已。;hěn piányí, yì liǎng kuài qián éryǐ.;Very cheap — just a dollar or two." },
        { if: [["一起"]], say: "可以，我幫你放在一起。;kěyǐ, wǒ bāng nǐ fàng zài yìqǐ.;Sure, I'll put them together." }
      ] },
    { npc: "有載具嗎？;yǒu zàijù ma?;Do you have an e-receipt barcode?", expect: [["沒有"], ["有"], ["紙本"]], hint: "沒有，給我紙本發票就好。;méiyǒu, gěi wǒ zhǐběn fāpiào jiù hǎo.;No — a paper receipt is fine.", ok: "好，謝謝。;hǎo, xièxie.;OK, thanks.",
      reacts: [
        { if: [["沒有"], ["沒"], ["紙本"], ["不用"]], say: "好，那給你紙本發票。;hǎo, nà gěi nǐ zhǐběn fāpiào.;OK, here's a paper receipt then." },
        { if: [["有"]], say: "好，條碼給我掃一下。;hǎo, tiáomǎ gěi wǒ sǎo yíxià.;OK, let me scan your barcode." }
      ],
      qa: [
        { if: [["對獎"], ["中獎"]], say: "發票可以對獎喔，祝你中獎！;fāpiào kěyǐ duìjiǎng o, zhù nǐ zhòngjiǎng!;Receipts go into a lottery — good luck!" },
        { if: [["怎麼"], ["申請"]], say: "可以上網申請，很方便。;kěyǐ shàngwǎng shēnqǐng, hěn fāngbiàn.;You can apply online — it's easy." },
        { if: [["什麼是"], ["載具是"], ["什麼"]], say: "就是手機條碼，發票會存在手機裡。;jiù shì shǒujī tiáomǎ, fāpiào huì cún zài shǒujī lǐ.;It's a phone barcode — the receipt is saved on your phone." }
      ] },
    { npc: "要怎麼付？;yào zěnme fù?;How would you like to pay?", expect: [["悠遊卡"], ["現金"], ["刷卡"], ["付"], ["手機"]], hint: "用悠遊卡。;yòng yōuyóukǎ.;By EasyCard.", ok: "好，謝謝光臨！;hǎo, xièxie guānglín!;OK, thanks for coming!",
      reacts: [
        { if: [["現金"]], say: "好，這是找你的錢，謝謝光臨！;hǎo, zhè shì zhǎo nǐ de qián, xièxie guānglín!;OK, here's your change. Thanks for coming!" },
        { if: [["刷卡"], ["信用卡"]], say: "好，請插卡或感應。;hǎo, qǐng chā kǎ huò gǎnyìng.;OK, insert or tap your card, please." },
        { if: [["手機"]], say: "好，請打開付款畫面。;hǎo, qǐng dǎkāi fùkuǎn huàmiàn.;OK, please open your payment screen." },
        { if: [["悠遊卡"]], say: "請在這裡感應。謝謝光臨！;qǐng zài zhèlǐ gǎnyìng. xièxie guānglín!;Please tap here. Thanks for coming!" }
      ],
      qa: [
        { if: [["加值"]], say: "可以，櫃檯就能幫你加值。;kěyǐ, guìtái jiù néng bāng nǐ jiāzhí.;Yes, I can top it up for you here." },
        { if: [["多少錢"], ["多少"]], say: "金額在螢幕上喔。;jīn'é zài yíngmù shàng o.;The total's on the screen." },
        { if: [["可以"]], say: "可以啊，都可以用。;kěyǐ a, dōu kěyǐ yòng.;Sure, any of those works." }
      ] }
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
    { npc: "你好，要點什麼？;nǐ hǎo, yào diǎn shénme?;Hi, what can I get you?", expect: [["要"], ["杯"]], hint: "我要一杯珍珠奶茶。;wǒ yào yì bēi zhēnzhū nǎichá.;A bubble milk tea, please.", ok: "好的！;hǎo de!;Sure!",
      reacts: [
        { if: [["珍珠奶茶"], ["珍奶"]], say: "珍奶是我們的招牌喔！;zhēnnǎi shì wǒmen de zhāopái o!;Bubble tea is our signature drink!" },
        { if: [["綠茶"], ["紅茶"], ["烏龍"]], say: "好的，我們的茶很香喔！;hǎo de, wǒmen de chá hěn xiāng o!;Sure — our tea is lovely and fragrant!" }
      ],
      qa: [
        { if: [["推薦"], ["什麼好喝"], ["哪一種"], ["你呢"]], say: "我推薦珍珠奶茶，最受歡迎！;wǒ tuījiàn zhēnzhū nǎichá, zuì shòu huānyíng!;I'd recommend bubble milk tea — it's our most popular!" },
        { if: [["珍", "多少"]], say: "珍奶一杯五十五元。;zhēnnǎi yì bēi wǔshíwǔ yuán.;A bubble tea is 55 dollars." },
        { if: [["多少錢"], ["多少"]], say: "價錢都寫在菜單上喔。;jiàqián dōu xiě zài càidān shàng o.;The prices are all on the menu." },
        { if: [["有沒有"], ["有"]], say: "你看一下菜單，上面都有寫喔。;nǐ kàn yíxià càidān, shàngmiàn dōu yǒu xiě o.;Have a look at the menu — it's all listed." }
      ] },
    { npc: "甜度冰塊呢？;tiándù bīngkuài ne?;Sugar and ice?", expect: [["糖"], ["冰"]], hint: "半糖少冰。;bàn táng shǎo bīng.;Half sugar, less ice.", ok: "沒問題！;méi wèntí!;No problem!",
      reacts: [
        { if: [["無糖"], ["不要糖"], ["沒有糖"]], say: "無糖，很健康喔！;wú táng, hěn jiànkāng o!;No sugar — very healthy!" },
        { if: [["去冰"], ["不要冰"], ["溫"], ["熱"]], say: "好，不加冰塊喔。;hǎo, bù jiā bīngkuài o.;OK, no ice then." },
        { if: [["全糖"]], say: "全糖比較甜喔！;quán táng bǐjiào tián o!;Full sugar is quite sweet!" },
        { if: [["半糖"], ["微糖"]], say: "好，這樣甜度剛剛好！;hǎo, zhèyàng tiándù gānggāng hǎo!;OK, that's just the right sweetness!" }
      ],
      qa: [
        { if: [["微糖"]], say: "微糖大概是三分糖。;wéi táng dàgài shì sān fēn táng.;Light sugar is roughly thirty percent." },
        { if: [["熱"], ["溫"]], say: "可以做熱的喔。;kěyǐ zuò rè de o.;We can make it hot." },
        { if: [["推薦"], ["哪一種"], ["你呢"]], say: "我推薦半糖，不會太甜。;wǒ tuījiàn bàn táng, bú huì tài tián.;I'd go for half sugar — not too sweet." }
      ] },
    { npc: "內用還是外帶？;nèiyòng háishì wàidài?;For here or to take away?", expect: [["內用"], ["外帶"]], hint: "外帶，謝謝。;wàidài, xièxie.;Takeaway, thanks.", ok: "好，五十五元。;hǎo, wǔshíwǔ yuán.;OK, that's 55 dollars.",
      reacts: [
        { if: [["內用"]], say: "好，五十五元，好了叫你。;hǎo, wǔshíwǔ yuán, hǎo le jiào nǐ.;OK, 55 dollars. I'll call you when it's ready." },
        { if: [["外帶"]], say: "好，五十五元，請稍等喔。;hǎo, wǔshíwǔ yuán, qǐng shāo děng o.;OK, 55 dollars — just a moment." }
      ],
      qa: [
        { if: [["刷卡"], ["信用卡"], ["悠遊卡"]], say: "可以用悠遊卡，信用卡不行喔。;kěyǐ yòng yōuyóukǎ, xìnyòngkǎ bù xíng o.;EasyCard's fine, but no credit cards." },
        { if: [["多久"], ["等"]], say: "大概五分鐘喔。;dàgài wǔ fēnzhōng o.;About five minutes." },
        { if: [["吸管"]], say: "吸管在旁邊，請自己拿。;xīguǎn zài pángbiān, qǐng zìjǐ ná.;Straws are just there — help yourself." }
      ] }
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
    { npc: "你要去哪裡？;nǐ yào qù nǎlǐ?;Where are you heading?", expect: [["去"], ["要"]], hint: "我要去台北101。;wǒ yào qù Táiběi yīlíngyī.;I'm going to Taipei 101.", ok: "好，我幫你看一下怎麼坐。;hǎo, wǒ bāng nǐ kàn yíxià zěnme zuò.;OK, let me check the route for you.",
      reacts: [
        { if: [["101"], ["一零一"], ["信義"]], say: "坐紅線就可以到了。;zuò hóng xiàn jiù kěyǐ dào le.;Just take the red line." },
        { if: [["淡水"]], say: "淡水也在紅線上，坐到底就到了。;Dànshuǐ yě zài hóng xiàn shàng, zuò dào dǐ jiù dào le.;Tamsui's on the red line too — ride it to the end." },
        { if: [["動物園"]], say: "動物園要坐棕線喔。;dòngwùyuán yào zuò zōng xiàn o.;For the zoo, take the brown line." },
        { if: [["西門"]], say: "西門坐藍線或綠線都可以。;Xīmén zuò lán xiàn huò lǜ xiàn dōu kěyǐ.;For Ximen, the blue or green line both work." },
        { if: [["車站"]], say: "台北車站很好到，紅線藍線都有。;Táiběi chēzhàn hěn hǎo dào, hóng xiàn lán xiàn dōu yǒu.;Taipei Main Station's easy — the red and blue lines both stop there." }
      ],
      qa: [
        { if: [["幾站"], ["多久"], ["遠"]], say: "要看你從哪裡上車喔。;yào kàn nǐ cóng nǎlǐ shàngchē o.;It depends where you get on." },
        { if: [["換車"], ["轉車"]], say: "看一下地圖，換車的站有標出來。;kàn yíxià dìtú, huàn chē de zhàn yǒu biāo chūlái.;Check the map — interchange stations are marked." },
        { if: [["多少錢"], ["票價"]], say: "要看距離，不會很貴啦。;yào kàn jùlí, bú huì hěn guì la.;It depends on distance — it's not expensive." }
      ] },
    { npc: "你有悠遊卡嗎？;nǐ yǒu yōuyóukǎ ma?;Have you got an EasyCard?", expect: [["有"], ["沒有"]], hint: "有，可是好像沒錢了。;yǒu, kěshì hǎoxiàng méi qián le.;Yes, but I think it's run out.", ok: "好，那我們走吧！;hǎo, nà wǒmen zǒu ba!;Right, let's go!",
      reacts: [
        { if: [["沒錢"], ["沒有錢"], ["不夠"], ["加值"]], say: "那邊可以加值。;nàbiān kěyǐ jiāzhí.;You can top up over there." },
        { if: [["沒有"], ["沒"]], say: "那可以在售票機買單程票。;nà kěyǐ zài shòupiàojī mǎi dānchéngpiào.;Then you can buy a single-journey ticket at the machine." },
        { if: [["有"]], say: "太好了，進站刷卡就可以了。;tài hǎo le, jìn zhàn shuā kǎ jiù kěyǐ le.;Great — just tap in at the gate." }
      ],
      qa: [
        { if: [["公車"]], say: "悠遊卡也可以坐公車喔。;yōuyóukǎ yě kěyǐ zuò gōngchē o.;EasyCard works on buses too." },
        { if: [["哪裡加值"], ["怎麼加值"], ["加值"]], say: "售票機或便利商店都可以加值。;shòupiàojī huò biànlì shāngdiàn dōu kěyǐ jiāzhí.;You can top up at ticket machines or convenience stores." },
        { if: [["哪裡買"], ["買"]], say: "捷運站和便利商店都買得到。;jiéyùn zhàn hé biànlì shāngdiàn dōu mǎi de dào.;MRT stations and convenience stores sell them." },
        { if: [["你有"], ["你呢"]], say: "有啊，我天天都用。;yǒu a, wǒ tiāntiān dōu yòng.;Yes, I use mine every day." }
      ] },
    { npc: "你知道捷運上不能吃東西嗎？;nǐ zhīdào jiéyùn shàng bù néng chī dōngxi ma?;Did you know you can't eat on the MRT?", expect: [["知道"], ["不能"]], hint: "知道，謝謝你提醒我。;zhīdào, xièxie nǐ tíxǐng wǒ.;Yes, thanks for reminding me.", ok: "對啊，要記得喔！;duì a, yào jìde o!;That's right — remember that!",
      reacts: [
        { if: [["不知道"]], say: "現在知道了吧！被抓到會罰錢喔。;xiànzài zhīdào le ba! bèi zhuā dào huì fá qián o.;Now you know! You can get fined." },
        { if: [["謝謝"]], say: "不客氣！;bú kèqì!;You're welcome!" },
        { if: [["知道"], ["不能"]], say: "對，連喝水也不行喔。;duì, lián hē shuǐ yě bù xíng o.;Right — not even drinking water." }
      ],
      qa: [
        { if: [["口香糖"]], say: "口香糖也不行喔。;kǒuxiāngtáng yě bù xíng o.;Chewing gum's not allowed either." },
        { if: [["喝水"], ["喝"]], say: "喝水也不可以喔。;hē shuǐ yě bù kěyǐ o.;Not even water." },
        { if: [["罰"], ["多少錢"]], say: "會罰錢，而且罰得不少喔。;huì fá qián, érqiě fá de bù shǎo o.;You'll be fined — and it's not cheap." },
        { if: [["為什麼"]], say: "因為要保持車廂乾淨。;yīnwèi yào bǎochí chēxiāng gānjìng.;To keep the carriages clean." }
      ] }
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
    { npc: "要吃什麼？;yào chī shénme?;What would you like?", expect: [["要"], ["份"], ["臭豆腐"], ["雞排"]], hint: "我要一份臭豆腐。;wǒ yào yí fèn chòudòufu.;One stinky tofu, please.", ok: "好！;hǎo!;OK!",
      reacts: [
        { if: [["臭豆腐"]], say: "我們的臭豆腐外酥內嫩！;wǒmen de chòudòufu wài sū nèi nèn!;Our stinky tofu is crispy outside and soft inside!" },
        { if: [["雞排"]], say: "好，雞排現炸的，等一下喔！;hǎo, jīpái xiàn zhá de, děng yíxià o!;OK, the chicken's fried fresh — just a moment!" }
      ],
      qa: [
        { if: [["臭嗎"], ["很臭"], ["好臭"]], say: "聞起來臭，吃起來香！;wén qǐlái chòu, chī qǐlái xiāng!;Smells stinky, tastes great!" },
        { if: [["什麼好吃"], ["推薦"], ["招牌"]], say: "我們的招牌是臭豆腐！;wǒmen de zhāopái shì chòudòufu!;Stinky tofu is our speciality!" },
        { if: [["多少錢"], ["多少"]], say: "一份六十塊。;yí fèn liùshí kuài.;Sixty dollars a portion." }
      ] },
    { npc: "要不要辣？;yào bú yào là?;Spicy?", expect: [["辣"], ["不要"], ["要"]], hint: "小辣就好。;xiǎo là jiù hǎo.;Just a little spicy.", ok: "沒問題。;méi wèntí.;No problem.",
      reacts: [
        { if: [["不要"], ["不辣"], ["不能吃辣"], ["不吃辣"]], say: "好，不辣，泡菜多給你一點。;hǎo, bú là, pàocài duō gěi nǐ yìdiǎn.;OK, not spicy — I'll give you extra pickled cabbage." },
        { if: [["大辣"], ["很辣"]], say: "大辣很辣喔，你好勇敢！;dà là hěn là o, nǐ hǎo yǒnggǎn!;Extra spicy is really hot — you're brave!" },
        { if: [["小辣"], ["一點"]], say: "好，辣一點點就好。;hǎo, là yìdiǎndiǎn jiù hǎo.;OK, just a touch of spice." },
        { if: [["要"]], say: "好，幫你加辣！;hǎo, bāng nǐ jiā là!;OK, spicy it is!" }
      ],
      qa: [
        { if: [["辣嗎"], ["會很辣"], ["會不會辣"]], say: "我們的小辣不會很辣啦。;wǒmen de xiǎo là bú huì hěn là la.;Our mild isn't very hot." },
        { if: [["泡菜"]], say: "泡菜是免費的，多吃一點！;pàocài shì miǎnfèi de, duō chī yìdiǎn!;The pickled cabbage is free — have plenty!" },
        { if: [["你呢"], ["你喜歡"], ["你吃"]], say: "我自己都吃中辣！;wǒ zìjǐ dōu chī zhōng là!;I always have medium myself!" }
      ] },
    { npc: "內用還是帶走？;nèiyòng háishì dàizǒu?;Eat here or take away?", expect: [["內用"], ["帶走"], ["外帶"]], hint: "帶走，謝謝。;dàizǒu, xièxie.;Take away, thanks.", ok: "好，六十塊。;hǎo, liùshí kuài.;OK, sixty dollars.",
      reacts: [
        { if: [["內用"]], say: "好，六十塊，位子隨便坐。;hǎo, liùshí kuài, wèizi suíbiàn zuò.;OK, sixty dollars. Sit anywhere you like." },
        { if: [["帶走"], ["外帶"]], say: "好，六十塊，小心燙喔！;hǎo, liùshí kuài, xiǎoxīn tàng o!;OK, sixty dollars. Careful, it's hot!" }
      ],
      qa: [
        { if: [["悠遊卡"], ["刷卡"], ["信用卡"], ["手機"]], say: "不好意思，我們只收現金。;bù hǎoyìsi, wǒmen zhǐ shōu xiànjīn.;Sorry, cash only." },
        { if: [["筷子"], ["叉子"], ["竹籤"], ["餐具"]], say: "餐具在桌上，自己拿喔。;cānjù zài zhuō shàng, zìjǐ ná o.;Cutlery's on the table — help yourself." },
        { if: [["位子"], ["坐"]], say: "後面還有位子喔。;hòumiàn hái yǒu wèizi o.;There are seats at the back." },
        { if: [["多少"]], say: "一共六十塊。;yígòng liùshí kuài.;Sixty dollars altogether." }
      ] }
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
    { npc: "歡迎光臨，請問幾位？;huānyíng guānglín, qǐngwèn jǐ wèi?;Welcome — how many?", expect: [["位"], ["個"], ["人"]], hint: "兩位。;liǎng wèi.;Two.", ok: "這邊請。;zhèbiān qǐng.;This way, please.",
      reacts: [
        { if: [["一位"], ["一個"], ["一人"], ["自己"]], say: "一位，這邊請。;yí wèi, zhèbiān qǐng.;Just one — this way, please." },
        { if: [["兩位"], ["兩個"], ["二"]], say: "兩位，請坐窗邊這桌。;liǎng wèi, qǐng zuò chuāngbiān zhè zhuō.;Two — please take this table by the window." },
        { if: [["三"], ["四"], ["五"], ["六"], ["很多"]], say: "好，我們有大桌，這邊請。;hǎo, wǒmen yǒu dà zhuō, zhèbiān qǐng.;OK, we've got a big table — this way." }
      ],
      qa: [
        { if: [["要等"], ["多久"], ["有位子"]], say: "現在有位子，不用等。;xiànzài yǒu wèizi, bú yòng děng.;We've got tables now — no wait." },
        { if: [["菜單"]], say: "菜單等一下拿給你。;càidān děng yíxià ná gěi nǐ.;I'll bring you a menu in a moment." },
        { if: [["洗手間"], ["廁所"]], say: "洗手間在後面左邊。;xǐshǒujiān zài hòumiàn zuǒbiān.;The toilets are at the back on the left." }
      ] },
    { npc: "有沒有不吃的東西？;yǒu méiyǒu bù chī de dōngxi?;Anything you don't eat?", expect: [["沒有"], ["不吃"], ["都吃"], ["辣"]], hint: "我什麼都吃，只是不太能吃辣。;wǒ shénme dōu chī, zhǐshì bú tài néng chī là.;I eat everything — just not very spicy food.", ok: "好，我知道了。;hǎo, wǒ zhīdào le.;OK, got it.",
      reacts: [
        { if: [["不吃肉"], ["吃素"], ["素食"]], say: "那我請廚師幫你做素的。;nà wǒ qǐng chúshī bāng nǐ zuò sù de.;Then I'll ask the chef to make it vegetarian." },
        { if: [["辣"]], say: "三杯雞不太辣，可以試試看。;sānbēijī bú tài là, kěyǐ shìshìkàn.;Three-cup chicken isn't very spicy — give it a try." },
        { if: [["牛"]], say: "好，那我推薦三杯雞，沒有牛肉。;hǎo, nà wǒ tuījiàn sānbēijī, méiyǒu niúròu.;OK — then try the three-cup chicken. There's no beef." },
        { if: [["海鮮"], ["蝦"]], say: "好，我會跟廚房說不要海鮮。;hǎo, wǒ huì gēn chúfáng shuō bú yào hǎixiān.;OK, I'll tell the kitchen no seafood." },
        { if: [["沒有"], ["都吃"], ["都可以"]], say: "太好了，那我推薦三杯雞！;tài hǎo le, nà wǒ tuījiàn sānbēijī!;Great — then I'd recommend the three-cup chicken!" }
      ],
      qa: [
        { if: [["什麼都"]], say: "什麼都吃最好了！;shénme dōu chī zuì hǎo le!;Eating everything is the best!" },
        { if: [["三杯雞"]], say: "三杯雞是用麻油、醬油和米酒做的。;sānbēijī shì yòng máyóu, jiàngyóu hé mǐjiǔ zuò de.;It's made with sesame oil, soy sauce and rice wine." },
        { if: [["素"]], say: "有，我們有素食的菜。;yǒu, wǒmen yǒu sùshí de cài.;Yes, we have vegetarian dishes." },
        { if: [["英文"]], say: "有英文菜單喔，我拿給你。;yǒu yīngwén càidān o, wǒ ná gěi nǐ.;We've got an English menu — I'll fetch it." },
        { if: [["推薦"], ["好吃"], ["招牌"]], say: "我們的招牌是三杯雞喔！;wǒmen de zhāopái shì sānbēijī o!;Our signature dish is three-cup chicken!" }
      ] },
    { npc: "還需要什麼嗎？;hái xūyào shénme ma?;Anything else?", expect: [["不用"], ["買單"], ["要"], ["再"]], hint: "不用了，我們要買單。;bú yòng le, wǒmen yào mǎidān.;No thanks — could we have the bill?", ok: "好的。;hǎo de.;Sure.",
      reacts: [
        { if: [["買單"], ["結帳"]], say: "好的，請到櫃檯結帳。;hǎo de, qǐng dào guìtái jiézhàng.;Sure, please pay at the counter." },
        { if: [["不用"], ["不要"], ["沒有"]], say: "好的，有需要再叫我喔。;hǎo de, yǒu xūyào zài jiào wǒ o.;Sure — just call me if you need anything." },
        { if: [["再"], ["要"]], say: "好，馬上幫你送來。;hǎo, mǎshàng bāng nǐ sòng lái.;OK, I'll bring it right away." }
      ],
      qa: [
        { if: [["小費"]], say: "不用給小費喔。;bú yòng gěi xiǎofèi o.;No need to tip." },
        { if: [["打包"], ["外帶"], ["帶走"]], say: "可以，我拿盒子給你打包。;kěyǐ, wǒ ná hézi gěi nǐ dǎbāo.;Sure, I'll bring you a box." },
        { if: [["刷卡"], ["信用卡"]], say: "可以，櫃檯可以刷卡。;kěyǐ, guìtái kěyǐ shuā kǎ.;Yes, you can pay by card at the counter." },
        { if: [["多少錢"], ["一共"], ["多少"]], say: "我幫你看一下帳單喔。;wǒ bāng nǐ kàn yíxià zhàngdān o.;Let me check the bill for you." }
      ] }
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
    { npc: "你在找什麼嗎？;nǐ zài zhǎo shénme ma?;Are you looking for something?", expect: [["藥局"], ["找"], ["請問"], ["哪裡"]], hint: "請問附近有沒有藥局？;qǐngwèn fùjìn yǒu méiyǒu yàojú?;Is there a pharmacy near here?", ok: "從這裡直走，再右轉就到了。;cóng zhèlǐ zhí zǒu, zài yòu zhuǎn jiù dào le.;Straight on from here, then turn right — you're there.",
      reacts: [
        { if: [["藥局"]], say: "有，從這裡直走，再右轉。;yǒu, cóng zhèlǐ zhí zǒu, zài yòu zhuǎn.;Yes — straight on from here, then turn right." },
        { if: [["捷運"]], say: "捷運站喔？從這裡直走，再右轉。;jiéyùn zhàn o? cóng zhèlǐ zhí zǒu, zài yòu zhuǎn.;The MRT station? Straight on from here, then turn right." },
        { if: [["廁所"], ["洗手間"]], say: "洗手間喔？從這裡直走，再右轉。;xǐshǒujiān o? cóng zhèlǐ zhí zǒu, zài yòu zhuǎn.;The toilets? Straight on from here, then turn right." },
        { if: [["超商"], ["便利商店"]], say: "超商喔？從這裡直走，再右轉。;chāoshāng o? cóng zhèlǐ zhí zǒu, zài yòu zhuǎn.;A convenience store? Straight on from here, then turn right." }
      ],
      qa: [
        { if: [["遠"], ["多久"], ["走路"]], say: "不遠，走路大概五分鐘。;bù yuǎn, zǒulù dàgài wǔ fēnzhōng.;Not far — about five minutes' walk." },
        { if: [["營業"], ["幾點"], ["開門"]], say: "應該還有開，你去看看。;yīnggāi hái yǒu kāi, nǐ qù kànkàn.;It should still be open — go and see." },
        { if: [["有沒有"], ["哪裡"], ["在哪"], ["請問"], ["嗎"]], say: "走幾分鐘就到了，很好找喔。;zǒu jǐ fēnzhōng jiù dào le, hěn hǎo zhǎo o.;It's only a few minutes' walk — easy to find." }
      ] },
    { npc: "你聽懂了嗎？;nǐ tīng dǒng le ma?;Did you understand?", expect: [["懂"], ["再說"], ["對嗎"]], hint: "懂了，直走再右轉，對嗎？;dǒng le, zhí zǒu zài yòu zhuǎn, duì ma?;Yes — straight on, then right, is that right?", ok: "那就好！;nà jiù hǎo!;Good!",
      reacts: [
        { if: [["不懂"], ["沒懂"], ["再說"], ["慢"]], say: "好，直走，再右轉，就到了。;hǎo, zhí zǒu, zài yòu zhuǎn, jiù dào le.;OK — straight on, then right, and you're there." },
        { if: [["對嗎"], ["右轉"]], say: "對！就是這樣。;duì! jiù shì zhèyàng.;That's right — exactly." },
        { if: [["懂"]], say: "太好了！;tài hǎo le!;Great!" }
      ],
      qa: [
        { if: [["左"]], say: "不是左轉，是右轉喔。;bú shì zuǒ zhuǎn, shì yòu zhuǎn o.;Not left — it's right." },
        { if: [["遠"], ["多久"]], say: "不遠，走路幾分鐘而已。;bù yuǎn, zǒulù jǐ fēnzhōng éryǐ.;Not far — just a few minutes' walk." },
        { if: [["對嗎"], ["對不對"], ["是不是"], ["右轉"]], say: "沒錯，到了就看得到。;méi cuò, dào le jiù kàn de dào.;Exactly — you'll see it when you get there." },
        { if: [["再說"], ["可以"]], say: "沒問題，慢慢來。;méi wèntí, mànmàn lái.;No problem, take your time." }
      ] },
    { npc: "你的中文說得很好！;nǐ de zhōngwén shuō de hěn hǎo!;Your Chinese is really good!", expect: [["哪裡"], ["謝謝"], ["學"]], hint: "哪裡哪裡，我還在學。;nǎlǐ nǎlǐ, wǒ hái zài xué.;Oh, not really — I'm still learning.", ok: "加油喔！;jiāyóu o!;Keep it up!",
      reacts: [
        { if: [["哪裡"], ["沒有"], ["還好"], ["不好"]], say: "你太客氣了！;nǐ tài kèqì le!;You're too modest!" },
        { if: [["謝謝"]], say: "不客氣，繼續加油喔！;bú kèqì, jìxù jiāyóu o!;You're welcome — keep it up!" },
        { if: [["學"]], say: "慢慢學，一定會越來越好！;mànmàn xué, yídìng huì yuè lái yuè hǎo!;Keep at it — you'll only get better!" }
      ],
      qa: [
        { if: [["真的"]], say: "真的啊，發音很標準！;zhēn de a, fāyīn hěn biāozhǔn!;Really — your pronunciation's spot on!" },
        { if: [["英文"]], say: "我會說一點點英文。;wǒ huì shuō yìdiǎndiǎn yīngwén.;I speak a tiny bit of English." },
        { if: [["哪裡學"], ["怎麼學"]], say: "多聽多說就會進步喔。;duō tīng duō shuō jiù huì jìnbù o.;Listen and speak lots and you'll improve." },
        { if: [["哪裡"]], say: "你說得很清楚，我都聽得懂。;nǐ shuō de hěn qīngchǔ, wǒ dōu tīng de dǒng.;You speak clearly — I understand everything." }
      ] }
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
    { npc: "你好，要去哪裡？;nǐ hǎo, yào qù nǎlǐ?;Hello — where to?", expect: [["到"], ["去"], ["麻煩"]], hint: "麻煩到台北車站。;máfan dào Táiběi chēzhàn.;Taipei Main Station, please.", ok: "好，請繫好安全帶。;hǎo, qǐng jì hǎo ānquándài.;OK, please fasten your seat belt.",
      reacts: [
        { if: [["台北車站"]], say: "好，台北車站，馬上出發。;hǎo, Táiběi chēzhàn, mǎshàng chūfā.;OK, Taipei Main Station — off we go." },
        { if: [["機場"]], say: "機場比較遠喔，請繫好安全帶。;jīchǎng bǐjiào yuǎn o, qǐng jì hǎo ānquándài.;The airport's a fair way — please fasten your seat belt." },
        { if: [["101"], ["一零一"]], say: "好，101，請繫好安全帶。;hǎo, yīlíngyī, qǐng jì hǎo ānquándài.;OK, Taipei 101 — please fasten your seat belt." }
      ],
      qa: [
        { if: [["多少錢"], ["多少"]], say: "照錶收費，看錶就知道。;zhào biǎo shōufèi, kàn biǎo jiù zhīdào.;It goes by the meter — you can see it there." },
        { if: [["多久"], ["遠"]], say: "要看路況，應該不會太久。;yào kàn lùkuàng, yīnggāi bú huì tài jiǔ.;Depends on traffic — shouldn't be too long." },
        { if: [["刷卡"], ["悠遊卡"], ["信用卡"]], say: "可以用悠遊卡，我車上有機器。;kěyǐ yòng yōuyóukǎ, wǒ chē shàng yǒu jīqì.;You can use an EasyCard — I've got a reader." },
        { if: [["知道"]], say: "知道，放心！;zhīdào, fàngxīn!;I know it — don't worry!" }
      ] },
    { npc: "你趕時間嗎？;nǐ gǎn shíjiān ma?;Are you in a hurry?", expect: [["趕"], ["不"]], hint: "不趕，慢慢開就好。;bù gǎn, mànmàn kāi jiù hǎo.;No hurry — take your time.", ok: "好。;hǎo.;OK.",
      reacts: [
        { if: [["不趕"], ["不急"], ["不用"], ["慢慢"], ["不是"], ["不會"]], say: "好，那我慢慢開，你可以看看風景。;hǎo, nà wǒ mànmàn kāi, nǐ kěyǐ kànkàn fēngjǐng.;OK, I'll take it easy — enjoy the view." },
        { if: [["趕"], ["急"], ["快"]], say: "好，我走快一點的路。;hǎo, wǒ zǒu kuài yìdiǎn de lù.;OK, I'll take a quicker route." }
      ],
      qa: [
        { if: [["來得及"], ["多久"], ["幾分鐘"]], say: "應該來得及，放心。;yīnggāi lái de jí, fàngxīn.;We should make it — don't worry." },
        { if: [["塞車"]], say: "現在看起來還好。;xiànzài kàn qǐlái hái hǎo.;Looks OK at the moment." },
        { if: [["冷氣"], ["音樂"]], say: "沒問題，我幫你調一下。;méi wèntí, wǒ bāng nǐ tiáo yíxià.;No problem, I'll adjust it." }
      ] },
    { npc: "到了，一共兩百元。;dào le, yígòng liǎngbǎi yuán.;Here we are — 200 dollars.", expect: [["給"], ["收據"], ["謝謝"], ["好"]], hint: "好，給你。可以給我收據嗎？;hǎo, gěi nǐ. kěyǐ gěi wǒ shōujù ma?;Here you are. Could I have a receipt?", ok: "謝謝！東西別忘了帶喔。;xièxie! dōngxi bié wàng le dài o.;Thanks! Don't forget your things.",
      reacts: [
        { if: [["收據"], ["發票"]], say: "好，收據給你，謝謝！;hǎo, shōujù gěi nǐ, xièxie!;OK, here's your receipt, thanks!" },
        { if: [["一千"], ["1000"]], say: "收你一千，找你八百。;shōu nǐ yìqiān, zhǎo nǐ bābǎi.;From a thousand — here's 800 change." },
        { if: [["悠遊卡"], ["刷卡"]], say: "好，請在這邊感應。;hǎo, qǐng zài zhèbiān gǎnyìng.;OK, tap here please." }
      ],
      qa: [
        { if: [["收據"], ["發票"]], say: "不客氣，路上小心！;bú kèqì, lùshàng xiǎoxīn!;You're welcome — take care!" },
        { if: [["刷卡"], ["悠遊卡"], ["信用卡"], ["可以用"]], say: "可以用悠遊卡喔。;kěyǐ yòng yōuyóukǎ o.;EasyCard's fine." },
        { if: [["零錢"], ["找得開"], ["一千"]], say: "找得開，沒問題。;zhǎo de kāi, méi wèntí.;I've got change, no problem." },
        { if: [["多少"]], say: "一共兩百元喔。;yígòng liǎngbǎi yuán o.;200 dollars altogether." }
      ] }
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
    { npc: "你哪裡不舒服？;nǐ nǎlǐ bù shūfú?;What seems to be the trouble?", expect: [["痛"], ["咳嗽"], ["不舒服"], ["發燒"], ["鼻水"]], hint: "我喉嚨很痛，還有點咳嗽。;wǒ hóulóng hěn tòng, hái yǒu diǎn késòu.;My throat's sore and I've got a bit of a cough.", ok: "我看一下。;wǒ kàn yíxià.;Let me have a look.",
      reacts: [
        { if: [["發燒"]], say: "發燒喔，我先幫你量體溫。;fāshāo o, wǒ xiān bāng nǐ liáng tǐwēn.;A fever? Let me take your temperature first." },
        { if: [["喉嚨"], ["咳嗽"]], say: "嘴巴張開，我看一下喉嚨。;zuǐbā zhāngkāi, wǒ kàn yíxià hóulóng.;Open wide — let me look at your throat." },
        { if: [["肚子"]], say: "肚子痛喔，我摸摸看。;dùzi tòng o, wǒ mōmōkàn.;Tummy ache? Let me have a feel." },
        { if: [["頭"]], say: "頭痛喔，我先幫你量血壓。;tóu tòng o, wǒ xiān bāng nǐ liáng xiěyā.;Headache? I'll check your blood pressure first." },
        { if: [["鼻水"]], say: "流鼻水喔，可能是感冒了。;liú bíshuǐ o, kěnéng shì gǎnmào le.;Runny nose? Could be a cold." }
      ],
      qa: [
        { if: [["嚴重"], ["要緊"]], say: "先別擔心，我檢查一下。;xiān bié dānxīn, wǒ jiǎnchá yíxià.;Don't worry yet — let me examine you." },
        { if: [["健保"], ["保險"]], say: "沒有健保也可以看，自費就好。;méiyǒu jiànbǎo yě kěyǐ kàn, zìfèi jiù hǎo.;You can be seen without NHI — you just pay yourself." },
        { if: [["感冒"]], say: "有可能，我看一下就知道。;yǒu kěnéng, wǒ kàn yíxià jiù zhīdào.;Could be — I'll know once I've had a look." },
        { if: [["多少錢"]], say: "櫃檯會跟你說喔。;guìtái huì gēn nǐ shuō o.;The front desk will tell you." }
      ] },
    { npc: "什麼時候開始的？;shénme shíhòu kāishǐ de?;When did it start?", expect: [["昨天"], ["前天"], ["開始"], ["天"], ["早上"], ["晚上"]], hint: "昨天開始的。;zuótiān kāishǐ de.;It started yesterday.", ok: "好，我開藥給你。;hǎo, wǒ kāi yào gěi nǐ.;OK, I'll give you some medicine.",
      reacts: [
        { if: [["今天"], ["早上"]], say: "才剛開始，還好你早點來。;cái gāng kāishǐ, hái hǎo nǐ zǎo diǎn lái.;It's only just started — good thing you came early." },
        { if: [["星期"], ["禮拜"], ["很久"], ["幾天"]], say: "這麼久了，下次要早點來看喔。;zhème jiǔ le, xià cì yào zǎo diǎn lái kàn o.;That long? Come sooner next time." },
        { if: [["昨天"], ["前天"], ["晚上"]], say: "好，還不算太久。;hǎo, hái bú suàn tài jiǔ.;OK, that's not too long." }
      ],
      qa: [
        { if: [["打針"]], say: "不用打針，吃藥就好。;bú yòng dǎzhēn, chī yào jiù hǎo.;No injection needed — just medicine." },
        { if: [["上班"], ["上課"], ["請假"]], say: "多休息，最好請一天假。;duō xiūxí, zuìhǎo qǐng yì tiān jià.;Rest up — best take a day off." },
        { if: [["會好"], ["多久"]], say: "多休息，幾天就會好了。;duō xiūxí, jǐ tiān jiù huì hǎo le.;Get some rest and you'll be better in a few days." },
        { if: [["藥"]], say: "我開三天的藥給你。;wǒ kāi sān tiān de yào gěi nǐ.;I'll give you three days' worth." }
      ] },
    { npc: "藥一天吃三次，記得嗎？;yào yì tiān chī sān cì, jìde ma?;Three times a day — got that?", expect: [["記得"], ["三次"], ["好"], ["知道"]], hint: "記得，一天三次，飯後吃。;jìde, yì tiān sān cì, fàn hòu chī.;Yes — three times a day, after meals.", ok: "很好，多喝溫水喔！;hěn hǎo, duō hē wēnshuǐ o!;Good — drink plenty of warm water!",
      reacts: [
        { if: [["不記得"], ["不知道"], ["忘"]], say: "沒關係，藥袋上都有寫。;méi guānxi, yàodài shàng dōu yǒu xiě.;No worries — it's all written on the medicine bag." },
        { if: [["飯後"]], say: "對，飯後吃，多喝溫水喔！;duì, fàn hòu chī, duō hē wēnshuǐ o!;Right — after meals. And drink plenty of warm water!" }
      ],
      qa: [
        { if: [["飯前"], ["飯後"]], say: "飯後吃就可以了。;fàn hòu chī jiù kěyǐ le.;After meals is fine." },
        { if: [["喝酒"], ["酒"]], say: "吃藥這幾天先不要喝酒喔。;chī yào zhè jǐ tiān xiān bú yào hē jiǔ o.;No alcohol while you're taking it." },
        { if: [["冰"]], say: "冰的先不要喝比較好。;bīng de xiān bú yào hē bǐjiào hǎo.;Better avoid cold drinks for now." },
        { if: [["回診"], ["再來"], ["沒好"]], say: "如果三天還沒好，再回來看。;rúguǒ sān tiān hái méi hǎo, zài huílái kàn.;If you're not better in three days, come back." }
      ] }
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
    { npc: "你要寄什麼？;nǐ yào jì shénme?;What would you like to send?", expect: [["寄"], ["包裹"], ["信"]], hint: "我想寄一個包裹到英國。;wǒ xiǎng jì yí ge bāoguǒ dào Yīngguó.;A parcel to the UK, please.", ok: "好，我幫你秤一下。;hǎo, wǒ bāng nǐ chèng yíxià.;OK, let me weigh it.",
      reacts: [
        { if: [["英國"], ["國外"]], say: "寄英國喔，我先秤一下重量。;jì Yīngguó o, wǒ xiān chèng yíxià zhòngliàng.;To the UK? Let me weigh it first." },
        { if: [["信"]], say: "好，信放這裡就好。;hǎo, xìn fàng zhèlǐ jiù hǎo.;OK, just leave the letter here." },
        { if: [["包裹"]], say: "好，包裹放上來秤一下。;hǎo, bāoguǒ fàng shànglái chèng yíxià.;OK, pop the parcel on the scale." }
      ],
      qa: [
        { if: [["多少錢"], ["運費"]], say: "要看重量和寄到哪裡。;yào kàn zhòngliàng hé jì dào nǎlǐ.;It depends on the weight and where it's going." },
        { if: [["多久"], ["幾天"]], say: "要看你寄航空還是海運。;yào kàn nǐ jì hángkōng háishì hǎiyùn.;Depends whether it's airmail or sea mail." },
        { if: [["箱子"], ["紙箱"]], say: "我們有賣紙箱喔。;wǒmen yǒu mài zhǐxiāng o.;We sell boxes here." },
        { if: [["可以寄"], ["能寄"]], say: "大部分都可以，有些東西不能寄。;dà bùfèn dōu kěyǐ, yǒuxiē dōngxi bù néng jì.;Most things are fine, but some can't be sent." }
      ] },
    { npc: "要寄航空還是海運？;yào jì hángkōng háishì hǎiyùn?;Airmail or sea mail?", expect: [["航空"], ["海運"]], hint: "航空，比較快。;hángkōng, bǐjiào kuài.;Airmail — it's quicker.", ok: "好，請填這張單子。;hǎo, qǐng tián zhè zhāng dānzi.;OK, please fill in this form.",
      reacts: [
        { if: [["航空"]], say: "航空比較快，請填這張單子。;hángkōng bǐjiào kuài, qǐng tián zhè zhāng dānzi.;Airmail's quicker — please fill in this form." },
        { if: [["海運"]], say: "海運比較便宜，請填這張單子。;hǎiyùn bǐjiào piányí, qǐng tián zhè zhāng dānzi.;Sea mail's cheaper — please fill in this form." }
      ],
      qa: [
        { if: [["多久"], ["幾天"]], say: "航空比較快，海運要等比較久。;hángkōng bǐjiào kuài, hǎiyùn yào děng bǐjiào jiǔ.;Airmail's quicker — sea mail takes much longer." },
        { if: [["多少錢"], ["便宜"], ["貴"]], say: "海運比較便宜，航空比較貴。;hǎiyùn bǐjiào piányí, hángkōng bǐjiào guì.;Sea mail's cheaper, airmail costs more." },
        { if: [["怎麼寫"], ["怎麼填"], ["英文"]], say: "地址可以寫英文喔。;dìzhǐ kěyǐ xiě yīngwén o.;You can write the address in English." },
        { if: [["筆"]], say: "筆在那邊，請用。;bǐ zài nàbiān, qǐng yòng.;There's a pen over there." }
      ] },
    { npc: "地址寫好了嗎？;dìzhǐ xiě hǎo le ma?;Have you written the address?", expect: [["好了"], ["寫好"], ["還沒"], ["好"]], hint: "寫好了，給你。;xiě hǎo le, gěi nǐ.;Done — here you are.", ok: "好，謝謝。;hǎo, xièxie.;OK, thanks.",
      reacts: [
        { if: [["還沒"], ["沒有"], ["等"]], say: "沒關係，慢慢寫。;méi guānxi, mànmàn xiě.;No rush — take your time." },
        { if: [["好"], ["寫好"]], say: "謝謝，我算一下運費。;xièxie, wǒ suàn yíxià yùnfèi.;Thanks, I'll work out the postage." }
      ],
      qa: [
        { if: [["寫哪裡"], ["哪裡寫"], ["寫在哪"]], say: "寫在這一格就可以了。;xiě zài zhè yì gé jiù kěyǐ le.;Just write it in this box." },
        { if: [["電話"]], say: "收件人電話也要寫喔。;shōujiànrén diànhuà yě yào xiě o.;Put the recipient's phone number too." },
        { if: [["英文"], ["中文"]], say: "寫英文就可以了。;xiě yīngwén jiù kěyǐ le.;English is fine." },
        { if: [["多少錢"], ["運費"]], say: "我算一下，馬上告訴你。;wǒ suàn yíxià, mǎshàng gàosù nǐ.;Let me work it out — one moment." },
        { if: [["對嗎"], ["這樣"]], say: "對，這樣寫就可以了。;duì, zhèyàng xiě jiù kěyǐ le.;Yes, that's fine." }
      ] }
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
    { npc: "你是從哪裡來的？;nǐ shì cóng nǎlǐ lái de?;Where are you from?", expect: [["從"], ["來"], ["英國"], ["倫敦"]], hint: "我是從英國來的。;wǒ shì cóng Yīngguó lái de.;I'm from the UK.", ok: "歡迎你！;huānyíng nǐ!;Welcome!",
      reacts: [
        { if: [["倫敦"]], say: "倫敦！我一直很想去倫敦。;Lúndūn! wǒ yìzhí hěn xiǎng qù Lúndūn.;London! I've always wanted to go." },
        { if: [["英國"]], say: "英國啊！歡迎你來台灣。;Yīngguó a! huānyíng nǐ lái Táiwān.;The UK! Welcome to Taiwan." }
      ],
      qa: [
        { if: [["去過"]], say: "還沒去過，希望以後有機會！;hái méi qù guò, xīwàng yǐhòu yǒu jīhuì!;Not yet — hopefully one day!" },
        { if: [["你呢"], ["你是"], ["台灣人"]], say: "我是台灣人，在台北長大。;wǒ shì Táiwān rén, zài Táiběi zhǎngdà.;I'm Taiwanese — I grew up in Taipei." }
      ] },
    { npc: "你來台灣多久了？;nǐ lái Táiwān duō jiǔ le?;How long have you been in Taiwan?", expect: [["了"], ["天"], ["月"], ["年"], ["星期"]], hint: "快一個月了。;kuài yí ge yuè le.;Nearly a month.", ok: "這樣啊！;zhèyàng a!;I see!",
      reacts: [
        { if: [["天"], ["剛"]], say: "才幾天啊，好好玩喔！;cái jǐ tiān a, hǎohǎo wán o!;Only a few days — have fun!" },
        { if: [["星期"], ["禮拜"]], say: "那你應該習慣了吧！;nà nǐ yīnggāi xíguàn le ba!;You must be used to it by now!" },
        { if: [["月"]], say: "時間過得好快！;shíjiān guò de hǎo kuài!;Time flies!" },
        { if: [["年"]], say: "這麼久了，難怪中文這麼好！;zhème jiǔ le, nánguài zhōngwén zhème hǎo!;That long? No wonder your Chinese is so good!" }
      ],
      qa: [
        { if: [["好吃"], ["吃什麼"]], say: "牛肉麵和小籠包都要試試看！;niúròumiàn hé xiǎolóngbāo dōu yào shìshìkàn!;You've got to try beef noodles and xiaolongbao!" },
        { if: [["好玩"], ["哪裡"], ["推薦"]], say: "一定要去九份和淡水看看！;yídìng yào qù Jiǔfèn hé Dànshuǐ kànkàn!;You must visit Jiufen and Tamsui!" },
        { if: [["你呢"], ["你在"]], say: "我一直都住在台北喔。;wǒ yìzhí dōu zhù zài Táiběi o.;I've always lived in Taipei." }
      ] },
    { npc: "我們加個LINE吧！;wǒmen jiā ge LINE ba!;Let's add each other on LINE!", expect: [["好"], ["加"], ["掃"]], hint: "好啊！我掃你的QR code。;hǎo a! wǒ sǎo nǐ de QR code.;Sure! I'll scan your QR code.", ok: "太好了，改天一起去爬山！;tài hǎo le, gǎitiān yìqǐ qù páshān!;Great — let's go hiking some time!",
      reacts: [
        { if: [["沒有"], ["不用"]], say: "沒關係，那留電話也可以！;méi guānxi, nà liú diànhuà yě kěyǐ!;No worries — a phone number works too!" },
        { if: [["掃"]], say: "好，給你掃！;hǎo, gěi nǐ sǎo!;OK, scan away!" },
        { if: [["好"], ["加"]], say: "太好了，改天一起去爬山！;tài hǎo le, gǎitiān yìqǐ qù páshān!;Great — let's go hiking some time!" }
      ],
      qa: [
        { if: [["怎麼加"], ["怎麼"]], say: "你掃我的QR code就好。;nǐ sǎo wǒ de QR code jiù hǎo.;Just scan my QR code." },
        { if: [["什麼時候"], ["哪天"], ["週末"]], say: "週末我比較有空喔。;zhōumò wǒ bǐjiào yǒu kòng o.;I'm freer at weekends." },
        { if: [["爬山"], ["哪裡"]], say: "我們可以去爬象山，很近喔！;wǒmen kěyǐ qù pá Xiàngshān, hěn jìn o!;We could climb Elephant Mountain — it's close!" }
      ] }
  ]
}
);
