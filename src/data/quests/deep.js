// The Burning Deep: twenty tales between Blackwick Junction and the First Furnace. How a quest is written down: docs/QUESTS.md. What is true here: docs/STORY.md, letter 6. The place, its people, its rule: docs/briefs/deep_cards.md.
// Nine in the town (hand dont coats regret left stopped cat lost inside), eleven at halts and by things (bag door kettle friend pony ledger beside quarter three stone trumpet). On the train nobody is met but at its gate, in the last car.
//
// WHO KNOWS WHOM. Nora: d_door, then d_dont, then d_coats. O. Quill: d_hand (the hand points at him), then d_stopped, then d_cat; at the end of that he is late once. Enoch Tarn: d_pony, then d_ledger. Sabina Lathe: d_left, and d_stone ends with her.
// WHAT STANDS NEXT TO LETTER 6 and does not tell it: Hugo Larkin is the man with the broken cart. Who has not read the letter hears a cheerful carter; who has, does not. The small bag in d_bag is the one with the prayers. Nobody says so, and nobody may.
// WHAT IS SEEN AGAIN of what was decided (HALTS): Joss Tarrant as Mr Stope in the Crystal Caverns (joss_quiet), Hugo Larkin with his lamp in the Rail Mines (larkin_knows), the cat with a paper at Hollowmere Halt (quill_writes).
// FOR WHOEVER WRITES THE NEXT LANDS, flags one may use:
//   joss_quiet     Joss Tarrant is officially dead and very well. He went out by the far end of the Mines, and may turn up anywhere above, whistling, under the name of Stope. He will ask whether Peg got the sixty, and whether she still hums.
//   joss_home      He is at home. There is a telegram over the stove.
//   isaura_out     Isaura Venn no longer knows what comes next, and travels. Whoever meets her must surprise her.
//   larkin_knows   Hugo Larkin stands at the gorge on the ninth of every month with a lamp. (larkin_happy: he tells the story. He would tell it in any inn on the way up.)
//   quill_writes   The hero answers O. Quill's notes. The cat may turn up at any fire from here to the Castle, with a paper on her collar. (quill_knows: he took a day off.)
//   wilf_waits, wilf_went_home   Which of two women was made happy.
// WHO ASKS WHEN: regret, left and lost at once; hand after the Express, inside after Depth's Edge; dont, coats, stopped and cat one after another. Nobody finds nine people waving.
// Nobody of the town is built yet: whoever lays out Blackwick finds them in PEOPLE, with `is` where they keep a trade. Every `model` is a stand-in that somebody else wears elsewhere, chosen so that no two in one place share a body; `look` is what is meant.

