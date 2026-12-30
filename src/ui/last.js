// Where this device played last: with the online heroes or with its own. Continue goes back there (front.js), so nobody who plays online is handed heroes they have not looked at for weeks.
const KEY = 'velscour2.last', get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
export function playedOn(online) { try { localStorage.setItem(KEY, online ? 'online' : 'here'); } catch { /* a private window: Continue means this device */ } }
/** returning: there are heroes on this device. Who has none here, and is remembered online, played online before this was written down. */
export const wasOnline = (returning) => { const v = get(KEY); return v ? v === 'online' : !returning && !!get('velscour2.device'); };
