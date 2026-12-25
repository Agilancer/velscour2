// The Iron Express as it is ridden: how fast it goes, what comes by, what goes wrong. The cars are laid by world/train.js and drawn by world/rails.js; this is the part with a clock in it.
// The game asks it for a few things (game.js: update, errand, smash, clear); the foes that belong to it ask the rest (game/express.js: yard, brake, whistle, door, stoke, say).
import * as THREE from 'three';
import { Rails, ONLY, HALT } from '../world/rails.js';
import { AXIS, FRONT, widen } from '../world/train.js';
import { dropIn } from '../game/express.js';
import { Weather } from '../render/weather.js';
import { T, M, B } from '../render/fx.js';
import { WORLD } from '../render/surface.js';
import { clamp, wob } from '../core/math.js';
const rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], TAU = Math.PI * 2, FAR = 1e8, FULL = 24;
export class Train {
  constructor(G) { this.G = G; this.A = G.A; this.T = G.A.train; this.v = this.want = FULL; this.t = 0; this.dark = 0; this.car = null; this.done = new Set(); this.jobs = []; this.lean = 0; this.sway = 1; this.smoke = 0; const E = this.T.cars[this.T.cars.length - 1]; this.yard = { x0: FRONT + 2.6, x1: E.x1 - .4, z: AXIS, w: 5.2 }; }
  async begin() { const G = this.G; this.rails = await new Rails(G.stage, this.A).load(G.base); this.rails.v = this.v; G.stage.rock = { x: 0, y: 0, r: 0 }; G.fx.p.wind = 0; this.rails.place(0, G.hero.x, G.hero.z); return this; }
  clear() { const st = this.G.stage; this.rails?.dispose(); this.gale?.dispose(); st.rock = null; st.fx.p.wind = 0; }
  // ------------------------------------------------------------------------------------------- what the foes ask of it
  say(f, text) { this.G.float(f.x, 2.4 * f.scale + .6, f.z, text, '#ffcf9a', 17); }
  whistle() { this.G.sound('whistle', undefined, undefined, 1); }
  stoke() { this.fed = 1; }
  door(sec) { this.open = Math.max(this.open || 0, sec); }
  brake() { this.v = Math.max(9, this.v - 13); this.braked = 1.6; }
  errand() { return undefined; }
  smashed() {}
  // ------------------------------------------------------------------------------------------- every frame
  update(dt) {
    const G = this.G, h = G.hero, R = this.rails, st = G.stage; this.t += dt; const a = this.want > this.v ? 2.2 : 3.4; this.v += clamp(this.want - this.v, -a * dt, a * dt); R.v = this.v; R.place(dt, h.x, h.z); this.car = this.T.cars.find((c) => h.x >= c.x0 - 3.4 && h.x <= c.x1) || this.car;
    this.lamps(dt); this.shake(dt); this.air(dt);
  }
  lamps() { const q = this.q ||= new THREE.Quaternion(), m = this.m ||= new THREE.Matrix4(), s = this.s ||= new THREE.Vector3(1, 1, 1), p = this.p ||= new THREE.Vector3(), e = this.e ||= new THREE.Euler(), k = clamp(this.v / FULL), L = this.G.build.lights; this.T.hangs.forEach((l, i) => { const a = (Math.sin(this.t * 2.3 + l.ph) * .10 + Math.sin(this.t * 5.1 + l.ph * 2) * .03) * k * this.sway + this.lean * .5, b = (Math.sin(this.t * 1.9 + l.ph * 1.7) * .07 + .05) * k + (this.jolt || 0); e.set(-a, 0, b); q.setFromEuler(e); p.set(l.x + Math.sin(b) * l.drop, l.y - Math.cos(a) * l.drop - .1, l.z + Math.sin(a) * l.drop); m.compose(p, q, s); this.rails.lamps.setMatrixAt(i, m); const g = L[l.light]; if (g) { g.x = p.x; g.y = p.y; g.z = p.z; } }); this.rails.lamps.count = this.T.hangs.length; this.rails.lamps.instanceMatrix.needsUpdate = true; }
  shake() { const r = this.G.stage.rock, k = clamp(this.v / FULL) * this.sway, t = this.t; if (!r) return; r.y = wob(t * 6.1) * .012 * k + Math.sin(t * 9.4) ** 8 * .012 * k; r.x = wob(t * 1.3) * .03 * k; r.r = (Math.sin(t * 1.15) * .0045 + wob(t * 2.7 + 5) * .002) * k + this.lean * .06; }
  air(dt) { }
}
void ONLY; void HALT; void widen; void dropIn; void Weather; void T; void M; void B; void WORLD; void rnd; void pick; void TAU; void FAR;
