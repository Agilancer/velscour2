// The phone's own measure (`?bench`, src/render/bench.js) runs here: every part of a picture gets a number, none fails, and the game goes on afterwards at the size it had.
//   node tools/tests/bench.js [gpu=webgl2|webgpu] [q=high] [size=440x956]
// The milliseconds are those of a machine without a card and mean nothing; that every row is there and whole is what is tested.
const { open } = require('./lib'), assert = require('node:assert');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.split('=')[0], s.split('=')[1] ?? '1'])), [w, h] = (a.size || '440x956').split('x').map(Number);
(async () => {
  const o = await open({ viewport: { width: w, height: h }, touch: true, dpr: 1 }), p = o.page;
  try {
    await p.goto(o.url + `?go&class=paladin&lvl=12&seed=3&q=${a.q || 'high'}&gpu=${a.gpu || 'webgl2'}&bench=4&frames`); await p.waitForFunction(() => window.APP?.benched, null, { timeout: 900000 });
    const r = await p.evaluate(() => ({ ...APP.benched, size: [APP.stage.post.w, APP.stage.post.h], scale: APP.stage.scale }));
    console.log(r.head); for (const x of r.rows) console.log(x[0].padEnd(30), x[1]?.toFixed(1), x[2]?.toFixed(1), x[3] || '');
    assert(r.rows.length >= 12, 'rows'); console.log(''); for (const x of r.lives) console.log(x[0].padEnd(24), x.slice(1).map((v) => v.toFixed(1).padStart(7)).join('')); assert.equal(r.lives.length, 9); for (const x of r.lives) assert(x.slice(1, 8).every(Number.isFinite), x[0]); assert(r.lives[2][5] < r.lives[0][5] / 4 + .05, 'the interface was written'); assert(r.lives[4][4] < .2, 'something was drawn'); for (const x of r.rows) assert(x[0][0] === '(' || (Number.isFinite(x[1]) && !x[3]), x[0] + ': ' + x[3]);
    await p.locator('output', { hasText: 'Tap to go on' }).dispatchEvent('pointerdown'); await p.waitForFunction(() => /median/.test(APP.frames.label.textContent), null, { timeout: 120000 });      /* the meter begins anew after a change of size and wants five seconds */
    const after = await p.evaluate(() => ({ size: [APP.stage.post.w, APP.stage.post.h], benching: APP.benching, label: APP.frames.label.textContent, errors: window.__errors?.length || 0 }));
    assert.deepEqual(after.size, r.size); assert(!after.benching); assert(/median .* worst .* over 50/.test(after.label), after.label); console.log(after.label.replace(/\n/g, ' | ')); console.log('ok');
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
