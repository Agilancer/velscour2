// What a skill can be turned into: one at a time, chosen on its card (ui/hud.js), kept in save.mods. The skill stays the same skill, with the same rank, the same nails and the same relics;
// only what it leaves behind is another. A line: {id, name, lvl: from which level of the hero, el: the colour of its name, say: what the card says, m: what is laid over the skill's own mods}.
// What it does: game/hammers.js. What it looks like: the skill's own look, which asks s.k.mod. The plain blows of the other nineteen: data/turns.js and game/turns.js.
/** Shares of one hammer, and seconds. The card and the storm read the same numbers. */
export const HAMMER = { fire: .4, burns: 2.6, bolt: .9, burst: .8, blast: .7 };
const pc = (v) => Math.round(v * 100) + '%';
import { TURNS, PLAIN } from './turns.js';
export const MODS = {
  'paladin.0.1': [
    { id: 'fire', name: 'Burnt Offering', lvl: 3, el: 'fire', say: `The floor burns ${HAMMER.burns} s where hammers pass: ${pc(HAMMER.fire)} of a hammer, twice a second.`, m: {} },
    { id: 'bolt', name: 'Called Home', lvl: 6, el: 'light', say: `Lightning runs from the hammers into you: ${pc(HAMMER.bolt)} of a hammer to all in its way.`, m: {} },
    { id: 'ice', name: 'Cold Iron', lvl: 10, el: 'cold', say: `They slow, sometimes freeze, and burst at the end for ${pc(HAMMER.burst)} of a hammer.`, m: {} },
    { id: 'big', name: 'One Great Sorrow', lvl: 14, el: 'phys', say: `One hammer, not three. It hits far harder, and all near the blow take ${pc(HAMMER.blast)} of it.`, m: { n: 1, mul: 2.5 } },
    { id: 'walk', name: 'Walking Bells', lvl: 18, el: 'holy', say: 'The hammers go where you go. They stay closer, last longer and hit a little softer.', m: { dur: 3.4, reach: 3.9, mul: .85 } },
  ],
};
for (const cls in TURNS) MODS[PLAIN(cls)] = TURNS[cls];
const open = (id, lvl) => (MODS[id] || []).filter((q) => q.lvl <= lvl);
/** Which one is in use: the one chosen; before anybody has chosen, the lightning, or the fire until there is lightning; '' chosen: none. */
export function modOf(id, picked, lvl) {
  const L = open(id, lvl), want = picked?.[id]; if (!L.length || want === '') return null;
  return L.find((q) => q.id === want) || L.find((q) => q.id === 'bolt') || L[0];
}
/** The skill, turned. The same id, so everything that knows it knows it still. */
export const turned = (k, mod) => (mod ? { ...k, mod, m: { ...k.m, ...mod.m } } : k);
