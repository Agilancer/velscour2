// The Shattered Sky: eighteen quests, eight in Cloudharbour and ten at halts and by things that lie about. How one is written down: docs/QUESTS.md; what is true: docs/STORY.md (letter 10); the places and the people: docs/briefs/sky_cards.md.
// What the book is about: a prayer is mostly something small that a neighbour could do; an angel would sooner be a scarecrow than be asked; and a town that has to stay level can carry anything, if it moves together.
//
// The gags.     What goes over the rail lands on somebody (boots, anchors, an uncle) · Small Dutch gets lighter (the ear by the stove, the scales, the hen) · Gamaliel talks in his sleep and the wrong people get up.
// The chains.   Amiel, who has three wings and changes the subject: y_scare (Crowfield) > y_feathers > y_quilt. In the first he will not come in, in the second he carries sacks, in the third he answers a question.
//               The tailor and his boy: y_oak (Gallows Road) > y_moneyback.   The anchor: y_anchor (Forsaken Wilds) > y_fluke.   The caller of numbers: y_number (Frozen Ossuary) > y_queue.   Temperance Dram, who weighs everybody: y_weight > y_wish; she is in y_tea and y_fluke as well.
// For other books.   flag y_davy: Temperance Dram has read that her brother Davy (nine, four stone one) climbed down a mooring rope to the sea fifty years ago of his own accord, and that he got there: his last wish is signed D. Dram, able seaman. He is fifty-nine, alive, and in the Seas, and somebody may meet him.
//                    flag y_verse_kept: Hannah Pike was read only half of her daughter's line.
//                    flag y_went_down: a whole town went down a mile and up again for one cup of tea. In the castle that is worth a sentence, when somebody asks how a hundred people should ever do a thing together.
//                    flag y_lantern: where the gold light was, the nine decks hang out a lantern and take turns. It is the first watch in this world that is kept by a list. Nobody up there makes anything of it. Nor should you.
//                    flag y_abner or y_albert: what Martha Dunnock was told; y_fluke: whoever stands at the gate of the Forsaken Wilds afterwards has come down nine miles of chain.
// Theobald Croft and Colm Ottery, on two islands that have drifted apart, want something of each other and not of the hero. Whoever has a good idea may have them.
// Refused, so that nobody writes them again: the lamp whose keeper has died and does not know · an angel who wants his wing back · a wish that comes true the wrong way round · the last honest pirate · a hen that lays gold · the mayor is found to be alive · a bride on a cloud · a boy who wants to fly.

