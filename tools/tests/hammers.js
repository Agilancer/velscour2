// The Paladin's storm of hammers, thrown without a pause for eight seconds, once for each thing it can be turned into (src/data/mods.js, src/game/hammers.js):
// how often he throws, how many hammers fly, what it does to one foe and to six, that lightning ends in him, that patches burn and go out, that nothing is left behind. With pictures.
//   node tools/tests/hammers.js [part=none,fire,bolt,ice,big,walk] [pics=dir] [t=.6,1.4,2.6,4,6] [cell=480x420] [zoom=.8] [walk=1: he walks while he throws] [q=mid]
const { open } = require('./lib'), fs = require('fs'), path = require('path'); const a = Object.fromEntries(process.argv.slice(2).map((s) => s.split('=')));
const [cw, ch] = (a.cell || '480x420').split('x').map(Number), T = (a.t || '.6,1.4,2.6,4,6').split(',').map(Number), parts = (a.part || 'none,fire,bolt,ice,big,walk').split(',');
(async () => {
  const o = await open({ viewport: { width: cw, height: ch } }), P = o.page; let bad = 0; const no = (s) => { bad++; console.log('  WRONG', s); };
  await P.goto(`${o.url}?go&whole&class=paladin&seed=3&q=${a.q || 'mid'}&lvl=30`); await P.waitForFunction('window.READY || window.FAILED', null, { timeout: 120000 }); await P.waitForFunction(() => APP.G.live, null, { timeout: 60000 });
  await P.evaluate(() => {
    const G = APP.G, h = G.hero; APP.hold = true; G.live = false; G.pose = true; h.hpMax = h.hp = 1e9; h.S = { need: 1e9, per: 'none' };
    let best = null, bs = -1; for (const r of G.route) { const p = G.nav.free(r.cx, r.cz); if (!p) continue; let s = 0; for (let i = 0; i < 48; i++) for (const d of [2, 4, 6]) if (G.nav.ok(p.x + Math.cos(i / 48 * 6.28) * d, p.z + Math.sin(i / 48 * 6.28) * d)) s++; if (s > bs) { bs = s; best = p; } } window.SPOT = best; window.LAMPS = null;
  });
  const rows = []; let shots = [];
  for (const id of parts) {
    const r = await P.evaluate(async ([id, T, zoom, walk, foes, pics]) => {
      const { SKILLS } = await import('./src/data/skills.js'), K = SKILLS['paladin.0.1'], G = APP.G, h = G.hero, st = G.stage, D = SPOT; h.save.ranks[K.id] = h.save.ranks[h.save.basic] || 1; h.save.mods = { 'paladin.0.1': id === 'none' ? '' : id }; h.recalc();
      const wipe = () => { for (const f of G.foes.slice()) { if (f.lamp) st.lights.remove(f.lamp); G.wardrobe.give(f.body); } G.foes.length = 0; }; wipe(); h.storm = null; h.cds = {}; h.busy = 0; h.x = D.x; h.z = D.z; h.vx = h.vz = 0; h.yaw = .6; h.changed = null; h.blessings = {}; const lamps = st.lights.all.size ?? st.lights.all.length;
      const kind = Object.keys(G.wardrobe.ready).find((n) => n === 'husk' || /penitent|husk/.test(n)) || 'husk', put = (i, n) => { const q = i / n * 6.283 + .5, r = 1.8 + (i % 3) * 1.4, F = G.spawn(kind, D.x + Math.cos(q) * r, D.z + Math.sin(q) * r); return F; };
      const L = []; for (let i = 0; i < foes; i++) { const F = put(i, foes); if (!F) continue; F.hp = F.hpMax = 1e12; F.asleep = false; F.stun = 1e9; F.home = [F.x, F.z]; L.push(F); }
      const out = { id, n: L.length, casts: 0, most: 0, fires: 0, links: 0, astray: 0, err: '', pics: [], dmg: 0, one: 0, mana: 0, frozen: 0 }; const hurt = G.hurt; G.hurt = function (u, H, ...q) { const b = u.hp, v = hurt.call(this, u, H, ...q); if (L.includes(u)) { out.dmg += b - u.hp; if (u === L[0]) out.one += b - u.hp; } return v; };
      const way = h.way(K), hit = h.hit(way); out.pow = Math.round((hit[0] + hit[1]) / 2); out.basic = h.hit(h.basicK()).join('-'); const start = G.caster.start; G.caster.start = function (c, k, ...q) { if (c === h && k.id === K.id) out.casts++; return start.call(this, c, k, ...q); };
      const { LOOKS } = await import('./src/skills/index.js').catch(() => ({})); st.userZoom = zoom; let t = 0, c = 0; h.mp = h.mpMax; const mp0 = h.mp;
      try { for (let i = 0; i < 30 * 14.5; i++) { const on = t < 8; if (on && h.busy <= 0) { h.mp = Math.max(h.mp, h.mpMax * .5); h.use(K, D.x + 2, D.z, L[0]); } G.stop = 0; G.update(1 / 30); st.age(1 / 30); for (const w of st.post.waves) w.t += 1 / 30; t += 1 / 30; for (const F of L) { F.x = F.home[0]; F.z = F.home[1]; F.push = null; if (F.ice > 0 || F.frozen > 0) out.frozen = 1; } h.y = 0; if (walk) { h.x = D.x + Math.sin(t * .8) * 2.6; h.z = D.z + Math.cos(t * .8) * 2.6 - 2.6; } else { h.x = D.x; h.z = D.z; }
        const E = h.storm; if (E) { out.most = Math.max(out.most, E.throws.reduce((q, w) => q + (w.over ? 0 : w.p.length), 0)); out.fires = Math.max(out.fires, E.fires.filter((f) => f.t > G.t).length); if (E.turn !== out.last) { out.last = E.turn; if (E.turn !== undefined) out.links++; } }
        if (pics && c < T.length && t >= T[c]) { st.zoom = zoom; st.aim.set(h.x, .3, h.z); st.at.copy(st.aim); st.render(.0001); out.pics.push(st.R.domElement.toDataURL('image/webp', .9)); c++; } } } catch (e) { out.err = String(e.stack).slice(0, 600); }
      out.left = { hammers: h.storm ? h.storm.throws.filter((q) => !q.over).length : 0, fires: h.storm ? h.storm.fires.filter((f) => f.t > G.t).length : 0, lamps: (st.lights.all.size ?? st.lights.all.length) - lamps, jobs: G.jobs.length }; G.hurt = hurt; G.caster.start = start; wipe(); return out;
    }, [id, T, +(a.zoom || .8), !!a.walk, +(a.foes || 6), !!a.pics]);
    shots.push(r.pics); delete r.pics; rows.push(r); if (r.err) no(r.err);
    console.log(id.padEnd(5), `${r.casts} throws in 8 s, ${r.most} hammers, ${r.fires} patches, ${r.links} bolts | a hammer ${r.pow} (his plain blow ${r.basic}) | a second: one foe ${Math.round(r.one / 8)}, all ${r.n} ${Math.round(r.dmg / 8)} | left ${JSON.stringify(r.left)}`);
    if (!r.err) { if (r.casts < 13) no('he throws too slowly for a storm'); if (r.most > 42) no('too many hammers'); if (id !== 'big' && r.most < 12) no('a storm of so few hammers is none'); if (r.left.hammers || r.left.fires || r.left.lamps > 0) no('something is left behind'); if (!r.dmg) no('nobody is hurt'); if (id === 'fire' ? r.fires < 5 : r.fires) no('patches'); if (id === 'bolt' ? r.links < 30 : r.links) no('bolts'); }
  }
  if (a.pics) { fs.mkdirSync(a.pics, { recursive: true }); for (let i = 0; i < shots.length; i++) shots[i].forEach((d, j) => fs.writeFileSync(path.join(a.pics, `${parts[i]}_${j}.webp`), Buffer.from(d.split(',')[1], 'base64'))); }
  for (const e of o.errors.filter((e) => !/404/.test(e)).slice(0, 4)) no(e.slice(0, 400)); console.log(bad ? `${bad} WRONG` : 'ok'); await o.close(); process.exit(bad ? 1 : 0);
})();
