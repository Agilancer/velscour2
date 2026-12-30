// Which movement goes with which skill. Every hero has one of his own for each of his 36 skills and for his two signs, in his own file (src/anim/own/<class>.js: skills, signs); who has not been made anew yet gets one for each KIND of skill out of the plain floor under him (src/anim/ual/base.js: kinds).
// A skill's book (src/skills/<class>.js) says what is seen and heard, never how the body moves. No two skills of the game may move alike: tools/tests/unique.mjs looks.
import { HEROES } from '../anim/heroes.js';

/** The plain blow of every class is struck with the blows its own animator gave it (swing1 to swing3 in anim/own/<class>.js; the Paladin has seven), one after another. */
export const PLAIN = { paladin: 'Smite', ranger: 'Quick Shot', wizard: 'Fireball', necromancer: 'Bone Spear', barbarian: 'Bash', dragoon: 'Lance Jab', totem_master: 'Elemental Shock', death_knight: 'Frost Strike', arcane_sorcerer: 'Star Missiles', carrion_witch: 'Rot Bolt', bard: 'Plucked Note', slime_lord: 'Slime Ball', boomerang_knight: 'Cross Cut', lancer: 'Lance Thrust', dragon_knight: 'Dragon Fang Strike', gunner: 'Burst Fire', monk: 'Fist of Fury', rogue: 'Sinister Strike', ninja: 'Crescent Cut', vampire: 'Riposte' };
const made = {};
const alive = (c, k, L) => { if (!c?.ev?.length || c.hold || c.loop || c.strain !== undefined || c.home !== undefined) return c; const t = Math.max(c.ev.at(-1)[0], k.kind === 'leap' ? (c.ev.find((e) => e[1] === 'jump')?.[0] || .1) + (L?.air || .5) : 0); if (k.kind === 'beam' && c.dur - t > .5) c.strain = t + .08; return c; };
/** The clips of a skill, one or several that take turns: chosen in the hero's own file, or what everybody has for this kind of skill. */
export function gestureOf(cls, k, look) {
  const id = cls + ':' + k.id, H = HEROES[cls]; if (id in made) return made[id];
  if (PLAIN[cls] === k.name) { const L = [1, 2, 3, 4, 5, 6, 7].map((n) => H.clips['swing' + n]).filter(Boolean); if (L.length) return (made[id] = L); }
  const own = H.skills?.[k.name], w = own || H.kinds?.[k.kind] || H.clips.cast; return (made[id] = [w].flat().map((g) => alive(own ? g : { ...g }, k, look)));
}
/** The movement of a class's two signs, `signature` or `great` (the great stroke). */
export const signGesture = (cls, which) => HEROES[cls].signs?.[which] || null;
/** Every set of recordings a class needs, so that they are there before it fights. */
export function setsFor(cls) { const S = new Set(), H = HEROES[cls]; for (const g of [H.skills, H.kinds, H.signs].flatMap((o) => Object.values(o || {})).flat()) { for (const p of g?.parts || []) S.add(p.mo.replace('~', '').split('/')[0]); if (g?.cites) S.add(g.cites.replace('~', '').split('/')[0]); } return [...S]; }
