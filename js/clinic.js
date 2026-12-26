/* ---------- My patients: a small clinic manager for each doctor ----------
   One record per patient in D.clinic: {id, by, name, phone, sex, age, alerts, note, at, visits:[], appts:[]}
   visits: {id, at, what, tooth, price, paid, note}   appts: {id, at, what, done}
   Only the doctor can read them (rules: clinic/{id}); a copy also stays on the phone. */
const CLX = {q:"", tab:"today"};
const clPats = () => (D.clinic || []).filter(p => p.by === (ME && ME.id) && !p.kind);
const clPat = id => clPats().find(p => p.id === id);
const clDay = t => { const d = new Date(t); return d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate(); };
const hhmm = t => new Date(t).toLocaleTimeString(loc(), {hour:"2-digit", minute:"2-digit"});
const clDayName = t => { const k = clDay(t), n = Date.now(); return k === clDay(n) ? tr("Today") : k === clDay(n + 864e5) ? tr("Tomorrow") : new Date(t).toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"short"}); };
const clOwes = p => (p.visits || []).reduce((s, v) => s + (+v.price || 0) - (+v.paid || 0), 0);
const clIni = p => `<span class="cl-av s${p.sex === "f" ? "f" : "m"}">${esc(initials(p.name))}</span>`;
function clAppts(from, to) {
  const L = []; for (const p of clPats()) for (const a of p.appts || []) if (a.at >= from && a.at < to) L.push({p, a});
  return L.sort((x, y) => x.a.at - y.a.at);
}
const clWa = (p, a) => waLink(p.phone, tr("Hello {0}, this is a reminder of your dental appointment on {1} at {2}. — {3}", p.name, clDayName(a.at), hhmm(a.at), (ME.role === "doctor" ? tr("Dr.") + " " : "") + ME.name));
function clApRow({p, a}, withDay) {
  return `<div class="cl-ap${a.done ? " done" : ""}"><div class="cl-time"><b dir="ltr">${hhmm(a.at)}</b>${withDay ? `<small>${esc(clDayName(a.at))}</small>` : ""}</div>
    <button class="cl-who" type="button" data-cl="open" data-v="${p.id}">${clIni(p)}<div><b><bdi>${esc(p.name)}</bdi></b><small>${esc(a.what || tr("Visit"))}</small></div></button>
    ${p.phone && !a.done ? `<a class="cl-ic wa" href="${clWa(p, a)}" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>` : ""}<button class="cl-ic ok" type="button" data-cl="apdone" data-v="${p.id}:${a.id}" aria-label="${tr("Done")}">${a.done ? "↺" : "✓"}</button></div>`;
}
function vPatients() {
  const n = Date.now(), t0 = new Date(); t0.setHours(0, 0, 0, 0); const today = clAppts(+t0, +t0 + 864e5), next = clAppts(+t0 + 864e5, +t0 + 864e5 * 15);
  const P = clPats().sort((a, b) => (b.last || b.at) - (a.last || a.at)), q = CLX.q.trim().toLowerCase();
  const list = q ? P.filter(p => (p.name + " " + (p.phone || "")).toLowerCase().includes(q)) : P;
  const owes = P.reduce((s, p) => s + Math.max(0, clOwes(p)), 0);
  return `<div id="clinicx">
  <div class="cx-top">${hxBack()}<span>${tr("My patients")}</span></div>
  ${CLCLOUD === false ? `<div class="cl-warn">📱 ${tr("Saved on this phone. It will go to the cloud soon.")}</div>` : ""}
  <div class="cl-stats"><div><b>${today.filter(x => !x.a.done).length}</b><small>${tr("Today")}</small></div><div><b>${P.length}</b><small>${tr("Patients")}</small></div><div><b dir="ltr">${num(owes)}</b><small>${tr("Not paid yet")}</small></div></div>
  <div class="cl-tabs" role="tablist">${[["today", "📅 " + tr("Appointments")], ["pats", "👥 " + tr("Patients")]].map(([k, l]) => `<button type="button" data-cl="tab" data-v="${k}" class="${CLX.tab === k ? "on" : ""}">${l}</button>`).join("")}</div>
  ${CLX.tab === "today" ? `
    <div class="sx-sec"><b>☀️ ${tr("Today")}</b><button class="cl-add" type="button" data-cl="apnew" data-v="">＋ ${tr("Appointment")}</button></div>
    ${today.length ? `<div class="cl-list">${today.map(x => clApRow(x)).join("")}</div>` : `<div class="cl-empty">🌿 ${tr("No appointments today.")}</div>`}
    <div class="sx-sec"><b>🗓️ ${tr("Next days")}</b></div>
    ${next.length ? `<div class="cl-list">${next.map(x => clApRow(x, 1)).join("")}</div>` : `<div class="cl-empty">${tr("Nothing planned yet.")}</div>`}` : `
    <div class="sx-head" style="padding:0"><label class="sx-sbox"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="clq" value="${esc(CLX.q)}" placeholder="${tr("Search")}" aria-label="${tr("Search")}"></label><button class="cl-add big" type="button" data-cl="pnew">＋ ${tr("New patient")}</button></div>
    <div class="cl-list" id="clList">${clRows(list)}</div>`}
  </div>`;
}
function clRows(list) {
  if (!list.length) return `<div class="cl-empty">🦷 ${clPats().length ? tr("Nothing found") : tr("Add your first patient.")}</div>`;
  const n = Date.now();
  return list.map(p => { const nx = (p.appts || []).filter(a => !a.done && a.at >= n).sort((a, b) => a.at - b.at)[0], ow = clOwes(p);
    return `<button class="cl-pt" type="button" data-cl="open" data-v="${p.id}">${clIni(p)}<div class="cl-ptx"><b><bdi>${esc(p.name)}</bdi>${p.alerts ? ` <span class="cl-alert">⚠️</span>` : ""}</b>
      <small>${nx ? `📅 ${esc(clDayName(nx.at))} · <span dir="ltr">${hhmm(nx.at)}</span>` : (p.visits || []).length ? `${tr("Last visit")}: ${fmtDate(Math.max(...p.visits.map(v => v.at)))}` : (p.phone ? `<span dir="ltr">${esc(p.phone)}</span>` : tr("New"))}</small></div>
      ${ow > 0 ? `<span class="cl-owe" dir="ltr">${num(ow)}</span>` : ""}<span class="hx-go">${I.back}</span></button>`; }).join("");
}
/* the patient card */
function clOpen(id) {
  const p = clPat(id); if (!p) return; const n = Date.now(), ow = clOwes(p);
  const ap = (p.appts || []).slice().sort((a, b) => b.at - a.at), vs = (p.visits || []).slice().sort((a, b) => b.at - a.at);
  openDlg(`<div class="dlg cl-dlg">${dhead(`<bdi>${esc(p.name)}</bdi>`)}<div class="in">
    <div class="cl-card">${clIni(p)}<div><div class="cl-facts">${p.age ? `<span>🎂 ${tr("{0} years", p.age)}</span>` : ""}${p.sex ? `<span>${p.sex === "f" ? "👩 " + tr("Female") : "👨 " + tr("Male")}</span>` : ""}${p.phone ? `<span dir="ltr">📞 ${esc(p.phone)}</span>` : ""}</div>
      ${p.alerts ? `<div class="cl-alerts">⚠️ <b>${tr("Medical alerts")}:</b> <span dir="auto">${esc(p.alerts)}</span></div>` : ""}${p.note ? `<p class="note" dir="auto">${esc(p.note)}</p>` : ""}</div></div>
    <div class="cl-acts">${p.phone ? `<a class="cl-act" href="tel:${esc(p.phone.replace(/[^\d+]/g, ""))}">📞<span>${tr("Call")}</span></a><a class="cl-act" href="https://wa.me/${waNum(normPhone(p.phone) || p.phone)}" target="_blank" rel="noopener">💬<span>WhatsApp</span></a>` : ""}
      <button class="cl-act" type="button" data-cl="apnew" data-v="${p.id}">📅<span>${tr("Appointment")}</span></button><button class="cl-act" type="button" data-cl="vnew" data-v="${p.id}">🦷<span>${tr("Treatment")}</span></button></div>
    ${ow ? `<div class="tot ${ow > 0 ? "" : "g"}"><span>${ow > 0 ? tr("Not paid yet") : tr("Paid extra")}</span><span dir="ltr">${moneyT(Math.abs(ow))}</span></div>` : ""}
    <h3 class="cl-h">📅 ${tr("Appointments")}</h3>
    ${ap.length ? `<div class="cl-mini">${ap.map(a => `<div class="${a.done ? "done" : a.at < n ? "past" : ""}"><b>${esc(clDayName(a.at))} · <span dir="ltr">${hhmm(a.at)}</span></b><span dir="auto">${esc(a.what || tr("Visit"))}</span><button type="button" data-cl="apedit" data-v="${p.id}:${a.id}" aria-label="${tr("Edit")}">✎</button></div>`).join("")}</div>` : `<p class="note">${tr("Nothing planned yet.")}</p>`}
    <h3 class="cl-h">🦷 ${tr("Treatment history")}</h3>
    ${vs.length ? `<div class="cl-tl">${vs.map(v => `<div><i></i><b>${fmtDate(v.at)}${v.tooth ? ` · ${tr("Tooth")} <span dir="ltr">${esc(v.tooth)}</span>` : ""}</b><span dir="auto">${esc(v.what)}</span>${v.note ? `<small dir="auto">${esc(v.note)}</small>` : ""}
      ${+v.price ? `<small dir="ltr">${num(v.price)} IQD${+v.paid < +v.price ? ` · ${tr("paid")} ${num(+v.paid || 0)}` : " ✓"}</small>` : ""}<button type="button" data-cl="vedit" data-v="${p.id}:${v.id}" aria-label="${tr("Edit")}">✎</button></div>`).join("")}</div>` : `<p class="note">${tr("No treatments yet.")}</p>`}
  </div><footer><button class="btn" type="button" data-cl="pedit" data-v="${p.id}">✎ ${tr("Edit patient")}</button></footer></div>`);
}
/* forms */
const dval = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const tval = t => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
function clPatForm(id) {
  const p = id ? clPat(id) : {id:"", name:"", phone:"", sex:"", age:"", alerts:"", note:""};
  openDlg(`<form class="dlg" id="clPF" data-id="${p.id}">${dhead(id ? tr("Edit patient") : tr("New patient"))}<div class="in">
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(p.name)}" dir="auto" required></label>
    <label class="f">${tr("Phone")}<input type="tel" name="phone" value="${esc(p.phone || "")}" inputmode="tel" dir="ltr" placeholder="07xx xxx xxxx"></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Age")}<input type="number" name="age" value="${p.age || ""}" min="0" max="120" inputmode="numeric"></label>
    <label class="f">${tr("Sex")}<select name="sex"><option value="">—</option><option value="m" ${p.sex === "m" ? "selected" : ""}>${tr("Male")}</option><option value="f" ${p.sex === "f" ? "selected" : ""}>${tr("Female")}</option></select></label></div>
    <label class="f">⚠️ ${tr("Medical alerts")}<input type="text" name="alerts" value="${esc(p.alerts || "")}" dir="auto" placeholder="${tr("Allergy, diabetes, heart, blood thinner…")}"></label>
    <label class="f">${tr("Note")}<textarea name="note" dir="auto">${esc(p.note || "")}</textarea></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-cl="pdel" data-v="${p.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-cl="psave">${tr("Save")}</button></footer></form>`);
}
function clApForm(pid, aid) {
  const p = pid ? clPat(pid) : null, a = p && aid ? (p.appts || []).find(x => x.id === aid) : null;
  const t = a ? a.at : (() => { const d = new Date(); d.setMinutes(0, 0, 0); d.setHours(d.getHours() + 1); return +d; })();
  openDlg(`<form class="dlg" id="clAF" data-p="${pid || ""}" data-id="${a ? a.id : ""}">${dhead(tr("Appointment"))}<div class="in">
    ${p ? `<p class="cl-for">${clIni(p)} <b><bdi>${esc(p.name)}</bdi></b></p>` : `<label class="f">${tr("Patient")}<select name="pid">${clPats().sort((x, y) => x.name.localeCompare(y.name)).map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}<option value="+">＋ ${tr("New patient")}</option></select></label>
      <label class="f" id="clNewName">${tr("Name of the new patient")}<input type="text" name="nname" dir="auto"></label>`}
    <div class="two" style="gap:10px"><label class="f">${tr("Date")}<input type="date" name="d" value="${dval(t)}"></label><label class="f">${tr("Time")}<input type="time" name="t" value="${tval(t)}"></label></div>
    <label class="f">${tr("For")}<input type="text" name="what" value="${esc(a ? a.what : "")}" dir="auto" placeholder="${tr("Checkup, filling, root canal…")}" list="clWhat"></label>${clWhatList()}</div>
    <footer>${a ? `<button class="btn no" type="button" data-cl="apdel" data-v="${pid}:${a.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-cl="apsave">${tr("Save")}</button></footer></form>`);
  const s = document.querySelector('#clAF [name=pid]'), nn = $("#clNewName"); if (s && nn) { const f = () => { nn.hidden = s.value !== "+"; }; if (!clPats().length) s.value = "+"; f(); s.addEventListener("change", f); }
}
const CL_WHAT = ["Checkup", "Cleaning", "Filling", "Root canal", "Extraction", "Crown", "Bridge", "Implant", "Whitening", "Braces", "Denture", "X-ray"];
const clWhatList = () => `<datalist id="clWhat">${CL_WHAT.map(w => `<option value="${esc(tr(w))}">`).join("")}</datalist>`;
function clVisForm(pid, vid) {
  const p = clPat(pid); if (!p) return; const v = vid ? (p.visits || []).find(x => x.id === vid) : {id:"", at:Date.now(), what:"", tooth:"", price:"", paid:"", note:""};
  openDlg(`<form class="dlg" id="clVF" data-p="${pid}" data-id="${v.id}">${dhead(tr("Treatment"))}<div class="in"><p class="cl-for">${clIni(p)} <b><bdi>${esc(p.name)}</bdi></b></p>
    <div class="two" style="gap:10px"><label class="f">${tr("Date")}<input type="date" name="d" value="${dval(v.at)}"></label><label class="f">${tr("Tooth")}<input type="text" name="tooth" value="${esc(v.tooth || "")}" dir="ltr" placeholder="UR6, 36…"></label></div>
    <label class="f">${tr("What was done")}<input type="text" name="what" value="${esc(v.what)}" dir="auto" list="clWhat" required></label>${clWhatList()}
    <div class="two" style="gap:10px"><label class="f">${tr("Price")} (IQD)<input type="number" name="price" value="${v.price || ""}" min="0" step="1000" inputmode="numeric"></label><label class="f">${tr("Paid")} (IQD)<input type="number" name="paid" value="${v.paid || ""}" min="0" step="1000" inputmode="numeric"></label></div>
    <label class="f">${tr("Note")}<textarea name="note" dir="auto">${esc(v.note || "")}</textarea></label></div>
    <footer>${vid ? `<button class="btn no" type="button" data-cl="vdel" data-v="${pid}:${v.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-cl="vsave">${tr("Save")}</button></footer></form>`);
}
const clAt = (d, t) => { const [y, m, dd] = d.split("-").map(Number), [h, mi] = (t || "09:00").split(":").map(Number); return +new Date(y, m - 1, dd, h || 0, mi || 0); };
const clDone = (msg, pid) => { save(); closeDlg(); toast(msg || "✓"); render(); if (pid) setTimeout(() => clOpen(pid), 260); };
document.addEventListener("click", e => {
  const b = e.target.closest("[data-cl]"); if (!b) return; const k = b.dataset.cl, v = b.dataset.v || "", [pid, xid] = v.split(":");
  if (k === "tab") { CLX.tab = v; render(); }
  else if (k === "open") clOpen(v);
  else if (k === "pnew") clPatForm("");
  else if (k === "pedit") clPatForm(v);
  else if (k === "apnew") { if (!v && !clPats().length) { /* first patient comes with the appointment */ } clApForm(v); }
  else if (k === "apedit") clApForm(pid, xid);
  else if (k === "vnew") clVisForm(v);
  else if (k === "vedit") clVisForm(pid, xid);
  else if (k === "psave") {
    const f = $("#clPF"), g = n => f.elements[n].value.trim(), name = g("name"); if (!name) return toast(tr("Enter a name."));
    let p = f.dataset.id ? clPat(f.dataset.id) : null; const phone = g("phone");
    if (!p) { p = {id:uid("pt"), by:ME.id, at:Date.now(), visits:[], appts:[]}; D.clinic.push(p); }
    Object.assign(p, {name, phone, age:+g("age") || "", sex:g("sex"), alerts:g("alerts"), note:g("note")}); clDone("✓", p.id);
  }
  else if (k === "pdel") { if (!arm(b)) return; D.clinic = D.clinic.filter(p => p.id !== v); clDone(tr("Deleted")); }
  else if (k === "apsave") {
    const f = $("#clAF"), g = n => (f.elements[n] ? f.elements[n].value.trim() : ""); let p = f.dataset.p ? clPat(f.dataset.p) : null;
    if (!p) { const s = g("pid"); if (s && s !== "+") p = clPat(s); else { const nm = g("nname"); if (!nm) return toast(tr("Enter a name.")); p = {id:uid("pt"), by:ME.id, at:Date.now(), name:nm, phone:"", visits:[], appts:[]}; D.clinic.push(p); } }
    if (!g("d")) return toast(tr("Choose a date."));
    p.appts = p.appts || []; const at = clAt(g("d"), g("t")), what = g("what");
    const a = f.dataset.id ? p.appts.find(x => x.id === f.dataset.id) : null; if (a) Object.assign(a, {at, what}); else p.appts.push({id:uid("a"), at, what, done:false});
    clDone("📅 ✓", f.dataset.p ? p.id : "");
  }
  else if (k === "apdel") { if (!arm(b)) return; const p = clPat(pid); if (!p) return; p.appts = p.appts.filter(a => a.id !== xid); clDone(tr("Deleted"), pid); }
  else if (k === "apdone") { const p = clPat(pid), a = p && p.appts.find(x => x.id === xid); if (!a) return; a.done = !a.done; if (a.done) p.last = Date.now();
    const row = b.closest(".cl-ap"); if (row) row.classList.toggle("done", a.done); b.textContent = a.done ? "↺" : "✓"; save();
    if (a.done) { toast("✓ " + tr("Done")); setTimeout(() => { if (confirmVis()) clVisForm(pid); }, 0); } }
  else if (k === "vsave") {
    const f = $("#clVF"), g = n => f.elements[n].value.trim(), p = clPat(f.dataset.p); if (!p) return; const what = g("what"); if (!what) return toast(tr("Write what was done."));
    p.visits = p.visits || []; const o = {at:clAt(g("d"), "12:00"), what, tooth:g("tooth"), price:Math.round(+g("price") || 0), paid:Math.round(+g("paid") || 0), note:g("note")};
    const x = f.dataset.id ? p.visits.find(y => y.id === f.dataset.id) : null; if (x) Object.assign(x, o); else p.visits.push({id:uid("v"), ...o}); p.last = Math.max(p.last || 0, o.at);
    clDone("🦷 ✓", p.id);
  }
  else if (k === "vdel") { if (!arm(b)) return; const p = clPat(pid); if (!p) return; p.visits = p.visits.filter(x => x.id !== xid); clDone(tr("Deleted"), pid); }
});
const confirmVis = () => false;   // later: ask to write the treatment after an appointment is done
document.addEventListener("input", e => { if (e.target.id !== "clq") return; CLX.q = e.target.value; const l = $("#clList"); if (l) l.innerHTML = clRows(CLX.q.trim() ? clPats().filter(p => (p.name + " " + (p.phone || "")).toLowerCase().includes(CLX.q.trim().toLowerCase())) : clPats().sort((a, b) => (b.last || b.at) - (a.last || a.at))); });
