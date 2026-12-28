// Waysides: what happens in the open while the hero walks by, and what is to be done about it (docs/WAYSIDES.md). No card, no text one has to read: one sees it, walks into it or past it.
// This file is the ground they stand on: which one is where, who is lent for it, what a finger may touch, what a hero does about it by himself, what it pays, and that nothing stays behind. The idea of each is in wayscenes.js, its words and numbers in data/wayside.js.
// A wayside is a story told step by step: a function* that says yield whenever a moment may pass (w.wait, w.until, w.tell). It is given a Way: a small ground of its own whose first number goes to the right of the picture and whose second comes towards the eye.
import { WAYS, ECHOES } from '../data/wayside.js';
import { DEF } from '../live/folk.js';
import { Body } from '../game/body.js';
import { need, setsOf } from '../anim/motion.js';
import { CREATURES } from '../anim/creatures.js';
import { TRAITS } from './traits.js';
import { rouse } from './steps.js';
import { FOES } from '../data/foes.js';
import { cost } from '../game/trade.js';
import { xpUnit, xpFor } from '../data/scale.js';
import { makeItem } from '../data/items.js';
import { bring } from '../lands/bring.js';
import { U } from '../world/gen.js';
import { rng } from '../core/math.js';
import { Vector3 } from 'three';
import { M } from '../render/fx.js';

const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), D45 = Math.PI / 4, H2 = Math.SQRT1_2, SP = {}, AGAIN = 10, WORTH = 1.5, VP = new Vector3();
/** What a hero remembers of the road: how many places it has been, which wayside when, what is still to come of them, what he last said, who last fell with a name, how each ended. */
export const ways = (s) => { const Y = s.ways ||= {}; Y.n ||= 0; Y.seen ||= {}; Y.later ||= []; Y.said ||= []; Y.how ||= {}; return Y; };

/** What hands and backs do here and nowhere else: against a wall, under a cart, on a chair, over the rim of a well. In the language of live/folk.js. */
const round = (dur, a, b) => ({ dur, loop: true, full: true, fade: .25, keys: [[0, a], [dur / 2, { ...a, ...b }], [dur, a]] }), two = (a, f) => ({ aL: a, aR: a, fL: f, fR: f });
const SEAT = { root: [0, -.47, -.06], kL: [.05, 0, .40], kR: [.05, 0, .36], hips: [-4, 0, 0] };
export const ACTS = {
  prop: round(1.5, { chest: [16, 0, 0], head: [-14, 0, 0], root: [0, -.10, .02], kL: [.05, 0, .30], kR: [.05, 0, -.34], ...two([.30, .30, .91], [.02, .52, .85]) }, { chest: [20, 3, 0], root: [.01, -.13, .03] }),
  heave: round(1.3, { chest: [36, 0, 0], head: [-20, 0, 0], root: [0, -.32, -.10], kL: [.14, 0, .20], kR: [.14, 0, -.10], ...two([.22, -.84, .50], [-.02, -.30, .95]) }, { chest: [30, 0, 0], root: [0, -.25, -.08] }),
  shove: round(.9, { chest: [36, 4, 0], head: [-22, 0, 0], root: [0, -.16, .06], kL: [.05, 0, .36], kR: [.05, 0, -.40], ...two([.24, -.10, .97], [0, .16, .98]) }, { chest: [34, -5, 0], root: [0, -.13, .08], kL: [.05, 0, -.30], kR: [.05, .05, .34] }),
  seat: round(5, { root: [0, -.44, -.10], kL: [.04, 0, .42], kR: [.05, 0, .40], hips: [-4, 0, 0], chest: [8, 0, 0], head: [2, -8, 0], ...two([.16, -.86, .46], [-.20, .02, .98]) }, { chest: [12, 6, 0], head: [6, 14, 0] }),
  stoop: round(4, { chest: [46, 0, 0], spine: [12, 0, 0], head: [22, 0, 0], root: [0, -.06, -.06], ...two([.42, -.66, .62], [.10, -.60, .79]) }, { chest: [50, 4, 0], head: [28, 8, 0] }),
  haul: round(1.2, { chest: [26, 8, 0], head: [8, 0, 0], root: [0, -.10, .02], kL: [.05, 0, .30], kR: [.05, .06, -.30], ...two([.18, -.52, .83], [-.30, .10, .94]) }, { chest: [30, -8, 0], kL: [.05, .06, -.28], kR: [.05, 0, .32], root: [0, -.07, .04] }),
  carry: round(2, { chest: [14, 0, 0], head: [-6, 0, 0], ...two([.34, .50, .28], [.06, .80, -.50]) }, { chest: [15, 2, 0] }),
  aim: round(3, { chest: [2, 12, 0], aR: [.20, .10, .97], fR: [.05, .14, .99], aL: [.4, -.9, .1], fL: [-.3, -.5, .8] }, { chest: [2, 8, 0], aR: [.24, .16, .95] }),
  drum: round(.5, { chest: [14, 0, 0], aR: [.30, .20, .93], fR: [.10, .70, .70] }, { chest: [20, 6, 0], aR: [.24, .10, .97], fR: [.02, .05, .99] }),
  broom: round(1.25, { chest: [22, 24, 0], head: [6, -14, 0], root: [.02, -.05, 0], kL: [.06, 0, .20], kR: [.05, 0, -.16], aR: [.30, -.52, .80], fR: [-.34, -.10, .93], hR: [.18, .90, -.40], aL: [.16, -.84, .52], fL: [-.30, -.26, .92] }, { chest: [26, -26, 0], head: [6, 18, 0], root: [-.02, -.07, .02], aR: [.42, -.50, .76], fR: [-.02, -.14, .99], hR: [-.24, .90, -.36] }),
  row: { dur: 2.2, loop: true, full: true, fade: .3, keys: [[0, { root: [0, -.47, .02], kL: [.05, .13, .46], kR: [.05, .13, .46], chest: [36, 0, 0], head: [-20, 0, 0], ...two([.16, -.40, .90], [.02, -.10, .99]) }], [1.0, { root: [0, -.47, -.04], chest: [-14, 0, 0], head: [6, 0, 0], ...two([.40, -.84, -.36], [-.16, .02, .98]) }], [1.35, { chest: [-8, 0, 0], ...two([.38, -.88, -.28], [-.14, -.30, .94]) }], [2.2, { root: [0, -.47, .02], chest: [36, 0, 0], head: [-20, 0, 0], ...two([.16, -.40, .90], [.02, -.10, .99]) }]] },
  tow: { ...round(1.4, { chest: [24, 7, 0], head: [2, 0, 0], ...two([.26, -.86, .44], [-.38, .84, .38]) }, { chest: [28, -7, 0], head: [6, 0, 0] }), full: false },
  draw: { ...round(1.4, { chest: [20, 5, 0], head: [-6, 0, 0], ...two([.30, -.86, -.40], [.10, -.80, -.58]) }, { chest: [24, -5, 0] }), full: false },
  porter: { ...round(2.4, { chest: [22, 0, 0], head: [-10, 0, 0], ...two([.24, -.90, .34], [-.24, .52, .82]) }, { chest: [25, 3, 0] }), full: false },
  bound: round(3, { chest: [-6, 0, 0], head: [-16, 0, 0], root: [0, 0, .01], kL: [.02, 0, .02], kR: [.02, 0, .02], ...two([.10, -.94, -.32], [-.74, -.46, -.48]) }, { chest: [-4, 6, 3], head: [-12, 14, 0] }),
  offer: round(3.2, { chest: [4, 0, 0], head: [2, 0, 0], aR: [.40, -.56, .72], fR: [.16, .24, .96], aL: [.62, .34, .70], fL: [.60, .52, .60] }, { chest: [8, -6, 0], head: [6, -10, 0], aR: [.34, -.50, .80], fR: [.10, .34, .94], aL: [.62, .42, .66] }),
  torch: round(3.2, { chest: [2, -8, 0], head: [-2, 0, 0], aR: [.42, -.50, .76], fR: [.06, .56, .83], hR: [.10, .97, .20], aL: [.24, -.92, .30], fL: [-.40, -.36, .84] }, { chest: [6, 4, 0], head: [2, 8, 0], aR: [.40, -.40, .82] }),
  tray: round(3, { chest: [2, 0, 0], head: [-6, 0, 0], ...two([.18, -.80, .56], [-.14, .16, .98]) }, { chest: [5, 3, 0], head: [-2, 6, 0] }),
  // how the dead dine: one is asleep on his plate, one raises his glass, one has turned to whoever sits next to him, one eats
  nap: round(6, { ...SEAT, chest: [62, 0, 0], spine: [18, 0, 0], head: [6, 26, 10], ...two([.66, -.26, .70], [-.74, -.10, .66]) }, { chest: [60, 0, 0], head: [6, 27, 10] }),
  toast: round(3.6, { ...SEAT, chest: [-12, 6, 0], head: [-14, 0, 0], aR: [.40, .28, .87], fR: [-.02, .84, .54], aL: [.30, -.78, .54], fL: [-.30, -.10, .95] }, { chest: [-16, 3, 0], head: [-22, 6, 0], aR: [.42, .42, .80] }),
  gossip: round(4.4, { ...SEAT, chest: [22, 26, 0], head: [2, 30, 10], aR: [.36, -.66, .66], fR: [-.40, .84, .36], aL: [.24, -.70, .68], fL: [-.60, -.02, .80] }, { chest: [26, 22, 0], head: [10, 34, 4] }),
  gorge: round(1.7, { ...SEAT, chest: [30, 0, 0], head: [16, 0, 0], aR: [.30, -.68, .66], fR: [-.36, .16, .92], aL: [.30, -.68, .66], fL: [-.30, -.12, .94] }, { chest: [36, 5, 0], head: [4, 0, 0], aR: [.40, -.52, .74], fR: [-.60, .72, .34] }),
  mess: round(3, { ...SEAT, chest: [22, 0, 0], head: [10, 0, 0], aR: [.26, -.74, .62], fR: [-.42, .08, .90], aL: [.24, -.76, .60], fL: [-.44, .10, .89] }, { chest: [26, 5, 0], head: [16, 8, 0], aR: [.34, -.56, .76], fR: [-.50, .62, .60] }),
  proud: round(4, { chest: [2, 0, 0], head: [-4, 6, 0], kL: [.05, 0, .06], kR: [.05, 0, -.04], aR: [.72, -.68, .14], fR: [.40, -.10, .91], aL: [.42, -.86, -.10], fL: [-.72, -.20, .66] }, { chest: [6, 5, 0], head: [2, -8, 0] }),
  kick: { dur: .5, loop: true, full: true, fade: .08, keys: [[0, { chest: [30, 0, 0], head: [-10, 0, 0], root: [0, -.16, 0], kL: [.10, 0, .10], kR: [.10, .30, -.10], ...two([.40, -.80, -.30], [.10, -.60, .70]) }], [.14, { chest: [2, 0, 0], root: [0, -.12, 0], kR: [.10, .62, .78] }], [.5, { chest: [20, 0, 0], kR: [.10, .20, .20] }]] },
  hang: round(3.4, { head: [30, 0, 24], chest: [-2, 0, 0], aL: [.12, -.99, 0], aR: [.12, -.99, 0], fL: [.02, -.99, .10], fR: [.02, -.99, .10], kL: [.02, 0, .06], kR: [.02, 0, .03] }, { head: [32, 6, 26] }),
};

