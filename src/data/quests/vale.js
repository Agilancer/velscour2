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
    say: ['Four beats to breathe. Four centuries to regret joining.', 'The altos drag. One\'s still under the roof.'] },
  lantern_trimmer: { name: 'Whoever Trims the Lantern', job: 'Passes there, mornings', look: 'nobody has seen more than a tall back in the rain, plain armour of the same colour as the rain, and one hand that is kept out of sight', k: 'knight', model: 'npc_captain',
    say: ['Trim a wick before it smokes. You\'ll get another hour.', 'I could walk this place with my eyes shut.'] },
  // ---- the Gallows Road
  ede_larch: { name: 'Ede Larch', job: 'Sits up for somebody', look: 'sixty-three, small, upright, a shawl over a good dress that is forty years out of fashion, hair pinned as for company; always one ear towards the door', k: 'old', model: 'folk_agnes',
    say: ['He said he\'d be back. That\'s good enough for me.', 'I keep two places laid till eleven. Then I eat both.'] },
  clarence_lull: { name: 'The Late Mr Lull', job: 'Deceased, in good health', look: 'fifty-five, soft and pale, in the suit he was laid out in, slit up the back; hair parted for him by somebody else; a lily in the buttonhole; walks with folded hands', k: 'merchant', model: 'folk_perrin',
    say: ['Such a turnout. Even my bank manager wept.', 'I coughed at the fourth milestone. Someone offered the coffin a mint.'] },
  jenet_stoke: { name: 'Jenet Stoke', job: 'Takes the toll, by weight', look: 'fifty, square, a leather coat with the scale chained to it, one shoulder lower than the other; a pencil behind each ear and a third in use', k: 'guard', model: 'folk_zahra',
    say: ['Corpses pay by weight. Best customers on the road.', 'The King\'s envelope came back heavier. Just one line heavier.', 'That bearer paid at every gate. Never asked for his change.'] },
  matthew_grole: { name: 'Matthew Grole', job: 'Gravestones, penny a letter', look: 'forty, broad, white from head to foot, two pink rings where he rubs his eyes, a folded paper hat; sits on a stone while he cuts another', k: 'worker', model: 'folk_tomas',
    say: ['"Beloved" costs sevenpence. "Wife" leaves enough for a pint.', 'She paid double to have "I warned you" cut extra deep.', 'Tell the smith I cut stone. I don\'t stock spare buckles.'] },
  // ---- the Crowfield
  aggie_morrow: { name: 'Aggie Morrow', job: 'Owed for a harvest', look: 'eighty-one, bent like a hook, apron ironed until it shines, good boots, a slate on a string round her neck and a sickle through the apron band', k: 'old', model: 'folk_hilda',
    say: ['Ninepence used to buy you a burial and a decent wake.', 'Excellent reaper. Lousy husband. Pay up and keep him.', 'The master asked for an endless harvest. Should\'ve thought that through.'] },
  straw_guest: { name: 'A Wedding Guest', job: 'On the side of the groom', look: 'a scarecrow in somebody\'s Sunday coat, a buttonhole, a turnip for a head with a very pleasant expression cut in it, a glass wired to one glove', k: 'worker', model: 'folk_ulf',
    say: ['Bride\'s side? Watch those pins.', 'My first invitation. Usually they leave me out in the rain.'] },
  // ---- the mill
  mercy_goodge: { name: 'Mercy Goodge', job: 'Four children, all grown', look: 'sixty, narrow, grey, very clean, sleeves buttoned at the wrist; stands whenever there is food about; a very small coffin under one arm, with brass handles', k: 'worker', model: 'folk_elsabet',
    say: ['Already eaten, love. Save my share.', 'Keep the heel. There\'s a meal in that.'] },
  ham_purkiss: { name: 'Ham Purkiss', job: 'Next for the ferry', look: 'sixty when he died, round shoulders, farm clothes brushed for the occasion, a penny on each eye which he pushes up like spectacles in order to worry', k: 'old', model: 'folk_ferris',
    say: ['Go on ahead. It\'ll come to me.', 'I rushed out without checking anything. Easy mistake when you\'re dying.'] },
  // ---- the orchard
  sophy_pargeter: { name: 'Sophy Pargeter', job: 'Keeps the left-hand side', look: 'fifty, stout, a gardener\'s hat, blue wool on her needles and blue wool in her pockets; stands with her back to somebody', k: 'worker', model: 'folk_greta',
    say: ['Look for blue wool. That side\'s mine.', 'When Father\'s angry every leaf rattles.'] },
  lettice_pargeter: { name: 'Lettice Pargeter', job: 'Keeps the right-hand side', look: 'fifty, exactly as stout, exactly the same hat, red wool; stands with her back to somebody', k: 'worker', model: 'folk_bess',
    say: ['My sister oils everything but that bloody gate.', 'I never listen to Sophy. Especially the second time.'] },
  // ---- the barrow
  biddy_fairlock: { name: 'Biddy Fairlock', job: 'This year\'s excuse', look: 'forty, red in the face, both hands made into a trumpet; her best shawl, a list with everything on it crossed out, and a flask of honey for the throat', k: 'worker', model: 'folk_nell',
    say: ['My aunt shouted about the shoes. You could hear her two hills over.', 'Don\'t tell him she\'s poorly. He\'d fret.'] },
  robin_gutteridge: { name: 'Robin Gutteridge', job: 'Weddings, and so on', look: 'thirty, long legs, a coat with other people\'s ribbons on it, a fiddle under the arm even when he eats; grass in his hair on one side from sleeping on a hill', k: 'merchant', model: 'folk_finn',
    say: ['Slow tunes get you tears. Fast ones get you fed.', 'Try sleeping with half a tune rattling round your skull.'] },
  // ---- the sanctuary
  brother_ebb: { name: 'Brother Ebb', job: 'Went out for the bread', look: 'eighty, a monk\'s habit patched with flour sacks, a baker\'s tray hung from his neck with twelve warm loaves on it; talks fast and looks at the ground', k: 'church', model: 'folk_cael',
    say: ['Eleven for the brothers and a heel for me.', 'I was gone fifteen minutes. I kept the loaves warm.'] },
  // ---- the wilds
  bet_gathercole: { name: 'Bet Gathercole', job: 'Landlady of the Last Lamp', look: 'fifty, large, a landlady\'s apron over a man\'s coat, felt tied round her boots, a key as long as a hand; sits under a hurdle, and speaks without moving her lips', k: 'merchant', model: 'folk_marta',
    say: ['Tiptoe, for pity\'s sake!', 'My dog was clever. Too clever to bark twice.'] },
  silent_guest: { name: 'A Guest, Not Talking', job: 'Room four', look: 'a commercial traveller of fifty, thin by now, washed and shaved, his hands flat on the table; six others like him; they pass things without a sound', k: 'merchant', model: 'npc_gamble',
    say: ['He nods without rattling the cutlery.', 'He offers the mustard and mouths a warning about its strength.'] },
  eli_thorpe: { name: 'Eli Thorpe', job: 'Stands by the stone', look: 'fifty-nine, long and weathered, one arm grown stiff from pointing left; a coat of sacking, a tin mug, and a trodden hollow in the turf exactly the size of his feet', k: 'worker', model: 'folk_odo',
    say: ['Left. Trust the man before you trust the stone.', 'Tall woman with a rose went left. Didn\'t even need telling.', 'Put your purse away. I only want you on the right road.'] },
  rafe_dunnage: { name: 'Rafe Dunnage', job: 'Retired from hunting, at seven', look: 'fifty-eight, slow, big hands, a farmer who leans on a gate because he has always leant on it; a boy\'s coat over one shoulder', k: 'worker', model: 'folk_bjorn',
    say: ['Seven parishes hunted him. Nobody ever thought to try my front gate.', 'It helps, having somebody come by every autumn.'] },
  // ---- the barracks
  mab_tuckett: { name: 'Mab Tuckett', job: 'Somebody\'s mother', look: 'seventy, short, sleeves rolled up, a basket with a napkin over it, a voice that has called people in from three fields away', k: 'old', model: 'folk_rowena',
    say: ['Chin up! And you, fetch your chin and then up!', 'You\'ve lost an arm, soldier. Check your pockets.'] },
  kit_tuckett: { name: 'Kit Tuckett', job: 'Went for water', look: 'forty-nine, thin, a private\'s jacket thirty years too small, dark rings under the eyes; carries a full bucket so that it does not spill, and starts at every noise', k: 'worker', model: 'folk_hale',
    say: ['Up at five every day. Old habits die harder than soldiers.', 'Fresh water every Sunday. Top it up on Wednesdays.'] },
  dob_pugh: { name: 'Dob Pugh', job: 'Answers for two', look: 'a dead private, large, mild, frost in the eyebrows; stands in the rank with an empty place beside him, and has kept it swept', k: 'guard', model: 'folk_gorm',
    say: ['Kit\'s gone to the pump. I keep his place swept.', 'Kit\'s voice comes from the chest. Takes practice without one.'] },
  sergeant_crale: { name: 'Sergeant Crale', job: 'Calls the roll', look: 'a dead sergeant, straight as a post, the roster frozen to his glove; has never once looked up from it', k: 'guard', model: 'folk_halvard',
    say: ['Name, rank and a damned good excuse for that smell!', 'Full strength. Counting the bits.'] },
  // ---- the yard
  sam_tapley: { name: 'Sam Tapley', job: 'Night watch, graves only', look: 'sixty, unshaven, eyes like a pair of old bruises, a spade with a polished handle, one hand always cupped behind one ear', k: 'worker', model: 'folk_tobin',
    say: ['Hear that? Was that a little bell?', 'I hate the big castings. They test them all at once.'] },
  // ---- the vaults
  flora_yardley: { name: 'Flora Yardley', job: 'Ninety-four, and tired', look: 'ninety-four, no bigger than a child, packed and ready: coat, bag, the good brooch; sits very straight on a folding stool, as at a coach stop', k: 'old', model: 'folk_bramble',
    say: ['Gave up my room in March. Silly of me to pack.', 'I\'ve outlived every clerk who\'d take a complaint.'] },
  arthur_yardley: { name: 'Arthur Yardley', job: 'Unpicks', look: 'a dead man of forty, neat, in shirt sleeves, thread wound round every finger, a crochet hook behind the ear; sits under a loom by night with somebody\'s sleeve in his lap', k: 'worker', model: 'folk_aldric',
    say: ['Please step over that loose end.', 'Flora used to let me do the fancy stitches.'] },
  cora_threadgold: { name: 'Cora Threadgold', job: 'Takes measurements, for coats', look: 'forty, quick, a tape round her neck, pins between her lips, chalk on every finger; looks people in the shoulders and never in the face', k: 'merchant', model: 'folk_rosette',
    say: ['Left shoulder high. Very common in my line.', 'The vaults pay on delivery. I do like a regular order.'] },
  // ---- the ossuary
  moll_sayer: { name: 'Moll Sayer', job: 'Was on his back for forty years', look: 'sixty, tall, grey hair pinned up hard, steel spectacles, a fisherman\'s oilskin; leans over the edge with one hand on the chain as other women lean on a garden fence', k: 'worker', model: 'folk_brina',
    say: ['He swore I kept the wind off his back.', 'You try seeing a picture on a man who never sits still.'] },
  // ---- the catacombs
  theodore_scrimshaw: { name: 'Theodore Scrimshaw', job: 'Collects what is owed', look: 'sixty, thin, black, buttoned up to the chin, a ledger under one arm and a folded chair under the other; a tea cosy sticks out of his pocket', k: 'merchant', model: 'folk_halric',
    say: ['A proper debtor would be insulted by forgiveness.', 'Sugar? None for me. That\'s for my Saturday visitor.'] },
  // ---- Thornwick
  sib_arkle: { name: 'Sib Arkle', job: 'Mends, on the wall', look: 'fifty, on a stool on the wall walk with her back to the battle, a lamp, a basket of shirts, a needle; a dead man\'s collar turned inside out over her knee', k: 'worker', model: 'folk_ottilie',
    say: ['White stitches hide on a white collar. Boys can be cruel.', 'Three knocks from the wall. Wish I knew whose call that was.'] },
  // ---- the cathedral
  sidony_leck: { name: 'Sidony Leck', job: 'Glass, and what it shows', look: 'forty, cropped hair, burnt fingers, a leather apron full of coloured splinters; looks at everybody through a frame she makes with two fingers', k: 'worker', model: 'folk_ilse',
    say: ['Blue usually means they tried to swim in armour.', 'You\'re keeping me in glass. How the hell do you do it?'] },
  adeline_lull: { name: 'Mrs Lull', job: 'His widow, as far as it goes', look: 'fifty, upright, very good black, a cushion under one arm; a woman who sits in the second row because somebody ought to sit in the first', k: 'merchant', model: 'folk_maeve',
    say: ['Clarence was so polite he could disappear in conversation.', 'I\'ll sit here until somebody thinks to invite me in.'] },
  last_bearer: { name: 'The Last Bearer', job: 'Knows how it is done', look: 'a dead undertaker\'s man of sixty in a black coat, one shoulder worn lower than the other, hair combed, sleeves already rolled up; looks at how other people dig', k: 'worker', model: 'folk_gorm',
    say: ['Square corners, please. Even a dog can dig a hole.', 'I tidied their hair before we set off. They\'d have wanted that.'] },
  // ---- the altar
  aubrey_tidd: { name: 'Mr Tidd', job: 'Coats', look: 'sixty, small, in shirt sleeves with a very straight parting, a brass number on a ribbon, a clothes brush in the hip pocket like a pistol; behind him a rail of coats that goes back into the dark', k: 'merchant', model: 'folk_cassius',
    say: ['No umbrellas since the impalement, I\'m afraid.', 'A tall lady waited on the step in the rain. Never took her glove off.', 'They say nobody\'s coming back. I brush every coat just in case.'] },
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
  { id: 'v_next', name: 'For Whoever Is Next', by: { thing: 't_altar', where: 'way', line: 'A folded blanket waits on the next altar. A note pricks your thumb.' }, at: 'ruined_temple',
    offer: ['Three colours of wool. Three people mended this.', 'There was bread once. A mouse has beaten you to breakfast.', 'The note is addressed to whoever wakes up next.'],
    yes: 'Take the blanket', no: 'Leave it for someone else',
    steps: [
      { do: 'letter', from: 'The note pinned to the wool', hand: 'shaky', text: 'If you\'re reading this, you\'ve just woken up on stone, cold as hell. Have my blanket and the bread. Someone left me a hat. Leave a little something for the next poor devil, if you can. I wish somebody had thought of a light.' },
      { do: 'find', what: 'v_lantern', where: 'far', as: 'take', wakes: 'black_tongue:1', label: 'Find a light for the next stranger', lines: ['A lantern full of oil. It comes with a hand. Shake hard.'], then: [['it', 'You light the wick and leave the lantern on the altar.']] },
      { do: 'wait', places: 1, label: 'Finish one area while the lantern burns' },
      { do: 'letter', at: 'herrington_hollow', label: 'Read the reply at the Hollow gate', on: [['folk_brina', 'Someone left this for you. You put a lamp in the temple?']], from: 'To the keeper of the light', hand: 'neat', text: 'I\'ll trim your lamp every morning. When I woke here, I reached out in the dark and found a hand on the next altar. I held it till the sun came up. By then I knew why it hadn\'t squeezed back.' } ],
    end: [['folk_brina', 'Tall woman, soaked to the bone. Wouldn\'t come inside.'], ['folk_brina', 'I asked her name. She just put a finger to her lips.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Three Kinds of Wool', slot: 'shoulders', text: 'Darned by three people who never met. There is room at the hem for a fourth.' } }, flag: 'v_lantern',
    who: 'lantern_trimmer', hour: 'First light. I pass the temple every morning.', after: [['folk_brina', 'I leave a towel by the gate in case that woman comes back.']], book: 'I left a lantern for the next stranger to wake in the temple. A woman who woke there years ago keeps it burning.' },

  // A choir has been on one note for four hundred years, and a tenor in the back row would like to know what is keeping the conductor.  Leaves: one breathes out, and laughs at oneself for it.  A ghost story, told by the second tenor.
  // True: nobody is damned; he died with his hand up, and a choir does not stop until the hand is shut.  Believed: they sing because they are wicked.
  { id: 'v_amen', name: 'The Fourth Verse', by: { thing: 't_pew', where: 'side', line: 'A corpse in the back pew is singing one long, desperate note.' }, at: 'ruined_temple',
    offer: [['second_tenor', 'Quick. I\'ve got till the end of this breath.'], ['second_tenor', 'Four centuries on one bloody F. The roof fell in on the verse.'], ['second_tenor', 'We have to hold the note till the conductor closes his fist.'], ['second_tenor', 'Could you get up front and see what\'s keeping him?']],
    yes: 'Find the conductor', no: 'Let the choir sing',
    steps: [
      { do: 'follow', label: 'Follow the music to the conductor', signs: [['t_book_heap', 'Forty hymn books. Every thumb marks the fourth verse.'], ['t_rubble_b', 'A ridge of fallen stone divides the choir. The altos sing through cracks.'], ['p_lectern', 'Half a baton sticks out of the rubble. A hand still beats time.']] },
      { do: 'find', what: 't_reaching_hand', where: 'far', as: 'close', label: 'Close the conductor\'s hand', lines: ['Three fingers fold easily. You have to put a boot on the fourth.'], then: [['it', 'The last note dies against the stone.'], ['it', 'Forty knee joints go off like a volley of crossbows.']] } ],
    end: [['second_tenor', 'How did we sound? I couldn\'t hear past the fellow beside me.'], ['second_tenor', 'Halfway through he sucked in a bat. Damn thing knew the words.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Breath After', slot: 'amulet', text: 'It had been owed to them for four hundred years. It smells of candles, and a little of cold stone.' } },
    who: 'second_tenor', hour: 'Evenings. I seem to have a little time free after practice.', after: [['second_tenor', 'The bat\'s gone solo. Nobody saw that coming.']], book: 'I closed a dead conductor\'s fist. After four hundred years his choir could finally sit down and take a breath.' },

  // ================================================================ the Gallows Road
  // On a dead man by the road is a shopping list, and nobody has crossed off a thing. One buys what is on it.  Leaves: a lump in the throat, and a smile over it.  A love story, forty years late.
  // True: he was sent for it forty years ago, and she is still in.  Believed: the list is fresh, somebody is ill, one must hurry.
  { id: 'v_list', name: 'What Was on the List', by: { thing: 'l_scroll', where: 'side', line: 'A skeleton grips a scrap of paper. The ink is fresh.' }, at: 'gallows_road',
    offer: ['One loaf. A handful of nails. Something for Ede\'s cough.', 'Another hand has added, "Don\'t dawdle."', 'An empty basket. A little parcel in his waistcoat. Someone must be waiting.'],
    yes: 'Finish his shopping', no: 'Leave the list',
    steps: [
      { do: 'find', what: 't_offering_box', where: 'way', as: 'open', n: 2, label: 'Collect bread and nails ({n}/{of})', lines: ['A loaf at a shrine. The saint looks plump enough.', 'A box of nails for coffin lids. Best leave a few.'] },
      { do: 'take', what: 'willow bark', n: 1, of: ['root_crawler', 'graft_man'], at: ['weeping_orchard', 'gallows_road'], label: 'Strip willow bark from a fallen foe' },
      { do: 'meet', who: 'ede_larch', at: 'herrington_hollow', label: 'Take the shopping to Ede Larch', lines: ['Cough? Sweetheart, I haven\'t had a cough in years.', ['hero', 'This is yours, isn\'t it?'], 'That\'s my writing. That\'s what I sent him for.', 'I was twenty-three when he walked out that door.', ['hero', 'Found this little parcel in his waistcoat.']] } ],
    end: [['ede_larch', 'He stopped to buy me a ring. Look, it\'s still wrapped.'], ['ede_larch', 'I told him not to dawdle.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Do Not Dawdle', slot: 'ring', text: 'It was in his waistcoat pocket, in paper from a good shop. He had stopped on the way to buy it.' } },
    hour: 'Evenings. I always sit up late.', who: 'ede_larch', after: [['ede_larch', 'Forty years I kept the soup warm. I can put the pot away now.']], book: 'I finished a dead man\'s shopping. Ede kept the list. It has both their hands on it.' },

  // A man felt better at the second milestone, got out of his coffin at the back, and has been walking behind his own funeral ever since, because he did not like to say.  Leaves: one laughs for four lines, and then not.  A comedy of manners with three dead in it.
  // True: the coffin was empty, so the last bearer laid the other two in it, one after another, sooner than leave them on the road; hence the weight; hence a grave deep enough.  Believed: a little tact has never hurt anybody. (The toll books tell it all: heavy, light, and then as heavy as two men.)
  { id: 'v_late', name: 'I Believe That Is My Funeral', by: 'clarence_lull', at: 'gallows_road',
    offer: ['Pardon me. You haven\'t seen a funeral go by? Mine, I think.', 'I felt much better at the second milestone. Slipped out the back.', 'Everyone was crying. I\'d have spoiled it.', 'Only one bearer left now. Would you stop him? Mind the weapon.'],
    yes: 'Catch up with the coffin', no: 'Wait for the next funeral',
    steps: [
      { do: 'follow', label: 'Trace the coffin through the toll records', signs: [['p_scale', 'First toll. Three bearers and a coffin weighing fourteen stone.'], ['h_signpost', 'Second toll. Three bearers. The coffin is empty.'], ['t_crate', 'Third toll. One bearer, charged double. The coffin holds two men.']] },
      { do: 'guardian', label: 'Defeat the Third Pallbearer', then: [['it', 'The coffin splits. Two bearers lie shoulder to shoulder inside.'], ['it', 'The third took time to comb their hair.']] } ],
    home: true, end: [['hero', 'He carried his mates. I had to put him down too.'], 'Then there\'ll be three. Oh, God. Give me a hand with the lid.', 'Seven miles I walked behind him. Never once offered to help.'],
    pay: { gold: 1, xp: 1, thing: { name: 'One Black Glove', slot: 'gloves', text: 'Issued to the bearers, one each, for the hand that shows. The family could not run to pairs.' } },
    hour: 'Most days. Not Thursdays. Apparently I\'m being buried on Thursdays.', after: ['I\'ll take the weight this time. I should have done it miles back.'], book: 'Mr Lull is carrying his own coffin now. All three men who carried him lie inside.' },

  // The Hollow has ordered a gravestone with nothing on it, by night, from a stranger, and the hero helps to carry it there.  Leaves: a cold back, because it is the right length, and one only finds that out at the end. In chapter 11 it will be worse.  A small talk about letters, at a penny each, and then a weight.
  // True: it is for the hero. They promised not to say, so they ordered a stone that does not say it either; and the hero has just composed it.  Believed: villagers who cannot make up their minds. (The envelope is the King's, and the answer came home in it: STORY 7, letter 1. The letter that belongs in it is not here. The book of the long line may find a second cover for it; kings use two.)
  { id: 'v_stone', name: 'Nothing on It', by: 'matthew_grole', at: 'gallows_road',
    offer: ['Penny a letter. Last widow wanted "SWINE". Threw in the curly tail.', 'Now the Hollow wants a gravestone. Paid in full. No inscription.', 'Their own mason refused the job. I\'d value a second opinion.', 'Hold still while I check this measurement. Huh. That\'s odd.'],
    yes: 'Read the mason\'s order', no: 'Decline the job',
    steps: [
      { do: 'letter', from: 'A crown on the envelope, a hurried order on the back', hand: 'shaky', text: 'One plain stone. Leave off the name. We gave our word. Omit the date too. We\'ve had a row over the inscription and the baker has gone home. Everyone will pay a share. Leave it by the last house, out of sight of the gate.' },
      { do: 'choose', title: 'What belongs on the stone?', opts: [
        { name: 'Leave it blank', line: 'A promise ought to count for something.', usual: true, flag: 'v_stone_blank', say: ['I\'ll polish it till you can see your face in it.'] },
        { name: 'Carve "SOMEBODY"', line: 'Whoever lies here mattered.', flag: 'v_stone_somebody', say: ['Good. Deep letters. You could read them with your fingers on a black night.'], book: 'The stone beside the last house reads SOMEBODY. Someone turned it to the wall.' },
        { name: 'Carve "NOT YET"', line: 'There\'s room for hope on a stone that size.', flag: 'v_stone_not_yet', say: ['Ha! Save me that one for my own grave.'], book: 'I wrote NOT YET on a stone cut to my height. The Hollow turned it to the wall.' } ] },
      { do: 'carry', what: 't_gravestone', name: 'a gravestone', both: true, who: 'matthew_grole', at: 'gallows_road', where: 'way', to: 'end', label: 'Carry the stone together. Stops made {n}', lines: { up: 'You take the head. The mason shoulders the feet.', down: 'A drop of your blood brings out the grain.', out: 'I\'ll stop here. You take it to the last house in the Hollow.' } },
      { do: 'find', what: 't_gravestone', at: 'herrington_hollow', where: 'house', as: 'lay', label: 'Set the stone beside the last house', lines: ['You stand beside it. The top just brushes the crown of your head.'], then: [['it', 'One by one the neighbours put their lamps out.']] } ],
    end: [['folk_gorm', 'My watch report? One stone. Nobody seen carrying it.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Paper Crown', slot: 'helm', text: 'Masons fold a hat every morning, against the dust. This one was an envelope, and has the arms of a king on it.' } },
    hour: 'Between burials. Give me time to wash the dust off.', after: ['Every house paid the same. Even the empty one sent a penny.'], book: 'The Hollow paid for a nameless stone. I saw my own face in the polish as I set it down.' },

  // ================================================================ the Crowfield
  // A woman of eighty-one comes to collect her husband's wages for a harvest that has not been finished in sixty years.  Leaves: one sits up straight, and wants a hat.  A tale about an honest debt. The choice is the hero's own, and nobody says why.
  // True: whoever cuts the last sheaf is dead within the year, so the reapers have left it standing, and have been dead for sixty years themselves.  Believed: they do not want to pay. (To cut it for her is what this hero has done before, unasked. She does not thank for it. Two readers will not agree.)
  { id: 'v_sheaf', name: 'Fourteen and Threepence', by: 'aggie_morrow', at: 'crowfield',
    offer: ['My husband earned nineteen weeks\' wages here. Ninepence a week.', 'Payable at harvest\'s end. That was sixty years ago.', 'There\'s still one sheaf standing. My sickle\'s sharp. I\'m collecting.', 'Walk me over there. Those dead bastards know what this is for.'],
    yes: 'Escort Aggie', no: 'Let the harvest wait',
    steps: [
      { do: 'lead', who: 'aggie_morrow', where: 'gate', to: 'end', label: 'Escort Aggie to the last sheaf', lines: { up: 'Easy, darling. My knees are older than your village.', on: ['There\'s his hat. He\'d leave his head in a field too.', 'They say whoever cuts that last sheaf dies within a year.'], fear: 'Get your guts off my apron!', out: 'Look at them. Dead sixty years and still afraid to cut it.' } },
      { do: 'choose', title: 'Who takes the risk?', lines: ['Eighty-one next to a field of corpses. I like my chances.'], opts: [
        { name: 'Guard Aggie while she cuts', line: 'It\'s her sickle and her decision.', usual: true, flag: 'v_sheaf_hers', steps: [{ do: 'hold', who: 'aggie_morrow', where: 'end', sec: 30, label: 'Protect Aggie through the harvest', lines: ['Give me a moment to get down on one knee.', 'Back in your row, sunshine. Take your jaw with you.', ['it', 'Across the field, the reapers hang up their hats.']] }] },
        { name: 'Take the sickle yourself', line: 'You\'ve died before. It never seems to take.', flag: 'v_sheaf_yours', steps: [{ do: 'hold', what: 'v_stook', where: 'end', sec: 20, label: 'Hold the field and cut the sheaf', lines: ['A blade, a fistful of straw.', 'Every dead reaper turns to watch you.', 'The straw falls. Every hat comes off.'] }],
          end: ['Damn you. I\'d made my peace with that.', 'I even wore my good boots.', 'Here\'s fourteen and threepence. Spend it quick.'], hour: 'Every harvest. I\'ll be here to see it, thanks to you.', book: 'I cut the cursed sheaf in Aggie\'s place. She gave me the wages and advised me to spend them quickly.' } ] } ],
    end: ['Fourteen shillings and threepence. Every last penny.', 'I\'m buying a hat with a bird on it. I\'ll wear it every day.'],
    pay: { gold: 2, xp: 1, thing: { name: 'Her Own Sickle', slot: 'weapon', text: 'It was new when she was married. She kept it sharp for sixty years, in case anybody should offer to pay.' } },
    hour: 'Until next harvest. After that, knock hard.', after: ['You should see that field now. It\'s full of birds.'], book: 'Aggie risked her last year to finish the harvest and collect her husband\'s wages. You\'ll know her by the hat.' },

  // A scarecrow has been walking towards another one with a posy, a foot a year, and has thirty years to go. One could just take it across.  Leaves: one wishes that one had not been so nice.  A romance, and it is the hero who does the damage.
  // True: that is how the Scarecrow Wedding came about, and one is on the way to it with a sword.  Believed: it is a pretty thing to do, and costs nothing. (The banner of the guardian says: they have kept you a seat. Now one knows why.)
  { id: 'v_posy', name: 'A Foot a Year', by: { thing: 'v_scare_m', where: 'way', line: 'A scarecrow holds out cornflowers to another across the field.' }, at: 'crowfield',
    offer: ['A trail of post holes marks his courtship. One foot each harvest.', 'Thirty feet left between them.', 'The flowers are already wilting.'],
    yes: 'Deliver his flowers', no: 'Give him time',
    steps: [
      { do: 'find', what: 'v_scare_f', where: 'way', as: 'lay', label: 'Lay the flowers in her arms', lines: ['She bends a stiff elbow to take them. A bell rings.'] },
      { do: 'guardian', label: 'Face the groom at the wedding', on: [['it', 'Here comes the groom. That isn\'t a wedding knife.']] } ],
    end: [['straw_guest', 'Friend of the bride or groom? You\'re wearing bits of both.'], ['straw_guest', 'You were supposed to cut the cake, you magnificent bastard.'], ['straw_guest', 'Still, best wedding we\'ve had in years.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Buttonhole', slot: 'amulet', text: 'A cornflower and an ear of wheat. Everybody had one. Yours had been put on one side, with a card.' } },
    who: 'straw_guest', hour: 'All day. Save me a seat near the music.', after: [['straw_guest', 'Nobody\'s caught the bouquet yet. It\'s up there with his head.']], book: 'I delivered the flowers that brought two scarecrows together. Their wedding ended in a shower of straw.' },

  // ================================================================ the Drownmill
  // A widow has had a very small coffin made, for a loaf of bread.  Leaves: one puts down what one is eating. Terrible, and there is no villain in it.  A mother's story.
  // True: in the year without corn he told her to take him to the mill, for there were four of them; and she did.  Believed: she is odd, or it is a saying. (Her children have never asked. That is all that is said about whether they know.)
  { id: 'v_bread', name: 'It Was Good Bread', by: 'mercy_goodge', at: 'drownmill',
    offer: ['The coffin\'s just the right size. It\'s for a loaf of bread.', 'Remember the famine? I brought the miller all I had.', 'He baked forty loaves. Kept one on the top shelf.', 'Will you carry it out? It\'s time I gave Harold a funeral.'],
    yes: 'Fetch the loaf', no: 'Stay out of the mill',
    steps: [
      { do: 'carry', what: 'l_small_coffin', name: 'the last loaf', rule: 'whole', where: 'side', to: 'gate', label: 'Carry the last loaf back intact', lines: { up: 'The crust has a little moustache. You lay it carefully in the coffin.', hurt: 'Careful. That\'s his head.', out: 'Mercy cradles the coffin. A page slips out of the lining.' } },
      { do: 'letter', from: 'A torn page from the miller\'s accounts', hand: 'official', text: 'Received one sack from Mercy Goodge. Contents, her husband Harold. Asked if she\'d agreed to this. She said he\'d insisted. Four mouths at home. Ground fine, baked forty loaves. Took four for my fee. There\'s one I can\'t bring myself to slice.' } ],
    end: ['The children asked where I\'d got the bread.', 'I said their father had provided for them.', 'You should see how tall they grew.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Harold\'s Belt', slot: 'legs', text: 'Six new holes, each a little further in. He had said that he was only taking up less room.' } },
    hour: 'Dinner time. I like having a reason to miss dinner.', after: ['They\'re coming on Sunday. I\'ll have to warn them about that low beam.'], book: 'Four grown children carried a little coffin to the grave. Mercy had kept her promise to Harold.' },

  // The door of an empty henhouse bangs in the wind, and one shuts it. A long way off somebody is unable to die.  Leaves: one goes back and looks whether the stove is off.  A farce in two sittings, with a river.
  // True: he has held up the ferry of the dead for twenty-three years because he could not remember whether he had shut the hens in. He had not.  Believed: it is only a door. (The last three words of it are the whole man.)
  { id: 'v_hens', name: 'Did I Shut the Hens In?', by: { thing: 'p_dovecote', where: 'side', line: 'An empty henhouse by the mill. The wind bangs the door.' }, at: 'drownmill',
    offer: ['One white feather clings to the latch.', 'Someone has scrawled "PLEASE SHUT" across the boards.', 'A tremendous sigh comes through the keyhole.'],
    yes: 'Latch the henhouse', no: 'Leave it swinging',
    steps: [
      { do: 'find', what: 'p_dovecote', where: 'side', as: 'close', wakes: 'mill_ghast:1', label: 'Fasten the henhouse door', lines: ['The latch drops. Something on the other side lets go.'] },
      { do: 'wait', places: 2, label: 'Finish two areas and follow the sigh' },
      { do: 'meet', who: 'ham_purkiss', at: 'skull_catacombs', label: 'Ask Ham why the ferry is waiting', lines: ['You go ahead. I can\'t cross till I remember something.', 'One foot in the boat and it came to me. The hens!', ['hero', 'The mill henhouse? Sorted.'], 'Sorted how? Door pulled to, or properly latched?', ['hero', 'Latched. I checked.']] } ],
    end: [['ham_purkiss', 'Twenty-three years I\'ve kept this ferry waiting. Bless you.'], ['ham_purkiss', 'Hang on. Did I shut the gate?']],
    pay: { gold: 1, xp: 1, thing: { name: 'Dorothy', slot: 'helm', text: 'One white feather. He had four hens. He has asked you not to tell him about Dorothy.' } },
    who: 'ham_purkiss', hour: 'Soon as we\'re across. Just the gate to settle now.', after: [['ham_purkiss', 'I\'ve got both feet aboard. Now about that stove...']], book: 'Ham Purkiss can finally cross the river of the dead. The ferryman has forbidden him to mention the stove.' },

  // ================================================================ the Weeping Orchard
  // Two sisters do not speak, and want a stranger to count the apples on their father, who has come up as a tree on the boundary.  Leaves: one would like to have a sister, or to ring her up.  A farce over a hedge, with shears.
  // True: each of them wants to be the favourite, and ties apples on her own side at night, and cuts the other's off; and when he bleeds, both are there with a bandage.  Believed: the tree knows which of them he liked best.
  { id: 'v_lean', name: 'Which Way He Leans', by: 'sophy_pargeter', at: 'weeping_orchard',
    offer: ['We buried Father on the boundary. Up he came as an apple tree.', ['lettice_pargeter', 'And now she claims the whole crop because he leans her way!'], 'Lettice, he leans MY way. Count the apples, stranger.', 'More apples on my side means Father loved me best. Fair?'],
    yes: 'Count the apples', no: 'Stay out of the family feud',
    steps: [
      { do: 'find', what: 'h_oak_crooked', n: 2, where: 'way', as: 'touch', label: 'Check both sides of the tree ({n}/{of})', lines: ['Fifteen on Sophy\'s side. Three hang by blue yarn.', 'Fifteen on Lettice\'s side. Three tied on with red.'] },
      { do: 'hold', what: 'h_oak_crooked', where: 'way', sec: 25, of: ['pruner'], label: 'Protect the tree from the pruners', lines: ['Shears snap. For the first time in his life Father stands dead straight.'] },
      { do: 'slay', foe: 'pruner', name: 'The Estate Pruner', title: 'Licensed to trim', size: 1.4, trait: 'shell', where: 'way', rise: 'Two trespassing branches and one overgrown neck. Hold still!', fall: 'That\'s my good head, you pillock!', label: 'Kill the Estate Pruner', then: [['it', 'One branch falls. The stump spurts blood.'], ['it', 'Red wool and blue arrive together to bind the wound.']] } ],
    home: true, end: [['hero', 'A tie. Including three fake apples apiece.'], 'Three? I tied up FOUR! You thieving old cow!', ['lettice_pargeter', 'Tell that cow there\'s stew at mine. Six sharp.'], 'Tell her I\'m bringing pie.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Blue Wool, Red Wool', slot: 'gloves', text: 'Two mittens, one of each. They were knitted on the same night, on two sides of a hedge.' } },
    hour: 'Seven. We\'ve got supper at six and we both do the washing up.', after: ['He dropped a beauty on the curate. You should\'ve seen Lettice laugh.'], book: 'The Pargeter sisters eat under Father\'s branches. He drops the odd apple between them, right on the boundary.' },

  // ================================================================ the Thornwood Barrow
  // A bride ran away nine hundred years ago, and every midsummer since then one of her family has come to the hill and shouted in that she is nearly ready.  Leaves: one would like to shout something in to somebody.  A love story, and it is not about the bride.
  // True: he has known it from the first evening, and has cut every excuse into the stone, because it was kind of them, and because nobody else ever called.  Believed: when they run out of excuses he will come out.
  { id: 'v_hair', name: 'She Is Just Doing Her Hair', by: 'biddy_fairlock', at: 'thornwood_barrow',
    offer: ['SHE\'S JUST DOING HER HAIR! Sorry. The groom\'s under a lot of rock.', 'Our bride ran off nine centuries ago. We take turns making excuses.', 'I used the gloves, the dog, even a flooded privy.', 'I\'m out of excuses. See if he\'s coming out. I\'ll keep shouting.'],
    yes: 'Find the bridegroom', no: 'Give Biddy more time',
    steps: [
      { do: 'find', what: 'v_menhir_b', n: 4, where: 'way', as: 'read', label: 'Read his carvings ({n}/{of})', lines: ['A groom\'s record of delays. Year one, a missing slipper.', '"She\'s on the pot." Sixteen tally marks under that one.', '"She\'s gone back for her gloves." He carved a heart around it.', 'The first entry is almost buried. "She won\'t come. They\'re kind to visit."'] },
      { do: 'guardian', label: 'Defeat the waiting bridegroom', then: [['it', 'His chisel lies beside her clean plate. He\'s worn it to a stub.']] } ],
    home: true, end: [['hero', 'He knew. He saved every excuse. Loved the gloves.'], 'I made that one up when I was seven.', 'It rained that morning. Dad carried me up here on his shoulders.', 'Who the hell do I shout to next summer?'],
    pay: { gold: 1, xp: 1, thing: { name: 'She Has Lost a Shoe', slot: 'boots', text: 'White, very small, nine hundred years old. The first of them took it along, so as to have something to show.' } },
    hour: 'Midsummer. First time there\'s been nothing on.', after: ['I tried a little "GOOD MORNING" up there. Just in case.'], book: 'Biddy spent her life making excuses for a runaway bride. The groom had kept every word for company.' },

  // A fiddler knows a tune that begins in the middle, and has heard the front half of it coming out of a hill.  Leaves: one hums.  A comedy, and a dance for people who have waited nine hundred years to be asked.
  // True: there were five fiddlers. The bride went with the fifth, and he took the second half along in his head; he is their great-great-grandchild, many times over.  Believed: a tune gets worn down in a family, like a spoon.
  { id: 'v_band', name: 'It Begins in the Middle', by: 'robin_gutteridge', at: 'thornwood_barrow', need: { done: ['v_hair'] },
    offer: ['Funny thing about my family\'s wedding tune. It starts halfway through.', 'We play the bridal dance. Nobody knows the march.', 'Last night I heard it coming out of this hill.', 'Get me inside. Somebody down there knows the missing half.'],
    yes: 'Escort the fiddler', no: 'Let the dead play',
    steps: [
      { do: 'lead', who: 'robin_gutteridge', where: 'gate', to: 'end', label: 'Escort Robin to the wedding band', lines: { up: 'How\'s my collar? These lads played for kings.', on: ['Listen. There\'s the march! They keep starting over.'], fear: 'Use me as a club! Spare the fiddle!', out: 'Four musicians and a spare stool. Reckon that\'s an invitation?' } },
      { do: 'stay', who: 'robin_gutteridge', where: 'end', sec: 24, label: 'Stay for the bridal dance', lines: [['it', 'Four bows stop at once. Every skull turns towards the door.'], ['it', 'A note on the score reads "Fifth fiddle comes in with the bride."'], ['it', 'Robin plays his half. The door stays shut. The guests rise.'], ['it', 'The first bridesmaid kicks up her heels. One hits the ceiling.']] } ],
    end: ['I asked where their fifth fiddler went. They said, "Look at his nose."', 'I said I couldn\'t. They said, "Try a mirror."', 'Nine hundred years later I\'ve still got the bastard\'s nose.', 'The bride ran off with my ancestor. Took half the tune with them.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Fifth Bow', slot: 'offhand', text: 'Left on a stool by a man who had gone out for some air. So had the bride.' } },
    hour: 'Weekdays. Saturdays I earn my keep at weddings.', after: ['Told Biddy. Heard her laughing all the way down the hill.'], book: 'Robin finished the wedding tune and found out which of his ancestors had eloped. Both halves get played now.' },

  // ================================================================ the Sealed Sanctuary
  // A monk went out for bread, and when he came back there was a wall. He thinks that it is on account of something he confessed.  Leaves: one laughs at a duck, and is ashamed of it at once. Terrible.  An inquiry, and a breakfast, fifty years late.
  // True: none of them had ever done anything, so they made it up, not to disappoint the abbot; he found that out, and walled them in to keep them as they were.  Believed: a dreadful sin was committed here. (Every page in the scriptorium stops in the same word. It is the one he had gone to fetch.)
  { id: 'v_ebb', name: 'What Brother Ebb Did', by: 'brother_ebb', at: 'sealed_sanctuary',
    offer: ['Fifty-two years ago I popped out to fetch twelve loaves.', 'Came back to find the abbot had bricked my brothers in.', 'I think it was my confession. His book will say.', 'Please find out. And take my brothers their breakfast.'],
    yes: 'Deliver the bread', no: 'Leave the wall alone',
    steps: [
      { do: 'letter', from: 'The abbot\'s last entry', hand: 'old', text: 'Paul confessed to stealing our duck. We have never owned a duck. Giles admitted unkind thoughts about a cardinal whose name escaped him. Today dear Ebb invented a murder. They make up sins because they fear an empty confession would disappoint me. Eleven such innocents left in my care while Ebb fetches bread. What would the world do to them? I\'ve sent for lime. We\'ll seal up the door.' },
      { do: 'order', things: ['v_ink_sconce', 'v_ink_bell', 'v_ink_desk'], where: 'side', rhyme: 'Light the sconce. Ring the bell. Sit at the desk.', wrong: 'ink_hermit:2', label: 'Repeat the morning ritual', then: [['it', 'Eleven monks rise from the lime. Each has stopped writing halfway through "bread".']] },
      { do: 'find', what: 'v_ink_desk', n: 3, where: 'far', as: 'lay', label: 'Leave bread at the desks ({n}/{of})', lines: ['Paul puts down his pen to smell the crust.', 'Giles clears a space for a plate.', 'One brother presses a loaf to his cheek and finishes the word.'] } ],
    home: true, end: [['hero', 'He knew you made it up. Even the duck.'], 'We were trying so hard to be wicked for him.', 'I invented one murder. He managed eleven.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Our Daily', slot: 'amulet', text: 'The last page from the eleventh desk. It stops there. Somebody has drawn a very small loaf in the margin.' } },
    hour: 'After six. I have to collect the bread first.', after: ['Here, have a loaf. I can\'t seem to order fewer than twelve.'], book: 'The abbot walled eleven gentle men in to keep the world out. Ebb still brings enough bread for them all.' },

  // ================================================================ the Forsaken Wilds
  // A landlady barred seven guests in against the wolves, told them not to say a word until she was back, and could not get back for eleven weeks.  Leaves: one laughs out loud, and that is exactly what it is for.  A tale of terror that turns out to be about a bill.
  // True: they are alive, and think that she is dead, and do not talk, out of respect. And she could have come back after a week: she was at her sister's, who has a bath. She only owns up to it afterwards.  Believed: it is quiet in there because they are.
  { id: 'v_word', name: 'Not a Word', by: 'bet_gathercole', at: 'forsaken_wilds',
    offer: ['Whisper. Wolves here can hear soup cooling.', 'I barred seven guests inside my inn. Told them to keep quiet.', 'That was eleven weeks ago. There\'s something listening at the door.', 'Kill it. Find out if anyone\'s left to pay the bill.'],
    yes: 'Check the inn', no: 'Keep walking',
    steps: [
      { do: 'slay', foe: 'moor_wolf', name: 'The One That Listens', title: 'No eyes, all ears', size: 1.6, trait: 'polite', where: 'side', rise: 'A blind snout lifts. Your last breath gave you away.', fall: 'A chair scrapes behind the door. Then silence.', label: 'Kill the beast blocking the door' },
      { do: 'stay', who: 'silent_guest', where: 'here', sec: 14, label: 'Sit quietly with the guests', on: [['it', 'Seven faces turn to you. Nobody speaks.']], lines: [['it', 'A man passes you the salt without making a sound.'], ['it', 'His slate reads "Mrs Gathercole lost. Please observe a respectful silence."'], ['it', 'A saucer holds four shillings for her funeral wreath.']] } ],
    home: true, end: [['hero', 'Seven alive. They think you\'re dead.'], 'Eleven weeks in there? The privy\'s outside!', 'And not a single complaint. Saints, the lot of them.', ['hero', 'They raised four shillings for your wreath.'], 'Four? Stingy bastards. After all that ham!'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Saucer for a Wreath', slot: 'amulet', text: 'Four shillings on a black ribbon. She would not spend it, and she would not give it back.' } },
    hour: 'After closing. I\'m very good at keeping quiet.', after: ['Truth is, I spent ten weeks at my sister\'s. She\'s got a bath.', 'They still whisper out of respect. Keep the bath to yourself.'], book: 'The men at the Last Lamp were mourning their landlady. She came back, counted the collection and cut their portions.' },

  // A boy turned a signpost for a joke, more than fifty years ago, and has stood beside it ever since to tell people the right way.  Leaves: one has to go outside for a moment.  Seven people, a small boy, and forty miles to supper.
  // True: they saw it, and they saw him, and they went the wrong way for a little, to please him, and died of it on the way back.  Believed: they trusted the stone.
  { id: 'v_bend', name: 'As Far as the Bend', by: 'eli_thorpe', at: 'forsaken_wilds',
    offer: ['LEFT! Ignore that stone. It points the wrong way.', 'Some little sod turned it fifty-three years ago. Thought it\'d be funny.', 'Seven pilgrims went right. Been warning people ever since.', 'Walk me round that bend. I need to know how far they got.'],
    yes: 'Take Eli to the bend', no: 'Take the left fork',
    steps: [
      { do: 'lead', who: 'eli_thorpe', where: 'gate', to: 'end', label: 'Walk the wrong road with Eli', lines: { up: 'Easy now. I never did work up the nerve to come this far.', on: ['Seven sets of tracks. They stood here a long time.', 'Seven raisins on a stone. A treat for somebody small.'], fear: 'Get behind me. I can still swing!', out: 'Seven pairs of shoes. Every toe pointing back towards the road.' } },
      { do: 'letter', from: 'A page from a pilgrim\'s diary', hand: 'neat', text: 'Someone\'s turned the milepost. We\'ve spotted a little boy in the gorse trying desperately not to laugh. Sister Ottoline says it\'d break his heart if we went left. Eamon points out that it\'s forty miles to supper and getting dark. We\'ve taken a vote. We\'ll go right as far as the bend, let the lad have his laugh and turn back.' } ],
    end: [['hero', 'They turned back. Night caught them on the way.'], 'They saw me hiding?', 'I held both hands over my mouth. I never made a sound.', 'Read the bit about Sister Ottoline again, would you?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Six to One', slot: 'legs', text: 'A purse for the belt, with seven beans in it, for voting. Six are white. The black one has been bitten.' } },
    hour: 'Dusk. I\'ll walk them home from the bend.', after: ['Left, friend. Stone\'s right now, but I like to be sure.'], book: 'Eli learned that seven pilgrims took a wrong turn to please a boy. Every evening he walks the stretch they never finished.' },

  // The great boar killed three brothers and carried the fourth home by the collar. He is a farmer now, and asks that it should be quick.  Leaves: one looks at the gate.  A hunting story, told from the side of the gate.
  // True: he has come down every autumn since, to see whether the boy was all right.  Believed: the farmer wants revenge.
  { id: 'v_four', name: 'He Brought Four of Us Back', by: 'rafe_dunnage', at: 'forsaken_wilds',
    offer: ['They say Old Tuskfather brought three hunters home on his back.', 'Four. I was seven, minding the dogs.', 'My brothers died on his tusks. He set me down here by my collar.', 'He\'s old now. Hurts him to walk. Give him a quick end, please.'],
    yes: 'End the boar\'s pain', no: 'Leave him be',
    steps: [
      { do: 'stay', who: 'rafe_dunnage', where: 'gate', sec: 12, label: 'Wait with Rafe at the farm gate', lines: ['Every autumn he\'d come to check on me. Nose right over the gate.', 'I\'d play asleep. He\'d wait to see my chest rise.', 'This is the first year he hasn\'t made it.'] },
      { do: 'guardian', label: 'Put Old Tuskfather to rest', then: [['it', 'He falls facing the farm. The old boar was on his way.'], ['it', 'Three hunters slip free of his back and settle in the grass.']] } ],
    home: true, end: ['I\'ll dig four graves up on that rise.', 'People will ask which of my brothers got the big one.', 'I\'ll tell them it\'s for the one who brought us home.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Held by the Collar', slot: 'shoulders', text: 'A boy\'s coat, let out four times. There are tooth marks in the collar. Whoever made them took great care.' } },
    hour: 'Autumn evenings. You\'ll find me by the gate.', after: ['I leave the gate open now. Can\'t say why.'], book: 'Three men and a great boar lie behind the Dunnage farm. Rafe made sure the boar could see the gate.' },

  // ================================================================ the Abandoned Barracks
  // A mother has heard that her dead son is got up at five every morning, and would like him to have one lie-in.  Leaves: one shouts for joy, and ducks.  A comedy with four hundred dead men in it.
  // True: he is not in there. He ran away thirty years ago, and a friend has answered to his name ever since.  Believed: he fell with the rest. (The two lines before the last one are the same question, once with shame and once without.)
  { id: 'v_noise', name: 'Keep the Noise Down', by: 'mab_tuckett', at: 'abandoned_barracks',
    offer: ['The army wakes my Kit at five every morning. Thirty years now.', 'Being dead hasn\'t got him out of a single parade.', 'I used to coax him up with a boiled egg.', 'Give him one lie-in. If you have to kill anyone, do it quietly.'],
    yes: 'Silence the drums', no: 'Let them sound reveille',
    steps: [
      { do: 'find', what: 'v_barr_drums', n: 2, where: 'side', as: 'cut', wakes: 'belly_drummer:1', label: 'Cut the drumskins ({n}/{of})', lines: ['You slit the first skin. Its owner, still attached, takes offence.', 'The second drum gives up. A sergeant starts calling names.'] },
      { do: 'listen', who: ['sergeant_crale', 'dob_pugh'], where: 'side', label: 'Listen to the roll call', lines: [['sergeant_crale', 'Private Tuckett!'], ['dob_pugh', 'Here, Sarge!'], ['sergeant_crale', 'Private Pugh!'], ['dob_pugh', 'Here, Sarge.']] },
      { do: 'meet', who: 'dob_pugh', where: 'side', label: 'Question Dob Pugh about Kit', lines: ['Keep it down. I stand in for Kit. He\'s fetching water.', 'Asked me to answer once. Deep voice. Like this. HERE, SARGE!', ['hero', 'How many years have you been doing that?'], 'Why? Is he back with the bucket?'] } ],
    home: true, end: ['You there, with the spear. Was my Kit on parade?', ['hero', 'Pugh answers for him. Kit never came back with the water.'], 'My boy deserted?', 'My boy\'s ALIVE?', 'I\'m going to bloody murder him.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Egg Cosy, Garrison Issue', slot: 'helm', text: 'Knitted for one egg, in the colours of his garrison. It goes over a head, for anybody who does not mind about the bobble.' } },
    hour: 'After nine. He gets that from me.', after: ['I\'ve boiled him an egg. It\'ll keep in my pocket.'], book: 'Mab thought her son was dead. For thirty years Dob Pugh has been answering to both names at roll call.' },

  // A deserter has come back with the water he was sent for, and does not dare to go in.  Leaves: one straightens one's back. The best end in the book.  A tale of two privates and a bucket.
  // True: Pugh has waited thirty years in order to lie down, and all it needs is somebody who is up at five in any case.  Believed: they will shoot him, or never forgive him. (The whole game in three words. Nobody remarks on it.)
  { id: 'v_water', name: 'He Went for Water', by: 'kit_tuckett', at: 'abandoned_barracks', need: { done: ['v_noise'] },
    offer: ['Did Mum go? Small woman, heavily armed, carrying an egg?', 'They sent me for water thirty years ago. I ran.', 'Dob\'s been covering for me ever since.', 'The bucket\'s full. Walk me in before I lose my nerve.'],
    yes: 'Escort Kit back to duty', no: 'Give him a moment',
    steps: [
      { do: 'lead', who: 'kit_tuckett', where: 'gate', to: 'end', label: 'Take Kit and his bucket to Dob', lines: { up: 'I\'ll lead the way. From just behind you.', on: ['I was nineteen. The sun was out. I wanted to live.', 'Funny thing. I still wake at five every day.'], fear: 'HERE, SARGE! I mean, HELP!', out: 'There. Thirty years and barely a drop spilt.' } },
      { do: 'listen', who: ['dob_pugh', 'kit_tuckett'], where: 'end', label: 'Listen to the two soldiers', lines: [['dob_pugh', 'Hell of a wait for a drink, Kit.'], ['kit_tuckett', 'Long queue at the pump.'], ['dob_pugh', 'Nice and cold, is it?'], ['kit_tuckett', 'Well, it was.'], ['dob_pugh', 'Reckon I\'ll lie down for a minute. Cover for me?']] } ],
    end: ['Dob wants me to answer when they call his name.', 'Just the once, he said. Tomorrow at five.', 'I\'ve got a few mornings to spare.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Bucket', slot: 'offhand', text: 'Issued for one fetching of water. He had it for thirty years, and never kept anything else in it.' } }, flag: 'v_tuckett_home',
    hour: 'Five in the morning, once I\'ve answered for Dob.', after: ['Mum fed me the egg. I\'ve fought men softer than that egg.'], book: 'Kit came back with the water. Now Dob Pugh gets to sleep while Kit answers for two.' },

  // ================================================================ the Bellfounders Yard
  // The night watchman of the graveyard was told to dig when a bell rings. The graveyard belongs to a bell foundry.  Leaves: one's shoulders come down by a hand's breadth.  A horror story that ends in the weather.
  // True: the dead do ring; they are quite dead, and only want to know something small.  Believed, by him, for twenty-two years, every night: he has let eleven people suffocate.
  { id: 'v_dig', name: 'If It Rings, Dig', by: 'sam_tapley', at: 'bellfounders_yard',
    offer: ['Eleven graves. Eleven little bells. If one rings, dig.', 'They put the bloody graveyard next to a bell foundry.', 'Twenty-two years here and I can\'t tell which bells I\'m hearing.', 'Muffle the big ones. Please. Let me hear the little ones.'],
    yes: 'Muffle the foundry bells', no: 'Leave them ringing',
    steps: [
      { do: 'find', what: 'v_bell_hung', n: 3, where: 'way', as: 'close', label: 'Bind the clappers ({n}/{of})', lines: ['A strip of cloth chokes the first bell.', 'Two down. You can hear footsteps again.', 'The yard falls still. Sam raises a finger.'] },
      { do: 'stay', who: 'sam_tapley', where: 'gate', sec: 12, label: 'Listen for a buried bell with Sam', lines: ['We tie the string to a finger. In case we bury someone alive.', 'All these years I\'ve told myself it\'s the foundry.', 'There! Grab a spade!'] },
      { do: 'hold', who: 'sam_tapley', where: 'gate', sec: 40, label: 'Guard Sam while he opens the grave', lines: ['Hold on! Sorry about the wait!', 'He\'s banging on the lid!', 'He... wants to know if it\'s raining.'] } ],
    end: ['Dead as a doornail. Says he likes the sound.', 'I said a little rain, from the west. He thanked me. Rolled over.', 'Twenty-two years without a wink and all he wanted was a weather report.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A String with a Loop in It', slot: 'ring', text: 'One end goes round a finger, the other to a bell. One may pull it for small things as well.' } },
    hour: 'Nights. The job\'s a lot easier now.', after: ['Told number four his wife remarried. He\'s still turning over.'], book: 'Sam brings the dead news of the weather. Only number seven stays quiet. The scratches inside that lid are old.' },

  // ================================================================ the Charnel Vaults
  // A dressmaker takes people's measurements, sends them down the stairs, and has never seen one of the coats.  Leaves: one does up one's top button. The coldest one in the book.  A tale about regular work.
  // True: they are shrouds, and whoever is measured is dead by the time it is finished.  Believed: winter coats for the poor. (The loom has stopped by the time she understands it. That is luck. She knows that it is.)
  { id: 'v_buttons', name: 'Where Does It Do Up?', by: 'cora_threadgold', at: 'charnel_vaults',
    offer: ['Arms out, please. There. That won\'t cost you a copper.', 'The weavers downstairs pay me to measure folk for coats.', 'Never had a complaint about the fit. Never even seen the goods.', 'Bring me a sample, would you? I\'d love to see the stitching.'],
    yes: 'Trace Cora\'s order', no: 'Step away from the tape',
    steps: [
      { do: 'follow', label: 'Follow the order to the loom', signs: [['l_scroll', 'Cora\'s measurements. Every name has a date beside it.'], ['p_silkloom', 'Two pennies sewn into each hem. One for each eye.'], ['v_altar_rack', 'A row of white coats on pegs. The last has your measurements.']] },
      { do: 'guardian', label: 'Defeat the Harrow Matron', then: [['it', 'The loom spits out a white garment, then shudders to a stop.']] } ],
    home: true, end: ['Look at that lovely seam. All the way up the back.', 'Where are the buttons? How do you get...', 'Oh God. I\'ve been measuring people for shrouds.', 'I measured my sister on Monday.', 'I just measured you.'],
    pay: { gold: 1, xp: 1, thing: { name: 'No Buttons', slot: 'chest', text: 'Very well cut, and in your size. It is meant for lying down in, but one can walk in it if one has to.' } },
    hour: 'Whenever you like. Give me something else to do with my hands.', after: ['Burnt the tape. I still catch myself measuring shoulders by eye.'], book: 'Cora makes buttons now. She put forty on her sister\'s new coat and watched her do up every one.' },

  // A woman of ninety-four has packed, and is waiting for her shroud, which has wanted only the left sleeve since she was thirty-four.  Leaves: one is glad and sad at once, and goes and washes one's hair.  A love story from both ends. The choice hurts.
  // True: her husband, dead for sixty years, unpicks it every night, so that she shall have another spring; he has never asked whether she wanted them, and she does not thank him.  Believed: bad service.
  { id: 'v_sleeve', name: 'The Left Sleeve', by: 'flora_yardley', at: 'charnel_vaults', need: { done: ['v_buttons'] },
    offer: ['You\'ve seen what they weave down there. Where\'s mine?', 'They measured me for a shroud when I was thirty-four.', 'I\'m ninety-four now. All that time waiting on one sleeve.', 'I\'m tired. Go find out who keeps me here.'],
    yes: 'Question the weavers', no: 'Give Flora time',
    steps: [
      { do: 'slay', foe: 'loom_doll', name: 'The Forewoman', title: 'Keeper of the loom', size: 1.5, trait: 'tether', where: 'side', rise: 'I sew that left sleeve on every day. Every night someone unpicks it!', fall: 'Under the loom... catch him in the act.', label: 'Defeat the Forewoman' },
      { do: 'meet', who: 'arthur_yardley', where: 'side', label: 'Speak to Arthur under the loom', lines: ['My wife can\'t die till they finish her shroud.', 'So every night I slip under here and pick the stitches out.', 'How\'s my Flora? Did she get another spring?'] },
      { do: 'choose', title: 'What should Arthur hear?', opts: [
        { name: 'She\'s tired', line: 'Tell him she wants the waiting to end.', usual: true, flag: 'v_flora_came', say: [['arthur_yardley', 'Sixty years? I thought I was giving her a gift.'], ['arthur_yardley', 'I\'ll finish it tonight. I know every stitch by now.']] },
        { name: 'She\'s doing well', line: 'Let him keep unpicking the sleeve to buy her more time.', flag: 'v_flora_stays', say: [['arthur_yardley', 'One more spring, then. Leave my name out of it, eh?']],
          end: ['Still no sleeve? I hope his bloody fingers drop off.', 'Pass me that trowel. Might as well plant the beans.'], hour: 'Nights. Looks like I\'ll be keeping them after all.', book: 'I told Arthur his wife was well. Flora is ninety-five, furious, and growing prize beans.' } ] } ],
    home: true, end: [['hero', 'Arthur\'s finishing your sleeve tonight.'], 'Arthur? Sixty winters watching my friends die and he never once asked me?', 'Tonight, you said? I\'ll have to wash my hair.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Woven by Day', slot: 'gloves', text: 'A left sleeve, sixty years in and out of the loom. By now it is as soft as breath.' } },
    hour: 'Any night after tonight. I\'ll have time to spare.', after: ['Those beans will grow whether I\'m here or not.'], book: 'I told Arthur the truth. Flora died in her sleep with her hair washed. Arthur had embroidered both cuffs.' },

  // ================================================================ the Hanging Ossuary
  // A widow was tattooed on her husband's back when she was twenty; now his skin hangs on a line, and she would like to see herself once more as she was.  Leaves: one is speechless with happiness, over a skin.  The best love story on that rope.
  // True: he went every spring and had her brought up to date.  Believed: there is a girl of twenty on it. (Picture for whoever builds it: the brown hair can still be seen under the grey.)
  { id: 'v_skin', name: 'With My Hair Down', by: 'moll_sayer', at: 'hanging_ossuary',
    offer: ['My husband had my face tattooed on his back. Me at twenty, hair loose.', 'A ship as well. Good luck at sea. Bad luck finding a shirt.', 'Now he\'s dead and they\'ve hung his skin up in the ossuary.', 'Fetch it down for me. I\'d like to see that girl again.'],
    yes: 'Recover the tattoo', no: 'Leave it hanging',
    steps: [
      { do: 'slay', foe: 'flayed_watchman', name: 'Whoever Does the Washing', title: 'Washday', size: 1.4, trait: 'hides', where: 'side', rise: 'Hands off the line! These hides take a week to dry!', fall: 'Keep her out of the sun. She\'ll fade.', label: 'Kill the keeper of the washing line' },
      { do: 'carry', what: 'v_oss_bundle', name: 'a sailor, folded', rule: 'whole', where: 'side', to: 'gate', label: 'Carry the tattoo out intact', lines: { up: 'A tall ship under sail. Beside it, a woman of sixty in spectacles.', hurt: 'Steady. The mast is creasing.', out: 'You hold the skin up to the light.' } } ],
    end: ['That\'s me. That\'s me NOW.', ['it', 'Under the grey hair you can just make out the brown.'], 'Every spring he\'d say the ship needed a coat of paint.', 'Look. He even had them put in my spectacles.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ship Wanted Painting', slot: 'chest', text: 'A jersey with no back to it. He had them all knitted like that. He said that it was for the heat.' } },
    hour: 'Winter nights. He used to warm my side of the bed.', after: ['I hung him over our bed. Always said he wanted that whole wall.', 'Every breath rocked the ship. Every scratch made me wink.'], book: 'Moll\'s husband had the tattoo changed each year so they\'d grow old together. She says goodnight to him and the ship.' },

  // ================================================================ the Skull Catacombs
  // A debt collector has a claim on a man who has died, and will not see why that should alter anything.  Leaves: one counts one's cups, and puts the kettle on.  A comedy about forty gold and a wheelbarrow.
  // True: the debtor was no good at all: he lied, he drank the tea, and every Saturday he stole a cup. Nobody else ever came.  Believed: it is about the money. (The one man in this book who was not secretly kind, and is missed.)
  { id: 'v_debt', name: 'A Little Short', by: 'theodore_scrimshaw', at: 'skull_catacombs',
    offer: ['Gilpin Lodge owes me forty gold and a wheelbarrow. He\'s gone and died.', 'Checked the law. Nice try, Gilpin.', 'Every Saturday he\'d come, drink my tea and beg another week.', 'Take him this bill. Recover what you can.'],
    yes: 'Collect from Gilpin', no: 'Let the debt stand',
    steps: [
      { do: 'letter', from: 'Final demand to the late Gilpin Lodge', hand: 'neat', text: 'March. Lent forty gold. April. Lent one wheelbarrow so you might earn the forty. You sold it. Credit allowed for one tooth, ownership disputed. Delivered 364 reminders over tea, every Saturday without fail. One cup missing after each visit. Your death is noted. Payment is due immediately, or next Saturday if more convenient.' },
      { do: 'slay', foe: 'grave_pike', name: 'Gilpin Lodge, Debtor', title: 'Seven days short', size: 1.4, trait: 'debt', where: 'side', rise: 'Oh, piss off! I\'m dead till Saturday!', fall: 'Fine! Take the sack! Leave me one for the road!', label: 'Collect Gilpin\'s debt by force' },
      { do: 'give', who: 'theodore_scrimshaw', where: 'gate', what: 'a sack that clinks', label: 'Return Gilpin\'s sack to Scrimshaw', lines: ['Teacups. My good teacups!', 'All three hundred and sixty-four. He kept every damn one.', 'He\'s really gone, then. No tea on Saturday.'] } ],
    end: ['I bought a dozen at a time. Always made sure he got a nice one.', 'Do you suppose he\'d come back if I lent him another five?'],
    pay: { gold: 2, xp: 1, thing: { name: 'A Kettle Holder', slot: 'gloves', text: 'Quilted, with two scorch marks. One is his. The other is from somebody who always offered to pour.' } },
    hour: 'Saturdays. I can bring the tea.', after: ['GILPIN! YOU CAN KEEP THE WHEELBARROW!'], book: 'Scrimshaw lent a dead man five more gold. He\'s set out two cups for Saturday.' },

  // ================================================================ Thornwick Motte, which is held against its own dead (a siege: here one only asks at the gate)
  // A woman sewed a name into every shirt that went to the war, so that they should be sent home; now they are outside the gate, and would like to know who they are.  Leaves: one holds one's breath with the enemy.  A war story from the mending basket.
  // True: they do not storm the gate out of hatred; they have forgotten where they belong, and one of them is hers.  Believed: they are monsters, and she is counting them.
  { id: 'v_names', name: 'A Name in the Collar', by: 'sib_arkle', at: 'hollow_bastion',
    offer: ['I stitched a name in every soldier\'s collar so we\'d know who fell.', 'Then the dead got up. They know even less than we do.', 'See them at the gate? They\'re waiting for someone to recognise them.', 'Cut the collars from the fallen. I can read my stitching.'],
    yes: 'Collect the collars', no: 'Wait for a lull',
    steps: [
      { do: 'take', what: 'a collar with a name in it', n: 5, of: ['uc_footman', 'uc_pikeman', 'uc_climber'], label: 'Take named collars from foes ({n}/{of})' },
      { do: 'guardian', label: 'Defeat the Split-Plate Marshal' },
      { do: 'hold', who: 'sib_arkle', where: 'gate', sec: 30, spare: true, of: ['uc_footman', 'uc_pikeman', 'uc_climber'], label: 'Stay by Sib. Let the soldiers approach', lines: ['Thomas Dyer. Will Moss. John Penny and his little brother James.', ['it', 'The dead come to the wall and turn their collars out.'], 'Easy, lads. There\'s one more name here.'] } ],
    end: ['Martin Arkle. Oh, Martin.', 'Open the gate. I\'m taking this one home.'],
    pay: { gold: 1, xp: 2, thing: { name: 'So That He Comes Home', slot: 'chest', text: 'A linen shirt. There is a name in the collar, on the inside, where only one person would feel it.' } },
    hour: 'Evenings by the lamp. Bring your mending.', after: ['Martin never speaks. He lets me fasten his buttons.'], book: 'Sib read five names aloud and five soldiers went home. At dusk the others come quietly to show her their collars.' },

  // ================================================================ the Moonlit Necropolis
  // Mr Lull has three men on his back, and would like to give them his grave.  Leaves: the shoulder aches, and one is fond of him.  The second of Mr Lull: he carries.
  // True: he walked behind them for nine miles and never asked what they were called, and the last of them, who was a professional, cannot lie there and watch him dig.  Believed (by him): once they are in the ground it will have been put right.
  { id: 'v_deep', name: 'Deep Enough for Three', by: 'clarence_lull', at: 'moonlit_necropolis', need: { done: ['v_late'] },
    offer: ['Sorry I can\'t shake hands. I\'ve got all three bearers on my shoulder.', 'My grave\'s paid for. They can have it.', 'I really should have asked their names before we set off.', 'Walk ahead and clear a path? I\'d hate to drop anyone.'],
    yes: 'Lead the funeral', no: 'Leave Lull to it',
    steps: [
      { do: 'lead', who: 'clarence_lull', where: 'gate', to: 'end', label: 'Guide Mr Lull to his grave', lines: { up: 'Left foot first. I picked that up watching them.', on: ['God, that digs into the shoulder. And somebody\'s leaking.', 'Last chap paid every toll himself. Never put us down once.'], fear: 'Shh! Gentlemen, people are sleeping here!', out: 'That\'s my stone. "Clarence Lull. He gave no trouble."' } },
      { do: 'hold', who: 'clarence_lull', where: 'end', sec: 35, label: 'Protect Lull as he digs', lines: ['Deep enough for three. Nearly there, gentlemen.', ['it', 'The last bearer lifts the lid to inspect the digging.'], ['last_bearer', 'Oh, for pity\'s sake, sir. Hand me the spade.']] } ],
    end: [['last_bearer', 'Tom Pask. Will Sparks. Old Fitton. Since you finally asked.'], ['it', 'He climbs back beside the others and closes the lid.'], 'There. All three names on the back of my stone.', 'Well. Suppose I\'d better go and tell my wife.'],
    pay: { gold: 2, xp: 2, thing: { name: 'He Gave No Trouble', slot: 'shoulders', text: 'A bearer\'s pad, black felt, worn through on the left. Three men had it before him, who did not like to set it down.' } },
    hour: 'Any day you please. I\'m through with funerals.', after: ['I keep rehearsing. "Good evening." That\'s as far as I get.'], book: 'Clarence Lull gave his grave to his three bearers. Their names face east on the back of his stone.' },

  // On a door in the city of tombs is your name, and somebody has scratched it out, as high up as a very short arm can reach.  Leaves: one would like to go down on one knee and say nothing.  A burglary, solved in a kitchen.
  // True: Pip was here, who does not like the dark, with the short candle that had been made for him, and Mira carried him home.  Believed: an enemy wants you forgotten. (What the candle was for: STORY 5, Tuesday. That S comes again in chapter 11. Neither is mentioned here. Mortheus has your name and is only looking for the page: this is why he cannot find it.)
  { id: 'v_door', name: 'It Fell Off', by: { thing: 't_arch_door', where: 'way', line: 'A tomb door. The scratched-out name gives you a curious pang.' }, at: 'moonlit_necropolis',
    offer: ['Someone went at the letters with a nail until the point wore flat.', 'The scratches stop just where a small arm would run out of reach.', 'A stub of candle sits on the step beside a trail of wax.'],
    yes: 'Follow the wax', no: 'Leave the tomb alone',
    steps: [
      { do: 'follow', label: 'Trace the little boot prints ({n}/{of})', signs: [['t_candle_floor', 'Short strides between pools of light. A dash through every dark patch.'], ['t_column_stump', 'Longer footprints alongside them. Never in front.'], ['t_angel_statue', 'Half a bun left in an angel\'s lap. One bite missing.'], ['t_gravestone', 'Charcoal on a headstone. "NOT THIS ONE." The S faces backwards.']] },
      { do: 'give', who: 'folk_pip', at: 'herrington_hollow', what: 'the end of a candle', label: 'Return the candle to Pip', lines: ['Wasn\'t me. I wouldn\'t go there.', 'It was really dark. I had to count to a hundred nine times.', ['hero', 'What happened to the name on that door?'], 'Fell off, didn\'t it?'] } ],
    end: [['folk_pip', 'You can\'t live in a tomb. I\'m giving you a castle, remember?'], ['folk_mira', 'And I certainly didn\'t carry a prince home on my back.'], ['folk_mira', 'He hates the dark. Walked all that way just the same.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Bent Nail', slot: 'ring', text: 'Bent to go round a finger, by somebody with a stone. It has taken one name off one door, and is blunt.' } }, flag: 'v_door',
    who: 'folk_mira', hour: 'Nights. Apparently I know the way.', after: [['folk_mira', 'Pip asked if there might be another door with the same name.']], book: 'One name has vanished from the tombs. According to Pip it fell off. I gave him his candle back.' },

  // ================================================================ the Desecrated Cathedral
  // The glazier whose windows show everybody's death is out of red, and it is you who use it up.  Leaves: one falls over with better grace in future.  A comedy for whoever dies often.
  // True: behind all of them there is one with nothing in it but sky, and it came like that.  Believed: it goes on for ever.
  { id: 'v_red', name: 'The North Side', by: 'sidony_leck', at: 'desecrated_cathedral',
    offer: ['My windows show how people die. I fit the lead around the pieces.', 'Most folk fill one pane. You\'ve got the whole north wall.', 'Face down every time. Hard to get a likeness.', 'Bring me red glass from the apostles. You\'ve used the lot.'],
    yes: 'Gather red glass', no: 'Suggest a nice blue',
    steps: [
      { do: 'take', what: 'red glass', n: 5, of: ['glass_apostle'], rate: 1, label: 'Take red glass from apostles ({n}/{of})' },
      { do: 'find', what: 'p_frames', n: 3, where: 'way', as: 'read', label: 'Inspect the north windows ({n}/{of})', lines: ['Death by wolves. There\'s a separate pane for each piece of you.', 'Death by stairs. Seven windows, including the bounce.', 'The last pane is clear. There\'s only sky beyond it.'] } ],
    home: true, end: [['hero', 'What\'s supposed to go in the last one?'], 'That\'s how it came. First clear pane I\'ve had in years.', 'Turn round a moment. Ah! So that\'s where your nose goes.'],
    pay: { gold: 1, xp: 1, thing: { name: 'In Good Colours', slot: 'offhand', text: 'One small pane. You are at the bottom on the left, face down. She is sorry about the feet.' } },
    hour: 'Daylight hours. I need the light for glass.', after: ['I love the one with the bear. Had to send away for more pink.', 'Two new windows this week. Try landing face up, will you?'], book: 'Sidony\'s glass shows a gallery of my deaths. One clear pane at the end shows nothing but sky.' },

  // Mrs Lull has paid six years for a lamp for her late husband, and wants it put out, because he is standing behind a pillar.  Leaves: one goes home and says it, whatever it is.  The third of Mr Lull: he speaks. A good end with three lamps in it.
  // True: she was walking right behind him, and saw him get out; and she did not say anything either, and saw three men get tired.  Believed: a widow wants to stop mourning.
  { id: 'v_lamp', name: 'Number Forty-One', by: 'adeline_lull', at: 'desecrated_cathedral', need: { done: ['v_deep'] },
    offer: ['They keep a memorial lamp in here for my husband, Clarence Lull.', 'Number forty-one. I\'ve paid for it six years.', 'I\'d like it put out. The clergy say nobody does that.', 'You look like someone who does that.'],
    yes: 'Extinguish the lamp', no: 'Let Clarence\'s light burn',
    steps: [
      { do: 'find', what: 't_lamp_censer', where: 'side', as: 'close', label: 'Put out lamp forty-one', lines: ['Clarence Lull. One gentle breath snuffs the flame.'], then: [['it', 'Adeline paid for the three nameless lamps beside it, too.']] },
      { do: 'choose', title: 'Clarence is hiding behind the pillar', opts: [
        { name: 'Clear your throat', line: 'Give him a cue. He\'s had six years to practise.', usual: true, say: [['clarence_lull', 'That wasn\'t my cough. I was about to say good evening.']] },
        { name: 'Give him a nudge', line: 'Get him out where she can see him.', say: [['it', 'Clarence sails into view with both feet off the floor.']] } ] },
      { do: 'listen', who: ['clarence_lull', 'adeline_lull'], where: 'gate', label: 'Listen to the Lulls', lines: [['clarence_lull', 'Good evening, Adeline.'], ['adeline_lull', 'I saw you climb out of that coffin, Clarence. Second milestone.'], ['clarence_lull', 'Why didn\'t you tell me?'], ['adeline_lull', 'I thought you\'d say something when you were ready.'], ['adeline_lull', 'Six years I\'ve been carrying this cushion.']] } ],
    end: ['I saved you a seat, you idiot.', 'Leave the other lamps burning. One for each man who carried him.', ['clarence_lull', 'Would you mind terribly if we shared the cushion?']],
    pay: { gold: 3, xp: 3, thing: { name: 'Six Years Paid', slot: 'offhand', text: 'A small brass lamp with a number on it. It was for somebody who turned out not to need it yet.' } }, flag: 'v_lull_home',
    hour: 'Together, please. Left to himself he\'ll never report for duty.', after: ['Now I can\'t shut him up. I\'ve got a cushion for each ear.'], book: 'The Lulls are home together. Three lamps burn in the window for the men who carried Clarence\'s coffin.' },

  // ================================================================ the Altar Beneath
  // The man who takes the coats before people go in to be eaten has never yet been able to hand one back, and asks whether one would come out again.  Leaves: one's own coat, brushed.  A farewell to the Vale, in shirt sleeves.
  // True: number one is his own. He had come for the same as everybody, and then somebody handed him a coat.  Believed: he belongs to the place.
  { id: 'v_ticket', name: 'Coats on the Left', by: 'aubrey_tidd', at: 'altar_beneath',
    offer: ['Four hundred and twelve visitors to the altar this year.', 'I check their coats. Anything that comes back fits down the drain.', 'Never handed a single coat back. I do practise.', 'Would you survive, please? Just this once?'],
    yes: 'Go in and come back', no: 'Stay outside',
    steps: [
      { do: 'choose', title: 'Leave your coat with Mr Tidd?', opts: [
        { name: 'Check your coat', line: 'Fight without chest armour. Keep the ticket for your return.', usual: true, pawn: 'chest' },
        { name: 'Wear it inside', line: 'Keep your chest armour on.', say: ['Sensible. It\'s perishing in there.'],
          end: ['Back in one piece! Here. Take my coat as well.', 'I came here to be eaten once. A man handed me his coat.', 'By the time I\'d found a hanger, I wanted to live.'],
          pay: { gold: 2, xp: 2, thing: { name: 'Number One', slot: 'chest', text: 'The coat of Mr Tidd himself, with the ticket on it. He had hung it up, and had not expected to need it again.' } } } ] },
      { do: 'guardian', label: 'Defeat the guardian of the altar', on: [['it', 'Coat number one still has its ticket pinned to the collar.']] } ],
    home: true, end: ['Number four hundred and thirteen. Your coat. Welcome back.', ['hero', 'Whose coat is number one?'], 'Mine. I came to feed the altar.', 'A gentleman mistook me for the attendant. Handed me his coat.', 'By the time I found him a hanger, I wanted to live.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Four Hundred and Thirteen', slot: 'chest', text: 'Your own coat. It has been brushed, the pocket has been mended, and there is a peppermint in it.' } }, flag: 'v_coats',
    hour: 'Six till closing. I\'ll stay for the last stray coat.', after: ['Your coat, sir or madam. Lovely to see you again. Still practising.'], book: 'Mr Tidd brought the unclaimed coats to the Hollow. Families come to run their fingers along the collars.' },
];
