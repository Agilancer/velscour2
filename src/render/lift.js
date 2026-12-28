// Stairs and storeys. The game itself is played on a flat floor: feet, blows, blood, light and shadow all count in metres above the ground under them. Only the picture
// knows that this ground lies higher in one place than in another: at the very end every shader adds the height of the ground (`LIFT.at`, the same numbers in a small
// texture), and the camera rides on it with the hero. So nothing that walks, strikes, burns or bleeds has to know about stairs, and all of it follows them.
//   where the heights come from: world/heights.js        who asks: surface.js (everything solid), fx.js and forms.js (everything that glows), stage.js (the camera, the finger)
import * as THREE from 'three';
import { GPU } from './gpu.js';

const none = new THREE.DataTexture(new Uint16Array(4), 1, 1, THREE.RGBAFormat, THREE.HalfFloatType); none.magFilter = none.minFilter = THREE.LinearFilter; none.needsUpdate = true;      // as the real one is: under WebGPU a picture that is read point by point has no sampler, and every shader here asks for one
/** tUp: height, slope along x, slope along z, half a step (0 where no stairs are). uUp: 1 / metres across, 1 / metres deep, on, how high the hero stands. */
export const UP = { tUp: { value: none }, uUp: { value: new THREE.Vector4(1, 1, 0, 0) } };
/** For a vertex shader that knows where its thing stands in the flat world: `p.y += upAt(p.xz)`. */
export const UPGLSL = /* glsl */`
uniform highp sampler2D tUp; uniform vec4 uUp;
vec4 upOf(vec2 p) { if (uUp.z < .5) return vec4(0.); vec2 q = p * uUp.xy; if (q.x < -.5 || q.y < -.5 || q.x > 1.5 || q.y > 1.5) return vec4(0.); return textureLod(tUp, q, 0.); }
float upAt(vec2 p) { return upOf(p).x; }
`;

export const LIFT = {
  F: null, on: false,
  /** How high the ground lies at a point of the flat world. */
  at(x, z) { const F = this.F; return F ? F.at(x, z) : 0; },
  /** The lowest and the highest ground round a point. */
  near(x, z) { const F = this.F; return F ? F.near(x, z) : NIL; },
  /** Another area: its heights, or nothing. */
  wear(F) { this.F = F || null; this.on = !!F; if (UP.tUp.value !== none) UP.tUp.value.dispose(); UP.tUp.value = none; UP.uUp.value.set(1, 1, 0, 0); if (!F) return; const n = F.w * F.h, d = new Uint16Array(n * 4), half = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n; i++) { d[i * 4] = half(F.H[i]); d[i * 4 + 1] = half(F.X[i]); d[i * 4 + 2] = half(F.Z[i]); d[i * 4 + 3] = half(F.S[i]); } const t = UP.tUp.value = new THREE.DataTexture(d, F.w, F.h, THREE.RGBAFormat, THREE.HalfFloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; UP.uUp.value.set(1 / (F.w * F.cell), 1 / (F.h * F.cell), 1, 0); },
};
const NIL = [0, 0];

// three.js leaves out what lies outside the picture; it has to look where a thing is drawn, not where it stands in the flat world. The moon's own camera stays in the flat one.
const sphere = THREE.Frustum.prototype.intersectsSphere, S = new THREE.Sphere();
THREE.Frustum.prototype.intersectsSphere = function (s) { if (!LIFT.on || this.flat) return sphere.call(this, s); S.copy(s); S.center.y += LIFT.at(s.center.x, s.center.z); return sphere.call(this, S); };

/** A material of three.js itself (no `surface`): the whole thing goes up by the height of the ground under its foot. */
export function lifted(mat) {
  if (GPU.on) return GPU.lifted(mat);
  const was = mat.onBeforeCompile, key = mat.customProgramCacheKey?.() || ''; mat.onBeforeCompile = (s, r) => { was?.call(mat, s, r); Object.assign(s.uniforms, UP); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${UPGLSL}`).replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 uo = vec4(0., 0., 0., 1.);
        #ifdef USE_INSTANCING
          uo = instanceMatrix * uo;
        #endif
        mvPosition.xyz += mat3(viewMatrix) * vec3(0., upAt((modelMatrix * uo).xz), 0.); gl_Position = projectionMatrix * mvPosition; }`); }; mat.customProgramCacheKey = () => key + 'up'; return mat;
}
