// node tools/tests/workshop.js — the real touch UI and save path without a running battle.
const assert = require('node:assert/strict');
const { open, modules } = require('./lib');
(async () => {
  const o = await open({ viewport: { width: 390, height: 664 }, touch: true });
  const p = o.page, tap = sel => p.locator(sel).first().tap();
  try {
    await modules(o);
    await p.evaluate(async () => {
      const [{ Hud }, { Hero, newSave, furnish }, { rng }, { Roster }, { makeItem, worth }, { GOOD_IDS }, { arrived }] =
        await Promise.all(['ui/hud', 'game/hero', 'core/math', 'ui/roster', 'data/items', 'data/goods', 'game/trade'].map(n => import('/src/' + n + '.js')));
      const s = newSave('paladin'), rnd = rng(21);
      furnish(s, rnd, 60);
      s.name = 'Barnard Bloodworth';
      s.goods = Object.fromEntries(GOOD_IDS.map(id => [id, 999]));
      s.gold = 570000;
      arrived(s);
      s.bag = [makeItem(rnd, { cls: s.cls, lvl: 1, rarity: 0, slot: 'weapon' }),
        makeItem(rnd, { cls: s.cls, lvl: 90, rarity: 6, slot: 'weapon' })];
      const G = { rnd, lvl: 60, worth, vigil: {}, wardrobe: { async fetch() {}, async dress() {} }, stage: {} };
      G.hero = new Hero(G, s, {});
      const A = window.APP = { G, opts: {}, stage: G.stage, hands: {}, audio: { play() {} }, pause() {}, played: true,
        roster: new Roster(), keep() { this.roster.record('paladin', s); this.roster.write(); } };
      document.body.innerHTML = '<div id="ui"></div>';
      const H = A.hud = G.hud = new Hud(document.querySelector('#ui'), A);
      H.G = G;
      H.open('bag');
    });
    assert(await p.evaluate(() => APP.G.hero.save.gear.weapon.lvl < 90));
    await tap('.best');
    assert.equal(await p.evaluate(() => APP.G.hero.save.gear.weapon.lvl), 90);
    await tap('.salvage');
    await tap('.melt');
    assert(await p.evaluate(() => APP.G.hero.save.goods.iron > 999));
    await tap('[data-p="chests"]');
    for (const id of ['bag', 'personal', 'shared']) {
      if (id === 'shared') await tap('[data-view="shared"]');
      const sel = '[data-box="' + id + '"] .expand';
      await tap(sel);
      await tap(sel);
    }
    await tap('[data-box="bag"] .single');
    assert.equal(await p.evaluate(() => APP.roster.data.shared.goods.nails), 1);
    await tap('[data-box="bag"] .cargo');
    assert.equal(await p.evaluate(() => APP.roster.data.shared.goods.nails), 999);
    await tap('[data-box="shared"] .cargo');
    await tap('.workshop .return');
    // the craft is at two counters of Herrington Hollow and nowhere else
    assert.equal(await p.locator('[data-p="forge"]').count(), 0);
    await p.evaluate(() => APP.hud.pack.work.open('forge'));
    assert.equal(await p.locator('.strike').count(), 0);
    const counter = async id => { await p.evaluate(id => APP.hud.open('shop', id), id); await p.locator('.tabs button', { hasText: 'Craft' }).tap(); };
    const slots = () => p.locator('[data-field="slot"] option').evaluateAll(L => L.map(o => o.value));
    await counter('armor');
    assert.deepEqual(await slots(), ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots']);
    await p.evaluate(() => { APP.G.town = { own: true }; APP.hud.open('shop', 'upgrade'); });
    assert.equal(await p.locator('.tabs button', { hasText: 'Craft' }).count(), 0);
    assert.equal(await p.evaluate(() => { APP.hud.craftP('upgrade'); return document.querySelectorAll('.strike').length; }), 0);
    await p.evaluate(() => { APP.G.town = null; });
    await counter('upgrade');
    assert.deepEqual(await slots(), ['weapon', 'offhand', 'ring', 'amulet']);
    await tap('[data-pattern="clock"]');
    await tap('.strike');
    await tap('.strike');
    const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('velscour2.1')));
    const hero = saved.heroes.paladin;
    assert.equal(hero.gold, 568250);
    assert.deepEqual([hero.expansions, hero.personal.expansions, saved.shared.expansions], [1, 1, 1]);
    assert.deepEqual(hero.bag.at(-1).forge, { pattern: 'clock', rank: 2 });
    await tap('.workshop .return');
    assert.equal(await p.locator('.shop .srow').count() > 0, true);
    await p.evaluate(() => APP.hud.open('bag'));
    await p.evaluate(() => {
      const s = APP.G.hero.save;
      s.awaiting = [s.bag.pop()];
    });
    await tap('[data-p="chests"]');
    await tap('.claim');
    assert(await p.evaluate(() => !APP.G.hero.save.awaiting && APP.G.hero.save.bag.at(-1).forge.rank === 2));
    await p.evaluate(() => localStorage.setItem('velscour2.1', '{}'));
    await tap('[data-box="bag"] .single');
    assert(await p.evaluate(() => APP.roster.error && APP.G.hero.save.goods.nails === 999 && !APP.G.hero.save.personal.goods.nails));
    assert.deepEqual(o.errors, []);
    console.log('ok: Equip Best, salvage, upgrades, transfers, no forge in the bag nor in another town, forging at two counters, enchantment, reward claims, save conflict rollback');
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
