// What the crafts of Herrington Hollow are fed with, and what is in the things that break. Numbers and words only.
//   save.goods = { nails: 12, wax: 3 }: how many of each. A bag that wants to show them: `pouch(s)` gives [{ id, n, name, line, use, css, icon }], the icon as the inside of an <svg viewBox="0 0 24 24">.
//   needs(kind) says what a craft takes, `enough` whether it is there, `spend` takes it. The crafts themselves: game/trade.js (raise, bend, join, set).
import { fits, chest } from './containers.js';
import { REAGENTS } from './reagents.js';
import { BRITTLE } from './brittle.js';

const G = (id, name, css, line, use, icon) => ({ id, name, css, line, use, icon });
export const GOODS = Object.fromEntries([
  G('nails', 'Coffin nails', '#c9b9a0', 'Bent, and used before.', 'With a resin, Homunculus strikes for half the gold.', '<path d="M4 5.5 7 3l2 2.2-1.2 1L17 18.6l.6 2.9-2.6-1.4L5.6 7.8 5 8.3zM15 3.4l3.4-.6.6 2.6-1.2.2-1.6 9.2-1 2-.6-2.2 1.6-9-1.1.1z"/>'),
  G('resin', 'Hangman\'s resin', '#e09a3e', 'From the tree, or from what hung on it.', 'With three nails, Homunculus strikes for half the gold.', '<path d="M12 2c3.4 5.2 6.6 8.4 6.6 12.6A6.5 6.5 0 0 1 12 21.4a6.5 6.5 0 0 1-6.6-6.8C5.4 10.4 8.6 7.2 12 2zm-3 12.2c0 2.2 1.2 3.8 3 4.3-.9-1.2-1.3-2.6-1.2-4.7z"/>'),
  G('hair', 'Saint\'s hair', '#e6d9a4', 'There is more of it than there was of her.', 'With a wax, Lily Belle offers only from the better half.', '<path d="M7 3c5 1 1.5 6 4.5 8.5S18 15 16 21c-.5-3.5-2.5-4.5-5.5-6S6.5 8.5 7 3zm5-1c4 2 1 5.5 3.5 8S20 15 18.6 20c-.2-3.5-1.6-5-4-7S11.5 6.5 12 2zM5 8c0 5 2.5 6.5 5 8.5S13 20 12.6 22C11 19.5 9 19 7 17s-3-5-2-9z"/>'),
  G('wax', 'Grave wax', '#efe3c0', 'It was never tallow.', 'Lily Belle and Zafir seal their work with it.', '<path d="M8 9.5C8 8 10 7.4 12 7.4s4 .6 4 2.1V19c2 .3 3.4 1 3.4 1.7 0 .9-3.3 1.6-7.4 1.6S4.6 21.6 4.6 20.7C4.6 20 6 19.3 8 19v-3.4c1.2.8 1.4-1.6 1.4-3zM12 1.6c1.3 1.6 1.7 2.5 1.7 3.3a1.7 1.7 0 0 1-3.4 0c0-.8.4-1.7 1.7-3.3z"/>'),
  G('dust', 'Bone dust', '#ddd3bd', 'Somebody, finely ground.', 'With a wax, Zafir joins three shards and asks for no gold.', '<path d="M9 3h6l-1.2 3.2C18 8.4 20 12 20 15.5c0 4-3.2 6-8 6s-8-2-8-6c0-3.5 2-7.1 6.2-9.3zm3 7.4a2.7 2.7 0 0 0-2.7 2.7c0 1 .5 1.7 1.2 2.2v1.6h3v-1.6c.7-.5 1.2-1.2 1.2-2.2A2.7 2.7 0 0 0 12 10.4z"/>'),
  G('glass', 'Black glass', '#8fa3c4', 'It shows the room, and one more person.', 'For two, Jamie sets a shard and asks for no gold.', '<path d="M11.5 2 16 9l-2.4 11L9 22 7 11zM18 6l2.5 6.5L17.5 19l-1-1.2 1.5-8.3zM5.5 9l.5 3 1.3 8.5L3.5 16z"/>'),
].map((g) => [g.id, g]));
for (const [id, g] of Object.entries(REAGENTS)) GOODS[id] = { id, ...g };
export const GOOD_IDS = Object.keys(GOODS), MOST = Number.MAX_SAFE_INTEGER;
/** What each craft takes instead of gold, or on top of it. */
export const RECIPE = { raise: { nails: 3, resin: 1 }, bend: { hair: 2, wax: 1 }, join: { dust: 3, wax: 1 }, set: { glass: 2 } };
export const has = (s, id) => s.goods?.[id] || 0;
export function gain(s, id, n = 1, kind = 'bag') {
  if (!Object.hasOwn(GOODS, id) || !Number.isSafeInteger(n) || n <= 0 ||
      !fits(s, kind, id) || has(s, id) > MOST - n) return 0;
  return (s.goods ||= {})[id] = has(s, id) + n;
}
// A full bag can still receive an existing stack. New kinds go to the personal chest.
export function gather(s, id, n) {
  if (gain(s, id, n)) return 'bag';
  if (gain(s.personal ||= chest(), id, n, 'personal')) return 'personal';
  return null;
}
export const needs = (craft) => RECIPE[craft], enough = (s, craft) => Object.entries(RECIPE[craft]).every(([id, n]) => has(s, id) >= n);
export function spend(s, craft) { if (!enough(s, craft)) return false; for (const [id, n] of Object.entries(RECIPE[craft])) { s.goods[id] -= n; if (s.goods[id] <= 0) delete s.goods[id]; } return true; }
/** How often what is there would do. */
export const times = (s, craft) => Math.min(...Object.entries(RECIPE[craft]).map(([id, n]) => Math.floor(has(s, id) / n)));
/** "3 coffin nails and a hangman's resin" */
export const says = (craft) => Object.entries(RECIPE[craft]).map(([id, n]) => `${n} ${GOODS[id].name.toLowerCase()}`).join(', ');
/** Everything that is there, for whoever wants to show it. */
export const pouch = (s) => GOOD_IDS.filter((id) => has(s, id)).map((id) => ({ ...GOODS[id], n: has(s, id) }));

