// Light in the mist (WebGPU): the fog of post.js, but with holes. On its way through the layer over the ground each ray asks a few times whether the moon sees that place, and round the lamps
// that throw shadows (cast.js) whether the lamp does: so figures and pillars cut dark shapes into the glow, and what is left between them stands there as a beam.
//   The lamps' glow is the one the fog always had, times the share of the ray the lamp can see: never more than before. The moon takes as much from the mist in the shade as it gives in the light,
//   and gives only where a land's mist is thick: nothing here lifts the dark parts of the picture.
//   Few steps, begun at another depth in each pixel of a square of four by four; `soft` then takes the mean of such a square, over pixels as far away as this one only, and the grain is gone.
import * as T from 'three/webgpu';
import { texture, samplerComparison, uniform, uniformArray } from 'three/tsl';
import { post } from './post.js';
import { CAST } from './cast.js';

export const STEPS = { low: [3, 4], mid: [4, 6], high: [6, 10] };                     // along the ray for a lamp, for the moon
export class Shafts {
  constructor(p) { this.p = p; this.raw = new T.RenderTarget(4, 4, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); this.own = p.L.map(() => new T.Vector4()); this.M = uniform(new T.Matrix4()); this.C = uniform(new T.Vector4()); this.fog = null; }
  /** The fog of this picture with light and shade in it; false: there is no shadow picture of the moon yet, draw the plain one. */
  draw(stage, visible) {
    const { p, own } = this, F = p.mFog.uniforms, moon = stage?.moon, map = moon?.shadow.map?.depthTexture; if (!map) return false; if (this.raw.width !== p.fog.width || this.raw.height !== p.fog.height) this.raw.setSize(p.fog.width, p.fog.height);
    if (this.of !== map) { this.of = map; const m = texture(map), S = { ms: p.main.samples > 1, steps: STEPS[p.q.name] || STEPS.mid, own: uniformArray(own), moon: m, moonS: samplerComparison(m), M: this.M, C: this.C, cast: CAST.on ? CAST : null }; this.fog?.dispose(); this.fog = post('shafts', F, S); this.soft ||= post('soft', { t: { value: this.raw.texture }, tDepth: F.tDepth, uPx: F.uPx, uNear: { value: new T.Vector4() } }, S.ms); }
    // Match the filtered fog list exactly, including skipped off-screen lights.
    for (let i = 0; i < visible.length; i++) {
      const l = visible[i];
      own[i].set(CAST.on ? l.slot || 0 : 0, l.shade || 0, 0, 0);
    }
    this.M.value.copy(moon.shadow.matrix); const c = moon.color, k = moon.intensity; this.C.value.set(c.r * k, c.g * k, c.b * k, 1); const C = stage.C; this.soft.uniforms.uNear.value.set(1 / this.raw.width, 1 / this.raw.height, C.near, C.far); p.go(this.fog, this.raw); p.go(this.soft, p.fog); return true;
  }
}
