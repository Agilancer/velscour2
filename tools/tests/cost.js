// What a picture costs the card, as far as a machine without one can tell: every pass with its size, its samples and its draws, the millions of
// pixels all passes fill together, what is computed, and how long the processor (which draws here in the card's stead) needs for a whole picture.
//   node tools/tests/cost.js [gpu=webgpu|webgl2] [q=mid] [size=440x956] [dpr=3] [class=paladin] [area=ruined_temple] [lvl=12] [off=cast,shafts] [frames=12] [ua=safari] [passes=1] [shot=name] [js="S.S.visible = false"]
// The time is that of a software rasteriser: it ranks what fills many pixels with long shaders, and says nothing about a phone's frame rate.
// Compare one build with another, one `off=` with another, at the same size. passes=1 lists every pass of the last picture.
const { open, OUT } = require('./lib'), path = require('node:path');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.split('=')[0], s.split('=')[1] ?? '1'])), [w, h] = (a.size || '440x956').split('x').map(Number), gpu = a.gpu || 'webgpu';
(async () => {
  const o = await open({ viewport: { width: w, height: h }, touch: true, dpr: +(a.dpr || 3) }), p = o.page;
  try {
    await p.addInitScript(() => {
      let seed = 42, ready; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      Object.defineProperty(window, 'READY', { get: () => ready, set: (v) => { ready = v; if (v && window.APP) APP.hold = true; } });
      const W = window.WORK = { passes: [], compute: 0, submits: 0, writes: 0, binds: 0, cur: null, on: false };
      if (window.GPUTexture) {
        const view = GPUTexture.prototype.createView; GPUTexture.prototype.createView = function (...q) { const v = view.apply(this, q), m = q[0]?.baseMipLevel || 0; v.__s = [Math.max(1, this.width >> m), Math.max(1, this.height >> m), this.sampleCount, this.format, this.label]; return v; };
        const begin = GPUCommandEncoder.prototype.beginRenderPass; GPUCommandEncoder.prototype.beginRenderPass = function (d) { const r = begin.call(this, d); if (W.on) { const c = [...(d.colorAttachments || [])].filter(Boolean), v = c[0]?.view || d.depthStencilAttachment?.view, s = v?.__s || [0, 0, 1, '?', '']; W.cur = { w: s[0], h: s[1], n: s[2], fmt: c.length ? c.map((x) => x.view.__s?.[3]).join('+') : 'depth ' + s[3], label: d.label || s[4] || '', draws: 0, load: c[0]?.loadOp || d.depthStencilAttachment?.depthLoadOp, store: c[0]?.storeOp, resolve: !!c[0]?.resolveTarget }; W.passes.push(W.cur); r.__i = W.cur; } return r; };
        for (const k of ['draw', 'drawIndexed', 'drawIndirect', 'drawIndexedIndirect']) { const f = GPURenderPassEncoder.prototype[k]; GPURenderPassEncoder.prototype[k] = function (...q) { if (this.__i) this.__i.draws++; return f.apply(this, q); }; }
        const bun = GPURenderPassEncoder.prototype.executeBundles; GPURenderPassEncoder.prototype.executeBundles = function (b) { b = [...b]; if (this.__i) this.__i.draws += b.length; return bun.call(this, b); };
        const sb = GPURenderPassEncoder.prototype.setBindGroup; GPURenderPassEncoder.prototype.setBindGroup = function (...q) { if (W.on) W.binds++; return sb.apply(this, q); };
        const dis = GPUComputePassEncoder.prototype.dispatchWorkgroups; GPUComputePassEncoder.prototype.dispatchWorkgroups = function (...q) { if (W.on) W.compute++; return dis.apply(this, q); };
        const sub = GPUQueue.prototype.submit; GPUQueue.prototype.submit = function (...q) { if (W.on) W.submits++; return sub.apply(this, q); };
        const wb = GPUQueue.prototype.writeBuffer; GPUQueue.prototype.writeBuffer = function (...q) { if (W.on) W.writes++; return wb.apply(this, q); };
      }
      const G = WebGL2RenderingContext.prototype, fb = new WeakMap(), size = new WeakMap();
      const ts = G.texStorage2D; G.texStorage2D = function (t, l, f, x, y) { size.set(this.getParameter(0x8069), [x, y, 1]); return ts.apply(this, arguments); };
      const ti = G.texImage2D; G.texImage2D = function (...q) { if (q.length >= 9 && !q[1]) { const T = this.getParameter(0x8069); if (T) size.set(T, [q[3], q[4], 1]); } return ti.apply(this, q); };
      const rs = G.renderbufferStorageMultisample; G.renderbufferStorageMultisample = function (t, s, f, x, y) { size.set(this.getParameter(0x8CA7), [x, y, Math.max(1, s)]); return rs.apply(this, arguments); };
      const ft = G.framebufferTexture2D; G.framebufferTexture2D = function (t, at, tt, tex, lvl) { const F = this.getParameter(0x8CA6); if (F && tex && size.has(tex)) { const s = size.get(tex); fb.set(F, [Math.max(1, s[0] >> lvl), Math.max(1, s[1] >> lvl), 1]); } return ft.apply(this, arguments); };
      const fr = G.framebufferRenderbuffer; G.framebufferRenderbuffer = function (t, at, rt, rb) { const F = this.getParameter(0x8CA6); if (F && rb && size.has(rb)) fb.set(F, size.get(rb)); return fr.apply(this, arguments); };
      const bf = G.bindFramebuffer; G.bindFramebuffer = function (t, F) { if (W.on && t !== 0x8CA8) { const s = F ? fb.get(F) || [0, 0, 1] : [this.drawingBufferWidth, this.drawingBufferHeight, 1]; if (!W.cur || W.cur.F !== F || W.cur.draws) { W.cur = { F, w: s[0], h: s[1], n: s[2], fmt: F ? 'target' : 'screen', label: '', draws: 0 }; W.passes.push(W.cur); } } return bf.apply(this, arguments); };
      for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const f = G[k]; G[k] = function (...q) { if (W.on && W.cur) W.cur.draws++; return f.apply(this, q); }; }
      const bl = G.blitFramebuffer; G.blitFramebuffer = function (...q) { if (W.on) W.blits = (W.blits || 0) + 1; return bl.apply(this, q); };
    });
    if (a.ua === 'safari') await p.addInitScript(() => Object.defineProperty(Navigator.prototype, 'userAgent', { get: () => 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1' }));      /* what rests on WebKit (gpu.js, WEBKIT) rests here too */
    await p.goto(o.url + `?go&whole&noquests&noway&seed=${a.seed || 3}&lvl=${a.lvl || 12}&class=${a.class || 'paladin'}&q=${a.q || 'mid'}&area=${a.area || 'ruined_temple'}&gpu=${gpu}&off=${a.off || ''}${a.on ? '&on=' + a.on : ''}`);
    await p.waitForFunction(() => window.FAILED || window.READY, null, { timeout: 420000 });
    const r = await p.evaluate(async ({ gpu, frames, warm, code }) => {
      if (window.FAILED || APP.stage.gpu !== (gpu === 'webgpu')) throw Error(window.FAILED || APP.gpu.why || 'wrong renderer');
      const G = APP.G, S = APP.stage, R = S.R, D = S.gpu && R.backend.device, gl = !S.gpu && R.getContext(), px = new Uint8Array(4); APP.hold = true;
      const step = (dt) => { APP.camera(dt); APP.steer(); G.update(dt); }, done = async () => { if (D) await D.queue.onSubmittedWorkDone(); else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } };
      for (let i = 0; i < warm; i++) { step(1 / 30); S.age(1 / 30); } S.at.copy(S.aim);
      if (code) new Function('APP', 'S', 'G', code)(APP, S, G);      /* js=...: something to switch off before the count, to find what costs */
      for (let i = 0; i < 4; i++) { step(1 / 60); S.render(1 / 60); await done(); await new Promise(requestAnimationFrame); }
      const wall = [], js = [], upd = [], W = window.WORK; let last = null;
      for (let i = 0; i < frames; i++) {
        W.passes = []; W.compute = W.submits = W.writes = W.binds = 0; W.blits = 0; W.cur = null; W.on = true; const t0 = performance.now(); step(1 / 60); const t1 = performance.now(); S.render(1 / 60); APP.hud.frame(1 / 60); const t2 = performance.now(); await done(); const t3 = performance.now(); W.on = false;
        upd.push(t1 - t0); js.push(t2 - t1); wall.push(t3 - t1); last = { passes: W.passes.filter((x) => x.draws), compute: W.compute, submits: W.submits, writes: W.writes, binds: W.binds, blits: W.blits, draws: R.info.render.drawCalls ?? R.info.render.calls, tris: R.info.render.triangles }; await new Promise(requestAnimationFrame);
      }
      const mid = (v) => v.slice().sort((x, y) => x - y)[v.length >> 1], all = W.all = (W.all || []);
      return { area: G.place.id, foes: G.foes.length, awake: G.foes.filter((f) => !f.asleep).length, size: [S.post.w, S.post.h], canvas: [R.domElement.width, R.domElement.height], wall: mid(wall), js: mid(js), upd: mid(upd), walls: wall.map((x) => Math.round(x)), last };
    }, { gpu, frames: +(a.frames || 12), warm: +(a.warm || 120), code: a.js && process.argv.slice(2).find((x) => x.startsWith('js=')).slice(3) });
    const L = r.last, mp = (x) => x.w * x.h * x.n / 1e6, sum = L.passes.reduce((s, x) => s + mp(x), 0);
    console.log(`${gpu} ${a.q || 'mid'} ${a.off ? 'off=' + a.off + ' ' : ''}${r.area}: picture ${r.size.join(' x ')} on a canvas of ${r.canvas.join(' x ')}, ${r.foes} foes (${r.awake} awake)`);
    console.log(`passes ${L.passes.length}, samples filled ${sum.toFixed(2)} M, draws ${L.draws}, triangles ${Math.round(L.tris / 1000)}k, compute ${L.compute}, submits ${L.submits}, buffer writes ${L.writes}, bind groups ${L.binds}${L.blits ? ', blits ' + L.blits : ''}`);
    console.log(`software time: a picture ${r.wall.toFixed(0)} ms (script of it ${r.js.toFixed(1)} ms), a step ${r.upd.toFixed(1)} ms   [${r.walls.join(' ')}]`);
    if (a.passes) for (const x of L.passes) console.log('   ' + `${x.w} x ${x.h}${x.n > 1 ? ' x' + x.n : ''}`.padEnd(18), mp(x).toFixed(2).padStart(6) + ' M', String(x.draws).padStart(4) + ' draws ', (x.fmt + ' ' + (x.label || '')).slice(0, 70), x.load || '', x.resolve ? 'resolve' : '');
    if (a.shot) { const url = await p.evaluate(() => { APP.stage.render(1 / 60); return APP.stage.R.domElement.toDataURL('image/png'); }); require('node:fs').writeFileSync(path.join(OUT, path.basename(a.shot) + '.png'), Buffer.from(url.split(',')[1], 'base64')); }      // the canvas itself, read in the task that drew it: a screenshot of the page shows a WebGPU canvas black here
    if (o.errors.length) process.exitCode = 1;
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
