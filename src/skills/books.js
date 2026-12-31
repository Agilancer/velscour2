// Which book holds a class's skills. A book is only fetched when somebody plays the class. A look belongs to a skill by its name.
// A book may name weapon models it wants as solids (export const models = ['sun_mace']): they are shapes then, as 'glb:sun_mace', one metre high, standing on the origin.
import * as THREE from 'three';
import { CLASS_SKILLS } from '../data/skills.js';
import { cutGeo } from '../game/body.js';
const LOOKS = new Map(), SIGNS = {}, HAVE = ['paladin', 'dragoon', 'necromancer', 'barbarian', 'ranger', 'wizard', 'totem_master', 'death_knight', 'monk', 'rogue', 'arcane_sorcerer', 'carrion_witch', 'vampire', 'ninja', 'boomerang_knight', 'lancer', 'dragon_knight', 'gunner', 'bard', 'slime_lord'], asked = {};
/** Fetch a class's looks: done before the class is dressed. */
export async function openBook(cls, G) {
  if (!HAVE.includes(cls)) return;
  const models = await (asked[cls] ||= import(`./${cls}.js`).then((m) => {
    bind(cls, m.default); SIGNS[cls] = { signature: m.signature, ultimate: m.ultimate }; for (const w in SIGNS[cls]) if (SIGNS[cls][w]) SIGNS[cls][w].key = `${cls}.${w}`;
    return m.models || [];
  }));
  if (!G) return;
  // A book's geometry is independent, but painted statues still need this land's textures.
  await Promise.all(models.map(async (n) => {
    const f = /^(t|beast|kn|minion)_/.test(n) ? n : 'w_' + n, key = 'glb:' + n;
    const W = G.wardrobe;
    if (!W.has(f)) await W.fetch([f]).catch(() => {});
    if (W.has(f) && !G.fx.f.models[key]) G.fx.f.model(key, solid(W.ready[f]));
  }));
}
export function bind(cls, book) { for (const k of CLASS_SKILLS[cls]) if (book[k.name]) LOOKS.set(k.id, book[k.name]); }
export const lookOf = (k) => LOOKS.get(k.id);
/** How a class's signature and its great stroke look: `export const signature`, `export const ultimate` in its book (see docs/SKILLS.md). */
export const signOf = (cls) => SIGNS[cls]?.signature, greatOf = (cls) => SIGNS[cls]?.ultimate;
/** The bare geometry of a loaded model, a metre high, its foot at the origin. */
function solid(model) {
  const g = cutGeo(model, 255, 1), P = g.attributes.position, N = g.attributes.normal, n = P.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3), o = new THREE.BufferGeometry(); let lo = 1e9, hi = -1e9; for (let i = 0; i < n; i++) { const y = P.getY(i); if (y < lo) lo = y; if (y > hi) hi = y; } const s = 1 / (hi - lo);
  for (let i = 0; i < n; i++) { p[i * 3] = P.getX(i) * s; p[i * 3 + 1] = (P.getY(i) - lo) * s; p[i * 3 + 2] = P.getZ(i) * s; q[i * 3] = N.getX(i); q[i * 3 + 1] = N.getY(i); q[i * 3 + 2] = N.getZ(i); } o.setAttribute('position', new THREE.BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.BufferAttribute(q, 3)); const [a, c] = g.lod || [0, g.index.count]; o.setIndex(new THREE.BufferAttribute(g.index.array.slice(a, a + c), 1)); /* one of the three levels that lie one behind the other in the file: without this all three were drawn in one place */ return o;
}