/** Somebody who is lent for it: one of the people, or one of the dead who is nobody's enemy yet. */
export class Soul {
  constructor(w, model, at, o = {}) { this.w = w; this.G = w.G; this.model = model; this.o = o; this.name = o.name || ''; this.x = at.x; this.z = at.z; this.y = o.y || 0; this.yaw = this.hy = at.yaw ?? D45; this.vx = this.vz = 0; this.act = o.act || 'stand'; this.n = w.L.no++; this.to = null; this.there = true; this.scale = o.size || (o.kind && FOES[o.kind]?.tall) || 1; this.set = !!o.set; if (o.lies !== undefined) this.lies = o.lies; }
  async dress() {
    const G = this.G, W = G.wardrobe, k = this.o.kind; await W.fetch(this.o.tool ? [this.model, this.o.tool[0]] : [this.model]); const tool = this.o.tool, def = tool ? { ...DEF(this.n, true, this.model), ...(tool[2] ? { left: 'both', grip2: tool[2] } : {}) } : !this.o.man && CREATURES[this.model] || DEF(this.n, undefined, this.model); if (def !== CREATURES[this.model]) await need(setsOf(def)); if (this.gone || !W.has(this.model)) return this;
    // a soldier who eats his lunch has a man's gestures, not a soldier's: he gets a body of his own, so that no foe is ever handed one that can only sit
    this.own = !!tool || (def !== CREATURES[this.model] && !/^folk_|^npc_/.test(this.model)); const lod = Math.min(2, G.stage.Q.lod + (k ? 1 : 0)), b = this.body = this.own ? new Body(this.model, W.ready[this.model], def, { lod }) : W.take(this.model, def, k ? {} : { lod }); if (this.own) { G.stage.S.add(b.root); W.out.add(b); } if (tool && W.ready[tool[0]]) b.hold({ R: { model: W.ready[tool[0]], scale: tool[1] || 1 } });      // [what, how big, how far below the right hand the left one holds it too]
    const s = b.st; s.x = this.x; s.z = this.z; s.y = this.y; s.yaw = this.yaw; s.scale = this.scale; s.vx = s.vz = 0; s.pitch = s.roll = 0; s.still = false; s.look = null; b.u.uRimK.value = 1.6; b.u.uGone.value = 0; if (this.o.tint) b.u.uTint.value.setRGB(...this.o.tint); if (this.o.blood) b.u.uBlood.value = this.o.blood; for (const n in ACTS) b.rig?.learn(n, ACTS[n]); this.turnTo(this.act); return this;
  }
  /** What the hands do from now on: a pose of live/folk.js, a gesture of plain people (sit, bow, dance, sweep, wave, drink), one of ACTS, a clip of its own; 'stand' ends it. */
  turnTo(a, o = {}) { this.act = a; const R = this.body?.rig; if (!R) return this; if (a === 'stand' || !R.clips[a]) { R.stop(.35); return this; } if (!R.playing(a) || o.anew) R.play(a, { fade: .3, speed: rnd(.94, 1.06), at: R.clips[a].loop ? Math.random() * R.clips[a].dur : 0, ...o }); return this; }
  /** Walks there. there: they have arrived. o: yaw, how they stand then; free, nothing is in their way; r, how near will do. */
  go(p, v = 1.5, o = {}) { this.to = { yaw: p.yaw, ...o, x: p.x, z: p.z, v }; this.there = false; if (this.body?.rig && !o.act) { this.act = 'stand'; this.body.rig.stop(.3); } return this; }
  stop() { this.to = null; this.there = true; return this; }
  put(p) { this.x = p.x; this.z = p.z; if (p.yaw !== undefined) this.yaw = this.hy = p.yaw; return this; }
  /** Goes where something takes it: q is where, and the feet walk at just that pace. */
  led(q, dt) { if (dt > 0) { const k = Math.min(1, dt * 8); this.lx = (this.lx || 0) + ((q.x - this.x) / dt - (this.lx || 0)) * k; this.lz = (this.lz || 0) + ((q.z - this.z) / dt - (this.lz || 0)) * k; } this.x = q.x; this.z = q.z; if (q.yaw !== undefined) this.hy = q.yaw; this.pace = true; return this; }
  update(dt) {
    const b = this.body, G = this.G, h = G.hero; if (!b) return; const s = b.st, dx = h.x - this.x, dz = h.z - this.z, d = hyp(dx, dz) || .01, g = this.to; let vx = 0, vz = 0, face = this.faces ? Math.atan2(this.faces.x - this.x, this.faces.z - this.z) : this.hy;
    if (this.hangs) { this.swing = (this.swing || 0) + dt; s.pitch = Math.sin(this.swing * 1.7) * .10; s.roll = Math.sin(this.swing * 1.1) * .07; }
    else if (this.lies !== undefined) { s.pitch = -1.5 * this.lies; }
    else if (g) { const X = g.x - this.x, Z = g.z - this.z, l = hyp(X, Z); if (l < (g.r || .22)) { this.to = null; this.there = true; if (g.yaw !== undefined) this.hy = g.yaw; } else { let ux = X / l, uz = Z / l; if (!g.free && !G.nav.clear(this.x, this.z, g.x, g.z)) { g.f ||= G.nav.field(g.x, g.z, null, 40); const o = this.dn ||= { x: 0, z: 0 }; G.nav.down(g.f, this.x, this.z, o); if (o.x || o.z) { ux = o.x; uz = o.z; } } const v = Math.min(g.v, .5 + l * 2.4); vx = ux * v; vz = uz * v; } }
    else if (d < .95 && !this.set && !this.w.L.shy) { vx = -dx / d * 1.6 + dz / d * .5; vz = -dz / d * 1.6 - dx / d * .5; }
    const e = 1 - Math.exp(-8 * dt); this.vx += (vx - this.vx) * e; this.vz += (vz - this.vz) * e; const sp = hyp(this.vx, this.vz); if (sp > .04) { if (g?.free || this.free) { this.x += this.vx * dt; this.z += this.vz * dt; } else G.nav.move(this, this.vx * dt, this.vz * dt); } if (sp > .35 && !this.back) face = Math.atan2(this.vx, this.vz);
    this.yaw += wrap(face - this.yaw) * (1 - Math.exp(-6 * dt)); s.look = d < 6.5 && !h.dead && !this.blind && !/kneel|pray|stoop|die|hang|nap|row|broom/.test(this.act) ? Math.atan2(dx, dz) : null; s.x = this.x; s.z = this.z; s.y = this.y; s.yaw = this.yaw; s.scale = this.scale; const m = this.set ? 0 : 1; s.vx = this.vx * m; s.vz = this.vz * m; if (this.pace) { this.pace = false; if (hyp(this.lx, this.lz) > .08) { s.vx = this.lx; s.vz = this.lz; } }
    if (this.fade) { b.u.uGone.value = Math.min(1, b.u.uGone.value + dt / this.fade); if (b.u.uGone.value >= 1) return this.clear(); } b.update(dt);
  }
  /** Goes out like a thing that was never there. */
  vanish(sec = .8) { this.fade = sec; return this; }
  /** Comes apart, without ever having been an enemy. */
  burst(k = 1, dx = rnd(-.6, .6), dz = rnd(-.6, .6)) { const b = this.body, G = this.G, { x, z } = this; if (!b) return; this.gone = true; this.body = null; b.u.uBlood.value = .9; G.vfx.gore(x, 1, z, dx, dz, k); G.gibs.meat(x, 1, z, 6 * k, dx, dz, 1.1); G.sound('gib', x, z, .8); b.u.uTint.value.setRGB(0, 0, 0); b.st.pitch = b.st.roll = 0; G.gibs.burst(b, dx, dz, 1, 255, () => this.give(b)); }
  /** From now on it is one of the enemy, on the same spot, in the same skin. */
  wake(o = {}) { const G = this.G, k = o.kind || this.o.kind, { x, z, yaw } = this; if (this.gone || !FOES[k] || !G.wardrobe.has(k)) return null; this.clear(); const f = G.spawn(k, x, z, G.lvl + 1, { asleep: false, pack: this.w, ...o }); f.asleep = false; f.yaw = yaw; f.busy = .35 + Math.random() * .4; if (o.name) f.name = o.name; G.fx.p.burst(x, .4, z, { n: 6, up: 1, v: [.3, 1.2], s: [.2, .4], s1: .7, c: [.12, .10, .08], a: .4, life: .7, t: [1, 2, 3], add: 0 }); this.w.foes.push(f); return f; }
  give(b) { const W = this.G.wardrobe; b.u.uTint.value.setRGB(0, 0, 0); b.u.uGone.value = 0; b.st.pitch = b.st.roll = 0; b.st.y = 0; b.root.visible = true; b.rig?.stop(.001); if (this.own) { W.out.delete(b); b.root.removeFromParent(); b.dispose(); } else W.give(b); }
  clear() { this.gone = true; const b = this.body; this.body = null; if (b) this.give(b); }
}
/** A thing that stands there: moved by whoever tells the story, simply by its x, y, z, yaw, tilt (about its own x) and roll. */
export class Piece {
  constructor(w, model, at, o = {}) { this.w = w; this.G = w.G; this.m = model; this.x = at.x; this.z = at.z; this.y = o.y || 0; this.yaw = at.yaw ?? D45; this.s = o.s || 1; this.tilt = o.tilt || 0; this.roll = o.roll || 0; this.tint = o.tint; this.name = o.name || ''; this.hidden = !!o.hidden; this.long = o.long || 1; }
  async dress() { const W = this.G.wardrobe; await W.fetch([this.m]); if (this.gone) return this; const o = this.mesh = this.G.prop(this.m); if (!o) return this; o.visible = !this.hidden; o.rotation.order = 'YXZ'; const u = o.material.userData.u; if (u) { u.uTint?.value.setRGB(...(this.tint || [0, 0, 0])); if (u.uGone) u.uGone.value = 0; } this.update(); return this; }
  /** On somebody: it goes where that bone goes. [x, y, z]: from there, to its left, up, forwards. */
  wear() { const { u, bone, d } = this.on, b = u?.body; if (!b || u.gone || (u.dead && u.t > 1)) { this.off = true; return; } this.off = false; if (bone === 'hands') { b.at('handL', VP); const { x, y, z } = VP; b.at('handR', VP); VP.set((VP.x + x) / 2, (VP.y + y) / 2, (VP.z + z) / 2); } else b.at(bone, VP); const c = Math.cos(u.yaw), s = Math.sin(u.yaw); this.x = VP.x + d[0] * c + d[2] * s; this.y = VP.y + d[1]; this.z = VP.z - d[0] * s + d[2] * c; this.yaw = u.yaw + (this.on.yaw || 0); }
  update() { const o = this.mesh; if (!o) return; if (this.on) this.wear(); o.visible = !this.hidden && !this.off; o.position.set(this.x, this.y, this.z); o.rotation.set(this.tilt, this.yaw, this.roll); o.scale.set(this.s, this.s, this.s * this.long); }
  put(p, y) { this.x = p.x; this.z = p.z; if (p.yaw !== undefined) this.yaw = p.yaw; if (y !== undefined) this.y = y; return this; }
  /** A point of it, on the ground: lx to its left, lz before it. yaw: which way whoever stands there looks, in degrees from where it looks. */
  at(lx, lz, yaw = 0) { const s = Math.sin(this.yaw) * this.s, c = Math.cos(this.yaw) * this.s; return { x: this.x + lx * c + lz * s, z: this.z - lx * s + lz * c, yaw: this.yaw + yaw * Math.PI / 180 }; }
  /** From one point to another, as long as that is: a rope, a trace, a chain. Its own length is a metre along z. */
  span(a, b) { const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = hyp(x, y, z) || .01; this.x = a.x; this.y = a.y; this.z = a.z; this.yaw = Math.atan2(x, z); this.tilt = -Math.asin(y / l); this.long = l; return this; }
  clear() { const o = this.mesh; this.gone = true; if (o) { o.material.userData.u?.uTint?.value.setRGB(0, 0, 0); this.G.unprop(this.m, o); this.mesh = null; } }
}

