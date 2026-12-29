// A table is laid in the street and a whole town sits down at it: the one meal of the game (`stay` with `feast: [who, …]`). It goes dark for a breath, and then they sit there, and one chair is free.
// Whoever has a rig of their own (the smith) stays where they work and is heard from there. Afterwards everybody goes back to what they were doing.
import { POSES } from '../live/folk.js';

const hyp = Math.hypot, S = .74, LONG = 1.93 * S, KEEP = ['x', 'z', 'yaw', 'hx', 'hz', 'hy', 'walk', 'leg', 'free', 'rest', 'sits', 'set', 'act', 'i', 'kid', 'perch', 'drunk', 'room'];
/** A piece of street long enough, across the picture: the largest one that is near. */
const ground = (Q, n) => {
  const G = Q.G, N = G.nav, A = G.A.start, h = G.hero, a = G.stage.yaw, ux = Math.cos(a), uz = -Math.sin(a), L = n * LONG / 2 + .9; let best = null, m = -1e9;
  for (let r = 0; r < 24; r += 1.5) for (let k = 0; k < Math.max(1, r * 4); k++) {
    const b = k / Math.max(1, r * 4) * 6.283, x = h.x + Math.cos(b) * r, z = h.z + Math.sin(b) * r; if (!N.ok(x, z)) continue; let bad = 0; for (let u = -L; u <= L; u += .6) for (const v of [-1.5, -.75, 0, .75, 1.5]) if (!N.ok(x + ux * u - uz * v, z + uz * u + ux * v)) bad++;
    const w = -bad * 5 - r * .35 - (hyp(x - A.x, z - A.z) < 4 ? 6 : 0); if (w > m) { m = w; best = { x, z, bad }; }
  } return best && { ...best, ux, uz, L };
};
export class Feast {
  constructor(Q, who) { this.Q = Q; this.G = Q.G; this.who = who; this.was = []; this.lay(); }
  async lay() {
    const G = this.G, T = G.town, hud = G.hud; hud?.fade?.(true); await new Promise((ok) => setTimeout(ok, 380)); if (this.gone) return hud?.fade?.(false);
    const P = this.who.map((id) => this.Q.body(id)).filter((p) => p && !p.smith && p.k !== 'beast' && !p.follow), n = Math.max(2, Math.ceil(P.length / 4)), at = this.at = ground(this.Q, n); if (!at || !T) return hud?.fade?.(false);
    const put = (m, u, v, o) => { const t = this.Q.thing(m, { x: at.x + at.ux * u - at.uz * v, z: at.z + at.uz * u + at.ux * v }, o); t.quiet = true; return t; }, yaw = Math.atan2(at.ux, at.uz) - Math.PI / 2, top = 1.1 * S;
    for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * LONG; put('p_table', u, 0, { yaw, s: S }); if (i % 2 === 0 || n < 3) put('p_candle', u, 0, { s: .26, y: top }); }
    const seat = (u, v) => ({ x: at.x + at.ux * u - at.uz * v, z: at.z + at.uz * u + at.ux * v }), face = (q, u) => { const c = seat(u, 0); return Math.atan2(c.x - q.x, c.z - q.z); }, step = n * LONG / Math.ceil((P.length) / 2);
    P.forEach((p, i) => { const side = i % 2 ? 1 : -1, u = (Math.floor(i / 2) + .5) * step - n * LONG / 2, q = seat(u, side * .82), y = face(q, u); this.was.push([p, Object.fromEntries(KEEP.map((k) => [k, p[k]]))]); put('way_chair', u, side * .92, { yaw: y, s: .95 }); put('throne_plate', u, side * .22, { s: .17, y: top, yaw: i }); p.supper = this; p.sits = p.set = true; p.kid = undefined; p.walk = null; p.perch = null; p.act = ['sit', i % 3 ? 'talk' : 'sit']; p.i = 0; p.wait = 4 + i; p.x = p.hx = q.x; p.z = p.hz = q.z; p.yaw = p.hy = y; T.turnTo(p, 'sit'); });
    // the free one, at the end of the table nearest the fire: from there one sees all of them
    const e = n * LONG / 2 + .30, q = this.mine = seat(-e, 0); this.yaw = face(q, 0); const c = seat(-e - .1, 0); const t = this.Q.thing('way_chair', c, { yaw: this.yaw, s: .95 }); t.quiet = true; put('throne_plate', -e + .52, 0, { s: .17, y: top });
    const h = G.hero; h.x = q.x; h.z = q.z; h.yaw = this.yaw; G.input.to = null; const r = h.body?.rig; r?.learn?.('sit:sit', POSES['sit:sit']); r?.play('sit:sit', { fade: .1 }); this.lamp = G.stage.lights.add({ x: at.x, z: at.z, y: 1.9, c: [1, .66, .32], p: 34, r: 9, flick: .18, halo: .5 }); this.on = true; this.Q.view = { feast: this, x: at.x - at.ux * .3, z: at.z - at.uz * .3 }; hud?.fade?.(false);
  }
  /** They sit; so does the hero, until somebody takes the reins. */
  update() { if (!this.on || this.up) return; const { hero: h, input: I } = this.G; if (I.mx || I.mz || I.to || I.fire || I.foe || I.cast) { this.rise(); return; } h.x = this.mine.x; h.z = this.mine.z; h.vx = h.vz = 0; h.yaw = this.yaw; }
  rise() { if (this.up) return; this.up = true; this.Q.view = null; if (this.Q.talk) this.Q.talk.departed = true; this.G.hero.body?.rig?.stop(.6); }
  clear() { this.gone = true; this.Q.view = null; if (this.on) this.rise(); if (this.lamp) this.G.stage.lights.remove(this.lamp); this.lamp = null; for (const [p, w] of this.was) { p.supper = null; Object.assign(p, w); p.now = null; this.G.town?.turnTo(p, 'stand'); } this.was = []; }
}
