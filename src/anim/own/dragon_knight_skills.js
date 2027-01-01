// The Dragon Knight: her four books of skills and her two signs, brought together.
import { flame } from './dragon_knight_flame.js'; import { scale } from './dragon_knight_scale.js'; import { draconic } from './dragon_knight_draconic.js'; import { signs, wyrmfire } from './dragon_knight_wyrmfire.js';

export const skills = { ...flame, ...scale, ...draconic, ...wyrmfire };
export { signs };
