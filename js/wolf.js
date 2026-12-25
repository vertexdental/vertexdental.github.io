/* ---------- The Wolf, new design (from Saturday 26 Dec 2026) ----------
   The whole day is one chain in time order. Only what must be done now is shown, with the time left.
   A step opens when the one before it is done. Prayers (and the adhkar and meals tied to them) open by the clock,
   so they can show next to the step you are on ("2 circles"). Every day is saved for the archive and the Friday summary.
   Data: one doc a day {k:"wd", day, d:{task:1 done | -1 skipped}, g:{task:1 (THE GAME)}, tm, m, w, wl, j, bk, tot}; settings {k:"wset"}. */
const WLN = {gym:["🏋️", "Gym", "#ef4444"], rel:["🕌", "Religion", "#22c55e"], food:["🍽️", "Food", "#f59e0b"], learn:["🧠", "Learning", "#a78bfa"], read:["📖", "Reading", "#38bdf8"], work:["💼", "Work", "#3b82f6"]};
const WJOBS = {
  vx:["🦷", "Vertex", ["Check new orders and Approve in the app", "Call or visit 2 clinics", "Post 1 story or post on Instagram", "Check stock and what to buy", "Collect unpaid money (Not paid receipts)"]],
  rs:["⭐", "Google review stands", ["Visit new clinics or shops to sell stands", "Deliver stands that are ready", "Follow up with customers by call or WhatsApp", "Post 1 story or post about the stands", "Collect money"]],
  xd:["🚗", "XDust", ["Check today's washes and money in the app", "Check the workers' daily tasks", "Check supplies (soap, wax, towels)", "Post 1 story or post", "Talk to 1 new customer or company"]]};
const WGYM = {push:["Push", 8], legbi:["Legs + Biceps", 9], pull:["Pull", 7], bitri:["Biceps + Triceps + Cardio", 0]};
const WCY = ["push", "legbi", "pull", "bitri"];
const WTIP = {gym:"Sleep on time and put your gym bag by the door the night before.", rel:"When you hear the adhan, put the phone down and walk to the mosque.", food:"Cook meal 2 and meal 3 together at 11:00, so the food is ready.",
  learn:"Start each study hour on time, with the phone on silent.", read:"Keep the book next to your bed.", work:"Before you sleep, pick tomorrow's job tasks."};
const WIF = [zDeed("Break your fast", "Hurry to break it, with dates or water. People stay in good while they hurry to break the fast. (Bukhari, Muslim)"),
  ["Iftar", "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ", 1, "The thirst is gone, the veins are wet, and the reward is sure, insha'Allah. (Abu Dawud) Make dua: the fasting person's dua is not rejected."]];
const WJUM = [zDeed("Ghusl, nice clothes, perfume", "The sunnah of Friday. (Bukhari)"), zDeed("Read Surah al-Kahf", "A light for you until next Friday. (Hakim, Bayhaqi)"), zDeed("Go early to Jumu'ah", "The earlier you go, the bigger the reward. (Bukhari, Muslim)"), ZSAL];

