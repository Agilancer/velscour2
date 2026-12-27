// The lairs: one great enemy each, in a place of his own, met through a quest and never on the road (docs/LAIRS.md). They stand in PLACES like every place, with `lair: true`: not in WAY, not counted, open as often as somebody is sent there.
//   land      whose child it is: its level, and where one comes out again when nobody has sent one      lord, title, about, mouth (what one is told before going in, a whole sentence), rise (as he gets up), still (when it is over)
//   kit       its folder in lands/lairs/index.js; guardian, sky, beds, song as in data/places.js
export const LAIRS = {
  // ---- lairs one
  first_camel: { name: 'The Valley Where He Was Told to Stay', level: 24, land: 'caravan_road', lord: 'Button, the First Camel', about: 'A thousand years ago somebody told him to stay. There is one word that lets him up.', mouth: 'A rope goes over the dune. It is very tight. Something at the other end is being good.',
    kit: 'lair_camel', guardian: 'lair_button', sky: 'lairsand', beds: { 'amb/forest_night': .08, 'amb/sea_storm': .16 }, song: { root: 74.5, mode: [0, 1, 4, 5, 7, 8, 10], beat: .37, lead: 'bones', often: .24, drone: 'wind', drum: 'x..o..x.o..o.x..', bass: [0, 0, 1, -2] }, rise: 'He gets up', still: 'Good' },
};
