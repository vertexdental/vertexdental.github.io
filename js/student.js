/* ---------- Students: Student courses and the University planner ----------
   The planner is one private record in D.clinic: {id:"plan-<uid>", by, kind:"plan", cls:[], exams:[], tasks:[], reqs:[]}
   cls: {id, day (0 Sun … 6 Sat), from "08:30", to "10:00", sub, room}   exams: {id, at, sub, note}
   tasks: {id, t, due, done}   reqs (clinic cases): {id, t, need, got} */
const SDAYS = [6, 0, 1, 2, 3, 4];                // Saturday to Thursday
const PLX = {tab:"cls", day:null, stg:0};
const SDN = {ar:["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], ku:["یەکشەممە", "دووشەممە", "سێشەممە", "چوارشەممە", "پێنجشەممە", "هەینی", "شەممە"]};
const stName = d => SDN[lang] ? SDN[lang][d] : new Date(2024, 0, 7 + d).toLocaleDateString("en-GB", {weekday:"long"});      // 7 Jan 2024 was a Sunday
const stShort = d => SDN[lang] ? SDN[lang][d].replace("شەممە", "شەم").replace("یەکشەم", "یەک").replace("دووشەم", "دوو").replace("سێشەم", "سێ").replace("چوارشەم", "چوار").replace("پێنجشەم", "پێنج") : new Date(2024, 0, 7 + d).toLocaleDateString("en-GB", {weekday:"short"});
function plan() {
  const id = "plan-" + ME.id; D.clinic = D.clinic || [];
  let p = D.clinic.find(x => x.id === id);
  if (!p) { p = {id, by:ME.id, kind:"plan", at:Date.now(), cls:[], exams:[], tasks:[], reqs:[]}; D.clinic.push(p); }
  for (const k of ["cls", "exams", "tasks", "reqs"]) p[k] = p[k] || [];
  return p;
}
const plDays = at => { const a = new Date(at); a.setHours(0, 0, 0, 0); const b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
const plIn = n => n === 0 ? tr("Today") : n === 1 ? tr("Tomorrow") : n > 1 ? tr("in {0} days", n) : tr("Done");
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const toMin = s => { const [h, m] = (s || "0:0").split(":").map(Number); return h * 60 + (m || 0); };

/* what comes next: a class today, else the next exam */
function plNext(p) {
  const d = new Date().getDay(), n = nowMin();
  const c = p.cls.filter(x => x.day === d && toMin(x.to) > n).sort((a, b) => toMin(a.from) - toMin(b.from))[0];
  if (c) { const live = toMin(c.from) <= n; return `<div class="pl-next"><span class="pl-k">${live ? "🟢 " + tr("Now") : "⏰ " + tr("Next class")}</span><b dir="auto">${esc(c.sub)}</b><small><span dir="ltr">${esc(c.from)} – ${esc(c.to)}</span>${c.room ? " · " + esc(c.room) : ""}</small>${live ? "" : `<em>${tr("in {0} min", toMin(c.from) - n)}</em>`}</div>`; }
  const e = p.exams.filter(x => plDays(x.at) >= 0).sort((a, b) => a.at - b.at)[0];
  if (e) return `<div class="pl-next ex"><span class="pl-k">📝 ${tr("Next exam")}</span><b dir="auto">${esc(e.sub)}</b><small>${fmtDate(e.at)}</small><em class="big">${plDays(e.at) || "!"}<i>${plDays(e.at) ? tr("days") : tr("Today")}</i></em></div>`;
  return `<div class="pl-next calm"><span class="pl-k">🌿 ${tr("All calm")}</span><b>${tr("Nothing more today.")}</b><small>${tr("Add your classes and exams below.")}</small></div>`;
}
function vPlanner() {
  const p = plan(); if (PLX.day == null) { const d = new Date().getDay(); PLX.day = d === 5 ? 6 : d; }
  const open = p.tasks.filter(t => !t.done).length, soon = p.exams.filter(x => { const n = plDays(x.at); return n >= 0 && n <= 14; }).length;
  const tabs = [["cls", "📚 " + tr("Classes")], ["exams", "📝 " + tr("Exams")], ["tasks", "✅ " + tr("Tasks")]];
  let body = "";
  if (PLX.tab === "cls") {
    const L = p.cls.filter(c => c.day === PLX.day).sort((a, b) => toMin(a.from) - toMin(b.from)), today = new Date().getDay(), n = nowMin();
    body = `<div class="pl-days">${SDAYS.map(d => `<button type="button" data-pl="day" data-v="${d}" class="${PLX.day === d ? "on" : ""}${today === d ? " td" : ""}"><b>${stShort(d)}</b><i>${p.cls.filter(c => c.day === d).length || ""}</i></button>`).join("")}</div>
      <div class="sx-sec"><b>${esc(stName(PLX.day))}</b><button class="cl-add" type="button" data-pl="cnew">＋ ${tr("Class")}</button></div>
      ${L.length ? `<div class="cl-list">${L.map(c => { const live = PLX.day === today && toMin(c.from) <= n && toMin(c.to) > n, past = PLX.day === today && toMin(c.to) <= n;
        return `<button class="pl-cls${live ? " live" : ""}${past ? " past" : ""}" type="button" data-pl="cedit" data-v="${c.id}"><span class="pl-t" dir="ltr"><b>${esc(c.from)}</b><small>${esc(c.to)}</small></span><span class="pl-bar"></span><span class="pl-x"><b dir="auto">${esc(c.sub)}</b>${c.room ? `<small dir="auto">📍 ${esc(c.room)}</small>` : ""}</span>${live ? `<span class="pl-live">${tr("Now")}</span>` : ""}</button>`; }).join("")}</div>`
        : `<div class="cl-empty">☕ ${tr("No classes on this day.")}</div>`}`;
  } else if (PLX.tab === "exams") {
    const L = p.exams.slice().sort((a, b) => a.at - b.at), up = L.filter(x => plDays(x.at) >= 0), old = L.filter(x => plDays(x.at) < 0).reverse();
    body = `<div class="sx-sec"><b>📝 ${tr("Coming exams")}</b><button class="cl-add" type="button" data-pl="enew">＋ ${tr("Exam")}</button></div>
      ${up.length ? `<div class="cl-list">${up.map(e => { const n = plDays(e.at); return `<button class="pl-ex${n <= 3 ? " hot" : ""}" type="button" data-pl="eedit" data-v="${e.id}"><span class="pl-cd"><b>${n || "!"}</b><small>${n ? tr("days") : tr("Today")}</small></span><span class="pl-x"><b dir="auto">${esc(e.sub)}</b><small>${fmtDate(e.at)}${e.note ? ` · <span dir="auto">${esc(e.note)}</span>` : ""}</small></span></button>`; }).join("")}</div>` : `<div class="cl-empty">🎉 ${tr("No exams coming.")}</div>`}
      ${old.length ? `<div class="sx-sec"><b>${tr("Finished")}</b></div><div class="cl-list">${old.slice(0, 8).map(e => `<button class="pl-ex past" type="button" data-pl="eedit" data-v="${e.id}"><span class="pl-cd"><b>✓</b></span><span class="pl-x"><b dir="auto">${esc(e.sub)}</b><small>${fmtDate(e.at)}</small></span></button>`).join("")}</div>` : ""}`;
  } else {
    const L = p.tasks.slice().sort((a, b) => (a.done - b.done) || ((a.due || 9e15) - (b.due || 9e15)));
    body = `<form class="pl-add" id="plTF"><input type="text" name="t" dir="auto" placeholder="${tr("Add a task…")}" aria-label="${tr("Add a task…")}"><input type="date" name="due" aria-label="${tr("Date")}"><button type="submit" aria-label="${tr("Add")}">＋</button></form>
      ${L.length ? `<div class="cl-list">${L.map(t => { const n = t.due ? plDays(t.due) : null; return `<div class="pl-task${t.done ? " done" : ""}"><button class="pl-ck" type="button" data-pl="tdone" data-v="${t.id}" aria-label="${tr("Done")}">${t.done ? "✓" : ""}</button><span class="pl-x"><b dir="auto">${esc(t.t)}</b>${n != null ? `<small class="${n < 0 && !t.done ? "late" : ""}">📅 ${n < 0 ? fmtDate(t.due) : plIn(n)}</small>` : ""}</span><button class="pl-del" type="button" data-pl="tdel" data-v="${t.id}" aria-label="${tr("Delete")}">${I.trash}</button></div>`; }).join("")}</div>` : `<div class="cl-empty">✨ ${tr("No tasks. Enjoy your day!")}</div>`}
      <div class="sx-sec"><b>🦷 ${tr("Clinic requirements")}</b><button class="cl-add" type="button" data-pl="rnew">＋ ${tr("Add")}</button></div>
      ${p.reqs.length ? `<div class="pl-reqs">${p.reqs.map(r => { const pc = Math.min(100, Math.round(r.got / Math.max(1, r.need) * 100)); return `<div class="pl-req${pc >= 100 ? " full" : ""}"><button class="pl-rn" type="button" data-pl="redit" data-v="${r.id}"><b dir="auto">${esc(r.t)}</b><small dir="ltr">${r.got} / ${r.need}</small></button><div class="pl-pb"><i style="width:${pc}%"></i></div><div class="pl-pm"><button type="button" data-pl="rminus" data-v="${r.id}" aria-label="−">−</button><button type="button" data-pl="rplus" data-v="${r.id}" aria-label="+">＋</button></div></div>`; }).join("")}</div>`
        : `<div class="cl-empty">${tr("Count your cases: fillings, extractions, root canals…")}</div>`}`;
  }
  return `<div id="planx">
  <div class="cx-top">${hxBack()}<span>${tr("University planner")}</span></div>
  ${CLCLOUD === false ? `<div class="cl-warn">📱 ${tr("Saved on this phone. It will go to the cloud soon.")}</div>` : ""}
  ${plNext(p)}
  <div class="cl-stats"><div><b>${p.cls.filter(c => c.day === new Date().getDay()).length}</b><small>${tr("Classes today")}</small></div><div><b>${soon}</b><small>${tr("Exams soon")}</small></div><div><b>${open}</b><small>${tr("Tasks")}</small></div></div>
  <div class="cl-tabs pl-tabs">${tabs.map(([k, l]) => `<button type="button" data-pl="tab" data-v="${k}" class="${PLX.tab === k ? "on" : ""}">${l}</button>`).join("")}</div>
  <div class="pl-body">${body}</div></div>`;
}
/* forms */
function plClsForm(id) {
  const p = plan(), c = id ? p.cls.find(x => x.id === id) : {id:"", day:PLX.day, from:"08:30", to:"10:00", sub:"", room:""}; if (!c) return;
  openDlg(`<form class="dlg" id="plCF" data-id="${c.id}">${dhead(id ? tr("Edit class") : tr("New class"))}<div class="in">
    <label class="f">${tr("Subject")}<input type="text" name="sub" value="${esc(c.sub)}" dir="auto" list="plSubs" placeholder="${tr("Oral surgery, Prosthodontics…")}" required></label>${plSubList()}
    <div class="f">${tr("Day")}<div class="pl-dpick">${SDAYS.map(d => `<label><input type="${id ? "radio" : "checkbox"}" name="day" value="${d}" ${d === c.day ? "checked" : ""}><span>${stShort(d)}</span></label>`).join("")}</div></div>
    <div class="two" style="gap:10px"><label class="f">${tr("From")}<input type="time" name="from" value="${esc(c.from)}"></label><label class="f">${tr("To")}<input type="time" name="to" value="${esc(c.to)}"></label></div>
    <label class="f">${tr("Room or teacher")}<input type="text" name="room" value="${esc(c.room || "")}" dir="auto"></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-pl="cdel" data-v="${c.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-pl="csave">${tr("Save")}</button></footer></form>`);
}
const PL_SUBS = ["Oral surgery", "Prosthodontics", "Conservative dentistry", "Endodontics", "Periodontics", "Orthodontics", "Pedodontics", "Oral medicine", "Oral pathology", "Radiology", "Anatomy", "Physiology", "Pharmacology", "Dental materials", "Oral histology", "Community dentistry"];
const plSubList = () => `<datalist id="plSubs">${PL_SUBS.map(s => `<option value="${esc(tr(s))}">`).join("")}${[...new Set(plan().cls.map(c => c.sub))].map(s => `<option value="${esc(s)}">`).join("")}</datalist>`;
function plExForm(id) {
  const p = plan(), e = id ? p.exams.find(x => x.id === id) : {id:"", at:Date.now() + 7 * 864e5, sub:"", note:""}; if (!e) return;
  openDlg(`<form class="dlg" id="plEF" data-id="${e.id}">${dhead(id ? tr("Edit exam") : tr("New exam"))}<div class="in">
    <label class="f">${tr("Subject")}<input type="text" name="sub" value="${esc(e.sub)}" dir="auto" list="plSubs" required></label>${plSubList()}
    <label class="f">${tr("Date")}<input type="date" name="d" value="${dval(e.at)}"></label>
    <label class="f">${tr("Note")}<input type="text" name="note" value="${esc(e.note || "")}" dir="auto" placeholder="${tr("Chapters, room, time…")}"></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-pl="edel" data-v="${e.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-pl="esave">${tr("Save")}</button></footer></form>`);
}
function plReqForm(id) {
  const p = plan(), r = id ? p.reqs.find(x => x.id === id) : {id:"", t:"", need:5, got:0}; if (!r) return;
  openDlg(`<form class="dlg" id="plRF" data-id="${r.id}">${dhead(tr("Clinic requirement"))}<div class="in">
    <label class="f">${tr("Case")}<input type="text" name="t" value="${esc(r.t)}" dir="auto" list="plCases" placeholder="${tr("Class II filling")}" required></label>
    <datalist id="plCases">${["Class I filling", "Class II filling", "Extraction", "Root canal", "Scaling", "Complete denture", "Partial denture", "Crown"].map(s => `<option value="${esc(tr(s))}">`).join("")}</datalist>
    <div class="two" style="gap:10px"><label class="f">${tr("I need")}<input type="number" name="need" value="${r.need}" min="1" max="200" inputmode="numeric"></label><label class="f">${tr("I did")}<input type="number" name="got" value="${r.got}" min="0" max="200" inputmode="numeric"></label></div></div>
    <footer>${id ? `<button class="btn no" type="button" data-pl="rdel" data-v="${r.id}">${I.trash}</button>` : ""}<button class="btn pri" type="button" data-pl="rsave">${tr("Save")}</button></footer></form>`);
}
const plDone = msg => { save(); closeDlg(); if (msg) toast(msg); render(); };
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pl]"); if (!b) return; const k = b.dataset.pl, v = b.dataset.v || "", p = plan();
  if (k === "tab") { PLX.tab = v; render(); }
  else if (k === "day") { PLX.day = +v; render(); }
  else if (k === "cnew") plClsForm(""); else if (k === "cedit") plClsForm(v);
  else if (k === "enew") plExForm(""); else if (k === "eedit") plExForm(v);
  else if (k === "rnew") plReqForm(""); else if (k === "redit") plReqForm(v);
  else if (k === "csave") {
    const f = $("#plCF"), sub = f.elements.sub.value.trim(); if (!sub) return toast(tr("Write the subject."));
    const days = [...f.querySelectorAll("[name=day]:checked")].map(x => +x.value); if (!days.length) return toast(tr("Choose a day."));
    let from = f.elements.from.value || "08:30", to = f.elements.to.value || from; if (toMin(to) <= toMin(from)) to = from;
    const o = {sub, from, to, room:f.elements.room.value.trim()};
    if (f.dataset.id) Object.assign(p.cls.find(x => x.id === f.dataset.id), o, {day:days[0]}); else for (const d of days) p.cls.push({id:uid("c"), day:d, ...o});
    PLX.day = days[0]; plDone("📚 ✓");
  }
  else if (k === "cdel") { if (!arm(b)) return; p.cls = p.cls.filter(x => x.id !== v); plDone(tr("Deleted")); }
  else if (k === "esave") {
    const f = $("#plEF"), sub = f.elements.sub.value.trim(), d = f.elements.d.value; if (!sub) return toast(tr("Write the subject.")); if (!d) return toast(tr("Choose a date."));
    const o = {sub, at:clAt(d, "09:00"), note:f.elements.note.value.trim()};
    if (f.dataset.id) Object.assign(p.exams.find(x => x.id === f.dataset.id), o); else p.exams.push({id:uid("e"), ...o}); plDone("📝 ✓");
  }
  else if (k === "edel") { if (!arm(b)) return; p.exams = p.exams.filter(x => x.id !== v); plDone(tr("Deleted")); }
  else if (k === "tdone") { const t = p.tasks.find(x => x.id === v); if (!t) return; t.done = !t.done; const row = b.closest(".pl-task"); if (row) row.classList.toggle("done", t.done); b.textContent = t.done ? "✓" : ""; save(); if (t.done && typeof uiSound === "function") uiSound("ok"); setTimeout(render, 700); }
  else if (k === "tdel") { const row = b.closest(".pl-task"); p.tasks = p.tasks.filter(x => x.id !== v); save(); if (row) { row.classList.add("bye"); setTimeout(render, 420); } else render(); }
  else if (k === "rsave") {
    const f = $("#plRF"), t = f.elements.t.value.trim(); if (!t) return toast(tr("Write the case."));
    const o = {t, need:Math.max(1, +f.elements.need.value || 1), got:Math.max(0, +f.elements.got.value || 0)};
    if (f.dataset.id) Object.assign(p.reqs.find(x => x.id === f.dataset.id), o); else p.reqs.push({id:uid("r"), ...o}); plDone("🦷 ✓");
  }
  else if (k === "rdel") { if (!arm(b)) return; p.reqs = p.reqs.filter(x => x.id !== v); plDone(tr("Deleted")); }
  else if (k === "rplus" || k === "rminus") { const r = p.reqs.find(x => x.id === v); if (!r) return; r.got = Math.max(0, r.got + (k === "rplus" ? 1 : -1)); save();
    const box = b.closest(".pl-req"), pc = Math.min(100, Math.round(r.got / Math.max(1, r.need) * 100)); if (box) { box.querySelector(".pl-rn small").textContent = `${r.got} / ${r.need}`; box.querySelector(".pl-pb i").style.width = pc + "%"; box.classList.toggle("full", pc >= 100); }
    if (k === "rplus" && r.got === r.need) toast("🎉 " + tr("Requirement complete!")); }
});
document.addEventListener("submit", e => {
  if (e.target.id !== "plTF") return; e.preventDefault(); const f = e.target, t = f.elements.t.value.trim(); if (!t) return;
  const d = f.elements.due.value; plan().tasks.push({id:uid("t"), t, due:d ? clAt(d, "09:00") : 0, done:false}); save(); render();
  setTimeout(() => { const i = document.querySelector("#plTF [name=t]"); if (i) i.focus(); }, 50);
});

