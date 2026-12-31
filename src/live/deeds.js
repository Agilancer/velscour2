// Three deeds to a place: small things worth doing on the way, each paid the moment it is done, and a little on top for all three. They are goals, not wagers: nothing is staked and nothing is lost.
import { makeItem } from '../data/items.js';
import { xpFor, TOP, goldOf, short } from '../data/scale.js';

/** [id, what it says (# is the number), how many, the event, whether this one counts (what it is about, the game, the deed), sign] */
export const DEEDS = [
  ['kill2', 'Kill # in one breath', 6, 'burst', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['gib', 'Blow # to pieces', 18, 'kill', (o) => o.way === 'gib'], ['maim', 'Take limbs off #', 22, 'kill', (o) => o.way === 'maim'], ['ash', 'Burn # away', 8, 'kill', (o) => o.way === 'burn'], ['shatter', 'Shatter #', 8, 'kill', (o) => o.way === 'shatter'],
  ['champ', 'Kill # champions', 4, 'kill', (o) => o.u.champion], ['close', 'Kill # near death', 5, 'kill', (o, G) => G.hero.hp < G.hero.hpMax * .4], ['full', 'Kill #, unhurt', 25, 'kill', (o, G) => (G.hero.pained ?? 9) > 5], ['ally', 'Have # killed for you', 8, 'kill', (o) => o.H.by || o.H.c?.ally], ['streak', 'A streak of #', 25, 'kill', (o, G, d) => { d.n = Math.max(d.n, G.streak); return 0; }],
  ['souls', 'Reap # souls by hand', 20, 'soul'], ['chain', 'Reap # in one sweep', 6, 'soul', (o, G, d) => { d.n = Math.max(d.n, G.vigil.souls.chain); return 0; }], ['vermin', 'Catch # critters', 4, 'vermin'], ['gilded', 'Catch # gilded ones', 2, 'vermin', (c) => c.S.hand, 'gold'], ['pet', 'Be kind to something', 1, 'pet'], ['urns', 'Break # things', 25, 'smash'], ['rampage', 'Break # in a row', 8, 'rampage', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }, 'urns'], ['chest', 'Open # chests', 2, 'chest'], ['pray', 'Pray where nobody listens', 1, 'pray'],
  ['last', 'Call the last blow # times', 2, 'execute', null, 'blow'], ['candle', 'Light # black candles', 3, 'candle', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['mad', 'Go mad', 1, 'mad', null, 'd_hunger'], ['madkill', 'Kill # while you are mad', 25, 'kill', (o, G) => G.hero.mad > 0, 'd_big'], ['ult', 'Great stroke, # times', 2, 'ult'], ['many', 'Hit # with one great stroke', 6, 'ultend', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['sig', 'Signature, # times', 8, 'sig'],
  ['throw', 'Throw # of them', 3, 'hand'], ['god', 'Kill the guardian', 1, 'boss'], ['break', 'Break the guardian', 1, 'break'], ['parry', 'Turn its blow aside', 1, 'parry', null, 'turn'], ['fast', 'Guardian dead in 80 seconds', 1, 'boss', (o) => o.sec <= 80], ['nodie', 'Reach the guardian alive', 1, 'bossup', (o, G, d, R) => !R.fell], ['find', 'Find a rare thing', 1, 'item', (it) => it.q >= 3], ['ambush', 'Outlive # ambushes', 2, 'ambush', null, 'kill2'], ['uncursed', 'Lift a chest’s curse', 1, 'uncursed', null, 'chest'],
];
const BY = Object.fromEntries(DEEDS.map((d) => [d[0], d]));
/** How each is done, in one line. */
const HOW = {
  kill2: 'They must all die within a moment of each other.', gib: 'Great blows and burst wounds do it.', maim: 'It comes by itself, as long as you fight.', ash: 'Fire does it.', shatter: 'Kill what is frozen.', champ: 'The marked ones with a name of their own.', close: 'Your life below four tenths, and still killing.', full: 'Five seconds without being hit before each of them.', ally: 'What you raise, call or tame must strike the last blow.', streak: 'Never more than a second and a half between two dead.',
  souls: 'Pale faces rise from the dead. Draw a finger through them.', chain: 'One long stroke of the finger, through six of them.', vermin: 'Small things run across the picture. Tap them.', gilded: 'Wisps, moths and scarabs of gold, under a red arrow. Only a tap catches them.', pet: 'Tap a cat or a dog that comes by. The pale doe wants no hand at all.', urns: 'Tap jars, crates and barrels, or fight beside them.', rampage: 'Tap one after another, with no more than two seconds between them.', chest: 'They stand off the straight way. Auto goes to them.', pray: 'There is a shrine somewhere here. Walk to it.',
  last: 'A marked one goes down on its knees. Tap it.', candle: 'Black candles stand along the way. Tap them, and be ready.', mad: 'Madness fills as you fight. When it is full, tap the burning button.', madkill: 'Let your Madness out where there are many of them.', ult: 'It fills with kills. Tap it, or leave it to Auto.', many: 'Strike when they stand close together.', sig: 'It fills as you fight, and goes off by itself.', throw: 'Press on an enemy, drag it, let go. The dead pay for each throw.',
  god: 'It waits at the end of the way.', break: 'Strike it and turn its blows until the bar under its life is full.', parry: 'Tap the guardian as the ring closes on it.', fast: 'The clock starts when it rises.', nodie: 'Do not fall on the way.', find: 'Rare is blue, or better.', ambush: 'They come by themselves, every minute or so.', uncursed: 'One chest in four has a curse. Survive its three waves.',
};
/** What only a hand can do: never more than one of three, or a watcher would never see them all done. */
const HAND = new Set(['souls', 'chain', 'vermin', 'gilded', 'pet', 'last', 'candle', 'parry', 'throw', 'mad', 'madkill', 'rampage']), LATE = { uncursed: 6, ambush: 4, ash: 6, shatter: 6, ally: 8 };

export class Deeds {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.cells = []; }
  clear() { this.cells = []; }
  begin() {
    const G = this.G, P = G.A.props, mix = (L) => L.sort(() => Math.random() - .5), L = mix(DEEDS.filter(([id]) => !(id === 'pray' && !P.some((p) => p.shrine || p.m === 't_shrine')) && !(/chest|uncursed/.test(id) && P.filter((p) => p.chest).length < 2) && !(/ambush|uncursed/.test(id) && !this.vig.arrivals.place) && G.hero.lvl >= (LATE[id] || 1))), hand = L.find((d) => HAND.has(d[0])), rest = L.filter((d) => !HAND.has(d[0])).slice(0, 2); this.cells = [...rest, hand].filter(Boolean).map((d) => ({ id: d[0], of: d[2], n: 0 })); this.fell = this.paid = false; this.vig.fresh();
  }
  how(c) { return HOW[c.id]; }
  sign(c) { return BY[c.id][5] || c.id; }
  text(c) { return BY[c.id][1].replace('#', c.of); }
  /** What one of them and what all three pay, in words: the same sums as in settle(). */
  worth() { const G = this.G, g = goldOf(G.lvl) * (G.hero.o?.gold || 1) * (G.night?.gold || 1); return { one: `${short(Math.round(24 * g))} to ${short(Math.round(54 * g))} gold, 4% of a level and some Madness`, all: 'An epic thing or better, a rare one, and a flask' }; }
  on(ev, o) { if (ev === 'fell') this.fell = true; for (const c of this.cells) { if (c.done) continue; const d = BY[c.id]; if (d[3] !== ev) continue; const v = d[4] ? d[4](o, this.G, c, this) : 1; if (v) c.n += typeof v === 'number' ? v : 1; if (c.n >= c.of) this.settle(c); } }
  settle(c) {
    c.done = true; const V = this.vig, G = this.G, h = G.hero; V.fresh(); V.note(this.text(c), 'Done', 'deed'); G.sound('quest_done', h.x, h.z, .7); for (let i = 0; i < 3; i++) G.after(i * .1, () => G.loot.drop(h.x, h.z, { gold: G.loot.coins(8, 18, G.lvl) })); h.gain(xpFor(Math.min(TOP - 1, h.save.lvl)) * .04); h.smite = Math.min(100, h.smite + 12); V.madness.add(h, 5);
    if (this.paid || !this.cells.every((q) => q.done)) return; this.paid = true; V.s.paid = (V.s.paid || 0) + 1; G.after(1.4, () => { G.banner('All three deeds done', '#ffd98a', 1.3); G.sound('legend_drop', h.x, h.z, .7); G.vfx.pillar(h.x, h.z, 2, 'holy', .9); for (let i = 0; i < 2; i++) G.after(i * .2, () => G.loot.drop(h.x, h.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl + 1, find: G.loot.find + 50, min: i ? 2 : 3 }))); G.loot.drop(h.x, h.z, { flask: 1 }); });
  }
}
