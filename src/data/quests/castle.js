// Castle Velscour and the Eternal Breach: twenty-four quests. Seven in the town of the Ashwardens, ten further up the house, seven at Tessariel's Keep and in the Breach, when the story is over. How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md. The places: docs/briefs/castle_cards.md, docs/briefs/breach_cards.md.
// THE CASTLE: everybody in it works for somebody they have never seen angry and are terrified of. The hero is expected, and is to arrive in good health; so people are kind, and the higher up, the kinder. Nobody here says why, because nobody here knows. The kindness stands in blood to the ankle: the guests eat the footmen, and forty generals charge the pantry.
// THE KEEP: people who once wanted something of the hero, and now have the night shift. A watch by turns, supper, and rows about the lamp. What is out there bites: it eats at number six (k_third), it eats next door (k_plumb), and it ate Lubbock (k_supper).
// THE RULE OF THE TOWN (sit still) is seen from inside (k_sit), by one who got stuck in it (k_eleventh), by one who can no longer bear it (k_string), and by two who have found a better one, and paid for it (k_shod).
// THE SUM (long.js, l_stair): nineteen went up before the hero. Eleven were turned round, and sit by the fire of this town; eight are buried. So there are nineteen hooks in k_posy, and the twentieth is the hero's.
// WHO TALKS HOW: "one" for "I" or "you" is the King's, and nobody here says it. The Steward does not like to; nobody else may say that either.
//
// WHO COMES BACK. Isel Dunn: k_sit > k_boots (somebody else tells it) > k_shod; after that she stands on the last stair.   Corm Rood and Brede Comfrey: k_posy > k_kind, and one likes them both to the end.   Mag Fennick: k_down > k_steward, and she is on her way home in k_lamp.   Cob Nebb, who has never hit anything: k_miss > k_lamp.   The Officer of the Gate, who has orders to lose: l_through (Phobos) > k_last, and nowhere else.
// CARRIED FROM QUEST TO QUEST, never explained: the generals make war on the household (k_general, k_down, Humphrey Firkin) · the goat has eaten it (k_middle, Cob Nebb, Millicent Rule) · they are running out of footmen (k_plate, k_boots, Varro Kesh, the Steward).
// HANDED ON from other books. Phobos (c_pit): Mag and Hollin came up here after their gaoler, and sit in a cell with the door open so that somebody is in when he is brought; with the flag pit_three Pell stands at the Oubliettes with his blankets, and k_three is their meeting. Sand (s_directly_3): with directly_knew, Directly sits in the waiting room below the throne; he says one line, at the end of k_last, and is answered.
// FLAGS for others. mag_home: she sits in her husband's boat, and later has a room at the Keep.   cob_misses: the archers of the Lower Ward still have orders not to hit the hero.   first_boot: the hero crosses the ledge with one foot bare.   halla_voice: on Sundays somebody sings in the Hollow who is not there and cannot sing.   brede_writes or brede_sews: whether the hero is met upstairs with a cup or with a sword. Nobody comes after the hero.   hamm_rests or hamm_knows: whether the bellows stand still at noon.   isel_up: she no longer sits.   goat_in_the_middle.   pell_believed: Hollin knows who turned the key.   steward_in or steward_out: he has the nights in the Keep, or trims the lamp at its gate.   godwin_watch: he stands at suppertime, every day.
// REFUSED, so that nobody writes them again: a sentry who has to go round the corner and does come back (d_quarter has it) · a mirror that is a day ahead · a guest at dinner who turns out to be dessert · a debtor who has long since been paid · the cook who poisons the wrong plate · a ghost at the Keep who does not know that it is over.
// FOR THE BUILDER. The Steward has no body yet (thin, black, gloved, a face one forgets while looking at it). Isel Dunn has one bare foot until k_shod. `lair` in k_supper is elder_hearth (a lair of its own, src/data/lairs.js); its mouth lies at the far end of the Veilscar March. Six people and Nessa Wragg have been given other names than their ids, because somebody elsewhere had theirs first; the ids stay.

