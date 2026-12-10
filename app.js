(function () {
"use strict";

/* ---------- 卡牌資料 ---------- */
var RARITY_LABEL = { common: "普通", rare: "稀有", legendary: "傳說"};
var RARITY_WEIGHTS = [
{ rarity: "common", weight: 65},
{ rarity: "rare", weight: 28},
{ rarity: "legendary", weight: 7}
];

var CARDS = [
{ id: "alice", name: "愛麗絲", rarity: "legendary", suit: "♥", symbol: "✦", a: "#7fb3d5", b: "#3a5a8c", line: "好奇心是最好的鑰匙，推開每一扇小門。"},
{ id: "white-rabbit", name: "白兔", rarity: "common", suit: "♣", symbol: "◷", a: "#b8a888", b: "#6e5f43", line: "遲到了、遲到了！可是茶會總會等你一下下。"},
{ id: "cheshire-cat", name: "柴郡貓", rarity: "rare", suit: "♠", symbol: "☾", a: "#8e6cc8", b: "#4a2f7a", line: "笑容留下來，煩惱先消失，這也是一種本事。"},
{ id: "mad-hatter", name: "瘋帽子", rarity: "rare", suit: "♦", symbol: "♛", a: "#c97b4a", b: "#7a3f1f", line: "為什麼烏鴉像寫字桌？先喝杯茶再慢慢想。"},
{ id: "march-hare", name: "三月兔", rarity: "common", suit: "♣", symbol: "❀", a: "#a8b56b", b: "#5c6b34", line: "茶要趁熱，話要趁興，座位永遠可以再擠一個。"},
{ id: "dormouse", name: "睡鼠", rarity: "common", suit: "♥", symbol: "☁", a: "#c9a0a8", b: "#7d5560", line: "先睡一小覺，夢裡的故事會自己長大。"},
{ id: "queen-of-hearts", name: "紅心皇后", rarity: "legendary", suit: "♥", symbol: "♛", a: "#d94f6a", b: "#7d1f36", line: "氣勢先到，規則隨後——但今天先把任務做完。"},
{ id: "knave-of-hearts", name: "紅心騎士", rarity: "common", suit: "♥", symbol: "♞", a: "#c46a7d", b: "#74384a", line: "果撻是誰偷的？先完成手邊的事再查案。"},
{ id: "white-queen", name: "白皇后", rarity: "rare", suit: "♦", symbol: "♜", a: "#d8cfc0", b: "#8a7d68", line: "相信不可能的事，每天練習六件就好。"},
{ id: "drink-me", name: "「喝我」藥水", rarity: "rare", suit: "♠", symbol: "⚗", a: "#5aa7a0", b: "#245e5a", line: "小小一口，世界忽然變得好大好大。"},
{ id: "eat-me", name: "「吃我」蛋糕", rarity: "common", suit: "♦", symbol: "✿", a: "#e0a458", b: "#96622a", line: "咬一口葡萄乾蛋糕，個子跟勇氣一起長高。"},
{ id: "caterpillar", name: "毛毛蟲先生", rarity: "rare", suit: "♣", symbol: "☙", a: "#6fa287", b: "#33523f", line: "抽著水煙慢慢說：你，到底是誰？"},
{ id: "flamingo", name: "火鶴", rarity: "rare", suit: "♥", symbol: "♟", a: "#e58aa5", b: "#9c4a63", line: "被當成球棍也要優雅，脖子彎得剛剛好。"},
{ id: "card-soldier", name: "紙牌人", rarity: "common", suit: "♠", symbol: "♠", a: "#9aa3b5", b: "#4c5468", line: "把白玫瑰塗成紅的，忙碌裡也要排整齊。"}
];
var CARD_BY_ID = {};
CARDS.forEach(function (c) { CARD_BY_ID[c.id] = c;});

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
}
];

