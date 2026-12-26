// The Reckoning: nine small debts to be settled in a place, three by three. A row paid in full, any way it runs, pays back; all nine pay back well.
import { makeItem } from '../data/items.js';
import { xpFor, TOP, goldOf, short } from '../data/scale.js';

/** [id, what it says (# is the number), how many, the event, whether this one counts (what it is about, the game), how much it adds] · lvl: not before this night or level */
export const DEBTS = [
  ['kill', 'Kill #', 90, 'kill'], ['kill2', 'Kill # in one breath', 6, 'burst', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['gib', 'Blow # to pieces', 18, 'kill', (o) => o.way === 'gib'], ['maim', 'Take limbs off #', 22, 'kill', (o) => o.way === 'maim'], ['ash', 'Burn # away', 8, 'kill', (o) => o.way === 'burn'], ['shatter', 'Shatter #', 8, 'kill', (o) => o.way === 'shatter'],
  ['champ', 'Kill # champions', 4, 'kill', (o) => o.u.champion], ['close', 'Kill # while nearly dead', 5, 'kill', (o, G) => G.hero.hp < G.hero.hpMax * .4], ['full', 'Kill # without a scratch on you', 25, 'kill', (o, G) => (G.hero.pained ?? 9) > 5], ['ally', 'Have # killed for you', 8, 'kill', (o) => o.H.by || o.H.c?.ally], ['streak', 'A streak of #', 25, 'kill', (o, G, d) => { d.n = Math.max(d.n, G.streak); return 0; }],
  ['souls', 'Reap # souls by hand', 20, 'soul'], ['chain', 'Reap # in one sweep', 6, 'soul', (o, G, d) => { d.n = Math.max(d.n, G.vigil.souls.chain); return 0; }], ['vermin', 'Catch # vermin', 3, 'vermin'], ['pet', 'Be kind to something', 1, 'pet'], ['urns', 'Break # things that were not yours', 14, 'smash'], ['chest', 'Open # chests', 2, 'chest'], ['pray', 'Pray where nobody listens', 1, 'pray'],
  ['last', 'Call the last blow # times', 2, 'execute'], ['candle', 'Light # black candles', 3, 'candle', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['horns', 'Let something in', 1, 'possess'], ['guest', 'Kill # while it is in you', 20, 'kill', (o, G) => G.hero.possessed > 0], ['ult', 'Strike the great stroke # times', 2, 'ult'], ['many', 'Hit # with one great stroke', 6, 'ultend', (n, G, d) => { d.n = Math.max(d.n, n); return 0; }], ['sig', 'Use your signature # times', 8, 'sig'],
  ['throw', 'Throw # of them', 3, 'hand'], ['bet', 'Win a bet', 1, 'betwon'], ['god', 'Kill the guardian', 1, 'boss'], ['break', 'Break the guardian', 1, 'break'], ['parry', 'Turn its blow aside', 1, 'parry'], ['fast', 'Kill the guardian in 80 seconds', 1, 'boss', (o) => o.sec <= 80], ['nodie', 'Reach the guardian without dying', 1, 'bossup', (o, G, d, R) => !R.fell], ['dry', 'Drink nothing before the guardian', 1, 'bossup', (o, G, d, R) => !R.drank], ['find', 'Find something rare', 1, 'item', (it) => it.q >= 3], ['worn', 'Wear # better things', 2, 'item', (it) => it.worn], ['gold', 'Pick up # heaps of gold', 14, 'gold'], ['maw', 'Feed a chest, and be thanked', 1, 'maw', (n) => n > 1],
];
const BY = Object.fromEntries(DEBTS.map((d) => [d[0], d]));
/** How the ones are done that a hero does not do by simply fighting on. */
const HOW = {
  kill2: 'They must all die within a moment of each other.', close: 'Your life below four tenths, and still killing.', full: 'Five seconds without being hit before each of them.', ally: 'What you raise, call or tame must strike the last blow.', streak: 'Never more than a second and a half between two dead.',
  souls: 'Pale faces rise from the dead. Draw a finger through them.', chain: 'One long stroke of the finger, through six of them.', vermin: 'Small things run across the picture. Tap them.', pet: 'Cats and the pale doe are not hunted. Tap one that comes by.', urns: 'Pots, crates and barrels break when somebody fights beside them.', chest: 'They stand off the straight way. Auto-play goes to them.', pray: 'There is a shrine somewhere here. Walk to it.',
  last: 'A marked one goes down on its knees. Tap it.', candle: 'Black candles stand along the way. Tap them.', horns: 'The crown fills with the dead. When it is full, something asks.', guest: 'Let something in first. It stays for some twenty seconds.', ult: 'It fills with kills. Tap it, or leave it to auto-play.', many: 'Strike when they stand close together.', sig: 'It fills as you fight, and goes off by itself.', throw: 'Press on an enemy, drag it, let go. The dead pay for each throw.',
  bet: 'The Bookmaker comes before some of the fights.', break: 'Strike it and turn its blows until the bar under its life is full.', parry: 'Tap the guardian as the ring closes on it.', fast: 'The clock starts when it rises.', find: 'Rare is blue, or better.', worn: 'Leave “Wear what is better” on, or put them on yourself.', maw: 'Some chests ask for more time. Give it to them once, then take what they have.',
};
export const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
/** What only a hand can do: never more than three of nine, or a watcher would never see it settled. */
const HAND = new Set(['souls', 'chain', 'vermin', 'pet', 'last', 'candle', 'parry', 'maw', 'throw', 'bet']);

export class Reckoning {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.cells = []; this.rows = new Set(); }
  clear() { this.cells = []; this.rows.clear(); }
  begin() {
    const L = DEBTS.filter((d) => d[0] !== 'pray' || this.G.A.props.some((p) => p.shrine || p.m === 't_shrine')).filter((d) => d[0] !== 'chest' && d[0] !== 'maw' || this.G.A.props.filter((p) => p.chest).length > 1).sort(() => Math.random() - .5), hand = L.filter((d) => HAND.has(d[0])).slice(0, 3), rest = L.filter((d) => !HAND.has(d[0])).slice(0, 9 - hand.length), all = [...hand, ...rest].sort(() => Math.random() - .5); this.cells = all.map((d) => ({ id: d[0], of: d[2], n: 0 })); this.rows.clear(); this.fell = this.drank = false; this.paid = false; this.vig.fresh();
  }
  how(c) { return HOW[c.id] || 'It comes by itself, as long as you fight.'; }
  /** What the next row and what all nine pay, in words: the same sums as in row() and settle(). */
  worth() { const G = this.G, n = this.rows.size + 1, g = goldOf(G.lvl) * (G.hero.o?.gold || 1) * (G.night?.gold || 1); return { row: `${short(Math.round(24 * g))} to ${short(Math.round(54 * g))} gold, 3% of a level and ${n % 2 ? `one thing, ${n > 2 ? 'epic' : 'rare'} or better` : 'a flask'}`, nine: `Three things of level ${G.lvl + 2}: one legendary, two epic, or better` }; }
  text(c) { return BY[c.id][1].replace('#', c.of); }
  on(ev, o) { if (ev === 'fell') this.fell = true; if (ev === 'flask' && !this.G.boss) this.drank = true; for (const c of this.cells) { if (c.done) continue; const d = BY[c.id]; if (d[3] !== ev) continue; const v = d[4] ? d[4](o, this.G, c, this) : 1; if (v) c.n += typeof v === 'number' ? v : 1; if (c.n >= c.of) this.settle(c); } }
  settle(c) {
    c.done = true; const V = this.vig, G = this.G; V.fresh(); V.note(this.text(c), 'Settled', 'debt'); G.sound('coin', G.hero.x, G.hero.z, .5); for (const [i, r] of ROWS.entries()) if (!this.rows.has(i) && r.every((k) => this.cells[k].done)) { this.rows.add(i); G.after(.5, () => this.row()); }
    if (!this.paid && this.cells.every((q) => q.done)) { this.paid = true; V.s.paid = (V.s.paid || 0) + 1; G.after(1.4, () => { const h = G.hero; G.banner('The Reckoning is paid', '#ffd98a', 1.5); G.vfx.pillar(h.x, h.z, 2.4, 'holy', 1); for (let i = 0; i < 3; i++) G.after(i * .2, () => G.loot.drop(h.x, h.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl + 2, find: G.loot.find + 80, min: i ? 3 : 4 }))); }); }
  }
  row() { const G = this.G, h = G.hero, n = this.rows.size; G.banner(n === 1 ? 'A row is paid' : `${n} rows paid`, '#ffd98a', .9); G.sound('legend_drop', h.x, h.z, .6); for (let i = 0; i < 3; i++) G.loot.drop(h.x, h.z, { gold: G.loot.coins(8, 18, G.lvl) }); h.gain(xpFor(Math.min(TOP - 1, h.save.lvl)) * .03); h.smite = Math.min(100, h.smite + 12); if (n % 2) G.loot.drop(h.x, h.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: G.loot.find + 20, min: n > 2 ? 3 : 2 })); else G.loot.drop(h.x, h.z, { flask: 1 }); }
}
