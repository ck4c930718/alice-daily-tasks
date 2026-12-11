(function () {
"use strict";

/* ---------- 卡牌資料 ---------- */
var RARITY_LABEL = { common: "普通", rare: "稀有", legendary: "傳說"};
var RARITY_WEIGHTS = [
{ rarity: "common", weight: 72},
{ rarity: "rare", weight: 23},
{ rarity: "legendary", weight: 5}
];
/* 傳說保底：連續 39 抽未出傳說時，第 40 抽必出傳說 */
var LEGENDARY_PITY_LIMIT = 40;

var TASK_DIFFICULTY = {
common: { label: "普通", credits: 1 },
rare: { label: "稀有", credits: 3 },
legendary: { label: "傳說", credits: 5 }
};
function taskDifficulty(task) {
return TASK_DIFFICULTY[task && task.difficulty] ? task.difficulty : "common";
}
function taskDifficultyCredits(task) {
return TASK_DIFFICULTY[taskDifficulty(task)].credits;
}

var CARDS = [
{ id: "alice", name: "愛麗絲", en: "Alice", story: "愛麗絲夢遊仙境", rarity: "legendary", symbol: "✦", a: "#7fb3d5", b: "#3a5a8c", line: "好奇心是最好的鑰匙，推開每一扇小門。", quote: "從昨天開始，我已經變了好幾次。"},
{ id: "white-rabbit", name: "白兔", en: "White Rabbit", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "◷", a: "#b8a888", b: "#6e5f43", line: "遲到了、遲到了！可是茶會總會等你一下下。", quote: "遲到了、遲到了！遲到得不得了！"},
{ id: "cheshire-cat", name: "柴郡貓", en: "Cheshire Cat", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "☾", a: "#8e6cc8", b: "#4a2f7a", line: "笑容留下來，煩惱先消失，這也是一種本事。", quote: "我們都在這裡瘋了。我瘋了，你也瘋了。"},
{ id: "mad-hatter", name: "瘋帽子", en: "Mad Hatter", story: "愛麗絲夢遊仙境", rarity: "legendary", symbol: "♛", a: "#c97b4a", b: "#7a3f1f", line: "為什麼烏鴉像寫字桌？先喝杯茶再慢慢想。", quote: "為什麼烏鴉像寫字桌？"},
{ id: "march-hare", name: "三月兔", en: "March Hare", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "❀", a: "#a8b56b", b: "#5c6b34", line: "茶要趁熱，話要趁興，座位永遠可以再擠一個。", quote: "再喝一點茶吧。"},
{ id: "dormouse", name: "睡鼠", en: "Dormouse", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "☁", a: "#c9a0a8", b: "#7d5560", line: "先睡一小覺，夢裡的故事會自己長大。", quote: "糖漿井裡，住著三個小姊妹……"},
{ id: "queen-of-hearts", name: "紅心皇后", en: "Queen of Hearts", story: "愛麗絲夢遊仙境", rarity: "legendary", symbol: "♛", a: "#d94f6a", b: "#7d1f36", line: "氣勢先到，規則隨後——但今天先把任務做完。", quote: "砍掉他的頭！"},
{ id: "knave-of-hearts", name: "紅心騎士", en: "Knave of Hearts", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "♞", a: "#c46a7d", b: "#74384a", line: "果撻是誰偷的？先完成手邊的事再查案。", quote: "那些果撻，不是我偷的！"},
{ id: "white-queen", name: "白皇后", en: "White Queen", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "♜", a: "#d8cfc0", b: "#8a7d68", line: "相信不可能的事，每天練習六件就好。", quote: "我能在早餐前，相信六件不可能的事。"},
{ id: "drink-me", name: "「喝我」藥水", en: "Drink Me", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "⚗", a: "#5aa7a0", b: "#245e5a", line: "小小一口，世界忽然變得好大好大。", quote: "喝我。"},
{ id: "eat-me", name: "「吃我」蛋糕", en: "Eat Me", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "✿", a: "#e0a458", b: "#96622a", line: "咬一口葡萄乾蛋糕，個子跟勇氣一起長高。", quote: "吃我。"},
{ id: "caterpillar", name: "毛毛蟲先生", en: "Caterpillar", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "☙", a: "#6fa287", b: "#33523f", line: "抽著水煙慢慢說：你，到底是誰？", quote: "你是誰？"},
{ id: "flamingo", name: "火鶴", en: "Flamingo", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "♟", a: "#e58aa5", b: "#9c4a63", line: "被當成球棍也要優雅，脖子彎得剛剛好。", quote: "被當作球棍，也要保持優雅。"},
{ id: "card-soldier", name: "紙牌人", en: "Card Soldier", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "✦", a: "#9aa3b5", b: "#4c5468", line: "把白玫瑰塗成紅的，忙碌裡也要排整齊。", quote: "我們正在把白玫瑰塗成紅色！"},
{ id: "duchess", name: "公爵夫人", en: "Duchess", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "♛", a: "#b56576", b: "#6d2e46", line: "胡椒放得太多，脾氣也跟著嗆起來。", quote: "每件事都有寓意，只要你找得到。"},
{ id: "pig-baby", name: "豬寶寶", en: "Pig Baby", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "❀", a: "#e8b4b8", b: "#a96a72", line: "打著噴嚏扭來扭去，鼻子越來越像小豬。", quote: "寶寶一邊打噴嚏，一邊嚎啕大哭。"},
{ id: "tweedles", name: "對對的和對對得", en: "Tweedledum & Tweedledee", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "✦", a: "#8aa8c8", b: "#4a5f7a", line: "反過來說——這就是他們的邏輯。", quote: "反過來說，如果是這樣，可能是；但既然不是，就不是。這就是邏輯。"},
{ id: "dodo", name: "度度鳥", en: "Dodo", story: "愛麗絲夢遊仙境", rarity: "common", symbol: "☁", a: "#a8b8a0", b: "#5f7052", line: "賽跑結束，每個人都贏了。", quote: "每個人都贏了，所有人都該有獎品。"},
{ id: "red-knight", name: "紅心武士", en: "Red Knight", story: "愛麗絲夢遊仙境", rarity: "rare", symbol: "♞", a: "#c0392b", b: "#6e1423", line: "深紅鎧甲馳來，高喊著將軍。", quote: "喂！喂！將軍！你是我的俘虜！"}
];
var CARD_BY_ID = {};
CARDS.forEach(function (c) { CARD_BY_ID[c.id] = c;});

/* ---------- 人物外觀資料 ---------- */
var OUTFITS = [
{ id: "novice", name: "新手裝", price: 0, desc: "初始外觀，踏入仙境的第一套裝扮。"},
{ id: "mage", name: "魔法師裝", price: 1, desc: "星光斗篷與尖帽，施法氣勢十足。"},
{ id: "dog", name: "狗狗裝", price: 1, desc: "垂耳與小尾巴，忠心又可愛。"},
{ id: "cat", name: "貓貓裝", price: 1, desc: "貓耳與鈴鐺，神出鬼沒。"},
{ id: "angel", name: "天使裝", price: 1, desc: "潔白羽翼與光環，聖潔耀眼。"},
{ id: "demon", name: "惡魔裝", price: 1, desc: "小角與蝠翼，淘氣又迷人。"}
];
var OUTFIT_BY_ID = {};
OUTFITS.forEach(function (o) { OUTFIT_BY_ID[o.id] = o;});
var DEFAULT_CHARACTER_NAME = "仙境旅人";
function freshCharacter() {
return { name: DEFAULT_CHARACTER_NAME, gender: "female", outfit: "novice", ownedOutfits: ["novice"]};
}
function characterImagePath(gender, outfit) {
return "assets/character/" + gender + "-" + outfit + "-pixel.webp";
}

/* ---------- 故事資料（原創改寫） ---------- */
var CHAPTERS = [
{
id: "rabbit-hole",
combo: "兔子洞組",
title: "第一章　掉進兔子洞",
requires: ["alice", "white-rabbit", "cheshire-cat"],
paragraphs: [
"愛麗絲在河邊坐得昏昏欲睡，忽然看見一隻穿著背心的白兔匆匆跑過，嘴裡念著要遲到了。她好奇地跟上去，腳下一空，整個人掉進一個深不見底的兔子洞，裙子像降落傘一樣緩緩張開，洞壁上還掛著地圖和果醬罐。",
"落地之後，她來到一間有許多小門的大廳，桌上放著一把金鑰匙。她試了每一扇門，只有最小的那扇打得開，門後是一座美得不像話的花園，可是她太大了，怎麼也鑽不過去。",
"就在她發愁的時候，樹枝上浮現一個大大的笑容，接著柴郡貓的身子才慢慢出現。貓說，在這裡大家都有點瘋，你也是，所以別怕走錯路——反正每條路都通往某個有趣的地方。愛麗絲想了想，決定先往花園的方向走去看看。"
]
},
{
id: "mad-tea-party",
combo: "瘋狂茶會組",
title: "第二章　瘋帽子的茶會",
requires: ["mad-hatter", "march-hare", "dormouse"],
paragraphs: [
"愛麗絲走進一座花園，長桌上擺滿了茶壺和杯子，瘋帽子、三月兔和睡鼠擠在桌子的一角，明明有好多空位，他們卻喊著「沒位子了」。愛麗絲才不管，拉開椅子就坐了下來。",
"瘋帽子問她為什麼烏鴉像寫字桌，又批評她的頭髮需要修剪；三月兔一直勸她多喝點茶，睡鼠則在茶壺之間打瞌睡，偶爾被叫醒講一個糖漿井裡三姊妹的故事，講到一半又睡著了。",
"這場茶會的時間好像停住了，永遠是下午茶時間，杯子用完就往旁邊挪一個位子。愛麗絲覺得這群人實在太沒禮貌了，可是走出花園時，她忍不住回頭看了一眼——那張長桌，熱鬧得讓人有點捨不得。"
]
},
{
id: "hearts-court",
combo: "紅心宮廷組",
title: "第三章　紅心皇后的宮廷",
requires: ["queen-of-hearts", "knave-of-hearts", "white-queen"],
paragraphs: [
"紅心皇后一出場就氣勢驚人，誰惹她不高興，她就喊著要砍掉誰的頭。宮廷裡的人戰戰兢兢，連國王都只能在旁邊小聲打圓場，偷偷赦免那些倒楣的人。",
"後來宮廷裡開了一場審判，說是紅心騎士偷吃了皇后的果撻。證人一個比一個糊塗：瘋帽子捧著茶杯作證，廚娘丟下一句話就走，愛麗絲也莫名其妙被叫上證人席，個子還越長越高。",
"白皇后總是慢條斯理，說她能在早餐前相信六件不可能的事。當皇后又喊著先判刑再說時，愛麗絲終於忍不住站起來說，這根本不公平——話一出口，整副紙牌嘩啦啦地飛了起來。"
]
},
{
id: "magic-table",
combo: "魔法餐桌組",
title: "第四章　變大變小的魔法",
requires: ["drink-me", "eat-me", "caterpillar"],
paragraphs: [
"大廳的玻璃桌上放著一個小瓶子，瓶口掛著紙牌，上面寫著「喝我」。愛麗絲先聞了聞，確定沒有毒，才小小喝了一口——味道像櫻桃派混著鳳梨和烤火雞，她整個人一下子縮得像望遠鏡收起來一樣小。",
"可是她忘了拿桌上的金鑰匙。桌下有個玻璃盒，裡面裝著一塊小蛋糕，葡萄乾排成了「吃我」兩個字。她咬了一口，個子又呼地長高，頭差點撞到天花板，嚇得她抱著自己的腳哭了起來，眼淚積成了一池水。",
"後來她遇見坐在蘑菇上抽水煙的毛毛蟲先生。毛毛蟲慢吞吞地問她是誰，又告訴她一個祕密：蘑菇的一邊吃了會長高，另一邊吃了會變矮。愛麗絲小心地各摘了一塊，從此學會了把大小調回剛剛好。"
]
},
{
id: "croquet-garden",
combo: "槌球花園組",
title: "第五章　火鶴球棍花園",
requires: ["flamingo", "card-soldier"],
paragraphs: [
"花園入口站著三個紙牌人，正慌慌張張地把白玫瑰塗成紅色。原來他們種錯了顏色，要是被皇后發現，腦袋可就保不住了。愛麗絲看他們塗得滿身是漆，忍不住上前幫忙。",
"皇后邀請大家打槌球，可是這場比賽古怪極了：球棍是活生生的火鶴，球是蜷成一團的刺蝟，球門是彎著腰的紙牌士兵。火鶴總是把脖子扭來扭去看愛麗絲，等她好不容易瞄準，刺蝟早就自己爬走了。",
"所有人同時亂打一通，皇后又開始到處喊著砍頭，紙牌士兵們嚇得四散奔逃。愛麗絲抱著火鶴站在花園中央，心想，這大概是她見過最不講規則、卻也最熱鬧的一場比賽了。"
]
},
{
id: "duchess-kitchen",
combo: "胡椒廚房組",
title: "第六章　公爵夫人的廚房",
requires: ["duchess", "pig-baby"],
paragraphs: [
"愛麗絲走進一間煙霧瀰漫的大廚房，公爵夫人坐在三腳凳上抱著寶寶，廚娘守著一大鍋湯，胡椒放得滿屋都是，嗆得大家不停打噴嚏。寶寶一邊打噴嚏一邊嚎啕大哭，公爵夫人卻只對他喊了一聲「豬！」",
"廚娘開始把鍋碗瓢盆往公爵夫人和寶寶身上丟，公爵夫人毫不在意，還唱起粗魯的搖籃曲，每唱一句就用力搖寶寶一下。愛麗絲看得心驚膽跳，公爵夫人忽然把寶寶塞給她，說自己要去和皇后打槌球了。",
"愛麗絲抱著寶寶走出廚房，寶寶的鼻子越來越翹，眼睛越來越小，哼哼聲也越來越像小豬。她把他輕輕放下，看著他小跑進森林，心想：要是他長大不變成一隻英俊的豬，那才奇怪呢。"
]
},
{
id: "looking-glass-twins",
combo: "鏡中世界組",
title: "第七章　鏡中雙胞胎與紅騎士",
requires: ["tweedles", "red-knight"],
paragraphs: [
"在鏡中世界的樹下，對對的和對對得勾著彼此的脖子站著，長得一模一樣。愛麗絲還沒開口，他們就說：拜訪的第一件事，是說「你好嗎」並握手。接著兩人拉著她繞著桑樹跳舞，跳得她頭暈眼花。",
"他們講了海象和木匠的故事，又告訴愛麗絲一個祕密：紅國王正在睡覺，夢見的正是她；要是國王醒來，她就會像蠟燭一樣熄滅。愛麗絲才不信，哭著說自己是真實的，他們卻說哭也不能讓她變得更真實。",
"後來一位穿深紅鎧甲的紅心武士騎馬馳來，高喊「將軍！你是我的俘虜！」話還沒說完就從馬上摔了下來。白騎士趕來救援，兩位騎士依著戰鬥規則乒乒乓乓打了一場，雙雙摔下馬、握了握手，紅心武士便騎馬離去了。"
]
},
{
id: "dodo-race",
combo: "淚池賽跑組",
title: "第八章　度度鳥的賽跑",
requires: ["dodo", "alice", "white-rabbit"],
paragraphs: [
"愛麗絲的眼淚積成了一池水，她和白兔以及一群動物全都濕透了。大家坐在岸邊發愁，度度鳥鄭重地提議：讓大家乾一點的最好辦法，是來一場核心小組賽跑。至於規則嘛，最好的解釋方法，就是實際做一遍。",
"度度鳥在地上畫了一個大圈，大家從不同位置出發，想跑就跑、想停就停，跑了半小時，身上果然乾了。度度鳥突然喊道「比賽結束了！」大家喘著氣圍上去問：那到底是誰贏了呢？",
"度度鳥把手指按在額頭上想了好久，最後宣布：每個人都贏了，所有人都該有獎品。愛麗絲只好掏出口袋裡的糖果分給大家，自己則得到一枚頂針作為獎品——由度度鳥鄭重地親手頒給她。"
]
}

];

/* ---------- 設定與狀態 ---------- */
var config = window.ALICE_CONFIG || {};
var SUPABASE_URL = (config.SUPABASE_URL || "").replace(/\/+$/, "");
var SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY || "";
var SHARED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
var VAPID_PUBLIC_KEY = config.VAPID_PUBLIC_KEY || "";
var SEND_PUSH_ENDPOINT = config.SEND_PUSH_ENDPOINT || "";

var session = null; // { code, hash}
var state = null;
var lastSyncedUpdatedAt = 0;
var saveTimer = null;
var saveInFlight = false;
var pollTimer = null;
var drawing = false;
var pendingFlip = null; // 已抽出、等待使用者手動翻開的卡
var lastDrawnCard = null; // 已翻開、可點擊放大的抽卡結果
var suppressDrawClickUntil = 0;
var tenDraw = null; // 十連抽狀態 {cards, flipping, done, timer}
var expandedStories = {};
var selectedTaskIds = {}; // 本機選取狀態，不寫入共享同步資料

function $(id) { return document.getElementById(id);}

/* ---------- 音效與震動（每台裝置各自偏好） ---------- */
var FEEDBACK_PREFS_KEY = "alice-feedback-prefs-v1";
var feedbackPrefs = { sound: true, vibration: true };
try {
var savedFeedback = JSON.parse(localStorage.getItem(FEEDBACK_PREFS_KEY) || "null");
if (savedFeedback && typeof savedFeedback === "object") {
if (typeof savedFeedback.sound === "boolean") feedbackPrefs.sound = savedFeedback.sound;
if (typeof savedFeedback.vibration === "boolean") feedbackPrefs.vibration = savedFeedback.vibration;
}
} catch (e) { /* localStorage 不可用時使用預設開啟 */ }
var audioContext = null;
var audioMaster = null;
function saveFeedbackPrefs() {
try { localStorage.setItem(FEEDBACK_PREFS_KEY, JSON.stringify(feedbackPrefs)); } catch (e) {}
}
function renderFeedbackToggles() {
var soundBtn = $("toggle-sound");
var vibrationBtn = $("toggle-vibration");
if (soundBtn) {
soundBtn.textContent = "音效：" + (feedbackPrefs.sound ? "開" : "關");
soundBtn.setAttribute("aria-pressed", String(feedbackPrefs.sound));
soundBtn.classList.toggle("is-off", !feedbackPrefs.sound);
}
if (vibrationBtn) {
vibrationBtn.textContent = "震動：" + (feedbackPrefs.vibration ? "開" : "關");
vibrationBtn.setAttribute("aria-pressed", String(feedbackPrefs.vibration));
vibrationBtn.classList.toggle("is-off", !feedbackPrefs.vibration);
}
}
/* iOS 必須在使用者手勢中建立／喚醒 AudioContext。 */
function ensureAudio() {
if (!feedbackPrefs.sound) return null;
try {
var AudioCtor = window.AudioContext || window.webkitAudioContext;
if (!AudioCtor) return null;
if (!audioContext) {
audioContext = new AudioCtor();
audioMaster = audioContext.createGain();
audioMaster.gain.value = 0.16;
audioMaster.connect(audioContext.destination);
}
if (audioContext.state === "suspended") audioContext.resume();
return audioContext;
} catch (e) { return null; }
}
function synthTone(freq, endFreq, delay, duration, type, volume) {
var ctx = ensureAudio();
if (!ctx || !audioMaster) return;
var start = ctx.currentTime + (delay || 0);
var osc = ctx.createOscillator();
var gain = ctx.createGain();
osc.type = type || "sine";
osc.frequency.setValueAtTime(freq, start);
if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), start + duration);
gain.gain.setValueAtTime(0.0001, start);
gain.gain.exponentialRampToValueAtTime(volume || 0.5, start + 0.012);
gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
osc.connect(gain);
gain.connect(audioMaster);
osc.start(start);
osc.stop(start + duration + 0.03);
}
function synthFlipNoise(delay, pitchStep) {
var ctx = ensureAudio();
if (!ctx || !audioMaster) return;
var start = ctx.currentTime + (delay || 0);
var duration = 0.16;
var buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
var data = buffer.getChannelData(0);
for (var i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
var source = ctx.createBufferSource();
source.buffer = buffer;
var filter = ctx.createBiquadFilter();
filter.type = "bandpass";
filter.Q.value = 0.8;
filter.frequency.setValueAtTime(900 + (pitchStep || 0) * 55, start);
filter.frequency.exponentialRampToValueAtTime(2400 + (pitchStep || 0) * 90, start + duration);
var gain = ctx.createGain();
gain.gain.setValueAtTime(0.0001, start);
gain.gain.exponentialRampToValueAtTime(0.42, start + 0.025);
gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
source.connect(filter);
filter.connect(gain);
gain.connect(audioMaster);
source.start(start);
}
/* 傳說音效：低沉莊嚴管弦樂感（定音鼓＋低音弦樂／銅管緩升＋低沉鐘聲）。 */
function synthOrchTone(freq, delay, duration, type, volume, attack, filterFreq) {
var ctx = ensureAudio();
if (!ctx || !audioMaster) return;
var start = ctx.currentTime + (delay || 0);
var osc = ctx.createOscillator();
var gain = ctx.createGain();
osc.type = type || "sine";
osc.frequency.setValueAtTime(freq, start);
gain.gain.setValueAtTime(0.0001, start);
gain.gain.exponentialRampToValueAtTime(volume || 0.3, start + (attack || 0.3));
gain.gain.setValueAtTime(volume || 0.3, start + Math.max(attack || 0.3, duration - 0.45));
gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
if (filterFreq) {
var filter = ctx.createBiquadFilter();
filter.type = "lowpass";
filter.frequency.value = filterFreq;
filter.Q.value = 0.6;
osc.connect(filter);
filter.connect(gain);
} else {
osc.connect(gain);
}
gain.connect(audioMaster);
osc.start(start);
osc.stop(start + duration + 0.05);
}
function synthTimpani(delay, volume) {
var ctx = ensureAudio();
if (!ctx || !audioMaster) return;
var start = ctx.currentTime + (delay || 0);
/* 鼓皮低頻重擊：音高快速下墜 */
var osc = ctx.createOscillator();
var gain = ctx.createGain();
osc.type = "sine";
osc.frequency.setValueAtTime(118, start);
osc.frequency.exponentialRampToValueAtTime(46, start + 0.55);
gain.gain.setValueAtTime(0.0001, start);
gain.gain.exponentialRampToValueAtTime(volume || 0.85, start + 0.012);
gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
osc.connect(gain);
gain.connect(audioMaster);
osc.start(start);
osc.stop(start + 0.9);
/* 鼓槌敲擊的低頻噪聲 */
var duration = 0.22;
var buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
var data = buffer.getChannelData(0);
for (var i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
var source = ctx.createBufferSource();
source.buffer = buffer;
var filter = ctx.createBiquadFilter();
filter.type = "lowpass";
filter.frequency.value = 320;
var noiseGain = ctx.createGain();
noiseGain.gain.setValueAtTime(0.0001, start);
noiseGain.gain.exponentialRampToValueAtTime(0.5, start + 0.008);
noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
source.connect(filter);
filter.connect(noiseGain);
noiseGain.connect(audioMaster);
source.start(start);
}
function synthLowBell(freq, delay, volume) {
/* 低沉鐘聲：基音＋低倍泛音，長衰減、無高亢鈴聲 */
synthOrchTone(freq, delay, 1.5, "sine", volume, 0.01, 900);
synthOrchTone(freq * 2.02, delay, 1.0, "sine", volume * 0.38, 0.01, 1100);
synthOrchTone(freq * 2.94, delay, 0.55, "sine", volume * 0.14, 0.01, 1300);
}
function playLegendarySound() {
/* 約 1.9 秒：定音鼓重擊開場，低音弦樂與銅管緩升，低沉鐘聲收尾 */
synthTimpani(0, 0.9);
synthTimpani(0.55, 0.55);
/* 低音弦樂根音（D2／A2）緩升鋪底 */
synthOrchTone(73.42, 0.05, 1.85, "triangle", 0.5, 0.45, 520);
synthOrchTone(110, 0.1, 1.8, "triangle", 0.34, 0.5, 620);
/* 銅管和弦緩升（D3／F3／A3），低通濾波保持厚重不刺耳 */
synthOrchTone(146.83, 0.18, 1.7, "sawtooth", 0.2, 0.55, 680);
synthOrchTone(174.61, 0.24, 1.64, "sawtooth", 0.16, 0.6, 720);
synthOrchTone(220, 0.3, 1.58, "sawtooth", 0.13, 0.65, 780);
/* 低沉鐘聲在高潮處敲下 */
synthLowBell(146.83, 0.55, 0.42);
}
function playSound(name, detail) {
if (!feedbackPrefs.sound) return;
if (name === "click") {
synthTone(660, 520, 0, 0.055, "sine", 0.22);
} else if (name === "flip") {
synthFlipNoise(0, detail || 0);
synthTone(330 + (detail || 0) * 18, 720 + (detail || 0) * 28, 0.015, 0.15, "triangle", 0.2);
} else if (name === "legendary") {
playLegendarySound();
} else if (name === "task") {
synthTone(659.25, 659.25, 0, 0.16, "triangle", 0.34);
synthTone(987.77, 987.77, 0.11, 0.28, "sine", 0.36);
}
}
function vibrateDevice(pattern) {
if (!feedbackPrefs.vibration || !navigator.vibrate) return;
try { navigator.vibrate(pattern); } catch (e) {}
}
(function setupFeedbackControls() {
renderFeedbackToggles();
var soundBtn = $("toggle-sound");
var vibrationBtn = $("toggle-vibration");
if (soundBtn) soundBtn.addEventListener("click", function () {
feedbackPrefs.sound = !feedbackPrefs.sound;
saveFeedbackPrefs();
renderFeedbackToggles();
if (feedbackPrefs.sound) playSound("click");
});
if (vibrationBtn) vibrationBtn.addEventListener("click", function () {
feedbackPrefs.vibration = !feedbackPrefs.vibration;
saveFeedbackPrefs();
renderFeedbackToggles();
playSound("click");
if (feedbackPrefs.vibration) vibrateDevice(35);
});
document.addEventListener("pointerdown", ensureAudio, { passive: true });
document.addEventListener("keydown", ensureAudio);
document.addEventListener("click", function (e) {
var btn = e.target && e.target.closest ? e.target.closest("button") : null;
if (!btn || btn.disabled || btn.id === "toggle-sound" || btn.id === "toggle-vibration" ||
btn.id === "btn-complete-selected") return;
playSound("click");
});
})();

function taipeiToday() {
try {
return new Intl.DateTimeFormat("en-CA", {
timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());
} catch (e) {
var d = new Date();
return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
}

function taipeiDateOf(iso) {
if (!iso) return null;
var d = new Date(iso);
if (isNaN(d.getTime())) return null;
try {
return new Intl.DateTimeFormat("en-CA", {
timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit"
}).format(d);
} catch (e) { return null; }
}

function freshState() {
return {
version: 1,
updatedAt: Date.now(),
tasks: [],
totalCompletedEver: 0,
drawsUsed: 0,
legendaryPity: 0,
collection: {},
newCardIds: [],
crystals: 0,
character: freshCharacter(),
history: [],
pushSubscriptions: [],
lastCheckInDate: null,
lastRolloverDate: taipeiToday()
};
}

function normalizeState(raw) {
var s = freshState();
if (!raw || typeof raw!== "object") return s;
if (typeof raw.updatedAt === "number") s.updatedAt = raw.updatedAt;
if (Array.isArray(raw.tasks)) {
s.tasks = raw.tasks.filter(function (t) {
return t && typeof t.id === "string" && typeof t.title === "string";
}).map(function (t) {
var difficulty = TASK_DIFFICULTY[t.difficulty] ? t.difficulty : "common";
// creditGranted 記錄已給予的抽數（舊資料為布林，true 視為該難度抽數，舊任務預設普通 1 抽）
var granted = typeof t.creditGranted === "number" && isFinite(t.creditGranted)
? Math.max(0, Math.floor(t.creditGranted))
: (t.creditGranted ? TASK_DIFFICULTY[difficulty].credits : 0);
return {
id: t.id,
title: t.title,
difficulty: difficulty,
createdDate: typeof t.createdDate === "string"? t.createdDate: taipeiToday(),
completed: Boolean(t.completed),
completedDate: typeof t.completedDate === "string"? t.completedDate: null,
creditGranted: granted
};
});
}
if (typeof raw.totalCompletedEver === "number") s.totalCompletedEver = Math.max(0, Math.floor(raw.totalCompletedEver));
if (typeof raw.drawsUsed === "number") s.drawsUsed = Math.max(0, Math.floor(raw.drawsUsed));
if (typeof raw.legendaryPity === "number" && isFinite(raw.legendaryPity)) {
s.legendaryPity = Math.min(LEGENDARY_PITY_LIMIT - 1, Math.max(0, Math.floor(raw.legendaryPity)));
}
if (raw.collection && typeof raw.collection === "object") {
Object.keys(raw.collection).forEach(function (id) {
var n = Math.floor(Number(raw.collection[id]) || 0);
if (CARD_BY_ID[id] && n > 0) s.collection[id] = n;
});
}
if (Array.isArray(raw.history)) {
var seenHistory = {};
s.history = raw.history.filter(function (h) {
return h && typeof h.title === "string" && h.title &&
(typeof h.completedAt === "string" || typeof h.date === "string");
}).map(function (h) {
var completedAt = typeof h.completedAt === "string" ? h.completedAt : null;
var date = typeof h.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(h.date)
? h.date : taipeiDateOf(completedAt);
return {
id: typeof h.id === "string" ? h.id : "",
title: h.title,
date: date,
completedAt: completedAt
};
}).filter(function (h) {
if (!h.date) return false;
if (h.id) {
if (seenHistory[h.id]) return false;
seenHistory[h.id] = true;
}
return true;
}).slice(-1000);
}
if (Array.isArray(raw.newCardIds)) {
var seenNew = {};
s.newCardIds = raw.newCardIds.filter(function (id) {
if (!CARD_BY_ID[id] || !s.collection[id] || seenNew[id]) return false;
seenNew[id] = true;
return true;
});
}
if (typeof raw.crystals === "number" && isFinite(raw.crystals)) {
s.crystals = Math.max(0, Math.floor(raw.crystals));
}
if (raw.character && typeof raw.character === "object") {
var rc = raw.character;
if (typeof rc.name === "string" && rc.name.trim()) s.character.name = rc.name.trim().slice(0, 20);
if (rc.gender === "male" || rc.gender === "female") s.character.gender = rc.gender;
if (Array.isArray(rc.ownedOutfits)) {
var owned = ["novice"];
rc.ownedOutfits.forEach(function (id) {
if (OUTFIT_BY_ID[id] && owned.indexOf(id) === -1) owned.push(id);
});
s.character.ownedOutfits = owned;
}
if (OUTFIT_BY_ID[rc.outfit]) s.character.outfit = rc.outfit;
if (s.character.ownedOutfits.indexOf(s.character.outfit) === -1) {
s.character.ownedOutfits.push(s.character.outfit);
}
}
if (Array.isArray(raw.pushSubscriptions)) {
var seenEndpoints = {};
s.pushSubscriptions = raw.pushSubscriptions.filter(function (sub) {
if (!sub || typeof sub.endpoint !== "string" || sub.endpoint.indexOf("https://") !== 0) return false;
if (!sub.keys || typeof sub.keys.p256dh !== "string" || typeof sub.keys.auth !== "string") return false;
if (seenEndpoints[sub.endpoint]) return false;
seenEndpoints[sub.endpoint] = true;
return true;
}).map(function (sub) {
return { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } };
}).slice(-10);
}
if (typeof raw.lastCheckInDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastCheckInDate)) {
s.lastCheckInDate = raw.lastCheckInDate;
}
if (typeof raw.lastRolloverDate === "string") s.lastRolloverDate = raw.lastRolloverDate;
return s;
}

function credits() {
if (!state) return 0;
return Math.max(0, state.totalCompletedEver - state.drawsUsed);
}

function touch() {
state.updatedAt = Date.now();
}

/* 換日封存：已完成任務移除，未完成保留。回傳是否有變更。 */
function applyRollover() {
var today = taipeiToday();
if (!state || state.lastRolloverDate >= today) return false;
state.tasks = state.tasks.filter(function (t) { return!t.completed;});
state.lastRolloverDate = today;
touch();
return true;
}

/* ---------- 密碼雜湊 ---------- */
function hashPassword(code, password) {
var text = code + ":" + password;
if (window.crypto && crypto.subtle && window.TextEncoder) {
return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
return Array.prototype.map.call(new Uint8Array(buf), function (b) {
return b.toString(16).padStart(2, "0");
}).join("");
});
}
// 本機預覽（非安全環境）時的備援雜湊，僅供本機模式使用。
var h1 = 0x811c9dc5, h2 = 0x01000193;
for (var i = 0; i < text.length; i++) {
h1 = Math.imul(h1 ^ text.charCodeAt(i), 0x01000193) >>> 0;
h2 = Math.imul(h2 + text.charCodeAt(i), 0x85ebca6b) >>> 0;
}
return Promise.resolve("local-" + h1.toString(16) + "-" + h2.toString(16));
}

