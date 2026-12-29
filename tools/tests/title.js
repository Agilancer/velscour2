// node tools/tests/title.js [width] [height] [touch]
const { open, OUT } = require('./lib.js');
const assert = require('node:assert/strict');
(async () => {
  const [w = 1280, h = 720, touch] = process.argv.slice(2);
  const o = await open({ viewport: { width: +w, height: +h }, touch: !!touch, dpr: touch ? 2 : 1 }), p = o.page;
  const shot = n => p.screenshot({ path: `${OUT}/title_${w}_${n}.png` });
  const press = s => touch ? p.tap(s) : p.click(s);
  const tap = (x, y) => touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  p.setDefaultTimeout(120000);
  try {
    await p.goto(`${o.url}?q=${touch ? 'low' : 'mid'}&seed=3`);
    await p.waitForFunction(() => window.READY && APP.title?.ready);
    await p.waitForTimeout(700);
    await shot('front');
    assert.deepEqual(await p.locator('#boot button').allTextContents(), ['New Game', 'Continue', 'Local Network Multiplayer', 'Online Multiplayer', 'Keep resources locally?']);
    await p.evaluate(() => {
      window.hits = [];
      const title = APP.title, surge = title.surge.bind(title);
      title.surge = (x, y) => { hits.push(x); surge(x, y); };
      const play = APP.audio.play.bind(APP.audio);
      window.squishes = 0;
      APP.audio.play = (name, ...args) => { if (name === 'gib') window.squishes++; return play(name, ...args); };
    });
    await tap(w * .1, h * .3); await tap(w * .9, h * .6);
    await p.waitForFunction(() => squishes === 2);
    assert(await p.evaluate(() => hits[0] < 0 && hits[1] > 0 && !APP.inHall));
    await press('#boot [data-mode=load] b');
    await p.waitForFunction(() => APP.inHall && !document.querySelector('#boot'));
    assert(await p.evaluate(() => hits.length === 2 && squishes === 2 && !APP.gallery.ids.length));
    await press('#hall .descend');
    assert.equal(await p.locator('.twenty button').count(), 20);
    await p.waitForTimeout(1200);
    await shot('hall');
    await press('#hall .return');
    await p.waitForFunction(() => APP.title?.ready);
    await press('#boot [data-mode=new] b');
    await p.waitForFunction(() => APP.inHall && !document.querySelector('#boot'));
    assert(await p.evaluate(() => APP.gallery.mode === 'new' && squishes === 2 && !APP.releaseTitle));
    assert.deepEqual(o.errors, []);
    console.log('ok', w, h, 'directional taps, sound, both menu paths and return');
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exit(1); });