/* ---------- Student courses ---------- */
function vSCourses() {
  const st = PLX.stg || ME.stage || 1;
  const cs = D.courses.filter(c => c.on && c.aud === "student" && (!c.stage || c.stage === st));
  const pk = D.packages.filter(p => p.on && p.stage === st);
  return `<div id="scoursex">
  <div class="cx-top">${hxBack()}<span>${tr("Student courses")}</span></div>
  <section class="sc-hero"><div class="sc-cap">🎓</div><span class="cx-k">${tr("For dental students")}</span><h1>${tr("Learn more than the lectures")}</h1><p>${tr("Courses and kits for your stage.")}</p></section>
  <div class="pl-days sc-stg">${STAGES.map(s => `<button type="button" data-pl="stg" data-v="${s}" class="${st === s ? "on" : ""}${(ME.stage || 1) === s ? " td" : ""}"><small>${tr("Stage")}</small><b>${s}</b></button>`).join("")}</div>
  <div class="sx-sec"><b>📚 ${tr("Courses for stage {0}", st)}</b>${cs.length ? `<span>${cs.length}</span>` : ""}</div>
  ${cs.length ? `<div class="sc-list">${cs.map((c, i) => `<article class="sc-c" style="animation-delay:${.05 + i * .06}s"><span class="sc-ic">🎬</span><div><b dir="auto">${esc(c.title)}</b>${c.desc ? `<small dir="auto">${esc(c.desc)}</small>` : ""}<div class="sc-ft"><span dir="ltr">${c.price ? money(c.price) : tr("Free")}</span>${c.url ? `<a class="cl-add" href="${okUrl(c.url) ? esc(c.url) : "#"}" target="_blank" rel="noopener">${tr("Open")}</a>` : `<button class="cl-add big" type="button" data-a="cadd" data-v="course:${c.id}">＋ ${tr("Add")}</button>`}</div></div></article>`).join("")}</div>`
    : `<div class="sc-soon"><span>🎥</span><b>${tr("New courses are coming")}</b><small>${tr("We are preparing courses for stage {0}.", st)}</small></div>`}
  <a class="sc-feat" href="#courses"><img src="img/course-jassem.jpg?v=1" alt=""><div><span class="cx-k">⭐ ${tr("Also for you")}</span><b>${tr("Your door to the dental world")}</b><small>${tr("After university: what next?")} · Dr Mohammed Jassem</small></div><span class="hx-go">${I.back}</span></a>
  <div class="sx-sec"><b>🎒 ${tr("Your stage kit")}</b></div>
  ${pk.length ? `<div class="sc-list">${pk.map(k => { const a = avail("pack", k.id); return `<article class="sc-c kit"><span class="sc-ic">🎒</span><div><b dir="ltr">${esc(k.name)}</b><small dir="auto">${esc(tr(k.desc || ""))}</small><div class="sc-ft"><span dir="ltr">${money(k.price)}</span><button class="cl-add" type="button" data-a="kview" data-v="${k.id}">${tr("See items")}</button>${a ? `<button class="cl-add big" type="button" data-a="cadd" data-v="pack:${k.id}">＋ ${tr("Add")}</button>` : ""}</div></div></article>`; }).join("")}</div>`
    : `<div class="cl-empty">${tr("No kit for this stage yet.")}</div>`}
  </div>`;
}
document.addEventListener("click", e => { const b = e.target.closest('[data-pl="stg"]'); if (!b) return; PLX.stg = +b.dataset.v; render(); });
