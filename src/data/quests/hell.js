// The Infernal Dominion: eighteen quests. Eight in The Last Candle, where nothing is louder than a spoon, and ten along the road, three of which can be walked today: whoever they are about has come up out of the land and sits at the Altar Beneath the Meat, the Infernal Forge and the Frozen Ossuary.
// What it is about: everybody down here got exactly what they asked for, and somebody was very polite about it. Hardly anybody shouts (Clegg Ruddle does). The rule of the town (one flame) is seen from inside (e_night, e_dark), from outside the light (Peregrine Gall) and by the cat (e_cat), and nobody explains it. What knocks under the floor knocks three times in this book, and is never named.
// THE CANDLE: e_night, e_minute, e_dark. MALAKOR: e_receipt (altar_beneath), e_table, e_dark, where the two chains meet. LOOMIS: e_licence (infernal_forge, in the Deep), e_count (Pandemonium).
// FLAGS for other books: supper_in_the_dark (the candle was out for one minute; Malakor of the Hollow has been to supper, and is owed a crust) · not_one_of_ours (Hell has inspected the forge and wants nothing to do with it) · ned_is_warm, or ned_runs (his mother was shown the long way round) · hero_sold_a_day (you paid for Old Dunt's morning with one of yours; Crispin Vole at the Blood Tide has had it) · wilfred_knows (that it has been nine hundred years) · comma_out (Mr Quire no longer hides) · dunt_kept_her_name (Old Dunt died knowing what his daughter is called) · street_was_told (Orpah Lunn's street stepped across and lives on the stair; without it, it has hit the bottom) · ninth_company_up (six hundred of the Host have given themselves up and mend fences, straight ones, for any farmer who asks: the Vale and the Castle may meet them) · ninth_company_washes (they are still down there, and still trying).
// THE GAGS. The Duke of Spite has another bad day (the cat's chair, the wet patch, the shave, the roof, the shirt); nobody ever fights him. It is Wednesday, and it is Fitch. And everything is done by hand, except in the forge.
// REFUSED, for whoever comes after: two spoonfuls of one hill · a mother and a son who are each granted a transfer to where the other was · the queue behind a door that only says good evening · a demon who steals hats until one fits over his horns, so that he has something to take off.

