"use strict";
/* Smart Start seminar money (28 Dec 2026).
   Kept in the "sem" collection: the owner adds each buyer; the team and the speaker (Dr Mohammed Jassem) can read.
   Buyer: {id, k:"buy", name, phone, kind:"hall"|"online", price ($), at, by, byName}   ·   Settings: {id:"cfg", k:"cfg", chair ($ per hall chair)}
   The speaker gets 20% of the total money (not of the net). Vertex keeps: total − speaker's 20% − chairs. */
const SEM_CUT = 0.2, SEM_PRICE = {hall:100, online:75};
const semBuys = () => (D.sem || []).filter(x => x.k === "buy").sort((a, b) => b.at - a.at);
const semCfg = () => (D.sem || []).find(x => x.id === "cfg") || {chair:0};
const usd = n => `<bdi dir="ltr">$${num(Math.round(n * 100) / 100)}</bdi>`;
function semCalc() {
  const L = semBuys(), hall = L.filter(x => x.kind === "hall"), onl = L.filter(x => x.kind === "online"), tot = L.reduce((s, x) => s + (+x.price || 0), 0);
  const chair = +semCfg().chair || 0, chairs = hall.length * chair, spk = tot * SEM_CUT;
  return {L, hall, onl, tot, chair, chairs, spk, net:tot - spk - chairs};
}
const semCard = (cls, label, v, sub = "") => `<div class="sm-c ${cls}"><span>${label}</span><b>${usd(v)}</b>${sub ? `<small>${sub}</small>` : ""}</div>`;

