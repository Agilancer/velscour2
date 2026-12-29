// The book of the Dark Forest: twenty quests, nine in Lanternrest and eleven at the gates and between the trees. How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md 5 (chapter 2) and 7 (letter 2). The place and its people: docs/briefs/darkforest_cards.md.
//
// What the land is about. Seventeen years ago somebody asked that nobody be lost in the Forest again, and nobody has been. It knows where they all are. It keeps them, and asks them whether they are comfortable. Who asked, and whom, is told by the long line and by nobody here.
// Fixed here, for whoever writes the long line: Hob Marrable's girl is TANSY. She was seven, barefoot, and is four and twenty now. The goat is nineteen and declines to die before the girl is home; it bites, eats what is sewn, and is seen all over the wood. Everybody else came into the wood less than seventeen years ago, but for Crispin Penn, who got lost in it when one still could.
//
// CHAINS. The string: f_string, f_under, f_wrist (all three can be played as soon as the Black Wood and the Grotto stand; Nettie Cordwain comes three times: alone, with him, and with everybody). The Marrables: f_shoes, f_house, f_evening. The dark: f_bread, then f_evening, which costs what f_bread has shown.
// WHAT OTHER LANDS MAY REMEMBER, by flag:
//   f_nameless      a man has got lost in the Forest at last, by leaving his name in it. He walked south, into the Fen, and is delighted. He will need something to be called by; where what knocks is answered, somebody will ask him who is there. (For the next book: he must never be told.)
//   f_lantern_out   the ground at Lanternrest was dark for a whole good evening. Something went up the stair. It stands at the gate of the town and says good evening (new_neighbour). The lantern wright whistles now.        f_lantern_lit   it was not
//   f_all_of_him    Sibyl Brack has all thirty-two teeth, and Jonas lives on soup        f_prey_told   Noll knows, and runs for the Court all the same: they need it
//   f_ned_up / f_ned_down   which of two bakers bakes        f_walt_proud / f_walt_lamp   what the huntsman was told        f_connie_pulled / f_connie_left   whether she may say no
// Lent, not told: Ephraim Tidy, who is to be hanged at nine (the Gallows Oak), Jasper Groat's copper on the beast (the Great Hunt) and Lucian Dray's moths each have two or three lines and no quest. Whoever wants them may have them.

export const PEOPLE = {
  // ---- by the road, and further in
  nettie_cordwain: { name: 'Nettie Cordwain', job: 'String, by the yard', look: 'broad woman of fifty-eight, brown apron with a brass yard nailed along the hem, a string wound round her left forefinger that goes off into the trees', k: 'merchant', model: 'folk_greta', act: 'weave2',
    say: ['String for the journey home. Used to sell miles a day.', 'Dad\'s rule was simple. Keep hold of your end.', 'Take a yard. You never know who might be at the other end.'] },
  ambrose_dunn: { name: 'Ambrose Dunn', job: 'At the other end', look: 'tall thin man of no age, long grey coat buttoned wrong, moss on the collar, boots that seem to have been sewn to the ground; a string round one finger', k: 'old', model: 'folk_perrin', act: 'stand',
    say: ['Pardon me. Was I in your patch of sun?', 'Always feel taller after a good rain.', 'A robin\'s made a nest in my collar. I\'ve been asked to stand godfather.'] },
  hob_marrable: { name: 'Hob Marrable', job: 'Charcoal burner', look: 'old man, soot to the elbows, goatskin, bareheaded; a half-made shoe in his lap and an awl behind his ear', k: 'worker', model: 'folk_tobin', act: 'weave2',
    say: ['Yes, the goat\'s still kicking. Mind your shins.', 'The priest tried blessing her. Lost a sleeve and most of his temper.'] },
  tansy_marrable: { name: 'Tansy Marrable', job: 'Tells it no', look: 'woman of twenty-four with a very straight look, hair cut with a knife, a dress of many good cloths that people had on when they came in; new shoes; twigs hold her left hand as a child does', k: 'worker', model: 'folk_rowena', act: 'talk',
    say: ['The wood tries, bless it. Windows still give it trouble.', 'It tells me where everyone is. Even when I\'d rather not know.', 'Different hands brought my shoes this year. Hope the usual fellow\'s well.'] },
  yorick_dobbin: { name: 'Yorick Dobbin', job: 'Was a stair', look: 'heavy mild man of forty, stooped flat across the shoulders, two worn hollows in the back of his jacket the size of feet', k: 'worker', model: 'folk_ulf', act: 'stand',
    say: ['Funny how folks wipe their feet once they know you\'re there.', 'Put me anywhere. I\'ll stay till I\'m needed.'] },
  walt_underhay: { name: 'Walt Underhay', job: 'Huntsman', look: 'lean man of fifty in green, moss up to both knees, one forefinger always half raised', k: 'guard', model: 'folk_ferris', act: 'listen',
    say: ['I can hear a mouse sneeze at fifty yards. Worthless bloody talent.', 'You\'d be surprised how warm moss gets.'] },
  crispin_penn: { name: 'Crispin Penn', job: 'Timber toll', look: 'stout clean clerk of forty-four, ink on his cuffs, a chain of numbered tin tags over the shoulder, two fingers in his ears', k: 'merchant', model: 'folk_tomas', act: 'despair',
    say: ['Elm, ash, elm, ash. Keeps my mind off things.', 'Farthing a tree. Last oak I tried to collect from smacked me senseless.'] },
  small_crispin: { name: 'The One in the Tree', job: 'Waiting', look: 'nobody: a voice of six years, a little hoarse, out of a hollow trunk with a warm hole in it. Never a body, never a child\'s hand', k: 'kids',
    say: ['It\'s the tree sniffling. I\'m being brave.', 'Have you seen a dog go past?'] },
  prudence_ott: { name: 'Prudence Ott', job: 'Is right', look: 'small upright woman of seventy in black, bonnet, a stick she points with; shares one bench and one shawl with her sister', k: 'old', model: 'folk_agatha', act: 'argue',
    say: ['Whatever she\'s just told you, she\'s wrong.', 'I miss hearing her explain why she got all the looks.'] },
  constance_ott: { name: 'Constance Ott', job: 'Is right as well', look: 'the same woman two years older and wider, smiling; a grey thread comes out of her left ear and goes away along the wall', k: 'old', model: 'folk_agnes', act: 'sit',
    say: ['Precisely, my love.', 'I couldn\'t agree more.'] },
  osbert_posset: { name: 'Osbert Posset', job: 'Cook', look: 'round soft man of sixty, clean white sleeves, a ladle, the kindest face in the Forest; paper labels on strings sticking out of his pocket', k: 'merchant', model: 'folk_cael', act: 'stir2',
    say: ['Blow on your spoon first. Remember who taught you that?', 'I\'ll always find room for another hungry soul.'] },
  lionel_thrale: { name: 'Lionel Thrale', job: 'Gardener, formerly married', look: 'narrow gentleman of sixty-five, silk waistcoat, straw hat, long shears held like a paint brush, one eye always shut to measure', k: 'royal', model: 'folk_halric', act: 'peer',
    say: ['Hands off the hedge. You\'re tickling my wife.', 'She\'s late every spring. First leaf in May if I\'m lucky.'] },
  hester_goodbody: { name: 'Hester Goodbody', job: 'Keeps a clean step', look: 'wiry woman of fifty, sleeves rolled, a broom, red hands; the only warm window in the Hollow behind her', k: 'worker', model: 'folk_hilda', act: 'sweep',
    say: ['Use the mat twice. I saw that heel.', 'That lamp in my window is for a very particular visitor.'] },
  jonas_brack: { name: 'Jonas Brack', job: 'Was going to be back', look: 'big man of fifty-five by the door of a hut that has grown round him, a hand before his mouth out of politeness, one tooth', k: 'worker', model: 'folk_dain', act: 'sit',
    say: ['Left side to chew. Right side\'s for whistling now.', 'Tell me she\'s well. Slowly. I\'d like it to last.'] },
  nameless_man: { name: 'Nobody in Particular', job: 'Lost', look: 'cheerful man of thirty in his shirt, coat over the arm, hat on back to front, looking at his own hands with interest', k: 'worker', model: 'folk_hale', act: 'stand',
    say: ['I feel light enough to float straight out of my boots.', 'I could be anybody tomorrow. Haven\'t picked yet.'] },
  ivo_velvet: { name: 'Sir Ivo Velvet', job: 'Master of the hounds', look: 'courtier of bone in hunting green, velvet still peeling from his antlers, sits a horse even when there is none', k: 'royal', model: 'folk_varric', act: 'stand',
    say: ['Next season we\'ll give him a proper scare.', 'What would we do with a man once we\'d caught him?'] },
  lady_scent: { name: 'The Lady of the Scent', job: 'Tells them which way', look: 'tall veiled lady of the Antler Court, no nose, a nosegay of glands that she holds where one was', k: 'royal', model: 'folk_ysabet', act: 'talk',
    say: ['The man eats onions before each run. I weep and I\'ve no nose.', 'Only one runner ever came back for a second season.'] },
  ned_mault: { name: 'Ned Mault', job: 'Baker', look: 'enormous unshaven baker of forty-five, apron on inside out, squinting', k: 'worker', model: 'folk_bjorn', act: 'despair',
    say: ['Show me a baker who\'s never burnt a loaf.', 'Strange how much you hear when you\'re sober.'] },
  other_ned: { name: 'Ned Mault, the Good One', job: 'Up at four', look: 'the same man exactly, shaved, apron the right way round; there is earth under all ten nails', k: 'worker', model: 'folk_bjorn', act: 'knead',
    say: ['I watched someone bake from down below. Those hands looked so kind.', 'Can\'t place the tune. Seems to rise with the dough.'] },
  // ---- Lanternrest: those who keep a trade
  idony_yarrow: { name: 'Idony Yarrow', job: 'Bowyer', look: 'long-armed woman of forty, one sleeve cut off, a bowstring in her teeth, shavings in her hair', k: 'guard', model: 'folk_mira', is: 'npc_weapons', act: 'chip',
    say: ['Every arrow finds its way back. Bloody awful for business.', 'I whistle when I take the saw out. The trees go quiet.', 'Father saved his words the way he saved his arrows.'] },
  ivor_tranmer: { name: 'Ivor Tranmer', job: 'Skinner', look: 'neat quiet man of thirty-five, thimble, leather apron without a spot on it', k: 'worker', model: 'folk_quill', is: 'npc_armor', act: 'weave2',
    say: ['One look at a hide and I can tell you its last meal.', 'Best seams are the ones you can\'t find.'] },
  thessaly_glim: { name: 'Thessaly Glim', job: 'Lantern wright', look: 'old woman burnt brown on the one side that is always towards the light, tinderbox on a chain, soles of felt for the ropes', k: 'worker', model: 'folk_ottilie', is: 'npc_upgrade', act: 'peer2',
    say: ['Ten thousand lanterns. I\'d know a bad wick by its cough.', 'Light every inch of ground. Don\'t give anything a way up.'] },
  lucian_dray: { name: 'Lucian Dray', job: 'Moth keeper', look: 'pale young man in a coat with more holes than cloth, moths asleep in all of them', k: 'merchant', model: 'folk_rowan', is: 'npc_enchant', act: 'peer2',
    say: ['Every moth leaves me for a lamp. Fortunately I sell lamps.', 'Gerald\'s caught in your collar. Let him find his way.'] },
  marjoram_bright: { name: 'Marjoram Bright', job: 'Honey', look: 'woman of fifty in a veil put back like a bride\'s, bees walking on her sleeves; a man\'s straw hat on a nail beside her', k: 'merchant', model: 'folk_marta', is: 'npc_alchemist', act: 'stir2',
    say: ['Lime blossom here. The darker jar comes from the soldiers\' graves.', 'Rest your hand on a hive. They like the warmth.'] },
  sibyl_brack: { name: 'Sibyl Brack', job: 'Buys teeth', look: 'handsome woman of fifty with an eyeglass on a ribbon, trays of teeth sorted by owner, one row on blue silk that is not for sale', k: 'merchant', model: 'folk_nell', is: 'npc_gems', act: 'peer',
    say: ['Show me your smile. Just pricing it, love.', 'Loose change for loose teeth. No questions asked.'] },
  jasper_groat: { name: 'Jasper Groat', job: 'Takes bets on the Hunt', look: 'hunter with one arm and a slate round his neck, chalk behind the ear, nine notches in his belt', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', act: 'count',
    say: ['Seven to one on you. Would\'ve been four till I saw you walk.', 'Someone backs the beast every year. The winnings keep the widows fed.'] },
  bridie_quick: { name: 'Bridie Quick', job: 'Letters into the wood', look: 'wiry woman of forty who cannot stand still, bag on her front, soft shoes, a coil of rope, addresses inked up both arms', k: 'worker', model: 'folk_brina', is: 'npc_captain', act: 'read',
    say: ['Seventh birch. Knock twice above the fungus. Get a signature.', 'One wife said at least her husband\'s rooted to the spot since he left.'] },
  // ---- Lanternrest: everybody else
  // Came up the stair while one lantern was out (f_evening, flag f_lantern_out). Nobody remarks on it, and it wants nothing. Not yet.
  new_neighbour: { name: 'The New Neighbour', job: 'Has always lived here', look: 'neat smiling man of no age in a good coat buttoned up the back, earth under all ten nails, stands with his face to the lanterns and never blinks', k: 'worker', model: 'folk_hale', act: 'wave',
    say: ['Hello, neighbour! I live here. I\'ve always lived here. Test me.', 'Had soup for supper. With my mouth. Just like you.', 'Beautiful lamps. Where do they stop?'] },
  effie_tranmer: { name: 'Effie Tranmer', job: 'Eight', look: 'girl of eight, serious, sleeves pulled down over her hands', k: 'kids', model: 'folk_pip', act: 'stand',
    say: ['My fingers are warm on the inside.', 'Her nose is cold. Is yours?'] },
  cuthbert_strand: { name: 'Cuthbert Strand', job: 'Retired', look: 'very long old man folded on to a very low stool, scarf, a parting combed with water and a groove of wind across it', k: 'old', model: 'folk_zebulon', act: 'sit',
    say: ['Always on time. I\'ll give the bastard that.', 'We fought over a girl once. She married the barrel maker.'] },
  winifred_ames: { name: 'Winifred Ames', job: 'Knits', look: 'tiny woman of seventy, four needles going, never looks down at them', k: 'old', model: 'folk_bramble', act: 'weave2',
    say: ['Size eight, are you? Just wondering.', 'He came into the world shouting orders.'] },
  noll_fairweather: { name: 'Noll Fairweather', job: 'Prey', look: 'wiry man of fifty-five in very short breeches, a cloth number pinned to his chest, bandaged knee, legs of a much younger man', k: 'worker', model: 'folk_finn', act: 'stamp',
    say: ['A hound bit me once. I bit back. We avoid each other now.', 'They remember my birthday every year. Lovely people to outrun.'] },
  dot_mault: { name: 'Dot Mault', job: 'Baker\'s wife', look: 'square woman of forty, arms folded over an apron as clean as paper, flour nowhere', k: 'worker', model: 'folk_bess', act: 'stand',
    say: ['Whole town\'s got opinions about my marriage. Ask them. Watch them squirm.', 'Ned once threw up in the flour. He charged extra for sourdough.'] },
  ephraim_tidy: { name: 'Ephraim Tidy', job: 'To be hanged at nine', look: 'spotless old man of eighty, clean collar, hat in his hand, a grandchild\'s drawing folded in the breast pocket', k: 'old', model: 'folk_perrin', act: 'stand',
    say: ['Due on the gallows at nine. Still waiting for a free rope.', 'Let another man go first once. Never got so much as a nod.', 'All this fuss over one sheep. Yes, I stole it.'] },
};

