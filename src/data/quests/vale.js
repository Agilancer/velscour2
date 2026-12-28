// The Hollow Vale outside its town: twenty-eight tales, and the shopping list (v_list) that was finished before them. How one is written down: docs/QUESTS.md. What is true: docs/STORY.md, letter 1. All of it can be played today.
// What the land is about: everything here is still holding something up, because nobody told it that it might stop; and nobody said so, because one did not like to say. It is the same silence as on a certain Tuesday in a certain square. Nobody in this book remarks on that.
//
// WHO KNOWS WHOM
//   Mr Lull, three times, changed each time: v_late (Gallows Road: he follows his own funeral) > v_deep (Necropolis: he carries it) > v_lamp (Cathedral: he says good evening).
//   The bucket: v_noise (his mother wants him to sleep in) > v_water (he comes back from fetching water). Both at the Barracks.
//   The bride of nine hundred years ago: v_hair (her family has been making excuses for her) > v_band (somebody finds out where she went). Both at the Barrow.
//   The loom of the Charnel Vaults from two sides: v_buttons (somebody sends down the measurements) > v_sleeve (hers is never finished). In that order: the second gives the first away.
//   Not everybody here is kind: Jenet Stoke kept the change, the Pruner likes his work, Aggie Morrow wants the money and not the husband, the sisters Pargeter both cheat, Bet Gathercole lies about the wolf, Gilpin Lodge was a thief and is missed all the same, and Flora Yardley does not thank for sixty springs.
//
// FOR WHOEVER WRITES ON (flags)
//   v_lantern           The lantern in the temple burns, and somebody trims it. It is Averil, who woke on that altar forty years ago; nobody here knows it or says it: Brina speaks of somebody tall who gave no name, and that is all. Her sentence and her roses belong to l_rain. Remembered in the MARCHES, at the second meeting (or by the eleven at the Ashwardens' fire: one of them is without his blanket, one was given a hat).
//                       She is seen twice in this book, in what people say when they want nothing: at the turned stone (Eli Thorpe), on the step of the altar (Mr Tidd). She has a rose with her, or keeps her glove on.
//   v_stone_blank, v_stone_somebody, v_stone_not_yet   What the hero has put on a gravestone that the Hollow ordered. It was for the hero. Chapter 11 may let somebody turn it round.
//   v_sheaf_hers, v_sheaf_yours   Whoever cut the last sheaf of Crowfield is dead within the year. Somebody may ask after it.
//   v_lull_home, v_tuckett_home, v_coats   Who has come home (see below).   v_door   Pip was in the Necropolis at night, with a short candle.
//
// FOR THE BUILDER OF THE HOLLOW: who comes home, and where they stand then
//   v_lamp    Mr and Mrs Lull: at the door of the cottage beside the nailed-up house, on the tanner side. He is talking. Four small lamps in the window, three of them lit.
//   v_water   Kit Tuckett: at the well with his bucket, and Nan Bramble tells him to hush; his mother Mab on the bench of the inn, holding an egg. At five in the morning he is not there.
//   v_ticket  Mr Tidd: by the tailor, behind a long rack of brown coats. People stand before it and do not touch anything.
//   v_list    Ede Larch: at her window near the gate, with a lamp in it, evenings.
//   v_stone   The stone itself, which the hero has carried there: at the last house on the tanner side, its face to the wall.
//   And where they were: after v_amen the back row in the temple sits. After v_bend the stone on the moor points left. After v_four there are four graves behind the farm there, one of them very large.
//
// REFUSED, so that nobody writes them again: the bees that have not been told (the Forest has them) · a wife inside a bell (the Seas) · a loaf with a face that talks · the boatman who takes no small change · a hanged man who is innocent · boots for a dead man (there are enough boots in this world by now).

export const PEOPLE = {
  // ---- the temple, where nobody is
  second_tenor: { name: 'A Second Tenor', job: 'Back row, on the left', look: 'a thin husk in what was a surplice, chin up, mouth open on one vowel, eyes rolled to where a conductor would be; one hand presses a hymn book to his ribs', k: 'church', model: 'folk_cael',
    say: ['Four beats in, and then as long as it takes.', 'The altos drag. They have always dragged.'] },
  lantern_trimmer: { name: 'Whoever Trims the Lantern', job: 'Passes there, mornings', look: 'nobody has seen more than a tall back in the rain, plain armour of the same colour as the rain, and one hand that is kept out of sight', k: 'knight', model: 'npc_captain',
    say: ['It wants trimming twice a week. I have the time.', 'I do not need it myself. I know the way.'] },
  // ---- the Gallows Road
  ede_larch: { name: 'Ede Larch', job: 'Sits up for somebody', look: 'sixty-three, small, upright, a shawl over a good dress that is forty years out of fashion, hair pinned as for company; always one ear towards the door', k: 'old', model: 'folk_agnes',
    say: ['He is only late. There is a difference.', 'I keep it warm until eleven. After that I eat it cold.'] },
  clarence_lull: { name: 'The Late Mr Lull', job: 'Deceased, in good health', look: 'fifty-five, soft and pale, in the suit he was laid out in, slit up the back; hair parted for him by somebody else; a lily in the buttonhole; walks with folded hands', k: 'merchant', model: 'folk_perrin',
    say: ['It was very well attended. I was quite touched.', 'I did cough, at the fourth milestone. Nobody turned round.'] },
  jenet_stoke: { name: 'Jenet Stoke', job: 'Takes the toll, by weight', look: 'fifty, square, a leather coat with the scale chained to it, one shoulder lower than the other; a pencil behind each ear and a third in use', k: 'guard', model: 'folk_zahra',
    say: ['By weight. The dead go by weight as well, and never argue.', 'A letter went up in the King\'s hand. It came down one line heavier.', 'He paid for that coffin at every gate. I kept the change.'] },
  matthew_grole: { name: 'Matthew Grole', job: 'Gravestones, penny a letter', look: 'forty, broad, white from head to foot, two pink rings where he rubs his eyes, a folded paper hat; sits on a stone while he cuts another', k: 'worker', model: 'folk_tomas',
    say: ['Beloved is sevenpence. Most of them settle for: wife.', 'I have cut: he had been warned. She paid twice, to have it deeper.', 'Their smith came by for news of some buckles. I do stone.'] },
  // ---- the Crowfield
  aggie_morrow: { name: 'Aggie Morrow', job: 'Owed for a harvest', look: 'eighty-one, bent like a hook, apron ironed until it shines, good boots, a slate on a string round her neck and a sickle through the apron band', k: 'old', model: 'folk_hilda',
    say: ['Ninepence was good money. You could be buried for it.', 'He was a good reaper. He was a dreadful husband. I want the money.', 'The master wanted a harvest without end. He never could put a thing properly.'] },
  straw_guest: { name: 'A Wedding Guest', job: 'On the side of the groom', look: 'a scarecrow in somebody\'s Sunday coat, a buttonhole, a turnip for a head with a very pleasant expression cut in it, a glass wired to one glove', k: 'worker', model: 'folk_ulf',
    say: ['Are you with the bride?', 'It is nice to be asked.'] },
  // ---- the mill
  mercy_goodge: { name: 'Mercy Goodge', job: 'Four children, all grown', look: 'sixty, narrow, grey, very clean, sleeves buttoned at the wrist; stands whenever there is food about; a very small coffin under one arm, with brass handles', k: 'worker', model: 'folk_elsabet',
    say: ['No, I have eaten, thank you.', 'You should never let a crust go stale. It is a sin, or something is.'] },
  ham_purkiss: { name: 'Ham Purkiss', job: 'Next for the ferry', look: 'sixty when he died, round shoulders, farm clothes brushed for the occasion, a penny on each eye which he pushes up like spectacles in order to worry', k: 'old', model: 'folk_ferris',
    say: ['No, you go in. I shall think of it in a minute.', 'It is not the river I mind. It is having come away in a hurry.'] },
  // ---- the orchard
  sophy_pargeter: { name: 'Sophy Pargeter', job: 'Keeps the left-hand side', look: 'fifty, stout, a gardener\'s hat, blue wool on her needles and blue wool in her pockets; stands with her back to somebody', k: 'worker', model: 'folk_greta',
    say: ['Mine is the blue. Hers is the red. Strangers need it.', 'He was never one for talking. He rustles.'] },
  lettice_pargeter: { name: 'Lettice Pargeter', job: 'Keeps the right-hand side', look: 'fifty, exactly as stout, exactly the same hat, red wool; stands with her back to somebody', k: 'worker', model: 'folk_bess',
    say: ['Tell her that her gate squeaks.', 'I do not listen to what she says. She said it twice.'] },
  // ---- the barrow
  biddy_fairlock: { name: 'Biddy Fairlock', job: 'This year\'s excuse', look: 'forty, red in the face, both hands made into a trumpet; her best shawl, a list with everything on it crossed out, and a flask of honey for the throat', k: 'worker', model: 'folk_nell',
    say: ['My aunt did the shoes. She had a lovely carrying voice.', 'Never say that she is ill. He would only worry.'] },
  robin_gutteridge: { name: 'Robin Gutteridge', job: 'Weddings, and so on', look: 'thirty, long legs, a coat with other people\'s ribbons on it, a fiddle under the arm even when he eats; grass in his hair on one side from sleeping on a hill', k: 'merchant', model: 'folk_finn',
    say: ['Everybody cries at the slow ones. I do it for the ham.', 'It goes round and round in my head. It has nowhere else to go.'] },
  // ---- the sanctuary
  brother_ebb: { name: 'Brother Ebb', job: 'Went out for the bread', look: 'eighty, a monk\'s habit patched with flour sacks, a baker\'s tray hung from his neck with twelve warm loaves on it; talks fast and looks at the ground', k: 'church', model: 'folk_cael',
    say: ['Twelve. One for each, and one for me. It gets cold.', 'They will have been hungry. I was only a quarter of an hour.'] },
  // ---- the wilds
  bet_gathercole: { name: 'Bet Gathercole', job: 'Landlady of the Last Lamp', look: 'fifty, large, a landlady\'s apron over a man\'s coat, felt tied round her boots, a key as long as a hand; sits under a hurdle, and speaks without moving her lips', k: 'merchant', model: 'folk_marta',
    say: ['Lift your feet.', 'I had a dog. He was a good dog, and he barked.'] },
  silent_guest: { name: 'A Guest, Not Talking', job: 'Room four', look: 'a commercial traveller of fifty, thin by now, washed and shaved, his hands flat on the table; six others like him; they pass things without a sound', k: 'merchant', model: 'npc_gamble',
    say: ['He nods.', 'He puts a finger to his lips, and then offers you the mustard.'] },
  eli_thorpe: { name: 'Eli Thorpe', job: 'Stands by the stone', look: 'fifty-nine, long and weathered, one arm grown stiff from pointing left; a coat of sacking, a tin mug, and a trodden hollow in the turf exactly the size of his feet', k: 'worker', model: 'folk_odo',
    say: ['Left. Yes. In spite of what it says.', 'A tall lady took the left one. She had a rose with her.', 'I shout. They mostly think that I want money.'] },
  rafe_dunnage: { name: 'Rafe Dunnage', job: 'Retired from hunting, at seven', look: 'fifty-eight, slow, big hands, a farmer who leans on a gate because he has always leant on it; a boy\'s coat over one shoulder', k: 'worker', model: 'folk_bjorn',
    say: ['Seven parishes were after him. They never asked where he went at night.', 'You get fond of a thing that looks in on you.'] },
  // ---- the barracks
  mab_tuckett: { name: 'Mab Tuckett', job: 'Somebody\'s mother', look: 'seventy, short, sleeves rolled up, a basket with a napkin over it, a voice that has called people in from three fields away', k: 'old', model: 'folk_rowena',
    say: ['Stand up straight. Not you. Well, you as well.', 'You there! Where is your other arm? Go and look for it!'] },
  kit_tuckett: { name: 'Kit Tuckett', job: 'Went for water', look: 'forty-nine, thin, a private\'s jacket thirty years too small, dark rings under the eyes; carries a full bucket so that it does not spill, and starts at every noise', k: 'worker', model: 'folk_hale',
    say: ['I am always up by five. I get a good deal done.', 'It is only water. I change it on Sundays.'] },
  dob_pugh: { name: 'Dob Pugh', job: 'Answers for two', look: 'a dead private, large, mild, frost in the eyebrows; stands in the rank with an empty place beside him, and has kept it swept', k: 'guard', model: 'folk_gorm',
    say: ['He will be back directly. He only went for water.', 'I do him a little deeper than me.'] },
  sergeant_crale: { name: 'Sergeant Crale', job: 'Calls the roll', look: 'a dead sergeant, straight as a post, the roster frozen to his glove; has never once looked up from it', k: 'guard', model: 'folk_halvard',
    say: ['Speak when your name is called.', 'All present. I should have been surprised otherwise.'] },
  // ---- the yard
  sam_tapley: { name: 'Sam Tapley', job: 'Night watch, graves only', look: 'sixty, unshaven, eyes like a pair of old bruises, a spade with a polished handle, one hand always cupped behind one ear', k: 'worker', model: 'folk_tobin',
    say: ['Was that one of mine?', 'By day it is worse. By day they do the big ones.'] },
  // ---- the vaults
  flora_yardley: { name: 'Flora Yardley', job: 'Ninety-four, and tired', look: 'ninety-four, no bigger than a child, packed and ready: coat, bag, the good brooch; sits very straight on a folding stool, as at a coach stop', k: 'old', model: 'folk_bramble',
    say: ['I gave up my room in March. I thought that it would be March.', 'Everybody I could complain to is down there already.'] },
  arthur_yardley: { name: 'Arthur Yardley', job: 'Unpicks', look: 'a dead man of forty, neat, in shirt sleeves, thread wound round every finger, a crochet hook behind the ear; sits under a loom by night with somebody\'s sleeve in his lap', k: 'worker', model: 'folk_aldric',
    say: ['Mind the thread.', 'I was always good with my hands. She will have told you.'] },
  cora_threadgold: { name: 'Cora Threadgold', job: 'Takes measurements, for coats', look: 'forty, quick, a tape round her neck, pins between her lips, chalk on every finger; looks people in the shoulders and never in the face', k: 'merchant', model: 'folk_rosette',
    say: ['You carry the left one higher. Most people do.', 'Such a nice regular order. You do not get many of those.'] },
  // ---- the ossuary
  moll_sayer: { name: 'Moll Sayer', job: 'Was on his back for forty years', look: 'sixty, tall, grey hair pinned up hard, steel spectacles, a fisherman\'s oilskin; leans over the edge with one hand on the chain as other women lean on a garden fence', k: 'worker', model: 'folk_brina',
    say: ['He said that I kept the wind off.', 'I never saw it properly. He could not see it at all.'] },
  // ---- the catacombs
  theodore_scrimshaw: { name: 'Theodore Scrimshaw', job: 'Collects what is owed', look: 'sixty, thin, black, buttoned up to the chin, a ledger under one arm and a folded chair under the other; a tea cosy sticks out of his pocket', k: 'merchant', model: 'folk_halric',
    say: ['I have never let anybody off. They would have been hurt.', 'I do not take sugar. I keep some in the house.'] },
  // ---- Thornwick
  sib_arkle: { name: 'Sib Arkle', job: 'Mends, on the wall', look: 'fifty, on a stool on the wall walk with her back to the battle, a lamp, a basket of shirts, a needle; a dead man\'s collar turned inside out over her knee', k: 'worker', model: 'folk_ottilie',
    say: ['White thread on white. So that nobody should laugh at him.', 'One of them always knocks three times. That is nobody\'s that I know.'] },
  // ---- the cathedral
  sidony_leck: { name: 'Sidony Leck', job: 'Glass, and what it shows', look: 'forty, cropped hair, burnt fingers, a leather apron full of coloured splinters; looks at everybody through a frame she makes with two fingers', k: 'worker', model: 'folk_ilse',
    say: ['Blue is people\'s own fault, mostly.', 'You are my best customer. I do not know how you do it.'] },
  adeline_lull: { name: 'Mrs Lull', job: 'His widow, as far as it goes', look: 'fifty, upright, very good black, a cushion under one arm; a woman who sits in the second row because somebody ought to sit in the first', k: 'merchant', model: 'folk_maeve',
    say: ['He never gave any trouble. That was the trouble.', 'I like to be asked. I do not hint. I only sit here.'] },
  last_bearer: { name: 'The Last Bearer', job: 'Knows how it is done', look: 'a dead undertaker\'s man of sixty in a black coat, one shoulder worn lower than the other, hair combed, sleeves already rolled up; looks at how other people dig', k: 'worker', model: 'folk_gorm',
    say: ['Square the edges. Anybody can make a hole.', 'I combed their hair. It was a long way.'] },
  // ---- the altar
  aubrey_tidd: { name: 'Mr Tidd', job: 'Coats', look: 'sixty, small, in shirt sleeves with a very straight parting, a brass number on a ribbon, a clothes brush in the hip pocket like a pistol; behind him a rail of coats that goes back into the dark', k: 'merchant', model: 'folk_cassius',
    say: ['No umbrellas. We have had an accident with an umbrella.', 'A tall lady stood on that step all morning. She kept her glove on.', 'They will not be wanting them, I am told. I brush them all the same.'] },
};

