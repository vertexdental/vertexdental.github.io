"use strict";
/* Vertex Dental Supply: data, accounts and business rules.
   Data is shared online with Firebase (see "Shared online data" below). */

const SEED = [[1,"Alwings Dental Bib Roll",7000,"Protection"],[2,"Barrier Film - Blue",13000,"Protection"],[3,"Barrier Film - White",13000,"Protection"],[4,"Chair Cover",8000,"Protection"],[5,"Cotton Roll - 600 pcs",5500,"Disposables"],[6,"Cotton Roll - 2,000 pcs",20000,"Disposables"],[7,"Disposable Hairnets - 100 pcs",3500,"Protection"],[8,"Dental Bib 3-Layer X125",5500,"Protection"],[9,"Disposable Apron Roll",7000,"Protection"],[10,"Disposable Gown X10",14000,"Protection"],[11,"Ear-Loop Mask",3500,"Protection"],[12,"Face Shield X10",6500,"Protection"],[13,"Inspir Gloves X300",19000,"Protection"],[14,"Non-Woven Sponges 2x2",3000,"Disposables"],[15,"Torna Dental Bib",5000,"Protection"],[16,"BMS Articulating Paper",9500,"Clinical"],[17,"Plastic Cheek Retractor",2500,"Clinical"],[18,"Dental Mirrors - 100 pcs",6500,"Disposables"],[19,"Disposable Mirrors - 50 pcs",7000,"Disposables"],[20,"DSP Probe - 50 pcs",5000,"Clinical"],[21,"DSP Tweezers - 50 pcs",7000,"Clinical"],[22,"Air/Water Tips - 250 pcs",12000,"Disposables"],[23,"Air Syringe Tips - 250 pcs",13000,"Disposables"],[24,"Endo Needle",14000,"Endodontics"],[25,"Alwings Needle - 1 Hole",14000,"Endodontics"],[26,"B-F Needle",8000,"Endodontics"],[27,"NOP Needle - G27",8500,"Endodontics"],[28,"Saliva Ejector",7500,"Disposables"],[29,"Saliva Ejector - ASA Dent",5000,"Disposables"],[30,"Saliva Ejector - ASA Fresh",6000,"Disposables"],[31,"Saliva Ejector - Plus IT",5000,"Disposables"],[32,"Micro Applicators",3000,"Clinical"],[33,"Micro Brushes",2000,"Clinical"],[34,"Mixing Tips - Yellow",8800,"Clinical"],[35,"Plastic Wedges with Holes",5000,"Clinical"],[36,"Plastic Wedges with Holes - Discount",4500,"Clinical"],[37,"Alwings Sensor Sleeves - Size 1 Small",11000,"Protection"],[38,"Alwings Sensor Sleeves - Size 2 Large",11000,"Protection"],[39,"Smart Dam Silk Blue - Blue Pack",17000,"Materials"],[40,"Smart Dam Silk Blue - Green Pack",15000,"Materials"],[41,"Tokuso Glass Ionomer",64000,"Materials"],[42,"Topical Anesthetic Gel",7700,"Materials"],[43,"Impression Tray",4000,"Trays"],[44,"Fara Dent Impression Trays",3000,"Trays"],[45,"Shark Impression Trays",4000,"Trays"],[46,"Disposable Tray - Medium",3000,"Trays"],[47,"Brilliant Tray",4000,"Trays"],[48,"Towel Tray",6000,"Trays"],[49,"Torna Pleat Night Guard",16000,"Materials"],[50,"Pouch - 57x130 mm",4500,"Sterilization"],[51,"Alwings Pouch - 70x260 mm",7500,"Sterilization"],[52,"Opti Med Pouch - 90x260 mm",9500,"Sterilization"]];
const STAFF = [];   // no built-in accounts: everyone signs up, the owner sets their type in Data > People
const KEY = "vx4";
const LOW = 5;
const STAGES = [1, 2, 3, 4, 5];
const EXP_CATS = ["Rent", "Salaries", "Delivery & transport", "Marketing", "Bills (power, internet)", "Office & cleaning", "Other"];
const FLOW = ["pending", "approved", "preparing", "out", "delivered"];
const FLOW_L = {pending:"Waiting", approved:"Approved", preparing:"Preparing", out:"On the way", delivered:"Delivered", rejected:"Rejected", done:"Done", cancelled:"Cancelled"};
const NEXT = {pending:"OK", approved:"Preparing", preparing:"Send out", out:"Delivered"};
const HOLD = new Set(["approved", "preparing", "out", "delivered", "done"]);   // stock is taken in these states
const COUNTS = new Set(["delivered", "done"]);                                   // counted as a sale