/** One wayside on its ground. */
export class Way {
  constructor(L, id, data, scene, at) { this.L = L; this.G = L.G; this.id = id; this.data = data; this.scene = scene; Object.assign(this, { x: at.x, z: at.z, R: at.R, room: at.room }); this.state = 'laid'; this.most = data.most || 140; this.empty(); }
  empty() { this.souls = []; this.things = []; this.lights = []; this.fires = []; this.marks = []; this.touch = []; this.foes = []; this.walls = []; this.blocked = []; this.named9 = []; this.wait9 = []; this.t = 0; this.spent = 0; this.on = false; this.how = null; this.goal = null; this.spoke = {}; this.kill = this.struck = this.tick = this.bye = null; this.free = false; this.eye = 1; }
  // ---- where
  /** A place on this ground: dx to the right of the picture, dz towards the eye. yaw in degrees: 0 looks at us, 90 to the right. */
  p(dx, dz, yaw = 0) { return { x: this.x + (dx + dz) * H2, z: this.z + (dz - dx) * H2, yaw: D45 + yaw * Math.PI / 180 }; }
  /** Where somebody is on it: [dx, dz]. */
  at(u) { const x = u.x - this.x, z = u.z - this.z; return [(x - z) * H2, (x + z) * H2]; }
  get hero() { return this.G.hero; }
  far(u = this.hero) { return hyp(u.x - this.x, u.z - this.z); }
  near(r = 6, u = this.hero) { return !u.dead && this.far(u) < r; }
  /** Nobody who means harm is close. */
  get calm() { return this.L.calm; }
  /** The player has the hero in hand. */
  get byHand() { const h = this.hero; return h.manual > 0 || !h.save.auto; }
  // ---- who and what
  /** Where: two numbers, or a point somebody else gave. */
  spot(dx, dz, o) { return typeof dx === 'number' ? [this.p(dx, dz, o?.yaw), o || {}] : [dx, dz || {}]; }
  soul(model, dx, dz, q) { const [at, o] = this.spot(dx, dz, q), s = new Soul(this, model, at, o); this.souls.push(s); this.wait9.push(s.dress().catch((e) => console.warn(this.id, model, e.message))); return s; }
  /** One of the people of this wayside, by the name its words know them by. */
  who(k, dx, dz, q) { const P = this.data.who[k], [at, o] = this.spot(dx, dz, q), s = this.soul(P.model, at, { ...P, ...o }); s.id = k; return s; }
  /** One of the dead of this land, or of another, who is nobody's enemy yet. */
  dead(kind, dx, dz, q) { const [at, o] = this.spot(dx, dz, q); return this.soul(FOES[kind]?.model || kind, at, { kind, ...o }); }
  thing(model, dx, dz, q) { const [at, o] = this.spot(dx, dz, q), t = new Piece(this, model, at, o); this.things.push(t); this.wait9.push(t.dress().catch((e) => console.warn(this.id, model, e.message))); return t; }
  /** A thing that somebody wears, or has in his hand. */
  worn(model, u, bone, d = [0, 0, 0], o = {}) { const t = this.thing(model, u, o); t.on = { u, bone, d, yaw: (o.yaw || 0) * Math.PI / 180 }; return t; }
  /** Everybody has a body, every thing stands. */
  *ready() { let ok = false; Promise.allSettled(this.wait9).then(() => { ok = true; }); yield* this.until(() => ok, 9); }
  drop(o) { for (const L of [this.souls, this.things]) { const i = L.indexOf(o); if (i >= 0) L.splice(i, 1); } o.clear(); }
  light(dx, dz, y = 1.6, c = [1, .66, .32], p = 22, r = 8, o = {}) { const q = this.p(dx, dz), l = this.G.stage.lights.add({ x: q.x, z: q.z, y, c, p, r, flick: .2, halo: .08, ...o }); this.lights.push(l); return l; }
  dark(l) { this.G.stage.lights.remove(l); const i = this.lights.indexOf(l); if (i >= 0) this.lights.splice(i, 1); }
  /** A real flame, at a height, on a point or on somebody. */
  fire(at, y, s = 1, light = true) { const f = { at, y, s, e: 0, l: light ? this.G.stage.lights.add({ x: at.x, z: at.z, y: y + .3, c: [1, .60, .26], p: 24 * s, r: 7.5 * Math.sqrt(s), flick: .28, halo: .3 }) : null }; this.fires.push(f); return f; }
  douse(f) { const i = this.fires.indexOf(f); if (i >= 0) this.fires.splice(i, 1); if (f?.l) this.G.stage.lights.remove(f.l); }
  mark(o) { const m = this.G.fx.m.add({ life: 0, ...o }); this.marks.push(m); return m; }
  unmark(m) { if (!m) return; this.G.fx.m.remove(m); const i = this.marks.indexOf(m); if (i >= 0) this.marks.splice(i, 1); }
  /** Something one cannot walk through while it stands there. */
  block(at, r) { const N = this.G.nav, c = Array.isArray(at) ? this.p(...at) : at, q = new Map(); for (let a = -r; a <= r; a += .25) for (let b = -r; b <= r; b += .25) if (hyp(a, b) <= r) { const i = N.i(c.x + a, c.z + b); if (i >= 0 && N.g[i]) { q.set(i, N.g[i]); N.g[i] = 0; } }
    /* what stands here must not shut a passage: whatever can still be walked round it has to be reached from the way in, or it stands there and is walked through */ const F = N.field(this.G.A.start.x, this.G.A.start.z); for (const i of q.keys()) if ([1, -1, N.w, -N.w].some((k) => N.g[i + k] && F[i + k] > 1e8)) { for (const [j, v] of q) N.g[j] = v; q.clear(); break; }
    this.blocked.push(q); this.G.goal = null; return q; }
  unblock(q) { const k = this.blocked.indexOf(q); if (k < 0) return; const N = this.G.nav; for (const [i, v] of q) N.g[i] = v; this.blocked.splice(k, 1); this.G.goal = null; }
  /** Something that moves and pushes whoever stands in its way a little to the side. r: a number, or what gives one (0: not now). */
  solid(at, r) { const s = { at, r }; this.walls.push(s); return s; }
  // ---- what a hand may do
  /** Here something can be done (alt: it leads to the other end; the test goes there on request): a golden ring lies under it. By hand one walks onto it or taps it; auto-play only goes where want() says. */
  can(at, what, o = {}) { const t = { at, what, r: o.r || 1.35, y: o.y ?? (at.body ? 1.3 : .7), far: o.far, get alt() { return typeof o.alt === 'function' ? o.alt() : o.alt; }, ring: o.ring === false ? null : this.mark({ type: M.select, x: at.x, z: at.z, r: o.size || 1.1, c: [1.5, 1.05, .45], a: .5 }) }; this.touch.push(t); return t; }
  cannot(t) { if (!t) return; const i = this.touch.indexOf(t); if (i >= 0) this.touch.splice(i, 1); if (t.ring) this.unmark(t.ring); }
  done() { for (const t of this.touch.slice()) this.cannot(t); this.goal = null; }
  /** Where the hero goes for it by himself, and what he does there. o: r how near, stay (he does it as long as he is there), face, whom he looks at. */
  want(at, what, o = {}) { this.goal = { at, what, r: 1.15, ...o }; return this.goal; }
  /** The same for both: the ring, and the sensible thing. */
  both(at, what, o = {}) { const f = () => { if (this.touch.includes(t)) what(); }, t = this.can(at, f, o); this.want(at, f, o); return t; }
  /** It is no longer something one walks past. */
  join() { if (!this.on && !this.how) { this.on = true; const Y = ways(this.hero.save); Y.met = (Y.met || 0) + 1; } return this; }
  /** Both hands on something, for this moment. false: he has let go, by hand, or because he is dead. */
  hold(act, yaw, safe = 0) { const h = this.hero, I = this.G.input; if (h.dead || h.form || (this.held && (I.mx || I.mz || I.to))) { this.let(); return false; } const R = h.body?.rig; if (R && ACTS[act]) { if (!R.clips[act]) R.learn(act, ACTS[act]); if (!R.playing(act)) R.play(act, { fade: .2 }); } if (!this.held) I.to = null; h.stun = Math.max(h.stun, .1); h.vx = h.vz = 0; if (safe) h.safe = Math.max(h.safe, safe); if (yaw !== undefined) h.yaw += wrap(yaw - h.yaw) * .2; this.held = act; return true; }
  let() { const R = this.hero.body?.rig; if (this.held && R?.playing(this.held)) R.stop(.2); this.held = null; }
  // ---- words
  /** Over the head, as soon as Velscour is quiet. The line is in the data: w.say(man, 'ask'). */
  say(p, k) { const s = this.data.say?.[k] || k; if (!p || p.gone) return this; this.L.words.push({ p: p === this.hero ? this.L.you : p, s, t: 6, w: this }); return this; }
  /** The same, and time to read it. */
  *tell(p, k) { this.say(p, k); yield* this.wait(.9 + (this.data.say?.[k] || k).length * .040); }
  // ---- time
  *wait(sec) { let t = 0; while (t < sec) t += (yield) || 0; }
  /** Until it is so; no longer than max seconds. true: it is so. */
  *until(f, max = 1e9) { let t = 0; while (!f()) { t += (yield) || 0; if (t > max) return false; } return true; }
  /** Something goes from 0 to 1 in so many seconds. */
  *over(sec, f) { let t = 0; while (t < sec) { t = Math.min(sec, t + ((yield) || 0)); f(t / sec); } }
  // ---- the enemy
  /** Who lives here and can be sent. */
  get locals() { const G = this.G, K = G.folk.filter((k) => FOES[k] && !FOES[k].boss && !FOES[k].rooted && !FOES[k].sly && k !== G.place.guardian && G.wardrobe.has(k)), L = K.filter((k) => !FOES[k].heavy); return L.length ? L : K; }
  /** Somebody of this land who can stand in a queue: on two legs, no bigger than a door. */
  get folk() { const L = this.locals.filter((k) => (FOES[k].tall || 1) < 1.35 && CREATURES[k] && !CREATURES[k].quad); return L.length ? L : this.locals; }
  /** n of them, out of the ground some steps away. o: at [dx, dz]; from, the side they come from (degrees, 0 from the eye, 90 from the right); r, how far; kinds. */
  come(n, o = {}) {
    const G = this.G, K = (o.kinds || this.locals).filter((k) => G.wardrobe.has(k)), out = [], c = o.at ? this.p(...o.at) : this, r = o.r || Math.max(4, this.R + 1.5); if (!K.length) return out; const kind = K[(Math.random() * K.length) | 0];
    for (let i = 0; i < n && G.foes.length < G.stage.Q.foes; i++) { const a = o.from === undefined ? Math.random() * 6.283 : D45 + o.from * Math.PI / 180 + rnd(-.45, .45), p = G.nav.free(c.x + Math.sin(a) * r * rnd(.8, 1.1), c.z + Math.cos(a) * r * rnd(.8, 1.1), 4); if (!p || (G.A.reach && G.A.reach[G.nav.i(p.x, p.z)] > 1e8)) continue; out.push(...rouse({ G }, i % 3 === 2 ? K[(Math.random() * K.length) | 0] : kind, p.x, p.z, .3, { pack: this })); }
    this.foes.push(...out); return out;
  }
  /** Somebody with a name and a rule of their own (traits.js). */
  named(kind, name, trait, at, o = {}) { const G = this.G; if (!G.wardrobe.has(kind) || !FOES[kind]) kind = this.locals[0] || kind; const p = G.nav.free(at.x, at.z, 5) || at, f = G.spawn(kind, p.x, p.z, G.lvl + 2, { champion: true, pack: this, asleep: false }), k = o.size || 1.15; f.asleep = false; f.name = name; f.scale *= k; f.r *= k ** .5; f.w = {}; if (o.with) f.w.with = o.with; f.face(this.hero.x, this.hero.z); const R = TRAITS[trait]; R?.born?.(f, G, f.w); this.named9.push({ f, R }); this.foes.push(f); G.audio?.voice?.(f.F.voice || 'husk', 'roar', f.x - this.hero.x, f.z - this.hero.z, f.scale); return f; }
  /** So many of a kind, at a point. */
  send(kind, n, at, r = 1.4) { const L = rouse({ G: this.G }, kind + ':' + n, at.x, at.z, r, { pack: this }); this.foes.push(...L); return L; }
  left(L = this.foes) { let n = 0; for (const f of L) if (f && !f.dead) n++; return n; }
  /** Until they lie. false: that took too long. */
  *beaten(L = this.foes, max = 45) { return yield* this.until(() => !this.left(L), max); }
  // ---- what comes of it
  /** Gold on the floor and learning in the head: a share of what one place brings on paper; WORTH makes of it what whole walks were measured to bring. */
  pay(share, at = this.hero) { if (!share) return this; const G = this.G, h = this.hero, l = G.lvl, gold = cost(l, share * WORTH) * (h.o?.gold || 1), n = share > .1 ? 4 : 2, q = { x: at.x, z: at.z }; for (let i = 0; i < n; i++) G.after(i * .09, () => { if (!this.L.gone) G.loot.drop(q.x, q.z, { gold: Math.max(1, Math.round(gold / n * rnd(.8, 1.2))) }); }); h.gain(Math.min(3000 * xpUnit(l), 1.5 * xpFor(l)) * share * WORTH); this.L.paid = (this.L.paid || 0) + share; G.sound('coin', q.x, q.z, .8); return this; }
  gift(at = this.hero, min = 2, o = {}) { const G = this.G, it = makeItem(G.rnd, { cls: this.hero.save.cls, lvl: G.lvl, find: G.loot.find, min, ...o }); G.loot.drop(at.x, at.z, it); return it; }
  /** So it ended, and is paid for (data: pay). s: what the hero has to say about it; a well may remember. */
  end(how, s) { if (this.how) return this; this.how = how; this.done(); this.let(); this.pay(this.data.pay?.[how]); const Y = ways(this.hero.save); Y.how[this.id] = how; if (s) this.word(s); this.L.save(); return this; }
  /** What the hero says over his own head, once and shortly. The well keeps it. */
  word(k) { const Y = ways(this.hero.save), s = this.data.say?.[k] || k; this.say(this.hero, k); Y.said = [...Y.said, [Y.n, s]].slice(-6); return this; }
  /** Something comes of it, so many places on. */
  later(id, after = 2, d = 0) { const Y = ways(this.hero.save); Y.later = [...Y.later.filter((q) => q.id !== id), { id, n: Y.n + after, d }].slice(-6); this.L.save(); return this; }
  // ---- its own time
  arm() { if (this.state !== 'laid') return; this.state = 'coming'; const D = this.data, G = this.G, W = G.wardrobe; (async () => { if (D.kit) await bring(D.kit).catch(() => {}); await W.fetch([...new Set([...(D.models || []), ...(D.foes || []), ...Object.values(D.who || {}).map((q) => q.model)])]); for (const k of D.foes || []) if (FOES[k]?.brings) await W.fetch(FOES[k].brings); if (!this.L.gone && this.state === 'coming') this.state = 'ready'; })().catch((e) => { console.warn(this.id, e.message); this.state = 'none'; }); }
  begin() { this.empty(); this.state = 'set'; this.gen = this.scene(this, this.L.r); this.step(0); }
  step(dt) { try { if (this.gen.next(dt).done) this.close(); } catch (e) { console.error('wayside ' + this.id + ': ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')); this.close(); } }
  /** The story is told: what it left stays until the hero is far away. */
  close() { if (this.state !== 'set') return; if (this.on && !this.how) this.end('late'); this.done(); this.let(); this.state = 'over'; }
  update(dt) {
    const G = this.G, h = G.hero, d = this.far(), S = this.state; if (S === 'gone' || S === 'none' || S === 'coming') return; if (S === 'laid') { if (d < 62) this.arm(); return; } if (S === 'ready') { if (d < 40 && !this.hush && !(G.boss && !G.boss.dead)) this.begin(); return; }
    this.t += dt; if (this.on && !this.how) this.spent += dt; if (d < 28 || this.t < 2) for (const s of this.souls.slice()) { if (s.gone) this.souls.splice(this.souls.indexOf(s), 1); else s.update(dt); }
    for (const f of this.fires) { if (f.l) { f.l.x = f.at.x; f.l.z = f.at.z; f.l.y = (f.at.y || 0) + f.y + .3; } if ((f.e -= dt) < 0 && d < 26) { f.e = .06; G.fx.p.one({ x: f.at.x + rnd(-.07, .07) * f.s, y: (f.at.y || 0) + f.y, z: f.at.z + rnd(-.07, .07) * f.s, vy: rnd(.5, 1.2) * f.s, s: rnd(.13, .24) * f.s, s1: .02, c: [2.6, 1.1, .3], a: .8, life: rnd(.3, .6), t: 21 + (Math.random() * 4 | 0) }); } }
    for (const q of this.named9) if (!q.f.dead && !q.f.asleep) q.R?.tick?.(q.f, dt, G, q.f.w); for (const t of this.touch) if (t.ring) { t.ring.x = t.at.x; t.ring.z = t.at.z; } for (const s of this.walls) this.press(s, dt);
    if (this.state === 'set') { this.tick?.(dt); this.step(dt); if (this.spent > this.most) { this.end('late'); this.close(); } } for (const t of this.things) t.update();
    if (this.state === 'over') { if (d > 46) for (const s of this.souls.splice(0)) s.clear(); } else if (this.state === 'set' && d > 52) { const was = this.on; this.clear(); this.state = was ? 'gone' : 'laid'; return; }
    if (this.byHand && !this.L.shy && (this.on || !this.hush) && this.state === 'set' && !h.dead && !this.held) for (const t of this.touch.slice()) if (hyp(t.at.x - h.x, t.at.z - h.z) < t.r) { if (t.left && t.left > G.t) continue; t.left = G.t + .8; t.what(true); break; }
  }
  press(s, dt) { const G = this.G, r = typeof s.r === 'function' ? s.r() : s.r; if (!r) return; for (const u of [G.hero, ...G.foes]) { if (u.dead || u.aboard) continue; const dx = u.x - s.at.x, dz = u.z - s.at.z, d = hyp(dx, dz) || .01, m = r + u.r * .8; if (d < m) { const k = Math.min(m - d, 5 * dt); G.nav.move(u, (dx / d + dz / d * .6) * k, (dz / d - dx / d * .6) * k); } } }
  clear() { const b = this.bye; this.let(); for (const s of this.souls) s.clear(); for (const t of this.things) t.clear(); const L = this.G.stage.lights; for (const l of this.lights) L.remove(l); for (const f of this.fires) if (f.l) L.remove(f.l); for (const m of this.marks) this.G.fx.m.remove(m, .01); for (const q of this.blocked.slice()) this.unblock(q); this.gen?.return?.(); this.empty(); this.state = 'gone'; b?.(); }
}

