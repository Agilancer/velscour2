// What a boot meets in each place: stone, dirt, mud, leaves, gravel, wood, iron, snow, ice or water. One for each place, after its first floor; a place that is not here has stone.
const G = {
  dirt: 'crowfield thornwood_barrow gallows_oak rootmaze stag_kings_barrow caravan_road golden_expanse emerald_mirage red_erg sunscorch_oasis bandit_stockade forsaken_wilds pyramid_khepra', mud: 'drownmill reedmaze leechwater mire_mother_hunt hexenmere gallowmarsh swamp_abbey fungal_grotto',
  leaves: 'gallows_road weeping_orchard black_wood labyrinth_green widows_canopy trial_glades witchlight_hollow moon_eater_hunt fairy_ring heart_of_forest moonlit_necropolis', gravel: 'abandoned_barracks charcoal_camp bellfounders_yard',
  wood: 'stiltwick lantern_eaves sky_lanes ninth_bell', iron: 'iron_express', snow: 'frozen_ossuary', water: 'sunken_village flooded_crypts fetid_culverts plague_sewers',
}, OF = {}; for (const m in G) for (const p of G[m].split(' ')) OF[p] = m;
export const groundOf = (place) => OF[place] || 'stone';
/** Who wears enough iron to be heard in it. */
export const PLATED = new Set(['paladin', 'death_knight', 'dragoon', 'lancer', 'dragon_knight', 'boomerang_knight']);
