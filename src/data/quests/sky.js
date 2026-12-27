// The Shattered Sky: eighteen quests, eight in Cloudharbour and ten at halts and by things that lie about. How one is written down: docs/QUESTS.md; what is true: docs/STORY.md (letter 10); the places and the people: docs/briefs/sky_cards.md.
// What the book is about: everybody up here is too polite to mention it. A prayer is mostly something small that a neighbour could do; an angel would sooner be a scarecrow than be asked; and a town that has to stay level can carry anything, if it moves together.
//
// The chains.   Amiel, who has three wings and changes the subject: y_scare (Crowfield) > y_feathers > y_quilt. In the first he will not come in, in the second he carries sacks, in the third he answers a question.
//               The tailor and his boy: y_oak (Gallows Road) > y_moneyback.   The anchor: y_anchor (Forsaken Wilds) > y_fluke.   The caller of numbers: y_number (Frozen Ossuary) > y_queue.   Temperance Dram, who weighs everybody: y_weight > y_wish; she is in y_tea and y_fluke as well.
// For other books.   flag y_davy: Temperance Dram has read that her brother Davy (nine, four stone one) walked to the sea fifty years ago of his own accord. If he got there, he is fifty-nine, he is in the Seas, and somebody may meet him.
//                    flag y_went_down: a whole town went down a mile and up again for one cup of tea. In the castle that is worth a sentence, when somebody asks how a hundred people should ever do a thing together.
//                    flag y_lantern: where the gold light was, the nine decks hang out a lantern and take turns. It is the first watch in this world that is kept by a list. Nobody up there makes anything of it. Nor should you.
//                    flag y_abner or y_albert: what Martha Dunnock was told; y_fluke: whoever stands at the gate of the Forsaken Wilds afterwards has come down nine miles of chain.
// Theobald Croft and Colm Ottery, on two islands that have drifted apart, want something of each other and not of the hero. Whoever has a good idea may have them.
// Refused, so that nobody writes them again: the lamp whose keeper has died and does not know · an angel who wants his wing back · a wish that comes true the wrong way round · the last honest pirate · a hen that lays gold · the mayor is found to be alive · a bride on a cloud · a boy who wants to fly.

