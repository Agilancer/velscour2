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
  constructor(wreck) { this.w = wreck; this.G = wreck.G; this.on = null; this.wait = 3; this.breath = this.seek = this.trips = 0; this.goal = null; this.glintT = 2; this.S = {}; }
  /** While it is shown, everything else that is written over the picture steps aside: cards of loot would even take the finger that is meant for the jar. */
  stage(on) { this.G.hud?.root?.classList.toggle('teaching', on); }
  clear() { this.stage(false); this.on = null; this.wait = 3; this.breath = this.seek = this.trips = 0; this.goal = null; this.over = null; }
  get told() { return this.G.vigil.s.told; }
  /** 'tap' is not learned yet, 'sweep' is not, or nothing is left to show. */
  get next() { const T = this.told; return (T.broke || 0) < 1 && (T.showTap || 0) < 3 ? 'tap' : (T.broke || 0) >= 1 && (T.broke || 0) < 2 && (T.showSweep || 0) < 3 ? 'sweep' : null; }
  get by() { return this.G.hud?.app?.hands?.by || 'touch'; }
  /** Is it one of those that everybody would call breakable: a jar, a crate, a barrel, whole and large enough to be seen? */
  plain(p) { return /jar|urn|pot|vase|crate|barrel|box|cask|bucket|basket/.test(p.m) && !p.gone; }
  /** What the sweep may go over as well: whoever has broken a jar believes it of every small thing. Nothing that stands in the way, nothing that burns, and nothing of the colour of the floor, bones in the dark, hay on straw: the ring looks empty. */
  ripe(p) { return this.plain(p) || (!p.gone && !this.w.kinOf(p)[4]?.big && /candle|skull|book_heap|gravestone|stump|bench|firewood|lectern/.test(p.m)); }
  /** What must stay free: every button in the picture, looked up twice a second. */
  get iron() { const n = performance.now(); if (!this.irons || n - this.ironT > 500) { this.ironT = n; this.irons = [...(this.G.hud?.root?.querySelectorAll?.('.tl, .mini, .btns button, .stick, .slot, .orb, .ult, .madb, .flask, .auto') || [])].map((e) => e.getBoundingClientRect()).filter((r) => r.width); } return this.irons; }
  /** How large it must be in the picture to be shown. */
  get least() { return innerHeight < 520 ? 19 : innerWidth < innerHeight ? 21 : 24; }
  /** Where it stands in the picture: its middle and how large. null: not to be seen, or under a button. at: as it would be with the hero there, dx and dy further on in the picture. */
  spot(p, at) { const st = this.G.stage, A = this.S, [, , r, h] = this.w.kinOf(p), s = p.s || 1, y = (p.y || 0) + (p.rz ? 0 : h * s * .5), l = p.rz ? h * s * .5 : 0, X = p.x - Math.cos(p.yaw || 0) * l, Z = p.z + Math.sin(p.yaw || 0) * l; /* a barrel on its side has its middle beside its foot */ st.screen(X, y, Z, A); if (A.off && !at) return null; const y0 = A.y, x = A.x + (at?.dx || 0), Y = y0 + (at?.dy || 0); st.screen(X, y + h * s * .5, Z, A); const R = Math.max(20, Math.min(64, Math.abs(A.y - y0) + 8)); const tall = innerHeight > innerWidth; /* upright the corner belongs to the hero's own block */ return x < R + (tall ? 26 : 12) || x > innerWidth - R - 12 || Y < innerHeight * (tall ? .20 : .12) || Y > innerHeight * (tall ? .66 : .70) || this.iron.some((b) => x + R > b.left && x - R < b.right && Y + R > b.top && Y - R < b.bottom) ? null : { x, y: Y, r: R }; }
  calm(r, on) { const G = this.G, h = G.hero, V = G.vigil.arrivals; return !h.dead && !(h.mad > 0) && !G.over && !G.siege && !G.ship && !G.train && !G.grand && !(G.boss && !G.boss.dead) && !G.vigil.now && !G.hud?.lord?.on && !G.vigil.curse?.on && !(G.conversation && !on) && !G.hud?.root?.matches?.(on ? '.reading' : '.spoken, .speaking, .reading') && !V.waves.length && !G.foes.some((f) => !f.dead && !f.asleep && f.dist(h) < r); }
  near(r, at, L = this.w.all) { const h = at || this.G.hero; return L.filter((p) => !p.gone && BRITTLE[p.m] && hyp(p.x - h.x, p.z - h.z) < r).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); }
  /** A hand broke something: n in a row. */
  did(n) { const T = this.told, was = T.broke || 0; if (was < 1) { T.broke = 1; this.wait = .35; this.end(); this.breath = this.calm(9) && this.row() ? 1 : 0; /* and the hero stays where the rest can be seen */ } if (n >= 2 && was === 1) { T.broke = 2; this.end(); this.G.vigil.hint('smash3', 'What glints breaks. Gold, now and then a gem, and sometimes something with legs', true); } }
  end(why) { this.stage(false); this.on = null; this.why = why; }
  /** Does a finger there come down on one of the rings of the sweep? */
  rings(x, y) { return this.on?.k === 'sweep' && this.on.L.some((p) => { const q = this.spot(p); return q && hyp(q.x - x, q.y - y) < q.r + 14; }); }
  /** While something is being shown, whoever is on Auto stands still for it: a hand never points at what runs away. */
  /** The game goes on while it is minimized: nobody would see the lesson, and it would count as shown. */
  get unseen() { return !!globalThis.document?.hidden; }
  get holds() { return (!!this.on || this.breath > 0) && !!this.G.hero.save.auto; }
  /** Does something stand between it and the eye, a pillar, a cart, a wall? A ring round what nobody can see teaches nothing. Things keep their places, so it is asked once in five seconds. */
  hid(p) {
    const G = this.G, A = G.A, st = G.stage; if (G.t < (p.hidT || 0)) return p.hid; p.hidT = G.t + 5; const x = Math.sin(st.yaw), z = Math.cos(st.yaw), up = Math.tan(st.pitch), y = (p.y || 0) + .35;
    /* the line from its middle to the eye climbs by `up` a metre: whatever is taller where the line passes hides it */
    const before = (q) => { const dx = q.x - p.x, dz = q.z - p.z, d = dx * x + dz * z; if (!(d > .25 && d < 4) || q === p || q.gone || q.flat) return false; const b = G.build?.models[q.m]?.extras.box, k = q.s || 1; return !!b && Math.abs(dx * z - dz * x) < (q.solid || Math.min(.7, (b[1][0] - b[0][0]) * k / 2)) + .1 && (q.y || 0) + b[1][1] * k > y + d * up; };
    const wall = (w) => { const d = w.d === 0 ? (w.x - p.x) / x : (w.z - p.z) / z; return d > .1 && d < 3.5 && Math.abs(w.d === 0 ? p.z + z * d - w.z : p.x + x * d - w.x) < 2 && Math.min(w.cut ?? 9, 3.4) > y + d * up; };
    return (p.hid = (A.props || []).some(before) || (A.posts || []).some(before) || (A.scenery || []).some(before) || (A.walls || []).some(wall));
  }
  /** Can it still be seen as it was meant? After a fight the eye draws nearer for a while, and the outermost ring may leave the picture: then the rings are chosen anew. Once the finger is at it, nothing is asked. */
  shows(o) { const V = o.L.map((p) => this.spot(p)).filter(Boolean); if (o.k === 'tap') return V.length > 0; if (o.L.length < o.n) return true; return V.length > 1 && V.some((a) => V.some((b) => hyp(a.x - b.x, a.y - b.y) > 76)); }
  /** How near the line from a to b comes to the middle of the hero. */
  past(a, b, m) { const x = b.x - a.x, y = b.y - a.y, k = Math.max(0, Math.min(1, ((m.x - a.x) * x + (m.y - a.y) * y) / (x * x + y * y || 1))); return hyp(a.x + x * k - m.x, a.y + y * k - m.y); }
  /** What a sweep from here would go over, in the order of the finger, or null: two at least, large enough to be seen, not on top of each other, and it begins where a finger does not walk, or it teaches what does not work. but: the one the tap takes away first. */
  row(but, at, L) { const c = this.near(9, at, L).filter((p) => p !== but && this.ripe(p) && !this.hid(p)).map((p) => ({ p, ...this.spot(p, at) })).filter((q) => q.r >= this.least).slice(0, 5), W = (q) => this.G.hud?.app?.hands?.strides?.(q.x, q.y); if (c.length < 2) return null; let v = 0, A, B; for (const a of c) for (const b of c) { const d = hyp(a.x - b.x, a.y - b.y); if (d > v) { v = d; A = a; B = b; } } if (v < 90) return null; const on = (q) => (q.x - A.x) * (B.x - A.x) + (q.y - A.y) * (B.y - A.y); c.sort((a, b) => on(a) - on(b)); /* along the line between the two that lie furthest apart: no zigzag */ let R = c; const M = {}; if (at) { M.x = at.x0; M.y = at.y0 - 24; } else { const h = this.G.hero; this.G.stage.screen(h.x, 1, h.z, M); } for (let i = 1; i < c.length; i++) if (this.past(c[i - 1], c[i], M) < 36) { const T = [c.slice(0, i), c.slice(i)].filter((t) => t.length > 1 && hyp(t[0].x - t[t.length - 1].x, t[0].y - t[t.length - 1].y) >= 90).sort((a, b) => b.length - a.length)[0]; if (T) R = T; break; } /* not straight through the hero, if enough is left on one side */ if (W(R[0])) R.reverse(); return W(R[0]) ? null : R.map((q) => q.p); }
  /** First the hero on Auto stands and the picture with them, then the rings are chosen: it slides on for a moment after a runner, and half of the rings would slide out of it. A second and a half of that at most; whoever still runs then is after somebody, and the lesson waits. */
  still() { const h = this.G.hero, eye = this.G.stage.at, stands = hyp(h.vx || 0, h.vz || 0) < .6, last = this.breath < .25; if (!(this.breath > 0)) this.breath = 1.5; else if (stands && (last || hyp(eye.x - h.x, eye.z - h.z) < .2)) return true; else if (last) { this.breath = 0; this.wait = 2; return false; } this.wait = .12; return false; }
  /** What would be shown from there (at), or from where the hero stands: the one for the tap, with others about for the sweep, or the row itself. null: nothing yet. */
  fit(k, at, L) { if (k === 'sweep') return this.row(null, at, L); const h = at || this.G.hero, p = this.near(9, at, L).find((p) => this.plain(p) && !this.hid(p) && hyp(p.x - h.x, p.z - h.z) > 1.8 && this.spot(p, at)?.r >= this.least + (innerWidth < innerHeight ? 1 : 0) && this.row(p, at, L)); return p ? [p] : null; }
  /** Nothing else is to be done and it is not learned yet: the hero on Auto takes the few steps to where it can be shown, never round a corner. A place, or null. */
  way(dt) {
    const G = this.G, h = G.hero, k = this.next, W = this.goal, st = G.stage, A = this.S; if (!k || this.on || this.unseen || this.wait > 3 || G.party?.guest || this.trips > 5 || h.fought < 1.5 || !this.calm(9)) return null;
    if (W) { if (W.k === k && (W.t += dt) < 6 && hyp(W.x - h.x, W.z - h.z) > .5) return W; this.goal = null; this.seek = 4; if (W.t < 6) { this.breath = 1.5 + Math.max(0, 3 - G.t); this.wait = .12; } return null; }          // been there: stand and look; or no way through, and on with the day
    if ((this.seek -= dt) > 0) return null; this.seek = .5; const L = this.near(14).filter((p) => this.ripe(p) && !this.hid(p)).slice(0, 12); if (L.length < (k === 'tap' ? 3 : 2)) return null; st.screen(st.at.x, 0, st.at.z, A); const x0 = A.x, y0 = A.y; /* what the eye follows: there the hero comes to rest, however far it has run ahead just now */ let v = 12;
    for (const p of L.slice(0, 7)) for (let a = 0; a < 8; a++) { const s = { k, t: 0, x: p.x + Math.sin(a * Math.PI / 4) * 2.8, z: p.z + Math.cos(a * Math.PI / 4) * 2.8 }, d = hyp(s.x - h.x, s.z - h.z); if (d >= v || !G.nav.ok(s.x, s.z) || !G.nav.clear(h.x, h.z, s.x, s.z)) continue; st.screen(s.x, 0, s.z, A); s.dx = x0 - A.x; s.dy = y0 - A.y; s.x0 = x0; s.y0 = y0; if (this.fit(k, s, L)) { v = d; this.goal = s; } } if (this.goal) this.trips++; return this.goal;
  }
  start(k) {
    const h = this.G.hero, T = this.told, auto = h.save.auto; if (h.fought < 1.5 || (auto && this.breath > 0 && !this.still())) return false; let S = this.fit(k); if (!S && k === 'tap' && this.G.t > 45) S = this.near(9).filter((p) => this.plain(p) && !this.hid(p) && hyp(p.x - h.x, p.z - h.z) > 1.8 && this.spot(p)?.r >= this.least + (innerWidth < innerHeight ? 1 : 0)).slice(0, 1); /* at first only where the rest can be swept: then the second half follows at once */
    if (!S?.length) { if (this.breath > 0) this.wait = 2.5; this.breath = 0; return false; } if (auto && !(this.breath > 0) && !this.still()) return false; if (k === 'sweep') T.showSweep = (T.showSweep || 0) + 1; else T.showTap = (T.showTap || 0) + 1; this.breath = 0; this.goal = null; this.on = { k, L: S, n: S.length, t: 0 }; this.stage(true); this.G.sound('chime', S[0].x, S[0].z, .35, 1.3); return true;
  }
  update(dt) {
    const G = this.G, h = G.hero; if (!G.live || !h || G.party?.guest) return; if (this.on) { const o = this.on, V = G.vigil; o.t += dt; V.arrivals.next = Math.max(V.arrivals.next, 6); V.vermin.next = Math.max(V.vermin.next, 3); o.L = o.L.filter((p) => !p.gone); const why = o.t > 7 ? 'time' : o.L.length < (o.k === 'sweep' ? 2 : 1) ? 'broken' : !this.calm(5, true) || (o.t > .3 && h.fought < .3) || (o.t > .3 && h.save.auto && hyp(h.vx || 0, h.vz || 0) > 1.5) ? 'company' : o.t > .4 && !this.shows(o) ? 'out of sight' : null; if (why) { this.end(why); this.wait = why === 'time' ? 40 : why === 'out of sight' ? .4 : 3; /* who only watches is left in peace for a while */ if (why !== 'time' && o.t < 2.5) this.told[o.k === 'tap' ? 'showTap' : 'showSweep']--; } return; }
    if (this.breath > 0 && ((this.breath -= dt) < 0 || !this.calm(6, true))) this.breath = 0; if ((this.wait -= dt) < 0) { this.wait = .25; const k = !G.town && G.t > 3 && !this.unseen && this.next; if (k && this.calm(9)) this.start(k); }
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
