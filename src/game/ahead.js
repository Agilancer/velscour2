// The next place is fetched while the hero still gathers what the guardian dropped: its floors, its walls' brick, its guardian and its enemies, two at a time and behind everything else. They land in the browser's own store and nowhere else: nothing is unpacked, the card holds no more than before, and going on finds them there.
// Not for whoever asked to save data or sits on a slow line, and at an end as soon as the hero travels.
import { PLACES, onward } from '../data/places.js'; import { FOES } from '../data/foes.js'; import { bring } from '../lands/bring.js'; import { KITS } from '../world/kits.js'; import { propsOf } from './strikes.js';
const had = new Set(), AT_ONCE = 2;
/** What a place will ask for first: pictures of its floor, models of whoever lives there. */
export async function wants(id, base = '') {
  const P = PLACES[id]; if (!P || P.town) return []; await bring(P.kit); const K = KITS[P.kit]; if (!K) return [];
  const folk = [...new Set([P.guardian, ...(K.packs || []).flatMap((p) => p.of.map((o) => o[0]))])].filter((k) => FOES[k]), props = folk.flatMap((k) => propsOf(FOES[k]));
  return [...[...new Set([...(K.floors || []), K.brick])].filter(Boolean).flatMap((k) => [`${base}assets/tex/${k}_c.webp`, `${base}assets/tex/${k}_n.webp`]), ...[...new Set([...folk, ...props])].map((n) => `${base}assets/models/${n}.glb`)];
}
export async function ahead(G, id = onward(G.place.id)) {
  const C = globalThis.navigator?.connection; if (C?.saveData || /2g|3g/.test(C?.effectiveType || '') || had.has(id)) return 0;
  const B = G.build, L = (await wants(id, G.base)).filter((u) => !had.has(u)); let n = 0; const stays = () => G.build === B && !G.gone;
  const one = async () => { while (L.length && stays()) { const u = L.shift(); had.add(u); try { const r = await fetch(u, { priority: 'low' }); if (r.ok) { await r.arrayBuffer(); n++; } else had.delete(u); } catch { had.delete(u); } } };
  await Promise.all(Array.from({ length: AT_ONCE }, one)); if (!L.length) had.add(id); return n;
}
