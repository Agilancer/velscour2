// Where a hero is looked at: a round of dark stone behind everything, with a red window at its end and candles on the steps. The hall of the twenty and the doll of the bag
// both stand here, far off the edge of whatever land is open, so the light on a face is always the same and nothing crowds it. Whoever is looked at is carried here and back.
import * as THREE from 'three';
import { surface, modelMaterial } from '../render/surface.js';
import { loadGLB } from '../core/glb.js';
import { cutGeo } from '../game/body.js';
import { brickMaterial, glowOf, tile } from './build.js';
import { CANDLES, Wicks, wicks } from './wicks.js';

export const AT = { x: -160, z: -160 };
/** Light for people: a warm key high on the camera's left, dusk from above, hardly any mist. */
const MOOD = { moon: '#ffdcb4', moonK: 6.4, dir: null, sky: '#5a5f78', ground: '#4a2a1c', hemi: 1.45, env: 1.25, fog: [.020, .013, .016], low: [.07, .02, .010], mist: .5, thick: .05, deep: .05, far: 34, exp: 1.42, back: '#070304', wet: .25, tint: [1.05, 1, .94], shade: [.95, .97, 1.06], rim: [.19, .22, .36], con: 1.08 };
const FIRE = { c: [1, .46, .16], flick: .22, soft: .7 }, WAX = { c: [1, .62, .28], flick: .16, soft: .7 };
// what stands there: model, across, away from the eye (minus), turned, how large, how high, its light [height, power, reach, kind]
const SET = [
  ['', -.5, 2.7, 0, 1, 0, [1.05, 17, 6, { c: [1, .78, .56], halo: 0 }]],                          // for faces under a brim: nobody sees where it comes from
  ['t_wall_rose', 0, -6.0, 0, 1.12, -.34, [3.0, 8, 8, { c: [1, .15, .07], soft: .4, flick: .04 }]], ['t_wall_niche', -4.1, -4.5, .55, 1.0, -.34], ['t_wall_niche', 4.1, -4.5, -.55, 1.0, -.34], ['t_wall_arcade', -7.0, -1.8, 1.08, 1.0, -.34], ['t_wall_arcade', 7.0, -1.8, -1.08, 1.0, -.34],
  ['t_column_skulls', -2.35, -4.55, 0, .92, -.34], ['t_column_skulls', 2.35, -4.55, 0, .92, -.34], ['t_saint_statue', -4.1, -3.0, .75, .95, -.34], ['t_weeper_statue', 4.1, -3.0, -.75, .95, -.34],
  ['t_candelabra', -2.25, -1.75, .2, 1, -.34, [1.5, 15, 6, WAX]], ['t_candelabra', 2.25, -1.75, -.4, 1, -.34, [1.5, 15, 6, WAX]], ['t_skull_candles', -2.0, .15, .7, 1.0, -.34, [.4, 7, 4, WAX]], ['t_candle_floor', 2.05, .1, 0, 1.2, -.34, [.2, 6, 4, WAX]], ['t_candle_floor', -3.0, -.9, 2, 1.3, -.34], ['t_skull_candles', 3.0, -.7, -.9, 1.1, -.34, [.4, 7, 4, WAX]], ['t_candle_floor', -1.25, -2.55, 1, 1.2, -.34], ['t_candle_floor', 1.3, -2.5, 3, 1.2, -.34],
];
const CLOTH = 'float cy = uv.y, cx = uv.x - .5; transformed.z += (sin(cx * 9.) * .07 + sin(cx * 21. + cy * 2.) * .025) * (.35 + .65 * cy) + sin(uTime * .8 + cy * 3.2 + cx * 2.) * .035 * cy * cy; transformed.x += sin(uTime * .6 + cy * 2.) * .02 * cy * cy;';

