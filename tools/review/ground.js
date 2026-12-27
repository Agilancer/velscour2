// Where one can walk in Herrington Hollow, as text: '.' walkable, '#' not, and the props of that corner with place, turn and size. For laying out a yard so that nobody gets stuck.
//
//   node tools/review/ground.js [x0,z0,x1,z1,step] [smith=1]          standard: the smithy, 44,35,62,48,.4; smith=1: with the new smith's yard. Under a minute.
const { open } = require('../tests/lib.js'), A = process.argv.slice(2), box = (A.find((s) => /^[\d.]+,/.test(s)) || '44,35,62,48,.4').split(',').map(Number);
(async () => {
  const o = await open({ viewport: { width: 640, height: 360 }, dpr: 1 }), P = o.page; await P.goto(`${o.url}?go&class=paladin&seed=3&q=low&area=herrington_hollow${A.includes('smith=1') ? '&smith=1' : ''}`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 250000 }); await P.waitForFunction(() => APP.G.live, null, { timeout: 90000 });
  console.log(await P.evaluate(([x0, z0, x1, z1, st]) => {
    APP.hold = true; const n = APP.G.nav, R = ['        ' + Array.from({ length: Math.round((x1 - x0) / st) + 1 }, (_, i) => { const x = x0 + i * st; return Math.abs(x - Math.round(x)) < .01 && Math.round(x) % 2 === 0 ? String(Math.round(x)).slice(0, 2) : ' '; }).join('')]; for (let z = z0; z <= z1 + .01; z += st) { let s = z.toFixed(1).padStart(6) + '  '; for (let x = x0; x <= x1 + .01; x += st) s += n.ok(x, z) ? '.' : '#'; R.push(s); }
    return R.join('\n') + '\n' + APP.G.town.A.props.filter((p) => p.x > x0 && p.x < x1 && p.z > z0 - 3 && p.z < z1).map((p) => `${p.m} ${p.x.toFixed(1)},${p.z.toFixed(1)} turn ${(p.yaw || 0).toFixed(2)} size ${(p.s || 1).toFixed(2)}`).join('\n');
  }, box)); console.log('errors', o.errors.length); await o.close();
})();
