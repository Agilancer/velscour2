// A land in pictures, whatever land it is: who lives there, how it looks on a phone, what everybody does, how the guardian fights. Rooms without anybody in them: rooms.js.
//   node tools/review/land.js <outdir> <land> [what=people,phone,deeds,boss] [class=paladin] [seed=3] [lvl=12] [q=mid]        about ten seconds each on a card
//     people.jpg   everybody in two rows before the guardian, asleep on their feet, in the light of the place, from where the game sees them
//     phone.jpg    six moments of auto-play on an upright phone, with the interface
//     deeds.jpg    one line for each foe: its own deed as it is announced, as it lands, and after
//     boss.jpg     one line for each deed of the guardian, in the arena
const { open } = require('../tests/lib'), fs = require('fs'), path = require('path');
const [,, dir, land, ...R] = process.argv, a = Object.fromEntries(R.map((s) => s.split('='))), what = (a.what || 'people,phone,deeds,boss').split(','), q = a.q || 'mid'; fs.mkdirSync(dir, { recursive: true });
/** The pictures side by side, with what each of them is. */
async function sheet(P, cells, cols, file) {
  const u = await P.evaluate(async ([cells, cols]) => { const M = await Promise.all(cells.map(async ([t, u]) => { const m = new Image(); m.src = u; await m.decode(); return [t, m]; })), w = M[0][1].width, h = M[0][1].height, c = document.createElement('canvas'); c.width = w * Math.min(cols, M.length); c.height = h * Math.ceil(M.length / cols); const g = c.getContext('2d'); M.forEach(([t, m], i) => { const x = i % cols * w, y = (i / cols | 0) * h; g.drawImage(m, x, y); g.font = '600 15px sans-serif'; g.fillStyle = '#000'; g.fillText(t, x + 11, y + 21); g.fillStyle = '#fff'; g.fillText(t, x + 10, y + 20); }); return c.toDataURL('image/jpeg', .88); }, [cells, cols]);
  fs.writeFileSync(file, Buffer.from(u.split(',')[1], 'base64'));
}
async function start(w, h, dpr = 1, quality = q) {
  const o = await open({ viewport: { width: w, height: h }, dpr, touch: h > w }), P = o.page; await P.goto(`${o.url}?go&whole&class=${a.class || 'paladin'}&seed=${a.seed || 3}&q=${quality}&lvl=${a.lvl || 12}&area=${land}`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 90000 }); await P.waitForFunction(() => APP.G.live || window.FAILED, null, { timeout: 90000 });
  await P.evaluate(() => {
    APP.hold = true; const G = APP.G; window.RUN = (s, steer) => { for (let i = 0; i < Math.round(s * 30); i++) { if (steer) APP.steer(); G.update(1 / 30); if (!G.build) break; G.stage.age(1 / 30); APP.camera?.(1 / 30); } };
    window.SNAP = (ui) => { const st = G.stage; for (let i = 0; i < 2; i++) { st.render(1 / 60); if (ui) APP.hud?.frame?.(1 / 60); } };
    window.CROP = (w, h) => { SNAP(); const s = document.querySelector('#c'), c = document.createElement('canvas'), k = Math.max(w / s.width, h / s.height); c.width = w; c.height = h; c.getContext('2d').drawImage(s, (w - s.width * k) / 2, (h - s.height * k) / 2, s.width * k, s.height * k); return c.toDataURL('image/jpeg', .9); };
    window.EMPTY = () => { G.bossUp = () => {}; for (const p of G.packs) p.up = true; for (const f of G.foes.slice()) { f.body.root.visible = false; f.asleep = true; f.hp = 0; f.dead = true; } G.foes.length = 0; };
    window.OWN = (F) => F.do.map((d, i) => [d, i]).filter(([d]) => d.strike || d.slam || d.shot || d.cast || !d.hit);
  }); return [o, P];
}
const bye = async (o, n) => { console.log(n, 'errors', o.errors.length, (o.errors[0] || '').slice(0, 300)); if (o.errors.length) process.exitCode = 1; await o.close(); };
async function people() {
  const [o, P] = await start(1600, 900); const said = await P.evaluate(async (land) => {
    const { all, LATER } = await import('/src/lands/bring.js'), G = APP.G, h = G.hero, L = LATER[land] ? (await LATER[land]()).land : null, F = L?.foes || {}, K = Object.keys(F), boss = K.filter((k) => F[k].boss), rest = K.filter((k) => !F[k].boss); EMPTY(); await G.wardrobe.fetch(K).catch(() => {}); for (let i = 0; i < 400 && !K.every((k) => G.wardrobe.has(k)); i++) await new Promise((r) => setTimeout(r, 50));
    const B = G.A.boss, cx = B.cx, cz = B.cz, R = Math.SQRT1_2, out = [], two = rest.length > 7, n0 = two ? Math.ceil(rest.length / 2) : rest.length; h.x = cx + 5.6; h.z = cz + 5.6; h.yaw = Math.PI * 1.25;
    const put = (k, a, b) => { const x = cx + a * R + b * R, z = cz - a * R + b * R; try { const f = G.spawn(k, x, z, 20, {}); f.asleep = true; f.born = 0; f.yaw = f.body.st.yaw = Math.PI / 4; f.body.st.x = x; f.body.st.z = z; f.body.root.visible = true; for (let q = 0; q < 20; q++) f.body.update(1 / 30); f.body.root.updateMatrixWorld(true); const t = f.body.root; out.push(k); return f; } catch (e) { out.push(k + ' ' + String(e).slice(0, 160)); } };
    rest.forEach((k, i) => { const row = i < n0 ? 0 : 1, n = row ? rest.length - n0 : n0, j = row ? i - n0 : i; put(k, (j - (n - 1) / 2) * Math.min(2.9, 17 / n), row ? 3.6 : two ? .6 : 1.8); }); boss.forEach((k) => put(k, 0, -3.6)); document.querySelector('#ui').style.display = 'none'; const st = G.stage; st.zoom = 1.12; st.aim.set(cx, 0, cz); st.at.copy(st.aim); G.build.refresh?.(); for (let i = 0; i < 10; i++) { G.build.update(.05, cx, cz); st.age(.05); } SNAP(); return out; }, land);
  await P.screenshot({ path: path.join(dir, 'people.jpg'), type: 'jpeg', quality: 90 }); console.log(said.join(' ')); await bye(o, 'people');
}
async function phone() {
  const [o, P] = await start(390, 844, 1); const cells = []; await P.evaluate(() => { APP.G.hero.hpMax *= 4; APP.G.hero.hp = APP.G.hero.hpMax; });
  for (let i = 0; i < 6; i++) { await P.evaluate(() => { const G = APP.G; for (let i = 0; i < 160; i++) { RUN(.25, true); if (i > 8 && G.foes.filter((f) => !f.dead && !f.asleep && Math.hypot(f.x - G.hero.x, f.z - G.hero.z) < 7).length > 2) break; } RUN(.6, true); SNAP(true); }); await P.waitForTimeout(60); cells.push([`${i + 1}`, 'data:image/jpeg;base64,' + (await P.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')]); await P.evaluate(() => RUN(9, true)); }
  await sheet(P, cells, 6, path.join(dir, 'phone.jpg')); await bye(o, 'phone');
}
async function deeds(boss) {
  const [o, P] = await start(720, 480), cells = []; const K = await P.evaluate(async ([land, boss]) => {
    const { LATER } = await import('/src/lands/bring.js'), L = LATER[land] ? (await LATER[land]()).land : null, G = APP.G, K = Object.keys(L?.foes || {}).filter((k) => !!L.foes[k].boss === boss); EMPTY(); await G.wardrobe.fetch(K).catch(() => {}); for (let i = 0; i < 400 && !K.every((k) => G.wardrobe.has(k)); i++) await new Promise((r) => setTimeout(r, 50)); document.querySelector('#ui').style.display = 'none'; const h = G.hero; h.hpMax *= 60; h.hp = h.hpMax; h.think = () => {}; if (!boss) G.userZoom = .72; window.AT = boss ? G.A.boss : G.A.rooms.find((r) => r.role === 'main') || G.A.path[2] || G.A.rooms[1];
    return K.flatMap((k) => OWN(L.foes[k]).map(([d, i]) => [k, i, d.clip, d.strike?.[0] || (d.slam ? 'slam' : ''), Math.max(1.6, Math.min(boss ? 5.5 : 5, ((d.range?.[0] || 0) + (d.range?.[1] || 4)) / 2))])); }, [land, boss]);
  for (const [k, i, clip, name, d] of K) {
    const said = await P.evaluate(([k, i, d, boss]) => { const G = APP.G, h = G.hero, B = AT; EMPTY(); if (G.boss) G.boss = null; RUN(.4); const c = G.nav.free(B.cx - 1.5, B.cz - 1.5) || { x: B.cx, z: B.cz }, x = c.x, z = c.z, f = window.F = G.spawn(k, x, z, 12, {}); if (boss) G.boss = f; f.asleep = false; f.born = 0; f.body.root.visible = true; f.hpMax *= 50; f.hp = f.hpMax; f.cds = f.F.do.map(() => 99); const a = Math.PI / 4 + .5; h.x = f.x + Math.sin(a) * d; h.z = f.z + Math.cos(a) * d; f.yaw = a; const st = G.stage; for (let q = 0; q < 24; q++) { f.x = x; f.z = z; f.yaw = a; f.cds = f.F.do.map(() => 99); RUN(1 / 30); } window.EV = []; const t = f.attack(f.F.do[i], i, h); window.T0 = G.t; return 0; }, [k, i, d, boss]);
    for (const [t, n] of boss ? [[.45, 'announced'], [.55, '1.0 s'], [.7, '1.7 s'], [1.1, '2.8 s']] : [[.4, 'announced'], [.55, '.95 s'], [.65, '1.6 s']]) cells.push([`${k} · ${clip} ${name} · ${n}`, await P.evaluate((t) => { F.cds = F.F.do.map(() => 99); RUN(t); return CROP(480, 340); }, t)]);
  }
  if (cells.length) await sheet(P, cells, boss ? 4 : 3, path.join(dir, boss ? 'boss.jpg' : 'deeds.jpg')); await bye(o, boss ? 'boss' : 'deeds');
}
const DO = { people, phone, deeds: () => deeds(false), boss: () => deeds(true) };
(async () => { for (const w of what) await DO[w](); })().catch((e) => { console.error('ERR', String(e.message).slice(0, 500)); process.exit(1); });