export const PEOPLE = {
  // ---- Cloudharbour (not built yet; `is` says which keeper each of them will be)
  temperance_dram: { name: 'Temperance Dram', job: 'Ballast clerk', look: 'woman of fifty-six, narrow, very upright, grey dress with sleeve guards, a pencil behind each ear, a brass weight on a ribbon round her neck', k: 'worker', model: 'folk_agatha', is: 'npc_captain',
    say: ['You are two pounds up. Is that new iron, or is it pie?', 'Nobody weighs nothing. I have had people try.', 'Put that hat down slowly.'] },
  zadok_sill: { name: 'Zadok Sill', job: 'Undertaker', look: 'man of sixty, long and stooped, black coat gone green, holds his forearms a little forward even when there is nothing on them', k: 'worker', model: 'folk_halric',
    say: ['It is only a hatch. One must not make too much of it.', 'I say a few words. The wind has most of them.'] },
  cornelius_gusset: { name: 'Cornelius Gusset', job: 'Tailor of parachutes', look: 'man of sixty-five, round, plum waistcoat, pins down the lapel in ranks, wears one of his own packs even at table', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['Arms out. No, as if you were falling. Charming.', 'Money back if it fails. I painted the sign myself.'] },
  abner_fluke: { name: 'Abner Fluke', job: 'Anchor smith, from habit', look: 'man of fifty, broad, burnt forearms, leather apron, a small neat number stamped into everything he owns, his spoon too', k: 'worker', model: 'folk_dain',   // no `is`: he goes away at the end of y_fluke, so the town's smithy must be somebody else's
    say: ['Do not ask what it is for. It is for the trade.', 'My father made anchors. He had a harbour.'] },
  tabitha_roost: { name: 'Tabitha Roost', job: 'Hens, on strings', look: 'woman of fifty-five, wide skirts, three dozen strings tied to her belt with a hen at the end of each, one more hen on her hat', k: 'merchant', model: 'folk_zahra',
    say: ['They do not fly. They only forget where the floor is.', 'Sit. Not you. Oh, very well, you too.'] },
  thomasin_gull: { name: 'Thomasin Gull', job: 'Prayer fisher', look: 'woman of fifty, square, oilskins, crumbs of sealing wax on her sleeves like fish scales, a landing net twice her own length', k: 'merchant', model: 'folk_nell', is: 'npc_enchant',
    say: ['Wet ones weigh more. I do not cheat, I only mention it.', 'They burn with hardly any smoke. One would think there was nothing in them.', 'The small ones go through the net.'] },
  reuben_tapp: { name: 'Reuben Tapp', job: 'Gas fitter', look: 'man of forty-eight, mild, thin hair combed for somebody, a cold pipe in his mouth, a spanner on a ribbon', k: 'worker', model: 'folk_quill', is: 'npc_gems',
    say: ['Eight bags I fill. The ninth was full when I came. I leave it be.', 'Do not strike that here. Nor that. Thank you.'] },
  lavinia_bight: { name: 'Lavinia Bight', job: 'Knot woman', look: 'woman of forty-five, lean, rope burns round both wrists like bracelets, hair in a bowline, boots laced to the knee', k: 'worker', model: 'folk_rowena', is: 'npc_socket',
    say: ['Over, round, through. The rest is talk.', 'If it holds, I tied it.'] },
  beryl_tunn: { name: 'Beryl Tunn', job: 'Landlady of the Cloudy Tankard', look: 'woman of thirty-eight, tall, sleeves rolled, carries her tray on the arm like a shield, and it has dents', k: 'merchant', model: 'folk_bess', is: 'npc_gamble',
    say: ['Broken glasses go on your bill. So do theirs.', 'We close when somebody wins.'] },
  burl_bramley: { name: 'Burl Bramley', job: 'Fights from nine till ten', look: 'huge man of forty with a tender face, knuckles in clean bandage, takes his hat off before he hits anybody', k: 'worker', model: 'folk_ulf',
    say: ['Nobody gets hurt. Much. We have a list.', 'My wife thinks that I drink.'] },
  small_dutch: { name: 'Small Dutch', job: 'Fights from ten till eleven', look: 'small man of fifty, clerk by day, two teeth gone since spring, his spectacles in a tin for safety', k: 'worker', model: 'folk_tomas',
    say: ['Hold my spectacles.', 'I had never been in a fight before this one.'] },
  oswald_skim: { name: 'Oswald Skim', job: 'Cook', look: 'big man of forty, wet to the elbows and not even warm, apron down to his boots', k: 'worker', model: 'folk_bjorn', is: 'npc_alchemist',
    say: ['Everything here boils. Nothing here cooks.', 'The potatoes have been in since Sunday. I am hopeful.'] },
  letitia_oddy: { name: 'Letitia Oddy', job: 'Came up for a christening', look: 'tiny woman of eighty, in her travelling hat, a packed bag beside her chair', k: 'old', model: 'folk_hilda',
    say: ['I only came up for the christening. He is thirty-four now.', 'They tell me there will be a boat.'] },
  // ---- from higher up
  amiel: { name: 'Amiel', job: 'Down for the evening', look: 'man of no age, tall, thin, beautiful posture, somebody\'s old coat with straw in the cuffs, three grey wings folded away under it, spotless bare feet', k: 'church', model: 'folk_ferris',
    say: ['Good evening. How very well you are looking.', 'I am not stopping. I have not been stopping since the harvest.'] },
  oriphel: { name: 'Oriphel', job: 'Comes for the sacks', look: 'small stout angel, five wings, a porter\'s leather cap, a sack hook, looks at nobody\'s face', k: 'church', model: 'folk_gorm',
    say: ['I only carry.', 'Is that all of them? No, no. It is most kind.'] },
  aurion: { name: 'Aurion', job: 'Kept the light on', look: 'very tall old man, sitting, a gold coat gone at the elbows, one wing left, the hands of a stoker', k: 'old', model: 'folk_edric',
    say: ['I was only resting my eyes.', 'Is somebody in?'] },
  gamaliel: { name: 'Gamaliel', job: 'Caller of numbers', look: 'cherub: an old bald toothless head between two small wings, in a starched collar, a brass bell under it', k: 'old', model: 'folk_quill',
    say: ['Next. No. I was only clearing my throat.', 'I would shrug, but you see how it is.'] },
  near_star: { name: 'The Nearest Star', job: 'Listening', look: 'a soft round light twelve metres across, with one heavy lid', k: 'old', model: 'npc_chorus',
    say: ['Do go on.', 'No, no. I was not asleep.'] },
  // ---- who fell, and who was underneath
  rupert_gusset: { name: 'Rupert Gusset', job: 'Customer number thirty-one', look: 'man of thirty, silk harness over a good waistcoat, oak leaves in his hair, barefoot, walks as if the ground might be taken away', k: 'merchant', model: 'folk_finn',
    say: ['I know them all by their boots. I had the time.', 'I walk everywhere now. It is wonderful.'] },
  martha_dunnock: { name: 'Martha Dunnock', job: 'Six acres and a chain', look: 'short strong woman of sixty, sleeves rolled, clothes pegs down the front of her apron where the buttons were, hands red from washing', k: 'worker', model: 'folk_greta',
    say: ['It is good ground. Nothing else ever stayed in it.', 'The goblins take my washing down, and put it back wrong.'] },
  hettie_barley: { name: 'Hettie Barley', job: 'What is left of a farm', look: 'thin quick woman of sixty-eight, a man\'s coat, a ladle through her belt, always looks past you at the field', k: 'old', model: 'folk_marta',
    say: ['Jem says leave him be. Jem says that about the roof.', 'Have you eaten? You have not.'] },
  jem_barley: { name: 'Jem Barley', job: 'Says leave him be', look: 'large man of seventy on an upturned bucket, pipe, deaf when it suits him', k: 'old', model: 'folk_tobin',
    say: ['He is a scarecrow. They stand. It is most of the work.', 'He wishes me good evening. I let him.'] },
  // ---- on the ways between
  nathaniel_tompion: { name: 'Nathaniel Tompion', job: 'Master gunner', look: 'man of seventy, blue powder scars down one cheek, reading glasses on a string, wool in his left ear', k: 'guard', model: 'folk_tobin',
    say: ['What? No. The other ear.', 'The long ones I read at night. The short ones are worse.'] },
  hannah_pike: { name: 'Hannah Pike', job: 'Has been to the office', look: 'woman of fifty-two, hat pinned down for weather, walking boots worn flat, a letter case under her arm', k: 'merchant', model: 'folk_ysabet',
    say: ['Twenty-six. One would think it was eggs.', 'I have been there nine times. They have a very good carpet.'] },
  brother_herbert: { name: 'Brother Herbert', job: 'Novice, and the floor', look: 'man of twenty-two, habit white with stone dust, chalk behind his ear, a trowel where the beads should hang', k: 'church', model: 'folk_cael',
    say: ['The refectory is next. They have been eating over a cloud.', 'It was a very good floor, I am told.'] },
  father_anselm: { name: 'Father Anselm', job: 'At prayer', look: 'man of eighty-four, kneels bolt upright over nothing at all, habit darned many times at the knee, bright amused eyes', k: 'church', model: 'folk_zebulon',
    say: ['Do come in. Mind nothing. I mean that as it stands.', 'One gets used to the view.'] },
  edith_medlar: { name: 'Edith Medlar', job: 'In the queue', look: 'woman of seventy in her burial best, good gloves, a ticket pinned to her collar, one foot always on a chalk mark', k: 'old', model: 'folk_agnes',
    say: ['One step a year. Once it was two. There was cheering.', 'I am not pushing. I am leaning.'] },
  arnold_medlar: { name: 'Arnold Medlar', job: 'Also in the queue', look: 'man of seventy, burial suit, hat in both hands, moves from one foot to the other and back', k: 'old', model: 'folk_quill',
    say: ['I never could stand still. I have been practising.', 'Mind the cord.'] },
  mister_teasel: { name: 'Mister Teasel', job: 'The gentleman behind', look: 'very correct man of sixty, rolled umbrella, the two coins pushed up on his forehead like spectacles', k: 'royal', model: 'folk_halric',
    say: ['After you. No, I insist. It is how it works.', 'I know the back of her hat. It is a very good hat.'] },
  madge_farthing: { name: 'Madge Farthing', job: 'Ballads, a penny', look: 'hoarse woman of sixty, striped shawl with ballad sheets pinned all over it like washing, sits with her back to the road', k: 'merchant', model: 'folk_ilse',
    say: ['A penny plain. Twopence with a murder.', 'Do not yawn. It is catching, and it is a long way across.'] },
  theobald_croft: { name: 'Theobald Croft', job: 'Has half a wall', look: 'red-faced farmer of sixty with a hedge knife, stands with his nose over the edge of his island', k: 'worker', model: 'folk_dain',
    say: ['The other half of that wall is over there, on Ottery.', 'He has my ladder. I can see it from here.', 'Twenty years I told him to cut that hedge. Now whom do I tell?'] },
  colm_ottery: { name: 'Colm Ottery', job: 'Has the other half', look: 'thin farmer of sixty, a ladder over his shoulder that he never puts down, squints across at the next island', k: 'worker', model: 'folk_quill',
    say: ['I keep his ladder dry. He has not asked.', 'When we swing back I shall cut the hedge. A foot. No more.'] },
};

