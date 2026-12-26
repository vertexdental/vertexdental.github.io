/* ---------- The living Suly sky (login page) ----------
   The scene changes by itself with:
   - the time of day (dawn, day, dusk, night: from Suly's sunrise and sunset),
   - the real weather in Sulaymaniyah (Open-Meteo, free, no key; saved for 30 min),
   - the season (snow on the peaks in winter, flowers in spring, orange hills in autumn),
   - special days (Christmas, New Year, Ramadan, Eid, Newroz, Kurdish Flag Day, Dentist's Day).
   Preview any mix with ?sky=rain,night,christmas in the address. */
const SKY_LAT = 35.5613, SKY_LNG = 45.4373;
let SKYW = null;   // {w:"clear|cloudy|fog|rain|storm|snow", t:temperature, at:time}
try { SKYW = JSON.parse(localStorage.getItem("vx-sky") || "null"); } catch {}

const skyForce = () => { try { return (new URLSearchParams(location.search).get("sky") || "").toLowerCase().split(",").filter(Boolean); } catch { return []; } };
const skyCode = c => c <= 1 ? "clear" : c <= 3 ? "cloudy" : c === 45 || c === 48 ? "fog" : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 95 ? "storm" : "rain";

function skyFetch() {
  if (SKYW && Date.now() - SKYW.at < 30 * 60e3) return;
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${SKY_LAT}&longitude=${SKY_LNG}&current=temperature_2m,weather_code&timezone=auto`)
    .then(r => r.json()).then(j => { const c = j.current; if (!c) return;
      SKYW = {w:skyCode(c.weather_code), t:Math.round(c.temperature_2m), at:Date.now()};
      try { localStorage.setItem("vx-sky", JSON.stringify(SKYW)); } catch {}
      skyRefresh(); })
    .catch(() => {});
}

/* What to show right now */
function skyState(now = new Date()) {
  const F = skyForce(), has = k => F.includes(k);
  const mins = now.getHours() * 60 + now.getMinutes(), P = prayTimes(now), m = t => { const [h, x] = t.split(":").map(Number); return h * 60 + x; };
  const rise = m(P.sunrise), set = m(P.maghrib);
  let phase = mins >= rise - 50 && mins < rise + 50 ? "dawn" : mins >= rise + 50 && mins < set - 60 ? "day" : mins >= set - 60 && mins < set + 35 ? "dusk" : "night";
  ["dawn", "day", "dusk", "night"].forEach(k => { if (has(k)) phase = k; });
  let w = SKYW ? SKYW.w : "clear"; ["clear", "cloudy", "fog", "rain", "storm", "snow"].forEach(k => { if (has(k)) w = k; });
  const mo = now.getMonth() + 1, d = now.getDate();
  let season = mo === 12 || mo <= 2 ? "winter" : mo <= 5 ? "spring" : mo <= 8 ? "summer" : "autumn";
  ["winter", "spring", "summer", "autumn"].forEach(k => { if (has(k)) season = k; });
  const H = hijri(now) || {m:0, d:0};
  let ev = "";
  if (mo === 12 && d >= 24 && d <= 26) ev = "christmas";
  else if ((mo === 12 && d === 31) || (mo === 1 && d === 1)) ev = "newyear";
  else if (mo === 12 && d === 17) ev = "flag";
  else if (mo === 3 && (d === 20 || d === 21)) ev = "newroz";
  else if (mo === 3 && d === 6) ev = "dentist";
  if (H.m === 9) ev = "ramadan";
  if (H.m === 10 && H.d <= 3) ev = "eid";
  if (H.m === 12 && H.d >= 10 && H.d <= 13) ev = "eid";
  ["christmas", "newyear", "flag", "newroz", "dentist", "ramadan", "eid", "none"].forEach(k => { if (has(k)) ev = k === "none" ? "" : k; });
  let hr = now.getHours(); F.forEach(k => { if (/^h\d+$/.test(k)) hr = +k.slice(1); });
  const greet = hr >= 5 && hr < 12 ? "Good morning" : hr >= 12 && hr < 17 ? "Good afternoon" : hr >= 17 && hr < 22 ? "Good evening" : "Up late?";
  return {phase, w, season, ev, greet, t:SKYW ? SKYW.t : null, wet:w === "rain" || w === "storm", year:now.getFullYear()};
}

const SKY_EV = {
  christmas:["Merry Christmas 🎄", "Warm wishes from all of us at Vertex."],
  newyear:["Happy New Year 🎆", "Welcome to {0}. Let's make it great."],
  ramadan:["Ramadan Kareem 🌙", "May this month bring you peace."],
  eid:["Eid Mubarak 🎉", "Happy Eid to you and your family."],
  newroz:["Newroz Pîroz be 🔥", "Happy Newroz from Sulaymaniyah."],
  flag:["Kurdish Flag Day ☀️", "Proud of our flag, proud of Kurdistan."],
  dentist:["Happy Dentist's Day 🦷", "Thank you for every smile you make."]
};
const SKY_ICON = {clear:["☀️", "🌙"], cloudy:["⛅", "☁️"], fog:["🌫️", "🌫️"], rain:["🌧️", "🌧️"], storm:["⛈️", "⛈️"], snow:["❄️", "❄️"]};

function skyText(S, isNew) {
  const e = SKY_EV[S.ev];
  const h1 = e ? tr(e[0]) : S.greet === "Up late?" ? tr("Up late?") + " 🌙" : tr("{0},", tr(S.greet)) + "<br>" + tr("from Suly.");
  const p = e ? tr(e[1], S.year) : isNew ? tr("Create your Vertex account.") : tr("Sign in to your Vertex account.");
  return {h1, p};
}
function skyChip(S) {
  const ic = SKY_ICON[S.w][S.phase === "night" ? 1 : 0];
  return `${ic} ${tr("Sulaymaniyah")}${S.t != null ? ` · <span dir="ltr">${S.t}°</span>` : ""}`;
}

/* The picture: sky, sun or moon, clouds, mountains, decorations, rain or snow */
function skyArt(S) {
  const r = (n, f) => Array.from({length:n}, (_, i) => f(i)).join("");
  const night = S.phase === "night", dim = S.w !== "clear";
  const stars = night && !S.wet && S.w !== "fog" ? `<div class="sk-stars">${r(26, i => `<i style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 55}%;animation-delay:-${(i * .37 % 4).toFixed(2)}s;width:${1 + i % 3}px;height:${1 + i % 3}px"></i>`)}</div>` : "";
  const orb = S.ev === "ramadan" && night ? `<div class="sk-cres"></div>` : night ? `<div class="sk-moon"></div>` : `<div class="sk-sun ${S.phase}"></div>`;
  const clouds = S.w === "clear" ? (S.phase === "day" ? `<div class="sk-clouds few"><b class="c1"></b><b class="c2"></b></div>` : "")
    : `<div class="sk-clouds"><b class="c1"></b><b class="c2"></b><b class="c3"></b><b class="c4"></b></div>`;
  const caps = S.season === "winter" || S.w === "snow" ? `<path class="cap" d="M150 20l-16 22 9-3 7 8 9-9 8 5zM60 60l-12 14 7-2 6 6 6-6 6 3zM300 70l-11 12 6 0 6 5 6-5 7 2zM210 80l-10 10 6-1 5 4 5-4 6 2z"/>` : "";
  const flowers = S.season === "spring" ? r(16, i => `<circle cx="${(i * 24 + 6) % 390}" cy="${176 + (i * 7) % 12}" r="${1.6 + i % 2}" fill="${["#fda4af", "#fde68a", "#f9fafb", "#c4b5fd"][i % 4]}"/>`) : "";
  const lights = night || S.phase === "dusk" ? `<g class="sk-city">${r(22, i => `<rect x="${(i * 17.3 + 4) % 386}" y="${181 + (i * 5) % 9}" width="2.4" height="2.4"/>`)}</g>` : "";
  const fire = S.ev === "newroz" ? `<g transform="translate(150 22) scale(1.6)"><g class="sk-fire"><ellipse cx="0" cy="-6" rx="22" ry="22" fill="#ff9a3c" opacity=".35"/><path d="M0-26c6 9 12 13 9 22-2 6-6 8-9 8s-8-2-9-8c-2-8 4-11 5-17 2 4 4 5 4 9 3-4 2-9 0-14z" fill="#ffb02e"/><path d="M0-12c3 4 5 6 4 10-1 3-3 4-4 4s-4-1-4-4c0-3 2-5 4-10z" fill="#fff1a8"/></g></g>` : "";
  const flag = S.ev === "flag" ? `<g transform="translate(150 22) scale(1.1)"><path d="M0 0v-40" stroke="#e5e7eb" stroke-width="1.6"/><g class="sk-flag"><rect x="0" y="-40" width="30" height="6" fill="#ed2024"/><rect x="0" y="-34" width="30" height="6" fill="#fff"/><rect x="0" y="-28" width="30" height="6" fill="#278e43"/><circle cx="15" cy="-31" r="2.6" fill="#febd11"/></g></g>` : "";
  const tree = S.ev === "christmas" ? `<g transform="translate(318 132)"><path d="M0-46 18-14H8l14 18H6l16 20h-44l16-20h-16l14-18h-10z" fill="#166534"/><rect x="-3" y="24" width="6" height="8" fill="#78350f"/><path d="M0-52l2.4 5 5.4.6-4 3.6 1.1 5.3L0-40.2-4.9-37.5l1.1-5.3-4-3.6 5.4-.6z" fill="#fde047" class="sk-star"/>${r(9, i => `<circle class="sk-bulb" style="animation-delay:-${(i * .3).toFixed(1)}s" cx="${[-6, 6, -10, 9, -2, -14, 13, 2, -8][i]}" cy="${[-30, -26, -12, -8, -16, 6, 10, 2, 18][i]}" r="2.2" fill="${["#f87171", "#fde047", "#60a5fa", "#f472b6"][i % 4]}"/>`)}</g>` : "";
  const tooth = S.ev === "dentist" ? `<g class="sk-tooth" transform="translate(312 96) scale(.5)"><path d="M60 16c-10 0-15 5-24 5S20 15 14 25c-6 11-2 24 2 34 4 11 4 33 13 40 7 5 10-9 12-19 2-9 6-15 19-15s17 6 19 15c2 10 5 24 12 19 9-7 9-29 13-40 4-10 8-23 2-34-6-10-13-4-22-4s-14-5-24-5z" fill="#fff" stroke="#0b1026" stroke-width="4"/><circle cx="44" cy="38" r="6" fill="#0b1026"/><circle cx="76" cy="38" r="6" fill="#0b1026"/><path d="M46 50q14 12 28 0" fill="none" stroke="#0b1026" stroke-width="4" stroke-linecap="round"/></g>` : "";
  const lant = S.ev === "ramadan" ? `<div class="sk-lant">${r(3, i => `<span style="left:${[14, 74, 44][i]}%;--l:${[54, 34, 74][i]}px;animation-delay:-${i * .8}s"><i></i></span>`)}</div>` : "";
  const fw = S.ev === "eid" || S.ev === "newyear" ? `<div class="sk-fw">${r(4, k => `<div class="burst" style="left:${[16, 78, 50, 88][k]}%;top:${[16, 12, 28, 34][k]}%;animation-delay:-${k * .7}s;--c:${["#fde047", "#f472b6", "#60a5fa", "#4ade80"][k]}">${r(12, i => `<i style="transform:rotate(${i * 30}deg)"></i>`)}</div>`)}</div>` : "";
  const mts = `<svg class="sk-mt" viewBox="0 -50 390 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path class="m1" d="M0 120 60 60l40 30 50-70 60 80 40-40 60 50 40-30 40 40v120H0z"/>${caps}${fire}${flag}
    <path class="m2" d="M0 150l70-50 50 40 60-60 70 70 50-30 90 50v20H0z"/>
    <path class="m3" d="M0 175l90-30 80 25 90-35 130 40v25H0z"/>${flowers}${lights}${tree}${tooth}</svg>`;
  const ground = `<div class="sk-ground"></div>`;
  const fall = S.w === "snow" ? `<div class="sk-snow"></div><div class="sk-snow b"></div>` : S.wet ? `<div class="sk-rain"></div>` : "";
  return `<div class="sk-sky"></div>${stars}${orb}${clouds}${fw}${lant}${S.w === "fog" ? `<div class="sk-fog"></div>` : ""}${mts}${ground}${fall}${S.w === "storm" ? `<div class="sk-flash"></div>` : ""}${dim ? `<div class="sk-gloom"></div>` : ""}`;
}
const skyCls = S => `auth sk ph-${S.phase} w-${S.w} s-${S.season}${S.ev ? " ev-" + S.ev : ""}`;

