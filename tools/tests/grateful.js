// Plays the fight with one of the Grateful to its end, with nobody at the reins, in about a minute of real time; says how long it took, how often the hero fell, which deeds were seen, and takes pictures.
//   node tools/tests/grateful.js <outdir> lord=stairs class=paladin lvl=8 size=390x844 [area=<place>] [seed=5] [q=mid] [shots=6] [secs=420] [from=field|start] [press=1] [clean=1]
//   lord=stairs,margravine or lord=all; class=paladin,wizard,ranger: one after the other. from=start: the whole walk to him as well; without it the hero is put down at the mouth of the field
//   deeds=1: one picture of every deed, when it is said, and one when it lands
const { open } = require('./lib'), fs = require('fs'); const A = process.argv.slice(2), out = A.find((a) => !a.includes('=')) || 'tools/tests/out/grateful', O = Object.fromEntries(A.filter((a) => a.includes('=')).map((a) => a.split(/=(.*)/s))); fs.mkdirSync(out, { recursive: true });
const [w, h] = (O.size || '390x844').split('x').map(Number), most = +(O.secs || 420), shots = O.shots === undefined ? 6 : +O.shots;
(async () => {
  let bad = 0; const { LORDS, ORDER } = await import('../../src/data/grateful.js'), ids = !O.lord || O.lord === 'all' ? ORDER : O.lord.split(','), all = [];
  for (const id of ids) for (const cls of (O.class || 'paladin').split(',')) {
    const o = await open({ verbose: O.loud === '1', viewport: { width: w, height: h }, dpr: 1, touch: w < 1000 }), P = o.page, D = LORDS[id], lvl = O.lvl || D.lvl + 1, area = O.area || (D.lent || D.way).find((a) => a) , tag = `${out}/${id}_${cls}`; let n = 0;
    if (O.stand) await P.route(/great_(marg|earl|sult|twin|count)\w*\.glb/, (r) => r.fulfill({ contentType: 'model/gltf-binary', body: fs.readFileSync('assets/models/great_stairs.glb') }));  // stand=1: before the bodies are made, the first of them plays all parts
    await P.goto(`${o.url}?go&class=${cls}&lvl=${lvl}&seed=${O.seed || 5}&q=${O.q || 'mid'}&area=${area}&lord=${id}&noway`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 180000 }); { const is = await P.evaluate(() => APP.G.hero.save.cls); if (is !== cls) { console.log(`FAULT ${id} ${cls}: there is no such class, the game would have played ${is}`); process.exitCode = 1; await o.close(); continue; } } await P.evaluate(() => { document.querySelector('#boot')?.click(); APP.hold = true; });
    const shot = async (k) => { await P.evaluate(async () => { const G = APP.G; APP.camera(1 / 30); G.hud.frame(1 / 30); G.stage.render(1 / 30); G.stage.render(1 / 30); await new Promise((ok) => setTimeout(ok, 200)); }); await P.screenshot({ path: `${tag}_${String(n++).padStart(2, '0')}_${k}.png` }); };
    const began = await P.evaluate(async (from) => { const G = APP.G, wait = (ms) => new Promise((ok) => setTimeout(ok, ms)); for (let i = 0; i < 300 && !(G.lord && (G.lord.mode === 'walk' || !G.lord.on)); i++) await wait(100); const K = G.lord; if (!K || K.mode !== 'walk') return { no: K ? K.mode + ' ' + K.id : 'no field here' }; const s = G.hero.save; s.auto = true; if (from !== 'start') { G.quests?.clear(); G.quests = null; G.noQuests = true; const B = K.F.by, H = G.hero, p = G.nav.free(B.cx, B.cz) || B; H.x = p.x; H.z = p.z; G.leg = G.route.indexOf(B) + 1; K.brave9 = true; } G.live = true; return { at: G.place.id, hero: s.lvl, lord: K.lvl }; }, O.from); if (began.no) { console.log(`FAULT ${id} ${cls}: ${began.no}`); bad++; await o.close(); continue; }
    let last = ''; const t0 = Date.now(), S = []; let r; for (;;) {
      r = await P.evaluate(async ({ most, deeds, shots, press }) => {
        const G = APP.G, K = G.lord, H = G.hero, st = (window.ST ||= { t: 0, f: 0, falls: 0, low: 1, pics: 0, seen: {}, hp: [], land: 0, dead: false, far: 0 });
        for (let turn = 0; ; turn++) {
          for (let i = 0; i < 20; i++) {
            if (press && K.L && !K.L.closed && !H.dead && K.L.press.length && st.t > (st.next || 0)) { const w = K.L.press[0]; H.x = w.x; H.z = w.z; st.next = st.t + 6; }      // press=1: whatever a finger can press is pressed, every six seconds
            APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); if (i % 3 === 0) { APP.camera(1 / 10); G.hud.frame(1 / 10); } st.t += 1 / 30; const L = K.L; if (H.dead && !st.dead) st.falls++; st.dead = H.dead; if (K.mode === 'fight') { st.f += 1 / 30; st.low = Math.min(st.low, H.hp / H.hpMax); st.hpL = L.hp / L.hpMax; }
            if (L) for (const k in L.seen) if (L.seen[k] !== st.seen[k]) { const first = !st.seen[k]; st.seen[k] = L.seen[k]; if (deeds && first) { st.land = 1.55; st.say = k; return { ev: 'say', k }; } } if (st.land > 0 && (st.land -= 1 / 30) <= 0) return { ev: 'land', k: st.say };
            if (K.mode === 'fight' && !deeds && st.pics < shots - 2 && st.f > 4 + st.pics * 17) { st.pics++; return { ev: 'pic', k: Math.round(st.f) + 's' }; }
            if (K.mode === 'fallen' && !st.fell) { st.fell = st.t; } if (st.fell && st.t > st.fell + 2.6 && !st.p1) { st.p1 = 1; return { ev: 'fallen', k: 'falls' }; } if (st.fell && st.t > st.fell + 9 && !st.p2) { st.p2 = 1; return { ev: 'left', k: 'left' }; }
            if (K.mode === 'dead' || K.mode === 'off' || (K.mode === 'walk' && K.tries > 1)) return { ev: 'end', mode: K.mode, st, stats: K.stats }; if (st.t > most) return { ev: 'late', mode: K.mode, st, stats: K.stats, hero: [H.x | 0, H.z | 0], lord: K.P && [K.P.x | 0, K.P.z | 0], leg: G.leg };
          }
          await new Promise((ok) => setTimeout(ok, 0));
        }
      }, { most, deeds: O.deeds === '1', shots, press: O.press === '1' }); if (r.ev === 'end' || r.ev === 'late') break; if (shots) await shot(`${r.k}_${r.ev}`); last = r.k;
    } void last; void S;
    const gift = await P.evaluate((id) => { const s = APP.G.hero.save, B = s.tales?.lords?.all?.[id]; return { fell: B?.fell, hp: B?.hp, letters: (s.tales?.letters || []).filter((l) => l.q === 'lord_' + id).length, gift: [...Object.values(s.gear || {}), ...(s.bag || [])].filter((i) => i?.tale).map((i) => i.name).join() }; }, id); const st = r.st, won = gift.fell > 0, err = o.errors.filter((e) => !/404/.test(e)); if (!won || err.length) bad++;
    const line = `${won ? 'ok   ' : 'FAULT'} ${id.padEnd(11)} ${cls.padEnd(12)} level ${began.hero} against ${began.lord} at ${began.at}: ${won ? 'he fell' : r.stats?.arrived ? 'he arrived' : r.mode} after ${Math.round(st.f)} s, the hero fell ${st.falls} times, lowest ${Math.round(st.low * 100)}%${won ? '' : `, ${Math.round((st.hpL ?? 1) * 100)}% of him left`}; said ${Object.entries(st.seen).map(([k, v]) => k + ' ' + v).join(', ')}; ${JSON.stringify(r.stats)} ${won ? `left: ${gift.gift || 'no gift'}, ${gift.letters} letters` : JSON.stringify({ hero: r.hero, lord: r.lord, leg: r.leg })}; ${err.length} errors${err.length ? ' ' + err[0].slice(0, 300) : ''} (${Math.round((Date.now() - t0) / 1000)} s)`; console.log(line); all.push(line); await o.close();
  }
  process.exit(bad ? 1 : 0);
})();
