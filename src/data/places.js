// The places of the map (data/world.js) that can be walked today: which kit builds them, who rules them, what falls from their sky, how they sound.
// To open another: write its kit (world/lands.js) and its light (world/moods.js), then add a line here and to WAY. tools/tests/area.mjs checks the rest.
import { AREAS } from './world.js';
/** song: root in Hz, mode (semitones), beat (seconds a step), lead (see audio/score.js), how often it speaks, what drones, drum (x hit, o soft, . rest), bass line of the drone. */
const P = {
  ruined_temple: { kit: 'temple', guardian: 'lintel_god', beds: { 'amb/cave': .35 }, file: 'music/stone_room_reverberation', rise: 'The choir finds its note', fall: 'The Ruined Temple' },
  gallows_road: { kit: 'gallows', guardian: 'third_pallbearer', sky: 'storm', beds: { 'amb/forest_night_storm': .55 }, song: { root: 73.4, mode: [0, 2, 3, 5, 7, 8, 10], beat: .46, lead: 'fiddle', often: .20, drone: 'reed', drum: 'x..o..x...o.x...', bass: [0, 0, -2, -4] }, rise: 'Nine miles of rope, and one knot left' },
  weeping_orchard: { kit: 'orchard', guardian: 'orchard_skin', sky: 'leaves', beds: { 'amb/forest_day': .38 }, song: { root: 82.4, mode: [0, 1, 4, 5, 7, 8, 11], beat: .52, lead: 'box', often: .30, drone: 'strings', drum: 'x.....o.x...o...', bass: [0, 1, 0, -4] }, rise: 'The fruit is turning its face to you' },
  thornwood_barrow: { kit: 'barrow', guardian: 'barrow_bridegroom', sky: 'petals', beds: { 'amb/forest_night': .30, 'amb/cave': .20 }, song: { root: 65.4, mode: [0, 2, 3, 5, 7, 8, 11], beat: .58, lead: 'lyre', often: .30, drone: 'reed', drum: 'x.....x.o.......', bass: [0, -5, -4, 0] }, rise: 'He pulls out a chair for you', still: 'The chair is still empty' },
  charnel_vaults: { kit: 'charnel', guardian: 'bone_matron', sky: 'dust', beds: { 'amb/inside_night': .40 }, song: { root: 61.7, mode: [0, 1, 3, 5, 6, 8, 10], beat: .40, lead: 'bones', often: .34, drone: 'choir', drum: 'x.ox.o..xox.o...', bass: [0, 0, 1, -5] }, rise: 'The shuttle has stopped' },
  skull_catacombs: { kit: 'catacombs', guardian: 'kneeling_reliquary', sky: 'wisps', beds: { 'amb/cave': .45 }, song: { root: 55.0, mode: [0, 1, 4, 5, 7, 8, 10], beat: .38, lead: 'horn', often: .16, drone: 'choir', drum: 'x..xx..ox..xx.o.', bass: [0, 1, 0, -2] }, rise: 'Four thousand skulls look the same way' },
  moonlit_necropolis: { kit: 'necropolis', guardian: 'mortheus', sky: 'mist', beds: { 'amb/forest_night': .45 }, song: { root: 69.3, mode: [0, 2, 3, 6, 7, 8, 11], beat: .60, lead: 'glass', often: .26, drone: 'strings', drum: 'x.......o.......', bass: [0, -4, -5, 1] }, rise: 'The clock has your name on it' },
  desecrated_cathedral: { kit: 'cathedral', guardian: 'hollow_abbot', sky: 'dust', beds: { 'amb/inside_night': .30 }, song: { root: 65.4, mode: [0, 1, 4, 5, 7, 8, 10], beat: .55, lead: 'organ', often: .24, drone: 'choir', drum: 'x...o...x.....o.', bass: [0, -4, -2, 1] }, rise: 'Kneel, says the hole where his face was' },
  fungal_grotto: { kit: 'fungal', guardian: 'spore_bride', sky: 'spores', beds: { 'amb/cave_rain': .40 }, song: { root: 77.8, mode: [0, 2, 4, 6, 8, 10], beat: .50, lead: 'drops', often: .40, drone: 'glow', drum: 'o..x..o.....x...', bass: [0, 2, -2, 6] }, rise: 'The bells are ringing under the floor' },
  iron_express: { kit: 'express', train: {}, guardian: 'express_chief', sky: 'cinders', beds: { 'amb/cave_storm': .18 }, song: { root: 58.3, mode: [0, 2, 3, 5, 6, 7, 10], beat: .30, lead: 'steam', often: .16, drone: 'engine', drum: 'x.oo..x.oo..x.oo', bass: [0, 0, -2, 3], wheels: 1 }, rise: 'He has let go of the regulator', still: 'The engine is yours' },
  infernal_forge: { kit: 'forge', guardian: 'hammer_itself', sky: 'embers', beds: { 'amb/torch_loop': .45, 'amb/cave_storm': .30 }, song: { root: 49.0, mode: [0, 1, 3, 5, 6, 7, 10], beat: .33, lead: 'anvil', often: .26, drone: 'engine', drum: 'x.x.x.oxx.x.o.x.', bass: [0, 0, 3, 1] }, rise: 'Nobody is holding it' },
  frozen_ossuary: { kit: 'frozen', guardian: 'ice_bride', sky: 'snow', beds: { 'amb/sea_storm': .28 }, song: { root: 87.3, mode: [0, 2, 3, 7, 8, 11], beat: .66, lead: 'glass', often: .20, drone: 'wind', drum: 'x...........o...', bass: [0, -4, 3, -5] }, rise: 'Something under the ice has turned over' },
};
export const PLACES = Object.fromEntries(Object.entries(P).map(([id, p]) => [id, { id, name: AREAS[id].name, level: AREAS[id].level, about: AREAS[id].about, ...p }]));
/** The order they are walked in until the rest of the road is open. */
export const WAY = Object.keys(P);
/** The one place nobody is killed in: laid out by hand (world/town.js), no guardian, no Night, no turn on the way. */
PLACES.herrington_hollow = { id: 'herrington_hollow', name: AREAS.herrington_hollow.name, level: 1, about: AREAS.herrington_hollow.about, kit: 'hollow', town: true, sky: 'mist', beds: { 'amb/forest_night': .26, 'amb/torch_loop': .10 }, song: { root: 73.4, mode: [0, 2, 3, 5, 7, 9, 10], beat: .74, lead: 'voice', often: .15, drone: 'strings', drum: '................', bass: [0, -4, 3, -2] } };
/** Reached by its address only, until the night can be won. */
PLACES.hollow_bastion = { id: 'hollow_bastion', name: AREAS.hollow_bastion.name, level: AREAS.hollow_bastion.level, about: AREAS.hollow_bastion.about, kit: 'motte', siege: {}, guardian: 'uc_marshal', sky: 'mist', beds: { 'amb/forest_night_storm': .30, 'amb/torch_loop': .25 }, song: { root: 61.7, mode: [0, 2, 3, 5, 7, 8, 10], beat: .50, lead: 'toll', often: .07, drone: 'wind', drum: 'x.......x..o....', bass: [0, 0, -4, -2] }, rise: 'He has come to see why it takes so long', still: 'The field lies down' };
export const HOME = 'herrington_hollow';
export const onward = (id) => WAY[(WAY.indexOf(id) + 1) % WAY.length];
/** How often this hero has thrown down the guardian of a place. `done` came with the second place, so older heroes carry their temples in `depth`. */
export const fallen = (sv) => (sv.done ||= sv.depth > 1 ? { ruined_temple: sv.depth - 1 } : {});
export const placeOf = (sv) => PLACES[sv.at] || PLACES.ruined_temple;
/** A place may be entered once the one before it has been cleared. */
export const open = (sv, id) => { if (PLACES[id]?.town) return true; const i = WAY.indexOf(id), D = fallen(sv); return i === 0 || (i > 0 && (D[id] > 0 || D[WAY[i - 1]] > 0 || sv.at === id)); };
/** The level its people have on the first Night: its own, but never far over the hero's head while the road between is still closed. Every time it has been cleared the next Night begins (night() in scale.js). */
export const baseOf = (sv, id) => Math.max(1, Math.min(PLACES[id].level, sv.lvl + 1 - Math.min(3 * (fallen(sv)[id] || 0), sv.lvl)));