/* Settings */
const wfS = () => D.wolf.find(x => x.k === "wset") || {};
function wfSet(p) { let s = D.wolf.find(x => x.k === "wset"); if (!s) { s = {id:"wset", k:"wset", at:Date.now()}; D.wolf.push(s); } Object.assign(s, p); save(); return s; }
const wfStart = () => wfS().start || "2026-12-26";
const wfWk = () => { const v = wfS().wk; return v == null ? 30 : +v; };          // wake up: minutes before Fajr
const wfGym = () => wfS().gym || "07:00";
const wfSh = () => +wfS().sh || 7;                                                // hours of sleep
/* Sleep time of day k, in minutes from its midnight: tomorrow's wake-up (Fajr − wk) minus the hours of sleep. */
function wfSleepAt(k) { const d = fromKey(k), t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12); return 1440 + hm(prayTimes(t).fajr) - wfWk() - Math.round(wfSh() * 60); }
const wfW0 = () => +wfS().w0 || 92.45;
/* The wolf day starts 1 hour before waking up, so a late night still counts for the day before. */
/* Test mode: walk through Day 1 task by task. The clock jumps to each task's time. Test data is removed on exit and on Day 1. */
let WFT = null;
function wfKey(n) {
  if (WFT && !n) return WFT.k;
  n = n || new Date();
  const wake = hm(prayTimes(n).fajr) - wfWk(), now = n.getHours() * 60 + n.getMinutes();
  if (now < wake - 60) { const y = new Date(n); y.setDate(y.getDate() - 1); return dayKey(y); }
  return dayKey(n);
}
const wfNowMin = k => WFT && k === WFT.k ? WFT.now : Math.floor((Date.now() - new Date(k + "T00:00").getTime()) / 60000);
const wfDoc = k => D.wolf.find(x => x.k === "wd" && x.day === k);
function wfGet(k) { let d = wfDoc(k); if (!d) { d = {id:"wd-" + k, k:"wd", day:k, d:{}, g:{}, at:Date.now()}; D.wolf.push(d); } d.d = d.d || {}; d.g = d.g || {}; return d; }
const wfDur = m => { m = Math.max(0, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return h ? tr("{0}h {1}m", h, r) : tr("{0} min", r); };
const wfSign = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(Math.round(n * 100) / 100);
function wfFast(d) { const h = hijri(d); return !(h && ((h.m === 10 && h.d === 1) || (h.m === 12 && h.d >= 10 && h.d <= 13))); }   // no fasting on Eid and the Tashreeq days

/* Gym: Push → Legs+Bi → Pull → Bi+Tri, no rest days. Friday is always Bi+Tri at home (the gym is closed): the cycle waits,
   and if the cycle's own Bi+Tri day falls on a Friday it counts. Sets and reps change every 2 weeks. */
function wfGymDay(k) {
  const st = fromKey(wfStart()), d = fromKey(k), n = Math.round((d - st) / 864e5), fri = d.getDay() === 5;
  let pos = 0, type = fri ? "bitri" : "push";
  for (let i = 0; i <= n; i++) { const f = new Date(st.getFullYear(), st.getMonth(), st.getDate() + i, 12).getDay() === 5; if (i === n) type = f ? "bitri" : WCY[pos]; if (f) { if (pos === 3) pos = 0; } else pos = (pos + 1) % 4; }
  const wk = n < 0 ? 0 : Math.floor(n / 7) + 1;
  return {n, wk, fri, type, reps:wk <= 2 ? "3×12–15" : wk <= 4 ? "3×10–12" : "3×8–10", small:((n % 2) + 2) % 2 === 0 ? "abs" : "forearm"};
}
let WFZ = null, WFZK = "";
function wfZ() { const key = Math.floor(Date.now() / 60000) + "|" + relX().length; if (WFZK !== key) { WFZ = Object.fromEntries(zTrip().map(s => [s[0], s[3]])); WFZK = key; } return WFZ; }

/* The day plan: every task with its planned start (at) and end (en), in minutes from midnight. */
function wfPlan(k) {
  const day = fromKey(k), P = prayTimes(day), pm = id => hm(P[id]), fri = day.getDay() === 5, G = wfGymDay(k), Z = wfZ(), S = wfS();
  const fast = wfFast(day), why = fastWhy(day), tom = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, 12), fastT = wfFast(tom), whyT = fastWhy(tom);
  const T = []; let cur = pm("fajr") - wfWk(), last = null;
  const mk = (id, ln, ic, nm, ty, dur, o = {}) => ({id, ln, ic, nm, ty, dur, ...o});
  const at = (t, m) => { t.at = m; t.en = m + t.dur; cur = Math.max(cur, t.en); T.push(t); last = t; return t; };   // at a clock time
  const nx = t => { t.at = cur; t.en = cur + t.dur; cur = t.en; T.push(t); last = t; return t; };                  // right after the one before
  const fx = (t, m, en) => { t.fx = 1; t.at = m; t.en = en ?? m + t.dur;                                          // opens by the clock
    if (t.ln === "rel" && last && !last.keep && m >= last.at && m < last.en) { last.en += t.dur; cur = Math.max(cur, last.en); }   // a prayer in the middle makes that hour longer
    cur = Math.max(cur, m + t.dur); T.push(t); return t; };
  const tie = (t, id) => { const p = T.find(x => x.id === id); t.tie = id; t.at = p ? p.at + p.dur : cur; t.en = t.at + t.dur; cur = Math.max(cur, t.en); T.push(t); return t; };   // right after a prayer or meal
  const out = (Z.out || [])[0], pray = (id, name, home) => { const s = zPray(id, name)[3].slice(); if (home && out) s.splice(1, 0, out); return s; };
  // Morning
  at(mk("wake", "rel", "🌅", "Wake up", "steps", 3, {steps:Z.wake}), cur);
  nx(mk("wudu", "rel", "💧", "Wudu", "steps", 7, {steps:Z.wudu}));
  const m1 = nx(mk("meal1", "food", "🍳", fast ? "Meal 1 · Suhoor" : "Meal 1", "deed", 15, {sub:tr("5 eggs + 1 bread") + (fast ? " · " + tr("Intend to fast") + (why ? " (" + tr(why) + ")" : "") : "")}));
  const v1 = nx(mk("vit1", "food", "💊", "Multivitamin + Omega 3", "deed", 2, {sub:tr("With the eggs")}));
  if (fast) for (const t of [m1, v1]) { t.en = Math.max(t.en, pm("fajr")); t.hard = 1; t.win = "before the Fajr adhan"; }
  fx(mk("fajr", "rel", "🕌", "Fajr", "steps", 35, {steps:pray("fajr", "Fajr", 1), win:"until sunrise"}), pm("fajr"), pm("sunrise"));
  tie(mk("morn", "rel", "☀️", "Morning adhkar", "steps", 15, {steps:Z.morn}), "fajr");
  const g0 = hm(wfGym());
  nx(mk("quran", "rel", "📖", "Quran", "steps", Math.max(10, g0 - (G.fri ? 0 : 15) - cur), {steps:Z.quran}));
  if (!G.fri) nx(mk("ggo", "gym", "🚶", "Go to the gym", "deed", 15, {sub:tr("Take your bag, water and towel")}));
  // Gym (Friday at home)
  const gy = WGYM[G.type], home = G.fri ? "🏠 " + tr("At home") : "";
  at(mk("gw", "gym", "⚖️", "Weight", "w", 3, {sub:tr("Every day, before training")}), Math.max(g0, cur));
  nx(mk("gwu", "gym", "🔥", "Warm-up", "deed", 10, {sub:home}));
  nx(mk("gtr", "gym", "🏋️", gy[0], "deed", 80, {sub:[home, gy[1] ? tr("{0} exercises", gy[1]) : "", G.reps].filter(Boolean).join(" · ")}));
  nx(mk("ghi", "gym", "⚡", "HIIT cardio · 15 min", "deed", 15));
  nx(mk("gst", "gym", "🧘", "Stretch", "deed", 10));
  nx(mk("gsm", "gym", G.small === "abs" ? "🎯" : "💪", G.small === "abs" ? "Abs" : "Forearm", "deed", 15, {sub:home}));
  nx(mk("gsh", "gym", "🚿", "Shower · teeth · clothes", "deed", 20, {sub:tr("Shower, brush your teeth, put on your outside clothes")}));
  // Study and rest
  at(mk("ai", "learn", "🤖", "AI · 1 hour", "deed", 60, {min:60, link:GAMEURL, sub:tr("Learn on THE GAME")}), Math.max(600, cur));
  at(mk("cook", "food", "🍳", "Rest + cook", "deed", 30, {par:"rest", sub:tr("Cook chicken + rice for meal 2 and 3")}), Math.max(660, cur));
  at(mk("duha", "rel", "☀️", "Duha", "steps", 10, {par:"rest", steps:Z.duha}), T[T.length - 1].at);
  if (fri) {
    fx(mk("jumua", "rel", "🕋", "Friday sunnah", "steps", 30, {steps:WJUM}), pm("dhuhr") - 60);
    fx(mk("dhuhr", "rel", "🕌", "Jumu'ah", "steps", 50, {win:"until Asr", steps:[ZADHAN, ...(out ? [out] : []), ...ZMOSQ, zDeed("Pray 2 rakah when you enter", "Pray 2 short rakah before you sit, even during the khutbah. (Muslim)"),
      zDeed("Listen to the khutbah quietly", "Do not talk during the khutbah. (Bukhari, Muslim)"), zDeed("Pray Jumu'ah at the mosque", "Jumu'ah with the jamaah.", "dhuhr_m"), ...ZAFTER,
      zDeed("Sunnah · 4 after", "Whoever prays after Jumu'ah, let him pray 4 rakah. (Muslim)", "dhuhr_a"), zDeed("Qada · Dhuhr", "Pray one more Dhuhr as qada.", "dhuhr_q"), ZLEAVE]}), pm("dhuhr") - 15, pm("asr"));
    nx(mk("phy", "learn", "⚛️", "Physics · 1 hour", "deed", 60, {min:60}));
  } else {
    at(mk("phy", "learn", "⚛️", "Physics · 1 hour", "deed", 60, {min:60}), Math.max(690, cur));
    fx(mk("dhuhr", "rel", "🕌", "Dhuhr", "steps", 25, {steps:pray("dhuhr", "Dhuhr", 1), win:"until Asr"}), pm("dhuhr"), pm("asr"));
  }
  nx(mk("zikr", "rel", "📿", "Dhikr", "steps", 10, {steps:Z.zikr}));
  if (cur <= 790) nx(mk("nap", "rel", "😴", "Qaylulah", "deed", 20, {sub:tr("A short nap, 20 min. A sunnah.")}));
  // Work: 13:30 → Maghrib, the 3 jobs together
  for (const j of ["vx", "rs", "xd"]) { const [ic, nm] = WJOBS[j]; at(mk(j, "work", ic, nm, "job", Math.max(60, pm("maghrib") - 810), {par:"work", keep:1, sub:"13:30 → " + tr("Maghrib") + " " + P.maghrib}), 810); }
  fx(mk("asr", "rel", "🕌", "Asr", "steps", 20, {steps:pray("asr", "Asr"), win:"until Maghrib"}), pm("asr"), pm("maghrib"));
  tie(mk("eve", "rel", "🌇", "Evening adhkar", "steps", 15, {steps:Z.eve}), "asr");
  if (fri) fx(mk("fridua", "rel", "🤲", "Friday hour", "steps", 15, {steps:[zDeed("Make dua before Maghrib", "On Friday there is an hour when dua is answered: look for it at the end of the day. (Abu Dawud)")]}), pm("maghrib") - 25);
  const ms = pray("maghrib", "Maghrib"); if (fast) ms.splice(1, 0, ...WIF);
  fx(mk("maghrib", "rel", "🕌", "Maghrib", "steps", 20, {steps:ms, win:"until Isha"}), pm("maghrib"), pm("isha"));
  // Evening: home 30 min after Maghrib, then meal 2
  at(mk("home", "rel", "🏠", "Back home", "steps", 5, {steps:Z.home}), pm("maghrib") + 30);
  nx(mk("meal2", "food", "🍗", "Meal 2", "deed", 15, {sub:tr("300 g chicken + 100 g rice")}));
  tie(mk("vit2", "food", "💊", "Vitamin C + Zinc", "deed", 2, {sub:tr("With meal 2")}), "meal2");
  nx(mk("med", "learn", "🩺", "Medicine · 1 hour", "deed", 60, {min:60, sub:tr("Between meal 2 and meal 3")}));
  fx(mk("isha", "rel", "🕌", "Isha", "steps", 30, {steps:pray("isha", "Isha", 1), win:"until midnight"}), pm("isha"), Math.round((pm("maghrib") + pm("fajr") + 1440) / 2));
  nx(mk("rstudy", "learn", "📿", "Religion study · 30 min", "deed", 30, {min:30}));
  if (Z.extra) nx(mk("extra", "rel", "⭐", "My extras", "steps", 5, {steps:Z.extra}));
  nx(mk("rizq", "rel", "💰", "Rizq & barakah", "steps", 15, {steps:Z.rizq}));
  nx(mk("night", "rel", "🌙", "Night prayer", "steps", 50, {steps:Z.night}));
  nx(mk("dua", "rel", "🤲", "Duaa · 1 hour", "steps", 60, {steps:Z.dua}));
  const sl = wfSleepAt(k);
  fx(mk("meal3", "food", "🍗", "Meal 3", "deed", 15, {par:"n22", sub:tr("300 g chicken + 100 g rice")}), sl - 30);
  tie(mk("vit3", "food", "💊", "Magnesium", "deed", 2, {sub:tr("Helps you sleep")}), "meal3");
  at(mk("read", "read", "📖", "Reading · 30 min", "read", 30, {par:"n22", sub:S.book ? "📘 " + S.book : tr("Phone away, any book you like")}), sl - 30);
  const ss = (Z.sleep || []).filter(s => !String(s[0]).startsWith("Intend to fast"));
  if (fastT) ss.splice(3, 0, zDeed(tr("Intend to fast tomorrow") + (whyT ? " · " + tr(whyT) : ""), "Set your alarm for suhoor."));
  at(mk("game", "learn", "🎮", "THE GAME check", "game", 5, {sub:tr("Goal of the day, prayers, training, learning, wake and sleep")}), sl - 5);
  at(mk("sleep", "rel", "😴", "Sleep", "steps", 10, {steps:ss, last:1, sub:tr("{0} hours of sleep", wfSh())}), sl);
  T.forEach((t, i) => { t.o = i; if (WFGM.includes(t.id)) t.gm = 1; });
  return T.sort((a, b) => (a.last || 0) - (b.last || 0) || a.at - b.at || a.o - b.o);
}
/* What is open now: the first unfinished task (and its group), plus prayers whose time has come and what follows them. */
function wfOpen(T, d, now) {
  const st = id => (d.d || {})[id] || 0, hi = T.findIndex(t => !st(t.id)), head = T[hi], open = [];
  if (head) T.forEach((t, i) => {
    if (i < hi || st(t.id)) return;
    const timeOk = !t.fx || now >= t.at, chain = i === hi || (!!head.par && t.par === head.par);
    const intr = (t.fx && !t.tie && now >= t.at) || (t.tie && st(t.tie) && timeOk);
    if ((chain && timeOk) || intr) open.push(t);
  });
  const pri = open.filter(t => t.fx || t.tie), pp = new Set(pri.map(t => t.par).filter(Boolean)), big = pri.length ? open.filter(t => pri.includes(t) || pp.has(t.par)) : open, small = open.filter(t => !big.includes(t));
  const next = head ? T.slice(hi).find(t => !st(t.id) && !open.includes(t)) : null;
  return {hi, head, open, big, small, next};
}
const wfTask = (k, id) => wfPlan(k).find(t => t.id === id);
const wfMissed = (t, now) => now > t.en + (t.fx ? 0 : 30);   // a prayer is missed when its time is over; other steps 30 min after their planned end
function wfIsOpen(k, id) { const T = wfPlan(k); return wfOpen(T, wfDoc(k) || {d:{}}, wfNowMin(k)).open.some(t => t.id === id); }
function wfScore(k) { const d = wfDoc(k); if (!d || !d.tot) return 0; return Object.values(d.d || {}).filter(v => v === 1).length / d.tot; }
function wfStreak(k) { let n = 0; const d = fromKey(k); if (wfScore(k) < .8) d.setDate(d.getDate() - 1); for (let i = 0; i < 400 && wfScore(dayKey(d)) >= .8; i++) { n++; d.setDate(d.getDate() - 1); } return n; }
function wfLastW(k, before) { const w = D.wolf.filter(x => x.k === "wd" && x.w && (before ? x.day < k : x.day <= k)).sort((a, b) => a.day < b.day ? 1 : -1)[0]; return w ? w.w : 0; }

