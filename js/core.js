"use strict";
/* Vertex Dental Supply: data, accounts and business rules.
   Everything is stored in this browser (localStorage "vx3"). The store object D is the
   one place to swap for a shared online database later. */

const SEED = [[1,"Alwings Dental Bib Roll",7000,"Protection"],[2,"Barrier Film - Blue",13000,"Protection"],[3,"Barrier Film - White",13000,"Protection"],[4,"Chair Cover",8000,"Protection"],[5,"Cotton Roll - 600 pcs",5500,"Disposables"],[6,"Cotton Roll - 2,000 pcs",20000,"Disposables"],[7,"Disposable Hairnets - 100 pcs",3500,"Protection"],[8,"Dental Bib 3-Layer X125",5500,"Protection"],[9,"Disposable Apron Roll",7000,"Protection"],[10,"Disposable Gown X10",14000,"Protection"],[11,"Ear-Loop Mask",3500,"Protection"],[12,"Face Shield X10",6500,"Protection"],[13,"Inspir Gloves X300",19000,"Protection"],[14,"Non-Woven Sponges 2x2",3000,"Disposables"],[15,"Torna Dental Bib",5000,"Protection"],[16,"BMS Articulating Paper",9500,"Clinical"],[17,"Plastic Cheek Retractor",2500,"Clinical"],[18,"Dental Mirrors - 100 pcs",6500,"Disposables"],[19,"Disposable Mirrors - 50 pcs",7000,"Disposables"],[20,"DSP Probe - 50 pcs",5000,"Clinical"],[21,"DSP Tweezers - 50 pcs",7000,"Clinical"],[22,"Air/Water Tips - 250 pcs",12000,"Disposables"],[23,"Air Syringe Tips - 250 pcs",13000,"Disposables"],[24,"Endo Needle",14000,"Endodontics"],[25,"Alwings Needle - 1 Hole",14000,"Endodontics"],[26,"B-F Needle",8000,"Endodontics"],[27,"NOP Needle - G27",8500,"Endodontics"],[28,"Saliva Ejector",7500,"Disposables"],[29,"Saliva Ejector - ASA Dent",5000,"Disposables"],[30,"Saliva Ejector - ASA Fresh",6000,"Disposables"],[31,"Saliva Ejector - Plus IT",5000,"Disposables"],[32,"Micro Applicators",3000,"Clinical"],[33,"Micro Brushes",2000,"Clinical"],[34,"Mixing Tips - Yellow",8800,"Clinical"],[35,"Plastic Wedges with Holes",5000,"Clinical"],[36,"Plastic Wedges with Holes - Discount",4500,"Clinical"],[37,"Alwings Sensor Sleeves - Size 1 Small",11000,"Protection"],[38,"Alwings Sensor Sleeves - Size 2 Large",11000,"Protection"],[39,"Smart Dam Silk Blue - Blue Pack",17000,"Materials"],[40,"Smart Dam Silk Blue - Green Pack",15000,"Materials"],[41,"Tokuso Glass Ionomer",64000,"Materials"],[42,"Topical Anesthetic Gel",7700,"Materials"],[43,"Impression Tray",4000,"Trays"],[44,"Fara Dent Impression Trays",3000,"Trays"],[45,"Shark Impression Trays",4000,"Trays"],[46,"Disposable Tray - Medium",3000,"Trays"],[47,"Brilliant Tray",4000,"Trays"],[48,"Towel Tray",6000,"Trays"],[49,"Torna Pleat Night Guard",16000,"Materials"],[50,"Pouch - 57x130 mm",4500,"Sterilization"],[51,"Alwings Pouch - 70x260 mm",7500,"Sterilization"],[52,"Opti Med Pouch - 90x260 mm",9500,"Sterilization"]];
const STAFF = [{"id": "u-owner", "role": "owner", "name": "Ahmad", "email": "owner@vertexdental.iq", "salt": "0c16f8876e6bf793", "hash": "d4bc035cacb0a3aa5234559df25021c02b128a2911f1b136e58fb884cb5cc33d"}, {"id": "u-a1", "role": "admin", "name": "Admin 1", "email": "admin1@vertexdental.iq", "salt": "ac9c944c3e9c73c6", "hash": "c545cf3b44624f83bee484f278c729fff1773c1ba5103e9b747b12c0de8792a0"}, {"id": "u-a2", "role": "admin", "name": "Admin 2", "email": "admin2@vertexdental.iq", "salt": "b64aa2c6628b18f2", "hash": "ac06c98042d2ac4c105524d429d2693dfcd7cf4328b1d01fd77d404348ce1832"}, {"id": "u-a3", "role": "admin", "name": "Yusf", "email": "admin3@vertexdental.iq", "salt": "abe347e9050ca986", "hash": "3d5e8be6ca1c681ba02b20bc12b6dab12b18a47e8587e2cf6377b5f78e6ebeee"}, {"id": "u-r1", "role": "rep", "name": "Dr. Aso", "email": "aso.rep@vertexdental.iq", "salt": "37e45c76ca3a99d8", "hash": "8fd9faa2dbdf92c2693e5a88d40742479151f2ce12ed60d4cc084ad202128b99"}, {"id": "u-r2", "role": "rep", "name": "Dr. Omar", "email": "omar.rep@vertexdental.iq", "salt": "f4f743b17f82b54a", "hash": "c36b951bdb615f93f965a77e92c13989a2dc89780e4e1db4fcc7adbc1cba9202"}];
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
const normPhone = v => { let d = String(v || "").replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/\D/g, ""); if (d.startsWith("00964")) d = d.slice(5); else if (d.startsWith("964")) d = d.slice(3); else if (d.startsWith("0")) d = d.slice(1); return /^7\d{9}$/.test(d) ? "+964 " + d.slice(0,3) + " " + d.slice(3,6) + " " + d.slice(6) : ""; };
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
function next(p) { D.seq[p] = (D.seq[p] || 0) + 1; return `${p}-${String(D.seq[p]).padStart(4, "0")}`; }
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
/* ---------- Load / save ---------- */
function load() {
  try {
    const j = JSON.parse(localStorage.getItem(KEY));
    if (j && j.v === 4 && Array.isArray(j.tx)) {
      for (const s of STAFF) { const u = j.users.find(x => x.id === s.id); if (!u) j.users.push({...s, phone:"", target:0, on:true, at:Date.now()}); }
      if (!Array.isArray(j.clients)) j.clients = [];
      return j;
    }
    ["vx3", "vx3-me"].forEach(k => localStorage.removeItem(k));
  } catch {}
  const b = blank(), prev = D; D = b;
  for (const p of b.packages) p.price = packValue(p);
  D = prev; return b;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(D)); return true; }
  catch { toast(tr("Storage is full. Remove some photos or download a backup.")); return false; }
}

