// Exercise the actual choice cards for every quest, even in lands not yet open.
// No saved character or world is needed. node tools/tests/dialogue.js
const { open } = require('./lib');
(async () => {
  const browser = await open({ touch: true });
  const { page } = browser;
  try {
    await page.route('**/src/main.js', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
    await page.goto(browser.url);
    await page.addStyleTag({ content: '* { transition: none !important; animation: none !important; }' });
    await page.evaluate(async () => {
      const { Quests } = await import('/src/quest/quests.js');
      const { QuestHud } = await import('/src/ui/questhud.js');
      const { SHELF, BOOK, fetchBooks } = await import('/src/quest/books.js');
      const { atOf, speakerName } = await import('/src/quest/ledger.js');
      const { PLACES } = await import('/src/data/places.js');
      const { AREAS } = await import('/src/data/world.js');
      await fetchBooks();
      const books = new Set(Object.values(BOOK.Q).map((q) => q.book_));
      for (const name of SHELF) if (!books.has(name)) throw Error('Empty or missing book ' + name);
      document.querySelector('#boot').remove();
      const root = document.querySelector('#ui');
      root.innerHTML = '<div class="buffs"></div><div class="vask"></div>';
      const hud = { ...QuestHud, root, lift() {}, above9() {}, hushOver() {}, text(e, t) { e.textContent = t; } };
      hud.questInit();
      const G = hud.G = { hud, place: PLACES.ruined_temple, input: {}, hero: { save: { cls: 'paladin', auto: true, name: 'Morgan' } } };
      const Q = G.quests = new Quests(G);
      // Offstage speakers have no actor in the temple. Verify their actual captions.
      const lens = BOOK.Q.l_buckles.steps.find((e) => e.then?.some((l) => l[0] === 'gribb'));
      Q.say(lens.then, { hold: true });
      const cast = new Set();
      while (Q.talk) {
        const who = root.querySelector('.speech.up b').textContent;
        if (who) cast.add(who);
        Q.next();
      }
      for (const speaker of ['Lord Velscour', 'Gribb', 'You']) {
        if (!cast.has(speaker)) throw Error('Missing speaker at the buckle: ' + speaker);
      }
      const cases = [];
      Q.turn = () => {};
      for (const q of Object.values(BOOK.Q)) {
        const at = Q.at = atOf(q);
        Q.G.place = PLACES[at] || AREAS[at];
        Q.hear({ q, t: typeof q.by === 'string' ? null : { touch() {} } });
        const T = Q.words.pop();
        cases.push({ id: q.id, T, at });
        for (const e of q.steps.filter((e) => e.do === 'choose')) {
          Q.say(e.lines, { dflt: Q.giver(q), opts: e.opts, title: e.title });
          cases.push({ id: q.id + ' / ' + e.title, T: Q.words.pop(), at });
        }
      }
      await Promise.all(['700 16px Cinzel', '16px "Alegreya Sans"', '700 16px "Alegreya Sans"'].map((f) => document.fonts.load(f)));
      window.measure = () => {
        const faults = [], tall = innerWidth <= innerHeight;
        const top = tall ? 47 : 0, bottom = tall ? 34 : 21, side = tall ? 0 : 44;
        root.classList.add('conversation', 'sticks');
        for (const [edge, inset] of Object.entries({ t: top, b: bottom, l: side, r: side })) {
          root.style.setProperty('--s' + edge, inset + 'px');
        }
        hud.w = innerWidth; hud.h = innerHeight;
        for (const { T, at, id } of cases) {
          const last = T.L.at(-1);
          if (last) hud.speech(T, last, speakerName(last.who, at));
          hud.choose(T); hud.clock(1, 14);
          for (const el of root.querySelectorAll('.speech, .qopts button, .tx, .tx b, .tx span, .qopts s')) {
            const b = el.getBoundingClientRect(), card = el.closest('button')?.getBoundingClientRect();
            if (b.top < top - 1 || b.bottom > innerHeight - bottom + 1 || b.left < side - 1 || b.right > innerWidth - side + 1 ||
                (card && b.right > card.right + 1) || el.scrollWidth > el.clientWidth + 2) {
              faults.push([id, el.className, el.textContent.slice(0, 55), Math.round(b.top), Math.round(b.right)]);
              break;
            }
          }
        }
        return { total: cases.length, faults };
      };
    });
    for (const [width, height] of [[320, 568], [568, 320], [375, 667], [667, 375], [390, 844], [844, 390],
      [820, 1180], [1180, 820], [768, 768], [1280, 720], [2560, 1080]]) {
      await page.setViewportSize({ width, height });
      const { total, faults } = await page.evaluate(() => window.measure());
      console.log(width, height, total, 'prompts,', faults.length, 'overflows', faults.slice(0, 10));
      if (!total || faults.length) process.exitCode = 1;
    }
    if (browser.errors.length) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
