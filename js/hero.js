/* ---------- "Make your character": the page after Google sign-in ----------
   A new person builds a game character step by step (language, doctor/student, boy/girl, face, hair, style),
   then gives their infos (name, phone, birthday, city, university or clinic). Only then is the account saved.
   The character is drawn with SVG, so it is small, sharp and can move. */
const HSKIN = ["#ffe3cc", "#f6caa2", "#e7b088", "#c98f63", "#a3683f", "#6e4328"];
const HHAIR = ["#1c1917", "#3b2416", "#6b3f22", "#a8703c", "#dcb56c", "#8c2f1b", "#a3a8ad"];
const HSCARF = ["#1e2233", "#f1f1f1", "#d8c5a5", "#7f91a8", "#2f4b7c", "#6c2f4f", "#3e6b4f", "#c98d9c"];
const HCOL = [["blue", "#3b82f6"], ["teal", "#14b8a6"], ["green", "#22c55e"], ["yellow", "#eab308"], ["orange", "#f97316"], ["red", "#ef4444"], ["pink", "#ec4899"], ["purple", "#8b5cf6"], ["navy", "#1e3a8a"], ["black", "#1f2937"]];
const HFACES = ["round", "oval", "square", "heart"];
const HEYES = ["dot", "big", "smile", "almond"];
const HAIR_M = ["short", "side", "quiff", "curly", "buzz", "bald"];
const HAIR_F = ["hijab", "long", "pony", "bun", "bob", "curlyl"];
const HBEARD = ["none", "stubble", "moustache", "short", "full"];
const HGLASS = ["none", "round", "square"];
/* Cities (29 Dec 2026): we sell and deliver items only in Kurdistan (the Sulaymaniyah, Erbil and Duhok sides);
   people from other places can still sign up and buy courses. "Other" = outside Kurdistan. */
const KCITY = [["Sulaymaniyah", ["Sulaymaniyah", "Halabja", "Ranya", "Qaladze", "Dukan", "Kalar", "Chamchamal", "Darbandikhan", "Penjwen", "Said Sadiq"]],
  ["Erbil", ["Erbil", "Koya", "Shaqlawa", "Soran", "Choman", "Mergasor", "Khabat"]],
  ["Duhok", ["Duhok", "Zakho", "Amedi", "Akre", "Semel", "Shekhan", "Bardarash"]]];
const OCITY = ["Kirkuk", "Baghdad", "Mosul", "Basra", "Other", "Outside Iraq"];
const HCITY = [...KCITY.flatMap(x => x[1]), ...OCITY];
const inKRG = c => KCITY.some(x => x[1].includes(c));
const cityOpts = cur => `<option value="">—</option>${KCITY.map(([g, L]) => `<optgroup label="${tr(g)} ✓">${L.map(c => `<option value="${c}" ${cur === c ? "selected" : ""}>${tr(c)}</option>`).join("")}</optgroup>`).join("")}<optgroup label="${tr("Outside Kurdistan (courses only)")}">${OCITY.map(c => `<option value="${c}" ${cur === c ? "selected" : ""}>${tr(c === "Other" ? "Other city" : c)}</option>`).join("")}</optgroup>`;
const HUNI = ["University of Sulaimani", "Komar University", "Qaiwan International University", "Hawler Medical University", "Tishk International University", "Cihan University", "Knowledge University", "Lebanese French University", "University of Duhok", "Other"];

const hdef = () => ({step:0, role:"doctor", stage:1, sex:"m", skin:1, face:"oval", eyes:"dot", hair:"short", hc:0, beard:"none", glass:"none", col:"blue", name:"", phone:"", bday:"", city:"", uni:"", clinic:"", area:""});
let H = (() => { try { return {...hdef(), ...JSON.parse(localStorage.getItem("vx-hero") || "{}")}; } catch { return hdef(); } })();
const hsave = () => { try { localStorage.setItem("vx-hero", JSON.stringify(H)); } catch {} };
const hcolor = k => (HCOL.find(c => c[0] === k) || HCOL[0])[1];
const shade = (hex, p) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v + 255 * p))); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, "0")).join(""); };

