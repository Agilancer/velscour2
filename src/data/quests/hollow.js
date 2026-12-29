// Herrington Hollow: thirty-four quests of the town one comes home to, and the twelve slips about Tuesday. Everybody in it lives in src/data/hollow.js; nobody new has moved in.
// How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md. What the town is about, in small: everybody here let somebody else do it once, and has been very busy since.
//
// For whoever writes the next books:
// · rose_glove (h_roses): the hero carries a glove for the left hand, from Rosette, "for whoever it is". It is Averil's size. Meant to be remembered in the MARCHES, at the second meeting. Rosette has not said whom she thinks of, and nobody here says it for her.
// · letters_out / letters_buried (h_shroud): were Abel Tolliver's twenty-three undelivered letters handed out, or sewn into his coat again? Wenna would want to know. abel_named (h_stone): his stone has his name on it, twelve letters by twelve hands.
// · nail_out / nail_in / nail_left (h_nails): what the hero did at the nailed-up door before knowing whose it was. Meant for chapter 11. The smith is the only one who put no nail in.
// · grief_back / grief_kept (h_grief): does Halvard know that he had a wife?
// · table_north (sand.js) is about the same well as h_well and h_line. What knocks there is never said: Nan has it in the palm of her hand, Ferris in his thumb, and it is one knock.
// Nineteen end at home, because this is home: one comes back here anyway, and there somebody is standing with the last line in their hand. The others end where one happens to be.
// Not everybody is ashamed: Nell (h_nails) has slept well since, and would sooner that the hero had not come back; she says it once in writing (h_excuse), and only whoever has seen the door can read it. Zafir (h_glass) makes a profit. Prince Rowan (h_toll) has struck one blow, on his horn. Bjorn (h_excuse) is dead in writing, and drinks.
// The smith and the axe: h_boots, h_bucket, h_exam, h_note, in that order. Captain Vane: h_excuse, h_regret, h_relief. The wake: h_wake, h_shroud, h_stone. The boot of h_boots walks on in h_toll.
export const PEOPLE = {
  // The voice in the axe on the smith's wall (AXE in hollow.js). He speaks and he signs; one never walks up to him.
  varrow: { name: 'Varrow the Rimebound', job: 'In the axe on the wall', look: 'a great two-handed axe, rime on both blades, hung on what is left of seven chains over a dry bucket; an apron over it', k: 'knight', model: 'w_glacier_axe',
    say: ['...he says good morning... even to the axe...', '...a vessel... of flesh... put that bucket down...'] },
  // The three dogs of the town, by the names of their models: so the real ones are found (Quests.body), and no second dog is put beside them.
  beast_dog_hound: { name: 'Barley', job: 'A dog, always hungry', look: 'a brown hound who belongs to whoever is chewing', k: 'beast', act: ['stand'], model: 'beast_dog_hound', say: ['Wuff! He noses your purse.', 'You smell like lunch. Barley approves.'] },
  beast_dog_terrier: { name: 'Scamp', job: 'A dog, on guard', look: 'a small rough terrier who guards one place and lets nobody near it', k: 'beast', act: ['stand'], model: 'beast_dog_terrier', say: ['Scamp plants himself squarely in your way.', 'One sharp bark. That\'s his final offer.'] },
  beast_dog_shepherd: { name: 'Shep', job: 'A dog, looking for sheep', look: 'a black and white sheepdog, two paces behind Rowena wherever she goes', k: 'beast', act: ['stand'], model: 'beast_dog_shepherd', say: ['Shep trots a circle round your boots.', 'He checks behind you for stragglers.'] },
};
export const HALTS = {};

