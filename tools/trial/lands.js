// One land of every kind of country in src/lands/quick/kinds.js, out of models that are there already: to try the ground plans, never to be played. The game does not load this; the tools do, with TRIAL=1:
//   TRIAL=1 node tools/tests/walls.mjs    TRIAL=1 node tools/tests/walk.js area=trial_fleet class=monk    TRIAL=1 node tools/review/rooms.js out.jpg trial_siege
import { kit, mood } from '../../src/lands/quickkit.js';
import { rule } from '../../src/lands/quick.js';
const land = (k, m, more = {}) => ({ kit: k, mood: m, foes: {}, who: {}, die: {}, is: {}, falls: {}, own: {}, beasts: {}, deeds: () => ({}), voices: () => ({}), air: {}, brittle: {}, litter: 't_crate:3 t_barrel:3 t_clay_jar:2 h_sacks', ...more });
const MEN = 'hymn_husk 4-6; hymn_husk 2-3 + bell_acolyte 1; mourner 2-3; black_tongue 2-3; cantilever_hand 1 + hymn_husk 2-3', LAMPS = { stand: 't_brazier', wall: 't_wall_torch', floor: 't_candle_floor', as: 'FIRE' };
export const LANDS = {
  trial_fleet: land(kit({
    name: 'trial_fleet', country: 'fleet', under: 'sea', plan: { ships: 6, hulks: 3, boats: 1 }, floors: 'planks dirt iron', across: [3, 3.4, 3.4], bright: 1.9, inlay: 'none', earth: 'patches .5', water: .3, lamps: LAMPS, small: 't_crate:2 t_barrel:3 h_sacks', first: ['gate', {}], last: ['arena', { of: 'p_portwinch' }],
    rooms: { guns: ['line', { of: 'h_barrel_swords' }], cargo: ['store', { of: 'h_crates_town' }], winch: ['corner', { end: 'p_portwinch', of: 't_barrel' }], mess: ['camp', { of: 'h_crates_town' }], bones: ['heap', { end: 'p_whalebone', of: 't_crate' }], stores: ['nest', { of: 't_barrel' }] }, packs: MEN,
  }), mood({ hour: 'storm', mist: .4, wet: .7, dark: .3 })),
  trial_climb: land(kit({
    name: 'trial_climb', country: 'climb', plan: { up: 44, way: 'switchback', broken: .35 }, floors: 'snow ice cliff', across: [3.6, 3.4, 3.2], bright: 1.3, inlay: 'paths', earth: 'patches', walls: 't_wall_rock', posts: 't_column_stump', stubs: 'p_rock_a', beyond: 'p_ice_crag p_ash_crag', lamps: LAMPS, small: 'h_firewood t_crate t_barrel', first: ['gate', {}], last: ['arena', { of: 'p_whalebone', ring: 'p_cairn' }],
    rooms: { camp: ['camp', { of: 'h_sacks' }], cairns: ['graves', { of: 'p_cairn' }], bones: ['corner', { end: 'p_whalebone', of: 'p_cairn' }], fallen: ['wreck', { end: 'p_wreck', of: 'p_rock_b' }], stones: ['ring', { of: 'p_rock_a', end: 'p_cairn' }], store: ['store', { of: 'h_firewood' }] }, packs: MEN,
  }), mood({ hour: 'snow', mist: .5 })),
  trial_tower: land(kit({
    name: 'trial_tower', country: 'climb', rail: 'coping', brick: 'ashlar', plan: { up: 40, way: 'round', broken: .2, flank: 0, width: 1.7 }, floors: 'flags dirt mosaic', across: [3.4, 3.4, 3.4], bright: 1.5, inlay: 'middle', earth: 'patches', walls: 't_wall_plain:3 t_wall_niche', posts: 't_buttress:3 t_column', stubs: 't_column_broken', lamps: LAMPS, first: ['gate', {}], last: ['arena', { of: 't_saint_statue' }],
    rooms: { stones: ['graves', { of: 't_urn' }], store: ['store', { of: 't_crate' }], ring: ['ring', { of: 't_column_stump' }], camp: ['camp', { of: 'h_sacks' }], rows: ['rows', { of: 't_urn' }], heap: ['nest', { of: 't_barrel' }] }, packs: MEN,
  }), mood({ hour: 'night', mist: .5 })),
  trial_train: land(kit({
    name: 'trial_train', country: 'train', under: { of: 'earth', run: 14 }, passing: 'h_pine:3 h_dead_tree:2 h_lamp_post', plan: { cars: 9 }, floors: 'planks iron dirt', across: [3, 3.2, 3.4], bright: 1.9, inlay: 'none', earth: 'edges', lamps: LAMPS, first: ['gate', {}], last: ['arena', { of: 'p_oretruck' }],
    rooms: { goods: ['store', { of: 'h_crates_town' }], guns: ['line', { of: 'h_barrel_swords' }], coal: ['heap', { end: 'p_oretruck', of: 't_crate' }], mess: ['rows', { of: 't_barrel' }], sacks: ['nest', { of: 'h_sacks' }], dead: ['graves', { of: 't_crate' }] }, packs: MEN,
  }), mood({ hour: 'dusk', mist: .4 })),
  trial_siege: land(kit({
    name: 'trial_siege', country: 'siege', beyond: 'p_siegebeast p_mantlet:3 h_crates_town:2 p_pikes:3', plan: { rings: 2, ditch: 1 }, floors: 'cobble mud flags', across: [3.4, 3.4, 3.4], bright: 1.6, inlay: 'paths', earth: 'patches', walls: 't_wall_plain', posts: 't_buttress', stubs: 't_column_broken', lamps: LAMPS, first: ['gate', { of: 'p_mantlet' }], last: ['arena', { of: 't_saint_statue', ring: 'p_pikes' }],
    rooms: { pikes: ['barricade', { of: 'p_pikes', end: 'p_warhorn' }], camp: ['camp', { of: 'h_crates_town', fire: 'p_watchfire' }], stores: ['store', { of: 'h_barrel_swords' }], works: ['workshop', { end: 'p_siegebeast', of: 'p_scaffold' }], mantlets: ['line', { of: 'p_mantlet' }], dead: ['graves', { of: 'p_cairn' }] }, packs: MEN,
  }), mood({ hour: 'dusk', mist: .5 })),
  trial_hunt: land(kit({
    name: 'trial_hunt', country: 'hunt', plan: { ring: 7, broken: 'h_pine' }, floors: 'heath dirt mud', across: [3.6, 3.4, 3.4], bright: 1.7, inlay: 'paths', earth: 'patches', trees: 'h_pine:3 h_birch:2 h_dead_tree', weeds: 'p_tuft_a:3 p_tuft_b:2 p_bramble_a', low: 'h_fence h_low_wall', lamps: { stand: 't_brazier', floor: 't_candle_floor', as: 'FIRE' }, small: 'h_firewood h_sacks t_crate', first: ['gate', {}], last: ['arena', { of: 'p_trophy', ring: 'p_cairn' }],
    rooms: { camp: ['camp', { of: 'h_sacks' }], traps: ['ring', { of: 'p_beasttrap', end: 'p_trophy' }], kill: ['wreck', { end: 'p_whalebone', of: 'g_gib_ribs' }], cairns: ['graves', { of: 'p_cairn' }], wood: ['grove', { of: 'h_dead_tree' }], stones: ['nest', { of: 'p_rock_a' }] }, packs: MEN,
  }), mood({ hour: 'dawn', mist: .5 }), { only: rule({ hunt: { kind: 'beast', of: 'mud', says: ['Something stands at the edge of the trees', 'It knows that you are here', 'Off the trail!'] } }) }),
};
/** For the tests without a screen: puts them into KITS, alone or beside the others. */
export async function lay(alone = true) { const [{ KITS }, { LAMPS: L }, { BRITTLE, LITTER, L: list }] = await Promise.all([import('../../src/world/kits.js'), import('../../src/world/lands.js'), import('../../src/data/brittle.js')]); void BRITTLE; if (alone) for (const k in KITS) delete KITS[k]; for (const k in LANDS) { KITS[k] = LANDS[k].kit(L); LITTER[k] = list(LANDS[k].litter); } }
