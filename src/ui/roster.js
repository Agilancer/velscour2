// Keep the original class keys and "last" for old games and direct class links.
// Further heroes of that class get their own keys. A preview never reserves one.
import { used } from '../data/containers.js';
import { ORDER } from '../data/classes.js';

const KEY = 'velscour2.1';
export class Roster {
  constructor(remote) {
    if (remote) { this.data=remote; return; }
    this.data = { last: 'paladin', heroes: {}, opts: {} };
    try {
      this.raw = localStorage.getItem(KEY);
      if (this.raw === null) return;
      const data = JSON.parse(this.raw);
      if (!data?.heroes || typeof data.heroes !== 'object' || Array.isArray(data.heroes)) throw Error();
      this.data = data;
    } catch { this.error = 'Cannot read saved heroes. Saving is off to protect them.'; }
  }
  list() {
    const { heroes, last, lastSlot } = this.data;
    const recent = lastSlot || last;
    return Object.keys(heroes).filter(id => ORDER.includes(heroes[id]?.cls))
      .sort((a, b) => (b === recent) - (a === recent) || (heroes[b].savedAt || 0) - (heroes[a].savedAt || 0));
  }
  valid(id) {
    const s = this.data.heroes[id];
    return s?.gear && s.ranks && Array.isArray(s.bag) && Array.isArray(s.slots) && s.lvl >= 1;
  }
  free(cls) {
    let id = cls, n = 1;
    while (Object.hasOwn(this.data.heroes, id)) id = cls + '.' + (++n);
    return id;
  }
  record(id, save) {
    save.savedAt = Date.now();
    this.data.heroes[id] = save;
    this.data.lastSlot = id;
    this.data.last = save.cls;
  }
  write() {
    if (this.error) return false;
    try {
      if (localStorage.getItem(KEY) !== this.raw) {
        this.error = 'Another window changed your heroes. Reload before playing to save again.';
        return false;
      }
      const next = JSON.stringify(this.data);
      localStorage.setItem(KEY, next);
      this.raw = next;
      return true;
    } catch {
      this.error = 'Cannot save on this device. New progress will be lost on reload.';
      return false;
    }
  }
}

// Add copies in one localStorage write. The live roster stays intact if storage is full or another tab wrote first.
export function restore(roster, heroes) {
  if (roster.error) throw Error(roster.error);
  const next = new Roster();
  if (next.error || next.raw !== roster.raw) throw Error('Your roster changed. Reload before restoring.');
  // An import never replaces another roster's belongings.
  const keepShared = !!(heroes.shared && next.data.shared && used(next.data.shared));
  if (heroes.shared && !keepShared) {
    next.data.shared = { ...heroes.shared, expansions: Math.max(heroes.shared.expansions, next.data.shared?.expansions || 0) };
  }
  for (const h of heroes.slice().reverse()) next.record(next.free(h.cls),h);
  if (!next.write()) throw Error(next.error);
  Object.assign(roster.data,next.data);
  roster.raw=next.raw;
  return { keepShared };
}
