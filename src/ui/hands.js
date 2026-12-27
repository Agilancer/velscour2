// The hands of whoever plays. On the glass: two sticks, one that walks and one that strikes, or (settings) a finger on the floor and on the enemy. Off the glass: a controller, for the fight and for every panel.
// It also knows which of them is in use just now, because the page shows other things to a thumb than to a mouse or a controller (html[data-by]).
import { SKILLS } from '../data/skills.js';
import { skillIcon } from './icons.js';
import { Focus, key } from './focus.js';

const $ = (s, e = document) => e.querySelector(s), hyp = Math.hypot, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** The standard places of a controller's buttons (the W3C's order). */
const AT = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, lt: 6, rt: 7, view: 8, menu: 9, l3: 10, r3: 11, du: 12, dd: 13, dl: 14, dr: 15 }, NAMES = Object.keys(AT), WAY = { dl: [-1, 0], dr: [1, 0], du: [0, -1], dd: [0, 1] };
/** A button's own picture; css/controls.css draws it as it looks on the controller that is held. */
export const glyph = (...L) => L.map((k) => `<samp data-b="${k}"></samp>`).join('');
/** What each does, for the settings. */
const DOES = [['ls', 'Walk'], ['rs', 'Aim, and strike that way'], ['rt', 'Strike the nearest'], ['lt', 'Drink a flask'], ['a b x y', 'Skills 1 to 4'], ['lb rb', 'Skills 5 and 6'], ['r3', 'The great stroke'], ['dd', 'Auto on and off'], ['dl dr du', 'Bag, skills, debts'], ['view menu', 'Map, settings'], ['l3', 'Nearer and further']];
/** Hints that speak of a tap, for a hand that has a button instead. */
const SAID = { brink: 'Strike, and the kneeling one is finished', parry: 'Strike as the ring closes to turn its blow', beat: 'Strike on each heartbeat', candle: 'A black candle: strike beside it to make this place worse, and worth more', smash: 'Jars, crates, saints: strike beside one and it breaks', hand: '' };
/** A thumb never rests at nothing, and never quite reaches the end. */
const ease = (x, y, lo, hi) => { const l = hyp(x, y); if (l < lo) return [0, 0, 0]; const m = clamp((l - lo) / (hi - lo), 0, 1); return [x / l * m, y / l * m, m]; };

