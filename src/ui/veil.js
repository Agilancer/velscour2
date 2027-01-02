// The veil: while Auto plays and nobody touches the glass, the interface goes, and the picture is all there is. A touch brings it back.
//   fades   some seconds after the last touch, key, mouse or controller, only with Auto on. Which pieces go is chosen in the settings (opts.stays: what stays), and after how long (opts.fades: seconds, 0 = never).
//           The touch that brings it back does nothing else, except to what one catches in the world: a critter, a jar, a ring that closes. A thumb that pushes or stays where a stick lies has the stick (main.js, late). A key does what it always does.
//           Under a third of his life the red orb comes back by itself.
//   locks   the small lock on the Auto button. Everything goes at once and comes back only by the same lock, which lies red in the lower right corner for as long. Meanwhile a finger does three things and no more: it answers a question that has a clock,
//           it takes critters and breaks things, and it meets whatever waits for a finger at the right moment (a blow to turn, a kneeling foe, a heartbeat, souls). Nobody walks off, opens or casts anything by lying on the glass.
// Questions, what somebody says, the dead and every open panel are not the interface of the fight: they are never veiled.
import { glass } from '../core/glass.js';

const ICON = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const OPEN = ICON('<path class="body" d="M5.500 11h13v9.500h-13z"/><path d="M8.300 11V7.200a3.700 3.700 0 0 1 7.100-1.500"/><path d="M12 14.800v2"/>'), SHUT = ICON('<path class="body" d="M5.500 11h13v9.500h-13z"/><path d="M8.300 11V7.800a3.700 3.700 0 0 1 7.400 0V11"/><path d="M12 14.800v2"/>');
/** What can go: its name in the settings. What belongs to each is in css/veil.css; words and deeds are also drawn on the canvas (hud.js, siege.js, skyship.js). */
export const PIECES = { life: 'Life and mana', deeds: 'Skills and sticks', who: 'Hero and quest', map: 'Map', menu: 'Menu buttons', xp: 'Experience', boss: 'Guardian\'s life bar', notes: 'Loot and messages', words: 'Names and damage', auto: 'Auto and lock', lord: 'Velscour\'s words' };
/** He is no button and no gauge: he comes when he has something to say. */
const USUAL = { lord: true };
export const WAITS = [[3, '3 s'], [5, '5 s'], [10, '10 s'], [0, 'Never']], USUALLY = 5;
const GOES = .8, COMES = .14, hyp = Math.hypot;