export const PEOPLE = {
  // ---- Cloudharbour (not built yet; `is` says which keeper each of them will be)
  temperance_dram: { name: 'Temperance Dram', job: 'Ballast clerk', look: 'woman of fifty-six, narrow, very upright, grey dress with sleeve guards, a pencil behind each ear, a brass weight on a ribbon round her neck', k: 'worker', model: 'folk_agatha', is: 'npc_captain',
    say: ['You are two pounds up. Is that new iron, or is it pie?', 'Nobody weighs nothing. I have had people try.', 'Dutch is four ounces light. Somebody find the ear.'] },
  zadok_sill: { name: 'Zadok Sill', job: 'Undertaker', look: 'man of sixty, long and stooped, black coat gone green, holds his forearms a little forward even when there is nothing on them', k: 'worker', model: 'folk_halric',
    say: ['It is only a hatch. You must not make too much of it.', 'I say a few words. The wind has most of them.'] },
  cornelius_gusset: { name: 'Cornelius Gusset', job: 'Tailor of parachutes', look: 'man of sixty-five, round, plum waistcoat, pins down the lapel in ranks, wears one of his own packs even at table', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['Arms out. No, as if you were falling. Charming.', 'Money back if it fails. I painted the sign myself.'] },
  abner_fluke: { name: 'Abner Fluke', job: 'Anchor smith, from habit', look: 'man of fifty, broad, burnt forearms, leather apron, a small neat number stamped into everything he owns, his spoon too', k: 'worker', model: 'folk_dain',   // no `is`: he goes away at the end of y_fluke, so the town's smithy must be somebody else's
    say: ['Do not ask what it is for. It is for the trade.', 'My father made anchors. He had a harbour.'] },
  tabitha_roost: { name: 'Tabitha Roost', job: 'Hens, on strings', look: 'woman of fifty-five, wide skirts, three dozen strings tied to her belt with a hen at the end of each, one more hen on her hat', k: 'merchant', model: 'folk_zahra',
    say: ['They do not fly. They only forget where the floor is.', 'Sit. Not you. Oh, very well, you too.'] },
  thomasin_gull: { name: 'Thomasin Gull', job: 'Prayer fisher', look: 'woman of fifty, square, oilskins, crumbs of sealing wax on her sleeves like fish scales, a landing net twice her own length', k: 'merchant', model: 'folk_nell', is: 'npc_enchant',
    say: ['Wet ones weigh more. I do not cheat, I only mention it.', 'They burn with hardly any smoke. You would think there was nothing in them.', 'The small ones go through the net.'] },
  reuben_tapp: { name: 'Reuben Tapp', job: 'Gas fitter', look: 'man of forty-eight, mild, thin hair combed for somebody, a cold pipe in his mouth, a spanner on a ribbon', k: 'worker', model: 'folk_quill', is: 'npc_gems',
    say: ['Eight bags I fill. The ninth was full when I came. I leave it.', 'Do not strike that here. Nor that. Thank you.'] },
  lavinia_bight: { name: 'Lavinia Bight', job: 'Knot woman', look: 'woman of forty-five, lean, rope burns round both wrists like bracelets, hair in a bowline, boots laced to the knee', k: 'worker', model: 'folk_rowena', is: 'npc_socket',
    say: ['Over, round, through. The rest is talk.', 'If it holds, I tied it.'] },
  beryl_tunn: { name: 'Beryl Tunn', job: 'Landlady of the Cloudy Tankard', look: 'woman of thirty-eight, tall, sleeves rolled, carries her tray on the arm like a shield, and it has dents', k: 'merchant', model: 'folk_bess', is: 'npc_gamble',
    say: ['Teeth go in the jar by the door. Take any that fit.', 'We close when somebody wins.'] },
  burl_bramley: { name: 'Burl Bramley', job: 'Fights from nine till ten', look: 'huge man of forty with a tender face, knuckles in clean bandage, takes his hat off before he hits anybody', k: 'worker', model: 'folk_ulf',
    say: ['Nobody gets hurt. Much. We have a list.', 'My wife thinks that I drink.'] },
  small_dutch: { name: 'Small Dutch', job: 'Fights from ten till eleven', look: 'small man of fifty, clerk by day, two teeth and an ear gone since spring, his spectacles in a tin for safety', k: 'worker', model: 'folk_tomas',
    say: ['Hold my spectacles. I have nothing left to hang them on.', 'I had never been in a fight before this one.'] },
  oswald_skim: { name: 'Oswald Skim', job: 'Cook', look: 'big man of forty, wet to the elbows and not even warm, apron down to his boots', k: 'worker', model: 'folk_bjorn', is: 'npc_alchemist',
    say: ['Everything here boils. Nothing here cooks.', 'The potatoes have been in since Sunday. I am hopeful.', 'A pirate fell in the soup. He complained that it was cold.'] },
  letitia_oddy: { name: 'Letitia Oddy', job: 'Came up for a christening', look: 'tiny woman of eighty, in her travelling hat, a packed bag beside her chair', k: 'old', model: 'folk_hilda',
    say: ['I only came up for the christening. He is thirty-four now.', 'They tell me there will be a boat.'] },
  // ---- from higher up
  amiel: { name: 'Amiel', job: 'Down for the evening', look: 'man of no age, tall, thin, beautiful posture, somebody\'s old coat with straw in the cuffs, three grey wings folded away under it, spotless bare feet', k: 'church', model: 'folk_ferris',
    say: ['Good evening. How very well you are looking.', 'I am not stopping. I have not been stopping since the harvest.'] },
  oriphel: { name: 'Oriphel', job: 'Comes for the sacks, drunk', look: 'small stout angel, five wings, a porter\'s leather cap, a sack hook, a bottle of altar wine in the sack, looks at nobody\'s face', k: 'church', model: 'folk_gorm',
    say: ['They used to ask us for things. We had that stopped. I drink, now.', 'I heard every one of you. I put a pillow over my head.', 'Do not tell me your name. I should hear it.'] },
  aurion: { name: 'Aurion', job: 'Kept the light on', look: 'very tall old man, sitting, a gold coat gone at the elbows, one wing left, the hands of a stoker', k: 'old', model: 'folk_edric',
    say: ['I was only resting my eyes.', 'Is somebody in?'] },
  gamaliel: { name: 'Gamaliel', job: 'Caller of numbers', look: 'cherub: an old bald toothless head between two small wings, in a starched collar, a brass bell under it', k: 'old', model: 'folk_quill',
    say: ['Next. No. I was only clearing my throat.', 'I would shrug, but you see how it is.'] },
  cosmo_spurling: { name: 'Cosmo Spurling', job: 'Deck One, and complains', look: 'mean narrow man of fifty in a fur collar, a telescope for looking into other people\'s windows, a speaking trumpet for telling them', k: 'merchant', model: 'folk_varric',
    say: ['I can hear you breathe. Do it on your own deck.', 'I threw a pot at the watch. It missed. Some peasant will have it.', 'Dead people ought to be dropped at night. I was having my egg.'] },
  near_star: { name: 'The Nearest Star', job: 'Listening', look: 'a soft round light twelve metres across, with one heavy lid', k: 'old', model: 'npc_chorus',
    say: ['Do go on.', 'No, no. I was not asleep.'] },
  // ---- who fell, and who was underneath
  rupert_gusset: { name: 'Rupert Gusset', job: 'Customer number thirty-one', look: 'man of thirty, silk harness over a good waistcoat, oak leaves in his hair, barefoot, walks as if the ground might be taken away', k: 'merchant', model: 'folk_finn',
    say: ['I know them all by their boots. I had the time.', 'I walk everywhere now. It is wonderful.', 'Do not look up. Something always comes.'] },
  martha_dunnock: { name: 'Martha Dunnock', job: 'Six acres and a chain', look: 'short strong woman of sixty, sleeves rolled, clothes pegs down the front of her apron where the buttons were, hands red from washing', k: 'worker', model: 'folk_greta',
    say: ['It is good ground. Nothing else ever stayed in it.', 'I told one goblin where to put his spear. He still walks oddly.', 'That is the third leg this month. I put them by the gate.', 'A head went over, shouting numbers. The churchyard got up for nothing.'] },
  hettie_barley: { name: 'Hettie Barley', job: 'What is left of a farm', look: 'thin quick woman of sixty-eight, a man\'s coat, a ladle through her belt, always looks past you at the field', k: 'old', model: 'folk_marta',
    say: ['Jem says leave him be. Jem says that about the roof.', 'That was somebody\'s uncle, through the roof. Dead, but in a good suit.', 'A head flew over and shouted eleven. Grandfather got up. He wanted breakfast.'] },
  jem_barley: { name: 'Jem Barley', job: 'Says leave him be', look: 'large man of seventy on an upturned bucket, pipe, deaf when it suits him', k: 'old', model: 'folk_tobin',
    say: ['He is a scarecrow. They stand. It is most of the work.', 'He wishes me good evening. I let him.'] },
  // ---- on the ways between
  nathaniel_tompion: { name: 'Nathaniel Tompion', job: 'Master gunner', look: 'man of seventy, blue powder scars down one cheek, reading glasses on a string, wool in his left ear', k: 'guard', model: 'folk_tobin',
    say: ['What? No. The other ear.', 'The long ones I read at night. The short ones are worse.', 'They shout that they will eat my heart. I shout: what?'] },
  hannah_pike: { name: 'Hannah Pike', job: 'Has been to the office', look: 'woman of fifty-two, hat pinned down for weather, walking boots worn flat, a letter case under her arm', k: 'merchant', model: 'folk_ysabet',
    say: ['Twenty-six. You would think it was eggs.', 'I have been there seven times. They have a very good carpet.'] },
  brother_herbert: { name: 'Brother Herbert', job: 'Novice, and the floor', look: 'man of twenty-two, habit white with stone dust, chalk behind his ear, a trowel where the beads should hang', k: 'church', model: 'folk_cael',
    say: ['The refectory is next. They have been eating over a cloud.', 'We were forty once. Do not look down. That is how the others noticed.'] },
  father_anselm: { name: 'Father Anselm', job: 'At prayer', look: 'man of eighty-four, kneels bolt upright over nothing at all, habit darned many times at the knee, bright amused eyes', k: 'church', model: 'folk_zebulon',
    say: ['Do come in. Mind nothing. I mean that as it stands.', 'You get used to the view.'] },
  edith_medlar: { name: 'Edith Medlar', job: 'In the queue', look: 'woman of seventy in her burial best, good gloves, a ticket pinned to her collar, one foot always on a chalk mark', k: 'old', model: 'folk_agnes',
    say: ['One step a year. Once it was two. There was cheering.', 'I am not pushing. I am leaning.', 'The man in front died of plague. He coughs, out of habit.'] },
  arnold_medlar: { name: 'Arnold Medlar', job: 'Also in the queue', look: 'man of seventy, burial suit, hat in both hands, moves from one foot to the other and back', k: 'old', model: 'folk_quill',
    say: ['I never could stand still. I have been practising.', 'Mind the cord.'] },
  mister_teasel: { name: 'Mister Teasel', job: 'The gentleman behind', look: 'very correct man of sixty, rolled umbrella, the two coins pushed up on his forehead like spectacles', k: 'royal', model: 'folk_halric',
    say: ['After you. No, I insist. It is how it works.', 'I know the back of her hat. It is a very good hat.', 'A knight pushed in once. We passed him to the back. Piece by piece.'] },
  madge_farthing: { name: 'Madge Farthing', job: 'Ballads, a penny', look: 'hoarse woman of sixty, striped shawl with ballad sheets pinned all over it like washing, sits with her back to the road', k: 'merchant', model: 'folk_ilse',
    say: ['A penny plain. Twopence with a murder.', 'Do not yawn. It is catching, and it is a long way across.'] },
  theobald_croft: { name: 'Theobald Croft', job: 'Has half a wall', look: 'red-faced farmer of sixty with a hedge knife, stands with his nose over the edge of his island', k: 'worker', model: 'folk_dain',
    say: ['The other half of that wall is over there, on Ottery.', 'He has my ladder. I can see it from here.', 'Twenty years I told him to cut that hedge. Now whom do I tell?'] },
  colm_ottery: { name: 'Colm Ottery', job: 'Has the other half', look: 'thin farmer of sixty, a ladder over his shoulder that he never puts down, squints across at the next island', k: 'worker', model: 'folk_quill',
    say: ['I keep his ladder dry. He has not asked.', 'When we swing back I shall cut the hedge. A foot. No more.'] },
};

export const HALTS = {
  cloudharbour: [{ who: 'cosmo_spurling', act: 'argue' }],
  gallows_road: [{ who: 'rupert_gusset', act: 'warm', when: { done: ['y_oak'] } }],
  crowfield: [{ who: 'hettie_barley', act: 'stir' }, { who: 'jem_barley', act: 'warm' }],
  forsaken_wilds: [{ who: 'martha_dunnock', act: 'lift' }, { who: 'abner_fluke', act: 'sit', when: { done: ['y_fluke'] } }],
  sky_lanes: [{ who: 'nathaniel_tompion', act: 'read' }, { who: 'hannah_pike', act: 'stand' }],
  islands_adrift: [{ who: 'theobald_croft', act: 'point' }],
  titan_wake: [{ who: 'colm_ottery', act: 'peer2' }],
  cloudbreak_cloister: [{ who: 'brother_herbert', act: 'chip' }],
  pearl_gates: [{ who: 'edith_medlar', act: 'stand' }, { who: 'mister_teasel', act: 'stand' }, { who: 'gamaliel', act: 'stand', when: { done: ['y_number'] } }],
  astral_plane: [{ who: 'madge_farthing', act: 'sing' }],
};

