// Every screen of the interface at one size.   node tools/review/ui.js <outdir> size=390x844 [only=fight,bag,skills] [class=paladin] [lvl=30] [dpr=1]
// fight, ask (a question put to the player), boss, bag, skills, tree, map, options, shop, dead, hall, title
const { open } = require('../tests/lib'), path = require('path'), fs = require('fs'); const [,, dir, ...R] = process.argv, a = Object.fromEntries(R.map((s) => s.split('='))), [w, h] = (a.size || '390x844').split('x').map(Number), want = (n) => !a.only || a.only.split(',').includes(n); fs.mkdirSync(dir, { recursive: true });
(async () => {
  const o = await open({ viewport: { width: w, height: h }, dpr: +(a.dpr || 1), touch: w < 1000 }), P = o.page, shot = async (n) => { await P.screenshot({ path: path.join(dir, `${n}_${w}.png`), timeout: 60000 }); }, there = () => P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 90000 });
  const run = (s) => P.evaluate((s) => { APP.hold = true; const G = APP.G; for (let i = 0; i < s * 30; i++) { APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); if (i % 3 === 0) G.hud.frame(.1); } G.stage.render(1 / 30); G.stage.render(1 / 30); }, s);
  if (['fight', 'ask', 'boss', 'bag', 'skills', 'tree', 'map', 'options', 'dead'].some(want)) {
    await P.goto(`${o.url}?go&whole&class=${a.class || 'paladin'}&seed=${a.seed || 3}&q=mid&lvl=${a.lvl || 30}${a.area ? '&area=' + a.area : ''}`); await there(); await P.addStyleTag({ content: '*{animation-duration:.01s!important;transition-duration:.01s!important}.call span,.got{animation:none!important}' }); await run(9);
    if (want('fight')) { await run(+(a.secs || 6)); await shot('fight'); }
    if (want('ask')) { await P.evaluate(() => { const G = APP.G, V = G.vigil; for (let i = 0; i < 3000 && !V.now; i++) { APP.steer(); G.update(1 / 30); if (i % 6 === 0) { G.stage.age(.2); G.hud.frame(.2); } } G.hud.frame(.1); G.stage.render(1 / 30); G.stage.render(1 / 30); }); await shot('ask'); }
    for (const n of ['bag', 'skills', 'tree', 'map', 'options']) if (want(n)) { await P.evaluate((n) => { APP.hold = false; APP.G.hud.open(n); }, n); await P.waitForTimeout(n === 'bag' ? 1800 : 900); await shot(n); await P.evaluate(() => { APP.G.hud.close(); APP.hold = true; }); }
    if (want('boss')) { await P.evaluate(() => { const G = APP.G, B = G.A.boss, p = G.nav.free(B.cx + 2, B.cz + 2) || G.A.end; for (const q of G.packs) q.up = true; G.hero.x = p.x; G.hero.z = p.z; G.leg = G.route.length - 1; }); await run(9); await shot('boss'); }
    if (want('dead')) { await P.evaluate(() => { APP.G.hud.died(APP.G); }); await shot('dead'); }
  }
  if (want('shop')) { await P.goto(`${o.url}?go&whole&class=paladin&seed=3&q=mid&lvl=30&area=herrington_hollow`); await there(); await P.evaluate(() => { const G = APP.G, k = G.town.folk.all.find((p) => p.shop); APP.hold = false; G.hero.save.gold = 52000; G.town.trade ? G.town.trade(k) : G.hud.open('shop', k); }).catch((e) => console.log('shop:', e.message.slice(0, 200))); await P.waitForTimeout(2200); await shot('shop'); }
  if (want('title') || want('hall')) { await P.goto(`${o.url}?q=mid`); await there(); await P.waitForTimeout(1500); if (want('title')) await shot('title'); if (want('hall')) { await P.mouse.click(w / 2, h / 2); await P.waitForTimeout(3500); await shot('hall'); } }
  console.log(w, 'errors', o.errors.length, (o.errors[0] || '').slice(0, 300)); await o.close();
})();
