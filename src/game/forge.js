// Recipes and previews are pure. Store the pattern and rank, never executable
// power text. Both the comparison sheet and combat read the same engraving.
import { makeItem, SLOTS } from '../data/items.js';
import { used, capacity } from '../data/containers.js';
import { has } from '../data/goods.js';

export const designs = {
  pyre: ['Funeral Pyre', 'coal', 'dmg', 'hit/4@1: burn 90', 'kill@2: spread, burst 180', 'crit@4: pull, burn 320'],
  winter: ['Winter Chapel', 'marrow', 'armorP', 'hit/4@1: chill', 'hurt@5: ward 12, shove', 'crit@4: freeze 1.5, amp'],
  brood: ['Widow’s Brood', 'ichor', 'lifeP', 'kill@5: raise 7', 'hit/5@2: poison 180, weaken', 'kill@3: spread, raise 12'],
  storm: ['Storm Choir', 'echo', 'area', 'cast/4@2: echo 55', 'crit@3: stun 1, mark', 'cast/3@3: echo 145, cool 1'],
  fever: ['Red Communion', 'ichor', 'critD', 'hit/4@1: bleed 105', 'kill@3: tear 8, burst 145', 'crit@4: bleed 360, heal 7'],
  reckoning: ['Last Judgment', 'coal', 'crit', 'crit@2: mark', 'cast/4@2: pull, amp', 'kill@4: smite 9, burst 340'],
  bastion: ['Buried Saint', 'marrow', 'res', 'hurt@4: ward 6', 'low@25: safe 2, heal 15', 'hurt@6: freeze 2, ward 18'],
  clock: ['Thirteenth Bell', 'echo', 'cdr', 'cast/5@2: mana 8', 'kill@3: cool 1', 'cast/4@3: again 100, echo 90'],
};
// Each pair needs two different worn pieces. The second rule opens only
// after paying for both final ranks. Extra copies never repeat a pair.
export const pairs = [
  ['pyre', 'winter', 'Black Sun', 'kill@6: pull, freeze 1.5', 'crit@5: burst 440'],
  ['brood', 'fever', 'Blood Orchard', 'kill@6: heal 6, mana 10', 'kill@5: tear 15, burst 320'],
  ['storm', 'clock', 'Stolen Hour', 'cast/6@6: cool 2', 'cast/5@5: echo 200, mana 15'],
  ['bastion', 'reckoning', 'Final Sanctuary', 'hurt@7: smite 12, ward 10', 'low@24: safe 3, burst 500'],
];
export function paired(pattern) {
  const [a, b, name, first, last] = pairs.find(([a, b]) => a === pattern || b === pattern);
  return { name, partner: designs[pattern === a ? b : a][0], first, last };
}
// Rank, required level and costs. The last three ranks demand the late
// guardians. Only the last two require a visit to the Throne Above.
export const tiers = [
  [1, { iron: 5 }], [5, { iron: 12, spark: 2 }], [10, { iron: 24, spark: 6, mark: 2 }],
  [16, { iron: 48, spark: 12, mark: 5, stone: 4 }],
  [25, { iron: 85, spark: 23, mark: 10, stone: 10, bell: 4 }],
  [40, { iron: 140, spark: 40, mark: 18, bell: 14 }],
  [55, { iron: 220, spark: 64, mark: 30, bell: 24, heart: 10 }],
  [70, { iron: 360, spark: 100, mark: 48, heart: 30, frost: 24 }],
  [85, { iron: 580, spark: 180, mark: 80, heart: 60, frost: 50, crown: 20 }],
  [100, { iron: 1000, spark: 320, mark: 140, heart: 120, frost: 100, crown: 80 }],
];
export function engraving(item) {
  const { pattern, rank } = item?.forge || {};
  if (!Object.hasOwn(designs, pattern) || !Number.isInteger(rank) || rank < 1 || rank > tiers.length) return null;
  const [name, , stat, first, second, last] = designs[pattern];
  const value = rank * (stat === 'crit' || stat === 'res' ? 7 : stat === 'critD' ? 30 : 15) / 10;
  const effects = [stat + '+' + value];
  if (rank >= 3 && !(rank === 10 && pattern === 'brood')) effects.push(first);
  if (rank >= 6) effects.push(second);
  if (rank >= 8) effects.push('more.dmg+' + (rank - 7) * 3);
  if (rank === 10) effects.push(last);
  return { name, rank, text: effects.join('; ') };
}
// Identical patterns stack their attributes but only the strongest copy
// grants triggered abilities. This bounds spell echoes and corpse spawns.
export function enchantments(gear) {
  const powers = [], best = new Map();
  for (const key of SLOTS) {
    const item = gear[key], rune = engraving(item);
    if (!rune) continue;
    const parts = rune.text.split('; '), trigger = parts.filter(p => p.includes(':'));
    powers.push([rune.name, parts.filter(p => !p.includes(':')).join('; '), 'forge']);
    if (trigger.length && (best.get(rune.name)?.rank || 0) < rune.rank)
      best.set(rune.name, { rank: rune.rank, text: trigger.join('; ') });
  }
  for (const [name, q] of best) powers.push([name, q.text, 'forge']);
  for (const [a, b, name, first, last] of pairs) {
    const rank = Math.min(best.get(designs[a][0])?.rank || 0, best.get(designs[b][0])?.rank || 0);
    if (rank >= 6) powers.push([name, rank === 10 ? first + '; ' + last : first, 'pair']);
  }
  return powers;
}
export function reclaim(items) {
  const cost = { iron: 0 };
  for (const it of items) {
    const iron = 2 + it.q * 2 + Math.floor(it.lvl / 8) + (it.up || 0);
    cost.iron += it.smithed ? Math.min(iron, 4 * it.q) : iron;
    if (it.q >= 2) cost.spark = (cost.spark || 0) + it.q - 1 + (it.smithed ? 0 : Math.floor(it.lvl / 30));
  }
  return cost;
}
export function breakDown(s, items, preview = false) {
  if (!items.length || new Set(items).size !== items.length ||
      items.some(it => !s.bag.includes(it) || it.kept || s.gear[it.slot] === it)) return false;
  const yieldOf = reclaim(items);
  if (used(s) - items.length + Object.keys(yieldOf).filter(id => !has(s, id)).length > capacity(s)) return false;
  if (!preview) {
    for (const it of items) s.bag.splice(s.bag.indexOf(it), 1);
    for (const [id, n] of Object.entries(yieldOf)) (s.goods ||= {})[id] = has(s, id) + n;
  }
  return yieldOf;
}
// Forge a new class-appropriate piece at a chosen quality, or engrave
// any non-starter piece in place. Changing the pattern keeps its rank
// and costs the full recipe for that rank.
export function recipe(s, target, pattern, quality) {
  if (!Object.hasOwn(designs, pattern)) return null;
  const create = typeof target === 'string';
  if (create ? !SLOTS.includes(target) || !Number.isInteger(quality) || quality < 1 || quality > 6
    : !target || target.id <= 9 || !(s.gear[target.slot] === target || s.bag.includes(target))) return null;
  const old = create ? null : engraving(target);
  const change = old && pattern !== target.forge.pattern;
  const rank = create ? [0, 1, 2, 3, 5, 7, 10][quality] : (old?.rank || 0) + (change ? 0 : 1);
  if (rank > tiers.length) return null;
  const [level, need] = tiers[rank - 1], cost = {};
  for (const [key, n] of Object.entries(need)) cost[key === 'mark' ? designs[pattern][1] : key] = n * (create ? 2 : 1);
  const fits = !create || used(s) - Object.keys(cost).filter(id => has(s, id) === cost[id]).length < capacity(s);
  const missing = Object.keys(cost).some(id => has(s, id) < cost[id]);
  const reason = s.lvl < level ? 'Requires level ' + level : missing ? 'Gather the missing materials' : !fits ? 'Free one bag slot' : '';
  const forge = { pattern, rank };
  return { cost, level, reason, forge, power: engraving({ forge }), create, change };
}
export function craft(s, target, pattern, quality, rng) {
  const plan = recipe(s, target, pattern, quality);
  if (!plan || plan.reason) return null;
  const it = plan.create ? makeItem(rng, { cls: s.cls, lvl: s.lvl, slot: target, rarity: quality }) : target;
  for (const [id, n] of Object.entries(plan.cost)) {
    s.goods[id] -= n;
    if (!s.goods[id]) delete s.goods[id];
  }
  it.forge = plan.forge;
  it.kept = true;
  if (plan.create) { it.smithed = true; s.bag.push(it); }
  return it;
}
