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
    say: ['Two pounds heavier today. New armour or a second helping?', 'Even a ghost weighs something. Don\'t think they haven\'t tried it.', 'Four ounces missing from Dutch. Check behind the stove for his ear.'] },
  zadok_sill: { name: 'Zadok Sill', job: 'Undertaker', look: 'man of sixty, long and stooped, black coat gone green, holds his forearms a little forward even when there is nothing on them', k: 'worker', model: 'folk_halric',
    say: ['Mind the hatch. That\'s the churchyard you\'re standing on.', 'I keep the service short. Wind takes the words right out of your mouth.'] },
  cornelius_gusset: { name: 'Cornelius Gusset', job: 'Tailor of parachutes', look: 'man of sixty-five, round, plum waistcoat, pins down the lapel in ranks, wears one of his own packs even at table', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['Arms wide. Now scream. There, that\'s how you\'ll look in flight.', 'Full refund if it fails. Bring the pack back in person.'] },
  abner_fluke: { name: 'Abner Fluke', job: 'Anchor smith, from habit', look: 'man of fifty, broad, burnt forearms, leather apron, a small neat number stamped into everything he owns, his spoon too', k: 'worker', model: 'folk_dain',   // no `is`: he goes away at the end of y_fluke, so the town's smithy must be somebody else's
    say: ['Never mind why a flying town needs anchors. Keeps me in work.', 'Father forged anchors too. Mind you, he had a sea.'] },
  tabitha_roost: { name: 'Tabitha Roost', job: 'Hens, on strings', look: 'woman of fifty-five, wide skirts, three dozen strings tied to her belt with a hen at the end of each, one more hen on her hat', k: 'merchant', model: 'folk_zahra',
    say: ['They\'re hens. Flight\'s what happens when they miss the floor.', 'Sit! That\'s for the hen. Well, stay if you\'re comfortable.'] },
  thomasin_gull: { name: 'Thomasin Gull', job: 'Prayer fisher', look: 'woman of fifty, square, oilskins, crumbs of sealing wax on her sleeves like fish scales, a landing net twice her own length', k: 'merchant', model: 'folk_nell', is: 'npc_enchant',
    say: ['I pay by weight. Give a prayer time to dry first.', 'They go up in the stove without a wisp of smoke.', 'Little prayers slip right through the mesh.'] },
  reuben_tapp: { name: 'Reuben Tapp', job: 'Gas fitter', look: 'man of forty-eight, mild, thin hair combed for somebody, a cold pipe in his mouth, a spanner on a ribbon', k: 'worker', model: 'folk_quill', is: 'npc_gems',
    say: ['I fill eight gas bags. Ninth one was full when I took the job.', 'Step away from the gas with that. A little further. Other island, ideally.'] },
  lavinia_bight: { name: 'Lavinia Bight', job: 'Knot woman', look: 'woman of forty-five, lean, rope burns round both wrists like bracelets, hair in a bowline, boots laced to the knee', k: 'worker', model: 'folk_rowena', is: 'npc_socket',
    say: ['Loop it twice, pull it through. That\'s a marriage round here.', 'Still holding? One of mine.'] },
  beryl_tunn: { name: 'Beryl Tunn', job: 'Landlady of the Cloudy Tankard', look: 'woman of thirty-eight, tall, sleeves rolled, carries her tray on the arm like a shield, and it has dents', k: 'merchant', model: 'folk_bess', is: 'npc_gamble',
    say: ['Loose teeth in the jar please. Help yourself on the way out.', 'Last orders when the last man drops.'] },
  burl_bramley: { name: 'Burl Bramley', job: 'Fights from nine till ten', look: 'huge man of forty with a tender face, knuckles in clean bandage, takes his hat off before he hits anybody', k: 'worker', model: 'folk_ulf',
    say: ['Got you down for a bloody nose at half past. Any trouble with that?', 'Wife thinks I come here to drink. Don\'t spoil it.'] },
  small_dutch: { name: 'Small Dutch', job: 'Fights from ten till eleven', look: 'small man of fifty, clerk by day, two teeth and an ear gone since spring, his spectacles in a tin for safety', k: 'worker', model: 'folk_tomas',
    say: ['Mind my spectacles. I\'ve run out of ear to hang them on.', 'This is my first fight. It\'s lasted most of the year.'] },
  oswald_skim: { name: 'Oswald Skim', job: 'Cook', look: 'big man of forty, wet to the elbows and not even warm, apron down to his boots', k: 'worker', model: 'folk_bjorn', is: 'npc_alchemist',
    say: ['Pot\'s boiling, spuds are raw. Welcome to the clouds.', 'Put those in on Sunday. Any day now.', 'Fished a pirate out of the broth. Poor sod had frostbite.'] },
  letitia_oddy: { name: 'Letitia Oddy', job: 'Came up for a christening', look: 'tiny woman of eighty, in her travelling hat, a packed bag beside her chair', k: 'old', model: 'folk_hilda',
    say: ['Came for my nephew\'s christening. He\'s thirty-four now.', 'Still looking out for the boat they promised.'] },
  // ---- from higher up
  amiel: { name: 'Amiel', job: 'Down for the evening', look: 'man of no age, tall, thin, beautiful posture, somebody\'s old coat with straw in the cuffs, three grey wings folded away under it, spotless bare feet', k: 'church', model: 'folk_ferris',
    say: ['How nice to see you. Shall we talk about the weather?', 'Only down for the evening. Been quite a long evening.'] },
  oriphel: { name: 'Oriphel', job: 'Comes for the sacks, drunk', look: 'small stout angel, five wings, a porter\'s leather cap, a sack hook, a bottle of altar wine in the sack, looks at nobody\'s face', k: 'church', model: 'folk_gorm',
    say: ['Used to spend my nights taking requests. Now I take doubles.', 'Even with a pillow over my head I heard every breath.', 'Please don\'t give me your name. I might start listening for it.'] },
  aurion: { name: 'Aurion', job: 'Kept the light on', look: 'very tall old man, sitting, a gold coat gone at the elbows, one wing left, the hands of a stoker', k: 'old', model: 'folk_edric',
    say: ['Just resting my eyes. Is it light yet?', 'Hello? Any sign of life in there?'] },
  gamaliel: { name: 'Gamaliel', job: 'Caller of numbers', look: 'cherub: an old bald toothless head between two small wings, in a starched collar, a brass bell under it', k: 'old', model: 'folk_quill',
    say: ['Next! Sorry, clearing my throat. Back in line.', 'I\'d shrug but I\'m a little short of shoulders.'] },
  cosmo_spurling: { name: 'Cosmo Spurling', job: 'Deck One, and complains', look: 'mean narrow man of fifty in a fur collar, a telescope for looking into other people\'s windows, a speaking trumpet for telling them', k: 'merchant', model: 'folk_varric',
    say: ['You\'re breathing on Deck One. Kindly do that on your own deck.', 'Missed the watch with my chamber pot. Some lucky farmer\'s got a hat.', 'I\'d prefer funerals after breakfast. Nearly dropped a duke in my egg.'] },
  near_star: { name: 'The Nearest Star', job: 'Listening', look: 'a soft round light twelve metres across, with one heavy lid', k: 'old', model: 'npc_chorus',
    say: ['I\'m listening. Take your time.', 'You must have heard another star snoring.'] },
  // ---- who fell, and who was underneath
  rupert_gusset: { name: 'Rupert Gusset', job: 'Customer number thirty-one', look: 'man of thirty, silk harness over a good waistcoat, oak leaves in his hair, barefoot, walks as if the ground might be taken away', k: 'merchant', model: 'folk_finn',
    say: ['I got to know the others by their boots. Plenty of time to study.', 'Walking! Bloody marvellous invention.', 'Keep your eyes down. You don\'t want to see what\'s coming.'] },
  martha_dunnock: { name: 'Martha Dunnock', job: 'Six acres and a chain', look: 'short strong woman of sixty, sleeves rolled, clothes pegs down the front of her apron where the buttons were, hands red from washing', k: 'worker', model: 'folk_greta',
    say: ['Good soil here. Hard to get anything to stick in it, mind.', 'Told a goblin where to put his spear. He took me at my word.', 'Another leg? Leave it by the gate with the others.', 'Head flew past hollering numbers. Half the cemetery went to its feet.'] },
  hettie_barley: { name: 'Hettie Barley', job: 'What is left of a farm', look: 'thin quick woman of sixty-eight, a man\'s coat, a ladle through her belt, always looks past you at the field', k: 'old', model: 'folk_marta',
    say: ['Jem says leave it be. Said that about the hole in the roof.', 'Someone\'s uncle came through the rafters. Dead as mutton. Lovely suit, though.', 'Flying head called eleven. Grandfather came up through the turnips asking for toast.'] },
  jem_barley: { name: 'Jem Barley', job: 'Says leave him be', look: 'large man of seventy on an upturned bucket, pipe, deaf when it suits him', k: 'old', model: 'folk_tobin',
    say: ['What\'s a scarecrow meant to do besides stand there?', 'He says good evening. Manners cost nothing.'] },
  // ---- on the ways between
  nathaniel_tompion: { name: 'Nathaniel Tompion', job: 'Master gunner', look: 'man of seventy, blue powder scars down one cheek, reading glasses on a string, wool in his left ear', k: 'guard', model: 'folk_tobin',
    say: ['Try the other ear. This one\'s just for show.', 'I read the longer ones at night. Short ones keep me up.', 'They yell about eating my heart. I make them say it twice.'] },
  hannah_pike: { name: 'Hannah Pike', job: 'Has been to the office', look: 'woman of fifty-two, hat pinned down for weather, walking boots worn flat, a letter case under her arm', k: 'merchant', model: 'folk_ysabet',
    say: ['Twenty-six in the book. As if they\'d lost a crate of eggs.', 'Seventh visit to the office. I know every flower in that carpet.'] },
  brother_herbert: { name: 'Brother Herbert', job: 'Novice, and the floor', look: 'man of twenty-two, habit white with stone dust, chalk behind his ear, a trowel where the beads should hang', k: 'church', model: 'folk_cael',
    say: ['Refectory floor\'s next. They\'ve been eating with their feet in a cloud.', 'Used to be forty brothers here. Keep your eyes on me.'] },
  father_anselm: { name: 'Father Anselm', job: 'At prayer', look: 'man of eighty-four, kneels bolt upright over nothing at all, habit darned many times at the knee, bright amused eyes', k: 'church', model: 'folk_zebulon',
    say: ['Come in. Mind the great deal of nothing under your feet.', 'The view improves once you stop looking at it.'] },
  edith_medlar: { name: 'Edith Medlar', job: 'In the queue', look: 'woman of seventy in her burial best, good gloves, a ticket pinned to her collar, one foot always on a chalk mark', k: 'old', model: 'folk_agnes',
    say: ['We move one pace a year. Moved two once. People wept.', 'I\'m leaning, dear. You\'ll know when I push.', 'Fellow ahead died of plague. Still gives a cough to mark the hour.'] },
  arnold_medlar: { name: 'Arnold Medlar', job: 'Also in the queue', look: 'man of seventy, burial suit, hat in both hands, moves from one foot to the other and back', k: 'old', model: 'folk_quill',
    say: ['Couldn\'t stand still to save my life. Got plenty of practice after.', 'Careful of the cord. That\'s all that keeps us in order.'] },
  mister_teasel: { name: 'Mister Teasel', job: 'The gentleman behind', look: 'very correct man of sixty, rolled umbrella, the two coins pushed up on his forehead like spectacles', k: 'royal', model: 'folk_halric',
    say: ['After you. I can wait. I\'ve proved it.', 'I could stitch that hat from memory. The back of it, anyway.', 'Knight cut in once. We handed him back down the line in instalments.'] },
  madge_farthing: { name: 'Madge Farthing', job: 'Ballads, a penny', look: 'hoarse woman of sixty, striped shawl with ballad sheets pinned all over it like washing, sits with her back to the road', k: 'merchant', model: 'folk_ilse',
    say: ['A copper for a love song. Two if someone dies in it.', 'Cover that yawn before it reaches the other side.'] },
  theobald_croft: { name: 'Theobald Croft', job: 'Has half a wall', look: 'red-faced farmer of sixty with a hedge knife, stands with his nose over the edge of his island', k: 'worker', model: 'folk_dain',
    say: ['Other half of my garden wall\'s on Ottery\'s island now.', 'See my ladder over there? Bastard\'s still got it.', 'Twenty years telling him to trim that hedge. I miss our talks.'] },
  colm_ottery: { name: 'Colm Ottery', job: 'Has the other half', look: 'thin farmer of sixty, a ladder over his shoulder that he never puts down, squints across at the next island', k: 'worker', model: 'folk_quill',
    say: ['Keep his ladder under cover. No sense letting it rot.', 'Next time our islands touch I\'ll trim the hedge. An inch.'] },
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
  { id: 'y_oak', name: 'Not With These Gentlemen', by: { thing: 'v_oss_sail', where: 'way', line: 'One man in this hanging tree has a parachute instead of a noose.' }, at: 'gallows_road',
    offer: [{ who: 'rupert_gusset', say: 'Help! I\'m not with the gentlemen to my left!', act: 'wave' }, ['rupert_gusset', 'Someone\'s pinched my boots. Fair assumption, under the circumstances.'], ['rupert_gusset', 'Here come the pallbearers. They bury anything in a tree.'], ['rupert_gusset', 'Keep them occupied while I get out of these straps!']],
    yes: 'I\'ll bury the bastards.', no: 'Hang on a bit longer.',
    steps: [
      { do: 'hold', who: 'rupert_gusset', sec: 30, of: ['hook_pallbearer', 'hookjaw'], where: 'way', label: 'Fight off Rupert\'s pallbearers', lines: ['I talked the crows out of my left eye. The right one\'s still negotiating!', 'See? Fine healthy lungs! PUT THE SHOVEL DOWN!', 'Father sold thirty parachutes. No word back, so I tried one myself.'] },
      { do: 'find', what: 'v_satchel', where: 'side', as: 'open', label: 'Inspect the pack in the ditch', lines: ['Another parachute, sunk deep in the mud. Every stitch intact.'] },
      { do: 'lead', who: 'rupert_gusset', to: 'end', label: 'Lead Rupert to safety', lines: { up: 'Number twenty-seven. I\'d hoped to meet him on his feet.', on: ['Father offers a refund if it fails. No takers yet.'], fear: 'Tree\'s looking good right now!', out: 'My parachute did open, by the way.' }, then: [['hero', 'How far up?'], ['rupert_gusset', 'About halfway down the oak.']] } ],
    end: [['rupert_gusset', 'Tell Father it opened if you reach Cloudharbour before me.'], ['rupert_gusset', 'I\'m walking home. At least till I run out of road.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ring of a Rip Cord', slot: 'ring', text: 'He pulled it the whole way down. It is in perfect order.' } },
    who: 'rupert_gusset', hour: 'Any hour, so long as I can stand on it.', after: [['rupert_gusset', 'The gentlemen in the tree nod when the wind picks up.']], book: 'An oak finally opened Rupert\'s parachute for him. He\'s walking back to his father\'s shop in the sky.' },

  // A widow on the heath has an anchor in her barn; its chain goes up into the clouds, and every evening somebody up there pulls back.  Leaves: a hand on the mouth.  A love story with nine miles in it.
  // True: it is a lonely smith, whose first anchor it is that ever held.  Believed: it is Albert, who dug wells, and with whom two tugs meant that he was all right. She cannot read; we can.
  { id: 'y_anchor', name: 'Mind the Sheets', by: 'martha_dunnock', at: 'forsaken_wilds',
    offer: ['Watch the washing! Goblins are after the chain between those sheets.', { say: 'Fell through my barn three years ago. Goes clear up into the clouds.', act: 'point' }, 'Every evening I tug twice and someone tugs back. Albert\'s old signal.', 'Will you guard me while I give it a pull?'],
    yes: 'Pull. I\'ve got the goblins.', no: 'Try when it\'s quiet.',
    steps: [
      { do: 'hold', who: 'martha_dunnock', sec: 40, of: ['goblin_sapper', 'goblin_drummer'], where: 'gate', label: 'Protect Martha while she signals', lines: ['Two pulls. Give him a moment. Albert always took his time.', 'Get your filthy paws off the pillowcases!', 'Two back! Down the well that meant he was safe.'] },
      { do: 'letter', from: 'Let down on a chain, on a hook', hand: 'neat', on: [['it', 'A strip of tin slides down the chain. Someone\'s scratched a message on it.']], text: 'To whoever is down there. I have made two hundred and twelve of these, and yours is the first that ever caught. I pull twice so that you know that I know. It seems to be good ground. Is there anything you need? I have only anchors. A. Fluke, smith, Cloudharbour, Deck Four.' },
      { do: 'choose', title: 'What does it say?', lines: [['martha_dunnock', 'Never learnt my letters. What\'s Albert got to say?']], opts: [
        { name: 'Read it as it stands', line: 'Tell Martha it\'s Abner Fluke, a smith in Cloudharbour.', usual: true, flag: 'y_abner', say: ['Two hundred and twelve anchors? Has that poor man got nobody to talk to?'], end: ['Three pulls tonight. That\'ll give him something to think about.', 'How does one start a conversation? I\'ve only ever had Albert.'], book: 'Martha knows who\'s up there. She\'s added a third pull to ask Abner if he\'s warm enough.' },
        { name: 'Say that it is from Albert', line: 'Let her think the answer came from her husband.', flag: 'y_albert', say: ['My Albert couldn\'t write a word.', 'I suppose somebody taught him up there. He always wanted to learn.'], end: ['He wants to know if I need anything?', 'First time he\'s ever asked me that.'], book: 'I told Martha the note came from Albert. Each night she tells her husband about her day, two tugs at a time.' } ] } ],
    end: ['I\'ll give that chain a good tug tonight.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Clothes Peg', slot: 'ring', text: 'It held one corner of a sheet. On the other end of that line there was a town.' } },
    hour: 'Evenings. I have to be by the chain in any case.', after: ['Wonder if he gets plums that high up. I could send some.'], book: 'Martha and the stranger above the barn are in touch.' },

  // An old woman cannot eat while the scarecrow stands out there, because he wishes people good evening.  Leaves: warm hands.  A fairy tale with soup.
  // True: he is an angel who could not bear to be asked any more and went where nobody asks; and he hears the one prayer that is said for him, every night, by her.  Believed: he is a madman, or straw.
  { id: 'y_scare', name: 'Soup for a Scarecrow', by: 'hettie_barley', at: 'crowfield',
    offer: ['Take our scarecrow some soup before it gets cold.', 'Jem says he\'s straw. Straw doesn\'t wish you good evening.', 'Four years out there, and every night I pray he\'ll come inside.', 'I tried going out myself. The crows nearly had my ankles off.'],
    yes: 'Hand me the bowl.', no: 'Better let him be.',
    steps: [
      { do: 'hold', who: 'amiel', where: 'way', sec: 35, of: ['crow_coat', 'rook_nurse'], label: 'Guard Amiel while he eats', on: [['amiel', 'Good evening. Perfectly ordinary scarecrow here. Oh, soup! Duck!']], lines: ['Nobody expects a thing from a scarecrow. Such a blessed change.', 'Watch the big one. Five eggs and a temper to match!', 'I can still hear Hettie\'s prayers, though. She wants me to come inside.'], then: [['hero', 'The door\'s open. Come in.'], ['amiel', 'Oh, look. They\'ve brought me an eye. How kind.']] },
      { do: 'slay', foe: 'rook_nurse', name: 'The Big One', title: 'Five Eggs, No Patience', trait: 'grows', with: 'crow_coat:2', where: 'way', size: 1.5, label: 'Defeat the mother crow', rise: 'Every corpse feeds me! Lie down and let\'s see how big I get!', fall: 'My eggs... please, somebody keep them warm.' },
      { do: 'lead', who: 'amiel', to: 'gate', label: 'Bring Amiel back to the fire', lines: { up: 'I only meant to stay till sundown.', on: ['Does one knock? I\'ve always been on the listening end.'], fear: 'So sorry. Just passing through!', out: 'Could I sit by the fire? How strange to be asking for something.' } } ],
    home: true, end: ['Two bowls he ate. Even thanked the spoon.', 'Three wings under that coat. Jem says it\'d be rude to count again.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Old Coat, Let Out', slot: 'shoulders', text: 'Hettie hemmed the slits in the back. She counted, and said nothing, and hemmed the third one too.' } }, flag: 'y_came_in',
    hour: 'Supper. I always make for one more.', after: ['He dries the dishes till the pattern comes off.', 'Sits on five eggs every night. Says he made a promise.'], book: 'Hettie\'s scarecrow came inside at last. He\'s taken the mother crow\'s place on her five eggs, wings and all.' },

  // The head of an old cherub lies in the snow and has stopped in the middle of a number; somebody was next.  Leaves: one would like to sit down.  A ghost story told by an official.
  // True: the one who was next left the queue to look for him, lies down here, and gets up when she is called. He has called numbers for a thousand years and has never seen anybody let in.  Believed: he only wants to go home.
  { id: 'y_number', name: 'Forty-One Thousand and...', by: { thing: 'p_snow_a', where: 'way', line: 'Something at the bottom of a round hole in the snow is snoring.' }, at: 'frozen_ossuary',
    offer: [['gamaliel', 'Forty-one thousand and... Oh! Who\'s there?'], ['gamaliel', 'I call numbers at the gates of heaven. Fell halfway through a number.'], ['gamaliel', 'If I wake up shouting here, the wrong people climb out of their graves.'], ['gamaliel', 'Carry me somewhere quiet. I\'m only a head. Easy does it.']],
    yes: 'I\'ll keep it quiet.', no: 'Go back to sleep.',
    steps: [
      { do: 'carry', what: 't_fallen_head', name: 'Gamaliel, asleep', rule: 'asleep', where: 'way', to: 'end', label: 'Carry the sleeping head quietly', lines: { up: 'Two wings, one starched collar and a bald head. Already snoring again.', hurt: 'Eleven! Twelve! Sorry, where was I?', out: 'One eye opens. He finishes his count. A grave splits down the middle.' } },
      { do: 'slay', foe: 'pale_dowager', name: 'Forty-One Thousand and Six', title: 'Next in line', trait: 'polite', where: 'end', rise: 'My turn? Six centuries of humming behind that man! Allow me a bow.', fall: 'How kind. I\'d almost given up.', label: 'Defeat the dead woman in her Sunday best', then: [['gamaliel', 'Forty-one thousand and six. She came looking for me.'], ['gamaliel', 'Six centuries waiting. Always in her best dress.'], ['gamaliel', 'I call the numbers. I\'ve never actually seen anyone get in.'], ['gamaliel', 'Pop me in the post, would you? Mark which side\'s up.']] } ],
    end: [['gamaliel', 'I told the whole queue I\'ve never seen the gates open.'], ['gamaliel', 'Not one person moved.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Ticket 41,006', slot: 'amulet', text: 'Folded and unfolded until it was as soft as cloth. It was next.' } },
    who: 'gamaliel', hour: 'Nights. I shall be awake. You will hear it if I am not.', after: [['gamaliel', 'Do I snore? Hard to hear from this side.']], book: 'Gamaliel went back to heaven by post. He woke twice in transit and called up two entire churchyards.' },

  // ================================================================ the Sky Lanes (only at the gate and in what is fought: src/live/skyship.js has a clock of its own)
  // The gunner rams his shot home with prayers, reads each one out first, and would sooner use the pirates' paper.  Leaves: one looks at one's hands.  A war story.
  // True: theirs are prayers as well, about us; and whoever carried this one is among those that were cut down for it.  Believed: paper is paper. He stands by the stern gun; if he cannot be there when the ship is moored, what he says comes by post.
  { id: 'y_wadding', name: 'Dry Paper', by: 'nathaniel_tompion', at: 'sky_lanes',
    offer: ['I need dry paper for the guns. Speak into this ear.', 'All we have for wadding is prayers.', 'I read each one aloud before I fire. Seems the least I can do.', 'Fetch six scraps off the pirates. I\'ll use those instead.'],
    yes: 'I\'ll search the pirates.', no: 'Keep the guns quiet.',
    steps: [
      { do: 'take', what: 'dry paper', n: 6, of: ['ap_boarder', 'ap_glider', 'ap_whaler', 'ap_monkey'], rate: .6, at: 'sky_lanes', label: 'Take dry paper from pirates {n}/{of}' },
      { do: 'guardian', at: 'sky_lanes', label: 'Defeat the guardian in the Sky Lanes' },
      { do: 'letter', from: 'Out of a pirate\'s breast pocket', hand: 'shaky', text: 'Let the ironclad not come today. It is Alfie\'s first time over the rail, and he is a gardener. If she must come, then let them aim high. I will not ask for anything else this year. E. Larch, his mother.', then: [['nathaniel_tompion', 'Prayers. Their pockets are full of prayers too.'], ['nathaniel_tompion', 'Do you remember who had this one?'], ['hero', 'I didn\'t check.'], ['nathaniel_tompion', 'We never do, do we?']] } ],
    end: ['I\'ve been aiming high ever since. Captain thinks my eyes are going.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Wool for the Left Ear', slot: 'helm', text: 'He took it out to hear you better. He has not put it back. He says that a gunner ought to hear both sides.' } },
    hour: 'When the guns are cold. I can hear a little, then.', after: ['I call for Alfie whenever they board. Still waiting for an answer.'], book: 'We took a mother\'s prayer off a fallen pirate. Before each broadside Tompion calls for her son, a gardener, and aims high.' },

  // A mother wants to know what became of her daughter's ship, and the only one who wrote it down is the man who sank it.  Leaves: cold, and a kind of respect one does not want.  A story about an office.
  // True: he knew all twenty-six by name and waited for the end of the verse.  Believed: a monster's ledger is a list of money.
  { id: 'y_forty', name: 'Under J', by: 'hannah_pike', at: 'sky_lanes',
    offer: ['Help me find my Josie in the ship\'s records.', 'Clerk\'s got the loss down as one ship, twenty-six crew. No names.', 'But the man who sank her writes everything down.', 'Take his book. Try under J, for Josephine.'],
    yes: 'I\'ll look for her name.', no: 'I can\'t do that today.',
    steps: [
      { do: 'guardian', at: 'sky_lanes', label: 'Defeat the man who sank the Margaret' },
      { do: 'letter', from: 'Out of the Reckoner\'s book', hand: 'neat', text: 'The Patient Margaret. Fourth of March, before breakfast. Twenty-six souls. Amos Crouch, master, wished me good morning. Tobias Reed, cook, had just got it to boil. William and Edwin Tarr, brothers, not speaking, held hands. Josephine Pike, rigger, twenty-two, sang. I waited for the end of the verse.' },
      { do: 'choose', title: 'She asks you to read it out', lines: [['hannah_pike', 'I left my glasses behind. Will you read Josie\'s entry to me?']], opts: [
        { name: 'Read it as it stands', line: 'Tell her he waited for Josie to finish singing before he fired.', usual: true, say: [['hannah_pike', 'He waited for the whole verse. Someone heard her sing.']] },
        { name: 'Stop after: sang', line: 'Leave out the part about how long he waited.', flag: 'y_verse_kept', say: [['hannah_pike', 'There\'s another line. Even I can see that.'], ['hero', 'Just the date, Hannah.']], end: ['At least he wrote down that she sang.', 'I found my glasses. Still haven\'t read the rest. Please don\'t say.'], book: 'Hannah reads each family their own line. She folds the page over the end of Josie\'s verse.' } ] } ],
    end: ['She sang till the very end.', 'Twenty-five families still waiting for word. I\'d better get started.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Walking Boots, Worn Flat', slot: 'boots', text: 'They have been to the office seven times. After that they went to twenty-five doors.' } },
    hour: 'After the twenty-fifth door. I am at the fourth.', after: ['They all ask if the name\'s there. Then I read the line.'], book: 'The man who sank the Margaret knew every name on board. Hannah can\'t forgive him that. She\'s taking his page to the other families.' },

  // ================================================================ Cloudharbour
  // The town is a hundred and nine pounds too heavy, and the clerk would like that to be a stowaway.  Leaves: one holds one's breath.  A small tragedy among scales.
  // True: the undertaker has told everybody that his wife is buried, and carries her across each time the wind turns, so that the town stays level; and the clerk, who has her weight by heart, never thought of it until she stood before her.  Believed: somebody is hiding. (From the parcel on there is no joke but his own.)
  { id: 'y_weight', name: 'A Hundred and Nine Pounds', by: 'temperance_dram', at: 'cloudharbour',
    offer: ['Stand still on the scales. Hold that breath. Right.', 'We\'re a hundred and nine pounds heavy. Have been since Monday.', 'Find our stowaway before the whole town tips.', 'Mind the hatch. Anything we drop lands on a farm. They\'ve written.'],
    yes: 'I\'ll follow the tracks.', no: 'Give me a moment.',
    steps: [
      { do: 'follow', label: 'Trace the extra weight {n}/{of}', signs: [['h_crates_town', 'Deep boot prints cross to the east rail. Someone carrying a long parcel.'], ['h_lamp_post', 'Another trail heads west. The tracks change with the wind.'], ['v_oss_haul', 'A yard of grey hair lies in a drift of sawdust.']] },
      { do: 'meet', who: 'zadok_sill', label: 'Question the man carrying the parcel', lines: ['Mind her head. That\'s my wife.', { say: 'I\'m the undertaker. I send our dead down through that hatch.', act: 'point' }, 'Told them I\'d done it for Euphemia. All I did was oil the hinges.'] },
      { do: 'carry', what: 'v_oss_bundle', name: 'a hundred and nine pounds', both: true, who: 'zadok_sill', to: 'house', label: 'Help Zadok carry her across town', lines: { up: [['zadok_sill', 'Take her head, please. I know how to hold her feet.'], ['zadok_sill', 'When the wind shifts I carry her across to keep us level.']], out: 'There we are. Light as a feather. Lord, she was an awful cook.' } },
      { do: 'choose', title: 'A hundred and nine pounds', lines: ['Oh, Euphemia. I was hoping for a stowaway.'], opts: [
        { name: 'Open the hatch with him', line: 'Help him give her the usual burial. He\'ll walk home alone.', say: [['zadok_sill', 'Hold her feet. No, wait. Let me do that.']], end: ['We\'re level again. Right to the ounce.', 'Zadok\'s lost a stone. First time I\'ve ever let a weight go unexplained.'], hour: 'When the wind turns. I am up, and I have my hands free.', book: 'We buried Euphemia. Every time the wind turns, Zadok walks the length of the deck with his arms held out.' },
        { name: 'Write her down as ballast', line: 'Count her weight in the ledger so he can keep her with him.', usual: true, say: ['One parcel of ballast. Mark it to stay aboard.'], end: ['He asked me to put her name in the book.', 'Euphemia barely fits in that column. I wrote small.'], hour: 'Whenever the wind turns. We are up then anyway.', book: 'Euphemia Sill is in the ballast ledger by name. When the wind turns, someone always holds the door for Zadok.' } ] } ],
    home: true, end: ['I\'ve balanced the books. The town\'s level.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Gloves for Counting In', slot: 'gloves', text: 'White, for the hatch. Worn for everybody in Cloudharbour but one. He took them off for her, so that she should know who it was.' } },
    who: 'zadok_sill', hour: 'Whenever the wind turns. We are up then anyway.', after: ['I weigh Zadok every morning now. He\'s never asked why.'], book: 'Temperance accounted for the missing hundred and nine pounds.' },

  // The tailor of parachutes has thirty customers and not one complaint, and asks whether his son's opened.  Leaves: one wants to put one's arm round him, and cannot say why not.  A tragedy in haberdashery.
  // True: thirty people are dead of one careful row of stitches. Nobody else need be, either way: the row can be cut. What is asked is only whether he should know.  Believed (by him): they are too happy to write.
  { id: 'y_moneyback', name: 'Money Back If It Fails', by: 'cornelius_gusset', at: 'cloudharbour', need: { done: ['y_oak'] },
    offer: ['Did Rupert\'s parachute open? You\'ve seen my boy down there, haven\'t you?', 'I sold thirty in six years without a single complaint.', 'He jumped to check on the customers. Thorough lad.', 'Is he all right? Did the silk come out?'],
    yes: 'Let me inspect a pack.', no: 'We\'ll talk another time.',
    steps: [
      { do: 'find', what: 'v_satchel', as: 'open', label: 'Examine a parachute on the rack', lines: ['Fine silk, strong cord. One extra row of stitches seals the flap shut.'], then: ['Spotted my safety stitch, have you? I add one row for luck.'] },
      { do: 'choose', title: 'He asks whether it opened', lines: [['hero', 'Rupert\'s fine. He\'s walking home.']], opts: [
        { name: 'Say: it opened', line: 'Hide the fault from his father. Someone must unpick the packs every night.', usual: true, say: ['Knew it! That\'s quality stitching for you.'], steps: [{ do: 'find', what: 'v_satchel', where: 'here', n: 3, as: 'cut', label: 'Cut the safety stitches in secret {n}/{of}', lines: ['One snip spills sixty yards of silk across the floor.'] }, { do: 'wait', places: 2, label: 'Clear two areas while Rupert walks home' }], end: ['Rupert\'s back. Stays up till midnight with the finished packs.', 'Asked if anything was wrong. "Nothing by morning," he said.'], hour: 'Before supper. After supper my boy has the lamp.', book: 'Every evening Cornelius sews the packs shut. Every night Rupert quietly unpicks that last row.' },
        { name: 'Say: it opened too late', line: 'Tell him the oak tore the pack open and let him count the others.', say: ['An oak? The others didn\'t have trees.'], steps: [{ do: 'stay', who: 'cornelius_gusset', sec: 12, label: 'Stay beside Cornelius', lines: ['Thirty people.'] }, { do: 'wait', places: 2, label: 'Clear two areas while Cornelius grieves' }], end: ['I\'ve switched to umbrellas. You can test those right in the shop.', 'I stand there and open each one myself.'], hour: 'Any hour. I count to thirty, and then I begin again.', book: 'Cornelius makes umbrellas now. Thirty names hang on his wall. He\'s writing to every family.' } ] } ],
    end: ['My boy made it home on foot.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Parachute, One Row Short', slot: 'chest', text: 'Money back if it fails. Nobody has ever come for the money. That can be read two ways.' } },
    hour: 'Before supper.', after: ['Arms up, please. You\'ve lost a little weight since last time.'], book: 'Rupert made it home. His father\'s guarantee has yet to be claimed.' },

  // A smith who makes anchors for a town in the sky has one that caught, and is told to cut it.  Leaves: one grins for the rest of the evening, or winces first.  A comedy, and the bill for y_anchor.
  // True: whoever was told the truth (y_abner) looks at his feet, and tells him to sit; whoever was told that it was Albert (y_albert) had laid for two, and it is a long evening. He stays either way.  Believed: it is a tree; or, if we lied to her, that this will be dreadful.
  { id: 'y_fluke', name: 'Nine Miles of Chain', by: 'abner_fluke', at: 'cloudharbour', need: { done: ['y_anchor'] },
    offer: ['One of my anchors has finally caught! Number two hundred and twelve.', 'Every evening it gives a tug. I thought I was imagining it.', 'We\'re listing sideways. Miss Dram wants the chain cut.', 'Is there someone down there? Tell me I haven\'t been answering a tree.'],
    yes: 'Her name\'s Martha.', no: 'Give me a moment.',
    steps: [
      { do: 'find', what: 'v_creel', as: 'open', label: 'Check the delivery on the chain', lines: ['A jar of plums, enormous knitted socks and something pickled with pointy ears.'], then: ['First time anyone\'s made me pickles.'] },
      { do: 'order', things: ['v_oss_weight', 'v_bell_tongues', 'v_bell_pigs'], label: 'Balance the far rail with anchors {n}/{of}', rhyme: 'Hang the small weight first, then the long ones. Pile the rest on last.', then: [['temperance_dram', 'Level. I will swear to that much if anyone asks.']] },
      { do: 'stay', who: 'abner_fluke', sec: 12, label: 'Wait for Martha\'s signal', lines: ['There! One tug. Two.', { if: 'y_abner', who: 'abner_fluke', say: 'Three! That means she wants to know if I\'m warm enough.' }, 'I forged those links. I could climb down drunk. Probably best if I do.'], then: ['What do I say when I land?', ['hero', 'Mind the sheets.']] },
      { do: 'wait', places: 2, label: 'Clear two areas while Abner climbs down' },
      { do: 'hold', who: 'martha_dunnock', at: 'forsaken_wilds', where: 'gate', sec: 45, of: ['goblin_sapper', 'goblin_drummer'], label: 'Keep goblins away from Martha\'s chain', lines: ['Boots! Coming down the chain! Watch my pillowcases!', 'He\'s kicked a goblin\'s teeth out before he\'s even touched the ground!', 'Straight through my clean sheets. Every last one.'] } ],
    end: ['Nine miles without a foothold. Sorry about the washing.', { if: 'y_albert', say: 'She\'d laid for two. When she saw I wasn\'t Albert we had a long talk.' }, { ifnot: 'y_albert', say: 'She took one look and said my feet were too small. Then supper.' }],
    pay: { gold: 2, xp: 2, thing: { name: 'Number Two Hundred and Thirteen', slot: 'amulet', text: 'The smallest he ever made. It is not for anything. He only wanted you to have something that holds.' } },
    hour: 'Evenings. It is our end that pulls first now.', after: ['Found my harbour. It\'s full of turnips.'], book: 'Abner climbed nine miles to Martha\'s farm and stayed. There\'s still a place at her table for Albert.' },

  // The prayer fisher sells what drifts up by the pound, unopened. She opened one, once, and it wanted a cup of tea.  Leaves: one could cry, and is only happy.  A great undertaking for something very small, with a pirate in the way of it.
  // True: up here water boils before it is hot, and the whole town has to go down a mile for it; and it does. Somebody has to clear that mile first.  Believed: it is a matter of a kettle.
  { id: 'y_tea', name: 'A Proper Cup of Tea', by: 'thomasin_gull', at: 'cloudharbour',
    offer: ['Help me answer a prayer. I know, I sell them by the pound.', 'I broke my rule and opened one.', 'All Letitia on Deck Two wants is a proper cup of tea.', 'Haven\'t slept since. Could you ask the cook?'],
    yes: 'I\'ll talk to the cook.', no: 'Put it back in the net.',
    steps: [
      { do: 'meet', who: 'oswald_skim', label: 'Ask Oswald to boil the kettle', lines: ['Up here water boils before it\'s hot enough for tea.', 'Drop a mile, you\'ll get a proper brew.', 'Pirate called Black Tolland owns that mile. Takes the first cup of everything.'] },
      { do: 'slay', foe: 'ap_bosun', name: 'Black Tolland', title: 'Owns the Mile Below', trait: 'tether', with: 'ap_boarder:2', at: 'islands_adrift', where: 'far', size: 1.35, label: 'Break Tolland\'s tether and defeat him', rise: 'I\'m lashed to this mile! You owe me a cup and a biscuit!', fall: 'Who cut my line? I can see my house from heeeere!' },
      { do: 'order', things: ['v_bell_hung', 'h_lamp_post', 't_brazier', 'p_tank'], at: 'cloudharbour', label: 'Lower Cloudharbour in stages {n}/{of}', on: [['reuben_tapp', 'You want me to vent the gas for a cuppa?'], ['temperance_dram', 'Eight ounces of tea, already in the ledger. Proceed.'], ['cosmo_spurling', 'Down? My egg\'s standing on end as it is!']], rhyme: 'Bell first, then lamp, then stove. Save the tank for last or we\'ll tip.', then: [['it', 'Nine ships sink together through the clouds. The air smells of cut grass.'], { if: 't_full_barrel', who: 'it', say: 'The rain barrel\'s full. Someone below is waiting for it.' }] },
      { do: 'give', who: 'letitia_oddy', what: 'a cup of tea', label: 'Serve Letitia her tea on Deck Two', lines: ['We\'re awfully low. Is everyone safe?', 'Tea? For me? I never told a soul.', 'Oh. It\'s hot.'] } ],
    home: true, end: ['A whole town down a mile and back to answer one prayer.', 'Next time, she\'d like it a bit weaker.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Key to the Ninth Valve', slot: 'amulet', text: 'It lets down a town by a mile. It has been used for tea, and is kept with the spoons.' } }, flag: 'y_went_down',
    hour: 'Half past four. I shall have the kettle on.', after: ['I open one prayer a day. Yesterday a man needed his ladder steadied.'], book: 'Cloudharbour drops a mile on the first of every month so Letitia can have hot tea. Everyone brings a cup.' },

  // A gas fitter has said good morning to the knot woman for seven years, and she has never once noticed him.  Leaves: a laugh that one did not see coming.  A farce about a wish. (The one quest of this book with a letter to the castle in it.)
  // True: he asked that her knots should never come undone, and offered not to be noticed; both were granted, and both stay granted: what V. has signed does not burn. But smoke may be noticed, and a rope may part where the knot holds. She has not had her boots off since.  Believed: he is shy and she is deaf. The answer is in his pipe, which is why it is cold.
  { id: 'y_rope', name: 'Somebody Left a Rope Here', by: { thing: 'v_oss_coil', line: 'A coil of new rope sits gathering dust under a pretty ribbon.' }, at: 'cloudharbour',
    offer: [['reuben_tapp', 'Miss Bight can\'t hear me. Can you? Oh, thank heaven!'], ['reuben_tapp', 'Seven years I\'ve said good morning. All she says is "Bit windy."'], ['reuben_tapp', 'I fell through the hatch at her feet. She shut it against the draught.'], ['reuben_tapp', 'Would you introduce us?']],
    yes: 'I\'ll put in a word.', no: 'Try shouting.',
    steps: [
      { do: 'listen', who: ['reuben_tapp', 'lavinia_bight'], label: 'Listen to Reuben greet Lavinia', lines: [['reuben_tapp', 'Morning, Miss Bight. Best hemp in the harbour, just for you.'], ['lavinia_bight', 'Who\'s left another rope on my deck?'], ['reuben_tapp', 'I tied a ribbon round it.'], ['lavinia_bight', 'And rubbish too.']] },
      { do: 'meet', who: 'lavinia_bight', label: 'Point out Reuben to Lavinia', lines: ['There\'s nobody there. I know every soul on this deck.', 'If you\'ve a spare hand, undo my boots.', 'My knots never come loose. I\'ve worn these seven years. Best hold your breath.'] },
      { do: 'letter', from: 'Rolled up in the bowl of a cold pipe', hand: 'neat', on: [['reuben_tapp', 'I keep the answer in my pipe. Gave up smoking that day.']], text: 'Sir. Miss Bight goes over the rail twenty times a day, on nothing but her own knots. Let none of them ever come undone. I do not ask that she should notice me. R. Tapp, gas fitter.', back: 'The knots will hold. And she will never notice you. V.', then: [['reuben_tapp', 'Let\'s see if it\'ll burn. Got a light?']] },
      { do: 'find', what: 'p_candle', as: 'light', label: 'Light the letter in Reuben\'s pipe', lines: ['The tobacco catches. Even the corners of the letter refuse to burn.'], then: [{ who: 'lavinia_bight', say: 'Smoke? Under a gas bag? You bloody idiot with the pipe!', act: 'argue' }] },
      { do: 'hold', who: 'reuben_tapp', sec: 30, label: 'Help Reuben hold Lavinia\'s rope', lines: [['lavinia_bight', 'My knot\'s good but the rope\'s fraying! Throw me that new one!'], 'Got her by the boot! Oh dear. Just the boot now!', ['lavinia_bight', 'Left! Pull with your left, you idiot!']],
        then: [['it', 'You slip off the edge. Lavinia catches you by the collar.'], ['lavinia_bight', 'Make that two idiots! How many more are on this rope?']] } ],
    end: [['reuben_tapp', 'Three times she called me an idiot. Right to my face!']],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots, Slept In', slot: 'boots', text: 'On for seven years. They came off with the knots still tied, and she threw them at him.' } },
    who: 'reuben_tapp', hour: 'Whenever she goes over the rail. I have the other end.', after: [['reuben_tapp', 'Pardon me. I believe that\'s my pipe she\'s swearing at.']], book: 'The wish held. Lavinia still can\'t see Reuben, but when she shouts at his smoking pipe, he knows which end to pull.' },

  // The landlady wants her best table back from a brawl that has gone on since spring.  Leaves: a big soft bruise.  A wake that looks like a farce.
  // True: they fight in turns, an hour each, to keep the chair of her father, who went over the side; and nobody has dared to tell her what for. She sees the cap, and knows.  Believed: it is about nothing, as such things are. (A duel in a town: weapons are drawn, and nobody falls. The tables and the chair must leave the two of them room.)
  { id: 'y_brawl', name: 'The Table by the Door', by: 'beryl_tunn', at: 'cloudharbour',
    offer: ['Duck! Lovely. Now, about that brawl.', 'It\'s been using my best table since spring.', 'I want to know what started it. Every time I ask, somebody throws a punch.', 'Get close enough to hear them, will you?'],
    yes: 'I\'ll get between them.', no: 'Just a drink for me.',
    steps: [
      { do: 'listen', who: ['burl_bramley', 'small_dutch'], label: 'Listen in on the brawl', lines: [['burl_bramley', 'You\'ve lost an ear, Dutch. Skidded under the stove.'], ['small_dutch', 'Cheers, Burl. How\'s your mum?'], ['burl_bramley', 'Back on her feet. You fighting tomorrow?'], ['small_dutch', 'Ten sharp. Mind that chair!']] },
      { do: 'duel', who: 'burl_bramley', foe: 'press_brute', size: 1.05, label: 'Spar with Burl until one of you yields', lines: { rise: 'Keep your guard up. You can hit me. Touch that chair and you\'re dead.', win: 'Bollocks! I ate with that tooth! Same time tomorrow?', lose: 'Put this steak on the swelling. Once it\'s tender I\'ll have it back.' }, then: [['burl_bramley', 'Old Tunn went to fix a rope. Fell clean off the deck.'], ['burl_bramley', 'We fight in shifts to keep his chair free. Nobody\'s told his daughter.']] },
      { do: 'give', who: 'beryl_tunn', what: 'the cap that lay on the chair', label: 'Give Beryl the cap from the chair', lines: ['Dad\'s cap. I bought him this.', 'You bastards told me he\'d gone to fetch beer.', ['it', 'Twenty men study their boots. One discreetly spits a tooth into his hand.']] } ],
    end: ['Somebody hold my tray.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Flat Cap, Reserved', slot: 'helm', text: 'It lay on a chair from spring to autumn. Twenty men were hit for looking at it.' } },
    hour: 'Tuesday evenings. On Mondays I fight.', after: ['His chair rocks. He never said a word about that.'], book: 'Beryl takes Mondays in the brawl for her father\'s chair. The men take their hats off for her. She still takes their teeth.' },

  // Somebody buys every feather that the hen woman's hens let fall, and when he is asked what for he admires the railing.  Leaves: one looks up, and does not like what drips.  A detective story with poultry.
  // True: it is Amiel. High up an old seraph pulls out his own wings and burns them to keep a light on, and says that he has seven left; the hens are to make it last. (The first white feather is his. It should be seen burning, far up, while the two talk.)  Believed: he is mad, or he is building a hen.
  { id: 'y_feathers', name: 'Sold by the Sack', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_scare'] },
    offer: ['Quick, follow that man! Marigold, back inside! Sorry, that\'s the hen.', 'He buys every feather they shed. Says good evening even at breakfast.', 'Today he asked if my hens could moult any faster. What\'s he doing?'],
    yes: 'I\'ll follow the feathers.', no: 'Ask him next time.',
    steps: [
      { do: 'follow', label: 'Follow the trail of feathers {n}/{of}', signs: [['h_sacks', 'Brown feathers spill from a seam in an overstuffed sack.'], ['h_signpost', 'One enormous white feather. The quill\'s wet with blood.'], ['v_oss_haul', 'A rope climbs from the last mast. Red drops slide down it.']] },
      { do: 'hold', what: 'h_sacks', at: 'islands_adrift', where: 'way', sec: 40, of: ['ap_crow', 'ap_glider'], label: 'Protect Amiel\'s sacks while he climbs', lines: [['amiel', 'Good evening! Could you mind these? Something\'s trying to steal them!'], ['amiel', 'Nearly at the top. So sorry to put you out!'], 'White fire flashes overhead. The air fills with the stink of burnt hair.'] },
      { do: 'listen', who: ['oriphel', 'amiel'], where: 'way', label: 'Listen to the angels by the sacks', lines: [['oriphel', 'Another wing gone. Old Aurion burns them to keep the light on.'], ['amiel', 'He said he had seven left.'], ['oriphel', 'Always says seven. He\'s down to five. Pulls them off with his teeth.'], ['amiel', 'Can he use these hen feathers instead?'], ['oriphel', 'They stink to high heaven. He says they remind him of company.']] } ],
    home: true, end: ['He\'s setting fire to Marigold\'s feathers? Who is this man?', ['hero', 'An angel called Aurion. Otherwise he burns his wings.'], 'Like hell he will. Get me a bigger sack. Who\'s looking after him?'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Collar with Marigold in It', slot: 'shoulders', text: 'One brown feather. Marigold has been told that it went to a good cause. She would like it back.' } },
    hour: 'First thing. Three dozen of us are up, and one has sense.', after: ['Amiel\'s getting an extra half sack. I told him I\'d lost count.', 'Marigold laid an egg on his head. He thanked her and kept it there.'], book: 'Tabitha packs an extra half sack so Aurion can spare his wings. A brown feather from Marigold goes on top.' },

  // The hen woman has made a quilt for somebody at the top of the sky who burns his own wings.  Leaves: the shoulders come down.  The good end of a long tale; it may be the warmest thing in the book.
  // True: all he wanted was that somebody should be in; and it need not be him, and it need not be gold.  Believed: he has to be beaten, and that is all that can be done for him.
  // It stands beside the end of chapter 10 and does not tell it: the fight is the land's own, and what the seraph says in it is his. He must not burst: at the end of it an old man sits on the steps, with a wing fewer, and it was us.
  { id: 'y_quilt', name: 'Four Hundred Hens', by: 'tabitha_roost', at: 'cloudharbour', need: { done: ['y_feathers'], felled: ['comet_road'] },
    offer: ['Take this quilt to that angel before he burns another wing.', 'Four hundred hens\' worth of down. Barely moved Miss Dram\'s scales.', 'Feathers ought to keep you warm without having to burn them.', 'Wrap him up. If he protests, sit on him.'],
    yes: 'I\'ll take Aurion the quilt.', no: 'It\'s a long climb.',
    steps: [
      { do: 'meet', who: 'amiel', label: 'Ask Amiel about Aurion', lines: [['hero', 'Does he get cold up there?'], 'He does.', 'Oh my. That sounded like a prayer. And I answered.'] },
      { do: 'lair', lair: 'silent_throne', at: 'comet_road', where: 'end', label: 'Reach Aurion through the lair' },
      { do: 'give', who: 'aurion', what: 'a quilt', at: 'silent_throne', where: 'end', label: 'Wrap the quilt around Aurion', on: [['it', 'A single wing remains. You can see the stumps of eight more.']], lines: ['I\'m perfectly warm. Please don\'t fuss.', 'Where did this little brown feather come from?', ['hero', 'Marigold. She sends her best.'], 'Perhaps I\'ll sit for a moment. Just until someone comes.'] } ],
    end: ['He\'s slept since Sunday. Nine hens are roosting on him.', 'We\'ve hung a lantern where his light used to be. Our turn now.'],
    pay: { gold: 3, xp: 3, thing: { name: 'What Was Left Over', slot: 'chest', text: 'A waistcoat, quilted, out of the last of the feathers. It does not shine at all. It is warm.' } }, flag: 'y_lantern',
    who: 'aurion', hour: 'Mornings. They tell me that they come by themselves.', after: ['Shh. He just turned over in his sleep.'], book: 'Aurion sleeps under Tabitha\'s quilt. Each of Cloudharbour\'s nine decks takes a night to tend the lantern.' },

  // ================================================================ higher up
  // A novice lays stones at night under monks who have not noticed that their floor is gone, and may not lie when the oldest asks him whether it holds.  Leaves: one says it, and hears oneself.  A trial of one question.
  // True: the old man looked down in his first winter, and says so before he is asked; what he does not know is whether anybody hears him.  Believed: it is about the floor.
  { id: 'y_holds', name: 'Does It Hold', by: 'brother_herbert', at: 'cloudbreak_cloister',
    offer: ['Step on the white crosses. That\'s all the floor I\'ve managed so far.', 'Father Anselm\'s still kneeling on thin air. He hasn\'t noticed.', 'He\'ll ask if it holds. I\'ve sworn to tell the truth.', 'You look like you could lie to a priest. Would you talk to him?'],
    yes: 'I\'ll speak to Anselm.', no: 'I\'ll keep my mouth shut.',
    steps: [
      { do: 'carry', what: 'v_altar_ashlar', name: 'A real stone', rule: 'whole', to: 'end', label: 'Carry the stone to Father Anselm intact', lines: { up: { who: 'brother_herbert', say: 'If you fall, throw it back! It\'s my last good stone!' }, hurt: 'A corner snaps off and falls. You never hear it land.', out: 'The stone settles beside his knees. Clouds drift underneath.' } },
      { do: 'meet', who: 'father_anselm', where: 'end', label: 'Speak to Father Anselm by the stone', lines: ['I know there\'s no floor. I looked down once. Was sick on a goose.', 'What I really want to ask is harder.'] },
      { do: 'choose', title: 'He asks whether anybody hears him', lines: [['father_anselm', 'Sixty years of prayers. Is anyone listening?']], opts: [
        { name: 'Yes. Somebody does', line: 'Give him the comfort to finish his prayers.', usual: true, say: [['father_anselm', 'Good. I\'ll just finish the one I started.']], end: ['What did you tell him? Actually, I\'d rather not know.', 'I can hear him humming from here.'], book: 'Father Anselm still kneels over the clouds. Every feast day Herbert lays another stone beneath him.' },
        { name: 'Nobody hears you', line: 'Tell him he can get off his knees at last.', say: [['father_anselm', 'No one at all?'], ['father_anselm', 'Then I can say whatever I bloody well please. A hand up, please.']], end: ['I had just enough stones to get him out into the sun.', 'Hasn\'t stopped talking since. Says it\'s like praying, only warmer.'], book: 'Father Anselm says whatever comes to mind on the sunny wall. Herbert\'s had to look up a few of the words.' } ] } ],
    end: ['He\'s in very good spirits today.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Stone from Under His Knees', slot: 'legs', text: 'Laid at night, so that he should not be frightened. He lay awake, so that Herbert should not be.' } },
    hour: 'Nights. That is when I do the floor.', after: ['He thanked me for laying stones. Says they keep the breeze off his knees.'], book: 'Herbert\'s stones have finally reached Father Anselm.' },

  // A wife has kept her husband's place in the queue for heaven for two hundred years, and he only went to stretch his legs.  Leaves: one wants to take somebody's arm.  A comedy of errors with one corner that hurts.
  // True: he found a gap twenty-three corners on, and has kept it for her ever since; word of it came down the line and was about ducks when it arrived. Nobody says so until one stands in front of him.  Believed: he is lost, or has got ducks. (The knight whom the queue passed to the back piece by piece has put himself together again.)
  { id: 'y_queue', name: 'Keeping His Place', by: 'edith_medlar', at: 'pearl_gates', need: { done: ['y_number'] },
    offer: ['Save my place! My husband\'s wandered off to stretch his legs.', 'That was two hundred years ago. I really ought to fetch him.', 'If I step off this mark we\'ll both lose our place in heaven\'s queue.', 'Stand on it while I look. If anyone pushes, bite.'],
    yes: 'I\'ll save your spot.', no: 'I don\'t fancy the wait.',
    steps: [
      { do: 'stay', who: 'mister_teasel', sec: 15, label: 'Hold Edith\'s place beside Mister Teasel', on: [['gamaliel', 'No numbers today! I\'ll repeat the announcement tomorrow!']], lines: ['A message from Arnold! It\'s travelled round twenty-three bends in the queue.', 'Says he\'s got two ducks for Edith. Are you Edith?', 'We haven\'t been introduced. A bit awkward after two centuries.'] },
      { do: 'slay', foe: 'tomb_shield', name: 'Sir Baldric, Reassembled', title: 'Does Not Queue', trait: 'shell', where: 'way', size: 1.35, label: 'Stop Sir Baldric cutting in', rise: 'Three plates of armour, head screwed on, arse recovered! Out of my way!', fall: 'Oh God, anywhere but the back of the line!' },
      { do: 'lead', who: 'arnold_medlar', where: 'way', to: 'gate', label: 'Escort Arnold back to Edith', lines: { up: 'I can\'t leave this spot. I\'m saving it for my wife.', on: ['I said "two places" quite distinctly. Where did you get ducks?'], fear: 'We\'re pushing out, I promise!', out: 'Edith! Why didn\'t you come looking?' }, then: [['edith_medlar', 'I was minding your place!'], ['arnold_medlar', 'But I was minding yours!']] } ],
    end: ['We gave up both places. You can see the end from this bench.', 'The fellow behind us moved up a whole pace. He cried.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Two Tickets, Stuck Together', slot: 'ring', text: 'Twenty-three corners apart for two hundred years. Now you cannot get a fingernail between them.' } },
    hour: 'Afternoons. We sit down in the afternoons now.', after: ['Arnold sat still for a full hour yesterday. Right by me.'], book: 'Edith and Arnold walked out of heaven\'s queue arm in arm. Nobody had thought to try that before.' },

  // A ballad seller keeps a star awake with stories, because the road goes dark when it shuts its eye.  Leaves: a yawn, the good kind, and a short thought about twelve years.  A bedtime story with twelve corpses in it.
  // True: the star has been dropping with sleep for twelve years and has not liked to say so, because she looks so pleased; and a rope across the road would have done.  Believed: it is bored, and has to be entertained.
  { id: 'y_star', name: 'It Is Nodding Off', by: 'madge_farthing', at: 'astral_plane',
    offer: [{ say: 'Quick, spill something! That star\'s falling asleep!', act: 'point' }, 'When its eye shuts the road disappears. Last time we lost a wedding party.', 'I\'ve told it stories for twelve years. I\'m down to my aunt\'s christening.', 'It perked up when you drew blood. Give it a show!'],
    yes: 'I\'ll give it a bloody show.', no: 'I\'m out of stories.',
    steps: [
      { do: 'kill', n: 12, label: 'Kill foes in sight of the star {n}/{of}', on: ['Big swings! Let it hear the screams from up there!'], then: ['Wide awake for a coil of guts! And I\'ve been doing love songs!'] },
      { do: 'find', what: 'p_worldegg', as: 'touch', where: 'gate', label: 'Approach the watching star', lines: [['near_star', 'What a tale! Did that fellow need his other leg?']], then: [['near_star', 'I\'m terribly tired. I haven\'t closed my eye since Madge came.'], ['near_star', 'She looks so happy when I listen. I couldn\'t bring myself to nod off.']] },
      { do: 'stay', who: 'madge_farthing', sec: 15, label: 'Sit with Madge as the light fades', lines: ['I\'ve kept that poor thing awake for twelve years?', 'Sleep well, then. I\'ll sit here awhile.'], then: [['it', 'The road vanishes. A patch beneath the two of you stays solid.']] } ],
    end: ['I tied a rope across each end and hung a warning lantern.', 'Twelve years singing when all I needed was a bit of string.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'A Shawl with Ballads On', slot: 'shoulders', text: 'Twelve years of stories, pinned on one by one. The newest is a single line: ask it how it is.' } },
    hour: 'When it is properly dark. I have got to like it.', after: ['Sometimes I whisper the one about the bishop. Sleeps right through it.', 'Feel that rumbling under your boots? It\'s snoring.'], book: 'Madge closes the road at night now. One star on the Astral Plane finally gets some sleep.' },

  // In the ice of a comet stands a wish in a child's hand: make my brother go away. It is signed by the clerk who weighs everybody, every morning.  Leaves: a very long breath, let go.  Two letters, fifty years late. (Closed to jokes, but for her own scales.)
  // True: his own wish lies behind hers, deeper, and was there first; and on top of both lies a third, much newer, from a grown man who has seen the sea. He got there. He is alive.  Believed (by her, all her life): she did it.
  { id: 'y_wish', name: 'Make My Brother Go Away', by: { thing: 'p_ice_a', where: 'way', line: 'A child\'s careful letters in the ice read "Make my brother go away."' }, at: 'comet_road', need: { done: ['y_weight'] },
    offer: ['The star has caught every wish ever made on it.', 'Under this one is a name. Temperance Dram, aged six.', ['hero', 'The woman who counts us every morning.']],
    yes: 'I\'ll free the wish.', no: 'Let the star pass.',
    steps: [
      { do: 'find', what: 'p_ice_b', where: 'gate', as: 'break', label: 'Break the frozen wish free', lines: ['Three wishes share this block. One predates hers. The last looks fresh.'] },
      { do: 'carry', what: 'p_ice_b', name: 'three wishes in one piece of ice', rule: 'whole', where: 'here', to: 'end', label: 'Carry the three wishes down intact', lines: { up: 'A boy\'s writing lies behind hers, hard to read through the frost.', hurt: 'A hairline crack divides the two hands.', out: 'A layer of ice melts away. You can read both sides.' } },
      { do: 'letter', from: 'Frozen in behind it', hand: 'child', text: 'Please I want to see the sea. I can get down the mooring rope if I start early. Do not tell Temmy because she will cry. Davy Dram, nine, four stone one.' },
      { do: 'letter', from: 'On top of both, much newer. The same D, grown up', hand: 'neat', text: 'It is bigger than they said. I should have liked Temmy to see it. She would have weighed it. D. Dram, able seaman.' },
      { do: 'give', who: 'temperance_dram', what: 'three wishes', at: 'cloudharbour', label: 'Show Temperance all three wishes', lines: ['I wrote that when I was six. Next morning Davy\'s bed was empty.', 'I\'ve counted heads every day since. No one else has gone missing.', ['hero', 'Davy wrote his wish first. Read the last one.'], ['it', 'She reads it twice. Her fingers close round the scales for support.']] } ],
    end: [['temperance_dram', 'Able seaman. He must weigh eleven stone by now.'], ['temperance_dram', 'I\'ve corrected his entry. Davy Dram, left for the sea. Arrived safely.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Weight from a Toy Scale', slot: 'amulet', text: 'A quarter of an ounce. The other pan has been up in the air for fifty years.' } }, flag: 'y_davy',
    who: 'temperance_dram', hour: 'Evenings. I used to go round and count the beds.', after: [['temperance_dram', 'Skip the scales today if you like. I know you\'re here.']], book: 'Temperance thought her wish had sent Davy away. Fifty years later a sailor\'s signature proves he\'d gone to sea by choice.' },
];
