// A real fight, frame by frame, as a strip: how moves run into each other in the game itself (start, stop, turn, blow after blow, being hit).
//   node tools/review/scene.mjs <outdir> <class>... [n=48: pictures] [every=2: thirtieths of a second between them] [lvl=12] [seed=3] [near=2.6: metres seen] [cols=12] [from=swing: begin with the first move whose name starts so; left out: with the first move of any kind, mostly the drawing of the weapon]     -> <outdir>/<class>.jpg
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { open } = createRequire(import.meta.url)('../tests/lib.js'), A = process.argv.slice(2), dir = A.shift(), K = Object.fromEntries(A.filter((s) => s.includes('=')).map((s) => s.split('='))), L = A.filter((s) => !s.includes('=')); fs.mkdirSync(dir, { recursive: true }); let bad = 0;
const o = await open({ viewport: { width: 300, height: 300 }, dpr: 1 });
for (const c of L) {
  await o.page.goto(`${o.url}?go&class=${c}&seed=${K.seed || 3}&q=low&lvl=${K.lvl || 12}`); await o.page.waitForFunction(() => window.APP && APP.G && APP.G.live, null, { timeout: 120000 });
  const r = await o.page.evaluate(async ([N, every, near, cols, from]) => {
    APP.hold = true; const G = APP.G, st = G.stage, h = G.hero, step = () => { APP.steer(); G.update(1 / 30); st.age(1 / 30); }, busy = () => { const y = h.body.rig.layers.at(-1); return y && y.out === null && y.name.startsWith(from) && !/^idle/.test(y.name); }; let i = 0; for (; i < 1500 && !busy(); i++) step();
    const S = 166, cv = document.createElement('canvas'); cv.width = S * cols; cv.height = S * Math.ceil(N / cols); const cx = cv.getContext('2d'); cx.font = '11px sans-serif'; const names = [];
    for (let k = 0; k < N; k++) { for (let q = 0; q < every; q++) step(); const y = h.body.rig.layers.filter((l) => l.out === null).at(-1), s = h.body.st; const z0 = st.zoom; st.aim.set(s.x, st.aim.y, s.z); st.at.copy(st.aim); const D = st.dist * (st.zoom || 1), see = 2 * D * Math.tan(st.C.fov * Math.PI / 360), f = Math.min(1, near / see), W = 300; st.C.aspect = 1; st.C.updateProjectionMatrix(); st.C.setViewOffset(W, W, W / 2 * (1 - f), W / 2 * (1 - f), W * f, W * f); st.render(1e-4); st.C.clearViewOffset(); cx.drawImage(st.R.domElement, k % cols * S, Math.floor(k / cols) * S, S - 1, S - 1); cx.fillStyle = '#ffe08a'; cx.fillText(`${(k * every / 30).toFixed(2)} ${y ? y.name + ' ' + y.t.toFixed(2) : Math.hypot(s.vx, s.vz) > .4 ? 'going' : 'stands'}`, k % cols * S + 4, Math.floor(k / cols) * S + S - 6); if (y && names.at(-1) !== y.name) names.push(y.name); }
    return [cv.toDataURL('image/jpeg', .85), `after ${(i / 30).toFixed(0)} s: ${names.join(', ')}`];
  }, [+(K.n || 48), +(K.every || 2), +(K.near || 2.6), +(K.cols || 12), K.from || '']).catch((e) => { console.log(c, 'FAILED', e.message.slice(0, 400)); bad++; return null; });
  if (r) { fs.writeFileSync(`${dir}/${c}.jpg`, Buffer.from(r[0].split(',')[1], 'base64')); console.log(`${dir}/${c}.jpg`, r[1], '· errors', o.errors.filter((e) => !/404/.test(e)).length); } o.errors.length = 0;
}
await o.close(); process.exit(bad ? 1 : 0);
