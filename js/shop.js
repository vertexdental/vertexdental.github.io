/* ---------- Home and Shop for doctors ----------
   Home: hello, the offers slider, the categories. Shop: search, story categories, products.
   Sold-out products are not shown and stock is never mentioned. Nothing here redraws the page:
   a category, the search or "add to cart" only moves what is there.
   Each person picks a colour theme (palette button); the first one follows their favourite colour.
   An offer: the owner fills "Offer: price before" on an item (Stock > Items), higher than its sell price. */
const SX_THEMES = [["midnight", "Midnight", "linear-gradient(135deg,#0b1120,#38bdf8)"], ["ocean2", "Deep sea", "linear-gradient(135deg,#03161d,#22d3ee)"], ["forest", "Forest", "linear-gradient(135deg,#04140d,#34d399)"],
  ["royaln", "Royal night", "linear-gradient(135deg,#0a0820,#818cf8)"], ["carbon", "Carbon gold", "linear-gradient(135deg,#0b0b0c,#e3b341)"]];
const SX_CATIC = {All:"✨", Protection:"🛡️", Disposables:"🧻", Clinical:"🦷", Endodontics:"🪡", Materials:"🧪", Sterilization:"♨️", Trays:"🗂️"};
function sxTheme() {
  let t = ""; try { t = localStorage.getItem("vx-theme") || ""; } catch {}
  if (SX_THEMES.some(x => x[0] === t)) return t;
  return ({blue:"midnight", navy:"midnight", teal:"ocean2", green:"forest", purple:"royaln", pink:"royaln", yellow:"carbon", orange:"carbon", red:"carbon", black:"carbon"})[(ME && ME.col) || ""] || "midnight";
}
function sxApply(on) {
  const h = document.documentElement; SX_THEMES.forEach(([k]) => h.classList.remove("sxt-" + k));
  h.classList.toggle("shopx", !!on); if (on) h.classList.add("sxt-" + sxTheme());
}
const sxPic = p => p.img && !/logo\.jpg/.test(p.img);
const sxList = () => D.products.filter(p => p.on && p.stock > 0);
const sxCats = () => ["All", ...new Set(sxList().map(p => p.cat))];
const sxOffPct = p => Math.round((1 - p.price / p.was) * 100);
function sxSig() { return [lang, sxTheme(), U.cat, D.products.map(p => p.id + p.on + (p.stock > 0) + p.price + (p.was || 0) + p.img + p.name).join(), D.courses.filter(c => c.on).length, D.packages.filter(k => k.offer).map(k => k.id + k.price + k.on).join()].join("|"); }
const sxPlus = `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`, sxCheck = `<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`;
const sxAdd = p => `<button class="sx-add" type="button" data-sx="add" data-v="${p.id}" aria-label="${tr("Add")}">${sxPlus}</button>`;
const sxPal = () => `<button class="sx-ib${typeof heroMissing === "function" && heroMissing() ? " dot" : ""}" type="button" data-sx="pal" aria-label="${tr("Theme")}"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/></svg></button>`;
const sxCatTitle = () => U.cat === "All" ? "🦷 " + tr("All products") : (SX_CATIC[U.cat] || "🦷") + " " + tr(U.cat);

