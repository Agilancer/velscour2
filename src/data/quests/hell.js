// The Infernal Dominion: eighteen quests. Eight in The Last Candle, where nothing is louder than a spoon, and ten along the road, three of which can be walked today: whoever they are about has come up out of the land and sits at the Altar Beneath the Meat, the Infernal Forge and the Frozen Ossuary.
// What it is about: everybody down here got exactly what they asked for, and somebody was very polite about it. Hardly anybody shouts (Clegg Ruddle does). The rule of the town (one flame) is seen from inside (e_night, e_dark), from outside the light (Peregrine Gall) and by the cat (e_cat), and nobody explains it. What knocks under the floor knocks three times in this book, and is never named.
// THE CANDLE: e_night, e_minute, e_dark. MALAKOR: e_receipt (altar_beneath), e_table, e_dark, where the two chains meet. LOOMIS: e_licence (infernal_forge, in the Deep), e_count (Pandemonium).
// FLAGS for other books: supper_in_the_dark (the candle was out for one minute; Malakor of the Hollow has been to supper, and is owed a crust) · not_one_of_ours (Hell has inspected the forge and wants nothing to do with it) · ned_is_warm, or ned_runs (his mother was shown the long way round) · hero_sold_a_day (you paid for Old Dunt's morning with one of yours; Crispin Vole at the Blood Tide has had it) · wilfred_knows (that it has been nine hundred years) · comma_out (Mr Quire no longer hides) · dunt_kept_her_name (Old Dunt died knowing what his daughter is called) · street_was_told (Orpah Lunn's street stepped across and lives on the stair; without it, it has hit the bottom) · ninth_company_up (six hundred of the Host have given themselves up and mend fences, straight ones, for any farmer who asks: the Vale and the Castle may meet them) · ninth_company_washes (they are still down there, and still trying).
// THE GAGS. The Duke of Spite has another bad day (the cat's chair, the wet patch, the shave, the roof, the shirt); nobody ever fights him. It is Wednesday, and it is Fitch. And everything is done by hand, except in the forge.
// REFUSED, for whoever comes after: two spoonfuls of one hill · a mother and a son who are each granted a transfer to where the other was · the queue behind a door that only says good evening · a demon who steals hats until one fits over his horns, so that he has something to take off.