/* ---------- 後端存取 ---------- */
function rpc(fn, args) {
return fetch(SUPABASE_URL + "/rest/v1/rpc/" + fn, {
method: "POST",
headers: {
"Content-Type": "application/json",
"apikey": SUPABASE_ANON_KEY,
"Authorization": "Bearer " + SUPABASE_ANON_KEY
},
body: JSON.stringify(args)
}).then(function (res) {
if (!res.ok) {
return res.text().then(function () {
throw new Error("後端回應錯誤（" + res.status + "），請確認 Supabase 設定是否正確。");
});
}
return res.json();
});
}

function localKey(code) { return "alice-room-" + code;}

function localRead(code) {
try {
var raw = localStorage.getItem(localKey(code));
return raw? JSON.parse(raw): null;
} catch (e) { return null;}
}

function localWrite(code, hash, st) {
try {
localStorage.setItem(localKey(code), JSON.stringify({ hash: hash, state: st}));
} catch (e) { /* 忽略儲存失敗 */}
}

function backendCreate(code, hash) {
if (!SHARED) {
if (localRead(code)) return Promise.resolve(false);
localWrite(code, hash, freshState());
return Promise.resolve(true);
}
return rpc("create_room", { p_code: code, p_hash: hash});
}

function backendGet(code, hash) {
if (!SHARED) {
var rec = localRead(code);
if (!rec || rec.hash!== hash) return Promise.resolve(null);
return Promise.resolve(rec.state);
}
return rpc("get_room", { p_code: code, p_hash: hash});
}

