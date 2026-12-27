// Only some lands, for the tests that go through all of them: LANDS=black_wood,charcoal_camp node tools/tests/walls.mjs 3        (kits, as in src/lands/bring.js). Without LANDS: every one, as ever.
// Whoever has only built a land need not wait for two hundred others; whoever has touched the engine (src/world, src/lands/quick*) must test them all.
export function some(KITS) { const L = process.env.LANDS?.split(',').filter(Boolean); if (!L) return KITS; const no = L.filter((k) => !KITS[k]); if (no.length) console.log(`no ground of its own: ${no.join(' ')}`); for (const k of Object.keys(KITS)) if (!L.includes(k)) delete KITS[k]; return KITS; }
export const few = () => !!process.env.LANDS;