export const PEOPLE = {
  // ---- The Last Candle. The seven trades of the card, and who sits among them.
  ambrose_tallis: { name: 'Ambrose Tallis', job: 'Innkeeper', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', look: 'fifty and nine hundred, thin as a taper, apron to the floor, a nightcap ready in the pocket, every fingertip burnt smooth',
    say: ['Take the room facing the wall. The other side waves back.', 'Cold soup tonight. Blow on it if you miss the ritual.', 'Signed a very clever deal once. Had nine centuries to admire my handwriting.'] },
  mother_tallis: { name: 'Mother Tallis', job: 'A stub for every case', k: 'old', model: 'folk_agnes', is: 'npc_alchemist', look: 'very old, broad as a bell, black wool, some hundred candle ends on strings round her middle, a boot brush behind one ear',
    say: ['Long stub for weddings. Short stub in case they come back.', 'I polish the bits that stick out. Family duty.', 'If you\'re going to sneeze, do it in another town.'] },
  wilfred_tallis: { name: 'Wilfred Tallis', job: 'The innkeeper has a brother', k: 'worker', model: 'folk_ulf', look: 'thirty and big, a waistcoat white with wax, one new boot and one polished one, the right arm straight up beside his ear and stiff; the kindest face in the place',
    say: ['Ooh, that\'s warm. There goes another drop down my collar.', 'Looks quite pretty when you\'re level with the flame.'] },
  peregrine_gall: { name: 'Peregrine Gall', job: 'Of good family. Outside.', k: 'royal', model: 'npc_infernal', is: 'npc_infernal', look: 'a demon of about sixty in evening dress, always one pace outside the light, small polished horns, white gloves, one of them scorched at two fingers; is served on a baker\'s shovel',
    say: ['After you, naturally. We have excellent places in the front row.', 'Someone\'s breathed on the soup. I suspect Fitch.', 'Could you move your stool? You\'re making us rather nervous.'] },
  hester_dunt: { name: 'Hester Dunt', job: 'Cold smith', k: 'worker', model: 'folk_brina', is: 'npc_upgrade', look: 'forty-five, the largest woman in the town, grey hair cropped, a gap between her front teeth, leather to the chin, hammers iron that has never been warm',
    say: ['What needs fixing?', 'Hit the iron cold. It gives up eventually.', 'That\'s humming. Singing costs extra.'] },
  linus_dunt: { name: 'Old Dunt', job: 'Is being fetched', k: 'old', model: 'folk_tobin', look: 'eighty, tidy, coat buttoned and hat on his knees, ready to leave; pockets full of small stamped slips; looks at every door',
    say: ['I can\'t stay. Someone\'s coming to fetch me.', 'One day at a time suits me fine. Easier to remember.'] },
  annis_thorne: { name: 'Annis Thorne', job: 'Kept cows', k: 'worker', model: 'folk_rowena', look: 'sixty, square, sleeves rolled to the shoulder for good, an oven cloth over one arm, sits at a table laid for two and looks at the third row',
    say: ['Sorry, love. That seat\'s promised to a gentleman.', 'I do the washing up. There\'s always one clean plate.'] },
  septimus_quire: { name: 'Septimus Quire', job: 'Is not here', k: 'merchant', model: 'folk_tomas', is: 'npc_enchant', look: 'seventy, a notary folded very small behind a bill of fare, ink on his cuffs, slippers, his seal hidden in his cheek so that he speaks a little thickly',
    say: ['Don\'t show me your signature. I\'d recognise it.', 'Buttons, madam. I travel in buttons. Please ask about the buttons.'] },
  jonas_strop: { name: 'Urban Strop', job: 'Barber. Also teeth.', k: 'merchant', model: 'npc_socket', is: 'npc_socket', look: 'fifty, round, stone blind and never says so, a razor on a cord, a chain of drawn teeth that he takes for beads, turns his face to whoever breathes',
    say: ['Take a seat. I\'ll see if there\'s a chin under that hedge.', 'Teeth a penny each. In or out, same rate.', 'Duke of Spite booked a shave. Still missing half his jaw.'] },
  sukey_pryor: { name: 'Sukey Pryor', job: 'Digs in the wax, and sells it back', k: 'merchant', model: 'npc_gems', is: 'npc_gems', look: 'twenty-five, wiry, wax to the elbows, a spoon sharpened like a chisel, wears seven hats that were not hers on top of one another',
    say: ['Drop something in the wax? Come back in a century.', 'Fourpence for your glove. Six if you want the fingers back.', 'Mother Tallis won\'t let me dig near the top.'] },
  ormond_latch: { name: 'Ormond Latch', job: 'Bailiff, Fridays', k: 'guard', model: 'folk_gorm', look: 'a demon built like a wardrobe, brass number in the ear, bowler on his knees, a warrant in his breast pocket; the smoothest chin in Hell',
    say: ['I\'m here on official business. It can wait for a shave.', 'I deliver warrants by hand. Door shut? I slide the hand underneath.'] },
  the_cat: { name: 'The Cat', job: 'Nobody asks', k: 'old', model: 'beast_cat_tabby', look: 'a plain tabby with one bent whisker and warm feet, who crosses the light both ways and looks at everybody as at staff',
    say: ['Mrrrow?', 'She watches the floor.'] },
  // ---- the road
  bridie_ginn: { name: 'Lottie Ginn', job: 'Scrubs the great stair', k: 'worker', model: 'folk_marta', look: 'sixty, kneeling on a folded sack, forearms like oars, hair in a cloth, a bucket and one brush worn down to the wood; the only clean apron in Pandemonium',
    say: ['Step round that puddle. Duke of Spite\'s still pulling himself together.', 'Nobody checks the corners. I do them anyway.'] },
  ephraim_loomis: { name: 'Ephraim Loomis', job: 'Under-Inspector', k: 'merchant', model: 'npc_infernal', look: 'a small demon clerk with sleeve garters and very short filed horns, a board with a paper clipped to it, a pencil on a string; stands well back from any fire he has not signed for',
    say: ['Hands off. Have you signed for that hand?', 'Never misplaced a single form. Two assistants, mind.'] },
  ned_purslow: { name: 'Lemuel Purslow', job: 'Always right', k: 'worker', model: 'folk_finn', look: 'sixty, long legs, coat open, no hat, bare red neck, boots worn through to the bindings, looks over his shoulder every third breath',
    say: ['Snow any moment. See? There it is.', 'Haven\'t finished a hot dinner since I was a lad.'] },
  goody_purslow: { name: 'Goody Purslow', job: 'His mother', k: 'old', model: 'folk_bramble', look: 'ninety and tiny, a stick, a shawl pinned with a thorn, knitting under one arm, walks as slowly as the hand of a clock and does not stop',
    say: ['No hurry, love. I can take the long way round.', 'You look hungry. Have you had your tea?'] },
  osbert_dole: { name: 'Osbert Dole', job: 'Attendant, visitors', k: 'guard', model: 'folk_halric', look: 'an elderly demon in a porter\'s coat brushed bald, brass buttons, hands folded, two chairs behind him set at exactly the right distance',
    say: ['All these flowers are made by hand. That one\'s still got the wrist.', 'The prickly fellow used to be a judge.', 'The biscuit is for visitors. Please leave some for the next century.'] },
  mabel_sark: { name: 'Mabel Sark', job: 'Cook, as was', k: 'old', model: 'folk_hilda', look: 'seventy, neat grey bun, clean hands that she keeps where one can see them, sits at the very edge of the chair',
    say: ['They\'ve let me back near the peeling knife.', 'Always scraped the pot clean, they did.'] },
  tobit_pomfret: { name: 'Tobit Pomfret', job: 'Gentleman\'s gentleman', k: 'merchant', model: 'folk_perrin', look: 'a very old demon valet in felt slippers, striped waistcoat, a folded blanket over one arm, a watch in his palm that he never winds; speaks so that one has to bend down',
    say: ['Tread lightly. He hears the gravel shift.', 'One egg each morning, sir. Always the same egg.', 'Master breaks wind once a year. We rebuild the village every spring.'] },
  gideon_thrupp: { name: 'Gideon Thrupp', job: 'Has finished', k: 'worker', model: 'folk_dain', look: 'a broad man of no age, worn hollow on one side, sitting on flat ground with a teaspoon polished to nothing',
    say: ['See this spoon? That\'s how I moved the hill.', 'They\'ve asked where I put it. Quite civil about it so far.'] },
  walt_bibb: { name: 'Walt Bibb', job: 'Came about a drip', k: 'worker', model: 'folk_ferris', look: 'fifty-five when he came and stooped since, a bag of tools, a candle stump on his cap that he does not light, one ear always against a pipe',
    say: ['That leak isn\'t water. Took three mouthfuls to be sure.', 'Wrong colour entirely, but look how tight that joint is.'] },
  orpah_lunn: { name: 'Orpah Lunn', job: 'Number four, falling', k: 'old', model: 'folk_ysabet', look: 'sixty, leans on her elbows out of the window of a house that falls exactly as fast as one climbs; curlers, a cardigan buttoned one wrong, everything about her standing slightly upwards',
    say: ['Always wave to the neighbours on the way past.', 'Number six have let the place go. Whole front garden went yesterday.'] },
  ursel_lye: { name: 'Ursel Lye', job: 'Washes for the Ninth Company', k: 'worker', model: 'folk_nell', look: 'a demon washerwoman with horns sawn short to get under the line, arms red to the shoulder, pegs in her mouth, a mangle on her back like a pack',
    say: ['Empty your pockets. I\'ve enough odd fingers to make a foot.', 'White shirt for the Duke of Spite. Might need two smaller ones.', 'Officers on Monday. Stiffer collars, fewer tears.'] },
  joan_askew: { name: 'Unity Askew', job: 'In the queue', k: 'worker', model: 'folk_greta', look: 'thirty-five, a mended collar, an old break in the nose, knitting in a line of four hundred people as if it were a sunny wall',
    say: ['Can\'t fault the warmth. Or the regular hours.', 'I\'m just after the gentleman with the bucket.'] },
  clegg_ruddle: { name: 'Clegg Ruddle', job: 'Flays. Will show you.', k: 'worker', model: 'folk_ulf', look: 'a huge demon with no manners at all, naked to the belt but for a leather apron, both arms red to the armpit, a hooked knife in his teeth when he is not talking, which is seldom; somebody behind him is screaming, and he talks over it',
    say: ['One clean peel from heel to scalp! Try doing that with a bishop!', 'QUIET BACK THERE! Sorry, got one on the hook.', 'Had manners once. They peeled right off.', 'They\'ve machines for this upstairs. Machines! Where\'s the affection?'] },
  barnaby_fitch: { name: 'Barnaby Fitch', job: 'Boiled, Wednesdays', k: 'merchant', model: 'folk_cael', look: 'fifty, scrubbed scarlet, an innkeeper\'s keys on a ring round his neck too heavy for him, never lifts his eyes above a door handle',
    say: ['Please go ahead. I really must insist.', 'One door, two doors... sorry, force of habit.'] },
  lambert_inkpen: { name: 'Lambert Inkpen', job: 'Junior clerk', k: 'merchant', model: 'folk_rowan', look: 'a young demon with seven pens behind two ears, a paper collar, down on his lip, dust on his knees from the bottom shelf; holds a page as one holds a bird',
    say: ['Use the ladder, please. It sulks if you climb the shelves.', 'One comma can tell you everything. Forget I said that.'] },
  adela_winslade: { name: 'Adela Winslade', job: 'A penny a page', k: 'old', model: 'folk_ottilie', look: 'sixty-eight, upright, a village letter writer in good grey with paper cuffs, a folding desk on a strap, a callus on the third finger',
    say: ['Sit up straight, love. What would you like the letter to say?', 'The penny covers the page. Envelopes were always free.'] },
  cuthbert_onslow: { name: 'Cuthbert Onslow', job: 'Waiting to cross', k: 'merchant', model: 'folk_varric', look: 'forty, one foot off the kerb, a parcel under his arm that has grown moss, his coat tails cut off clean at the back',
    say: ['Been waiting since spring for a chance to cross.', 'Could\'ve made it on Sunday if I\'d been willing to run.', 'My wife got across. We wave between gaps.'] },
  hamo_tench: { name: 'Hamo Tench', job: 'Has the right money', k: 'worker', model: 'folk_hale', look: 'thirty, wet to the hip in brown and to the ankle in red, one hand shut tight round a coin, on a bollard made of nails',
    say: ['Exact fare in my hand. Now he says it\'s the principle.', 'Twice a day the tide comes in. I\'ve learnt to lift my feet.'] },
  crispin_vole: { name: 'Crispin Vole', job: 'Buys days, second-hand', k: 'merchant', model: 'npc_infernal', look: 'a plump demon in somebody else\'s holiday clothes, sunburnt on one side only, a tray of small stamped slips round his neck, smells of other people\'s dinners',
    say: ['Used that Tuesday you sold me. Had a lovely time.', 'Somebody laughed that day. Can\'t say who. You sold the whole thing.', 'Rained after lunch, though. I shall expect a partial refund.'] },
  dorrit_lamb: { name: 'Dorrit Lamb', job: 'Does the bells', k: 'worker', model: 'folk_mira', look: 'nineteen, a scullery maid in a clean print frock, a step ladder taller than herself, a feather duster held behind her back',
    say: ['Spider\'s made a home on the Master\'s bell. Our little secret.', 'If he rings for anything she\'ll have to move out.', 'I dust the blank bell too. Somebody might want it one day.'] },
};

export const HALTS = {
  altar_beneath: [{ who: 'npc_infernal', act: 'count' }],
  infernal_forge: [{ who: 'ephraim_loomis', act: 'read', when: { not: ['e_licence'] } }],
  frozen_ossuary: [{ who: 'ned_purslow', act: 'peer2' }, { who: 'goody_purslow', act: 'sit', when: { flag: ['ned_is_warm'] } }],
  wound_edge: [{ who: 'osbert_dole', act: 'stand', when: { done: ['e_visit'] } }],
  infernal_plain: [{ who: 'tobit_pomfret', act: 'listen' }, { who: 'gideon_thrupp', act: 'sit' }],
  blood_tide: [{ who: 'hamo_tench', act: 'count' }, { who: 'crispin_vole', act: 'count', when: { flag: ['hero_sold_a_day'] } }],
  halls_of_blood: [{ who: 'walt_bibb', act: 'listen' }],
  pandemonium: [{ who: 'cuthbert_onslow', act: 'stand' }, { who: 'ephraim_loomis', act: 'count', when: { done: ['e_licence'] } }, { who: 'clegg_ruddle', act: 'chop' }],
  contract_archive: [{ who: 'lambert_inkpen', act: 'read' }],
  abyssal_chasm: [{ who: 'orpah_lunn', act: 'wave', when: { not: ['e_china'] } }, { who: 'orpah_lunn', act: 'sit', when: { flag: ['street_was_told'] } }],
  hell_siege: [{ who: 'ursel_lye', act: 'dip' }],
  cellar_door: [{ who: 'dorrit_lamb', act: 'polish' }],
};

