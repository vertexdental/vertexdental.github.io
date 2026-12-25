/* Ahmad: a small animated cartoon of the owner, drawn in SVG, one scene for every Wolf step.
   avSvg(id) returns the SVG for a task id, or "" when there is no scene. */
const AVC = {skin:"#e9bd98", skin2:"#d49f7a", hair:"#1b1411", beard:"#221915", shirt:"#26262d", shirt2:"#3a3a44", pants:"#34425f", shoe:"#111", eye:"#2a170d"};

/* An animated rotation about (x, y): values are angles, like "0;30;0" */
const avRot = (x, y, v, dur, begin = "0s") => v ? `<animateTransform attributeName="transform" type="rotate" additive="sum" values="${v.split(";").map(a => a + " " + x + " " + y).join(";")}" dur="${dur}" begin="${begin}" repeatCount="indefinite" calcMode="spline" keySplines="${v.split(";").slice(1).map(() => ".45 0 .55 1").join(";")}"/>` : "";
const avMove = (v, dur, begin = "0s") => `<animateTransform attributeName="transform" type="translate" additive="sum" values="${v}" dur="${dur}" begin="${begin}" repeatCount="indefinite" calcMode="spline" keySplines="${v.split(";").slice(1).map(() => ".45 0 .55 1").join(";")}"/>`;

