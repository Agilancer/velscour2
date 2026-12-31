// The company of twenty. Numbers are the first game's, but for the Barbarian's life (110 there: the first page says that nobody has more, and he fell more often than anybody); `lore` is what the class screen says.
import { VAMPIRE_TREES } from './vampire.js';
import { TREE4_NAMES } from './skilltrees4.js';
const C = (name, title, el, life, mana, str, dex, int, col, lore, trees) => ({ name, title, el, life, mana, str, dex, int, col, lore, trees });
export const CLASSES = {
  paladin: C('Paladin', 'Of the Burnt Vow', 'holy', 95, 40, 26, 16, 16, '#ffd98a', 'He swore to bring light to the temples below. The light came. So did everything that hates it.', ['Holy Wrath', 'Bulwark', 'Crusade']),
  ranger: C('Ranger', 'Of the Long Dark', 'phys', 92, 45, 18, 28, 14, '#9ad06a', 'She has never missed. She has only ever been early.', ['Marksmanship', 'The Wilds', 'Traps & Tricks']),
  wizard: C('Wizard', 'Cartographer of Fire', 'fire', 86, 70, 12, 16, 30, '#ff9a4a', 'He is mapping the abyss by setting it alight, one room at a time.', ['Fire', 'Frost', 'Storm']),
  necromancer: C('Necromancer', 'Archivist of the Dead', 'shadow', 88, 66, 14, 14, 30, '#9be2b0', 'Nobody is lost. They are only filed under his name.', ['Bone & Blood', 'Summoning', 'Curses & Plague', 'Skeletal Legion']),
  barbarian: C('Barbarian', 'Born in the Pit', 'phys', 130, 30, 32, 16, 8, '#ff7a5a', 'He was told the gods are deep below. He intends to complain in person.', ['Rage', 'Warcries', 'Earthshaker']),
  dragoon: C('Dragoon', 'The Falling Star', 'fire', 88, 42, 24, 22, 12, '#ffa05a', 'What goes up comes down spear first.', ['Lancework', 'Sky Dive', 'Wyrmblood', 'Spearstorm']),
  totem_master: C('Totem Master', 'Carver of Storms', 'light', 92, 60, 16, 16, 26, '#7ad8d0', 'He plants old faces in new soil, and the old faces remember.', ['Totems', 'Ancestors', 'Earth & Storm']),
  death_knight: C('Death Knight', 'The Honour Guard', 'cold', 98, 44, 28, 14, 18, '#8fd0ff', 'He died at his post. He saw no reason to leave it.', ['Frost', 'Unholy', 'Blood']),
  arcane_sorcerer: C('Arcane Sorcerer', 'Keeper of the Orrery', 'arcane', 86, 74, 10, 18, 30, '#e08cff', 'The stars are very far away, unless you ask them politely.', ['Starfire', 'Celestial Bodies', 'Gravity']),
  carrion_witch: C('Carrion Witch', 'The Crow-Wife', 'poison', 88, 66, 12, 18, 28, '#b4e06a', 'The crows ate her sorrows first. Then they brought her more.', ['Plague', 'Murder of Crows', 'Hexes']),
  bard: C('Bard', 'The Tragedian', 'arcane', 90, 58, 14, 24, 22, '#ffb0d8', 'Every song he knows ends the same way. The audience never complains twice.', ['Songs', 'Sonic Arts', 'Trickery']),
  slime_lord: C('Slime Lord', 'The Runaway Experiment', 'acid', 105, 48, 22, 14, 20, '#6ac8ff', 'It escaped its jar, put on a dead man\'s coat, and found that it liked having hands.', ['Ooze', 'Spawn', 'Mutation']),
  boomerang_knight: C('Boomerang Knight', 'The Falconer', 'phys', 92, 44, 20, 28, 12, '#7ae0d0', 'Everything comes back. Most of it comes back sharp.', ['Throwing', 'Bladesmanship', 'Gale Knight']),
  lancer: C('Lancer', 'Warden of the Gate', 'light', 105, 40, 28, 18, 14, '#ffe08a', 'The gate fell. The warden is still holding it.', ['Energy Lance', 'Bulwark', 'Knight Order']),
  dragon_knight: C('Dragon Knight', 'The Scalesmith', 'fire', 92, 44, 26, 18, 14, '#ff6a4a', 'She made armour from a dragon. The dragon has opinions about it.', ['Flame', 'Scale', 'Draconic']),
  gunner: C('Gunner', 'The Powder Master', 'fire', 92, 46, 16, 28, 16, '#ffb05a', 'Prayers are slow. Powder is not.', ['Firearms', 'Explosives', 'Engineering']),
  monk: C('Monk', 'The Mendicant', 'holy', 86, 50, 20, 26, 16, '#ffc86a', 'He owns a robe, a staff, and your undivided attention.', ['Martial Arts', 'Spirit & Mantras', 'Dragon & Tiger']),
  rogue: C('Rogue', 'The Nightblade', 'blood', 92, 44, 18, 30, 12, '#ff7a90', 'You will not see her. You will notice, briefly, that you have been seen.', ['Assassination', 'Subtlety', 'Knives']),
  ninja: C('Ninja', 'The Empty Sleeve', 'shadow', 92, 48, 18, 30, 14, '#b08cff', 'One cut, one breath, one fewer.', ['Way of the Blade', 'Shadow Arts', 'Tools of War']),
  vampire: C('Vampire', 'The Last Communicant', 'blood', 88, 52, 20, 24, 20, '#ff4a58', 'His church drank from the wrong cup. He is the only one still thirsty.', VAMPIRE_TREES),
};
/** How each of them fights, for somebody who is choosing for the first time. */
const FIGHTS = { paladin: 'Close, steady, hard to kill', ranger: 'From afar, quick, never where the blow lands', wizard: 'From afar, a great deal at once, easily broken', necromancer: 'From behind the dead who fight for him', barbarian: 'Close, loud, and nobody has more life', dragoon: 'Leaps in, strikes, and leaps again', totem_master: 'Plants totems and lets them do it', death_knight: 'Close, cold, slow to fall', arcane_sorcerer: 'From afar, with the sky, easily broken', carrion_witch: 'From afar, with curses and crows', bard: 'From a few steps off, with songs that cut', slime_lord: 'Close, wet, thick to get through', boomerang_knight: 'From afar, with blades that come back', lancer: 'At a run, in a line, hard to stop', dragon_knight: 'Close, and all of it burns', gunner: 'From afar, fast, loud', monk: 'Close, with quick hands and light feet', rogue: 'Close, fast, and gone again', ninja: 'Close, sudden, many small cuts', vampire: 'Close, and drinks what he spills' }; for (const k in FIGHTS) CLASSES[k].fights = FIGHTS[k];
for (const k in CLASSES) if (CLASSES[k].trees.length < 4) CLASSES[k].trees.push(TREE4_NAMES[k] || 'Ascendant');
export const ORDER = Object.keys(CLASSES);
