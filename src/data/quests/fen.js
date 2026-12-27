// The Drowned Fen: twenty quests, nine in Stiltwick, eleven at halts and by things found. How one is written: docs/QUESTS.md; what is true: docs/STORY.md; the places: docs/briefs/fen_cards.md.
// The land asked for one thing, that nobody should die, and got it. So these are about people who put something down for a moment: a hat, a hand on a wheel, a stretcher, a door.
// Letter 3 is never told here. One walks past its stretcher (n_nights), sleeps in its beds (n_bed), and hears of its holes (n_dry): three of twenty.
//
// CHAINS. The wheel: n_plates (nobody says what for), n_rope (Gallows Road, today), n_wheel (Blackfen), n_forty (Stiltwick). Dinah Crane in three of them: cheerful with one rope, silent before forty names, a ropemaker who has understood. Big Rolf is liked first and known last.
//         The rule: n_deaf (what knocks is answered, from the warm side), n_tibby (the same, from the other).    By the way: number two hundred and twelve in n_nights is the wife in n_dry.
// FLAGS for whoever writes on. n_bottle_on: a corked bottle is afloat, and in it, in a neat hand: have you tried walking? Somebody on a rock in the Seas may find it; there it is not shallow, and they get off all the same.
//         n_told_peat: a brown man goes through the bogs from one to the next. n_waited: Florian Tuck holds the ballroom door. n_kept_rolf or n_said_rolf: what Dinah and Rolf are to each other when they take hold of one chain in the last chapter.
// TODAY one can play n_deaf, n_parcel, n_late (all in Stiltwick), n_rope, n_arm, n_year, n_dry, n_bottle (in the Vale, the Forest, the Grotto).
// FOR THE BUILDER of the hunt: n_rent goes down into `mire_mother_hole` (step lair). Three take turns as guardian up there, but the hole is always hers: give it a line in places.js. Mourncross is a siege, where nobody asks for anything, so Tibby Dabb is met at Blackfen, one place before it.

export const PEOPLE = {
  // ---- people who live in Stiltwick already (src/lands/stiltwick/people.js, `is`: whom they are there). Here only so that the book knows their names, and for Rolf, who is met outside as well
  ingrith: { name: 'Ingrith', job: 'Listens at the floor', k: 'old', is: 'folk_listener', look: 'as in the town; a brass ear trumpet, and the cheek she lies on is polished', model: 'folk_bramble',
    say: ['Hush. No. That was a duck.', 'I taught my niece all I know. She always answers.'] },
  big_rolf: { name: 'Big Rolf', job: 'Eels in, eels out', k: 'worker', is: 'folk_carrier', look: 'as in the town; very large, hair cropped like a soldier and gone grey, rubs his right palm', model: 'folk_bjorn',
    say: ['Have you had anything hot today?', 'Take it. I have brought too many. I always bring too many.'] },
  jory: { name: 'Jory the ferryman', job: 'Ferryman', k: 'worker', is: 'folk_ferryman', look: 'as in the town; one shoulder a hand higher than the other from the oar', model: 'folk_ulf',
    say: ['I take you over. Some I bring back. It is the same price.', 'My oar found the bottom once. It let go again.'] },
  net_pell: { name: 'Pell', job: 'Net mender', k: 'worker', is: 'folk_mender', look: 'as in the town; a needle behind the ear, sells cushions', model: 'folk_quill',
    say: ['I only do the holes. The rest of the net is no trouble.', 'Hold this knot. Now you live here.'] },
  maren_lamplight: { name: 'Maren Lamplight', job: 'Lamp oil and other light', k: 'merchant', is: 'npc_enchant', look: 'as in the town; counts things off on her fingers, sits with her face to the water', model: 'folk_ottilie',
    say: ['It burns quite well under water. You will have noticed.', 'I go round twice. Once to lock it, and once to see.'] },
  postmistress_aud: { name: 'Postmistress Aud', job: 'Parcels for the drowned', k: 'merchant', is: 'npc_gamble', look: 'as in the town; a stamp on a ribbon round her neck, never looks up', model: 'folk_hilda',
    say: ['Next. There is nobody behind you. It is the form.', 'We do not lose things here. We keep them.'] },
  doctor_emmeran: { name: 'Doctor Emmeran', job: 'The doctor who stayed', k: 'merchant', is: 'npc_socket', look: 'as in the town; good black coat gone at the elbows, never takes his gloves off', model: 'folk_tomas',
    say: ['I am so sorry. Did that hurt? It will.', 'I only do boils. One knows where one is with a boil.'] },
  // ---- people Stiltwick has not got yet
  septimus_penny: { name: 'Septimus Penny', job: 'A parcel', k: 'old', look: 'man of eighty-four in brown paper to the chin, string, red wax, his hat on outside it; stands among the other parcels', model: 'folk_tobin',
    say: ['Fragile. I am afraid so.', 'Not by the string, if you please.'] },
  humphrey_snuff: { name: 'Humphrey Snuff', job: 'Chandler', k: 'merchant', look: 'round man of fifty, wax to the wrists, a black band on his sleeve, moves his lips when he counts', model: 'folk_varric',
    say: ['Tallow for the living. Wax for those who ask nicely.', 'I give credit. I have never yet been let down from below.'] },
  absalom_crick: { name: 'Absalom Crick', job: 'Lends money', k: 'merchant', look: 'very tall man of sixty all in black, a ledger on a chain, soft felt shoes', model: 'folk_halric',
    say: ['Do you owe me? Not yet.', 'I never forget a sum. I have tried.'] },
  florian_tuck: { name: 'Florian Tuck', job: 'Holds doors', k: 'old', look: 'man of seventy-seven, very upright, in the jacket of a page, let out three times; one hand always on some door', model: 'folk_zebulon',
    say: ['Mind the step. I have my foot against it.', 'It is no trouble. I am standing here anyway.'] },
  // ---- on the road
  dinah_crane: { name: 'Dinah Crane', job: 'From Low Mercy', k: 'worker', look: 'woman of forty, barefoot, raw red hands, a coil of rope worn like a shawl', model: 'folk_maeve',
    say: ['Somebody has tied that very badly.', 'I sleep well. I always ask people whether they do.'] },
  keziah_stork: { name: 'Keziah Stork', job: 'Laundress', k: 'worker', look: 'woman of fifty-five built like a barn door, the left arm bare and red, the right sleeve pinned up with a clothes peg', model: 'folk_bess',
    say: ['I can do most things with the one. Not clapping.', 'Give me that shirt. No, now.'] },
  lubin_speke: { name: 'Lubin Speke', job: 'Clerk, mostly', k: 'worker', look: 'small pale clerk of thirty with the big red right arm of a laundress, stitched on at the shoulder, a chalk number on it; it folds whatever is near', model: 'folk_finn',
    say: ['I do apologise. It means well.', 'It gets up at four. I come along.'] },
  wat_dibble: { name: 'Wat Dibble', job: 'Gravedigger, on his holidays', k: 'worker', look: 'short broad man of sixty, clay to the thighs, his best neckcloth on, a spade he has polished', model: 'folk_dain',
    say: ['I go home on Monday. She will ask if I saw anything nice.', 'Listen to that. No drip anywhere. I could stay here for ever.'] },
  peat_man: { name: 'The Man in the Peat', job: 'From the Fen, a while ago', k: 'worker', look: 'man of forty, brown and creased as a boot, red hair, bare feet, a plaited cord round his neck, very good manners', model: 'folk_hale',
    say: ['It is very dry up here. I am not used to it.', 'Nobody has come about the cord. I expect they are busy.'] },
  tobias_meek: { name: 'Tobias Meek', job: 'Not in trouble', k: 'old', look: 'man of fifty, hat brushed, trousers rolled to the knee, his shoes round his neck by the laces', model: 'folk_odo',
    say: ['After you. I have had my turn.', 'I always look first. One cannot tell by looking.'] },
  dorcas_pell: { name: 'Dorcas Pell', job: 'Visiting', k: 'old', look: 'woman of fifty, always knitting, a shawl pinned high so that nobody sees her neck', model: 'folk_rowena',
    say: ['Thirty-two, and turn. Do not make me laugh.', 'He sleeps with his mouth open. So that one knows.'] },
  tibby_dabb: { name: 'Tibby Dabb', job: 'Porteress at Mourncross', k: 'guard', look: 'girl of nineteen, a ring of keys, sits on her own hands, the left shoe gone at the toe', model: 'folk_mira',
    say: ['What was that? Was that somebody?', 'My aunt hears for the whole town. I only answer.'] },
  drusilla_tern: { name: 'Drusilla Tern', job: 'Visiting her mother', k: 'old', look: 'woman of sixty in a bonnet, flat on her back on a tomb, a bunch of marigolds on her chest', model: 'folk_hilda',
    say: ['Lie down. One cannot talk to her standing up.', 'You get used to it. Then you get a stiff neck.'] },
  hosea_huckle: { name: 'Hosea Huckle', job: 'Farmer', k: 'old', look: 'man of eighty-one, white hair, bareheaded, carries a flat old hat before him in both hands like a dish', model: 'folk_tobin',
    say: ['It is felt. I asked the hatter. He said: boil it first.', 'She had the ideas. I had the hat.'] },
  barnabas_weir: { name: 'Barnabas Weir', job: 'Tenant', k: 'old', look: 'old man in a wicker coat, pipe, a full cup in one hand that he never spills, whatever the ground does', model: 'folk_gorm',
    say: ['She breathes in at six. Hold on to your cup.', 'It is a quiet spot. It only moves at night.'] },
  // ---- seen, or heard, once
  last_rat: { name: 'The Two Hundredth', job: 'Of the procession', k: 'kids', size: .55, look: 'an upright rat as high as a knee, in a surplice put on back to front, both hands round a candle', model: 'folk_gobble', say: ['Tk.', 'Tk. Tk.'] },
  number_four: { name: 'Number Four, Mercy Street', job: 'At home', k: 'old', look: 'a drowned housewife, nightcap and apron, seen from the elbows up over a gutter, water running out of her sleeves', model: 'folk_agnes', say: ['We are in, thank you.', 'Wipe your feet. Oh. Well, never mind.'] },
  lady_sloe: { name: 'Lady Sloe', job: 'Of the court', k: 'royal', look: 'lady of fifty in turquoise silk, dry and rosy in the sun, lifts her hem without looking down', model: 'folk_ysabet', say: ['What a long afternoon it is.', 'I was promised an ice.'] },
  chamberlain: { name: 'The Chamberlain', job: 'Of the court', k: 'royal', look: 'stout man of sixty, old gilt, a white staff, dry and well dressed in the sun', model: 'folk_edric', say: ['Everything is in hand. Whose, I could not say.', 'One does not run.'] },
};