export const HALTS = {
  gallows_road: [{ who: 'clarence_lull', act: 'stand', when: { not: ['v_deep'] } }, { who: 'matthew_grole', act: 'chip' }, { who: 'jenet_stoke', act: 'count' }],
  crowfield: [{ who: 'aggie_morrow', act: 'sit' }],
  drownmill: [{ who: 'mercy_goodge', act: 'stand' }],
  weeping_orchard: [{ who: 'sophy_pargeter', act: 'stand' }, { who: 'lettice_pargeter', act: 'stand' }],
  thornwood_barrow: [{ who: 'biddy_fairlock', act: 'wave' }, { who: 'robin_gutteridge', act: 'sit', when: { done: ['v_hair'] } }],
  sealed_sanctuary: [{ who: 'brother_ebb', act: 'stand' }],
  forsaken_wilds: [{ who: 'eli_thorpe', act: 'point' }, { who: 'bet_gathercole', act: 'listen' }, { who: 'rafe_dunnage', act: 'stand' }],
  abandoned_barracks: [{ who: 'mab_tuckett', act: 'argue', when: { not: ['v_water'] } }, { who: 'kit_tuckett', act: 'peer2', when: { done: ['v_noise'] } }],
  bellfounders_yard: [{ who: 'sam_tapley', act: 'listen' }],
  charnel_vaults: [{ who: 'flora_yardley', act: 'sit', when: { not: ['v_flora_came'] } }, { who: 'cora_threadgold', act: 'fit' }],
  hanging_ossuary: [{ who: 'moll_sayer', act: 'peer2' }],
  skull_catacombs: [{ who: 'ham_purkiss', act: 'despair' }, { who: 'theodore_scrimshaw', act: 'read' }],
  hollow_bastion: [{ who: 'sib_arkle', act: 'weave2' }],
  moonlit_necropolis: [{ who: 'clarence_lull', act: 'kneel', when: { done: ['v_late'], not: ['v_lamp'] } }],
  desecrated_cathedral: [{ who: 'adeline_lull', act: 'sit', when: { not: ['v_lamp'] } }, { who: 'sidony_leck', act: 'peer' }],
  altar_beneath: [{ who: 'aubrey_tidd', act: 'polish', when: { not: ['v_ticket'] } }],
};