/* ---------- Accounts ---------- */
let ME = null, REAL = null;   // REAL = the owner while they look at another account
function restoreSession() {
  try {
    const id = localStorage.getItem(KEY + "-me"); const u = id && user(id); if (u && u.on) ME = u;
    const as = localStorage.getItem(KEY + "-as"), v = as && user(as);
    if (ME && ME.role === "owner" && v) { REAL = ME; ME = v; }
  } catch {}
}
async function signIn(email, pw) {
  const u = D.users.find(x => x.email.toLowerCase() === email.trim().toLowerCase());
  if (!u || !u.hash || !u.on) return tr("Wrong email or password.");
  if (await sha(u.salt + ":" + pw) !== u.hash) return tr("Wrong email or password.");
  ME = u; try { localStorage.setItem(KEY + "-me", u.id); } catch {}
  return "";
}
async function createUser({name, email, phone, pw, role, stage, target}) {
  email = email.trim().toLowerCase();
  if (name.trim().length < 2) return [null, tr("Enter your full name.")];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return [null, tr("Enter a valid email.")];
  if (D.users.some(x => x.email.toLowerCase() === email)) return [null, tr("This email already has an account.")];
  if ((pw || "").length < 6) return [null, tr("Password needs at least 6 characters.")];
  const s = salt();
  const u = {id:uid("u"), name:name.trim(), email, phone:normPhone(phone) || phone.trim(), role, stage:role === "student" ? (+stage || 1) : 0, target:role === "rep" ? (+target || 0) : 0, salt:s, hash:await sha(s + ":" + pw), on:true, at:Date.now()};
  D.users.push(u); save();
  return [u, ""];
}
async function setPassword(u, pw) { u.salt = salt(); u.hash = await sha(u.salt + ":" + pw); save(); }
function signOut() { ME = null; REAL = null; try { localStorage.removeItem(KEY + "-me"); localStorage.removeItem(KEY + "-as"); } catch {} }
const roleName = r => tr({owner:"Owner", admin:"Admin", rep:"Representative", doctor:"Doctor", student:"Student"}[r] || r);