/* Called when the weather arrives: change only the picture, so typed text stays */
function skyRefresh() {
  const root = document.getElementById("skyRoot"); if (!root) return;
  const S = skyState(), isNew = root.classList.contains("new");
  root.className = skyCls(S) + (isNew ? " new" : "");
  const a = document.getElementById("skyArt"), c = document.getElementById("skyChip");
  if (a) a.innerHTML = skyArt(S); if (c) c.innerHTML = skyChip(S); skyFit();
}

/* Put the mountains right on top of the form, whatever its height */
function skyFit() {
  const root = document.getElementById("skyRoot"), card = root && root.querySelector(".sk-card"); if (!card) return;
  root.style.setProperty("--ch", (window.innerHeight - card.getBoundingClientRect().top) + "px");
}
window.addEventListener("resize", skyFit);

/* A short quote that makes people better: a new one each day, words come in one by one */
const SKY_Q = ["Small steps every day make big smiles.", "Be the reason someone smiles today.", "Discipline today, freedom tomorrow.",
  "Every expert was once a beginner.", "Do your work with care and with heart.", "Your best work is still ahead of you.",
  "Learn one new thing today.", "A kind word is the best medicine.", "Patience and practice make perfect.", "Stay humble, work hard, be kind."];
function skyQuote() {
  const d = new Date(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), q = tr(SKY_Q[n % SKY_Q.length]);
  return `<div class="sk-quote"><span class="qm">“</span><p>${q.split(" ").map((w, i) => `<span style="animation-delay:${(0.6 + i * 0.12).toFixed(2)}s">${w}</span>`).join(" ")}</p></div>`;
}