/* ---------- Language ---------- */
const LANGS = [["en","English"],["ar","عربي"],["ku","کوردی"]];
let lang = (() => { try { const l = localStorage.getItem("vd-lang"); if (LANGS.some(x => x[0] === l)) return l; const n = navigator.language || ""; return n.startsWith("ckb") || n.startsWith("ku") ? "ku" : n.startsWith("ar") ? "ar" : "en"; } catch { return "en"; } })();
const dict = () => lang === "ar" && typeof AR !== "undefined" ? AR : lang === "ku" && typeof KU !== "undefined" ? KU : null;
const tr = (s, ...a) => { const d = dict(); return ((d && d[s]) || s).replace(/\{(\d)\}/g, (m, i) => a[i] ?? ""); };
const rtl = () => lang !== "en";
const loc = () => lang === "ar" ? "ar-IQ-u-nu-latn" : lang === "ku" ? "ckb-IQ-u-nu-latn" : "en-GB";

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = n => Math.round(n || 0).toLocaleString("en-US");
const moneyT = n => `${num(n)} IQD`;
const money = n => `<span class="nowrap" dir="ltr">${num(n)} <small>IQD</small></span>`;
const pad = n => String(n).padStart(2, "0");
const sod = (d = new Date()) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const som = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const fmtDate = t => new Date(t).toLocaleDateString(loc(), {day:"numeric", month:"short"});
const fmtTime = t => new Date(t).toLocaleString(loc(), {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
const fmtMonth = t => new Date(t).toLocaleDateString(loc(), {month:"long", year:"numeric"});
const uid = p => p + "-" + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 6);
const initials = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
/* Iraq numbers: 0770 123 4567 → +964 770 123 4567. Other countries (29 Dec 2026): start with + or 00, like +1 416 555 1234 */
const normPhone = v => { const raw = String(v || "").replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[۰-۹]/g, c => "۰۱۲۳۴۵۶۷۸۹".indexOf(c)).trim(); let d = raw.replace(/\D/g, "");
  const intl = raw.startsWith("+") || d.startsWith("00");
  if (d.startsWith("00")) d = d.slice(2);
  if (intl && !d.startsWith("964")) return /^[1-9]\d{6,14}$/.test(d) ? "+" + d : "";
  if (d.startsWith("964")) d = d.slice(3); else if (d.startsWith("0")) d = d.slice(1);
  return /^7\d{9}$/.test(d) ? "+964 " + d.slice(0,3) + " " + d.slice(3,6) + " " + d.slice(6) : ""; };
const okUrl = u => /^https:\/\/[^\s<>"']+$/i.test(String(u || ""));
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
const salt = () => [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, "0")).join("");

/* ---------- Store ---------- */
let D;
const costOf = p => Math.round(p * 0.68 / 250) * 250;
const prod = id => D.products.find(x => x.id === id);
const pack = id => D.packages.find(x => x.id === id);
const course = id => D.courses.find(x => x.id === id);
const user = id => D.users.find(x => x.id === id);
const ref = (k, id) => k === "item" ? prod(id) : k === "pack" ? pack(id) : course(id);
const refName = (k, r) => !r ? "?" : k === "course" ? r.title : r.name;
const packValue = p => p.items.reduce((s, [id, q]) => { const x = prod(id); return s + (x ? x.price * q : 0); }, 0);
const packCost = p => p.items.reduce((s, [id, q]) => { const x = prod(id); return s + (x ? x.cost * q : 0); }, 0);
const packCount = p => p.items.reduce((s, [, q]) => s + q, 0);
const unitCost = (k, id) => { const r = ref(k, id); return !r ? 0 : k === "item" ? r.cost : k === "pack" ? packCost(r) : (r.cost || 0); };
/* What an admin or rep can do: the owner ticks each one for each person (29 Dec 2026).
   pv:2 marks an account whose ticks were saved this way; older accounts keep what their type gave them until then. */
const ALLP = ["rc", "cat", "map", "sem", "posts", "money", "spend", "xd"];
const DEF_PERMS = {admin:ALLP.slice(), rep:["rc", "cat", "map", "sem"], washer:["xd"]};
const permsOf = u => !u ? [] : u.role === "owner" ? ALLP.slice() : u.role === "washer" ? ["xd"]
  : u.role === "admin" || u.role === "rep" ? (u.pv === 2 && Array.isArray(u.perms) ? u.perms.filter(k => ALLP.includes(k)) : DEF_PERMS[u.role].slice()) : [];
