// The doors on Percy Jamb's cart: he sells them from door to door, he took ten of the eleven off their hinges himself, and each of them still opens where it used to hang. So whoever is strong enough can stand before any lord of a lair today, and as often as he likes, whether or not the land around it has been built.
//   [ the place behind it, the quest that leads there, what it is, what he says of it, what he says once somebody has been through ]
// While somebody in the world still wants to ask the hero about a lair (its quest can be played, and is not done), that door stays shut: the story comes first. The numbers are those of the lair (data/lairs.js); docs/LAIRS.md.
export const DOORS = [
  ['boot_tree', 'f_boot', 'Bog oak, no handle', 'Put your foot against it and pull. Everybody does. That is how it comes by the feet.', 'I heard kicking. I am glad that some of it was you.'],
  ['mire_mother_hole', 'n_rent', 'A hatch, warm to the touch', 'It is not a cellar. Knock, and it swallows.', 'You came out feet first. Hilda would have pushed you back in.'],
  ['first_camel', 's_button', 'A tent flap, as high as a church', 'Strictly speaking it is not a door. He is very friendly. That is what kills people.', 'There is a wet nose mark on this one. It is six feet across.'],
  ['hundred_legs', 'd_inside', 'A front door, with a mat', 'Nice little house. Own curtains. It has walked off with everybody who ever looked round it.', 'How many rooms did you make it? The last man said three, and a stomach.'],
  ['quiet_room', 'p_quiet', 'Padded, on both sides', 'A man in there yawned all through my pitch. Then I saw that he had no jaw to shut.', 'It all came out on my cart. My partner was pushed, it says. In my voice.'],
  ['noon_field', 'm_news', 'A yard gate, dented from above', 'Nice yard. A new neighbour drops in every noon. The last one dropped in on the last customer.', 'You have a bit of somebody on your shoulder. The other shoulder.'],
  ['bride_gaol_lair', 'c_salt', 'A cell door, with the bolt inside', 'She asked me for a thicker door. I said: against whom? She pointed at me.', 'What is her face like? The last man saw it. I have his head here, and it is no help.'],
  ['silent_throne', 'y_quilt', 'The gate of heaven, left half', 'It is genuine. The right half went to a man who wanted a table.', 'Did he say that it was perfectly warm? It is. It is him.'],
  ['kragmaul', 'e_seven', 'A bedroom door, singed', 'I oiled the hinges, so as not to wake him. Then he turned over, and I oiled my trousers.', 'He threw a boot at me through this one. I live in it now.'],
  ['elder_hearth', 'k_supper', 'An oven door', 'There is an egg in there that would feed forty. Forty went in. They fed the mother.', 'You are nicely done on this side. She did say that it must be turned.'],
  ['throne_above', 'l_end', 'A small door, very good hinges', 'I took ten doors off. There are eleven on the cart. That one is not mine. Do not lean on it.', 'It was shut when I looked. Then there was a glass of wine on my step.'],
];
/** One comes up to a door this many levels before one is a match for what is behind it. */
export const EARLY = 2;
