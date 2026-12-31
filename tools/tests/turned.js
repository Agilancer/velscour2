// A phone from the title to Herrington Hollow, turned on its side again and again: what the page and the card hold, and that neither grows with the turning.
// The owner, 30 December 2026: a white screen and a reload before leaving the town, sooner when the phone was turned. WebGL2 kept every picture twice (313 MiB unpacked beside 303 MB on the card).
//   node tools/tests/turned.js [gpu=webgl2|webgpu] [q=low|mid|high] [turns=6] [out=dir]        four minutes; gpu=webgl2 is what a phone gets (render/gpu.js, RUNGS)
// Counted here, not asked of the browser: bytes of every texture and renderbuffer made and deleted (WebGL2) or created and destroyed (WebGPU), and the pixels of every ImageBitmap that is still open.
// What it cannot tell: what a real phone does with that memory. It tells when somebody makes it worse.
const { open } = require('./lib'), assert = require('node:assert/strict'), fs = require('fs');
const A = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), gpu = A.gpu || 'webgl2', turns = +(A.turns || 6), W = 430, H = 932, timeout = 240000;
const MOST = { bitmaps: gpu === 'webgl2' ? 40 : 90, growth: 24, textures: 16 };      // MiB of open pictures in the town; MB and textures the card may gain from the third turn to the last
function count() {
  const M = window.MEM = { tex: 0, texN: 0, rb: 0, bm: 0, bmPeak: 0, peak: 0 }, up = () => { M.peak = Math.max(M.peak, M.tex + M.rb); };
  const make = createImageBitmap, close = ImageBitmap.prototype.close;
  window.createImageBitmap = async (...a) => { const b = await make(...a); M.bm += b.width * b.height * 4; M.bmPeak = Math.max(M.bmPeak, M.bm); return b; };
  ImageBitmap.prototype.close = function () { if (this.width) M.bm -= this.width * this.height * 4; return close.call(this); };
  const BPP = { 0x8058: 4, 0x8C43: 4, 0x881A: 8, 0x8814: 16, 0x8229: 1, 0x822B: 2, 0x822D: 2, 0x822F: 4, 0x8C3A: 4, 0x81A6: 4, 0x8CAC: 4, 0x81A5: 2, 0x88F0: 4, 0x8CAD: 8, 0x8051: 3, 0x8C41: 3, 0x1908: 4, 0x1907: 3, 0x1903: 1, 0x8227: 2 }, bpp = (f) => BPP[f] || 4;
  const hook = (gl) => {
    if (gl.counted) return; gl.counted = true; const S = new WeakMap(), RS = new WeakMap(), bound = {}; let rb = null;
    const wrap = (k, f) => { const was = gl[k]; if (was) gl[k] = function (...a) { try { f(...a); } catch { /* counting never breaks the game */ } return was.apply(this, a); }; };
    const face = (t) => (t >= 0x8515 && t <= 0x851A ? 0x8513 : t), size = (t, b) => { if (!t) return; M.tex += b - (S.get(t) || 0); S.set(t, b); up(); };
    wrap('createTexture', () => { M.texN++; }); wrap('bindTexture', (tg, t) => { bound[tg] = t; }); wrap('deleteTexture', (t) => { if (t) { M.texN--; M.tex -= S.get(t) || 0; S.delete(t); } });
    wrap('texStorage2D', (tg, lv, f, w, h) => { const t = bound[tg]; if (t && lv > 1) t.mips = true; /* room for the smaller sizes is counted here, not once more when they are made */ size(t, w * h * bpp(f) * (lv > 1 ? 4 / 3 : 1) * (tg === 0x8513 ? 6 : 1)); }); wrap('texStorage3D', (tg, lv, f, w, h, d) => size(bound[tg], w * h * d * bpp(f) * (lv > 1 ? 4 / 3 : 1)));
    wrap('texImage2D', (tg, lv, f, a, b, c, d, e) => { if (lv !== 0) return; const dims = typeof c === 'number' && e !== undefined, w = dims ? a : c?.width || 0, h = dims ? b : c?.height || 0; size(bound[face(tg)], w * h * bpp(f) * (tg !== 0x0DE1 ? 6 : 1)); });
    wrap('generateMipmap', (tg) => { const t = bound[tg]; if (t && !t.mips) { t.mips = true; size(t, (S.get(t) || 0) * 4 / 3); } });
    wrap('bindRenderbuffer', (tg, r) => { rb = r; }); const sizeR = (b) => { if (rb) { M.rb += b - (RS.get(rb) || 0); RS.set(rb, b); up(); } };
    wrap('renderbufferStorage', (tg, f, w, h) => sizeR(w * h * bpp(f))); wrap('renderbufferStorageMultisample', (tg, n, f, w, h) => sizeR(w * h * bpp(f) * Math.max(1, n))); wrap('deleteRenderbuffer', (r) => { if (r) { M.rb -= RS.get(r) || 0; RS.delete(r); } });
  };
  for (const C of [HTMLCanvasElement, globalThis.OffscreenCanvas]) if (C) { const get = C.prototype.getContext; C.prototype.getContext = function (kind, ...a) { const c = get.call(this, kind, ...a); if (c && /webgl/.test(kind)) hook(c); return c; }; }
  if (globalThis.GPUDevice) {
    const bytes = (f) => (/rgba32float/.test(f) ? 16 : /rgba16/.test(f) ? 8 : /^r8|stencil8|astc|bc\d|etc2/.test(f) ? 1 : /^rg8|^r16|depth16/.test(f) ? 2 : 4), TS = new WeakMap();
    const ct = GPUDevice.prototype.createTexture; GPUDevice.prototype.createTexture = function (d) { const t = ct.call(this, d), s = d.size, w = s.width ?? s[0], h = s.height ?? s[1] ?? 1, z = s.depthOrArrayLayers ?? s[2] ?? 1, b = w * h * z * bytes(d.format) * (d.sampleCount || 1) * ((d.mipLevelCount || 1) > 1 ? 4 / 3 : 1); TS.set(t, b); M.tex += b; M.texN++; up(); return t; };
    const dt = GPUTexture.prototype.destroy; GPUTexture.prototype.destroy = function () { const b = TS.get(this); if (b !== undefined) { M.tex -= b; M.texN--; TS.delete(this); } return dt.call(this); };
  }
  // The clock is the test's: nothing moves on by itself between two measurements.
  const raf = requestAnimationFrame; window.requestAnimationFrame = (f) => raf((t) => { if (window.HELD && window.APP) APP.hold = true; f(t); });
}
(async () => {
  const o = await open({ viewport: { width: W, height: H }, dpr: 3, touch: true }), P = o.page, faults = []; P.on('crash', () => o.errors.push('the page crashed'));
  const ok = (cond, text) => { if (!cond) { faults.push(text); console.log('FAULT:', text); } };
  try {
    await P.addInitScript(count);
    const mb = (x) => Math.round(x / 1048576);
    const read = async (tag) => { const r = await P.evaluate(async () => { const st = APP.stage, c = st.R.domElement, P = (await import('/src/core/glb.js')).PICTURES, m = (x) => Math.round(x / 1048576); return { page: m(MEM.bm), card: m(MEM.tex + MEM.rb), textures: MEM.texN, peak: m(MEM.peak), canvas: c.width + 'x' + c.height, wide: c.width > c.height, late: P.late.length, held: P.gone.size, q: st.Q.name, gpu: st.gpu, sizes: window.SIZES || 0, gl: st.gpu ? 0 : st.R.getContext().getError() }; }); console.log(tag.padEnd(16), JSON.stringify(r)); return r; };
    const turn = async (wide) => { await P.setViewportSize(wide ? { width: H, height: W } : { width: W, height: H }); await P.waitForFunction((wide) => { const c = APP.stage.R.domElement; return (c.width > c.height) === wide && !APP.stage.settling; }, wide, { timeout }); };
    await P.goto(`${o.url}?gpu=${gpu}${A.q ? '&q=' + A.q : ''}`, { timeout }); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout }); assert.equal(await P.evaluate(() => window.FAILED), undefined);
    const title = await read('title'); await turn(true); await P.waitForTimeout(500); await turn(false); await P.waitForTimeout(500); await read('title, turned');
    await P.tap('#boot [data-mode=new]'); await P.waitForFunction(() => APP.alone, null, { timeout }); await read('hall'); await turn(true); await P.waitForTimeout(500); await turn(false); await read('hall, turned');
    await P.evaluate(() => { APP.choose('paladin'); }); await P.waitForFunction(() => APP.G.hero.save.cls === 'paladin' && !APP.pick, null, { timeout });
    await P.evaluate(() => { document.querySelector('.descend').click(); }); await P.waitForFunction(() => APP.naming.on, null, { timeout: 5000 }); await P.fill(".naming input", "Ned Tallow"); await P.evaluate(() => document.querySelector(".naming .yes").click());      /* not a click of the mouse: under software WebGPU the button never stands still long enough for one */  await P.waitForFunction(() => APP.G.live, null, { timeout });
    ok((await P.evaluate(() => APP.G.place.id)) === 'herrington_hollow', 'a new hero does not begin in Herrington Hollow');
    // Stand still in the town, let whatever is still on its way arrive, and draw: from here on only the turning changes anything.
    await P.evaluate(() => { window.HELD = true; }); await P.waitForFunction(() => APP.hold, null, { timeout }); await P.waitForTimeout(6000);
    const draw = () => P.evaluate(() => { const st = APP.stage; for (let i = 0; i < 3; i++) { APP.camera(1 / 30); st.render(1 / 30); } while (st.feed(16)) ; });
    await draw(); const town = await read('town');
    ok(!title.gl && !town.gl, 'the card complains');
    ok(town.page <= MOST.bitmaps, `${town.page} MiB of unpacked pictures are held in the town, ${MOST.bitmaps} at most`);
    if (gpu === 'webgl2') ok(town.late === 0 && town.held > 100, 'pictures on the card are still kept unpacked beside them');
    // One turn of a phone is several sizes in a row: the picture chain is built once for it.
    await P.evaluate(() => { const p = APP.stage.post, was = p.size.bind(p); window.SIZES = 0; p.size = (...a) => { SIZES++; return was(...a); }; });
    const rows = [];
    for (let i = 0; i < turns; i++) {
      const wide = i % 2 === 0, before = await P.evaluate(() => SIZES);
      await P.setViewportSize(wide ? { width: H - 60, height: W + 20 } : { width: W + 20, height: H - 60 }); await P.waitForTimeout(40); await P.setViewportSize(wide ? { width: H - 20, height: W } : { width: W, height: H - 20 }); await P.waitForTimeout(40); await turn(wide); await draw();
      const r = await read(`turn ${i + 1} ${wide ? 'wide' : 'tall'}`); rows.push(r);
      ok(r.wide === wide, `turn ${i + 1}: the picture did not follow the phone`); ok(!r.gl, `turn ${i + 1}: the card complains`); ok(r.sizes - before === 1, `turn ${i + 1}: the picture chain was built ${r.sizes - before} times for one turn`);
      ok(r.page <= MOST.bitmaps, `turn ${i + 1}: ${r.page} MiB of unpacked pictures`);
      if (A.out) { fs.mkdirSync(A.out, { recursive: true }); if (i < 2) await P.screenshot({ path: `${A.out}/turned_${gpu}_${wide ? 'wide' : 'tall'}.png`, scale: 'css' }); }
    }
    if (rows.length > 3) { const a = rows[2], b = rows[rows.length - 1 - (rows.length - 3) % 2]; ok(b.card - a.card <= MOST.growth, `the card gained ${b.card - a.card} MB from turn 3 to turn ${rows.indexOf(b) + 1}`); ok(b.textures - a.textures <= MOST.textures, `the card gained ${b.textures - a.textures} textures from turn 3 to turn ${rows.indexOf(b) + 1}`); }
    ok(!(await P.evaluate(() => window.FAILED)), 'the game failed'); ok(!o.errors.length, 'errors: ' + o.errors.slice(0, 2).join(' | ').slice(0, 300));
    console.log(faults.length ? `FAULT: ${faults.length}, see above` : `ok: ${town.page} MiB unpacked and ${town.card} MB on the card in the town (${gpu}, ${town.q}); ${turns} turns, most ever on the card ${rows[rows.length - 1].peak} MB`);
  } finally { await o.close(); }
  process.exit(faults.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
