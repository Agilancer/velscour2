// Poses models for the review viewer: attach() arms heroes, pose() runs a clip to a moment in time (walk/run for the gait).
import * as THREE from 'three';
import { Rig } from './rig.js';
import { CREATURES } from './creatures.js';
import { HEROES, FOLK } from './heroes.js';
import { loadGLB, instance } from '../core/glb.js';
import { arm } from './arms.js';
import { KIT_HANDS } from '../data/hands.js';

const mat = (g) => new THREE.MeshStandardMaterial({ map: g.tex.base, normalMap: g.tex.normal, roughnessMap: g.tex.orm, metalnessMap: g.tex.orm, metalness: 1, roughness: 1 });
export async function attach(name, o) {
  const cls = o.g.extras.cls; o.def = cls && HEROES[cls] ? HEROES[cls] : CREATURES[name] || FOLK; const R = o.rig = new Rig(o, o.def, o.g);
  if (cls && HEROES[cls]) { const k = KIT_HANDS[cls], get = async (n, s = 1) => { if (!n) return null; const g = await loadGLB(`../../assets/models/w_${n}.glb`).catch(() => null); if (!g) return null; const m = instance(g, null).mesh; m.material = mat(g); m.scale.setScalar(s); m.castShadow = true; return m; }; const w = await get(k.show[0], k.scale), l = await get(k.show[1], k.scaleL ?? k.scale), b = await get(k.show[2]); o.arms = arm(o, R, { R: w, L: l, back: b }, k.off); }
}
export function pose(name, o, clip, t) {
  if (!o.def) return; const r = o.rig, dt = 1 / 60; r.layers.length = 0; r.cur.fill(0); r.k.fill(0); r.moveW = r.run = 0; r.seed = 3; r.t = 7; r.ph = 0; const st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null, fuse: clip === 'fuse' ? t : 0 }, G = o.def.gait;
  const step = (d) => { r.update(d, st); if (o.arms) { o.root.updateMatrixWorld(true); o.arms.update(d); } };
  if (clip === 'walk' || clip === 'run') { const v = clip === 'walk' ? G.walk : (G.runAt || G.walk * 2.4); st.vz = v; r.moveW = 1; r.run = clip === 'run' ? 1 : 0; for (let i = 0; i < 40; i++) step(dt); r.ph = t; step(1e-4); } else { for (let i = 0; i < 40; i++) step(dt); if (clip !== 'idle') { r.play(clip, { fade: .05 }); for (let s = 0; s < t; s += dt) step(dt); } }
  o.root.position.set(0, 0, 0); o.root.updateMatrixWorld(true); if (o.arms) o.arms.update(1e-4); o.root.updateMatrixWorld(true);
}