export const QUESTS = [
  // ================================================================ below: who fell out of the sky
  // In an oak full of hanged men hangs one who is alive, in a parachute, and the pallbearers are on their way for him.  Leaves: one laughs, and stops at the last two words.  A comedy of manners on a gallows.
  // True: his father sews every parachute shut with one row too many, out of care, and none has ever opened; number twenty-seven lies in the ditch.  Believed: no news from thirty customers is good news.
  { id: 'y_oak', name: 'Not With These Gentlemen', by: { thing: 'v_oss_sail', where: 'way', line: 'A man hangs in a parachute. The others in this tree have rope.' }, at: 'gallows_road',
    offer: [{ who: 'rupert_gusset', say: 'Excuse me. I am not with these gentlemen.', act: 'wave' }, ['rupert_gusset', 'Somebody has had my boots. I do not blame them. I was hanging.'], ['rupert_gusset', 'Now the pallbearers are coming, and they bury whatever hangs.'], ['rupert_gusset', 'Would you talk to them, while I see to these straps?']],
    yes: 'I will talk to them.', no: 'I am in a hurry.',
    steps: [
      { do: 'hold', who: 'rupert_gusset', sec: 30, of: ['hook_pallbearer', 'hookjaw'], where: 'way', label: 'Keep the pallbearers off him', lines: ['The crows had started on my left. I had to keep talking.', 'I am quite well! Tell them that I am quite well!', 'My father sold thirty of these. Nobody wrote back. So I jumped.'] },
      { do: 'find', what: 'v_satchel', where: 'side', as: 'open', label: 'Look at the pack in the ditch', lines: ['A pack like his, years old, in the mud. Every stitch has held.'] },
      { do: 'lead', who: 'rupert_gusset', to: 'end', label: 'Bring him off the road', lines: { up: 'So that is number twenty-seven. I had so hoped to meet him.', on: ['Money back if it fails. It says so on the sign.'], fear: 'I should like to go back up the tree.', out: 'Mine did open, you know.' }, then: [['hero', 'When?'], ['rupert_gusset', 'On the oak.']] } ],
    end: [['rupert_gusset', 'If you are ever up there, tell him that it opened.'], ['rupert_gusset', 'I am walking home. As far as the ground goes.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ring of a Rip Cord', slot: 'ring', text: 'He pulled it the whole way down. It is in perfect order.' } },
    who: 'rupert_gusset', hour: 'Any hour, so long as I can stand on it.', after: [['rupert_gusset', 'They nod to me now, when the wind is right.']], book: 'Rupert Gusset is walking home to a town in the sky. At every oak he takes off his hat to the tenants.' },

  // A widow on the heath has an anchor in her barn; its chain goes up into the clouds, and every evening somebody up there pulls back.  Leaves: a hand on the mouth.  A love story with nine miles in it.
  // True: it is a lonely smith, whose first anchor it is that ever held.  Believed: it is Albert, who dug wells, and with whom two tugs meant that he was all right. She cannot read; we can.
  { id: 'y_anchor', name: 'Mind the Sheets', by: 'martha_dunnock', at: 'forsaken_wilds',
    offer: ['Mind the chain. I have only just hung out the sheets.', { say: 'It came through the barn three years ago. It goes all the way up.', act: 'point' }, 'Every evening I pull it twice. And every evening it pulls back.', 'Only tonight the goblins want the iron. Would you stand by while I pull?'],
    yes: 'Pull. I will stand here.', no: 'Another evening.',
    steps: [
      { do: 'hold', who: 'martha_dunnock', sec: 40, of: ['goblin_sapper', 'goblin_drummer'], where: 'gate', label: 'Stand by her while she pulls', lines: ['Two tugs. Now I wait. My Albert was never quick.', 'Not the pillowcases!', 'Two tugs, from down the well. It always meant: I am all right.'] },
      { do: 'letter', from: 'Let down on a chain, on a hook', hand: 'neat', on: [['it', 'A strip of tin comes rattling down the chain. There is writing on it.']], text: 'To whoever is down there. I have made two hundred and twelve of these, and yours is the first that ever caught. I pull twice so that you know that I know. It seems to be good ground. Is there anything you need? I have only anchors. A. Fluke, smith, Cloudharbour, Deck Four.' },
      { do: 'choose', title: 'What does it say?', lines: [['martha_dunnock', 'I never learnt to read. What does Albert say?']], opts: [
        { name: 'Read it as it stands', line: 'There is a smith on the other end. It was never Albert.', usual: true, flag: 'y_abner', say: ['Two hundred and twelve. Has he nobody who tells him to stop?'], end: ['I shall pull three times tonight. Let him wonder.', 'What do I say to him? I was only ever married to the one.'], book: 'Martha Dunnock pulls three times now. The third is for: is it cold up there.' },
        { name: 'Say that it is from Albert', line: 'She will pull twice tonight, and sleep.', flag: 'y_albert', say: ['He never could write.', 'They will have taught him. He always wanted to learn.'], end: ['He asks if there is anything I need. Fancy.', 'He never asked me that.'], book: 'Every evening Martha Dunnock tells the chain what the day was like. It agrees with her. Albert never used to.' } ] } ],
    end: ['I shall pull three times tonight. Let him wonder.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Clothes Peg', slot: 'ring', text: 'It held one corner of a sheet. On the other end of that line there was a town.' } },
    hour: 'Evenings. I have to be by the chain in any case.', after: ['Do you suppose he gets plums up there? I could send plums.'], book: 'Martha Dunnock pulls three times now.' },

  // An old woman cannot eat while the scarecrow stands out there, because he wishes people good evening.  Leaves: warm hands.  A fairy tale with soup.
  // True: he is an angel who could not bear to be asked any more and went where nobody asks; and he hears the one prayer that is said for him, every night, by her.  Believed: he is a madman, or straw.
  { id: 'y_scare', name: 'Soup for a Scarecrow', by: 'hettie_barley', at: 'crowfield',
    offer: ['Our scarecrow has got cinders in his hat again.', 'Jem says leave him be. But a scarecrow does not wish you good evening.', 'Four years he has stood there. I pray for him every night.', 'Take him his soup. The crows never let me past. Look at my ankles.'],
    yes: 'Give me the soup.', no: 'I have my hands full.',
    steps: [
      { do: 'hold', who: 'amiel', where: 'way', sec: 35, of: ['crow_coat', 'rook_nurse'], label: 'Hold off the crows while he eats', on: [['amiel', 'Good evening. I am a scarecrow. Is that soup? Behind you.']], lines: ['Nobody asks a scarecrow for anything. You have no idea how restful that is.', 'Mind the big one! She has five eggs, and she is always cross.', 'Only she asks. Every night: let him come in. I hear it.'], then: [['hero', 'Then come in.'], ['amiel', 'Look, a crow has brought me an eye. How very thoughtful.']] },
      { do: 'slay', foe: 'rook_nurse', name: 'The Big One', title: 'Five Eggs, No Patience', trait: 'grows', with: 'crow_coat:2', where: 'way', size: 1.5, label: 'She does not want him to go', rise: 'He is ours! Four years, and he never once said no!', fall: 'My eggs. Somebody sit on my eggs.' },
      { do: 'lead', who: 'amiel', to: 'gate', label: 'Bring him to the fire', lines: { up: 'I only came down for the evening, you know.', on: ['Do I knock? I have only ever been the one who listens.'], fear: 'Oh dear. Do excuse us.', out: 'I should like to sit down. I have not asked for anything before.' } } ],
    home: true, end: ['Two bowls. And he thanked the spoon.', 'He has three wings under that coat. Jem says not to mention it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Old Coat, Let Out', slot: 'shoulders', text: 'Hettie hemmed the slits in the back. She counted, and said nothing, and hemmed the third one too.' } }, flag: 'y_came_in',
    hour: 'Supper. I always make for one more.', after: ['He dries the plates. He will not be told that they are dry.', 'He sits on five eggs all night. He says that he gave his word.'], book: 'There is one scarecrow fewer in Crowfield. He sits in the kitchen on five eggs, and nobody has liked to ask him what comes next.' },

  // The head of an old cherub lies in the snow and has stopped in the middle of a number; somebody was next.  Leaves: one would like to sit down.  A ghost story told by an official.
  // True: the one who was next left the queue to look for him, lies down here, and gets up when she is called. He has called numbers for a thousand years and has never seen anybody let in.  Believed: he only wants to go home.
  { id: 'y_number', name: 'Forty-One Thousand and', by: { thing: 'p_snow_a', where: 'way', line: 'A round hole in the snow. At the bottom of it somebody is snoring.' }, at: 'frozen_ossuary',
    offer: [['gamaliel', 'Forty-one thousand and. What? Who is that?'], ['gamaliel', 'I call the queue for heaven. I fell down here before I had finished.'], ['gamaliel', 'I shout when I wake, and down here the dead get up for it.'], ['gamaliel', 'Carry me, would you? Softly. I am only a head.']],
    yes: 'I will not wake you.', no: 'Sleep on.',
    steps: [
      { do: 'carry', what: 't_fallen_head', name: 'Gamaliel, asleep', rule: 'asleep', where: 'way', to: 'end', label: 'Carry him, and do not wake him', lines: { up: 'A bald old head, a starched collar, two wings. He is asleep again.', hurt: 'Eleven! Twelve! Oh. I beg your pardon.', out: 'He opens one eye.' } },
      { do: 'slay', foe: 'pale_dowager', name: 'Forty-One Thousand and Six', title: 'Next in line', trait: 'polite', where: 'end', rise: 'Is it my number? Six hundred years behind a man who hummed!', fall: 'Thank you. I had begun to wonder.', label: 'Somebody in her burial best has got up', then: [['gamaliel', 'And six. That was she. She came down to look for me.'], ['gamaliel', 'Six hundred years in the queue, and always so nicely dressed.'], ['gamaliel', 'I only call them. I have never seen anybody let in.'], ['gamaliel', 'Send me up by post, would you? The right way up.']] } ],
    end: [['gamaliel', 'I have told the whole queue. I shouted it. They took it very well.'], ['gamaliel', 'They are still standing there.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Ticket 41,006', slot: 'amulet', text: 'Folded and unfolded until it was as soft as cloth. It was next.' } },
    who: 'gamaliel', hour: 'Nights. I shall be awake. You will hear it if I am not.', after: [['gamaliel', 'Do I snore? Nobody has ever liked to say.']], book: 'Gamaliel went up by post, this side up. He woke twice on the way, and two graveyards had to be settled again.' },

  // ================================================================ the Sky Lanes (only at the gate and in what is fought: src/live/skyship.js has a clock of its own)
  // The gunner rams his shot home with prayers, reads each one out first, and would sooner use the pirates' paper.  Leaves: one looks at one's hands.  A war story.
  // True: theirs are prayers as well, about us; and whoever carried this one is among those that were cut down for it.  Believed: paper is paper. He stands by the stern gun; if he cannot be there when the ship is moored, what he says comes by post.
  { id: 'y_wadding', name: 'Dry Paper', by: 'nathaniel_tompion', at: 'sky_lanes',
    offer: ['Speak up. The guns have killed that ear.', 'We stuff prayers behind the cannonball. There is no other paper up here.', 'I read each one out before I fire it. Somebody should.', 'I would sooner use theirs. Would you bring me dry paper off the pirates?'],
    yes: 'I will bring you paper.', no: 'Fire what you have.',
    steps: [
      { do: 'take', what: 'dry paper', n: 6, of: ['ap_boarder', 'ap_glider', 'ap_whaler', 'ap_monkey'], rate: .6, at: 'sky_lanes', label: 'Dry paper off the pirates: {n} of {of}' },
      { do: 'guardian', at: 'sky_lanes', label: 'See the ship home' },
      { do: 'letter', from: 'Out of a pirate\'s breast pocket', hand: 'shaky', text: 'Let the ironclad not come today. It is Alfie\'s first time over the rail, and he is a gardener. If she must come, then let them aim high. I will not ask for anything else this year. E. Larch, his mother.', then: [['nathaniel_tompion', 'They have prayers as well. Of course they have.'], ['nathaniel_tompion', 'Which of them had this one on him?'], ['hero', 'I did not look.'], ['nathaniel_tompion', 'No. We never do.']] } ],
    end: ['I aim high now. The captain thinks that I am going blind.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Wool for the Left Ear', slot: 'helm', text: 'He took it out to hear you better. He has not put it back. He says that a gunner ought to hear both sides.' } },
    hour: 'When the guns are cold. I can hear a little, then.', after: ['When they come over the rail I ask for Alfie. Nobody has answered yet.'], book: 'The ironclad misses rather often now. Before every broadside an old man leans out and calls for a gardener.' },

  // A mother wants to know what became of her daughter's ship, and the only one who wrote it down is the man who sank it.  Leaves: cold, and a kind of respect one does not want.  A story about an office.
  // True: he knew all twenty-six by name and waited for the end of the verse.  Believed: a monster's ledger is a list of money.
  { id: 'y_forty', name: 'Under J', by: 'hannah_pike', at: 'sky_lanes',
    offer: ['At the office it says: one ship. Crew, twenty-six.', 'They have no names. They were very sorry about the ship.', 'But the man who sank her keeps a book. They say he is exact.', 'My girl was Josie. Would you look under J?'],
    yes: 'I will look under J.', no: 'I cannot promise that.',
    steps: [
      { do: 'guardian', at: 'sky_lanes', label: 'Bring down the man with the book' },
      { do: 'letter', from: 'Out of the Reckoner\'s book', hand: 'neat', text: 'The Patient Margaret. Fourth of March, before breakfast. Twenty-six souls. Amos Crouch, master, wished me good morning. Tobias Reed, cook, had just got it to boil. William and Edwin Tarr, brothers, not speaking, held hands. Josephine Pike, rigger, twenty-two, sang. I waited for the end of the verse.' },
      { do: 'choose', title: 'She asks you to read it out', lines: [['hannah_pike', 'I have not got my glasses. Under J. What does he say?']], opts: [
        { name: 'Read it as it stands', line: 'She sang. And he stood there with the match, and let her finish.', usual: true, say: [['hannah_pike', 'He waited. Then he heard her. Then somebody did hear her.']] },
        { name: 'Stop after: sang', line: 'She need not know that there was time.', flag: 'y_verse_kept', say: [['hannah_pike', 'You have stopped. There is more. I can see that there is more.'], ['hero', 'It is only the date.']], end: ['She sang. He has put down that she sang.', 'I have found my glasses. I have not looked. Do not tell me.'], book: 'Hannah Pike goes from door to door with one page. She reads each of them their line, and folds the page over her own.' } ] } ],
    end: ['She sang. He has put down that she sang.', 'There are twenty-five others in here. I had better go round.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Walking Boots, Worn Flat', slot: 'boots', text: 'They have been to the office seven times. After that they went to twenty-five doors.' } },
    hour: 'After the twenty-fifth door. I am at the fourth.', after: ['They all ask the same thing first. Then I read them their line.'], book: 'Hannah Pike goes from door to door with one page. He had every name right. She cannot forgive him that.' },

  // ================================================================ Cloudharbour
  // The town is a hundred and nine pounds too heavy, and the clerk would like that to be a stowaway.  Leaves: one holds one's breath.  A small tragedy among scales.
  // True: the undertaker has told everybody that his wife is buried, and carries her across each time the wind turns, so that the town stays level; and the clerk, who has her weight by heart, never thought of it until she stood before her.  Believed: somebody is hiding. (From the parcel on there is no joke but his own.)
  { id: 'y_weight', name: 'A Hundred and Nine Pounds', by: 'temperance_dram', at: 'cloudharbour',
    offer: ['Stand there. Do not breathe. Thank you.', 'Since Monday we weigh a hundred and nine pounds more than the book says.', 'So there is a stowaway. Find him. Bring him to me by the ear!', 'Not through the hatch. That lands on a farm. We have had letters.'],
    yes: 'I will look for one.', no: 'Not this morning.',
    steps: [
      { do: 'follow', label: 'Look for a hundred and nine pounds', signs: [['h_crates_town', 'Boot prints, over to the east rail. Deep. He was carrying something long.'], ['h_lamp_post', 'And back to the west again, each time the wind turns.'], ['v_oss_haul', 'A trail of sawdust. In it one grey hair, a yard long.']] },
      { do: 'meet', who: 'zadok_sill', label: 'Speak to whoever carries it', lines: ['Mind her head. That is my wife.', { say: 'We drop our dead through that hatch. I have done it for everybody.', act: 'point' }, 'I said that I had done it for her. I only oiled the hinges.'] },
      { do: 'carry', what: 'v_oss_bundle', name: 'a hundred and nine pounds', both: true, who: 'zadok_sill', to: 'house', label: 'The wind has turned. Take her across with him', lines: { up: [['zadok_sill', 'You take the head. I know what the feet are like.'], ['zadok_sill', 'Right across, to the far rail. She used to do it in a temper.']], out: 'There. She was never any trouble. She was a terrible cook.' } },
      { do: 'choose', title: 'A hundred and nine pounds', lines: ['A hundred and nine. That is Euphemia Sill.', 'I had so hoped that it was a stowaway.'], opts: [
        { name: 'Open the hatch with him', line: 'The town is right again. He goes home by himself.', say: [['zadok_sill', 'You take her feet. No. I will take her feet.']], end: ['We hang straight. To the ounce.', 'He has lost a stone himself. I asked him where. He could not say.'], hour: 'When the wind turns. I am up, and I have my hands free.', book: 'The town weighs what it should. When the wind turns, Zadok Sill still walks across, with his arms held out.' },
        { name: 'Write her down as ballast', line: 'He may keep her. She counts as sand.', usual: true, say: ['Ballast, one. Not to be thrown.'], end: ['He asked me whether it could say her name.', 'It is a very narrow column. I managed.'], hour: 'Whenever the wind turns. We are up then anyway.', book: 'When the wind turns, Zadok Sill comes across with his long parcel, and there is always somebody who holds the door.' } ] } ],
    home: true, end: ['We hang straight. To the ounce.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Gloves for Counting In', slot: 'gloves', text: 'White, for the hatch. Worn for everybody in Cloudharbour but one. He took them off for her, so that she should know who it was.' } },
    who: 'zadok_sill', hour: 'Whenever the wind turns. We are up then anyway.', after: ['I weigh him every morning. He has not asked me why.'], book: 'The town weighs what it should.' },

  // The tailor of parachutes has thirty customers and not one complaint, and asks whether his son's opened.  Leaves: one wants to put one's arm round him, and cannot say why not.  A tragedy in haberdashery.
  // True: thirty people are dead of one careful row of stitches. Nobody else need be, either way: the row can be cut. What is asked is only whether he should know.  Believed (by him): they are too happy to write.
  { id: 'y_moneyback', name: 'Money Back If It Fails', by: 'cornelius_gusset', at: 'cloudharbour', need: { done: ['y_oak'] },
    offer: ['Six years, thirty customers, and not one complaint.', 'My boy went down to ask them all the same. He is thorough.', 'You come from down there. You have seen him. Is he well?', 'And did it open?'],
    yes: 'Let me look at one first.', no: 'I will tell you another day.',
    steps: [
      { do: 'find', what: 'v_satchel', as: 'open', label: 'Take one off the rack and look at it', lines: ['Good silk, good cord. And one last neat row, that sews the flap shut.'], then: ['You have an eye! I always put in one more. To be safe.'] },
      { do: 'choose', title: 'He asks whether it opened', lines: [['hero', 'He is well. He is walking.']], opts: [
        { name: 'Say: it opened', line: 'He will never know. Somebody must cut that row, every night.', usual: true, say: ['Of course it did. I made it.'], steps: [{ do: 'find', what: 'v_satchel', where: 'here', n: 3, as: 'cut', label: 'Cut the last row, quietly: {n} of {of}', lines: ['One snip. All sixty yards of it fall out at your feet.'] }, { do: 'wait', places: 2, label: 'His boy is still walking home' }], end: ['My boy is home. He sits up with the finished ones, half the night.', 'I asked if there was anything wrong with them. Not by morning, he said.'], hour: 'Before supper. After supper my boy has the lamp.', book: 'Every evening Cornelius Gusset sews in one row too many. Every night his son takes it out. There has not been one complaint.' },
        { name: 'Say: it opened too late', line: 'In a tree. He will know what he has sewn, thirty times.', say: ['Too late? Then the others. They had no tree.'], steps: [{ do: 'stay', who: 'cornelius_gusset', sec: 12, label: 'Sit with him', lines: ['Thirty.'] }, { do: 'wait', places: 2, label: 'Leave him be for a while' }], end: ['I make umbrellas now. You can open those in the shop.', 'I open every one of them. I stand there until it is open.'], hour: 'Any hour. I count to thirty, and then I begin again.', book: 'Cornelius Gusset makes umbrellas. Thirty names hang on the wall of the shop, and he is asking about for the addresses.' } ] } ],
    end: ['My boy is home.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Parachute, One Row Short', slot: 'chest', text: 'Money back if it fails. Nobody has ever come for the money. That can be read two ways.' } },
    hour: 'Before supper.', after: ['Arms up. You have lost weight. Miss Dram will be pleased.'], book: 'There has not been one complaint.' },

  // A smith who makes anchors for a town in the sky has one that caught, and is told to cut it.  Leaves: one grins for the rest of the evening, or winces first.  A comedy, and the bill for y_anchor.
  // True: whoever was told the truth (y_abner) looks at his feet, and tells him to sit; whoever was told that it was Albert (y_albert) had laid for two, and it is a long evening. He stays either way.  Believed: it is a tree; or, if we lied to her, that this will be dreadful.
  { id: 'y_fluke', name: 'Nine Miles of Chain', by: 'abner_fluke', at: 'cloudharbour', need: { done: ['y_anchor'] },
    offer: ['I make anchors. There is nothing here to hold on to. I know.', 'Two hundred and twelve, and one of them caught. In the evening it pulls.', 'Now we hang crooked by it, and Miss Dram says: cut the chain.', 'Is that somebody, down there? Or is it only a tree?'],
    yes: 'It is somebody.', no: 'I could not say.',
    steps: [
      { do: 'find', what: 'v_creel', as: 'open', label: 'See what has come up on the chain', lines: ['A jar of plums, socks for very big feet, and a jar of goblin.'], then: ['Nobody ever made me pickles before.'] },
      { do: 'order', things: ['v_oss_weight', 'v_bell_tongues', 'v_bell_pigs'], label: 'Hang the other anchors on the far side', rhyme: 'Miss Dram, not looking up: the small one, the long ones, then the heap.', then: [['temperance_dram', 'Straight. I do not say it is allowed. I say it is straight.']] },
      { do: 'stay', who: 'abner_fluke', sec: 12, label: 'Wait with him until it pulls', lines: ['Now. One. Two.', 'I made every link. I could climb down it drunk. I shall have to.'], then: ['What do I say, when I come down a chain?', ['hero', 'Mind the sheets.']] },
      { do: 'wait', places: 2, label: 'Nine miles is a long way down' },
      { do: 'hold', who: 'martha_dunnock', at: 'forsaken_wilds', where: 'gate', sec: 45, of: ['goblin_sapper', 'goblin_drummer'], label: 'Somebody is on the chain. Keep goblins off it', lines: ['Boots! I can see boots! Mind the pillowcases!', 'He is kicking one of them in the teeth! He has only just come!', 'He has come through the sheets. All of them.'] } ],
    end: ['Down. Nine miles, and nowhere to stop. I am sorry about the sheets.', { if: 'y_albert', say: 'She had laid for two. You are not Albert, she said. A long evening.' }, { ifnot: 'y_albert', say: 'She looked at my feet. Too small for the socks, she said. Sit down.' }],
    pay: { gold: 2, xp: 2, thing: { name: 'Number Two Hundred and Thirteen', slot: 'amulet', text: 'The smallest he ever made. It is not for anything. He only wanted you to have something that holds.' } },
    hour: 'Evenings. It is our end that pulls first now.', after: ['There is a harbour here after all. It has turnips in it.'], book: 'Abner Fluke went nine miles down his own chain, and has stayed. There is one plate at that table which nobody eats from.' },

  // The prayer fisher sells what drifts up by the pound, unopened. She opened one, once, and it wanted a cup of tea.  Leaves: one could cry, and is only happy.  A great undertaking for something very small, with a pirate in the way of it.
  // True: up here water boils before it is hot, and the whole town has to go down a mile for it; and it does. Somebody has to clear that mile first.  Believed: it is a matter of a kettle.
  { id: 'y_tea', name: 'A Proper Cup of Tea', by: 'thomasin_gull', at: 'cloudharbour',
    offer: ['Twopence the pound, wet or dry. I do not open them.', 'I opened one. Once.', 'It asked for a proper cup of tea. There was nothing else in it.', 'It is from Deck Two. Now I cannot sleep for it. Do something!'],
    yes: 'Put the kettle on.', no: 'I would not know what.',
    steps: [
      { do: 'meet', who: 'oswald_skim', label: 'Ask the cook for hot water', lines: ['We are too high. Water boils here before it gets hot.', 'A mile further down it would take the skin off you.', 'Black Tolland owns that mile. He wants the first cup of everything.'] },
      { do: 'slay', foe: 'ap_bosun', name: 'Black Tolland', title: 'Owns the Mile Below', trait: 'tether', with: 'ap_boarder:2', at: 'islands_adrift', where: 'far', size: 1.35, label: 'Clear the mile below the town', rise: 'My mile! My air! First cup is mine! And the pot! And the cook!', fall: 'I own this mile! And the next! And the. Is that ground?' },
      { do: 'order', things: ['v_bell_hung', 'h_lamp_post', 't_brazier', 'p_tank'], at: 'cloudharbour', label: 'Let the town down, valve by valve', on: [['reuben_tapp', 'Let the gas out? For a cup of tea?'], ['temperance_dram', 'A cup is eight ounces. I have allowed for it.'], ['cosmo_spurling', 'Down? For that old bat? I have a boiled egg standing up!']], rhyme: 'Reuben calls across: bell, lamp, stove. The tank last, or we tip.', then: [['it', 'Nine ships go down through the cloud, side by side. It smells of grass.'], { if: 't_full_barrel', who: 'it', say: 'The rain barrel is full. Somebody down there has asked for it.' }] },
      { do: 'give', who: 'letitia_oddy', what: 'a cup of tea', label: 'Carry it to Deck Two', lines: ['We are low. Has something happened?', 'For me? But I never told anybody.', 'It is hot.'] } ],
    home: true, end: ['A whole town. A mile down, and a mile up again.', 'She says that it was a little strong.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Key to the Ninth Valve', slot: 'amulet', text: 'It lets down a town by a mile. It has been used for tea, and is kept with the spoons.' } }, flag: 'y_went_down',
    hour: 'Half past four. I shall have the kettle on.', after: ['I open one a day now. Mostly they want somebody to hold the ladder.'], book: 'On the first of the month Cloudharbour goes down a mile. Nobody says what for. Everybody brings a cup.' },

  // A gas fitter has said good morning to the knot woman for seven years, and she has never once noticed him.  Leaves: a laugh that one did not see coming.  A farce about a wish. (The one quest of this book with a letter to the castle in it.)
  // True: he asked that her knots should never come undone, and offered not to be noticed; both were granted, and both stay granted: what V. has signed does not burn. But smoke may be noticed, and a rope may part where the knot holds. She has not had her boots off since.  Believed: he is shy and she is deaf. The answer is in his pipe, which is why it is cold.
  { id: 'y_rope', name: 'Somebody Left a Rope Here', by: { thing: 'v_oss_coil', line: 'A new rope with a ribbon round it. It has lain here for days.' }, at: 'cloudharbour',
    offer: [['reuben_tapp', 'Good morning. Oh. You can hear me.'], ['reuben_tapp', 'Seven years I have said good morning to Miss Bight. She says: windy.'], ['reuben_tapp', 'I fell down the hatch in front of her. She shut it. Draughty.'], ['reuben_tapp', 'Would you tell her that there is somebody here?']],
    yes: 'I will tell her.', no: 'You might speak up.',
    steps: [
      { do: 'listen', who: ['reuben_tapp', 'lavinia_bight'], label: 'Stand by while he says good morning', lines: [['reuben_tapp', 'Good morning, Miss Bight. I have brought you the good hemp.'], ['lavinia_bight', 'Somebody has left a rope here again.'], ['reuben_tapp', 'It has a ribbon on it.'], ['lavinia_bight', 'And litter.']] },
      { do: 'meet', who: 'lavinia_bight', label: 'Tell her that he is standing there', lines: ['Who? There is nobody. I know every soul on this deck.', 'If you want to be of use, undo my boots.', 'Nothing I tie comes undone. I sleep in them. Do not sniff.'] },
      { do: 'letter', from: 'Rolled up in the bowl of a cold pipe', hand: 'neat', on: [['reuben_tapp', 'It is in the pipe. That is why I do not light it.']], text: 'Sir. Miss Bight goes over the rail twenty times a day, on nothing but her own knots. Let none of them ever come undone. I do not ask that she should notice me. R. Tapp, gas fitter.', back: 'The knots will hold. And she will never notice you. V.', then: [['reuben_tapp', 'Would you have a light?']] },
      { do: 'find', what: 'p_candle', as: 'light', label: 'Light his pipe', lines: ['The tobacco burns. The paper does not. It has never been so clear.'], then: [{ who: 'lavinia_bight', say: 'Who is smoking? Here? Under the gas? You with the pipe! Idiot!', act: 'argue' }] },
      { do: 'hold', who: 'reuben_tapp', sec: 30, label: 'She is over the rail. Hold the rope with him', lines: [['lavinia_bight', 'The knot holds. It is the rope that is going! Get the new one!'], 'I have her by the boot! The boot is coming off!', ['lavinia_bight', 'Left hand! Left! Whoever you are, you are an idiot!']],
        then: [['it', 'Your foot goes over the edge. Nothing is under it. She has your collar.'], ['lavinia_bight', 'Two of them! Two bloody idiots on one rope!']] } ],
    end: [['reuben_tapp', 'Idiot, she said. Three times. To my face.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots, Slept In', slot: 'boots', text: 'On for seven years. They came off with the knots still tied, and she threw them at him.' } },
    who: 'reuben_tapp', hour: 'Whenever she goes over the rail. I have the other end.', after: [['reuben_tapp', 'You must excuse me. I am being shouted for.']], book: 'Lavinia Bight has not noticed Reuben Tapp. She swears at a pipe all day. He is behind it, holding the other end, wrong.' },

  // The landlady wants her best table back from a brawl that has gone on since spring.  Leaves: a big soft bruise.  A wake that looks like a farce.
  // True: they fight in turns, an hour each, to keep the chair of her father, who went over the side; and nobody has dared to tell her what for. She sees the cap, and knows.  Believed: it is about nothing, as such things are. (A duel in a town: weapons are drawn, and nobody falls. The tables and the chair must leave the two of them room.)
  { id: 'y_brawl', name: 'The Table by the Door', by: 'beryl_tunn', at: 'cloudharbour',
    offer: ['Duck. Thank you. What will it be?', 'That has been going on since spring. It has its own table.', 'I want the table back. It is the good one.', 'Find out what it is about. Whoever I ask goes red and hits somebody.'],
    yes: 'I will ask them.', no: 'I only came for a drink.',
    steps: [
      { do: 'listen', who: ['burl_bramley', 'small_dutch'], label: 'Get near enough to hear them', lines: [['burl_bramley', 'You have dropped an ear, Dutch. It is by the stove.'], ['small_dutch', 'Much obliged. How is your mother?'], ['burl_bramley', 'Up and about. Are you on tomorrow?'], ['small_dutch', 'From ten. Mind the chair!']] },
      { do: 'duel', who: 'burl_bramley', foe: 'press_brute', size: 1.05, label: 'Take a turn. He has the hour till ten', lines: { rise: 'Your left. No, your other left. Mind the chair.', win: 'Bloody hell. That was the good tooth. Same time tomorrow?', lose: 'Sit down. Put this on it. It is only a steak.' }, then: [['burl_bramley', 'Old Tunn went out to see to a rope. He said: one moment.'], ['burl_bramley', 'He fell. We keep his chair. Nobody dares to tell his girl.']] },
      { do: 'give', who: 'beryl_tunn', what: 'the cap that lay on the chair', label: 'Bring her what lay on the chair', lines: ['That is his cap. I bought it for him. Who are you all?', 'You told me that he had gone for beer, you lying bastards.', ['it', 'Twenty men look at their boots. Somebody spits out a tooth, quietly.']] } ],
    end: ['Hold my tray.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Flat Cap, Reserved', slot: 'helm', text: 'It lay on a chair from spring to autumn. Twenty men were hit for looking at it.' } },
    hour: 'Tuesday evenings. On Mondays I fight.', after: ['It wobbles, that chair. He never said a word about it.'], book: 'The brawl goes on. On Mondays the landlady comes out from behind the bar, and they all take their hats off first. It does not help them.' },

  // Somebody buys every feather that the hen woman's hens let fall, and when he is asked what for he admires the railing.  Leaves: one looks up, and does not like what drips.  A detective story with poultry.
  // True: it is Amiel. High up an old seraph pulls out his own wings and burns them to keep a light on, and says that he has seven left; the hens are to make it last. (The first white feather is his. It should be seen burning, far up, while the two talk.)  Believed: he is mad, or he is building a hen.
  { id: 'y_feathers', name: 'Sold by the Sack', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_scare'] },
    offer: ['Marigold! Inside! Not you. The hen.', 'A gentleman buys all my feathers. He says good evening at breakfast.', 'Now he asks if they could moult faster. After him! I have hens.'],
    yes: 'I will see where he goes.', no: 'They are only feathers.',
    steps: [
      { do: 'follow', label: 'Follow the feathers', signs: [['h_sacks', 'A brown feather, and another. He has filled the sack too full.'], ['h_signpost', 'A white feather. The root is still on it, and it is red.'], ['v_oss_haul', 'From the last mast a rope goes on up. Something drips down it.']] },
      { do: 'hold', what: 'h_sacks', at: 'islands_adrift', where: 'way', sec: 40, of: ['ap_crow', 'ap_glider'], label: 'Hold the sacks while he climbs', lines: [['amiel', 'Good evening. Would you mind these? They are being robbed.'], ['amiel', 'I am nearly there. I am so sorry about this!'], 'Far up something flares, white. Then it smells of burnt hair.'] },
      { do: 'listen', who: ['oriphel', 'amiel'], where: 'way', label: 'Listen to who has come down for them', lines: [['oriphel', 'That was a wing. The old one up there burns his own, for light.'], ['amiel', 'He told me that he had seven left.'], ['oriphel', 'He tells everybody seven. It is five. He pulls them with his teeth.'], ['amiel', 'And these? Do hens burn?'], ['oriphel', 'They stink. He says that it is like having company.']] } ],
    home: true, end: ['Somebody burns them? Burns Marigold? Who?', ['hero', 'An old angel. When yours run out, he burns his own.'], 'Not while I have a hen to my name. And who looks after him?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Collar with Marigold in It', slot: 'shoulders', text: 'One brown feather. Marigold has been told that it went to a good cause. She would like it back.' } },
    hour: 'First thing. Three dozen of us are up, and one has sense.', after: ['I give him a sack and a half now. He thinks I cannot count.', 'Marigold laid one on his head. He thanked her. He is still wearing it.'], book: 'Tabitha Roost lays a brown feather on top of every sack, so that whoever gets it has something to look at.' },

  // The hen woman has made a quilt for somebody at the top of the sky who burns his own wings.  Leaves: the shoulders come down.  The good end of a long tale; it may be the warmest thing in the book.
  // True: all he wanted was that somebody should be in; and it need not be him, and it need not be gold.  Believed: he has to be beaten, and that is all that can be done for him.
  // It stands beside the end of chapter 10 and does not tell it: the fight is the land's own, and what the seraph says in it is his. He must not burst: at the end of it an old man sits on the steps, with a wing fewer, and it was us.
  { id: 'y_quilt', name: 'Four Hundred Hens', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_feathers'], felled: ['comet_road'] },
    offer: ['Four hundred hens in it, and it weighs nothing. Miss Dram was speechless.', 'You do not burn feathers. You lie down under them.', 'It is for the old angel who burns his own wings for light.', 'Put it round the old fool. If he argues, hit him first.'],
    yes: 'I will put it round him.', no: 'I travel light.',
    steps: [
      { do: 'meet', who: 'amiel', label: 'Ask Amiel whether he is cold', lines: [['hero', 'Is he cold, up there?'], 'Yes.', 'Dear me. That was a prayer, and I answered it.'] },
      { do: 'lair', lair: 'silent_throne', at: 'comet_road', where: 'end', label: 'Go up to whoever keeps the light on' },
      { do: 'give', who: 'aurion', what: 'a quilt', at: 'silent_throne', where: 'end', label: 'Put it round him', on: [['it', 'He has one wing left. When you came in there were nine.']], lines: ['I am not cold. Nobody is to worry.', 'What is this brown one?', ['hero', 'That is Marigold.'], 'Then I shall sit down. Only until somebody comes.'] } ],
    end: ['He has been asleep since Sunday. There are nine hens on him.', 'It is dark up there now. We hang out a lantern, and take turns.'],
    pay: { gold: 3, xp: 3, thing: { name: 'What Was Left Over', slot: 'chest', text: 'A waistcoat, quilted, out of the last of the feathers. It does not shine at all. It is warm.' } }, flag: 'y_lantern',
    who: 'aurion', hour: 'Mornings. They tell me that they come by themselves.', after: ['Hush. He has only just turned over.'], book: 'Where the gold light used to be there is a lantern on a pole. Every deck of Cloudharbour has its evening.' },

  // ================================================================ higher up
  // A novice lays stones at night under monks who have not noticed that their floor is gone, and may not lie when the oldest asks him whether it holds.  Leaves: one says it, and hears oneself.  A trial of one question.
  // True: the old man looked down in his first winter, and says so before he is asked; what he does not know is whether anybody hears him.  Believed: it is about the floor.
  { id: 'y_holds', name: 'Does It Hold', by: 'brother_herbert', at: 'cloudbreak_cloister',
    offer: ['White cross, step. No cross, do not. I lay the stones at night.', 'They have not noticed about the floor. Father Anselm kneels on air.', 'Today he will ask me whether it holds. I have sworn never to lie.', 'You have not. You look as if you lie very well. Would you?'],
    yes: 'I will talk to him.', no: 'I would rather not lie.',
    steps: [
      { do: 'carry', what: 'v_altar_ashlar', name: 'A real stone', rule: 'whole', to: 'end', label: 'Take him a stone to kneel on', lines: { up: { who: 'brother_herbert', say: 'If you fall through, let go of it. It is the only one.' }, hurt: 'A corner is off. You count, and it does not land.', out: 'It goes down beside his knees. Under it there is only weather.' } },
      { do: 'meet', who: 'father_anselm', where: 'end', label: 'Lay it down by Father Anselm', lines: ['There is no floor. I looked, once. I was sick on a goose.', 'I have something worse to ask.'] },
      { do: 'choose', title: 'He asks whether anybody hears him', lines: [['father_anselm', 'Sixty years I have prayed. Does anybody hear me?']], opts: [
        { name: 'Yes. Somebody does', line: 'He will go on as he is, and be content.', usual: true, say: [['father_anselm', 'Good. Then I will just finish this one.']], end: ['What did you say to him? No. Do not write and tell me.', 'He is humming.'], book: 'Father Anselm prays on, over nothing. Brother Herbert has got as far as his knees, and lays him a stone each feast day.' },
        { name: 'Nobody hears you', line: 'He could get up. He is eighty-four.', say: [['father_anselm', 'Nobody?'], ['father_anselm', 'Then I may say what I like. Help me up.']], end: ['He walked out over my stones. There were just enough.', 'He has not stopped talking since. He says it is the same, only warmer.'], book: 'Father Anselm sits on the outer wall in the sun and says what he likes. Brother Herbert has had to look up some of the words.' } ] } ],
    end: ['He is humming.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Stone from Under His Knees', slot: 'legs', text: 'Laid at night, so that he should not be frightened. He lay awake, so that Herbert should not be.' } },
    hour: 'Nights. That is when I do the floor.', after: ['He thanked me for the floor. He says it takes the draught off.'], book: 'Brother Herbert has got as far as his knees.' },

  // A wife has kept her husband's place in the queue for heaven for two hundred years, and he only went to stretch his legs.  Leaves: one wants to take somebody's arm.  A comedy of errors with one corner that hurts.
  // True: he found a gap twenty-three corners on, and has kept it for her ever since; word of it came down the line and was about ducks when it arrived. Nobody says so until one stands in front of him.  Believed: he is lost, or has got ducks. (The knight whom the queue passed to the back piece by piece has put himself together again.)
  { id: 'y_queue', name: 'Keeping His Place', by: 'edith_medlar', at: 'pearl_gates', need: { done: ['y_number'] },
    offer: ['This place is taken. My husband is only stretching his legs.', 'Two hundred years. Arnold never could stand still.', 'I would drag him back by the collar, but then we lose the place.', 'Stand here for me. On the mark. If anybody pushes, bite.'],
    yes: 'I will keep your place.', no: 'I am not in this queue.',
    steps: [
      { do: 'stay', who: 'mister_teasel', sec: 15, label: 'Stand on the mark for her', on: [['gamaliel', 'Nobody will be called today! I say so every morning now.']], lines: ['There is word from her husband. It has come down twenty-three corners of queue.', 'It says: tell Edith that I have got us two ducks.', 'I would have told her. I stand behind her. We have never been introduced.'] },
      { do: 'slay', foe: 'tomb_shield', name: 'Sir Baldric, Reassembled', title: 'Does Not Queue', trait: 'shell', where: 'way', size: 1.35, label: 'Somebody is pushing in', rise: 'I found my head! I found my arse! And I do not queue!', fall: 'Not to the back. Not the back again!' },
      { do: 'lead', who: 'arnold_medlar', where: 'way', to: 'gate', label: 'Bring Arnold back to Edith', lines: { up: 'I cannot leave. I am holding this place for my wife.', on: ['Two places, I said. I said it very clearly. What ducks?'], fear: 'Excuse us. We are not pushing in. We are pushing out.', out: 'You might have come and looked.' }, then: [['edith_medlar', 'I was keeping your place.'], ['arnold_medlar', 'I was keeping yours.']] } ],
    end: ['We have given up both. You can see the whole queue from over here.', 'The gentleman behind me has moved up one. He wept.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Two Tickets, Stuck Together', slot: 'ring', text: 'Twenty-three corners apart for two hundred years. Now you cannot get a fingernail between them.' } },
    hour: 'Afternoons. We sit down in the afternoons now.', after: ['He has found a bench. He sat on it for a whole hour.'], book: 'Edith and Arnold Medlar have left the queue for heaven, arm in arm. Nobody had known that this was allowed.' },

  // A ballad seller keeps a star awake with stories, because the road goes dark when it shuts its eye.  Leaves: a yawn, the good kind, and a short thought about twelve years.  A bedtime story with twelve corpses in it.
  // True: the star has been dropping with sleep for twelve years and has not liked to say so, because she looks so pleased; and a rope across the road would have done.  Believed: it is bored, and has to be entertained.
  { id: 'y_star', name: 'It Is Nodding Off', by: 'madge_farthing', at: 'astral_plane',
    offer: [{ say: 'Do something. Anything. It is nodding off!', act: 'point' }, 'When it shuts its eye the road goes. Last time with a wedding on.', 'Twelve years of stories. I am down to the ones about my aunt.', 'It looked up when you came. It is the blood. Do that again!'],
    yes: 'I will give it something.', no: 'Let it sleep.',
    steps: [
      { do: 'kill', n: 12, label: 'Be worth looking at: {n} of {of}', on: ['Swing it wide! And let him scream! It is a long way off!'], then: ['Its eye opened! At the guts! Twelve years I gave it love stories.'] },
      { do: 'find', what: 'p_worldegg', as: 'touch', where: 'gate', label: 'It is looking at you. Go nearer', lines: [['near_star', 'That was lovely. They have all been lovely. Did he need that leg?']], then: [['near_star', 'I am so tired. I have not shut my eye since she came.'], ['near_star', 'I did not like to say. She looks so pleased when I look.']] },
      { do: 'stay', who: 'madge_farthing', sec: 15, label: 'Sit with her while it gets dark', lines: ['Twelve years? I kept it awake for twelve years?', 'Well. Good night, then.'], then: [['it', 'The road goes out. Where you two are sitting, it holds.']] } ],
    end: ['I have put a rope across, at both ends. With a lantern on it.', 'Twelve years. It never once struck me that I could use a rope.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'A Shawl with Ballads On', slot: 'shoulders', text: 'Twelve years of stories, pinned on one by one. The newest is a single line: ask it how it is.' } },
    hour: 'When it is properly dark. I have got to like it.', after: ['I tell it the one about the bishop, very quietly. It does not hear.', 'Sh. It is snoring. You can feel it in the road.'], book: 'One star over the Plane is dark for a few hours every night, and there is a rope across the road.' },

  // In the ice of a comet stands a wish in a child's hand: make my brother go away. It is signed by the clerk who weighs everybody, every morning.  Leaves: a very long breath, let go.  Two letters, fifty years late. (Closed to jokes, but for her own scales.)
  // True: his own wish lies behind hers, deeper, and was there first; and on top of both lies a third, much newer, from a grown man who has seen the sea. He got there. He is alive.  Believed (by her, all her life): she did it.
  { id: 'y_wish', name: 'Make My Brother Go Away', by: { thing: 'p_ice_a', where: 'way', line: 'In the ice, in a round careful hand: make my brother go away.' }, at: 'comet_road', need: { done: ['y_weight'] },
    offer: ['Every wish that was ever made on this star is frozen into it.', 'This one is signed: Temperance Dram, aged six.', ['hero', 'She weighs everybody. Every morning.']],
    yes: 'Take it out of the ice.', no: 'Let it travel on.',
    steps: [
      { do: 'find', what: 'p_ice_b', where: 'gate', as: 'break', label: 'Break the wish out of the ice', lines: ['Two more are in the same piece. One is older. One is new.'] },
      { do: 'carry', what: 'p_ice_b', name: 'three wishes in one piece of ice', rule: 'whole', where: 'here', to: 'end', label: 'Bring them down without breaking them apart', lines: { up: 'His is behind hers. It can only be read through hers.', hurt: 'A crack. It runs between the two of them.', out: 'It has melted just enough. The back can be read.' } },
      { do: 'letter', from: 'Frozen in behind it', hand: 'child', text: 'Please I want to see the sea. I can get down the mooring rope if I start early. Do not tell Temmy because she will cry. Davy Dram, nine, four stone one.' },
      { do: 'letter', from: 'On top of both, much newer. The same D, grown up', hand: 'neat', text: 'It is bigger than they said. I should have liked Temmy to see it. She would have weighed it. D. Dram, able seaman.' },
      { do: 'give', who: 'temperance_dram', what: 'three wishes', at: 'cloudharbour', label: 'Take all three to Cloudharbour', lines: ['I was six. In the morning his bed was cold.', 'I have counted everybody since. Nobody else has gone.', ['hero', 'His was in the ice first. And there is a third.'], ['it', 'She reads the third one twice. She has to hold on to the scales.']] } ],
    end: [['temperance_dram', 'Able seaman. He will have been eleven stone.'], ['temperance_dram', 'I have entered it. Davy Dram. To the sea, on foot. Arrived.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Weight from a Toy Scale', slot: 'amulet', text: 'A quarter of an ounce. The other pan has been up in the air for fifty years.' } }, flag: 'y_davy',
    who: 'temperance_dram', hour: 'Evenings. I used to go round and count the beds.', after: [['temperance_dram', 'You need not stand on it. Not every day.']], book: 'Temperance Dram has crossed out one line and written in another. It says nothing about her at all. She has read it several times, to be sure.' },
];
