// What a finger can do to a place, shown and not only said: the first quiet moment with something breakable in the picture, a ring closes on it and a hand taps it (an arrow clicks it). Once that is done, the hand shows
// the second half: hold, and sweep over the rest. Each part is shown until it was done, three times at most; the hero on Auto waits those few seconds. From then on a glint now and then says what breaks,
// and a mouse that rests on such a thing gets a ring round it.
import { T } from '../render/fx.js';
import { BRITTLE } from '../data/brittle.js';

const rnd = (a, b) => a + Math.random() * (b - a), GOLD = '#ffd98a', FACE = "Cinzel, serif", hyp = Math.hypot;
/** The arrow of a mouse, its tip at 0, 0. */
const ARROW = 'M0 0V25L6 19.6 10 29 14.4 27.1 10.5 18H18.6Z';
/** The hand is somebody's who needs it no longer: bones, one finger out, its tip 30, 8 from the corner of a picture 90 wide. Painted once: every bone dark at its edges, light where the lamp falls. */
let BONES; const bones = () => {
  if (BONES) return BONES; const c = BONES = document.createElement('canvas'), z = 3; c.width = c.height = 90 * z; const x = c.getContext('2d'); x.scale(z, z); x.lineCap = 'round';
  const bone = (ax, ay, bx, by, w, e = 1.45) => { const l = hyp(bx - ax, by - ay), nx = -(by - ay) / l, ny = (bx - ax) / l, dx = (bx - ax) / l, dy = (by - ay) / l, P = (t, s) => [ax + dx * l * t + nx * s, ay + dy * l * t + ny * s], E = w * e; x.beginPath(); x.moveTo(...P(-.04, -E * .5)); x.quadraticCurveTo(...P(.18, -E), ...P(.32, -w * .8)); x.lineTo(...P(.68, -w * .8)); x.quadraticCurveTo(...P(.84, -E * 1.05), ...P(1.02, -E * .7)); x.quadraticCurveTo(...P(1.12, 0), ...P(1.02, E * .7)); x.quadraticCurveTo(...P(.84, E * 1.05), ...P(.68, w * .8)); x.lineTo(...P(.32, w * .8)); x.quadraticCurveTo(...P(.18, E), ...P(-.04, E * .5)); x.closePath(); const m = P(.5, 0), g = x.createLinearGradient(m[0] - nx * E, m[1] - ny * E, m[0] + nx * E, m[1] + ny * E), f = nx + ny * .6 < 0 ? 1 : 0; for (const [t, k] of [[0, '#4a2f1a'], [.22, '#b0925f'], [.42, '#f3e2b8'], [.62, '#c9ab75'], [1, '#3a2213']]) g.addColorStop(f ? 1 - t : t, k); x.fillStyle = g; x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#1c0d07'; x.stroke(); };
  x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = 5; bone(44, 76, 48, 88, 4.4, 1.2); bone(54, 75, 58, 88, 4.4, 1.2); /* the wrist, then what lies behind first */ bone(63, 50, 57, 70, 2.9); bone(56, 46, 53, 68, 3.1); bone(48.5, 44, 48.5, 68, 3.2); bone(64, 48, 68, 56, 2.8); bone(68, 57, 62, 62, 2.5); bone(57, 44, 60, 54, 3.0); bone(60, 55, 55, 60, 2.7); bone(49.5, 42, 52, 53, 3.1); bone(51.5, 54, 46.5, 59, 2.8); bone(40, 58, 46, 71, 3.2); bone(31, 50, 39, 57, 2.8); bone(40, 41, 43.5, 66, 3.3); bone(36, 26, 39.6, 40, 3.2); bone(32.6, 15, 35.6, 25, 2.8); bone(30.2, 8, 32.3, 14, 2.2, 1.3);
  x.shadowBlur = 0; x.fillStyle = 'rgba(120,14,8,.75)'; for (const [a, b, r] of [[47, 78, 4.5], [56, 79, 4], [50, 72, 3.2]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } return c;
};
let P2; const path = (d) => (P2 ||= {})[d] ||= new Path2D(d);

export class Lesson {
  constructor(wreck) { this.w = wreck; this.G = wreck.G; this.on = null; this.wait = 3; this.glintT = 2; this.S = {}; }
  /** While it is shown, everything else that is written over the picture steps aside: cards of loot would even take the finger that is meant for the jar. */
  stage(on) { this.G.hud?.root?.classList.toggle('teaching', on); }
  clear() { this.stage(false); this.on = null; this.wait = 3; this.over = null; }
  get told() { return this.G.vigil.s.told; }
  /** 'tap' is not learned yet, 'sweep' is not, or nothing is left to show. */
  get next() { const T = this.told; return (T.broke || 0) < 1 && (T.showTap || 0) < 3 ? 'tap' : (T.broke || 0) >= 1 && (T.broke || 0) < 2 && (T.showSweep || 0) < 3 ? 'sweep' : null; }
  get by() { return this.G.hud?.app?.hands?.by || 'touch'; }
  /** Is it one of those that everybody would call breakable: a jar, a crate, a barrel, whole and large enough to be seen? */
  plain(p) { return /jar|urn|pot|vase|crate|barrel|box|cask|bucket|basket/.test(p.m) && !p.gone; }
  /** What must stay free: every button in the picture, looked up twice a second. */
  get iron() { const n = performance.now(); if (!this.irons || n - this.ironT > 500) { this.ironT = n; this.irons = [...(this.G.hud?.root?.querySelectorAll?.('.tl, .mini, .btns button, .stick, .slot, .orb, .ult, .madb, .flask, .auto') || [])].map((e) => e.getBoundingClientRect()).filter((r) => r.width); } return this.irons; }
  /** Where it stands in the picture: its middle and how large. null: not to be seen, or under a button. */
  spot(p) { const st = this.G.stage, A = this.S, [, , r, h] = this.w.kinOf(p), s = p.s || 1, y = p.y || 0; st.screen(p.x, y + h * s * .5, p.z, A); if (A.off) return null; const x = A.x, Y = A.y; st.screen(p.x, y + h * s, p.z, A); const R = Math.max(20, Math.min(64, Math.abs(A.y - Y) + 8)); const tall = innerHeight > innerWidth; /* upright the corner belongs to the hero's own block */ return x < R + (tall ? 26 : 12) || x > innerWidth - R - 12 || Y < innerHeight * (tall ? .20 : .12) || Y > innerHeight * (tall ? .66 : .70) || this.iron.some((b) => x + R > b.left && x - R < b.right && Y + R > b.top && Y - R < b.bottom) ? null : { x, y: Y, r: R }; }
  calm(r, on) { const G = this.G, h = G.hero, V = G.vigil.arrivals; return !h.dead && !(h.mad > 0) && !G.over && !G.siege && !G.ship && !G.train && !G.grand && !(G.boss && !G.boss.dead) && !G.vigil.now && !G.hud?.lord?.on && !G.vigil.curse?.on && !(G.conversation && !on) && !G.hud?.root?.matches?.(on ? '.reading' : '.spoken, .speaking, .reading') && !V.waves.length && !G.foes.some((f) => !f.dead && !f.asleep && f.dist(h) < r); }
  near(r) { const h = this.G.hero; return this.w.all.filter((p) => !p.gone && BRITTLE[p.m] && hyp(p.x - h.x, p.z - h.z) < r).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); }
  /** A hand broke something: n in a row. */
  did(n) { const T = this.told, was = T.broke || 0; if (was < 1) { T.broke = 1; this.wait = .35; this.end(); } if (n >= 2 && was === 1) { T.broke = 2; this.end(); this.G.vigil.hint('smash3', 'What glints breaks. Gold, now and then a gem, and sometimes something with legs', true); } }
  end(why) { this.stage(false); this.on = null; this.why = why; }
  /** Does a finger there come down on one of the rings of the sweep? */
  rings(x, y) { return this.on?.k === 'sweep' && this.on.L.some((p) => { const q = this.spot(p); return q && hyp(q.x - x, q.y - y) < q.r + 14; }); }
  /** While something is being shown, whoever is on Auto stands still for it: a hand never points at what runs away. */
  get holds() { return !!this.on && !!this.G.hero.save.auto; }
  start(k) {
    const H9 = this.G.hero, L = this.near(9).filter((p) => { const q = this.spot(p); return q && this.plain(p) && q.r >= (innerHeight < 520 ? 19 : innerWidth < innerHeight ? 22 : 24) && (k === 'sweep' || hyp(p.x - H9.x, p.z - H9.z) > 1.8); }); if (H9.fought < 2.5) return false; if (L.length < (k === 'sweep' ? 2 : this.G.t < 45 ? 3 : 1)) return false; /* at first only where there are more: then the sweep follows at once */ const T = this.told;
    let S = L.slice(0, 1); if (k === 'sweep') { S = L.slice(0, 5); const c = S.map((p) => ({ p, ...this.spot(p) })).sort((a, b) => a.x - b.x), W = (q) => this.G.hud?.app?.hands?.strides?.(q.x, q.y); if (W(c[0])) c.reverse(); if (W(c[0]) || hyp(c[0].x - c[c.length - 1].x, c[0].y - c[c.length - 1].y) < (innerHeight < 520 ? 90 : 105)) return false; /* it begins where a finger does not walk, or it teaches what does not work */ S = c.map((q) => q.p); } if (k === 'sweep') T.showSweep = (T.showSweep || 0) + 1; else T.showTap = (T.showTap || 0) + 1; this.on = { k, L: S, t: 0 }; this.stage(true); this.G.sound('chime', S[0].x, S[0].z, .35, 1.3); return true;
  }
  update(dt) {
    const G = this.G, h = G.hero; if (!G.live || !h || G.party?.guest) return; if (this.on) { const o = this.on, V = G.vigil; o.t += dt; V.arrivals.next = Math.max(V.arrivals.next, 6); V.vermin.next = Math.max(V.vermin.next, 3); o.L = o.L.filter((p) => !p.gone); const why = o.t > 7 ? 'time' : o.L.length < (o.k === 'sweep' ? 2 : 1) ? 'broken' : !this.calm(5, true) ? 'company' : o.t > 1 && !o.L.some((p) => this.spot(p)) ? 'out of sight' : null; if (why) { this.end(why); this.wait = why === 'time' ? 14 : 3; if (why !== 'time' && o.t < 2.5) this.told[o.k === 'tap' ? 'showTap' : 'showSweep']--; } return; }
    if ((this.wait -= dt) < 0) { this.wait = .5; const k = !G.town && G.t > 3 && !globalThis.document?.hidden && this.next;      /* nobody would see it, and it would count as shown */ if (k && this.calm(9)) this.start(k); }
    if ((this.glintT -= dt) < 0) { this.glintT = rnd(.5, 1.1); if (G.vigil.busy9) return; const L = this.near(9); if (!L.length) return; const p = L[(Math.random() * Math.min(9, L.length)) | 0], [, , r, H] = this.w.kinOf(p), s = p.s || 1; G.fx.p.one({ x: p.x + rnd(-.3, .5) * r * s, y: (p.y || 0) + H * s * rnd(.7, 1), z: p.z + rnd(-.3, .5) * r * s, s: .05, s1: .34, c: [2.6, 2.0, 1.1], a: .95, life: .42, t: T.flare, add: 1, weak: true }); }
  }
  // ------------------------------------------------------------------------------------------- over the picture
  ring(x, q, k, a) { x.save(); x.translate(q.x, q.y); x.globalAlpha = a; for (const [w, c] of [[6, 'rgba(8,4,3,.75)'], [2.6, GOLD]]) { x.lineWidth = w; x.strokeStyle = c; x.beginPath(); for (let i = 0; i < 4; i++) { const b = i * Math.PI / 2 + Math.PI / 4; x.moveTo(Math.cos(b - .52) * q.r * k, Math.sin(b - .52) * q.r * k); x.arc(0, 0, q.r * k, b - .52, b + .52); } x.stroke(); } x.restore(); }
  /** Where it was touched: the wave stays there, it does not go with the hand. d: 0 just now, 1 gone. */
  wave(x, q, d) { if (!(d > 0)) return; x.save(); x.globalAlpha = .9 * (1 - d); x.lineWidth = 3; x.strokeStyle = GOLD; x.beginPath(); x.arc(q.x, q.y, 5 + d * 26, 0, 7); x.stroke(); x.restore(); }
  hand(x, X, Y, k) {
    x.save(); x.translate(X, Y); x.scale(k, k);
    if (this.by === 'keys') { const p = path(ARROW); x.shadowColor = '#000'; x.shadowBlur = 8; x.fillStyle = '#e8cf9e'; x.fill(p); x.shadowBlur = 0; x.lineWidth = 1.8; x.strokeStyle = '#2a120a'; x.stroke(p); } else x.drawImage(bones(), -30, -8, 90, 90); x.restore();
  }
  /** Words: never on a button (12 px clear), never on the hero, on a ring (L: all of them) only if nothing else is free. Where they go is tried in turn: over the ring, to its left, to its right, under the hand, over the hero, under them. */
  say(x, t, q, s, L = []) {
    const G = this.G, A = {}, h = G.hero; x.save(); x.font = `700 ${s}px ${FACE}`; let w = x.measureText(t).width + 16; if (w > innerWidth - 20) { s *= (innerWidth - 20) / w; w = innerWidth - 20; x.font = `700 ${s}px ${FACE}`; } G.stage.screen(h.x, 1, h.z, A); const me = { left: A.x - 26, right: A.x + 26, top: A.y - 52, bottom: A.y + 44 };
    const hits = (X, Y) => { const l = X - w / 2, r = X + w / 2, u = Y - s, d = Y + 6; let n = l < 4 || r > innerWidth - 4 || u < 4 ? 9 : 0; for (const b of this.iron) if (l < b.right + 12 && r > b.left - 12 && u < b.bottom + 12 && d > b.top - 12) n += 3; if (l < me.right && r > me.left && u < me.bottom && d > me.top) n += 2; for (const o of L) if (l < o.x + o.r && r > o.x - o.r && u < o.y + o.r && d > o.y - o.r) n += 1; return n; }, mid = Math.max(w / 2 + 6, Math.min(innerWidth - w / 2 - 6, q.x));
    let best = null, bn = 99; for (const [X, Y] of [[mid, q.y - q.r - 16], [q.x - q.r - 14 - w / 2, q.y + s * .3], [q.x + q.r + 14 + w / 2, q.y + s * .3], [mid, Math.max(q.y, ...L.map((o) => o.y)) + q.r + 92], [mid, q.y - q.r - 60], [Math.max(w / 2 + 6, Math.min(innerWidth - w / 2 - 6, A.x)), me.top - 10], [mid, me.top - 10], [mid, me.bottom + s + 8]]) { const n = hits(X, Y); if (n < bn) { bn = n; best = [X, Y]; } }
    x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 6; x.strokeStyle = 'rgba(8,4,3,.92)'; x.strokeText(t, ...best); x.fillStyle = '#ffe9c4'; x.fillText(t, ...best); x.restore();
  }
  /** Dusk over everything but what it is about. */
  dusk(x, q, a) { const g = x.createRadialGradient(q.x, q.y, q.r * 1.05, q.x, q.y, q.r * 3.4); g.addColorStop(0, 'rgba(255,214,140,.10)'); g.addColorStop(.12, 'rgba(6,3,2,0)'); g.addColorStop(1, `rgba(6,3,2,${.55 * a})`); x.save(); x.fillStyle = g; x.fillRect(0, 0, innerWidth, innerHeight); x.restore(); }
  draw(x) {
    const o = this.on; if (!o) { const p = this.over; if (p && !p.gone) { const q = this.spot(p); if (q) this.ring(x, { ...q, r: q.r * .9 }, 1, .8); } return; } const big = Math.max(1, Math.min(1.35, innerWidth / 900)), a = Math.min(1, o.t * 3), pad = this.by === 'pad', keys = this.by === 'keys';
    if (o.k === 'tap') {
      const q = this.spot(o.L[0]); if (!q) return; /* it comes down, stays for .15 s, and goes: while it is down the ring snaps shut */ const c = o.t % 1.4, down = c > .55 && c < .70, d = c < .70 ? 0 : (c - .70) / .70, lift = c < .55 ? (1 - Math.sin(c / .55 * Math.PI / 2)) * 30 : down ? 0 : Math.min(1, d * 1.8) * 30; this.dusk(x, q, a); this.ring(x, q, (down ? .85 : 1 + .05 * Math.sin(o.t * 5)) + Math.max(0, .5 - o.t) * 2.4, a); if (!pad) { this.wave(x, q, d); this.hand(x, q.x + lift * .5, q.y + lift, big * (down ? .92 : 1)); } this.say(x, pad ? 'Strike beside it. It breaks' : keys ? 'Click it. It breaks' : 'Tap it. It breaks', q, 21 * big);
    } else {
      const L = o.L.map((p) => this.spot(p)).filter(Boolean); if (L.length < 2) return; const u = Math.min(1, (o.t % 2.1) / 1.5), f = u * (L.length - 1), i = Math.min(L.length - 2, f | 0), k = f - i, X = L[i].x + (L[i + 1].x - L[i].x) * k, Y = L[i].y + (L[i + 1].y - L[i].y) * k; for (const q of L) this.ring(x, q, 1, a * .85);
      if (!pad) { x.save(); x.globalAlpha = a; x.lineCap = x.lineJoin = 'round'; for (const [w, c] of [[11, 'rgba(8,4,3,.55)'], [5, GOLD]]) { x.lineWidth = w; x.strokeStyle = c; x.beginPath(); x.moveTo(L[0].x, L[0].y); for (let j = 1; j <= i; j++) x.lineTo(L[j].x, L[j].y); x.lineTo(X, Y); x.stroke(); } x.restore(); { /* it goes and comes anew, it does not jump back */ const w = o.t % 2.1; x.save(); x.globalAlpha = Math.min(1, w / .15, (2.1 - w) / .3); this.hand(x, X, Y, big); x.restore(); } }
      const top = Math.min(...L.map((q) => q.y - q.r)), mid = L.reduce((s, q) => s + q.x, 0) / L.length; this.say(x, pad ? 'Now the rest, quickly' : keys ? 'Hold the button and sweep' : 'Hold, and sweep over the rest', { x: mid, y: top + 20, r: 20 }, 19 * big, L);
    }
  }
}