export const QUESTS = [
  // ================================================================ the Ruined Temple: one is alone here, so two things ask
  // Somebody has left a blanket on the second altar, for whoever wakes up on the first.  Leaves: warm shoulders, one cold hand, and the wish to leave something too.  The smallest kindness in the book; it goes all the way round.
  // True: everybody who ever woke here was left something by the one before; and she who trims the lantern was one of them, forty years ago, and had no lamp.  Believed: it is a custom of the road. (STORY 5, chapter 8. Nobody says a word more than this.)
  { id: 'v_next', name: 'For Whoever Is Next', by: { thing: 't_altar', where: 'way', line: 'On the next altar lies a folded blanket, with a note pinned to it.' }, at: 'ruined_temple',
    offer: ['Good wool. It has been darned by at least three different hands.', 'There was bread with it. The mice have left the paper.', 'On the outside the note says: for whoever is next.'],
    yes: 'Put it round you.', no: 'It is not for me.',
    steps: [
      { do: 'letter', from: 'Pinned to a blanket', hand: 'shaky', text: 'It is cold when you wake up, so the blanket is for you. So is the bread. I was given a hat, by somebody I never saw. When you go on, leave a thing here for whoever is next. It need not be much. It is also very dark.' },
      { do: 'find', what: 'v_lantern', where: 'far', as: 'take', wakes: 'black_tongue:1', label: 'Find something to leave for the next one', lines: ['A lantern, with oil. A hand still holds it. Only the hand.'], then: [['it', 'You go back, and stand the lantern on the altar.']] },
      { do: 'wait', places: 1, label: 'Go on. Somebody will find it' },
      { do: 'letter', at: 'herrington_hollow', label: 'Something has been left for you at the gate', on: [['folk_brina', 'This was on the gate. For whoever left the lantern, it says.']], from: 'For whoever left the lantern', hand: 'neat', text: 'It was burning low, so I have trimmed it. I shall do so, mornings. It was well thought of. I should have been glad of a lamp. When I woke there I put out my hand, and somebody was lying on the next altar. They had not woken.' } ],
    end: [['folk_brina', 'Somebody tall, wet through. Would not come in.'], ['folk_brina', 'I asked for a name. None, I was told.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Three Kinds of Wool', slot: 'shoulders', text: 'Darned by three people who never met. There is room at the hem for a fourth.' } }, flag: 'v_lantern',
    who: 'lantern_trimmer', hour: 'Most mornings, before it is light. I pass there in any case.', after: [['folk_brina', 'Nobody has been by again. I keep a dry towel ready.']], book: 'A lantern burns on the second altar of the temple. Somebody trims it. It has not gone out since.' },

  // A choir has been on one note for four hundred years, and a tenor in the back row would like to know what is keeping the conductor.  Leaves: one breathes out, and laughs at oneself for it.  A ghost story, told by the second tenor.
  // True: nobody is damned; he died with his hand up, and a choir does not stop until the hand is shut.  Believed: they sing because they are wicked.
  { id: 'v_amen', name: 'The Fourth Verse', by: { thing: 't_pew', where: 'side', line: 'In the back row somebody has been on the same note for four hundred years.' }, at: 'ruined_temple',
    offer: [['second_tenor', 'I can only talk where I ought to breathe.'], ['second_tenor', 'It is an F. We were on it when the roof came in.'], ['second_tenor', 'He holds us with his hand. When he shuts it, we may stop.'], ['second_tenor', 'We cannot see him from back here. Go and ask what is keeping him.']],
    yes: 'I will look for him.', no: 'Sing on.',
    steps: [
      { do: 'follow', label: 'Find whoever is beating time', signs: [['t_book_heap', 'Forty hymn books, open at the fourth verse. The fifth is still clean.'], ['t_rubble_b', 'Here the roof came in. The altos have gone on round it.'], ['p_lectern', 'His desk, and half of his baton. The rest of him is under the lintel.']] },
      { do: 'find', what: 't_reaching_hand', where: 'far', as: 'close', label: 'Shut his hand', lines: ['You fold the fingers in, one after another. The last does not want to.'], then: [['it', 'Behind you four hundred years stop.'], ['it', 'Then you hear a great many people sit down.']] } ],
    end: [['second_tenor', 'Was it any good?'], ['second_tenor', 'I only ever hear the man next to me. He swallowed a bat.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Breath After', slot: 'amulet', text: 'It had been owed to them for four hundred years. It smells of candles, and a little of cold stone.' } },
    who: 'second_tenor', hour: 'Any evening. I had choir practice, but that seems to be over.', after: [['second_tenor', 'The man next to me misses the bat. He was better with it.']], book: 'The back row of the temple choir is sitting down. The front row has not been told yet.' },

  // ================================================================ the Gallows Road
  // On a dead man by the road is a shopping list, and nobody has crossed off a thing. One buys what is on it.  Leaves: a lump in the throat, and a smile over it.  A love story, forty years late.
  // True: he was sent for it forty years ago, and she is still in.  Believed: the list is fresh, somebody is ill, one must hurry.
  { id: 'v_list', name: 'What Was on the List', by: { thing: 'l_scroll', where: 'side', line: 'A shopping list, in the hand of somebody who is mostly bones.' }, at: 'gallows_road',
    offer: ['Bread. Nails. Something for her cough.', 'And underneath, in another hand: do not dawdle.', 'He has not got any of it.'],
    yes: 'Get what is on the list.', no: 'Leave him his list.',
    steps: [
      { do: 'find', what: 't_offering_box', where: 'way', as: 'open', n: 2, label: 'Bread and nails: {n} of {of}', lines: ['Bread. Somebody left it for a saint, who has not touched it.', 'Nails, out of a lid. Whoever is under it will not be getting up.'] },
      { do: 'take', what: 'willow bark', n: 1, of: ['root_crawler', 'graft_man'], at: ['weeping_orchard', 'gallows_road'], label: 'Something for a cough' },
      { do: 'meet', who: 'ede_larch', at: 'herrington_hollow', label: 'Find out who had the cough', lines: ['No, I am quite well. Who told you I had a cough?', ['hero', 'It is on the list.'], 'That is my writing.', 'I was twenty-three. It was a bad cough.'] } ],
    end: ['Bread. And nails. He even remembered the nails.', 'He always did dawdle.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Do Not Dawdle', slot: 'ring', text: 'It was in his waistcoat pocket, in paper from a good shop. He had stopped on the way to buy it.' } },
    hour: 'Evenings. I am used to sitting up for somebody.', who: 'ede_larch', after: [['ede_larch', 'I still say it at the door. Do not dawdle. It is only the habit.']], book: 'Ede Larch has the nails. She has not put anything up with them.' },

  // A man felt better at the second milestone, got out of his coffin at the back, and has been walking behind his own funeral ever since, because he did not like to say.  Leaves: one laughs for four lines, and then not.  A comedy of manners with three dead in it.
  // True: the coffin was empty, so the last bearer laid the other two in it, one after another, sooner than leave them on the road; hence the weight; hence a grave deep enough.  Believed: a little tact has never hurt anybody. (The toll books tell it all: heavy, light, and then as heavy as two men.)
  { id: 'v_late', name: 'I Believe That Is My Funeral', by: 'clarence_lull', at: 'gallows_road',
    offer: ['Forgive me. I believe that is my funeral.', 'I felt better at the second milestone, and got out at the back.', 'Everybody was so moved. I did not like to say.', 'Only one bearer is left. Tell him that I am sorry. He is armed.'],
    yes: 'I will tell him.', no: 'Tell him yourself.',
    steps: [
      { do: 'follow', label: 'Ask at the tolls how the funeral goes', signs: [['p_scale', 'The toll book. One coffin, three bearers. Fourteen stone.'], ['h_signpost', 'Next gate. Three bearers. Now the coffin weighs next to nothing.'], ['t_crate', 'Last gate. One bearer. Now it weighs as much as two men. He paid.']] },
      { do: 'guardian', label: 'Speak to the last bearer', then: [['it', 'The lid has come off. Two men lie in it, side by side.'], ['it', 'Somebody has combed their hair.']] } ],
    home: true, end: [['hero', 'The other two are in it. He would not leave them.'], 'It was standing empty, of course. He will have thought of that.', 'I walked behind them for seven miles. I thought: what strong men.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Black Glove', slot: 'gloves', text: 'Issued to the bearers, one each, for the hand that shows. The family could not run to pairs.' } },
    hour: 'Most days. Not Thursdays. On Thursdays I am being buried.', after: ['I shall take it up myself. It seems the least that I can do.'], book: 'Mr Lull has taken up his own coffin. There are three men in it now, and he is not used to the work.' },

  // The Hollow has ordered a gravestone with nothing on it, by night, from a stranger, and the hero helps to carry it there.  Leaves: a cold back, because it is the right length, and one only finds that out at the end. In chapter 11 it will be worse.  A small talk about letters, at a penny each, and then a weight.
  // True: it is for the hero. They promised not to say, so they ordered a stone that does not say it either; and the hero has just composed it.  Believed: villagers who cannot make up their minds. (The envelope is the King's, and the answer came home in it: STORY 7, letter 1. The letter that belongs in it is not here. The book of the long line may find a second cover for it; kings use two.)
  { id: 'v_stone', name: 'Nothing on It', by: 'matthew_grole', at: 'gallows_road',
    offer: ['Penny a letter. The last widow had: pig. I did the ears for nothing.', 'This one is for the Hollow. Paid for, and nothing to go on it.', 'They have a mason of their own down there. He would not do it.', 'They sent a measure, too. Stand still. Hm. No, nothing.'],
    yes: 'Show me the order.', no: 'It is none of my business.',
    steps: [
      { do: 'letter', from: 'On the back of an envelope. On the front is a crown. It was never sent', hand: 'shaky', text: 'One stone, good but plain. No name on it, because we have promised. No date. We cannot agree what to put, and two of us have left the room. It is to be paid for by everybody. Do not bring it in by the gate. Somebody might be about.' },
      { do: 'choose', title: 'What would you put, if it were you?', opts: [
        { name: 'Leave it as it is', line: 'They will have had their reasons.', usual: true, flag: 'v_stone_blank', say: ['Then I shall polish it. I have to do something for the money.'] },
        { name: 'Put: somebody', line: 'It is less than a name, and more than nothing.', flag: 'v_stone_somebody', say: ['I shall cut it deep. A finger ought to find it, in the dark.'], book: 'Behind a house in the Hollow leans a stone that says: somebody. It has its face to the wall.' },
        { name: 'Put: not yet', line: 'He charges by the letter. It would not be dear.', flag: 'v_stone_not_yet', say: ['Not yet. I like that. I might have it myself.'], book: 'Behind a house in the Hollow leans a stone that says: not yet. It has its face to the wall.' } ] },
      { do: 'carry', what: 't_gravestone', name: 'a gravestone', both: true, who: 'matthew_grole', at: 'gallows_road', where: 'way', to: 'end', label: 'Carry it with him. Set down: {n} times', lines: { up: 'Take the head end. I always walk at the feet.', down: 'You bleed on it. Good. That brings out the grain.', out: 'I go no further. Nobody is to see me. You know the way.' } },
      { do: 'find', what: 't_gravestone', at: 'herrington_hollow', where: 'house', as: 'lay', label: 'Set it down at the last house, by night', lines: ['You stand it up. It is exactly as tall as you are.'], then: [['it', 'Down the lane every lamp goes out.']] } ],
    end: [['folk_gorm', 'I have seen nothing. I have put down: nothing, one.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Paper Crown', slot: 'helm', text: 'Masons fold a hat every morning, against the dust. This one was an envelope, and has the arms of a king on it.' } },
    hour: 'Between two funerals. There is generally a gap.', after: ['They paid in coppers. The same from every house. I counted twice.'], book: 'Behind a house in the Hollow leans a stone with nothing on it. It has been very well polished.' },

  // ================================================================ the Crowfield
  // A woman of eighty-one comes to collect her husband's wages for a harvest that has not been finished in sixty years.  Leaves: one sits up straight, and wants a hat.  A tale about an honest debt. The choice is the hero's own, and nobody says why.
  // True: whoever cuts the last sheaf is dead within the year, so the reapers have left it standing, and have been dead for sixty years themselves.  Believed: they do not want to pay. (To cut it for her is what this hero has done before, unasked. She does not thank for it. Two readers will not agree.)
  { id: 'v_sheaf', name: 'Fourteen and Threepence', by: 'aggie_morrow', at: 'crowfield',
    offer: ['Nineteen weeks at ninepence. I have it here, on the slate.', 'They said: when the last sheaf is in. That is sixty years ago.', 'I have asked nicely. Now I have brought my own sickle.', 'Will you walk over with me? They do stare so.'],
    yes: 'Take my arm.', no: 'Leave it to them.',
    steps: [
      { do: 'lead', who: 'aggie_morrow', where: 'gate', to: 'end', label: 'See Aggie Morrow across the field', lines: { up: 'Not so fast. I am not paying you by the yard.', on: ['That is his hook. That is his hat. He never did hang up his hat.', 'They leave one sheaf standing. Whoever cuts it is dead within the year.'], fear: 'Not on my good apron!', out: 'Look at it. Sixty years dead, and not one of them would risk it.' } },
      { do: 'choose', title: 'Who cuts the last sheaf?', lines: ['I am eighty-one. I shall take the year.'], opts: [
        { name: 'Let her cut it', line: 'She has brought her own sickle, and put on her good boots.', usual: true, flag: 'v_sheaf_hers', steps: [{ do: 'hold', who: 'aggie_morrow', where: 'end', sec: 30, label: 'Stand by her while she cuts it', lines: ['You will have to wait for my knees.', 'You mind your own row! And put your jaw back in!', ['it', 'All over the field they hang up their hats.']] }] },
        { name: 'Cut it yourself', line: 'You have been dead before. It did not last.', flag: 'v_sheaf_yours', steps: [{ do: 'hold', what: 'v_stook', where: 'end', sec: 20, label: 'Cut the last sheaf', lines: ['It is only straw.', 'They have all turned their heads.', 'One after another, they take off their hats to you.'] }],
          end: ['That was mine.', 'I had put on my good boots for it.', 'Fourteen and threepence. You have it. You will want to spend it soon.'], hour: 'Every year. It seems that I am to have them all.', book: 'You cut the last sheaf at Crowfield. You have been dead several times since, and nobody can say whether it was that.' } ] } ],
    end: ['Fourteen and threepence. He always did say that they were honest.', 'A year. I shall have a hat. I never had one only for looks.'],
    pay: { gold: 2, xp: 1, thing: { name: 'Her Own Sickle', slot: 'weapon', text: 'It was new when she was married. She kept it sharp for sixty years, in case anybody should offer to pay.' } },
    hour: 'Until next harvest. After that you had better knock.', after: ['I walk over there on Sundays now. It is only a field.'], book: 'The harvest is in at Crowfield. Aggie Morrow has a hat with a bird on it, and is not keeping it for best.' },

  // A scarecrow has been walking towards another one with a posy, a foot a year, and has thirty years to go. One could just take it across.  Leaves: one wishes that one had not been so nice.  A romance, and it is the hero who does the damage.
  // True: that is how the Scarecrow Wedding came about, and one is on the way to it with a sword.  Believed: it is a pretty thing to do, and costs nothing. (The banner of the guardian says: they have kept you a seat. Now one knows why.)
  { id: 'v_posy', name: 'A Foot a Year', by: { thing: 'v_scare_m', where: 'way', line: 'A scarecrow with flowers in his fist. He is looking across the field.' }, at: 'crowfield',
    offer: ['Behind him is a row of holes, a foot apart. The first is very old.', 'A foot a year. He has thirty still to go.', 'Cornflowers do not keep for thirty years.'],
    yes: 'Take her the flowers.', no: 'Let him walk.',
    steps: [
      { do: 'find', what: 'v_scare_f', where: 'way', as: 'lay', label: 'Take her the posy', lines: ['You lay it in the crook of her arm. The arm was not bent before.'] },
      { do: 'guardian', label: 'See what the music is for', on: [['it', 'Music, from the next field. Somebody is putting out chairs.']] } ],
    end: [['straw_guest', 'Bride\'s side, or groom\'s? You have some of both on you.'], ['straw_guest', 'You cut the cake. Then you cut the groom. We did clap.'], ['straw_guest', 'They had kept you a seat.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Buttonhole', slot: 'amulet', text: 'A cornflower and an ear of wheat. Everybody had one. Yours had been put on one side, with a card.' } },
    who: 'straw_guest', hour: 'I was asked for the whole day. I have nowhere to be.', after: [['straw_guest', 'It was a lovely service. Short.']], book: 'At Crowfield there are two holes in the ground, a hand apart. Nobody stands in either of them.' },

  // ================================================================ the Drownmill
  // A widow has had a very small coffin made, for a loaf of bread.  Leaves: one puts down what one is eating. Terrible, and there is no villain in it.  A mother's story.
  // True: in the year without corn he told her to take him to the mill, for there were four of them; and she did.  Believed: she is odd, or it is a saying. (Her children have never asked. That is all that is said about whether they know.)
  { id: 'v_bread', name: 'It Was Good Bread', by: 'mercy_goodge', at: 'drownmill',
    offer: ['It is a small one, I know. It is for a loaf.', 'The year there was no corn, we brought what there was.', 'Forty loaves I had of it. He kept one back, on the top shelf.', 'Would you fetch it out to me? I should like to do it properly.'],
    yes: 'I will fetch it out.', no: 'It is only bread.',
    steps: [
      { do: 'carry', what: 'l_small_coffin', name: 'the last loaf', rule: 'whole', where: 'side', to: 'gate', label: 'Bring the last loaf out to her', lines: { up: 'It has its face to the wall, and a small moustache. It just fits.', hurt: 'Mind his head.', out: 'She takes it from you in both hands.' } },
      { do: 'letter', from: 'The paper it was wrapped in, out of the miller\'s book', hand: 'official', text: 'Brought by Mercy Goodge, on her back: one sack. Asked her what was in it. She said, Harold. Asked her whether she was sure. She said that he was. He had been quite firm about it. There are four of them at home. Forty loaves, less my tenth. I told her that one should never waste.' } ],
    end: ['I said to them: your father has seen to it.', 'It was good bread.', 'They are all very tall.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Harold\'s Belt', slot: 'legs', text: 'Six new holes, each a little further in. He had said that he was only taking up less room.' } },
    hour: 'Dinner time. I have never liked to sit down at dinner time.', after: ['They are coming on Sunday. I have to tell them to mind the lintel.'], book: 'Four tall people carried a very small coffin. They did not ask what was in it. The youngest took off his hat.' },

  // The door of an empty henhouse bangs in the wind, and one shuts it. A long way off somebody is unable to die.  Leaves: one goes back and looks whether the stove is off.  A farce in two sittings, with a river.
  // True: he has held up the ferry of the dead for twenty-three years because he could not remember whether he had shut the hens in. He had not.  Believed: it is only a door. (The last three words of it are the whole man.)
  { id: 'v_hens', name: 'Did I Shut the Hens In?', by: { thing: 'p_dovecote', where: 'side', line: 'A henhouse, long empty. The door stands open, and bangs.' }, at: 'drownmill',
    offer: ['One white feather, and nobody at home.', 'On the door in chalk, large and worried: SHUT ME.', 'It bangs again.'],
    yes: 'Shut it.', no: 'Let it bang.',
    steps: [
      { do: 'find', what: 'p_dovecote', where: 'side', as: 'close', wakes: 'mill_ghast:1', label: 'Shut the door of the henhouse', lines: ['You drop the latch. It holds. Something had hold of the other side.'] },
      { do: 'wait', places: 2, label: 'Walk on. It was only a henhouse' },
      { do: 'meet', who: 'ham_purkiss', at: 'skull_catacombs', label: 'Somebody is holding up the ferry', lines: ['After you. I cannot get in yet. There was something.', 'I had one foot in the boat, and I thought: the hens.', ['hero', 'By the mill? The door is shut.'], 'You saw it? With the latch down?', ['hero', 'I shut it.']] } ],
    end: [['ham_purkiss', 'You cannot know what that is to me. Twenty-three years I have stood here.'], ['ham_purkiss', 'And the gate?']],
    pay: { gold: 1, xp: 1, thing: { name: 'Dorothy', slot: 'helm', text: 'One white feather. He had four hens. He has asked you not to tell him about Dorothy.' } },
    who: 'ham_purkiss', hour: 'As soon as I am across. It was only the hens. The hens, and the gate.', after: [['ham_purkiss', 'I have one foot in. Did you happen to see a stove?']], book: 'The ferry of the Skull Catacombs has got as far as the middle of the river. There is some question about a gate.' },

  // ================================================================ the Weeping Orchard
  // Two sisters do not speak, and want a stranger to count the apples on their father, who has come up as a tree on the boundary.  Leaves: one would like to have a sister, or to ring her up.  A farce over a hedge, with shears.
  // True: each of them wants to be the favourite, and ties apples on her own side at night, and cuts the other's off; and when he bleeds, both are there with a bandage.  Believed: the tree knows which of them he liked best.
  { id: 'v_lean', name: 'Which Way He Leans', by: 'sophy_pargeter', at: 'weeping_orchard',
    offer: ['Tell her that Father leans towards me.', ['lettice_pargeter', 'Tell HER that it is his hip.'], 'We buried him on the border. He came up as a tree.', 'Count his apples, on both sides. No favours, or I set her on you.'],
    yes: 'I will count them.', no: 'I will not come between you.',
    steps: [
      { do: 'find', what: 'h_oak_crooked', n: 2, where: 'way', as: 'touch', label: 'Count his apples: {n} of {of} sides', lines: ['Sophy\'s side, fifteen. Three of them are tied on, with blue wool.', 'Lettice\'s side, fifteen. Three are tied on here as well, with red.'] },
      { do: 'hold', what: 'h_oak_crooked', where: 'way', sec: 25, of: ['pruner'], label: 'Keep the shears off their father', lines: ['Shears, on both sides. He rustles. He is trying to stand up straight.'] },
      { do: 'slay', foe: 'pruner', name: 'The Estate Pruner', title: 'By the book', size: 1.4, trait: 'shell', where: 'way', rise: 'Overhanging on both sides! It ALL comes off! And you have a long neck!', fall: 'A little off the top, I said. Not mine!', label: 'Stop the one with the long shears', then: [['it', 'One branch is off. It bleeds a good deal.'], ['it', 'Two bandages come through the hedge at once, one red, one blue.']] } ],
    home: true, end: [['hero', 'Fifteen each. Three of yours are tied on.'], 'Three? I tied on FOUR! The old cow has been over here with scissors!', ['lettice_pargeter', 'Tell her that supper is at six.'], 'Tell her that I can hear her.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Blue Wool, Red Wool', slot: 'gloves', text: 'Two mittens, one of each. They were knitted on the same night, on two sides of a hedge.' } },
    hour: 'Six. No, she has six. Tell her that I shall take seven.', after: ['He dropped one on the curate. We both laughed. Separately.'], book: 'The sisters Pargeter take their supper under the tree. Now and then he drops something on the table, exactly in the middle.' },

  // ================================================================ the Thornwood Barrow
  // A bride ran away nine hundred years ago, and every midsummer since then one of her family has come to the hill and shouted in that she is nearly ready.  Leaves: one would like to shout something in to somebody.  A love story, and it is not about the bride.
  // True: he has known it from the first evening, and has cut every excuse into the stone, because it was kind of them, and because nobody else ever called.  Believed: when they run out of excuses he will come out.
  { id: 'v_hair', name: 'She Is Just Doing Her Hair', by: 'biddy_fairlock', at: 'thornwood_barrow',
    offer: ['SHE IS JUST DOING HER HAIR! You must shout. It is a thick hill.', 'Nine hundred years one of us has come, every midsummer, with an excuse.', 'I have used the gloves, the dog and the rain. I have nothing left.', 'Go in, and see how he is taking it. I shall keep shouting.'],
    yes: 'I will go in to him.', no: 'Tell him the truth.',
    steps: [
      { do: 'find', what: 'v_menhir_b', n: 4, where: 'way', as: 'read', label: 'Something is cut into the stones: {n} of {of}', lines: ['He has cut them all into the stone. She has lost a shoe.', 'She is on the pot. That one stood for sixteen years. He never asked.', 'She has gone back for her gloves. That one he has underlined.', 'Low down, the oldest of all: she is not coming. How kind they are.'] },
      { do: 'guardian', label: 'See how he is taking it', then: [['it', 'Beside her plate lies his chisel. It is worn down to the handle.']] } ],
    home: true, end: [['hero', 'He knew. He wrote down every one. He liked the gloves.'], 'The gloves were mine. I was seven.', 'I made it up on the way here.', 'Who am I to shout to now?'],
    pay: { gold: 1, xp: 1, thing: { name: 'She Has Lost a Shoe', slot: 'boots', text: 'White, very small, nine hundred years old. The first of them took it along, so as to have something to show.' } },
    hour: 'Midsummer. I find that I am free.', after: ['I came by and shouted good morning. I felt silly.'], book: 'In nine hundred years nobody had thought of: sorry. Biddy Fairlock has cut it in at the bottom, where there was room.' },

  // A fiddler knows a tune that begins in the middle, and has heard the front half of it coming out of a hill.  Leaves: one hums.  A comedy, and a dance for people who have waited nine hundred years to be asked.
  // True: there were five fiddlers. The bride went with the fifth, and he took the second half along in his head; he is their great-great-grandchild, many times over.  Believed: a tune gets worn down in a family, like a spoon.
  { id: 'v_band', name: 'It Begins in the Middle', by: 'robin_gutteridge', at: 'thornwood_barrow', need: { done: ['v_hair'] },
    offer: ['I know a tune that begins in the middle.', 'It came down in the family like that. Nobody has the front half.', 'Last night I slept against this hill, and I heard the front half.', 'You have a sword and I have a fiddle. In we go.'],
    yes: 'Bring your fiddle.', no: 'Sleep somewhere else.',
    steps: [
      { do: 'lead', who: 'robin_gutteridge', where: 'gate', to: 'end', label: 'Take the fiddler in to the fiddlers', lines: { up: 'Is my collar straight? They are professionals.', on: ['The same small piece, again and again. They never finish it.'], fear: 'Hit him with me! Not with the fiddle!', out: 'They have stopped looking at their hands. They are looking at me.' } },
      { do: 'stay', who: 'robin_gutteridge', where: 'end', sec: 24, label: 'Hear how it goes on', lines: [['it', 'Four fiddlers, five stools. The guests have turned to the door.'], ['it', 'On the music it says: when the bride comes in, the other half.'], ['it', 'He plays it. All the dead stand up. The door stays shut.'], ['it', 'So they dance. Centuries of dust come out of the bridesmaids. And a leg.']] } ],
    end: ['Our man had it by heart, and never stayed to play it.', 'I asked the bass about him. He looked at me, and began to laugh.', 'It is the nose, he says.', 'She went with the band.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Fifth Bow', slot: 'offhand', text: 'Left on a stool by a man who had gone out for some air. So had the bride.' } },
    hour: 'Not Saturdays. Saturdays are weddings.', after: ['I told the lady who shouts. She laughed until she had to sit down.'], book: 'Robin Gutteridge has the whole of a tune. He plays it at weddings, and always looks at the door.' },

  // ================================================================ the Sealed Sanctuary
  // A monk went out for bread, and when he came back there was a wall. He thinks that it is on account of something he confessed.  Leaves: one laughs at a duck, and is ashamed of it at once. Terrible.  An inquiry, and a breakfast, fifty years late.
  // True: none of them had ever done anything, so they made it up, not to disappoint the abbot; he found that out, and walled them in to keep them as they were.  Believed: a dreadful sin was committed here. (Every page in the scriptorium stops in the same word. It is the one he had gone to fetch.)
  { id: 'v_ebb', name: 'What Brother Ebb Did', by: 'brother_ebb', at: 'sealed_sanctuary',
    offer: ['I only went out for the bread.', 'When I came back there was a wall. That was fifty-two years ago.', 'It was me. I had confessed to something, and the abbot took it hard.', 'Go down, and read what he wrote about me. Take them the bread.'],
    yes: 'I will look for his book.', no: 'Let it lie.',
    steps: [
      { do: 'letter', from: 'The abbot\'s book', hand: 'old', text: 'Thirty years I have heard them. Brother Paul has stolen a duck. We have no duck. Brother Giles has thought ill of a cardinal, but could not say which. Today Brother Ebb tells me that he has killed a man. I have enquired. There is no man. There is no duck. They have nothing to confess, and they make it up, so as not to disappoint me. I have never met such people. They would not last a week out there. They must on no account get out. I have sent for lime.' },
      { do: 'order', things: ['v_ink_sconce', 'v_ink_bell', 'v_ink_desk'], where: 'side', rhyme: 'The rule of the house, over the door: light, then the bell, then work.', wrong: 'ink_hermit:2', label: 'Begin the day as they did', then: [['it', 'They come up out of the lime. All eleven stop at one word: bread.']] },
      { do: 'find', what: 'v_ink_desk', n: 3, where: 'far', as: 'lay', label: 'A loaf to every desk: {n} of {of}', lines: ['Brother Paul smells it. He stops writing.', 'Brother Giles moves over, so that there is room for a plate.', 'The last one holds it to his cheek. Then he writes the word.'] } ],
    home: true, end: [['hero', 'There was no man. There was no duck, either.'], 'The others always had something. I did not like to go in with nothing.', 'I said that I had killed a man. It came to eleven.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Our Daily', slot: 'amulet', text: 'The last page from the eleventh desk. It stops there. Somebody has drawn a very small loaf in the margin.' } },
    hour: 'Not before six. The baker opens at six.', after: ['Do take one. I still buy twelve.'], book: 'Brother Ebb buys twelve loaves every morning, and carries them up the hill. The birds there are very stout.' },

  // ================================================================ the Forsaken Wilds
  // A landlady barred seven guests in against the wolves, told them not to say a word until she was back, and could not get back for eleven weeks.  Leaves: one laughs out loud, and that is exactly what it is for.  A tale of terror that turns out to be about a bill.
  // True: they are alive, and think that she is dead, and do not talk, out of respect. And she could have come back after a week: she was at her sister's, who has a bath. She only owns up to it afterwards.  Believed: it is quiet in there because they are.
  { id: 'v_word', name: 'Not a Word', by: 'bet_gathercole', at: 'forsaken_wilds',
    offer: ['Not so loud. They hunt by ear.', 'I barred them in, and said: not a word until I am back.', 'Then I could not get back. That was eleven weeks ago.', 'It is so quiet in there. You go. I have only a key.'],
    yes: 'I will look.', no: 'Knock, then.',
    steps: [
      { do: 'slay', foe: 'moor_wolf', name: 'The One That Listens', title: 'On the doorstep', size: 1.6, trait: 'polite', where: 'side', rise: 'It has no eyes. It bends its head. It has heard you breathe.', fall: 'Behind the door somebody moves a chair, very softly.', label: 'Something lies across the doorstep' },
      { do: 'stay', who: 'silent_guest', where: 'here', sec: 14, label: 'Take down the bar, and sit with them', on: [['it', 'Seven guests at a long table. Not one of them moves.']], lines: [['it', 'One of them pushes the salt across to you.'], ['it', 'On a slate: Mrs Gathercole has not come back. We do not like to talk.'], ['it', 'In the middle stands a saucer. For a wreath, it says. Four shillings.']] } ],
    home: true, end: [['hero', 'They are alive, all seven. They think that you are not.'], 'Eleven weeks. All seven. And the privy is outside.', 'And nobody has said a word about the smell.', ['hero', 'They are collecting for a wreath. Four shillings.'], 'Four! After all that ham!'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Saucer for a Wreath', slot: 'amulet', text: 'Four shillings on a black ribbon. She would not spend it, and she would not give it back.' } },
    hour: 'After closing. I have learnt to listen to nothing at all.', after: ['The wolf? I looked once, after a week. Then I was at my sister\'s. She has a bath.', 'They still whisper. Do not tell them about the bath.'], book: 'The Last Lamp is open again. It is the quietest house on the moor, and the ham is cut a little thinner.' },

  // A boy turned a signpost for a joke, more than fifty years ago, and has stood beside it ever since to tell people the right way.  Leaves: one has to go outside for a moment.  Seven people, a small boy, and forty miles to supper.
  // True: they saw it, and they saw him, and they went the wrong way for a little, to please him, and died of it on the way back.  Believed: they trusted the stone.
  { id: 'v_bend', name: 'As Far as the Bend', by: 'eli_thorpe', at: 'forsaken_wilds',
    offer: ['Left! It points right, but it is left.', 'A boy turned the stone, fifty-three years back. For a joke.', 'Seven pilgrims went right. I have stood here ever since.', 'I have never liked to look. Come with me, or I shall turn round.'],
    yes: 'I will go with you.', no: 'Left, then.',
    steps: [
      { do: 'lead', who: 'eli_thorpe', where: 'gate', to: 'end', label: 'Go with Eli as far as the bend', lines: { up: 'Slowly. I have never been past this stone.', on: ['Seven pairs of feet. They stood here for quite a while.', 'Raisins. Seven, in a row. Just where I would have found them.'], fear: 'Behind me! I have stood about for long enough!', out: 'There are their shoes. There they are. All seven point towards home.' } },
      { do: 'letter', from: 'A journal, in a pilgrim\'s satchel', hand: 'neat', text: 'At the stone by four. Somebody has turned it. There is a very small boy behind the gorse, with both hands over his mouth. Sister Ottoline says that we had better go the wrong way for a little, as it would be such a disappointment to him. Brother Eamon says that it is forty miles to supper. We have voted. We go as far as the bend, and then we turn round.' } ],
    end: [['hero', 'They had turned round. The night was quicker.'], 'They saw me?', 'I was holding my breath. I thought that I was so quiet.', 'Read me the bit about the disappointment again.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Six to One', slot: 'legs', text: 'A purse for the belt, with seven beans in it, for voting. Six are white. The black one has been bitten.' } },
    hour: 'Dusk. I walk as far as the bend, and then I turn round.', after: ['Left. I say it more quietly now.'], book: 'Eli Thorpe goes as far as the bend every evening, and turns round. He says that somebody ought to.' },

  // The great boar killed three brothers and carried the fourth home by the collar. He is a farmer now, and asks that it should be quick.  Leaves: one looks at the gate.  A hunting story, told from the side of the gate.
  // True: he has come down every autumn since, to see whether the boy was all right.  Believed: the farmer wants revenge.
  { id: 'v_four', name: 'He Brought Four of Us Back', by: 'rafe_dunnage', at: 'forsaken_wilds',
    offer: ['They say that he brought three of the hunters back.', 'It was four. I was seven, and I held the dogs.', 'My brothers still hang on his back. Me he set down at this gate.', 'He is old, and it hurts him to walk. Make it quick. I cannot.'],
    yes: 'I will make it quick.', no: 'Let him walk.',
    steps: [
      { do: 'stay', who: 'rafe_dunnage', where: 'gate', sec: 12, label: 'Wait at the gate with him', lines: ['Every autumn he has come down and looked over this gate.', 'I used to pretend to be asleep. He always waited a bit.', 'This year he has not come.'] },
      { do: 'guardian', label: 'Make it quick', then: [['it', 'He had already set out. He lies with his head towards the gate.'], ['it', 'Three men have come loose from his back, one after another.']] } ],
    home: true, end: ['There will be four graves, behind the house.', 'People will ask me who is in the big one.', 'The one who brought us home, I shall say.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Held by the Collar', slot: 'shoulders', text: 'A boy\'s coat, let out four times. There are tooth marks in the collar. Whoever made them took great care.' } },
    hour: 'Autumn, about dusk. I shall be at the gate in any case.', after: ['I have left it open. I know. It is only a gate.'], book: 'There are four graves behind the Dunnage farm. The large one has the view.' },

  // ================================================================ the Abandoned Barracks
  // A mother has heard that her dead son is got up at five every morning, and would like him to have one lie-in.  Leaves: one shouts for joy, and ducks.  A comedy with four hundred dead men in it.
  // True: he is not in there. He ran away thirty years ago, and a friend has answered to his name ever since.  Believed: he fell with the rest. (The two lines before the last one are the same question, once with shame and once without.)
  { id: 'v_noise', name: 'Keep the Noise Down', by: 'mab_tuckett', at: 'abandoned_barracks',
    offer: ['They have my boy up at five. Every morning, for thirty years.', 'He is dead. That has never got him out of anything.', 'He never could get up. I used to hold an egg under his nose.', 'One lie-in. Go and hit somebody, if you have to. Quietly.'],
    yes: 'I will keep them quiet.', no: 'Let him get up.',
    steps: [
      { do: 'find', what: 'v_barr_drums', n: 2, where: 'side', as: 'cut', wakes: 'belly_drummer:1', label: 'Keep the noise down: {n} drums of {of}', lines: ['You cut the skin. The drummer is still strapped to it. He objects.', 'And the other. Now you can hear somebody calling names.'] },
      { do: 'listen', who: ['sergeant_crale', 'dob_pugh'], where: 'side', label: 'Somebody is calling the roll', lines: [['sergeant_crale', 'Tuckett!'], ['dob_pugh', 'Present.'], ['sergeant_crale', 'Pugh!'], ['dob_pugh', 'Present.']] },
      { do: 'meet', who: 'dob_pugh', where: 'side', label: 'Ask the man who answered twice', lines: ['Shh. I do Tuckett as well. He went for water.', 'Say present for me, Dob, he said. I shall only be a moment.', ['hero', 'When was that?'], 'Is he back?'] } ],
    home: true, end: ['You with the spear! Does your mother know that you are a skeleton?', ['hero', 'He is not in there. He went for water, thirty years ago.'], 'He ran away?', 'He is alive?', 'I shall kill him.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Egg Cosy, Regimental', slot: 'helm', text: 'Knitted for one egg, in the colours of his regiment. It goes over a head, for anybody who does not mind about the bobble.' } },
    hour: 'Not before nine. It runs in the family.', after: ['I have boiled the egg. It is in my pocket. It can wait.'], book: 'Somebody in the barracks still answers for two. For Tuckett he puts on a slightly deeper voice.' },

  // A deserter has come back with the water he was sent for, and does not dare to go in.  Leaves: one straightens one's back. The best end in the book.  A tale of two privates and a bucket.
  // True: Pugh has waited thirty years in order to lie down, and all it needs is somebody who is up at five in any case.  Believed: they will shoot him, or never forgive him. (The whole game in three words. Nobody remarks on it.)
  { id: 'v_water', name: 'He Went for Water', by: 'kit_tuckett', at: 'abandoned_barracks', need: { done: ['v_noise'] },
    offer: ['Has she gone? The lady with the egg?', 'I was sent for water. I have still got the bucket.', 'Dob said that he would answer for me. Just the once.', 'I have filled it. Will you come in with me? I cannot do it alone.'],
    yes: 'Walk behind me.', no: 'She is behind you.',
    steps: [
      { do: 'lead', who: 'kit_tuckett', where: 'gate', to: 'end', label: 'Bring Tuckett in, and his bucket', lines: { up: 'I shall go first. No. You go first.', on: ['I was nineteen, and it was such a nice morning on the other side.', 'I have not slept past five since. Not once.'], fear: 'Present! I mean, help!', out: 'I have not spilt any. Look.' } },
      { do: 'listen', who: ['dob_pugh', 'kit_tuckett'], where: 'end', label: 'Keep out of their way', lines: [['dob_pugh', 'You took your time.'], ['kit_tuckett', 'There was a queue.'], ['dob_pugh', 'Is it cold?'], ['kit_tuckett', 'It was.'], ['dob_pugh', 'Then I think that I shall lie down now, if nobody minds.']] } ],
    end: ['He asked if I would say present for him. Only until he is up.', 'That is at five.', 'I am up anyway.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Bucket', slot: 'offhand', text: 'Issued for one fetching of water. He had it for thirty years, and never kept anything else in it.' } }, flag: 'v_tuckett_home',
    hour: 'Five in the morning. I do Dob first, and then I am free.', after: ['She held it under my nose. It was still the same egg.'], book: 'Every morning at five Tuckett and Pugh are both present. It is the other voice now.' },

  // ================================================================ the Bellfounders Yard
  // The night watchman of the graveyard was told to dig when a bell rings. The graveyard belongs to a bell foundry.  Leaves: one's shoulders come down by a hand's breadth.  A horror story that ends in the weather.
  // True: the dead do ring; they are quite dead, and only want to know something small.  Believed, by him, for twenty-two years, every night: he has let eleven people suffocate.
  { id: 'v_dig', name: 'If It Rings, Dig', by: 'sam_tapley', at: 'bellfounders_yard',
    offer: ['If a bell rings, dig. That was all they told me.', 'This is a bell foundry.', 'Eleven graves, a string in each, and twenty-two years. I never knew which.', 'Shut them up for me, just once. Then I could hear mine.'],
    yes: 'I will make them quiet.', no: 'Dig, then.',
    steps: [
      { do: 'find', what: 'v_bell_hung', n: 3, where: 'way', as: 'close', label: 'Tie up the bells: {n} of {of}', lines: ['You tie up its tongue in a rag.', 'That is the second. You begin to hear your own feet.', 'Now it is quiet. You had forgotten what that is like.'] },
      { do: 'stay', who: 'sam_tapley', where: 'gate', sec: 12, label: 'Listen with him', lines: ['The string goes round a finger. In case one of them was not dead.', 'I have always told myself that it was the foundry.', 'There. That is not the foundry.'] },
      { do: 'hold', who: 'sam_tapley', where: 'gate', sec: 40, label: 'Keep them off him while he digs', lines: ['I am coming! I am twenty-two years late, but I am coming!', 'He is knocking on the lid!', 'He would like to know whether it is raining.'] } ],
    end: ['He is quite dead. He had only wondered.', 'I said, a little, from the west. He thanked me, and lay down again.', 'Twenty-two years I have not slept. For the weather.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A String with a Loop in It', slot: 'ring', text: 'One end goes round a finger, the other to a bell. One may pull it for small things as well.' } },
    hour: 'Nights. I quite like it, now that I know what they want.', after: ['Number four asked after his wife. Remarried, I said. You can hear him turning.'], book: 'Sam Tapley answers to ten of them now. It is mostly the weather. Number seven has never rung, and there are scratches on that lid, on the inside.' },

  // ================================================================ the Charnel Vaults
  // A dressmaker takes people's measurements, sends them down the stairs, and has never seen one of the coats.  Leaves: one does up one's top button. The coldest one in the book.  A tale about regular work.
  // True: they are shrouds, and whoever is measured is dead by the time it is finished.  Believed: winter coats for the poor. (The loom has stopped by the time she understands it. That is luck. She knows that it is.)
  { id: 'v_buttons', name: 'Where Does It Do Up?', by: 'cora_threadgold', at: 'charnel_vaults',
    offer: ['Arms out. Thank you. I only measure.', 'They send up a list and the money. I send figures down. For coats.', 'They are very quick, and nobody has ever complained about the fit.', 'Bring me one up. I have never once been shown a hem.'],
    yes: 'I will bring you one.', no: 'Put the tape away.',
    steps: [
      { do: 'follow', label: 'See what becomes of the coats', signs: [['l_scroll', 'Her figures. Each name has been ticked, and a day put beside it.'], ['p_silkloom', 'The loom. Three days, sometimes four. Pennies in the hems, always in pairs.'], ['v_altar_rack', 'Pegs, each with a coat and a name. One is in your size.']] },
      { do: 'guardian', label: 'Speak to whoever is weaving', then: [['it', 'The loom stops.']] } ],
    home: true, end: ['What a beautiful hem. Look how it hangs.', 'But where are the buttons?', 'Oh.', 'I measured my sister on Monday. It was to be a surprise.', 'I measured you as well. I do it without thinking.'],
    pay: { gold: 1, xp: 1, thing: { name: 'No Buttons', slot: 'chest', text: 'Very well cut, and in your size. It is meant for lying down in, but one can walk in it if one has to.' } },
    hour: 'Any time, as long as I may sit on my hands.', after: ['I have burnt the tape. I still look at people\'s shoulders.'], book: 'Cora Threadgold makes buttons now. Her sister has a coat with forty of them, and is asked to do them all up.' },

  // A woman of ninety-four has packed, and is waiting for her shroud, which has wanted only the left sleeve since she was thirty.  Leaves: one is glad and sad at once, and goes and washes one's hair.  A love story from both ends. The choice hurts.
  // True: her husband, dead for sixty years, unpicks it every night, so that she shall have another spring; he has never asked whether she wanted them, and she does not thank him.  Believed: bad service.
  { id: 'v_sleeve', name: 'The Left Sleeve', by: 'flora_yardley', at: 'charnel_vaults', need: { done: ['v_buttons'] },
    offer: ['I am ninety-four, and I was told that it would be ready.', 'My shroud. Somebody measured me when I was thirty, and they began.', 'It has wanted only the left sleeve ever since.', 'I am tired, my dear. Go and shout at them. I have no breath.'],
    yes: 'I will shout.', no: 'There is no hurry.',
    steps: [
      { do: 'slay', foe: 'loom_doll', name: 'The Forewoman', title: 'Nobody touches the work', size: 1.5, trait: 'tether', where: 'side', rise: 'Every day I put that sleeve in. Every morning it is out.', fall: 'It is him. He sits under the loom.', label: 'Ask at the loom' },
      { do: 'meet', who: 'arthur_yardley', where: 'side', label: 'See who sits under the loom', lines: ['Shh. They weave it by day. By night I have it out again.', 'She cannot come before it is finished, you see. And I thought: not yet.', 'Is she well? Has she had another spring?'] },
      { do: 'choose', title: 'What do you tell him?', opts: [
        { name: 'She is tired', line: 'Then he will let it be finished.', usual: true, flag: 'v_flora_came', say: [['arthur_yardley', 'Sixty of them? I lose count, in the dark.'], ['arthur_yardley', 'I shall do it myself. I ought to know by now how it goes.']] },
        { name: 'She is well', line: 'Then he will have it out again, and she will have another spring.', flag: 'v_flora_stays', say: [['arthur_yardley', 'I am so glad. Do not say that it was me. She minds.']],
          end: ['Not ready. Still. I hope that his hands drop off, whoever it is.', 'Well. Then I suppose I had better put the beans in.'], hour: 'Nights. It seems that I am going to be here.', book: 'Flora Yardley is ninety-five, and has not forgiven anybody. The beans are doing very well.' } ] } ],
    home: true, end: [['hero', 'It will be ready tonight. Arthur is doing it.'], 'Arthur? Sixty years of draughts and dead friends, and nobody ASKED me?', 'Tonight. And I have not washed my hair.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Woven by Day', slot: 'gloves', text: 'A left sleeve, sixty years in and out of the loom. By now it is as soft as breath.' } },
    hour: 'Tonight I cannot. After that I shall have all the time there is.', after: ['Beans are up. There is nothing to be done about it.'], book: 'Flora Yardley died in her sleep, with her hair washed. Both sleeves were in. He had done the cuffs himself.' },

  // ================================================================ the Hanging Ossuary
  // A widow was tattooed on her husband's back when she was twenty; now his skin hangs on a line, and she would like to see herself once more as she was.  Leaves: one is speechless with happiness, over a skin.  The best love story on that rope.
  // True: he went every spring and had her brought up to date.  Believed: there is a girl of twenty on it. (Picture for whoever builds it: the brown hair can still be seen under the grey.)
  { id: 'v_skin', name: 'With My Hair Down', by: 'moll_sayer', at: 'hanging_ossuary',
    offer: ['My husband had me on his back. With my hair down, and a ship.', 'I was twenty. Nobody could get him to wear a shirt.', 'Now they have him on a line in there, and me with him.', 'I should like to see her once more. Fetch us out.'],
    yes: 'I will fetch you out.', no: 'Remember her as she was.',
    steps: [
      { do: 'slay', foe: 'flayed_watchman', name: 'Whoever Does the Washing', title: 'Mondays', size: 1.4, trait: 'hides', where: 'side', rise: 'They are not dry yet.', fall: 'Not in the sun. She will fade.', label: 'Find the line where they are hung out' },
      { do: 'carry', what: 'v_oss_bundle', name: 'a sailor, folded', rule: 'whole', where: 'side', to: 'gate', label: 'Bring them out without a crease', lines: { up: 'A ship in full sail, and a woman of sixty, with spectacles.', hurt: 'Mind the rigging.', out: 'You hold him up to the light for her.' } } ],
    end: ['But that is me.', ['it', 'Under the grey you can still see the brown.'], 'Every spring he went. The ship wanted painting, he said.', 'He has put in the spectacles.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ship Wanted Painting', slot: 'chest', text: 'A jersey with no back to it. He had them all knitted like that. He said that it was for the heat.' } },
    hour: 'Winter nights. He was the warm one.', after: ['He is over the bed. He always did want the whole wall.', 'When he breathed, the ship rolled. When he scratched, I winked.'], book: 'Moll Sayer hangs over her own bed, aged sixty, with her hair down. She says good night to all three: him, her, and the ship.' },

  // ================================================================ the Skull Catacombs
  // A debt collector has a claim on a man who has died, and will not see why that should alter anything.  Leaves: one counts one's cups, and puts the kettle on.  A comedy about forty gold and a wheelbarrow.
  // True: the debtor was no good at all: he lied, he drank the tea, and every Saturday he stole a cup. Nobody else ever came.  Believed: it is about the money. (The one man in this book who was not secretly kind, and is missed.)
  { id: 'v_debt', name: 'A Little Short', by: 'theodore_scrimshaw', at: 'skull_catacombs',
    offer: ['Forty gold and a wheelbarrow. And then he dies on me.', 'Dying does not discharge it. I have looked that up.', 'Every Saturday he came, drank my tea, and said that he had not got it.', 'Here is the bill. Get a receipt. The stairs do not agree with me.'],
    yes: 'Give me the bill.', no: 'Write it off.',
    steps: [
      { do: 'letter', from: 'A bill, on good paper', hand: 'neat', text: 'To Gilpin Lodge, deceased. Forty gold, lent in March. One wheelbarrow, lent in April, so that he might earn the forty gold. He has sold it. Received on account: one tooth, not his own. Change was given. Reminders: three hundred and sixty-four, given by hand, all on Saturdays. Cups missing after each: one. Dying has been noted, and does not affect the above. To be paid at once, or on Saturday.' },
      { do: 'slay', foe: 'grave_pike', name: 'Gilpin Lodge, Debtor', title: 'A little short just now', size: 1.4, trait: 'debt', where: 'side', rise: 'Saturday already? I am a little short! Kiss my arse, and pour the tea!', fall: 'All right! It is in the sack! Count it. You always do.', label: 'Present the bill to Gilpin Lodge' },
      { do: 'give', who: 'theodore_scrimshaw', where: 'gate', what: 'a sack that clinks', label: 'Take the sack up to Mr Scrimshaw', lines: ['These are teacups. These are MY teacups.', 'Three hundred and sixty-four. The thieving old swine has kept them all.', 'So he will not be coming on Saturday.'] } ],
    end: ['I bought them by the dozen. I always put out a good one.', 'Would he care to borrow some more, do you think?'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Kettle Holder', slot: 'gloves', text: 'Quilted, with two scorch marks. One is his. The other is from somebody who always offered to pour.' } },
    hour: 'Saturdays. I find that I have nobody coming.', after: ['LODGE! THERE IS NO HURRY ABOUT THE WHEELBARROW!'], book: 'Theodore Scrimshaw has lent a dead man five gold. It falls due on a Saturday.' },

  // ================================================================ Thornwick Motte, which is held against its own dead (a siege: here one only asks at the gate)
  // A woman sewed a name into every shirt that went to the war, so that they should be sent home; now they are outside the gate, and would like to know who they are.  Leaves: one holds one's breath with the enemy.  A war story from the mending basket.
  // True: they do not storm the gate out of hatred; they have forgotten where they belong, and one of them is hers.  Believed: they are monsters, and she is counting them.
  { id: 'v_names', name: 'A Name in the Collar', by: 'sib_arkle', at: 'hollow_bastion',
    offer: ['I sewed the name into every one of those shirts.', 'So that they should be sent home. Nobody was left to send them.', 'Now they stand out there, and want to know who they are.', 'Cut me out the collars, before the next lot. I know my own stitch.'],
    yes: 'I will bring them up.', no: 'Not under fire.',
    steps: [
      { do: 'take', what: 'a collar with a name in it', n: 5, of: ['uc_footman', 'uc_pikeman', 'uc_climber'], label: 'Cut out the collars: {n} of {of}' },
      { do: 'guardian', label: 'Hold the gate until it gets light' },
      { do: 'hold', who: 'sib_arkle', where: 'gate', sec: 30, spare: true, of: ['uc_footman', 'uc_pikeman', 'uc_climber'], label: 'She reads the names. Strike nobody', lines: ['Thomas Dyer. John Penny. The other Penny.', ['it', 'They come up to the wall, and stop, and turn out their collars.'], 'Look at them. Every one of them is hoping.'] } ],
    end: ['Martin Arkle.', 'Open the gate, somebody. That one is mine.'],
    pay: { gold: 1, xp: 2, thing: { name: 'So That He Comes Home', slot: 'chest', text: 'A linen shirt. There is a name in the collar, on the inside, where only one person would feel it.' } },
    hour: 'Evenings, by the lamp. There is always a button.', after: ['He does not say anything. He lets me do his buttons.'], book: 'Five of the Unburied have gone home. The others come up to the wall at dusk, quite peaceably, and turn out their collars.' },

  // ================================================================ the Moonlit Necropolis
  // Mr Lull has three men on his back, and would like to give them his grave.  Leaves: the shoulder aches, and one is fond of him.  The second of Mr Lull: he carries.
  // True: he walked behind them for nine miles and never asked what they were called, and the last of them, who was a professional, cannot lie there and watch him dig.  Believed (by him): once they are in the ground it will have been put right.
  { id: 'v_deep', name: 'Deep Enough for Three', by: 'clarence_lull', at: 'moonlit_necropolis', need: { done: ['v_late'] },
    offer: ['You will forgive me if I do not get up. I am under it.', 'There is a grave in there with my name on it. It is paid for.', 'These gentlemen had better have it. I never asked what they were called.', 'Somebody ought to walk in front. With a sword, if you have one.'],
    yes: 'I will walk in front.', no: 'You should have spoken up.',
    steps: [
      { do: 'lead', who: 'clarence_lull', where: 'gate', to: 'end', label: 'Walk in front of Mr Lull', lines: { up: 'Lead with the left. I have watched it done.', on: ['Nobody mentioned that it gets into the shoulder. Or that they leak.', 'He paid the toll for all of us, you know. Out of his own pocket.'], fear: 'Gentlemen, please! There are people asleep in here!', out: 'This is mine. Clarence Lull. He gave no trouble.' } },
      { do: 'hold', who: 'clarence_lull', where: 'end', sec: 35, label: 'Stand guard over the hole', lines: ['It has to be deep enough for three.', ['it', 'The lid goes up. The last bearer looks out, and watches him dig.'], ['last_bearer', 'Not like that, sir. Give it here.']] } ],
    end: [['last_bearer', 'Tom Pask. Will Sparks. Old Fitton. You might have asked, sir.'], ['it', 'He gets in with the others, and pulls the lid to.'], 'I have cut all three on the back of my stone.', 'So now I have nowhere to go. I had better go home.'],
    pay: { gold: 2, xp: 2, thing: { name: 'He Gave No Trouble', slot: 'shoulders', text: 'A bearer\'s pad, black felt, worn through on the left. Three men had it before him, who did not like to set it down.' } },
    hour: 'Any day with no funeral in it. I have given them up.', after: ['I am thinking how to begin. I have got as far as: good evening.'], book: 'There is a grave in the Necropolis with one name on the front, and three on the back.' },

  // On a door in the city of tombs is your name, and somebody has scratched it out, as high up as a very short arm can reach.  Leaves: one would like to go down on one knee and say nothing.  A burglary, solved in a kitchen.
  // True: Pip was here, who does not like the dark, with the short candle that had been made for him, and Mira carried him home.  Believed: an enemy wants you forgotten. (What the candle was for: STORY 5, Tuesday. That S comes again in chapter 11. Neither is mentioned here. Mortheus has your name and is only looking for the page: this is why he cannot find it.)
  { id: 'v_door', name: 'It Fell Off', by: { thing: 't_arch_door', where: 'way', line: 'A door with your name on it. Somebody has scratched the name out.' }, at: 'moonlit_necropolis',
    offer: ['With a nail. It must have taken half the night.', 'It is scratched out as high up as a very short arm can reach.', 'On the step stands the end of a candle. It was never a long one.'],
    yes: 'See who was here.', no: 'Leave it so.',
    steps: [
      { do: 'follow', label: 'Follow somebody with very short legs', signs: [['t_candle_floor', 'Small boots. They stopped at every light, and ran to the next.'], ['t_column_stump', 'Beside them goes a long, light step. It never once got ahead.'], ['t_angel_statue', 'Half a bun, in the lap of an angel. It has been bitten first.'], ['t_gravestone', 'In charcoal on a stone: NOT THIS ONE. The S is the wrong way round.']] },
      { do: 'give', who: 'folk_pip', at: 'herrington_hollow', what: 'the end of a candle', label: 'Take somebody his candle back', lines: ['It was not me.', 'I counted to a hundred. Nine times. It was very dark.', ['hero', 'And the name on the door?'], 'It fell off.'] } ],
    end: [['folk_pip', 'You are not to live there. You are going to have a castle.'], ['folk_mira', 'I was never there, and I carried nobody home on my back.'], ['folk_mira', 'He does not like the dark, you know.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Bent Nail', slot: 'ring', text: 'Bent to go round a finger, by somebody with a stone. It has taken one name off one door, and is blunt.' } }, flag: 'v_door',
    who: 'folk_mira', hour: 'Nights. I am told that I know the road.', after: [['folk_mira', 'He has asked me whether there are any other doors.']], book: 'One door in the Necropolis has no name on it. It is understood to have fallen off.' },

  // ================================================================ the Desecrated Cathedral
  // The glazier whose windows show everybody's death is out of red, and it is you who use it up.  Leaves: one falls over with better grace in future.  A comedy for whoever dies often.
  // True: behind all of them there is one with nothing in it but sky, and it came like that.  Believed: it goes on for ever.
  { id: 'v_red', name: 'The North Side', by: 'sidony_leck', at: 'desecrated_cathedral',
    offer: ['Most people get one window. You have the whole north side.', 'The glass shows how people die. I only put in the lead.', 'You always fall on your face. I have to guess what it looks like.', 'Now I am out of red. Fetch me some. It is for you.'],
    yes: 'I will fetch you some.', no: 'Use another colour.',
    steps: [
      { do: 'take', what: 'red glass', n: 5, of: ['glass_apostle'], rate: 1, label: 'Red, for the north side: {n} of {of}' },
      { do: 'find', what: 'p_frames', n: 3, where: 'way', as: 'read', label: 'Look at the north side: {n} of {of}', lines: ['That was the wolves. She has done each piece in its own colour.', 'That was the stairs. All of them. It takes up seven windows.', 'The last one is clear glass. There is only sky in it.'] } ],
    home: true, end: [['hero', 'There is nothing in the last one.'], 'It came like that. I have put it in as it was.', 'Hold still. There. So that is what you look like.'],
    pay: { gold: 1, xp: 1, thing: { name: 'In Good Colours', slot: 'offhand', text: 'One small pane. You are at the bottom on the left, face down. She is sorry about the feet.' } },
    hour: 'While the light is good. After that I only sweep.', after: ['The bear one is my favourite. I had to order more pink.', 'Two more since you were here. Could you try falling on your back?'], book: 'On the north side of the cathedral there is a long row of you. People come a good way to look at the red.' },

  // Mrs Lull has paid six years for a lamp for her late husband, and wants it put out, because he is standing behind a pillar.  Leaves: one goes home and says it, whatever it is.  The third of Mr Lull: he speaks. A good end with three lamps in it.
  // True: she was walking right behind him, and saw him get out; and she did not say anything either, and saw three men get tired.  Believed: a widow wants to stop mourning.
  { id: 'v_lamp', name: 'Number Forty-One', by: 'adeline_lull', at: 'desecrated_cathedral', need: { done: ['v_deep'] },
    offer: ['Is it cold in there? I have brought my own cushion.', 'They keep a lamp in there for my late husband. Number forty-one.', 'I have paid for it ever since. I should like it put out.', 'They say that it is not done. You look like somebody who would.'],
    yes: 'I will put it out.', no: 'Let it burn.',
    steps: [
      { do: 'find', what: 't_lamp_censer', where: 'side', as: 'close', label: 'Put out number forty-one', lines: ['Clarence Lull. It goes out without giving any trouble.'], then: [['it', 'The next three have no names on them. She paid for those, too.']] },
      { do: 'choose', title: 'He has stood behind a pillar since noon', opts: [
        { name: 'Cough', line: 'Somebody has to.', usual: true, say: [['clarence_lull', 'That was not me. I had got as far as: good evening.']] },
        { name: 'Push him', line: 'He weighs very little.', say: [['it', 'He comes out faster than he had meant to.']] } ] },
      { do: 'listen', who: ['clarence_lull', 'adeline_lull'], where: 'gate', label: 'Somebody is standing behind a pillar', lines: [['clarence_lull', 'Good evening.'], ['adeline_lull', 'You got out at the second milestone. I was walking behind you.'], ['clarence_lull', 'You never said.'], ['adeline_lull', 'Nor did you. I thought: he will speak when he is ready.'], ['adeline_lull', 'Six years, Clarence.']] } ],
    end: ['I saw them getting tired. I thought: now he will have to say something.', 'The other three stay lit. We can run to three.', ['clarence_lull', 'You might have brought a cushion for me.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Six Years Paid', slot: 'offhand', text: 'A small brass lamp with a number on it. It was for somebody who turned out not to need it yet.' } }, flag: 'v_lull_home',
    hour: 'Both of us, and together. Apart, you get nothing out of him.', after: ['He talks now. I have a second cushion. It is for my ears.'], book: 'Mr and Mrs Lull have taken the cottage beside the house that is nailed up. They ask who used to live there. They ask out loud.' },

  // ================================================================ the Altar Beneath
  // The man who takes the coats before people go in to be eaten has never yet been able to hand one back, and asks whether one would come out again.  Leaves: one's own coat, brushed.  A farewell to the Vale, in shirt sleeves.
  // True: number one is his own. He had come for the same as everybody, and then somebody handed him a coat.  Believed: he belongs to the place.
  { id: 'v_ticket', name: 'Coats on the Left', by: 'aubrey_tidd', at: 'altar_beneath',
    offer: ['People go in there to be eaten. I take the coats.', 'Four hundred and twelve, this year. What comes back comes by the drain.', 'I have never handed a coat out again. I have only practised.', 'Come back. Only so that I have done it once.'],
    yes: 'I will come back.', no: 'I am not going in there.',
    steps: [
      { do: 'choose', title: 'Coats on the left', opts: [
        { name: 'Give him your coat', line: 'It will be cold in there. You get a ticket.', usual: true, pawn: 'chest' },
        { name: 'Keep it on', line: 'He has four hundred. He does not need yours.', say: ['Quite right. Nobody ever leaves me a good one.'],
          end: ['Back, and in your own coat. Then you had better take mine.', 'I came to be eaten, like everybody. A gentleman handed me his coat.', 'By the time I had found him a hanger, I did not want to.'],
          pay: { gold: 2, xp: 2, thing: { name: 'Number One', slot: 'chest', text: 'The coat of Mr Tidd himself, with the ticket on it. He had hung it up, and had not expected to need it again.' } } } ] },
      { do: 'guardian', label: 'Come back for your coat', on: [['it', 'At the very back hangs number one. The ticket is still pinned to it.']] } ],
    home: true, end: ['Four hundred and thirteen. One coat. There.', ['hero', 'Number one still has its ticket on it.'], 'That is mine. I came to be eaten, like everybody.', 'I had just hung it up, and a gentleman handed me his.', 'By the time I had found him a hanger, I did not want to.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Four Hundred and Thirteen', slot: 'chest', text: 'Your own coat. It has been brushed, the pocket has been mended, and there is a peppermint in it.' } }, flag: 'v_coats',
    hour: 'From six, until the last coat.', after: ['Good evening. Your coat. There. I still practise.'], book: 'Mr Tidd has come to the Hollow with four hundred coats. Anybody may come and look for one. The queue is very quiet.' },
];
