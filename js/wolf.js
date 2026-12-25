/* THE WOLF, simple version (asked 26 Dec 2026): one to-do list a day.
   - Fixed every day: wake up, sleep (1 hour earlier every week until the goal), and a blank to-do list for work.
   - One new habit every week, in the order of WLH. */
const WLSTART = "2026-12-26";
/* One habit a week: [id, icon, name, note] */
const WLH = [
  ["pray", "🕌", "5 prayers on time", ""],
  ["ai", "🤖", "AI · 1 hour", "On THE GAME"],
  ["mosque", "🕌", "Prayers at the mosque", ""],
  ["water", "💧", "Water 3 L", ""],
  ["med", "🩺", "Medicine · 1 hour", ""],
  ["sunnah", "🌟", "Sunnah prayers", "2 before Fajr · 4 before and 2 after Dhuhr · 2 after Maghrib · 2 after Isha"],
  ["read", "📖", "Reading · 30 min", "Phone away, before sleep"],
  ["after", "📿", "Adhkar after prayer", "Astaghfirullah ×3 · SubhanAllah ×33 · Alhamdulillah ×33 · Allahu Akbar ×33 · Ayat al-Kursi"],
  ["phy", "⚛️", "Physics · 1 hour", ""],
  ["vit", "💊", "Vitamins", "Multivitamin + Omega 3 · Vitamin C + Zinc · Magnesium"],
  ["qada", "🔁", "Qada prayers", ""],
  ["rstudy", "📚", "Religion study · 30 min", ""],
  ["mornEve", "☀️", "Morning and evening adhkar", ""],
  ["quran", "📖", "Quran", ""],
  ["night", "🌙", "Night prayer", ""],
  ["dua", "🤲", "Duaa · 1 hour", ""],
  ["rizq", "💰", "Rizq adhkar", ""],
  ["dsun", "⭐", "Today's sunnah", ""]
];
/* The gym: the full plan every day, in order (weight → warm-up → training → HIIT → stretch → abs/forearm → shower), and the 3 meals */
const WLG = [
  ["weight", "⚖️", "Weight", ""],
  ["warm", "🔥", "Warm-up", "10 min, before training"],
  ["gym", "🏋️", "Training", ""],
  ["hiit", "⚡", "HIIT cardio · 15 min", "After training"],
  ["stretch", "🧘", "Stretch", "10 min, after HIIT"],
  ["small", "💪", "Abs / forearm", ""],
  ["shower", "🚿", "Shower · teeth · clothes", "At the gym: shower, brush your teeth, put on your outside clothes"],
  ["meal1", "🍳", "Meal 1", "5 eggs + 1 bread · before the Fajr adhan"],
  ["meal2", "🍗", "Meal 2", "300 g chicken + 100 g rice · after the Maghrib prayer"],
  ["meal3", "🍗", "Meal 3", "300 g chicken + 100 g rice · 22:00"]
];
const WLGYM = {push:"Push · 8 exercises", legbi:"Legs + Biceps · 9 exercises", pull:"Pull · 7 exercises", bitri:"Biceps + Triceps + Cardio"};
const WLCY = ["push", "legbi", "pull", "bitri"];
const WLP = [["fajr", "Fajr"], ["dhuhr", "Dhuhr"], ["asr", "Asr"], ["maghrib", "Maghrib"], ["isha", "Isha"]];
const WLHM = ["Muharram", "Safar", "Rabi' I", "Rabi' II", "Jumada I", "Jumada II", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul-Qa'dah", "Dhul-Hijjah"];

/* The day starts at 03:00, so going to sleep after midnight still counts for the day before. */
const wlKey = (n = new Date()) => { const d = new Date(n); if (d.getHours() < 3) d.setDate(d.getDate() - 1); return dayKey(d); };
const wlDays = k => Math.round((fromKey(k) - fromKey(WLSTART)) / 864e5);
const wlWeek = k => Math.floor(wlDays(k) / 7) + 1;
const wlAdd = (k, n) => { const d = fromKey(k); return dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)); };
/* Wake and sleep: week 1 sleep 02:00 / wake 10:00, then 1 hour earlier each week; from week 6 the goal: wake 30 min before Fajr, 7 hours of sleep */
function wlTimes(k) {
  const w = Math.max(1, wlWeek(k));
  if (w <= 5) return {wake:600 - (w - 1) * 60, sleep:(1560 - (w - 1) * 60) % 1440};
  const wake = hm(prayTimes(fromKey(k)).fajr) - 30, wakeT = hm(prayTimes(fromKey(wlAdd(k, 1))).fajr) - 30;
  return {wake, sleep:(wakeT - 420 + 1440) % 1440};
}
/* Gym: counts from the week the habit starts. Friday = Biceps + Triceps at home, and the cycle waits. */
function wlGym(k) {
  const st = fromKey(WLSTART), d = fromKey(k), n = Math.round((d - st) / 864e5);
  if (n < 0) return null;
  let pos = 0, type = "push";
  for (let i = 0; i <= n; i++) { const f = new Date(st.getFullYear(), st.getMonth(), st.getDate() + i, 12).getDay() === 5; if (i === n) type = f ? "bitri" : WLCY[pos]; if (f) { if (pos === 3) pos = 0; } else pos = (pos + 1) % 4; }
  const wk = Math.floor(n / 7) + 1;
  return {type, fri:d.getDay() === 5, reps:wk <= 2 ? "3×12–15" : wk <= 4 ? "3×10–12" : "3×8–10", small:n % 2 === 0 ? "Abs" : "Forearm"};
}
/* The last weight written on or before day k */
const wlLastW = k => { const x = D.wolf.filter(y => y.k === "wl" && y.w && y.day <= k).sort((a, b) => a.day < b.day ? 1 : -1)[0]; return x ? x.w : 0; };
const wlDoc = k => D.wolf.find(x => x.k === "wl" && x.day === k);
function wlGet(k) { let d = wlDoc(k); if (!d) { d = {id:"wl-" + k, k:"wl", day:k, d:{}, todo:[], at:Date.now()}; D.wolf.push(d); } d.d = d.d || {}; d.todo = d.todo || []; return d; }
/* Today's gym list */
function wlGymItems(k) {
  const G = wlGym(k), home = G && G.fri ? " · 🏠 " + tr("At home") : "", P = prayTimes(fromKey(k)), last = wlLastW(k), w0 = 92.45;
  return WLG.filter(([id]) => !(id === "shower" && G && G.fri)).map(([id, ic, nm, note]) => {
    let n = note ? tr(note) : "", name = nm;
    if (id === "gym" && G) { name = WLGYM[G.type]; n = G.reps + home; }
    if (id === "small" && G) { name = G.small; ic = G.small === "Abs" ? "🎯" : "💪"; n = tr("Every day, it changes: Abs, then Forearm") + home; }
    if ((id === "warm" || id === "hiit" || id === "stretch") && home) n += home;
    if (id === "meal2") n += " " + P.maghrib;
    if (id === "weight") n = tr("Start") + " " + w0 + " kg" + (last ? " · " + tr("Last") + " " + last + " kg (" + (last - w0 > 0 ? "+" : "") + (last - w0).toFixed(2) + ")" : "");
    return {id, ic, nm:name, note:n, ty:id === "weight" ? "w" : ""};
  });
}
/* Today's list: wake, the unlocked habits, sleep */
function wlItems(k) {
  const w = Math.max(1, wlWeek(k)), T = wlTimes(k), P = prayTimes(fromKey(k)), L = [];
  L.push({id:"wake", ic:"🌅", nm:"Wake up", note:mm2t(T.wake)});
  WLH.slice(0, Math.min(w, WLH.length)).forEach(([id, ic, nm, note], i) => {
    let n = note ? tr(note) : "";
    if (id === "pray" && T.wake > hm(P.fajr)) n = "⏰ " + tr("Set an alarm for Fajr {0}, pray, then sleep again.", P.fajr);
    L.push({id, ic, nm, note:n, isNew:i === w - 1, pr:["pray", "mosque", "sunnah", "after", "qada"].includes(id)});
  });
  L.push({id:"sleep", ic:"😴", nm:"Sleep", note:mm2t(T.sleep)});
  return L;
}
/* A prayer habit has 5 ticks (one per prayer); the others have 1 */
const wlDone = (d, it) => it.ty === "w" ? !!d.w : it.pr ? WLP.every(([p]) => d.d[it.id + "_" + p]) : !!d.d[it.id];
function wlScore(k) { const d = wlDoc(k), L = [...wlItems(k), ...wlGymItems(k)]; return [d ? L.filter(it => wlDone(d, it)).length : 0, L.length]; }

