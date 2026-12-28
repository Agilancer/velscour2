// The three ends. In the first game they were the names of his strongest spells: Crimson Dynasty, Obsidian Eclipse, Cathedral of Ruin. Here each is somebody else who has to do with the chair, and which of them one gets hangs on what one has done; never the same twice running.
//   dynasty     the eleven others. They would not take a turn, and they have sent a toast: their blood comes in over the edge like a tide. It is dry round the bowls.            Whoever has fought the Grateful has them here.
//   eclipse     nobody. The lid is put on. It is dark, everything that is loose falls towards him, and only the light of the keyhole holds still.                              Whoever comes with an empty tablecloth has this.
//   cathedral   everybody who ever wrote to him. What they built out of it grows out of the floor, bone on bone; the bell is rung, and it falls.                                Whoever has read many letters has this.
import { M } from '../../render/fx.js';
import { rnd, hyp, clamp, ease } from '../lairs/play.js';
import { at, back, CHAIR, R } from './plan.js';
import { FLOOR } from './ground.js';
const BOWLS = [[-8.5, 5], [8.5, 5], [0, -7]], DRY = 3.3;
export const FINALES = {
  dynasty: {
    name: 'Crimson Dynasty', says: 'The others send their regards.',
    *begin() { for (const [u, v] of BOWLS) { const p = at(u, v); this.prop('throne_bowl', p.x, p.z, { s: 1.2, y: .02, stays: 1 }); this.lamp({ x: p.x, z: p.z, y: 1.5, c: [1, .7, .4], p: 14, r: 6 }).stays = 1; } this.tide9(19.5); this.G.sound('throne_wine', this.f.x, this.f.z, 1); yield 1.4; },
    *deed(f, h) {
      const { G } = this, B = BOWLS.map(([u, v]) => at(u, v)).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); this.say('To absent friends.'); this.clip('o_strain'); this.haven = { ...B[0], r: DRY, stay: true }; const D = B.map((b) => this.mark({ type: M.select, x: b.x, z: b.z, r: DRY, c: [.5, 1.3, 1.1], a: .9 })); G.sound('throne_wine', h.x, h.z, 1, .6); let t = 0; yield (dt) => { t += dt; FLOOR.uTide.value.x = 19.5 - 9 * clamp(t / 2.4); return t > 2.4; };
      let e = 0; t = 0; const P = B.map((b) => this.mark({ type: M.pit, x: b.x, z: b.z, r: DRY * 1.3, c: [.2, .15, .15], a: 1, add: 0 })); yield (dt) => { t += dt; FLOOR.uTide.value.x = 10.5 * (1 - ease(clamp(t / .5))); if ((e -= dt) < 0) { e = .35; const dry = B.some((b) => hyp(h.x - b.x, h.z - b.z) < DRY + .2); if (!dry) this.hit(h.x, h.z, .6, .55, { el: 'blood' }); else this.log.dry = +((this.log.dry || 0) + .35).toFixed(1); } return t > 2.6; }; this.haven = null; for (const q of [...D, ...P]) this.drop(q); t = 0; yield (dt) => { t += dt; FLOOR.uTide.value.x = 19.5 * ease(clamp(t / 1)); return t > 1; };
    },
  },
  eclipse: {
    name: 'Obsidian Eclipse', says: 'Then we shall put out the light.',
    *begin() { this.lampsTo(.03, 1); this.key.swing = 0; this.key.to = 1; this.light(.25, .3, 1.2); this.G.sound('throne_grind', this.f.x, this.f.z, 1, .4); yield 1.6; },
    *deed(f, h) {
      const { G } = this, K = this.key, u = Math.sin(K.a) * (K.d + 1), v = CHAIR + Math.cos(K.a) * (K.d + 1), s = at(u, v); this.say('Everything comes to me in the end.'); this.clip('o_strain'); this.haven = { ...s, r: 1.7, stay: true }; const D = this.mark({ type: M.select, x: s.x, z: s.z, r: 2.3, c: [2.2, .5, .6], a: .9 }); G.sound('wind', f.x, f.z, 1, .6); yield 1.5; let t = 0, e = 0; yield (dt) => { t += dt; const ok = hyp(h.x - s.x, h.z - s.z) < 2.5; if (!ok && !h.dead) { const d = hyp(f.x - h.x, f.z - h.z); if (d > 7) G.nav.move(h, (f.x - h.x) / d * 3.4 * dt, (f.z - h.z) / d * 3.4 * dt); } else this.log['held still'] = +((this.log['held still'] || 0) + dt).toFixed(2); if ((e -= dt) < 0 && t < 2.8) { e = .42; this.also(this.falls9(ok ? { x: s.x + rnd(-7, 7), z: s.z + rnd(-7, 7) } : { x: h.x, z: h.z }, s)); } return t > 3.8; }; this.haven = null; this.drop(D); K.t += 1.6; K.a = Math.PI + 1.12 * Math.sin(K.t * .42); yield .4;
    },
  },
  cathedral: {
    name: 'Cathedral of Ruin', says: 'They would build. I never asked.',
    *begin(f, h) { this.ribs = []; for (const [u, v] of [[-7, 9.5], [7, 9.5], [-9, 1], [9, 1]]) { const p = at(u, v); this.round(p.x, p.z, 2, 1.1); this.also(this.grows9(p)); } yield 2.2; void f; void h; },
    *deed(f, h) {
      const { G } = this, L = this.ribs.filter((r) => r.up); if (!L.length) { for (const [u, v] of [[-7, 9.5], [7, 9.5], [-9, 1], [9, 1]]) { const p = at(u, v); this.round(p.x, p.z, 2, 1.2); this.also(this.grows9(p)); } yield* this.hand(f, h, 2); return; } this.say('Listen. They are ringing.'); this.clip('o_strain'); G.sound('bell', f.x, f.z, 1, .5); const r = L.sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0], b = back(r.x, r.z), own = { hit: false }, press = { id: 'rib', x: r.x + 1.6, z: r.z + 1.6, y: 1.6, r: 2, want: () => true, on: () => { own.hit = true; } }; this.press(press); const l = hyp(h.x - r.x, h.z - r.z) || 1, s = (h.x - r.x) / l, c = (h.z - r.z) / l; this.lane(r.x, r.z, r.x + s * 9.4, r.z + c * 9.4, 1.4, 1.7); yield 1.7; this.unpress(press); void b;
      if (own.hit) { const d = hyp(f.x - r.x, f.z - r.z) || 1; this.log['fell on him'] = (this.log['fell on him'] || 0) + 1; yield* this.topples9(r, (f.x - r.x) / d, (f.z - r.z) / d, false); this.say('They might have asked.'); G.afflict(f, 'amp', 70, 3.6); this.clip('o_look'); yield 3; } else { yield* this.topples9(r, s, c, true); yield .5; }
    },
  },
};
/** What they need besides. */
export const MORE = {
  tide9(x) { FLOOR.uTide.value.x = x; },
  reseat() { this.tide9(26); for (const o of [...this.mine]) if (o.name === 'throne_rib' || o.name === 'throne_bowl') this.drop(o); this.ribs = []; if (this.sky) this.light(1, 1, .5); this.lampsTo(.3, .5); },
  *falls9(p, s) { const { G } = this; this.round(p.x, p.z, 1.9, 1.05); const n = ['throne_plate', 'throne_letters', 'throne_slab', 'throne_fork'][Math.random() * 4 | 0], o = this.prop(n, p.x, p.z, { y: 14, s: .8, rx: rnd(-1, 1), rz: rnd(-1, 1) }); let t = 0; yield (dt) => { t += dt; o.y = 14 - 13.7 * clamp(t / 1.05) ** 2; o.yaw += dt * 3; o.set(); return t >= 1.05; }; G.sound('slam', p.x, p.z, .6, 1.3); G.stage.quake(.25, p.x, p.z); this.hit(p.x, p.z, 1.9, .8, { knock: 5 }); this.dust(p.x, p.z, 1.2, 7, [.08, .06, .07], 1); this.drop(o); void s; },
  *grows9(p) { const { G } = this, o = this.prop('throne_rib', p.x, p.z, { y: -9, s: .9, yaw: rnd(0, 6), stays: 1 }), r = { ...p, o, up: false }; this.ribs.push(r); yield 1.1; G.sound('throne_bone', p.x, p.z, 1, .7); this.hit(p.x, p.z, 2, .9, { knock: 6 }); let t = 0; yield (dt) => { t += dt; const k = ease(clamp(t / .7)); o.y = -9 * (1 - k); o.yaw += dt * (1 - k); o.set(); return k >= 1; }; r.up = true; G.stage.quake(.4, p.x, p.z); },
  *topples9(r, s, c, hurts) { const { G } = this, o = r.o; r.up = false; let t = 0; o.yaw = Math.atan2(s, c); yield (dt) => { t += dt; o.rx = 1.53 * clamp(t / .5) ** 2.4; o.set(); return t > .5; }; G.sound('slam', r.x + s * 5, r.z + c * 5, 1, .6); G.stage.quake(.9, r.x + s * 5, r.z + c * 5); if (hurts) this.hitLane(r.x, r.z, r.x + s * 9.4, r.z + c * 9.4, 1.4, 1.3, { knock: 9, out: true }); for (let i = 1; i < 8; i++) this.dust(r.x + s * i * 1.2, r.z + c * i * 1.2, 1, 4, [.5, .45, .36], 1.1); this.also((function* (T) { yield 1.4; let q = 0; yield (dt) => { q += dt; o.y = -1.6 * clamp(q / 1.2); o.set(); return q > 1.2; }; T.drop(o); T.ribs.splice(T.ribs.indexOf(r), 1); }(this))); },
};
void R;
