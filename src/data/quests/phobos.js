// City State Phobos: twenty-four quests about a city that asked to be made safe. Written against docs/STORY.md (5, 6, 7: letter 9), docs/QUESTS.md and docs/briefs/phobos_cards.md; people and districts from the first game.
// How they hang together:
//   Osric Dell, three times: c_soup (the Forge, today) > c_coat > c_eaten.   Wynn Hallard: c_pin (the Bellfounder's Yard, today) > c_moment.   Mother Ennet: c_lie (the Hanging Ossuary, today) > c_nineteen.   The Pennyless: c_nine > c_tables.
//   The towns' rules are never explained. Whisper: c_nine, c_shutter, c_tables. What is heard is for sale: c_words (what it costs to be spared), c_clock (what is not sold), c_green (what it is good for).
//   Everybody who ever got out went over the wall in the nine minutes of c_clock. That is said by nobody.
//   Next door to the long line, never on it: c_from (the clerk of letter 9), c_fathoms, c_covers. Whoever writes chapter 9: Iven Slate is that clerk here, c_from comes after the letter has been read (after: l_through).
// Flags for others:
//   pit_three   the prisoners of the pit stair. Corbin Pell (id garrick_pell), Hollin Sarre and old Mag Fennick are on the long stair up through the castle. For the castle's book (k_three).
//   ten_rose / still_nine   how the revolution of the Pennyless went.   dukes_seated: Edwin Harl has fetched the sixty in from their coaches, and serves them at eight. (The old flag valet_free is gone: nobody read it but this book.)
// For the builder: a halt cannot be held in a siege, a train or a ship (quest/quests.js, `far`). The Barbican and the City Wall therefore only have steps, no givers. The Drowned Wharf has one, so it must not be a `ship` in places.js.
//   Jory Wick is blue, then yellow, then green, and Lysa Fen the other way round (c_green). The body `unclaimed` is a man in a sack, tied over the head: until there is one, the sack is v_oss_bundle.