/* ---------- The page ---------- */
/* What you must also check in THE GAME: wake up, the 5 prayers, training, learning and sleep (+ the goal of the day, at night) */
const WFGM = ["wake", "fajr", "dhuhr", "asr", "maghrib", "isha", "gtr", "ai", "phy", "med", "rstudy"];
let WFLAST = null, WFR = null, WFM = 0, WFOPEN = "";
function wfTimeLine(t, now) {
  if (now < t.at) return [`⏰ <b dir="ltr">${mm2t(t.at)}</b> · ${tr("in {0}", wfDur(t.at - now))}`, ""];
  if (now <= t.en) return [`⏳ ${tr("{0} left", wfDur(t.en - now))}${t.win ? ` <small>· ${tr(t.win)}</small>` : ""}`, ""];
  return [t.hard ? `⛔ ${tr("Too late")}` : `⚠️ ${tr("{0} late", wfDur(now - t.en))}`, " late"];
}
function wfCard(t, now) {
  const [lic, lnm, c] = WLN[t.ln], p = Math.max(3, Math.min(100, Math.round((now - t.at) / Math.max(1, t.en - t.at) * 100))), [cd, late] = wfTimeLine(t, now);
  const hint = {deed:"Tap when done", steps:"Tap to start", w:"Tap to write it", job:"Tap to open", read:"Tap to open", game:"Tap to open"}[t.ty];
  return `<div class="wfc" style="--c:${c}"><span class="wfln">${lic} ${tr(lnm)}</span>
    ${(() => { const av = typeof avSvg === "function" ? avSvg(t.id) : ""; return `<button class="wfb${late}${av ? " av" : ""}" type="button" data-a="wfgo" data-v="${t.id}" style="--p:${p}%" aria-label="${esc(tr(t.nm))}"><span>${av || t.ic}</span>${av ? `<i class="wfbi">${t.ic}</i>` : ""}</button>`; })()}
    <h2 dir="auto">${esc(tr(t.nm))}</h2>${t.sub ? `<p class="wfsub" dir="auto">${esc(t.sub)}</p>` : ""}
    <p class="wfcd${late}">${cd}</p><p class="wfhint">👆 ${tr(hint)}</p>
    ${t.link ? `<a class="btn sm wfgl" href="${t.link}" target="_blank" rel="noopener">🎮 ${tr("Open THE GAME")} ↗</a>` : ""}
    <button class="linkbtn wfsk" type="button" data-a="wfskip" data-v="${t.id}">${tr("Skip")} ›</button></div>`;
}
/* One clean start: on Day 1 (Sat 26 Dec) all test days from before are removed once (days, their prayer marks, and settings). */
const WFHM = ["Muharram", "Safar", "Rabi' I", "Rabi' II", "Jumada I", "Jumada II", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul-Qa'dah", "Dhul-Hijjah"];
const wfTestClean = () => { D.wolf = D.wolf.filter(x => !((x.k === "wd" || x.k === "rel") && x.day === wfStart())); };
function wfReset1() {
  if (WFT || !ON || !isOwner() || wfKey() < "2026-12-26" || D.wolf.some(x => x.k === "wreset1")) return;
  if (!D.wolf.some(x => x.k === "wd" || x.k === "wset")) return;   // wait until the data is loaded
  const n = D.wolf.length;
  D.wolf = D.wolf.filter(x => !((x.k === "wd" && x.day <= "2026-12-26") || (x.k === "rel" && x.day >= "2026-12-24" && x.day <= "2026-12-26") || x.k === "wset"));
  D.wolf.push({id:"wreset1", k:"wreset1", at:Date.now()}); WFLAST = null; save(); if (n - D.wolf.length + 1) toast("🐺 " + tr("Day 1. A clean start!"));
}
function wfView() {
  wfReset1();
  const k = wfKey(), T = wfPlan(k), d = wfDoc(k) || {d:{}, g:{}}, st = id => (d.d || {})[id] || 0, g = d.g || {};
  let now = wfNowMin(k);
  if (WFT) { const h = T.find(t => !st(t.id)); if (h && h.at > WFT.now) WFT.now = h.at; now = WFT.now; }
  const O = wfOpen(T, d, now), G = wfGymDay(k), N = T.length, dn = T.filter(t => st(t.id) === 1).length, gd = T.filter(t => t.gm && st(t.id) === 1 && g[t.id]).length;
  const day = fromKey(k), r = relDoc(k) || {t:{}}, lw = wfLastW(k), w0 = wfW0();
  WFOPEN = O.open.map(t => t.id).join();
  const hj = hijri(day), hs = hj && hj.m >= 1 && hj.m <= 12 ? hj.d + " " + WFHM[hj.m - 1] : "";
  const prog = G.n < 0 ? `🏁 ${tr("Starts in {0} days", -G.n)}` : `🏋️ ${tr("Week {0}", G.wk)} · ${tr("Day {0} of 42", G.n + 1)}`;
  const lanes = Object.entries(WLN).map(([id, [ic, , c]]) => { const L = T.filter(t => t.ln === id), n = L.filter(t => st(t.id) === 1).length;
    return L.length ? `<div class="wflr${n === L.length ? " full" : ""}" style="--c:${c};--p:${pct(n, L.length)}%"><i><span>${ic}</span></i><b dir="ltr">${n}/${L.length}</b></div>` : ""; }).join("");
  const strip = T.map(t => { const s = st(t.id); return `<i class="${s === 1 ? "ok" : s === -1 ? "no" : O.open.includes(t) ? "on" : ""}" style="--c:${WLN[t.ln][2]}"></i>`; }).join("");
  const L = WFLAST && WFLAST.k === k && T.find(t => t.id === WFLAST.id && st(t.id) === 1);
  const banner = L ? `<div class="wfdone"><span>✅ <b dir="auto">${esc(tr(L.nm))}</b></span>${!L.gm ? "" : g[L.id] ? `<span class="wfgok">🎮 ✓</span>` : `<a class="btn sm wfg" href="${GAMEURL}" target="_blank" rel="noopener" data-a="wfgame1" data-v="${L.id}">🎮 ${tr("Check it in THE GAME")} ↗</a>`}<button class="linkbtn" type="button" data-a="wfundo" data-v="${L.id}">↩ ${tr("Undo")}</button><button class="x" type="button" data-a="wflastx" aria-label="${tr("Close")}">×</button></div>` : "";
  const late = T.filter(t => !st(t.id) && wfMissed(t, now));
  let body;
  if (!O.head) body = `<div class="wfc win" style="--c:#facc15"><div class="zkbig">🐺</div><h2>${dn === N ? tr("Day complete!") : tr("Day over")}</h2><p class="wfsub">⭐ ${dn}/${N} · 🎮 ${gd}</p><p class="wfsub">${tr("MashaAllah. Sleep well, wolf.")}</p></div>`;
  else if (!O.open.length) { const t = O.head, [lic, lnm, c] = WLN[t.ln];
    body = `<div class="wfc" style="--c:${c}"><span class="wfln">${lic} ${tr(lnm)}</span><button class="wfb lock" type="button" disabled style="--p:0%"><span>🔒</span></button><h2 dir="auto">${t.ic} ${esc(tr(t.nm))}</h2><p class="wfcd">🔒 ${tr("Opens at {0}", `<b dir="ltr">${mm2t(t.at)}</b>`)} · ${tr("in {0}", wfDur(t.at - now))}</p><p class="wfhint">${tr("Wait for the time. You are early: MashaAllah!")}</p></div>`; }
  else body = `<section class="wfnow n${Math.min(O.big.length, 6)}">${O.big.map(t => wfCard(t, now)).join("")}</section>
    ${O.small.length ? `<p class="wfalso">${tr("Also open now")}:</p><div class="wfmini">${O.small.map(t => { const [cd, lt] = wfTimeLine(t, now); return `<button class="wfm${lt}" type="button" data-a="wfgo" data-v="${t.id}" style="--c:${WLN[t.ln][2]}"><span>${t.ic}</span><b dir="auto">${esc(tr(t.nm))}</b><small>${cd}</small></button>`; }).join("")}</div>` : ""}`;
  const nx = O.next && O.open.length ? `<p class="wfnext">🔒 ${tr("Next")}: <b dir="ltr">${mm2t(O.next.at)}</b> ${O.next.ic} ${esc(tr(O.next.nm))}${O.next.fx ? ` · ${tr("in {0}", wfDur(O.next.at - now))}` : ""}</p>` : "";
  const dl = T.filter(t => st(t.id)), sunOk = !!(r.t || {}).sun, wl = d.wl || 0, fri = day.getDay() === 5;
  const RS = relSet(), qg = Math.round(RS.years * 365.25 * 5), qd = (RS.done0 || 0) + D.wolf.filter(x => x.k === "rel").reduce((n, x) => n + RELP.filter(([q]) => (x.t || {})[q + "_q"]).length, 0);
  const tbar = WFT ? `<div class="wftest"><span>🧪 <b>${tr("TEST")}</b> · ${esc(day.toLocaleDateString(loc(), {weekday:"short", day:"numeric", month:"short"}))} · 🕐 <b dir="ltr">${mm2t(now % 1440)}</b></span><button class="btn sm" type="button" data-a="wftest" data-v="0">✖ ${tr("Exit test")}</button></div>` : "";
  const tbtn = !WFT && wfKey() < wfStart() ? `<button class="btn wide wfpb wftb" type="button" data-a="wftest" data-v="1">🧪 ${tr("Test a full day")}: ${tr("go through Day 1 task by task")}</button>` : "";
  return `<div class="wf">${tbar}
  <div class="wfh"><div><h1>🐺 THE WOLF</h1><p>${esc(day.toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"short"}))}${hs ? " · 🌙 " + esc(hs) : ""}</p><p>${prog}${fastWhy(day) ? " · 🌙 " + tr(fastWhy(day)) : ""}</p></div>
    <div class="wsnd"><button class="btn" type="button" data-a="wsound" aria-pressed="${WS.on}" aria-label="${tr("Music")}">${WS.on ? "🔊" : "🔇"}</button><button class="btn" type="button" data-a="whowl" aria-label="${tr("Howl")}">🐺</button></div></div>
  <div class="wfst"><span>⭐ <b dir="ltr">${dn}/${N}</b></span><span>🎮 <b dir="ltr">${gd}</b></span><span>🔥 <b dir="ltr">${wfStreak(k)}</b></span><button type="button" data-a="wfwh" dir="ltr">⚖️ <b dir="ltr">${lw || w0}</b> kg${lw ? ` <small dir="ltr">(${wfSign(lw - w0)})</small>` : ""}</button></div>
  <div class="wflanes">${lanes}</div>
  <div class="wfstrip" aria-hidden="true">${strip}</div>
  <a class="wlink sm" href="${GAMEURL}" target="_blank" rel="noopener"><span class="wli">🎮</span><span class="wlt"><b>THE GAME</b><span dir="ltr">60 day challenge</span></span><span class="wla">↗</span></a>
  ${fri ? `<button class="wffri" type="button" data-a="wfweek" data-v="0">📊 <b>${tr("Friday: your week summary is ready")}</b><small>${tr("See what to fix next week")} ›</small></button>` : ""}
  ${banner}
  ${body}
  ${nx}
  ${late.length >= 2 ? `<button class="btn sm wflate" type="button" data-a="wflate">⏭ ${tr("Skip {0} missed steps", late.length)}</button>` : ""}
  <div class="wfchips"><div class="wfchip">💧 <button type="button" data-a="wfwater" data-v="-1" aria-label="−">−</button><b dir="ltr">${wl} / 3 L</b><button type="button" data-a="wfwater" data-v="1" aria-label="+">+</button></div>
    <button class="wfchip wfsun${sunOk ? " on" : ""}" type="button" data-a="wfsun" aria-pressed="${sunOk}"><span>🌟</span><span dir="auto">${esc(tr(sunnahOf(k)))}</span><b>${sunOk ? "✅" : "⬜"}</b></button></div>
  <button class="wfdlb" type="button" data-a="wfdl" aria-expanded="${!!U.wfdl}">✓ ${tr("Done today")} <b>${dn}</b> · 🎮 <b>${gd}</b> <span>${U.wfdl ? "▴" : "▾"}</span></button>
  ${U.wfdl ? `<div class="wfl">${dl.length ? dl.map(t => { const s = st(t.id), on = !!g[t.id]; return `<div class="wfr${s === 1 ? "" : " no"}"><span>${s === 1 ? "✅" : "❌"}</span><span dir="auto">${t.ic} ${esc(tr(t.nm))}</span>${s === 1 && t.gm ? `<button class="wfgb${on ? " on" : ""}" type="button" data-a="wfgame" data-v="${t.id}" aria-pressed="${on}" aria-label="THE GAME">🎮${on ? " ✓" : ""}</button>` : "<span></span>"}<button class="linkbtn" type="button" data-a="wfundo" data-v="${t.id}" aria-label="${tr("Undo")}">↩</button></div>`; }).join("") : `<p class="muted" style="margin:0">${tr("Nothing yet")}</p>`}</div>` : ""}
  <div class="wfbtns"><button class="btn" type="button" data-a="wfarch">🗂 ${tr("Archive")}</button><button class="btn" type="button" data-a="wfweek" data-v="0">📊 ${tr("Week")}</button><button class="btn" type="button" data-a="wfset">⚙️ ${tr("Times")}</button></div>
  <div class="wfbtns two"><button class="btn" type="button" data-a="rlset">🔁 ${tr("Qada")} <b dir="ltr">${num(qd)}</b>/<span dir="ltr">${num(qg)}</span></button><button class="btn" type="button" data-a="zkx">⭐ ${tr("My extras")}</button></div>
  ${tbtn}<button class="btn wide wfpb" type="button" data-a="wfplan" data-v="${k < wfStart() ? wfStart() : k}">📋 ${tr("Full day")}: ${tr("see every step until sleep")}</button>
  <h2 class="wsec">🎯 ${tr("Fast & important")}</h2>${wMatrix()}
  <p class="rlay" dir="auto">﴿ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ﴾<small>${tr("Do not lose hope in the mercy of Allah. Allah forgives all sins. (Az-Zumar 53)")}</small></p></div>`;
}

/* ---------- Doing a task ---------- */
function wfMarkDone(k, t, v = 1) {
  const d = wfGet(k); d.d = {...d.d, [t.id]:v};
  if (v === 1) { d.tm = {...(d.tm || {}), [t.id]:Date.now()}; if (t.min) d.m = {...(d.m || {}), [t.id]:t.min}; }
  d.tot = wfPlan(k).length; save();
  if (v === 1) { chime(true); if (navigator.vibrate) navigator.vibrate(30); WFLAST = {k, id:t.id}; wfCheer(k, t); }
  render();
}
function wfCheer(k, t) {
  const T = wfPlan(k), d = wfDoc(k), st = id => (d.d || {})[id] || 0;
  if (T.every(x => st(x.id))) { setTimeout(() => { if (WS.on) howl(); wfWinDlg(k); }, 350); return; }
  const L = T.filter(x => x.ln === t.ln);
  if (L.every(x => st(x.id))) { toast(WLN[t.ln][0] + " " + tr("{0}: all done today!", tr(WLN[t.ln][1]))); if (WS.on && t.ln === "gym") setTimeout(howl, 400); }
}
function wfWinDlg(k) {
  const T = wfPlan(k), d = wfDoc(k) || {d:{}, g:{}}, n = T.filter(t => (d.d || {})[t.id] === 1).length, g = T.filter(t => (d.g || {})[t.id]).length;
  openDlg(`<div class="dlg zkd"><div class="in zkwin"><div class="zkbig">🐺</div><h2>${tr("Day complete!")}</h2><p>⭐ <b>${n}/${T.length}</b> · 🎮 <b>${g}</b></p><p>${tr("MashaAllah. Sleep well, wolf.")}</p></div><footer><button class="btn go wide" type="button" data-a="close">${tr("Continue")}</button></footer></div>`);
}
function wfMarkStep(step, c, k) { const key = step[4]; if (!key) return; const d = relGet(k); if (step[6]) d[key] = c; else d.t = {...d.t, [key]:true}; }
function wfStepDlg() {
  const t = WFR.t; if (!t || !t.steps || !t.steps[WFR.i]) { WFR = null; return closeDlg(); }
  const steps = t.steps, [title, ar, n, en, , by, free] = steps[WFR.i], c = WFR.c, deed = !ar;
  openDlg(`<div class="dlg zkd"><header class="zkt"><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button><div class="wbar"><i style="width:${pct(WFR.i, steps.length)}%;background:${WLN[t.ln][2]}"></i></div><span dir="ltr">${WFR.i + 1}/${steps.length}</span></header>
    <div class="in zkb${typeof avStep === "function" && avStep(t, steps[WFR.i]) ? " hasav" + ((ar || "").length > 110 ? " long" : "") : ""}">${typeof avStep === "function" ? avStep(t, steps[WFR.i]) : ""}<p class="zkk">${t.ic} ${tr(t.nm)}${deed ? "" : ` · <b>${esc(tr(title))}</b>`}</p>${deed ? `<p class="zkdeed" dir="auto">${esc(tr(title))}</p>` : `<p class="zka" dir="rtl" lang="ar">${ar}</p>`}<p class="zke">${esc(tr(en))}</p></div>
    <footer class="zkf">${deed && n === 1 ? `<button class="zkc ok" type="button" data-a="wftap" style="--p:0%"><span><b>✓</b><small>${tr("Done")}</small></span></button>`
      : `<button class="zkc" type="button" data-a="wftap" style="--p:${pct(Math.min(c, n), n)}%"><span><b id="zkc">${c}</b><small>/ ${n}${by ? "+" : ""}</small></span></button>`}
    ${free ? `<button class="btn go" type="button" data-a="wffree" style="min-width:160px">${tr("Finish")} ›</button>` : `<button class="linkbtn" type="button" data-a="wfnext">${tr("Skip")} ›</button>`}</footer></div>`);
}
function wfAdvance(mark) {
  const t = WFR.t; if (!t) { WFR = null; return closeDlg(); }
  if (mark) wfMarkStep(t.steps[WFR.i], WFR.c, WFR.k);
  if (WFR.i + 1 < t.steps.length) { if (mark) save(); WFR.i++; WFR.c = 0; WFR.busy = 0; wfStepDlg(); return; }
  const k = WFR.k; WFR = null; closeDlg(); wfMarkDone(k, t);
}
function wfWDlg(k) {
  const last = wfLastW(k), prev = wfLastW(k, true), w0 = wfW0(), d = wfDoc(k) || {};
  openDlg(`<form class="dlg" id="wfwF">${dhead("⚖️ " + tr("Weight"))}<div class="in">
    <label class="f">${tr("Today (kg)")}<input type="text" name="w" inputmode="decimal" autocomplete="off" value="${d.w || ""}" placeholder="${last || w0}" required></label>
    <p class="note" style="margin:0">${tr("Start")}: <b dir="ltr">${w0} kg</b>${prev ? ` · ${tr("Last")}: <b dir="ltr">${prev} kg</b>` : ""}${last ? ` · ${tr("Since start")}: <b dir="ltr">${wfSign(last - w0)} kg</b>` : ""}</p>
    ${wfSpark()}</div><footer><button class="btn go wide" type="submit">✓ ${tr("Save")}</button></footer></form>`);
  setTimeout(() => { const i = $("#wfwF input"); if (i) i.focus(); }, 60);
}
function wfSpark() {
  const W = D.wolf.filter(x => x.k === "wd" && x.w).sort((a, b) => a.day < b.day ? -1 : 1).slice(-42); if (W.length < 2) return "";
  const v = W.map(x => x.w), lo = Math.min(...v) - .3, hi = Math.max(...v) + .3, X = i => (i / (v.length - 1) * 300).toFixed(1), Y = n => (8 + (hi - n) / (hi - lo) * 64).toFixed(1);
  return `<svg class="wfspark" viewBox="0 0 300 80" preserveAspectRatio="none" aria-label="${tr("Weight")}"><polyline points="${v.map((n, i) => X(i) + "," + Y(n)).join(" ")}"/>${v.map((n, i) => `<circle cx="${X(i)}" cy="${Y(n)}" r="2.6"/>`).join("")}</svg><p class="note" style="margin:0;text-align:center" dir="ltr">${W[0].w} → ${W[W.length - 1].w} kg</p>`;
}
function wfJobDlg(k, id) {
  const [ic, name, base] = WJOBS[id], cus = (wfS().jt || {})[id] || [], tk = ((wfDoc(k) || {}).j || {})[id] || {};
  const rows = [...base.map((t, i) => ["b" + i, tr(t), 0]), ...cus.map(x => [x.id, x.t, 1])];
  openDlg(`<div class="dlg">${dhead(ic + " " + tr(name))}<div class="in"><p class="note" style="margin:0">${tr("Tick what you did today. They are only reminders.")}</p>
    <div class="wfjl">${rows.map(([key, t, c]) => `<div class="mxi${tk[key] ? " done" : ""}"><button class="wck" type="button" data-a="wfjt" data-v="${id}|${key}" aria-pressed="${!!tk[key]}" aria-label="${tr("Done")}">${tk[key] ? "✓" : ""}</button><span class="wtx" dir="auto">${esc(t)}</span>${c ? `<button class="x" type="button" data-a="wfjdel" data-v="${id}|${key}" aria-label="${tr("Remove")}">×</button>` : ""}</div>`).join("")}</div>
    <form class="pick" id="wfjF" data-j="${id}" style="margin:0"><input type="text" name="t" maxlength="120" placeholder="＋ ${tr("Add a task")}" dir="auto" aria-label="${tr("Add a task")}" required><button class="btn pri" type="submit">${I.plus}</button></form>
    </div><footer><button class="btn go wide" type="button" data-a="wfjdone" data-v="${id}">✓ ${tr("Done for today")}</button></footer></div>`);
}
function wfReadDlg() {
  const S = wfS(), b = S.book || "", fin = (S.books || []).slice(-5).reverse();
  openDlg(`<div class="dlg">${dhead("📖 " + tr("Reading · 30 min"))}<div class="in">
    <form class="pick" id="wfbF" style="margin:0"><input type="text" name="t" maxlength="120" value="${esc(b)}" placeholder="${tr("Book name")}" dir="auto" aria-label="${tr("Book name")}" required><button class="btn" type="submit">${tr("Save")}</button></form>
    <p class="note" style="margin:0">📵 ${tr("Put your phone away and read for 30 minutes.")}</p>
    ${fin.length ? `<p class="note" style="margin:0">🏁 ${tr("Finished books")}: ${fin.map(x => `<b dir="auto">${esc(x.t)}</b>`).join(" · ")}</p>` : ""}</div>
    <footer>${b ? `<button class="btn" type="button" data-a="wfbookfin">🏁 ${tr("I finished this book")}</button>` : ""}<button class="btn go" type="button" data-a="wfreaddone">✓ ${tr("I read 30 min")}</button></footer></div>`);
}
function wfSetDlg() {
  openDlg(`<form class="dlg" id="wfsF">${dhead("⚙️ " + tr("My times"))}<div class="in">
    <p class="note" style="margin:0">⏰ ${tr("Prayer times are for Sulaymaniyah and change every day.")}</p>
    <label class="f">${tr("Wake up: minutes before Fajr")}<input type="number" name="wk" min="0" max="180" value="${wfWk()}" required></label>
    <label class="f">🏋️ ${tr("Gym")}<input type="time" name="gym" value="${wfGym()}" required></label>
    <label class="f">😴 ${tr("Hours of sleep")}<input type="number" name="sh" min="4" max="10" step="0.5" value="${wfSh()}" required></label>
    <label class="f">🏁 ${tr("Day 1 of the program")}<input type="date" name="start" value="${wfStart()}" required></label>
    <label class="f">⚖️ ${tr("Start weight (kg)")}<input type="text" name="w0" inputmode="decimal" value="${wfW0()}" required></label>
  </div><footer><button class="btn pri" type="submit">${tr("Save")}</button></footer></form>`);
}
/* The whole day plan, for any day (also future days), to check it before you start */
function wfPlanDlg(k) {
  const T = wfPlan(k), d0 = fromKey(k), sh = n => dayKey(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + n, 12)), G = wfGymDay(k);
  openDlg(`<div class="dlg">${dhead("📋 " + tr("Full day"))}<div class="in">
    <div class="wfwh"><button class="btn sm" type="button" data-a="wfplan" data-v="${sh(-1)}" aria-label="${tr("Before")}">‹</button><b>${esc(d0.toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"short"}))}</b><button class="btn sm" type="button" data-a="wfplan" data-v="${sh(1)}" aria-label="${tr("Next")}">›</button></div>
    <p class="wfc1">${G.n < 0 ? "🏁 " + tr("Starts in {0} days", -G.n) : "🏋️ " + tr("Week {0}", G.wk) + " · " + tr("Day {0} of 42", G.n + 1)} · ${T.length} ${tr("steps")}</p>
    <div class="wfl">${T.map(t => `<div class="wfp" style="--c:${WLN[t.ln][2]}"><b dir="ltr">${mm2t(t.at)}</b><span class="wfpi">${t.ic}</span><span><b dir="auto">${esc(tr(t.nm))}</b>${t.sub ? `<small dir="auto">${esc(t.sub)}</small>` : ""}${t.fx ? `<small>🕌 ${tr("Opens at its time")}</small>` : ""}${t.par ? `<small>⏸ ${tr("Same time as another step")}</small>` : ""}</span></div>`).join("")}</div>
  </div></div>`);
}
/* Before sleep: check the whole day in THE GAME */
function wfGameDlg(k) {
  const T = wfPlan(k), d = wfGet(k), g = d.g || {}, st = id => (d.d || {})[id] || 0, tm = d.tm || {};
  const clock = ms => { const x = new Date(ms); return mm2t(x.getHours() * 60 + x.getMinutes()); };
  const wk = T.find(t => t.id === "wake"), sl = T.find(t => t.id === "sleep");
  const rows = [...T.filter(t => t.gm).map(t => [t.id, t.ic, tr(t.nm), st(t.id), t.id === "wake" ? (tm.wake ? clock(tm.wake) : mm2t(wk.at)) : ""]),
    ["goal", "🎯", tr("Goal of the day"), T.filter(t => t.gm).every(t => st(t.id) === 1) ? 1 : 0, ""],
    ["sleep", "😴", tr("Sleep time"), 0, mm2t(sl.at % 1440)]];
  const n = rows.filter(r => g[r[0]]).length;
  openDlg(`<div class="dlg">${dhead("🎮 " + tr("THE GAME check"))}<div class="in">
    <p class="wfc1">${tr("Before you sleep, check these in THE GAME.")}</p>
    <a class="wlink sm" href="${GAMEURL}" target="_blank" rel="noopener"><span class="wli">🎮</span><span class="wlt"><b>THE GAME</b><span>${tr("Open THE GAME")}</span></span><span class="wla">↗</span></a>
    <div class="wfl" style="margin-top:10px">${rows.map(([id, ic, nm, s, tx]) => { const on = !!g[id]; return `<div class="wfr${s === -1 ? " no" : ""}"><span>${s === 1 ? "✅" : s === -1 ? "❌" : "⬜"}</span><span dir="auto">${ic} ${esc(nm)}${tx ? ` <b dir="ltr">${tx}</b>` : ""}</span><button class="wfgb${on ? " on" : ""}" type="button" data-a="wfgamed" data-v="${id}" aria-pressed="${on}" aria-label="THE GAME">🎮${on ? " ✓" : ""}</button><span></span></div>`; }).join("")}</div>
    <p class="wfc1" style="margin-top:10px">🎮 <b dir="ltr">${n}/${rows.length}</b></p>
  </div><footer><button class="btn go wide" type="button" data-a="wfgamedone">✅ ${tr("All checked in THE GAME")}</button></footer></div>`);
}
/* The archive: every day, newest first */
function wfArchDlg() {
  const today = wfKey(), first = [today, wfStart(), ...D.wolf.filter(x => x.k === "wd").map(x => x.day)].sort()[0], ks = [];
  for (const d = fromKey(today); dayKey(d) >= first && ks.length < 400; d.setDate(d.getDate() - 1)) ks.push(dayKey(d));
  openDlg(`<div class="dlg">${dhead("🗂 " + tr("Archive"))}<div class="in"><p class="note" style="margin:0">${tr("Every day is saved here. Tap a day to see it.")}</p>
    <div class="wfal">${ks.map(k => { const d = wfDoc(k), n = d ? Object.values(d.d || {}).filter(v => v === 1).length : 0, tot = (d && d.tot) || 0, p = tot ? Math.round(n / tot * 100) : 0, g = d ? Object.keys(d.g || {}).length : 0;
      return `<button class="wfa" type="button" data-a="wfday" data-v="${k}"><span class="wfad"><b>${esc(fromKey(k).toLocaleDateString(loc(), {weekday:"short"}))}</b> ${esc(fmtDate(fromKey(k)))}${k === today ? " · " + tr("Today") : ""}</span><span class="wbar sm"><i style="width:${p}%;background:${p >= 80 ? "#22c55e" : p >= 50 ? "#f59e0b" : "#ef4444"}"></i></span><span dir="ltr">${d ? `⭐ ${n}/${tot} · ${p}%` : "—"}</span><span dir="ltr">${g ? "🎮 " + g : ""}${d && d.w ? " ⚖️ " + d.w : ""}</span></button>`; }).join("")}</div></div></div>`);
}
function wfDayDlg(k) {
  const T = wfPlan(k), d = wfDoc(k) || {d:{}, g:{}}, st = id => (d.d || {})[id] || 0, n = T.filter(t => st(t.id) === 1).length, r = relDoc(k) || {t:{}}, rt = r.t || {};
  const P5 = ["fajr", "dhuhr", "asr", "maghrib", "isha"], cus = wfS().jt || {};
  const jobs = Object.entries(WJOBS).map(([j, [ic, , base]]) => { const names = Object.keys(((d.j || {})[j]) || {}).map(key => key[0] === "b" ? tr(base[+key.slice(1)] || "") : ((cus[j] || []).find(c => c.id === key) || {}).t || "").filter(Boolean);
    return names.length ? `<p class="note" style="margin:0" dir="auto">${ic} ${esc(names.join(" · "))}</p>` : ""; }).join("");
  openDlg(`<div class="dlg">${dhead("📅 " + esc(fromKey(k).toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"long"})))}<div class="in">
    <p class="wfc1">⭐ <b dir="ltr">${n}/${T.length}</b> · 🎮 <b dir="ltr">${Object.keys(d.g || {}).length}</b> · 🕌 ${tr("Mosque")} <b dir="ltr">${P5.filter(p => rt[p + "_m"]).length}/5</b>${d.w ? ` · ⚖️ <b dir="ltr">${d.w} kg</b>` : ""}${d.wl ? ` · 💧 <b dir="ltr">${d.wl} L</b>` : ""}${d.bk ? ` · 📖 <b dir="auto">${esc(d.bk)}</b>` : ""}</p>
    ${r.rk || r.du || r.qp ? `<p class="note" style="margin:0">🌙 ${tr("Night prayer")} <b>${r.rk || 0}</b> · 🤲 ${tr("Duaa")} <b>${wfDur(r.du || 0)}</b> · 📖 ${tr("Quran pages")} <b>${r.qp || 0}</b></p>` : ""}
    ${jobs}
    <div class="wfl">${T.map(t => { const s = st(t.id); return `<div class="wfr${s === 1 ? "" : " no"}"><span>${s === 1 ? "✅" : s === -1 ? "❌" : "⬜"}</span><span dir="auto"><small dir="ltr">${mm2t(t.at)}</small> ${t.ic} ${esc(tr(t.nm))}</span><span>${(d.g || {})[t.id] ? "🎮" : ""}</span><span></span></div>`; }).join("")}</div>
  </div><footer><button class="btn" type="button" data-a="wfarch">‹ ${tr("Archive")}</button></footer></div>`);
}
/* The week (Saturday to Friday). On Friday it is shown at the top of the page. */
function wfWeekDlg(o = 0) {
  o = Math.max(0, +o || 0);
  const today = wfKey(), ws = wkStart(fromKey(today)); ws.setDate(ws.getDate() - 7 * o);
  const ks = []; for (let i = 0; i < 7; i++) { const k = dayKey(new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + i, 12)); if (k <= today) ks.push(k); }
  const P5 = ["fajr", "dhuhr", "asr", "maghrib", "isha"], lane = {}, per = [], cnt = {gtr:0, ghi:0, gsm:0, read:0, vx:0, rs:0, xd:0}, mins = {ai:0, phy:0, med:0, rstudy:0}, W = [];
  let all = 0, dn = 0, gm = 0, gdn = 0, mosq = 0, qada = 0, rk = 0, du = 0, qp = 0, sun = 0, wl = 0, perfect = 0;
  for (const k of ks) {
    const T = wfPlan(k), d = wfDoc(k) || {d:{}, g:{}}, r = relDoc(k) || {t:{}}, rt = r.t || {}, st = id => (d.d || {})[id] || 0, n = T.filter(t => st(t.id) === 1).length;
    all += T.length; dn += n; gm += T.filter(t => t.gm && st(t.id) === 1 && (d.g || {})[t.id]).length; gdn += T.filter(t => t.gm && st(t.id) === 1).length; per.push([k, T.length ? n / T.length : 0]); if (T.length && n === T.length) perfect++;
    T.forEach(t => { const x = lane[t.ln] = lane[t.ln] || [0, 0]; x[1]++; if (st(t.id) === 1) x[0]++; });
    mosq += P5.filter(p => rt[p + "_m"]).length; qada += P5.filter(p => rt[p + "_q"]).length; rk += r.rk || 0; du += r.du || 0; qp += r.qp || 0; if (rt.sun) sun++;
    for (const id in cnt) if (st(id) === 1) cnt[id]++;
    for (const id in mins) if (st(id) === 1) mins[id] += (d.m || {})[id] || (id === "rstudy" ? 30 : 60);
    wl += d.wl || 0; if (d.w) W.push(d.w);
  }
  const sc = pct(dn, all), lanes = Object.entries(lane).map(([id, [a, b]]) => [id, pct(a, b)]).sort((x, y) => x[1] - y[1]), weak = lanes[0], best = per.slice().sort((a, b) => b[1] - a[1])[0];
  const wd = k => esc(fromKey(k).toLocaleDateString(loc(), {weekday:"short"})), nd = ks.length || 1, hr = m => Math.round(m / 6) / 10 + "h", we = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 6, 12);
  const tile = (ic, label, val) => `<div class="wft"><span>${ic}</span><b dir="ltr">${val}</b><small>${tr(label)}</small></div>`;
  openDlg(`<div class="dlg">${dhead("📊 " + tr("Week summary"))}<div class="in">
    <div class="wfwh"><button class="btn sm" type="button" data-a="wfweek" data-v="${o + 1}" aria-label="${tr("Before")}">‹</button><b dir="ltr">${esc(fmtDate(ws))} – ${esc(fmtDate(we))}</b><button class="btn sm" type="button" data-a="wfweek" data-v="${o - 1}" ${o ? "" : "disabled"} aria-label="${tr("Next")}">›</button></div>
    ${ks.length ? `<div class="wfring" style="--p:${sc}%"><span><b>${sc}%</b><small dir="ltr">⭐ ${dn}/${all}</small></span></div>
    <p class="wfc1">🔥 ${tr("Perfect days")}: <b>${perfect}</b> · 🎮 <b dir="ltr">${pct(gm, gdn)}%</b>${best ? ` · 🏆 ${tr("Best day")}: <b>${wd(best[0])}</b>` : ""}</p>
    ${weak && weak[1] < 100 ? `<div class="wffix">🎯 <b>${tr("Fix next week")}: ${WLN[weak[0]][0]} ${tr(WLN[weak[0]][1])} · ${weak[1]}%</b><br>${tr(WTIP[weak[0]])}</div>` : `<div class="wffix">🏆 <b>${tr("Perfect week. Keep going, wolf!")}</b></div>`}
    <div class="wflb">${lanes.slice().reverse().map(([id, p]) => `<div class="wfl1"><span>${WLN[id][0]} ${tr(WLN[id][1])}</span><span class="wbar sm"><i style="width:${p}%;background:${WLN[id][2]}"></i></span><b dir="ltr">${p}%</b></div>`).join("")}</div>
    <div class="wfdays">${per.map(([k, p]) => `<button class="wfdy" type="button" data-a="wfday" data-v="${k}" aria-label="${wd(k)}"><span><i style="height:${Math.max(4, Math.round(p * 100))}%"></i></span><b dir="ltr">${Math.round(p * 100)}</b><small>${wd(k)}</small></button>`).join("")}</div>
    <div class="wfts">${tile("🕌", "Prayers at the mosque", mosq + "/" + nd * 5)}${tile("🌙", "Night prayer rakah", rk)}${tile("🤲", "Duaa", wfDur(du))}${tile("📖", "Quran pages", qp)}${tile("🔁", "Qada", qada)}${tile("🌟", "Sunnah days", sun + "/" + nd)}
      ${tile("🏋️", "Training", cnt.gtr + "/" + nd)}${tile("⚡", "HIIT", cnt.ghi + "/" + nd)}${tile("💪", "Abs / forearm", cnt.gsm + "/" + nd)}${tile("🤖", "AI", hr(mins.ai))}${tile("⚛️", "Physics", hr(mins.phy))}${tile("🩺", "Medicine", hr(mins.med))}
      ${tile("📿", "Religion study", hr(mins.rstudy))}${tile("📖", "Reading", cnt.read + "/" + nd)}${tile("💧", "Water a day", Math.round(wl / nd * 10) / 10 + " L")}${tile("🦷", "Vertex", cnt.vx + "/" + nd)}${tile("⭐", "Review stands", cnt.rs + "/" + nd)}${tile("🚗", "XDust", cnt.xd + "/" + nd)}</div>
    ${W.length ? `<p class="wfc1">⚖️ ${tr("This week")}: <b dir="ltr">${W[0]} → ${W[W.length - 1]} kg</b> · ${tr("Since start")}: <b dir="ltr">${wfSign(W[W.length - 1] - wfW0())} kg</b></p>` : ""}` : `<p class="muted">${tr("Nothing yet")}</p>`}
  </div></div>`);
}

