// Poses models for the review viewer: attach() arms heroes, pose() runs a clip to a moment in time (walk/run for the gait).
import * as THREE from 'three';
import { Rig } from './rig.js';
import { CREATURES } from './creatures.js';
import { HEROES, FOLK } from './heroes.js';
import { loadGLB, instance } from '../core/glb.js';
import { arm } from './arms.js';
import { KIT_HANDS } from '../data/hands.js';
import { need, move, setsOf } from './motion.js';
import { cut, take } from './cuts.js';
import { gestureOf, setsFor } from '../skills/gestures.js';
import { CLASS_SKILLS } from '../data/skills.js';

const mat = (g) => new THREE.MeshStandardMaterial({ map: g.tex.base, normalMap: g.tex.normal, roughnessMap: g.tex.orm, metalnessMap: g.tex.orm, metalness: 1, roughness: 1 });
export async function attach(name, o) {
  const cls = o.g.extras.cls; o.def = cls && HEROES[cls] ? HEROES[cls] : CREATURES[name] || FOLK; const mo = new URLSearchParams(location.search).get('sets'); await need([...setsOf(o.def), ...(cls && HEROES[cls] ? setsFor(cls) : []), ...(mo ? mo.split('.') : [])]); const R = o.rig = new Rig(o, o.def, o.g);
  if (cls && HEROES[cls]) { const k = KIT_HANDS[cls], get = async (n, s = 1) => { if (!n) return null; const g = await loadGLB(`../../assets/models/w_${n}.glb`).catch(() => null); if (!g) return null; const m = instance(g, null).mesh; m.material = mat(g); m.scale.setScalar(s); m.castShadow = true; return m; }; const w = await get(k.show[0], k.scale), l = await get(k.show[1], k.scaleL ?? k.scale), b = await get(k.show[2]); o.arms = arm(o, R, { R: w, L: l, back: b }, k.off); }
}
export function pose(name, o, clip, t) {
  if (!o.def) return; const r = o.rig, dt = 1 / 60; r.layers.length = 0; r.cur.fill(0); r.k.fill(0); r.moveW = r.run = 0; r.seed = 3; r.t = 7; r.ph = 0; const st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null, fuse: clip === 'fuse' ? t : 0 }, G = o.def.gait;
  const step = (d) => { r.update(d, st); if (o.arms) { o.root.updateMatrixWorld(true); o.arms.update(d); } };
  if (r.V) { r.V.idle = null; r.lean = null; } const way = /^(walk|run)([fblr]?)$/.exec(clip);                                      // walkl: walking to its left; set/name: a recorded move as it is; $7: the gesture of the class's 7th skill (b: its second), a time below 0 counts in moments
  if (way) { const v = way[1] === 'walk' ? G.walk : (G.runAt || G.walk * 2.4), d = way[2]; st.vz = d === 'l' || d === 'r' ? 0 : d === 'b' ? -v : v; st.vx = d === 'l' ? v : d === 'r' ? -v : 0; r.moveW = 1; r.run = way[1] === 'run' ? 1 : 0; for (let i = 0; i < 40; i++) step(dt); r.ph = t; step(1e-4); } else { for (let i = 0; i < 40; i++) step(dt); if (clip !== 'idle') { if (clip.includes('/')) { const m = move(clip); if (m) r.learn(clip, take(clip, 0, m.dur, { full: true, hold: true })); } if (clip[0] === '!') r.learn(clip, cut(clip.slice(1))); const sk = /^\$(\d+)([a-c]?)$/.exec(clip); if (sk) { const cls = o.g.extras.cls, k = CLASS_SKILLS[cls][+sk[1]], g = gestureOf(cls, k, null, o.def.clips.cast), c = g?.['abc'.indexOf(sk[2] || 'a')]; if (!c) { return; } r.learn(clip, c); if (t < 0) t = -t * c.ev.at(-1)[0]; } r.play(clip, { fade: r.clips[clip]?.fade ?? .05 }); for (let s = 0; s < t; s += dt) step(dt); } }
  o.root.position.set(0, 0, 0); o.root.updateMatrixWorld(true); if (o.arms) o.arms.update(1e-4); o.root.updateMatrixWorld(true);
}
