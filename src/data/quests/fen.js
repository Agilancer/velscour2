// The Drowned Fen: twenty quests, nine in Stiltwick, eleven at halts and by things found. How one is written: docs/QUESTS.md; what is true: docs/STORY.md; the places: docs/briefs/fen_cards.md.
// The land asked for one thing, that nobody should die, and got it. So these are about people who put something down for a moment: a hat, a hand on a wheel, a stretcher, a door.
// Letter 3 is never told here. One walks past its stretcher (n_nights), sleeps in its beds (n_bed), and hears of its holes (n_dry): three of twenty.
//
// CHAINS. The wheel: n_plates (nobody says what for), n_rope (Gallows Road, today), n_wheel (Blackfen), n_forty (Stiltwick). Dinah Crane in three of them: cheerful with one rope, silent before thirty names, a ropemaker who has understood. Big Rolf is liked first and known last.
//         The rule: n_deaf (what knocks is answered, from the warm side), n_tibby (the same, from the other; at Mourncross).    By the way: number two hundred and twelve in n_nights is the wife in n_dry.
// FLAGS for whoever writes on. n_bottle_on: a corked bottle is afloat, and in it, in a neat hand: have you tried walking? Somebody on a rock in the Seas may find it; there it is not shallow, and they get off all the same.
//         n_told_peat: a brown man goes through the bogs from one to the next. n_waited: Florian Tuck holds the ballroom door. n_kept_rolf or n_said_rolf: what Dinah and Rolf are to each other when they take hold of one chain in the last chapter. n_wall: Dorcas Lusby lies behind the wall of the women's side, and knocks.
// TODAY one can play n_deaf, n_late (both in Stiltwick; n_parcel waits for the Reedmaze, as one of its answers goes there), n_rope, n_arm, n_year, n_dry, n_bottle (in the Vale, the Forest, the Grotto).
// FOR THE BUILDER of the hunt: n_rent goes down into `mire_mother_hole` (step lair). Three take turns as guardian up there, but the hole is always hers: give it a line in places.js. Mourncross is a siege: nobody sits at its gate, but Tibby Dabb calls out from hers (n_tibby).
// RUNNING JOKES, only in what people say when nobody wants anything of them, never in a scene: what the eels have been eating; dry earth, which is brandy here; the arm has been here, and has washed something.

export const PEOPLE = {
  // ---- people who live in Stiltwick already (src/lands/stiltwick/people.js, `is`: whom they are there). Here only so that the book knows their names, and for Rolf, who is met outside as well
  zillah: { name: 'Zillah', job: 'Listens at the floor', k: 'old', is: 'folk_listener', look: 'as in the town; a brass ear trumpet, and the cheek she lies on is polished', model: 'folk_bramble',
    say: ['Quiet. False alarm. Duck landing.', 'I know the town by its footsteps. And Jory by the smell.'] },
  big_rolf: { name: 'Big Rolf', job: 'Eels in, eels out', k: 'worker', is: 'folk_carrier', look: 'as in the town; very large, hair cropped like a soldier and gone grey, rubs his right palm', model: 'folk_bjorn',
    say: ['Bowl of something hot? No charge for the first.', 'Fat eels this season. Best not ask why.'] },
  jory: { name: 'Jory the ferryman', job: 'Ferryman', k: 'worker', is: 'folk_ferryman', look: 'as in the town; one shoulder a hand higher than the other from the oar', model: 'folk_ulf',
    say: ['Same fare each way. Survivors get a bargain.', 'Wat let me touch real dry soil. Still dreaming about it.'] },
  mumby: { name: 'Mumby', job: 'Net mender', k: 'worker', is: 'folk_mender', look: 'as in the town; a needle behind the ear, sells cushions', model: 'folk_quill',
    say: ['One hole at a time. That\'s all a net is.', 'My reflection picks its nose after I leave. Heard about it from the priest.'] },
  maren_lamplight: { name: 'Maren Lamplight', job: 'Lamp oil and other light', k: 'merchant', is: 'npc_enchant', look: 'as in the town; counts things off on her fingers, sits with her face to the water', model: 'folk_ottilie',
    say: ['Best oil in the Fen. Burns even under water.', 'No eel for me. I\'ve met its dinner.'] },
  postmistress_aud: { name: 'Postmistress Aud', job: 'Parcels for the drowned', k: 'merchant', is: 'npc_gamble', look: 'as in the town; a stamp on a ribbon round her neck, never looks up', model: 'folk_hilda',
    say: ['Next! Yes, I know you\'re alone. Procedure.', 'Lost? Nothing\'s lost here. Some things take longer to deliver.'] },
  doctor_emmeran: { name: 'Doctor Emmeran', job: 'The doctor who stayed', k: 'merchant', is: 'npc_socket', look: 'as in the town; good black coat gone at the elbows, never takes his gloves off', model: 'folk_tomas',
    say: ['Tell me if this hurts. It usually does.', 'Stand clear. Last boil took a tile off the ceiling.'] },
  // ---- people Stiltwick has not got yet
  septimus_penny: { name: 'Septimus Penny', job: 'A parcel', k: 'old', look: 'man of eighty-four in brown paper to the chin, string, red wax, his hat on outside it; stands among the other parcels', model: 'folk_tobin',
    say: ['I spend nights with the damp parcels. One snores through the string.', 'Found a wedding ring in my eel soup. Good thick soup, though.'] },
  sampson_snuff: { name: 'Sampson Snuff', job: 'Chandler', k: 'merchant', look: 'round man of fifty, wax to the wrists, a black band on his sleeve, moves his lips when he counts', model: 'folk_varric',
    say: ['Sheep tallow costs extra. You can have the other sort at half price.', 'The lads in the sewer have excellent credit.'] },
  everard_crick: { name: 'Everard Crick', job: 'Takes things for debts', k: 'merchant', look: 'very tall man of sixty all in grey, a sack over his shoulder with a clock ticking in it, soft felt shoes', model: 'folk_halric',
    say: ['Have we done business? Give it time.', 'Someone washed my upstairs windows. One hand, no ladder.'] },
  florian_tuck: { name: 'Florian Tuck', job: 'Holds doors', k: 'old', look: 'man of seventy-seven, very upright, in the jacket of a page, let out three times; one hand always on some door', model: 'folk_zebulon',
    say: ['After you. I\'ll keep my foot in the door.', 'A door hit me once. Apologised before I knew it.'] },
  // ---- on the road
  dinah_crane: { name: 'Dinah Crane', job: 'From Low Mercy', k: 'worker', look: 'woman of forty, barefoot, raw red hands, a coil of rope worn like a shawl', model: 'folk_marta',
    say: ['Give me that knot before somebody sees it.', 'Sleep soundly? I like to ask round.'] },
  keziah_stork: { name: 'Keziah Stork', job: 'Laundress', k: 'worker', look: 'woman of fifty-five built like a barn door, the left arm bare and red, the right sleeve pinned up with a clothes peg', model: 'folk_bess',
    say: ['Only thing I can\'t manage with one hand is applause.', 'That shirt needs boiling. Get out of it first if you\'re quick.'] },
  lubin_speke: { name: 'Lubin Speke', job: 'Clerk, mostly', k: 'worker', look: 'small pale clerk of thirty with the big red right arm of a laundress, stitched on at the shoulder, a chalk number on it; it folds whatever is near', model: 'folk_finn',
    say: ['Sorry about the slap. It must\'ve seen some dirt.', 'Haven\'t had a private moment in the privy since spring.'] },
  wat_dibble: { name: 'Wat Dibble', job: 'Gravedigger, on his holidays', k: 'worker', look: 'short broad man of sixty, clay to the thighs, his best neckcloth on, a spade he has polished', model: 'folk_dain',
    say: ['Home on Monday. Promised the wife a full account of my holiday.', 'Penny to touch real dry earth. One finger each.'] },
  peat_man: { name: 'The Man in the Peat', job: 'From the Fen, a while ago', k: 'worker', look: 'man of forty, brown and creased as a boot, red hair, bare feet, a plaited cord round his neck, very good manners', model: 'folk_hale',
    say: ['Dry wind up here. It gets under the cord.', 'I expect somebody will be along to untie me.'] },
  tobias_meek: { name: 'Tobias Meek', job: 'Not in trouble', k: 'old', look: 'man of fifty, hat brushed, trousers rolled to the knee, his shoes round his neck by the laces', model: 'folk_odo',
    say: ['Always look before you leap. Better yet, use a stick.', 'I ate Mr Lamb\'s sandwiches. There were circumstances.'] },
  dorcas_lusby: { name: 'Dorcas Lusby', job: 'Visiting', k: 'old', look: 'woman of fifty, always knitting, a shawl pinned high so that nobody sees her neck', model: 'folk_rowena',
    say: ['I turn him every thirty-two breaths. Don\'t make me lose count.', 'He sleeps with his mouth open. Last night I had to shoo a bat.'] },
  tibby_dabb: { name: 'Tibby Dabb', job: 'Porteress at Mourncross', k: 'guard', look: 'girl of nineteen, a ring of keys, sits on her own hands, the left shoe gone at the toe', model: 'folk_mira',
    say: ['Did that sound like a knock to you?', 'Aunt Zillah counts for the town. I just have to answer.'] },
  drusilla_tern: { name: 'Drusilla Tern', job: 'Visiting her mother', k: 'old', look: 'woman of sixty in a bonnet, flat on her back on a tomb, a bunch of marigolds on her chest', model: 'folk_hilda',
    say: ['Lie beside me. You\'ll see her better.', 'Watch your neck. Those ceilings get awfully high.'] },
  hosea_huckle: { name: 'Hosea Huckle', job: 'Farmer', k: 'old', look: 'man of eighty-one, white hair, bareheaded, carries a flat old hat before him in both hands like a dish', model: 'folk_tobin',
    say: ['Hatter recommends boiling the felt first.', 'Plenty of salt in that hat. I\'ve farmed in it sixty years.'] },
  barnabas_weir: { name: 'Barnabas Weir', job: 'Tenant', k: 'old', look: 'old man in a wicker coat, pipe, a full cup in one hand that he never spills, whatever the ground does', model: 'folk_gorm',
    say: ['Big breath coming. Hold on to your tea.', 'She ate a goat last week. Heard the bell for two days.', 'Four hundred passed here singing. Couldn\'t catch the words.'] },
  // ---- seen, or heard, once
  last_rat: { name: 'The Two Hundredth', job: 'Of the procession', k: 'kids', size: .55, look: 'an upright rat as high as a knee, in a surplice put on back to front, both hands round a candle', model: 'folk_gobble', say: ['Tsk.', 'Tsk, tsk.'] },
  number_four: { name: 'Number Four, Mercy Street', job: 'At home', k: 'old', look: 'a drowned housewife, nightcap and apron, seen from the elbows up over a gutter, water running out of her sleeves', model: 'folk_agnes', say: ['Yes, we\'re home. Please come in.', 'Do wipe your... Oh. Just leave a puddle.'] },
  lady_sloe: { name: 'Lady Sloe', job: 'Of the court', k: 'royal', look: 'lady of fifty in turquoise silk, dry and rosy in the sun, lifts her hem without looking down', model: 'folk_ysabet', say: ['The afternoon seems to have lasted all season.', 'Where is the ice I ordered?'] },
  chamberlain: { name: 'The Chamberlain', job: 'Of the court', k: 'royal', look: 'stout man of sixty, old gilt, a white staff, dry and well dressed in the sun', model: 'folk_edric', say: ['Someone has the matter well in hand. We shall establish who in due course.', 'The court never runs.'] },
};

