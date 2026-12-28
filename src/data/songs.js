// The owner's soundtrack (assets/audio/ost): which song belongs to which place, and to whom. src/audio/tune.js plays them.
/** number: [file, how loud it is, in LUFS (measured)] */
export const SONGS = {
  1: ['01_title_theme_velscour2', -11.9],
  2: ['02_herrington_hollow', -11.9],
  3: ['03_safe_havens_and_refuges', -12.6],
  4: ['04_tessariels_keep', -11.4],
  5: ['05_the_ruined_temple', -12.7],
  6: ['06_gallows_road', -12.9],
  7: ['07_the_weeping_orchard', -12.3],
  8: ['08_thornwood_barrow', -13.3],
  9: ['09_forsaken_wilds_and_crowfield', -12.5],
  10: ['10_the_charnel_vaults', -14.3],
  11: ['11_the_skull_lined_catacombs', -13.0],
  12: ['12_the_moonlit_necropolis', -12.0],
  13: ['13_the_desecrated_cathedral', -12.9],
  14: ['14_thornwick_motte_siege', -12.7],
  15: ['15_the_dark_forest', -13.3],
  16: ['16_the_fungal_grotto', -12.6],
  17: ['17_the_drowned_fen', -12.5],
  18: ['18_the_sea_of_sand', -12.5],
  19: ['19_the_pirate_seas', -12.4],
  20: ['20_the_iron_express', -12.8],
  21: ['21_the_burning_deep', -12.4],
  22: ['22_the_infernal_forge', -12.9],
  23: ['23_the_frozen_peaks', -12.4],
  24: ['24_the_frozen_ossuary', -13.6],
  25: ['25_the_red_marches', -11.4],
  26: ['26_city_state_phobos', -12.5],
  27: ['27_the_sky_lanes_shattered_sky', -12.0],
  28: ['28_the_infernal_dominion', -12.6],
  29: ['29_castle_velscour', -11.8],
  30: ['30_the_great_hunt_and_secrets', -12.9],
  31: ['31_guardian_boss_theme', -12.0],
  32: ['32_land_lord_boss_theme', -11.9],
  33: ['33_lord_velscour_throne_above', -11.5],
  34: ['34_the_eternal_breach', -12.8],
};
/** A land's song, for every place in it that has none of its own. */
const LANDS = { vale: 5, darkforest: 15, fen: 17, sand: 18, seas: 19, deep: 21, peaks: 23, marches: 25, phobos: 26, sky: 27, hell: 28, castle: 29, breach: 34 };
const OWN = {
  herrington_hollow: 2, tessariels_keep: 4, ruined_temple: 5, gallows_road: 6, abandoned_barracks: 6, weeping_orchard: 7, drownmill: 7, thornwood_barrow: 8, forsaken_wilds: 9, crowfield: 9, charnel_vaults: 10, hanging_ossuary: 10, skull_catacombs: 11, moonlit_necropolis: 12,
  desecrated_cathedral: 13, bellfounders_yard: 13, altar_beneath: 13, hollow_bastion: 14, fungal_grotto: 16, iron_express: 20, infernal_forge: 22, bellmourn: 23, frozen_ossuary: 24, sealed_sanctuary: 30, castle_sanctuaries: 30, elder_dragons: 30, hunt_board: 30,
};
/** Lairs that lie on the road itself: they sound like their land. */
const LANDS_OWN = new Set(['silent_throne', 'throne_above']);
/** Where the lord of a whole land sits, and where lords meet. */
const LORDS = new Set('altar_beneath heart_of_forest regents_chair throne_of_ten the_lightless first_furnace highest_bell war_itself castle_approach silent_throne cellar_door hall_of_lords map_of_ash'.split(' '));
/** The number of the song: `k` is what the game asks for (hall, land, boss, lord, after), `P` the place, `act` the land it lies in. */
export const songOf = (k, P, act) => {
  if (k === 'none') return 0; if (k === 'hall' || !P) return 1; const id = P.id, breach = act === 'breach' && !LORDS.has(id) && !OWN[id];
  if (k === 'lord') return 32; if (k === 'boss') return id === 'throne_above' ? 33 : P.lair || LORDS.has(id) ? 32 : breach ? 34 : 31;
  return OWN[id] || ((P.lair && !LANDS_OWN.has(id)) || /_hunt$/.test(id) ? 30 : P.town ? 3 : LANDS[act] || 5);
};
