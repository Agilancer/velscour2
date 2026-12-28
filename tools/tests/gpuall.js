// Does WebGPU draw everywhere, at every quality? Goes through lands and scenarios, three pages at a time, and reports every shader or pipeline fault, a missing twin, and a black picture. Under a minute for the usual nine.
//   node tools/tests/gpuall.js                                    nine lands that between them use every kind of shader, the qualities dealt out among them
//   node tools/tests/gpuall.js q=high areas=iron_express,sky_lanes class=wizard secs=5 off=taa
const { open, OUT } = require('./lib'), path = require('path');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)]));
const areas = (a.areas || ',forsaken_wilds,hanging_ossuary,sealed_sanctuary,iron_express,hollow_bastion,sky_lanes,frozen_ossuary,infernal_forge').split(','), Q = a.q ? [a.q] : ['high', 'mid', 'low'], classes = (a.class || 'paladin,wizard,slime_lord').split(',');
const jobs = areas.map((area, i) => ({ area, q: Q[(i + (i / 3 | 0)) % Q.length], cls: classes[i % classes.length] }));
(async () => {
  const o = await open({}); let bad = 0; await o.page.close();
  const work = async () => { for (let j; (j = jobs.shift());) {
    const P = await o.cx.newPage(), said = new Map(), note = (s) => { s = s.replace(/_\d+\b/g, '').slice(0, 330); said.set(s, (said.get(s) || 0) + 1); }, name = `${j.area || 'first land'} ${j.q} ${j.cls}`;
    P.on('console', (m) => { const t = m.text(); if (m.type() === 'error' || /no twin yet|is not used|not compatible/.test(t)) note(t); }); P.on('pageerror', (e) => note('PAGE ' + e));
    try {
      await P.goto(`${o.url}?go&gpu=webgpu&seed=3&lvl=12&class=${j.cls}&q=${j.q}${j.area ? '&area=' + j.area : ''}${a.off ? '&off=' + a.off : ''}`); await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.live), null, { timeout: 50000 });
      if (await P.evaluate(() => window.FAILED)) note('FAILED ' + await P.evaluate(() => window.FAILED)); await new Promise((r) => setTimeout(r, +(a.secs || 5) * 1000));
      const s = await P.evaluate(async () => { const c = document.querySelector('#c'), w = 64, h = 36; await new Promise((r) => requestAnimationFrame(r)); const b = await createImageBitmap(c), k = new OffscreenCanvas(w, h), x = k.getContext('2d'); x.drawImage(b, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; let m = 0; for (let i = 0; i < d.length; i += 4) m += d[i] + d[i + 1] + d[i + 2]; return { gpu: APP.gpu.on, light: +(m / (w * h * 3)).toFixed(1), fps: Math.round(1000 / APP.ms) }; });
      if (!s.gpu) note('not drawn by WebGPU'); await P.screenshot({ path: path.join(OUT, `gpuall_${j.area || 'first'}_${j.q}.png`) }); console.log((said.size ? 'BAD ' : 'ok  ') + name.padEnd(42), JSON.stringify(s));
    } catch (e) { note(String(e).slice(0, 200)); console.log('BAD ' + name); }
    for (const [s, n] of said) { bad++; console.log(`     ${n} x ${s}`); } await P.close();
  } };
  await Promise.all([work(), work(), work()]); console.log(bad ? `${bad} kinds of fault` : 'ok'); await o.close(); process.exit(bad ? 1 : 0);
})();