function backendSave(code, hash, st) {
if (!SHARED) {
localWrite(code, hash, st);
return Promise.resolve(true);
}
return rpc("save_room", { p_code: code, p_hash: hash, p_state: st});
}

/* ---------- 同步 ---------- */
function setSyncStatus(text) {
$("sync-status").textContent = text;
}

function scheduleSave() {
if (!session ||!state) return;
if (saveTimer) clearTimeout(saveTimer);
saveTimer = setTimeout(saveNow, 600);
}

function saveNow() {
if (!session ||!state || saveInFlight) return;
if (state.updatedAt <= lastSyncedUpdatedAt) return;
var snapshot = JSON.parse(JSON.stringify(state));
var snapshotAt = snapshot.updatedAt;
saveInFlight = true;
setSyncStatus(SHARED? "同步中…": "本機模式");
backendSave(session.code, session.hash, snapshot).then(function (ok) {
saveInFlight = false;
if (ok) {
lastSyncedUpdatedAt = Math.max(lastSyncedUpdatedAt, snapshotAt);
setSyncStatus(SHARED? "已同步": "本機模式");
} else {
setSyncStatus("儲存失敗：房間驗證未通過");
}
if (state && state.updatedAt > lastSyncedUpdatedAt) scheduleSave();
}).catch(function () {
saveInFlight = false;
setSyncStatus("連線失敗，稍後會再試");
});
}

function poll() {
if (!session ||!state || saveInFlight) return;
if (applyRollover()) {
renderAll();
scheduleSave();
}
if (!SHARED) return;
backendGet(session.code, session.hash).then(function (remote) {
if (!remote ||!session) return;
var remoteState = normalizeState(remote);
if (remoteState.updatedAt > state.updatedAt) {
state = remoteState;
lastSyncedUpdatedAt = Math.max(lastSyncedUpdatedAt, state.updatedAt);
if (applyRollover()) scheduleSave();
renderAll();
setSyncStatus("已同步");
}
}).catch(function () {
setSyncStatus("連線失敗，稍後會再試");
});
}

function startPolling() {
stopPolling();
pollTimer = setInterval(poll, 5000);
}
function stopPolling() {
if (pollTimer) clearInterval(pollTimer);
pollTimer = null;
}

document.addEventListener("visibilitychange", function () {
if (!document.hidden) poll();
});
window.addEventListener("focus", poll);

/* ---------- 房間進出 ---------- */
function gateError(msg) {
var el = $("gate-error");
if (msg) {
el.textContent = msg;
el.hidden = false;
} else {
el.hidden = true;
}
}

function enterRoom(code, hash, st) {
session = { code: code, hash: hash};
state = normalizeState(st);
lastSyncedUpdatedAt = state.updatedAt;
try {
sessionStorage.setItem("alice-session", JSON.stringify(session));
} catch (e) { /* 忽略 */}
if (applyRollover()) scheduleSave();
$("gate").hidden = true;
$("app").hidden = false;
$("character-plaque").hidden = false;
$("room-name").textContent = code;
setSyncStatus(SHARED? "已同步": "本機模式");
renderAll();
startPolling();
syncOwnPushSubscription();
}

function leaveRoom() {
session = null;
state = null;
stopPolling();
try { sessionStorage.removeItem("alice-session");} catch (e) { /* 忽略 */}
$("app").hidden = true;
$("gate").hidden = false;
$("character-plaque").hidden = true;
$("room-password").value = "";
gateError(null);
}