/* ---------- Shop ---------- */
function vShopX() {
  const L = sxList(), cats = sxCats(); if (!cats.includes(U.cat)) U.cat = "All";
  const bubs = L.filter(sxPic).slice(0, 40), BP = [[3, 8, 58, 11], [80, 4, 48, 13], [86, 50, 62, 9], [1, 56, 46, 12], [68, 76, 38, 14], [18, 82, 34, 10]];
  return a2hs() + `<div id="shopx" data-sig="${esc(sxSig())}">
  <div class="sx-head">${hxBack()}<label class="sx-sbox"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="sxq" value="${esc(U.q || "")}" placeholder="${tr("Search")}" aria-label="${tr("Search")}"></label>${sxPal()}</div>
    <div class="sx-hero" id="sxHero"><div class="sx-bubs">${BP.map(([x, y, s, t], i) => bubs[(i * 7 + 3) % (bubs.length || 1)] ? `<div class="sx-bub" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;--t:${t}s;--fx:${(i % 2 ? -1 : 1) * (10 + i * 3)}px;--fy:${(i % 3 ? -1 : 1) * (14 + i * 2)}px;animation-delay:${-i * 1.7}s"><img src="${esc(bubs[(i * 7 + 3) % bubs.length].img)}" alt=""></div>` : "").join("")}</div>
      <div class="sx-car" id="sxCar"></div><button class="sx-hadd" type="button" data-sx="hadd" aria-label="${tr("Add")}">${sxPlus}</button><div class="sx-dots" id="sxDots"></div></div>
  <div class="sx-cats" id="sxCats" data-keep="sxcats"><span class="sx-pill" id="sxPill"></span>${cats.map(c => `<button class="sx-cat${U.cat === c ? " on" : ""}" type="button" data-sx="cat" data-v="${esc(c)}"><i>${SX_CATIC[c] || "🦷"}</i><span>${tr(c)}</span></button>`).join("")}</div>
  <div class="sx-sec"><b id="sxTitle">${sxCatTitle()}</b><span id="sxCnt"></span></div>
  <div class="sx-bento" id="sxBento">${L.map(p => `<article class="sx-card" data-c="${esc(p.cat)}" data-n="${esc((p.name + " " + tr(p.cat)).toLowerCase())}">${p.was > p.price ? `<span class="sx-off">−${sxOffPct(p)}%</span>` : ""}<button class="sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy"></button>
    <div class="sx-tx"><div class="sx-nm" dir="ltr">${esc(p.name)}</div><div class="sx-ft"><span class="sx-pr">${p.was > p.price ? `<s dir="ltr">${num(p.was)}</s>` : ""}${money(p.price)}</span>${sxAdd(p)}</div></div></article>`).join("")}</div>
  <div class="sx-none" id="sxNone">${empty(tr("Nothing found"))}</div></div>`;
}

/* ---------- Home: hello, the offers slider, and the big doors to Shop, Courses, Community and My orders ---------- */
function hxSlides() {
  const N = typeof ofSlides === "function" ? ofSlides() : [], T = typeof ofTools === "function" ? ofTools : () => "";
  const made = new Set(D.packages.filter(k => k.offer === "item").map(k => k.ref));
  const L = sxList(), off = L.filter(p => p.was > p.price && !made.has(p.id)).sort((a, b) => sxOffPct(b) - sxOffPct(a));
  if (!off.length && !N.length) return [`<div class="hx-sl">${T("")}<div class="hx-tx"><span class="hx-k">💙 Vertex</span><b class="hx-h">${tr("Vertex is always here to help you.")}</b><div class="hx-sub">${tr("Our offers will show here.")}</div></div><div class="hx-logo"><img src="img/logo-dark.png" alt=""></div></div>`];
  return N.concat(off.map(p => `<div class="hx-sl offer">${T(p.id)}<div class="hx-tx"><span class="hx-k">🔥 ${tr("Offer")}</span><b class="hx-big" dir="ltr">−${sxOffPct(p)}%</b><div class="hx-nm" dir="ltr">${esc(p.name)}</div>
    <div class="hx-pr"><s dir="ltr">${num(p.was)}</s>${money(p.price)}</div><button class="hx-btn" type="button" data-sx="add" data-v="${p.id}">${sxPlus}<span>${tr("Add")}</span></button></div><button class="hx-ph sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt=""></button></div>`));
}
/* an order on its way: shown on Home until it is delivered */
function hxOrder() {
  const o = D.tx.filter(t => t.channel === "online" && t.by === ME.id && FLOW.includes(t.status) && t.status !== "delivered").sort((a, b) => b.at - a.at)[0]; if (!o) return "";
  const i = FLOW.indexOf(o.status);
  return `<a class="hx-ord" href="#orders"><span class="hx-oi">📦</span><div><b>${tr("Your order")} <span dir="ltr">${esc(o.id)}</span></b><small>${tr(FLOW_L[o.status])}</small><div class="hx-ob">${FLOW.map((s, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div></div><span class="hx-go">${I.back}</span></a>`;
}
const hxPlanSub = () => { if (typeof plan !== "function") return tr("Classes, exams and tasks"); const p = plan(), e = p.exams.filter(x => plDays(x.at) >= 0).sort((a, b) => a.at - b.at)[0];
  return e ? `📝 <bdi>${esc(e.sub)}</bdi> · ${plIn(plDays(e.at))}` : tr("Classes, exams and tasks"); };