/* ---------- 設定與狀態 ---------- */
var config = window.ALICE_CONFIG || {};
var SUPABASE_URL = (config.SUPABASE_URL || "").replace(/\/+$/, "");
var SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY || "";
var SHARED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
var AI_REPLY_ENDPOINT = (config.AI_REPLY_ENDPOINT || "").trim();

var session = null; // { code, hash}
var state = null;
var lastSyncedUpdatedAt = 0;
var saveTimer = null;
var saveInFlight = false;
var pollTimer = null;
var drawing = false;
var expandedStories = {};

function $(id) { return document.getElementById(id);}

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

function freshState() {
return {
version: 1,
updatedAt: Date.now(),
tasks: [],
totalCompletedEver: 0,
drawsUsed: 0,
collection: {},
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
return {
id: t.id,
title: t.title,
createdDate: typeof t.createdDate === "string"? t.createdDate: taipeiToday(),
completed: Boolean(t.completed),
completedDate: typeof t.completedDate === "string"? t.completedDate: null,
creditGranted: Boolean(t.creditGranted)
};
});
}
if (typeof raw.totalCompletedEver === "number") s.totalCompletedEver = Math.max(0, Math.floor(raw.totalCompletedEver));
if (typeof raw.drawsUsed === "number") s.drawsUsed = Math.max(0, Math.floor(raw.drawsUsed));
if (raw.collection && typeof raw.collection === "object") {
Object.keys(raw.collection).forEach(function (id) {
var n = Math.floor(Number(raw.collection[id]) || 0);
if (CARD_BY_ID[id] && n > 0) s.collection[id] = n;
});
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
$("room-name").textContent = code;
setSyncStatus(SHARED? "已同步": "本機模式");
renderAll();
startPolling();
}