/* ---------- Actions ---------- */
Object.assign(A, {
  wfgo(id) {
    const k = wfKey(), t = wfTask(k, id); if (!t) return;
    if (!wfIsOpen(k, id)) { toast("🔒 " + tr("Finish the step before")); return render(); }
    if (t.ty === "deed") return wfMarkDone(k, t);
    if (t.ty === "steps") { if (!(WFR && WFR.k === k && WFR.id === id)) WFR = {k, id, i:0, c:0}; WFR.t = t; WFR.busy = 0; return wfStepDlg(); }
    if (t.ty === "w") return wfWDlg(k);
    if (t.ty === "job") return wfJobDlg(k, id);
    if (t.ty === "read") return wfReadDlg();
    if (t.ty === "game") return wfGameDlg(k);
  },
  wftap() { if (!WFR || WFR.busy) return; const t = WFR.t; if (!t) return; const s = t.steps[WFR.i], n = s[2], by = s[5] || 1; WFR.c += by; if (navigator.vibrate) navigator.vibrate(12);
    const b = $("#zkc"); if (b) { b.textContent = WFR.c; b.closest(".zkc").style.setProperty("--p", pct(Math.min(WFR.c, n), n) + "%"); }
    if (s[6]) { if (WFR.c === n) chime(true); return; }
    if (WFR.c >= n) { WFR.busy = 1; setTimeout(() => { if (WFR) wfAdvance(true); }, 250); } },
  wfnext() { if (WFR && !WFR.busy) wfAdvance(false); },
  wffree() { if (WFR && !WFR.busy) wfAdvance(WFR.c > 0); },
  wfskip(id, b) { if (!arm(b)) return; const k = wfKey(), t = wfTask(k, id); if (!t) return; if (WFR && WFR.id === id) WFR = null; WFLAST = null; chime(false); wfMarkDone(k, t, -1); },
  wflate(v, b) { if (!arm(b)) return; const k = wfKey(), now = wfNowMin(k), d = wfGet(k), T = wfPlan(k); for (const t of T) if (!d.d[t.id] && wfMissed(t, now)) d.d[t.id] = -1; d.d = {...d.d}; d.tot = T.length; save(); render(); },
  wfundo(id, b) { if (b && !b.closest(".wfdone") && !arm(b)) return; const k = wfKey(), d = wfDoc(k); if (!d) return;
    for (const f of ["d", "g", "tm", "m"]) if (d[f]) { d[f] = {...d[f]}; delete d[f][id]; }
    if (WFLAST && WFLAST.id === id) WFLAST = null; save(); chime(false); render(); },
  wftest(v) { if (+v) { wfTestClean(); WFT = {k:wfStart(), now:0}; WFLAST = null; WFR = null; toast("🧪 " + tr("Test day: tap each task. It is all removed when you exit.")); }
    else { WFT = null; WFLAST = null; WFR = null; wfTestClean(); save(); } scrollTo(0, 0); render(); },
  wflastx() { WFLAST = null; render(); },
  wfgame(id) { const d = wfGet(wfKey()); d.g = {...d.g}; if (d.g[id]) delete d.g[id]; else d.g[id] = 1; chime(!!d.g[id]); save(); render(); },
  wfgamed(id) { const k = wfKey(), d = wfGet(k); d.g = {...d.g}; if (d.g[id]) delete d.g[id]; else d.g[id] = 1; chime(!!d.g[id]); save(); wfGameDlg(k); },
  wfgamedone() { const k = wfKey(), t = wfTask(k, "game"); closeDlg(); if (t && wfIsOpen(k, "game")) wfMarkDone(k, t); else render(); },
  wfgame1(id) { const d = wfGet(wfKey()); d.g = {...d.g, [id]:1}; save(); setTimeout(render, 80); },
  wfwater(v) { const d = wfGet(wfKey()); d.wl = Math.max(0, Math.min(10, (d.wl || 0) + (+v) * .5)); if (d.wl === 3 && +v > 0) chime(true); save(); render(); },
  wfsun() { const k = wfKey(), r = relGet(k); r.t = {...r.t}; if (r.t.sun) delete r.t.sun; else r.t.sun = true; chime(!!r.t.sun); save(); render(); },
  wfdl() { U.wfdl = !U.wfdl; render(); },
  wfwh() { wfWDlg(wfKey()); },
  wfarch() { wfArchDlg(); },
  wfplan(k) { wfPlanDlg(k); },
  wfday(k) { wfDayDlg(k); },
  wfweek(o) { wfWeekDlg(o); },
  wfset() { wfSetDlg(); },
  wfjt(v) { const [j, key] = v.split("|"), k = wfKey(), d = wfGet(k); d.j = {...(d.j || {})}; const m = {...(d.j[j] || {})}; if (m[key]) delete m[key]; else m[key] = 1; d.j[j] = m; chime(!!m[key]); save(); wfJobDlg(k, j); },
  wfjdel(v, b) { if (!arm(b)) return; const [j, key] = v.split("|"), S = wfS(), jt = {...(S.jt || {})}; jt[j] = (jt[j] || []).filter(x => x.id !== key); wfSet({jt}); wfJobDlg(wfKey(), j); },
  wfjdone(j) { const k = wfKey(), t = wfTask(k, j); closeDlg(); if (t && wfIsOpen(k, j)) wfMarkDone(k, t); },
  wfreaddone() { const k = wfKey(), t = wfTask(k, "read"), d = wfGet(k); d.bk = wfS().book || ""; closeDlg(); if (t && wfIsOpen(k, "read")) wfMarkDone(k, t); else { save(); render(); } },
  wfbookfin(v, b) { if (!arm(b)) return; const S = wfS(); if (!S.book) return; wfSet({books:[...(S.books || []), {t:S.book, to:wfKey()}], book:""}); toast("🏁 " + tr("MashaAllah! Pick your next book.")); wfReadDlg(); }
});
document.addEventListener("submit", e => {
  const f = e.target; if (!/^wf[a-z]F$/.test(f.id)) return; e.preventDefault();
  const k = wfKey(), v = n => (f.elements[n] ? f.elements[n].value : "").trim();
  if (f.id === "wfwF") { const w = Math.round(parseFloat(v("w").replace(",", ".")) * 100) / 100; if (!(w >= 30 && w <= 300)) return toast(tr("Write your weight in kg.")); const d = wfGet(k); d.w = w; closeDlg(); const t = wfTask(k, "gw"); if (t && !d.d.gw && wfIsOpen(k, "gw")) wfMarkDone(k, t); else { save(); render(); } return; }
  if (f.id === "wfsF") { const w0 = parseFloat(v("w0").replace(",", ".")); wfSet({wk:Math.max(0, Math.min(180, +v("wk") || 0)), gym:v("gym") || "07:00", sh:Math.max(4, Math.min(10, parseFloat(v("sh")) || 7)), start:v("start") || "2026-12-26", w0:w0 > 30 ? w0 : 92.45}); closeDlg(); toast("✓"); render(); return; }
  if (f.id === "wfjF") { const j = f.dataset.j, t = v("t"); if (!t || !WJOBS[j]) return; const S = wfS(), jt = {...(S.jt || {})}; jt[j] = [...(jt[j] || []), {id:uid("j"), t}]; wfSet({jt}); wfJobDlg(k, j); setTimeout(() => { const i = $("#wfjF input"); if (i) i.focus(); }, 30); return; }
  if (f.id === "wfbF") { const t = v("t"); if (!t) return; wfSet({book:t}); toast("📘 ✓"); wfReadDlg(); render(); return; }
});
/* Keep the time left fresh, and ring softly when a prayer (or a meal) opens. */
setInterval(() => {
  if (!document.body.classList.contains("wolfpage") || document.hidden || dlg().open) return;
  const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
  const m = Math.floor(Date.now() / 60000); if (m === WFM) return; WFM = m;
  const was = WFOPEN; render(); if (was && WFOPEN !== was && WFOPEN.split(",").some(id => id && !was.split(",").includes(id))) { chime(true); if (navigator.vibrate) navigator.vibrate([60, 60, 60]); }
}, 10000);
