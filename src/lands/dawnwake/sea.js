// The sea of the Pirate Seas in its plainest form, for every place there: black water that moves, one sheet, one draw (world/sheet.js has the swell and the foam). A place only sets the numbers.
//   a ship or a climb (country: 'fleet' | 'climb')     under: sea({ run: 15, foamy: .9 })
//   any other place (walled halls, caves, a reef)      after: round(sea({ y: -2.4 }))        in the kit; the water then stands beyond every edge and in every gap between two rooms
// Numbers: y how high it lies (the first room is at 0), colour, crest, foam ('#rrggbb'), swell (metres; .02 is a mirror), foamy (0 to 1), speed (times), run (metres a second it goes past; only for whoever sails), heel (degrees the picture leans; 0: the hull lies level).
export const sea = (o = {}) => ({ of: 'sea', y: -1.8, colour: '#04080c', crest: '#1d3f4e', foam: '#a9ccd2', swell: .5, foamy: .35, speed: 1, heel: 0, ...o });
/** For a place whose ground plan is an ordinary one: lays the water under it once everything stands. then: what the kit wants to do afterwards itself. */
export const round = (under, then) => (A, r, ground) => { A.under = under; A.lay ||= { build: [] }; then?.(A, r, ground); };