const hasXd = u => !!u && permsOf(u).includes("xd");   // XDust car wash access
const can = k => k === "xd" ? hasXd(ME) : k === "reg" ? !!ME && !!ME.seller : permsOf(ME).includes(k);
const isStaff = u => u && (u.role === "owner" || u.role === "admin");
function avail(k, id) {
  if (k === "course") return Infinity;
  if (k === "item") { const x = prod(id); return x ? Math.max(0, x.stock) : 0; }
  const p = pack(id); if (!p || !p.items.length) return 0;
  return Math.max(0, Math.min(...p.items.map(([i, q]) => { const x = prod(i); return x ? Math.floor(x.stock / q) : 0; })));
}
function mkLine(l) {
  const r = ref(l.kind, l.ref);
  const o = {kind:l.kind, ref:l.ref, name:r ? refName(l.kind, r) : l.name, qty:l.qty, price:Math.max(0, +l.price || 0), cost:r ? unitCost(l.kind, l.ref) : (l.cost || 0)};
  if (l.kind === "pack") o.parts = r ? r.items.map(([i, q]) => [i, q * l.qty]) : (l.parts || []);
  return o;
}
function finalize(t) {
  t.sub = t.lines.reduce((s, l) => s + l.qty * l.price, 0);
  t.disc = t.type === "sale" ? Math.min(t.sub, Math.max(0, Math.round(+t.disc || 0))) : 0;
  t.total = t.sub - t.disc;
  t.costTotal = t.type === "sale" ? t.lines.reduce((s, l) => s + l.qty * l.cost, 0) : t.total;
  return t;
}
function need(lines) {
  const m = {};
  for (const l of lines) {
    if (l.kind === "item") m[l.ref] = (m[l.ref] || 0) + l.qty;
    else if (l.kind === "pack") { const p = pack(l.ref); if (p) for (const [i, q] of p.items) m[i] = (m[i] || 0) + q * l.qty; }
  }
  return m;
}
function shortage(lines) {
  const m = need(lines);
  for (const id in m) { const x = prod(id); const have = x ? Math.max(0, x.stock) : 0; if (m[id] > have) return tr("Only {0} of {1} in stock.", have, x ? x.name : id); }
  return "";
}
const parts = t => t.lines.flatMap(l => l.kind === "item" ? [[l.ref, l.qty]] : l.kind === "pack" ? (l.parts || []) : []);
function moveStock(t, dir) {
  if (t.type === "sale") { for (const [id, q] of parts(t)) { const x = prod(id); if (x) x.stock -= q * dir; } return; }
  for (const l of t.lines) {
    const x = prod(l.ref); if (!x) continue;
    if (dir > 0) { const old = Math.max(x.stock, 0); x.cost = old + l.qty > 0 ? Math.round((old * x.cost + l.qty * l.price) / (old + l.qty)) : l.price; }
    x.stock += l.qty * dir;
  }
}
/* Change a receipt's status and keep stock right */
function setStatus(t, st) {
  const was = HOLD.has(t.status), now = HOLD.has(st);
  if (t.type === "sale" && !was && now) { t.lines = t.lines.map(mkLine); finalize(t); }
  if (!was && now) moveStock(t, 1);
  if (was && !now) moveStock(t, -1);
  t.status = st;
  if (st === "delivered") t.doneAt = Date.now();
}
function next(p) {
  if (p === "O") return "O-" + Date.now().toString(36).slice(-6).toUpperCase();   // customers cannot see other orders
  const n = D.tx.reduce((m, t) => t.id.startsWith(p + "-") ? Math.max(m, +t.id.slice(p.length + 1) || 0) : m, 0) + 1;
  return `${p}-${String(n).padStart(4, "0")}`;
}
const counted = t => t.type === "sale" && COUNTS.has(t.status);

/* Money in a period */
function stats(f, t, filter) {
  let sales = 0, cost = 0, n = 0, buy = 0, exp = 0;
  for (const x of D.tx) {
    if (x.at < f || x.at >= t || (filter && !filter(x))) continue;
    if (counted(x)) { sales += x.total; cost += x.costTotal; n++; }
    else if (x.type === "buy" && x.status === "done") buy += x.total;
  }
  if (!filter) for (const e of D.expenses) if (e.at >= f && e.at < t) exp += e.amount;
  const gross = sales - cost;
  return {sales, cost, gross, n, buy, exp, net:gross - exp};
}
const repMonth = (id, m = som()) => stats(m.getTime(), addMonths(m, 1).getTime(), x => x.by === id && x.channel === "rep").sales;

