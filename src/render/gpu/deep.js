// What the depth of the picture still tells (WebGPU): where things meet it is darker (`ao`), and what stands behind a pool of blood is seen in it (`mirror`). One pass of half the size for both,
// softened over squares of four by four like the light in the mist (shafts.js), and laid over the picture by the grade (post.js, `out`) before the mist comes on top.
//   ao      a few looks round each place, within a pace: how much stands in the way of the light from all sides. It only takes light that is no flame's: what shines in the picture keeps its brightness.
//   mirror  only where the blood map says blood lies, and on the ground: the ray goes on from the pool, step by step, until it is behind something the picture shows. What the picture does not show cannot be mirrored;
//           flames have no depth, so the lamps the mist knows are put into the pool by reckoning.
// The third of them, `haze` (hot air over flames), needs no pass of its own, and is there only at `high` (a phone's picture is too small to show it): `hot` finds the flames, the grade bends the picture above them.
import * as T from 'three/webgpu';
import { WORLD } from '../surface.js';
import { UP, LIFT } from '../lift.js';
import { GPU } from '../gpu.js';
import { post } from './post.js';

export const LOOKS = { low: null, mid: { ao: 7, steps: 10, lamps: 6 }, high: { ao: 12, steps: 16, lamps: 10 } }, HOT = 6;
export class Deep {
  constructor(p) {
    this.p = p; const q = LOOKS[p.q.name]; this.S = q && { ms: p.main.samples > 1, ao: GPU.has('ao') ? q.ao : 0, steps: GPU.has('mirror') ? q.steps : 0, lamps: q.lamps }; this.on = !!this.S && !!(this.S.ao || this.S.steps); this.hot = GPU.has('haze') && p.q.name === 'high' ? Array.from({ length: HOT }, () => new T.Vector4()) : null; if (!this.on) return;
    // The usual pass has one half-float to carry. Only reflections need the other three channels.
    const rt = () => new T.RenderTarget(4, 4, { type: T.HalfFloatType, format: this.S.steps ? T.RGBAFormat : T.RedFormat, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }), F = p.mFog.uniforms; this.raw = rt(); this.out = rt();
    this.see = post('deep', { ...UP, tMain: { value: p.main.texture }, tDepth: F.tDepth, tGore: WORLD.tGore, tNoise: WORLD.tNoise, uGore: WORLD.uGore, uInv: F.uInv, uVP: { value: new T.Matrix4() }, uEye: WORLD.uEye, uPx: F.uPx, uNear: { value: new T.Vector4() }, uTime: WORLD.uTime, uN: F.uN, uL: F.uL, uC: F.uC }, this.S);
    this.soft = post('soft', { t: { value: this.raw.texture }, tDepth: F.tDepth, uPx: F.uPx, uNear: { value: new T.Vector4() } }, this.S.ms);
  }
  size(w, h) { if (!this.on) return; for (const t of [this.raw, this.out]) t.setSize(Math.ceil(w / 2), Math.ceil(h / 2)); }
  /** After the mist, whose way back from the picture into the world it shares. */
  draw(C) {
    if (!this.on) return; const { p } = this, U = this.see.uniforms; U.uVP.value.copy(U.uInv.value).invert(); U.uNear.value.set(C.projectionMatrix.elements[5], p.w / p.h, C.near, C.far); this.soft.uniforms.uNear.value.set(1 / this.raw.width, 1 / this.raw.height, C.near, C.far); p.go(this.see, this.raw); p.go(this.soft, this.out);
  }
  /** The flames nearest to the middle: where in the picture, how tall a pace is there, and in one number how hot (whole part, of 64) and where in the shimmer it begins (the rest): by its place, or the air would jump when the list changes. */
  heat(C, lights) {
    const { hot } = this; if (!hot) return; let n = 0; const v = this.v ||= new T.Vector3();
    for (const l of lights.near) { if (n >= HOT) break; const [r, g, b] = l.c; if (!(l.halo ?? 1) || !(l.now > 5) || b > r * .55 || g < r * .22 || g > r * .85) continue; v.set(l.x, l.y + (LIFT.on ? LIFT.at(l.x, l.z) : 0), l.z); const d = v.distanceTo(C.position); v.project(C); if (Math.abs(v.x) > 1.1 || v.y > 1.1 || v.y < -1.4) continue; hot[n++].set(v.x * .5 + .5, v.y * .5 + .5, C.projectionMatrix.elements[5] * .5 / d, 1 + Math.round(63 * Math.min(1, Math.max(0, (l.now - 5) / 7)) * Math.min(1, .55 + l.now / 60)) + ((l.x * .37 + l.z * .73) % 1 + 1) % 1 * .99); }
    for (; n < HOT; n++) hot[n].w = 0;
  }
}