export const PEOPLE = {
  // ---- Blackwick Junction
  o_quill: { name: 'O. Quill', job: 'Stationmaster', look: 'seventy, narrow as a signal post, black frock coat brushed threadbare, white gloves; a watch in either hand, and he looks at both', k: 'guard', model: 'folk_quill',
    say: ['Stand behind the white line. The Express doesn\'t brake.', 'I sign O. Quill. Saves me a second every time.', 'A cousin makes candles. We\'ve nothing to write about.', 'I ordered a pie without. I daren\'t ask without what.', 'On the dot. As she should be.'] },
  dilys_marrow: { name: 'Dilys Marrow', job: 'Pies', look: 'sixty, round, burnt wrists, sleeves rolled; her apron is spotless, which no pie woman\'s is', k: 'merchant', model: 'folk_marta', is: 'npc_alchemist',
    say: ['Meat pies! If the butcher can keep a secret, so can I.', 'Behind the line, love. Last man over still owes me for lunch.', 'No onions for Wilf. I remember.', 'Finger in your pie? Mine are all here. Must be the butcher\'s.'] },
  wilf_pardoe: { name: 'Wilf Pardoe', job: 'Waits for the seven o\'clock', look: 'sixty-five, tall, stooped, Sunday jacket, hat in his hand, a thick notebook tied with string under his arm', k: 'old', model: 'folk_ferris',
    say: ['Eleven thousand words from Nora. I read them back on Sundays.', 'Used to talk right over her. Now one word makes my day.', 'Nearly seven. Best take my hat off.', 'Found a brass button in a pie. Railway issue.'] },
  silas_merriden: { name: 'Silas Merriden', job: 'Watchmaker, will bet on anything', look: 'fifty, unshaven, a good waistcoat and no coat, no hat, no watch; one eye squeezed small from the glass; never stops looking up', k: 'merchant', model: 'folk_tomas', is: 'npc_gamble',
    say: ['Lost a bet to everyone here. Grand season so far.', 'Ten gold says you can\'t stand here till supper. Easy money, friend.', 'See those hands? Keep your eye on the odd one.'] },
  kester_locket: { name: 'Kester Locket', job: 'Keeper of lost property', look: 'seventy-five, small, sleeve guards, three pairs of spectacles on strings, a label tied to everything he wears', k: 'old', model: 'folk_cael', is: 'npc_socket',
    say: ['Forty swords from you alone! Lost the same one twice.', 'Some of your things have been waiting years for you.', 'Things go missing. People give up. That\'s when they get called lost.', 'Someone left a leg on Monday. Hopped off before I got his name.'] },
  fourteen: { name: 'Mr Fourteen', job: 'Found, up platform, no label', look: 'thirty-one, broad, mild, very clean; the only man in the place whose coat fits, and a brass tag on a string round his neck', k: 'worker', model: 'folk_finn',
    say: ['Forty umbrellas, seven sets of teeth, one gentleman\'s wife.', 'Even umbrellas like to know they\'ve been missed.', 'Best bed in the station. Shelf fourteen.'] },
  clarrie_marchbank: { name: 'Clarrie Marchbank', job: 'Telegraph', look: 'forty, sharp, ink on her lip, a brass earpiece grown into her hair, and paper tape wound round one arm like knitting', k: 'worker', model: 'folk_ottilie', is: 'npc_enchant',
    say: ['You\'re rude to me tomorrow. Stop. I\'ve forgiven you already.', 'They keep asking how it ends. Stop. It does.', 'Rain tomorrow. Stop. Brought the washing in yesterday.'] },
  sabina_lathe: { name: 'Miss Sabina Lathe', job: 'Undertaker and mason, by the piece', look: 'forty-five, upright, grey dust to the elbows, a tape measure for a necklace, small boxes under her arm, one of them the size of a shoe', k: 'merchant', model: 'folk_ysabet', is: 'npc_infernal',
    say: ['Burial by the piece. Pay once for the lot and save.', 'Still in one piece? Very economical.', 'An ear in that box. Owner won\'t hear of collecting it.', 'You do keep me in business. Ever thought of a partnership?', 'Full price for heads. I\'ll have to hunt for the other half.'] },
  gilbert_rusk: { name: 'Gilbert Rusk', job: 'Walks the line', look: 'sixty, brown as a sleeper, one hand, a tin ear, a foot made from a signal lamp; cheerful all over', k: 'worker', model: 'folk_ulf',
    say: ['The violets grow over my foot. Thrives in damp soil.', 'I turn my good side to hear her coming.', 'Sang standing up at my foot\'s funeral. More or less.', 'Getting lighter by the year. Takes the strain off my knee.'] },
  hugo_larkin: { name: 'Hugo Larkin', job: 'Carter', look: 'fifty-five, wide, red-cheeked, waistcoat too bright for the place; pushes an old cart with one new wheel', k: 'worker', model: 'folk_dain',
    say: ['Every carriage stopped for one little cart!', 'I wave at every driver. Costs me nothing.', 'I still remember that wheel when it was new.'] },
  beattie_fell: { name: 'Beattie Fell', job: 'Leads the search', look: 'fifty, weathered, rope over one shoulder, a whistle between her teeth, boots laced to the knee; behind her always the same two men', k: 'guard', model: 'folk_brina',
    say: ['Boots, rope, whistle! Anyone seen Walter this morning?', 'Give up now? I\'ve only just bought new rope.', 'Found Simon. Bat\'s still got his trousers.', 'Six sharp. Never missed a morning yet.'] },
  mrs_pym: { name: 'Mrs Pym', job: 'Has mislaid her house', look: 'seventy, tiny, a hat with a cherry on it, a reel of thread in her hand; she rocks a little when she stands on firm ground', k: 'old', model: 'folk_hilda',
    say: ['Never charged us rent. Very considerate for a beast.', 'How can you sleep when the floor sits still?', 'Always use the front entrance. We had standards.', 'A hundred feet on the road sounds like home to me.'] },
  // The three below keep their trades and want nothing: a town is also people who are only there. (The clerk's Little Amends may be used by whoever likes: a place that is on no map, singles only.)
  wendell_single: { name: 'Wendell Single', job: 'Tickets', look: 'thirty-five, pale from the window he sits behind, green eyeshade, one very long thumbnail for tearing', k: 'merchant', model: 'folk_halric', is: 'npc_captain',
    say: ['Little Amends? You\'ll want a better map. Or a worse one.', 'Single tickets only. Never known anyone to ask for a return.', 'I invented the pond myself. Beautiful in spring.'] },
  lionel_basting: { name: 'Lionel Basting', job: 'Uniforms nobody handed back', look: 'sixty, thin, pins in both lapels, wears four jackets one over the other to keep them in shape', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['Three uniforms out this morning. Nobody brings them back.', 'Had to let out that waist twice. He was doing so well.', 'Yours is ready. No need to place an order.', 'Dilys supplies the buttons. There\'s often a little gravy.'] },
  hanne_copp: { name: 'Hanne Copp', job: 'Boilers', look: 'forty, shoulders like a door, burn scars in a row of dots up both arms, cotton in her ears, hammer in her belt', k: 'worker', model: 'folk_greta', is: 'npc_upgrade',
    say: ['Riveted it shut on Friday. It still knocks back.', 'What fuels the Express? I only need to know how much.', 'Speak up! Hell, say something nice while you\'re at it.'] },
  // ---- the Express, in the last car
  nora_pardoe: { name: 'Nora Pardoe', job: 'Cook in the last car', look: 'sixty-two, strong forearms, sleeves pinned, hair tied up in a tea cloth; one glove (the other went out of the window, waving)', k: 'worker', model: 'folk_bess',
    say: ['Soup\'s been simmering since we left. Still waiting to arrive.', 'I stir through the gorge. Keeps my eyes off the bridge.', 'Blackwick\'s on the left. Blink and you\'ve missed it.', 'Leaned out once. Tunnel took my hat. And Sidney.'] },
  ludo_crake: { name: 'Ludo Crake', job: 'Mail guard', look: 'sixty, huge, bent to one side for good, leather brace over the coat, a luggage label in his own buttonhole', k: 'guard', model: 'folk_ulf',
    say: ['Watch your boots. That\'s someone\'s birthday parcel.', 'Bad news always comes double-knotted.', 'My job ends at the mail hook. Whoever reads it can keep it.', 'One love letter bit me. Delivered the bastard with a shovel.'] },
  auberon_stannard: { name: 'Mr Auberon Stannard', job: 'Has a ticket', look: 'eighty, neat, travelling rug, a small case on his knees, the ticket held up between two fingers the whole time', k: 'old', model: 'folk_perrin',
    say: ['Car eleven, seat six. I did book a window.', 'Light on in my house every evening at seven. I live alone.', 'Still waiting for that window seat.'] },
  // ---- along the line
  joss_tarrant: { name: 'Joss Tarrant', job: 'Miner, until six o\'clock', look: 'fifty-five, lean, lamp out on his forehead, best boots, a bundle he did not mean anybody to see', k: 'worker', model: 'folk_dain',
    say: ['Listen to that. Beautiful, isn\'t it? Nothing at all.', 'Peg got the better chair out of it.'] },
  tristram_coley: { name: 'Tristram Coley', job: 'Props', look: 'fifty, bald, neck like a beam, carries a prop on one shoulder and has forgotten it is there', k: 'worker', model: 'folk_ulf',
    say: ['Never saw you. Saves a whole lot of bother later.', 'Roof holds till I give the word.'] },
  enoch_tarn: { name: 'Enoch Tarn', job: 'Hauler', look: 'seventy, bow-legged, cap pulled low over eyes like milk, one hand always at the height of a pony\'s neck', k: 'old', model: 'folk_ferris',
    say: ['Keep left. The right side\'s for Duchess.', 'Darker further down, they say. News to us.'] },
  walter_spry: { name: 'Walter Spry', job: 'Looking for three people', look: 'fifty, sunburnt from nothing but torches, coil of rope, a whistle he has never blown, everything mended twice', k: 'worker', model: 'folk_tobin',
    say: ['Those three couldn\'t follow their own boots.', 'Buried a Norris on Monday. Was he one of ours?', 'Hope they found the lamp I left them. My good one.'] },
  isaura_venn: { name: 'Isaura Venn', job: 'Waits before a mirror', look: 'forty-eight, a girl\'s blue dress let out many times, grey hair pinned up as for a ball; she speaks to the glass and not to you', k: 'royal', model: 'folk_ysabet',
    say: ['The woman in the glass is always a step ahead.', 'I was early for everything once. What a waste.'] },
  hulda_sixt: { name: 'Hulda Sixt', job: 'Chain six', look: 'a dwarf woman, seventy, grey plaits wound round a chain, arms longer than her legs, never lets go and never stops talking', k: 'worker', model: 'folk_hilda',
    say: ['Pick chain six if you can. There\'s a breeze.', 'Wound heals, we all go home. Nobody left there to feed us.', 'Fyfe turns away when I use the bucket. Quite the suitor.'] },
  brock_fyfe: { name: 'Brock Fyfe', job: 'Chain five', look: 'a dwarf, fifty, red beard gone rust, heels worn into two hollows in the rock, looks straight ahead', k: 'worker', model: 'folk_bjorn',
    say: ['Careful. She\'s kicking against the chains.', 'My hands know when to take the strain.'] },
  jem_pocket: { name: 'Jem Pocket', job: 'Takes from graves', look: 'thirty, thin, quick hands, four stolen crowns on one arm like bracelets, finger to his lips', k: 'merchant', model: 'folk_finn',
    say: ['Count us once more. Take your time.', 'Every man we rob\'s done spending.'] },
  dolly_pocket: { name: 'Dolly Pocket', job: 'Carries the sack', look: 'thirty, sturdy, calm, a king\'s robe worn as a shawl, knitting needles made of two sceptres; always eating', k: 'merchant', model: 'folk_nell',
    say: ['Lovely man. Terrified of the dead. Poor trade for him.', 'You wouldn\'t happen to have a pickled onion?', 'Yes, I ate the candle. It was perfectly good tallow.'] },
  thirza_oakes: { name: 'Thirza Oakes', job: 'In the queue', look: 'seventy-two, black shawl, handbag, a folding stool she has brought from home; sits as one sits at the doctor\'s', k: 'old', model: 'folk_agatha',
    say: ['Looking for the queue? Depends how you died.', 'Big lad screamed all the way through the forge. Came out a fork.'] },
  bertram_vey: { name: 'Bertram Vey', job: 'Has never lost', look: 'sixty, straight, forge plate polished by hand, grey moustache; always leaves room for somebody on his left', k: 'knight', model: 'forge_knight',
    say: ['Excuse me. Are you at all good with a blade?', 'Tried fighting blindfolded. Lost half the audience.'] },
  ines_vail: { name: 'Ines Vail', job: 'Trumpeter of the wall', look: 'twenty-six, cropped hair, a burn from lip to ear, the trumpet inside her coat to keep it warm; listens with her head on one side', k: 'guard', model: 'folk_mira',
    say: ['There! Ah. Just the river again.', 'Burnt my lip in the siege. I play out the other side.'] },
  broome_hanmer: { name: 'Broome Hanmer', job: 'Sergeant of the barrels', look: 'fifty, square, cracked lips, a tin cup on a chain; counts under his breath', k: 'guard', model: 'folk_gorm',
    say: ['Counted sixty barrels twice. Now I\'m twice as thirsty.', 'Ines says he plays well. I say he plays for the other side.'] },
  amos_tull: { name: 'Amos Tull', job: 'Is taking his mother back', look: 'forty-five, very large, very careful; a carrying strap across the forehead, and a dent in his back the shape of a gravestone', k: 'worker', model: 'folk_bjorn',
    say: ['Almost there. Been saying that a month now.', 'Mother\'s been on my back a month. Just like old times.', 'Eighty words on Father\'s stone. Miserable sod never mentioned Ann.'] },
  rolf_grice: { name: 'Rolf Grice', job: 'Is rich. Up to the elbows.', look: 'fifty, huge, scarlet, streaming with sweat, no eyebrows; both arms gold to the elbow, fingers stuck apart, and a gold seat to his trousers; he roars', k: 'merchant', model: 'folk_gorm',
    say: ['Gold to my elbows! Who\'s going to scratch my nose?', 'Sat down for one minute. My arse is worth four hundred!', 'My partner fell in. Hands off him till he sets! I own half!'] },
  // ---- only there if something was decided
  mr_stope: { name: 'Mr Stope', job: 'Passing through. Dead, officially.', look: 'Joss Tarrant with his lamp lit and a clean collar, whistling; he stops when he sees you', k: 'worker', model: 'folk_dain',
    say: ['Joss Tarrant? Heard he died in a collapse. Tragic.', 'Peg got the sixty? Good. Still hums, does she?', 'I hum to myself sometimes. Never tell Peg.'] },
  hugo_lamp: { name: 'Hugo Larkin', job: 'Waves them on', look: 'the same wide man, his bright waistcoat buttoned up under a black coat, a railway lamp held as high as he can', k: 'worker', model: 'folk_dain',
    say: ['Keep moving! Whatever you see, keep that train moving!', 'I\'ve stood here counting eleven minutes. Long bloody time.'] },
  paper_cat: { name: 'The Station Cat', job: 'Carries the post', look: 'tortoiseshell, soot on her paws, a paper tied to her collar', k: 'kids', model: 'beast_cat_tortie',
    say: ['A note on the collar. "Do your boots leak too? O.Q."', 'She plants herself on your foot till you write back.'] },
  duchess: { name: 'Duchess', job: 'A pit pony', look: 'small, grey, thick in the neck, no eyes, a leather collar worn thin on the left; walks with her head against somebody. (The doe stands in for her until there is a pony.)', k: 'kids', model: 'beast_doe',
    say: ['The pony noses your empty palm and rests her chin there.', 'Her ears twitch at something far down the track.'] },
};

