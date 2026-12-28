"use strict";
/* Offers on the Home slider (28 Dec 2026).
   An offer is kept in the packages collection with an `offer` field, so everyone can read it and only the owner can change it:
   offer:"item"   one product: the product's price becomes the offer price, and `was` keeps the original price
   offer:"pack"   many products sold together at one price (added to the cart like a kit)
   offer:"course" a course at a lower price; the button opens the courses page
   The owner sees + (new offer) and − (end this offer) on every slide. */
const OFC = "Smart Start";   // the seminar course page, not kept in D.courses
const offers = () => D.packages.filter(p => p.offer && p.on !== false).sort((a, b) => (b.at || 0) - (a.at || 0));
const ofPct = o => o.was > o.price ? Math.round((1 - o.price / o.was) * 100) : 0;
const ofMoney = (o, n) => o.cur === "$" ? `<span class="nowrap" dir="ltr">$${num(n)}</span>` : money(n);
const ofMoneyS = (o, n) => o.cur === "$" ? "$" + num(n) : num(n);
const ofImg = o => o.img || (o.offer === "item" && prod(o.ref) ? prod(o.ref).img : o.offer === "pack" && o.items && o.items[0] && prod(o.items[0][0]) ? prod(o.items[0][0]).img : o.offer === "course" ? "img/course-jassem.jpg?v=2" : "img/logo-dark.png");
const ofOwner = () => typeof isOwner === "function" && isOwner();
const ofTools = id => false ? `<div class="of-tools"><button type="button" data-of="new" aria-label="${tr("New offer")}">${sxPlus}</button>${id ? `<button type="button" class="of-rm" data-of="rm" data-v="${id}" aria-label="${tr("End offer")}"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>` : ""}</div>` : "";

/* the slides */
function ofSlides() {
  const S = offers().filter(o => o.offer !== "item" || (prod(o.ref) && prod(o.ref).on && prod(o.ref).stock > 0)).map(o => {
    const pct = ofPct(o), name = o.offer === "item" ? prod(o.ref).name : o.name;
    const btn = o.offer === "course" ? `<a class="hx-btn" href="#courses"><span>${tr("See the course")}</span></a>`
      : o.offer === "item" ? `<button class="hx-btn" type="button" data-sx="add" data-v="${o.ref}">${sxPlus}<span>${tr("Add")}</span></button>`
      : `<button class="hx-btn" type="button" data-a="cadd" data-v="pack:${o.id}">${sxPlus}<span>${tr("Add")}</span></button>`;
    const k = o.offer === "course" ? "🎓 " + tr("Course offer") : o.offer === "pack" ? "📦 " + tr("{0} items together", (o.items || []).length) : "🔥 " + tr("Offer");
    return `<div class="hx-sl offer">${ofTools(o.id)}<div class="hx-tx"><span class="hx-k">${k}</span>${pct ? `<b class="hx-big" dir="ltr">−${pct}%</b>` : ""}<div class="hx-nm" dir="auto">${esc(name)}</div>
      <div class="hx-pr">${o.was > o.price ? `<s dir="ltr">${ofMoneyS(o, o.was)}</s>` : ""}${ofMoney(o, o.price)}</div>${btn}</div><span class="hx-ph sx-im"><img src="${esc(ofImg(o))}" alt=""></span></div>`;
  });
  return S;
}

