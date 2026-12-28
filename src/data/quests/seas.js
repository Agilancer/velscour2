// The Pirate Seas: twenty quests, nine of them in Ninth Bell. What they turn on: the sea has been asked to give everything back, and it is very thorough. How a quest is written down: docs/QUESTS.md. The land: docs/briefs/seas_cards.md.
// The town's rule (at the ninth bell the drowned have leave to come ashore and shop, and nobody says the name they had) is seen from the counter in t_penny, from the stair in t_seventeen, and from the other side of the counter in t_nice_song. Nobody explains it.
// CHAINS. The bell: t_came_home (the Yard, in the Vale) > t_seventeen > t_how_late; Jabez Strake three times, changed each time. The lifeboat: t_lifeboat > t_launch, and t_nice_song says who sold the last one. The bottle: t_still (Drownmill) > t_stops (the Maelstrom).
// FOR WHOEVER WRITES ON (flags): t_full_barrel: Jowan Goss, a sailor afraid of water, has been told that he never did cut his brother loose, and has looked at the rope; he sails out of Cloudharbour, with a full barrel (the Sky). t_leviathan_home: ninety men have been ordered home by wire; the operators of Blackwick Junction will have heard it go through (the Deep).
//   t_heath_light: a lighthouse stands on the Forsaken Wilds, and those who were lost come in by it (the Vale). t_told_reeve or t_kept_reeve, t_arm_held or t_arm_cut: what was chosen. t_boat_went or t_boat_burnt: the coxswain is met at the gate of Ninth Bell afterwards, wet or dry. Read here from the Sky: y_davy. t_night_man, t_constance, t_merivale, t_trimmed: done, and somebody may mention it.
// Marrin Teague belongs to letter 5 and to the long line. Here one only has supper with her: nobody says what she wrote, or that she wrote.
// Playable today: t_came_home, t_still, t_ministry, t_barrel, t_heath.