export class Hands {
  constructor(app) {
    this.app = app; const o = app.opts; o.touch ||= 'sticks'; o.skills ||= 'below'; o.taught ||= {}; this.walk = { id: null, x: 0, y: 0 }; this.hit = { id: null, x: 0, y: 0 }; this.pad = { x: 0, y: 0, ax: 0, ay: 0, fire: false }; this.was = {}; this.idle = 0;
    this.use(matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys');
    addEventListener('pointerdown', (e) => { if (e.isTrusted) this.use(e.pointerType === 'mouse' ? 'keys' : 'touch'); }, true);
    addEventListener('pointermove', (e) => { if (e.isTrusted && e.pointerType === 'mouse' && this.by === 'pad' && hyp(e.movementX, e.movementY) > 4) this.use('keys'); }, true);
    addEventListener('keydown', (e) => { if (e.isTrusted && this.by !== 'keys') this.use('keys'); }, true);
    addEventListener('gamepaddisconnected', () => { this.pad.fire = false; this.pad.x = this.pad.y = this.pad.ax = this.pad.ay = 0; if (this.by !== 'pad' || (navigator.getGamepads?.() || []).some((g) => g?.connected)) return; this.use(matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys'); if (this.playing()) app.hud.open('options'); /* nobody dies because a battery did */ });
  }
  // ------------------------------------------------------------------------------------------- which hand
  use(by) { if (this.by === by) return; this.by = by; document.documentElement.dataset.by = by; if (by !== 'pad') this.focus?.off(); this.dress(); }
  /** The buttons are drawn as they look on what is held. */
  make(id) { const k = /054c|playstation|dualsense|dualshock|^wireless controller/i.test(id) ? 'ps' : /057e|nintendo|switch|joy-?con|pro controller/i.test(id) ? 'ni' : 'xb'; if (this.kind !== k) document.documentElement.dataset.pad = this.kind = k; }
  playing() { const a = this.app; return a.played && !a.inHall && !a.paused && !a.going && !a.entering && !a.loading && !a.failed && !a.recovering && !a.hold; }
  // ------------------------------------------------------------------------------------------- the glass
  /** The sticks lie in the picture, not in the dock: the dock may be anywhere. */
  mount(hud) {
    this.hud = hud; this.focus = new Focus(hud); const P = $('.play', hud.root), W = this.w = document.createElement('div'), H = this.h = document.createElement('button'); W.className = 'stick walk'; W.innerHTML = '<u></u><i class="knob"></i>'; H.className = 'stick strike'; H.setAttribute('aria-label', 'Strike'); H.innerHTML = '<u></u><i class="knob"><i class="ic"></i></i>'; P.append(W, H);
    H.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!this.playing() || this.hit.id !== null) return; this.app.audio.start(); try { H.setPointerCapture(e.pointerId); } catch { /* a made-up finger in a test */ } Object.assign(this.hit, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }); H.classList.add('held'); this.strike(); });
    addEventListener('pointermove', (e) => { if (e.pointerId === this.walk.id) this.lead(e); else if (e.pointerId === this.hit.id) this.aim(e); });
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId === this.walk.id) this.rest(k === 'pointerup' && e); if (e.pointerId === this.hit.id) this.lift(); });
    /* the page makes a click only of the first finger: with one thumb on the stick the other must be able to press Auto, the map, a door */
    let mine = 0; P.addEventListener('pointerup', (e) => { const b = e.pointerType === 'touch' && !e.isPrimary && e.target.closest('.auto, .mini, [data-open]'); if (b) { b.click(); mine = performance.now(); } }); P.addEventListener('click', (e) => { if (e.isTrusted && performance.now() - mine < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
    addEventListener('resize', () => this.dress()); this.dress();
  }
  get sticks() { return this.by === 'touch' && this.app.opts.touch !== 'tap'; }
  /** Round the thumbs only where there is a side for them: with the phone lying down. */
  get thumbs() { return this.by === 'touch' && this.app.opts.skills === 'thumbs' && innerWidth > innerHeight; }
  dress() { const h = this.hud; if (!h) return; const C = h.root.classList, was = C.contains('sticks') + C.contains('thumbs') * 2; C.toggle('sticks', this.sticks); C.toggle('thumbs', this.thumbs); if (!this.sticks) this.rest(); if (!this.sticks && !this.thumbs) this.lift(); this.home = null; h.left = (this.sticks || this.thumbs || (this.by === 'pad' && innerHeight < 520)) && innerWidth > innerHeight ? 9 + (parseFloat(getComputedStyle(h.root).getPropertyValue('--sl')) || 0) : 0; if (was !== this.sticks + this.thumbs * 2) { h.askBox = h.iron = null; if (h.askQ) { h.aside($('.vask', h.root)); } } }
  /** Where the walking stick lies when nobody holds it, and how far it goes. */
  place() { if (this.home) return this.home; const t = this.w.style.transform; this.w.style.transform = 'none'; const r = this.w.getBoundingClientRect(); this.w.style.transform = t; return (this.home = { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 || 53 }); }
  /** A thumb comes down on the picture. True: it is the walking one. The stick comes to the thumb, not the thumb to the stick. */
  down(e) {
    if (!this.sticks || this.walk.id !== null || !this.playing()) return false; const w = innerWidth, h = innerHeight, x = e.clientX, y = e.clientY, tall = h > w; if (x > w * (tall ? .5 : .44) || y < h * (tall ? .36 : .28)) return false;
    const H = this.place(), W = this.walk, k = H.r * .62; Object.assign(W, { id: e.pointerId, bx: clamp(x, k, w - k), by: clamp(y, k, h - k), sx: x, sy: y, t: performance.now(), far: 0, x: 0, y: 0 }); if (hyp(x - H.x, y - H.y) < H.r * .55) { W.bx = H.x; W.by = H.y; } this.app.G.vigil.beatOf.tap(); this.w.classList.add('held'); this.idle = 0; this.lead(e); return true;
  }
  lead(e) {
    const W = this.walk, R = this.place().r * .62; W.far = Math.max(W.far, hyp(e.clientX - W.sx, e.clientY - W.sy)); let dx = e.clientX - W.bx, dy = e.clientY - W.by; const l = hyp(dx, dy); if (l > R * 1.7) { const k = (l - R * 1.7) / l; W.bx += dx * k; W.by += dy * k; dx -= dx * k; dy -= dy * k; } /* it follows a thumb that wanders off, so that turning back is always near */
    [W.x, W.y, W.m] = ease(dx, dy, R * .16, R * .92); this.w.style.transform = `translate(${W.bx - this.home.x}px,${W.by - this.home.y}px)`; this.show(this.w, dx / R, dy / R, W.m);
  }
  /** Let go. A short touch that went nowhere was no walk: it was meant for whatever stood there. */
  rest(e) { const W = this.walk; if (W.id === null) return; W.id = null; W.x = W.y = W.m = 0; this.w.style.transform = ''; this.w.classList.remove('held'); this.show(this.w, 0, 0, 0); this.app.F?.delete(e?.pointerId); if (e && W.far < 12 && performance.now() - W.t < 240 && this.playing()) { this.app.poke(e.clientX, e.clientY); this.app.unpoke(); } }
  aim(e) { const H = this.hit, R = this.h.offsetWidth * .3, dx = e.clientX - H.x0, dy = e.clientY - H.y0; [H.x, H.y, H.m] = ease(dx, dy, R * .30, R); this.show(this.h, dx / R, dy / R, H.m); }
  lift() { const H = this.hit; if (H.id === null) return; H.id = null; H.x = H.y = H.m = 0; this.h.classList.remove('held'); this.show(this.h, 0, 0, 0); }
  /** The knob, and the ember on the rim on the side it leans to. */
  show(el, x, y, m) { const l = hyp(x, y), k = l > 1 ? 1 / l : 1, t = el.offsetWidth * .25, s = el.style; $('.knob', el).style.transform = `translate(${x * k * t}px,${y * k * t}px)`; s.setProperty('--m', m || 0); if (m) s.setProperty('--a', Math.atan2(x, -y) + 'rad'); }
  /** Two fingers: they want to come nearer, not to walk. */
  let() { this.rest(); }
  /** Whether the first thumb is steering already: then a second finger is a tap, not a pinch. */
  walking(id) { const W = this.walk; return W.id !== null && W.id !== id && (W.far > 12 || performance.now() - W.t > 260); }
  stop() { this.rest(); this.lift(); Object.assign(this.pad, { x: 0, y: 0, ax: 0, ay: 0, fire: false }); for (const k of NAMES) this.was[k] = true; }
  /** The strike is pressed, by thumb or finger: first whatever waits for exactly that (a heart that stands still, a guardian's arm, a kneeling one, a jar). */
  strike() { const G = this.app.G; this.idle = 0; if (G.town) return G.town.near?.(); G.vigil.press(); }
  // ------------------------------------------------------------------------------------------- what it comes to
  /** From the screen to the floor. The floor is seen aslant: what looks like straight up the glass is a longer way than it looks. */
  floor(x, y) { const st = this.app.stage, a = st.yaw, m = hyp(x, y), Y = y / Math.max(.45, Math.sin(st.pitch)), l = hyp(x, Y) || 1, u = x / l * m, v = Y / l * m, c = Math.cos(a), s = Math.sin(a); return { x: u * c + v * s, z: v * c - u * s }; }
  /** Called before every step of the game (main.js, steer): keys come first, then thumbs and sticks. */
  steer(I) {
    const P = this.pad, W = this.walk, H = this.hit, x = W.x || P.x, y = W.y || P.y; if (x || y) { const l = hyp(x, y), k = (.34 + .66 * l) / l, p = this.floor(x * k, y * k); I.mx = p.x; I.mz = p.z; }
    const ax = H.x || P.ax, ay = H.y || P.ay; if (ax || ay) { const p = this.floor(ax, ay), l = hyp(p.x, p.z) || 1; I.dir = { x: p.x / l, z: p.z / l }; } else I.dir = null; I.fire = H.id !== null || P.fire;
  }
  /** Every picture while the game runs: the thumb that strikes carries what it strikes with; sticks nobody has used for a while step back. */
  frame(dt) { const s = this.app.G.hero?.save; if (this.basic !== s?.basic) { this.basic = s?.basic; const k = this.app.G.hero.basicK(); if (k) skillIcon($('.ic', this.h), SKILLS[k.id] || SKILLS[s.basic]); } this.idle = this.walk.id !== null || this.hit.id !== null || !s?.auto ? 0 : this.idle + dt; const q = this.idle > 7; if (q !== this.quiet) { this.quiet = q; this.hud.root.classList.toggle('unheld', q); } const G = this.app.G, z = !!(G.siege || G.ship); if (z !== this.orders) { this.orders = z; this.hud.root.classList.toggle('ordered', z); } if (z) this.hud.root.classList.toggle('seals', !!this.hud.left); this.teach(); }
  /** The cross of a controller beside an order that is drawn into the picture (siege, airship): i is the arm, left, up, right. */
  arm(x, i, a, b, s) { if (this.by !== 'pad') return; x.save(); x.translate(a - s * .74, b - s * .74); x.fillStyle = '#120b08'; x.beginPath(); x.arc(0, 0, 10.5, 0, 7); x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#a08f70'; x.stroke(); x.fillStyle = '#7d6d54'; x.fillRect(-6.5, -2.3, 13, 4.6); x.fillRect(-2.3, -6.5, 4.6, 13); x.fillStyle = '#ffe9b8'; if (i === 1) x.fillRect(-2.3, -6.5, 4.6, 5.4); else x.fillRect(i ? 1.1 : -6.5, -2.3, 5.4, 4.6); x.restore(); }
  /** Said twice and never again. */
  teach() { const T = this.app.opts.taught, k = this.by === 'pad' ? 'pad' : this.sticks ? 'sticks' : null, G = this.app.G; if (!k || this.told === k || (T[k] || 0) >= 2 || !G.live || G.t < 6 || G.t - (G.vigil.hintT ?? -99) < 7 || this.hud.askQ || this.hud.lord.on) return; this.told = k; T[k] = (T[k] || 0) + 1; G.vigil.hintT = G.t; this.hud.hint(k === 'pad' ? 'Left stick walks, right stick strikes. Let go, and your hero plays on.' : 'Left thumb walks, right thumb strikes. Let go, and your hero plays on.'); this.app.keep(); }
  /** A hint in the words of the hand that is in use. */
  words(id, t) { return this.by === 'pad' && SAID[id] !== undefined ? SAID[id] : t; }
  // ------------------------------------------------------------------------------------------- the controller
  /** Every picture, whatever is on: title, hall, fight or panel. */
  poll(now) {
    const dt = Math.min(.1, (now - (this.at || now)) / 1000); this.at = now; let L; try { L = navigator.getGamepads?.() || []; } catch { return; } /* a page in a frame may not ask */ let g = null; for (const p of L) { if (!p?.connected || p.buttons.length < 10 || p.axes.length < 2) continue; const live = p.buttons.some((b) => b.pressed || b.value > .5) || p.axes.slice(0, 4).some((v) => Math.abs(v) > .5 && Math.abs(v) <= 1); if (live) { g = p; break; } if (p.index === this.idx || !g) g = p; }
    if (!g) return; this.idx = g.index; this.make(g.id); const on = {}, hit = {}; let any = false; for (const k of NAMES) { const b = g.buttons[AT[k]]; on[k] = !!b && (b.pressed || b.value > .4); hit[k] = on[k] && !this.was[k]; any ||= hit[k]; } this.was = on; const l = ease(g.axes[0] || 0, g.axes[1] || 0, .2, .92), r = ease(g.axes[2] || 0, g.axes[3] || 0, .28, .92); if (any || l[2] > .4 || r[2] > .4) this.use('pad'); const P = this.pad; Object.assign(P, { x: 0, y: 0, ax: 0, ay: 0, fire: false }); if (this.by !== 'pad') return; this.tremble(g);
    const A = this.app, bad = $('#reconnect button'); if (any) A.audio.start(); if (bad) { if (hit.a) bad.click(); return; } if (A.title && A.press) { if (any) A.press({ type: 'pad' }); return; } if (A.going || A.entering || A.loading || A.failed || A.recovering || A.hold) return this.focus?.off(); if (A.inHall) return this.hall(hit, on, l); if (!A.played) return; if (this.hud.what) return this.panel(hit, on, l, r, dt); this.focus.off(); this.fight(hit, on, l, r);
  }
  /** A direction pressed or held: once, then after a moment again and again. */
  step(on, l) { const a = Math.abs(l[0]) > Math.abs(l[1]), d = NAMES.find((k) => WAY[k] && on[k]), v = d ? WAY[d] : l[2] > .55 ? (a ? [Math.sign(l[0]), 0] : [0, Math.sign(l[1])]) : null, k = v ? v.join() : ''; if (!v) { this.dirK = ''; return null; } if (k !== this.dirK) { this.dirK = k; this.dirT = this.at + 340; return v; } if (this.at < this.dirT) return null; this.dirT = this.at + 110; return v; }
  hall(hit, on, l) { const d = this.step(on, l); if (d?.[0]) this.app.step(d[0]); if (hit.lb) this.app.step(-1); if (hit.rb) this.app.step(1); if (hit.a || hit.menu) this.app.enter(); }
  panel(hit, on, l, r, dt) {
    const H = this.hud, F = this.focus, R = H.panel, W = F.wide; if (hit.b) return key('Escape'); if (hit.menu) return H.close(); if (hit.view) return H.what === 'map' ? H.close() : H.open('map'); if (hit.lb || hit.rb) return H.turn(hit.rb ? 1 : -1); if ((hit.lt || hit.rt) && !W) { const T = [...R.querySelectorAll('.tabs button, .segs button')], i = T.findIndex((b) => b.hasAttribute('aria-current')); if (T.length) T[clamp((i < 0 ? 0 : i) + (hit.rt ? 1 : -1), 0, T.length - 1)].click(); }
    if (W) { let x = l[0], y = l[1]; for (const k in WAY) if (on[k]) { x = WAY[k][0]; y = WAY[k][1]; } F.roam(R, x, y, 520 * dt); if (r[2]) W.pan?.(r[0] * 700 * dt, r[1] * 700 * dt); if (on.rt || on.lt) W.near?.(Math.exp((on.rt ? 1.6 : -1.6) * dt)); if (hit.a) F.tip(); if (hit.x) key('Enter'); } else { const d = this.step(on, l); if (d) F.go(R, d[0], d[1]); if (r[2]) F.scroll(R, r[1] * 900 * dt); if (hit.a) F.act(); }
    if (H.what) F.frame(R, H.what);
  }
  fight(hit, on, l, r) {
    const A = this.app, G = A.G, H = this.hud, I = G.input, P = this.pad; P.x = l[0]; P.y = l[1]; P.ax = r[0]; P.ay = r[1]; P.fire = on.rt || r[2] > .3; if (hit.rt || (r[2] > .3 && !this.lean)) this.strike(); this.lean = r[2] > .3; if (l[2] || r[2]) this.idle = 0;
    const ways = ['dl', 'du', 'dr', 'dd']; if (H.askQ) { ways.forEach((k, i) => hit[k] && H.key(i)); } else if (G.siege || G.ship) { const S = G.siege || G.ship; ['dl', 'du', 'dr'].forEach((k, i) => hit[k] && A.audio.play('ui', S.bid(i) ? .9 : .3)); } else { if (hit.dl) H.open('bag'); if (hit.dr) H.open('skills'); if (hit.du) H.open('book'); } if (hit.dd && !H.askQ) A.auto();
    if (hit.view) return H.open('map'); if (hit.menu) return H.open('options'); if (G.town && hit.a) return G.town.near(true); ['a', 'b', 'x', 'y', 'lb', 'rb'].forEach((k, i) => hit[k] && H.slotEls[i].dispatchEvent(new PointerEvent('pointerdown', { cancelable: true }))); if (hit.lt) I.cast = 'flask'; if (hit.r3) I.cast = 'ult'; if (hit.l3) { const L = [.7, 1, 1.2], z = A.opts.zoom || 1; A.zoomBy(L[(L.findIndex((v) => Math.abs(v - z) < .08) + 1) % 3] / z); }
  }
  /** The hands feel what shakes the picture. */
  tremble(g) { const s = this.app.stage?.shake || 0, up = s - (this.shook || 0); this.shook = s; if (up < .1 || this.app.opts.still || !this.playing()) return; const k = Math.min(1, s * 1.1); g.vibrationActuator?.playEffect?.('dual-rumble', { duration: 70 + 190 * k, strongMagnitude: k * .8, weakMagnitude: Math.min(1, k * 1.2) })?.catch?.(() => {}); }
  // ------------------------------------------------------------------------------------------- the settings
  /** Three lines for the thumbs, one for the controller, and what its buttons do. */
  settings(P, again) {
    const o = this.app.opts, S = $('.holds', P), row = (n, a, L, on) => `<div class="pick"><span>${n}</span><div>${L.map(([v, t]) => `<button data-${a}="${v}" ${on(v) ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</div></div>`, glass = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches, pad = this.idx !== undefined && !!navigator.getGamepads?.()[this.idx]?.connected;
    S.innerHTML = `<h4>Hands</h4>${glass ? `${row('Walk and strike', 'hold', [['sticks', 'With two sticks'], ['tap', 'Tap floor and foe']], (v) => o.touch === v)}${row('Skills', 'lie', [['below', 'In a row below'], ['thumbs', 'Round the thumbs']], (v) => o.skills === v)}<p class="nil">${o.skills === 'thumbs' && innerHeight > innerWidth ? 'They gather round the thumbs as soon as the phone lies on its side.' : 'Round the thumbs only while the phone lies on its side. Upright they stay below.'}</p>` : ''}${pad ? row('Controller', 'shiver', [['1', 'Trembles'], ['0', 'Lies still']], (v) => !o.still === (v === '1')) : ''}${pad || !glass ? '' : '<p class="nil">A controller works too: pair it, and press any button.</p>'}${pad ? `<dl class="pads">${DOES.map(([k, t]) => `<div><dt>${glyph(...k.split(' '))}</dt><dd>${t}</dd></div>`).join('')}</dl>` : !glass ? '<p class="nil">Plug in or pair a controller and press any button on it. What each does is then shown here.</p>' : ''}`;
    const set = (q, f) => { for (const b of S.querySelectorAll(q)) b.onclick = () => { f(b); this.app.keep(); this.dress(); again(); }; }; set('[data-hold]', (b) => { o.touch = b.dataset.hold; }); set('[data-lie]', (b) => { o.skills = b.dataset.lie; }); set('[data-shiver]', (b) => { o.still = b.dataset.shiver === '0'; if (!o.still) navigator.getGamepads?.()[this.idx]?.vibrationActuator?.playEffect?.('dual-rumble', { duration: 220, strongMagnitude: .6, weakMagnitude: .8 })?.catch?.(() => {}); });
  }
}