// ------------------------------------------------------------------------------------------- what is in a thing that breaks
/** What a craftsman finds in each matter: [good, weight]. */
const INSIDE = { wood: [['nails', 5], ['resin', 4]], clay: [['dust', 3], ['wax', 2], ['glass', 2], ['hair', 1]], glass: [['glass', 1]], stone: [['hair', 3], ['dust', 3], ['glass', 2]], bone: [['dust', 1]], iron: [['nails', 1]], wax: [['wax', 1]], straw: [['resin', 2], ['nails', 2], ['hair', 2]], paper: [['wax', 3], ['hair', 2]], flesh: [['resin', 1]], ice: [['glass', 1]], fungus: [['resin', 1]] };
/** How often: a little gold, a flask, something for a craft, a shard for a wound, something to wear (one in six of those is a good one), something alive. */
export const RATE = { gold: .30, flask: .018, goods: .20, gem: 1 / 90, gear: 1 / 60, good: 1 / 6, life: .10 };
/** One roll. r: math.js's rng. find: what the hero is worth to fortune, in percent; it moves the things to wear and the shards, by half of what it says. */
export function spoils(name, r, { find = 0 } = {}) {
  const [m, , rad, h, o] = BRITTLE[name], [kg, kw, ks] = o.rich || [1, 1, 1], luck = 1 + find / 200, size = Math.min(1.5, .75 + rad * h * .35), out = {}; if (r() < RATE.gold * Math.min(1.8, kg) * size) out.gold = 2 + Math.round(2 * Math.min(4, kg) * size); if (r() < RATE.flask) out.flask = 1;
  if (r() < RATE.goods * size) { const id = o.goods && r() < .6 ? o.goods : r.weighted(INSIDE[m], (q) => q[1])[0]; out.goods = [[id, r() < .3 ? 2 : 1]]; } if (r() < RATE.gem * ks * luck) out.gem = r() < .12 ? 2 : 1; if (r() < RATE.gear * kw * luck * size) out.gear = { min: r() < RATE.good ? 3 : 1 }; if (o.fill && r() < RATE.life * 1.6) out.life = r.pick(o.fill); return out;
}
