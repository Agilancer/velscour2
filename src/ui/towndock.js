// What one does in a town, four buttons in the place of the six skills, which nobody needs there: sell what is no good, the smith, the chests, and out of the door.
// The people in the street still do all of it, and more; this is for a thumb in a hurry.
import { junk, sell } from '../game/trade.js';
const g = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`, FOUR = [
  ['sell', 'Sell', '<circle cx="9" cy="9" r="5.500"/><path d="M14.200 7.200A5.500 5.500 0 1 1 9 17.500M9 6.500v5"/>'], ['forge', 'Smith', '<path d="M3 9h13c0 4-3 5-5 5v3h3v3H6v-3h2v-3c-3 0-5-2-5-5zM16 9h5M13 3l4 3"/>'],
  ['stash', 'Stash', '<path d="M4 11c0-4 2-6 4-6h8c2 0 4 2 4 6v8H4zM4 11h16M10 11v3h4v-3"/>'], ['door', 'Onward', '<path d="M6 21V8a6 6 0 0 1 12 0v13M3 21h18M14.500 13v2"/>']];
export const TownDock = {
  townInit() {
    const d = this.tdock = document.createElement('div'); d.className = 'tdock'; d.hidden = true; d.innerHTML = FOUR.map(([k, n, p]) => `<button data-t="${k}">${g(p)}<span>${n}</span></button>`).join(''); this.root.querySelector('.mid').prepend(d);
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b && this.G?.town && !this.G.conversation) this['town_' + b.dataset.t](); });
  },
  /** Called with every picture: in a town it stands there, and what it says about the bag is true. */
  townFrame() {
    const G = this.G, on = !!G.place?.town && !!G.town; if (this.tdock.hidden === on) { this.tdock.hidden = !on; this.root.classList.toggle('intown', on); this.iron = null; } if (!on) return;
    const now = performance.now(); if (now < (this.townAt || 0)) return; this.townAt = now + 500; const s = G.hero.save, n = this.undo ? 0 : this.trash().length, b = this.tdock.firstChild; this.text(b.lastChild, this.undo ? 'Undo' : n ? `Sell ${n}` : 'Sell'); b.disabled = !n && !this.undo; this.tdock.querySelector('[data-t=forge]').disabled = !G.town.by.npc_upgrade;
  },
  trash() { const h = this.G.hero; return junk(h.save, (it) => h.better(it)); },
  town_sell() {
    const h = this.G.hero, s = h.save; clearTimeout(this.undoT); this.townAt = 0;
    if (this.undo) { const { L, n, of } = this.undo; this.undo = null; if (of === s && s.gold >= n) { s.gold -= n; s.bag.push(...L); this.app.audio.play('ui', .8); this.note('Taken back', `${L.length} ${L.length === 1 ? 'thing' : 'things'}, still warm`, 'catch'); this.app.keep(); this.dirty(); } return; }
    const L = this.trash(), was = s.gold; if (!L.length) return; sell(s, L); const n = s.gold - was; this.undo = { L, n, of: s }; this.undoT = setTimeout(() => { this.undo = null; }, 6000); this.app.audio.play('sell', .9); this.note(`${n.toLocaleString('en')} gold`, `for ${L.length} ${L.length === 1 ? 'thing' : 'things'}`, 'catch'); this.app.keep(); this.dirty();
  },
  /** The smith's own counter: crafting is his and Homunculus's, and nobody else's. Whoever has not been dressed yet stands too far off to talk to: the hero walks there. */
  town_forge() { const T = this.G.town, p = T.by.npc_upgrade; if (!p) return; if (p.body) T.open(p); else T.goTo = p; },
  town_stash() { this.open('bag'); this.pack.work.open('chests'); },
  /** The same door as the portal at the end of the street: the map asks where to. */
  town_door() { this.open('map'); },
};
