// The Burning Deep: twenty tales between Blackwick Junction and the First Furnace. How a quest is written down: docs/QUESTS.md. What is true here: docs/STORY.md, letter 6. The place, its people, its rule: docs/briefs/deep_cards.md.
// Nine in the town (hand dont coats regret left stopped cat lost inside), eleven at halts and by things (bag door kettle friend pony ledger beside quarter three stone trumpet). On the train nobody is met but at its gate, in the last car.
//
// WHO KNOWS WHOM. Nora: d_door, then d_dont, then d_coats. O. Quill: d_hand (the hand points at him), then d_stopped, then d_cat; at the end of that he is late once. Enoch Tarn: d_pony, then d_ledger. Sabina Lathe: d_left, and d_stone ends with her.
// WHAT STANDS NEXT TO LETTER 6 and does not tell it: Toby Larkin is the man with the broken cart. Who has not read the letter hears a cheerful carter; who has, does not. The small bag in d_bag is the one with the prayers. Nobody says so, and nobody may.
// FOR WHOEVER WRITES THE NEXT LANDS, flags one may use:
//   joss_quiet     Joss Tarrant is officially dead and very well. He went out by the far end of the Mines, and may turn up anywhere above, whistling, under the name of Stope. He will ask whether Peg got the sixty, and whether she still hums.
//   joss_home      He is at home. There is a telegram over the stove.
//   isaura_out     Isaura Venn no longer knows what comes next, and travels. Whoever meets her must surprise her.
//   larkin_knows   Toby Larkin stands at the gorge on the ninth of every month with a lamp. (larkin_happy: he tells the story. He would tell it in any inn on the way up.)
//   quill_writes   The hero answers O. Quill's notes. The cat may turn up at any fire from here to the Castle, with a paper on her collar. (quill_knows: he took a day off.)
//   wilf_waits, wilf_went_home   Which of two women was made happy.
// WHO ASKS WHEN: regret, left and lost at once; hand after the Express, inside after Depth's Edge; dont, coats, stopped and cat one after another. Nobody finds nine people waving.
// Nobody of the town is built yet: whoever lays out Blackwick finds them in PEOPLE, with `is` where they keep a trade. Every `model` is a stand-in that somebody else wears elsewhere, chosen so that no two in one place share a body; `look` is what is meant.

