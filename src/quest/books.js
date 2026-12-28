// The shelf: every book of quests (src/data/quests), fetched once, while the first area already runs. How a quest is written down: docs/QUESTS.md. A new book: a file there, and its name here.
export const SHELF = ['long', 'hollow', 'vale', 'forest', 'fen', 'sand', 'seas', 'deep', 'peaks', 'marches', 'phobos', 'sky', 'hell', 'castle'];
/** Q: every quest by id (in the order of the shelf); PEOPLE: whoever is met on the road; HALTS: who sits at which gate; TUESDAY: what the Hollow lets slip. */
export const BOOK = { Q: {}, PEOPLE: {}, HALTS: {}, TUESDAY: [], ready: false };
/** One book on to the shelf. Tests hand in their own. */
export function put(name, b) {
  for (const q of b.QUESTS || []) { q.book_ = name; BOOK.Q[q.id] = q; } Object.assign(BOOK.PEOPLE, b.PEOPLE || {}); for (const k in b.HALTS || {}) (BOOK.HALTS[k] ||= []).push(...b.HALTS[k]); if (b.TUESDAY) BOOK.TUESDAY.push(...b.TUESDAY);
}
let going = null;
export const fetchBooks = (list = SHELF) => (going ||= Promise.all(list.map((n) => import(`../data/quests/${n}.js`).then((b) => [n, b], (e) => { console.warn('a book is missing:', n, e.message); return null; }))).then((L) => { for (const q of L) if (q) put(...q); BOOK.ready = true; return BOOK; }));
