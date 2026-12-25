// Which book holds a class's skills. A book is only fetched when somebody plays the class. A look belongs to a skill by its name.
import { CLASS_SKILLS } from '../data/skills.js';
const LOOKS = new Map(), HAVE = ['paladin'], asked = {};
/** Fetch a class's looks: done before the class is dressed. */
export const openBook = (cls) => (asked[cls] ||= HAVE.includes(cls) ? import(`./${cls}.js`).then((m) => bind(cls, m.default)) : Promise.resolve());
export function bind(cls, book) { for (const k of CLASS_SKILLS[cls]) if (book[k.name]) LOOKS.set(k.id, book[k.name]); }
export const lookOf = (k) => LOOKS.get(k.id);
