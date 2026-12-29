// ?bench on a phone: what each part of a picture costs on this very machine, in milliseconds. The game is held still, and each part is drawn twelve times one after another without waiting for
// the screen; then the card is made to finish (WebGL2: a pixel is read back; WebGPU: onSubmittedWorkDone) and the clock is read. So a number here is processor and card together, free of the screen's beat.
// `script` is the part of it the page itself spent handing the work over. Read the table as differences: the scene with its shadow redrawn less the scene without is the shadow, and so on.
// Then the game is let go again and measured as it plays, with one thing taken away at a time (see `live` below).
// Loaded only when asked for (main.js). One screenshot of the two tables is the whole report. Tap it away and the game goes on.
import * as THREE from 'three';
import { BONES } from './bones.js';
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
    // The bodies cost five times the rest of the scene on the iPhone, and it was not that their shader may discard (tried and measured: 6.9 against 7.3 ms). More guesses, one row each: their back faces, the number of their triangles, the wound part of their shader, their shadows.
    const bodies = [], mats = new Set(), geos = new Map(); S.traverse((o) => { if (o.isSkinnedMesh && o.visible && o.material?.userData?.u?.uGone) { bodies.push(o); mats.add(o.material); if (!geos.has(o.geometry)) geos.set(o.geometry, { ...o.geometry.drawRange }); } });
    await time('scene, bodies one-sided', scene, () => { for (const m of mats) { m.side0 = m.side; m.side = THREE.FrontSide; m.needsUpdate = true; } }, () => { for (const m of mats) { m.side = m.side0; m.needsUpdate = true; } });
    await time('scene, bodies a third of tris', scene, () => { for (const [g, r] of geos) { const n = Number.isFinite(r.count) ? r.count : g.index ? g.index.count : g.attributes.position.count; g.setDrawRange(r.start, Math.floor(n / 9) * 3); }      /* of the level of detail in use: one index holds all three (cutGeo) */ }, () => { for (const [g, r] of geos) g.setDrawRange(r.start, r.count); });
    await time('scene, bodies unwounded', scene, () => { for (const m of mats) { delete m.defines.USE_WOUNDS; m.needsUpdate = true; } }, () => { for (const m of mats) { m.defines.USE_WOUNDS = 1; m.needsUpdate = true; } });
    await time('scene, bodies lowest detail', scene, () => { for (const g of geos.keys()) if (g.low) g.setDrawRange(g.low[0], g.low[1]); }, () => { for (const [g, r] of geos) g.setDrawRange(r.start, r.count); });
    await time('scene, bodies no lamps/shadow', scene, () => { for (const m of mats) { delete m.defines.USE_GRID; m.needsUpdate = true; } for (const o of bodies) { o.recv0 = o.receiveShadow; o.receiveShadow = false; } }, () => { for (const m of mats) { m.defines.USE_GRID = 1; m.needsUpdate = true; } for (const o of bodies) o.receiveShadow = o.recv0; });
    // Depth first: ANGLE writes a sample mask from every Metal shader that takes a derivative (ShaderLang.h, writeHelperSampleMask), and such a shader is said to lose the card's sorting-out of the hidden just as one
    // that discards. If so, a body is shaded once for every layer it has. Here the bodies are first drawn with their own vertex shader and an empty fragment shader, colour off; after that only what is seen passes.
    const lamps = [], mask = C.layers.mask, deep = new Map(), thin = (m, flat) => { const k = flat ? 'f' : 'd'; let d = deep.get(m)?.[k]; if (!d) { d = Object.create(m); const key = m.customProgramCacheKey?.() || ''; d.customProgramCacheKey = () => key + ':' + k; d.onBeforeCompile = (sh, r) => { m.onBeforeCompile?.(sh, r); const i = sh.fragmentShader.lastIndexOf('void main()'); sh.fragmentShader = sh.fragmentShader.slice(0, i) + `void main() { gl_FragColor = vec4(${flat ? '.3, .28, .25, 1.' : '0.'}); }`; }; if (!flat) { d.colorWrite = false; d.polygonOffset = true; d.polygonOffsetFactor = 1; d.polygonOffsetUnits = 2; } deep.set(m, { ...deep.get(m), [k]: d }); } return d; }, depth = (m) => thin(m, false);
    await time('scene, bodies depth first', () => { R.setRenderTarget(P.main); R.clear(); for (const o of bodies) o.material = depth(o.mat0); C.layers.set(1); R.autoClear = false; try { R.render(S, C); for (const o of bodies) o.material = o.mat0; C.layers.mask = mask; R.render(S, C); } finally { R.autoClear = true; C.layers.mask = mask; for (const o of bodies) o.material = o.mat0; } },
      () => { for (const o of bodies) { o.mat0 = o.material; o.layers.enable(1); } S.traverse((o) => { if (o.isLight && !o.layers.isEnabled(1)) { lamps.push(o); o.layers.enable(1); } }); }, () => { for (const o of bodies) o.layers.disable(1); for (const o of lamps) o.layers.disable(1); });
    // None of the seven moved on the iPhone (5.1 ms the scene, 4.4 to 5.7 each of them, 0.8 with nobody in it and 0.8 with every surface plain). So it is neither sides, triangles, wounds, lamps nor what lies hidden. Five more, each of which takes one thing away
    // and leaves the rest: the bodies alone plain; their own shape and an empty fragment shader; all of them with one material (then nothing is bound anew between two of them); pictures of one pixel; and their bones written before the picture begins
    // instead of one by one in the middle of it (ANGLE on Metal ends the pass when a picture is written that the card still reads: mtl_resources.mm, replaceRegion).
    const all = (f) => { for (const o of bodies) o.material = f(o); }, back = () => { for (const o of bodies) o.material = o.mat0; }, keep = () => { for (const o of bodies) o.mat0 = o.material; };
    const skins = [...new Set(bodies.map((o) => o.skeleton).filter(Boolean))], still = () => {}, MAPS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'], dot = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); dot.needsUpdate = true;
    await time('scene, bodies plain', scene, () => { keep(); all(() => plain); }, back);
    await time('scene, bodies flat, own shape', scene, () => { keep(); all((o) => thin(o.mat0, true)); }, back);
    await time('scene, bodies one material', scene, () => { keep(); all(() => bodies[0].mat0); }, back);
    await time('scene, bodies tiny pictures', scene, () => { for (const m of mats) { m.maps0 = MAPS.map((k) => m[k]); for (const k of MAPS) if (m[k]) m[k] = dot; } }, () => { for (const m of mats) MAPS.forEach((k, i) => { m[k] = m.maps0[i]; }); });
    // Since then bones.js writes them early and never into a picture the card still reads. The old way beside it, and no writing at all (every skeleton held still): the floor of what the writing can cost.
    const was = BONES.late, held = () => { for (const k of skins) if (!Object.hasOwn(k, 'update')) { k.update = still; k.held = true; } }, loose = () => { for (const k of skins) if (k.held) { delete k.update; delete k.held; } };
    await time('scene, bones written late', scene, () => { BONES.late = true; }, () => { BONES.late = was; });
    await time('scene, bones not written', scene, held, loose);
    app.bodies = { bodies, thin, deep, dot };
    await time('scene, bodies cast no shadow', () => { Sh.needsUpdate = true; scene(); }, () => { for (const o of bodies) { o.cast0 = o.castShadow; o.castShadow = false; } }, () => { for (const o of bodies) o.castShadow = o.cast0; });
    rows.push([`(${bodies.length} bodies' pieces, ${Math.round(bodies.reduce((a, o) => a + (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3, 0) / 1000)}k tris)`, NaN, NaN]);
    await time('scene, moon shadow redrawn', () => { Sh.needsUpdate = true; scene(); });
    await time('scene, all surfaces plain', scene, () => { S.overrideMaterial = plain; }, () => { S.overrideMaterial = null; });
    await time('scene, nobody in it', scene, () => S.traverse((o) => { if (o.isSkinnedMesh && o.visible) { nobody.push(o); o.visible = false; } }), () => { for (const o of nobody) o.visible = true; });
    scene(); if (!P.shafts) await time('fog', () => P.go(P.mFog, P.fog));
    await time('bloom', () => { if (!P.bloom?.draw(P)) P.filterBloom(); });
    await time('outlines', () => P.lines.draw(R, C, P.main.depthTexture));
    await time('grade, to the screen', () => P.go(P.mOut, null));
    for (const k of [.75, .5]) { await time(`whole picture, ${k} wide`, whole, () => size(k)); Sh.autoUpdate = false; await time(`scene, shadow kept, ${k} wide`, scene); }
    // A picture a twentieth as wide has next to no pixels: what a row still costs here is what the card and the browser do for each thing drawn, however small it is on the screen. With the rows above: is a body dear by its pixels or by being drawn at all?
    size(.05); st.render(0); Sh.autoUpdate = false; const few = `${P.w}×${P.h}`;
    await time(`scene at ${few}`, scene);
    await time(`  bodies plain at ${few}`, scene, () => { for (const o of bodies) { o.mat0 = o.material; o.material = plain; } }, () => { for (const o of bodies) o.material = o.mat0; });
    await time(`  nobody in it at ${few}`, scene, () => { for (const o of nobody) o.visible = false; }, () => { for (const o of nobody) o.visible = true; });
  } finally { st.scale = scale; st.size(st.w, st.h); S.overrideMaterial = null; }
  // The second table: the game goes on, four seconds at a time, each time with one thing taken away. Here the screen's beat rules, so the numbers are pictures a second and the median interval;
  // beside them what the page spent inside a picture: the world (G.update), the drawing (stage.render), the interface (hud.frame), and `after`: how long the page was held between the end of
  // its own work and its next free moment, which is the browser laying out and painting the interface. What makes the rate rise when it is taken away is what costs.
  const lives = [], ui = document.getElementById('ui'), wait = (ms) => new Promise((r) => setTimeout(r, ms)), frame = app.frame, ch = new MessageChannel(); let m = null, posted = 0;
  // When has the card finished a picture? A fence is set behind each one and looked at three times without waiting: when the page is free again, when the next picture begins, and at the one after. Coarse, but it costs nothing and holds nobody up.
  const fences = [], look = () => { if (!gl) return; const t = performance.now(); while (fences.length) { const f = fences[0]; let ok = true; try { ok = gl.getSyncParameter(f.s, gl.SYNC_STATUS) === gl.SIGNALED; } catch { /* a lost context: let it go */ } if (!ok && t - f.t < 400) break; fences.shift(); gl.deleteSync(f.s); if (m && f.m === m) { m.card.push(t - f.t); if (f.seen) m.late++; } } for (const f of fences) f.seen = true; };
  ch.port1.onmessage = () => { if (m && posted) m.after += performance.now() - posted; posted = 0; look(); };
  app.frame = function (dt) { if (!m) return frame.call(this, dt); const G = this.G, H = this.hud, st = this.stage, u = G.update, d = st.render, h = H.frame, t0 = performance.now(), wrap = (f, key, me) => function (...a) { const t = performance.now(); try { return m.off === key ? undefined : f.apply(me, a); } finally { m[key] += performance.now() - t; } };
    look(); if (gl) R.info.reset(); G.update = wrap(u, 'step', G); st.render = wrap(d, 'draw', st); H.frame = wrap(h, 'hud', H); try { return frame.call(this, dt); } finally { G.update = u; st.render = d; H.frame = h; const t = performance.now(); if (gl) { m.calls += R.info.render.calls; m.tris += R.info.render.triangles; if (m.off !== 'draw' && fences.length < 8) { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); fences.push({ s, t, m }); } } if (m.last) m.gaps.push(t0 - m.last); m.last = t0; m.all += t - t0; if (!posted) { posted = t; ch.port2.postMessage(0); } } };
  const live = async (name, off, before, after) => { try { before?.(); app.benching = false; app.resetTime = true; await wait(700); m = { off, step: 0, draw: 0, hud: 0, after: 0, all: 0, gaps: [], last: 0, card: [], late: 0, calls: 0, tris: 0 }; const t0 = performance.now(); await wait(4000); const r = m, T = performance.now() - t0, g = r.gaps.sort((x, y) => x - y), k = g.length || 1; m = null; app.benching = true; const c = r.card.sort((x, y) => x - y); let pieces = 0; S.traverse((o) => { if (o.isSkinnedMesh && o.visible && o.material?.userData?.u?.uGone) pieces++; });
    lives.push([name, g.length * 1000 / T, g[g.length >> 1] || 0, r.step / k, r.draw / k, r.hud / k, r.after / k, r.all / k, c.length ? c[c.length >> 1] : NaN, c.length ? c[Math.ceil(.9 * c.length) - 1] : NaN, c.length ? 100 * r.late / c.length : NaN, r.calls / k, r.tris / k / 1000, pieces, g[Math.ceil(.9 * g.length) - 1] || 0]); } catch (e) { m = null; lives.push([name, NaN, NaN, NaN, NaN, NaN, NaN, NaN]); } finally { try { after?.(); } catch { /* go on */ } } };
  label.style.inset = 'auto 0 0 0'; label.textContent = 'Measuring the game as it plays, half a minute…';
  try {
    app.benching = false; app.resetTime = true; await wait(2500); app.benching = true;      // the rows above changed materials and put them back: their shaders are built anew in the first pictures after, and that is not the game (25 a second in the first row on the iPhone, 57 in all after it)
    await live('as it plays');
    await live('interface hidden', '', () => { ui.style.display = 'none'; }, () => { ui.style.display = ''; });
    await live('interface not written', 'hud');
    await live('world held still', 'step');
    await live('nothing drawn', 'draw');
    await live('half as wide', '', () => size(.5), () => { st.scale = scale; st.size(st.w, st.h); });
    const X = app.bodies; if (X) {
      await live('bodies flat', '', () => { for (const o of X.bodies) { o.mat0 = o.material; o.material = X.thin(o.mat0, true); } }, () => { for (const o of X.bodies) o.material = o.mat0; });
      await live('bones written late', '', () => { X.was = BONES.late; BONES.late = true; }, () => { BONES.late = X.was; }); }
    await live('as it plays, again');
  } finally { for (const f of fences) gl.deleteSync(f.s); fences.length = 0; app.frame = frame; app.benching = true; ui.style.display = ''; label.style.inset = '0'; for (const d of app.bodies?.deep.values() || []) for (const k in d) d[k].dispose(); app.bodies?.dot.dispose(); plain.dispose(); app.bodies = null; }
  const n = (v) => (Number.isFinite(v) ? v.toFixed(1).padStart(6) : '     ?'), head = `${gpu ? 'WebGPU' : 'WebGL2'} ${st.Q.name} ${P.w}×${P.h}, ${K} pictures each, ms a picture${gpu ? '' : BONES.late ? ' · bones late' : ' · bones early'}`;
  const f = (v, w = 6) => (Number.isFinite(v) ? v.toFixed(1).padStart(w) : '?'.padStart(w));
  label.textContent = [head, 'part'.padEnd(30) + ' total script', ...rows.map((r) => (r[0][0] === '(' ? r[0] : r[0].padEnd(30) + n(r[1]) + n(r[2]) + (r[3] ? '\n  ' + r[3] : ''))), '', 'as it plays, 4 s each: a second, then ms', ''.padEnd(22) + '  fps   med world  draw   hud after', ...lives.flatMap((r) => [r[0].padEnd(22) + f(r[1], 5) + f(r[2], 6) + f(r[3], 5) + f(r[4]) + f(r[5]) + f(r[6]), ...(Number.isFinite(r[8]) ? [`   card ${r[8].toFixed(0)}, 9 in 10 by ${r[9].toFixed(0)} ms, ${r[10].toFixed(0)}% late · ${r[11].toFixed(0)} draws ${r[12].toFixed(0)}k tris ${r[13]} pieces · slow ${r[14].toFixed(0)}`] : [])]), 'Tap to go on.'].join('\n'); label.style.pointerEvents = 'auto';
  app.benched = { head, rows, lives }; console.info(label.textContent);
  label.addEventListener('pointerdown', (e) => { e.stopPropagation(); label.remove(); app.benching = false; app.resetTime = true; }, { once: true });
}