/* ---------- Sample data ---------- */
function blank() {
  return {
    v:4, seq:{S:0, B:0, O:0},
    products: SEED.map(([id, name, price, cat]) => ({id:"i" + id, name, cat, price, cost:0, stock:0, img:`img/${pad(id)}.jpg`, on:true, desc:""})),
    packages: [
      {id:"k1", name:"Stage 1 Starter Kit", stage:1, desc:"Gloves, masks, bibs and cotton for your first clinic days.", on:true, items:[["i13",1],["i11",2],["i8",1],["i5",1]]},
      {id:"k2", name:"Stage 2 Lab Kit", stage:2, desc:"Trays, wedges and brushes for the preclinical lab.", on:true, items:[["i43",2],["i35",1],["i33",1],["i32",1]]},
      {id:"k3", name:"Stage 3 Clinic Kit", stage:3, desc:"Mirror, probe, tweezers and retractor for clinic sessions.", on:true, items:[["i18",1],["i20",1],["i21",1],["i17",1],["i14",1]]},
      {id:"k4", name:"Stage 4 Endo Kit", stage:4, desc:"Irrigation needles, rubber dam and sensor sleeves.", on:true, items:[["i24",1],["i39",1],["i37",1],["i42",1]]},
      {id:"k5", name:"Stage 5 Final Year Kit", stage:5, desc:"Everything for your final clinical cases.", on:true, items:[["i13",1],["i11",1],["i50",1],["i51",1],["i28",1],["i16",1]]}
    ],
    courses: [],
    tx: [], expenses: [], posts: [], clients: [],
    users: STAFF.map(s => ({...s, phone:"", target:0, on:true, at:Date.now()}))
  };
}
/* ---------- Shared online data (Firebase) ----------
   Every record is one Firestore document: {j: the record as JSON, plus a few plain fields the
   security rules check}. The plain fields win over the JSON. Costs live in "sec" (owner only). */
