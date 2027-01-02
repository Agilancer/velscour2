// Every number that grows, in one place. Nothing else in the game may invent a curve: tools/tests/scale.mjs plays all of these to the top and fails if they part.
//
// Three curves, each a plain multiple of its value at level 1:
//   grow(L)   what one blow is worth: weapons, the skills themselves
//   tough(L)  what one body can take: life, and with it healing and flat life on gear
//   par(L)    what an ordinary hero of that level really does to one enemy, everything counted. The enemy's life follows it, so a husk is a husk at any level.
// Past level 100 nothing on the hero's side grows by itself. The Nights do (night()), and only better gear, a better body of nails and better play answer them.

export const TOP = 100;
export const grow = (l) => 1.06 ** (Math.min(TOP, l) - 1), tough = (l) => 1.045 ** (Math.min(TOP, l) - 1);
const s = (l) => Math.min(1, Math.max(0, (l - 1) / (TOP - 1)));
/** What a middling hero has by a level: rank of the main skills, added damage (as a share), true multipliers, critical share, pace. */
export const usual = (l) => { const u = s(l); return { rank: 1 + 19 * u ** .62, inc: .25 + 7.2 * u ** .92, more: 1 + 1.25 * u ** 1.25, crit: 1.05 + .78 * u, pace: 1 + .38 * u }; };
const rankK = (r) => 1 + .12 * (r - 1) + .0025 * (r - 1) ** 2;
const raw = (l) => { const q = usual(l); return grow(l) * rankK(q.rank) * (1 + q.inc) * q.more * q.crit * q.pace; };
const P1 = raw(1);
export const par = (l) => raw(l) / P1;
/** How hard the enemy hits: as the usual hero's life, armour and grace grow, so do they. */
export const bite = (l) => { const u = s(l); return tough(l) * (1 + 1.1 * u) * (1 + 1.25 * u ** .8); };
/** Gear: armour follows the enemy's bite, so that the same suit turns the same share of the same blow. */
export const guard = (l) => bite(l);
export const guardOf = (armor, foeLvl) => Math.min(.80, armor / (armor + 92 * bite(foeLvl)));
/** Grace (resistance) that the enemy's level eats away. */
export const graceLost = (l) => Math.min(TOP, l) * .4;

// ------------------------------------------------------------------------------------------------ levels
/** Minutes an ordinary hero needs for a level, and from it the experience it takes. About 22 hours to the top. */
export const minutes = (l) => .2 + .0075 * l ** 1.85;
export const xpUnit = (l) => 1 + .12 * (Math.min(TOP, l) - 1);
export const xpFor = (l) => Math.round(14 * 45 * minutes(l) * xpUnit(l));
/** Scars: what experience becomes when there are no levels left. Endless, and each is worth less than the one before. */
export const scarFor = (n) => Math.round(xpFor(99) * (.5 + n * .012)), scarWorth = (n) => 46 * Math.log(1 + n / 46);

// ------------------------------------------------------------------------------------------------ the Nights
/**
 * An area may be walked again on a later Night. Up to level 100 a Night raises the level of everything in it by three; past that it multiplies.
 * Life grows faster than bite, both slow down after the fiftieth step. What the enemy does changes too: more packs have a trait (game/traits.js), more ambushes come (live/arrivals.js), and guardians learn (data/nights.js); `more` is what all that pays.
 */
export function night(base, n) {
  const want = base + 3 * (n - 1), lvl = Math.min(TOP, want), over = Math.max(0, (want - TOP) / 3), a = Math.min(50, over), b = Math.max(0, over - 50), more = 1 - Math.exp(-(n - 1) / 7);
  return { n, lvl, over, life: 1.10 ** a * 1.06 ** b, bite: 1.05 ** a * 1.025 ** b, xp: (1 + .08 * (n - 1) + .04 * over) * (1 + .25 * more), find: 9 * (n - 1) ** .9 + 6 * over + 24 * more, gold: (1 + .10 * (n - 1)) * (1 + .34 * more) };
}
/** How stubborn they are: an ordinary one should stand for two or three seconds in the middle of a fight and hurt while it does. The first levels are gentler, while the hero has one skill and a borrowed mace. */
export const toil = (l) => 1.45 + 1.6 * (1 - Math.exp(-(l - 1) / 9)) + .35 * s(l), temper = (l) => 2.2 + 5.0 * (1 - Math.exp(-(l - 1) / 28)) + 3.4 * s(l);
export const foeLife = (hp, lvl, N, boss) => hp * (boss ? 1.05 + .75 * (1 - Math.exp(-(lvl - 1) / 12)) : toil(lvl)) * par(lvl) * (N?.life || 1), foeBite = (dmg, lvl, N, boss) => dmg * (boss ? 1.3 + .35 * s(lvl) : temper(lvl)) * bite(lvl) * (N?.bite || 1);   // a guardian already has a guardian's life and arm: about a minute and a half, and three clean hits

/** How much more a marked one (a champion) can take than an ordinary one; when three come together, each of them. Raised from 4.6 and 2.6 when the ordinary ones were made lighter (toil, 2 January 2027), so that the marked ones stayed what they were. */
export const MARKED = { one: 5.8, three: 3.3 };
/** Mana that comes back: by itself (a share of all of it a second, and a little beside it), with each plain blow that lands on somebody, and with what dies. Shares of the whole. A blow through a crowd counts once. */
export const MANA = { regen: .055, base: 1.6, blow: { barbarian: .10 }, hit: .06, kill: .05, marked: .15, guardian: .5 };
/** How many come where one would do: the packs of the kits are multiplied by this, and each of the crowd is that much less trouble and worth that much less. Marked ones and guardians are not of the crowd. */
export const horde = (l) => 1.2 + .7 * (1 - Math.exp(-(l - 1) / 9));

// ------------------------------------------------------------------------------------------------ things
/** Percentages on gear rise in a straight line; flat amounts follow their curve. */
/** What each class needs to end a duel with a guardian in the same time as the others: measured in play (tools/tests/fight.js), nothing else. */
export const DUEL = { lancer: .8, boomerang_knight: .9, arcane_sorcerer: .92, gunner: .92, rogue: 1.45, totem_master: 1.35, paladin: 1.3, death_knight: 1.3, slime_lord: 1.25, bard: 1.15, wizard: 1.5, dragoon: 1.15, monk: .85, barbarian: 1.12, carrion_witch: 1.12 };
export const LINE = (a, g, l) => a + g * (Math.min(TOP, l) - 1);
/** Each forging (+1 to +20) adds this share to everything on the piece. */
export const forged = (up) => 1 + .035 * (up || 0);
export const goldOf = (l) => 1 + .3 * l;
export const short = (v) => { const a = Math.abs(v); return a >= 1e12 ? (v / 1e12).toFixed(1) + 't' : a >= 1e9 ? (v / 1e9).toFixed(1) + 'b' : a >= 1e6 ? (v / 1e6).toFixed(1) + 'm' : a >= 1e4 ? (v / 1e3).toFixed(1) + 'k' : String(Math.round(v)); };