export class Veil {
  constructor(hud) {
    this.hud = hud; this.idle = 0; this.on = this.locked = false; this.first = null; this.eats = false; this.k = {}; for (const p in PIECES) this.k[p] = 1;
    const b = this.b = document.createElement('button'); b.className = 'lock'; b.hidden = true; b.innerHTML = '<i></i><kbd>L</kbd>'; hud.play.after(b); /* beside the play layer, not in it: the wide pictures of a siege take that away, and the way back must stay */ this.dress(); b.addEventListener('click', () => this.turn());
    /* before anybody else hears of it: what this finger came down for is decided here */
    addEventListener('pointerdown', (e) => { const was = this.on && !this.locked; this.first = null; this.eats = false; if (this.touched() && was && e.target === hud.app.stage.R.domElement) { this.first = e.pointerId; this.eats = true; } }, true);
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || hyp(e.movementX, e.movementY) > 1) this.touched(); }, true); for (const k of ['keydown', 'wheel']) addEventListener(k, () => this.touched(), { capture: true, passive: true });
    /* the browser makes its click where a button stands by now that was not there when the finger came down */
    addEventListener('click', (e) => { if (e.isTrusted && e.detail && this.eats) { this.eats = false; e.stopPropagation(); e.preventDefault(); } }, true);
  }
  get opts() { return this.hud.app.opts; }
  get wait() { return this.opts.fades ?? USUALLY; }
  stays(p) { return (this.opts.stays?.[p] ?? USUAL[p]) === true; }
  get auto() { return !!this.hud.G?.hero?.save.auto; }
  /** Somebody is there. false: it is locked, and that changes nothing. */
  touched() { this.idle = 0; if (this.locked) return false; if (this.on) this.set(false); return true; }
  set(on) { if (this.on === on) return; this.on = on; this.wear(); }
  /** One class for every piece that is gone. */
  wear() { const C = this.hud.root.classList; for (const p in PIECES) C.toggle('veil-' + p, this.on && !this.stays(p)); C.toggle('low9', this.on && !!this.low && !this.locked); C.toggle('veiled', this.on); C.toggle('locked', this.locked); }
  off() { this.locked = false; this.idle = 0; this.on = false; this.dress(); this.wear(); }
  turn(on = !this.locked) { if (on && (!this.auto || this.hud.what)) return; if (on === this.locked) return; this.locked = on; this.idle = 0; this.on = on; const A = this.hud.app; if (on) { A.hands.stop(); A.finger = null; for (const k in A.K) A.K[k] = false; Object.assign(A.G.input, { to: null, foe: null, cast: null, fire: false, mx: 0, mz: 0 }); } A.audio.play('ui', .8); this.dress(); this.b.classList.add('slides'); clearTimeout(this.slid); this.slid = setTimeout(() => this.b.classList.remove('slides'), 400); this.wear(); this.place(); this.b.classList.remove('snap', 'here'); void this.b.offsetWidth; this.b.classList.add('snap'); }
  dress() { const b = this.b, l = this.locked; b.firstChild.innerHTML = l ? SHUT : OPEN; b.setAttribute('aria-pressed', l); b.setAttribute('aria-label', l ? 'Unlock the screen' : 'Lock the screen: everything fades, and only critters, breakables and timed prompts answer a touch'); }
  /** Somebody taps and nothing answers: the lock says where it is. */
  here() { const C = this.b.classList; C.remove('here', 'snap'); void this.b.offsetWidth; C.add('here'); }
  /** A finger or the mouse comes down on the picture. true: that was all it may do. */
  meets(e) { const own = this.first !== null && this.first === e.pointerId; this.first = null; if (!this.locked && !own) return false; if (!this.reach(e.clientX, e.clientY) && this.locked) this.here(); return true; }
  /** Only what one catches in the world. */
  reach(x, y) { const a = this.hud.app, G = a.G; if (a.party?.guest) return false; return !!(G.quests?.beat() || G.vigil.tap(x, y, true)); }
  /** A key while it is locked. true: it stops here. */
  key(e) { if (e.ctrlKey || e.metaKey || e.altKey) return this.locked; /* those are the browser's own */ if (e.code === 'KeyL' && !this.hud.what) { this.turn(); return true; } if (!this.locked || this.hud.what) return false; const n = /^Digit([7890])$/.exec(e.code); if (n) this.hud.key((+n[1] + 3) % 10); else if (e.code === 'Space') { e.preventDefault(); this.hud.app.G.vigil.beatOf.tap(); } else if (!/^(Shift|Control|Alt|Meta|Tab|Enter|F\d)/.test(e.code)) this.here(); return true; }
  /** The same for a controller (hands.js, fight). */
  pad(hit) { if (!this.locked) return false; const H = this.hud, h = H.app.hands; if (hit.menu) this.turn(false); else if (H.awaits()) ['dl', 'du', 'dr', 'dd'].forEach((k, i) => hit[k] && H.key(i)); else if (hit.rt) { if (!H.app.G.town) H.app.G.vigil.press(); } else if (['a', 'b', 'x', 'y', 'lb', 'rb', 'view', 'dl', 'du', 'dr', 'dd'].some((k) => hit[k])) this.here(); Object.assign(h.pad, { x: 0, y: 0, ax: 0, ay: 0, fire: false }); return true; }
  /** Every picture of the game. */
  frame(dt) {
    const a = this.auto, b = this.b; if (b.hidden === a) { b.hidden = !a; this.spotT = 0; } if (!a) { if (this.locked || this.on) this.off(); this.idle = 0; } else if (!this.locked) { const H = this.hud.app.hands; if (H.walk.id !== null || H.hit.id !== null || this.hud.app.F?.size) this.idle = 0; this.idle += dt; if (!this.on && this.wait && this.idle > this.wait && !this.hud.G.wreck?.lesson?.on) this.set(true); }
    const h = this.hud.G?.hero, k9 = h ? h.hp / h.hpMax : 1, low = k9 < (this.low ? .45 : .3); if (low !== !!this.low) { this.low = low; this.wear(); }
    for (const p of ['words', 'deeds']) { const to = this.hud.root.classList.contains('veil-' + p) ? 0 : 1, k = this.k[p]; if (k !== to) this.k[p] = to ? Math.min(1, k + dt / COMES) : Math.max(0, k - dt / GOES); }
    if (a && (this.spotT = (this.spotT || 0) - dt) <= 0) { this.spotT = .25; this.place(); }
  }
  /** On the shoulder of the Auto button, wherever the layout has put that, on the side where nothing else stands. */
  place() {
    if (this.locked) return this.corner(); const A = this.hud.root.querySelector('.auto').getBoundingClientRect(); if (!A.width) return; const key = [A.left, A.top, A.width, innerWidth, innerHeight, this.hud.root.className.replace(/veil\S*|locked|unheld|called/g, '')].join(); if (key === this.kept) return; this.kept = key;
    const R = this.b.offsetWidth / 2, d = A.width / 2 + R * .8, cx = A.left + A.width / 2, cy = A.top + A.height / 2, L = [...this.hud.root.querySelectorAll('.slot, .orb, .ult, .madb, .flask, .dart, .tdock button, .mini, .btns button')].map((e) => e.getBoundingClientRect()).filter((r) => r.width); let best = null, v = 1e9;
    [-45, -90, 0, -135, 180, 45].forEach((g, i) => { const x = cx + Math.cos(g * Math.PI / 180) * d, y = cy + Math.sin(g * Math.PI / 180) * d; let n = i * 3; if (x < R + 2 || x > innerWidth - R - 2 || y < R || y > innerHeight - R - 4) n += 900; for (const r of L) { const s = r.width / 2 * .94, l = hyp(x - r.left - r.width / 2, y - r.top - r.height / 2), o = s + R - l; if (o > 0) n += 20 + o * 6; } if (n < v) { v = n; best = [x - R, y - R, g]; } });
    /* what feels a finger reaches away from Auto and never into it */ { const o = Math.max(0, R + 6 - R * .8), g = best[2] * Math.PI / 180; this.b.style.setProperty('--ox', (Math.cos(g) * o).toFixed(1) + 'px'); this.b.style.setProperty('--oy', (Math.sin(g) * o).toFixed(1) + 'px'); }
    this.b.style.transform = `translate(${best[0].toFixed(1)}px,${best[1].toFixed(1)}px)`;
  }
  /** Shut, it lies in the lower right corner, out of the picture, and does not stir. Where the glass is round it keeps inside the curve. */
  corner() { const key = 'corner' + innerWidth + 'x' + innerHeight; if (key === this.kept) return; this.kept = key; const R = this.b.offsetWidth / 2, round = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sb')) > 0 || glass.gap > 0, e = (round ? 40 : 30) + R - 4; this.b.style.transform = `translate(${innerWidth - e}px,${innerHeight - e}px)`; }
  /** What stands on the canvas goes with its piece: all that has been drawn so far gets thinner. */
  thin(x, w, h) { const k = this.k.words; if (k >= 1) return; x.save(); x.globalCompositeOperation = 'destination-in'; x.fillStyle = `rgba(0,0,0,${k})`; x.fillRect(0, 0, w, h); x.restore(); }
  // ------------------------------------------------------------------------------------------- the settings
  html(row) { const w = this.wait, mouse = document.documentElement.dataset.by === 'keys'; return `<section class="veils"><h4>While Auto plays</h4>${row('Fade the interface', 'data-fades', WAITS, (v) => v === w)}
    <p class="nil">${w ? `Fades when you have not touched ${mouse ? 'anything' : 'the screen'} for ${w} seconds. Any ${mouse ? 'move of the mouse' : 'touch'} brings it back.` : `Nothing fades until you ${mouse ? 'click' : 'tap'} the lock.`}</p><h5>What fades, and what the lock hides</h5><div class="pieces">${Object.entries(PIECES).map(([k, n]) => `<button data-piece="${k}" aria-pressed="${!this.stays(k)}"><i></i>${n}</button>`).join('')}</div>
    <p class="nil">${mouse ? 'Click' : 'Tap'} the small lock on Auto to fade all of this at once and ignore stray ${mouse ? 'clicks' : 'touches'}. You can still catch critters, break things and answer timed prompts. ${mouse ? 'Click' : 'Tap'} the red lock to return.</p></section>`; }
  wire(P, again) { const o = this.opts, done = () => { this.hud.app.keep(); this.wear(); again(); }; for (const b of P.querySelectorAll('[data-fades]')) b.onclick = () => { o.fades = +b.dataset.fades; done(); }; for (const b of P.querySelectorAll('[data-piece]')) b.onclick = () => { const k = b.dataset.piece; (o.stays ||= {})[k] = !this.stays(k); done(); }; }
}