function readGateInputs() {
var code = $("room-code").value.trim();
var password = $("room-password").value;
if (code.length < 3) {
gateError("房間代碼至少需要 3 個字元。");
return null;
}
if (!password) {
gateError("請輸入房間密碼。");
return null;
}
gateError(null);
return { code: code, password: password};
}

function setGateBusy(busy) {
$("btn-join").disabled = busy;
$("btn-create").disabled = busy;
}

$("btn-create").addEventListener("click", function () {
var input = readGateInputs();
if (!input) return;
if (input.password.length < 8) {
gateError("為了安全，房間密碼請至少設定 8 個字元，並避免與其他帳號相同。");
return;
}
setGateBusy(true);
hashPassword(input.code, input.password).then(function (hash) {
return backendCreate(input.code, hash).then(function (created) {
if (!created) {
gateError("這個房間代碼已經被使用了，請換一個代碼，或改用「加入房間」。");
return;
}
var st = freshState();
return backendSave(input.code, hash, st).then(function () {
enterRoom(input.code, hash, st);
});
});
}).catch(function (err) {
gateError(err.message || "建立房間失敗，請稍後再試。");
}).then(function () { setGateBusy(false);});
});

$("btn-join").addEventListener("click", function () {
var input = readGateInputs();
if (!input) return;
setGateBusy(true);
hashPassword(input.code, input.password).then(function (hash) {
return backendGet(input.code, hash).then(function (st) {
if (!st) {
gateError("找不到這個房間，或密碼不正確。第一次使用請先按「建立新房間」。");
return;
}
enterRoom(input.code, hash, st);
});
}).catch(function (err) {
gateError(err.message || "加入房間失敗，請稍後再試。");
}).then(function () { setGateBusy(false);});
});

$("btn-leave").addEventListener("click", leaveRoom);

/* ---------- 分頁 ---------- */
document.querySelectorAll(".tab").forEach(function (tab) {
tab.addEventListener("click", function () {
document.querySelectorAll(".tab").forEach(function (t) { t.classList.remove("is-active");});
tab.classList.add("is-active");
["tasks", "draw", "album", "character", "stories", "memories"].forEach(function (name) {
$("tab-" + name).hidden = name!== tab.dataset.tab;
});
/* 圖鑑中的 New 標記在查看後清除（延遲清除，讓本次查看看得到；下次重繪後消失） */
if (tab.dataset.tab === "album" && state && state.newCardIds && state.newCardIds.length) {
var viewedNewIds = state.newCardIds.slice();
setTimeout(function () {
if (!state || !state.newCardIds) return;
var before = state.newCardIds.length;
state.newCardIds = state.newCardIds.filter(function (id) { return viewedNewIds.indexOf(id) === -1; });
if (state.newCardIds.length !== before) { touch(); scheduleSave(); }
}, 2500);
}
});
});

/* ---------- 每日簽到 ---------- */
function hasCheckedInToday() {
return Boolean(state && state.lastCheckInDate === taipeiToday());
}
function renderCheckIn() {
var btn = $("btn-check-in");
var status = $("check-in-status");
if (!btn || !status || !state) return;
var done = hasCheckedInToday();
btn.disabled = done;
btn.textContent = done ? "今日已簽到" : "簽到領 1 抽";
btn.classList.toggle("is-checked-in", done);
status.textContent = done
? "今天已簽到，1 抽已入帳，明天再來。"
: "今天簽到可獲得 1 抽";
}
function dailyCheckIn() {
if (!state || hasCheckedInToday()) { renderCheckIn(); return; }
state.lastCheckInDate = taipeiToday();
state.totalCompletedEver += 1;
playSound("task");
touch();
renderAll();
scheduleSave();
}
$("btn-check-in").addEventListener("click", dailyCheckIn);

/* ---------- 任務 ---------- */
$("task-form").addEventListener("submit", function (e) {
e.preventDefault();
var input = $("task-input");
var title = input.value.trim();
if (!title ||!state) return;
var difficultySelect = $("task-difficulty");
var difficulty = difficultySelect && TASK_DIFFICULTY[difficultySelect.value]
? difficultySelect.value : "common";
state.tasks.push({
id: "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
title: title,
difficulty: difficulty,
createdDate: taipeiToday(),
completed: false,
completedDate: null,
creditGranted: 0
});
input.value = "";
touch();
renderAll();
scheduleSave();
notifyNewTask(title);
});

/* 勾選未完成任務只是選取（可複選），不立即完成，避免誤觸。 */
function toggleTaskSelection(id) {
var task = state.tasks.find(function (t) { return t.id === id;});
if (!task || task.completed) return;
if (selectedTaskIds[id]) delete selectedTaskIds[id];
else selectedTaskIds[id] = true;
renderTasks();
}

/* 清掉已不存在或已完成的選取（例如被刪除或同步消失）。 */
function pruneSelectedTasks() {
Object.keys(selectedTaskIds).forEach(function (id) {
var task = state.tasks.find(function (t) { return t.id === id;});
if (!task || task.completed) delete selectedTaskIds[id];
});
}

/* 按下「以上任務已完成」才一次完成所有選取任務。 */
function completeSelectedTasks() {
if (!state) return;
pruneSelectedTasks();
var selected = state.tasks.filter(function (t) { return selectedTaskIds[t.id] && !t.completed;});
if (!selected.length) { renderTasks(); return; }
var nowIso = new Date().toISOString();
var today = taipeiToday();
selected.forEach(function (task) {
task.completed = true;
task.completedDate = today;
if (!state.history.some(function (h) { return h.id === task.id; })) {
state.history.push({ id: task.id, title: task.title, date: today, completedAt: nowIso });
if (state.history.length > 1000) state.history = state.history.slice(-1000);
}
if (!task.creditGranted) {
var grant = taskDifficultyCredits(task);
task.creditGranted = grant;
state.totalCompletedEver += grant;
}
});
selectedTaskIds = {};
playSound("task");
touch();
renderAll();
scheduleSave();
}

$("btn-complete-selected").addEventListener("click", completeSelectedTasks);

/* 已完成任務取消勾選即取消完成（維持原有行為）。 */
function uncompleteTask(id) {
var task = state.tasks.find(function (t) { return t.id === id;});
if (!task || !task.completed) return;
task.completed = false;
task.completedDate = null;
// 已發放的抽卡次數不收回，重新完成也不會重複發放，避免無限刷次數。
touch();
renderAll();
scheduleSave();
}

function deleteTask(id) {
delete selectedTaskIds[id];
state.tasks = state.tasks.filter(function (t) { return t.id!== id;});
touch();
renderAll();
scheduleSave();
}

function renderTasks() {
renderCheckIn();
pruneSelectedTasks();
var list = $("task-list");
list.innerHTML = "";
var done = 0;
state.tasks.forEach(function (task) {
if (task.completed) done += 1;
var selected = Boolean(selectedTaskIds[task.id]);
var li = document.createElement("li");
li.className = "task-item" + (task.completed? " is-done": "") + (selected? " is-selected": "");

var check = document.createElement("input");
check.type = "checkbox";
check.className = "task-check";
check.checked = task.completed || selected;
check.setAttribute("aria-label", task.completed? "取消完成：" + task.title: "選取任務：" + task.title);
check.addEventListener("change", function () {
if (task.completed) uncompleteTask(task.id);
else toggleTaskSelection(task.id);
});

var title = document.createElement("span");
title.className = "task-title";
title.textContent = task.title;

var difficulty = taskDifficulty(task);
var badge = document.createElement("span");
badge.className = "task-difficulty difficulty-" + difficulty;
badge.textContent = TASK_DIFFICULTY[difficulty].label + "・" + TASK_DIFFICULTY[difficulty].credits + "抽";

var del = document.createElement("button");
del.type = "button";
del.className = "task-delete";
del.textContent = "刪除";
del.addEventListener("click", function () { deleteTask(task.id);});

li.appendChild(check);
li.appendChild(title);
li.appendChild(badge);
li.appendChild(del);
list.appendChild(li);
});
$("task-empty").hidden = state.tasks.length > 0;
$("task-progress").textContent = state.tasks.length
? "已完成 " + done + " / " + state.tasks.length + " 項"
: "";
var selectedCount = Object.keys(selectedTaskIds).length;
var confirmBtn = $("btn-complete-selected");
confirmBtn.disabled = selectedCount === 0;
confirmBtn.textContent = selectedCount
? "以上任務已完成（" + selectedCount + "）"
: "以上任務已完成";
}

/* ---------- 抽卡 ---------- */
function pickCard() {
var rarity;
if (state && state.legendaryPity >= LEGENDARY_PITY_LIMIT - 1) {
/* 保底觸發：第 40 抽必出傳說（傳說池均分） */
rarity = "legendary";
} else {
var total = RARITY_WEIGHTS.reduce(function (sum, r) { return sum + r.weight;}, 0);
var roll = Math.random() * total;
rarity = "common";
for (var i = 0; i < RARITY_WEIGHTS.length; i++) {
if (roll < RARITY_WEIGHTS[i].weight) { rarity = RARITY_WEIGHTS[i].rarity; break;}
roll -= RARITY_WEIGHTS[i].weight;
}
}
var pool = CARDS.filter(function (c) { return c.rarity === rarity;});
var card = pool[Math.floor(Math.random() * pool.length)];
/* 保底計數：出傳說歸零，未出傳說逐抽累計（單抽與十連逐張適用） */
if (state) {
state.legendaryPity = card.rarity === "legendary" ? 0 : (state.legendaryPity || 0) + 1;
}
return card;
}
function pityRemaining() {
var count = state && typeof state.legendaryPity === "number" ? state.legendaryPity : 0;
return Math.max(1, LEGENDARY_PITY_LIMIT - count);
}

/* 卡牌裝飾改用仙境故事小圖示（定義在 index.html）。 */
var CARD_ICONS = {
"alice": "key", "white-rabbit": "watch", "cheshire-cat": "mushroom",
"mad-hatter": "teapot", "march-hare": "teapot", "dormouse": "mushroom",
"queen-of-hearts": "rose", "knave-of-hearts": "rose", "white-queen": "key",
"drink-me": "potion", "eat-me": "mushroom", "caterpillar": "mushroom",
"flamingo": "rose", "card-soldier": "rose",
"duchess": "teapot", "pig-baby": "mushroom", "tweedles": "key",
"dodo": "mushroom", "red-knight": "rose"
};
function storyIcon(card) {
var name = CARD_ICONS[card.id] || "key";
return '<svg width="18" height="18" class="story-icon" aria-hidden="true"><use href="#icon-' + name + '"></use></svg>';
}


/* 放大檢視立繪動態影片對照表：傳說卡加入時在此新增一筆即可 */
var CARD_LIVE_VIDEOS = {
"alice": "assets/cards/alice-live.mp4",
"mad-hatter": "assets/cards/mad-hatter-live.mp4",
"queen-of-hearts": "assets/cards/queen-of-hearts-live.mp4"
};
function markNewCard(id) {
if (!state.newCardIds) state.newCardIds = [];
if (state.newCardIds.indexOf(id) === -1) state.newCardIds.push(id);
}
function cardHTML(card, locked, context, isNew) {
var liveVideo = (!locked && context === "lightbox") ? CARD_LIVE_VIDEOS[card.id] : null;
var zoomLive = Boolean(liveVideo);
var reduceMotion = window.matchMedia &&
window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* 放大檢視：原本立繪靜圖墊底，動態影片疊上只播一次，
   播完淡出 crossfade 回靜圖；reduced-motion 直接靜圖不播影片 */
var artMedia = zoomLive
? '<img class="card-img card-still" src="assets/cards/' + card.id + '.webp" alt="' + card.name + '立繪" onerror="this.remove()">' +
(reduceMotion ? "" :
'<video class="card-img card-video" src="' + liveVideo + '" poster="assets/cards/' + card.id + '.webp"' +
' autoplay muted playsinline preload="auto" aria-label="' + card.name + '立繪動態"></video>')
: '<img class="card-img" src="assets/cards/' + card.id + '.webp" alt="' + card.name + '立繪" loading="lazy" onerror="this.remove()">';
var art = locked
? '<div class="card-symbol" aria-hidden="true">？</div>'
: '<div class="card-symbol" aria-hidden="true">' + storyIcon(card) + "</div>" + artMedia;
var live2d = (!locked && card.rarity === "legendary");
return '<div class="game-card rarity-' + card.rarity + (card.id === "queen-of-hearts" ? " card-queen-of-hearts" : "") + (live2d ? " is-live2d" : "") + (zoomLive ? " zoom-live" : "") + '" style="--card-a:' + card.a + ";--card-b:" + card.b + '">' +
'<div class="card-ornament" aria-hidden="true">' + storyIcon(card) + "</div>" +
(!locked && isNew ? '<div class="card-new-badge" lang="en" aria-label="新卡">New</div>' : "") +
'<div class="card-art">' + art + "</div>" +
(live2d ? '<div class="live2d-dust" aria-hidden="true"></div><div class="live2d-glint" aria-hidden="true"></div>' : "") +
'<div class="card-caption">' +
'<div class="card-name">' + card.name + "</div>" +
'<div class="card-name-en" lang="en">' + card.en + "</div>" +
'<div class="card-rarity">' + RARITY_LABEL[card.rarity] + "</div>" +
'<div class="card-story">《' + (card.story || "愛麗絲夢遊仙境") + "》</div>" +
'<div class="card-line">' + (locked? "尚未收集": card.line) + "</div>" +
"</div></div>";
}