export const HALTS = {
  stiltwick: [{ who: 'dinah_crane', act: 'weave2', when: { done: ['n_wheel'] } }, { who: 'septimus_penny', act: 'stand', when: { done: ['n_parcel'] } }, { who: 'absalom_crick', act: 'count', when: { done: ['n_late'] } }, { who: 'humphrey_snuff', act: 'dip', when: { done: ['n_candles'] } }],
  gallows_road: [{ who: 'dinah_crane', act: 'peer', when: { not: ['n_rope'] } }],
  weeping_orchard: [{ who: 'keziah_stork', act: 'point' }, { who: 'lubin_speke', act: 'fit', when: { done: ['n_arm'] } }],
  moonlit_necropolis: [{ who: 'wat_dibble', act: 'peer2', when: { done: ['n_dry'] } }],
  reedmaze: [{ who: 'peat_man', act: 'sit', when: { flag: ['n_told_peat'] } }],
  sunken_village: [{ who: 'big_rolf', act: 'dip', when: { done: ['n_plates'] } }],                                            // he lets the basket down himself now
  blackfen_hold: [{ who: 'tibby_dabb', act: 'sit', when: { done: ['n_deaf'], not: ['n_tibby'] } }, { who: 'dinah_crane', act: 'lift', when: { flag: ['n_said_rolf'] } }, { who: 'big_rolf', act: 'lift', when: { flag: ['n_said_rolf'] } }],      // both of them at the wheel, one on each side
  plague_sewers: [{ who: 'dorcas_pell', act: 'weave' }],
  flooded_crypts: [{ who: 'drusilla_tern', act: 'wave' }],
  mire_mother_hunt: [{ who: 'barnabas_weir', act: 'swig' }],
  hexenmere: [{ who: 'hosea_huckle', act: 'stand' }],
  regents_chair: [{ who: 'florian_tuck', act: 'stand', when: { flag: ['n_waited'] } }],
};

