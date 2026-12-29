// Start with an existing log. Only Auto may travel, answer, fight and turn in.
// node tools/tests/active.js [class=paladin] [seed=7] [size=390x844] [area=ruined_temple] [ids=v_next,h_pot]
const { open } = require('./lib');
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const [width, height] = (args.size || '390x844').split('x').map(Number);
const quests = (args.ids || 'h_pot,h_well,h_boots,v_next,h_stone,l_buckles').split(',');

(async () => {
  const o = await open({ viewport: { width, height }, dpr: 1, touch: width < 1000 });
  const P = o.page;
  P.on('console', (m) => { if (/^(journey|auto:)/.test(m.text())) console.log(m.text()); });
  try {
    await P.goto(`${o.url}?go&class=${args.class || 'paladin'}&lvl=14&area=${args.area || 'herrington_hollow'}&seed=${args.seed || 7}&q=low&gpu=webgl2`);
    await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.quests?.ready), null, { timeout: 120000 });
    await P.evaluate(async (ids) => {
      if (window.FAILED) throw Error(window.FAILED);
      APP.hold = true;
      const { BOOK } = await import('/src/quest/books.js');
      const { take, tales, all, playable } = await import('/src/quest/ledger.js');
      const G = APP.G, s = G.hero.save;
      s.auto = true; s.kills = 50; s.done = { ruined_temple: 1 }; s.tales = null;
      G.onlyQuest = 'none'; // suppress random offers on area entry
      for (const id of ids) {
        if (!BOOK.Q[id] || !playable(BOOK.Q[id])) throw Error('Cannot play ' + id);
        take(s, BOOK.Q[id]);
      }
      G.quests.reset(); G.mind.wake();
      let last = '', time = 0, changed = 0, report = 0;
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const deadline = performance.now() + 1200000;
      while (performance.now() < deadline) {
        if (APP.failed || window.FAILED) throw Error(window.FAILED || 'Load failed');
        if (APP.going || APP.loading || !G.live || !G.quests?.ready) { await wait(40); continue; }
        const Q = G.quests;
        const log = all(s).filter((w) => ids.includes(w.q.id)).map((w) => w.q.id + '.' + w.i + '.' + w.o.n);
        const status = G.place.id + ' ' + log.join(' ');
        if (status !== last) {
          console.log('journey', Math.round(time), status);
          changed = time; last = status;
        }
        if (ids.every((id) => tales(s).done[id]) && !Q.talk) {
          console.log('journey completed', ids.length, 'quests,', tales(s).n, 'guardians,', G.mind.moves, 'rescues');
          if (G.mind.moves) throw Error('Needed rescue');
          return;
        }
        if (time >= report) {
          console.log('journey', Math.round(time), G.mind.line, 'leg', G.leg, 'of', G.route.length);
          report += 90;
        }
        if (time - changed > 1200 || time > 5500) break;
        for (let i = 0; i < 60 && G.live && !APP.going; i++) {
          APP.steer(); G.update(1 / 20); G.stage.age(1 / 20); time += 1 / 20;
        }
        await wait(0);
      }
      throw Error(`Stall at ${time | 0}s: ${last}, ${G.mind.line}, leg ${G.leg}, ${G.hero.x | 0},${G.hero.z | 0}`);
    }, quests);
    if (o.errors.length) throw Error(o.errors[0]);
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