export const HALTS = {
  lantern_eaves: [{ who: 'new_neighbour', act: 'wave', when: { flag: ['f_lantern_out'] } }],      // one face too many
  black_wood: [{ who: 'hob_marrable', act: 'weave2', when: { not: ['f_evening'] } }, { who: 'crispin_penn', act: 'despair', when: { not: ['f_wrist'] } }, { who: 'nettie_cordwain', act: 'weave2', when: { not: ['f_string'] } }, { who: 'nettie_cordwain', act: 'sit', when: { done: ['f_under'] } }, { who: 'walt_underhay', act: 'listen', when: { done: ['f_voice'] } }],
  fungal_grotto: [{ who: 'nettie_cordwain', act: 'weave2', when: { done: ['f_string'], not: ['f_under'] } }, { who: 'ambrose_dunn', act: 'stand', when: { done: ['f_string'], not: ['f_under'] } }, { who: 'osbert_posset', act: 'stir2' }, { who: 'prudence_ott', act: 'argue' }, { who: 'constance_ott', act: 'sit', when: { not: ['f_connie_pulled'] } }],
  rootmaze: [{ who: 'tansy_marrable', act: 'talk', when: { done: ['f_shoes'] } }, { who: 'yorick_dobbin', act: 'stand', when: { done: ['f_house'] } }],
  labyrinth_green: [{ who: 'lionel_thrale', act: 'peer' }],
  witchlight_hollow: [{ who: 'hester_goodbody', act: 'sweep' }],
  moon_eater_hunt: [{ who: 'jasper_groat', act: 'count' }],
  gallows_oak: [{ who: 'ephraim_tidy', act: 'stand' }],
  moth_cathedral: [{ who: 'lucian_dray', act: 'peer2' }],
};

