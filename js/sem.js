"use strict";
/* Smart Start seminar: registrations and money (28–29 Dec 2026).
   "sem"  = the money part, no names: {id, k:"buy", no, kind:"hall"|"online", price ($), at, by, byName}   ·   {id:"cfg", k:"cfg", chair}
            read by the owner, ticked team (sem), the speaker; a seller reads only their own.
   "semp" = the person: {id (same as in sem), no, name, phone, city, by}   read by the owner, and by the seller who added them.
   "semno/n" = the last number given. One number per person, given by the app: it is BOTH the receipt and the badge number.
   Taken in a transaction, so a number is never given twice (not even after a delete).
   The speaker gets 20% of the total money (not of the net). Vertex keeps: total − speaker's 20% − chairs. */
const SEM_CUT = 0.2, SEM_PRICE = {hall:100, online:75};
const semNo = x => +(x.no || x.rc || x.badge || 0);
const semBuys = () => { const P = Object.fromEntries((D.semp || []).map(p => [p.id, p]));
  return (D.sem || []).filter(x => x.k === "buy").map(x => { const p = P[x.id] || x; return {...x, name:p.name || "", phone:p.phone || "", city:p.city || "", no:semNo(x)}; }).sort((a, b) => b.no - a.no || b.at - a.at); };
const semCfg = () => (D.sem || []).find(x => x.id === "cfg") || {chair:0};
const usd = n => `<bdi dir="ltr">$${num(Math.round(n * 100) / 100)}</bdi>`;
const isSeller = () => !!ME && (isOwner() || !!ME.seller);
function semCalc() {
  const L = semBuys(), hall = L.filter(x => x.kind === "hall"), onl = L.filter(x => x.kind === "online"), tot = L.reduce((s, x) => s + (+x.price || 0), 0);
  const chair = +semCfg().chair || 0, chairs = hall.length * chair, spk = tot * SEM_CUT;
  return {L, hall, onl, tot, chair, chairs, spk, net:tot - spk - chairs};
}
const semCard = (cls, label, v, sub = "") => `<div class="sm-c ${cls}"><span>${label}</span><b>${usd(v)}</b>${sub ? `<small>${sub}</small>` : ""}</div>`;
const semRow = (x, own) => `<div class="li sm-p"><span class="sm-no" dir="ltr">#${x.no || "?"}</span><div class="tx"><b dir="auto">${esc(x.name)}</b><span class="sm-tags"><i>${x.kind === "hall" ? "🏛️ " + tr("In the hall") : "💻 " + tr("Online")}</i>${x.city ? `<i>📍 ${esc(tr(x.city))}</i>` : ""}${x.phone ? `<i><bdi dir="ltr">${esc(x.phone)}</bdi></i>` : ""}${own && x.byName ? `<i>🎟️ ${esc(x.byName)}</i>` : ""}</span></div>${x.phone ? `<a class="btn sm" href="tel:${esc(x.phone.replace(/[^\d+]/g, ""))}" aria-label="${tr("Call")}">📞</a>` : ""}<b dir="ltr">$${num(x.price)}</b>${own ? `<button class="x" type="button" data-sm="del" data-v="${x.id}" aria-label="${tr("Delete")}">×</button>` : ""}</div>`;