export const QUESTS = [
  // ---- the first evening ------------------------------------------------------------------------------------------------------------------------------------

  // A woman sold a hero a pot to wear, and would like to know whether it held.  Leaves: a laugh that stops half way down.  A tale of good workmanship.
  // True: it has no holes for the eyes, she saw that when she sold it, and he is still in there, fighting pillars.  Believed: she is worried about the pot.
  { id: 'h_pot', name: 'A Good Pot', by: 'folk_marta', at: 'herrington_hollow',
    offer: ['A hero bought my best pot. Wore it straight into the Ruined Temple.', 'Nell says it\'ll crack at the first blow. I\'ve a copper says it won\'t.', 'Follow the red glaze, would you? And see how the lad\'s doing.'],
    yes: 'Find the pot and its owner', no: 'Settle your own wager',
    steps: [
      { do: 'follow', at: 'ruined_temple', label: 'Follow the red glaze ({n}/{of})', signs: [
        ['t_column_broken', 'Red clay on a column. About forehead height.'],
        ['t_weeper_statue', 'A red smear on the saint. A copper at her feet by way of apology.'],
        ['t_column_stump', 'The pillar fought back. Judging by the rubble, it lost.'] ] },
      { do: 'slay', foe: 'hymn_husk', name: 'The Hero in the Pot', title: 'Two for one', size: 1.2, trait: 'fumbles', rise: 'Show yourself, you stone bastard! I\'ll have your other corner!', fall: 'Did the pot hold?', label: 'Defeat the Hero in the Pot' } ],
    end: ['Well? Did it crack?', ['hero', 'No. You forgot the eyeholes.'], 'I knew he couldn\'t see. He paid me twice.', 'I could\'ve stopped him. I sold him a spare.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Pot', slot: 'helm', text: 'He said that he had only the one head, so she still has the other. It stands on the shelf with its face to the wall.' } },
    hour: 'First light. Nobody buys a funeral urn before breakfast.', after: ['I ask what the pot\'s for now. Costs me a few sales.'],
    book: 'Marta won her bet. The pot held up better than the man who wore it. She\'s drilling holes in the spare.' },

  // The captain wants names for a watch, and has got excuses.  Leaves: warm, and a little ashamed on behalf of the captain.  A very small roll call, and a writing lesson.
  // True: the one man who would have signed carried the boards, and cannot read, and nobody told him what they said.  Believed: nobody in this town will.
  { id: 'h_excuse', name: 'Four Blank Sheets', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['l_face'] },
    offer: ['I need volunteers for the watch. Four notices up since Monday.', 'One hour on the wall. Even a corpse could manage it.', 'Go see who signed. I\'ll settle for a thumbprint.'],
    yes: 'Check the notices', no: 'Later, Captain',
    steps: [
      { do: 'follow', label: 'Read the watch notices ({n}/{of})', signs: [
        ['h_notice_board', 'Regret I cannot serve. Died Friday. Respectfully, Bjorn.'],
        ['h_notice_board', 'A drawing of Vane without his breeches. A flattering one.'],
        ['h_notice_board', 'I\'d run at the first noise. Put my brother down. He\'s deaf to advice.'],
        ['h_notice_board', 'Give the new face my shift. I\'ve done my bit. Nell.'] ] },
      { do: 'meet', who: 'folk_ulf', label: 'Ask Ulf about the notices', lines: ['Hung all four. Waited till dark in case anybody wanted one higher.', ['hero', 'How come you didn\'t sign?'], 'Can\'t read. What\'s it say?', ['hero', 'Vane needs an hour on the wall.'], 'Oh, I\'ll do that. Can you show me how to write Ulf?'] },
      { do: 'order', where: 'side', label: 'Spell Ulf with the three shapes', things: ['h_smith_kit', 'h_gate_post', 'h_fence'], rhyme: 'Horseshoe for U. Post with a foot for L. Half a gate for F.' } ],
    end: ['Four sheets of excuses and one name. Ulf.', 'I made him carry the boards. Never thought to ask him to serve.'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'Any hour. Tell me when to stop or I\'ll stay till winter.', who: 'folk_ulf', after: ['Ulf wrote his name across three shifts. He\'s turned up for all three.'],
    book: 'Ulf can sign his name. Vane has it on the roster, his door and, as of this morning, his mule.' },

  // A priest cannot bury a man whom nobody will admit to having known.  Leaves: one wants to go home and ask somebody what they are called.  A wake, with witnesses.
  // True: he was the post for thirty years; every one of them knew him, by sight, wet, and only the dogs came when he did.  Believed: a stranger.
  { id: 'h_wake', name: 'Whose Wake Is This?', by: 'folk_agatha', at: 'herrington_hollow',
    offer: ['Four mourners and I still don\'t know who I\'m burying.', 'They all recognise his coat. Nobody will give me a name.', 'Listen to them. People talk more freely when the priest steps away.'],
    yes: 'Identify the dead man', no: 'Give them a moment',
    steps: [
      { do: 'listen', who: ['folk_cael', 'folk_maeve'], label: 'Listen to the mourners', lines: [['folk_cael', 'Thirty years on my doorstep, rain or shine. Never missed a day.'], ['folk_maeve', 'Did you ever ask him inside?'], ['folk_cael', 'I thought you did.']], then: [['it', 'In his pocket, three dog biscuits. Each wrapper bears a different name.']] },
      { do: 'give', who: 'beast_dog_hound', what: 'a dog biscuit', label: 'Offer Barley his biscuit', lines: [['it', 'Barley eats the paper too. He peers down the road behind you.']] },
      { do: 'meet', who: 'beast_dog_terrier', label: 'Offer Scamp his biscuit', lines: [['it', 'Scamp nips your hand, then sits on your left, under the missing bag.']] },
      { do: 'give', who: 'beast_dog_shepherd', what: 'a dog biscuit', label: 'Offer Shep his biscuit', lines: [['it', 'Shep carries his biscuit to the coffin. He waits there, whining.']] } ],
    end: [['hero', 'Knew all three dogs by name? Carried a bag on his left?'], 'That\'s our postman.', 'Scamp was mine. He knew my dog and I never asked his name.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers of the Post', slot: 'legs', text: 'In the left pocket are crumbs. He was never bitten in thirty years, and everybody put it down to luck.' } },
    hour: 'Between burials. Enough time for a pipe if the dead behave.', after: ['I\'ve written "The Post" for now. I want a proper name for him.'],
    book: 'We laid the postman out under a pile of letters. Three dogs came to pay their respects.' },

  // ---- after the temple --------------------------------------------------------------------------------------------------------------------------------------

  // The smith has mended left boots for the hanged, because it is always the left one that they kick off.  Leaves: a grin, and a small cold draught behind it.  An errand of mercy, with one boot too many.
  // True: the fourth boot is the hero's own, from before; he cannot lie, so he talks about something else.  Believed: he cannot count.
  { id: 'h_boots', name: 'Left Boots', by: 'npc_upgrade', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['Four left boots, hero. Mended, blessed and in one case still warm.', 'The hanged men on Gallows Road keep kicking theirs off.', 'Fit them for me. Approach from the side. The right foot still works.'],
    yes: 'Fit the dead with boots', no: 'Let them go barefoot',
    steps: [
      { do: 'find', what: 'v_barr_boots', n: 3, as: 'lay', at: 'gallows_road', where: 'way', wakes: 'hook_pallbearer:1', label: 'Fit the bare feet ({n}/{of})', lines: ['The rope stops turning. He was looking for his boot.', 'A heel catches you in the teeth. Must be how they say thanks.', 'Every foot is shod. You\'ve still got a boot.'] } ],
    end: [['hero', 'You gave me one too many.'], 'Extra equipment. Standard paladin practice.', ['hero', 'Fits me like it was made for me.'], 'Remarkable coincidence. How\'s the other foot?'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Left Boot, Blessed', slot: 'boots', text: 'Mended twice, by somebody who knew how its owner walks. He will not say whose it was. He says that the stitching is good.' } },
    hour: 'Nights with Gertrude. Not Thursdays. That\'s when I oil her.', after: ['Right boots next. No, wait. Which foot did you say was cold?'],
    book: 'The hanged have warm feet. The spare boot fits me, down to the spot where I wear through the sole.' },

  // A weaponsmith wants three axes fetched in, because his son wrapped the grips so badly.  Leaves: one would like to take something apart and look.  A letter in four lines, eleven years in the post.
  // True: they turn in the hand on purpose, so that his father will unwrap them and find what is written there.  Believed: the boy had no hands for it.
  { id: 'h_poem', name: 'Under the Leather', by: 'npc_weapons', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['Three of my axes went missing on Gallows Road. Bad grips.', 'My boy wrapped them. First swing took a customer\'s ear clean off.', 'Bring them back before the bastard hears about the other two.'],
    yes: 'Recover Garrick\'s axes', no: 'Some other time',
    steps: [
      { do: 'find', at: 'gallows_road', what: 'w_pit_axe', n: 2, as: 'take', label: 'Collect the loose axes ({n}/{of})', lines: ['Writing under the grip. Father taught me every inch of iron.', 'More writing. He never stayed to hear a word of mine.'] },
      { do: 'slay', at: 'gallows_road', foe: 'red_bailiff', name: 'A Satisfied Customer', title: 'It has a very good edge', size: 1.35, trait: 'fumbles', rise: 'Cuts like a dream! Lost three fingers and never felt a thing!', fall: 'There it goes again. Mind the grip...', label: 'Take the last axe from its wielder', then: [['it', 'You peel back the leather. So I wrap them loose, for him to mend.']] },
      { do: 'give', who: 'npc_weapons', what: 'three axes', at: 'herrington_hollow', label: 'Return all three axes to Garrick', lines: [['hero', 'Your son left you messages under the leather.'], 'There\'s another of his over my door. Never got round to fixing it.'] } ],
    end: [['it', 'Garrick cuts the grip. One last line. Maybe today he\'ll look.'], 'Twelve winters. Right over my head.', 'And every customer heard me curse that boy\'s hands.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Badly Wrapped', slot: 'weapon', text: 'It turns in the hand, so that sooner or later one has to look why.' } },
    hour: 'After closing. I\'ve a lot of reading to catch up on.', after: ['I wrote him an answer under a grip. Getting the rhyme right took all night.'],
    book: 'Garrick\'s son left a poem under four axe grips. His father\'s unwrapping every handle in the shop.' },

  // An old woman has said no to the well for forty years and would like her soup hot, once.  Leaves: a hand laid flat on something, to see.  The rule of the town, from above.
  // True: she is stone deaf, has it through the stone, and the no is her own; something large asks, and is content with an answer.  Believed: she hears it.
  { id: 'h_well', name: 'The Well Says No', by: 'folk_bramble', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['Face me, love. I need to see your lips.', 'Something down the well knocks to be let up. I tell it no.', 'Forty years I\'ve been doing it. I\'d like one hot bowl of soup.', 'Take my place. If it knocks, tell it no.'],
    yes: 'Watch the well', no: 'Finish your soup later',
    steps: [
      { do: 'stay', who: 'folk_bramble', sec: 22, knock: true, label: 'Stay by the well while Nan eats', lines: [['it', 'The water smells like pennies. A tremor runs up the stone.'], 'Barley soup. With a whole onion, bless them.', ['it', 'Nan keeps one hand flat against the rim. Three hard knocks.']], answer: [['hero', 'No. Stay down there.'], ['it', 'Water slaps the walls. Something heavy sinks out of reach.']] },
      { do: 'meet', who: 'folk_hilda', label: 'Ask the midwife about Nan', lines: ['Nan hasn\'t heard a sound since she was seven.', 'I told her a filthy joke once. She read it off my lips.'] } ],
    end: [['hero', 'How do you hear it knock?'], 'Chin up, dear. I can\'t read your lips from that angle.', 'Here. Palm flat on the stone. Feel it there?', 'That\'s how I listen. Someone has to answer.'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'Any hour you like. Bring soup if it\'s a long one.', after: ['It\'s quiet down there. Keep a hand on the stone just in case.'],
    book: 'Nan feels the knocking through the stone. The neighbours take turns bringing her hot soup now.' },

  // A tailor has cut a shroud, and the dead man is too heavy for it.  Leaves: an argument, for the rest of the evening.  The post, undelivered.
  // True: he knew bad news by its weight, and kept it, and let them go on hoping; it was love, and it was not his to give.  Believed: he was only stout.
  { id: 'h_shroud', name: 'Heavier Than He Looked', by: 'folk_perrin', at: 'herrington_hollow', need: { done: ['h_wake'], felled: ['ruined_temple'] },
    offer: ['Help me turn the postman over. His coat weighs more than he does.', 'Twenty-three letters stitched into the lining. He hid the bad news.', 'One\'s for Ottilie. Seven years she\'s waited to hear from her boy.', 'Go listen to her before we decide what to do with these.'],
    yes: 'Listen to Ottilie', no: 'Give me some time',
    steps: [
      { do: 'listen', who: ['folk_ottilie', 'folk_tomas'], label: 'Listen in on the weaver', lines: [['folk_tomas', 'Another shirt for your boy? That\'s seven.'], ['folk_ottilie', 'He\'ll need a clean one. The roads must be dreadful this year.'], ['folk_tomas', 'You\'ve let out the shoulders.'], ['folk_ottilie', 'He\'ll have grown by now.']] },
      { do: 'choose', title: 'What about the hidden letters?', lines: [['folk_perrin', 'He meant to spare them. Do I sew the letters back in?']], opts: [
        { name: 'Bury the letters', line: 'Spare the families the news. Leave them waiting.', usual: true, flag: 'letters_buried', say: [['folk_perrin', 'Fetch me the black thread. I\'ll give his shroud another inch.']], end: ['There. The seam holds. He can take their secrets with him.'], book: 'The letters went into the grave. Ottilie has started an eighth shirt.' },
        { name: 'Deliver the letters', line: 'Let the families learn what happened, however late.', flag: 'letters_out', say: [['folk_perrin', 'Save Ottilie for last. Let her finish the sleeve.']], steps: [
            { do: 'find', what: 'l_scroll', n: 3, as: 'lay', label: 'Make the last deliveries ({n}/{of})', lines: ['A man thanks you and hides his letter behind the clock.', 'One woman hurls hers back. Then she kneels to gather the pieces.', 'Ottilie ties off the last stitch before she breaks the seal.'] } ],
          end: ['The shroud fits now. Who knew paper could weigh so much?'], book: 'Ottilie\'s seven shirts hang in her stall. Everyone pays what she asks.' } ] } ],
    end: ['The letters are sewn back into the lining. He\'s ready now.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Coat, Too Heavy', slot: 'shoulders', text: 'Unpicked by one and sewn up by another. It was too heavy for years, and he always said that it was the rain.' } },
    hour: 'Evenings, while there\'s light to thread a needle.', after: ['I weigh every envelope in my palm now. Wish I could stop.'], book: 'The postman kept the bad news to himself. Ottilie is sewing another shirt.' },

  // ---- after the Gallows Road -------------------------------------------------------------------------------------------------------------------------------

  // The last of the drowned choir wants to see where they left their shoes.  Leaves: cold, all the way through.  A sum that does not come out.
  // True: she sent old Hepsy from the bakery in her place, so that nobody should see a gap.  Believed: she was ill in bed, and thirty-nine went in.
  { id: 'h_forty', name: 'Forty', by: 'npc_chorus', at: 'herrington_hollow', need: { felled: ['gallows_road'] },
    offer: ['Forty of us in the choir. Thirty-nine walked into the mill water.', 'They left their shoes on the weir. I\'ve never been to look.', 'Walk with me? I need someone to count them.'],
    yes: 'Walk with Sister Halla', no: 'Not yet, Sister',
    steps: [
      { do: 'lead', who: 'npc_chorus', at: 'drownmill', where: 'gate', to: 'end', label: 'Escort Halla to the weir', lines: { up: 'They warned me about the mud on this path.', on: ['I heard them singing all the way from my bed.', 'I had a cold. A hot brick at my feet. I remember the warmth.'], fear: 'I could sing. Would that help?', out: 'All in rows, like Sunday. Will you count for me?' } },
      { do: 'find', what: 'v_altar_shoes', n: 4, as: 'touch', at: 'drownmill', where: 'end', label: 'Count the rows of shoes ({n}/{of})', lines: ['Ten pairs pointing towards the water.', 'Another ten. One pair tied with string.', 'Ten more, growing little gardens of moss.', 'Ten in the last row. One pair dusted white with flour.'] },
      { do: 'stay', who: 'npc_chorus', at: 'drownmill', where: 'end', sec: 16, label: 'Tell Halla about the extra pair', lines: [['hero', 'Forty pairs.'], 'Count again. I stayed home sick.', ['hero', 'Who wore flour on their shoes?'], 'Hepsy from the bakery. She couldn\'t carry a tune in a bucket.'] } ],
    end: ['I asked her to stand in for me. Just move your lips, I said.'],
    pay: { gold: 2, xp: 2 }, hour: 'Rainy days. I never seem to catch cold any more.', after: ['Hear that rest at the end? That\'s Hepsy\'s part.'],
    book: 'Hepsy took Halla\'s place in the choir. Now Halla leaves a measure of silence at the end of every hymn.' },

  // The alchemist wants her empties back.  Leaves: one never throws a bottle away again.  A comedy about who pays, literally.
  // True: the red comes out of the people of the town, on Mondays, by turns, with a biscuit after.  Believed: it is about the glass.
  { id: 'h_red', name: 'Red for Blood', by: 'npc_alchemist', at: 'herrington_hollow', need: { felled: ['gallows_road'] },
    offer: ['Four empty flasks in Crowfield. I\'d like them back, dear.', 'Heroes drain the red stuff and toss the glass over a shoulder.', 'Ignore the scratches underneath. Just keeping track of the ingredients.'],
    yes: 'Collect the empty flasks', no: 'Not today, Mother',
    steps: [
      { do: 'find', what: 'l_life_flask', n: 4, as: 'take', at: 'crowfield', where: 'way', label: 'Recover Wren\'s flasks ({n}/{of})', lines: ['BESS. Mostly rye.', 'ULF. Use the big bottle.', 'ELOWEN R. Third donation this week.', 'TOBIN. Keep well away from open flames.'] },
      { do: 'stay', who: 'npc_alchemist', sec: 15, at: 'herrington_hollow', label: 'Return the flasks to Wren', lines: ['What did you think put the red in a healing draught?', ['folk_ulf', 'Same arm as last time, Mother?'], 'Other arm, Ulf. And sit down before you fall down.', ['it', 'The queue stretches out the door. You roll up a sleeve.']] } ],
    end: ['You\'ve given enough, love. Have a biscuit.'],
    pay: { gold: 1, xp: 1 }, hour: 'Once the last donor is back on their feet.', after: ['Return the glass, dear. Someone had to fill that.'],
    book: 'The Hollow gives blood for my healing draughts. I\'ll bring the bottles back.' },

  // Two coppers lie on the toll plank, very cold, and nobody has come in.  Leaves: one laughs, and then counts it out again.  A ghost who only wants to be in the right.
  // True: she had him hanged for two coppers in her first year; now he has two, from his eyes, and a boot to come in, and he brings back the rope.  Believed: a joke of the children.
  { id: 'h_toll', name: 'Two Coppers', by: { thing: 'l_gold_pile', line: 'Two coins on the toll plank. The cold sticks one to your finger.' }, at: 'herrington_hollow', need: { done: ['h_boots'], felled: ['gallows_road'] },
    offer: [['folk_brina', 'Hands off. I\'m trying to work this out.'], ['folk_brina', 'Two coppers to enter. Nobody\'s paid since the war.'], ['folk_brina', 'The money turned up this morning. I never opened the gate.']],
    yes: 'Find out who paid', no: 'Leave the coins',
    steps: [
      { do: 'listen', who: ['folk_gorm', 'folk_rowan'], label: 'Listen to the gate witnesses', lines: [['folk_gorm', 'Counted one extra coming in. Stood still till I finished.'], ['folk_rowan', 'I saw him first! Struck a mighty blow on my horn for help.']] },
      { do: 'follow', label: 'Trace the visitor\'s path ({n}/{of})', signs: [
        ['h_fence', 'A week ago he left one boot print and one bare heel.'],
        ['h_gate_post', 'Fresh tracks. Two boots this time. Both wiped on the grass.'],
        ['h_signpost', 'A length of rope chewed clean through. One tooth still in the knot.'] ] },
      { do: 'stay', who: 'folk_brina', sec: 24, label: 'Wait with Brina at the gate', lines: ['First year on duty. He was short two coppers. We hanged him for it.', 'Then we put two coppers on his eyes. Enough to pay.', ['it', 'The gate swings wide. Two boots scrape against the mat.'], 'I HAD A BOOK OF LAWS! I THOUGHT I HAD TO!', ['it', 'A soft thump on the toll plank. The footsteps recede.']] },
      { do: 'find', what: 'v_oss_coil', where: 'here', as: 'take', label: 'Inspect the toll plank', lines: ['The rest of the rope, neatly coiled. Still warm from a hearth.'] } ],
    end: [['folk_brina', 'He even returned the rope.'], ['folk_brina', 'Strike his debt from the book. He\'s paid in full.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Coppers, Cold', slot: 'ring', text: 'They were laid on his eyes so that he should rest. He owed it, and could not.' } },
    hour: 'At the gate when the horses are in. I\'d like to see him.', who: 'folk_brina', after: [['folk_brina', 'He nodded to me tonight. I nodded back.']],
    book: 'The hanged man paid his toll with his burial coins. Now he comes through for free and holds the gate for Gorm.' },

  // ---- after the Crowfield and the mill ------------------------------------------------------------------------------------------------------------------

  // Three children need somebody dead, and Grinner will not lie still.  Leaves: one gets up with something in one's eye.  A game.
  // True: for one of the four it is no game at all; he wants to see it done again, the getting up.  Believed: it passes the time until supper.
  { id: 'h_funeral', name: 'Somebody Has to Be It', by: 'folk_greener', at: 'herrington_hollow', need: { felled: ['crowfield'] },
    offer: ['We\'re playing funeral! We need a body. Grinner keeps scratching.', ['folk_grinner', 'We\'ve dug a hole and learnt a speech!'], ['folk_gobble', 'I ate the flowers. They were mostly weeds.'], 'You can do it. Everybody says you\'re good at dying.'],
    yes: 'Play dead', no: 'Find another corpse',
    steps: [
      { do: 'stay', who: 'folk_greener', sec: 26, pose: 'lie', label: 'Lie still for the funeral', lines: ['Eyes shut! We are gathered here because this person was very brave and smelly.', ['folk_grinner', 'What name goes in the speech?'], 'We promised. Skip that bit.', ['folk_gobble', 'Never once bit me. Can I have the arm?'], ['it', 'A small hand sets a button on your chest.'], ['folk_pip', 'Right. Get up now.'], ['folk_pip', 'You\'re the only one who does this part.']] } ],
    end: ['Again! This time stick your tongue out!'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Button for the Dead', slot: 'amulet', text: 'Pip laid it on your chest, and stood by to see whether you would get up. He had his fingers crossed. Both hands.' } },
    hour: 'Till supper. We have to be alive for supper.', after: ['Soot\'s the body today. Keeps purring. Hopeless.'],
    book: 'The children play funeral every day. The best part, by unanimous vote, is when the corpse gets up.' },

  // A door in a lane has fifty-eight nails in it, and no two are alike.  Leaves: a prickling in the neck.  A riddle that nobody will help with.
  // True: each of them put one in, so that nobody should have done it, and one of them would do it again. (Whose door it is, chapter 11 says. Not here.)  Believed: it is to keep something in.
  { id: 'h_nails', name: 'The Nailed Door', by: { thing: 'l_coffin_nail', where: 'house', line: 'The last house by the tannery. Fifty-eight nails hold the door shut.' }, at: 'herrington_hollow', need: { felled: ['drownmill'] },
    offer: [['it', 'A horseshoe nail, a gilt tack, a hatpin. Each from a different hand.'], ['it', 'Low down, a tiny nail bent four times.'], ['folk_mira', 'Nobody lives there. Nobody ever did.']],
    yes: 'Ask about the door', no: 'Leave the lane',
    steps: [
      { do: 'listen', who: ['folk_nell', 'folk_mira'], label: 'Ask who drove the nails', lines: [['folk_nell', 'That long one\'s mine. One good whack and I slept like a baby.'], ['folk_mira', 'Nell, for pity\'s sake.'], ['folk_nell', 'Someone lived there. Now they don\'t. I\'d drive it again.']] },
      { do: 'meet', who: 'npc_upgrade', label: 'Ask the smith why he stayed away', lines: [['hero', 'I know your work. None of those nails are yours.'], 'Every soul in town took a turn. I couldn\'t.', ['it', 'The smith swings his hammer. The empty anvil rings.']] },
      { do: 'choose', title: 'What will you do about the door?', lines: [['it', 'That bent little nail barely touches the wood.']], opts: [
        { name: 'Pull the bent nail', line: 'Someone tried very hard to miss.', usual: true, flag: 'nail_out', steps: [{ do: 'find', what: 'l_coffin_nail', where: 'house', as: 'take', label: 'Ease the nail out by hand', lines: ['It slips free before you even pull.'] }], pay: { gold: 1, xp: 1, thing: { name: 'A Small Bent Nail', slot: 'ring', text: 'Hit a great many times by somebody who had been told to. Bent right round, it fits a finger.' } }, book: 'Fifty-seven nails left. Everybody looks at the little hole. Nobody asks.' },
        { name: 'Add your own nail', line: 'Take the same turn the neighbours did.', flag: 'nail_in', steps: [{ do: 'find', what: 'l_coffin_nail', where: 'house', as: 'lay', label: 'Hammer in a nail', lines: ['Fifty-nine. Behind you, a pair of footsteps stops.'] }], book: 'I added a nail to the door. The neighbours won\'t meet my eye.' },
        { name: 'Leave the door alone', line: 'Keep the door the way the town left it.', flag: 'nail_left', say: [['it', 'The lane stays silent until you turn the corner.']], book: 'I left all fifty-eight in place. The smith alone refused to drive one.' } ] } ],
    end: [['it', 'Nobody lives here. Someone swept the step this morning.']],
    pay: { gold: 1, xp: 1 }, hour: 'On my rounds. I\'ll try walking past the door instead of going round.', who: 'folk_mira', after: [['folk_mira', 'A few extra steps and you never have to see the place.']],
    book: 'The smith refused to nail that door shut. I took one nail out.' },

  // ---- after the orchard ------------------------------------------------------------------------------------------------------------------------------------

  // A boy who may not leave the gate is building a castle and wants the stones of kings for it.  Leaves: one stands up straighter.  An invitation.
  // True: he has left out the gate on purpose.  Believed: he has forgotten it, he is six.
  { id: 'h_castle', name: 'Pip\'s First Castle', by: { thing: 'p_cairn', line: 'A handkerchief flies above a pile of pebbles in the lane.' }, at: 'herrington_hollow', need: { felled: ['weeping_orchard'] },
    offer: [['folk_pip', 'That\'s my castle! Mind the moat. It\'s still mostly spit.'], ['folk_pip', 'I need two stones from the Barrow. That\'s where they keep the kings.'], ['folk_pip', 'Mother says I can\'t go. She didn\'t say anything about you.']],
    yes: 'Fetch two royal stones', no: 'Another time, Your Highness',
    steps: [
      { do: 'find', at: 'thornwood_barrow', what: 'p_cairn', n: 2, as: 'take', where: 'side', wakes: 'barrow_wight:1', label: 'Collect Barrow stones ({n}/{of})', lines: ['Round as a skull. The king using it for a pillow objects.', 'A flat one with a scalp still attached.'] },
      { do: 'give', who: 'folk_pip', what: 'two stones', at: 'herrington_hollow', label: 'Give Pip his building stones', lines: ['This one\'s got hair! That\'ll do for the roof.', ['hero', 'Where\'s the gate, Pip?'], 'No gate. If you\'ve got a gate they can take you away.', ['hero', 'How do I get in, then?']] } ],
    end: [['folk_pip', 'Someone has to invite you. That\'s the law here.'], ['folk_pip', 'I invite you.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Bun', slot: 'amulet', text: 'He had eaten the other half before he thought of you. There is a beetle with it, to make up.' } },
    hour: 'aFter mY tea. it iS nearly darK then. PIP.', who: 'folk_pip', after: [['folk_pip', 'Soot got in without asking. We\'re at war now.']],
    book: 'Two royal stones and a roof with a parting. Pip\'s castle has no gate. I\'ve got a standing invitation.' },

  // The smith has found his saint a vessel at last, a suit with legs.  Leaves: one looks at a bucket with new eyes.  A surprise, for the wrong one.
  // True: the axe has stopped wanting to leave, and would rather hang over the bucket than say so.  Believed: it has waited two hundred years for exactly this.
  { id: 'h_bucket', name: 'Not a Bucket', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_boots'], felled: ['weeping_orchard'] },
    offer: ['The knight in my axe keeps asking for a vessel. Two centuries now.', 'I gave him a bucket. An understandable error of faith.', 'There\'s empty armour in Thornwood Barrow. Fetch it and he\'ll walk again.', ['varrow', '...smith... ask whether... it\'s empty...']],
    yes: 'Recover the armour', no: 'Let him keep the bucket',
    steps: [
      { do: 'slay', foe: 'briar_knight', at: 'thornwood_barrow', where: 'far', name: 'The Knight Who Was Still in It', title: 'It is his suit', size: 1.4, with: 'cup_bearer:2', trait: 'shell', rise: 'EMPTY? Come here and I\'ll show you empty!', fall: 'Grease the left knee. Damned thing squeaks.', label: 'Defeat the knight for his black armour' } ],
    end: ['Behold, Saint Varrow! A vessel with knees!', ['varrow', '...where would I stand... in it...'], 'At the town gate. All who enter will behold your splendour.', ['varrow', '...I couldn\'t see... your forge... from there...'], ['varrow', '...bring back... my bucket...']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Knees of a Black Knight', slot: 'legs', text: 'The left one sticks. He did say so.' } },
    hour: '...I have held... for two hundred years... an hour... is nothing...', who: 'varrow', after: ['He chose the bucket. Such humility. I polished it for him.'],
    book: 'The armour holds a broom. Varrow still hangs over the bucket where he can watch the smith.' },

  // ---- the barrow, the sanctuary, the wilds ------------------------------------------------------------------------------------------------------------

  // A shepherd's dog counts the sheep every night and gets to none.  Leaves: glad, and then a small cold place in it.  The smallest flock in the world.
  // True: it is she who cannot sleep until he has counted.  Believed: the dog is not very clever.
  { id: 'h_count', name: 'Something to Count', by: 'folk_rowena', at: 'herrington_hollow', need: { felled: ['thornwood_barrow'] },
    offer: ['Every evening Shep rounds up sixty sheep that aren\'t there.', 'Wolves got the flock. He thinks he\'s lost them.', 'Check their den. Bring him anything to count. Even one.'],
    yes: 'Search the wolves\' den', no: 'Not today, Rowena',
    steps: [
      { do: 'find', at: 'forsaken_wilds', what: 'v_den', as: 'open', where: 'side', wakes: 'moor_wolf:4', label: 'Search the den in the Forsaken Wilds', lines: ['Sixty sheep bells licked clean. A pair of ears twitches beneath them.'] },
      { do: 'carry', what: 'beast_rabbit', name: 'A rabbit, asleep', rule: 'asleep', at: 'forsaken_wilds', where: 'way', label: 'Carry the rabbit without waking it', lines: { up: 'Blood up to your elbows. The rabbit rolls over and sighs.', hurt: 'One ear shoots upright.', out: 'One warm bundle delivered to a very busy sheepdog.' } } ],
    end: ['Hear that bark? That\'s one! He counted one!', 'I counted the bells you found. All sixty.', 'I\'d hoped you\'d missed one.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Wool, the Last of It', slot: 'shoulders', text: 'From sixty sheep, saved in a drawer. Shep is to be allowed to smell it if he asks.' } },
    hour: 'At counting time. I still count along under my breath.', after: ['Seven rabbits this morning. Shep had to lie down halfway through telling me.'],
    book: 'One rabbit became seven. Shep is working himself ragged and loving every minute.' },

  // Two men are throwing dice for a duchy, and both of them cheat, to lose.  Leaves: in high spirits, and wanting soup.  A farce with one grown-up in it.
  // True: whoever wins has to feed the people on it, and both have been to look, and one has been for the rent.  Believed: the Duke is a gambler and is being robbed.
  { id: 'h_duchy', name: 'The Loser Takes the Duchy', by: 'npc_gamble', at: 'herrington_hollow', need: { felled: ['sealed_sanctuary'] },
    offer: ['The loser gets the duchy. I\'m one bad throw from owning a swamp.', 'I\'ve loaded my dice to win. The Duke keeps losing harder.', 'Watch his fingers. I need an honest witness and you\'ll pass in this light.'],
    yes: 'Watch the Duke play', no: 'I\'m feeling lucky',
    steps: [
      { do: 'listen', who: ['folk_halric', 'npc_gamble'], label: 'Watch both gamblers\' hands', lines: [['folk_halric', 'Three ones! Rotten luck for me. The swamp stays in the family.'], ['npc_gamble', 'You turned those dice! I know because I turned them first.']] },
      { do: 'meet', who: 'folk_ysabet', label: 'Report the game to the Duchess', lines: ['Still gambling away my tenants? Give me those dice.', ['it', 'She rolls once. Neither man dares look.'], 'I lose. The land\'s mine. Come along, I\'d like to meet my people.'] },
      { do: 'lead', who: 'folk_ysabet', at: 'forsaken_wilds', where: 'gate', to: 'end', label: 'Escort the Duchess across her land', lines: { up: 'So this is my estate. Strong bouquet of goblin.', on: ['That one squatting on the boundary had better be planting something.'], fear: 'Shoulders back. They\'re tenants. They can smell fear.', out: 'No roof. Excellent ventilation. Who lives here?' }, then: [['it', 'Seven heads rise out of the nettles. One man has put on a tie.'], ['it', 'The Duke calls on the first, Your Grace. For the rent.']] },
      { do: 'slay', foe: 'den_mother', at: 'forsaken_wilds', where: 'end', name: 'The Sitting Tenant', title: 'Fourteen years in arrears', size: 1.5, rise: 'Fourteen years here! Swallowed three bailiffs! Come and serve me!', fall: 'Fix the bloody roof.', label: 'Evict the Sitting Tenant' } ],
    end: ['We\'re ruined! She\'s spending our winnings on food for the tenants!', ['folk_ysabet', 'Onions on the first. You two can carry them.']], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Ermine, Turned', slot: 'shoulders', text: 'She has cut out the crest for a duster. What is left is warmer without it.' } },
    hour: 'Sunset. The view improves when the details go.', who: 'folk_ysabet', after: ['Best loss of my life. I may quit gambling. Toss you for it?'],
    book: 'The Duchess lost a throw and won a duchy. She\'s fixing the roof. The Duke is forbidden to take bets on the ladder.' },

  // The captain sends an order to four hundred dead men who are still on parade: dismissed.  Leaves: one looks away, so that he need not.  A report.
  // True: it was he who wrote to them that there was nobody to spare, and two years later the same letter was sent to him.  Believed: he does it because he knows how it is.
  { id: 'h_regret', name: 'With Sincere Regret', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['h_excuse'], felled: ['forsaken_wilds'] },
    offer: ['Four hundred men still on duty at the Abandoned Barracks. Thirty years overdue.', 'At sundown they salute. Then they fetch their arms and salute again.', 'Post this dismissal and guard it till they\'ve all read it. I can\'t face them.'],
    yes: 'Deliver the dismissal', no: 'Later, Captain',
    steps: [
      { do: 'hold', what: 'v_barr_roster', at: 'abandoned_barracks', where: 'way', sec: 35, spare: true, label: 'Guard the order while the dead read', lines: ['The front rank reads aloud for the men behind.', 'A soldier lifts his helmet. His skull comes with it.', 'The yard empties. Behind a shutter, a voice asks what to do tomorrow.'] },
      { do: 'letter', at: 'abandoned_barracks', hand: 'official', from: 'The reply behind the glass on the noticeboard', text: 'To the officer commanding. Sir. We have your letter, and it has gone to all our hearts. At the present moment there is unfortunately nobody to spare. We have every confidence that you will manage. With sincere regret, R. Vane, Captain.' } ],
    end: ['Did you see anything under the glass?', ['hero', 'Your old refusal. Nobody to spare.'], 'Two years later another captain sent me that same letter. Word for word.', 'I remember thinking, what sort of bastard writes this?'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'When the captain has gone to bed. He waits until he thinks that I have.', who: 'folk_odo', after: ['I pinned my reply above the map. I used to take pride in my handwriting.'],
    book: 'Vane left four hundred men waiting for relief. Two years later his own regiment got the same empty answer. Today the men stood down.' },

  // ---- the bells, the vaults, the bones ------------------------------------------------------------------------------------------------------------------

  // An old fisherman has no hook on his line and would like to have supper with a lady.  Leaves: glad, and wide awake.  The rule of the town, from below; and a courtship at a yard a week.
  // True: what knocks on his line is what knocks in her well, one thing, and it lies under the whole town; for forty years each has thought that it was only they.  Believed: he is a bad fisherman.
  { id: 'h_line', name: 'No Hook on It', by: 'folk_ferris', at: 'herrington_hollow', need: { done: ['h_well'], felled: ['abandoned_barracks'] },
    offer: ['Mind my line. If anyone asks, there\'s a hook on it.', 'Every evening I feel a knock through the string. I have to answer.', 'Ask Nan to supper for me. Then take the line while we eat.'],
    yes: 'Arrange supper for two', no: 'I\'m busy tonight',
    steps: [
      { do: 'meet', who: 'folk_bramble', label: 'Invite Nan to supper with Ferris', lines: ['Somebody wants to buy me supper? Who?', ['hero', 'Ferris. The fisherman.'], 'The noisy eater? Give me a quarter of an hour to wash up.'] },
      { do: 'stay', who: 'folk_ferris', sec: 18, knock: true, label: 'Mind the line and answer the knock', lines: ['I washed all over. Borrowed a tooth for the occasion.', ['it', 'The line draws taut. Whatever\'s below feels bigger than the pond.']], answer: [['it', 'A knock runs up the line. Another sounds from Nan\'s well.'], ['hero', 'That\'s the same knock.'], ['it', 'Ferris looks from his thumb to the well up the lane.']] } ],
    end: ['Well. She\'s got a fine strong voice.', ['folk_bramble', 'He farted over the soup. Felt it through the tabletop.'], 'She wants to go again Sunday. I hadn\'t even asked.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'A Turn of Fishing Line', slot: 'ring', text: 'Wound twice round the finger. One feels it there, now and then, evenings.' } },
    hour: 'When there is mist. Then nobody can see that I have no hook.', after: ['Forty years on this bank. Nan was forty yards away.'],
    book: 'The well and the pond knocked together. Ferris moved his stool a yard closer to Nan. She moved hers a yard closer to him.' },

  // The candlemaker crosses people off when their candle goes out, and the hero's went out on Monday.  Leaves: nobody says anything for a while.  A tale of horror about a draught.
  // True: the shelf stands by the door; a woman whom he crossed off on the second day lived for forty-one.  Believed: the flame knows.
  { id: 'h_candle', name: 'The Shelf by the Door', by: 'folk_quill', at: 'herrington_hollow', need: { felled: ['bellfounders_yard'] },
    offer: ['I light a candle for everyone who goes below. Flame dies, name comes off.', 'Yours went out. Then you walked in and bought tallow.', 'Carry it through the Charnel Vaults. I need to know if my count\'s wrong.'],
    yes: 'Take my candle below', no: 'Keep it on the shelf',
    steps: [
      { do: 'carry', what: 't_candle_floor', name: 'Your own candle', rule: 'lit', at: 'charnel_vaults', label: 'Keep your candle lit through the Vaults', lines: { up: 'Longer than the rest. Quill carved {cls} into the wax.', hurt: 'The flame goes out. You keep walking.', out: 'The flame answers every draught. It\'s never once checked your pulse.' } },
      { do: 'letter', at: 'charnel_vaults', where: 'end', hand: 'shaky', from: 'Scratched into the wall, low down', text: 'Day 1. My leg is under the lid. It does not hurt. Quill has my candle, so they will see. Day 2. Nobody. Day 9. I sing, so that they can find me. Day 20. I have eaten the tallow. I shall tell Quill, he will laugh. Day 33. It must look very like the others. I ought to have asked for a thicker one. Day 41. It must be burning still. Otherwise somebody would have come for my things. LINNET' } ],
    end: [['hero', 'Linnet left forty-one days of marks?'], 'I crossed her off on day two.', 'Every time that door opens, a draught hits the shelf.', 'Help me move it. Then bring me the list.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Your Own Candle', slot: 'offhand', text: 'It is a long one. He had made a short one first, for somebody else, and it would not have done.' } },
    hour: 'Any watch. Put someone else in charge of the list.', after: ['Fifty-three names crossed off. I\'ll check every one myself.'],
    book: 'Quill trusted a candle in a draught. Linnet kept writing for thirty-nine days after he marked her dead. He\'s checking the other names.' },

  // The curator has most of a saint, and would like to see all of her, for the label.  Leaves: one waves at strangers.  A restoration that goes too well.
  // True: she only ever lay still because she was in pieces, and she was awake for all of it, and she knows who bit her.  Believed: she is an exhibit.
  { id: 'h_saint', name: 'Gone Out', by: 'npc_socket', at: 'herrington_hollow', need: { felled: ['charnel_vaults'] },
    offer: ['I\'ve a saint in the museum. Well, most of one.', 'Three boxes of her went to the Hanging Ossuary. Collect them for me.', 'Put her hand back on last. She likes to help.'],
    yes: 'Retrieve the relics', no: 'Keep her in pieces',
    steps: [
      { do: 'follow', at: 'hanging_ossuary', label: 'Find the saint\'s relics ({n}/{of})', signs: [
        ['v_oss_small', 'A hand on velvet. It gives yours a brisk shake.'],
        ['v_altar_casket', 'A well-worn knee. The card credits forty years of prayer.'],
        ['v_oss_small', 'Two polished feet. Somebody\'s taken a bite out of the big toe.'] ] },
      { do: 'order', label: 'Assemble the saint in order', things: ['v_altar_shoes', 'p_reliquary', 'l_saints_finger'], rhyme: 'Feet first, knee next. Attach the hand last or she\'ll rearrange you.' } ],
    end: ['Sat bolt upright. Asked for the name of the toe biter.', ['hero', 'Where\'d she go?'], 'Out. With the parish register.', 'The museum offers its condolences in advance.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Shoes for a Saint', slot: 'boots', text: 'He had them made for her, to measure. She looked at them very kindly, and went barefoot.' } },
    hour: 'Opening hours. Nobody has ever come in.', after: ['She waved as she passed. I was relieved to see which finger.'],
    book: 'The display case reads GONE OUT. In twelve parishes people have started sleeping with their mouths shut.' },

  // A stone has been left leaning on a wall, with a chisel, and it says: A.  Leaves: one is let in, by eleven people who will never mention it.  A conspiracy of the ashamed.
  // True: everybody who knew him goes out by night and cuts one letter, and each thinks that the others do not know.  Believed: the mason has forgotten it.
  { id: 'h_stone', name: 'A Name for the Stone', by: { thing: 't_gravestone', line: 'A new gravestone and a chisel. Someone has cut a single A.' }, at: 'herrington_hollow', need: { done: ['h_shroud'], felled: ['hanging_ossuary'] },
    offer: [['it', 'A chalk note. One letter each. Come after dark. No watching.'], ['folk_dain', 'Me? I\'m a mason. I\'d know if there were a stone there.']],
    yes: 'Return after a few journeys', no: 'Leave the chisel',
    steps: [
      { do: 'wait', places: 2, label: 'Finish areas while they carve ({n}/{of})' },
      { do: 'find', what: 't_gravestone', as: 'cut', label: 'Check the gravestone', flag: 'abel_named', lines: ['ABEL TOLLIVE. Space for one last letter. The chisel\'s warm.'], then: [['hero', 'Hold on. I\'ll finish it. Abel Tolliver.']] },
      { do: 'listen', who: ['folk_dain', 'folk_greta'], label: 'Listen beneath the mason\'s window', lines: [['folk_greta', 'It\'s under your window. You must hear the hammer.'], ['folk_dain', 'Every night. A different hand each time. Heard one of them crying.'], ['folk_greta', 'And what do you do?'], ['folk_dain', 'Bite my pillow so I don\'t shout, "Hold the bloody thing flatter!"']] } ],
    end: [['folk_dain', 'Twelve crooked letters. Twelve different hands.'], ['folk_dain', 'Finest stone I never cut.']],
    pay: { gold: 3, xp: 3, thing: { name: 'An Apron for Whoever Came', slot: 'chest', text: 'It hung beside the chisel. Twelve people have wiped their hands on it, and some of them their faces.' } },
    hour: 'Nights. I am awake anyway. Somebody is always tapping.', who: 'folk_dain', after: [['folk_dain', 'Never seen the stone in my life. Straightened it yesterday.']],
    book: 'ABEL TOLLIVER. Twelve neighbours knew the postman\'s name well enough to carve it, one letter each.' },

  // In the catacombs something huge sits dead against a wall with a soup spoon in its chest.  Leaves: one wants to go in to him and sit down.  A tall story, with evidence.
  // True: every one of his tall stories is true, and in this one he was the one who stood outside and held the coat.  Believed: he makes them up.
  { id: 'h_spoon', name: 'A Lovely Funeral', by: { thing: 't_bone_pile', where: 'side', line: 'A giant skeleton sits with a soup spoon lodged between its ribs.' }, at: 'skull_catacombs',
    offer: [['it', 'Stamped on the handle. Property of the inn at Herrington Hollow.'], ['hero', 'So Tobin\'s story about the lad with a spoon was true.']],
    yes: 'Pull out the spoon', no: 'Leave it there',
    steps: [
      { do: 'slay', foe: 'bog_crown', name: 'The One with the Spoon in It', title: 'Fifty years without a bite', size: 1.7, with: 'slag_bone:6', trait: 'grows', where: 'side', rise: 'Fifty years sucking on this thing and I haven\'t tasted soup!', fall: 'Just a little broth?', label: 'Defeat the demon and recover the spoon' },
      { do: 'give', who: 'folk_tobin', at: 'herrington_hollow', what: 'a soup spoon', label: 'Show Old Tobin the spoon', lines: ['Our pattern! I told them that boy killed a demon with it. They laughed.', ['hero', 'You saw it happen?'], 'Held his coat outside. Said he\'d be back for soup.'] } ],
    end: [['folk_tobin', 'His coat\'s upstairs. I\'ve brushed it every week for fifty years.'], ['folk_tobin', 'Funny how heavy it got.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Soup Spoon', slot: 'weapon', text: 'It has killed one demon and stirred eleven thousand bowls of soup. It prefers the soup.' } },
    hour: 'After supper. I can hold things. I have had the practice.', who: 'folk_tobin', after: [['folk_tobin', 'Next time I\'ll tell you how he lost the leg.']],
    book: 'Tobin kept the lad\'s coat half a century. Now it hangs by the inn fire and everyone listens when he tells the story.' },

  // ---- Thornwick, the necropolis, the cathedral ---------------------------------------------------------------------------------------------------------

  // The captain has written once more that there is nobody to spare, and has torn it up.  Leaves: a lump in the throat the size of an egg.  A relief.
  // True: on the fourth day in the keep there was one egg left, and he ate it.  Believed: he was the one who was let down.
  { id: 'h_relief', name: 'This Once', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['h_regret'], felled: ['skull_catacombs'] },
    offer: ['Thornwick\'s down to seven men. They\'ve asked us for relief.', 'I wrote the usual reply. Nobody to spare.', 'Tore it up before the ink was dry.', 'Go to Thornwick. Give them someone they can see coming up the road.'],
    yes: 'Relieve Thornwick', no: 'Not yet, Captain',
    steps: [
      { do: 'guardian', at: 'hollow_bastion', label: 'Hold Thornwick until dawn', then: [['it', 'A cheer goes up on the wall. The men sound surprised by their own voices.']] },
      { do: 'letter', at: 'hollow_bastion', hand: 'shaky', from: 'Put into your hand at the gate of Thornwick', text: 'To Captain Vane. Sir. Somebody came. I do not know how else to put it. We had given up looking at the road, on account of the men. There is one egg left. We have talked about it and nobody will have it, so it goes to you, with our respects. The garrison of Thornwick, seven.' } ],
    end: ['Read me that first sentence again.', ['hero', 'Somebody came.'], 'We had one egg left on our fourth day. I was in command.', 'I ate it behind a door. Never told the men.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'One Egg, Boiled', slot: 'amulet', text: 'It came down from Thornwick in a helmet. Nobody in the Hollow will have it, either.' } },
    hour: 'Whatever is left.', after: ['Somebody came. Best field report I ever got.'],
    book: 'Seven men sent Vane their last egg in thanks for the relief. There\'s a ring the size of an eggcup on his map at Thornwick.' },

  // Half a coffin stands in the necropolis, addressed to a princess, and the half of the duke that is in it holds a lady's glove.  Leaves: tender, and it was funny a moment ago.  A delivery to the right address.
  // True: he loved the knight who always beat him, and she knew it and thought that there was time.  Believed: he belonged to the Princess, in two parts.
  { id: 'h_half', name: 'The Other Half of the Duke', by: { thing: 'v_oss_openbox', where: 'side', line: 'Half a coffin, sawn lengthways. Half a duke to match.' }, at: 'moonlit_necropolis', need: { felled: ['skull_catacombs'] },
    offer: [['it', 'For Princess Isolde. The other half went ahead.'], ['it', 'The dead man\'s left fist grips a long white glove.']],
    yes: 'Show Isolde the glove', no: 'Close the lid',
    steps: [
      { do: 'meet', who: 'folk_isolde', at: 'herrington_hollow', label: 'Ask Princess Isolde about the glove', lines: ['That glove would reach my shoulder. I barely knew the Duke.', 'His father promised our houses half of everything. A man of his word.', ['hero', 'He held it in his left hand.'], 'The half with the heart. Try Elsabet. That half was always hers.'] },
      { do: 'give', who: 'folk_elsabet', at: 'herrington_hollow', what: 'a long white glove', label: 'Return the glove to Elsabet', lines: ['I lost this in the necropolis.', 'He asked to keep it until his wedding day.', 'I said yes. I thought we had years.'] },
      { do: 'duel', at: 'moonlit_necropolis', where: 'gate', who: 'folk_elsabet', foe: 'briar_knight', size: 1, label: 'Spar with Elsabet beside the coffin', lines: { rise: ['He always let me win. Let me show him I\'ve got better.'], win: ['He took longer to fall. Laughed the whole way down.'], lose: ['That\'s how he used to look up at me from the grass.'] } } ],
    end: [['folk_elsabet', 'We spent half our lives sparring. I miss picking him up.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Wedding Ring', slot: 'ring', text: 'It came with the wrong half of him. The Princess has had it polished, and would rather that you had it.' } },
    hour: 'After practice. I have nobody to practise with.', who: 'folk_elsabet', after: [['folk_elsabet', 'You fall well. He had a little more style.']],
    book: 'The Duke lies in one piece again. Elsabet put the glove in his hand while Isolde held the light.' },

  // An armourer has beaten a dent out for a widow, who wants it back.  Leaves: one stands quite still.  A love story, and the evidence is a dent.
  // True: nobody ever hit him there; it was her chin, every evening for thirty years.  Believed: it is a memory of some battle.
  { id: 'h_dent', name: 'She Wants It Back', by: 'npc_armor', at: 'herrington_hollow', need: { felled: ['hollow_bastion'] },
    offer: ['I fixed the late king\'s breastplate. His widow wants the dent back.', 'I\'ve tried a mallet, a mule and Ulf. Still smooth. Lost a wall, though.', 'A king made that dent. There\'s one loose in the Necropolis.', 'Go pick a fight with him. Get hit right here, then come home.'],
    yes: 'Take on the dead king', no: 'Try a bigger mule',
    steps: [
      { do: 'slay', foe: 'grave_lord', at: 'moonlit_necropolis', where: 'far', name: 'King Osmund, Twice Buried', title: 'A king of the old school', size: 1.5, must: 'struck', rise: 'HIT BACK! I knocked a man into another county once!', fall: 'Did you hear it ring? Tell her Osmund\'s still got it!', label: 'Take a blow from Osmund and defeat him' },
      { do: 'stay', who: 'folk_agnes', sec: 22, at: 'herrington_hollow', label: 'Show the Dowager the new dent', lines: [['folk_rowan', 'King Osmund? I loosened the lid on his tomb. Did he mention me?'], 'No, that\'s a battle scar. Too deep.', ['npc_armor', 'Here. I\'ll wear it. I\'m his height.'], 'A bit to the left, dear. Breathe normally.', ['it', 'The Dowager rests her chin against the steel. Neither woman moves.']] } ],
    end: ['Thirty years of goodnight hugs. That\'s what made the dent.', 'She\'ll come back tomorrow. I promised to stand still.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Breastplate, Without the Dent', slot: 'chest', text: 'The same steel, to the same measure, and quite smooth. Give it thirty years.' } },
    hour: 'Evenings. I am standing there anyway, and am not to move.', after: ['Hold still, I tell my customers. Harder than it sounds.'],
    book: 'A shallow hollow is forming in Stevie\'s breastplate where the Dowager rests her chin. Stevie leaves it alone.' },

  // A jeweller is about to be cheated by a king, and wants a witness.  Leaves: one would like to have been cheated by either of them, and is glad not to be the Duke.  A piece of bad business between gentlemen.
  // True: the ring is glass; the King knows it, the jeweller knows it, and the money is for bread. But only one of them is being kind: the jeweller has sold it on as a diamond, for twice as much.  Believed: a proud man is selling a treasure.
  { id: 'h_glass', name: 'It Remembers Nothing', by: 'npc_gems', at: 'herrington_hollow', need: { felled: ['moonlit_necropolis'] },
    offer: ['The King\'s about to sell me a glass ring. I\'d like a comparison.', 'Relics speak their memories. That knuckle\'s been confessing since Monday.', 'Bring me three bits of cathedral glass. Mind the singing saint. He swings hard.'],
    yes: 'Gather cathedral glass', no: 'You\'re on your own',
    steps: [
      { do: 'find', what: 'l_widows_eye', n: 3, as: 'take', at: 'desecrated_cathedral', wakes: 'glass_apostle:1', label: 'Gather stained glass ({n}/{of})', lines: ['A shard warm with afternoon sun.', 'This piece remembers a frightened face looking up.', 'The glazier\'s tune hums in the third.'] },
      { do: 'give', who: 'npc_gems', what: 'three pieces of glass', at: 'herrington_hollow', label: 'Show Zafir the glass', lines: ['A tenor! Shush now. Here comes His Majesty.'] },
      { do: 'listen', who: ['folk_edric', 'npc_gems'], label: 'Listen to Edric and Zafir', lines: [['folk_edric', 'Our finest ring. Recently returned to the royal collection.'], ['npc_gems', 'What does it remember, Majesty?'], ['folk_edric', 'Being admired. Little else.'], ['npc_gems', 'Silence! A rare quality indeed. Worth a small fortune.']] },
      { do: 'choose', title: 'Help Edric with the flour?', lines: [['it', 'The King spent the money on flour. His crown holds the sack closed.']], opts: [
        { name: 'Walk on', line: 'Let him give it away in secret.', usual: true, say: [['folk_edric', 'Lovely night for a walk. We are merely enjoying the air.']] },
        { name: 'Deliver the sack', line: 'His crown is a poor disguise for an anonymous donation.', say: [['folk_edric', 'We have never laid eyes on that flour in our life.']],
          steps: [{ do: 'give', who: 'folk_bess', what: 'a sack of flour, from nobody', label: 'Carry the flour inside', lines: ['From nobody? Third sack this month. Please thank nobody for me.', 'And tell him he left his crown on it again.'] }] } ] } ],
    end: ['I paid him for a diamond. He thinks he fooled me.', 'Then I sold it to the Duke for twice that.', 'I told him it was shy.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'It Remembers an Afternoon', slot: 'ring', text: 'A piece of yellow out of a church window. It is always warm on the one side.' } },
    hour: 'The small hours. That knuckle is still confessing. I may as well be up.', after: ['The Duke showed me his new diamond. I admired it twice.'],
    book: 'Edric sold his glass ring to buy flour. Zafir sold it again as a diamond. For a week the whole inn ate white bread.' },

  // The smith may sit the examination for paladin: one night by a lamp that has not lit for a hundred years, and three questions.  Leaves: one is proud of somebody who has failed.  An examination, and the wrong one learns something.
  // True: the lamp burns for him; and he fails, because he cannot lie and will not say.  Believed: he is a fool who thinks that he is a paladin.
  { id: 'h_exam', name: 'The Examination', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_bucket'], felled: ['moonlit_necropolis'] },
    offer: ['My application came through! The Order will test me for the paladins.', 'One vigil in the cathedral. Three questions. One lamp.', 'The lamp burns for a good man. It\'s been cold a hundred years.', 'Guard me while I kneel. I\'m defenceless from the arse up.'],
    yes: 'Guard the vigil', no: 'Not tonight',
    steps: [
      { do: 'hold', who: 'npc_upgrade', at: 'desecrated_cathedral', where: 'side', sec: 45, label: 'Protect Homunculus at the lamp', lines: ['A cramp, hero. A holy cramp. It\'ll pass.', 'Something landed on my head. I forgive it. Get it off.', ['it', 'Green fire fills the lamp above him. His eyes are squeezed shut.']] },
      { do: 'listen', who: ['folk_aldric', 'npc_upgrade'], label: 'Listen to Sir Aldric\'s examination', lines: [['folk_aldric', 'Have you ever done something you\'re ashamed of?'], ['npc_upgrade', 'Yes, sir.'], ['folk_aldric', 'Name the deed.'], ['npc_upgrade', 'Sir Aldric, how are your boots?']] } ],
    end: ['Failed on the second question. Never even got to the third.', ['hero', 'That lamp burned green the entire time.'], 'Green? Oh, that was just me. Mine always burns green.', ['it', 'Aldric starts to speak, then bows to the smith.']], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Question Two, Unanswered', slot: 'offhand', text: 'It says: what was it? Where the answer goes there is a thumb print, and somebody has tried to rub it out.' } },
    hour: 'In writing, this one: the hour before matins. Nobody need talk.', who: 'folk_aldric', after: ['Seven years till I can try again. I\'m working on question two.'],
    book: 'Homunculus failed the examination. Above his head the lamp gave its own verdict in green fire. Sir Aldric bows to him now.' },

  // The Queen would like to know how the King can sleep.  Leaves: one goes past every closed door more quietly.  A marriage, in the dark.
  // True: neither of them does; he sits outside the boy's door and she under his window, and each has put something in the bed.  Believed: he does not care.
  { id: 'h_sleep', name: 'Is It Morning Yet?', by: 'folk_elowen', at: 'herrington_hollow', need: { felled: ['desecrated_cathedral'] },
    offer: ['How does the King sleep so soundly? I haven\'t slept in weeks.', 'I\'d ask him, but we only speak to say good morning.', 'Look in on him tonight. If he wakes, I never sent you.'],
    yes: 'Check on the King', no: 'Leave him be',
    steps: [
      { do: 'find', what: 'beast_dog_hound', as: 'open', label: 'Check the King\'s bed', lines: ['Two long ears poke out from under the royal nightcap. A tail thumps.'] },
      { do: 'listen', who: ['folk_pip', 'folk_edric'], label: 'Listen outside Pip\'s room', lines: [['folk_pip', 'Father? Is it morning?'], ['folk_edric', 'Nearly, little man.'], ['folk_pip', 'You said that last time.'], ['folk_edric', 'And I\'m a little closer to being right.']], then: [['it', 'Edric sits against the door in his crown. His head keeps dropping.']] },
      { do: 'stay', who: 'folk_pip', sec: 16, label: 'Keep watch so Edric can sleep', lines: [['it', 'Halfway through refusing to sleep, the King starts snoring.'], 'Is the sun up yet?', ['hero', 'Nearly, Pip.']] } ],
    end: [['hero', 'Edric sits outside Pip\'s door all night.'], 'That makes two of us. I\'ve been under his window.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Nightcap, Borrowed', slot: 'helm', text: 'The hound wore it for weeks, so that the Queen should not know. He has asked for it back.' } },
    hour: 'The hour before it gets light. One is awake.', who: 'folk_edric', after: ['I\'ve put a chair outside his door. We haven\'t spoken about it.'],
    book: 'Two chairs outside Pip\'s room. A hound asleep in the royal bed. The King and Queen take the same watch now.' },

  // The cooper has a small coffin standing about that nobody ordered, and wants it gone.  Leaves: one could shout for joy, and does not quite know why.  A launching.
  // True: she measured somebody for it, and it was not needed. (She does not say whom, and nobody asks.)  Believed: a mistake in the workshop.
  { id: 'h_boat', name: 'It Floats', by: { thing: 'l_small_coffin', line: 'A little coffin gathers dust on Greta\'s workbench.' }, at: 'herrington_hollow', need: { lvl: 22, done: ['h_funeral'], felled: ['desecrated_cathedral'] },
    offer: [['folk_greta', 'That was a mistake. Got the measurements wrong.'], ['folk_greta', 'I never get them wrong. Please take it down to the last house.'], ['folk_greta', 'I\'ve tried to split it for firewood twice. I can\'t swing the axe.']],
    yes: 'Carry it down the lane', no: 'Leave it on the bench',
    steps: [
      { do: 'carry', what: 'l_small_coffin', name: 'A small coffin', rule: 'whole', to: 'house', hush: true, label: 'Carry it intact to the last house', lines: { up: ['The joints are perfect. It weighs almost nothing.', 'One by one, the neighbours stop what they\'re doing to watch.'], out: 'Four pairs of small hands relieve you of your load.' } },
      { do: 'stay', who: 'folk_greener', sec: 18, label: 'Watch the children try it out', lines: ['Look! It FLOATS!', ['folk_gobble', 'Who\'s captain first?'], ['folk_grinner', 'Pip. He never gets to go anywhere.'], ['it', 'Pip sits bolt upright, paddling furiously with a soup ladle.']] },
      { do: 'meet', who: 'folk_greta', label: 'Tell Greta about the boat', lines: ['On the pond? Who\'s in it?', ['hero', 'Pip. Had to fold his knees to get in.'], 'His knees stick out?'] } ],
    end: [['folk_greta', 'He\'s too big for it now. He\'s grown.'], ['folk_greta', 'See? I told you I got the measurements wrong.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Ladle, for an Oar', slot: 'offhand', text: 'It has been round the pond six times. The admiral says that you may hold it.' } },
    hour: 'After the washing-up. Not Thursdays. On Thursdays everything is due.', who: 'folk_greta', after: [['folk_greta', 'They want me to patch a leak. Best job I\'ve had in years.']],
    book: 'Four captains share a boat with brass handles. They\'ve warned Ferris to keep his line clear of the shipping lane.' },

  // ---- further out ----------------------------------------------------------------------------------------------------------------------------------------------

  // Somebody leaves cut roses along the Black Wood, a day apart, and the knight from Thornwall knows the sort.  Leaves: a thorn, under the nail.  A trail, and a pleasantry that turns out to be a horror.
  // True: she burnt that town with the roses in it, and they throve; and she knows who cuts them so, and does not say it. (Who it is: the Marches. Not here.)  Believed: somebody is mocking her.
  { id: 'h_roses', name: 'Cut on the Slant', by: 'folk_rosette', at: 'herrington_hollow', need: { felled: ['altar_beneath'] },
    offer: ['Someone\'s leaving cut roses through the Black Wood.', 'I burnt every last one of that breed in Thornwall. Follow the trail.', 'Don\'t touch them. Last man who did blooms every June.'],
    yes: 'Follow the cut roses', no: 'Keep clear of them',
    steps: [
      { do: 'follow', at: 'black_wood', label: 'Trace the cuttings ({n}/{of})', signs: [
        ['p_briar', 'Cut last night. Already the roots have split a stone.'],
        ['p_bramble_a', 'A slanting cut. Fresh blood on the thorns. None on the path.'],
        ['v_wood_seat', 'A seat worn smooth. Someone sits here each morning to trim the briar.'] ] },
      { do: 'choose', title: 'Take the last rose?', lines: [['it', 'One rose left on the bush. Someone\'s tied a ribbon round it.']], opts: [
        { name: 'Leave it on the branch', line: 'Rosette warned you what happens.', usual: true, say: [['it', 'As you turn away, the thorns catch your coat.']] },
        { name: 'Pick the flower', line: 'Bring Rosette a fresh cutting.', flag: 'rose_held', say: [['it', 'It wraps round your wrist. The petals darken as it drinks.']] } ] },
      { do: 'stay', who: 'folk_rosette', sec: 18, label: 'Report to Rosette', lines: [{ if: 'rose_held', who: 'folk_rosette', say: 'Picked it, didn\'t you? Give me your wrist.' }, 'Cut on a slant so they can drink. I taught her that.', ['it', 'Rosette holds a flower over the candle. A new bud opens.'], 'We burnt the houses to kill those roses. They loved the heat.'] } ],
    end: ['If she asks, tell her the roses are doing well.', 'And give her this glove. Left hand. She\'ll know who it\'s from.'],
    pay: { gold: 1, xp: 1, thing: { name: 'For the Left Hand', slot: 'gloves', text: 'The leather is sewn double at the wrist, where a briar would sit. She does not say how she knows. It is not your size.' } }, flag: 'rose_glove',
    hour: 'While the dew is down. That\'s when I cut the stems.', after: ['Still cutting them the way I taught her, then.'],
    book: 'Rosette recognised the cut. She gave me a left glove lined twice over, thick enough to wear over thorns.' },

  // An enchantress wants a veil for her lamp, because it is her husband and he stares; he may choose it himself.  Leaves: one smiles at a lamp.  A marriage, brightly lit.
  // True: for six years he has been watching the door behind her.  Believed: he looks at her.
  { id: 'h_lamp', name: 'He Looks at Me', by: 'npc_enchant', at: 'herrington_hollow', need: { felled: ['black_wood'] },
    offer: ['My husband stares at me all night. He\'s that lamp on the shelf.', 'I cast the spell with his eyes open. Always wait for a blink.', 'Take him to the grotto and let him choose a veil. Keep him lit.'],
    yes: 'Take the lamp to the grotto', no: 'Let him look',
    steps: [
      { do: 'carry', what: 'v_lantern', name: 'Her husband', rule: 'lit', at: 'fungal_grotto', label: 'Keep the lamp lit through the grotto', lines: { up: 'Six years indoors. His flame turns to take it all in.', hurt: 'His eye flickers shut.', out: 'He chooses the one veil he can see through.' } },
      { do: 'give', who: 'npc_enchant', what: 'a veil, and a husband', at: 'herrington_hollow', label: 'Return the lamp and veil to Lily Belle', lines: [['it', 'Behind the veil, the flame turns a little to the left.'], 'Where\'s he looking? I\'m over here.', ['hero', 'He\'s watching the door.']] } ],
    end: ['Six years I thought he was staring at me.', 'All that time, nothing\'s ever got through that door.', 'Take the veil off. He can look my way now and then.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Lampshade', slot: 'helm', text: 'It was made for a husband. It fits most heads.' } },
    hour: 'After dark. We are both up. He does the looking.', after: ['Last night he winked at me. Could\'ve been the draught.'],
    book: 'Lily\'s husband has been watching the door for six years. He still stands guard. She took the veil off them both.' },

  // The note that hung on the axe said: do not. The smith would like to know what.  Leaves: one says good morning to an axe, or finds out why one does.  The end of a tale about two people who never talk about it.
  // True: it was a warning. The old master left the axe alone one Sunday, and the note stops there; the smith has said good morning to it every day for two hundred years, and is alive.  Believed: it was rude.
  { id: 'h_note', name: 'It Said Do Not', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_exam'], felled: ['iron_express'] },
    offer: ['Found half a warning nailed to Saint Varrow. Just two words. DO NOT.', 'Do not what? Swing him? Polish him? Introduce him to the ladies?', 'Master kept the other half in the Infernal Forge, behind the Hammer.', 'Fetch it, hero. Mind the Hammer. It hits back.'],
    yes: 'Recover the torn warning', no: 'Leave it a mystery',
    steps: [
      { do: 'guardian', at: 'infernal_forge', label: 'Defeat the Hammer Itself' },
      { do: 'find', what: 'l_scroll', at: 'infernal_forge', where: 'end', as: 'read', wakes: 'forge_knight:2', label: 'Read the torn scrap beyond the Hammer', lines: ['The ragged edge fits. LEAVE HIM BY HIMSELF.'], then: [['it', 'A second line trails off. I did, on Sunday. The ice is...']] },
      { do: 'give', who: 'npc_upgrade', at: 'herrington_hollow', what: 'the other half of a note', label: 'Return the scrap to Homunculus', lines: [['hero', 'Do not leave him by himself.'], 'Two hundred years! What in blazes have I been doing right?', ['varrow', '...good morning... every morning... and so I never...'], 'Never what, Saint Varrow?'] },
      { do: 'choose', at: 'herrington_hollow', title: 'The axe waits for a greeting', lines: [['it', 'Frost spreads across the hook. The blade turns towards you.']], opts: [
        { name: 'Greet Varrow', line: 'Try the smith\'s daily ritual.', usual: true, say: [['hero', 'Good morning, Varrow.'], ['it', 'The frost melts. A single drop rings in the bucket.']] },
        { name: 'Wait in silence', line: 'See what happened to the old master.', say: [['it', 'The forge dies. Ice climbs your boots and locks your knees.'], 'GOOD MORNING, SAINT VARROW! Sorry, hero. Wiggle your toes.'], end: [['varrow', '...one winter... you were too ill to stand...'], 'I called to you from bed. Loud as I could.', ['varrow', '...I know... I heard you...']] } ] } ],
    end: [['varrow', '...good morning... my friend...'], 'He said it first. Two hundred years and he\'s never said it first.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'Both Halves of a Note', slot: 'amulet', text: 'One half has been used to wipe a hammer. They fit all the same.' } },
    hour: 'Mornings, too. I am told that it matters.', after: ['I greet everyone now. Even the tongs. Can\'t be too careful.'],
    book: 'Two centuries of good mornings kept the forge from freezing. Varrow made the smith frame the warning. He keeps asking if it\'s straight.' },

  // A knight pawned something seven years ago, the term is up, and the pawnbroker wants to be rid of it.  Leaves: two readers who will not speak to each other.  A returned article.
  // True: it is his grief, and with it went his wife, and that he ever had one.  Believed: he is a man who does not feel the cold.
  { id: 'h_grief', name: 'Seven Years, No Interest', by: 'npc_infernal', at: 'herrington_hollow', need: { felled: ['infernal_forge'] },
    offer: ['The knight by the stove pawned his grief seven years ago. Term\'s up.', 'Can\'t keep grief past its term. It soaks through the other goods.', 'Bring his box from the Frozen Ossuary. Don\'t wake what\'s inside.', 'He pawned his memories of his wife, too. He won\'t recognise the box.'],
    yes: 'Collect Halvard\'s grief', no: 'Extend the loan',
    steps: [
      { do: 'carry', what: 'v_altar_casket', name: 'A box, and what is in it', rule: 'asleep', at: 'frozen_ossuary', label: 'Carry the box without waking it', lines: { up: 'Light as a loaf of bread. Strangely warm.', hurt: 'Something stirs inside and murmurs a name.', out: 'You can feel two cold feet through the lid.' } },
      { do: 'meet', who: 'folk_halvard', at: 'herrington_hollow', label: 'Show Halvard the box', lines: ['Mine? I\'d remember owning a thing that warm. What\'s inside?', ['hero', 'The memory of your wife.'], 'I had a wife?'] },
      { do: 'choose', title: 'Give Halvard his memories back?', lines: [['folk_halvard', 'Will I remember losing her, too?']], opts: [
        { name: 'Open the box', line: 'Give him the years they shared and the grief that followed.', usual: true, flag: 'grief_back', say: [['folk_halvard', 'Sunniva. She\'d put both feet on me in bed. Cold as ice.'], ['folk_halvard', 'When did this room get so cold?']], end: ['He cried all over my rug. Account settled.'], hour: 'Before dawn. She\'d get up then. I\'d pretend to be asleep.', who: 'folk_halvard', book: 'Halvard remembers Sunniva now. He stands close enough to the stove to scorch his boots.' },
        { name: 'Keep the box sealed', line: 'Leave his memories with the pawnbroker.', flag: 'grief_kept', say: [['folk_halvard', 'I think I must have loved her very much. I can live with knowing that.']], end: ['I\'ll keep it then. Sometimes it hums in the evenings. I listen.'], book: 'Halvard still feels no cold. He watches couples holding hands like a man trying to read a language he\'s forgotten.' } ] } ],
    end: ['He cried all over my rug. Account settled.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Her Bed Socks', slot: 'boots', text: 'They were in the box as well, rolled up. They are much too small, and they fit.' } },
    hour: 'An hour after closing. That is when they come and want it back.', after: ['Checked an old receipt last night. Apparently I had a soul.'], book: 'Halvard remembers Sunniva. The stove\'s hot enough to scorch his boots and he still feels cold.' },

  // The King wishes to make a knight of the hero, in the square, before everybody.  Leaves: one stands there, and does not know where to look.  The last quest of the town.
  // True: he wants to get down on his knees, and has thought of an occasion. (What for, chapter 11 says.)  Believed: he would like to be a king once more, with a sword.
  { id: 'h_floor', name: 'A Knight of the Hollow', by: 'folk_edric', at: 'herrington_hollow', need: { lvl: 40, done: ['h_sleep', 'h_castle', 'h_boat'] },
    offer: ['We intend to knight you. Long overdue.', 'We\'ll need the cushion, the sword and a little wine for courage.', 'Prepare the square. The whole town has promised to come tonight.'],
    yes: 'Prepare the ceremony', no: 'Another night, Majesty',
    steps: [
      { do: 'order', label: 'Arrange the ceremony in order', things: ['h_sacks', 'w_saint_sword', 'p_chalice'], rhyme: 'Cushion first. Lay down the sword. Pour the wine last, before he drinks it.' },
      { do: 'stay', who: 'folk_edric', sec: 26, label: 'Stand before King Edric', lines: [['it', 'The square fills. In the silence you can hear the well.'], ['it', 'Edric sets down the sword. Then the crown.'], ['folk_elowen', 'Edric, love.'], ['it', 'He lowers one knee to the wet stones. Then the other.'], 'Please. You stay on your feet.'] },
      { do: 'choose', title: 'The King kneels before you', opts: [
        { name: 'Offer him a hand', line: 'Help him rise from the wet stones.', usual: true, say: [['folk_edric', 'A moment longer. Please.']] },
        { name: 'Kneel beside him', line: 'He shouldn\'t have to kneel alone.', say: [['it', 'Two sets of knees on the stones. Then a third. Then a dozen.']] } ] } ],
    end: ['I owe you this. Let me leave it at that tonight.', 'If anyone asks why I\'m limping, blame the cobbles.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Sword of State', slot: 'weapon', text: 'It was to have been laid on your shoulder. He put it down, to have both hands free.' } },
    hour: 'The same hour as his. There are two chairs.', who: 'folk_elowen', after: ['Had the square swept. We may have use for those cobbles yet.'],
    book: 'The King came to knight me. He put the sword down and knelt instead. By dawn the whole square had been swept clean.' },
];