export const QUESTS = [
  // ================================================================================ the Black Wood: what can be done there today
  // A string runs through the wood, and at each end sits somebody who has been holding it to somebody else, every supper time, for seven years.  Leaves: a warm chest and a foolish smile.  A love story, and only one of the two knows that it is one.
  // Believed: a father and his daughter.  True: her father is dead, and she has known since the first evening that this is somebody else. He has not: he felt somebody hold on, and could think of only one reason. And truer: "I tied his end to a tree" is meant exactly as she says it (f_under).
  { id: 'f_string', name: 'At Both Ends', by: { thing: 'v_oss_rope', where: 'way', line: 'String runs between the trees. It tightens around your fingers.' }, at: 'black_wood',
    offer: ['For one breath it feels like someone holding your hand.', ['hero', 'Somebody\'s pulling back.']],
    yes: 'Trace the string', no: 'Let go',
    steps: [
      { do: 'follow', label: 'Trace the string through the trees', signs: [['v_oss_spool', 'A knot every thirty paces. A cord seller\'s measure.'], ['v_wood_low', 'Someone spliced a break with strands of hair.'], ['v_wood_tree_b', 'The final loop fits round a man\'s finger.']] },
      { do: 'stay', who: 'ambrose_dunn', where: 'far', sec: 17, label: 'Sit with Ambrose at the end of the line', lines: ['Do sit. Sorry, I haven\'t got another chair.', 'My daughter tugs the string at supper. I squeeze back.', 'Seven years, every evening. Who else would do that for me?'] },
      { do: 'slay', foe: 'v_wood_wolf', name: 'Chews the Line', rise: 'Ate a bell rope yesterday! I shit music!', fall: 'Tell that bloody goat she wins.', trait: 'runs', where: 'way', label: 'Kill the creature chewing the string' },
      { do: 'meet', who: 'nettie_cordwain', label: 'Find the person holding the other end', lines: [['nettie_cordwain', 'String? Thirty yards a penny. Rotten trade since folks stopped getting lost.'], ['nettie_cordwain', 'Easy with that one. It\'s my father\'s line.'], ['hero', 'Ambrose says you\'re his daughter.'], ['nettie_cordwain', 'Father died that first winter. I tied his end round a tree.'], ['nettie_cordwain', 'It pulled that evening. I kept pulling back. Never asked who.'], ['nettie_cordwain', 'His daughter? He\'s been courting me for seven years!']] } ],
    end: [['nettie_cordwain', 'Usually I let go after supper. Think I\'ll hang on tonight.'], ['it', 'The string tightens. Hand over hand, Ambrose draws closer.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Loop of String', slot: 'ring', text: 'Tie it round a finger. At supper it pulls tight. You have never asked who.' } },
    hour: 'Mornings. Shop\'s empty from six till noon.', who: 'nettie_cordwain', after: [['nettie_cordwain', 'Closing early. I\'ve got a gentleman coming to supper.']], book: 'Ambrose thought he was holding hands with his daughter. Nettie thought they were courting. Tonight they finally meet.' },

  // A string seller wants to take her man home, and he never arrives.  Leaves: one laughs, and then looks at Ambrose's coat again.  A farce with roots.
  // Believed: the Forest will not let him go, and there is a way out under it.  True: he is the tree she tied the string to. It felt somebody take hold, and wished to be polite. He did not know it himself.
  // The root comes up behind him while one walks (trail), and nobody says so: whoever turns round has seen it before he has.
  { id: 'f_under', name: 'Under the Last Tree', by: 'nettie_cordwain', at: 'fungal_grotto', need: { done: ['f_string'] },
    offer: ['I\'ve tried four times to walk Ambrose out of these woods.', 'Soon as we reach the road his loop slips empty.', ['ambrose_dunn', 'I swear I was holding on. Sorry, Nettie.'], 'If the trees won\'t let him through, try taking him under the roots.'],
    yes: 'Lead Ambrose underground', no: 'Stay above ground',
    steps: [
      { do: 'lead', who: 'ambrose_dunn', where: 'gate', to: 'end', trail: 't_root_mass', label: 'Escort Ambrose through the grotto', lines: { up: 'You first. I\'ll stay close this time.', on: ['Had a run-in with a woodpecker. I\'d rather not say where.', 'Cold, wet, smells of soil. Lovely down here.'], fear: 'Excuse me! You\'re standing on my... something!', out: ['I\'m stuck. Could you have a look at my boot?', ['it', 'A root grows from his heel and runs back up the tunnel.'], 'Oh dear. Is that mine? I\'d have warned you if I\'d known.'] } },
      { do: 'follow', label: 'Follow the root back ({n}/{of})', signs: [['t_root_mass', 'Something took a bite. Sap wells from the cut.'], ['t_root_mass', 'The root tiptoes round a pebble without moving it.'], ['t_root_mass', 'It joins an ash trunk. Nettie\'s string is still tied round it.']] },
      { do: 'meet', who: 'nettie_cordwain', where: 'gate', label: 'Tell Nettie where the root leads', lines: [['hero', 'Ambrose is the tree. Your ash.'], ['nettie_cordwain', 'I did pick a handsome one.'], ['nettie_cordwain', 'Looked steady, with good strong limbs.'], ['nettie_cordwain', 'Seven years. Never missed a supper. How many men can say that?']] } ],
    end: ['His first leaf! At his age!', 'He\'s gone quite shy about it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Ash Button', slot: 'amulet', text: 'He made it for her coat, out of something he had on him. It is in bud.' } },
    hour: 'Mornings, if you\'ll come here. My roots won\'t stretch that far.', who: 'ambrose_dunn', after: ['I water him every evening. He insists he\'s had plenty.', 'He holds the line when I measure. We\'ve never been so accurate.'], book: 'Ambrose grew from the ash Nettie tied her string to. She moved in beneath his branches.' },

  // A woman who will be dead by spring looks for somebody to hold a string to a tree when she is gone.  Leaves: one wants to put one's own name down.  The good end of the chain, and one has had the string in one's own hand at last. It costs her something: she had thought that she was the only one.
  // Believed: nobody but her has ever touched it.  True: since she lay ill at the frost, half the Black Wood has been doing it in turns, in secret, and quarrels over whose Monday it is. She is jealous first. Six evenings. Nobody remarks on the seventh, and neither may we.
  { id: 'f_wrist', name: 'Somebody for Suppers', by: 'nettie_cordwain', at: 'black_wood', need: { done: ['f_under', 'f_here', 'f_voice'] }, home: true,
    offer: ['The doctor says I won\'t see spring. He still owes me money.', 'Ambrose is an ash. He\'s got centuries left.', 'One evening he\'ll reach for the string and find nothing there.', 'Find someone to hold it at supper when I\'m gone. Gentle hands.'],
    yes: 'Find a supper companion', no: 'Ask again later',
    steps: [
      { do: 'follow', label: 'Look for company along the string', signs: [['v_wood_block', 'A broad backside has worn a hollow in the moss.'], ['v_wood_tree_a', 'Knife marks count the suppers since first frost. Several different blades.'], ['v_bracken', 'Goat tracks. A stripped fern. One badly chewed seat.']] },
      { do: 'listen', who: ['crispin_penn', 'walt_underhay'], where: 'far', label: 'Listen to the men by the line', lines: [['crispin_penn', 'Monday was your turn, Walt.'], ['walt_underhay', 'Only because the goat did Sunday.'], ['crispin_penn', 'She ate the knot! Poor man held hands with a goat till ten!'], ['walt_underhay', 'Keep your voice down. Nettie thinks she\'s the only one.']] },
      { do: 'hold', what: 'v_wood_seat', where: 'way', sec: 40, label: 'Guard the line through supper', lines: ['A gentle tug. Ambrose is ready for supper.', 'Teeth flash between the trees. Hold fast.', 'You answer with one soft pull. Ambrose lets go.'] } ],
    end: [['hero', 'They\'ve taken turns since first frost. Six nights a week.'], 'I was in bed a week. Thought he was just being patient.', 'Entertaining half the wood, was he? Dirty old sap!', 'Six evenings covered, you say? Good. He\'ll need one to rest.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Six Names on a Cuff', slot: 'gloves', text: 'Without fingers, so that you can feel the line. There is room on the cuff for a seventh.' } },
    hour: 'Supper time. Ambrose has company now.', after: ['Did you tie that double knot? He was up half the night.'], book: 'Nettie was afraid Ambrose would have nobody to hold his string. Turns out his neighbours have been sharing the job for months.' },

  // Every spring an old man sets a pair of shoes on a stump for the child who went in barefoot, a size up each time, and something takes them.  Leaves: a knot in the throat with a smile on it. A father measures his daughter with a piece of string.
  // Believed: something in there has been taking a dead child's shoes.  True: she has worn out every one of them, he has gone on guessing too small, and the thing that takes them is a very careful postman. One kills it. Nobody says a word about that until Tansy hopes that he is not ill (PEOPLE).
  { id: 'f_shoes', name: 'A Size Up', by: 'hob_marrable', at: 'black_wood', home: true,
    offer: ['My first try at shoes looked like a pair of dead moles.', 'Tansy went into the wood barefoot. I leave shoes here every spring.', 'Seventeen years guessing how much my girl\'s grown.', 'Something took this year\'s pair. Follow it. Find out if she wears them.'],
    yes: 'Track the missing shoes', no: 'Wait another spring',
    steps: [
      { do: 'slay', foe: 'v_wood_horned', name: 'He Who Takes the Shoes', rise: 'Excuse me. She\'s expecting these.', fall: 'On the doorstep... side by side, please.', trait: 'polite', where: 'way', label: 'Bring down the shoe thief', then: [['it', 'Two new shoes, tucked under his arm in clean leaves.'], ['hero', 'Damn it. He was delivering them.']] },
      { do: 'follow', label: 'Follow the trail of old shoes', signs: [['v_altar_shoes', 'His first pair of shoes. She\'s danced holes in both toes.'], ['v_wood_low', 'The next pair are patched with birch bark.'], ['v_wood_log', 'Another pair, thick with dried mud from the brook.'], ['v_wood_stair', 'Last year\'s shoes sit side by side on a step. Brand new.']], then: [['it', 'A length of string lies across them, knotted at both ends.']] } ],
    end: [['hero', 'Found this on her shoes. A measure, I think.'], 'Heel to toe? Here, let me see.', 'Can\'t be. She only came up to my elbow.', 'No, wait. Put it against my boot.', 'That\'s a nine. Same as her mother.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Dead Moles', slot: 'boots', text: 'He has only the one pattern. He let it out for you, and talked to it the whole time.' } },
    hour: 'First light. The goat wakes me anyway.', after: ['Size nine! You\'d think she\'d send word to a man.', 'That goat\'s nineteen now. Stubborn old thing\'s waiting for her too.'], book: 'Hob was still making shoes for a little girl. Tansy sent him the measure of a grown woman\'s foot.' },

  // A huntsman has sat still in his high seat for six winters, because something down there called him in his wife's voice.  Leaves: one sits quite still oneself.  A ghost story without a ghost. The terrible one.
  // Believed: he has outwitted the wood.  True: it was his wife. He had left his lantern at home. She went round the tree twice, and then something else came along, and has had her voice since.
  { id: 'f_voice', name: 'A Very Good Voice', by: { thing: 'v_wood_seat', where: 'side', line: 'High above, a hunter sits thick with moss and motions for silence.' }, at: 'black_wood',
    offer: [['walt_underhay', 'Eyes down. Can you see what\'s circling my tree?'], ['walt_underhay', 'Called my name in my wife\'s voice. That\'s how they get you.'], ['walt_underhay', 'Six winters I\'ve sat here. Never answered once.'], ['walt_underhay', 'Look round the trunk, will you? Tell me if it\'s safe.']],
    yes: 'Search below Walt\'s perch', no: 'Leave him in cover',
    steps: [
      { do: 'find', what: 'v_lantern', where: 'way', as: 'read', label: 'Search for the source of the voice', lines: ['A spent lantern. Someone scratched "Walt, you forgot this" underneath.'] },
      { do: 'slay', foe: 'v_wood_stalker', name: 'What Met Her on the Way', rise: 'Walt, love? Step closer. Let me see you.', fall: 'Walt... did you hear me?', trait: 'lamp', where: 'side', label: 'Kill the creature wearing her voice' },
      { do: 'choose', title: 'What do you tell Walt?', lines: [['walt_underhay', 'Safe to climb down?']], opts: [
        { name: 'Say the thing fooled nobody', line: 'Let him believe his wife stayed home.', usual: true, flag: 'f_walt_proud', say: [['walt_underhay', 'Knew it! She hates damp weather.'], ['walt_underhay', 'Wait till she hears how I outsmarted it.']] },
        { name: 'Show him the lantern', line: 'He\'ll know his wife\'s handwriting.', flag: 'f_walt_lamp', say: [['walt_underhay', 'That\'s ours. I left it on its hook the morning I...']], end: [['it', 'Walt reads her message twice. He lights the wick.']],
          pay: { gold: 1, xp: 1, thing: { name: 'A Finger at the Lips', slot: 'ring', text: 'It goes on the finger that you hold up. It is very quiet. So was he.' } }, hour: 'Any hour. Call and I\'ll answer.', book: 'Walt keeps his wife\'s lantern burning. These days, when someone calls his name, he answers.' } ] } ],
    end: [['walt_underhay', 'She\'s popped out. I\'ll keep the kettle warm.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Walt, You Forgot This', slot: 'offhand', text: 'It went out on the second time round the tree. It lights at once for whoever is called.' } },
    hour: 'Nights. Nobody sits still longer than me.', who: 'walt_underhay', after: [['walt_underhay', 'Did you hear her? No. Branch rubbing on the glass.']], book: 'Walt went home to tell his wife how he outwitted the wood. He keeps a fire going for her.' },


  // A clerk of forty-four can hear himself crying in the wood, where he was lost when he was six. He asks somebody to go in and tell the boy how it turns out.  Leaves: one would like to write that letter too.  A good end.
  // Believed: he was lost.  True: his father had left him there on purpose, and an hour later came running back. The clerk has always known it, and has said lost for thirty-eight years because it was easier on his father. The boy asks about that first, and then about what really interests him.  (The boy is a voice out of a hollow tree; there is no body in there.)
  { id: 'f_here', name: 'Wait Here', by: 'crispin_penn', at: 'black_wood', home: true,
    offer: ['Please tell me you hear that crying.', 'I got lost under that tree at six. Father fetched me by dark.', 'I\'m forty-four now. That\'s still me crying.', 'Would you read this letter to him? Tell him how we turn out.'],
    yes: 'Read to little Crispin', no: 'Come back later',
    steps: [
      { do: 'hold', what: 'v_wood_tree_c', where: 'side', sec: 35, label: 'Protect the hollow tree', lines: [['small_crispin', 'Did the big me send you?'], ['small_crispin', 'You\'re much louder than he is.'], ['small_crispin', 'It\'s quiet now. Will you sit down?']] },
      { do: 'letter', hand: 'neat', from: 'A letter from Crispin Penn to himself at six', text: 'Dear Master Penn, good news. You\'ll be home at twenty to seven. You\'ll get a dog, though sadly a different dog. You pass the clerk\'s exam on your second try. Joan, your wife, says hello over my shoulder. As for Father, he left us here on purpose. An hour later he came running back. We tell people we got lost. It makes things easier for him. Yours in haste, Crispin Penn, Timber Toll.',
        then: [['small_crispin', 'Did he forget where I was?'], ['hero', 'He knew. He ran all the way back for you.'], ['small_crispin', 'What\'s a timber toll do?'], ['hero', 'You get to count every tree in the wood.'], ['small_crispin', 'Every single one? Good!']] } ],
    end: ['I can hear the birds again.', 'Did he ask about my job? Counting trees can get pretty dull.', ['hero', 'He thought it was wonderful.'], 'Best get on with it, then. I\'ve a few thousand left.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Toffee', slot: 'amulet', text: 'Thirty-eight years in a hollow tree. It is still sticky. He wants you to have the half without the bite.' } },
    hour: 'Evenings. It\'s quiet enough to hear the birds these days.', after: ['Two thousand one hundred and six. I count aloud so he can follow.', 'I expected a question about the dog. Goes to show.'], book: 'I read a letter to the boy Crispin once was. He counts the trees aloud now, just in case the boy is listening.' },

  // ================================================================================ the Fungal Grotto: what can be done there today
  // Two sisters have quarrelled for sixty years, and since Friday one of them agrees.  Leaves: one laughs aloud at a gravestone.  A comedy about a death.
  // Believed: something has got into Constance and must come out.  True: it is all that still holds her up. She may be pleasant for years, or be herself for as long as a kettle takes.  Who disagrees about it: everybody who has ever sat beside a bed.
  { id: 'f_agree', name: 'My Sister Agrees', by: 'prudence_ott', at: 'fungal_grotto',
    offer: ['My sister Connie\'s agreed with everything I\'ve said since Friday.', ['constance_ott', 'Absolutely, Prudence.'], 'Sixty years of arguments. Today she agreed the moon was made of cheese.', 'Trace that thing in her ear. Find out what it\'s done to her.'],
    yes: 'Follow the thread', no: 'Let them get along',
    steps: [
      { do: 'follow', label: 'Follow the thread from Connie\'s ear', signs: [['p_hypha', 'A warm grey filament runs down the wall.'], ['p_funguslog', 'More fibres join it. Each trails from a smiling face.'], ['p_sporeheart', 'The threads pass through a doorway, trembling in unison.']] },
      { do: 'slay', foe: 'spore_midwife', name: 'Matron Yes', rise: 'Come along, dears. A nice loud YES!', fall: 'You said... no?', trait: 'choir', with: 'truffle_man:3', where: 'far', label: 'Defeat Matron Yes' },
      { do: 'choose', title: 'What should happen to Connie\'s thread?', lines: [['it', 'The fungus has replaced much of her brain. The thread keeps her alive.']], opts: [
        { name: 'Remove the thread', line: 'She\'ll have a few minutes as herself before she dies.', usual: true, flag: 'f_connie_pulled', say: [['it', 'At the gate, Constance stops smiling.'], ['constance_ott', 'Cheese? You stupid cow. And that hat makes you look like a boiled ham.']] },
        { name: 'Keep her alive', line: 'She\'ll be comfortable, and she\'ll never disagree again.', flag: 'f_connie_left', say: [['prudence_ott', 'Are you happy like this, Connie?'], ['constance_ott', 'Oh yes, darling. Very happy.'], ['prudence_ott', 'God, you couldn\'t tell me if you weren\'t.']], end: ['I say the most awful things to her now. Just to hear one little no.'], book: 'Prudence sits beside her sister. She wins every argument and misses every fight.' } ] } ],
    end: ['That\'s my girl. Right to the last breath.', 'I had "Cow" cut in the stone. Burnt the hat, too.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Flat No', slot: 'offhand', text: 'It was held up every morning for sixty years, at breakfast. Nothing ever got past it.' } },
    hour: 'Mornings. We used to fight over breakfast.', after: ['I still start the day by saying something ridiculous.', 'You walk like a wardrobe falling downstairs. Ah. That\'s better.'], book: 'Connie called her sister a cow one last time. Prudence had it carved on her grave and keeps the letters clean.' },

  // A kind cook makes a soup that tastes of the kitchen one grew up in, and asks for mushrooms.  Leaves: one stops eating. And then it is worse, because he is sorry for you.  A horror story told by a nice man. Closed to jokes.
  // Believed: he feeds people.  True: the brown caps grow only on the homesick, so he sits people down and asks them, kindly, about their mothers. Nothing will grow on the exile. The hero does to him the one thing that nobody ever did: asks him back. (Everybody who tastes it says: how did you know? So does he.)
  { id: 'f_soup', name: 'Whose Kitchen Is That', by: 'osbert_posset', at: 'fungal_grotto',
    offer: ['Pull up a chair, dear. The one with the cushion.', 'One spoonful of my soup and you\'re back in your mother\'s kitchen.', 'Everybody asks how I knew what to put in.', 'It\'s brown mushrooms. Fetch me some from the big fellows in the grotto.'],
    yes: 'Gather the mushrooms', no: 'Pass on the soup',
    steps: [
      { do: 'take', what: 'a brown mushroom', n: 5, of: ['truffle_man'], rate: .6, label: 'Collect brown mushrooms ({n}/{of})', then: [['it', 'They smell of ripe plums. You can almost hear someone singing.']] },
      { do: 'follow', label: 'Trace the mushroom beds', signs: [['v_sitter_a', 'A smiling man sits very still. Brown caps sprout from his neck.'], ['v_sitter_b', 'A label on the next chair reads "Plums. Mother. Blue door."'], ['v_sitter_c', 'Another reads "The sea. Ask him more about the sea."'], ['h_bench', 'The last chair is empty. A new cushion waits on the seat.']] },
      { do: 'stay', who: 'osbert_posset', where: 'gate', sec: 24, label: 'Sit for Osbert\'s questions', lines: [['osbert_posset', 'The caps only grow on homesick people. I help them remember.'], ['osbert_posset', 'Let\'s try you, dear. Was there a garden?'], ['hero', 'No garden.'], ['osbert_posset', 'Someone at a window, calling you in to eat?'], ['hero', 'Nobody ever called me in.'], ['osbert_posset', 'Oh, you poor thing. Nothing will grow on you. Off you go.']] } ],
    end: [['hero', 'Your turn, Osbert. Was there a garden?'], 'Pears on a warm stone wall. How did you know?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Blank Label', slot: 'amulet', text: 'He had one ready for you. He turned it over twice, looking for something to write.' } },
    hour: 'Noon. You\'ll find me right here in my chair.', after: ['A south wall. I could hear her singing through the kitchen window.', 'Do taste the soup, dear. Pears today.'], book: 'Osbert grew his mushrooms on homesick guests. I asked him about his own garden. The last chair is taken now.' },

  // ================================================================================ deeper in
  // The Forest is building a house again, and there is somebody in the stairs.  Leaves: one hears the word "in" differently for a week.  A tale about a child who was asked a question too large for her.
  // Believed: the Forest is cruel, and Tansy its prisoner.  True: it is obliging. It asked a girl of seven what people need, and she told it. She stays because nobody else can tell it no.  (Second of the Marrables. Asks for a house with nobody in it, now and then, in the lands' kits.)
  { id: 'f_house', name: 'A House With People in It', by: 'tansy_marrable', at: 'rootmaze', need: { done: ['f_shoes'] }, home: true,
    offer: ['The Forest is building another house. I think I stepped on a man.', 'Third stair up. I put my foot down. He farted.', 'Take the stairs apart in order or the whole place grows back.', 'I\'ll keep the wood talking. You get him out.'],
    yes: 'Free the man in the stairs', no: 'Stay clear of the house',
    steps: [
      { do: 'order', where: 'side', label: 'Dismantle the staircase in order', things: ['h_fence', 'v_wood_stair', 't_arch_door'], rhyme: ['tansy_marrable', 'Rail first. Then the step. Apologise to the door last.'], wrong: 'root_crawler:2' },
      { do: 'lead', who: 'yorick_dobbin', to: 'end', label: 'Escort Yorick out of the house', lines: { up: 'Am I allowed out? It seemed so pleased with my work.', on: ['My uncle got the chimney. Never smoked in his life.', 'Third step. People depended on me.'], fear: 'Watch the spine! I\'ve had enough feet on it!', out: 'Much obliged. Anybody out here need a step?' } } ],
    end: ['When I was seven the Forest asked what people needed.', 'I said a house with people in it.', 'Seventeen years explaining the difference between living in a house and being one.', ['hero', 'Hob\'s still making shoes for you, Tansy.'], 'Tell Dad they fit. Someone has to stay and teach the trees.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Third Step', slot: 'offhand', text: 'Worn hollow by other people. It creaks when somebody is coming, and it has not been wrong yet.' } },
    hour: 'Nights. That\'s when the Forest starts asking questions.', after: ['I once asked for a privy. That fellow still won\'t speak to me.', 'The shoes pinch. The wood offered to shorten my toes.'], book: 'Tansy stays to teach the Forest how to help. Its latest house has nobody in the walls. The front door opens into a tree.' },

  // A gardener has clipped his wife out of a hedge for seven years, and the nose is never right.  Leaves: one laughs, and holds one's own nose.  An artist's comedy with a prisoner in it, and the prisoner has shears.
  // Believed: he wants a likeness, and she is only box, and what bleeds is sap.  True: she is in there, and every spring she puts out a foot towards the gate, and he cuts it off and calls it tidying. She gets out, and she does not go straight home. His first line is also his last.
  // To be built: the hedge woman (stands for her now: a piece of hedge), and the gap.
  { id: 'f_nose', name: 'The Nose Is Not Right', by: 'lionel_thrale', at: 'labyrinth_green', home: true,
    offer: ['Be honest. Is my nose out of place?', 'Seven years shaping this hedge into my wife. The nose is always wrong.', 'She sits very still these days. Makes the work a pleasure.', 'Check the old clippings. I might\'ve had it right once.'],
    yes: 'Examine the clippings', no: 'Compliment the likeness',
    steps: [
      { do: 'find', what: 'h_thorn_bush', where: 'way', as: 'dig', n: 3, label: 'Inspect the clippings ({n}/{of})', lines: ['Last spring\'s trimmings. A bloody ear. The jar says "sap".', 'Another year\'s work. A left foot.', 'Seven left feet. Every one pointing towards the gate.'] },
      { do: 'hold', what: 't_wall_hedge', where: 'far', sec: 40, label: 'Defend the hedge from the gardeners', lines: ['A bare foot emerges, toes seeking the ground.', 'A second foot follows. This one\'s a right.', 'Daylight pours through a woman-shaped hole.'], then: [['it', 'She walks past the gate, straight to his shears.']] } ],
    end: ['Who\'s cut a bloody great hole in my hedge?', 'Wait. Stand there. She\'s in the gap. That\'s exactly her shape!', ['it', 'His wife wipes the shears. A red stain spreads across his shirt.'], 'Be honest. Is my nose out of place?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Sprig of Her', slot: 'ring', text: 'Box, from the left foot. Laid on a table, it turns until it points at the door.' } },
    hour: 'Late afternoon. Perfect light for studying the gap.', after: ['She\'s kept my shears. I have to trim the edges with my teeth.'], book: 'Lionel spent seven years clipping his wife into shape. She took one snip to fix his nose.' },

  // A boot is walking home without its owner, and has got stuck at a root.  Leaves: a grin, and then a smell of lavender.  A ghost story about housekeeping, and about whose light he followed.
  // Believed: somebody waits for the man.  True: she waits for the boot. It has better manners than he had. The other one knows where he really went that night.
  // THE LAIR it asks for: boot_tree, "The Boot Tree". A willow that walks in the boots of everybody who followed a light (four hundred, never two of a pair); huge, slow, in a round bog of footprints. Every heavy blow costs it a boot, and the boot goes on kicking by itself. The found boot kicks along on your side. Until it stands (src/data/lairs.js, and a line in PLACES), nobody is offered this.
  { id: 'f_boot', name: 'One Left Boot', by: { thing: 'v_barr_boots', where: 'way', line: 'A left boot marches furiously on the spot. No leg required.' }, at: 'witchlight_hollow',
    offer: ['It\'s worn a groove in the root blocking its path.', 'The lining reads "R. Goodbody. If found, spare yourself the trouble."', 'The heel taps impatiently.'],
    yes: 'Help the boot over', no: 'Leave it marching',
    steps: [
      { do: 'lair', lair: 'boot_tree', label: 'Defeat the Boot Tree in its lair', on: [['it', 'The boot charges a willow and kicks it square in the trunk.']], then: [['it', 'Four hundred boots fall. Rufus\'s right one lands heavily. Still occupied.']] },
      { do: 'give', who: 'hester_goodbody', what: 'a pair of boots', label: 'Bring both boots to Hester', lines: [['hester_goodbody', 'Off my nice clean step with those!'], ['hester_goodbody', 'Oh, the left one. He comes home every night. Wipes his feet.'], ['hester_goodbody', 'Better manners than Rufus ever had.'], ['hero', 'Found his mate.'], ['it', 'She sniffs the other boot.'], ['hester_goodbody', 'Lavender? Rufus swore he went fishing. I know who grows lavender.'], ['hester_goodbody', 'Is any of him still in there?'], ['hero', 'Ankle down.']] } ],
    end: [['hester_goodbody', 'That cheating bastard can sleep outside.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Rufus Goodbody, Right', slot: 'boots', text: 'It has been on better feet since. It still slows down outside a house that smells of lavender.' } },
    hour: 'Evenings. I have to let one boot in and keep the other out.', who: 'hester_goodbody', after: [['hester_goodbody', 'Sometimes I catch Left slipping out to sit with Right.']], book: 'Rufus\'s left boot sleeps indoors. His right smells of another woman\'s lavender and sleeps on the step.' },

  // ================================================================================ Lanternrest
  // A woman who buys teeth is sent her husband's, one at a time, and thinks that somebody is taking him to pieces.  Leaves: one puts one's tongue against one's own.  A love story in thirty-two parts, one of which has been eaten.
  // Believed: a cruelty.  True: the Forest does not let him out, he never learned to write, and she always liked his teeth. It is the only post he has. Whether he sends the last one, the hero is asked.
  { id: 'f_teeth', name: 'Thirty-Two', by: 'sibyl_brack', at: 'lantern_eaves',
    offer: ['I buy teeth. Four a molar. Hands off that tray. That\'s my husband.', 'Hunters bring two a year from the wood. Our anniversary and my birthday.', 'Thirty so far. Yesterday was my birthday. No delivery.', 'Someone\'s pulling my Jonas apart. Find the bastard doing it!'],
    yes: 'Track the missing hunter', no: 'Leave the shop',
    steps: [
      { do: 'slay', foe: 'v_wood_listener', at: ['black_wood'], name: 'Old Gob', size: 1.5, with: 'v_wood_wolf:4', trait: 'grows', where: 'way', label: 'Kill Old Gob and search for the hunter', rise: 'Swallowed hunter, horse and hat! Who\'s for pudding?', fall: 'Should\'ve chewed the spurs...', then: [['it', 'Inside the beast, a hunter\'s glove. Inside the glove, one carefully wrapped tooth.']] },
      { do: 'meet', who: 'jonas_brack', at: ['black_wood'], where: 'side', label: 'Find Jonas in the wood', lines: [['jonas_brack', 'Never learnt to write. She fell for my smile, though.'], ['jonas_brack', 'Pulled them myself. Tied one to a stag. Hell of a ride.'], ['jonas_brack', 'The trees won\'t let me out. Teeth get through just fine.']] },
      { do: 'choose', at: ['black_wood'], title: 'What about his last tooth?', lines: [['jonas_brack', 'One left. Think she\'d want it?']], opts: [
        { name: 'Keep it for smiling', line: 'Save one piece of the smile she loves.', usual: true, say: [['it', 'He tries a grin. One bright tooth does all the work.']] },
        { name: 'Send the last one', line: 'He\'ll have to live on soup. She\'ll have every letter.', flag: 'f_all_of_him',
          steps: [{ do: 'give', who: 'sibyl_brack', at: 'lantern_eaves', what: 'the last two', label: 'Give Sibyl the last two teeth', lines: [['hero', 'Jonas pulls them himself. Love letters, he says.'], ['sibyl_brack', 'Thirty-one, thirty-two. He\'s given me his whole smile.']] }],
          book: 'Sibyl arranged all thirty-two teeth in order. At closing time she lets them kiss her goodnight.' } ] },
      { do: 'give', who: 'sibyl_brack', at: 'lantern_eaves', what: 'the thirty-first', label: 'Deliver tooth thirty-one', lines: [['sibyl_brack', 'Lower right. That\'s thirty-one.'], ['hero', 'Jonas pulls his own teeth. It\'s how he writes to you.'], ['sibyl_brack', 'My husband. Sending love letters. That daft, lovely man.']] } ],
    end: [['it', 'She turns away. A sharp crack. Something goes into a folded leaf.'], 'My upper left. Take it to him. He\'ll understand.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Pliers', slot: 'amulet', text: 'He used them twice a year. He has sent them up to her, so that she need not worry.' } },
    hour: 'Any evening except our anniversary.', after: ['I\'ve thirty-one left myself. Hear that whistle when I say Jonas?'], book: 'Jonas sends teeth because he can\'t write. Sibyl sent a letter back. He holds it to the light to read it.' },

  // Somebody has hung two small mittens on a branch, very low, and one does the decent thing and brings them back.  Leaves: ashamed for a moment, and then glad.  A tale about good people and small skins. Closed to jokes.
  // Believed: a child has lost her mittens.  True: she gives them back, every year, to the doe they were made out of. Her father, who would do anything for those hands, makes new ones, and it only takes a small skin.
  // The doe is beast_doe: she comes to the edge of the light in the last step, stands, and goes on to the next pair. It is her picture, not ours; let it take its time.
  { id: 'f_mittens', name: 'A Pair of Small Mittens', by: { thing: 'v_wood_sapling', where: 'side', line: 'Small mittens hang together on the lowest branch.' }, at: 'lantern_eaves',
    offer: ['Soft fawnskin, still spotted. Someone took care with the seams.', 'Tiny tracks have worn a path here.'],
    yes: 'Find the mitten maker', no: 'Leave them on the branch',
    steps: [
      { do: 'give', who: 'ivor_tranmer', what: 'a pair of mittens', label: 'Show the mittens to Ivor Tranmer', lines: ['Effie\'s. She loses a pair every winter.', 'I sew another. One little hide is plenty.', 'You should see how blue her hands get in this cold.'] },
      { do: 'find', what: 'v_wood_sapling', as: 'lay', label: 'Return the mittens to their branch', on: [['effie_tranmer', 'I put those there on purpose. Can we put them back?']], lines: [['effie_tranmer', 'A bit lower, please. So she can reach.']] },
      { do: 'stay', who: 'effie_tranmer', sec: 20, label: 'Wait quietly beside Effie', lines: [['it', 'A doe steps into the lamplight.'], ['it', 'She sniffs one mitten, then the other. Her nose lingers on the spots.'], ['effie_tranmer', 'She visits all five pairs. Every night.'], ['ivor_tranmer', 'Effie, how long have you been giving them back?'], ['effie_tranmer', 'Ever since I could reach the branch.']] },
      { do: 'choose', title: 'Ivor looks down at Effie\'s bare hands', lines: [['ivor_tranmer', 'What am I supposed to do when her fingers go blue?']], opts: [
        { name: 'Wait for Ivor to decide', line: 'Give him a moment to watch the doe.', usual: true },
        { name: 'Offer your gloves', line: 'They\'re much too big, but they\'ll keep her warm tonight.', pawn: 'gloves', say: [['effie_tranmer', 'Look, Dad. Both hands fit in one!']], end: [['ivor_tranmer', 'You\'ll get them back soon. Someone\'s teaching me to knit.']],
          pay: { gold: 1, xp: 1, thing: { name: 'His First Thumb', slot: 'amulet', text: 'It was to be a mitten. He has got as far as the thumb, and it would fit a horse. You may keep it until he can do the rest.' } } } ] } ],
    end: [['ivor_tranmer', 'I think there\'s wool in the loft. Come on, love.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Wool, and It Itches', slot: 'gloves', text: 'Grey, and too big. He has never made anything so badly in his life, or started again so often.' } },
    hour: 'Cold evenings. I\'ll be out here anyway.', who: 'ivor_tranmer', after: [['ivor_tranmer', 'That\'s meant to be the thumb. Effie likes it.']], book: 'Ivor now knits mittens with enormous thumbs. Effie has kept every pair.' },

  // An arrow that missed him forty years ago comes through the town every evening at six, and the man it was meant for can no longer duck.  Leaves: a laugh, and then one thinks of somebody one ought to write to.  A comedy about the post.
  // Believed: his rival shot at him over a girl.  True: Harry Yarrow never missed anything in his life. It was a letter, and for forty years Cuthbert has been under the table whenever it came. (Five lines in the offer. The first is one word.)
  // He has a perfectly good reason why not Thursday; the story editor gave it to him by name.
  { id: 'f_six', name: 'Duck at Six', by: 'cuthbert_strand', at: 'lantern_eaves',
    offer: ['DUCK!', 'Every evening at six. That arrow\'s had two hats and a duck.', 'Harry Yarrow shot at me over a girl forty years ago. Missed.', 'The wood keeps sending it back. My knees can\'t take another evening.', 'Find out how to stop it before six, will you?'],
    yes: 'Track the arrow', no: 'Take cover elsewhere',
    steps: [
      { do: 'follow', label: 'Trace the arrow\'s path ({n}/{of})', signs: [['h_signpost', 'A deep groove across the weathercock. It points permanently east.'], ['h_fence', 'Every shirt on the line has a hole at the same height.'], ['h_lamp_post', 'A stuffed duck with a pierced tail. Suspended suspiciously low.']] },
      { do: 'meet', who: 'idony_yarrow', label: 'Ask Idony Yarrow about the shot', lines: ['Father missed? With one of his own arrows?', 'He could shave the arse of a wasp in flight.'] },
      { do: 'choose', title: 'Here it comes again', lines: [['hero', 'Sit up, Cuthbert.'], ['cuthbert_strand', 'Easy for you to say. You\'ve got young knees.'], ['it', 'A whistle down the street. Straight at Cuthbert\'s head.']], opts: [
        { name: 'Hold your nerve', line: 'Trust Harry\'s aim. He never missed.', usual: true, say: [['it', 'It clears his head by inches. A roll of paper flaps round the shaft.']] },
        { name: 'Dive for cover', line: 'Two hats and a duck make a strong case for ducking.', pawn: 'helm', say: [['cuthbert_strand', 'Ha! You ducked! I didn\'t! Couldn\'t get off the bench!'], ['it', 'The arrow parts the air where your head was. A note flutters down.']],
          pay: { gold: 1, xp: 1, thing: { name: 'The Eye of the Duck', slot: 'ring', text: 'Glass. It saw that arrow coming every evening for years, and could do nothing about it.' } } } ] },
      { do: 'letter', hand: 'old', from: 'Forty years in flight', label: 'Read Harry\'s note', text: 'Cuthbert, I\'m sorry about the girl. She thinks we\'re both idiots. Come to supper on Thursday and we\'ll drink to her good judgement. Harry.' } ],
    end: ['Forty years under a table dodging a dinner invitation.', 'Hang on. Which Thursday?'],
    pay: { gold: 1, xp: 1, thing: { name: 'By the Width of a Hand', slot: 'helm', text: 'It sits a little high. There is a groove along the top, and only wind has ever touched it.' } },
    hour: 'Six sharp. Not Thursdays. That\'s supper with Harry.', after: ['Took a pie to Harry\'s grave. He let me eat his half.'], book: 'Every Thursday Cuthbert takes a pie to Harry\'s grave and apologises for arriving forty years late.' },

  // A letter has come back out of the wood where everybody is always in, and the woman who carries them wants to know how that is done.  Leaves: one is asked one's own name, and hears how quiet it is.  A strange one, and it opens something.
  // Believed: the man is dead, or taken.  True: he has got out, the first in seventeen years: he cut his name into a tree and left it there, and the Forest keeps that. It is why it does not keep the hero either; Bridie sees it, and says it as if it were about the post.
  // Begins here and is remembered in the Fen: f_nameless (top of this file).
  { id: 'f_gone', name: 'Gone Away', by: 'bridie_quick', at: 'lantern_eaves', flag: 'f_nameless',
    offer: ['Look what came back in my postbag! An undelivered letter!', 'In seventeen years nobody\'s ever moved out of this wood.', 'I\'ve delivered to the same bloody trees without a single tip.', 'Now someone marked this "GONE AWAY". Find out how he got free.'],
    yes: 'Read the address', no: 'Return it unopened',
    steps: [
      { do: 'letter', hand: 'neat', from: 'Corin Vetch, third oak, second face from the left', text: 'Dear Corin, Mother says what a blessing it is to know exactly where you are. Every evening we take turns saying so at supper. Aunt Fay has even marked your spot on the map. Please don\'t move, dear. The pin would leave such an ugly hole. All our love from home.' },
      { do: 'slay', foe: 'v_wood_stalker', at: ['black_wood'], where: 'side', name: 'Corin Vetch, Third Oak', rise: 'I\'M HOME! I\'M ALWAYS BLOODY HOME! WIPE YOUR FEET!', fall: 'Second face from the left...', trait: 'tether', label: 'Defeat the thing answering to Corin', then: [['it', 'Only bark underneath. The name Corin Vetch is carved deep in the trunk.']] },
      { do: 'meet', who: 'nameless_man', at: ['black_wood'], where: 'end', label: 'Find the man who carved his name', lines: [['nameless_man', 'A stranger! I have no idea who you are. Wonderful, isn\'t it?'], ['nameless_man', 'I left my name carved in that tree. The Forest kept it. I walked away.'], ['it', 'You hide the address on the envelope.']] },
      { do: 'give', who: 'bridie_quick', at: 'lantern_eaves', what: 'the letter', label: 'Tell Bridie how he escaped', lines: [['bridie_quick', 'Give the wood your name and it lets the rest of you walk out.'], ['bridie_quick', 'You leave here every day. What do they call you?'], ['it', 'You reach for a name. Nothing comes.']] } ],
    end: ['I\'ll mark you "unknown". Might be wise to leave it that way.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Somebody Else\'s Coat', slot: 'shoulders', text: 'There was a name in the collar. It has been picked out, stitch by stitch, by somebody in no hurry.' } },
    hour: 'Before the morning post. I walk the whole round after that.', after: ['Fourth oak\'s got wasps in his mouth. Still manages a thank you.', 'If you remember your name, don\'t tell me. I know too many addresses.'], book: 'A man traded his name for a way out. Bridie\'s keeping his letters in case the Forest learns where he\'s gone.' },

  // The mother of Black Tom asks whoever is going to kill him to take him a pair of socks.  Leaves: silence. The shortest one in the book, and the worst. Closed to jokes.
  // Believed: she does not know what her son is.  True: she knows exactly. So does he: he never wore a pair, he was keeping them for best; and on the day that somebody comes for his head he puts them on. (She knits for all of them. That is the brown pair.)
  { id: 'f_socks', name: 'Socks for Thomas', by: 'winifred_ames', at: 'lantern_eaves', home: true,
    offer: ['Should I send grey or brown? My Thomas likes grey.', 'They call him Black Tom at the stockade. Runs the whole murderous lot.', 'I know what he does. I also know he gets cold feet.', 'If you\'re going there to kill him, take these socks.'],
    yes: 'Take Tom the grey socks', no: 'Leave them with Winifred',
    steps: [
      { do: 'find', what: 'v_barr_bunks', at: 'bandit_stockade', where: 'side', as: 'lay', label: 'Leave the socks in Tom\'s bunk', lines: ['Nine pairs lie folded beneath his pillow. All unworn.'] },
      { do: 'kill', n: 7, at: 'bandit_stockade', label: 'Kill Tom\'s bandits ({n}/{of})', then: [['it', 'A bandit wears her brown socks. You can tell beneath the blood.']] },
      { do: 'guardian', at: 'bandit_stockade', label: 'Defeat Black Tom', then: [['it', 'Grey wool peeks out beneath his robes. He wore the new pair.']] } ],
    end: ['Just tell me one thing. Did the socks fit?', ['hero', 'He put them on today.'], 'Always said he was saving the good ones for best.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Keep for Best', slot: 'boots', text: 'Grey wool. She had them on the needles before you were back, and did not ask the size.' } },
    hour: 'Nights. I\'ll knit till the light comes back.', after: ['I keep casting on another pair. I know he\'s gone.'], book: 'Black Tom finally wore the good socks. Winifred asks strangers their size, still listening for her son\'s answer.' },

  // A man who has been hunted for fourteen seasons and never caught wants one friend at the finish of his last run.  Leaves: one is happy for him and cannot look at him.  A comedy of manners about pity, with one real braggart in it.
  // Believed: he is that good.  True: he is the last who will run for them, and without him they are only some dead people in a room, so for years they have ridden slower. One hears it, stands beside him while they wait for him to get his breath, and may not strike. He asks whether it was close, and one can say what is true; then he does for them what they did for him.
  { id: 'f_prey', name: 'Never Once Caught', by: 'noll_fairweather', at: 'lantern_eaves',
    offer: ['Feel that calf. Fourteen seasons as prey and the Court\'s never caught me.', 'Good steady work, being hunted. Dinner afterwards.', 'Last run today. My knee\'s packing in.', 'Would you come? I\'d like one person at the finish cheering for me.'],
    yes: 'Cheer Noll at the finish', no: 'Decline the invitation',
    steps: [
      { do: 'listen', who: ['lady_scent', 'ivo_velvet'], at: 'antler_court', where: 'way', label: 'Listen behind the riders', lines: [['ivo_velvet', 'He\'s lost a yard since spring.'], ['lady_scent', 'Give him two, then. Slow the horses.'], ['ivo_velvet', 'And when he can\'t run at all?'], ['lady_scent', 'Then we\'re a room full of dead people with no reason to dress.']] },
      { do: 'hold', who: 'noll_fairweather', at: 'antler_court', where: 'way', sec: 26, spare: true, label: 'Stand with Noll. Don\'t attack the riders', lines: ['Lost them! Just catching my breath. Don\'t give me away.', 'Shh. Haven\'t the faintest idea where I am.', ['it', 'The riders surround him. They study the ceiling while he catches his breath.']] },
      { do: 'lead', who: 'noll_fairweather', at: 'antler_court', where: 'way', to: 'end', ahead: true, label: 'Escort Noll across the finish', lines: { up: 'Keep up, slowcoach!', on: ['Got an arrow in my arse six years back. Still whistles downhill.', 'Hear that horn? That\'s a viscount eating dust.'], fear: 'Wrong hounds! Those ones actually bite!', out: 'Fourteen seasons undefeated. You saw that, didn\'t you?' } },
      { do: 'choose', at: 'antler_court', title: 'How close was the chase?', lines: ['Tell me straight. Were they close?'], opts: [
        { name: 'Right on your heels', line: 'Let him retire undefeated.', usual: true },
        { name: 'They slowed down for you', line: 'Tell him why the Court needs him to keep running.', flag: 'f_prey_told', say: [['it', 'Noll studies his legs. Gives the bad knee a rub.']], end: ['Better give them another season. Poor sods have nobody else.'], hour: 'Early. I\'d better keep up appearances.', book: 'Noll knows the riders slow down for him. Every season he gives them a good chase and a convincing scream.' } ] } ],
    end: ['Knew I heard one breathing down my neck.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Fourteen Seasons', slot: 'legs', text: 'Never once caught. The seat has been mended, at night, by somebody with very good manners.' } },
    hour: 'First thing. I still wake in time for the hunt.', after: ['They\'re after a new runner. How are those knees of yours?'], book: 'Noll retired unbeaten. The riders sit by an open window listening for the sound of his feet.' },

  // The light at Lanternrest failed for one breath on Monday, and since then the baker can bake.  Leaves: one is for the one while one reads, and for the other an hour later.  A comedy of a marriage, and then the bill.  (First of the dark: here one learns what one breath costs. The rule of the town, from the side of somebody it did not protect.)
  // Believed: something has eaten the husband.  True: it has changed them, one for one, and is keeping count. The new one is kind. He saw bread once, from below.  Who is right: two readers, two answers; and Ned himself asks only whether he is good to her.
  { id: 'f_bread', name: 'The Bread Has Been Good', by: 'dot_mault', at: 'lantern_eaves',
    offer: ['Try that crust. Best bread in town. Something\'s terribly wrong.', 'My husband Ned couldn\'t bake. Fell in the dough once. Improved it.', 'On Monday a lantern went out. Now he whistles and makes perfect bread.', 'Somebody swapped my husband. Bring back the useless swine. He\'s mine.'],
    yes: 'Look for the real Ned', no: 'Leave Dot to her bread',
    steps: [
      { do: 'carry', what: 'v_lantern', name: 'the lowest lantern', rule: 'lit', at: ['black_wood'], where: 'gate', to: 'end', label: 'Carry the lit lantern through the wood', lines: { up: 'The lantern clings to its hook like a frightened hand.', hurt: 'The wick dies. Something shuffles closer.', out: 'A man shields his eyes at the edge of the light.' } },
      { do: 'meet', who: 'ned_mault', at: ['black_wood'], where: 'end', label: 'Question the baker below', lines: ['That Dot\'s lamp? Point it somewhere else. My head\'s splitting.', 'Been sober since Monday. Can\'t even get a drink down here.', 'They swap us one for one. I go up, the other Ned comes down.', 'Is he kind to her?'] },
      { do: 'choose', at: 'lantern_eaves', title: 'Which Ned belongs in the bakery?', lines: [['other_ned', 'Hang the lamp by the door, please. The dough\'s coming along nicely.'], ['other_ned', 'Somebody needs to be up at four.']], opts: [
        { name: 'Return Dot\'s husband', line: 'The whistling baker has already untied his apron.', usual: true, flag: 'f_ned_up', say: [['ned_mault', 'Dot? Anything to eat?'], ['dot_mault', 'Plenty of bread. Enjoy it while it lasts.']] },
        { name: 'Keep the other baker', line: 'Dot keeps a considerate baker. Her husband stays below, sober and alone.', flag: 'f_ned_down', say: [['other_ned', 'Rye or white this morning, Dot?'], ['dot_mault', 'Hear that? He asked me what I\'d like.']], end: ['Every morning at four he whistles. I lie upstairs listening.'], hour: 'Four in the morning. He\'s up and I\'m wide awake.', book: 'Dot leaves bottles on the bottom step for the husband she lost. By morning they\'re empty and washed.' } ] },
      { do: 'wait', places: 1, label: 'Finish one area while the dough rises' } ],
    end: ['Burnt every loaf. I still had two slices.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Monday\'s Rye', slot: 'offhand', text: 'Baked by somebody who had only ever heard about bread. It will stop an axe.' } },
    hour: 'Four in the morning. One of us has to start the ovens.', after: ['You want two slices? You\'re sure about that?'], book: 'The real Ned is back. Dot eats two slices of burnt bread every morning without a word.' },

  // One has to tell the bees when their master dies, and for four years his widow has not found the moment.  Leaves: very quiet.  A custom, and what it is for. Closed to jokes.
  // Believed: it is the bees who do not know.  True: she has never heard anybody say it. One says it oneself, hive by hive, and how one says it is up to whoever says it.
  { id: 'f_bees', name: 'Nobody Has Told the Bees', by: 'marjoram_bright', at: 'lantern_eaves',
    offer: ['Careful by the hives. They still think he\'s just stepped out.', 'When a beekeeper dies you tell his bees, else they\'ll leave.', 'My husband\'s been gone four years. I can\'t get the words out.', 'Would you tell them for me?'],
    yes: 'Break the news to the bees', no: 'Let Marjoram do it',
    steps: [
      { do: 'order', label: 'Prepare the hives in the proper order', things: ['l_gaolers_key', 'p_apiary', 'h_armour_stand'], rhyme: ['marjoram_bright', 'Pick up his key. Tap the old hive. Take his hat from the stand.'] },
      { do: 'find', what: 'p_apiary', n: 3, where: 'side', as: 'touch', label: 'Tell each hive ({n}/{of})', lines: [['hero', 'Your keeper has died.'], ['marjoram_bright', 'Louder, please. I want to be sure the ones at the back hear.'], ['hero', 'Your master is gone. He died four years ago.']], then: [['it', 'All three hives go silent together.'], ['marjoram_bright', 'Oh. So that\'s how it sounds.']] },
      { do: 'choose', title: 'Marjoram hasn\'t moved', opts: [
        { name: 'Tell her gently', line: 'Say the words she\'s been waiting to hear.', usual: true, say: [['hero', 'He won\'t be coming home, Marjoram.'], ['marjoram_bright', 'I know. I do know.']] },
        { name: 'Hand her his hat', line: 'Let her hold something of his.', say: [['marjoram_bright', 'Still smells like him. Woodsmoke and lime blossom.']] } ] } ],
    end: ['Listen. They\'re working again. I think I\'ll sit here a little longer.'],
    pay: { gold: 1, xp: 1, thing: { name: 'His Hat, Off the Nail', slot: 'helm', text: 'Straw, with a bee in the band. It was in the way, she says. It has been in the way for four years.' } },
    hour: 'When the sun warms the hives. I\'ll be up with them.', after: ['Half a pound of honey? There\'s a little salt in it this year.'], book: 'The bees stayed. Four years after her husband\'s death, Marjoram finally heard someone say it aloud.' },

  // An old man who has never been clean wants one lantern put out, so that his daughter can come close enough to say good evening.  Leaves: whichever one takes, one wishes one had taken the other.  Third of the Marrables, third of the dark. The rule of the town, from the side of somebody it shuts out.
  // Believed: it is one lantern.  True: one breath has already cost them a baker (f_bread), and this will be longer. In the dark she tells him the truth about the shoes; in the light she says that they fit. The price is said before one is asked to pay it, and whoever puts it out hears who has come back in the wright's place.
  // Many lines, because two evenings are written; whoever plays it hears seventeen or eighteen.
  { id: 'f_evening', name: 'One Lantern Less', by: 'hob_marrable', at: 'lantern_eaves', need: { done: ['f_house', 'f_bread'] },
    offer: ['Washed the soot off. Reckon she\'ll recognise me?', 'See the shoes where the light ends? That\'s Tansy.', 'The trees won\'t let her cross into the light.', 'Could we put one lantern out? Just long enough to hold her hand?'],
    yes: 'Ask the lantern wright', no: 'Keep the lights burning',
    steps: [
      { do: 'listen', who: ['thessaly_glim', 'hob_marrable'], label: 'Listen to Hob and Thessaly', lines: [['thessaly_glim', 'You know better than to ask me to put one out.'], ['hob_marrable', 'Wouldn\'t dream of asking.'], ['thessaly_glim', 'One blink of dark cost us a baker. Someone always pays.'], ['thessaly_glim', 'I\'m going to take a good long look at the moon now.'], ['hob_marrable', 'There isn\'t a moon tonight.'], ['thessaly_glim', 'Then I may be quite a while.']] },
      { do: 'choose', title: 'Put out the lantern for Hob?', lines: [['it', 'The lamp hums just within reach.']], opts: [
        { name: 'Snuff the wick', line: 'Father and daughter can meet. Someone in town may be taken in exchange.', flag: 'f_lantern_out', say: [['hob_marrable', 'Evening, Tansy. Give us your hand.'], ['tansy_marrable', 'Hello, Dad. I have to tell you. These shoes pinch.']],
          steps: [{ do: 'hold', what: 'v_lantern', sec: 24, quiet: true, label: 'Wait beside the unlit lamp', lines: ['Without the light the forest seems impossibly close.', 'Something climbs the stairs. It\'s taking its time.', 'The wick catches. Tansy\'s shoes sit waiting for repairs.'], then: [['it', 'Thessaly returns whistling the baker\'s tune. She never whistled before.']] }],
          end: ['Half a thumb more across the toes. I can give her that.'], hour: 'Dusk. I can finally sleep through the night.', book: 'Hob and Tansy met in the dark. Her shoes need adjusting and the lantern wright has learnt to whistle.' },
        { name: 'Leave the lamp lit', line: 'They can talk across the light without risking another exchange.', usual: true, flag: 'f_lantern_lit',
          steps: [{ do: 'stay', who: 'hob_marrable', sec: 16, label: 'Stay with Hob at the rail', lines: [['hob_marrable', 'Evening, Tansy love.'], ['tansy_marrable', 'Hello, Dad. You\'ve had a wash!'], ['hob_marrable', 'How are the shoes? Any better this year?'], ['tansy_marrable', 'They\'re perfect, Dad.']] }, { do: 'wait', places: 1, label: 'Finish one area while they talk' }] } ] } ],
    end: ['We stayed there till dawn. Had seventeen years to catch up on.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Clean Shirt', slot: 'chest', text: 'He bought it for that evening. The pins from the shop are still in it.' } },
    hour: 'Dusk. I\'ll be at the rail by then.', who: 'thessaly_glim', after: ['Washed again today. Even the brook thinks I\'m overdoing it.'], book: 'The lantern stayed lit. Every evening Hob goes to the rail and tells Tansy about his day.' },
];
