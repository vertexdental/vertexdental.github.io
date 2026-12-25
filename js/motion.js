/* ---------- Motion and sound for the whole app ----------
   - every button: presses in, a soft light ripple, a small sound and a tiny vibration
   - menu links: the page fades out, then the new page comes in piece by piece
   Sound can be turned off: localStorage "vx-snd" = "0". */
const SND = {ctx:null};
const sndOn = () => { try { return localStorage.getItem("vx-snd") !== "0"; } catch { return true; } };
function sndCtx() {
  if (!SND.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; SND.ctx = new C(); }
  if (SND.ctx.state === "suspended") SND.ctx.resume();
  return SND.ctx;
}
function uiSound(kind = "tap") {
  if (!sndOn()) return; const c = sndCtx(); if (!c) return; const t = c.currentTime;
  const note = (f, at, len, vol, type = "sine", to) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + len);
    g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(vol, t + at + .012); g.gain.exponentialRampToValueAtTime(.0001, t + at + len);
    o.connect(g); g.connect(c.destination); o.start(t + at); o.stop(t + at + len + .05);
  };
  if (kind === "tap") { note(880, 0, .07, .05, "sine", 1320); }
  else if (kind === "ok") { note(523.3, 0, .35, .07); note(659.3, .09, .35, .07); note(784, .18, .5, .08); note(1046.5, .3, .7, .05); }
  else if (kind === "no") { note(330, 0, .18, .07, "triangle", 260); note(247, .14, .3, .06, "triangle", 200); }
  else if (kind === "nav") { note(660, 0, .09, .035, "sine", 990); }
}
const TAPS = "button, .btn, .chip, .li[data-a], [data-a]:not(input):not(select):not(textarea), .dock a";
document.addEventListener("pointerdown", e => {
  const el = e.target.closest && e.target.closest(TAPS); if (!el || el.disabled) return;
  uiSound(el.closest(".dock") ? "nav" : "tap"); if (navigator.vibrate) try { navigator.vibrate(22); } catch {}
  if (el.closest(".dock") || el.classList.contains("x")) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); return; }
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, rp = document.createElement("span");
  rp.className = "rip"; rp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  if (getComputedStyle(el).position === "static") el.style.position = "relative"; el.style.overflow = "hidden"; el.appendChild(rp); setTimeout(() => rp.remove(), 650);
}, {passive:true});
/* Menu links: fade the page out first, then go */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || a.target) return;
  const h = a.getAttribute("href"); if (!h || h === "#" || h === location.hash) return;
  const m = document.querySelector("main.wrap"); if (!m) return;
  e.preventDefault(); m.classList.add("out"); setTimeout(() => { location.hash = h; }, 200);
});