export const PEOPLE = {
  // ---- Blackwick Junction
  o_quill: { name: 'O. Quill', job: 'Stationmaster', look: 'seventy, narrow as a signal post, black frock coat brushed threadbare, white gloves; a watch in either hand, and he looks at both', k: 'guard', model: 'folk_quill',
    say: ['Behind the line, if you please. She will not stop.', 'The O. is short for something. It saves a second.', 'I have a cousin in the candle trade. We do not write.', 'She is on time. She is always on time.'] },
  dilys_marrow: { name: 'Dilys Marrow', job: 'Pies', look: 'sixty, round, burnt wrists, sleeves rolled; her apron is spotless, which no pie woman\'s is', k: 'merchant', model: 'folk_marta', is: 'npc_alchemist',
    say: ['It is meat. I do not ask the butcher either.', 'Mind the line, my love. It took a customer, and he had not paid.', 'One without onions, for him. No, it is not on the board.'] },
  wilf_pardoe: { name: 'Wilf Pardoe', job: 'Waits for the seven o\'clock', look: 'sixty-five, tall, stooped, Sunday jacket, hat in his hand, a thick notebook tied with string under his arm', k: 'old', model: 'folk_ferris',
    say: ['I have eleven thousand words from her. I read them on Sundays.', 'At home I never let her finish. Now I wait all day for one.', 'It is nearly seven. I should take my hat off.'] },
  silas_merriden: { name: 'Silas Merriden', job: 'Watchmaker, will bet on anything', look: 'fifty, unshaven, a good waistcoat and no coat, no hat, no watch; one eye squeezed small from the glass; never stops looking up', k: 'merchant', model: 'folk_tomas', is: 'npc_gamble',
    say: ['I have lost to everybody in this town. It is going very well.', 'Ten gold that you eat supper tonight. No? You would be robbing me.', 'It has a hand too many, that clock. I look at that one.'] },
  barnabas_locket: { name: 'Barnabas Locket', job: 'Keeper of lost property', look: 'seventy-five, small, sleeve guards, three pairs of spectacles on strings, a label tied to everything he wears', k: 'old', model: 'folk_cael', is: 'npc_socket',
    say: ['You again. Forty swords, two of them twice. You leave things lying.', 'I have had your things for years. You never once came back for them.', '"Lost" is what people call it when they have stopped looking.'] },
  fourteen: { name: 'Mr Fourteen', job: 'Found, up platform, no label', look: 'thirty-one, broad, mild, very clean; the only man in the place whose coat fits, and a brass tag on a string round his neck', k: 'worker', model: 'folk_finn',
    say: ['Umbrellas, forty. Teeth, nine. One gentleman left his wife.', 'Things like to be asked after. Even the umbrellas.', 'I sleep on the shelf. It is a very good shelf.'] },
  ada_marchbank: { name: 'Ada Marchbank', job: 'Telegraph', look: 'forty, sharp, ink on her lip, a brass earpiece grown into her hair, and paper tape wound round one arm like knitting', k: 'worker', model: 'folk_ottilie', is: 'npc_enchant',
    say: ['I knew you were coming, stop. You were rude. I forgive you.', 'People ask me how it ends, stop. I say: it does.', 'It rains here tomorrow, stop. I have taken the washing in.'] },
  sabina_lathe: { name: 'Miss Sabina Lathe', job: 'Undertaker and mason, by the piece', look: 'forty-five, upright, grey dust to the elbows, a tape measure for a necklace, small boxes under her arm, one of them the size of a shoe', k: 'merchant', model: 'folk_ysabet', is: 'npc_infernal',
    say: ['By the piece. A whole one is dearer, but one has it over with.', 'You have all of yours? How tidy.', 'The small box is a gentleman\'s ear. He carries on without it.'] },
  gilbert_rusk: { name: 'Gilbert Rusk', job: 'Walks the line', look: 'sixty, brown as a sleeper, one hand, a tin ear, a foot made from a signal lamp; cheerful all over', k: 'worker', model: 'folk_ulf',
    say: ['That is my foot, under the violets. It likes the damp.', 'One learns to listen for her with the good side.', 'I get a little lighter every year. It is easier on the knees.'] },
  toby_larkin: { name: 'Toby Larkin', job: 'Carter', look: 'fifty-five, wide, red-cheeked, waistcoat too bright for the place; pushes an old cart with one new wheel', k: 'worker', model: 'folk_dain',
    say: ['All those carriages, standing there for me! You should have seen it.', 'I wave at every one of them. One never knows who is driving.', 'New wheel, that. Well. It was new then.'] },
  constance_fell: { name: 'Constance Fell', job: 'Leads the search', look: 'fifty, weathered, rope over one shoulder, a whistle between her teeth, boots laced to the knee; behind her always the same two men', k: 'guard', model: 'folk_brina',
    say: ['Right. Boots, rope, whistle. Has anybody seen Walter? No? Good.', 'One does not give up. What would one do with the rope?', 'We leave at six. We have never once overslept.'] },
  mrs_pym: { name: 'Mrs Pym', job: 'Has mislaid her house', look: 'seventy, tiny, a hat with a cherry on it, a reel of thread in her hand; she rocks a little when she stands on firm ground', k: 'old', model: 'folk_hilda',
    say: ['It never asked for rent. I always thought that was delicate of it.', 'How does one sleep here? Nothing moves.', 'If you see a hundred legs go by, those are mine.'] },
  // The three below keep their trades and want nothing: a town is also people who are only there. (The clerk's Little Amends may be used by whoever likes: a place that is on no map, singles only.)
  ambrose_single: { name: 'Ambrose Single', job: 'Tickets', look: 'thirty-five, pale from the window he sits behind, green eyeshade, one very long thumbnail for tearing', k: 'merchant', model: 'folk_halric', is: 'npc_captain',
    say: ['Little Amends? It is not on the map. None of mine are.', 'I sell no returns. Nobody has ever asked for one.', 'It is a pretty place. I thought of the pond myself.'] },
  lionel_basting: { name: 'Lionel Basting', job: 'Uniforms nobody handed back', look: 'sixty, thin, pins in both lapels, wears four jackets one over the other to keep them in shape', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['Driver, conductor, driver. Not one of them has brought his back.', 'This one was let out twice. He was getting on so well.', 'I have yours ready. No, you did not order it.'] },
  hanne_copp: { name: 'Hanne Copp', job: 'Boilers', look: 'forty, shoulders like a door, burn scars in a row of dots up both arms, cotton in her ears, hammer in her belt', k: 'worker', model: 'folk_greta', is: 'npc_upgrade',
    say: ['It knocks when I knock. I riveted it shut on Friday.', 'I do not ask what she runs on. I ask how much of it.', 'You will have to shout. No, not that. Something nice.'] },
  // ---- the Express, in the last car
  nora_pardoe: { name: 'Nora Pardoe', job: 'Cook in the last car', look: 'sixty-two, strong forearms, sleeves pinned, hair tied up in a tea cloth; one glove (the other went out of the window, waving)', k: 'worker', model: 'folk_bess',
    say: ['Soup. It has been on since we left. We have never arrived.', 'At the gorge I do not look out. I stir.', 'He is at Blackwick, on the left. Do not blink.'] },
  ludo_crake: { name: 'Ludo Crake', job: 'Mail guard', look: 'sixty, huge, bent to one side for good, leather brace over the coat, a luggage label in his own buttonhole', k: 'guard', model: 'folk_ulf',
    say: ['Mind your foot. That is somebody\'s birthday.', 'The sad ones are better tied. I could not tell you why.', 'I do not know who it is all for. I only know the hook.'] },
  auberon_finch: { name: 'Mr Auberon Finch', job: 'Has a ticket', look: 'eighty, neat, travelling rug, a small case on his knees, the ticket held up between two fingers the whole time', k: 'old', model: 'folk_perrin',
    say: ['Car eleven, seat six, by the window. When it is convenient.', 'At seven we pass my house. There is a light on. I live alone.', 'I am told there will be some delay with my seat.'] },
  // ---- along the line
  joss_tarrant: { name: 'Joss Tarrant', job: 'Miner, until six o\'clock', look: 'fifty-five, lean, lamp out on his forehead, best boots, a bundle he did not mean anybody to see', k: 'worker', model: 'folk_dain',
    say: ['Listen. ...There. Nothing. Did you hear it?', 'I left her the good chair.'] },
  ned_coley: { name: 'Ned Coley', job: 'Props', look: 'fifty, bald, neck like a beam, carries a prop on one shoulder and has forgotten it is there', k: 'worker', model: 'folk_ulf',
    say: ['I never saw you. I say that to everybody. It saves time.', 'It holds until it is told otherwise.'] },
  enoch_tarn: { name: 'Enoch Tarn', job: 'Hauler', look: 'seventy, bow-legged, cap pulled low over eyes like milk, one hand always at the height of a pony\'s neck', k: 'old', model: 'folk_ferris',
    say: ['Walk on the left, would you? She is on the right.', 'They say it gets dark further down. We had not noticed.'] },
  walter_spry: { name: 'Walter Spry', job: 'Looking for three people', look: 'fifty, sunburnt from nothing but torches, coil of rope, a whistle he has never blown, everything mended twice', k: 'worker', model: 'folk_tobin',
    say: ['They cannot look after themselves. One worries.', 'I left them the better lamp. I hope they found it.'] },
  isaura_venn: { name: 'Isaura Venn', job: 'Waits before a mirror', look: 'forty-eight, a girl\'s blue dress let out many times, grey hair pinned up as for a ball; she speaks to the glass and not to you', k: 'royal', model: 'folk_ysabet',
    say: ['Do not mind the one in the glass. She has gone on ahead.', 'I used to be early for everything. It is not worth it.'] },
  hulda_sixt: { name: 'Hulda Sixt', job: 'Chain six', look: 'a dwarf woman, seventy, grey plaits wound round a chain, arms longer than her legs, never lets go and never stops talking', k: 'worker', model: 'folk_hilda',
    say: ['Six is the better chain. It has a draught.', 'If it heals we can all go home. There is nobody there.'] },
  brock_fyfe: { name: 'Brock Fyfe', job: 'Chain five', look: 'a dwarf, fifty, red beard gone rust, heels worn into two hollows in the rock, looks straight ahead', k: 'worker', model: 'folk_bjorn',
    say: ['Mind. She is pulling today.', 'It is my shift.'] },
  jem_pocket: { name: 'Jem Pocket', job: 'Takes from graves', look: 'thirty, thin, quick hands, four stolen crowns on one arm like bracelets, finger to his lips', k: 'merchant', model: 'folk_finn',
    say: ['Hush. Count us again. Slowly.', 'We only take from people who have finished with it.'] },
  dolly_pocket: { name: 'Dolly Pocket', job: 'Carries the sack', look: 'thirty, sturdy, calm, a king\'s robe worn as a shawl, knitting needles made of two sceptres; always eating', k: 'merchant', model: 'folk_nell',
    say: ['A good man. He is afraid of everything we do for a living.', 'You have not got an onion about you?'] },
  prudence_oakes: { name: 'Prudence Oakes', job: 'In the queue', look: 'seventy-two, black shawl, handbag, a folding stool she has brought from home; sits as one sits at the doctor\'s', k: 'old', model: 'folk_agatha',
    say: ['Are you in the queue? It goes by how one lost.', 'They took a big fellow before me. He made such a noise.'] },
  bertram_vey: { name: 'Bertram Vey', job: 'Has never lost', look: 'sixty, straight, forge plate polished by hand, grey moustache; always leaves room for somebody on his left', k: 'knight', model: 'forge_knight',
    say: ['Good day. You would not happen to be very good at this?', 'I have tried stumbling. It does not count, and people get hurt.'] },
  ines_vail: { name: 'Ines Vail', job: 'Trumpeter of the wall', look: 'twenty-six, cropped hair, a burn from lip to ear, the trumpet inside her coat to keep it warm; listens with her head on one side', k: 'guard', model: 'folk_mira',
    say: ['Listen. ...No. That was only the river.', 'They burnt my lip at the second ladder. I play beside it now.'] },
  harl_broome: { name: 'Harl Broome', job: 'Sergeant of the barrels', look: 'fifty, square, cracked lips, a tin cup on a chain; counts under his breath', k: 'guard', model: 'folk_gorm',
    say: ['Sixty barrels. I count them twice, and then I am thirsty.', 'She says he plays well. I say he plays over there.'] },
  amos_tull: { name: 'Amos Tull', job: 'Is taking his mother back', look: 'forty-five, very large, very careful; a carrying strap across the forehead, and a dent in his back the shape of a gravestone', k: 'worker', model: 'folk_bjorn',
    say: ['It is not far now. It has not been far for a month.', 'She weighs less than she did. Or I am getting used to her.'] },
};

