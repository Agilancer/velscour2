// node tools/review/shot.js <out.png> "<viewer query>" [...more pairs]     e.g. node tools/review/shot.js a.png "m=paladin&yaws=20,200"
const { open } = require('../tests/lib.js');
(async () => {
  const a = process.argv.slice(2), o = await open({ viewport: { width: 1600, height: 1000 } });
  for (let i = 0; i < a.length; i += 2) {
    await o.page.goto(`${o.url}tools/review/viewer.html?${a[i + 1]}`);
    await o.page.waitForFunction('window.READY || window.FAILED', null, { timeout: 90000 }).catch((e) => console.log('timeout', a[i + 1]));
    if (await o.page.evaluate('!window.READY || !!window.FAILED')) { console.log('FAILED', a[i + 1]); break; }
    const c = await o.page.$('canvas'); await c.screenshot({ path: a[i] }); console.log('wrote', a[i]);
  }
  await o.close();
})();
