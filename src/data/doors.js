// The doors on Percy Jamb's cart: he sells them from door to door, he took ten of the eleven off their hinges himself, and each of them still opens where it used to hang. So whoever is strong enough can stand before any lord of a lair today, and as often as he likes, whether or not the land around it has been built.
//   [ the place behind it, the quest that leads there, what it is, what he says of it, what he says once somebody has been through ]
// While somebody in the world still wants to ask the hero about a lair (its quest can be played, and is not done), that door stays shut: the story comes first. The numbers are those of the lair (data/lairs.js); docs/LAIRS.md.
export const DOORS = [
  ['boot_tree', 'f_boot', 'Bog oak, no handle', 'See those boots stuck in the oak? Don\'t put your foot there.', 'I heard kicking. How many of those legs are yours?'],
  ['mire_mother_hole', 'n_rent', 'A hatch, warm to the touch', 'Knock once and she\'ll swallow you whole. Saves climbing down.', 'Feet first! Hilda would\'ve shoved you straight back in.'],
  ['first_camel', 's_button', 'A tent flap, as high as a church', 'He\'s friendly. He\'ll want to sit on your lap. That\'s usually fatal.', 'He pressed his nose to the flap. Took six men to wipe it off.'],
  ['hundred_legs', 'd_inside', 'A front door, with a mat', 'Lovely little house. Mind where it puts its feet.', 'Did you get as far as the kitchen? Or end up in the stomach?'],
  ['quiet_room', 'p_quiet', 'Padded, on both sides', 'Thought the man was yawning at me. Turns out he\'d lost his jaw.', 'Hear that? That\'s my voice. I haven\'t said a word about my partner.'],
  ['noon_field', 'm_news', 'A yard gate, dented from above', 'At noon somebody drops into the yard. Try to give him room to land.', 'You\'ve got a bit of somebody on your shoulder. Other shoulder.'],
  ['bride_gaol_lair', 'c_salt', 'A cell door, with the bolt inside', 'She wanted a thicker door. I asked who she was keeping out. She pointed at me.', 'Did you see her face? The last fellow did. His head won\'t talk.'],
  ['silent_throne', 'y_quilt', 'The gate of heaven, left half', 'Straight from heaven. I sold the other half to a man who needed a table.', 'Feel that heat? That\'s him. It comes right through the hinges.'],
  ['kragmaul', 'e_seven', 'A bedroom door, singed', 'Oiled the hinges so I wouldn\'t wake him. He rolled over. Oiled my trousers.', 'He threw a boot at me once. I live in it now.'],
  ['elder_hearth', 'k_supper', 'An oven door', 'That egg could feed forty. Forty went in. They fed the mother.', 'You\'re cooked on one side. I did tell her to turn you over.'],
  ['throne_above', 'l_end', 'A small door, very good hinges', 'I loaded ten doors. Count them. Eleven. This one got on by itself.', 'Found a glass of wine on my step. I think he knows where I live.'],
];
/** One comes up to a door this many levels before one is a match for what is behind it. */
export const EARLY = 2;