/* the form */
let OF = null;
const ofNew = t => ({t, ref:"", items:[], name:"", price:"", was:"", img:"", q:"", cur:t === "course" ? "$" : "IQD"});
const ofSum = () => OF.items.reduce((s, [id, q]) => s + (prod(id) ? prod(id).price * q : 0), 0);
function ofDlg() {
  if (!OF) {   // step 1: what kind of offer
    return openDlg(`<div class="dlg">${dhead(tr("New offer"))}<div class="in"><div class="of-kinds">
      <button type="button" data-of="kind" data-v="item"><span>🦷</span><b>${tr("One item")}</b><small>${tr("One product at a lower price")}</small></button>
      <button type="button" data-of="kind" data-v="pack"><span>📦</span><b>${tr("Many items")}</b><small>${tr("Some products together at one price")}</small></button>
      <button type="button" data-of="kind" data-v="course"><span>🎓</span><b>${tr("A course")}</b><small>${tr("A course at a lower price")}</small></button></div></div></div>`);
  }
  const q = OF.q.trim().toLowerCase(), t = OF.t;
  const hit = D.products.filter(p => !q || p.name.toLowerCase().includes(q)).slice(0, 40);
  let pick = "";
  if (t === "item") pick = `<label class="f">${tr("Item")}<input type="search" data-ofi="q" value="${esc(OF.q)}" placeholder="${tr("Search")}" dir="ltr"></label>
    <div class="of-list">${hit.map(p => `<button type="button" class="${OF.ref === p.id ? "on" : ""}" data-of="ref" data-v="${p.id}"><img src="${esc(p.img || "")}" alt=""><span dir="ltr">${esc(p.name)}</span><small dir="ltr">${num(p.price)}</small></button>`).join("")}</div>`;
  if (t === "pack") pick = `<label class="f">${tr("Name of the offer")}<input type="text" data-ofi="name" value="${esc(OF.name)}" placeholder="${tr("e.g. Endo set")}" dir="auto"></label>
    ${OF.items.length ? `<div class="of-sel">${OF.items.map(([id, n], i) => `<span><b dir="ltr">${esc((prod(id) || {}).name || "")}</b><button type="button" data-of="qty" data-v="${i}|-1">−</button><i>${n}</i><button type="button" data-of="qty" data-v="${i}|1">+</button></span>`).join("")}</div>` : ""}
    <label class="f">${tr("Add items")}<input type="search" data-ofi="q" value="${esc(OF.q)}" placeholder="${tr("Search")}" dir="ltr"></label>
    <div class="of-list">${hit.map(p => `<button type="button" class="${OF.items.some(x => x[0] === p.id) ? "on" : ""}" data-of="tog" data-v="${p.id}"><img src="${esc(p.img || "")}" alt=""><span dir="ltr">${esc(p.name)}</span><small dir="ltr">${num(p.price)}</small></button>`).join("")}</div>`;
  if (t === "course") pick = `<div class="of-list">${[[OFC, "Smart Start · Dr Mohammed Jassem"], ...D.courses.map(c => [c.id, c.title])].map(([id, n]) => `<button type="button" class="${OF.ref === id ? "on" : ""}" data-of="ref" data-v="${esc(id)}"><span>🎓</span><span dir="auto">${esc(n)}</span></button>`).join("")}</div>
    <div class="chips"><button class="chip" type="button" data-of="cur" data-v="$" aria-pressed="${OF.cur === "$"}">$</button><button class="chip" type="button" data-of="cur" data-v="IQD" aria-pressed="${OF.cur === "IQD"}">IQD</button></div>`;
  const step = OF.cur === "$" ? 1 : 250;
  openDlg(`<div class="dlg">${dhead({item:"🦷 " + tr("One item"), pack:"📦 " + tr("Many items"), course:"🎓 " + tr("A course")}[t])}<div class="in">
    ${pick}
    <div class="two" style="gap:10px"><label class="f">${tr("Original price")}<input type="number" inputmode="numeric" data-ofi="was" value="${OF.was}" min="0" step="${step}" placeholder="0"></label>
    <label class="f">${tr("After discount")}<input type="number" inputmode="numeric" data-ofi="price" value="${OF.price}" min="0" step="${step}" placeholder="0"></label></div>
    <p class="note" id="ofPrev">${ofPrev()}</p>
    <label class="of-up">${OF.img ? `<img src="${OF.img}" alt="">` : `<span>🖼️</span>`}<b>${OF.img ? tr("Change the photo") : tr("Add a photo")}</b>${t === "pack" ? "" : `<small>${tr("Not needed: we use the item's photo")}</small>`}<input type="file" accept="image/*" data-ofi="img" hidden></label></div>
    <footer><button class="btn" type="button" data-of="back">${I.back}${tr("Back")}</button><button class="btn pri" type="button" data-of="save">${tr("Save")}</button></footer></div>`);
}
function ofPrev() {
  const w = +OF.was, p = +OF.price;
  if (!(w > 0 && p > 0)) return tr("The original price shows with a line through it.");
  if (p >= w) return "⚠️ " + tr("The price after discount must be lower.");
  return `<s dir="ltr">${ofMoneyS(OF, w)}</s> → <b dir="ltr">${ofMoneyS(OF, p)}</b> · −${Math.round((1 - p / w) * 100)}%`;
}
function ofSave() {
  const w = +OF.was, p = +OF.price, t = OF.t;
  if (t !== "pack" && !OF.ref) return toast(tr("Choose one."));
  if (t === "pack" && (!OF.name.trim() || OF.items.length < 2)) return toast(tr("Write a name and choose 2 items or more."));
  if (!(w > 0 && p > 0 && p < w)) return toast(tr("The price after discount must be lower."));
  const o = {id:uid("of"), offer:t, ref:OF.ref, name:OF.name.trim(), items:OF.items, price:p, was:w, img:OF.img, cur:t === "course" ? OF.cur : "IQD", on:true, stage:0, at:Date.now()};
  if (t === "item") {   // end any older offer on the same item, then change its price
    const x = prod(OF.ref); D.packages.filter(k => k.offer === "item" && k.ref === x.id).forEach(k => { k.on = false; });
    D.packages = D.packages.filter(k => !(k.offer === "item" && k.ref === x.id)); x.was = w; x.price = p; o.name = x.name;
  }
  if (t === "course") o.name = OF.ref === OFC ? "Smart Start · Dr Mohammed Jassem" : (course(OF.ref) || {}).title || "";
  D.packages.push(o); save(); OF = null; closeDlg(); toast("✓ " + tr("Offer added")); render();
}
function ofEnd(id) {
  const o = D.packages.find(k => k.id === id); if (!o) return;
  if (o.offer === "item" && prod(o.ref)) { const x = prod(o.ref); if (x.was) x.price = x.was; delete x.was; }
  else if (o.offer === "legacy" || !o.offer) { const x = prod(id.slice(4)); if (x && x.was) { x.price = x.was; delete x.was; } }
  D.packages = D.packages.filter(k => k.id !== id); save(); toast("✓ " + tr("Offer ended")); render();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-of]"); if (!b || !ofOwner()) return;
  e.preventDefault(); e.stopPropagation();
  const k = b.dataset.of, v = b.dataset.v;
  if (k === "new") { OF = null; ofDlg(); }
  else if (k === "kind") { OF = ofNew(v); ofDlg(); }
  else if (k === "back") { OF = null; ofDlg(); }
  else if (k === "ref") { OF.ref = v; if (OF.t === "item" && prod(v)) { OF.was = prod(v).was || prod(v).price; } if (OF.t === "course") { const c = course(v); if (c && c.price) { OF.was = c.price; OF.cur = "IQD"; } else if (v === OFC) { OF.was = 100; OF.cur = "$"; } } ofDlg(); }
  else if (k === "tog") { const i = OF.items.findIndex(x => x[0] === v); if (i >= 0) OF.items.splice(i, 1); else OF.items.push([v, 1]); OF.was = ofSum() || ""; ofDlg(); }
  else if (k === "qty") { const [i, d] = v.split("|").map(Number); OF.items[i][1] = Math.max(1, OF.items[i][1] + d); OF.was = ofSum() || ""; ofDlg(); }
  else if (k === "cur") { OF.cur = v; ofDlg(); }
  else if (k === "save") ofSave();
  else if (k === "rm") { if (!arm(b)) return; if (id0(v)) ofEnd(v); else ofLegacyEnd(v); }
}, true);
const id0 = v => D.packages.some(k => k.id === v);
function ofLegacyEnd(pid) { const x = prod(pid); if (x && x.was) { x.price = x.was; delete x.was; save(); toast("✓ " + tr("Offer ended")); render(); } }
document.addEventListener("input", e => {
  const k = e.target.dataset && e.target.dataset.ofi; if (!k || !OF || k === "img") return;
  OF[k] = e.target.value;
  if (k === "q") { clearTimeout(OF.qt); OF.qt = setTimeout(() => { const pos = e.target.selectionStart; ofDlg(); const s = document.querySelector('[data-ofi="q"]'); if (s) { s.focus(); try { s.setSelectionRange(pos, pos); } catch (_) {} } }, 250); }
  else { const n = document.getElementById("ofPrev"); if (n) n.innerHTML = ofPrev(); }
});
document.addEventListener("change", async e => {
  if (!(e.target.dataset && e.target.dataset.ofi === "img") || !OF) return;
  const f = e.target.files && e.target.files[0]; if (!f) return;
  try { OF.img = await shrinkBig(f); ofDlg(); } catch (_) { toast(tr("Could not read that photo.")); }
});