function renderDraw() {
$("draw-credits").textContent = credits();
$("tab-credits").textContent = credits();
var pityEl = $("draw-pity");
if (pityEl) {
var remaining = pityRemaining();
pityEl.textContent = remaining <= 1
? "保底：下一抽必出傳說！"
: "保底：再 " + remaining + " 抽必出傳說";
}
var tenBtn = $("btn-ten-draw");
if (tenBtn) tenBtn.disabled = Boolean(drawing || pendingFlip || (tenDraw && tenDraw.flipping));
// 無抽卡按鈕：閒置卡背提示依剩餘次數更新（等待翻開時不覆蓋提示）
var stage = $("draw-card");
if (stage && !pendingFlip && !stage.classList.contains("is-flipped")) setDrawHint(false);
}

/* 點卡抽卡＋手動翻卡：閒置點卡牌本身抽卡，抽卡後停在卡背呼吸等待，
   必須由使用者下一個手勢（點卡牌或橫滑）才翻開。
   根因防護：pendingFlip 先以 ready=false 武裝 650ms，抽卡同一次點擊的
   穿透/ghost click 落在卡牌上也不會誤翻。 */
function setDrawHint(waiting) {
var stage = $("draw-card");
var text = $("draw-back-text");
var flipped = stage.classList.contains("is-flipped");
/* 翻開後卡背提示文字必須清空，避免文字透到卡面（殘留文字根因） */
if (text) text.innerHTML = waiting ? "點一下或滑動<br>翻開"
: (flipped ? "" : (credits() > 0 ? "點一下卡牌<br>抽卡" : "完成任務後<br>來翻開一張卡"));
stage.classList.toggle("is-awaiting-flip", waiting);
var wrap = $("draw-float");
// 閒置卡背與等待翻開都呼吸起伏＋微微發光；翻開後停止
if (wrap) wrap.classList.toggle("is-waiting", waiting || !flipped);
stage.tabIndex = 0;
stage.setAttribute("aria-label", waiting ? "點一下或滑動翻開卡牌"
: (flipped ? "點擊放大觀看卡牌" : "點一下卡牌抽卡"));
}

/* 傳說降臨：大幅抖動＋縮放彈跳＋金色光芒爆發（CSS .is-legendary-burst）
   ＋手機強震動節奏；單抽舞台與十連格子共用。 */
var legendaryAutoTimer = null;
function legendaryBurst(el, reduceMotion) {
if (!el) return;
playSound("legendary");
if (reduceMotion) return;
el.classList.remove("is-legendary-burst");
void el.offsetWidth; /* 重新觸發動畫 */
el.classList.add("is-legendary-burst");
setTimeout(function () { el.classList.remove("is-legendary-burst"); }, 1500);
vibrateDevice([140, 60, 220, 60, 340]);
}

function revealPendingFlip(direction) {
if (!pendingFlip || !pendingFlip.ready) return;
if (Date.now() < pendingFlip.armedAt) return;
var pending = pendingFlip;
pendingFlip = null;
playSound("flip");
suppressDrawClickUntil = Date.now() + 700;
setDrawHint(false);
var stage = $("draw-card");
var inner = stage.querySelector(".draw-card-inner");
stage.classList.remove("is-dragging");
if (pending.card.rarity === "legendary") stage.classList.add("is-legendary-draw");
stage.classList.add("is-flipping");
if (!pending.reduceMotion && direction < 0) {
// 往左滑翻開：沿同方向轉到 -180 度，不回頭重轉。
inner.style.transform = "rotateY(-180deg)";
} else {
inner.style.transform = "";
}
stage.classList.add("is-flipped");
var backText = $("draw-back-text"); if (backText) backText.innerHTML = "";
setTimeout(function () {
stage.classList.remove("is-flipping");
drawing = false;
lastDrawnCard = pending.card;
var wrapR = $("draw-float"); if (wrapR) wrapR.classList.remove("is-waiting");
stage.tabIndex = 0;
stage.setAttribute("aria-label", "點擊放大觀看卡牌");
renderDraw();
var isLegendary = pending.card.rarity === "legendary";
$("draw-result").textContent =
"抽到了" + pending.card.name + "（來自《" + (pending.card.story || "愛麗絲夢遊仙境") + "》）" +
(pending.isNew ? "，新卡入圖鑑！" : "，目前共收集 " + state.collection[pending.card.id] + " 張。") +
(isLegendary ? "" :
(credits() > 0 ? "點卡放大觀看，關閉後點卡抽下一張。" : "點卡放大觀看。"));
if (isLegendary) {
/* 翻開後先浮誇震動＋光芒爆發，再直接卡面放大展示
   （放大檢視播放立繪動態影片一次後淡回靜圖，關閉回到抽卡） */
legendaryBurst(stage, pending.reduceMotion);
if (legendaryAutoTimer) clearTimeout(legendaryAutoTimer);
legendaryAutoTimer = setTimeout(function () {
legendaryAutoTimer = null;
var box = $("card-lightbox");
if (lastDrawnCard === pending.card && stage.classList.contains("is-flipped") &&
box && box.hidden) {
openCardLightbox(pending.card, true);
}
}, pending.reduceMotion ? 350 : 1400);
}
}, pending.reduceMotion ? 0 : 950);
}

(function setupManualFlip() {
var stage = $("draw-card");
if (!stage) return;
var drag = null;
function innerEl() { return stage.querySelector(".draw-card-inner"); }
stage.addEventListener("pointerdown", function (e) {
if (!pendingFlip || !pendingFlip.ready) return;
drag = { id: e.pointerId, startX: e.clientX, dx: 0 };
stage.classList.add("is-dragging");
var wrapD = $("draw-float"); if (wrapD) wrapD.classList.add("is-dragging");
try { stage.setPointerCapture(e.pointerId); } catch (err) {}
});
stage.addEventListener("pointermove", function (e) {
if (!drag || e.pointerId !== drag.id || !pendingFlip) return;
drag.dx = e.clientX - drag.startX;
if (pendingFlip.reduceMotion) return;
var w = stage.offsetWidth || 270;
var angle = Math.max(-170, Math.min(170, (drag.dx / w) * 180));
innerEl().style.transform = "rotateY(" + angle + "deg)";
});
function endDrag(e, cancelled) {
if (!drag || e.pointerId !== drag.id) return;
var dx = drag.dx;
drag = null;
stage.classList.remove("is-dragging");
var wrapE = $("draw-float"); if (wrapE) wrapE.classList.remove("is-dragging");
if (cancelled) { innerEl().style.transform = ""; return; }
var w = stage.offsetWidth || 270;
if (Math.abs(dx) < 10) revealPendingFlip(1);
else if (Math.abs(dx) >= w / 4) revealPendingFlip(dx < 0 ? -1 : 1);
else innerEl().style.transform = ""; // 沒滑過門檻，彈回卡背
}
stage.addEventListener("pointerup", function (e) { endDrag(e, false); });
stage.addEventListener("pointercancel", function (e) { endDrag(e, true); });
/* 點擊備援：部分手機瀏覽器 pointerup 可能被取消，click 仍可翻開。
   閒置卡背（尚未抽卡、未翻開）點一下則開始抽卡並停在卡背等待翻開；
   已翻開時不攔截，交給放大檢視的 click 處理。 */
stage.addEventListener("click", function () {
if (pendingFlip) {
if (pendingFlip.ready) revealPendingFlip(1);
return;
}
if (!drawing && !stage.classList.contains("is-flipped")) startDraw();
});
stage.addEventListener("keydown", function (e) {
if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
e.preventDefault();
if (pendingFlip) { if (pendingFlip.ready) revealPendingFlip(1); return; }
if (!drawing && !stage.classList.contains("is-flipped")) startDraw();
});
})();

function startDraw() {
if (!state || drawing || pendingFlip) return;
if (credits() <= 0) {
$("draw-result").textContent = "目前沒有抽卡次數，完成任務後再來點卡抽卡。";
setDrawHint(false);
return;
}
drawing = true;
lastDrawnCard = null;
if (legendaryAutoTimer) { clearTimeout(legendaryAutoTimer); legendaryAutoTimer = null; }
hideTenDraw();
state.drawsUsed += 1;
var card = pickCard();
var isNew =!state.collection[card.id];
state.collection[card.id] = (state.collection[card.id] || 0) + 1;
if (isNew) markNewCard(card.id);
touch();
renderAll();
scheduleSave();

var stage = $("draw-card");
var front = $("draw-front");
front.innerHTML = cardHTML(card, false, null, isNew);
$("draw-result").textContent = "";
stage.classList.remove("is-legendary-draw");
stage.classList.remove("is-flipping");
var reduceMotion = window.matchMedia &&
window.matchMedia("(prefers-reduced-motion: reduce)").matches;
pendingFlip = { card: card, isNew: isNew, reduceMotion: reduceMotion, ready: false, armedAt: Date.now() + 650 };
var inner = stage.querySelector(".draw-card-inner");
inner.style.transform = "";
var wasFlipped = stage.classList.contains("is-flipped");
stage.classList.remove("is-flipped");
// 立刻進入等待狀態：呼吸起伏＋微微發光＋提示文字；但 ready 延遲武裝，
// 確保抽卡的同一次點擊（或穿透 click）絕對不會順手把卡翻開。
setDrawHint(true);
setTimeout(function () {
if (pendingFlip && pendingFlip.card === card) pendingFlip.ready = true;
}, (!reduceMotion && wasFlipped) ? 950 : 650);
}

/* ---------- 十連抽 ---------- */
function hideTenDraw() {
var box = $("ten-draw"); if (box) box.hidden = true;
var stageWrap = document.querySelector(".draw-stage"); if (stageWrap) stageWrap.hidden = false;
if (tenDraw && tenDraw.timer) { clearInterval(tenDraw.timer); clearTimeout(tenDraw.timer); }
tenDraw = null;
}
function startTenDraw() {
if (!state || drawing || pendingFlip || (tenDraw && tenDraw.flipping)) return;
if (credits() < 10) {
$("draw-result").textContent = "十連抽需要 10 次抽卡次數，目前只有 " + credits() + " 次，完成更多任務再來吧。";
return;
}
drawing = true;
lastDrawnCard = null;
state.drawsUsed += 10;
var results = [];
for (var i = 0; i < 10; i++) {
var card = pickCard();
var isNew = !state.collection[card.id];
state.collection[card.id] = (state.collection[card.id] || 0) + 1;
if (isNew) markNewCard(card.id);
results.push({ card: card, isNew: isNew });
}
touch();
tenDraw = { results: results, flipping: false, done: false, timer: null, idx: 0 };
var grid = $("ten-grid");
grid.innerHTML = results.map(function (r) {
return '<div class="ten-cell" data-card-id="' + r.card.id + '">' +
'<div class="ten-inner">' +
'<div class="ten-face ten-back" aria-hidden="true"><svg width="20" height="20" class="story-icon" aria-hidden="true"><use href="#icon-key"></use></svg></div>' +
'<div class="ten-face ten-front">' + cardHTML(r.card, false, null, r.isNew) + "</div>" +
"</div></div>";
}).join("");
$("ten-hint").textContent = "點一下，依序翻開十張卡";
$("ten-result").textContent = "";
$("draw-result").textContent = "";
var stageWrap = document.querySelector(".draw-stage"); if (stageWrap) stageWrap.hidden = true;
$("ten-draw").hidden = false;
drawing = false;
renderAll();
scheduleSave();
}
function flipTenSequentially() {
if (!tenDraw || tenDraw.flipping || tenDraw.done) return;
tenDraw.flipping = true;
$("ten-hint").textContent = "翻開中…";
renderDraw();
var cells = $("ten-grid").querySelectorAll(".ten-cell");
var reduceMotion = window.matchMedia &&
window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var current = tenDraw;
function finish() {
current.timer = null;
current.flipping = false;
current.done = true;
var counts = { legendary: 0, rare: 0, common: 0 };
var newCount = 0;
current.results.forEach(function (r) {
counts[r.card.rarity]++;
if (r.isNew) newCount++;
});
$("ten-hint").textContent = "十連抽完成，點卡可放大觀看";
$("ten-result").textContent = "傳說 " + counts.legendary + " 張、稀有 " + counts.rare +
" 張、普通 " + counts.common + " 張" + (newCount ? "，其中 " + newCount + " 張新卡入圖鑑！" : "。");
renderDraw();
}
function step() {
if (tenDraw !== current) return; /* 已離開十連（回到單抽等），停止續翻 */
if (current.idx >= cells.length) { finish(); return; }
var idx = current.idx++;
var cell = cells[idx];
var card = current.results[idx].card;
cell.classList.add("is-flipped");
playSound("flip", idx);
if (card.rarity === "legendary") {
cell.classList.add("is-legendary-ten");
cell.classList.add("is-legendary-shake");
setTimeout(function () { cell.classList.remove("is-legendary-shake"); }, 1200);
legendaryBurst(cell, reduceMotion);
/* 震動光芒後直接卡面放大展示（影片播一次淡回靜圖）；
   暫停依序翻開，關閉放大後繼續翻剩下的卡 */
current.timer = setTimeout(function () {
if (tenDraw !== current) return;
openCardLightbox(card, false, function () {
if (tenDraw !== current || current.done) return;
$("ten-hint").textContent = "翻開中…";
current.timer = setTimeout(step, reduceMotion ? 0 : 380);
});
}, reduceMotion ? 350 : 1500);
return;
}
current.timer = setTimeout(step, reduceMotion ? 0 : 380);
}
step();
}
(function setupTenDraw() {
var btn = $("btn-ten-draw");
if (btn) btn.addEventListener("click", startTenDraw);
var again = $("btn-ten-again");
if (again) again.addEventListener("click", startTenDraw);
var close = $("btn-ten-close");
if (close) close.addEventListener("click", function () { hideTenDraw(); renderDraw(); });
var grid = $("ten-grid");
if (grid) {
grid.addEventListener("click", function (e) {
if (!tenDraw) return;
if (!tenDraw.done) { flipTenSequentially(); return; }
var cell = e.target.closest ? e.target.closest(".ten-cell") : null;
if (cell && CARD_BY_ID[cell.getAttribute("data-card-id")]) {
openCardLightbox(CARD_BY_ID[cell.getAttribute("data-card-id")], false);
}
});
grid.addEventListener("keydown", function (e) {
if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
e.preventDefault();
flipTenSequentially();
});
}
})();

