// Castle Velscour and the Eternal Breach: twenty-two quests. Seven in the town of the Ashwardens, eight further up the house, seven at Tessariel's Keep and in the Breach, when the story is over. How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md. The places: docs/briefs/castle_cards.md, docs/briefs/breach_cards.md.
// THE CASTLE: everybody in it works for somebody they have never seen angry and are terrified of. The hero is expected, and is to arrive in good health; so people are kind, and the higher up, the kinder. Nobody here says why, because nobody here knows.
// THE KEEP: people who once wanted something of the hero, and now have the night shift. A watch by turns, supper, and rows about the lamp. Nobody there explains it either. They only do it.
// THE RULE OF THE TOWN (sit still) is seen from inside (k_sit), by one who got stuck in it (k_eleventh), by one who can no longer bear it (k_string), and by two who have found a better one (k_shod).
//
// WHO COMES BACK. Isel Dunn: k_sit > k_boots (somebody else tells it) > k_shod; after that she stands on the last stair.   Corm Rood and Brede Comfrey: k_posy > k_kind, and one likes them both to the end.   Mag Fennick: k_down > k_steward, and she is on her way up in k_lamp.   Cob Nebb, who has never hit anything: k_miss > k_lamp.
// HANDED ON from other books. Phobos (c_pit): Mag and Hollin came up here after their gaoler, and sit in a cell with the door open so that somebody is in when he is brought; with the flag pit_three Garrick Pell stands at the Oubliettes with his blankets. Sand (s_directly_3): with directly_knew, Directly sits in the waiting room below the throne. He is not told anything, and he does not ask. Whoever writes the last chapter may have him.
// FLAGS for others. mag_home: she sits in her husband's boat, and later has a room at the Keep.   cob_misses: the archers of the Lower Ward still have orders not to hit the hero.   first_boot: the hero crosses the ledge with one foot bare.   halla_voice: on Sundays somebody sings in the Hollow who is not there and cannot sing.   brede_writes or brede_sews: whether those who come after the hero are met with a cup or with a sword.   hamm_rests or hamm_knows: whether the bellows stand still at noon.   isel_up: she no longer sits.   goat_in_the_middle.   steward_in or steward_out: he has the nights in the Keep, or trims the lamp at its gate.   godwin_watch: he stands at suppertime, every day.
// REFUSED, so that nobody writes them again: a sentry who has to go round the corner and does come back (d_quarter has it) · a mirror that is a day ahead · a guest at dinner who turns out to be dessert · a debtor who has long since been paid · the cook who poisons the wrong plate · a ghost at the Keep who does not know that it is over.
// FOR THE BUILDER. The Steward has no body yet (thin, black, gloved, a face one forgets while looking at it). Isel Dunn has one bare foot until k_shod. `lair` in k_supper names an area, the Elder Dragons, as one fetches a single egg there; if the lairs get names of their own, any big nest of theirs will do.

