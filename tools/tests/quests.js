// Plays quests in the game itself, with nobody at the reins: takes them, goes where they lead, does what they want, and photographs every step. What cannot be finished in time is a fault.
//   node tools/tests/quests.js <outdir> quest=v_list,v_goat size=390x844 class=paladin       pictures of everything that is said and done (about a minute each)
//   node tools/tests/quests.js <outdir> book=vale shots=0 part=1/3                            a whole book without pictures, only whether it can be done; three parts can run side by side
//   pick=1: the second card at every choice. kind=1: foes fall at a touch, so that only the quest is tested, not the fight (always on with shots=0). seed=5. file=<path>: a book that does not lie in data/quests yet
const { open, ROOT } = require('./lib'), fs = require('fs'), path = require('path'); const A = process.argv.slice(2), out = A.find((a) => !a.includes('=')) || 'tools/tests/out/quests', O = Object.fromEntries(A.filter((a) => a.includes('=')).map((a) => a.split(/=(.*)/s))); fs.mkdirSync(out, { recursive: true });
const [w, h] = (O.size || '390x844').split('x').map(Number), shots = O.shots !== '0', soft = O.kind === '1' || !shots, cls = O.class || 'paladin', seed = O.seed || 5, most = +(O.secs || 420);
(async () => {
  const o = await open({ viewport: { width: w, height: h }, dpr: 1, touch: w < 1000 }), P = o.page; if (O.file) await P.route('**/data/quests/vale.js', (r) => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(O.file, 'utf8') }));
  await P.goto(`${o.url}?go&class=${cls}&lvl=${O.lvl || 14}&seed=${seed}&q=${O.q || (shots ? 'mid' : 'low')}&area=${O.area || 'herrington_hollow'}&noquests`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 120000 }); await P.evaluate(() => { document.querySelector('#boot')?.click(); });
  let ids = await P.evaluate(async (O) => { const { fetchBooks, BOOK } = await import('/src/quest/books.js'), { playable } = await import('/src/quest/ledger.js'); await fetchBooks(); window.L9 = await import('/src/quest/ledger.js'); return Object.values(BOOK.Q).filter((q) => (O.quest ? O.quest.split(',').includes(q.id) : !O.book || q.book_ === O.book)).map((q) => ({ id: q.id, ok: playable(q) })); }, O); const no = ids.filter((q) => !q.ok).length; ids = ids.filter((q) => q.ok).map((q) => q.id); if (O.part) { const [a, b] = O.part.split('/').map(Number); ids = ids.filter((_, i) => i % b === a - 1); } console.log(`${ids.length} to play${no ? `, ${no} wait for a place that is not built` : ''}`); let bad = 0;
  for (const id of ids) {
    const t0 = Date.now(); let n = 0; const shot = async (k) => { if (!shots) return; await P.evaluate(async () => { const G = APP.G; for (let i = 0; i < 8; i++) { APP.steer(); G.update(1 / 60); APP.camera(1 / 20); G.hud.frame(1 / 60); G.stage.age(1 / 60); } G.stage.render(1 / 30); G.stage.render(1 / 30); await new Promise((ok) => setTimeout(ok, 260)); }); await P.screenshot({ path: `${out}/${id}_${String(n++).padStart(2, '0')}_${k}.png` }); };
    const go = (at, anew) => P.evaluate(async ({ at, id, anew }) => { APP.hold = false; const G = APP.G; G.noQuests = false; G.onlyQuest = id; if (!anew && G.place.id === at && G.quests) return; const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)); for (let i = 0; i < 40 && (APP.going || APP.loading || APP.entering); i++) await wait(250); await APP.travel(at); for (let i = 0; i < 80 && !(G.quests?.ready && G.live); i++) await wait(100); APP.hold = true; }, { at, id, anew });
    let r; try {
      const at = await P.evaluate((id) => { const q = Object.values(L9 && window.BOOK9 || {})[0]; void q; return null; }, id) || await P.evaluate(async (id) => { const { BOOK } = await import('/src/quest/books.js'); const s = APP.G.hero.save; s.tales = null; delete s.tales; s.auto = true; return L9.atOf(BOOK.Q[id]); }, id); await go(at, true);
      for (let hop = 0; hop < 9; hop++) {
        for (;;) {
          r = await P.evaluate(async ({ id, soft, most, pick, shots }) => {
            const G = APP.G, Q = () => G.quests, s = G.hero.save, st = (window.ST ||= {}); if (st.id !== id) Object.assign(st, { id, t: 0, leg: 0, step: -1, said: null, asked: null, page: null, log: [] }); G.hud.show(true);
            for (;;) {
              for (let i = 0; i < 20; i++) {
                APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); if (i % 5 === 0) { APP.camera(1 / 6); G.hud.frame(1 / 6); } st.t += 1 / 30; st.leg += 1 / 30; const H = G.hero; if (soft) { H.hp = H.hpMax; H.safe = 1; if (i === 0) for (const f of G.foes) if (!f.asleep && f.dist(H) < 7 && !f.F.boss) f.hp = Math.min(f.hp, f.hpMax * .12); if (i === 0 && G.boss && G.t - G.bossAt > 6) G.boss.hp = Math.min(G.boss.hp, G.boss.hpMax * .02); }
                const T = Q()?.talk, o = L9.tales(s).open[id], d = L9.tales(s).done[id]; if (T && T !== st.said && !(T.asked)) { st.said = T; if (shots) return { ev: 'say', step: o?.i ?? (d ? 'end' : 'offer') }; } if (T?.asked && T !== st.asked) { st.asked = T; if (T.pick && pick && o) { const k = Math.min(T.opts.length - 1, pick); T.opts.forEach((q, i) => (q.usual = i === k)); } if (shots) return { ev: 'ask', step: o?.i ?? 'offer' }; } if (T?.read && T !== st.page) { st.page = T; if (shots) return { ev: 'letter', step: o?.i ?? 'end' }; }
                if (o && o.i !== st.step) { st.log.push([o.i, Math.round(st.t)]); st.step = o.i; const w = L9.now(s, id); st.leg = 0; if (w && w.e.do === 'wait') { for (let k = 0; k < 9 && L9.now(s, id)?.e.do === 'wait'; k++) Q().fell(); } if (shots) return { ev: 'step', step: o.i, do: w?.e.do }; }
                if (d && !T) { st.end = (st.end || 0) + 1 / 30; if (st.end > 1.2) { st.end = 0; return { ev: 'done', t: Math.round(st.t), log: st.log }; } }
                const w = L9.now(s, id); if (w && w.at && w.at !== G.place.id && !T) return { ev: 'go', to: w.at, step: o.i }; if (G.portal?.used) { G.portal.used = false; G.portal.t = -9; if (!w) return { ev: 'stuck', why: 'left without it', t: Math.round(st.t) }; }
                if (st.leg > most) { const g = Q()?.g, H = Q()?.live.find((H) => H.id === id); st.leg = 0; return { ev: 'stuck', why: `step ${o ? o.i + ' ' + w?.e.do : 'offer'}`, at: G.place.id, over: G.over, leg: G.leg + '/' + G.route?.length, live: !!H, goal: g ? [g.x | 0, g.z | 0] : null, hero: [G.hero.x | 0, G.hero.z | 0], talk: Q()?.talk ? [Q().talk.i, Math.round(Q().talk.t)] : 0, asks: !!G.vigil.now, awake: G.foes.filter((f) => !f.asleep && !f.dead).map((f) => `${f.kind} ${f.dist(G.hero) | 0} m`).slice(0, 4), tgt: G.hero.tgt?.kind, still: !!Q()?.still, lord: !!G.hud?.lord?.on, auto: s.auto, hand: +(G.hero.manual || 0).toFixed(1), dead: !!G.hero.dead, ready: !!Q()?.ready, way: G.wayside?.now?.id || G.wayside?.on?.id || 0, t: Math.round(st.t) }; }
              }
              await new Promise((ok) => setTimeout(ok, 0));
            }
          }, { id, soft, most, pick: +(O.pick || 0), shots }); if (r.ev === 'say' || r.ev === 'ask' || r.ev === 'letter' || r.ev === 'step') { await shot(`${r.step}_${r.ev}${r.do ? '_' + r.do : ''}`); continue; } break;
        }
        if (r.ev === 'go') { await go(r.to); continue; } break;
      }
      if (r.ev === 'done') await shot('done');
    } catch (e) { r = { ev: 'fault', why: e.message.slice(0, 300) }; }
    const ok = r.ev === 'done'; if (!ok) bad++; if (!ok) await shot('stuck').catch(() => {}); console.log(`${ok ? 'ok   ' : 'FAULT'} ${id.padEnd(16)} ${ok ? `${r.t} s played, steps at ${r.log.map((e) => e[1]).join(' ')}` : JSON.stringify(r)}   (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  console.log(`${bad} of ${ids.length} cannot be finished, ${o.errors.length} errors`, (o.errors.find((e) => !/404/.test(e)) || '').slice(0, 500)); await o.close(); process.exit(bad || o.errors.some((e) => !/404/.test(e)) ? 1 : 0); void ROOT; void path;
})();
