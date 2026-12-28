// The third of the four: the Alpha Being. The idea in five words: HE PULLS THE WORLD UP. If nobody will come up to him he fetches them, and what they stand on with them: a piece of somebody's country is dragged over the edge on its chain and across the roof.
// What helps: behind such a piece one is safe from what he shouts. And whoever sets a shoulder to it sends it back where it belongs, and it takes him along by the neck.
import { M } from '../../render/fx.js';
import { hyp, clamp, ease } from '../lairs/play.js';
import { at, back, CHAIR, CHAINS, FACE } from './plan.js';
import { FLOOR } from './ground.js';
const MID = [0, 5.5];
export const ALPHA = {
  kind: 'velscour_alpha', called: 'alpha', SEAT: MID, HIGH: 0, TALL: 5.4, AT: [.66, .33], EYE: [1.36, 1.42, 1.46], LEAN: .5, UP: 3.6, SAID: 1, FIRST: .7, BLOW: 1.05, LASTS: 78, PITCH: .84, R9: 2.6, NEEDS: ['velscour_alpha', 'throne_chunk'],
  SONG: [[['fetch9', 1.0], ['stamp', 1.0], ['shout', 1.2], ['lash', .9]], [['fetch9', .8], ['spring', .9], ['shout', 1.0], ['stamp', .8], ['lash', .8]], [['fetch2', .8], ['spring', .7], ['shout', .9], ['spring', .7], ['stamp', .7], ['lash', .7]]],
  SAYS: { up: 'I had manners. They were a coat.', fetch9: 'Then I shall fetch them.', fetch2: 'All of them. All of it.', shout: 'COME WHEN I CALL.', stamp: 'It is my floor.', spring: 'Mine.', turn1: 'I wrote to every one of them.', turn2: 'They always write back.', again: 'Nobody stays down here. Up.' },
  at() { return { x: this.f.x, z: this.f.z }; },
  play: {
    /** From the edge along its chain to a third of the way, and through whoever stands there. It stays for a while. */
    *fetch9(f, h, n = 1) {
      const { G } = this, p = back(h.x, h.z), S = CHAINS.filter((c) => c.b.v < 13 && !(this.lumps || []).some((l) => l.c === c)).sort((a, b) => hyp(a.b.u - p.u, a.b.v - p.v) - hyp(b.b.u - p.u, b.b.v - p.v)); this.clip('cast'); for (let i = 0; i < n; i++) { const c = S[i * 2]; if (!c) break; f.want = Math.atan2(c.B.x - f.x, c.B.z - f.z); const e = at(c.b.u + (c.a.u - c.b.u) * .56, c.b.v + (c.a.v - c.b.v) * .56), o = at(c.b.u * .92, c.b.v * .92); FLOOR.uHum.value.set(c.i, 1.5, 0, 0); G.sound('throne_haul', c.B.x, c.B.z, 1, .7); this.lane(o.x, o.z, e.x, e.z, 2.1, 1.35); this.also(this.lump(c, o, e)); yield .7; } yield 1.6;
    },
    *fetch2(f, h) { yield* this.fetch9(f, h, 2); },
    *lump(c, o, e) {
      const { G } = this, yaw = Math.atan2(o.x - e.x, o.z - e.z), P = this.prop('throne_chunk', c.B.x, c.B.z, { y: -6, yaw, s: .8 }), L = { c, P, x: e.x, z: e.z }; (this.lumps ||= []).push(L); let t = 0; yield (dt) => { t += dt; const k = clamp(t / 1.35); P.y = -6 + 7.4 * ease(k); P.rx = -.3 * (1 - k); P.x = c.B.x + (o.x - c.B.x) * ease(k); P.z = c.B.z + (o.z - c.B.z) * ease(k); P.set(); return k >= 1; };
      const once = new Set(); let d = 0; G.sound('throne_grind', o.x, o.z, 1, .7); yield (dt) => { const w = d; d = Math.min(1, d + dt * 1.9); const a = { x: o.x + (e.x - o.x) * w, z: o.z + (e.z - o.z) * w }; P.x = o.x + (e.x - o.x) * d; P.z = o.z + (e.z - o.z) * d; P.y = 1.4; P.rz = .05 * Math.sin(d * 30); P.set(); this.hitLane(a.x, a.z, P.x, P.z, 2.1, 1.1, { once, knock: 10, out: true }); if (Math.random() < .8) this.dust(P.x, P.z, 1.8, 3, [.10, .08, .06], 1); return d >= 1; }; G.stage.quake(.6, P.x, P.z); G.sound('slam', P.x, P.z, 1, .7); const gap = this.close((x, z) => hyp(x - e.x, z - e.z) < 1.7); L.on = true; let gone = false;
      const b = back(e.x, e.z), l = hyp(b.u - MID[0], b.v - MID[1]) || 1, side = at(b.u + (b.u - MID[0]) / l * 2.3, b.v + (b.v - MID[1]) / l * 2.3), press = { id: 'lump' + c.i, ...side, y: 1.2, r: 2, want: () => this.k > 0 || this.log.shout > 0, on: () => { gone = true; } }; this.press(press); t = 0; yield (dt) => { t += dt; return gone || t > 9.5; }; this.unpress(press); L.on = false; this.open(gap);
      if (gone) { this.log.sent = (this.log.sent || 0) + 1; this.say('Not that one. I was not done.'); this.deed = null; this.rest = 3.3; G.afflict(this.f, 'amp', 60, 3.3); this.clip('hurt'); this.also(this.dragged(o)); } t = 0; G.sound('throne_grind', P.x, P.z, 1, .9); yield (dt) => { t += dt; const k = clamp(t / 1.1); P.x = e.x + (c.B.x - e.x) * k * k; P.z = e.z + (c.B.z - e.z) * k * k; if (k > .85) P.y = 1.4 - 40 * (k - .85); P.set(); return k >= 1; }; this.drop(P); this.lumps.splice(this.lumps.indexOf(L), 1);
    },
    *dragged(o) { const f = this.f, x = f.x, z = f.z, m = at(...MID); let t = 0; yield (dt) => { t += dt; const k = t < .7 ? ease(clamp(t / .6)) : 1 - ease(clamp((t - 2.4) / .8)); f.x = m.x + (x - m.x) * (t > .7 ? 0 : 1) + (o.x - m.x) * .34 * k; f.z = m.z + (z - m.z) * (t > .7 ? 0 : 1) + (o.z - m.z) * .34 * k; return t > 3.2; }; },
    /** He calls everybody. There is no edge to it; only something to stand behind. */
    *shout(f, h) {
      const { G } = this, L = (this.lumps || []).filter((l) => l.on); if (!L.length) { yield* this.stamp(f, h); return; } const m = at(...MID), S = L.map((l) => { const d = hyp(l.x - f.x, l.z - f.z) || 1; return { x: l.x + (l.x - f.x) / d * 3.1, z: l.z + (l.z - f.z) / d * 3.1 }; }).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); void m; for (const l of L) l.keep = 1; this.haven = { ...S[0], r: 1.9, stay: true }; this.clip('cast', { speed: .6 }); G.voice(f, 'roar'); G.warn({ type: M.warn, x: f.x, z: f.z, r: 21, y: .07, c: [2.6, .5, .2], a: .5, life: 2.4, fout: .05 }); const D = S.map((s) => this.mark({ x: s.x, z: s.z, r: 2.1, type: M.select, c: [.3, 1.2, 1.1], a: .9 })); let t = 0; yield (dt) => { t += dt; this.key.w = Math.min(1, t / 2); return t > 2.4; };
      this.haven = null; for (const q of D) this.drop(q); G.sound('throne_shout', f.x, f.z, 1, .5); G.stage.quake(1, f.x, f.z); G.vfx.nova(f.x, f.z, 20, 'blood', 1.4); this.lampsTo(.05, .1); G.after(.3, () => this.lampsTo(.25, 1.2)); const safe = S.some((s) => hyp(h.x - s.x, h.z - s.z) < 2.6); if (!safe) this.hit(f.x, f.z, 24, 1.7, { knock: 16 }); else this.log.sheltered = (this.log.sheltered || 0) + 1; yield .8;
    },
    /** First where he stands, and then everything round it. */
    *stamp(f) { this.clip('atk2'); this.round(f.x, f.z, 6.2, 1.1); yield 1.1; this.boom9(6.2, 0); this.round(f.x, f.z, 11.5, .95, { hole: 6.2 }); yield .95; this.boom9(11.5, 6.2); yield .5; },
    *lash(f, h) { const a = Math.atan2(h.x - f.x, h.z - f.z), d = hyp(h.x - f.x, h.z - f.z); if (d > 11) { yield* this.spring(f, h); return; } f.want = a; this.clip('atk'); this.wedge(f.x, f.z, a, 11, .95); yield .95; this.G.vfx.slash(f.x, f.z, a, 10, 'blood', 1, 1.4, 0, 2); this.G.sound('whoosh', f.x, f.z, 1, .5); this.hitWedge(f.x, f.z, a, 11, 1, { knock: 10, m: { bleed: true } }); yield .5; },
    /** With all four feet. And back, because the chain is no longer than that. */
    *spring(f, h) { const p = back(h.x, h.z), l = hyp(p.u, p.v - 2), k = Math.min(1, 13 / (l || 1)), to = at(p.u * k, 2 + (p.v - 2) * k), m = at(...MID); this.round(to.x, to.z, 4.6, 1.2); f.want = Math.atan2(to.x - f.x, to.z - f.z); yield .55; this.clip('atk2', { speed: 1.3 }); yield* this.jump(to.x, to.z, .65, 3.2); this.G.sound('slam', f.x, f.z, 1, .7); this.G.stage.quake(.7, f.x, f.z); this.hit(f.x, f.z, 4.6, 1.2, { knock: 12 }); this.dust(f.x, f.z, 3.4, 14, [.10, .08, .09], 1.2); yield 2.2; yield* this.jump(m.x, m.z, .8, 2.4); },
    *turn1(f) { yield* this.back9(f); this.clip('cast'); yield .9; yield* this.taken(); this.key.to = .8; this.key.swing = 1; yield .6; },
    *turn2(f) { yield* this.back9(f); this.clip('cast'); yield .9; yield* this.taken(); this.knock(2); this.key.v = 1.6; yield .8; },
    *back9(f) { const m = at(...MID); if (hyp(f.x - m.x, f.z - m.z) > 1) yield* this.jump(m.x, m.z, .7, 2); f.want = FACE; },
    /** There was still somebody holding the door. He goes and looks. */
    *pass(f, h) { const { G } = this; this.key.to = 0; yield* this.back9(f); yield* this.taken(); this.knock(3, 3); this.shot({ v: CHAIR, y: 2.4, zoom: 1.25, pitch: .56, sec: 6.5 }); yield 1.9; this.say('Oh, not now.'); f.want = FACE + Math.PI; yield 1.4; this.gate.to = .16; G.sound('throne_grind', at(0, 22).x, at(0, 22).z, 1, .6); yield .6; const p = at(3.4, CHAIR + 1.6); yield* this.jump(p.x, p.z, .9, 4); { let t = 0; this.lampsTo(0, .6); yield (dt) => { t += dt; f.y = -5 * clamp(t / 1) ** 2; f.body.u.uGone.value = clamp(t / 1.1); return t > 1.1; }; } G.stage.quake(.8, p.x, p.z); void h; },
  },
  halt() { this.lumps = []; },
};
ALPHA.play.boom9 = function (r, hole) { const { G, f } = this; G.sound('slam', f.x, f.z, 1, hole ? .6 : .8); G.stage.quake(.6, f.x, f.z); this.hit(f.x, f.z, r, 1, { hole, knock: 8 }); const n = hole ? 26 : 14; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, q = hole ? (r + hole) / 2 : r * .6; this.dust(f.x + Math.sin(a) * q, f.z + Math.cos(a) * q, 1, 2, [.10, .08, .09], 1); } };
