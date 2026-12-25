// Turns the words of god.js into a body: where every nerve, organ, brand, wound and stigma lies and what is joined to what. It takes a second or two, so the game
// never does it: tools/tree/bake.mjs runs this and writes src/data/tree_at.js, which tree.js reads. After any change to god.js: node tools/tree/bake.mjs
import { PARTS, WHEELS, STIGMATA, BRANDS } from './god.js';

const K = 1.72, STEP = 150, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const N = [], BY = {}, WHEEL = [], EDGES = [];
const node = (o) => { o.i = N.length; o.to = []; N.push(o); BY[o.id] = o; return o; };
const join = (a, b) => { if (a === b || a.to.includes(b.i)) return; a.to.push(b.i); b.to.push(a.i); EDGES.push([a.i, b.i]); };

// ------------------------------------------------------------------------------------------------ the nerves
/** The chest is drawn wider than a man's and the arms shorter, or there would be no room for what is in it. */
const put = ([x, y]) => { const a = Math.abs(x), s = Math.sign(x); return { x: s * (a < 900 ? a * 1.42 : 1278 + (a - 900) * .80) * K, y: (y > -900 && y < 1050 ? y * 1.12 : y <= -900 ? y - 108 : y + 126) * K }; };
const ways = [];
for (const key in PARTS) {
  const P = PARTS[key], part = P.part || key, small = PARTS[part].small; P.ways.forEach((W, w) => {
    const L = [], pts = W.map(put); for (let s = 0; s < pts.length - 1; s++) { const a = pts[s], b = pts[s + 1], n = Math.max(1, Math.round(dist(a, b) / STEP)); for (let i = s ? 1 : 0; i <= n; i++) L.push({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n, corner: i === 0 || i === n }); }
    // a nerve hangs in a soft curve, not in straight lines
    for (let k = 0; k < 3; k++) for (let i = 1; i < L.length - 1; i++) { L[i].x = (L[i - 1].x + L[i].x * 2 + L[i + 1].x) / 4; L[i].y = (L[i - 1].y + L[i].y * 2 + L[i + 1].y) / 4; }
    let last = null; const line = L.map((q, i) => { const old = N.find((m) => m.kind === 'nerve' && dist(m, q) < (i === 0 || i === L.length - 1 ? STEP * .72 : STEP * .42)); const m = old || node({ id: `${key}${w || ''}.${i}`, kind: 'nerve', part, x: q.x, y: q.y, text: small }); if (last) join(last, m); last = m; return m; }); ways.push({ key, part, w, line });
  });
}
const wayOf = (key, w = 0) => ways.find((q) => q.key === key && q.w === w).line;

// ------------------------------------------------------------------------------------------------ the brands
const solid = [];                                                                     // circles nothing else may lie on: {x, y, r, home}
for (const cls in BRANDS) {
  const B = BRANDS[cls], [key, w, u] = B.at, line = wayOf(key, w), i = Math.max(1, Math.min(line.length - 2, Math.round(u * (line.length - 1)))); let m = line[i]; for (let j = 0; m.kind === 'brand' && j < 9; j++) m = line[Math.min(line.length - 2, i + j + 2)];
  m.kind = 'brand'; m.cls = cls; delete BY[m.id]; m.id = 'brand.' + cls; BY[m.id] = m; m.text = ''; const a = line[Math.max(0, line.indexOf(m) - 1)], b = line[Math.min(line.length - 1, line.indexOf(m) + 1)], yaw = Math.atan2(b.y - a.y, b.x - a.x);
  B.arms.forEach((arm, k) => { const [sm, great] = arm.split('|'), smalls = sm.split('/'), t = yaw + [.95, Math.PI - .95, Math.PI + .95, -.95][k], q = great.indexOf(': '); let last = m; for (let j = 1; j <= 2; j++) { const n = node({ id: `${cls}.${k}.${j}`, kind: 'small', part: m.part, x: m.x + Math.cos(t) * j * 82, y: m.y + Math.sin(t) * j * 82, text: smalls[(j - 1) % smalls.length], own: cls }); join(last, n); last = n; } const g = node({ id: `${cls}.${k}`, kind: 'great', part: m.part, x: m.x + Math.cos(t) * 262, y: m.y + Math.sin(t) * 262, name: great.slice(0, q), text: great.slice(q + 2), own: cls, school: k }); join(last, g); });
  solid.push({ x: m.x, y: m.y, r: 300, fixed: true });
}