/* ---------- 圖鑑 ---------- */
function renderAlbum() {
var grid = $("album-grid");
grid.innerHTML = "";
var ownedKinds = 0;
// 依童話故事分類：同頁面以童話名標題＋線條區隔分區
var storyOrder = [];
var byStory = {};
CARDS.forEach(function (card) {
var story = card.story || "愛麗絲夢遊仙境";
if (!byStory[story]) { byStory[story] = []; storyOrder.push(story); }
byStory[story].push(card);
});
storyOrder.forEach(function (story) {
var section = document.createElement("section");
section.className = "album-story-section";
var heading = document.createElement("h3");
heading.className = "album-story-title";
heading.textContent = "《" + story + "》";
section.appendChild(heading);
var divider = document.createElement("hr");
divider.className = "album-story-divider";
section.appendChild(divider);
var storyGrid = document.createElement("div");
storyGrid.className = "album-grid";
byStory[story].forEach(function (card) {
var count = state.collection[card.id] || 0;
if (count > 0) ownedKinds += 1;
var cell = document.createElement("div");
cell.className = "album-cell" + (count > 0? " is-owned": " is-locked");
if (count > 0) {
cell.setAttribute("role", "button");
cell.tabIndex = 0;
cell.setAttribute("aria-label", "放大觀看" + card.name);
cell.title = "點擊放大觀看";
(function (c) {
cell.addEventListener("click", function () { openCardLightbox(c); });
cell.addEventListener("keydown", function (e) {
if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCardLightbox(c); }
});
})(card);
}
cell.innerHTML = cardHTML(card, count === 0, null, count > 0 && state.newCardIds && state.newCardIds.indexOf(card.id) !== -1) +
(count > 0? '<span class="card-count">× ' + count + "</span>": "");
storyGrid.appendChild(cell);
});
section.appendChild(storyGrid);
grid.appendChild(section);
});
$("album-progress").textContent = "已收集 " + ownedKinds + " / " + CARDS.length + " 種";
$("album-bar").style.width = Math.round((ownedKinds / CARDS.length) * 100) + "%";
renderDecompose();
}

/* ---------- 故事書 ---------- */
function chapterUnlocked(chapter) {
return chapter.requires.every(function (id) { return (state.collection[id] || 0) > 0;});
}

function renderStories() {
var list = $("story-list");
list.innerHTML = "";
var unlockedCount = 0;
CHAPTERS.forEach(function (chapter) {
var unlocked = chapterUnlocked(chapter);
if (unlocked) unlockedCount += 1;
var box = document.createElement("article");
box.className = "story-chapter";

var chips = chapter.requires.map(function (id) {
var owned = (state.collection[id] || 0) > 0;
return '<span class="chip' + (owned? " is-owned": "") + '">' +
CARD_BY_ID[id].name + (owned? " ✓": "") + "</span>";
}).join("");

var html =
'<div class="story-combo">' + chapter.combo + "</div>" +
"<h3>" + chapter.title + (unlocked? "": "（未解鎖）") + "</h3>" +
'<div class="chip-row">' + chips + "</div>";

if (unlocked) {
var expanded = Boolean(expandedStories[chapter.id]);
html += '<button type="button" class="btn btn-small btn-ghost story-toggle" data-chapter="' + chapter.id + '">' +
(expanded? "收起故事": "閱讀故事") + "</button>";
if (expanded) {
html += '<div class="story-body">' +
chapter.paragraphs.map(function (p) { return "<p>" + p + "</p>";}).join("") +
"</div>";
}
} else {
html += '<p class="muted small">集齊上面標示的卡牌，就能解鎖這一章。</p>';
}
box.innerHTML = html;
list.appendChild(box);
});

list.querySelectorAll(".story-toggle").forEach(function (btn) {
btn.addEventListener("click", function () {
expandedStories[btn.dataset.chapter] =!expandedStories[btn.dataset.chapter];
renderStories();
});
});

$("story-progress").textContent = "已解鎖 " + unlockedCount + " / " + CHAPTERS.length + " 章";
}



/* ---------- 人物台詞庫：依原著情節選用改寫，每個人物 5-8 句 ---------- */
var CHARACTER_QUOTES = {
"alice": [
"越來越奇怪了，真是越來越奇怪了！",
"我到底是誰？啊，這真是個大謎題。",
"今天早上起床時我還知道自己是誰，可是從那以後，我好像已經變了好幾次。",
"我沒辦法解釋我自己，因為我已經不是我自己了。",
"回到昨天是沒有用的，因為昨天的我和今天的我不一樣。",
"沒有圖畫和對話的書，到底有什麼用呢？",
"要是標著毒藥的瓶子喝多了，遲早會讓人不舒服的。",
"你們不過是一副紙牌罷了，我才不怕你們！"
],
"white-rabbit": [
"哎呀！哎呀！我要遲到了！",
"我的耳朵和鬍鬚啊，時間越來越晚了！",
"公爵夫人！公爵夫人！要是讓她久等，她一定會大發雷霆！",
"我的爪子啊，我的毛和鬍鬚啊！她一定會把我處死的！",
"法庭肅靜！",
"還不行，陛下！要先審判，才輪得到判決。"
],
"cheshire-cat": [
"我們都在這裡瘋了。我瘋了，你也瘋了。",
"你一定是瘋了，否則你不會來到這裡。",
"你要去哪裡，很大程度上決定了你該走哪條路。",
"如果你不在乎去哪裡，那麼走哪條路都無所謂。",
"你遲早會見到我，我們到時候再見吧。",
"我寧可不要親吻國王的手。",
"你說豬也好，說無花果也好，我都不在意。"
],
"mad-hatter": [
"為什麼烏鴉像一張寫字桌？",
"你的頭髮該剪一剪了。",
"如果你像我一樣了解時間，就不會談什麼浪費時間了。",
"現在永遠是六點鐘，也永遠是喝茶時間。",
"你不能拿得比沒有更少，拿得比沒有更多倒是很容易。",
"我看見我吃的東西，和我吃我看見的東西，可不是同一回事。",
"兩天不對！我就說奶油不適合這隻錶的機件。",
"先想清楚要說什麼，然後再說出來。"
],
"march-hare": [
"沒有位子！沒有位子！",
"來喝點酒吧。——雖然桌上根本沒有酒。",
"沒受邀請就坐下，也不是很有禮貌。",
"你應該說你所想的。",
"我得到我喜歡的，和我喜歡我得到的，可不是同一回事。",
"那是最好的奶油，你知道的。",
"再喝一點茶吧。"
],
"dormouse": [
"從前有三個小姊妹，她們住在井底。",
"她們的名字是艾兒西、蕾西和蒂莉。",
"她們靠糖漿過活，所以她們病得很厲害。",
"你說『差不多』，可曾見過『差不多』的圖畫？",
"我睡覺時呼吸，和我呼吸時睡覺，難道不是同一回事嗎？",
"她們在學畫畫，畫的是各種以 M 開頭的東西。"
],
"queen-of-hearts": [
"砍掉她的頭！",
"砍掉他的頭！",
"砍掉他們的頭！",
"先判刑，之後再裁決！",
"你叫什麼名字，孩子？",
"這是誰？",
"她只有一個解決困難的方法，不管大小事都一樣。"
],
"knave-of-hearts": [
"紅心皇后做了些果撻，就在一個夏日裡。",
"紅心騎士偷走了那些果撻，把它們全部帶走了。",
"那封信不是我寫的，他們沒辦法證明是我寫的。",
"我沒有偷那些果撻。",
"請陛下明察，我只是站在被告席上的人。"
],
"white-queen": [
"有時候，我在早餐前就相信了六件不可能的事。",
"只會往回運作的記憶，實在算不上好記憶。",
"規則是：明天有果醬，昨天有果醬——可是今天永遠沒有果醬。",
"相信不可能的事，是需要練習的。",
"你練習得還不夠多。",
"當我像你這麼大時，我每天都練習半小時。",
"果醬是隔天才有的，今天不是隔天，你知道的。"
],
"drink-me": [
"喝我。",
"瓶頸上掛著紙牌，上面用大字漂亮地印著『喝我』。",
"味道像櫻桃派、卡士達、鳳梨、烤火雞、太妃糖和熱奶油吐司混在一起。",
"她縮得像望遠鏡收起來一樣小。",
"小小一口，世界忽然變得好大好大。"
],
"eat-me": [
"吃我。",
"葡萄乾在蛋糕上排成了『吃我』兩個字。",
"好吧，我就吃它吧；變大能拿到鑰匙，變小能鑽過門下。",
"不管變大還是變小，總能進到花園裡。",
"咬一口，個子就呼地長高了。"
],
"caterpillar": [
"你是誰？",
"把你的意思說清楚！",
"回來！我有重要的話要說。",
"控制你的脾氣。",
"你覺得你已經變了，是嗎？",
"你想變成多大的尺寸？",
"蘑菇的一邊會讓你長高，另一邊會讓你變矮。"
],
"flamingo": [
"在皇后的槌球場上，球棍是活生生的火鶴。",
"火鶴總是把脖子扭過來看著玩家。",
"好不容易把火鶴夾在腋下，牠又把頭扭開了。",
"球是刺蝟，球門是彎著腰的紙牌士兵。",
"這場槌球，規則從來沒有人遵守。"
],
"card-soldier": [
"小心一點，五！別把顏料濺到我身上！",
"這裡本來應該是紅玫瑰樹，我們卻誤種了白玫瑰。",
"要是被皇后發現，我們的頭全都要被砍掉。",
"我們正在把白玫瑰塗成紅色！",
"皇后來了！皇后來了！",
"七昨天就該被砍頭了，皇后親口說的。"
],
"duchess": [
"豬！",
"你懂得不多，這是事實。",
"如果每個人都管好自己的事，世界會轉得快得多。",
"對小男孩說話要粗魯一點，他打噴嚏時就揍他一下。",
"每件事都有寓意，只要你找得到。",
"咄，孩子！",
"我現在說不出那是什麼寓意，但我一會兒就會想起來。",
"貓都能咧嘴笑，大多數貓也確實會。"
],
"pig-baby": [
"寶寶一邊打噴嚏，一邊嚎啕大哭。",
"他的鼻子越來越翹，越來越像豬鼻子了。",
"他的眼睛小得像豬的眼睛。",
"被放下之後，他小跑著進了森林。",
"要是他長大不變成一隻英俊的豬，那才奇怪呢。",
"抱在懷裡時，他不停地扭動、哼哼。"
],
"tweedles": [
"反過來說，如果是這樣，可能是；如果是那樣，就會是；但既然不是，就不是。這就是邏輯。",
"你開始就錯了！拜訪的第一件事，是說『你好嗎』並握手！",
"四圈就夠跳一支舞了。",
"他正在做夢，夢見的正是你。",
"如果國王醒來，你就會像蠟燭一樣熄滅——砰！",
"如果你以為我們是蠟像，就應該付錢。",
"同樣！同樣，同樣！",
"哭也不能讓你變得更真實。"
],
"dodo": [
"每個人都贏了，所有人都該有獎品。",
"最好的解釋方法，就是實際做一遍。",
"讓大家乾一點的最好辦法，是來一場核心小組賽跑。",
"比賽結束了！",
"當然，她自己也應該有一份獎品。",
"我們請求你接受這個優雅的頂針。",
"誰來頒獎？當然是她。"
],
"red-knight": [
"喂！喂！將軍！你是我的俘虜！",
"她是我的俘虜，你知道的！",
"那我們就必須為她而戰了。",
"我總是遵守戰鬥規則。",
"他戴上馬頭形狀的頭盔，準備迎戰。",
"兩位騎士雙雙摔下馬，握了握手，紅心武士便騎馬離去了。"
]
};
function randomQuoteFor(card) {
var list = CHARACTER_QUOTES[card.id] || [card.quote || card.line];
var idx = Math.floor(Math.random() * list.length);
var key = "alice-last-quote-" + card.id;
try {
if (list.length > 1 && String(idx) === sessionStorage.getItem(key)) idx = (idx + 1) % list.length;
sessionStorage.setItem(key, String(idx));
} catch (e) { /* 忽略 */ }
return list[idx];
}