const FB_CFG = {apiKey:"AIzaSyDDDT8qftrnt8quSt5GLJfIvU869gQsB9k", authDomain:"vertex-dental-9fbf1.firebaseapp.com", projectId:"vertex-dental-9fbf1", storageBucket:"vertex-dental-9fbf1.firebasestorage.app", messagingSenderId:"674788364631", appId:"1:674788364631:web:aee226557cbae60e86ae12"};
const COLS = ["products", "packages", "courses", "tx", "expenses", "posts", "clients", "users", "wolf", "team", "xdust", "clinic", "sem", "semp"];
const TOP = {tx:["by", "status", "channel"], users:["role", "on", "email", "perms", "stage", "speaker", "seller"], posts:["by", "status"], xdust:["by", "k"], clinic:["by"], sem:["k", "by"], semp:["by"]};
const SECRET = {products:1, courses:1, tx:1};
let FB = null, ON = false, READY = false, NEEDV = false, UNSUB = [], LAST = {}, LASTS = {}, PUB = {}, SEC = {}, PENDING = null, SEEDED = false, TEAMREADY = false;
const clone = o => JSON.parse(JSON.stringify(o));
const docId = (c, r) => c === "tx" ? (r._k || (r._k = uid("t"))) : r.id;
function emptyD() { return {v:4, seq:{S:0, B:0, O:0}, products:[], packages:[], courses:[], tx:[], expenses:[], posts:[], clients:[], users:[], wolf:[], team:[], xdust:[], clinic:[], sem:[], semp:[]}; }
function split(c, r) {
  const o = clone(r); let sec = null;
  if (c === "products" || c === "courses") { sec = {cost:o.cost || 0}; delete o.cost; }
  if (c === "tx") { sec = {costTotal:o.costTotal || 0, lc:(o.lines || []).map(l => l.cost || 0)}; delete o.costTotal; (o.lines || []).forEach(l => { delete l.cost; }); }
  const d = {j:JSON.stringify(o)}; for (const k of TOP[c] || []) d[k] = k === "perms" ? (c === "users" ? permsOf(o) : o[k]) : o[k] ?? null;
  if (c === "users") for (const k of ["speaker", "seller"]) if (!o[k]) delete d[k];   // only when ticked: a new account must not carry them (rules)
  return [d, sec && JSON.stringify(sec)];
}
function joinRec(c, d, sj) {
  const o = JSON.parse(d.j); for (const k of TOP[c] || []) if (d[k] !== undefined && d[k] !== null) o[k] = d[k];
  const s = sj ? JSON.parse(sj) : null;
  if (c === "products" || c === "courses") o.cost = s ? s.cost : 0;
  if (c === "tx") { o.costTotal = s ? s.costTotal : 0; (o.lines || []).forEach((l, i) => { l.cost = s && s.lc[i] != null ? s.lc[i] : 0; }); }
  return o;
}
const SORT = {
  products:(a, b) => (+a.id.slice(1) || 0) - (+b.id.slice(1) || 0),
  wolf:(a, b) => a.at - b.at, team:(a, b) => (a.at || 0) - (b.at || 0), tx:(a, b) => b.at - a.at, posts:(a, b) => b.at - a.at, expenses:(a, b) => a.at - b.at,
  users:(a, b) => (a.at || 0) - (b.at || 0), clients:(a, b) => a.name.localeCompare(b.name), xdust:(a, b) => (b.at || 0) - (a.at || 0)
};
function rebuild(c) {
  const sec = SEC[c] || {};
  D[c] = Object.entries(PUB[c] || {}).map(([id, d]) => joinRec(c, d, sec[id]));
  if (SORT[c]) D[c].sort(SORT[c]);
  LAST[c] = {}; LASTS[c] = {};
  for (const r of D[c]) { const id = docId(c, r), [d, s] = split(c, r); LAST[c][id] = JSON.stringify(d); if (s) LASTS[c][id] = s; }
  if (c === "products") for (const p of D.packages) if (p.price == null) p.price = packValue(p);
}
let redrawT = 0;
let STARTED = "", STXD = false, SECREADY = false;   // my type when the listeners started
function redraw() {
  if (REAL) { REAL = user(REAL.id) || REAL; ME = user(ME.id) || ME; }
  else if (ME) ME = user(ME.id) || ME;
  const me = REAL || ME;
  if (me && STARTED && (me.role !== STARTED || hasXd(me) !== STXD || (!!me.speaker + "" + !!me.seller) !== STSPK || permsOf(me).join() !== STP)) { const m = {...me}; stopAll(); D.users = [m]; REAL = null; ME = m; startAll(m); try { location.hash = typeof PAGES !== "undefined" && PAGES[m.role] ? HOME(m.role) : "#shop"; } catch {} }
  if (me && me.on === false) { U.err = tr("This account is off."); signOut(); return; }
  clearTimeout(redrawT);
  redrawT = setTimeout(() => {
    const a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "file") { a.addEventListener("blur", redraw, {once:true}); return; }
    if (typeof render === "function") render();
  }, 60);
}
function listen(c, q, onFirst) {
  PUB[c] = PUB[c] || {};
  UNSUB.push(q.onSnapshot(snap => {
    for (const ch of snap.docChanges()) { if (ch.type === "removed") delete PUB[c][ch.doc.id]; else PUB[c][ch.doc.id] = ch.doc.data(); }
    rebuild(c); if (onFirst) onFirst(snap); redraw();
  }, e => console.warn(c, e.code)));
}
function listenMe(ref) {
  PUB.users = {};
  UNSUB.push(ref.onSnapshot(d => { if (d.exists) PUB.users = {[d.id]:d.data()}; rebuild("users"); redraw(); }, e => console.warn("me", e.code)));
}
function listenSec() {
  UNSUB.push(FB.db.collection("sec").onSnapshot(snap => { if (!snap.metadata.fromCache) SECREADY = true;
    for (const ch of snap.docChanges()) { const [c, id] = ch.doc.id.split("~"); SEC[c] = SEC[c] || {}; if (ch.type === "removed") delete SEC[c][id]; else SEC[c][id] = ch.doc.data().j; }
    for (const c in SECRET) if (PUB[c]) rebuild(c);
    redraw();
  }, e => console.warn("sec", e.code)));
}
let STSPK = "", STP = "";
function stopAll() { STARTED = ""; SECREADY = false; CLCLOUD = null; UNSUB.forEach(f => f()); UNSUB = []; LAST = {}; LASTS = {}; PUB = {}; SEC = {}; D = emptyD(); }
function startAll(me) {
  const db = FB.db, team = PAGES_ROLES.has(me.role), owner = me.role === "owner"; STARTED = me.role;
  const fam = me.role === "family", boss = owner || (team && permsOf(me).includes("xd"));   // boss: sees all the car wash
  const money = owner || fam || (team && permsOf(me).includes("money")); STXD = hasXd(me); STSPK = !!me.speaker + "" + !!me.seller; STP = permsOf(me).join();
  if (money) listenSec();
  listen("products", db.collection("products"), snap => { if (owner && !SEEDED && !snap.metadata.fromCache) { SEEDED = true; if (snap.empty) seed(); } });
  listen("packages", db.collection("packages"));
  listen("courses", db.collection("courses"));
  listen("posts", db.collection("posts"));
  // Smart Start: money (no names) for the owner, ticked team and the speaker; names only for the owner; a seller sees only their own
  if (owner || (team && permsOf(me).includes("sem")) || me.speaker) listen("sem", db.collection("sem"));
  else if (me.seller) listen("sem", db.collection("sem").where("by", "==", me.id));
  if (owner) listen("semp", db.collection("semp")); else if (me.seller) listen("semp", db.collection("semp").where("by", "==", me.id));
  if (me.role === "doctor" || me.role === "student") {
    D.clinic = clLocal(); const keep = D.clinic.slice();
    UNSUB.push(db.collection("clinic").where("by", "==", me.id).onSnapshot(snap => {
      for (const ch of snap.docChanges()) { if (ch.type === "removed") delete (PUB.clinic = PUB.clinic || {})[ch.doc.id]; else (PUB.clinic = PUB.clinic || {})[ch.doc.id] = ch.doc.data(); }
      if (CLCLOUD === null && !snap.metadata.fromCache) { CLCLOUD = true; rebuild("clinic"); if (!D.clinic.length && keep.length) { D.clinic = keep; save(); } }
      else if (CLCLOUD) rebuild("clinic");
      clKeep(); redraw();
    }, e => { console.warn("clinic", e.code); CLCLOUD = false; D.clinic = keep; redraw(); }));
  }
  if (team) {   // also watch my own account, so a change of type reaches me even if I lose access to the list
    UNSUB.push(db.collection("users").doc(me.id).onSnapshot(d => { const r = d.data(); if (r && (r.role !== STARTED || r.on === false)) { PUB.users = PUB.users || {}; PUB.users[d.id] = r; rebuild("users"); redraw(); } }, () => {}));
    listen("team", db.collection("team"), snap => { if (!snap.metadata.fromCache) TEAMREADY = true; });   // the survey of clinics
    listen("tx", db.collection("tx")); listen("clients", db.collection("clients")); listen("users", db.collection("users"), snap => { if (owner && !REAL) restoreSession(); if (owner && !snap.metadata.fromCache) permsUp(); }); }
  else { listen("tx", fam ? db.collection("tx") : db.collection("tx").where("by", "==", me.id)); listenMe(db.collection("users").doc(me.id)); }
  if (boss || fam) listen("xdust", db.collection("xdust"));   // XDust car wash: bosses and family see all
  else if (STXD) { listen("xdust", db.collection("xdust").where("by", "==", me.id)); listen("xdust", db.collection("xdust").where("k", "in", ["task", "svc", "step"])); }
  if (money) listen("expenses", db.collection("expenses"));
  if (owner) listen("wolf", db.collection("wolf"));   // the owner's private to-do list and money
}
/* Once: older admin and rep accounts get their ticks written down (what their type gave them), so the owner can change them one by one */
function permsUp() { const old = D.users.filter(u => (u.role === "admin" || u.role === "rep") && u.pv !== 2 && !u.demo); if (!old.length) return; old.forEach(u => { u.perms = permsOf(u); u.pv = 2; }); save(); }
const PAGES_ROLES = new Set(["owner", "admin", "rep"]);
/* First time the owner signs in: put the item list online (from this phone's old data if it has any) */
function seed() {
  const b = blank(); let old = null;
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 4 && Array.isArray(j.products) && j.products.length) old = j; } catch {}
  const src = old || b;
  for (const k of ["products", "packages", "courses", "expenses", "clients"]) D[k] = clone(src[k] || []);
  for (const p of D.packages) if (p.price == null) p.price = packValue(p);
  save();
}
/* A doctor's patients: in the cloud (only that doctor can read them), and a copy on the phone */
const clKey = () => KEY + "-cl-" + ((REAL || ME || {}).id || "");
function clKeep() { if (!ME || !D.clinic) return; try { localStorage.setItem(clKey(), JSON.stringify(D.clinic)); } catch {} }
function clLocal() { try { return JSON.parse(localStorage.getItem(clKey()) || "[]"); } catch { return []; } }
let CLCLOUD = null;   // true: saved in the cloud too; false: only on this phone for now
function clWarn(e) { console.warn("clinic", e && e.code); CLCLOUD = false; }
function warn(e) { console.warn(e); toast(e && e.code === "permission-denied" ? tr("Not allowed.") : tr("Not saved. Check your internet.")); }
function save() {
  if (!ON || !ME) return true;
  const db = FB.db, owner = (REAL || ME).role === "owner";
  for (const c of COLS) {
    const was = LAST[c] || {}, wasS = LASTS[c] || {}, seen = new Set();
    for (const r of D[c] || []) {
      const id = docId(c, r); seen.add(id);
      const [d, s] = split(c, r), dj = JSON.stringify(d);
      if (was[id] !== dj) { was[id] = dj; db.collection(c).doc(id).set(d).catch(c === "clinic" ? clWarn : warn); }
      if (s && owner && wasS[id] !== s) { wasS[id] = s; db.collection("sec").doc(c + "~" + id).set({j:s}).catch(warn); }
    }
    for (const id of Object.keys(was)) if (!seen.has(id)) {
      delete was[id]; db.collection(c).doc(id).delete().catch(c === "clinic" ? clWarn : warn);
      if (SECRET[c] && owner) { delete wasS[id]; db.collection("sec").doc(c + "~" + id).delete().catch(warn); }
    }
    LAST[c] = was; LASTS[c] = wasS;
  }
  clKeep(); return true;
}
function load() { return emptyD(); }