export const QUESTS = [
  // ============================================================================================================ Stiltwick
  // The woman who hears every knock for the town has been deaf for nine years, and wants somebody to count for her.  Leaves: warm, all evening.  A comedy of manners.
  // True: the town has stamped in her place from the first day, and she has known it from the second.  Believed: if it came out she would be finished.
  { id: 'n_deaf', name: 'How Many Was That', by: 'ingrith', at: 'stiltwick',
    offer: ['Sit down. Closer. Look as if you were asking the way.', 'I listen for the town. It knocks, I count, and everybody answers.', 'I have not heard a thing for nine years.', 'When it knocks, squeeze my arm. Once for each. Could you do that?'],
    yes: 'I will count for you.', no: 'Ask somebody you know.',
    steps: [
      { do: 'stay', who: 'ingrith', sec: 16, label: 'Sit with Ingrith and count', lines: [['it', 'It knocks. Three times, just under your boots.'], ['it', 'Before you have moved, somebody by the smokehouse stamps. Three times, hard.'], 'Three. You are quick.', ['hero', 'That was not me.']] },
      { do: 'listen', who: ['big_rolf', 'jory'], label: 'Find out who stamped', lines: [['big_rolf', 'My knee is going. You take Wednesdays.'], ['jory', 'Does she suspect?'], ['big_rolf', 'Nine years, and never. She says: three, as if she had heard it.'], ['jory', 'Stamp harder, then. She ought to feel it in her teeth.'], ['big_rolf', 'If it ever comes out, I shall say it was you.']] } ],
    end: ['So it is Rolf this week. He comes down harder on the left.', 'Nine years they have stamped for me, and think I have not noticed.', 'Do not tell him. It is the only exercise he gets.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'An Ear Trumpet, Like New', slot: 'offhand', text: 'Brass, and very fine. A moth moved into it in the second winter, and has raised a family there.' } },
    hour: 'Any hour. I am told that I never miss one.', after: ['Two, just now. I saw Rolf limp.', 'My niece has a gate at Mourncross. They wanted somebody who always answers.'],
    book: 'Ingrith still hears every knock in Stiltwick. It takes eleven people.' },

  // A lamp-oil seller has watched the lamp she left burning, under the water, for twelve years; she wants it put out.  Leaves: one laughs, and it hurts.  A love story with the husband left out.
  // True: she had put it out. He went back for nothing, and the window she watches is the neighbour's.  Believed: it is her lamp.
  { id: 'n_lamp', name: 'Door, Shutters, Cat', by: 'maren_lamplight', at: 'stiltwick',
    offer: ['Door, shutters, cat. I did the door, the shutters and the cat.', 'I told Piers: I have left the lamp on. He went back to see.', 'That was the night the water came. And there it is, look. Still burning.', 'Twelve years I have lain here and watched it. Will you put it out?'],
    yes: 'I will put it out.', no: 'Not tonight.',
    steps: [
      { do: 'follow', at: 'sunken_village', label: 'Find her house in Low Mercy', signs: [['h_signpost', 'Mercy Street. There is moss on it, and a heron.'], ['t_arch_door', 'A red door, locked twice. She did the door.'], ['v_mill_dish', 'A saucer on the step. She did the cat.'], ['v_mill_house', 'The shutters are hooked. There is no light behind them.']] },
      { do: 'find', what: 'v_barr_lantern', where: 'side', as: 'take', label: 'Find the lamp', lines: ['On the table a lamp. Beside it a hat, put down for a moment.'], then: [['hero', 'It is cold.'], ['it', 'The window that is lit is the one next door.']] },
      { do: 'give', at: 'stiltwick', who: 'maren_lamplight', what: 'the lamp', label: 'Take Maren Lamplight her lamp', lines: ['It is heavy. It is full.', 'Then it was out.'] } ],
    end: ['So that is Peg Furlong\'s window. Twelve years, over Peg Furlong.', 'He will have stood there up to the knee and said: that woman.', 'He had a lovely way of saying it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Full Lamp', slot: 'offhand', text: 'Trimmed, wiped, and turned down for the night. She had done everything, and then she said one thing more.' } },
    hour: 'From midnight. I have got used to being awake.', after: ['Door, shutters, cat, lamp. I did all four.'],
    book: 'Maren Lamplight sleeps with her face to the wall now. She has sent Peg Furlong a bill for the oil.' },

  // The man who carries the eels sends seventeen hot suppers down to a drowned village every night, and tonight the rope has gone.  Leaves: tenderness, and one small splinter that hurts only later.  A fairy tale.
  // True: he was the fortieth man at the wheel that drowned them (n_wheel, n_forty), and they wash his plates.  Believed: he is simply kind. He is that, too.
  { id: 'n_plates', name: 'Supper for Low Mercy', by: 'big_rolf', at: 'stiltwick',
    offer: ['Eat that. Nobody stands in front of me with nothing in them.', 'Every night I let a basket down to Low Mercy. Seventeen suppers, hot.', 'People say they are dead. Nobody has ever said that they are not hungry.', 'Tonight the rope has gone. Would you take it down to them?'],
    yes: 'I will take it down.', no: 'I have eaten, thank you.',
    steps: [
      { do: 'carry', at: 'sunken_village', what: 'v_creel', name: 'Seventeen suppers', rule: 'whole', label: 'Carry the suppers over the roofs, upright', lines: { up: 'Smoked eel, bread, seventeen forks. He has put in a flower.', hurt: 'One supper is over the gutter. It will not be wasted.', out: 'Somebody has swept the gutter here, and laid a cloth on it.' } },
      { do: 'meet', who: 'number_four', where: 'end', label: 'Hand the basket in', lines: [['it', 'Two wet arms take the basket in. They hand you out a stack of plates.'], ['it', 'It is every plate he ever sent. Washed, and sorted by size.']] } ],
    end: ['They wash up? I never asked them to wash up.', 'This one was cracked when I sent it.', ['hero', 'They have mended it.'], { say: 'Have another eel. I am just going to stand over there for a bit.', act: 'despair' }], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Eighteenth Fork', slot: 'ring', text: 'He sent down seventeen. Eighteen came back, and this one is silver. Somebody had been saving it for best.' } },
    hour: 'Suppertime. I am feeding somebody in any case.', after: ['They have sent back the spoon I lost in spring. Polished.'],
    book: 'Big Rolf lets the basket down every night, and the plates come up. He has sent them the good ones.' },

  // A man who posted himself to his daughter has stood in the post office for fourteen years, and wants his label read to him.  Leaves: joy, with a lump in it.  A comedy in one room.
  // True: she is the postmistress. She refused him, and has kept him.  Believed: nobody can find the address.
  { id: 'n_parcel', name: 'This Side Up', by: 'septimus_penny', at: 'stiltwick',
    offer: ['Good morning. I am a parcel. Kindly do not lean on me.', 'I posted myself to my daughter. That was fourteen years ago, express.', 'The lady at the counter says: patience. She brings me soup at six.', 'My label is on my back. Would you tell me what it says?'],
    yes: 'Turn round.', no: 'I have no stamps.',
    steps: [
      { do: 'letter', from: 'The label on a parcel', hand: 'neat', text: 'To Miss Aud Penny, wherever she has got to. From her father. This side up. Across it, in red ink: Refused. And under that in pencil, one below the other, in the same hand as the red: Keep. Keep. Keep. Keep. There are fourteen of them.' },
      { do: 'meet', who: 'postmistress_aud', label: 'Ask at the counter who writes: keep', lines: ['Next. If it is about the parcel, the parcel stays where it is.', 'He went off when I was nine. He was going to send for me.', 'Then one morning he is on the counter with string round him. He sent himself.', ['hero', 'He does not know that it is you.'], 'He has never asked. He says: thank you, miss.'] },
      { do: 'find', what: 'v_barr_desk', as: 'turn', label: 'Turn the brass plate on the counter round', lines: ['It was facing the wall. A. Penny, Postmistress.'] } ],
    end: ['It says Penny. I said to her: what a coincidence.', 'She put down the soup, came round the counter, and stamped me. Delivered.', 'She has not said a word yet. She used the good ink.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Stamp: Refused', slot: 'ring', text: 'It prints very clearly. She gave it away, and said that she had only ever needed it the once.' } },
    hour: 'Between the posts. I am used to standing.', after: ['I am allowed behind the counter now. This side up.'],
    book: 'Septimus Penny was fourteen years in the post. The distance was four yards.' },

  // The doctor whom everybody honours for having stayed walked out on his ward eleven years ago, and wants the key hung back without being seen.  Leaves: one blows one's nose.  A ghost story in which nobody is dead.
  // True: every night somebody has written him down with a cold and done his shift.  Believed: they have cursed his name there ever since.
  { id: 'n_nights', name: 'Down with a Cold', by: 'doctor_emmeran', at: 'stiltwick',
    offer: ['I am so sorry. Have I hurt you? I generally have.', 'They take their hats off to me here. The doctor who stayed, they say.', 'I went out of Mourncross for a breath of air, eleven years ago.', 'I still have the night ward key. Would you hang it back for me?'],
    yes: 'I will hang it back.', no: 'Hang it back yourself.',
    steps: [
      { do: 'follow', at: 'swamp_abbey', label: 'Find the hook for the key', signs: [['v_barr_bunks', 'Beds, and over every bed a number in chalk. All of them are taken.'], ['v_ink_cot', 'Two hundred and twelve sits up. She asks you whether it is dry yet.'], ['v_barr_stretcher', 'A stretcher, leaning on the wall. There are cobwebs on it.'], ['v_barr_roster', 'Eleven hooks, eleven names. The one for Emmeran has been dusted.']] },
      { do: 'letter', from: 'The night book, Mourncross', hand: 'neat', text: 'Nights. Dr. Emmeran has a cold. E. S. for him. Nights. Dr. Emmeran still has his cold. E. S. for him. Nights. Cold no better. E. S. Nights. Cold. E. S. Nights. Cold. E. S. So it goes on, every night, for eleven years. Last night: Cold. I hope that he is keeping warm. E. S.' } ],
    end: [['hero', 'You are down with a cold.'], 'Am I? Since when?', ['hero', 'Eleven years.'], 'Give me the key. I shall go tonight. Would you mind opening that window?'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Good Black Gloves', slot: 'gloves', text: 'He had not taken them off for eleven years, so that nobody should see how clean his hands were.' } },
    hour: 'Nights. I owe somebody four thousand and eleven of them.', after: ['I only do boils in the afternoon now. I was up all night.'],
    book: 'Doctor Emmeran is on nights again at Mourncross. He arrived sneezing, and nobody said a word about it.' },

  // The rats of the great sewer have ordered one candle fewer than for forty years, and their chandler wants to send his regrets.  Leaves: cold hands. One had thought it was going to be funny.  A tale about good customers.
  // True: one goes down there with a candle and a sword, and there is a guardian on the way: afterwards they order one.  Believed: a single rat has died.
  { id: 'n_candles', name: 'A Hundred and Ninety-Nine', by: 'humphrey_snuff', at: 'stiltwick',
    offer: ['A hundred and ninety-eight. A hundred and ninety-nine. And stop.', 'Two hundred candles a night for the rats in the big sewer. Always prompt.', 'Since Monday they want one less. They did not say why.', 'I have made it all the same. Would you take it down to them?'],
    yes: 'Light it for me.', no: 'Not for rats.',
    steps: [
      { do: 'carry', at: 'plague_sewers', what: 'p_candle', name: 'The two hundredth candle', rule: 'lit', label: 'Carry the candle through the sewers, lit', lines: { up: 'There is a black ribbon round it. He has tied it twice.', hurt: 'Out. In the dark a great many small feet stop, and wait for you.', out: 'They had left a gap in the last row. It is all gap now.' }, then: [['hero', 'I did not count them. He did.']] },
      { do: 'give', who: 'last_rat', where: 'end', what: 'the candle', label: 'See who is left', lines: [['it', 'Behind the pump there is one more. Its surplice is on back to front.'], ['it', 'It takes the candle in both hands, waits a little, and gets in step.']] } ],
    end: ['They have ordered one.', 'I wrapped it as if it were two hundred.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Button', slot: 'amulet', text: 'Ten candles to the button was the price. This was sent for a single one, and they want no change.' } },
    hour: 'Three in the morning. I pour then, while there is somebody to pour for.', after: ['Paid on the day, as always.'],
    book: 'The procession still goes round every night: the circle, the eight, the spiral. There is one of it.' },

  // The most hated man in Stiltwick has a reflection that runs nine hours late, and at four o'clock everybody will see what he did at seven.  Leaves: a grin, and then a little shame at the cushion.  A murder story without one.
  // True: at dawn he carries back what he took for debts in the day.  Believed: he has drowned somebody.
  { id: 'n_late', name: 'Nine Hours Late', by: 'absalom_crick', at: 'stiltwick',
    offer: ['Eyes up. Not in the water. What do you charge for not looking?', 'Everybody is a moment late down there. I am nine hours late.', 'At four this afternoon it will be seven this morning. I was up at seven.', 'Nobody is to see it. Stand in front of me at four.'],
    yes: 'I will stand in front.', no: 'I would rather look.',
    steps: [
      { do: 'listen', who: ['net_pell', 'jory'], label: 'Hear what the town is expecting', lines: [['net_pell', 'A penny at the rail. Twopence with a cushion.'], ['jory', 'What has he done, do we think?'], ['net_pell', 'Drowned somebody. He has the shoes for it.'], ['jory', 'He has my mother\'s clock. Since the winter.'], ['net_pell', 'Then your cushion is free.']] },
      { do: 'wait', places: 1, label: 'Until it is seven in the water' },
      { do: 'stay', at: 'stiltwick', who: 'absalom_crick', sec: 14, label: 'Stand on the bridge with him', lines: [['it', 'In the water it is seven. He tiptoes from door to door with a sack.'], ['it', 'He puts a clock back on a sill. He winds it first.'], ['it', 'Nobody at the rail says anything. Somebody takes off a hat.']] } ],
    end: ['Thirty years it took me to be hated properly.', 'Look at them. They are waving. I shall never be paid again.', 'One of them has asked me to supper. I am a ruined man.'],
    pay: { gold: 1.2, xp: 1, thing: { name: 'Shoes for a Bad Purpose', slot: 'boots', text: 'Felt soles. The whole town knew what a man wants with soles like that. He did not want to wake them.' } },
    hour: 'Seven in the morning. It is no use hiding it now.', after: ['It has caught up with me. I rather miss the start I had.'],
    book: 'The whole of Stiltwick owes Absalom Crick money. They wave to him.' },

  // An old man who cannot pass a shut door was page of the ballroom for one afternoon, and wants to know whether anybody noticed that he had slipped out.  Leaves: one looks at door handles.  A trial with one witness.
  // True: the court drowned waiting for him, behind a door that was not locked.  Believed: he ran off, and it did not matter.
  { id: 'n_door', name: 'He Was to Hold the Door', by: 'florian_tuck', at: 'stiltwick',
    offer: ['After you. No, please. I always hold it.', 'I was page of the ballroom door, the one afternoon we had a Regent.', 'I slipped out to see a girl with a punt. So I am alive.', 'If you should be down there: did anybody notice that I had gone?'],
    yes: 'I will ask.', no: 'Leave it shut.',
    steps: [
      { do: 'listen', at: 'regents_chair', who: ['lady_sloe', 'chamberlain'], label: 'Step into the patch of sun and listen', lines: [['lady_sloe', 'There is water coming in under the door.'], ['chamberlain', 'The boy will see to it.'], ['lady_sloe', 'He has gone out. He had combed his hair.'], ['chamberlain', 'Then we wait. One does not open a door oneself.'], ['lady_sloe', 'It is over my shoes, Chamberlain.']] },
      { do: 'find', what: 't_arch_door', where: 'side', as: 'open', label: 'Look at the ballroom door', lines: ['It was never locked. It opens with one finger.'] },
      { do: 'meet', at: 'stiltwick', who: 'florian_tuck', label: 'Tell Florian Tuck', lines: ['You need not wrap it up. I have had sixty years.'] },
      { do: 'choose', title: 'Did anybody notice?', opts: [
        { name: 'Nobody noticed.', line: 'He will be hurt, and he will sleep.', usual: true, say: ['Nobody? Not the Chamberlain?', 'No. Well. One does not notice a page.'] },
        { name: 'They waited for you.', line: 'It is what he asked. He is seventy-seven.', flag: 'n_waited', say: ['Could they not have opened it?', ['hero', 'It was not locked.'], 'No. But that is what I was for.'], end: ['I shall go down. It is still the afternoon there, on and off.'], hour: 'Afternoons. You will find me at the door.', book: 'An old man holds the ballroom door. Nobody has come out yet. He says that there is no hurry.' } ] } ],
    end: ['I think I shall sit down for a while.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The Jacket of a Page', slot: 'chest', text: 'Let out three times since. The comb is still in the pocket.' } },
    hour: 'Afternoons. It seems that I was free all along.', after: ['I was very good at it, you know.'],
    book: 'Florian Tuck does not hold doors any more. Several people have walked into them.' },

  // The end of the wheel. Dinah has made forty ropes, thirty-nine of them for dead men, and asks who signs with an eel.  Leaves: silence, and then hunger.  A trial in which the judge has been fed by the accused.
  // True: she knows. She wants to hear whether anybody will say it.  Believed: she has not noticed whose table she eats at.
  { id: 'n_forty', name: 'Who Signs with an Eel', by: 'dinah_crane', at: 'stiltwick', need: { done: ['n_wheel', 'n_plates'] },
    offer: ['Take that end and walk backwards. Keep it tight.', 'Forty ropes. I looked up thirty-nine of them, and they were dead already.', 'I would have starved over it. The eel man fed me.', 'One is left. You read the list. Who signs with an eel?'],
    yes: 'I will hold this end.', no: 'I have to go.',
    steps: [
      { do: 'stay', who: 'dinah_crane', sec: 15, label: 'Hold the other end of the rope', lines: [['it', 'The tags say: fever. Fell. Fever. Over the sea. Choked on an eel.'], 'It is the same work as plaiting hair. I had a sister.', 'He looks in every evening and asks whether I have had anything hot.'] },
      { do: 'choose', title: 'Who signs with an eel?', opts: [
        { name: 'I do not know.', line: 'Then nobody has said it. Supper is at six.', usual: true, flag: 'n_kept_rolf', say: ['No. Nor do I.', 'I have asked everywhere that he was not.'] },
        { name: 'Big Rolf.', line: 'Then it has been said, and she has to go across.', flag: 'n_said_rolf', say: ['Yes. I was afraid that somebody would say it.'],
          steps: [{ do: 'listen', who: ['big_rolf', 'dinah_crane'], label: 'Stand by the smokehouse door', lines: [['big_rolf', 'I have taken my collar off. I did not want to make it difficult.'], ['dinah_crane', 'Put it on again. You will catch your death.'], ['big_rolf', 'It was a quarter of a turn. This hand still does it, at night.'], ['dinah_crane', 'I know. I hear you let the basket down.']] }],
          end: ['He lets the basket down on it. It is a good rope. It holds.'], hour: 'Evenings. He takes one end, and I take the other.', book: 'Supper goes down to Low Mercy every night on the fortieth rope. It has never held anything heavier than a basket.' } ] } ],
    end: ['It is nearly six. I had better go. He waits with it.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Thirty-Nine Tags', slot: 'amulet', text: 'Fever. Fell. Over the sea. There is a fortieth that says only: eel. It has been rubbed until the paper shines.' } },
    hour: 'Six in the evening. No, not six. Make it seven.', after: ['I only make washing lines now.'],
    book: 'Dinah Crane eats at Big Rolf\'s table every evening. He never takes her money, and she has never asked why.' },

  // ============================================================================================================ on the road, and by things found
  // A woman walks the gallows of another land, trying the ropes: she wants one that has held.  Leaves: one laughs, and is caught laughing.  Black comedy, the first of three.
  // True: it is for whoever drowned her village.  Believed: it is for her.
  { id: 'n_rope', name: 'One That Has Held', by: 'dinah_crane', at: 'gallows_road', need: { lvl: 8 },
    offer: ['This one is rotten. That one has stretched. Who ties these?', 'I have come up from the Fen on foot, for one good rope.', 'Ours are all damp. They let people down.', 'I want one that has held. Would you try a few for me?'],
    yes: 'I will try them.', no: 'Go home.',
    steps: [
      { do: 'find', what: 'l_hangmans_knot', where: 'way', n: 3, as: 'cut', label: 'Try the ropes: {n} of {of}', lines: ['Frayed. The man on it thanks you for the thought.', 'Good hemp, bad knot. He has been getting down since the spring.', 'This one has held for twenty years. It is still in use.'] },
      { do: 'slay', foe: 'flayed_watchman', name: 'The Tenant of the Ninth Oak', rise: 'It is taken.', fall: 'Mind the branch.', trait: 'tether', where: 'far', label: 'Ask at the ninth oak for the rope' } ],
    end: ['You have been looking at me sideways. You thought it was for me.', 'People do. They are so kind about it. Then they are so relieved.', 'Somebody turned a wheel at Blackfen and drowned Low Mercy. We were asleep.', 'One wheel, one man, one rope.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Rest of the Rope', slot: 'shoulders', text: 'She cut off what she needed and gave back the rest. It lies well over a shoulder. It has held before.' } },
    hour: 'Afterwards. I shall have a great deal of time afterwards.', after: ['It holds. I have had a calf on it.'],
    book: 'Dinah Crane went home to the Fen with a rope over her shoulder. She was whistling.' },

  // Forty pairs of gloves hang in a drowned castle, each worn through in the right palm; Dinah comes for one man.  Leaves: one looks at one's own hands.  A detective story whose answer is of no use to anybody.
  // True: forty turned the wheel, a quarter turn each, so that nobody had done it; and every night since they have tried to turn it back.  Believed: one man did it.
  { id: 'n_wheel', name: 'A Quarter Turn Each', by: { thing: 'v_barr_racks', where: 'side', line: 'Forty pairs of gloves on forty nails. Every right palm is worn through.' }, at: 'blackfen_hold', need: { done: ['n_rope'] },
    offer: [['it', 'They have hung here for twelve years. Nobody has asked for his back.'], ['hero', 'What wears out one hand?']],
    yes: 'I will see what does.', no: 'Leave them hanging.',
    steps: [
      { do: 'hold', what: 'v_mill_sluice', where: 'way', sec: 40, label: 'Keep your hands on the sluice wheel', lines: ['To the left it turns with one finger. The water comes in that way.', 'To the right it is worn bright. It does not move.', 'They let it in once. They have been trying to shut it ever since.'] },
      { do: 'letter', from: 'An order, nailed up behind the wheel', hand: 'official', text: 'The moat is to be filled tonight, on account of the sickness. Low Mercy lies in the way. It has not been told, there being no time to hear it. The lamp in the window will be lit as on any other night, so that nobody is alarmed. Forty men will turn the wheel, a quarter turn each, so that no man has done it. They will sign below.', then: [['it', 'Thirty-nine names. The last man could not write. He has drawn an eel.']] },
      { do: 'guardian', label: 'Put out the lamp in the window' },
      { do: 'meet', who: 'dinah_crane', where: 'end', label: 'Somebody has come in with a rope', lines: ['I saw the lamp go out. Tell me his name.', ['hero', 'There are forty. A quarter turn each.']] } ],
    end: [['dinah_crane', 'Forty.'], ['dinah_crane', 'I have brought one rope.'], ['dinah_crane', 'Is it difficult, do you know? To make?']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Fortieth Pair', slot: 'gloves', text: 'The right palm is worn through, and has been darned, and is worn through again. They smell of smoke, and a little of eel.' } },
    who: 'dinah_crane', hour: 'Not yet. Ask me when I have made thirty-nine more.', after: [['it', 'Forty nails, and thirty-nine pairs of gloves.']],
    book: 'Dinah Crane is learning to make rope, in Stiltwick. Her master says that she is in a hurry.' },

  // The gravedigger of a parish where nobody has died for eleven years is on his holidays, and would like to bury somebody.  Leaves: one loves him, and then one hears about the hole.  A holiday story.
  // True: his wife is one of those who cannot die, and asks for it every evening; it has been ready for years, and he lies.  Believed: he is out of practice.
  { id: 'n_dry', name: 'Six Feet, and Dry', by: { thing: 'v_dig', where: 'side', line: 'A new grave, very square. Somebody in it is humming.' }, at: 'moonlit_necropolis', need: { lvl: 12 },
    offer: [['wat_dibble', 'Six feet, and dry. Put your hand down. Dry! One could cry.'], ['wat_dibble', 'I dig for Mourncross, down in the Fen. I am here on my holidays.'], ['wat_dibble', 'Nobody has died in my parish for eleven years. One gets out of practice.'], ['wat_dibble', 'You have so many here. Might I do one?']],
    yes: 'I will find you one.', no: 'They are all taken.',
    steps: [
      { do: 'slay', foe: 'grave_lord', name: 'Sir Aubrey, Never Laid Straight', rise: 'They put me in on my side.', fall: 'A little deeper, if you would.', trait: 'polite', where: 'far', label: 'Find somebody who wants doing again' },
      { do: 'hold', who: 'wat_dibble', where: 'far', sec: 40, label: 'Keep them off him while he digs', lines: ['No hurry. It is the corners that people notice.', 'It stays where one puts it! The earth! It just stays!', 'There. Good night, sir. That was a pleasure.'] } ],
    end: [['wat_dibble', 'I keep four hundred ready at home. I bail them out every morning.'], ['wat_dibble', 'One is for my wife. Every evening she asks: is it dry yet?'], ['wat_dibble', 'I tell her: not quite. It is the driest hole in the Fen.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Twist of Dry Earth', slot: 'offhand', text: 'He weighed out two papers of it, like tea. The other one is for his wife, to look at.' } },
    who: 'wat_dibble', hour: 'Early. Not too early. She likes me to be there when she wakes.', after: [['it', 'A grave, very square. He has swept round it.']],
    book: 'Wat Dibble is back in the Fen. His wife asked about his holidays, and then she asked about the hole.' },

  // In a load of peat lies a man who was given to a field long ago, and he would like to know whether it helped.  Leaves: one does not want to have been the one who looked it up.  The gravest tale in the book.
  // True: it was a very good year. So they did it again, for fifty-seven years.  Believed: he will be glad if it was good, and sorry if it was not.
  // To whoever writes chapter 11: he had only just moved there, they gave him supper, and he said yes so that it would be done with. Nobody here remarks on it.
  { id: 'n_year', name: 'Was It a Good Year', by: { thing: 'v_peatstack', where: 'side', line: 'A load of peat from the Fen. One of the turves has a hand.' }, at: 'forsaken_wilds', need: { lvl: 10 },
    offer: [['it', 'A man, brown as a boot. The cord round his neck is neatly tied.'], ['peat_man', 'Good day. Do not trouble. I only wanted to ask somebody.'], ['peat_man', 'They gave me to the field, so that there would be barley.'], ['peat_man', 'Was it a good year?']],
    yes: 'I will look it up.', no: 'I could not say.',
    steps: [
      { do: 'find', at: ['flooded_crypts', 'charnel_vaults'], what: 'v_ink_stack', where: 'side', n: 3, as: 'read', label: 'Look in the harvest rolls: {n} of {of}', lines: ['Barley: sixty loads. One man given. He had only just moved here.', 'Barley: seventy loads. One man given, as last year.', 'Barley: ninety loads. One given. We no longer write down who.'], then: [['it', 'There are fifty-eight rolls. It was never once a bad year.']] },
      { do: 'meet', at: 'forsaken_wilds', who: 'peat_man', where: 'side', label: 'Go back to the man in the peat', lines: ['There you are. I had not gone anywhere.'] },
      { do: 'choose', title: 'Was it a good year?', opts: [
        { name: 'It was a good year.', line: 'It is true. It is all that he asked.', usual: true, say: ['Was it? Then that is all right.', 'They were very nice about it. They gave me supper.'] },
        { name: 'Good. So they did it again.', line: 'There were fifty-seven more.', flag: 'n_told_peat', say: ['Again?', 'But I said yes. So that it would be done with.'],
          steps: [{ do: 'lead', who: 'peat_man', to: 'gate', label: 'Walk with him as far as the gate', lines: { up: 'Which way do they lie? I am no weight. I have been dried.', on: ['Each of them will think that it was only him.'], fear: 'Do not mind me. I have had mine.', out: 'I can find it from here. It is downhill, and wet.' } }],
          end: [['peat_man', 'I shall begin with the last. They did not even write him down.']], hour: 'Winter nights. There are a good many of us to sit up.', book: 'A brown man goes through the bogs of the Fen at night, from one to the next, and sits with each of them for a while.' } ] } ],
    end: [['it', 'He has pulled the turf up to his chin. He is smiling.']],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'A Cord, Neatly Tied', slot: 'amulet', text: 'Three strands, and a knot that hurts no more than it must. Somebody took trouble over it.' } },
    who: 'peat_man', hour: 'At barley time. I was no trouble before.', after: [['it', 'A load of peat. Nobody has liked to burn any.']],
    book: 'The man in the peat sleeps well. It was a good year.' },

  // A note in a bottle asks politely for the bottle back; its owner is stranded, and does not like to insist.  Leaves: one laughs aloud, and is sorry a minute later.  Farce, with seven years in it.
  // True: the water round his island comes to the knee.  Believed, by him and by us: he is cut off.  Remembered in the Seas: n_bottle_on.
  { id: 'n_bottle', name: 'Kindly Return the Bottle', by: { thing: 'l_mana_flask', where: 'way', line: 'A corked bottle in a puddle. It has come up from the Fen.' }, at: 'fungal_grotto', need: { lvl: 13 },
    offer: [['it', 'It has been opened and corked again a great many times.'], ['it', 'The note is in a neat hand. Nobody seems to be in trouble.']],
    yes: 'I will read it.', no: 'It is not for me.',
    steps: [
      { do: 'letter', from: 'A note in a bottle', hand: 'neat', text: 'Sir or Madam. Kindly return the bottle. It is the only one I have, and I cannot write to anybody else until it comes back. I am on the small island, on the left. I do not wish to be a nuisance. Yours, T. Meek. On the back: I ought perhaps to have said that I am stranded.' },
      { do: 'lead', at: ['reedmaze', 'fungal_grotto'], who: 'tobias_meek', where: 'side', to: 'gate', label: 'Take Tobias Meek his bottle', lines: { up: ['The bottle! How kind. What did you come over in?', ['hero', 'I walked.'], 'Did you. How deep is it, then?', ['hero', 'To the knee.'], 'It looked deeper.'], on: ['I had a garden there. One onion.'], fear: 'I do not want to be in the way!', out: 'Seven years. The first week I called, and somebody said: in a moment.' } } ],
    end: [['tobias_meek', 'Might I have the bottle? There may be somebody else waiting.'], ['tobias_meek', 'I have put: have you tried walking?']], flag: 'n_bottle_on',
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers, Rolled to the Knee', slot: 'legs', text: 'He kept them rolled up for seven years, in case. He had simply never liked to put a foot in.' } },
    who: 'tobias_meek', hour: 'Whenever it suits the others. I do not like to say.', after: [['it', 'A puddle. There is no bottle in it.']],
    book: 'Tobias Meek has taken a room in Stiltwick, upstairs. The bottle has gone on, with something new in it.' },

  // A laundress went to the doctors with a splinter, and they gave her arm to a clerk; she has followed it into the next land.  Leaves: one is in love with an arm.  Farce with a happy end.
  // True: the arm goes on washing whatever it meets, and wants to go home as much as she wants it.  Believed: there is a thief.
  { id: 'n_arm', name: 'She Would Know It Anywhere', by: 'keziah_stork', at: 'weeping_orchard', need: { lvl: 9 },
    offer: ['He went in there. The man with my arm.', 'I went to the doctors at the Rookery with a splinter. One splinter.', 'I washed half the Fen with that arm. They gave it to a clerk.', 'You will know it when you see it. It is the good-looking one.'],
    yes: 'I will look for your arm.', no: 'You have another.',
    steps: [
      { do: 'take', what: 'a starched collar', n: 3, of: ['graft_man'], rate: .6, label: 'Somebody irons the graft-men: {n} of {of}', then: [['hero', 'Ironed. While he was in it.']] },
      { do: 'follow', label: 'Follow the clean things', signs: [['v_scare_m', 'A scarecrow. Its shirt has been washed, and put back on it.'], ['h_trough', 'A trough. Somebody has scrubbed it. Somebody has scrubbed the pig.'], ['t_gravestone', 'A gravestone, scoured quite smooth. One cannot read who it was.'], ['h_signpost', 'The trail turns round here. It is going back to the gate.']] },
      { do: 'meet', who: 'lubin_speke', where: 'gate', label: 'See who is standing at the gate', lines: ['I did not steal it. I woke up, and it had done the sheets.', 'I used to keep hens. It wrings things.', ['it', 'The arm has seen who is there. It waves.']] } ],
    end: [{ say: 'There! You saw that. It always was a friendly arm.', act: 'wave' }, 'He wants to give it back. And who is to sew? Not them again.', 'So he comes along. It can do the work, and he can do the sums.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Glove Left Over', slot: 'gloves', text: 'They have three hands between the two of them. That makes two pairs, and one over.' } },
    hour: 'Mondays. Monday is wash day, and we are up at four.', after: ['He has stopped apologising to it.'],
    book: 'Keziah Stork and Lubin Speke go about arm in arm. It is hers.' },

  // A woman wants the bed beside her husband's, and beds are for the sick.  Leaves: one smiles, and then one looks for something to do with one's hands.  A love story in a plague ward.
  // True: she has been ill for a year and has told nobody, because then they would put her on the women's side.  Believed: she is a healthy nuisance.
  { id: 'n_bed', name: 'The Bed by the Window', by: 'dorcas_pell', at: 'plague_sewers',
    offer: ['Mind his feet. He feels the cold.', 'Eleven years he has been dying. He was never quick.', 'I want the next bed. They say it is for the sick.', 'There is something in it. It is not even lying down properly.'],
    yes: 'I will ask it to get up.', no: 'Another time.',
    steps: [
      { do: 'slay', foe: 'shroud_warden', name: 'The Patient in Seven', rise: 'I was told complete rest.', fall: 'Nurse.', trait: 'hides', where: 'side', label: 'Clear the bed by the window', then: [['it', 'Under the pillow is a ward card. Dorcas Pell. Fourteen months old.'], ['hero', 'She never handed it in.']] },
      { do: 'choose', title: 'It says what she has', lines: [['it', 'On the back: women lie on the far side, behind the wall.']], opts: [
        { name: 'Put it back', line: 'She gets the bed. Nobody will treat her.', usual: true, say: ['It is a good bed. One can hear him complain.'] },
        { name: 'Hand it in', line: 'She will be looked after, behind the wall.', say: ['So you can read.', 'They say the wall is very nice.'], end: ['Tell him to pull up the blanket. I cannot reach.'], hour: 'Any time. They have taken my knitting.', book: 'Dorcas knocks on the wall every evening, twice. He knocks once. He was never quick.' } ] } ],
    end: ['Tell him to pull up the blanket. He will not hear it from me.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Left Sock, Unfinished', slot: 'boots', text: 'She has been on the heel for eleven years. While it is not done, he cannot very well go.' } },
    hour: 'Nights. One of us is always awake.', after: ['He asked who you were. I said: the weather.'],
    book: 'There are two in the window now. Neither is getting any better.' },

  // The girl who keeps a gate at the plague abbey wants her hands tied, because she comes from a town where what knocks is answered.  Leaves: a chill, exactly where one was laughing.  A ghost story with the ghost on the inside.
  // True: she has been answering with her foot all along; that is how they always find a gate with somebody behind it.  Believed: she is only nervous.
  { id: 'n_tibby', name: 'I Am from Stiltwick', by: 'tibby_dabb', at: 'blackfen_hold', need: { done: ['n_deaf'] },
    offer: ['Have you any string? I need somebody to tie my hands.', 'I have the gate at Mourncross tonight. They knock, and one must sit still.', 'There are three gates. They always come to mine. Nobody can think why.', 'I am from Stiltwick, you see.'],
    yes: 'Give me your hands.', no: 'Sit on them.',
    steps: [
      { do: 'stay', who: 'tibby_dabb', sec: 11, label: 'Practise sitting still with her', lines: [['it', 'Under the causeway something knocks. Twice.'], 'I did not do anything. Did you see? I did nothing at all.', 'It is so rude.'] },
      { do: 'kill', at: 'swamp_abbey', n: 15, label: 'They are at her gate already: {n} of {of}' },
      { do: 'hold', who: 'tibby_dabb', where: 'gate', sec: 60, label: 'Sit with her until they have gone', lines: ['Tighter. That is five. That is five, and nobody is saying anything.', 'My aunt would be so ashamed of me.', 'They have stopped. I never moved my hands. You saw.'] } ],
    end: [['it', 'Under the bench the toe of her left shoe is worn right through.'], 'It was five. One has to say something.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The String She Was Tied With', slot: 'amulet', text: 'Good string. The knots have held. Nobody had thought of her feet.' } },
    hour: 'Any hour. I always say something.', after: ['They have given me the quiet gate. It is not so quiet now.'],
    book: 'Tibby Dabb was moved to the second gate, and then to the third. It follows her about, the brothers say.' },

  // A woman throws marigolds to her mother, who is buried in the water on the ceiling, and they always come back down.  Leaves: one looks up, and waves.  A ghost story told from both sides.
  // True: up there her mother comes on Sundays with violets, for a daughter who is dead.  Believed: flowers do not stay up.
  { id: 'n_flowers', name: 'Third from the Left', by: 'drusilla_tern', at: 'flooded_crypts',
    offer: ['Are you any good at throwing?', 'That is my mother up there, third from the left. I come on Sundays.', 'I lie down here and throw her marigolds. They always come back down.', 'Further in, the water hangs lower. You might reach. Would you?'],
    yes: 'Give me the marigolds.', no: 'Let them lie.',
    steps: [
      { do: 'carry', what: 'p_flowers', name: 'Marigolds', rule: 'whole', label: 'Carry the flowers to where the water is low', lines: { up: 'Marigolds, tied with string. She has picked off the brown ones.', hurt: 'There go some petals. They do not know which way to fall.', out: 'You throw them. They go into the black, and they stay there.' }, then: [['it', 'A little later something comes down. It is wet, and tied with blue thread.'], ['hero', 'These are violets.']] },
      { do: 'stay', who: 'drusilla_tern', sec: 9, label: 'Take her what came down', lines: ['I have never brought her violets.', 'She had blue thread. She used it for everything.'] } ],
    end: ['So she comes on Sundays too. She thinks it was me who died.', { say: 'I had better wave.', act: 'wave' }],
    pay: { gold: 1, xp: 1, thing: { name: 'A Wreath of Wet Violets', slot: 'helm', text: 'As fresh as if somebody had only just let go of them. From above, somebody had.' } },
    hour: 'Sundays. I am lying there in any case.', after: ['She has brought a cushion today. I can see the tassels.'],
    book: 'Drusilla Tern and her mother visit each other on Sundays. Neither of them has liked to mention it.' },

  // A farmer of eighty-one has come to a castle that his sister built in a night, because fifty years ago he said that he would eat his hat.  Leaves: one laughs until the mustard.  A quarrel between two people of whom one is missing.
  // True: she only wanted him to come and look, and laid a place.  Believed: he has come to pay a bet.
  { id: 'n_hat', name: 'A Hat, with Mustard', by: 'hosea_huckle', at: 'hexenmere',
    offer: ['I have come to eat my hat.', 'My sister said that she could build a castle in a night. I laughed.', 'I said: a henhouse, perhaps. If it is a castle, I eat my hat.', 'It has taken me fifty years to come and say so. Is she in?'],
    yes: 'Come with me.', no: 'Eat it here.',
    steps: [
      { do: 'lead', who: 'hosea_huckle', to: 'end', label: 'Take Hosea Huckle in to his sister', lines: { up: 'I have brushed it. One ought to do it properly.', on: ['The hearth is in the yard. She only ever saw castles from outside.', 'Those stairs go up to those stairs. That is very like her.'], fear: 'Mind the hat!', out: 'Nine kitchens. She always said that I came for the food.' } },
      { do: 'order', where: 'end', things: ['h_trough', 't_brazier', 'h_bench', 'p_table'], rhyme: 'Cut over the door: wash, feed the fire, sit up straight, then eat.', wrong: 'briar_knight:2', label: 'Do as one was brought up to', then: [['it', 'One place is laid for supper. It has been laid for a long time.']] },
      { do: 'stay', who: 'hosea_huckle', sec: 13, label: 'Keep him company while he eats it', lines: ['She put out mustard.', 'Fifty years. She might have written that it was getting cold.', ['it', 'He eats it all, down to the band. It takes some time.']] } ],
    end: ['I told her, out loud: it is a very fine castle.', 'It is not. The stairs go nowhere, and there is no bed in it.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'The Hatband', slot: 'helm', text: 'All that was left on the plate. He is eighty-one, and asks that it be put down that he tried.' } },
    hour: 'Mornings, if it is dry. I no longer have a hat.', after: ['I have taken the ninth kitchen. It is the only one that draws.'],
    book: 'Hosea Huckle lives in the ninth kitchen at Hexenmere. He is building a bed, in case.' },

  // A man has rented a hut on the back of a sleeping beast for thirty years, and all he wants is a receipt.  Leaves: one would like to have asked first.  A tenant's grievance that turns out to have been a friendship.
  // True: she put every coin of it under the low end of his hut, so that his table stood straight.  Believed: she swallowed it.
  { id: 'n_rent', name: 'Never a Receipt', by: 'barnabas_weir', at: 'mire_mother_hunt',
    offer: ['Thirty years I have paid her rent, and never a receipt.', 'The first of the month, down the warm hole. Not a word back.', 'You have come about her, I suppose. It always upsets the crockery.', 'While you are down there, I should like something in writing.'],
    yes: 'I will ask her.', no: 'That is between you.',
    steps: [
      { do: 'lair', lair: 'mire_mother_hole', label: 'Go down the warm hole under the hut' },
      { do: 'find', what: 'l_gold_pile', where: 'side', as: 'touch', label: 'Look for thirty years of rent', lines: ['All of it. In four neat stacks, under the low end of his hut.'], then: [['it', 'You take one coin away. Inside, a cup slides off the table.']] } ],
    end: ['I always thought that it was a good straight table.', 'She turned over every night, and I never spilt a drop.', 'I am paid up until spring. Whom do I give notice to?'], home: true,
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Thirty Years, Paid in Full', slot: 'ring', text: 'One of his coins, worn flat from holding up a house. There is a mark in it, as of a very large thumb.' } },
    hour: 'The first of the month. I am up, and there is nobody to pay.', after: ['It is very still now. I do not like to put my cup down.'],
    book: 'Barnabas Weir lives on a raft now. On the first of the month he still puts the rent down the hole.' },
];