export const PEOPLE = {
  // ---- Ninth Bell, those who live there
  jabez_strake: { name: 'Jabez Strake', job: 'Bell founder, stone deaf', look: 'sixty, square, leather apron, white stubble, an ear trumpet on a string for company, front teeth worn flat from biting bells', k: 'worker', model: 'folk_ferris', is: 'npc_upgrade',
    say: ['Talk to my face. The ears are for show.', 'I feel a good bell in the second tooth from the left.', 'I have never heard one. People tell me they are loud.'] },
  perpetua_duly: { name: 'Perpetua Duly', job: 'Harbour clerk, ships due', look: 'fifty, narrow, grey dress buttoned to the chin, sleeve guards, a ruler through her bun, a ledger on a strap round her neck like a tray', k: 'merchant', model: 'folk_agatha',
    say: ['Due, not in. Due, not in. Lost is not my column.', 'There was a cod on my desk this morning. I saw nothing.'] },
  tamsin_kittow: { name: 'Tamsin Kittow', job: 'Eggs, off the cliff', look: 'fifty, wiry, skirts tied up between her knees, barefoot, hanging in a loop of rope over the cliff with a basket on her back; feathers in her hair', k: 'worker', model: 'folk_rowena',
    say: ['Gulls can count as well. They get to three.', 'The trick is not to look down. Or up.'] },
  elias_lay: { name: 'Elias Lay', job: 'Rope walker', look: 'seventy, long, bent backwards rather than forwards, hemp round his waist like a second belly; walks backwards and has a groove worn in the quay to do it in', k: 'old', model: 'folk_quill',
    say: ['It is a good way to walk. Nothing is ever in front of you.', 'Number six hundred held so well that they buried him with the mast.'] },
  denzil_nankivell: { name: 'Denzil Nankivell', job: 'Lamp trimmer', look: 'fifty, neat, oil to the wrists, collar turned up to the ears in all weathers, head carried a little to one side', k: 'worker', model: 'folk_dain', is: 'npc_alchemist',
    say: ['Oil, wick, glass. The collar is for the draught.', 'He has a pleasant voice, the rope walker. I hear it going away.'] },
  obadiah_blott: { name: 'Obadiah Blott', job: 'Names, done on the arm', look: 'forty, enormous soft hands, blue to the elbow, spectacles, his own name on both arms in case one is lost', k: 'merchant', model: 'folk_perrin', is: 'npc_enchant',
    say: ['I did the whole fleet on a cook once. When he sat, it sank.', 'I was given a haddock not to say whose name it was.'] },
  ness_pilling: { name: 'Ness Pilling', job: 'Waits', look: 'forty, broad, flour on her sleeves, a clean apron over a dirty one, always looks at the door before she looks at you', k: 'merchant', model: 'folk_marta',
    say: ['He may come any day. That is what I tell people.', 'Kate has her hands full. I look in.'] },
  kate_tully: { name: 'Kate Tully', job: 'Mends nets, sells candles', look: 'forty, thin, quick, widow black gone green, a netting needle behind her ear', k: 'merchant', model: 'folk_nell',
    say: ['I am one of the lucky ones. I had something to bury.', 'Never sweep the stair before breakfast. That is where the shrimps are.'] },
  marrin_teague: { name: 'Marrin Teague', job: 'Has her husband back', look: 'sixty, straight as a post, sleeves rolled, hands red from hot water; the only dry hearth in the lowest street', k: 'old', model: 'folk_bess',
    say: ['I do not regret it.', 'He brought his own shrimps. I did not like to ask from where.', 'Ask anybody. I have told all of them that I do not regret it.'] },
  bridget_spar: { name: 'Bridget Spar', job: 'Shipwright', look: 'thirty-five, shoulders like a yoke, tar on her forearms, a pencil in her teeth, paint on one thumb', k: 'worker', model: 'folk_greta',
    say: ['A boat is a box that has changed its mind about sinking.', 'Oak forgives. Elm remembers.'] },
  nathan_treloar: { name: 'Nathan Treloar', job: 'Coxswain of no boat', look: 'forty-five, very large, very mild, cork jacket over a Sunday shirt, carries an oar about', k: 'guard', model: 'folk_gorm',
    say: ['There are nine of us and no boat. We row the bench.', 'I can swim. It only takes longer.'] },
  alderman_vosper: { name: 'Alderman Vosper', job: 'Treasurer of the harbour', look: 'sixty-five, round, chain of office tucked into his waistcoat so that it does not clink, a herring tail out of one pocket', k: 'royal', model: 'npc_socket',
    say: ['Lovely morning. I said that for the seals.', 'One barked at my father\'s funeral. We gave it a whole cod.'] },
  // the coxswain afterwards: which of the two one meets depends on what became of the boat (t_launch)
  nathan_wet: { name: 'Nathan Treloar', job: 'Coxswain. Drowned', look: 'the same large mild man, wet through, cork jacket, one foot held as if there were a knot under it', k: 'guard', model: 'folk_gorm',
    say: ['Thirty-seven. I counted them on the way down.', 'I did say that I could swim. It only takes longer.'] },
  nathan_ashore: { name: 'Nathan Treloar', job: 'Coxswain of no boat', look: 'the same man, dry, who does not look at the sea', k: 'guard', model: 'folk_gorm',
    say: ['Nine of us. We sit with our backs to the window.', 'Somebody called for us out there, all night. We turned up the stove.'] },
  davy_dram: { name: 'Davy Dram', job: 'Came to see the sea', look: 'fifty-nine, round, sunburnt, trousers rolled, a shell in every pocket; he walked here when he was nine', k: 'old', model: 'folk_tomas',
    say: ['My sister wished me away. I have had a lovely time.', 'It took two years to walk. I have been sick on every boat.'] },
  // ---- Ninth Bell, those who have leave. None of them is called by the name they had
  wet_pedlar: { name: 'The Pedlar', job: 'Drowned; sells what came down', look: 'fifty, good coat gone to weed, a tray of wet things on a strap, a kind, puzzled face, water running out of both cuffs', k: 'merchant', model: 'folk_ulf', is: 'npc_infernal',
    say: ['A hat, a penny. With the head, twopence. I get very few returns.', 'It came down to me. Most things do.'] },
  wet_lady: { name: 'A Lady on the Stair', job: 'Drowned; goes to the draper', look: 'forty, dressed for a regatta, one glove, a hat with real weed among the silk, pins in her mouth', k: 'royal', model: 'folk_ysabet',
    say: ['Do I drip? You stop noticing.', 'Up here everybody is so quick, and so dry.'] },
  wet_gentleman: { name: 'A Gentleman in Taxes', job: 'Drowned; buys a paper', look: 'fifty, stiff collar, a portfolio held shut with string, no hat and plainly used to one', k: 'royal', model: 'folk_halric',
    say: ['There is an eel in my pocket book. It has been through the accounts.', 'Do mind the edge of the quay. It comes up behind you.'] },
  wet_lad: { name: 'A Lad in Oilskins', job: 'Drowned; likes eggs', look: 'twenty, long wrists, oilskins a size too small, barefoot, always a little out of breath from the stair', k: 'worker', model: 'folk_finn',
    say: ['It is not cold. It is not anything, after a while.', 'I had a mother. I expect I still have.'] },
  marrins_husband: { name: 'Marrin\'s Husband', job: 'Drowned; expected at supper', look: 'forty, though his wife is sixty; blue jersey darned by her, hair that moves as if under water, holds his spoon like a guest', k: 'worker', model: 'folk_bjorn',
    say: ['I said I would be back for supper. I was held up.', 'She says I have not changed. She is very good.'] },
  // ---- people from the coast, met elsewhere
  augusta_merivale: { name: 'Miss Augusta Merivale', job: 'Passenger', look: 'ninety and upright, travelling dress of sixty years ago, one hand closed as if round a rail, everything about her combed to the left', k: 'royal', model: 'folk_agnes',
    say: ['I lean. After a time I lean in my sleep.', 'We set our watches by the purser. He is a little lower every day.'] },
  dulcie_penhale: { name: 'Dulcie Penhale', job: 'Did the teas at the Ministry', look: 'seventy, tiny, white cap and pinafore of a ministry that is under water, a telegraph key on a tea tray on her knees, wire running from it to the rail', k: 'old', model: 'folk_hilda',
    say: ['The Chancellor washed up in spring. It was the only time he ever did.', 'Everybody who could give an order was on the ground floor.'] },
  jowan_goss: { name: 'Jowan Goss', job: 'Sailor, gone up to be dry', look: 'thirty, sunburnt, a cough, three coats, a biscuit in his cheek; never stands under anything that drips', k: 'guard', model: 'folk_hale',
    say: ['I do not drink. I suck a biscuit.', 'That cloud is lower than it was.'] },
  man_in_barrel: { name: 'The Man in the Barrel', job: 'His brother, drowned', look: 'thirty-five, head and shoulders out of a rain barrel, cap in hand, the same nose as Jowan Goss, wet knitting over one arm', k: 'guard', model: 'folk_halvard',
    say: ['Is he eating? He looks thin, from underneath.', 'A mackerel has had my ear. It was the bad one.'] },
  jethro_pascoe: { name: 'Jethro Pascoe', job: 'Lighthouse keeper, inland', look: 'seventy, small, very upright, oilskins and sea boots on a dry heath, a brass lamp on a pole taller than himself, a log book buttoned into his coat', k: 'old', model: 'folk_tobin',
    say: ['Fog. Visibility good. I always put good. People worry.', 'The cow ran aground in March. She had a lantern on. I used onions.'] },
  lost_woman: { name: 'A Woman with a Trunk', job: 'Going round, for three years', look: 'fifty, pilgrim\'s hat, skirts worn off to the knee by heather, one end of a trunk in her hand and nobody at the other', k: 'old', model: 'folk_ilse',
    say: ['You walk in a circle, they say. Ours has a path by now.', 'We thought it rude to go up to a star.'] },
  // ---- on the water
  hepzibah_lorn: { name: 'Hepzibah Lorn', job: 'Keeper of the light, by day', look: 'fifty-five, keeper\'s coat over a nightgown, knitting, spectacles pushed up, a butter dish without a lid', k: 'worker', model: 'folk_ottilie',
    say: ['There were teeth in the dustpan. He had put them in a row.', 'I left him my other pillow. I said it was for the draught.'] },
  night_man: { name: 'The Night Man', job: 'Keeper of the light, by night', look: 'an oilskin with fog in it, tall, hood empty, sleeves that end in very clean wet hands', k: 'old', model: 'lost_pilgrim',
    say: ['Wick. Clock. Brass. Butter.', 'I do the brass twice. She said that it was nice.'] },
  loveday_hocking: { name: 'Loveday Hocking', job: 'Cooks for the wreckers', look: 'sixty, sacking apron, a ladle, a box of matches on a string round her neck; never sits with her back to the sea', k: 'merchant', model: 'folk_bramble',
    say: ['I cook. I do not ask what it was carrying.', 'That table was a ship\'s name once. Half of it.'] },
  isaac_breck: { name: 'Isaac Breck', job: 'Wrecker, and proud of it', look: 'seventy, bow-legged, three captains\' coats one over the other, gold in his ears, a lantern on a stick, spoons in his hatband', k: 'worker', model: 'folk_tobin',
    say: ['Fourteen ships! One lantern and a cow! You try it with a cow!', 'A captain cursed me with his last breath. I eat with his spoons.', 'My cow has strayed. If some bastard has eaten her, I will know!'] },
  the_verger: { name: 'The Verger', job: 'Of the Coral Cathedral', look: 'old, thin, black gown standing out sideways as if in water, a pole with a collecting bag, coral on one shoulder that he has stopped brushing off', k: 'church', model: 'folk_cael',
    say: ['Kindly use the kneelers. They float, so do hold on.', 'We had a very full church that day. We still have.'] },
  sarah_roon: { name: 'Sarah Roon', job: 'Washes for the yard', look: 'forty, bare arms, pegs down her front like medals, squints upwards out of habit', k: 'worker', model: 'folk_zahra',
    say: ['Salt water for sheets. They come up like boards.', 'He was up there every day. He liked to watch me hang them.'] },
  judith_brask: { name: 'Commander Judith Brask', job: 'Lends you the Dawnwake', look: 'fifty, cropped grey hair, long green coat, a lantern with green glass at her belt that smokes and has blacked the coat all down one side', k: 'guard', model: 'folk_brina', is: 'npc_captain',
    say: ['She is a good ship. I should like her back.', 'Green is ours. If it is red, do not steer for it.'] },
  admiral_brask: { name: 'Admiral Brask', job: 'Master of the Lightless', look: 'sixty, the same jaw as his sister, a greatcoat hung with put-out lamps, finger and thumb burnt black', k: 'knight', model: 'npc_captain',
    say: ['A coast without lamps tells no lies.', 'One of them was wrong. I never found out which.'] },
};

export const HALTS = {
  bellfounders_yard: [{ who: 'jabez_strake', act: 'peer2', when: { not: ['t_came_home'] } }],
  forsaken_wilds: [{ who: 'jethro_pascoe', act: 'peer2' }],
  iron_express: [{ who: 'dulcie_penhale', act: 'sit' }],
  sky_lanes: [{ who: 'jowan_goss', act: 'warm' }],
  dawnwake: [{ who: 'judith_brask', act: 'point' }],                                                  // she lends the ship; what she wants of anybody she says at the bow of the other one
  wreckers_cove: [{ who: 'loveday_hocking', act: 'peer2' }, { who: 'isaac_breck', act: 'talk', when: { not: ['t_tonight'] } }],                // he is not there any more on the morning after; nobody says where he went
  ninth_bell: [{ who: 'nathan_wet', act: 'stand', when: { flag: ['t_boat_went'] } }, { who: 'nathan_ashore', act: 'sit', when: { flag: ['t_boat_burnt'] } }, { who: 'davy_dram', act: 'wave', when: { flag: ['y_davy'] } }],
  gullwrack_light: [{ who: 'hepzibah_lorn', act: 'weave2' }],
  coral_cathedral: [{ who: 'the_verger', act: 'stand' }],
  kraken_trench: [{ who: 'sarah_roon', act: 'lift' }],
  the_lightless: [{ who: 'judith_brask', act: 'peer2' }],
};

