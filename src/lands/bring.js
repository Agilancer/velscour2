// The lands that are not fetched before somebody goes there. Two hundred and more are to come, and a phone should not carry the code of all of them before the first step.
// Each has a folder: index.js says what there is, kit.js the ground and the rooms (world/lands.js says how), foes.js who lives there (data/vale.js), motion.js how they move (anim/vale.js), deeds.js what
// their great blows do (game/vale.js), only.js what happens nowhere else, voices.js how they sound. index.js may bring its own `song` (as in data/places.js, with any lead and drone of audio/leads.js) and its own `sounds`. A town has no kit and no foes: it says `lay`, how it is laid out, and its people come with that (quicktown.js). bring() lays all of it beside what the game knows already; the second time it does nothing.
import { FOES } from '../data/foes.js';
import { BRITTLE, LITTER, L } from '../data/brittle.js';
import { KITS } from '../world/kits.js';
import { LAMPS } from '../world/lands.js';
import { MOODS } from '../world/moods.js';
import { SKY } from '../render/weather.js';
import { learn } from '../anim/creatures.js';
import { learnDeeds, needs } from '../game/strikes.js';
import { PLACES } from '../data/places.js';
import { DENS } from './lairs/index.js';
import { teach, instruments } from '../audio/audio.js';
import { GUESTS, party } from './walking_dead/guests.js'; import { BANDS, band } from './war_bands/guests.js'; import { SHIFTS, shift } from './household/guests.js'; import { POSTS, post } from './long_watch/guests.js';
/** kit -> its folder. One line for each. */
export const LATER = {
  crowfield: () => import('./crowfield/index.js'),
  altar: () => import('./altar_beneath/index.js'),
  barracks: () => import('./barracks/index.js'),
  drownmill: () => import('./drownmill/index.js'),
  sealed_sanctuary: () => import('./sealed_sanctuary/index.js'),
  hanging_ossuary: () => import('./hanging_ossuary/index.js'),
  bellfounders_yard: () => import('./bellfounders_yard/index.js'),
  gallows_oak: () => import('./gallows_oak/index.js'),
  witchlight_hollow: () => import('./witchlight_hollow/index.js'),
  charcoal_camp: () => import('./charcoal_camp/index.js'),
  trial_glades: () => import('./trial_glades/index.js'),
  stiltwick: () => import('./stiltwick/index.js'),
  bellmourn: () => import('./bellmourn/index.js'),
  lantern_eaves: () => import('./lantern_eaves/index.js'),
  sunscorch_oasis: () => import('./sunscorch_oasis/index.js'),
  ninth_bell: () => import('./ninth_bell/index.js'),
  dawnwake: () => import('./dawnwake/index.js'),
  wreckers_cove: () => import('./wreckers_cove/index.js'),
  gullwrack_light: () => import('./gullwrack_light/index.js'),
  hanged_fleet: () => import('./hanged_fleet/index.js'),
  siren_reef: () => import('./siren_reef/index.js'),
  plague_sewers: () => import('./plague_sewers/index.js'),
  alchemist_cellars: () => import('./alchemist_cellars/index.js'),
  serpent_sepulcher: () => import('./serpent_sepulcher/index.js'),
  black_wood: () => import('./black_wood/index.js'),
  throne_above: () => import('./throne_above/index.js'),
  ...DENS,
  reedmaze: () => import('./reedmaze/index.js'),
  leechwater: () => import('./leechwater/index.js'),
  sunken_village: () => import('./sunken_village/index.js'),
  antler_court: () => import('./antler_court/index.js'),
  rootmaze: () => import('./rootmaze/index.js'),
  moth_cathedral: () => import('./moth_cathedral/index.js'),
  stag_kings_barrow: () => import('./stag_kings_barrow/index.js'),
  labyrinth_green: () => import('./labyrinth_green/index.js'),
  widows_canopy: () => import('./widows_canopy/index.js'),
  bandit_stockade: () => import('./bandit_stockade/index.js'),
  moon_eater_hunt: () => import('./moon_eater_hunt/index.js'),
  fairy_ring: () => import('./fairy_ring/index.js'),
  heart_of_forest: () => import('./heart_of_forest/index.js'),
  red_canyon_tombs: () => import('./red_canyon_tombs/index.js'),
  salt_flats: () => import('./salt_flats/index.js'),
  sunscar_citadel: () => import('./sunscar_citadel/index.js'),
  gypsum_sea: () => import('./gypsum_sea/index.js'),
  copper_ziggurat: () => import('./copper_ziggurat/index.js'),
  drowned_precipice: () => import('./drowned_precipice/index.js'),
  flooded_crypts: () => import('./flooded_crypts/index.js'),
  mire_mother_hunt: () => import('./mire_mother_hunt/index.js'),
  ten_floodgates: () => import('./ten_floodgates/index.js'),
  hexenmere: () => import('./hexenmere/index.js'),
  regents_chair: () => import('./regents_chair/index.js'),
  caravan_road: () => import('./caravan_road/index.js'),
  golden_expanse: () => import('./golden_expanse/index.js'),
  emerald_mirage: () => import('./emerald_mirage/index.js'),
  pyramid_khepra: () => import('./pyramid_khepra/index.js'),
  red_erg: () => import('./red_erg/index.js'),
  bone_wastes: () => import('./bone_wastes/index.js'),
  scarab_hunt: () => import('./scarab_hunt/index.js'),
  storm_sands: () => import('./storm_sands/index.js'),
  throne_of_ten: () => import('./throne_of_ten/index.js'),
  gallowmarsh: () => import('./gallowmarsh/index.js'),
  blackfen_hold: () => import('./blackfen_hold/index.js'),
  swamp_abbey: () => import('./swamp_abbey/index.js'),
  fetid_culverts: () => import('./fetid_culverts/index.js'),
  beak_rookery: () => import('./beak_rookery/index.js'),
  amber_wastes: () => import('./amber_wastes/index.js'),
  sunless_temple: () => import('./sunless_temple/index.js'),
  astronomy_halls: () => import('./astronomy_halls/index.js'),
  moonlit_barrens: () => import('./moonlit_barrens/index.js'),
  black_glass: () => import('./black_glass/index.js'),
  walking_dead: () => import('./walking_dead/index.js'),           // no land: people who turn up in others
  war_bands: () => import('./war_bands/index.js'),                 // the same
  household: () => import('./household/index.js'),                 // the same
  long_watch: () => import('./long_watch/index.js'),               // the same
};
const here = {};
/** Lays the land with this kit beside the others. Gives back what its index.js says, or null for a land that was there from the start. */
const fetched = (kit) => (LATER[kit] ? here[kit] ||= LATER[kit]().then(({ land: A }) => {
  Object.assign(FOES, A.foes); if (A.kit) KITS[kit] = A.kit(LAMPS); if (A.mood) MOODS[kit] = A.mood; Object.assign(SKY, A.air); Object.assign(BRITTLE, A.brittle); if (A.litter) LITTER[kit] = L(A.litter); if (A.own) learn(A); if (A.deeds) learnDeeds(A.deeds); if (A.foes) needs(A.foes); if (A.voices) teach(A.voices); if (A.sounds) instruments(A.sounds); if (A.song) for (const k in PLACES) if (PLACES[k].kit === kit) PLACES[k].song ||= A.song; return A;
}).catch((e) => { delete here[kit]; throw e; }) : Promise.resolve(null));
// Whoever comes through other people's land: where they may be, and who of them is there with this seed. The dead bring two parties when they are alone.
const COMERS = [['walking_dead', GUESTS, party], ['war_bands', BANDS, band], ['household', SHIFTS, shift], ['long_watch', POSTS, post]];
/** The land, and with it the guests who have got in there. */
export const bring = (kit) => Promise.all([fetched(kit), ...COMERS.filter(([, at]) => at[kit]).map(([k]) => fetched(k))]).then(([A]) => A);
/** Whom one meets there this time: the land's own people and two parties of guests at most, however many kinds could be there, for a phone carries no more. The seed chooses. To be said before the area is laid out. */
export const visit = (kit, seed) => { const K = KITS[kit], A = COMERS.filter(([, at]) => at[kit]), n = (seed | 0) >>> 0; if (!K || !A.length) return; for (let i = n; A.length > 2; i = i / 4 | 0) A.splice(i % A.length, 1); K.own ||= K.packs; K.packs = [...K.own, ...A.flatMap(([, , who]) => who(kit, seed, A.length > 1 ? 1 : 2))]; };
/** Every one of them: for the tests and the viewers. */
export const all = () => Promise.all(Object.keys(LATER).map(bring));