export const PEOPLE = {
  // ---- the Ashwardens. They sit in ash to the knee, and move when nobody looks.
  isel_dunn: { name: 'Isel Dunn', job: 'Tells people to get up', k: 'guard', model: 'folk_brina', act: ['sit', 'talk'], look: 'woman of sixty, lean, grey to the eyelashes with ash, a soldier\'s coat, one good boot and one bare foot; the only one here who looks people in the face',
    say: ['Sit, or go. It is the ones in between that it sees.', 'That is Magnus. That is Lew. That is a shelf.'] },
  rufus_hart: { name: 'Rufus Hart', job: 'Going on in the morning', k: 'knight', model: 'folk_hale', act: ['sit'], look: 'man of thirty in armour that was red, gloves off, hands held out to the fire; ash on his shoulders, on his lashes, and on his open eyes',
    say: ['I am going on in the morning.', 'Is there soup?'] },
  hew_lovibond: { name: 'Ser Hew Lovibond', job: 'Much missed', k: 'knight', model: 'folk_cassius', act: ['sit'], look: 'handsome man of fifty, laid out on a bier of bones with his hands folded, very pink about the ears for a dead man, crumbs in the beard',
    say: ['Not now. They are looking.', 'Left a bit. You are standing in the warm.'] },
  thea_sorrel: { name: 'Thea Sorrel', job: 'Herbs, mostly against sneezing', k: 'merchant', model: 'folk_hilda', is: 'npc_alchemist', act: ['sit', 'knead'], look: 'woman of forty-five, sleeves tied at the wrist, green fingertips, sits beside the bier and not anywhere else',
    say: ['This is against sneezing. We had a man who ran out of it.', 'Chew this. Without moving your jaw.'] },
  bart_suet: { name: 'Bart Suet', job: 'One pot, never emptied', k: 'merchant', food: true, model: 'folk_quill', act: ['stir'], look: 'long thin man with a ladle on a string round his neck, stirs with the wrist only so that nothing else moves',
    say: ['It is grey because it is honest.', 'I have never emptied the pot. I would not like to meet the bottom.'] },
  brede_comfrey: { name: 'Brede Comfrey', job: 'Brings back what can be', k: 'old', model: 'folk_agatha', is: 'npc_captain', act: ['sit', 'read'], look: 'round woman of sixty with a sewing basket, a pencil behind each ear, spectacles mended with catgut; pats whatever she is looking at',
    say: ['A good clean leg. One hopes that somebody will ask for it.', 'Mind the basket. Some of that is still on loan.'] },
  corm_rood: { name: 'Corm Rood', job: 'Beds and borders', k: 'worker', model: 'folk_tobin', act: ['pick', 'kneel'], look: 'very old man on his knees in raked ash, straw hat, watering can, soil under the nails; knows everybody he is kneeling on',
    say: ['That was a bishop. He does very well with sweet peas.', 'I water at four. The dead do not mind, and the tulips do.'] },
  dray_fennick: { name: 'Dray Fennick', job: 'Ferryman. Up is free.', k: 'old', model: 'folk_ferris', act: ['stand', 'peer2'], look: 'big slow man of seventy, oilskin hat in both hands, a pale ring round one finger where a ring was; always stands so that he can see the pits',
    say: ['Mind the edge. It is mostly what it looks like.', 'I only cross when there is somebody. I look every evening.'] },
  magnus_pace: { name: 'Magnus Pace', job: 'Surveyor. Has measured it.', k: 'worker', model: 'folk_perrin', act: ['sit', 'count'], look: 'neat man of sixty, a folding rule in his sleeve, scissors on a ribbon; everything round him lies square to everything else',
    say: ['Thirty-one paces, wall to wall. It was thirty-two when I was younger.', 'I do not guess. I have seen what comes of it.'] },
  tib_swale: { name: 'Tib Swale', job: 'Two buckets, all day', k: 'worker', model: 'folk_nell', act: ['stand', 'dip'], look: 'wiry girl of twenty with a yoke, wet to the knee, the only one in the room without ash on her; shifts from foot to foot',
    say: ['Cannot stop. If I stop I shall like it.', 'Two buckets. It was three, and then it was stairs.'] },
  lew_tallow: { name: 'Lew Tallow', job: 'Mends lanterns, unlit', k: 'merchant', model: 'folk_tomas', is: 'npc_enchant', act: ['polish'], look: 'boyish man of fifty behind a wall of whole, clean, dark lanterns, a match behind his ear that has been there for years',
    say: ['I mend them. Nobody lights them. It is good to have them whole.', 'A lamp wants to be looked at. That is the whole trouble with lamps.'] },
  // ---- the lower house, where they hate you
  cob_nebb: { name: 'Cob Nebb', job: 'Best shot on the wall', k: 'guard', model: 'folk_gorm', act: ['stand', 'wave'], look: 'big shy man of fifty with an enormous bow, a feather in his cap, beautiful arm guards without a scratch on them, blushes at the neck',
    say: ['Halt. No, carry on. I only like to say it.', 'If you see the sergeant, do not mention the bucket.'] },
  old_tull: { name: 'Old Tull', job: 'Quartermaster, smiling', k: 'old', model: 'folk_dain', act: ['warm', 'count'], look: 'ancient clerk in a cage of empty racks, a smile that has set like plaster, tired eyes above it',
    say: ['Forty years I have smiled at them. Now it will not come off.', 'Four thousand swords, melted down for nails. That is what the book says.'] },
  esk: { name: 'Esk', job: 'Gravedigger of the Crypt', k: 'worker', model: 'folk_ulf', act: ['lift', 'stand'], look: 'square man, clay to the armpits, a long narrow spade for standing graves; the very image of his brother, but tired',
    say: ['They salute when I come by. I wish they would help.', 'My brother digs down in the Marches. He is paid by the hole.'] },
  hollin_sarre: { name: 'Hollin Sarre', job: 'Stays in, in case', k: 'worker', model: 'folk_finn', act: ['warm', 'sit'], look: 'thin man of forty, sits very straight on a plank in a cell with the door wide open, a second bowl set out beside his own',
    say: ['We had a gaoler. He walked out one night, and we are worried.', 'On Mondays I shout through the door for him. I do it badly.'] },
  mag_fennick: { name: 'Old Mag Fennick', job: 'In, with the door open', k: 'old', model: 'folk_bramble', act: ['sit', 'talk'], look: 'small, tough woman of seventy, a spoon worn thin in her belt, one cheek always a little fuller than the other',
    say: ['I leave my door open. I like to hear it creak.', 'It is very big out here. One gets a stiff neck.'] },
  // ---- the middle, where they serve you
  hamm_brisk: { name: 'Hamm Brisk', job: 'The handle of the Great Bellows', k: 'worker', model: 'npc_smith', act: ['lift', 'chop'], look: 'huge, gentle man of fifty, one shoulder twice the other, a tin cup just out of reach of the handle, talks in the time of his arms',
    say: ['In, and out.', 'There were two handles. My brother had the other.'] },
  marrow_gell: { name: 'Marrow Gell', job: 'Cook of the Great Hearth', k: 'worker', food: true, model: 'folk_bess', act: ['stir', 'knead'], look: 'broad woman of fifty-five, scalded forearms, a pastry crimper stuck in her bun, tastes everything and is hurt by most of it',
    say: ['Stand there long enough and somebody will garnish you.', 'Salt? He has all of it upstairs.'] },
  idony_grey: { name: 'Idony Grey', job: 'Sits for the painter', k: 'royal', model: 'folk_ilse', act: ['sit'], look: 'woman of no age in a blue dress of forty years ago, holds her head to the left; her hands lie in her lap as if they were somebody else\'s',
    say: ['He has painted my hands four hundred times. They have never been mine.', 'He says I moved. I was twenty, and then I was not.'] },
  aurel_sparrow: { name: 'Aurel Sparrow', job: 'The Librarian', k: 'old', model: 'folk_zebulon', act: ['read', 'pick'], look: 'small dry man of forty-seven who looks seventy, stands on a book to reach a shelf from which he could simply take it, porridge on one cuff',
    say: ['Softly. Some of them are still being answered.', 'The ones in pencil are the worst. They could not wait for a pen.'] },
  ysenne_marl: { name: 'Ysenne Marl', job: 'Draws the house, every year', k: 'merchant', model: 'folk_ottilie', act: ['read', 'peer'], look: 'woman of forty-four, ink to the wrists, seven compasses on her belt that disagree; takes the third rung of a ladder with a long step and does not notice',
    say: ['I draw this castle every year. It has never once held still.', 'North is up. In here nearly everything is.'] },
  odran_ketch: { name: 'Odran Ketch', job: 'Clocks', k: 'merchant', model: 'npc_gems', act: ['listen', 'fit'], look: 'thin man of sixty, a glass screwed into one eye, four watches in his waistcoat, combs his hair at one minute to the hour',
    say: ['A clock in the chapel strikes a minute after mine. Thirty years!', 'I wrote to her. I said, your clock is slow. She wrote: I know.'] },
  hollis_wren: { name: 'Hollis Wren', job: 'Rings the hours of the chapel', k: 'church', model: 'folk_maeve', act: ['count', 'pray2'], look: 'woman of fifty-five, a habit with the collar undone, rope burns on both palms, holds the bell rope and smiles at the ceiling for one minute an hour',
    say: ['I strike a minute late. He likes to finish.', 'I took my vows before I had asked to whom. One was shy.'] },
  wil_rook: { name: 'Wil Rook', job: 'A third of something', k: 'worker', model: 'folk_rowan', act: ['warm', 'stand'], look: 'lad of nineteen with a ring of neat stitches round his neck and half a coat; scratches himself behind the ear, with some difficulty',
    say: ['Do not say Wil. The hound thinks that it is his name.', 'It is quiet, being one. One has to scratch everything oneself.'] },
  ralph_grist: { name: 'Ralph Grist', job: 'Comes about the mill', k: 'worker', model: 'folk_dain', act: ['argue', 'point'], look: 'miller of sixty, hat in hand, flour that has turned to stone in the folds of his coat; in his pocket a pledge ticket with a very low number',
    say: ['That is my mill on the third shelf. I only wanted rain.', 'I come every year and ask. The dragon is always very civil.'] },
  // ---- the top, where they are anxious about your health
  nessa_thorne: { name: 'Nessa Thorne', job: 'Scout of the spires', k: 'guard', model: 'folk_mira', act: ['peer2', 'point'], look: 'woman of thirty-five, wind-burnt, rope over both shoulders, one foot booted and the other bare, and brown as a root',
    say: ['The wind is always from somewhere. It is the where to that I watch.', 'Below that cloud is another cloud. Below that I have stopped asking.'] },
  florian_hush: { name: 'Florian Hush', job: 'Second viola', k: 'worker', model: 'folk_halric', act: ['sit', 'weave'], look: 'mild man of forty in evening dress that is shiny at the elbows, sits behind a screen with holes at the height of a face, bow in hand, page unturned',
    say: ['We play until the guest is through. Nobody has ever stayed to the end.', 'I am the second viola. It is me you do not hear.', 'We have not practised the last page. It never came up.'] },
  varro_kesh: { name: 'Varro Kesh', job: 'Court physician', k: 'royal', model: 'npc_infernal', act: ['polish', 'talk'], look: 'silver-haired man, warm hands, spotless cuffs, a tray of small glasses; reads people like a bill of fare and is pleased with all of it',
    say: ['You look well. We are all so glad that you look well.', 'A drop of this? It is only so that you arrive.'] },
  the_steward: { name: 'The Steward', job: 'Was not here', k: 'royal', model: 'npc_gamble', act: ['stand'], look: 'thin, black, gloved, somewhere past sixty; a face one forgets while one is looking at it; stands where a door would be',
    say: ['Good evening. I was not here.', 'There is no hurry.'] },
  // ---- Tessariel's Keep: whoever is on
  castellan_elsabet: { name: 'Elsabet of the Ivory Mantle', job: 'Castellan', k: 'royal', model: 'folk_elsabet', is: 'npc_captain', act: ['stand', 'read'], look: 'tall woman of seventy in a mantle that was white, keys, a very sharp pencil, felt slippers so that she can come round corners',
    say: ['What you promise in this hall I write down. Think first.', 'There is one rule here. It is about the lamp.'] },
  millicent_rule: { name: 'Millicent Rule', job: 'Keeps the Chronicle', k: 'old', model: 'folk_hilda', act: ['read', 'count'], look: 'upright woman of sixty-five at a high desk, sleeve guards, three inks, blots a full stop as if it were a wound',
    say: ['Four hundred and six flagstones. People say four hundred.', 'I do not round up. I have buried people who did.'] },
  polly_down: { name: 'Polly Down', job: 'Beds', k: 'worker', model: 'folk_marta', act: ['knead', 'lift'], look: 'sturdy woman of fifty with a stack of sheets up to her chin, goose bites on both hands, plumps whatever stands still',
    say: ['I know who does not sleep. I know it by the pillows.', 'Goose down. They know. That is why they bite.'] },
  gervase_quarrel: { name: 'Gervase Quarrel', job: 'Glazier. Nine windows.', k: 'merchant', model: 'folk_tomas', act: ['polish', 'peer'], look: 'mild, worried man of sixty with putty under his nails, a frame of small panes on his back, looks at people and just past them',
    say: ['Do not lean. That is all I ask of anybody.', 'Glass is only sand being patient. It waits until somebody trips.'] },
  hob_lacey: { name: 'Hob Lacey', job: 'Does the odd numbers', k: 'worker', model: 'folk_finn', act: ['polish', 'warm'], look: 'man of thirty who climbed out of a window at sixteen, wax on both sleeves, a pair of candle scissors on a cord, stands in front of a house that is only a front',
    say: ['Mind the wax.', 'Joss does the even numbers. We do not talk much. We wave.'] },
  humphrey_firkin: { name: 'Humphrey Firkin', job: 'Cellarer. There is no cellar.', k: 'merchant', food: true, model: 'folk_bjorn', act: ['swig', 'stand'], look: 'barrel of a man with a lantern in broad daylight and cobwebs on his hat, stands on a trapdoor with both feet',
    say: ['No cellar. A cupboard, at most.', 'If you hear singing from below, that is the pipes. We have no pipes.'] },
  godwin_spare: { name: 'Ser Godwin Spare', job: 'Not hungry, thank you', k: 'knight', model: 'folk_halvard', act: ['sit', 'listen'], look: 'very tall knight worn down to the frame, a belt with sixteen holes going in, a napkin tucked in and perfectly clean',
    say: ['What was it tonight?', 'Do not tell me about puddings standing up. I like to be sitting.'] },
  maud_grice: { name: 'Maud Grice', job: 'Cooks for forty', k: 'merchant', food: true, model: 'folk_bess', act: ['chop', 'stir'], look: 'small furious woman of sixty on a box behind a stove, a wooden spoon for each hand, a list of names on the wall with a cross behind one',
    say: ['Twenty regulars, and I have a grudge against every one.', 'He said the stew was interesting. I have that written down.'] },
  ezra_cinder: { name: 'Ezra Cinder', job: 'Holds the tongs', k: 'merchant', model: 'npc_infernal', is: 'npc_infernal', act: ['warm', 'peer'], look: 'man of fifty without eyebrows, long iron tongs, a heap of old map sheets, a wet blanket ready over his arm',
    say: ['I only hold the tongs. It is you who want to see it burn.', 'Pick a street. Not that one. Somebody is in that one.'] },
  bram_nail: { name: 'Bram Nail', job: 'Keeps the board', k: 'guard', model: 'folk_ulf', act: ['hammer2', 'read'], look: 'heavy man with nails between his teeth, talks round them, a board behind him with more holes than wood',
    say: ['One nail for each. I have a spare. I do not ask for whom.', 'Take one down, and somebody pins up another. I have never seen who.'] },
  lofty_quint: { name: 'Lofty Quint', job: 'Hangs up the heads', k: 'worker', model: 'folk_dain', act: ['hammer2', 'peer2'], look: 'very short man on a very long ladder, spirit level behind the ear, glass eyes of every size rattling in his apron',
    say: ['Do not look it in the eye. That is the good side.', 'They look smaller up here. That is what the wall is for.'] },
  etta_holm: { name: 'Etta Holm', job: 'Only out for bread', k: 'worker', model: 'folk_ilse', act: ['stand'], look: 'woman of forty in a house coat and outdoor shoes, a string bag with one loaf in it, flour from somebody else\'s shop on her sleeve',
    say: ['I still buy for two. One can always eat the other half.', 'I am only on my way to the baker.'] },
  tolly_holm: { name: 'Tolly Holm', job: 'Is expecting his wife', k: 'worker', model: 'folk_quill', act: ['warm', 'sit'], look: 'man of forty in slippers, grey along one side like paper that has been near a fire; gets up whenever somebody comes in',
    say: ['Take the good chair. She will be back any minute.', 'The kettle has just boiled. It always has.'] },
  // ---- further out
  clemency_heron: { name: 'Clemency Heron', job: 'Engaged, at twelve paces', k: 'royal', model: 'folk_isolde', act: ['wave', 'stand'], look: 'bride of thirty-eight under an umbrella, dress let out twice and taken in once, waves across a crack in the world with a lace glove',
    say: ['My betrothed is in the other half of the chapel, where it rains.', 'At twelve paces he is perfect. I do not want to rush it.'] },
  nettie_crabb: { name: 'Nettie Crabb', job: 'Has a cake in', k: 'worker', model: 'folk_nell', act: ['talk', 'sweep'], look: 'woman of fifty leaning out of an upstairs window, hammer in one hand, flour to the elbows; behind her everything hangs a little to the left',
    say: ['I do not know what they are doing with this street.', 'Next door has gone. They left half the wall, without a word.'] },
};

