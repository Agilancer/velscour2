// What the Sky Lanes tell: three of the thirty-eight flights of the first game, whole, each with its own weather, its own captain, its own ship and every line that is spoken. The seed picks one.
// The others go in here, in the same form, one block each: agilancer/velscour src/data/skystories/s0.js to s4.js (thirty tales) and src/data/skybattle.js (eight weathers); docs/briefs/airship_state.md says which are left.
//   sky: which weather it is told in (world/skyship.js WEATHERS) · crew: how often each kind comes over the rail in this tale · captain: who swings in after the second boat; look: which of the three captains (data/skyfoes.js, live/pirates.js WHO),
//   ruse: what only this one does (game/skydeeds.js) · arrive, second, victory: the hero · threat: the captain on his rope · parley, twist: [who, line], who is 'he' (the captain under the flag) or 'you'.
export const TALES = [
  {
    id: 'red_sky', name: 'Red Sky Reckoning', sky: 'dusk', ship: 'The Late Admiral', under: 'She has been sunk twice. It did not take.', crew: { ap_boarder: 5, ap_glider: 3, ap_whaler: 2, ap_monkey: 2, ap_flamer: 1 },
    captain: { look: 'ap_rook', name: 'Captain Sable Vane', title: 'Warden of the Rookery', ruse: 'crows' },
    arrive: 'The sun goes down in red. Somebody up here goes down with it.', threat: 'I had a bet that you would be dead by the second boat. Do you know what that costs me?',
    flag: { name: 'Admiral Veyl', title: 'Who owns the boats you sank' },
    parley: [['he', 'You have cost me nine boats today. I came to see the face that cost me nine boats.'], ['you', 'Now you have seen it. Get off my ship.'], ['he', 'Gladly. We are all leaving. He is coming, and he does not ask whose side a man was on.']],
    twist: [['he', 'Ah. He is early. He was always early.'], ['he', 'Cast off! Leave the flag, leave the boat hook, leave everything!']],
    victory: 'Red sky at night. Nobody left to be delighted.',
  },
  {
    id: 'mutiny', name: 'The Mutineer Queen', sky: 'storm', ship: 'The Steadfast', under: 'The most loyal ship of the fleet. She has had a change of heart.', crew: { ap_boarder: 6, ap_glider: 1, ap_whaler: 2, ap_monkey: 3, ap_flamer: 1 },
    captain: { look: 'ap_bosun', name: 'Bosun Grell Halfpint', title: 'Ringleader of the Red Rag', ruse: 'crew' },
    arrive: 'That is a warship, firing on her own boats. Somebody is having a bad day at work.', threat: 'Down with officers! Down with oaths! Down with you!',
    flag: { name: 'Captain Dunmore Pike', title: 'Late of the Steadfast' },
    parley: [['he', 'I was captain of the Steadfast. I am captain of this gasbag now.'], ['you', 'How does a man lose a warship?'], ['he', 'A vote. Ninety-one to three. I would have asked for a recount, but they were all holding knives.'], ['he', 'She crowned herself. She made the crown out of my medals. And then she hired him.']],
    twist: [['he', 'There she is. My Steadfast. And my wife at the wheel. I may have left that part out.'], ['he', 'Gasbag, home to the missus!']],
    victory: 'The mutiny is over. The vote was one to nothing.',
  },
  {
    id: 'wager', name: 'The Brimstone Wager', sky: 'ash', ship: 'The Covenant of Cinders', under: 'Risen from below the clouds, where no ship is built.', crew: { ap_boarder: 4, ap_glider: 1, ap_whaler: 1, ap_monkey: 3, ap_flamer: 4 },
    captain: { look: 'ap_stoker', name: 'Stoker Grue', title: 'The Furnace-Fed', ruse: 'rum' },
    arrive: 'The ash is warm. The clouds are warm. Why is the air warm?', threat: 'More coal! No? Then you. You will burn longer than coal.',
    flag: { name: 'Captain Mordecai Sulk', title: 'Privateer of the Scorched Lane' },
    parley: [['he', 'White flag. Slightly singed. I signed something.'], ['you', 'Who holds the contract?'], ['he', 'They do. Down there, there is always a contract. I wagered the fleet, and I lost it at cards.'], ['you', 'And what did you sign with?'], ['he', 'Ink. Mostly ink. Some of it was me.']],
    twist: [['he', 'He has come to collect. That is all he ever does.'], ['he', 'Every ship, every sail, every hand. Cut the line. Cut it!']],
    victory: 'The ash is cooling. Never sign anything in the sky.',
  },
];
/** Said by him, whoever hired him. */
export const RECKONER = { rise: 'He keeps an account of every ship. Yours is due.', lift: 'He is cutting us down', helm: 'He has the wheel', still: 'The sky is empty' };
