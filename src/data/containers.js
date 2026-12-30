// Every container has the same shape. The hero *is* the bag. Only the shared
// chest belongs to the roster, so a single roster write saves both ends.
const plans = {
  bag:      [40, 8, 10, 350],
  personal: [24, 12, 10, 500],
  shared:   [24, 12, 12, 900],
};
export const chest = () => ({ bag: [], goods: {}, expansions: 0 });
export const used = (box) => (box.bag?.length || 0) + Object.values(box.goods || {}).filter(n => n > 0).length;
export function capacity(box, kind = 'bag') {
  const [base, step, max] = plans[kind];
  return base + step * Math.max(0, Math.min(max, box.expansions || 0));
}
export function expansion(box, kind) {
  const [, add, max, price] = plans[kind], tier = box.expansions || 0;
  return tier >= max ? null : { add, cost: Math.round(price * 1.85 ** tier / 10) * 10 };
}
export function expand(hero, box, kind) {
  const next = expansion(box, kind);
  if (!next || !(hero.gold >= next.cost)) return false;
  hero.gold -= next.cost;
  box.expansions = (box.expansions || 0) + 1;
  return true;
}
export function fits(box, kind, id) {
  return !!(id && box.goods?.[id] > 0) || used(box) < capacity(box, kind);
}
// Check both ends before mutating either. A string identifies one reagent,
// an object identifies one exact gear piece, including locks and enchantments.
export function move(from, to, kind, item, amount) {
  if (!from || !to || from === to) return false;
  if (typeof item === 'string') {
    const n = from.goods?.[item], count = amount ?? n;
    if (!Number.isSafeInteger(count) || count < 1 || !(n >= count) || !fits(to, kind, item)) return false;
    const total = (to.goods?.[item] || 0) + count;
    if (!Number.isSafeInteger(total)) return false;
    (to.goods ||= {})[item] = total;
    if (n === count) delete from.goods[item];
    else from.goods[item] -= count;
  } else {
    const i = from.bag.indexOf(item);
    if (i < 0 || to.bag.includes(item) || !fits(to, kind)) return false;
    from.bag.splice(i, 1);
    delete item.over; // laid there by hand: Auto leaves it alone (hero.js, unload)
    to.bag.push(item);
  }
  return true;
}