export const HALTS = {
  stiltwick: [{ who: 'dinah_crane', act: 'weave2', when: { done: ['n_wheel'] } }, { who: 'septimus_penny', act: 'stand', when: { done: ['n_parcel'] } }, { who: 'everard_crick', act: 'count', when: { done: ['n_late'] } }, { who: 'sampson_snuff', act: 'dip', when: { done: ['n_candles'] } }],
  gallows_road: [{ who: 'dinah_crane', act: 'peer', when: { not: ['n_rope'] } }],
  weeping_orchard: [{ who: 'keziah_stork', act: 'point' }, { who: 'lubin_speke', act: 'fit', when: { done: ['n_arm'] } }],
  moonlit_necropolis: [{ who: 'wat_dibble', act: 'peer2', when: { done: ['n_dry'] } }],
  reedmaze: [{ who: 'peat_man', act: 'sit', when: { flag: ['n_told_peat'] } }],
  sunken_village: [{ who: 'big_rolf', act: 'dip', when: { done: ['n_plates'] } }],                                            // he lets the basket down himself now
  blackfen_hold: [{ who: 'dinah_crane', act: 'lift', when: { flag: ['n_said_rolf'] } }, { who: 'big_rolf', act: 'lift', when: { flag: ['n_said_rolf'] } }],      // both of them at the wheel, one on each side
  plague_sewers: [{ who: 'dorcas_lusby', act: 'weave', when: { not: ['n_wall'] } }, { who: 'dorcas_lusby', act: 'listen', when: { flag: ['n_wall'] } }],
  flooded_crypts: [{ who: 'drusilla_tern', act: 'wave' }],
  mire_mother_hunt: [{ who: 'barnabas_weir', act: 'swig' }],
  hexenmere: [{ who: 'hosea_huckle', act: 'stand' }],
  regents_chair: [{ who: 'florian_tuck', act: 'stand', when: { flag: ['n_waited'] } }],
};

