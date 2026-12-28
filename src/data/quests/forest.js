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
    say: ['String. For finding your way back. It used to be a trade.', 'Father always said: never be without an end.', 'I could do you a yard. Nobody has ever regretted a yard.'] },
  ambrose_dunn: { name: 'Ambrose Dunn', job: 'At the other end', look: 'tall thin man of no age, long grey coat buttoned wrong, moss on the collar, boots that seem to have been sewn to the ground; a string round one finger', k: 'old', model: 'folk_perrin', act: 'stand',
    say: ['Sorry. Were you standing there?', 'I do like it when it rains. I could not tell you why.', 'Something has nested in my collar. I have been asked to be godfather.'] },
  hob_marrable: { name: 'Hob Marrable', job: 'Charcoal burner', look: 'old man, soot to the elbows, goatskin, bareheaded; a half-made shoe in his lap and an awl behind his ear', k: 'worker', model: 'folk_tobin', act: 'weave2',
    say: ['The goat is well. Everybody asks.', 'She bit the priest. The goat. He was only blessing her.'] },
  tansy_marrable: { name: 'Tansy Marrable', job: 'Tells it no', look: 'woman of twenty-four with a very straight look, hair cut with a knife, a dress of many good cloths that people had on when they came in; new shoes; twigs hold her left hand as a child does', k: 'worker', model: 'folk_rowena', act: 'talk',
    say: ['It means well. It has never met a window.', 'I always know where everybody is. It tells me, whether I like or not.', 'Somebody else brought the shoes this year. I hope he is not ill.'] },
  yorick_dobbin: { name: 'Yorick Dobbin', job: 'Was a stair', look: 'heavy mild man of forty, stooped flat across the shoulders, two worn hollows in the back of his jacket the size of feet', k: 'worker', model: 'folk_ulf', act: 'stand',
    say: ['People tread more softly, once they know that it is somebody.', 'I stand where I am put. It has been a help to me in life.'] },
  walt_underhay: { name: 'Walt Underhay', job: 'Huntsman', look: 'lean man of fifty in green, moss up to both knees, one forefinger always half raised', k: 'guard', model: 'folk_ferris', act: 'listen',
    say: ['I am a good listener. It is not always a good thing.', 'I had moss. I miss the moss.'] },
  crispin_penn: { name: 'Crispin Penn', job: 'Timber toll', look: 'stout clean clerk of forty-four, ink on his cuffs, a chain of numbered tin tags over the shoulder, two fingers in his ears', k: 'merchant', model: 'folk_tomas', act: 'despair',
    say: ['Elm, elm, oak, elm. It is soothing. It is meant to be soothing.', 'Every tree owes the Crown a farthing. One of them has hit me for asking.'] },
  small_crispin: { name: 'The One in the Tree', job: 'Waiting', look: 'nobody: a voice of six years, a little hoarse, out of a hollow trunk with a warm hole in it. Never a body, never a child\'s hand', k: 'kids',
    say: ['I am not crying. It is the tree.', 'Do you know my dog?'] },
  prudence_ott: { name: 'Prudence Ott', job: 'Is right', look: 'small upright woman of seventy in black, bonnet, a stick she points with; shares one bench and one shawl with her sister', k: 'old', model: 'folk_agatha', act: 'argue',
    say: ['No. Whatever it was. No.', 'I was the pretty one. She would tell you otherwise. That was the point.'] },
  constance_ott: { name: 'Constance Ott', job: 'Is right as well', look: 'the same woman two years older and wider, smiling; a grey thread comes out of her left ear and goes away along the wall', k: 'old', model: 'folk_agnes', act: 'sit',
    say: ['Quite so, dear.', 'Whatever you think best.'] },
  osbert_posset: { name: 'Osbert Posset', job: 'Cook', look: 'round soft man of sixty, clean white sleeves, a ladle, the kindest face in the Forest; paper labels on strings sticking out of his pocket', k: 'merchant', model: 'folk_cael', act: 'stir2',
    say: ['Blow on it. That is what she used to say, is it not?', 'There is always a place. I see to it.'] },
  lionel_thrale: { name: 'Lionel Thrale', job: 'Gardener, formerly married', look: 'narrow gentleman of sixty-five, silk waistcoat, straw hat, long shears held like a paint brush, one eye always shut to measure', k: 'royal', model: 'folk_halric', act: 'peer',
    say: ['Kindly do not lean on my wife.', 'She was never punctual. She comes into leaf in May.'] },
  hester_goodbody: { name: 'Hester Goodbody', job: 'Keeps a clean step', look: 'wiry woman of fifty, sleeves rolled, a broom, red hands; the only warm window in the Hollow behind her', k: 'worker', model: 'folk_hilda', act: 'sweep',
    say: ['Round the mat, not over it.', 'I keep one light in the window. It is not for anybody.'] },
  jonas_brack: { name: 'Jonas Brack', job: 'Was going to be back', look: 'big man of fifty-five by the door of a hut that has grown round him, a hand before his mouth out of politeness, one tooth', k: 'worker', model: 'folk_dain', act: 'sit',
    say: ['I chew on the left. What there is of it.', 'Is she well? Say yes. Then say it again, slower.'] },
  nameless_man: { name: 'Nobody in Particular', job: 'Lost', look: 'cheerful man of thirty in his shirt, coat over the arm, hat on back to front, looking at his own hands with interest', k: 'worker', model: 'folk_hale', act: 'stand',
    say: ['It is a very light feeling. Like having put down a wardrobe.', 'I may be anybody. I am quite looking forward to it.'] },
  ivo_velvet: { name: 'Sir Ivo Velvet', job: 'Master of the hounds', look: 'courtier of bone in hunting green, velvet still peeling from his antlers, sits a horse even when there is none', k: 'royal', model: 'folk_varric', act: 'stand',
    say: ['We shall have him next year.', 'It was never the catching. We do not say so at table.'] },
  lady_scent: { name: 'The Lady of the Scent', job: 'Tells them which way', look: 'tall veiled lady of the Antler Court, no nose, a nosegay of glands that she holds where one was', k: 'royal', model: 'folk_ysabet', act: 'talk',
    say: ['He eats onions first. I have wept over that man, without a nose.', 'So many have run for us. Only one ever came back to do it again.'] },
  ned_mault: { name: 'Ned Mault', job: 'Baker', look: 'enormous unshaven baker of forty-five, apron on inside out, squinting', k: 'worker', model: 'folk_bjorn', act: 'despair',
    say: ['I never burnt one on purpose.', 'It is very quiet, for somebody who used to be drunk.'] },
  other_ned: { name: 'Ned Mault, the Good One', job: 'Up at four', look: 'the same man exactly, shaved, apron the right way round; there is earth under all ten nails', k: 'worker', model: 'folk_bjorn', act: 'knead',
    say: ['I saw it done once, from below. It looked kind.', 'I do not know the tune. It comes up with the dough.'] },
  // ---- Lanternrest: those who keep a trade
  idony_yarrow: { name: 'Idony Yarrow', job: 'Bowyer', look: 'long-armed woman of forty, one sleeve cut off, a bowstring in her teeth, shavings in her hair', k: 'guard', model: 'folk_mira', is: 'npc_weapons', act: 'chip',
    say: ['They do come back. I sell fewer every year.', 'The trees go quiet when I come. They know the saw. I whistle.', 'Father never wasted a word, or an arrow. I had to guess at both.'] },
  ivor_tranmer: { name: 'Ivor Tranmer', job: 'Skinner', look: 'neat quiet man of thirty-five, thimble, leather apron without a spot on it', k: 'worker', model: 'folk_quill', is: 'npc_armor', act: 'weave2',
    say: ['I can tell what it died of, and what it had for supper.', 'A good seam is one that nobody asks about.'] },
  thessaly_glim: { name: 'Thessaly Glim', job: 'Lantern wright', look: 'old woman burnt brown on the one side that is always towards the light, tinderbox on a chain, soles of felt for the ropes', k: 'worker', model: 'folk_ottilie', is: 'npc_upgrade', act: 'peer2',
    say: ['Ten thousand of them, and I know which one is about to cough.', 'The light is not for us. It keeps them from coming up.'] },
  lucian_dray: { name: 'Lucian Dray', job: 'Moth keeper', look: 'pale young man in a coat with more holes than cloth, moths asleep in all of them', k: 'merchant', model: 'folk_rowan', is: 'npc_enchant', act: 'peer2',
    say: ['They all leave me for a lamp. I sell the lamps.', 'That was Gerald. Give him a moment.'] },
  marjoram_bright: { name: 'Marjoram Bright', job: 'Honey', look: 'woman of fifty in a veil put back like a bride\'s, bees walking on her sleeves; a man\'s straw hat on a nail beside her', k: 'merchant', model: 'folk_marta', is: 'npc_alchemist', act: 'stir2',
    say: ['This one is lime. That one is from where the old soldiers lie.', 'You may lean on that hive. They like a person who leans.'] },
  sibyl_brack: { name: 'Sibyl Brack', job: 'Buys teeth', look: 'handsome woman of fifty with an eyeglass on a ribbon, trays of teeth sorted by owner, one row on blue silk that is not for sale', k: 'merchant', model: 'folk_nell', is: 'npc_gems', act: 'peer',
    say: ['Open. Wider. I am only looking.', 'Children I pay when they fall out. The teeth, I mean.'] },
  jasper_groat: { name: 'Jasper Groat', job: 'Takes bets on the Hunt', look: 'hunter with one arm and a slate round his neck, chalk behind the ear, nine notches in his belt', k: 'merchant', model: 'npc_gamble', is: 'npc_gamble', act: 'count',
    say: ['You stand at seven to one. It was four. Then I saw you walk.', 'Somebody puts a copper on the beast every year. It pays for the widows.'] },
  bridie_quick: { name: 'Bridie Quick', job: 'Letters into the wood', look: 'wiry woman of forty who cannot stand still, bag on her front, soft shoes, a coil of rope, addresses inked up both arms', k: 'worker', model: 'folk_brina', is: 'npc_captain', act: 'read',
    say: ['Seventh birch, the knot above the mushroom. To be signed for.', 'A widow told me: he drank, that man. Now I always know where he is.'] },
  // ---- Lanternrest: everybody else
  // Came up the stair while one lantern was out (f_evening, flag f_lantern_out). Nobody remarks on it, and it wants nothing. Not yet.
  new_neighbour: { name: 'The New Neighbour', job: 'Has always lived here', look: 'neat smiling man of no age in a good coat buttoned up the back, earth under all ten nails, stands with his face to the lanterns and never blinks', k: 'worker', model: 'folk_hale', act: 'wave',
    say: ['Good evening! I have always lived here. Ask me my name.', 'I had soup. In the mouth. Like everybody.', 'What a lovely lot of lanterns. Which one is the last?'] },
  effie_tranmer: { name: 'Effie Tranmer', job: 'Eight', look: 'girl of eight, serious, sleeves pulled down over her hands', k: 'kids', model: 'folk_pip', act: 'stand',
    say: ['My hands are fine. It is only the outsides.', 'Have you got a cold nose? She has.'] },
  cuthbert_strand: { name: 'Cuthbert Strand', job: 'Retired', look: 'very long old man folded on to a very low stool, scarf, a parting combed with water and a groove of wind across it', k: 'old', model: 'folk_zebulon', act: 'sit',
    say: ['It is never early. I will say that for it.', 'We both liked the same girl. She married a cooper.'] },
  winifred_ames: { name: 'Winifred Ames', job: 'Knits', look: 'tiny woman of seventy, four needles going, never looks down at them', k: 'old', model: 'folk_bramble', act: 'weave2',
    say: ['What size do you take? No reason.', 'He was a big baby. He shouted then, too.'] },
  noll_fairweather: { name: 'Noll Fairweather', job: 'Prey', look: 'wiry man of fifty-five in very short breeches, a cloth number pinned to his chest, bandaged knee, legs of a much younger man', k: 'worker', model: 'folk_finn', act: 'stamp',
    say: ['I was bitten in year four. I bit back. We are both still embarrassed.', 'They send a card at midwinter. They are very correct.'] },
  dot_mault: { name: 'Dot Mault', job: 'Baker\'s wife', look: 'square woman of forty, arms folded over an apron as clean as paper, flour nowhere', k: 'worker', model: 'folk_bess', act: 'stand',
    say: ['Everybody has an opinion, and nobody has said it.', 'He used to be sick in the flour bin. At least it was his.'] },
  ephraim_tidy: { name: 'Ephraim Tidy', job: 'To be hanged at nine', look: 'spotless old man of eighty, clean collar, hat in his hand, a grandchild\'s drawing folded in the breast pocket', k: 'old', model: 'folk_perrin', act: 'stand',
    say: ['I am to be hanged at nine. They have never had a rope free.', 'Once I let a man go first. He never thanked me.', 'It was a sheep. I did take it.'] },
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
  { id: 'f_string', name: 'At Both Ends', by: { thing: 'v_oss_rope', where: 'way', line: 'A string, from tree to tree. It pulls itself tight, and stays tight.' }, at: 'black_wood',
    offer: ['As long as you would hold a hand. Then it goes slack.', ['hero', 'There is somebody on it.']],
    yes: 'Follow it to the end.', no: 'Leave them to it.',
    steps: [
      { do: 'follow', label: 'Follow the string', signs: [['v_oss_spool', 'A knot every thirty paces. Neat ones, from a shop.'], ['v_wood_low', 'It was broken here once. Somebody has mended it with hair.'], ['v_wood_tree_b', 'It goes round the tree, and ends on a finger.']] },
      { do: 'stay', who: 'ambrose_dunn', where: 'far', sec: 17, label: 'Sit with the man at the end of it', lines: ['Sorry. Do sit. I am out of the way of it.', 'That will be my daughter. She pulls it tight at supper, and I pull back.', 'Who else would hold on for seven years? Sorry. I am boasting.'] },
      { do: 'slay', foe: 'v_wood_wolf', name: 'Chews the Line', rise: 'Mine! I have eaten a bell rope! I ring when I shit!', fall: 'Tell the goat that she can have the rest.', trait: 'runs', where: 'way', label: 'Stop whatever is chewing the string' },
      { do: 'meet', who: 'nettie_cordwain', label: 'Follow it to the other end', lines: [['nettie_cordwain', 'Thirty yards a penny. No? Nobody gets lost in there any more.'], ['nettie_cordwain', 'Mind the line. That is my father on it.'], ['hero', 'He says that you are his daughter.'], ['nettie_cordwain', 'Does he? Father died the first winter. I tied his end to a tree.'], ['nettie_cordwain', 'That evening it pulled. I was not going to be the one to ask.'], ['nettie_cordwain', 'A daughter! He holds on like a bachelor.']] } ],
    end: [['nettie_cordwain', 'At this hour I always let go. Tonight I have not.'], ['it', 'The string stays tight. Then it grows shorter, from the other end.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Loop of String', slot: 'ring', text: 'Tie it round a finger. At supper it pulls tight. You have never asked who.' } },
    hour: 'Mornings. I open at six, and nobody comes.', who: 'nettie_cordwain', after: [['nettie_cordwain', 'I shut early tonight. Somebody is coming to supper.']], book: 'Nettie Cordwain did not let go of the string. Nobody had ever settled what that would mean.' },

  // A string seller wants to take her man home, and he never arrives.  Leaves: one laughs, and then looks at Ambrose's coat again.  A farce with roots.
  // Believed: the Forest will not let him go, and there is a way out under it.  True: he is the tree she tied the string to. It felt somebody take hold, and wished to be polite. He did not know it himself.
  // The root comes up behind him while one walks (trail), and nobody says so: whoever turns round has seen it before he has.
  { id: 'f_under', name: 'Under the Last Tree', by: 'nettie_cordwain', at: 'fungal_grotto', need: { done: ['f_string'] },
    offer: ['Four times I have walked him out of the wood.', 'Four times I stood in the road with a loop, and nobody in it.', ['ambrose_dunn', 'Sorry. I was right behind her.'], 'It is the trees that keep him. So: under. Would you take him?'],
    yes: 'I will see him through.', no: 'Not down there.',
    steps: [
      { do: 'lead', who: 'ambrose_dunn', where: 'gate', to: 'end', trail: 't_root_mass', label: 'Take Ambrose out under the trees', lines: { up: 'After you. No, sorry. After you.', on: ['A woodpecker has been at me. I did not like to say where.', 'It is dark down here, and wet. I feel quite at home.'], fear: 'Sorry! I believe that somebody is standing on me!', out: ['I cannot go further. I do not mean that I am tired.', ['it', 'Out of his left boot grows a root. It goes all the way back.'], 'Is that me? I did not know. I would have mentioned it.'] } },
      { do: 'follow', label: 'Go back along the root: {n} of {of}', signs: [['t_root_mass', 'Something has bitten it. It bleeds a little, and it is sorry.'], ['t_root_mass', 'Here it went round a stone, so as not to push.'], ['t_root_mass', 'It goes up into the wood here. A string is tied to it.']] },
      { do: 'meet', who: 'nettie_cordwain', where: 'gate', label: 'Tell her what he is', lines: [['hero', 'He is a tree.'], ['nettie_cordwain', 'Of course he is. I tied it to one. I told you so.'], ['nettie_cordwain', 'I took the ash because it looked dependable.'], ['nettie_cordwain', 'Seven years, and not one supper missed. I have had worse from people.']] } ],
    end: ['He has put out a leaf. Look at that. At his age.', 'He will not discuss it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Ash Button', slot: 'amulet', text: 'He made it for her coat, out of something he had on him. It is in bud.' } },
    hour: 'Sorry. Any morning. I am generally standing there.', who: 'ambrose_dunn', after: ['I water him in the evenings. He says that it is not necessary.', 'He holds the end while I measure. We have never been so exact.'], book: 'Nettie Cordwain has taken a room under an ash tree. It is dry, and it listens.' },

  // A woman who will be dead by spring looks for somebody to hold a string to a tree when she is gone.  Leaves: one wants to put one's own name down.  The good end of the chain, and one has had the string in one's own hand at last. It costs her something: she had thought that she was the only one.
  // Believed: nobody but her has ever touched it.  True: since she lay ill at the frost, half the Black Wood has been doing it in turns, in secret, and quarrels over whose Monday it is. She is jealous first. Six evenings. Nobody remarks on the seventh, and neither may we.
  { id: 'f_wrist', name: 'Somebody for Suppers', by: 'nettie_cordwain', at: 'black_wood', need: { done: ['f_under', 'f_here', 'f_voice'] }, home: true,
    offer: ['I shall be dead by spring. The doctor says so, and he owes me money.', 'An ash does three hundred years. Who holds his hand then?', 'I will not have him pull, some evening, and nobody on it.', 'Find me somebody for suppers. Somebody who does not tug.'],
    yes: 'I will ask along the string.', no: 'Ask me tomorrow.',
    steps: [
      { do: 'follow', label: 'Go along the string', signs: [['v_wood_block', 'A seat beside the string. The moss is worn by somebody broad.'], ['v_wood_tree_a', 'A notch for every supper since the frost. Not all by one knife.'], ['v_bracken', 'A goat has eaten the ferns here, and been sick on the seat.']] },
      { do: 'listen', who: ['crispin_penn', 'walt_underhay'], where: 'far', label: 'Hear who is at the string', lines: [['crispin_penn', 'You had Monday.'], ['walt_underhay', 'I had Monday because the goat had Sunday.'], ['crispin_penn', 'She swallowed the end. He held hands with a goat till ten.'], ['walt_underhay', 'And not a word to Nettie. She thinks that it is only her.']] },
      { do: 'hold', what: 'v_wood_seat', where: 'way', sec: 40, label: 'Take the string for one supper', lines: ['It is supper time. It pulls.', 'Things are coming for the string. Do not let go.', 'You give it one light pull. After a while it goes slack.'] } ],
    end: [['hero', 'They have done it since the frost.'], 'A week I lay in bed, that frost. I thought he was being patient.', 'He was having visitors. The old tart!', 'They took turns. Six evenings. Well. He can have one to himself.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Six Names on a Cuff', slot: 'gloves', text: 'Without fingers, so that you can feel the line. There is room on the cuff for a seventh.' } },
    hour: 'Suppers, now. I have people for the string.', after: ['Was that you, the double knot? He was awake all night.'], book: 'There are seven hooks beside the string now. Six of them are taken.' },

  // Every spring an old man sets a pair of shoes on a stump for the child who went in barefoot, a size up each time, and something takes them.  Leaves: a knot in the throat with a smile on it. A father measures his daughter with a piece of string.
  // Believed: something in there has been taking a dead child's shoes.  True: she has worn out every one of them, he has gone on guessing too small, and the thing that takes them is a very careful postman. One kills it. Nobody says a word about that until Tansy hopes that he is not ill (PEOPLE).
  { id: 'f_shoes', name: 'A Size Up', by: 'hob_marrable', at: 'black_wood', home: true,
    offer: ['I am no cobbler. The first pair looked like two dead moles.', 'My girl went in barefoot. Every spring I set a pair on that stump.', 'A size up each time. I have to guess.', 'Something takes them. It came this morning. I want to know who wears them.'],
    yes: 'I will go after the shoes.', no: 'Not today.',
    steps: [
      { do: 'slay', foe: 'v_wood_horned', name: 'He Who Takes the Shoes', rise: 'Pardon. These are expected.', fall: 'Side by side. On the step.', trait: 'polite', where: 'way', label: 'Catch whoever takes the shoes', then: [['it', 'The shoes are under his arm, wrapped in clean leaves.'], ['hero', 'On the step, then.']] },
      { do: 'follow', label: 'Take his way, with the shoes', signs: [['v_altar_shoes', 'The first pair. Moles, he was right. The toes are danced through.'], ['v_wood_low', 'A size up. Worn through, and mended with bark.'], ['v_wood_log', 'Another. They have been in every brook there is.'], ['v_wood_stair', 'A step. Last year\'s pair is on it, side by side, never worn.']], then: [['it', 'Across them lies a string, with a knot in it.']] } ],
    end: [['hero', 'This lay across the last pair.'], 'A string? What is the knot for?', 'No. That is too long. She is so high.', 'Give it here again.', 'That is her mother\'s foot.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Dead Moles', slot: 'boots', text: 'He has only the one pattern. He let it out for you, and talked to it the whole time.' } },
    hour: 'Before light. I am up with the goat.', after: ['She takes a nine. Did I tell you? A nine.', 'The goat is nineteen. Goats do not get to nineteen. She is waiting.'], book: 'Hob Marrable has cut a new last out of apple wood. He tells everybody the size.' },

  // A huntsman has sat still in his high seat for six winters, because something down there called him in his wife's voice.  Leaves: one sits quite still oneself.  A ghost story without a ghost. The terrible one.
  // Believed: he has outwitted the wood.  True: it was his wife. He had left his lantern at home. She went round the tree twice, and then something else came along, and has had her voice since.
  { id: 'f_voice', name: 'A Very Good Voice', by: { thing: 'v_wood_seat', where: 'side', line: 'A man in a high seat, mossed to the knee, finger to his lips.' }, at: 'black_wood',
    offer: [['walt_underhay', 'Do not look up. Is it still there?'], ['walt_underhay', 'It called me, in my wife\'s voice. I have heard about such things.'], ['walt_underhay', 'I kept still. It went twice round the tree. A very good voice.'], ['walt_underhay', 'Look for me, would you? I have not liked to move.']],
    yes: 'I will look.', no: 'Leave him sitting.',
    steps: [
      { do: 'find', what: 'v_lantern', where: 'way', as: 'read', label: 'See what went round the tree', lines: ['A lantern, burnt out. Scratched into the base: Walt, you forgot this.'] },
      { do: 'slay', foe: 'v_wood_stalker', name: 'What Met Her on the Way', rise: 'Walt? Come into the light. I cannot see you.', fall: 'Walt?', trait: 'lamp', where: 'side', label: 'Find what met her on the way' },
      { do: 'choose', title: 'His finger is still at his lips', lines: [['walt_underhay', 'Has it gone?']], opts: [
        { name: 'It was only a voice', line: 'He can climb down, and be proud of himself.', usual: true, flag: 'f_walt_proud', say: [['walt_underhay', 'Of course it was. She would never come out in this damp.'], ['walt_underhay', 'Wait till I tell her.']] },
        { name: 'Give him the lantern', line: 'He will read what is scratched into the base.', flag: 'f_walt_lamp', say: [['walt_underhay', 'That is mine. It hangs on the nail at home.']], end: [['it', 'He reads the base. He reads it again. Then he lights it.']],
          pay: { gold: 1, xp: 1, thing: { name: 'A Finger at the Lips', slot: 'ring', text: 'It goes on the finger that you hold up. It is very quiet. So was he.' } }, hour: 'When somebody calls. Any hour.', book: 'Walt Underhay still sits up there, most nights, with the lantern lit. When anybody calls, he answers.' } ] } ],
    end: [['walt_underhay', 'She is out. I have put the kettle on.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Walt, You Forgot This', slot: 'offhand', text: 'It went out on the second time round the tree. It lights at once for whoever is called.' } },
    hour: 'Nights. I can outsit anything.', who: 'walt_underhay', after: [['walt_underhay', 'There. No. That was a branch.']], book: 'Walt Underhay has gone home to tell his wife. He is keeping the fire in for her.' },


  // A clerk of forty-four can hear himself crying in the wood, where he was lost when he was six. He asks somebody to go in and tell the boy how it turns out.  Leaves: one would like to write that letter too.  A good end.
  // Believed: he was lost.  True: his father had left him there on purpose, and an hour later came running back. The clerk has always known it, and has said lost for thirty-eight years because it was easier on his father. The boy asks about that first, and then about what really interests him.  (The boy is a voice out of a hollow tree; there is no body in there.)
  { id: 'f_here', name: 'Wait Here', by: 'crispin_penn', at: 'black_wood', home: true,
    offer: ['You hear that. Say that you hear that.', 'I was six. I was lost in there. They had me home by dark.', 'That is me. I have not stopped.', 'I have put it all in writing. Would you read it to him?'],
    yes: 'I will read it to him.', no: 'He will tire of it.',
    steps: [
      { do: 'hold', what: 'v_wood_tree_c', where: 'side', sec: 35, label: 'Stay by the hollow tree', lines: [['small_crispin', 'Are you him?'], ['small_crispin', 'You are louder than him.'], ['small_crispin', 'They have gone. You can sit down.']] },
      { do: 'letter', hand: 'neat', from: 'Crispin Penn, Timber Toll', text: 'To Master C. Penn, the hollow tree. Sir. With reference to your being lost. You are fetched at twenty to seven. You do not get the dog. You get another dog. You fail the examination for clerk, and then you pass it. You marry Joan, who is reading this over my shoulder and says good evening. You were not lost. Father left you there, and went home. Say that you were lost. It is easier on him. He was only gone an hour, and he ran the whole way back. I remain, Sir, yourself. C. Penn, Timber Toll.',
        then: [['small_crispin', 'Did Father forget me?'], ['hero', 'No. He left you. He ran the whole way back.'], ['small_crispin', 'And what is a timber toll?'], ['hero', 'You count the trees. All of them.'], ['small_crispin', 'Oh, good.']] } ],
    end: ['It has stopped.', 'And the toll? I was afraid that he would find it dull.', ['hero', 'He was very pleased with the toll.'], 'I have not done all of them. Do not tell him.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Toffee', slot: 'amulet', text: 'Thirty-eight years in a hollow tree. It is still sticky. He wants you to have the half without the bite.' } },
    hour: 'Evenings. It is so quiet at home now.', after: ['Two thousand, one hundred and six. I do it aloud, in case.', 'He never asked about the other dog. I thought that he would.'], book: 'Crispin Penn is counting the Black Wood, aloud. He has done most of it.' },

  // ================================================================================ the Fungal Grotto: what can be done there today
  // Two sisters have quarrelled for sixty years, and since Friday one of them agrees.  Leaves: one laughs aloud at a gravestone.  A comedy about a death.
  // Believed: something has got into Constance and must come out.  True: it is all that still holds her up. She may be pleasant for years, or be herself for as long as a kettle takes.  Who disagrees about it: everybody who has ever sat beside a bed.
  { id: 'f_agree', name: 'My Sister Agrees', by: 'prudence_ott', at: 'fungal_grotto',
    offer: ['My sister has been agreeing with me since Friday.', ['constance_ott', 'Quite right, dear.'], 'Sixty years of no. This morning I told her the moon was cheese.', 'Something has got in at her ear. Find it. Or get me one too.'],
    yes: 'Let me see the ear.', no: 'She seems content.',
    steps: [
      { do: 'follow', label: 'Follow the thread from her ear', signs: [['p_hypha', 'A grey thread, from her ear along the wall. It is warm.'], ['p_funguslog', 'Other threads join it. They come from other ears.'], ['p_sporeheart', 'They all go in at one door, and none of them pushes.']] },
      { do: 'slay', foe: 'spore_midwife', name: 'Matron Yes', rise: 'All together, now. Yes.', fall: 'No?', trait: 'choir', with: 'truffle_man:3', where: 'far', label: 'See who holds the other end' },
      { do: 'choose', title: 'One of the threads is hers', lines: [['it', 'It goes in at the ear, and holds up everything behind it.']], opts: [
        { name: 'Pull it out', line: 'She will be herself for as long as a kettle takes.', usual: true, flag: 'f_connie_pulled', say: [['it', 'Far off, at the gate, somebody has stopped smiling.'], ['constance_ott', 'Cheese? You stupid cow, Prudence. And that hat makes you look boiled.']] },
        { name: 'Leave it in', line: 'She will be warm, and pleasant, and never say no again.', flag: 'f_connie_left', say: [['prudence_ott', 'Do you mind it, Connie?'], ['constance_ott', 'Not at all, dear.'], ['prudence_ott', 'No. You would not say.']], end: ['I tell her dreadful things every evening, and wait for the no.'], book: 'Two old women sit outside the Grotto. One of them is always right now, and it is killing her.' } ] } ],
    end: ['There she was.', 'I have had cow put on the stone. And I have burnt the hat.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Flat No', slot: 'offhand', text: 'It was held up every morning for sixty years, at breakfast. Nothing ever got past it.' } },
    hour: 'Mornings. That is when we used to quarrel.', after: ['I say something foolish every morning, and wait.', 'You walk like a cupboard falling downstairs. There. That did me good.'], book: 'Constance Ott lies under a plain grey stone. It says: Cow. Her sister keeps it polished.' },

  // A kind cook makes a soup that tastes of the kitchen one grew up in, and asks for mushrooms.  Leaves: one stops eating. And then it is worse, because he is sorry for you.  A horror story told by a nice man. Closed to jokes.
  // Believed: he feeds people.  True: the brown caps grow only on the homesick, so he sits people down and asks them, kindly, about their mothers. Nothing will grow on the exile. The hero does to him the one thing that nobody ever did: asks him back. (Everybody who tastes it says: how did you know? So does he.)
  { id: 'f_soup', name: 'Whose Kitchen Is That', by: 'osbert_posset', at: 'fungal_grotto',
    offer: ['You are thin. No, there, my dear. That one has a cushion.', 'Taste. Now tell me: whose kitchen is that?', 'They all go quiet. Then they say: how did you know?', 'I have run out of brown mushrooms. The big fellows in there carry them.'],
    yes: 'I will get your mushrooms.', no: 'I am not hungry.',
    steps: [
      { do: 'take', what: 'a brown mushroom', n: 5, of: ['truffle_man'], rate: .6, label: 'Brown mushrooms: {n} of {of}', then: [['it', 'They smell of plums, and of somebody singing.']] },
      { do: 'follow', label: 'See where they are planted', signs: [['v_sitter_a', 'A man in a chair, smiling. They grow out of his collar.'], ['v_sitter_b', 'The next one has a label: plums, her mother, the blue door.'], ['v_sitter_c', 'This one: the sea. And beneath it: talk to him more about the sea.'], ['h_bench', 'An empty place. The cushion is new.']] },
      { do: 'stay', who: 'osbert_posset', where: 'gate', sec: 24, label: 'Let Osbert ask you things', lines: [['osbert_posset', 'They only grow on the homesick. So I ask people things. Kindly.'], ['osbert_posset', 'Now you, my dear. Was there a garden?'], ['hero', 'No.'], ['osbert_posset', 'Somebody who called you in to eat?'], ['hero', 'Nobody called me in.'], ['osbert_posset', 'Nothing at all? Oh, you poor thing. You may go.']] } ],
    end: [['hero', 'Sit down. Was there a garden?'], 'A wall. With pears on it. How did you know?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Blank Label', slot: 'amulet', text: 'He had one ready for you. He turned it over twice, looking for something to write.' } },
    hour: 'Any noon, my dear. I shall not be getting up.', after: ['It faced south, the wall. I could hear her through the window.', 'Do try the soup. It is pears.'], book: 'There is a man in the last chair, smiling. Somebody has written him a label: pears.' },

  // ================================================================================ deeper in
  // The Forest is building a house again, and there is somebody in the stairs.  Leaves: one hears the word "in" differently for a week.  A tale about a child who was asked a question too large for her.
  // Believed: the Forest is cruel, and Tansy its prisoner.  True: it is obliging. It asked a girl of seven what people need, and she told it. She stays because nobody else can tell it no.  (Second of the Marrables. Asks for a house with nobody in it, now and then, in the lands' kits.)
  { id: 'f_house', name: 'A House With People in It', by: 'tansy_marrable', at: 'rootmaze', need: { done: ['f_shoes'] }, home: true,
    offer: ['It is building again. It has got as far as the stairs.', 'There is somebody in the stairs. I trod on him, and he broke wind.', 'You have to take it down in the right order, or it sulks.', 'You pull. I have to stay here, and talk to it.'],
    yes: 'Show me the stairs.', no: 'I am expected elsewhere.',
    steps: [
      { do: 'order', where: 'side', label: 'Take the house down, in order', things: ['h_fence', 'v_wood_stair', 't_arch_door'], rhyme: ['tansy_marrable', 'First the rail. Then the stair. Then say sorry to the door.'], wrong: 'root_crawler:2' },
      { do: 'lead', who: 'yorick_dobbin', to: 'end', label: 'Bring out the man who was the stair', lines: { up: 'Is it finished? It was so pleased with me.', on: ['The chimney was my uncle. He never used to smoke.', 'I was the third step. People needed me.'], fear: 'Not on the back! Anywhere but the back!', out: 'Thank you. Does anybody out here want a step?' } } ],
    end: ['It asked me once what people need. I was seven.', 'I said: a house. With people in it.', 'Ever since I have told it: in the rooms. Not in the walls.', ['hero', 'Your father has made you shoes.'], 'And who tells it no, while I am at supper? Say that they fit.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Third Step', slot: 'offhand', text: 'Worn hollow by other people. It creaks when somebody is coming, and it has not been wrong yet.' } },
    hour: 'Nights. That is when it asks me things.', after: ['It built me a privy once. There was somebody in that as well.', 'They pinch. It has offered to take the toes off. It means well.'], book: 'The Forest has built a house with nobody in the walls. The door opens on to a tree. It is a start.' },

  // A gardener has clipped his wife out of a hedge for seven years, and the nose is never right.  Leaves: one laughs, and holds one's own nose.  An artist's comedy with a prisoner in it, and the prisoner has shears.
  // Believed: he wants a likeness, and she is only box, and what bleeds is sap.  True: she is in there, and every spring she puts out a foot towards the gate, and he cuts it off and calls it tidying. She gets out, and she does not go straight home. His first line is also his last.
  // To be built: the hedge woman (stands for her now: a piece of hedge), and the gap.
  { id: 'f_nose', name: 'The Nose Is Not Right', by: 'lionel_thrale', at: 'labyrinth_green', home: true,
    offer: ['Be honest. It is the nose, is it not?', 'Seven years I have cut this hedge into my wife. It is never right.', 'She sits very well for me now. She never used to shut up.', 'Go through the clippings. I may have had the nose right one year.'],
    yes: 'I will go through them.', no: 'It is a very good nose.',
    steps: [
      { do: 'find', what: 'h_thorn_bush', where: 'way', as: 'dig', n: 3, label: 'Go through the clippings: {n} of {of}', lines: ['Last year\'s. No nose. An ear, with blood on it. The label says: sap.', 'The year before. A foot. It is a left one.', 'Seven feet, all of them left. All of them point at the gate.'] },
      { do: 'hold', what: 't_wall_hedge', where: 'far', sec: 40, label: 'Keep the gardeners off her for a night', lines: ['There is a foot out already. It feels for the ground.', 'She has the other one out.', 'In the hedge there is a gap, in the shape of a woman.'], then: [['it', 'She does not run. She stops by his chair, and picks up the shears.']] } ],
    end: ['Who has been at my hedge? And where are my shears?', 'No. Do not move. Look at that. In the gap. There she is.', ['it', 'He turns round. There is a great deal of blood on his waistcoat.'], 'Be honest. It is the nose, is it not?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Sprig of Her', slot: 'ring', text: 'Box, from the left foot. Laid on a table, it turns until it points at the door.' } },
    hour: 'Late afternoon. The light is good on the gap.', after: ['I clip round the gap. She has the shears. I use my teeth.'], book: 'Lionel Thrale has a gap in his hedge and a gap in his face. He takes great care of both.' },

  // A boot is walking home without its owner, and has got stuck at a root.  Leaves: a grin, and then a smell of lavender.  A ghost story about housekeeping, and about whose light he followed.
  // Believed: somebody waits for the man.  True: she waits for the boot. It has better manners than he had. The other one knows where he really went that night.
  // THE LAIR it asks for: boot_tree, "The Boot Tree". A willow that walks in the boots of everybody who followed a light (four hundred, never two of a pair); huge, slow, in a round bog of footprints. Every heavy blow costs it a boot, and the boot goes on kicking by itself. The found boot kicks along on your side. Until it stands (src/data/lairs.js, and a line in PLACES), nobody is offered this.
  { id: 'f_boot', name: 'One Left Boot', by: { thing: 'v_barr_boots', where: 'way', line: 'A left boot, laced to the top, walking on the spot.' }, at: 'witchlight_hollow',
    offer: ['There is a root in its way. It has been trying for some time.', 'Inside, in ink: R. Goodbody. If found, do not trouble.', 'It would like to be lifted over.'],
    yes: 'Lift it over.', no: 'Let it walk.',
    steps: [
      { do: 'lair', lair: 'boot_tree', label: 'Follow the boot to where it is going', on: [['it', 'It does not go home. It goes up to a tree, and kicks it.']], then: [['it', 'Four hundred boots on one tree. His right one is still full.']] },
      { do: 'give', who: 'hester_goodbody', what: 'a pair of boots', label: 'Take them to the lit window', lines: [['hester_goodbody', 'Not on the step. I have just done the step.'], ['hester_goodbody', 'That one I know. It comes every evening, and it wipes itself.'], ['hester_goodbody', 'Rufus never did.'], ['hero', 'This is the other one.'], ['it', 'She holds the right one to her nose.'], ['hester_goodbody', 'Lavender. I have never had lavender in this house.'], ['hester_goodbody', 'Is he in it?'], ['hero', 'Some of him.']] } ],
    end: [['hester_goodbody', 'Then that one sleeps on the step.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Rufus Goodbody, Right', slot: 'boots', text: 'It has been on better feet since. It still slows down outside a house that smells of lavender.' } },
    hour: 'Evenings. I have one boot to let in, and one to keep out.', who: 'hester_goodbody', after: [['hester_goodbody', 'The left one goes out to it at night. I do not say anything.']], book: 'One boot stands inside Hester Goodbody\'s door, toes to the wall. The other one is on the step, and knows why.' },

  // ================================================================================ Lanternrest
  // A woman who buys teeth is sent her husband's, one at a time, and thinks that somebody is taking him to pieces.  Leaves: one puts one's tongue against one's own.  A love story in thirty-two parts, one of which has been eaten.
  // Believed: a cruelty.  True: the Forest does not let him out, he never learned to write, and she always liked his teeth. It is the only post he has. Whether he sends the last one, the hero is asked.
  { id: 'f_teeth', name: 'Thirty-Two', by: 'sibyl_brack', at: 'lantern_eaves',
    offer: ['Good root. I give you four. Not that one. That one is my husband.', 'Two a year. Our wedding day, and my birthday. Some hunter brings them up.', 'I have thirty. Yesterday was my birthday, and nobody came.', 'Somebody is taking him to pieces. Find me the bastard with the pliers!'],
    yes: 'I will find the pliers.', no: 'Not this year.',
    steps: [
      { do: 'slay', foe: 'v_wood_listener', at: ['black_wood'], name: 'Old Gob', size: 1.5, with: 'v_wood_wolf:4', trait: 'grows', where: 'way', label: 'Find the hunter who was on his way', rise: 'I ate the hunter! I ate his horse! I ate his HAT!', fall: 'The hat was a mistake.', then: [['it', 'In his belly lies a glove. In the glove: one tooth, in a leaf.']] },
      { do: 'meet', who: 'jonas_brack', at: ['black_wood'], where: 'side', label: 'Find out where it was pulled', lines: [['jonas_brack', 'I never learned to write. She always liked my teeth.'], ['jonas_brack', 'I pull them myself. Once I used a stag. I went with it.'], ['jonas_brack', 'Me it does not let out. A tooth it lets by.']] },
      { do: 'choose', at: ['black_wood'], title: 'He has one left', lines: [['jonas_brack', 'I have one left. Should I send it? You have seen her.']], opts: [
        { name: 'Keep it, to smile with', line: 'She has always liked his teeth.', usual: true, say: [['it', 'He tries it out. It is a very good smile, for one tooth.']] },
        { name: 'Send it', line: 'It takes him most of a morning. Then he will live on soup.', flag: 'f_all_of_him',
          steps: [{ do: 'give', who: 'sibyl_brack', at: 'lantern_eaves', what: 'the last two', label: 'Take her the last two', lines: [['hero', 'He pulls them himself. He cannot write.'], ['sibyl_brack', 'He never could. Thirty-one, thirty-two. So that is all of him.']] }],
          book: 'Sibyl Brack has all thirty-two, in the right order. When the shop is shut she lets them say good night.' } ] },
      { do: 'give', who: 'sibyl_brack', at: 'lantern_eaves', what: 'the thirty-first', label: 'Take her the thirty-first', lines: [['sibyl_brack', 'Lower right. That makes thirty-one.'], ['hero', 'He pulls them himself. He cannot write.'], ['sibyl_brack', 'I know that he cannot write. I married him.']] } ],
    end: [['it', 'She turns to the wall. A crack. She folds something into a leaf.'], 'Upper left. He will know what it says.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Pliers', slot: 'amulet', text: 'He used them twice a year. He has sent them up to her, so that she need not worry.' } },
    hour: 'Any night but our wedding day.', after: ['I have thirty-one left. The wind gets in when I say Jonas.'], book: 'Twice a year Sibyl Brack sends one down. Jonas holds it against the light. The longest letters he has ever had, he says.' },

  // Somebody has hung two small mittens on a branch, very low, and one does the decent thing and brings them back.  Leaves: ashamed for a moment, and then glad.  A tale about good people and small skins. Closed to jokes.
  // Believed: a child has lost her mittens.  True: she gives them back, every year, to the doe they were made out of. Her father, who would do anything for those hands, makes new ones, and it only takes a small skin.
  // The doe is beast_doe: she comes to the edge of the light in the last step, stands, and goes on to the next pair. It is her picture, not ours; let it take its time.
  { id: 'f_mittens', name: 'A Pair of Small Mittens', by: { thing: 'v_wood_sapling', where: 'side', line: 'Two small mittens on a low branch, hung up with great care.' }, at: 'lantern_eaves',
    offer: ['Fawn, with the spots still on. Somebody sews very finely.', 'The ground under them is trodden flat, by something light.'],
    yes: 'Find whose they are.', no: 'Leave them where they hang.',
    steps: [
      { do: 'give', who: 'ivor_tranmer', what: 'a pair of mittens', label: 'Find whose mittens they are', lines: ['Effie\'s. She loses them, every year, as soon as it gets cold.', 'I make new ones. It only takes a small skin.', 'Her hands go blue, you see. I cannot have that.'] },
      { do: 'find', what: 'v_wood_sapling', as: 'lay', label: 'Hang them back', on: [['effie_tranmer', 'I did not lose them. Could you hang them back, please?']], lines: [['effie_tranmer', 'Lower. She is not very tall.']] },
      { do: 'stay', who: 'effie_tranmer', sec: 20, label: 'Wait with her, and keep still', lines: [['it', 'A doe comes to the edge of the light. She looks at nobody.'], ['it', 'She smells the left one. Then the right one. Then the left one.'], ['effie_tranmer', 'There are five pairs. She goes round all of them.'], ['ivor_tranmer', 'How long have you been doing this?'], ['effie_tranmer', 'Since I could reach.']] },
      { do: 'choose', title: 'He looks at the doe, and then at you', lines: [['ivor_tranmer', 'Her hands will go blue. What do I do about her hands?']], opts: [
        { name: 'Say nothing', line: 'He can see the doe as well as you can.', usual: true },
        { name: 'Give him your gloves', line: 'They are far too big. They are nobody\'s child.', pawn: 'gloves', say: [['effie_tranmer', 'Both my hands go into one of them.']], end: [['ivor_tranmer', 'You shall have them back. I am learning to knit.']],
          pay: { gold: 1, xp: 1, thing: { name: 'His First Thumb', slot: 'amulet', text: 'It was to be a mitten. He has got as far as the thumb, and it would fit a horse. You may keep it until he can do the rest.' } } } ] } ],
    end: [['ivor_tranmer', 'I believe that we have some wool somewhere.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Wool, and It Itches', slot: 'gloves', text: 'Grey, and too big. He has never made anything so badly in his life, or started again so often.' } },
    hour: 'Evenings, when it gets cold. I would rather be out.', who: 'ivor_tranmer', after: [['ivor_tranmer', 'That is the thumb. She says that it is a very good thumb.']], book: 'Ivor Tranmer knits now. The mittens are dreadful. Effie has not lost a single one.' },

  // An arrow that missed him forty years ago comes through the town every evening at six, and the man it was meant for can no longer duck.  Leaves: a laugh, and then one thinks of somebody one ought to write to.  A comedy about the post.
  // Believed: his rival shot at him over a girl.  True: Harry Yarrow never missed anything in his life. It was a letter, and for forty years Cuthbert has been under the table whenever it came. (Five lines in the offer. The first is one word.)
  // He has a perfectly good reason why not Thursday; the story editor gave it to him by name.
  { id: 'f_six', name: 'Duck at Six', by: 'cuthbert_strand', at: 'lantern_eaves',
    offer: ['Duck.', 'Six o\'clock. That arrow comes every evening. It has had two hats and a duck.', 'Harry Yarrow loosed it at me, over a girl. We were twenty. He missed.', 'Nothing stays lost in this wood. And my knees have gone.', 'Could somebody have a word with it?'],
    yes: 'I will have a word.', no: 'Sit somewhere else.',
    steps: [
      { do: 'follow', label: 'See where it comes through: {n} of {of}', signs: [['h_signpost', 'The weathercock has a groove across it. It has stopped turning.'], ['h_fence', 'A line of washing. Every shirt has one hole, at the same height.'], ['h_lamp_post', 'A stuffed duck, with a hole through it. It hangs very low.']] },
      { do: 'meet', who: 'idony_yarrow', label: 'Ask the bowyer about her father', lines: ['That is Father\'s. He missed? Father?', 'He never missed in his life. He could shoot the arse off a wasp.'] },
      { do: 'choose', title: 'It is six o\'clock', lines: [['hero', 'Sit up straight.'], ['cuthbert_strand', 'That is easily said.'], ['it', 'Down the street something whistles. It comes straight at the two of you.']], opts: [
        { name: 'Do not duck', line: 'It has never once hit him. Somebody has to trust it.', usual: true, say: [['it', 'It goes over his head, by a hand. Round the shaft is some paper.']] },
        { name: 'Duck', line: 'It has had two hats and a duck.', pawn: 'helm', say: [['cuthbert_strand', 'You ducked! I did not. I had hold of the bench.'], ['it', 'It takes whatever you had on your head. It leaves a piece of paper.']],
          pay: { gold: 1, xp: 1, thing: { name: 'The Eye of the Duck', slot: 'ring', text: 'Glass. It saw that arrow coming every evening for years, and could do nothing about it.' } } } ] },
      { do: 'letter', hand: 'old', from: 'It was tied to the arrow for forty years', label: 'Read what was tied to the arrow', text: 'Cuthbert. Sorry about the girl. She says that we are both idiots. Supper on Thursday? Harry.' } ],
    end: ['Forty years. I was always under the table.', 'Which Thursday?'],
    pay: { gold: 1, xp: 1, thing: { name: 'By the Width of a Hand', slot: 'helm', text: 'It sits a little high. There is a groove along the top, and only wind has ever touched it.' } },
    hour: 'Six, sharp. Not Thursdays. On Thursdays I am expected at Harry\'s.', after: ['I took him a pie. I had to eat his half. It rained.'], book: 'On Thursdays Cuthbert Strand puts on a collar and carries a pie to Harry Yarrow\'s grave. He tells him that he was held up.' },

  // A letter has come back out of the wood where everybody is always in, and the woman who carries them wants to know how that is done.  Leaves: one is asked one's own name, and hears how quiet it is.  A strange one, and it opens something.
  // Believed: the man is dead, or taken.  True: he has got out, the first in seventeen years: he cut his name into a tree and left it there, and the Forest keeps that. It is why it does not keep the hero either; Bridie sees it, and says it as if it were about the post.
  // Begins here and is remembered in the Fen: f_nameless (top of this file).
  { id: 'f_gone', name: 'Gone Away', by: 'bridie_quick', at: 'lantern_eaves', flag: 'f_nameless',
    offer: ['One has come back! Look at it. One has come back!', 'They cannot get out of that wood, poor things. They are always in.', 'Seventeen years I have delivered to trees. Not one bloody tip!', 'And now this: gone away. I want to know how it is done.'],
    yes: 'Give me the address.', no: 'He will be in tomorrow.',
    steps: [
      { do: 'letter', hand: 'neat', from: 'To Corin Vetch, third oak, second face from the left', text: 'Dear Corin. We know that you cannot get away. Mother says what a comfort it is, always to know where you are. We all say so. We say it every evening at table, in turn. Aunt Fay has put a pin in the map. Do not think of moving, dear, the pin would leave a hole. We think of you there. Exactly there. Your loving family, who know where you are.' },
      { do: 'slay', foe: 'v_wood_stalker', at: ['black_wood'], where: 'side', name: 'Corin Vetch, Third Oak', rise: 'I am IN! I am always in! Wipe your feet!', fall: 'Second face. From the left.', trait: 'tether', label: 'See who is at home', then: [['it', 'It is only a tree. His name is cut into it, very deep.']] },
      { do: 'meet', who: 'nameless_man', at: ['black_wood'], where: 'end', label: 'Find whoever cut it', lines: [['nameless_man', 'Good evening. I do not know you. Is it not wonderful?'], ['nameless_man', 'I cut my name into a tree. The wood wanted the name, not me.'], ['it', 'You keep the letter in your pocket. It has a name on it.']] },
      { do: 'give', who: 'bridie_quick', at: 'lantern_eaves', what: 'the letter', label: 'Tell Bridie how it is done', lines: [['bridie_quick', 'So you leave your name in there, and walk out without it.'], ['bridie_quick', 'Nobody gets out. You do, every day. So what is your name?'], ['it', 'You open your mouth. She waits.']] } ],
    end: ['I shall put you down as not known. I would keep it like that.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Somebody Else\'s Coat', slot: 'shoulders', text: 'There was a name in the collar. It has been picked out, stitch by stitch, by somebody in no hurry.' } },
    hour: 'Mornings, until the post. After that, the post.', after: ['Fourth oak has wasps in his mouth. He still thanks me. It takes time.', 'Do not ever tell me your name. I would only have to deliver there.'], book: 'Somebody has got lost in the Dark Forest. Bridie Quick keeps his letters, and is careful not to find him.' },

  // The mother of Black Tom asks whoever is going to kill him to take him a pair of socks.  Leaves: silence. The shortest one in the book, and the worst. Closed to jokes.
  // Believed: she does not know what her son is.  True: she knows exactly. So does he: he never wore a pair, he was keeping them for best; and on the day that somebody comes for his head he puts them on. (She knits for all of them. That is the brown pair.)
  { id: 'f_socks', name: 'Socks for Thomas', by: 'winifred_ames', at: 'lantern_eaves', home: true,
    offer: ['Grey or brown? For a man who shouts a lot.', 'My Thomas is at the stockade. He fell in with bad people.', 'He is the worst of them. He feels the cold.', 'You will be going there for his head. Would you take the socks?'],
    yes: 'Grey, then.', no: 'I would rather not.',
    steps: [
      { do: 'find', what: 'v_barr_bunks', at: 'bandit_stockade', where: 'side', as: 'lay', label: 'Leave the socks where he will find them', lines: ['Under the pillow lie nine pairs, folded. Not one has been worn.'] },
      { do: 'kill', n: 7, at: 'bandit_stockade', label: 'They stand between you and him: {n} of {of}', then: [['it', 'One of them has a pair on, too. Brown, where they are not red.']] },
      { do: 'guardian', at: 'bandit_stockade', label: 'Go to Thomas', then: [['it', 'Under the bishop\'s hem he has the grey ones on.']] } ],
    end: ['Do not tell me about it. Did they fit?', ['hero', 'He had them on.'], 'He never wore a single pair. He said he was keeping them for best.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Keep for Best', slot: 'boots', text: 'Grey wool. She had them on the needles before you were back, and did not ask the size.' } },
    hour: 'Nights. I knit until it is light.', after: ['I have cast on another pair. I know. I know.'], book: 'Winifred Ames still asks every stranger for a shoe size. There is only one that she is hoping for.' },

  // A man who has been hunted for fourteen seasons and never caught wants one friend at the finish of his last run.  Leaves: one is happy for him and cannot look at him.  A comedy of manners about pity, with one real braggart in it.
  // Believed: he is that good.  True: he is the last who will run for them, and without him they are only some dead people in a room, so for years they have ridden slower. One hears it, stands beside him while they wait for him to get his breath, and may not strike. He asks whether it was close, and one can say what is true; then he does for them what they did for him.
  { id: 'f_prey', name: 'Never Once Caught', by: 'noll_fairweather', at: 'lantern_eaves',
    offer: ['Fourteen seasons, and never once caught. Feel that calf.', 'I am prey, at the Court. It is steady work.', 'Today is the last. The knee. There is to be a dinner.', 'I should like one person at the finish who is there for me.'],
    yes: 'I will be at the finish.', no: 'I do not care for running.',
    steps: [
      { do: 'listen', who: ['lady_scent', 'ivo_velvet'], at: 'antler_court', where: 'way', label: 'Find a place behind the riders', lines: [['ivo_velvet', 'He is slower than last year.'], ['lady_scent', 'Then ride slower.'], ['ivo_velvet', 'And when he stops?'], ['lady_scent', 'Then we are only some people in a room.']] },
      { do: 'hold', who: 'noll_fairweather', at: 'antler_court', where: 'way', sec: 26, spare: true, label: 'Stand by Noll, and strike nobody', lines: ['I have lost them! I am only getting my breath. Do not help.', 'Not a sound! They have no idea.', ['it', 'They stand all round him, and look at the ceiling until he can run again.']] },
      { do: 'lead', who: 'noll_fairweather', at: 'antler_court', where: 'way', to: 'end', ahead: true, label: 'Run with Noll, to the finish', lines: { up: 'Keep up! If you can!', on: ['That arrow has been in my arse since year six. Nobody mentions it.', 'Hear that horn? That is a viscount, losing me.'], fear: 'Those are not ours! Those bite!', out: 'Never once! You saw it. Never once.' } },
      { do: 'choose', at: 'antler_court', title: 'Was it close?', lines: ['Tell me honestly. Was it close?'], opts: [
        { name: 'Very close', line: 'He has never once been caught.', usual: true },
        { name: 'They let you go', line: 'They have ridden slower for years. He asked.', flag: 'f_prey_told', say: [['it', 'He looks at his legs for some time. They are very good legs.']], end: ['Not a word to the viscounts. They have nobody else.'], hour: 'Early. I have to look as if I trained.', book: 'Noll Fairweather still runs for the Court, on one knee, and looks over his shoulder with horror. He says that they need it.' } ] } ],
    end: ['I thought so.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Fourteen Seasons', slot: 'legs', text: 'Never once caught. The seat has been mended, at night, by somebody with very good manners.' } },
    hour: 'Early. I still wake up for it.', after: ['They have asked me whether I know anybody. You have good knees.'], book: 'The Court has not ridden out since. They sit at the long table with the window open, and listen for him.' },

  // The light at Lanternrest failed for one breath on Monday, and since then the baker can bake.  Leaves: one is for the one while one reads, and for the other an hour later.  A comedy of a marriage, and then the bill.  (First of the dark: here one learns what one breath costs. The rule of the town, from the side of somebody it did not protect.)
  // Believed: something has eaten the husband.  True: it has changed them, one for one, and is keeping count. The new one is kind. He saw bread once, from below.  Who is right: two readers, two answers; and Ned himself asks only whether he is good to her.
  { id: 'f_bread', name: 'The Bread Has Been Good', by: 'dot_mault', at: 'lantern_eaves',
    offer: ['Taste that. It is good, is it not?', 'My husband cannot bake. He fell in the dough once. We sold it.', 'On Monday the light went out, for one breath. Now he bakes, and whistles.', 'I want mine back. He was a pig. He was mine.'],
    yes: 'Where was he standing?', no: 'It is very good bread.',
    steps: [
      { do: 'carry', what: 'v_lantern', name: 'the lowest lantern', rule: 'lit', at: ['black_wood'], where: 'gate', to: 'end', label: 'Carry a light down to where he stood', lines: { up: 'It comes off its hook very unwillingly.', hurt: 'It is out. Something has stepped closer.', out: 'Somebody is sitting in the dark, with a hand over his eyes.' } },
      { do: 'meet', who: 'ned_mault', at: ['black_wood'], where: 'end', label: 'Speak to the man in the dark', lines: ['Is that Dot\'s light? Take it away. My head hurts.', 'There is nothing to drink down here. I have been sober since Monday.', 'It is one for one. If I go up, he comes down.', 'Is he good to her?'] },
      { do: 'choose', at: 'lantern_eaves', title: 'One for one', lines: [['other_ned', 'Give me the lantern. It hangs by the door. The dough is rising.'], ['other_ned', 'Somebody should be there at four.']], opts: [
        { name: 'Bring her husband up', line: 'The other one has taken off his apron already.', usual: true, flag: 'f_ned_up', say: [['ned_mault', 'Dot? I could eat.'], ['dot_mault', 'There is bread. Eat it while it lasts.']] },
        { name: 'Leave him down there', line: 'One of them gets up at four. The other sits down there, sober.', flag: 'f_ned_down', say: [['other_ned', 'Would you like the rye, or the white?'], ['dot_mault', 'He asked me. Did you hear that? He asked.']], end: ['He gets up at four. I lie there, and listen to him whistle.'], hour: 'Four in the morning. He is up, and I cannot sleep.', book: 'Some nights Dot Mault puts a bottle on the lowest step. In the morning it is empty, and it has been washed.' } ] },
      { do: 'wait', places: 1, label: 'Let the dough rise' } ],
    end: ['He has burnt the lot. I had two slices.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Monday\'s Rye', slot: 'offhand', text: 'Baked by somebody who had only ever heard about bread. It will stop an axe.' } },
    hour: 'Four in the morning. Somebody ought to be up.', after: ['Two slices. No, I have not asked. Are you asking?'], book: 'The bread is bad again. Dot Mault eats two slices of it every morning, and says nothing.' },

  // One has to tell the bees when their master dies, and for four years his widow has not found the moment.  Leaves: very quiet.  A custom, and what it is for. Closed to jokes.
  // Believed: it is the bees who do not know.  True: she has never heard anybody say it. One says it oneself, hive by hive, and how one says it is up to whoever says it.
  { id: 'f_bees', name: 'Nobody Has Told the Bees', by: 'marjoram_bright', at: 'lantern_eaves',
    offer: ['Not so near. They think that he is only out.', 'When the master dies somebody has to tell the bees. Else they go.', 'It has been four years. I have not found the moment.', 'You have a calm sort of face. Would you?'],
    yes: 'I will tell them.', no: 'They should hear it from you.',
    steps: [
      { do: 'order', label: 'Do it properly, one thing after another', things: ['l_gaolers_key', 'p_apiary', 'h_armour_stand'], rhyme: ['marjoram_bright', 'Take the house key. Knock on the old hive. Then take his hat.'] },
      { do: 'find', what: 'p_apiary', n: 3, where: 'side', as: 'touch', label: 'Tell the bees: {n} of {of}', lines: [['hero', 'He is dead.'], ['marjoram_bright', 'Say it again. A little louder. For the ones at the back.'], ['hero', 'Your master is dead.']], then: [['it', 'For one breath there is not a sound in any of the hives.'], ['marjoram_bright', 'Oh.']] },
      { do: 'choose', title: 'She is still standing there', opts: [
        { name: 'Say it once more', line: 'This time not to the bees.', usual: true, say: [['hero', 'He is not coming back.'], ['marjoram_bright', 'No.']] },
        { name: 'Give her the hat', line: 'You have it under your arm.', say: [['marjoram_bright', 'It still smells of him. Smoke, and lime.']] } ] } ],
    end: ['They have gone back to work. I said that I would sit a while.'],
    pay: { gold: 1, xp: 1, thing: { name: 'His Hat, Off the Nail', slot: 'helm', text: 'Straw, with a bee in the band. It was in the way, she says. It has been in the way for four years.' } },
    hour: 'As soon as it is warm. They are up, so I am up.', after: ['Half a pound? It is a little salt, this year.'], book: 'The bees have stayed. Beside Marjoram Bright\'s door there is a nail with nothing on it.' },

  // An old man who has never been clean wants one lantern put out, so that his daughter can come close enough to say good evening.  Leaves: whichever one takes, one wishes one had taken the other.  Third of the Marrables, third of the dark. The rule of the town, from the side of somebody it shuts out.
  // Believed: it is one lantern.  True: one breath has already cost them a baker (f_bread), and this will be longer. In the dark she tells him the truth about the shoes; in the light she says that they fit. The price is said before one is asked to pay it, and whoever puts it out hears who has come back in the wright's place.
  // Many lines, because two evenings are written; whoever plays it hears seventeen or eighteen.
  { id: 'f_evening', name: 'One Lantern Less', by: 'hob_marrable', at: 'lantern_eaves', need: { done: ['f_house', 'f_bread'] },
    offer: ['I have had a wash.', 'My girl is down there, where the light stops. You can see the shoes.', 'She cannot come into the light. The wood has hold of her hand.', 'One lantern out. As long as it takes to say good evening.'],
    yes: 'Come. Ask the wright.', no: 'It is not mine to put out.',
    steps: [
      { do: 'listen', who: ['thessaly_glim', 'hob_marrable'], label: 'Hear him ask the lantern wright', lines: [['thessaly_glim', 'Never ask me to put one out.'], ['hob_marrable', 'I am not asking.'], ['thessaly_glim', 'Last time it was one breath, and it took the baker.'], ['thessaly_glim', 'Somebody will pay for it. And now I shall go and look at the moon.'], ['hob_marrable', 'There is no moon.'], ['thessaly_glim', 'Then I shall be some time.']] },
      { do: 'choose', title: 'One lantern, one good evening', lines: [['it', 'It hangs at the height of a hand, and hums a little.']], opts: [
        { name: 'Put it out', line: 'They will meet. Somebody else will find out what it cost.', flag: 'f_lantern_out', say: [['hob_marrable', 'Good evening.'], ['tansy_marrable', 'Good evening, Father. They pinch.']],
          steps: [{ do: 'hold', what: 'v_lantern', sec: 24, quiet: true, label: 'Stand by the dark lantern', lines: ['It is dark. You can hear how large the wood is.', 'Something goes by on the stair. It is in no hurry.', 'It burns again. Two shoes stand in the light, for him to let out.'], then: [['it', 'The wright comes back from the moon. She whistles the baker\'s tune.']] }],
          end: ['Half a thumb, across the toes. I can do half a thumb.'], hour: 'Any dusk at all. I sleep so well now.', book: 'Hob lets the shoes out a little every week, and then they have to be tried. The lantern wright whistles now. She never used to.' },
        { name: 'Let it burn', line: 'He can speak to her from the rail. She has always heard him.', usual: true, flag: 'f_lantern_lit',
          steps: [{ do: 'stay', who: 'hob_marrable', sec: 16, label: 'Stand at the rail with him', lines: [['hob_marrable', 'Good evening.'], ['tansy_marrable', 'Good evening, Father.'], ['hob_marrable', 'Do they fit?'], ['tansy_marrable', 'They fit.']] }, { do: 'wait', places: 1, label: 'Leave them the rest of the evening' }] } ] } ],
    end: ['She stood there until it got light. So did I.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Clean Shirt', slot: 'chest', text: 'He bought it for that evening. The pins from the shop are still in it.' } },
    hour: 'Dusk. I am up the ladder by then.', who: 'thessaly_glim', after: ['I have had another wash. The brook has asked me to stop.'], book: 'Every evening two shoes stand at the edge of the light, and an old man at the rail tells them about his day.' },
];
