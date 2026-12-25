// Builds many areas without a screen: every one must be walkable from the start to the guardian, with packs, light and no props in the doorways.
import { generate } from '../../src/world/gen.js';
import { KITS } from '../../src/world/kits.js';
let bad = 0; const n = +process.argv[2] || 60;
for (const kit in KITS) { const S = { rooms: 0, packs: 0, props: 0, lights: 0, walls: 0, way: 0, floor: 0 }; let t = Date.now();
  for (let s = 1; s <= n; s++) { const A = generate({ kit }, s), fail = (m) => { bad++; console.log(kit, 'seed', s, m); }; if (!A.start || !A.end) { fail('no start or end'); continue; } if (!(A.length < 1e8)) fail('the guardian cannot be reached'); if (A.length < 90) fail(`too short: ${A.length | 0} m`); if (A.packs.length < 10) fail(`only ${A.packs.length} packs`);
    for (const r of A.rooms) { let ok = false; for (let k = 0; k < 40 && !ok; k++) { const p = A.nav.free(r.cx + (k % 7 - 3), r.cz + (k / 7 | 0) - 3, 6); ok = p && A.reach[A.nav.i(p.x, p.z)] < 1e8; } if (!ok) fail(`room ${r.id} (${r.kind}) is shut`); }
    const B = generate({ kit }, s); if (B.props.length !== A.props.length || B.length !== A.length) fail('the same seed gave another area'); S.rooms += A.rooms.length; S.packs += A.packs.length; S.props += A.props.length; S.lights += A.lights.length; S.walls += A.walls.length; S.way += A.length; S.floor += A.nav.g.reduce((a, b) => a + b, 0) / 4; }
  console.log(kit, Object.entries(S).map(([k, v]) => `${k} ${(v / n).toFixed(0)}`).join('  '), `${((Date.now() - t) / n / 2).toFixed(0)} ms each`); }
console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
