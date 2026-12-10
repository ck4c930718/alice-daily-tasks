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
{ id: "alice", name: "愛麗絲", en: "Alice", rarity: "legendary", symbol: "✦", a: "#7fb3d5", b: "#3a5a8c", line: "好奇心是最好的鑰匙，推開每一扇小門。", quote: "從昨天開始，我已經變了好幾次。"},
{ id: "white-rabbit", name: "白兔", en: "White Rabbit", rarity: "common", symbol: "◷", a: "#b8a888", b: "#6e5f43", line: "遲到了、遲到了！可是茶會總會等你一下下。", quote: "遲到了、遲到了！遲到得不得了！"},
{ id: "cheshire-cat", name: "柴郡貓", en: "Cheshire Cat", rarity: "rare", symbol: "☾", a: "#8e6cc8", b: "#4a2f7a", line: "笑容留下來，煩惱先消失，這也是一種本事。", quote: "我們都在這裡瘋了。我瘋了，你也瘋了。"},
{ id: "mad-hatter", name: "瘋帽子", en: "Mad Hatter", rarity: "rare", symbol: "♛", a: "#c97b4a", b: "#7a3f1f", line: "為什麼烏鴉像寫字桌？先喝杯茶再慢慢想。", quote: "為什麼烏鴉像寫字桌？"},
{ id: "march-hare", name: "三月兔", en: "March Hare", rarity: "common", symbol: "❀", a: "#a8b56b", b: "#5c6b34", line: "茶要趁熱，話要趁興，座位永遠可以再擠一個。", quote: "再喝一點茶吧。"},
{ id: "dormouse", name: "睡鼠", en: "Dormouse", rarity: "common", symbol: "☁", a: "#c9a0a8", b: "#7d5560", line: "先睡一小覺，夢裡的故事會自己長大。", quote: "糖漿井裡，住著三個小姊妹……"},
{ id: "queen-of-hearts", name: "紅心皇后", en: "Queen of Hearts", rarity: "legendary", symbol: "♛", a: "#d94f6a", b: "#7d1f36", line: "氣勢先到，規則隨後——但今天先把任務做完。", quote: "砍掉他的頭！"},
{ id: "knave-of-hearts", name: "紅心騎士", en: "Knave of Hearts", rarity: "common", symbol: "♞", a: "#c46a7d", b: "#74384a", line: "果撻是誰偷的？先完成手邊的事再查案。", quote: "那些果撻，不是我偷的！"},
{ id: "white-queen", name: "白皇后", en: "White Queen", rarity: "rare", symbol: "♜", a: "#d8cfc0", b: "#8a7d68", line: "相信不可能的事，每天練習六件就好。", quote: "我能在早餐前，相信六件不可能的事。"},
{ id: "drink-me", name: "「喝我」藥水", en: "Drink Me", rarity: "rare", symbol: "⚗", a: "#5aa7a0", b: "#245e5a", line: "小小一口，世界忽然變得好大好大。", quote: "喝我。"},
{ id: "eat-me", name: "「吃我」蛋糕", en: "Eat Me", rarity: "common", symbol: "✿", a: "#e0a458", b: "#96622a", line: "咬一口葡萄乾蛋糕，個子跟勇氣一起長高。", quote: "吃我。"},
{ id: "caterpillar", name: "毛毛蟲先生", en: "Caterpillar", rarity: "rare", symbol: "☙", a: "#6fa287", b: "#33523f", line: "抽著水煙慢慢說：你，到底是誰？", quote: "你是誰？"},
{ id: "flamingo", name: "火鶴", en: "Flamingo", rarity: "rare", symbol: "♟", a: "#e58aa5", b: "#9c4a63", line: "被當成球棍也要優雅，脖子彎得剛剛好。", quote: "被當作球棍，也要保持優雅。"},
{ id: "card-soldier", name: "紙牌人", en: "Card Soldier", rarity: "common", symbol: "✦", a: "#9aa3b5", b: "#4c5468", line: "把白玫瑰塗成紅的，忙碌裡也要排整齊。", quote: "我們正在把白玫瑰塗成紅色！"}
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
var expandedStories = {};
var selectedTaskIds = {}; // 本機選取狀態，不寫入共享同步資料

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
selected.forEach(function (task) {
task.completed = true;
task.completedDate = taipeiToday();
if (!task.creditGranted) {
task.creditGranted = true;
state.totalCompletedEver += 1;
}
});
selectedTaskIds = {};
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
var selectedCount = Object.keys(selectedTaskIds).length;
var confirmBtn = $("btn-complete-selected");
confirmBtn.disabled = selectedCount === 0;
confirmBtn.textContent = selectedCount
? "以上任務已完成（" + selectedCount + "）"
: "以上任務已完成";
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