/* Draw the character. c = the character, o.mini = only the head (for the small option pictures) */
function heroSVG(c, o = {}) {
  const sk = HSKIN[c.skin] || HSKIN[1], skd = shade(sk, -.14), hijab = c.sex === "f" && c.hair === "hijab";
  const hc = hijab ? (HSCARF[c.hc] || HSCARF[0]) : (HHAIR[c.hc] || HHAIR[0]), hcd = shade(hc, -.12), hcl = shade(hc, .1), col = hcolor(c.col), cold = shade(col, -.15);
  const head = {round:"M100 56C122 56 135 74 135 97C135 121 120 136 100 136C80 136 65 121 65 97C65 74 78 56 100 56Z",
    oval:"M100 55C126 55 136 77 135 98C134 122 118 137 100 137C82 137 66 122 65 98C64 77 74 55 100 55Z",
    square:"M100 56C126 56 136 70 136 92L135 111C134 127 120 135 100 135C80 135 66 127 65 111L64 92C64 70 74 56 100 56Z",
    heart:"M100 56C131 56 138 76 136 96C134 118 114 139 100 139C86 139 66 118 64 96C62 76 69 56 100 56Z"}[c.face] || "";
  /* hair behind the head */
  const back = hijab ? `<path d="M53 104C49 57 76 41 100 41C124 41 151 57 147 104C149 132 156 152 166 178C142 200 58 200 34 178C44 152 51 132 53 104Z" fill="${hc}"/><path d="M62 150C72 172 128 172 138 150C142 166 148 178 154 186C130 198 70 198 46 186C52 178 58 166 62 150Z" fill="${hcd}" opacity=".45"/>`
    : c.sex === "f" ? ({long:`<path d="M57 100C53 55 80 43 100 43C122 43 147 55 143 100L148 182C130 192 70 192 52 182Z" fill="${hcd}"/>`,
      pony:`<path d="M126 66C160 64 166 122 148 160C152 122 142 98 124 86Z" fill="${hcd}"/>`,
      bun:`<circle cx="100" cy="42" r="17" fill="${hc}"/><circle cx="95" cy="37" r="5" fill="${hcl}" opacity=".6"/>`,
      bob:`<path d="M59 100C55 57 80 45 100 45C120 45 145 57 141 100L143 128C134 136 124 132 121 122L79 122C76 132 66 136 57 128Z" fill="${hcd}"/>`,
      curlyl:[[60,88,16],[140,88,16],[56,112,16],[144,112,16],[58,136,15],[142,136,15],[62,158,13],[138,158,13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hcd}"/>`).join("")}[c.hair] || "") : "";
  /* hair in front */
  const curls = (pts, f) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join("");
  const front = hijab ? `<path d="M65 100C62 63 82 51 100 51C118 51 138 63 135 100" fill="none" stroke="${hcd}" stroke-width="9" stroke-linecap="round"/><path d="M70 72C80 58 92 55 100 55" fill="none" stroke="${hcl}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`
    : ({short:`<path d="M64 96C60 62 80 48 100 48C122 48 142 60 136 96C132 80 126 72 118 70C108 76 88 76 76 70C70 76 66 84 64 96Z" fill="${hc}"/>`,
      side:`<path d="M63 98C58 60 82 46 104 47C128 48 142 64 137 98C134 84 130 76 126 72C112 74 92 70 82 62C80 72 72 80 63 98Z" fill="${hc}"/><path d="M84 58C96 64 110 66 124 64" fill="none" stroke="${hcl}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`,
      quiff:`<path d="M64 96C60 66 72 50 90 44C96 34 118 32 128 44C141 52 142 74 136 96C132 80 124 70 112 68C100 70 84 72 74 72C70 78 66 86 64 96Z" fill="${hc}"/><path d="M96 42C104 38 114 38 120 44" fill="none" stroke="${hcl}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
      curly:curls([[70,74,11],[82,62,12],[96,56,13],[110,56,13],[124,62,12],[132,76,10],[66,88,8],[136,90,8]], hc),
      buzz:`<path d="M65 92C64 64 82 52 100 52C118 52 136 64 135 92C132 76 120 64 100 64C80 64 68 76 65 92Z" fill="${hc}" opacity=".85"/>`,
      bald:`<ellipse cx="114" cy="66" rx="9" ry="4" fill="#fff" opacity=".25" transform="rotate(-20 114 66)"/>`,
      long:`<path d="M64 102C60 62 80 48 100 48C124 48 142 62 136 106C130 80 120 68 108 64C100 76 82 82 68 84C66 90 65 96 64 102Z" fill="${hc}"/>`,
      pony:`<path d="M64 96C60 62 80 48 100 48C122 48 142 60 136 96C132 80 124 70 112 66C100 72 84 74 72 74C68 80 66 88 64 96Z" fill="${hc}"/>`,
      bun:`<path d="M64 96C60 62 80 50 100 50C122 50 142 62 136 96C132 80 124 70 112 66C100 72 84 74 72 74C68 80 66 88 64 96Z" fill="${hc}"/>`,
      bob:`<path d="M63 104C60 62 80 50 100 50C120 50 140 62 137 104L134 82C120 78 80 78 66 82Z" fill="${hc}"/>`,
      curlyl:curls([[70,76,12],[84,62,12],[100,57,13],[116,62,12],[130,76,12],[64,94,8],[136,94,8]], hc)}[c.hair] || "");
  const eyes = {dot:x => `<g class="eye"><ellipse cx="${x}" cy="99" rx="4.6" ry="5.8" fill="#2a1b14"/><circle cx="${x + 1.6}" cy="96.8" r="1.7" fill="#fff"/></g>`,
    big:x => `<g class="eye"><ellipse cx="${x}" cy="99" rx="7.5" ry="8.2" fill="#fff"/><circle cx="${x}" cy="100" r="5.2" fill="#5a3a22"/><circle cx="${x}" cy="100" r="2.6" fill="#120c09"/><circle cx="${x + 2}" cy="97.5" r="1.7" fill="#fff"/></g>`,
    smile:x => `<path d="M${x - 6} 101Q${x} 94 ${x + 6} 101" fill="none" stroke="#2a1b14" stroke-width="3" stroke-linecap="round"/>`,
    almond:x => `<g class="eye"><path d="M${x - 8} 99Q${x} 91 ${x + 8} 99Q${x} 105 ${x - 8} 99Z" fill="#fff"/><circle cx="${x}" cy="98.8" r="4" fill="#3b2416"/><circle cx="${x + 1.4}" cy="97.4" r="1.3" fill="#fff"/></g>`}[c.eyes] || (() => "");
  const bc = hijab ? "#2a1b14" : c.hair === "bald" ? skd : shade(HHAIR[c.hc] || HHAIR[0], -.05);
  const beard = c.sex === "f" ? "" : ({stubble:`<path d="M67 106C70 128 86 139 100 139C114 139 130 128 133 106C128 122 116 130 100 130C84 130 72 122 67 106Z" fill="${hc}" opacity=".28"/>`,
    moustache:`<path d="M87 113Q94 108 100 111Q106 108 113 113Q106 117 100 114Q94 117 87 113Z" fill="${hc}"/>`,
    short:`<path d="M66 104C68 127 84 141 100 141C116 141 132 127 134 104C130 118 120 126 112 124C108 121 92 121 88 124C80 126 70 118 66 104Z" fill="${hc}"/><path d="M88 113Q94 109 100 112Q106 109 112 113Q106 116 100 114Q94 116 88 113Z" fill="${hc}"/>`,
    full:`<path d="M64 100C64 132 82 150 100 150C118 150 136 132 136 100C132 118 122 126 112 124C108 121 92 121 88 124C78 126 68 118 64 100Z" fill="${hc}"/><path d="M87 113Q94 108 100 111Q106 108 113 113Q106 117 100 114Q94 117 87 113Z" fill="${hcd}"/>`}[c.beard] || "");
  const glass = {round:`<g fill="#fff" fill-opacity=".14" stroke="#1f2937" stroke-width="2.6"><circle cx="86" cy="99" r="10.5"/><circle cx="114" cy="99" r="10.5"/></g><path d="M96 97Q100 94 104 97M75 97L66 94M125 97L134 94" fill="none" stroke="#1f2937" stroke-width="2.6"/>`,
    square:`<g fill="#fff" fill-opacity=".14" stroke="#1f2937" stroke-width="2.6"><rect x="74" y="90" width="23" height="17" rx="4"/><rect x="103" y="90" width="23" height="17" rx="4"/></g><path d="M97 97Q100 95 103 97M74 96L66 94M126 96L134 94" fill="none" stroke="#1f2937" stroke-width="2.6"/>`}[c.glass] || "";
  const face = `${hijab ? "" : `<ellipse cx="65" cy="101" rx="6.5" ry="9" fill="${sk}"/><ellipse cx="135" cy="101" rx="6.5" ry="9" fill="${sk}"/>`}
    <path d="${head}" fill="${sk}"/>
    <ellipse cx="80" cy="113" rx="6.5" ry="4" fill="#ff7a7a" opacity=".28"/><ellipse cx="120" cy="113" rx="6.5" ry="4" fill="#ff7a7a" opacity=".28"/>
    ${eyes(86)}${eyes(114)}
    <path d="M78 86Q86 81 94 85M106 85Q114 81 122 86" fill="none" stroke="${bc}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M100 103Q104 109 99 112" fill="none" stroke="${skd}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M89 117Q100 129 111 117Z" fill="#7a2730"/><path d="M90.5 117.4Q100 121.5 109.5 117.4L108.6 119.2Q100 122.6 91.4 119.2Z" fill="#fff"/>
    ${beard}${front}${glass}`;
  if (o.mini) return `<svg viewBox="${c.sex === "f" && /long|curlyl|hijab/.test(c.hair) ? "38 30 124 132" : "44 30 112 120"}" aria-hidden="true">${back}${face}</svg>`;
  const doc = c.role !== "student";
  const body = `<path d="M28 232C30 192 56 168 84 162L116 162C144 168 170 192 172 232Z" fill="${col}"/>
    <path d="M86 161L100 186L114 161Z" fill="${sk}"/><path d="M86 161L100 186L114 161" fill="none" stroke="${cold}" stroke-width="3"/>
    ${doc ? `<path d="M28 232C30 192 56 168 84 162L98 232Z" fill="#f8fafc"/><path d="M172 232C170 192 144 168 116 162L102 232Z" fill="#f8fafc"/>
      <path d="M84 162L74 186L90 194M116 162L126 186L110 194" fill="none" stroke="#d9dee7" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88 166C80 188 84 204 94 210M112 166C120 188 116 204 106 210" fill="none" stroke="#374151" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="100" cy="212" r="7" fill="#9ca3af" stroke="#374151" stroke-width="3"/><rect x="128" y="200" width="20" height="14" rx="3" fill="#e5e7eb"/><path d="M134 200V196" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`
    : `<rect x="122" y="196" width="22" height="16" rx="3" fill="${cold}"/><path d="M128 196V188" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="58" y="200" width="22" height="13" rx="3" fill="#fff"/><path d="M63 206.5H75" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`}`;
  const neck = hijab ? "" : `<path d="M88 126H112V166C108 172 92 172 88 166Z" fill="${sk}"/><path d="M88 140C94 146 106 146 112 140V132H88Z" fill="${skd}" opacity=".35"/>`;
  return `<svg class="hsvg" viewBox="0 0 200 232" aria-hidden="true"><g class="hbody">${hijab ? "" : back}${body}${neck}${hijab ? back : ""}</g><g class="hhead">${face}</g></svg>`;
}

/* The steps */
const HSTEPS = ["lang", "who", "sex", "face", "hair", "style", "info", "place", "done"];
const heroSteps = () => U.hedit ? HSTEPS.filter(s => s !== "who" && (s !== "place" || H.role === "doctor" || H.role === "student")) : HSTEPS;   // owner and team: no clinic step
const HSAY = {lang:"Hi! 👋", who:"Let's start!", sex:"Nice to meet you!", face:"Looking good! 😊", hair:"Wow, cool hair! 😎", style:"Pick your colour!", info:"Almost done!", place:"Last step!", done:"Welcome! 🎉"};
/* The profile is not forced on old accounts (29 Dec 2026): they open it from the 🎨 Theme button. New accounts still make it at sign up. */
const heroMissing = () => !!(ME && !REAL && !ME.demo && (ME.role === "doctor" || ME.role === "student") && (!ME.hero || !ME.name || !normPhone(ME.phone) || !ME.bday || !ME.city));
function heroNeeded() { return false; }
function hopts(key, list, pic, vals) {
  return `<div class="hrow${key === "col" ? " wrap" : ""}" data-keep="h-${key}">${list.map((v, i) => { const val = vals ? vals[i] : pic ? v : i;
    return `<button type="button" class="ht ${pic ? "pic" : "dot"}" data-a="hset" data-k="${key}" data-v="${val}" aria-pressed="${H[key] == val}" ${pic ? "" : `style="--c:${v}"`}>${pic ? pic(val) : ""}</button>`; }).join("")}</div>`;
}
const hmini = (k, v) => heroSVG({...H, [k]:v}, {mini:true});
const hlabel = t => `<p class="hl">${tr(t)}</p>`;
function hpanel(s) {
  const big = (k, v, ic, t, sub = "") => `<button type="button" class="hbig" data-a="hset" data-k="${k}" data-v="${v}" aria-pressed="${(k === "lang" ? lang : H[k]) === v}"><span class="hi">${ic}</span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</button>`;
  const inp = (k, t, ty, ph = "", extra = "") => `<label class="f hf">${tr(t)}<input type="${ty}" data-i="hin" data-k="${k}" value="${esc(H[k] || "")}" placeholder="${ph}" ${extra}></label>`;
  if (s === "lang") return `<h2>${tr("Choose your language")}</h2><div class="hbigs three">${LANGS.map(([k]) => big("lang", k, {en:"🇬🇧", ar:"🇮🇶", ku:"☀️"}[k], {en:"English", ar:"العربية", ku:"کوردی"}[k])).join("")}</div>`;
  if (s === "who") return `<h2>${tr("Who are you?")}</h2><div class="hbigs">${big("role", "doctor", "🩺", tr("Doctor"))}${big("role", "student", "🎓", tr("Student"))}</div>
    ${H.role === "student" ? `${hlabel("Your stage")}<div class="hrow">${STAGES.map(n => `<button type="button" class="ht num" data-a="hset" data-k="stage" data-v="${n}" aria-pressed="${H.stage === n}">${n}</button>`).join("")}</div>` : ""}`;
  if (s === "sex") return `<h2>${tr("Are you a man or a woman?")}</h2><div class="hbigs">${big("sex", "m", "👨", tr("Man"))}${big("sex", "f", "👩", tr("Woman"))}</div>`;
  if (s === "face") return `<h2>${tr("Make your face")}</h2>${hlabel("Skin")}${hopts("skin", HSKIN)}${hlabel("Face")}${hopts("face", HFACES, v => hmini("face", v))}${hlabel("Eyes")}${hopts("eyes", HEYES, v => hmini("eyes", v))}`;
  if (s === "hair") { const f = H.sex === "f", hj = f && H.hair === "hijab";
    return `<h2>${tr(f ? "Hair or hijab" : "Hair and beard")}</h2>${hopts("hair", f ? HAIR_F : HAIR_M, v => hmini("hair", v))}${hlabel(hj ? "Hijab colour" : "Hair colour")}${hopts("hc", hj ? HSCARF : HHAIR)}${f ? "" : hlabel("Beard") + hopts("beard", HBEARD, v => hmini("beard", v))}`; }
  if (s === "style") return `<h2>${tr("Your favourite colour")}</h2><p class="hsub">${tr("We use it for your clothes and your app.")}</p>${hopts("col", HCOL.map(c => c[1]), null, HCOL.map(c => c[0]))}${hlabel("Glasses")}${hopts("glass", HGLASS, v => hmini("glass", v))}`;
  if (s === "info") return `<h2>${tr("About you")}</h2><div class="hform">${inp("name", "Full name", "text", "", 'autocomplete="name"')}${inp("phone", "Phone", "tel", "0770 123 4567", 'inputmode="tel" dir="ltr" autocomplete="tel"')}${inp("bday", "Birthday", "date", "", 'max="' + new Date().toISOString().slice(0, 10) + '" dir="ltr"')}
    <label class="f hf">${tr("City")}<select data-i="hin" data-k="city">${cityOpts(H.city)}</select></label></div>`;
  if (s === "place") return H.role === "student"
    ? `<h2>${tr("Your university")}</h2><div class="hlist">${HUNI.map(u => `<button type="button" class="hpick" data-a="hset" data-k="uni" data-v="${u}" aria-pressed="${H.uni === u}">🎓 ${tr(u)}</button>`).join("")}</div>`
    : `<h2>${tr("Your clinic")}</h2><div class="hform">${inp("clinic", "Clinic name", "text", tr("Like: Smile Dental Clinic"))}${inp("area", "Area / street", "text", tr("Like: Salim Street"))}</div><button type="button" class="linkbtn hskip" data-a="hset" data-k="clinic" data-v="-">${tr("I don't have a clinic yet")}</button>`;
  return `<h2 class="hwin">${tr("Welcome, {0}!", "<bdi>" + esc((H.role === "doctor" ? tr("Dr.") + " " : "") + (H.name.split(" ")[0] || "")) + "</bdi>")}</h2><p class="hsub">${tr("Your character is ready. Let's go to your shop!")}</p>`;
}
function vHero() {
  const st = heroSteps(), i = Math.min(H.step, st.length - 1), s = st[i], S = skyState();
  const conf = s === "done" ? `<div class="hconf">${Array.from({length:36}, (_, k) => `<i style="--x:${(k * 37) % 100}%;--d:${(k % 7) * .12}s;--r:${(k * 53) % 360}deg;background:${["#ff5c8a", "#ffd23f", "#3bceac", "#5b8cff", "#ff9f43", "#b388ff"][k % 6]}"></i>`).join("")}</div>` : "";
  return `<div class="${skyCls(S)} hero-pg st-${s}" id="skyRoot"><div class="sk-art" id="skyArt">${skyArt(S)}</div>${conf}
    <div class="htop"><button type="button" class="hback" data-a="hback" aria-label="${tr("Back")}">${I.back}</button><div class="hbar"><i style="width:${Math.round((i + 1) / st.length * 100)}%"></i></div><span class="hn" dir="ltr">${i + 1}/${st.length}</span></div>
    <div class="hstage"><div class="hsay" id="hSay">${tr(HSAY[s])}</div><div class="hbox" id="hBox">${heroSVG(H)}</div><div class="hfloor"></div></div>
    <div class="hpanel" id="hPanel">${hpanel(s)}${U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : ""}
      <button type="button" class="btn pri skgo hnext" data-a="hnext"><span>${tr(s === "done" ? "Let's go!" : "Next")}</span><i class="spin"><b></b><b></b><b></b></i></button></div></div>`;
}
/* Update only what changed, so the page does not jump */
function heroUpd(full) {
  const b = $("#hBox"); if (b) { b.innerHTML = heroSVG(H); b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop"); }
  if (full) { const keep = {}; document.querySelectorAll(".hrow[data-keep]").forEach(e => { keep[e.dataset.keep] = e.scrollLeft; });
    const p = $("#hPanel"); if (p) { const st = heroSteps(), s = st[Math.min(H.step, st.length - 1)]; p.innerHTML = hpanel(s) + (U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : "") + `<button type="button" class="btn pri skgo hnext" data-a="hnext"><span>${tr(s === "done" ? "Let's go!" : "Next")}</span><i class="spin"><b></b><b></b><b></b></i></button>`; p.classList.add("again"); }
    document.querySelectorAll(".hrow[data-keep]").forEach(e => { if (keep[e.dataset.keep]) e.scrollLeft = keep[e.dataset.keep]; }); }
}
function heroCheck(s) {
  if (s === "info") {
    if ((H.name || "").trim().length < 2) return tr("Enter your full name.");
    if (!normPhone(H.phone)) return tr("Enter a phone number, like 0770 123 4567. Outside Iraq, start with + (like +1 416 555 1234).");
    if (!H.bday) return tr("Choose your birthday.");
    if (!H.city) return tr("Choose your city.");
  }
  if (s === "place") { if (H.role === "student" && !H.uni) return tr("Choose your university."); if (H.role !== "student" && !(H.clinic || "").trim()) return tr("Write your clinic name, or tap “I don't have a clinic yet”."); }
  return "";
}
async function heroFinish(btn) {
  const hero = {skin:H.skin, face:H.face, eyes:H.eyes, hair:H.hair, hc:H.hc, beard:H.sex === "f" ? "none" : H.beard, glass:H.glass};
  const info = {name:H.name.trim(), phone:normPhone(H.phone), sex:H.sex, bday:H.bday, city:H.city, col:H.col, lang, hero,
    uni:H.role === "student" ? H.uni : "", clinic:H.role === "student" || H.clinic === "-" ? "" : H.clinic.trim(), area:H.role === "student" || H.clinic === "-" ? "" : (H.area || "").trim()};
  btn.disabled = true; btn.classList.add("busy"); U.err = "";
  const wait = new Promise(r => setTimeout(r, 900));
  try {
    if (NEWU) {
      const u = {id:NEWU.uid, email:NEWU.email, role:H.role === "student" ? "student" : "doctor", stage:H.role === "student" ? H.stage : 0, target:0, on:true, at:Date.now(), ...info};
      await FB.db.collection("users").doc(NEWU.uid).set(split("users", u)[0]);
      NEWU = null; ME = u; D.users = [u]; startAll(u); loadCart();
    } else { const pro = ME.role === "doctor" || ME.role === "student"; if (!pro) { delete info.uni; delete info.clinic; delete info.area; }
      Object.assign(ME, info); if (ME.role === "student") ME.stage = H.stage; const me = D.users.find(x => x.id === ME.id); if (me && me !== ME) Object.assign(me, info, {stage:ME.stage});
      if (ON) await FB.db.collection("users").doc(ME.id).set(split("users", me || ME)[0]);   // everyone saves their own profile (owner, team, washer, family too)
      save(); }
  } catch (e) { console.warn(e); await wait; btn.disabled = false; btn.classList.remove("busy"); U.err = authErr(e); heroUpd(true); uiSound("no"); return; }
  await wait; uiSound("ok"); const root = $("#skyRoot"); if (root) root.classList.add("sk-out"); await new Promise(r => setTimeout(r, 900));
  const fresh = !U.hedit; try { localStorage.removeItem("vx-hero"); } catch {} H = hdef(); U.hedit = false; U.err = "";
  if (fresh) await heroWelcome();
  location.hash = PAGES[ME.role] ? HOME(ME.role) : "#" + custTabs()[0][0]; render(); toast(tr("Welcome, {0}", ME.name));
}
function heroGo(d) {
  const st = heroSteps(), p = $("#hPanel"), n = Math.max(0, Math.min(st.length - 1, H.step + d));
  if (n === H.step) return; H.step = n; hsave(); U.err = "";
  U.hdir = d > 0 ? "next" : "prev"; if (p) { p.classList.add(d > 0 ? "go-l" : "go-r"); setTimeout(() => { render(); }, 260); } else render();
}
/* Start the page for a new person, or to change your character */
function heroOpen(edit) {
  U.hedit = !!edit; const me = ME || {};
  if (edit || !NEWU) H = {...hdef(), ...(me.hero || {}), step:0, role:me.role || "doctor", stage:me.stage || 1, sex:me.sex || "m", name:me.name || "", phone:me.phone || "", bday:me.bday || "", city:me.city || "", uni:me.uni || "", clinic:me.clinic || "", area:me.area || "", col:me.col || "blue"};
}
Object.assign(A, {
  hset(v, b) { const k = b.dataset.k;
    if (k === "lang") { lang = v; try { localStorage.setItem("vd-lang", lang); } catch {} applyLang(); render(); return; }
    H[k] = ["skin", "hc", "stage"].includes(k) ? +v : v; U.err = "";
    if (k === "sex") { H.hair = v === "f" ? "long" : "short"; H.beard = "none"; H.hc = Math.min(H.hc, 6); }
    if (k === "hair" && H.sex === "f") H.hc = 0;
    if (k === "clinic" && v === "-") { hsave(); heroGo(1); return; }
    hsave(); heroUpd(true);
    const say = $("#hSay"); if (say) { say.classList.remove("hop"); void say.offsetWidth; say.classList.add("hop"); } },
  hnext(v, b) { const st = heroSteps(), s = st[Math.min(H.step, st.length - 1)], e = heroCheck(s);
    if (e) { U.err = e; heroUpd(true); uiSound("no"); const p = $("#hPanel"); if (p) { p.classList.add("shake"); setTimeout(() => p.classList.remove("shake"), 600); } return; }
    if (s === "done") return heroFinish(b); heroGo(1); },
  hback() { if (H.step > 0) return heroGo(-1);
    if (U.hedit && ME && !heroNeeded()) { U.hedit = false; render(); return; }
    if (NEWU) { NEWU = null; signOut(); } },
  myhero() { closeDlg(); heroOpen(true); render(); }
});
Object.assign(IN, { hin(e) { H[e.dataset.k] = e.value; hsave(); } });
function heroFit() { const r = $("#skyRoot"), p = $("#hPanel"); if (r && p) r.style.setProperty("--ch", Math.max(120, innerHeight - p.getBoundingClientRect().top + 30) + "px"); }
/* The loading screen after the character is made: "Vertex is always here to help you" */
let HWEL = false;
function heroWelcome() {
  return new Promise(res => {
    HWEL = true; AUTHHOLD = true; document.body.classList.remove("has-dock");
    const c = {...hdef(), ...(ME.hero || {}), role:ME.role, sex:ME.sex || "m", col:ME.col || "blue"}, name = ME.name.split(" ")[0];
    $("#app").innerHTML = `<div class="hwel" role="status"><div class="hw-glow"></div>
      <img class="hw-logo" src="img/logo-dark.png" alt="Vertex Dental Supply">
      <div class="hw-hero">${heroSVG(c)}<span class="hw-heart">💙</span></div>
      <h1 class="hw-t">${tr("Vertex is always here to help you.")}</h1>
      <p class="hw-s">${tr("Welcome to the family, {0}!", "<bdi>" + esc(name) + "</bdi>")}</p>
      <div class="hw-bar"><i></i></div><p class="hw-tip">${tr("Getting your shop ready…")}</p></div>`;
    uiSound("nav");
    setTimeout(() => { const w = $(".hwel"); if (w) w.classList.add("out"); }, 3300);
    setTimeout(() => { HWEL = false; AUTHHOLD = false; res(); }, 3900);
  });
}