export const HALTS = {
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
  // True: his father sews every parachute shut with one row too many, out of care, and none has ever opened; nineteen lies in the ditch.  Believed: no news from thirty customers is good news.
  { id: 'y_oak', name: 'Not With These Gentlemen', by: { thing: 'v_oss_sail', where: 'way', line: 'Sixty yards of good silk, up an oak. The other tenants have rope.' }, at: 'gallows_road',
    offer: [{ who: 'rupert_gusset', say: 'Excuse me. I am not with these gentlemen.', act: 'wave' }, ['rupert_gusset', 'Somebody has had my boots. One cannot blame them. I was hanging.'], ['rupert_gusset', 'Now the pallbearers are coming, and they bury whatever hangs.'], ['rupert_gusset', 'Would you talk to them, while I see to these straps?']],
    yes: 'I will talk to them.', no: 'I am in a hurry.',
    steps: [
      { do: 'hold', who: 'rupert_gusset', sec: 30, of: ['hook_pallbearer', 'hookjaw'], where: 'way', label: 'Keep the pallbearers off him', lines: ['The last strap. It is always the last strap.', 'I am quite well! Tell them that I am quite well!', 'Thirty my father has sold, and nobody wrote. So I came down to ask.'] },
      { do: 'find', what: 'v_satchel', where: 'side', as: 'open', label: 'Look at the pack in the ditch', lines: ['A pack like his, years old, in the mud. Every stitch has held.'] },
      { do: 'lead', who: 'rupert_gusset', to: 'end', label: 'Bring him off the road', lines: { up: 'So that is number nineteen. I had so hoped to meet him.', on: ['Money back if it fails. It says so on the sign.'], fear: 'I should like to go back up the tree.', out: 'Mine did open, you know.' }, then: [['hero', 'When?'], ['rupert_gusset', 'On the oak.']] } ],
    end: [['rupert_gusset', 'If you are ever up there, tell him that it opened.'], ['rupert_gusset', 'I am walking home. As far as one can.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ring of a Rip Cord', slot: 'ring', text: 'He pulled it the whole way down. It is in perfect order.' } },
    who: 'rupert_gusset', hour: 'Any hour, so long as I can stand on it.', after: [['rupert_gusset', 'They nod to me now, when the wind is right.']], book: 'Rupert Gusset is walking home to a town in the sky. At every oak he takes off his hat to the tenants.' },

  // A widow on the heath has an anchor in her barn; its chain goes up into the clouds, and every evening somebody up there pulls back.  Leaves: a hand on the mouth.  A love story with nine miles in it.
  // True: it is a lonely smith, whose first anchor it is that ever held.  Believed: it is Albert, who dug wells, and with whom two tugs meant that he was all right. She cannot read; we can.
  { id: 'y_anchor', name: 'Mind the Sheets', by: 'martha_dunnock', at: 'forsaken_wilds',
    offer: ['Mind the chain. I have only just hung out the sheets.', { say: 'It came through the barn three years ago. It goes all the way up.', act: 'point' }, 'Every evening I pull it twice. And every evening it pulls back.', 'Only tonight the goblins want the iron. Would you stand by while I pull?'],
    yes: 'Pull. I will stand here.', no: 'Another evening.',
    steps: [
      { do: 'hold', who: 'martha_dunnock', sec: 40, of: ['goblin_sapper', 'goblin_drummer'], where: 'gate', label: 'Stand by her while she pulls', lines: ['One. Two. Now one waits. He was never quick.', 'Not the pillowcases!', 'Two tugs, from down the well. It always meant: I am all right.'] },
      { do: 'letter', from: 'Let down on a chain, on a hook', hand: 'neat', on: [['it', 'A strip of tin comes rattling down the chain. There is writing on it.']], text: 'To whoever is down there. I have made two hundred and twelve of these, and yours is the first that ever caught. I pull twice so that you know that I know. It seems to be good ground. Is there anything you need? I have only anchors. G. Fluke, smith, Cloudharbour, Deck Four.' },
      { do: 'choose', title: 'What does it say?', lines: [['martha_dunnock', 'I never learnt to read. What does Albert say?']], opts: [
        { name: 'Read it as it stands', line: 'There is a smith on the other end. It was never Albert.', usual: true, flag: 'y_abner', say: ['Two hundred and twelve. Has he nobody who tells him to stop?'], end: ['I shall pull three times tonight. Let him wonder.', 'What does one say after that? I was only ever married to the one.'], book: 'Martha Dunnock pulls three times now. The third is for: is it cold up there.' },
        { name: 'Say that it is from Albert', line: 'She will pull twice tonight, and sleep.', flag: 'y_albert', say: ['He never could write.', 'They will have taught him. He always wanted to learn.'], end: ['He asks if there is anything I need. Fancy.', 'He never asked me that.'], book: 'Every evening Martha Dunnock tells the chain what the day was like. It agrees with her. Albert never used to.' } ] } ],
    end: ['I shall pull three times tonight. Let him wonder.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Clothes Peg', slot: 'ring', text: 'It held one corner of a sheet. On the other end of that line there was a town.' } },
    hour: 'Evenings. I have to be by the chain in any case.', after: ['Do you suppose he gets plums up there? I could send plums.'], book: 'Martha Dunnock pulls three times now.' },

  // An old woman cannot eat while the scarecrow stands out there, because he wishes people good evening.  Leaves: warm hands.  A fairy tale with soup.
  // True: he is an angel who could not bear to be asked any more and went where nobody asks; and he hears the one prayer that is said for him, every night, by her.  Believed: he is a madman, or straw.
  { id: 'y_scare', name: 'Soup for a Scarecrow', by: 'hettie_barley', at: 'crowfield',
    offer: ['He has got cinders in his hat again.', 'Jem says he is a scarecrow. A scarecrow does not wish one good evening.', 'Four years he has stood there. I say a word for him every night.', 'Would you take him his soup? I never get past the crows.'],
    yes: 'Give me the soup.', no: 'I have my hands full.',
    steps: [
      { do: 'give', who: 'amiel', what: 'a bowl of soup', where: 'way', label: 'Take the soup out to him', lines: ['Good evening. I am a scarecrow. How very kind.', 'I am afraid that I cannot sit down. I am holding off the crows.'] },
      { do: 'stay', who: 'amiel', sec: 15, label: 'Stand in for him while he eats', lines: ['Nobody asks a scarecrow for anything. You have no idea how restful that is.', 'Only she does. Every night: let him come in. I hear it.'], then: [['hero', 'Then come in.'], ['amiel', 'What remarkable turnips.']] },
      { do: 'lead', who: 'amiel', to: 'gate', label: 'Bring him to the fire', lines: { up: 'I only came down for the evening, you know.', on: ['Do I knock? I have only ever been the one who listens.'], fear: 'Oh dear. Do excuse us.', out: 'Is there somewhere that one might sit?' } } ],
    home: true, end: ['Two bowls. And he thanked the spoon.', 'There are three of them, under the coat. Jem says not to mention it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Old Coat, Let Out', slot: 'shoulders', text: 'Hettie hemmed the slits in the back. She counted, and said nothing, and hemmed the third one too.' } }, flag: 'y_came_in',
    hour: 'Supper. I always make for one more.', after: ['He dries the plates. He will not be told that they are dry.'], book: 'There is one scarecrow fewer in Crowfield. The crows come to the kitchen window now, and ask after him.' },

  // The head of an old cherub lies in the snow and has stopped in the middle of a number; somebody was next.  Leaves: one would like to sit down.  A ghost story told by an official.
  // True: the one who was next left the queue to look for him, lies down here, and gets up when she is called. He has called numbers for a thousand years and has never seen anybody let in.  Believed: he only wants to go home.
  { id: 'y_number', name: 'Forty-One Thousand and', by: { thing: 'p_snow_a', where: 'way', line: 'A round hole in the snow. At the bottom of it somebody is snoring.' }, at: 'frozen_ossuary',
    offer: [['gamaliel', 'Forty-one thousand and. What? Who is that?'], ['gamaliel', 'I fell in the middle of a number. She was next.'], ['gamaliel', 'I call out when I wake, and down here they get up for it.'], ['gamaliel', 'Carry me, would you? Softly. I have nothing to carry myself with.']],
    yes: 'I will not wake you.', no: 'Sleep on.',
    steps: [
      { do: 'carry', what: 't_fallen_head', name: 'Gamaliel, asleep', rule: 'asleep', where: 'way', to: 'end', label: 'Carry him, and do not wake him', lines: { up: 'A bald old head, a starched collar, two wings. He is asleep again.', hurt: 'Eleven! Twelve! Oh. I beg your pardon.', out: 'He opens one eye.' } },
      { do: 'slay', foe: 'pale_dowager', name: 'Forty-One Thousand and Six', title: 'Next in line', trait: 'polite', where: 'end', rise: 'Did somebody call my number?', fall: 'Thank you. I had begun to wonder.', label: 'Somebody in her burial best has got up', then: [['gamaliel', 'And six. That was she. She came down to look for me.'], ['gamaliel', 'Six hundred years in the queue, and always so nicely dressed.'], ['gamaliel', 'I only call them. I have never seen anybody let in.'], ['gamaliel', 'Send me up by post, would you? The right way up.']] } ],
    end: [['gamaliel', 'I have told the whole queue. I shouted it. They took it very well.'], ['gamaliel', 'They are still standing there.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Ticket 41,006', slot: 'amulet', text: 'Folded and unfolded until it was as soft as cloth. It was next.' } },
    who: 'gamaliel', hour: 'Nights. I shall be awake. You will hear it if I am not.', after: [['gamaliel', 'Do I snore? Nobody has ever liked to say.']], book: 'Gamaliel went up by post, this side up. He woke twice on the way, and two graveyards had to be settled again.' },

  // ================================================================ the Sky Lanes (only at the gate and in what is fought: src/live/skyship.js has a clock of its own)
  // The gunner rams his shot home with prayers, reads each one out first, and would sooner use the pirates' paper.  Leaves: one looks at one's hands.  A war story.
  // True: theirs are prayers as well, about us; and whoever carried this one is among those that were cut down for it.  Believed: paper is paper. He stands by the stern gun; if he cannot be there when the ship is moored, what he says comes by post.
  { id: 'y_wadding', name: 'Dry Paper', by: 'nathaniel_tompion', at: 'sky_lanes',
    offer: ['Speak up. That is my gun side.', 'We ram the shot home with prayers. There is no other paper up here.', 'I read each one out before I fire it. Somebody should.', 'I would sooner use theirs. Would you bring me dry paper off the pirates?'],
    yes: 'I will bring you paper.', no: 'Fire what you have.',
    steps: [
      { do: 'take', what: 'dry paper', n: 6, of: ['ap_boarder', 'ap_glider', 'ap_whaler', 'ap_monkey'], rate: .6, at: 'sky_lanes', label: 'Dry paper off the pirates: {n} of {of}' },
      { do: 'guardian', at: 'sky_lanes', label: 'See the ship home' },
      { do: 'letter', from: 'Out of a pirate\'s breast pocket', hand: 'shaky', text: 'Let the ironclad not come today. It is Alfie\'s first time over the rail, and he is a gardener. If she must come, then let them aim high. I will not ask for anything else this year. E. Larch, his mother.', then: [['nathaniel_tompion', 'They have prayers as well. Of course they have.'], ['nathaniel_tompion', 'Which of them had this one on him?'], ['hero', 'I did not look.'], ['nathaniel_tompion', 'No. One does not.']] } ],
    end: ['I aim high now. The captain thinks that I am going blind.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Wool for the Left Ear', slot: 'helm', text: 'He took it out to hear you better. He has not put it back. He says that one ought to hear both sides.' } },
    hour: 'When the guns are cold. I can hear a little, then.', after: ['When they come over the rail I ask for Alfie. Nobody has answered yet.'], book: 'The ironclad misses rather often now. Before every broadside an old man leans out and calls for a gardener.' },

  // A mother wants to know what became of her daughter's ship, and the only one who wrote it down is the man who sank it.  Leaves: cold, and a kind of respect one does not want.  A story about an office.
  // True: he knew all twenty-six by name and waited for the end of the verse.  Believed: a monster's ledger is a list of money.
  { id: 'y_forty', name: 'Under J', by: 'hannah_pike', at: 'sky_lanes',
    offer: ['At the office it says: one ship. Crew, twenty-six.', 'They have no names. They were very sorry about the ship.', 'But the man who sank her keeps a book. They say he is exact.', 'My girl was Josie. Would you look under J?'],
    yes: 'I will look under J.', no: 'I cannot promise that.',
    steps: [
      { do: 'guardian', at: 'sky_lanes', label: 'Bring down the man with the book' },
      { do: 'letter', from: 'Out of the Reckoner\'s book', hand: 'neat', text: 'The Patient Margaret. Fourth of March, before breakfast. Twenty-six souls. Amos Crouch, master, wished me good morning. Tobias Reed, cook, had just got it to boil. William and Edwin Tarr, brothers, not speaking, held hands. Josephine Pike, rigger, twenty-two, sang. I waited for the end of the verse.' } ],
    end: ['She sang. He has put down that she sang.', 'There are twenty-five others in here. I had better go round.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Walking Boots, Worn Flat', slot: 'boots', text: 'They have been to the office nine times. After that they went to twenty-five doors.' } },
    hour: 'After the twenty-fifth door. I am at the fourth.', after: ['They all ask the same thing first. Then I read them their line.'], book: 'Hannah Pike goes from door to door with one page. He had every name right. She cannot forgive him that.' },

  // ================================================================ Cloudharbour
  // The town is a hundred and nine pounds too heavy, and the clerk would like that to be a stowaway.  Leaves: one holds one's breath.  A small tragedy among scales.
  // True: the undertaker has told everybody that his wife is buried, and carries her across each time the wind turns, so that the town stays level; and the clerk, who never forgets a weight, knew it from the first morning.  Believed: somebody is hiding.
  { id: 'y_weight', name: 'A Hundred and Nine Pounds', by: 'temperance_dram', at: 'cloudharbour',
    offer: ['Stand there. Do not breathe. Thank you.', 'Since Monday we weigh a hundred and nine pounds more than the book says.', 'So there is a stowaway. There must be.', 'Would you find me a stowaway?'],
    yes: 'I will look for one.', no: 'Not this morning.',
    steps: [
      { do: 'follow', label: 'Look for a hundred and nine pounds', signs: [['h_crates_town', 'Boot prints, over to the east rail. Deep. He was carrying something long.'], ['h_lamp_post', 'And back again to the west. Each time the mayor turns.'], ['v_oss_bundle', 'Sailcloth, sewn shut, on a folded coat. There is a pillow under one end.']] },
      { do: 'meet', who: 'zadok_sill', label: 'Speak to whoever carries it', lines: ['Mind her head.', 'When the wind turns I take her across. She hated to be a nuisance.', { say: 'I have opened that hatch for half this town.', act: 'point' }, 'I oil the hinges. Every morning I get as far as oiling the hinges.'] },
      { do: 'choose', title: 'A hundred and nine pounds', lines: ['I knew who weighed a hundred and nine.', 'I had hoped that you would find somebody else.'], opts: [
        { name: 'Open the hatch with him', line: 'The town is right again. He goes home by himself.', say: [['zadok_sill', 'You take her feet. No. I will take her feet.']], end: ['We hang straight. To the ounce.', 'He has lost a stone himself. I asked him where. He could not say.'], hour: 'When the wind turns. I am up, and I have my hands free.', book: 'The town weighs what it should. When the mayor turns, Zadok Sill still walks across, with his arms held out.' },
        { name: 'Write her down as ballast', line: 'He may keep her. She counts as sand.', usual: true, say: ['Ballast, one. Not to be thrown.'], end: ['He asked me whether it could say her name.', 'It is a very narrow column. I managed.'], hour: 'Whenever the wind turns. We are up then anyway.', book: 'When the mayor turns, Zadok Sill comes across with his long parcel, and there is always somebody who holds the door.' } ] } ],
    home: true, end: ['We hang straight. To the ounce.'],
    pay: { gold: 1, xp: 1, thing: { name: 'White Gloves, Nearly New', slot: 'gloves', text: 'Worn for everybody in Cloudharbour but one. He took them off for her, so that she should know who it was.' } },
    who: 'zadok_sill', hour: 'Whenever the wind turns. We are up then anyway.', after: ['I weigh him every morning. He has not asked me why.'], book: 'The town weighs what it should.' },

  // The tailor of parachutes has thirty customers and not one complaint, and asks whether his son's opened.  Leaves: one wants to put one's arm round him, and cannot say why not.  A tragedy in haberdashery.
  // True: thirty people are dead of one careful row of stitches. Nobody else need be, either way: the row can be cut. What is asked is only whether he should know.  Believed (by him): they are too happy to write.
  { id: 'y_moneyback', name: 'Money Back If It Fails', by: 'cornelius_gusset', at: 'cloudharbour', need: { done: ['y_oak'] },
    offer: ['Six years, thirty customers, and not one complaint.', 'My boy went down to ask them all the same. He is thorough.', 'You come from down there. You have seen him. Is he well?', 'And did it open?'],
    yes: 'Let me look at one first.', no: 'I will tell you another day.',
    steps: [
      { do: 'find', what: 'v_satchel', as: 'open', label: 'Take one off the rack and look at it', lines: ['Good silk, good cord. And one last neat row, that sews the flap shut.'], then: ['You have an eye! I always put in one more. To be safe.'] },
      { do: 'choose', title: 'He asks whether it opened', lines: [['hero', 'He is well. He is walking.']], opts: [
        { name: 'Say: it opened', line: 'He will never know. Somebody must cut that row, every night.', usual: true, say: ['Of course it did. I made it.'], steps: [{ do: 'find', what: 'v_satchel', n: 3, as: 'cut', label: 'Cut the last row, quietly: {n} of {of}', lines: ['One snip. All sixty yards of it fall out at your feet.'] }, { do: 'wait', places: 2, label: 'His boy is still walking home' }], end: ['My boy is home. He sits up with the finished ones, half the night.', 'I asked if there was anything wrong with them. Not by morning, he said.'], hour: 'Before supper. After supper my boy has the lamp.', book: 'Every evening Cornelius Gusset sews in one row too many. Every night his son takes it out. There has not been one complaint.' },
        { name: 'Say: it opened on the oak', line: 'He will know what he has sewn, thirty times.', say: ['On the oak.'], steps: [{ do: 'stay', who: 'cornelius_gusset', sec: 12, label: 'Sit with him', lines: ['Thirty.', 'The last one thanked me. He had such good manners.'] }, { do: 'wait', places: 2, label: 'Leave him be for a while' }], end: ['I make umbrellas now. One can open those in the shop.', 'I open every one of them. I stand there until it is open.'], hour: 'Any hour. I count to thirty, and then I begin again.', book: 'Cornelius Gusset makes umbrellas. Thirty names hang on the wall of the shop, and he is asking about for the addresses.' } ] } ],
    end: ['My boy is home.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Parachute, One Row Short', slot: 'chest', text: 'Money back if it fails. Nobody has ever come for the money. One can take that two ways.' } },
    hour: 'Before supper.', after: ['Arms up. You have lost weight. Miss Dram will be pleased.'], book: 'There has not been one complaint.' },

  // A smith who makes anchors for a town in the sky has one that caught, and is told to cut it.  Leaves: one grins for the rest of the evening.  A comedy, and the good end of y_anchor.
  // True: she has known for years that it was not Albert; it never pulled like Albert. So it comes out well, whatever she was told (y_abner, y_albert).  Believed: it is a tree; or, if we lied to her, that this will be dreadful.
  { id: 'y_fluke', name: 'Nine Miles of Chain', by: 'abner_fluke', at: 'cloudharbour', need: { done: ['y_anchor'] },
    offer: ['I make anchors. There is nothing here to hold on to. I know.', 'Two hundred and twelve, and one of them caught. In the evening it pulls.', 'Now we hang crooked by it, and Miss Dram says: cut the chain.', 'Is that somebody, down there? Or is it only a tree?'],
    yes: 'It is somebody.', no: 'I could not say.',
    steps: [
      { do: 'find', what: 'v_creel', as: 'open', label: 'See what has come up on the chain', lines: ['Plums, in a jar. And socks, grey wool, an eleven.'], then: ['Somebody has thought about my feet.', 'I take a nine.'] },
      { do: 'order', things: ['v_oss_weight', 'v_bell_tongues', 'v_bell_pigs'], label: 'Hang the other anchors on the far side', rhyme: 'Miss Dram, not looking up: the small one, the long ones, then the heap.', then: [['temperance_dram', 'Straight. I do not say it is allowed. I say it is straight.']] },
      { do: 'stay', who: 'abner_fluke', sec: 15, label: 'Wait with him until it pulls', lines: ['Now. One. Two.', 'I made every link of it. I could find my way down blind.'], then: ['What does one say, when one comes down a chain?', ['hero', 'Mind the sheets.']] },
      { do: 'wait', places: 3, label: 'He is on his way down, hand under hand' } ],
    end: ['I am down. I came through the sheets.', 'She looked at my feet. A nine, she said. I thought so.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Number Two Hundred and Thirteen', slot: 'amulet', text: 'The smallest he ever made. It is not for anything. He only wanted you to have something that holds.' } },
    hour: 'Evenings. It is our end that pulls first now.', after: ['There is a harbour here after all. It has turnips in it.'], book: 'Abner Fluke went nine miles down his own chain. In the town Miss Dram pulls it twice every evening, for the record.' },

  // The prayer fisher sells what drifts up by the pound, unopened. She opened one, once, and it wanted a cup of tea.  Leaves: one could cry, and is only happy.  A great undertaking for something very small.
  // True: up here water boils before it is hot, and the whole town has to go down a mile for it; and it does.  Believed: it is a matter of a kettle.
  { id: 'y_tea', name: 'A Proper Cup of Tea', by: 'thomasin_gull', at: 'cloudharbour',
    offer: ['Twopence the pound, wet or dry. I do not open them.', 'I opened one. Once.', 'It asked for a proper cup of tea. There was nothing else in it.', 'It is from Deck Two. What does one do about a thing like that?'],
    yes: 'One puts the kettle on.', no: 'I would not know.',
    steps: [
      { do: 'meet', who: 'oswald_skim', label: 'Ask the cook for hot water', lines: ['Up here it boils before it is hot. You would get damp leaves.', 'A mile further down it would take the skin off you.'] },
      { do: 'listen', who: ['reuben_tapp', 'temperance_dram'], label: 'Hear what the gas man says to that', lines: [['reuben_tapp', 'Let the gas out? For a cup of tea?'], ['temperance_dram', 'If all nine go down together, nobody spills.'], ['reuben_tapp', 'It has never been done, Miss Dram.'], ['temperance_dram', 'A cup is eight ounces. I have allowed for it.']] },
      { do: 'order', things: ['v_bell_hung', 'h_lamp_post', 't_brazier', 'p_tank'], label: 'Let the town down, valve by valve', rhyme: 'Reuben calls across: bell, lamp, stove. The tank last, or we tip.', then: [['it', 'Nine ships go down through the cloud, side by side. It smells of grass.']] },
      { do: 'give', who: 'letitia_oddy', what: 'a cup of tea', label: 'Carry it to Deck Two', lines: ['We are low. Has something happened?', 'For me? But I never told anybody.', 'It is hot.'] } ],
    home: true, end: ['A whole town. A mile down, and a mile up again.', 'She says that it was a little strong.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Key to the Ninth Valve', slot: 'amulet', text: 'It lets down a town by a mile. It has been used for tea, and is kept with the spoons.' } }, flag: 'y_went_down',
    hour: 'Half past four. I shall have the kettle on.', after: ['I open one a day now. Mostly they want somebody to hold the ladder.'], book: 'On the first of the month Cloudharbour goes down a mile. Nobody says what for. Everybody brings a cup.' },

  // A gas fitter has said good morning to the knot woman for eleven years, and she has never once noticed him.  Leaves: a laugh that one did not see coming.  A farce about a wish. (The one quest of this book with a letter to the castle in it.)
  // True: he asked that her knots should never come undone, and offered not to be noticed; both were granted. She has not had her boots off since.  Believed: he is shy and she is deaf. The answer is in his pipe, which is why it is cold.
  { id: 'y_rope', name: 'Somebody Left a Rope Here', by: { thing: 'v_oss_coil', line: 'A new rope with a ribbon round it. It has lain here for days.' }, at: 'cloudharbour',
    offer: [['reuben_tapp', 'Good morning. Oh. You can hear me.'], ['reuben_tapp', 'Eleven years I have said good morning to Miss Bight. She says: draughty.'], ['reuben_tapp', 'I left her a cake once. She gave it to the hens.'], ['reuben_tapp', 'Would you tell her that there is somebody here?']],
    yes: 'I will tell her.', no: 'You might speak up.',
    steps: [
      { do: 'listen', who: ['reuben_tapp', 'lavinia_bight'], label: 'Stand by while he says good morning', lines: [['reuben_tapp', 'Good morning, Miss Bight.'], ['lavinia_bight', 'Wind is getting up.'], ['reuben_tapp', 'I have brought you the good hemp.'], ['lavinia_bight', 'Somebody has left a rope here again.'], ['reuben_tapp', 'It has a ribbon on it.'], ['lavinia_bight', 'And litter.']] },
      { do: 'meet', who: 'lavinia_bight', label: 'Tell her that he is standing there', lines: ['Who? There is nobody. I know every soul on this deck.', 'If you want to be of use, undo my boots.', 'Nothing I tie comes undone. I have slept in them for years.'] },
      { do: 'letter', from: 'Rolled up in the bowl of a cold pipe', hand: 'neat', on: [['reuben_tapp', 'It is in the pipe. That is why I do not light it.']], text: 'Sir. Miss Bight goes over the rail twenty times a day, on nothing but her own knots. Let none of them ever come undone. I do not ask that she should notice me. R. Tapp, gas fitter. On the back, in another hand: They will not. She will not. V.', then: [['reuben_tapp', 'Would you have a light?']] },
      { do: 'find', what: 'p_candle', as: 'light', label: 'Light his pipe', lines: ['The paper burns first. Then the tobacco, which has waited.'], then: [{ who: 'lavinia_bight', say: 'Who is smoking? Here? Under the gas? You! Idiot!', act: 'argue' }] } ],
    end: [['reuben_tapp', 'Idiot, she said. To my face.'], ['reuben_tapp', 'Her knots will slip now. I had better go and hold the rope.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots, Slept In', slot: 'boots', text: 'On for eleven years. When they came off at last, she threw them at him.' } },
    who: 'reuben_tapp', hour: 'Whenever she goes over the rail. I have the other end.', after: [['reuben_tapp', 'You must excuse me. I am being shouted for.']], book: 'Lavinia Bight ties everything twice now. Reuben Tapp holds the other end, and is told that he is holding it wrong.' },

  // The landlady wants her best table back from a brawl that has gone on since spring.  Leaves: a big soft bruise.  A wake that looks like a farce.
  // True: they fight in turns, an hour each, to keep the chair of her father, who went over the side; and she has known it all along, and nobody asked her.  Believed: it is about nothing, as such things are.
  { id: 'y_brawl', name: 'The Table by the Door', by: 'beryl_tunn', at: 'cloudharbour',
    offer: ['Duck. Thank you. What will it be?', 'That has been going on since spring. It has its own table.', 'I want the table back. It is the good one.', 'Find out what it is about. I am not going to ask them.'],
    yes: 'I will ask them.', no: 'I only came for a drink.',
    steps: [
      { do: 'listen', who: ['burl_bramley', 'small_dutch'], label: 'Get near enough to hear them', lines: [['burl_bramley', 'Your left, Dutch.'], ['small_dutch', 'Much obliged. How is your mother?'], ['burl_bramley', 'Up and about. Are you on tomorrow?'], ['small_dutch', 'From ten. Mind the chair!']] },
      { do: 'stay', who: 'burl_bramley', sec: 20, label: 'Take a turn', lines: ['An hour each. Nobody gets tired that way.', 'Old Tunn went out to see to a rope. Keep my seat, he said.', 'So we keep it.'], then: [['burl_bramley', 'We did not like to mention it to his girl.']] },
      { do: 'give', who: 'beryl_tunn', what: 'the cap that lay on the chair', label: 'Bring her what lay on the chair', lines: ['I know whose it is. I bought it for him.', 'Twenty men take turns for my father. Nobody asked me if I wanted one.'] } ],
    end: ['Hold my tray.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Flat Cap, Reserved', slot: 'helm', text: 'It lay on a chair from spring to autumn. Twenty men were hit for looking at it.' } },
    hour: 'Any evening but Monday. On Mondays I fight.', after: ['It wobbles, that chair. He never said a word about it.'], book: 'The brawl goes on. On Mondays the landlady comes out from behind the bar, and they all take their hats off first.' },

  // Somebody buys every feather that the hen woman's hens let fall, and when he is asked what for he admires the railing.  Leaves: one looks up.  A detective story with poultry.
  // True: it is Amiel. High up an old seraph burns his own wings to keep a light on, and says that he has seven left; the hens are to make it last.  Believed: he is mad, or he is building a hen.
  { id: 'y_feathers', name: 'Sold by the Sack', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_scare'] },
    offer: ['Marigold! Inside! Not you. The hen.', 'A gentleman buys all my feathers. He says good evening at breakfast.', 'I asked him what they were for. He admired the railing.', 'Now he asks if they could moult faster. Go after him, would you?'],
    yes: 'I will see where he goes.', no: 'They are only feathers.',
    steps: [
      { do: 'follow', label: 'Follow the feathers', signs: [['h_sacks', 'A white feather. A brown one. He has filled the sack too full.'], ['h_signpost', 'A note, pinned to the rail: So sorry about the feathers. A.'], ['v_oss_haul', 'From the last mast a rope goes on up. He ties very bad knots.']] },
      { do: 'listen', who: ['oriphel', 'amiel'], label: 'Listen at the foot of the mast', lines: [['oriphel', 'He is down to five.'], ['amiel', 'He told me seven.'], ['oriphel', 'He tells everybody seven. I count them when he nods off.'], ['amiel', 'And these? Do they burn?'], ['oriphel', 'They stink. He says that it is like having company.']], then: [['amiel', 'Oh. Good evening. What a well-kept mast.']] } ],
    home: true, end: ['He burns them? He burns Marigold?', 'That is not what one does with feathers. Whoever brought him up?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Collar with Marigold in It', slot: 'shoulders', text: 'One brown feather. Marigold has been told that it went to a good cause. She would like it back.' } },
    hour: 'First thing. Three dozen of us are up, and one has sense.', after: ['I give him a sack and a half now. He thinks I cannot count.'], book: 'Tabitha Roost lays a brown feather on top of every sack, so that whoever gets it has something to look at.' },

  // The hen woman has made a quilt for somebody at the top of the sky who burns his own wings.  Leaves: the shoulders come down.  The good end of a long tale; it may be the warmest thing in the book.
  // True: all he wanted was that somebody should be in; and it need not be him, and it need not be gold.  Believed: he has to be beaten, and that is all that can be done for him.
  // It stands beside the end of chapter 10 and does not tell it: the fight is the land's own, and what the seraph says in it is his.
  { id: 'y_quilt', name: 'Four Hundred Hens', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_feathers'], felled: ['comet_road'] },
    offer: ['Four hundred hens in it, and it weighs nothing. Miss Dram was speechless.', 'A quilt. One does not burn feathers. One lies down under them.', 'Amiel did the corners. He will not say who it is for.', 'You are going up, I hear. Put it round the old fool, would you?'],
    yes: 'I will put it round him.', no: 'I travel light.',
    steps: [
      { do: 'meet', who: 'amiel', label: 'Ask Amiel who it is for', lines: [['hero', 'Is he cold, up there?'], 'Yes.', 'Dear me. I have answered one.'] },
      { do: 'lair', lair: 'silent_throne', at: 'comet_road', where: 'end', label: 'Go up to whoever keeps the light on' },
      { do: 'give', who: 'aurion', what: 'a quilt', at: 'silent_throne', where: 'end', label: 'Put it round him', lines: ['I am not cold. Nobody is to worry.', 'What is this brown one?', ['hero', 'That is Marigold.'], 'Then I shall sit down. Only until somebody comes.'] } ],
    end: ['He has been asleep since Sunday. There are nine hens on him.', 'It is dark up there now. We hang out a lantern, and take turns.'],
    pay: { gold: 3, xp: 3, thing: { name: 'What Was Left Over', slot: 'chest', text: 'A waistcoat, quilted, out of the last of the feathers. It does not shine at all. It is warm.' } }, flag: 'y_lantern',
    who: 'aurion', hour: 'Mornings. They tell me that one can simply wait for them.', after: ['Hush. He has only just turned over.'], book: 'Where the gold light used to be there is a lantern on a pole. Every deck of Cloudharbour has its evening.' },

  // ================================================================ higher up
  // A novice lays stones at night under monks who have not noticed that their floor is gone, and may not lie when the oldest asks him whether it holds.  Leaves: one says it, and hears oneself.  A trial of one question.
  // True: the old man has known about the floor for sixty years; he asks about the other thing.  Believed: it is about the floor.
  { id: 'y_holds', name: 'Does It Hold', by: 'brother_herbert', at: 'cloudbreak_cloister',
    offer: ['White cross, step. No cross, do not. I lay the stones at night.', 'They have not noticed about the floor. Father Anselm kneels on air.', 'Today he means to ask me whether it holds. And I have taken vows.', 'You have not. Would you tell him that it does?'],
    yes: 'I will talk to him.', no: 'I would rather not lie.',
    steps: [
      { do: 'carry', what: 'v_altar_ashlar', name: 'A real stone', rule: 'whole', to: 'end', label: 'Take him a stone to kneel on', lines: { up: { who: 'brother_herbert', say: 'It is out of the bakery. Nobody has asked about the bread.' }, hurt: 'A corner is off.', out: 'It goes down beside his knees. Under it there is only weather.' } },
      { do: 'meet', who: 'father_anselm', where: 'end', label: 'Lay it down by Father Anselm', lines: ['Come round where I can see you. Never mind the floor.', 'So they have all looked down. I did that in my first winter.'] },
      { do: 'choose', title: 'He asks whether it holds', lines: [['father_anselm', 'I mean the other thing. Sixty years I have prayed. Does it hold?']], opts: [
        { name: 'It holds', line: 'He will go on as he is, and be content.', usual: true, say: [['father_anselm', 'Good. Then I will just finish this one.']], end: ['What did you say to him? No. Do not write and tell me.', 'He is humming.'], book: 'Father Anselm prays on, over nothing. Brother Herbert has got as far as his knees, and lays him a stone each feast day.' },
        { name: 'Nobody hears you', line: 'He could get up. He is eighty-four.', say: [['father_anselm', 'Nobody?'], ['father_anselm', 'Then I may say what I like. Help me up.']], end: ['He walked out over my stones. There were just enough.', 'He has not stopped talking since. He says it is the same, only warmer.'], book: 'Father Anselm sits on the outer wall in the sun and says what he likes. Brother Herbert has had to look up some of the words.' } ] } ],
    end: ['He is humming.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Stone from Under His Knees', slot: 'legs', text: 'Laid at night, so that he should not notice. He noticed. He moved over a little, to make it easier.' } },
    hour: 'Nights. That is when I do the floor.', after: ['He thanked me for the floor. How long has he known?'], book: 'Brother Herbert has got as far as his knees.' },

  // A wife has kept her husband's place in the queue for heaven for two hundred years, and he only went to stretch his legs.  Leaves: one wants to take somebody's arm.  A comedy of errors with one corner that hurts.
  // True: he found a gap nine corners on, and has kept it for her ever since; word of it comes down the line and is about ducks when it arrives.  Believed: he is lost.
  { id: 'y_queue', name: 'Keeping His Place', by: 'edith_medlar', at: 'pearl_gates', need: { done: ['y_number'] },
    offer: ['This place is taken. My husband is only stretching his legs.', 'Two hundred years. Arnold never could stand still.', 'I would go and look for him, but then we lose the place.', 'Would you stand here? On the mark. He will ask if it was kept.'],
    yes: 'I will keep your place.', no: 'I am not in this queue.',
    steps: [
      { do: 'stay', who: 'mister_teasel', sec: 15, label: 'Stand on the mark for her', on: [['gamaliel', 'Nobody will be called today! I say so every morning now.']], lines: ['He found a gap, nine corners on. He is keeping it for her.', 'He sends word down the line. By here it is always about ducks.', 'I would have told her. One does not like to address a hat.'] },
      { do: 'lead', who: 'arnold_medlar', to: 'gate', label: 'Bring Arnold back down the queue', lines: { up: 'I cannot leave. I am holding this for Edith.', on: ['She has one as well? At the back?'], fear: 'Excuse us. We are not pushing in. We are pushing out.', out: 'You might have come and looked.' }, then: [['edith_medlar', 'I was keeping your place.'], ['arnold_medlar', 'I was keeping yours.']] } ],
    end: ['We have given up both. One can see the whole queue from over here.', 'The gentleman behind me has moved up one. He wept.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Two Tickets, Stuck Together', slot: 'ring', text: 'Nine corners apart for two hundred years. Now one cannot get a fingernail between them.' } },
    hour: 'Afternoons. We sit down in the afternoons now.', after: ['He has found a bench. He sat on it for a whole hour.'], book: 'Edith and Arnold Medlar have left the queue for heaven, arm in arm. Nobody had known that one could.' },

  // A ballad seller keeps a star awake with stories, because the road goes dark when it shuts its eye.  Leaves: a yawn, the good kind.  A bedtime story.
  // True: the star has been dropping with sleep for nineteen years and has not liked to say so, because she looks so pleased.  Believed: it is bored, and has to be entertained.
  { id: 'y_star', name: 'It Is Nodding Off', by: 'madge_farthing', at: 'astral_plane',
    offer: [{ say: 'Do something. Anything. It is nodding off!', act: 'point' }, 'When that one shuts its eye the road goes out. I am on it.', 'Nineteen years of stories. I am down to the ones about my aunt.', 'It looked up when you came. Would you do that again, but bigger?'],
    yes: 'I will give it something.', no: 'Let it sleep.',
    steps: [
      { do: 'kill', n: 12, label: 'Be worth looking at: {n} of {of}', on: ['Swing it wide! It is a long way off!'], then: ['The lid went up! Did you see? That was better than my aunt.'] },
      { do: 'find', what: 'p_worldegg', as: 'touch', where: 'gate', label: 'It is looking at you. Go nearer', lines: [['near_star', 'That was lovely. They have all been lovely.']], then: [['near_star', 'I did not like to say. She looks so pleased when I look.'], ['near_star', 'I have not shut my eye since she came. Would she mind?']] },
      { do: 'stay', who: 'madge_farthing', sec: 15, label: 'Sit with her while it gets dark', lines: ['All that time? And it never said?', 'Well. Good night, then.'], then: [['it', 'The road goes out. One can still sit on it.']] } ],
    end: ['I tell it the one about the bishop, very quietly. It does not hear.', 'That is the nice part.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'A Shawl with Ballads On', slot: 'shoulders', text: 'Nineteen years of stories, pinned on one by one. The newest is a single line: ask it how it is.' } },
    hour: 'When it is properly dark. I have got to like it.', after: ['Sh. It is snoring. You can feel it in the road.'], book: 'One star over the Plane is dark for a few hours every night. Somebody sits beside it with a lantern turned down low.' },

  // In the ice of a comet stands a wish in a child's hand: make my brother go away. It is signed by the clerk who weighs everybody, every morning.  Leaves: a very long breath, let go.  A letter that is fifty years late.
  // True: his own wish lies behind hers, deeper, and was there first.  Believed (by her, all her life): she did it.
  { id: 'y_wish', name: 'Make My Brother Go Away', by: { thing: 'p_ice_a', where: 'way', line: 'In the ice, in a round careful hand: make my brother go away.' }, at: 'comet_road', need: { done: ['y_weight'] },
    offer: ['Every wish that was ever made on this star is frozen into it.', 'This one is signed: Temperance Dram, aged six, two stone nine.', ['hero', 'She weighs everybody. Every morning.']],
    yes: 'Take it out of the ice.', no: 'Let it travel on.',
    steps: [
      { do: 'find', what: 'p_ice_b', where: 'way', as: 'break', label: 'Break the wish out of the ice', lines: ['Behind it is a second one. It lies deeper. It was there before hers.'] },
      { do: 'letter', from: 'Frozen into the tail of a comet', hand: 'child', text: 'Please I want to see the sea. I can walk there if I start early. Do not tell Temmy because she will cry. Davy Dram, nine, four stone one.' },
      { do: 'give', who: 'temperance_dram', what: 'two wishes', at: 'cloudharbour', label: 'Take them both to Cloudharbour', lines: ['I was six. In the morning his bed was cold.', 'I have counted everybody since. Nobody else has gone.', ['hero', 'His was in the ice first.'], 'He might have told me. I would not have cried.', ['it', 'She writes it down, and has to begin again. The ink has run.']] } ],
    end: [['temperance_dram', 'I have entered it. Davy Dram, four stone one. To the sea, on foot.'], ['temperance_dram', 'It says nothing about me at all.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Weight from a Toy Scale', slot: 'amulet', text: 'A quarter of an ounce. The other pan has been up in the air for fifty years.' } }, flag: 'y_davy',
    who: 'temperance_dram', hour: 'Evenings. I used to go round and count the beds.', after: [['temperance_dram', 'You need not stand on it. Not every day.']], book: 'Temperance Dram has crossed out one line and written in another. In the mornings she lets people walk past the scales.' },
];