export const HALTS = {
  iron_express: [{ who: 'nora_pardoe', act: 'stir' }, { who: 'ludo_crake', act: 'lift' }, { who: 'auberon_stannard', act: 'sit' }],
  rail_mines: [{ who: 'enoch_tarn', act: 'stand' }, { who: 'duchess', act: 'stand', when: { not: ['d_pony'] } }, { who: 'hugo_lamp', act: 'wave', when: { flag: 'larkin_knows' } }],
  crystal_caverns: [{ who: 'mr_stope', act: 'listen', when: { flag: 'joss_quiet' } }],
  hollowmere_halt: [{ who: 'paper_cat', act: 'sit', when: { flag: 'quill_writes' } }],
  mirror_halls: [{ who: 'isaura_venn', act: 'peer2' }],
  rustvein: [{ who: 'hulda_sixt', act: 'talk' }, { who: 'brock_fyfe', act: 'stand' }],
  gilded_tomb: [{ who: 'jem_pocket', act: 'peer2' }, { who: 'dolly_pocket', act: 'weave2' }],
  infernal_forge: [{ who: 'thirza_oakes', act: 'sit' }],
  burning_river_wall: [{ who: 'ines_vail', act: 'listen' }, { who: 'broome_hanmer', act: 'count' }],
  molten_depths: [{ who: 'amos_tull', act: 'warm' }, { who: 'rolf_grice', act: 'argue' }],
};

