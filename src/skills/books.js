// Which book holds a class's skills. A book is only fetched when somebody plays the class. A look belongs to a skill by its name.
// A book may name weapon models it wants as solids (export const models = ['sun_mace']): they are shapes then, as 'glb:sun_mace', one metre high, standing on the origin.
import * as THREE from 'three';
import { CLASS_SKILLS } from '../data/skills.js';
import { cutGeo } from '../game/body.js';
const LOOKS = new Map(), HAVE = ['paladin'], asked = {};
/** Fetch a class's looks: done before the class is dressed. */
export const openBook = (cls, G) => (asked[cls] ||= HAVE.includes(cls) ? import(`./${cls}.js`).then(async (m) => { bind(cls, m.default); if (G) await Promise.all((m.models || []).map((n) => G.wardrobe.fetch(['w_' + n]).then(() => G.fx.f.model('glb:' + n, solid(G.wardrobe.ready['w_' + n]))).catch(() => {}))); }) : Promise.resolve());
export function bind(cls, book) { for (const k of CLASS_SKILLS[cls]) if (book[k.name]) LOOKS.set(k.id, book[k.name]); }
export const lookOf = (k) => LOOKS.get(k.id);
/** The bare geometry of a loaded model, a metre high, its foot at the origin. */
function solid(model) {
  const g = cutGeo(model, 255, 1), P = g.attributes.position, N = g.attributes.normal, n = P.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3), o = new THREE.BufferGeometry(); let lo = 1e9, hi = -1e9; for (let i = 0; i < n; i++) { const y = P.getY(i); if (y < lo) lo = y; if (y > hi) hi = y; } const s = 1 / (hi - lo);
  for (let i = 0; i < n; i++) { p[i * 3] = P.getX(i) * s; p[i * 3 + 1] = (P.getY(i) - lo) * s; p[i * 3 + 2] = P.getZ(i) * s; q[i * 3] = N.getX(i); q[i * 3 + 1] = N.getY(i); q[i * 3 + 2] = N.getZ(i); } o.setAttribute('position', new THREE.BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.BufferAttribute(q, 3)); o.setIndex(g.index.clone()); return o;
}
