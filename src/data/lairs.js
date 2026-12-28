// The lairs: one great enemy each, in a place of his own, met through a quest and never on the road (docs/LAIRS.md). They stand in PLACES like every place, with `lair: true`: not in WAY, not counted, open as often as somebody is sent there.
//   land      whose child it is: its level, and where one comes out again when nobody has sent one      lord, title, about, mouth (what one is told before going in, a whole sentence), rise (as he gets up), still (when it is over)
//   kit       its folder in lands/lairs/index.js; guardian, sky, beds, song as in data/places.js
export const LAIRS = {
  // ---- lairs one
  first_camel: { name: 'The Valley Where He Was Told to Stay', level: 24, land: 'caravan_road', lord: 'Button, the First Camel', about: 'A thousand years ago somebody told him to stay. There is one word that lets him up.', mouth: 'A rope goes over the dune. It is very tight. Something at the other end is being good.',
    kit: 'lair_camel', guardian: 'lair_button', sky: 'lairsand', beds: { 'amb/forest_night': .08, 'amb/sea_storm': .16 }, song: { root: 74.5, mode: [0, 1, 4, 5, 7, 8, 10], beat: .37, lead: 'bones', often: .24, drone: 'wind', drum: 'x..o..x.o..o.x..', bass: [0, 0, 1, -2] }, rise: 'He gets up', still: 'Good' },
  noon_field: { name: 'The Yard Where They Land', level: 56, land: 'ironcrown', lord: 'Noon, One a Day for Ninety Years', about: 'The besiegers promised their hired men a grave inside the walls. It has not fallen, so they deliver: one a day, at noon, by sling. This is where they come down.', mouth: 'A yard behind the west wing. There is a board: mind your head. Somebody has hung out a great deal of washing.',
    kit: 'lair_noon', guardian: 'lair_noon', sky: 'noonflies', beds: { 'amb/forest_night': .10, 'amb/sea_storm': .08 }, song: { root: 61.7, mode: [0, 2, 3, 5, 7, 9, 10], beat: .43, lead: 'squeeze', often: .24, drone: 'reed', drum: 'x...o.x.x...o.oo', bass: [0, 0, 3, -2] }, rise: 'They get up', still: 'No noon' },
};
