// Poses models for the review viewer: attach() gives the Paladin his arms, pose() runs a clip to a moment in time (walk/run for the gait).
import * as THREE from 'three';
import { Rig } from './rig.js';
import { CREATURES } from './creatures.js';
import { loadGLB, instance } from '../core/glb.js';
import { armHero } from './arms.js';

const mat = (g) => new THREE.MeshStandardMaterial({ map: g.tex.base, normalMap: g.tex.normal, roughnessMap: g.tex.orm, metalnessMap: g.tex.orm, aoMap: g.tex.orm, metalness: 1, roughness: 1, emissiveMap: g.tex.emissive || null, emissive: g.tex.emissive ? '#fff' : '#000', emissiveIntensity: 3 });
export async function attach(name, o, scene) {
  name = name.split('~')[0].replace('_body', ''); o.def = CREATURES[name]; if (!o.def) return; o.make = () => new Rig(o, o.def, o.g);
  if (name === 'paladin') { const [h, s] = await Promise.all(['paladin_hammer', 'paladin_shield'].map((n) => loadGLB(`../../assets/models/${n}.glb`))); o.arms = armHero(o, instance(h, mat(h)).mesh, instance(s, mat(s)).mesh); o.arms.hammer.castShadow = o.arms.shield.castShadow = true; }
}
export function pose(name, o, clip, t) {
  if (!o.def) return; const r = o.make(), dt = 1 / 60; r.seed = 3; r.t = 7; r.ph = 0; const st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null, fuse: clip === 'fuse' ? t : 0 }, G = o.def.gait;
  if (clip === 'walk' || clip === 'run') { const v = clip === 'walk' ? G.walk : (G.runAt || G.walk * 2.4); st.vz = v; r.ph = t; r.moveW = 1; r.run = clip === 'run' ? 1 : 0; for (let i = 0; i < 40; i++) { r.ph = t - v * dt * (39 - i) / 2; r.update(dt, st); } r.ph = t; r.update(1e-4, st); } else { for (let i = 0; i < 30; i++) r.update(dt, st); if (clip !== 'idle') { r.play(clip, { fade: .05 }); for (let s = 0; s < t; s += dt) r.update(dt, st); } }
  o.root.position.set(0, 0, 0); o.root.updateMatrixWorld(true); if (o.arms) o.arms.update(r); o.root.updateMatrixWorld(true);
}
