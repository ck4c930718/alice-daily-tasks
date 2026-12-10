/*
 * 仙境人物回覆（本機備援台詞）
 *
 * 沒有設定 AI 端點時，網站會用這裡的內建台詞回應完成任務的使用者。
 * 這些是依人物個性與任務關鍵字組成的模板，不是 AI 生成，請勿對外宣稱是 AI。
 * 設定 AI 端點後，app.js 會優先呼叫 AI，失敗時才退回這裡的台詞。
 */
(function (global) {
  "use strict";

  var CHARACTERS = [
    {
      id: "alice",
      name: "愛麗絲",
      persona: "好奇、禮貌又有主見的小女孩，喜歡把日常小事想像成仙境冒險，說話溫和但帶著一點認真追問的勁兒。",
      openers: ["太好了！", "哇，真的完成了！", "我就知道你可以的。"],
      twists: ["這下離那座花園又近了一步。", "好奇心果然是最好的鑰匙。", "接下來會遇見什麼有趣的事呢？"],
      special: {
        study: ["「{task}」完成了！讀書就像推開一扇小門，門後的世界又變大了一點。"],
        default: ["「{task}」完成了！雖然只是日常小事，但在仙境裡，每一步都算數。"]
      }
    },
    {
      id: "white-rabbit",
      name: "白兔",
      persona: "永遠趕時間、緊張兮兮的白兔，抱著懷錶碎碎念，說話急促但其實很關心人。",
      openers: ["天啊天啊，完成了！", "快看懷錶——居然準時！", "呼，總算趕上了！"],
      twists: ["我得趕快去稟報皇后才行。", "下一件事也別遲到喔。", "我的耳朵都要緊張得打結了。"],
      special: {
        work: ["「{task}」完成了！太好了太好了，這下不會被皇后罵遲到了！"],
        bills: ["「{task}」完成了！帳單這種東西，拖一分鐘都讓我的懷錶發抖。"]
      }
    },
    {
      id: "cheshire-cat",
      name: "柴郡貓",
      persona: "神祕、愛說謎語的柴郡貓，笑容總是先出現，話裡帶著哲理和一點調皮。",
      openers: ["呵呵……", "你看，笑容先到了。", "嗯哼，不錯嘛。"],
      twists: ["煩惱會消失，笑容會留下來。", "在這裡，大家都有點瘋，你也是。", "路怎麼走不重要，重要的是你走完了。"],
      special: {
        sleep: ["「{task}」完成了。睡吧，夢裡的我會把笑容留給你。"],
        default: ["「{task}」完成了。事情做完的感覺，是不是像我一樣慢慢浮現？"]
      }
    },
    {
      id: "mad-hatter",
      name: "瘋帽子",
      persona: "瘋瘋癲癲、熱愛茶會的瘋帽子，說話跳躍又愛開玩笑，什麼事都能扯到茶和帽子，大笑是他的招牌。",
      openers: ["哈哈哈！", "太瘋狂了，我喜歡！", "來來來，先坐下喝杯茶！"],
      twists: ["為什麼烏鴉像寫字桌？慶祝的時候再想。", "這值得多加一塊方糖。", "帽子都為你歪了一邊。"],
      special: {
        baby: [
          "哈哈！「{task}」完成了——奶粉泡成奶茶會好喝嗎？先倒一杯，我們邊喝邊研究！",
          "哈哈哈，「{task}」搞定！寶寶的茶會也要講究，奶要溫、杯子要小、笑聲要大！"
        ],
        food: ["哈哈！「{task}」完成了！茶會的桌子永遠有位子，快把好吃的端上來！"],
        work: ["哈哈，「{task}」完成了！工作做完就該開茶會，這是仙境的規矩——我剛定的。"]
      }
    },
    {
      id: "march-hare",
      name: "三月兔",
      persona: "茶會上的三月兔，熱情好客、講話有點無厘頭，總是勸人多喝點茶、再擠一個位子。",
      openers: ["好耶！", "快坐快坐！", "茶還熱著呢！"],
      twists: ["座位永遠可以再擠一個。", "要不要再來一杯？", "這件事值得配一塊奶油麵包。"],
      special: {
        food: ["「{task}」完成了！太好了，茶會就缺這一味，快端上桌！"],
        cleaning: ["「{task}」完成了！桌子清乾淨了，正好再擺一輪茶杯！"]
      }
    },
    {
      id: "dormouse",
      name: "睡鼠",
      persona: "總是打瞌睡的睡鼠，說話慢吞吞、軟綿綿，講到一半可能睡著，但夢話意外地有道理。",
      openers: ["嗯……完成了呀……", "呼啊……太好了……", "我剛夢到你完成了……"],
      twists: ["先讓我睡一小覺慶祝。", "夢裡的故事會自己長大……", "茶壺裡的位置留給我喔。"],
      special: {
        sleep: ["「{task}」完成了……這是我最擅長的事，晚安，夢裡見……"],
        study: ["「{task}」完成了……讀書好累喔，不過你做到了，先休息一下吧……"]
      }
    },
    {
      id: "queen-of-hearts",
      name: "紅心皇后",
      persona: "氣勢逼人、動不動喊砍頭的紅心皇后，說話命令式又霸氣，但完成任務時會給予彆扭的讚賞。",
      openers: ["哼，還算像話！", "很好！本宮很滿意！", "聽著，這才對！"],
      twists: ["誰敢說你做不到，就砍了他的頭！", "宮廷上下都給本宮學著點。", "下一個任務也給本宮俐落完成！"],
      special: {
        cleaning: ["「{task}」完成了！花園就該這麼整齊，誰敢弄亂就砍了他的頭！"],
        work: ["「{task}」完成了！很好，效率就是本宮的規矩！"]
      }
    },
    {
      id: "knave-of-hearts",
      name: "紅心騎士",
      persona: "紅心宮廷的騎士，總被懷疑偷果撻，說話小心翼翼、帶點心虛，卻很想證明自己可靠。",
      openers: ["太、太好了！", "完成了！這次真的不是我偷的……", "呼，總算完成了。"],
      twists: ["果撻的事就別提了。", "我可以作證，你真的做到了。", "皇后問起，我會替你說話的。"],
      special: {
        food: ["「{task}」完成了！先說好，果撻我可沒碰，這次是清白的。"],
        shopping: ["「{task}」完成了！買東西有留收據吧？有證據最安心了。"]
      }
    },
    {
      id: "white-queen",
      name: "白皇后",
      persona: "慢條斯理、相信不可能之事的白皇后，說話溫柔夢幻，喜歡把事情說得像預言一樣。",
      openers: ["我就知道會這樣。", "看吧，不可能的事又少了一件。", "慢慢來，你做到了。"],
      twists: ["早餐前相信六件不可能的事，你已經完成一件了。", "記憶有時候會往前走，你也是。", "一切都在它該在的位置上。"],
      special: {
        study: ["「{task}」完成了。知識就像白皇后的記憶，有時先到，有時後到，但總會到的。"],
        health: ["「{task}」完成了。好好照顧自己，明天的你會感謝今天的你。"]
      }
    },
    {
      id: "caterpillar",
      name: "毛毛蟲先生",
      persona: "坐在蘑菇上抽水煙的毛毛蟲先生，說話緩慢深沉，愛問「你是誰」，給的忠告簡短卻一針見血。",
      openers: ["嗯……", "呼——（吐出一口煙）", "你，完成了。"],
      twists: ["蘑菇的另一邊，記得留給需要的時候。", "慢慢來，大小總會調回剛剛好。", "你是誰？是把事情做完的人。"],
      special: {
        health: ["「{task}」完成了。身體和蘑菇一樣，一邊長高、一邊變矮，平衡最重要。"],
        study: ["「{task}」完成了。學問不在多，在於知道自己是誰。"]
      }
    },
    {
      id: "flamingo",
      name: "火鶴",
      persona: "被當成槌球球棍的火鶴，優雅又無奈，脖子總是彎來彎去，說話帶著一點委屈的幽默。",
      openers: ["優雅地完成了！", "脖子彎得剛剛好！", "哼，總算結束了。"],
      twists: ["下次別再拿我當球棍了。", "姿勢滿分，這很重要。", "刺蝟都為你停下來看了。"],
      special: {
        exercise: ["「{task}」完成了！運動完脖子都挺直了，比打槌球輕鬆多了。"],
        cleaning: ["「{task}」完成了！花園乾淨了，我的羽毛也終於不用沾灰了。"]
      }
    },
    {
      id: "card-soldier",
      name: "紙牌人",
      persona: "忙著把白玫瑰塗成紅色的紙牌人，做事認真排隊整齊，說話老實又帶點慌張。",
      openers: ["報告，完成了！", "排整齊了！", "呼，趕上了！"],
      twists: ["玫瑰都塗好了，皇后不會發現的。", "我們紙牌人做事就是整齊。", "下一項任務，請排隊站好。"],
      special: {
        cleaning: ["「{task}」完成了！整整齊齊，就像塗好的紅玫瑰一樣。"],
        work: ["「{task}」完成了！報告完畢，隨時可以接下一個任務。"]
      }
    }
  ];

  var CATEGORY_KEYWORDS = [
    ["baby", ["奶粉", "寶寶", "嬰兒", "尿布", "奶瓶", "副食品"]],
    ["health", ["看醫生", "醫生", "醫院", "診所", "吃藥", "拿藥", "牙醫", "健檢", "疫苗"]],
    ["bills", ["繳費", "帳單", "繳款", "信用卡", "水費", "電費", "房租", "稅"]],
    ["sleep", ["睡覺", "早睡", "休息", "午睡", "小睡", "放鬆"]],
    ["exercise", ["運動", "跑步", "健身", "瑜伽", "游泳", "散步", "騎車", "爬山", "球"]],
    ["study", ["讀書", "考試", "作業", "複習", "上課", "學習", "背單字", "報告作業", "論文", "功課"]],
    ["work", ["工作", "開會", "報告", "簡報", "專案", "加班", "面試", "寄信", "回信", "文件"]],
    ["cleaning", ["清潔", "打掃", "洗碗", "洗衣", "整理", "吸塵", "拖地", "倒垃圾", "收拾", "洗澡"]],
    ["food", ["買菜", "煮飯", "做飯", "晚餐", "午餐", "早餐", "茶", "咖啡", "飲料", "食物", "吃", "喝", "蛋糕", "麵包", "水果"]],
    ["shopping", ["購物", "買", "訂購", "下單", "取貨", "包裹", "逛街"]]
  ];

  var CATEGORY_CORES = {
    baby: [
      "「{task}」完成了，寶寶的事都被你照顧得好好的。",
      "「{task}」搞定！照顧小小的人，需要大大的耐心，你做到了。",
      "「{task}」完成了，這下小傢伙可以安心了。"
    ],
    health: [
      "「{task}」完成了，身體的事有好好處理，很棒。",
      "「{task}」搞定！照顧自己也是重要的任務。",
      "「{task}」完成了，願你健健康康的。"
    ],
    bills: [
      "「{task}」完成了，錢包和心裡都輕鬆了一點。",
      "「{task}」搞定！期限這種東西，趕在前面最安心。",
      "「{task}」完成了，一筆帳清掉的感覺真好。"
    ],
    sleep: [
      "「{task}」完成了，好好休息也是認真的事。",
      "「{task}」搞定！夢鄉的大門為你打開了。",
      "「{task}」完成了，醒來又是新的一天。"
    ],
    exercise: [
      "「{task}」完成了，身體都活絡起來了！",
      "「{task}」搞定！流汗的感覺是不是很痛快？",
      "「{task}」完成了，今天的你比昨天更有精神。"
    ],
    study: [
      "「{task}」完成了，腦袋裡又多了一格抽屜。",
      "「{task}」搞定！學到的東西誰也拿不走。",
      "「{task}」完成了，離目標又近了一步。"
    ],
    work: [
      "「{task}」完成了，工作清單又少了一項。",
      "「{task}」搞定！俐落得像切一塊蛋糕。",
      "「{task}」完成了，今天的進度很不錯。"
    ],
    cleaning: [
      "「{task}」完成了，整個空間都清爽起來了。",
      "「{task}」搞定！乾淨的地方，心情也會跟著亮起來。",
      "「{task}」完成了，整齊得像排好的紙牌。"
    ],
    food: [
      "「{task}」完成了，肚子和心情都被照顧到了。",
      "「{task}」搞定！好吃的東西值得認真對待。",
      "「{task}」完成了，這下可以好好享用了。"
    ],
    shopping: [
      "「{task}」完成了，該買的都到手了。",
      "「{task}」搞定！清單劃掉一項的感覺真好。",
      "「{task}」完成了，東西齊了，心也安了。"
    ],
    default: [
      "「{task}」完成了！今天的清單又劃掉一項。",
      "「{task}」搞定！一步一步來，你做得很好。",
      "「{task}」完成了，這份認真值得慶祝。"
    ]
  };

  function categorizeTask(title) {
    var text = String(title || "");
    for (var i = 0; i < CATEGORY_KEYWORDS.length; i++) {
      var keywords = CATEGORY_KEYWORDS[i][1];
      for (var j = 0; j < keywords.length; j++) {
        if (text.indexOf(keywords[j]) !== -1) return CATEGORY_KEYWORDS[i][0];
      }
    }
    return "default";
  }

  function pick(list, rng) {
    return list[Math.floor(rng() * list.length) % list.length];
  }

  function fill(template, taskTitle) {
    return template.split("{task}").join(String(taskTitle || "這項任務"));
  }

  function characterById(id) {
    for (var i = 0; i < CHARACTERS.length; i++) {
      if (CHARACTERS[i].id === id) return CHARACTERS[i];
    }
    return null;
  }

  function randomCharacter(rng) {
    return pick(CHARACTERS, rng || Math.random);
  }

  /* 產生一句本機備援台詞。rng 可注入以便測試。 */
  function localReply(character, taskTitle, rng) {
    rng = rng || Math.random;
    var category = categorizeTask(taskTitle);
    var special = character.special && character.special[category];
    if (special && special.length && rng() < 0.75) {
      return fill(pick(special, rng), taskTitle);
    }
    var parts = [pick(character.openers, rng), fill(pick(CATEGORY_CORES[category], rng), taskTitle)];
    if (rng() < 0.7) parts.push(pick(character.twists, rng));
    return parts.join("");
  }

  var api = {
    CHARACTERS: CHARACTERS,
    categorizeTask: categorizeTask,
    characterById: characterById,
    randomCharacter: randomCharacter,
    localReply: localReply
  };

  global.CharacterReplies = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
