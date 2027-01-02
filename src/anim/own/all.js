// What each class does that nobody else does: its own stance, walk, blows, guard, hurt and fall, its 36 skills and two signs. One file per class; heroes.js puts them together. Whoever is not here has not been made anew yet and stands on ../ual/base.js.
import barbarian from './barbarian.js'; import paladin from './paladin.js';
import gunner from './gunner.js'; import lancer from './lancer.js'; import dragoon from './dragoon.js'; import dragon_knight from './dragon_knight.js'; import death_knight from './death_knight.js'; import rogue from './rogue.js'; import ninja from './ninja.js'; import wizard from './wizard.js'; import slime_lord from './slime_lord.js';
export const OWN = { barbarian, paladin, lancer, dragoon, dragon_knight, death_knight, rogue, wizard, gunner, slime_lord, ninja };