function leaveRoom() {
session = null;
state = null;
stopPolling();
hideCharacterReply();
try { sessionStorage.removeItem("alice-session");} catch (e) { /* 忽略 */}
$("app").hidden = true;
$("gate").hidden = false;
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

/* ---------- 人物回覆 ---------- */
/* 完成任務時，隨機一位仙境人物依人設回應。
   有設定 AI_REPLY_ENDPOINT 時呼叫 AI（金鑰只放在後端 Edge Function），
   未設定或呼叫失敗時，使用 character-replies.js 的內建台詞。 */
var replySeq = 0;
var replyHideTimer = null;

function hideCharacterReply() {
  replySeq += 1;
  if (replyHideTimer) clearTimeout(replyHideTimer);
  replyHideTimer = null;
  $("character-reply").hidden = true;
}

$("reply-close").addEventListener("click", hideCharacterReply);

function showReplyCard(character, text, sourceLabel, loading) {
  var card = CARD_BY_ID[character.id] || {};
  var box = $("character-reply");
  box.style.setProperty("--reply-a", card.a || "#6b5b95");
  box.style.setProperty("--reply-b", card.b || "#3a2b57");
  var avatar = $("reply-avatar");
  avatar.textContent = card.symbol || "✦";
  if (card.id) {
    var avatarImg = document.createElement("img");
    avatarImg.className = "reply-avatar-img";
    avatarImg.src = "assets/cards/" + card.id + ".webp";
    avatarImg.alt = "";
    avatarImg.onerror = function () { avatarImg.remove(); };
    avatar.appendChild(avatarImg);
  }
  $("reply-name").textContent = character.name;
  $("reply-source").textContent = sourceLabel || "";
  var textEl = $("reply-text");
  textEl.textContent = text;
  textEl.classList.toggle("is-loading", Boolean(loading));
  box.hidden = false;
}

function scheduleReplyHide(seq) {
  if (replyHideTimer) clearTimeout(replyHideTimer);
  replyHideTimer = setTimeout(function () {
    if (seq === replySeq) hideCharacterReply();
  }, 14000);
}

function fetchAiReply(character, taskTitle) {
  var headers = { "Content-Type": "application/json" };
  if (SHARED) {
    headers["apikey"] = SUPABASE_ANON_KEY;
    headers["Authorization"] = "Bearer " + SUPABASE_ANON_KEY;
  }
  var controller = window.AbortController ? new AbortController() : null;
  var timer = controller
    ? setTimeout(function () { controller.abort(); }, 8000)
    : null;
  return fetch(AI_REPLY_ENDPOINT, {
    method: "POST",
    headers: headers,
    body: JSON.stringify({
      character: { id: character.id, name: character.name, persona: character.persona },
      task: taskTitle
    }),
    signal: controller ? controller.signal : undefined
  }).then(function (res) {
    if (timer) clearTimeout(timer);
    if (!res.ok) throw new Error("AI reply endpoint error: " + res.status);
    return res.json();
  }).then(function (data) {
    var reply = data && typeof data.reply === "string" ? data.reply.trim() : "";
    if (!reply) throw new Error("AI reply empty");
    return reply.slice(0, 300);
  }).catch(function (err) {
    if (timer) clearTimeout(timer);
    throw err;
  });
}

function showCharacterReply(taskTitle) {
  var replies = window.CharacterReplies;
  if (!replies) return;
  var character = replies.randomCharacter();
  var seq = ++replySeq;

  if (!AI_REPLY_ENDPOINT) {
    showReplyCard(character, replies.localReply(character, taskTitle), "仙境台詞", false);
    scheduleReplyHide(seq);
    return;
  }

  showReplyCard(character, character.name + "正在想怎麼回你……", "AI 生成中", true);
  fetchAiReply(character, taskTitle).then(function (reply) {
    if (seq !== replySeq) return;
    showReplyCard(character, reply, "AI 生成", false);
    scheduleReplyHide(seq);
  }).catch(function () {
    if (seq !== replySeq) return;
    showReplyCard(character, replies.localReply(character, taskTitle), "仙境台詞", false);
    scheduleReplyHide(seq);
  });
}

/* ---------- 分頁 ---------- */
document.querySelectorAll(".tab").forEach(function (tab) {
tab.addEventListener("click", function () {
document.querySelectorAll(".tab").forEach(function (t) { t.classList.remove("is-active");});
tab.classList.add("is-active");
["tasks", "draw", "album", "stories"].forEach(function (name) {
$("tab-" + name).hidden = name!== tab.dataset.tab;
});
});
});

/* ---------- 任務 ---------- */
$("task-form").addEventListener("submit", function (e) {
e.preventDefault();
var input = $("task-input");
var title = input.value.trim();
if (!title ||!state) return;
state.tasks.push({
id: "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
title: title,
createdDate: taipeiToday(),
completed: false,
completedDate: null,
creditGranted: false
});
input.value = "";
touch();
renderAll();
scheduleSave();
});

function toggleTask(id) {
var task = state.tasks.find(function (t) { return t.id === id;});
if (!task) return;
task.completed =!task.completed;
if (task.completed) {
task.completedDate = taipeiToday();
if (!task.creditGranted) {
task.creditGranted = true;
state.totalCompletedEver += 1;
}
} else {
task.completedDate = null;
// 已發放的抽卡次數不收回，重新完成也不會重複發放，避免無限刷次數。
}
touch();
renderAll();
scheduleSave();
if (task.completed) showCharacterReply(task.title);
}

function deleteTask(id) {
state.tasks = state.tasks.filter(function (t) { return t.id!== id;});
touch();
renderAll();
scheduleSave();
}

function renderTasks() {
var list = $("task-list");
list.innerHTML = "";
var done = 0;
state.tasks.forEach(function (task) {
if (task.completed) done += 1;
var li = document.createElement("li");
li.className = "task-item" + (task.completed? " is-done": "");

var check = document.createElement("input");
check.type = "checkbox";
check.className = "task-check";
check.checked = task.completed;
check.setAttribute("aria-label", "標記完成：" + task.title);
check.addEventListener("change", function () { toggleTask(task.id);});

var title = document.createElement("span");
title.className = "task-title";
title.textContent = task.title;

var del = document.createElement("button");
del.type = "button";
del.className = "task-delete";
del.textContent = "刪除";
del.addEventListener("click", function () { deleteTask(task.id);});

li.appendChild(check);
li.appendChild(title);
li.appendChild(del);
list.appendChild(li);
});
$("task-empty").hidden = state.tasks.length > 0;
$("task-progress").textContent = state.tasks.length
? "已完成 " + done + " / " + state.tasks.length + " 項"
: "";
}

/* ---------- 抽卡 ---------- */
function pickCard() {
var total = RARITY_WEIGHTS.reduce(function (sum, r) { return sum + r.weight;}, 0);
var roll = Math.random() * total;
var rarity = "common";
for (var i = 0; i < RARITY_WEIGHTS.length; i++) {
if (roll < RARITY_WEIGHTS[i].weight) { rarity = RARITY_WEIGHTS[i].rarity; break;}
roll -= RARITY_WEIGHTS[i].weight;
}
var pool = CARDS.filter(function (c) { return c.rarity === rarity;});
return pool[Math.floor(Math.random() * pool.length)];
}

function cardHTML(card, locked) {
var art = locked
? '<div class="card-symbol" aria-hidden="true">？</div>'
: '<div class="card-symbol" aria-hidden="true">' + card.symbol + "</div>" +
'<img class="card-img" src="assets/cards/' + card.id + '.webp" alt="' + card.name + '立繪" loading="lazy" onerror="this.remove()">';
return '<div class="game-card rarity-' + card.rarity + '" style="--card-a:' + card.a + ";--card-b:" + card.b + '">' +
'<div class="card-suit">' + card.suit + " " + card.suit + " " + card.suit + "</div>" +
'<div class="card-art">' + art + "</div>" +
'<div class="card-name">' + card.name + "</div>" +
'<div class="card-rarity">' + RARITY_LABEL[card.rarity] + "</div>" +
'<div class="card-line">' + (locked? "尚未收集": card.line) + "</div>" +
"</div>";
}

function renderDraw() {
$("draw-credits").textContent = credits();
$("tab-credits").textContent = credits();
$("btn-draw").disabled = credits() <= 0 || drawing;
}

$("btn-draw").addEventListener("click", function () {
if (!state || drawing || credits() <= 0) return;
drawing = true;
state.drawsUsed += 1;
var card = pickCard();
var isNew =!state.collection[card.id];
state.collection[card.id] = (state.collection[card.id] || 0) + 1;
touch();
renderAll();
scheduleSave();

var stage = $("draw-card");
var front = $("draw-front");
front.innerHTML = cardHTML(card, false);
$("draw-result").textContent = "";
var flip = function () {
stage.classList.add("is-flipped");
setTimeout(function () {
drawing = false;
renderDraw();
$("draw-result").textContent =
"抽到了" + card.name +
(isNew? "，新卡入圖鑑！": "，目前共收集 " + state.collection[card.id] + " 張。");
}, 900);
};
if (stage.classList.contains("is-flipped")) {
stage.classList.remove("is-flipped");
setTimeout(flip, 480);
} else {
requestAnimationFrame(function () { setTimeout(flip, 60);});
}
});

/* ---------- 圖鑑 ---------- */
function renderAlbum() {
var grid = $("album-grid");
grid.innerHTML = "";
var ownedKinds = 0;
CARDS.forEach(function (card) {
var count = state.collection[card.id] || 0;
if (count > 0) ownedKinds += 1;
var cell = document.createElement("div");
cell.className = "album-cell" + (count > 0? "": " is-locked");
cell.innerHTML = cardHTML(card, count === 0) +
(count > 0? '<span class="card-count">× ' + count + "</span>": "");
grid.appendChild(cell);
});
$("album-progress").textContent = "已收集 " + ownedKinds + " / " + CARDS.length + " 種";
$("album-bar").style.width = Math.round((ownedKinds / CARDS.length) * 100) + "%";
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

function renderAll() {
if (!state) return;
renderTasks();
renderDraw();
renderAlbum();
renderStories();
}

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
