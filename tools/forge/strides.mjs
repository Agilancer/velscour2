// Where every triangle of every piece of gear is while the hero walks and runs, as the game's own rig moves him: eight mixes of six suits (the same as tools/review/mixes.js), four moments of the walk and four of the run.
//   node tools/forge/strides.mjs <class> <file>        -> <file>.json (what lies where) and <file>.bin (nine floats a triangle, in the order of extras.cuts). For tools/forge/loose.py --stride, which takes away what then hangs in the air; nobody else needs it
import { imp } from '../review/bare.mjs'; import fs from 'node:fs'; const THREE = await import('three'), [,, c, file] = process.argv, SLOTS = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
const { Wardrobe, ASSETS } = await imp('src/game/body.js'), { HEROES } = await imp('src/anim/heroes.js'), { SUITS } = await imp('src/data/items.js'); ASSETS.tex = 0; const R = SUITS[c].slice(1), out = fs.openSync(file + '.bin', 'w'), list = []; let at = 0;
const ONLY = process.argv[4] !== undefined ? +process.argv[4] : -1, PH = (process.argv[5] || "").split(",").filter(Boolean).map(Number);          // for a look at one mix: its number, and at which phases of a step
const W = new Wardrobe({ S: new THREE.Scene(), Q: { lod: 0 }, sight: { jobs: new Set() } });
for (let mix = 0; mix < 8; mix++) { if (ONLY >= 0 && mix !== ONLY) continue;
  const gear = Object.fromEntries(SLOTS.map((s, j) => [s, { cls: c, suit: R[(mix + j * 3) % R.length] }])), b = await W.hero(c, gear), st = b.st, O = b.outfit, parts = [[O.own, 'under', SUITS[c][0]], ...SLOTS.map((s) => [O.worn[s], s, gear[s].suit])];
  for (const [way, v] of [['walk', HEROES[c].gait.walk], ['run', 5]]) {
    b.peace?.(false, true); st.vz = v; st.vx = st.yaw = 0; for (let i = 0; i < 150; i++) { st.z += v / 60; b.update(1 / 60); } let was = b.rig.ph, ph = 0, next = 0;
    for (let i = 0; i < 400 && next < 4; i++) {
      st.z += v / 60; b.update(1 / 60); ph += (b.rig.ph - was + 1) % 1; was = b.rig.ph; if (PH.length ? Math.abs(b.rig.ph - PH[next] + (b.rig.ph - PH[next] < -.5 ? 1 : b.rig.ph - PH[next] > .5 ? -1 : 0)) > .012 : ph < next / 4) continue; next++; b.root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(b.root.matrixWorld).invert();
      for (const [m, slot, suit] of parts) {
        const k = O.meshes.get(m), g = k.geometry.attributes, M = k.skeleton.bones.map((o, j) => new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld).multiply(k.skeleton.boneInverses[j]).elements), [a, n] = m.extras.cuts[slot], I = m.geo.index.array, P = g.position, J = g.skinIndex, K = g.skinWeight, F = new Float32Array(n * 3), have = new Map();
        for (let q = 0; q < n; q++) { const i = I[a + q]; let p = have.get(i); if (!p) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); p = [0, 0, 0]; let s = 0; for (let e = 0; e < 4; e++) { const w = K.getComponent(i, e); if (!(w > 0)) continue; const E = M[J.getComponent(i, e)]; s += w; p[0] += w * (E[0] * x + E[4] * y + E[8] * z + E[12]); p[1] += w * (E[1] * x + E[5] * y + E[9] * z + E[13]); p[2] += w * (E[2] * x + E[6] * y + E[10] * z + E[14]); } p[0] /= s; p[1] /= s; p[2] /= s; have.set(i, p); } F.set(p, q * 3); }
        fs.writeSync(out, Buffer.from(F.buffer)); list.push({ mix, way, moment: next, ph: +b.rig.ph.toFixed(3), suit, slot, at, n: n / 3 }); at += F.byteLength;
      }
    }
  }
}
fs.closeSync(out); fs.writeFileSync(file + '.json', JSON.stringify(list)); console.log(c, list.length, 'parts', (at / 1048576).toFixed(0), 'MB'); process.exit(0);
