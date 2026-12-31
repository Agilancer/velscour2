// The walking dead, all of them: fetched together with any land they have got into (guests.js, lands/bring.js). A land without ground: it has no kit, no mood and no song.
import { DEEDS, FOES, VOICES, moves } from './foes.js';
export const land = { foes: FOES, deeds: DEEDS, voices: VOICES, ...moves };