/* Head, centre (0, 0). closed: eyes shut. */
function avHead(o = {}) {
  const c = AVC, eyes = o.closed
    ? `<path d="M-10,-2 q3,2.2 6,0 M4,-2 q3,2.2 6,0" stroke="${c.eye}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<g fill="${c.eye}"><ellipse cx="-7" cy="-2" rx="2.3" ry="2.5"><animate attributeName="ry" values="2.5;2.5;.3;2.5" keyTimes="0;.92;.96;1" dur="4.2s" repeatCount="indefinite"/></ellipse><ellipse cx="7" cy="-2" rx="2.3" ry="2.5"><animate attributeName="ry" values="2.5;2.5;.3;2.5" keyTimes="0;.92;.96;1" dur="4.2s" repeatCount="indefinite"/></ellipse></g><circle cx="-6.2" cy="-2.8" r=".8" fill="#fff"/><circle cx="7.8" cy="-2.8" r=".8" fill="#fff"/>`;
  return `<g>
    <rect x="-6" y="16" width="12" height="12" rx="4" fill="${c.skin2}"/>
    <ellipse cx="-18.5" cy="2" rx="3.6" ry="5.2" fill="${c.skin2}"/><ellipse cx="18.5" cy="2" rx="3.6" ry="5.2" fill="${c.skin2}"/>
    <ellipse cx="0" cy="1" rx="18.5" ry="22" fill="${c.skin}"/>
    <path d="M-19.5,-3 C-22,-24 -8,-33 3,-31 C15,-31 23,-21 20,-4 C19,-13 14,-19 7,-20 C3,-15 -5,-14 -12,-17 C-16,-14 -18,-9 -19.5,-3Z" fill="${c.hair}"/>
    <path d="M-12,-17 C-6,-24 6,-26 14,-20 C8,-21 0,-20 -12,-17Z" fill="#2c221d"/>
    <path d="M-13,-9.5 q5,-3.5 10,-1.2 M3,-10.7 q5,-2.3 10,1.2" stroke="${c.hair}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    ${eyes}
    <path d="M0,0 q2.6,5.5 -.8,7.2" stroke="${c.skin2}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M-18.5,1 C-19,17 -9,26.5 0,26.5 C9,26.5 19,17 18.5,1 C16,9 11,12.5 6.5,11.5 C3,10 -3,10 -6.5,11.5 C-11,12.5 -16,9 -18.5,1Z" fill="${c.beard}"/>
    <path d="M-8,9.6 q8,-4.6 16,0 q-8,2.4 -16,0Z" fill="${c.beard}"/>
    <path d="M-3.4,13.6 q3.4,1.8 6.8,0" stroke="#b5705f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>`;
}
/* An arm from the shoulder (x, y), hanging down; a = angle (+ turns the hand to the left), held = svg at the hand */
function avArm(x, y, a, anim = "", dur = "2s", len = 30, held = "", begin = "0s") {
  const c = AVC;
  return `<g transform="rotate(${a} ${x} ${y})">${avRot(x, y, anim, dur, begin)}
    <rect x="${x - 4.6}" y="${y}" width="9.2" height="${len}" rx="4.6" fill="${c.skin}"/>
    <rect x="${x - 5.8}" y="${y - 3}" width="11.6" height="13" rx="5.5" fill="${c.shirt}"/>
    <circle cx="${x}" cy="${y + len}" r="5.4" fill="${c.skin}"/>${held ? `<g transform="translate(${x} ${y + len})">${held}</g>` : ""}</g>`;
}
const avTorso = () => `<path d="M-23,36 q0,-12 13,-13 h20 q13,1 13,13 v34 q0,4 -4,4 h-38 q-4,0 -4,-4z" fill="${AVC.shirt}"/><path d="M-7,23 q7,6 14,0" stroke="${AVC.shirt2}" stroke-width="2" fill="none"/>`;
function avLegs(mode = "stand") {
  const c = AVC, leg = (x, an, b) => `<g>${an ? avRot(x + 5.5, 72, an, ".7s", b) : ""}<rect x="${x}" y="70" width="11" height="32" rx="5" fill="${c.pants}"/><ellipse cx="${x + 5.5}" cy="103" rx="8" ry="4.2" fill="${c.shoe}"/></g>`;
  if (mode === "walk") return leg(-13, "14;-14;14", "0s") + leg(2, "-14;14;-14", "0s");
  if (mode === "run") return leg(-13, "22;-22;22", "0s").replace(/dur=".7s"/, 'dur=".45s"') + leg(2, "-22;22;-22", "0s").replace(/dur=".7s"/, 'dur=".45s"');
  if (mode === "jack") return `<g>${avRot(-7.5, 72, "0;18;0", ".8s")}<rect x="-13" y="70" width="11" height="32" rx="5" fill="${c.pants}"/><ellipse cx="-7.5" cy="103" rx="8" ry="4.2" fill="${c.shoe}"/></g><g>${avRot(7.5, 72, "0;-18;0", ".8s")}<rect x="2" y="70" width="11" height="32" rx="5" fill="${c.pants}"/><ellipse cx="7.5" cy="103" rx="8" ry="4.2" fill="${c.shoe}"/></g>`;
  if (mode === "sit") return `<path d="M-24,70 h48 q6,0 6,6 v6 q0,5 -6,5 h-48 q-6,0 -6,-5 v-6 q0,-6 6,-6z" fill="${c.pants}"/><ellipse cx="-27" cy="84" rx="7" ry="4" fill="${c.shoe}"/><ellipse cx="27" cy="84" rx="7" ry="4" fill="${c.shoe}"/>`;
  return leg(-13) + leg(2);
}
/* The whole boy at (x, y) = head centre, scale s. o: {l:[a, anim, dur, len, held], r:[...], legs, closed, bob, head} */
function avBoy(x, y, s, o = {}) {
  const L = o.l || [8], R = o.r || [-8];
  const arm = (sx, p) => avArm(sx, 30, p[0], p[1] || "", p[2] || "2s", p[3] || 30, p[4] || "", p[5] || "0s");
  const head = `<g>${o.head ? avRot(0, 22, o.head, o.headDur || "3s") : ""}${avHead({closed:o.closed})}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${o.bob ? avMove(o.bob, o.bobDur || "2s") : ""}
    ${o.legs === "none" ? "" : avLegs(o.legs)}${o.back || ""}${o.front ? "" : ""}${arm(-20, L)}${arm(20, R)}${avTorso()}${o.over || ""}${head}${o.hands || ""}</g>`;
}
/* Arms drawn after the torso (in front of the body) */
function avBoyF(x, y, s, o = {}) {
  const L = o.l || [8], R = o.r || [-8];
  const arm = (sx, p) => avArm(sx, 30, p[0], p[1] || "", p[2] || "2s", p[3] || 30, p[4] || "", p[5] || "0s");
  const head = `<g>${o.head ? avRot(0, 22, o.head, o.headDur || "3s") : ""}${avHead({closed:o.closed})}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${o.bob ? avMove(o.bob, o.bobDur || "2s") : ""}
    ${o.legs === "none" ? "" : avLegs(o.legs)}${avTorso()}${head}${o.under || ""}${arm(-20, L)}${arm(20, R)}${o.over || ""}</g>`;
}
const avT = (x, y, t, sz = 20, extra = "") => `<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" dominant-baseline="central"${extra}>${t}</text>`;
const avFloat = (x, y, t, sz, dur = "2.4s", begin = "0s") => `<g opacity="0">${avT(x, y, t, sz)}<animate attributeName="opacity" values="0;1;0" dur="${dur}" begin="${begin}" repeatCount="indefinite"/>${avMove("0 6;0 -14", dur, begin)}</g>`;
const avStars = n => Array.from({length:n}, (_, i) => { const x = 20 + (i * 53) % 160, y = 14 + (i * 37) % 70; return `<circle cx="${x}" cy="${y}" r="${1 + i % 2}" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="${2 + i % 3}s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`; }).join("");
const avDrops = (x, y, w, n, dur = ".8s", col = "#7dd3fc") => Array.from({length:n}, (_, i) => `<line x1="${x + (i * w / n)}" y1="${y}" x2="${x + (i * w / n)}" y2="${y + 7}" stroke="${col}" stroke-width="2" stroke-linecap="round">${avMove("0 0;0 36", dur, (i * .13) + "s")}<animate attributeName="opacity" values="1;0" dur="${dur}" begin="${(i * .13)}s" repeatCount="indefinite"/></line>`).join("");
const AVSKY = {
  dawn:["#1e1b4b", "#7c3aed", "#f59e0b"], day:["#0c4a6e", "#0ea5e9", "#7dd3fc"], eve:["#3b0764", "#c2410c", "#fb923c"], night:["#020617", "#0f172a", "#1e293b"],
  gym:["#1f0a0a", "#450a0a", "#7f1d1d"], home:["#1c1917", "#292524", "#44403c"], study:["#0f0a2e", "#1e1b4b", "#312e81"], work:["#082f49", "#0c4a6e", "#155e75"], game:["#2e1065", "#5b21b6", "#7c3aed"]
};
function avBg(k) { const [a, b, c] = AVSKY[k] || AVSKY.home; return `<defs><linearGradient id="avg-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="200" height="200" fill="url(#avg-${k})"/>`; }
const avFloor = (col = "rgba(0,0,0,.35)", y = 168) => `<rect x="0" y="${y}" width="200" height="${200 - y}" fill="${col}"/>`;
const avBed = (over) => `<rect x="18" y="128" width="164" height="44" rx="10" fill="#5b3a29"/><rect x="24" y="114" width="40" height="22" rx="10" fill="#e5e7eb"/>${over || ""}`;
const avBlanket = `<path d="M40,126 h138 q4,0 4,4 v26 h-146 v-26 q0,-4 4,-4z" fill="#2563eb"/><path d="M40,134 h142" stroke="#1d4ed8" stroke-width="3"/>`;
const avMosque = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#f8fafc" opacity=".9"><rect x="-26" y="-10" width="52" height="30"/><path d="M-20,-10 q20,-34 40,0z"/><rect x="-40" y="-38" width="8" height="58"/><path d="M-41,-38 l5,-10 l5,10z"/><rect x="32" y="-38" width="8" height="58"/><path d="M31,-38 l5,-10 l5,10z"/><rect x="-6" y="4" width="12" height="16" rx="6" fill="#1e293b"/><circle cx="0" cy="-30" r="2.5" fill="#facc15"/></g>`;
const avDesk = (scr) => `<rect x="20" y="132" width="160" height="10" rx="3" fill="#78350f"/><rect x="30" y="142" width="8" height="40" fill="#78350f"/><rect x="162" y="142" width="8" height="40" fill="#78350f"/>
  <path d="M66,92 h68 q4,0 4,4 v34 h-76 v-34 q0,-4 4,-4z" fill="#111827"/><rect x="66" y="96" width="68" height="32" rx="2" fill="#1e3a8a"><animate attributeName="fill" values="#1e3a8a;#3730a3;#1e3a8a" dur="3s" repeatCount="indefinite"/></rect>
  ${avT(100, 112, scr, 18)}<path d="M54,130 h92 l6,4 h-104z" fill="#9ca3af"/>`;