export const QUESTS = [
  // =========================================================================================== met on dry land, long before the coast
  // A deaf bell founder asks at every foundry for his wife, who took a cracked bell to be recast and did not come back with it.  Leaves: cold hands, and a smile one is ashamed of.  A love story told by an order book.
  // True: she found fault with the tone until they improved it, with her. She did go home with the bell. Believed: she is late, as ever, and has quarrelled with somebody.  He says the truth himself, in the last line, and does not hear it. (Begins the bell chain: t_seventeen.)
  { id: 't_came_home', name: 'What Came Home', by: 'jabez_strake', at: 'bellfounders_yard',
    offer: ['Speak to my face. I am deaf. It is the trade.', 'Our bell cracked. My wife took it to be recast. She is particular.', 'The bell came home. I have asked at every foundry since. Eight years.', 'She is always late. I have brought her umbrella. Would you ask in there?'],
    yes: 'I will ask after her.', no: 'Not today.',
    steps: [
      { do: 'follow', label: 'Ask after the founder\'s wife', signs: [['v_satchel', 'A lady\'s travelling bag. There is one glove in it, the left.'], ['v_bell_bench', 'Her notes: what they are doing wrong. It goes on for pages.'], ['v_bell_pit', 'The casting pit. On the edge, laid straight, the other glove.']] },
      { do: 'letter', label: 'Read the order book', from: 'The order book of the Yard', hand: 'official', text: 'For the harbour of Ninth Bell. One bell, cracked. Recast as ordered, the lady standing by. First pour: tone thin. The lady said so. Second pour: tone thin. The lady said so several times. Third pour: tone excellent. Carriage paid. Nothing to return.' } ],
    end: [['hero', 'She went home with the bell.'], 'Did she. And I was out.', 'Then she got there before me. She has never been early in her life.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Her Good Umbrella', slot: 'offhand', text: 'He carried it eight years in all weathers. He never put it up, because it was hers.' } },
    hour: 'On the hour. Mrs Strake will be along a little after.', after: ['I must get on. She will have let the stove go out.'], book: 'Jabez Strake has gone home to his wife. The ninth bell is always late there, and of excellent tone.' },

  // A lady on a ship that has been going round for some time asks whoever finds her bottle to tell her about something that stands still.  Leaves: a grin, and a draught.  A comedy, by post, with a man in it who only pretended.
  // True: she is in the Maelstrom, has been there for sixty years, and is a good deal lower than she thinks. Believed: a joke, or a cruise.  And in this land it is not easy to find a thing that stands still. (The other half: t_stops.)
  { id: 't_still', name: 'Something That Stands Still', by: { thing: 'l_mana_flask', where: 'side', line: 'A bottle with a letter. The river is dry. The bottle is not.' }, at: 'drownmill',
    offer: [['augusta_merivale', 'To whoever finds this. Good afternoon. We are going round.'], ['augusta_merivale', 'Every day is the same day, and everything slides.'], ['augusta_merivale', 'Would you send me something that stands still? A. Merivale, passenger.']],
    yes: 'Look for something still.', no: 'Put the cork back.',
    steps: [
      { do: 'follow', label: 'Find her something that stands still', signs: [['v_mill_wheel', 'The wheel. There is no river, and it turns.'], ['v_mill_stones', 'The millstone. That is going round as well.'], ['v_mill_drowned', 'A dead man, perfectly still. He is waiting until you have passed.']] },
      { do: 'slay', where: 'side', foe: 'mill_stoneneck', name: 'The Man Who Stood Quite Still', size: 1.2, trait: 'hides', label: 'Ask him if he always stands so still', rise: 'You looked away! I had been so GOOD!', fall: 'There. Now I can do it properly.' },
      { do: 'find', what: 'v_markstone', where: 'side', as: 'break', label: 'Take a chip off the stone', lines: ['A line cut in it. The river stood here. It has not moved since.'],
        then: [['it', 'You put the chip in the bottle, and lay the bottle back.'], ['it', 'When you look again there is a wet patch, and no bottle.']] },
      { do: 'wait', places: 2, label: 'Wait for the post' },
      { do: 'letter', label: 'Read what the next bottle says', from: 'Augusta Merivale, passenger', hand: 'neat', text: 'Dear friend. Your stone has come. I have put it on the table. It slides off, of course, but you can see that it does not want to. We have voted it the best thing aboard. The purser let go to applaud it. We wave when he comes round. We are a good deal lower now. The water is above the windows, and the sky is about the size of a plate. The captain says that it is bound to stop. I do look forward to that.' } ],
    end: [['augusta_merivale', 'P.S. The captain says: nearly there. He is holding my hand rather tightly.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Her Other Ring', slot: 'ring', text: 'She sends it for the postage. It is worn thin on the inside, where she holds on to the rail.' } },
    who: 'augusta_merivale', hour: 'Any time you like. It is always about three.', flag: 't_merivale', after: [['augusta_merivale', 'I have one bottle left. I am saving it.']], book: 'On a table that goes round and round lies a stone with a line on it. It does not want to.' },

  // A lighthouse keeper whose light was put out has set it up again on a heath, a week from the sea, and would like somebody to come in by it, for the log.  Leaves: warmth, and a wish to find him a chair, and then to find whoever put out his lamp.
  // True: people have been walking round his lamp for three years; they took it for a star, and kept their distance. Believed: one is doing an old man a kindness.  Once somebody walks straight at it, the others come after; and the last four are off the ship that struck when his light was put out.
  { id: 't_heath', name: 'One Vessel, Inward Bound', by: 'jethro_pascoe', at: 'forsaken_wilds',
    offer: ['Stand clear of the light, please. This is where the ships come in.', 'They put mine out, on the coast. I still had the oil.', 'Three years on this heath, and not one ship. One cow. No survivors.', 'Would you go out there, and come in by it? For the log.'],
    yes: 'I will be your ship.', no: 'There is no sea here.',
    steps: [
      { do: 'find', what: 'v_menhir_a', where: 'far', as: 'touch', wakes: 'moor_wolf:3', label: 'Go out as far as the light can be seen', lines: ['From here it is a very small light. It is the only one.'] },
      { do: 'lead', who: 'lost_woman', where: 'way', to: 'gate', label: 'Come in by the light', lines: { up: ['Are you going in? We took it for a star. We kept our distance.'], on: ['There are more behind us. They saw somebody walking straight.'], fear: ['It has hold of my trunk!'], out: ['Is this in? It is only a man with a lamp.'] } } ],
    end: ['I have you in the log. One, inward bound, on foot.', 'And twenty-six behind you, of whom nobody had informed me.', 'The last four are wet. They say that they are off the Patience.', 'She struck the night my light was put out. They have walked.', 'I shall want more chairs.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Log of a Light Inland', slot: 'offhand', text: 'Eleven hundred nights, and under every one of them: no ships. The last page is full to the margins.' } },
    hour: 'All night. I have the oil.', flag: 't_heath_light', after: ['Sixteen more before morning. The wet ones ask me who put it out.'], book: 'There is a lighthouse on the heath, a week from the sea. No ship has ever been lost there.' },

  // The tea girl of a drowned country is all that is left of its government, and wants to be sworn in, so that she can let its navy go home.  Leaves: one laughs, then sees her finger going on tapping.  A state occasion on a railway platform.
  // True: the ninety men know the hand at the key; they had her biscuits. Believed: she is nobody, and they will not obey her.  (The Iron Leviathan is found nearer home after this, still in step: it was an order, after all.)
  { id: 't_ministry', name: 'The Last of the Ministry', by: 'dulcie_penhale', at: 'iron_express',
    offer: ['Mind the wire, dear. That is my navy.', 'My country went under. I did the teas, so I was upstairs.', 'Ninety men, drowned these fifty years. While I tap, they do not know it.', 'My wrist is going. Only a minister can send them home. Swear me in?'],
    yes: 'Raise your right hand.', no: 'I am no judge.',
    steps: [
      { do: 'order', where: 'gate', things: ['t_lectern', 'h_sacks', 'p_bellpost'], rhyme: 'Hand on the book. Hand in the salt. Then ring for tea.', wrong: 'coal_wraith:2', label: 'Swear in the government', then: ['Is that all? They used to close the road for it.'] },
      { do: 'letter', where: 'gate', label: 'Send the order, and wait for the answer', from: 'The wire', hand: 'official', text: 'Ministry to Leviathan. Go home. Penhale, Minister. Leviathan to Ministry. Order received. Ninety men, all well in the circumstances. Going home. The men ask: is that the Penhale who did the biscuits.' },
      { do: 'stay', where: 'gate', who: 'dulcie_penhale', sec: 12, label: 'Sit with the government', lines: ['It was only ginger.', ['it', 'Her finger goes on tapping, on her knee. There is no key under it.']] } ],
    end: ['Well. That is the country seen to.', 'I have abolished it. It seemed tidier.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Great Seal', slot: 'ring', text: 'It sealed four treaties and a war. She used to borrow it to cut out the biscuits, and that is how they knew her.' } },
    hour: 'Four o\'clock. I can bring the tray round.', flag: 't_leviathan_home', after: ['I have nothing on this evening. I keep looking for it.'], book: 'Four hundred fathoms down, a street of iron is going home in step. Somebody has put the kettle on.' },

  // A sailor has gone up into the sky to be away from the sea, because he says that he cut the rope his brother hung on, and his brother comes up in the rain barrel to ask after his chest.  Leaves: a lump in the throat, and rain.  A ghost story in which the ghost is the kinder one.
  // True: the rope had worn through; he has told himself the other thing ever since. Believed: the dead man comes to accuse him.  The turn is that the dead man never could lie.
  { id: 't_barrel', name: 'The Rain Barrel', by: 'jowan_goss', at: 'sky_lanes',
    offer: ['Is that rain? Do not let it settle.', 'I signed on up here because there is no sea. They keep a barrel.', 'My drowned brother comes up in it, and asks after my chest.', 'One rope for two. I cut him loose. Now kick that barrel over!'],
    yes: 'Let me see who is in it.', no: 'It is only rain.',
    steps: [
      { do: 'hold', where: 'gate', what: 't_barrel', sec: 45, of: ['ap_boarder'], label: 'Keep the barrel upright', lines: [['it', 'It fills to the brim. Somebody in it takes his cap off.'], ['man_in_barrel', 'Mind the rim! It was a long way up!'], ['man_in_barrel', 'I have come up in worse. There was a font.']] },
      { do: 'meet', where: 'gate', who: 'man_in_barrel', label: 'Hear what he has come to say', lines: ['He cut nothing. The rope had worn through. He was asleep at the time.', 'He has told himself the other thing for three years. Hence the cough.', 'Give him this. It is wet. I cannot help that.'] },
      { do: 'give', where: 'gate', who: 'jowan_goss', what: 'A wet jersey', label: 'Give Jowan Goss what his brother knitted', lines: [['hero', 'He says that the rope had worn through.'], 'I had the knife in my hand! He would say that. He is lying.', 'He never could lie. Oh. He never could.', 'Three years, you wet bastard! And look at this. It has three sleeves!'] } ],
    end: ['It has rained the whole week. I have put the barrel under the gutter.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Bung', slot: 'amulet', text: 'He pulled it out of the barrel every night for three years. He says he will not be wanting it.' } },
    hour: 'When it rains. There will be two of us.', flag: 't_full_barrel', after: ['Is that rain? Let it.'], book: 'Jowan Goss keeps a full barrel under the gutter. He has looked at the end of the rope. He has not said what it looks like.' },

  // =========================================================================================== Ninth Bell
  // A woman who gathers eggs throws a penny into the sea every morning to have her boy back, and every evening somebody buys an egg with it.  Leaves: one would like to go home and look in on somebody.  A love story of two people and one coin.
  // True: it is he who buys the egg. It falls on his head. Believed: the sea is giving her her money back, that is, it refuses.  She hears him say it, and counts her eggs. She has known for four years: read what she leaves out for the gulls.
  { id: 't_penny', name: 'The Same Penny', by: 'tamsin_kittow', at: 'ninth_bell',
    offer: ['Pull me up a bit. There. Do you see this penny?', 'I cut that notch. Every morning I throw it in, for my boy.', 'And at the ninth bell somebody buys an egg with it.', 'That is the sea giving me my money back. Find out who it is.'],
    yes: 'I will find out who.', no: 'It is only a penny.',
    steps: [
      { do: 'follow', label: 'Follow the wet footprints from the basket', signs: [['v_creel', 'Wet feet, going down. Halfway they turn round, and stand, and go on.'], ['t_crate', 'Here somebody sat to eat an egg. The salt has been put back.'], ['v_mill_pier', 'The lowest step, half under water. Eggshells, washed, in rows. Hundreds.']] },
      { do: 'listen', who: ['wet_lad', 'tamsin_kittow'], label: 'Listen at the basket at the ninth bell', lines: [['wet_lad', 'A brown one, please.'], ['tamsin_kittow', 'Penny.'], ['wet_lad', 'It comes down every morning and hits me on the head.'], ['wet_lad', 'I think somebody up there means it kindly.']] } ],
    end: ['I did not see who it was. I was counting.', 'I shall throw it a little more to the left.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Salt, for the Gulls', slot: 'amulet', text: 'A twist of paper. She leaves one out beside the eggs every evening. Gulls do not take salt.' } },
    hour: 'First light. I am out throwing money away.', after: ['Brown ones are a penny. They have not gone up.'], book: 'Every morning Tamsin Kittow throws a penny into the sea, a little to the left. Every evening she earns one.' },

  // A drowned man comes home for supper nineteen years late, cannot eat, and asks a stranger to clear his plate while his wife is looking away.  Leaves: one laughs with a full mouth, and then cannot swallow.  A comedy at table.
  // True: he never ate a turnip in his life; whoever leaves them gives her back a plate that she knows, and whoever does not has given himself away. Believed: an empty plate is the kind lie.  Two people act for each other, and the guest is the only one who eats. (Next to letter 5, which nobody mentions. It agrees with l_sure: he is there at nine, for a minute, and what came out of the sea he can eat.)
  { id: 't_supper', name: 'Somebody to Eat It', by: 'marrins_husband', at: 'ninth_bell', need: { felled: ['dawnwake'] },
    offer: ['You eat, do you? The living generally do.', 'My wife kept supper hot for nineteen years. It runs out at my boots.', 'A crab stays down. Pie does not. And I get one minute, at nine.', 'Sit by me, and when she turns to the stove, eat mine.'],
    yes: 'I am hungry.', no: 'I have eaten.',
    steps: [
      { do: 'stay', who: 'marrin_teague', sec: 12, label: 'Have supper with Marrin Teague', lines: ['Sit. I do not regret it, you know. People think I must.', ['marrins_husband', 'Very good, this.'], ['it', 'Under the table there is a small splash. Nobody looks down.']] },
      { do: 'choose', title: 'She has turned to the stove', lines: [['it', 'His plate. Pie, gravy, and three slices of turnip.']], opts: [
        { name: 'Eat all of it', line: 'A clean plate. She will like that.', usual: true, steps: [{ do: 'meet', who: 'marrin_teague', label: 'Say good night at the door', lines: ['You ate the turnips.', ['hero', 'I was hungry.'], 'He cannot abide a turnip. The dog always had them.', 'Come tomorrow. He does so like to see me pleased.'] }] },
        { name: 'Leave the turnips', line: 'Something tells you that he would have.', steps: [{ do: 'meet', who: 'marrin_teague', label: 'Say good night at the door', lines: ['He has left the turnips.', 'He always left the turnips. The dog had them.', ['it', 'She holds on to the door for a moment.'], 'Nineteen years I have not seen that plate. Whoever you are, thank you.'] }], end: ['She put her hand on my sleeve. It is wet. She left it there.'], book: 'Marrin Teague cooks turnips on Sundays again. They come back on the plate, and she keeps the plate for a while.' } ] } ],
    end: ['She says my appetite has come back. She was singing.'],
    pay: { gold: 1, xp: 1, thing: { name: 'His Napkin Ring', slot: 'ring', text: 'Laid out every evening for nineteen years, and bright as new. It rusted the evening he came home.' } },
    hour: 'A minute at a time. It adds up.', after: ['It is dumplings until Sunday. I am so sorry.'], book: 'Marrin Teague says that she does not regret it. She has begun to cook without turnips.' },

  // The harbour clerk wants the ninth bell to be on time; it has been seventeen late since it was recast.  Leaves: relief, and it is allowed to be loud.  A farce about punctuality, for those who know what is in the bell; and it drips.
  // True: it is late because Mrs Strake was always late, and the drowned want it so: on the stroke they come up as they drowned, and late they come up with their hair done. Believed: a fault in the casting.  The names nobody may say aloud, their owners have written down themselves; and the clerk knows one of the hands.
  { id: 't_seventeen', name: 'Seventeen Late', by: 'perpetua_duly', at: 'ninth_bell', need: { done: ['t_came_home'] },
    offer: ['Eight bells on the stroke. The ninth is seventeen late. Every bloody time.', 'Until it rings, the drowned wait on my stair, and they leak.', 'And we never say who they are. A drowned name fetches him up.', 'I sent the founder a complaint. He framed it. Would you see to it?'],
    yes: 'I will speak to him.', no: 'Leave it late.',
    steps: [
      { do: 'stay', who: 'jabez_strake', sec: 17, label: 'Wait for the ninth bell with Jabez Strake', lines: ['I cannot hear it. I feel it in my teeth. Bite the rail.', ['hero', 'Seventeen late.'], 'She was seventeen late to the church. They had put the candles out.'] },
      { do: 'listen', who: ['wet_lady', 'wet_gentleman'], label: 'Listen on the stair to those who wait', lines: [['wet_lady', 'Is that the bell?'], ['wet_gentleman', 'Not yet. The founder\'s wife fell into the metal. She always did dawdle.'], ['wet_lady', 'Let her! If it rings on time, I come up just as I drowned.'], ['wet_lady', 'I did once. Eel in my hair, crab in my drawers. My husband waved.']], then: [['wet_lady', 'We have written a petition. The rest of us are at sea. Ask them hard.']] },
      { do: 'take', what: 'a wet signature', n: 8, rate: .7, at: ['dawnwake', 'wreckers_cove'], label: 'Signatures of the drowned: {n} of {of}', then: [['it', 'One signature goes right off the page. You may have asked too hard.'], ['it', 'One held the pen for a long time. It is years since anybody asked.']] },
      { do: 'give', who: 'perpetua_duly', at: 'ninth_bell', what: 'A petition, wet through', label: 'Hand in the petition of the drowned', lines: ['Sixty names, and a finger. I cannot read this out.', ['hero', 'They wrote them themselves. You need only look.']] } ],
    end: [['it', 'She reads with her lips shut. At one line she stays.'], 'I have had him down as due for eleven years.', 'Very well. I have ruled a column for it. Late, as usual.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Petition for Lateness', slot: 'amulet', text: 'Sixty hands, all wet. Each of them has taken great trouble over the spelling.' } },
    hour: 'From half past six. I shall be there at twenty past.', after: ['It has not once been late for being late.'], book: 'The ninth bell is late by order of the harbour. The drowned have begun to come up with their hair done.' },

  // The founder's teeth are gone, and he asks a stranger how late the bell was; and it was on time.  Leaves: one's own hands feel the rope.  The end of a marriage, put off twice an hour.
  // True: whoever is down there long enough stops being late, and that was the last of her. Believed: his teeth are failing him.  He holds the bell back himself, from now on, for a count of seventeen.
  { id: 't_how_late', name: 'How Late Was It?', by: 'jabez_strake', at: 'ninth_bell', need: { done: ['t_seventeen'], felled: ['lighthouse_dead'] },
    offer: ['You. To my face, please. The bell went just now.', 'I had my teeth on the rail, and I did not like it.', 'How late was it?'],
    yes: 'I will ask on the stair.', no: 'I was not listening.',
    steps: [
      { do: 'meet', who: 'wet_lady', label: 'Ask on the stair how late the bell was', lines: ['It rang on the stroke. I have only half my hair up.', 'It never used to hurry anybody. It had manners.'] },
      { do: 'stay', who: 'jabez_strake', sec: 17, label: 'Hold the ninth rope with Jabez Strake', lines: [['hero', 'It was on time.'], 'When the bell is on time, the last bit of her is gone.', 'Take hold here, with me. When it pulls, do not let it.', ['hero', 'Fifteen. Sixteen.'], 'Now.'] } ],
    end: ['There she is.', 'It is only twice an hour. I can sleep in between.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'A Turn of the Ninth Rope', slot: 'ring', text: 'It is worn smooth in two places, a hand apart. He only ever held the one.' } },
    hour: 'Twice an hour I am busy. Otherwise put me down.', after: ['Not now. I am counting.'], book: 'The ninth bell is seventeen late. Jabez Strake sleeps in between, with the rope round his wrist.' },

  // A town has always paid its seals a barrel of herring a year, for their discretion, and is short.  Leaves: a laugh, and one counts the seals again.  A crime story without a detective.
  // True: a tax inspector was pushed off the quay, in the grandfathers' time; he comes shopping at the ninth bell, and is given the right change by the grandson. Believed: a pretty custom.  The last thing the alderman says is that next year it will be two barrels.
  { id: 't_seals', name: 'For Their Discretion', by: 'alderman_vosper', at: 'ninth_bell',
    offer: ['Not so loud. They are on the slip, and they listen.', 'We pay the seals a barrel of herring a year to keep quiet.', 'It is in the ledger. It does not say what they saw.', 'This year we are short. Fill it up, would you, before they talk?'],
    yes: 'I will see them paid.', no: 'They are seals.',
    steps: [
      { do: 'take', what: 'a herring', n: 6, rate: .6, at: ['dawnwake', 'wreckers_cove'], label: 'Herring from dead pockets: {n} of {of}', then: [['it', 'This one was still breathing. The herring, not the man.']] },
      { do: 'carry', what: 't_barrel', name: 'The barrel for the seals', rule: 'whole', at: 'wreckers_cove', where: 'gate', to: 'end', label: 'Take the barrel out to the seals', lines: { up: ['It smells. Everything in the cove has turned its head.'], hurt: ['Something has caught that one', 'They saw that', 'They are counting out loud'], out: ['Forty seals on the last rock. They count, and look at the tax office.'], broken: ['It is half a barrel. The largest seal clears its throat.'] } },
      { do: 'listen', who: ['alderman_vosper', 'wet_gentleman'], at: 'ninth_bell', label: 'Two gentlemen meet on the stair', lines: [['alderman_vosper', 'So windy, the day you fell in. My grandfather always said so.'], ['wet_gentleman', 'I was pushed, sir. I had just asked for the receipts.'], ['wet_gentleman', 'But you have all been so very correct with my change.']] } ],
    end: ['And?', ['hero', 'They ate the herring.'], 'Not one word, in my time or my father\'s.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Dry Hat', slot: 'helm', text: 'It was found on the quay seventy years ago, with nobody under it. Everybody remembers how windy it was.' } },
    hour: 'Low tide, after dark. The seals and I.', after: ['Two barrels, from next year. The fat one winked at me, the sod.'], book: 'The seals of Ninth Bell have been paid, and have nothing to add. The tax office is still to let.' },

  // A rope walker made four thousand ropes for hangings and one of them badly, on purpose, and wants to know who got it.  Leaves: cold, slowly.  The confession of a man who believes he is telling something to his credit.
  // True: somebody lived by it, and lay on the deck under his brother, who had the next one. Believed: one good deed among four thousand.  He remembers the next one as well. He was pleased with it.
  { id: 't_one_bad', name: 'One Bad Rope', by: 'elias_lay', at: 'ninth_bell', need: { felled: ['wreckers_cove'] },
    offer: ['Good morning. I see people when they have gone by. I walk backwards.', 'I once made four thousand ropes for forty ships. Not for the sails.', 'One I made badly, on purpose. It would not have held a cat.', 'I should like to know who got it.'],
    yes: 'I will look for the rope.', no: 'Some other morning.',
    steps: [
      { do: 'take', what: 'a numbered tag', n: 5, rate: .6, at: 'hanged_fleet', label: 'Tags off hanged men: {n} of {of}', then: [['it', '2,609. 2,610. 2,612. There is no 2,611.']] },
      { do: 'slay', foe: 'ap_bosun', name: 'The Bosun Who Is One Short', rise: 'Three thousand nine hundred and ninety-nine. Stand just there.', fall: 'Four thousand.', trait: 'tether', where: 'far', at: 'hanged_fleet', label: 'Find who kept the count', then: [['it', 'On his list, against 2,611: Nankivell. Rope at fault. Let go.']] },
      { do: 'meet', who: 'denzil_nankivell', at: 'ninth_bell', label: 'Ask Denzil Nankivell, who trims the lamps', lines: ['He has wished my back good morning ever since. I wear a high collar.', 'My brother was the next one along. His held.', 'He might have made two.'] } ],
    end: [['hero', 'He lived. His brother was next to him.'], 'That would be twenty-six twelve.', 'I remember it. I was pleased with that one.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Number 2,611', slot: 'legs', text: 'The worst rope he ever laid, worn as a belt. It took him twice as long as any of the others.' } },
    hour: 'Dusk, if I may stand facing the wrong way.', after: ['Good morning. Was that you?'], book: 'Elias Lay makes all his ropes badly now. Nobody in Ninth Bell has complained, except about the washing.' },

  // A tattooist put the wrong names on two drunken friends, so one widow has a grave and the other waits; he wants the one who waits to be told.  Leaves: respect, and a wish for plum cake.  A lie that has been kept up like a garden.
  // The one who was never washed up is Tully, with Pilling on his arm: one meets him first, and he is furious.
  // True: she washed the body, saw whose it was, and gave it away, because the other had three children and the harbour pays only for a body. Believed: she does not know.  He is asked for one more name.
  { id: 't_told_apart', name: 'Told Apart', by: 'obadiah_blott', at: 'ninth_bell', need: { felled: ['hanged_fleet'] },
    offer: ['Hold still. I do names on arms. Then we know whose body it is.', 'Two drunk friends had each other\'s names done. It was a joke.', 'Both drowned. One washed up, and was buried by his arm.', 'So Ness Pilling waits for a man in the churchyard. Would you tell her?'],
    yes: 'I will tell her.', no: 'Tell her yourself.',
    steps: [
      { do: 'slay', at: 'wreckers_cove', where: 'far', foe: 'ap_boarder', name: 'Pilling, It Says on His Arm', size: 1.2, trait: 'hides', label: 'Find the one who was not washed up', rise: 'It says Pilling. I am TULLY! Nobody will read past the bloody elbow!', fall: 'Tell Kate that I was held up.' },
      { do: 'find', at: 'ninth_bell', what: 't_gravestone', as: 'wash', label: 'Find the grave with the wrong name', lines: ['Flowers in front. Behind, where nobody looks, a fresh slice of plum cake.'] },
      { do: 'stay', who: 'ness_pilling', sec: 12, label: 'Sit with Ness Pilling', lines: ['Sit down. Not there, that is his.', ['hero', 'He is in the churchyard.'], 'I know where he is. I washed him. He had a mole.', 'But Kate Tully had three small ones, and the harbour pays for a body.', 'So I said, poor Kate. And I went home and laid the table.'] } ],
    end: [['ness_pilling', 'On my arm, please. High up, where Kate will not see it.'], 'It hurts more there.', ['ness_pilling', 'Spell it right.']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Wrong Name', slot: 'gloves', text: 'It is beautifully done, and on the wrong man. Three children have been fed on it.' } },
    who: 'ness_pilling', hour: 'Supper time. I come to the door for both of them.', after: ['I ask them sober now. Nobody sober has wanted a mermaid yet.'], book: 'Ness Pilling still lays for two. Kate says that she ought to give up hoping, and brings her soup.' },

  // A drowned pedlar whom the whole town treats with great kindness wants to know what he was called.  Leaves: one looks at one's own hands.  A comedy of manners with a trapdoor in it.
  // True: he sold the lifeboat, in the year when it was wanted, and there is a counting song about him; he is fond of the tune. Believed: they do not tell him because it is not done.  They do not tell him because they are decent.  (The hero has no name either. Nobody remarks on it.)
  { id: 't_nice_song', name: 'Such a Nice Song', by: 'wet_pedlar', at: 'ninth_bell', need: { felled: ['coral_cathedral'] },
    offer: ['Good evening. I have a minute. You are not from here, are you?', 'They are so kind to me here. Nobody will tell me my name.', 'It is on my back, between the shoulders. I cannot reach.', 'Would you? I shall just finish my shopping.'],
    yes: 'Let me see.', no: 'You had better ask them.',
    steps: [
      { do: 'listen', who: ['kate_tully', 'wet_pedlar'], label: 'Go with him while he shops', lines: [['kate_tully', 'Dunstan Reeve, Dunstan Reeve, sold the lifeboat Harvest Eve.'], ['kate_tully', 'How many people did he leave? Twenty-nine, thirty. Oh. Good evening, sir.'], ['wet_pedlar', 'Do not stop for me. It is such a nice song.']] },
      { do: 'letter', label: 'Read what is on his back', from: 'Between his shoulders', hand: 'neat', text: 'Dunstan Reeve. If found, please return to Ninth Bell.' },
      { do: 'choose', title: 'He has his shirt over his arm', opts: [
        { name: 'It has washed out', line: 'He will go on asking. He will go on humming.', usual: true, say: ['Ah. Well. Somebody decent, I expect.'], flag: 't_kept_reeve' },
        { name: 'Dunstan Reeve', line: 'It is his, and he did ask.', say: ['Oh.', 'I had hoped it would be somebody else.'], flag: 't_told_reeve', end: ['How many was it, in the song? They always stop when I come in.'], hour: 'Whatever nobody else wants. Under Reeve.', book: 'The pedlar has stopped humming. After every ninth bell there is wet coin in the box for the lifeboat.' } ] } ],
    end: ['They would have told me, if it were anything bad.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Penny Whistle, Wet', slot: 'amulet', text: 'He has nearly worked out the tune. He asks people how it goes on, and they say that they forget.' } },
    hour: 'Evenings, from the ninth bell. Put me down as the pedlar.', after: ['They are a kind town. I think of it on the stair.'], book: 'The pedlar has taught the tune to all the others. They come up the stair to it, in step.' },

  // =========================================================================================== on the water
  // A cook to the wreckers wants the false lamps put out for one night, because her own boy is on the ship that is due.  Leaves: quiet, as after a clock has stopped.  A ghost story from the side of the rocks.
  // True: it is the lamp she lit that wrecked him, twelve years ago; the same ship has struck every night since. Believed: he comes home tonight.  The second lamp is nailed to half the name of his ship. (Perpetua Duly still has the Constance down as due.)
  { id: 't_tonight', name: 'Only Tonight', by: 'loveday_hocking', at: 'wreckers_cove',
    offer: ['Three lamps on that reef, to call the ships in. One is mine.', 'Put them out tonight. My boy is on the Constance.', 'Tomorrow they can burn again. Tomorrow it is somebody else\'s boy.', 'Only tonight. Will you?'],
    yes: 'I will put them out.', no: 'And tomorrow?',
    steps: [
      { do: 'find', what: 'v_lantern', n: 3, as: 'close', where: 'way', label: 'Put out the false lamps: {n} of {of}', lines: ['The first hangs from the rib of a ship.', 'The second is nailed to half a name: Const.', 'The third has been trimmed this evening. By somebody careful.'] },
      { do: 'slay', foe: 'ap_stoker', name: 'The Man with the Matches', rise: 'Seven to feed. Which of them shall I tell?', fall: 'Then you feed them.', trait: 'lamp', where: 'far', label: 'Stop him from lighting them again' },
      { do: 'hold', who: 'loveday_hocking', sec: 40, where: 'gate', label: 'Watch with her until the ship is past', lines: [['it', 'A ship comes out of the dark, very fast, with all her lamps lit.'], ['it', 'She does not strike. You can see the stars through her.'], ['it', 'A lad at the rail is waving.']] } ],
    end: ['Every night I have heard her strike.', 'Tonight I heard nothing. You cannot think how loud it was.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Boots on the Step', slot: 'boots', text: 'In the morning they stood outside her door, side by side, and dry. He never would wear them in the house.' } },
    hour: 'All night. I am used to listening.', flag: 't_constance', after: ['It is tomorrow. I have the matches in my hand.'], book: 'The Constance has come in at Ninth Bell. Perpetua Duly has ruled her off: twelve years and four hours late.' },

  // The day keeper of a lightship has shared one bunk for years with a night keeper she has never met, and wants him spoken to about the butter.  Leaves: happiness, with fog in it.  A love story by notes.
  // True: it came up out of the fog to put out the lamp, found a note that said what to do, and has done it ever since, because nobody had ever asked it for anything. It also did the wreckers, all five, and nobody had asked for that. Believed: he is careless.  It does not know what butter is.
  { id: 't_butter', name: 'About the Butter', by: 'hepzibah_lorn', at: 'gullwrack_light',
    offer: ['I keep that light by day. Somebody else keeps it by night.', 'We have never met. I leave him notes, and he does it all beautifully.', 'But he will not put the lid on the butter.', 'I am asleep when he is up. Would you have a word?'],
    yes: 'I will have a word.', no: 'Leave him a note.',
    steps: [
      { do: 'letter', where: 'way', label: 'Read the notes on the mess table', from: 'Notes on the mess table', hand: 'neat', text: 'Night man. Trim the wick at four. Wind the clock. Please put the lid on the butter. H.L. Night man. Very nicely done. The wreckers called while I slept, I see. All five. Thank you, but not on the stairs. The butter. H.L. Night man. I was ill, and you did both. I have left you the good chair. I do not mention the butter. H.L.' },
      { do: 'hold', what: 'p_cresset', sec: 40, where: 'far', label: 'Keep the lamp until the night man comes', lines: [['it', 'A quarter to four. Something comes up the stair on wet feet.'], ['it', 'There is nobody in the oilskin. It takes the scissors off the hook.'], ['it', 'It trims the wick. It is four o\'clock.']] },
      { do: 'meet', who: 'night_man', where: 'far', label: 'Have a word with the night man', lines: ['I came up to put it out.', 'There was a note. It said: trim the wick at four.', 'Nobody had asked me for anything before. People scream.', 'I put out a man once, by mistake. He had a pipe.', 'What is butter?'] } ],
    end: ['Well? Is he sorry?', ['hero', 'He asked what butter is.'], 'All this time, and he did not like to say.', 'I shall leave him a drawing.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'His Other Oilskin', slot: 'chest', text: 'It is worn through at the elbows, and nobody has ever been in it.' } },
    who: 'night_man', hour: 'Four. It said four.', flag: 't_night_man', after: ['He has drawn me one back. It is himself, I think. Mostly fog.'], book: 'There is a lid on the butter at Gullwrack Light. Now and then she leaves it off, so as to have something to write.' },

  // The congregation of a drowned cathedral went on with the collection, and there is now enough for the lifeboat that did not come for them.  Leaves: a grin that stays a little too long.  A parish comedy, at the bottom of the sea.
  // True: there was no lifeboat, somebody had just sold it (t_nice_song). Believed: a full box and an errand.  And they are still waiting for it, with their coats on. The money is used: t_launch.
  { id: 't_lifeboat', name: 'For the Lifeboat', by: { thing: 't_offering_box', where: 'way', line: 'A collecting box, for the lifeboat. It is full.' }, at: 'coral_cathedral',
    offer: [['the_verger', 'We were collecting for a lifeboat when the water came in.'], ['the_verger', 'It seemed a pity to stop.'], ['the_verger', 'It has gone round every Sunday since. It must be enough by now.'], ['the_verger', 'Would you take it up? They will stand in your way. Make them sit.']],
    yes: 'I will take the collection.', no: 'I have nothing on me.',
    steps: [
      { do: 'kill', n: 12, label: 'Ask those standing to sit: {n} of {of}', then: [['the_verger', 'That one has not sat since the flood. He had to be folded.']] },
      { do: 'slay', foe: 'incense_deacon', name: 'The Sidesman, Who Counts It', rise: 'It is a farthing short! NOBODY is to leave!', fall: 'Ah. It was in my glove.', trait: 'choir', with: 'incense_deacon:3', where: 'way', label: 'See the sidesman about the money' },
      { do: 'carry', what: 't_offering_box', name: 'The collection', rule: 'whole', where: 'way', to: 'end', label: 'Carry the box out and do not spill', lines: { up: [['the_verger', 'There are buttons in it, and one glass eye. He gave what he had.']], hurt: ['There goes a farthing', 'They have got up to look for it', 'That was the eye'], out: [['it', 'They call after you: tell them to hurry! We cannot all swim!']], broken: [['it', 'Half of it is on the floor, and the whole church is on its knees.']] } },
      { do: 'give', who: 'bridget_spar', at: 'ninth_bell', what: 'The collection', label: 'Bring the money to the shipwright', lines: ['That is money for a lifeboat. Wet money, but it is enough.', 'We had one. A man sold it the week before the storm.'] } ],
    end: [['bridget_spar', 'The keel is laid. I let them down a receipt, on a string.'], ['bridget_spar', 'It came up again. Underneath it says: we have our coats on.']],
    pay: { gold: 2, xp: 2, thing: { name: 'One Button Short', slot: 'chest', text: 'The waistcoat of somebody who had no farthing on him. He has held it shut ever since the collection.' } },
    who: 'the_verger', hour: 'Sunday mornings. We are all there.', after: [['the_verger', 'We have begun to put out the hymn books again.']], book: 'There is money for a lifeboat. At the bottom of the sea a whole church has its coat on, and is waiting for it.' },

  // Overnight a wreck comes in, and it is the lifeboat that is still being built.  Leaves: gooseflesh, and ham.  A story that runs the wrong way.
  // True: the sea gives everything back, and has not waited until it took it. Believed: a fault that one could mend. She mends it, and it is mended in the wreck.  The choice belongs to nine people who are alive, and to thirty-seven who do not know yet that they will want fetching.
  { id: 't_launch', name: 'Not Launched Yet', by: { thing: 'p_wreck', where: 'way', line: 'A wreck on the slip, in with the tide. The paint is still wet.' }, at: 'ninth_bell', need: { done: ['t_lifeboat'] },
    offer: [['bridget_spar', 'That is my joint. Nobody else cuts it like that.'], ['it', 'Behind her, on the stocks, stands the same boat. It is not finished.'], ['bridget_spar', 'The sea gives wrecks back. This one has not sunk yet.'], ['bridget_spar', 'She goes in on Wednesday. Look in that, and tell me what I did.']],
    yes: 'I will look inside.', no: 'I would rather not know.',
    steps: [
      { do: 'find', what: 'v_mill_boat', as: 'open', label: 'Look inside the wreck', lines: ['Nine oilskins on nine pegs. The third plank went, where there was a knot.'] },
      { do: 'letter', label: 'Read her log', from: 'The log of the lifeboat', hand: 'shaky', text: 'Wednesday. First day out. Out at four, brought in sixteen. Out at six, brought in twenty-one. Out at eight for the last two, we could hear them. There is a knot in the third plank. I have my foot on it. I should like that mentioned. N. Treloar, cox.' },
      { do: 'give', who: 'bridget_spar', what: 'What is left of the third plank', label: 'Show Bridget Spar what gave way', lines: ['That knot. I had my thumb on it this morning.', 'There. It is out. That is good clean oak.', ['it', 'You look back. The plank is whole now. The boat is still a wreck.']] },
      { do: 'choose', title: 'She goes in on Wednesday', opts: [
        { name: 'Show the crew the log', line: 'Nine of them, for thirty-seven. They will very likely go.', usual: true, say: [['nathan_treloar', 'Thirty-seven, against nine. That is cheap.'], ['nathan_treloar', 'This Wednesday? Then we had better eat the ham.']], flag: 't_boat_went' },
        { name: 'Burn her on the stocks', line: 'Nine will live. Nobody will fetch the others.', say: [['bridget_spar', 'It is good oak. It will burn all night.']], flag: 't_boat_burnt', end: [['it', 'In the morning the wreck has gone. It leaves nine pairs of boots, dry.']], hour: 'Any night it blows. I shall be up.', book: 'There is no lifeboat at Ninth Bell. When it blows, nine people sit with their backs to the window.' } ] } ],
    end: [['bridget_spar', 'Treloar wants the name larger. So that they can read it from the water.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Third Plank', slot: 'offhand', text: 'Good clean oak, out of a wreck. There is nothing wrong with it at all.' } },
    who: 'bridget_spar', hour: 'Not Wednesday. After that, whenever you want me.', after: [['bridget_spar', 'That paint will not come off my thumb.']], book: 'She went in on the Wednesday, and brought in thirty-seven. They had eaten the ham the night before.' },

  // A washerwoman wants the old arm cut that took the crane, and her husband up in it; meanwhile she dries her sheets on it.  Leaves: one is slow to speak. Terrible.  A rescue that nobody noticed.
  // True: the crane broke, the arm caught it, and has held him up ever since in case somebody came; he sat there for six days, above the washing. Believed: it pulled him down.  The hero does not tell her about the chalk; nobody says that either.
  { id: 't_washing', name: 'A Good Arm for Drying', by: 'sarah_roon', at: 'kraken_trench',
    offer: ['Take the other end of this sheet. It is a good arm for drying.', 'It took the big crane, and my husband up in it.', 'It has never let go. So we hang the washing on it.', 'Nobody dares to cut it. I want him down. He is owed a funeral.'],
    yes: 'I will go up to him.', no: 'Not with a sheet on it.',
    steps: [
      { do: 'follow', label: 'Climb up to the crane', signs: [['p_crane', 'The crane broke at the foot. The arm is holding it up.'], ['v_barr_sentrybox', 'His cap is on its hook. He had time to hang it up.'], ['v_ink_tally', 'Six strokes of chalk, one for a day. The last is crooked.'], ['v_oss_line', 'From his window you can see right down to the washing lines.']] },
      { do: 'choose', title: 'It caught him', lines: [['it', 'It has him wrapped up like something that might break.']], opts: [
        { name: 'Leave him where he is', line: 'She will be told no. It has held him all this time.', usual: true, flag: 't_arm_held' },
        { name: 'Cut him down', line: 'She gets her funeral. The arm gets nothing for its trouble.', flag: 't_arm_cut', steps: [{ do: 'find', what: 'p_crane', as: 'cut', label: 'Cut through the old arm', lines: ['It does not fight. It sets the cabin down first, the right way up.'] }], end: ['He hardly weighs anything.', 'He was wrapped. Three times round, and very neat.', 'Who would do that?'], hour: 'Nights. There is nowhere to hang anything now.', book: 'Sarah Roon has buried her husband. The yard has begun to sink, a hand a year, and nobody can think why.' } ] } ],
    end: ['You did not cut it.', ['hero', 'It caught him.'], 'Did it.', 'Then it ought to have the good sheets.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Cap off the Hook', slot: 'helm', text: 'He hung it up while the crane was going over. He was a tidy man, and thought that he would want it.' } },
    hour: 'Mondays, before light. I have the copper on.', after: ['It was a good arm. I always said so.'], book: 'On Mondays the arm in the Trench gets the good sheets. It has come down a yard, so that she can reach.' },

  // The ship has stopped going round, and the passenger would like to walk in a straight line, and to hear about something that moves.  Leaves: stillness; the good kind and the other, both.  A farewell in evening dress.
  // What goes round falls while one walks with her; the last words are said where it lies.
  // True: she let go of the rail when it no longer mattered, and that is the end of her. Believed: at last she has what she asked for.  What one has to tell her is the wheel of Drownmill, which one passed by at the time because it would not stand still.
  { id: 't_stops', name: 'It Takes About a Day', by: { thing: 'l_mana_flask', where: 'gate', line: 'Her last bottle. This time it is dry.' }, at: 'maelstrom', need: { done: ['t_still'] },
    offer: [['augusta_merivale', 'Dear friend. It has stopped.'], ['augusta_merivale', 'I had thought that I should be pleased.'], ['augusta_merivale', 'Do come down, if you are passing. Nothing slides any more.']],
    yes: 'I am coming down.', no: 'Let her rest.',
    steps: [
      { do: 'lead', who: 'augusta_merivale', where: 'gate', to: 'end', label: 'Walk with Miss Merivale, in a straight line', lines: { up: ['I should give you tea. But might we walk? In a straight line?'], on: ['I have not gone straight for sixty years. It feels rather forward.', 'The purser is back. Most of him. He went round so very often.'], fear: ['Do they always make such a fuss?'], out: ['So that is what was going round. It looks tired.'] } },
      { do: 'stay', who: 'augusta_merivale', where: 'end', sec: 14, label: 'Tell her of something that moves', lines: ['This is far enough. Tell me of something that moves.', ['hero', 'A mill wheel. The river is gone. It still turns.'], 'How very nice for it.', ['it', 'She pats your arm and walks on. She leaves no prints.']] } ],
    end: [['augusta_merivale', 'P.S. I have let go of the rail. Nobody needs one down here.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Something That Stood Still', slot: 'amulet', text: 'A chip of river stone with part of a line on it. It has been to the bottom of the sea, and has not changed its mind.' } },
    who: 'augusta_merivale', hour: 'Mornings, please. I have not seen one for a while.', after: [['it', 'The bottle is empty. It stands where you put it.']], book: 'Miss Merivale was last seen walking away from the wreck in a straight line. She was not holding on to anything.' },

  // The commander of the Lampwardens sends her brother, who puts out every lamp on the coast, the one lamp that was to blame.  Leaves: one forgives two people, and neither of them has asked.  A trial without a word spoken in it.
  // True: the wrong light his wife steered for was the lantern his sister had put in the kitchen window. She has carried it on her belt ever since. Believed: wreckers did it, and she sends him a keepsake.  He trims the wick, and it is the last thing he does: he is the guardian of the place, and the hero has just felled him.
  { id: 't_smoke', name: 'She Let It Smoke', by: 'judith_brask', at: 'the_lightless',
    offer: ['The man who puts out our lamps is my brother. I say it once.', 'His wife steered for the wrong lamp, and hit the rocks.', 'Since then he puts out all of them, so that none can be wrong.', 'Take him this one. Keep it lit. He will know it.'],
    yes: 'I will take him the lamp.', no: 'Not into that.',
    steps: [
      { do: 'carry', what: 'v_lantern', name: 'A small green lantern', rule: 'lit', to: 'end', label: 'Carry the lantern to Admiral Brask, lit', lines: { up: [['judith_brask', 'Do not trim it. It has always smoked like that.']], hurt: [['it', 'It gutters, and smokes, and comes up again.']], out: [['it', 'All over the ship they are shutting their eyes.']] },
        then: [['it', 'He is down, and will not get up. He feels for his scissors.'], ['admiral_brask', 'So it was our own kitchen window.'], ['it', 'He trims the wick. Then he lies back.']] } ],
    end: ['Did he say anything?', ['hero', 'He trimmed it.'], 'It was my lamp. I put it in the window to guide her home.', 'He always said I let it smoke.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Finger and Thumb', slot: 'gloves', text: 'With these he put out every lamp on the coast but one. The burns are all on the inside.' } },
    hour: 'From dusk until it is light. I owe that to a good many people.', flag: 't_trimmed', after: ['It burns quite clear now. I do not care for it.'], book: 'The lamps are lit again along the whole coast. There is a green one in a kitchen window, and nobody steers for it.' },
];