function wlView() {
  const k = wlKey(), d = wlDoc(k) || {d:{}, todo:[]}, L0 = wlItems(k), GL = wlGymItems(k), L = [...L0, ...GL], w = wlWeek(k), day = wlDays(k), P = prayTimes(fromKey(k));
  const dn = L.filter(it => wlDone(d, it)).length, nw = L0.find(it => it.isNew), next = day >= 0 ? WLH[w] : null, hj = hijri(fromKey(k));
  const dots = Array.from({length:7}, (_, i) => { const kk = wlAdd(k, i - 6), [a, b] = wlScore(kk); return `<i class="${kk === k ? "now" : ""}" style="--p:${b ? Math.round(a / b * 100) : 0}%"></i>`; }).join("");
  const head = it => `<span class="wli">${it.ic}</span><span class="wlb"><b dir="auto">${esc(tr(it.nm))}</b>${it.isNew ? `<em>🆕 ${tr("New")}</em>` : ""}${it.note ? `<small dir="auto">${esc(it.note)}</small>` : ""}`;
  const row = it => {
    if (it.pr) { const n = WLP.filter(([p]) => d.d[it.id + "_" + p]).length;
      return `<div class="wlr${n === 5 ? " ok" : ""}${it.isNew ? " new" : ""}">${head(it)}<span class="wlp">${WLP.map(([p, nm]) => { const on = !!d.d[it.id + "_" + p];
        return `<button type="button" class="${on ? "on" : ""}" data-a="wltick" data-v="${it.id}_${p}" aria-pressed="${on}"><b>${on ? "✓" : esc(tr(nm))}</b><small dir="ltr">${P[p]}</small></button>`; }).join("")}</span></span><span class="wlc">${n === 5 ? "✓" : n + "/5"}</span></div>`; }
    if (it.ty === "w") return `<form class="wlr${d.w ? " ok" : ""}" id="wlwF"><span class="wli">${it.ic}</span><span class="wlb"><b>${tr("Weight")}${d.w ? ` <span dir="ltr">${d.w} kg</span>` : ""}</b><small dir="auto">${esc(it.note)}</small></span><input name="w" inputmode="decimal" autocomplete="off" placeholder="kg" value="${d.w || ""}" aria-label="${tr("Weight")} (kg)"><button class="wlc" type="submit" aria-label="${tr("Save")}">${d.w ? "✓" : "↵"}</button></form>`;
    const on = !!d.d[it.id];
    return `<button type="button" class="wlr${on ? " ok" : ""}${it.isNew ? " new" : ""}" data-a="wltick" data-v="${it.id}" aria-pressed="${on}">${head(it)}</span><span class="wlc">${on ? "✓" : ""}</span></button>`;
  };
  const todo = d.todo.map(t => `<div class="wlr wlt${t.done ? " ok" : ""}"><button type="button" class="wlc" data-a="wltodo" data-v="${t.id}" aria-pressed="${!!t.done}" aria-label="${tr("Done")}">${t.done ? "✓" : ""}</button><span class="wlb" dir="auto">${esc(t.t)}</span><button type="button" class="x" data-a="wltdel" data-v="${t.id}" aria-label="${tr("Delete")}">×</button></div>`).join("");
  return `<div class="wl">
    <div class="wlh"><h1>🐺 THE WOLF</h1><p>${esc(fromKey(k).toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"short"}))}${hj && hj.m ? " · 🌙 " + hj.d + " " + WLHM[hj.m - 1] : ""}</p>
      <p>${day < 0 ? "🏁 " + tr("Starts in {0} days", -day) : tr("Week {0}", w) + " · " + tr("Day {0}", day + 1)}</p></div>
    <div class="wlsum"><div class="wlring" style="--p:${pct(dn, L.length)}%"><b dir="ltr">${dn}/${L.length}</b></div><div class="wlsi"><div class="wldots">${dots}</div>
      ${nw ? `<p>🆕 ${tr("This week")}: <b dir="auto">${nw.ic} ${esc(tr(nw.nm))}</b></p>` : ""}${next ? `<p class="muted">🔒 ${tr("Next week")}: ${next[1]} ${esc(tr(next[2]))}</p>` : ""}</div></div>
    <a class="wlink sm" href="${GAMEURL}" target="_blank" rel="noopener"><span class="wli">🎮</span><span class="wlt"><b>THE GAME</b><span dir="ltr">60 day challenge</span></span><span class="wla">↗</span></a>
    <h2 class="h2">✅ ${tr("Today")}</h2><div class="wll">${L0.map(row).join("")}</div>
    <h2 class="h2">🏋️ ${tr("Gym")}</h2><div class="wll">${GL.map(row).join("")}</div>
    <h2 class="h2">💼 ${tr("Work")}</h2><p class="muted wlsub">Vertex · Google review stands · XDust</p>
    <div class="wll">${todo || `<p class="muted" style="margin:0">${tr("Write what you will do today.")}</p>`}</div>
    <form id="wlF" class="wladd"><input name="t" placeholder="${tr("Add a task")}" autocomplete="off" required dir="auto"><button class="btn go" type="submit" aria-label="${tr("Add")}">+</button></form>
  </div>`;
}
Object.assign(A, {
  wltick(id) { const k = wlKey(), d = wlGet(k); d.d = {...d.d}; if (d.d[id]) delete d.d[id]; else d.d[id] = 1; chime(!!d.d[id]); if (d.d[id] && navigator.vibrate) navigator.vibrate(25);
    save(); render(); const [a, b] = wlScore(k); if (d.d[id] && a === b) toast("🐺 " + tr("All done today. MashaAllah!")); },
  wltodo(id) { const d = wlGet(wlKey()); d.todo = d.todo.map(t => t.id === id ? {...t, done:!t.done} : t); if (d.todo.find(t => t.id === id && t.done)) chime(true); save(); render(); },
  wltdel(id) { const d = wlGet(wlKey()); d.todo = d.todo.filter(t => t.id !== id); save(); render(); }
});
document.addEventListener("submit", e => {
  const f = e.target; if (f && f.id === "wlwF") { e.preventDefault(); const v = parseFloat(String(f.elements.w.value).replace(",", "."));
    if (!(v > 20 && v < 400)) return toast(tr("Write your weight in kg.")); const d = wlGet(wlKey()); d.w = Math.round(v * 100) / 100; chime(true); save(); render(); return; }
  if (!f || f.id !== "wlF") return; e.preventDefault();
  const v = (f.elements.t.value || "").trim(); if (!v) return;
  const d = wlGet(wlKey()); d.todo = [...d.todo, {id:uid("t"), t:v.slice(0, 200), done:false}]; save(); render();
  setTimeout(() => { const i = document.querySelector("#wlF input"); if (i) i.focus(); }, 50);
});
/* A new day shows by itself */
let WLK = "";
setInterval(() => { if (!/wolf/.test(location.hash) || document.querySelector("dialog[open]") || (document.activeElement && document.activeElement.tagName === "INPUT")) return; const k = wlKey(); if (WLK && k !== WLK) render(); WLK = k; }, 60000);