export const QUESTS = [
  // ==================================================================== The Last Candle

  // An innkeeper who has not slept for nine hundred years wants somebody else to look at a flame until morning.  Leaves: the hair stands up, and then one is oddly comforted.  A ghost story with a well-bred ghost.
  // True: those outside are more afraid of the dark than we are; the light keeps nobody out, it is what they came for.  Believed: they are waiting for it to go out. (In a town nobody fights: the forty seconds are a draught, a room full of stools, and a sneeze.)
  { id: 'e_night', name: 'One Night Off', by: 'ambrose_tallis', at: 'last_candle', need: { lvl: 77 },
    offer: ['Take the night watch, would you? I need a pillow.', 'I\'ve kept this candle burning for nine hundred years.', 'If it goes out, those three rows of demons can walk right in.', 'Keep it lit till morning. I\'ve already got my nightcap on.'],
    yes: 'Go on. I\'ll take the watch.', no: 'I can\'t stay tonight.',
    steps: [
      { do: 'hold', what: 'p_candle', sec: 40, label: 'Guard the inn\'s only flame', lines: ['Three rows of white collars lean towards the flame.', 'A diner at the far table sneezes.', 'The wick goes black.'],
        then: [['it', 'Nobody crosses the threshold. One knock sounds beneath the floor.'], ['it', 'A trembling white glove reaches past you and strikes a match.']] },
      { do: 'meet', who: 'peregrine_gall', label: 'Ask Peregrine Gall why he relit it', lines: ['I did reach inside. Do accept my apologies.', ['hero', 'That was your chance to get in.'], 'I\'ve eaten kings, dear heart. I won\'t sit in the dark above THAT.', 'We\'re here for the light.', 'Don\'t tell the landlord. He\'d charge us for the view.'] } ],
    end: ['Slept like a log. Dreamt I heard knocking. Quiet night?', ['hero', 'Quiet enough.'], 'Good. They\'d have swarmed in if that wick had so much as sputtered.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'It Lights Matches', slot: 'gloves', text: 'One glove, scorched at two fingers. He says that it was like that when he bought it.' } },
    hour: 'Whenever it is dark. I am standing there in any case.', who: 'peregrine_gall', after: ['I keep trying to remember what sleep felt like.'], book: 'While Ambrose slept the flame went out. A demon lit it again. The three rows outside nod at me now.' },

  // A boot sticks out of the town's candle, a man's height below the flame, and somebody has polished it.  Leaves: one laughs aloud, and then puts a hand to one's own nose.  A comedy with a man walled up in it.
  // True: he was asked to hold it for a minute, nine hundred years ago, by his own brother, and is still doing so.  Believed: somebody has fallen into the wax. (The hill has grown under him; every year or so he has taken a step up. He stands at the top of it, and only the flame and the toe of one boot show.)
  { id: 'e_minute', name: 'Hold This a Minute', by: { thing: 'v_barr_boots', where: 'side', line: 'A boot sticks out of the candle wax, six feet below the flame.' }, at: 'last_candle', need: { done: ['e_night'] },
    offer: ['Someone\'s polished the toe to a mirror shine.', 'A sock shows above the laces.', 'Five toes wiggle, very politely.'],
    yes: 'Dig the wearer out.', no: 'Leave the wax alone.',
    steps: [
      { do: 'find', what: 'p_candle', where: 'here', as: 'dig', n: 3, label: 'Free the man from the wax {n}/{of}', lines: ['A waistcoat. A mouse raised a family and died of old age in the pocket.', 'A hand stretched high overhead, gripping the candle.', 'The man smiles. Only his eyes can turn to follow you.'] },
      { do: 'stay', who: 'wilfred_tallis', where: 'here', sec: 12, label: 'Stay with Wilfred and scratch his nose', lines: ['Could you scratch my nose? Left side, just there.', 'Oh, bless you. A bit higher. Yes!', 'My brother asked me to hold this for a minute. Has it been one?'] },
      { do: 'choose', title: 'Is it a minute yet?', lines: [], opts: [
        { name: 'Just about', line: 'Spare him the news that nine centuries have passed.', usual: true, say: [['wilfred_tallis', 'That\'s a relief. Starting to feel a twinge in my shoulder.']] },
        { name: 'It\'s been nine hundred years', line: 'Tell him how long his brother left him here.', flag: 'wilfred_knows', say: [['wilfred_tallis', 'Nine hundred years? I\'ve missed supper! AMBROSE!']], end: [['wilfred_tallis', 'I yelled at him till Wednesday. Then he cried and I held him.']], book: 'Wilfred has a seat at the table and one arm stuck in the air. Ambrose got an earful and his brother back.' } ] },
      { do: 'meet', who: 'hester_dunt', label: 'Ask Hester for iron candlesticks', lines: ['Iron to hold a candle? Give me an hour. First order I\'ve had for those.'] },
      { do: 'give', who: 'wilfred_tallis', what: 'two iron candlesticks', label: 'Give Wilfred the candlesticks', lines: ['Iron, eh? Very clever. Any idea how to make my fingers open?'] },
      { do: 'find', what: 't_candelabra', where: 'here', n: 2, as: 'light', label: 'Transfer the flame to the iron {n}/{of}', lines: ['The wick sputters out. A white glove strikes a match and retreats.', 'The candle stands without help. Everyone stares.'], then: [['ambrose_tallis', 'I meant a minute, Wilfred. Then someone asked for a room.'], ['wilfred_tallis', 'Did they enjoy their stay?']] } ],
    end: [['wilfred_tallis', 'My arm\'s stuck up. Every time I sit down, everyone waits for a speech.'], ['wilfred_tallis', 'Nothing\'s come to me yet.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The One Inside the Wax', slot: 'boots', text: 'His mother polished the boot that stuck out. This one has been nowhere for nine hundred years, and squeaks.' } },
    hour: 'Any time. I am good at it. Only tell me how long.', who: 'wilfred_tallis', after: [['it', 'The wax holds the outline of a man with one arm raised.']], book: 'Wilfred finally has a seat at supper. His arm\'s still up. Strangers keep hanging their hats on it.' },

  // A woman has baked one pie over one small flame for three hundred years, and somebody ought to tell the gentleman.  Leaves: one measures seven steps with one's eyes.  A love story, if one may say that of a cow, a lamp and a debt, with a walk of shame in the middle.
  // True: nobody sent her here; she walked down by herself to pay what she owed, and he may not cross the light.  Believed: she is one of the damned, and he will be glad to come.
  { id: 'e_table', name: 'A Table for Two', by: 'annis_thorne', at: 'last_candle', need: { done: ['e_receipt'] },
    offer: ['Fetch Malakor, would you? His pie\'s been baking three hundred years.', 'Tall red gentleman. Held a lamp for me while I helped a cow give birth.', 'Tell him supper\'s ready. If he claims he\'s busy, he\'s lying.'],
    yes: 'I\'ll find him in the Hollow.', no: 'Give it another hour.',
    steps: [
      { do: 'meet', who: 'npc_infernal', at: 'herrington_hollow', label: 'Invite Malakor to Annis\'s table', lines: ['I went to collect her soul. She was elbow deep in a cow.', 'She handed me a lamp! Me! I have burnt two cathedrals to the ground!', ['hero', 'Your pie\'s ready.'], 'Once I eat it, no one owes me a thing.'] },
      { do: 'lead', who: 'npc_infernal', at: 'infernal_plain', where: 'way', to: 'end', label: 'Escort Malakor across the Infernal Plain', lines: { up: 'Close behind me, please. I had friends here once.', on: ['My old desk! He has put a fern on it. Kill the fern.'], fear: 'Evening, Sergeant. Yes, still the cow.', out: 'There she is. I have my napkin. I think I may be sick.' } },
      { do: 'listen', who: ['annis_thorne', 'npc_infernal'], at: 'last_candle', label: 'Listen behind the wax at the Last Candle', lines: [['annis_thorne', 'Three centuries late, Malakor.'], ['npc_infernal', 'Hell dismissed me over that lamp, madam.'], ['annis_thorne', 'She was a fine cow. Come in and pull up a chair.'], ['npc_infernal', 'No demon can cross into the candlelight. I must decline.'], ['annis_thorne', 'I\'ll keep it warm, then.']] } ],
    end: ['He\'s gone grey round the horns. Such a lovely red he used to be.', 'I walked down here myself to pay what I owed him.', 'Seven steps between us now, and he can\'t take a single one.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'The Second-Best Pie Dish', slot: 'helm', text: 'It fits. She cannot spare the best one. The best one has been in use for three hundred years.' } },
    hour: 'Sundays. I am up to turn the pie.', after: ['He stands straighter than the rest of them.'], book: 'Malakor lost his post for helping Annis. Seven steps from the supper she owes him, he\'s waiting outside the light with his napkin.' },

  // The man with his arm in the air has thought of something to say: they could put it out, only for a minute.  Leaves: one has held one's breath for forty seconds, and is happy.  The end of two chains; a feast that nobody sees.
  // True: the house has not been his since the night he slept, and he has only never asked those outside.  Believed: if the light goes out, all is lost. (In the dark the picture is black but for the edge of a plate; one hears a chair, a spoon, a knock. When the match comes, everybody is where they were.)
  { id: 'e_dark', name: 'Supper in the Dark', by: 'wilfred_tallis', at: 'last_candle', need: { done: ['e_minute', 'e_table'] }, flag: 'supper_in_the_dark',
    offer: ['I\'ve worked out how Malakor can eat his pie.', 'Put the candle out. Give him one minute in the dark.', ['ambrose_tallis', 'Wilfred, think about the inn.'], 'Ask Ambrose. He still thinks he owns the place.'],
    yes: 'I\'ll speak to Ambrose.', no: 'Keep the candle lit.',
    steps: [
      { do: 'meet', who: 'ambrose_tallis', label: 'Ask Ambrose to spare a minute of light', lines: [['ambrose_tallis', 'My contract says the inn is mine while that candle burns.'], ['hero', 'It went out the night you slept.'], ['ambrose_tallis', 'Then who owns my inn?'], ['peregrine_gall', 'Well, sir, we rather hoped you\'d know.']] },
      { do: 'order', things: ['p_table', 'p_chalice', 'p_cake', 'h_bench'], label: 'Set Malakor\'s place {n}/{of}', rhyme: 'Spread the cloth, set his cup, serve the pie, then pull out his chair.' },
      { do: 'find', what: 'p_candle', as: 'close', label: 'Blow out the inn\'s candle', lines: ['Every hand reaches for another.'] },
      { do: 'hold', what: 'p_table', sec: 40, label: 'Guard the table while Malakor eats', lines: ['In the dark a chair scrapes up to the table.', 'A knock beneath the boards. Everyone stays seated.', ['npc_infernal', 'Still hot.']],
        then: [['it', 'A match flares. Malakor\'s outside again. One crust remains on his plate.'], ['it', 'Wilfred\'s arm is down at his side.']] } ],
    end: [['annis_thorne', 'He left that crust on purpose. Means I still owe him another visit.'], ['ambrose_tallis', 'I put out a chair for the gentleman with the matches.'], 'Oh. That\'s how long a minute feels.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'A Crust, Owing', slot: 'amulet', text: 'It is what he left on the plate. While it is not eaten, there is somebody in the world who owes him something.' } },
    hour: 'Nights. It is my house, or it is not. I am up.', who: 'ambrose_tallis', after: ['I can scratch my own nose now. Watch.'], book: 'Malakor ate his supper in the dark and left a crust to come back for. Nobody knows who owns the inn. Everyone stayed.' },

  // A notary in hiding wants a client told that there is a mistake in her deed, and that she may go.  Leaves: one is ashamed of nothing in particular.  A tale of two people who are each being kind behind the other's back.
  // True: he left the comma in on purpose, as a door; she found it in the first week, and saw that it lets her son in when it lets her out.  Believed: he has blundered, and she cannot read.
  { id: 'e_comma', name: 'The Comma', by: 'septimus_quire', at: 'last_candle', need: { lvl: 80 },
    offer: ['Pretend you\'re reading the menu. They\'re looking for me.', 'I wrote the contract that sent Lottie Ginn to scrub the stairs of Pandemonium.', 'I slipped in a comma that lets her walk free. She must\'ve missed it.', 'Tell her, please. It\'s the only brave thing I\'ve ever done.'],
    yes: 'I\'ll bring her the news.', no: 'I never saw you.',
    steps: [
      { do: 'follow', at: 'pandemonium', label: 'Follow the clean stairs {n}/{of}', signs: [['v_ink_stair', 'Blood runs all the way down the great stair. One step shines white.'], ['v_ink_step', 'Forty spotless steps follow. Even the corners gleam.'], ['v_barr_bucket', 'A bucket full of what must once have been water.']] },
      { do: 'hold', who: 'bridie_ginn', at: 'pandemonium', where: 'side', sec: 40, label: 'Protect Lottie\'s freshly scrubbed step', lines: ['Mind the wet! Just finished that one!', 'Stop bleeding on seven! Eight\'s still filthy, bleed there!', 'See? They can go round when they put their minds to it.'] },
      { do: 'meet', who: 'bridie_ginn', at: 'pandemonium', label: 'Explain Quire\'s comma to Lottie', lines: ['I saw it, love. If I walk out that door, my son takes my place.', ['hero', 'Quire doesn\'t know about the second part.'], 'Please don\'t tell him. He meant so well. Mind the wet.'] },
      { do: 'choose', at: 'last_candle', title: 'He asks whether she saw it', lines: [['septimus_quire', 'Well? Had she spotted my little escape route?']], opts: [
        { name: 'She never noticed', line: 'Keep her secret. Quire can go on thinking he helped.', usual: true, say: ['It is rather small. Hardly more than a flea on the page.'] },
        { name: 'Tell him who would pay', line: 'Tell him Lottie\'s son will replace her if she leaves.', flag: 'comma_out', say: ['Her own son?', 'I gave her a way out and never checked who had to come in.'], end: ['I\'ll go to the Archive myself and scrape that comma off the page.'], hour: 'Days. They know where I live now.', book: 'Quire walked into the Archive in broad daylight and removed the comma. He\'s stopped hiding behind the menu.' } ] } ],
    end: [['it', 'The menu stays perfectly still for a long time.'], 'She scrubbed all the way round an open door. Nobody reads the small print.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Comma', slot: 'ring', text: 'Lead, and the smallest in the case. He had always thought of it as a door.' } },
    hour: 'Any night. I am not here.', after: ['I stand by the penmanship. A beautifully formed comma.'], book: 'Lottie kept scrubbing to spare her son. I kept her secret. Quire still thinks he gave her a way out.' },

  // A blind barber is out of soap, and tomorrow is Friday.  Leaves: one grins for a while.  A farce with a warrant in it.
  // True: his Friday gentleman comes every week to fetch him down, and sits down first to be shaved; the paper under his chin is the warrant. (The joke is the bailiff, and the barber's pride; never the barber's eyes.)  Believed: a barber wants soap.
  { id: 'e_soap', name: 'A Cake of Soap', by: 'jonas_strop', at: 'last_candle', need: { lvl: 79 },
    offer: ['Find me a cake of soap by Friday. I\'ve a regular gentleman coming in.', 'Every Friday without fail. Never says what he does for a living.', 'Brings his own paper to tuck under his chin.', 'Last cake\'s in the Halls of Blood. Keep it dry, will you?'],
    yes: 'I\'ll bring the lavender.', no: 'Give him a dry shave.',
    steps: [
      { do: 'carry', what: 't_clay_jar', name: 'A cake of lavender soap', rule: 'whole', at: 'halls_of_blood', where: 'gate', to: 'end', label: 'Carry the soap through the Halls intact', lines: { up: 'A bar of lavender. The first clean thing you\'ve seen in hours.', hurt: 'Pink bubbles creep between your fingers.', out: 'Two thirds of a bar left. Smells like a summer garden.' } },
      { do: 'listen', who: ['ormond_latch', 'jonas_strop'], at: 'last_candle', label: 'Listen behind the barber\'s towels', lines: [['ormond_latch', 'Mr Strop, I\'ve a warrant to drag you to Hell. Here, on this paper.'], ['jonas_strop', 'Much obliged. Chin up, sir.'], ['ormond_latch', 'It says to take you immediately.'], ['jonas_strop', 'Close shave today? Fresh lavender.'], ['ormond_latch', 'Just the neck, then, if you please.'], ['it', 'The blade nicks him. A black drop burns a hole through his collar.'], ['ormond_latch', 'Do take your time, Mr Strop.']] } ],
    end: [['ormond_latch', 'Every week I\'m asked why I came back empty handed.'], ['ormond_latch', 'I tell them he had a knife at my throat. Perfectly true.'], 'Lovely customer. Neck like a ham. Never did catch his name.'],
    pay: { gold: 1, xp: 1, thing: { name: 'It Says at Once', slot: 'chest', text: 'A bib, sewn out of warrants for one barber. Every one of them has been served, and wiped.' } },
    hour: 'Mornings. Not Fridays. Fridays I have my gentleman.', after: ['Only cut one throat in my time. He asked for a close shave.'], book: 'Bailiff Latch has asked to collect the barber on Mondays as well. Urban is saving the rest of the lavender for him.' },

  // The cat goes out of the light every night at ten, and tonight she waits for you.  Leaves: one looks at one's own cat differently.  A stroll through Hell at knee height, with a hole at the end.
  // True: she works for nobody; she has found the place where it knocks, and sits on it.  Believed: she has a master, and he is somebody one had better not name.
  { id: 'e_cat', name: 'For Whom She Works', by: { thing: 'beast_cat_tabby', where: 'side', line: 'The tabby crosses out of the light, then looks back at you.' }, at: 'last_candle', need: { done: ['e_night'] },
    offer: ['Every night she leaves at ten. Every morning she\'s back by five.', 'Everyone assumes she has a job. Nobody dares ask who hired her.', 'Tonight she seems to want company.'],
    yes: 'Follow her into the dark.', no: 'Let her work.',
    steps: [
      { do: 'follow', at: 'pandemonium', label: 'Follow the cat through Pandemonium {n}/{of}', signs: [['p_chalice', 'Cream in a gilt saucer engraved "Her Excellency".'], ['p_throne', 'She takes the Duke of Spite\'s chair. He asks twice, then stands.'], ['v_ink_cot', 'Inside a cell a prisoner shifts over to give her half his pillow.'], ['t_rubble_b', 'The cat settles beside a hole the size of a soup plate.']] },
      { do: 'hold', who: 'the_cat', at: 'pandemonium', where: 'far', sec: 40, label: 'Protect the cat on her night watch', lines: [['it', 'Her ears flatten. Her tail twitches once.'], ['it', 'A knock that sends demons scattering. She puts one paw over the hole.'], ['it', 'Silence. She washes between her toes.']] } ],
    end: [['mother_tallis', 'Out all night, asleep all day. Never worked a day in her life.']],
    pay: { gold: 1, xp: 1, thing: { name: 'One Whisker', slot: 'ring', text: 'It was lying by the hole. Whichever way you put it down, it turns round and points there.' } },
    hour: 'Ten until five. Nobody has asked her, and she has not said.', who: 'the_cat', after: [['it', 'The tabby snores in a soup plate just her size.']], book: 'Every night, while Hell cowers, one small tabby keeps watch over a hole in the floor.' },

  // An old man buys his life by the day, pays with things he will not miss, and is afraid of having sold what his daughter looks like.  Leaves: one has to put the thing down for a moment.  A tragedy in small change.
  // The third answer is no way out: it buys one evening, and one pays in his coin, with a day one has had, and with what one learnt on it (hardly any experience is paid). Somebody has bought that day, and is met at the Blood Tide.
  // True: he sold it long ago; she is the smith, stands next to him, and brings his supper.  Believed: she is a little girl with red hair, on her way.
  { id: 'e_slips', name: 'One More Day', by: 'linus_dunt', at: 'last_candle', need: { lvl: 81 },
    offer: ['Quick, write down what my daughter looks like. She\'s coming to fetch me.', 'Little redhead. Gap in her front teeth. Whistles through it.', 'Every night I buy another day of life with a memory.', 'Read my receipts. I think I sold something I needed.'],
    yes: 'I\'ll check the receipts.', no: 'Keep them safe.',
    steps: [
      { do: 'find', what: 'v_barr_letters', where: 'here', as: 'read', n: 3, label: 'Read Old Dunt\'s receipts {n}/{of}', lines: ['One more day in exchange for the tune I used to whistle.', 'One more day for the colour of our front door.', 'One more day for my daughter\'s face as it is now.'] },
      { do: 'listen', who: ['linus_dunt', 'hester_dunt'], label: 'Listen to Old Dunt and the smith', lines: [['linus_dunt', 'Excuse me, miss. Have you seen my little girl?'], ['hester_dunt', 'She\'ll be here soon.'], ['linus_dunt', 'You\'ve got a gap in your teeth too.'], ['hester_dunt', 'I have.'], ['linus_dunt', 'I think you\'ll get along.']] },
      { do: 'choose', title: 'They are at the kerb with the pen', lines: [['hester_dunt', 'They want my name for tomorrow. I can\'t choose for him. Will you?']], opts: [
        { name: 'Let him have the day', line: 'Buy tomorrow with his last memory of his daughter\'s name.', usual: true },
        { name: 'Let him keep the name', line: 'Let him die tonight while he still remembers her name.', flag: 'dunt_kept_her_name', end: [['hester_dunt', 'Just before dawn he said, "Hester, when did you go grey?"'], ['hester_dunt', 'I told him I\'d been beside him a long time.']], hour: 'Any night. I am not expecting anybody.', book: 'Old Dunt knew Hester at the end. She buried the receipts in wax and went back to her forge.' },
        { name: 'Sell them a day of yours', line: 'Give up a day from your past. The collectors choose which one.', flag: 'hero_sold_a_day', pay: { gold: 1, xp: .1, thing: { name: 'A Day, Second-Hand', slot: 'amulet', text: 'It was yours. He has used all of it but the evening, and sends that back with his thanks.' } }, say: [['it', 'The receipt reads "One Tuesday". You can\'t remember which.']], end: [['hester_dunt', 'He said my name over breakfast. Then he asked whose name it was.'], ['hester_dunt', 'By supper they\'d brought the pen back. You were gone.']], hour: 'Not evenings. Evenings they come with the pen.', book: 'I traded away a Tuesday. It bought Old Dunt one last morning with Hester\'s name on his lips.' } ] } ],
    end: ['The smith brings me soup every day. Kind woman.', 'Can\'t say she reminds me of anyone.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Day, Unused', slot: 'amulet', text: 'Stamped, and paid for. She had bought it for him herself. She will not say with what.' } },
    hour: 'Not evenings. Evenings he asks for me.', who: 'hester_dunt', after: [['hester_dunt', 'No, I\'m fine. It\'s the cold making my eyes water.']], book: 'Old Dunt bought another day with Hester\'s name. She brings his soup while he waits for his daughter.' },

  // ==================================================================== who has come up out of it: these three can be walked today

  // Malakor has carried a receipt for three hundred years and would like it cashed; he cannot read the hand.  Leaves: a small dry laugh that stays in the throat.  The first of Malakor's three.
  // True: it is for a supper.  Believed, by him most of all: it is for a soul, and he has borrowed on it; so whoever presents it is the one from whom they collect, and he knows it. (He says in the Hollow: I had a soul. I keep the receipt. After this he says it otherwise.)
  { id: 'e_receipt', name: 'Received With Thanks', by: 'npc_infernal', at: 'altar_beneath', need: { lvl: 9 },
    offer: ['Cash a receipt for me, would you? One soul, plus interest.', 'Three hundred years and I still cannot make out that handwriting.', 'The altar pays in gold. It refuses to deal with demons.', 'Slip it into the box and read it out. I shall wait here.'],
    yes: 'I\'ll present your receipt.', no: 'Cash it yourself.',
    steps: [
      { do: 'find', what: 'v_altar_box', where: 'way', as: 'lay', label: 'Present Malakor\'s receipt at the altar', lines: ['The edges of the slot are worn smooth. All the scratches point inwards.'] },
      { do: 'guardian', label: 'Defeat the guardian sent to collect', on: [['it', 'Something behind the wall starts adding up a bill.'], ['it', 'The name on the debt changes to yours.']], then: [['it', 'Behind the altar sits an empty till. Nobody ever got paid.']] },
      { do: 'letter', label: 'Read Annis Thorne\'s receipt', hand: 'shaky', from: 'Annis Thorne', text: 'Owed, to the tall gentleman who held the lamp: one supper. He would not stop for it. I said that it would keep. Annis Thorne, Low Byre. Written with the left. The right is still in the cow.' } ],
    end: [['hero', 'You idiot. It\'s for a meal.'], 'A meal?', 'I borrowed four hundred against that soul. They were meant to collect from you.', 'I suppose it will be cold by now.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers, on Credit', slot: 'legs', text: 'Bought against one soul, as good as paid. All things considered, he says, you had better have them.' } },
    hour: 'After dusk. I am told that I am good for the light.', after: ['I am owed a supper. I have it in writing.'], book: 'Malakor tried to saddle me with his debt. His receipt is good for one supper. He\'s asking the tailor what to wear.' },

  // A demon with a clipboard has come up to object to the word Infernal, and would rather not go in.  Leaves: one laughs, and then hears oneself laughing.  A satire, served cold.
  // True: men built this by themselves, and paid for it in money.  Believed: Hell stands behind it, and has only mislaid the papers. (Remembered in Hell: e_count.)
  { id: 'e_licence', name: 'Not One of Ours', by: 'ephraim_loomis', at: 'infernal_forge', need: { lvl: 40 }, flag: 'not_one_of_ours',
    offer: ['Who authorised that sign? "Infernal Forge" implies we endorse this place.', 'In Hell we work by hand. Every sinner gets a devil and a fork.', 'Find the orders and escort me through. I\'m obliged to inspect the premises.'],
    yes: 'I\'ll find the paperwork.', no: 'Try the tradesman\'s door.',
    steps: [
      { do: 'find', what: 'p_lectern', n: 3, where: 'way', as: 'read', label: 'Read the forge orders {n}/{of}', lines: ['Four hundred pairs of shackles, paid in advance by a town council.', 'One gate that only opens inwards. Delivery to a hospital.', 'Seven thousand nails. A church sends its warmest thanks.'] },
      { do: 'lead', who: 'ephraim_loomis', where: 'way', to: 'end', label: 'Escort Loomis through the forge', lines: { up: 'May I hang on to your sleeve? Entirely for official reasons.', on: ['Where\'s the guard on that blade? I need both hands to sign things!', 'Machines from end to end. Not one honest pair of pincers.'], fear: 'Did we hire that thing? Tell me we didn\'t!', out: 'Out of boxes to tick. Hold my hat, I need to be sick.' }, then: [['hero', 'There\'s nobody in charge. It just fills orders.']] } ],
    end: ['Then who signed the contract? Blood, soul, firstborn, that sort of thing?', ['hero', 'Just invoices. Everyone paid in coin.'], 'You mean they chose all this? Nobody even twisted an arm?', 'My report will say "No connection with Hell." Underlined twice.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'One of Seven Thousand', slot: 'ring', text: 'A church nail, bent round a finger. He would not take it down with him. He said that it would upset people.' } },
    hour: 'Nine to five. From below, if it is all the same to you.', after: ['I\'ve read every order twice. Worse the second time.'], book: 'No demon built the Infernal Forge. The inspector from Hell found ordinary customers and disowned the whole operation.' },

  // A man who is always right runs from a small old woman who never stops.  Leaves: one thinks of the last time one was told to dress warmly.  A chase, and then a lullaby; or no end to the chase. (Closed to jokes from the moment she sees him.)
  // True: he told his mother that she would be the death of him, as everybody does, and then asked to be right for ever; she only wants to put a scarf on him, and knows what it will do.  Believed: something dreadful is after him.
  { id: 'e_scarf', name: 'The Death of Me', by: 'ned_purslow', at: 'frozen_ossuary', need: { lvl: 40 },
    offer: ['Slow her down for me. Little woman with a stick. Never stops.', 'I ran through Hell to lose her. She asked for directions.', 'I said she\'d be the death of me. Trouble is, I\'m always right.', 'Please. Just long enough to catch my breath.'],
    yes: 'I\'ll find her.', no: 'Keep moving.',
    steps: [
      { do: 'follow', label: 'Track Lemuel\'s pursuer {n}/{of}', signs: [['p_snow_a', 'Tiny footprints. A walking stick has punched a hole beside each one.'], ['v_campfire', 'A little fire, carefully put out. Even the ashes are swept up.'], ['v_satchel', 'A crust wrapped in paper marked "For Lem, if he stops".']] },
      { do: 'meet', who: 'goody_purslow', where: 'way', label: 'Speak to the woman with the stick', lines: ['My Lem gone past? Goes out with his poor neck bare.', ['hero', 'He says you\'ll be the death of him.'], 'He said that before he wrote away asking to be right about everything.', 'This scarf will do it. I know. But he\'s so tired, love.'] },
      { do: 'choose', title: 'She holds out her arm', lines: [], opts: [
        { name: 'Give her your arm', line: 'Lead her to Lemuel. He\'ll die warm, with his mother beside him.', usual: true, flag: 'ned_is_warm', steps: [
          { do: 'lead', who: 'goody_purslow', to: 'gate', label: 'Lead Goody Purslow back to Lemuel', lines: { up: 'This arm, dear. I\'ve got the scarf over the other.', on: ['A red fellow tried to swallow me whole. I wiped his chin.'], fear: 'Never mind me. Did he put his vest on?', out: 'Look at him sitting right in the snow. He\'ll catch his death.' }, then: [['goody_purslow', 'Hold still, Lem. One turn round. There. Warm at last.'], ['ned_purslow', 'You were right after all, Mum.']] } ] },
        { name: 'Show her the long way round', line: 'Send her the long way. He\'ll live to run another winter.', flag: 'ned_runs', who: 'ned_purslow', say: [['goody_purslow', 'That way? Such a sweet liar. Give him my love when you catch up.']], end: [['ned_purslow', 'Did she ask after me? How close is she?']], hour: 'I cannot stop. Has she been by?', book: 'Lemuel is still running. Somewhere behind him, a stick taps its steady way through the snow.' } ] } ],
    end: [['goody_purslow', 'Hush now. Look how still he\'s sleeping.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Other Scarf', slot: 'amulet', text: 'She had knitted two, in case he lost the first. He had never stood still for either.' } },
    hour: 'Any night, dear. I do not mind how long a thing takes.', who: 'goody_purslow', after: [['goody_purslow', 'Let him rest a little longer, love.']], book: 'Lemuel died warm in his mother\'s scarf. She wants to wait for the thaw before they bury him.' },

  // ==================================================================== along the road down

  // On a table at the edge of Hell stands a bell for visitors, and nobody has ever rung it.  Leaves: one thinks of somebody whom one has not been to see.  A chamber piece for two chairs, with a baron thrown out of it first. (Closed to jokes from Mabel's chair on.)
  // True: the one who has waited longest for a visitor is the attendant.  Believed: he waits on behalf of the damned.
  { id: 'e_visit', name: 'Visiting Hours', by: { thing: 'l_ninth_bell', where: 'gate', line: 'A handbell sits beside a notice asking visitors to ring.' }, at: 'wound_edge', need: { lvl: 77 },
    offer: ['The bell wears a thick coat of dust. The flower beside it looks fresh.', 'Someone\'s stitched its petals from thin strips of skin.', 'Visiting hours run from two to three, once a century.'],
    yes: 'Ring for a visit.', no: 'I don\'t know anyone here.',
    steps: [
      { do: 'slay', foe: 'grave_lord', name: 'The Late Baron of Ull', title: 'With All His Names', with: 'tomb_shield:3', trait: 'choir', rise: 'Sing my titles! I hanged half of Ull. The rest must\'ve come for me!', fall: 'You came for the cook? I died of her soup!', where: 'way', label: 'Silence the choir and defeat the baron', on: [['osbert_dole', 'A visitor! Who\'s expecting you? Never mind, we can find you somebody.']], then: [['osbert_dole', 'He\'ll make a splendid rose. Best bloom since that tax collector.']] },
      { do: 'stay', who: 'mabel_sark', where: 'side', sec: 15, label: 'Spend part of the hour with Mabel', lines: ['I thought you might be my daughter.', ['hero', 'I\'m sorry.'], 'She won\'t come. I poisoned the guests. Put it in the soup. Sit down.', 'How\'s the weather outside?'],
        then: [['it', 'Osbert folds one chair away. He dusts the other and stands beside it.']] },
      { do: 'find', what: 'l_ninth_bell', as: 'ring', where: 'here', label: 'Ring for one more visit', lines: ['Osbert hurries over, visitor book open.'], then: [['osbert_dole', 'Who are you here to see this time?'], ['hero', 'You, Osbert.']] },
      { do: 'hold', who: 'osbert_dole', where: 'here', sec: 40, label: 'Stay with Osbert until the hour ends', lines: [['it', 'He sits bolt upright, hands flat on his knees.'], ['osbert_dole', 'So... how\'s the weather outside?'], ['it', 'The clock strikes three. For once he stays seated.']] } ],
    end: [['osbert_dole', 'I\'d forgotten what it felt like to have company.'], ['osbert_dole', 'The book asks how we\'re related. I put "punctual".']],
    pay: { gold: 1, xp: 1, thing: { name: 'Visitor, Number One', slot: 'amulet', text: 'There are ten thousand on the roll. He tore it off along the line, and then he had to sit down.' } },
    hour: 'From two to three. The rest of the time I do the flowers.', who: 'osbert_dole', after: [['osbert_dole', 'They\'ve all washed for your next visit. I\'ve explained it\'ll be a while.']], book: 'Osbert had his first visitor in a century. He\'s already dusted the second chair for next time.' },

  // A valet was to call his master for the war, and has let him sleep.  Leaves: one would like to shake his hand, very quietly.  A comedy of service about the bravest thing anybody down here ever did.
  // True: he had counted who would die of it, and fetched a blanket.  Believed: a servant has overslept, and is afraid. (The lair: Kragmaul the Hellforged of src/data/legacy.js, in bed. The hill is him. If a builder gives the lair another name, change it here.)
  { id: 'e_seven', name: 'Called at Seven', by: 'tobit_pomfret', at: 'infernal_plain', need: { lvl: 79 },
    offer: ['Shh. Lord Kragmaul asked me to wake him at seven. Big battle.', 'I seem to have missed the hour by several hundred years.', 'I retire tomorrow. My successor is terribly punctual.', 'Could you deal with the master first? Bring breakfast and something sharp.'],
    yes: 'I\'ll make the call.', no: 'Let him sleep a little longer.',
    steps: [
      { do: 'carry', what: 'p_chalice', name: 'Breakfast, on a tray', rule: 'asleep', label: 'Carry breakfast without waking Kragmaul', lines: { up: [['it', 'One egg, one heart and a spoon that rattles if you breathe.'], ['tobit_pomfret', 'He ate my three predecessors. Apparently I am too dry.']], hurt: 'Something the length of a street rolls over in bed.', out: 'Blankets cover him to the chin. One for every winter.' } },
      { do: 'lair', lair: 'kragmaul', label: 'Enter Kragmaul\'s lair and defeat him', then: [['it', 'His last question is the time. You tell him.']] } ],
    end: [['hero', 'You let him sleep on purpose.'], 'He was to lead half the armies of Hell. I counted the likely dead.', 'Two hundred thousand. So I tucked him in and fetched another blanket.', 'First and last time I ever let a gentleman sleep in.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'The Last of the Blankets', slot: 'shoulders', text: 'It is never cold down there. He brought one every winter all the same, to be on the safe side.' } },
    hour: 'Before seven. After seven I should only listen for him.', after: ['Ten past seven. Listen to that lovely silence.'], book: 'Tobit missed a morning call and spared two hundred thousand lives. In retirement he still wakes at seven, smiles and turns over.' },

  // A plumber who came for a morning taps good evening on a pipe, and somebody taps back.  Leaves: one wishes one had not been so quick.  A love story, and you are what happens to it.
  // True: it is the lady of the house, dry as paper in a dry bath, and the only way to her leads through you.  Believed: some poor prisoner at the other end.
  { id: 'e_tap', name: 'Somebody Taps Back', by: 'walt_bibb', at: 'halls_of_blood', need: { lvl: 80 },
    offer: ['Hear that? Two taps for good evening. Three for good night.', 'I came to fix a leak. Should\'ve taken half a day.', 'Years later, that little greeting\'s the best part of my night.', 'Follow the pipe for me. I\'d like to know who\'s at the other end.'],
    yes: 'I\'ll trace the sound.', no: 'Keep tapping for now.',
    steps: [
      { do: 'follow', label: 'Trace the pipes {n}/{of}', signs: [['t_font', 'A warm pipe throbs behind the basin.'], ['v_altar_ampoules', 'The pipe fills a row of bottles. Each label bears a different first name.'], ['p_font', 'A dry silver bath. Hundreds of chips mark one spot on the rim.']] },
      { do: 'guardian', label: 'Defeat the lady of the house', then: [['it', 'Her ring has worn flat where it struck the rim.'], ['it', 'Two short taps travel up the pipe from Walt.']] },
      { do: 'order', things: ['v_bell_post_stub', 'v_bell_post_pier', 'v_bell_post_flue'], label: 'Tap good night back to Walt {n}/{of}', rhyme: 'Tap the short pipe, the thick one, then the long one for good night.' } ],
    end: ['Heard my good night loud and clear. Did you find my friend?', ['hero', 'The lady of the house.'], 'Thought so. Heavy hand tonight. Poor thing must be tired.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Two Short, One Long', slot: 'ring', text: 'A lady\'s ring, worn flat on one side with saying good evening.' } },
    hour: 'Any morning. My evenings are taken.', after: ['No word this week. Probably off visiting. The gentry do that.'], book: 'I answered Walt with the dead lady\'s signal. He\'s fixed the leak but left her pipe alone, just in case.' },

  // Nobody sent her, and the sum is out by one: an inspector looks for the one who seems comfortable.  Leaves: one is glad, and a little afraid of being so glad.  A comedy of arithmetic with somebody screaming behind the door, second part of e_licence.
  // True: the number has to be right, not the names; so somebody else may go in her place.  Believed: she must be found and thrown out.
  { id: 'e_count', name: 'One Too Many', by: 'ephraim_loomis', at: 'pandemonium', need: { done: ['e_licence'] },
    offer: ['I\'ve got one soul too many. Eleven thousand and six instead of five.', 'Someone walked into Hell without a sentence. Find out who.', 'Best place to start is the queue. Look for someone comfortable.'],
    yes: 'I\'ll check the queue.', no: 'Do another count.',
    steps: [
      { do: 'listen', who: ['barnaby_fitch', 'joan_askew'], where: 'side', label: 'Listen for a willing prisoner', on: [['clegg_ruddle', 'Comfortable? In MY queue? Fetch me a bigger hook!']], lines: [['barnaby_fitch', 'Wednesday\'s boiling day. I scream till my throat gives out. What do you get?'], ['joan_askew', 'I queue up behind you, Mr Fitch. Every week.'], ['barnaby_fitch', 'For pity\'s sake, woman, go home.'], ['joan_askew', 'I tried home. Here nobody hits me without an appointment.']],
        then: [['ephraim_loomis', 'One person has to leave. Funny, the form doesn\'t specify which.'], ['joan_askew', 'Let Fitch go. He\'s the only soul in here who\'s sorry.']] },
      { do: 'slay', foe: 'ember_stoker', name: 'Whoever Boils Fitch', title: 'Wednesdays', trait: 'debt', size: 1.3, where: 'way', label: 'Stop Fitch\'s Wednesday boiling', rise: 'Put him back! Every blow earns you a bigger helping when I hit back!', fall: 'Who\'ll salt the water now?' },
      { do: 'lead', who: 'barnaby_fitch', where: 'way', to: 'end', label: 'Escort Barnaby Fitch out of Hell', lines: { up: 'I belong in here. I\'m the one who locked the inn doors.', on: ['So nobody could sneak out without paying. Then the fire started.'], fear: 'They let me pick the herbs! They\'re decent people!', out: 'That\'s the way out? There\'s no lock on it.' } } ],
    end: ['Eleven thousand and five. Books balanced.', 'Had to put Unity down for something on Wednesdays. I chose tea.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Shoes for Going Home', slot: 'boots', text: 'They keep one pair at the gate, for whoever is let out. They had never been worn.' } },
    hour: 'After closing. I go round and see that the doors are open.', who: 'barnaby_fitch', after: ['Every count comes out right. Sometimes I do one just for pleasure.'], book: 'Unity kept her safe place in line. Barnaby opened an inn with fourteen doors and no locks. Plenty of people leave without paying.' },

  // A young clerk is in love with a handwriting, and today she has arrived.  Leaves: cold hands.  A love letter that turns out to be a bill.
  // True: she wrote other people's letters for a penny a page, and never asked what became of them; the shelf is what became of them.  Believed: a shy boy wants to be introduced. (Jem Hollis and his answer are ours; the thirteen letters of STORY.md stay where they are.)
  { id: 'e_hand', name: 'A Good Clear Hand', by: 'lambert_inkpen', at: 'contract_archive', need: { lvl: 83 },
    offer: ['Help me find the woman who wrote these deeds. Look at that beautiful g.', 'Twelve hundred in her hand. Four escaped this morning. Unread papers do that.', 'Recover those four, then bring Miss Winslade to see her shelf.', 'I\'d go myself but I\'ve never met an artist.'],
    yes: 'I\'ll bring them back.', no: 'Try sending a letter.',
    steps: [
      { do: 'take', what: 'a deed in her hand', n: 4, label: 'Recover four deeds from foes {n}/{of}' },
      { do: 'lead', who: 'adela_winslade', where: 'way', to: 'gate', label: 'Lead Adela to the archive shelf', lines: { up: 'You must have the wrong woman. I only wrote people\'s letters for them.', on: ['A penny for each page. If they were crying I did it free.'], fear: 'I know that paper. I ordered whole cartloads of it.', out: 'All those pages. That\'s my handwriting.' } },
      { do: 'letter', label: 'Read Jem Hollis\'s letter and reply', hand: 'neat', from: 'Jem Hollis, his mark', text: 'To the Lord at the Top. Written for Jem Hollis, who has not his letters. Sir. The cow is dead and the rent falls due at Lady Day. I am told that one has only to ask. I will give whatever people give. Only let us keep a roof over us, me and mine. He makes his mark here: X.', back: 'With pleasure. You will never leave that roof again. V.' },
      { do: 'stay', who: 'adela_winslade', sec: 15, label: 'Sit with Adela as she reads', lines: [['adela_winslade', 'I read that letter back to Jem. He thought it sounded lovely.'], ['adela_winslade', 'How many more did you say I\'d written?'], ['lambert_inkpen', 'Twelve hundred altogether! Would you like to see them?']] } ],
    end: ['She asked for the whole shelf and a pen.', 'Under every answer she writes "I didn\'t know."', 'Such a delicate curl on that k.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Penny a Page', slot: 'ring', text: 'She wants to give it back to Jem Hollis, and cannot find him. There are eleven hundred and ninety-nine more.' } },
    hour: 'When I have finished these.', who: 'adela_winslade', after: ['She\'s still writing. I\'ve moved the lamp closer for her.'], book: 'Adela is writing an apology under every letter she penned for a neighbour. Inkpen keeps her supplied with quills.' },

  // A woman whose house is falling would like to unpack the good china, but not if they are to land.  Leaves: one goes and takes out the good plates.  A comedy of manners in mid-air, and it lands.
  // True: there is a bottom, it is near, and it is covered with other people's broken chairs. Whoever is told the truth calls the street together, and they step across on to the stair, holding hands. Whoever is told a kind lie has a lovely tea.  Believed: she asks out of nerves, and either answer would do.
  { id: 'e_china', name: 'The Good China', by: { thing: 't_crate', where: 'gate', line: 'A crate drifts past, marked GOOD CHINA in thick blue ink.' }, at: 'abyssal_chasm', need: { lvl: 84 },
    offer: [['orpah_lunn', 'That\'s our best set! Don\'t get up, dear. We\'re only falling.'], ['orpah_lunn', 'Whole street\'s been falling so long we\'ve forgotten what floor we lived on.'], ['orpah_lunn', 'I\'d unpack, but what if we land during tea?'], ['orpah_lunn', 'Could you take a cup down the stairs and look for the bottom?']],
    yes: 'I\'ll see how far it goes.', no: 'Keep it packed for now.',
    steps: [
      { do: 'carry', what: 'p_chalice', name: 'One cup', rule: 'whole', where: 'gate', to: 'end', label: 'Carry the cup safely down the stair', lines: { up: 'White porcelain with a fine blue rim. Never used.', hurt: 'A tiny chip spoils the perfect circle.', out: 'The bottom is close. Broken chairs cover every inch of it.' } },
      { do: 'choose', title: 'Her window is level with you again', lines: [['orpah_lunn', 'Well? Will we hit bottom? Can I set the table?']], opts: [
        { name: 'You\'ll hit bottom tonight', line: 'Warn her while there\'s time to get everyone out.', usual: true, flag: 'street_was_told', say: [['orpah_lunn', 'Tonight, then! Harold! Invite the whole street to tea!']] },
        { name: 'There is no bottom', line: 'Let her set the table without knowing how soon they\'ll land.', say: [['orpah_lunn', 'So we\'re staying! Harold, unpack the big box!']], end: [['orpah_lunn', 'All twelve places laid and not a single cup broken. Come back soon!'], ['it', 'A crash from below. Six more follow.']], hour: 'Whenever you are passing. We always are.', book: 'I told Orpah there was no bottom. Fragments of blue china lie among the broken chairs where her street landed.' } ] },
      { do: 'stay', who: 'orpah_lunn', sec: 14, label: 'Have tea by Orpah\'s window', lines: [['orpah_lunn', 'Someone landed on the roof at six. A duke, I believe. Cracked clean through.'], ['orpah_lunn', 'No milk, sorry. And avoid the privy. It all comes back.'], ['orpah_lunn', 'Sugar\'s on the ceiling. Harold too. I told him not to lean back.']] } ],
    end: [['orpah_lunn', 'Everyone came for tea. We joined hands and stepped across to your stair.'], ['orpah_lunn', 'We heard all seven houses hit bottom. I got the cups out too.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Cup Without the Saucer', slot: 'amulet', text: 'Blue rim, one chip. It had been packed so well that nobody had ever drunk out of it.' } },
    hour: 'Whenever you are passing. We have stopped.', who: 'orpah_lunn', after: [['orpah_lunn', 'Such a steady staircase. I can hardly believe it.']], book: 'Seven households escaped onto the stair with Orpah\'s good china. Nobody sits near the edge.' },

  // A washerwoman of the Host has one sheet that has to be white, and in Hell everything comes out pink.  Leaves: one looks at every shut door for a while.  A war story with a clothes line.
  // True: those who hammer at the lid want to surrender, and nobody up here counts a pink flag.  Believed: a mother of soldiers fusses over linen.
  { id: 'e_sheet', name: 'It Has to Be White', by: 'ursel_lye', at: 'hell_siege', need: { lvl: 86 },
    offer: ['I need a hard rain to rinse this sheet. Look, still pink!', 'Someone\'s let a duke bleed into the wash again. That\'s three tubs ruined.', 'I can smell rain above the lid. They won\'t let me through.', 'Take it up for me. I need it white as bone.'],
    yes: 'I\'ll hold it in the rain.', no: 'Try another tub.',
    steps: [
      { do: 'carry', what: 'v_veil', name: 'One sheet', rule: 'whole', label: 'Carry the sheet up without tearing it', lines: { up: 'Pressed flat as a knife. Someone took great care with this sheet.', hurt: 'Another stain for the rain to wash out.', out: 'Red water runs off the hem. Slowly it fades to pink.' } },
      { do: 'hold', what: 'v_veil', sec: 45, label: 'Defend the sheet as it rinses', lines: ['Six hundred fists pound the underside of the lid.', 'The pounding slows. They can see the sheet now.', 'Clear water drips from the hem. The fists fall silent.'] },
      { do: 'choose', title: 'Six hundred faces, looking up', lines: ['The Ninth want to surrender. Nobody accepts a pink flag.', 'You\'ve kept that lid shut against them. Is my sheet white enough now?'], opts: [
        { name: 'It is white', line: 'Accept their surrender. You\'ll have to trust six hundred soldiers.', usual: true, flag: 'ninth_company_up', say: ['Knew cold water would do it. I\'ll tell the company.'] },
        { name: 'It is pink', line: 'Refuse the flag and leave them below while Ursel tries again.', flag: 'ninth_company_washes', say: ['Pink? I suppose there\'s a touch of it left.'], end: ['I\'ll try vinegar next. Please tell them I\'ll try again.'], book: 'I refused the Ninth\'s surrender. The pounding resumed at four. Ursel hung the sheet back on the line.' } ] } ],
    end: ['They\'re sitting in rows on the grass. Waiting for orders, I think.', 'A farmer\'s just turned up. Wants to know if they can mend fences.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Something White', slot: 'chest', text: 'A shirt, cut from the corner that came clean first. Where it has been mended, the thread is red.' } },
    hour: 'Saturdays. Monday is the whites.', after: ['The trick\'s in the last rinse.'], book: 'The Ninth Company surrendered under a white bedsheet. Six hundred former soldiers now mend fences and want every post inspected.' },
];
