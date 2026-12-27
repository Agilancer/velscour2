// From one panel to the next with the bar of six, every one after every other one: nothing of the one before may go on (keys, moves, a pulse, a mist), and no error.   node tools/tests/panels.js [size=390x844]
// Counted in the page: listeners on the window, pictures asked for, boxes watched. A panel must always count the same, and the closed game the same as before.
const { open } = require('./lib'), a = Object.fromEntries(process.argv.slice(2).map((s) => s.split('='))), SIX = ['bag', 'skills', 'tree', 'book', 'map', 'options'];
/** A round that goes from each to each other once: 30 steps. */
const round = () => { const left = Object.fromEntries(SIX.map((p) => [p, SIX.filter((q) => q !== p).reverse()])), way = [], stack = ['bag']; while (stack.length) { const p = stack.at(-1); if (left[p].length) stack.push(left[p].pop()); else way.push(stack.pop()); } return way.reverse(); };
(async () => {
  let bad = 0; const say = (s) => { bad++; console.log('  ' + s); };
  for (const size of a.size ? [a.size] : ['390x844', '1280x720']) {
    const [w, h] = size.split('x').map(Number), o = await open({ viewport: { width: w, height: h }, dpr: 1, touch: w < 1000 }), P = o.page;
    await P.addInitScript(() => {
      const N = window.COUNT = { ears: {}, asked: new Set(), watch: 0 }, on = window.addEventListener, off = window.removeEventListener, L = [], cap = (c) => !!(c?.capture ?? c); // the same ear twice is one ear, as in the browser
      window.addEventListener = function (t, f, c) { if ((this || window) === window && !c?.once && !L.some((l) => l[0] === t && l[1] === f && l[2] === cap(c))) { L.push([t, f, cap(c)]); N.ears[t] = (N.ears[t] || 0) + 1; } return on.call(this || window, t, f, c); };
      window.removeEventListener = function (t, f, c) { const i = L.findIndex((l) => l[0] === t && l[1] === f && l[2] === cap(c)); if ((this || window) === window && i >= 0) { L.splice(i, 1); N.ears[t]--; } return off.call(this || window, t, f, c); };
      const ask = window.requestAnimationFrame.bind(window), drop = window.cancelAnimationFrame.bind(window); window.requestAnimationFrame = (f) => { const id = ask((t) => { N.asked.delete(id); f(t); }); N.asked.add(id); return id; }; window.cancelAnimationFrame = (id) => { N.asked.delete(id); drop(id); };
      const R = window.ResizeObserver; window.ResizeObserver = class extends R { observe(...q) { if (!this.is) { this.is = 1; N.watch++; } super.observe(...q); } disconnect() { if (this.is) { this.is = 0; N.watch--; } super.disconnect(); } };
    });
    await P.goto(`${o.url}?go&whole&class=vampire&seed=3&q=low&lvl=30`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 90000 });
    // the least of several looks: a flight over the map or a spark in the god ends by itself, a loop does not
    const count = () => P.evaluate(async () => { let n = 99; for (let i = 0; i < 8; i++) { await new Promise((k) => setTimeout(k, 60)); n = Math.min(n, COUNT.asked.size); } return `${n} pictures, ${COUNT.watch} watched, ` + Object.entries(COUNT.ears).filter((e) => e[1]).map((e) => e.join(' ')).sort().join(', '); });
    const press = (p) => P.evaluate((p) => { const b = document.querySelector(`.ways [data-open="${p}"]`), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!b.contains(t)) return `${p}: something lies over its way (${t?.className || t?.tagName})`; b.click(); return APP.G.hud.what === p && document.querySelector('.ways [aria-current]') === b ? '' : `${p} did not open`; }, p), wait = (ms) => P.waitForTimeout(ms);
    await wait(500); const shut = await count(), seen = {}; await P.evaluate(() => APP.G.hud.open('bag')); await wait(900); seen.bag = await count(); const way = round(); let was = 'bag';
    for (const p of way.slice(1)) { const e = await press(p); if (e) say(`${size} ${was} to ${e}`); await wait(p === 'map' ? 1100 : 450); const n = await count(); if (!seen[p]) seen[p] = n; else if (seen[p] !== n) say(`${size} ${was} to ${p}: ${n}\n    at first: ${seen[p]}`); was = p; }
    // a hurried thumb: gone again before the map has come
    for (const p of ['map', 'bag', 'map', 'tree', 'map', 'bag']) await press(p); await wait(1200); { const n = await count(); if (n !== seen.bag) say(`${size} in a hurry: ${n}\n    the bag alone: ${seen.bag}`); }
    await P.evaluate(() => { const H = APP.G.hud; H.open('map'); H.close(); }); await wait(900); { const n = await count(); if (n !== shut) say(`${size} closed: ${n}\n    before: ${shut}`); }
    if (o.errors.length) say(`${size}: ${o.errors.length} errors, ${o.errors[0].slice(0, 200)}`); console.log(`${size}: ${way.length - 1} steps; ${Object.entries(seen).map(([k, v]) => `${k} ${v.split(',')[0]}`).join(', ')}; closed ${shut.split(',')[0]}`); await o.close();
  }
  console.log(bad ? `${bad} faults` : 'ok: every panel ends when the next one comes'); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log(e.message); process.exit(1); });