/* ---------- 卡牌放大檢視 ---------- */
var lightboxFromDraw = false;
var lightboxOnClose = null;
function openCardLightbox(card, fromDraw, onClose) {
lightboxFromDraw = !!fromDraw;
lightboxOnClose = (typeof onClose === "function") ? onClose : null;
if (legendaryAutoTimer) { clearTimeout(legendaryAutoTimer); legendaryAutoTimer = null; }
var box = $("card-lightbox");
if (!box || !card) return;
$("lightbox-card").innerHTML = cardHTML(card, false, "lightbox");
/* 立繪動態影片只播一次：結束（或載入失敗/無法自動播放）後淡化回原本立繪靜圖。
   每次重新打開放大檢視都重建 DOM，影片從頭再播一次。 */
var liveVideoEl = $("lightbox-card").querySelector(".card-video");
if (liveVideoEl) {
var fadeToStill = function () {
var gc = liveVideoEl.closest ? liveVideoEl.closest(".game-card") : null;
if (gc) gc.classList.add("zoom-done");
setTimeout(function () { liveVideoEl.remove(); }, 1150);
};
liveVideoEl.addEventListener("ended", fadeToStill);
liveVideoEl.addEventListener("error", fadeToStill);
if (liveVideoEl.play) {
var playPromise = liveVideoEl.play();
if (playPromise && playPromise.catch) playPromise.catch(fadeToStill);
}
}
$("lightbox-quote-text").textContent = "「" + randomQuoteFor(card) + "」";
$("lightbox-quote-name").textContent = "——" + card.name;
box.hidden = false;
document.body.classList.add("lightbox-open");
var closeBtn = $("lightbox-close");
if (closeBtn) closeBtn.focus();
}
function closeCardLightbox() {
var box = $("card-lightbox");
if (!box || box.hidden) return;
box.hidden = true;
$("lightbox-card").innerHTML = "";
document.body.classList.remove("lightbox-open");
// 從抽卡放大關閉且還有次數：翻回卡背，點卡即可抽下一張（無按鈕流程）
if (lightboxFromDraw && credits() > 0 && !pendingFlip && !drawing) {
lightboxFromDraw = false;
lastDrawnCard = null;
var stage = $("draw-card");
stage.classList.remove("is-flipped", "is-legendary-draw", "is-flipping");
var inner = stage.querySelector(".draw-card-inner");
if (inner) inner.style.transform = "";
$("draw-result").textContent = "";
setDrawHint(false);
}
lightboxFromDraw = false;
var onClose = lightboxOnClose;
lightboxOnClose = null;
if (onClose) onClose(); /* 十連傳說放大關閉後續翻剩下的卡 */
}
(function setupLightbox() {
var box = $("card-lightbox");
if (!box) return;
$("lightbox-close").addEventListener("click", closeCardLightbox);
box.addEventListener("click", function (e) {
if (e.target === box) closeCardLightbox();
});
document.addEventListener("keydown", function (e) {
if (e.key === "Escape") closeCardLightbox();
});
/* 抽卡翻開後點擊卡面放大（翻開瞬間的 click 不觸發） */
var stage = $("draw-card");
if (stage) {
stage.addEventListener("click", function () {
if (pendingFlip || drawing || !lastDrawnCard) return;
if (Date.now() < suppressDrawClickUntil) return;
if (!stage.classList.contains("is-flipped")) return;
openCardLightbox(lastDrawnCard, true);
});
}
})();

function formatMemoryDate(dateStr) {
var parts = dateStr.split("-");
if (parts.length !== 3) return dateStr;
var weekdays = ["日", "一", "二", "三", "四", "五", "六"];
var d = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
return parts[0] + "年" + (+parts[1]) + "月" + (+parts[2]) + "日（星期" + weekdays[d.getUTCDay()] + "）";
}

function formatMemoryTime(iso) {
if (!iso) return "";
var d = new Date(iso);
if (isNaN(d.getTime())) return "";
try {
return new Intl.DateTimeFormat("zh-TW", {
timeZone: "Asia/Taipei", hour: "2-digit", minute: "2-digit", hour12: false
}).format(d);
} catch (e) { return ""; }
}

function renderMemories() {
var list = $("memory-list");
if (!list) return;
list.innerHTML = "";
var history = (state.history || []).slice().sort(function (a, b) {
var ka = a.completedAt || (a.date + "T00:00:00");
var kb = b.completedAt || (b.date + "T00:00:00");
return kb < ka ? -1 : kb > ka ? 1 : 0;
});
$("memory-empty").hidden = history.length > 0;
$("memory-progress").textContent = history.length ? "共 " + history.length + " 段回憶" : "";
var currentDate = null;
var groupList = null;
history.forEach(function (h) {
if (h.date !== currentDate) {
currentDate = h.date;
var group = document.createElement("section");
group.className = "memory-group";
var head = document.createElement("h3");
head.className = "memory-date";
head.textContent = formatMemoryDate(h.date);
groupList = document.createElement("ul");
groupList.className = "memory-items";
group.appendChild(head);
group.appendChild(groupList);
list.appendChild(group);
}
var li = document.createElement("li");
li.className = "memory-item";
var title = document.createElement("span");
title.className = "memory-title";
title.textContent = h.title;
li.appendChild(title);
var time = formatMemoryTime(h.completedAt);
if (time) {
var timeEl = document.createElement("span");
timeEl.className = "memory-time";
timeEl.textContent = time;
li.appendChild(timeEl);
}
groupList.appendChild(li);
});
}

/* ---------- 人物與水晶 ---------- */
function setCharacterMessage(msg) {
var el = $("character-message");
if (el) el.textContent = msg || "";
}

function renderCharacter() {
if (!state) return;
var ch = state.character;
var imgPath = characterImagePath(ch.gender, ch.outfit);
var outfit = OUTFIT_BY_ID[ch.outfit] || OUTFITS[0];
var siteTitle = ch.name + "的每日任務清單";
var titleEl = $("site-title");
if (titleEl) titleEl.textContent = siteTitle;
document.title = siteTitle;
$("plaque-name").textContent = ch.name;
$("plaque-crystals").textContent = state.crystals;
var plaqueImg = $("plaque-img");
if (plaqueImg.getAttribute("src") !== imgPath) plaqueImg.setAttribute("src", imgPath);
plaqueImg.alt = "";
$("character-crystals").textContent = state.crystals;
$("character-name-display").textContent = ch.name;
$("character-outfit-display").textContent = "・" + (ch.gender === "male" ? "男角色" : "女角色") + "・" + outfit.name;
var img = $("character-img");
if (img.getAttribute("src") !== imgPath) img.setAttribute("src", imgPath);
img.alt = "";
var nameInput = $("character-name-input");
if (document.activeElement !== nameInput) nameInput.value = ch.name;
["male", "female"].forEach(function (gender) {
var btn = $("btn-gender-" + gender);
var active = ch.gender === gender;
btn.classList.toggle("is-active", active);
btn.setAttribute("aria-pressed", active ? "true" : "false");
});
var shop = $("outfit-shop");
shop.innerHTML = "";
OUTFITS.forEach(function (item) {
var owned = ch.ownedOutfits.indexOf(item.id) !== -1;
var wearing = ch.outfit === item.id;
var card = document.createElement("div");
card.className = "outfit-card" + (wearing ? " is-wearing" : "") + (owned ? " is-owned" : "");
var thumb = document.createElement("img");
thumb.className = "outfit-img";
thumb.src = characterImagePath(ch.gender, item.id);
thumb.alt = "";
thumb.loading = "lazy";
thumb.onerror = function () { thumb.classList.add("is-missing"); };
thumb.onload = function () { thumb.classList.remove("is-missing"); };
var title = document.createElement("div");
title.className = "outfit-name";
title.textContent = item.name;
var desc = document.createElement("p");
desc.className = "outfit-desc muted small";
desc.textContent = item.desc;
var status = document.createElement("p");
status.className = "outfit-status";
status.textContent = wearing ? "目前穿著"
: owned ? "已擁有"
: "✦ " + item.price + " 水晶" + (state.crystals < item.price ? "（水晶不足）" : "");
var btn = document.createElement("button");
btn.type = "button";
btn.className = "btn btn-small " + (wearing ? "btn-ghost" : "btn-primary");
btn.dataset.outfit = item.id;
btn.disabled = wearing;
btn.textContent = wearing ? "目前穿著"
: owned ? "更換"
: "購買（" + item.price + " 水晶）";
if (!owned && state.crystals < item.price) btn.classList.add("is-unaffordable");
btn.addEventListener("click", function () { buyOrEquipOutfit(item.id); });
card.appendChild(thumb);
card.appendChild(title);
card.appendChild(desc);
card.appendChild(status);
card.appendChild(btn);
shop.appendChild(card);
});
}

function buyOrEquipOutfit(outfitId) {
if (!state || !OUTFIT_BY_ID[outfitId]) return;
var item = OUTFIT_BY_ID[outfitId];
var ch = state.character;
if (ch.outfit === outfitId) return;
if (ch.ownedOutfits.indexOf(outfitId) !== -1) {
ch.outfit = outfitId;
touch();
renderAll();
scheduleSave();
setCharacterMessage("已換上「" + item.name + "」。");
return;
}
if (state.crystals < item.price) {
setCharacterMessage("水晶不足：購買「" + item.name + "」需要 " + item.price + " 水晶。在卡牌圖鑑分解多餘卡牌（每 10 張換 1 水晶）即可獲得。");
return;
}
state.crystals -= item.price;
ch.ownedOutfits.push(outfitId);
ch.outfit = outfitId;
touch();
renderAll();
scheduleSave();
setCharacterMessage("已購買並換上「" + item.name + "」，剩餘水晶 " + state.crystals + "。");
}

["male", "female"].forEach(function (gender) {
$("btn-gender-" + gender).addEventListener("click", function () {
if (!state || state.character.gender === gender) return;
state.character.gender = gender;
touch();
renderAll();
scheduleSave();
setCharacterMessage("已切換為" + (gender === "male" ? "男" : "女") + "角色，外觀收藏不變。");
});
});

$("character-name-form").addEventListener("submit", function (e) {
e.preventDefault();
if (!state) return;
var name = $("character-name-input").value.trim().slice(0, 20);
if (!name) {
setCharacterMessage("角色名字不能是空白，請輸入名字後再儲存。");
return;
}
state.character.name = name;
touch();
renderAll();
scheduleSave();
setCharacterMessage("角色名字已儲存為「" + name + "」。");
});

/* ---------- 多餘卡牌分解 ---------- */
function surplusTotal() {
if (!state) return 0;
return CARDS.reduce(function (sum, card) {
return sum + Math.max(0, (state.collection[card.id] || 0) - 1);
}, 0);
}

function renderDecompose() {
if (!state) return;
var surplus = surplusTotal();
var gain = Math.floor(surplus / 10);
$("decompose-info").textContent =
"每種卡保留 1 張，多餘的每 10 張可分解成 1 水晶。目前多餘 " + surplus +
" 張，可分解 " + gain + " 水晶" + (gain > 0 ? "。" : "（還差 " + (10 - surplus) + " 張多餘卡）。");
var btn = $("btn-decompose");
btn.disabled = gain <= 0;
btn.textContent = gain > 0
? "分解多餘卡牌（+" + gain + " 水晶）"
: "分解多餘卡牌（需 10 張）";
}