/* Scenes */
const AVS = {
  wake: () => avBg("dawn") + `<circle cx="160" cy="70" r="16" fill="#fde047"><animate attributeName="cy" values="90;64;90" dur="6s" repeatCount="indefinite"/></circle>` + avBed() +
    avBoy(100, 86, .82, {legs:"none", l:[135, "125;150;125", "2.2s", 34], r:[-135, "-125;-150;-125", "2.2s", 34], bob:"0 0;0 -3;0 0", bobDur:"2.2s"}) + avBlanket + avFloat(150, 40, "☀️", 16, "3s"),
  wudu: () => avBg("home") + `<rect x="120" y="54" width="44" height="8" rx="4" fill="#cbd5e1"/><rect x="156" y="54" width="8" height="30" fill="#cbd5e1"/><rect x="118" y="58" width="8" height="12" rx="3" fill="#cbd5e1"/>` + avDrops(118, 72, 10, 4, ".6s") +
    `<path d="M96,140 h70 q-4,22 -35,22 q-31,0 -35,-22z" fill="#e2e8f0"/>` + avBoyF(78, 70, .9, {l:[-55, "-55;-45;-55", ".8s", 30], r:[-75, "-75;-62;-75", ".8s", 30]}) + avFloat(140, 120, "💧", 12, "1.6s") + avFloat(116, 110, "💧", 10, "1.6s", ".7s"),
  eat: (food) => avBg("home") + avBoyF(100, 70, .9, {legs:"none", l:[-25, "", "", 30], r:[30, "30;128;128;30;30", "2.6s", 27, `<path d="M0,0 l-10,-12" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>`]}) +
    `<rect x="10" y="150" width="180" height="50" fill="#92400e"/><rect x="10" y="146" width="180" height="8" rx="3" fill="#b45309"/><ellipse cx="100" cy="150" rx="34" ry="9" fill="#f8fafc"/>${avT(100, 144, food, 22)}` + avFloat(76, 120, "♨️", 12, "2.6s"),
  pill: (p) => avBg("home") + avBoyF(100, 66, .92, {l:[-40, "", "", 30, `<rect x="-6" y="-14" width="12" height="18" rx="2" fill="#bae6fd" opacity=".85"/>`], r:[30, "30;128;128;30;30", "2.6s", 27, `<ellipse cx="0" cy="-3" rx="4.5" ry="2.6" fill="#f472b6"/>`]}) + avFloat(150, 60, p, 16, "2.8s"),
  mosque: () => avBg("dawn") + avMosque(148, 80, .95) + `<path d="M0,170 q100,-20 200,0 v30 h-200z" fill="#1e293b"/>` +
    avBoy(70, 72, .8, {legs:"walk", l:[-14, "-14;14;-14", ".7s"], r:[14, "14;-14;14", ".7s"], bob:"0 0;0 -2;0 0", bobDur:".35s"}) + avFloat(110, 40, "✨", 12, "2.2s"),
  pray: (sky = "night") => avBg(sky) + (sky === "night" ? avStars(9) + avT(162, 34, "🌙", 20) : avT(160, 36, "☀️", 20)) + `<rect x="58" y="160" width="84" height="16" rx="3" fill="#15803d"/><path d="M64,168 h72" stroke="#facc15" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    avBoyF(100, 64, .88, {closed:1, l:[-58, "", "", 26], r:[58, "", "", 26], head:"0;6;0", headDur:"4s"}),
  tasbih: (sky = "dawn") => avBg(sky) + (sky === "night" ? avStars(7) : "") + `<rect x="40" y="152" width="120" height="14" rx="4" fill="#7c2d12"/>` +
    avBoyF(100, 72, .88, {legs:"sit", l:[-35, "", "", 28], r:[-145, "", "", 22, `<g>${avRot(0, 0, "0;360", "3s")}<circle r="7" fill="none" stroke="#a16207" stroke-width="2.4" stroke-dasharray="2.4 2"/></g>`], closed:1}) + avFloat(146, 64, "📿", 16, "3s"),
  quran: () => avBg("dawn") + `<path d="M70,160 l60,-26 M70,134 l60,26" stroke="#92400e" stroke-width="5"/><path d="M68,132 q16,-10 32,0 q16,-10 32,0 v6 q-16,-8 -32,0 q-16,-8 -32,0z" fill="#065f46"/><path d="M72,131 q14,-7 28,0 q14,-7 28,0" stroke="#fef3c7" stroke-width="3" fill="none"/>` +
    avBoyF(100, 70, .82, {legs:"none", l:[-38, "", "", 28], r:[38, "", "", 28], head:"0;5;0", headDur:"2.4s"}) + avFloat(150, 54, "✨", 12),
  scale: () => avBg("gym") + `<rect x="58" y="158" width="84" height="16" rx="6" fill="#e5e7eb"/><rect x="88" y="162" width="24" height="8" rx="2" fill="#111"/>${avT(100, 166, "92.4", 6, ' fill="#22c55e" font-family="monospace"')}` + avBoy(100, 52, .9, {}) + avFloat(150, 80, "⚖️", 16),
  jack: () => avBg("gym") + avBoy(100, 56, .85, {legs:"jack", l:[10, "10;160;10", ".8s"], r:[-10, "-10;-160;-10", ".8s"], bob:"0 0;0 -6;0 0", bobDur:".8s"}) + avFloat(160, 60, "🔥", 16, "1.6s"),
  lift: () => avBg("gym") + `<g>${avMove("0 0;0 -23;0 0", "1.8s")}<rect x="38" y="85" width="124" height="5" rx="2" fill="#9ca3af"/><rect x="34" y="72" width="10" height="31" rx="3" fill="#111"/><rect x="156" y="72" width="10" height="31" rx="3" fill="#111"/><rect x="26" y="76" width="8" height="23" rx="3" fill="#1f2937"/><rect x="166" y="76" width="8" height="23" rx="3" fill="#1f2937"/></g>` +
    avBoyF(100, 58, .85, {l:[100, "100;160;100", "1.8s"], r:[-100, "-100;-160;-100", "1.8s"]}) + avFloat(166, 140, "💪", 16, "1.8s"),
  run: () => avBg("gym") + `<g opacity=".5">${avMove("0 0;-40 0", ".6s")}<rect x="0" y="176" width="240" height="4" fill="url(#avd)"/></g><defs><pattern id="avd" width="40" height="4" patternUnits="userSpaceOnUse"><rect width="20" height="4" fill="#fca5a5"/></pattern></defs>` +
    avBoy(100, 58, .85, {legs:"run", l:[-30, "-30;30;-30", ".45s", 26], r:[30, "30;-30;30", ".45s", 26], bob:"0 0;0 -4;0 0", bobDur:".22s"}) + avFloat(76, 44, "💦", 12, "1s") + avFloat(130, 40, "⚡", 14, "1.2s", ".4s"),
  stretch: () => avBg("gym") + `<g>${avRot(100, 150, "0;-12;0;12;0", "5s")}` + avBoy(100, 56, .85, {l:[170, "", "", 30], r:[-20, "", "", 30]}) + `</g>` + avFloat(160, 60, "🧘", 16, "3s"),
  abs: () => avBg("gym") + `<g>${avRot(100, 140, "0;-8;0;8;0", "2s")}` + avBoy(100, 56, .85, {l:[150, "", "", 24], r:[-150, "", "", 24]}) + `</g>` + avFloat(156, 70, "🎯", 16, "2s"),
  curl: () => avBg("gym") + avBoyF(100, 56, .85, {l:[0, "0;-150;0", "1.6s", 28, `<rect x="-10" y="-3" width="20" height="6" rx="2" fill="#6b7280"/><rect x="-13" y="-7" width="5" height="14" rx="2" fill="#111"/><rect x="8" y="-7" width="5" height="14" rx="2" fill="#111"/>`],
    r:[0, "0;150;0", "1.6s", 28, `<rect x="-10" y="-3" width="20" height="6" rx="2" fill="#6b7280"/><rect x="-13" y="-7" width="5" height="14" rx="2" fill="#111"/><rect x="8" y="-7" width="5" height="14" rx="2" fill="#111"/>`, ".8s"]}),
  shower: () => avBg("home") + `<rect x="0" y="0" width="200" height="200" fill="#0e7490" opacity=".35"/><path d="M60,22 h40 v10" stroke="#cbd5e1" stroke-width="4" fill="none"/><ellipse cx="100" cy="34" rx="16" ry="5" fill="#cbd5e1"/>` + avDrops(86, 42, 28, 7, ".7s") +
    avBoyF(100, 78, .85, {legs:"none", l:[-10, "", "", 30], r:[128, "", "", 26, `<g>${avMove("-3 0;3 0;-3 0", ".4s")}<rect x="-1.5" y="-16" width="3" height="16" rx="1.5" fill="#60a5fa"/><rect x="-2.5" y="-18" width="5" height="4" fill="#fff"/></g>`]}) + avFloat(150, 120, "🫧", 14, "2s") + avFloat(46, 110, "🫧", 12, "2s", "1s"),
  desk: (scr) => avBg("study") + avBoy(100, 62, .82, {legs:"none", l:[-25, "-25;-30;-25", ".5s", 28], r:[25, "25;30;25", ".5s", 28, "", ".25s"]}) + avDesk(scr) + avFloat(160, 50, "💡", 16, "3s"),
  cook: () => avBg("home") + `<rect x="0" y="146" width="200" height="54" fill="#57534e"/><rect x="0" y="142" width="200" height="8" fill="#78716c"/>` +
    avBoy(84, 62, .82, {legs:"none", l:[-20, "", "", 30], r:[-50, "-50;-30;-50", "1s", 34, `<path d="M0,0 l8,14" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>`]}) +
    `<ellipse cx="128" cy="140" rx="26" ry="7" fill="#1f2937"/><rect x="152" y="137" width="26" height="5" rx="2" fill="#1f2937"/>${avT(128, 134, "🍗", 16)}<g>${avMove("0 0;0 -2;0 0", ".3s")}<path d="M110,150 q6,-10 10,0 q6,-12 10,0 q6,-10 10,0" fill="#f97316"/></g>` + avFloat(120, 100, "♨️", 14, "2s") + avFloat(138, 96, "♨️", 12, "2s", "1s"),
  sleep: (sky = "night") => avBg(sky) + (sky === "night" ? avStars(9) + avT(164, 34, "🌙", 22) : avT(164, 34, "☀️", 20)) + avBed() +
    `<g transform="translate(46 118) rotate(-80) scale(.8)">${avHead({closed:1})}</g>` + `<path d="M58,124 h120 q4,0 4,4 v28 h-128 v-28 q0,-4 4,-4z" fill="#2563eb"><animate attributeName="d" values="M58,124 h120 q4,0 4,4 v28 h-128 v-28 q0,-4 4,-4z;M58,121 h120 q4,0 4,4 v31 h-128 v-31 q0,-4 4,-4z;M58,124 h120 q4,0 4,4 v28 h-128 v-28 q0,-4 4,-4z" dur="3s" repeatCount="indefinite"/></path>` +
    avFloat(70, 86, "z", 14, "3s") + avFloat(84, 72, "z", 18, "3s", "1s") + avFloat(100, 58, "Z", 22, "3s", "2s"),
  work: (ic) => avBg("work") + `<path d="M0,170 h200 v30 h-200z" fill="#0f172a" opacity=".6"/>` + avBoy(92, 60, .85, {legs:"walk", l:[-12, "-12;12;-12", ".7s", 30, `<rect x="-9" y="-2" width="18" height="16" rx="3" fill="#78350f"/>`], r:[150, "", "", 24, `<rect x="-3" y="-10" width="7" height="13" rx="2" fill="#111"/>`], bob:"0 0;0 -2;0 0", bobDur:".35s"}) +
    avFloat(150, 66, ic, 22, "2.4s") + avFloat(44, 54, "📞", 14, "2.4s", "1.2s"),
  home: () => avBg("eve") + `<rect x="124" y="70" width="58" height="100" rx="4" fill="#78350f"/><circle cx="170" cy="122" r="3" fill="#facc15"/><path d="M118,70 l35,-26 l35,26z" fill="#9a3412"/>` +
    avBoy(76, 72, .8, {legs:"walk", l:[-14, "-14;14;-14", ".7s"], r:[14, "14;-14;14", ".7s"], bob:"0 0;0 -2;0 0", bobDur:".35s"}) + avFloat(100, 40, "🏠", 16, "3s"),
  dua: () => avBg("night") + avStars(11) + avT(164, 32, "🌙", 20) + `<circle cx="100" cy="96" r="46" fill="#facc15" opacity=".12"><animate attributeName="r" values="40;52;40" dur="4s" repeatCount="indefinite"/></circle>` +
    avBoyF(100, 70, .88, {legs:"sit", closed:1, l:[-158, "-158;-152;-158", "3s", 24], r:[158, "158;152;158", "3s", 24]}) + avFloat(100, 30, "✨", 14, "3s"),
  read: () => avBg("night") + avStars(6) + `<circle cx="30" cy="70" r="30" fill="#fde68a" opacity=".18"/>${avT(30, 92, "💡", 20)}` + avBed() +
    avBoy(108, 82, .8, {legs:"none", l:[-130, "", "", 22], r:[130, "", "", 22], head:"0;-4;0", headDur:"4s"}) + avBlanket +
    `<g transform="translate(108 110)"><path d="M-22,-8 q11,-5 22,0 q11,-5 22,0 v20 q-11,-5 -22,0 q-11,-5 -22,0z" fill="#b91c1c"/><path d="M0,-8 v20" stroke="#fef2f2" stroke-width="1.5"/></g>` + avFloat(168, 110, "📵", 14, "3s"),
  game: () => avBg("game") + avBoyF(100, 66, .88, {l:[-130, "", "", 22], r:[130, "", "", 22], head:"0;-3;0", headDur:"3s"}) +
    `<g transform="translate(100 104)"><rect x="-16" y="-10" width="32" height="20" rx="4" fill="#111"/><rect x="-13" y="-7" width="26" height="14" rx="2" fill="#a78bfa"><animate attributeName="fill" values="#a78bfa;#f0abfc;#a78bfa" dur="1.4s" repeatCount="indefinite"/></rect>${avT(0, 0, "🎮", 9)}</g>` + avFloat(150, 60, "✅", 14, "2s") + avFloat(52, 66, "⭐", 14, "2s", "1s")
};
/* Which scene for which task */
const AVMAP = {
  wake:["wake"], wudu:["wudu"], meal1:["eat", "🍳"], meal2:["eat", "🍗"], meal3:["eat", "🍗"], vit1:["pill", "💊"], vit2:["pill", "🍊"], vit3:["pill", "🌙"],
  fajr:["mosque"], dhuhr:["mosque"], asr:["mosque"], maghrib:["mosque"], isha:["mosque"], jumua:["mosque"],
  morn:["tasbih", "dawn"], eve:["tasbih", "eve"], zikr:["tasbih", "day"], rizq:["tasbih", "night"], extra:["tasbih", "night"], quran:["quran"], rstudy:["quran"],
  gw:["scale"], gwu:["jack"], gtr:["lift"], ghi:["run"], gst:["stretch"], gsh:["shower"],
  ai:["desk", "🤖"], phy:["desk", "⚛️"], med:["desk", "🩺"], cook:["cook"], duha:["pray", "day"], night:["pray", "night"], dua:["dua"], fridua:["dua"],
  nap:["sleep", "day"], sleep:["sleep", "night"], vx:["work", "🦷"], rs:["work", "⭐"], xd:["work", "🚗"], home:["home"], read:["read"], game:["game"]
};
function avSvg(id, small) {
  let m = AVMAP[id];
  if (id === "gsm") m = [wfGymDay(wfKey()).small === "abs" ? "abs" : "curl"];
  if (!m || !AVS[m[0]]) return "";
  return avWrap(AVS[m[0]](m[1]));
}

/* Inside the mosque: green wall, arches, lamp, red carpet with rows */
const avMIn = () => `<rect width="200" height="200" fill="#0b3b36"/>${[20, 70, 120, 170].map(x => `<path d="M${x - 20},150 v-70 q20,-34 40,0 v70z" fill="#0f5249"/><path d="M${x - 14},150 v-64 q14,-24 28,0 v64z" fill="#0a2f2b"/>`).join("")}
  <line x1="100" y1="0" x2="100" y2="22" stroke="#facc15" stroke-width="1.5"/><g>${avRot(100, 0, "-4;4;-4", "5s")}<path d="M88,22 h24 l-4,12 h-16z" fill="#facc15"/><circle cx="100" cy="36" r="10" fill="#fde68a" opacity=".35"/></g>
  <rect x="0" y="150" width="200" height="50" fill="#991b1b"/>${[160, 176, 192].map(y => `<path d="M0,${y} h200" stroke="#facc15" stroke-width="1" opacity=".5"/>`).join("")}`;
Object.assign(AVS, {
  mwalk: (sky = "dawn") => avBg(sky) + (sky === "night" ? avStars(9) + avT(30, 30, "🌙", 18) : sky === "day" ? avT(30, 30, "☀️", 18) : "") + avMosque(148, 80, .95) + `<path d="M0,170 q100,-20 200,0 v30 h-200z" fill="#1e293b"/>` +
    avBoy(70, 72, .8, {legs:"walk", l:[-14, "-14;14;-14", ".7s"], r:[14, "14;-14;14", ".7s"], bob:"0 0;0 -2;0 0", bobDur:".35s"}) + avFloat(110, 40, "✨", 12, "2.2s"),
  menter: () => avBg("dawn") + `<rect x="40" y="40" width="120" height="130" fill="#f8fafc"/><path d="M60,170 v-80 q40,-50 80,0 v80z" fill="#0b3b36"/><path d="M70,170 v-74 q30,-38 60,0 v74z" fill="#facc15" opacity=".2"/>` +
    `<g>${avMove("0 6;0 -2;0 6", "2s")}` + avBoy(100, 96, .62, {legs:"walk", l:[-14, "-14;14;-14", ".7s"], r:[14, "14;-14;14", ".7s"]}) + `</g>` + avT(100, 26, "🕌", 18),
  mpray: () => avMIn() + avBoyF(100, 70, .82, {closed:1, l:[-58, "", "", 26], r:[58, "", "", 26], head:"0;6;0", headDur:"4s"}) + avBoy(36, 84, .5, {closed:1, l:[-6], r:[6]}) + avBoy(164, 84, .5, {closed:1, l:[-6], r:[6]}),
  mtasbih: () => avMIn() + avBoyF(100, 84, .82, {legs:"sit", closed:1, l:[-35, "", "", 28], r:[-145, "", "", 22, `<g>${avRot(0, 0, "0;360", "3s")}<circle r="7" fill="none" stroke="#facc15" stroke-width="2.4" stroke-dasharray="2.4 2"/></g>`]}) + avFloat(150, 60, "📿", 16, "3s"),
  mdua: () => avMIn() + `<circle cx="100" cy="100" r="44" fill="#facc15" opacity=".1"><animate attributeName="r" values="38;50;38" dur="4s" repeatCount="indefinite"/></circle>` +
    avBoyF(100, 84, .82, {legs:"sit", closed:1, l:[-158, "-158;-152;-158", "3s", 24], r:[158, "158;152;158", "3s", 24]}) + avFloat(100, 40, "✨", 14, "3s"),
  mleave: () => avBg("day") + avMosque(48, 80, .9) + `<path d="M0,170 q100,-20 200,0 v30 h-200z" fill="#1e293b"/>` + avBoy(130, 72, .8, {legs:"walk", l:[-14, "-14;14;-14", ".7s"], r:[14, "14;-14;14", ".7s"], bob:"0 0;0 -2;0 0", bobDur:".35s"}) + avFloat(170, 40, "🏠", 16, "3s"),
  gymwalk: () => avBg("dawn") + `<rect x="120" y="70" width="74" height="100" fill="#111827"/><rect x="128" y="80" width="58" height="18" rx="3" fill="#ef4444"/>${avT(157, 89, "GYM", 11, ' fill="#fff" font-weight="800" font-family="sans-serif"')}<rect x="146" y="120" width="24" height="50" fill="#374151"/>` +
    `<path d="M0,170 h200 v30 h-200z" fill="#1e293b"/>` + avBoy(66, 72, .8, {legs:"walk", l:[-12, "-12;12;-12", ".7s", 30, `<rect x="-12" y="-2" width="24" height="14" rx="5" fill="#dc2626"/><path d="M-6,-2 q6,-7 12,0" stroke="#111" stroke-width="2" fill="none"/>`], r:[14, "14;-14;14", ".7s"], bob:"0 0;0 -2;0 0", bobDur:".35s"}) + avFloat(110, 46, "💪", 14, "2.4s"),
  iftar: () => AVS.eat("🥛")
});
const AVSKYP = {fajr:"dawn", dhuhr:"day", asr:"day", maghrib:"eve", isha:"night", jumua:"day"};
for (const id in AVSKYP) AVMAP[id] = ["mwalk", AVSKYP[id]];
AVMAP.ggo = ["gymwalk"];
const avWrap = (inner, cls = "av") => `<svg class="${cls}" viewBox="0 0 200 200" preserveAspectRatio="${cls === "av" ? "xMidYMid slice" : "xMidYMax meet"}" aria-hidden="true" focusable="false">${inner}</svg>`;
/* The scene for one step of a task: before the prayer → walking to the mosque; at the mosque → praying, tasbih or dua there; after → walking home. */
function avStep(t, st) {
  const ti = String(st[0] || ""), key = String(st[4] || ""), P = AVSKYP[t.id] && t.id !== "jumua";
  let m = null;
  if (P || t.id === "jumua") {
    if (/^Ghusl/.test(ti)) m = ["shower"]; else if (/al-Kahf/.test(ti)) m = ["quran"];
    else if (/^(After the adhan|Leaving home|Go early)/.test(ti)) m = ["mwalk", AVSKYP[t.id]];
    else if (/^Entering the mosque/.test(ti)) m = ["menter"];
    else if (/^Leaving the mosque/.test(ti)) m = ["mleave"];
    else if (/^(Break your fast|Iftar)/.test(ti)) m = ["iftar"];
    else if (/^(Sunnah|Qada|Pray)/.test(ti) || /_m$/.test(key)) m = ["mpray"];
    else if (/[Dd]ua|Listen/.test(ti)) m = ["mdua"];
    else if (P || /dhuhr/.test(t.id)) m = ["mtasbih"];
  }
  if (!m) m = AVMAP[t.id];
  if (t.id === "gsm") m = [wfGymDay(wfKey()).small === "abs" ? "abs" : "curl"];
  return m && AVS[m[0]] ? avWrap(AVS[m[0]](m[1]), "av avbg") : "";
}
