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
    say: ['Face this way. My eyes do the listening.', 'A true note rattles this tooth here.', 'Watch the rooftops. Pigeons hate a good bell.'] },
  perpetua_duly: { name: 'Perpetua Duly', job: 'Harbour clerk, ships due', look: 'fifty, narrow, grey dress buttoned to the chin, sleeve guards, a ruler through her bun, a ledger on a strap round her neck like a tray', k: 'merchant', model: 'folk_agatha',
    say: ['Due. Overdue. There\'s no column for lost.', 'A cod tried to declare itself cargo this morning.'] },
  tamsin_kittow: { name: 'Tamsin Kittow', job: 'Eggs, off the cliff', look: 'fifty, wiry, skirts tied up between her knees, barefoot, hanging in a loop of rope over the cliff with a basket on her back; feathers in her hair', k: 'worker', model: 'folk_rowena', is: 'npc_alchemist',
    say: ['Gulls count to three. Always take four eggs.', 'Watch the rope. I\'ll watch the bloody birds.'] },
  elias_lay: { name: 'Elias Lay', job: 'Rope walker', look: 'seventy, long, bent backwards rather than forwards, hemp round his waist like a second belly; walks backwards and has a groove worn in the quay to do it in', k: 'old', model: 'folk_quill', is: 'folk_walker',
    say: ['Mind my heels. I make rope backwards.', 'Had to bury one man with the mast. Fine knot, that.'] },
  denzil_nankivell: { name: 'Denzil Nankivell', job: 'Lamp trimmer', look: 'fifty, neat, oil to the wrists, collar turned up to the ears in all weathers, head carried a little to one side', k: 'worker', model: 'folk_dain', is: 'npc_enchant',
    say: ['Clean the glass. Trim the wick. Collar up against the wind.', 'I know the rope maker by the sound of him walking away.'] },
  obadiah_blott: { name: 'Obadiah Blott', job: 'Names, done on the arm', look: 'forty, enormous soft hands, blue to the elbow, spectacles, his own name on both arms in case one is lost', k: 'merchant', model: 'folk_perrin', is: 'npc_socket',
    say: ['Tattooed a fleet on a cook\'s arse. Lost all hands when he sat.', 'For a haddock I\'ll forget who paid for that heart.'] },
  ness_pilling: { name: 'Ness Pilling', job: 'Waits', look: 'forty, broad, flour on her sleeves, a clean apron over a dirty one, always looks at the door before she looks at you', k: 'merchant', model: 'folk_marta',
    say: ['He\'ll come home any day. That\'s what I say in company.', 'I keep an eye on Kate and her three.'] },
  kate_tully: { name: 'Kate Tully', job: 'Mends nets, sells candles', look: 'forty, thin, quick, widow black gone green, a netting needle behind her ear', k: 'merchant', model: 'folk_nell',
    say: ['At least I had a grave to put flowers on.', 'Sweep after breakfast. I\'d hate to lose the shrimps.'] },
  marrin_teague: { name: 'Marrin Teague', job: 'Has her husband back', look: 'sixty, straight as a post, sleeves rolled, hands red from hot water; the only dry hearth in the lowest street', k: 'old', model: 'folk_bess',
    say: ['Yes, I\'d do it all over again.', 'He brings his own shrimps. I keep my eyes on the stove.', 'You can stop asking. Everybody can.'] },
  bridget_spar: { name: 'Bridget Spar', job: 'Shipwright', look: 'thirty-five, shoulders like a yoke, tar on her forearms, a pencil in her teeth, paint on one thumb', k: 'worker', model: 'folk_greta',
    say: ['Give me good oak and I\'ll make the sea go round you.', 'Elm splits where it pleases. Oak gives you warning.'] },
  nathan_treloar: { name: 'Nathan Treloar', job: 'Coxswain of no boat', look: 'forty-five, very large, very mild, cork jacket over a Sunday shirt, carries an oar about', k: 'guard', model: 'folk_gorm',
    say: ['Nine men on a bench. We practise rowing till our arses blister.', 'I can swim out after you. Give me a head start.'] },
  alderman_vosper: { name: 'Alderman Vosper', job: 'Treasurer of the harbour', look: 'sixty-five, round, chain of office tucked into his waistcoat so that it does not clink, a herring tail out of one pocket', k: 'royal', model: 'npc_socket',
    say: ['Good morning, seals! Such delightful, discreet creatures.', 'One barked at Father\'s funeral. Cost us a cod to finish the service.'] },
  // the coxswain afterwards: which of the two one meets depends on what became of the boat (t_launch)
  nathan_wet: { name: 'Nathan Treloar', job: 'Coxswain. Drowned', look: 'the same large mild man, wet through, cork jacket, one foot held as if there were a knot under it', k: 'guard', model: 'folk_gorm',
    say: ['Thirty-seven safe. Counted them myself before we went under.', 'Told you I could swim. Bit late getting started.'] },
  nathan_ashore: { name: 'Nathan Treloar', job: 'Coxswain of no boat', look: 'the same man, dry, who does not look at the sea', k: 'guard', model: 'folk_gorm',
    say: ['Nine dry men in a room. Nobody looks out to sea.', 'We piled on coal to drown out the shouting.'] },
  davy_dram: { name: 'Davy Dram', job: 'Came to see the sea', look: 'fifty-nine, round, sunburnt, trousers rolled, a shell in every pocket; he walked here when he was nine', k: 'old', model: 'folk_tomas',
    say: ['My sister wished me away. Best holiday I\'ve ever had.', 'Walked two years to see the sea. Been sick on every inch of it.'] },
  // ---- Ninth Bell, those who have leave. None of them is called by the name they had
  wet_pedlar: { name: 'The Pedlar', job: 'Drowned; sells what came down', look: 'fifty, good coat gone to weed, a tray of wet things on a strap, a kind, puzzled face, water running out of both cuffs', k: 'merchant', model: 'folk_ulf', is: 'npc_infernal',
    say: ['Penny for a hat. Two if you want the head inside.', 'Every tide brings me fresh stock.'] },
  wet_lady: { name: 'A Lady on the Stair', job: 'Drowned; goes to the draper', look: 'forty, dressed for a regatta, one glove, a hat with real weed among the silk, pins in her mouth', k: 'royal', model: 'folk_ysabet',
    say: ['Is that my puddle? Do excuse me.', 'Everyone\'s in such a hurry above water.'] },
  wet_gentleman: { name: 'A Gentleman in Taxes', job: 'Drowned; buys a paper', look: 'fifty, stiff collar, a portfolio held shut with string, no hat and plainly used to one', k: 'royal', model: 'folk_halric',
    say: ['Damned eel went through my books. Found three mistakes.', 'Keep an eye on the edge. And the man behind you.'] },
  wet_lad: { name: 'A Lad in Oilskins', job: 'Drowned; likes eggs', look: 'twenty, long wrists, oilskins a size too small, barefoot, always a little out of breath from the stair', k: 'worker', model: 'folk_finn',
    say: ['It\'s cold at first. You lose that after a while.', 'I wonder if Mam still sells eggs on the stair.'] },
  marrins_husband: { name: 'Marrin\'s Husband', job: 'Drowned; expected at supper', look: 'forty, though his wife is sixty; blue jersey darned by her, hair that moves as if under water, holds his spoon like a guest', k: 'worker', model: 'folk_bjorn',
    say: ['I promised I\'d come home for supper. Took the long way.', 'Marrin says I haven\'t aged a day.'] },
  // ---- people from the coast, met elsewhere
  augusta_merivale: { name: 'Miss Augusta Merivale', job: 'Passenger', look: 'ninety and upright, travelling dress of sixty years ago, one hand closed as if round a rail, everything about her combed to the left', k: 'royal', model: 'folk_agnes',
    say: ['I wake up leaning halfway out of bed.', 'The purser passes the window on the hour.'] },
  dulcie_penhale: { name: 'Dulcie Penhale', job: 'Did the teas at the Ministry', look: 'seventy, tiny, white cap and pinafore of a ministry that is under water, a telegraph key on a tea tray on her knees, wire running from it to the rail', k: 'old', model: 'folk_hilda',
    say: ['The Chancellor washed up in May. First time he\'d touched a dish.', 'Every minister worked downstairs. Terrible place for a flood.'] },
  jowan_goss: { name: 'Jowan Goss', job: 'Sailor, gone up to be dry', look: 'thirty, sunburnt, a cough, three coats, a biscuit in his cheek; never stands under anything that drips', k: 'guard', model: 'folk_hale',
    say: ['No water for me. I\'ll suck on a biscuit.', 'Tell me that\'s fog and I\'ll buy you a drink.'] },
  man_in_barrel: { name: 'The Man in the Barrel', job: 'His brother, drowned', look: 'thirty-five, head and shoulders out of a rain barrel, cap in hand, the same nose as Jowan Goss, wet knitting over one arm', k: 'guard', model: 'folk_halvard',
    say: ['Is my brother eating? Looks thin from down here.', 'A mackerel took one ear. Luckily I\'d brought a spare.'] },
  jethro_pascoe: { name: 'Jethro Pascoe', job: 'Lighthouse keeper, inland', look: 'seventy, small, very upright, oilskins and sea boots on a dry heath, a brass lamp on a pole taller than himself, a log book buttoned into his coat', k: 'old', model: 'folk_tobin',
    say: ['Put down clear skies. No sense worrying anyone about the fog.', 'Recovered most of the cow. Served her with onions.'] },
  lost_woman: { name: 'A Woman with a Trunk', job: 'Going round, for three years', look: 'fifty, pilgrim\'s hat, skirts worn off to the knee by heather, one end of a trunk in her hand and nobody at the other', k: 'old', model: 'folk_ilse',
    say: ['We\'ve worn a whole road into the heather going round and round.', 'Never dreamt you could walk right up to a star.'] },
  // ---- on the water
  hepzibah_lorn: { name: 'Hepzibah Lorn', job: 'Keeper of the light, by day', look: 'fifty-five, keeper\'s coat over a nightgown, knitting, spectacles pushed up, a butter dish without a lid', k: 'worker', model: 'folk_ottilie',
    say: ['He sorted the teeth in the dustpan by size.', 'Left a spare pillow for my night man. Just in case.'] },
  night_man: { name: 'The Night Man', job: 'Keeper of the light, by night', look: 'an oilskin with fog in it, tall, hood empty, sleeves that end in very clean wet hands', k: 'old', model: 'lost_pilgrim',
    say: ['Trim wick. Wind clock. Polish brass. Read note again.', 'She liked the brass. I\'ll do it twice.'] },
  loveday_hocking: { name: 'Loveday Hocking', job: 'Cooks for the wreckers', look: 'sixty, sacking apron, a ladle, a box of matches on a string round her neck; never sits with her back to the sea', k: 'merchant', model: 'folk_bramble',
    say: ['I cook whatever washes in. Best leave the labels on the beach.', 'My table used to sail. See the name along that edge?'] },
  isaac_breck: { name: 'Isaac Breck', job: 'Wrecker, and proud of it', look: 'seventy, bow-legged, three captains\' coats one over the other, gold in his ears, a lantern on a stick, spoons in his hatband', k: 'worker', model: 'folk_tobin',
    say: ['Fourteen wrecks with one lamp tied to a cow. Beat that!', 'Captain cursed me as he drowned. His spoons still taste of him.', 'If some bastard\'s eaten my cow I\'ll follow the gravy!'] },
  the_verger: { name: 'The Verger', job: 'Of the Coral Cathedral', look: 'old, thin, black gown standing out sideways as if in water, a pole with a collecting bag, coral on one shoulder that he has stopped brushing off', k: 'church', model: 'folk_cael',
    say: ['Hold tight to your kneeler. They float.', 'Full house on the day of the flood. Haven\'t lost a soul since.'] },
  sarah_roon: { name: 'Sarah Roon', job: 'Washes for the yard', look: 'forty, bare arms, pegs down her front like medals, squints upwards out of habit', k: 'worker', model: 'folk_zahra',
    say: ['Starch? A good splash of brine does the trick.', 'He\'d watch me hang sheets from his seat in the crane.'] },
  judith_brask: { name: 'Commander Judith Brask', job: 'Lends you the Dawnwake', look: 'fifty, cropped grey hair, long green coat, a lantern with green glass at her belt that smokes and has blacked the coat all down one side', k: 'guard', model: 'folk_brina', is: 'folk_commander',
    say: ['Bring the Dawnwake back in one piece. I know where the seams are.', 'Green for our fleet. Steer clear of the red lights.'] },
  admiral_brask: { name: 'Admiral Brask', job: 'Master of the Lightless', look: 'sixty, the same jaw as his sister, a greatcoat hung with put-out lamps, finger and thumb burnt black', k: 'knight', model: 'npc_captain',
    say: ['Give me a dark coast. At least it tells the truth.', 'One lamp lied to her. I\'ll pinch out every last flame.'] },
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
    offer: ['Face me, would you? Forty years casting bells. I read lips now.', 'My wife brought our cracked harbour bell here eight years ago.', 'They sent back the bell. Where\'s my wife?', 'Find her in the Yard. I\'ve got her umbrella.'],
    yes: 'I\'ll search the Yard.', no: 'I\'ll come back.',
    steps: [
      { do: 'follow', label: 'Trace Mrs Strake through the Yard', signs: [['v_satchel', 'Mrs Strake\'s bag. A left glove and a ticket home.'], ['v_bell_bench', 'Her notes on the casting. Six pages of complaints, both sides.'], ['v_bell_pit', 'Her right glove lies folded on the lip of the casting pit.']] },
      { do: 'letter', label: 'Check the last casting order', from: 'The order book of the Yard', hand: 'official', text: 'Harbour of Ninth Bell. One bell for recasting. First pour rejected by Mrs Strake. Too thin. Second rejected on the same grounds. Mrs Strake requested more body in the third. Supplied. Excellent tone. One bell dispatched to Ninth Bell. Cancel return fare.' } ],
    end: [['hero', 'She\'s in the bell, Jabez. They sent her home.'], 'Home? Good grief. And I\'ve been out looking for her.', 'First time in forty years she\'s beaten me home.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Her Good Umbrella', slot: 'offhand', text: 'He carried it eight years in all weathers. He never put it up, because it was hers.' } },
    hour: 'On the hour. My wife\'ll be along a bit later.', after: ['I\'ll have to put the kettle on for two.'], book: 'The foundry put Mrs Strake in the bronze. Jabez is going home to Ninth Bell to meet her.' },

  // A lady on a ship that has been going round for some time asks whoever finds her bottle to tell her about something that stands still.  Leaves: a grin, and a draught.  A comedy, by post, with a man in it who only pretended.
  // True: she is in the Maelstrom, has been there for sixty years, and is a good deal lower than she thinks. Believed: a joke, or a cruise.  And in this land it is not easy to find a thing that stands still. (The other half: t_stops.)
  { id: 't_still', name: 'Something That Stands Still', by: { thing: 'l_mana_flask', where: 'side', line: 'The mill stream is dry. A bottle bobs in the dust.' }, at: 'drownmill',
    offer: [['augusta_merivale', 'Dear finder, our ship is caught in a whirlpool.'], ['augusta_merivale', 'Sixty years going round. Even the furniture gets seasick.'], ['augusta_merivale', 'Send something that stands still. Same bottle. Yours, Augusta Merivale.']],
    yes: 'Find her a keepsake.', no: 'Cork it and let it drift.',
    steps: [
      { do: 'follow', label: 'Find her something that stands still', signs: [['v_mill_wheel', 'No water for years. The wheel spins anyway.'], ['v_mill_stones', 'So does the millstone. Try something dead.'], ['v_mill_drowned', 'Perfect. A corpse. Wait. Did the bastard just wink?']] },
      { do: 'slay', where: 'side', foe: 'mill_stoneneck', name: 'The Man Who Stood Quite Still', size: 1.2, trait: 'hides', label: 'Kill the man playing dead', rise: 'You blinked! My turn!', fall: 'Best of three?' },
      { do: 'find', what: 'v_markstone', where: 'side', as: 'break', label: 'Chip the flood mark off the stone', lines: ['The water\'s long gone. Its high mark hasn\'t budged an inch.'],
        then: [['it', 'You seal the chip in her bottle and set it down.'], ['it', 'A damp circle in the dust. It\'s on its way.']] },
      { do: 'wait', places: 2, label: 'Clear two places for a reply {n}/{of}' },
      { do: 'letter', label: 'Read Augusta\'s reply', from: 'Augusta Merivale, passenger', hand: 'neat', text: 'Dear friend, your stone arrived. When it slid off the table the whole company leaned over to catch it. The ship tipped and the purser fell out. We wave as he goes past. He\'s getting rather good at swimming in circles. The sky\'s down to the size of a dinner plate. The captain promises we\'ll soon come to a stop. Yours, A. Merivale.' } ],
    end: [['augusta_merivale', 'P.S. He\'s given me his life belt. Do you think he\'s serious?']],
    pay: { gold: 1, xp: 1, thing: { name: 'Her Other Ring', slot: 'ring', text: 'She sends it for the postage. It is worn thin on the inside, where she holds on to the rail.' } },
    who: 'augusta_merivale', hour: 'Any time. It\'s always three here.', flag: 't_merivale', after: [['augusta_merivale', 'One bottle left. I\'ll save it for landfall.']], book: 'My chip of stone reached Augusta on a ship trapped in the Maelstrom. Her captain thinks the spinning will stop soon.' },

  // A lighthouse keeper whose light was put out has set it up again on a heath, a week from the sea, and would like somebody to come in by it, for the log.  Leaves: warmth, and a wish to find him a chair, and then to find whoever put out his lamp.
  // True: people have been walking round his lamp for three years; they took it for a star, and kept their distance. Believed: one is doing an old man a kindness.  Once somebody walks straight at it, the others come after; and the last four are off the ship that struck when his light was put out.
  { id: 't_heath', name: 'One Vessel, Inward Bound', by: 'jethro_pascoe', at: 'forsaken_wilds',
    offer: ['Careful with that lamp. It\'s the last of my lighthouse.', 'They put the light out on the coast. I set up inland.', 'Three years on this heath. One cow ran aground. Lost with all hands.', 'Walk out to the standing stone. See if my light brings you back.'],
    yes: 'Aye, I\'ll sail.', no: 'We\'re miles from the sea.',
    steps: [
      { do: 'find', what: 'v_menhir_a', where: 'far', as: 'touch', wakes: 'moor_wolf:3', label: 'Reach the standing stone on the heath', lines: ['The keeper\'s light could pass for a star from here.'] },
      { do: 'lead', who: 'lost_woman', where: 'way', to: 'gate', label: 'Lead the travellers back to the lamp', lines: { up: ['You\'re walking towards that star? Can we come too?'], on: ['Folk behind us are leaving the path. They\'re following you!'], fear: ['Hey! That\'s my luggage!'], out: ['A man with a lamp. We\'ve been circling him for three years.'] } } ],
    end: ['One vessel arrived under your own steam.', 'And twenty-six passengers! Where the devil did you stow them?', 'Those four dripping on my boots sailed on the Patience.', 'She broke up the night they put out my light.', 'Right. Soup for twenty-seven.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Log of a Light Inland', slot: 'offhand', text: 'Eleven hundred nights, and under every one of them: no ships. The last page is full to the margins.' } },
    hour: 'All night if you\'ve got the oil.', flag: 't_heath_light', after: ['The dead keep asking who put out my light. I\'d like to know myself.'], book: 'Pascoe\'s inland lamp brought twenty-six travellers home. Four walked here from a shipwreck.' },

  // The tea girl of a drowned country is all that is left of its government, and wants to be sworn in, so that she can let its navy go home.  Leaves: one laughs, then sees her finger going on tapping.  A state occasion on a railway platform.
  // True: the ninety men know the hand at the key; they had her biscuits. Believed: she is nobody, and they will not obey her.  (The Iron Leviathan is found nearer home after this, still in step: it was an order, after all.)
  { id: 't_ministry', name: 'The Last of the Ministry', by: 'dulcie_penhale', at: 'iron_express',
    offer: ['Don\'t trip over that wire, dear. I\'ve an entire navy on the end.', 'When the Ministry sank, I was upstairs making tea. Only one left.', 'Ninety drowned sailors. Fifty years waiting for orders.', 'Only a minister can call them home. Will you swear me in?'],
    yes: 'I name you Minister.', no: 'I can\'t swear you in.',
    steps: [
      { do: 'order', where: 'gate', things: ['t_lectern', 'h_sacks', 'p_bellpost'], rhyme: 'Touch the book, then the salt sacks. Ring the bell for tea.', wrong: 'coal_wraith:2', label: 'Swear in Dulcie Penhale', then: ['Goodness. The last fellow had a parade and two assassinations.'] },
      { do: 'letter', where: 'gate', label: 'Wire the Leviathan', from: 'The wire', hand: 'official', text: 'Ministry to Leviathan. Return home at once. Penhale, Minister. Leviathan to Ministry. Homeward bound with all ninety men. Forgive the question, Ma\'am. Are you the Mrs Penhale who made us those lovely ginger biscuits?' },
      { do: 'stay', where: 'gate', who: 'dulcie_penhale', sec: 12, label: 'Sit beside Dulcie at the wire', lines: ['They remember the biscuits. After fifty years.', ['it', 'Her finger keeps tapping out orders against her knee.']] } ],
    end: ['That\'s the navy sorted. One last bit of business.', 'I\'ve abolished the Ministry. Damned place ruined my wrist.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Great Seal', slot: 'ring', text: 'It sealed four treaties and a war. She used to borrow it to cut out the biscuits, and that is how they knew her.' } },
    hour: 'Four o\'clock. I\'ll bring the tea.', flag: 't_leviathan_home', after: ['My hands keep reaching for the wire. Give them a cup instead.'], book: 'Minister Penhale sent the Leviathan home with ninety men. They recognised her by her ginger biscuits.' },

  // A sailor has gone up into the sky to be away from the sea, because he says that he cut the rope his brother hung on, and his brother comes up in the rain barrel to ask after his chest.  Leaves: a lump in the throat, and rain.  A ghost story in which the ghost is the kinder one.
  // True: the rope had worn through; he has told himself the other thing ever since. Believed: the dead man comes to accuse him.  The turn is that the dead man never could lie.
  { id: 't_barrel', name: 'The Rain Barrel', by: 'jowan_goss', at: 'sky_lanes',
    offer: ['I went to sea with my brother. Came home with half a rope.', 'I cut it. Now I work up here, miles above the bloody sea.', 'When it rains, he comes up in that barrel asking about my cough.', 'Tip it out before he gets here!'],
    yes: 'Let him speak first.', no: 'Tip it out yourself.',
    steps: [
      { do: 'hold', where: 'gate', what: 't_barrel', sec: 45, of: ['ap_boarder'], label: 'Defend the barrel until he surfaces', lines: [['it', 'A cap breaks the surface. Its owner doffs it.'], ['man_in_barrel', 'Hands off the barrel! I\'ve swum all this way!'], ['man_in_barrel', 'Last time I surfaced in a font. Scared the piss out of a priest.']] },
      { do: 'meet', where: 'gate', who: 'man_in_barrel', label: 'Talk to the drowned sailor', lines: ['Jowan never cut that rope. It frayed through while he slept.', 'Three years he\'s blamed himself. Won\'t even let me hear his cough.', 'Knitted him a jersey. Tell him to dry it first.'] },
      { do: 'give', where: 'gate', who: 'jowan_goss', what: 'A wet jersey', label: 'Bring the wet jersey to Jowan', lines: [['hero', 'Your brother says the rope wore through.'], 'I had a knife in my hand. He\'s lying to spare me.', 'Wait. Here\'s the rope. Frayed at both ends. He\'s right.', 'Three years! You wet bastard. You\'ve given me three sleeves.'] } ],
    end: ['Help me roll this under the gutter. I want him to see it fits.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Bung', slot: 'amulet', text: 'He pulled it out of the barrel every night for three years. He says he will not be wanting it.' } },
    hour: 'When it rains. I\'ll bring my brother.', flag: 't_full_barrel', after: ['Hear that rain? My brother\'s coming round.'], book: 'Jowan checked the rope. His brother was right. He keeps the rain barrel full for visits.' },

  // =========================================================================================== Ninth Bell
  // A woman who gathers eggs throws a penny into the sea every morning to have her boy back, and every evening somebody buys an egg with it.  Leaves: one would like to go home and look in on somebody.  A love story of two people and one coin.
  // True: it is he who buys the egg. It falls on his head. Believed: the sea is giving her her money back, that is, it refuses.  She hears him say it, and counts her eggs. She has known for four years: read what she leaves out for the gulls.
  { id: 't_penny', name: 'The Same Penny', by: 'tamsin_kittow', at: 'ninth_bell',
    offer: ['See that nick? I\'d know this penny anywhere.', 'I toss it over the cliff for my drowned boy every morning.', 'Come the ninth bell, the dead come ashore to shop.', 'One of them keeps buying eggs with my penny. Watch the basket for me?'],
    yes: 'I\'ll watch the sale.', no: 'Keep a closer eye on it.',
    steps: [
      { do: 'follow', label: 'Follow the wet footprints from the basket', signs: [['v_creel', 'Wet footprints turn back towards the basket, then down the steps.'], ['t_crate', 'A tuft of brown shell. Someone folded the salt paper back up.'], ['v_mill_pier', 'Hundreds of washed eggshells lined up where the steps meet the tide.']] },
      { do: 'listen', who: ['wet_lad', 'tamsin_kittow'], label: 'Listen as Tamsin sells the egg', lines: [['wet_lad', 'One brown egg, please. With the salt.'], ['tamsin_kittow', 'That\'ll be one penny, love.'], ['wet_lad', 'Here. Falls out of the sky each morning. Right on my head.'], ['wet_lad', 'I reckon someone up there still feeds me.']] } ],
    end: ['Don\'t say his name. We don\'t, here. I saw him.', 'Tomorrow I\'ll aim a bit to the left.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Salt, for the Gulls', slot: 'amulet', text: 'A twist of paper. She leaves one out beside the eggs every evening. Gulls do not take salt.' } },
    hour: 'At dawn, once I\'ve thrown my money away.', after: ['Still a penny. I\'d have to throw two if I put them up.'], book: 'Tamsin\'s son comes up for an egg each night. She sends him the price of it every morning.' },

  // A drowned man comes home for supper nineteen years late, cannot eat, and asks a stranger to clear his plate while his wife is looking away.  Leaves: one laughs with a full mouth, and then cannot swallow.  A comedy at table.
  // True: he never ate a turnip in his life; whoever leaves them gives her back a plate that she knows, and whoever does not has given himself away. Believed: an empty plate is the kind lie.  Two people act for each other, and the guest is the only one who eats. (Next to letter 5, which nobody mentions. It agrees with l_sure: he is there at nine, for a minute, and what came out of the sea he can eat.)
  { id: 't_supper', name: 'Somebody to Eat It', by: 'marrins_husband', at: 'ninth_bell', need: { felled: ['dawnwake'] },
    offer: ['Got a stomach? Mine\'s feeding the fish.', 'My wife kept supper hot for nineteen years. Now I\'ve one minute ashore.', 'I can eat crab. Her pie runs straight out my boots.', 'Sit beside me and eat my share while she\'s at the stove.'],
    yes: 'Pass me the fork.', no: 'I\'m full.',
    steps: [
      { do: 'stay', who: 'marrin_teague', sec: 12, label: 'Have supper with Marrin Teague', lines: ['Come sit. Nineteen years I\'ve kept his place. I\'d do it again.', ['marrins_husband', 'Lovely crust, dear.'], ['it', 'Gravy patters on the floorboards. He nudges your elbow.']] },
      { do: 'choose', title: 'Quick, she\'s at the stove', lines: [['it', 'He pushes his plate over. Pie, gravy and three slices of turnip.']], opts: [
        { name: 'Eat all of it', line: 'Leave her a spotless plate.', usual: true, steps: [{ do: 'meet', who: 'marrin_teague', label: 'Say good night at the door', lines: ['You even ate his turnips.', ['hero', 'Good pie. I got carried away.'], 'He\'d slip those to the dog. Hated them since he was little.', 'Come back tomorrow. He\'s gone to such trouble to make me happy.'] }] },
        { name: 'Leave the turnips', line: 'He slid those to the far edge of the plate.', steps: [{ do: 'meet', who: 'marrin_teague', label: 'Say good night at the door', lines: ['Oh, look. Three slices tucked under the rim.', 'He used to save those for the dog.', ['it', 'She grips the doorframe with both hands.'], 'Nineteen years since I cleared that plate. Thank you.'] }], end: ['She put her hand on my wet sleeve. Didn\'t take it off.'], book: 'I left the turnips on the plate. Marrin stood there holding it long after her husband went back to sea.' } ] } ],
    end: ['I heard her singing all the way down to the wreck.'],
    pay: { gold: 1, xp: 1, thing: { name: 'His Napkin Ring', slot: 'ring', text: 'Laid out every evening for nineteen years, and bright as new. It rusted the evening he came home.' } },
    hour: 'Give me a minute each visit. It\'ll add up.', after: ['She\'s doing dumplings tomorrow. Wear old boots.'], book: 'Marrin knew I ate her husband\'s supper. He\'s invited me back for dumplings.' },

  // The harbour clerk wants the ninth bell to be on time; it has been seventeen late since it was recast.  Leaves: relief, and it is allowed to be loud.  A farce about punctuality, for those who know what is in the bell; and it drips.
  // True: it is late because Mrs Strake was always late, and the drowned want it so: on the stroke they come up as they drowned, and late they come up with their hair done. Believed: a fault in the casting.  The names nobody may say aloud, their owners have written down themselves; and the clerk knows one of the hands.
  { id: 't_seventeen', name: 'Seventeen Late', by: 'perpetua_duly', at: 'ninth_bell', need: { done: ['t_came_home'] },
    offer: ['Twice an hour the ninth bell rings seventeen seconds late.', 'The drowned can\'t come ashore till it rings. They queue on my stairs.', 'Say one of their names aloud and up they come early. We daren\'t.', 'Ask Jabez to fix that bell. The damp\'s getting into my books.'],
    yes: 'I\'ll time the bell.', no: 'What\'s seventeen seconds?',
    steps: [
      { do: 'stay', who: 'jabez_strake', sec: 17, label: 'Wait for the ninth bell with Jabez Strake', lines: ['Bite the rail with me. You\'ll feel the bell in your teeth.', ['hero', 'Seventeen seconds late.'], 'Same as my wife on our wedding day. Had to light the candles twice.'] },
      { do: 'listen', who: ['wet_lady', 'wet_gentleman'], label: 'Listen to the drowned on the stair', lines: [['wet_lady', 'Was that our bell?'], ['wet_gentleman', 'Give Mrs Strake a moment. Even cast in bronze, she takes her time.'], ['wet_lady', 'I need those seconds. Otherwise I come up exactly as I drowned.'], ['wet_lady', 'Crab up my drawers waving both claws. My husband waved back.']], then: [['wet_lady', 'Fifty-two signed for a delay. Get eight more from the drowned at sea.']] },
      { do: 'take', what: 'a wet signature', n: 8, rate: .7, at: ['dawnwake', 'wreckers_cove'], label: 'Collect wet signatures {n}/{of}', then: [['it', 'Ink and blood on the page. One sailor signed with his whole hand.'], ['it', 'Another kept hold of the pen. First time anyone asked his opinion.']] },
      { do: 'give', who: 'perpetua_duly', at: 'ninth_bell', what: 'A petition, wet through', label: 'Bring the petition to Perpetua', lines: ['Sixty names and one finger. I can\'t read these names aloud!', ['hero', 'Read them to yourself. They want those seconds.']] } ],
    end: [['it', 'She reads in silence. Her thumb stops by a familiar signature.'], 'Eleven years I\'ve had his ship down as due.', 'Petition granted. I\'ll amend the timetable.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Petition for Lateness', slot: 'amulet', text: 'Sixty hands, all wet. Each of them has taken great trouble over the spelling.' } },
    hour: 'Half past six. I\'ll be there ten minutes early.', after: ['Nine and seventeen seconds. Punctual to the last drop.'], book: 'The drowned get seventeen seconds to tidy themselves before the bell. Perpetua found a missing sailor\'s name on their petition.' },

  // The founder's teeth are gone, and he asks a stranger how late the bell was; and it was on time.  Leaves: one's own hands feel the rope.  The end of a marriage, put off twice an hour.
  // True: whoever is down there long enough stops being late, and that was the last of her. Believed: his teeth are failing him.  He holds the bell back himself, from now on, for a count of seventeen.
  { id: 't_how_late', name: 'How Late Was It?', by: 'jabez_strake', at: 'ninth_bell', need: { done: ['t_seventeen'], felled: ['lighthouse_dead'] },
    offer: ['Put your teeth to the rail. Feel anything strange?', 'I know the sound of my wife\'s bell. This felt wrong.', 'Ask downstairs. How late did she ring?'],
    yes: 'I\'ll ask the drowned.', no: 'Ask on the stairs yourself.',
    steps: [
      { do: 'meet', who: 'wet_lady', label: 'Ask on the stair how late the bell was', lines: ['Dead on time. Look at me! Half my hair\'s still down there.', 'I used to have seventeen seconds to do my pins.'] },
      { do: 'stay', who: 'jabez_strake', sec: 17, label: 'Hold the bell rope for seventeen seconds', lines: [['hero', 'Right on time, Jabez.'], 'Those seventeen seconds were all I had left of her.', 'Grab the rope. Don\'t let go till we\'ve counted them out.', ['hero', 'Fifteen. Sixteen. Seventeen.'], 'Let her ring!'] } ],
    end: ['That\'s my girl.', 'Twice an hour. Plenty of time to sleep between bells.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'A Turn of the Ninth Rope', slot: 'ring', text: 'It is worn smooth in two places, a hand apart. He only ever held the one.' } },
    hour: 'I can do half an hour. Then I have to mind the bell.', after: ['Easy now. Six... seven...'], book: 'Jabez holds the bell rope seventeen seconds past the hour and half hour. He still feels his wife in the note.' },

  // A town has always paid its seals a barrel of herring a year, for their discretion, and is short.  Leaves: a laugh, and one counts the seals again.  A crime story without a detective.
  // True: a tax inspector was pushed off the quay, in the grandfathers' time; he comes shopping at the ninth bell, and is given the right change by the grandson. Believed: a pretty custom.  The last thing the alderman says is that next year it will be two barrels.
  { id: 't_seals', name: 'For Their Discretion', by: 'alderman_vosper', at: 'ninth_bell',
    offer: ['Keep your voice down. Seals on the slip.', 'We\'ve paid them a barrel of herring a year for seventy years.', 'Hush money. There\'s a whole page torn out where it says why.', 'We\'re six fish short. Get them from the drowned. Hurry!'],
    yes: 'I\'ll feed the witnesses.', no: 'Don\'t feed the seals.',
    steps: [
      { do: 'take', what: 'a herring', n: 6, rate: .6, at: ['dawnwake', 'wreckers_cove'], label: 'Herring from dead pockets: {n} of {of}', then: [['it', 'Something\'s breathing in his pocket. Just the herring.']] },
      { do: 'carry', what: 't_barrel', name: 'The barrel for the seals', rule: 'whole', at: 'wreckers_cove', where: 'gate', to: 'end', label: 'Deliver the barrel intact to the seals', lines: { up: ['Forty seals lift their noses together. The barrel stinks worse than they do.'], hurt: ['A fish slips through a crack!', 'The seals saw that one go!', 'They\'re counting aloud now!'], out: ['The biggest seal finishes counting and points a flipper at the tax office.'], broken: ['Half a barrel left. The biggest seal clears its throat.'] } },
      { do: 'listen', who: ['alderman_vosper', 'wet_gentleman'], at: 'ninth_bell', label: 'Eavesdrop on Vosper and the taxman', lines: [['alderman_vosper', 'Grandfather said there was a dreadful gale the day you fell in.'], ['wet_gentleman', 'Your grandfather pushed me. I\'d just asked to see his receipts.'], ['wet_gentleman', 'I must say he\'s been quite prompt with the fish.']] } ],
    end: ['Well? Did those bloody seals talk?', ['hero', 'No. Your witness did.'], 'Seventy years. We\'ve been paying the wrong bastards.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Dry Hat', slot: 'helm', text: 'It was found on the quay seventy years ago, with nobody under it. Everybody remembers how windy it was.' } },
    hour: 'Low tide, after dark. Mind if I bring the seals?', after: ['Two barrels next year. One for the gentleman in taxes.'], book: 'Vosper\'s grandfather drowned a taxman. The seals kept quiet. The taxman came back.' },

  // A rope walker made four thousand ropes for hangings and one of them badly, on purpose, and wants to know who got it.  Leaves: cold, slowly.  The confession of a man who believes he is telling something to his credit.
  // True: somebody lived by it, and lay on the deck under his brother, who had the next one. Believed: one good deed among four thousand.  He remembers the next one as well. He was pleased with it.
  { id: 't_one_bad', name: 'One Bad Rope', by: 'elias_lay', at: 'ninth_bell', need: { felled: ['wreckers_cove'] },
    offer: ['I walk backwards to twist rope. Walk with me a bit.', 'I made four thousand nooses for the Hanged Fleet.', 'Slipped in one rotten strand. One of those men should have walked away.', 'Find out whose neck I spared. They numbered every man.'],
    yes: 'I\'ll check their tags.', no: 'I don\'t want to know.',
    steps: [
      { do: 'take', what: 'a numbered tag', n: 5, rate: .6, at: 'hanged_fleet', label: 'Tags off hanged men: {n} of {of}', then: [['it', 'Five tags near the gap. Number 2,611 is missing.']] },
      { do: 'slay', foe: 'ap_bosun', name: 'The Bosun Who Is One Short', rise: 'Three thousand nine hundred and ninety-nine. Your neck will do nicely.', fall: 'Four thousand. Count me in.', trait: 'tether', where: 'far', at: 'hanged_fleet', label: 'Kill the bosun and check his list', then: [['it', 'Entry 2,611. Denzil Nankivell. Faulty rope. Released.']] },
      { do: 'meet', who: 'denzil_nankivell', at: 'ninth_bell', label: 'Find Denzil, the lamp trimmer', lines: ['I keep my collar up. The rope maker walks past me every morning.', 'My brother hung beside me. His rope held.', 'Couldn\'t he have spoiled two?'] } ],
    end: [['hero', 'Denzil lived. His brother was next in line.'], 'Number 2,612. Made that one after supper.', 'I remember showing my apprentice how well I\'d made it.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Number 2,611', slot: 'legs', text: 'The worst rope he ever laid, worn as a belt. It took him twice as long as any of the others.' } },
    hour: 'Dusk, if you don\'t mind which way I\'m facing.', after: ['Mind your step. Loose strands everywhere these days.'], book: 'Elias saved Denzil with one rotten rope. He\'s started leaving a bad strand in every coil.' },

  // A tattooist put the wrong names on two drunken friends, so one widow has a grave and the other waits; he wants the one who waits to be told.  Leaves: respect, and a wish for plum cake.  A lie that has been kept up like a garden.
  // The one who was never washed up is Tully, with Pilling on his arm: one meets him first, and he is furious.
  // True: she washed the body, saw whose it was, and gave it away, because the other had three children and the harbour pays only for a body. Believed: she does not know.  He is asked for one more name.
  { id: 't_told_apart', name: 'Told Apart', by: 'obadiah_blott', at: 'ninth_bell', need: { felled: ['hanged_fleet'] },
    offer: ['I tattoo sailors\' names so we can tell the bodies apart.', 'Pilling and Tully swapped names for a laugh. Both drowned.', 'We buried the one marked Tully. His wife took the widow\'s pay.', 'Find the other body. I think Ness Pilling\'s waiting for a buried man.'],
    yes: 'I\'ll see who\'s missing.', no: 'You ought to tell Ness.',
    steps: [
      { do: 'slay', at: 'wreckers_cove', where: 'far', foe: 'ap_boarder', name: 'Pilling, It Says on His Arm', size: 1.2, trait: 'hides', label: 'Confront the man marked Pilling', rise: 'Pilling\'s the tattoo! I\'m TULLY! Read the other bloody arm!', fall: 'Tell Kate I\'m sorry I\'m late.' },
      { do: 'find', at: 'ninth_bell', what: 't_gravestone', as: 'wash', label: 'Inspect the grave marked Tully', lines: ['Flowers on one side. A fresh slice of plum cake hidden behind the stone.'] },
      { do: 'stay', who: 'ness_pilling', sec: 12, label: 'Tell Ness who lies under Tully\'s stone', lines: ['Sit anywhere. Except there. That\'s his chair.', ['hero', 'Your husband lies in Tully\'s grave.'], 'I washed the body. I\'d know that mole anywhere.', 'Kate Tully had three little ones. No body, no widow\'s pay.', 'I said it was hers. I still take him his cake.'] } ],
    end: [['ness_pilling', 'Ink my husband\'s name up here, Blott. Kate mustn\'t see.'], 'That\'ll sting something fierce, Ness.', ['ness_pilling', 'Just spell it right this time.']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Wrong Name', slot: 'gloves', text: 'It is beautifully done, and on the wrong man. Three children have been fed on it.' } },
    who: 'ness_pilling', hour: 'Supper time. I\'m at the door anyway.', after: ['I make them show me a letter from home before I ink a name.'], book: 'Ness let them bury her husband as Tully so Kate could feed three children. She wears his real name under her sleeve.' },

  // A drowned pedlar whom the whole town treats with great kindness wants to know what he was called.  Leaves: one looks at one's own hands.  A comedy of manners with a trapdoor in it.
  // True: he sold the lifeboat, in the year when it was wanted, and there is a counting song about him; he is fond of the tune. Believed: they do not tell him because it is not done.  They do not tell him because they are decent.  (The hero has no name either. Nobody remarks on it.)
  { id: 't_nice_song', name: 'Such a Nice Song', by: 'wet_pedlar', at: 'ninth_bell', need: { felled: ['coral_cathedral'] },
    offer: ['You look new here. Would you read something for me?', 'Nobody here will say a drowned man\'s name. Very kind, I\'m sure.', 'Mine\'s written between my shoulders. Damned hard to read backwards in a spoon.', 'Come shopping with me. I\'ll show you when we get outside.'],
    yes: 'Show me the writing.', no: 'Try a different customer.',
    steps: [
      { do: 'listen', who: ['kate_tully', 'wet_pedlar'], label: 'Listen to Kate sing as he shops', lines: [['kate_tully', 'Who made half the parish grieve? Sold the lifeboat Harvest Eve?'], ['kate_tully', 'How many souls did he leave? Twenty-nine, thirty... Evening, sir.'], ['wet_pedlar', 'Please go on! I hum that tune all the way home.']] },
      { do: 'letter', label: 'Read what is on his back', from: 'Between his shoulders', hand: 'neat', text: 'Dunstan Reeve. If found, please return to Ninth Bell.' },
      { do: 'choose', title: 'Show him his name?', opts: [
        { name: 'It has washed out', line: 'He can keep humming it on his way home.', usual: true, say: ['Never mind. I can always ask tomorrow.'], flag: 't_kept_reeve' },
        { name: 'Write his name down', line: 'Show him whose name rhymes with Harvest Eve.', say: ['Oh. That does fit the tune.', 'I was hoping it rhymed with somebody else.'], flag: 't_told_reeve', end: ['How many did I leave behind? They always stop when I walk in.'], hour: 'Whatever nobody else wants. Under Reeve.', book: 'I wrote out his name. Now every time the ninth bell rings I find a wet coin in the lifeboat fund.' } ] } ],
    end: ['Well, they\'d tell me if I\'d done anything dreadful. Wouldn\'t they?'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Penny Whistle, Wet', slot: 'amulet', text: 'He has nearly worked out the tune. He asks people how it goes on, and they say that they forget.' } },
    hour: 'After the ninth bell. Just write "Pedlar".', after: ['They always leave room on the steps for me.'], book: 'I kept Reeve\'s name to myself. The drowned march up the steps humming the song about the lifeboat he sold.' },

  // =========================================================================================== on the water
  // A cook to the wreckers wants the false lamps put out for one night, because her own boy is on the ship that is due.  Leaves: quiet, as after a clock has stopped.  A ghost story from the side of the rocks.
  // True: it is the lamp she lit that wrecked him, twelve years ago; the same ship has struck every night since. Believed: he comes home tonight.  The second lamp is nailed to half the name of his ship. (Perpetua Duly still has the Constance down as due.)
  { id: 't_tonight', name: 'Only Tonight', by: 'loveday_hocking', at: 'wreckers_cove',
    offer: ['We hang false lamps to lure ships onto the reef.', 'Then we eat what washes up. Tonight my boy\'s ship comes through.', 'Put out all three lights before the Constance reaches the rocks.', 'Just tonight. Tomorrow it\'s somebody else\'s boy.'],
    yes: 'I\'ll darken the reef.', no: 'Put them out yourself.',
    steps: [
      { do: 'find', what: 'v_lantern', n: 3, as: 'close', where: 'way', label: 'Put out the false lamps: {n} of {of}', lines: ['Ship\'s rib for a lamp post. Fresh oil in the bowl.', 'The second swings from a splintered nameboard. CONST.', 'A carefully trimmed wick. Loveday\'s own matches are still warm.'] },
      { do: 'slay', foe: 'ap_stoker', name: 'The Man with the Matches', rise: 'Those wrecks feed seven mouths! Want to see the teeth?', fall: 'Fine. You feed them.', trait: 'lamp', where: 'far', label: 'Kill the wrecker with the matches' },
      { do: 'hold', who: 'loveday_hocking', sec: 40, where: 'gate', label: 'Defend Loveday as the Constance passes', lines: [['it', 'The Constance comes racing in. Every lamp aboard is burning.'], ['it', 'She sails clean over the reef. Stars shine through her hull.'], ['it', 'A young sailor waves down at his mother.']] } ],
    end: ['Twelve years I\'ve watched her break up on that reef. Every night.', 'She made it through. For once I didn\'t have to hear the screams.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Boots on the Step', slot: 'boots', text: 'In the morning they stood outside her door, side by side, and dry. He never would wear them in the house.' } },
    hour: 'All night. I\'m used to listening.', flag: 't_constance', after: ['Tomorrow\'s here. I can\'t bring myself to strike the match.'], book: 'Twelve years after she sank, the Constance sailed past the dark reef. Perpetua struck her off the list of missing ships.' },

  // The day keeper of a lightship has shared one bunk for years with a night keeper she has never met, and wants him spoken to about the butter.  Leaves: happiness, with fog in it.  A love story by notes.
  // True: it came up out of the fog to put out the lamp, found a note that said what to do, and has done it ever since, because nobody had ever asked it for anything. It also did the wreckers, all five, and nobody had asked for that. Believed: he is careless.  It does not know what butter is.
  { id: 't_butter', name: 'About the Butter', by: 'hepzibah_lorn', at: 'gullwrack_light',
    offer: ['We take turns minding the lighthouse. I\'ve never met my night man.', 'I leave him notes. He polishes the brass. He kills the wreckers.', 'But will he put the lid on the butter? Will he hell.', 'Stay up and ask him for me. Soon as I wake he\'s gone.'],
    yes: 'I\'ll take the night shift.', no: 'Cover it yourself.',
    steps: [
      { do: 'letter', where: 'way', label: 'Read the notes on the mess table', from: 'Notes on the mess table', hand: 'neat', text: 'Dear night man, trim the wick at four and wind the clock. Do cover the butter. H.L. Dear night man, thanks for taking care of those five wreckers. Next time, please do it outside. I\'ve just done the stairs. Also the butter. H.L. Dear night man, I slept through both shifts. You kept the light going. The good chair is yours. H.L.' },
      { do: 'hold', what: 'p_cresset', sec: 40, where: 'far', label: 'Defend the lamp till the night man arrives', lines: [['it', 'Wet footsteps on the stairs. A quarter to four.'], ['it', 'An empty oilskin takes the scissors off their hook.'], ['it', 'Snip. The clock strikes four.']] },
      { do: 'meet', who: 'night_man', where: 'far', label: 'Ask the night man about the butter', lines: ['Came to snuff the light. Found a note.', 'Trim the wick at four, she said. Please.', 'Usually people scream. Never had a please before.', 'Snuffed a man once. Thought he was a lamp. He\'d lit a pipe.', 'What\'s butter?'] } ],
    end: ['Well? Will he cover it?', ['hero', 'You\'ll have to show him what butter is.'], 'All these years. He\'s been too shy to ask.', 'I\'ll draw a picture on the next note.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'His Other Oilskin', slot: 'chest', text: 'It is worn through at the elbows, and nobody has ever been in it.' } },
    who: 'night_man', hour: 'Four. Just after I trim the wick.', flag: 't_night_man', after: ['He drew me his likeness. I think. It\'s a bit foggy.'], book: 'The night man learnt what butter is. Hepzibah leaves the lid off sometimes so they have a reason to write.' },

  // The congregation of a drowned cathedral went on with the collection, and there is now enough for the lifeboat that did not come for them.  Leaves: a grin that stays a little too long.  A parish comedy, at the bottom of the sea.
  // True: there was no lifeboat, somebody had just sold it (t_nice_song). Believed: a full box and an errand.  And they are still waiting for it, with their coats on. The money is used: t_launch.
  { id: 't_lifeboat', name: 'For the Lifeboat', by: { thing: 't_offering_box', where: 'way', line: 'A full collection box marked FOR THE LIFEBOAT.' }, at: 'coral_cathedral',
    offer: [['the_verger', 'We were passing the box when the sea came through the roof.'], ['the_verger', 'We kept collecting. What else could we do on Sundays?'], ['the_verger', 'There\'s enough now. Take it to Bridget Spar at Ninth Bell.'], ['the_verger', 'The congregation won\'t let go. You\'ll have to put a few down.']],
    yes: 'I\'ll take it to Bridget.', no: 'I\'m keeping out of this.',
    steps: [
      { do: 'kill', n: 12, label: 'Kill the dead blocking the aisle {n}/{of}', then: [['the_verger', 'Lovely. First time he\'s knelt in years. You had to fold him twice.']] },
      { do: 'slay', foe: 'incense_deacon', name: 'The Sidesman, Who Counts It', rise: 'Nobody leaves! We\'re a farthing short!', fall: 'Oh. Here it is. Stuck in my hand.', trait: 'choir', with: 'incense_deacon:3', where: 'way', label: 'Kill the sidesman guarding the money' },
      { do: 'carry', what: 't_offering_box', name: 'The collection', rule: 'whole', where: 'way', to: 'end', label: 'Get the box out of the cathedral intact', lines: { up: [['the_verger', 'Buttons, coppers, one glass eye. A generous man. Very short of change.']], hurt: ['A farthing hits the floor.', 'The pews empty to chase it.', 'There goes the eye!'], out: [['it', 'A hundred voices call after you. Hurry! Some of us can\'t swim!']], broken: [['it', 'Coins roll down the aisle. The whole church drops to its knees.']] } },
      { do: 'give', who: 'bridget_spar', at: 'ninth_bell', what: 'The collection', label: 'Pay Bridget Spar for the lifeboat', lines: ['Even soaked through, this\'ll buy a new lifeboat.', 'Some bastard sold our last one a week before the storm.'] } ],
    end: [['bridget_spar', 'Keel\'s down. I sent a receipt on a fishing line.'], ['bridget_spar', 'They wrote on the back. We\'ve all got our coats on.']],
    pay: { gold: 2, xp: 2, thing: { name: 'One Button Short', slot: 'chest', text: 'The waistcoat of somebody who had no farthing on him. He has held it shut ever since the collection.' } },
    who: 'the_verger', hour: 'Sunday mornings after the service.', after: [['the_verger', 'We\'ve started practising how to board in pairs.']], book: 'Bridget\'s building a lifeboat with money from the Coral Cathedral. The entire congregation is waiting in coats.' },

  // Overnight a wreck comes in, and it is the lifeboat that is still being built.  Leaves: gooseflesh, and ham.  A story that runs the wrong way.
  // True: the sea gives everything back, and has not waited until it took it. Believed: a fault that one could mend. She mends it, and it is mended in the wreck.  The choice belongs to nine people who are alive, and to thirty-seven who do not know yet that they will want fetching.
  { id: 't_launch', name: 'Not Launched Yet', by: { thing: 'p_wreck', where: 'way', line: 'A wreck washes up beside the boatyard. Fresh paint stains your thumb.' }, at: 'ninth_bell', need: { done: ['t_lifeboat'] },
    offer: [['bridget_spar', 'That\'s the lifeboat I\'m building. I\'d know my own joints anywhere.'], ['it', 'Its twin stands in the yard, half built.'], ['bridget_spar', 'The sea\'s sent back a wreck we haven\'t even launched.'], ['bridget_spar', 'She sails Wednesday. Find what broke so I can fix it in time.']],
    yes: 'I\'ll search the wreck.', no: 'Let her sail as she is.',
    steps: [
      { do: 'find', what: 'v_mill_boat', as: 'open', label: 'Look inside the wreck', lines: ['Nine oilskins on pegs. A knot\'s blown clean through the third plank.'] },
      { do: 'letter', label: 'Read the coxswain\'s log', from: 'The log of the lifeboat', hand: 'shaky', text: 'Wednesday. Maiden voyage. Saved sixteen at four, another twenty-one at six. Out again at eight. Two still calling. Water coming in through a knot in the third plank. I have my foot on it. I\'d like the record to show that. Nathan Treloar, coxswain.' },
      { do: 'give', who: 'bridget_spar', what: 'What is left of the third plank', label: 'Show Bridget the broken plank', lines: ['That knot\'s still there in the yard. Give me a moment.', 'New plank. Best oak in the shed. Look at the wreck now.', ['it', 'The plank in the wreck is sound. The rest is still in pieces.']] },
      { do: 'choose', title: 'What happens on Wednesday?', opts: [
        { name: 'Show the crew the log', line: 'Let nine sailors decide whether to die saving thirty-seven.', usual: true, say: [['nathan_treloar', 'Thirty-seven get home if nine of us go? We\'d take those odds.'], ['nathan_treloar', 'This Wednesday? Lads, we\'d best eat the ham tonight.']], flag: 't_boat_went' },
        { name: 'Burn her on the stocks', line: 'Save the nine. Nobody else can reach the people out there.', say: [['bridget_spar', 'Oak this good will burn till dawn.']], flag: 't_boat_burnt', end: [['it', 'The wreck vanishes by morning. Nine dry pairs of boots stand on the slip.']], hour: 'Any night it blows. I shall be up.', book: 'I burned the lifeboat. Nine sailors stayed ashore through a night of cries for help.' } ] } ],
    end: [['bridget_spar', 'Nathan wants bigger letters on the bow. So people in the water can read them.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Third Plank', slot: 'offhand', text: 'Good clean oak, out of a wreck. There is nothing wrong with it at all.' } },
    who: 'bridget_spar', hour: 'Any time after Wednesday. I need to finish her first.', after: [['bridget_spar', 'Still got the paint under my nail. Won\'t scrub out.']], book: 'Treloar read the log and chose to sail anyway. His crew brought thirty-seven people home before the lifeboat sank.' },

  // A washerwoman wants the old arm cut that took the crane, and her husband up in it; meanwhile she dries her sheets on it.  Leaves: one is slow to speak. Terrible.  A rescue that nobody noticed.
  // True: the crane broke, the arm caught it, and has held him up ever since in case somebody came; he sat there for six days, above the washing. Believed: it pulled him down.  The hero does not tell her about the chalk; nobody says that either.
  { id: 't_washing', name: 'A Good Arm for Drying', by: 'sarah_roon', at: 'kraken_trench',
    offer: ['Grab that sheet. I peg the washing to the kraken\'s arm.', 'It caught the crane with my husband still inside.', 'Years now. He died up there and the damned thing won\'t let go.', 'Cut him free, please. I\'d like to bury him.'],
    yes: 'I\'ll climb up and look.', no: 'I\'m staying down here.',
    steps: [
      { do: 'follow', label: 'Climb up to the crane', signs: [['p_crane', 'The crane snapped at the base. The arm caught it as it fell.'], ['v_barr_sentrybox', 'His cap hangs neatly on its hook inside the cabin.'], ['v_ink_tally', 'Six chalk marks for six days. The last stroke trails off.'], ['v_oss_line', 'From his seat you can see Sarah pinning up the sheets.']] },
      { do: 'choose', title: 'The kraken tried to save him', lines: [['it', 'The tentacle cradles him in three careful coils.']], opts: [
        { name: 'Leave him where he is', line: 'Leave him with the creature that caught him. Sarah can\'t bury him.', usual: true, flag: 't_arm_held' },
        { name: 'Cut him down', line: 'Bring him down for burial. The crane will come down too.', flag: 't_arm_cut', steps: [{ do: 'find', what: 'p_crane', as: 'cut', label: 'Cut the kraken\'s arm', lines: ['The arm sets the cabin down gently before the cut goes through.'] }], end: ['He\'s light as a pillowcase.', 'Three turns of that arm round him. Like a blanket.', 'Was it trying to keep him warm?'], hour: 'Nights. There is nowhere to hang anything now.', book: 'Sarah buried her husband. Since the tentacle let go, the yard\'s been sinking a hand a year.' } ] } ],
    end: ['You\'ve left him up there. Why?', ['hero', 'The arm caught the crane. It was saving him.'], 'All that time it was holding him safe?', 'Well then. I\'ll fetch my best sheets.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'The Cap off the Hook', slot: 'helm', text: 'He hung it up while the crane was going over. He was a tidy man, and thought that he would want it.' } },
    hour: 'Mondays before dawn, while the water heats.', after: ['Strongest arm I ever saw. Gentle with the linen, too.'], book: 'The kraken still cradles Sarah\'s husband. On laundry day it dips low enough for her to reach.' },

  // The ship has stopped going round, and the passenger would like to walk in a straight line, and to hear about something that moves.  Leaves: stillness; the good kind and the other, both.  A farewell in evening dress.
  // What goes round falls while one walks with her; the last words are said where it lies.
  // True: she let go of the rail when it no longer mattered, and that is the end of her. Believed: at last she has what she asked for.  What one has to tell her is the wheel of Drownmill, which one passed by at the time because it would not stand still.
  { id: 't_stops', name: 'It Takes About a Day', by: { thing: 'l_mana_flask', where: 'gate', line: 'Augusta Merivale\'s last bottle rests on the seabed.' }, at: 'maelstrom', need: { done: ['t_still'] },
    offer: [['augusta_merivale', 'Dear friend, the ship\'s stopped turning.'], ['augusta_merivale', 'I thought I\'d like to be still. I was quite wrong.'], ['augusta_merivale', 'Come down to the wreck. I\'d so like a walk.']],
    yes: 'I\'ll come find you.', no: 'I\'m staying out of the wreck.',
    steps: [
      { do: 'lead', who: 'augusta_merivale', where: 'gate', to: 'end', label: 'Escort Augusta away from the wreck', lines: { up: ['Could we walk straight ahead? I\'ve quite forgotten how.'], on: ['Sixty years without a straight step. I\'m feeling terribly bold.', 'The purser caught up with us. Both halves, on separate tides.'], fear: ['Do they bite through boots?'], out: ['Look back. That\'s the whole whirlpool. Doesn\'t it look tired?'] } },
      { do: 'stay', who: 'augusta_merivale', where: 'end', sec: 14, label: 'Stay and tell Augusta about the mill', lines: ['One last favour. Tell me about something that still moves.', ['hero', 'There\'s a mill wheel turning in a dry river.'], 'How lovely. I can almost hear it.', ['it', 'She pats your arm. No footprints trail behind her.']] } ],
    end: [['augusta_merivale', 'P.S. I\'ve let go of the rail. You can have your stone back.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Something That Stood Still', slot: 'amulet', text: 'A chip of river stone with part of a line on it. It has been to the bottom of the sea, and has not changed its mind.' } },
    who: 'augusta_merivale', hour: 'Mornings, please. I miss the sunlight.', after: [['it', 'The empty bottle stays exactly where you left it.']], book: 'Augusta stepped clear of the wreck at last. She gave me back my stone and walked on without holding anything.' },

  // The commander of the Lampwardens sends her brother, who puts out every lamp on the coast, the one lamp that was to blame.  Leaves: one forgives two people, and neither of them has asked.  A trial without a word spoken in it.
  // True: the wrong light his wife steered for was the lantern his sister had put in the kitchen window. She has carried it on her belt ever since. Believed: wreckers did it, and she sends him a keepsake.  He trims the wick, and it is the last thing he does: he is the guardian of the place, and the hero has just felled him.
  { id: 't_smoke', name: 'She Let It Smoke', by: 'judith_brask', at: 'the_lightless',
    offer: ['Admiral Brask is my brother. He\'s been snuffing out our coastal lamps.', 'His wife followed the wrong light home. Her ship broke up on the rocks.', 'He\'d rather blind the whole coast than lose another ship that way.', 'Take him my green lantern. Keep it burning till he sees it.'],
    yes: 'I\'ll take him the light.', no: 'I won\'t board his ship.',
    steps: [
      { do: 'carry', what: 'v_lantern', name: 'A small green lantern', rule: 'lit', to: 'end', label: 'Keep the lantern lit and defeat Brask', lines: { up: [['judith_brask', 'Leave the wick alone. He\'ll know that smoke.']], hurt: [['it', 'The flame goes out. Find a light or wait for quiet.']], out: [['it', 'The crew shield their eyes from the little green light.']] },
        then: [['it', 'The fallen admiral fumbles for his scissors.'], ['admiral_brask', 'She steered for our own kitchen window.'], ['it', 'He trims the smoking wick with his last breath.']] } ],
    end: ['Did my brother recognise the light?', ['hero', 'He knew the window. He fixed the wick.'], 'I put it there that night to guide her home.', 'He\'d always scold me for letting it smoke.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Finger and Thumb', slot: 'gloves', text: 'With these he put out every lamp on the coast but one. The burns are all on the inside.' } },
    hour: 'Dusk to dawn. I owe a lot of people that much.', flag: 't_trimmed', after: ['The flame burns steady now. I miss the smoke.'], book: 'Brask\'s wife followed Judith\'s kitchen lamp onto the rocks. The coast can light its beacons again.' },
];
