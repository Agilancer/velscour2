// The floor of the roof, as far as it is not like other floors: black flags to the edge of a circle and nothing after it; twelve grooves for twelve chains; rings round the chair, with a stroke for every hour;
// and what falls through the keyhole: a pale light in the shape of one, that goes round like the hand of a clock. Whoever stands in it counts double (only.js: `key`).
import * as THREE from 'three';
import { M, R, CHAINS, CHAIR, DEN } from './plan.js';
const f = (v) => v.toFixed(4), v4 = (...a) => new THREE.Vector4(...a);
/** key: where the light's foot is (x, z), which way it points from the chair (radians in u, v), how strong. rise: how far the blood has come from the edge in, how far it has come from the middle out, how much daylight lies on it. */
export const FLOOR = { uKey: { value: v4(0, 0, 0, 0) }, uTide: { value: v4(R + 2, -1, 0, 0) }, uHum: { value: v4(-1, 0, 0, 0) }, uCh: { value: CHAINS.map((c) => v4(c.a.u, c.a.v, c.b.u, c.b.v)) }, uOn: { value: CHAINS.map(() => 0) } };
const HEAD = `uniform vec4 uKey, uTide, uHum, uCh[12]; uniform float uOn[12]; float gBeam = 0.; float gTide = 0.;
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }`;
const MIX = `{ vec2 o = p - vec2(${f(M)}); vec2 w = vec2(o.x - o.y, -o.x - o.y) * .70710678; float r = length(w); if (r > ${f(R - .12)} && !(abs(w.x) < ${f(DEN.u)} && w.y > ${f(DEN.v0)} && w.y < ${f(DEN.v1 + .15)}) && !(abs(w.x) < 1.35 && w.y < 0. && w.y > ${f(DEN.v1 - .5)})) discard; }`;
const COL = `{ vec2 o = p - vec2(${f(M)}), w = vec2(o.x - o.y, -o.x - o.y) * .70710678; float r = length(w); if (w.y > -${f(R)} - .3 || abs(w.x) > ${f(DEN.u)}) { if (r < ${f(R + .3)}) {
  col = mix(vec3(dot(col, vec3(.30, .58, .12))), col, .35) * vec3(.88, .98, 1.14);
  float nz = n1(p * .27), j = 0.; float ring = min(min(abs(r - 22.7), abs(r - 21.9)), min(abs(r - 13.), abs(r - 6.))); j = smoothstep(.10, .03, ring + (nz - .5) * .04);
  float a = atan(w.x, w.y), h = abs(fract(a / 6.2831853 * 60. + .5) - .5) / 60. * 6.2831853 * r, five = step(abs(fract(a / 6.2831853 * 12. + .5) - .5), .11); j = max(j, smoothstep(.055, .02, h) * step(r, 21.9) * step(mix(21.35, 20.7, five), r));
  float g = 9., held = 0.; for (int i = 0; i < 12; i++) { float d = seg(w, uCh[i].xy, uCh[i].zw); g = min(g, d); held += uOn[i] * (smoothstep(.46, .16, d) * .55 + smoothstep(1.5, .2, d) * .10); }
  float slot = smoothstep(.40, .30, g), lip = smoothstep(.52, .42, g) * (1. - slot); col *= mix(1., .28, slot); col += vec3(.030, .022, .024) * lip; col *= mix(1., .42, j);
  col += vec3(.62, .34, .12) * held * (.85 + .15 * sin(uTime * 2.1 + r));
  if (uHum.y > .001) { int i = int(uHum.x + .5); float d = seg(w, uCh[i].xy, uCh[i].zw); col += vec3(1.1, .10, .12) * uHum.y * (smoothstep(.5, .1, d) * .8 + smoothstep(1.6, .3, d) * .16) * (.7 + .3 * sin(length(w - uCh[i].xy) * 3. - uTime * 22.)); }
  col *= mix(1.0, .72, smoothstep(9., 24., length(w - vec2(0., ${f(CHAIR)})) * .5));
  if (uKey.w > .001) { vec2 q = w - vec2(0., ${f(CHAIR)}); float sa = sin(uKey.z), ca = cos(uKey.z); vec2 k = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca); k.y -= uKey.x; float s = uKey.y; k /= s; float head = length(k - vec2(0., 2.2)) - 1.55, skirt = max(abs(k.x) - mix(1.45, .62, clamp((k.y + 3.) / 4.6, 0., 1.)), max(-3. - k.y, k.y - 1.6)), d = min(head, skirt) + (nz - .5) * .10; float in_ = smoothstep(.42, -.40, d), halo = smoothstep(2.4, 0., d) * (1. - in_), dust = .82 + .36 * n1(w * 1.7 + uTime * .12); gBeam = in_ * uKey.w; col += (col * 3.2 + vec3(.040, .037, .028)) * vec3(1.42, 1.30, 1.02) * in_ * dust * uKey.w + vec3(.026, .025, .020) * halo * halo * uKey.w; }
  float td = max(r - uTide.x, uTide.y - r) + (n1(w * .13 + uTime * .004) - .5) * .8 + (n1(w * .6 - uTime * .01) - .5) * .25; if (td > -.6) { gTide = smoothstep(0., .22, td); float e = smoothstep(-.35, 0., td) * (1. - gTide); col = mix(col, vec3(.085, .0024, .0030) * (.7 + .6 * n1(w * .35 + uTime * .02)), gTide); col += vec3(.36, .010, .012) * e * .5; gPud = max(gPud, gTide * .92); gDamp = max(gDamp, smoothstep(-.9, 0., td)); }
  col += col * vec3(1.5, 1.05, .62) * uTide.z;
} } }`;
const AO = ' reflectedLight.indirectDiffuse *= 1. + gBeam * .6;';
export async function ground() { FLOOR.uKey.value.set(0, 1, 0, 0); FLOOR.uTide.value.set(R + 4, -2, 0, 0); FLOOR.uHum.value.set(-1, 0, 0, 0); FLOOR.uOn.value.fill(0); return { key: 'throne', uniforms: FLOOR, head: HEAD, mix: MIX, col: COL, ao: AO, dispose() {} }; }
/** Is a place in the light of the keyhole? The same shape as the floor draws, in metres. */
export function lit(u, v) { const K = FLOOR.uKey.value; if (K.w < .3) return false; const q = [u, v - CHAIR], s = Math.sin(K.z), c = Math.cos(K.z), x = (q[0] * c - q[1] * s) / K.y, y = (q[0] * s + q[1] * c - K.x) / K.y; return Math.hypot(x, y - 2.2) < 1.6 || (y > -3 && y < 1.6 && Math.abs(x) < 1.5 - (y + 3) / 4.6 * .85); }
