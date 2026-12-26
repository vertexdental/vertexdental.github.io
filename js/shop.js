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
function sxSig() { return [lang, sxTheme(), U.cat, D.products.map(p => p.id + p.on + (p.stock > 0) + p.price + (p.was || 0) + p.img + p.name).join(), D.courses.filter(c => c.on).length].join("|"); }
const sxPlus = `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`, sxCheck = `<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`;
const sxAdd = p => `<button class="sx-add" type="button" data-sx="add" data-v="${p.id}" aria-label="${tr("Add")}">${sxPlus}</button>`;
const sxPal = () => `<button class="sx-ib" type="button" data-sx="pal" aria-label="${tr("Theme")}"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/></svg></button>`;
const sxCatTitle = () => U.cat === "All" ? "🦷 " + tr("All products") : (SX_CATIC[U.cat] || "🦷") + " " + tr(U.cat);

/* ---------- Shop ---------- */
function vShopX() {
  const L = sxList(), cats = sxCats(); if (!cats.includes(U.cat)) U.cat = "All";
  return a2hs() + `<div id="shopx" data-sig="${esc(sxSig())}">
  <div class="sx-head"><label class="sx-sbox"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="sxq" value="${esc(U.q || "")}" placeholder="${tr("Search")}" aria-label="${tr("Search")}"></label>${sxPal()}</div>
  <div class="sx-cats" id="sxCats" data-keep="sxcats"><span class="sx-pill" id="sxPill"></span>${cats.map(c => `<button class="sx-cat${U.cat === c ? " on" : ""}" type="button" data-sx="cat" data-v="${esc(c)}"><i>${SX_CATIC[c] || "🦷"}</i><span>${tr(c)}</span></button>`).join("")}</div>
  <div class="sx-sec"><b id="sxTitle">${sxCatTitle()}</b><span id="sxCnt"></span></div>
  <div class="sx-bento" id="sxBento">${L.map(p => `<article class="sx-card" data-c="${esc(p.cat)}" data-n="${esc((p.name + " " + tr(p.cat)).toLowerCase())}">${p.was > p.price ? `<span class="sx-off">−${sxOffPct(p)}%</span>` : ""}<button class="sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy"></button>
    <div class="sx-tx"><div class="sx-nm" dir="ltr">${esc(p.name)}</div><div class="sx-ft"><span class="sx-pr">${p.was > p.price ? `<s dir="ltr">${num(p.was)}</s>` : ""}${money(p.price)}</span>${sxAdd(p)}</div></div></article>`).join("")}</div>
  <div class="sx-none" id="sxNone">${empty(tr("Nothing found"))}</div></div>`;
}

