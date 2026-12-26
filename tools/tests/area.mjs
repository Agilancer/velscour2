// Builds many areas without a screen: every one must be walkable from the start to the guardian, with packs, light and no props in the doorways.
import { generate } from '../../src/world/gen.js';
import { KITS } from '../../src/world/kits.js';
import { layTrain } from '../../src/world/train.js';
let bad = 0; const n = +process.argv[2] || 60;
for (const kit in KITS) { const S = { rooms: 0, packs: 0, props: 0, lights: 0, walls: 0, way: 0, floor: 0 }; let t = Date.now();
  for (let s = 1; s <= n; s++) { const A = generate({ kit }, s), fail = (m) => { bad++; console.log(kit, 'seed', s, m); }; if (!A.start || !A.end) { fail('no start or end'); continue; } if (!(A.length < 1e8)) fail('the guardian cannot be reached'); if (A.length < 90) fail(`too short: ${A.length | 0} m`); if (A.packs.length < 10) fail(`only ${A.packs.length} packs`);
    for (const r of A.rooms) { let ok = false; for (let k = 0; k < 40 && !ok; k++) { const p = A.nav.free(r.cx + (k % 7 - 3), r.cz + (k / 7 | 0) - 3, 6); ok = p && A.reach[A.nav.i(p.x, p.z)] < 1e8; } if (!ok) fail(`room ${r.id} (${r.kind}) is shut`); }
    const B = generate({ kit }, s); if (B.props.length !== A.props.length || B.length !== A.length) fail('the same seed gave another area'); S.rooms += A.rooms.length; S.packs += A.packs.length; S.props += A.props.length; S.lights += A.lights.length; S.walls += A.walls.length; S.way += A.length; S.floor += A.nav.g.reduce((a, b) => a + b, 0) / 4; }
  console.log(kit, Object.entries(S).map(([k, v]) => `${k} ${(v / n).toFixed(0)}`).join('  '), `${((Date.now() - t) / n / 2).toFixed(0)} ms each`); }
// The train is laid by hand: every car must be open from the caboose to the engine, twelve different cars between them, the prison halfway, the packs on the floor.
{ const S = { packs: 0, props: 0, lights: 0, way: 0, tris: 0 }, t = Date.now(), m = Math.ceil(n / 2); for (let s = 1; s <= m; s++) { const A = layTrain(s), T = A.train, O = T.order, fail = (q) => { bad++; console.log('train seed', s, q); };
  if (O[0] !== 'caboose' || O.at(-1) !== 'engine' || O.at(-2) !== 'tender' || new Set(O).size !== O.length) fail('a wrong order: ' + O.join(' ')); if (Math.abs(O.indexOf('prison') - (O.length - 1) / 2) > 1.5) fail('the prison is not halfway'); if (!A.start || !A.end || !(A.length < 1e8)) { fail('the engine cannot be reached'); continue; }
  for (const c of T.cars) { let k = 0; for (let x = c.x0 + .75; x < c.x1; x += .5) for (let z = 14; z < 22; z += .5) k += A.reach[A.nav.i(x, z)] < 1e8 ? 1 : 0; if (k < 120) fail(`${c.kind} has no room to fight in (${k})`); if (c.S.P.some((v) => !Number.isFinite(v))) fail(`${c.kind} has a broken corner`); if (c.S.tris > 8000) fail(`${c.kind} is too heavy: ${c.S.tris}`); S.tris += c.S.tris; }
  for (const p of A.packs) if (!(A.reach[A.nav.i(p.x, p.z)] < 1e8) || !p.mix) fail(`a pack in car ${p.car} is shut in or empty`); const B = layTrain(s); if (B.train.order.join() !== O.join() || B.length !== A.length) fail('the same seed gave another train'); S.packs += A.packs.length; S.props += A.props.length; S.lights += A.lights.length; S.way += A.length; }
  console.log('train', Object.entries(S).map(([k, v]) => `${k} ${(v / m).toFixed(0)}`).join('  '), `${((Date.now() - t) / m / 2).toFixed(0)} ms each`); }
console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
