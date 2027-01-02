// Every menu on the phones people really hold, in a minute and without a game behind it: is each one wholly in sight, and how much of it has to be scrolled?   node tools/review/menus.js <outdir> [size=390x664] [only=craft,chests] [v=1]
// No size: five of them, a phone upright in full, two inside a browser's bars, and two lying down. What the whole game shows (the hero, the town, the map, the god, the tales, the settings) is not in these pictures: tools/review/ui.js. v=1: how high each box that scrolls is, and what it holds
const { open, modules } = require('../tests/lib'), { boxes } = require('./measure'), path = require('path'), fs = require('fs');
const [,, dir, ...R] = process.argv, a = Object.fromEntries(R.map((s) => s.split('='))), sizes = a.size ? [a.size] : ['390x844', '390x664', '375x553', '844x390', '740x340'], want = (n) => !a.only || a.only.split(',').includes(n);
fs.mkdirSync(dir, { recursive: true });
/** [name, what opens it in the page] */
const MENUS = [
  ['bag', () => APP.hud.open('bag')], ['worn', () => APP.hud.pack.pick(APP.G.hero.save.gear.weapon)], ['card', () => APP.hud.pack.pick(APP.rich)], ['gems', () => { APP.hud.pack.pick(null); APP.hud.pack.show('gems'); }], ['numbers', () => APP.hud.pack.show('numbers')],
  ['chests', () => APP.hud.pack.work.open('chests')], ['salvage', () => APP.hud.pack.work.open('salvage', APP.G.hero.save.bag.filter((it) => !it.kept))],
  ['smith', () => APP.hud.open('shop', 'upgrade')], ['craft', () => APP.hud.craftP('upgrade')], ['enchant', () => document.querySelector('[data-view=enchant]').click()], ['full', () => { const w = APP.hud.work; w.target = APP.G.hero.save.gear.weapon; w.target.forge = { pattern: 'brood', rank: 9 }; w.pattern = 'brood'; w.draw(); }],
  ['armour', () => APP.hud.open('shop', 'armor')], ['stevie', () => APP.hud.craftP('armor')], ...['weapons', 'enchant', 'alchemist', 'gems', 'socket', 'gamble', 'infernal', 'doors', 'captain', 'chorus'].map((k) => ['shop_' + k, `APP.hud.open('shop', '${k}')`]),
  ['skills', () => APP.hud.open('skills')],
];
(async () => {
  let wrong = 0; await Promise.all(sizes.map(async (size) => {
    const [w, h] = size.split('x').map(Number), o = await open({ viewport: { width: w, height: h }, touch: true }), P = o.page, out = []; await modules(o);
    await P.evaluate(async () => {
      const [{ Hud }, { Hero, newSave, furnish }, { rng }, { Roster }, { makeItem, worth }, { GOOD_IDS }, { arrived }] = await Promise.all(['ui/hud', 'game/hero', 'core/math', 'ui/roster', 'data/items', 'data/goods', 'game/trade'].map((n) => import('/src/' + n + '.js')));
      const s = newSave('paladin'), rnd = rng(21); furnish(s, rnd, 60); s.name = 'Barnard Bloodworth'; s.goods = Object.fromEntries(GOOD_IDS.map((id) => [id, 999])); s.gold = 5700000; for (let i = 0; i < 14; i++) s.bag.push(makeItem(rnd, { cls: s.cls, lvl: 60, rarity: 1 + i % 6 }));
      const G = { rnd, lvl: 60, worth, vigil: {}, place: { id: 'herrington_hollow', town: true }, wardrobe: { async fetch() {}, async dress() {} }, stage: {} }; G.hero = new Hero(G, s, {}); arrived(s);
      const A = window.APP = { G, opts: {}, stage: G.stage, hands: {}, audio: { play() {} }, pause() {}, played: true, roster: new Roster(), keep() {} }; A.rich = s.bag.reduce((x, y) => (Object.keys(y.stats).length > Object.keys(x.stats).length ? y : x));
      document.body.innerHTML = '<div id="ui"></div>'; const H = A.hud = G.hud = new Hud(document.querySelector('#ui'), A); H.G = G; const st = document.createElement('style'); st.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.append(st);
    });
    for (const [n, go] of MENUS) { // all are opened, for one leads to the next; only what is wanted is looked at
      try { await P.evaluate(go); } catch (e) { if (want(n)) { wrong++; out.push(`${n}: does not open: ${e.message.split('\n')[0].slice(0, 140)}`); } continue; } if (!want(n)) continue; await P.waitForTimeout(260); await P.screenshot({ path: path.join(dir, `${n}_${size}.png`) });
      const L = (await P.evaluate(boxes, true)).filter((l) => !(h <= 360 && /^on the iron: .* of \.card$/.test(l) && n === 'skills')) /* so low, its last row stands in the head of the panel on purpose (css/game.css) */, S = await P.evaluate(() => [...document.querySelectorAll('#ui .panel .in')].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden').map((e) => `.${e.parentElement.className.split(' ')[0]} ${e.clientHeight} of ${e.scrollHeight}`)); wrong += L.length; out.push(`${n}: ${L.length}${a.v ? '   ' + S.join(', ') : ''}`, ...L.map((l) => '    ' + l));
    }
    wrong += o.errors.length; console.log(`== ${size}\n${out.join('\n')}`); await o.close();
  })); console.log(`${wrong} wrong`); process.exit(wrong ? 1 : 0);
})();
