// What happens only in the Abandoned Barracks: roll call. A drum, a number, and everybody who can hear it stops where he is, stands to attention for two breaths, and then comes on, in step. The hero may use the pause; so may
// whoever has been standing against the wall since the first winter: if it is his number, he steps out of the ice.
import { T, M } from '../../render/fx.js';
const rnd = (a, b) => a + Math.random() * (b - a), HEARS = 15, STANDS = 1.9, RIME = [[.62, .70, .80], [.78, .84, .92], [.46, .54, .64]];
const NUMBERS = ['Seven', 'Eleven', 'Seventeen', 'Twenty-three', 'Thirty-one', 'Forty', 'Fifty-two', 'Sixty-six', 'Eighty-nine', 'One hundred and four'];
export class RollCall {
  constructor(G) { this.G = G; G.rollcall = this; this.wait = 7; this.n = Math.floor(Math.random() * NUMBERS.length); this.up = []; this.file = G.A.props.filter((p) => p.m === 'v_barr_file'); this.out = 0; }
  clear() { this.up.length = 0; if (this.G.rollcall === this) this.G.rollcall = null; }
  hears(u) { const h = this.G.hero; return !u.dead && !u.asleep && !u.F.boss && !u.staked && u.born <= 0 && Math.hypot(u.x - h.x, u.z - h.z) < HEARS; }
  update(dt) {
    const G = this.G; this.standing(dt); this.guardian(); if (G.hero.dead || G.boss) return; if ((this.wait -= dt) > 0) return; const L = G.foes.filter((u) => this.hears(u)); if (L.length < 3) { this.wait = 1.5; return; } this.wait = rnd(24, 33); this.call(L);
  }
  /** What one sees of the guardian's three calls on himself: with the second the cape goes, and what is in his back is out in the open; with the third the bell tears, and it stays torn (trumpeter.js: horn). */
  guardian() {
    const G = this.G; if (this.lord?.dead) { this.lord = null; this.dismissed(); } const f = G.boss; if (f?.kind === 'last_trumpeter' && !f.dead) this.lord = f; if (!f || f.kind !== 'last_trumpeter') { this.was = 0; return; } const p = f.phase || 0; if (p === (this.was || 0)) { if (!f.body.rig.phase !== !p) f.body.rig.phase = p; return; } this.was = p;
    G.after(.52, () => { if (f.dead) return; f.body.rig.phase = p; const s = Math.sin(f.yaw), c = Math.cos(f.yaw), h = f.body.at(p > 1 ? 'hngbell' : 'chest', G.va), x = h.x, y = h.y, z = h.z;
      if (p === 1) { G.sound('brk_cloth', x, z, 1.2); for (const q of [.4, -.3, -1.1]) G.vfx.p.burst(x - s * .7, y + q, z - c * .7, { n: 12, up: 2.2, v: [1, 4.5], r: .5, s: [.12, .30], cs: [[.10, .085, .08], [.16, .13, .12], [.34, .03, .025]], life: [1, 2.2], t: T.splinter, add: 0, lit: 1, d: 1.6, g: 3.6, land: 4, spin: 7 }); }
      else { G.sound('brk_iron', x, z, 1.2); G.vfx.p.burst(x + s * .5, y + .2, z + c * .5, { n: 18, up: 2.6, v: [2, 6], r: .2, s: [.05, .13], cs: [[.62, .44, .16], [.40, .28, .10]], life: [.6, 1.3], t: T.splinter, add: 0, lit: 1, g: 12, land: 4, spin: 12 }); }
      G.gibs?.jet(f.body, p > 1 ? 'neck' : 'chest', 2, 1.6, 1); G.vfx.gore?.(x, y, z, s, c, 1.4); });
  }
  /** The last note has stopped. Whoever is still on his feet comes to attention once more, and then there is nothing left that keeps him up. */
  dismissed() {
    const G = this.G, L = G.foes.filter((u) => !u.dead && !u.F.boss); for (const u of L) u.asleep = false; this.attend(L, 3.4, false); L.forEach((u, i) => G.after(2.2 + (i % 6) * .16, () => { if (!u.dead) G.hurt(u, { c: G.hero, el: 'phys', d: [u.hpMax * 3, u.hpMax * 3], crit: 0, m: {}, dot: true, proc: true }, 0, 0); }));
  }
  /** The drum from nowhere, the number, the silence. */
  call(L) {
    const G = this.G, h = G.hero, P = []; for (let i = 0; i < 13; i++) P.push(['~hiss', .16 + i * .022, 1900, 700, .07, 1.2, i * .062], ['~tone', .12 + i * .016, 190, 120, .07, 'triangle', i * .062]); P.push(['~tone', .75, 88, 44, .5, 'sine', .86], ['~hiss', .4, 900, 240, .14, .9, .86]); G.phrase(P, h.x, h.z, .8);
    G.after(.88, () => { this.n = (this.n + 1 + Math.floor(Math.random() * 3)) % NUMBERS.length; G.banner(NUMBERS[this.n], '#b9cdf0', .8); G.phrase([['~tone', .30, 210, 150, .34, 'sawtooth'], ['~tone', .18, 420, 300, .30, 'square', .02], ['~hiss', .24, 1500, 700, .34, 4]], h.x - 9, h.z - 9, .9); this.attend(L.filter((u) => this.hears(u)), STANDS); this.answers(); });
  }
  /** Heels together, chin up. Whatever he was about to do to you has to wait. */
  attend(L, sec, step = true) {
    const G = this.G; for (const u of L) { if (u.dead) continue; const R = u.body.rig; u.act = null; u.aim = false; u.vx = u.vz = 0; u.busy = Math.max(u.busy, sec); if (R.clips.attend) R.play('attend', { fade: .10 }); G.vfx.p.burst(u.x, 1.5 * u.scale, u.z, { n: 5, up: .6, v: [.3, 1.3], r: .3, s: [.03, .07], cs: RIME, life: [.5, 1], t: T.splinter, add: 0, lit: 1, g: 5, land: 2, spin: 6 }); this.up.push({ u, t: sec, step }); }
    if (L.length) G.sound('hit', L[0].x, L[0].z, .7, .55);
  }
  standing(dt) {
    const G = this.G; let go = null; for (let i = this.up.length - 1; i >= 0; i--) { const q = this.up[i], u = q.u; if (u.dead) { this.up.splice(i, 1); continue; } if ((q.t -= dt) > 0) { if (u.stun <= 0 && u.ice <= 0) { u.vx *= .5; u.vz *= .5; } continue; } this.up.splice(i, 1); u.busy = 0; if (!q.step) continue; u.haste = Math.max(u.haste || 0, 2.4); if (u.cds) u.cds = u.cds.map((c) => Math.min(c, rnd(.5, .9))); G.fx.m.add({ type: M.ring, x: u.x, z: u.z, r: .7, c: [.6, .8, 1.5], a: .6, life: .5, follow: u }); go = u; }
    if (go) for (let i = 0; i < 6; i++) G.after(i * .30, () => G.phrase([['~tone', .55, i % 2 ? 84 : 98, 42, .10, 'sine'], ['~hiss', .34, 1100, 300, .07, 1]], go.x, go.z, .9));
  }
  /** One of those along the wall has heard his number. */
  answers() {
    const G = this.G, h = G.hero, S = this.file; if (this.out > 5 || !S.length || Math.random() > .7) return; let best = null, bd = 11; for (const p of G.brittle) if (!p.gone && p.m === 'v_barr_file') { const d = Math.hypot(p.x - h.x, p.z - h.z); if (d < bd && d > 2.2) { bd = d; best = p; } } if (!best) return; this.out++;
    const { x, z } = best; G.after(.35, () => { if (best.gone) return; G.vfx.p.burst(x, 1, z, { n: 14, up: 2.4, v: [.6, 2.6], r: .4, s: [.05, .12], cs: RIME, life: [.6, 1.2], t: T.splinter, add: 0, lit: 1, g: 9, land: 3, spin: 8 }); G.sound('brk_ice', x, z, .8); G.smash(best, G.foes.find((u) => !u.dead) || h, x, z); const q = G.nav.free(x, z, 1.5), u = q && G.spawn('rank_and_file', q.x, q.z, G.lvl, { asleep: false, thin: true }); if (u) { u.yaw = Math.atan2(h.x - x, h.z - z); this.attend([u], STANDS - .35); } });
  }
  /** The guardian's men: they have just got up, and he has only to look at them. */
  muster(L, f) { const G = this.G; G.banner('Fall in', '#b9cdf0', .8); this.attend(L.filter((u) => !u.dead), 1.6); }
}
/** For everybody in the land who has two heels to put together. */
export const attend = { dur: 1.95, own: true, ev: [[.10, 'step']], keys: [[.10, { root: [0, .02, .02], hips: [2, 0, 0], chest: [4, 0, 0], kL: [.03, .03, .02], kR: [.03, 0, 0] }, 'o'], [.17, { root: [0, .045, 0], hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-10, 0, 0], eyes: [-6, 0, 0], aL: [.12, -.99, .02], fL: [.03, -.99, .08], kL: [-.05, 0, 0], kR: [-.05, 0, 0] }, 'i'], [1.55, { root: [0, .045, 0], hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-11, 0, 0], eyes: [-6, 0, 0], aL: [.12, -.99, .02], fL: [.03, -.99, .08], kL: [-.05, 0, 0], kR: [-.05, 0, 0] }, 'l'], [1.72, { root: [0, -.03, .04], hips: [4, 0, 0], chest: [8, 0, 0], eyes: [0, 0, 0], kL: [.03, .12, .14] }, 'o']], home: 1.76, free: true };
