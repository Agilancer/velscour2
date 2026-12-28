// Only here: the alarm. In the yards stand bells. As long as none has rung, whoever is not in the way sleeps, plays or quarrels; but as soon as a few of them have seen you, one takes to his heels. Who gets him before he has the rope is worth more for a while; who does not has the next yards about his ears.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js';
const hyp = Math.hypot, RED = [2.0, .34, .12], GOLD = '#ffd08a', IRE = '#ff8a6a', CALM = '#c8e0a8', PULL = 1.15;
const alarm = (Part) => class extends Part {
  begin() { this.L = this.R.places(this.o.n || 6, 'v_tom_bell', this).map((q) => ({ x: q.x, z: q.z })); this.wait = 5; this.goal = { x: 0, z: 0 }; }
  /** How one gets to a bell from everywhere: worked out once, when it is first needed. */
  road(b) { return (b.F ||= this.G.nav.field(b.x, b.z, null, 46)); }
  /** Somebody who has seen you, and a bell that he can reach before you reach him. */
  pick() {
    const { G } = this, h = G.hero, N = G.nav, up = G.foes.filter((f) => !f.dead && !f.asleep && !(f.born > 0) && !f.sum && !f.F.boss && f.kind !== 'v_tom_dog' && f.kind !== 'v_tom_cook' && hyp(f.x - h.x, f.z - h.z) < 13); if (up.length < 2) return null; let best = 1e9, out = null;
    for (const b of this.L) { if (b.rung || hyp(b.x - h.x, b.z - h.z) > 26) continue; const F = this.road(b); for (const f of up) { const d = F[N.i(f.x, f.z)], mine = F[N.i(h.x, h.z)]; if (!(d < 24) || d < 3 || mine < d - 1 || hyp(f.x - h.x, f.z - h.z) < 2.4) continue; if (d < best) { best = d; out = { f, b, t: 0, pull: 0, most: 5 + d / 1.6 }; } } } return out;
  }
  tick(dt) {
    const { G } = this, h = G.hero, r = this.run; if (!r) { if ((this.wait -= dt) > 0 || (G.boss && !G.boss.asleep)) return; this.wait = .5; const q = this.pick(); if (!q) return; this.run = q; this.say(0, GOLD, 1.3); this.said++; G.voice(q.f, 'wake'); this.play('tell', q.f.x, q.f.z, 1); q.m = this.mark({ type: M.warn, x: q.f.x, z: q.f.z, r: .95, c: RED, a: .9 }); q.o = this.mark({ type: M.ring, x: q.b.x, z: q.b.z, r: 1.3, c: RED, a: .8 }); return; }
    const { f, b } = r; r.t += dt; if (f.dead) { this.stop(); this.wait = 9; h.bless('rule_' + this.name, 'dmg', this.o.gives || 35, 10); this.said--; this.say(2, CALM, 1.2); this.said++; return; }
    r.m.x = f.x; r.m.z = f.z; r.o.r = 1.3 + .35 * Math.sin(r.t * 9); if (r.t > r.most) { this.stop(); this.wait = 12; return; }
    // he has no eyes for anything but the rope
    f.road = this.road(b); f.sees = false; f.think2 = .5; f.haste = Math.max(f.haste, .3); for (let i = 0; i < f.cds.length; i++) f.cds[i] = Math.max(f.cds[i], .4);
    if (hyp(f.x - b.x, f.z - b.z) > 1.25) return; if (!r.pull) { r.pull = PULL; f.busy = Math.max(f.busy, PULL + .2); f.body.rig.play?.(f.body.rig.clips.cast ? 'cast' : 'atk', { fade: .1 }); } if ((r.pull -= dt) <= 0) this.toll(b, f);
  }
  /** It rings: everybody who sleeps within hearing is up, and on his way. */
  toll(b, f) {
    const { G } = this, L = G.foes.filter((u) => !u.dead && u.asleep && !u.F.boss && u.kind !== undefined && hyp(u.x - b.x, u.z - b.z) < 25).sort((p, q) => hyp(p.x - b.x, p.z - b.z) - hyp(q.x - b.x, q.z - b.z)), P = new Set(); b.rung = true; this.stop(); this.wait = 16; this.say(1, IRE, 1.5); this.said++;
    for (let i = 0; i < 4; i++) G.after(i * .5, () => { this.play('hit', b.x, b.z, 1, .92 + .05 * (i % 2)); G.fx.m.add({ type: M.ring, x: b.x, z: b.z, y: .07, r: 5.5, c: [1.4, .7, .25], a: .8, life: .8, grow: 3 }); G.stage.quake(.12, b.x, b.z); });
    for (const u of L) { if (P.size >= 2 && !P.has(u.pack)) continue; P.add(u.pack); u.wake?.(); u.haste = 1.6; } G.voice(f, 'attack');
  }
  stop() { const r = this.run; if (!r) return; this.run = null; if (r.f) { r.f.road = null; r.f.think2 = 0; } this.drop(r.m); this.drop(r.o); }
  /** Auto-play goes for him who runs, as long as that does not lead too far. */
  want(h) { const r = this.run; if (!r || r.f.dead) return null; const d = hyp(r.f.x - h.x, r.f.z - h.z); if (d < 1.9 || d > 12) return null; this.goal.x = r.f.x; this.goal.z = r.f.z; return this.goal; }
  clear() { this.stop(); super.clear(); }
};
export const Alarm = rule({
  alarm: { kind: 'alarm', of: 'bronze', n: 6, gives: 35, says: ['Somebody runs for the bell', 'Now they are all awake', 'Nobody has heard a thing'] },
  powder: { kind: 'thing', of: 'fire', does: 'burst', by: ['v_tom_keg'], n: 7, r: 2.6, min: 2, once: true, says: ['The kegs are full'] },
}, { own: { alarm }, says: ['He takes off the mitre, for it is getting warm', 'Now he is really enjoying himself'] });