export class Chamber {
  constructor(stage, base = '') { this.st = stage; this.base = base; this.g = new THREE.Group(); this.g.visible = false; this.lights = []; this.on = false; }
  /** Once, when it is first wanted. */
  build() {
    return (this.made ||= (async () => {
      const st = this.st, Q = st.Q, B = this.base, g = this.g, tex = (k, w) => tile(k, w, Q, B, true), [ac, an, mc, mn] = await Promise.all([tex('ashlar', 'c'), tex('ashlar', 'n'), tex('flags', 'c'), tex('flags', 'n')]);
      g.position.set(AT.x, 0, AT.z); g.rotation.y = st.yaw; const put = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
      // the floor, and two steps up to where one stands
      const stone = brickMaterial(ac, an, 3.2, 1.5, { key: 'round' }), flags = brickMaterial(mc, mn, 3.6, 1.25, { key: 'round' }); put(new THREE.CircleGeometry(11, 40).rotateX(-Math.PI / 2), flags, 0, -.34, 0); const step = (r, y0, y1) => new THREE.LatheGeometry([[0, y1], [r - .05, y1], [r - .012, y1 - .014], [r, y1 - .05], [r, y1 - .10], [r - .035, y1 - .115], [r - .035, y0]].map((p) => new THREE.Vector2(...p)).reverse(), 64); put(step(1.95, -.34, -.17), stone); put(step(1.46, -.17, 0), stone);
      const iron = surface(new THREE.MeshStandardMaterial({ color: '#8a5a26', roughness: .42, metalness: .9 }), { key: 'brass' }), ring = (r, w, h) => new THREE.LatheGeometry([[r - w, 0], [r - w * .8, h], [r + w * .8, h], [r + w, 0]].map((p) => new THREE.Vector2(...p)).reverse(), 72); put(ring(1.30, .022, .008), iron); put(ring(1.10, .012, .006), iron);
      // between the two rings of brass a groove that burns in the colour of whoever stands there
      this.glow = surface(new THREE.MeshStandardMaterial({ color: '#100806', roughness: .8, emissive: '#fff', emissiveIntensity: 1 }), { key: 'groove', head: '', emissive: '{ vec2 q = vW.xz - vec2(' + AT.x.toFixed(1) + ', ' + AT.z.toFixed(1) + '); float a = atan(q.x, q.y), r = length(q), n = texture2D(tNoise, q * .23 + uTime * .02).r, t = smoothstep(.35, .5, abs(fract(a * 3.1831 + .5) - .5)) * step(.4, texture2D(tNoise, vec2(floor(a * 3.1831 + .5) * .137, .31)).g) ; totalEmissiveRadiance *= (.25 + 1.1 * n * n) * mix(.35, 1.6, t); }',
        gpu: { emissive: '{ let q = vW.xz - vec2f(' + AT.x.toFixed(1) + ', ' + AT.z.toFixed(1) + '); let a = atan2(q.x, q.y); let r = length(q); let n = N(q * .23 + uTime * .02); let t = ss(.35, .5, abs(fract(a * 3.1831 + .5) - .5)) * step(.4, T(tNoise, vec2f(floor(a * 3.1831 + .5) * .137, .31)).g); emissive *= (.25 + 1.1 * n * n) * mix(.35, 1.6, t); }' } });      // the twin, for WebGPU put(new THREE.RingGeometry(1.135, 1.262, 72, 1).rotateX(-Math.PI / 2), this.glow, 0, .004, 0).castShadow = false;
      // two long cloths, dyed in the same colour, eaten away below
      this.dye = surface(new THREE.MeshStandardMaterial({ color: '#7a1410', roughness: .92, metalness: 0, side: THREE.DoubleSide }), { key: 'dyed', vert: CLOTH, vertHead: 'uniform float uTime;', map: '{ vec2 u = vMapUvC; float n = texture2D(tNoise, u * vec2(.9, .5)).r, e = texture2D(tNoise, vec2(u.x * 1.7, .37)).g; if (u.y > .80 + (e - .3) * .38 || n > .80 && u.y > .45) discard; float hem = smoothstep(.40, .47, abs(u.x - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .18, .06), hem * .75) * (.45 + .8 * n) * (1. - .55 * u.y); }', head: 'varying vec2 vMapUvC;', patch: (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vMapUvC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMapUvC = vec2(uv.x, 1. - uv.y);').replace('float cy = uv.y', 'float cy = 1. - uv.y'); },
        gpu: { vary: { vMapUvC: (t) => Object.assign(t.varying(t.vec2(t.uv().x, t.uv().y.oneMinus()), 'vMapUvC'), { wgsl: 'vec2f' }) },      // the twin, for WebGPU; its shadow waves with it there, and has its holes
          pos: (t, at) => t.wgslFn('fn cloth(position: vec3f, uv: vec2f, uTime: f32) -> vec3f { var transformed = position; let cy = 1. - uv.y; let cx = uv.x - .5; transformed.z += (sin(cx * 9.) * .07 + sin(cx * 21. + cy * 2.) * .025) * (.35 + .65 * cy) + sin(uTime * .8 + cy * 3.2 + cx * 2.) * .035 * cy * cy; transformed.x += sin(uTime * .6 + cy * 2.) * .02 * cy * cy; return transformed; }')({ position: t.positionLocal, uv: t.uv(), uTime: at.uTime }),
          map: '{ let u = vMapUvC; let n = N(u * vec2f(.9, .5)); let e = T(tNoise, vec2f(u.x * 1.7, .37)).g; if (u.y > .80 + (e - .3) * .38 || (n > .80 && u.y > .45)) { discard; } let hem = ss(.40, .47, abs(u.x - .5)); diffuse = mix(diffuse, vec3f(.30, .18, .06), hem * .75) * (.45 + .8 * n) * (1. - .55 * u.y); }' } });
      for (const s of [-1, 1]) { const m = put(new THREE.PlaneGeometry(1.15, 4.3, 14, 26), this.dye, s * 2.36, 2.75, -3.72); m.rotation.y = -s * .12; put(new THREE.CylinderGeometry(.028, .028, 1.42, 8).rotateZ(Math.PI / 2), iron, s * 2.36, 4.9, -3.75).rotation.y = -s * .12; }
      const names = [...new Set(SET.map((q) => q[0]).filter(Boolean))], M = {}; await Promise.all(names.map(async (n) => { M[n] = await loadGLB(`${B}assets/models/${n}.glb`, { maxTex: Q.tex, aniso: 2, crease: 2, persistent: true }).catch(() => null); })); const mats = {}, W = new Wicks(new THREE.Group(), 160); W.begin(); g.updateMatrixWorld(true);
      for (const [n, x, z, yaw, s, y] of SET) { const q = M[n]; if (!q) continue; const m = put(cutGeo(q, 255, Math.min(2, Q.lod)), mats[n] ||= glowOf(modelMaterial, q, n, n === 't_wall_rose' ? .26 : 1), x, y, z); m.rotation.y = yaw; m.scale.setScalar(s); m.updateMatrixWorld(true); const c = CANDLES[n]; if (c) { q.geo.computeBoundingBox(); const b = q.geo.boundingBox; for (const [i, tip] of wicks(q.geo, [b.min.toArray(), b.max.toArray()], c[0]).entries()) W.put(m.matrixWorld.elements, tip, c[1], (x + 9) * .7 + z + i * .37); } }
      W.end(); W.mesh.removeFromParent(); g.add(W.mesh); /* the flames are reckoned in the world already */ st.S.add(g); return this;
    })().catch((e) => { this.made = null; throw e; }));
  }
  /** Into the round, or out of it. `st.yard` keeps the stains of the land where they are while the eye is elsewhere. */
  show(on, hall = false) {
    if (on === this.on) return; this.on = on; const st = this.st, c = Math.cos(st.yaw), s = Math.sin(st.yaw); this.g.visible = on; for (const l of this.lights) st.lights.remove(l); this.lights = [];
    if (on) { this.back = { yard: st.yard, at: st.at.clone(), zoom: st.zoom, pitch: st.pitch }; st.yard = { x: st.at.x, z: st.at.z }; st.aside({ ...MOOD, dir: [Math.sin(st.yaw - .80), 1.05, Math.cos(st.yaw - .80)] });
      for (const [model, x, z, , , y, l] of SET) if (l) {
        // Bring the existing fill up to eye level for the three-quarter pose.
        const face = hall && !model, across = face ? .65 : x, front = face ? 1.65 : z;
        this.lights.push(st.lights.add({
          x: AT.x + across * c + front * s, z: AT.z - across * s + front * c,
          y: y + l[0], p: l[1], r: l[2], ...l[3],
          ...(face ? { y: 1.75, p: 19, r: 6.5, c: [1, .86, .72] } : {})
        }));
      }
    }
    else { st.yard = this.back.yard; st.aside(null); st.at.copy(this.back.at); st.aim.copy(this.back.at); st.zoom = this.back.zoom; }
  }
  /** Dust that hangs in the light, and now and then a spark. */
  update(dt) { this.em = (this.em || 0) + dt; if (!this.on || this.em < .09) return; this.em = 0; const P = this.st.fx.p, r = (a) => (Math.random() - .5) * a; P.one({ x: AT.x + r(7), y: .1 + Math.random() * 3.4, z: AT.z + r(7), vx: r(.12), vy: .04 + Math.random() * .1, vz: r(.12), s: .010 + Math.random() * .012, c: [1.3, .75, .35], a: .8, life: 4 + Math.random() * 3, t: 33, add: 1, fade: .4 }); if (Math.random() < .16) P.one({ x: AT.x + r(5), y: 0, z: AT.z + r(5), vx: r(.5), vy: .7 + Math.random() * .6, vz: r(.5), s: .02, c: [7, 2.4, .5], life: 2.4, t: 5, g: -.2, d: .5 }); }
  /** The colour of the hero: in the groove and in the cloth. */
  dress(css) { if (!this.glow) return; const c = new THREE.Color(css); this.glow.emissive.copy(c).multiplyScalar(2.2); const h = {}; c.getHSL(h); this.dye.color.setHSL(h.h, Math.min(.85, h.s * .9 + .1), .16 + h.l * .10); }
}