/* 卡牌裝飾改用仙境故事小圖示（定義在 index.html）。 */
var CARD_ICONS = {
"alice": "key", "white-rabbit": "watch", "cheshire-cat": "mushroom",
"mad-hatter": "teapot", "march-hare": "teapot", "dormouse": "mushroom",
"queen-of-hearts": "rose", "knave-of-hearts": "rose", "white-queen": "key",
"drink-me": "potion", "eat-me": "mushroom", "caterpillar": "mushroom",
"flamingo": "rose", "card-soldier": "rose"
};
function storyIcon(card) {
var name = CARD_ICONS[card.id] || "key";
return '<svg width="18" height="18" class="story-icon" aria-hidden="true"><use href="#icon-' + name + '"></use></svg>';
}


/* 傳說卡左上角精緻玫瑰：三層花瓣綻放＋枝蔓垂落（動畫在 styles.css） */
function legendaryRose() {
function petalLayer(cls, count, len, wid, offset, delayBase) {
var out = "";
for (var i = 0; i < count; i++) {
var a = offset + i * (360 / count);
var d = "M38 37 C" + (38 - wid) + " " + (37 - len * 0.45) + " " + (38 - wid * 0.72) + " " + (37 - len * 0.92) +
" 34.5 " + (37 - len) + " C36.4 " + (37 - len * 0.9) + " 39.6 " + (37 - len * 0.9) + " 41.5 " + (37 - len) +
" C" + (38 + wid * 0.72) + " " + (37 - len * 0.92) + " " + (38 + wid) + " " + (37 - len * 0.45) + " 38 37 Z";
out += '<g transform="rotate(' + a + ' 38 36)"><path class="rose-petal ' + cls + '" style="animation-delay:' +
(delayBase + i * 0.16) + 's" d="' + d + '"/></g>';
}
return out;
}
function vineLeaf(x, y, rot, scale, delay) {
return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + scale + ')">' +
'<path class="rose-vine-leaf" style="animation-delay:' + delay + 's" d="M0 0 C7 -6 15 -6 20 0 C15 6 7 7 0 0 Z"/>' +
'<path class="rose-leaf-vein" d="M1.5 0 C7 -1.4 13 -1.2 18.5 0"/></g>';
}
function bud(x, y, rot, delay) {
return '<g class="rose-bud" style="animation-delay:' + delay + 's" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
'<path class="rose-bud-sepal" d="M-4.5 5 C-5.5 0 -3 -4 0 -5 C3 -4 5.5 0 4.5 5 C2 7.5 -2 7.5 -4.5 5 Z"/>' +
'<path class="rose-bud-petal" d="M0 -11 C4.6 -7.5 5.4 -1.5 2.6 3.4 C1 5.6 -1 5.6 -2.6 3.4 C-5.4 -1.5 -4.6 -7.5 0 -11 Z"/>' +
'<path class="rose-bud-line" d="M0 -9.5 C2.2 -6 2.4 -2 .8 2.2"/></g>';
}
return '<svg class="legendary-rose" viewBox="0 0 96 140" aria-hidden="true">' +
/* 垂落枝蔓（在花後方） */
'<g class="rose-vine">' +
'<path class="rose-stem" d="M34 50 C24 66 30 82 20 98 C13 109 15 122 10 134"/>' +
'<path class="rose-stem rose-stem-thin" d="M38 52 C44 68 38 82 46 96 C51 105 49 114 54 122"/>' +
'<path class="rose-tendril" d="M22 92 C12 94 8 102 12 107 C15.5 111 21 108.5 20 103.5"/>' +
'<path class="rose-tendril" d="M44 88 C54 86 59 92 56 98 C53.5 102.5 47.5 100.5 48.5 95.5"/>' +
vineLeaf(24, 74, 155, 0.85, 0.2) + vineLeaf(30, 88, 18, 0.75, 0.7) +
vineLeaf(17, 108, 160, 0.7, 1.1) + vineLeaf(44, 104, 28, 0.62, 0.45) +
vineLeaf(12, 124, 150, 0.55, 1.5) +
bud(10, 136, -18, 0.4) + bud(55, 124, 22, 1.0) +
"</g>" +
/* 花萼與襯葉 */
'<path class="rose-sepal" d="M38 52 C30 46 24 47 17 52 C24 55 29 59 31 64 C34 58 42 58 45 64 C47 59 52 55 59 52 C52 47 46 46 38 52 Z"/>' +
vineLeaf(20, 50, 168, 0.95, 0) + vineLeaf(56, 50, 12, 0.95, 0.5) +
/* 三層花瓣：外層深酒紅、中層粉紅、內層淺粉，逐層綻放 */
petalLayer("rose-petal-outer", 8, 30, 15.5, 8, 0) +
petalLayer("rose-petal-mid", 7, 22.5, 12.5, 34, 0.55) +
petalLayer("rose-petal-inner", 6, 15.5, 9.5, 12, 1.1) +
'<circle class="rose-center" cx="38" cy="36" r="6.4"/>' +
'<path class="rose-spiral" d="M34.2 36.6c.6-3.1 4.8-4.3 7.2-2.1 2.1 1.9.8 5.5-2.1 6-2.4.4-4.1-1.7-3.2-3.6"/>' +
'<path class="rose-spiral rose-spiral-inner" d="M36.8 35.4c1.2-1.3 3.4-.7 3.8.9.3 1.4-1 2.6-2.3 2.3"/>' +
"</svg>";
}