function vHomeX() {
  const L = sxList(), hr = new Date().getHours(), S = hxSlides(), pics = L.filter(sxPic), cs = D.courses.filter(c => c.on && c.aud === "doctor").length, od = D.tx.filter(t => t.channel === "online" && t.by === ME.id).length;
  const hello = tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening"), nm = (ME.role === "doctor" ? tr("Dr.") + " " : "") + (ME.name || "").split(" ")[0];
  const me = {...hdef(), ...(ME.hero || {}), role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}, stu = ME.role === "student";
  const pk = [pics[0], pics[Math.floor(pics.length / 3)], pics[Math.floor(pics.length * 2 / 3)]].filter(Boolean);
  const door = (h, cls, ic, t, sub, art, i) => `<a class="hx-door ${cls}" href="#${h}" style="animation-delay:${.14 + i * .07}s"><span class="hx-di">${I[ic]}</span><b>${tr(t)}</b><small>${sub}</small>${art}<span class="hx-go">${I.back}</span></a>`;
  return a2hs() + `<div id="homex" data-sig="${esc(sxSig() + "|" + od + "|" + D.tx.filter(t => t.by === ME.id).map(t => t.status).join() + "|" + (ME.role === "student" ? hxPlanSub() : ""))}">${typeof owShop === "function" && owShop() ? `<a class="ow-home" href="#o/home">${I.back}<span>${tr("My Home")}</span></a>` : ""}
  <div class="sx-greet"><div class="sx-av">${ME.hero ? heroSVG(me, {mini:true}) : `<b>${esc(initials(ME.name))}</b>`}</div><div class="sx-hi"><small>${hello} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div>${sxPal()}</div>
  <div class="hx-car" id="hxCar">${S.join("")}</div>${S.length > 1 ? `<div class="hx-dots" id="hxDots">${S.map((x, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>` : `<div class="hx-dots" id="hxDots"></div>`}
  ${hxOrder()}
  <div class="hx-doors">
    ${door("shop", "wide d-shop", "shop", "Shop", tr("{0} products", L.length), `<span class="hx-stack">${pk.map(p => `<i><img src="${esc(p.img)}" alt=""></i>`).join("")}</span>`, 0)}
    ${stu ? door("scourses", "d-course d-sc", "courses", "Student courses", tr("Courses and kits for your stage"), `<span class="hx-demo">🎓</span>`, 1) : door("courses", "d-course", "courses", "Courses", tr("Your door to the dental world"), `<img class="hx-dimg" src="img/course-jassem.jpg?v=2" alt="">`, 1)}
    ${door("community", "d-comm", "community", "Community", tr(stu ? "Talk with students and doctors" : "Talk with other doctors"), `<span class="hx-demo">💬</span>`, 2)}
    ${stu ? door("planner", "wide d-ord d-plan", "planner", "University planner", hxPlanSub(), `<span class="hx-demo">📚</span>`, 3) : door("patients", "wide d-ord", "patients", "My patients", tr("Appointments and patient history"), `<span class="hx-demo">🗓️</span>`, 3)}${ME.seller ? door("reg", "wide d-shop", "courses", "Smart Start: register", tr("Register people for the seminar"), `<span class="hx-demo">🎟️</span>`, 4) : ""}${!stu && ME.speaker && typeof semCalc === "function" ? door("mycourse", "wide d-course", "courses", "My course money", tr("Your 20%") + ": $" + num(semCalc().spk), `<span class="hx-demo">🎤</span>`, 4) : ""}
  </div></div>`;
}
/* the offers slider: the phone's own smooth swipe; it moves on by itself every 5 s, and waits while the finger is on it */
const HX = {t:0, idle:0};
function homeInit() {
  const c = $("#hxCar"); if (!c) return;
  const at = () => Math.round(Math.abs(c.scrollLeft) / c.clientWidth);
  c.addEventListener("scroll", () => { const i = at(); [...($("#hxDots") || {children:[]}).children].forEach((d, k) => d.classList.toggle("on", k === i)); }, {passive:true});
  ["pointerdown", "touchstart", "wheel"].forEach(e => c.addEventListener(e, () => { HX.idle = Date.now(); }, {passive:true}));
  clearInterval(HX.t); HX.t = setInterval(() => { const c2 = $("#hxCar"); if (!c2) return clearInterval(HX.t); if (Date.now() - HX.idle < 7000 || document.hidden || c2.children.length < 2) return;
    const j = (Math.round(Math.abs(c2.scrollLeft) / c2.clientWidth) + 1) % c2.children.length; c2.scrollTo({left:j * c2.clientWidth * (rtl() ? -1 : 1), behavior:"smooth"}); }, 5000);
}

/* ---------- moving parts of the Shop ---------- */
/* ---- the carousel: follows the finger, then glides calmly to the nearest product (no bounce) ---- */
const SX = {C:[], pos:0, target:0, drag:null, last:0, idle:0, run:false, W:[200, 210, 140]};
function sxCarFill(fade) {
  const car = $("#sxCar"); if (!car) return;
  const go = () => {
    const L = sxList().filter(p => (U.cat === "All" || p.cat === U.cat) && p.stock > 0);
    SX.C = (L.filter(sxPic).length >= 3 ? L.filter(sxPic) : L).slice(0, 8);
    car.innerHTML = SX.C.map(p => `<div class="sx-sl" style="width:${SX.W[0]}px;margin-inline-start:${-SX.W[0] / 2}px"><div class="sx-im"><img src="${esc(p.img)}" alt=""></div><div class="sx-cap"><div class="sx-nm" dir="ltr">${esc(p.name)}</div><div class="sx-pr">${money(p.price)}</div></div></div>`).join("");
    $("#sxDots").innerHTML = SX.C.map(() => "<i></i>").join(""); SX.pos = SX.target = 0; sxCarDraw();
    $("#sxHero").classList.toggle("empty", !SX.C.length);
  };
  if (!fade) return go();
  car.classList.add("out"); setTimeout(() => { go(); requestAnimationFrame(() => car.classList.remove("out")); }, 380);
}
function sxCarDraw() {
  const car = $("#sxCar"); if (!car) return; const els = car.children, rtlF = rtl() ? -1 : 1;
  for (let i = 0; i < els.length; i++) { const d = i - SX.pos, a = Math.abs(d), s = els[i].style;
    s.transform = `translateX(${d * SX.W[2] * rtlF}px) translateZ(${-a * 140}px) rotateY(${Math.max(-35, Math.min(35, d * -18 * rtlF))}deg)`;
    s.opacity = a > 2.6 ? 0 : 1 - a * .28; s.zIndex = 100 - Math.round(a * 10); s.filter = a < .05 ? "none" : `blur(${Math.min(4, a * 1.4)}px)`; s.setProperty("--to", Math.max(0, 1 - a * 1.6)); }
  const k = Math.round(SX.pos); [...($("#sxDots") || {children:[]}).children].forEach((d, i) => d.classList.toggle("on", i === k));
}
function sxLoop(t) {
  if (!$("#sxCar")) { SX.run = false; return; }
  const dt = Math.min(32, t - (SX.last || t)) / 16.67; SX.last = t;
  if (!SX.drag && SX.pos !== SX.target) { SX.pos += (SX.target - SX.pos) * (1 - Math.pow(.9, dt)); if (Math.abs(SX.target - SX.pos) < .001) SX.pos = SX.target; sxCarDraw(); }
  requestAnimationFrame(sxLoop);
}
setInterval(() => { if (!$("#sxCar") || SX.drag || Date.now() - SX.idle < 5000 || !SX.C.length || document.hidden) return; SX.target = (SX.target + 1) % SX.C.length; }, 4000);
function sxPillTo(b, now) {
  const pl = $("#sxPill"), i = b && b.querySelector("i"); if (!pl || !i) return;
  if (now) pl.style.transition = "none";
  pl.style.transform = `translate(${b.offsetLeft + i.offsetLeft - (pl.offsetWidth - i.offsetWidth) / 2}px,${b.offsetTop + i.offsetTop - (pl.offsetHeight - i.offsetHeight) / 2}px)`;
  if (now) requestAnimationFrame(() => { pl.style.transition = ""; });
}
/* the bento: big and tall boxes; a change moves them smoothly */
function sxShape() {
  const q = (U.q || "").trim().toLowerCase(), cards = [...document.querySelectorAll(".sx-card")]; let k = 0;
  cards.forEach(c => { const on = (U.cat === "All" || c.dataset.c === U.cat) && (!q || c.dataset.n.includes(q)); c.classList.toggle("hide", !on); c.classList.remove("big", "tall"); if (!on) return;
    const j = k++ % 9; if (j === 0) c.classList.add("big"); if (j === 5) c.classList.add("tall"); });
  const n = $("#sxCnt"); if (n) n.textContent = k; const t = $("#sxTitle"); if (t) t.textContent = sxCatTitle();
  const no = $("#sxNone"); if (no) no.style.display = k ? "none" : "block";
}
function sxFlip() {
  const cards = [...document.querySelectorAll(".sx-card")], first = new Map(cards.filter(c => !c.classList.contains("hide")).map(c => [c, c.getBoundingClientRect()]));
  sxShape();
  cards.forEach(c => { if (c.classList.contains("hide")) return; const a = first.get(c), b = c.getBoundingClientRect();
    if (a) c.animate([{transform:`translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, transformOrigin:"0 0"}, {transform:"none", transformOrigin:"0 0"}], {duration:700, easing:"cubic-bezier(.22,1,.36,1)"});
    else c.animate([{opacity:0, transform:"translateY(30px) scale(.94)"}, {opacity:1, transform:"none"}], {duration:650, delay:120, easing:"cubic-bezier(.22,1,.36,1)", fill:"backwards"}); });
}
function shopInit() {
  if (!$("#shopx")) return;
  sxShape(); requestAnimationFrame(() => { const b = $(".sx-cat.on"); sxPillTo(b, true); if (b) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2; });
  const q = $("#sxq"); if (q) q.addEventListener("input", () => { U.q = q.value; sxFlip(); });
  sxCarFill(false); if (!SX.run) { SX.run = true; SX.last = 0; requestAnimationFrame(sxLoop); }
  const H = $("#sxHero");
  H.addEventListener("pointerdown", e => { if (e.target.closest(".sx-hadd")) return; SX.drag = {x:e.clientX, p:SX.pos, t:performance.now(), lx:e.clientX, v:0}; });
  H.addEventListener("pointermove", e => { const d = SX.drag; if (!d) return; const now = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, now - d.t); d.lx = e.clientX; d.t = now;
    if (Math.abs(e.clientX - d.x) > 6) { d.moved = true; try { H.setPointerCapture(e.pointerId); } catch {} }
    let p = d.p - (e.clientX - d.x) / SX.W[2] * (rtl() ? -1 : 1); const n = SX.C.length - 1; if (p < 0) p *= .2; if (p > n) p = n + (p - n) * .2; SX.pos = p; sxCarDraw(); });
  const end = () => { const d = SX.drag; if (!d) return; const n = Math.max(0, Math.min(SX.C.length - 1, Math.round(SX.pos - Math.max(-1, Math.min(1, d.v * 1.2)) * (rtl() ? -1 : 1))));
    if (n !== SX.target && d.moved) { uiSound("nav"); } SX.target = n; SX.drag = null; SX.idle = Date.now(); };
  H.addEventListener("pointerup", end); H.addEventListener("pointercancel", end);
}
/* add to cart: the photo flies in a soft curve into the cart */
function sxFly(from, src) {
  const cart = document.querySelector('.top [data-a="cart"]'); if (!from || !cart) return;
  const a = from.getBoundingClientRect(), z = cart.getBoundingClientRect(), s = Math.min(a.width, a.height, 110), im = document.createElement("img");
  im.src = src; im.className = "sx-fly"; Object.assign(im.style, {left:a.left + a.width / 2 - s / 2 + "px", top:a.top + a.height / 2 - s / 2 + "px", width:s + "px", height:s + "px"}); document.body.appendChild(im);
  const dx = z.left + z.width / 2 - (a.left + a.width / 2), dy = z.top + z.height / 2 - (a.top + a.height / 2);
  im.animate([{transform:"none"}, {transform:`translate(${dx * .35}px,${dy * .2 - 80}px) scale(.8) rotate(-12deg)`, offset:.4}, {transform:`translate(${dx}px,${dy}px) scale(.18) rotate(20deg)`, opacity:.4}], {duration:900, easing:"cubic-bezier(.45,0,.2,1)", fill:"forwards"})
    .onfinish = () => { im.remove(); cart.classList.remove("sx-bump"); void cart.offsetWidth; cart.classList.add("sx-bump"); uiSound("ok"); };
}
function sxAddTo(id, btn, from) {
  const p = D.products.find(x => x.id === id); if (!p) return; const n0 = cartCount();
  A.cadd("item:" + id); if (cartCount() === n0) return;   // not added
  if (btn && btn.classList.contains("sx-add")) { btn.innerHTML = sxCheck; btn.classList.add("ok"); setTimeout(() => { btn.innerHTML = sxPlus; btn.classList.remove("ok"); }, 1300); }
  if (btn && btn.classList.contains("hx-btn")) { btn.classList.add("ok"); setTimeout(() => btn.classList.remove("ok"), 1300); }
  sxFly(from, p.img);
}
function sxSheet() {
  const t = sxTheme();
  const me = ME && !REAL && (ME.role === "doctor" || ME.role === "student"), miss = me && heroMissing();
  openDlg(`<div class="dlg sx-sheet">${dhead("🎨 " + tr("Theme"))}<div class="in">${me ? `<button class="sx-prof${miss ? " miss" : ""}" type="button" data-a="myhero"><span class="sx-pf">${ME.hero ? heroSVG({...hdef(), ...ME.hero, role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}) : "🧑‍⚕️"}</span><span class="sx-pt"><b>${tr("My profile")}</b><small>${miss ? "⚠️ " + tr("Please finish your profile") : tr("Character, name, phone, birthday, city")}</small></span><span class="sx-pg">${I.back}</span></button>` : ""}<div class="sx-th">${SX_THEMES.map(([k, n, g]) => `<button type="button" data-sx="theme" data-v="${k}" class="${k === t ? "on" : ""}"><i style="background:${g}"></i>${tr(n)}</button>`).join("")}</div></div></div>`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sx]"); if (!b) return; const k = b.dataset.sx, v = b.dataset.v;
  if (k === "add") sxAddTo(v, b, (b.closest(".sx-card,.hx-sl") || b).querySelector(".sx-im"));
  else if (k === "gocat") { e.preventDefault(); U.cat = v; U.q = ""; b.animate([{transform:"scale(1)"}, {transform:"scale(.94)"}, {transform:"scale(1)"}], {duration:320, easing:"ease-out"}); setTimeout(() => { location.hash = "#shop"; scrollTo(0, 0); }, 200); }
  else if (k === "cat") { if (U.cat === v) return; U.cat = v; document.querySelectorAll(".sx-cat").forEach(x => x.classList.toggle("on", x === b)); sxPillTo(b);
    b.scrollIntoView({behavior:"smooth", inline:"center", block:"nearest"}); sxCarFill(true); sxFlip(); $("#shopx").dataset.sig = sxSig(); }
  else if (k === "hadd") { const i = Math.round(SX.pos), p = SX.C[i]; if (p) { b.animate([{transform:"scale(1)"}, {transform:"scale(.85)"}, {transform:"scale(1)"}], {duration:450, easing:"ease-out"}); sxAddTo(p.id, b, $("#sxCar").children[i].querySelector(".sx-im")); } }
  else if (k === "pal") sxSheet();
  else if (k === "theme") { try { localStorage.setItem("vx-theme", v); } catch {} sxApply(true); document.querySelectorAll(".sx-th button").forEach(x => x.classList.toggle("on", x === b)); setTimeout(closeDlg, 450); }
});

/* ---------- Courses: Dr Mohammed Jassem's online course (the video comes later) ---------- */
const CX_TOPICS = [
  ["🏥", "Open your clinic the smart way", ["The items you really need on day one, and the ones that waste money.", "Smart choices for chairs, tools and materials.", "A simple starting budget."]],
  ["🤝", "Get new patients and keep them", ["How patients find you: social media, word of mouth and good reviews.", "How you talk to patients, and how to earn their trust.", "Follow-ups and small things that bring patients back."]],
  ["⭐", "Be an A+ class doctor", ["Do a filling with great quality, step by step.", "Why good quality brings good money, and low prices with bad work do not.", "How to set fair prices for your work."]],
  ["⚠️", "Common errors most dentists make", ["The mistakes most dentists make.", "Why they happen.", "How you can avoid them."]]];
function vCoursesX() {
  return `<div id="coursex">
  <div class="cx-top">${hxBack()}<span>${tr("Courses")}</span></div>
  <section class="cx-hero"><div class="cx-ring"><img src="img/course-jassem.jpg?v=2" alt="Dr Mohammed Jassem"></div>
    <span class="cx-k">🎓 ${tr("Online course")}</span><h1>${tr("Your door to the dental world")}</h1><p>${tr("with")} <b>Dr Mohammed Jassem</b></p>
    <div class="cx-chips"><span>🌐 ${tr("Online")}</span><span>🗣️ ${tr("Arabic & English")}</span><span>💬 ${tr("Subtitles")}</span><span>📚 ${tr("4 topics")}</span></div></section>
  <section class="cx-video"><div class="cx-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div><b>${tr("Starts 25 January 2027")}</b><small>${tr("Watch it on your phone, at any time.")}</small></section>
  <div class="cx-hall"><span>🏛</span><div><small>${tr("Or come to the hall")}</small><b>Smart Start · ${tr("Saturday 23 January 2027")}</b><em>9:00 AM – 1:00 PM · Titanic Hall</em></div><strong dir="ltr">$100</strong></div>
  <div class="sx-sec"><b>📚 ${tr("What you will learn")}</b><span>4</span></div>
  <div class="cx-topics">${CX_TOPICS.map(([ic, t, pts], i) => `<details class="cx-t" style="animation-delay:${.1 + i * .07}s"${i ? "" : " open"}><summary><i>${ic}</i><b><small>${i + 1}</small>${tr(t)}</b><span class="cx-ar">${I.back}</span></summary><ul>${pts.map(p => `<li>${tr(p)}</li>`).join("")}</ul></details>`).join("")}</div>
  <section class="cx-gift"><div class="cx-book">📒</div><div><span class="cx-k">🎁 ${tr("Free gift")}</span><b>${tr("A free notebook")}</b><p>${tr("The best 3 choices for every item you need:")}</p>
    <div class="cx-lv"><span>💚 ${tr("Cheap")}</span><span>💙 ${tr("Normal")}</span><span>💎 ${tr("Lux")}</span></div></div></section>
  <section class="cx-buy"><div><small>${tr("Price")}</small><b dir="ltr">$75</b></div><button class="cx-join" type="button" data-sx="cjoin">${tr("Join the course")}</button></section></div>`;
}
document.addEventListener("click", e => { const b = e.target.closest('[data-sx="cjoin"]'); if (!b) return; b.animate([{transform:"scale(1)"}, {transform:"scale(.93)"}, {transform:"scale(1)"}], {duration:350}); toast("🎓 " + tr("Book with our reps: Dr Alan, Dr Omer, Dr Aso")); });
document.addEventListener("toggle", e => { const d = e.target; if (!d.classList || !d.classList.contains("cx-t") || !d.open) return; document.querySelectorAll(".cx-t[open]").forEach(x => { if (x !== d) x.open = false; }); }, true);

/* ---------- The owner's Home: today in one look, and big doors to every part ---------- */
function vOwnerHome() {
  const now = Date.now(), hr = new Date().getHours(), td = stats(sod().getTime(), now + 1), mo = stats(som().getTime(), now + 1), n = okCount();
  const hello = tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening"), nm = (ME.name || "").split(" ")[0];
  const dk = dayK(now), wash = D.xdust.filter(x => x.k === "wash" && dayK(x.at) === dk), wIn = wTot(wash);
  const bd = typeof bdayList === "function" ? bdayList(1).length : 0, bell = n + bd;
  const door = (h, cls, ic, t, sub, art, i) => `<a class="hx-door ${cls}" href="#${h}" style="animation-delay:${.14 + i * .07}s"><span class="hx-di">${I[ic]}</span><b>${tr(t)}</b><small>${sub}</small>${art}<span class="hx-go">${I.back}</span></a>`;
  return `<div id="ownx">
  <div class="sx-greet"><div class="sx-av"><b>${esc(initials(ME.name))}</b></div><div class="sx-hi"><small>${hello} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div><a class="sx-ib ow-bell${bell ? " on" : ""}" href="#o/ok" aria-label="${tr("Notifications")}"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>${bell ? `<em>${bell}</em>` : ""}</a>${sxPal()}</div>
  <div class="ow-mon"><a class="ow-sum" href="#o/money"><span class="hx-k">💰 ${tr("Money")} · ${fmtMonth(som())}</span><i class="ow-pl">${tr("Net profit")}</i><b class="ow-big${mo.net < 0 ? " neg" : ""}" dir="ltr">${num(mo.net)} <small>IQD</small></b>${typeof semCalc === "function" && semBuys().length ? `<span class="ow-usd">🎓 Smart Start · ${tr("Vertex keeps")} <b dir="ltr">$${num(Math.round(semCalc().net))}</b></span>` : ""}<span class="ow-more">${tr("See all details")} ${I.back}</span></a>
    <div class="ow-act"><a class="ow-btn go" href="#o/sell">${I.plus}<span>${tr("New sale")}</span></a><button class="ow-btn red" type="button" data-a="expedit" data-v="">−<span>${tr("Add spend")}</span></button></div></div>
  <div class="hx-doors">
    ${door("o/ds", "wide d-shop", "data", "Stock", tr("Items, buy list and packages"), `<span class="hx-demo">📦</span>`, 0)}
    ${door("x/sem", "wide d-course", "courses", "Smart Start", tr("Course buyers and money"), `<span class="hx-demo">🎓</span>`, 1)}
    ${door("o/mkt", "wide d-comm", "plus", "Marketing", tr("Offers on the slider"), `<span class="hx-demo">📣</span>`, 1)}
    ${door("x/map", "d-course", "map", "Survey", tr("Clinics on the map"), `<span class="hx-demo">🗺️</span>`, 1)}
    ${door("shop", "d-comm", "shop", "Shop", tr("Buy for yourself, like a doctor"), `<span class="hx-demo">🛍️</span>`, 3)}
    ${door("x/wash", "wide d-ord", "car", "Car wash", tr("This month") + " · " + tr("Net profit") + ": " + num(xdProfit(som().getTime(), Date.now() + 1)) + " IQD", `<span class="hx-demo">🚗</span>`, 5)}
  </div></div>`;
}

/* ---------- Admin and Rep Home: the same calm look as the owner's ---------- */
function vTeamHome() {
  const P = ME.role === "admin" ? "a" : "r", hr = new Date().getHours(), nm = (ME.name || "").split(" ")[0], now = Date.now();
  const cP = can("posts"), cR = can("rc"), cM = can("money"), cS = can("spend");
  const n = cP ? waitPosts().length + waitCmts().length : 0, mo = cM ? stats(som().getTime(), now + 1) : null, mine = repMonth(ME.id);
  const door = (h, cls, ic, t, sub, art, i) => `<a class="hx-door ${cls}" href="#${h}" style="animation-delay:${.14 + i * .07}s"><span class="hx-di">${I[ic]}</span><b>${tr(t)}</b><small>${sub}</small><span class="hx-demo">${art}</span><span class="hx-go">${I.back}</span></a>`;
  const card = cM ? `<a class="ow-sum" href="#${P}/money"><span class="hx-k">💰 ${tr("Money")} · ${fmtMonth(som())}</span><i class="ow-pl">${tr("Net profit")}</i><b class="ow-big${mo.net < 0 ? " neg" : ""}" dir="ltr">${num(mo.net)} <small>IQD</small></b><span class="ow-more">${tr("See all details")} ${I.back}</span></a>`
    : cR ? `<a class="ow-sum" href="#${P === "a" ? "a/rc" : "r/mine"}"><span class="hx-k">🎯 ${tr("My month")} · ${fmtMonth(som())}</span><i class="ow-pl">${tr("My sales")}</i><b class="ow-big" dir="ltr">${num(mine)} <small>IQD</small></b>${ME.target ? `<span class="ow-more">${tr("Target")}: ${num(ME.target)}</span>` : `<span class="ow-more">${tr("My receipts")} ${I.back}</span>`}</a>` : "";
  const btns = [cR ? `<a class="ow-btn go" href="#${P}/new">${I.plus}<span>${tr("New sale")}</span></a>` : "", cS ? `<button class="ow-btn red" type="button" data-a="expedit" data-v="">−<span>${tr("Add spend")}</span></button>` : ""].filter(Boolean);
  let i = 0; const doors = [
    cR ? door(P === "a" ? "a/rc" : "r/mine", "wide d-shop", "sell", "My receipts", tr("Your sales and their status"), "🧾", i++) : "",
    can("cat") ? door(`${P}/cat`, "d-course", "book", "Catalogue", tr("Show the doctors"), "📚", i++) : "",
    can("map") ? door("x/map", "d-comm", "map", "Survey", tr("Clinics on the map"), "🗺️", i++) : "",
    can("reg") ? door("x/reg", "wide d-shop", "courses", "Smart Start: register", tr("Register people for the seminar"), "🎟️", i++) : "",
    can("sem") ? door("x/sem", "wide d-course", "courses", "Smart Start", tr("Course buyers and money"), "🎓", i++) : "",
    cP ? door(`${P}/ok`, "d-comm", "ok", "Posts", n ? tr("{0} waiting", n) : tr("All clear"), "💬", i++) : "",
    can("xd") ? door("x/wash", "d-ord", "car", "Car wash", tr("Money only"), "🚗", i++) : ""].join("");
  return `<div id="ownx">
  <div class="sx-greet"><div class="sx-av"><b>${esc(initials(ME.name))}</b></div><div class="sx-hi"><small>${tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening")} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div>${cP ? `<a class="sx-ib ow-bell${n ? " on" : ""}" href="#${P}/ok" aria-label="${tr("Approve posts")}"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>${n ? `<em>${n}</em>` : ""}</a>` : ""}</div>
  ${card || btns.length ? `<div class="ow-mon">${card}${btns.length ? `<div class="ow-act"${btns.length < 2 ? ' style="grid-template-columns:1fr"' : ""}>${btns.join("")}</div>` : ""}</div>` : ""}
  ${doors ? `<div class="hx-doors">${doors}</div>` : `<div class="cl-empty" style="margin-top:20px">🔒 ${tr("The owner has not given you any access yet.")}</div>`}</div>`;
}
