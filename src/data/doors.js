// The doors on Percy Jamb's cart: he sells them from door to door, he took every one of them off its hinges himself, and each of them still opens where it used to hang. So whoever is strong enough can stand before any lord of a lair today, and as often as he likes, whether or not the land around it has been built.
//   [ the place behind it, the quest that leads there, what it is, what he says of it, what he says once somebody has been through ]
// While somebody in the world still wants to ask the hero about a lair (its quest can be played, and is not done), that door stays shut: the story comes first. The numbers are those of the lair (data/lairs.js); docs/LAIRS.md.
export const DOORS = [
  ['boot_tree', 'f_boot', 'Bog oak, no handle', 'Came off in my hand. So did the hand. Wipe your feet, they collect them.', 'I heard kicking. I am glad that some of it was you.'],
  ['mire_mother_hole', 'n_rent', 'A hatch, warm to the touch', 'It is not a cellar. Knock, and it swallows.', 'You smell of the inside of somebody. No, no. It suits you.'],
  ['first_camel', 's_button', 'A tent flap, as high as a church', 'Strictly speaking it is not a door. He is very friendly. That is what kills people.', 'There is a wet nose mark on this one. It is six feet across.'],
  ['hundred_legs', 'd_inside', 'A front door, with a mat', 'Nice little house. Own curtains. It has walked off with everybody who ever looked round it.', 'They all say that it is bigger inside. They say it from inside.'],
  ['quiet_room', 'p_quiet', 'Padded, on both sides', 'I knocked. He asked me to knock more quietly. It went on like that for a week.', 'Sssh.'],
  ['noon_field', 'm_news', 'A yard gate, dented from above', 'Go in, and look up. People forget to look up. You can see here where they forgot.', 'You have a bit of somebody on your shoulder. The other shoulder.'],
  ['bride_gaol_lair', 'c_salt', 'A cell door, with the bolt inside', 'She had it off before I had said good morning. She wanted a thicker one.', 'She asked after you. I said that you were dead. It seemed kinder.'],
  ['silent_throne', 'y_quilt', 'The gate of heaven, left half', 'It is genuine. The right half went to a man who wanted a table.', 'Did he say that it was no trouble? He always says that it is no trouble.'],
  ['kragmaul', 'e_seven', 'A bedroom door, singed', 'The card says: do not disturb. Two hundred thousand men had the good sense to read it.', 'He threw a boot at me through this one. I live in it now.'],
  ['elder_hearth', 'k_supper', 'An oven door', 'There is an egg in there, and there is a mother. Take the egg first. Take it quickly.', 'You have no eyebrows. It takes years off you.'],
  ['throne_above', 'l_end', 'A small door, very good hinges', 'I took ten doors off. There are eleven on the cart. That one is not mine. Do not lean on it.', 'It was shut when I looked. Then there was a glass of wine on my step.'],
];
/** One comes up to a door this many levels before one is a match for what is behind it. */
export const EARLY = 2;
