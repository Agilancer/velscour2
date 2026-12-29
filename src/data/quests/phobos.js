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
  osric_dell: { name: 'Osric Dell', job: 'Informer, at fair rates', look: 'thin man of forty with an honest face, a hat that was somebody else\'s, a spoon in the breast pocket, soup down the front', k: 'worker', model: 'folk_perrin', say: ['Lost someone? Describe the hat. We can haggle after.', 'I take my bribes hot, with bread.'] },
  jonas_quay: { name: 'Jonas Quay', job: 'Carter, into Phobos', look: 'round man in a tarpaulin, axle grease to the elbows, cheeks sucked in: he has no teeth and a sweet in his mouth', k: 'worker', model: 'folk_hale', say: ['Hear that squeal? Wheel wants greasing. Usually does the trick for passengers too.', 'I take folk to Phobos. Coming back, I give the horses their heads.'] },
  mother_ennet: { name: 'Mother Ennet', job: 'Expected in the third row', look: 'very small, very upright woman of eighty, black Sunday coat, handbag held in front of her with both hands, a tag with a number pinned on like a brooch', k: 'old', model: 'folk_hilda', say: ['Blow your nose. Here, keep it. I\'ve a clean one for the funeral.', 'Hubert went into the ground in good shoes. He\'d better be minding them.'] },
  wynn_hallard: { name: 'Wynn Hallard', job: 'Winchman, retired', look: 'big stooped man of seventy, a glove on the left hand and none on the right, thirty years of chain in both palms, never stands with his back to a winch', k: 'old', model: 'folk_ferris', say: ['Every chain has a bad link. Hear it? Once every turn.', 'Little bit of iron between a man and a great deal of bridge.'] },
  ysolt_fane: { name: 'Ysolt Fane', job: 'Sees things a little early', look: 'woman of fifty in a very good coat, buttoned up to the chin, turns her head towards people before they come in', k: 'merchant', model: 'folk_ottilie', say: ['I warned the captain he\'d lose his head. You should\'ve seen it laugh.', 'Nine minutes past. Best time to go over a wall.'] },
  // ---- the Pennyless
  tilda_cask: { name: 'Tilda Cask', job: 'The revolution, first chair', look: 'broad woman of fifty with her sleeves rolled up, ten large buttons on her waistcoat, stands with her face to the wall and talks out of the corner of her mouth', k: 'worker', model: 'folk_marta', say: ['Don\'t whisper in that ear. That ear reports to the guard.', 'We\'ll paint the streets red. Soon as we\'ve had a dry spell.'] },
  kel_dace: { name: 'Kel Dace', job: 'Receiver. Asks no questions', look: 'small, loud man in four waistcoats, keys and spoons sewn into the lining, counts on his fingers behind his back', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', say: ['No questions asked. Is it hot? Is it yours? Is that blood?', 'I buy lost goods. Sometimes they turn up still warm.'] },
  halen_sedge: { name: 'Halen Sedge', job: 'Carpenter, for doors not there', look: 'long grey man, pencil behind each ear, shavings in his beard, carries a table top on his back with the strap over his forehead', k: 'worker', model: 'folk_dain', is: 'npc_socket', say: ['I can hang a door in an hour. Getting a wall to agree takes longer.', 'Wood shrinks. Since when does stone?'] },
  doss_reed: { name: 'Doss Reed', job: 'Cobbler', look: 'bald man of sixty with nails between his lips, head on one side, always one hand up with some of the fingers folded down', k: 'worker', model: 'folk_quill', is: 'npc_armor', say: ['His left heel\'s worn through. See? He waits outside her house.', 'I can tell where you\'ve been. Lift a foot.'] },
  fenella_crust: { name: 'Fenella Crust', job: 'Bakes at midnight', look: 'stout woman, flour to the shoulders, burnt eyebrows, a ring of bread tins at her belt that she holds still when she walks', k: 'worker', model: 'folk_bess', is: 'npc_alchemist', say: ['Bite the crust first. There\'s a little something for you inside.', 'You can tell a great deal about a man by what he smuggles.'] },
  vessa_roof: { name: 'Vessa Roof', job: 'Guide, over the top', look: 'wiry woman of thirty, soot, bare feet with one ankle bandaged, a rope round her waist whose other end is made fast to a chimney pot', k: 'guard', model: 'folk_mira', say: ['Two steps chimney to chimney. Three miles by street.', 'Down there they check your papers. Up here it\'s your balance.'] },
  basil_lorne: { name: 'Basil Lorne', job: 'Polished stones for the dead', look: 'pink, healthy man of fifty in a mourning suit, a wreath over one arm, apologises with his eyebrows', k: 'worker', model: 'folk_cael', say: ['Doctor says I could live another thirty years. The swine.', 'Forty years polishing headstones. Never once had a customer ask the price.'] },
  // ---- the districts
  gamm: { name: 'Gamm', job: 'On the winch', look: 'what is left of the Winch-House Ogre when he sits: three metres of young man, the bars of the capstan grown through his shoulders, a winchman\'s glove far too small on one finger', k: 'worker', model: 'folk_ulf', size: 1.6, say: ['I\'ve got the chain. Go on. I won\'t drop it.', 'How many moments in a day? I got muddled.'] },
  giles_flint: { name: 'Giles Flint', job: 'Of Key Street', look: 'tidy man of fifty with no eyebrows, two good chairs roped to his back, ash in every crease and his shoes polished', k: 'worker', model: 'folk_finn', say: ['Look at the line of that fire. Dead straight, like a good hedge.', 'This bit of wall was our kitchen. See the hooks?'] },
  arla_lent: { name: 'Arla Lent', job: 'Had forty foundlings', look: 'woman of sixty with an apron full of spoons, a screwdriver on a string round her neck, holds the door half shut with her hip', k: 'worker', model: 'folk_greta', say: ['Forty spoons, forty mouths. I count both before I go to bed.', 'Every one of them draws me with a wooden spoon for a head.'] },
  calder_wisp: { name: 'Calder Wisp', job: 'Sixth floor', look: 'blind old man in two nightshirts, wax under his nails, an iron pot in his lap that he keeps warm with his hands', k: 'old', model: 'folk_tobin', say: ['Who\'s there? Set that down. I can hear your knees.', 'Even through this door I can feel the lantern on my toes.'] },
  hubert_ennet: { name: 'Hubert Ennet', job: 'Eighteen', look: 'dead man in a Sunday suit and very good shoes, a tag on one of them, stands to attention with his toes turned in', k: 'old', model: 'folk_tomas', say: ['Eighteen, present and buried!', 'I\'d be snug if I could just get these shoes off.'] },
  grave_serjeant: { name: 'The Grave Serjeant', job: 'Third row', look: 'dead serjeant with a spade under his arm like a cane, a board with tags on it, moss for a moustache', k: 'guard', model: 'folk_gorm', say: ['Down in two ranks! Anyone short a leg, pair off!', 'Gap in the third row. You there, how tall are you?'] },
  beric_korr: { name: 'Beric Korr', job: 'Serjeant of the curfew', look: 'heavy man in drill blue, one boot shining and one not, a shut lantern on his arm, breathes through his mouth', k: 'guard', model: 'folk_hale', say: ['It\'s curfew. You\'ve got one breath to explain those feet.', 'One dirty boot cost me my stripes. I keep the other spotless.'] },
  rilla_bray: { name: 'Rilla Bray', job: 'Bargewoman', look: 'drowned woman of forty in her good blouse, sleeves pinned up, a soup ladle, her hair moves as if there were still water round it', k: 'worker', model: 'folk_nell', say: ['Step aboard. Water\'s only up to the table.', 'Sit. No one leaves till Father\'s wiped his mouth.'] },
  nerin_bale: { name: 'Nerin Bale', job: 'Registrar of the Dead', look: 'dead official who hangs a hand\'s breadth over his chair and rises with every sentence, moss on the shoulders, sleeve guards, a stamp on a chain', k: 'royal', model: 'folk_halric', say: ['You\'ll need a number. We buried the last one with its owner.', 'I\'ve been dead six years. I\'m still owed sick pay.'] },
  edwin_harl: { name: 'Edwin Harl', job: 'Valet, to sixty', look: 'grey, very straight man in tails, one white glove and one darned with white, a dish cover on his fingertips, does not look down at what is spilt', k: 'worker', model: 'folk_tomas', say: ['Cook left with the family. Luckily the rats know their way around the kitchen.', 'At seven I decant the water. Sir prefers a little air in it.'] },
  unclaimed: { name: 'Somebody', job: 'Unclaimed', look: 'dead man standing in a sack that is tied over his head, a label at the neck, bare toes out of a hole at the bottom; hops', k: 'old', say: ['Excuse me. Could you loosen the string a touch?', 'Any sun out there? Bit brown in here.'] },
  osk: { name: 'Osk', job: 'Digs, and is paid by the hole', look: 'square man, clay to the armpits, a short spade and a folding rule, looks at everybody from the feet up', k: 'worker', model: 'folk_ulf', say: ['Three feet sticking out of that sack. Time and a half, I reckon.', 'Hold still. I\'m good to half an inch by eye.'] },
  benn_thorn: { name: 'Benn Thorn', job: 'Lamplighter', look: 'enormously tall young man with long wrists, a wick on a stick, singed fringe', k: 'worker', model: 'folk_finn', say: ['They took away my ladder. Had to put on another foot.', 'I light this end while the patrol puts out the other. Keeps us busy.'] },
  tavia_pence: { name: 'Tavia Pence', job: 'Knows when the watch changes', look: 'neat woman with a tollkeeper\'s cap and no watch, two fingers always on her own pulse', k: 'merchant', model: 'folk_brina', say: ['Eight breaths between whistles. Seven if you\'ve been running.', 'Inhale. Now cross. Exhale when you\'re through the door.'] },
  ena_blain: { name: 'Ena Blain', job: 'Sweeps the Stair', look: 'woman of fifty in a very plain apron with a very fine ring, a broom she has never worn out', k: 'worker', model: 'folk_marta', say: ['A broom gets you up any stair in Phobos. People make way.', 'Nobody owns this stair. I\'ve put in a claim with the dustpan.'] },
  // ---- the Quiet Watch
  aveline_holt: { name: 'Aveline Holt', job: 'Knows every tread', look: 'tall lean woman in felt from top to toe, one palm flat on the wall whatever she does, grey plait tucked in so that it cannot brush on anything', k: 'guard', model: 'folk_brina', say: ['Second patrol. Hear the limp? New boots on number three.', 'First secret\'s free. After that I charge by the syllable.'] },
  marra_finch: { name: 'Marra Finch', job: 'Night sentry', look: 'woman of thirty with enormous dry eyes that she has not shut for months, a knee in a splint, sits on a ladder', k: 'guard', model: 'folk_kestrel', say: ['Haven\'t blinked since the leaves fell. Don\'t mention it. Damn.', 'The whole watch heard what you called that stair.'] },
  iven_slate: { name: 'Iven Slate', job: 'Advocate. Clerk, formerly', look: 'narrow man of sixty with a chest of small drawers strapped on in front like a hawker\'s tray, inky cuffs, folds whatever comes into his hands', k: 'old', model: 'folk_zebulon', say: ['I keep every word. Some of the shorter ones have killed people.', 'Slower, please. I fold as you speak.'] },
  garrick_pell: { name: 'Corbin Pell', job: 'Gives out blankets', look: 'wide man of fifty with a gaoler\'s belt and no keys on it, red eyes, an armful of blankets held like a child', k: 'guard', model: 'folk_gorm', say: ['Dry end of the blanket goes round your feet. Trust me.', 'Can\'t sleep for the knocking. Can\'t sleep when it stops.'] },
  tovin_marsh: { name: 'Tovin Marsh', job: 'Was in for talking', look: 'thin cheerful man, very white, beard to the belt, one ear flattened from years against a wall', k: 'old', model: 'folk_cael', say: ['IS THIS A WHISPER? How about now?', 'Heard that through the wall. Never did catch the end.'] },
  una_leek: { name: 'Una Leek', job: 'Has saved up', look: 'small careful woman of fifty, wet shoes, a stocking full of coins held under her shawl with both arms', k: 'worker', model: 'folk_rowena', say: ['My husband was a man of few words. I miss every one.', 'Plenty of room next door. Dust hasn\'t even been disturbed.'] },
  corin_leek: { name: 'Corin Leek', job: 'Does not speak', look: 'big man of fifty who makes himself small, stands on the stair with a pair of dry shoes in his hand', k: 'worker', model: 'folk_dain', say: ['He tips his head in greeting.', 'A pair of dry shoes dangles from his fingers. Too small for him.'] },
  jory_wick: { name: 'Jory Wick', job: 'Stirs the blue', look: 'lanky young man, blue to the ears, one white eyelid where he shut it in time, fourpence in his fist', k: 'worker', model: 'folk_finn', say: ['Blue takes woad and piss. Yellow\'s cheaper. We don\'t mix.', 'They swear it comes off in the bath. I\'ve had three this year.'] },
  lysa_fen: { name: 'Lysa Fen', job: 'Stirs the yellow', look: 'sturdy young woman, yellow to the shoulders, hair tied up in a sock, paddle twice her height', k: 'worker', model: 'folk_ilse', say: ['All he ever says to me is how much.', 'Watch that step. That\'s how I did my hair.'] },
  hask_merrow: { name: 'Hask Merrow', job: 'Lieutenant of the wall', look: 'correct young officer, gloves, a pocket watch in one hand and a strap with nine knots in the other', k: 'guard', model: 'folk_odo', say: ['Back for the roast at six. Such thin slices, says my wife.', 'I switch hands every other stroke. Keeps the wrist supple.', 'Their clock\'s wrong. Mine has the King\'s seal.'] },
  bertin_nel: { name: 'Bertin Nel', job: 'Keeps the tower clock', look: 'slight man of sixty in a nightcap, moves as if his shirt were made of glass, oil can', k: 'worker', model: 'folk_quill', say: ['Old gears. What can you do? That\'s what I tell him.', 'I sleep face down these days.'] },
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
    offer: ['Don\'t move. I\'ve just sold your whereabouts to the patrol.', 'Got a bowl of soup for you. Still hot, look.', 'They\'ll be here before the fat sets.', 'Would you mind fighting them by the pot? I gave my word.'],
    yes: 'I\'ll serve the bastards.', no: 'Choke on it.',
    steps: [
      { do: 'hold', what: 'h_cauldron', where: 'gate', sec: 40, label: 'Defend the soup pot', lines: [['osric_dell', 'Here they come! Stand on something. I said you were bigger.'], ['osric_dell', 'Careful with that one\'s guts. He\'s got my spoon in his belt.'], ['osric_dell', 'You\'re alive. That\'s a first.']] },
      { do: 'find', what: 'v_satchel', where: 'here', as: 'open', label: 'Open Osric\'s satchel', lines: [['it', 'Four hats. Different sizes, brushed clean, each with a name stitched inside.']] } ],
    end: ['Those belonged to the others I sold.', 'I pick the ones I reckon can fight their way out.', 'Four times I\'ve been wrong. Sundays I brush their hats.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Bowl, Still Warm', slot: 'offhand', text: 'The going rate for one hero, standing up. He has left you the half with the meat in it.' } },
    hour: 'Supper time. I am generally somewhere near a pot.', after: ['You fetched a good price. Worth every drop.', 'Bet I could get a roll thrown in next time.'], book: 'Osric sold my hide for soup. Four previous customers left their hats behind. He\'s taken all four back to Phobos.' },

  // A carter has lost an old lady: she lay down in a nice coffin, and they have hung it up.  Leaves: one is fond of her, and sits up straight.  A farce among coffins.
  // True: she is on her way to her own grave, in the best of health, because she likes to be early.  Believed: one is rescuing somebody from the dead who wants to live.  Goes on in c_nineteen.
  { id: 'c_lie', name: 'A Lie-Down', by: 'jonas_quay', at: 'hanging_ossuary',
    offer: ['Help me get my passenger down! I stopped to fix the wheel.', 'Mother Ennet climbed into a coffin for a nap.', 'The ossuary crew hung it up with the rest.', 'Try the lids. If she complains, that\'s her.'],
    yes: 'I\'ll check the coffins.', no: 'Give her another minute.',
    steps: [
      { do: 'find', what: 'v_oss_coffin', n: 3, as: 'open', wakes: 'casket_hand:2', label: 'Check the hanging coffins {n}/{of}', lines: ['A nail scratches back. It snaps off halfway through your name.', 'Coiled rope fills this one. It makes room for you.', 'Two voices swear at you. From the next coffin, "Over here, you fool!"'] },
      { do: 'lead', who: 'mother_ennet', where: 'side', to: 'end', label: 'Escort Mother Ennet back to the cart', lines: { up: 'Fourth coffin, dear. You might have tried the one that was shouting.', on: ['My neighbour had a lovely cough. Lost it on Sunday, poor thing.', 'Stop waving that leg about unless it\'s yours.'], fear: 'Elbows in! You\'ll have someone\'s eye out. Somebody else\'s, I mean.', out: 'Jonas! Did you roll this cart in something while I slept?' } } ],
    end: [['mother_ennet', 'I\'m bound for Phobos. Grave nineteen, right next to my Hubert.'], ['hero', 'You look pretty lively for a burial.'], ['mother_ennet', 'I like to arrive early. Sweet? Mind the striped ones.'], 'She pays me in those. I had teeth at the start.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Boiled Sweet', slot: 'amulet', text: 'Peppermint, and a little handbag. It lasts for as long as one does not complain.' } },
    hour: 'The small hours. I am up with the wheel in any case.', after: ['She thinks you\'re looking thin. She\'s known you an hour.'], book: 'Mother Ennet got her nap. Now she\'s off to Phobos to claim her grave, with enough luggage for a week.' },

  // An old winchman asks somebody to hold a chain for a moment, and then stands there and does nothing at all.  Leaves: a cold hand on the neck.  A ghost story without a ghost.
  // True: there is nobody under the bell. He left a lad on a chain like that, in Phobos, and has to know how long a person holds on.  Believed: a bell is about to fall on somebody.  Goes on in c_moment.
  { id: 'c_pin', name: 'Take Hold of This', by: 'wynn_hallard', at: 'bellfounders_yard',
    offer: ['Grab the chain! The pin\'s come loose.', 'There\'s a man under that bell.', 'I\'ll find another pin. Whatever you do, don\'t let go.', 'Just for a moment, mind.'],
    yes: 'I\'ve got it.', no: 'Get another pair of hands.',
    steps: [
      { do: 'hold', what: 'v_bell_hung', where: 'gate', sec: 60, label: 'Hold the bell up by its chain', lines: [['it', 'Wynn pats his pockets. Slowly.'], ['it', 'He\'s stopped searching.'], ['it', 'You follow his gaze. He\'s been watching your hands.']],
        then: ['You held on.', ['hero', 'Some bloody long moment.'], 'Nobody\'s under there. I needed to see how long you\'d last.', 'Years back in Phobos, I asked a lad to do the same.'] },
      { do: 'take', what: 'a winch pin', n: 1, rate: .3, label: 'Take a winch pin from a foe', on: ['Help me get a pin for his winch. The foundry crew carry spares.'] } ],
    end: ['That\'s the size. I could fit it blind.', 'I\'ve spent years telling myself the lad must have let go.', 'I\'m going back to Phobos. Catch me up there.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Winchman\'s Left Glove', slot: 'gloves', text: 'The right one is still in Phobos. He remembers taking it off, so as to wave.' } },
    hour: 'Six to seven. I say it beforehand now.', after: ['Just a breath. Then I\'ll start walking.'], book: 'Wynn tested my grip under a bell. He\'s taking a new pin to Phobos, where he once left a lad holding a chain.' },

  // A woman has seen the hero dead in the snow, hates to be wrong, and asks whether one would mind lying down.  Leaves: warmth, and an appetite.  A comedy that was a matter of life and death.
  // True: she saw herself, and hoped that somebody else in her coat would do.  Believed: it is about the hero, and she is a vain old fraud.
  { id: 'c_snow', name: 'Lie Down, Please', by: 'ysolt_fane', at: 'frozen_ossuary',
    offer: ['Would you lie down in the snow? Just there by the stone.', 'I see things before they happen.', 'Tonight I saw you dead, face down in a splendid coat.', 'I\'d hate to break a perfect record.'],
    yes: 'I\'ll play dead.', no: 'Keep guessing.',
    steps: [
      { do: 'stay', who: 'ysolt_fane', where: 'gate', pose: 'lie', sec: 16, label: 'Lie face down beside the tall stone', lines: [['ysolt_fane', 'Here, put my coat on. I saw those exact buttons.'], ['ysolt_fane', 'Arms out. Try to look a little less promising.'], ['hero', 'I can\'t get the buttons done up.'], ['ysolt_fane', 'I was afraid you\'d notice.']] },
      { do: 'slay', foe: 'breath_thief', name: 'The One Sent to Fetch Her', title: 'Never Late', where: 'gate', with: 'rime_bones:3', trait: 'grows', rise: 'Seven sharp! One corpse due! Every extra makes me stronger!', fall: 'Right coat! Wrong bloody corpse!', label: 'Get up and kill the collector' } ],
    end: ['He came for me. That was my body in the snow.', 'I\'ve seen it since I was six. You looked like you could get up.', 'And now... what\'s for supper? Wait. Let me be surprised.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Ring, Seen Too Early', slot: 'ring', text: 'She saw you wearing it years ago and never knew where you had it from. So she has given it to you.' } },
    hour: 'Breakfast. I have never yet been surprised at breakfast.', after: ['It\'s you! I didn\'t know you\'d come!', 'Somebody turned that corner and I jumped a foot. Wonderful.'], book: 'I wore Ysolt\'s coat and cheated her death. She\'s taken to walking into doors for the sheer surprise of it.' },

  // ========================================================================== the Pennyless
  // The winchman has got as far as the wall behind which the chain is still being held, and no further.  Leaves: one would like to take somebody by the hand.  A tragedy that ends with two men on a bench. Closed to jokes from the moment the ogre is on his knees.
  // True: the ogre of the winch-house is the lad. He has held the bridge up for eleven years, because he was told it would only be a moment, and nobody came to relieve him.  Believed: something has eaten the lad and sits in his place. One fights him first, and climbs his stairs afterwards.
  { id: 'c_moment', name: 'Only a Moment', by: 'wynn_hallard', at: 'pennyless', need: { done: ['c_pin'], lvl: 61 },
    offer: ['Hear that click? Bridge chain slipping a tooth.', 'Gamm must still be holding it. I said I\'d fetch help.', 'I brought that pin we found, but I can\'t face him.', 'Will you take it through the Barbican for me?'],
    yes: 'I\'ll take Gamm the pin.', no: 'Come when you\'re ready.',
    steps: [
      { do: 'guardian', at: 'marches_gate', label: 'Defeat the ogre at the winch', then: [['it', 'The ogre sinks to his knees, one huge fist clamped around the chain.']] },
      { do: 'follow', at: 'marches_gate', label: 'Trace the marks by the winch {n}/{of}', signs: [['v_ink_tally', 'One scratch for every hour. The first row starts at a boy\'s shoulder.'], ['v_ink_tally', 'Days now. You\'d need a ladder to reach the last few.'], ['t_rubble_a', 'Broad grooves in the stair walls. His shoulders grew into them.']] },
      { do: 'stay', at: 'marches_gate', who: 'gamm', where: 'end', sec: 14, label: 'Fit the pin and sit with Gamm', lines: [['gamm', 'Come to take my place?'], ['hero', 'Yes. You can rest now.'], ['gamm', 'Tell Wynn I held on. Even when my nose itched.'], ['gamm', 'All that out there is Phobos? I\'d only seen the wall.']] } ],
    end: ['I lied about fetching help. I ran.', 'Gamm still won\'t trust the pin. So I\'ve put my hands beside his.', 'I\'ll take the next turn.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Other Shift', slot: 'shoulders', text: 'Two bars of a winch, bent to the shape of a pair of shoulders. It took years. Nobody had measured him.' } },
    who: 'gamm', hour: 'Nights. I am up. Is there somebody after me?', after: ['Gamm\'s got it while I get our soup.'], book: 'Gamm grew into the ogre at the winch, waiting for help. Wynn finally took a turn. The bridge held.' },

  // Nine people are waiting for a tenth, so that the revolution can begin.  Leaves: one counts the people in the room, and then once more.  A joke with a cart waiting at the end of it.
  // True: there are ten of them. Each has counted the others. Kel Dace has known it for two years and tells the serjeant nine, for at ten the cart comes.  Believed: the tenth has been bought off, by Kel Dace.
  { id: 'c_nine', name: 'Nine of Us', by: 'tilda_cask', at: 'pennyless', need: { lvl: 63 },
    offer: ['Keep facing that wall. You\'re surrounded by a revolution.', 'Nine of us here. We swore we\'d rise when we had ten.', 'Our tenth man left for the meeting two springs ago.', 'Find out what\'s keeping him. Kick it loose.'],
    yes: 'I\'ll track him down.', no: 'I heard nothing.',
    steps: [
      { do: 'follow', at: 'cinder_quarter', label: 'Track the missing rebel {n}/{of}', signs: [['v_satchel', 'An overnight bundle lies abandoned, still tied.'], ['w_black_dagger', 'A knife honed for the uprising. Sold for a handsome sum.'], ['h_stall_red', 'The price is chalked beneath a penny. Kel Dace signs his deals that way.']] },
      { do: 'listen', at: 'chainmarket', who: ['kel_dace', 'beric_korr'], label: 'Eavesdrop on Kel and Beric Korr', lines: [['beric_korr', 'How strong\'s the rebellion tonight, Kel?'], ['kel_dace', 'Nine. Still nine, I swear.'], ['beric_korr', 'Ten means arrests. I\'ll have to bring the cart.'], ['kel_dace', 'Why do you think I keep saying nine?']] },
      { do: 'choose', at: 'pennyless', label: 'Count the rebels back at the Pennyless', title: 'You have counted them', lines: [['it', 'Ten rebels face the wall. Each one counts the others and gets nine.']], opts: [
        { name: 'Tell them there are ten', line: 'Give the signal. The watch will come in force.', flag: 'ten_rose', say: [['tilda_cask', 'Rubbish! I counted every last one of... Oh, hell.']],
          steps: [{ do: 'hold', at: 'barracks_ward', what: 'h_lamp_post', where: 'way', sec: 50, label: 'Keep the barracks lamp dark', lines: [['it', 'Ten hands tug at the lamp. A whisper of triumph as it goes dark.'], ['beric_korr', 'I can count in the dark, you bastards! Get the cart!'], ['tilda_cask', 'Blood in the streets! Oh God, that\'s ours. RUN!']] }],
          end: ['We gave the ward one whole night without watchlights.', 'Eight of us got home. We don\'t count aloud any more.'], hour: 'Ten. It was their hour.', book: 'Two never came back from the night we put out the lamp. The rebels still set ten places.' },
        { name: 'Say nothing', line: 'Leave the rebels waiting and safe from arrest.', usual: true, flag: 'still_nine', say: [['tilda_cask', 'Nothing? Roads must be bad this year.']] } ] } ],
    end: ['Nine again tonight. We\'ll wait.', 'Kel bought the whole room a drink. Wouldn\'t tell us why.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Button for the Tenth', slot: 'amulet', text: 'They had ten made. There was always one left over, and it never struck anybody as odd.' } },
    hour: 'Half past nine. We would say ten, but there are not enough of us.', after: ['Face the wall and whisper, love. They listen.'], book: 'All ten rebels are alive and well, waiting for the tenth to arrive.' },

  // Six of them go up to the castle after all, behind table tops, and somebody has to walk in front.  Leaves: a lump in the throat, over bread.  How a revolution ends when it goes well. Closed to jokes from Kel's table on.
  // True: the gate was never locked, only nobody had pulled; and what they wanted was to eat their supper aloud.  Believed: this is an assault.  (The six, the tables, the gate: the card of the Castle Approach.)
  // Two lines are only heard by whoever has done something for them: ten_rose (c_nine) and m_bread_arrived (marches, m_cart).
  { id: 'c_tables', name: 'Six Tables', by: 'halen_sedge', at: 'pennyless', need: { done: ['c_nine'], felled: ['city_wall'], lvl: 69 },
    offer: ['Mind the varnish. These six tables are our shields.', 'We\'re marching on the castle gate. Kel\'s coming to keep count.', 'Walk us up the hill. Keep the archers busy.', 'With luck they\'ll think we\'re moving house.'],
    yes: 'I\'ll cover the tables.', no: 'Wait for nightfall.',
    steps: [
      { do: 'hold', at: 'castle_approach', what: 'p_table', where: 'way', sec: 60, on: [{ if: 'ten_rose', who: 'it', say: 'Two more survivors set a seventh table at the foot of the hill.' }, { if: 'm_bread_arrived', who: 'halen_sedge', say: 'We made one out of bread. So far it\'s outlasted the oak.' }], label: 'Defend the tables on the climb', lines: [['halen_sedge', 'Heads down behind the leaf! Arrows!'], ['tilda_cask', 'Charge! Sorry. Charge very quietly.'], ['it', 'One table tips. A shaft has pierced all four of Kel\'s waistcoats.']] },
      { do: 'stay', at: 'castle_approach', who: 'kel_dace', where: 'way', sec: 12, label: 'Stay with the wounded Kel', lines: [['kel_dace', 'How many still behind the tables? Just this one question.'], ['hero', 'Five.'], ['kel_dace', 'Six, counting me. Easy to leave yourself out.']] },
      { do: 'lead', at: 'castle_approach', who: 'halen_sedge', where: 'way', to: 'end', label: 'Escort Halen to the castle gate', lines: { up: 'Five of us left. Keep walking or we\'ll start counting again.', on: ['Don\'t tip it! All the cutlery\'s in that drawer.'], out: 'I\'ve got a saw for the gate. Hang on. What\'s this handle do?' } } ],
    end: ['Turns out the gate opens outwards. Nobody ever tried pulling.', 'Tilda asked for bread at supper. Out loud. We all hit the dirt.', 'Then someone passed the bread.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Half a Table, with a Drawer', slot: 'offhand', text: 'It has stopped two hundred arrows. There are still four forks in the drawer.' } },
    hour: 'Supper. We lay for six. Five of us are hungry.', after: ['We eat in the open now. I\'m learning to like the racket.'], book: 'Five rebels ate at the castle gate and spoke out loud. Kel\'s empty chair makes six.' },

  // A cobbler hears his son go over every night, by the heels, and would like him to lift his feet.  Leaves: one is quiet for a while.  A tragedy in thirteen nails.
  // True: the four of the patrol are nailed to one plank by their boots, and it was the father who made the plank, and gave the nails, on order.  Believed: the boy has gone over to the guard and is ashamed to look in.
  { id: 'c_heel', name: 'Third Pair from the Left', by: 'doss_reed', at: 'pennyless', need: { lvl: 66 },
    offer: ['Listen to the patrol. Third pair of boots, that\'s my boy.', 'Four men up there, but only his heels have a brass nail.', 'Hear it scrape? He\'ll wear straight through.', 'Find him in the Barracks Ward. Tell him to lift his feet.'],
    yes: 'I\'ll follow the patrol.', no: 'Let him march.',
    steps: [
      { do: 'follow', at: 'barracks_ward', label: 'Follow the brass nail marks {n}/{of}', signs: [['v_barr_marker', 'Four sets of prints. A fleck of brass gleams in the third.'], ['v_barr_post', 'All eight heels stopped together. No one shifted his weight.'], ['v_barr_gate', 'They turned like a gate on a hinge. One man went backwards.']] },
      { do: 'slay', at: 'barracks_ward', where: 'way', foe: 'uc_footman', name: 'The Night Patrol', title: 'four men, in step', with: 'uc_footman:3', trait: 'tether', size: 1.15, rise: 'One board! Four men! Left, right, left!', fall: 'Ranks... broken.', label: 'Break the tether and stop the patrol',
        then: [['it', 'A plank joins four pairs of boots, nails driven out through the soles.'], ['it', 'The third pair has one brass nail.']] },
      { do: 'give', at: 'pennyless', who: 'doss_reed', what: 'the third pair, and the plank', label: 'Return the boots to Doss Reed', lines: [['doss_reed', 'My boy\'s heels. See that shine?'], ['doss_reed', 'Hell, I made that board too. They said it was for a shop window.'], ['doss_reed', 'I even gave them my best nails.']] } ],
    end: ['No marching tonight.', 'All those years telling him to lift his feet. How could he?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Thirteen Nails, One Brass', slot: 'boots', text: 'Thirteen small nails in each heel, and one of them brass. The long ones, through the sole, are his father\'s work as well.' } },
    hour: 'At night, about when they used to go over.', after: ['Slippers only now. Soft soles. No nails.'], book: 'I brought Doss his son\'s boots, still nailed to the patrol\'s plank. He makes slippers now.' },

  // On a plate at the baker's lies a key that was to break somebody out of gaol. It has come back again.  Leaves: a grin.  A comedy of catering, with a man in it who is strung with himself.
  // True: the Bride has locked herself in, on account of the suitors; the bolt is on her side; she only wants the bread, and it wants salt.  Believed: something is wrong with the key.
  { id: 'c_salt', name: 'What Is Wrong with the Key', by: { thing: 'l_gaolers_key', where: 'gate', line: 'A key gleams on a clean plate. The rim is thick with crumbs.' }, at: 'pennyless', need: { lvl: 67 },
    offer: [['fenella_crust', 'Thirty loaves for the Bride in the Sealed Gaol. A key in every one.'], ['fenella_crust', 'She eats the bread and sends the key back every bloody time.'], ['fenella_crust', 'Take her a fresh one. Ask why she won\'t use it.']],
    yes: 'I\'ll make the delivery.', no: 'Try baking a file.',
    steps: [
      { do: 'carry', at: 'undercroft', what: 'v_creel', name: 'A warm loaf in a basket', rule: 'whole', label: 'Keep the loaf whole on the way to gaol', lines: { up: 'As the warm loaf passes, each door opens just wide enough to sniff.', hurt: 'There goes the crust.', out: 'Thirty loaves\' worth of crumbs line the sill.' } },
      { do: 'lair', at: 'undercroft', where: 'far', lair: 'bride_gaol_lair', label: 'Enter the Sealed Gaol', then: [['it', 'The Bride takes the loaf and bolts the door from inside.'], ['it', 'A suitor still plucks his lute. He\'s used his own guts for strings.']] },
      { do: 'find', at: 'undercroft', where: 'far', what: 'v_mill_dish', as: 'open', label: 'Check the returned plate', lines: [['it', 'There\'s the key again. Two words in jam beside it. MORE SALT.']] } ],
    end: [['fenella_crust', 'Bolted from inside? Then what\'s wrong with my key?'], ['hero', 'It\'s your bread. Needs salt.'], ['fenella_crust', 'A whole year trying to spring her and I\'m the bloody cook!']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Key with Caraway', slot: 'ring', text: 'It opens the cell from the inside. She tried it once, looked out, and shut the door again.' } },
    who: 'fenella_crust', hour: 'Midnight. The dough is up then, and so am I.', after: [['fenella_crust', 'Turnkey ate one by mistake. You can unlock him through his arse.']], book: 'The prisoner at the Sealed Gaol could leave whenever she likes. She sent back the key and ordered a second loaf.' },

  // Six families have one candle, and tonight nobody can carry it up to them; and something on the stairs lives by breathing in.  Leaves: warm hands.  A good deed that nobody must hear of.
  // True: the man on the sixth floor is blind. He takes his turn so as to pick off the drips and dip the candle again; that is why it has lasted.  Believed: it is six times the same small light.
  { id: 'c_candle', name: 'The Candle Goes Up', by: 'vessa_roof', at: 'pennyless', need: { lvl: 63 },
    offer: ['I need someone with two sound ankles for the Lean.', 'Six families there, one candle. I carry it up the stairs each night.', 'Now I\'m stuck on this rope. Can you take tonight\'s turn?', 'Shield the flame. Something on the stairs has terrible breath.'],
    yes: 'I\'ll take the candle.', no: 'I can\'t climb tonight.',
    steps: [
      { do: 'carry', at: 'rookeries', what: 'p_candle', name: 'The candle of the Lean', rule: 'lit', label: 'Bring the candle to the Lean alight', lines: { up: 'A shutter opens overhead. Someone\'s watching for the light.', hurt: 'A whiff of onions. The flame dies.', out: 'The first family is waiting at the door.' } },
      { do: 'find', at: 'rookeries', where: 'end', what: 'p_candle', n: 5, as: 'light', wakes: 'breath_thief:1', label: 'Share the light on each floor {n}/{of}', lines: ['One flight up. A seamstress threads six needles in seconds.', 'Two. A man reads a page and lays his bookmark down.', 'Three. A man living alone puts a neat parting in his hair.', 'Four. They spend their turn looking at each other.', 'Five. A toe wiggles through a boot. The room erupts in laughter.'] },
      { do: 'meet', at: 'rookeries', who: 'calder_wisp', where: 'end', label: 'Visit Calder on the sixth floor', lines: [['calder_wisp', 'Pass it here. You can blow it out. Lost my sight years ago.'], ['hero', 'What do you use it for?'], ['calder_wisp', 'I melt the drips and dip the wick. Good as new.'], ['calder_wisp', 'Keep it quiet. Last thing I need is five floors of thanks.']] } ],
    end: ['It made it all the way up, then?', 'Funny how that candle never gets shorter.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Drip from the Sixth Floor', slot: 'amulet', text: 'It is older than most of the stairs, and has been a candle three thousand times.' } },
    who: 'calder_wisp', hour: 'After the fifth floor has had it. My hands are warm then.', after: ['Every night someone tells me how bright that wick burns.'], book: 'Calder gathers up the wax on the sixth floor. He\'s the only one in the Lean who knows why their candle lasts.' },

  // A man in the best of health would like to be dead, on paper, because the dead do not pay for the rain.  Leaves: pure pleasure.  A farce that goes round in a circle.
  // True: the Registrar himself is dead and has never stamped his own card; and the dead lose their room.  Believed: once he is dead he will have peace. (One meets somebody first who is dead and was never stamped. He still pays.)
  { id: 'c_late', name: 'The Late Basil Lorne', by: 'basil_lorne', at: 'pennyless', need: { lvl: 67 },
    offer: ['Could you get me declared dead? I\'m sick of paying for rain.', 'Phobos taxes the living for light and rope too. Dying\'s a bargain.', 'My wife\'s made a wreath. I\'ve even carved my own marker.', 'But the Registrar took one look at my cheeks and sent me packing.'],
    yes: 'I\'ll see to the paperwork.', no: 'You do look disgustingly fit.',
    steps: [
      { do: 'slay', at: 'mages_rise', where: 'way', foe: 'dead_letter', name: 'One Who Was Never Stamped', title: 'Still Being Billed', size: 1.35, trait: 'lamp', rise: 'Out of the light, I\'m untouchable! They can\'t even see to bill me!', fall: 'Bastards will bill me for the stain!', label: 'Lure the unstamped dead into the light' },
      { do: 'meet', at: 'mages_rise', who: 'nerin_bale', where: 'side', label: 'Speak to Nerin, Registrar of the Dead', lines: [['nerin_bale', 'Man came in last week carrying his head. Sent him back for a witness.'], ['nerin_bale', 'In Phobos you\'re alive till I stamp your card.'], ['hero', 'You\'ve got moss growing on your face.'], ['nerin_bale', 'Comes with the office.']] },
      { do: 'find', at: 'mages_rise', where: 'here', what: 'v_barr_file', as: 'open', label: 'Search the register of deaths', lines: [['it', 'Nerin Bale. First card in the drawer, still waiting for a stamp.']], then: [['nerin_bale', 'Mine? All those years paying tax! Put it through with Basil\'s.']] },
      { do: 'order', at: 'mages_rise', where: 'here', things: ['v_ink_press', 'v_ink_jar', 'v_ink_bell'], rhyme: 'Press both names, ink both debts, ring the bell to lay them to rest.', wrong: 'dead_letter:2', label: 'Register both deaths {n}/{of}' } ],
    end: ['I\'m officially dead. Saved a fortune the first day.', 'Then they took our room. Married couples only, they said.', 'So I married my widow under a new name.', 'Poor sod pays for light, rope and rain.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Wreath of Basil Lorne', slot: 'helm', text: 'It has been worn once, by a stake. He stood in the second row and was very moved.' } },
    hour: 'Mornings, as Lorne. In the evenings I am the other one.', after: ['Basil? Dreadful loss. I live here now.'], book: 'Basil died on paper to escape the taxman. His widow\'s new husband looks remarkably like him and owes the same taxes.' },

  // The informer has sold the hero again, for a coat, and has turned something else down.  Leaves: one looks at him twice.  The middle of his story: somebody finds out that there is something he does not sell.
  // True: the Bailiff wanted the door of the Pennyless. Osric sold him the hero instead, and has to pay himself if the hero gets away.  Believed: he has gone up in the world, and one is what it cost.
  // One line is only heard once the bread of the Red Marches has come through (m_bread_arrived).
  { id: 'c_coat', name: 'Sold, for a Coat', by: 'osric_dell', at: 'pennyless', need: { done: ['c_soup'], lvl: 62 },
    offer: ['Sit down. I\'ve sold you again. This time I got a coat.', { if: 'm_bread_arrived', say: 'Help yourself to bread. Came down the narrow road with two drivers.' }, 'The bailiff wanted something else. I convinced him you\'re worth more.', 'Meet him in the Rookeries once he\'s counted out the fee.', 'Fair warning. He collects in person.'],
    yes: 'I\'ll collect his head.', no: 'Give him back the coat.',
    steps: [
      { do: 'wait', places: 1, label: 'Clear one area while the bailiff counts' },
      { do: 'slay', at: 'rookeries', where: 'far', foe: 'red_bailiff', name: 'Crane Mottle', title: 'Bailiff of the Rent Office', with: 'flayed_watchman:2', trait: 'debt', rise: 'Every blow earns interest! One good smack and I\'ll call it square.', fall: 'He swore you were sick! I want my coat back!', label: 'Defeat Crane Mottle in the Rookeries',
        then: [['it', 'Small print on the bill. If you escape, the man in the hat pays.']] } ],
    end: ['He wanted the way into the Pennyless. I gave him you instead.', 'Turns out there is a price I won\'t take.', 'Here. Keep the coat. I can\'t sleep in it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Coat Bought with You', slot: 'chest', text: 'Good wool, and one owner before you. He had it on for a single evening, and kept looking behind him.' } },
    hour: 'Late, when the door has been shut. Somebody ought to see that it is.', after: ['Freezing, thanks. Quite the novelty.', 'Funny how quiet trade gets when you turn down a bailiff.'], book: 'Osric gave me the coat he sold me for. The Rent Office is down one bailiff and still hasn\'t found the door to the Pennyless.' },

  // ========================================================================== the other districts
  // A man would only like to know why the fire has burnt his street twice, and everybody else once.  Leaves: one does not know whether one did right.  An inquiry, a tug of war with a fire, and then a question. Both ends are closed to jokes.
  // True: a woman with forty sleeping children hung her own street's plate in his. (All forty got out, and grew up.)  Believed: the fire has made some mistake.
  { id: 'c_twice', name: 'Key Street Burnt Twice', by: 'giles_flint', at: 'cinder_quarter',
    offer: ['Can you find out why the fire took our street twice?', 'It reads the street signs and burns each one in turn.', 'Second time round my wife went back for the chairs. She never came out.', 'I need to know what we did wrong.'],
    yes: 'I\'ll check the signs.', no: 'I can\'t help with this.',
    steps: [
      { do: 'follow', label: 'Inspect the street signs {n}/{of}', signs: [['h_signpost', 'A key on blue enamel. Two layers of ash on the sill below.'], ['h_signpost', 'At the far end of Key Street another sign shows a goose.'], ['h_lamp_post', 'Next street over, the walls are clean. Four screw holes mark a missing sign.']] },
      { do: 'hold', what: 'h_signpost', where: 'way', sec: 45, label: 'Hold the sign against the fire', lines: [['it', 'Flames curl round the plate, tracing each letter.'], ['giles_flint', 'Goose? This is Key Street! It\'s always been Key Street!'], ['it', 'You hold fast. The fire loses its place and doubles back.']] },
      { do: 'meet', who: 'arla_lent', where: 'side', label: 'Find who lives by the screw holes', lines: [['arla_lent', 'The night it called for Goose Street, forty orphans slept under my roof.'], ['arla_lent', 'I put our sign on Key Street. They told me everyone was out.'], ['hero', 'Giles lost his wife.']] },
      { do: 'choose', title: 'The goose hangs in Key Street', lines: [['arla_lent', 'They\'re grown now. I keep the beds made in case anyone comes back.']], opts: [
        { name: 'Carry the goose home', line: 'Return the sign. Arla\'s house will burn and Giles won\'t know why.', usual: true, say: [['arla_lent', 'I can show you where the screws go.']] },
        { name: 'Tell him about the goose', line: 'Let Giles decide whether to keep the sign that cost him his wife.', say: [['arla_lent', 'He can come and see the beds. I\'ll leave the door open.']], end: ['Forty children asleep in there?', 'My wife would\'ve held the ladder for her.', 'I cleaned the soot off the goose. It stays here.'], hour: 'Any night on which it does not say Goose. Then I have to see to the chairs.', book: 'Giles chose to keep both signs. When he hears the fire call for Goose Street, he carries the chairs out and waits.' } ] } ],
    end: ['The fire passed us by. Just a mistake, then.', 'I heard Goose Street lost a house full of empty beds. Forty of them.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Goose on Blue Enamel', slot: 'offhand', text: 'It hung in the wrong street for years, and forty people grew up behind it.' } },
    hour: 'Early. I am used to smelling whether it is ours.', after: ['I keep the chairs close to the door.'], book: 'I returned the sign without telling Giles. The fire took the empty beds in Goose Street. Arla saved all forty spoons.' },

  // Every night the dead of the third row are called, and when it comes to her number her husband says: never here. Tonight they have sent somebody to fetch her.  Leaves: a warm face.  A love story at roll call, with a box.
  // True: he denies her so that nobody goes to fetch her.  Believed (by her): he is ashamed of her.  (Nineteen, never here: the guardian of the Bone Yards says so when he falls. This is why.)
  { id: 'c_nineteen', name: 'Nineteen', by: 'mother_ennet', at: 'bone_yards', need: { done: ['c_lie'] },
    offer: [{ if: 'c_soup', say: 'Sold for soup? I\'d have held out for a nice ham.' }, 'Every night the dead call roll. Hubert\'s eighteen. I\'m nineteen.', 'When they call my number, my husband says I was never there.', 'Forty years I was there! Go hear him say it.'],
    yes: 'I\'ll listen at roll call.', no: 'Talk to him first.',
    steps: [
      { do: 'listen', where: 'side', who: ['grave_serjeant', 'hubert_ennet'], label: 'Overhear the third row\'s roll call', lines: [['grave_serjeant', 'Nineteen still missing! Sent four men and a coffin to collect your wife.'], ['hubert_ennet', 'Never here, sir. Never had a wife. She\'d hate it down here.']], then: [['it', 'Hubert scuffs one polished shoe against the other.']] },
      { do: 'hold', who: 'mother_ennet', where: 'gate', sec: 45, label: 'Protect Mother Ennet from the burial crew', lines: [['mother_ennet', 'That\'s my coffin! Who put muddy boots on the satin?'], ['mother_ennet', 'Don\'t aim for his heart, dear. It\'s fallen out. Go for the knee!'], ['mother_ennet', 'Look at the state of that shirt. Someone\'s mother ironed that.']] },
      { do: 'guardian', label: 'Defeat the Bone Yards guardian' } ],
    end: ['Hubert denied marrying me? To a superior officer?', 'I bet he scuffed his shoes. Always did when he lied.', 'He went to all that trouble to keep me out. I\'ll stay up here.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Nineteen, Paid in Advance', slot: 'ring', text: 'A place in the third row, with a view of eighteen. The owner has been delayed.' } },
    hour: 'After my nap. I am late for something, and it does me good.', after: ['Visiting hours only, dear. I\'m in no hurry.'], book: 'Hubert lied to keep his wife out of grave nineteen. She knits by the gate now, quiet as a mouse at roll call.' },

  // On the Marches stands a dead man in a sack and asks whether one would mind saying that he is one's own.  Leaves: one's eyes sting.  A very small act of kindness that gets out of hand.
  // True: it need only be said, and then all the others have heard it.  Believed: it is one.
  { id: 'c_sack', name: 'It Only Takes One Person', by: { thing: 'v_oss_bundle', where: 'gate', line: 'A sack marked UNCLAIMED hops once to get your attention.' }, at: 'phobos_marches',
    offer: [['unclaimed', 'Could you claim me? Takes just one living soul.'], ['unclaimed', 'Say I\'m yours and they\'ll give me a proper grave.'], ['unclaimed', 'I\'d ask my family if I knew who they were.'], ['unclaimed', 'It\'s all right if you don\'t mean it.']],
    yes: 'This one\'s mine.', no: 'I need a moment.',
    steps: [
      { do: 'carry', what: 'v_oss_bundle', where: 'gate', name: 'Somebody of yours', rule: 'whole', label: 'Carry the sack gently to its grave', lines: { up: [['unclaimed', 'Oh! There\'s a road. I never could see over the grass.']], hurt: 'That was my ear. Never mind, I\'ve a spare.', out: [['unclaimed', 'For me? All six feet of it?']] } },
      { do: 'find', what: 'v_oss_bundle', where: 'here', n: 5, as: 'cut', label: 'Cut the others\' tags {n}/{of}', on: [['it', 'Forty more sacks turn your way. Each hops a little closer when you blink.']], lines: [['hero', 'This one\'s with me.'], ['hero', 'She\'s mine too.'], ['hero', 'And these here.'], ['hero', 'Yes, you at the back.'], ['hero', 'All of them. Put them down as mine.']] } ],
    end: [['osk', 'Forty-one graves by noon. Had to put something on the stakes.'], ['osk', 'Carved your face from memory. Sorry about the nose.'], ['unclaimed', 'We\'d know you anywhere.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Label, Crossed Out', slot: 'amulet', text: 'It said: unclaimed. Somebody has gone over that three times, so that there should be no mistake.' } },
    who: 'unclaimed', hour: 'Nights. We are all lying awake, we are so pleased.', after: [['osk', 'They keep asking when you\'re coming. Every last one.']], book: 'I claimed forty-one strangers in the Marches. Osk carved my face on every grave. Travellers think we\'re family.' },

  // A family has been at supper on the bottom of the canal for years, and whenever somebody wants a bridge the soup goes everywhere.  Leaves: one laughs, and then one has understood.  A ghost story with bad table manners.
  // True: the mother had asked for one supper in peace with all of them there, and it was granted the same evening: the water came in with the soup.  Believed: they are a nuisance in the works.  (One of the few here in which he had a hand. For the builder: seven grown people at that table, no child; one of them is shaving.)
  { id: 'c_fathoms', name: 'Supper at Four Fathoms', by: { thing: 'v_mill_lantern', where: 'gate', line: 'A lamp burns under the canal. A dinner bell rings through the water.' }, at: 'drowned_wharf',
    offer: [['rilla_bray', 'Stop the bridge keeper! She\'s tipped hot soup down Father\'s shirt again.'], ['rilla_bray', 'Every turn of that wheel jerks our barge up and down.'], ['rilla_bray', 'Seven of us at supper and we haven\'t finished a sentence since spring.'], ['rilla_bray', 'Get her off those gates, then lower us gently.']],
    yes: 'I\'ll stop the keeper.', no: 'I still need that bridge.',
    steps: [
      { do: 'guardian', label: 'Defeat the keeper of the gates' },
      { do: 'order', where: 'way', things: ['p_portwinch', 'v_oss_winch', 'p_diffgear'], rhyme: 'Raise the tar boat, then the coal boat. Lower the lamp boat last.', wrong: 'coal_wraith:2', label: 'Turn the quay machinery in order {n}/{of}' },
      { do: 'stay', who: 'rilla_bray', where: 'end', sec: 18, label: 'Join Rilla for supper', lines: [['rilla_bray', 'Pull up a chair. Careful, that\'s Uncle. Scoop him to one side.'], ['rilla_bray', 'Eel for dinner. Fair\'s fair, they had a go at Father first.'], ['rilla_bray', 'Mother once wrote asking for a single quiet supper with the whole family.'], ['hero', 'Did she get it?'], ['rilla_bray', 'That very night. The canal came pouring in with the soup.']] } ],
    end: [['rilla_bray', 'Father thinks it\'ll dry out by morning. We let him think so.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Bell for the Next Course', slot: 'amulet', text: 'It rings under water. They had got into the way of ringing it in a hurry.' } },
    who: 'rilla_bray', hour: 'Between the soup and the fish. There is plenty of time.', after: [['rilla_bray', 'Give Father a minute. He\'s coughing up another crab.']], book: 'The barge finally lies still. Four fathoms down, Rilla\'s family has reached the fish course. The fish are fighting back.' },

  // An invitation lies in the road: dinner for sixty, and please come, it is getting cold.  Leaves: cold in the neck, and one sits up straight.  A comedy of manners with nobody in it, until one opens the coaches.
  // True: the family packed on the evening of the vote and left the valet no word; the gate was locked that same evening, for their safety, and they are still in the yard.  Believed: they are in the country, for the air.
  // One line is only heard by whoever has Tilly's key (p_voss).
  { id: 'c_covers', name: 'Dinner for Sixty', by: { thing: 'l_scroll', where: 'gate', line: 'A dinner invitation for sixty. Someone\'s scraped a name off the guest list.' }, at: 'dukes_row',
    offer: ['The family of Dukes\' Row requests the pleasure of your company at dinner.', 'A hurried note in the margin begs you to come before it gets cold.'],
    yes: 'I\'ll take the empty seat.', no: 'I\'m hardly dressed for it.',
    steps: [
      { do: 'meet', who: 'edwin_harl', where: 'way', label: 'Present the invitation to the valet', lines: [['edwin_harl', 'Your name, if you please?'], ['hero', 'I picked this up in the road.'], ['edwin_harl', 'His Grace, then. The duke is late, in every sense. This way.']] },
      { do: 'hold', who: 'edwin_harl', where: 'way', sec: 50, label: 'Protect the valet through dinner', lines: [['edwin_harl', 'Soup. The brute behind you has no invitation. Kindly gut him.'], ['edwin_harl', 'Fish. It walked out last autumn. I still serve the plate.'], ['edwin_harl', 'Roast. My apologies, that\'s one of the guests. Allow me.']] },
      { do: 'find', what: 'p_coach', where: 'side', as: 'open', on: [{ if: 'voss_key', who: 'it', say: 'Tilly\'s key turns in the scullery door at the foot of the back stairs.' }], label: 'Investigate the draught from the yard', lines: [['it', 'Ten loaded coaches, blinds drawn. Bare bones between the shafts.']], then: [['it', 'The family sits bolt upright inside. The gate was locked for their safety.']] },
      { do: 'choose', title: 'He stands behind your chair', lines: [['edwin_harl', 'His Grace voted that night. They left for the country straight afterwards.'], ['edwin_harl', 'Should I expect them back for pudding?']], opts: [
        { name: 'They are in the yard', line: 'Tell Edwin the family died in their coaches. He\'ll bring them in.', usual: true, flag: 'dukes_seated', say: [['edwin_harl', 'Outside all this time? In this damp? And nobody rang?']] },
        { name: 'Ask for the pudding', line: 'Keep quiet. He\'ll go on serving sixty empty places.', say: [['edwin_harl', 'Stand well clear. The pudding\'s eleven years old and it\'s cutting teeth.']], end: [['edwin_harl', 'I set sixty-one places now. Should you fancy another helping.']], hour: 'Eight sharp. I am there in any case.', book: 'I kept quiet about the coaches. Edwin sets a place for me among the empty chairs, well out of reach of the pudding.' } ] } ],
    end: [['edwin_harl', 'All sixty indoors at last. Took all night, though they weigh next to nothing.'], ['edwin_harl', 'Every chair occupied. His Grace hasn\'t touched a drop of soup.'], ['edwin_harl', 'It would be vulgar to ask why.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Dish Cover, Still Shut', slot: 'helm', text: 'Silver. One may look underneath. He would rather that one did not.' } },
    who: 'edwin_harl', hour: 'Eight. They are very punctual now.', after: [['edwin_harl', 'From the left, please. Mind that loose elbow.']], book: 'The family is back at table in Dukes\' Row. Edwin serves sixty silent guests and locks up the pudding.' },

  // The informer is to be sawn in half because he would not say where a door is, and asks for one thing: to see a face he knows.  Leaves: one wants to eat soup with him.  The end of his story, and it is a good one.
  // True: one of the Pennyless has sold him, for soup. He knows who. He will never say.  Believed: it is a matter of saving him, and then of finding the traitor.
  { id: 'c_eaten', name: 'He Had Eaten', by: 'osric_dell', at: 'kings_mile', need: { done: ['c_coat'] },
    offer: ['Don\'t wave. Rent Office is watching the block.', 'They offered me soup for the way into the Pennyless.', 'I told them I\'d eaten. That\'s why they\'ve brought the saw.', 'Will you stand where I can see a friendly face?'],
    yes: 'Right in front of the saw.', no: 'We\'ve never met.',
    steps: [
      { do: 'stay', who: 'osric_dell', where: 'gate', sec: 12, label: 'Stand beside Osric at the block', lines: [['osric_dell', 'Fourpence to be sawn in half. Got two pennies for each end?'], ['it', 'The block drips. Most of the last customer is still underneath.'], ['osric_dell', 'Someone sold them my hiding place for soup. I could smell it.']] },
      { do: 'slay', where: 'gate', foe: 'cleaver_saint', name: 'The Man with the Saw', title: 'Three Strokes, as a Rule', trait: 'fumbles', rise: 'Three strokes if I keep hold of the saw. Somebody wipe the handle!', fall: 'One stroke? Teach me that before I...', label: 'Kill the sawman before he cuts Osric' },
      { do: 'lead', who: 'osric_dell', where: 'gate', to: 'end', label: 'Escort Osric down the King\'s Mile', lines: { up: 'They\'re cheering! For me? Or the two halves of him?', on: ['Duck! They\'re throwing... Was that a cabbage?', 'A turnip! Half an onion! Catch those, will you?'], fear: 'Oh hell. Sold him last spring!', out: 'Carrots too! Know what we\'ve got here? Soup.' } } ],
    end: ['I know which neighbour sold me.', 'I kept his name to myself and invited everyone to supper.', 'Awful soup. One man ate two bowls without ever looking up.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Fifth Hat', slot: 'helm', text: 'He brushes four that are not his. This one is, and for a while it looked as if somebody else would have to.' } },
    hour: 'Supper time. I am the one who cooks it.', after: ['Help yourself. No one had to pay for this pot.'], book: 'Osric cooks for the Pennyless now. The man who sold him for soup gets the biggest helping.' },

  // ========================================================================== the Quiet Watch
  // A woman has saved for eleven years to buy the one sentence with which her husband sent the guard away.  Leaves: one has no idea what one should have done.  A love story with a third party in it: next door. Closed to jokes from the paper on.
  // True: he said, not us, next door. The Watch puts the price up every year so that she can never pay it.  Believed: he was brave, and they are greedy.
  { id: 'c_words', name: 'What He Said at the Door', by: 'una_leek', at: 'quiet_watch',
    offer: ['Eleven years I\'ve saved to buy one sentence.', 'When the guard came for us, my husband said something that sent them away.', 'He hasn\'t spoken since. The Quiet Watch keeps a record of every word.', 'Ask their price. I want to hear how brave he was.'],
    yes: 'I\'ll find out the price.', no: 'Let him tell you himself.',
    steps: [
      { do: 'listen', who: ['aveline_holt', 'iven_slate'], label: 'Listen to Iven and Aveline', lines: [['iven_slate', 'Una\'s saved enough this time.'], ['aveline_holt', 'Double it.'], ['iven_slate', 'I\'ve raised the price every year.'], ['aveline_holt', 'You\'ve read the words, Iven. Double it.']], then: [['it', 'A slip falls from Iven\'s hand. Four words. "Not us. Next door."']] },
      { do: 'follow', label: 'Search the neighbours\' rooms {n}/{of}', signs: [['t_arch_door', 'The lock was smashed from the landing. Rust has grown over the break.'], ['p_table', 'Two overturned chairs. A bite missing from a heel of bread.'], ['t_wall_niche', 'On Una\'s wall, the round imprint of a glass pressed at ear height.']] },
      { do: 'choose', title: 'She has counted it out twice', lines: [['una_leek', 'Did you find it? What did he say to them?']], opts: [
        { name: 'Give her the paper', line: 'Show her how he sent the guard to her neighbours.', say: [['it', 'She reads the slip twice, then smooths it flat on her skirt.']], end: ['I told him I\'d have said the same thing.', 'He asked me if it was raining.'], hour: 'When it rains. He talks then.', book: 'Una knows what her husband said. They\'ve begun to talk about the weather and light a candle next door.' },
        { name: 'Say that he was brave', line: 'Let her keep her faith in him. He\'ll have to live with the praise.', usual: true, say: [['hero', 'He told them he was the only one home.'], ['una_leek', 'I knew he\'d have stood between us.']] } ] } ],
    end: ['I\'ve told everyone on our stair how he saved me.', 'He stands by the door while I tell it. Even at meals.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Eleven Years in Small Coin', slot: 'legs', text: 'What one sentence would have cost, sewn into the hem. One walks more slowly in them.' } },
    hour: 'Evenings. He is so quiet that you hear everything.', after: ['He\'s staying close to home. He always did like it here.'], book: 'I lied to Una. Each time she tells the story, her husband goes outside to sweep the neighbours\' step.' },

  // Behind the one nailed shutter of the Quiet Watch somebody knocks: whoever listens to those who listen.  Leaves: good humour, and a small pull at the heart.  A spy story without a spy, and with a toothache.
  // True: a man who was locked up for talking has had nothing for years but their voices through the wall, and knows all of them.  Believed: he sells what they say.
  { id: 'c_shutter', name: 'The Nailed Shutter', by: { thing: 't_wall_window', where: 'gate', line: 'A courteous knock comes from behind a shutter nailed tight.' }, at: 'quiet_watch', need: { lvl: 67 },
    offer: [['marra_finch', 'Find out who\'s listening behind that shutter.'], ['marra_finch', 'The Quiet Watch hears everything. Trouble is, he hears us too.'], ['marra_finch', 'We\'re losing trade. I need to know who buys his secrets.'], ['marra_finch', 'I\'d look myself but I\'m due to blink.']],
    yes: 'I\'ll get behind the wall.', no: 'Keep it nailed shut.',
    steps: [
      { do: 'slay', at: 'undercroft', where: 'far', foe: 'turnkey', name: 'The Tall Cough', title: 'With a Bad Tooth', trait: 'runs', rise: 'One more word and I\'ll run for the others! We\'ll have your tongue!', fall: 'You knocked that bad tooth out! Oh, what a relief...', label: 'Catch the Tall Cough at the cell door', then: [['it', 'A handleless cell door. Inside, a stool faces a single slit of light.']] },
      { do: 'meet', at: 'undercroft', where: 'here', who: 'tovin_marsh', label: 'Ask the prisoner who buys his secrets', lines: [['tovin_marsh', 'Quiet! She\'s got to the bit about her sister.'], ['hero', 'Who do you sell the stories to?'], ['tovin_marsh', 'Sell them? I\'ve been alone in here for years.'], ['tovin_marsh', 'They jailed me for talking. Then one night I heard you all laughing.']] },
      { do: 'lead', at: 'undercroft', where: 'here', who: 'tovin_marsh', to: 'end', label: 'Lead Tovin out to meet the Watch', lines: { up: 'Meet them? In person? How\'s my collar?', on: ['AM I SHOUTING? Hard to tell when nobody answers.'], fear: 'I know his voice! Cries every Sunday!', out: 'Should I knock? They\'ll know it\'s me if I knock.' } } ],
    end: [['marra_finch', 'He knew us all by name. Even asked how my knee was.'], ['marra_finch', 'We\'ve had to teach him how to whisper. Took three of us.'], ['marra_finch', 'The shutter\'s open now. Every night he checks that his cell is empty.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Nail from the Listening Wall', slot: 'ring', text: 'It kept a window shut between a man and all the friends he had.' } },
    who: 'tovin_marsh', hour: 'All night! But somebody would have to tell me when to stop.', after: [['marra_finch', 'He\'s telling Iven\'s story. Even Iven prefers this version.']], book: 'The Watch mistook a lonely prisoner for a rival spy. Tovin has an audience now. They\'re working on his volume.' },

  // The man with the blankets had the keys of the pit stair. When he walked out he locked it behind him, from habit, and two were still in there.  Leaves: a great wish that they may meet.  The first half of a tale that is told to its end at the top of the castle (k_three).
  // True: they got out the same week, six years ago, with a spoon, and have sat up there since (six years: k_down and k_steward in the Castle count the same). They think that it was he who was caught, and have gone up into the castle to save him.  Believed: they are dead, or they hate him.
  // For the castle's book: flag pit_three. Hollin Sarre and old Mag Fennick are somewhere above, Corbin Pell follows with three blankets. (His id is still garrick_pell, for the castle's halts and k_three read it; his name is Corbin.)
  { id: 'c_pit', name: 'Everybody Takes a Blanket', by: 'garrick_pell', at: 'quiet_watch', need: { lvl: 67 }, flag: 'pit_three',
    offer: ['Take this key and a blanket. I\'ve left two people in the pit.', 'The guards got locked in with the prisoners. I found a way out.', 'I locked up behind me out of habit. Six years ago.', 'Please. Find Hollin and Mag. Tell them Corbin sent you.'],
    yes: 'I\'ll unlock the pit stair.', no: 'Take them the key yourself.',
    steps: [
      { do: 'find', at: 'undercroft', where: 'side', what: 't_portcullis', as: 'open', label: 'Open the gate to the pit stair', lines: [['it', 'A bent spoon sticks out of the lock. Someone picked it from inside.']] },
      { do: 'follow', at: 'undercroft', label: 'Trace Hollin and Mag\'s escape {n}/{of}', signs: [['t_rubble_a', 'Two sets of prints. The street lies downhill. Both tracks lead up.'], ['v_ink_tally', 'A drawing scratched into the wall. Huge hands snatch a man carrying keys.'], ['v_ink_tally', 'Two smaller figures chase after him.']] },
      { do: 'guardian', at: 'undercroft', label: 'Defeat the guardian above the pit', then: [['it', 'Under the great hand lies a blanket wrapped round half a loaf. For Corbin.']] },
      { do: 'give', at: 'quiet_watch', who: 'garrick_pell', what: 'a folded blanket', label: 'Bring Corbin the blanket', lines: [['garrick_pell', 'They got out? Why hasn\'t one of them broken my neck?'], ['hero', 'They think you were taken. They\'re coming to save you.'], ['garrick_pell', 'They went up those stairs for me?']] } ],
    end: ['I\'ve kept three blankets. One for each of us.', 'It\'ll be cold where I\'m going. I hope I catch them soon.', 'I had to sit on my hands to leave my door unlocked.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Blanket, Left on a Stair', slot: 'shoulders', text: 'For the man who had locked them in. They were afraid that he might be cold.' } },
    hour: 'Nights. I do not sleep. Lately it is because I am walking.', after: ['Let me finish folding. I\'ll catch them before dawn.'], book: 'Hollin and Mag are climbing the castle stair to rescue their old guard. Corbin\'s right behind with three blankets.' },

  // Every night there are nine minutes in which nobody walks on the city wall, and somebody at the Quiet Watch would like to sell them.  Leaves: respect, and a sore back.  A small conspiracy of people who say nothing.
  // True: the clock keeper holds the clock back so that people can get over, and is beaten for it, a stroke a minute; and she who asked was only trying whether one would talk.  Believed: a clock is broken.
  { id: 'c_clock', name: 'Nine Minutes', by: 'aveline_holt', at: 'quiet_watch', need: { lvl: 68 },
    offer: ['Sell me nine minutes of silence.', 'Every night the footsteps on the wall stop for exactly that long.', 'A gap in the patrol is worth a mint to the right buyer.', 'Go to the clock. Find out who\'s making that gap.'],
    yes: 'I\'ll watch the clock.', no: 'Let the wall go quiet.',
    steps: [
      { do: 'listen', at: 'city_wall', who: ['hask_merrow', 'bertin_nel'], label: 'Listen beneath the tower clock', lines: [['hask_merrow', 'Another nine minutes slow, Bertin.'], ['bertin_nel', 'Old clock, Lieutenant. Worn gears.'], ['hask_merrow', 'Nine lashes it is. My wife swears the exercise keeps me young.'], ['bertin_nel', 'They charge me for each strap he wears out. Third one now.']] },
      { do: 'find', at: 'city_wall', what: 'p_grandclock', as: 'open', label: 'Inspect the clockwork', lines: [['it', 'The gears are sound. A shirt jams the teeth.']], then: [['bertin_nel', 'I hold the clock back. Gives people time to climb out.'], ['bertin_nel', 'Three hundred and six so far. My back keeps count.']] },
      { do: 'hold', at: 'city_wall', what: 'p_grandclock', sec: 45, label: 'Keep the clock from striking', lines: [['bertin_nel', 'Jam your arm in there! Whichever one you can spare!'], ['bertin_nel', 'Someone give that lady a push. She\'s stuck on the top!'], ['it', 'The last heel clears the wall. You pull free and the hour strikes.']] },
      { do: 'meet', at: 'quiet_watch', who: 'aveline_holt', label: 'Report back to Aveline Holt', lines: [['aveline_holt', 'So who owns those nine minutes?'], ['hero', 'Old clock. Worn gears.'], ['aveline_holt', 'You\'ve a terrible face for lying.']] } ],
    end: ['Worn gears. Can\'t sell a story like that.', 'Sent Bertin a new shirt this morning. Extra padding down the back.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Shirt in the Works', slot: 'chest', text: 'It holds a clock back by nine minutes a night. There are stripes in it that were not woven.' } },
    who: 'bertin_nel', hour: 'Nine minutes past midnight. You will find it quiet.', after: ['All quiet on the wall. I can hear every second of it.'], book: 'Bertin takes nine lashes a night to give people time to escape. Aveline and I agree the clock is simply old.' },

  // A blue dyer has bought every word that a yellow one has said for three years, and has never spoken to her. The last two who mixed were boiled.  Leaves: one would like to tell somebody about it.  A comedy of love, in two colours, and a vat.
  // True: she has been buying his. The same woman sells to both. And each has just dyed themselves for the other.  Believed: she does not know that he is there.
  { id: 'c_green', name: 'Blue, Yellow', by: 'jory_wick', at: 'quiet_watch', need: { lvl: 66 },
    offer: ['Three years buying Lysa\'s words. Fourpence each, mostly warnings about the stairs.', 'I\'m a blue dyer. She\'s yellow. Last pair who mixed got boiled.', 'Could you find out which colour she\'d like me in?'],
    yes: 'I\'ll listen by the vats.', no: 'Ask her yourself.',
    steps: [
      { do: 'listen', at: 'tanners_steps', who: ['lysa_fen', 'aveline_holt'], label: 'Eavesdrop on Lysa and Aveline', lines: [['lysa_fen', 'Any words from Jory today?'], ['aveline_holt', 'Just "fourpence". For another penny I\'ll tell you how he said it.'], ['lysa_fen', 'Tonight I\'m dipping myself blue. Maybe then he\'ll notice me.']] },
      { do: 'meet', at: 'tanners_steps', who: 'jory_wick', label: 'Tell Jory about Lysa\'s plan', lines: [['jory_wick', 'Look at me! Yellow! Bathed in piss at dawn with a grin on my face.'], ['hero', 'Lysa\'s turned herself blue.'], ['jory_wick', 'Oh, bollocks. We\'ve changed sides and we\'re still on different sides.']] },
      { do: 'order', at: 'tanners_steps', where: 'way', things: ['v_bell_vat', 'v_oss_tub', 'v_barr_bucket'], rhyme: 'Dip him in blue, dip her in yellow, then rinse them both in rainwater.', label: 'Use the vats and bucket in order {n}/{of}', then: [['it', 'Two green skulls grin up from the old vat.']] },
      { do: 'hold', at: 'tanners_steps', what: 'v_bell_vat', where: 'way', sec: 40, label: 'Defend the vat from both gangs', lines: [['jory_wick', 'Blues coming up the steps! They\'ve got the lid!'], ['lysa_fen', 'Yellows brought the firewood! Crack their heads with the paddle!'], ['it', 'Two green hands break the surface, fingers laced together.']] } ],
    end: ['Got a brick in the teeth from each side. Still grinning.', 'She said good morning to my face. Didn\'t cost a penny.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Green, More or Less', slot: 'gloves', text: 'The left is blue to the wrist and the right is yellow. They are green where they were held.' } },
    hour: 'Evenings, if it is dry. We come out patchy.', after: ['Seven greens now. We\'ve had to hold an election.'], book: 'Lysa and Jory painted their door green. Aveline lost two paying customers and sent the happy couple a kettle.' },

  // The clerk who asked the council, from what, would like it to be known that somebody asked.  Leaves: one thinks of a time when one asked a question, too.  A trial with one witness, and he is the accused.
  // True: he had a vote, and did not use it.  Believed (by him, for eleven years): he was the only one who stood up.
  // Beside chapter 9 of the long line: it comes after letter 9 has been read (after: l_through), and does not repeat it.
  { id: 'c_from', name: 'From What', by: 'iven_slate', at: 'quiet_watch', need: { lvl: 68, felled: ['barracks_ward'], after: ['l_through'] },
    offer: ['Please fetch the record of our last council meeting from the Arch.', 'I was clerk when they voted to make Phobos safe.', 'Eleven men said yes. I asked what we needed safety from.', 'I want proof that one man spoke up.'],
    yes: 'I\'ll bring the minutes.', no: 'That vote\'s over.',
    steps: [
      { do: 'slay', at: 'kings_mile', where: 'far', foe: 'red_cardinal', name: 'The Motion', title: 'Carried by Eleven', size: 1.3, with: 'candle_lich:3', trait: 'choir', rise: 'Sing out, all in favour of my keeping my head!', fall: 'Carried! I said carried! Where\'s the rest of me?', label: 'Silence the choir and defeat the Motion' },
      { do: 'letter', at: 'kings_mile', hand: 'official', from: 'The minutes of the council of Phobos', text: 'The last sitting. Twelve men could vote. Twelve jars, eleven beans. For the motion, eleven. Against, none. In all that touches the safety of the city the clerk is the twelfth man. The clerk put a question. His jar is quite clean.' },
      { do: 'give', at: 'quiet_watch', who: 'iven_slate', what: 'the minutes', label: 'Return the minutes to Iven Slate', lines: [['iven_slate', 'There, in my own hand. Someone did ask.'], ['hero', 'You had a vote too.'], ['iven_slate', 'I raised a perfectly good objection.'], ['hero', 'You never voted against it.']] } ],
    end: ['No. I didn\'t.', 'Eleven years I\'ve been proud of that question.', 'I\'m keeping this in the top drawer. First thing I see each morning.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Twelfth Bean', slot: 'amulet', text: 'Black. One puts it in the jar if one is against. It was in his waistcoat pocket the whole time.' } },
    hour: 'Whenever there is a vote. I shall be against, to be on the safe side.', after: ['Go on, propose something. No. Getting easier, that.'], book: 'Iven asked what Phobos needed safety from. He could have voted against the motion. He\'s practising the word "no" now.' },
];