/* Owner (all names), and ticked admins / reps (money only, no names) */
function vSem() {
  const c = semCalc(), own = isOwner();
  return `<div id="semx">${head("🎓 Smart Start", own && c.L.length ? `<button class="btn" type="button" data-sm="csv">⬇️ Excel</button>` : "")}
  <p class="note" style="margin:-6px 0 14px">${tr("Saturday 23 January 2027 · Titanic Hall · Online from 25 January")}</p>
  <div class="sm-hero"><span>💰 ${tr("Vertex keeps")}</span><b>${usd(c.net)}</b><small>${tr("Total")} ${usd(c.tot)} − ${tr("Dr Mohammed 20%")} ${usd(c.spk)} − ${tr("Chairs")} ${usd(c.chairs)}</small></div>
  ${own ? `<button class="ow-btn go sm-add" type="button" data-sm="new">${I.plus}<span>${tr("Register a person")}</span></button>` : ""}
  <div class="sm-grid">
    ${semCard("", "🏛️ " + tr("In the hall"), c.hall.reduce((s, x) => s + (+x.price || 0), 0), tr("{0} seats of 100", c.hall.length))}
    ${semCard("", "💻 " + tr("Online"), c.onl.reduce((s, x) => s + (+x.price || 0), 0), tr("{0} people", c.onl.length))}
    ${semCard("spk", "🎤 " + tr("Dr Mohammed 20%"), c.spk, tr("20% of the total"))}
    ${own ? `<button class="sm-c chair" type="button" data-sm="chair"><span>🪑 ${tr("Chairs")}</span><b>${usd(c.chairs)}</b><small>${c.chair ? tr("{0} × {1} per chair", c.hall.length, "$" + num(c.chair)) : "✏️ " + tr("Tap to write the cost of 1 chair")}</small></button>` : semCard("chair", "🪑 " + tr("Chairs"), c.chairs, c.chair ? tr("{0} × {1} per chair", c.hall.length, "$" + num(c.chair)) : "")}
  </div>
  ${own ? semSellers(c.L) + `<h2 class="h2" style="margin-top:20px">👥 ${tr("All registered people")} · ${c.L.length}</h2>
  <p class="note" style="margin:-6px 0 10px">${tr("One number for each person: the same on the receipt and the badge. Only you see this list.")}</p>
  ${c.L.length ? `<div class="list">${c.L.map(x => semRow(x, true)).join("")}</div>` : `<div class="cl-empty">🎓 ${tr("No one yet")}</div>`}` : `<p class="note" style="margin-top:16px">🔒 ${tr("Only the owner sees the names.")}</p>`}</div>`;
}
function semSellers(L) {
  const by = {}; L.forEach(x => { const k = x.byName || "Vertex"; (by[k] = by[k] || [0, 0])[0]++; by[k][1] += +x.price || 0; });
  const ks = Object.keys(by); if (!ks.length) return "";
  return `<h2 class="h2" style="margin-top:20px">🎟️ ${tr("Who registered them")}</h2><div class="list">${ks.sort((a, b) => by[b][0] - by[a][0]).map(k => `<div class="li"><div class="tx"><b dir="auto">${esc(k)}</b><span class="note">${tr("{0} people", by[k][0])}</span></div><b dir="ltr">$${num(by[k][1])}</b></div>`).join("")}</div>`;
}

/* A seller (e.g. a friend who registers people for us): register, and see only the people they added */
function vReg() {
  const L = semBuys().filter(x => x.by === ME.id), tot = L.reduce((s, x) => s + (+x.price || 0), 0);
  return `<div id="semx">${head("🎟️ " + tr("Smart Start: register"))}
  <p class="note" style="margin:-6px 0 14px">${tr("Saturday 23 January 2027 · Titanic Hall · Online from 25 January")}</p>
  <div class="sm-hero"><span>🎟️ ${tr("People you registered")}</span><b>${L.length}</b><small>${tr("Money to give Vertex")}: ${usd(tot)}</small></div>
  <button class="ow-btn go sm-add" type="button" data-sm="new">${I.plus}<span>${tr("Register a person")}</span></button>
  <h2 class="h2" style="margin-top:20px">👥 ${tr("My people")} · ${L.length}</h2>
  <p class="note" style="margin:-6px 0 10px">${tr("Write the number on the receipt. The badge gets the same number.")}</p>
  ${L.length ? `<div class="list">${L.map(x => semRow(x, false)).join("")}</div>` : `<div class="cl-empty">🎓 ${tr("No one yet")}</div>`}</div>`;
}

/* The speaker: his 20%, hall and online. No names (only the owner sees them). */
function vSpeaker() {
  const c = semCalc(), h = c.hall.reduce((s, x) => s + (+x.price || 0), 0), o = c.onl.reduce((s, x) => s + (+x.price || 0), 0);
  return `<div id="semx" class="sm-spk">${head("🎤 " + tr("My course money"))}
  <div class="sm-hero"><span>💰 ${tr("You earned")}</span><b>${usd(c.spk)}</b><small>Smart Start · 20%</small></div>
  <div class="sm-grid">
    ${semCard("", "🏛️ " + tr("In the hall"), h * SEM_CUT, tr("{0} people", c.hall.length))}
    ${semCard("", "💻 " + tr("Online"), o * SEM_CUT, tr("{0} people", c.onl.length))}
  </div></div>`;
}

/* The next number: a transaction on semno/n, so it is never given twice */
let SEMTAKE = null;   // tests can put their own here
async function semTake() {
  if (SEMTAKE) return SEMTAKE();
  const ref = FB.db.collection("semno").doc("n"), top = Math.max(0, ...semBuys().map(x => x.no));
  return FB.db.runTransaction(async t => { const d = await t.get(ref), n = Math.max(d.exists ? +d.data().n || 0 : 0, isOwner() ? top : 0) + 1; t.set(ref, {n}); return n; });
}