function decomposeSurplus() {
if (!state) return;
var gain = Math.floor(surplusTotal() / 10);
if (gain <= 0) {
$("decompose-message").textContent = "多餘卡牌不足 10 張，還不能分解。";
renderDecompose();
return;
}
var remaining = gain * 10;
/* 先分解普通卡，再稀有，最後傳說；同稀有度先扣多餘張數較多者，盡量保留珍貴重複卡。 */
var rarityRank = { common: 0, rare: 1, legendary: 2 };
var order = CARDS.slice().sort(function (a, b) {
var rankDiff = rarityRank[a.rarity] - rarityRank[b.rarity];
if (rankDiff !== 0) return rankDiff;
var surplusDiff = Math.max(0, (state.collection[b.id] || 0) - 1) -
Math.max(0, (state.collection[a.id] || 0) - 1);
if (surplusDiff !== 0) return surplusDiff;
return CARDS.indexOf(a) - CARDS.indexOf(b);
});
order.forEach(function (card) {
if (remaining <= 0) return;
var count = state.collection[card.id] || 0;
var take = Math.min(Math.max(0, count - 1), remaining);
if (take > 0) {
state.collection[card.id] = count - take;
remaining -= take;
}
});
state.crystals += gain;
touch();
renderAll();
scheduleSave();
$("decompose-message").textContent =
"已分解 " + (gain * 10) + " 張多餘卡牌，獲得 " + gain + " 水晶（目前共 " + state.crystals + " 水晶）。";
}

$("btn-decompose").addEventListener("click", decomposeSurplus);

function renderAll() {
if (!state) return;
renderTasks();
renderMemories();
renderDraw();
renderAlbum();
renderCharacter();
renderStories();
}


/* ---------- 頁尾隨機台詞：每次進入隨機一句，不連續重複 ---------- */
var FOOTER_QUOTES = [];
CARDS.forEach(function (card) {
(CHARACTER_QUOTES[card.id] || []).forEach(function (q) {
FOOTER_QUOTES.push("「" + q + "」——" + card.name);
});
});
(function showRandomQuote() {
var el = $("footer-quote");
if (!el) return;
var last = null;
try { last = sessionStorage.getItem("alice-last-quote"); } catch (e) { /* 忽略 */ }
var idx = Math.floor(Math.random() * FOOTER_QUOTES.length);
if (FOOTER_QUOTES.length > 1 && String(idx) === last) {
idx = (idx + 1 + Math.floor(Math.random() * (FOOTER_QUOTES.length - 1))) % FOOTER_QUOTES.length;
}
el.textContent = FOOTER_QUOTES[idx];
try { sessionStorage.setItem("alice-last-quote", String(idx)); } catch (e) { /* 忽略 */ }
})();


/* ---------- 傳說卡擬 Live2D 視差 ----------
   手指/滑鼠在傳說卡上移動時，卡牌 3D 傾斜，立繪與邊框/文字以不同
   幅度位移形成層次；不攔截 click/pointer 事件，放大與翻卡手勢不受影響。
   rAF 節流、只更新目前一張卡，確保手機流暢。 */
(function setupLive2dParallax() {
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
if (reduce && reduce.matches) return;
var current = null;
var rafId = 0;
var pending = null;
function reset(card) {
if (!card) return;
card.classList.remove("is-tilting");
card.style.removeProperty("--tilt-x");
card.style.removeProperty("--tilt-y");
card.style.removeProperty("--art-x");
card.style.removeProperty("--art-y");
card.style.removeProperty("--frame-x");
card.style.removeProperty("--frame-y");
card.style.removeProperty("--glint-x");
card.style.removeProperty("--glint-y");
}
function apply() {
rafId = 0;
if (!pending) return;
var card = pending.card, nx = pending.nx, ny = pending.ny;
pending = null;
card.classList.add("is-tilting");
card.style.setProperty("--tilt-x", (ny * -7).toFixed(2) + "deg");
card.style.setProperty("--tilt-y", (nx * 9).toFixed(2) + "deg");
card.style.setProperty("--art-x", (nx * -10).toFixed(1) + "px");
card.style.setProperty("--art-y", (ny * -8).toFixed(1) + "px");
card.style.setProperty("--frame-x", (nx * 4).toFixed(1) + "px");
card.style.setProperty("--frame-y", (ny * 3).toFixed(1) + "px");
card.style.setProperty("--glint-x", ((nx + 1) * 50).toFixed(1) + "%");
card.style.setProperty("--glint-y", ((ny + 1) * 50).toFixed(1) + "%");
}
document.addEventListener("pointermove", function (e) {
var t = e.target;
var card = t && t.closest ? t.closest(".game-card.is-live2d") : null;
if (!card) {
if (current) { reset(current); current = null; }
return;
}
/* 抽卡未翻開時正面不可見，不做傾斜，避免干擾翻卡拖曳 */
var drawStage = card.closest ? card.closest("#draw-card") : null;
if (drawStage && !drawStage.classList.contains("is-flipped")) return;
if (current && current !== card) reset(current);
current = card;
var rect = card.getBoundingClientRect();
if (!rect.width || !rect.height) return;
var nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
var ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
pending = { card: card, nx: nx, ny: ny };
if (!rafId) rafId = window.requestAnimationFrame(apply);
}, { passive: true });
function clearCurrent() { if (current) { reset(current); current = null; } }
document.addEventListener("pointerup", clearCurrent, { passive: true });
document.addEventListener("pointercancel", clearCurrent, { passive: true });
document.addEventListener("pointerleave", clearCurrent, { passive: true });
})();

/* ---------- 推播通知（Web Push） ---------- */
/* 新增任務時，透過 Supabase Edge Function send-push 通知房間裡的其他裝置。
   訂閱資訊存在共享 state.pushSubscriptions；每台裝置各自按「開啟推播通知」訂閱。
   iPhone 必須先把網站「加入主畫面」，從主畫面圖示開啟後才能訂閱（iOS 限制）。 */
var pushRegistration = null;
var ownPushEndpoint = null;

function pushSupported() {
return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}
function isStandaloneApp() {
return Boolean(
(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
window.navigator.standalone
);
}
function isIOSDevice() {
return /iPhone|iPad|iPod/.test(navigator.userAgent || "") ||
(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function setPushStatus(text) {
var el = $("push-status");
if (!el) return;
el.textContent = text || "";
el.hidden = !text;
}
function renderPushButton() {
var btn = $("btn-push");
if (!btn) return;
if (!pushSupported()) {
btn.textContent = "推播通知：此裝置不支援";
btn.disabled = true;
return;
}
if (Notification.permission === "denied") {
btn.textContent = "推播通知：已被封鎖";
btn.classList.remove("is-on");
return;
}
if (Notification.permission === "granted" && ownPushEndpoint) {
btn.textContent = "推播通知：已開啟";
btn.classList.add("is-on");
return;
}
btn.textContent = "開啟推播通知";
btn.classList.remove("is-on");
}
function urlBase64ToUint8Array(base64String) {
var padding = "=".repeat((4 - (base64String.length % 4)) % 4);
var base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
var raw = window.atob(base64);
var output = new Uint8Array(raw.length);
for (var i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i);
return output;
}
/* 把這台裝置的訂閱寫入共享 state（以 endpoint 去重），回傳是否有變更。 */
function rememberPushSubscription(sub) {
if (!sub || !state) return false;
var json = typeof sub.toJSON === "function" ? sub.toJSON() : sub;
if (!json || typeof json.endpoint !== "string" || !json.keys) return false;
ownPushEndpoint = json.endpoint;
var record = {
endpoint: json.endpoint,
keys: { p256dh: json.keys.p256dh, auth: json.keys.auth }
};
var exists = state.pushSubscriptions.some(function (s) {
return s.endpoint === record.endpoint;
});
if (exists) return false;
state.pushSubscriptions.push(record);
if (state.pushSubscriptions.length > 10) {
state.pushSubscriptions = state.pushSubscriptions.slice(-10);
}
return true;
}
function ensurePushRegistration() {
if (!pushSupported()) return Promise.resolve(null);
if (pushRegistration) return Promise.resolve(pushRegistration);
return navigator.serviceWorker.register("sw.js").then(function (reg) {
pushRegistration = reg;
return reg;
}).catch(function () { return null; });
}
/* 進入房間後：若這台裝置早已訂閱，確保訂閱有寫進目前房間。 */
function syncOwnPushSubscription() {
if (!pushSupported() || Notification.permission !== "granted") {
renderPushButton();
return;
}
ensurePushRegistration().then(function (reg) {
if (!reg) { renderPushButton(); return; }
return reg.pushManager.getSubscription().then(function (sub) {
if (sub && rememberPushSubscription(sub)) {
touch();
scheduleSave();
}
renderPushButton();
});
}).catch(function () { renderPushButton(); });
}
function enablePush() {
if (!pushSupported()) {
setPushStatus(isIOSDevice()
? "iPhone 要先把網站加入主畫面，再從主畫面圖示開啟，才能開啟推播通知：點 Safari 下方的分享按鈕，選「加入主畫面」。"
: "這個瀏覽器不支援推播通知，請換用 Chrome、Edge 或 Safari 再試。");
return;
}
if (isIOSDevice() && !isStandaloneApp()) {
setPushStatus("iPhone 要先把網站加入主畫面，再從主畫面圖示開啟，才能開啟推播通知：點 Safari 下方的分享按鈕，選「加入主畫面」，然後從主畫面打開這個網站再按一次。");
return;
}
if (!session || !state) {
setPushStatus("請先進入房間，再開啟推播通知，這樣通知才知道要送到哪個房間。");
return;
}
if (!VAPID_PUBLIC_KEY) {
setPushStatus("推播尚未設定完成（缺少 VAPID 公鑰），請稍後再試。");
return;
}
setPushStatus("正在開啟推播通知…");
Notification.requestPermission().then(function (permission) {
if (permission !== "granted") {
setPushStatus("通知權限被拒絕了。想開啟的話，請到瀏覽器或手機的網站設定裡允許這個網站傳送通知。");
renderPushButton();
return null;
}
return ensurePushRegistration().then(function (reg) {
if (!reg) throw new Error("service worker 註冊失敗");
return reg.pushManager.getSubscription().then(function (existing) {
if (existing) return existing;
return reg.pushManager.subscribe({
userVisibleOnly: true,
applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
});
});
});
}).then(function (sub) {
if (!sub) return;
if (rememberPushSubscription(sub)) {
touch();
scheduleSave();
}
setPushStatus("推播通知已開啟！之後對方新增任務時，這台裝置就會收到通知。");
renderPushButton();
}).catch(function () {
setPushStatus("開啟推播通知失敗，請確認網路後再試一次。");
renderPushButton();
});
}
/* 新增任務成功後通知其他裝置；任何失敗都不影響任務本身。 */
function notifyNewTask(title) {
if (!SHARED || !SEND_PUSH_ENDPOINT || !session || !state) return;
if (!state.pushSubscriptions.length) return;
var send = function () {
fetch(SEND_PUSH_ENDPOINT, {
method: "POST",
headers: {
"Content-Type": "application/json",
"apikey": SUPABASE_ANON_KEY,
"Authorization": "Bearer " + SUPABASE_ANON_KEY
},
body: JSON.stringify({
roomCode: session.code,
roomHash: session.hash,
taskTitle: title,
excludeEndpoint: ownPushEndpoint || ""
})
}).then(function (res) {
return res.ok ? res.json() : null;
}).then(function (result) {
/* 清掉已失效的訂閱，避免清單越積越多。 */
if (result && Array.isArray(result.gone) && result.gone.length && state) {
var before = state.pushSubscriptions.length;
state.pushSubscriptions = state.pushSubscriptions.filter(function (s) {
return result.gone.indexOf(s.endpoint) === -1;
});
if (state.pushSubscriptions.length !== before) {
touch();
scheduleSave();
}
}
}).catch(function () { /* 通知失敗不影響任務新增 */ });
};
if (ownPushEndpoint || !pushSupported()) { send(); return; }
/* 還不知道自己的 endpoint 時先查一次，避免通知到自己。 */
ensurePushRegistration().then(function (reg) {
if (!reg) { send(); return; }
return reg.pushManager.getSubscription().then(function (sub) {
if (sub) ownPushEndpoint = sub.endpoint;
send();
});
}).catch(send);
}
$("btn-push").addEventListener("click", enablePush);
if (pushSupported()) ensurePushRegistration();
renderPushButton();

/* ---------- 啟動 ---------- */
if (!SHARED) $("local-banner").hidden = false;

try {
var saved = JSON.parse(sessionStorage.getItem("alice-session") || "null");
if (saved && saved.code && saved.hash) {
backendGet(saved.code, saved.hash).then(function (st) {
if (st) {
enterRoom(saved.code, saved.hash, st);
} else {
sessionStorage.removeItem("alice-session");
}
}).catch(function () { /* 留在入口畫面 */});
}
} catch (e) { /* 留在入口畫面 */}
})();