export const HALTS = {
  iron_express: [{ who: 'nora_pardoe', act: 'stir' }, { who: 'ludo_crake', act: 'lift' }, { who: 'auberon_finch', act: 'sit' }],
  rail_mines: [{ who: 'enoch_tarn', act: 'stand' }],
  mirror_halls: [{ who: 'isaura_venn', act: 'peer2' }],
  rustvein: [{ who: 'hulda_sixt', act: 'talk' }, { who: 'brock_fyfe', act: 'stand' }],
  gilded_tomb: [{ who: 'jem_pocket', act: 'peer2' }, { who: 'dolly_pocket', act: 'weave2' }],
  infernal_forge: [{ who: 'prudence_oakes', act: 'sit' }],
  burning_river_wall: [{ who: 'ines_vail', act: 'listen' }, { who: 'harl_broome', act: 'count' }],
  molten_depths: [{ who: 'amos_tull', act: 'warm' }],
};

export const QUESTS = [
  // ================================================================================ the Iron Express: both can be done today, from its gate forward

  // A mail guard wants back the smallest of his nineteen bags, which was stolen because it was the heaviest.  Leaves: one is ashamed of having won.  A robbery that has gone wrong for the robbers.
  // True: there is nothing in it but what somebody's mother says every night; he hears his own; and once he is dead she need not say it.  Believed: gold.  (Nobody explains the bag. STORY, chapter 6.)
  { id: 'd_bag', name: 'The Small One', by: 'ludo_crake', at: 'iron_express',
    offer: ['Nineteen bags a night. My back knows every one of them.', 'One is no bigger than a cushion. It takes two of us.', 'It was stolen at the bend. So heavy, they thought it was gold.', 'They have had it open. Listen. They are crying.'],
    yes: 'I will fetch the small one.', no: 'Let them cry.',
    steps: [
      { do: 'slay', foe: 'rail_raider', name: 'The Man Who Opened It', title: 'In three coats', size: 1.15, with: 'rail_raider:3', trait: 'shell', where: 'way', rise: 'That is my mother in there. She says to wrap up warm.', fall: 'Tell her I had the scarf on.', label: 'Get the small bag back', then: [['it', 'It is warm, and as heavy as a grown man.'], ['it', 'There is no paper in it at all.']] },
      { do: 'guardian', label: 'Take it forward to the mail hook', then: [['it', 'Over the engine there is a hook. You hang the bag on it.'], ['it', 'When you look again the hook is empty. Nothing has fallen.']] } ],
    end: ['They say you hung it up by yourself. How is your back?', 'It was lighter, the next night. Not by much.', 'By about one old woman.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Had the Scarf On', slot: 'shoulders', text: 'Grey wool, far too long, knitted by somebody who was guessing at the size. It was under all three coats.' } },
    hour: 'After the night mail. I cannot lie down with this back anyway.', after: ['I lift that one last now, and put it down first.'], book: 'Ludo Crake takes his cap off to one bag in nineteen. He could not tell you why.' },

  // A cook on a train that does not stop has one word an evening for her husband on the platform, and has forgotten what her sentence was going to be.  Leaves: one would like to telegraph somebody.  A love story at full speed.
  // True: she had left him; the letter was to be rid of him. Then the trains stopped stopping, and he took his hat off.  Believed: a good wife was carried away.  (Monday, Tuesday, Wednesday, and then she cannot think. Nobody remarks on it.)
  { id: 'd_door', name: 'What She Left', by: 'nora_pardoe', at: 'iron_express',
    offer: ['We go through Blackwick so fast that my husband gets one word.', '"I." "Left." "The." That was Monday to Wednesday.', 'At seven he takes his hat off. And I cannot think what I left.', 'I wrote it down for him once. The letter has got up. Would you?'],
    yes: 'I will find the letter.', no: 'Say anything at all.',
    steps: [
      { do: 'slay', foe: 'dead_letter', name: 'A Letter to Mr Pardoe', title: 'Never delivered', trait: 'runs', where: 'way', rise: 'Not known at this address.', fall: 'Return to sender.', label: 'Find the letter she wrote him' },
      { do: 'letter', from: 'Nora Pardoe, to her husband', hand: 'neat', text: 'Wilf. I have left. I left the door open because I had a bag in each hand. You may shut it. Do not come after me, and do not wait for me; you would only be doing it to be right. There is soup. I shall write properly from the next stop. Nora.' } ],
    end: ['"Door." I shouted it this evening. Tomorrow I shall shout "open".', 'I wrote that letter to be rid of him.', 'Then they stopped stopping. He took his hat off. He never had, at home.', 'At a word a day, one gets to know a man.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Not Known at This Address', slot: 'offhand', text: 'An envelope, slit open at last. It says exactly what she meant, and she has changed her mind.' } },
    hour: 'After the soup. I cannot get off, but I can stay up.', after: ['I am beginning a new one tomorrow. It has "you" in it.'], book: 'It took Nora Pardoe five evenings to say that she had left the door open. He went home to look. It was.' },

  // ================================================================================ Blackwick Junction

  // The pie woman wants it asked whether a word still holds that she kept back from the man she loves.  Leaves: one counts who is happy, and one is always missing.  A love story with three corners, and all three of them decent.
  // True: the sentence was "Don't wait for me", and she has kept silent against her own good; and the one who said it no longer means it.  Believed: the pie woman hid it because she wants him.  (20 lines: two endings, and three people who have to answer.)
  { id: 'd_dont', name: 'One Word at a Time', by: 'dilys_marrow', at: 'blackwick_junction', need: { done: ['d_door'] },
    offer: ['That is Wilf Pardoe. He eats standing up, so as not to miss her.', '"Wait." "For." "Me." Three evenings, when I still had a waist. So he waits.', 'There was a word before those. He was ill. I stood in for him.', 'I told him she had said nothing. Ask her whether it still holds.'],
    yes: 'I will ask her.', no: 'Let him wait.',
    steps: [
      { do: 'meet', who: 'nora_pardoe', at: 'iron_express', where: 'gate', label: 'Ask Nora what the first word was', lines: ['"Don\'t." It was the first word I ever got in edgeways.', ['hero', 'He was ill that evening. He never got it.'], 'Then what has he been standing there for?', ['hero', 'You told him to.'], 'I thought he was being stubborn. I had got quite fond of it.', 'It was true then. Tell him what you like. I have soup on.'] },
      { do: 'choose', at: 'blackwick_junction', title: 'What was the word before "wait"?', lines: [['wilf_pardoe', 'There was one? I knew it. It never did begin properly.']], opts: [
        { name: 'Tell him "please"', line: 'He will stand there for as long as she goes by.', usual: true, flag: 'wilf_waits', say: [['wilf_pardoe', 'She never said please in her life.'], ['wilf_pardoe', 'Well. Then it is no trouble at all.']] },
        { name: 'Tell him "don\'t"', line: 'He can go home. It has taken its time.', flag: 'wilf_went_home', say: [['wilf_pardoe', 'Don\'t. Wait. For me. ...Yes. It does make better sense.']], end: ['He has gone home. He says there are chairs.', 'He asked would I sit down. I said I had pies in the oven.', 'I have no pies in the oven.'], book: 'Nora Pardoe went by on Friday with a new word in her mouth. There was nobody on the left. She has kept it.' } ] } ],
    end: ['He came and told me first. One does tell a friend first.', 'He would like two tomorrow. He says that he is hungry.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Clean Apron at Seven', slot: 'chest', text: 'White, starched, without a spot on it. Nobody has ever baked in it. He has never remarked on it.' } },
    hour: 'Seven in the evening. I am always clean by seven.', after: ['Without onions is extra trouble. I have never said so.'], book: 'Wilf Pardoe has had his boots resoled. Dilys Marrow still puts on a clean apron at seven.' },

  // A watchmaker who loses every bet wants to bet with you, at once, that you will still be here at a quarter past.  Leaves: one looks round at who else is standing there.  A farce about a gambler that is something else.
  // True: the hand too many points at whoever is thinking of stepping over the white line, and he bets with them so that they have something to collect; now everything is sold, and it points at him.  Believed: he is a fool with money.  (20 lines: he has to talk, that is his trade; and three people have to say half of it each.)
  { id: 'd_hand', name: 'Ten Gold at a Quarter Past', by: 'silas_merriden', at: 'blackwick_junction', need: { felled: ['iron_express'] },
    offer: ['Quick. Ten gold that you are still here at a quarter past.', 'Twenty, then. I am a fool with money, ask anybody.', 'All you need do is stand. Here, by me. Talk about boots.', 'And do not look up at the clock.'],
    yes: 'Twenty. I will stand.', no: 'I do not bet.',
    steps: [
      { do: 'stay', who: 'silas_merriden', sec: 15, label: 'Stand with him until a quarter past', lines: ['Here she comes. Three steps back. They all do it. Nobody looks.', 'There. A quarter past, and here you are. I have lost again.', 'Here is your twenty. Mind how you go. I mean that.'], then: [['it', 'The clock has one hand too many. It was pointing at you.']] },
      { do: 'follow', label: 'Ask who else has won from him: {n} of {of}', signs: [['h_stall_red', 'The pie stall. "Twelve gold. It was the week I buried my father."'], ['h_bench', 'The porter. "A month\'s wages. I had come down here to... Well. I won."'], ['p_grandclock', 'His shop. All sold but a stool. From there one sees the clock.']], then: [['it', 'The hand has moved. It is pointing at Silas Merriden.']] },
      { do: 'give', who: 'silas_merriden', what: 'twenty gold', label: 'Bet with Silas Merriden', lines: [['hero', 'Twenty that she is late, one evening.'], ['silas_merriden', 'Late? Her? That could take years.'], ['hero', 'Yes.'], ['silas_merriden', '...Done.']], then: ['Excuse me. It has moved.', 'Mr Quill! Ten gold says you cannot tell me the time!'] } ],
    end: ['I am winning. I do not know what one does with one\'s face.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Won at a Quarter Past', slot: 'legs', text: 'He bet his trousers too, one bad night, and was glad to lose them. In the watch pocket there is a ticket for the watch.' } },
    hour: 'Any quarter past. I am there for all of them.', after: ['Good evening. Have you a moment? Let us talk about boots.'], book: 'Silas Merriden is on the platform every evening to see whether she is late. So far he is winning.' },

  // A man who was handed in as a baby wants to give back the eleven coats he came in.  Leaves: a number that is wrong by one, and a hat.  A tale about lost property.
  // True: there were twelve in that car, and the twelfth went out after him with her coat on; the keeper has had her hat all this time.  Believed: eleven strangers are cold.  He is never told. Everybody else in the scene knows.
  { id: 'd_coats', name: 'Eleven Coats', by: 'fourteen', at: 'blackwick_junction', need: { done: ['d_dont'] },
    offer: ['I was handed in. Shelf fourteen: one boy, up platform, no label.', 'I came off the Express on the mail hook, in eleven coats.', 'So there are eleven people up there who have been cold since.', 'I have had them cleaned. Would you take them back?'],
    yes: 'I will take the coats.', no: 'Keep them on.',
    steps: [
      { do: 'give', who: 'nora_pardoe', what: 'eleven coats', at: 'iron_express', where: 'gate', label: 'Take the coats back to the train', lines: [['nora_pardoe', 'The green one is mine. He was no longer than my arm.'], ['nora_pardoe', 'There were twelve of us in that car.'], ['hero', 'There are eleven coats.'], ['nora_pardoe', 'She had hers on. She went out after him.'], ['nora_pardoe', 'Is he warm?']] },
      { do: 'find', what: 'h_crates_town', at: 'blackwick_junction', as: 'open', label: 'Look at the back of shelf fourteen', lines: ['A woman\'s hat. "Up platform, same evening. Will be called for."'] },
      { do: 'listen', who: ['barnabas_locket', 'fourteen'], label: 'Hear them close the entry', lines: [['barnabas_locket', 'Eleven coats, returned. All signed for.'], ['fourteen', 'Then nobody up there is without one.'], ['barnabas_locket', 'No. ...Nobody up there.']] } ],
    end: ['Did they say anything?', ['hero', 'They asked if you were warm.'], 'What a kind question. I am. It is the stove.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Shelf Fourteen', slot: 'amulet', text: 'A brass tag. "One boy, up platform." And on the back, in the keeper\'s hand: "Taken home for supper."' } },
    hour: 'Afternoons. I am thirty-one, and nobody has called for me yet.', after: ['If you lose anything, lose it here. We look after things.'], book: 'Barnabas Locket dusts the hat on shelf fourteen himself. He has not been asked why.' },

  // The telegraph woman has tomorrow's bad news about a miner, and would like it to be wrong for once.  Leaves: one laughs, and is not sure at whom.  A comedy about a marriage and a roof.
  // True: he has arranged the roof himself; she gets the money, and he gets the quiet.  Believed: a man is about to die.  Whichever way one decides, the telegram is right.  (22 lines: two whole endings, and in one of them somebody is walked home.)
  { id: 'd_regret', name: 'Regret to Inform You', by: 'ada_marchbank', at: 'blackwick_junction',
    offer: ['I take down tomorrow\'s, stop. This one is for Peg Tarrant.', '"Regret to inform you. Joss Tarrant. The roof came down." Stop.', 'He is at the Rail Mines now. He took an egg with him.', 'They have never been wrong, stop. I should like one to be.'],
    yes: 'I will get him out.', no: 'It is not tomorrow yet.',
    steps: [
      { do: 'listen', who: ['ned_coley', 'joss_tarrant'], at: 'rail_mines', where: 'way', label: 'Find Joss Tarrant before the roof does', lines: [['ned_coley', 'At six I knock the prop out. And you were under it.'], ['joss_tarrant', 'And Peg gets her sixty a year.'], ['ned_coley', 'And what do you get?'], ['joss_tarrant', 'Nothing. It is all for Peg.'], ['ned_coley', 'Joss.'], ['joss_tarrant', '...And the quiet.']] },
      { do: 'choose', title: 'They have not seen you', opts: [
        { name: 'Take him home', line: 'He has a wife, and an egg. A roof is no way to leave.', usual: true, flag: 'joss_home', steps: [
          { do: 'lead', who: 'joss_tarrant', to: 'gate', label: 'Bring Joss Tarrant up', lines: { up: 'It was a good roof, too. You will be sorry about that roof.', on: ['She hums, you know. Four notes. The fourth is wrong.', 'I have not told her. It has only been thirty years.'], fear: 'If they get me, say that it was the roof.', out: 'Listen. One can hear her from here.' } } ] },
        { name: 'Let the roof come down', line: 'She has her sixty. He has the quiet. Nobody is under it.', flag: 'joss_quiet', say: [['ned_coley', 'Did you hear somebody?'], ['joss_tarrant', 'No. Is it not lovely?']], end: ['She read it twice, stop. She said: sixty?', 'Then she opened all the windows.'], book: 'Joss Tarrant is dead, and has been heard whistling. So has his widow.' } ] } ],
    end: ['It came all the same, stop. Only shorter.', '"Regret to inform you. Joss Tarrant." She has it up over the stove.'],
    pay: { gold: 1, xp: 1, thing: { name: 'And the Quiet', slot: 'ring', text: 'A wedding ring, wound round with wool, so that it should not click against the cup.' } },
    hour: 'Tomorrow. I have it in writing that I was there.', after: ['Nothing for you tomorrow, stop. That is good news, as a rule.'], book: 'Peg Tarrant points at the telegram when he is difficult. He has begun to hum.' },

  // A line-walker who has been buried bit by bit wants his left hand dug up, because the ring is on it and he is getting married.  Leaves: a smile that holds on.  A comedy about bookkeeping, and then not.
  // True: he had it put in with his first wife, so that she should have something to hold, and it has not let go.  Believed: a hand is a thing one can have back.
  { id: 'd_left', name: 'Two Fifths Buried', by: 'gilbert_rusk', at: 'blackwick_junction',
    offer: ['I am two fifths buried. That is me, the small one with the railing.', 'The foot went last spring. The left hand went first, with the ring on.', 'I am to be married on Saturday. I need the ring back.', 'Miss Lathe charges by the piece, in and out. You have two hands.'],
    yes: 'I will dig up your hand.', no: 'Buy another ring.',
    steps: [
      { do: 'find', what: 't_gravestone', as: 'dig', label: 'Dig up Gilbert Rusk\'s left hand', lines: ['One left hand, with the ring on. It is holding another hand.'], then: [['hero', 'I will put the earth back.']] },
      { do: 'meet', who: 'sabina_lathe', label: 'Settle it with Miss Lathe', lines: ['An opening is charged for. And a closing.', 'The other is his Rosalind. He had it put in with her.', 'So that she should have something to hold.', 'I never sent a bill. It was not a piece. It was a pair.'] } ],
    end: ['It is holding on? Still? ...She always had a grip.', 'Then it will have to be the right one. I have asked Mabel.', 'She says that is fair. The left one was there first.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'For the Right Hand', slot: 'ring', text: 'A brass nut off the night mail, filed round by somebody who had one hand to do it with.' } },
    hour: 'Saturdays. I can stand on one leg as long as anybody.', after: ['I go and see myself on Sundays. I am keeping very well.'], book: 'Gilbert Rusk was married with his right hand. The left one sent no objection.' },

  // A carter wants to buy a drink for the driver who once stopped a whole train for him.  Leaves: one cannot listen to a cheerful man any more.  A tale about a kindness.
  // True: it took eleven minutes, and two hundred people were waiting at the gorge; the driver did not outlive it by long.  Believed: a grumpy stationmaster does not like to talk about a breach of the rules.
  // (Next to letter 6, and before or after it: whoever has not read it learns that a train came late, and not what was then asked for, by whom, or of whom.)
  { id: 'd_stopped', name: 'They Stopped for Me', by: 'toby_larkin', at: 'blackwick_junction', need: { done: ['d_hand'] },
    offer: ['They stopped a train for me once. A whole train! For a wheel!', 'The driver got down and held the axle himself. Such a kind man.', 'It is the best thing that ever happened to me. I tell everybody.', 'I never got his name. Would you ask Mr Quill? He goes so quiet.'],
    yes: 'I will ask Mr Quill.', no: 'It is good as it is.',
    steps: [
      { do: 'meet', who: 'o_quill', label: 'Ask Mr Quill who drove that train', lines: ['Edmund Carrow. A considerate man. It took him eleven minutes.', ['hero', 'Where can he be thanked?'], 'Behind the signal box. There is a stone.', 'You will oblige me by not telling Mr Larkin what time it was.'] },
      { do: 'find', what: 'v_markstone', as: 'read', label: 'Read the stone behind the signal box', lines: ['Two hundred names. "They held the bridge, and were to be relieved."'], then: [['it', 'Below, in another hand: "E. Carrow, driver. He was not on the bridge."']] },
      { do: 'choose', title: 'Toby Larkin has bought two drinks', lines: ['Well? Is he coming?'], opts: [
        { name: 'Say he was glad to do it', line: 'He will tell it for the rest of his life.', usual: true, flag: 'larkin_happy', say: ['Glad to! What did I tell you? Then you must have his.'] },
        { name: 'Take him to the stone', line: 'It is his story. There are two hundred more people in it.', flag: 'larkin_knows', say: ['I told him there was no hurry. I said that. I said: no hurry.'], end: [['o_quill', 'He came to me and asked what time it was.'], ['o_quill', 'It is the first time that I could not say.']], hour: 'Eleven minutes, every evening. I have worked out which.', book: 'Toby Larkin has sold the cart. On the ninth he stands at the gorge with a lamp, and waves them on.' } ] } ],
    end: [['o_quill', 'Mr Larkin has told it to me again.'], ['o_quill', 'I find I can listen as far as the axle.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Second Glass', slot: 'offhand', text: 'Bought for a man who could not come. It has stood there ever since, and is never quite empty.' } },
    hour: 'Evenings. With pleasure. I have a story for it.', after: ['I still wave. Somebody ought to be glad to see them.'], book: 'Every evening in Blackwick a train stops for Toby Larkin. It takes him eleven minutes to tell.' },

  // The station cat rides the buffers between two people who have never met, and one of them has stopped answering.  Leaves: an unfinished sentence, answered.  A love story between two timetables.
  // True: she had begun nine times to ask him something; and she is the one who sits at the end of Hollowmere Halt, and one has killed her before one knows.  Believed: she is ill, or tired of him.  (The third time one has to do with O. Quill; the first time that he is late.)
  { id: 'd_cat', name: 'Do You Ever', by: { thing: 'beast_cat_tortie', line: 'The station cat, just off the buffers, with a paper tied to her collar.' }, at: 'blackwick_junction', need: { done: ['d_stopped'] },
    offer: [['it', '"Your 7.40 passed me at 7.40. I set my clocks by you. M., Hollowmere."'], ['it', 'And under it, the answer: "It is a comfort to be noticed. O.Q."'], ['o_quill', 'That is private. And it has come back. It is the ninth.'], ['o_quill', 'She has never been late. You might ask if anything is the matter.']],
    yes: 'I will take it to her.', no: 'It is private.',
    steps: [
      { do: 'guardian', at: 'hollowmere_halt', label: 'Take his note to Hollowmere Halt', then: [['it', 'She has a pencil behind her ear.']] },
      { do: 'find', what: 'v_barr_desk', where: 'end', as: 'open', label: 'Look in the stationmistress\'s desk', lines: ['His notes, in order. And nine sheets begun: "Dear Mr Quill. Do you ever"'] },
      { do: 'choose', at: 'blackwick_junction', title: 'He is standing where the cat gets off', opts: [
        { name: 'Give him the nine sheets', line: 'It is all she wrote. He will see that there is no tenth.', usual: true, flag: 'quill_knows', say: [['o_quill', '"Do you ever." ...No, madam. I never have.'], ['o_quill', 'At what time was it?']] },
        { name: 'Write the answer yourself', line: 'He would have somebody. You would have to keep it up.', flag: 'quill_writes', say: [['it', '"Do you ever take a day off? M." It is not a bad likeness.']], end: [['it', '"I never have. But I have looked it up, and it is allowed. O.Q."'], ['it', 'The cat sits down in front of you, and waits.']], book: 'The cat finds you now, wherever you are, with a paper on her collar. Somebody has to answer.' } ] } ],
    end: [['o_quill', 'I took it to mean a day off. The trains ran without me.'], ['o_quill', 'I had always wondered.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Sharpened at Both Ends', slot: 'amulet', text: 'A cat\'s collar, with a stub of pencil pushed through it. Somebody had a great deal to say, and took care.' } },
    hour: 'Half past four until half past five. To the minute.', who: 'o_quill', after: [['o_quill', 'The cat is in good health, thank you. One asks.']], book: 'O. Quill was a minute late on Monday. The whole town stood behind the white line and waited for him.' },

  // A search party wants help finding a man who has been missing for sixteen years.  Leaves: one would like a turn.  A comedy of manners in the dark, and the kindest ending of the land.
  // True: he has been searching for them just as long, and they keep missing each other by the length of a fire.  Believed: he is dead, and they cannot admit it.
  { id: 'd_lost', name: 'Somebody Has to Be Lost', by: 'constance_fell', at: 'blackwick_junction',
    offer: ['Sixteen years we have been looking for Walter Spry. Spirits are high.', 'He went round a corner at Depth\'s Edge and never came back.', 'Every evening we find his fire still warm. And on we go.', 'We start at six. You might begin from the other end.'],
    yes: 'I will look for Walter Spry.', no: 'After sixteen years?',
    steps: [
      { do: 'meet', who: 'walter_spry', at: 'depths_edge', where: 'far', label: 'Find Walter Spry', lines: ['Have you seen three people with a whistle? They are lost.', 'I find their fire every evening. It is always still warm.', ['hero', 'They are looking for you.'], 'For me? I know exactly where I am.'] },
      { do: 'stay', who: 'walter_spry', where: 'far', sec: 20, label: 'Make him sit still', lines: ['Just sit? And what do I do?', 'I could go as far as the corner. ...No.', 'It is harder than looking. Being found.'] },
      { do: 'wait', places: 1, label: 'Let them find each other' } ],
    end: ['We came round the corner, and there he sat. He said: you are late.', 'We did not know what to do with the mornings, after that.', 'So now we take turns at being lost.', 'It was me on Sunday. It was lovely.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Three Blasts for Help', slot: 'amulet', text: 'Walter Spry\'s whistle, as good as new. He carried it for sixteen years, in case they should need him.' } },
    hour: 'Six in the morning. We are up. We never got out of the habit.', after: ['Walter is lost today. He was so looking forward to it.'], book: 'Every morning at six, four people leave Blackwick, and three of them look for the fourth. They are back for supper.' },

  // A widow wants her house found, which walked off while she was out buying thread.  Leaves: the ground feels too still for a while.  A domestic comedy inside a monster.
  // True: the house is the Hundred-Legged King; her husband is buried in it, by the third bend; and one is on the way there to kill it.  Believed: she is out of her mind.
  // `lair`: the Great Hunt counts as one, since he is his own lair; its mouth is in the Rustvein, as on the map. The lamp stands where he fell: whoever builds him keeps the inside open until it is carried out. If lairs get names of their own, his belongs here.
  { id: 'd_inside', name: 'A House with a Hundred Legs', by: 'mrs_pym', at: 'blackwick_junction', need: { felled: ['depths_edge'] },
    offer: ['It swallowed my husband. I went in to tell him supper was ready.', 'Well, and then one is in. We hung curtains. It is beautifully warm.', 'I came out for thread, and when I turned round the house had gone.', 'It has a hundred legs. Would you look? I left the lamp on.'],
    yes: 'I will look for your house.', no: 'I would take a room.',
    steps: [
      { do: 'lair', lair: 'hundred_legs_hunt', at: 'rustvein', where: 'far', label: 'Find the house with a hundred legs', then: [['it', 'Behind the third bend hang curtains. There is a lamp, and a small grave.']] },
      { do: 'carry', what: 'v_barr_lantern', name: 'Mrs Pym\'s lamp', rule: 'lit', at: 'hundred_legs_hunt', where: 'end', to: 'gate', label: 'Bring her lamp out, still burning', lines: { up: 'It has been on the whole time, as she said.', hurt: 'It is out. She did leave it on.', out: 'Still burning.' } } ],
    end: ['You have brought the lamp. Oh. Then it has stopped walking.', 'Mr Pym was by the third bend. Is he comfortable?', ['hero', 'Nothing moves there now.'], 'No. He will find that very strange.', 'I have a room over the line. It shakes. I sleep like a stone.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Mrs Pym\'s Doormat', slot: 'shoulders', text: 'Two people have wiped their feet on it, and one large animal has swallowed it. It has kept its bristles.' } },
    hour: 'Between trains. When it is still I cannot sleep.', after: ['I put the lamp in the window. It might come by.'], book: 'Mrs Pym asked three landlords how often the house moves. She took the room over the line.' },

  // ================================================================================ the Deep Rail Mines and the First Furnace: two that know each other

  // A blind hauler wants his blind pony to stand under a bit of sky once.  Leaves: one describes the next sky one sees.  A very quiet tale about something to look at.
  // True: she cost his brother (d_ledger says so, not this one).  Believed: "she cost a great deal" is a price.
  { id: 'd_pony', name: 'Something to Look At', by: 'enoch_tarn', at: 'rail_mines',
    offer: ['This is Duchess. No eyes. One does not need any, down here.', 'Twenty-six years round and round. And she cost a great deal.', 'I should like her to have had something for it.', 'By the winding cage one can see sky, they say. Would you take us?'],
    yes: 'Walk on, both of you.', no: 'It is only sky.',
    steps: [
      { do: 'lead', who: 'enoch_tarn', to: 'end', label: 'Bring Enoch and the pony to the shaft', lines: { up: 'Walk on, Duchess. She likes it if one talks.', on: ['Good evening. ...A prop. I beg its pardon.', 'She says there is a step. There. She is never wrong.'], fear: 'She does not kick. I do.', out: 'It is cooler here. Go on. Tell her what it looks like.' } },
      { do: 'stay', who: 'enoch_tarn', where: 'end', sec: 14, label: 'Tell them what the sky looks like', lines: [['hero', 'It is round, and as big as a penny. Grey, mostly.'], ['enoch_tarn', 'Grey. Hear that? That is the good sort.'], ['hero', 'There is a bird in it, going round.'], ['enoch_tarn', 'Round? Then she will know what that is.']] } ],
    end: ['I am having this written. She went on Sunday, standing up.', 'She had her nose in the air. She never used to.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Worn on the Left', slot: 'boots', text: 'Boots nailed with a pony\'s shoes, thin on one side from twenty-six years of going round. They pull a little to the left.' } },
    hour: 'Before the early shift. I still wake up to feed her.', after: ['She never once told me what I look like. That was tact.'], book: 'Enoch Tarn walks on the left of the track, to leave room.' },

  // The book of what the mountain was given has no tick after the ponies, and one knows whose pony it was.  Leaves: silence.  An audit.
  // True: he said that there were thirty-nine, and his brother let himself be put down until the fortieth was found; and he stood there and held her nose.  Believed: one is about to find out that a pony was saved.
  { id: 'd_ledger', name: 'Ponies, Forty', by: { thing: 'p_lectern', where: 'gate', line: 'An account book on a chain: what the mountain was given, and when.' }, at: 'first_furnace', need: { done: ['d_pony'] },
    offer: [['it', '"Silver, all of it. Gold, all of it. Tools, all." A tick after each.'], ['it', '"Ponies, forty." There is no tick.'], ['hero', 'Enoch Tarn had a pony.']],
    yes: 'Count the ponies.', no: 'Shut the book.',
    steps: [
      { do: 'follow', label: 'Go down by the book: {n} of {of}', signs: [['l_gold_pile', 'The gold door. The sill is worn hollow with carrying.'], ['h_smith_kit', 'Tools. Each handle has a name burnt in. They gave those too.'], ['v_barr_stall', 'The ponies. Thirty-nine hooks, and thirty-nine halters.'], ['v_oss_hooks', 'The fortieth hook. A cap hangs on it. Inside it says: Wat Tarn.']] },
      { do: 'give', who: 'enoch_tarn', what: 'the cap from the fortieth hook', at: 'rail_mines', where: 'gate', label: 'Take the cap to Enoch Tarn', lines: [['enoch_tarn', 'That is Wat\'s. He was my brother. ...It has got smaller.'], ['enoch_tarn', 'They wanted forty. I said thirty-nine was all there were.'], ['enoch_tarn', 'So Wat said: put me down. It is only until they find the pony.'], ['hero', 'And you?'], ['enoch_tarn', 'I was holding her nose, so that she should not make a noise.']] } ],
    end: [['enoch_tarn', 'She was a good pony. That is the worst of it.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Number Forty', slot: 'amulet', text: 'A brass tag off a halter. He had it in his pocket the whole time they were counting.' } },
    hour: 'The nights as well, then. Put me down for two.', who: 'enoch_tarn', after: [['enoch_tarn', 'He would be sixty-eight. I tell him about her.']], book: 'Somebody has put a tick in the book, after the ponies. It is a very shaky one.' },

  // ================================================================================ the glass, the iron, the gold

  // A woman wants to know what happens after the picture she saw in a mirror when she was twenty.  Leaves: one does not know what one will do tomorrow, and is glad.  A ghost story without a ghost.
  // True: whoever stands beside her was only ever showing her out.  Believed, by her for twenty-eight years: it is the love of her life.
  { id: 'd_beside', name: 'The One Beside Her', by: 'isaura_venn', at: 'mirror_halls', flag: 'isaura_out',
    offer: ['The glasses here are early. A second or two. This one, years.', 'At twenty I looked in, and I was grey, and somebody stood beside me.', 'So I sat down to wait. I have done my hair every morning.', 'A little to the left, please. ...Oh. It is you.'],
    yes: 'I will stand here.', no: 'It is somebody else.',
    steps: [
      { do: 'stay', who: 'isaura_venn', where: 'gate', sec: 15, label: 'Stand beside her', lines: ['I had thought you would be somebody. Of mine, I mean. Forgive me.', 'Look. She is getting up. She is taking your arm.', 'Is that all? Twenty-eight years, and I was being shown out.'] },
      { do: 'lead', who: 'isaura_venn', to: 'end', label: 'Go out the way the glass goes', lines: { up: 'Not that way. In the glass we turned left.', on: ['I know this part. I have only seen it from behind.', 'There is to be a draught here. There it is.'], fear: 'This was not in the glass.', out: 'It stops here. I never saw any further than this.' } } ],
    end: ['I have taken a room. It has no mirror.', 'This morning I had my hair cut off. I had not seen that coming.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Glass That Is Late', slot: 'offhand', text: 'It shows whoever holds it as they were a moment ago. She left it behind, and did not look to see how she had taken it.' } },
    hour: 'Put me down anywhere. I have no idea what I shall be doing.', after: ['Do not tell me how it looks. I want to be surprised.'], book: 'Isaura Venn bought a hat in passing, without having known that she would. She says that it was terrifying.' },

  // A dwarf woman wants the man at the next chain to sit down for once, and he will not ask.  Leaves: one looks at the clock differently.  A tale in which nothing goes wrong.
  // True: he comes back, and early.  Believed, by everybody there and by the reader: whoever hands over a chain for a quarter of an hour has seen the last of somebody. (His father was told a quarter of an hour, too.)
  { id: 'd_quarter', name: 'A Quarter of an Hour', by: 'hulda_sixt', at: 'rustvein',
    offer: ['We hold, or it heals, and then what would one live on?', 'Chain five is Fyfe. He has not sat since his father fell over.', 'His girl comes by on Sundays to show him how tall she is.', 'He will not ask. One does not. So I am asking.'],
    yes: 'I will hold it for him.', no: 'It is his chain.',
    steps: [
      { do: 'meet', who: 'brock_fyfe', where: 'gate', label: 'Offer to hold chain five', lines: ['It is my shift.', ['hero', 'A quarter of an hour.'], 'That is what they told my father, when he took it.', '...A quarter. I shall wash my face.'] },
      { do: 'hold', what: 'v_oss_winch', where: 'gate', sec: 60, label: 'Hold chain five until he is back', lines: [['it', 'It pulls, the way somebody pulls who wants to sleep.'], ['hulda_sixt', 'They never do come back, you know. I ought to have said.'], ['brock_fyfe', 'I will have that now. Thank you.']], then: [['hero', 'There were three minutes left.'], ['brock_fyfe', 'I know. I could not think what to do with them.']] } ],
    end: ['He sat in his father\'s chair. He was the first who ever had.', 'Now he says he could hold two, and would I like ten minutes.', 'I shall have to think what for.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Three Minutes Left', slot: 'ring', text: 'A link of chain five, filed to fit a finger. It still pulls a little, always towards the same chair.' } },
    hour: 'Ten minutes. I have them now. I may as well use them.', after: ['I went and stood at a window. It was ten minutes exactly.'], book: 'At the Wound they sit down in turns now. It has not healed.' },

  // A frightened grave robber wants somebody to find the third one, whom the voice at the door has counted.  Leaves: a grin.  A ghost story that is good news.
  // True: his wife is with child, and has been trying to say so for four nights.  Believed: something has come in with them.  (He is the last to know, and at the end of it he does not know yet.)
  { id: 'd_three', name: 'It Said Three', by: 'jem_pocket', at: 'gilded_tomb',
    offer: ['It counts everybody who comes in. We are two, me and Dolly.', 'It said three.', 'Something came in with us. It eats our things. Four nights now.', 'Would you look? I will stay here and be quiet with Dolly.'],
    yes: 'I will look for the third.', no: 'It miscounted.',
    steps: [
      { do: 'follow', label: 'Look for what came in: {n} of {of}', signs: [['t_clay_jar', 'A jar of pickled onions, empty. The lid has been licked.'], ['h_sacks', 'A sack of stolen crowns. Somebody has been sick in the best one.'], ['h_bench', 'Dolly\'s belt. It has two new holes in it.'], ['v_oss_bundle', 'A sock in gold thread. It would fit a thumb.']] },
      { do: 'meet', who: 'dolly_pocket', where: 'gate', label: 'Ask Dolly about the sock', lines: ['Four nights I have said: Jem, I have to tell you something.', 'And he says: hush, it is listening.', ['hero', 'It counted right.'], 'It knew before I did. I had to sit down on a king.'] } ],
    end: ['Did you find it? How big is it?', ['hero', 'Quite small.'], 'Has it got teeth?', ['hero', 'Not yet.'], ['dolly_pocket', 'Jem. Come and sit down.']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Very Small Sock', slot: 'amulet', text: 'Gold thread, out of a king\'s shroud. She is knitting the other three.' } },
    hour: 'Nights. Dolly says we shall be up anyway. She will not say why.', after: ['I have told all the statues. Every one of them held out a hand.'], book: 'The Pockets have given up graves. On the way out the voice at the door said four.' },

  // ================================================================================ the Infernal Forge: both can be done today

  // An old woman in the queue at the Forge wants to be made into a kettle, so as to be of use.  Leaves: one goes to see somebody, or wishes one could.  A farce about being useful.
  // True: her daughter has a kettle, and never hears it boil.  Believed: she has to be talked out of it.
  { id: 'd_kettle', name: 'I Should Like to Be a Kettle', by: 'prudence_oakes', at: 'infernal_forge',
    offer: ['They make the losers into swords here. I should like to be a kettle.', 'Then I could be in my daughter\'s kitchen, and of some use.', 'I have lost two sons. They say it has to be a fight.', 'Would you have a word with somebody? I have been here three weeks.'],
    yes: 'I will see about a kettle.', no: 'Go home.',
    steps: [
      { do: 'take', what: 'a helmet that holds water', n: 3, of: ['forge_knight'], rate: .5, label: 'Helmets: {n} of {of}. Try them for leaks', then: [['it', 'The third one holds four cups. He must have had a large head.']] },
      { do: 'order', where: 'way', things: ['h_forge', 'h_anvil', 'h_trough'], rhyme: 'Over the door is scratched: heat it, hit it, drown it.', wrong: 'kiln_husk:2', label: 'Make a kettle of it', then: [['it', 'It has a handle. It pours a little to the left.']] } ],
    end: ['I am home. I took her the kettle. She has one.', 'But she never hears it boil. So I sit beside it and tell her.', 'She says I have a carrying voice.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Second One Leaked', slot: 'helm', text: 'A forge knight\'s helmet with half a handle on it. It would have made three cups, and a puddle.' } },
    hour: 'Mornings, until it boils.', after: ['I am only visiting. The queue is no shorter.'], book: 'Prudence Oakes wanted to be a kettle. She has come as near to it as anybody can.' },

  // On a rack in the Forge a place is kept beside a sword, for a knight who has been trying for forty years to lose.  Leaves: something like envy.  A chivalrous comedy, and a friendship.
  // True: neither would go in without the other, and he is too honest to lose on purpose.  Believed: the sword wants to be freed from him.
  { id: 'd_friend', name: 'Reserved', by: { thing: 'h_weapon_rack', where: 'side', line: 'A rack of swords, all named. One place is empty, and has been dusted.' }, at: 'infernal_forge',
    offer: [['it', '"Oswin Thorne. Lost, by one point." And beside him: "Reserved."'], ['it', 'A knight comes by and sets the label straight. He does it every day.'], ['bertram_vey', 'We said neither would go in without the other. But I have never lost.'], ['bertram_vey', 'You look promising. Would you mind?']],
    yes: 'I will do my best.', no: 'You look well as you are.',
    steps: [
      { do: 'slay', foe: 'forge_knight', name: 'Bertram Vey', title: 'Who has never lost', size: 1.3, trait: 'polite', where: 'side', rise: 'I may not let you. Oswin would know. Forgive me.', fall: 'Oh, well struck. Is that all it is?', label: 'Beat Bertram Vey, fairly' },
      { do: 'hold', what: 'h_anvil', where: 'side', sec: 40, label: 'Stay by the anvil until he is done', lines: [['it', 'The hammer comes down by itself. It takes trouble over him.'], ['it', 'He rings a little higher than the others do.'], ['it', 'Into the water. It sounds like somebody sitting down.']] },
      { do: 'find', what: 'h_weapon_rack', where: 'side', as: 'lay', label: 'Put him where he wanted to be', lines: ['They lean together. One hums. The other does not know the tune.'] } ],
    end: [['it', 'By evening somebody has taken the label away.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Taken Off to Shake Hands', slot: 'gloves', text: 'Steel gloves, laid on the anvil side by side. Forty years of winning, and there is not a scratch on them.' } },
    hour: 'Any hour. We are only hanging here, Oswin and I.', who: 'bertram_vey', after: [['it', 'They are arguing about who struck first. It is a very small sound.']], book: 'A buyer took one of the two away. He brought it back the same evening, and would not say why.' },

  // ================================================================================ where it burns

  // On the crust over the sea of fire stands a gravestone, and a large man is taking it back to the mason because there is a mistake on it.  Leaves: one reads the next gravestone twice.  A comedy with three letters.
  // True: the mistake is the husband.  Believed: a word is misspelt.
  { id: 'd_stone', name: 'Beloved Wife Of', by: { thing: 't_gravestone', where: 'gate', line: 'A gravestone, upright on the crust, with a strap to carry it by.' }, at: 'molten_depths',
    offer: [['it', '"Here lies the beloved wife of Josiah Tull."'], ['amos_tull', 'That is Mother. Do not come closer. It bears her, or it bears me.'], ['amos_tull', 'There is a mistake on her. I am taking her back to the mason.'], ['amos_tull', 'You look steadier than I am. Would you?']],
    yes: 'I will carry your mother.', no: 'Leave her where she is.',
    steps: [
      { do: 'carry', what: 't_gravestone', name: 'Mother', rule: 'whole', to: 'end', label: 'Carry Mother over the crust, in one piece', lines: { up: { who: 'amos_tull', say: 'Both arms. She could not bear to be tipped.' }, hurt: { who: 'amos_tull', say: 'Mind! She chips.' }, out: { who: 'amos_tull', say: 'Firm ground. She would say: and about time.' } } },
      { do: 'listen', who: ['sabina_lathe', 'amos_tull'], at: 'blackwick_junction', label: 'Bring Mother to Miss Lathe', lines: [['sabina_lathe', 'I charge by the letter. This is spelt correctly. What is wrong?'], ['amos_tull', 'It says whose she was. It does not say who.'], ['sabina_lathe', 'And who was she?'], ['amos_tull', 'Ann.'], ['sabina_lathe', 'Three letters. ...I shall not charge for taking him off.']] } ],
    end: [['amos_tull', 'It says Ann now. There is a great deal of room left.'], ['amos_tull', 'She would have liked that. She never had any.']],
    pay: { gold: 1, xp: 1, thing: { name: 'No Charge for Taking Him Off', slot: 'weapon', text: 'Forged round Miss Lathe\'s old chisel, which had a whole husband off in one afternoon and left no mark.' } },
    hour: 'Sunday afternoons. I am sitting with her anyway.', who: 'amos_tull', after: [['amos_tull', 'I walked home over the crust. It held. I must have been quite light.']], book: 'People stop at the stone that says Ann. They say that one would have liked to know her.' },

  // A trumpeter wants to know why the enemy she plays with every night has made no mistake this evening.  Leaves: one wishes one had counted more slowly.  A love story across a river of fire, with thirty dead in it.
  // True: his wrong note always meant that they were coming; tonight it is only he who is coming, over to her, and one kills him among the rest.  Believed: a perfect tune means a quiet night.
  { id: 'd_trumpet', name: 'A Third Below', by: 'ines_vail', at: 'burning_river_wall',
    offer: ['Hush. That is him, over there. He always comes in a third below.', 'Two years we have played together after lights out. I have never seen him.', 'Before every attack he got one note wrong. That is how we are alive.', 'Tonight he played it perfectly. I do not know what that means.'],
    yes: 'I will watch the river.', no: 'He has been practising.',
    steps: [
      { do: 'listen', who: ['harl_broome', 'ines_vail'], where: 'gate', label: 'Hear what the sergeant makes of it', lines: [['harl_broome', 'No wrong note, nobody comes. Let the men sleep.'], ['ines_vail', 'He put it back in its case. I heard the clasp.'], ['harl_broome', 'Then he has gone to bed.'], ['ines_vail', 'No. Somebody is wading.']] },
      { do: 'kill', n: 30, label: 'Hold the shore: {n} of {of}', then: [['it', 'Thirty. One of them had no weapon.']] },
      { do: 'find', what: 'p_warhorn', where: 'way', as: 'take', label: 'Find the one without a weapon', lines: ['He is stone to the elbow. Held up over the fire: a trumpet case.'] } ],
    end: ['He was coming over. He had packed.', ['hero', 'I counted him with the others.'], 'I counted him every night. Four in a bar.', 'Stand it up on the bridge. The wind comes from over there.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Somebody\'s Mouthpiece', slot: 'ring', text: 'Silver, from a trumpet. It is always warm, as if it had only just been put down.' } },
    hour: 'After lights out. I am up there anyway.', after: ['It comes in late, the wind. I give it time.'], book: 'After lights out there are still two trumpets at the river wall. One of them is the wind.' },
];