let SMF = {kind:"hall"};
function semDlg() {
  const own = isOwner(), sel = [...new Set(["Vertex", ...D.users.filter(u => u.seller).map(u => u.name)])];
  openDlg(`<form class="dlg" id="semF">${dhead("🎟️ " + tr("Register a person"))}<div class="in">
    <div class="chips">${[["hall", "🏛️ " + tr("In the hall") + " $100"], ["online", "💻 " + tr("Online") + " $75"]].map(([k, l]) => `<button class="chip" type="button" data-sm="kind" data-v="${k}" aria-pressed="${SMF.kind === k}">${l}</button>`).join("")}</div>
    <label class="f">${tr("Full name (as on the badge)")}<input type="text" name="name" dir="auto" required></label>
    <label class="f">${tr("Phone")}<input type="tel" name="phone" dir="ltr" placeholder="0770 123 4567"></label>
    <label class="f">📍 ${tr("City")}<select name="city">${cityOpts("Sulaymaniyah")}</select></label>
    ${own ? `<label class="f">${tr("Money")} ($)<input type="number" inputmode="numeric" name="price" value="${SEM_PRICE[SMF.kind]}" min="0" step="1"></label>
    <label class="f">🎟️ ${tr("Registered by")}<select name="byName">${sel.map(n => `<option>${esc(n)}</option>`).join("")}</select></label>` : ""}
    <p class="note">🔢 ${tr("The app gives the number when you save. Use it on the receipt and the badge.")}</p></div>
    <footer><button class="btn go wide" type="submit">${I.plus}${tr("Save")}</button></footer></form>`);
}
function semChairDlg() {
  openDlg(`<form class="dlg" id="semC">${dhead("🪑 " + tr("Cost of 1 chair"))}<div class="in">
    <p class="note">${tr("How much the hall costs us for 1 chair. We take it away before Vertex's part.")}</p>
    <label class="f">${tr("Money")} ($)<input type="number" inputmode="decimal" name="chair" value="${semCfg().chair || ""}" min="0" step="0.5" placeholder="0"></label></div>
    <footer><button class="btn pri wide" type="submit">${tr("Save")}</button></footer></form>`);
}
function semCsv() {
  const L = semBuys().slice().sort((a, b) => a.no - b.no);
  download(`smart-start-${stamp()}.csv`, csv([["No (receipt = badge)", "Name", "Phone", "City", "Seat", "Money $", "Registered by", "Date"],
    ...L.map(x => [x.no, x.name, x.phone, x.city || "", x.kind === "hall" ? "Hall" : "Online", x.price, x.byName || "Vertex", isoT(x.at)])]), "text/csv");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sm]"); if (!b || !isSeller()) return;
  e.preventDefault(); const k = b.dataset.sm, v = b.dataset.v;
  if (k === "new") { SMF = {kind:"hall"}; semDlg(); }
  else if (k === "kind") { SMF.kind = v; const f = $("#semF"); if (f) { f.querySelectorAll("[data-sm=kind]").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === v))); if (f.elements.price) f.elements.price.value = SEM_PRICE[v]; } }
  else if (!isOwner()) return;
  else if (k === "chair") semChairDlg();
  else if (k === "csv") semCsv();
  else if (k === "del") { if (!arm(b)) return; D.sem = D.sem.filter(x => x.id !== v); D.semp = D.semp.filter(x => x.id !== v); save(); render(); }
});
document.addEventListener("submit", async e => {
  const f = e.target; if (f.id !== "semF" && f.id !== "semC") return; e.preventDefault(); e.stopPropagation();
  if (f.id === "semC") { if (!isOwner()) return; const n = Math.max(0, +f.elements.chair.value || 0), c = D.sem.find(x => x.id === "cfg"); if (c) c.chair = n; else D.sem.push({id:"cfg", k:"cfg", chair:n}); save(); closeDlg(); toast("✓"); return render(); }
  if (!isSeller()) return;
  const own = isOwner(), name = f.elements.name.value.trim(), price = own ? Math.round(+f.elements.price.value || 0) : SEM_PRICE[SMF.kind];
  if (!name || !price) return toast(tr("Write the name and the money."));
  const btn = f.querySelector("[type=submit]"); btn.disabled = true;
  let no; try { no = await semTake(); } catch (er) { console.warn(er); btn.disabled = false; return toast(tr("No internet. Try again.")); }
  const id = uid("sb"), byName = own ? f.elements.byName.value : ME.name;
  D.sem.push({id, k:"buy", no, kind:SMF.kind, price, at:Date.now(), by:ME.id, byName});
  D.semp.push({id, no, name, phone:f.elements.phone.value.trim(), city:f.elements.city.value, by:ME.id});
  save(); render();
  openDlg(`<div class="dlg osent">${dhead("")}<div class="in"><div class="os-ok"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div><h2 dir="auto">${esc(name)}</h2><p>${tr("Receipt and badge number")}</p><b class="os-id sm-big" dir="ltr">#${no}</b><p class="note">${tr("Write this number on the receipt.")}</p></div><footer><button class="btn pri wide" type="button" data-a="close">${tr("OK")}</button></footer></div>`);
}, true);