export const QUESTS = [
  // ============================================================================================================ Stiltwick
  // The woman who hears every knock for the town has been deaf for seven years, and wants somebody to count for her.  Leaves: warm, all evening, with one cold spot in it.  A comedy of manners, and one may lie to a deaf woman.
  // True: the town has stamped in her place from the first day, and she has known it from the second.  Believed: if it came out she would be finished.
  { id: 'n_deaf', name: 'How Many Was That', by: 'zillah', at: 'stiltwick',
    offer: ['Sit beside me. Pretend you\'re asking directions.', 'I count the knocks under the boards. Everyone stamps back the same number.', 'Haven\'t heard a thing in seven years.', 'When it knocks, squeeze my arm. Once for each knock. Discreetly.'],
    yes: 'Count for Zillah', no: 'Keep moving',
    steps: [
      { do: 'stay', who: 'zillah', sec: 10, label: 'Count the knocks with Zillah', lines: [['it', 'Three knocks rise through the boards into your heels.']] },
      { do: 'choose', title: 'How many will you report?', lines: [['it', 'Zillah offers her arm without looking up.']], opts: [
        { name: 'Give three squeezes', line: 'Tell her the count so she can lead the reply.', usual: true, say: ['Three! Quick work. They\'ve finished stamping.', ['hero', 'They stamped before you gave the count.']] },
        { name: 'Give four squeezes', line: 'Add an extra knock and see if the town follows her lead.', end: ['Eleven extra stamps and one splash. Jory missed the plank.', 'Seven years they\'ve covered for me. Still think I haven\'t noticed.', 'Come back Sunday. Let\'s try five.'] } ] },
      { do: 'listen', who: ['big_rolf', 'jory'], label: 'Listen to the people stamping', lines: [['big_rolf', 'Knee\'s giving out. Can you do Wednesdays?'], ['jory', 'Does Zillah know we\'re covering for her?'], ['big_rolf', 'No chance. Right count, every time. You\'d swear she heard it.'], ['jory', 'What if we miss a knock?'], ['big_rolf', 'Uncle missed one. It came upstairs to ask why.']] } ],
    end: ['Rolf on duty, then. I\'d know that heavy left foot anywhere.', 'Seven years they\'ve been my ears. They think it\'s a secret.', 'Don\'t tell Rolf I know. It\'s the only exercise he gets.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'An Ear Trumpet, Like New', slot: 'offhand', text: 'Brass, and very fine. A moth moved into it in the second winter, and has raised a family there.' } },
    hour: 'Whenever you need me. Apparently I never miss a knock.', after: ['I felt three just now. Two knocks and Rolf losing his balance.'],
    book: 'Stiltwick has eleven pairs of feet listening for Zillah. She knows exactly whose turn it is.' },

  // A lamp-oil seller has watched the lamp she left burning, under the water, for twelve years; she wants it put out.  Leaves: one laughs, and it hurts.  A love story with the husband left out.
  // True: she had put it out. He went back for nothing, and the window she watches is the neighbour's.  Believed: it is her lamp.
  { id: 'n_lamp', name: 'Door, Shutters, Cat', by: 'maren_lamplight', at: 'stiltwick',
    offer: ['Door locked. Shutters hooked. Cat fed. We were clear of the flood.', 'Then I remembered the lamp. Piers went back to put it out.', 'He never came home. See that light under the water?', 'I\'ve watched it burn twelve years. Please snuff it for me.'],
    yes: 'Find Maren\'s lamp', no: 'Leave the light burning',
    steps: [
      { do: 'follow', at: 'sunken_village', label: 'Trace the way to Maren\'s house in Low Mercy', signs: [['h_signpost', 'Mercy Street. A heron stands watch on the sign.'], ['t_arch_door', 'Red front door. Both locks fastened.'], ['v_mill_dish', 'Empty saucer on the step. The cat ate well.'], ['v_mill_house', 'Shutters securely hooked. No light comes through.']] },
      { do: 'find', what: 'v_barr_lantern', where: 'side', as: 'take', wakes: 'mill_eel:2', label: 'Check the lamp inside the house', lines: ['The lamp stands beside a hat still dripping water.'], then: [['hero', 'Cold wick. Full of oil.'], ['it', 'The light shines through the neighbour\'s window.']] } ],
    end: ['I put mine out before we left? He went back for nothing?', 'Twelve years staring at Peg Furlong\'s bloody window.', 'I can hear him now. Knee deep in water, saying "That woman."', 'He always smiled when he said it.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Full Lamp', slot: 'offhand', text: 'Trimmed, wiped, and turned down for the night. She had done everything, and then she said one thing more.' } },
    hour: 'After midnight. Old habits keep me awake.', after: ['Door, shutters, cat, lamp. I remembered every one.'],
    book: 'Piers went back to put out a lamp that was already cold. Maren sleeps facing away from Peg Furlong\'s window now.' },

  // The man who carries the eels sends seventeen hot suppers down to a drowned village every night, and tonight the rope has gone.  Leaves: tenderness, and one small splinter that hurts only later.  A fairy tale.
  // True: he was the thirtieth man at the wheel that drowned them (n_wheel, n_forty), and they wash his plates.  Believed: he is simply kind. He is that, too.
  { id: 'n_plates', name: 'Supper for Low Mercy', by: 'big_rolf', at: 'stiltwick',
    offer: ['Here, eat. You look like a scarecrow somebody mugged.', 'I lower seventeen hot dinners to Low Mercy every evening.', 'Yes, they drowned. Doesn\'t mean they can\'t get hungry.', 'Rope snapped tonight. Could you carry the basket across the roofs?'],
    yes: 'Deliver Rolf\'s suppers', no: 'Leave the basket',
    steps: [
      { do: 'carry', at: 'sunken_village', what: 'v_creel', name: 'Seventeen suppers', rule: 'whole', label: 'Keep the basket upright across the roofs', lines: { up: 'Seventeen forks, hot bread, smoked eel. One little flower.', hurt: 'A supper slides into the gutter. Fingers reach out beneath it.', out: 'A swept stretch of gutter serves as a table. Somebody laid a cloth.' } },
      { do: 'meet', who: 'number_four', where: 'end', label: 'Give the basket to number four', lines: [['it', 'Two wet hands take the basket and pass back a stack of plates.'], ['it', 'Every plate Rolf ever sent. Washed, sorted, even the cracked ones.']] } ],
    end: ['They washed them? I never asked them to do that.', 'See this one? It was broken when I sent it.', ['hero', 'They put it back together.'], 'After all that, they\'d mend a plate for me?', { say: 'Help yourself to another eel. Excuse me a moment.', act: 'despair' }], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Eighteenth Fork', slot: 'ring', text: 'He sent down seventeen. Eighteen came back, and this one is silver. Somebody had been saving it for best.' } },
    hour: 'Supper time. I\'ll bring enough for everyone.', after: ['My missing spoon came back today. They polished it.'],
    book: 'Rolf sends seventeen suppers down to the drowned village. The plates come back clean. Tonight he sent his best china.' },

  // A man who posted himself to his daughter has stood in the post office for fourteen years, and wants his label read to him.  Leaves: joy, with a lump in it.  A comedy in one room, or in a swamp: it depends on which of two words one reads out.
  // True: she is the postmistress. She refused him, and has kept him.  Believed: nobody can find the address.
  { id: 'n_parcel', name: 'This Side Up', by: 'septimus_penny', at: 'stiltwick',
    offer: ['Please don\'t lean on me. Fragile goods.', 'I posted myself to my daughter fourteen years ago. Paid for express.', 'The postmistress keeps saying "Patience" and bringing me soup at six.', 'Would you read the label on my back? I can\'t turn in this string.'],
    yes: 'Read the parcel label', no: 'Let the parcel wait',
    steps: [
      { do: 'letter', from: 'Delivery instructions pinned to Septimus', hand: 'neat', text: 'To Miss Aud Penny, wherever she lives now. From Father. THIS SIDE UP. Across the address a woman has written REFUSED in red. Underneath, in the same hand, fourteen dated entries in pencil. Every year the same word. KEEP.' },
      { do: 'choose', title: 'Which word do you read to him?', opts: [
        { name: 'Read "KEEP"', line: 'Fourteen entries in pencil. Find out who keeps writing them.', usual: true, steps: [
          { do: 'meet', who: 'postmistress_aud', label: 'Ask the postmistress about the label', lines: ['Next! No, the large parcel stays exactly where he is.', 'He left when I was seven. Told me to wait. Now he can.'] },
          { do: 'find', what: 'v_barr_desk', as: 'turn', label: 'Turn the nameplate round', lines: ['A brass plate faces the wall. "Aud Penny, Postmistress."'] } ] },
        { name: 'Read "REFUSED"', line: 'The red ink means the parcel must go back to its sender.', steps: [
          { do: 'lead', at: ['reedmaze', 'leechwater'], where: 'gate', who: 'septimus_penny', to: 'end', label: 'Escort Septimus through the marsh', lines: { up: 'Return to sender. That\'s me. Mind the twine, would you?', on: ['Every day at six, without fail. Never did ask her why.'], fear: 'FRAGILE! THAT BIT\'S PARTICULARLY FRAGILE!', out: [['it', 'The postmistress comes tearing after you with a stamp.']] } } ],
          end: [['postmistress_aud', 'Delivered. There. Come home, Dad. You\'re soaked through.']], pay: { gold: 1.3, xp: 1.6, thing: { name: 'The String He Came In', slot: 'legs', text: 'Four yards of it, waxed and knotted. It has been through a swamp, and it is still the right side up.' } },
          book: 'Aud chased a parcel across the marsh and came home with her father.' } ] } ],
    end: ['I saw Penny on her nameplate. Said, "Fancy that. My little girl\'s called Aud."', 'She stamped DELIVERED right on my forehead. Used the good ink.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Stamp: Refused', slot: 'ring', text: 'It prints very clearly. She gave it away, and said that she had only ever needed it the once.' } },
    hour: 'Between collections. I\'ve had plenty of practice standing still.', after: ['I\'m behind the counter now. Still the right way up.'],
    book: 'Fourteen years in the post. Four yards from his daughter the whole time.' },

  // The doctor whom everybody honours for having stayed walked out on his ward eleven years ago, and wants the key hung back without being seen.  Leaves: one blows one's nose.  A ghost story in which nobody is dead, and one does one of his nights for him.
  // True: every night somebody has written him down with a cold and done his shift.  Believed: they have cursed his name there ever since.
  { id: 'n_nights', name: 'Down with a Cold', by: 'doctor_emmeran', at: 'stiltwick',
    offer: ['People take their hats off when I pass. "The doctor who stayed."', 'I left the night ward at Mourncross to get some air.', 'That was eleven years ago. I\'m still out here breathing it.', 'Could you return the key? Quietly, please.'],
    yes: 'Cover the doctor\'s watch', no: 'Leave him the key',
    steps: [
      { do: 'hold', at: 'swamp_abbey', where: 'gate', what: 'v_ink_cot', sec: 60, label: 'Defend the night ward for Emmeran', lines: ['Patient 212 sits up. She wants to know if the ground\'s dry yet.', 'You help patient 23 up by the arms. Only his arms come with you.', 'Daylight. The patients thank you by another name. Emmeran.'] },
      { do: 'find', at: 'swamp_abbey', where: 'gate', what: 'v_oss_hooks', as: 'lay', label: 'Return the night key to its hook', lines: ['Eleven names. Someone dusted Emmeran\'s hook this morning.'] },
      { do: 'letter', from: 'Night ward register, Mourncross', hand: 'neat', text: 'First night. Dr Emmeran down with a cold. I\'ll cover. E. S. Second night. No better. E. S. Third night. Still coughing. E. S. Eleven years of entries follow in the same cramped hand. Last night. Cold persists. I hope he\'s keeping warm out there. E. S.' } ],
    end: [['hero', 'Your stand-in put you down with a cold.'], 'How long have I been ill?', ['hero', 'Eleven winters.'], 'Find me my bag. I\'ll take tonight.', 'Open the window first. I\'d better catch a real one.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Good Black Gloves', slot: 'gloves', text: 'He had not taken them off for eleven years, so that nobody should see how clean his hands were.' } },
    hour: 'Nights. There\'s a doctor who\'s earned a few years off.', after: ['That loose arm came in handy. Held the basin while I held the patient.'],
    book: 'Someone signed Emmeran off sick for eleven years and worked every night for him. He went back to the ward sneezing.' },

  // The rats of the great sewer have ordered one candle fewer than ever before, and their chandler wants to send his regrets.  Leaves: cold hands. One had thought it was going to be funny.  A tale about good customers.
  // True: one goes down there with a candle and a sword, and there is a guardian on the way: afterwards they order one.  Believed, by him: he trod on a tail, and they are offended.
  { id: 'n_candles', name: 'A Hundred and Ninety-Nine', by: 'sampson_snuff', at: 'stiltwick',
    offer: ['One hundred and ninety-eight. One hundred and ninety-nine. That\'s the lot.', 'The sewer rats usually order two hundred candles for their nightly procession.', 'I stepped on a tail on Monday. Now they want one fewer.', 'Take them the spare, would you? Tell them I\'m sorry.'],
    yes: 'Deliver the spare candle', no: 'Leave it unlit',
    steps: [
      { do: 'carry', at: 'plague_sewers', what: 'p_candle', name: 'The two hundredth candle', rule: 'lit', label: 'Keep the candle burning through the sewers', lines: { up: 'A black ribbon circles the wax. Sampson tied it twice.', hurt: 'The flame goes out. Hundreds of little feet stop too.', out: 'The ranks have parted around your boots. There\'s blood on the soles.' }, then: [['hero', 'Those rows I fought through... that was the procession.']] },
      { do: 'give', who: 'last_rat', where: 'end', what: 'the candle', label: 'Find the last rat by the pump', lines: [['it', 'One rat crouches behind the pump, robes on backwards.'], ['it', 'It accepts the candle, waits for the others, then marches alone.']] } ],
    end: ['Tomorrow\'s order just came in. One candle.', 'I wrapped it in our finest paper. Same as for two hundred.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Button', slot: 'amulet', text: 'Ten candles to the button was the price. This was sent for a single one, and they want no change.' } },
    hour: 'Three in the morning. I\'ll be at the moulds as long as somebody orders.', after: ['Still pays on the day. Always has.'],
    book: 'One rat walks the whole procession alone. The circle, the figure eight and the long spiral home.' },

  // The most hated man in Stiltwick has a reflection that runs nine hours late, and at four o'clock everybody will see what he did at seven.  Leaves: a grin, and then a cold breath from behind.  A murder story without one, and a ghost story by the way.
  // True: at dawn he carries back what he took for debts in the day, and his wife, who has been dead for thirty years, holds the lantern: one sees her only in the water.  Believed: he has drowned somebody. Either one keeps one's word to him, and he stays hated and rich, or one does not.
  { id: 'n_late', name: 'Nine Hours Late', by: 'everard_crick', at: 'stiltwick',
    offer: ['Eyes up! The reflection in that water runs nine hours behind me.', 'At four today everyone can see what I did at seven this morning.', 'I collect debts. Can\'t afford to have people thinking well of me.', 'Stand in front of the water at four. Name your price.'],
    yes: 'Promise to block the view', no: 'Refuse the job',
    steps: [
      { do: 'listen', who: ['mumby', 'jory'], label: 'Hear the bets at the rail', lines: [['mumby', 'Penny for a place at the rail. Twopence if you want a cushion.'], ['jory', 'What\'s old Crick done this time?'], ['mumby', 'Drowned a debtor, I reckon. Look at those quiet little shoes.'], ['jory', 'He took Mum\'s clock, the prick. I\'ll pay a penny to watch him swing.']] },
      { do: 'wait', places: 1, label: 'Finish one area before the showing' },
      { do: 'choose', at: 'stiltwick', title: 'Keep Everard\'s secret?', lines: [['it', 'Four strikes. In the water, Everard creeps along with a bulging sack.']], opts: [
        { name: 'Let the crowd see', line: 'Break your promise and watch what the debt collector does at dawn.', usual: true, steps: [
          { do: 'stay', who: 'everard_crick', sec: 14, label: 'Watch the reflection from the bridge', lines: [['it', 'Everard winds the clock and slips it back onto Jory\'s mum\'s windowsill.'], ['it', 'A woman in a nightdress holds the lantern for him.'], ['it', 'On the bridge beside you, Everard stands alone.']] } ] },
        { name: 'Block their view', line: 'Keep your word. He\'ll keep his reputation.', end: ['Someone spat on me as I left the bridge. Beautiful.', 'Take your fee. First person ever to get money out of me.'], pay: { gold: 2.5, xp: 1, thing: { name: 'Shoes for a Bad Purpose', slot: 'boots', text: 'Felt soles. The whole town knows what a man wants with soles like that. The whole town is wrong.' } }, hour: 'Six in the morning. Don\'t ask where I\'m going.', book: 'Stiltwick still hates its debt collector. Every dawn, things mysteriously reappear on windowsills.' } ] } ],
    end: ['Thirty years building a reputation. Now they wave at me. I\'m ruined.', 'See who held my lamp? My wife. Couldn\'t stand a thief.', 'My reflection\'s nine hours behind. She\'s been gone thirty years.'],
    pay: { gold: 1.2, xp: 1, thing: { name: 'Shoes for a Bad Purpose', slot: 'boots', text: 'Felt soles. The whole town knew what a man wants with soles like that. He did not want to wake them.' } },
    hour: 'Seven in the morning. No use hiding my rounds now.', after: ['Move over a little, please. She walks on that side.'],
    book: 'Everyone knows Everard secretly returns what he takes for debts. They wave at him and the woman in the water.' },

  // An old man who cannot pass a shut door was page of the ballroom for one afternoon, and wants to know whether anybody noticed that he had slipped out.  Leaves: one looks at door handles.  A trial with one witness.
  // True: the court drowned waiting for him, behind a door that was not locked.  Believed: he ran off, and it did not matter. One holds the door for him before one knows what one is holding.
  { id: 'n_door', name: 'He Was to Hold the Door', by: 'florian_tuck', at: 'stiltwick',
    offer: ['Who shut that door? Here, let me hold it.', 'I was the Regent\'s page. My job was opening the ballroom door.', 'I slipped out to meet a girl. Then the whole court drowned.', 'Find out if anyone noticed I was gone, would you?'],
    yes: 'Visit the flooded ballroom', no: 'Leave the past buried',
    steps: [
      { do: 'listen', at: 'regents_chair', who: ['lady_sloe', 'chamberlain'], label: 'Listen at the ballroom door', lines: [['lady_sloe', 'Water\'s coming in under the door.'], ['chamberlain', 'The page will attend to it.'], ['lady_sloe', 'He slipped out. I saw him comb his hair.'], ['chamberlain', 'Then we shall wait. We do not open our own doors.'], ['lady_sloe', 'Chamberlain, it\'s over my shoes.'], ['chamberlain', 'An eel has entered my breeches. I shall lodge a complaint with the page.']] },
      { do: 'hold', what: 't_arch_door', where: 'side', sec: 40, label: 'Defend the open ballroom door', lines: ['The door swings wide at a touch. It was never locked.', 'The things living here now want it shut.', 'The court still waits in order of rank. No hand touches the latch.'] },
      { do: 'choose', at: 'stiltwick', title: 'What do you tell Florian?', lines: ['It\'s been sixty years. You can tell me straight.'], opts: [
        { name: 'Say nobody noticed', line: 'He can finally stop watching the door.', usual: true, say: ['Even the Chamberlain? Well. Who bothers looking at a page?'] },
        { name: 'Tell him they waited', line: 'He asked for the truth, even after sixty years.', flag: 'n_waited', say: ['Couldn\'t they have let themselves out?', ['hero', 'One finger opened it.'], 'But that was my finger\'s job.'], end: ['I\'ll go back. Sometimes it\'s still that afternoon in there.'], hour: 'Afternoons. Find me at the ballroom door.', book: 'Florian went back to hold the ballroom door. The dead have yet to walk through it.' } ] } ],
    end: ['Think I\'ll sit down. Haven\'t done that in a while.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The Jacket of a Page', slot: 'chest', text: 'Let out three times since. The comb is still in the pocket.' } },
    hour: 'Afternoons. Turns out I had the time all along.', after: ['I was damn good at opening doors, mind.'],
    book: 'Florian no longer holds every door he passes. Three neighbours have walked straight into them.' },

  // The end of the wheel. Dinah has made thirty ropes, twenty-nine of them for dead men, and asks who signs with an eel.  Leaves: silence, and then hunger.  A trial in which the judge has been fed by the accused. Closed to jokes.
  // True: she knows. She wants to hear whether anybody will say it.  Believed: she has not noticed whose table she eats at.
  { id: 'n_forty', name: 'Who Signs with an Eel', by: 'dinah_crane', at: 'stiltwick', need: { done: ['n_wheel', 'n_plates'] },
    offer: ['Take the far end of this rope. Walk backwards. Good.', 'Thirty men at the wheel. Thirty ropes. Twenty-nine men already dead.', 'I\'d have starved hunting the last one if the eel seller hadn\'t fed me.', 'Look at the final mark on that list. Who signs with an eel?'],
    yes: 'Hold Dinah\'s rope', no: 'Let her work',
    steps: [
      { do: 'stay', who: 'dinah_crane', sec: 12, label: 'Keep the last rope taut with Dinah', lines: [['it', 'Twenty-nine tags. Fever. Fell. Fever. Lost at sea. Choked on an eel.'], 'Every evening he brings me something hot. Never asks for a penny.'] },
      { do: 'choose', title: 'Who drew the eel on the list?', opts: [
        { name: 'Say you can\'t tell', line: 'Neither of you has named him. He\'ll be expecting her for supper.', usual: true, flag: 'n_kept_rolf', say: ['No. I can\'t tell either.', 'I\'ve asked everybody in town except the man who feeds me.'] },
        { name: 'Name Big Rolf', line: 'She\'ll have to face the man who\'s kept her fed.', flag: 'n_said_rolf', say: ['Yes. I thought it was his hand.'],
          steps: [{ do: 'listen', who: ['big_rolf', 'dinah_crane'], label: 'Listen outside the smokehouse', lines: [['big_rolf', 'I\'ve taken my collar off. Easier for you to get the rope round.'], ['dinah_crane', 'Put it back on, Rolf. You\'ll freeze.'], ['big_rolf', 'I turned the wheel a quarter turn. My hand still does it every night.'], ['dinah_crane', 'I know. I hear you lowering the basket.']] }],
          end: ['He uses my rope to send supper down. It\'s strong enough.'], hour: 'Evenings. Rolf takes one end and I take the other.', book: 'The last rope Dinah made for the men who drowned Low Mercy carries seventeen suppers down to the village every night.' } ] } ],
    end: ['Getting on for six. I ought to go. He always waits to eat.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Twenty-Nine Tags', slot: 'amulet', text: 'Fever. Fell. Over the sea. There is a thirtieth that says only: eel. It has been rubbed until the paper shines.' } },
    hour: 'Six. Wait, that\'s supper. Make it seven.', after: ['I stick to washing lines these days.'],
    book: 'I left the eel unnamed. Dinah still eats with Rolf every night. Neither has asked the other why.' },

  // ============================================================================================================ on the road, and by things found
  // A woman walks the gallows of another land, trying the ropes: she wants one that has held.  Leaves: one laughs, and is caught laughing.  Black comedy, the first of three.
  // True: it is for whoever drowned her village.  Believed: it is for her. (Whoever is cut down comes down, and is not always pleased.)
  { id: 'n_rope', name: 'One That Has Held', by: 'dinah_crane', at: 'gallows_road', need: { lvl: 8 },
    offer: ['Rotten. Stretched. Who the hell ties the knots on these gallows?', 'I walked all the way from the Fen for a decent rope.', 'Ours get damp. They let a body down at the worst possible moment.', 'Try a few. I want one that\'s held a man\'s weight.'],
    yes: 'Inspect the ropes', no: 'Leave the gallows',
    steps: [
      { do: 'find', what: 'l_hangmans_knot', where: 'way', n: 3, as: 'cut', wakes: 'flayed_watchman:1', label: 'Test the gallows ropes ({n}/{of})', lines: ['First rope snaps. Four pieces hit the dirt. All four thank you.', 'Strong hemp, lousy knot. He\'s halfway out of it already.', 'Twenty years on the same rope. The tenant refuses to budge.'] },
      { do: 'slay', foe: 'flayed_watchman', name: 'The Tenant of the Ninth Oak', rise: 'Occupied! Use the next tree!', fall: 'Careful... that\'s a load-bearing branch.', trait: 'tether', where: 'far', label: 'Defeat the Tenant of the Ninth Oak' } ],
    end: ['You thought I meant to hang myself, didn\'t you?', 'People always look relieved when I tell them it\'s for someone else.', 'A man turned the sluice wheel at Blackfen. My village drowned in its sleep.', 'One wheel. One man. Now I\'ve got the rope.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Rest of the Rope', slot: 'shoulders', text: 'She cut off what she needed and gave back the rest. It lies well over a shoulder. It has held before.' } },
    hour: 'After I\'ve found him. I\'ll have plenty of time then.', after: ['Tested it with a calf. Holds beautifully.'],
    book: 'Dinah left Gallows Road whistling. The rope is for whoever opened the sluice and drowned Low Mercy.' },

  // Thirty pairs of gloves hang in a drowned castle, each worn through in the right palm; Dinah comes for one man.  Leaves: one looks at one's own hands.  A detective story whose answer is of no use to anybody. Closed to jokes.
  // True: thirty turned the wheel, a quarter turn each, so that nobody had done it; and every night since they have tried to turn it back.  Believed: one man did it.
  { id: 'n_wheel', name: 'A Quarter Turn Each', by: { thing: 'v_barr_racks', where: 'side', line: 'Thirty pairs of work gloves hang beside the sluice at Blackfen.' }, at: 'blackfen_hold', need: { done: ['n_rope'] },
    offer: [['it', 'Only the right palms have holes. All thirty worn through in exactly one spot.'], ['hero', 'Dinah\'s looking for one man. What happened here?']],
    yes: 'Examine the sluice', no: 'Leave the gloves',
    steps: [
      { do: 'hold', what: 'v_mill_sluice', where: 'way', sec: 40, label: 'Hold the sluice wheel against the current', lines: ['One finger turns it left. Water roars towards Low Mercy.', 'The right grip shines like silver. The wheel won\'t turn back.', 'They spent years trying to close what opened so easily.'] },
      { do: 'letter', from: 'Orders nailed behind the sluice', hand: 'official', text: 'Fill the moat tonight. The sickness must be kept outside Blackfen. Low Mercy lies in the flood path. Give no warning. Leave the red lamp burning to keep the village calm. Thirty men will turn the wheel one quarter turn apiece. That way no single hand can be held responsible. Each man must sign below.', then: [['it', 'Twenty-nine names. The last signature is a drawing of an eel.']] },
      { do: 'guardian', label: 'Defeat the Lantern That Breathed' },
      { do: 'meet', who: 'dinah_crane', where: 'end', label: 'Show the order to Dinah', lines: ['The red window went dark. Did you find the man who drowned us?', ['hero', 'Thirty men. Each turned that wheel a quarter turn.']] } ],
    end: [['dinah_crane', 'Thirty names on a piece of paper.'], ['dinah_crane', 'I only brought one rope.'], ['dinah_crane', 'Where do I learn to make another twenty-nine?']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Thirtieth Pair', slot: 'gloves', text: 'The right palm is worn through, and has been darned, and is worn through again. They smell of smoke, and a little of eel.' } },
    who: 'dinah_crane', hour: 'Once the last rope\'s made. I\'ll let you know.', after: [['it', 'One pair of gloves is missing. The other twenty-nine drip on the floor.']],
    book: 'Thirty men shared the blame for drowning Low Mercy. Dinah has gone to Stiltwick to make a rope for each one.' },

  // The gravedigger of a parish where nobody can die any more is on his holidays, and would like to bury somebody.  Leaves: one loves him, and then one hears about the hole.  A holiday story.
  // True: his wife is one of those who cannot die, and asks for it every evening; it has been ready for years, and he lies.  Believed: he is out of practice.
  { id: 'n_dry', name: 'Six Feet, and Dry', by: { thing: 'v_dig', where: 'side', line: 'Someone is humming at the bottom of a freshly dug grave.' }, at: 'moonlit_necropolis', need: { lvl: 12 },
    offer: [['wat_dibble', 'Six feet down and bone dry! Go on, feel the soil!'], ['wat_dibble', 'Wat Dibble, Mourncross gravedigger. Here on holiday.'], ['wat_dibble', 'Back in the Fen they can\'t die anymore. I\'m getting rusty.'], ['wat_dibble', 'You\'ve got corpses to spare here. Could I bury one?']],
    yes: 'Find Wat a customer', no: 'Leave him on holiday',
    steps: [
      { do: 'slay', foe: 'tomb_shield', name: 'Sir Aubrey, Never Laid Straight', rise: 'I killed a giant twice! They buried me ON MY BLOODY SIDE!', fall: 'Face up this time, please.', trait: 'hides', where: 'far', label: 'Defeat Sir Aubrey for a second burial', then: [['wat_dibble', 'Two halves! Oh, you shouldn\'t have. I get to dig twice!']] },
      { do: 'hold', who: 'wat_dibble', where: 'far', sec: 40, label: 'Defend Wat while he digs', lines: ['Don\'t rush me. It\'s the corners people remember.', 'The soil stays where I put it. Imagine that!', 'Sleep well, Sir Aubrey. Lovely doing business with you.'] } ],
    end: [['wat_dibble', 'Four hundred empty graves back home. I bail out all but one each morning.'], ['wat_dibble', 'My wife\'s in bed 212. Every night she asks if hers is dry yet.'], ['wat_dibble', 'I say, "Nearly." It\'s been dry for years.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Twist of Dry Earth', slot: 'offhand', text: 'He weighed out two papers of it, like tea. The other one is for his wife, to look at.' } },
    who: 'wat_dibble', hour: 'Early mornings, after she wakes. She likes seeing my face first.', after: [['it', 'A square grave, dry and swept clean to the last corner.']],
    book: 'Wat went home to Mourncross. His wife asked about his holiday, then about the grave she\'s still waiting to use.' },

  // In a load of peat lies a man who was given to a field long ago, and he would like to know whether it helped.  Leaves: one does not want to have been the one who dug it up.  The gravest tale in the book. Closed to jokes.
  // True: it was a very good year. So they did it again, for sixty years: they lie under him in the same load.  Believed: he will be glad if it was good, and sorry if it was not.
  // To whoever writes chapter 11: he had only just moved there, they gave him supper, and he said yes so that it would be done with. Nobody here remarks on it.
  { id: 'n_year', name: 'Was It a Good Year', by: { thing: 'v_peatstack', where: 'side', line: 'A brown hand reaches from a stack of peat cut in the Fen.' }, at: 'forsaken_wilds', need: { lvl: 10 },
    offer: [['it', 'A man lies folded into the turf, cord still tight round his neck.'], ['peat_man', 'Sorry to trouble you. I\'ve been waiting to ask someone.'], ['peat_man', 'I\'d just moved there when they gave me to the fields for the barley.'], ['peat_man', 'Did they get a good harvest?']],
    yes: 'Look beneath the peat', no: 'Leave him in peace',
    steps: [
      { do: 'hold', what: 'v_peatstack', where: 'here', sec: 30, of: ['lost_pilgrim'], label: 'Guard the peat stack and dig', on: [['it', 'Someone wants to keep this ground undisturbed.']], lines: ['A torn sack spills fat grains of barley. A fine crop.', 'Another hand beneath his. Another cord. Then another.', 'Sixty-one men in all. One every year. They tied the last knot in haste.'], then: [['peat_man', 'You stopped digging. How did we do?']] },
      { do: 'choose', title: 'What should the first man know?', opts: [
        { name: 'The barley grew well', line: 'Answer only what he asked. He can rest believing he helped.', usual: true, say: [['peat_man', 'Good. That\'s all I needed to hear.'], ['peat_man', 'They gave me a good supper first. Treated me like family.']] },
        { name: 'They did it every year', line: 'Tell him about the sixty men beneath him.', flag: 'n_told_peat', say: [['peat_man', 'Sixty more?'], ['peat_man', 'I said yes so that it would be over.']],
          steps: [{ do: 'lead', who: 'peat_man', where: 'here', to: 'end', label: 'Escort him across the moor', lines: { up: 'Which way is home? I\'ll keep up. I\'m light now.', on: ['Each one will think he was the only one.'], fear: 'Look after yourself. I\'ve already had my turn.', out: 'I can follow the water from here.' } }],
          end: [['peat_man', 'I\'ll start with the last man. They gave him so little time.']], hour: 'Winter nights. There are plenty of us to take a turn.', book: 'I told the man in the peat about the sixty who followed him. He visits them each in turn so nobody waits alone.' } ] } ],
    end: [['it', 'He pulls a blanket of turf over his shoulders and smiles.']],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'A Cord, Neatly Tied', slot: 'amulet', text: 'Three strands, and a knot that hurts no more than it must. Somebody took trouble over it.' } },
    who: 'peat_man', hour: 'At harvest. I know a little about barley.', after: [['it', 'The peat lies undisturbed. Nobody will burn it now.']],
    book: 'I told the man in the peat the harvest was good. I kept quiet about the sixty men who followed him.' },

  // A note in a bottle asks politely for the bottle back; its owner is stranded, and does not like to insist.  Leaves: one laughs aloud, and is sorry a minute later.  Farce, with seven years in it, and a pair of boots.
  // True: the water round his island comes to the knee. Mr Lamb, who dived into it on the first day, was taken for proof that it did not.  Believed, by him and by us: he is cut off.  Remembered in the Seas: n_bottle_on.
  { id: 'n_bottle', name: 'Kindly Return the Bottle', by: { thing: 'l_mana_flask', where: 'way', line: 'A drifting bottle has run aground in a puddle.' }, at: 'fungal_grotto', need: { lvl: 13 },
    offer: [['it', 'The cork bears dozens of little tooth marks.'], ['it', 'Inside, a neatly folded letter begins with a request for the bottle.']],
    yes: 'Read the message', no: 'Send it on its way',
    steps: [
      { do: 'letter', from: 'A very polite request', hand: 'neat', text: 'Dear stranger, please return this bottle to the little island on your left. It\'s my only means of correspondence and I can\'t send a second letter until it comes back. Sorry to trouble you. Yours, Tobias Meek. P.S. I should mention that I\'m stranded.' },
      { do: 'lead', at: ['reedmaze', 'fungal_grotto'], who: 'tobias_meek', where: 'side', to: 'end', label: 'Walk Tobias off the island', lines: { up: ['Oh, my bottle! How kind. Where did you moor the boat?', ['hero', 'Didn\'t bring one. I walked.'], 'Walked? How deep is the water?', ['hero', 'Barely up to my knees.'], 'Ah. From here it looks rather deeper.'], on: ['Mr Lamb dived in on day one. Naturally I assumed it was deep.', ['it', 'Two boots stick out of the mud, soles skyward. Tobias removes his hat.']], fear: 'No hurry! I\'ll just wait here another year!', out: 'Seven years. Someone shouted "One moment" the first week. Seemed rude to interrupt.' } } ],
    end: [['tobias_meek', 'May I borrow the bottle back? Someone else might be waiting.'], ['tobias_meek', 'I\'ve written "Have you tried walking?" in large friendly letters.']], flag: 'n_bottle_on',
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers, Rolled to the Knee', slot: 'legs', text: 'He kept them rolled up for seven years, in case. He had simply never liked to put a foot in.' } },
    who: 'tobias_meek', hour: 'Whatever hour nobody else wants. Don\'t trouble yourselves.', after: [['it', 'A ripple crosses the puddle. The bottle has floated on.']],
    book: 'Tobias walked off his island through knee-deep water. His bottle is back afloat with advice for the next castaway.' },

  // A laundress went to the doctors with a splinter, and they gave her arm to a clerk; she has followed it into the next land.  Leaves: one is in love with an arm.  Farce with a happy end, and some dead with very clean necks.
  // True: the arm goes on washing whatever it meets, alive or not, and wants to go home as much as she wants it.  Believed: there is a thief.
  { id: 'n_arm', name: 'She Would Know It Anywhere', by: 'keziah_stork', at: 'weeping_orchard', need: { lvl: 9 },
    offer: ['Catch that clerk! He\'s running off with my best arm!', 'Went to the Rookery for a splinter. Just a splinter!', 'The surgeons took my washing arm and sewed it onto a pen pusher.', 'Follow the clean collars. My arm can\'t abide a stain.'],
    yes: 'Track the washing arm', no: 'Stay out of it',
    steps: [
      { do: 'take', what: 'a starched collar', n: 3, of: ['graft_man'], rate: .6, label: 'Take starched collars from foes ({n}/{of})', then: [['hero', 'Somebody ironed this while he was wearing it.']] },
      { do: 'follow', label: 'Follow the trail of clean laundry', signs: [['v_scare_m', 'A scarecrow in a spotless shirt. Even the straw\'s been combed.'], ['h_trough', 'Scrubbed trough. Scrubbed pig. Deeply offended pig.'], ['v_mill_drowned', 'A strangled corpse. Someone washed the neck afterwards.'], ['h_signpost', 'A trail of suds doubles back towards the gate.']] },
      { do: 'meet', who: 'lubin_speke', where: 'gate', label: 'Question Lubin at the gate', lines: ['I woke up after surgery with a strange hand washing behind my ears.', 'It wrings everything. Used to keep hens. Had soup for a month.', 'Catches me picking my nose, it slaps me. Mother would be delighted.', ['it', 'The arm recognises Keziah and waves frantically.']] } ],
    end: [{ say: 'See? That\'s my wave!', act: 'wave' }, 'He offered it back. Like I\'d trust those butchers with another stitch!', 'I\'ll keep the clerk. Arm does the washing and he does the sums.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Glove Left Over', slot: 'gloves', text: 'They have three hands between the two of them. That makes two pairs, and one over.' } },
    hour: 'Mondays after the wash. We start at four.', after: ['Lubin has finally stopped asking permission to scratch his own head.'],
    book: 'Keziah went looking for a stolen arm. She came home arm in arm with a new business partner.' },

  // A woman wants the bed beside her husband's, and beds are for the sick.  Leaves: one smiles, and then one looks for something to do with one's hands.  A love story in a plague ward.
  // True: she has been ill for a year and has told nobody, because then they would put her on the women's side.  Believed: she is a healthy nuisance.
  { id: 'n_bed', name: 'The Bed by the Window', by: 'dorcas_lusby', at: 'plague_sewers',
    offer: ['Watch my husband\'s feet. The left came off Sunday. He hasn\'t noticed.', 'Eleven years he\'s been dying. Never was one to hurry.', 'They won\'t give me the bed beside him. Patients only.', 'There\'s a corpse in it now. They even give the bastard pudding!'],
    yes: 'Clear the window bed', no: 'Leave the ward alone',
    steps: [
      { do: 'slay', foe: 'shroud_warden', name: 'The Patient in Seven', rise: 'The doctor prescribed complete bloody rest!', fall: 'Nurse? Refund...', trait: 'hides', where: 'side', label: 'Defeat the Patient in Seven', then: [['it', 'A card under the pillow reads "Dorcas Lusby. Fourteen months ill."'], ['hero', 'She kept her admission card hidden.']] },
      { do: 'choose', title: 'Should the ward see Dorcas\'s card?', lines: [['it', 'The rules put sick women beyond the dividing wall.'], 'Tell them and they\'ll move me away from him.'], opts: [
        { name: 'Hide the card', line: 'She stays beside her husband but gets no treatment.', usual: true, say: ['Lovely bed. I\'ll be up before they do their rounds.'] },
        { name: 'Admit Dorcas', line: 'She gets care in the women\'s ward on the far side of the wall.', flag: 'n_wall', say: ['I was hoping you couldn\'t read.', 'They tell me the view of the wall is excellent.'], end: ['Could you pull his blanket up? I can\'t reach from here.'], hour: 'Any night. They took my knitting away.', book: 'Dorcas gets treatment behind the dividing wall. She knocks twice each evening. Eventually her husband knocks back.' } ] } ],
    end: ['Will you tell him to cover his feet? He won\'t listen to me.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Left Sock, Unfinished', slot: 'boots', text: 'She has been on the heel for eleven years. She has not told it, either, about the foot.' } },
    hour: 'Nights. Between the two of us there\'s always somebody awake.', after: ['He asked who was there. I blamed the wind.'],
    book: 'I hid Dorcas\'s card. She slips into bed beside her husband every night. Neither of them is getting better.' },

  // The girl who keeps a gate at the plague abbey wants her hands tied, because she comes from a town where what knocks is answered.  Leaves: a chill, exactly where one was laughing.  A ghost story with the ghost on the inside.
  // True: she has been answering with her foot all along; that is how they always find a gate with somebody behind it.  Believed: she is only nervous.  (To whoever builds the ward: every wave of the hold begins with a shoe under a bench. Whoever listens has the end before it is told.)
  { id: 'n_tibby', name: 'I Am from Stiltwick', by: 'tibby_dabb', at: 'swamp_abbey', need: { done: ['n_deaf'] },
    offer: ['Got a bit of string? Tie my hands to this bench.', 'My orders are to guard this gate and ignore the knocking.', 'Three gates here. They always pick mine.', 'I grew up in Stiltwick. We answer every knock. It\'s in our bones.'],
    yes: 'Help Tibby keep still', no: 'Trust her to manage',
    steps: [
      { do: 'stay', who: 'tibby_dabb', where: 'gate', sec: 11, label: 'Practise ignoring the knocks', lines: [['it', 'Two taps come from the other side of the gate.'], 'See? Both hands still. Didn\'t answer at all.', 'Feels horribly rude, doesn\'t it?'] },
      { do: 'hold', who: 'tibby_dabb', where: 'gate', sec: 60, label: 'Protect Tibby at the gate', lines: ['Pull the string tighter. Five knocks now. Five, and no reply!', 'Why this gate every time? Knock that one\'s teeth in!', 'Silence! And my hands haven\'t moved an inch. You saw.'] } ],
    end: [['it', 'Under the bench, her left shoe has a hole worn clean through the toe.'], 'Five knocks, though. I had to answer somehow.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The String She Was Tied With', slot: 'amulet', text: 'Good string. The knots have held. Nobody had thought of her feet.' } },
    hour: 'Any hour. You can count on an answer.', after: ['They moved me to the quiet gate. Give it a day.'],
    book: 'Tibby held her hands still and answered with her foot. Whichever gate she guards, the knocking finds her.' },

  // A woman throws marigolds to her mother, who is buried in the water on the ceiling, and they always come back down.  Leaves: one looks up, and waves.  A ghost story told from both sides. Closed to jokes.
  // True: up there her mother comes on Sundays with violets, for a daughter who is dead.  Believed: flowers do not stay up.  (Drusilla has come after you with her cushion: both women are in one picture at the end.)
  { id: 'n_flowers', name: 'Third from the Left', by: 'drusilla_tern', at: 'flooded_crypts',
    offer: ['Look up. The water runs across the ceiling here. Our dead lie beneath it.', 'My mother\'s third from the left. I visit every Sunday.', 'I throw marigolds up to her. They always fall short.', 'Water hangs lower over the tombs. Could you throw from there?'],
    yes: 'Take her marigolds', no: 'Leave them with Drusilla',
    steps: [
      { do: 'carry', what: 'p_flowers', name: 'Marigolds', rule: 'whole', to: 'end', label: 'Carry the marigolds under the low water', lines: { up: 'Fresh marigolds on a string. Every brown petal picked away.', hurt: 'Loose petals hesitate between the floor and ceiling.', out: 'The water brushes the top of your head.' } },
      { do: 'find', where: 'end', what: 't_sarcophagus', as: 'touch', label: 'Throw the flowers from the tomb', lines: ['The marigolds break the surface. This time they stay.'], then: [['it', 'A wet bouquet tied with blue thread drops into your hands.'], ['hero', 'She sent back violets.']] },
      { do: 'stay', who: 'drusilla_tern', where: 'end', sec: 9, label: 'Show Drusilla the violets', lines: ['I never brought her those.', 'Blue thread. She tied everything with blue thread.'] } ],
    end: ['She visits on Sundays too. Up there, I\'m the one who\'s gone.', { say: 'I think I\'ll wave to her.', act: 'wave' }],
    pay: { gold: 1, xp: 1, thing: { name: 'A Wreath of Wet Violets', slot: 'helm', text: 'As fresh as if somebody had only just let go of them. From above, somebody had.' } },
    hour: 'Sundays. Look up and you\'ll see us both.', after: ['Mother brought her cushion today. See the little tassels?'],
    book: 'Drusilla takes marigolds to her mother\'s grave. From the other side of the water her mother brings violets to hers.' },

  // A farmer of eighty-one has come to a castle that his sister built in a night, because fifty years ago he said that he would eat his hat.  Leaves: one laughs until the mustard, and then the floor sighs.  A quarrel between two people of whom one is under the house.
  // True: she only wanted him to come and look. The castle stands on her hand, and she could not put it down before he had said that it was big.  Believed: he has come to pay a bet.  (The great hand of basalt that holds Hexenmere up is hers.)
  { id: 'n_hat', name: 'A Hat, with Mustard', by: 'hosea_huckle', at: 'hexenmere',
    offer: ['Where\'s my sister? I\'ve come to eat my hat.', 'She swore she\'d build a castle overnight. I said maybe a henhouse.', 'Told her if it stood by morning I\'d eat this hat.', 'Been avoiding the place fifty years. Walk in with me?'],
    yes: 'Escort Hosea inside', no: 'Leave the bet unpaid',
    steps: [
      { do: 'lead', who: 'hosea_huckle', to: 'end', label: 'Guide Hosea through his sister\'s castle', lines: { up: 'Sixty years of sweat in this felt. It\'ll make its own gravy.', on: [['it', 'Over the entrance someone carved "Wipe your feet. Tell me it\'s big."'], 'Stairs leading to stairs. That\'s my sister all over.'], fear: 'Hands off my lunch!', out: 'Nine kitchens. She always did say I came for the food.' } },
      { do: 'slay', foe: 'mill_sackman', name: 'The Ninth Cook', size: 1.6, rise: 'FIFTY YEARS LATE! SIT DOWN AND EAT THE DAMN THING COLD!', fall: 'Would it kill you to compliment the cook?', trait: 'fumbles', where: 'end', label: 'Defeat the Ninth Cook' },
      { do: 'stay', who: 'hosea_huckle', where: 'end', sec: 13, label: 'Stay while Hosea eats his hat', lines: ['She remembered the mustard.', ['it', 'He eats the brim, crown and band. One fortunate louse escapes.'], ['it', 'A stone hand supports the entire castle. Cloth shows at the wrist.'], 'I\'d know that sleeve anywhere. Mother stitched it.'] } ],
    end: ['Fifty years she\'s held it up waiting for me to look.', 'I said it was the finest castle I\'d seen. She sighed and let go.', 'Stairs go nowhere. Nine kitchens and not a bloody bed. Still, it\'s big.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The Hatband', slot: 'helm', text: 'All that was left on the plate. He is eighty-one, and asks that it be put down that he tried.' } },
    hour: 'Dry mornings. I\'ve nothing left to keep the rain off.', after: ['The hatter says give my insides a week before ordering another.'],
    book: 'Hosea ate his hat and told his sister what she\'d waited fifty years to hear. He\'s building a bed in the warmest kitchen.' },

  // A man has rented a hut on the back of a sleeping beast for thirty years, and all he wants is a receipt.  Leaves: one laughs very loud, and then one would like to have asked first.  A tenant's grievance that turns out to have been a friendship.
  // True: she put every coin of it under the low end of his hut, so that his table stood straight. And it was not her mouth.  Believed: she swallowed it.
  { id: 'n_rent', name: 'Never a Receipt', by: 'barnabas_weir', at: 'mire_mother_hunt',
    offer: ['My hut\'s on the Mire Mother\'s back. Thirty years a tenant. Never a receipt.', 'Every month I drop rent into that warm hole. She shudders. That\'s it.', 'You\'re going in after her? Mind my good cup.', 'While you\'re down there, find out what she did with my money.'],
    yes: 'Trace the rent money', no: 'Leave it between them',
    steps: [
      { do: 'lair', lair: 'mire_mother_hole', label: 'Clear the Mire Mother\'s lair under the hut', then: [['hero', 'Barnabas, that wasn\'t her mouth.'], ['barnabas_weir', 'Oh hell. Thirty years I\'ve leant in there and said good morning.']] },
      { do: 'find', what: 'l_gold_pile', where: 'side', as: 'touch', label: 'Search beneath the hut for the rent', lines: ['Every coin, neatly stacked under the low end of the hut.'], then: [['it', 'You remove one. A cup slides off the table.']] } ],
    end: ['All this time I thought I\'d built a good straight table.', 'She rolled over every night. Never spilt my tea once.', 'Paid up till spring. Who do I give notice to now?'], home: true,
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Thirty Years, Paid in Full', slot: 'ring', text: 'One of his coins, worn flat from holding up a house. There is a mark in it, as of a very large thumb.' } },
    hour: 'First of the month. I\'ll be up with nobody to pay.', after: ['It\'s terribly still. I keep holding on to my cup.'],
    book: 'The Mire Mother kept Barnabas\'s floor level with his rent. He lives on a raft now. Every rent day he rows back and knocks.' },
];
