// Is there a wall wherever a wall should be? Builds many areas of every land without a screen and walks round every edge of every floor:
//   1. every side of every floor tile that has no floor beyond it carries a tall wall, a low one, a fence or a railing
//   2. every tall wall ends in a post, so that no two walls ever meet in an open corner
//   3. the low walls are really there: looked for in the mesh itself, every quarter of a metre along, never lower than a shin
//   4. nobody can walk through one, and every model that is named exists
//   5. a deck, a railway car, a gangplank (src/world/hull.js) has no tiles for its edge but an outline: that is walked round in the same way
//   node tools/tests/walls.mjs [seeds=12]      TRIAL=1: only the trial lands of tools/trial
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
const three = new URL('../../vendor/three/three.module.js', import.meta.url).href; registerHooks({ resolve: (s, c, n) => (s === 'three' ? { url: three, shortCircuit: true, format: 'module' } : n(s, c)) });
const { generate, U } = await import('../../src/world/gen.js'), { KITS } = await import('../../src/world/kits.js'), { edges, railOf } = await import('../../src/world/edges.js');
await (await (await import('../review/bare.mjs')).imp('src/lands/bring.js')).all(); if (process.env.TRIAL) await (await import('../trial/lands.js')).lay();
const { ring, within, point } = await import('../../src/world/hull.js');
(await import('./some.mjs')).some(KITS); const N = +process.argv[2] || 12, [part, parts] = (process.argv[3] || '1/1').split('/').map(Number), D = [[-1, 0], [0, -1], [1, 0], [0, 1]]; let bad = 0; const said = new Map(), fail = (kit, why, where) => { bad++; const k = kit + ': ' + why; if (!said.has(k)) said.set(k, [0, where]); said.get(k)[0]++; };
for (const [nr, kit] of Object.keys(KITS).entries()) { if (nr % parts !== part - 1) continue;
  let sides = 0, tri = 0, looked = 0; const t = Date.now(), names = new Set();
  for (let seed = 1; seed <= N; seed++) {
    const A = generate({ kit }, seed), at = (x, z, d) => `${x.toFixed(1)}|${z.toFixed(1)}|${d}`, have = new Map(); for (const [L, what] of [[A.walls, 'tall'], [A.fronts, 'low'], [A.rails, 'rail']]) for (const w of L) { if (w.m) names.add(w.m); if (what === 'rail') { const [x, z] = D[w.d], k = at((w.i + .5 + x * .5) * U, (w.j + .5 + z * .5) * U, w.d); have.set(k, (have.get(k) || 0) + 1); } else { const o = w.open ? .2 : 0; have.set(at(w.x - D[w.d][0] * o, w.z - D[w.d][1] * o, w.d), what); } }
    const posts = A.posts.map((p) => [p.x, p.z]); for (const p of A.posts) names.add(p.m);
    for (let j = 0; j < A.H; j++) for (let i = 0; i < A.W; i++) { if (!A.floor(i, j) || A.lay?.skin?.has(j * A.W + i)) continue; for (let d = 0; d < 4; d++) { const [x, z] = D[d]; if (A.floor(i + x, j + z)) continue; sides++; const cx = (i + .5 + x * .5) * U, cz = (j + .5 + z * .5) * U, w = have.get(at(cx, cz, d)); if (!w) { fail(kit, 'an edge with nothing on it', `seed ${seed}, tile ${i},${j}, side ${d}`); continue; }
      if (w === 'tall') for (const e of [-.5, .5]) { const px = d === 0 ? cx : cx + e * U, pz = d === 0 ? cz + e * U : cz; if (!posts.some(([a, b]) => Math.hypot(a - px, b - pz) < .3)) fail(kit, 'a tall wall without a post at its end', `seed ${seed}, ${px},${pz}`); }
      for (let u = -1.75; u < 2; u += .5) { const px = cx + (x ? 0 : u), pz = cz + (z ? 0 : u); if (A.nav.ok(px, pz) || A.nav.ok(px - x * .2, pz - z * .2)) fail(kit, 'a wall one can walk into', `seed ${seed}, ${px},${pz}`); } } }
    if (seed > 4 || !(A.fronts.length || A.hulls)) continue; const top = new Map(), cell = (x, z) => Math.floor(x * 4) * 100000 + Math.floor(z * 4);   // the highest point of the low walls over every quarter of a metre
    for (const g of edges(A, seed).list) { const P = g.attributes.position.array, I = g.index.array; tri += I.length / 3; for (const v of P) if (!Number.isFinite(v)) { fail(kit, 'a point that is no number', `seed ${seed}`); break; }
      for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [I[k] * 3, I[k + 1] * 3, I[k + 2] * 3], hi = Math.max(P[a + 1], P[b + 1], P[c + 1]); if (hi < .1) continue; const n = Math.ceil(Math.max(Math.hypot(P[a] - P[b], P[a + 2] - P[b + 2]), Math.hypot(P[a] - P[c], P[a + 2] - P[c + 2]), Math.hypot(P[c] - P[b], P[c + 2] - P[b + 2])) / .15) + 1; for (let p = 0; p <= n; p++) for (let q = 0; q <= n - p; q++) { const s = p / n, t2 = q / n, y = P[a + 1] * (1 - s - t2) + P[b + 1] * s + P[c + 1] * t2, m = cell(P[a] * (1 - s - t2) + P[b] * s + P[c] * t2, P[a + 2] * (1 - s - t2) + P[b + 2] * s + P[c + 2] * t2); if (y > (top.get(m) ?? -9)) top.set(m, y); } } }
    for (const f of A.fronts) { const [x, z] = D[f.d]; for (let u = -1.875; u < 2; u += .25) { looked++; let y = -9; for (let v = -.5; v <= .3; v += .1) y = Math.max(y, top.get(cell(f.x + x * v + (x ? 0 : u), f.z + z * v + (z ? 0 : u))) ?? -9); if (y < .2) fail(kit, 'a hole in a low wall', `seed ${seed}, ${(f.x + (x ? 0 : u)).toFixed(1)},${(f.z + (z ? 0 : u)).toFixed(1)}: ${y.toFixed(2)} m high`); } }
    for (const h of A.hulls || []) { const R = ring(h), c = point(h, (h.a0 + h.a1) / 2, 0); for (let i = 0; i < R.length; i++) { const [ax, az] = R[i], [bx, bz] = R[(i + 1) % R.length], l = Math.hypot(bx - ax, bz - az); if (l < .3) continue; let nx = (bz - az) / l, nz = -(bx - ax) / l; if (nx * ((ax + bx) / 2 - c[0]) + nz * ((az + bz) / 2 - c[1]) < 0) { nx = -nx; nz = -nz; }
      for (let u = .125; u < l; u += .25) { const x = ax + (bx - ax) * u / l, z = az + (bz - az) * u / l; if (A.hulls.some((q) => q !== h && within(q, x, z) > -.3)) continue; sides++; if (A.nav.ok(x, z) || A.nav.ok(x + nx * .3, z + nz * .3)) fail(kit, 'a railing one can walk through', `seed ${seed}, ${x.toFixed(1)},${z.toFixed(1)}`); looked++; let y = -9; for (let v = -.45; v <= .3; v += .1) y = Math.max(y, top.get(cell(x + nx * v, z + nz * v)) ?? -9); if (y < .2) fail(kit, `a hole in the railing of a ${h.kind}`, `seed ${seed}, ${x.toFixed(1)},${z.toFixed(1)}: ${y.toFixed(2)} m high`); } } }
  }
  for (const m of names) if (!existsSync(new URL(`../../assets/models/${m}.glb`, import.meta.url))) fail(kit, `no such model: ${m}`, '');
  console.log(`${kit.padEnd(11)} ${railOf(KITS[kit]).padEnd(9)} ${sides} sides walked, ${looked} spots of low wall looked at, ${Math.round(tri / Math.min(4, N) / 1000)}k triangles of low wall to an area, ${Date.now() - t} ms`);
}
for (const [k, [n, w]] of said) console.log(`${k} (${n} times), first: ${w}`); console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
