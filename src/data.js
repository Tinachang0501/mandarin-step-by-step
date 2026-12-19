// Content adapted from 《學華語向前走》第一、二冊 (Let's Learn Mandarin for Children, Book 1),
// © 僑務委員會 Overseas Community Affairs Council, R.O.C. (Taiwan) — openly licensed for
// reproduction, adaptation and public transmission. Taiwan-colloquial extras and English notes added.
// Format — vocab: "zh|pinyin|English|note"; sentence: "tok|tok|...;pinyin;English" (leading * = Taiwan everyday extra)
const LESSONS = [
{
  id: 1, zh: "你好", py: "nǐ hǎo", en: "Hello",
  goal: "Greet people, say your name, ask someone's name.",
  dialogue: [
    ["大文", "你好，我是李大文。", "nǐ hǎo, wǒ shì Lǐ Dàwén.", "Hello, I'm Devin Li."],
    ["心美", "你好，我叫陳心美。", "nǐ hǎo, wǒ jiào Chén Xīnměi.", "Hello, my name is May Chen."],
    ["大文", "他叫什麼名字？", "tā jiào shénme míngzi?", "What's his name?"],
    ["心美", "他叫林東明。", "tā jiào Lín Dōngmíng.", "His name is Tony Lin."]
  ],
  vocab: [
    "你好|nǐ hǎo|hello|Works any time of day.",
    "你|nǐ|you|",
    "我|wǒ|I, me|",
    "是|shì|to be (am / is / are)|Never changes: 我是, 你是, 他是.",
    "叫|jiào|to be called|我叫… = My name is…",
    "他|tā|he, him|",
    "她|tā|she, her|Same sound as 他 — only the character differs.",
    "什麼|shénme|what|Taiwanese speakers often say it like “shé-me”.",
    "名字|míngzi|name|In Taiwan you'll also hear míng-zì with a full tone."
  ],
  tw: [
    "嗨|hāi|hi|Very common casual greeting in Taiwan.",
    "哈囉|hā luó|hello (casual)|From English “hello”.",
    "請問|qǐngwèn|excuse me, may I ask…|Polite opener before any question.",
    "很高興認識你|hěn gāoxìng rènshì nǐ|nice to meet you|",
    "我姓…|wǒ xìng…|my surname is…|Polite: 您貴姓？nín guì xìng? = What's your surname?",
    "掰掰|bāi bāi|bye-bye|What most people in Taiwan actually say. 再見 zàijiàn is more formal."
  ],
  sentences: [
    "你好|，|我|是|李大文|。;nǐ hǎo, wǒ shì Lǐ Dàwén.;Hello, I'm Devin Li.",
    "我|叫|陳心美|。;wǒ jiào Chén Xīnměi.;My name is May Chen.",
    "你|叫|什麼|名字|？;nǐ jiào shénme míngzi?;What's your name?",
    "他|叫|什麼|名字|？;tā jiào shénme míngzi?;What's his name?",
    "他|叫|林東明|。;tā jiào Lín Dōngmíng.;His name is Tony Lin.",
    "*請問|，|你|叫|什麼|名字|？;qǐngwèn, nǐ jiào shénme míngzi?;Excuse me, what's your name?",
    "*很|高興|認識|你|。;hěn gāoxìng rènshì nǐ.;Nice to meet you."
  ],
  grammar: [
    { t: "我是 + name", en: "是 shì means am / is / are, and it never changes form. Use it to say who someone is.", ex: ["我是李大文。", "她是陳心美。"] },
    { t: "我叫 + name / 你叫什麼名字？", en: "叫 jiào literally means “to be called”. To ask, just put 什麼名字 (what name) where the answer would go — Chinese questions keep the same word order as the answer.", ex: ["你叫什麼名字？", "我叫陳心美。"] },
    { t: "他 / 她", en: "Both are pronounced tā. In speech there is no he/she difference at all.", ex: ["他叫林東明。", "她叫陳心美。"] }
  ],
  roleplay: [
    { npc: "嗨！你好，我是小美。;hāi! nǐ hǎo, wǒ shì Xiǎoměi.;Hi! Hello, I'm Xiaomei.", expect: [["你好"], ["嗨"], ["哈囉"]], hint: "你好！;nǐ hǎo!;Hello!", ok: "😊",
      reacts: [
        { if: [["很高興"]], say: "我也很高興認識你！;wǒ yě hěn gāoxìng rènshì nǐ!;Nice to meet you too!" },
        { if: [["我叫"], ["我是"]], say: "你好你好！;nǐ hǎo nǐ hǎo!;Hello, hello!" }
      ],
      qa: [
        { if: [["你好嗎"]], say: "我很好，謝謝！;wǒ hěn hǎo, xièxie!;I'm fine, thanks!" },
        { if: [["你叫"], ["名字"], ["你是誰"], ["誰"]], say: "我叫小美。;wǒ jiào Xiǎoměi.;My name's Xiaomei." }
      ] },
    { npc: "你叫什麼名字？;nǐ jiào shénme míngzi?;What's your name?", expect: [["我叫"], ["我是"]], hint: "我叫 ___。;wǒ jiào ___.;My name is ___.", ok: "很高興認識你！;hěn gāoxìng rènshì nǐ!;Nice to meet you!",
      reacts: [
        { if: [["很高興"]], say: "我也很高興認識你！;wǒ yě hěn gāoxìng rènshì nǐ!;Nice to meet you too!" },
        { if: [["我叫小美"], ["我也叫小美"]], say: "哈哈，你也叫小美！;hāhā, nǐ yě jiào Xiǎoměi!;Haha, you're a Xiaomei too!" }
      ],
      qa: [
        { if: [["你好嗎"]], say: "我很好，謝謝！;wǒ hěn hǎo, xièxie!;I'm fine, thanks!" },
        { if: [["你呢"], ["你叫"], ["你是"]], say: "我叫小美。;wǒ jiào Xiǎoměi.;I'm Xiaomei." }
      ] },
    { npc: "他叫什麼名字？（他 = 林東明）;tā jiào shénme míngzi? (he = Lín Dōngmíng);What's his name? (he = Tony Lin)", expect: [["東明"]], hint: "他叫林東明。;tā jiào Lín Dōngmíng.;His name is Tony Lin.", ok: "對！;duì!;Right!",
      reacts: [
        { if: [["林東明"]], say: "對！他叫林東明。;duì! tā jiào Lín Dōngmíng.;Right! He's Tony Lin." },
        { if: [["東明"]], say: "對，他是林東明！;duì, tā shì Lín Dōngmíng!;Right, that's Tony Lin!" }
      ],
      qa: [
        { if: [["他姓"]], say: "他姓林。;tā xìng Lín.;His surname is Lin." },
        { if: [["英文"]], say: "他的英文名字是Tony。;tā de Yīngwén míngzi shì Tony.;His English name is Tony." }
      ] },
    { npc: "好，掰掰！;hǎo, bāi bāi!;OK, bye-bye!", expect: [["掰"], ["拜"], ["再見"]], hint: "掰掰！;bāi bāi!;Bye-bye!", ok: "👋",
      reacts: [
        { if: [["很高興"]], say: "我也是！掰掰！;wǒ yě shì! bāi bāi!;Me too! Bye!" },
        { if: [["明天見"]], say: "明天見！;míngtiān jiàn!;See you tomorrow!" },
        { if: [["再見"]], say: "再見！;zàijiàn!;Goodbye!" }
      ],
      qa: [
        { if: [["明天"]], say: "好，明天見！;hǎo, míngtiān jiàn!;OK, see you tomorrow!" },
        { if: [["去哪"], ["哪裡"]], say: "我要去吃飯。;wǒ yào qù chī fàn.;I'm off to eat." }
      ] }
  ]
},
{
  id: 2, zh: "你家有幾個人？", py: "nǐ jiā yǒu jǐ ge rén?", en: "How many people are in your family?",
  goal: "Talk about your family and count from 1 to 5.",
  dialogue: [
    ["王老師", "心美，你家有幾個人？", "Xīnměi, nǐ jiā yǒu jǐ ge rén?", "May, how many people are in your family?"],
    ["陳心美", "我家有五個人，爸爸、媽媽、哥哥、弟弟和我。", "wǒ jiā yǒu wǔ ge rén, bàba, māma, gēge, dìdi hàn wǒ.", "There are five people in my family: Dad, Mum, my older brother, my younger brother and me."],
    ["王老師", "大文，你家有幾個人？", "Dàwén, nǐ jiā yǒu jǐ ge rén?", "Devin, how many people are in your family?"],
    ["李大文", "我家有四個人。爸爸、媽媽、妹妹和我，老師呢？", "wǒ jiā yǒu sì ge rén. bàba, māma, mèimei hàn wǒ, lǎoshī ne?", "Four: Dad, Mum, my little sister and me. What about you, teacher?"],
    ["王老師", "我家有三個人。", "wǒ jiā yǒu sān ge rén.", "There are three people in my family."]
  ],
  vocab: [
    "家|jiā|family; home|",
    "有|yǒu|to have; there is / are|",
    "幾|jǐ|how many (small numbers)|Use when you expect an answer under ~10.",
    "個|ge|general measure word|Goes between a number and a noun: 三個人.",
    "人|rén|person, people|",
    "爸爸|bàba|dad|",
    "媽媽|māma|mum|",
    "哥哥|gēge|older brother|",
    "姐姐|jiějie|older sister|",
    "弟弟|dìdi|younger brother|",
    "妹妹|mèimei|younger sister|",
    "和|hàn / hé|and (joins nouns)|In Taiwan people say hàn; mainland China says hé.",
    "呢|ne|what about…?|我叫大文，你呢？ = I'm Devin, and you?",
    "老師|lǎoshī|teacher|Also a polite title: 王老師 = Teacher Wang.",
    "一|yī|one|", "二|èr|two|", "三|sān|three|", "四|sì|four|", "五|wǔ|five|"
  ],
  tw: [
    "跟|gēn|and; with|In everyday Taiwan speech 跟 is even more common than 和: 我跟我媽媽.",
    "老公|lǎogōng|husband (casual)|",
    "老婆|lǎopó|wife (casual)|",
    "小孩|xiǎohái|child, kids|",
    "沒有|méiyǒu|don't have; there isn't|我沒有哥哥 = I don't have an older brother.",
    "養狗|yǎng gǒu|keep a dog|我家有養狗 — Taiwan grammar uses 有 + verb for “do / have done”."
  ],
  sentences: [
    "你|家|有|幾|個|人|？;nǐ jiā yǒu jǐ ge rén?;How many people are in your family?",
    "我|家|有|五|個|人|。;wǒ jiā yǒu wǔ ge rén.;There are five people in my family.",
    "爸爸|、|媽媽|、|妹妹|和|我|。;bàba, māma, mèimei hàn wǒ.;Dad, Mum, my little sister and me.",
    "我|有|一|個|哥哥|。;wǒ yǒu yí ge gēge.;I have one older brother.",
    "我|叫|大文|，|你|呢|？;wǒ jiào Dàwén, nǐ ne?;I'm Devin. And you?",
    "老師|家|有|三|個|人|。;lǎoshī jiā yǒu sān ge rén.;The teacher has three people in her family.",
    "*我|沒有|哥哥|。;wǒ méiyǒu gēge.;I don't have an older brother.",
    "*我|跟|我|媽媽|。;wǒ gēn wǒ māma.;My mum and me."
  ],
  grammar: [
    { t: "有幾個 + noun？", en: "“How many … are there?” Number + 個 + noun. Chinese always needs a measure word between a number and a noun; 個 is the all-purpose one.", ex: ["你家有幾個人？", "我有一個哥哥。"] },
    { t: "A 和 B", en: "和 joins nouns (Dad and Mum). It does NOT join two sentences like English “and”. In Taiwan it's often pronounced hàn, and 跟 gēn is just as common.", ex: ["爸爸、媽媽和我。", "我跟我媽媽。"] },
    { t: "…，你呢？", en: "Bounce the question back: say your answer, then 你呢？ = “and you?”", ex: ["我叫大文，你呢？"] }
  ],
  roleplay: [
    { npc: "我叫小美，你呢？;wǒ jiào Xiǎoměi, nǐ ne?;I'm Xiaomei. And you?", expect: [["我叫"], ["我是"]], hint: "我叫 ___。;wǒ jiào ___.;I'm ___.", ok: "很高興認識你！;hěn gāoxìng rènshì nǐ!;Nice to meet you!",
      reacts: [
        { if: [["很高興"]], say: "我也很高興認識你！;wǒ yě hěn gāoxìng rènshì nǐ!;Nice to meet you too!" },
        { if: [["我叫小美"], ["我也叫小美"]], say: "哈哈，你也叫小美！;hāhā, nǐ yě jiào Xiǎoměi!;Haha, you're a Xiaomei too!" }
      ],
      qa: [
        { if: [["你好嗎"]], say: "我很好！;wǒ hěn hǎo!;I'm good!" },
        { if: [["你家"]], say: "我家有三個人。;wǒ jiā yǒu sān ge rén.;There are three people in my family." }
      ] },
    { npc: "你家有幾個人？;nǐ jiā yǒu jǐ ge rén?;How many people are in your family?", expect: [["個人"], ["人"]], hint: "我家有四個人。;wǒ jiā yǒu sì ge rén.;There are four people in my family.", ok: "喔，好棒！;ō, hǎo bàng!;Oh, nice!",
      reacts: [
        { if: [["五"], ["六"], ["七"], ["八"], ["九"], ["十"]], say: "哇，人很多耶！;wā, rén hěn duō ye!;Wow, that's a lot of people!" },
        { if: [["三個"]], say: "哇，跟我家一樣！;wā, gēn wǒ jiā yíyàng!;Wow, same as my family!" },
        { if: [["一個人"]], say: "一個人也很好！;yí ge rén yě hěn hǎo!;Just you — that's nice too!" }
      ],
      qa: [
        { if: [["狗"]], say: "我家沒有養狗。;wǒ jiā méiyǒu yǎng gǒu.;We don't have a dog." },
        { if: [["你呢"], ["你家"]], say: "我家有爸爸、媽媽跟我。;wǒ jiā yǒu bàba, māma gēn wǒ.;Dad, Mum and me." }
      ] },
    { npc: "你有幾個哥哥？;nǐ yǒu jǐ ge gēge?;How many older brothers do you have?", expect: [["個"], ["沒有"]], hint: "我有一個哥哥。/ 我沒有哥哥。;wǒ yǒu yí ge gēge. / wǒ méiyǒu gēge.;I have one. / I don't have one.", ok: "了解！;liǎojiě!;Got it!",
      reacts: [
        { if: [["沒有"]], say: "我也沒有哥哥。;wǒ yě méiyǒu gēge.;I don't have one either." },
        { if: [["兩個"], ["三個"], ["四個"], ["五個"]], say: "哇，好多哥哥！;wā, hǎo duō gēge!;Wow, lots of brothers!" },
        { if: [["一個"]], say: "喔，一個哥哥，很好！;ō, yí ge gēge, hěn hǎo!;Oh, one older brother — nice!" }
      ],
      qa: [
        { if: [["姐姐"], ["弟弟"], ["妹妹"]], say: "沒有喔，我家就我一個小孩。;méiyǒu o, wǒ jiā jiù wǒ yí ge xiǎohái.;No — I'm the only child." },
        { if: [["你呢"], ["你有"]], say: "我沒有哥哥。;wǒ méiyǒu gēge.;I don't have any." }
      ] },
    { npc: "我家有三個人，爸爸、媽媽和我。;wǒ jiā yǒu sān ge rén, bàba, māma hàn wǒ.;Three: Dad, Mum and me.", expect: [["喔"], ["好"], ["我家"], ["我也"]], hint: "喔，我家有 ___ 個人。;ō, wǒ jiā yǒu ___ ge rén.;Oh, my family has ___ people.", ok: "😊",
      reacts: [
        { if: [["也是三"], ["也有三"], ["也三"]], say: "哇，你家也是三個人！;wā, nǐ jiā yě shì sān ge rén!;Wow, three in yours too!" },
        { if: [["五"], ["六"], ["七"], ["八"], ["九"], ["十"]], say: "哇，你家人很多！;wā, nǐ jiā rén hěn duō!;Wow, your family's big!" }
      ],
      qa: [
        { if: [["狗"]], say: "沒有，我家沒有養狗。;méiyǒu, wǒ jiā méiyǒu yǎng gǒu.;No, we don't have a dog." },
        { if: [["哥哥"], ["姐姐"], ["弟弟"], ["妹妹"]], say: "沒有喔，我家就我一個小孩。;méiyǒu o, wǒ jiā jiù wǒ yí ge xiǎohái.;No — I'm the only child." }
      ] }
  ]
},
{
  id: 3, zh: "你們班有幾個同學？", py: "nǐmen bān yǒu jǐ ge tóngxué?", en: "How many students are in your class?",
  goal: "Count 6–10, use 兩 for “two”, and say “also” with 也.",
  dialogue: [
    ["大文", "心美，你們班有幾個同學？", "Xīnměi, nǐmen bān yǒu jǐ ge tóngxué?", "May, how many students are in your class?"],
    ["心美", "我們班有九個同學，兩個男生，七個女生。", "wǒmen bān yǒu jiǔ ge tóngxué, liǎng ge nánshēng, qī ge nǚshēng.", "Nine: two boys and seven girls."],
    ["大文", "東明，你們班呢？", "Dōngmíng, nǐmen bān ne?", "Tony, what about your class?"],
    ["東明", "我們班有十個同學，八個男生，兩個女生。", "wǒmen bān yǒu shí ge tóngxué, bā ge nánshēng, liǎng ge nǚshēng.", "Ten: eight boys and two girls."],
    ["大文", "我們班也有十個同學，六個女生，四個男生。", "wǒmen bān yě yǒu shí ge tóngxué, liù ge nǚshēng, sì ge nánshēng.", "Our class also has ten: six girls and four boys."]
  ],
  vocab: [
    "你們|nǐmen|you (plural)|們 makes words for people plural.",
    "我們|wǒmen|we, us|",
    "他們|tāmen|they, them|",
    "班|bān|class|",
    "同學|tóngxué|classmate|",
    "男生|nánshēng|boy; guy|In Taiwan used for adult men too.",
    "女生|nǚshēng|girl; woman|In Taiwan used for adult women too.",
    "兩|liǎng|two (before a measure word)|兩個人, never 二個人.",
    "也|yě|also, too|Always goes before the verb.",
    "六|liù|six|", "七|qī|seven|", "八|bā|eight|", "九|jiǔ|nine|", "十|shí|ten|"
  ],
  tw: [
    "公司|gōngsī|company, office|",
    "同事|tóngshì|colleague|",
    "朋友|péngyǒu|friend|",
    "大概|dàgài|about, roughly|大概二十個人 = about twenty people.",
    "很多|hěn duō|a lot, many|",
    "對啊|duì a|yeah, right|The most common way to agree in Taiwan."
  ],
  sentences: [
    "你們|班|有|幾|個|同學|？;nǐmen bān yǒu jǐ ge tóngxué?;How many students are in your class?",
    "我們|班|有|九|個|同學|。;wǒmen bān yǒu jiǔ ge tóngxué.;There are nine students in our class.",
    "兩|個|男生|，|七|個|女生|。;liǎng ge nánshēng, qī ge nǚshēng.;Two boys and seven girls.",
    "我們|班|也|有|十|個|同學|。;wǒmen bān yě yǒu shí ge tóngxué.;Our class also has ten students.",
    "我們|老師|也|是|王老師|。;wǒmen lǎoshī yě shì Wáng lǎoshī.;Our teacher is also Teacher Wang.",
    "*你們|公司|有|幾|個|人|？;nǐmen gōngsī yǒu jǐ ge rén?;How many people are in your company?",
    "*我|有|兩|個|妹妹|。;wǒ yǒu liǎng ge mèimei.;I have two younger sisters."
  ],
  grammar: [
    { t: "Number + 個 + noun", en: "Every counted noun needs a measure word: 九個同學 (nine classmates). Without 個 it sounds wrong.", ex: ["我們班有九個同學。"] },
    { t: "兩 vs 二", en: "Both mean two. Use 兩 liǎng before a measure word (兩個人). Use 二 èr when counting or in bigger numbers (一、二、三; 十二; 二十).", ex: ["兩個男生", "十二個人"] },
    { t: "也 = also", en: "也 goes right before the verb, never at the end like English “too”.", ex: ["我們班也有十個同學。", "我也是老師。"] },
    { t: "們 plural", en: "Add 們 to people words: 我們, 你們, 他們, 同學們. Not used for things.", ex: ["你們班呢？"] }
  ],
  roleplay: [
    { npc: "你們公司有幾個人？;nǐmen gōngsī yǒu jǐ ge rén?;How many people are in your company?", expect: [["個"], ["很多"], ["大概"]], hint: "我們公司大概有二十個人。;wǒmen gōngsī dàgài yǒu èrshí ge rén.;About twenty people.", ok: "喔，了解！;ō, liǎojiě!;Oh, got it!",
      reacts: [
        { if: [["很多"], ["百"], ["千"]], say: "哇，好大的公司！;wā, hǎo dà de gōngsī!;Wow, a big company!" },
        { if: [["十"]], say: "喔，人不多也不少！;ō, rén bù duō yě bù shǎo!;Oh, not too many, not too few!" }
      ],
      qa: [
        { if: [["男生"], ["女生"]], say: "我們公司男生很多喔！;wǒmen gōngsī nánshēng hěn duō o!;Lots of guys at ours!" },
        { if: [["你們"], ["你呢"]], say: "我們公司大概有三十個人。;wǒmen gōngsī dàgài yǒu sānshí ge rén.;About thirty people at ours." }
      ] },
    { npc: "我有兩個妹妹，你呢？;wǒ yǒu liǎng ge mèimei, nǐ ne?;I have two younger sisters. And you?", expect: [["有"], ["沒有"]], hint: "我也有兩個妹妹。/ 我沒有妹妹。;wǒ yě yǒu liǎng ge mèimei. / wǒ méiyǒu mèimei.;Me too. / I don't have any.", ok: "😊",
      reacts: [
        { if: [["沒有"]], say: "沒有妹妹也很好！;méiyǒu mèimei yě hěn hǎo!;No sisters is fine too!" },
        { if: [["兩個妹妹"], ["也有兩"]], say: "哇，你也有兩個妹妹！;wā, nǐ yě yǒu liǎng ge mèimei!;Wow, you've got two as well!" }
      ],
      qa: [
        { if: [["幾歲"]], say: "一個十八歲，一個二十歲。;yí ge shíbā suì, yí ge èrshí suì.;One's eighteen and one's twenty." },
        { if: [["叫什麼"], ["名字"]], say: "她們叫小玉跟小文。;tāmen jiào Xiǎoyù gēn Xiǎowén.;They're called Xiaoyu and Xiaowen." },
        { if: [["哥哥"], ["姐姐"], ["弟弟"]], say: "沒有，我只有兩個妹妹。;méiyǒu, wǒ zhǐ yǒu liǎng ge mèimei.;No, just the two younger sisters." }
      ] },
    { npc: "我們公司男生很多。;wǒmen gōngsī nánshēng hěn duō.;There are lots of guys in our company.", expect: [["對"], ["我們"], ["也"]], hint: "我們公司也是！;wǒmen gōngsī yě shì!;Ours too!", ok: "哈哈！;hāhā!;Haha!",
      reacts: [
        { if: [["女生很多"], ["女生多"]], say: "喔，你們公司女生很多！;ō, nǐmen gōngsī nǚshēng hěn duō!;Oh, lots of women at yours!" },
        { if: [["不多"], ["很少"]], say: "喔，這樣啊！;ō, zhèyàng a!;Oh, I see!" },
        { if: [["也"]], say: "哈哈，你們也是！;hāhā, nǐmen yě shì!;Haha, yours too!" }
      ],
      qa: [
        { if: [["女生"]], say: "女生大概有十個。;nǚshēng dàgài yǒu shí ge.;About ten women." },
        { if: [["幾個"], ["多少"]], say: "男生大概有二十個。;nánshēng dàgài yǒu èrshí ge.;About twenty guys." }
      ] }
  ]
},
{
  id: 4, zh: "來吃早飯", py: "lái chī zǎofàn", en: "Come and eat breakfast",
  goal: "Talk about food and drink; say what you want.",
  dialogue: [
    ["媽媽", "大文，來吃早飯。", "Dàwén, lái chī zǎofàn.", "Devin, come and have breakfast."],
    ["大文", "今天早飯有什麼？", "jīntiān zǎofàn yǒu shénme?", "What's for breakfast today?"],
    ["媽媽", "有牛奶、麵包，還有水果。", "yǒu niúnǎi, miànbāo, hái yǒu shuǐguǒ.", "There's milk, bread, and also fruit."],
    ["大文", "我還要喝果汁。", "wǒ hái yào hē guǒzhī.", "I also want some juice."]
  ],
  vocab: [
    "來|lái|to come|來 + verb = come and do it.",
    "吃|chī|to eat|",
    "喝|hē|to drink|",
    "早飯|zǎofàn|breakfast|In Taiwan 早餐 zǎocān is more common.",
    "午飯|wǔfàn|lunch|",
    "晚飯|wǎnfàn|dinner|",
    "今天|jīntiān|today|",
    "牛奶|niúnǎi|milk|",
    "麵包|miànbāo|bread|",
    "水果|shuǐguǒ|fruit|",
    "果汁|guǒzhī|juice|",
    "要|yào|to want|",
    "還有|hái yǒu|and there's also…|",
    "還要|hái yào|also want|"
  ],
  tw: [
    "早餐|zǎocān|breakfast|What Taiwan usually says (早餐店 = breakfast shop, on every street).",
    "豆漿|dòujiāng|soy milk|",
    "奶茶|nǎichá|milk tea|",
    "珍珠奶茶|zhēnzhū nǎichá|bubble tea|Taiwan's famous drink. Short: 珍奶 zhēnnǎi.",
    "一杯|yì bēi|a cup of|我要一杯奶茶.",
    "內用|nèiyòng|eat in|",
    "外帶|wàidài|take away|",
    "吃飽了嗎？|chī bǎo le ma?|have you eaten? (greeting)|A friendly “how are you” — answer 吃飽了！"
  ],
  sentences: [
    "大文|，|來|吃|早飯|。;Dàwén, lái chī zǎofàn.;Devin, come and have breakfast.",
    "今天|早飯|有|什麼|？;jīntiān zǎofàn yǒu shénme?;What's for breakfast today?",
    "有|牛奶|、|麵包|，|還有|水果|。;yǒu niúnǎi, miànbāo, hái yǒu shuǐguǒ.;There's milk, bread, and also fruit.",
    "我|還要|喝|果汁|。;wǒ hái yào hē guǒzhī.;I also want to drink juice.",
    "我|要|喝|果汁|，|還要|喝|牛奶|。;wǒ yào hē guǒzhī, hái yào hē niúnǎi.;I want juice, and milk as well.",
    "*我|要|一杯|奶茶|。;wǒ yào yì bēi nǎichá.;I'd like a milk tea.",
    "*內用|還是|外帶|？;nèiyòng háishì wàidài?;For here or to go?"
  ],
  grammar: [
    { t: "來 + verb", en: "An invitation: “come and …”. 來吃早飯 = come and eat breakfast.", ex: ["大文，來吃早飯。", "來喝果汁。"] },
    { t: "有什麼？ — 有 + noun", en: "“What is there?” Answer with 有 + the things.", ex: ["今天早飯有什麼？", "有牛奶和麵包。"] },
    { t: "…，還有…", en: "Adds the last item to a list: “…, and also …”.", ex: ["有牛奶、麵包，還有水果。"] },
    { t: "要…，還要…", en: "“I want …, and I also want …”. 還要 adds something more you want.", ex: ["我要喝果汁，還要喝牛奶。"] }
  ],
  roleplay: [
    { npc: "早安！你要吃什麼？;zǎo ān! nǐ yào chī shénme?;Good morning! What would you like to eat?", expect: [["要"], ["吃"]], hint: "我要麵包。;wǒ yào miànbāo.;I'd like bread.", ok: "好！;hǎo!;OK!",
      reacts: [
        { if: [["不要"], ["不吃"], ["不用"]], say: "好，沒問題！;hǎo, méi wèntí!;OK, no problem!" },
        { if: [["麵包"]], say: "好，麵包很好吃喔！;hǎo, miànbāo hěn hǎochī o!;Sure — the bread's really good!" },
        { if: [["蛋餅"], ["飯糰"], ["三明治"], ["水果"]], say: "好喔，馬上來！;hǎo o, mǎshàng lái!;Coming right up!" }
      ],
      qa: [
        { if: [["有什麼"], ["什麼好吃"]], say: "有麵包、蛋餅，還有水果。;yǒu miànbāo, dànbǐng, hái yǒu shuǐguǒ.;We've got bread, egg pancakes and fruit." },
        { if: [["多少錢"]], say: "麵包三十塊。;miànbāo sānshí kuài.;The bread's thirty dollars." },
        { if: [["你呢"], ["你要"]], say: "我吃過了，謝謝！;wǒ chī guò le, xièxie!;I've already eaten, thanks!" }
      ] },
    { npc: "你要喝什麼？;nǐ yào hē shénme?;What would you like to drink?", expect: [["要"], ["喝"], ["杯"]], hint: "我要一杯豆漿。;wǒ yào yì bēi dòujiāng.;A soy milk, please.", ok: "好喔！;hǎo o!;Sure!",
      reacts: [
        { if: [["不要"], ["不喝"], ["不用"]], say: "好，沒問題！;hǎo, méi wèntí!;OK, no problem!" },
        { if: [["奶茶"]], say: "好，我們的奶茶很好喝喔！;hǎo, wǒmen de nǎichá hěn hǎohē o!;Sure — our milk tea is great!" },
        { if: [["豆漿"], ["果汁"], ["牛奶"], ["咖啡"]], say: "好喔，馬上來！;hǎo o, mǎshàng lái!;Coming right up!" }
      ],
      qa: [
        { if: [["冰"], ["熱"]], say: "冰的、熱的都有喔！;bīng de, rè de dōu yǒu o!;We've got it iced or hot!" },
        { if: [["有什麼"]], say: "有豆漿、奶茶、果汁，還有咖啡。;yǒu dòujiāng, nǎichá, guǒzhī, hái yǒu kāfēi.;Soy milk, milk tea, juice and coffee." },
        { if: [["多少錢"]], say: "一杯二十五塊。;yì bēi èrshíwǔ kuài.;Twenty-five dollars a cup." }
      ] },
    { npc: "內用還是外帶？;nèiyòng háishì wàidài?;For here or to go?", expect: [["內用"], ["外帶"]], hint: "外帶，謝謝。;wàidài, xièxie.;To go, thanks.", ok: "好，請稍等。;hǎo, qǐng shāo děng.;OK, one moment.",
      reacts: [
        { if: [["外帶"]], say: "好，外帶，請稍等。;hǎo, wàidài, qǐng shāo děng.;OK, to go — one moment." },
        { if: [["內用"]], say: "好，請坐，等一下就來！;hǎo, qǐng zuò, děng yíxià jiù lái!;OK, take a seat — it'll be right over!" }
      ],
      qa: [
        { if: [["多少錢"], ["多少"]], say: "一共五十五塊。;yígòng wǔshíwǔ kuài.;That's fifty-five dollars altogether." },
        { if: [["多久"]], say: "大概五分鐘。;dàgài wǔ fēnzhōng.;About five minutes." },
        { if: [["坐哪"], ["哪裡"]], say: "那邊有位子。;nàbiān yǒu wèizi.;There are seats over there." }
      ] },
    { npc: "這是你的早餐！;zhè shì nǐ de zǎocān!;Here's your breakfast!", expect: [["謝"]], hint: "謝謝！;xièxie!;Thank you!", ok: "掰掰！;bāi bāi!;Bye!",
      reacts: [
        { if: [["掰"], ["再見"]], say: "掰掰，明天見！;bāi bāi, míngtiān jiàn!;Bye — see you tomorrow!" },
        { if: [["好吃"], ["好香"]], say: "謝謝，慢慢吃喔！;xièxie, mànmàn chī o!;Thanks — enjoy!" }
      ],
      qa: [
        { if: [["多少錢"]], say: "一共五十五塊。;yígòng wǔshíwǔ kuài.;That's fifty-five dollars altogether." },
        { if: [["幾點"]], say: "我們每天早上六點開喔！;wǒmen měi tiān zǎoshàng liù diǎn kāi o!;We open at six every morning!" }
      ] }
  ]
},
{
  id: 5, zh: "我喜歡夏天", py: "wǒ xǐhuān xiàtiān", en: "I like summer",
  goal: "Talk about weather and likes/dislikes; say “very”, “a bit”, “too”.",
  dialogue: [
    ["心美", "今天很冷！", "jīntiān hěn lěng!", "It's really cold today!"],
    ["大文", "我也覺得有一點冷。", "wǒ yě juéde yǒu yìdiǎn lěng.", "I think it's a bit cold too."],
    ["心美", "我不喜歡冬天，冬天太冷了。", "wǒ bù xǐhuān dōngtiān, dōngtiān tài lěng le.", "I don't like winter. Winter is too cold."],
    ["東明", "我喜歡夏天。", "wǒ xǐhuān xiàtiān.", "I like summer."],
    ["大文", "可是夏天太熱了。", "kěshì xiàtiān tài rè le.", "But summer is too hot."]
  ],
  vocab: [
    "很|hěn|very|Adjectives need 很 (or similar) — no 是.",
    "冷|lěng|cold|",
    "熱|rè|hot|",
    "覺得|juéde|to feel, to think|",
    "有一點|yǒu yìdiǎn|a little bit (usually negative)|",
    "太…了|tài…le|too …|",
    "喜歡|xǐhuān|to like|Taiwan keeps a full tone on 歡: xǐ-huān.",
    "不|bù|not|Becomes bú before a 4th tone: 不是 bú shì.",
    "冬天|dōngtiān|winter|",
    "夏天|xiàtiān|summer|",
    "可是|kěshì|but|"
  ],
  tw: [
    "好冷喔|hǎo lěng o|so cold!|好 + adjective + 喔 is how people really talk.",
    "熱死了|rè sǐ le|boiling hot (lit. hot to death)|",
    "有點|yǒu diǎn|a bit|People usually drop the 一: 有點冷.",
    "超|chāo|super|超熱 = super hot.",
    "天氣|tiānqì|weather|",
    "下雨|xià yǔ|to rain|",
    "颱風|táifēng|typhoon|Summer in Taiwan = typhoon season."
  ],
  sentences: [
    "今天|很|冷|！;jīntiān hěn lěng!;It's really cold today!",
    "我|也|覺得|有一點|冷|。;wǒ yě juéde yǒu yìdiǎn lěng.;I think it's a bit cold too.",
    "我|不|喜歡|冬天|。;wǒ bù xǐhuān dōngtiān.;I don't like winter.",
    "冬天|太|冷|了|。;dōngtiān tài lěng le.;Winter is too cold.",
    "可是|夏天|太|熱|了|。;kěshì xiàtiān tài rè le.;But summer is too hot.",
    "爸爸|喜歡|夏天|，|可是|媽媽|不|喜歡|。;bàba xǐhuān xiàtiān, kěshì māma bù xǐhuān.;Dad likes summer, but Mum doesn't.",
    "*今天|好|熱|喔|！;jīntiān hǎo rè o!;It's so hot today!",
    "*臺灣|的|夏天|超|熱|。;Táiwān de xiàtiān chāo rè.;Summer in Taiwan is super hot."
  ],
  grammar: [
    { t: "很 + adjective", en: "Say 今天很冷, NOT 今天是冷. Adjectives work like verbs, and 很 is the normal link (it's often weaker than English “very”).", ex: ["今天很冷！"] },
    { t: "有一點 vs 太…了", en: "有一點 + adj = a bit (mildly unpleasant). 太 + adj + 了 = too much.", ex: ["我覺得有一點冷。", "冬天太冷了。"] },
    { t: "不 + verb", en: "不 makes a verb or adjective negative. Before a 4th tone it changes to bú: 不是 bú shì, 不熱 bú rè.", ex: ["我不喜歡冬天。"] },
    { t: "可是 = but", en: "Starts the second half to show contrast.", ex: ["爸爸喜歡夏天，可是媽媽不喜歡。"] }
  ],
  roleplay: [
    { npc: "今天好冷喔！;jīntiān hǎo lěng o!;It's so cold today!", expect: [["冷"]], hint: "對啊，我也覺得有一點冷。;duì a, wǒ yě juéde yǒu yìdiǎn lěng.;Yeah, I think it's a bit cold too.", ok: "😊",
      reacts: [
        { if: [["不冷"]], say: "真的嗎？我覺得很冷耶！;zhēn de ma? wǒ juéde hěn lěng ye!;Really? I think it's freezing!" },
        { if: [["有一點"], ["有點"]], say: "對，有一點冷。;duì, yǒu yìdiǎn lěng.;Yes, a bit chilly." },
        { if: [["很冷"], ["好冷"], ["太冷"], ["超冷"]], say: "對啊，冷死了！;duì a, lěng sǐ le!;Yeah, it's freezing!" }
      ],
      qa: [
        { if: [["幾度"]], say: "我不知道幾度，可是好冷！;wǒ bù zhīdào jǐ dù, kěshì hǎo lěng!;No idea how many degrees, but it's cold!" },
        { if: [["你冷"], ["你呢"]], say: "我很冷！;wǒ hěn lěng!;I'm freezing!" }
      ] },
    { npc: "你喜歡夏天嗎？;nǐ xǐhuān xiàtiān ma?;Do you like summer?", expect: [["喜歡"]], hint: "我喜歡夏天。/ 我不喜歡夏天，夏天太熱了。;wǒ xǐhuān xiàtiān. / wǒ bù xǐhuān xiàtiān, xiàtiān tài rè le.;I like it. / I don't — it's too hot.", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["不喜歡冬天"]], say: "我也是！我很喜歡夏天！;wǒ yě shì! wǒ hěn xǐhuān xiàtiān!;Same! I love summer!" },
        { if: [["不喜歡"]], say: "真的嗎？我很喜歡夏天耶！;zhēn de ma? wǒ hěn xǐhuān xiàtiān ye!;Really? I love summer!" },
        { if: [["喜歡冬天"]], say: "喔，你喜歡冬天啊！;ō, nǐ xǐhuān dōngtiān a!;Oh, you like winter!" },
        { if: [["喜歡"]], say: "我也是！我很喜歡夏天！;wǒ yě shì! wǒ hěn xǐhuān xiàtiān!;Me too! I love summer!" }
      ],
      qa: [
        { if: [["為什麼"]], say: "夏天可以吃冰啊！;xiàtiān kěyǐ chī bīng a!;You can have shaved ice in summer!" },
        { if: [["冬天"]], say: "冬天太冷了，我不喜歡。;dōngtiān tài lěng le, wǒ bù xǐhuān.;Winter's too cold — I don't like it." },
        { if: [["你呢"], ["你喜歡"]], say: "我很喜歡夏天！;wǒ hěn xǐhuān xiàtiān!;I love summer!" }
      ] },
    { npc: "英國的冬天很冷嗎？;Yīngguó de dōngtiān hěn lěng ma?;Is winter in the UK cold?", expect: [["冷"], ["很"]], hint: "很冷，可是我喜歡。;hěn lěng, kěshì wǒ xǐhuān.;Very cold, but I like it.", ok: "哇！;wa!;Wow!",
      reacts: [
        { if: [["不冷"], ["不太冷"], ["不很"]], say: "喔，不冷啊！;ō, bù lěng a!;Oh, not cold, then!" },
        { if: [["下雨"], ["雨"]], say: "聽說英國常常下雨！;tīngshuō Yīngguó chángcháng xià yǔ!;I hear it rains a lot in the UK!" },
        { if: [["有一點"], ["有點"]], say: "喔，有一點冷啊。;ō, yǒu yìdiǎn lěng a.;Oh, a bit cold, then." },
        { if: [["不喜歡"]], say: "我也不喜歡冷！;wǒ yě bù xǐhuān lěng!;I don't like the cold either!" },
        { if: [["喜歡"]], say: "哇，你不怕冷耶！;wā, nǐ bú pà lěng ye!;Wow, you don't mind the cold!" }
      ],
      qa: [
        { if: [["下雪"]], say: "臺灣只有高山上會下雪。;Táiwān zhǐ yǒu gāoshān shàng huì xià xuě.;In Taiwan it only snows up in the high mountains." },
        { if: [["去過"]], say: "還沒，我很想去！;hái méi, wǒ hěn xiǎng qù!;Not yet — I'd love to go!" },
        { if: [["臺灣"], ["台灣"]], say: "臺灣的冬天不太冷。;Táiwān de dōngtiān bú tài lěng.;Winters in Taiwan aren't too cold." }
      ] }
  ]
},
{
  id: 6, zh: "我的生日", py: "wǒ de shēngrì", en: "My birthday",
  goal: "Say dates, invite someone, use 的, 快到了 and 好不好.",
  dialogue: [
    ["大文", "我的生日快到了，來我家吃蛋糕，好不好？", "wǒ de shēngrì kuài dào le, lái wǒ jiā chī dàngāo, hǎo bù hǎo?", "My birthday is coming up. Come to my place for cake, OK?"],
    ["心美", "好，你的生日是幾月幾號？", "hǎo, nǐ de shēngrì shì jǐ yuè jǐ hào?", "Sure! What date is your birthday?"],
    ["大文", "我的生日是十一月二十八號，你呢？", "wǒ de shēngrì shì shíyī yuè èrshíbā hào, nǐ ne?", "It's 28 November. What about yours?"],
    ["心美", "我的生日是九月三十號。你喜歡什麼禮物？", "wǒ de shēngrì shì jiǔ yuè sānshí hào. nǐ xǐhuān shénme lǐwù?", "Mine is 30 September. What presents do you like?"],
    ["大文", "我喜歡玩具和漫畫書。", "wǒ xǐhuān wánjù hàn mànhuà shū.", "I like toys and comic books."]
  ],
  vocab: [
    "的|de|’s (possession)|我的 = my, 你的 = your.",
    "生日|shēngrì|birthday|",
    "快到了|kuài dào le|is coming soon|",
    "蛋糕|dàngāo|cake|",
    "好不好|hǎo bù hǎo|OK? / shall we?|",
    "好|hǎo|OK; good|",
    "月|yuè|month|十一月 = November (month 11).",
    "號|hào|day of the month|",
    "禮物|lǐwù|present, gift|",
    "玩具|wánjù|toy|",
    "漫畫書|mànhuà shū|comic book|",
    "書|shū|book|",
    "十一|shíyī|eleven|", "二十八|èrshíbā|twenty-eight|", "三十|sānshí|thirty|"
  ],
  tw: [
    "生日快樂|shēngrì kuàilè|happy birthday|",
    "慶生|qìngshēng|to celebrate a birthday|",
    "幾號|jǐ hào|what date?|In casual talk the month is often skipped.",
    "下個月|xià ge yuè|next month|",
    "禮拜六|lǐbài liù|Saturday|Taiwan says 禮拜 more than 星期 in daily life.",
    "要不要|yào bú yào|do you want to…?|要不要來我家？"
  ],
  sentences: [
    "我|的|生日|快到了|。;wǒ de shēngrì kuài dào le.;My birthday is coming up.",
    "來|我|家|吃|蛋糕|，|好不好|？;lái wǒ jiā chī dàngāo, hǎo bù hǎo?;Come to my place for cake, OK?",
    "你|的|生日|是|幾|月|幾|號|？;nǐ de shēngrì shì jǐ yuè jǐ hào?;What date is your birthday?",
    "我|的|生日|是|十一月|二十八號|。;wǒ de shēngrì shì shíyī yuè èrshíbā hào.;My birthday is 28 November.",
    "你|喜歡|什麼|禮物|？;nǐ xǐhuān shénme lǐwù?;What presents do you like?",
    "我|喜歡|玩具|和|漫畫書|。;wǒ xǐhuān wánjù hàn mànhuà shū.;I like toys and comic books.",
    "*生日|快樂|！;shēngrì kuàilè!;Happy birthday!",
    "*禮拜六|要不要|來|我|家|？;lǐbài liù yào bú yào lái wǒ jiā?;Do you want to come over on Saturday?"
  ],
  grammar: [
    { t: "的 = ’s", en: "Marks possession: 我的生日 = my birthday, 大文的禮物 = Devin's present.", ex: ["我的生日快到了。"] },
    { t: "…快到了", en: "“… is almost here”. Put the event first.", ex: ["夏天快到了！", "媽媽的生日快到了。"] },
    { t: "…，好不好？", en: "Turns a suggestion into a friendly question, like “…, OK?” Answer 好 or 好啊.", ex: ["來我家吃蛋糕，好不好？"] },
    { t: "Dates: 月 + 號", en: "Big to small: month first, then day — the opposite of British order. 28 November = 十一月二十八號.", ex: ["我的生日是九月三十號。"] }
  ],
  roleplay: [
    { npc: "我的生日快到了，來我家吃蛋糕，好不好？;wǒ de shēngrì kuài dào le, lái wǒ jiā chī dàngāo, hǎo bù hǎo?;My birthday's coming — come for cake, OK?", expect: [["好"]], hint: "好啊！;hǎo a!;Sure!", ok: "太好了！;tài hǎo le!;Great!",
      reacts: [
        { if: [["不好意思"], ["不行"], ["不能"], ["沒空"], ["不好"]], say: "沒關係，下次吧！;méi guānxi, xià cì ba!;No worries — next time!" },
        { if: [["禮物"]], say: "人來就好，不用禮物！;rén lái jiù hǎo, búyòng lǐwù!;Just come — no presents needed!" }
      ],
      qa: [
        { if: [["幾號"], ["什麼時候"], ["哪一天"]], say: "下個禮拜六！;xià ge lǐbài liù!;Next Saturday!" },
        { if: [["幾點"]], say: "晚上七點喔！;wǎnshàng qī diǎn o!;Seven in the evening!" },
        { if: [["幾歲"]], say: "秘密！;mìmì!;That's a secret!" },
        { if: [["蛋糕"]], say: "巧克力蛋糕！;qiǎokèlì dàngāo!;Chocolate cake!" }
      ] },
    { npc: "你的生日是幾月幾號？;nǐ de shēngrì shì jǐ yuè jǐ hào?;What date is your birthday?", expect: [["月"], ["號"]], hint: "我的生日是 ___ 月 ___ 號。;wǒ de shēngrì shì ___ yuè ___ hào.;My birthday is ___.", ok: "記住了！;jìzhù le!;Got it — I'll remember!",
      reacts: [
        { if: [["十一月"], ["九月"], ["十月"], ["11月"], ["9月"], ["10月"]], say: "秋天的生日！;qiūtiān de shēngrì!;An autumn birthday!" },
        { if: [["十二月"], ["一月"], ["二月"], ["12月"], ["1月"], ["2月"]], say: "冬天的生日！;dōngtiān de shēngrì!;A winter birthday!" },
        { if: [["六月"], ["七月"], ["八月"], ["6月"], ["7月"], ["8月"]], say: "夏天的生日！;xiàtiān de shēngrì!;A summer birthday!" },
        { if: [["三月"], ["四月"], ["五月"], ["3月"], ["4月"], ["5月"]], say: "春天的生日！;chūntiān de shēngrì!;A spring birthday!" }
      ],
      qa: [
        { if: [["幾歲"]], say: "秘密喔！;mìmì o!;That's a secret!" },
        { if: [["你呢"], ["你的生日"]], say: "就是下個禮拜六啊！;jiù shì xià ge lǐbài liù a!;It's next Saturday!" }
      ] },
    { npc: "你喜歡什麼禮物？;nǐ xǐhuān shénme lǐwù?;What presents do you like?", expect: [["喜歡"]], hint: "我喜歡書。;wǒ xǐhuān shū.;I like books.", ok: "好！;hǎo!;OK!",
      reacts: [
        { if: [["漫畫"]], say: "我也喜歡漫畫書！;wǒ yě xǐhuān mànhuà shū!;I love comic books too!" },
        { if: [["書"]], say: "我也喜歡看書！;wǒ yě xǐhuān kàn shū!;I love reading too!" },
        { if: [["玩具"]], say: "哈哈，大人也喜歡玩具！;hāhā, dàrén yě xǐhuān wánjù!;Haha, grown-ups like toys too!" }
      ],
      qa: [
        { if: [["要什麼"]], say: "你來就好！;nǐ lái jiù hǎo!;You coming is enough!" },
        { if: [["你呢"], ["你喜歡"]], say: "我喜歡好吃的蛋糕！;wǒ xǐhuān hǎochī de dàngāo!;I like yummy cake!" }
      ] },
    { npc: "（Say happy birthday to Xiaomei!）;;", expect: [["生日快樂"], ["快樂"]], hint: "生日快樂！;shēngrì kuàilè!;Happy birthday!", ok: "謝謝！🎂;xièxie!;Thank you!",
      reacts: [
        { if: [["禮物"]], say: "哇，謝謝你的禮物！;wā, xièxie nǐ de lǐwù!;Wow, thanks for the present!" },
        { if: [["蛋糕"]], say: "來，一起吃蛋糕吧！;lái, yìqǐ chī dàngāo ba!;Come on, let's have some cake!" }
      ],
      qa: [
        { if: [["幾歲"]], say: "秘密喔！;mìmì o!;That's a secret!" },
        { if: [["願望"], ["許願"]], say: "我希望每天都很快樂！;wǒ xīwàng měi tiān dōu hěn kuàilè!;I wish to be happy every day!" }
      ] }
  ]
},
{
  id: 7, zh: "一起畫圖吧！", py: "yìqǐ huà tú ba!", en: "Let's draw together!",
  goal: "Suggest doing things together, ask yes/no questions, say what you can do.",
  dialogue: [
    ["大文", "心美，我們一起畫圖吧！", "Xīnměi, wǒmen yìqǐ huà tú ba!", "May, let's draw together!"],
    ["心美", "好，你會畫雪人嗎？", "hǎo, nǐ huì huà xuěrén ma?", "OK! Can you draw a snowman?"],
    ["大文", "會，我畫頭、眼睛和鼻子。", "huì, wǒ huà tóu, yǎnjīng hàn bízi.", "Yes, I'll draw the head, eyes and nose."],
    ["心美", "我畫身體和手。", "wǒ huà shēntǐ hàn shǒu.", "I'll draw the body and hands."],
    ["大文", "你看！雪人的身體太大了。", "nǐ kàn! xuěrén de shēntǐ tài dà le.", "Look! The snowman's body is too big."],
    ["心美", "可是眼睛太小了。", "kěshì yǎnjīng tài xiǎo le.", "But the eyes are too small."]
  ],
  vocab: [
    "一起|yìqǐ|together|",
    "畫圖|huà tú|to draw a picture|",
    "吧|ba|let's… (suggestion)|",
    "會|huì|can (a learned skill)|",
    "嗎|ma|yes/no question marker|Add to the end of any statement.",
    "雪人|xuěrén|snowman|",
    "頭|tóu|head|",
    "眼睛|yǎnjīng|eyes|",
    "鼻子|bízi|nose|",
    "身體|shēntǐ|body|",
    "手|shǒu|hand|",
    "看|kàn|to look, watch|",
    "大|dà|big|",
    "小|xiǎo|small|"
  ],
  tw: [
    "走吧|zǒu ba|let's go|",
    "好啊|hǎo a|sure!|",
    "中文|zhōngwén|Chinese language|Taiwan also says 華語 huáyǔ or 國語 guóyǔ.",
    "說|shuō|to speak, say|",
    "一點點|yìdiǎndiǎn|a tiny bit|我會說一點點中文.",
    "不會|bú huì|can't|",
    "拍照|pāi zhào|take photos|",
    "咖啡|kāfēi|coffee|"
  ],
  sentences: [
    "我們|一起|畫圖|吧|！;wǒmen yìqǐ huà tú ba!;Let's draw together!",
    "你|會|畫|雪人|嗎|？;nǐ huì huà xuěrén ma?;Can you draw a snowman?",
    "我|畫|頭|、|眼睛|和|鼻子|。;wǒ huà tóu, yǎnjīng hàn bízi.;I'll draw the head, eyes and nose.",
    "雪人|的|身體|太|大|了|。;xuěrén de shēntǐ tài dà le.;The snowman's body is too big.",
    "可是|眼睛|太|小|了|。;kěshì yǎnjīng tài xiǎo le.;But the eyes are too small.",
    "*你|會|說|中文|嗎|？;nǐ huì shuō zhōngwén ma?;Can you speak Chinese?",
    "*我|會|說|一點點|中文|。;wǒ huì shuō yìdiǎndiǎn zhōngwén.;I can speak a little Chinese.",
    "*我們|一起|去|喝|咖啡|吧|！;wǒmen yìqǐ qù hē kāfēi ba!;Let's go for a coffee!"
  ],
  grammar: [
    { t: "一起 + verb + 吧", en: "“Let's … together!” 吧 at the end makes it a suggestion.", ex: ["我們一起畫圖吧！", "走吧！"] },
    { t: "會 + verb", en: "Can do something because you learned how (draw, swim, speak Chinese).", ex: ["你會畫雪人嗎？", "我會說一點點中文。"] },
    { t: "Statement + 嗎？", en: "Add 嗎 to any statement to make a yes/no question. There's no word for “yes”: answer by repeating the verb — 會 / 不會, 是 / 不是.", ex: ["你會畫雪人嗎？ — 會！"] }
  ],
  roleplay: [
    { npc: "你會說中文嗎？;nǐ huì shuō zhōngwén ma?;Can you speak Chinese?", expect: [["會"]], hint: "會，我會說一點點中文。;huì, wǒ huì shuō yìdiǎndiǎn zhōngwén.;Yes, a little.", ok: "你說得很好！;nǐ shuō de hěn hǎo!;You speak well!",
      reacts: [
        { if: [["不會"], ["不太會"]], say: "你會啊！你說得很好！;nǐ huì a! nǐ shuō de hěn hǎo!;You can! You speak well!" },
        { if: [["一點"]], say: "一點點也很好！;yìdiǎndiǎn yě hěn hǎo!;A little is great too!" }
      ],
      qa: [
        { if: [["英文"]], say: "我會說一點點英文。;wǒ huì shuō yìdiǎndiǎn Yīngwén.;I speak a little English." },
        { if: [["你呢"], ["你會"]], say: "我會說中文跟台語。;wǒ huì shuō zhōngwén gēn Táiyǔ.;I speak Mandarin and Taiwanese." }
      ] },
    { npc: "你會畫圖嗎？;nǐ huì huà tú ma?;Can you draw?", expect: [["會"]], hint: "不會。/ 會！;bú huì. / huì!;No. / Yes!", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["不會"]], say: "哈哈，沒關係！;hāhā, méi guānxi!;Haha, no worries!" },
        { if: [["一點"]], say: "一點點也很好！;yìdiǎndiǎn yě hěn hǎo!;A little is great too!" },
        { if: [["會"]], say: "哇，好棒！;wā, hǎo bàng!;Wow, great!" }
      ],
      qa: [
        { if: [["畫什麼"]], say: "我們畫雪人吧！;wǒmen huà xuěrén ba!;Let's draw a snowman!" },
        { if: [["你呢"], ["你會"]], say: "我會畫雪人，哈哈！;wǒ huì huà xuěrén, hāhā!;I can draw a snowman, haha!" }
      ] },
    { npc: "我們一起去喝咖啡吧！;wǒmen yìqǐ qù hē kāfēi ba!;Let's go for a coffee!", expect: [["好"], ["走"]], hint: "好啊，走吧！;hǎo a, zǒu ba!;Sure, let's go!", ok: "走吧！☕;zǒu ba!;Let's go!",
      reacts: [
        { if: [["不好意思"], ["不行"], ["沒空"], ["不要"]], say: "沒關係，下次吧！;méi guānxi, xià cì ba!;No worries — next time!" },
        { if: [["茶"]], say: "好，你喝茶，我喝咖啡！;hǎo, nǐ hē chá, wǒ hē kāfēi!;OK — tea for you, coffee for me!" }
      ],
      qa: [
        { if: [["哪"]], say: "旁邊有一家咖啡店。;pángbiān yǒu yì jiā kāfēidiàn.;There's a café just nearby." },
        { if: [["幾點"], ["什麼時候"]], say: "現在就走吧！;xiànzài jiù zǒu ba!;Let's go right now!" },
        { if: [["誰請"], ["你請"], ["請客"]], say: "今天我請你！;jīntiān wǒ qǐng nǐ!;My treat today!" }
      ] }
  ]
},
{
  id: 8, zh: "下課以後做什麼？", py: "xiàkè yǐhòu zuò shénme?", en: "What do you do after class?",
  goal: "Talk about hobbies, routines and how often you do things.",
  dialogue: [
    ["心美", "下課以後你們常常做什麼？", "xiàkè yǐhòu nǐmen chángcháng zuò shénme?", "What do you usually do after class?"],
    ["大文", "我常常打球和跑步。", "wǒ chángcháng dǎ qiú hàn pǎobù.", "I often play ball games and go running."],
    ["東明", "我喜歡唱歌和跳舞，心美呢？", "wǒ xǐhuān chànggē hàn tiàowǔ, Xīnměi ne?", "I like singing and dancing. What about you, May?"],
    ["心美", "我喜歡看電視，也喜歡聽音樂。", "wǒ xǐhuān kàn diànshì, yě xǐhuān tīng yīnyuè.", "I like watching TV, and I also like listening to music."],
    ["大文", "我覺得運動很好，我常常運動。", "wǒ juéde yùndòng hěn hǎo, wǒ chángcháng yùndòng.", "I think exercise is good. I exercise a lot."]
  ],
  vocab: [
    "下課|xiàkè|to finish class|",
    "以後|yǐhòu|after|Goes after the event: 下課以後.",
    "常常|chángcháng|often|",
    "做|zuò|to do, make|",
    "打球|dǎ qiú|to play a ball game|",
    "跑步|pǎobù|to go running|",
    "唱歌|chànggē|to sing|",
    "跳舞|tiàowǔ|to dance|",
    "看電視|kàn diànshì|to watch TV|",
    "聽音樂|tīng yīnyuè|to listen to music|",
    "運動|yùndòng|to exercise; sport|"
  ],
  tw: [
    "下班|xiàbān|to finish work|下班以後 = after work.",
    "週末|zhōumò|weekend|",
    "唱KTV|chàng KTV|go to karaoke|A huge Taiwan pastime.",
    "追劇|zhuī jù|binge-watch dramas|",
    "爬山|pá shān|to go hiking|",
    "逛夜市|guàng yèshì|stroll a night market|",
    "打籃球|dǎ lánqiú|play basketball|"
  ],
  sentences: [
    "下課|以後|你們|常常|做|什麼|？;xiàkè yǐhòu nǐmen chángcháng zuò shénme?;What do you usually do after class?",
    "我|常常|打球|和|跑步|。;wǒ chángcháng dǎ qiú hàn pǎobù.;I often play ball games and go running.",
    "我|喜歡|唱歌|和|跳舞|。;wǒ xǐhuān chànggē hàn tiàowǔ.;I like singing and dancing.",
    "我|喜歡|看電視|，|也|喜歡|聽音樂|。;wǒ xǐhuān kàn diànshì, yě xǐhuān tīng yīnyuè.;I like watching TV and also listening to music.",
    "我|覺得|運動|很|好|。;wǒ juéde yùndòng hěn hǎo.;I think exercise is good.",
    "*下班|以後|你|喜歡|做|什麼|？;xiàbān yǐhòu nǐ xǐhuān zuò shénme?;What do you like to do after work?",
    "*週末|我|常常|去|爬山|。;zhōumò wǒ chángcháng qù pá shān.;At weekends I often go hiking."
  ],
  grammar: [
    { t: "Event + 以後", en: "“After …” comes at the START of the sentence in Chinese: 下課以後我… = After class, I …", ex: ["下課以後我常常運動。"] },
    { t: "常常 + verb", en: "Frequency words go before the verb.", ex: ["我常常打球。"] },
    { t: "喜歡 + verb", en: "喜歡 can be followed directly by an activity: 喜歡唱歌 = like singing.", ex: ["我喜歡唱歌和跳舞。"] },
    { t: "…做什麼？", en: "“What do you do …?” Put the time first, then 做什麼 at the end.", ex: ["下班以後你喜歡做什麼？"] }
  ],
  roleplay: [
    { npc: "下班以後你喜歡做什麼？;xiàbān yǐhòu nǐ xǐhuān zuò shénme?;What do you like to do after work?", expect: [["喜歡"], ["常常"]], hint: "下班以後我喜歡跑步。;xiàbān yǐhòu wǒ xǐhuān pǎobù.;After work I like running.", ok: "很好！;hěn hǎo!;Nice!",
      reacts: [
        { if: [["跑步"], ["打球"], ["運動"], ["游泳"]], say: "哇，你很喜歡運動！;wā, nǐ hěn xǐhuān yùndòng!;Wow, you're sporty!" },
        { if: [["睡覺"], ["在家"], ["電視"], ["休息"]], say: "在家休息也很好！;zài jiā xiūxí yě hěn hǎo!;Relaxing at home is nice too!" },
        { if: [["音樂"], ["唱歌"], ["跳舞"]], say: "我也喜歡聽音樂！;wǒ yě xǐhuān tīng yīnyuè!;I love music too!" }
      ],
      qa: [
        { if: [["你呢"], ["你喜歡"]], say: "我喜歡去逛夜市！;wǒ xǐhuān qù guàng yèshì!;I like going to night markets!" }
      ] },
    { npc: "你常常運動嗎？;nǐ chángcháng yùndòng ma?;Do you exercise often?", expect: [["常常"], ["運動"], ["不"]], hint: "我常常運動。;wǒ chángcháng yùndòng.;I exercise often.", ok: "喔，了解！;ō, liǎojiě!;Oh, I see!",
      reacts: [
        { if: [["不常"], ["不運動"], ["不太"], ["很少"], ["沒有"], ["不喜歡"]], say: "沒關係，走路也是運動！;méi guānxi, zǒulù yě shì yùndòng!;No worries — walking counts too!" },
        { if: [["每天"], ["常常"]], say: "哇，你好棒！;wā, nǐ hǎo bàng!;Wow, good for you!" },
        { if: [["有時候"], ["週末"]], say: "有時候運動也很好！;yǒu shíhòu yùndòng yě hěn hǎo!;Sometimes is good too!" }
      ],
      qa: [
        { if: [["什麼運動"]], say: "我喜歡騎腳踏車。;wǒ xǐhuān qí jiǎotàchē.;I like cycling." },
        { if: [["你呢"], ["你常常"]], say: "我不常運動，可是我常常走路！;wǒ bù cháng yùndòng, kěshì wǒ chángcháng zǒulù!;Not much — but I walk a lot!" }
      ] },
    { npc: "週末我們一起去逛夜市吧！;zhōumò wǒmen yìqǐ qù guàng yèshì ba!;Let's go to the night market at the weekend!", expect: [["好"], ["走"]], hint: "好啊！;hǎo a!;Sure!", ok: "太好了！🏮;tài hǎo le!;Great!",
      reacts: [
        { if: [["不好意思"], ["不行"], ["沒空"], ["不要"]], say: "沒關係，下次吧！;méi guānxi, xià cì ba!;No worries — next time!" },
        { if: [["吃"]], say: "對，夜市有很多好吃的！;duì, yèshì yǒu hěn duō hǎochī de!;Yes — night markets have loads of good food!" }
      ],
      qa: [
        { if: [["吃什麼"]], say: "雞排、臭豆腐，還有珍珠奶茶！;jīpái, chòudòufǔ, hái yǒu zhēnzhū nǎichá!;Fried chicken, stinky tofu and bubble tea!" },
        { if: [["幾點"], ["什麼時候"]], say: "禮拜六晚上七點！;lǐbài liù wǎnshàng qī diǎn!;Saturday, seven p.m.!" },
        { if: [["哪"]], say: "我們去士林夜市吧！;wǒmen qù Shìlín yèshì ba!;Let's go to Shilin Night Market!" }
      ] }
  ]
}
];

