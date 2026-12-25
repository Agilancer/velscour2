// One place after another as a player sees it, at three distances: node tools/review/survey.js <outdir> ruined_temple,gallows_road [390x844] [whole]
const { open } = require('../tests/lib'); const [,, out, places, size = '390x844', whole = ''] = process.argv, [w, h] = size.split('x').map(Number);
(async () => { const o = await open({ viewport: { width: w, height: h }, dpr: 1, touch: true }), P = o.page;
  for (const pl of places.split(',')) { await P.goto(`${o.url}?go&${whole ? 'whole&' : ''}class=paladin&seed=3&q=mid&lvl=20&area=${pl}`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 60000 }); 
    const n = await P.evaluate(() => { APP.hold = true; const G = APP.G; for (let i = 0; i < 240; i++) { APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); } return [G.foes.length, G.chores.length]; });
    let i = 0; for (const z of [.4, 1, 1.5]) { await P.evaluate((z) => { const G = APP.G; G.userZoom = z; for (let i = 0; i < 40; i++) { APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); APP.camera?.(1 / 30); } G.stage.render(1 / 30); G.stage.render(1 / 30); }, z); await P.screenshot({ path: `${out}/${pl}_${i++}.png` }); }
    console.log(pl, n.join(' '), 'errors', o.errors.length, (o.errors[0] || '').slice(0, 300)); }
  await o.close(); })();