export const PEOPLE = {
  // ---- the Ashwardens. They sit in ash to the knee, and move when nobody looks.
  isel_dunn: { name: 'Isel Dunn', job: 'Tells people to get up', k: 'guard', model: 'folk_brina', act: ['sit', 'talk'], look: 'woman of sixty, lean, grey to the eyelashes with ash, a soldier\'s coat, one good boot and one bare foot; the only one here who looks people in the face',
    say: ['Sit still or leave quickly. It sees you when you fidget.', 'Magnus, Lew, cat, shelf. You can tell the last two apart on warm days.'] },
  rufus_hart: { name: 'Rufus Hart', job: 'Going on in the morning', k: 'knight', model: 'folk_hale', act: ['sit'], look: 'man of thirty in armour that was red, gloves off, hands held out to the fire; ash on his shoulders, on his lashes, and on his open eyes',
    say: ['I\'ll be moving on first thing tomorrow.', 'Has Bart put the soup on yet?'] },
  hew_lovibond: { name: 'Ser Hew Lovibond', job: 'Much missed', k: 'knight', model: 'folk_cassius', act: ['sit'], look: 'handsome man of fifty, laid out on a bier of bones with his hands folded, very pink about the ears for a dead man, crumbs in the beard',
    say: ['Eyes front. I think they\'re watching us.', 'Cold water down my back. I didn\'t flinch. Proudest day of my life.'] },
  thea_sorrel: { name: 'Thea Sorrel', job: 'Herbs, mostly against sneezing', k: 'merchant', model: 'folk_hilda', is: 'npc_alchemist', act: ['sit', 'knead'], look: 'woman of forty-five, sleeves tied at the wrist, green fingertips, sits beside the bier and not anywhere else',
    say: ['Stops a sneeze dead. Last man who ran out went the same way.', 'Let it melt under your tongue. Keep your jaw still.'] },
  bart_suet: { name: 'Bart Suet', job: 'One pot, never emptied', k: 'merchant', food: true, model: 'folk_quill', act: ['stir'], look: 'long thin man with a ladle on a string round his neck, stirs with the wrist only so that nothing else moves',
    say: ['Grey\'s the natural colour of good honest soup.', 'Never scraped the bottom. Something down there\'s scraping back.'] },
  brede_comfrey: { name: 'Brede Comfrey', job: 'Brings back what can be', k: 'old', model: 'folk_agatha', is: 'npc_captain', act: ['sit', 'read'], look: 'round woman of sixty with a sewing basket, a pencil behind each ear, spectacles mended with catgut; pats whatever she is looking at',
    say: ['Beautiful leg, hardly a scratch. Someone\'s bound to claim it.', 'Mind the basket. I\'ve got to give some of those parts back.'] },
  corm_rood: { name: 'Corm Rood', job: 'Beds and borders', k: 'worker', model: 'folk_tobin', act: ['pick', 'kneel'], look: 'very old man on his knees in raked ash, straw hat, watering can, soil under the nails; knows everybody he is kneeling on',
    say: ['Bishop under these sweet peas. Lovely crop this year.', 'Watering\'s at four. The dead can wait. Tulips can\'t.', 'Bury a cook, get roses for years. Clerk\'ll give you a sprig of parsley.'] },
  dray_fennick: { name: 'Dray Fennick', job: 'Ferryman. Up is free.', k: 'old', model: 'folk_ferris', act: ['stand', 'peer2'], look: 'big slow man of seventy, oilskin hat in both hands, a pale ring round one finger where a ring was; always stands so that he can see the pits',
    say: ['That\'s a long fall. Avoid getting a closer look.', 'I check the landing every evening. No sense rowing an empty boat.'] },
  magnus_pace: { name: 'Magnus Pace', job: 'Surveyor. Has measured it.', k: 'worker', model: 'folk_perrin', act: ['sit', 'count'], look: 'neat man of sixty, a folding rule in his sleeve, scissors on a ribbon; everything round him lies square to everything else',
    say: ['Thirty-one paces across. Used to take me thirty-two. Measure it yourself.', 'No guessing. People get buried over guesses.'] },
  tib_swale: { name: 'Tib Swale', job: 'Two buckets, all day', k: 'worker', model: 'folk_nell', act: ['stand', 'dip'], look: 'wiry girl of twenty with a yoke, wet to the knee, the only one in the room without ash on her; shifts from foot to foot',
    say: ['Don\'t offer me a seat. I might enjoy it.', 'Used to carry three buckets. Then some swine invented stairs.'] },
  lew_tallow: { name: 'Lew Tallow', job: 'Mends lanterns, unlit', k: 'merchant', model: 'folk_tomas', is: 'npc_enchant', act: ['polish'], look: 'boyish man of fifty behind a wall of whole, clean, dark lanterns, a match behind his ear that has been there for years',
    say: ['They stay dark. I mend them anyway. A good lamp deserves it.', 'Nothing attracts an eye faster than a lit wick.'] },
  // ---- the lower house, where they hate you
  cob_nebb: { name: 'Cob Nebb', job: 'Best shot on the wall', k: 'guard', model: 'folk_gorm', act: ['stand', 'wave'], look: 'big shy man of fifty with an enormous bow, a feather in his cap, beautiful arm guards without a scratch on them, blushes at the neck',
    say: ['Halt! Carry on. Just keeping my hand in.', 'Whatever you tell the serjeant, leave the bucket out of it.', 'Goat swallowed six of my arrows. Closest I\'ve come to a kill.'] },
  old_tull: { name: 'Old Tull', job: 'Quartermaster, smiling', k: 'old', model: 'folk_dain', act: ['warm', 'count'], look: 'ancient clerk in a cage of empty racks, a smile that has set like plaster, tired eyes above it',
    say: ['Forty years of smiling at guests. I can feel it set in the cold.', 'The book says four thousand swords went into nails. Haven\'t seen the nails.'] },
  esk: { name: 'Esk', job: 'Gravedigger of the Crypt', k: 'worker', model: 'folk_ulf', act: ['lift', 'stand'], look: 'square man, clay to the armpits, a long narrow spade for standing graves; the very image of his brother, but tired',
    say: ['All that brass and nobody can lift a shovel. I get a salute instead.', 'Brother digs in the Marches. Piecework. Wonderful arrangement.', 'Gave a general a horse. He stormed the pantry. Jam held the line.'] },
  hollin_sarre: { name: 'Hollin Sarre', job: 'Stays in, in case', k: 'worker', model: 'folk_finn', act: ['warm', 'sit'], look: 'thin man of forty, sits very straight on a plank in a cell with the door wide open, a second bowl set out beside his own',
    say: ['Our gaoler went missing one night. Awful quiet without him.', 'I call for him every Monday. Some days my voice gives out.'] },
  mag_fennick: { name: 'Old Mag Fennick', job: 'In, with the door open', k: 'old', model: 'folk_bramble', act: ['sit', 'talk'], look: 'small, tough woman of seventy, a spoon worn thin in her belt, one cheek always a little fuller than the other',
    say: ['I like a door open just enough to hear the hinge.', 'All that sky. My neck aches trying to take it in.'] },
  // ---- the middle, where they serve you
  hamm_brisk: { name: 'Hamm Brisk', job: 'The handle of the Great Bellows', k: 'worker', model: 'npc_smith', act: ['lift', 'chop'], look: 'huge, gentle man of fifty, one shoulder twice the other, a tin cup just out of reach of the handle, talks in the time of his arms',
    say: ['Pull for in. Push for out.', 'My brother worked the other handle. You can still see his grip.'] },
  marrow_gell: { name: 'Marrow Gell', job: 'Cook of the Great Hearth', k: 'worker', food: true, model: 'folk_bess', act: ['stir', 'knead'], look: 'broad woman of fifty-five, scalded forearms, a pastry crimper stuck in her bun, tastes everything and is hurt by most of it',
    say: ['Keep moving. Another minute and the parsley\'s going on you.', 'Salt\'s upstairs. All of it. His Lordship likes a choice.'] },
  idony_grey: { name: 'Selina Grey', job: 'Sits for the painter', k: 'royal', model: 'folk_ilse', act: ['sit'], look: 'woman of no age in a blue dress of forty years ago, holds her head to the left; her hands lie in her lap as if they were somebody else\'s',
    say: ['Four hundred tries at my hands. He\'s yet to paint a pair I recognise.', 'He said to keep still. I turned thirty during the sitting.'] },
  aurel_sparrow: { name: 'Aurel Sparrow', job: 'The Librarian', k: 'old', model: 'folk_zebulon', act: ['read', 'pick'], look: 'small dry man of forty-seven who looks seventy, stands on a book to reach a shelf from which he could simply take it, porridge on one cuff',
    say: ['Softly, please. Some of these letters are waiting for an answer.', 'Pencil\'s the worst. Means they couldn\'t spare the time to find ink.'] },
  ysenne_marl: { name: 'Ysenne Marl', job: 'Draws the house, every year', k: 'merchant', model: 'folk_ottilie', act: ['read', 'peer'], look: 'woman of forty-four, ink to the wrists, seven compasses on her belt that disagree; takes the third rung of a ladder with a long step and does not notice',
    say: ['I draw fresh plans every year. The castle shifts before the ink dries.', 'North\'s up. So\'s almost everything worth finding.'] },
  odran_ketch: { name: 'Odran Ketch', job: 'Clocks', k: 'merchant', model: 'npc_gems', act: ['listen', 'fit'], look: 'thin man of sixty, a glass screwed into one eye, four watches in his waistcoat, combs his hair at one minute to the hour',
    say: ['Thirty years the chapel bell\'s struck a minute after mine. Every bloody hour.', 'Told her the chapel clock was slow. Got two words back. "I know."'] },
  hollis_wren: { name: 'Hollis Wren', job: 'Rings the hours of the chapel', k: 'church', model: 'folk_maeve', act: ['count', 'pray2'], look: 'woman of fifty-five, a habit with the collar undone, rope burns on both palms, holds the bell rope and smiles at the ceiling for one minute an hour',
    say: ['I give him an extra minute. He likes to hear his last stroke fade.', 'Took my vows before I thought to ask whose service I\'d joined.'] },
  wil_rook: { name: 'Wil Rook', job: 'A third of something', k: 'worker', model: 'folk_rowan', act: ['warm', 'stand'], look: 'lad of nineteen with a ring of neat stitches round his neck and half a coat; scratches himself behind the ear, with some difficulty',
    say: ['Careful with my name. The hound answers to Wil as well.', 'Quiet on my own. Miss the extra feet when my back itches.', 'Goat took care of eating. Hound did the barking. Guess who cleaned up.'] },
  ralph_grist: { name: 'Ralph Grist', job: 'Comes about the mill', k: 'worker', model: 'folk_dain', act: ['argue', 'point'], look: 'miller of sixty, hat in hand, flour that has turned to stone in the folds of his coat; in his pocket a pledge ticket with a very low number',
    say: ['See that mill, third shelf up? All I asked for was rain.', 'I ask for it back every year. The dragon\'s terribly polite.'] },
  // ---- the top, where they are anxious about your health
  nessa_thorne: { name: 'Nessa Wragg', job: 'Scout of the spires', k: 'guard', model: 'folk_mira', act: ['peer2', 'point'], look: 'woman of thirty-five, wind-burnt, rope over both shoulders, one foot booted and the other bare, and brown as a root',
    say: ['Forget where the wind starts. Watch what it carries over the edge.', 'Cloud under cloud under cloud. Haven\'t seen ground in years.'] },
  florian_hush: { name: 'Vernon Hush', job: 'Second viola', k: 'worker', model: 'folk_halric', act: ['sit', 'weave'], look: 'mild man of forty in evening dress that is shiny at the elbows, sits behind a screen with holes at the height of a face, bow in hand, page unturned',
    say: ['We stop playing when the guest goes through. Nobody stays for the last bars.', 'Second viola. I\'m the bit you miss when I stop.', 'We never rehearse the final page together. Bad luck, they say.'] },
  varro_kesh: { name: 'Varro Kesh', job: 'Court physician', k: 'royal', model: 'npc_infernal', act: ['polish', 'talk'], look: 'silver-haired man, warm hands, spotless cuffs, a tray of small glasses; reads people like a bill of fare and is pleased with all of it',
    say: ['Excellent colour. Splendid pulse. Let\'s keep you that way.', 'A mouthful of this should get you to the door in fine form.', 'New footman. Best keep your goodbyes short.', 'A cold took a guest on the stairs once. A disgrace to the profession.'] },
  the_steward: { name: 'The Steward', job: 'Was not here', k: 'royal', model: 'npc_gamble', act: ['stand'], look: 'thin, black, gloved, somewhere past sixty; a face one forgets while one is looking at it; stands where a door would be',
    say: ['Good evening. You haven\'t seen me.', 'Forty footmen when I started. The other thirty-nine were delicious, I hear.'] },
  // ---- Tessariel's Keep: whoever is on
  castellan_elsabet: { name: 'Elsabet of the Ivory Mantle', job: 'Castellan', k: 'royal', model: 'folk_elsabet', is: 'npc_captain', act: ['stand', 'read'], look: 'tall woman of seventy in a mantle that was white, keys, a very sharp pencil, felt slippers so that she can come round corners',
    say: ['Think before you promise anything. I keep a written record.', 'First rule of this hall concerns the lamp. So does the last.'] },
  millicent_rule: { name: 'Millicent Rule', job: 'Keeps the Chronicle', k: 'old', model: 'folk_hilda', act: ['read', 'count'], look: 'upright woman of sixty-five at a high desk, sleeve guards, three inks, blots a full stop as if it were a wound',
    say: ['Four hundred and six flagstones. Those last six keep getting left out.', 'I keep exact figures. I\'ve buried men who rounded up.', 'Page twenty-three is missing. There\'s a hoofprint and a very satisfied goat.'] },
  polly_down: { name: 'Polly Down', job: 'Beds', k: 'worker', model: 'folk_marta', act: ['knead', 'lift'], look: 'sturdy woman of fifty with a stack of sheets up to her chin, goose bites on both hands, plumps whatever stands still',
    say: ['Show me the pillow and I\'ll tell you who lay awake.', 'Goose down in every bed. Word\'s got back to the geese.'] },
  gervase_quarrel: { name: 'Digory Quarrel', job: 'Glazier. Nine windows.', k: 'merchant', model: 'folk_tomas', act: ['polish', 'peer'], look: 'mild, worried man of sixty with putty under his nails, a frame of small panes on his back, looks at people and just past them',
    say: ['Do me a kindness. Keep your weight off the windows.', 'Glass waits years for a good trip and fall. Don\'t oblige it.'] },
  hob_lacey: { name: 'Fergus Lacey', job: 'Does the odd numbers', k: 'worker', model: 'folk_finn', act: ['polish', 'warm'], look: 'man of thirty who climbed out of a window at sixteen, wax on both sleeves, a pair of candle scissors on a cord, stands in front of a house that is only a front',
    say: ['Careful where you put your feet. Hot wax.', 'Number six always goes first. I\'d take seven, given the choice.'] },
  humphrey_firkin: { name: 'Humphrey Firkin', job: 'Cellarer. There is no cellar.', k: 'merchant', food: true, model: 'folk_bjorn', act: ['swig', 'stand'], look: 'barrel of a man with a lantern in broad daylight and cobwebs on his hat, stands on a trapdoor with both feet',
    say: ['Cellar? Barely room for a broom down there.', 'Any singing below stairs is the pipes. What pipes? Exactly.', 'Pantry finally fell. General\'s ordered the jam shot at dawn.'] },
  godwin_spare: { name: 'Ser Godwin Spare', job: 'Not hungry, thank you', k: 'knight', model: 'folk_halvard', act: ['sit', 'listen'], look: 'very tall knight worn down to the frame, a belt with sixteen holes going in, a napkin tucked in and perfectly clean',
    say: ['What did Olive put on tonight?', 'I\'d best sit down before you start describing the pudding.'] },
  maud_grice: { name: 'Olive Grice', job: 'Cooks for forty', k: 'merchant', food: true, model: 'folk_bess', act: ['chop', 'stir'], look: 'small furious woman of sixty on a box behind a stove, a wooden spoon for each hand, a list of names on the wall with a cross behind one',
    say: ['Twenty regular diners. Know every grudge by heart.', 'Called my stew "interesting". I\'ve kept the date and two witnesses.'] },
  ezra_cinder: { name: 'Ezra Cinder', job: 'Holds the tongs', k: 'merchant', model: 'npc_infernal', is: 'npc_infernal', act: ['warm', 'peer'], look: 'man of fifty without eyebrows, long iron tongs, a heap of old map sheets, a wet blanket ready over his arm',
    say: ['I hold the tongs. You decide what goes into the fire.', 'Any street but that one. There\'s still somebody home.'] },
  bram_nail: { name: 'Bram Nail', job: 'Keeps the board', k: 'guard', model: 'folk_ulf', act: ['hammer2', 'read'], look: 'heavy man with nails between his teeth, talks round them, a board behind him with more holes than wood',
    say: ['Nail for every name. One left over. I\'ve learnt to keep quiet.', 'Every time I clear a space, a fresh notice goes up behind me.'] },
  lofty_quint: { name: 'Lofty Quint', job: 'Hangs up the heads', k: 'worker', model: 'folk_dain', act: ['hammer2', 'peer2'], look: 'very short man on a very long ladder, spirit level behind the ear, glass eyes of every size rattling in his apron',
    say: ['Swore I\'d never hang him. Took all of two nails.', 'Grinning like that on my wall? Nothing a good hammer can\'t fix.'] },
  etta_holm: { name: 'Etta Holm', job: 'Only out for bread', k: 'worker', model: 'folk_ilse', act: ['stand'], look: 'woman of forty in a house coat and outdoor shoes, a string bag with one loaf in it, flour from somebody else\'s shop on her sleeve',
    say: ['I buy two loaves out of habit. Second one makes good toast.', 'Just going for bread. I won\'t be long.'] },
  tolly_holm: { name: 'Tolly Holm', job: 'Is expecting his wife', k: 'worker', model: 'folk_quill', act: ['warm', 'sit'], look: 'man of forty in slippers, grey along one side like paper that has been near a fire; gets up whenever somebody comes in',
    say: ['Have the nice chair till my wife gets in.', 'Kettle\'s only just boiled. You always catch it just right.'] },
  // ---- further out
  clemency_heron: { name: 'Clemency Heron', job: 'Engaged, at twelve paces', k: 'royal', model: 'folk_isolde', act: ['wave', 'stand'], look: 'bride of thirty-eight under an umbrella, dress let out twice and taken in once, waves across a crack in the world with a lace glove',
    say: ['My intended\'s in the rainy half of the chapel.', 'He looks wonderful from twelve paces. Why risk going closer?'] },
  nettie_crabb: { name: 'Queenie Crabb', job: 'Has a cake in', k: 'worker', model: 'folk_nell', act: ['talk', 'sweep'], look: 'woman of fifty leaning out of an upstairs window, hammer in one hand, flour to the elbows; behind her everything hangs a little to the left',
    say: ['I wish they\'d tell us before they move a street.', 'Next door went without a word. Left me half a wall.', 'Can\'t be peering over the edge with a cake in the oven.'] },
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
  { id: 'k_sit', name: 'Comfortable?', by: 'isel_dunn', at: 'ashwardens', need: { lvl: 87 },
    offer: ['Sit down by the fire. Quickly. You\'re the only colour in the room.', 'Red eye\'s coming down the chimney. Don\'t so much as blink.', 'There\'s space between Magnus and Lew. Take it.'],
    yes: 'Sit between Magnus and Lew.', no: 'I\'ll step outside.',
    steps: [
      { do: 'stay', who: 'isel_dunn', sec: 20, label: 'Sit motionless as the eye passes', lines: [['isel_dunn', 'That\'s Magnus. That\'s Lew. Beside him is the c...'], ['it', 'Red light pours down the chimney and moves from face to face.'], ['isel_dunn', '...at. Hard to spot till it yawns.'], ['isel_dunn', 'Comfortable there?']] },
      { do: 'meet', who: 'rufus_hart', label: 'Greet Rufus by the fire', lines: [['rufus_hart', 'Just another minute.'], ['rufus_hart', 'Nearly warm enough to go.'], ['it', 'A coat of ash covers his open eyes.']] } ],
    home: true, end: ['Rufus sat down in spring. Meant to leave next morning.', 'Up you get. That\'s my job here. Telling people when to stand.', 'I sat down to warm one bare foot thirty winters ago.', 'Nobody told me to get up.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Thirty Winters', slot: 'helm', text: 'Ash, set hard. It does not brush off. At the back, where she cannot see it, somebody has drawn a cat.' } },
    hour: 'Nights. I am sitting here anyway.', after: ['On your feet, love. You were starting to look comfortable.'], book: 'The Ashwardens freeze when the red eye passes. Isel reminds us to stand afterwards. She\'s been sitting there for thirty years.' },

  // A knight whom the whole town mourns would like to be alive again, without being asked about it.  Leaves: one is happy for two people, and says nothing to either.  A farce with a bier and a bladder in it.
  // True: he fell asleep, was mourned so nicely that he let it go on, and has heard ever since what a woman says to him every evening. She has known it all the time: the dead do not dribble.  Believed, by him: nobody has noticed.
  { id: 'k_eleventh', name: 'Ser Hew, Much Missed', by: 'hew_lovibond', at: 'ashwardens', need: { lvl: 87, done: ['k_sit'] },
    offer: ['Help me up. Quietly. Pretend you\'re admiring the bones.', 'I nodded off two years ago. Woke up halfway through my funeral.', 'Everyone said such lovely things I gave it another five minutes.', 'I haven\'t had a piss since midsummer. Think of something.'],
    yes: 'We\'ll need three onions.', no: 'Keep looking dead.',
    steps: [
      { do: 'take', what: 'an onion', n: 3, rate: .4, at: 'lower_ward', label: 'Take onions from guards {n}/{of}', then: [['it', 'Each guard keeps an onion handy for weeping on parade. This one drips red.']] },
      { do: 'listen', who: ['bart_suet', 'thea_sorrel'], at: 'ashwardens', label: 'Listen beside Hew\'s memorial', lines: [['bart_suet', 'I leave Hew a bowl at night. By morning it\'s licked clean.'], ['thea_sorrel', 'Cat\'s got his appetite, Bart. Off to bed. I\'ll take over.'], ['thea_sorrel', 'Evening, Hew. You know, I\'d have said yes.'], ['thea_sorrel', 'If only you\'d asked.']] },
      { do: 'order', things: ['v_bell_hung', 'p_candle', 'h_cauldron'], at: 'ashwardens', label: 'Stage Hew\'s return to life {n}/{of}', on: [['brede_comfrey', 'I put people back together for a living. This\'ll be my easiest job yet.']], rhyme: 'Ring the bell, light the wick, drop the onions in the pot. Act surprised.', then: [['bart_suet', 'He lives! Straight behind the wall with his trousers round his ankles!']] } ],
    home: true, end: ['Thea asked if I\'d heard any voices on the other side.', 'Told her I hadn\'t heard a word.', ['thea_sorrel', 'Corpses don\'t drool. Who do you think wipes his chin every night?']],
    pay: { gold: 1, xp: 1, thing: { name: 'Seven Hundred Cold Suppers', slot: 'chest', text: 'He could smell every one of them. The worst was at midwinter, because of the onions.' } },
    hour: 'Whenever you like. I am extremely well rested.', after: ['She still dabs my chin at supper. Funny little habit.'], book: 'Thea got her knight back. Hew swears he never heard her say yes to the question he never asked.' },

  // The gardener of the dead has one customer up in the castle, and would like to know what sort of a face it has.  Leaves: one checks one's own knees, one's own tea.  A small horror with flowers in it.
  // True: a bunch goes up the day before each of them arrives; there are hooks, and cards, and the next one is about you.  Believed: somebody up there is fond of marigolds. (He never draws the sum. He has dug another bed.)
  { id: 'k_posy', name: 'One Bunch, the Day Before', by: 'corm_rood', at: 'ashwardens', need: { lvl: 96, done: ['k_sit'], felled: ['bone_blood_spires'] },
    offer: ['Off Violet, please. She\'s under those marigolds.', 'I\'ve an order for flowers from upstairs. Always pays in polished coin.', 'Never seen my customer\'s face. I\'d like to know who smiles at them.', 'Will you deliver this bunch and have a look?'],
    yes: 'I\'ll take the marigolds.', no: 'Find another courier.',
    steps: [
      { do: 'carry', what: 'p_flowers', name: 'a bunch of marigolds', rule: 'whole', at: 'throne_antechambers', to: 'end', label: 'Carry the marigolds to the antechambers', lines: { up: 'The flowers nod a greeting to every guard.', hurt: 'One head rolls. Just a flower, this time.', out: 'A small vase waits in the hall. Someone\'s just changed the water.' } },
      { do: 'find', what: 'v_ink_shelf', as: 'open', where: 'end', label: 'Find the customer\'s records', lines: ['Nineteen dried bouquets hang from hooks. Each has a card.'], then: [['it', 'Honey in tea. Frightened of dogs. Bad knee. Likes to be asked first.'], ['it', 'Hook twenty has a card already. "Eats standing up." That\'s you.']] } ],
    home: true, end: ['Well? Did they smile when they saw the flowers?', ['hero', 'No sign of anyone. Very tidy cupboard, though.'], 'Thought as much. You should see the shine on their pennies.', 'Funny thing. They order the day before someone like you goes upstairs.', 'I\'ve dug a fresh bed. Had to make it about your length.'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Polished Penny', slot: 'ring', text: 'Corm Rood has a jar of them. Somebody up there rubs each one until there is no face left on it.' } },
    hour: 'Between watering and dusk. My people do not need me then.', after: ['You give those marigolds a funny look. Is it the smell?'], book: 'Nineteen bunches dried beside nineteen guest cards. The twentieth card lists my habits. Corm has already dug the next bed.' },

  // The healer notes down how people like to be treated, for those upstairs, and has never had a stitch to sew since.  Leaves: a cold cup in one's hand. The choice hurts, and is paid for at once, by whoever makes it.  A tragedy in very good handwriting.
  // True: nineteen were received like that and went up without a scratch. Eleven came back so, and sat down by her fire, and do not get up; eight did not come back.  Believed, by her: she has got better at her trade.
  { id: 'k_kind', name: 'Be Gentle With This One', by: 'brede_comfrey', at: 'ashwardens', need: { lvl: 97, done: ['k_posy'] },
    offer: ['Which knee gives you trouble? I\'m adding it to your card for upstairs.', 'The physician asks what makes each guest comfortable.', 'Since I started writing these, nobody comes back hurt.', 'Take yours to him, would you? Tell him Brede sends her regards.'],
    yes: 'I\'ll deliver my own card.', no: 'My knees are fine.',
    steps: [
      { do: 'give', who: 'varro_kesh', what: 'the card about you', at: 'last_stair', where: 'gate', label: 'Give your guest card to Varro Kesh', lines: ['Eats standing up. Hates being thanked. We\'ll skip the speeches.', 'Dear Brede. Nineteen guests delivered upstairs without a scratch.', 'Frightened guests bolt. Comfortable guests keep climbing. Then they stay.', 'Have a seat. Oh, quite right. That comes later.'] },
      { do: 'choose', at: 'ashwardens', title: 'Brede holds the pencil', lines: [['hero', 'Your cards help them get us up the stairs.'], ['brede_comfrey', 'I haven\'t had to sew anyone back together in years.'], ['hero', 'Eleven by your fire. Where are the other eight?'], ['brede_comfrey', 'Oh. I thought I\'d got better at sewing.']], opts: [
        { name: 'Put the pencil down', usual: true, flag: 'brede_sews', line: 'Stop helping the staff. You\'ll have to fight your way through.', say: ['Then I\'d better buy thread. They\'ll send you back in pieces.'], steps: [
          { do: 'slay', foe: 'shroud_warden', name: 'A Gentleman of the Door', title: 'No Longer Informed', size: 1.2, trait: 'debt', at: 'throne_antechambers', where: 'way', label: 'Face the doorman without special treatment', rise: 'No card? We\'ll learn as we go. Every hit earns you a harder one!', fall: 'Should\'ve said where it hurt...' } ] },
        { name: 'Go on writing', flag: 'brede_writes', line: 'Let the staff put guests at ease and lead them upstairs.', say: ['I\'ll write that you\'re tired. They know just what to do for that.'], hour: 'Evenings, when I have finished writing.', book: 'Brede still writes her guest cards. The staff upstairs know just how to coax a tired traveller up the stairs.' } ] } ],
    end: ['I wanted to spare them the stitching. Should have asked where they went.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Handle With Care', slot: 'amulet', text: 'It is the card about you. On the back two things are crossed out, because they were nobody else\'s business.' } },
    hour: 'Nights. That is when they are brought in.', after: ['How\'s the knee? Just between us this time.'], book: 'Brede put away her pencil. I met a sword instead of a welcome upstairs. She\'s bought thread in case I come back hurt.' },

  // A ferryman's wife sits in a cell with the door open, and he is afraid that she might say no.  Leaves: warm hands; one asks somebody something.  A love story between two stubborn people, with a charge of generals in it.
  // True: she has seen his boat from the slit in the wall every evening, and marked it, and thought that he only came by to look.  Believed: she is a prisoner; or she does not want him.
  // (She and Hollin Sarre came up here from Phobos after their gaoler, six years ago; c_pit counts the same. What he has to say to them is k_three.)
  { id: 'k_down', name: 'The Way Down', by: 'dray_fennick', at: 'ashwardens', need: { lvl: 88, felled: ['lower_ward'] }, flag: 'mag_home',
    offer: ['Tell my wife there\'s a boat waiting below the castle.', 'Mag\'s in the pits. Six years since her old cell was opened.', 'I row people up for free. I\'ve never asked if she\'d like a ride down.', 'Scared she\'ll say no, I suppose.'],
    yes: 'I\'ll tell Mag you\'re here.', no: 'She should hear it from you.',
    steps: [
      { do: 'follow', at: 'oubliettes', label: 'Search for Mag by the second pit {n}/{of}', signs: [['v_ink_tally', 'Tally marks in groups of five end at the door.'], ['t_hanging_cage', 'A nest fills the open lock. Four chicks have fledged here.'], ['t_wall_window', 'More marks line the window slit. Beneath each is a tiny drawing of a boat.']] },
      { do: 'lead', who: 'mag_fennick', at: 'oubliettes', to: 'end', label: 'Lead Mag Fennick out to the landing', lines: { up: 'Sorry if I sound odd. I\'ve something tucked in my cheek.', on: ['We came looking for our gaoler. I thought I should stay in case he returned.', 'Dray\'s a quiet man. He says his piece once and then he rows.'], fear: 'Generals again! They\'ll charge anything. Routed a mop last week.', out: 'Daylight on my hands. When did all those lines get there?' } } ],
    end: ['She asked the fare down. Never had anyone ask me that.', 'Told her it\'d cost a wedding ring.', 'She\'d kept it inside her cheek all six years. Safe from thieves.', 'It was still warm when she put it in my hand.'],
    pay: { gold: 1, xp: 2, thing: { name: 'It Was a Spoon', slot: 'ring', text: 'She has opened two doors with it, and only went out by one of them. The bowl is worn to the shape of her thumb.' } },
    hour: 'Dusk, and after. The boat is out then.', after: ['She talks the whole trip now. I\'ve learnt to row slowly.', 'Swallowed that ring twice, she says. Won\'t hear another question.'], book: 'Mag marked each night she saw Dray\'s boat. He\'s rowing her home now, with six years of catching up to do.' },

  // A surveyor needs nine feet of rope to get out by the chimney, and somebody steals it from him.  Leaves: a lump in the throat, and tidiness.  A tale about arithmetic, with a gate coming down in it.
  // True: he has cut it off himself, two inches at a time, to tie a name to each of the dead; and there will always be one more who wants a label.  Believed: there is a thief.
  { id: 'k_string', name: 'Two Inches a Name', by: 'magnus_pace', at: 'ashwardens', need: { lvl: 88, done: ['k_sit'], felled: ['lower_ward'] },
    offer: ['Find me nine feet of rope. That\'s how far short my escape line falls.', 'Used to reach the floor. Now I can\'t grab it sitting down.', 'Someone\'s been cutting bits off. I\'d like to see home again.', 'Try the gatehouse. They only use theirs to hold the gate up.'],
    yes: 'I\'ll get your nine feet.', no: 'Try stretching first.',
    steps: [
      { do: 'hold', what: 'p_portwinch', at: 'lower_ward', where: 'way', sec: 40, label: 'Hold the gatehouse and cut nine feet free', lines: ['The gate drops an inch. Its owners have noticed.', 'One foot to go. The gate groans louder than the guards.', 'Nine feet exactly. The gate lands on three men. They all fit.'] },
      { do: 'find', what: 'v_oss_tags', n: 3, as: 'read', at: 'ashwardens', label: 'Track down the missing rope {n}/{of}', lines: ['A skull rests on a shelf, name tag tied neatly to its jaw.', 'Another skull. Two inches of string cut from a length of rope.', 'Fifty-four names. Two inches each. Magnus used his whole way out.'] } ],
    home: true, end: ['There! I can reach the end without even standing up.', 'They brought another body in last night. Poor sod needs a tag.', ['it', 'Magnus reaches for his scissors.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Inches of Good String', slot: 'ring', text: 'He had put it by for you, with a label. He has left the label blank, and says that there is no hurry.' } },
    hour: 'Noon. That is the only time I can see the end of it.', after: ['Still reaches if I stretch both arms.'], book: 'Magnus could reach his escape line for one evening. Then another dead man needed two inches of rope to keep his name.' },

  // Isel, who gets up for nobody, has been brought her other boot, and goes out for water, so that a girl who has run for four years may sit down.  Leaves: pride, and then a cold place in the row.  The other half of k_sit, and it costs somebody his life.
  // True: it is safe to sit down as long as somebody is there who will say it; and while she was out, nobody was.  Believed: now all is well.
  { id: 'k_shod', name: 'Two Buckets', by: 'isel_dunn', at: 'ashwardens', need: { lvl: 95, done: ['k_sit', 'k_boots'] }, flag: 'isel_up',
    offer: ['Tib\'s carried both water buckets for four years. She\'s afraid to sit down.', 'I\'d take a turn, but you can\'t manage stairs with one boot.', ['hero', 'I brought your other boot.'], 'That was a rotten thing to do to an old friend.'],
    yes: 'Lace it up. I\'ll help.', no: 'I could put it back.',
    steps: [
      { do: 'carry', what: 'v_barr_bucket', name: 'two buckets of water', both: true, who: 'isel_dunn', at: 'lower_ward', where: 'gate', to: 'end', label: 'Carry water with Isel. Stops {n}', lines: { up: 'Grab the other end. Walk like you\'ve got a sleeping friend between you.', down: ['Lower it. Kill that thing. Pick it up. In that order.', 'That\'s Rufus\'s bath we\'ve spilled. He\'s waited since spring.', 'Thirty winters on my arse! I\'m staying on my feet for this!'], out: 'Hear those steps? Both mine. I\'d forgotten how they sound.' } },
      { do: 'stay', who: 'tib_swale', at: 'ashwardens', sec: 18, label: 'Sit with Tib during her break', lines: [['tib_swale', 'Only sitting for a min...'], ['it', 'A red gleam passes slowly over every face by the fire.'], ['tib_swale', '...ute. Oh, I could get used to this.']], then: [['it', 'A stranger sits between Magnus and Lew. Ash settles on his lashes.']] } ],
    home: true, end: ['He came in while I was fetching water. Just wanted to warm a foot.', 'There was nobody here to tell him to stand.', ['tib_swale', 'We\'ve agreed to take turns. I walk when Isel sits and she walks for me.'], 'At noon Tib tells me to get up. Every day.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Small Stone', slot: 'ring', text: 'It sat in her boot for one afternoon, and has got thirty-nine people across.' } },
    who: 'tib_swale', hour: 'Mornings. Isel has the afternoons.', after: ['After thirty years of rest my feet are furious with me.'], book: 'Isel put both boots on. She and Tib take turns carrying water and making sure the other gets up from the fire.' },

  // =========================================================================================== up through the house: who sits at the gates, and what lies about
  // An archer has orders to miss the hero, and asks whether he might hit something else, only once, so as not to forget how.  Leaves: a grin, and one would like to buy him a drink.  A fight with a turnip on one's head.
  // True: he has never hit anything in his life. Since the order came nobody on the wall does, and it has been his best year.  Believed: a master of his craft is being humiliated.
  // (The order is quite real. Nobody asks who signed it.)
  { id: 'k_miss', name: 'Orders to Miss', by: 'cob_nebb', at: 'lower_ward', need: { lvl: 87 }, flag: 'cob_misses',
    offer: ['Stand still, please. The archers have orders to miss you.', 'Mind the axes. They got different orders.', 'I was the finest shot on this wall. Now I\'m paid to miss.', 'Let me hit something for old times\' sake. You hold the turnip.'],
    yes: 'Aim high, sweetheart.', no: 'Pick a different target.',
    steps: [
      { do: 'hold', who: 'cob_nebb', where: 'way', sec: 30, label: 'Balance the turnip and fend off attackers', lines: ['Chin up. My wife used to do this. Once.', 'Warning shot! For the gate! Mind that axe!', 'Got him! Oh, that was your kill. Mine was going that way.'], then: [['it', 'Behind the archer a bucket falls over with a clang.']] },
      { do: 'follow', label: 'Find where Cob\'s arrows went {n}/{of}', signs: [['v_barr_bucket', 'An arrow sticks out of the bucket. Behind Cob.'], ['v_barr_wall_door', 'Another pins a hat to the guardroom door.'], ['v_barr_block', 'His old practice target is pristine. The bullseye holes are painted on.']] } ],
    home: true, end: ['You\'ve seen the target, then.', ['hero', 'Fine brushwork. The holes look deep.'], 'I cried when the orders came. They thought it was shame.', 'Now everyone misses and I\'m the best on the wall.', 'Finest year of my career.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Turnip, Unharmed', slot: 'helm', text: 'It stood on your head through a whole fight and was never in the slightest danger. He asks you to say that it was close.' } },
    hour: 'Any. Do not give me a bow. Give me something to call out.', after: ['Missed four times today. Serjeant shook my hand.'], book: 'Cob\'s never hit a target. With orders to miss me, he\'s finally the best shot on the wall.' },

  // A gravedigger cannot keep a general down, and has not slept himself since the thaw.  Leaves: one would like to lie down.  A comedy of rank, for a braggart and a tired man.
  // True: they are buried standing, so as to be able to salute, and in all that time nobody has told them to lie down; and it is the gravedigger who needs it most.  Believed: they are restless.
  { id: 'k_general', name: 'General Vey Gets Up', by: 'esk', at: 'oubliettes', need: { lvl: 88 },
    offer: ['Bury General Vey for me. He\'s up demanding a horse again.', 'Regulations say all forty generals must be buried standing, ready to salute.', 'I\'ve planted him four times since the thaw. I need some sleep.', 'Find a way to keep him in the ground.'],
    yes: 'I\'ll tuck him in.', no: 'Try giving him the horse.',
    steps: [
      { do: 'slay', foe: 'grave_lord', name: 'General Ossian Vey', title: 'Four Times Risen', size: 1.35, trait: 'hides', with: 'grave_pike:4', where: 'side', label: 'Defeat General Ossian Vey', on: [['it', 'His guards present arms. The last guard presents the only arm he\'s got.']], rise: 'Stand still! I\'ll come up through your boots!', fall: 'A frontal assault! At last! Permission to lie down?' },
      { do: 'find', what: 'v_bell_grave', as: 'dig', where: 'side', label: 'Dig a grave long enough to lie in', lines: ['Six feet long, for a change. Just deep enough for a pillow.'], then: [['it', 'Vey takes his gloves off and climbs in without help.']] },
      { do: 'wait', places: 1, label: 'Clear one area and let the general rest' } ],
    end: ['Quiet as a grave apart from the snoring.', 'Word\'s got round. Thirty-nine generals sitting in line for the same treatment.', 'Marked out forty-one beds. Funny, that.'],
    pay: { gold: 2, xp: 2, thing: { name: 'At Ease', slot: 'shoulders', text: 'Nobody had ever said it to him. The epaulettes have not heard yet.' } },
    hour: 'Mornings. In the afternoon I have generals.', after: ['Next man wants a view. Hasn\'t got a head, but I said yes.', 'Bed forty-one\'s mine. Just trying it for size.'], book: 'All forty generals lie at ease. At the end of the row, still in his boots, Esk snores louder than the lot.' },

  // A gaoler who locked two people in and walked away stands outside their open door with three blankets, and cannot go in.  Leaves: one laughs, and then it is worse. The choice hurts: to be forgiven for the wrong thing, or believed.  A farce about a confession.
  // True: he locked it, from habit, and they have been calling for him so loudly that the warder of the pits has come to fetch him.  Believed, by Hollin: he was dragged away, and has now been saved.
  // (Begins in Phobos, c_pit. Mag may be in her boat already, so nobody here speaks to her.)
  { id: 'k_three', name: 'Three Blankets', by: 'garrick_pell', at: 'oubliettes', need: { lvl: 88, flag: ['pit_three'] },
    offer: ['I found Hollin. He\'s in that cell, waiting for news of me.', 'Remember the pit in Phobos? I locked them in. They came to rescue me.', 'I\'ve brought the blankets. Every time I reach for the door, my hand shakes.', 'Will you knock? I\'ve only ever turned the key.'],
    yes: 'I\'ll knock for you.', no: 'You should do this yourself.',
    steps: [
      { do: 'meet', who: 'hollin_sarre', label: 'Knock on Hollin\'s open door', lines: ['Come in! Is there news of Pell? They dragged him away!', ['hero', 'Corbin\'s right outside.'], 'They let him go! Knew they\'d get sick of my shouting every Monday!'] },
      { do: 'slay', foe: 'turnkey', name: 'The Warder of Mondays', title: 'Has Had Complaints', size: 1.3, trait: 'fumbles', where: 'way', label: 'Defeat the warder drawn by the shouts', rise: 'Which bastard is Pell? Monday after Monday! Damn it, dropped my keys again!', fall: 'Tell them I\'ve gone missing too.' },
      { do: 'listen', who: ['garrick_pell', 'hollin_sarre'], where: 'gate', label: 'Listen to Pell\'s confession', lines: [['hollin_sarre', 'We did it! We saved our gaoler!'], ['garrick_pell', 'I walked out, Hollin. Turned the key on you without thinking.'], ['hollin_sarre', 'Look at his eyes. Imagine what they did to make him say that.'], ['garrick_pell', 'Nobody laid a finger on me.']] },
      { do: 'choose', title: 'Hollin looks at you', lines: [], opts: [
        { name: 'Say nothing', usual: true, line: 'Let Hollin believe the guards took Pell by force.', say: [['hollin_sarre', 'Come sit by me. I\'ve kept a bowl warm for you.']] },
        { name: 'Say that it is true', flag: 'pell_believed', line: 'Confirm that Pell locked the door himself and walked away.', say: [['hollin_sarre', 'Without thinking.'], ['it', 'Hollin clears the second bowl away. He washes it in silence.']], end: ['Hasn\'t spoken to me since. Still made room on the bunk.', 'I\'ve got the side by the door. Wide open. Bloody freezing.'], hour: 'Nights. Somebody has to see that the door stays open.', book: 'Hollin knows who left him locked in the pit. He kept the blanket and made space for Pell beside the open door.' } ] } ],
    home: true, end: ['Four times I\'ve confessed. He keeps patting my hand.', 'I locked up out of habit last night. He said I was getting better.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Third Blanket', slot: 'shoulders', text: 'A little damp at one end. It was for old Mag. She says that she has a husband for that.' } },
    hour: 'Nights. With the door open. Hollin sees to the door.', after: ['It\'s a different door when you sleep on the inside.'], book: 'Pell told the truth four times. Hollin blames the men he thinks forced that confession out of him.' },

  // A man has worked the bellows for thirty years and would like to know where his breath goes; at noon he has a cup of water.  Leaves: one breathes out, and notices. Terrible. The choice hurts.  A horror story about a kind man.
  // True: it does not go to the fires. It goes to four thousand suits of armour with somebody in them, and every noon a row of them goes out.  Believed, by him: something useful.
  { id: 'k_breath', name: 'Where the Breath Goes', by: 'hamm_brisk', at: 'castle_armoury', need: { lvl: 89 },
    offer: ['Find out where my bellows send all this air, would you?', 'Thirty years working this handle. I only stop for water at noon.', 'A man tickled me once. Someone upstairs yelled that a light went out.', 'Follow the pipe. Tell me it\'s doing somebody some good.'],
    yes: 'I\'ll trace the air pipe.', no: 'Better leave it alone.',
    steps: [
      { do: 'follow', label: 'Follow the bellows pipe {n}/{of}', signs: [['v_bell_launder', 'The pipe runs straight past the furnaces.'], ['h_armour_stand', 'It ends in the armour racks. Every pull lights a pair of eyes.'], ['v_barr_racks', 'Four thousand iron chests rise together. Four thousand fall.'], ['h_armour_stand', 'Behind them stand rows of empty suits. Each bears the same chalk mark. Noon.']] },
      { do: 'choose', where: 'gate', title: 'Hamm asks where it goes', lines: [['hamm_brisk', 'What\'s up there? Am I doing any good?']], opts: [
        { name: 'It keeps them breathing', usual: true, flag: 'hamm_knows', line: 'He\'ll learn what happens every time he stops to drink.', say: ['Every time? Even at noon? Work the bellows for me. I need to see.'], steps: [
          { do: 'hold', what: 'v_bell_furnace', where: 'gate', sec: 45, label: 'Work the bellows while Hamm checks', lines: ['Pull in. Push out. Four thousand breaths weigh on the handle.', 'The men charging you are breathing the air you pump.', 'Hamm returns bareheaded, cap pressed flat against his chest.'] } ] },
        { name: 'It keeps a fire in', flag: 'hamm_rests', line: 'Let him keep his break. A row of soldiers will die each noon.', say: ['I hoped it was a fire. I like to think of someone getting warm.'], end: ['There\'s the noon bell. Time for my water.'], hour: 'Not at noon. That is mine.', book: 'I told Hamm the bellows fed a fire. He still stops for water at noon. Another row of armour goes dark.' } ] } ],
    home: true, end: ['I walked down the line and told them my name.', 'One man raised his hand as I went by.', 'Might\'ve been the draught.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Cup on a Chain', slot: 'amulet', text: 'Thirty years, once a day, and always lukewarm. The chain is just too short to reach the handle.' } },
    hour: 'I cannot get away. Put me down for here.', after: ['Keep talking. I can listen while I pump.'], book: 'Hamm knows what happens to the soldiers at noon. He drinks with one hand on the bellows now.' },

  // A cook sends up dinner for two every evening, and one of the plates comes back clean; she would like to know who that is.  Leaves: a laugh, and then the thought of a man washing up.  A detective story in a kitchen where the guests eat the staff.
  // True: he scrapes it out of the window, which he can reach from where he sits, and washes it in the bowl on the tray, so that she shall not be hurt. The ravens are very fat.  Believed, by her: at last somebody with an appetite. (Nobody says for whom the second plate is laid. Nobody says who does the washing up.)
  { id: 'k_plate', name: 'A Pleasure to Cook For', by: 'marrow_gell', at: 'great_hall', need: { lvl: 90 },
    offer: ['Take this tray upstairs before they eat another footman.', 'Four hundred guests and they\'d rather have him raw than taste my gravy.', 'Upstairs I serve two. One barely touched, the other spotless.', 'Wait by the hatch. Find out who appreciates my cooking.'],
    yes: 'I\'ll take the tray.', no: 'I\'m keeping all my limbs.',
    steps: [
      { do: 'carry', what: 'v_mill_dish', name: 'dinner for two', rule: 'whole', to: 'end', label: 'Carry dinner for two to the hatch intact', lines: { up: 'Two plates, two glasses, one pie. Four hundred mouths stop chewing to watch.', hurt: 'Crust\'s cracked. Turn the good side towards the guests.', out: 'The rope draws taut. A hand takes the tray through a high window.' } },
      { do: 'follow', where: 'end', label: 'Examine the returning tray {n}/{of}', on: [['it', 'A little before midnight the rope starts moving again.']], signs: [['v_mill_dish', 'One small forkful missing from the first plate.'], ['v_barr_mess', 'The second plate gleams. A soap bubble clings to the painted rim.'], ['v_oss_line', 'A damp cloth folded into quarters. A tiny V stitched in the corner.'], ['beast_raven', 'A raven wedged in the hatch. Pie crust lines its beak.']] } ],
    home: true, end: ['Did someone enjoy my pie?', ['hero', 'Every crumb on that second plate\'s gone.'], 'Double portions tomorrow, then!', 'It\'s a pleasure to cook for someone with a decent appetite.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Raven, Overfed', slot: 'shoulders', text: 'A dinner a night for twenty-two years, and not one of them was meant for it. It will not get off.' } },
    hour: 'After the washing up. There is one plate less than you would think.', after: ['Spotless again! You\'d think they had hollow legs.'], book: 'Someone upstairs washed the second plate after feeding the ravens. Marrow\'s doubled the portions. The birds can barely walk.' },

  // The Librarian files everything that was ever asked for, and cannot find what he asked for himself, when he was seven.  Leaves: one would like to be forgiven by somebody without its being mentioned.  A story about filing, with a dead man up a ladder.
  // True: he asked for a place among books, and one fell vacant; the daughter of the man who had it found the letter as soon as she could read, and put it where he would never look.  Believed: it is lost, and perhaps nothing happened.
  { id: 'k_vacancy', name: 'A Vacancy Has Arisen', by: 'aurel_sparrow', at: 'ancient_library', need: { lvl: 91 },
    offer: ['Help a librarian find his own letter, would you?', 'I filed every request in this room. Mine\'s missing from the S shelf.', 'I was seven. I\'ve forgotten what I asked Velscour to give me.', 'I\'d like to know if I owe anyone an apology.'],
    yes: 'I\'ll search the stacks.', no: 'Let the past rest awhile.',
    steps: [
      { do: 'find', what: 'v_ink_shelf', n: 2, as: 'read', where: 'way', label: 'Search the library shelves {n}/{of}', lines: ['C for children. The aisle stretches farther than you can see.', 'L for ladder. An invoice for a new one, followed by a complaint.'] },
      { do: 'slay', foe: 'bone_tallyman', name: 'Old Marl', title: 'Post Not Vacant', size: 1.2, trait: 'tether', where: 'way', label: 'Break the tether and defeat Old Marl', rise: 'I\'m tied to this ladder till I retire! Watch that third rung!', fall: 'Has somebody taken my post?', then: [['it', 'Under M, a child\'s folded letter stands perfectly straight.']] },
      { do: 'letter', hand: 'child', from: 'Aurel Sparrow, aged seven', text: 'Sir. I am seven and I can carry four books. I would like to live where there are books and nobody shouts. I can sweep as well.\n\nAurel Sparrow', back: 'Certainly. The librarian has just fallen off his ladder. V.' },
      { do: 'meet', who: 'ysenne_marl', where: 'far', label: 'Ask Ysenne Marl about the letter', lines: [['ysenne_marl', 'That was my father. Fell off a brand new ladder. I was four.'], ['ysenne_marl', 'His replacement was seven. Stood on an atlas to cook for me.'], ['hero', 'You hid his letter under M.'], ['ysenne_marl', 'As soon as I could read. Aurel never finds a book out of place.']] } ],
    home: true, end: ['Well? Do I owe anyone an apology?', ['ysenne_marl', 'Your letter was under M, Aurel. I moved it.'], 'Ysenne? You\'re the only Marl left.', ['ysenne_marl', 'You burnt my porridge for a year. I kept quiet about that too.']],
    pay: { gold: 1, xp: 2, thing: { name: 'Gloves for a Tall Ladder', slot: 'gloves', text: 'He has been up and down it for forty years, and has never asked why the third rung is of a different wood.' } },
    hour: 'Before the shutters are opened. I have never slept much.', after: ['Forty years later she\'s asked me for porridge again.'], book: 'Aurel got his library when Ysenne lost her father. She hid the letter from the little boy who stepped onto an atlas to cook her breakfast.' },

  // A lad who was a third of a chimera until a hero cut it up wants the goat back, and she has found somebody else.  Leaves: one looks at the needle, and at one's own neck.  A divorce with three heads.
  // True: she steered, she arranged it all, and she has already found two others; what they had together was dreadful, and they miss it, and do the unspeakable thing.  Believed: three victims have been set free.
  { id: 'k_middle', name: 'The Man in the Middle', by: 'wil_rook', at: 'castle_menagerie', need: { lvl: 92 }, flag: 'goat_in_the_middle',
    offer: ['Find our goat. We used to share a skin, the hound, her and me.', 'Then a hero came by swinging. Three necks make a tempting target.', 'Nobody thought to ask whether we liked each other.', 'Hound\'s in his basket. Goat\'s gone off somewhere with my coat.'],
    yes: 'I\'ll hunt for hoofprints.', no: 'Enjoy the elbow room.',
    steps: [
      { do: 'follow', label: 'Track the goat through the cages {n}/{of}', signs: [['v_den', 'Three dips in the straw. Armprints stretch out from the middle one.'], ['v_oss_tags', 'A chewed cage sign reads "Eats anyth".'], ['v_ink_stair', 'Hoofprints climb the stairs, cross a shelf and continue upside down.']] },
      { do: 'slay', foe: 'graft_man', name: 'The Goat, and Two Others', title: 'Newly Attached', size: 1.5, trait: 'shell', where: 'far', label: 'Break the new trio apart', rise: 'Three hides thick! Nothing\'s coming between us this time!', fall: 'The goat suggested it...', then: [['hero', 'Which end of this wreck was steering?'], ['it', 'The goat meets your eyes and chews.']] } ],
    home: true, end: ['Another man in my coat! What did she see in that corpse?', 'She\'s come home. We sleep in a heap but it feels draughty.', ['it', 'The goat drops a threaded needle at Wil\'s feet.'], 'I\'m the only one with thumbs. They\'re both looking at me.'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Coat for Three', slot: 'chest', text: 'Two of the necks are sewn up. On one of them a stitch has been undone again, in case.' } },
    hour: 'Feeding times. All three of us are up then.', after: ['Mind the seam. It\'s only tacked together.', 'She won\'t admit she missed us. She\'s eaten my hat instead.'], book: 'Wil stitched the three of them back into one coat. The goat supplied the needle and took the middle.' },

  // In the Treasury stands a jar with somebody's singing voice in it, given in return for a cold; it comes from the Hollow.  Leaves: one has laughed, and would like to have heard one's own mother sing once more.  A fight with a very bad singer under one's arm.
  // True: her mother gave it so that she need not sing alone, the Sunday she was so afraid of, and has no idea what else she bought with it; and it was dreadful, and he wrote down that it was good.  Believed, by Halla all her life: she had been lucky, and her mother was cross.
  // (It is the cold that kept her in bed on the day of the weir: hollow.js, h_forty. She says once, plainly, that none came back; nobody says what follows from it. Remembered: halla_voice.)
  { id: 'k_cold', name: 'In Return for a Cold', by: { thing: 'v_ink_jar', where: 'side', line: 'A sealed jar hums a tune you almost recognise.' }, at: 'treasury_velscour', need: { lvl: 94 }, flag: 'halla_voice',
    offer: ['Red ink records the bargain. One fine singing voice for a common cold.', 'A woman\'s note reads "My little girl\'s meant to sing alone on Sunday."', '"She\'s terrified. Give her a cold instead. Take my voice."', 'The seal bears the crest of Herrington Hollow.'],
    yes: 'I\'ll take it back home.', no: 'Leave the cork in.',
    steps: [
      { do: 'carry', what: 'v_ink_jar', name: 'somebody\'s voice', rule: 'whole', where: 'side', to: 'end', label: 'Carry the voice safely out of the Treasury', lines: { up: 'The humming swells. Two notes in and it\'s already off key.', hurt: 'A high note escapes a crack. A guard drops his axe.', out: 'A whole battle and only the one tune. It never quite finds the ending.' } },
      { do: 'give', who: 'npc_chorus', what: 'the jar', at: 'herrington_hollow', label: 'Return the voice to Sister Halla', lines: [['npc_chorus', 'That\'s my mother\'s hand on the label.'], ['npc_chorus', 'Sunday morning I woke up sneezing. Missed my first solo.'], ['npc_chorus', 'The choir went to the weir without me. Nobody came back.'], ['hero', 'He called her voice fine.'], ['npc_chorus', 'She could clear the street of dogs before the second bar.'], ['it', 'Halla draws the cork. An appalling voice sings the whole song through.']] } ],
    end: [['npc_chorus', 'She stopped humming over the washing. I thought she was cross with me.'], ['npc_chorus', 'All these years I thought I was just lucky.'], ['npc_chorus', 'Cork it quick. There\'s enough left for another Sunday.']],
    pay: { gold: 2, xp: 2, thing: { name: 'One Voice, Good', slot: 'amulet', text: 'The label from a jar. He put down good, and meant it: when guests stayed too long, he used to take the cork out.' } },
    who: 'npc_chorus', hour: 'Sundays. I bring somebody with me.', after: [['npc_chorus', 'I let her sing on Sundays. All the dogs run indoors.']], book: 'Halla\'s mother traded her voice for the cold that kept Halla away from the weir. Now she sings in the Hollow again, gloriously off key.' },

  // Thirty-nine odd boots stand at the edge of a drop, and whoever leaves one there gets across.  Leaves: one looks at one's own small customs.  A tale about faith, told with a pebble and one vain man.
  // True: the first of them took hers off because of a stone, and forgot it; the next one thought that it was done like that.  Believed, by all: it is the boot. (Nessa Wragg knows. The first is Isel Dunn. k_shod.)
  { id: 'k_boots', name: 'The Custom of the House', by: { thing: 'v_barr_boots', where: 'way', line: 'A row of mismatched boots lines the edge of the ledge.' }, at: 'bone_blood_spires', need: { lvl: 95 }, flag: 'first_boot',
    offer: ['Thirty-nine toes point at the drop. No two boots make a pair.', 'The row starts again seven yards beyond the gap.', 'At your feet is space for one more boot, exactly your size.'],
    yes: 'Leave a boot and cross.', no: 'I\'ll keep mine on.',
    steps: [
      { do: 'follow', label: 'Trace the custom to the first boot {n}/{of}', signs: [['v_barr_boots', 'A footman\'s boot. Beside it, chalked instructions. "Leave one here."'], ['v_barr_boots', 'A laundry shoe. "Fellow ahead did it and got across."'], ['v_barr_boots', 'A boot signed I. Dunn. No instructions. Just a pebble inside.']] },
      { do: 'slay', foe: 'casket_hand', name: 'The Man Who Kept Both', title: 'Well Shod', size: 1.15, trait: 'runs', where: 'far', label: 'Catch the man who climbed out of the drop', rise: 'Two good boots! Watch how fast I can run in them!', fall: 'Tell me the leather\'s still good.' },
      { do: 'meet', who: 'nessa_thorne', where: 'far', label: 'Ask Nessa about the boots', lines: [['nessa_thorne', 'One foot bare. Good. I never trust anyone who keeps both boots.'], ['nessa_thorne', 'Thirty-nine left a boot. Thirty-nine made it. One man kept the pair.'], ['hero', 'We had a little talk about that.'], ['nessa_thorne', 'Lovely stitching on those boots, wasn\'t it?']] } ],
    end: [['hero', 'Traded mine for Isel\'s. She was shaking out a pebble.'], ['nessa_thorne', 'Best keep that bit to yourself.']],
    pay: { gold: 1, xp: 2, thing: { name: 'Not Quite a Pair', slot: 'boots', text: 'One of the two is from the ledge. It is not yours, but it has got somebody across before.' } },
    who: 'nessa_thorne', hour: 'When it blows. Somebody has to say where to.', after: [['nessa_thorne', 'One fellow turned back for his other boot. Fell twice.']], book: 'I traded a boot for Isel Dunn\'s. Thirty-nine travellers copied a woman who stopped to shake out a pebble.' },

  // The second viola would like to hear the last page once, which is only played for somebody who comes back and has won.  Leaves: one bleeds on a carpet and is applauded for it.  A concert with a man in it who has orders to lose.
  // True: nobody in that house thought that it would ever be needed, and they had all practised it in secret, each a different bar.  Believed: they are playing the guests to the slaughter, and do not mind.
  // (The one appearance of the Officer of the Gate after l_through. With directly_knew, a man who was sent a thousand years ago is told that he may stop.)
  { id: 'k_last', name: 'The Last Page', by: 'florian_hush', at: 'throne_antechambers', need: { lvl: 97 },
    offer: ['Save your applause. This part just gets you through the door.', 'Our last page is for the guest who wins and walks back out.', 'Nineteen went up. Eleven slipped back through the kitchen. We\'ve never played it.', 'Come back this way if you win. I\'d love to hear how it ends.'],
    yes: 'I\'ll come back for the music.', no: 'Hold the tune for now.',
    steps: [
      { do: 'stay', who: 'florian_hush', sec: 16, label: 'Hear the quartet play you in', lines: [['it', 'Four bows move in perfect time. Four pairs of eyes watch your knees.'], 'The last guest waved. Took me a while to realise they wanted help.'] },
      { do: 'slay', foe: 'uc_footman', name: 'The Officer of the Gate', title: 'Has orders to lose, again', size: 1.3, trait: 'loses', where: 'far', label: 'Defeat the officer to the quartet\'s music', on: [['it', 'An officer salutes with a borrowed arm. It\'s half a beat late.']], rise: 'Sewn up just in time for another bloody defeat! Go on, hit me!', fall: 'I let you win! Right on the beat! Put that in the report!', then: [['it', 'Polite applause. The needle\'s through his sleeve before he stops twitching.']] },
      { do: 'guardian', at: 'throne_above', label: 'Defeat Velscour at the throne' },
      { do: 'stay', who: 'florian_hush', at: 'throne_antechambers', sec: 14, label: 'Return to hear the quartet\'s final page', lines: [['it', 'The screen is gone. All four musicians are on their feet.'], 'Wait! Where do we start? Who\'s got the page? Nobody breathe!', { if: 'directly_knew', who: 'directly', say: 'Is the gentleman up? I\'m his relief. The egg\'s getting cold.' }, { if: 'directly_knew', who: 'hero', say: 'He\'s up. Take a seat. You\'ve earned it.' }] } ],
    home: true, end: ['Twelve bars of music. We started on four different ones.', 'Such a cheerful tune. We\'d each practised a different bit in secret.', 'You bled through both performances without once asking us to stop.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Last Page', slot: 'offhand', text: 'The corner was bent back so often, to see whether it would be tonight, that it has come off.' } },
    hour: 'Evenings. It is me you do not hear. Nobody will know that I am gone.', after: ['They want to scrub out the blood. We said it\'s part of the score.'], book: 'I came back through the front door. The quartet finally played their victory tune. They open with it now.' },

  // =========================================================================================== Tessariel's Keep, and out from there. It is over. Somebody has to do the nights.
  // The woman who keeps the Chronicle finds that the hero has died once more often than got up, and will not round.  Leaves: one goes to bed.  A tale about bookkeeping, one's own first corpse, and sleep.
  // True: the first time one lay still, let it happen, and was called back; nobody ever got up. So one meets oneself, and has to let the blow land, and then it is done once, properly, out of a bed.  Believed: something is lying about out there that has to be killed.
  // (To be known only when the long line is over: l_hands and l_tuesday have told it. Nothing here says who called.)
  { id: 'k_short', name: 'It Does Not Come Out', by: 'millicent_rule', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['My tally of your deaths is one higher than my tally of your returns.', 'I\'ve checked four times. My arithmetic is sound.', 'Somewhere on the March, there\'s still a part of you lying down.', 'Please go and fetch yourself.'],
    yes: 'I\'ll take a look at me.', no: 'Round it down for once.',
    steps: [
      { do: 'slay', foe: 'night_wraith', name: 'The One Under Your Cloak', title: 'Has not got up', size: 1, must: 'struck', at: 'veilscar_march', where: 'side', label: 'Let your double hit you once', on: [['it', 'Your old shirt. The marks of the altar straps around both wrists. Your face.']], rise: 'Let it be me.', fall: 'Has morning come?', then: [['hero', 'Plenty of time. You can sleep.']] },
      { do: 'stay', who: 'polly_down', at: 'tessariels_keep', sec: 22, pose: 'lie', label: 'Sleep in your own bed at the Keep', lines: ['Far bed\'s yours. Fresh sheets. Only visitor so far was a goose.', 'Off with those boots. Yes, both.', ['it', 'Geese quarrel in the dark. When you open your eyes, the room is bright.']] } ],
    home: true, end: ['Rose this morning under your own power. Pillow crease on left cheek.', 'The first time someone had to call you back. Today you chose to rise.', 'The numbers balance.', ['polly_down', 'And breakfast is getting cold.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The First Crease', slot: 'shoulders', text: 'A blanket, slept in once. Polly Down has been told to iron it, and has not heard.' } },
    hour: 'Midnight. Somebody has to change the date.', after: ['Slept till ten. I\'ve put that in the record too.'], book: 'I let the part of me that stayed on the altar rest. This morning I woke up on my own in a bed at the Keep.' },

  // Two of the glazier's lads have climbed out of a window to a light in the wasteland, and he wants it put out before the third one goes.  Leaves: one leaves a lamp on, a long way from the house.  A ghost story in which the haunted house is the bait.
  // True: they have found nine house fronts without houses, and light the windows every evening, so that what is out there eats at number six and not at the Keep. It has had one of them.  Believed: something out there lures people.
  { id: 'k_third', name: 'The Third Assistant', by: 'gervase_quarrel', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['Put out that light across the March before I lose another assistant.', 'First lad climbed through the window to reach it. Second went after him.', 'I bricked it up. Now my third lad\'s asking for a hammer.'],
    yes: 'I\'ll investigate the light.', no: 'Let him look for himself.',
    steps: [
      { do: 'follow', at: 'veilscar_march', label: 'Track the distant light {n}/{of}', signs: [['v_barr_mess', 'An open lunch tin holds a crust of bread and three fingers.'], ['house_cottage_b', 'Nine houses line the road. Nothing behind them but wooden props.'], ['t_candle_floor', 'A freshly trimmed wick in every false window.']] },
      { do: 'meet', who: 'hob_lacey', at: 'veilscar_march', where: 'far', label: 'Ask Fergus who keeps the candles lit', lines: ['It\'s just us. We\'ve been putting lights in the windows.', ['hero', 'Why light empty houses?'], 'Something out there feeds where it sees a light. Better here than the Keep.', 'Joss used to do the even numbers. I\'m on my own now. Lend a hand?'] },
      { do: 'find', what: 'p_candle', n: 2, as: 'light', at: 'veilscar_march', where: 'far', wakes: 'night_wraith:2', label: 'Light the two remaining candles {n}/{of}', lines: ['The wick catches. Across the road a vast head turns.', 'All nine windows glow. Something draws a long breath.'] },
      { do: 'hold', who: 'hob_lacey', at: 'veilscar_march', where: 'far', sec: 45, label: 'Protect Fergus while the creature feeds', lines: ['Head\'s through number six. Looking for supper.', 'There go the curtains! The candle! Oh, bollocks, that\'s the whole front!', 'Full belly. Off it goes. Hold the ladder while I fix number six.'] } ],
    home: true, end: ['Did you put that light out?', ['hero', 'It\'s bait. It keeps the thing away from us.'], 'I knocked the bricks out and watched for a while.', 'Third lad\'s gone over with fresh candles. Took my lunch too.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Nobody Lives There', slot: 'amulet', text: 'A candle end from a house without a back. There are teeth marks in it. They are as wide as a door.' } },
    hour: 'Dusk. I count whether all nine come on.', after: ['Little nose prints on the glass every morning. I leave them be.'], book: 'The glazier\'s assistants light nine false windows to draw danger away from the Keep. They\'ve replaced the curtains at number six four times.' },

  // A map sheet that nobody may burn: it shows the street of a woman who was out for bread when it went.  Leaves: one checks the stove. The choice hurts, and both ways are love.  A farewell in a hall that is the wrong way round.
  // True: he is in there, does not know that he is gone, and does not know her when she comes in; and the stove was off.  Believed: she wants something out of the house.
  { id: 'k_page', name: 'Not Without Me, E. Holm', by: { thing: 'l_scroll', where: 'side', line: 'A small brass key pins down a loose page of the Map of Ash.' }, at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] },
    offer: ['The other pages are going into the fire. This one keeps getting set aside.', 'A single street runs across it. The key covers house number three.', 'In the margin someone has written "Don\'t burn this without me. E. Holm."'],
    yes: 'Look for E. Holm.', no: 'Set the page aside.',
    steps: [
      { do: 'meet', who: 'etta_holm', label: 'Find the owner of the key', lines: ['I\'d like to check I turned off the stove.', 'I stepped out for bread and the whole street vanished. My husband with it.', 'They say you can walk right into that page and find it all again.'] },
      { do: 'find', what: 'house_cottage_a', at: 'map_of_ash', where: 'far', as: 'open', label: 'Unlock the third house on the Map of Ash', lines: ['The key turns. The hallway runs in the wrong direction.'], then: [['tolly_holm', 'Come in, stranger. My wife\'s just gone for a loaf.'], ['etta_holm', 'I\'m sure she\'ll be right back, Tolly.']] },
      { do: 'choose', at: 'map_of_ash', title: 'The page is burning behind you', lines: [['it', 'The front step browns at the edges. Smoke curls into the hall.']], opts: [
        { name: 'Bring her out', usual: true, line: 'Get Etta to safety. Tolly will go on waiting for his wife.', say: [['etta_holm', 'All right. One last look at the stove, then I\'ll go.']], steps: [
          { do: 'lead', who: 'etta_holm', at: 'map_of_ash', to: 'end', label: 'Lead Etta off the burning page', lines: { up: 'He held the door for me. He used to save that for guests.', on: ['Don\'t look back. I\'ll have to, but you don\'t need to.'], fear: 'The fire\'s reached the stairs!', out: 'There. That\'s where the paper ends.' } } ] },
        { name: 'Leave her there', line: 'Let Etta stay with him as the fire closes in.', say: [['etta_holm', 'I\'ll hang up my coat. Put another cup out, will you?']], end: [['it', 'The fire stops at the last corner of the page. Two cups rest there.']], hour: 'Not this evening. I am at home.', book: 'A corner of the map survived the flames. Etta and Tolly have a light on in the third house.' } ] } ],
    end: [['etta_holm', 'He asked my name on the way out. I said I was from the bakery.'], ['etta_holm', 'I did turn the stove off.']],
    pay: { gold: 2, xp: 2, thing: { name: 'The Key to the Third House', slot: 'amulet', text: 'It fits nothing that is still there. She says to keep it on you, in case you are ever late.' } },
    who: 'etta_holm', hour: 'The early one. I am up for the bread.', after: [['it', 'One page gone from the pile. A brass pin remains.']], book: 'I got Etta out of the burning street. Her husband didn\'t recognise her. She wants me to know the stove was off.' },

  // On a plate at the end of the world stands the last house, and in it a woman cannot get a picture to hang straight.  Leaves: one laughs, and then one hears what she has known since Monday.  A domestic comedy at somebody's dinner.
  // True: it is the plate that is tilted, because somebody has begun to eat; she watched it do next door, and went to look for the hammer.  Believed: she has not noticed.
  { id: 'k_plumb', name: 'Slightly to the Left', by: 'nettie_crabb', at: 'world_eater', need: { lvl: 100, done: ['l_end'] },
    offer: ['Is my picture straight? I\'ve put up three hooks since Monday.', 'Still hangs to the left. Must be the house.', 'Would you check outside for me? Cake\'s in the oven.', 'And is that gravy coming under the door?'],
    yes: 'I\'ll check the foundations.', no: 'Looks straight enough.',
    steps: [
      { do: 'find', what: 'v_wood_block', where: 'way', as: 'dig', wakes: 'night_wraith:4', label: 'Find a wedge for Queenie\'s house', lines: ['A cork the size of a cow rolls out of a warm hollow.'] },
      { do: 'carry', what: 'v_wood_block', name: 'a cork', rule: 'whole', where: 'here', to: 'gate', label: 'Roll the cork under the tilting house', lines: { up: 'It rolls like a barrel. Smells like a very good year.', hurt: 'Something bites a chunk out of the cork and spits it back.', out: 'A firm kick wedges the cork under the left wall.' }, then: [['it', 'Next door is down to half a wall, one slipper and a pool of red.']] },
      { do: 'hold', who: 'nettie_crabb', where: 'gate', sec: 50, label: 'Protect Queenie from the fork', lines: ['Did you hear that belch? I said excuse us on behalf of the street.', 'Little more to the left. Your other left, love.', 'Perfect! Now tell number four to scream a little more quietly.'] } ],
    home: true, end: ['I knew those hooks were sound.', ['hero', 'The whole street\'s on a tilted dinner plate.'], 'I know, love. I saw the spoon take next door on Monday.', 'There goes number four with the peas. They hated peas.'],
    pay: { gold: 2, xp: 1, thing: { name: 'An Apron, Floured', slot: 'chest', text: 'In the pocket is a piece of cake. It has come out higher on one side.' } },
    hour: 'Afternoons. If it is not too noisy out.', after: ['Someone\'s tapping a glass for speeches. That buys us an hour.'], book: 'Queenie watched the neighbours vanish by the spoonful. Her cake is still rising and the picture finally hangs straight.' },

  // Among the geese stands a small black case. The Steward has heard that there is a night shift.  Leaves: one does not know which of the two was right. The choice hurts, quietly, and has a price both ways.  A comedy of service, and then not.
  // True: he is good at nights and at nothing else, and he brought her soup for six years and never once looked at her; he could feel that it was cold.  Believed: he has come for the hero.
  { id: 'k_steward', name: 'A Case Among the Geese', by: { thing: 'v_satchel', where: 'gate', line: 'The geese have allowed a little black case through without a single bite.' }, at: 'tessariels_keep', need: { lvl: 100, done: ['l_end', 'k_down'] },
    offer: [['the_steward', 'Forgive the hour. I didn\'t care to ring.'], ['the_steward', 'Nobody\'s left upstairs. I found myself laying for two again last night.'], ['the_steward', 'I do lamps, silver and difficult stains. Footmen in carpets, that sort of thing.'], ['the_steward', 'I understand you need someone on nights.']],
    yes: 'Let\'s try one night.', no: 'We\'re full tonight.',
    steps: [
      { do: 'hold', who: 'the_steward', at: 'map_of_ash', where: 'gate', sec: 45, label: 'Guard the Steward\'s trial shift on the Map', lines: ['Allow me to tend the lamps. You\'ll hardly know I\'m here.', 'Teeth approaching from your rear, if I may draw your attention to them.', 'Lamps lit. Creature in the ditch. I\'ve wiped its mouth.'] },
      { do: 'listen', who: ['millicent_rule', 'mag_fennick'], at: 'tessariels_keep', label: 'Hear Millicent and Mag in the hall', lines: [['millicent_rule', 'He\'s clean, he\'s punctual and we have four nights nobody can cover.'], ['mag_fennick', 'I spent six years in his pits. He brought the soup himself.'], ['mag_fennick', 'Looked straight past me at the wall every bloody time.']] },
      { do: 'choose', at: 'tessariels_keep', title: 'Mag Fennick asks you', lines: [['mag_fennick', 'Your house, your choice. But it\'s my door he\'ll pass each night.']], opts: [
        { name: 'Let him in', usual: true, flag: 'steward_in', line: 'Hire him for nights. Mag will hear those footsteps again.', say: [['mag_fennick', 'Then he looks me in the eye and says good evening. Every night.']], steps: [
          { do: 'meet', who: 'the_steward', at: 'tessariels_keep', where: 'gate', label: 'Ask the Steward about his first greeting', lines: ['I wished her good evening. I\'d had those words ready for six years.'] } ] },
        { name: 'Leave him outside', flag: 'steward_out', line: 'Keep him out of Mag\'s hall. Four nights will go uncovered.', say: [['mag_fennick', 'Thank you. I\'ll still see him from the window, I suppose.']], steps: [
          { do: 'meet', who: 'the_steward', at: 'tessariels_keep', where: 'gate', label: 'Tell the Steward he must stay outside', lines: ['Quite right. I\'d have kept me outside too.'] } ], end: [['the_steward', 'That lantern by the gate smokes a little. I\'ll see to it.']], hour: 'Outside, nights. I do not notice rain.', book: 'Mag can sleep without those footsteps now. Outside, the Steward trims the gate lamp with a line of geese at his heels.' } ] } ],
    end: [['the_steward', 'She told me her soup was always cold.'], ['the_steward', 'I said yes, madam. I could feel it through the bowl.']],
    pay: { gold: 2, xp: 2, thing: { name: 'White Gloves', slot: 'gloves', text: 'He took them off in case anybody should want to shake hands. They are as good as new.' } },
    who: 'the_steward', hour: 'Nights. I am not supposed to be seen.', after: [['the_steward', 'Good evening. I\'ll see myself out.']], book: 'I gave the Steward the night shift. He looks straight at Mag and wishes her good evening. Once, she answered.' },

  // In the cellar that there is not sits a knight who eats nothing and likes to be told what there was.  Leaves: hunger, and one looks round the table to see who is missing.  A good end that has a dead man under its arm.
  // True: he swore to eat when they were all in, and one man went out to see to the gate, sixty years ago, and has been standing there ever since, in bones and a napkin. Everybody in the Keep knows it but he.  Believed: he is doing penance for something; or, he is a ghost.
  // (Not one word about what else a man might wait for sixty years for.)
  { id: 'k_supper', name: 'There Is No Cellar', by: 'humphrey_firkin', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end'] }, flag: 'godwin_watch',
    offer: ['Please go downstairs and describe tonight\'s pie to Godwin.', 'Officially there\'s no cellar here. I should know. I\'m the cellarer.', 'Unofficially there\'s a man in it who hasn\'t eaten in sixty years.', 'He likes to hear about supper. I can\'t face him after a pie like that.'],
    yes: 'Lead on. I\'ll deny it all.', no: 'What cellar?',
    steps: [
      { do: 'give', who: 'godwin_spare', what: 'the bill of fare', at: 'tessariels_keep', label: 'Describe Olive\'s pie to Godwin', lines: ['Slowly, please. Start at the crust.', 'I swore I\'d eat when everyone was inside. Lubbock\'s still out.', ['hero', 'How long\'s he been gone?'], 'Went to check the gate between soup and pie.', 'He\'ll be hungry after sixty years. How much pie\'s left?', ['hero', 'They scraped out the tin.']] },
      { do: 'lair', lair: 'elder_hearth', at: 'veilscar_march', where: 'far', label: 'Raid the Elder Hearth for an enormous egg', on: [['maud_grice', 'I\'m not heating the stove for one! Bring me an egg that\'ll feed forty.'], ['maud_grice', 'If the mother follows you, bring a bigger pan!']] },
      { do: 'hold', who: 'godwin_spare', at: 'veilscar_march', where: 'gate', sec: 60, label: 'Guard Godwin\'s watch while the Keep eats', on: [['it', 'A skeleton in a dinner napkin stands at the post.']], lines: ['Lubbock! You could\'ve sent word!', 'Hear the spoons? They\'re getting started. Careful, his arm comes off.', 'That\'s the last chair scraping back. Come on, old friend. Our turn.'] } ],
    end: ['Godwin walked in with Lubbock tucked under his arm.', 'He made sure every last soul had eaten. Then he picked up his spoon.', 'Finished his own plate and polished off Lubbock\'s too.'],
    pay: { gold: 2, xp: 3, thing: { name: 'One Hole Further Out', slot: 'legs', text: 'A belt with sixteen holes going in, and one, quite new, going out.' } },
    who: 'godwin_spare', hour: 'Suppertime. Everybody else wants to be in.', after: ['Still no cellar here. He\'s left his hat downstairs.'], book: 'Godwin waited sixty years for Lubbock to come in. Now he takes the supper watch and Olive keeps two plates warm for him.' },

  // Somebody leaves the lamp on in the west tower every night, and the Castellan wants a name.  Leaves: one leaves it on.  A crime story in which all of them did it, the hero too, and it is the last quest of the book.
  // True: each of them puts it out, because of the oil, and lights it again, because the exile is not in yet; and out on the March an old woman is walking towards it.  Believed: there is one culprit.
  // (It is for the hero, who was never once asked to supper. Nobody may say so. The Castellan very nearly does.)
  { id: 'k_lamp', name: 'Who Left the Lamp On', by: 'castellan_elsabet', at: 'tessariels_keep', need: { lvl: 100, done: ['l_end', 'k_miss', 'k_down'] },
    offer: ['Someone\'s wasting oil in the west tower again. Find out who.', 'Every soul in the Keep has denied it in writing.', 'Culprit hangs at dawn. No, we\'re short on nights. Extra fire duty.', 'Snuff the lamp and wait in the dark. Catch them with the match.'],
    yes: 'I\'ll keep watch tonight.', no: 'Leave the lamp alone.',
    steps: [
      { do: 'find', what: 'v_lantern', as: 'close', where: 'far', label: 'Extinguish the west tower lamp', lines: ['The flame gutters. The whole March vanishes.'] },
      { do: 'listen', who: ['cob_nebb', 'millicent_rule', 'castellan_elsabet'], where: 'far', label: 'Listen for footsteps on the stairs', lines: [['cob_nebb', 'Lamp\'s out? Didn\'t hear the exile come home. Better light it again.'], ['it', 'Cob leaves. Someone creeps up in stocking feet and blows it out.'], ['millicent_rule', 'Such a waste of oil. Mind you, that\'s a nasty stair. One more minute.'], ['it', 'Millicent strikes a match. Another pair of feet climbs the stairs.'], ['castellan_elsabet', 'Out means OUT! Something bit me on the arse. Please be a goose.'], ['it', 'Elsabet feels her way down the steps. The matches are still warm.']] },
      { do: 'find', what: 'v_lantern', as: 'light', where: 'far', label: 'Relight the lamp for travellers', lines: ['A light crosses the March. Far away, a woman swears loud enough to echo.'] },
      { do: 'hold', who: 'mag_fennick', at: 'veilscar_march', where: 'gate', sec: 35, label: 'Protect Mag on the Veilscar March', lines: ['I was following that light! Out it went. On again. Out again!', 'Walked straight into something warm and hairy. Had a whole family with it.', 'Thank heaven someone\'s finally left the thing on.'] } ],
    home: true, end: ['Well? Who do I put on fire duty?', ['hero', 'Didn\'t see a soul.'], 'Neither did I. Blame the goose. She\'s due a shift.', 'And slam the door when you get in, will you? I listen for it.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Nightcap, Singed', slot: 'helm', text: 'Found beside the lamp in the west tower. Nobody has asked for it back, as that would be saying something.' } },
    hour: 'Between two and three. I am up then. About the lamp.', after: ['Whole house volunteered for fire duty. Didn\'t have to ask.'], book: 'Everyone wanted to save oil. Everyone wanted me home safe. The west tower burns all night now, by order of the geese.' },
];