const FAQ = [
  ["The four tones (and the light tone)", "Mandarin has four tones plus a light tone. ā = high and flat; á = rising, like a question “eh?”; ǎ = low dip; à = sharp fall, like a firm “No!”. ma (no mark) = short and light. Tones change meaning: mā 媽 (mum) vs mǎ 馬 (horse). Tip: exaggerate them at first — native speakers will understand you much better."],
  ["How is Taiwan Mandarin different?", "Same language, different flavour. Taiwan Mandarin: uses traditional characters (書, not 书); uses fewer light tones (喜歡 xǐ-huān, 名字 míng-zì); says 和 as hàn; softens sentences with 喔 o, 啦 la, 耶 ye; and has its own words: 早餐 (breakfast), 禮拜 (week), 掰掰 (bye-bye), 好 + adjective + 喔 (好冷喔!). This app teaches the Taiwan way and marks extras with 🇹🇼."],
  ["Why do I need 個 between numbers and nouns?", "Chinese counts things with a measure word: 三個人 (three people). 個 is the general one and works for most people and many things. You'll meet others later (一杯奶茶 = a cup of milk tea). If unsure, 個 is a safe guess."],
  ["嗎 vs 呢 — what's the difference?", "嗎 turns a statement into a yes/no question: 你是老師嗎？ (Are you a teacher?). 呢 bounces a question back or asks “what about …?”: 我是英國人，你呢？ (I'm British — and you?). Never use both in one question."],
  ["How do I say “yes” and “no”?", "There's no single word. Repeat the verb: 你會說中文嗎？ — 會 (can) / 不會 (can't). 你是老師嗎？ — 是 / 不是. In Taiwan, 對 duì (right) and 對啊 are very common ways to agree."],
  ["不 changes tone?", "不 is normally bù, but before another 4th-tone syllable it becomes bú: 不是 bú shì, 不要 bú yào. Similarly 一 becomes yí before a 4th tone (一個 yí ge) and yì before others (一起 yìqǐ)."],
  ["What does 了 do?", "In 太…了 it is part of the pattern “too …”. In 快到了 it shows a change is about to happen. Don't translate 了 as English past tense — learn it pattern by pattern."],
  ["Word order", "Chinese is mostly Subject–Verb–Object like English, but time and place come BEFORE the verb: 下班以後我常常跑步 (After work I often run). Question words stay where the answer would be: 你叫什麼名字？ → 我叫 May."],
  ["How does the speaking check work?", "Tap 🎤, say the sentence, and the app compares what it heard with the target. Characters it heard correctly turn green; missed ones turn red. Speak clearly at normal speed. Works best in Chrome (Android / computer) and Safari (iPhone). If your browser can't listen, you can type or mark it yourself."],
  ["How does the Mistakes book work?", "Anything you get wrong goes into Mistakes. It keeps coming back in your daily practice until you get it right twice in a row — then it's removed automatically. You can also practise only your mistakes."],
  ["Moving between phone and computer", "Progress is saved on each device. To move it: Settings ⚙️ → Copy progress code on one device, then Settings → Paste progress code on the other."]
];
