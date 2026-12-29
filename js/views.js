"use strict";
/* Vertex Dental Supply: screens and actions */

const svg = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  home:svg('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'),
  shop:svg('<path d="M4 9h16l-1.5 11h-13z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/>'),
  stage:svg('<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
  courses:svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'),
  community:svg('<path d="M4 5h16v11H9l-5 4z"/>'),
  patients:svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M17 8v6M14 11h6"/>'),
  planner:svg('<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M7.5 14l2 2 4-4"/>'),
  orders:svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>'),
  sell:svg('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  stock:svg('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>'),
  ok:svg('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  data:svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  cart:svg('<path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>'),
  plus:svg('<path d="M12 5v14M5 12h14"/>', 2.4),
  pack:svg('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>', 1.8),
  doctor:svg('<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/><path d="M9 15v3a2 2 0 1 0 4 0M16 15v2"/>', 1.8),
  target:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),
  pdf:svg('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>'),
  back:svg('<path d="M15 5l-7 7 7 7"/>'),
  out:svg('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
  key:svg('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>'),
  file:svg('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
  book:svg('<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>'),
  map:svg('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
  wolf:svg('<path d="M4 3l4 5h8l4-5v9l-3 5-5 4-5-4-3-5z"/><path d="M9 12h.01M15 12h.01M10 16l2 1.5 2-1.5"/>'),
  tooth:svg('<path d="M7 3c-3 0-4 3-3.5 6 .4 2.6 1.4 4 1.9 7 .4 2.6 1 5 2.3 5 1.6 0 1.6-5 4.3-5s2.7 5 4.3 5c1.3 0 1.9-2.4 2.3-5 .5-3 1.5-4.4 1.9-7C20.9 6 20 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z"/>'),
  car:svg('<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z"/><circle cx="7.5" cy="16" r="1.6"/><circle cx="16.5" cy="16" r="1.6"/><path d="M6 11h12"/>'),
  trash:svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')
};
const TOOTH = '<svg viewBox="0 0 40 46" fill="none" stroke="#fff" stroke-width="2.5"><path d="M10 4c-6 0-8 6-7 12 1 7 3 26 8 26 4 0 4-14 9-14s5 14 9 14c5 0 7-19 8-26 1-6-1-12-7-12-5 0-6 3-10 3S15 4 10 4z"/></svg>';

/* ---------- UI state ---------- */
const U = {tab:"in", who:"doctor", stage:1, err:"", q:"", cat:"All", sf:"all", sn:40, stab:"items", stq:"", per:"month", dtab:"over", em:0, sstage:0, cq:"", ccat:"All", view:"doctor", openCmt:null};
let CART = [];
const newDraft = () => ({lines:[], party:"", phone:"", paid:true, disc:0, cl:""});
const D2 = {sell:newDraft(), buy:newDraft()};
const CF = {method:"delivery", address:"", note:""};
const loadCart = () => { try { CART = JSON.parse(localStorage.getItem(KEY + "-cart-" + (ME ? ME.id : ""))) || []; } catch { CART = []; } };
const saveCart = () => { try { localStorage.setItem(KEY + "-cart-" + ME.id, JSON.stringify(CART)); } catch {} };
const cartLines = () => { CART = CART.filter(c => { const r = ref(c.kind, c.ref); return r && r.on !== false; }); return CART.map(c => { const r = ref(c.kind, c.ref); return {kind:c.kind, ref:c.ref, qty:c.qty, price:r.price, name:refName(c.kind, r), r}; }); };
const cartCount = () => CART.reduce((s, c) => s + c.qty, 0);

let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2700); }
const dlg = () => $("#dlg");
function openDlg(html) { const d = dlg(); d.innerHTML = html; if (!d.open) d.showModal(); }
function closeDlg() { const d = dlg(); if (d.open) d.close(); }
const dhead = t => `<header><h2>${t}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>`;
function arm(b) {
  if (b.dataset.armed) return true;
  b.dataset.armed = "1"; const old = b.innerHTML; b.textContent = tr("Tap again");
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.innerHTML = old; } }, 3500);
  return false;
}
const pill = st => `<span class="pill p-${st}">${tr(FLOW_L[st] || st)}</span>`;
const thumb = (k, r) => k === "item" && r ? `<img src="${esc(r.img)}" alt="" loading="lazy">` : `<span class="tb ${k === "course" ? "course" : "pack"}">${k === "course" ? I.courses : I.pack}</span>`;
const empty = (h, p = "") => `<div class="empty"><h3>${h}</h3>${p ? `<p>${p}</p>` : ""}</div>`;
const fig = (label, n, cls = "") => `<div class="fig ${cls}"><span>${label}</span><b dir="ltr"><span data-count="${Math.round(n)}">${num(n)}</span> <small>IQD</small></b></div>`;
const seg = (act, cur, list) => `<div class="seg" role="group">${list.map(([k, l]) => `<button type="button" data-a="${act}" data-v="${k}" aria-pressed="${String(cur) === String(k)}">${l}</button>`).join("")}</div>`;
const HOMEP = new Set(["o/home", "a/home", "r/home", "f/home"]);   // Home pages in the new look
const owShop = () => !!ME && ME.role === "owner" && !REAL;   // the owner shops like a real doctor: cart, orders and courses all work
const hxMode = () => !!ME && custTabs()[0][0] === "home";   // doctors: the Home page leads to every page, so there is no bottom bar
const hxBack = () => `<a class="hx-back" href="#home" aria-label="${tr("Home")}">${I.back}</a>`;
const owBack = () => !!ME && !!PAGES[ME.role] && route().k === "work" && "#" + route().p !== HOME(ME.role);
const head = (title, btn = "") => `<div class="head">${hxMode() && route().k === "store" ? hxBack() : owBack() ? `<a class="hx-back" href="${HOME(ME.role)}" aria-label="${tr("Home")}">${I.back}</a>` : ""}<h1>${title}</h1>${btn}</div>`;
function ring(v, t, lg) {
  const p = t > 0 ? Math.min(1, v / t) : 0, r = 40, c = 2 * Math.PI * r;
  return `<div class="ring ${lg ? "lg" : ""}"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${(c * (1 - p)).toFixed(1)}" style="${p >= 1 ? "stroke:var(--blue)" : ""}"/></svg><span>${t > 0 ? Math.round(v / t * 100) + "%" : "–"}</span></div>`;
}
const langBtns = cls => `<div class="langs ${cls || ""}" role="group" aria-label="Language">${LANGS.map(([k, l]) => `<button type="button" data-a="lang" data-v="${k}" aria-pressed="${lang === k}" lang="${k === "ku" ? "ckb" : k}">${l}</button>`).join("")}</div>`;

