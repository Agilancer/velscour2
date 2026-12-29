// What the Sky Lanes tell: three of the thirty-eight flights of the first game, whole, each with its own weather, its own captain, its own ship and every line that is spoken. The seed picks one.
// The others go in here, in the same form, one block each: agilancer/velscour src/data/skystories/s0.js to s4.js (thirty tales) and src/data/skybattle.js (eight weathers); docs/briefs/airship_state.md says which are left.
//   sky: which weather it is told in (world/skyship.js WEATHERS) · crew: how often each kind comes over the rail in this tale · captain: who swings in after the second boat; look: which of the three captains (data/skyfoes.js, live/pirates.js WHO),
//   ruse: what only this one does (game/skydeeds.js) · arrive, second, victory: the hero · threat: the captain on his rope · parley, twist: [who, line], who is 'he' (the captain under the flag) or 'you'.
export const TALES = [
  {
    id: 'red_sky', name: 'Red Sky Reckoning', sky: 'dusk', ship: 'The Late Admiral', under: 'We\'ve sunk her twice. Third time lucky.', crew: { ap_boarder: 5, ap_glider: 3, ap_whaler: 2, ap_monkey: 2, ap_flamer: 1 },
    captain: { look: 'ap_rook', name: 'Captain Sable Vane', title: 'Warden of the Rookery', ruse: 'crows' },
    arrive: 'See that red sky? One of us is going down with the sun.', threat: 'I bet my crew you\'d die by the second boat. Now I owe them a boat!',
    flag: { name: 'Admiral Veyl', title: 'Who owns the boats you sank' },
    parley: [['he', 'Nine ships. I had to see the bastard who sank nine of my ships.'], ['you', 'Get a good look? Now get off mine.'], ['he', 'Gladly. The Reckoner\'s coming. He\'ll sink us both.']],
    twist: [['he', 'Oh, hell. He\'s early.'], ['he', 'Cast off! Leave the bloody flag! MOVE!']],
    victory: 'Nine ships, was it? Make that ten.',
  },
  {
    id: 'mutiny', name: 'The Mutineer Queen', sky: 'storm', ship: 'The Steadfast', under: 'The fleet\'s most loyal crew just elected a queen.', crew: { ap_boarder: 6, ap_glider: 1, ap_whaler: 2, ap_monkey: 3, ap_flamer: 1 },
    captain: { look: 'ap_bosun', name: 'Bosun Grell Halfpint', title: 'Ringleader of the Red Rag', ruse: 'crew' },
    arrive: 'They\'re shooting their own boats. Do we wave?', threat: 'Over the side with the officers! You\'ll do for a start!',
    flag: { name: 'Captain Dunmore Pike', title: 'Late of the Steadfast' },
    parley: [['he', 'I used to command the Steadfast. Now I get this gasbag.'], ['you', 'How do you lose a whole warship?'], ['he', 'A vote. Ninety-one to three. Hard to argue with ninety-one knives.'], ['he', 'Their new queen melted down my medals for a crown. Then she hired the Reckoner.']],
    twist: [['he', 'There she is at the wheel. Lovely woman. We\'ve been married twelve years.'], ['he', 'Take us in, lads! I\'ll try apologising!']],
    victory: 'All in favour of going home? Aye. That settles it.',
  },
  {
    id: 'wager', name: 'The Brimstone Wager', sky: 'ash', ship: 'The Covenant of Cinders', under: 'Nothing\'s ever sailed up out of those clouds before.', crew: { ap_boarder: 4, ap_glider: 1, ap_whaler: 1, ap_monkey: 3, ap_flamer: 4 },
    captain: { look: 'ap_stoker', name: 'Stoker Grue', title: 'The Furnace-Fed', ruse: 'rum' },
    arrive: 'That\'s hot ash on the deck. Whose bright idea was a wooden ship?', threat: 'Out of coal? Grab that one. There\'s an hour\'s heat on those bones.',
    flag: { name: 'Captain Mordecai Sulk', title: 'Privateer of the Scorched Lane' },
    parley: [['he', 'Easy! That\'s a white flag. Well, it was white.'], ['you', 'What the hell did you do?'], ['he', 'Played cards with the devils below. Lost the fleet. Signed it all away.'], ['you', 'In blood?'], ['he', 'Mostly ink. The pen bit me.']],
    twist: [['he', 'That\'s the Reckoner. He\'s here to collect.'], ['he', 'I bet the crews too. Cut the line! Cut it!']],
    victory: 'Next time somebody deals me in, I\'m jumping overboard.',
  },
];
/** Said by him, whoever hired him. */
export const RECKONER = { rise: 'Every ship in this sky owes me. Your turn.', lift: 'He\'s cutting us to pieces!', helm: 'He\'s got the wheel!', still: 'Just us up here now.' };