export const HALTS = {
  lower_ward: [{ who: 'cob_nebb', act: 'stand' }, { who: 'old_tull', act: 'warm' }],
  oubliettes: [{ who: 'esk', act: 'stand' }, { who: 'hollin_sarre', act: 'warm' }, { who: 'garrick_pell', act: 'stand', when: { flag: 'pit_three' } }],
  castle_armoury: [{ who: 'hamm_brisk', act: 'lift' }],
  great_hall: [{ who: 'marrow_gell', act: 'stir' }],
  portrait_gallery: [{ who: 'idony_grey', act: 'sit' }],
  ancient_library: [{ who: 'aurel_sparrow', act: 'read' }, { who: 'odran_ketch', act: 'listen' }],
  castle_menagerie: [{ who: 'wil_rook', act: 'warm' }],
  castle_sanctuaries: [{ who: 'hollis_wren', act: 'count' }],
  treasury_velscour: [{ who: 'ralph_grist', act: 'argue' }],
  ember_storm_spires: [{ who: 'nessa_thorne', act: 'peer2' }],
  throne_antechambers: [{ who: 'florian_hush', act: 'sit' }, { who: 'directly', act: 'sit', when: { flag: 'directly_knew' } }],
  last_stair: [{ who: 'varro_kesh', act: 'polish' }, { who: 'isel_dunn', act: 'stand', when: { done: ['k_shod'] } }],
  veilscar_march: [{ who: 'clemency_heron', act: 'wave' }],
  world_eater: [{ who: 'nettie_crabb', act: 'talk' }],
};