function cardHTML(card, locked) {
var art = locked
? '<div class="card-symbol" aria-hidden="true">？</div>'
: '<div class="card-symbol" aria-hidden="true">' + storyIcon(card) + "</div>" +
'<img class="card-img" src="assets/cards/' + card.id + '.webp" alt="' + card.name + '立繪" loading="lazy" onerror="this.remove()">';
return '<div class="game-card rarity-' + card.rarity + '" style="--card-a:' + card.a + ";--card-b:" + card.b + '">' +
(card.rarity === "legendary" ? legendaryRose() : "") +
'<div class="card-ornament" aria-hidden="true">' + storyIcon(card) + "</div>" +
'<div class="card-art">' + art + "</div>" +
'<div class="card-caption">' +
'<div class="card-name">' + card.name + "</div>" +
'<div class="card-name-en" lang="en">' + card.en + "</div>" +
'<div class="card-rarity">' + RARITY_LABEL[card.rarity] + "</div>" +
'<div class="card-line">' + (locked? "尚未收集": card.line) + "</div>" +
"</div></div>";
}

function renderDraw() {
$("draw-credits").textContent = credits();
$("tab-credits").textContent = credits();
$("btn-draw").disabled = credits() <= 0 || drawing;
}

/* 手動翻卡：抽卡後停在卡背，點一下或橫向滑動才翻開 */
function setDrawHint(waiting) {
var stage = $("draw-card");
var text = $("draw-back-text");
if (text) text.innerHTML = waiting ? "點一下或滑動<br>翻開" : "完成任務後<br>來翻開一張卡";
stage.classList.toggle("is-awaiting-flip", waiting);
stage.tabIndex = waiting ? 0 : -1;
if (waiting) stage.setAttribute("aria-label", "點一下或滑動翻開卡牌");
else stage.removeAttribute("aria-label");
}

function revealPendingFlip(direction) {
if (!pendingFlip || !pendingFlip.ready) return;
var pending = pendingFlip;
pendingFlip = null;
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
setTimeout(function () {
stage.classList.remove("is-flipping");
drawing = false;
lastDrawnCard = pending.card;
renderDraw();
$("draw-result").textContent =
"抽到了" + pending.card.name +
(pending.isNew ? "，新卡入圖鑑！" : "，目前共收集 " + state.collection[pending.card.id] + " 張。");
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
if (cancelled) { innerEl().style.transform = ""; return; }
var w = stage.offsetWidth || 270;
if (Math.abs(dx) < 10) revealPendingFlip(1);
else if (Math.abs(dx) >= w / 4) revealPendingFlip(dx < 0 ? -1 : 1);
else innerEl().style.transform = ""; // 沒滑過門檻，彈回卡背
}
stage.addEventListener("pointerup", function (e) { endDrag(e, false); });
stage.addEventListener("pointercancel", function (e) { endDrag(e, true); });
/* 點擊備援：部分手機瀏覽器 pointerup 可能被取消，click 仍可翻開 */
stage.addEventListener("click", function () {
if (pendingFlip && pendingFlip.ready) revealPendingFlip(1);
});
stage.addEventListener("keydown", function (e) {
if (!pendingFlip || !pendingFlip.ready) return;
if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
e.preventDefault();
revealPendingFlip(1);
}
});
})();

$("btn-draw").addEventListener("click", function () {
if (!state || drawing || credits() <= 0) return;
drawing = true;
lastDrawnCard = null;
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
stage.classList.remove("is-legendary-draw");
stage.classList.remove("is-flipping");
var reduceMotion = window.matchMedia &&
window.matchMedia("(prefers-reduced-motion: reduce)").matches;
pendingFlip = { card: card, isNew: isNew, reduceMotion: reduceMotion, ready: false };
var inner = stage.querySelector(".draw-card-inner");
inner.style.transform = "";
if (!reduceMotion && stage.classList.contains("is-flipped")) {
// 上一張已翻開：先翻回卡背，翻回後才可手動翻開新卡。
setDrawHint(false);
stage.classList.remove("is-flipped");
setTimeout(function () {
if (pendingFlip && pendingFlip.card === card) {
pendingFlip.ready = true;
setDrawHint(true);
}
}, 950);
} else {
// 停在卡背等待使用者點一下或滑動翻開，不自動翻。
stage.classList.remove("is-flipped");
pendingFlip.ready = true;
setDrawHint(true);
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
function openCardLightbox(card) {
var box = $("card-lightbox");
if (!box || !card) return;
$("lightbox-card").innerHTML = cardHTML(card, false);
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
openCardLightbox(lastDrawnCard);
});
}
})();

function renderAll() {
if (!state) return;
renderTasks();
renderDraw();
renderAlbum();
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