/* Marketing: the owner's page for the offers (Home → Marketing) */
function vMarketing() {
  const made = new Set(D.packages.filter(k => k.offer === "item").map(k => k.ref));
  const L = offers().map(o => ({id:o.id, o, kind:o.offer, name:o.offer === "item" && prod(o.ref) ? prod(o.ref).name : o.name, img:ofImg(o), was:o.was, price:o.price}))
    .concat(D.products.filter(p => p.was > p.price && !made.has(p.id)).map(p => ({id:p.id, o:{cur:"IQD"}, kind:"item", name:p.name, img:p.img, was:p.was, price:p.price})));
  const kn = {item:"🦷 " + tr("One item"), pack:"📦 " + tr("Many items"), course:"🎓 " + tr("A course")};
  return `${head("📣 " + tr("Marketing"))}
  <p class="note" style="margin:-6px 0 14px">${tr("Every offer here shows on the slider of the doctors' and students' Home page.")}</p>
  <button class="mk-new" type="button" data-of="new">${sxPlus}<span>${tr("New offer")}</span></button>
  <h2 class="h2" style="margin-top:20px">${tr("Offers now")} · ${L.length}</h2>
  ${L.length ? `<div class="mk-list">${L.map((x, i) => `<article class="mk-c" style="animation-delay:${.05 + i * .05}s"><img src="${esc(x.img || "img/logo-dark.png")}" alt=""><div><small>${kn[x.kind] || ""}${x.kind === "pack" ? " · " + tr("{0} items together", (x.o.items || []).length) : ""}</small><b dir="auto">${esc(x.name || "")}</b>
    <span class="mk-pr"><s dir="ltr">${ofMoneyS(x.o, x.was)}</s> <em dir="ltr">${ofMoneyS(x.o, x.price)}</em> <i>−${Math.round((1 - x.price / x.was) * 100)}%</i></span></div>
    <button class="btn no sm" type="button" data-of="rm" data-v="${x.id}">${tr("End")}</button></article>`).join("")}</div>` : `<div class="cl-empty">📣 ${tr("No offers yet")}</div>`}`;
}
