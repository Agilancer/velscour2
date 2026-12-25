// node tools/review/area_shot.js <out prefix> <seed> <room index,...> [w h quality]
const { open } = require('../tests/lib.js');
(async () => { const [out, seed, list, w = 1280, h = 720, q = 'high'] = process.argv.slice(2), o = await open({ viewport: { width: +w, height: +h } }); await o.page.goto(`${o.url}tools/review/area.html?seed=${seed}&q=${q}`); await o.page.waitForFunction('window.READY', null, { timeout: 90000 });
  for (const k of list.split(',')) { const r = await o.page.evaluate((k) => { const c = A.path[+k] || A.rooms[+k]; const t = performance.now(), n = go(c.cx + 1, c.cz + 1); return [c.kind, c.w, c.h, ...n, Math.round(performance.now() - t)]; }, k); await o.page.screenshot({ path: `${out}${k}.png` }); console.log(k, r.join(' ')); } await o.close(); })();
