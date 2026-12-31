// The Lancer: his skills and two signs, in four books: lancer_lance.js, lancer_bulwark.js, lancer_order.js, lancer_radiant.js. What they are made with: lancer_base.js.
import { lance } from './lancer_lance.js'; import { bulwark } from './lancer_bulwark.js'; import { order, signs } from './lancer_order.js'; import { radiant } from './lancer_radiant.js';
export const skills = { ...lance, ...bulwark, ...order, ...radiant }; export { signs };