/* ---------- Home ---------- */
function hxSlides() {
  const L = sxList(), S = [], off = L.filter(p => p.was > p.price).sort((a, b) => sxOffPct(b) - sxOffPct(a));
  off.forEach(p => S.push(`<div class="hx-sl offer"><div class="hx-tx"><span class="hx-k">🔥 ${tr("Offer")}</span><b class="hx-big" dir="ltr">−${sxOffPct(p)}%</b><div class="hx-nm" dir="ltr">${esc(p.name)}</div>
    <div class="hx-pr"><s dir="ltr">${num(p.was)}</s>${money(p.price)}</div><button class="hx-btn" type="button" data-sx="add" data-v="${p.id}">${sxPlus}<span>${tr("Add")}</span></button></div><button class="hx-ph sx-im" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt=""></button></div>`));
  const pics = L.filter(sxPic); const pk = [pics[0], pics[Math.floor(pics.length / 2)], pics[pics.length - 1]].filter(Boolean);
  S.push(`<div class="hx-sl"><div class="hx-tx"><span class="hx-k">🦷 Vertex</span><b class="hx-h">${tr("Everything for your clinic")}</b><div class="hx-sub">${tr("{0} products", L.length)}</div><a class="hx-btn" href="#shop"><span>${tr("Open shop")}</span></a></div><div class="hx-stack">${pk.map(p => `<i><img src="${esc(p.img)}" alt=""></i>`).join("")}</div></div>`);
  if (D.courses.some(c => c.on && c.aud === "doctor")) S.push(`<div class="hx-sl"><div class="hx-tx"><span class="hx-k">🎓 ${tr("Courses")}</span><b class="hx-h">${tr("Dr Mohammed Jassem courses")}</b><a class="hx-btn" href="#courses"><span>${tr("Watch")}</span></a></div><div class="hx-face"><img src="img/dr-jassem.jpg?v=1" alt=""></div></div>`);
  S.push(`<div class="hx-sl"><div class="hx-tx"><span class="hx-k">🚚 ${tr("Delivery")}</span><b class="hx-h">${tr("Order from your phone")}</b><div class="hx-sub">${tr("Delivery to your clinic, or pick it up from our store.")}</div></div><div class="hx-emo">📦</div></div>`);
  return S;
}
function vHomeX() {
  const L = sxList(), cats = sxCats().slice(1), hr = new Date().getHours(), S = hxSlides();
  const hello = tr(hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening"), nm = (ME.role === "doctor" ? tr("Dr.") + " " : "") + (ME.name || "").split(" ")[0];
  const me = {...hdef(), ...(ME.hero || {}), role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"};
  return a2hs() + `<div id="homex" data-sig="${esc(sxSig())}">
  <div class="sx-greet"><div class="sx-av">${ME.hero ? heroSVG(me, {mini:true}) : `<b>${esc(initials(ME.name))}</b>`}</div><div class="sx-hi"><small>${hello} <span class="sx-wave">👋</span></small><b><bdi>${esc(nm)}</bdi></b></div>${sxPal()}</div>
  <div class="hx-car" id="hxCar">${S.join("")}</div><div class="hx-dots" id="hxDots">${S.map((x, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>
  <div class="sx-sec"><b>🗂️ ${tr("Categories")}</b><a class="sx-all" href="#shop" data-sx="gocat" data-v="All">${tr("See all")}</a></div>
  <div class="hx-cats">${cats.map((c, i) => { const n = L.filter(p => p.cat === c), ph = n.filter(sxPic)[0];
    return `<button class="hx-cat" type="button" data-sx="gocat" data-v="${esc(c)}" style="animation-delay:${.12 + i * .05}s"><i>${SX_CATIC[c] || "🦷"}</i><b>${tr(c)}</b><small>${tr("{0} products", n.length)}</small>${ph ? `<img src="${esc(ph.img)}" alt="" loading="lazy">` : ""}</button>`; }).join("")}</div></div>`;
}
/* the offers slider: the phone's own smooth swipe; it moves on by itself every 5 s, and waits while the finger is on it */
const HX = {t:0, idle:0};
function homeInit() {
  const c = $("#hxCar"); if (!c) return;
  const at = () => Math.round(Math.abs(c.scrollLeft) / c.clientWidth);
  c.addEventListener("scroll", () => { const i = at(); [...$("#hxDots").children].forEach((d, k) => d.classList.toggle("on", k === i)); }, {passive:true});
  ["pointerdown", "touchstart", "wheel"].forEach(e => c.addEventListener(e, () => { HX.idle = Date.now(); }, {passive:true}));
  clearInterval(HX.t); HX.t = setInterval(() => { const c2 = $("#hxCar"); if (!c2) return clearInterval(HX.t); if (Date.now() - HX.idle < 7000 || document.hidden) return;
    const j = (Math.round(Math.abs(c2.scrollLeft) / c2.clientWidth) + 1) % c2.children.length; c2.scrollTo({left:j * c2.clientWidth * (rtl() ? -1 : 1), behavior:"smooth"}); }, 5000);
}

/* ---------- moving parts of the Shop ---------- */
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
  openDlg(`<div class="dlg sx-sheet">${dhead("🎨 " + tr("Theme"))}<div class="in"><div class="sx-th">${SX_THEMES.map(([k, n, g]) => `<button type="button" data-sx="theme" data-v="${k}" class="${k === t ? "on" : ""}"><i style="background:${g}"></i>${tr(n)}</button>`).join("")}</div></div></div>`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sx]"); if (!b) return; const k = b.dataset.sx, v = b.dataset.v;
  if (k === "add") sxAddTo(v, b, (b.closest(".sx-card,.hx-sl") || b).querySelector(".sx-im"));
  else if (k === "gocat") { e.preventDefault(); U.cat = v; U.q = ""; b.animate([{transform:"scale(1)"}, {transform:"scale(.94)"}, {transform:"scale(1)"}], {duration:320, easing:"ease-out"}); setTimeout(() => { location.hash = "#shop"; scrollTo(0, 0); }, 200); }
  else if (k === "cat") { if (U.cat === v) return; U.cat = v; document.querySelectorAll(".sx-cat").forEach(x => x.classList.toggle("on", x === b)); sxPillTo(b);
    b.scrollIntoView({behavior:"smooth", inline:"center", block:"nearest"}); sxFlip(); $("#shopx").dataset.sig = sxSig(); }
  else if (k === "pal") sxSheet();
  else if (k === "theme") { try { localStorage.setItem("vx-theme", v); } catch {} sxApply(true); document.querySelectorAll(".sx-th button").forEach(x => x.classList.toggle("on", x === b)); setTimeout(closeDlg, 450); }
});