export const QUESTS = [
  // =========================================================================================== the Ashwardens. The rule: sit still.
  // A grey woman tells everybody who comes in to sit down, and gets up for nobody.  Leaves: one stands up, wherever one is reading this.  A comedy of manners that goes cold in the middle of a word.
  // True: she tells people to get up. Nobody told her, thirty years ago, and the man beside her has been warming his hands since the spring.  Believed: it is a town of people having a rest.
  { id: 'k_sit', name: 'Only for a Minute', by: 'isel_dunn', at: 'ashwardens', need: { lvl: 87 },
    offer: ['Sit. You are the only thing in here with a colour.', 'You may introduce yourself afterwards. It is coming down.', 'Between those two. That place is nobody yet.'],
    yes: 'Sit down between them.', no: 'I would rather stand.',
    steps: [
      { do: 'stay', who: 'isel_dunn', sec: 20, label: 'Sit still, and be looked at', lines: [['isel_dunn', 'That is Magnus. That is Lew. And the one over there is the c'], ['it', 'Red light comes down the chimney and goes along the row, face by face.'], ['isel_dunn', 'at. One only sees it when it yawns.'], ['isel_dunn', 'Comfortable?']] },
      { do: 'meet', who: 'rufus_hart', label: 'Say good evening to your neighbour', lines: [['rufus_hart', 'In a minute.'], ['rufus_hart', 'I am only getting warm.'], ['it', 'There is ash on his open eyes.']] } ],
    home: true, end: ['He came in the spring. He was going on in the morning.', 'You. On your feet. That is all I am here for.', 'I sat down to warm one foot. That is thirty winters.', 'Nobody said it to me.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Thirty Winters', slot: 'helm', text: 'Ash, set hard. It does not brush off. At the back, where she cannot see it, somebody has drawn a cat.' } },
    hour: 'All of them. I am sitting here in any case.', after: ['Are you sitting? No. You had the look.'], book: 'Isel Dunn tells everybody who sits down beside her to get up again. She has one bare foot.' },

  // A knight whom the whole town mourns would like to be alive again, without being asked about it.  Leaves: one is happy for two people, and says nothing to either.  A farce with a bier in it.
  // True: he fell asleep, was mourned so nicely that he did not like to interrupt, and has heard since then what a woman says to him every evening.  Believed: he died; and later, that he was too vain to get up.
  { id: 'k_eleventh', name: 'Ser Hew, Much Missed', by: 'hew_lovibond', at: 'ashwardens', need: { lvl: 87, done: ['k_sit'] },
    offer: ['Do not turn round. Admire the bones.', 'Two years ago I nodded off. I woke, and they were saying goodbye.', 'It was so kind that I did not like to interrupt.', 'I have had cramp since last winter. Get me up, somehow.'],
    yes: 'I am admiring the bones.', no: 'I heard nothing.',
    steps: [
      { do: 'listen', who: ['bart_suet', 'thea_sorrel'], label: 'Stand still, and hear what he hears', lines: [['bart_suet', 'I put his soup down, and in the morning it is gone.'], ['thea_sorrel', 'That is the cat, Bart. Go to bed. I will sit with him.'], ['thea_sorrel', 'Good evening, Hew. I would have said yes, you know.'], ['thea_sorrel', 'You never asked.']] },
      { do: 'order', things: ['v_bell_hung', 'p_candle', 'h_cauldron'], label: 'Bring him back, in the right order', on: [['brede_comfrey', 'I bring back what I can. This one I can do sitting down.']], rhyme: 'First the bell, then the light, then the onions. Then everybody gasps.', then: [['it', 'He sits up. Nobody moves a finger. They do it very loudly.']] } ],
    home: true, end: ['She asked me if one hears anything, where I was.', 'I said no. Nothing at all.', ['thea_sorrel', 'He went red when he said it.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Seven Hundred Cold Suppers', slot: 'chest', text: 'He could smell every one of them. The worst was at midwinter, because of the onions.' } },
    hour: 'Whenever you like. I am extremely well rested.', after: ['She passes me the salt without looking. I think she knows.'], book: 'Ser Hew Lovibond has come back from the dead. He heard nothing there, and goes red when it is mentioned.' },

  // The gardener of the dead has one customer up in the castle, and would like to know what sort of a face it has.  Leaves: one checks one's own knees, one's own tea.  A small horror with flowers in it.
  // True: a bunch goes up the day before each of them arrives; there are hooks, and cards, and the next one is about you.  Believed: somebody up there is fond of marigolds. (He never draws the sum. He has dug another bed.)
  { id: 'k_posy', name: 'One Bunch, the Day Before', by: 'corm_rood', at: 'ashwardens', need: { lvl: 96, done: ['k_sit'], felled: ['bone_blood_spires'] },
    offer: ['That is Violet you are standing on. The ones on top are marigolds.', 'I have one customer. Never seen the face. Pays on the nail.', 'One likes to know who one is growing for.', 'They have sent down for a bunch. Would you take it up, and look?'],
    yes: 'I will take them up.', no: 'I am not a flower cart.',
    steps: [
      { do: 'carry', what: 'p_flowers', name: 'a bunch of marigolds', rule: 'whole', at: 'throne_antechambers', to: 'end', label: 'Take the marigolds up, heads and all', lines: { up: 'They nod at everybody.', hurt: 'One has lost its head. That is how it is said, with marigolds.', out: 'A small vase is standing ready. The water in it is fresh.' } },
      { do: 'find', what: 'v_ink_shelf', as: 'open', where: 'end', label: 'Look for whoever ordered them', lines: ['A cupboard. Nineteen dried bunches on nineteen hooks, each with a card.'], then: [['it', 'Honey in the tea. Afraid of dogs. Bad left knee. Likes to be asked.'], ['it', 'The twentieth hook is empty. The card is on it already.']] } ],
    home: true, end: ['Well? What sort of a face is it?', ['hero', 'I did not see one. It was very tidy.'], 'I knew it! They polish the coin.', 'Always one bunch. Always the day before one of you goes up.', 'I expect they have a feeling for it.'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Polished Penny', slot: 'ring', text: 'Corm Rood has a jar of them. Somebody up there rubs each one until there is no face left on it.' } },
    hour: 'Between watering and dusk. My people do not need me then.', after: ['Is there something wrong with the marigolds? You look at them so.'], book: 'Corm Rood grows marigolds for somebody tidy. He has dug another bed, to be ready.' },

  // The healer notes down how people like to be treated, for those upstairs, and has never had a stitch to sew since.  Leaves: a cold cup in one's hand. The choice hurts.  A tragedy in very good handwriting.
  // True: whoever is received like that goes all the way up, and nobody comes back; whoever is hurt on the way sometimes turns round.  Believed, by her: she has got better at her trade.
  { id: 'k_kind', name: 'Be Gentle With This One', by: 'brede_comfrey', at: 'ashwardens', need: { lvl: 97, done: ['k_posy'] },
    offer: ['Which knee is it that clicks?', 'Do not mind me. I am only writing you down for upstairs.', 'They like to know how one wants to be treated.', 'Somebody has to take the card to the physician. You are going that way.'],
    yes: 'I will take my own card.', no: 'Leave my knee out of it.',
    steps: [
      { do: 'give', who: 'varro_kesh', what: 'the card about you', at: 'last_stair', where: 'gate', label: 'Hand in the card about yourself', lines: ['Eats standing up. Does not like to be thanked. Then we shall not.', 'Such a help, your Brede. Nineteen, and not one of them needed a stitch.', 'Do sit down. No? No. Quite right. Not here.'] },
      { do: 'choose', at: 'ashwardens', title: 'Brede holds the pencil', lines: [['hero', 'They are very pleased with you.'], ['brede_comfrey', 'Since I write, nobody comes back to me in pieces.'], ['hero', 'Nobody comes back.'], ['brede_comfrey', 'No.']], opts: [
        { name: 'Put the pencil down', usual: true, flag: 'brede_sews', line: 'Whoever comes next will be hurt, and some of them will turn round.', say: ['Then I shall want more thread.'] },
        { name: 'Go on writing', flag: 'brede_writes', line: 'Whoever comes next will be met with a cup, and go all the way up.', say: ['Then I shall put: tired. They are so good with tired people.'], hour: 'Evenings, when I have finished writing.', book: 'Brede Comfrey writes a clear hand. Nobody has needed a stitch since.' } ] } ],
    end: ['I thought I had got better at it.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Handle With Care', slot: 'amulet', text: 'It is the card about you. On the back two things are crossed out, because they were nobody else\'s business.' } },
    hour: 'Nights. That is when they are brought in.', after: ['Is it the knee? I am only asking.'], book: 'Brede Comfrey has sewn up six since then. Four of them went home.' },

  // A ferryman's wife sits in a cell with the door open, and he would not like to press her.  Leaves: warm hands; one asks somebody something.  A love story between two people who are both too polite.
  // True: she has seen his boat from the slit in the wall every evening, and marked it, and thought that he only came by to look.  Believed: she is a prisoner; or she does not want him.
  // (She and Hollin Sarre came up here from Phobos after their gaoler: c_pit. Who has not read that hears only that somebody ought to be in.)
  { id: 'k_down', name: 'The Way Down', by: 'dray_fennick', at: 'ashwardens', need: { lvl: 88, felled: ['lower_ward'] }, flag: 'mag_home',
    offer: ['Up is free. I never take anything for up.', 'My wife is in the pits. The door has stood open for six years.', 'I would not like to press her.', 'If you are passing, you might mention that there is a boat.'],
    yes: 'I will mention the boat.', no: 'Ask her yourself.',
    steps: [
      { do: 'follow', at: 'oubliettes', label: 'The second pit on the left: {n} of {of}', signs: [['v_ink_tally', 'Strokes on the wall, in fives. Then they stop.'], ['t_hanging_cage', 'The door. A bird has nested in the lock, and brought up four.'], ['t_wall_window', 'New strokes, by the slit. Under each of them is a small boat.']] },
      { do: 'lead', who: 'mag_fennick', at: 'oubliettes', to: 'gate', label: 'Bring Mag Fennick up to the daylight', lines: { up: 'Do not mind how I talk. I have something in my mouth.', on: ['We came after our gaoler. Somebody ought to be in, if he is brought.', 'My man says a thing once. Then he goes and sits in the boat.'], fear: 'That will be the generals. They never got used to the doors.', out: 'There is light on my hands. Look at those. When did that happen?' } } ],
    end: ['She stood there and asked what it costs, down.', 'Nobody has ever asked me that. I said: a ring.', 'She had it in her cheek. Six years, so that nobody should find it.', 'It was warm.'],
    pay: { gold: 1, xp: 2, thing: { name: 'It Was a Spoon', slot: 'ring', text: 'She has opened two doors with it, and only went out by one of them. The bowl is worn to the shape of her thumb.' } },
    hour: 'Dusk, and after. The boat is out then in any case.', after: ['She talks the whole way across. I row slower.'], book: 'There are two in the boat now. One of them rows, and the other says how.' },

  // A surveyor needs nine feet of rope to get out by the chimney, and is told where the last nine went.  Leaves: a lump in the throat, and tidiness.  A tale about arithmetic and good manners.
  // True: he has cut it off himself, two inches at a time, to tie a name to each of the dead; and there will always be one more who wants a label.  Believed: somebody steals his rope.
  { id: 'k_string', name: 'Two Inches a Name', by: 'magnus_pace', at: 'ashwardens', need: { lvl: 88, done: ['k_sit'], felled: ['lower_ward'] },
    offer: ['Nine feet. That is what it is short by. Do not look up.', 'When I came it touched the floor. One could be out by supper.', 'I should like to go home. I have not mentioned it to the others.', 'They have rope at the gatehouse. Nine feet. Not eight and a half.'],
    yes: 'Nine feet of rope.', no: 'Measure it again.',
    steps: [
      { do: 'take', what: 'a length of rope', n: 6, rate: .5, at: 'lower_ward', label: 'Nine feet of rope, in pieces: {n} of {of}', then: [['it', 'They wear it round the middle. Eighteen inches each.']] },
      { do: 'find', what: 'v_oss_tags', n: 3, as: 'read', at: 'ashwardens', label: 'Where the last nine feet went: {n} of {of}', lines: ['A skull on a shelf, and a name tied to it with good string.', 'The next one. The string is rope, unpicked. Two inches of it.', 'There are fifty-four.'] } ],
    home: true, end: ['There. One can take hold of it sitting down.', 'They brought one in last night, by the way. He will want a label.', ['it', 'He takes out his scissors.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Inches of Good String', slot: 'ring', text: 'He had put it by for you, with a label. He has left the label blank, and says that there is no hurry.' } },
    hour: 'Noon. That is the only time one can see the end of it.', after: ['It still reaches. If one stretches.'], book: 'For one evening the rope reached the floor. Magnus Pace has it in his book, with the date.' },

  // Somebody has carried the water for four years because she does not dare to sit down, and Isel, who does not dare to get up, has been brought her other boot.  Leaves: one wants to be of use, a little, and not all day.  The good end of Isel's tale.
  // True: it is quite safe to sit down, as long as somebody is there who will say it.  Believed: one must choose, all one's life, between sitting and running.
  { id: 'k_shod', name: 'Two Buckets', by: 'isel_dunn', at: 'ashwardens', need: { lvl: 95, done: ['k_sit', 'k_boots'] }, flag: 'isel_up',
    offer: ['Tib has carried the water for four years. She does not dare sit down.', 'One of us ought to take a turn. I would. I have one boot.', ['hero', 'I found the other.'], 'That was not kind of you.'],
    yes: 'Put it on. I am coming too.', no: 'I can take it back up.',
    steps: [
      { do: 'carry', what: 'v_barr_bucket', name: 'two buckets of water', rule: 'whole', at: 'lower_ward', to: 'gate', label: 'Fetch the water with Isel', lines: { up: { who: 'isel_dunn', say: 'Walk as if you were carrying somebody who is asleep.' }, hurt: { who: 'isel_dunn', say: 'That was the tea.' }, out: { who: 'isel_dunn', say: 'One can hear one\'s own feet. I had forgotten.' } } },
      { do: 'stay', who: 'tib_swale', at: 'ashwardens', sec: 20, label: 'Let Tib have her minute', lines: [['tib_swale', 'Only for a min'], ['it', 'The red light goes along the row, and finds nobody.'], ['tib_swale', 'ute. Oh, that is nice.']] } ],
    home: true, end: ['I let her have an hour. Then I said it.', 'She called me something, and got up.', 'At noon she says it to me.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Small Stone', slot: 'ring', text: 'It sat in her boot for one afternoon, and has got thirty-nine people across.' } },
    who: 'tib_swale', hour: 'Mornings. Isel has the afternoons.', after: ['Somebody up there told me to take my time. I have.'], book: 'Isel Dunn has two boots, and ash on only one shoulder. Tib Swale sits down every day, for an hour.' },

  // =========================================================================================== up through the house: who sits at the gates, and what lies about
  // An archer has orders to miss the hero, and asks whether he might hit something else, only once, so as not to forget how.  Leaves: a grin, and one would like to buy him a drink.  A farce with a turnip.
  // True: he has never hit anything in his life. Since the order came nobody on the wall does, and it has been his best year.  Believed: a master of his craft is being humiliated.
  // (The order is quite real. Nobody asks who signed it.)
  { id: 'k_miss', name: 'Orders to Miss', by: 'cob_nebb', at: 'lower_ward', need: { lvl: 87 }, flag: 'cob_misses',
    offer: ['Stand still. I have orders to miss you.', 'All of us archers have. It says nothing about axes.', 'I was the best shot on this wall. Now I miss, for wages.', 'Let me hit one thing again. You would only have to hold it up.'],
    yes: 'I will hold it up.', no: 'Shoot at the moon.',
    steps: [
      { do: 'stay', who: 'cob_nebb', where: 'way', sec: 24, label: 'Stand still, with a turnip on your head', lines: [['cob_nebb', 'Chin up. My wife used to do this for me. Once.'], ['it', 'An arrow goes into the gate, four yards to the left.'], ['cob_nebb', 'That was the wind.'], ['it', 'Somewhere in the yard a bucket falls over.'], ['hero', 'Was that the wind as well?']] },
      { do: 'follow', label: 'Fetch his arrows back: {n} of {of}', signs: [['v_barr_bucket', 'One in the bucket. The bucket was behind him.'], ['v_barr_wall_door', 'One in the guardroom door. Somebody has hung a hat on it.'], ['v_barr_block', 'The target. The straw is as good as new. The holes are painted on.']] } ],
    home: true, end: ['You have been to the target.', ['hero', 'They are very well painted.'], 'When the order came I wept. They thought that it was pride.', 'Since then nobody on this wall hits anything.', 'It has been the best year of my life.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Turnip, Unharmed', slot: 'helm', text: 'It stood on your head for two arrows and was never in the slightest danger. He asks you to say that it was close.' } },
    hour: 'Any. Do not give me a bow. Give me something to call out.', after: ['I missed four today. The sergeant shook my hand.'], book: 'Cob Nebb is the best shot on the wall again. The order that nobody may hit you still holds.' },

  // A gravedigger cannot keep a general down, and has not slept himself since the thaw.  Leaves: one would like to lie down.  A comedy of rank.
  // True: they are buried standing, so as to be able to salute, and in all that time nobody has told them to stand at ease.  Believed: they are restless.
  { id: 'k_general', name: 'General Vey Gets Up', by: 'esk', at: 'oubliettes', need: { lvl: 88 },
    offer: ['He is up again. Hear that? He is asking for his horse.', 'They are buried standing, all forty. It is in the regulations, for saluting.', 'Nine times I stood him back in. I have not slept since the thaw.', 'Put him away so that he stays.'],
    yes: 'I will put him away.', no: 'Fetch him his horse.',
    steps: [
      { do: 'kill', n: 12, label: 'His honour guard: {n} of {of}' },
      { do: 'slay', foe: 'grave_lord', name: 'General Ossian Vey', title: 'Nine Times Risen', size: 1.35, trait: 'polite', where: 'side', label: 'Put the general away', rise: 'Forgive me. I cannot seem to drop off.', fall: 'Might one lie down.' },
      { do: 'find', what: 'v_bell_grave', as: 'dig', where: 'side', label: 'Dig him one lengthways', lines: ['Six feet long, for once, instead of six feet deep.'], then: [['it', 'He gets in by himself. He takes off his gloves first.']] },
      { do: 'wait', places: 1, label: 'See whether he stays down' } ],
    end: ['Not a murmur. He snores.', 'The other thirty-nine have heard of it. There is a queue.', 'I asked them to sit while they wait. You should have heard the sigh.'],
    pay: { gold: 2, xp: 2, thing: { name: 'At Ease', slot: 'shoulders', text: 'Nobody had ever said it to him. The epaulettes have not heard yet.' } },
    hour: 'Mornings. In the afternoon I have generals.', after: ['Eleven done. The next one would like a view.'], book: 'General Vey is lying down. Esk has thirty-nine more to dig, and one for himself, to try it.' },

  // A man has worked the bellows for thirty years and would like to know where his breath goes; at noon he has a cup of water.  Leaves: one breathes out, and notices. Terrible. The choice hurts.  A horror story about a kind man.
  // True: it does not go to the fires. It goes to four thousand suits of armour with somebody in them, and every noon a row of them goes out.  Believed, by him: something useful.
  { id: 'k_breath', name: 'Where the Breath Goes', by: 'hamm_brisk', at: 'castle_armoury', need: { lvl: 89 },
    offer: ['Talk, by all means. I must not stop.', 'Thirty years on this handle. At noon I have a cup of water.', 'I have never seen where it goes. One wonders, after a while.', 'Walk along the pipe for me. I would like it to be something useful.'],
    yes: 'I will walk along the pipe.', no: 'Better not to ask.',
    steps: [
      { do: 'follow', label: 'Walk along the pipe: {n} of {of}', signs: [['v_bell_launder', 'The pipe passes the fires. It does not stop there.'], ['h_armour_stand', 'It ends among the armour. Behind the visors it gets light when he pulls.'], ['v_barr_racks', 'Four thousand of them, breathing in. Breathing out.'], ['h_armour_stand', 'Behind them, rows without a light. Chalked on every one: noon.']] },
      { do: 'choose', where: 'gate', title: 'Hamm asks where it goes', lines: [['hamm_brisk', 'You have been a while. Is it something useful?']], opts: [
        { name: 'It keeps them breathing', usual: true, flag: 'hamm_knows', line: 'He will never let go of the handle again.', say: ['All day? And at noon? Take the handle. I want to look at them.'], steps: [
          { do: 'hold', what: 'v_bell_furnace', where: 'gate', sec: 45, label: 'Keep the handle going: in, and out', lines: [{ who: 'it', say: 'In. And out.' }, { who: 'it', say: 'It is heavier than it looked.' }, { who: 'it', say: 'He is coming back. He has taken off his cap.' }] } ] },
        { name: 'It keeps a fire in', flag: 'hamm_rests', line: 'He will go on having his water. Every noon a row of them goes out.', say: ['I did hope so. Somebody will be sitting by it.'], end: ['Is that the bell? Then I will have my cup.'], hour: 'Not at noon. That is mine.', book: 'Hamm Brisk has a cup of water every day at noon. He says that it is the best part.' } ] } ],
    home: true, end: ['I went along the row and told them who I was.', 'One of them put up a hand.', 'It may have been the draught.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Cup on a Chain', slot: 'amulet', text: 'Thirty years, once a day, and he never spilt a drop. The chain is just too short to reach the handle.' } },
    hour: 'I cannot get away. Put me down for here.', after: ['In, and out. Do go on. I am listening.'], book: 'Hamm Brisk drinks with one hand now. He is good at sums, and has not mentioned any.' },

  // A cook sends up dinner for two every evening, and one of the plates comes back clean; she would like to know who that is.  Leaves: a laugh, and then the thought of a man washing up.  A detective story in a kitchen.
  // True: he scrapes it out of the window and washes it, so that she shall not be hurt. The ravens are very fat.  Believed, by her: at last somebody with an appetite. (Nobody says for whom the second plate is laid. Nobody says who does the washing up.)
  { id: 'k_plate', name: 'A Pleasure to Cook For', by: 'marrow_gell', at: 'great_hall', need: { lvl: 90 },
    offer: ['Four hundred at table, and they would eat the chairs. It is no pleasure.', 'But upstairs there are two. Every evening, dinner for two.', 'One plate comes back picked at. The other comes back clean. Clean!', 'I want to know who. Take the tray to the hatch, and wait.'],
    yes: 'I will take the tray.', no: 'I am not the footman.',
    steps: [
      { do: 'carry', what: 'v_mill_dish', name: 'dinner for two', rule: 'whole', to: 'end', label: 'Get dinner for two to the hatch, whole', lines: { up: 'A pie, two plates, two glasses. It is heavy for one.', hurt: 'The crust has gone. One could turn it round.', out: 'The rope runs. The tray goes up, a very long way.' } },
      { do: 'follow', where: 'end', label: 'See what comes down again: {n} of {of}', on: [['it', 'Towards midnight the rope runs back.']], signs: [['v_mill_dish', 'The first plate. A little has gone from the middle.'], ['v_barr_mess', 'The second is clean, and wet. There is soap in the pattern.'], ['v_oss_line', 'A cloth, wrung out and folded. In the corner is a V.'], ['beast_raven', 'A raven came down with the tray. It is too fat to get out.']] } ],
    home: true, end: ['Well? Did they like it?', ['hero', 'There is nothing left.'], 'Then from tomorrow I shall send up twice as much.', 'It is such a pleasure to cook for somebody who likes it.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Raven, Overfed', slot: 'shoulders', text: 'A dinner a night for twenty-two years, and not one of them was meant for it. It will not get off.' } },
    hour: 'After the washing up. There is one plate less than you would think.', after: ['Clean again last night! I do not know where they put it.'], book: 'Marrow Gell cooks for two, and now for four. The ravens over Castle Velscour no longer fly.' },

  // The Librarian files everything that was ever asked for, and cannot find what he asked for himself, when he was seven.  Leaves: one would like to be forgiven by somebody without its being mentioned.  A story about filing.
  // True: he asked for a place among books, and one fell vacant; the daughter of the man who had it found the letter as soon as she could read, and put it where he would never look.  Believed: it is lost, and perhaps nothing happened.
  { id: 'k_vacancy', name: 'A Vacancy Has Arisen', by: 'aurel_sparrow', at: 'ancient_library', need: { lvl: 91 },
    offer: ['Everything that anybody ever asked him for is in here. I put it away.', 'I wrote to him myself once. I was seven. It is not under S.', 'I do not want to know what for. One asks for all sorts.', 'I should like to know whether I ought to be sorry.'],
    yes: 'I will look for it.', no: 'You were seven.',
    steps: [
      { do: 'find', what: 'v_ink_shelf', n: 3, as: 'read', where: 'way', label: 'Look through the stacks: {n} of {of}', lines: ['C, for children. It is the longest aisle.', 'L. A bill for a new ladder. A complaint about the ladder.', 'M. One letter in a child\'s hand, put in very straight.'] },
      { do: 'letter', hand: 'child', from: 'Aurel Sparrow, aged seven', text: 'Sir. I am seven and I can carry four books. I would like to live where there are books and nobody shouts. I can sweep as well.\n\nAurel Sparrow\n\nOn the back, in red: Certainly. A vacancy has arisen. V.' },
      { do: 'meet', who: 'ysenne_marl', where: 'far', label: 'Find out who keeps M', lines: [['ysenne_marl', 'My father had the post. He fell off a new ladder. I was four.'], ['ysenne_marl', 'They sent a boy of seven. He cooked, standing on the atlas.'], ['hero', 'You put it under M.'], ['ysenne_marl', 'When I could read. He never finds what is in the wrong place.']] } ],
    home: true, end: ['Well? Ought I?', ['ysenne_marl', 'It was misfiled. It was under M.'], 'There is nobody under M but you.', ['ysenne_marl', 'You burnt the porridge for a year. I never mentioned that either.']],
    pay: { gold: 1, xp: 2, thing: { name: 'Gloves for a Tall Ladder', slot: 'gloves', text: 'He has been up and down it for forty years, and has never asked why the third rung is of a different wood.' } },
    hour: 'Before the shutters are opened. I have never slept much.', after: ['She has asked for porridge. After forty years.'], book: 'Aurel Sparrow has moved one letter from M to S, and then back to M.' },

  // A lad who was a third of a chimera until a hero cut it up wants the goat back.  Leaves: one turns over in bed, because one can.  An absurd comedy about sharing a neck.
  // True: she steered, she arranged it all, and she has already found two others; what they had together was dreadful, and they miss it.  Believed: three victims have been set free.
  { id: 'k_middle', name: 'The Man in the Middle', by: 'wil_rook', at: 'castle_menagerie', need: { lvl: 92 }, flag: 'goat_in_the_middle',
    offer: ['One of your sort came through and cut us in three.', 'No hard feelings. You see a goat, a hound, a man, and you strike.', 'Nobody asked whether we got on.', 'The hound is in his basket. The goat has gone. Would you look?'],
    yes: 'I will look for the goat.', no: 'Enjoy the peace.',
    steps: [
      { do: 'follow', label: 'Go after the goat: {n} of {of}', signs: [['v_den', 'Three hollows in the straw. The middle one has its arms out.'], ['v_oss_tags', 'A cage label. It says: eats anyth. The rest has been eaten.'], ['v_ink_stair', 'Hoof prints, up the stair, along the shelf and across the ceiling.']] },
      { do: 'slay', foe: 'graft_man', name: 'The Goat, and Two Others', title: 'Newly Attached', size: 1.5, trait: 'twin', where: 'far', label: 'Find out who is in the middle now', rise: 'We are very happy together.', fall: 'It was her idea.', then: [['hero', 'Which of you was steering?'], ['it', 'The goat looks at you.']] } ],
    home: true, end: ['So that was him. He had my coat on.', 'She came home by herself. She has eaten his buttons.', 'We sleep in a heap now. It is not the same.', 'One can turn over.'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Coat for Three', slot: 'chest', text: 'Two of the necks are sewn up. On one of them a stitch has been undone again, in case.' } },
    hour: 'Feeding times. All three of us are up then.', after: ['She will not say that she missed us. She has eaten my hat.'], book: 'Wil Rook, the hound and the goat sleep in one heap by the fire. The goat lies in the middle.' },

  // In the Treasury stands a jar with somebody's singing voice in it, given in return for a cold; it comes from the Hollow.  Leaves: one has laughed, and would like to have heard one's own mother sing once more.  A story about a very bad singer.
  // True: her mother gave it so that she need not sing alone, the Sunday she was so afraid of, and has no idea what else she bought with it; and it was dreadful, and he wrote down that it was good.  Believed, by Halla all her life: she had been lucky, and her mother was cross.
  // (It is the cold that kept her in bed on the day of the weir: hollow.js, h_forty. Nobody puts the two together aloud. Remembered: halla_voice.)
  { id: 'k_cold', name: 'In Return for a Cold', by: { thing: 'v_ink_jar', where: 'side', line: 'A jar with a label on it. It is humming.' }, at: 'treasury_velscour', need: { lvl: 94 }, flag: 'halla_voice',
    offer: ['On the label: one voice, good. In return for a cold, this Sunday.', 'Under it, in a woman\'s hand: she is so frightened of singing alone.', 'It comes from Herrington Hollow. It hums for as long as one holds it.'],
    yes: 'Take it where it belongs.', no: 'Put it down again.',
    steps: [
      { do: 'guardian', label: 'Settle with whoever is minding it' },
      { do: 'carry', what: 'v_ink_jar', name: 'somebody\'s voice', rule: 'whole', to: 'gate', label: 'Carry the jar out, whole', lines: { up: 'It hums louder. It is not in tune.', hurt: 'A crack. A high note gets out, and the lamps blink.', out: 'It has gone through the same song four times. It knows one.' } },
      { do: 'give', who: 'npc_chorus', what: 'the jar', at: 'herrington_hollow', label: 'Take the jar to Sister Halla', lines: [['npc_chorus', 'That is my mother\'s writing.'], ['npc_chorus', 'I was to sing alone, that Sunday. I woke with a cold instead.'], ['npc_chorus', 'So they went down to the weir without me.'], ['hero', 'It says that it was good.'], ['npc_chorus', 'She was dreadful. The dogs used to go indoors.'], ['it', 'She takes the cork out. It is dreadful. It goes on to the end.']] } ],
    home: true, end: [['npc_chorus', 'She stopped humming at the washing. I thought that she was cross.'], ['npc_chorus', 'All these years I thought I had been lucky.'], ['npc_chorus', 'Put the cork in. Quick. There is some left.']],
    pay: { gold: 2, xp: 2, thing: { name: 'One Voice, Good', slot: 'amulet', text: 'The label from a jar. He had heard it, and he put down good. In small things he did not like to hurt anybody.' } },
    who: 'npc_chorus', hour: 'Sundays. I have not had a cold since.', after: [['npc_chorus', 'I let her out on Sundays. The dogs go in.']], book: 'On Sundays somebody sings in the Hollow who is not there and cannot sing. Nobody has complained.' },

  // Thirty-nine odd boots stand at the edge of a drop, and whoever leaves one there gets across.  Leaves: one looks at one's own small customs.  A tale about faith, told with a pebble.
  // True: the first of them took hers off because of a stone, and forgot it; the next one thought that it was done like that.  Believed, by all: it is the boot. (Nessa knows. The first is Isel Dunn. k_shod.)
  { id: 'k_boots', name: 'The Custom of the House', by: { thing: 'v_barr_boots', where: 'way', line: 'Boots, along the edge. One of every pair.' }, at: 'bone_blood_spires', need: { lvl: 95 }, flag: 'first_boot',
    offer: ['Thirty-nine boots in a row, toes to the edge. No two of them match.', 'Nine yards of nothing, and then it goes on.', 'At the near end the row has a gap. It is about your size.'],
    yes: 'Take one of mine off.', no: 'Keep both of mine on.',
    steps: [
      { do: 'follow', label: 'Go along the row to the first: {n} of {of}', signs: [['v_barr_boots', 'The last one is a footman\'s. Chalked beside it: it is done like this.'], ['v_barr_boots', 'The tenth. Laundry. In chalk: he before me left one, and got across.'], ['v_barr_boots', 'The first. No chalk. Only I. Dunn, in ink, and a small stone.']] },
      { do: 'meet', who: 'nessa_thorne', where: 'far', label: 'Go across, and ask on the far side', lines: [['nessa_thorne', 'One foot bare? Good. I do not hold with people who keep both on.'], ['nessa_thorne', 'Thirty-nine left one, and thirty-nine got over. One man kept both.'], ['hero', 'And?'], ['nessa_thorne', 'They were lovely boots.']] } ],
    home: true, end: [['hero', 'The first of them only had a stone in her boot.'], ['nessa_thorne', 'Do not tell anybody that.']],
    pay: { gold: 1, xp: 2, thing: { name: 'Not Quite a Pair', slot: 'boots', text: 'One of the two is from the ledge. It is not yours, but it has got somebody across before.' } },
    who: 'nessa_thorne', hour: 'When it blows. Somebody has to say where to.', after: [['nessa_thorne', 'Is the foot cold? Then it is working.']], book: 'There are thirty-nine odd boots on the ledge. One has gone, and one has come. Everybody gets across.' },

  // =========================================================================================== Tessariel's Keep, and out from there. It is over. Somebody has to do the nights.
  // The woman who keeps the Chronicle finds that the hero has died once more often than got up, and will not round.  Leaves: one goes to bed.  A tale about bookkeeping and sleep.
  // True: the first time there was no getting up; there was only being called. So it has to be done once, properly, out of a bed.  Believed: one of us is still lying somewhere.
  // (To be known only when the long line is over. Nothing here says who called.)
  { id: 'k_short', name: 'It Does Not Come Out', by: 'millicent_rule', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['It does not come out. I have added it up four times.', 'You have died once more often than you have got up.', 'I do not round. So one of you is still lying somewhere.', 'Kindly go and get up.'],
    yes: 'I will go and get up.', no: 'Round it, for once.',
    steps: [
      { do: 'slay', foe: 'night_wraith', name: 'The One Under Your Cloak', title: 'Not You', trait: 'hides', at: 'veilscar_march', where: 'side', label: 'See who is lying under your cloak', on: [['it', 'A heap of stones, and your old cloak on it, tucked in.']], rise: 'I was only keeping it warm.', fall: 'It never fitted.' },
      { do: 'meet', who: 'polly_down', at: 'tessariels_keep', label: 'Ask who knows where you lie', lines: ['You do not lie anywhere. That is the trouble.', 'That bed has been made since we came. I change it on Fridays.', 'Boots.'] },
      { do: 'stay', who: 'polly_down', at: 'tessariels_keep', sec: 25, label: 'Go to bed', lines: [['polly_down', 'Both of them.'], ['it', 'It is dark. Far off, geese are quarrelling. Then it is light.']] } ],
    home: true, end: ['Got up, this morning. With a crease in one cheek.', 'It was the very first one. That time you did not get up.', 'You were asked for. That is not the same.', ['polly_down', 'And the egg is getting cold.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The First Crease', slot: 'shoulders', text: 'A blanket, slept in once. Polly Down has been told to iron it, and has not heard.' } },
    hour: 'Midnight. Somebody has to change the date.', after: ['You slept until ten. I have that as well.'], book: 'It comes out now. The bed at the end of the row has a hollow in it, and there has been talk of a second time.' },

  // Two of the glazier's lads have climbed out of a window to a light in the wasteland, and he wants it put out before the third one goes.  Leaves: one leaves a lamp on.  A ghost story that turns out to be a trade.
  // True: they have found nine house fronts without houses, and light the windows every evening, so that whoever stands watch has something to look at.  Believed: something out there lures people.
  { id: 'k_third', name: 'The Third Assistant', by: 'gervase_quarrel', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['I keep nine windows. The tenth is bricked up. Do not ask.', 'My first lad saw a light out there, and climbed out to it.', 'So did the second. With his lunch.', 'The third has begun to ask what I bricked up. Put that light out.'],
    yes: 'I will put it out.', no: 'Let him climb.',
    steps: [
      { do: 'follow', at: 'veilscar_march', label: 'Find the light: {n} of {of}', signs: [['v_barr_mess', 'A lunch tin on a wall, empty, with the lid put back on.'], ['house_cottage_b', 'Nine houses in a row, and nothing behind the fronts.'], ['t_candle_floor', 'A candle in the first window. In all of them. The wicks are trimmed.']] },
      { do: 'meet', who: 'hob_lacey', at: 'veilscar_march', where: 'far', label: 'Ask who lives there', lines: [['hob_lacey', 'Nobody lives here. We only do the windows.'], ['hero', 'What for?'], ['hob_lacey', 'Have you ever stood a night up there? There is nothing to look at.'], ['hob_lacey', 'One light helps. It need not be anybody.']] } ],
    home: true, end: ['Well? Is it out?', ['hero', 'They need more candles.'], 'I have taken the bricks out. I stood there for a bit.', 'The third has gone over with a box of them. And my lunch.'],
    pay: { gold: 1, xp: 2, thing: { name: 'Nobody Lives There', slot: 'amulet', text: 'A candle end from a house without a back. Whoever sees it burn thinks that somebody has waited up.' } },
    hour: 'Dusk. I like to see them come on.', after: ['There are nose marks on that pane every morning. I leave them.'], book: 'There are fourteen lit windows over the March. Nobody lives there. It helps.' },

  // A map sheet that nobody may burn: it shows the street of a woman who was out for bread when it went.  Leaves: one checks the stove. The choice hurts, and both ways are love.  A farewell in a hall that is the wrong way round.
  // True: he is in there, does not know that he is gone, and does not know her when she comes in; and the stove was off.  Believed: she wants something out of the house.
  { id: 'k_page', name: 'Not Without Me, E. Holm', by: { thing: 'l_scroll', where: 'side', line: 'A page of the Map of Ash. A door key is pinned to it.' }, at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['Every time it comes to the top of the heap, somebody puts it back.', 'It shows one street. A key is pinned to the third house.', 'In the margin: please do not burn this without me. E. Holm.'],
    yes: 'Find E. Holm.', no: 'Put it at the bottom.',
    steps: [
      { do: 'meet', who: 'etta_holm', label: 'Find E. Holm', lines: ['They say one walks in, and it is all there again. Only different.', 'I was out for bread when it went. I do not mind different.', 'I want to see whether I left the stove on.'] },
      { do: 'find', what: 'house_cottage_a', at: 'map_of_ash', where: 'far', as: 'open', label: 'Take Etta to the third house', lines: ['The key fits. The hall is the wrong way round.'], then: [['tolly_holm', 'Good evening. Sit down, do. My wife is only out for bread.'], ['etta_holm', 'She will not be long.']] },
      { do: 'choose', at: 'map_of_ash', title: 'The page is burning behind you', lines: [['it', 'The front step is turning brown.']], opts: [
        { name: 'Bring her out', usual: true, line: 'She will live, and know what he is waiting for.', say: [['etta_holm', 'Yes. Yes, I am coming. I only want to look at the stove.']], steps: [
          { do: 'lead', who: 'etta_holm', at: 'map_of_ash', to: 'end', label: 'Bring Etta Holm out before the edge', lines: { up: 'He held the door for me. He never used to.', on: ['Do not turn round. I am going to, but do not you.'], fear: 'It is at the stairs.', out: 'That is the end of the paper.' } } ] },
        { name: 'Leave her there', line: 'It burns to the edge. She can see that as well as you.', say: [['etta_holm', 'I will just take off my coat.']], end: [['it', 'It burns down to one corner, and stops. There are two cups on it.']], hour: 'Not this evening. I am at home.', book: 'One corner of the Map of Ash does not burn. There is a light on in it.' } ] } ],
    home: true, end: [['etta_holm', 'He asked my name, at the door. I said: from the baker\'s.'], ['etta_holm', 'The stove was off.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Key to the Third House', slot: 'amulet', text: 'It fits nothing that is still there. She says to keep it on you, in case you are ever late.' } },
    who: 'etta_holm', hour: 'The early one. I am up for the bread.', after: [['it', 'The heap is one page lower. The pin is still in it.']], book: 'Etta Holm has the early shift. She says that the stove was off the whole time.' },

  // On a plate at the end of the world stands the last house, and in it a woman cannot get a picture to hang straight.  Leaves: pure pleasure, and gravy.  A domestic comedy.
  // True: it is the plate that is tilted, because somebody has begun to eat.  Believed, by her: it is the hooks.
  { id: 'k_plumb', name: 'Slightly to the Left', by: 'nettie_crabb', at: 'world_eater', need: { lvl: 100, done: ['l_end'] },
    offer: ['You out there. Is that straight?', 'Three hooks I have had in this wall since Monday. It will not hang.', 'I cannot come out, I have a cake in. Is that gravy?', 'Have a look what is wrong with the house, would you.'],
    yes: 'I will look outside.', no: 'It looks straight to me.',
    steps: [
      { do: 'carry', what: 'v_wood_block', name: 'a cork', rule: 'whole', to: 'gate', label: 'Roll a cork under the house', lines: { up: 'A cork, as big as a cow. It was a good year.', hurt: 'A piece has gone. With a cork that does not matter.', out: 'It goes in under the left-hand side, with a kick.' } },
      { do: 'hold', who: 'nettie_crabb', where: 'gate', sec: 50, label: 'Keep the fork away till it hangs straight', lines: [{ who: 'nettie_crabb', say: 'Are you moving furniture?' }, { who: 'nettie_crabb', say: 'Left a little. No. The other left.' }, { who: 'nettie_crabb', say: 'There! Do not touch it.' }] } ],
    home: true, end: ['You see? There was never anything wrong with the hooks.', 'What was it?', ['hero', 'The ground had slipped.'], 'Take a piece of cake. It has come out higher on one side.'],
    pay: { gold: 2, xp: 1, thing: { name: 'An Apron, Floured', slot: 'chest', text: 'There is a house on the pocket. It is embroidered very slightly crooked.' } },
    hour: 'Afternoons. If it is not too noisy out.', after: ['Somebody keeps tapping on a glass out there. At this hour!'], book: 'Nettie Crabb has a picture that hangs straight. She has not looked down yet.' },

  // Among the geese stands a small black case. The Steward has heard that there is a night shift.  Leaves: one does not know which of the two was right. The choice hurts, quietly.  A comedy of service, and then not.
  // True: he is good at nights and at nothing else, and he brought her soup for six years and never once looked at her; he could feel that it was cold.  Believed: he has come for the hero.
  { id: 'k_steward', name: 'A Case Among the Geese', by: { thing: 'v_satchel', where: 'gate', line: 'A small black case, among the geese. They have not bitten it.' }, at: 'tessariels_keep', need: { lvl: 100, done: ['l_end', 'k_down'] },
    offer: [['the_steward', 'I did not ring. One does not like to.'], ['the_steward', 'There is nobody upstairs now. I laid for two again last night.'], ['the_steward', 'I can do lamps, silver, and not being there.'], ['the_steward', 'I am told that there is a night shift.']],
    yes: 'Wait here. I will ask.', no: 'Not tonight.',
    steps: [
      { do: 'find', what: 'v_satchel', as: 'open', where: 'gate', label: 'See what he has brought', lines: ['Two cups, wrapped in one shirt. There is no second shirt.'] },
      { do: 'listen', who: ['millicent_rule', 'mag_fennick'], label: 'Hear them out in the hall', lines: [['millicent_rule', 'He is punctual. He is clean. We are four short on nights.'], ['mag_fennick', 'He brought the soup, in the pits. Six years.'], ['millicent_rule', 'Well, then.'], ['mag_fennick', 'He used to look at the wall over my head.']] },
      { do: 'choose', title: 'Mag Fennick asks you', lines: [['mag_fennick', 'It is your house. But he will walk past my door. Well?']], opts: [
        { name: 'Let him in', usual: true, flag: 'steward_in', line: 'He gets the nights. She will hear him pass, every one of them.', say: [['mag_fennick', 'Then the cups stay outside.']] },
        { name: 'Leave him outside', flag: 'steward_out', line: 'He has nowhere else, and he will not complain.', say: [['mag_fennick', 'Thank you. Now I shall have to look at him from the window.']], end: [['the_steward', 'Quite right. I should not have let me in either.'], ['the_steward', 'I will just see to the lamp by the gate. It smokes.']], hour: 'Outside, all of them. I do not notice rain.', book: 'Somebody trims the lamp by the gate every evening. The geese walk behind him in a line.' } ] } ],
    home: true, end: [['the_steward', 'I said good evening to her. I had had it ready for six years.'], ['the_steward', 'She said that the soup was always cold.'], ['the_steward', 'I said: yes, madam. I could feel it through the bowl.']],
    pay: { gold: 2, xp: 2, thing: { name: 'White Gloves', slot: 'gloves', text: 'He took them off in case anybody should want to shake hands. They are as good as new.' } },
    who: 'the_steward', hour: 'Nights. One is not supposed to be seen.', after: [['the_steward', 'Good evening. You have not seen me.']], book: 'The Steward says good evening at one door, every night. It has been answered once.' },

  // In the cellar that there is not sits a knight who eats nothing and likes to be told what there was.  Leaves: hunger, and one looks round the table to see who is missing.  The good end of everything; if one may only read one, this.
  // True: he swore to eat when everybody else had, and somebody was always still on watch.  Believed: he is doing penance for something; or, he is a ghost.
  // (Not one word about what else a man might wait for sixty years for.)
  { id: 'k_supper', name: 'There Is No Cellar', by: 'humphrey_firkin', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] }, flag: 'godwin_watch',
    offer: ['There is no cellar. I am the cellarer, I ought to know.', 'So nobody lives in it, and he has not eaten for sixty years.', 'He likes to be told what there was. I go down every evening.', 'Tonight I cannot face it. It was the pie. You tell him.'],
    yes: 'Show me where it is not.', no: 'I never saw a stair.',
    steps: [
      { do: 'give', who: 'godwin_spare', what: 'the bill of fare', at: 'tessariels_keep', label: 'Tell him what there was for supper', lines: [['godwin_spare', 'Slowly. Begin with the crust.'], ['godwin_spare', 'I swore to eat when everybody else had. It seemed polite.'], ['godwin_spare', 'Somebody is always still out on the watch.'], ['hero', 'Then you take the watch, for one supper.'], ['godwin_spare', 'All of them? At one table? What would there be?']] },
      { do: 'lair', lair: 'elder_dragons', at: 'elder_dragons', label: 'Fetch an egg that feeds forty', on: [['maud_grice', 'For forty I need an egg. One. Do not bring the mother.']] },
      { do: 'hold', who: 'godwin_spare', at: 'veilscar_march', where: 'gate', sec: 60, label: 'Keep the watch with him while they eat', lines: [{ who: 'godwin_spare', say: 'Can you hear? Those are spoons.' }, { who: 'godwin_spare', say: 'Somebody has asked for more. There is more.' }, { who: 'godwin_spare', say: 'Chairs. That is all the chairs.' }] } ],
    end: ['Then he came up, sat down, and looked at his plate.', 'He asked if everybody had had enough.', 'We said yes. It was very quiet.', 'Then he asked for the salt.'],
    pay: { gold: 2, xp: 3, thing: { name: 'One Hole Further Out', slot: 'legs', text: 'A belt with sixteen holes going in, and one, quite new, going out.' } },
    who: 'godwin_spare', hour: 'Suppertime. Everybody else wants to be in.', after: ['There is still no cellar. He has left his hat in it.'], book: 'Ser Godwin Spare takes the watch at suppertime. They keep him a plate, and it is hot.' },

  // Somebody leaves the lamp on in the west tower every night, and the Castellan wants a name.  Leaves: one leaves it on.  A crime story in which all of them did it, and it is the last quest of the book.
  // True: each of them puts it out, because of the oil, and lights it again, because somebody might still be out; so does she.  Believed: there is one culprit.
  { id: 'k_lamp', name: 'Who Left the Lamp On', by: 'castellan_elsabet', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end', 'k_miss', 'k_down'] },
    offer: ['Somebody has left the lamp on in the west tower. Again.', 'I have asked them all. Nobody did it. I have that in writing.', 'Whoever it was feeds the fire for a month.', 'Put it out tonight, sit down in the dark, and see who comes.'],
    yes: 'I will sit in the dark.', no: 'Let it burn.',
    steps: [
      { do: 'find', what: 'v_lantern', as: 'close', where: 'far', label: 'Put out the lamp in the west tower', lines: ['It is very dark now. There is a great deal of it.'] },
      { do: 'listen', who: ['cob_nebb', 'millicent_rule', 'castellan_elsabet'], where: 'far', label: 'Sit in the dark and see who comes', lines: [['cob_nebb', 'Out. And if one of them is still on the road? There. Better.'], ['it', 'He goes. The next one comes in socks, and puts it out.'], ['millicent_rule', 'The waste. Mag is not in yet. One minute, then.'], ['it', 'She lights it. Somebody is already on the stairs.'], ['castellan_elsabet', 'Out! So I should hope.'], ['castellan_elsabet', 'How dark it is. One could fall over the geese.'], ['it', 'She lights it.']] } ],
    home: true, end: ['Well? Who was it?', ['hero', 'I did not see anybody.'], 'No. Nor did I.', 'So much oil. I shall put it down to the geese.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Nightcap, Singed', slot: 'helm', text: 'Found beside the lamp in the west tower. Nobody has asked for it back, as that would be saying something.' } },
    hour: 'Between two and three. I am up then. About the lamp.', after: ['The whole house has fed the fire this month. I did not ask.'], book: 'The lamp in the west tower burns every night. Nobody leaves it on.' },
];
