// Every kind of room of one land on one sheet, in the game's own light, nobody in it: for building a land, and for the neighbour test.
//   node tools/review/rooms.js <out.jpg> crowfield [seeds=3,5] [zoom=1.25] [cell=520x420] [cols=4] [kinds=barn,wedding] [q=mid]
const { open } = require('../tests/lib'), fs = require('fs'); const [,, file, land, ...R] = process.argv, a = Object.fromEntries(R.map((s) => s.split('='))), [w, h] = (a.cell || '520x420').split('x').map(Number), cols = +(a.cols || 4), seeds = (a.seeds || '3,5').split(',').map(Number);
(async () => {
  const o = await open({ viewport: { width: w, height: h } }), P = o.page; await P.goto(`${o.url}?go&whole&class=paladin&seed=${seeds[0]}&q=${a.q || 'mid'}&area=${land}`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 100000 }); const seen = {}, cells = [];
  for (const seed of seeds) {
    const L = await P.evaluate(async ([seed, first, land, seen, only, zoom, w, h]) => {
      const G = APP.G, st = G.stage; APP.hold = true; document.querySelector('#ui').style.display = 'none'; if (seed !== first) await G.load(G.hero.save, { seed, area: land }); for (const f of G.foes.slice()) f.body.root.visible = false; G.packs.length = 0; G.hero.body.root.visible = false; const out = [];
      for (const r of G.A.rooms) { if (seen[r.kind] || (only && !only.includes(r.kind))) continue; seen[r.kind] = 1; const big = Math.max(r.w, r.h) * 4; st.zoom = zoom * (big > 24 ? 1.35 : 1); st.pitch = .9; st.aim.set(r.cx - 1, 0, r.cz - 1); st.at.copy(st.aim); G.stage.hero = null; for (let i = 0; i < 12; i++) { G.build.refresh(); G.build.update(.05, r.cx, r.cz); G.sky?.update?.(.05, r.cx, r.cz); st.age(.05); } st.watch(1e4, 0, 1e4); st.post.render(st.S, st.C, st.lights, .02); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(document.querySelector('#c'), 0, 0, w, h); g.font = '600 15px sans-serif'; g.fillStyle = '#fff'; g.fillText(`${r.kind} ${r.w}x${r.h}`, 10, 20); out.push([r.kind, c.toDataURL('image/jpeg', .9), Math.round(st.R.info.render.triangles / 1000)]); }
      return out; }, [seed, seeds[0], land, seen, a.kinds?.split(','), +(a.zoom || 1.25), w, h]);
    for (const l of L) { seen[l[0]] = 1; cells.push(l); }
  }
  const img = await P.evaluate(async ([cells, w, h, cols]) => { const c = document.createElement('canvas'); c.width = w * Math.min(cols, cells.length); c.height = h * Math.ceil(cells.length / cols); const g = c.getContext('2d'); let i = 0; for (const [, u] of cells) { const m = new Image(); m.src = u; await m.decode(); g.drawImage(m, i % cols * w, (i / cols | 0) * h); i++; } return c.toDataURL('image/jpeg', .88); }, [cells, w, h, cols]);
  fs.writeFileSync(file, Buffer.from(img.split(',')[1], 'base64')); console.log(cells.map((c) => c[0] + ' ' + c[2] + 'k').join(', '), 'errors', o.errors.length, (o.errors[0] || '').slice(0, 300)); await o.close();
})();