export const PEOPLE = {
  // ---- got out, and are met elsewhere
  osric_dell: { name: 'Osric Dell', job: 'Informer, at fair rates', look: 'thin man of forty with an honest face, a hat that was somebody else\'s, a spoon in the breast pocket, soup down the front', k: 'worker', model: 'folk_perrin', say: ['I tell people what they want to know. It is usually where somebody is.', 'Everybody has a price. Mine comes with bread.'] },
  jonas_quay: { name: 'Jonas Quay', job: 'Carter, into Phobos', look: 'round man in a tarpaulin, axle grease to the elbows, cheeks sucked in: he has no teeth and a sweet in his mouth', k: 'worker', model: 'folk_hale', say: ['It is only the wheel. It is always only the wheel.', 'I drive people into Phobos. Nobody else wants to. It is very quiet work.'] },
  mother_ennet: { name: 'Mother Ennet', job: 'Expected in the third row', look: 'very small, very upright woman of eighty, black Sunday coat, handbag held in front of her with both hands, a tag with a number pinned on like a brooch', k: 'old', model: 'folk_hilda', say: ['Have you a handkerchief? No? We shall say nothing more about it.', 'I buried him in his good shoes. He will have scuffed them by now.'] },
  wynn_hallard: { name: 'Wynn Hallard', job: 'Winchman, retired', look: 'big stooped man of seventy, a glove on the left hand and none on the right, thirty years of chain in both palms, never stands with his back to a winch', k: 'old', model: 'folk_ferris', say: ['Thirty years I listened to one chain. I still do.', 'A pin is this long. You would not think so.'] },
  ysolt_fane: { name: 'Ysolt Fane', job: 'Sees things a little early', look: 'woman of fifty in a very good coat, buttoned up to the chin, turns her head towards people before they come in', k: 'merchant', model: 'folk_ottilie', say: ['I told the Captain that he would lose his head. He laughed it off.', 'I went over the wall at nine minutes past. I had seen that I would.'] },
  // ---- the Pennyless
  tilda_cask: { name: 'Tilda Cask', job: 'The revolution, first chair', look: 'broad woman of fifty with her sleeves rolled up, ten large buttons on her waistcoat, stands with her face to the wall and talks out of the corner of her mouth', k: 'worker', model: 'folk_marta', say: ['I heard it from somebody who was asked not to say.', 'Blood will run in the streets! We have asked for a dry evening.'] },
  kel_dace: { name: 'Kel Dace', job: 'Receiver. Asks no questions', look: 'small, loud man in four waistcoats, keys and spoons sewn into the lining, counts on his fingers behind his back', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', say: ['I ask no questions! What is it? Where did you get it?', 'Nobody ever stole anything. You would be amazed what people find.'] },
  halen_sedge: { name: 'Halen Sedge', job: 'Carpenter, for doors not there', look: 'long grey man, pencil behind each ear, shavings in his beard, carries a table top on his back with the strap over his forehead', k: 'worker', model: 'folk_dain', is: 'npc_socket', say: ['I build doors into walls. The walls are the difficult part.', 'I measured it twice. It was different twice.'] },
  doss_reed: { name: 'Doss Reed', job: 'Cobbler', look: 'bald man of sixty with nails between his lips, head on one side, always one hand up with some of the fingers folded down', k: 'worker', model: 'folk_quill', is: 'npc_armor', say: ['Flat feet. Tall. Somebody has left him. It is all in the heel.', 'Show me your heels, and I will tell you where you are going.'] },
  fenella_crust: { name: 'Fenella Crust', job: 'Bakes at midnight', look: 'stout woman, flour to the shoulders, burnt eyebrows, a ring of bread tins at her belt that she holds still when she walks', k: 'worker', model: 'folk_bess', is: 'npc_alchemist', say: ['Mind your teeth. There is generally something in it.', 'Bread should have a middle. People forget the middle.'] },
  vessa_roof: { name: 'Vessa Roof', job: 'Guide, over the top', look: 'wiry woman of thirty, soot, bare feet with one ankle bandaged, a rope round her waist whose other end is made fast to a chimney pot', k: 'guard', model: 'folk_mira', say: ['The roofs join up. It is only the streets that do not.', 'I look down, and there is always somebody looking up.'] },
  basil_lorne: { name: 'Basil Lorne', job: 'Polished stones for the dead', look: 'pink, healthy man of fifty in a mourning suit, a wreath over one arm, apologises with his eyebrows', k: 'worker', model: 'folk_cael', say: ['I am in the best of health. It is ruinous.', 'I polished stones for forty years. The dead never once had a bill.'] },
  // ---- the districts
  gamm: { name: 'Gamm', job: 'On the winch', look: 'what is left of the Winch-House Ogre when he sits: three metres of young man, the bars of the capstan grown through his shoulders, a winchman\'s glove far too small on one finger', k: 'worker', model: 'folk_ulf', size: 1.6, say: ['I have got it. It is all right. I have got it.', 'He said a moment. I did count, but I lost my place.'] },
  giles_flint: { name: 'Giles Flint', job: 'Of Key Street', look: 'tidy man of fifty with no eyebrows, two good chairs roped to his back, ash in every crease and his shoes polished', k: 'worker', model: 'folk_finn', say: ['It burns very evenly. I will say that for it.', 'This was our wall. It still is, but lower.'] },
  arla_lent: { name: 'Arla Lent', job: 'Had forty foundlings', look: 'woman of sixty with an apron full of spoons, a screwdriver on a string round her neck, holds the door half shut with her hip', k: 'worker', model: 'folk_greta', say: ['Forty spoons. I count them when I cannot sleep.', 'They send me pictures. Not one of them can draw.'] },
  calder_wisp: { name: 'Calder Wisp', job: 'Sixth floor', look: 'blind old man in two nightshirts, wax under his nails, an iron pot in his lap that he keeps warm with his hands', k: 'old', model: 'folk_tobin', say: ['Who is it? You walk like somebody with both hands full.', 'It goes past under my door, the light. I feel it on my feet.'] },
  hubert_ennet: { name: 'Hubert Ennet', job: 'Eighteen', look: 'dead man in a Sunday suit and very good shoes, a tag on one of them, stands to attention with his toes turned in', k: 'old', model: 'folk_tomas', say: ['Here.', 'I am quite comfortable. It is the shoes.'] },
  grave_serjeant: { name: 'The Grave Serjeant', job: 'Third row', look: 'dead serjeant with a spade under his arm like a cane, a board with tags on it, moss for a moustache', k: 'guard', model: 'folk_gorm', say: ['By numbers. Lie down. By numbers. Get up.', 'There is one short in the third. It spoils the line.'] },
  beric_korr: { name: 'Beric Korr', job: 'Serjeant of the curfew', look: 'heavy man in drill blue, one boot shining and one not, a shut lantern on his arm, breathes through his mouth', k: 'guard', model: 'folk_hale', say: ['It is curfew, and you are out in it. I only mention it.', 'They broke me for a dirty boot. My boot. My dirt.'] },
  rilla_bray: { name: 'Rilla Bray', job: 'Bargewoman', look: 'drowned woman of forty in her good blouse, sleeves pinned up, a soup ladle, her hair moves as if there were still water round it', k: 'worker', model: 'folk_nell', say: ['Do come down. Mind the water.', 'Nobody gets up before Father. Father has not finished.'] },
  nerin_bale: { name: 'Nerin Bale', job: 'Registrar of the Dead', look: 'dead official who hangs a hand\'s breadth over his chair and rises with every sentence, moss on the shoulders, sleeve guards, a stamp on a chain', k: 'royal', model: 'folk_halric', say: ['Take a number. There are no numbers.', 'I have not had a day off since I was taken ill.'] },
  edwin_harl: { name: 'Edwin Harl', job: 'Valet, to sixty', look: 'grey, very straight man in tails, one white glove and one darned with white, a dish cover on his fingertips, does not look down at what is spilt', k: 'worker', model: 'folk_tomas', say: ['The cook left with the family. The rats have been very obliging.', 'One decants at seven. It is water. One decants it.'] },
  unclaimed: { name: 'Somebody', job: 'Unclaimed', look: 'dead man standing in a sack that is tied over his head, a label at the neck, bare toes out of a hole at the bottom; hops', k: 'old', say: ['I should not like to be a trouble.', 'Is it a nice day? It is brown in here.'] },
  osk: { name: 'Osk', job: 'Digs, and is paid by the hole', look: 'square man, clay to the armpits, a short spade and a folding rule, looks at everybody from the feet up', k: 'worker', model: 'folk_ulf', say: ['One sack had three legs. I have charged for one and a half.', 'I measure by eye. Stand still. Thank you.'] },
  benn_thorn: { name: 'Benn Thorn', job: 'Lamplighter', look: 'enormously tall young man with long wrists, a wick on a stick, singed fringe', k: 'worker', model: 'folk_finn', say: ['They took my ladder. So I grew.', 'I light them from this end. The patrol puts them out from that one.'] },
  tavia_pence: { name: 'Tavia Pence', job: 'Knows when the watch changes', look: 'neat woman with a tollkeeper\'s cap and no watch, two fingers always on her own pulse', k: 'merchant', model: 'folk_brina', say: ['Eight breaths between the whistles. I have timed it. I have nothing else.', 'Breathe in. Now they are looking the other way.'] },
  ena_blain: { name: 'Ena Blain', job: 'Sweeps the Stair', look: 'woman of fifty in a very plain apron with a very fine ring, a broom she has never worn out', k: 'worker', model: 'folk_marta', say: ['Carry a broom, and nobody asks. I have lived up here for years.', 'The Stair belongs to no house. So I sweep it.'] },
  // ---- the Quiet Watch
  aveline_holt: { name: 'Aveline Holt', job: 'Knows every tread', look: 'tall lean woman in felt from top to toe, one palm flat on the wall whatever she does, grey plait tucked in so that it cannot brush on anything', k: 'guard', model: 'folk_brina', say: ['Second patrol. The third man has new boots, and they hurt.', 'One thing is free, and true. After that it is only true.'] },
  marra_finch: { name: 'Marra Finch', job: 'Night sentry', look: 'woman of thirty with enormous dry eyes that she has not shut for months, a knee in a splint, sits on a ladder', k: 'guard', model: 'folk_kestrel', say: ['I have not blinked since autumn. You simply must not begin.', 'You said that rather loudly, on the stairs.'] },
  iven_slate: { name: 'Iven Slate', job: 'Advocate. Clerk, formerly', look: 'narrow man of sixty with a chest of small drawers strapped on in front like a hawker\'s tray, inky cuffs, folds whatever comes into his hands', k: 'old', model: 'folk_zebulon', say: ['I keep what people have said. Folded, it takes up very little room.', 'Say that again, and slowly. I only want it for the drawer.'] },
  garrick_pell: { name: 'Corbin Pell', job: 'Gives out blankets', look: 'wide man of fifty with a gaoler\'s belt and no keys on it, red eyes, an armful of blankets held like a child', k: 'guard', model: 'folk_gorm', say: ['It is a good blanket. It is only a little damp at one end.', 'No. I do not sleep. I listen whether anybody is knocking.'] },
  tovin_marsh: { name: 'Tovin Marsh', job: 'Was in for talking', look: 'thin cheerful man, very white, beard to the belt, one ear flattened from years against a wall', k: 'old', model: 'folk_cael', say: ['AM I TOO LOUD? Am I too loud?', 'I know how that one ends. Go on. Do go on.'] },
  una_leek: { name: 'Una Leek', job: 'Has saved up', look: 'small careful woman of fifty, wet shoes, a stocking full of coins held under her shawl with both arms', k: 'worker', model: 'folk_rowena', say: ['He was always a quiet man. Then he was quieter.', 'The house next door has stood empty for years. Such good rooms.'] },
  corin_leek: { name: 'Corin Leek', job: 'Does not speak', look: 'big man of fifty who makes himself small, stands on the stair with a pair of dry shoes in his hand', k: 'worker', model: 'folk_dain', say: ['He nods.', 'He holds up the shoes. They are hers.'] },
  jory_wick: { name: 'Jory Wick', job: 'Stirs the blue', look: 'lanky young man, blue to the ears, one white eyelid where he shut it in time, fourpence in his fist', k: 'worker', model: 'folk_finn', say: ['Blue is woad and piss. Yellow is only piss. So we do not mix.', 'It washes off, they say. They said so last year, too.'] },
  lysa_fen: { name: 'Lysa Fen', job: 'Stirs the yellow', look: 'sturdy young woman, yellow to the shoulders, hair tied up in a sock, paddle twice her height', k: 'worker', model: 'folk_ilse', say: ['He says very little. It is mostly a price.', 'Mind the step!'] },
  hask_merrow: { name: 'Hask Merrow', job: 'Lieutenant of the wall', look: 'correct young officer, gloves, a pocket watch in one hand and a strap with nine knots in the other', k: 'guard', model: 'folk_odo', say: ['I am home by six. I carve the roast. My wife admires my wrist.', 'I do the even ones left-handed. It spares the arm.', 'The other clock is wrong. That one is theirs.'] },
  bertin_nel: { name: 'Bertin Nel', job: 'Keeps the tower clock', look: 'slight man of sixty in a nightcap, moves as if his shirt were made of glass, oil can', k: 'worker', model: 'folk_quill', say: ['It is an old clock. I say so every night.', 'I sleep on my front.'] },
};

/** Who sits at which gate. Several have nothing to ask and only live there. */
export const HALTS = {
  infernal_forge: [{ who: 'osric_dell', act: 'warm', when: { not: ['c_soup'] } }],
  hanging_ossuary: [{ who: 'jonas_quay', act: 'fit', when: { not: ['c_nineteen'] } }],
  bellfounders_yard: [{ who: 'wynn_hallard', act: 'stand', when: { not: ['c_pin'] } }],
  frozen_ossuary: [{ who: 'ysolt_fane', act: 'peer2' }],
  pennyless: [{ who: 'osric_dell', act: 'stir', when: { done: ['c_eaten'] } }, { who: 'wynn_hallard', act: 'listen', when: { done: ['c_pin'] } }],
  cinder_quarter: [{ who: 'giles_flint', act: 'sit' }, { who: 'benn_thorn', act: 'peer2' }],
  bone_yards: [{ who: 'mother_ennet', act: 'sit', when: { done: ['c_lie'] } }],
  chainmarket: [{ who: 'tavia_pence', act: 'count' }],
  tanners_steps: [{ who: 'jory_wick', act: 'stand', when: { done: ['c_green'] } }, { who: 'lysa_fen', act: 'stir', when: { done: ['c_green'] } }],
  mages_rise: [{ who: 'ena_blain', act: 'sweep' }],
  kings_mile: [{ who: 'osric_dell', act: 'stand', when: { done: ['c_coat'], not: ['c_eaten'] } }],
  phobos_marches: [{ who: 'osk', act: 'stand' }],
  castle_approach: [{ who: 'halen_sedge', act: 'sit', when: { done: ['c_tables'] } }, { who: 'tilda_cask', act: 'talk', when: { done: ['c_tables'] } }],
};

export const QUESTS = [
  // ========================================================================== met elsewhere, and can be done today
  // An informer has sold the hero for a bowl of soup, and thinks it only decent to say so.  Leaves: one laughs, and then one has seen the hats.  A comedy with a cold draught.
  // True: he sells only people who, he believes, can manage, and he has been wrong four times.  Believed: he is a scoundrel, and has no idea that he is one.
  { id: 'c_soup', name: 'Sold, for Soup', by: 'osric_dell', at: 'infernal_forge',
    offer: ['Good evening. I have just sold you.', 'For soup. It was hot. I thought you should hear it from me.', 'A dozen of them will be along, and one with a list.', 'Do stay. I said that you would be standing just there.'],
    yes: 'Then I will stand here.', no: 'Eat your soup.',
    steps: [
      { do: 'hold', what: 'h_cauldron', where: 'gate', sec: 40, label: 'Stand where you were sold', lines: [['osric_dell', 'That is them. I told them that you were taller.'], ['osric_dell', 'The one on the left owes me a spoon. Mind the pocket!'], ['osric_dell', 'Well! Nobody has ever come and told me how it went.']] },
      { do: 'find', what: 'v_satchel', where: 'here', as: 'open', label: 'See what else he has in his bag', lines: [['it', 'Four hats. None of them is his. They have all been brushed.']] } ],
    end: ['You found the hats.', 'I only ever sell people who can manage.', 'I have been wrong four times. I brush their hats on Sundays.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Bowl, Still Warm', slot: 'offhand', text: 'The going rate for one hero, standing up. He has left you the half with the meat in it.' } },
    hour: 'Supper time. I am generally somewhere near a pot.', after: ['You were worth it. I told them so.', 'Next time I could get bread with it.'], book: 'Osric Dell has gone home to Phobos, where there are more people. He took the hats.' },

  // A carter has lost an old lady: she lay down in a nice coffin, and they have hung it up.  Leaves: one is fond of her, and sits up straight.  A farce among coffins.
  // True: she is on her way to her own grave, in the best of health, because she likes to be early.  Believed: one is rescuing somebody from the dead who wants to live.  Goes on in c_nineteen.
  { id: 'c_lie', name: 'A Lie-Down', by: 'jonas_quay', at: 'hanging_ossuary',
    offer: ['I had an old lady in the cart. I stopped to see to the wheel.', 'She got down for a lie-down. And now they have hung her up.', 'She is not dead. She lies very still, and it was a nice box.', 'I shall hear about this all the way to Phobos.'],
    yes: 'I will listen at the lids.', no: 'Let her sleep.',
    steps: [
      { do: 'find', what: 'v_oss_coffin', n: 3, as: 'open', wakes: 'casket_hand:2', label: 'Listen at the coffins: {n} of {of}', lines: ['Not her. Scratches on the inside of the lid. They have stopped.', 'Not her. It is full of rope. The rope moves over.', 'Not her. Two of them. They were here first.'] },
      { do: 'lead', who: 'mother_ennet', where: 'side', to: 'end', label: 'Bring Mother Ennet down to the cart', lines: { up: 'About time. I have been up since breakfast, and nobody has brought any.', on: ['The gentleman beside me was alive till Sunday. Such a nice cough.', 'You! Is that your own leg? Then do not wave it about.'], fear: 'Elbows in, young man. And put that hook down.', out: 'Is that my cart? It was cleaner when I was asleep.' } } ],
    end: [['mother_ennet', 'My husband is in grave eighteen. I have paid for nineteen, beside him.'], ['hero', 'You are quite well.'], ['mother_ennet', 'I like to be early. Have a sweet. Not that one.'], 'She pays in sweets. I had teeth when we set out.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Boiled Sweet', slot: 'amulet', text: 'Peppermint, and a little handbag. It lasts for as long as one does not complain.' } },
    hour: 'The small hours. I am up with the wheel in any case.', after: ['She says that you have lost weight. She has known you for an hour.'], book: 'Mother Ennet is on the road to Phobos, to lie down in a grave that she has paid for. She has packed for a week.' },

  // An old winchman asks somebody to hold a chain for a moment, and then stands there and does nothing at all.  Leaves: a cold hand on the neck.  A ghost story without a ghost.
  // True: there is nobody under the bell. He left a lad on a chain like that, in Phobos, and has to know how long a person holds on.  Believed: a bell is about to fall on somebody.  Goes on in c_moment.
  { id: 'c_pin', name: 'Take Hold of This', by: 'wynn_hallard', at: 'bellfounders_yard',
    offer: ['You have hands. Good. Take hold of this chain.', 'There is a bell on the end of it, and a man under the bell.', 'The pin has dropped out. I will get another.', 'It will only be a moment.'],
    yes: 'I have got it.', no: 'Find somebody stronger.',
    steps: [
      { do: 'hold', what: 'v_bell_hung', where: 'gate', sec: 60, label: 'Hold the chain. Only a moment', lines: [['it', 'He looks about him for a pin. He does not hurry.'], ['it', 'He has stopped looking. He is only standing there.'], ['it', 'He never looked for it. He was watching your hands the whole time.']],
        then: ['You did not let go.', ['hero', 'You said a moment.'], 'There is nobody under it. I had to see how long a person holds.', 'I left a lad on a chain once. In Phobos. Only for a moment.'] },
      { do: 'take', what: 'a winch pin', n: 1, rate: .3, label: 'A pin that fits a winch in Phobos', on: ['They cast the pins for it here. One of these will have it on him.'] } ],
    end: ['That is it. I could find the hole for it in the dark.', 'All these years I have told myself that he let go.', 'I will go on ahead. I am slow.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Winchman\'s Left Glove', slot: 'gloves', text: 'The right one is still in Phobos. He remembers taking it off, so as to wave.' } },
    hour: 'Six to seven. I say it beforehand now.', after: ['I am only getting my breath. I am going.'], book: 'Wynn Hallard is walking to Phobos with a pin in his pocket. He says that the lad will have let go.' },

  // A woman has seen the hero dead in the snow, hates to be wrong, and asks whether one would mind lying down.  Leaves: warmth, and an appetite.  A comedy that was a matter of life and death.
  // True: she saw herself, and hoped that somebody else in her coat would do.  Believed: it is about the hero, and she is a vain old fraud.
  { id: 'c_snow', name: 'Lie Down, Please', by: 'ysolt_fane', at: 'frozen_ossuary',
    offer: ['No, I am not cold. You were about to ask.', 'I see things a little early. It has never been of any use.', 'I saw you dead. By the tall stone, on your face, in a good coat.', 'I do so hate to be wrong. Would you mind lying down?'],
    yes: 'I will lie down.', no: 'I would mind.',
    steps: [
      { do: 'stay', who: 'ysolt_fane', where: 'gate', pose: 'lie', sec: 16, label: 'Lie down where she saw you dead', lines: [['ysolt_fane', 'Put on my coat first, please. It was this coat.'], ['ysolt_fane', 'Arms out. Rather more as if you had fallen.'], ['hero', 'The coat is too small for me.'], ['ysolt_fane', 'Yes. I was hoping that you would not say so.']] },
      { do: 'slay', foe: 'breath_thief', name: 'The One Sent to Fetch Her', title: 'Never Late', where: 'gate', with: 'rime_bones:3', trait: 'grows', rise: 'Dead at seven, she said! It is seven! Lie down again!', fall: 'But it was the right coat! It was the right bloody coat!', label: 'Get up. Somebody has come for the coat' } ],
    end: ['It was me. I have seen it every night since I was six.', 'You looked like somebody who could get up again.', 'Now I cannot see a thing. What is for supper? Do not say.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Ring, Seen Too Early', slot: 'ring', text: 'She saw you wearing it years ago and never knew where you had it from. So she has given it to you.' } },
    hour: 'Breakfast. I have never yet been surprised at breakfast.', after: ['Good morning! I had no idea that it would be you.', 'Somebody came round that corner just now. I was astonished.'], book: 'Ysolt Fane walks into doors. She has never been so happy.' },

  // ========================================================================== the Pennyless
  // The winchman has got as far as the wall behind which the chain is still being held, and no further.  Leaves: one would like to take somebody by the hand.  A tragedy that ends with two men on a bench. Closed to jokes from the moment the ogre is on his knees.
  // True: the ogre of the winch-house is the lad. He has held the bridge up for eleven years, because he was told it would only be a moment, and nobody came to relieve him.  Believed: something has eaten the lad and sits in his place. One fights him first, and climbs his stairs afterwards.
  { id: 'c_moment', name: 'Only a Moment', by: 'wynn_hallard', at: 'pennyless', need: { done: ['c_pin'], lvl: 61 },
    offer: ['That clicking is the bridge. There is no pin in it.', 'So somebody is holding it up. By hand.', 'I told Gamm to hold it, and that I would fetch the other men.', 'Here is the pin. I have got as far as this wall.'],
    yes: 'I will take it up to him.', no: 'He will have let go.',
    steps: [
      { do: 'guardian', at: 'marches_gate', label: 'Get past the ogre in the winch-house', then: [['it', 'He is on his knees. He has not let go of the chain.']] },
      { do: 'follow', at: 'marches_gate', label: 'Read the wall beside the winch: {n} of {of}', signs: [['v_ink_tally', 'Strokes on the wall, one for each hour. As high as a man can reach.'], ['v_ink_tally', 'More strokes, one for each day. Rather higher than a man can reach.'], ['t_rubble_a', 'The last stair has been made wider. With the shoulders.']] },
      { do: 'stay', at: 'marches_gate', who: 'gamm', where: 'end', sec: 14, label: 'Put the pin in, and sit down with Gamm', lines: [['gamm', 'Are you the relief?'], ['hero', 'Yes.'], ['gamm', 'I never let go. You can tell him. Not even for the itch.'], ['gamm', 'Is that the city? He never said that it was so big.']] } ],
    end: ['There were no other men. I ran away.', 'He will not let go of it, pin or no pin.', 'So I have taken hold as well. We do it in turns.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Other Shift', slot: 'shoulders', text: 'Two bars of a winch, bent to the shape of a pair of shoulders. It took years. Nobody had measured him.' } },
    who: 'gamm', hour: 'Nights. I am up. Is there somebody after me?', after: ['I am only down for the soup. It is his turn.'], book: 'The bridge of the Barbican is down. Two men sit at the winch, and neither will be the first to go to bed.' },

  // Nine people are waiting for a tenth, so that the revolution can begin.  Leaves: one counts the people in the room, and then once more.  A joke with a cart waiting at the end of it.
  // True: there are ten of them. Each has counted the others. Kel Dace has known it for two years and tells the serjeant nine, for at ten the cart comes.  Believed: the tenth has been bought off, by Kel Dace.
  { id: 'c_nine', name: 'Nine of Us', by: 'tilda_cask', at: 'pennyless', need: { lvl: 63 },
    offer: ['Do not turn round. There is a revolution behind you.', 'There are nine of us. It takes ten. We agreed on ten.', 'The tenth has been on his way since the spring before last.', 'Find him, and kick him. Quietly.'],
    yes: 'I will look for the tenth.', no: 'I saw nobody.',
    steps: [
      { do: 'follow', at: 'cinder_quarter', label: 'What is keeping the tenth: {n} of {of}', signs: [['v_satchel', 'A bundle, packed for one night. Somebody has thought better of it.'], ['w_black_dagger', 'A knife, sharpened for the day. Somebody has bought it, for far too much.'], ['h_stall_red', 'In chalk, what was paid, and a penny. Kel Dace makes that mark.']] },
      { do: 'listen', at: 'chainmarket', who: ['kel_dace', 'beric_korr'], label: 'Hear what Kel Dace is selling', lines: [['beric_korr', 'How many tonight?'], ['kel_dace', 'Nine! I ask no questions. Nine.'], ['beric_korr', 'If there are ten, I must arrest them. With the cart.'], ['kel_dace', 'I know. That is why I always say nine.']] },
      { do: 'choose', at: 'pennyless', label: 'Go home and count them', title: 'You have counted them', lines: [['it', 'Ten people stand round the room, with their faces to the wall.'], ['it', 'Each of them has counted the others. It comes to nine.']], opts: [
        { name: 'Say: ten', line: 'They will rise tonight. The serjeant will bring the lamp, and the cart.', flag: 'ten_rose', say: [['tilda_cask', 'Nine. Look. I have counted every single... Oh.']],
          steps: [{ do: 'hold', at: 'barracks_ward', what: 'h_lamp_post', where: 'way', sec: 50, label: 'Put the big lamp out, and keep it out', lines: [['it', 'Ten people hang on to one lamp. It goes out. They cheer, in a whisper.'], ['beric_korr', 'Ten! I can count in the dark, you bastards! Bring the cart!'], ['tilda_cask', 'Blood in the streets! There it is! Oh, that is a lot. Run!']] }],
          end: ['For one whole evening nobody could see anybody.', 'Eight of us came home. Nobody will say the number.'], hour: 'Ten. It was their hour.', book: 'One night there was no light on the Barracks Ward. Two did not come home. The others count themselves every evening, and always get to ten.' },
        { name: 'Say nothing', line: 'They will go on waiting. And nobody will come for them.', usual: true, flag: 'still_nine', say: [['tilda_cask', 'No sign of him? Then it will be the weather.']] } ] } ],
    end: ['Still nine. People need time.', 'Kel has bought us all a drink. He would not say what for.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Button for the Tenth', slot: 'amulet', text: 'They had ten made. There was always one left over, and it never struck anybody as odd.' } },
    hour: 'Half past nine. We would say ten, but there are not enough of us.', after: ['Face to the wall, dear. We are being quiet.'], book: 'There are nine people in the revolution. They are all in good health.' },

  // Six of them go up to the castle after all, behind table tops, and somebody has to walk in front.  Leaves: a lump in the throat, over bread.  How a revolution ends when it goes well. Closed to jokes from Kel's table on.
  // True: the gate was never locked, only nobody had pulled; and what they wanted was to eat their supper aloud.  Believed: this is an assault.  (The six, the tables, the gate: the card of the Castle Approach.)
  // Two lines are only heard by whoever has done something for them: ten_rose (c_nine) and m_bread_arrived (marches, m_cart).
  { id: 'c_tables', name: 'Six Tables', by: 'halen_sedge', at: 'pennyless', need: { done: ['c_nine'], felled: ['city_wall'], lvl: 69 },
    offer: ['Measure twice, cut once. These are table tops. They are also walls.', 'Six of us are going up to the gate. We have given up counting.', 'Kel comes, too. He says that it is only to keep the tally.', 'Would you walk in front? They shoot less at furniture.'],
    yes: 'I will walk in front.', no: 'Stay at home.',
    steps: [
      { do: 'hold', at: 'castle_approach', what: 'p_table', where: 'way', sec: 60, on: [{ if: 'ten_rose', who: 'it', say: 'A seventh table comes up behind. The rest of the ten are carrying it.' }, { if: 'm_bread_arrived', who: 'halen_sedge', say: 'One table is bread. It has stopped more than the oak.' }], label: 'Six tables, up the hill', lines: [['halen_sedge', 'Heads in. Here come the arrows.'], ['tilda_cask', 'Charge! No, that was too loud. Charge.'], ['it', 'One table has stopped. One arrow, through all four of Kel\'s waistcoats.']] },
      { do: 'stay', at: 'castle_approach', who: 'kel_dace', where: 'way', sec: 12, label: 'Sit with Kel Dace', lines: [['kel_dace', 'I ask no questions. How many are behind the tables?'], ['hero', 'Five.'], ['kel_dace', 'Six, then. With me. One always forgets oneself.']] },
      { do: 'lead', at: 'castle_approach', who: 'halen_sedge', where: 'way', to: 'end', label: 'Get Halen and his table to the gate', lines: { up: 'Five, then. Walk. If we stop now we shall only count.', on: ['Mind the drawer. The forks are in it.'], out: 'I have brought a saw for this gate. Wait. There is a handle.' } } ],
    end: ['The gate was never locked. You have to pull. Nobody had ever pulled.', 'Tilda asked for the bread. Out loud. We all threw ourselves flat.', 'And then somebody passed it.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Half a Table, with a Drawer', slot: 'offhand', text: 'It has stopped two hundred arrows. There are still four forks in the drawer.' } },
    hour: 'Supper. We lay for six. Five of us are hungry.', after: ['We eat out of doors now. It is the noise that takes getting used to.'], book: 'Five of the Pennyless have their supper in the gateway of the castle, and talk. The sixth chair is Kel\'s. They count it.' },

  // A cobbler hears his son go over every night, by the heels, and would like him to lift his feet.  Leaves: one is quiet for a while.  A tragedy in thirteen nails.
  // True: the four of the patrol are nailed to one plank by their boots, and it was the father who made the plank, and gave the nails, on order.  Believed: the boy has gone over to the guard and is ashamed to look in.
  { id: 'c_heel', name: 'Third Pair from the Left', by: 'doss_reed', at: 'pennyless', need: { lvl: 66 },
    offer: ['Hush. Left, right, left, right. There. That is my son.', 'Four of them go over, every night. He wears my heels.', 'Thirteen nails, and one of them is brass. I would know it anywhere.', 'Go up, and tell him to lift his feet.'],
    yes: 'I will tell him.', no: 'He is not a child.',
    steps: [
      { do: 'follow', at: 'barracks_ward', label: 'After the brass nail: {n} of {of}', signs: [['v_barr_marker', 'Four pairs of heels in the wet. In the third shines one bright nail.'], ['v_barr_post', 'They have stopped here. All eight heels at once. Nobody has shuffled.'], ['v_barr_gate', 'They turn as a door turns. The man at the end walks backwards.']] },
      { do: 'slay', at: 'barracks_ward', where: 'way', foe: 'uc_footman', name: 'The Night Patrol', title: 'four men, in step', with: 'uc_footman:3', trait: 'tether', size: 1.15, rise: 'Left. Right. Left.', fall: 'Halt.', label: 'Stop the patrol',
        then: [['it', 'Four pairs of boots on one plank. Nailed down from the inside, through the sole.'], ['it', 'In the third pair from the left one of the nails is brass.']] },
      { do: 'give', at: 'pennyless', who: 'doss_reed', what: 'the third pair, and the plank', label: 'Take the boots to Doss Reed', lines: [['doss_reed', 'Those are his. That is my brass.'], ['doss_reed', 'And that is my plank. I thought it was for a shop window.'], ['doss_reed', 'I gave them the good nails.']] } ],
    end: ['It is quiet up there.', 'I always told him that he should lift his feet.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Thirteen Nails, One Brass', slot: 'boots', text: 'Thirteen small nails in each heel, and one of them brass. The long ones, through the sole, are his father\'s work as well.' } },
    hour: 'At night, about when they used to go over.', after: ['I only make slippers now. You do not hear them.'], book: 'Doss Reed makes nothing but slippers. When it is time for the patrol he holds up four fingers, and folds them down one by one.' },

  // On a plate at the baker's lies a key that was to break somebody out of gaol. It has come back again.  Leaves: a grin.  A comedy of catering, with a man in it who is strung with himself.
  // True: the Bride has locked herself in, on account of the suitors; the bolt is on her side; she only wants the bread, and it wants salt.  Believed: something is wrong with the key.
  { id: 'c_salt', name: 'What Is Wrong with the Key', by: { thing: 'l_gaolers_key', where: 'gate', line: 'A key on a plate, licked clean, and a ring of crumbs.' }, at: 'pennyless', need: { lvl: 67 },
    offer: [['fenella_crust', 'I bake a key into a loaf, to break her out. She sends it back.'], ['fenella_crust', 'Thirty loaves! It is the best gaol in Phobos, and the only key.'], ['fenella_crust', 'Go in there, and ask the woman what is wrong with it.']],
    yes: 'I will take her a loaf.', no: 'Bake something else.',
    steps: [
      { do: 'carry', at: 'undercroft', what: 'v_creel', name: 'A warm loaf in a basket', rule: 'whole', label: 'Carry the loaf to the Sealed Gaol', lines: { up: 'It is still warm. All along the corridor doors open a crack, and sniff.', hurt: 'That was the crust.', out: 'A sill, and on it the crumbs of all the others.' } },
      { do: 'lair', at: 'undercroft', where: 'far', lair: 'bride_gaol_lair', label: 'Go in, and ask her', then: [['it', 'She shuts the door behind you. The bolt is on her side.'], ['it', 'In there a suitor is still playing. He has strung the lute with himself.']] },
      { do: 'find', at: 'undercroft', where: 'far', what: 'v_mill_dish', as: 'open', label: 'Look at the plate she pushed out', lines: [['it', 'The key, polished. Beside it, in jam: MORE SALT.']] } ],
    end: [['fenella_crust', 'On her side? Then what was wrong with my key?'], ['hero', 'Nothing. It wants salt.'], ['fenella_crust', 'A year I have been breaking that woman out, and she has opinions!']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Key with Caraway', slot: 'ring', text: 'It opens the cell from the inside. She tried it once, looked out, and shut the door again.' } },
    who: 'fenella_crust', hour: 'Midnight. The dough is up then, and so am I.', after: [['fenella_crust', 'The turnkey ate the last one. He can now be opened from the inside.']], book: 'Every week a loaf goes into the Sealed Gaol, and every week the key comes out. Last week there was a drawing with it, of a second loaf.' },

  // Six families have one candle, and tonight nobody can carry it up to them; and something on the stairs lives by breathing in.  Leaves: warm hands.  A good deed that nobody must hear of.
  // True: the man on the sixth floor is blind. He takes his turn so as to pick off the drips and dip the candle again; that is why it has lasted.  Believed: it is six times the same small light.
  { id: 'c_candle', name: 'The Candle Goes Up', by: 'vessa_roof', at: 'pennyless', need: { lvl: 63 },
    offer: ['Do not untie me. That is how I sit.', 'Six families in one house share one candle. It goes up, floor by floor.', 'I carry it. Now I have this ankle, and they are sitting in the dark.', 'Something on those stairs blows it out. It has been eating onions.'],
    yes: 'I will carry it up.', no: 'Let them sleep.',
    steps: [
      { do: 'carry', at: 'rookeries', what: 'p_candle', name: 'The candle of the Lean', rule: 'lit', label: 'Bring the candle to the Lean, lit', lines: { up: 'High up a shutter opens. Somebody has seen it.', hurt: 'Out. In the house nobody says a word.', out: 'The first door is open already.' } },
      { do: 'find', at: 'rookeries', where: 'end', what: 'p_candle', n: 5, as: 'light', wakes: 'breath_thief:1', label: 'Light it on every floor: {n} of {of}', lines: ['First floor. Six needles in a row. She threads all of them.', 'Second floor. A book, open at the place. He reads one page, and nods.', 'Third floor. He combs his hair. There is nobody there to see it.', 'Fourth floor. They look at each other. That is all they do with it.', 'Fifth floor. A finger through the hole in a boot. They laugh and laugh.'] },
      { do: 'meet', at: 'rookeries', who: 'calder_wisp', where: 'end', label: 'And the sixth floor', lines: [['calder_wisp', 'Put it down here. No, not for me. I have been blind for years.'], ['hero', 'Then why do you get a turn?'], ['calder_wisp', 'I pick off the drips, and dip it again. How else should it last?'], ['calder_wisp', 'Do not say so downstairs. They would come up and be grateful.']] } ],
    end: ['Back already?', 'All these years, and no shorter. It must be a very good candle.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Drip from the Sixth Floor', slot: 'amulet', text: 'It is older than most of the stairs, and has been a candle three thousand times.' } },
    who: 'calder_wisp', hour: 'After the fifth floor has had it. My hands are warm then.', after: ['It was a good light, they say. They say so every evening.'], book: 'In the Lean one window after another is lit, up to the fifth. The sixth stays dark, and nobody has ever asked why.' },

  // A man in the best of health would like to be dead, on paper, because the dead do not pay for the rain.  Leaves: pure pleasure.  A farce that goes round in a circle.
  // True: the Registrar himself is dead and has never stamped his own card; and the dead lose their room.  Believed: once he is dead he will have peace. (One meets somebody first who is dead and was never stamped. He still pays.)
  { id: 'c_late', name: 'The Late Basil Lorne', by: 'basil_lorne', at: 'pennyless', need: { lvl: 67 },
    offer: ['I should like to be dead, please. Only on paper.', 'The living pay for light, and rain, and rope. The dead pay nothing.', 'I have my own grave post, and my wife has made the wreath.', 'It is only that the Registrar says I look well.'],
    yes: 'I will see the Registrar.', no: 'You do look well.',
    steps: [
      { do: 'slay', at: 'mages_rise', where: 'way', foe: 'dead_letter', name: 'One Who Was Never Stamped', title: 'Still Being Billed', size: 1.35, trait: 'lamp', rise: 'I pay for no light! You cannot hit what has not paid for light!', fall: 'And who pays for the stain? I do! I still pay!', label: 'Somebody up there is dead, and still pays' },
      { do: 'meet', at: 'mages_rise', who: 'nerin_bale', where: 'side', label: 'See the Registrar of the Dead', lines: [['nerin_bale', 'One came in without a head. I asked him to spell his name.'], ['nerin_bale', 'Nobody dies in this city until I say so.'], ['hero', 'There is moss on you.'], ['nerin_bale', 'That is seniority.']] },
      { do: 'find', at: 'mages_rise', where: 'here', what: 'v_barr_file', as: 'open', label: 'Look in the drawer for the dead', lines: [['it', 'The first card is an old one, and has never been stamped. Nerin Bale.']], then: [['nerin_bale', 'Mine? Not stamped? All this time? How very embarrassing.']] },
      { do: 'order', at: 'mages_rise', where: 'here', things: ['v_ink_press', 'v_ink_jar', 'v_ink_bell'], rhyme: 'Press the name. Ink what he owes. Ring the bell, and out he goes.', wrong: 'dead_letter:2', label: 'Stamp both of them: {n} of {of}' } ],
    end: ['I am dead. It was quick. There was no queue.', 'But the dead get no room. They gave ours to a married couple.', 'So I married her again. I had to use another name.', 'He pays for light, and rain, and rope. He is doing very well.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Wreath of Basil Lorne', slot: 'helm', text: 'It has been worn once, by a stake. He stood in the second row and was very moved.' } },
    hour: 'Mornings, as Lorne. In the evenings I am the other one.', after: ['Good day. I do not think that we have met. I am new.'], book: 'Basil Lorne is dead. His widow has married again, a quiet man who knows where everything is kept.' },

  // The informer has sold the hero again, for a coat, and has turned something else down.  Leaves: one looks at him twice.  The middle of his story: somebody finds out that there is something he does not sell.
  // True: the Bailiff wanted the door of the Pennyless. Osric sold him the hero instead, and has to pay himself if the hero gets away.  Believed: he has gone up in the world, and one is what it cost.
  // One line is only heard once the bread of the Red Marches has come through (m_bread_arrived).
  { id: 'c_coat', name: 'Sold, for a Coat', by: 'osric_dell', at: 'pennyless', need: { done: ['c_soup'], lvl: 62 },
    offer: ['I have sold you again. Do sit down. I got a coat for you.', { if: 'm_bread_arrived', say: 'There is bread, too. It came by the narrow road, with two drivers.' }, 'They wanted something else. I said that you were worth more.', 'The Bailiff comes himself this time. He likes to see what he has bought.', 'Give him a day. He has to count it out.'],
    yes: 'Where does he want me?', no: 'Give the coat back.',
    steps: [
      { do: 'wait', places: 1, label: 'Let the Bailiff count his money' },
      { do: 'slay', at: 'rookeries', where: 'far', foe: 'red_bailiff', name: 'Crane Mottle', title: 'Bailiff of the Rent Office', with: 'flayed_watchman:2', trait: 'debt', rise: 'Resisting is threepence. Shall I put you down for all of it?', fall: 'I want my coat back! He said that you were poorly!', label: 'Be delivered to Crane Mottle',
        then: [['it', 'On his bill: if you get away, the small man in the hat pays.']] } ],
    end: ['He wanted our door. The door of this place. I sold him you.', 'I was as surprised as he was.', 'You have the coat. I do not sleep in it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Coat Bought with You', slot: 'chest', text: 'Good wool, and one owner before you. He had it on for a single evening, and kept looking behind him.' } },
    hour: 'Late, when the door has been shut. Somebody ought to see that it is.', after: ['I am cold, thank you. It is quite interesting.', 'Nobody has asked me anything all day.'], book: 'Osric Dell goes about Phobos in his shirt. The Rent Office has lost a Bailiff, and would like its money back.' },

  // ========================================================================== the other districts
  // A man would only like to know why the fire has burnt his street twice, and everybody else once.  Leaves: one does not know whether one did right.  An inquiry, a tug of war with a fire, and then a question. Both ends are closed to jokes.
  // True: a woman with forty sleeping children hung her own street's plate in his. (All forty got out, and grew up.)  Believed: the fire has made some mistake.
  { id: 'c_twice', name: 'Key Street Burnt Twice', by: 'giles_flint', at: 'cinder_quarter',
    offer: ['The fire reads out a street, and comes. Each street once. That is fair.', 'Key Street has burnt twice.', 'The second time my wife was in there, seeing to the chairs.', 'I do not complain. I would only like to know what we did.'],
    yes: 'I will read the plates.', no: 'Fire is like that.',
    steps: [
      { do: 'follow', label: 'Read the street plates: {n} of {of}', signs: [['h_signpost', 'A blue plate: a key. Key Street. There is ash on the ash.'], ['h_signpost', 'At the other end of Key Street hangs a second plate: a goose.'], ['h_lamp_post', 'The next street has not burnt. It has no plate. Only four screw holes.']] },
      { do: 'hold', what: 'h_signpost', where: 'way', sec: 45, label: 'It is reading. Keep hold of the plate', lines: [['it', 'The fire has come back. It puts its face to the plate, and spells.'], ['giles_flint', 'It says Goose! There is no goose in this street! There never was!'], ['it', 'You do not let go. It goes off, and burns something without a name.']] },
      { do: 'meet', who: 'arla_lent', where: 'side', label: 'Knock where the screw holes are', lines: [['arla_lent', 'I had forty foundlings, all asleep, and the fire had just said: Goose.'], ['arla_lent', 'So I unscrewed our street plate, and hung it in Key Street.'], ['arla_lent', 'They told me that nobody had been at home.'], ['hero', 'His wife was.']] },
      { do: 'choose', title: 'The goose hangs in Key Street', lines: [['arla_lent', 'They are all grown. But the beds are made. One of them might come home.']], opts: [
        { name: 'Carry the goose home', line: 'Next time her house burns, and the forty beds. He never learns why.', usual: true, say: [['arla_lent', 'Give it here. I know where the holes are.']] },
        { name: 'Tell him about the goose', line: 'Then he can say where it is to hang. It cost him his wife.', say: [['arla_lent', 'Tell him I shall leave the door open.']], end: ['Forty, you say. All asleep.', 'I had one. She would have held the ladder.', 'I have given the goose a polish. It can stay where it is.'], hour: 'Any night on which it does not say Goose. Then I have to see to the chairs.', book: 'There are two plates in Key Street, and one man. When the fire says Goose he carries out the chairs, and waits.' } ] } ],
    end: ['It has stopped. I knew that there was some mistake.', 'A house went in Goose Street. Only beds, they say. Who keeps forty beds?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Goose on Blue Enamel', slot: 'offhand', text: 'It hung in the wrong street for years, and forty people grew up behind it.' } },
    hour: 'Early. I am used to smelling whether it is ours.', after: ['I sit by the door now. With the chairs.'], book: 'Goose Street has burnt, once, which is fair. Arla Lent got out with forty spoons.' },

  // Every night the dead of the third row are called, and when it comes to her number her husband says: never here. Tonight they have sent somebody to fetch her.  Leaves: a warm face.  A love story at roll call, with a box.
  // True: he denies her so that nobody goes to fetch her.  Believed (by her): he is ashamed of her.  (Nineteen, never here: the guardian of the Bone Yards says so when he falls. This is why.)
  { id: 'c_nineteen', name: 'Nineteen', by: 'mother_ennet', at: 'bone_yards', need: { done: ['c_lie'] },
    offer: [{ if: 'c_soup', say: 'Sold for soup, I hear. I should have thought you were worth a ham.' }, 'They call out the row every night. He is eighteen, and I am nineteen.', 'And when they come to me, he says: never here.', 'Forty years I was there! Go and hear what he means by it.'],
    yes: 'I will go and listen.', no: 'Ask him yourself.',
    steps: [
      { do: 'listen', where: 'side', who: ['grave_serjeant', 'hubert_ennet'], label: 'Stand by when the third row is called', lines: [['grave_serjeant', 'Nineteen. Paid for, and not delivered. I have sent four men with a box.'], ['hubert_ennet', 'Never here. I had no wife. She would not like it here.']], then: [['it', 'His one good shoe is rubbing the other.']] },
      { do: 'hold', who: 'mother_ennet', where: 'gate', sec: 45, label: 'They have come for her, with a box', lines: [['mother_ennet', 'That is my box! Who has had his feet on the lining?'], ['mother_ennet', 'Do not hit him there. He has nothing in there. Take the knee!'], ['mother_ennet', 'Look at that. All over the path. Somebody\'s mother ironed that.']] },
      { do: 'guardian', label: 'Make the third row lie down' } ],
    end: ['No wife? He said that? To a serjeant?', 'He never could lie. He always scuffed his shoes.', 'Well, I cannot turn up now. He has gone to such trouble.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Nineteen, Paid in Advance', slot: 'ring', text: 'A place in the third row, with a view of eighteen. The owner has been delayed.' } },
    hour: 'After my nap. I am late for something, and it does me good.', after: ['I am not going in. I am only visiting. Shoulders back.'], book: 'Mother Ennet knits at the gate of the Bone Yards. When the rows are called at night she keeps her mouth shut. It is the first time.' },

  // On the Marches stands a dead man in a sack and asks whether one would mind saying that he is one's own.  Leaves: one's eyes sting.  A very small act of kindness that gets out of hand.
  // True: it need only be said, and then all the others have heard it.  Believed: it is one.
  { id: 'c_sack', name: 'It Only Takes One Person', by: { thing: 'v_oss_bundle', where: 'gate', line: 'A sack, tied at the top, and labelled. It gives a hop, and waits.' }, at: 'phobos_marches',
    offer: [['unclaimed', 'Excuse me. It only takes one person.'], ['unclaimed', 'You say: he is mine. Then they give me a grave of my own.'], ['unclaimed', 'I do not know whose I am. There is only me in here.'], ['unclaimed', 'You need not mean it.']],
    yes: 'He is mine.', no: 'I never saw him before.',
    steps: [
      { do: 'carry', what: 'v_oss_bundle', where: 'gate', name: 'Somebody of yours', rule: 'whole', label: 'Carry him to a place of his own', lines: { up: [['unclaimed', 'Oh. One can see the road from up here.']], hurt: 'That was an ear. I was not using it.', out: [['unclaimed', 'Is that one for me? It is so deep. You should not have.']] } },
      { do: 'find', what: 'v_oss_bundle', where: 'here', n: 5, as: 'cut', label: 'The others have heard: {n} of {of}', on: [['it', 'Forty sacks have turned round. They hop nearer, and act as if they had not.']], lines: [['hero', 'Mine.'], ['hero', 'And this one.'], ['hero', 'Mine, too.'], ['hero', 'Him as well.'], ['hero', 'All of these.']] } ],
    end: [['osk', 'Forty-one, in one morning. I have to put something on the stakes.'], ['osk', 'So I have cut your face on them. It is not very like.'], ['unclaimed', 'We think that it is very like.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Label, Crossed Out', slot: 'amulet', text: 'It said: unclaimed. Somebody has gone over that three times, so that there should be no mistake.' } },
    who: 'unclaimed', hour: 'Nights. We are all lying awake, we are so pleased.', after: [['osk', 'They have asked after you. All of them have. I only dig.']], book: 'At the end of the Marches stand forty-one stakes with one face. Travellers take it for a large family.' },

  // A family has been at supper on the bottom of the canal for years, and whenever somebody wants a bridge the soup goes everywhere.  Leaves: one laughs, and then one has understood.  A ghost story with bad table manners.
  // True: the mother had asked for one supper in peace with all of them there, and it was granted the same evening: the water came in with the soup.  Believed: they are a nuisance in the works.  (One of the few here in which he had a hand. For the builder: seven grown people at that table, no child; one of them is shaving.)
  { id: 'c_fathoms', name: 'Supper at Four Fathoms', by: { thing: 'v_mill_lantern', where: 'gate', line: 'A lamp burns at the bottom of the canal. Somebody is ringing for soup.' }, at: 'drowned_wharf',
    offer: [['rilla_bray', 'Are you the one with the bridge? The soup has gone all over Father!'], ['rilla_bray', 'Somebody turns that wheel, and up we come. And down again.'], ['rilla_bray', 'Seven grown people at table, and nobody has finished a sentence since spring.'], ['rilla_bray', 'It is her with the gates. Break her arm. Then let us down gently.']],
    yes: 'I will see to her.', no: 'I need the bridge.',
    steps: [
      { do: 'guardian', label: 'Stop the woman with the gates' },
      { do: 'order', where: 'way', things: ['p_portwinch', 'v_oss_winch', 'p_diffgear'], rhyme: 'Three boats hang here. Up with tar, up with coal, the lamp down gently.', wrong: 'coal_wraith:2', label: 'The cranks on the quay: {n} of {of}' },
      { do: 'stay', who: 'rilla_bray', where: 'end', sec: 18, label: 'Go down, and sit with them', lines: [['rilla_bray', 'Sit. Not there. That is Uncle. He has come apart.'], ['rilla_bray', 'It is eel again. It was only fair. They had started on Father.'], ['rilla_bray', 'Mother wrote to somebody. One supper in peace, and all of us there.'], ['hero', 'Did he answer?'], ['rilla_bray', 'The same evening. The water came in with the soup.']] } ],
    end: [['rilla_bray', 'Father says that the damp will pass. Nobody likes to tell him.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Bell for the Next Course', slot: 'amulet', text: 'It rings under water. They had got into the way of ringing it in a hurry.' } },
    who: 'rilla_bray', hour: 'Between the soup and the fish. There is plenty of time.', after: [['rilla_bray', 'Not now, dear. Father is bringing up a crab. It is his third.']], book: 'At the Drowned Wharf lies a barge with a lamp in it, and does not rock. They have got as far as the fish, and the fish as far as them.' },

  // An invitation lies in the road: dinner for sixty, and please come, it is getting cold.  Leaves: cold in the neck, and one sits up straight.  A comedy of manners with nobody in it, until one opens the coaches.
  // True: the family packed on the evening of the vote and left the valet no word; the gate was locked that same evening, for their safety, and they are still in the yard.  Believed: they are in the country, for the air.
  // One line is only heard by whoever has Tilly's key (p_voss).
  { id: 'c_covers', name: 'Dinner for Sixty', by: { thing: 'l_scroll', where: 'gate', line: 'An invitation. The name has been scratched out, and room left for another.' }, at: 'dukes_row',
    offer: ['Dinner. Sixty covers. The family regrets that it can wait no longer.', 'And underneath, very small: please come. It is getting cold.'],
    yes: 'I will go in to dinner.', no: 'I am not dressed for it.',
    steps: [
      { do: 'meet', who: 'edwin_harl', where: 'way', label: 'Ring, and be announced', lines: [['edwin_harl', 'Whom may I announce?'], ['hero', 'I found this in the road.'], ['edwin_harl', 'Then you are the duke. He is late. He is also dead. This way.']] },
      { do: 'hold', who: 'edwin_harl', where: 'way', sec: 50, label: 'Dinner is served', lines: [['edwin_harl', 'The soup. The gentleman behind you is not on my list. Kindly kill him.'], ['edwin_harl', 'The fish. It walked out in the autumn. I serve where it sat.'], ['edwin_harl', 'The roast. No. That is one of the gentlemen. One moment.']] },
      { do: 'find', what: 'p_coach', where: 'side', as: 'open', on: [{ if: 'voss_key', who: 'it', say: 'Down the back stair a door says: scullery, Tilly. The key fits.' }], label: 'See where the draught comes from', lines: [['it', 'Ten coaches in the yard, packed, the blinds down. The horses are bones.']], then: [['it', 'The passengers sit very straight. The gate was locked. For their safety.']] },
      { do: 'choose', title: 'He stands behind your chair', lines: [['edwin_harl', 'My lord voted that evening, and they packed directly. For the air.'], ['edwin_harl', 'May I ask? Are they expected for the pudding?']], opts: [
        { name: 'They are in the yard', line: 'They never got through the gate. He will want to fetch them in.', usual: true, flag: 'dukes_seated', say: [['edwin_harl', 'In the yard. In this damp? And nobody rang.']] },
        { name: 'Ask for the pudding', line: 'He will go on laying for sixty. You have seen the yard, and say nothing.', say: [['edwin_harl', 'At once. Do stand back. It has had eleven years, and it bites.']], end: [['edwin_harl', 'I lay for sixty-one now. In case you should look in.']], hour: 'Eight sharp. I am there in any case.', book: 'In Dukes\' Row a table is laid every evening for sixty-one. On one of the plates there is a pudding, of a sort.' } ] } ],
    end: [['edwin_harl', 'I have brought them in. It took all night. They are no weight.'], ['edwin_harl', 'Sixty covers, and not one empty chair. My lord has not touched his soup.'], ['edwin_harl', 'One does not remark on it.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Dish Cover, Still Shut', slot: 'helm', text: 'Silver. One may look underneath. He would rather that one did not.' } },
    who: 'edwin_harl', hour: 'Eight. They are very punctual now.', after: [['edwin_harl', 'One hands it from the left. Your elbow. Thank you.']], book: 'In Dukes\' Row sixty people sit down to dinner at eight. They are no trouble. Nobody has asked for the pudding.' },

  // The informer is to be sawn in half because he would not say where a door is, and asks for one thing: to see a face he knows.  Leaves: one wants to eat soup with him.  The end of his story, and it is a good one.
  // True: one of the Pennyless has sold him, for soup. He knows who. He will never say.  Believed: it is a matter of saving him, and then of finding the traitor.
  { id: 'c_eaten', name: 'He Had Eaten', by: 'osric_dell', at: 'kings_mile', need: { done: ['c_coat'] },
    offer: ['Not so near. They are watching who knows me.', 'It is the Rent Office. They still want that door.', 'They offered me soup. I said that I had eaten.', 'The man with the saw is for me. Stand where I can see you?'],
    yes: 'I will be in front.', no: 'I am only passing.',
    steps: [
      { do: 'stay', who: 'osric_dell', where: 'gate', sec: 12, label: 'Stand where he can see you', lines: [['osric_dell', 'There you are. It is fourpence, to be sawn. Have you change?'], ['it', 'The block is wet. The last one was not finished. He is still under it.'], ['osric_dell', 'Somebody told them where I sleep. For soup. I could smell it on them.']] },
      { do: 'slay', where: 'gate', foe: 'cleaver_saint', name: 'The Man with the Saw', title: 'Three Strokes, as a Rule', trait: 'fumbles', rise: 'Three strokes! My father needed seven. Bring me a thick one!', fall: 'One stroke! Oh, that is beautiful work.', label: 'Interrupt' },
      { do: 'lead', who: 'osric_dell', where: 'gate', to: 'end', label: 'Get him away, down the Mile', lines: { up: 'They are cheering. Is that for me?', on: ['Mind your head. They are throwing things. That was a cabbage.', 'A turnip. And half an onion. Would you pick those up?'], fear: 'Him I sold in the spring!', out: 'Carrots, too. Do you see what this is? This is soup.' } } ],
    end: ['I know who it was. It was one of ours.', 'I have told nobody. I have asked all of them to supper.', 'It was bad soup. Everybody ate it. One of them did not look up.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Fifth Hat', slot: 'helm', text: 'He brushes four that are not his. This one is, and for a while it looked as if somebody else would have to.' } },
    hour: 'Supper time. I am the one who cooks it.', after: ['There is soup. It is turnip. It did not cost anybody.'], book: 'The soup at the Pennyless is as bad as ever. Osric Dell cooks it now, and fills one of the bowls a little fuller than the others.' },

  // ========================================================================== the Quiet Watch
  // A woman has saved for eleven years to buy the one sentence with which her husband sent the guard away.  Leaves: one has no idea what one should have done.  A love story with a third party in it: next door. Closed to jokes from the paper on.
  // True: he said, not us, next door. The Watch puts the price up every year so that she can never pay it.  Believed: he was brave, and they are greedy.
  { id: 'c_words', name: 'What He Said at the Door', by: 'una_leek', at: 'quiet_watch',
    offer: ['I have the money this time. It took eleven years.', 'They came to our door one night. My husband went down, and spoke.', 'And they went away. He has not said a word since.', 'It must have been very brave. They sell it here. Ask what it costs?'],
    yes: 'I will ask the price.', no: 'Ask your husband.',
    steps: [
      { do: 'listen', who: ['aveline_holt', 'iven_slate'], label: 'Hear what they want for it', lines: [['iven_slate', 'She has the money.'], ['aveline_holt', 'Then the price goes up.'], ['iven_slate', 'You put it up every year.'], ['aveline_holt', 'You have read it, Iven.']], then: [['it', 'Iven lets a paper fall. It says, very small: not us. Next door.']] },
      { do: 'follow', label: 'Look in next door: {n} of {of}', signs: [['t_arch_door', 'Next door. The lock was broken from the outside, and never mended.'], ['p_table', 'Two plates. Somebody had eaten half. The chairs are lying on the floor.'], ['t_wall_niche', 'On the Leeks\' side, at the height of an ear, the print of a glass.']] },
      { do: 'choose', title: 'She has counted it out twice', lines: [['una_leek', 'Well? What did he say?']], opts: [
        { name: 'Give her the paper', line: 'She will know who paid for her eleven years. And he will know that she does.', say: [['it', 'She reads it. She folds it again, along the same folds.']], end: ['I told him that I would have said it, too.', 'He asked whether it was raining.'], hour: 'When it rains. He talks then.', book: 'The Leeks speak to each other a little, mostly about the weather. They have begun to put a light in the window next door.' },
        { name: 'Say that he was brave', line: 'She will be proud of him. He will have to listen to it.', usual: true, say: [['hero', 'He said that he was alone in the house.'], ['una_leek', 'I knew it. I always knew it.']] } ] } ],
    end: ['I have told the whole stair what he said.', 'He listens. He has begun to take his meals standing.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Eleven Years in Small Coin', slot: 'legs', text: 'What one sentence would have cost, sewn into the hem. One walks more slowly in them.' } },
    hour: 'Evenings. He is so quiet that you hear everything.', after: ['He is at home. He likes to be at home.'], book: 'Una Leek tells it to everybody. When she comes to the brave part her husband goes out and sweeps the step next door.' },

  // Behind the one nailed shutter of the Quiet Watch somebody knocks: whoever listens to those who listen.  Leaves: good humour, and a small pull at the heart.  A spy story without a spy, and with a toothache.
  // True: a man who was locked up for talking has had nothing for years but their voices through the wall, and knows all of them.  Believed: he sells what they say.
  { id: 'c_shutter', name: 'The Nailed Shutter', by: { thing: 't_wall_window', where: 'gate', line: 'One shutter is nailed up. Behind it somebody is knocking, very politely.' }, at: 'quiet_watch', need: { lvl: 67 },
    offer: [['marra_finch', 'That one looks in here. So we nailed it up.'], ['marra_finch', 'We spy on the whole city. And somebody is spying on us!'], ['marra_finch', 'Whatever we sell, he has heard it first. I want to know who buys.'], ['marra_finch', 'I would go myself. But I might blink.']],
    yes: 'I will go round behind it.', no: 'Leave it nailed.',
    steps: [
      { do: 'slay', at: 'undercroft', where: 'far', foe: 'turnkey', name: 'The Tall Cough', title: 'With a Bad Tooth', trait: 'runs', rise: 'Who said that you could talk? I have had tongues out for less!', fall: 'The tooth! You got the tooth! Oh, that is so much better.', label: 'Get past whoever coughs at the cell door', then: [['it', 'A cell without a handle. A stool, and a crack with light in it.']] },
      { do: 'meet', at: 'undercroft', where: 'here', who: 'tovin_marsh', label: 'Ask the man in the cell whom he sells it to', lines: [['tovin_marsh', 'Hush! The tall one is telling about her sister.'], ['hero', 'Who buys it from you?'], ['tovin_marsh', 'Buys? Who? There is only me.'], ['tovin_marsh', 'They put me in here for talking. One night somebody laughed, behind the wall.']] },
      { do: 'lead', at: 'undercroft', where: 'here', who: 'tovin_marsh', to: 'end', label: 'Take him round to the front', lines: { up: 'To the front? Where they all are? Is my collar straight?', on: ['I do talk loudly. There was nobody to tell me.'], fear: 'I know that one too! He cries on Sundays!', out: 'Do I knock? I should think that one knocks.' } } ],
    end: [['marra_finch', 'He knew all our names. He asked after my knee.'], ['marra_finch', 'He talks out loud. Three of us had to sit on him.'], ['marra_finch', 'We took the nails out. He looks through every night. It is empty.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Nail from the Listening Wall', slot: 'ring', text: 'It kept a window shut between a man and all the friends he had.' } },
    who: 'tovin_marsh', hour: 'All night! But somebody would have to tell me when to stop.', after: [['marra_finch', 'He is telling the one about Iven. He tells it better than Iven.']], book: 'At the Quiet Watch everybody whispers but one. They tell him so several times a night, and he thanks them every time.' },

  // The man with the blankets had the keys of the pit stair. When he walked out he locked it behind him, from habit, and two were still in there.  Leaves: a great wish that they may meet.  The first half of a tale that is told to its end at the top of the castle (k_three).
  // True: they got out the same week, six years ago, with a spoon, and have sat up there since (six years: k_down and k_steward in the Castle count the same). They think that it was he who was caught, and have gone up into the castle to save him.  Believed: they are dead, or they hate him.
  // For the castle's book: flag pit_three. Hollin Sarre and old Mag Fennick are somewhere above, Corbin Pell follows with three blankets. (His id is still garrick_pell, for the castle's halts and k_three read it; his name is Corbin.)
  { id: 'c_pit', name: 'Everybody Takes a Blanket', by: 'garrick_pell', at: 'quiet_watch', need: { lvl: 67 }, flag: 'pit_three',
    offer: ['Take a blanket. Everybody takes a blanket. I do not need one.', 'I had the keys of the pit stair. They lock the guard in, too.', 'Six years ago I walked out. I locked it behind me. From habit.', 'Hollin was still in there, and old Mag. Here is the key.'],
    yes: 'I will open it.', no: 'Open it yourself.',
    steps: [
      { do: 'find', at: 'undercroft', where: 'side', what: 't_portcullis', as: 'open', label: 'Open the pit stair', lines: [['it', 'It is not locked. Somebody has picked it from the inside, with a spoon.']] },
      { do: 'follow', at: 'undercroft', label: 'Follow the two of them: {n} of {of}', signs: [['t_rubble_a', 'Two people have come out here. The street is down. They have gone up.'], ['v_ink_tally', 'Scratched on the wall: a man with keys. Two big hands drag him away.'], ['v_ink_tally', 'Beside it, two small people. They are running after the hands.']] },
      { do: 'guardian', at: 'undercroft', label: 'Go after the two big hands', then: [['it', 'Under one hand a folded blanket, and half a loaf. For him.']] },
      { do: 'give', at: 'quiet_watch', who: 'garrick_pell', what: 'a folded blanket', label: 'Take Corbin Pell his blanket', lines: [['garrick_pell', 'They got out? And never came to break my neck?'], ['hero', 'They think you were caught. They went up to save you.'], ['garrick_pell', 'Up there. For me.']] } ],
    end: ['I have given away all the blankets but three.', 'It is a long stair. They will be cold when I catch up with them.', 'I left my own door open. My hands wanted to lock it.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Blanket, Left on a Stair', slot: 'shoulders', text: 'For the man who had locked them in. They were afraid that he might be cold.' } },
    hour: 'Nights. I do not sleep. Lately it is because I am walking.', after: ['I am only folding. I shall be on the stair before it is light.'], book: 'Three people are on the long stair up through the castle: two who are going to save a man, and a little way below them the man, with blankets.' },

  // Every night there are nine minutes in which nobody walks on the city wall, and somebody at the Quiet Watch would like to sell them.  Leaves: respect, and a sore back.  A small conspiracy of people who say nothing.
  // True: the clock keeper holds the clock back so that people can get over, and is beaten for it, a stroke a minute; and she who asked was only trying whether one would talk.  Believed: a clock is broken.
  { id: 'c_clock', name: 'Nine Minutes', by: 'aveline_holt', at: 'quiet_watch', need: { lvl: 68 },
    offer: ['Every night, for nine minutes, nobody walks on the city wall.', 'I know every foot in this city. Those nine minutes are nobody\'s.', 'A hole in the watch, nine minutes wide. That is worth a great deal.', 'Find out whose it is, and I will sell it.'],
    yes: 'I will stand by the clock.', no: 'Let it be nobody\'s.',
    steps: [
      { do: 'listen', at: 'city_wall', who: ['hask_merrow', 'bertin_nel'], label: 'Listen under the tower clock', lines: [['hask_merrow', 'Nine minutes slow. Again.'], ['bertin_nel', 'It is an old clock, Lieutenant.'], ['hask_merrow', 'Nine lashes, then. I do enjoy this. My wife says it keeps me young.'], ['bertin_nel', 'They bill me for the strap. This is my third.']] },
      { do: 'find', at: 'city_wall', what: 'p_grandclock', as: 'open', label: 'Look inside the clock', lines: [['it', 'There is nothing wrong with it. Somebody has stuffed a shirt into the works.']], then: [['bertin_nel', 'My clock is slow, so they climb over. Old women, mostly. One had a handbag.'], ['bertin_nel', 'Three hundred and six. I keep count. So does my back.']] },
      { do: 'hold', at: 'city_wall', what: 'p_grandclock', sec: 45, label: 'Nine minutes. Keep the clock quiet', lines: [['bertin_nel', 'It wants to strike. Put your arm in. Not that one, if you need it.'], ['bertin_nel', 'One of them has stuck, on top. She is stout. Push, somebody!'], ['it', 'The last foot goes over. You take out your arm, and it strikes.']] },
      { do: 'meet', at: 'quiet_watch', who: 'aveline_holt', label: 'Tell Aveline Holt what you have heard', lines: [['aveline_holt', 'Well? Whose are they?'], ['hero', 'It is an old clock.'], ['aveline_holt', 'You lie very badly.']] } ],
    end: ['An old clock. What a pity. That cannot be sold.', 'A parcel has gone up to him. A shirt. It is thick, across the back.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Shirt in the Works', slot: 'chest', text: 'It holds a clock back by nine minutes a night. There are stripes in it that were not woven.' } },
    who: 'bertin_nel', hour: 'Nine minutes past midnight. You will find it quiet.', after: ['I hear nothing up on the wall. I hear it very clearly.'], book: 'The clock on the City Wall is nine minutes slow. At the Quiet Watch they will all tell you that it is a very old clock.' },

  // A blue dyer has bought every word that a yellow one has said for three years, and has never spoken to her. The last two who mixed were boiled.  Leaves: one would like to tell somebody about it.  A comedy of love, in two colours, and a vat.
  // True: she has been buying his. The same woman sells to both. And each has just dyed themselves for the other.  Believed: she does not know that he is there.
  { id: 'c_green', name: 'Blue, Yellow', by: 'jory_wick', at: 'quiet_watch', need: { lvl: 66 },
    offer: ['Fourpence a word. Three years I have bought. Mostly it is: mind the step.', 'She is yellow. I am blue. The last two who mixed were boiled.', 'Could you find out what colour she likes?'],
    yes: 'I will listen for it.', no: 'Ask her.',
    steps: [
      { do: 'listen', at: 'tanners_steps', who: ['lysa_fen', 'aveline_holt'], label: 'Listen by the yellow vats', lines: [['lysa_fen', 'Has he said anything today?'], ['aveline_holt', 'He said: fourpence. How he said it costs extra.'], ['lysa_fen', 'Tonight I am going into the blue. Then he will have to look.']] },
      { do: 'meet', at: 'tanners_steps', who: 'jory_wick', label: 'Tell Jory Wick', lines: [['jory_wick', 'Look! Yellow! I went in at dawn. It is piss. I went in smiling.'], ['hero', 'She has gone blue.'], ['jory_wick', 'Then it is as before. Only the other way round.']] },
      { do: 'order', at: 'tanners_steps', where: 'way', things: ['v_bell_vat', 'v_oss_tub', 'v_barr_bucket'], rhyme: 'Him in the blue, her in the yellow, and both out in the rain.', label: 'The vats, one after another: {n} of {of}', then: [['it', 'At the bottom of the old vat lie two skulls. Both are green.']] },
      { do: 'hold', at: 'tanners_steps', what: 'v_bell_vat', where: 'way', sec: 40, label: 'Keep both colours off the vat', lines: [['jory_wick', 'The blues are coming! They have brought the lid!'], ['lysa_fen', 'And the yellows have brought the firewood! Hit them with the paddle!'], ['it', 'Two people come up out of the vat, holding hands. They are green.']] } ],
    end: ['We are green. Both sides throw things. A brick got me in the teeth.', 'She said good morning. To me. It did not cost anything.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Green, More or Less', slot: 'gloves', text: 'The left is blue to the wrist and the right is yellow. They are green where they were held.' } },
    hour: 'Evenings, if it is dry. We come out patchy.', after: ['There are seven of us now. We have had to elect somebody.'], book: 'On the Tanners\' Steps there is a green door. Aveline Holt has lost her two best customers, and has sent them a kettle.' },

  // The clerk who asked the council, from what, would like it to be known that somebody asked.  Leaves: one thinks of a time when one asked a question, too.  A trial with one witness, and he is the accused.
  // True: he had a vote, and did not use it.  Believed (by him, for eleven years): he was the only one who stood up.
  // Beside chapter 9 of the long line: it comes after letter 9 has been read (after: l_through), and does not repeat it.
  { id: 'c_from', name: 'From What', by: 'iven_slate', at: 'quiet_watch', need: { lvl: 68, felled: ['barracks_ward'], after: ['l_through'] },
    offer: ['I was clerk to the council. I put one question. Only the one.', 'They voted to be made safe. I asked: safe from what?', 'It is all written down. The paper is still lying in the Arch.', 'I should like it to be known that somebody asked.'],
    yes: 'I will fetch the paper.', no: 'It is late to ask.',
    steps: [
      { do: 'slay', at: 'kings_mile', where: 'far', foe: 'red_cardinal', name: 'The Motion', title: 'Carried by Eleven', size: 1.3, with: 'candle_lich:3', trait: 'choir', rise: 'All in favour of having your head off?', fall: 'Carried! I said carried! Then why am I on the floor?', label: 'Get past the Motion, into the Arch' },
      { do: 'letter', at: 'kings_mile', hand: 'official', from: 'The minutes of the council of Phobos', text: 'The last sitting. Twelve men could vote. Twelve jars, eleven beans. For the motion, eleven. Against, none. In all that touches the safety of the city the clerk is the twelfth man. The clerk put a question. His jar is quite clean.' },
      { do: 'give', at: 'quiet_watch', who: 'iven_slate', what: 'the minutes', label: 'Take the minutes to Iven Slate', lines: [['iven_slate', 'There. Do you see? Somebody asked.'], ['hero', 'You had a vote.'], ['iven_slate', 'It was a very good question.'], ['hero', 'It was not a no.']] } ],
    end: ['No.', 'Eleven years I have been proud of it.', 'I have folded it small. It lies on top, where I shall see it.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Twelfth Bean', slot: 'amulet', text: 'Black. One puts it in the jar if one is against. It was in his waistcoat pocket the whole time.' } },
    hour: 'Whenever there is a vote. I shall be against, to be on the safe side.', after: ['Ask me something. I am practising. No.'], book: 'Iven Slate says no to everything now. He has been told that he is getting quite good at it.' },
];
