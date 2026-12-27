// Poses models for the review viewer: attach() arms heroes, pose() runs a clip to a moment in time (walk/run for the gait).
import * as THREE from 'three';
import { Rig } from './rig.js';
import { CREATURES } from './creatures.js';
import { all } from '../lands/bring.js';
import { HEROES, FOLK } from './heroes.js';
import { BEASTS, rigOf } from './beasts.js';
import { SERVANTS } from './servants.js';
import { SMITH } from './smithrig.js';
import { loadGLB, instance } from '../core/glb.js';
import { arm } from './arms.js';
import { KIT_HANDS } from '../data/hands.js';
import { need, move, setsOf } from './motion.js';
import { cut, take } from './cuts.js';
import { gestureOf, setsFor } from '../skills/gestures.js';
import { CLASS_SKILLS } from '../data/skills.js';

const mat = (g) => new THREE.MeshStandardMaterial({ map: g.tex.base, normalMap: g.tex.normal, roughnessMap: g.tex.orm, metalnessMap: g.tex.orm, metalness: 1, roughness: 1 });
export async function attach(name, o) {
  if (BEASTS[name] && o.g.bones.length > 1) { o.def = BEASTS[name]; o.rig = rigOf(o, o.def, o.g); return; }
  if (name === 'npc_smith') { await SMITH.ready(); o.def = SMITH; o.rig = rigOf(o, SMITH, o.g); return; }
  if (!CREATURES[name]) await all(); const cls = o.g.extras.cls; o.def = cls && HEROES[cls] ? HEROES[cls] : SERVANTS[name] || CREATURES[name] || FOLK; const mo = new URLSearchParams(location.search).get('sets'); await need([...setsOf(o.def), ...(cls && HEROES[cls] ? setsFor(cls) : []), ...(mo ? mo.split('.') : [])]); const R = o.rig = (o.def.kind ? rigOf : (a, b, c) => new Rig(a, b, c))(o, o.def, o.g);
  if (cls && HEROES[cls]) { const k = KIT_HANDS[cls], get = async (n, s = 1) => { if (!n) return null; const g = await loadGLB(`../../assets/models/w_${n}.glb`).catch(() => null); if (!g) return null; const m = instance(g, null).mesh; m.material = mat(g); m.scale.setScalar(s); m.castShadow = true; return m; }; const w = await get(k.show[0], k.scale), l = await get(k.show[1], k.scaleL ?? k.scale), b = await get(k.show[2]); o.arms = arm(o, R, { R: w, L: l, back: b }, k.off); }
}
/** An animal, posed: a gait by its name (walk, trot, run; fly, hover, glide), 'walk@' the same in a turn, a clip, idle, or perch and perch/clip; the time of a gait is where in its round it is. */
function poseBeast(o, clip, t) {
  const r = o.rig, dt = 1 / 60, D = o.def, st = o.st = { x: 0, y: D.air || 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null }; r.layers.length = 0; r.st.yaw0 = undefined; r.moveW = r.run = r.look = 0; r.k.fill(0); r.ph = 0; r.seed = 3; r.t = 7; r.rest = 99; r.g = 0; r.dY = r.dP = 0; r.by = null; r.reset?.(); r.spr.forEach((s) => (s.on = false)); if (D.air && /^perch/.test(clip)) { st.y = 0; clip = clip.split('/')[1] || 'idle'; }
  const m = /^([a-z]+)(@?)$/.exec(clip), g = m && [...(D.gaits || []), ...(D.air ? [{ n: 'fly', v: D.speed }, { n: 'hover', v: 0 }, { n: 'glide', v: D.speed }] : [])].find((q) => q.n === m[1]), step = (d = dt) => { st.yaw += (st.w || 0) * d; st.vx = Math.sin(st.yaw) * (st.v || 0); st.vz = Math.cos(st.yaw) * (st.v || 0); st.x += st.vx * d; st.z += st.vz * d; if (g?.n === 'glide') r.seed = 3 - r.t * .45, r.gl = 1; r.update(d, st); }, ph = () => (D.air ? r.wing : r.ph);
  if (g) { st.v = g.v; st.w = m[2] ? 1.6 : 0; for (let i = 0; i < 70; i++) step(); for (let i = 0; i < 600; i++) { const a = ph(); step(dt / 3); let d = t - a, e = ph() - a; d -= Math.floor(d); e -= Math.floor(e); if (d <= e) break; } } else { for (let i = 0; i < 60; i++) step(); if (clip !== 'idle') { r.play(clip, { fade: r.clips[clip]?.fade ?? .05 }); for (let s = 0; s < t; s += dt) step(); } else for (let s = 0; s < t; s += dt) step(); }
  o.root.position.set(0, g ? 0 : st.y, 0); o.root.rotation.y = 0; o.root.updateMatrixWorld(true);
}
/** The one who plays whole clips: 'walk' by how far round, any other by its seconds. */
function poseBook(o, clip, t) { const r = o.rig, st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null }; r.reset(); r.moveW = r.it = 0; if (clip === 'walk') { st.vz = r.clips.walk.v; r.moveW = 1; r.ph = t; } else if (r.clips[clip]) { const l = r.play(clip, { fade: .01, at: t, hold: true }); l.w = 1; } r.update(1e-4, st); o.root.updateMatrixWorld(true); }
export function pose(name, o, clip, t) {
  if (!o.def) return; if (o.def.gaits) return poseBeast(o, clip, t); if (o.def === SMITH) return poseBook(o, clip, t); const r = o.rig, dt = 1 / 60; r.layers.length = 0; r.cur.fill(0); r.k.fill(0); r.moveW = r.run = 0; r.seed = 3; r.t = 7; r.ph = 0; const st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null, fuse: clip === 'fuse' ? t : 0 }, G = o.def.gait;
  const step = (d) => { r.update(d, st); if (o.arms) { o.root.updateMatrixWorld(true); o.arms.update(d); } };
  if (r.V) { r.V.idle = null; r.lean = null; } const way = /^(walk|run)([fblr]?)$/.exec(clip);                                      // walkl: walking to its left; set/name: a recorded move as it is; $7: the gesture of the class's 7th skill (b: its second), a time below 0 counts in moments
  if (way) { const v = way[1] === 'walk' ? G.walk : (G.runAt || G.walk * 2.4), d = way[2]; st.vz = d === 'l' || d === 'r' ? 0 : d === 'b' ? -v : v; st.vx = d === 'l' ? v : d === 'r' ? -v : 0; r.moveW = 1; r.run = way[1] === 'run' ? 1 : 0; for (let i = 0; i < 40; i++) step(dt); r.ph = t; step(1e-4); } else { for (let i = 0; i < 40; i++) step(dt); if (clip !== 'idle') { if (clip.includes('/')) { const m = move(clip); if (m) r.learn(clip, take(clip, 0, m.dur, { full: true, hold: true })); } if (clip[0] === '!') r.learn(clip, cut(clip.slice(1))); const sk = /^\$(\d+)([a-c]?)$/.exec(clip); if (sk) { const cls = o.g.extras.cls, k = CLASS_SKILLS[cls][+sk[1]], g = gestureOf(cls, k, null, o.def.clips.cast), c = g?.['abc'.indexOf(sk[2] || 'a')]; if (!c) { return; } r.learn(clip, c); if (t < 0) t = -t * c.ev.at(-1)[0]; } r.play(clip, { fade: r.clips[clip]?.fade ?? .05 }); for (let s = 0; s < t; s += dt) step(dt); } }
  o.root.position.set(0, 0, 0); o.root.updateMatrixWorld(true); if (o.arms) o.arms.update(1e-4); o.root.updateMatrixWorld(true);
}
