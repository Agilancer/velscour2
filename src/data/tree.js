// The Flayed God as the game knows it: its points, what touches what, the shortest way between any two, and how a whole body of nails is planned for a build.
// The points come baked (tree_at.js, made from god.js by tools/tree/bake.mjs). A nail's name (its id) is all a save has to keep.
import { PARTS, FLAG } from './god.js';
import { ROWS, TEXTS, LINKS, KINDS, PARTLIST } from './tree_at.js';
import { say } from './power.js';

export const MOST_STIGMATA = 5, NAILS = 120;
export const N = [], BY = {}, EDGES = [];
ROWS.forEach(([id, k, p, x, y, t, name, own, school], i) => { const m = { i, id, kind: KINDS[k], part: PARTLIST[p], x, y, text: TEXTS[t] || '', to: [] }; if (name) m.name = name; if (own) { m.own = own; m.school = school; } if (m.kind === 'brand') m.cls = id.slice(6); N.push(m); BY[id] = m; });
for (let i = 0; i < LINKS.length; i += 2) { const a = LINKS[i], b = LINKS[i + 1]; EDGES.push([a, b]); N[a].to.push(b); N[b].to.push(a); }
export const GREAT = {}, STIGMA = {}; for (const m of N) { if (m.kind === 'great') GREAT[m.name] = m; if (m.kind === 'stigma') STIGMA[m.name] = m; }
export const BOX = N.reduce((b, m) => ({ x0: Math.min(b.x0, m.x), y0: Math.min(b.y0, m.y), x1: Math.max(b.x1, m.x), y1: Math.max(b.y1, m.y) }), { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
/** Another's brand is a nail like any other: it may be walked over, and it opens that class's four great nails to a stranger. */
export const STOLEN = 'dmg+8 lifeP+5 res+2';
for (const m of N) if (m.kind === 'brand') { m.text = STOLEN; m.name = 'A stolen brand'; }
export const words = (m) => say(m.text || '', FLAG);
export { PARTS, FLAG };

// ------------------------------------------------------------------------------------------------ driving nails
/** Which parts are awake: {part: 0, 1 or 2}. */
export const WAKE = [12, 26];
export function awake(ids) { const n = {}; for (const id of ids) { const m = BY[id]; if (m) n[m.part] = (n[m.part] || 0) + 1; } const o = {}; for (const p in n) o[p] = { n: n[p], up: WAKE.filter((q) => n[p] >= q).length }; return o; }
/** Every line of power that a set of nails gives. */
export function powersOf(ids) { const L = []; for (const id of ids) { const m = BY[id]; if (m?.text) L.push([m.name || null, m.text, m.kind]); } const A = awake(ids); for (const p in A) for (let i = 0; i < A[p].up; i++) L.push([PARTS[p].name + ' wakes', PARTS[p].wake[i], 'wake']); return L; }
/** May a nail go here? It must touch the brand or another nail. */
export function can(cls, ids, id) { const m = BY[id]; if (!m || ids.includes(id) || m.cls === cls) return false; if (m.kind === 'stigma' && ids.filter((q) => BY[q]?.kind === 'stigma').length >= MOST_STIGMATA) return false; const have = new Set(ids.map((q) => BY[q]?.i)); have.add(BY['brand.' + cls].i); return m.to.some((j) => have.has(j)); }
/** Can this nail be pulled without cutting others off? */
export function loose(cls, ids, id) { const have = new Set(ids.filter((q) => q !== id).map((q) => BY[q].i)), start = BY['brand.' + cls].i, seen = new Set([start]), Q = [start]; while (Q.length) for (const j of N[Q.pop()].to) if (have.has(j) && !seen.has(j)) { seen.add(j); Q.push(j); } return seen.size === have.size + 1; }
/** The cheapest way from what is already nailed to a node; worth(node) in 0..1 makes a way through better nerves a little shorter. Stigmata on the way are not walked through. */
export function path(cls, ids, goal, worth) {
  const start = [BY['brand.' + cls].i, ...ids.map((q) => BY[q].i)], end = BY[goal].i, D = new Float64Array(N.length).fill(1e9), P = new Int32Array(N.length).fill(-1), Q = []; for (const i of start) { D[i] = 0; Q.push(i); } const done = new Uint8Array(N.length);
  for (;;) { let b = -1, bi = -1; for (let k = 0; k < Q.length; k++) if (b < 0 || D[Q[k]] < D[b]) { b = Q[k]; bi = k; } if (b < 0) return null; Q.splice(bi, 1); if (done[b]) continue; done[b] = 1; if (b === end) break; for (const j of N[b].to) { const m = N[j]; if (done[j] || (m.kind === 'stigma' && j !== end)) continue; const d = D[b] + 1 - (worth ? Math.min(.35, worth(m) * .35) : 0); if (d < D[j]) { D[j] = d; P[j] = b; Q.push(j); } } }
  const out = []; for (let i = end; D[i] > 0; i = P[i]) out.push(N[i].id); return out.reverse();
}
/** A whole body for a build: its named goals in order, then whatever near by is worth most to it. Returns the nails in the order to drive them. */
export function plan(cls, goals, worth, points = NAILS) {
  const ids = [], has = new Set(), add = (L) => { for (const id of L) if (!has.has(id)) { has.add(id); ids.push(id); } }; for (const g of goals) { const m = GREAT[g] || STIGMA[g] || BY[g]; if (!m) throw new Error(`no such place on the god: ${g}`); if (has.has(m.id)) continue; const p = path(cls, ids, m.id, worth); if (p && ids.length + p.length <= points) add(p); }
  let guard = 0; while (ids.length < points && guard++ < 200) {
    // every organ within reach, whole or in part: worth for each nail
    let best = null, bv = 0; const have = new Set(ids.map((q) => BY[q].i)); have.add(BY['brand.' + cls].i); const D = new Map([...have].map((i) => [i, 0])), P = new Map(), Q = [...have]; for (let h = 0; h < Q.length; h++) { const i = Q[h], d = D.get(i); if (d >= 11) continue; for (const j of N[i].to) if (!D.has(j) && N[j].kind !== 'stigma') { D.set(j, d + 1); P.set(j, i); Q.push(j); } }
    for (const [i, d] of D) { if (!d) continue; const m = N[i]; if (m.kind !== 'great' && d > 1) continue; let v = 0, c = 0; for (let j = i; D.get(j) > 0; j = P.get(j)) { v += worth(N[j]); c++; } if (ids.length + c > points) continue; v /= c; if (v > bv) { bv = v; best = i; } } if (best === null) break; const L = []; for (let j = best; D.get(j) > 0; j = P.get(j)) L.push(N[j].id); add(L.reverse());
  }
  return ids.slice(0, points);
}