// ------------------------------------------------------------------------------------------------ the organs
/** Shapes, drawn with the gate at the left and the body of the organ to the right. Each returns {r, at: [[x, y, great?]], edges, gates}. */
const TAU = Math.PI * 2, SHAPE = {
  ring: (g) => { const n = 8, r = 118, at = [], e = []; for (let i = 0; i < n; i++) { const a = Math.PI + i / n * TAU; at.push([Math.cos(a) * r, Math.sin(a) * r]); e.push([i, (i + 1) % n]); } at.push([0, 0, 0]); e.push([4, 8]); if (g > 1) { at[2] = [at[2][0], at[2][1] * 1.0, 1]; } return { r: 150, at, e, gate: 0 }; },
  eye: (g) => { const at = [[-165, 0]], e = [], m = 3; for (const s of [-1, 1]) { let p = 0; for (let i = 1; i <= m; i++) { const u = i / (m + 1), x = -165 + 330 * u; at.push([x, s * Math.sin(u * Math.PI) * 92]); e.push([p, at.length - 1]); p = at.length - 1; } e.push([p, 'far']); } const far = at.length; at.push([165, 0]); for (const q of e) if (q[1] === 'far') q[1] = far; at.push([g > 1 ? -34 : 0, 0, 0]); e.push([2, at.length - 1]); if (g > 1) { at.push([42, 0, 1]); e.push([5, at.length - 1]); } return { r: 175, at, e, gate: 0, gate2: far }; },
  spiral: (g) => { const at = [], e = [], n = 9; for (let i = 0; i < n; i++) { const a = Math.PI + i * .74, r = 150 - i * 13.5; at.push([Math.cos(a) * r, Math.sin(a) * r]); if (i) e.push([i - 1, i]); } at.push([0, 0, 0]); e.push([n - 1, n]); if (g > 1) at[4] = [...at[4], 1]; return { r: 172, at, e, gate: 0 }; },
  chain: (g) => { const at = [], e = []; for (let i = 0; i < 5; i++) { at.push([-160 + i * 72, Math.sin(i * 1.5) * 26]); if (i) e.push([i - 1, i]); } at.push([200, 0, 0]); e.push([4, 5]); if (g > 1) { at.push([-160 + 2 * 72, -92, 1]); e.push([2, 6]); } return { r: 165, at, e, gate: 0, long: true }; },
  fan: (g) => { const at = [[-160, 0], [-88, 0]], e = [[0, 1]]; for (let k = 0; k < g; k++) { const a = (k - (g - 1) / 2) * (g > 2 ? .82 : 1.0); let p = 1; for (let j = 1; j <= 2; j++) { at.push([-88 + Math.cos(a) * j * 78, Math.sin(a) * j * 78]); e.push([p, at.length - 1]); p = at.length - 1; } at.push([-88 + Math.cos(a) * 246, Math.sin(a) * 246, k]); e.push([p, at.length - 1]); } return { r: 185, at, e, gate: 0 }; },
  claw: (g) => { const at = [[-150, 0], [-76, 0]], e = [[0, 1]]; for (let k = 0; k < 2; k++) { const s = k ? 1 : -1; let p = 1; for (let j = 1; j <= 3; j++) { const u = j / 3.5, x = -76 + Math.sin(u * 1.9) * 165, y = s * (Math.sin(u * Math.PI * .9) * 104 + 10); at.push([x, y]); e.push([p, at.length - 1]); p = at.length - 1; } at.push([-76 + Math.sin(1.9) * 165 - (g > k ? 34 : 0) + 22, s * 34, g > k ? k : null]); e.push([p, at.length - 1]); } return { r: 168, at, e, gate: 0 }; },
};
const perPart = {}; WHEELS.forEach((l) => { const [name, part, shape, small, ...greats] = l.split('|'); (perPart[part] ||= []).push({ name, part, shape, small: small.split('/'), greats: greats.map((g) => { const i = g.indexOf(': '); return [g.slice(0, i), g.slice(i + 2)]; }) }); });
const stig = STIGMATA.map((l) => { const [name, part, text] = l.split('|'); return { name, part, text, stigma: true }; }); for (const s of stig) (perPart[s.part] ||= []).push(s);
const body = [];
for (const part in perPart) {
  const line = ways.filter((q) => q.part === part).flatMap((q) => q.line.map((m, i) => ({ m, a: q.line[Math.max(0, i - 1)], b: q.line[Math.min(q.line.length - 1, i + 1)] }))).filter((q) => q.m.kind === 'nerve'), L = perPart[part], n = L.length;
  L.forEach((o, i) => { const q = line[Math.min(line.length - 1, Math.floor((i + .5) / n * line.length))], yaw = Math.atan2(q.b.y - q.a.y, q.b.x - q.a.x) + (i % 2 ? 1 : -1) * Math.PI / 2; o.S = o.stigma ? { r: 62 } : SHAPE[o.shape](o.greats.length); o.home = q.m; const d = o.S.r + (o.stigma ? 250 : 95); o.x = q.m.x + Math.cos(yaw) * d; o.y = q.m.y + Math.sin(yaw) * d; body.push(o); });
}
// they push each other apart until nothing lies on anything, and none strays far from its nerve
const nerves = N.filter((m) => m.kind === 'nerve' || m.kind === 'brand');
for (let it = 0; it < 420; it++) {
  const hard = .55; for (const o of body) { let fx = 0, fy = 0; const push = (x, y, r) => { let dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy) || 1; if (d < r) { const k = (r - d) / d * hard; fx += dx * k; fy += dy * k; } }; for (const p of body) if (p !== o) push(p.x, p.y, o.S.r + p.S.r + 34); for (const p of solid) push(p.x, p.y, o.S.r + p.r + 16); for (const m of nerves) if (Math.abs(m.x - o.x) < 330 && Math.abs(m.y - o.y) < 330) push(m.x, m.y, o.S.r + 48);
    let near = null, md = 1e9; for (const m of nerves) if (m.part === o.part && m.kind === 'nerve') { const d = dist(m, o); if (d < md) { md = d; near = m; } } const want = o.S.r + (o.stigma ? 300 : 130); if (md > want) { fx += (near.x - o.x) / md * (md - want) * .22; fy += (near.y - o.y) / md * (md - want) * .22; } o.near = near; const f = Math.hypot(fx, fy), cap = 60 * (1 - it / 520); if (f > cap) { fx *= cap / f; fy *= cap / f; } o.x += fx; o.y += fy; }
}
for (const o of body) {
  const c = Math.atan2(o.y - o.near.y, o.x - o.near.x); if (o.stigma) { const d = dist(o, o.near), n = Math.max(2, Math.min(4, Math.round(d / 92) - 1)); let last = o.near; const small = PARTS[o.part].small; for (let j = 1; j <= n; j++) { const u = j / (n + 1), w = Math.sin(u * Math.PI) * 26 * (o.name.length % 2 ? 1 : -1), m = node({ id: `s.${o.name}.${j}`, kind: 'nerve', part: o.part, x: o.near.x + (o.x - o.near.x) * u - Math.sin(c) * w, y: o.near.y + (o.y - o.near.y) * u + Math.cos(c) * w, text: small }); join(last, m); last = m; } join(last, node({ id: 's.' + o.name, kind: 'stigma', part: o.part, x: o.x, y: o.y, name: o.name, text: o.text })); continue; }
  const S = o.S, C = Math.cos(c), D = Math.sin(c), W = { name: o.name, part: o.part, x: o.x, y: o.y, r: S.r, shape: o.shape, nodes: [] }; let k = 0; const at = S.at.map(([x, y, g], j) => { const great = g !== undefined && g !== null && o.greats[g], m = node({ id: `${o.name}.${j}`, kind: great ? 'great' : 'small', part: o.part, wheel: W, x: o.x + x * C - y * D, y: o.y + x * D + y * C, text: great ? great[1] : o.small[k++ % o.small.length], ...(great ? { name: great[0] } : {}) }); W.nodes.push(m.i); return m; }); for (const [a, b] of S.e) join(at[a], at[b]); join(o.near, at[S.gate]);
  if (S.gate2 !== undefined) { const far = at[S.gate2]; let b = null, md = 260; for (const m of nerves) if (m !== o.near && m.kind === 'nerve') { const d = dist(m, far); if (d < md) { md = d; b = m; } } if (b) join(b, far); } WHEEL.push(W);
}
// a last gentle shove: no two points closer than a thumb can tell apart
{ const C = 160, grid = new Map(), key = (x, y) => Math.floor(x / C) * 1000 + Math.floor(y / C); for (let it = 0; it < 40; it++) { grid.clear(); for (const m of N) { const k = key(m.x, m.y); (grid.get(k) || grid.set(k, []).get(k)).push(m); } let moved = 0; for (const m of N) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const q of grid.get(key(m.x + a * C, m.y + b * C)) || []) { if (q.i <= m.i) continue; const big = (o) => (o.kind === 'great' || o.kind === 'stigma' || o.kind === 'brand' ? 12 : 0), r = 62 + big(m) + big(q), dx = q.x - m.x || .1, dy = q.y - m.y || .1, d = Math.hypot(dx, dy); if (d < r) { const k = (r - d) / d * .34; m.x -= dx * k; m.y -= dy * k; q.x += dx * k; q.y += dy * k; moved++; } } if (!moved) break; } }
// ------------------------------------------------------------------------------------------------ the wounds: where relics are worn
{ const taken = [...N.filter((m) => m.kind === 'brand')]; for (const m of N) { if (taken.filter((t) => t.kind === 'wound').length >= 32) break; if (m.kind !== 'nerve' || m.id.startsWith('s.') || m.to.length !== 2) continue; if (taken.every((t) => dist(t, m) > (t.kind === 'brand' ? 420 : 700))) { m.kind = 'wound'; m.text = ''; m.name = 'An open wound'; taken.push(m); } } }
