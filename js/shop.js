/* ---------- The doctor's Shop (design 4): calm 3D carousel, floating bubbles, story categories, rows and bento ----------
   Nothing here redraws the page: a category, the search or "add to cart" only moves what is there.
   Each person picks a colour theme (palette button); the first one follows their favourite colour. */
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
const sxList = () => D.products.filter(p => p.on).sort((a, b) => (b.stock > 0) - (a.stock > 0));
function sxSig() { return [lang, sxTheme(), U.cat, D.products.map(p => p.id + p.on + p.stock + p.price + p.img + p.name).join()].join("|"); }
const sxPlus = `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`, sxCheck = `<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`;
function sxAdd(p, big) { const st = Math.max(0, p.stock); return `<button class="sx-add${big ? " big" : ""}" type="button" data-sx="add" data-v="${p.id}" ${st ? "" : "disabled"} aria-label="${tr("Add")}">${sxPlus}</button>`; }
const sxTag = p => { const st = Math.max(0, p.stock); return st === 0 ? `<span class="sx-low">${tr("Sold out")}</span>` : st <= 3 ? `<span class="sx-low">${tr("{0} left", st)}</span>` : ""; };
function sxMini(p, bar) {
  return `<div class="sx-mini"><button class="sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy"></button><div class="sx-nm" dir="ltr">${esc(p.name)}</div>
    ${bar ? `<div class="sx-bar"><i style="width:${Math.max(8, p.stock / 3 * 100)}%"></i></div>` : ""}<div class="sx-ft"><span class="sx-pr">${money(p.price)}</span>${sxAdd(p)}</div></div>`;
}
function vShopX() {
  const L = sxList(), cats = ["All", ...new Set(L.map(p => p.cat))], hr = new Date().getHours();
  const hello = tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening"), nm = (ME.role === "doctor" ? tr("Dr.") + " " : "") + (ME.name || "").split(" ")[0];
  const me = {...hdef(), ...(ME.hero || {}), role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"};
  const low = L.filter(p => p.stock > 0 && p.stock <= 3 && sxPic(p)), cheap = L.filter(p => p.stock > 0 && p.price <= 5000 && sxPic(p)).sort((a, b) => a.price - b.price);
  const bubs = L.filter(sxPic).slice(0, 40), BP = [[3, 8, 58, 11], [80, 4, 48, 13], [86, 50, 62, 9], [1, 56, 46, 12], [68, 76, 38, 14], [18, 82, 34, 10]];
  return a2hs() + `<div id="shopx" data-sig="${esc(sxSig())}">
  <div class="sx-greet"><div class="sx-av">${ME.hero ? heroSVG(me, {mini:true}) : `<b>${esc(initials(ME.name))}</b>`}</div><div class="sx-hi"><small>${hello} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div>
    <button class="sx-ib" type="button" data-sx="find" aria-label="${tr("Search")}">${I.search || `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`}</button><button class="sx-ib" type="button" data-sx="pal" aria-label="${tr("Theme")}"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/></svg></button></div>
  <div class="sx-find"><input type="search" id="sxq" value="${esc(U.q || "")}" placeholder="${tr("Search")}" aria-label="${tr("Search")}"></div>
  <div class="sx-top">
    <div class="sx-hero" id="sxHero"><div class="sx-bubs">${BP.map(([x, y, s, t], i) => bubs[(i * 7 + 3) % (bubs.length || 1)] ? `<div class="sx-bub" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;--t:${t}s;--fx:${(i % 2 ? -1 : 1) * (10 + i * 3)}px;--fy:${(i % 3 ? -1 : 1) * (14 + i * 2)}px;animation-delay:${-i * 1.7}s"><img src="${esc(bubs[(i * 7 + 3) % bubs.length].img)}" alt=""></div>` : "").join("")}</div>
      <div class="sx-car" id="sxCar"></div><button class="sx-hadd" type="button" data-sx="hadd" aria-label="${tr("Add")}">${sxPlus}</button><div class="sx-dots" id="sxDots"></div></div>
    <div class="sx-cats" id="sxCats" data-keep="sxcats"><span class="sx-pill" id="sxPill"></span>${cats.map(c => `<button class="sx-cat${U.cat === c ? " on" : ""}" type="button" data-sx="cat" data-v="${esc(c)}"><i>${SX_CATIC[c] || "🦷"}</i><span>${tr(c)}</span></button>`).join("")}</div>
    ${cheap.length ? `<div class="sx-sec"><b>💸 ${tr("Under 5,000")}</b><span>${cheap.length}</span></div><div class="sx-row" data-keep="sxcheap">${cheap.slice(0, 14).map(p => sxMini(p)).join("")}</div>` : ""}
    ${low.length ? `<div class="sx-sec"><b>🔥 ${tr("Almost gone")}</b><span>${low.length}</span></div><div class="sx-row" data-keep="sxlow">${low.map(p => sxMini(p, true)).join("")}</div>` : ""}
  </div>
  <div class="sx-sec"><b>🦷 ${tr("All products")}</b><span id="sxCnt"></span></div>
  <div class="sx-bento" id="sxBento">${L.map(p => `<article class="sx-card" data-c="${esc(p.cat)}" data-n="${esc((p.name + " " + tr(p.cat)).toLowerCase())}">${sxTag(p)}<button class="sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy"></button>
    <div class="sx-tx"><div class="sx-nm" dir="ltr">${esc(p.name)}</div><div class="sx-ft"><span class="sx-pr">${money(p.price)}</span>${sxAdd(p)}</div></div></article>`).join("")}</div>
  <div class="sx-none" id="sxNone">${empty(tr("Nothing found"))}</div></div>`;
}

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
  const n = $("#sxCnt"); if (n) n.textContent = k; const no = $("#sxNone"); if (no) no.style.display = k ? "none" : "block";
  const root = $("#shopx"); if (root) root.classList.toggle("finding", !!q);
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
  sxShape(); sxCarFill(false); requestAnimationFrame(() => sxPillTo($(".sx-cat.on"), true));
  if (!SX.run) { SX.run = true; SX.last = 0; requestAnimationFrame(sxLoop); }
  const H = $("#sxHero");
  H.addEventListener("pointerdown", e => { if (e.target.closest(".sx-hadd")) return; SX.drag = {x:e.clientX, p:SX.pos, t:performance.now(), lx:e.clientX, v:0}; });
  H.addEventListener("pointermove", e => { const d = SX.drag; if (!d) return; const now = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, now - d.t); d.lx = e.clientX; d.t = now;
    if (Math.abs(e.clientX - d.x) > 6) { d.moved = true; try { H.setPointerCapture(e.pointerId); } catch {} }
    let p = d.p - (e.clientX - d.x) / SX.W[2] * (rtl() ? -1 : 1); const n = SX.C.length - 1; if (p < 0) p *= .2; if (p > n) p = n + (p - n) * .2; SX.pos = p; sxCarDraw(); });
  const end = () => { const d = SX.drag; if (!d) return; const n = Math.max(0, Math.min(SX.C.length - 1, Math.round(SX.pos - Math.max(-1, Math.min(1, d.v * 1.2)) * (rtl() ? -1 : 1))));
    if (n !== SX.target && d.moved) { uiSound("nav"); } SX.target = n; SX.drag = null; SX.idle = Date.now(); };
  H.addEventListener("pointerup", end); H.addEventListener("pointercancel", end);
  const q = $("#sxq"); if (q) q.addEventListener("input", () => { U.q = q.value; sxFlip(); });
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
  A.cadd("item:" + id); if (cartCount() === n0) return;   // not added (sold out)
  if (btn && btn.classList.contains("sx-add")) { btn.innerHTML = sxCheck; btn.classList.add("ok"); setTimeout(() => { btn.innerHTML = sxPlus; btn.classList.remove("ok"); }, 1300); }
  sxFly(from, p.img);
}
function sxSheet() {
  const t = sxTheme();
  openDlg(`<div class="dlg sx-sheet">${dhead("🎨 " + tr("Theme"))}<div class="in"><div class="sx-th">${SX_THEMES.map(([k, n, g]) => `<button type="button" data-sx="theme" data-v="${k}" class="${k === t ? "on" : ""}"><i style="background:${g}"></i>${tr(n)}</button>`).join("")}</div></div></div>`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sx]"); if (!b) return; const k = b.dataset.sx, v = b.dataset.v;
  if (k === "add") sxAddTo(v, b, (b.closest(".sx-card,.sx-mini") || b).querySelector(".sx-im"));
  else if (k === "hadd") { const i = Math.round(SX.pos), p = SX.C[i]; if (p) { b.animate([{transform:"scale(1)"}, {transform:"scale(.85)"}, {transform:"scale(1)"}], {duration:450, easing:"cubic-bezier(.3,1.6,.5,1)"}); sxAddTo(p.id, b, $("#sxCar").children[i].querySelector(".sx-im")); } }
  else if (k === "cat") { if (U.cat === v) return; U.cat = v; document.querySelectorAll(".sx-cat").forEach(x => x.classList.toggle("on", x === b)); sxPillTo(b);
    b.scrollIntoView({behavior:"smooth", inline:"center", block:"nearest"}); sxCarFill(true); sxFlip(); $("#shopx").dataset.sig = sxSig(); }
  else if (k === "find") { const r = $("#shopx"); r.classList.toggle("findon"); const q = $("#sxq"); if (r.classList.contains("findon")) setTimeout(() => q.focus(), 250); else if (q.value) { q.value = ""; U.q = ""; sxFlip(); } }
  else if (k === "pal") sxSheet();
  else if (k === "theme") { try { localStorage.setItem("vx-theme", v); } catch {} sxApply(true); document.querySelectorAll(".sx-th button").forEach(x => x.classList.toggle("on", x === b)); setTimeout(closeDlg, 450); }
});