/** What they let slip about that Tuesday, each after one quest, each about themselves; never plainer than docs/STORY.md section 5. They promised. */
export const TUESDAY = [
  { who: 'folk_marta', after: 'h_pot', text: 'Not a sale all Tuesday. I kept the shop open till dark so I\'d have somewhere to stand.' },
  { who: 'npc_weapons', after: 'h_poem', text: 'Had my axe out on Tuesday. Stood there looking at the edge. Hung it back up.' },
  { who: 'folk_bramble', after: 'h_well', text: 'I took my hand off the well on Tuesday, dear. Just that once, I wasn\'t listening.' },
  { who: 'npc_chorus', after: 'h_forty', text: 'I started a hymn on Tuesday. Kept waiting for the others to come in. Finished it alone.' },
  { who: 'folk_bess', after: 'h_red', text: 'Tuesday\'s rye burnt black. I stood right beside the oven and let it.' },
  { who: 'folk_gorm', after: 'h_toll', text: 'I counted the whole square Tuesday morning. In the evening I came up one short. Watch your step.' },
  { who: 'folk_ferris', after: 'h_line', text: 'We heard the well from here on Tuesday. Imagine a square full of people that quiet.' },
  { who: 'folk_finn', after: 'h_castle', text: 'I held a saddled horse all Tuesday. Never did find out who was supposed to ride it.' },
  { who: 'folk_edric', after: 'h_sleep', text: 'We wore the crown on Tuesday. The least a king could do. I managed precisely that.' },
  { who: 'folk_quill', after: 'h_candle', text: 'I had the candle ready by Tuesday. A short one. Had to go back and make a longer one.' },
  { who: 'folk_tobin', after: 'h_spoon', text: 'Stood up on Tuesday. On this leg, too. Then I sat right back down.' },
  { who: 'folk_greta', after: 'h_boat', text: 'I took the measurements before Tuesday. Someone asks, you fetch the rule. Such a small one.' },
];
