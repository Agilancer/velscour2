// frame.mjs <hero>...: the line of measures that deeds() wants of a hero (cm, h, z, J), taken from the skeleton; the first thing to run before writing own/<hero>.js
import { hero } from '../review/bare.mjs';
const n3 = (v) => String(+v.toFixed(3)).replace(/^(-?)0\./, '$1.');
for (const h of process.argv.slice(2)) {
  const R = (await hero(h)).rig, step = R.rw.length / R.n, at = (n) => [0, 1, 2].map((c) => R.rw[R.id[n] * step + c] / R.legLen), t = (v) => '[' + v.map(n3).join(', ') + ']';
  const H = at('hips'), l = at('thighL'), r = at('thighR'), a = at('footL'), b = at('footR');
  console.log(`${h}: { cm: ${n3(R.tall / 180 / R.legLen * 100).replace(/^/, '')}e-2, h: ${t([(l[0] + r[0]) / 2, l[2]])}, z: ${t([a[2], b[2]])}, two: true, J: { hips: ${t(H)}, L: { h: ${t(l)}, f: ${t(a)} }, R: { h: ${t(r)}, f: ${t(b)} } } }`);
}
process.exit(0);