export const PEOPLE = {
  // ---- The Last Candle. The seven trades of the card, and who sits among them.
  ambrose_tallis: { name: 'Ambrose Tallis', job: 'Innkeeper', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', look: 'fifty and nine hundred, thin as a taper, apron to the floor, a nightcap ready in the pocket, every fingertip burnt smooth',
    say: ['Take the room without the window. They wave.', 'The soup is cold. So is the bill.', 'It was a clever deal. I have had time to think about it.'] },
  mother_tallis: { name: 'Mother Tallis', job: 'A stub for every case', k: 'old', model: 'folk_agnes', is: 'npc_alchemist', look: 'very old, broad as a bell, black wool, some hundred candle ends on strings round her middle, a boot brush behind one ear',
    say: ['That stub is for weddings. This one is for if they come back.', 'I polish what sticks out.', 'Do not sneeze in here. Go and sneeze at home.'] },
  wilfred_tallis: { name: 'Wilfred Tallis', job: 'The innkeeper has a brother', k: 'worker', model: 'folk_ulf', look: 'thirty and big, a waistcoat white with wax, one new boot and one polished one, the right arm straight up beside his ear and stiff; the kindest face in the place',
    say: ['The wax is hot, going down the collar. I swore for a hundred years.', 'That is a nice flame. I never saw it from here.'] },
  peregrine_gall: { name: 'Peregrine Gall', job: 'Of good family. Outside.', k: 'royal', model: 'npc_infernal', is: 'npc_infernal', look: 'a demon of about sixty in evening dress, always one pace outside the light, small polished horns, white gloves, one of them scorched at two fingers; is served on a baker\'s shovel',
    say: ['We do not wish to press. We are rather at the front.', 'The soup is cold. I suspect Fitch.', 'Do shift your stool a little. We worry.'] },
  hester_dunt: { name: 'Hester Dunt', job: 'Cold smith', k: 'worker', model: 'folk_brina', is: 'npc_upgrade', look: 'forty-five, the largest woman in the town, grey hair cropped, a gap between her front teeth, leather to the chin, hammers iron that has never been warm',
    say: ['What.', 'Cold. You hit it until it gives up.', 'I hum. It is not singing.'] },
  linus_dunt: { name: 'Old Dunt', job: 'Is being fetched', k: 'old', model: 'folk_tobin', look: 'eighty, tidy, coat buttoned and hat on his knees, ready to leave; pockets full of small stamped slips; looks at every door',
    say: ['I cannot stop long. I am being fetched.', 'One day at a time. It is a very good arrangement.'] },
  annis_thorne: { name: 'Annis Thorne', job: 'Kept cows', k: 'worker', model: 'folk_rowena', look: 'sixty, square, sleeves rolled to the shoulder for good, an oven cloth over one arm, sits at a table laid for two and looks at the third row',
    say: ['That chair is taken.', 'I pay my way. I wash up. There is always one plate over.'] },
  septimus_quire: { name: 'Septimus Quire', job: 'Is not here', k: 'merchant', model: 'folk_tomas', is: 'npc_enchant', look: 'seventy, a notary folded very small behind a bill of fare, ink on his cuffs, slippers, his seal hidden in his cheek so that he speaks a little thickly',
    say: ['Whatever you have signed, do not tell me.', 'I am a commercial traveller. In buttons. Ask me about buttons.'] },
  jonas_strop: { name: 'Urban Strop', job: 'Barber. Also teeth.', k: 'merchant', model: 'npc_socket', is: 'npc_socket', look: 'fifty, round, stone blind and never says so, a razor on a cord, a chain of drawn teeth that he takes for beads, turns his face to whoever breathes',
    say: ['Sit down, whoever you are. You have a chin like a hedge.', 'Teeth are a penny. It is a penny either way.', 'The Duke of Spite wanted a shave. I could not find all of him.'] },
  sukey_pryor: { name: 'Sukey Pryor', job: 'Digs in the wax, and sells it back', k: 'merchant', model: 'npc_gems', is: 'npc_gems', look: 'twenty-five, wiry, wax to the elbows, a spoon sharpened like a chisel, wears seven hats that were not hers on top of one another',
    say: ['Lost anything? Give me a hundred years.', 'That is your glove. Fourpence. With the hand still in it, sixpence.', 'I do not dig near the top. The old lady does not like it.'] },
  ormond_latch: { name: 'Ormond Latch', job: 'Bailiff, Fridays', k: 'guard', model: 'folk_gorm', look: 'a demon built like a wardrobe, brass number in the ear, bowler on his knees, a warrant in his breast pocket; the smoothest chin in Hell',
    say: ['I am here on business. It will keep.', 'I serve them by hand. If they will not open, I leave the hand.'] },
  the_cat: { name: 'The Cat', job: 'Nobody asks', k: 'old', model: 'beast_cat_tabby', look: 'a plain tabby with one bent whisker and warm feet, who crosses the light both ways and looks at everybody as at staff',
    say: ['Mrrp.', '...'] },
  // ---- the road
  bridie_ginn: { name: 'Lottie Ginn', job: 'Scrubs the great stair', k: 'worker', model: 'folk_marta', look: 'sixty, kneeling on a folded sack, forearms like oars, hair in a cloth, a bucket and one brush worn down to the wood; the only clean apron in Pandemonium',
    say: ['That wet patch is the Duke of Spite. He will be up by supper.', 'I do the corners. Nobody looks, and I know that they are done.'] },
  ephraim_loomis: { name: 'Ephraim Loomis', job: 'Under-Inspector', k: 'merchant', model: 'npc_infernal', look: 'a small demon clerk with sleeve garters and very short filed horns, a board with a paper clipped to it, a pencil on a string; stands well back from any fire he has not signed for',
    say: ['Do not touch that. Nobody has signed for it.', 'I never lose a form. I have lost colleagues.'] },
  ned_purslow: { name: 'Lemuel Purslow', job: 'Always right', k: 'worker', model: 'folk_finn', look: 'sixty, long legs, coat open, no hat, bare red neck, boots worn through to the bindings, looks over his shoulder every third breath',
    say: ['It will snow. There. You see?', 'I have not finished a dinner since I was a young man.'] },
  goody_purslow: { name: 'Goody Purslow', job: 'His mother', k: 'old', model: 'folk_bramble', look: 'ninety and tiny, a stick, a shawl pinned with a thorn, knitting under one arm, walks as slowly as the hand of a clock and does not stop',
    say: ['Take your time, dear. I always do.', 'Have you eaten?'] },
  osbert_dole: { name: 'Osbert Dole', job: 'Attendant, visitors', k: 'guard', model: 'folk_halric', look: 'an elderly demon in a porter\'s coat brushed bald, brass buttons, hands folded, two chairs behind him set at exactly the right distance',
    say: ['The flowers are all by hand. Also, that one is a hand.', 'That one was a judge. He is mostly thorns.', 'The biscuit is for visitors. There is one biscuit.'] },
  mabel_sark: { name: 'Mabel Sark', job: 'Cook, as was', k: 'old', model: 'folk_hilda', look: 'seventy, neat grey bun, clean hands that she keeps where one can see them, sits at the very edge of the chair',
    say: ['They let me peel things.', 'Nobody ever left any.'] },
  tobit_pomfret: { name: 'Tobit Pomfret', job: 'Gentleman\'s gentleman', k: 'merchant', model: 'folk_perrin', look: 'a very old demon valet in felt slippers, striped waistcoat, a folded blanket over one arm, a watch in his palm that he never winds; speaks so that one has to bend down',
    say: ['Softly. There is a gravel path.', 'He takes one egg. He has not taken it lately.', 'He breaks wind about once a year. We lose a village.'] },
  gideon_thrupp: { name: 'Gideon Thrupp', job: 'Has finished', k: 'worker', model: 'folk_dain', look: 'a broad man of no age, worn hollow on one side, sitting on flat ground with a teaspoon polished to nothing',
    say: ['There was a hill here. I moved it, with this spoon.', 'They were very decent about it. They have asked where I put it.'] },
  walt_bibb: { name: 'Walt Bibb', job: 'Came about a drip', k: 'worker', model: 'folk_ferris', look: 'fifty-five when he came and stooped since, a bag of tools, a candle stump on his cap that he does not light, one ear always against a pipe',
    say: ['That drip. It is not water. I have stopped tasting it to be sure.', 'Look at that joint. Wrong colour, but a beautiful joint.'] },
  orpah_lunn: { name: 'Orpah Lunn', job: 'Number four, falling', k: 'old', model: 'folk_ysabet', look: 'sixty, leans on her elbows out of the window of a house that falls exactly as fast as one climbs; curlers, a cardigan buttoned one wrong, everything about her standing slightly upwards',
    say: ['We do wave. It is only polite.', 'The people at number six have let themselves go.'] },
  ursel_lye: { name: 'Ursel Lye', job: 'Washes for the Ninth Company', k: 'worker', model: 'folk_nell', look: 'a demon washerwoman with horns sawn short to get under the line, arms red to the shoulder, pegs in her mouth, a mangle on her back like a pack',
    say: ['I find all sorts in the pockets. Fingers, mostly. I pair them.', 'That is the duke\'s shirt. It was white when he was one piece.', 'Mondays I do the officers. They cry less than the men.'] },
  joan_askew: { name: 'Unity Askew', job: 'In the queue', k: 'worker', model: 'folk_greta', look: 'thirty-five, a mended collar, an old break in the nose, knitting in a line of four hundred people as if it were a sunny wall',
    say: ['It is warm, and it is regular.', 'I am behind him.'] },
  clegg_ruddle: { name: 'Clegg Ruddle', job: 'Flays. Will show you.', k: 'worker', model: 'folk_ulf', look: 'a huge demon with no manners at all, naked to the belt but for a leather apron, both arms red to the armpit, a hooked knife in his teeth when he is not talking, which is seldom; somebody behind him is screaming, and he talks over it',
    say: ['Look at that! One pull! From the heel! You try that with a bishop!', 'Shut up in there, I am talking! Sorry. Customer.', 'Manners? I had some. They came off with the rest.', 'Machines! They have machines now, up there! Where is the love?'] },
  barnaby_fitch: { name: 'Barnaby Fitch', job: 'Boiled, Wednesdays', k: 'merchant', model: 'folk_cael', look: 'fifty, scrubbed scarlet, an innkeeper\'s keys on a ring round his neck too heavy for him, never lifts his eyes above a door handle',
    say: ['After you. No. After you.', 'I count doors. I do not know that I am doing it.'] },
  lambert_inkpen: { name: 'Lambert Inkpen', job: 'Junior clerk', k: 'merchant', model: 'folk_rowan', look: 'a young demon with seven pens behind two ears, a paper collar, down on his lip, dust on his knees from the bottom shelf; holds a page as one holds a bird',
    say: ['Please use the ladder. The ladder likes to be used.', 'You can tell everything from a comma. I should not have said that aloud.'] },
  adela_winslade: { name: 'Adela Winslade', job: 'A penny a page', k: 'old', model: 'folk_ottilie', look: 'sixty-eight, upright, a village letter writer in good grey with paper cuffs, a folding desk on a strap, a callus on the third finger',
    say: ['Sit up, dear, and tell me what you would like it to say.', 'I never charged for the envelope.'] },
  cuthbert_onslow: { name: 'Cuthbert Onslow', job: 'Waiting to cross', k: 'merchant', model: 'folk_varric', look: 'forty, one foot off the kerb, a parcel under his arm that has grown moss, his coat tails cut off clean at the back',
    say: ['I have been waiting to cross since the spring.', 'There was a gap on Sunday. I did not like to run.', 'My wife went over first. We wave.'] },
  hamo_tench: { name: 'Hamo Tench', job: 'Has the right money', k: 'worker', model: 'folk_hale', look: 'thirty, wet to the hip in brown and to the ankle in red, one hand shut tight round a coin, on a bollard made of nails',
    say: ['I have the right money. He says that it is the principle.', 'It comes in twice a day. I lift my feet.'] },
  crispin_vole: { name: 'Crispin Vole', job: 'Buys days, second-hand', k: 'merchant', model: 'npc_infernal', look: 'a plump demon in somebody else\'s holiday clothes, sunburnt on one side only, a tray of small stamped slips round his neck, smells of other people\'s dinners',
    say: ['I bought a Tuesday of yours. I have used it. You were happy.', 'There was somebody in it who laughed. Do not ask who. You sold it.', 'It rained in the afternoon. I want some of my money back.'] },
  dorrit_lamb: { name: 'Dorrit Lamb', job: 'Does the bells', k: 'worker', model: 'folk_mira', look: 'nineteen, a scullery maid in a clean print frock, a step ladder taller than herself, a feather duster held behind her back',
    say: ['There is a spider on the Master\'s bell. I have not told anybody.', 'If he ever rings, she will be out of a home.', 'One of them has no name on it. I dust that, too.'] },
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
    offer: ['Watch that flame for me. I am going to bed.', 'Nine hundred years I have sat up with it. I should like a pillow.', 'If it goes out, the demons come in. Three rows of them. Look.', 'It never has. Until morning, then? I have my cap on.'],
    yes: 'I will watch it.', no: 'Not tonight.',
    steps: [
      { do: 'hold', what: 'p_candle', sec: 40, label: 'Watch the flame until morning', lines: ['Three rows of shirt fronts, all looking where you are looking.', 'Somebody at the far table sneezes.', 'It is out.'],
        then: [['it', 'Nobody comes. Under the floor something knocks, once.'], ['it', 'A white glove comes past your ear with a match. It shakes.']] },
      { do: 'meet', who: 'peregrine_gall', label: 'Speak to the gentleman with the match', lines: ['Forgive me. I was inside for a moment. It will not occur again.', ['hero', 'You could all have come in.'], 'I have eaten kings. But sit in the dark, with that under the floor?', 'We stand where there is a light.', 'Do not tell him. He would only put up his prices.'] } ],
    end: ['Like a stone. I dreamt somebody knocked. Did anything happen?', ['hero', 'No.'], 'There you are, then. They would have been in here like a shot.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'It Lights Matches', slot: 'gloves', text: 'One glove, scorched at two fingers. He says that it was like that when he bought it.' } },
    hour: 'Whenever it is dark. I am standing there in any case.', who: 'peregrine_gall', after: ['I have slept once. I keep thinking about it.'], book: 'Ambrose Tallis has slept. There are three rows outside, as before. They nod to you now.' },

  // A boot sticks out of the town's candle, a man's height below the flame, and somebody has polished it.  Leaves: one laughs aloud, and then puts a hand to one's own nose.  A comedy with a man walled up in it.
  // True: he was asked to hold it for a minute, nine hundred years ago, by his own brother, and is still doing so.  Believed: somebody has fallen into the wax. (The hill has grown under him; every year or so he has taken a step up. He stands at the top of it, and only the flame and the toe of one boot show.)
  { id: 'e_minute', name: 'Hold This a Minute', by: { thing: 'v_barr_boots', where: 'side', line: 'A boot sticks out of the wax, a man\'s height below the flame.' }, at: 'last_candle', need: { done: ['e_night'] },
    offer: ['It is laced. Somebody has polished the toe, lately.', 'There is a foot in it.', 'It moves, a very little, as if not to be a nuisance.'],
    yes: 'Dig.', no: 'Leave it where it is.',
    steps: [
      { do: 'find', what: 'p_candle', where: 'here', as: 'dig', n: 3, label: 'Dig him out of the wax: {n} of {of}', lines: ['A waistcoat. Something has nested in the pocket, and died of old age.', 'An arm, straight up, and in the hand at the top, the candle.', 'A face. It is pleased to see you, and cannot turn its head.'] },
      { do: 'stay', who: 'wilfred_tallis', where: 'here', sec: 12, label: 'Do what he asks', lines: ['It is my nose. The left side. If you would.', 'Oh. Oh, that is lovely.', 'My brother said, hold this a minute. Is it a minute yet?'] },
      { do: 'choose', title: 'Is it a minute yet?', lines: [], opts: [
        { name: 'Just about', line: 'He is so pleased with himself. He need not know.', usual: true, say: [['wilfred_tallis', 'Good. I was beginning to feel it in the shoulder.']] },
        { name: 'It is nine hundred years', line: 'He will want a word with his brother.', flag: 'wilfred_knows', say: [['wilfred_tallis', 'Nine hundred. Then I have missed supper. AMBROSE!']], end: [['wilfred_tallis', 'I shouted at him until Wednesday. Then he cried, so I held him.']], book: 'Wilfred Tallis sits at the table now, with one arm in the air. His brother has a black eye, and has never looked so well.' } ] },
      { do: 'meet', who: 'hester_dunt', label: 'Ask the smith for a candlestick', lines: ['A stick? To put a candle on? One hour. Nobody ever asked.'] },
      { do: 'give', who: 'wilfred_tallis', what: 'two iron candlesticks', label: 'Bring him the iron', lines: ['Iron. How modern. May I let go now? Nobody told me how.'] },
      { do: 'find', what: 't_candelabra', where: 'here', n: 2, as: 'light', label: 'Move the flame from his hand to the iron', lines: ['It leans. It goes out. A white glove lights it, and is gone again.', 'It stands by itself. Nobody says anything.'], then: [['ambrose_tallis', 'I said a minute. Then somebody wanted a room.'], ['wilfred_tallis', 'Did they like it?']] } ],
    end: [['wilfred_tallis', 'My arm will not come down. They all go quiet, to let me speak.'], ['wilfred_tallis', 'I have not thought of anything yet.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The One Inside the Wax', slot: 'boots', text: 'His mother polished the boot that stuck out. This one has been nowhere for nine hundred years, and squeaks.' } },
    hour: 'Any time. I am good at it. Only tell me how long.', who: 'wilfred_tallis', after: [['it', 'A hole in the wax, the shape of a man holding something up.']], book: 'Wilfred Tallis sits at the table now, with one arm in the air. Strangers hang their hats on it.' },

  // A woman has baked one pie over one small flame for three hundred years, and somebody ought to tell the gentleman.  Leaves: one measures seven steps with one's eyes.  A love story, if one may say that of a cow, a lamp and a debt, with a walk of shame in the middle.
  // True: nobody sent her here; she walked down by herself to pay what she owed, and he may not cross the light.  Believed: she is one of the damned, and he will be glad to come.
  { id: 'e_table', name: 'A Table for Two', by: 'annis_thorne', at: 'last_candle', need: { done: ['e_receipt'] },
    offer: ['Mind your sleeve. That pie has been in for three hundred years.', 'It is for a tall red gentleman. He held my lamp, over a cow.', 'Fetch him. His supper is done. If he is busy, he is lying.'],
    yes: 'I know where he sits.', no: 'Let it bake.',
    steps: [
      { do: 'meet', who: 'npc_infernal', at: 'herrington_hollow', label: 'Tell Malakor that supper is nearly done', lines: ['I came for her soul. She was up to the shoulder in a cow.', 'Hold the lamp, she said. To me! I have burnt down two cathedrals!', ['hero', 'The pie is nearly done.'], 'If I eat it, nobody in the world owes me anything.'] },
      { do: 'lead', who: 'npc_infernal', at: 'infernal_plain', where: 'way', to: 'end', label: 'Walk him home, past his old colleagues', lines: { up: 'Stay close. I was popular here.', on: ['That is my desk! He has put a plant on it. Kill the plant.'], fear: 'Good evening, Sergeant. Yes. Still the cow.', out: 'Her light. I have brought a napkin. I am going to be sick.' } },
      { do: 'listen', who: ['annis_thorne', 'npc_infernal'], at: 'last_candle', label: 'Stand behind the wax and listen', lines: [['annis_thorne', 'You are late.'], ['npc_infernal', 'Hell dismissed me, madam. Because I held your lamp.'], ['annis_thorne', 'She was a good cow. Come in and sit down.'], ['npc_infernal', 'I may not. No demon may step into that light.'], ['annis_thorne', 'Then it will have to keep.']] } ],
    end: ['He has gone quite grey. He was such a red.', 'I was never sent here, you know. I walked down. I owed him.', 'And now he stands seven steps from his plate, and may not come in.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'The Second-Best Pie Dish', slot: 'helm', text: 'It fits. She cannot spare the best one. The best one has been in use for three hundred years.' } },
    hour: 'Sundays. I am up to turn the pie.', after: ['He stands very straight, for one of those.'], book: 'Some evenings there is a tall one in the third row, with a napkin. Nobody pushes him.' },

  // The man with his arm in the air has thought of something to say: they could put it out, only for a minute.  Leaves: one has held one's breath for forty seconds, and is happy.  The end of two chains; a feast that nobody sees.
  // True: the house has not been his since the night he slept, and he has only never asked those outside.  Believed: if the light goes out, all is lost. (In the dark the picture is black but for the edge of a plate; one hears a chair, a spoon, a knock. When the match comes, everybody is where they were.)
  { id: 'e_dark', name: 'Supper in the Dark', by: 'wilfred_tallis', at: 'last_candle', need: { done: ['e_minute', 'e_table'] }, flag: 'supper_in_the_dark',
    offer: ['I have thought of something to say.', 'We could put it out. As long as it takes to eat.', ['ambrose_tallis', 'Wilfred.'], 'Then the tall one could sit down. You ask Ambrose. He is my brother.'],
    yes: 'I will ask him.', no: 'Leave it burning.',
    steps: [
      { do: 'meet', who: 'ambrose_tallis', label: 'Ask Ambrose for one minute of dark', lines: [['ambrose_tallis', 'The house is mine while the candle burns. That is the whole deal.'], ['hero', 'It was out. The night you slept.'], ['ambrose_tallis', 'Then whose house is it?'], ['peregrine_gall', 'Not yours, sir. We thought that you would ask.']] },
      { do: 'order', things: ['p_table', 'p_chalice', 'p_cake', 'h_bench'], label: 'Lay the table: {n} of {of}', rhyme: 'Mother Tallis says: the cloth, the cup, the pie, and then his chair.' },
      { do: 'find', what: 'p_candle', as: 'close', label: 'Put it out. Somebody has to', lines: ['Everybody holds on to somebody.'] },
      { do: 'hold', what: 'p_table', sec: 40, label: 'One minute of dark', lines: ['It is out. A chair is drawn up.', 'Something knocks under the floor. Nobody gets up.', ['npc_infernal', 'It is hot.']],
        then: [['it', 'A match. He is outside again. He has left the crust.'], ['it', 'Wilfred has put his arm down.']] } ],
    end: [['annis_thorne', 'He left the crust on purpose. So I owe him a crust.'], ['ambrose_tallis', 'I have put a chair out for the one with the matches.'], 'So that is how long a minute is.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'A Crust, Owing', slot: 'amulet', text: 'It is what he left on the plate. While it is not eaten, there is somebody in the world who owes him something.' } },
    hour: 'Nights. It is my house, or it is not. I am up.', who: 'ambrose_tallis', after: ['I can do my own nose now.'], book: 'The candle has been out for one minute. Nobody can say whose house it is, so they have all stayed.' },

  // A notary in hiding wants a client told that there is a mistake in her deed, and that she may go.  Leaves: one is ashamed of nothing in particular.  A tale of two people who are each being kind behind the other's back.
  // True: he left the comma in on purpose, as a door; she found it in the first week, and saw that it lets her son in when it lets her out.  Believed: he has blundered, and she cannot read.
  { id: 'e_comma', name: 'The Comma', by: 'septimus_quire', at: 'last_candle', need: { lvl: 80 },
    offer: ['Speak to the bill of fare. I am not here. They are after me.', 'I wrote the contract for Lottie Ginn\'s soul. There is a mistake in it.', 'A comma. She can walk out whenever she likes. She has not noticed!', 'On purpose! It is the only brave thing I ever did. Tell her!'],
    yes: 'I will tell her.', no: 'You are not here.',
    steps: [
      { do: 'follow', at: 'pandemonium', label: 'Follow the clean steps: {n} of {of}', signs: [['v_ink_stair', 'The great stair is red from top to bottom. One step is white.'], ['v_ink_step', 'Then forty more. Somebody has done the corners.'], ['v_barr_bucket', 'A bucket. What is in it was water this morning.']] },
      { do: 'hold', who: 'bridie_ginn', at: 'pandemonium', where: 'side', sec: 40, label: 'Keep their boots off her wet step', lines: ['Mind the wet. I have only just done that one.', 'You are bleeding on the seventh. Bleed on the eighth. That one is dirty.', 'There. They have gone round. They always could, you know.'] },
      { do: 'meet', who: 'bridie_ginn', at: 'pandemonium', label: 'Tell her that she is free to go', lines: ['I know, my love. It lets me go. And then it takes my son.', ['hero', 'He does not know that.'], 'Nor is he to. He meant it so kindly. Mind the wet.'] },
      { do: 'choose', at: 'last_candle', title: 'He asks whether she saw it', lines: [['septimus_quire', 'Well? Did she look up?']], opts: [
        { name: 'She never noticed', line: 'He keeps his comma, and she keeps her son.', usual: true, say: ['No. Well. It is a very small one.'] },
        { name: 'Tell him who would pay', line: 'He will learn who comes in by his open door.', flag: 'comma_out', say: ['Her boy.', 'I thought that it was a door. I never looked which way it opened.'], end: ['It was my comma. I shall go and take it out, in daylight.'], hour: 'Days. They know where I live now.', book: 'Mr Quire walked into the Archive by the front door and took out one comma. He has not hidden since. Nobody has come for him yet.' } ] } ],
    end: [['it', 'The bill of fare does not move for some time.'], 'A whole open door, and she scrubs round it. People do not read.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Comma', slot: 'ring', text: 'Lead, and the smallest in the case. He had always thought of it as a door.' } },
    hour: 'Any night. I am not here.', after: ['It was a good comma. I will not hear a word against it.'], book: 'Lottie Ginn is on the sixth terrace now. Mr Quire still thinks it the best thing that he ever wrote.' },

  // A blind barber is out of soap, and tomorrow is Friday.  Leaves: one grins for a while.  A farce with a warrant in it.
  // True: his Friday gentleman comes every week to fetch him down, and sits down first to be shaved; the paper under his chin is the warrant. (The joke is the bailiff, and the barber's pride; never the barber's eyes.)  Believed: a barber wants soap.
  { id: 'e_soap', name: 'A Cake of Soap', by: 'jonas_strop', at: 'last_candle', need: { lvl: 79 },
    offer: ['Soap. I am out of soap, and tomorrow is Friday.', 'I have a gentleman, Fridays. Never missed. Never says what he does.', 'He brings his own paper. I tuck it under his chin, for the lather.', 'There is one cake left, in the Halls of Blood. Keep it dry!'],
    yes: 'One cake of soap.', no: 'Shave him dry.',
    steps: [
      { do: 'carry', what: 't_clay_jar', name: 'A cake of lavender soap', rule: 'whole', at: 'halls_of_blood', where: 'gate', to: 'end', label: 'Get the soap through without a splash', lines: { up: 'Lavender. It is the only thing in the house that nobody has used.', hurt: 'It has begun to foam. The foam is pink.', out: 'Two thirds of a cake. It is still lavender.' } },
      { do: 'listen', who: ['ormond_latch', 'jonas_strop'], at: 'last_candle', label: 'It is Friday. Stand behind the towels', lines: [['ormond_latch', 'Mr Strop. I am to drag you to Hell. It says so here.'], ['jonas_strop', 'Thank you. Chin up.'], ['ormond_latch', 'It says: take him at once.'], ['jonas_strop', 'It is lavender this week.'], ['ormond_latch', 'Just the neck, then.'], ['it', 'The razor slips. Something black runs into the collar, and smokes.'], ['ormond_latch', 'Take your time, Mr Strop.']] } ],
    end: [['ormond_latch', 'They ask me, below, every week, why I come back without him.'], ['ormond_latch', 'I say: he had me by the throat. It is perfectly true.'], 'Nice man. Thick neck. I have never caught his name.'],
    pay: { gold: 1, xp: 1, thing: { name: 'It Says at Once', slot: 'chest', text: 'A bib, sewn out of warrants for one barber. Every one of them has been served, and wiped.' } },
    hour: 'Mornings. Not Fridays. Fridays I have my gentleman.', after: ['I cut one throat in my life. He had asked for it close.'], book: 'Mr Latch has put in for Mondays as well. The barber has two thirds of a cake of lavender, and no idea.' },

  // The cat goes out of the light every night at ten, and tonight she waits for you.  Leaves: one looks at one's own cat differently.  A stroll through Hell at knee height, with a hole at the end.
  // True: she works for nobody; she has found the place where it knocks, and sits on it.  Believed: she has a master, and he is somebody one had better not name.
  { id: 'e_cat', name: 'For Whom She Works', by: { thing: 'beast_cat_tabby', where: 'side', line: 'The cat steps over the kerb into the dark, and waits for you.' }, at: 'last_candle', need: { done: ['e_night'] },
    offer: ['Every night at ten she goes out. At five she is back.', 'Nobody knows who she works for. It is rude to ask.', 'Tonight she has looked round twice.'],
    yes: 'Go after her.', no: 'It would be rude.',
    steps: [
      { do: 'follow', at: 'pandemonium', label: 'Keep up with the cat: {n} of {of}', signs: [['p_chalice', 'A saucer of cream. On the rim, in gold: Her Excellency.'], ['p_throne', 'She is in the Duke of Spite\'s chair. He stands. He has asked twice.'], ['v_ink_cot', 'A cell. Somebody has moved over in his bed, to make room.'], ['t_rubble_b', 'A hole in the floor, no bigger than a plate. She sits down.']] },
      { do: 'hold', who: 'the_cat', at: 'pandemonium', where: 'far', sec: 40, label: 'Let nobody disturb her', lines: [['it', 'She looks into it the way they look at a mouse hole.'], ['it', 'It knocks. Whole rows of demons fear that. She puts a paw on it.'], ['it', 'It stops. She washes the paw.']] } ],
    end: [['mother_tallis', 'Out all night again. That cat has never done a stroke of work.']],
    pay: { gold: 1, xp: 1, thing: { name: 'One Whisker', slot: 'ring', text: 'It was lying by the hole. Whichever way you put it down, it turns round and points there.' } },
    hour: 'Ten until five. Nobody has asked her, and she has not said.', who: 'the_cat', after: [['it', 'She is asleep in the soup plate. It is the middle of the day.']], book: 'There is a hole in the floor of Pandemonium that nobody knew about. It has been seen to, every night, for some time.' },

  // An old man buys his life by the day, pays with things he will not miss, and is afraid of having sold what his daughter looks like.  Leaves: one has to put the thing down for a moment.  A tragedy in small change.
  // The third answer is no way out: it buys one evening, and one pays in his coin, with a day one has had, and with what one learnt on it (hardly any experience is paid). Somebody has bought that day, and is met at the Blood Tide.
  // True: he sold it long ago; she is the smith, stands next to him, and brings his supper.  Believed: she is a little girl with red hair, on her way.
  { id: 'e_slips', name: 'One More Day', by: 'linus_dunt', at: 'last_candle', need: { lvl: 81 },
    offer: ['Have you a pencil? My daughter is coming to fetch me. Write this down.', 'Small. Red hair. A gap in her teeth that she can whistle through.', 'I buy my life one more day at a time. I pay with memories.', 'But I may have sold the wrong one. Read the slips for me?'],
    yes: 'I will read the slips.', no: 'Keep your slips.',
    steps: [
      { do: 'find', what: 'v_barr_letters', where: 'here', as: 'read', n: 3, label: 'Go through the slips: {n} of {of}', lines: ['One day. Paid with: how to whistle.', 'One day. Paid with: the colour of our front door.', 'One day. Paid with: what she looks like now.'] },
      { do: 'listen', who: ['linus_dunt', 'hester_dunt'], label: 'Look for a gap in somebody\'s teeth', lines: [['linus_dunt', 'You, the big one. Have you seen my daughter?'], ['hester_dunt', 'She is on her way.'], ['linus_dunt', 'You have a gap in your teeth.'], ['hester_dunt', 'Yes.'], ['linus_dunt', 'She will like you.']] },
      { do: 'choose', title: 'They are at the kerb with the pen', lines: [['hester_dunt', 'Tonight he is selling my name. You say. I cannot.']], opts: [
        { name: 'Let him have the day', line: 'He will wake tomorrow, and not know what she is called.', usual: true },
        { name: 'Let him keep the name', line: 'He will have it all night. There will be no morning.', flag: 'dunt_kept_her_name', end: [['hester_dunt', 'About four he looked up. He said: Hester, you have gone grey.'], ['hester_dunt', 'I said that I had been here a while.']], hour: 'Any night. I am not expecting anybody.', book: 'Hester Dunt has put the slips in the wax. She hammers in the evenings now.' },
        { name: 'Sell them a day of yours', line: 'It will be one that you have had. They choose. Tomorrow they come again.', flag: 'hero_sold_a_day', pay: { gold: 1, xp: .1, thing: { name: 'A Day, Second-Hand', slot: 'amulet', text: 'It was yours. He has used all of it but the evening, and sends that back with his thanks.' } }, say: [['it', 'One day. Paid with: a Tuesday. You do not know which.']], end: [['hester_dunt', 'He said Hester at breakfast. Then he asked who that was.'], ['hester_dunt', 'They were back at supper, with the pen. You were not here.']], hour: 'Not evenings. Evenings they come with the pen.', book: 'You are a day short. It was a Tuesday, by the look of it. It bought Old Dunt his daughter\'s name until supper.' } ] } ],
    end: ['A big woman brings my soup. She is very kind.', 'She reminds me of nobody.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Day, Unused', slot: 'amulet', text: 'Stamped, and paid for. She had bought it for him herself. She will not say with what.' } },
    hour: 'Not evenings. Evenings he asks for me.', who: 'hester_dunt', after: [['hester_dunt', 'What. No. It is only the cold.']], book: 'Old Dunt had his day, and the day after that. His daughter is still on her way.' },

  // ==================================================================== who has come up out of it: these three can be walked today

  // Malakor has carried a receipt for three hundred years and would like it cashed; he cannot read the hand.  Leaves: a small dry laugh that stays in the throat.  The first of Malakor's three.
  // True: it is for a supper.  Believed, by him most of all: it is for a soul, and he has borrowed on it; so whoever presents it is the one from whom they collect, and he knows it. (He says in the Hollow: I had a soul. I keep the receipt. After this he says it otherwise.)
  { id: 'e_receipt', name: 'Received With Thanks', by: 'npc_infernal', at: 'altar_beneath', need: { lvl: 9 },
    offer: ['This is a receipt for one soul. I should like to cash it.', 'I have carried it three hundred years. I cannot read the hand.', 'That altar pays out. It will not serve my sort. I have asked.', 'Take it in, and read it aloud. Mind the interest.'],
    yes: 'I will present it.', no: 'Keep your receipt.',
    steps: [
      { do: 'find', what: 'v_altar_box', where: 'way', as: 'lay', label: 'Find where they pay out', lines: ['A slot, worn smooth. Everything has gone in. Nothing has come out.'] },
      { do: 'guardian', label: 'They have come to collect', on: [['it', 'Something behind the wall begins to count.'], ['it', 'You have presented it. It is you who owes it now.']], then: [['it', 'There is nothing behind it. It only ever took.']] },
      { do: 'letter', label: 'Read the receipt aloud', hand: 'shaky', from: 'Annis Thorne', text: 'Owed, to the tall gentleman who held the lamp: one supper. He would not stop for it. I said that it would keep. Annis Thorne, Low Byre. Written with the left. The right is still in the cow.' } ],
    end: [['hero', 'It is for a supper.'], 'A supper.', 'I have borrowed four hundred on that. They were going to collect from you.', 'It will be cold by now.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers, on Credit', slot: 'legs', text: 'Bought against one soul, as good as paid. All things considered, he says, you had better have them.' } },
    hour: 'After dusk. I am told that I am good for the light.', after: ['I had a supper once. I keep the receipt.'], book: 'Malakor has asked Perrin the tailor what one wears to a supper. He has not said whose.' },

  // A demon with a clipboard has come up to object to the word Infernal, and would rather not go in.  Leaves: one laughs, and then hears oneself laughing.  A satire, served cold.
  // True: men built this by themselves, and paid for it in money.  Believed: Hell stands behind it, and has only mislaid the papers. (Remembered in Hell: e_count.)
  { id: 'e_licence', name: 'Not One of Ours', by: 'ephraim_loomis', at: 'infernal_forge', need: { lvl: 40 }, flag: 'not_one_of_ours',
    offer: ['It says Infernal. On the sign. Who gave them leave to write that?', 'I am from Hell. We work by hand. One sinner, one devil, one fork.', 'I am to inspect this. I would rather not go in alone.'],
    yes: 'I will look for you.', no: 'It is only a sign.',
    steps: [
      { do: 'find', what: 'p_lectern', n: 3, where: 'way', as: 'read', label: 'Find who asked for it: {n} of {of}', lines: ['Manacles, four hundred pairs. For a town council. Paid in advance.', 'A gate that opens one way. For a hospital.', 'Nails, seven thousand. With thanks, from a church.'] },
      { do: 'lead', who: 'ephraim_loomis', where: 'way', to: 'end', label: 'Take the inspector through it', lines: { up: 'I shall need to hold on to your sleeve. For the form.', on: ['Who passed this? There is no guard on that. I could lose a hand!', 'Nothing in here is done by hand. Not one thing.'], fear: 'Is that one of ours? It is not one of ours.', out: 'I have run out of boxes to tick. Hold my hat.' }, then: [['hero', 'Nobody runs it. It was only ever ordered.']] } ],
    end: ['And the contract? Somebody will have signed, with something of their own.', ['hero', 'There are only bills.'], 'You mean that nobody forced them. They simply sent in the order.', 'I shall write: not one of ours. I shall underline it.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'One of Seven Thousand', slot: 'ring', text: 'A church nail, bent round a finger. He would not take it down with him. He said that it would upset people.' } },
    hour: 'Nine to five. From below, if it is all the same to you.', after: ['I keep reading it through. It does not get better.'], book: 'The sign still says Infernal. Under it, in a very neat hand, stands: no connection.' },

  // A man who is always right runs from a small old woman who never stops.  Leaves: one thinks of the last time one was told to dress warmly.  A chase, and then a lullaby; or no end to the chase. (Closed to jokes from the moment she sees him.)
  // True: he told his mother that she would be the death of him, as everybody does, and then asked to be right for ever; she only wants to put a scarf on him, and knows what it will do.  Believed: something dreadful is after him.
  { id: 'e_scarf', name: 'The Death of Me', by: 'ned_purslow', at: 'frozen_ossuary', need: { lvl: 40 },
    offer: ['Has she been by? Small. Walks slowly. Never stops.', 'I went through Hell to lose her. She asked the way.', 'She will be the death of me. I said so. I am always right.', 'Slow her down for me. I only want to sit down.'],
    yes: 'I will slow her down.', no: 'Then keep running.',
    steps: [
      { do: 'follow', label: 'See what is behind him: {n} of {of}', signs: [['p_snow_a', 'Small footprints. Beside every one, the point of a stick.'], ['v_campfire', 'A fire for one. It has been put out properly, and swept.'], ['v_satchel', 'A crust in paper. It says: for Lem, if he stops.']] },
      { do: 'meet', who: 'goody_purslow', where: 'way', label: 'Slow her down', lines: ['You will have seen my Lem. He goes out with nothing round his neck.', ['hero', 'He says that you are the death of him.'], 'He said it at breakfast. Then he wrote away, to be always right.', 'So the scarf will kill him. I know, dear. But he is so tired.'] },
      { do: 'choose', title: 'She holds out her arm', lines: [], opts: [
        { name: 'Give her your arm', line: 'She will get there. He will be warm, and that will be the end of him.', usual: true, flag: 'ned_is_warm', steps: [
          { do: 'lead', who: 'goody_purslow', to: 'gate', label: 'Take her to him', lines: { up: 'The other arm has the scarf, dear.', on: ['A nice red man tried to eat me. I wiped his mouth for him.'], fear: 'Do not mind me. Is he wearing his vest?', out: 'There he is. Sitting in the snow, the silly boy.' }, then: [['goody_purslow', 'Stand still. There. Now you are warm.'], ['ned_purslow', 'You were right, Mother.']] } ] },
        { name: 'Show her the long way round', line: 'He gets another winter of running. She will not complain.', flag: 'ned_runs', who: 'ned_purslow', say: [['goody_purslow', 'That way? Thank you, dear. Such a nice face. You are lying, of course.']], end: [['ned_purslow', 'Has she been by? You look as if she has been by.']], hour: 'I cannot stop. Has she been by?', book: 'Lemuel Purslow is still running. Somewhere behind him a small stick goes into the snow.' } ] } ],
    end: [['goody_purslow', 'He is asleep. I have not the heart to wake him.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Other Scarf', slot: 'amulet', text: 'She had knitted two, in case he lost the first. He had never stood still for either.' } },
    hour: 'Any night, dear. I do not mind how long a thing takes.', who: 'goody_purslow', after: [['goody_purslow', 'Sh. Quiet, now.']], book: 'Lemuel Purslow sits at the gate in a scarf. She will not have him put in the ground until it is warmer.' },

  // ==================================================================== along the road down

  // On a table at the edge of Hell stands a bell for visitors, and nobody has ever rung it.  Leaves: one thinks of somebody whom one has not been to see.  A chamber piece for two chairs, with a baron thrown out of it first. (Closed to jokes from Mabel's chair on.)
  // True: the one who has waited longest for a visitor is the attendant.  Believed: he waits on behalf of the damned.
  { id: 'e_visit', name: 'Visiting Hours', by: { thing: 'l_ninth_bell', where: 'gate', line: 'A small bell on a table, and a card: visitors, please ring.' }, at: 'wound_edge', need: { lvl: 77 },
    offer: ['There is dust on the bell, and a fresh flower beside it.', 'The flower is made of skin. Somebody has taken trouble over it.', 'On the card, smaller: from two to three, once in a hundred years.'],
    yes: 'Ring.', no: 'I know nobody here.',
    steps: [
      { do: 'slay', foe: 'grave_lord', name: 'The Late Baron of Ull', title: 'With All His Names', with: 'tomb_shield:3', trait: 'choir', rise: 'I hanged half of Ull! The other half will have come to visit.', fall: 'For whom, then? The cook? I ate that woman\'s soup!', where: 'way', label: 'Somebody has pushed to the front', on: [['osbert_dole', 'A visitor! For whom? No, never mind. It need not be anybody you know.']], then: [['osbert_dole', 'He will open beautifully. I had a tax man once. What a bloom.']] },
      { do: 'stay', who: 'mabel_sark', where: 'side', sec: 15, label: 'Sit with Mabel Sark until three', lines: ['You are not my daughter.', ['hero', 'No.'], 'She will not come. I poisoned people. It was in the soup. Sit down.', 'What is the weather doing?'],
        then: [['it', 'He puts one chair away. He dusts the other, and stands beside it.']] },
      { do: 'find', what: 'l_ninth_bell', as: 'ring', where: 'here', label: 'Ring the bell again', lines: ['He comes running, with his book open.'], then: [['osbert_dole', 'For whom?'], ['hero', 'For you.']] },
      { do: 'hold', who: 'osbert_dole', where: 'here', sec: 40, label: 'Four minutes to three', lines: [['it', 'He sits down very straight, with his hands on his knees.'], ['osbert_dole', 'And what is the weather doing?'], ['it', 'Somewhere it strikes three. He stays a moment longer.']] } ],
    end: [['osbert_dole', 'Thank you for coming.'], ['osbert_dole', 'I had to put down what you are to me. I have put: punctual.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Visitor, Number One', slot: 'amulet', text: 'There are ten thousand on the roll. He tore it off along the line, and then he had to sit down.' } },
    hour: 'From two to three. The rest of the time I do the flowers.', who: 'osbert_dole', after: [['osbert_dole', 'They have all washed. I have told them that it is a while yet.']], book: 'The next visiting hour is in a hundred years, less a little. The second chair has been dusted.' },

  // A valet was to call his master for the war, and has let him sleep.  Leaves: one would like to shake his hand, very quietly.  A comedy of service about the bravest thing anybody down here ever did.
  // True: he had counted who would die of it, and fetched a blanket.  Believed: a servant has overslept, and is afraid. (The lair: Kragmaul the Hellforged of src/data/legacy.js, in bed. The hill is him. If a builder gives the lair another name, change it here.)
  { id: 'e_seven', name: 'Called at Seven', by: 'tobit_pomfret', at: 'infernal_plain', need: { lvl: 79 },
    offer: ['Quietly. He asked to be called at seven, for the war.', 'That was some time ago. He was sleeping so nicely.', 'I retire at the end of the month. The new man is punctual.', 'Would you look in on him first? With something sharp?'],
    yes: 'I will look in.', no: 'Let him sleep.',
    steps: [
      { do: 'carry', what: 'p_chalice', name: 'Breakfast, on a tray', rule: 'asleep', label: 'Take his breakfast in without a sound', lines: { up: [['it', 'One egg, one heart. Do not let the spoon rattle.'], ['tobit_pomfret', 'He ate his last three valets. I am told that I am too dry.']], hurt: 'Something as long as a street turns over.', out: 'He has blankets up to the chin. There is one for every winter.' } },
      { do: 'lair', lair: 'kragmaul', label: 'Wake him', then: [['it', 'He asks what time it is. You tell him.']] } ],
    end: [['hero', 'You never called him.'], 'He was to lead half of Hell\'s army. I did the sum, one evening.', 'Two hundred thousand dead. So I fetched him a blanket.', 'I have never been late with anything else.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'The Last of the Blankets', slot: 'shoulders', text: 'It is never cold down there. He brought one every winter all the same, to be on the safe side.' } },
    hour: 'Before seven. After seven I should only listen for him.', after: ['It is ten past. Listen. Nothing at all.'], book: 'Tobit Pomfret has retired. He wakes at seven every morning, and lies there, and does nothing about it.' },

  // A plumber who came for a morning taps good evening on a pipe, and somebody taps back.  Leaves: one wishes one had not been so quick.  A love story, and you are what happens to it.
  // True: it is the lady of the house, dry as paper in a dry bath, and the only way to her leads through you.  Believed: some poor prisoner at the other end.
  { id: 'e_tap', name: 'Somebody Taps Back', by: 'walt_bibb', at: 'halls_of_blood', need: { lvl: 80 },
    offer: ['Hear that? Two short. That is good evening. I always tap back.', 'I came about a drip. It was only going to take a morning.', 'It is a big house. Whoever it is has never missed an evening.', 'I would like to know who. You could follow the pipe.'],
    yes: 'I will follow the pipe.', no: 'Tap again.',
    steps: [
      { do: 'follow', label: 'Follow the pipe: {n} of {of}', signs: [['t_font', 'Behind a basin. The pipe is warm here, and has a pulse.'], ['v_altar_ampoules', 'Bottles in a row, all full. Each has a first name on it.'], ['p_font', 'A silver bath, quite dry. The rim is chipped, always in one place.']] },
      { do: 'guardian', label: 'Ask the lady of the house', then: [['it', 'On her right hand is a ring, worn flat on one side.'], ['it', 'Behind you the pipe taps. Two short.']] },
      { do: 'order', things: ['v_bell_post_stub', 'v_bell_post_pier', 'v_bell_post_flue'], label: 'Answer him: {n} of {of}', rhyme: 'The short one, the thick one, then the long one. That is good night.' } ],
    end: ['There. That was good night. Did you see who it is?', ['hero', 'A lady.'], 'I thought as much. A heavy hand, tonight. She will be tired.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Two Short, One Long', slot: 'ring', text: 'A lady\'s ring, worn flat on one side with saying good evening.' } },
    hour: 'Any morning. My evenings are taken.', after: ['Nothing this week. She will be away. The gentry do go away.'], book: 'Walt Bibb has found the drip, and stopped it. He has left the one pipe as it is, in case.' },

  // Nobody sent her, and the sum is out by one: an inspector looks for the one who seems comfortable.  Leaves: one is glad, and a little afraid of being so glad.  A comedy of arithmetic with somebody screaming behind the door, second part of e_licence.
  // True: the number has to be right, not the names; so somebody else may go in her place.  Believed: she must be found and thrown out.
  { id: 'e_count', name: 'One Too Many', by: 'ephraim_loomis', at: 'pandemonium', need: { done: ['e_licence'] },
    offer: ['Eleven thousand and six. There should be eleven thousand and five.', 'Somebody is in here whom nobody sent. The sum must come out.', 'Look for the one who seems comfortable.'],
    yes: 'I will look.', no: 'Count again.',
    steps: [
      { do: 'listen', who: ['barnaby_fitch', 'joan_askew'], where: 'side', label: 'Find the one who seems comfortable', on: [['clegg_ruddle', 'Comfortable? In my queue? Shut up in there, I am talking!']], lines: [['barnaby_fitch', 'Wednesdays I am boiled. I scream until the throat goes. And you?'], ['joan_askew', 'Nothing. I get into the queue behind you.'], ['barnaby_fitch', 'Then go home, woman.'], ['joan_askew', 'I had a home. Here nobody hits you without an appointment.']],
        then: [['ephraim_loomis', 'So one must go. The sheet does not say which.'], ['joan_askew', 'Send Fitch. He is the only one here who is sorry.']] },
      { do: 'slay', foe: 'ember_stoker', name: 'Whoever Boils Fitch', title: 'Wednesdays', trait: 'debt', size: 1.3, where: 'way', label: 'Somebody has him down for Wednesday', rise: 'Wednesdays are mine! Put him back in the pot!', fall: 'Who will see to the water?' },
      { do: 'lead', who: 'barnaby_fitch', where: 'way', to: 'end', label: 'Take Barnaby Fitch to the way out', lines: { up: 'Not me, sir. I am the one who locked the inn.', on: ['So that nobody left without paying. Then there was the fire.'], fear: 'They let me choose the herbs. They are not monsters.', out: 'Is that the door? It is not even locked.' } } ],
    end: ['Eleven thousand and five. It comes out.', 'I had to put something down for her Wednesdays. I have put tea.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Shoes for Going Home', slot: 'boots', text: 'They keep one pair at the gate, for whoever is let out. They had never been worn.' } },
    hour: 'After closing. I go round and see that the doors are open.', who: 'barnaby_fitch', after: ['It still comes out. I check it for the pleasure.'], book: 'Barnaby Fitch has built an inn. It has fourteen doors and no locks, and people keep leaving without paying.' },

  // A young clerk is in love with a handwriting, and today she has arrived.  Leaves: cold hands.  A love letter that turns out to be a bill.
  // True: she wrote other people's letters for a penny a page, and never asked what became of them; the shelf is what became of them.  Believed: a shy boy wants to be introduced. (Jem Hollis and his answer are ours; the thirteen letters of STORY.md stay where they are.)
  { id: 'e_hand', name: 'A Good Clear Hand', by: 'lambert_inkpen', at: 'contract_archive', need: { lvl: 83 },
    offer: ['Look at this g. Look at its tail. Is that not a kind hand?', 'Twelve hundred deeds are in it. I have wanted so long to meet her.', 'Four of these papers have run away. They do, if nobody reads them.', 'And she came in this week. Would you bring her? I do not dare.'],
    yes: 'I will fetch them, and her.', no: 'Write to her.',
    steps: [
      { do: 'take', what: 'a deed in her hand', n: 4, label: 'Catch the deeds that got away: {n} of {of}' },
      { do: 'lead', who: 'adela_winslade', where: 'way', to: 'gate', label: 'Bring Miss Winslade to her shelf', lines: { up: 'There is some mistake. I only wrote letters for people.', on: ['A penny a page. If they were crying, nothing.'], fear: 'I know that paper. I bought it by the ream.', out: 'That is my writing.' } },
      { do: 'letter', label: 'Read the one on top', hand: 'neat', from: 'Jem Hollis, his mark', text: 'To the Lord at the Top. Written for Jem Hollis, who has not his letters. Sir. The cow is dead and the rent falls due at Lady Day. I am told that one has only to ask. I will give whatever people give. Only let us keep a roof over us, me and mine. He makes his mark here: X.', back: 'With pleasure. You will never leave that roof again. V.' },
      { do: 'stay', who: 'adela_winslade', sec: 15, label: 'She has asked for a chair', lines: [['adela_winslade', 'I read it back to him. He said that it sounded lovely.'], ['adela_winslade', 'How many did you say?'], ['lambert_inkpen', 'Twelve hundred! Shall I fetch the rest?']] } ],
    end: ['She has asked for all of them, and a pen.', 'She writes under every one: I did not know.', 'Look at that k, though.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Penny a Page', slot: 'ring', text: 'She wants to give it back to Jem Hollis, and cannot find him. There are eleven hundred and ninety-nine more.' } },
    hour: 'When I have finished these.', who: 'adela_winslade', after: ['She does not look up. I have moved the lamp nearer.'], book: 'Miss Winslade has got as far as H. Mr Inkpen cuts her pens. He has never been so happy.' },

  // A woman whose house is falling would like to unpack the good china, but not if they are to land.  Leaves: one goes and takes out the good plates.  A comedy of manners in mid-air, and it lands.
  // True: there is a bottom, it is near, and it is covered with other people's broken chairs. Whoever is told the truth calls the street together, and they step across on to the stair, holding hands. Whoever is told a kind lie has a lovely tea.  Believed: she asks out of nerves, and either answer would do.
  { id: 'e_china', name: 'The Good China', by: { thing: 't_crate', where: 'gate', line: 'A crate has come down beside you, quite gently. It says: good china.' }, at: 'abyssal_chasm', need: { lvl: 84 },
    offer: [['orpah_lunn', 'That is ours! Do not get up. We are only falling.'], ['orpah_lunn', 'It is all still in boxes. We keep thinking, any minute now.'], ['orpah_lunn', 'I should so like it on the table. But not if we land.'], ['orpah_lunn', 'You are going down. Would you see whether there is a bottom?']],
    yes: 'I will see.', no: 'Leave it in the box.',
    steps: [
      { do: 'carry', what: 'p_chalice', name: 'One cup', rule: 'whole', where: 'gate', to: 'end', label: 'Take one cup down as far as it goes', lines: { up: 'A white cup with a blue rim. Nobody has ever drunk from it.', hurt: 'It has a chip now. It could be anybody\'s.', out: 'There is a bottom. It is covered with other people\'s broken chairs.' } },
      { do: 'choose', title: 'Her window is level with you again', lines: [['orpah_lunn', 'Well? Is there a bottom? Do I unpack?']], opts: [
        { name: 'There is, and it is near', line: 'She will know exactly how long she has.', usual: true, flag: 'street_was_told', say: [['orpah_lunn', 'Oh. Then it had better be tonight. Harold! Ask the whole street!']] },
        { name: 'There is no bottom', line: 'She will have it on the table, and be happy, until the end.', say: [['orpah_lunn', 'Then we live here. Harold! Fetch the big box!']], end: [['orpah_lunn', 'All out on the table, and not one cracked. Do look in again.'], ['it', 'A long way down there is a crash. It goes on for some time.']], hour: 'Whenever you are passing. We always are.', book: 'There is a blue rim here and there among the chairs at the bottom. It was a service for twelve.' } ] },
      { do: 'stay', who: 'orpah_lunn', sec: 14, label: 'Stay for a cup', lines: [['orpah_lunn', 'Something hit the roof at six. A duke, I think. He cracked.'], ['orpah_lunn', 'No milk, I am afraid. And do not use the privy. It comes back.'], ['orpah_lunn', 'Sugar? It is on the ceiling. So is Harold. He would lean back.']] } ],
    end: [['orpah_lunn', 'They all came. We held hands, and stepped across to your stair.'], ['orpah_lunn', 'Seven houses, down there. You could hear every one. I saved the cups.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Cup Without the Saucer', slot: 'amulet', text: 'Blue rim, one chip. It had been packed so well that nobody had ever drunk out of it.' } },
    hour: 'Whenever you are passing. We have stopped.', who: 'orpah_lunn', after: [['orpah_lunn', 'It does not move, your stair. I cannot sleep a wink.']], book: 'Seven houses\' worth of people live on the stair in the Abyss, with the good china. None of them will sit near the edge.' },

  // A washerwoman of the Host has one sheet that has to be white, and in Hell everything comes out pink.  Leaves: one looks at every shut door for a while.  A war story with a clothes line.
  // True: those who hammer at the lid want to surrender, and nobody up here counts a pink flag.  Believed: a mother of soldiers fusses over linen.
  { id: 'e_sheet', name: 'It Has to Be White', by: 'ursel_lye', at: 'hell_siege', need: { lvl: 86 },
    offer: ['Pink. Look at it. There is a duke in the water again.', 'I have worn out three tubs on this sheet. It has to be white.', 'There is rain up there. I can smell it. I may not go up.', 'Hold it out in the wet for me? And do not let it drag.'],
    yes: 'I will take it up.', no: 'Pink will do.',
    steps: [
      { do: 'carry', what: 'v_veil', name: 'One sheet', rule: 'whole', label: 'Carry the sheet up to the rain', lines: { up: 'It is ironed. Nothing else down here is ironed.', hurt: 'A spot. It will have to hang the longer.', out: 'Rain. It runs off red, and then pink.' } },
      { do: 'hold', what: 'v_veil', sec: 45, label: 'Hold it out until it is clean', lines: ['Below, they hammer at the lid.', 'The hammering is slower. They can see it from down there.', 'It runs off clear. The hammering has stopped.'] },
      { do: 'choose', title: 'Six hundred faces, looking up', lines: ['They want to surrender. You need a white flag for that.', 'You kept shutting the lid on them. So. Is it white?'], opts: [
        { name: 'It is white', line: 'They come up, all six hundred. You have only their word.', usual: true, flag: 'ninth_company_up', say: ['Cold water. I always said cold water.'] },
        { name: 'It is pink', line: 'The lid stays shut. She will go on washing.', flag: 'ninth_company_washes', say: ['Is it? Yes. In this light.'], end: ['Never mind. I shall try it with vinegar.'], book: 'At four the hammering began again. There is a sheet on her line. Some would call it white.' } ] } ],
    end: ['They sit in the grass, in rows. Nobody has told them what comes next.', 'A farmer has been by. He asks whether they can do fences.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Something White', slot: 'chest', text: 'A shirt, cut from the corner that came clean first. Where it has been mended, the thread is red.' } },
    hour: 'Saturdays. Monday is the whites.', after: ['It is all in the rinsing.'], book: 'The Ninth Company mends fences. They ask of every post whether it is straight, and wait to be told.' },
];