/* ---------- Accounts (Firebase sign-in) ---------- */
let ME = null, REAL = null, NEWU = null;   // NEWU = a Google user with no account yet: they make their character first   // REAL = the owner while they look at another account
const STAFF_BY_EMAIL = Object.fromEntries(STAFF.map(s => [s.email, s]));
function restoreSession() {
  try {
    const as = localStorage.getItem(KEY + "-as"), v = as && user(as);
    if (ME && ME.role === "owner" && v && v.id !== ME.id) { REAL = ME; ME = v; }
  } catch {}
}
function authErr(e) {
  const c = (e && e.code) || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login/.test(c)) return tr("Wrong email or password.");
  if (/email-already-in-use/.test(c)) return tr("This email already has an account.");
  if (/weak-password/.test(c)) return tr("Password needs at least 6 characters.");
  if (/too-many-requests/.test(c)) return tr("Too many tries. Wait a few minutes.");
  if (/network/.test(c)) return tr("No internet. Try again.");
  return tr("Something went wrong. Try again.") + (c ? " (" + c.replace("auth/", "") + ")" : "");
}
let DONE = null;   // the sign-in that onAuth finished last
const waitMe = id => new Promise(r => { const t0 = Date.now(); (function k() { if ((READY && DONE === id) || Date.now() - t0 > 25000) return r(); setTimeout(k, 50); })(); });
async function onAuth(fu) {
  READY = false; stopAll(); ME = null; REAL = null; NEEDV = false; NEWU = null;
  if (fu) {
    const email = (fu.email || "").toLowerCase(), ref = FB.db.collection("users").doc(fu.uid);
    try {
      let snap = await ref.get().catch(() => ref.get({source:"cache"}));
      let d = snap.exists ? snap.data() : null;
      if (!d) {
        let p = PENDING; if (!p) { try { p = JSON.parse(localStorage.getItem(KEY + "-gp") || "null"); } catch {} }
        try { localStorage.removeItem(KEY + "-gp"); } catch {}
        if (p && !p.name) p = {...p, name:fu.displayName || email.split("@")[0]};
        const st = STAFF_BY_EMAIL[email];
        const u = st ? {id:fu.uid, name:st.name, email, phone:"", role:st.role, stage:0, target:0, on:true, at:Date.now()}
          : p && !p.google ? {id:fu.uid, name:p.name, email, phone:p.phone, role:p.role, stage:p.stage, target:0, on:true, at:Date.now()} : null;
        if (u) { d = split("users", u)[0]; await ref.set(d); }
        else { NEWU = {uid:fu.uid, email, name:fu.displayName || ""}; if (typeof H !== "undefined" && !H.name) H.name = NEWU.name; }
      }
      if (NEWU) {}
      else if (!d) U.err = tr("Something went wrong. Try again.") + " (g1)";
      else {
        const me = joinRec("users", d);
        if (me.on === false) U.err = tr("This account is off.");
        else if (!fu.emailVerified && !STAFF_BY_EMAIL[email]) { ME = me; D.users = [me]; NEEDV = true; }   // must open the link in their email first
        else { ME = me; D.users = [me]; startAll(me); if (typeof loadCart === "function") loadCart(); }
      }
    } catch (e) { console.warn(e); U.err = authErr(e); }
    if (!ME && !NEWU) FB.auth.signOut();
  }
  PENDING = null; DONE = fu ? fu.uid : null; READY = true;
  if (typeof render === "function") render();
}
async function signIn(email, pw) {
  U.err = "";
  let cr; try { cr = await FB.auth.signInWithEmailAndPassword(email.trim().toLowerCase(), pw); } catch (e) { return authErr(e); }
  await waitMe(cr.user.uid);
  return ME ? "" : (U.err || tr("Wrong email or password."));
}
async function createUser({name, email, phone, pw, role, stage, target}) {
  email = email.trim().toLowerCase();
  if (name.trim().length < 2) return [null, tr("Enter your full name.")];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return [null, tr("Enter a valid email.")];
  if ((pw || "").length < 6) return [null, tr("Password needs at least 6 characters.")];
  phone = normPhone(phone) || String(phone || "").trim();
  if (ME && (REAL || ME).role === "owner") {   // owner adds a team member: use a second sign-in so the owner stays signed in
    if (D.users.some(x => x.email.toLowerCase() === email)) return [null, tr("This email already has an account.")];
    try {
      const app2 = firebase.apps.find(a => a.name === "add") || firebase.initializeApp(FB_CFG, "add"), a2 = app2.auth();
      await a2.setPersistence(firebase.auth.Auth.Persistence.NONE);
      const cr = await a2.createUserWithEmailAndPassword(email, pw); await a2.signOut();
      const u = {id:cr.user.uid, name:name.trim(), email, phone, role, stage:0, target:role === "rep" ? (+target || 0) : 0, on:true, at:Date.now()};
      D.users.push(u); save(); return [u, ""];
    } catch (e) { return [null, authErr(e)]; }
  }
  PENDING = {name:name.trim(), phone, role:role === "student" ? "student" : "doctor", stage:role === "student" ? (+stage || 1) : 0};
  let cr; try { cr = await FB.auth.createUserWithEmailAndPassword(email, pw); } catch (e) { PENDING = null; return [null, authErr(e)]; }
  sendCheck(cr.user);
  await waitMe(cr.user.uid);
  return ME ? [ME, ""] : [null, U.err || tr("Something went wrong. Try again.")];
}
async function setPassword(u, pw, old) {
  const fu = FB.auth.currentUser;
  if (!fu || u.id !== fu.uid) return tr("Only {0} can change this password, from their own menu.", u.name);
  try {
    if (old != null) await fu.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(fu.email, old));
    await fu.updatePassword(pw); return "";
  } catch (e) { return /invalid-credential|wrong-password/.test(e.code || "") ? tr("Old password is wrong.") : authErr(e); }
}
/* Sign in with Google: no email link needed (Google already checked the email). A new person becomes a doctor or a student. */
async function googleIn(role, stage) {
  U.err = ""; const pr = new firebase.auth.GoogleAuthProvider(); pr.setCustomParameters({prompt:"select_account"});
  PENDING = {name:"", phone:"", role:role === "student" ? "student" : "doctor", stage:role === "student" ? (+stage || 1) : 0, google:true};
  let cr;
  try { cr = await FB.auth.signInWithPopup(pr); }
  catch (e) { const c = e.code || "";
    if (/popup-blocked|operation-not-supported/.test(c)) { try { localStorage.setItem(KEY + "-gp", JSON.stringify(PENDING)); } catch {} await FB.auth.signInWithRedirect(pr); return ""; }
    console.warn("google", e); PENDING = null; if (/popup-closed|cancelled-popup/.test(c)) return ""; if (/unauthorized-domain/.test(c)) return tr("Firebase does not allow this website yet. Add {0} in Authentication → Settings → Authorized domains.", location.hostname); if (/operation-not-allowed/.test(c)) return tr("Google sign-in is not turned on yet."); return authErr(e); }
  await waitMe(cr.user.uid);
  return ME || NEWU ? "" : (U.err || tr("Something went wrong. Try again.") + " (g2)");
}
function sendCheck(fu) { FB.auth.languageCode = lang === "en" ? "en" : "ar"; return (fu || FB.auth.currentUser).sendEmailVerification(); }
async function checkVerified() {
  const fu = FB.auth.currentUser; if (!fu) return false;
  await fu.reload(); if (!FB.auth.currentUser.emailVerified) return false;
  await FB.auth.currentUser.getIdToken(true); await onAuth(FB.auth.currentUser); return true;
}
async function resetPw(email) {
  FB.auth.languageCode = lang === "en" ? "en" : "ar";
  try { await FB.auth.sendPasswordResetEmail(email.trim().toLowerCase()); return ""; } catch (e) { return authErr(e); }
}
function signOut() { REAL = null; try { localStorage.removeItem(KEY + "-as"); } catch {} if (FB) FB.auth.signOut(); }
function cloudStart() {
  try {
    firebase.initializeApp(FB_CFG);
    FB = {auth:firebase.auth(), db:firebase.firestore()};
    FB.db.enablePersistence({synchronizeTabs:true}).catch(() => {});
    ON = true; FB.auth.onAuthStateChanged(onAuth);
  } catch (e) { console.warn(e); READY = true; U.err = tr("No internet. Try again."); render(); }
}
const roleName = r => tr({owner:"Owner", admin:"Admin", rep:"Representative", doctor:"Doctor", student:"Student", family:"Family", washer:"Car wash worker"}[r] || r);