export class Waysides {
  constructor(G) { this.G = G; this.all = []; this.words = []; this.no = 40; this.calm = true; this.you = { get x() { return G.hero.x; }, get z() { return G.hero.z; }, act: 1, name: '' }; }
  get s() { return this.G.hero.save; }
  save() { clearTimeout(this.saveT); this.saveT = setTimeout(() => { if (!this.gone) this.G.hud?.app?.keep?.(); }, 300); }
  /** Chooses and lays them out, once the quests have put down what is theirs. only: these and no others (?way=). */
  async begin(only) {
    const G = this.G; this.guest = this.s; const Y = ways(this.s); Y.n++; for (let i = 0; i < 60 && G.quests && !G.quests.ready && !this.gone; i++) await new Promise((ok) => setTimeout(ok, 80)); const { SCENES } = await import('./wayscenes.js'); if (this.gone) return this; const r = this.r = rng((G.seed ^ 0x57a7) + 1), used = G.quests?.used || [], due = only ? null : Y.later.find((q) => q.n <= Y.n && ECHOES[q.id] && SCENES[q.id]);
    let L = only ? [].concat(only) : this.choose(r, Y, r.chance(.42) ? 2 : 1); if (due) { Y.later.splice(Y.later.indexOf(due), 1); L = [due.id, ...L.slice(0, 1)]; }
    for (const id of L) { const D = WAYS[id] || ECHOES[id], at = D && SCENES[id] && this.place(r, D.need || 4.4, used); if (!at) continue; for (const q of [[0, 0], [2.6, 0], [-2.6, 0], [0, 2.6], [0, -2.6]]) used.push({ x: at.x + q[0], z: at.z + q[1], room: at.room }); this.sweep(at); const w = new Way(this, id, D, SCENES[id], at); w.d = due?.id === id ? due.d : 0; this.all.push(w); if (WAYS[id]) Y.seen[id] = Y.n; } this.ready = true; this.save(); return this;
  }
  /** Not the same one within ten places, nor one that is like it (data: like), one family after another, and what has been longest away first. */
  choose(r, Y, n) { const out = [], id9 = this.G.place.id, ok = Object.keys(WAYS).filter((id) => Y.n - (Y.seen[id] ?? -99) >= AGAIN && !(WAYS[id].not || []).includes(id9) && !(WAYS[id].like && Y.n - (Y.seen[WAYS[id].like] ?? -99) < AGAIN) && (WAYS[id].from || 1) <= this.G.lvl); for (let i = 0; i < n; i++) { const L = ok.filter((id) => !out.some((o) => o === id || WAYS[o].fam === WAYS[id].fam || (WAYS[o].big && WAYS[id].big) || WAYS[o].like === id || WAYS[id].like === o)); if (!L.length) break; out.push(r.weighted(L, (id) => (WAYS[id].big ? .6 : 1) * (Y.seen[id] ? .5 : 1.5))); } return out; }
  /** The freest place of a side room or a bend; never the first room nor the last. */
  place(r, wide, used) {
    const G = this.G, A = G.A, N = G.nav, turns = (q) => { const L = q.links.filter((o) => o.role !== 'side'); if (L.length < 2) return true; const [a, b] = L, u = [a.cx - q.cx, a.cz - q.cz], v = [b.cx - q.cx, b.cz - q.cz]; return (u[0] * v[0] + u[1] * v[1]) / (hyp(...u) * hyp(...v) || 1) > -.6; }, rank = (q) => (q.role === 'side' ? 0 : turns(q) ? 1 : 2), ok = (x, z) => N.ok(x, z) && !(A.reach && A.reach[N.i(x, z)] > 1e8), free = (x, z) => { let k = 0; for (; k < wide + 1; k += .5) for (let a = 0; a < 12; a++) if (!ok(x + Math.cos(a * .5236) * k, z + Math.sin(a * .5236) * k)) return k; return k; };
    let best = null; for (const q of r.shuffle(A.rooms.filter((o) => o.role !== 'boss' && o !== A.path[0]))) { if (this.all.some((w) => hyp(w.x - q.cx, w.z - q.cz) < 26) || hyp(q.cx - A.start.x, q.cz - A.start.z) < 18) continue; let b = null; for (let i = 0; i < 70; i++) { const x = q.cx + r.range(-1, 1) * (q.w * U / 2 - 2), z = q.cz + r.range(-1, 1) * (q.h * U / 2 - 2), k = free(x, z); if (k < 2.5 || used.some((o) => hyp(o.x - x, o.z - z) < wide + 1.4)) continue; const v = Math.min(k, wide) * 3 - hyp(x - q.cx, z - q.cz) * .05; if (!b || v > b.v) b = { x, z, R: k, room: q, v }; } if (!b) continue; const v = b.v - rank(q) * .8 + (b.R >= wide ? 6 : 0) + r.range(0, 1.2); if (!best || v > best.w) best = { ...b, w: v }; } return best && best.R >= wide * .7 ? best : null;
  }
  /** Whoever was to sleep on that spot sleeps some steps further on. */
  sweep(at) { const G = this.G, N = G.nav; for (const p of G.packs) { if (p.up || hyp(p.x - at.x, p.z - at.z) > at.R + 4) continue; let to = null; for (let i = 0; i < 50 && !to; i++) { const a = this.r.range(0, 6.283), d = at.R + this.r.range(5, 12), x = at.x + Math.cos(a) * d, z = at.z + Math.sin(a) * d; if (N.ok(x, z) && !(G.A.reach && G.A.reach[N.i(x, z)] > 1e8) && this.all.every((w) => hyp(w.x - x, w.z - z) > w.R + 4)) to = { x, z }; } if (to) { p.x = to.x; p.z = to.z; } } }
  /** A fault in a wayside ends the wayside, never the game. */
  safe(w, f) { try { return f(); } catch (e) { console.error('wayside ' + (w?.id || '') + ': ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')); for (const q of w ? [w] : this.all) try { q.clear(); } catch { q.state = 'gone'; } return undefined; } }
  clear() { this.gone = true; const U = this.G.stage?.post?.mFog?.uniforms.uF?.value; if (U && this.mist !== undefined && U.x === this.mistAt) U.x = this.mist; clearTimeout(this.saveT); for (const w of this.all) this.safe(w, () => w.clear()); this.all.length = this.words.length = 0; }
  kill(u, H) { if (u.champion && u.name) ways(this.s).fell = [u.kind, u.name]; for (const w of this.all) if (w.state === 'set') this.safe(w, () => w.kill?.(u, H)); }
  struck(k) { for (const w of this.all) if (w.state === 'set') this.safe(w, () => w.struck?.(k)); }
  /** A quest that is being played and has its step here goes first: what has not begun keeps still. */
  yields() { const Q = this.G.quests; for (const w of this.all) w.hush = false; if (!Q?.ready || !Q.goals) return; try { for (const c of Q.goals()) if (c.H || c.v) for (const w of this.all) if (hyp(c.g.x - w.x, c.g.z - w.z) < 12) w.hush = true; } catch { /* theirs to report */ } }
  /** Is it this one's turn: in this room, in sight, or in a room that has been walked through already? */
  due(w, h) { if (this.sure) return true; const G = this.G, A = G.A, d = w.far(); if (d > 34) return false; const at = (x, z) => A.at(Math.floor(x / U), Math.floor(z / U)), r = w.room?.id; if (at(h.x, h.z) === r || (d < 13 && G.nav.clear(h.x, h.z, w.goal?.at.x ?? w.x, w.goal?.at.z ?? w.z))) return true; for (let i = 0; i < G.leg; i++) if (G.route[i]?.id === r) return true; return false; }
  /** What to do about it when nobody is left to fight. A direction, null (stand), or undefined (nothing here). */
  errand(h, dt) { return this.safe(this.cur, () => this.road(h, dt)); }
  road(h, dt) {
    if (!this.ready || this.shy || h.dead || (this.G.boss && !this.G.boss.dead)) return undefined; const G = this.G, live = this.all.filter((q) => q.state === 'set' && !q.how && q.far() < 44 && (q.on || !q.hush)), w = live.find((q) => q.on) || live.find((q) => q.goal && !(q.goal.gave > G.t) && (q.goal === this.g || this.due(q, h))); if (!w) return undefined; const T = this.alt && w.touch.find((t) => t.alt), g = T ? T.g ||= { at: T.at, what: () => T.what(true), r: T.far ? 9 : T.r * .8, stay: true } : w.goal; if (!g || g.gave > G.t) return !w.on || w.roam ? undefined : !w.free ? null : this.stay(w, h);
    const p = g.at, d = hyp(p.x - h.x, p.z - h.z), f = g.face || p; if (d < g.r) { if (hyp(f.x - h.x, f.z - h.z) > .3) h.face(f.x, f.z); if (g.what && !g.did) { g.did = !g.stay; g.what(false); } return null; }
    if (this.g !== g || hyp(this.gx - p.x, this.gz - p.z) > .8) { if (this.g !== g) { this.gm = 1e9; this.gs = 0; } this.g = g; this.gx = p.x; this.gz = p.z; this.gf = G.nav.field(p.x, p.z, this.gf); } if (d < this.gm - .3) { this.gm = d; this.gs = 0; } else if ((this.gs += dt) > 9) { this.gs = 0; if (d < g.r + 1.6) { g.did = !g.stay; g.what?.(false); } else g.gave = G.t + 30; return null; }
    const o = this.vo ||= { x: 0, z: 0 }; if (d < 9 && G.nav.clear(h.x, h.z, p.x, p.z)) { o.x = (p.x - h.x) / d; o.z = (p.z - h.z) / d; } else { G.nav.down(this.gf, h.x, h.z, o); if (!o.x && !o.z) { if (d < g.r + 1.8) { o.x = (p.x - h.x) / d; o.z = (p.z - h.z) / d; } else { g.gave = G.t + 30; return undefined; } } } return o;
  }
  /** Whoever has begun stays for the end of it: to those who are left, or back to where it is. */
  stay(w, h) { const G = this.G; let t = null, m = 1e9; for (const f of w.foes) if (f && !f.dead && f.team !== 0) { const d = hyp(f.x - h.x, f.z - h.z); if (d < m) { m = d; t = f; } } if (!t) { if (w.far() < w.R + 1.5) return null; t = w; m = w.far(); } if (m < 1.6) return null; const o = this.vo ||= { x: 0, z: 0 }; if (m < 9 && G.nav.clear(h.x, h.z, t.x, t.z)) { o.x = (t.x - h.x) / m; o.z = (t.z - h.z) / m; return o; } if (this.g !== t || hyp(this.gx - t.x, this.gz - t.z) > 1.5) { this.g = t; this.gx = t.x; this.gz = t.z; this.gf = G.nav.field(t.x, t.z, this.gf); } G.nav.down(this.gf, h.x, h.z, o); return o.x || o.z ? o : undefined; }
  update(dt, real) {
    const G = this.G, h = G.hero; if (!this.ready || !G.live) return; if ((this.eyes = (this.eyes || 0) - dt) < 0) { this.eyes = .2; this.calm = !(G.boss && !G.boss.dead) && !G.foes.some((f) => !f.asleep && !f.dead && hyp(f.x - h.x, f.z - h.z) < 11); this.yields(); }
    this.air(dt); for (const w of this.all) this.safe(w, () => w.update(dt)); if (this.alt) for (const w of this.all) { const t = w.held && w.touch.find((q) => q.alt && q.far); if (t && (t.wait = (t.wait || 0) + dt) > 2) { this.safe(w, () => t.what(true)); t.wait = -99; } } if (this.cur) { if (this.cur !== this.was && this.cur.on) { this.was = this.cur; G.vigil?.hushed?.(); } G.calledAt = G.t; } else if (this.calm && !this.shy && this.all.some((q) => q.state === 'set' && !q.how && !q.hush && q.far() < 7)) G.calledAt = G.t;                                                             // the Vigil keeps its own surprises for later
    this.pause = (this.pause || 0) - real; const called = !!G.hud?.root?.classList.contains('called');                            // nobody speaks while the name of a place stands across the picture
    if (!called && !G.hud?.lord?.on && !G.quests?.talk && this.pause < 0) while (this.words.length) { const q = this.words.shift(), p = q.p; if (p.gone) continue; this.pause = .3; const n = p.name || ''; q.w.spoke[n] = (q.w.spoke[n] || 0) + 1; G.hud?.above?.(p, q.s); if (hyp(p.x - h.x, p.z - h.z) < 22) G.audio?.murmur?.(.7 + ((n || 'it').charCodeAt(0) * 7 % 23) / 23 * .7, Math.min(3, 1 + q.s.length / 30), p.x - h.x, p.z - h.z); break; }
    if (!called) for (let i = this.words.length - 1; i >= 0; i--) if ((this.words[i].t -= real) < 0) this.words.splice(i, 1);
  }
  /** While something goes on the mist lies half as thick, so that one sees it. */
  air(dt) { const U = this.G.stage?.post?.mFog?.uniforms.uF?.value; if (!U) return; const w = this.cur, to = w || this.all.some((q) => q.state === 'set' && !q.how && q.far() < 9) ? .5 : 1; if (this.mist === undefined || U.x !== this.mistAt) this.mist = U.x; this.mk = (this.mk ?? 1) + (to - (this.mk ?? 1)) * Math.min(1, dt * 1.5); U.x = this.mistAt = this.mist * this.mk; }
  /** The one the hero has walked into, if any. */
  get cur() { return this.all.find((w) => w.state === 'set' && w.on && !w.how && w.far() < 24); }
  get eye() { return this.cur?.eye || 1; }
  /** The picture leans a little towards what is going on. */
  look(st) { const w = this.cur || (this.calm && !this.shy ? this.all.find((q) => q.state === 'set' && !q.how && !q.hush && q.far() < 9) : null), k = w && w.far() < 11 ? .52 : 0; this.lk = (this.lk || 0) + (k - (this.lk || 0)) * .04; if (w) this.lw = w; if (this.lk < .01 || !this.lw) return; st.aim.x += (this.lw.x - st.aim.x) * this.lk; st.aim.z += (this.lw.z - st.aim.z) * this.lk; }
  /** A finger on something of it: the hero goes there. */
  tap(px, py) { return !!this.safe(this.cur, () => this.touched(px, py)); }
  touched(px, py) {
    if (!this.ready || !this.G.live) return false; const G = this.G, st = G.stage, k = innerWidth / st.w, h = G.hero; let b = null, m = 46; for (const w of this.all) if (w.state === 'set' && (w.on || !w.hush)) for (const t of w.touch) for (const y of [t.y, .1]) { st.screen(t.at.x, y, t.at.z, SP); const d = hyp(SP.x * k - px, SP.y * k - py); if (!SP.off && d < m) { m = d; b = { w, t }; } } if (!b) return false;
    const { t, w } = b; G.sound('ui', t.at.x, t.at.z, .4); h.manual = Math.max(h.manual || 0, .6); if (t.far || w.held || hyp(t.at.x - h.x, t.at.z - h.z) < t.r + .3) { t.what(true); return true; } G.input.to = { x: t.at.x, z: t.at.z, t: 0 }; return true;
  }
}
