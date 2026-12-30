// The Paladin: his 36 skills and two signs, in four books: paladin_shield.js, paladin_blade.js, paladin_dawn.js, paladin_light.js. What they are made with: paladin_base.js.
import { shield } from './paladin_shield.js'; import { blade } from './paladin_blade.js'; import { dawn } from './paladin_dawn.js'; import { light, signs } from './paladin_light.js';
export const skills = { ...shield, ...blade, ...dawn, ...light }; export { signs };