/* Owner, admins and reps: Home → Smart Start */
function vSem() {
  const c = semCalc(), own = isOwner();
  return `<div id="semx">${head("🎓 Smart Start")}
  <p class="note" style="margin:-6px 0 14px">${tr("Saturday 23 January 2027 · Titanic Hall · Online from 25 January")}</p>
  <div class="sm-hero"><span>💰 ${tr("Vertex keeps")}</span><b>${usd(c.net)}</b><small>${tr("Total")} ${usd(c.tot)} − ${tr("Dr Mohammed 20%")} ${usd(c.spk)} − ${tr("Chairs")} ${usd(c.chairs)}</small></div>
  ${own ? `<button class="ow-btn go sm-add" type="button" data-sm="new">${I.plus}<span>${tr("New buyer")}</span></button>` : ""}
  <div class="sm-grid">
    ${semCard("", "🏛️ " + tr("In the hall"), c.hall.reduce((s, x) => s + (+x.price || 0), 0), tr("{0} seats of 100", c.hall.length))}
    ${semCard("", "💻 " + tr("Online"), c.onl.reduce((s, x) => s + (+x.price || 0), 0), tr("{0} people", c.onl.length))}
    ${semCard("spk", "🎤 " + tr("Dr Mohammed 20%"), c.spk, tr("20% of the total"))}
    ${own ? `<button class="sm-c chair" type="button" data-sm="chair"><span>🪑 ${tr("Chairs")}</span><b>${usd(c.chairs)}</b><small>${c.chair ? tr("{0} × {1} per chair", c.hall.length, "$" + num(c.chair)) : "✏️ " + tr("Tap to write the cost of 1 chair")}</small></button>` : semCard("chair", "🪑 " + tr("Chairs"), c.chairs, c.chair ? tr("{0} × {1} per chair", c.hall.length, "$" + num(c.chair)) : "")}
  </div>
  <h2 class="h2" style="margin-top:20px">👥 ${tr("Buyers")} · ${c.L.length}</h2>
  ${c.L.length ? `<div class="list">${c.L.map(x => `<div class="li"><span class="tb">${x.kind === "hall" ? "🏛️" : "💻"}</span><div class="tx"><b dir="auto">${esc(x.name)}</b><span class="note">${x.rc ? `🧾 #${esc(String(x.rc))} · ` : ""}${x.badge ? `🎫 #${esc(String(x.badge))} · ` : ""}${x.city ? `📍 ${esc(tr(x.city))} · ` : ""}${x.phone ? `<span dir="ltr">${esc(x.phone)}</span> · ` : ""}${fmtDate(x.at)}${x.byName ? " · " + esc(x.byName) : ""}</span></div><b dir="ltr">$${num(x.price)}</b>${own ? `<button class="x" type="button" data-sm="del" data-v="${x.id}" aria-label="${tr("Delete")}">×</button>` : ""}</div>`).join("")}</div>` : `<div class="cl-empty">🎓 ${tr("No buyers yet")}</div>`}</div>`;
}

/* The speaker (a doctor marked as speaker): his 20%, from the hall and online; tap one to see those people */
let SPK = "";
const semNext = k => Math.max(0, ...semBuys().map(x => +x[k] || 0)) + 1;
const semRow = (x, call) => `<div class="li sm-p"><span class="tb">${x.kind === "hall" ? "🏛️" : "💻"}</span><div class="tx"><b dir="auto">${esc(x.name)}</b><span class="sm-tags">${x.rc ? `<i>🧾 ${tr("Receipt")} <bdi dir="ltr">#${esc(String(x.rc))}</bdi></i>` : ""}${x.badge ? `<i>🎫 ${tr("Badge")} <bdi dir="ltr">#${esc(String(x.badge))}</bdi></i>` : ""}${x.city ? `<i>📍 ${esc(tr(x.city))}</i>` : ""}${x.phone ? `<i><bdi dir="ltr">${esc(x.phone)}</bdi></i>` : ""}</span></div>${call && x.phone ? `<a class="btn sm go" href="tel:${esc(x.phone.replace(/[^\d+]/g, ""))}" aria-label="${tr("Call")}">📞</a>` : ""}<b dir="ltr">$${num(x.price)}</b>${call ? "" : ""}</div>`;
function vSpeaker() {
  const c = semCalc(), h = c.hall.reduce((s, x) => s + (+x.price || 0), 0), o = c.onl.reduce((s, x) => s + (+x.price || 0), 0);
  if (SPK) { const L = SPK === "hall" ? c.hall : c.onl;
    return `<div id="semx" class="sm-spk"><div class="head"><button class="hx-back" type="button" data-sp="" aria-label="${tr("Back")}">${I.back}</button><h1>${SPK === "hall" ? "🏛️ " + tr("In the hall") : "💻 " + tr("Online")}</h1></div>
    <div class="sm-hero"><span>💰 ${tr("Your 20%")}</span><b>${usd((SPK === "hall" ? h : o) * SEM_CUT)}</b><small>${tr("{0} people", L.length)}</small></div>
    ${L.length ? `<div class="list" style="margin-top:14px">${L.map(x => semRow(x, true)).join("")}</div>` : `<div class="cl-empty" style="margin-top:14px">${tr("No buyers yet")}</div>`}</div>`; }
  return `<div id="semx" class="sm-spk">${head("🎤 " + tr("My course money"))}
  <div class="sm-hero"><span>💰 ${tr("You earned")}</span><b>${usd(c.spk)}</b><small>Smart Start · 20%</small></div>
  <div class="sm-grid">
    <button class="sm-c" type="button" data-sp="hall"><span>🏛️ ${tr("In the hall")}</span><b>${usd(h * SEM_CUT)}</b><small>${tr("{0} people", c.hall.length)} ›</small></button>
    <button class="sm-c" type="button" data-sp="online"><span>💻 ${tr("Online")}</span><b>${usd(o * SEM_CUT)}</b><small>${tr("{0} people", c.onl.length)} ›</small></button>
  </div></div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (!b || !ME || !ME.speaker) return; e.preventDefault(); SPK = b.dataset.sp; render(); scrollTo(0, 0); });

/* forms */
let SMF = {kind:"hall"};
function semDlg() {
  openDlg(`<form class="dlg" id="semF">${dhead("➕ " + tr("New buyer"))}<div class="in">
    <div class="chips">${[["hall", "🏛️ " + tr("In the hall") + " $100"], ["online", "💻 " + tr("Online") + " $75"]].map(([k, l]) => `<button class="chip" type="button" data-sm="kind" data-v="${k}" aria-pressed="${SMF.kind === k}">${l}</button>`).join("")}</div>
    <label class="f">${tr("Name")}<input type="text" name="name" dir="auto" required></label>
    <label class="f">${tr("Phone")}<input type="tel" name="phone" dir="ltr" placeholder="0770 123 4567"></label>
    <label class="f">📍 ${tr("City")}<select name="city">${cityOpts("Sulaymaniyah")}</select></label>
    <label class="f">${tr("Money")} ($)<input type="number" inputmode="numeric" name="price" value="${SEM_PRICE[SMF.kind]}" min="0" step="1"></label>
    <div class="two" style="gap:10px"><label class="f">🧾 ${tr("Receipt no.")}<input type="number" inputmode="numeric" name="rc" value="${semNext("rc")}" min="1"></label>
    <label class="f" id="smBadge" ${SMF.kind === "hall" ? "" : "hidden"}>🎫 ${tr("Badge no.")}<input type="number" inputmode="numeric" name="badge" value="${Math.max(0, ...semBuys().filter(x => x.kind === "hall").map(x => +x.badge || 0)) + 1}" min="1"></label></div>
    <label class="f">${tr("Sold by")}<select name="byName">${["Vertex", "Dr Alan", "Dr Omer", "Dr Aso"].map(n => `<option>${n}</option>`).join("")}</select></label></div>
    <footer><button class="btn go wide" type="submit">${I.plus}${tr("Save")}</button></footer></form>`);
}
function semChairDlg() {
  openDlg(`<form class="dlg" id="semC">${dhead("🪑 " + tr("Cost of 1 chair"))}<div class="in">
    <p class="note">${tr("How much the hall costs us for 1 chair. We take it away before Vertex's part.")}</p>
    <label class="f">${tr("Money")} ($)<input type="number" inputmode="decimal" name="chair" value="${semCfg().chair || ""}" min="0" step="0.5" placeholder="0"></label></div>
    <footer><button class="btn pri wide" type="submit">${tr("Save")}</button></footer></form>`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sm]"); if (!b || !isOwner()) return;
  e.preventDefault(); const k = b.dataset.sm, v = b.dataset.v;
  if (k === "new") { SMF = {kind:"hall"}; semDlg(); }
  else if (k === "kind") { SMF.kind = v; const f = $("#semF"); if (f) { f.querySelectorAll("[data-sm=kind]").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === v))); f.elements.price.value = SEM_PRICE[v]; const bg = $("#smBadge"); if (bg) bg.hidden = v !== "hall"; } }
  else if (k === "chair") semChairDlg();
  else if (k === "del") { if (!arm(b)) return; D.sem = D.sem.filter(x => x.id !== v); save(); render(); }
});
document.addEventListener("submit", e => {
  const f = e.target; if (f.id !== "semF" && f.id !== "semC") return; e.preventDefault(); e.stopPropagation();
  if (f.id === "semC") { const n = Math.max(0, +f.elements.chair.value || 0), c = D.sem.find(x => x.id === "cfg"); if (c) c.chair = n; else D.sem.push({id:"cfg", k:"cfg", chair:n}); }
  else { const name = f.elements.name.value.trim(), price = Math.round(+f.elements.price.value || 0); if (!name || !price) return toast(tr("Write the name and the money."));
    D.sem.push({id:uid("sb"), k:"buy", name, phone:f.elements.phone.value.trim(), city:f.elements.city.value, kind:SMF.kind, price, rc:Math.round(+f.elements.rc.value || 0) || semNext("rc"), badge:SMF.kind === "hall" ? Math.round(+f.elements.badge.value || 0) : 0, at:Date.now(), by:ME.id, byName:f.elements.byName.value}); }
  save(); closeDlg(); toast("✓"); render();
}, true);
