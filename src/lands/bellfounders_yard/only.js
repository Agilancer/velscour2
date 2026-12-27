// What happens only in the Bellfounder's Yard: the toll. Somebody goes on counting here. Every so often one of the bells near you is struck, one number further each time; whoever stands under it is shaken,
// and it does not ask whose side he is on. You can strike them yourself: come close to one when there is somebody else beside it. After the eleventh nothing is struck, and in that silence everybody
// in the yard stands and listens, for they all know what is missing. And what the dead leave: bronze that runs out of a slag man, wax, a last stroke from whoever had a bell round him.
import { T, M, B } from '../../render/fx.js';
import { HANGS, tolled, wave, runnel } from './deeds.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), SAID = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'], GREEN = '#a9d8b4', WAX = [.70, .60, .42], REACH = 3.9;
export class Yard {
  constructor(G) { this.G = G; G.yard = this; this.n = 0; this.wait = 9; this.rest = 3; this.next = null; this.own = 0; this.live = new Set(); this.bells = G.A.props.filter((p) => HANGS.test(p.m)).map((p) => ({ x: p.x, z: p.z, till: 0, m: p.m })); }
  clear() { this.G.yard = null; this.live.clear(); }
  update(dt) { this.dead(); const G = this.G; if (G.over) return; if (G.boss) this.keeper(dt); if (G.hero.dead) return; this.tolls(dt); this.mine(dt); }
  /** What the ring of a bell does. mine: the hero has struck it himself, and he had his mouth open and his hands over his ears. */
  ring(b, mine = false) {
    const G = this.G, h = G.hero, r = REACH; b.till = G.t + (mine ? 13 : 6); const pitch = .62 * 2 ** ((this.n % 12) / 12); tolled(G, b.x, b.z, 1, pitch); G.stage.post.wave(b.x, 1.6, b.z, .55, .5, .8);
    wave(G, b.x, b.z, r, .36, 1.3, null, (u) => { const X = u.x - b.x, Z = u.z - b.z; if (u === h) { if (mine) return; G.hurt(h, { c: null, el: 'phys', d: [h.hpMax * .05, h.hpMax * .07], crit: 0, m: {} }, X, Z); G.afflict(h, 'slow', 45, 1.3); return; } if (u.soul) return; const boss = u.F.boss; if (!boss) { u.stun = Math.max(u.stun || 0, 1.5); u.wake?.(); } G.hurt(u, { c: h, el: 'phys', d: boss ? [h.hpMax * .10, h.hpMax * .14] : [u.hpMax * .16, u.hpMax * .22], crit: 0, m: {}, knock: boss ? 0 : 2, quiet: true, proc: true }, X, Z); }, mine ? [1.5, 1.15, .45] : undefined);
  }
  /** The yard's own count. */
  tolls(dt) {
    const G = this.G, h = G.hero, fight = !!G.boss; if (this.next) return; if ((this.wait -= dt) > 0) return; if (fight) { this.wait = 6; return; }                      // when the Keeper is up, it is he who counts
    if (this.n >= 11) { this.n = 0; this.wait = 20; this.silence(); return; } const b = this.bells.filter((q) => G.t > q.till && Math.hypot(q.x - h.x, q.z - h.z) < 11).sort((p, q) => Math.hypot(p.x - h.x, p.z - h.z) - Math.hypot(q.x - h.x, q.z - h.z))[0]; if (!b) { this.wait = 1.2; return; }
    this.next = b; G.sound('creak', b.x, b.z, .7, .8); G.warn({ type: M.warn, x: b.x, z: b.z, r: REACH, c: [.9, 1.6, .9], a: .55, life: 1.5, fout: .05 }); G.after(1.5, () => { this.next = null; this.wait = rnd(17, 24); if (G.over) return; this.n++; G.banner(SAID[this.n - 1], GREEN, .55); this.ring(b); if (this.n === 1) G.after(2.2, () => { if (!G.over && !G.boss) G.banner('Strike them yourself, when somebody else stands under them', '#ffe0a0', 1); }); });
  }
  /** There were to be twelve. */
  silence() { const G = this.G, h = G.hero; G.banner('Nobody strikes the twelfth', '#cfe6d2', 1.1); G.sound('gust', h.x, h.z, .5); for (const u of G.foes) if (!u.dead && !u.asleep && !u.F.boss && Math.hypot(u.x - h.x, u.z - h.z) < 16) u.stun = Math.max(u.stun || 0, 2.6); G.vfx.p.burst(h.x, 1.5, h.z, { n: 40, r: 6, v: [.1, .5], s: [.02, .05], c: [.5, .9, .6], life: [1.2, 2.6], t: T.ember, d: .5, g: -.1 }); }
  /** He does it by himself: whoever plays may walk up to a bell, and so may auto-play. */
  mine(dt) {
    const G = this.G, h = G.hero; if ((this.own -= dt) > 0) return; this.own = .25; for (const b of this.bells) { if (G.t < b.till || b === this.next || Math.hypot(b.x - h.x, b.z - h.z) > 2.6) continue; const L = G.foes.filter((u) => !u.dead && !u.asleep && !u.soul && Math.hypot(u.x - b.x, u.z - b.z) < REACH + .2); if (L.length < 2 && !L.some((u) => u.F.boss || u.champion || u.F.heavy)) continue;
      this.own = 1; G.vfx.p.burst(b.x + (h.x - b.x) * .4, 1.3, b.z + (h.z - b.z) * .4, { n: 14, up: 1.5, v: [2, 5], s: [.03, .07], c: [3, 2.1, .7], life: [.2, .5], t: T.ember, g: 8 }); G.sound('clank', b.x, b.z, .7, .8); this.ring(b, true); return; } }
  // ---- the Keeper: how far he has got one sees on the wheel
  keeper() { const G = this.G, g = G.boss; if (g.kind !== 'toll_keeper' || g.dead) return; const k = g.phase || 0; if (k === this.at) return; const was = this.at; this.at = k; if (was === undefined) return; G.banner(k === 1 ? 'He lets the bells down' : 'He has got to eleven', k === 1 ? '#ffd98a' : '#ff9a7a', 1); }
  // ---- what the dead leave
  dead() { const G = this.G, own = (k) => /^(slag_man|rung_man|hung_clapper|lost_wax|wire_hound)$/.test(k); for (const f of G.foes) if (own(f.kind)) this.live.add(f); for (const f of this.live) { if (!f.dead) { if (!G.foes.includes(f)) this.live.delete(f); continue; } this.live.delete(f); if (f.hp) continue; this[f.kind](f); } }
  slag_man(f) { const G = this.G, a = f.yaw + rnd(-.6, .6), P = []; for (let i = 0; i < 5; i++) P.push([f.x + Math.sin(a) * i * .42 + rnd(-.1, .1), f.z + Math.cos(a) * i * .42 + rnd(-.1, .1)]); G.after(.7, () => { if (!G.over) { G.sound('drip', f.x, f.z, .6); runnel(G, null, P, .34, 1.7, f.dmg * .22, 5); } }); }
  /** One more, from inside. */
  last(f, r, pitch) { const G = this.G, x = f.x, z = f.z; G.after(.82, () => { if (G.over) return; tolled(G, x, z, .7, pitch); wave(G, x, z, r, .3, 1, null, (u) => { if (u === G.hero || u.soul || u.F.boss) return; u.stun = Math.max(u.stun || 0, .8); }); }); }
  rung_man(f) { this.last(f, 3, .8); }
  hung_clapper(f) { this.last(f, 2.4, 1.15); }
  lost_wax(f) { const G = this.G; G.sound('drip', f.x, f.z, .9); for (let i = 0; i < 7; i++) { const a = rnd(0, TAU), q = rnd(0, .8); G.fx.m.add({ type: M.blob, x: f.x + Math.sin(a) * q, z: f.z + Math.cos(a) * q, r: rnd(.4, .85), c: WAX, a: .9, life: 14, fin: .5 + i * .1, fout: .3, lit: 1, add: 0 }); } }
  wire_hound(f) { const G = this.G; G.sound('brk_clay', f.x, f.z, .8); G.vfx.p.burst(f.x, .5, f.z, { n: 18, up: 1.6, v: [1, 4], r: .3, s: [.06, .16], cs: [[.36, .25, .16], [.27, .19, .13], [.45, .34, .22]], life: [.5, 1.1], t: T.splinter, add: 0, lit: 1, g: 11, land: 3, spin: 8 }); }
}
