// Films skills in the real game: every row a skill, every column a moment.
// Targets stand still and take hits. Add fixed=1 for the old untargetable pose.
//   node tools/review/skills.js class=paladin [skills=0-8 | "Zeal,Smite" | signs] [t=.12,.3,.5,.8,1.3,2] [out=dir] [rows=6] [zoom=.62] [cell=300x250] [q=low] [dist=5: how far the foes stand] [turn=0,45,90,...: every skill once for each of these turns of the hero, degrees: the game's camera stands still, so this is how to see a skill with all its effects from every side]
const { open, OUT } = require('../tests/lib.js'), path = require('path'), fs = require('fs');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)])), T = (a.t || '.12,.28,.45,.7,1.1,1.9').split(',').map(Number), [cw, ch] = (a.cell || '300x250').split('x').map(Number), rows = +(a.rows || 6);
(async () => {
  const cls = a.class || 'paladin', dir = path.resolve(a.out || path.join(OUT, 'skills', cls)); fs.mkdirSync(dir, { recursive: true }); const o = await open({ viewport: { width: cw, height: ch }, dpr: 1 }), P = o.page, t0 = Date.now(); await P.goto(`${o.url}?go&whole&class=${cls}&seed=3&q=${a.q || 'mid'}&lvl=30`); await P.waitForFunction('window.READY || window.FAILED', null, { timeout: 120000 }); await P.waitForFunction(() => APP.G.live, null, { timeout: 60000 });
  const list = await P.evaluate(async ([cls, want, turn]) => {
    const { CLASS_SKILLS } = await import('./src/data/skills.js'), { MINIONS } = await import('./src/data/foes.js'); const G = APP.G, h = G.hero; APP.hold = true; G.live = false; G.stage.R.setPixelRatio(1); for (const f of G.foes.slice()) { if (f.lamp) G.stage.lights.remove(f.lamp); G.wardrobe.give(f.body); } G.foes.length = 0; G.pose = true; h.hpMax = h.hp = 1e9; window.SIGN = h.S; h.S = { need: 1e9, per: 'none' };
    let best = null, bs = -1; for (const r of G.route) { const p = G.nav.free(r.cx, r.cz); if (!p) continue; let s = 0; for (let i = 0; i < 48; i++) for (const d of [2, 4, 6]) if (G.nav.ok(p.x + Math.cos(i / 48 * 6.28) * d, p.z + Math.sin(i / 48 * 6.28) * d)) s++; if (s > bs) { bs = s; best = p; } } window.SPOT = best; const S = CLASS_SKILLS[cls]; for (const k of S) if (k.m.sum) { const n = MINIONS[k.m.sum]?.[0]; if (n && n !== 'self') await G.wardrobe.fetch([n]).catch(() => {}); }
    const m = /^(\d+)-(\d+)$/.exec(want || ''), W = want ? (m ? S.slice(+m[1], +m[2] + 1) : S.filter((k) => want.split(',').includes(k.name))) : S; if (want === 'signs') W.push({ name: `${window.SIGN.of}, five of ${window.SIGN.need}`, sign: 'worn', kind: 'buff', el: '', m: {} }, { name: window.SIGN.name, sign: 'go', kind: 'aoe', el: '', m: {} }, { name: h.U.name, sign: 'ult', kind: 'aoe', el: '', m: {} }); const Z = turn ? W.flatMap((k) => turn.map((q) => ({ ...k, m: k.m, turn: q }))) : W; window.SK = Z; return Z.map((k) => k.name);
  }, [cls, a.skills, a.turn?.split(',').map(Number)]);
  let bad = 0; for (let s = 0; s < list.length; s += rows) {
    const png = await P.evaluate(async ([s, rows, T, cw, ch, zoom, dist, fixed]) => {
      const G = APP.G, h = G.hero, st = G.stage, base = (window.LAMPS ||= new Set(st.lights.all)), D = window.SPOT, L = SK.slice(s, s + rows), cv = document.createElement('canvas'), X = cv.getContext('2d'); cv.width = cw * T.length; cv.height = ch * L.length; X.font = '600 13px sans-serif';
      for (let r = 0; r < L.length; r++) {
        const k = L[r];
        // A long-lived statue outlasts the photographed part of the spell.
        // Clearing the jobs below cancels its removal along with the next hit.
        for (const m of G.loose || []) m.removeFromParent();
        G.loose?.clear();
        h.nextSpill = -1;
        h.safe = 0;
        G.slow = null;
        G.striking = false;
        for (const f of G.foes.slice()) { if (f.lamp) st.lights.remove(f.lamp); G.wardrobe.give(f.body); } G.foes.length = 0; for (const al of G.allies.slice()) G.dismiss(al); G.caster.shots.length = 0; G.caster.orbits.length = 0; G.jobs.length = 0; for (const w in h.worn || {}) h.worn[w].end(0); h.worn = {}; for (const l of [...st.lights.all]) if (!base.has(l)) st.lights.remove(l); st.post.waves.length = 0; for (const q of ['p', 'm', 'b', 'f', 'a', 's', 'r']) { st.fx[q].clear?.(); if (q === 'p') st.fx.p.n = 0; } st.gore.clearAll(); h.trails = []; h.dead = false; h.changed = null; h.blessings = {}; h.cds = {}; h.mp = 1e6; h.busy = 0; h.stun = 0; h.ice = 0; h.spin = h.whirl = h.y = 0; h.hp = 1e9; h.x = D.x; h.z = D.z; h.vx = h.vz = 0; h.push = null; h.body.rig.layers.length = 0; h.scale = 1;
        const near = ['melee', 'nova', 'whirl', 'orbit', 'curse', 'buff'].includes(k.kind) || k.m.follow, d = dist || (near ? 1.9 : 3.8), yaw = Math.PI / 4 + 1.0 + (k.turn || 0) * Math.PI / 180; h.yaw = yaw; const kinds = ['husk', 'penitent', 'thurifer']; const spots = [[d, 0], [d * 1.05, 1.25], [d * 1.1, -1.25]]; for (const [f, e] of spots) { const x = h.x + Math.sin(yaw) * f + Math.cos(yaw) * e, z = h.z + Math.cos(yaw) * f - Math.sin(yaw) * e, F = G.spawn(window.DUMMY ||= Object.keys(G.wardrobe.ready).find((n) => n === 'husk' || /penitent|pilgrim_husk|kneeler/.test(n)) || G.packs[0].mix.of[0][0], x, z, 1, { asleep: false }); F.think = () => {}; F.beat = () => {}; F.hp = F.hpMax = 1e9; F.yaw = yaw + Math.PI; F.fixed = fixed; F.born = 0; F.meek = false; }
        st.userZoom = zoom; st.zoom = zoom; const fx = near || k.kind === 'heal' ? .6 : d * .5; st.aim.set(h.x + Math.sin(yaw) * fx, .3, h.z + Math.cos(yaw) * fx); st.at.copy(st.aim); for (let i = 0; i < 6; i++) { G.update(1 / 60); st.age(1 / 60); } const tg = G.foes[0];
        if (!fixed && !G.hitable(tg)) throw Error('Review target cannot take a hit');
        G.input.cast = null; h.wornShow?.end(0); h.wornShow = null; h.S = { need: 1e9, per: 'none' }; h.sig.n = 0; if (k.sign) { h.S = window.SIGN; if (k.sign === 'worn') h.sig.n = 5; else if (k.sign === 'go') h.S.go(h, G, tg); else { h.smite = 100; h.ult(); G.slow = null; } } else h.busy = G.caster.start(h, k, 10, tg.x, tg.z, tg); let t = 0;
        for (let c = 0; c < T.length; c++) { while (t < T[c] - 1e-4) { G.stop = 0; G.update(1 / 30); st.age(1 / 30); for (const w of st.post.waves) w.t += 1 / 30; t += 1 / 30; if (k.kind !== 'leap' && k.kind !== 'dash' && k.kind !== 'blink') { h.x = D.x; h.z = D.z; } } st.render(0.0001); X.drawImage(st.R.domElement, c * cw, r * ch, cw, ch); X.fillStyle = '#fff'; X.fillText(c ? T[c] + 's' : `${k.name} (${k.kind} ${k.el})${k.turn === undefined ? '' : ' turned ' + k.turn}`, c * cw + 6, r * ch + 16); }
      } return cv.toDataURL('image/webp', .9);
    }, [s, rows, T, cw, ch, +(a.zoom || .6), +(a.dist || 0), a.fixed === '1']).catch((e) => { bad++; console.log('FAILED at', list.slice(s, s + rows).join(', '), String(e.stack || e).slice(0, 700)); return null; });
    if (png) { const f = path.join(dir, `s${String(s).padStart(2, '0')}${a.tag || ''}.webp`); fs.writeFileSync(f, Buffer.from(png.split(',')[1], 'base64')); console.log(f, list.slice(s, s + rows).join(', ')); }
  } console.log('films', list.length, 'errors', o.errors.length + bad, ((Date.now() - t0) / 1000).toFixed(0) + 's'); await o.close();
})();
