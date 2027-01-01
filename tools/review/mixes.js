// Heroes in pieces of six different suits, from eight sides and one from above: a row for each outfit, 0 = front, then turning by 45 degrees (the owner, 1 January 2027).
//   node tools/review/mixes.js <outdir> <class,class...> [mix=0,1,2,3] [cell=200x310] [view=clay]        ten seconds a class; the eight mixes 0 to 7 show every piece of every suit once
// The same mixes moving, in the game's light: node tools/review/judge.js <out> <class> suit=mix2. For Blender and Kiln Studio: node tools/review/kiln.mjs <class> suit=mix2
const { open } = require('../tests/lib'), fs = require('fs'), path = require('path'); const [,, out, who = '', ...R] = process.argv, K = Object.fromEntries(R.map((s) => s.split('='))), W = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
const text = fs.readFileSync(path.join(__dirname, '../../src/data/items.js'), 'utf8'), at = text.indexOf('SUITS = {'), SUITS = Object.fromEntries([...text.slice(at, text.indexOf('};', at)).matchAll(/(\w+): \[((?:'\w+'(?:, )?)+)\]/g)].map((m) => [m[1], m[2].match(/\w+/g)]));
(async () => {
  const o = await open({ viewport: { width: 1600, height: 1000 } }), turn = [...Array.from({ length: 8 }, (_, i) => i * 45), 1080].join(), M = (K.mix || '0,1,2,3').split(','); fs.mkdirSync(out, { recursive: true });
  for (const c of who.split(',')) {
    const L = SUITS[c].slice(1), m = M.map((i) => `${c}_${SUITS[c][0]}` + W.map((k, j) => `~${c}_${L[(+i + j * 3) % L.length]}:${k}`).join('')).join(); await o.page.goto(`${o.url}tools/review/viewer.html?m=${m}&yaws=${turn}&cols=9&cell=${K.cell || '200x310'}&pitch=6&zoom=1.2${K.view ? '&view=' + K.view : ''}`);
    await o.page.waitForFunction('window.READY || window.FAILED', null, { timeout: 120000 }); const f = path.join(out, `${c}_${M.join('')}.png`); await (await o.page.$('canvas')).screenshot({ path: f }); console.log(f, await o.page.evaluate('!!window.FAILED') ? 'FAILED' : 'ok', 'errors', o.errors.length);
  }
  await o.close();
})();
