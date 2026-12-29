// ?bench on a phone: what each part of a picture costs on this very machine, in milliseconds. The game is held still, and each part is drawn twelve times one after another without waiting for
// the screen; then the card is made to finish (WebGL2: a pixel is read back; WebGPU: onSubmittedWorkDone) and the clock is read. So a number here is processor and card together, free of the screen's beat.
// `script` is the part of it the page itself spent handing the work over. Read the table as differences: the scene with its shadow redrawn less the scene without is the shadow, and so on.
// Loaded only when asked for (main.js). One screenshot of the table is the whole report. Tap it away and the game goes on.
import * as THREE from 'three';
const K = 12;
export async function bench(app) {
  const st = app.stage, R = st.R, P = st.post, S = st.S, C = st.C, gpu = !!st.gpu, rows = [], dev = gpu && R.backend.device, gl = !gpu && R.getContext(), px = new Uint8Array(4), Sh = gpu ? st.moon.shadow : R.shadowMap, scale = st.scale;
  if (app.benching || st.lost) return; app.benching = true;
  const done = async () => { if (gpu) await dev.queue.onSubmittedWorkDone(); else { R.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.finish(); } };
  // Two pictures first, unmeasured: a look not seen before builds its shader there, not on the clock.
  const time = async (name, draw, before, after) => {
    try { before?.(); for (let i = 0; i < 2; i++) draw(); await done(); const t0 = performance.now(); for (let i = 0; i < K; i++) draw(); const t1 = performance.now(); await done(); rows.push([name, (performance.now() - t0) / K, (t1 - t0) / K]); }
    catch (e) { rows.push([name, NaN, NaN, String(e?.message || e).slice(0, 60)]); } finally { try { after?.(); } catch { /* the table matters more */ } }
  };
  const scene = () => { R.setRenderTarget(P.main); R.render(S, C); }, whole = () => st.render(0), plain = new THREE.MeshBasicMaterial({ color: '#777' }), nobody = [], size = (k) => { st.scale = k; st.size(st.w, st.h); };
  const label = document.createElement('output'); label.style.cssText = 'position:fixed;z-index:10001;inset:0;margin:auto;height:max-content;width:max-content;max-width:100vw;white-space:pre;background:#090b10f2;color:#f8ecd4;font:11px/1.35 monospace;padding:8px 10px'; label.textContent = 'Measuring. Hold on…'; document.body.append(label);
  await new Promise((r) => setTimeout(r, 60));
  try {
    await time('whole picture', whole);
    Sh.autoUpdate = false;
    await time('scene, shadow kept', scene);
    await time('scene, moon shadow redrawn', () => { Sh.needsUpdate = true; scene(); });
    await time('scene, all surfaces plain', scene, () => { S.overrideMaterial = plain; }, () => { S.overrideMaterial = null; });
    await time('scene, nobody in it', scene, () => S.traverse((o) => { if (o.isSkinnedMesh && o.visible) { nobody.push(o); o.visible = false; } }), () => { for (const o of nobody) o.visible = true; });
    scene(); if (!P.shafts) await time('fog', () => P.go(P.mFog, P.fog));
    await time('bloom', () => { if (!P.bloom?.draw(P)) P.filterBloom(); });
    await time('outlines', () => P.lines.draw(R, C, P.main.depthTexture));
    await time('grade, to the screen', () => P.go(P.mOut, null));
    for (const k of [.75, .5]) { await time(`whole picture, ${k} wide`, whole, () => size(k)); Sh.autoUpdate = false; await time(`scene, shadow kept, ${k} wide`, scene); }
  } finally { st.scale = scale; st.size(st.w, st.h); S.overrideMaterial = null; plain.dispose(); }
  const n = (v) => (Number.isFinite(v) ? v.toFixed(1).padStart(6) : '     ?'), head = `${gpu ? 'WebGPU' : 'WebGL2'} ${st.Q.name} ${P.w}×${P.h}, ${K} pictures each, ms a picture`;
  label.textContent = [head, 'part'.padEnd(30) + ' total script', ...rows.map((r) => r[0].padEnd(30) + n(r[1]) + n(r[2]) + (r[3] ? '\n  ' + r[3] : '')), 'Tap to go on.'].join('\n'); label.style.pointerEvents = 'auto';
  app.benched = { head, rows }; console.info(label.textContent);
  label.addEventListener('pointerdown', (e) => { e.stopPropagation(); label.remove(); app.benching = false; app.resetTime = true; }, { once: true });
}