/* ---------- Counts ---------- */
const isOwner = () => ME && ME.role === "owner";
const waitRc = () => D.tx.filter(t => t.type === "sale" && t.channel !== "online" && t.status === "pending");
const waitOrders = () => D.tx.filter(t => t.channel === "online" && ["pending","approved","preparing","out"].includes(t.status));
const waitPosts = () => D.posts.filter(p => p.status === "pending" || (p.status === "approved" && p.reports > 0));
const waitCmts = () => D.posts.filter(p => p.status === "approved").flatMap(p => (p.comments || []).filter(c => c.status === "pending").map(c => [p, c]));
const bought = () => { const b = new Set(); for (const t of D.tx) if (t.type === "buy" && t.status === "done") for (const l of t.lines) b.add(l.ref); return b; };
const lowItems = () => { const b = bought(); return D.products.filter(p => p.on && p.stock <= LOW && b.has(p.id)).sort((a, b2) => a.stock - b2.stock); };
const waLink = (phone, text) => { const d = (normPhone(phone) || "").replace(/\D/g, ""); return d ? `https://wa.me/${d}?text=${encodeURIComponent(text)}` : ""; };
const telLink = phone => `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
const stReqs = () => D.users.filter(u => u.role === "student" && u.stageReq && u.stageReq.to);
const okCount = () => waitPosts().length + waitCmts().length + (isOwner() ? waitRc().length + D.tx.filter(t => t.channel === "online" && t.status === "pending").length + stReqs().length : 0);

/* ---------- Routing ---------- */
const NAV = {
  owner:[["o/home","Home","home"],["o/ds","Vertex","tooth",["o/sales","o/sell","o/buy","o/stock","o/data","o/ok","x/map"]],["x/wash","Car wash","car"]],
  admin:[["a/home","Home","home"]],
  rep:[["r/home","Home","home"]],
  family:[["f/home","Money","data"]],
  washer:[["x/wash","Car wash","car"]]
};
const ALL_PAGES = {owner:["o/home","o/money","o/mkt","x/sem","o/ds","o/sales","o/sell","o/stock","o/buy","o/ok","o/data","x/map","x/wash"], admin:["a/home","x/sem","x/reg","a/money","a/rc","a/new","a/ok","a/cat","x/map","x/wash"], rep:["r/home","x/sem","x/reg","r/money","r/mine","r/new","r/ok","r/cat","x/map","x/wash"], family:["f/home"], washer:["x/wash"]};
const NEEDS = {"a/new":"rc", "r/new":"rc", "a/rc":"rc", "r/mine":"rc", "a/ok":"posts", "r/ok":"posts", "r/cat":"cat", "a/cat":"cat", "a/money":"money", "r/money":"money", "x/wash":"xd", "x/map":"map", "x/sem":"sem", "x/reg":"reg"};   // page -> permission it needs
const allowed = k => !NEEDS[k] || can(NEEDS[k]);
const PAGES = new Proxy(ALL_PAGES, {get:(o, r) => o[r] && o[r].filter(allowed)});
const navOf = r => NAV[r].filter(([k]) => allowed(k));
const HOME = r => "#" + PAGES[r][0];
function custTabs() {
  const role = PAGES[ME.role] ? (owShop() ? "doctor" : U.view) : ME.role, xd = !PAGES[ME.role] && can("xd") ? [["x/wash","XDust","car"]] : [];
  if (role === "doctor") return [...xd, ["home","Home","home"], ["shop","Shop","shop"],["courses","Courses","courses"],["community","Community","community"],["patients","My patients","patients"],["orders","My orders","orders"], ...(ME.speaker ? [["mycourse","My course money","courses"]] : []), ...(ME.seller ? [["reg","Smart Start: register","courses"]] : [])];
  return [...xd, ["home","Home","home"], ["shop","Shop","shop"],["scourses","Student courses","courses"],["community","Community","community"],["planner","University planner","planner"],["stage","My stage","stage"],["orders","My orders","orders"]];
}
function route() {
  const h = location.hash.slice(1);
  if (!ME) return {k:"auth"};
  const pg = PAGES[ME.role];
  if (pg) {
    if (pg.includes(h)) return {k:"work", p:h};
    if (ME.role !== "washer" && custTabs().some(t => t[0] === h)) return {k:"store", p:h};
    return {k:"work", p:pg[0]};
  }
  const ok = custTabs().map(t => t[0]);
  return {k:"store", p:ok.includes(h) ? h : ok[0]};
}
const VIEWS = {"o/home":() => vOwnerHome(), "o/money":() => vMoney(), "x/sem":() => vSem(), "x/reg":() => vReg(), "o/mkt":() => vMarketing(), "x/map":vSurvey, "x/wash":vWash, "f/home":vFamily, "o/wolf":vWolf, "a/money":() => head(tr("Money")) + dOver(), "a/cat":() => vShopX(), "o/sales":() => (U.ds = "sales", vDS()), "o/sell":() => vDraft("sell"), "a/new":() => vDraft("sell"), "r/new":() => vDraft("sell"), "o/stock":() => (U.ds = "stock", vDS()), "o/ds":vDS, "o/buy":() => vDraft("buy"), "o/ok":vApprove, "a/ok":vApprove, "r/ok":vApprove, "r/money":() => vMoney(), "o/data":() => (U.ds = U.ds === "stock" ? "money" : U.ds, vDS()), "a/rc":vMine, "r/home":() => vTeamHome(), "a/home":() => vTeamHome(), "r/mine":vRepHome, "a/money":() => vMoney(), "r/cat":() => vShopX()};

let lastR = "";
const VXP = new Set(["o/ds", "o/sales", "o/stock", "o/data", "o/ok", "x/map"]);   // the owner's Vertex part
function vxBar(p) {
  const on = p === "o/ok" ? "o/ok" : p === "x/map" ? "x/map" : "o/ds", n = okCount();
  return `<div class="chips vxbar" data-keep="vx" style="margin:0 0 6px">${[["o/ds", "📊 " + tr("Dashboard")], ["o/ok", "✅ " + tr("Approve") + (n ? ` <span class="pill p-pending">${n}</span>` : "")], ["x/map", "🗺️ " + tr("Survey")], ["shop", "🛍️ " + tr("Shop")]].map(([k, l]) => `<a class="chip" href="#${k}" aria-pressed="${on === k}">${l}</a>`).join("")}</div>`;
}
/* While the sign-in animation plays, wait before showing the next page */
let AUTHHOLD = false;
async function authDone(ok) {
  const root = $("#skyRoot");
  if (ok && root && !NEEDV) {
    uiSound("ok"); root.classList.add("sk-out"); await new Promise(r => setTimeout(r, 950));
    if (NEWU || heroNeeded()) { AUTHHOLD = false; render(); return; }
    AUTHHOLD = false; loadCart(); location.hash = PAGES[ME.role] ? HOME(ME.role) : "#" + custTabs()[0][0]; render(); toast(tr("Welcome, {0}", ME.name)); return;
  }
  AUTHHOLD = false; render();
  if (U.err) { uiSound("no"); const c = $(".sk-card"); if (c) { c.classList.add("shake"); setTimeout(() => c.classList.remove("shake"), 600); } }
}
function render() {
  if (AUTHHOLD) return;
  if (typeof stockSeed1 === "function") { stockSeed1(); stockSeed2(); txClean1(); }
  const r = route(), app = $("#app");
  if (r.p !== "shop" && r.p !== "home" && r.p !== "courses" && r.p !== "community" && r.p !== "patients" && r.p !== "planner" && r.p !== "scourses" && r.p !== "stage" && r.p !== "orders" && r.p !== "mycourse" && r.p !== "reg" && !HOMEP.has(r.p) && r.k !== "work" && typeof sxApply === "function") sxApply(false);
  const keep = {}; app.querySelectorAll("[data-keep]").forEach(e => { keep[e.dataset.keep] = e.scrollLeft; });
  const owNo = !!ME && !!PAGES[ME.role] && r.k === "work";   // the owner moves from the Home page, so no bottom bar
  document.body.classList.toggle("has-dock", r.k !== "auth" && !(r.k === "store" && hxMode()) && !owNo);
  document.body.classList.toggle("no-dock", (r.k === "store" && hxMode()) || owNo);
  if (!READY) { document.body.classList.remove("has-dock"); app.innerHTML = `<div class="splash" role="status"><div class="glow"></div><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="slogo"><span class="ring"></span><span class="ring r2"></span><span class="ic"><img src="img/icon-512.png" alt="Vertex Dental Supply"></span></div><div class="name" dir="ltr"><span style="animation-delay:0.45s">V</span><span style="animation-delay:0.53s">E</span><span style="animation-delay:0.61s">R</span><span style="animation-delay:0.69s">T</span><span style="animation-delay:0.77s">E</span><span style="animation-delay:0.85s">X</span></div><div class="vsub" dir="ltr">DENTAL SUPPLY</div><div class="bar"><i></i></div><div class="tips"><span>${tr("Getting your shop ready…")}</span><span>${tr("Loading the latest prices…")}</span><span>${tr("Almost there…")}</span></div></div>`; lastR = ""; return; }
  if (NEEDV && ME) { document.body.classList.remove("has-dock"); app.innerHTML = vVerify(); lastR = ""; pageBg({k:"auth"}); return; }
  if (NEWU || U.hedit || heroNeeded()) {
    if (!NEWU && !U.hedit) heroOpen(true);
    const root = $("#skyRoot"), again = root && root.classList.contains("hero-pg"), dir = U.hdir || "";
    document.body.classList.remove("has-dock"); app.innerHTML = vHero(); const k = $("#skyRoot");
    if (again) k.classList.add("again"); if (dir) k.classList.add("from-" + dir); U.hdir = "";
    heroFit(); lastR = ""; wolfScene(false); pageBg({k:"auth"}); return;
  }
  if (r.k === "auth") { const again = !!$("#skyRoot"); app.innerHTML = vAuth(); if (again) { const k = $("#skyRoot"); if (k) k.classList.add("again"); } skyFit(); setTimeout(skyFit, 1200); lastR = ""; wolfScene(false); pageBg(r); afterRender(); return; }
  if (r.k === "store" && (r.p === "shop" || r.p === "home") && r.k + r.p === lastR) {   // the shop stays as it is: only the cart number changes
    const ex = $("#shopx,#homex"); if (ex && ex.dataset.sig === sxSig()) {
      const b = app.querySelector('.top [data-a="cart"] b'), n = cartCount(); if (b) { b.textContent = n; b.hidden = !n; }
      const ba = app.querySelector(".bar-act"), nb = shopBar(); if (ba) ba.outerHTML = nb || ""; else if (nb) app.querySelector("main").insertAdjacentHTML("afterend", nb);
      return; } }
  let nav, body, bar = "";
  if (r.k === "work") {
    nav = navOf(ME.role).map(([k, l, ic, sub = []]) => ({href:"#" + k, l, ic, on:k === r.p || sub.includes(r.p), n:k.endsWith("/ok") || k === "o/ds" ? okCount() : 0}));
    body = VIEWS[r.p]();
    if (/sell|new|buy/.test(r.p)) bar = `<div class="bar-act" id="bar">${draftBar(r.p === "o/buy" ? "buy" : "sell")}</div>`;
  } else {
    nav = custTabs().map(([k, l, ic]) => ({href:"#" + k, l, ic, on:k === r.p, n:0}));
    body = `${PAGES[ME.role] && !owShop() ? `<div class="banner info"><b>${tr("Customer view")}</b>${seg("view", U.view, [["doctor", tr("Doctor")], ["student", tr("Student")]])}<a class="btn sm pri" href="${HOME(ME.role)}">${I.back}${tr("Back")}</a></div>` : ""}${({home:vHomeX, mycourse:vSpeaker, reg:vReg, patients:vPatients, planner:vPlanner, scourses:vSCourses, shop:vShop, stage:vStage, courses:vCourses, community:vCommunity, orders:vOrders, "x/wash":vWash}[r.p] || vShop)()}`;
    if ((!PAGES[ME.role] || owShop()) && r.p !== "orders" && r.p !== "x/wash" && (!hxMode() || r.p === "shop" || r.p === "home")) bar = shopBar();
  }
  const links = nav.map(x => `<a href="${x.href}" ${x.on ? 'aria-current="page"' : ""}>${I[x.ic]}<span>${tr(x.l)}</span>${x.n ? `<b class="dot">${x.n}</b>` : ""}</a>`).join("");
  app.innerHTML = `${topBar(r.k === "work", links)}<main class="wrap${r.k + r.p !== lastR ? " fade" : ""}">${body}</main>${bar}<nav class="dock" aria-label="${tr("Menu")}">${links}</nav>`;
  app.querySelectorAll("[data-keep]").forEach(e => {
    if (keep[e.dataset.keep] !== undefined) e.scrollLeft = keep[e.dataset.keep];
    const on = e.querySelector('[aria-pressed="true"]');
    if (on) { const a = on.getBoundingClientRect(), b = e.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) e.scrollLeft += (a.left < b.left ? a.left - b.left - 16 : a.right - b.right + 16); }
  });
  wolfScene(false); pageBg(r); document.documentElement.classList.toggle("wk", r.k === "work" && !HOMEP.has(r.p)); sxApply(r.k === "work" || !!$("#shopx,#homex,#coursex,#clinicx,#planx,#scoursex,#ownx,#semx") || (r.k === "store" && (r.p === "community" || r.p === "orders" || r.p === "stage") && hxMode())); shopInit(); homeInit();
  const key = r.k + r.p; if (key !== lastR) { if (lastR) window.scrollTo(0, 0); lastR = key; }
  afterRender();
}
function topBar(work, links) {
  const n = cartCount(), cust = !PAGES[ME.role] || (owShop() && !work);
  return `${REAL ? `<div class="asbar"><span>👁 <b>${esc(ME.name)}</b> · ${ME.speaker ? "🎤 " + tr("Speaker") : roleName(ME.role)}</span><button class="btn sm" type="button" data-a="asback">${I.back}${esc(REAL.name)}</button></div>` : ""}<header class="top ${work ? "room" : ""}"><div class="wrap">
    <a class="logo${hxMode() || work ? " ldark" : ""}" href="${cust && !owShop() ? "#" + custTabs()[0][0] : HOME(ME.role)}" aria-label="Vertex Dental Supply"><img src="${hxMode() || work ? "img/logo-dark.png" : "img/logo.jpg"}" alt="Vertex Dental Supply"></a>
    <nav class="tabs" aria-label="${tr("Menu")}">${links}</nav><div style="flex:1"></div>
    <div class="tlang" role="group" aria-label="Language">${LANGS.map(([k]) => `<button type="button" data-a="lang" data-v="${k}" aria-pressed="${lang === k}" lang="${k === "ku" ? "ckb" : k}">${k === "en" ? "EN" : k === "ar" ? "ع" : "کو"}</button>`).join("")}</div>
    ${cust ? `<button class="icon" type="button" data-a="cart" aria-label="${tr("Cart")}">${I.cart}<b ${n ? "" : "hidden"}>${n}</b></button>` : ""}
    <button class="avatar${ME.hero ? " hav" : ""}" type="button" data-a="menu" aria-label="${tr("My account")}">${ME.hero ? heroSVG({...hdef(), ...ME.hero, role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}, {mini:true}) : esc(initials(ME.name))}</button>
  </div></header>`;
}
function afterRender() {
  requestAnimationFrame(() => {
    document.querySelectorAll(".ring .fg[data-off]").forEach(c => { c.style.strokeDashoffset = c.dataset.off; });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-count]").forEach(el => {
      const end = +el.dataset.count; if (!end) return;
      const t0 = performance.now(), dur = 800;
      const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = num(end * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  });
}

/* ---------- Sign in / create account ---------- */
function vVerify() {
  return `<div class="auth"><div class="sky" aria-hidden="true"><div class="grid-bg"></div><div class="blob b1"></div><div class="blob b2"></div></div>
  <div class="authbox"><div class="authlogo"><img src="img/logo.jpg" alt="Vertex Dental Supply"></div>
    <div class="stack" style="text-align:center">
      <div style="font-size:44px">📧</div>
      <h2 style="margin:0;color:#fff">${tr("Check your email")}</h2>
      <p style="margin:0;color:#c9d6e8">${tr("We sent a link to {0}. Open it, then come back and tap the button.", `<b dir="ltr">${esc(ME.email)}</b>`)}</p>
      <p class="note" style="margin:0;color:#9fb0c6">${tr("Can't find it? Look in Spam / Junk.")}</p>
      ${U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : ""}
      <button class="btn pri" type="button" data-a="vcheck">${tr("I opened the link")}</button>
      <button class="btn" type="button" data-a="vsend">${tr("Send the email again")}</button>
      ${/@(gmail|googlemail)\.com$/i.test(ME.email) ? `<button class="btn gbtn" type="button" data-a="gin"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>${tr("Use Google instead (no email)")}</button>` : ""}
      <button class="linkbtn" type="button" data-a="out">${tr("Sign out")}</button>
    </div>${langBtns("dark")}</div></div>`;
}
function vAuth() {
  const teeth = Array.from({length:9}, (_, i) => `<span class="tooth" style="left:${(i * 11 + 4) % 96}%;animation-duration:${16 + (i * 7) % 14}s;animation-delay:-${(i * 5) % 17}s;transform:scale(${0.7 + (i % 3) * 0.3})">${TOOTH}</span>`).join("");
  const isNew = U.tab === "new";
  const ic = {mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>', lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>', phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    eye:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'};
  const fld = (label, icon, input, extra = "") => `<label class="f af">${label}<span class="aw">${icon}${input}${extra}</span></label>`;
  const lng = `<div class="alang" role="group" aria-label="Language">${LANGS.map(([k, l]) => `<button type="button" data-a="lang" data-v="${k}" aria-pressed="${lang === k}" lang="${k === "ku" ? "ckb" : k}">${k === "en" ? "EN" : k === "ar" ? "ع" : "کو"}</button>`).join("")}</div>`;
  const old = U.tab === "email", S = skyState(), T = skyText(S, false); skyFetch();
  return `<div class="${skyCls(S)}${old ? " old" : ""}" id="skyRoot"><div class="sk-art" id="skyArt" aria-hidden="true">${skyArt(S)}</div>
    <div class="sk-head"><div class="sk-logo"><img src="img/logo-dark.png" alt="Vertex Dental Supply"><i class="sk-shine"></i></div>
    <div class="sk-chip" id="skyChip">${skyChip(S)}</div>
    <h1 class="ah">${T.h1}</h1><p class="lead">${T.p}</p></div>
    ${old ? "" : skyQuote()}
  <form class="sk-card" id="authF" novalidate>
    ${old ? `<div class="stack">
      ${fld(tr("Email"), ic.mail, `<input type="email" name="email" value="${esc(U.aem || "")}" autocomplete="username" placeholder="name@gmail.com" required dir="ltr">`)}
      ${fld(tr("Password"), ic.lock, `<input type="password" name="pw" autocomplete="current-password" required dir="ltr">`, `<button class="aeye" type="button" data-a="pweye" aria-label="${tr("Show password")}">${ic.eye}</button>`)}
      <button class="linkbtn aforgot" type="button" data-a="forgot">${tr("Forgot password?")}</button>
      ${U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : ""}
      ${U.aok ? `<div class="err" role="status" style="background:#0f5132;color:#d1f7e2;border-color:#1f7a4d">📧 ${esc(tr("We sent a link to {0}.", U.aok))}<br>${esc(tr("Open your email. If you don't see it, look in Spam (Junk). Open the link and make a new password."))}</div>` : ""}
      <button class="btn pri skgo" type="submit"><span>${tr("Sign in")}</span><i class="spin"><b></b><b></b><b></b></i></button>
      <button class="linkbtn sk-old" type="button" data-a="atab" data-v="in">← ${tr("Back to Google sign-in")}</button></div>`
    : `<div class="stack">
      <div class="gxw"><button class="gx" type="button" data-a="gin"><span class="gx-ring"></span><span class="gx-in"><span class="gx-g"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg></span><span class="gx-t"><b>${tr("Sign in with Google")}</b><small>${tr("Just tap here")}</small></span><span class="gx-go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><i class="spin"><b></b><b></b><b></b></i></span></span></button></div>
      <div class="sk-hand" aria-hidden="true">👆</div>
      ${U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : ""}</div>`}
  </form></div>`;
}

/* ---------- Store (customers) ---------- */
const a2hs = () => /iphone|ipad/i.test(navigator.userAgent) && navigator.standalone === false && !localStorage.getItem("vx-a2hs") ? `<div class="panel row" style="gap:10px;align-items:center;margin-bottom:12px"><span style="font-size:26px">📲</span><div style="flex:1"><b>${tr("Put Vertex on your Home Screen")}</b><div class="note">${tr("Tap Share ⬆️ at the bottom, then “Add to Home Screen”.")}</div></div><button class="x" type="button" data-a="a2hs" aria-label="${tr("Close")}">×</button></div>` : "";
function vShop() {
  if (typeof vShopX === "function") return vShopX();
  const cats = ["All", ...new Set(D.products.filter(p => p.on).map(p => p.cat))];
  return a2hs() + `<input type="search" data-i="q" value="${esc(U.q)}" placeholder="${tr("Search")}" aria-label="${tr("Search")}">
    <div class="sub"><div class="chips" data-keep="cats" role="group">${cats.map(c => `<button class="chip" type="button" data-a="cat" data-v="${esc(c)}" aria-pressed="${U.cat === c}">${tr(c)}</button>`).join("")}</div></div>
    <div class="grid" id="sgrid">${itemCards()}</div>`;
}
function itemCards() {
  const q = U.q.trim().toLowerCase();
  const list = D.products.filter(p => p.on && (U.cat === "All" || p.cat === U.cat) && (!q || (p.name + " " + tr(p.cat)).toLowerCase().includes(q))).sort((a, b) => (b.stock > 0) - (a.stock > 0));
  if (!list.length) return `<div style="grid-column:1/-1">${empty(tr("Nothing found"))}</div>`;
  return list.map(p => {
    const st = Math.max(0, p.stock);
    return `<article class="card"><button class="ph" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy">${st === 0 ? `<span class="tag">${tr("Sold out")}</span>` : st <= 3 ? `<span class="tag">${tr("{0} left", st)}</span>` : ""}</button>
    <div class="bd"><h3 dir="ltr" class="en">${esc(p.name)}</h3><div class="rw"><span class="price">${money(p.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="item:${p.id}" ${st ? "" : "disabled"} aria-label="${tr("Add")}">${I.plus}</button></div></div></article>`;
  }).join("");
}
function courseCards(list) {
  if (!list.length) return empty(tr("No courses yet"));
  return `<div class="grid">${list.map(c => `<article class="card"><div class="cover cs"><span>${I.courses}<bdi>${esc(c.title)}</bdi></span></div>
    <div class="bd">${c.desc ? `<p class="muted">${esc(c.desc)}</p>` : ""}<div class="rw">${c.price ? `<span class="price">${money(c.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="course:${c.id}">${tr("Add")}</button>` : `<span class="pill p-done">${tr("Free")}</span>${okUrl(c.url) ? `<a class="btn sm pri" href="${esc(c.url)}" target="_blank" rel="noopener">${tr("Watch")}</a>` : ""}`}</div></div></article>`).join("")}</div>`;
}
// Dr Mohammed Jassem's corner: his photo, then courses whose title has his name (old Haji/Hawkar/Goran courses too)
const isGoran = c => /jassem|jasim|jassim|جاسم|haji|hajji|حاجی|حاجي|hawkar|هاوکار|هاوكار|goran|گۆران|گوران|كوران|جوران/i.test(c.title || "");
const goranBox = cs => { const g = cs.filter(isGoran); return `<section class="goran"><img src="img/dr-jassem.jpg?v=1" alt="Dr Mohammed Jassem"><div class="gtx"><span class="gk">${tr("Courses")}</span><h2>${tr("Dr Mohammed Jassem courses")}</h2></div></section>
  <div style="margin-bottom:22px">${g.length ? courseCards(g) : `<p class="note" style="text-align:center">${tr("Coming soon")}</p>`}</div>`; };
function vCourses() {
  if (typeof vCoursesX === "function" && hxMode()) return vCoursesX(); const cs = D.courses.filter(c => c.on && c.aud === "doctor"), o = cs.filter(c => !isGoran(c)); return head(tr("Courses")) + goranBox(cs) + (o.length ? `<h2 class="h2">${tr("More courses")}</h2>` + courseCards(o) : ""); }
function vStage() {
  const st = ME.role === "student" ? (U.sstage || ME.stage || 1) : (U.sstage || 1);
  const pk = D.packages.filter(p => p.on && !p.offer && p.stage === st);
  const cs = D.courses.filter(c => c.on && c.aud === "student" && (!c.stage || c.stage === st));
  return `${head(tr("Stage {0}", st))}
    <div class="chips" data-keep="stg" style="margin-bottom:14px">${STAGES.map(s => `<button class="chip" type="button" data-a="sstage" data-v="${s}" aria-pressed="${st === s}">${tr("Stage {0}", s)}</button>`).join("")}</div>
    <h2 class="h2">${tr("Packages")}</h2>
    ${pk.length ? `<div class="grid" style="margin-bottom:22px">${pk.map(p => { const a = avail("pack", p.id); return `<article class="card"><button class="cover pk" type="button" data-a="kview" data-v="${p.id}"><span>${I.pack}<bdi dir="ltr">${esc(p.name)}</bdi></span></button>
      <div class="bd"><span class="note">${tr("{0} items", packCount(p))}</span><div class="rw"><span class="price">${money(p.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="pack:${p.id}" ${a ? "" : "disabled"}>${a ? tr("Add") : tr("Sold out")}</button></div></div></article>`; }).join("")}</div>` : `<div style="margin-bottom:22px">${empty(tr("No package yet"))}</div>`}
    ${st >= 4 ? goranBox(cs) : ""}<h2 class="h2">${tr("Courses")}</h2>${courseCards(st >= 4 ? cs.filter(c => !isGoran(c)) : cs)}`;
}
/* ---------- XDust car wash ---------- */
const dayK = t => { const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const WF = {svc:"", car:"", price:"", ok:{}};
const wTot = a => a.reduce((s, w) => s + (+w.price || 0), 0);
/* XDust money: washes in, spends out */
const wSpend = a => a.reduce((s, w) => s + (+w.amount || 0), 0);
const xdIn = (f, t) => D.xdust.filter(x => x.k === "wash" && x.at >= f && x.at < t), xdOut = (f, t) => D.xdust.filter(x => x.k === "spend" && x.at >= f && x.at < t);
/* Workers keep a share of every car they wash (30% unless the owner sets another). The share of washes the owner adds is 0. */
const xdPct = w => w.cut ?? (((D.users.find(u => u.id === w.by) || (ME && ME.id === w.by ? ME : {})).role === "washer") ? 30 : 0);
const xdS = w => Math.round((+w.price || 0) * xdPct(w) / 100), wShare = a => a.reduce((s, w) => s + xdS(w), 0);
const xdProfit = (f, t) => { const a = xdIn(f, t); return wTot(a) - wShare(a) - wSpend(xdOut(f, t)); };
/* A worker's cash: they keep the car money until the month ends, then give Vertex the money minus their share and spends */
const XCASH0 = new Date(2026, 11, 1).getTime();   // cash is counted from 1 Dec 2026: older months were already settled
function xdCash(u) {
  const X = D.xdust.filter(x => x.by === u.id && x.at >= XCASH0), W = X.filter(x => x.k === "wash"), h = u.xh || [];
  const E = wTot(W), S = wShare(W), P = wSpend(X.filter(x => x.k === "spend")), G = h.reduce((s, x) => s + (+x.amount || 0), 0), K = h.reduce((s, x) => s + (+x.keep || 0), 0);
  return {held:E - P - G - K, owe:E - S - P - G, share:S - K, last:h[h.length - 1]};
}
function washSum() {
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(), end = t0 + 864e5;
  const per = [[tr("Today"), t0], [tr("Last 7 days"), t0 - 6 * 864e5], [tr("This month"), new Date(now.getFullYear(), now.getMonth(), 1).getTime()]];
  const mo = xdIn(per[2][1], end), ppl = {}; mo.forEach(w => { const k = w.byName || "?"; ppl[k] = ppl[k] || [0, 0]; ppl[k][0]++; ppl[k][1] += +w.price || 0; });
  return `<div class="list" style="margin-bottom:16px">${per.map(([l, f]) => { const a = xdIn(f, end), b = xdOut(f, end), pr = wTot(a) - wSpend(b);
    return `<div class="li"><div class="tx"><b>${l}</b><span class="note">🚗 ${a.length} · ${tr("In")} <span dir="ltr">${num(wTot(a))}</span> · ${tr("Spends")} <span dir="ltr">${num(wSpend(b))}</span></span></div><b dir="ltr" style="color:${pr < 0 ? "#ef4444" : "#22c55e"}">${pr < 0 ? "−" : ""}${num(Math.abs(pr))}</b></div>`; }).join("")}</div>
  <p class="note" style="margin:-8px 0 14px">${tr("Green = profit (money in minus spends).")}</p>
  ${Object.keys(ppl).length ? `<h2 class="h2">${tr("Workers this month")}</h2><div class="list" style="margin-bottom:16px">${Object.entries(ppl).sort((a, b) => b[1][1] - a[1][1]).map(([n, [c, m]]) => `<div class="li"><span class="tb user">${esc(initials(n))}</span><div class="tx"><b>${esc(n)}</b><span class="note">${c} 🚗</span></div><b dir="ltr">${num(m)}</b></div>`).join("")}</div>` : ""}`;
}
/* The car wash, like the owner's Home: the month's money in one card, two small buttons, and doors.
   U.xw: "" (home) · "money" · "tasks" · "guide" · "svc" */
const xdMonth = i => { const n = new Date(), f = new Date(n.getFullYear(), n.getMonth() - i, 1); return [f, new Date(f.getFullYear(), f.getMonth() + 1, 1)]; };
function vWash() {
  if (ME.role === "admin" || ME.role === "rep") { U.xw = "money"; return vWashMoney(true); }   // team: the money only, no changes
  const boss = ME.role === "owner", today = dayK(Date.now()), X = D.xdust, mine = x => boss || x.by === ME.id;
  const svcs = X.filter(x => x.k === "svc").sort((a, b) => (a.at || 0) - (b.at || 0));
  const tasks = X.filter(x => x.k === "task").sort((a, b) => (a.at || 0) - (b.at || 0)), tDay = tasks.filter(t => t.day === today), tRt = tasks.filter(t => !t.day);
  const steps = X.filter(x => x.k === "step").sort((a, b) => (a.n || 0) - (b.n || 0) || (a.at || 0) - (b.at || 0));
  const ticks = X.filter(x => x.k === "tick" && x.day === today);
  const del = id => boss ? `<button class="x" type="button" data-a="xwdel" data-v="${id}" aria-label="${tr("Delete")}">×</button>` : "";
  const nT = tDay.length + tRt.length, nDone = [...tDay, ...tRt].filter(t => ticks.some(k => k.task === t.id && (boss || k.by === ME.id))).length;
  const taskRow = t => { const who = ticks.filter(k => k.task === t.id), me = who.some(k => k.by === ME.id);
    return `<div class="li"><label class="ck" style="flex:1"><input type="checkbox" data-i="wtick" data-v="${t.id}" ${me ? "checked" : ""}> <bdi>${esc(t.text)}</bdi></label>${boss && who.length ? `<span class="note">✅ ${who.map(k => esc(k.byName || "")).join(", ")}</span>` : ""}${del(t.id)}</div>`; };
  const sub = (t, btn = "") => `<div class="head"><button class="hx-back" type="button" data-a="xwtab" data-v="" aria-label="${tr("Back")}">${I.back}</button><h1>${t}</h1>${btn}</div>`;
  const washRow = w => `<div class="li"><span class="tb">🚗</span><div class="tx"><b><bdi>${esc(w.svc || tr("Wash"))}</bdi>${w.car ? " · <bdi>" + esc(w.car) + "</bdi>" : ""}</b><span class="note">${fmtTime(w.at)} · ${esc(w.byName || "")}</span></div><b dir="ltr" class="up">+${num(w.price)}</b>${del(w.id)}</div>`;
  const spRow = w => `<div class="li"><span class="tb">💸</span><div class="tx"><b><bdi>${esc(w.note || "")}</bdi></b><span class="note">${fmtTime(w.at)} · ${esc(w.byName || "")}</span></div><b dir="ltr" class="dn">−${num(w.amount)}</b>${del(w.id)}</div>`;
  const tab = U.xw === "money" && boss ? "money" : ["tasks", "guide"].includes(U.xw) || (U.xw === "svc" && boss) ? U.xw : "";

  if (tab === "money") return vWashMoney(false);
  if (false) {
    const mi = +U.xm || 0, [f, t] = xdMonth(mi), F = f.getTime(), T = t.getTime(), a = xdIn(F, T).sort((x, y) => y.at - x.at), b = xdOut(F, T).sort((x, y) => y.at - x.at), net = wTot(a) - wSpend(b), ppl = {};
    a.forEach(w => { const k = w.byName || "?"; ppl[k] = ppl[k] || [0, 0]; ppl[k][0]++; ppl[k][1] += +w.price || 0; });
    return `${sub("💰 " + tr("Car wash money"))}
    <div class="chips" data-keep="xm" style="margin:0 0 14px">${[0, 1, 2, 3, 4, 5].map(k => `<button class="chip" type="button" data-a="xwm" data-v="${k}" aria-pressed="${mi === k}">${fmtMonth(xdMonth(k)[0])}</button>`).join("")}</div>
    <div class="big">${fig(tr("Net profit"), net, "hero" + (net < 0 ? " neg" : ""))}${fig(tr("Earned") + " · " + a.length + " 🚗", wTot(a))}${fig(tr("Spent"), wSpend(b), "red")}</div>
    <p class="note" style="margin:6px 0 16px">${tr("Net profit = earned − spent")}</p>
    ${Object.keys(ppl).length ? `<h2 class="h2">👷 ${tr("Workers")}</h2><div class="list" style="margin-bottom:16px">${Object.entries(ppl).sort((x, y) => y[1][1] - x[1][1]).map(([n, [c, m]]) => `<div class="li"><span class="tb user">${esc(initials(n))}</span><div class="tx"><b>${esc(n)}</b><span class="note">${c} 🚗</span></div><b dir="ltr">${num(m)}</b></div>`).join("")}</div>` : ""}
    <h2 class="h2">🚗 ${tr("Earned")}</h2>${a.length ? `<div class="list" style="margin-bottom:16px">${a.map(washRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}
    <h2 class="h2">💸 ${tr("Spent")}</h2>${b.length ? `<div class="list">${b.map(spRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}`;
  }
  if (tab === "tasks") return `${sub("✅ " + tr("Tasks"))}<h2 class="h2">📅 ${tr("Today's tasks")}</h2>${tDay.length ? `<div class="list" style="margin-bottom:16px">${tDay.map(taskRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}
    <h2 class="h2">🔁 ${tr("Routine (every day)")}</h2>${tRt.length ? `<div class="list" style="margin-bottom:16px">${tRt.map(taskRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}
    ${boss ? `<form id="wtaskF" class="panel stack"><div class="lbl">${tr("Give a task")}</div><input type="text" name="text" placeholder="${tr("e.g. Clean the floor")}" dir="auto" required>
      <div class="chips" role="group">${[["day", "📅 " + tr("Only today")], ["rt", "🔁 " + tr("Every day")]].map(([k, l]) => `<button class="chip" type="button" data-a="xwtt" data-v="${k}" aria-pressed="${(U.xwtt || "day") === k}">${l}</button>`).join("")}</div>
      <button class="btn pri" type="submit">${I.plus}${tr("Add")}</button></form>` : ""}`;
  if (tab === "guide") return `${sub("📖 " + tr("How to wash"))}<p class="note" style="margin:0 0 12px">${tr("Do every step, in this order, for every car.")}</p>
    ${steps.length ? `<ol class="list wsteps">${steps.map((x, i) => `<li class="li"><span class="tb">${i + 1}</span><div class="tx"><b dir="auto">${esc(x.text)}</b></div>${boss && i ? `<button class="x" type="button" data-a="xwup" data-v="${x.id}" aria-label="${tr("Up")}">↑</button>` : ""}${del(x.id)}</li>`).join("")}</ol>` : `<p class="muted">${tr("No steps yet.")}</p>`}
    ${boss ? `<form id="wstepF" class="row" style="gap:8px;margin-top:12px"><input type="text" name="text" placeholder="${tr("e.g. Wash the wheels first")}" dir="auto" style="flex:1" required><button class="btn sm pri" type="submit" aria-label="${tr("Add")}">${I.plus}</button></form>` : ""}`;
  if (tab === "svc") return `${sub("🏷️ " + tr("Services and prices"))}
    ${svcs.length ? `<div class="list" style="margin-bottom:14px">${svcs.map(x => `<div class="li"><span class="tb">🚿</span><div class="tx"><b><bdi>${esc(x.name)}</bdi></b></div><b dir="ltr">${num(x.price)}</b>${del(x.id)}</div>`).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}
    <form id="wsvcF" class="panel stack"><div class="lbl">${tr("New service")}</div><input type="text" name="name" placeholder="${tr("Service, e.g. Inside + outside")}" dir="auto"><input type="number" inputmode="numeric" name="price" placeholder="IQD" step="1000" min="0"><button class="btn pri" type="submit">${I.plus}${tr("Add")}</button></form>`;

  /* home */
  const [f0, t0] = xdMonth(0), net = xdProfit(f0.getTime(), t0.getTime()), cash = boss ? null : xdCash(ME), myMo = X.filter(x => x.k === "wash" && x.by === ME.id && x.at >= f0.getTime());
  const myDay = X.filter(x => x.k === "wash" && dayK(x.at) === today && mine(x)).sort((a, b) => b.at - a.at);
  const door = (v, cls, t, sb, art, i) => `<button class="hx-door ${cls}" type="button" data-a="xwtab" data-v="${v}" style="animation-delay:${.14 + i * .07}s"><b>${t}</b><small>${sb}</small><span class="hx-demo">${art}</span><span class="hx-go">${I.back}</span></button>`;
  return `${head("🚗 " + tr("XDust Car Wash"))}<div id="washx">
  ${boss ? `<button class="ow-sum xw-sum" type="button" data-a="xwtab" data-v="money"><span class="hx-k">💰 ${tr("Money")} · ${fmtMonth(f0)}</span><i class="ow-pl">${tr("Net profit")}</i><b class="ow-big${net < 0 ? " neg" : ""}" dir="ltr">${num(net)} <small>IQD</small></b><span class="ow-more">${tr("See all details")} ${I.back}</span></button>`
    : `<div class="ow-sum xw-sum"><span class="hx-k">💵 ${tr("Money with you")}</span><b class="ow-big" dir="ltr">${num(cash.held)} <small>IQD</small></b>
      <span class="xw-my"><span>🚗 ${tr("Today")}: <b>${myDay.length}</b> · ${tr("you earned")} <b dir="ltr">${num(wShare(myDay))}</b></span><span>📅 ${tr("This month")}: <b>${myMo.length}</b> · ${tr("you earned")} <b dir="ltr">${num(wShare(myMo))}</b></span></span>
      <span class="xw-give"><span>${tr("Your share ({0}%)", ME.cut ?? 30)}<b dir="ltr">${num(cash.share)}</b></span><span>${tr("Give Vertex at month end")}<b dir="ltr">${num(cash.owe)}</b></span></span></div>`}
  <div class="ow-act"><button class="ow-btn go" type="button" data-a="xwnew">${I.plus}<span>${tr("Add earning")}</span></button><button class="ow-btn red" type="button" data-a="xwsp">−<span>${tr("Add spend")}</span></button></div>
  <div class="hx-doors">
    ${door("tasks", "wide d-course", tr("Tasks"), nT ? tr("{0} of {1} done today", nDone, nT) : tr("No tasks today"), "📋", 0)}
    ${door("guide", boss ? "d-comm" : "wide d-comm", tr("How to wash"), tr("{0} steps", steps.length), "🧽", 1)}
    ${boss ? door("svc", "d-ord", tr("Services"), tr("{0} services", svcs.length), "🚿", 2) : ""}
  </div>
  ${!boss && myDay.length ? `<h2 class="h2" style="margin-top:18px">${tr("My washes today")}</h2><div class="list">${myDay.map(w => washRow(w).replace('</div><b dir="ltr" class="up">', ` · 💵 ${tr("you")} +${num(xdS(w))}</span></div><b dir="ltr" class="up">`).replace('</span> · 💵', ' · 💵')).join("")}</div>` : ""}</div>`;
}
function vWashMoney(ro) {
  const del = id => ro ? "" : `<button class="x" type="button" data-a="xwdel" data-v="${id}" aria-label="${tr("Delete")}">×</button>`;
  const washRow = w => `<div class="li"><span class="tb">🚗</span><div class="tx"><b><bdi>${esc(w.svc || tr("Wash"))}</bdi>${w.car ? " · <bdi>" + esc(w.car) + "</bdi>" : ""}</b><span class="note">${fmtTime(w.at)} · ${esc(w.byName || "")}</span></div><b dir="ltr" class="up">+${num(w.price)}</b>${del(w.id)}</div>`;
  const spRow = w => `<div class="li"><span class="tb">💸</span><div class="tx"><b><bdi>${esc(w.note || "")}</bdi></b><span class="note">${fmtTime(w.at)} · ${esc(w.byName || "")}</span></div><b dir="ltr" class="dn">−${num(w.amount)}</b>${del(w.id)}</div>`;
  const mi = +U.xm || 0, [f, t] = xdMonth(mi), F = f.getTime(), T = t.getTime(), a = xdIn(F, T).sort((x, y) => y.at - x.at), b = xdOut(F, T).sort((x, y) => y.at - x.at), sh = wShare(a), net = wTot(a) - sh - wSpend(b), ppl = {};
  a.forEach(w => { const k = w.by || w.byName || "?"; ppl[k] = ppl[k] || [w.byName || "?", 0, 0, 0]; ppl[k][1]++; ppl[k][2] += +w.price || 0; ppl[k][3] += xdS(w); });
  const wk = D.users.filter(u => u.role === "washer" && !u.demo), got = D.users.flatMap(u => (u.xh || []).filter(x => x.at >= F && x.at < T).map(x => ({...x, who:u.name})));
  const top = ro ? head("🚗 " + tr("Car wash money")) : `<div class="head"><button class="hx-back" type="button" data-a="xwtab" data-v="" aria-label="${tr("Back")}">${I.back}</button><h1>💰 ${tr("Car wash money")}</h1></div>`;
  return `${top}
    <div class="chips" data-keep="xm" style="margin:0 0 14px">${[0, 1, 2, 3, 4, 5].map(k => `<button class="chip" type="button" data-a="xwm" data-v="${k}" aria-pressed="${mi === k}">${fmtMonth(xdMonth(k)[0])}</button>`).join("")}</div>
    <div class="big">${fig(tr("Net profit"), net, "hero" + (net < 0 ? " neg" : ""))}${fig(tr("Earned") + " · " + a.length + " 🚗", wTot(a))}${fig(tr("Workers' share"), sh, "red")}${fig(tr("Spent"), wSpend(b), "red")}</div>
    <p class="note" style="margin:6px 0 16px">${tr("Net profit = earned − workers' share − spent")}</p>
    ${wk.length ? `<h2 class="h2">💵 ${tr("Money with the workers")}</h2><div class="xw-cash" style="margin-bottom:8px">${wk.map(u => { const c = xdCash(u);
      return `<div class="xw-wk"><div class="xw-wh"><span class="tb user">${esc(initials(u.name))}</span><b>${esc(u.name)}</b>${c.last ? `<small>${tr("Last paid")} ${fmtDate(c.last.at)}</small>` : ""}</div>
        <div class="xw-3"><span><small>${tr("With them")}</small><b dir="ltr">${num(c.held)}</b></span><span><small>${tr("Their share")}</small><b dir="ltr">${num(c.share)}</b></span><span class="g"><small>${tr("To give Vertex")}</small><b dir="ltr">${num(c.owe)}</b></span></div>
        ${ro ? "" : `<button class="btn go xw-pay" type="button" data-a="xwpay" data-v="${u.id}">💵 ${tr("Take the money")}</button>`}</div>`; }).join("")}</div>
    ${got.length ? `<p class="note" style="margin:0 0 16px">✅ ${tr("Received this month")}: <b dir="ltr">${num(got.reduce((s, x) => s + (+x.amount || 0), 0))} IQD</b> · ${got.map(x => esc(x.who) + " " + fmtDate(x.at)).join(", ")}</p>` : `<div style="height:8px"></div>`}` : ""}
    ${Object.keys(ppl).length ? `<h2 class="h2">👷 ${tr("Workers")}</h2><div class="list" style="margin-bottom:16px">${Object.values(ppl).sort((x, y) => y[2] - x[2]).map(([n, c, m, k]) => `<div class="li"><span class="tb user">${esc(initials(n))}</span><div class="tx"><b>${esc(n)}</b><span class="note">${c} 🚗${k ? ` · ${tr("their share")} <span dir="ltr">${num(k)}</span>` : ""}</span></div><b dir="ltr">${num(m)}</b></div>`).join("")}</div>` : ""}
    <h2 class="h2">🚗 ${tr("Earned")}</h2>${a.length ? `<div class="list" style="margin-bottom:16px">${a.map(washRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}
    <h2 class="h2">💸 ${tr("Spent")}</h2>${b.length ? `<div class="list">${b.map(spRow).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}`;
}
/* Add earning / Add spend: a small window. The owner and admins can also pick an older day. */
function xwDlg(k) {
  const boss = ME.role === "owner", svcs = D.xdust.filter(x => x.k === "svc").sort((a, b) => (a.at || 0) - (b.at || 0));
  const day = boss ? `<label class="f">${tr("Day")}<input type="date" name="day" value="${new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10)}" max="${new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10)}"></label>` : "";
  if (k === "wash") { WF.svc = ""; return openDlg(`<form class="dlg" id="washF">${dhead("➕ " + tr("Add earning"))}<div class="in">
    ${svcs.length ? `<div class="chips" style="flex-wrap:wrap">${svcs.map(x => `<button class="chip" type="button" data-a="wsvc2" data-v="${x.id}" aria-pressed="false">${esc(x.name)} · <span dir="ltr">${num(x.price)}</span></button>`).join("")}</div>` : ""}
    <label class="f">${tr("Car")}<input type="text" name="car" placeholder="${tr("e.g. white Prado")}" dir="auto"></label>
    <label class="f">${tr("Money")} (IQD)<input type="number" inputmode="numeric" name="price" min="0" step="1000" placeholder="0"></label>${day}</div>
    <footer><button class="btn go wide" type="submit">${I.plus}${tr("Save")}</button></footer></form>`); }
  openDlg(`<form class="dlg" id="wspF">${dhead("➖ " + tr("Add spend"))}<div class="in">
    <label class="f">${tr("What for?")}<input type="text" name="note" placeholder="${tr("e.g. soap, water, electricity")}" dir="auto" required></label>
    <label class="f">${tr("Money")} (IQD)<input type="number" inputmode="numeric" name="amount" min="0" step="250" placeholder="0" required></label>${day}</div>
    <footer><button class="btn no wide" type="submit">${tr("Save")}</button></footer></form>`);
}
/* Before a wash is saved: tick every step */
function washStepsDlg() {
  const steps = D.xdust.filter(x => x.k === "step").sort((a, b) => (a.n || 0) - (b.n || 0) || (a.at || 0) - (b.at || 0)), n = steps.filter(x => WF.ok[x.id]).length, all = n === steps.length;
  openDlg(`<div class="dlg">${dhead("📖 " + tr("How to wash"))}<div class="in"><p class="note">${tr("Tick each step when you finish it.")} <b dir="ltr">${n}/${steps.length}</b></p>
    <div class="list">${steps.map((x, i) => `<label class="li ck" style="cursor:pointer"><input type="checkbox" data-i="xwok" data-v="${x.id}" ${WF.ok[x.id] ? "checked" : ""}> <b>${i + 1}.</b> <bdi>${esc(x.text)}</bdi></label>`).join("")}</div></div>
    <footer><button class="btn pri wide" type="button" data-a="xwsave" ${all ? "" : "disabled"}>${all ? "✓ " + tr("Save the wash") : "🔒 " + tr("Tick all steps first")}</button></footer></div>`);
}
// Family (parents): only this month's result, very simple. Old months go to a small Archive.
const famMonth = m => { const f = m.getTime(), t = addMonths(m, 1).getTime();
  return {vx:stats(f, t).net, xd:xdProfit(f, t)}; };
const famCard = (cls, logo, name, n) => `<section class="famc ${cls}"><div class="fn">${logo} ${name}</div>
  <div class="fl">${n > 0 ? "✅ " + tr("Profit") : tr("Result")}</div><div class="fv ${n < 0 ? "neg" : ""}" dir="ltr">${n < 0 ? "−" : ""}${num(Math.abs(n))} <small>IQD</small></div></section>`;
function vFamily() {
  const r = famMonth(som());
  const hr = new Date().getHours(), nm = (ME.name || "").split(" ")[0];
  return `<div id="ownx"><div class="sx-greet"><div class="sx-av">${myAv()}</div><div class="sx-hi"><small>${tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening")} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div></div>
  <div class="fm-k">💰 ${tr("Net profit")} · ${fmtMonth(som())}</div>
  ${[["vx", "🦷", "Vertex Dental", r.vx], ["xd", "🚗", "XDust Car Wash", r.xd]].map(([c, ic, n, v], i) => `<div class="ow-sum fm-c ${c}" style="animation-delay:${.1 + i * .08}s"><span class="hx-k">${ic} ${n}</span><b class="ow-big${v < 0 ? " neg" : ""}" dir="ltr">${v < 0 ? "−" : ""}${num(Math.abs(v))} <small>IQD</small></b></div>`).join("")}
  <div class="ow-sum fm-c tot" style="animation-delay:.26s"><span class="hx-k">➕ ${tr("Both together")}</span><b class="ow-big" dir="ltr">${num(r.vx + r.xd)} <small>IQD</small></b></div>
  <button class="fm-arch" type="button" data-a="farch">🗂️ ${tr("Older months")}</button></div>`;
}
function famArch() {
  const ms = Array.from({length:12}, (_, i) => addMonths(som(), -(i + 1))), first = Math.min(...D.tx.map(x => x.at), ...D.xdust.map(x => x.at || Date.now()), Date.now());
  const rows = ms.filter(m => addMonths(m, 1).getTime() > first).map(m => { const r = famMonth(m); return `<div class="li"><div class="tx"><b>${fmtMonth(m)}</b><span class="note">🦷 <span dir="ltr">${num(r.vx)}</span> · 🚗 <span dir="ltr">${num(r.xd)}</span></span></div></div>`; });
  openDlg(`<div class="dlg">${dhead("🗂️ " + tr("Archive"))}<div class="in">${rows.length ? `<div class="list">${rows.join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}</div></div>`);
}
function vCommunity() {
  const staff = !!PAGES[ME.role], room = staff ? U.view : ME.role;
  const mine = D.posts.filter(p => p.room === room && p.status === "pending" && p.by === ME.id);
  const feed = D.posts.filter(p => p.room === room && p.status === "approved").sort((a, b) => b.at - a.at);
  return `${head(room === "student" ? tr("Students community") : tr("Doctors community"))}
    <form class="panel stack" id="postF">${hxMode() ? `<div class="phd">${pface({by:ME.id, author:ME.name}, 1)}<b>${tr("Ask or share something")}</b></div>` : ""}<textarea name="text" maxlength="1200" placeholder="${tr("Write a post…")}" dir="auto" aria-label="${tr("Write a post…")}"></textarea><div class="ppics" id="ppics">${picsPrev()}</div>
      <div class="pbar"><label class="btn pphoto">📷 ${tr("Photo")}<input type="file" accept="image/*" multiple data-i="ppic" hidden></label><button class="btn pri" type="submit">${tr("Post")}</button></div></form>
    <div class="stack" style="margin-top:16px">${mine.map(p => `<article class="post" style="border-style:dashed">${pill("pending")}<p class="txt" dir="auto">${esc(p.text)}</p></article>`).join("")}
    ${feed.length ? feed.map(postCard).join("") : empty(tr("No posts yet"))}</div>`;
}
const visCmts = p => (p.comments || []).filter(c => c.status === "approved" || !c.status || (c.status === "pending" && c.by === ME.id));
const vxb = x => x.vx || ["owner", "admin", "rep"].includes((user(x.by) || {}).role) ? `<span class="vxb" title="Vertex Dental">✓ Vertex</span>` : "";
/* My face on Home: the character if made, else my initials */
const myAv = () => ME.hero ? heroSVG({...hdef(), ...ME.hero, role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}, {mini:true}) : `<b>${esc(initials(ME.name))}</b>`;
const myFace = () => ME.hero ? {...ME.hero, role:ME.role, sex:ME.sex || "m", col:ME.col || "blue", ...(ME.role === "student" ? {stage:ME.stage || 1} : {})} : null;
const pface = (x, big) => { const f = x.f || (x.by === ME.id ? myFace() : null); return `<span class="pav${big ? " big" : ""}">${f ? heroSVG({...hdef(), ...f}, {mini:true}) : `<b>${esc(initials(x.author || "?"))}</b>`}</span>`; };
const pname = x => (x.f && x.f.role === "doctor" ? tr("Dr.") + " " : "") + (x.author || "");
const pstage = x => { const s = x.f && x.f.role === "student" ? x.f.stage || (x.by === ME.id ? ME.stage : 0) : 0; return s ? ` <span class="pstg">${tr("Stage {0}", s)}</span>` : ""; };
let PPICS = [];   // photos waiting in the post box
const picsPrev = () => PPICS.map((u, i) => `<span><img src="${u}" alt=""><button type="button" data-a="ppx" data-v="${i}" aria-label="${tr("Remove")}">×</button></span>`).join("");
const postPics = p => (p.pics || []).length ? `<div class="pgal n${Math.min(p.pics.length, 4)}">${p.pics.map((u, i) => `<button type="button" data-a="pzoom" data-v="${p.id}:${i}"><img src="${u}" alt="" loading="lazy"></button>`).join("")}</div>` : "";
function shrinkBig(file) {   // a post photo: up to 1000 px, light JPEG
  return new Promise((ok, no) => { const fr = new FileReader(); fr.onerror = no; fr.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); let q = .72, u = c.toDataURL("image/jpeg", q); while (u.length > 190000 && q > .4) { q -= .08; u = c.toDataURL("image/jpeg", q); } ok(u); }; im.src = fr.result; }; fr.readAsDataURL(file); });
}
const canDel = x => x.by === ME.id || can("posts");   // your own posts and comments; staff with the posts right: any
function postCard(p) {
  const liked = p.likes.includes(ME.id), open = U.openCmt === p.id, cs = visCmts(p);
  return `<article class="post"><div class="phd">${pface(p)}<div class="pwho"><b><bdi>${esc(pname(p))}${pstage(p)}</bdi>${vxb(p)}</b><span class="muted">${fmtTime(p.at)}</span></div></div>${p.text ? `<p class="txt" dir="auto">${esc(p.text)}</p>` : ""}${postPics(p)}
    <div class="row"><button class="btn sm" type="button" data-a="like" data-v="${p.id}" aria-pressed="${liked}">${liked ? "♥" : "♡"} ${p.likes.length}</button><button class="btn sm" type="button" data-a="cmt" data-v="${p.id}">${I.community} ${cs.length}</button>${canDel(p) ? `<button class="btn sm no pdel" type="button" data-a="postdel" data-v="${p.id}">${I.trash} ${tr("Delete")}</button>` : `<button class="btn sm no" type="button" data-a="report" data-v="${p.id}">${tr("Report")}</button>`}</div>
    ${open ? `<div class="stack" style="gap:8px">${cs.map(c => `<div class="cmt">${pface(c)}<div><b><bdi>${esc(pname(c))}${pstage(c)}</bdi></b>${vxb(c)} ${c.status === "pending" ? pill("pending") : ""}<br><span dir="auto">${esc(c.text)}</span></div>${canDel(c) ? `<button class="cdel" type="button" data-a="cmtdel" data-v="${p.id}:${c.id}" aria-label="${tr("Delete")}">${I.trash}</button>` : ""}</div>`).join("")}
      <form class="pick" data-cform="${p.id}" style="margin:0"><input type="text" name="c" maxlength="400" placeholder="${tr("Comment…")}" required dir="auto" aria-label="${tr("Comment…")}"><button class="btn pri sm" type="submit">${tr("Send")}</button></form></div>` : ""}</article>`;
}
function orderCard(t, staff) {
  const idx = FLOW.indexOf(t.status);
  return `<article class="ocard"><div class="row" style="justify-content:space-between"><div><b dir="ltr">${t.id}</b><div class="note">${fmtTime(t.at)}</div></div>${pill(t.status)}</div>
    ${t.status !== "rejected" ? `<div class="steps">${FLOW.map((s, i) => `<i class="${i <= idx ? "on" : ""}"></i>`).join("")}</div>` : ""}
    ${staff ? `<div><b><bdi>${esc(t.party)}</bdi></b>${t.phone ? ` · <a href="tel:${esc(t.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(t.phone)}</a>` : ""}<div class="muted">${t.city ? "📍 " + esc(tr(t.city)) + " · " : ""}${esc(t.address || "")}${t.note ? ` · ${esc(t.note)}` : ""}</div></div>` : ""}
    <div class="olines">${t.lines.map(l => `<div><span dir="ltr" class="en">${l.qty} × ${esc(l.name)}</span><span dir="ltr">${moneyT(l.qty * l.price)}</span></div>`).join("")}${t.fee ? `<div><span>${tr("Delivery")}</span><span dir="ltr">${moneyT(t.fee)}</span></div>` : ""}</div>
    <div class="tot g"><span>${tr("Total")}</span><span dir="ltr">${moneyT(t.total + (t.fee || 0))}</span></div>
    ${t.msg ? `<p class="panel" style="padding:10px 12px"><span dir="auto">${esc(t.msg)}</span></p>` : ""}
    ${staff && NEXT[t.status] ? `${t.status === "pending" ? `<div class="two" style="gap:10px"><label class="f">${tr("Delivery fee")}<input type="number" inputmode="numeric" min="0" step="500" data-i="ofee" data-v="${t.id}" value="${t.fee || 0}"></label><label class="f">${tr("Message")}<input type="text" maxlength="200" data-i="omsg" data-v="${t.id}" value="${esc(t.msg || "")}"></label></div>` : ""}
      <div class="row"><button class="btn go" type="button" data-a="adv" data-v="${t.id}">${tr(NEXT[t.status])}</button>${t.status === "pending" ? `<button class="btn no" type="button" data-a="rej" data-v="${t.id}">${tr("Reject")}</button>` : ""}</div>` : ""}</article>`;
}
function vOrders() {
  const mine = D.tx.filter(t => t.channel === "online" && t.by === ME.id);
  if (hxMode() && !mine.length) return head(tr("My orders")) + `<div class="cl-empty" style="margin:0 14px">📦 ${tr("No orders yet")}<br><a class="cl-add big" href="#shop" style="margin-top:14px">🛍 ${tr("Open shop")}</a></div>`;
  return head(tr("My orders")) + `<div class="stack${hxMode() ? " ordx" : ""}">${mine.length ? mine.map(t => `<div>${orderCard(t, false)}<button class="btn" type="button" data-a="again" data-v="${t.id}" style="margin-top:8px">↻ ${tr("Order again")}</button></div>`).join("") : empty(tr("No orders yet"))}</div>`;
}
function shopBar() {
  const n = cartCount(); if (!n) return "";
  return `<div class="bar-act"><div class="sum" dir="ltr">${moneyT(cartLines().reduce((s, l) => s + l.qty * l.price, 0))}</div><button class="btn pri" type="button" data-a="cart">${I.cart}${tr("Cart")} · ${n}</button></div>`;
}

/* ---------- Receipts list ---------- */
const byName = t => t.type === "buy" ? tr("Bought") : t.channel === "online" ? tr("Online") : esc((user(t.by) || {}).name || "");
function txRow(t) {
  const owner = isOwner();
  return `<button class="li" type="button" data-a="rc" data-v="${t.id}"><div class="tx"><b><span dir="ltr">${t.id}</span> ${pill(t.status)}${COUNTS.has(t.status) && !t.paid ? ` <span class="pill p-buy">${tr("Not paid")}</span>` : ""}</b><span class="note">${byName(t)} · ${fmtTime(t.at)}${t.party ? ` · <bdi>${esc(t.party)}</bdi>` : ""}</span></div>
    <div class="end" dir="ltr"><b>${num(t.total + (t.fee || 0))}</b>${owner && counted(t) ? `<div class="note up">+${num(t.total - t.costTotal)}</div>` : ""}</div></button>`;
}
const listOf = (arr, n) => arr.length ? `<div class="list">${arr.slice(0, n).map(txRow).join("")}</div>${arr.length > n ? `<button class="btn wide" type="button" data-a="more" style="margin-top:12px">${tr("More")}</button>` : ""}` : empty(tr("Nothing yet"));

/* Owner: Sales */
function vSales(noHead) {
  const now = Date.now(), td = stats(sod().getTime(), now + 1), mo = stats(som().getTime(), now + 1);
  const sales = D.tx.filter(t => t.type === "sale");
  const fl = {all:() => true, wait:t => t.status === "pending", rep:t => t.channel === "rep", store:t => t.channel === "store", online:t => t.channel === "online", unpaid:t => COUNTS.has(t.status) && !t.paid};
  const list = sales.filter(fl[U.sf] || fl.all), owed = sales.filter(fl.unpaid);
  return `${noHead ? "" : head(tr("Sales"), `<a class="btn go" href="#o/sell">${I.plus}${tr("New sale")}</a>`)}
  ${noHead === "m" ? "" : `<div class="big three-figs">${fig(tr("Today"), td.sales)}${fig(tr("This month"), mo.sales)}<button class="fig red" type="button" data-a="sf" data-v="unpaid"><span>${tr("Not paid")}</span><b dir="ltr"><span>${num(owed.reduce((s, t) => s + t.total + (t.fee || 0), 0))}</span> <small>IQD</small></b></button></div>`}
  <div class="chips" data-keep="sf" style="margin-bottom:12px">${[["all","All"],["wait","Waiting"],["rep","Reps"],["store","Store"],["online","Online"],["unpaid","Not paid"]].map(([k, l]) => { const n = sales.filter(fl[k]).length; return `<button class="chip" type="button" data-a="sf" data-v="${k}" aria-pressed="${U.sf === k}">${tr(l)}${n ? ` <span class="pill ${k === "wait" ? "p-pending" : "p-off"}">${n}</span>` : ""}</button>`; }).join("")}</div>
  ${U.sf === "unpaid" && owed.length ? owedGroups(owed) : ""}${listOf(list, U.sn)}`;
}
function owedGroups(list) {
  const g = {};
  for (const t of list) { const k = (t.party || "—").trim().toLowerCase(); const o = g[k] || (g[k] = {name:t.party || "—", phone:"", sum:0, ids:[]}); o.sum += t.total + (t.fee || 0); o.ids.push(t.id); if (t.phone) o.phone = t.phone; }
  return `<div class="stack" style="margin-bottom:16px">${Object.values(g).sort((a, b) => b.sum - a.sum).map(x => { const c = x.phone || ((D.clients || []).find(c => c.name.toLowerCase() === x.name.toLowerCase()) || {}).phone, w = c && waLink(c, tr("Hello from Vertex Dental Supply. Reminder: receipts {0} are not paid yet. Total {1}. Thank you.", x.ids.join(", "), moneyT(x.sum)));
    return `<article class="ocard"><div class="row" style="justify-content:space-between"><b><bdi>${esc(x.name)}</bdi></b><b class="dn" dir="ltr">${moneyT(x.sum)}</b></div><div class="note" dir="ltr">${x.ids.join(" · ")}</div>${c ? `<div class="row"><a class="btn sm" href="${telLink(c)}">${tr("Call")}</a>${w ? `<a class="btn sm go" href="${w}" target="_blank" rel="noopener">WhatsApp</a>` : ""}</div>` : ""}</article>`; }).join("")}</div>`;
}
/* Admin: my receipts */
function vMine() {
  const mine = D.tx.filter(t => t.by === ME.id && t.type === "sale");
  return `${head(tr("Receipts"), can("rc") ? `<a class="btn go" href="#a/new">${I.plus}${tr("New receipt")}</a>` : "")}${listOf(mine, U.sn)}`;
}
/* Representative */
function vRepHome() {
  const v = repMonth(ME.id), t = ME.target, left = Math.max(0, t - v), m = som();
  const mine = D.tx.filter(x => x.by === ME.id && x.type === "sale");
  const rk = reps().filter(u => u.on).map(u => [u.id, repMonth(u.id)]).sort((a, b) => b[1] - a[1]), pos = rk.findIndex(x => x[0] === ME.id) + 1;
  return `${head("🎯 " + tr("My month"))}<section class="panel hero-rep">${ring(v, t, true)}<div style="flex:1;min-width:170px"><span class="muted b">${fmtMonth(m)}</span><div class="bignum" dir="ltr"><span data-count="${v}">${num(v)}</span> <small>IQD</small></div>
    <div class="note">${t ? `${tr("Target")}: <span dir="ltr">${moneyT(t)}</span>` : tr("No target yet")}</div>${t ? `<div class="b" style="margin-top:6px">${left ? `${tr("Left")}: <span dir="ltr">${moneyT(left)}</span>` : `<span class="up">🎉 ${tr("Target reached")}</span>`}</div>` : ""}${rk.length > 1 && v > 0 ? `<div class="b" style="margin-top:6px">${["🥇","🥈","🥉"][pos - 1] || "🏅"} ${tr("Rank")}: ${pos} / ${rk.length}</div>` : ""}</div></section>
  <h2 class="h2">${tr("My receipts")}</h2>${listOf(mine, U.sn)}`;
}

/* Representative: catalogue to show doctors */
function vCatalogue() {
  const cats = ["All", ...new Set(D.products.filter(p => p.on).map(p => p.cat)), "Packages"];
  return `${head(tr("Catalogue"))}<input type="search" data-i="cq" value="${esc(U.cq)}" placeholder="${tr("Search")}" aria-label="${tr("Search")}">
    <div class="sub"><div class="chips" data-keep="ccat" role="group">${cats.map(c => `<button class="chip" type="button" data-a="ccat" data-v="${esc(c)}" aria-pressed="${U.ccat === c}">${tr(c)}</button>`).join("")}</div></div>
    <div class="grid cat" id="cgrid">${catCards()}</div>`;
}
function catCards() {
  const q = U.cq.trim().toLowerCase();
  if (U.ccat === "Packages") {
    const ps = D.packages.filter(p => p.on && !p.offer && (!q || p.name.toLowerCase().includes(q)));
    return ps.map(p => `<article class="card"><button class="cover pk" type="button" data-a="kview" data-v="${p.id}"><span>${I.pack}<bdi dir="ltr">${esc(p.name)}</bdi></span></button><div class="bd"><span class="note">${tr("Stage {0}", p.stage)} · ${tr("{0} items", packCount(p))}</span><span class="price">${money(p.price)}</span></div></article>`).join("") || `<div style="grid-column:1/-1">${empty(tr("Nothing found"))}</div>`;
  }
  const list = D.products.filter(p => p.on && (U.ccat === "All" || p.cat === U.ccat) && (!q || p.name.toLowerCase().includes(q)));
  if (!list.length) return `<div style="grid-column:1/-1">${empty(tr("Nothing found"))}</div>`;
  return list.map(p => `<article class="card"><button class="ph" type="button" data-a="catview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy">${p.stock <= 0 ? `<span class="tag">${tr("Sold out")}</span>` : ""}</button>
    <div class="bd"><h3 dir="ltr" class="en">${esc(p.name)}</h3><span class="price">${money(p.price)}</span></div></article>`).join("");
}
function catDlg(id) {
  const p = prod(id); if (!p) return;
  openDlg(`<div class="dlg">${dhead(`<span dir="ltr" class="en">${esc(p.name)}</span>`)}<div class="in"><img src="${esc(p.img)}" alt="" class="big-img" style="max-height:60vh">${p.desc ? `<p>${esc(p.desc)}</p>` : ""}
    <div class="tot g"><span>${tr("Price")}</span><span>${money(p.price)}</span></div><p class="note">${p.stock > 0 ? tr("In stock") : tr("Sold out")}</p></div>
    ${can("rc") ? `<footer><button class="btn go" type="button" data-a="cat2rc" data-v="${p.id}" ${p.stock > 0 ? "" : "disabled"}>${I.plus}${tr("Add to receipt")}</button></footer>` : ""}</div>`);
}

/* Sell / Buy receipt editor */
function vDraft(m) {
  const sell = m === "sell", d = D2[m], back = sell ? HOME(ME.role) : "#o/stock";
  const top = `<div class="head"><div class="row"><a class="icon" href="${back}" aria-label="${tr("Back")}">${I.back}</a><h1>${sell ? tr("New receipt") : tr("Buy stock")}</h1></div>${sell && !isOwner() ? `<span class="pill p-pending">${tr("Needs owner OK")}</span>` : ""}</div>`;
  if (sell) { const c = client(d.cl); if (!c) return top + clinicPick();
    return `${top}<div class="panel row" style="justify-content:space-between;align-items:center;margin-bottom:12px;padding:12px 14px"><div><div class="note">${tr("Step 2 of 3 · Choose the items")}</div><b>🏥 <bdi>${esc(c.name)}</bdi></b> <span class="note" dir="ltr">${esc(c.phone || "")}</span></div><button class="btn sm" type="button" data-a="dclchg">${tr("Change")}</button></div>
    <div class="panel" style="margin-bottom:12px"><h2>${tr("Receipt")}</h2><div id="dlines">${draftLines(m)}</div></div>
    <div class="pick"><input type="search" data-i="dq" data-m="${m}" placeholder="${tr("Search")}" autocomplete="off" aria-label="${tr("Search")}"></div><div id="dres">${draftResults(m, "")}</div>`; }
  return `${top}
  <div class="two"><div><div class="pick"><input type="search" data-i="dq" data-m="${m}" placeholder="${tr("Search")}" autocomplete="off" aria-label="${tr("Search")}">${sell ? "" : `<button class="btn pri" type="button" data-a="bnew">${I.plus}${tr("New item")}</button>`}</div>
      <div id="dres">${draftResults(m, "")}</div></div>
    <div class="panel"><h2>${tr("Receipt")}</h2><div id="dlines">${draftLines(m)}</div>
      <div class="stack" style="margin-top:14px">
        <label class="f">${sell ? tr("Doctor / clinic") : tr("Company")}<input type="text" data-i="dset" data-m="${m}" data-k="party" value="${esc(d.party)}" dir="auto" ${sell ? 'list="clients" autocomplete="off"' : ""}></label>
        ${sell ? `<datalist id="clients">${(D.clients || []).map(c => `<option value="${esc(c.name)}">${esc(c.phone || "")}</option>`).join("")}</datalist>
        <label class="f">${tr("Phone")}<input type="tel" inputmode="tel" data-i="dset" data-m="${m}" data-k="phone" value="${esc(d.phone)}" dir="ltr" id="dphone"></label>
        <label class="f">${tr("Discount")} (IQD)<div class="pick" style="margin:0"><input type="number" inputmode="numeric" min="0" step="500" data-i="dset" data-m="${m}" data-k="disc" value="${d.disc || ""}" placeholder="0" id="ddisc"><button class="btn sm" type="button" data-a="ddisc" data-v="5">5%</button><button class="btn sm" type="button" data-a="ddisc" data-v="10">10%</button></div></label>` : ""}
        <label class="ck"><input type="checkbox" data-i="dpaid" data-m="${m}" ${d.paid ? "checked" : ""}> ${tr("Paid")}</label>
      </div></div></div>`;
}
const client = id => (D.clients || []).find(c => c.id === id);
const clTx = c => D.tx.filter(t => t.type === "sale" && (t.cl ? t.cl === c.id : (t.party || "").trim().toLowerCase() === c.name.trim().toLowerCase()));
function clinicPick() {
  const q = (U.clq || "").trim().toLowerCase(), all = (D.clients || []).filter(c => !q || (c.name + " " + (c.phone || "")).toLowerCase().includes(q)).sort((a, b) => a.name.localeCompare(b.name));
  return `<p class="note" style="margin:-4px 0 10px">${tr("Step 1 of 3 · Who is this receipt for?")}</p>
  <form class="panel stack" id="clF" style="margin-bottom:14px"><h2 class="h2" style="margin:0">➕ ${tr("New clinic")}</h2>
    <label class="f">${tr("Doctor / clinic")}<input type="text" name="name" dir="auto" required></label>
    <label class="f">${tr("Phone")}<input type="tel" inputmode="tel" name="phone" dir="ltr" placeholder="0770 123 4567" required></label>
    <button class="btn pri" type="submit">${tr("Add and continue")}</button></form>
  <h2 class="h2">🏥 ${tr("Our clinics")} · ${(D.clients || []).length}</h2>
  <input type="search" data-i="clq" value="${esc(U.clq || "")}" placeholder="${tr("Search name or phone")}" style="margin-bottom:10px">
  ${all.length ? `<div class="list">${all.map(c => `<button class="li" type="button" data-a="dpickcl" data-v="${c.id}"><span class="tb user">🏥</span><div class="tx"><b><bdi>${esc(c.name)}</bdi></b><span class="note" dir="ltr">${esc(c.phone || "")}</span></div><b class="addp">›</b></button>`).join("")}</div>` : `<p class="muted">${tr("Nothing found")}</p>`}`;
}
function reviewDlg() {
  const d = D2.sell, c = client(d.cl); if (!c || !d.lines.length) return;
  const sub = d.lines.reduce((s, l) => s + l.qty * l.price, 0), disc = Math.min(sub, +d.disc || 0);
  openDlg(`<div class="dlg">${dhead(tr("Check the receipt"))}<div class="in">
    <p class="note" style="margin:0">${tr("Step 3 of 3 · Check, then save")}</p>
    <div><b>🏥 <bdi>${esc(c.name)}</bdi></b> <span class="note" dir="ltr">${esc(c.phone || "")}</span></div>
    <table dir="ltr" style="width:100%;border-collapse:collapse">${d.lines.map(l => { const r = ref(l.kind, l.ref); return `<tr><td class="en" style="padding:6px 0">${esc(r ? r.name : "?")}<div class="note">${l.qty} × ${num(l.price)}</div></td><td style="text-align:right">${num(l.qty * l.price)}</td></tr>`; }).join("")}</table>
    <label class="f">${tr("Discount")} (IQD)<div class="pick" style="margin:0"><input type="number" inputmode="numeric" min="0" step="500" data-i="dset" data-m="sell" data-k="disc" value="${d.disc || ""}" placeholder="0" id="ddisc"><button class="btn sm" type="button" data-a="ddisc" data-v="5">5%</button><button class="btn sm" type="button" data-a="ddisc" data-v="10">10%</button></div></label>
    <div class="two" style="gap:10px"><button class="btn ${d.paid ? "go" : ""}" type="button" data-a="dpaidset" data-v="1">✅ ${tr("Paid")}</button><button class="btn ${d.paid ? "" : "no"}" style="${d.paid ? "" : "background:var(--red);border-color:var(--red);color:#fff"}" type="button" data-a="dpaidset" data-v="0">⏳ ${tr("Not paid")}</button></div>
    <div class="tot g"><span>${tr("Total")}</span><span dir="ltr" id="rvtot">${moneyT(sub - disc)}</span></div></div>
    <footer><button class="btn" type="button" data-a="close">${tr("Back")}</button><button class="btn go" type="button" data-a="dsave" data-v="sell">${isOwner() ? "💾 " + tr("Save receipt") : tr("Send for OK")}</button></footer></div>`);
}
function clinicsDlg() {
  const all = (D.clients || []).map(c => { const t = clTx(c).filter(x => COUNTS.has(x.status)); return [c, t.length, t.reduce((s, x) => s + x.total, 0), t.filter(x => !x.paid).reduce((s, x) => s + x.total + (x.fee || 0), 0)]; }).sort((a, b) => b[2] - a[2]);
  openDlg(`<div class="dlg">${dhead("🏥 " + tr("Clinics"))}<div class="in">${all.length ? `<div class="list">${all.map(([c, n, sum, owe]) => `<button class="li" type="button" data-a="clview" data-v="${c.id}"><span class="tb user">🏥</span><div class="tx"><b><bdi>${esc(c.name)}</bdi></b><span class="note">${tr("{0} receipts", n)}${owe ? ` · <b class="dn">${tr("Not paid")} ${num(owe)}</b>` : ""}</span></div><b dir="ltr">${num(sum)}</b></button>`).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}</div></div>`);
}
function clinicDlg(id) {
  const c = client(id); if (!c) return; const t = clTx(c), ok = t.filter(x => COUNTS.has(x.status)), w = waLink(c.phone, "");
  openDlg(`<div class="dlg">${dhead("🏥 " + esc(c.name))}<div class="in">
    <div class="row" style="gap:8px">${c.phone ? `<a class="btn sm" href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}" dir="ltr">📞 ${esc(c.phone)}</a>` : ""}${w ? `<a class="btn sm go" href="${w}" target="_blank" rel="noopener">WhatsApp</a>` : ""}<button class="btn sm" type="button" data-a="clsell" data-v="${c.id}">${I.plus}${tr("New sale")}</button></div>
    <div class="big">${fig(tr("Total"), ok.reduce((s, x) => s + x.total, 0))}${fig(tr("Not paid"), ok.filter(x => !x.paid).reduce((s, x) => s + x.total + (x.fee || 0), 0), "red")}</div>
    ${listOf(t, 100)}</div>
    <footer><button class="btn" type="button" data-a="clinics">‹ ${tr("Clinics")}</button></footer></div>`);
}
function draftResults(m, q) {
  const raw = q.trim(); q = raw.toLowerCase(); const sell = m === "sell"; let list = [];
  if (q) { D.products.filter(p => p.name.toLowerCase().includes(q)).forEach(p => list.push(["item", p])); if (sell) D.packages.filter(p => p.on && (!p.offer || p.offer === "pack") && p.name.toLowerCase().includes(q)).forEach(p => list.push(["pack", p])); }
  else if (sell) D.products.filter(p => p.on && p.stock > 0).forEach(p => list.push(["item", p]));
  else D.products.slice().sort((a, b) => a.stock - b.stock).forEach(p => list.push(["item", p]));
  const more = list.length > 30; list = list.slice(0, 30);
  if (!list.length) return q && !sell ? `<button class="btn wide" type="button" data-a="bnew" data-v="${esc(raw)}">${I.plus}${tr("New item")}: <bdi dir="ltr">${esc(raw)}</bdi></button>` : `<p class="muted">${q ? tr("Nothing found") : tr("Nothing in stock. Buy stock first.")}</p>`;
  return `<div class="list">${list.map(([k, r]) => `<button class="li" type="button" data-a="dadd" data-v="${m}|${k}|${r.id}">${thumb(k, r)}<div class="tx"><b dir="ltr" class="en">${esc(r.name)}</b><span class="note" dir="ltr">${sell ? moneyT(r.price) : `${tr("Stock")} ${r.stock}`}${sell ? ` · ${tr("Stock")} ${avail(k, r.id)}` : ""}</span></div><b class="addp">+</b></button>`).join("")}</div>${more ? `<p class="note" style="margin-top:8px">${tr("Search to see more")}</p>` : ""}`;
}
function draftLines(m) {
  const d = D2[m], sell = m === "sell";
  if (!d.lines.length) return `<p class="muted" style="padding:10px 0">${tr("Tap an item to add it.")}</p>`;
  return `<div class="lines">${d.lines.map((l, i) => { const r = ref(l.kind, l.ref); return `<div class="ln"><b dir="ltr" class="en">${esc(r ? r.name : "?")}</b><button class="x" type="button" data-a="ddel" data-v="${m}|${i}" aria-label="${tr("Remove")}">×</button>
    <div class="ctl" dir="ltr"><div class="qty"><button type="button" data-a="dqty" data-v="${m}|${i}|-1" aria-label="−">−</button><input type="number" inputmode="numeric" min="1" data-i="dline" data-m="${m}" data-n="${i}" data-k="qty" value="${l.qty}" aria-label="${tr("Qty")}"><button type="button" data-a="dqty" data-v="${m}|${i}|1" aria-label="+">+</button></div>
    <span class="note">×</span><input class="pin" type="number" inputmode="numeric" min="0" step="250" data-i="dline" data-m="${m}" data-n="${i}" data-k="price" value="${l.price}" aria-label="${sell ? tr("Price") : tr("Buy price")}"><b class="lt" id="lt-${i}">${num(l.qty * l.price)}</b></div></div>`; }).join("")}</div>`;
}
function draftBar(m) {
  const d = D2[m], sub = d.lines.reduce((s, l) => s + l.qty * l.price, 0), disc = m === "sell" ? Math.min(sub, +d.disc || 0) : 0;
  return `<div class="sum" dir="ltr">${moneyT(sub - disc)}${disc ? `<small>−${num(disc)}</small>` : ""}</div>${m === "sell" ? (D2.sell.cl ? `<button class="btn go" type="button" data-a="dreview" ${d.lines.length ? "" : "disabled"}>${tr("Next")} ›</button>` : "") : `<button class="btn pri" type="button" data-a="dsave" data-v="${m}" ${d.lines.length ? "" : "disabled"}>${tr("Save")}</button>`}`;
}
function updDraft(m) { const b = $("#bar"); if (b) b.innerHTML = draftBar(m); const rt = $("#rvtot"), d0 = D2[m]; if (rt && m === "sell") { const sub = d0.lines.reduce((s, l) => s + l.qty * l.price, 0); rt.textContent = moneyT(sub - Math.min(sub, +d0.disc || 0)); } D2[m].lines.forEach((l, i) => { const e = document.getElementById("lt-" + i); if (e) e.textContent = num(l.qty * l.price); }); }
function newItemDlg(name) {
  const cats = [...new Set(D.products.map(x => x.cat))];
  PHOTO = null;
  openDlg(`<form class="dlg" id="bnF">${dhead(tr("New item"))}<div class="in">
    <label class="f">${tr("Name")} <span class="note">(English)</span><input type="text" name="name" value="${esc(name || "")}" dir="ltr"></label>
    <label class="f">${tr("Category")}<select name="cat">${cats.map(c => `<option value="${esc(c)}">${tr(c)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Buy price")}<input type="number" inputmode="numeric" name="cost" min="0" step="250"></label><label class="f">${tr("Sell price")}<input type="number" inputmode="numeric" name="price" min="0" step="250"></label></div>
    <label class="f">${tr("Qty")}<input type="number" inputmode="numeric" name="qty" min="1" value="1"></label>
    <label class="f">${tr("Photo")}<input type="file" accept="image/*" data-i="photo"></label><img id="iprev" alt="" hidden class="prev"></div>
    <footer><button class="btn pri" type="button" data-a="bnsave">${tr("Add")}</button></footer></form>`);
}

/* Receipt dialog */
function rcDlg(id) {
  const t = D.tx.find(x => x.id === id); if (!t) return;
  const sale = t.type === "sale", owner = isOwner(), ready = !sale || COUNTS.has(t.status);
  const live = !["cancelled","rejected"].includes(t.status);
  openDlg(`<div class="dlg">${dhead(`<span dir="ltr">${t.id}</span>`)}
  <div class="in rc"><div class="row" style="justify-content:space-between">${pill(t.status)}<span class="note">${fmtTime(t.at)} · ${byName(t)}</span></div>
    ${t.party || t.phone ? `<div><b><bdi>${esc(t.party)}</bdi></b>${t.phone ? ` · <a href="tel:${esc(t.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(t.phone)}</a>` : ""}${t.address || t.city ? `<div class="muted">${t.city ? "📍 " + esc(tr(t.city)) + " · " : ""}${esc(t.address || "")}</div>` : ""}</div>` : ""}
    <table dir="ltr">${t.lines.map(l => `<tr><td class="en">${esc(l.name)}<div class="note">${l.qty} × ${num(l.price)}</div></td><td>${num(l.qty * l.price)}</td></tr>`).join("")}${t.fee ? `<tr><td>Delivery</td><td>${num(t.fee)}</td></tr>` : ""}${t.disc ? `<tr><td>${tr("Discount")}</td><td class="dn">−${num(t.disc)}</td></tr>` : ""}</table>
    <div class="tot g"><span>${tr("Total")}</span><span dir="ltr">${moneyT(t.total + (t.fee || 0))}</span></div>
    <div class="tot"><span>${tr("Paid")}</span><span>${t.paid ? "✓" : `<b class="dn">${tr("Not paid")}</b>`}</span></div>
    ${sale && owner && live ? `<div class="tot"><span>${tr("Profit")}</span><b class="up" dir="ltr">${moneyT(t.total - unitSum(t))}</b></div>` : ""}
    ${!ready && live ? `<p class="banner">${tr("PDF is ready after the owner says OK.")}</p>` : ""}
  </div>
  <footer>
    ${owner && t.status === "pending" && t.channel !== "online" ? `<button class="btn go" type="button" data-a="rok" data-v="${t.id}">${I.ok}${tr("OK")}</button><button class="btn no" type="button" data-a="rno" data-v="${t.id}">${tr("Reject")}</button>` : ""}
    ${ready && live ? `<button class="btn pri" type="button" data-a="pdf" data-v="${t.id}">${I.pdf}PDF</button>` : ""}
    ${owner && live && ready ? `<button class="btn" type="button" data-a="paid" data-v="${t.id}">${t.paid ? tr("Not paid") : tr("Paid")}</button>${t.channel !== "online" ? `<button class="btn no" type="button" data-a="cancel" data-v="${t.id}">${tr("Cancel")}</button>` : ""}` : ""}
  </footer></div>`);
}
const unitSum = t => COUNTS.has(t.status) ? t.costTotal : t.lines.reduce((s, l) => s + l.qty * unitCost(l.kind, l.ref), 0);

/* Owner: Stock */
// D&S: Data and Stock on one page
/* Owner: all the money in one place (opened from the Home money card) */
function vMoney() {
  return `${head("💰 " + tr("Money"), `<button class="btn" type="button" data-a="clinics">🏥 ${tr("Clinics")}</button>`)}
  ${dOver()}
  <h2 class="h2" style="margin-top:22px">💵 ${tr("Sales")}</h2>${vSales("m")}
  <h2 class="h2" style="margin-top:22px">🧾 ${tr("Spends")}</h2>${dSpend("m")}`;
}
/* Owner: stock */
function vDS() {
  return `${head("📦 " + tr("Stock"), `<a class="btn pri" href="#o/buy">${I.plus}${tr("Buy stock")}</a>`)}${stockNow()}${vStock()}`;
}
function vDSold() {
  const t = U.ds || "sales", low = lowItems().length;
  const tabs = [["sales", "💵 " + tr("Sales")], ["money", "💰 " + tr("Money")], ["stock", "📦 " + tr("Stock") + (low ? ` <span class="pill p-buy">${low}</span>` : "")], ["spend", "🧾 " + tr("Spends")]];
  return `${head(tr("Dashboard"), t === "stock" ? `<a class="btn pri" href="#o/buy">${I.plus}${tr("Buy stock")}</a>` : t === "sales" ? `<div class="row" style="gap:8px"><button class="btn" type="button" data-a="clinics">🏥 ${tr("Clinics")}</button><a class="btn go" href="#o/sell">${I.plus}${tr("New sale")}</a></div>` : "")}
  <div class="chips" data-keep="dstab" style="margin-bottom:14px">${tabs.map(([k, l]) => `<button class="chip" type="button" data-a="dstab" data-v="${k}" aria-pressed="${t === k}">${l}</button>`).join("")}</div>
  ${t === "sales" ? vSales(true) : t === "stock" ? stockNow() + vStock() : t === "spend" ? dSpend() : dOver()}`;
}
const stockNow = () => { const ps = D.products.filter(p => p.stock > 0), buy = ps.reduce((t, p) => t + p.stock * (+p.cost || 0), 0), sell = ps.reduce((t, p) => t + p.stock * (+p.price || 0), 0);
  return `<div class="panel" style="margin-bottom:14px;padding:12px 14px"><b>📦 ${tr("Stock now")} · ${tr("{0} items", ps.reduce((t, p) => t + p.stock, 0))}</b>
    <div class="note" dir="ltr" style="margin-top:4px">${tr("Buy price")}: <b>${num(buy)}</b> · ${tr("Sell price")}: <b>${num(sell)}</b> · ${tr("Profit")}: <b class="up">${num(sell - buy)}</b></div></div>`; };
function vStock() {
  const low = lowItems();
  const tabs = [["items", tr("Items")], ["low", tr("Buy list") + (low.length ? ` <span class="pill p-buy">${low.length}</span>` : "")], ["bought", tr("Bought")], ["packs", tr("Packages")], ["courses", tr("Courses")]];
  let body;
  if (U.stab === "low") body = low.length ? `<div class="row" style="margin-bottom:12px"><button class="btn pri" type="button" data-a="lowbuy">${I.plus}${tr("Buy all")}</button><button class="btn" type="button" data-a="lowshare">${I.pdf}${tr("Send list")}</button></div>
    <div class="list">${low.map(p => `<button class="li" type="button" data-a="iedit" data-v="${p.id}">${thumb("item", p)}<div class="tx"><b dir="ltr" class="en">${esc(p.name)}</b></div><span class="pill ${p.stock <= 0 ? "p-rejected" : "p-pending"}" style="font-size:15px">${p.stock}</span></button>`).join("")}</div>` : `<div class="allok">${I.ok}<b>${tr("All clear")}</b></div>`;
  else if (U.stab === "items") body = `<div class="pick"><input type="search" data-i="stq" value="${esc(U.stq)}" placeholder="${tr("Search")}" aria-label="${tr("Search")}"><button class="btn" type="button" data-a="iedit" data-v="">${I.plus}${tr("New item")}</button></div><div class="list" id="stl">${stockRows()}</div>`;
  else if (U.stab === "bought") body = listOf(D.tx.filter(t => t.type === "buy"), U.sn);
  else if (U.stab === "packs") body = `<button class="btn" type="button" data-a="kedit" data-v="" style="margin-bottom:12px">${I.plus}${tr("New package")}</button>
    <div class="list">${D.packages.filter(p => !p.offer).sort((a, b) => a.stage - b.stage).map(p => `<button class="li" type="button" data-a="kedit" data-v="${p.id}">${thumb("pack")}<div class="tx"><b dir="ltr" class="en">${esc(p.name)}</b><span class="note">${tr("Stage {0}", p.stage)} · ${tr("{0} items", packCount(p))}${p.on ? "" : " · " + tr("Hidden")}</span></div><b dir="ltr">${num(p.price)}</b></button>`).join("")}</div>`;
  else body = `<button class="btn" type="button" data-a="cedit" data-v="" style="margin-bottom:12px">${I.plus}${tr("New course")}</button>
    ${D.courses.length ? `<div class="list">${D.courses.map(c => `<button class="li" type="button" data-a="cedit" data-v="${c.id}">${thumb("course")}<div class="tx"><b><bdi>${esc(c.title)}</bdi></b><span class="note">${c.aud === "doctor" ? tr("Doctors") : c.stage ? tr("Students") + " · " + tr("Stage {0}", c.stage) : tr("Students")}${c.on ? "" : " · " + tr("Hidden")}</span></div><b dir="ltr">${c.price ? num(c.price) : tr("Free")}</b></button>`).join("")}</div>` : empty(tr("No courses yet"))}`;
  return `<div class="chips" data-keep="stab" style="margin-bottom:12px">${tabs.map(([k, l]) => `<button class="chip" type="button" data-a="stab" data-v="${k}" aria-pressed="${U.stab === k}">${l}</button>`).join("")}</div>${body}`;
}
function stockRows() {
  const q = U.stq.trim().toLowerCase();
  const list = D.products.filter(p => !q || p.name.toLowerCase().includes(q)).sort((a, b) => (a.stock > LOW) - (b.stock > LOW) || a.name.localeCompare(b.name));
  return list.map(p => { const c = p.stock <= 0 ? "p-rejected" : p.stock <= LOW ? "p-pending" : "p-done";
    return `<button class="li" type="button" data-a="iedit" data-v="${p.id}">${thumb("item", p)}<div class="tx"><b dir="ltr" class="en">${esc(p.name)}</b><span class="note">${tr("Buy")} <span dir="ltr">${num(p.cost)}</span> · ${tr("Sell")} <span dir="ltr">${num(p.price)}</span>${p.on ? "" : " · " + tr("Hidden")}</span></div><span class="pill ${c}" style="font-size:15px">${p.stock}</span></button>`; }).join("") || `<p class="muted" style="padding:14px">${tr("Nothing found")}</p>`;
}
function itemDlg(id) {
  const p = id ? prod(id) : {id:"", name:"", cat:"Disposables", price:0, cost:0, stock:0, img:"", on:true, desc:""};
  const cats = [...new Set(D.products.map(x => x.cat))];
  PHOTO = null;
  openDlg(`<form class="dlg" id="itemF" data-id="${p.id}">${dhead(id ? tr("Edit item") : tr("New item"))}<div class="in">
    <img id="iprev" src="${esc(p.img)}" alt="" ${p.img ? "" : "hidden"} class="prev">
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(p.name)}" dir="ltr"></label>
    <label class="f">${tr("Category")}<select name="cat">${cats.map(c => `<option value="${esc(c)}" ${c === p.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Buy price")}<input type="number" inputmode="numeric" name="cost" value="${p.cost || ""}" min="0" step="250"></label><label class="f">${tr("Sell price")}<input type="number" inputmode="numeric" name="price" value="${p.price || ""}" min="0" step="250"></label></div>
    <label class="f">${tr("Stock")}<input type="number" inputmode="numeric" name="stock" value="${p.stock}"></label>
    <label class="f">🏷️ ${tr("Offer: price before")} <span class="note">(${tr("empty = no offer")})</span><input type="number" inputmode="numeric" name="was" value="${p.was || ""}" min="0" step="250"></label>
    <label class="f">${tr("Photo")}<input type="file" accept="image/*" data-i="photo"></label>
    <label class="ck"><input type="checkbox" name="on" ${p.on ? "checked" : ""}> ${tr("Show in shop")}</label></div>
    <footer><button class="btn pri" type="button" data-a="isave">${tr("Save")}</button></footer></form>`);
}
let PHOTO = null;

/* Approve (owner: receipts, orders, posts, comments · admin: posts, comments) */
function vApprove() {
  const owner = isOwner(), rc = owner ? waitRc() : [], od = owner ? waitOrders() : [], ps = waitPosts(), cm = waitCmts();
  const roomP = p => `<span class="pill ${p.room === "student" ? "p-approved" : "p-done"}">${p.room === "student" ? tr("Students") : tr("Doctors")}</span>`;
  const sec = (title, n, html) => n ? `<section class="sec"><h2 class="h2">${title} <span class="pill p-pending">${n}</span></h2><div class="stack">${html}</div></section>` : "";
  const live = D.posts.filter(p => p.status === "approved").sort((a, b) => b.at - a.at).slice(0, 15);
  const sr = owner ? stReqs() : [], all = rc.length + od.length + ps.length + cm.length + sr.length;
  const tabs = owner ? `<div class="chips" data-keep="atab" style="margin-bottom:14px"><button class="chip" type="button" data-a="aptab" data-v="ok" aria-pressed="${U.aptab !== "people"}">✅ ${tr("Approve")}${all ? ` <span class="pill p-pending">${all}</span>` : ""}</button><button class="chip" type="button" data-a="aptab" data-v="people" aria-pressed="${U.aptab === "people"}">👥 ${tr("People")}</button></div>` : "";
  const nh = owner ? head("🔔 " + tr("Notifications")) : head(tr("Approve"));
  return `${nh}
  ${all || owner ? "" : `<div class="allok">${I.ok}<b>${tr("All clear")}</b></div>`}
  ${sec(tr("Receipts"), rc.length, rc.map(t => `<article class="ocard"><div class="row" style="justify-content:space-between"><div><b dir="ltr">${t.id}</b> · <b>${esc((user(t.by) || {}).name || "")}</b><div class="note">${fmtTime(t.at)}${t.party ? ` · <bdi>${esc(t.party)}</bdi>` : ""}</div></div>${pill(t.status)}</div>
      <div class="olines">${t.lines.map(l => `<div><span dir="ltr" class="en">${l.qty} × ${esc(l.name)}</span><span dir="ltr">${num(l.qty * l.price)}</span></div>`).join("")}${t.disc ? `<div><span>${tr("Discount")}</span><span class="dn" dir="ltr">−${num(t.disc)}</span></div>` : ""}</div>
      <div class="tot g"><span>${tr("Total")}</span><span dir="ltr">${moneyT(t.total)}</span></div>
      <div class="row"><button class="btn go" type="button" data-a="rok" data-v="${t.id}">${I.ok}${tr("OK")}</button><button class="btn no" type="button" data-a="rno" data-v="${t.id}">${tr("Reject")}</button></div></article>`).join(""))}
  ${sec("🎓 " + tr("Stage changes"), sr.length, sr.map(u => `<article class="ocard"><div class="row" style="justify-content:space-between;align-items:center"><div><b dir="auto">${esc(u.name)}</b><div class="note">${esc(u.uni ? tr(u.uni) : "")} · ${fmtTime(u.stageReq.at)}</div></div><span class="pill p-pending">${tr("Stage {0}", u.stage || 1)} → ${tr("Stage {0}", u.stageReq.to)}</span></div>
      <div class="row" style="margin:10px 0"><span dir="ltr">📞 ${esc(u.stageReq.phone)}</span><a class="btn sm" href="tel:${esc(u.stageReq.phone.replace(/[^\d+]/g, ""))}">📞</a><a class="btn sm go" href="https://wa.me/${waNum(normPhone(u.stageReq.phone) || u.stageReq.phone)}" target="_blank" rel="noopener">💬</a></div>
      <div class="row"><button class="btn go" type="button" data-a="stok" data-v="${u.id}">${I.ok}${tr("OK")}</button><button class="btn no" type="button" data-a="stno" data-v="${u.id}">${tr("Reject")}</button></div></article>`).join(""))}
  ${sec(tr("Online orders"), od.length, od.map(t => orderCard(t, true)).join(""))}
  ${sec(tr("Posts"), ps.length, ps.map(p => `<article class="post"><div>${roomP(p)} <b dir="auto">${esc(p.author)}</b> <span class="muted">· ${fmtTime(p.at)}${p.reports ? ` · ⚑ ${p.reports}` : ""}</span></div><p class="txt" dir="auto">${esc(p.text)}</p>
      <div class="row">${p.status === "pending" ? `<button class="btn go sm" type="button" data-a="pset" data-v="${p.id}|approved">${tr("OK")}</button>` : `<button class="btn sm" type="button" data-a="pkeep" data-v="${p.id}">${tr("Keep")}</button>`}<button class="btn no sm" type="button" data-a="pset" data-v="${p.id}|hidden">${tr("Hide")}</button></div></article>`).join(""))}
  ${sec(tr("Comments"), cm.length, cm.map(([p, c]) => `<article class="post"><div class="note" dir="auto">↳ ${esc(p.text.slice(0, 70))}${p.text.length > 70 ? "…" : ""}</div><div><b dir="auto">${esc(c.author)}</b></div><p class="txt" dir="auto">${esc(c.text)}</p>
      <div class="row"><button class="btn go sm" type="button" data-a="cset" data-v="${p.id}|${c.id}|approved">${tr("OK")}</button><button class="btn no sm" type="button" data-a="cset" data-v="${p.id}|${c.id}|hidden">${tr("Hide")}</button></div></article>`).join(""))}
  ${owner ? `<div class="ow-team">${dTeam()}</div>` : ""}
  ${live.length ? `<section class="sec"><h2 class="h2">${tr("Live posts")}</h2><div class="stack">${live.map(p => `<article class="post"><div>${roomP(p)} <b dir="auto">${esc(p.author)}</b> <button class="btn no sm" type="button" data-a="pset" data-v="${p.id}|hidden" style="float:inline-end">${tr("Hide")}</button></div><p class="txt" dir="auto">${esc(p.text)}</p>
      ${(p.comments || []).filter(c => c.status === "approved" || !c.status).map(c => `<div class="cmt row" style="justify-content:space-between;flex-wrap:nowrap"><span><b dir="auto">${esc(c.author)}</b>${vxb(c)}: <span dir="auto">${esc(c.text)}</span></span><button class="btn no sm" type="button" data-a="cset" data-v="${p.id}|${c.id}|hidden">${tr("Hide")}</button></div>`).join("")}</article>`).join("")}</div></section>` : ""}`;
}

/* Owner: Data */
function period() {
  const n = new Date(), m = som();
  return {month:[m, addMonths(m, 1)], last:[addMonths(m, -1), m], year:[new Date(n.getFullYear(), 0, 1), new Date(n.getFullYear() + 1, 0, 1)]}[U.per];
}
const reps = () => D.users.filter(u => u.role === "rep");
function vData() {
  const tabs = [["over", tr("Overview")], ["spend", tr("Spends")], ["team", tr("People")]];
  return `${head(tr("Data"))}<div class="chips" data-keep="dtab" style="margin-bottom:14px">${tabs.map(([k, l]) => `<button class="chip" type="button" data-a="dtab" data-v="${k}" aria-pressed="${U.dtab === k}">${l}</button>`).join("")}</div>
  ${({over:dOver, spend:dSpend, team:dTeam}[U.dtab] || dOver)()}`;
}
function dOver() {
  const [f, t] = period(), F = f.getTime(), T = t.getTime(), a = stats(F, T);
  const byMonth = U.per === "year", slots = [];
  if (byMonth) for (let d = new Date(f); d < t; d = addMonths(d, 1)) slots.push([d, addMonths(d, 1), d.toLocaleDateString("en-GB", {month:"short"})]);
  else for (let d = new Date(f); d < t; d = addDays(d, 1)) slots.push([d, addDays(d, 1), String(d.getDate())]);
  const sl = slots.map(([x, y, l]) => ({l, ...stats(x.getTime(), y.getTime())}));
  const mx = Math.max(1, ...sl.map(x => x.sales)), cols = `grid-template-columns:repeat(${sl.length},minmax(0,1fr))`;
  const months = Math.max(1, Math.round((T - F) / (30.4 * 864e5)));
  return `${seg("per", U.per, [["month", tr("This month")], ["last", tr("Last month")], ["year", tr("This year")]])}
  <div class="big" style="margin-top:14px">
    ${fig(tr("Net profit"), a.net, "hero" + (a.net < 0 ? " neg" : ""))}${fig(tr("Sales"), a.sales)}${fig(tr("Profit"), a.gross)}${fig(tr("Spends"), a.exp, "red")}
  </div>
  <p class="note" style="margin:-6px 0 14px">${tr("Net profit = profit − spends")}</p>
  <section class="panel" style="margin-bottom:14px"><div class="key"><span><i style="background:var(--blue)"></i>${tr("Sales")}</span><span><i style="background:var(--green)"></i>${tr("Profit")}</span></div>
    <div class="bars" dir="ltr" style="${cols}">${sl.map((x, i) => `<div class="bar"><i class="s" style="height:${x.sales / mx * 100}%;animation-delay:${i * 15}ms"></i><i class="p" style="height:${Math.max(0, x.gross) / mx * 100}%;animation-delay:${i * 15 + 60}ms"></i></div>`).join("")}</div>
    <div class="bl" dir="ltr" style="${cols}">${sl.map((x, i) => `<span>${byMonth || i % 3 === 0 ? x.l : ""}</span>`).join("")}</div></section>
  ${ME.role === "family" ? "" : `<h2 class="h2">${tr("Reps")}</h2>`}<div class="reps">${reps().filter(u => u.on).map(u => [u, stats(F, T, x => x.by === u.id && x.channel === "rep").sales]).sort((a, b) => b[1] - a[1]).map(([u, s], i) => { return `<button class="repcard rep" type="button" data-a="uedit" data-v="${u.id}">${ring(s, u.target * months)}<div style="flex:1"><b>${s ? (["🥇","🥈","🥉"][i] || "") + " " : ""}${esc(u.name)}</b><div dir="ltr" class="b" style="text-align:start">${moneyT(s)}</div><div class="note">${u.target ? `${tr("Target")}: <span dir="ltr">${num(u.target * months)}</span>` : tr("No target yet")}</div></div></button>`; }).join("") || `<p class="muted">${tr("Nothing yet")}</p>`}</div>`;
}
function dSpend(mm) {
  const months = [0, 1, 2].map(i => addMonths(som(), -i));
  const m = months[U.em] || months[0], pr = mm ? period() : null, f = mm ? pr[0].getTime() : m.getTime(), t = mm ? pr[1].getTime() : addMonths(m, 1).getTime();   // on the Money page, spends follow the period chosen at the top
  const list = D.expenses.filter(e => e.at >= f && e.at < t).sort((a, b) => b.at - a.at);
  const tot = list.reduce((s, e) => s + e.amount, 0);
  return `${mm ? "" : `<div class="row" style="justify-content:space-between;margin-bottom:12px">${seg("em", U.em, months.map((x, i) => [i, fmtMonth(x)]))}<button class="btn pri" type="button" data-a="expedit" data-v="">${I.plus}${tr("Add spend")}</button></div>`}
  ${mm ? "" : `<div class="big">${fig(tr("Total"), tot, "red")}</div>`}
  ${list.length ? `<div class="list">${list.map(e => `<button class="li" type="button" data-a="expedit" data-v="${e.id}"><span class="tb exp">−</span><div class="tx"><b>${tr(e.cat)}</b><span class="note">${fmtDate(e.at)}${e.note ? " · " + esc(e.note) : ""}</span></div><b class="dn" dir="ltr">${num(e.amount)}</b></button>`).join("")}</div>` : empty(tr("Nothing yet"))}`;
}
function expDlg(id) {
  const e = id ? D.expenses.find(x => x.id === id) : {id:"", at:Date.now(), cat:EXP_CATS[0], amount:"", note:""};
  const d = new Date(e.at), dv = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  openDlg(`<form class="dlg" id="expF" data-id="${e.id}">${dhead(tr("Spend"))}<div class="in">
    <label class="f">${tr("Amount")} (IQD)<input type="number" inputmode="numeric" name="amount" value="${e.amount}" min="0" step="1000"></label>
    <label class="f">${tr("Type")}<select name="cat">${EXP_CATS.map(c => `<option value="${c}" ${c === e.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <label class="f">${tr("Date")}<input type="date" name="date" value="${dv}"></label>
    <label class="f">${tr("Note")}<input type="text" name="note" value="${esc(e.note)}" dir="auto"></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-a="expdel" data-v="${id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="expsave">${tr("Save")}</button></footer></form>`);
}
/* Birthdays: who has a birthday today and soon (owner sends a gift or invites them to the store) */
function bdayInfo(u) {
  if (!u.bday) return null; const [y, m, d] = u.bday.split("-").map(Number); if (!m || !d) return null;
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let nx = new Date(now.getFullYear(), m - 1, d); if (nx < t0) nx = new Date(now.getFullYear() + 1, m - 1, d);
  return {days:Math.round((nx - t0) / 864e5), age:nx.getFullYear() - y, d, m};
}
const bdayList = (n = 30) => D.users.filter(u => !u.demo && u.on !== false && (u.role === "doctor" || u.role === "student")).map(u => [u, bdayInfo(u)]).filter(x => x[1] && x[1].days <= n).sort((a, b) => a[1].days - b[1].days);
const uface = u => u.hero ? `<span class="tb user hav">${heroSVG({...hdef(), ...u.hero, role:u.role, sex:u.sex || "m", col:u.col || "blue"}, {mini:true})}</span>` : `<span class="tb user">${esc(initials(u.name))}</span>`;
function bdayMsg(u) {
  const nm = (u.role === "doctor" ? tr("Dr.") + " " : "") + u.name.split(" ")[0];
  return tr("Happy birthday {0}! 🎂 Vertex Dental Supply has a gift for you. Come to our store to get it, we are waiting for you 💙", nm);
}
function bdayRow([u, b]) {
  const ph = (u.phone || "").replace(/\s/g, ""), when = b.days === 0 ? `<span class="pill p-pending">🎂 ${tr("Today!")}</span>` : b.days === 1 ? `<span class="pill p-approved">${tr("Tomorrow")}</span>` : `<span class="note">${tr("In {0} days", b.days)}</span>`;
  return `<div class="li bday${b.days === 0 ? " now" : ""}">${uface(u)}<div class="tx"><b>${esc(u.name)}</b><span class="note"><span dir="ltr">${b.d} / ${b.m}</span> · ${tr("Turns {0}", b.age)}${u.city ? " · " + tr(u.city) : ""}</span></div>${when}
    ${ph ? `<a class="btn sm go" href="https://wa.me/${waNum(ph)}?text=${encodeURIComponent(bdayMsg(u))}" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a><a class="btn sm" href="tel:${ph}" aria-label="${tr("Call")}">📞</a>` : ""}</div>`;
}
function bdaySec() {
  const L = bdayList(30);
  return `<h2 class="h2">🎂 ${tr("Birthdays")} · ${tr("next 30 days")}</h2>${L.length ? `<div class="list" style="margin-bottom:18px">${L.map(bdayRow).join("")}</div>` : `<p class="muted" style="margin-bottom:18px">${tr("No birthdays in the next 30 days.")}</p>`}`;
}
function bdayBanner() {
  const L = bdayList(1); if (!L.length) return "";
  const t = L.filter(x => x[1].days === 0), m = L.filter(x => x[1].days === 1);
  return `<a class="banner bdban" href="#o/ok" data-a="aptab" data-v="people">🎂 <span>${t.length ? tr("Today is the birthday of {0}.", t.map(x => esc(x[0].name)).join("، ")) : ""} ${m.length ? tr("Tomorrow: {0}.", m.map(x => esc(x[0].name)).join("، ")) : ""} <b>${tr("Send a gift")} →</b></span></a>`;
}
function dTeam() {
  const q = (U.pq || "").trim().toLowerCase();
  const hit = u => !q || (u.name + " " + u.email + " " + (u.phone || "")).toLowerCase().includes(q);
  const tag = u => tag0(u), tag0 = u => u.role === "washer" ? `<span class="pill p-done">🚗 ${tr("Car wash worker")}</span>` : u.role === "family" ? `<span class="pill p-approved">${tr("Family")}</span>` : u.role === "rep" ? `<span class="pill p-done">${tr("Rep")}</span>` : u.role === "admin" ? `<span class="pill p-approved">${tr("Admin")}</span>` : u.role === "owner" ? `<span class="pill p-pending">${tr("Owner")}</span>` : `<span class="note">${u.role === "student" ? tr("Student") + " " + u.stage : tr("Doctor")}</span>`;
  const row = u => `<button class="li" type="button" data-a="uedit" data-v="${u.id}">${uface(u)}<div class="tx"><b>${esc(u.name)} ${u.on ? "" : `<span class="pill p-off">${tr("Off")}</span>`}</b><span class="note" dir="ltr" style="unicode-bidi:plaintext">${esc(u.email)}</span></div>${tag(u)}</button>`;
  const ppl = D.users.filter(u => !u.demo && hit(u));
  const team = ppl.filter(u => ["owner", "admin", "rep", "family", "washer"].includes(u.role)), cust = ppl.filter(u => u.role === "doctor" || u.role === "student").slice().reverse();
  return `<p class="note" style="margin:-4px 0 12px">${tr("Everyone who made an account. Tap a person to make them Admin or Rep.")}</p>
  ${bdaySec()}
  <input type="search" data-i="pq" value="${esc(U.pq || "")}" placeholder="${tr("Search")}" style="margin-bottom:14px">
  <h2 class="h2">${tr("Team")} · ${team.length}</h2><div class="list" style="margin-bottom:18px">${team.map(row).join("")}</div>
  <h2 class="h2">${tr("Customers")} · ${cust.length}</h2>${cust.length ? `<div class="list">${cust.slice(0, 200).map(row).join("")}</div>` : `<p class="muted">${tr("Nothing yet")}</p>`}`;
}
const PERMS = [["rc", "🧾 Sell (new sale, my receipts)"], ["cat", "📚 Catalogue"], ["map", "🗺️ Survey (clinics on the map)"], ["sem", "🎓 Smart Start (course buyers and money)"], ["posts", "💬 Approve and remove posts"], ["money", "💰 See money (profit, sales, spends)"], ["spend", "➖ Add spends"], ["xd", "🚗 Car wash money (see only)"]];
let UD = null;   // the person being edited
function userDlg(id) {
  if (id) { const u = user(id); if (!u) return; UD = {...u, perms:permsOf(u)}; }
  const u = UD, me = u.role === "owner";
  const types = [["doctor", tr("Doctor")], ["student", tr("Student")], ["admin", tr("Admin")], ["rep", tr("Rep")], ["family", tr("Family")], ["washer", "🚗 " + tr("Car wash worker")]];
  openDlg(`<form class="dlg" id="userF" data-id="${u.id}">${dhead(esc(u.name))}<div class="in">
    <p class="muted"><span dir="ltr">${esc(u.email)}</span>${u.phone ? ` · <span dir="ltr">${esc(u.phone)}</span>` : ""}</p>
    ${u.hero || u.bday || u.city ? `<div class="uinfo">${u.hero ? `<div class="uhero">${heroSVG({...hdef(), ...u.hero, role:u.role, sex:u.sex || "m", col:u.col || "blue"})}</div>` : ""}<div class="ugrid">
      ${u.sex ? `<span>${tr(u.sex === "f" ? "Woman" : "Man")}</span>` : ""}
      ${u.bday ? `<span>🎂 <span dir="ltr">${u.bday.split("-").reverse().join("/")}</span> · ${tr("Turns {0}", bdayInfo(u).age)} · ${bdayInfo(u).days === 0 ? tr("Today!") : tr("In {0} days", bdayInfo(u).days)}</span>` : ""}
      ${u.city ? `<span>📍 ${tr(u.city)}</span>` : ""}${u.uni ? `<span>🎓 ${tr(u.uni)}</span>` : ""}${u.clinic ? `<span>🏥 ${esc(u.clinic)}${u.area ? " · " + esc(u.area) : ""}</span>` : ""}
      ${u.col ? `<span>🎨 <i class="ucol" style="background:${hcolor(u.col)}"></i></span>` : ""}</div></div>` : ""}
    ${me ? "" : `<div><div class="lbl">${tr("Type")}</div><div class="chips" role="group" style="flex-wrap:wrap">${types.map(([k, l]) => `<button class="chip" type="button" data-a="utype" data-v="${k}" aria-pressed="${u.role === k}">${l}</button>`).join("")}</div></div>`}
    ${u.role === "student" ? `<label class="f">${tr("Stage")}<select name="stage">${STAGES.map(x => `<option value="${x}" ${u.stage === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>` : ""}
    ${u.role === "admin" || u.role === "rep" ? `<div><div class="lbl">${tr("What can they do?")}</div>${PERMS.map(([k, l]) => `<label class="ck"><input type="checkbox" data-i="uperm" data-k="${k}" ${u.perms.includes(k) ? "checked" : ""}> ${tr(l)}</label>`).join("")}<label class="ck"><input type="checkbox" name="sell" ${u.seller ? "checked" : ""}> 🎟️ ${tr("Sell the Smart Start course (register people)")}</label><p class="note">${tr("Only what you tick. Their receipts always wait for your OK.")}</p></div>` : ""}
    ${u.role === "washer" ? `<p class="note">${tr("Sees only the car wash: washes, tasks, spends and how to wash.")}</p><label class="f">💵 ${tr("Worker share (%)")}<input type="number" inputmode="numeric" name="cut" value="${u.cut ?? 30}" min="0" max="100" step="1" dir="ltr"></label>` : ""}
    ${u.role === "family" ? `<p class="note">${tr("Family sees only the money summary: sales, profit, spends and XDust.")}</p>` : ""}
    ${u.role === "doctor" ? `<label class="ck"><input type="checkbox" name="spk" ${u.speaker ? "checked" : ""}> 🎤 ${tr("Speaker: sees his Smart Start money (20%)")}</label>` : ""}
    ${me || u.role === "admin" || u.role === "rep" ? "" : `<div class="lbl">${tr("What can they do?")}</div><label class="ck"><input type="checkbox" name="sell" ${u.seller ? "checked" : ""}> 🎟️ ${tr("Sell the Smart Start course (register people)")}</label><p class="note">${tr("They see only the people they registered.")}</p>`}
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(u.name)}"></label>
    <label class="f">${tr("Phone")}<input type="tel" name="phone" value="${esc(u.phone || "")}" dir="ltr"></label>
    ${u.role === "rep" ? `<label class="f">${tr("Monthly target")} (IQD)<input type="number" inputmode="numeric" name="target" value="${u.target || ""}" step="50000" min="0"></label>` : ""}
    ${me ? "" : `<label class="ck"><input type="checkbox" name="on" ${u.on ? "checked" : ""}> ${tr("Active")}</label>`}</div>
    <footer>${u.id !== (REAL || ME).id ? `<button class="btn no" type="button" data-a="udel" aria-label="${tr("Delete")}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="usave">${tr("Save")}</button></footer></form>`);
}

/* ---------- Survey: the dentists and clinics of Sulaymaniyah, zone by zone (team only: collection "team") ---------- */
const ZPOS = [[457,370],[333,480],[290,615],[247,465],[210,562],[104,465],[77,702],[181,834],[333,834],[425,605],[731,380],[591,615],[539,763],[680,667],[797,615],[425,964],[619,960],[813,845],[893,703],[783,1010],[925,906],[1053,792],[783,1112],[1046,990]];
const ZST = [["new", "🆕", "Not visited"], ["visit", "👋", "Visited"], ["cust", "✅", "Customer"]];
const clinics = () => D.team.filter(x => x.k === "clinic");
const phones = s => (String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).match(/\+?\d[\d ]{6,}\d/g) || []).map(x => x.replace(/ /g, ""));
const waNum = p => p.startsWith("+") ? p.slice(1) : p.startsWith("0") ? "964" + p.slice(1) : p;
/* The team's survey of 13 zones (Dec 2026), put online once by the owner's phone */
const SURVEY2 = [[10, "کلینیکی پزیشکی دانی د ئاریان جمال سلیم", "دکتۆر ئاریان جمال سلیم", "شەمە تا ٤ شەمە لە ٢ بۆ ٧", "شەهیدانی زەرگەتەی کۆن، تەنیشت بازاری چوێسەی کۆن، بەرامبەر مزگەوتی موفتی", "07702055808 - 07501940098", ""], [10, "کلینکی د سامان جمال", "دکتۆر سامان جمال", "شەمە تا ٤ شەمە لە ٢ بۆ ٧", "زەرگەتەی تازە، پشت شاری جوان، نزیک مزگەوتی سلێمانی", "07707707060", ""], [10, "دکتۆر راژان کامل فتاح", "دکتۆر راژان کامل فتاح", "هەموو رۆژێک جگە لە هەینی لە ١ تا ٩", "نزیک مزگەوتی حاجی عوسمانی عەلاف", "07702378882 - 07503935234", ""], [10, "کلینکی پزیشکی تاج", "دکتۆر سانا ئامانج", "هەموو رۆژانێک جگە لە هەینی", "زەرگەتەی تازە، بەرامبەر تەلاری احمد علی حسن", "07705048899", ""], [10, "کلینکی دکتۆر بیلال النداوی", "دکتۆر بیلال عمران النداوی\nدکتۆر رەند ئاری عثمان\nدکتۆر محمد بهجد طیفور", "هەموو رۆژێک جگە لە ٥ شەمە و هەینی لە ٣-٧", "زەرگەتەی تازە، بەرامبەر مارکێتی احمد و محمد", "07711570945", ""], [10, "کلینیکی دکتۆر بەناز عبداللە سعید", "دکتۆر بەناز عبداللە سعید", "هەموو رۆژێک جگە لە جمعە لە ٢-٩", "زەرگەتەی تازە، بەرامبەر مزگەوتی حاجی عوسمانی عەلاف", "07501002894", ""], [10, "کلینکی دکتۆر ساسان سەردار حاجی", "دکتۆر ساسان سەردار حاجی\nدکتۆر ئەژین فەلاح احمد", "هەموو رۆژێک جگە لە جمعە لە ٢:٣٠-٨:٣٠", "زەرگەتەی تازە، بەرامبەر سەیدەلەی زەرگەتە", "07709750272", ""], [10, "کلینکی دانی MB", "دکتۆر محەمەد بەهادین\nدکتۆرە ستیکال میرزا", "هەموو رۆژانێک جگە لە ٥ شەمە و جومعە لە ٢-٨", "زەرگەتەی تازە، سەروو خەجێ خانم", "07701051959", ""], [10, "کلینکی دانی دکتۆر یاسر العزاوی", "دکتۆر یاسر العزاوی\nدکتۆرە دیە اسماعیل عمر\nدکتۆرە مینا سامان", "هەموو رۆژانێک جگە لە هەینی لە ٢-٨", "بەرامبەر شاری جوان - کتێبخانەکە", "", ""], [10, "سەنتەری بریتیش سمایل دیزاین", "د نەبەرد عسمان\nد ئەرین اسماعیل\nد محمد تەیب\nد محمد هەمەوەندی\nد رەوەند ئەنوەر", "", "بەرامبەر شاری جوان", "07721546363 - 07721549393", ""], [10, "دکتۆر کۆچیار رۆستەم", "دکتۆر کۆچیار رۆستەم", "هەموو رۆژانێک جگە لە ٥ شەمە و هەینی لە ٢-٨", "سەرەتای جادەی بەختیاری، بەرامبەر izone", "07703813636", ""], [10, "دکتۆر رەوا جمال عەبدوول", "دکتۆر رەوا جمال عەبدوول", "هەموو رۆژێک جگە لە هەینی لە ٢-٧", "بەختیاری، تەنیشت ئاسیا پەی", "07701453720 - 07703603344", ""], [10, "کلینیکی دکتۆرە تێشوو فەرەیدوون مەجید", "دکتۆرە تێشوو فەرەیدوون مەجید\nدکتۆرە تروسکە فەرەیدوون مەجید", "هەموو رۆژانێک جگە لە هەینی", "بەختیاری، بەرامبەر icenter", "07714521010", ""], [10, "Blnd dental clinic", "دکتۆر بلند فواد مجید", "", "بەختیاری، تەلاری مییر", "07716000036", ""], [10, "سەنتەری دانی د ئەژین دلشاد", "دکتۆر ئەژین دلشاد\nدکتۆرە لۆزان بەهادین", "هەموو رۆژێ لە ٢-٧", "بەختیاری، تەلاری بێشکان", "07727012323", ""], [12, "دکتۆر داستان رەحیم شوانی", "دکتۆر داستان رەحیم شوانی", "هەموو رۆژێ جگە لە جمعە ١-٧", "سەرەتای جادەی ریعایە، بەرامبەر تەلاری بانو", "07714163783", ""], [12, "کلینکی د رامیار رەحیم", "دکتۆر رامیار رەحیم\nدکتۆر ریاز محمد", "هەموو رۆژێک لە ١-٧", "ئاشتی، سەرو قەسابخانەی قوبادی", "07700925559 - 07704320176", ""], [12, "Dylan dental care", "دکتۆر دیلان عبدللە سعید", "هەموو رۆژێ جگە لە هەینی ٢-٧", "ئاشتی، تەلاری سەرکاژ", "07710715050", ""], [12, "کلینکی د حسین نائف", "د حسین نائف", "", "کۆتایی ئاشتی، تەلاری شەڤی", "07730991213", ""], [20, "کلینکی د ئەڤین نعمت ئەمین", "د ئەڤین نعمت ئەمین\nد چرا جمال هەورامی", "هەموو رۆژێک جگە لە هەینی، کاتی دەوام بە پێی نەخۆش ١-٧", "دوو سایدی گوڵی شار، خوار شوقە تازەکان", "07700909469", ""], [20, "کلینک و مختەبەری د ئارام", "د ئارام", "هەموو رۆژێک جگە لە ٥ شەمە و هەینی لە ١-٧", "بەرامبەر خەسەخانی شۆرشی دان", "07701043322 - 07707210909", ""], [20, "کلینیکی فلۆرێنت", "د بەیاد نەجات", "هەموو رۆژێ جگە لە ٥ شەمە و هەینی لە ١:٣٠-٧:٣٠", "دوو سایدی کانیبا، تەنیشت شیرینی شەهرام", "07707170808 - 07701080333", ""], [20, "کلینکی رۆژ دێنتال ستۆدیۆ", "دکتۆرە رۆژ محمد سالار", "هەموو رۆژێک جگە لە هەینی لە ١-٨", "دوو سایدی کانی با، فولکەی ٤، بەرامبەر شاری سپی", "07708636303", ""], [20, "کلینکی د رێبوار محمد", "د رێبوار محمد", "هەموو رۆژێک جگە لە هەینی، بە پێی نەخۆش", "دوو سایدی کانی با، فولکەی ٤، بەرامبەر شاری سپی", "07722393373", ""], [21, "دکتۆر محمد ئەقیل", "دکتۆر محمد ئەقیل", "هەموو رۆژانێ جگە لە هەینی لە ٢-٨", "دوو سایدی برایم احمد، بەرامبەر بەنزینخانەی ولات", "07705051817", ""], [21, "کلینکی پزیشکی پسپۆری دانی نەیچەر", "د بێستان رەحیم سەعید\nد نوسەیبە عبداالە محمود\nد بەنان سەروەر باجەلان\nد تەرزە\nد شڤان\nد ساوێن\nد ئەمیر\nد معرووف\nد ئامانج", "هەموو رۆژێک جگە لە هەینی لە ١ بۆ ١١", "دوو سایدی برایم احمد، سەرو بەنزینخانەی ولات", "07701030005 - 07501030005", "ئەم سەنتەرە ئەلێ مەسول تەلەبیەیان هەیە، دکتۆرەکان تەلەب ناکەن"], [21, "کلینکی پزیشکی دانی پەری", "دکتۆرە نەوا عەبدولواسع", "هەموو رۆژێ جگە لە هەینی لە ١ بۆ ١٢ی شەو", "ناو بازارەکەی برایم احمد", "07748146008 - 07501522732", ""], [21, "کلینکی د سانا ابوبکر", "د سانا ابوبکر", "هەموو رۆژێک لە ٢-١٠", "ناو بازارەکەی برایم احمد", "07723391010", ""], [22, "کلینکی ددانی د بەشدار زەند", "د بەشدار زەند", "هەموو رۆژێ جگە لە هەینی لە ٢-٨", "دوو سایدی گۆیژە سیتی، بەرامبەر گۆیژە سیتی دوو", "07705411234", ""], [18, "کلینکی سولی دێنت کلینک", "د بریار\nد شەناو محمد", "هەموو رۆژانێک جگە لە جمعە لە ٢-٩", "خەبات، سەروو شێخ لوقمان", "07731242121 - 07511242121", ""], [24, "کلینکی د سایە اسماعیل عثمان", "د سایە اسماعیل عثمان", "هەموو رۆژ جگە لە جمعە، بە پێی نەخۆش لە ١-٨", "فولکەی سێیەمی قڕگە (فولکەی مزگەوتی فەجر)، بەرامبەر دیلان سیتی", "07764491919", ""], [16, "پزیشکی ددان د ساکار یاسین احمد", "د ساکار یاسین احمد", "هەموو رۆژێک لە ١-١٠ جگە لە هەینی", "کۆتایی چوارچرا، نێوان چوارچرا و کەنەسورە", "07701460657", ""], [16, "کلینکی د یەحیا علی جبوری", "د یەحیا علی جبوری", "هەموو رۆژانێک جگە لە جومعە", "چوارچرا، نزیک کەنیسەکە", "07701927953", ""], [9, "کلینکی د هۆشیار تەها", "د هۆشیار تەها", "هەموو رۆژانی هەفتە، کاتی دیاری نەکراوە", "ئاوبارە، دوو سایدی محافز، سەرو دەرگای دەروازە سیتی ٢، نزیک مزگەوتی حاجی عوسمانی جاف", "07501552924", ""], [9, "سەنتەری ڤارۆ", "د دیدار ئەنوەر\nد شاد علی", "", "ئاوبارە، دوو سایدی محافز، بەرامبەر دەرگای دەروازە ١", "07740909060 - 07701572981", ""], [13, "Seria Dental Lab", "", "", "Rek sar jadaka, barambar Sham · tanisht rangalari Achita, nawawa", "", ""], [13, "Clinic Mamo", "Dr. Meer\nDr. Tebin", "", "Rek sar jadaka, barambar Sham · rukn kotaiiakai · bazari Sheikh Mhedin", "", ""], [13, "Pzishki ddan · Dr. Shang Yassin Hama", "Dr. Shang Yassin Hama", "", "Rek sar jadaka, barambar Sham · naw bazari Chwar Bakh", "", ""], [13, "Pzishki ddan · Dr. Hevin", "Dr. Hevin", "", "Rek sar jadaka, barambar Sham", "", ""], [13, "Clinic Dr. Ramadhan Sabr Rashid", "Dr. Ramadhan Sabr Rashid", "", "Rek sar jadaka, barambar Sham · nzik Dr. Gailan", "", ""], [13, "Clinic pzishki ddan · Dr. Gailan", "Dr. Gailan", "", "Rek sar jadaka, barambar Sham", "", ""], [13, "Clinic pzishki ddan · Dr. Luqman Mohammed Mustafa", "Dr. Luqman Mohammed Mustafa", "", "Rek sar jadaka, barambar Sham", "", ""], [13, "Clinic Dr. Sheelaz", "Dr. Sheelaz", "", "Rek sar jadaka, barambar Sham", "", ""], [13, "Majid Bag", "", "", "Rek sar jadaka, barambar Sham", "", "Nazanm esta daxrawa waktr haia yan na (maybe closed now)"]];
const SEEDONCE = {};   // try each one-time import only once per visit
/* Stock count of 19 Dec 2026 from the owner, put online once by the owner's phone.
   [name, category, qty, buy, sell]; 0 = not given yet (the owner fills it in later) */
const STOCK1 = [["Torch","Clinical",4,13500,16000],["Celluloid Band","Materials",4,5500,7000],["Face Mask - Black","Protection",16,1700,2500],["Face Mask - Blue","Protection",10,1700,2500],
  ["Cups","Disposables",36,1100,2000],["Nais Polish Burs","Clinical",1,18500,24000],["Nitrile Gloves - S Blue","Protection",2,4000,5500],["Nitrile Gloves - L Black","Protection",1,4000,5500],["Nitrile Gloves - L Blue","Protection",2,4000,5500],
  ["Inspire Gloves - L","Protection",1,16000,19000],["Inspire Gloves - S","Protection",3,16000,19000],["Inspire Gloves - M","Protection",3,16000,19000],["Endo Meter","Endodontics",2,2500,5000],["Lubricant","Materials",1,6000,9000],["NSK Pumice","Materials",2,39000,46000],
  ["Paper Points F1","Endodontics",2,7750,10000],["Paper Points F2","Endodontics",2,7750,10000],["Paper Points F3","Endodontics",2,7750,10000],["Paper Points F4","Endodontics",2,7750,10000],
  ["Patient Mirror","Clinical",4,0,0],["Normal Saline","Endodontics",10,900,1250],["Camphorphen Sol CMCP","Endodontics",1,12000,15000],["Topical Anesthetic Gel","Materials",1,4000,7700],
  ["EDTA Liquid 17% 250 ml","Endodontics",1,7500,10500],["Palfique Bond Refill (Tokuyama)","Materials",2,65000,70000],["Cal LC New","Materials",1,9500,11500],["Polish Paste Dentryx 2x2 g","Materials",1,18500,21000],
  ["Palfique Bond Refill - 2 Bottle System","Materials",1,110000,125000],["Hair Cap","Protection",4,3500,4000],["Alcohol","Disposables",12,3200,5000],["UA Bur","Clinical",6,375,500],["Bur Italy","Clinical",10,1900,3000],
  ["Sectional Band","Materials",1,24500,29000],["Eve","Clinical",1,0,0]];
function txClean1() {   // the owner asked on 21 Dec 2026: keep only the Done receipt, remove the cancelled/rejected test sales
  if (!isOwner() || REAL || !ON || SEEDONCE.c1) return; SEEDONCE.c1 = 1;
  (async () => { const db = FB.db, srv = {source:"server"};
    if ((await db.collection("team").doc("clean-tx1").get(srv)).exists) return;
    await db.collection("tx").get(srv); await new Promise(r => setTimeout(r, 1500));
    if (D.team.some(x => x.id === "clean-tx1")) return;
    const n0 = D.tx.length; D.tx = D.tx.filter(t => !(t.type === "sale" && (t.status === "cancelled" || t.status === "rejected")));
    D.team.push({id:"clean-tx1", k:"seed", at:Date.now()}); save(); render(); toast("🧹 " + (n0 - D.tx.length) + " ✓"); })().catch(e => console.warn("clean1", e));
}
function stockSeed2() {   // the owner's fixes of 19 Dec 2026, for phones that already ran the first import
  if (!isOwner() || REAL || !ON || SEEDONCE.k2) return; SEEDONCE.k2 = 1;
  (async () => { const db = FB.db, srv = {source:"server"};
    if (!(await db.collection("team").doc("seed-stock1").get(srv)).exists || (await db.collection("team").doc("seed-stock2").get(srv)).exists) return;
    await db.collection("products").get(srv); await db.collection("sec").get(srv); await new Promise(r => setTimeout(r, 1500));
    if (D.team.some(x => x.id === "seed-stock2") || !D.products.length) return;
    const by = n => D.products.find(x => x.name.trim().toLowerCase() === n.toLowerCase());
    for (const z of ["L", "S", "M"]) { const p = by("Inspire Gloves - " + z); if (p) { p.cost = 16000; p.price = 19000; if (p.stock > 0) p.on = true; } }
    const a = by("Alcohol"); if (a) { a.stock = 12; a.on = true; }
    const n = by("Nais"); if (n) n.name = "Nais Polish Burs";
    D.team.push({id:"seed-stock2", k:"seed", at:Date.now()}); save(); render(); toast("📦 ✓"); })().catch(e => console.warn("stock2", e));
}
function stockSeed1() {   // add the items (or update one with the same name), then hide every item with 0 in stock
  if (!isOwner() || REAL || !ON || SEEDONCE.k1) return; SEEDONCE.k1 = 1;
  (async () => { const db = FB.db, srv = {source:"server"};
    const mk = await db.collection("team").doc("seed-stock1").get(srv); if (mk.exists) return;
    await db.collection("products").get(srv); await db.collection("sec").get(srv);   // make sure items and buy prices are fresh from the server
    await new Promise(r => setTimeout(r, 1500));
    if (D.team.some(x => x.id === "seed-stock1") || !D.products.length) return; let add = 0, upd = 0, hid = 0;
    for (const [name, cat, qty, cost, price] of STOCK1) {
      let p = D.products.find(x => x.name.trim().toLowerCase() === name.toLowerCase());
      if (p) { upd++; p.stock = qty; if (cost) p.cost = cost; if (price) p.price = price; }
      else { add++; p = {id:newPid(), name, cat, price, cost, stock:qty, img:"img/logo.jpg", on:true, desc:""}; D.products.push(p); }
      if (!p.price) p.on = false;
    }
    for (const p of D.products) if (!(p.stock > 0) && p.on) { p.on = false; hid++; }
    D.team.push({id:"seed-stock1", k:"seed", at:Date.now()}); save(); render();
    toast(`📦 +${add} · ✎${upd} · ${tr("Hidden")} ${hid}`); })().catch(e => console.warn("stock", e));
}
function surveySeed() {   // the owner's first sample (zone 8), put online once
  if (!isOwner() || !TEAMREADY || SEEDONCE.s1 || D.team.some(x => x.k === "seed")) return; SEEDONCE.s1 = 1;
  setTimeout(() => { if (D.team.some(x => x.k === "seed")) return; const at = Date.now();
    D.team.push({id:"seed", k:"seed", at},
      {id:"cz8a", k:"clinic", zone:8, name:"کلینکی د کۆژیر نامیق محمد", docs:"د کۆژیر نامیق محمد\nد سینا عثمان عبداالە", hours:"هەموو رۆژانێکی هەفتە جگە لە هەینی، هەردوو د دائەنیشن لە ١-٩", addr:"دوو سایدی عوال", phone:"07748147357 - 07748147358", note:"", st:"new", by:ME.id, byName:ME.name, at:at + 1},
      {id:"cz8b", k:"clinic", zone:8, name:"د الاء عبدلقادر علی", docs:"د الاء عبدلقادر علی", hours:"هەموو رۆژانێکی هەفتە ١:٣٠-٩", addr:"بیدایەتی جادەی عەوال تەنیشت دۆدرمەی ئیتالیا", phone:"07704021197", note:"", st:"new", by:ME.id, byName:ME.name, at:at + 2});
    save(); render(); }, 0);
}
function surveySeed2() {
  if (!isOwner() || !TEAMREADY || SEEDONCE.s2 || D.team.some(x => x.k === "seed2")) return; SEEDONCE.s2 = 1;
  setTimeout(() => { if (D.team.some(x => x.k === "seed2")) return; const at = Date.now();
    D.team.push({id:"seed2", k:"seed", at});
    SURVEY2.forEach(([zone, name, docs, hours, addr, phone, note], i) => D.team.push({id:"s2-" + (i + 1), k:"clinic", zone, name, docs, hours, addr, phone, note, st:"visit", by:ME.id, byName:ME.name, at:at + i + 1}));
    for (const z of [11, 23]) D.team.push({id:"zn" + z, k:"znote", zone:z, text:"none", at});
    save(); render(); }, 0);
}
const zNone = n => D.team.some(x => x.k === "znote" && x.zone === n && x.text === "none");
function vSurvey() {
  surveySeed(); surveySeed2();
  const all = clinics(), z = +U.zone || 0, q = (U.zq || "").trim().toLowerCase();
  const cnt = n => all.filter(x => x.zone === n).length;
  const st = k => all.filter(x => (x.st || "new") === k).length;
  const marks = ZPOS.map(([x, y], i) => { const n = i + 1, c = cnt(n); return `<button class="zm${z === n ? " on" : ""}" type="button" data-a="zone" data-v="${n}" style="left:${x / 12.42}%;top:${y / 12.23}%" aria-label="${tr("Zone {0}", n)}">${c ? `<b>${c}</b>` : zNone(n) ? `<b class="z0">✓</b>` : ""}</button>`; }).join("");
  const list = q ? all.filter(x => [x.name, x.docs, x.phone, x.addr, x.note].join(" ").toLowerCase().includes(q)) : z ? all.filter(x => x.zone === z) : [];
  return `${head("🗺️ " + tr("Survey"))}<p class="note" style="margin:-8px 0 12px">${tr("Sulaymaniyah · dentists and clinics by zone")} · 🔒 ${tr("Team only")}</p>
  <div class="zst"><div><b dir="ltr">${all.length}</b><span>${tr("Clinics")}</span></div><div><b dir="ltr">${st("new")}</b><span>🆕 ${tr("Not visited")}</span></div><div><b dir="ltr">${st("visit")}</b><span>👋 ${tr("Visited")}</span></div><div><b dir="ltr">${st("cust")}</b><span>✅ ${tr("Customer")}</span></div></div>
  <div class="row" style="justify-content:space-between;align-items:center;margin:4px 0 8px"><span class="note">${tr("Tap a zone on the map")}</span><button class="btn" type="button" data-a="mz">${U.mz ? "➖ " + tr("Smaller") : "➕ " + tr("Bigger")}</button></div>
  <div class="smapw"><div class="smap" style="width:${U.mz ? 230 : 100}%"><img src="img/suly-zones.jpg" alt="${tr("Map of Sulaymaniyah zones")}" width="1242" height="1223">${marks}</div></div>
  <div class="zgrid">${ZPOS.map((_, i) => { const n = i + 1, c = cnt(n); return `<button class="chip" type="button" data-a="zone" data-v="${n}" aria-pressed="${z === n}">${n}${c ? ` <span class="pill">${c}</span>` : zNone(n) ? " ✓" : ""}</button>`; }).join("")}</div>
  <input type="search" data-i="zq" value="${esc(U.zq || "")}" placeholder="🔎 ${tr("Search name, doctor or phone…")}" dir="auto" style="margin:10px 0 12px" aria-label="${tr("Search")}">
  ${z || q ? `<div class="row" id="zlist" style="justify-content:space-between;align-items:center;margin-bottom:10px;scroll-margin-top:80px"><h2 class="h2" style="margin:0">${q ? tr("Search") : tr("Zone {0}", z)} · ${list.length}</h2>${z && !q ? `<button class="btn pri" type="button" data-a="cladd">${I.plus}${tr("Add clinic")}</button>` : ""}</div>
  ${z && !q && zNone(z) ? `<section class="panel" style="margin-bottom:10px">✓ ${tr("Checked: no dentists in this zone.")}</section>` : ""}
  ${list.length ? list.map(clCard).join("") : zNone(z) && !q ? "" : empty(tr("No clinics yet"), z && !q ? tr("Tap “Add clinic” to write the first one.") : "")}` : ""}`;
}
function clCard(x) {
  const s = ZST.find(t => t[0] === (x.st || "new")) || ZST[0];
  return `<section class="panel ccard"><div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><div><b class="cname" dir="auto">${esc(x.name)}</b><div class="note">${tr("Zone {0}", x.zone)} · ${s[1]} ${tr(s[2])}</div></div><button class="btn" type="button" data-a="cledit" data-v="${x.id}">✎</button></div>
  ${x.docs ? `<p class="cl" dir="auto">🦷 ${esc(x.docs).replace(/\n/g, "<br>🦷 ")}</p>` : ""}
  ${x.hours ? `<p class="cl" dir="auto">🕒 ${esc(x.hours)}</p>` : ""}
  ${x.addr ? `<p class="cl" dir="auto">📍 ${esc(x.addr)}</p>` : ""}
  ${x.note ? `<p class="cl" dir="auto">📝 ${esc(x.note)}</p>` : ""}
  ${phones(x.phone).length ? `<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${phones(x.phone).map(p => `<a class="btn" href="tel:${p}" dir="ltr">📞 ${p}</a><a class="btn go" href="https://wa.me/${waNum(p)}" target="_blank" rel="noopener" aria-label="WhatsApp ${p}">WhatsApp</a>`).join("")}</div>` : ""}
  ${(x.visits || []).length ? `<p class="note" style="margin:8px 0 0">👋 ${tr("Last visit: {0}", fmtDate(x.visits[x.visits.length - 1].at) + " · " + esc(x.visits[x.visits.length - 1].name || ""))}</p>` : ""}
  <div class="row" style="justify-content:space-between;align-items:center;margin-top:8px"><span class="note">${tr("By {0}", esc(x.byName || ""))} · ${fmtDate(x.up || x.at)}</span><button class="btn sm" type="button" data-a="clvisit" data-v="${x.id}">👋 ${tr("Visited today")}</button></div></section>`;
}
let CL = null;
function clDlg(id) {
  if (id !== undefined) { const x = id ? clinics().find(y => y.id === id) : null; CL = x ? clone(x) : {id:"", k:"clinic", zone:+U.zone || 1, name:"", docs:"", hours:"", addr:"", phone:"", note:"", st:"new"}; }
  const f = (k, l, t = "text") => `<label class="f">${l}${t === "area" ? `<textarea data-i="cl" data-k="${k}" rows="3" dir="auto">${esc(CL[k] || "")}</textarea>` : `<input type="${t}" data-i="cl" data-k="${k}" value="${esc(CL[k] || "")}" dir="auto">`}</label>`;
  openDlg(`<form class="dlg" id="clF">${dhead(CL.id ? tr("Edit clinic") : tr("Add clinic"))}<div class="in">
    <label class="f">${tr("Zone")}<select data-i="cl" data-k="zone">${ZPOS.map((_, i) => `<option value="${i + 1}" ${CL.zone === i + 1 ? "selected" : ""}>${tr("Zone {0}", i + 1)}</option>`).join("")}</select></label>
    ${f("name", tr("Clinic name"))}${f("docs", tr("Doctors (one on each line)"), "area")}${f("hours", tr("Days and hours"))}${f("addr", tr("Address"))}${f("phone", tr("Phone numbers"), "tel")}
    <div class="f">${tr("Status")}<div class="chips" style="flex-wrap:wrap;padding-bottom:0">${ZST.map(([k, ic, l]) => `<button class="chip" type="button" data-a="clst" data-v="${k}" aria-pressed="${(CL.st || "new") === k}">${ic} ${tr(l)}</button>`).join("")}</div></div>
    ${f("note", tr("Note"), "area")}</div>
    <footer>${CL.id && isOwner() ? `<button class="btn no" type="button" data-a="cldel" data-v="${CL.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="clsave">${tr("Save")}</button></footer></form>`);
}
/* Ghost look: one quiet photo for each part of the app, faded in smoothly */
const BGS = {"x/wash":"city", "f/home":"stock", shop:"tools", home:"tools", courses:"tools", stage:"tools", community:"city", orders:"stock", "x/map":"city", "o/stock":"stock", "o/buy":"stock", "r/cat":"tools", "a/cat":"tools"};
let BGNOW = "";
function pageBg(r) {
  const key = r.k === "auth" ? "clinic" : BGS[r.p] || "clinic";
  document.documentElement.classList.toggle("wolfp", r.k === "work" && r.p === "o/wolf");
  if (key === BGNOW) return; BGNOW = key;
  const l = document.querySelectorAll("#bg .bgph"); if (l.length < 2) return;
  const [on, off] = l[0].classList.contains("on") ? [l[1], l[0]] : [l[0], l[1]];
  const img = new Image(); img.onload = () => { if (BGNOW !== key) return; on.style.backgroundImage = `url(img/bg-${key}.jpg?v=3)`; on.classList.add("on"); off.classList.remove("on"); }; img.src = `img/bg-${key}.jpg?v=3`;
}
/* The Wolf: the night scene, music and sounds (made in the browser, no sound files) */
const WS = {ctx:null, music:null, timer:0, on:localStorage.getItem("wolfSound") === "1"};
function wsCtx() { if (!WS.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; WS.ctx = new C(); } if (WS.ctx.state === "suspended") WS.ctx.resume(); return WS.ctx; }
function wsEcho(c, dest) { const d = c.createDelay(1), fb = c.createGain(), wet = c.createGain(); d.delayTime.value = .38; fb.gain.value = .38; wet.gain.value = .5; d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(dest); return d; }
function musicStart() {
  const c = wsCtx(); if (!c || WS.music) return;
  const out = c.createGain(); out.gain.value = 0; out.gain.setTargetAtTime(.5, c.currentTime, 1.2); out.connect(c.destination);
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.connect(out);
  const echo = wsEcho(c, out);
  const CH = [[110, 130.8, 164.8], [87.3, 110, 130.8], [73.4, 87.3, 110], [82.4, 98, 123.5]];   // Am F Dm Em
  const osc = []; for (let i = 0; i < 3; i++) for (const det of [-4, 4]) { const o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.detune.value = det; o.frequency.value = CH[0][i]; g.gain.value = .07; o.connect(g); g.connect(lp); o.start(); osc.push([o, i]); }
  const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), dat = buf.getChannelData(0); for (let i = 0; i < len; i++) dat[i] = Math.random() * 2 - 1;
  const wind = c.createBufferSource(); wind.buffer = buf; wind.loop = true; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 420; bp.Q.value = .8; const wg = c.createGain(); wg.gain.value = .05;
  const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .08; lg.gain.value = 220; lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
  wind.connect(bp); bp.connect(wg); wg.connect(out); wind.start();
  const BELL = [440, 523.3, 587.3, 659.3, 784, 880]; let step = 0;
  WS.timer = setInterval(() => {
    const t = c.currentTime; step++;
    if (step % 4 === 0) { const ch = CH[(step / 4) % CH.length]; for (const [o, i] of osc) o.frequency.setTargetAtTime(ch[i], t, .8); }
    if (Math.random() < .7) { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = BELL[Math.floor(Math.random() * BELL.length)]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 2.2); o.connect(g); g.connect(out); g.connect(echo); o.start(t); o.stop(t + 2.3); }
  }, 1600);
  WS.music = {out, stop:() => { out.gain.setTargetAtTime(0, c.currentTime, .4); setTimeout(() => { osc.forEach(([o]) => o.stop()); wind.stop(); lfo.stop(); out.disconnect(); }, 1500); }};
}
function musicStop() { clearInterval(WS.timer); if (WS.music) { WS.music.stop(); WS.music = null; } }
function howl() {
  const c = wsCtx(); const bg = $("#wolfbg"); if (bg) { bg.classList.remove("howl"); void bg.offsetWidth; bg.classList.add("howl"); setTimeout(() => bg.classList.remove("howl"), 3100); }
  if (!c) return; const t = c.currentTime, out = c.createGain(); out.gain.value = .9; out.connect(c.destination); const echo = wsEcho(c, out);
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2.5; const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .5); g.gain.setValueAtTime(.35, t + 2.1); g.gain.linearRampToValueAtTime(0, t + 3);
  f.connect(g); g.connect(out); g.connect(echo);
  const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.5; vg.gain.value = 9; vib.connect(vg); vib.start(t); vib.stop(t + 3.1);
  for (const [type, mul, vol] of [["sawtooth", 1, .35], ["sine", 1, .8], ["sine", 2, .15]]) {
    const o = c.createOscillator(), og = c.createGain(); o.type = type; og.gain.value = vol;
    o.frequency.setValueAtTime(320 * mul, t); o.frequency.linearRampToValueAtTime(520 * mul, t + .6); o.frequency.linearRampToValueAtTime(600 * mul, t + 1.7); o.frequency.linearRampToValueAtTime(430 * mul, t + 3);
    vg.connect(o.frequency); o.connect(og); og.connect(f); o.start(t); o.stop(t + 3.1);
  }
  f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(1100, t + 1.5); f.frequency.linearRampToValueAtTime(700, t + 3);
}
function chime(up = true) {
  if (!WS.on) return; const c = wsCtx(); if (!c) return; const t = c.currentTime;
  (up ? [659.3, 987.8] : [493.9]).forEach((fr, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = fr; g.gain.setValueAtTime(0, t + i * .09); g.gain.linearRampToValueAtTime(.18, t + i * .09 + .01); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .6); o.connect(g); g.connect(c.destination); o.start(t + i * .09); o.stop(t + i * .09 + .7); });
}
function wolfScene(on) {
  document.body.classList.toggle("wolfpage", on);
  const st = $("#wstars"); if (on && st && !st.childElementCount) st.innerHTML = Array.from({length:40}, () => `<circle cx="${(Math.random() * 400).toFixed(1)}" cy="${(Math.random() * 300).toFixed(1)}" r="${(Math.random() * 1.3 + .3).toFixed(2)}" fill="#fff" style="animation-delay:${(Math.random() * 3).toFixed(2)}s;animation-duration:${(2 + Math.random() * 3).toFixed(1)}s"/>`).join("");
  if (!on) musicStop();
  else if (WS.on && !WS.music) { const go = () => { document.removeEventListener("pointerdown", go, true); if (WS.on && document.body.classList.contains("wolfpage")) musicStart(); }; document.addEventListener("pointerdown", go, true); }
}
/* ---------- The Wolf: the owner's private to-do list and money ---------- */
const WIN = ["Salary", "Business", "Gift", "Other"], WOUT = ["Food", "Transport", "Home", "Family", "Health", "Shopping", "Bills", "Other"];
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function vWolf() {
  // Simple to-do list (26 Dec 2026): js/wolf.js. Old Wolf data is kept but not shown.
  return wlView();
}
/* The Wolf: Religion. One doc a day (k:"rel", t: ticks, rk: night rakah, du: dua minutes); extras k:"relx"; settings k:"relset". */
const SUNNAH = ["Say Bismillah before you eat, and eat with your right hand.", "Use the miswak before you pray.", "Smile at people. A smile is charity.", "Say Salam first to everyone you meet.", "Read Ayat al-Kursi after every fard prayer.",
  "After each prayer say SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34.", "Sleep on your right side and say the sleeping dua.", "Read Surah al-Mulk before you sleep.", "Make wudu before you sleep.", "Drink sitting down, in 3 sips, with Bismillah.",
  "Enter the mosque with your right foot and say the dua.", "Pray 2 rakah when you enter the mosque, before you sit.", "Say the morning adhkar after Fajr.", "Say the evening adhkar after Asr.", "Say SubhanAllahi wa bihamdihi 100 times.",
  "Say Astaghfirullah 100 times today.", "Send salawat on the Prophet ﷺ 10 times in the morning and 10 in the evening.", "Call or visit a relative today.", "Give a small sadaqah today, even a little.", "Pray 2 rakah of Duha.",
  "Repeat after the adhan, then say the dua after it.", "Make dua between the adhan and the iqamah.", "Read the last 2 ayat of Surah al-Baqarah tonight.", "Put on your right shoe first, and take off the left first.", "Say Alhamdulillah when you sneeze.",
  "Move something harmful out of the road.", "After wudu, pray 2 rakah.", "When you leave home say: Bismillah, tawakkaltu 'ala Allah.", "Visit or call a sick person.", "Say La ilaha illa Allah 100 times."];
const RELP = [["fajr", "Fajr", [["b", "2 before"]]], ["dhuhr", "Dhuhr", [["b", "4 before"], ["a", "2 after"]]], ["asr", "Asr", []], ["maghrib", "Maghrib", [["a", "2 after"]]], ["isha", "Isha", [["a", "2 after"]]]];
const RELIDEA = [["📖", "Read 1 page of Quran"], ["🌅", "Morning adhkar"], ["🌇", "Evening adhkar"], ["☀️", "Duha prayer (2 rakah)"], ["🔁", "Astaghfirullah 100 times"], ["💝", "Sadaqah, even a little"], ["❤️", "Be kind to my parents today"], ["🌙", "Surah al-Mulk before sleep"]];
const relDoc = k => D.wolf.find(x => x.k === "rel" && x.day === k);
function relGet(k) { let d = relDoc(k); if (!d) { d = {id:"rel-" + k, k:"rel", day:k, t:{}, rk:0, du:0, at:Date.now()}; D.wolf.push(d); } d.t = d.t || {}; return d; }
const relSet = () => D.wolf.find(x => x.k === "relset") || {years:15, done0:0};
const relX = () => D.wolf.filter(x => x.k === "relx");
const sunnahOf = k => SUNNAH[Math.floor(fromKey(k).getTime() / 864e5) % SUNNAH.length];
function relItems(k) {
  const d = relDoc(k) || {t:{}, rk:0, du:0}, t = d.t || {}, it = [];
  for (const [p, , ss] of RELP) { it.push(t[p + "_m"]); ss.forEach(([s]) => it.push(t[p + "_" + s])); it.push(t[p + "_q"]); }
  it.push(t.witr, (d.rk || 0) >= 20, (d.du || 0) >= 60, t.sun); relX().forEach(x => it.push(t["x_" + x.id]));
  return [it.filter(Boolean).length, it.length];
}
function wRel() {
  const today = dayKey(), k = U.rd && U.rd <= today ? U.rd : today, d = relDoc(k) || {t:{}, rk:0, du:0}, t = d.t || {}, dt = fromKey(k);
  const prev = dayKey(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - 1, 12)), next = dayKey(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 1, 12));
  const [a, b] = relItems(k), S = relSet(), goal = Math.round(S.years * 365.25 * 5);
  const qd = (S.done0 || 0) + D.wolf.filter(x => x.k === "rel").reduce((s, x) => s + RELP.filter(([p]) => (x.t || {})[p + "_q"]).length, 0), left = Math.max(0, goal - qd);
  const tg = (key, label, cls = "") => `<button class="rlt ${cls}" type="button" data-a="rlt" data-v="${key}" aria-pressed="${!!t[key]}">${t[key] ? "✓ " : ""}${label}</button>`;
  return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><button class="btn" type="button" data-a="rday" data-v="${prev}" aria-label="${tr("Back")}">‹</button><b>${k === today ? tr("Today") + " · " : ""}${dayName(k)}</b><button class="btn" type="button" data-a="rday" data-v="${next}" ${next > today ? "disabled" : ""} aria-label="${tr("Next")}">›</button></div>
  <div class="rlhead"><div><b dir="ltr">${pct(a, b)}%</b><span>${tr("{0} of {1} done", a, b)}</span></div><div class="wbar"><i style="width:${pct(a, b)}%;background:#10b981"></i></div></div>
  <section class="rlc sun"><div class="rlk">🌟 ${tr("Today's sunnah")}</div><p>${esc(sunnahOf(k))}</p>${tg("sun", tr("I did it"))}</section>
  <section class="rlc"><div class="rlk">🕌 ${tr("5 prayers")}</div>${RELP.map(([p, name, ss]) => `<div class="rlp"><b>${tr(name)}</b><div class="rlts">${ss.filter(([s]) => s === "b").map(([s, l]) => tg(p + "_" + s, tr(l), "sn")).join("")}${tg(p + "_m", "🕌 " + tr("Mosque"), "ms")}${ss.filter(([s]) => s === "a").map(([s, l]) => tg(p + "_" + s, tr(l), "sn")).join("")}${tg(p + "_q", "🔁 " + tr("Qada"), "qd")}</div></div>`).join("")}</section>
  <section class="rlc"><div class="rlk">🌙 ${tr("Night prayer")} <small>${tr("goal")} 20+</small></div>
    <div class="rlcount"><button class="btn" type="button" data-a="rlnum" data-v="rk|-2">−2</button><b dir="ltr">${d.rk || 0}</b><span>${tr("rakah")}</span><button class="btn go" type="button" data-a="rlnum" data-v="rk|2">+2</button></div>
    <div class="wbar sm"><i style="width:${Math.min(100, (d.rk || 0) * 5)}%;background:#6366f1"></i></div>${tg("witr", tr("Witr"))}</section>
  <section class="rlc"><div class="rlk">🤲 ${tr("Duaa")} <small>${tr("goal")} 60+ ${tr("min")}</small></div>
    <div class="rlcount"><button class="btn" type="button" data-a="rlnum" data-v="du|-15">−15</button><b dir="ltr">${d.du || 0}</b><span>${tr("min")}</span><button class="btn go" type="button" data-a="rlnum" data-v="du|15">+15</button></div>
    <div class="wbar sm"><i style="width:${Math.min(100, Math.round((d.du || 0) / 60 * 100))}%;background:#f59e0b"></i></div></section>
  <section class="rlc"><div class="rlk">⭐ ${tr("My extras")}</div>${relX().map(x => `<div class="rlx">${tg("x_" + x.id, esc(x.icon || "⭐") + " " + esc(x.text))}<button class="x" type="button" data-a="rlxdel" data-v="${x.id}" aria-label="${tr("Remove")}">×</button></div>`).join("") || `<p class="note" style="margin:0">${tr("Add your own daily deeds below.")}</p>`}
    <form class="mxf" id="rlxF" style="margin-top:8px"><input type="text" name="t" maxlength="80" placeholder="＋ ${tr("Add")}" dir="auto" aria-label="${tr("Add")}" required></form>
    ${RELIDEA.filter(([, l]) => !relX().some(x => x.text === tr(l))).length ? `<p class="note" style="margin:10px 0 6px">${tr("Ideas you can add:")}</p><div class="rlideas">${RELIDEA.filter(([, l]) => !relX().some(x => x.text === tr(l))).map(([i, l]) => `<button class="chip" type="button" data-a="rlxadd" data-v="${esc(i + "|" + l)}">＋ ${i} ${tr(l)}</button>`).join("")}</div>` : ""}</section>
  <section class="rlc qa"><div class="rlk">🔁 ${tr("Qada (double prayer)")} <small>${S.years} ${tr("years")}</small></div>
    <div class="rlq"><b dir="ltr">${num(qd)}</b><span dir="ltr">/ ${num(goal)}</span></div><div class="wbar"><i style="width:${Math.min(100, qd / goal * 100).toFixed(2)}%;background:#14b8a6"></i></div>
    <p class="note" style="margin:6px 0 0">${tr("{0} left · about {1} days at 5 a day", num(left), num(Math.ceil(left / 5)))}</p>
    <button class="linkbtn" type="button" data-a="rlset">⚙️ ${tr("Change")}</button></section>
  <p class="rlay" dir="auto">﴿ قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ﴾<small>${tr("Do not lose hope in the mercy of Allah. Allah forgives all sins. (Az-Zumar 53)")}</small></p>`;
}
function relSetDlg() {
  const S = relSet();
  openDlg(`<form class="dlg" id="rlsF">${dhead("🔁 " + tr("Qada (double prayer)"))}<div class="in">
    <label class="f">${tr("How many years of prayers to make up?")}<input type="number" name="years" min="1" max="60" step="1" value="${S.years}" inputmode="numeric"></label>
    <label class="f">${tr("Qada prayers I already prayed before")}<input type="number" name="done0" min="0" step="1" value="${S.done0 || 0}" inputmode="numeric"></label>
    <p class="note" style="margin:0">${tr("1 year = 365 days × 5 prayers = 1,826 prayers.")}</p></div>
    <footer><button class="btn pri" type="submit">${tr("Save")}</button></footer></form>`);
}
/* Adhkar trip: the day's adhkar as a path, from waking up to sleep. One doc a day (k:"zk", d:{stop:true}). */
const ZKURSI = "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ";
const ZQ = {kursi:["Ayat al-Kursi", ZKURSI, 1, "Allah: there is no god but Him, the Ever-Living."],
  ikh:["Surah al-Ikhlas", "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", 3, "Say: He is Allah, the One."],
  fal:["Surah al-Falaq", "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", 3, "Say: I seek refuge with the Lord of the dawn."],
  nas:["Surah an-Nas", "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ", 3, "Say: I seek refuge with the Lord of mankind."]};
const ZSAL = ["Salawat", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", 10, "O Allah, send peace and blessings on our Prophet Muhammad ﷺ."];
const ZMOSQ = [["Entering the mosque", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", 1, "O Allah, open for me the doors of Your mercy. (Muslim)"]];
const ZAFTER = [["Astaghfirullah", "أَسْتَغْفِرُ اللَّهَ", 3, "I ask Allah to forgive me. (Muslim)"],
  ["After the salam", "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", 1, "O Allah, You are Peace and from You is peace. (Muslim)"],
  ["SubhanAllah", "سُبْحَانَ اللَّهِ", 33, "Glory be to Allah."], ["Alhamdulillah", "الْحَمْدُ لِلَّهِ", 33, "All praise is for Allah."], ["Allahu Akbar", "اللَّهُ أَكْبَرُ", 33, "Allah is the Greatest."],
  ["To make 100", "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", 1, "None has the right to be worshipped but Allah alone. (Muslim)"], ZQ.kursi];
const ZLEAVE = ["Leaving the mosque", "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", 1, "O Allah, I ask You from Your bounty. (Muslim)"];
/* A step: [title, arabic, count, meaning, key, by, free]. "key" saves to the day's religion doc (qada count, mosque…). No arabic = a deed with a Done button. */
const zDeed = (title, en, key) => [title, "", 1, en, key];
const ZSN = {fajr:[["2 before", "Pray 2 rakah sunnah before Fajr. Better than the world and all in it. (Muslim)"]], dhuhr:[["4 before", "Pray 4 rakah sunnah before Dhuhr."], ["2 after", "Pray 2 rakah sunnah after Dhuhr."]],
  asr:[["4 before", "Pray 4 rakah before Asr. \"May Allah have mercy on who prays 4 before Asr.\" (Abu Dawud, Tirmidhi)"]], maghrib:[["2 before", "Pray 2 rakah before Maghrib, for whoever wants. (Bukhari)"], ["2 after", "Pray 2 rakah sunnah after Maghrib."]],
  isha:[["2 on entering", "Tahiyyat al-masjid: pray 2 rakah before you sit. (Bukhari, Muslim)"], ["2 after", "Pray 2 rakah sunnah after Isha."]]};
const ZADHAN = ["After the adhan", "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ", 1, "Repeat after the muadhin, then say this. You get the Prophet's ﷺ intercession. (Bukhari)"];
const zPray = (id, name) => { const sn = ZSN[id] || [], b = sn.filter(x => !x[0].includes("after")), a = sn.filter(x => x[0].includes("after"));
  return [id, "🕌", name, [ZADHAN, ...ZMOSQ, ...b.map(([t, en]) => zDeed("Sunnah · " + t, en, id + "_b")), zDeed("Dua before the iqamah", "Dua between the adhan and the iqamah is not rejected. (Abu Dawud, Tirmidhi)"), zDeed("Pray " + name + " at the mosque", "Pray " + name + " with the jamaah.", id + "_m"), ...ZAFTER,
    ...a.map(([t, en]) => zDeed("Sunnah · " + t, en, id + "_a")), zDeed("Qada · " + name, "Pray one more " + name + " as qada.", id + "_q"), ZLEAVE]]; };
const zMornEve = eve => [ZQ.kursi, ZQ.ikh, ZQ.fal, ZQ.nas,
  eve ? ["Evening", "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", 1, "We have reached the evening and the kingdom belongs to Allah. (Muslim)"]
      : ["Morning", "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", 1, "We have reached the morning and the kingdom belongs to Allah. (Muslim)"],
  ["Sayyid al-Istighfar", "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", 1, "The best way to ask forgiveness. (Bukhari)"],
  ["Protection", "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", 3, "In the name of Allah, with whose name nothing can harm. (Abu Dawud, Tirmidhi)"],
  ...(eve ? [["Refuge", "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", 3, "I seek refuge in the perfect words of Allah from the evil He created. (Muslim)"]] : []),
  ...(eve ? [] : [["Heavy on the scale", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", 3, "Said 3 times, it outweighs hours of dhikr. (Muslim)"]]),
  ["Pleased with Allah", "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا", 3, "I am pleased with Allah as my Lord, Islam as my religion and Muhammad ﷺ as my Prophet."],
  ["SubhanAllahi wa bihamdihi", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", 100, "Glory and praise be to Allah. (Muslim)"],
  ["La ilaha illa Allah", "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", 10, "None has the right to be worshipped but Allah alone."], ZSAL];
/* Rizq: authentic adhkar and sunnahs about provision and barakah (sources in each line) */
const ZRIZQ = [["Istighfar", "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", 100, "Ask forgiveness: Allah sends rain and gives wealth. (Nuh 10–12)"],
  ["Halal and enough", "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", 1, "O Allah, make Your halal enough for me, and make me rich by Your grace. (Tirmidhi)"],
  ["Worry and debt", "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ", 1, "Refuge from worry, laziness, and heavy debt. (Bukhari)"],
  ["Good rizq", "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا", 1, "Useful knowledge, good rizq, accepted deeds. The Prophet ﷺ said it after Fajr. (Ibn Majah)"],
  ["Dua of Musa", "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", 1, "My Lord, I am in need of any good You send me. (Al-Qasas 24)"],
  ["Good in both lives", "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", 1, "The dua the Prophet ﷺ made most. (Bukhari)"],
  ["Salawat", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", 10, "Many salawat: your worries are taken care of. The more, the better. (Tirmidhi)"],
  zDeed("Thank Allah for 3 blessings today", "\"If you are grateful, I will give you more.\" (Ibrahim 7)"),
  zDeed("Give a little sadaqah", "Charity never makes money less. (Muslim)"),
  zDeed("Call or visit a relative", "Who wants more rizq should keep ties with family. (Bukhari, Muslim)"),
  zDeed("Help a poor or weak person", "You are given rizq because of the weak among you. (Bukhari)"),
  zDeed("Be honest in every sale", "Honest traders are blessed in their deals. (Bukhari, Muslim)"),
  zDeed("Start work early tomorrow, after Fajr", "\"O Allah, bless my nation in their early mornings.\" (Abu Dawud, Tirmidhi)"),
  ["Trust Allah", "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", 1, "Fear Allah and trust Him: He gives you rizq from where you never expect. (At-Talaq 2–3)"]];
function hijri(d = new Date()) { try { const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {day:"numeric", month:"numeric", year:"numeric"}).formatToParts(d), g = t => +(p.find(x => x.type === t) || {}).value; return {d:g("day"), m:g("month"), y:g("year")}; } catch (e) { return null; } }
function fastWhy(d = new Date()) {
  const h = hijri(d); if (h && ((h.m === 10 && h.d === 1) || (h.m === 12 && h.d >= 10 && h.d <= 13))) return "";   // Eid and Tashreeq: no fasting
  if (h && h.m === 9) return "Ramadan"; if (h && h.d >= 13 && h.d <= 15) return "White day"; const w = d.getDay(); return w === 1 ? "Monday" : w === 4 ? "Thursday" : "";
}
const zTom = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d; };
const zTrip = () => { const fw = fastWhy(), fri = new Date().getDay() === 5, tw = fastWhy(zTom()); return [
  ["wake", "🌅", "Wake up", [["Waking up", "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", 1, "Praise be to Allah who gave us life after death. (Bukhari)"]]],
  ["wudu", "💧", "Wudu", [["Before wudu", "بِسْمِ اللَّهِ", 1, "In the name of Allah."], ["After wudu", "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", 1, "I bear witness that there is no god but Allah, and Muhammad is His servant and messenger. (Muslim)"]]],
  ...(fw ? [["fast", "🌙", "Fasting", [zDeed("Eat suhoor", "There is barakah in suhoor. (Bukhari, Muslim)"), zDeed("Fast today · " + fw, "Deeds are shown to Allah on Monday and Thursday; I love my deeds shown while I fast. (Tirmidhi)")]]] : []),
  zPray("fajr", "Fajr"),
  ["morn", "☀️", "Morning adhkar", zMornEve(false)],
  ["start", "🚀", "Start the day", [zDeed("Start the day", "Bismillah. Go and win today.")]],
  ["quran", "📖", "Quran", [["Read Quran", "", 20, "Tap after every page. 20 pages = 1 juz a day = the whole Quran every month.", "qp", 1, 1], zDeed("Think about one ayah", "Read its meaning and act on it.")]],
  ["duha", "☀️", "Duha", [zDeed("Pray Duha (2 to 8 rakah)", "Duha pays the charity for every joint of your body. (Muslim) Best: stay after Fajr until sunrise, then pray 2 rakah. (Tirmidhi)")]],
  ...(fri ? [["jumua", "🕋", "Friday", [zDeed("Ghusl, nice clothes, perfume", "The sunnah of Friday. (Bukhari)"), zDeed("Read Surah al-Kahf", "A light for you until next Friday. (Hakim, Bayhaqi)"), zDeed("Go early to Jumu'ah", "The earlier you go, the bigger the reward. (Bukhari, Muslim)"), ZSAL]]] : []),
  ["sun", "🌟", "Today's sunnah", [zDeed(sunnahOf(dayKey()), "A small sunnah for today.", "sun")]],
  ["out", "🚪", "Leaving home", [["Leaving home", "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", 1, "In the name of Allah, I trust in Allah. (Abu Dawud, Tirmidhi)"]]],
  zPray("dhuhr", "Dhuhr"),
  ["meal", "🍽️", "Meal", [["Before eating", "بِسْمِ اللَّهِ", 1, "In the name of Allah. Eat with your right hand."], ["After eating", "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ", 1, "Praise be to Allah who fed me this without any power from me. (Abu Dawud, Tirmidhi)"]]],
  ["zikr", "📿", "Dhikr", [["The best dhikr", "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", 100, "100 times: like freeing 10 slaves, 100 good deeds, 100 sins erased. (Bukhari, Muslim)"],
    ["Most loved words", "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ", 33, "The words Allah loves most. (Muslim)"],
    ["Heavy on the scale", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ", 33, "Light on the tongue, heavy on the scale. (Bukhari)"],
    ["Treasure of Jannah", "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", 33, "A treasure from the treasures of Jannah. (Bukhari, Muslim)"]]],
  ...(fri ? [["fridua", "🤲", "Friday hour", [zDeed("Make dua before Maghrib", "On Friday there is an hour when dua is answered: look for it at the end of the day. (Abu Dawud)")]]] : []),
  zPray("asr", "Asr"),
  ["eve", "🌇", "Evening adhkar", zMornEve(true)],
  ...(fw ? [["iftar", "🍽️", "Iftar", [["Iftar", "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ", 1, "The thirst is gone, the veins are wet, and the reward is sure, insha'Allah. (Abu Dawud) Make dua: the fasting person's dua is not rejected."]]]] : []),
  zPray("maghrib", "Maghrib"),
  ["home", "🏠", "Back home", [zDeed("Say salam to your family", "Salam when you enter home brings barakah. (Tirmidhi)"), zDeed("Be kind to your parents", "Visit them, call them, serve them. Their happiness is Allah's happiness. (Tirmidhi)"), ["Entering home", "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا", 1, "In the name of Allah we enter and leave, and on our Lord we rely. (Abu Dawud)"]]],
  zPray("isha", "Isha"),
  ...(relX().length ? [["extra", "⭐", "My extras", relX().map(x => zDeed((x.icon || "⭐") + " " + x.text, "Tap when done.", "x_" + x.id))]] : []),
  ["rizq", "💰", "Rizq & barakah", ZRIZQ],
  ["night", "🌙", "Night prayer", [zDeed("Salat at-Tawbah", "Make wudu, pray 2 rakah, then ask Allah to forgive you. He forgives. (Abu Dawud, Tirmidhi)"), ["Night prayer", "", 20, "Tap after every 2 rakah. Goal: 20 or more.", "rk", 2, 1], zDeed("Witr", "End the night prayer with Witr.", "witr")]],
  ["dua", "🤲", "Duaa", [["Duaa", "", 60, "Tap +15 for every 15 minutes. Goal: 60 minutes or more. Best time: the last third of the night, when Allah asks: who calls Me, so I answer him? (Bukhari)", "du", 15, 1]]],
  ["sleep", "😴", "Sleep", [zDeed("Make wudu before sleep", "Sleep in wudu, on your right side. (Bukhari)"), zDeed("Forgive everyone", "Sleep with a clean heart toward all people."), zDeed("Think about your day", "Thank Allah for the good. Ask forgiveness for the bad."),
    ...(tw ? [zDeed("Intend to fast tomorrow · " + tw, "Set an alarm for suhoor.")] : []), ZQ.kursi, ["The 3 Quls", "قُلْ هُوَ اللَّهُ أَحَدٌ · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ · قُلْ أَعُوذُ بِرَبِّ النَّاسِ", 3, "Read the 3 surahs into your hands, then wipe your body. (Bukhari)"],
    ["End of al-Baqarah", "آمَنَ الرَّسُولُ ... (البقرة ٢٨٥–٢٨٦)", 1, "Read the last 2 ayat of Surah al-Baqarah. (Bukhari, Muslim)"],
    ["SubhanAllah", "سُبْحَانَ اللَّهِ", 33, "Glory be to Allah. (Bukhari)"], ["Alhamdulillah", "الْحَمْدُ لِلَّهِ", 33, "All praise is for Allah."], ["Allahu Akbar", "اللَّهُ أَكْبَرُ", 34, "Allah is the Greatest."],
    ["Sleeping", "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", 1, "In Your name, O Allah, I die and I live. (Bukhari)"]]]]; };
function zEdu(id) { const [, ic, name] = EDU.find(x => x[0] === id); return ["edu_" + id, ic, name, [["Study " + name, "", EDUGOAL, "Tap +15 for every 15 minutes. Goal: " + EDUGOAL + " minutes.", "edu_" + id, 15, 1]]]; }
const zkDoc = k => D.wolf.find(x => x.k === "zk" && x.day === k);
const zkDone = (k, id) => !!((zkDoc(k) || {}).d || {})[id];
function zkStreak() { let n = 0, d = new Date(); const ok = k => zkDone(k, "morn") && zkDone(k, "eve"); if (!ok(dayKey(d))) d.setDate(d.getDate() - 1); while (ok(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
/* Prayer times for Sulaymaniyah (praytimes.org method: MWL 18°/17°, Shafi'i Asr, UTC+3) */
function prayTimes(date, lat = 35.5613, lng = 45.4373, tz = 3) {
  const r = Math.PI / 180, sin = d => Math.sin(d * r), cos = d => Math.cos(d * r), tan = d => Math.tan(d * r), asin = x => Math.asin(x) / r, acos = x => Math.acos(x) / r, atan2 = (y, x) => Math.atan2(y, x) / r, acot = x => Math.atan(1 / x) / r;
  const fa = a => { a -= 360 * Math.floor(a / 360); return a; }, fh = h => { h -= 24 * Math.floor(h / 24); return h; };
  let y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate(); if (m <= 2) { y--; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4), jd0 = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 - lng / (15 * 24);
  const sun = jd => { const D = jd - 2451545, g = fa(357.529 + .98560028 * D), q = fa(280.459 + .98564736 * D), L = fa(q + 1.915 * sin(g) + .02 * sin(2 * g)), e = 23.439 - .00000036 * D;
    return {decl:asin(sin(e) * sin(L)), eqt:q / 15 - fh(atan2(cos(e) * sin(L), cos(L)) / 15)}; };
  const noon = t => fh(12 - sun(jd0 + t).eqt);
  const angT = (a, t, ccw) => { const dc = sun(jd0 + t).decl, T = acos((-sin(a) - sin(dc) * sin(lat)) / (cos(dc) * cos(lat))) / 15; return noon(t) + (ccw ? -T : T); };
  const asrT = (f, t) => { const dc = sun(jd0 + t).decl; return angT(-acot(f + tan(Math.abs(lat - dc))), t); };
  let T = {fajr:5, sunrise:6, dhuhr:12, asr:13, maghrib:18, isha:18};
  for (let i = 0; i < 2; i++) { const p = h => h / 24; T = {fajr:angT(18, p(T.fajr), 1), sunrise:angT(.833, p(T.sunrise), 1), dhuhr:noon(p(T.dhuhr)), asr:asrT(1, p(T.asr)), maghrib:angT(.833, p(T.maghrib)), isha:angT(17, p(T.isha))}; }
  const out = {}; for (const k in T) { const h = fh(T[k] + tz - lng / 15), mm = Math.round(h * 60); out[k] = String(Math.floor(mm / 60) % 24).padStart(2, "0") + ":" + String(mm % 60).padStart(2, "0"); }
  return out;
}
const mm2t = m => { m = (m + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const fajrWake = (d = new Date()) => mm2t(hm(prayTimes(d).fajr) - 20);   // wake 20 minutes before Fajr
const GAMEURL = "https://share.google/xSoMJJlFHiXG3pVtW";
const zTime = () => { const S = relSet(); return [S.wake || "07:50", (!S.sleep || S.sleep === "00:20" ? "22:30" : S.sleep)]; };
const hm = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
function zDay() {
  const [w, sl] = zTime(), n = new Date(), now = n.getHours() * 60 + n.getMinutes(), a = hm(w); let b = hm(sl); if (b <= a) b += 1440; let x = now; if (x < a && x + 1440 <= b) x += 1440;
  const p = x < a ? 0 : x > b ? 100 : Math.round((x - a) / (b - a) * 100), left = Math.max(0, b - Math.max(x, a));
  const pt = prayTimes(n), nx = RELP.map(([id, name]) => [name, pt[id]]).find(([, t]) => hm(t) > now) || ["Fajr", prayTimes(new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 12)).fajr];
  return `<button class="zday" type="button" data-a="ztimes"><span>🚀 <b dir="ltr">${w}</b></span><div class="wbar sm"><i style="width:${p}%;background:linear-gradient(90deg,#ef4444,#f97316)"></i></div><span>🛏️ <b dir="ltr">${sl}</b></span><small dir="ltr">${x < a ? tr("Not started") : x > b ? tr("Sleep time") : Math.floor(left / 60) + "h " + (left % 60) + "m " + tr("left")} · 🕌 ${tr("Next")}: ${tr(nx[0])} <b dir="ltr">${nx[1]}</b></small></button>`;
}
function zTimesDlg() { const [w, sl] = zTime();
  openDlg(`<form class="dlg" id="ztF">${dhead("⏰ " + tr("My day"))}<div class="in"><p class="note" style="margin:0">⏰ ${tr("Wake up for Fajr")}: <b dir="ltr">${fajrWake()}</b> (${tr("20 min before Fajr, changes every day")})</p><label class="f">${tr("Start the day")}<input type="time" name="wake" value="${w}" required></label><label class="f">${tr("Sleep")}<input type="time" name="sleep" value="${sl}" required></label></div><footer><button class="btn pri" type="submit">${tr("Save")}</button></footer></form>`); }
let MXOPEN = false;
function mxDlg() { MXOPEN = true; openDlg(`<div class="dlg">${dhead("🎯 " + tr("Plan the day"))}<div class="in">${wMatrix()}</div><footer><button class="btn go wide" type="button" data-a="mxdone">✓ ${tr("Done planning")}</button></footer></div>`); }
const zkG = (k, id) => !!((zkDoc(k) || {}).g || {})[id];
function zkSet(f, id, v) { const k = dayKey(); let d = zkDoc(k); if (!d) { d = {id:"zk-" + k, k:"zk", day:k, d:{}, at:Date.now()}; D.wolf.push(d); } d[f] = {...(d[f] || {}), [id]:v}; if (!v) delete d[f][id]; save(); }
function wZk() {
  const k = dayKey(), T = zTrip(), N = T.length, done = T.filter(([id]) => zkDone(k, id)).length, gd = T.filter(([id]) => zkG(k, id)).length, cur = T.findIndex(([id]) => !zkDone(k, id)), st = zkStreak(), C = 5, R = Math.ceil(N / C);
  const S = relSet(), goal = Math.round(S.years * 365.25 * 5), qd = (S.done0 || 0) + D.wolf.filter(x => x.k === "rel").reduce((n, x) => n + RELP.filter(([p]) => (x.t || {})[p + "_q"]).length, 0);
  let hs = ""; try { hs = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {day:"numeric", month:"long"}).format(new Date()); } catch (e) {}
  const PT = prayTimes(new Date());
  const pos = i => { const r = Math.floor(i / C), c = r % 2 ? C - 1 - (i % C) : i % C; return [r, c]; }, [w, sl] = zTime();
  const pts = T.map((_, i) => { const [r, c] = pos(i); return `${c + .5},${r + .36}`; }).join(" ");
  return `${zDay()}
  <div class="zkh"><span>⭐ <b>${done}</b>/${N}</span><span>🎮 <b>${gd}</b>/${N}</span><span>🔥 <b>${st}</b></span>${hs ? `<span class="note">🌙 ${esc(hs)}${fastWhy() ? " · " + tr("Fast") : ""}</span>` : ""}</div>
  <div class="zkg" style="--r:${R}"><svg class="zkline" viewBox="0 0 ${C} ${R}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" /></svg>
  ${T.map(([id, ic, name], i) => { const ok = zkDone(k, id), g = zkG(k, id), now = i === cur, [r, c] = pos(i), tm = id === "wake" ? fajrWake() : id === "start" ? w : id === "sleep" ? sl : PT[id] || "";
    return `<div class="zkc2" style="grid-row:${r + 1};grid-column:${c + 1}"><button class="zkn${ok ? " ok" : now ? " now" : ""}" type="button" data-a="zkopen" data-v="${id}" aria-label="${esc(tr(name))}">${ok ? "✓" : ic}</button><button class="zkgb${g ? " on" : ""}" type="button" data-a="zkgame" data-v="${id}" aria-pressed="${g}" aria-label="THE GAME">${g ? "✓" : "🎮"}</button><span class="zkl">${tm ? `<b dir="ltr">${tm}</b> ` : ""}${tr(name)}</span></div>`; }).join("")}</div>
  <div class="zkfoot"><button class="linkbtn" type="button" data-a="rlset">🔁 ${tr("Qada")} <b dir="ltr">${num(qd)}</b>/<span dir="ltr">${num(goal)}</span></button><button class="linkbtn" type="button" data-a="zkx">⭐ ${tr("My extras")}</button></div>
  <p class="rlay" dir="auto">﴿ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ﴾<small>${tr("Do not lose hope in the mercy of Allah. Allah forgives all sins. (Az-Zumar 53)")}</small></p>`;
}
function zkXDlg() {
  const ideas = RELIDEA.filter(([, l]) => !relX().some(x => x.text === tr(l)));
  openDlg(`<div class="dlg">${dhead("⭐ " + tr("My extras"))}<div class="in"><p class="note" style="margin:0">${tr("They show on your trip every day.")}</p>
    ${relX().map(x => `<div class="row" style="justify-content:space-between"><span dir="auto">${esc(x.icon || "⭐")} ${esc(x.text)}</span><button class="x" type="button" data-a="rlxdel" data-v="${x.id}" aria-label="${tr("Remove")}">×</button></div>`).join("")}
    <form class="pick" id="rlxF" style="margin:0"><input type="text" name="t" maxlength="80" placeholder="${tr("Add")}…" dir="auto" required><button class="btn pri" type="submit">${I.plus}</button></form>
    ${ideas.length ? `<div class="rlideas">${ideas.map(([i, l]) => `<button class="chip" type="button" data-a="rlxadd" data-v="${esc(i + "|" + l)}">＋ ${i} ${tr(l)}</button>`).join("")}</div>` : ""}</div></div>`);
}
let ZK = null;
function zkStep() {
  const s = zTrip().find(x => x[0] === ZK.id), steps = s[3], [title, ar, n, en, , by, free] = steps[ZK.i], c = ZK.c, deed = !ar;
  openDlg(`<div class="dlg zkd"><header class="zkt"><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button><div class="wbar"><i style="width:${pct(ZK.i, steps.length)}%;background:#22c55e"></i></div><span dir="ltr">${ZK.i + 1}/${steps.length}</span></header>
    <div class="in zkb"><p class="zkk">${s[1]} ${tr(s[2])}${deed ? "" : ` · <b>${esc(tr(title))}</b>`}</p>${deed ? `<p class="zkdeed" dir="auto">${esc(tr(title))}</p>` : `<p class="zka" dir="rtl" lang="ar">${ar}</p>`}<p class="zke">${esc(tr(en))}</p></div>
    <footer class="zkf">${deed && n === 1 ? `<button class="zkc ok" type="button" data-a="zktap" style="--p:0%"><span><b>✓</b><small>${tr("Done")}</small></span></button>`
      : `<button class="zkc" type="button" data-a="zktap" style="--p:${pct(Math.min(c, n), n)}%"><span><b id="zkc">${c}</b><small>/ ${n}${by ? "+" : ""}</small></span></button>`}
    ${free ? `<button class="btn go" type="button" data-a="zkfree" style="min-width:160px">${tr("Finish")} ›</button>` : `<button class="linkbtn" type="button" data-a="zknext">${tr("Skip")} ›</button>`}</footer></div>`);
}
function zkMark(step, c) { const [, , , , key] = step; if (!key) return;
  if (key.startsWith("edu_")) { const k = dayKey(), id = key.slice(4); let d = eduDoc(k); if (!d) { d = {id:"edu-" + k, k:"edu", day:k, m:{}, at:Date.now()}; D.wolf.push(d); } d.m = {...d.m, [id]:c}; return; } const d = relGet(dayKey()); if (step[6]) d[key] = c; else d.t = {...d.t, [key]:true}; }
function zkAdvance(mark) {
  const s = zTrip().find(x => x[0] === ZK.id), step = s[3][ZK.i];
  if (mark) zkMark(step, ZK.c);
  if (ZK.i + 1 < s[3].length) { if (mark) save(); ZK.i++; ZK.c = 0; ZK.busy = 0; zkStep(); return; }
  const k = dayKey(); let d = zkDoc(k); if (!d) { d = {id:"zk-" + k, k:"zk", day:k, d:{}, at:Date.now()}; D.wolf.push(d); } d.d = {...d.d, [ZK.id]:true}; save(); chime(true);
  openDlg(`<div class="dlg zkd"><div class="in zkwin"><div class="zkbig">🎉</div><h2>${tr(s[2])} ✓</h2><p>${tr("MashaAllah! Keep going.")}</p><a class="btn zkgl" href="${GAMEURL}" target="_blank" rel="noopener" data-a="zkgame1" data-v="${ZK.id}">🎮 ${tr("Now check it in THE GAME")} ↗</a></div><footer><button class="btn go wide" type="button" data-a="close">${tr("Continue")}</button></footer></div>`); ZK = null; render();
}
/* Study: 4 subjects every day. One doc a day (k:"edu", m:{subject:minutes}). */
const EDU = [["ai", "🤖", "AI", "#8b5cf6"], ["rel", "📿", "Religion", "#10b981"], ["med", "🩺", "Medicine", "#ef4444"], ["phy", "⚛️", "Physics", "#3b82f6"]], EDUGOAL = 30;
const eduDoc = k => D.wolf.find(x => x.k === "edu" && x.day === k);
function eduStreak(id) { let n = 0, d = new Date(); const m = k => ((eduDoc(k) || {}).m || {})[id] || 0; if (!m(dayKey(d))) d.setDate(d.getDate() - 1); while (m(dayKey(d)) > 0) { n++; d.setDate(d.getDate() - 1); } return n; }
function wEdu() {
  const k = dayKey(), m = (eduDoc(k) || {}).m || {}, done = EDU.filter(([id]) => (m[id] || 0) >= EDUGOAL).length;
  return `<div class="rlhead"><div><b dir="ltr">${done}/4</b><span>${tr("subjects today")} · ${tr("goal")} ${EDUGOAL} ${tr("min")}</span></div></div>
  <div class="edu">${EDU.map(([id, ic, name, c]) => { const v = m[id] || 0, p = Math.min(100, v / EDUGOAL * 100), st = eduStreak(id);
    return `<section class="educ${v >= EDUGOAL ? " ok" : ""}" style="--c:${c};--p:${p}%"><div class="edur"><span>${v >= EDUGOAL ? "✓" : ic}</span></div><b>${tr(name)}</b><div class="edum" dir="ltr">${v} ${tr("min")}</div><div class="edus">${st ? "🔥 " + (st === 1 ? tr("1 day") : tr("{0} days", st)) : "&nbsp;"}</div>
      <div class="edub"><button type="button" data-a="edun" data-v="${id}|-15" aria-label="−15" ${v ? "" : "disabled"}>−</button><button type="button" class="go" data-a="edun" data-v="${id}|15">+15</button></div></section>`; }).join("")}</div>`;
}
const MXQ = [[1, "🔥", "Fast & important", "Do it now"], [2, "📅", "Important, not fast", "Plan it"], [3, "⚡", "Fast, not important", "Do it quick or give it away"], [4, "🗑️", "Not fast, not important", "Drop it"]];
function wMatrix() {
  const today = dayKey(), all = D.wolf.filter(x => x.k === "mx"), shown = all.filter(x => x.done ? x.doneDay === today : true);
  const row = x => `<div class="mxi${x.done ? " done" : ""}"><button class="wck" type="button" data-a="wdone" data-v="${x.id}" aria-pressed="${!!x.done}" aria-label="${tr("Done")}">${x.done ? "✓" : ""}</button><span class="wtx" dir="auto">${esc(x.text)}${x.day < today && !x.done ? ` <small class="note">· ${fmtDate(new Date(x.day + "T12:00"))}</small>` : ""}</span><button class="x" type="button" data-a="wdel" data-v="${x.id}" aria-label="${tr("Remove")}">×</button></div>`;
  return `<p class="note" style="margin:0 0 10px">📅 ${fmtDate(new Date())} · ${tr("Not done items stay for tomorrow.")}</p><div class="mx">${MXQ.map(([q, ic, name, hint]) => { const it = shown.filter(x => (x.q || 1) === q).sort((a, b) => (a.done - b.done) || a.at - b.at);
    return `<section class="mxq q${q}"><h3>${ic} ${tr(name)}</h3><p class="mxh">${tr(hint)}</p>${it.map(row).join("")}<form class="mxf" id="mxF${q}"><input type="text" name="t" maxlength="160" placeholder="＋ ${tr("Add")}" dir="auto" aria-label="${tr("Add")}" required></form></section>`; }).join("")}</div>`;
}
function wTodo() {
  const today = dayKey(), all = D.wolf.filter(x => x.k === "todo");
  const old = all.filter(x => !x.done && x.day < today), now = all.filter(x => x.day === today && !x.done), done = all.filter(x => x.done && x.doneDay === today);
  const row = x => `<div class="li wt${x.done ? " done" : ""}"><button class="wck" type="button" data-a="wdone" data-v="${x.id}" aria-pressed="${!!x.done}" aria-label="${tr("Done")}">${x.done ? "✓" : ""}</button><div class="tx"><b dir="auto">${esc(x.text)}</b>${x.day < today && !x.done ? `<span class="note">${fmtDate(new Date(x.day + "T12:00"))}</span>` : ""}</div><button class="x" type="button" data-a="wdel" data-v="${x.id}" aria-label="${tr("Remove")}">×</button></div>`;
  const n = now.length + old.length, d = done.length;
  return `<form class="pick" id="wtF" style="margin-bottom:14px"><input type="text" name="t" maxlength="200" placeholder="${tr("New task…")}" dir="auto" aria-label="${tr("New task…")}" required><button class="btn pri" type="submit">${I.plus}</button></form>
  ${n + d ? `<div class="wbar"><i style="width:${Math.round(d / (n + d) * 100)}%"></i></div><p class="note" style="margin:6px 0 14px">${tr("{0} of {1} done today", d, n + d)}</p>` : ""}
  ${old.length ? `<h2 class="h2">${tr("Not done from before")}</h2><div class="list" style="margin-bottom:16px">${old.map(row).join("")}</div>` : ""}
  <h2 class="h2">${tr("Today")}</h2>${now.length ? `<div class="list" style="margin-bottom:16px">${now.map(row).join("")}</div>` : `<p class="muted" style="margin:0 0 16px">${d ? "🎉 " + tr("All done!") : tr("Nothing yet")}</p>`}
  ${d ? `<h2 class="h2">${tr("Done")}</h2><div class="list">${done.map(row).join("")}</div>` : ""}`;
}
/* The Wolf: the week. Groups are the owner's own (k:"grp"); a task in a fixed group shows on every page. */
const WCOL = ["#0d7f57", "#0b63c5", "#c43a2b", "#7c3aed", "#0891b2", "#b7791f", "#db2777", "#ea580c", "#65a30d", "#64748b", "#0f766e", "#9333ea"];
const WDEF = [["morn", "🌅", "Morning routine", "#b7791f", 1], ["rel", "🕌", "Religion", "#0d7f57", 1], ["gym", "🏋️", "Gym & meals", "#c43a2b", 0], ["vx", "🦷", "Vertex Dental", "#0b63c5", 0], ["xd", "🚗", "XDust Carwash", "#0891b2", 0],
  ["xm", "🦸", "X-Man Personality", "#7c3aed", 0], ["ai", "🤖", "Learning AI", "#9333ea", 0], ["lang", "🗣️", "English & Persian", "#0f766e", 0], ["med", "🩺", "Medical study", "#db2777", 0], ["fam", "❤️", "Family time", "#ea580c", 0], ["night", "🌙", "Night routine", "#64748b", 1]];
const wGroups = () => { const g = D.wolf.filter(x => x.k === "grp").sort((a, b) => a.o - b.o); return g.length ? g : WDEF.map(([id, icon, name, color, fixed], o) => ({id, k:"grp", icon, name, color, fixed:!!fixed, o})); };
const wGrp = id => wGroups().find(g => g.id === id);
function wOwnGroups() { if (!D.wolf.some(x => x.k === "grp")) { const at = Date.now(); wGroups().forEach((g, i) => D.wolf.push({...g, at:at + i})); } }
const wdayOf = d => (d.getDay() + 1) % 7;                       // Saturday = 0
const wkStart = d => new Date(d.getFullYear(), d.getMonth(), d.getDate() - wdayOf(d), 12);
const fromKey = k => new Date(k + "T12:00");
/* Pages are the owner's own (k:"page"), e.g. "Saturday". A task sits on one page; a task in a fixed group shows on every page.
   dn[] holds "weekStart|pageId": the ticks start fresh every Saturday. */
const wWk = () => dayKey(wkStart(new Date()));
const wOld = x => x.k === "task" && (x.days || x.on);      // tasks from the first version (by date): cleared once
const wTasks = () => D.wolf.filter(x => x.k === "task" && !wOld(x) && wGrp(x.cat));
const wPages = () => D.wolf.filter(x => x.k === "page").sort((a, b) => a.o - b.o);
const wPage = () => { const P = wPages(); return P.find(p => p.id === U.wp) || P[0]; };
const wOnPage = (x, p) => p && (wGrp(x.cat).fixed || x.page === p.id);
const wDone = (x, p) => (x.dn || []).includes(wWk() + "|" + p.id);
function wPageStat(p) { const l = wTasks().filter(x => wOnPage(x, p)); return [l.filter(x => wDone(x, p)).length, l.length]; }
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const dayName = (k, o = {weekday:"long", day:"numeric", month:"short"}) => fromKey(k).toLocaleDateString(loc(), o);
function wWeek() {
  if (D.wolf.some(wOld)) setTimeout(() => { if (!D.wolf.some(wOld)) return; D.wolf = D.wolf.filter(x => !wOld(x)); save(); }, 0);
  const P = wPages(), p = wPage(), all = wTasks();
  let wd = 0, wt = 0; const st = P.map(pg => { const s = wPageStat(pg); wd += s[0]; wt += s[1]; return s; });
  const bar = `<div class="chips" data-keep="wpages">${P.map((pg, i) => `<button class="chip" type="button" data-a="wpg" data-v="${pg.id}" aria-pressed="${pg === p}" dir="auto">${esc(pg.name)}${st[i][1] ? ` <span class="pill" dir="ltr">${st[i][0]}/${st[i][1]}</span>` : ""}</button>`).join("")}<button class="chip" type="button" data-a="wpedit" data-v="" aria-label="${tr("New page")}">＋ ${P.length ? "" : tr("New page")}</button></div>`;
  if (!p) return `${bar}<section class="panel" style="text-align:center"><p class="muted" style="margin-top:0">${tr("Make your first page. For example: Saturday.")}</p><button class="btn pri" type="button" data-a="wpedit" data-v="">${I.plus}${tr("New page")}</button></section>`;
  const [sd, sn] = wPageStat(p);
  const groups = wGroups().map(g => {
    const l = all.filter(x => x.cat === g.id && wOnPage(x, p)), d = l.filter(x => wDone(x, p)).length, shut = (U.wshut || []).includes(g.id);
    return `<section class="wg${l.length ? "" : " e"}" style="--c:${g.color}"><div class="wgh"><button class="wgn" type="button" data-a="wshut" data-v="${g.id}" aria-expanded="${!shut}"><span>${esc(g.icon)}</span><b dir="auto">${esc(tr(g.name))}${g.fixed ? " <small>🔒</small>" : ""}</b>${l.length ? `<em dir="ltr">${d}/${l.length}</em>` : ""}</button><button class="wplus" type="button" data-a="wtadd" data-v="${g.id}" aria-label="${tr("Add")}">+</button></div>
    ${shut ? "" : l.map(x => { const ok = wDone(x, p); return `<div class="wt wrow${ok ? " done" : ""}"><button class="wck" type="button" data-a="wck" data-v="${x.id}" aria-pressed="${ok}" aria-label="${tr("Done")}">${ok ? "✓" : ""}</button><button class="wtx" type="button" data-a="wtedit" data-v="${x.id}" dir="auto">${esc(x.text)}</button></div>`; }).join("")}</section>`; }).join("");
  return `${bar}
  <div class="wsum"><span dir="auto">${esc(p.name)} <b dir="ltr">${sd}/${sn}</b> <button class="linkbtn" type="button" data-a="wpedit" data-v="${p.id}">✎ ${tr("Edit page")}</button></span><span>${tr("This week")} <b dir="ltr">${pct(wd, wt)}%</b></span></div>
  ${groups}
  <div class="row" style="gap:8px;margin-top:12px"><button class="btn" type="button" data-a="wgroups" style="flex:1">⚙️ ${tr("My groups")}</button><button class="btn" type="button" data-a="wrep" style="flex:1">📊 ${tr("Week report")}</button></div>`;
}
function wRepDlg() {
  const P = wPages(), all = wTasks();
  const rows = wGroups().map(g => { let a = 0, b = 0; for (const p of P) for (const x of all) if (x.cat === g.id && wOnPage(x, p)) { b++; if (wDone(x, p)) a++; } return [g, a, b]; }).filter(x => x[2]);
  openDlg(`<div class="dlg">${dhead("📊 " + tr("Week report"))}<div class="in">${rows.map(([g, a, b]) => `<div class="wrep"><span dir="auto">${esc(g.icon)} ${esc(tr(g.name))}</span><b dir="ltr">${pct(a, b)}%</b><div class="wbar sm"><i style="width:${pct(a, b)}%;background:${g.color}"></i></div></div>`).join("") || `<p class="muted">${tr("Nothing yet")}</p>`}
    <p class="note" style="margin:0">${tr("Ticks start fresh every Saturday.")}</p></div></div>`);
}
let TD = null;
function wTaskDlg(id, cat) {
  if (id !== undefined) { const x = id ? D.wolf.find(y => y.id === id) : null; TD = x ? {id:x.id, text:x.text, cat:x.cat} : {id:"", text:"", cat:cat || wGroups()[0].id}; }
  const g = wGrp(TD.cat), p = wPage();
  openDlg(`<form class="dlg" id="wtkF">${dhead(TD.id ? tr("Edit task") : tr("New task"))}<div class="in">
    <label class="f">${tr("Task")}<input type="text" data-i="td" data-k="text" value="${esc(TD.text)}" maxlength="200" dir="auto"></label>
    <label class="f">${tr("Group")}<select data-i="td" data-k="cat">${wGroups().map(g => `<option value="${g.id}" ${g.id === TD.cat ? "selected" : ""}>${esc(g.icon)} ${esc(tr(g.name))}</option>`).join("")}</select></label>
    <p class="note" style="margin:0" dir="auto">${g && g.fixed ? "🔒 " + tr("Shows on every page.") : p ? tr("Only on {0}.", esc(p.name)) : ""}</p></div>
    <footer>${TD.id ? `<button class="btn no" type="button" data-a="wtdel" data-v="${TD.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="wtsave">${tr("Save")}</button></footer></form>`);
}
let PG = null;
function wPageDlg(id) {
  if (id !== undefined) { const p = id ? wPages().find(x => x.id === id) : null; PG = {id:p ? p.id : "", name:p ? p.name : ""}; }
  const P = wPages(), i = P.findIndex(x => x.id === PG.id);
  openDlg(`<form class="dlg" id="wpF">${dhead(PG.id ? tr("Edit page") : tr("New page"))}<div class="in">
    <label class="f">${tr("Name")}<input type="text" data-i="pg" value="${esc(PG.name)}" maxlength="30" dir="auto" placeholder="${tr("For example: Saturday")}"></label>
    ${i > 0 ? `<button class="btn" type="button" data-a="wpleft" data-v="${PG.id}">← ${tr("Move left")}</button>` : ""}</div>
    <footer>${PG.id ? `<button class="btn no" type="button" data-a="wpdel" data-v="${PG.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="wpsave">${tr("Save")}</button></footer></form>`);
}
function wGroupsDlg() {
  const G = wGroups();
  openDlg(`<div class="dlg">${dhead("⚙️ " + tr("My groups"))}<div class="in"><div class="list">${G.map((g, i) => `<div class="li" style="--c:${g.color}"><span class="wdot">${esc(g.icon)}</span><button class="wtx" type="button" data-a="wgedit" data-v="${g.id}" dir="auto">${esc(tr(g.name))}${g.fixed ? ` <small class="wfix">🔒</small>` : ""}</button>${i ? `<button class="x" type="button" data-a="wgup" data-v="${g.id}" aria-label="${tr("Move up")}">↑</button>` : ""}</div>`).join("")}</div>
    <button class="btn" type="button" data-a="wgedit" data-v="">${I.plus}${tr("New group")}</button>
    <button class="linkbtn" type="button" data-a="wclear" style="color:var(--red)">${tr("Delete all tasks")}</button></div></div>`);
}
let GD = null;
function wGroupDlg(id) {
  if (id !== undefined) { const g = id ? wGrp(id) : null; GD = g ? {id:g.id, icon:g.icon, name:g.name, color:g.color, fixed:!!g.fixed} : {id:"", icon:"⭐", name:"", color:WCOL[wGroups().length % WCOL.length], fixed:false}; }
  openDlg(`<form class="dlg" id="wgF">${dhead(GD.id ? tr("Edit group") : tr("New group"))}<div class="in">
    <div class="pick" style="margin:0"><input type="text" data-i="gd" data-k="icon" value="${esc(GD.icon)}" maxlength="4" style="width:64px;flex:none;text-align:center;font-size:22px" aria-label="${tr("Icon")}"><input type="text" data-i="gd" data-k="name" value="${esc(GD.name)}" maxlength="40" dir="auto" placeholder="${tr("Name")}" aria-label="${tr("Name")}"></div>
    <div class="f">${tr("Color")}<div class="wcols">${WCOL.map(c => `<button type="button" data-a="gdcol" data-v="${c}" style="background:${c}" aria-pressed="${c === GD.color}" aria-label="${c}"></button>`).join("")}</div></div>
    <label class="ck"><input type="checkbox" data-i="gdfix" ${GD.fixed ? "checked" : ""}> 🔒 ${tr("Fixed: new tasks repeat every day")}</label></div>
    <footer>${GD.id ? `<button class="btn no" type="button" data-a="wgdel" data-v="${GD.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="wgsave">${tr("Save")}</button></footer></form>`);
}
/* Diary: one page a day. Ideas: notes for the future. */
function wDiary() {
  const today = dayKey(), k = U.dd || today, e = D.wolf.find(x => x.k === "diary" && x.day === k), d = fromKey(k);
  const prev = dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, 12)), next = dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12));
  const past = D.wolf.filter(x => x.k === "diary" && x.text && x.day !== k).sort((a, b) => b.day < a.day ? -1 : 1).slice(0, 30);
  return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><button class="btn" type="button" data-a="wdd" data-v="${prev}" aria-label="${tr("Back")}">‹</button><b>${k === today ? tr("Today") + " · " : ""}${dayName(k)}</b><button class="btn" type="button" data-a="wdd" data-v="${next}" ${next > today ? "disabled" : ""} aria-label="${tr("Next")}">›</button></div>
  <section class="panel stack"><label class="f" style="margin:0">🏆 ${tr("What did I achieve today?")}<textarea data-i="diary" data-v="${k}" rows="8" maxlength="5000" dir="auto" placeholder="${tr("Write here…")}">${esc(e ? e.text : "")}</textarea></label><button class="btn pri" type="button" data-a="wdsave" style="justify-self:start">${tr("Save")}</button></section>
  ${past.length ? `<h2 class="h2" style="margin-top:18px">${tr("Past days")}</h2><div class="list">${past.map(x => `<button class="li" type="button" data-a="wdd" data-v="${x.day}"><span class="tb inc">📖</span><div class="tx"><b>${dayName(x.day)}</b><span class="note wclip" dir="auto">${esc(x.text)}</span></div></button>`).join("")}</div>` : ""}`;
}
function wIdeas() {
  const l = D.wolf.filter(x => x.k === "idea").sort((a, b) => b.at - a.at);
  return `<form class="stack panel" id="wiF" style="margin-bottom:14px"><textarea name="t" rows="3" maxlength="3000" dir="auto" placeholder="💡 ${tr("A new idea for the future…")}" aria-label="${tr("A new idea for the future…")}" required></textarea><button class="btn pri" type="submit" style="justify-self:start">${I.plus}${tr("Save idea")}</button></form>
  ${l.length ? `<div class="list">${l.map(x => `<button class="li" type="button" data-a="wiedit" data-v="${x.id}"><span class="tb pack">💡</span><div class="tx"><b dir="auto" class="wclip">${esc(x.text)}</b><span class="note">${fmtDate(x.at)}</span></div></button>`).join("")}</div>` : empty(tr("No ideas yet"))}`;
}
function wIdeaDlg(id) {
  const x = D.wolf.find(y => y.id === id); if (!x) return;
  openDlg(`<form class="dlg" id="wieF" data-id="${id}">${dhead("💡 " + tr("Idea"))}<div class="in"><textarea name="t" rows="8" maxlength="3000" dir="auto">${esc(x.text)}</textarea><p class="note" style="margin:0">${fmtDate(x.at)}</p></div>
    <footer><button class="btn no" type="button" data-a="widel" data-v="${id}">${I.trash}</button><button class="btn pri" type="submit">${tr("Save")}</button></footer></form>`);
}
function wMoney() {
  const months = [0, 1, 2].map(i => addMonths(som(), -i)), m = months[U.wm || 0], f = m.getTime(), t = addMonths(m, 1).getTime();
  const list = D.wolf.filter(x => x.k === "money" && x.at >= f && x.at < t).sort((a, b) => b.at - a.at);
  const inn = list.filter(x => x.in).reduce((s, x) => s + x.amount, 0), out = list.filter(x => !x.in).reduce((s, x) => s + x.amount, 0);
  const all = D.wolf.filter(x => x.k === "money").reduce((s, x) => s + (x.in ? x.amount : -x.amount), 0);
  const byCat = {}; for (const x of list) if (!x.in) byCat[x.cat] = (byCat[x.cat] || 0) + x.amount;
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  return `<div class="row" style="justify-content:space-between;margin-bottom:12px">${seg("wm", U.wm || 0, months.map((x, i) => [i, fmtMonth(x)]))}</div>
  <div class="row" style="gap:8px;margin-bottom:14px"><button class="btn go" type="button" data-a="wmadd" data-v="in" style="flex:1">${I.plus}${tr("Money in")}</button><button class="btn no" type="button" data-a="wmadd" data-v="out" style="flex:1">− ${tr("Money out")}</button></div>
  <div class="big">${fig(tr("In"), inn)}${fig(tr("Out"), out, "red")}${fig(tr("Left this month"), inn - out, "hero" + (inn - out < 0 ? " neg" : ""))}${fig(tr("All my money"), all)}</div>
  ${cats.length ? `<section class="panel" style="margin-bottom:14px"><h2 class="h2" style="margin-top:0">${tr("Where it went")}</h2>${cats.map(([c, v]) => `<div class="wcat"><span>${tr(c)}</span><b dir="ltr">${num(v)}</b><i style="width:${Math.round(v / out * 100)}%"></i></div>`).join("")}</section>` : ""}
  ${list.length ? `<div class="list">${list.map(x => `<button class="li" type="button" data-a="wmedit" data-v="${x.id}"><span class="tb ${x.in ? "inc" : "exp"}">${x.in ? "+" : "−"}</span><div class="tx"><b>${tr(x.cat)}</b><span class="note">${fmtDate(x.at)}${x.note ? " · " + esc(x.note) : ""}</span></div><b class="${x.in ? "up" : "dn"}" dir="ltr">${x.in ? "+" : "−"}${num(x.amount)}</b></button>`).join("")}</div>` : empty(tr("Nothing yet"))}`;
}
function wMoneyDlg(id, dir) {
  const x = id ? D.wolf.find(y => y.id === id) : {id:"", in:dir === "in", at:Date.now(), cat:dir === "in" ? WIN[0] : WOUT[0], amount:"", note:""};
  const d = new Date(x.at), dv = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  openDlg(`<form class="dlg" id="wmF" data-id="${x.id}" data-in="${x.in ? 1 : ""}">${dhead(x.in ? tr("Money in") : tr("Money out"))}<div class="in">
    <label class="f">${tr("Amount")} (IQD)<input type="number" inputmode="numeric" name="amount" value="${x.amount}" min="0" step="1000"></label>
    <label class="f">${tr("Type")}<select name="cat">${(x.in ? WIN : WOUT).map(c => `<option value="${c}" ${c === x.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <label class="f">${tr("Date")}<input type="date" name="date" value="${dv}"></label>
    <label class="f">${tr("Note")}<input type="text" name="note" value="${esc(x.note)}" dir="auto"></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-a="wmdel" data-v="${id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="wmsave">${tr("Save")}</button></footer></form>`);
}

/* Packages and courses */
let PD = null;
function packDlg(id) {
  if (id !== undefined) { const p = id ? pack(id) : null; PD = p ? JSON.parse(JSON.stringify(p)) : {id:"", name:"", stage:1, price:0, desc:"", on:true, items:[[D.products[0].id, 1]]}; }
  const opts = sel => D.products.map(x => `<option value="${x.id}" ${x.id === sel ? "selected" : ""}>${esc(x.name)}</option>`).join("");
  openDlg(`<form class="dlg" id="packF">${dhead(tr("Package"))}<div class="in">
    <label class="f">${tr("Name")}<input type="text" data-i="pd" data-k="name" value="${esc(PD.name)}" dir="ltr"></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Stage")}<select data-i="pdst">${STAGES.map(s => `<option value="${s}" ${PD.stage === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
    <label class="f">${tr("Sell price")}<input type="number" inputmode="numeric" data-i="pd" data-k="price" value="${PD.price || ""}" min="0" step="500"></label></div>
    ${PD.items.map(([pid, q], i) => `<div class="pick" style="margin:0"><select data-i="pdl" data-n="${i}" data-k="0" aria-label="${tr("Item")}" dir="ltr">${opts(pid)}</select><input type="number" inputmode="numeric" min="1" data-i="pdl" data-n="${i}" data-k="1" value="${q}" style="width:70px;flex:none" aria-label="${tr("Qty")}"><button class="x" type="button" data-a="pdrm" data-v="${i}" aria-label="${tr("Remove")}">×</button></div>`).join("")}
    <button class="btn" type="button" data-a="pdadd">${I.plus}${tr("Item")}</button>
    <p class="note" id="pdsum" dir="ltr">${pdSum()}</p>
    <label class="ck"><input type="checkbox" data-i="pdon" ${PD.on ? "checked" : ""}> ${tr("Show in shop")}</label></div>
    <footer>${PD.id ? `<button class="btn no" type="button" data-a="pdel">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="psave">${tr("Save")}</button></footer></form>`);
}
const pdSum = () => `Items ${num(packValue(PD))} IQD · cost ${num(packCost(PD))} IQD`;
function courseDlg(id) {
  const c = id ? course(id) : {id:"", title:"", aud:"doctor", stage:0, price:0, cost:0, url:"", desc:"", on:true};
  openDlg(`<form class="dlg" id="courseF" data-id="${c.id}">${dhead(tr("Course"))}<div class="in">
    <label class="f">${tr("Name")}<input type="text" name="title" value="${esc(c.title)}" dir="auto"></label>
    <label class="f">${tr("For")}<select name="aud"><option value="doctor:0" ${c.aud === "doctor" ? "selected" : ""}>${tr("Doctors")}</option><option value="student:0" ${c.aud === "student" && !c.stage ? "selected" : ""}>${tr("Students")}</option>${STAGES.map(s => `<option value="student:${s}" ${c.aud === "student" && c.stage === s ? "selected" : ""}>${tr("Students")} · ${tr("Stage {0}", s)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Sell price")}<input type="number" inputmode="numeric" name="price" value="${c.price || ""}" min="0" step="500" placeholder="0"></label><label class="f">${tr("Cost")}<input type="number" inputmode="numeric" name="cost" value="${c.cost || ""}" min="0" step="500" placeholder="0"></label></div>
    <label class="f">${tr("Link")}<input type="url" name="url" value="${esc(c.url)}" placeholder="https://" dir="ltr"></label>
    <label class="f">${tr("Note")}<textarea name="desc" dir="auto">${esc(c.desc)}</textarea></label>
    <label class="ck"><input type="checkbox" name="on" ${c.on ? "checked" : ""}> ${tr("Show in shop")}</label></div>
    <footer>${c.id ? `<button class="btn no" type="button" data-a="cdel" data-v="${c.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-a="csave">${tr("Save")}</button></footer></form>`);
}

/* ---------- Dialogs for customers ---------- */
function prodDlg(id) {
  const p = prod(id); if (!p) return; const st = Math.max(0, p.stock);
  openDlg(`<div class="dlg">${dhead(`<span dir="ltr" class="en">${esc(p.name)}</span>`)}<div class="in"><img src="${esc(p.img)}" alt="" class="big-img">${p.desc ? `<p>${esc(p.desc)}</p>` : ""}${p.was > p.price ? `<div class="tot"><span>${tr("Before")}</span><s dir="ltr">${moneyT(p.was)}</s></div>` : ""}<div class="tot g"><span>${tr("Price")}</span><span>${money(p.price)}</span></div></div>
  <footer><button class="btn pri" type="button" data-a="cadd" data-v="item:${p.id}" ${st ? "" : "disabled"}>${I.cart}${tr("Add")}</button></footer></div>`);
}
function kitDlg(id) {
  const p = pack(id); if (!p) return; const v = packValue(p), a = avail("pack", id);
  openDlg(`<div class="dlg">${dhead(`<span dir="ltr">${esc(p.name)}</span>`)}<div class="in"><div class="list">${p.items.map(([i, q]) => { const x = prod(i); return x ? `<div class="li">${thumb("item", x)}<div class="tx"><b dir="ltr" class="en">${esc(x.name)}</b></div><b>× ${q}</b></div>` : ""; }).join("")}</div>
  ${v > p.price ? `<div class="tot"><span>${tr("One by one")}</span><s dir="ltr">${moneyT(v)}</s></div>` : ""}<div class="tot g"><span>${tr("Price")}</span><span>${money(p.price)}</span></div></div>
  <footer><button class="btn pri" type="button" data-a="cadd" data-v="pack:${id}" ${a ? "" : "disabled"}>${a ? tr("Add") : tr("Sold out")}</button></footer></div>`);
}
function cartDlg() {
  const lines = cartLines();
  if (!lines.length) return openDlg(`<div class="dlg">${dhead(tr("Cart"))}<div class="in">${empty(tr("Cart is empty"))}</div></div>`);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  openDlg(`<div class="dlg">${dhead(tr("Cart"))}<div class="in"><div class="list">${lines.map((l, i) => `<div class="li">${thumb(l.kind, l.r)}<div class="tx"><b dir="ltr" class="en">${esc(l.name)}</b><span class="note" dir="ltr">${moneyT(l.qty * l.price)}</span></div><div class="qty" dir="ltr"><button type="button" data-a="cq" data-v="${i}:-1" aria-label="−">−</button><span>${l.qty}</span><button type="button" data-a="cq" data-v="${i}:1" aria-label="+">+</button></div></div>`).join("")}</div>
    <div class="tot g"><span>${tr("Total")}</span><span>${money(total)}</span></div>
    ${CF.method === "delivery" ? `<label class="f">${tr("Address")}<input type="text" data-i="cf" data-k="address" value="${esc(CF.address)}" dir="auto"></label>` : ""}
    <label class="f">📍 ${tr("City")}<select data-i="cf" data-k="city">${cityOpts(CF.city ?? ME.city ?? "")}</select></label>
    ${lines.some(l => l.kind !== "course") && !inKRG(CF.city ?? ME.city) ? `<p class="banner warn">🚚 ${tr("We send items only in Kurdistan: Sulaymaniyah, Erbil, Duhok and their towns. Courses are open to everyone.")}</p>` : ""}
    <label class="f">${tr("Phone")}<input type="tel" data-i="cf" data-k="phone" value="${esc(CF.phone ?? ME.phone)}" inputmode="tel" dir="ltr"></label>
    <label class="f">${tr("Note")}<input type="text" data-i="cf" data-k="note" value="${esc(CF.note)}" dir="auto"></label></div>
    <footer><button class="btn pri" type="button" data-a="send">${tr("Send order")}</button></footer></div>`);
}
let INSTALL = null; window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); INSTALL = e; });
function menuDlg() {
  const staff = !!PAGES[ME.role] && ME.role !== "rep" && ME.role !== "washer", owner = isOwner();
  const li = (a, ic, label, v = "", cls = "") => `<button class="li ${cls}" type="button" data-a="${a}" data-v="${v}">${I[ic]}<div class="tx"><b>${label}</b></div></button>`;
  openDlg(`<div class="dlg menu">${dhead(esc(ME.name))}<div class="in"><p class="muted">${roleName(ME.role)}${ME.role === "student" ? " · " + tr("Stage {0}", ME.stage) : ""} · <span dir="ltr">${esc(ME.email)}</span></p>
    ${hxMode() ? "" : langBtns()}
    ${owner ? `<h3 class="h2" style="margin-top:6px">👁 ${tr("See as")}</h3><div class="asgrid">${D.users.filter(u => u.role !== "owner" && !u.demo && (u.role === "admin" || u.role === "rep" || u.role === "washer" || u.role === "family" || (u.role === "doctor" && u.speaker) || u.seller)).map(u => `<button class="btn" type="button" data-a="viewas" data-v="${u.id}"><b>${esc(u.name)}</b><small>${u.speaker ? "🎤 " + tr("Speaker") : u.seller ? "🎟️ " + tr("Seller") : roleName(u.role)}</small></button>`).join("")}
      <button class="btn" type="button" data-a="viewdemo" data-v="doctor"><b>${tr("Doctor")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="student"><b>${tr("Student")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="washer"><b>🚗 ${tr("Car wash worker")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="admin"><b>👔 ${tr("Admin")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="rep"><b>🧑‍💼 ${tr("Rep")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="family"><b>👨‍👩‍👦 ${tr("Family")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="speaker"><b>🎤 ${tr("Speaker")}</b><small>${tr("Example")}</small></button><button class="btn" type="button" data-a="viewdemo" data-v="seller"><b>🎟️ ${tr("Seller")}</b><small>${tr("Example")}</small></button></div>` : ""}
    <div class="list">
      ${hxMode() && (!PAGES[ME.role] || owShop()) ? `<a class="li" href="#orders" data-a="close">${I.orders}<div class="tx"><b>${tr("My orders")}</b><span>${tr("Your orders and their status")}</span></div></a>` : ""}
      ${staff ? `<a class="li" href="#shop" data-a="close">${I.shop}<div class="tx"><b>${tr("Customer view")}</b></div></a>` : ""}
      ${ME ? `<button class="li" type="button" data-a="myhero"><span class="hmenu">${heroSVG({...hdef(), ...(ME.hero || {}), role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}, {mini:true})}</span><div class="tx"><b>${tr("My character")}</b><span>${tr("Change your face, hair and colour")}</span></div></button>` : ""}
      ${ME.role === "student" ? `<button class="li" type="button" data-a="streq">${I.stage}<div class="tx"><b>${tr("Stage {0}", ME.stage || 1)}</b><span>${ME.stageReq && ME.stageReq.to ? "⏳ " + tr("Waiting for Vertex to approve stage {0}", ME.stageReq.to) : tr("Ask to change your stage")}</span></div></button>` : ""}${false ? `<div class="li">${I.stage}<div class="tx"><b>${tr("Stage")}</b></div><select data-i="mystage" style="width:90px">${STAGES.map(s => `<option value="${s}" ${ME.stage === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>` : ""}
      ${owner ? li("csv", "file", tr("Excel: sales"), "tx") + li("csv", "file", tr("Excel: stock"), "stock") + li("csv", "file", tr("Excel: spends"), "exp") + li("json", "pdf", tr("Backup")) + `<label class="li" style="cursor:pointer;position:relative">${I.file}<div class="tx"><b>${tr("Restore backup")}</b></div><input type="file" accept=".json,application/json" data-i="restore" class="vh"></label>` : ""}
      ${hxMode() ? `<button class="li" type="button" data-sx="pal"><i class="lem">🎨</i><div class="tx"><b>${tr("Theme")}</b><span>${tr("Choose your colours")}</span></div></button>${INSTALL ? `<button class="li" type="button" data-a="install"><i class="lem">📲</i><div class="tx"><b>${tr("Install the app")}</b><span>${tr("Open Vertex from your home screen")}</span></div></button>` : ""}` : ""}
      ${ME.role === "doctor" || ME.role === "student" ? "" : li("mypw", "key", tr("Change password"))}
      ${owner && !REAL ? li("wipeall", "trash", tr("Remove all accounts (keep me)"), "", "red") : ""}
      ${owner ? li("fresh", "trash", tr("Delete all data"), "", "red") : ""}
      ${REAL ? li("asback", "back", tr("Back to my account")) : li("out", "out", tr("Sign out"), "", "red")}${!REAL && (ME.role === "doctor" || ME.role === "student") ? li("delacc", "trash", tr("Delete my account"), "", "red") : ""}<a class="li" href="privacy.html" target="_blank" rel="noopener">${I.file}<div class="tx"><b>${tr("Privacy")}</b></div></a>
    </div></div></div>`);
}
function pwDlg() {
  openDlg(`<form class="dlg" id="pwF">${dhead(tr("Change password"))}<div class="in"><label class="f">${tr("Old password")}<input type="password" name="old" autocomplete="current-password" dir="ltr"></label><label class="f">${tr("New password")}<input type="password" name="pw" autocomplete="new-password" dir="ltr"></label></div><footer><button class="btn pri" type="button" data-a="pwsave">${tr("Save")}</button></footer></form>`);
}

/* ---------- PDF receipt ---------- */
const LOGO = new Image(); LOGO.src = "img/logo.jpg";
function rcCanvas(t) {
  const W = 1240, P = 90, c = document.createElement("canvas"), x = c.getContext("2d");
  const F = (w, s) => `${w} ${s}px -apple-system, "Helvetica Neue", Helvetica, Arial, "Noto Sans Arabic", sans-serif`;
  const d = dict(), L = k => d && d["pdf:" + k] ? d["pdf:" + k] : "", two = !!d;
  const cQ = W - P - 430, cP = W - P - 230, cT = W - P, nameW = cQ - 90 - P;
  /* draw an English label, and its translation just under it */
  const lab = (k, px, py, align, size, color, w = 700) => {
    x.textAlign = align; x.fillStyle = color; x.font = F(w, size); x.fillText(k, px, py);
    const l = L(k); if (l) { x.font = F(500, Math.round(size * 0.9)); x.fillText(l, px, py + size + 6); }
  };
  const ex = two ? 32 : 0;
  x.font = F(500, 30);
  const wrap = s => { const out = []; let cur = ""; for (const w of String(s).split(/\s+/)) { const tt = cur ? cur + " " + w : w; if (x.measureText(tt).width > nameW && cur) { out.push(cur); cur = w; } else cur = tt; } if (cur) out.push(cur); return out.length ? out : [""]; };
  const rows = t.lines.map(l => ({l, ws:wrap(l.name)}));
  const rowsH = rows.reduce((s, r) => s + r.ws.length * 38 + 30, 0) + (t.fee ? 68 : 0) + (t.disc ? 136 : 0);
  const H = Math.max(1754, 700 + 3 * ex + rowsH + 420);
  c.width = W; c.height = H;
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#0b63c5"; x.fillRect(0, 0, W, 16);
  let y = P;
  if (LOGO.complete && LOGO.naturalWidth) { const h = 120, w = Math.min(380, LOGO.naturalWidth * h / LOGO.naturalHeight); x.drawImage(LOGO, P, y, w, h); }
  else { x.fillStyle = "#0b1b33"; x.font = F(800, 44); x.textAlign = "left"; x.fillText("Vertex Dental Supply", P, y + 70); }
  lab(t.type === "buy" ? "PURCHASE" : "RECEIPT", W - P, y + 52, "right", 54, "#0b1b33", 800);
  x.font = F(600, 30); x.fillStyle = "#5b6878"; x.textAlign = "right";
  x.fillText("No. " + t.id, W - P, y + 100 + 2 * ex);
  x.fillText(new Date(t.at).toLocaleString("en-GB", {day:"numeric", month:"long", year:"numeric", hour:"2-digit", minute:"2-digit"}), W - P, y + 140 + 2 * ex);
  y += 200 + 2 * ex;
  x.fillStyle = "#e3e8ef"; x.fillRect(P, y, W - 2 * P, 3); y += 60;
  lab(t.type === "buy" ? "SUPPLIER" : "BILL TO", P, y, "left", 26, "#5b6878");
  if (t.type !== "buy") lab("SOLD BY", W - P, y, "right", 26, "#5b6878");
  y += 48 + ex; x.fillStyle = "#0e1a2b"; x.font = F(700, 36);
  x.textAlign = "left"; x.fillText(t.party || "—", P, y);
  x.textAlign = "right"; if (t.type !== "buy") x.fillText(t.channel === "online" ? "Online shop" : ((user(t.by) || {}).name || "Vertex Dental"), W - P, y);
  y += 42; x.font = F(500, 28); x.fillStyle = "#5b6878"; x.textAlign = "left";
  if (t.phone) x.fillText(t.phone, P, y);
  if (t.address || t.city) { y += 38; x.fillText([t.city, t.address].filter(Boolean).join(" · "), P, y); }
  y += 70;
  x.fillStyle = "#f4f7fb"; x.fillRect(P, y - 46, W - 2 * P, 68 + ex);
  lab("ITEM", P + 20, y, "left", 24, "#5b6878"); lab("QTY", cQ, y, "right", 24, "#5b6878"); lab("PRICE", cP, y, "right", 24, "#5b6878"); lab("TOTAL", cT - 20, y, "right", 24, "#5b6878");
  y += 70 + ex;
  for (const r of rows) {
    x.fillStyle = "#0e1a2b"; x.font = F(500, 30); x.textAlign = "left";
    r.ws.forEach((w, i) => x.fillText(w, P + 20, y + i * 38));
    x.textAlign = "right"; x.fillText(String(r.l.qty), cQ, y); x.fillText(num(r.l.price), cP, y); x.font = F(700, 30); x.fillText(num(r.l.qty * r.l.price), cT - 20, y);
    y += r.ws.length * 38 - 8; x.fillStyle = "#e3e8ef"; x.fillRect(P, y, W - 2 * P, 2); y += 38 + 8;
  }
  if (t.fee) { x.fillStyle = "#0e1a2b"; x.font = F(500, 30); x.textAlign = "left"; x.fillText("Delivery", P + 20, y); x.textAlign = "right"; x.fillText(num(t.fee), cT - 20, y); y += 68; }
  if (t.disc) {
    lab("SUBTOTAL", W / 2 + 28, y, "left", 28, "#5b6878"); x.textAlign = "right"; x.fillStyle = "#0e1a2b"; x.font = F(700, 30); x.fillText(num(t.sub) + " IQD", W - P - 28, y); y += 68;
    lab("DISCOUNT", W / 2 + 28, y, "left", 28, "#5b6878"); x.textAlign = "right"; x.fillStyle = "#c43a2b"; x.font = F(700, 30); x.fillText("− " + num(t.disc) + " IQD", W - P - 28, y); y += 68;
  }
  y += 30;
  x.fillStyle = "#0b1b33"; x.fillRect(W / 2, y - 56, W / 2 - P, 90 + ex);
  lab("TOTAL", W / 2 + 28, y, "left", 30, "#fff");
  x.fillStyle = "#fff"; x.font = F(800, 40); x.textAlign = "right"; x.fillText(num(t.total + (t.fee || 0)) + " IQD", W - P - 28, y + 2);
  y += 110 + ex;
  lab(t.paid ? "PAID" : "NOT PAID", W - P - 28, y, "right", 34, t.paid ? "#0d7f57" : "#c43a2b", 800);
  lab("Thank you · Vertex Dental Supply", W / 2, H - 110, "center", 28, "#5b6878", 600);
  return c;
}
function canvasPDF(c) {
  const bin = atob(c.toDataURL("image/jpeg", 0.88).split(",")[1]), img = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) img[i] = bin.charCodeAt(i);
  const pw = 595.28, ph = +(pw * c.height / c.width).toFixed(2), enc = new TextEncoder(), parts = [], offs = [];
  let len = 0;
  const add = p => { const b = typeof p === "string" ? enc.encode(p) : p; parts.push(b); len += b.length; };
  const obj = (n, s) => { offs[n] = len; add(`${n} 0 obj\n${s}\nendobj\n`); };
  add("%PDF-1.4\n"); add(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  offs[4] = len; add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`); add(img); add("\nendstream\nendobj\n");
  const cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  obj(5, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  const xref = len;
  let s = "xref\n0 6\n0000000000 65535 f \n"; for (let i = 1; i <= 5; i++) s += String(offs[i]).padStart(10, "0") + " 00000 n \n";
  add(s + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, {type:"application/pdf"});
}
function savePDF(t) {
  const name = `Vertex-${t.id}.pdf`, blob = canvasPDF(rcCanvas(t));
  let file = null; try { file = new File([blob], name, {type:"application/pdf"}); } catch {}
  if (file && navigator.canShare && navigator.canShare({files:[file]})) {
    navigator.share({files:[file], title:name}).catch(e => { if (e && e.name !== "AbortError") dl(); });
    return;
  }
  dl();
  function dl() { const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); }
}

/* ---------- Files ---------- */
function download(name, text, type) { const url = URL.createObjectURL(new Blob([text], {type})); const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); }
const csvCell = v => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const csv = rows => "﻿" + rows.map(r => r.map(csvCell).join(",")).join("\n");
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const isoT = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
function shrink(file) {
  return new Promise((ok, no) => { const fr = new FileReader(); fr.onerror = no; fr.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", 0.82)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
}
const newPid = () => "i" + (D.products.reduce((m, x) => Math.max(m, +x.id.slice(1) || 0), 0) + 1);

/* ---------- Actions ---------- */
const A = {
  close: closeDlg,
  lang(v) { lang = LANGS.some(x => x[0] === v) ? v : "en"; try { localStorage.setItem("vd-lang", lang); } catch {} applyLang(); closeDlg(); render(); },
  pweye(v, b) { const i = b.parentNode.querySelector("input"); if (!i) return; const show = i.type === "password"; i.type = show ? "text" : "password"; b.classList.toggle("on", show); },
  atab(v) { if (U.tab === v) return; U.tab = v; U.err = ""; U.aok = ""; render(); },
  async gin(v, b) { if (b) { b.disabled = true; b.classList.add("busy"); } if (navigator.vibrate) try { navigator.vibrate([15, 40, 25]); } catch {} AUTHHOLD = true; const e = await googleIn("doctor", 1); U.err = e;
    await authDone(!e && (ME || NEWU) && !NEEDV); },
  who(v) { U.who = v; render(); },
  ustage(v) { U.stage = +v; render(); },
  menu: menuDlg,
  async vcheck(v, b) { b.disabled = true; U.err = ""; const ok = await checkVerified().catch(() => false); if (!ok) { U.err = tr("Not opened yet. Open the link in your email first."); render(); return; } location.hash = "#shop"; toast(tr("Welcome, {0}", ME.name)); render(); },
  async vsend(v, b) { b.disabled = true; try { await sendCheck(); toast(tr("Sent. Check your email.")); } catch (e) { toast(authErr(e)); } b.disabled = false; },
  async forgot(v, b) { const e = $("#authF").elements.email.value.trim(); U.aem = e; U.aok = ""; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { U.err = tr("Write your email first, then tap Forgot password."); render(); return; }
    if (b) { b.disabled = true; b.textContent = "…"; } const err = await resetPw(e); U.err = err; U.aok = err ? "" : e.toLowerCase(); render(); },
  viewas(v) { const u = user(v); if (!u || !isOwner()) return; REAL = ME; ME = u; try { localStorage.setItem(KEY + "-as", u.id); } catch {} U.sn = 40; loadCart(); closeDlg(); location.hash = PAGES[u.role] ? HOME(u.role) : u.speaker ? "#mycourse" : u.seller ? "#reg" : "#home"; render(); toast("👁 " + u.name); },
  viewdemo(v) {
    const id = "u-demo-" + v; let u = user(id);
    const NM = {doctor:"Example Doctor", washer:"Example Car wash worker", student:"Example Student", admin:"Example Admin", rep:"Example Rep", family:"Example Family", speaker:"Example Speaker", seller:"Example Seller"};
    if (!u) { u = {id, name:NM[v] || "Example", perms:v === "washer" ? ["xd"] : [], email:id + "@example", phone:"", role:v === "speaker" || v === "seller" ? "doctor" : v, stage:v === "student" ? 1 : 0, target:0, on:true, demo:true, at:Date.now(), ...(v === "speaker" ? {speaker:true} : v === "seller" ? {seller:true} : {})}; D.users.push(u); save(); }
    A.viewas(id);
  },
  delacc() {   // stores ask for this: the person removes their own account and their private data
    openDlg(`<div class="dlg">${dhead("🗑️ " + tr("Delete my account"))}<div class="in"><p>${tr("Your account, your profile, your patients and your planner will be deleted for ever. Orders stay in our records for accounting.")}</p></div>
      <footer><button class="btn" type="button" data-a="close">${tr("Cancel")}</button><button class="btn no" type="button" data-a="delacc2">${I.trash}${tr("Delete for ever")}</button></footer></div>`); },
  async delacc2(v, b) {
    if (!arm(b) || REAL || !(ME.role === "doctor" || ME.role === "student")) return; b.disabled = true;
    const db = FB.db, id = ME.id;
    try {
      const cl = await db.collection("clinic").where("by", "==", id).get(); for (const d of cl.docs) await d.ref.delete();
      await db.collection("users").doc(id).delete();
      try { await FB.auth.currentUser.delete(); } catch (e) { if (e.code === "auth/requires-recent-login") { await FB.auth.currentUser.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider()); await FB.auth.currentUser.delete(); } else throw e; }
      try { Object.keys(localStorage).filter(k => k.includes(id) || k.startsWith(KEY)).forEach(k => localStorage.removeItem(k)); } catch {}
      closeDlg(); toast("✓ " + tr("Your account is deleted.")); setTimeout(() => location.reload(), 1200);
    } catch (e) { console.warn(e); b.disabled = false; toast(tr("Could not delete. Try again.")); }
  },
  asback() { if (!REAL) return; ME = REAL; REAL = null; try { localStorage.removeItem(KEY + "-as"); } catch {} loadCart(); closeDlg(); location.hash = HOME("owner"); render(); },
  out() { if (REAL) return A.asback(); signOut(); U.who = "doctor"; U.tab = "in"; U.err = ""; CART = []; D2.sell = newDraft(); D2.buy = newDraft(); closeDlg(); location.hash = ""; render(); },
  mypw: pwDlg,
  async pwsave() { const f = $("#pwF"); if (f.elements.pw.value.length < 6) return toast(tr("Password needs at least 6 characters.")); const err = await setPassword(REAL || ME, f.elements.pw.value, f.elements.old.value); if (err) return toast(err); closeDlg(); toast("✓"); },
  cat(v) { U.cat = v; render(); },
  ccat(v) { U.ccat = v; render(); },
  catview: v => catDlg(v),
  cat2rc(v) {
    const d = D2.sell, ex = d.lines.find(l => l.kind === "item" && l.ref === v), p = prod(v); if (!p) return;
    if (ex) ex.qty++; else d.lines.push({kind:"item", ref:v, qty:1, price:p.price});
    const s = shortage(d.lines); if (s) { if (ex) ex.qty--; else d.lines.pop(); return toast(s); }
    closeDlg(); toast(`✓ ${p.name} · ${tr("New receipt")} (${d.lines.length})`);
  },
  pview: v => prodDlg(v),
  kview: v => kitDlg(v),
  sstage(v) { U.sstage = +v; render(); },
  view(v) { U.view = v; const h = location.hash.slice(1); if (!custTabs().some(t => t[0] === h)) location.hash = "#shop"; else render(); },
  cart: cartDlg,
  cadd(v) {
    if (PAGES[ME.role] && !(owShop() && route().k === "store")) {
      const [k2, id2] = v.split(":"); if (k2 === "course") return toast(tr("Sold out"));
      const d = D2.sell, r = ref(k2, id2), ex = d.lines.find(l => l.kind === k2 && l.ref === id2); if (!r) return;
      if (ex) ex.qty++; else d.lines.push({kind:k2, ref:id2, qty:1, price:r.price});
      const s2 = shortage(d.lines); if (s2) { if (ex) ex.qty--; else d.lines.pop(); return toast(s2); }
      closeDlg(); return toast(`✓ ${refName(k2, r)} · ${tr("New receipt")} (${d.lines.length})`);
    }
    const [k, id] = v.split(":"), c = CART.find(x => x.kind === k && x.ref === id);
    const trial = CART.map(x => ({...x})); const t = trial.find(x => x.kind === k && x.ref === id); if (t) t.qty++; else trial.push({kind:k, ref:id, qty:1});
    const s = shortage(trial); if (s) return toast(s);
    if (c) c.qty++; else CART.push({kind:k, ref:id, qty:1});
    saveCart(); toast(`✓ ${refName(k, ref(k, id))}`); closeDlg(); render();
  },
  farch() { famArch(); },
  wsvc(v) { const f = $("#washF"); if (f) { WF.car = f.elements.car.value; } const x = D.xdust.find(y => y.id === v); if (!x) return; if (WF.svc === v) { WF.svc = ""; WF.price = ""; } else { WF.svc = v; WF.price = String(x.price || ""); } render(); },
  xwdel(v, b) { if (!arm(b)) return; D.xdust = D.xdust.filter(x => x.id !== v); save(); render(); },
  xwtab(v) { U.xw = v; render(); scrollTo(0, 0); },
  xwm(v) { U.xm = +v; render(); },
  xwnew() { xwDlg("wash"); },
  xwsp() { xwDlg("spend"); },
  wsvc2(v, b) { const f = $("#washF"), x = D.xdust.find(y => y.id === v); if (!f || !x) return; const on = b.getAttribute("aria-pressed") !== "true";
    f.querySelectorAll("[data-a=wsvc2]").forEach(c => c.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", String(on)); WF.svc = on ? v : ""; f.elements.price.value = on ? (x.price || "") : ""; },
  xwtt(v) { const f = $("#wtaskF"), t = f ? f.elements.text.value : ""; U.xwtt = v; render(); const g = $("#wtaskF"); if (g) g.elements.text.value = t; },
  xwup(v) { const st = D.xdust.filter(x => x.k === "step").sort((a, b) => (a.n || 0) - (b.n || 0) || (a.at || 0) - (b.at || 0)), i = st.findIndex(x => x.id === v); if (i < 1) return;
    [st[i - 1], st[i]] = [st[i], st[i - 1]]; st.forEach((x, j) => { x.n = j + 1; }); save(); render(); },
  xwsave() { const sv = D.xdust.find(x => x.id === WF.svc), n = D.xdust.filter(x => x.k === "step").length;
    const cut = ME.cut ?? 30, price = +WF.price; D.xdust.push({by:ME.id, byName:ME.name, at:Date.now(), id:uid("w"), k:"wash", svc:sv ? sv.name : "", car:WF.car, price, cut, steps:n}); WF.svc = ""; WF.car = ""; WF.price = ""; WF.ok = {}; closeDlg(); save(); render(); toast("🚗 ✓ · 💵 " + tr("+{0} IQD for you", num(Math.round(price * cut / 100)))); },
  xwpay(v) { const u = user(v); if (!u) return; const c = xdCash(u);
    openDlg(`<form class="dlg" id="xpayF" data-v="${u.id}">${dhead("💵 " + tr("Take the money"))}<div class="in stack">
      <p><b>${esc(u.name)}</b></p>
      <div class="list"><div class="li"><div class="tx"><b>${tr("With them")}</b></div><b dir="ltr">${num(c.held)}</b></div><div class="li"><div class="tx"><b>${tr("Their share")}</b><span class="note">${tr("They keep this")}</span></div><b dir="ltr" class="dn">−${num(c.share)}</b></div></div>
      <label class="f">${tr("Money you take (IQD)")}<input type="number" inputmode="numeric" name="amount" value="${Math.max(0, c.owe)}" step="250" min="0" dir="ltr"></label>
      <p class="note">${tr("After this, their cash goes back to 0 and the money is counted as received by Vertex.")}</p></div>
      <footer><button class="btn" type="button" data-a="close">${tr("Cancel")}</button><button class="btn pri" type="button" data-a="xwpay2">✓ ${tr("Received")}</button></footer></form>`); },
  xwpay2() { const f = $("#xpayF"); if (!f) return; const u = user(f.dataset.v); if (!u) return; const c = xdCash(u), amount = Math.round(+f.elements.amount.value || 0);
    u.xh = [...(u.xh || []), {at:Date.now(), amount, keep:c.share, by:ME.name}]; save(); closeDlg(); render(); toast("💵 ✓ " + num(amount) + " IQD"); },
  async install() { if (!INSTALL) return; closeDlg(); INSTALL.prompt(); try { await INSTALL.userChoice; } catch {} INSTALL = null; },
  a2hs() { localStorage.setItem("vx-a2hs", "1"); render(); },
  again(v) {   // put the same items in the cart again (skips what is gone or sold out)
    const t = D.tx.find(x => x.id === v); if (!t) return; let n = 0;
    for (const l of t.lines || []) { const r = ref(l.kind, l.ref); if (!r || r.on === false) continue;
      const trial = CART.map(x => ({...x})), c = trial.find(x => x.kind === l.kind && x.ref === l.ref); if (c) c.qty += l.qty; else trial.push({kind:l.kind, ref:l.ref, qty:l.qty});
      if (shortage(trial)) continue; CART = trial; n++; }
    saveCart(); if (!n) return toast(tr("These items are not available now.")); render(); cartDlg();
  },
  cq(v) { const [i, d] = v.split(":").map(Number), c = CART[i]; if (!c) return; if (d > 0) { const t2 = CART.map(x => ({...x})); t2[i].qty++; const s = shortage(t2); if (s) return toast(s); } c.qty += d; if (c.qty <= 0) CART.splice(i, 1); saveCart(); cartDlg(); render(); },
  ppx(v) { PPICS.splice(+v, 1); const b = $("#ppics"); if (b) b.innerHTML = picsPrev(); },
  pzoom(v) { const [id, i] = v.split(":"), p = D.posts.find(x => x.id === id); if (!p || !p.pics) return;
    openDlg(`<div class="dlg pview">${dhead("")}<div class="in"><div class="pzs">${p.pics.map(u => `<img src="${u}" alt="">`).join("")}</div></div></div>`); const z = document.querySelector(".pzs"); if (z) z.scrollLeft = z.clientWidth * +i * (rtl() ? -1 : 1); },
  cmeth(v) { CF.method = v; cartDlg(); },
  send() {
    const lines = cartLines(); if (!lines.length) return;
    const phone = normPhone(CF.phone ?? ME.phone); if (!phone) return toast(tr("Enter a phone number, like 0770 123 4567. Outside Iraq, start with + (like +1 416 555 1234)."));
    const city = CF.city ?? ME.city ?? ""; if (!city) return toast(tr("Choose your city."));
    if (lines.some(l => l.kind !== "course") && !inKRG(city)) return toast(tr("We send items only in Kurdistan: Sulaymaniyah, Erbil, Duhok and their towns. Courses are open to everyone."));
    if (CF.method === "delivery" && CF.address.trim().length < 4) return toast(tr("Enter your address."));
    const s = shortage(lines); if (s) return toast(s);
    const t = finalize({id:next("O"), type:"sale", channel:"online", by:ME.id, at:Date.now(), lines:lines.map(mkLine), party:ME.name, phone, city, address:CF.method === "delivery" ? CF.address.trim() : "Pickup", note:CF.note.trim(), fee:0, paid:false, status:"pending"});
    D.tx.unshift(t); if (!ME.phone) ME.phone = phone; save(); CART = []; saveCart(); CF.note = "";
    openDlg(`<div class="dlg osent">${dhead("")}<div class="in"><div class="os-ok"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div><h2>${tr("Thank you!")}</h2><p>${tr("We got your order.")}</p><b class="os-id" dir="ltr">${t.id}</b><p class="note">${tr("You can follow it in My orders.")}</p></div><footer><a class="btn pri" href="#orders" data-a="close">${tr("My orders")}</a></footer></div>`);
    render();
  },
  like(v) { const p = D.posts.find(x => x.id === v); if (!p) return; const i = p.likes.indexOf(ME.id); if (i >= 0) p.likes.splice(i, 1); else p.likes.push(ME.id); save(); render(); },
  cmt(v) { U.openCmt = U.openCmt === v ? null : v; render(); },
  postdel(v, b) { if (!arm(b)) return; const p = D.posts.find(x => x.id === v); if (!p || !canDel(p)) return;
    const card = b.closest(".post"); const go = () => { D.posts = D.posts.filter(x => x.id !== v); save(); render(); toast(tr("Deleted")); };
    if (card) card.animate([{opacity:1, transform:"none"}, {opacity:0, transform:"scale(.94)"}], {duration:380, easing:"ease-in", fill:"forwards"}).onfinish = go; else go(); },
  cmtdel(v, b) { if (!arm(b)) return; const [pid, cid] = v.split(":"), p = D.posts.find(x => x.id === pid); if (!p) return; const c = (p.comments || []).find(x => x.id === cid); if (!c || !canDel(c)) return;
    p.comments = p.comments.filter(x => x.id !== cid); save(); render(); toast(tr("Deleted")); },
  report(v) { const p = D.posts.find(x => x.id === v); if (!p) return; p.reports = (p.reports || 0) + 1; save(); toast("✓"); },
  // work
  per(v) { U.per = v; render(); },
  sf(v) { U.sf = v; U.sn = 40; render(); },
  stab(v) { U.stab = v; U.sn = 40; render(); },
  dtab(v) { U.dtab = v; render(); },
  dstab(v) { U.ds = v; render(); },
  aptab(v) { U.aptab = v; render(); },
  wtab(v) { U.wtab = v; render(); },
  rday(v) { U.rd = v; render(); },
  zkopen(v) { if (v === "plan") return mxDlg(); ZK = {id:v, i:0, c:0}; zkStep(); },
  zkgame(v) { zkSet("g", v, !zkG(dayKey(), v)); chime(zkG(dayKey(), v)); render(); },
  zkgame1(v) { zkSet("g", v, true); },
  mxdone() { zkSet("d", "plan", true); MXOPEN = false; chime(true); closeDlg(); render(); },
  ztimes() { zTimesDlg(); },
  zktap() { if (!ZK || ZK.busy) return; const st = zTrip().find(x => x[0] === ZK.id)[3][ZK.i], n = st[2], by = st[5] || 1; ZK.c += by; if (navigator.vibrate) navigator.vibrate(12);
    const b = $("#zkc"); if (b) { b.textContent = ZK.c; b.closest(".zkc").style.setProperty("--p", pct(Math.min(ZK.c, n), n) + "%"); }
    if (st[6]) { if (ZK.c === n) chime(true); return; }
    if (ZK.c >= n) { ZK.busy = 1; setTimeout(() => { if (ZK) zkAdvance(true); }, 250); } },
  zknext() { if (ZK && !ZK.busy) zkAdvance(false); },
  zkfree() { if (ZK && !ZK.busy) zkAdvance(ZK.c > 0); },
  zkx() { zkXDlg(); },
  edun(v) { const [id, n] = v.split("|"), k = dayKey(); let d = eduDoc(k); if (!d) { d = {id:"edu-" + k, k:"edu", day:k, m:{}, at:Date.now()}; D.wolf.push(d); } const was = d.m[id] || 0; d.m = {...d.m, [id]:Math.max(0, was + +n)}; if (was < EDUGOAL && d.m[id] >= EDUGOAL) chime(true); save(); render(); },
  rlt(v) { const d = relGet(U.rd && U.rd <= dayKey() ? U.rd : dayKey()); d.t[v] = !d.t[v]; if (!d.t[v]) delete d.t[v]; chime(!!d.t[v]); d.t = {...d.t}; save(); render(); },
  rlnum(v) { const [f, n] = v.split("|"), d = relGet(U.rd && U.rd <= dayKey() ? U.rd : dayKey()); d[f] = Math.max(0, (d[f] || 0) + +n); save(); render(); },
  rlxadd(v) { const i = v.indexOf("|"); D.wolf.push({id:uid("w"), k:"relx", icon:v.slice(0, i), text:tr(v.slice(i + 1)), at:Date.now()}); save(); render(); if (dlg().open) zkXDlg(); },
  rlxdel(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(x => x.id !== v); save(); render(); if (dlg().open) zkXDlg(); },
  rlset() { relSetDlg(); },
  wm(v) { U.wm = +v; render(); },
  wdone(v) { const x = D.wolf.find(y => y.id === v); if (!x) return; x.done = !x.done; x.doneDay = x.done ? dayKey() : ""; save(); render(); if (MXOPEN && dlg().open) mxDlg(); },
  wdel(v) { D.wolf = D.wolf.filter(y => y.id !== v); save(); render(); if (MXOPEN && dlg().open) mxDlg(); },
  wshut(v) { const s = new Set(U.wshut || []); s.has(v) ? s.delete(v) : s.add(v); U.wshut = [...s]; render(); },
  wck(v) { const x = D.wolf.find(y => y.id === v), p = wPage(); if (!x || !p) return; const k = wWk() + "|" + p.id, s = new Set(x.dn || []); s.has(k) ? s.delete(k) : s.add(k); chime(s.has(k)); if (s.has(k) && wTasks().filter(y => wOnPage(y, p)).every(y => y === x || wDone(y, p))) setTimeout(howl, 500); x.dn = [...s].sort().slice(-300); save(); render(); },
  wpg(v) { U.wp = v; render(); },
  wsound() { WS.on = !WS.on; localStorage.setItem("wolfSound", WS.on ? "1" : "0"); if (WS.on) { musicStart(); toast("🎵"); } else musicStop(); render(); },
  whowl() { howl(); },
  zone(v) { U.zone = U.zone == v ? 0 : +v; U.zq = ""; render(); const e = $("#zlist"); if (e) e.scrollIntoView({behavior:"smooth"}); },
  mz() { U.mz = !U.mz; render(); },
  cladd() { clDlg(""); },
  cledit(v) { clDlg(v); },
  clst(v) { CL.st = v; clDlg(); },
  clvisit(v) { const x = D.team.find(y => y.id === v); if (!x) return; x.visits = [...(x.visits || []), {at:Date.now(), by:ME.id, name:ME.name}].slice(-20); if ((x.st || "new") === "new") x.st = "visit"; save(); toast("👋 ✓"); render(); },
  clsave() {
    if (!(CL.name || "").trim() && !(CL.docs || "").trim()) return toast(tr("Write the clinic or doctor name."));
    for (const k of ["name", "docs", "hours", "addr", "phone", "note"]) CL[k] = String(CL[k] || "").trim();
    CL.zone = +CL.zone || 1; CL.up = Date.now();
    const x = CL.id && D.team.find(y => y.id === CL.id);
    if (x) Object.assign(x, CL); else D.team.push({...CL, id:uid("c"), by:ME.id, byName:ME.name, at:Date.now()});
    U.zone = CL.zone; save(); closeDlg(); toast("✓"); render();
  },
  cldel(v, b) { if (!arm(b)) return; D.team = D.team.filter(y => y.id !== v); save(); closeDlg(); render(); },
  wpedit(v) { wPageDlg(v); },
  wpsave() {
    const name = (PG.name || "").trim(); if (!name) return toast(tr("Write a name."));
    const p = PG.id && D.wolf.find(x => x.k === "page" && x.id === PG.id);
    if (p) p.name = name; else { const id = uid("p"); D.wolf.push({id, k:"page", name, o:Math.max(0, ...wPages().map(x => x.o)) + 1, at:Date.now()}); U.wp = id; }
    save(); closeDlg(); render();
  },
  wpleft(v) { const P = wPages(), i = P.findIndex(x => x.id === v); if (i < 1) return; P.forEach((x, n) => x.o = n); [P[i].o, P[i - 1].o] = [i - 1, i]; save(); closeDlg(); render(); },
  wpdel(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(x => !((x.k === "page" && x.id === v) || (x.k === "task" && x.page === v))); U.wp = ""; save(); closeDlg(); render(); },
  wtadd(v) { wTaskDlg("", v); },
  wtedit(v) { wTaskDlg(v); },
  wtsave() {
    const text = (TD.text || "").trim(), p = wPage(); if (!text) return toast(tr("Write the task."));
    const x = TD.id && D.wolf.find(y => y.id === TD.id);
    if (x) Object.assign(x, {text, cat:TD.cat, page:x.page || (p && p.id) || ""}); else D.wolf.push({id:uid("w"), k:"task", text, cat:TD.cat, page:p ? p.id : "", dn:[], at:Date.now()});
    save(); closeDlg(); toast("✓"); render();
  },
  wtdel(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(y => y.id !== v); save(); closeDlg(); render(); },
  wrep() { wRepDlg(); },
  wgroups() { wGroupsDlg(); },
  wgedit(v) { wGroupDlg(v); },
  gdcol(v) { GD.color = v; wGroupDlg(); },
  wgsave() {
    const name = (GD.name || "").trim(); if (!name) return toast(tr("Write a name."));
    wOwnGroups(); const g = GD.id && D.wolf.find(x => x.k === "grp" && x.id === GD.id), o = {icon:(GD.icon || "⭐").trim() || "⭐", name, color:GD.color, fixed:GD.fixed};
    if (g) Object.assign(g, o); else D.wolf.push({id:uid("g"), k:"grp", o:Math.max(0, ...wGroups().map(x => x.o)) + 1, at:Date.now(), ...o});
    save(); wGroupsDlg(); render();
  },
  wgup(v) { wOwnGroups(); const G = wGroups(), i = G.findIndex(g => g.id === v); if (i < 1) return; G.forEach((g, n) => g.o = n); [G[i].o, G[i - 1].o] = [i - 1, i]; save(); wGroupsDlg(); render(); },
  wgdel(v, b) { if (!arm(b)) return; wOwnGroups(); D.wolf = D.wolf.filter(x => !((x.k === "grp" && x.id === v) || (x.k === "task" && x.cat === v))); save(); wGroupsDlg(); render(); },
  wclear(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(x => x.k !== "task"); save(); closeDlg(); render(); },
  wdd(v) { U.dd = v; render(); window.scrollTo(0, 0); },
  wdsave() { const t = $("[data-i=diary]"); if (t) IN.diary(t); toast("✓"); },
  wiedit(v) { wIdeaDlg(v); },
  widel(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(y => y.id !== v); save(); closeDlg(); render(); },
  wmadd(v) { wMoneyDlg("", v); },
  wmedit(v) { wMoneyDlg(v); },
  wmdel(v, b) { if (!arm(b)) return; D.wolf = D.wolf.filter(y => y.id !== v); save(); closeDlg(); render(); },
  wmsave() {
    const f = $("#wmF"), g = n => f.elements[n], amount = Math.round(+g("amount").value || 0);
    if (!amount) return toast(tr("Enter the amount."));
    const [y, mo, dd] = (g("date").value || "").split("-").map(Number); const at = y ? new Date(y, mo - 1, dd, 12).getTime() : Date.now();
    const o = {at, cat:g("cat").value, amount, note:g("note").value.trim()};
    if (f.dataset.id) Object.assign(D.wolf.find(x => x.id === f.dataset.id), o); else D.wolf.push({id:uid("w"), k:"money", in:!!f.dataset.in, ...o});
    save(); closeDlg(); toast("✓"); render();
  },
  more() { U.sn += 40; render(); },
  em(v) { U.em = +v; render(); },
  rc: v => rcDlg(v),
  pdf(v) { const t = D.tx.find(x => x.id === v); if (t) savePDF(t); },
  paid(v) { const t = D.tx.find(x => x.id === v); if (!t) return; t.paid = !t.paid; save(); rcDlg(v); render(); },
  cancel(v, b) { if (!arm(b)) return; const t = D.tx.find(x => x.id === v); if (!t) return; setStatus(t, "cancelled"); save(); toast("✓"); rcDlg(v); render(); },
  rok(v) { const t = D.tx.find(x => x.id === v); if (!t || t.status !== "pending") return; const s = shortage(t.lines); if (s) return toast(s); setStatus(t, "done"); t.okAt = Date.now(); save(); toast(tr("OK") + " ✓"); closeDlg(); render(); },
  rno(v, b) { if (!arm(b)) return; const t = D.tx.find(x => x.id === v); if (!t) return; setStatus(t, "rejected"); save(); closeDlg(); render(); },
  adv(v) {
    const t = D.tx.find(x => x.id === v); if (!t || !NEXT[t.status]) return;
    const nx = FLOW[FLOW.indexOf(t.status) + 1];
    if (t.status === "pending") { const s = shortage(t.lines); if (s) return toast(s); }
    setStatus(t, nx); if (nx === "delivered") t.paid = true; save(); toast(tr(FLOW_L[nx])); render();
  },
  rej(v, b) { if (!arm(b)) return; const t = D.tx.find(x => x.id === v); if (!t) return; setStatus(t, "rejected"); save(); render(); },
  dadd(v) { const [m, k, id] = v.split("|"), d = D2[m], r = ref(k, id); if (!r) return; const ex = d.lines.find(l => l.kind === k && l.ref === id); if (ex) ex.qty++; else d.lines.push({kind:k, ref:id, qty:1, price:m === "sell" ? r.price : r.cost}); if (m === "sell") { const s = shortage(d.lines); if (s) { if (ex) ex.qty--; else d.lines.pop(); return toast(s); } } $("#dlines").innerHTML = draftLines(m); updDraft(m); toast(`✓ ${r.name}`); },
  ddisc(v) { const d = D2.sell, sub = d.lines.reduce((s, l) => s + l.qty * l.price, 0); d.disc = Math.round(sub * +v / 100 / 250) * 250; const i = $("#ddisc"); if (i) i.value = d.disc; updDraft("sell"); },
  ddel(v) { const [m, i] = v.split("|"); D2[m].lines.splice(+i, 1); $("#dlines").innerHTML = draftLines(m); updDraft(m); },
  dqty(v) { const [m, i, d] = v.split("|"), l = D2[m].lines[+i]; if (!l) return; l.qty = Math.max(1, l.qty + +d); if (m === "sell" && +d > 0) { const s = shortage(D2[m].lines); if (s) { l.qty--; toast(s); } } $("#dlines").innerHTML = draftLines(m); updDraft(m); },
  dsave(m) {
    const d = D2[m]; if (!d.lines.length) return;
    let t;
    if (m === "sell") {
      const owner = isOwner(), c = client(d.cl); if (!c) { closeDlg(); render(); return toast(tr("Choose the clinic first.")); }
      d.party = c.name; d.phone = c.phone || "";
      if (owner) { const s = shortage(d.lines); if (s) return toast(s); }
      t = finalize({id:next("S"), type:"sale", channel:ME.role === "rep" ? "rep" : "store", by:ME.id, at:Date.now(), lines:d.lines.map(mkLine), party:d.party.trim(), phone:d.phone.trim(), cl:c.id, paid:d.paid, disc:d.disc, status:owner ? "done" : "pending"});
      if (owner) moveStock(t, 1);
    } else t = finalize({id:next("B"), type:"buy", channel:"supplier", by:ME.id, at:Date.now(), lines:d.lines.filter(l => l.qty > 0).map(l => { const x = prod(l.ref); return {kind:"item", ref:l.ref, name:x.name, qty:l.qty, price:+l.price || 0, cost:+l.price || 0}; }), party:d.party.trim(), phone:"", paid:d.paid, status:"done"}), moveStock(t, 1);
    D.tx.unshift(t); save(); D2[m] = newDraft(); closeDlg();
    const go = m === "buy" ? "#o/stock" : HOME(ME.role);
    if (location.hash !== go) { AFTER = () => rcDlg(t.id); location.hash = go; } else { render(); rcDlg(t.id); }
    toast(t.status === "pending" ? tr("Sent to owner") : "✓ " + t.id);
  },
  bnew(v) { newItemDlg(v || ""); },
  dpickcl(v) { D2.sell.cl = v; U.clq = ""; render(); scrollTo(0, 0); },
  dclchg() { D2.sell.cl = ""; render(); scrollTo(0, 0); },
  dreview() { reviewDlg(); },
  dpaidset(v) { D2.sell.paid = v === "1"; reviewDlg(); },
  clinics() { clinicsDlg(); },
  clview(v) { clinicDlg(v); },
  clsell(v) { D2.sell = newDraft(); D2.sell.cl = v; closeDlg(); location.hash = ME.role === "owner" ? "#o/sell" : ME.role === "admin" ? "#a/new" : "#r/new"; render(); },
  bnsave() {
    const f = $("#bnF"), g = n => f.elements[n], name = g("name").value.trim(), price = Math.round(+g("price").value || 0), cost = Math.round(+g("cost").value || 0), qty = Math.max(1, Math.round(+g("qty").value || 1));
    if (!name) return toast(tr("Enter a name."));
    const p = {id:newPid(), name, cat:g("cat").value, price, cost, stock:0, img:PHOTO || "img/logo.jpg", on:true, desc:""};
    D.products.push(p); if (!save()) return;
    D2.buy.lines.push({kind:"item", ref:p.id, qty, price:cost});
    closeDlg(); render(); toast(`✓ ${name}`);
  },
  iedit(v) { itemDlg(v); },
  lowbuy() { for (const p of lowItems()) if (!D2.buy.lines.some(l => l.ref === p.id)) D2.buy.lines.push({kind:"item", ref:p.id, qty:10, price:p.cost}); location.hash = "#o/buy"; },
  lowshare() {
    const text = "Vertex Dental Supply – order list\n" + lowItems().map(p => `• ${p.name} (${tr("Stock")}: ${p.stock})`).join("\n");
    if (navigator.share) navigator.share({text}).catch(() => {}); else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  },
  isave() {
    const f = $("#itemF"), g = n => f.elements[n];
    const name = g("name").value.trim(), price = +g("price").value || 0;
    if (!name) return toast(tr("Enter a name."));
    let p = f.dataset.id ? prod(f.dataset.id) : null;
    if (!p) { p = {id:newPid(), img:"img/logo.jpg", desc:""}; D.products.push(p); }
    Object.assign(p, {name, cat:g("cat").value, price, cost:Math.round(+g("cost").value || 0), stock:Math.round(+g("stock").value || 0), on:g("on").checked}); const was = Math.round(+g("was").value || 0); if (was > price) p.was = was; else delete p.was;
    if (PHOTO) p.img = PHOTO;
    if (save()) { closeDlg(); toast("✓"); render(); }
  },
  expedit(v) { expDlg(v); },
  expsave() {
    const f = $("#expF"), g = n => f.elements[n], amount = Math.round(+g("amount").value || 0);
    if (!amount) return toast(tr("Enter the amount."));
    const [y, mo, dd] = (g("date").value || "").split("-").map(Number); const at = y ? new Date(y, mo - 1, dd, 12).getTime() : Date.now();
    const o = {at, cat:g("cat").value, amount, note:g("note").value.trim()};
    if (f.dataset.id) Object.assign(D.expenses.find(x => x.id === f.dataset.id), o); else D.expenses.push({id:uid("e"), by:ME.id, ...o});
    save(); closeDlg(); toast("✓"); render();
  },
  expdel(v, b) { if (!arm(b)) return; D.expenses = D.expenses.filter(x => x.id !== v); save(); closeDlg(); render(); },
  uedit(v) { if (isOwner()) userDlg(v); },
  streq() {
    const q = ME.stageReq || {}, st = ME.stage || 1;
    openDlg(`<form class="dlg" id="stF">${dhead("🎓 " + tr("Change my stage"))}<div class="in"><p class="note">${tr("Vertex will call you to check, then approve it.")}</p>
      <label class="f">${tr("New stage")}<select name="to">${STAGES.filter(s => s !== st).map(s => `<option value="${s}" ${(q.to || st + 1) === s ? "selected" : ""}>${tr("Stage {0}", s)}</option>`).join("")}</select></label>
      <label class="f">${tr("Phone")}<input type="tel" name="phone" value="${esc(q.phone || ME.phone || "")}" inputmode="tel" dir="ltr" placeholder="0770 123 4567" required></label></div>
      <footer>${q.to ? `<button class="btn no" type="button" data-a="stcancel">${tr("Cancel request")}</button>` : ""}<button class="btn pri" type="button" data-a="stsend">${tr("Send")}</button></footer></form>`);
  },
  stsend() { const f = $("#stF"), ph = normPhone(f.elements.phone.value); if (!ph) return toast(tr("Enter a phone number, like 0770 123 4567. Outside Iraq, start with + (like +1 416 555 1234)."));
    ME.stageReq = {to:+f.elements.to.value, phone:ph, at:Date.now()}; save(); closeDlg(); toast("⏳ " + tr("Sent. Vertex will check it soon.")); render(); },
  stcancel() { delete ME.stageReq; save(); closeDlg(); render(); },
  stok(v) { const u = user(v); if (!u || !u.stageReq) return; u.stage = u.stageReq.to; delete u.stageReq; save(); toast("✓"); render(); },
  stno(v) { const u = user(v); if (!u) return; delete u.stageReq; save(); render(); },
  async wipeall(v, b) {
    if (!isOwner() || REAL) return; if (!arm(b)) return;
    const gone = D.users.filter(u => u.role !== "owner" && u.id !== ME.id);
    if (!gone.length) return toast(tr("Only you are left."));
    b.disabled = true; let n = 0;
    for (const u of gone) { try { await FB.db.collection("users").doc(u.id).delete(); n++; } catch (e) { console.warn(e); } }
    D.users = D.users.filter(u => u.role === "owner" || u.id === ME.id); LAST.users = Object.fromEntries(Object.entries(LAST.users || {}).filter(([id]) => D.users.some(u => docId("users", u) === id)));
    closeDlg(); toast("🗑️ " + tr("{0} accounts removed.", n)); render();
  },
  utype(v) { const f = $("#userF"); if (f) { UD.name = f.elements.name.value; UD.phone = f.elements.phone.value; } const xd = (UD.perms || []).includes("xd"); UD.role = v; UD.perms = v === "admin" || v === "rep" ? (UD.perms || []).filter(k => ALLP.includes(k)) : []; if (v === "student" && !UD.stage) UD.stage = 1; userDlg(); },
  udel(v, b) { if (!arm(b) || !isOwner() || UD.id === (REAL || ME).id) return; D.users = D.users.filter(u => u.id !== UD.id); save(); closeDlg(); toast("✓"); render(); },
  usave() {
    const f = $("#userF"), g = n => f.elements[n], u = user(UD.id); if (!u) return;
    u.name = g("name").value.trim() || u.name; u.phone = g("phone").value.trim();
    if (u.role !== "owner") {
      u.role = UD.role; u.perms = u.role === "admin" || u.role === "rep" ? ALLP.filter(k => UD.perms.includes(k)) : u.role === "washer" ? ["xd"] : []; if (u.role === "admin" || u.role === "rep") u.pv = 2; else delete u.pv;
      u.stage = u.role === "student" ? +(g("stage") ? g("stage").value : UD.stage || 1) : 0;
      u.target = u.role === "rep" && g("target") ? Math.round(+g("target").value || 0) : 0;
      u.on = g("on").checked;
      if (u.role === "doctor" && g("spk")) u.speaker = g("spk").checked; else delete u.speaker;
      if (g("sell") && g("sell").checked) u.seller = true; else delete u.seller;
      if (u.role === "washer" && g("cut")) u.cut = Math.max(0, Math.min(100, Math.round(+g("cut").value || 0)));
    }
    save(); closeDlg(); toast("✓"); render();
  },
  kedit(v) { packDlg(v || ""); },
  pdadd() { PD.items.push([D.products[0].id, 1]); packDlg(); },
  pdrm(v) { PD.items.splice(+v, 1); packDlg(); },
  psave() {
    PD.items = PD.items.filter(([i, q]) => prod(i) && q > 0);
    if (!PD.name.trim() || !(+PD.price > 0) || !PD.items.length) return toast(tr("Enter a name, a price and an item."));
    const o = {...PD, name:PD.name.trim(), price:+PD.price};
    if (o.id) Object.assign(pack(o.id), o); else { o.id = uid("k"); D.packages.push(o); }
    save(); closeDlg(); toast("✓"); render();
  },
  pdel(v, b) { if (!arm(b)) return; D.packages = D.packages.filter(p => p.id !== PD.id); save(); closeDlg(); render(); },
  cedit(v) { courseDlg(v); },
  csave() {
    const f = $("#courseF"), g = n => f.elements[n], title = g("title").value.trim();
    if (!title) return toast(tr("Enter a name."));
    const url = g("url").value.trim(); if (url && !okUrl(url)) return toast(tr("The link must start with https://"));
    const [aud, st] = g("aud").value.split(":");
    const o = {title, aud, stage:+st, price:Math.round(+g("price").value || 0), cost:Math.round(+g("cost").value || 0), url, desc:g("desc").value.trim(), on:g("on").checked};
    if (f.dataset.id) Object.assign(course(f.dataset.id), o); else D.courses.push({id:uid("c"), ...o});
    save(); closeDlg(); toast("✓"); render();
  },
  cdel(v, b) { if (!arm(b)) return; D.courses = D.courses.filter(c => c.id !== v); save(); closeDlg(); render(); },
  pset(v) { const [id, st] = v.split("|"), p = D.posts.find(x => x.id === id); if (!p) return; p.status = st; p.reports = 0; save(); toast("✓"); render(); },
  pkeep(v) { const p = D.posts.find(x => x.id === v); if (p) { p.reports = 0; save(); render(); } },
  cset(v) { const [pid, cid, st] = v.split("|"), p = D.posts.find(x => x.id === pid), c = p && p.comments.find(x => x.id === cid); if (!c) return; c.status = st; save(); toast("✓"); render(); },
  csv(v) {
    if (v === "stock") return download(`vertex-stock-${stamp()}.csv`, csv([["Item","Category","Stock","Buy price","Sell price","Stock value"], ...D.products.map(p => [p.name, p.cat, p.stock, p.cost, p.price, Math.max(0, p.stock) * p.cost])]), "text/csv");
    if (v === "exp") return download(`vertex-spends-${stamp()}.csv`, csv([["Date","Type","Amount","Note"], ...D.expenses.slice().sort((a, b) => a.at - b.at).map(e => [isoT(e.at), e.cat, e.amount, e.note])]), "text/csv");
    const rows = [["Receipt","Date","Type","By","Status","Customer/Supplier","Paid","Item","Qty","Unit price","Unit cost","Line total","Line profit"]];
    for (const t of D.tx.slice().reverse()) for (const l of t.lines) rows.push([t.id, isoT(t.at), t.type, t.channel === "online" ? "Online" : (user(t.by) || {}).name || "", t.status, t.party, t.paid ? "yes" : "no", l.name, l.qty, l.price, l.cost, l.qty * l.price, counted(t) ? l.qty * (l.price - l.cost) : ""]);
    download(`vertex-sales-${stamp()}.csv`, csv(rows), "text/csv");
  },
  json() { download(`vertex-backup-${stamp()}.json`, JSON.stringify(D), "application/json"); },
  fresh(v, b) { if (!arm(b)) return; D.tx = []; D.expenses = []; D.posts = []; D.seq = {S:0, B:0, O:0}; D.products.forEach(p => { p.stock = 0; }); save(); closeDlg(); toast("✓"); render(); }
};

const IN = {
  q(e) { U.q = e.value; $("#sgrid").innerHTML = itemCards(); },
  cq(e) { U.cq = e.value; $("#cgrid").innerHTML = catCards(); },
  stq(e) { U.stq = e.value; $("#stl").innerHTML = stockRows(); },
  cf(e) { CF[e.dataset.k] = e.value; if (e.dataset.k === "city") cartDlg(); },
  dq(e) { $("#dres").innerHTML = draftResults(e.dataset.m, e.value); },
  dset(e) {
    const m = e.dataset.m, k = e.dataset.k, d = D2[m];
    d[k] = k === "disc" ? Math.max(0, Math.round(+e.value || 0)) : e.value;
    if (k === "party") { const c = (D.clients || []).find(c => c.name.toLowerCase() === e.value.trim().toLowerCase()); if (c && c.phone) { d.phone = c.phone; const ph = $("#dphone"); if (ph) ph.value = c.phone; } }
    if (k === "disc") updDraft(m);
  },
  dpaid(e) { D2[e.dataset.m].paid = e.checked; },
  dline(e) { const m = e.dataset.m, l = D2[m].lines[+e.dataset.n]; if (!l) return; const v = Math.max(0, Math.round(+e.value || 0)); l[e.dataset.k] = e.dataset.k === "qty" ? Math.max(1, v) : v; updDraft(m); },
  uperm(e) { const k = e.dataset.k; UD.perms = UD.perms.filter(x => x !== k); if (e.checked) UD.perms.push(k); },
  xwok(e) { WF.ok = {...WF.ok, [e.dataset.v]:e.checked}; if (e.checked && navigator.vibrate) navigator.vibrate(15); washStepsDlg(); },
  wtick(e) { const id = "k-" + dayK(Date.now()) + "-" + ME.id + "-" + e.dataset.v; if (e.checked) D.xdust.push({id, k:"tick", day:dayK(Date.now()), task:e.dataset.v, by:ME.id, byName:ME.name, at:Date.now()}); else D.xdust = D.xdust.filter(x => x.id !== id); save(); render(); },
  clq(e) { U.clq = e.value; render(); const i = document.querySelector("[data-i=clq]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } },
  pq(e) { U.pq = e.value; render(); const i = document.querySelector("[data-i=pq]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } },
  ofee(e) { const t = D.tx.find(x => x.id === e.dataset.v); if (t) { t.fee = Math.max(0, Math.round(+e.value || 0)); save(); } },
  omsg(e) { const t = D.tx.find(x => x.id === e.dataset.v); if (t) { t.msg = e.value; save(); } },
  td(e) { TD[e.dataset.k] = e.value; if (e.dataset.k === "cat") wTaskDlg(); },
  pg(e) { PG.name = e.value; },
  cl(e) { CL[e.dataset.k] = e.dataset.k === "zone" ? +e.value : e.value; },
  zq(e) { U.zq = e.value; render(); const i = document.querySelector("[data-i=zq]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } },
  gd(e) { GD[e.dataset.k] = e.value; },
  gdfix(e) { GD.fixed = e.checked; },
  diary(e) { const k = e.dataset.v, t = e.value.trim(); let x = D.wolf.find(y => y.k === "diary" && y.day === k); if (!x && !t) return; if (!x) { x = {id:"d" + k, k:"diary", day:k, at:Date.now()}; D.wolf.push(x); } if (x.text === t) return; x.text = t; save(); },
  pd(e) { PD[e.dataset.k] = e.dataset.k === "price" ? +e.value || 0 : e.value; },
  pdl(e) { const r = PD.items[+e.dataset.n]; if (!r) return; r[+e.dataset.k] = e.dataset.k === "1" ? Math.max(1, Math.round(+e.value || 1)) : e.value; $("#pdsum").textContent = pdSum(); },
  pdst(e) { PD.stage = +e.value; },
  pdon(e) { PD.on = e.checked; },
  mystage() {},
  async ppic(e) {
    const fs = [...(e.files || [])].slice(0, 4 - PPICS.length); e.value = ""; if (!fs.length) return toast(tr("Up to 4 photos."));
    for (const f of fs) { if (f.size > 15e6) { toast(tr("Choose a smaller photo.")); continue; } try { PPICS.push(await shrinkBig(f)); } catch { toast(tr("That photo could not be read.")); } }
    const b = $("#ppics"); if (b) b.innerHTML = picsPrev();
  },
  async photo(e) { const f = e.files && e.files[0]; if (!f) return; if (f.size > 8e6) return toast(tr("Choose a smaller photo.")); try { PHOTO = await shrink(f); const p = $("#iprev"); p.src = PHOTO; p.hidden = false; } catch { toast(tr("That photo could not be read.")); } },
  restore(e) { const f = e.files && e.files[0]; if (!f) return; f.text().then(t => { const j = JSON.parse(t); if (!j || j.v !== 4 || !Array.isArray(j.tx)) throw 0; for (const k of ["products", "packages", "courses", "tx", "expenses", "posts", "clients"]) if (Array.isArray(j[k])) D[k] = j[k]; save(); closeDlg(); toast("✓"); render(); }).catch(() => toast(tr("That file is not a Vertex backup."))); }
};
const TYPING = new Set(["hin","clq","pq","q","cq","stq","cf","dq","dset","dline","pd","pdl","omsg","ofee","td","gd","pg","cl","zq"]);

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  const f = A[b.dataset.a]; if (!f) return;
  if (b.tagName !== "A") e.preventDefault();
  f(b.dataset.v, b, e);
});
document.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.i; if (k && TYPING.has(k)) IN[k](e.target); });
document.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.i; if (k && !TYPING.has(k) && IN[k]) IN[k](e.target); });
document.addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "clF") {
    const name = f.elements.name.value.trim(), phone = f.elements.phone.value.trim();
    if (name.length < 2) return toast(tr("Enter the clinic name."));
    if ((normPhone(phone) || phone).replace(/\D/g, "").length < 7) return toast(tr("Enter a phone number."));
    D.clients = D.clients || []; let c = D.clients.find(x => x.name.trim().toLowerCase() === name.toLowerCase());
    if (c) { c.phone = phone; } else { c = {id:uid("cl"), name, phone}; D.clients.push(c); }
    D2.sell.cl = c.id; save(); render(); scrollTo(0, 0); return;
  }
  if (f.id === "washF" || f.id === "wsvcF" || f.id === "wtaskF" || f.id === "wspF" || f.id === "wstepF") {
    const g = n => f.elements[n] ? f.elements[n].value.trim() : "", dy = g("day"), base = {by:ME.id, byName:ME.name, at:dy && dy !== new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10) ? new Date(dy + "T12:00").getTime() : Date.now()};
    const boss = ME.role === "owner", inDlg = !!f.closest("dialog");
    if (f.id === "washF") { const price = Math.round(+g("price") || 0); if (!price) return toast(tr("Write the money.")); const sv = D.xdust.find(x => x.id === WF.svc);
      if (!boss && D.xdust.some(x => x.k === "step")) { WF.car = g("car"); WF.price = String(price); WF.ok = {}; return washStepsDlg(); }
      const cut = boss ? 0 : ME.cut ?? 30; D.xdust.push({...base, id:uid("w"), k:"wash", svc:sv ? sv.name : "", car:g("car"), price, cut}); WF.svc = ""; WF.car = ""; WF.price = ""; toast(cut ? "🚗 ✓ · 💵 " + tr("+{0} IQD for you", num(Math.round(price * cut / 100))) : "🚗 ✓"); if (inDlg) closeDlg(); }
    else if (f.id === "wsvcF") { if (!g("name")) return; D.xdust.push({...base, id:uid("v"), k:"svc", name:g("name"), price:Math.round(+g("price") || 0)}); }
    else if (f.id === "wspF") { const amount = Math.round(+g("amount") || 0); if (!amount || !g("note")) return toast(tr("Write the money.")); D.xdust.push({...base, id:uid("e"), k:"spend", note:g("note"), amount}); toast("💸 ✓"); if (inDlg) closeDlg(); }
    else if (f.id === "wstepF") { if (!g("text")) return; const n = D.xdust.filter(x => x.k === "step").length + 1; D.xdust.push({...base, id:uid("p"), k:"step", text:g("text"), n}); }
    else { if (!g("text")) return; D.xdust.push({...base, id:uid("q"), k:"task", text:g("text"), ...((U.xwtt || "day") === "day" ? {day:dayK(Date.now())} : {})}); }
    save(); render(); return;
  }
  if (f.id === "authF") {
    const g = n => f.elements[n] ? f.elements[n].value : "";
    const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.classList.add("busy"); AUTHHOLD = true; const t0 = Date.now();
    U.err = await signIn(g("email"), g("pw"));
    if (Date.now() - t0 < 900) await new Promise(r => setTimeout(r, 900 - (Date.now() - t0)));
    await authDone(!U.err && ME); return;
  }
  if (f.id === "wtkF") return A.wtsave();
  if (f.id === "wgF") return A.wgsave();
  if (f.id === "wpF") return A.wpsave();
  if (f.id === "clF") return A.clsave();
  if (f.id === "wiF") { const t = f.elements.t.value.trim(); if (t) { D.wolf.push({id:uid("w"), k:"idea", text:t, at:Date.now()}); save(); render(); toast("✓"); } return; }
  if (f.id === "wieF") { const x = D.wolf.find(y => y.id === f.dataset.id), t = f.elements.t.value.trim(); if (x && t) { x.text = t; save(); } closeDlg(); render(); return; }
  if (f.id === "ztF") { let S = D.wolf.find(x => x.k === "relset"); if (!S) { S = {id:"relset", k:"relset", years:15, done0:0, at:Date.now()}; D.wolf.push(S); } S.wake = f.elements.wake.value || "07:50"; S.sleep = f.elements.sleep.value || "22:30"; save(); closeDlg(); render(); return; }
  if (f.id === "rlxF") { const t = f.elements.t.value.trim(); if (t) { D.wolf.push({id:uid("w"), k:"relx", icon:"⭐", text:t, at:Date.now()}); save(); render(); if (dlg().open) zkXDlg(); } return; }
  if (f.id === "rlsF") { const y = Math.max(1, Math.min(60, +f.elements.years.value || 15)), d0 = Math.max(0, +f.elements.done0.value || 0); let S = D.wolf.find(x => x.k === "relset"); if (!S) { S = {id:"relset", k:"relset", at:Date.now()}; D.wolf.push(S); } S.years = y; S.done0 = d0; save(); closeDlg(); render(); return; }
  if (/^mxF[1-4]$/.test(f.id)) { const t = f.elements.t.value.trim(), q = +f.id.slice(3); if (t) { D.wolf.push({id:uid("w"), k:"mx", q, text:t, day:dayKey(), done:false, at:Date.now()}); save(); render(); if (MXOPEN && dlg().open) mxDlg(); const i = $("#" + f.id + " input"); if (i) i.focus(); } return; }
  if (f.id === "wtF") { const t = f.elements.t.value.trim(); if (t) { D.wolf.push({id:uid("w"), k:"todo", text:t, day:dayKey(), done:false, at:Date.now()}); save(); render(); const i = $("#wtF input"); if (i) i.focus(); } return; }
  if (f.id === "postF") {
    const text = f.elements.text.value.trim(); if (!text && !PPICS.length) return toast(tr("Write something or add a photo."));
    const staff = !!PAGES[ME.role], room = staff ? U.view : ME.role;
    D.posts.unshift({id:uid("p"), room, by:ME.id, author:ME.name, f:myFace(), text, pics:PPICS.slice(), at:Date.now(), status:staff ? "approved" : "pending", likes:[], comments:[], reports:0, vx:staff});
    PPICS = []; save(); toast(staff ? "✓" : tr("Sent. Shown after approval.")); render(); return;
  }
  if (f.dataset.cform) { const p = D.posts.find(x => x.id === f.dataset.cform), text = f.elements.c.value.trim(); if (p && text) { const staff = !!PAGES[ME.role]; p.comments.push({id:uid("m"), by:ME.id, author:ME.name, f:myFace(), text, at:Date.now(), status:staff ? "approved" : "pending", vx:staff}); save(); if (!staff) toast(tr("Sent. Shown after approval.")); render(); } }
});
$("#dlg").addEventListener("click", e => { if (e.target === e.currentTarget) closeDlg(); });
$("#dlg").addEventListener("close", () => { MXOPEN = false; });
let AFTER = null;
window.addEventListener("hashchange", () => { closeDlg(); render(); if (AFTER) { const f = AFTER; AFTER = null; f(); } });
function applyLang() { const h = document.documentElement; h.lang = lang === "ku" ? "ckb" : lang; h.dir = rtl() ? "rtl" : "ltr"; }

D = load(); applyLang(); render(); cloudStart();