export const QUESTS = [
  // ================================================================================ the Iron Express: both can be done today, from its gate forward

  // A mail guard wants back the smallest of his fifteen bags, which was stolen because it was the heaviest.  Leaves: one is ashamed of having won.  A robbery that has gone wrong for the robbers.
  // True: there is nothing in it but what somebody's mother says every night; he hears his own; and once he is dead she need not say it.  Believed: gold.  (Nobody explains the bag. STORY, chapter 6.)
  { id: 'd_bag', name: 'The Small One', by: 'ludo_crake', at: 'iron_express',
    offer: ['Fifteen bags a night. Twelve for Velscour. I know each by the backache.', 'Smallest takes two men. Thieves nicked it for the weight.', 'Thought they\'d found gold. Hear them crying? They\'ve opened it.', 'Get that bag back on the hook before the next bend.'],
    yes: 'I\'ll get your mail back.', no: 'Forget the bag.',
    steps: [
      { do: 'slay', foe: 'rail_raider', name: 'The Man Who Opened It', title: 'In three coats', size: 1.15, with: 'rail_raider:3', trait: 'shell', where: 'way', rise: 'That\'s my mum in there! Still telling me to wrap up warm!', fall: 'Tell her I wore the scarf.', label: 'Kill the thief in three coats', then: [['it', 'A sack the size of a cushion, warm and heavy as a man.'], ['it', 'Hundreds of voices inside. No paper at all.']] },
      { do: 'guardian', label: 'Defeat the guardian to reach the mail hook', then: [['it', 'You heave the little bag onto the hook above the engine.'], ['it', 'One clatter of wheels later the bag is gone. The hook swings upwards.']] } ],
    end: ['Did you really lift it alone?', ['hero', 'Felt lighter after the thief died.'], 'One less mother calling to her boy, then.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Had the Scarf On', slot: 'shoulders', text: 'Grey wool, far too long, knitted by somebody who was guessing at the size. It was under all three coats.' } },
    hour: 'After the night mail. Can\'t lie down with this back anyway.', after: ['I listen for my own mum before I lift it now.'], book: 'The Express carries a bag of voices. It got lighter when I killed the man whose mother I heard inside.' },

  // A cook on a train that does not stop has one word an evening for her husband on the platform, and has forgotten what her sentence was going to be.  Leaves: one would like to telegraph somebody.  A love story at full speed.
  // True: she had left him; the letter was to be rid of him. Then the trains stopped stopping, and he took his hat off.  Believed: a good wife was carried away.  (Monday, Tuesday, Wednesday, and then she cannot think. Nobody remarks on it.)
  { id: 'd_door', name: 'What She Left', by: 'nora_pardoe', at: 'iron_express',
    offer: ['My husband Wilf stands at Blackwick every evening at seven.', 'We fly past so fast I can shout one word. He raises his hat.', 'Monday, Tuesday, Wednesday. "I." "Left." "The." Damn it, what did I leave?', 'It\'s in my letter. Sprouted legs before I could post it. Catch it?'],
    yes: 'I\'ll chase it down.', no: 'Let it run.',
    steps: [
      { do: 'slay', foe: 'dead_letter', name: 'A Letter to Mr Pardoe', title: 'Never delivered', trait: 'runs', where: 'way', rise: 'Addressee gone away! Try the next bloody train!', fall: 'Return... to sender.', label: 'Cut down the runaway letter' },
      { do: 'letter', from: 'Nora Pardoe, to her husband', hand: 'neat', text: 'Wilf, I\'ve left you. I left the door open too. A bag in each hand, you see. Shut it when you get in. Don\'t wait for me. You\'d only be doing it to prove a point. Soup\'s on the stove. I\'ll write again when we stop. Nora.' } ],
    end: ['Door! That\'s tonight\'s word. Tomorrow I\'ll shout "open".', 'Back then all I wanted was to leave him.', 'Now I spend all day waiting for seven.', 'Thirty years together and it took a train to make him tip his hat.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Addressed to Mr Pardoe', slot: 'offhand', text: 'An envelope, slit open at last. It says exactly what she meant, and she has changed her mind.' } },
    hour: 'After the soup. I can\'t get off, but I can stay up.', after: ['I\'ve got a new sentence ready for Wilf. It starts with "you".'], book: 'Nora needs five evenings to tell Wilf she left the door open. She\'s changed her mind about leaving him.' },

  // ================================================================================ Blackwick Junction

  // The pie woman wants it asked whether a word still holds that she kept back from the man she loves.  Leaves: one counts who is happy, and one is always missing.  A love story with three corners, and all three of them decent.
  // True: the sentence was "Don't wait for me", and she has kept silent against her own good; and the one who said it no longer means it.  Believed: the pie woman hid it because she wants him.  (22 lines: two endings, three people who have to answer, and a fight at the stove, since a cook on that train has never a free hand.)
  { id: 'd_dont', name: 'One Word at a Time', by: 'dilys_marrow', at: 'blackwick_junction', need: { done: ['d_door'] },
    offer: ['I sell Wilf a pie every evening while he waits for Nora\'s train.', 'Years back she shouted "Wait for me" at him. Took three evenings.', 'Wilf was sick the evening before. I heard one more word and kept quiet.', 'Ask Nora if she meant it. He deserves to know.'],
    yes: 'I\'ll ask Nora.', no: 'Tell him yourself.',
    steps: [
      { do: 'hold', who: 'nora_pardoe', at: 'iron_express', where: 'gate', sec: 40, of: ['rail_raider', 'coal_wraith'], label: 'Defend Nora at the stove on the Express', lines: ['Want a word? Swing that ladle first!', 'Get your bloody face out of my soup!', 'Right. You\'ve got till the onions turn.'] },
      { do: 'meet', who: 'nora_pardoe', at: 'iron_express', where: 'gate', label: 'Ask Nora what the first word was', lines: ['"Don\'t." I shouted it as we passed the platform.', ['hero', 'Wilf was ill that night. Only Dilys heard.'], 'He\'s missed his supper for years because of one word?', ['hero', 'He heard "Wait for me." So he did.'], 'Well, I meant it then. God knows now. You decide what to tell him.'] },
      { do: 'choose', at: 'blackwick_junction', title: 'What did Nora say before "wait"?', lines: [['wilf_pardoe', 'Always thought there was a bit missing. Go on.']], opts: [
        { name: 'Tell him "please"', line: 'Lie so he\'ll keep meeting Nora\'s train.', usual: true, flag: 'wilf_waits', say: [['wilf_pardoe', 'Please? She\'s never said please to me before.'], ['wilf_pardoe', 'Well, since she asked so nicely... I\'ll be here at seven.']] },
        { name: 'Tell him "don\'t"', line: 'Give him her old message. He\'s free to stop waiting.', flag: 'wilf_went_home', say: [['wilf_pardoe', 'Don\'t wait for me. Oh. I see. I\'d best be going.']], end: ['He\'s gone home. Says he\'s got chairs to spare.', 'Asked me to join him. I said I\'ve got pies in the oven.', 'Haven\'t lit the damned oven yet.'], book: 'Wilf heard Nora\'s missing word and went home. Next time the Express passed, she had nobody to call to.' } ] } ],
    end: ['He told me first. That\'s what friends do, isn\'t it?', 'Wants two pies tomorrow. Says the waiting makes him hungry.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Clean Apron at Seven', slot: 'chest', text: 'White, starched, without a spot on it. Nobody has ever baked in it. He has never remarked on it.' } },
    hour: 'Seven in the evening. Fresh apron and all.', after: ['He hates onions. I pick every last one out.'], book: 'Wilf still waits for Nora\'s train. Dilys still puts on a clean apron to sell him his pie.' },

  // A watchmaker who loses every bet wants to bet with you, at once, that you will still be here at a quarter past.  Leaves: one looks round at who else is standing there.  A farce about a gambler that is something else.
  // True: the hand too many points at whoever is thinking of stepping over the white line, and he bets with them so that they have something to collect; now everything is sold, and it points at him.  Believed: he is a fool with money.  (19 lines: he has to talk, that is his trade; and three people have to say half of it each.)
  { id: 'd_hand', name: 'Ten Gold at a Quarter Past', by: 'silas_merriden', at: 'blackwick_junction', need: { felled: ['iron_express'] },
    offer: ['Ten gold says you\'ll be gone by quarter past.', 'Stand beside me till then and prove me wrong. Tell me about your boots.', 'Eyes on me. Leave the station clock alone.'],
    yes: 'Ten it is.', no: 'I don\'t gamble.',
    steps: [
      { do: 'stay', who: 'silas_merriden', sec: 15, label: 'Stand with him until a quarter past', lines: ['Here comes the Express. Three steps back from the white line.', 'Quarter past. You\'ve beaten me. Thank heaven.', 'Here\'s your ten. Watch your step out there.'], then: [['it', 'A third hand on the clock points to the next person to die.'], ['it', 'It\'s swinging away from where you stood.']] },
      { do: 'follow', label: 'Trace Silas\'s other bets {n}/{of}', signs: [['h_stall_red', 'The pie seller won twelve gold the week she buried her father.'], ['h_bench', 'The porter won a month\'s pay. He\'d come to the platform to say goodbye.'], ['p_grandclock', 'Silas sold everything except a stool with a clear view of the clock.']], then: [['it', 'The third hand settles on Silas himself.']] },
      { do: 'give', who: 'silas_merriden', what: 'twenty gold', label: 'Give Silas a reason to stay', lines: [['hero', 'Twenty says the Express comes in late one evening.'], ['silas_merriden', 'Late? You\'d have to watch for years to collect.'], ['hero', 'I\'ll need you here to check.'], ['silas_merriden', 'Very clever. You\'re on.']], then: ['Well, would you look at that. It\'s moved on.'] } ],
    end: ['First bet I\'m actually winning. What do I do with my face?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Won at a Quarter Past', slot: 'legs', text: 'He bet his trousers too, one bad night, and was glad to lose them. In the watch pocket there is a ticket for the watch.' } },
    hour: 'Quarter past any hour. I\'m always here.', after: ['Got a moment to spare? Lovely boots you\'ve got there.'], book: 'Silas bets against whoever the clock marks for death and pays them to stay safe. I caught him at his own game.' },

  // A man who was handed in as a baby wants to give back the eleven coats he came in.  Leaves: a number that is wrong by one, and a hat.  A tale about lost property.
  // True: there were twelve in that car, and the twelfth went out after him with her coat on; the keeper has had her hat all this time.  Believed: eleven strangers are cold.  He is never told. Everybody else in the scene knows.
  { id: 'd_coats', name: 'Eleven Coats', by: 'fourteen', at: 'blackwick_junction', need: { done: ['d_dont'] },
    offer: ['They found me on the mail hook as a baby. Wrapped in eleven coats.', 'Filed me on shelf fourteen. That\'s how I got my name.', 'Eleven people on the Express gave up their coats to keep me warm.', 'I\'ve had them cleaned. Could you return them?'],
    yes: 'I\'ll take them aboard.', no: 'Keep the coats.',
    steps: [
      { do: 'carry', what: 'v_bales', name: 'Eleven coats, cleaned', rule: 'whole', at: 'iron_express', where: 'way', to: 'end', label: 'Carry the coats forward through the train', lines: { up: 'Eleven neatly pressed coats. A faint milk stain on the smallest.', hurt: 'A fresh seam gives way.', out: 'Eleven empty hooks. Nobody\'s dared hang anything there.' } },
      { do: 'meet', who: 'nora_pardoe', where: 'end', label: 'Show Nora the green coat', lines: [['nora_pardoe', 'I\'d know that green anywhere. He fitted in one sleeve.'], ['nora_pardoe', 'Twelve of us wrapped him up.'], ['hero', 'I only counted eleven coats.'], ['nora_pardoe', 'His mother kept hers on. She jumped after him.'], ['nora_pardoe', 'Does he still keep warm?']] },
      { do: 'find', what: 'h_crates_town', at: 'blackwick_junction', as: 'open', label: 'Search behind shelf fourteen', lines: ['A woman\'s hat, tagged "Up platform. Same night as the boy. Unclaimed."'] },
      { do: 'listen', who: ['kester_locket', 'fourteen'], label: 'Listen to Kester update the register', lines: [['kester_locket', 'Eleven coats returned. Eleven signatures.'], ['fourteen', 'So everybody on the train has their coat back?'], ['kester_locket', 'Yes, lad. Everybody still on the train.']] } ],
    end: ['What did the passengers ask about me?', ['hero', 'Nora wanted to know if you were warm.'], 'Tell her yes. Kester gave me the seat beside the stove.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Shelf Fourteen', slot: 'amulet', text: 'A brass tag. "One boy, up platform." And on the back, in the keeper\'s hand: "Taken home for supper."' } },
    hour: 'Afternoons. I\'m thirty-one now. Nobody\'s called for me yet.', after: ['Lost something? We keep it as long as it takes.'], book: 'Eleven passengers got their coats back. Kester still dusts the hat belonging to the woman who jumped after her baby.' },

  // The telegraph woman has tomorrow's bad news about a miner, and would like it to be wrong for once.  Leaves: one laughs, and is not sure at whom.  A comedy about a marriage and a roof.
  // True: he has arranged the roof himself; she gets the money, and he gets the quiet; and she knew, for she packed him an egg, and wants the quiet as well.  Believed: a man is about to die.  Whichever way one decides, the telegram is right.  (23 lines: two whole endings, and in one of them somebody is walked home.)
  { id: 'd_regret', name: 'It Has Been Decided', by: 'clarrie_marchbank', at: 'blackwick_junction',
    offer: ['Tomorrow\'s telegrams are in. One for Peg Tarrant. Stop.', 'Regret to inform you. Husband Joss killed in roof collapse. Stop.', 'He\'s at the Rail Mines with a boiled egg for lunch. Still breathing.', 'Hurry. I\'d love to be wrong for once. Stop.'],
    yes: 'I\'ll go to the mines.', no: 'Let\'s see about tomorrow.',
    steps: [
      { do: 'listen', who: ['tristram_coley', 'joss_tarrant'], at: 'rail_mines', where: 'way', label: 'Overhear Joss and the miner at the post', lines: [['tristram_coley', 'You slip out at six. I kick the prop away. You\'re officially dead.'], ['joss_tarrant', 'Peg collects sixty a year. Widow\'s pension.'], ['tristram_coley', 'What\'s in it for you, Joss?'], ['joss_tarrant', 'Nothing! I love that woman. She packed me an egg.'], ['tristram_coley', 'You bought that egg off me.'], ['joss_tarrant', 'All right. A little peace and quiet.']] },
      { do: 'choose', title: 'Let Joss fake his death?', opts: [
        { name: 'Take him home', line: 'Stop the collapse. Send Peg her husband instead of a pension.', usual: true, flag: 'joss_home', steps: [
          { do: 'lead', who: 'joss_tarrant', to: 'end', label: 'Escort Joss to the lift', lines: { up: 'Waste of a perfectly good death, this.', on: ['She hums four notes. Always gets the last one wrong.', 'Stuffed my ears with wool. Felt it through the mattress.'], fear: 'If I snuff it now, tell them the roof got me!', out: 'Hear that? Fourth note. Flat. Through half a mile of rock.' } } ] },
        { name: 'Let the roof come down', line: 'Peg gets sixty a year. Joss slips out the far end unharmed.', flag: 'joss_quiet', say: [['tristram_coley', 'Did somebody catch us talking?'], ['joss_tarrant', 'Can\'t hear a thing. Glorious, isn\'t it?']], end: ['Peg read the telegram twice. Sixty a year? Stop.', 'Then she threw the windows open and started whistling.'], book: 'Joss walked out alive and officially dead. Peg got her pension. They\'ve both taken up whistling.' } ] } ],
    end: ['A new telegram. Shorter this time. Stop.', 'Regret to inform you. Husband returning. Stop.', 'Peg\'s already let his side of the bed. From tomorrow. Stop.'],
    pay: { gold: 1, xp: 1, thing: { name: 'And the Quiet', slot: 'ring', text: 'A wedding ring, wound round with wool, so that it should not click against the cup.' } },
    hour: 'Tomorrow, apparently. I\'ve got it in writing.', after: ['No bad news tomorrow. Stop. Do try to keep it that way.'], book: 'Joss is home. Peg framed the revised telegram and gave the lodger the good chair.' },

  // A line-walker who has been buried bit by bit wants his left hand dug up, because the ring is on it and he is getting married.  Leaves: a smile that holds on.  A comedy about bookkeeping, and then not.
  // True: he had it put in with his first wife, so that she should have something to hold, and it has not let go.  Believed: a hand is a thing one can have back.
  { id: 'd_left', name: 'Two Fifths Buried', by: 'gilbert_rusk', at: 'blackwick_junction',
    offer: ['See that little grave? Two fifths of me in there already.', 'Foot last spring. Left hand before that. Still wearing my wedding ring.', 'I\'m marrying Mabel on Sunday. Could do with that ring back.', 'Miss Lathe charges by the piece. Would you dig it up?'],
    yes: 'I\'ll look for your ring.', no: 'Just get a new ring.',
    steps: [
      { do: 'find', what: 't_gravestone', as: 'dig', label: 'Dig up Gilbert Rusk\'s left hand', lines: ['The ring\'s there. His fingers are laced through someone else\'s.'], then: [['hero', 'Best cover them both back up.']] },
      { do: 'meet', who: 'sabina_lathe', label: 'Ask Miss Lathe about the other hand', lines: ['I charge to open a grave. And again to close it.', 'That hand belongs to Rosalind, Gilbert\'s first wife.', 'He asked me to put his in with hers. Something to hold.', 'Never billed him for it. What\'s the rate for a pair?'] } ],
    end: ['Still holding on? She always had a grip on her.', 'Mabel says she\'ll put a new ring on my right hand.', 'Fair\'s fair, she says. Rosalind got there first.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'For the Right Hand', slot: 'ring', text: 'A brass nut off the night mail, filed round by somebody who had one hand to do it with.' } },
    hour: 'Friday nights. I can stand on one leg till dawn.', after: ['I visit myself most evenings. Parts of me look splendid.'], book: 'Gilbert left the old ring with Rosalind. Mabel married the rest of him on Sunday.' },

  // A carter wants to buy a drink for the driver who once stopped a whole train for him.  Leaves: one cannot listen to a cheerful man any more.  A tale about a kindness.
  // True: it took eleven minutes, and two hundred people were waiting at the gorge; the driver did not outlive it by long.  Believed: a grumpy stationmaster does not like to talk about a breach of the rules.
  // (Next to letter 6, and before or after it: whoever has not read it learns that a train came late, and not what was then asked for, by whom, or of whom.)
  { id: 'd_stopped', name: 'They Stopped for Me', by: 'hugo_larkin', at: 'blackwick_junction', need: { done: ['d_hand'] },
    offer: ['A driver once stopped the whole relief train for my broken cart!', 'Held the axle up himself while I fixed the wheel.', 'I\'ve told that story in every tavern. Never got his name.', 'Find him for me? Stationmaster Quill goes quiet whenever I ask.'],
    yes: 'I\'ll ask Quill.', no: 'I won\'t trouble Quill.',
    steps: [
      { do: 'meet', who: 'o_quill', label: 'Ask Mr Quill who drove that train', lines: ['Edmund Carrow. Held your friend\'s cart up for eleven minutes.', ['hero', 'Where can Hugo thank him?'], 'There\'s a memorial stone by the bridge in the gorge.', 'Please spare Mr Larkin the exact time of arrival.'] },
      { do: 'hold', what: 'v_markstone', at: ['rail_mines', 'iron_express'], where: 'gate', sec: 44, label: 'Defend the memorial at the bridge', lines: [['it', 'Two hundred names. All died holding the bridge, waiting for relief.'], ['it', 'Seven. Eight. The stone counts off the minutes.'], ['it', 'Eleven. A whistle. The train was eleven minutes late.']], then: [['it', 'A later carving. "E. Carrow, driver. He wasn\'t on the bridge."']] },
      { do: 'choose', at: 'blackwick_junction', title: 'Hugo\'s waiting with a second drink', lines: ['Did you find my driver? Will he join us?'], opts: [
        { name: 'Say he was glad to do it', line: 'Leave Hugo his favourite story about a kind stranger.', usual: true, flag: 'larkin_happy', say: ['Knew it! Such a good man. Here, you have his drink.'] },
        { name: 'Take him to the stone', line: 'Tell him what happened on the bridge while the train waited.', flag: 'larkin_knows', say: ['I told him to take his time. Those were my exact words.'], end: [['o_quill', 'Mr Larkin asked me what time the train came in.'], ['o_quill', 'For once in my career, I couldn\'t say it.']], hour: 'Eleven minutes, every evening. I have worked out which.', book: 'Hugo sold his cart. On the ninth of every month he waves the trains on with a lamp at the gorge.' } ] } ],
    end: [['o_quill', 'He\'s told me the story twice since we spoke.'], ['o_quill', 'I can listen till he gets to the axle.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Second Glass', slot: 'offhand', text: 'Bought for a man who could not come. It has stood there ever since, and is never quite empty.' } },
    hour: 'Evenings. I\'ll have a story ready.', after: ['I still wave to the drivers. Someone should be glad to see them.'], book: 'I kept the cost of those eleven minutes from Hugo. He\'s still telling everyone about the driver who stopped to help.' },

  // The station cat rides the buffers between two people who have never met, and one of them has stopped answering.  Leaves: an unfinished sentence, answered.  A love story between two timetables.
  // True: she had begun nine times to ask him something; and she is the one who sits at the end of Hollowmere Halt, and one has killed her before one knows.  Believed: she is ill, or tired of him.  (The third time one has to do with O. Quill; the first time that he is late.)
  { id: 'd_cat', name: 'Do You Ever', by: { thing: 'beast_cat_tortie', line: 'The station cat jumps down with a scrap of paper tied to her collar.' }, at: 'blackwick_junction', need: { done: ['d_stopped'] },
    offer: [['it', '"Your 7.40 passed at 7.40. I set my clocks by you. M., Hollowmere."'], ['it', 'Beneath it, "How good to be noticed. O. Quill."'], ['o_quill', 'That\'s my reply. Ninth time the cat\'s brought it back untouched.'], ['o_quill', 'Check on the Stationmistress at Hollowmere. She\'s never missed a reply.']],
    yes: 'I\'ll follow the cat.', no: 'That\'s private.',
    steps: [
      { do: 'guardian', at: 'hollowmere_halt', label: 'Defeat the Stationmistress at Hollowmere', then: [['it', 'The Stationmistress falls. A pencil slips from behind her ear.']] },
      { do: 'find', what: 'v_barr_desk', where: 'end', as: 'open', label: 'Search her desk for an answer', lines: ['Nine unfinished replies. Each begins "Dear Mr Quill, do you ever..."'] },
      { do: 'choose', at: 'blackwick_junction', title: 'What do you give Quill at the platform?', opts: [
        { name: 'Give him the nine sheets', line: 'Show him how far she got. He\'ll know she won\'t write again.', usual: true, flag: 'quill_knows', say: [['o_quill', '"Do you ever..." No, madam. I never did.'], ['o_quill', 'What time did she die?']] },
        { name: 'Write the answer yourself', line: 'Finish it in her hand. You\'ll have to keep writing.', flag: 'quill_writes', say: [['it', 'You copy her script. "Do you ever take a day off? M."']], end: [['it', '"Never. I\'ve checked the regulations. It appears I may. O.Q."'], ['it', 'The cat settles at your feet to wait for a reply.']], book: 'I finished the Stationmistress\'s note in her hand. Now the cat brings Quill\'s replies to me.' } ] } ],
    end: [['o_quill', 'Took the day off to answer her. First time in my life.'], ['o_quill', 'All the trains ran on time without me.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Sharpened at Both Ends', slot: 'amulet', text: 'A cat\'s collar, with a stub of pencil pushed through it. Somebody had a great deal to say, and took care.' } },
    hour: 'Half past four to half past five. No later.', who: 'o_quill', after: [['o_quill', 'The station cat? Excellent health. Exemplary attendance.']], book: 'Quill took a day off for the Stationmistress. On Monday he was a minute late. Blackwick waited for him.' },

  // A search party wants help finding a man who has been missing for sixteen years.  Leaves: a laugh, and a small worry about Walter.  A comedy of manners in the dark, and the kindest ending of the land.
  // True: he has been searching for them just as long, and they keep missing each other by the length of a fire.  Believed: he is dead, and they cannot admit it.
  { id: 'd_lost', name: 'Somebody Has to Be Lost', by: 'beattie_fell', at: 'blackwick_junction',
    offer: ['Walter Spry went round a corner sixteen years ago. Vanished.', 'We\'ve lost one man to a bat since then. Spirits high!', 'We keep finding Walter\'s campfire, still warm. Always a step behind.', 'Start at Depth\'s Edge and come towards us. We\'ll catch him between us.'],
    yes: 'I\'ll search from the far end.', no: 'Sixteen years is too long.',
    steps: [
      { do: 'meet', who: 'walter_spry', at: 'depths_edge', where: 'far', label: 'Find Walter Spry', lines: ['Seen three people with a whistle? Lost them years ago.', 'Their fire\'s warm every night. I must be right behind them.', ['hero', 'Walter, they\'re looking for you.'], 'Me? I know exactly where I am!'] },
      { do: 'hold', who: 'walter_spry', where: 'far', sec: 45, label: 'Keep Walter safe while he stays put', lines: ['Sit still? That\'s got six mouths and you\'re asking me to sit still?', 'Just round the corner? No? How about behind you?', 'Being found\'s harder than I thought.'] },
      { do: 'wait', places: 1, label: 'Clear one place while the searchers catch up' } ],
    end: ['We rounded the corner and there he was. Said we were late.', 'Next morning we were dressed by six with nobody to find.', 'So we drew lots. We take turns getting lost now.', 'Walter drew today. Packed a lunch and gave himself a head start.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Three Blasts for Help', slot: 'amulet', text: 'Walter Spry\'s whistle, as good as new. He carried it for sixteen years, in case they should need him.' } },
    hour: 'Six in the morning. Old habits die hard.', after: ['He\'s been planning where to get lost all week.'], book: 'Walter and his rescuers spent sixteen years chasing each other\'s campfires. Now they take turns and get home for supper.' },

  // A widow wants her house found, which walked off while she was out buying thread.  Leaves: the ground feels too still for a while.  A domestic comedy inside a monster.
  // True: the house is the Hundred-Legged King; her husband is buried in it, by the third bend; and one is on the way there to kill it.  Believed: she is out of her mind.
  // It heard the hero coming and put her out at the door first. She does not say so, and nobody may.
  // `lair`: The Third Bend (hundred_legs, src/lands/lairs). The lamp is carried through the Rustvein, where it can be blown out, and not through the dead King, where nothing is left to blow.
  { id: 'd_inside', name: 'A House with a Hundred Legs', by: 'mrs_pym', at: 'blackwick_junction', need: { felled: ['depths_edge'] },
    offer: ['A beast ate my husband. I followed him in with his supper.', 'We made a home in there. Curtains, a rug. Lift your feet at feeding time.', 'This morning I stepped out for thread. Our house ran off.', 'Find it in the Rustvein? Hundred legs. Lamp in the window.'],
    yes: 'I\'ll follow the tracks.', no: 'I\'d book another room.',
    steps: [
      { do: 'lair', lair: 'hundred_legs', at: 'rustvein', where: 'far', label: 'Enter the Hundred-Legged King\'s lair', then: [['it', 'Three bends in, a pair of curtains chewed to the sill.'], ['it', 'The lamp stands beside Mr Pym\'s little grave. Untouched.']] },
      { do: 'carry', what: 'v_barr_lantern', name: 'Mrs Pym\'s lamp', rule: 'lit', at: 'rustvein', where: 'way', to: 'end', label: 'Carry the lamp through the Rustvein', lines: { up: 'Warm glass. She\'s kept it burning all this time.', hurt: 'Lamp out. Find light or wait till it\'s safe.', out: 'The little lamp still smells of home.' } } ],
    end: ['That\'s my lamp. So the poor thing\'s stopped walking.', 'Mr Pym always liked the rocking.', ['it', 'She rewinds a whole spool of thread in silence.'], 'It held its mouth wide for me this morning. Like opening a door.', 'Funny. I had a whole drawer full of thread.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Mrs Pym\'s Doormat', slot: 'shoulders', text: 'Two people have wiped their feet on it, and one large animal has swallowed it. It has kept its bristles.' } },
    hour: 'Between trains. Can\'t sleep when it\'s quiet.', after: ['I\'ll leave the lamp in my new window. Old habits.'], book: 'I found Mr Pym\'s grave inside the beast. His wife took a room above the tracks so the floor still rocks.' },

  // ================================================================================ the Deep Rail Mines and the First Furnace: two that know each other

  // A blind hauler wants his blind pony to stand under a bit of sky once.  Leaves: one describes the next sky one sees.  A very quiet tale about something to look at.
  // True: she cost his brother (d_ledger says so, not this one). It is the pony that is led, and he walks beside her.  Believed: "she cost a great deal" is a price.
  { id: 'd_pony', name: 'Something to Look At', by: 'enoch_tarn', at: 'rail_mines',
    offer: ['Duchess here is blind. Works by touch. Same as me.', 'Twenty-six years pulling tubs in circles. Cost me dear, this pony.', 'I\'d like her to have one good day above the pit.', 'Can you walk us to the lift? They say there\'s sky up there.'],
    yes: 'Take my arm.', no: 'I\'ve got a shift.',
    steps: [
      { do: 'lead', who: 'duchess', with: ['enoch_tarn'], where: 'gate', to: 'end', label: 'Escort Duchess and Enoch to the lift', lines: { up: [['enoch_tarn', 'Come on, Duchess. Talk to her. She follows a kind voice.']], on: [['enoch_tarn', 'Evening, sir. Oh. Excuse me, that\'s a prop.'], ['enoch_tarn', 'She\'s stopped. Listen. Hear the loose rock coming down?'], ['enoch_tarn', 'Mind the step. She warned me with her nose.']], fear: 'Ears flat, Duchess steps in front of Enoch.', out: [['enoch_tarn', 'Fresh air! Tell her what you see up there.']] } },
      { do: 'stay', who: 'enoch_tarn', where: 'end', sec: 14, label: 'Describe the sky to Enoch and Duchess', lines: [['hero', 'A penny of grey sky through the shaft.'], ['enoch_tarn', 'Grey, Duchess. That\'s your colour.'], ['hero', 'One bird flying round and round.'], ['enoch_tarn', 'She knows how to do that.']] } ],
    end: ['Had this written for you. Duchess died on Sunday, on her feet.', 'Nose up in the air. Like she could still smell the sky.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Worn on the Left', slot: 'boots', text: 'Boots nailed with a pony\'s shoes, thin on one side from twenty-six years of going round. They pull a little to the left.' } },
    hour: 'Before the early shift. I still wake up to feed her.', after: ['Never said a word about my looks. Tactful girl.'], book: 'Duchess reached the lift before she died. Enoch still walks to one side of the track to make room for her.' },

  // The book of what the mountain was given has no tick after the ponies, and you know whose pony it was. Somebody down there is still counting.  Leaves: silence.  An audit.
  // True: he said that there were thirty-nine, and his brother let himself be put down until the fortieth was found; and he stood there and held her nose.  Believed: one is about to find out that a pony was saved.
  { id: 'd_ledger', name: 'Ponies, Forty', by: { thing: 'p_lectern', where: 'gate', line: 'A ledger chained to the wall lists the mountain\'s price.' }, at: 'first_furnace', need: { done: ['d_pony'] },
    offer: [['it', 'Gold, silver, tools. Every last piece paid and ticked off.'], ['it', 'Forty ponies due. No tick beside that entry.'], ['hero', 'How did Enoch keep Duchess?']],
    yes: 'Count the halters.', no: 'Close the ledger.',
    steps: [
      { do: 'follow', label: 'Trace the payments {n}/{of}', signs: [['l_gold_pile', 'Boots hauling gold have worn a hollow in the sill.'], ['h_smith_kit', 'Tools piled high. The handles still bear their owners\' names.'], ['v_barr_stall', 'Thirty-nine halters hang from thirty-nine hooks. One short.']] },
      { do: 'slay', foe: 'slag_giant', name: 'He Who Is Counting the Ponies', title: 'Has been at it for years', size: 1.4, trait: 'grows', where: 'far', rise: 'Thirty-nine! Show me what you\'re hiding, you thieving little shits!', fall: 'Forty. Mark it paid.', label: 'Kill the keeper of the tally' },
      { do: 'find', what: 'v_oss_hooks', where: 'far', as: 'take', label: 'Check the last hook for a halter', lines: ['A miner\'s cap hangs where the halter should be. Lorcan Tarn, stitched inside.'] },
      { do: 'give', who: 'enoch_tarn', what: 'the cap from the fortieth hook', where: 'far', label: 'Give Lorcan\'s cap to Enoch', lines: [['enoch_tarn', 'That\'s my brother\'s cap. Was his head really that small?'], ['enoch_tarn', 'The mountain wanted forty ponies. I swore we only had thirty-nine.'], ['enoch_tarn', 'Lorcan offered to stand in until they found the last one.'], ['hero', 'Where was Duchess?'], ['enoch_tarn', 'Beside me. I held her muzzle shut so nobody would hear.']] } ],
    end: [['enoch_tarn', 'She gave me twenty-six good years. So much longer than he had.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Number Forty', slot: 'amulet', text: 'A brass tag off a halter. He had it in his pocket the whole time they were counting.' } },
    hour: 'I\'ll take the night as well. Two shifts for me.', who: 'enoch_tarn', after: [['enoch_tarn', 'He\'d be sixty-eight this year. I tell him about Duchess.']], book: 'Lorcan took the fortieth pony\'s place. Enoch hid Duchess while the mountain took his brother instead.' },

  // ================================================================================ the glass, the iron, the gold

  // A woman wants to know what happens after the picture she saw in a mirror when she was twenty.  Leaves: one does not know what one will do tomorrow, and is glad.  A ghost story without a ghost.
  // True: whoever stands beside her was only ever showing her out.  Believed, by her for twenty-eight years: it is the love of her life.
  { id: 'd_beside', name: 'The One Beside Her', by: 'isaura_venn', at: 'mirror_halls', flag: 'isaura_out',
    offer: ['These mirrors show the next few seconds. Mine showed me years ahead.', 'I was twenty. Saw myself old and grey, arm in arm with someone.', 'I\'ve sat here ever since. Done my hair every morning, just in case.', 'Stand by me. Little to the left. Oh, it\'s you!'],
    yes: 'I\'ll stand beside you.', no: 'You\'ve got the wrong person.',
    steps: [
      { do: 'stay', who: 'isaura_venn', where: 'gate', sec: 15, label: 'Look in Isaura\'s mirror with her', lines: ['I always thought I\'d be looking at the love of my life.', 'See? There I go, taking your arm. We\'re heading for the door.', 'Twenty-eight years waiting for someone to show me the way out.'] },
      { do: 'lead', who: 'isaura_venn', to: 'end', label: 'Escort Isaura out of the halls', lines: { up: 'This way. We turn together in the glass.', on: ['First time I\'ve ever seen this bit from the front.', 'Here comes the draught. There. Right on time.'], fear: 'I didn\'t see THAT coming! Give me something heavy!', out: 'Here\'s where the glass runs out. What the hell do we do now?' } } ],
    end: ['Rented a room with no mirror. Slept right through breakfast.', 'Then I cut off my hair. Surprised the hell out of myself.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Glass That Is Late', slot: 'offhand', text: 'It shows whoever holds it as they were a moment ago. She left it behind, and did not look to see how she had taken it.' } },
    hour: 'Any hour. I\'ve no idea what I\'ll be doing.', after: ['Don\'t tell me how it looks. I\'d like another surprise.'], book: 'Isaura spent twenty-eight years watching herself leave the hall. Now she has no idea what tomorrow looks like.' },

  // A dwarf woman wants the man at the next chain to sit down for once, and he will not ask.  Leaves: one looks at the clock differently.  A tale in which nothing goes wrong.
  // True: he comes back, and early.  Believed, by everybody there and by the reader: whoever hands over a chain for a quarter of an hour has seen the last of somebody. (His father was told a quarter of an hour, too.)
  { id: 'd_quarter', name: 'A Quarter of an Hour', by: 'hulda_sixt', at: 'rustvein',
    offer: ['We mine a living wound. These chains keep it open so we can eat.', 'Fyfe took chain five when his father dropped. Hasn\'t sat since.', 'Pisses down his boots and swears it\'s the rock sweating.', 'Give the man a quarter of an hour off. He\'ll never ask.'],
    yes: 'I\'ll take his chain.', no: 'I\'m not touching his chain.',
    steps: [
      { do: 'meet', who: 'brock_fyfe', where: 'gate', label: 'Offer to hold chain five', lines: ['Hands off. This one\'s mine.', ['hero', 'Let me take it. Fifteen minutes.'], 'That\'s how long they told my father he\'d have to hold it.', 'All right. Just long enough to wash my face.'] },
      { do: 'hold', what: 'v_oss_winch', where: 'gate', sec: 60, of: ['slag_giant', 'cinder_widow', 'kiln_husk'], label: 'Defend the winch while Fyfe rests', lines: [['it', 'The wound tugs at the chain. Things scramble out between the edges.'], ['hulda_sixt', 'I should\'ve warned you. Once people let go, they never come back.'], ['brock_fyfe', 'Thanks for minding it. Hand it here.']], then: [['hero', 'You\'ve still got three minutes.'], ['brock_fyfe', 'I ran out of things to do with them.']] } ],
    end: ['His father left a chair by that winch. First time anybody\'s used it.', 'Now Fyfe\'s offered to take my chain too. Give me ten minutes.', 'Ten whole minutes! I\'ve moved the bucket already.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Three Minutes Left', slot: 'ring', text: 'A link of chain five, filed to fit a finger. It still pulls a little, always towards the same chair.' } },
    hour: 'Ten minutes. They\'re mine to give now.', after: ['I spent all ten minutes looking out a window. Might do it tomorrow too.'], book: 'Fyfe came back early and gave Hulda a break. They take turns resting now. The wound stays open.' },

  // A frightened grave robber wants somebody to find the third and the fourth, whom the voice at the door has counted.  Leaves: a grin.  A ghost story that is good news.
  // True: his wife is with child, and has been trying to say so for four nights; and something has come in with them as well, and sat behind her, and held her wool. It is dead, and the voice still says four: there are two in there.  Believed: you find the third, are pleased with yourself, and forget the fourth.  (He is the last to know, and at the end of it he does not know yet.)
  { id: 'd_three', name: 'It Said Four', by: 'jem_pocket', at: 'gilded_tomb',
    offer: ['At dusk the tomb counted us going in. Just me and Dolly.', 'Bloody door said four.', 'Four nights we\'ve been hiding here. Something keeps eating our supplies.', 'Find what followed us. I\'ll keep Dolly quiet.'],
    yes: 'I\'ll follow the crumbs.', no: 'Maybe it can\'t count.',
    steps: [
      { do: 'follow', label: 'Look for what came in: {n} of {of}', signs: [['t_clay_jar', 'An empty jar of pickled onions. Even the lid\'s licked clean.'], ['h_sacks', 'A heap of stolen crowns. Someone threw up in the best one.'], ['h_bench', 'Two fresh holes in Dolly\'s belt, both at the wide end.'], ['v_oss_bundle', 'A tiny sock knitted in gold thread. It fits on your thumb.']] },
      { do: 'meet', who: 'dolly_pocket', where: 'gate', label: 'Ask Dolly about the sock', lines: ['I\'ve tried to tell Jem we\'re having a baby for four nights.', 'Every time I open my mouth he whispers, "Quiet, it\'s listening!"', ['hero', 'That accounts for three.'], 'Then who\'s been sitting behind me holding the wool?'] },
      { do: 'slay', foe: 'shroud_warden', name: 'The One Who Held the Wool', title: 'Very still, for four nights', size: 1.1, trait: 'hides', where: 'side', rise: 'Do hold still, dear. You\'ll drop a stitch.', fall: 'I don\'t count. I\'m dead. You\'re knitting for twins, love.', label: 'Kill the creature behind Dolly' } ],
    end: ['Gone? You killed it?', ['hero', 'The dead one. We counted wrong.'], 'More of them? How big are their teeth?', ['hero', 'No teeth yet.'], ['dolly_pocket', 'Jem, sweetheart. Sit down. I\'ve got some news.']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Very Small Sock', slot: 'amulet', text: 'Gold thread, out of a king\'s shroud. She is knitting the other three. ...The other three?' } },
    hour: 'Nights. Dolly says we\'ll be awake anyway. Won\'t say why.', after: ['I told the statues. Every king in here wants to be a godfather.'], book: 'The door counted four on the way out. Dolly\'s knitting three more socks. Jem\'s still doing the sums.' },

  // ================================================================================ the Infernal Forge: both can be done today

  // An old woman in the queue at the Forge wants to be made into a kettle, so as to be of use.  Leaves: a laugh that stops at the third helmet.  A farce about being useful, until then.
  // True: the third helmet is her son's; he is the kettle, and he comes home in her place.  Believed: she has to be talked out of it.  (The other son is still in there, for whoever wants him.)
  { id: 'd_kettle', name: 'I Should Like to Be a Kettle', by: 'thirza_oakes', at: 'infernal_forge',
    offer: ['Here they forge fallen fighters into swords. I\'d prefer a kettle.', 'My daughter could keep me in her kitchen. I\'d make myself useful.', 'Both my sons fell here. Can\'t we use a helmet instead of another fight?', 'Find one that holds water. I\'ve waited three weeks for a cup.'],
    yes: 'I\'ll test the helmets.', no: 'Have it cold.',
    steps: [
      { do: 'take', what: 'a helmet that holds water', n: 3, of: ['forge_knight'], rate: .5, label: 'Collect and test helmets {n}/{of}', then: [['it', 'First one leaks. Second one\'s still full of knight.'], ['it', 'Third holds four cups. Hand-knitted lining, big as a tea cosy.'], ['thirza_oakes', 'That\'s Denny\'s! I knitted it myself. Head like a prize turnip.'], ['thirza_oakes', 'Well, he always wanted to help. Go easy with the hammer.']] },
      { do: 'order', where: 'way', things: ['h_forge', 'h_anvil', 'h_trough'], rhyme: 'Heat in the forge, strike on the anvil, quench in the trough.', wrong: 'kiln_husk:2', label: 'Forge a kettle from Denny\'s helm', then: [['thirza_oakes', 'Pours a bit to the left. So did Denny. I mopped for years.']] } ],
    end: ['Took the kettle home. My daughter said she had one already.', 'I said, "This one\'s your brother. Make room."', 'Boils over the moment we turn our backs. Just like old times.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Second One Leaked', slot: 'helm', text: 'A forge knight\'s helmet with half a handle on it. It would have made three cups, and a puddle.' } },
    hour: 'Every morning till the kettle boils.', after: ['Back for a visit. Still quite a queue for the anvil.'], book: 'Thirza found her son\'s helmet at the forge. Denny whistles for tea in his sister\'s kitchen now.' },

  // On a rack in the Forge a place is kept beside a sword, for a knight who has been trying for forty years to lose.  Leaves: something like envy.  A chivalrous comedy, and a friendship.
  // True: neither would go in without the other, he is too honest to lose on purpose, and people die all round him of his good manners.  Believed: the sword wants to be freed from him.
  { id: 'd_friend', name: 'Reserved', by: { thing: 'h_weapon_rack', where: 'side', line: 'A spotless gap in a rack of named swords.' }, at: 'infernal_forge',
    offer: [['it', 'Oswin Quayle. Lost by one point. The next slot reads RESERVED.'], ['it', 'A knight steps over a corpse to straighten the label.'], ['bertram_vey', 'Oswin and I swore we\'d be swords together. Trouble is, I keep winning.'], ['bertram_vey', 'Last challenger sneezed and skewered himself. Care to try?']],
    yes: 'I\'ll put you on that rack.', no: 'I\'ll pass on the rack.',
    steps: [
      { do: 'slay', foe: 'forge_knight', name: 'Bertram Vey', title: 'Who has never lost', size: 1.3, trait: 'polite', where: 'side', rise: 'Forty years unbeaten! Make me regret that boast! If you\'d be so kind.', fall: 'Oh, splendid stroke. Mind the moustache.', label: 'Defeat Bertram Vey in combat' },
      { do: 'hold', what: 'h_anvil', where: 'side', sec: 40, label: 'Guard the anvil as Bertram is forged', lines: [['it', 'With every blow, Bertram apologises to the hammer.'], ['it', 'A bright note rings out, just higher than Oswin\'s.'], ['it', 'A hiss of steam. A muffled "Bloody cold!" The smith lifts a sword.']] },
      { do: 'find', what: 'h_weapon_rack', where: 'side', as: 'lay', label: 'Set Bertram beside Oswin on the rack', lines: ['Two swords lean together. One\'s still sporting a moustache.'] } ],
    end: [['it', 'By evening someone has peeled off the RESERVED label.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Taken Off to Shake Hands', slot: 'gloves', text: 'Steel gloves, laid on the anvil side by side. Forty years of winning, and there is not a scratch on them.' } },
    hour: 'Any hour. We\'re just hanging about, Oswin and me.', who: 'bertram_vey', after: [['it', 'Two blades tinkle as they argue over who struck first.']], book: 'Bertram finally lost a fight. He and Oswin hang side by side at the forge, just as they swore.' },

  // ================================================================================ where it burns

  // On the crust over the sea of fire stands a gravestone, and a large man is taking it back to the mason because there is a mistake on it.  Leaves: one reads the next gravestone twice.  A comedy with three letters.
  // True: the mistake is the husband.  Believed: a word is misspelt.
  { id: 'd_stone', name: 'Beloved Wife Of', by: { thing: 't_gravestone', where: 'gate', line: 'A headstone balances on the crust. It has a carrying strap.' }, at: 'molten_depths',
    offer: [['it', '"Here lies the beloved wife of Josiah Tull."'], ['amos_tull', 'Stay back! This crust won\'t bear me and Mother\'s stone together.'], ['amos_tull', 'I\'m taking it back to the mason. There\'s a terrible mistake.'], ['amos_tull', 'Lend me a hand? You\'ve a steadier step than mine.']],
    yes: 'I\'ll carry the stone.', no: 'Leave the stone here.',
    steps: [
      { do: 'carry', what: 't_gravestone', name: 'Mother', rule: 'whole', to: 'end', label: 'Get the headstone across the crust intact', lines: { up: { who: 'amos_tull', say: 'Use both arms. Mother hated being tipped.' }, hurt: { who: 'amos_tull', say: 'Mind the edge!' }, broken: { who: 'amos_tull', say: 'Her corner! I\'ll never hear the end of it!' }, out: 'On solid ground a woman\'s voice mutters, "About bloody time."' } },
      { do: 'listen', who: ['sabina_lathe', 'amos_tull'], at: 'blackwick_junction', label: 'Listen as Amos talks to the mason', lines: [['sabina_lathe', 'Josiah Tull. Spelling\'s right. What\'s the trouble?'], ['amos_tull', 'It tells us who she married. Where\'s her name?'], ['sabina_lathe', 'What shall I carve instead?'], ['amos_tull', 'Ann.'], ['sabina_lathe', 'Three letters. Tell you what, I\'ll take the husband off for free.']] } ],
    end: [['amos_tull', 'Just Ann. Look at all that room around her.'], ['amos_tull', 'She never had that much space to herself.']],
    pay: { gold: 1, xp: 1, thing: { name: 'No Charge for Taking Him Off', slot: 'weapon', text: 'Forged round Miss Lathe\'s old chisel, which had a whole husband off in one afternoon and left no mark.' } },
    hour: 'Sunday afternoons. I sit with her then.', who: 'amos_tull', after: [['amos_tull', 'Felt light enough to walk all the way back across the crust.']], book: 'Amos took his mother\'s stone back to the mason. Now it bears her own name, Ann.' },

  // A trumpeter wants to know why the enemy she plays with every night has made no mistake this evening.  Leaves: one wishes one had counted more slowly.  A love story across a river of fire, with thirty dead in it.
  // True: his wrong note always meant that they were coming; tonight it is only he who is coming, over to her, and one kills him among the rest.  Believed: a perfect tune means a quiet night.
  { id: 'd_trumpet', name: 'A Third Below', by: 'ines_vail', at: 'burning_river_wall',
    offer: ['Hear that trumpet across the river? Always a third below mine.', 'Two years playing together after dark. I\'ve never seen his face.', 'He slips in a wrong note before every attack. Warns us in time.', 'Tonight he played it perfectly. Will you watch the shore anyway?'],
    yes: 'I\'ll stand watch.', no: 'Seems he\'s learnt it.',
    steps: [
      { do: 'listen', who: ['broome_hanmer', 'ines_vail'], where: 'gate', label: 'Hear what the sergeant makes of it', lines: [['broome_hanmer', 'Tune was right. Nobody\'s coming. Let the lads sleep.'], ['ines_vail', 'He\'s packed his trumpet away. I heard the catch snap shut.'], ['broome_hanmer', 'Good. He\'s gone to bed too.'], ['ines_vail', 'Then who\'s wading across?']] },
      { do: 'kill', n: 30, label: 'Kill the attackers at the river {n}/{of}', then: [['it', 'Thirty bodies. One had nothing in his hands but a case.']] },
      { do: 'find', what: 'p_warhorn', where: 'way', as: 'take', label: 'Inspect the unarmed man\'s case', lines: ['An arm turned to stone, still holding a trumpet case above the fire.'] } ],
    end: ['He meant to come play on our side. He\'d packed everything.', ['hero', 'I counted him among the attackers.'], 'I used to count him in every night. Four beats to a bar.', 'Leave his trumpet on the bridge. The wind knows his part.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Somebody\'s Mouthpiece', slot: 'ring', text: 'Silver, from a trumpet. It is always warm, as if it had only just been put down.' } },
    hour: 'After lights out. I\'m up there anyway.', after: ['The wind comes in a little late. I wait for it.'], book: 'The trumpeter crossed the river unarmed and fell with the attackers. The wind plays his part for Ines now.' },
];
