// The long line: Let It Be Me. Twenty-eight quests in thirteen chapters, one for each land; the only book that may tell what docs/STORY.md keeps back, and the one in which Thursday matters (elsewhere it is only ever somebody's perfectly good reason not to). How a quest is written down: docs/QUESTS.md.
// How it goes on: each chapter waits for the one before it (`after`: done, or its land cannot be walked yet, and then it is caught up with later). The letters stand here exactly as in STORY 7: whoever changes one changes both.
// Who carries it: Captain Vane (l_face, l_rota, l_end, l_watch, l_ink) · Homunculus (l_buckles, l_tuesday) · Wenna Tolliver, at a halt in every land (l_weigh l_stump l_name l_last l_rail l_through l_evening l_hands) · Averil Stroud, three times (l_rain l_hour l_stair) · whoever wrote (l_handles l_sure l_hear l_wire) · Lisandra (l_coat).
// What is laid down early and paid late: the dark loaf (l_face > l_supper) · sixty souls, crossed out (l_face > l_supper) · the red pin (l_face) · buckles that open from the inside (l_buckles > l_tuesday) · an envelope with nothing in it (l_weigh > l_hands) · one can send it back, once (l_sure > the thing Wenna gives away in l_hands) · twelve lamps (l_evening > l_rota) · Thursdays (l_face > l_box > the Throne > l_ink). Nobody ever points at any of it.
// FLAGS: let_fly (the prayers were shaken out of the train) · coat_left (the hero's own coat hangs on his hook) · l_sat (the hero has sat in the chair) · l_averil_hurt (she was beaten on the last stair) · l_sent (Marrin's second letter went up) · l_emmet_sat (the physician has put the stretcher down) · l_plan (the hero has the drawing of twelve hands) · l_averil_hour (she comes up the chains) · you_knew (eight slips about Tuesday were heard before chapter 11).  From other books: rose_glove (hollow.js).

export const PEOPLE = {
  wenna_tolliver: { name: 'Wenna Tolliver', job: 'Carrier', k: 'merchant', model: 'folk_rowena', act: ['weigh', 'sort', 'strap', 'rummage', 'squint', 'tally', 'heft', 'wring', 'stand'], look: 'forty, broad, wet boots, a coat with more pockets than buttons, a satchel worn bright by one hip, a brass scale on a string round her neck; she weighs things in her palm without noticing',
    say: ['The dead have moved again. Fetch me the parish map.', 'I weigh the post. Reading it would put me off my rounds.', 'Mind the satchel. I\'ve got a wedding in there.'] },
  averil_stroud: { name: 'Averil Stroud', job: 'Stands in the way', k: 'knight', model: 'folk_averil', act: ['stand', 'peer2'], look: 'tall woman, thirty by her face, plain armour the colour of rain without one mark of rank, hair cut short with a knife; a living rose briar has grown into the left gauntlet and up to the elbow, cut back this morning; stands very straight and never leans on anything',
    say: ['If you\'re after glory, try a smaller hill.', 'I know what\'s up there. That\'s why I\'m still down here.'] },
  emmet_sallow: { name: 'Emmet Sallow', job: 'Physician', k: 'church', model: 'folk_halric', act: ['stand', 'despair'], look: 'thin man of fifty in a coat that was black, sleeves turned back, spectacles tied on with bandage; his fingers are curled round the handles of a stretcher, and stay curled when there is none',
    say: ['Warn a man before you lift him. He might be in pieces.', 'My hands still close. It\'s opening them that\'s tricky.'] },
  tam_fallow: { name: 'Tam Fallow', job: 'Private soldier', k: 'old', model: 'folk_tobin', act: ['stand', 'peer2'], look: 'man of eighty in the coat of a boy of eighteen, sleeves far too short, wire cutters on a string; looks at one place in front of the line and at nothing else',
    say: ['If you hear the whistle, get down. I\'ll do the running.', 'We drew lots for the wire cutters. I won. See?'] },
  king_ones: { name: 'A King of the Sand', job: 'To be the last', k: 'royal', model: 'folk_edric', act: ['stand'], look: 'a dead king wrapped in linen and gold leaf, one hand held out to let somebody go first', say: ['Your Majesty, the grave is yours.', 'Do take your time. I\'m embalmed.'] },
  king_twos: { name: 'Another', job: 'To be the last', k: 'royal', model: 'folk_halric', act: ['stand'], look: 'the same, but blue glass where the other has gold, and the same hand held out', say: ['Such an honour belongs to you.', 'I absolutely insist. From back here.'] },
  man_carried: { name: 'The Man Carried', job: 'Has been on it since the thaw', k: 'old', model: 'folk_tobin', look: 'is never put down in this book: a voice from under a blanket on a stretcher; one leg is missing and is said to be on its way', say: ['Left foot first, Doctor. That\'s the one I\'ve got.', 'Do we get a view on this trip?'] },
  cup_man: { name: 'The Cup Bearer', job: 'Waits until his lord lies down', k: 'old', model: 'cup_bearer', act: ['stand'], look: 'a servant of the old kings, brown and dry, bricked into a niche up to the chest, a full cup held out quite straight', say: ['When the king lies down, I can go home.', 'I\'ve changed hands twice. Nobody noticed.'] },
  window_angel: { name: 'The One at the Window', job: 'Has not dared to look out', k: 'church', model: 'folk_rosette', act: ['pray2', 'stand'], look: 'an angel with grey, folded wings and ink on the fingers, standing with the face to a shut window', say: ['Has the sun set? I can\'t bear to look.', 'Some of them barely whispered. I heard every word.'] },
  // Gribb runs Velscour's lens from the other end. He is heard through it, never seen.
  gribb: { name: 'Gribb', job: 'Operates the sending lens', k: 'worker', look: 'offstage, on the other side of a brass lens with a very stiff focus ring',
    say: ['Try the little wheel, my lord. The big one brings the ceiling down.', 'I can hear you perfectly. So can the people downstairs.'] },
  velscour: { name: 'V.', job: 'Answers everybody', k: 'royal', model: 'folk_halric', look: 'seen through the buckle lens until the throne room, signs his letters with an initial', say: ['You may leave that with me.', 'My pen, please. The red one.'] },
};
export const HALTS = {};

export const QUESTS = [
  // ================================================================ 1. The Vale: who laid me on that altar?
  // A captain who wants a hundred names for a watch bleeds one volunteer onto his map, and holds out a pencil.  Leaves: one smiles, and something itches. A comedy at a table.
  // True: every one of them knows you, and has promised not to say so.  Believed: one is new here.
  { id: 'l_face', name: 'New Face', by: 'npc_captain', at: 'herrington_hollow', home: true,
    offer: ['What name did you go by before you came here?', ['hero', 'I woke up on an altar. I couldn\'t remember my old name.'], 'Gorm keeps a list by the gate. See if you recognise a name.', ['it', 'The captain lifts a red pin from the map on his tablecloth.'], 'While you\'re there, ask Bess at the bakery. She knows everyone.', 'And if you can spare an hour, I could use you on the watch.'],
    yes: 'Check the gate roll', no: 'I\'ll take my chances',
    steps: [
      { do: 'find', what: 'h_notice_board', as: 'read', label: 'Read Gorm\'s roll at the gate', lines: ['Herrington Hollow. Sixty souls. A line through sixty. Fifty-nine since Tuesday.'], then: [['folk_gorm', 'No names here. Just heads. One came through yesterday without a body.'], ['folk_gorm', 'Gave me a mouthful about the toll. New face. Try to keep it.']] },
      { do: 'meet', who: 'folk_bess', label: 'Ask Bess if she knows you', lines: ['Vane\'s loaf is ready. And the dark one for you, same as always.', 'Same as everyone, I mean. Take him his bread, will you?'] },
      { do: 'letter', quill: true, label: 'Sign up for the watch', from: 'Vane offers you his pencil', text: 'Use a mark for now. One stroke on the cloth and you\'re on the watch.', then: ['One down, ninety-nine to go. When can you stand watch?', ['hero', 'Give me whichever\'s left.']] } ],
    end: ['That\'s what they all say. Then I ask about Thursday.', 'Last fellow coughed up a lung to get out of it. Wasn\'t even his.', 'About that altar. Talk to the smith. He made the irons.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Red Pin', slot: 'amulet', text: 'Vane marks the dead in red. He pulled this pin out when he saw you. There\'s a little blood on the point.' } },
    who: 'hero', hour: 'Whichever\'s left.', after: ['I could fill the watch twice over if we counted excuses.', 'Mention Thursday and suddenly everyone has urgent business with their boots.', 'Gorm\'s found an arm. Says it wants back in.'],
    book: 'The count fell by one on Tuesday. Bess knew my bread. Vane says the smith made the altar irons. I\'ll start there.' },

  // A smith wants his buckles back from the temple, and would like not to be asked what they were for.  Leaves: one laughs at him, and then looks at one's wrists. A comedy with a hole in it.
  // True: he made them to open from the inside, and they had been open all night.  Believed: he is stingy about brass.
  { id: 'l_buckles', name: 'The Four Buckles', by: 'npc_upgrade', at: 'herrington_hollow', home: true, need: { done: ['l_face'] },
    offer: ['Hero! How are the boots? Still got both? Excellent.', ['hero', 'I\'m trying to find out who put me on that altar.'], 'Ah. I forged the irons for it. Four brass buckles.', 'Fetch them from the Ruined Temple. I\'ll show you how they work.'],
    yes: 'Recover the four buckles', no: 'Let\'s stick to boots',
    steps: [
      { do: 'find', what: 'l_gaolers_key', n: 3, at: 'ruined_temple', where: 'way', as: 'take', label: 'Take the altar buckles ({n}/{of})', lines: ['The leather is stiff with blood. No tear.', 'No knife marks on this one, either.', 'A thumb could lift this catch. From inside the irons.'] },
      { do: 'slay', foe: 'wax_priest', name: 'The Verger', title: 'Tidied up afterwards', with: 'bell_acolyte:2', where: 'far', size: 1.2, label: 'Kill the Verger for the last buckle', rise: 'Back on the altar! I\'ve only just washed it!', fall: 'Oh, hell. Now I\'ll have to do the floor.' },
      { do: 'find', what: 'l_gaolers_key', where: 'here', as: 'take', label: 'Take the buckle the Verger dropped', lines: ['You fasten it round your wrist. The worn notch fits.'],
        then: [['it', 'A tiny lens in the buckle lights up. You see two enormous nostrils.'], ['velscour', 'TREMBLE, MORTAL, FOR YOU GAZE UPON THE FACE OF LORD VELSCOUR!'], ['hero', 'I can see right up your nose.'], ['velscour', 'Gribb. Which lens did you put in?'], ['gribb', 'You did ask to look bigger.'], ['hero', 'Well, it worked.'], ['velscour', 'I can see my own nose.'], ['gribb', "That's a very impressive nostril."], ['velscour', 'Gribb, turn it off.']] } ],
    end: ['Keep the one with the lens. Press here. See how it opens from inside?', ['hero', 'Then why didn\'t I?'], 'Wenna carries the temple post. Find her on Gallows Road.', { say: 'No, I didn\'t answer your question. How are the boots?', act: 'chop' }],
    pay: { gold: 1, xp: 2, thing: { name: 'Brass Tongue, Spare', slot: 'ring', text: 'He made five, in case. He has gone red, and says that it is the forge.' } },
    after: ['Fine buckles. If only I\'d made the priest wear them.'],
    book: 'The irons open from inside. Homunculus sent me to Wenna on Gallows Road. She carried the temple post.' },

  // A carrier has lost three letters, the crows are wearing two of them, and the third does not want to be caught.  Leaves: a cold spot. A chase over a field.
  // True: it is the King's letter, it was answered, and there is one in her satchel for you.  Believed: paper blows about.
  { id: 'l_weigh', name: 'The Missing Post', by: 'wenna_tolliver', at: 'gallows_road', home: true, need: { done: ['l_buckles'] },
    offer: [{ say: 'Wenna Tolliver. I carry the post. You came from the temple?', act: 'tell' }, { say: 'Father dropped his bag on those steps. Three letters blew into Crowfield.', act: 'aside' }, { say: 'One came from your village. Posted Tuesday.', act: 'squint' }, { say: 'Check the coats of the dead. The crows sew my letters into the lining.', act: 'tell' }],
    yes: 'Search Crowfield', no: 'Keep your secrets',
    steps: [
      { do: 'take', what: 'a letter', n: 2, at: 'crowfield', of: ['crow_coat', 'hired_man'], rate: .6, label: 'Search the fallen for letters ({n}/{of})', then: [['it', 'To the Lord at the Top. Sealed with a thumb. Still attached.'], ['it', 'A farmer asks for rain. A single word in red. Certainly.'], ['it', 'Rain has washed the skin off his hands. He\'s still reaping.'],
        ['gribb', 'Excuse me. You\'ve missed one.'], ['hero', 'Gribb? Are you watching me through that buckle?'], ['gribb', 'I\'m watching the post. That envelope just ran past you.']] },
      { do: 'find', what: 'l_scroll', where: 'way', as: 'blow', label: 'Catch the windblown envelope', lines: ['Herrington Hollow. Tuesday. The envelope is empty except for a red tick.'], then: [['hero', 'This went out on Tuesday. I need to show Wenna.']] } ],
    end: [{ say: 'See that tick? Velscour puts one on every letter he answers.', act: 'hand' }, ['hero', 'The Demon Lord writes letters?'], { say: 'Every last one. I weigh them going up and coming down.', act: 'weigh' }, { say: 'Funny thing. The answers always weigh more.', act: 'heft' }, ['hero', 'Anything addressed to me?'], { say: 'Nothing for you.', act: 'no' }, ['it', 'She looks at the scales the whole time.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Postage', slot: 'ring', text: 'A copper ring off a mail sack. It is what she pays whoever carries for her. Nobody has ever thought of asking for more.' } },
    flag: 'l_envelope', hour: 'Mornings. On Thursdays I do the far side.', after: ['I told you. There\'s nothing for you in this bag.', 'Forty-four pieces of post. Even an empty envelope counts.'],
    book: 'Lord Velscour answered a letter from the Hollow on Tuesday. The road to him runs through the Altar Beneath.' },

  // Somebody in armour the colour of rain asks the hero to go home, and means it.  Leaves: one is ashamed, and does not know of what. A duel.
  // True: she has been where you are going.  Believed: she is in somebody's pay.
  { id: 'l_rain', name: 'Go Home', by: 'averil_stroud', at: 'altar_beneath', need: { done: ['l_weigh'] },
    offer: ['Averil Stroud. Put that away. This road ends at Velscour\'s chair.', ['hero', 'He answered a letter about Tuesday. I need to see him.'], 'I thought seeing him would put things right, too.', 'Turn back while you\'ve got somewhere to go.', ['hero', 'The only bed I remember is a stone slab.'], 'Then draw, please. I\'ll try to leave you enough teeth for supper.'],
    yes: 'Face Averil', no: 'Give me a moment',
    steps: [
      { do: 'duel', who: 'averil_stroud', foe: 'averil', label: 'Duel Averil Stroud', lines: { win: ['You could have killed me. You stopped.', 'That\'s exactly what he likes about people like you.'], lose: ['Breathe in. There. You won\'t die from it.', 'If you insist on going up, guard that side.'] } },
      { do: 'guardian', label: 'Defeat the Vale guardian', then: [['velscour', 'Gribb, take down the names of the cowards who ran.'], ['gribb', 'Nobody ran, my lord.'], ['velscour', 'Then where the hell is my guard?'], ['gribb', 'Mostly on the ceiling. Shall I send up a ladder?']] },
      { do: 'find', what: 'p_briar', where: 'end', as: 'touch', label: 'Inspect the briar on the last step', lines: ['A fresh rose. The same thorns that pierce Averil\'s glove.'] } ],
    end: [['it', 'Averil waits for you to turn back. When you don\'t, she takes the road ahead.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Good Advice', slot: 'gloves', text: 'Go home, she said. They fit well, and there are thorns on the inside.' } },
    book: 'Averil tried to keep me away from Velscour. Beyond the Vale, I\'ll catch up with Wenna in the forest. I want to see one of his answers.' },

  // ================================================================ 2. The Forest: what does he want for it?
  // A father has been pretending to be a tree stump for seventeen years, so as not to be given a letter.  Leaves: one would like to sit down beside him. A letter, refused.
  // True: he knows what is in it, and is afraid of what it costs. It costs nothing.  Believed: it is a bill.
  { id: 'l_stump', name: 'A Letter for a Stump', by: 'wenna_tolliver', at: ['charcoal_camp', 'black_wood'], home: true, need: { after: ['l_rain'] },
    offer: ['See that stump by the fire? That\'s Hob Marrable, dodging the post.', 'A dog fell for it once. Hell of a thing to sit through.', 'He wrote to Velscour. We\'ve been carrying the answer for seventeen years.', 'He knows my boots. Try yours.'],
    yes: 'Deliver Hob\'s letter', no: 'Leave him be',
    steps: [
      { do: 'give', who: 'hob_marrable', what: 'a letter', label: 'Hand Hob his overdue letter', lines: ['Is the answer long?', ['hero', 'Just one line.'], 'Read it all, would you? Start with what I wrote.'] },
      { do: 'letter', hand: 'shaky', from: 'Hob Marrable, charcoal burner', label: 'Read the letter and reply to Hob', text: 'My girl went in after the goat. I called till I had no voice. The goat came home. I am not asking for her, I know what people are when they ask for that. Only let nobody be lost in there again. Nobody\'s child. Not ever. Hob Marrable, charcoal burner.', back: 'Nobody will be lost in there again. I shall always know exactly where they are. V.',
        then: [['hob_marrable', 'He\'ll know where they are. What about their mothers?'], ['hob_marrable', 'Seventeen years I\'ve saved up to pay him.'], ['hob_marrable', 'Never had a bill. Never had a child come back, either.'], ['hob_marrable', 'Pin it to the roots. Let the wood know who asked.']] },
      { do: 'hold', what: 't_root_mass', where: 'way', sec: 35, label: 'Guard the letter at the roots', lines: ['You pin the letter up. Every leaf turns to face the page.', 'The roots creep over Hob\'s thumbprint.', 'The bark seals over the letter. Another thing the wood won\'t give back.'] } ],
    end: ['Did Hob sign the receipt?', ['hero', 'The forest swallowed the evidence.'], 'Right. I\'ll put it down as delivered.', ['hero', 'Does Velscour ever ask for payment?'], 'Never a penny from the writer. Ask the families what it cost.', 'Meet me in Stiltwick. There\'s something I ought to tell you.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Seventeen Years of Not at Home', slot: 'shoulders', text: 'Her father carried it until his coat had a hollow there. The hollow has been let out twice.' } },
    after: ['Saw Hob by the road today. He\'s taken up being a milestone.'],
    book: 'Hob asked that nobody be lost in the wood. Velscour knows exactly where they are. Their families are still looking.' },

  // ================================================================ 3. The Fen: why would anybody ask him?
  // There is a letter for you, and you may have it if you say your name.  Leaves: one laughs three times, each time less. A comedy about a whole town with a hot potato in its mouth.
  // True: they all know it, and each of them nearly says it.  Believed: they have forgotten, or are rude.
  { id: 'l_name', name: 'Ask for It by Name', by: 'wenna_tolliver', at: 'stiltwick', need: { after: ['l_stump'] },
    offer: ['I lied to you on Gallows Road.', 'There\'s a letter in my bag for you. Velscour\'s seal.', 'You have to claim it by the name you used before the altar.', ['hero', 'I\'ve got a name now. That one\'s gone.'], 'Go home. Try Old Tobin. He remembers when the well was a puddle.'],
    yes: 'Ask around the Hollow', no: 'Break the rule, Wenna',
    steps: [
      { do: 'meet', who: 'folk_tobin', shy: true, at: 'herrington_hollow', label: 'Catch up with Old Tobin', lines: ['Eighty years old. Haven\'t run like that since my wedding.', ['it', 'Tobin starts to say your name. He stuffs his pipe in his mouth instead.'], 'I gave my word. Can\'t tell you who to, either.'] },
      { do: 'listen', who: ['folk_gorm', 'folk_brina'], at: 'herrington_hollow', label: 'Listen to Gorm and Brina at the gate', lines: [['folk_gorm', 'Nearly let the name slip. Bit clean through my tongue. Look.'], ['folk_brina', 'I said I forget names.'], ['folk_gorm', 'Brina, you remember every horse that ever passed this gate.'], ['folk_brina', 'Aye. Never made a promise to a horse.']] },
      { do: 'choose', at: 'herrington_hollow', title: 'Can Pip tell you your old name?', lines: [['folk_pip', 'I know it! I promised I wouldn\'t tell. Can I tell you a rhyme?']], opts: [
        { name: 'Let Pip keep his promise', line: 'You can wait. He\'s six.', usual: true, sign: 'hand', say: [['folk_pip', 'Here. Have my bun. Even the sticky bit.']] },
        { name: 'Press him for the name', line: 'He knows the one word that could get your letter.', sign: 'kill', say: [['folk_pip', 'Your name is... It\'s...'], ['it', 'Pip crams the bun into his mouth. He keeps his word down with both hands.']], pay: { gold: 1, xp: 2, thing: { name: 'Crumbs, from Pip', slot: 'amulet', text: 'All that was left of the bun. He did not say it. Nobody could have, with that in his mouth.' } }, book: 'I pushed Pip to break his promise. A mouthful of bun stopped him doing what most grown men would have done.' } ] } ],
    end: ['They all know it. Nobody told you. Thought so.', 'It\'s right here on the envelope. I\'m forbidden to read it aloud.', 'Sometimes on the road I say it to myself. It suits you.', 'Try Doctor Sallow out in the Fen. He knows what these letters can do.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Whole Bun, from Pip', slot: 'amulet', text: 'Still warm. Pip gave you the whole thing for letting him keep his word.' } },
    after: ['I\'ve kept your letter dry. Can\'t say the same for my feet.'],
    book: 'The Hollow won\'t tell me my old name. Wenna can\'t deliver my letter without it. She suggested I see Doctor Sallow in the Fen.' },

  // A physician has carried a stretcher for years with nobody at the other end, and in his pocket is a letter that says he may put it down.  Leaves: one's hands hurt. A war story without a war.
  // True: he asked that nobody should die, because he could not carry any more of them out. Now he can never stop carrying them in.  Believed: he is looking for a hospital.
  { id: 'l_handles', name: 'You Have Two Hands', by: 'emmet_sallow', at: ['leechwater', 'reedmaze', 'stiltwick'], need: { after: ['l_name'] },
    offer: ['Two good hands! Quick, take that end of the stretcher.', 'I\'m Dr Sallow. My last porter ran off in winter.', 'Help me get this fellow across. Don\'t mind the smell.', ['man_carried', 'I\'m the fellow. Most of the smell\'s mine.']],
    yes: 'Help the doctor', no: 'Find another porter',
    steps: [
      { do: 'carry', what: 'stretcher', or: 'v_barr_stretcher', at: ['leechwater', 'reedmaze', 'drownmill'], where: 'gate', to: 'end', name: 'the other end', both: true, who: 'emmet_sallow', label: 'Carry the patient (rests taken: {n})', lines: { up: ['The doctor calls the pace. Left foot first.', ['man_carried', 'Doctor, is my leg keeping up? It\'s got the good sock on.'], 'Something hops along behind you.'], down: ['Easy! He\'s leaking!', 'He\'s awake. Say something cheerful.', 'Rest a bit. All three of us.'], out: ['We\'re through. Let go when you\'re ready.', 'My hands won\'t open. Read me that letter in my pocket, would you?'] } },
      { do: 'letter', hand: 'neat', from: 'Emmet Sallow, physician', label: 'Read the doctor\'s letter', text: 'Sir. I have four hundred in the church and eleven beds. I am not a religious man, so I write to you. I know better than to ask for a cure. Only let them not die. I cannot carry any more of them out. Emmet Sallow, physician.', back: 'They will not. You may put down the stretcher. V.' },
      { do: 'choose', title: 'The doctor can\'t let go', lines: ['See? Velscour says I can put it down.', ['it', 'His knuckles are white round the handles.']], opts: [
        { name: 'Help with the next patient', line: 'They still need carrying. You can share the work.', usual: true, sign: 'hand', say: ['On my count, then. Left foot first.'], end: ['Eleven carried today. All alive. All still sick.', 'One laughed so hard his stitches popped. We both needed that laugh.'], book: 'Velscour kept them alive but left them sick. The doctor has help now. Wenna\'s next delivery is to the kings in the Sea of Sand.' },
        { name: 'Ease his hands free', line: 'The doctor needs a rest. The patients will have to wait.', sign: 'keep', flag: 'l_emmet_sat', say: [['it', 'You pry his fingers loose, one by one.'], 'Look at that.', 'I\'d forgotten how long my fingers were.'], end: ['I sat down for a whole afternoon. There\'s a chair right by the beds.'], hour: 'Between rounds. I\'m learning to go home again.', book: 'Emmet let go of the handles. He walked back into the ward with both hands free. Wenna\'s next stop is the royal tombs in the Sea of Sand.' } ] } ],
    end: ['Eleven carried today. All alive. All still sick.', 'One laughed so hard his stitches popped. We both needed that laugh.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Other End', slot: 'gloves', text: 'Two handles, worn to the shape of a hand. Not of his.' } },
    hour: 'Between rounds. Not Thursdays. That\'s when we count the legs.', after: ['Left foot first. That patient still asks after you.'],
    book: 'Velscour kept the dying alive. Emmet still has four hundred patients and eleven beds.' },

  // ================================================================ 4. The Sand: does he never refuse?
  // Ten kings are too polite to lie down first, and ten servants are walled in until they do.  Leaves: a laugh that goes dry. A farce among the dead, and who pays for it.
  // True: each was to be the last, so none of them can go first.  Believed: ten tombs with ten curses.
  { id: 'l_last', name: 'After You', by: 'wenna_tolliver', at: ['red_canyon_tombs', 'pyramid_khepra', 'caravan_road'], home: true, need: { after: ['l_handles'] },
    offer: ['Ten kings wrote to Velscour. Same day. Same seven words.', 'I thought it was one vain bastard with ten seals.', 'All ten got a reply, but the kings are out of their tombs.', 'Try the first two coffins. I won\'t go in. The lids keep whistling.'],
    yes: 'Leave the royal post', no: 'Let them collect it',
    steps: [
      { do: 'find', what: 't_sarcophagus', n: 2, where: 'way', as: 'lay', label: 'Lay letters on the coffins ({n}/{of})', lines: ['Someone scratched AFTER YOU inside the lid.', 'Another empty coffin. Someone coughs inside the wall.'] },
      { do: 'meet', who: 'cup_man', where: 'side', label: 'Speak to the cup bearer', lines: [['it', 'Bricks up to his ribs. His wine sits level in the cup.'], 'My king promised I could leave once he lay down.', ['hero', 'How long have you been here?'], 'My wife was expecting. I imagine the baby\'s walking by now.', ['it', 'Ten niches. Ten cups.']] },
      { do: 'letter', hand: 'neat', from: 'Ten kings, ten seals', label: 'Read what the kings wrote', text: 'Let me be the last to die.', back: 'You shall be. V.' },
      { do: 'listen', who: ['king_ones', 'king_twos'], where: 'far', label: 'Listen to the kings at the grave', lines: [['king_ones', 'Your grave, Your Majesty. After you.'], ['king_twos', 'Impossible. I have a royal guarantee I\'ll die last.'], ['king_ones', 'I have the very same guarantee.'], ['it', 'They bow. A head drops into the grave. Both kings demand a recount.']] },
      { do: 'slay', foe: 'grave_lord', name: 'King Ankaru the Courteous', title: 'After you', trait: 'polite', where: 'side', size: 1.35, label: 'Knock King Ankaru into his grave', rise: 'I insist you go first! Feet first, if necessary!', fall: 'You ill-bred son of a... Oh. Feather pillows.', then: [['it', 'A brick falls loose. The cup bearer steps out into the sun.'], ['it', 'His cup stands on the top step. Full to the brim.']] } ],
    end: ['Any luck with the post?', ['hero', 'I put a king to bed. Got a servant out of the wall.'], 'Ten kings. Each guaranteed to die last.', ['hero', 'Will Velscour grant anything you ask?'], 'So far. I keep hoping for a refusal.', 'He questioned one request. Ask Marrin Teague at Ninth Bell.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Let Me Be the Last', slot: 'ring', text: 'The seal of one of ten kings. All ten were cut by one man, on one day. He is said to have asked whether they had spoken to each other.' } },
    after: ['Ten kings bowed as I passed. Had to kick a head out of my way.'],
    book: 'Ankaru lay down long enough to free his cup bearer. Now he\'s back on his feet telling the others how comfortable it was.' },

  // ================================================================ 5. The Seas: does he know what he is doing?
  // A woman who asked the sea for one man and got everything back would like to write again.  Leaves: whichever one does, one goes down that stair more quietly. The choice of the first half.
  // True: he asked her whether she was sure. She was angry, and she was. She means to give back everybody else's.  Believed: she wants to take back a mistake.
  { id: 'l_sure', name: 'Everything', by: 'marrin_teague', at: 'ninth_bell', need: { after: ['l_last'] },
    offer: ['My husband drowned nineteen years ago. Last night he came home for supper.', 'Coughed up a crab halfway through grace. We ate that, too.', 'I wanted my husband back. Now every drowned soul climbs my stairs.', 'Bring me dry paper. I\'ve got to put this right.'],
    yes: 'Bring Marrin dry paper', no: 'Wait until morning',
    steps: [
      { do: 'carry', what: 'l_scroll', name: 'the dry sheet', rule: 'whole', where: 'gate', at: ['wreckers_cove', 'dawnwake', 'gullwrack_light'], label: 'Get the paper through intact', lines: { up: ['One dry sheet in a biscuit tin. Even the biscuits have drowned.'], hurt: ['Water\'s getting in', 'Two corners gone', 'Mind the last dry bit'], out: ['A damp edge. Plenty of room to write.'], broken: ['Marrin will have to squeeze her words onto one dry scrap.'] } },
      { do: 'letter', at: 'ninth_bell', hand: 'neat', from: 'Marrin Teague, as it came back to her', label: 'Read Marrin\'s first request', text: 'He said he would be back for supper. That is nineteen years. I lay his place and my sister says it is not healthy. I do not want money. Let the sea give back what it took. Marrin Teague.', back: 'Everything? V.', own: 'Everything.' },
      { do: 'choose', title: 'Send Marrin\'s second letter?', at: 'ninth_bell', lines: [['it', 'One sentence costs her a whole candle.'], 'Read it to me. I can\'t look at it.', ['hero', 'Take the others back. Leave me mine.'], 'I know what I\'m asking. They\'ve got wives, too.'], opts: [
        { name: 'Burn the letter', line: 'All the drowned will keep coming to her door.', usual: true, sign: 'candle', say: ['I hoped you\'d do that. I think I did.', 'Best put the kettle on. They\'ll be here at nine.'], end: ['He wants salt on his fish. Nineteen years at sea and he wants salt.'], book: 'I burnt Marrin\'s second request. She opens the door to every sailor now. I need to find out how all this post gets to Velscour.' },
        { name: 'Post the letter', line: 'Ask Velscour to take back all the drowned except her husband.', sign: 'quick', flag: 'l_sent', say: ['Run. Before I ask you to bring it back.'], steps: [{ do: 'wait', places: 2, label: 'Finish areas for the reply ({n}/{of})' }, { do: 'letter', hand: 'red', from: 'By return of post, to Marrin Teague', label: 'Read Velscour\'s reply', text: 'Madam.\n\nI did ask.\n\nV.' }], end: ['He warned me. I wrote back in my own hand. Everything.', 'Pass me those bowls. We\'ll need the big table.'], book: 'Marrin\'s second letter changed nothing. She laid the table for everyone. I need to find out how all this post gets to Velscour.' } ] } ],
    end: ['He wants salt on his fish. Nineteen years at sea and he wants salt.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Penny Stamp', slot: 'ring', text: 'One word, by the same post. It was the dearest penny that anybody in Ninth Bell ever spent, and it was a wet year for pennies.' } },
    hour: 'After nine. Not Thursdays. Thursday is fish, and they get upset.', after: ['I listen for him on the stairs. I know his squelch now.'],
    book: 'Marrin has a tableful of sailors every night at nine.' },

  // A captain has filled six days of the week, and wants to know what is wrong with the seventh.  Leaves: one laughs three times, and then sits down on a floor. A comedy that ends under a table.
  // True: it was a Thursday on which they had promised him relief.  Believed: people are lazy.
  { id: 'l_thursday', name: 'Nobody Can Do Thursdays', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['l_name', 'h_relief'], after: ['l_sure'] },
    offer: ['Monday, full. Twice over. I could invade a small country on Monday.', 'Thursday, nobody. I\'ve asked every living soul.', 'Tried the dead. One sent a note excusing himself on grounds of death.', 'Find out why nobody will sign that row.'],
    yes: 'Ask about Thursday', no: 'Try a Friday',
    steps: [
      { do: 'listen', who: ['folk_gorm', 'folk_bess'], label: 'Listen to Bess and Gorm', lines: [['folk_bess', 'Thursday\'s my baking day. Friday\'s rye has to rest.'], ['folk_gorm', 'I count the gate twice on Thursdays. The totals never match.'], ['folk_bess', 'Last week you put down two and a hand.'], ['folk_gorm', 'It waved first, Bess. That\'s a visitor.']] },
      { do: 'meet', who: 'folk_odo', label: 'Ask Odo about the empty row', lines: ['Try watching the captain when somebody offers.', 'He covers Thursday with his hand. Where would you put the pen?'] },
      { do: 'stay', who: 'npc_captain', sec: 20, label: 'Stay with Captain Vane', lines: ['My regiment held the keep four days. Relief due Thursday.', 'Thursday came. They sent us a letter.', ['it', 'Vane ducks under his table. There\'s a blanket down there. A tin cup.'], ['it', 'You sit on the floor beside him.']] },
      { do: 'choose', title: 'Vane\'s hand covers Thursday', lines: [['it', 'He\'s rubbed the cloth white over that one row.']], opts: [
        { name: 'Rest your hand beside his', line: 'Wait with him. He can move when he\'s ready.', usual: true, sign: 'hand', say: [['it', 'He shuffles along the floor to make room.']] },
        { name: 'Gently lift his hand', line: 'Show him the empty space.', sign: 'turn', say: ['Still blank. Been saving it for the men who never came.'], book: 'Vane cups his tea in both hands. Thursday\'s there for anyone to sign now.' } ] } ],
    end: ['Leave the space. They\'ll be here any minute.', ['it', 'His voice carries clear to the back of a keep that fell years ago.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Blanket for the Dog', slot: 'shoulders', text: 'It lives under the captain\'s table, with a cup and a candle end. He has no dog.' } },
    who: 'folk_odo', hour: 'Fridays, from the first bird. Somebody should be there when he comes out.', after: ['Six days covered. Better than most garrisons I\'ve seen.'],
    book: 'Reinforcements never came for Vane\'s regiment. He still leaves them a place on Thursday.' },

  // ================================================================ 6. The Deep: who carries the letters?
  // One of the twelve mail bags on the Express is always warm, and at the bottom of it lies something for you.  Leaves: one looks up. A train story.
  // True: it is prayers. All of it goes up to the same address.  Believed: somebody is sleeping in the bag.
  { id: 'l_rail', name: 'The Warm Bag', by: 'wenna_tolliver', at: ['blackwick_junction', 'stiltwick'], need: { after: ['l_sure'] },
    offer: ['The post goes by rail from here. Twelve bags on the Iron Express.', 'The twelfth bag\'s warm. The manifest says it\'s empty.', 'I sat on it yesterday. It asked me nicely to get off.', 'Stop the train. Find out what we\'re sending up to Velscour.'],
    yes: 'Search the mail car', no: 'Let the train pass',
    steps: [
      { do: 'guardian', at: 'iron_express', label: 'Stop the Express and search the mail car', then: [['it', 'Eleven cold bags. A dozen voices whisper inside the warm one.'], ['it', 'Prayers. Some are still being spoken.'], ['it', 'Let the milk come in. Let him miss. Please let it be quick.'], ['it', 'At the bottom, a blank page. Two words in red ink. And you?'],
        ['hero', 'Gribb, why does Velscour get people\'s prayers?'], ['gribb', 'I asked the same thing. They sent me a little rubber stamp.'], ['hero', 'What does it say?'], ['gribb', 'Forward to Velscour. I\'ve worn out three.'], ['it', 'One old envelope has come back answered. It is addressed from Hangmans Gorge.']] },
      { do: 'letter', at: 'iron_express', hand: 'neat', from: 'O. Quill, stationmaster', label: 'Read the stationmaster\'s letter', text: 'At fourteen minutes past six on the ninth the relief train came into Hangmans Gorge eleven minutes late, because the driver had stopped for a man with a broken cart. There were two hundred on the bridge. I have worked out what eleven minutes are. Let the trains never be late again. O. Quill, stationmaster.', back: 'They will not stop for anything. V.' },
      { do: 'choose', at: 'iron_express', title: 'What becomes of the prayers?', lines: [], opts: [
        { name: 'Send the bag on', line: 'Every prayer in it will reach Velscour.', usual: true, sign: 'hand', say: [['it', 'The sack strains towards the engine. It knows the way.']] },
        { name: 'Empty it over the gorge', line: 'Keep the prayers from Velscour. They may never reach anyone.', sign: 'turn', flag: 'let_fly', say: [['it', 'The prayers scatter like starlings. One poor sod just wants his piles cured.']], end: ['Loose prayers? I\'ll need a wider ledger.', 'A village downwind got rain. First time in years. Nobody signed for it.', 'If you want to trace a prayer, try Ingrith in Bellmourn.'], book: 'I scattered the prayers over the gorge. A few came true without Velscour, a little late and very small.' } ] },
      { do: 'meet', who: 'wenna_tolliver', at: ['hollowmere_halt', 'infernal_forge'], label: 'Tell Wenna about the prayers', lines: [['hero', 'That bag was full of prayers. All bound for Velscour.'], 'Wrong address. Someone\'s forwarding them.', ['hero', 'He left a blank page for me. Asked what I want.'], 'He wants you to ask him for something. Everybody does eventually.'] } ],
    end: ['By the time that train got moving, we\'d lost a whole night.', 'By morning most of them had sorted it out on their own.', 'Hear those bells? Ask Ingrith in Bellmourn where her prayers went.'],
    pay: { gold: 2, xp: 3, thing: { name: 'Mailbag Number Twelve', slot: 'shoulders', text: 'Empty, and still warm. If you hold it to your ear, somebody asks for rain, and somebody next door asks for none.' } },
    after: ['I hang the bags up by the straps now. No sitting.'],
    book: 'Someone sends prayers to Velscour by train. He even left a blank page in the mail car for me.' },

  // ================================================================ 7. The Peaks: who is he?
  // A bell-warden wants to know what the dead do all night who can hear nothing but her.  Leaves: one lies on one's back and cannot swallow. A ghost story, in snow.
  // True: she wrote that they had only to look up. Now they lie on their backs and look up.  Believed: they lie awake because they are damned.
  { id: 'l_hear', name: 'They Had Only to Look Up', by: 'ingrith_hallow', at: 'bellmourn', home: true, need: { after: ['l_rail'] },
    offer: ['SPEAK UP! Forty years in a bell tower will do that.', 'When we burned, Phobos took our alarm bells for wedding bells.', 'I asked Velscour to make them hear. Now even their dead can hear us.', 'Read my letter. Then go see what I\'ve done to them.'],
    yes: 'Inspect the ice', no: 'I can\'t leave yet',
    steps: [
      { do: 'letter', hand: 'neat', from: 'Ingrith Hallow, Bell-Warden', label: 'Read Ingrith\'s plea in the belfry', text: 'We rang for three days. They could see the smoke from there, they had only to look up. They thought it was a wedding. I have rung for forty years and I do not ask to be thanked. Let them hear us. Ingrith Hallow, Bell-Warden.', back: 'They will hear nothing else. V.' },
      { do: 'follow', at: ['frozen_ossuary', 'white_waste'], label: 'Follow the frozen dead ({n}/{of})', signs: [['p_ice_a', 'A man lies under the ice, eyes wide open.'], ['p_ice_b', 'A woman holds her hat against her chest. Her head tips back.'], ['p_ice_a', 'A whole row of faces. All turned the same way.']], then: [['it', 'Every one of them is looking up.']] },
      { do: 'stay', what: 'p_ice_b', where: 'side', sec: 16, pose: 'lie', label: 'Lie beside the frozen dead', lines: ['Cold works through your back. Above you, a sky full of stars.', 'One of the dead shifts along to give you room.', ['hero', 'I can hear the bell through the ice.']] } ],
    end: ['Tell me. What are they doing out there?', ['hero', 'Looking up. All of them.'], 'That\'s what I wrote. All they had to do was look up.', 'What sort of bastard grants a wish like that?', 'Talk to Lisandra here in Bellmourn. She knew him before the bells.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Beeswax, for the Ears', slot: 'helm', text: 'Every ringer in Bellmourn has two plugs of it. Hers are as good as new.' } },
    after: ['I go easy on the rope now. They heard me the first time.'],
    book: 'The dead hear Ingrith\'s bells through solid ice. She sent me to a seamstress who knew Velscour when he was young.' },

  // A woman who mends coats was engaged once, to the one you are going to kill.  Leaves: from here on one hates him differently. The middle of the story, told with pins in the mouth.
  // True: all of it, and that she keeps something back.  Believed: she is an old woman with a cousin.
  { id: 'l_coat', name: 'A Long Engagement', by: 'folk_lisandra', at: 'bellmourn', home: true, need: { after: ['l_hear'] },
    offer: ['Hold still. Who mended this coat? A smith?', ['hero', 'He was very proud of it.'], 'I can tell. He\'s riveted the bloody sleeves.', 'Bring me thread from three good coats. Their owners are past caring.'],
    yes: 'Gather thread for Lisandra', no: 'I\'ll keep the rivets',
    steps: [
      { do: 'take', what: 'good thread', n: 3, at: ['white_waste', 'frozen_ossuary'], label: 'Take thread from the fallen ({n}/{of})' },
      { do: 'stay', who: 'folk_lisandra', at: 'bellmourn', sec: 44, label: 'Stay while Lisandra mends your coat', lines: ['Found an ear in your lining. Yours? No? I\'ll keep it for a pattern.', 'Arms up. Ingrith says you\'re going to see Velscour.', ['hero', 'I\'m going to kill him.'], 'An altar mark on each wrist. He\'ll be expecting you.', ['hero', 'How do you know what he expects?'], 'Hold still, love. This bit\'s hard to get through.', 'I was going to marry him.', 'There was a door to hold shut. Someone had to sit against it overnight.', 'Twelve lords argued over who should sit. My lad got tired of waiting.', 'He was twenty-six. He said, "Let it be me."', 'Hung his good coat on a hook. Promised he\'d be back for breakfast.', ['hero', 'Who took the next watch?'], 'Nobody. I kept his eggs warm till noon.'] } ],
    end: ['A thousand years he\'s sat there. He\'s had time to learn better.', ['hero', 'That doesn\'t change what he\'s done.'], 'I know. I still mend his coat.', ['it', 'She bites the thread clean through. Her hands are shaking.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Your Coat, Mended', slot: 'chest', text: 'New hem, new collar, and a loop sewn in at the neck, so that it can be left on a hook. She would not hear of leaving out the loop.' } },
    hour: 'She would rather not say.', after: ['Hang your coat where you\'ll see it on your way out.'],
    book: 'Lisandra\'s fiancé volunteered to hold a door shut for one night. A thousand years later, Lord Velscour is still in that chair.' },

  // ================================================================ 8. The Marches: what happens to whoever gets to the top?
  // An old soldier in a boy's coat wants to fetch his brother out of the wire, where he has been since Monday.  Leaves: one's arms are empty. A war story, the shortest there is.
  // True: it was a Monday sixty years ago, and the war has gone on so that it should not have been for nothing.  Believed: the brother is alive.
  { id: 'l_wire', name: 'Since Monday', by: 'tam_fallow', at: ['no_kings_land', 'red_badlands', 'ashen_wastes'], need: { after: ['l_coat'] },
    offer: ['Has the ceasefire started?', ['hero', 'The guns are still firing.'], 'Right. Then I\'ll need cover.', 'My brother\'s caught in that wire. See the hand? Since Monday.', 'Yes, sixty years ago. Still my brother.', 'Keep them back while I cut him loose.'],
    yes: 'Cover Tam', no: 'Not under this fire',
    steps: [
      { do: 'hold', who: 'tam_fallow', where: 'way', sec: 45, label: 'Protect Tam as he cuts the wire', lines: ['That\'s his coat. Mind the buttons. Mum sewed them on.', 'One hand free. Come on, lad. Let go with the other.', ['it', 'Tam lifts the coat. A handful of bones tumbles into the grass.']] },
      { do: 'letter', hand: 'neat', from: 'Tam Fallow, his mark', label: 'Read the letter sewn into the coat', text: 'Sir. They say it is over tomorrow and the kings will shake hands. My brother is in the wire since Monday. I am not clever. Only let it not have been for nothing. Tam Fallow, his mark. Written for him by the chaplain.', back: 'Then it had better go on. V.' },
      { do: 'lead', who: 'tam_fallow', to: 'gate', label: 'Escort Tam and his brother to safety', lines: { up: ['You carry his coat. I\'ll take him.'], on: ['I asked Velscour to make my brother\'s death mean something.', 'So he made sure the war never ended.'], fear: 'Get your head down, lad!', out: ['By that thorn. We used to eat our rations there.', 'You take his feet. I\'ll...', 'He was heavier the day he was born.'] } } ],
    end: ['Should\'ve asked for a spade. Just a bloody spade.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Coat of a Boy of Eighteen', slot: 'chest', text: 'Both of them had one. The sleeves of this one were never let out.' } },
    hour: 'Tuesdays. By then it is not Monday any more.', after: ['Thought the guns might stop when I cut him down.'],
    book: 'Tam buried his brother. Sixty years of war over a single line in a letter. The guns are still firing.' },

  // An old soldier writes once more, so short that nobody can take it wrong, and you post it for him.  Leaves: one looks at one's own hands. The blow.
  // True: there is nothing that cannot be taken wrong by somebody who enjoys it.  Believed: this time it will work.
  { id: 'l_over', name: 'Three Words', by: 'tam_fallow', at: 'no_kings_land', need: { done: ['l_wire'] },
    offer: ['Wrote to Velscour again. Chaplain checked every word.', 'Three words to end a war. Even he can\'t twist these.', 'Will you post it at the crossroads? I can\'t leave my brother yet.'],
    yes: 'Post Tam\'s letter', no: 'Don\'t risk it, Tam',
    steps: [
      { do: 'carry', what: 'l_scroll', name: 'three words', rule: 'whole', where: 'gate', label: 'Keep the letter intact until you post it', lines: { up: ['"Let it stop." The ink comes away on your thumb.'], hurt: ['Blood on the edge', 'A stain across the seal', 'The words are still legible'], out: ['A tug from inside the box. The letter slips out of your hand.'] } },
      { do: 'wait', places: 1, label: 'Finish areas for Tam\'s reply ({n}/{of})' },
      { do: 'letter', hand: 'neat', from: 'Tam Fallow, his mark', label: 'Read Velscour\'s answer', text: 'Sir. Let it stop. Tam Fallow, his mark.', back: 'For you, certainly. V.', more: 'Someone took care to keep the reply spotless.' },
      { do: 'find', what: 't_gravestone', where: 'side', as: 'touch', label: 'Bring the reply to Tam at the thorn', lines: ['Tam sits beside the grave, cap in hand. No breath in the cold.'], then: [['it', 'You touch his cheek. The guns thunder on behind you.']] } ],
    end: [['it', 'A spade rests against the thorn. Delivered with the letter.']],
    pay: { gold: 2, xp: 3, thing: { name: 'You Will Want This', slot: 'weapon', text: 'A good ash spade, sharpened. That was all that it said, on the label round the handle, in red.' } },
    hour: 'Mondays. I\'ll be here with my brother.',
    book: 'Velscour ended the war for one man. I used the spade he sent to bury Tam beside his brother.' },

  // She who told you to go home tells you why, on the ground, because she would rather you practised on the ground.  Leaves: one does not want to win. A confession and a duel.
  // True: she sat there for one hour, forty years ago, and answered one nice letter.  Believed: she is a coward, or his.
  { id: 'l_hour', name: 'One Hour', by: 'averil_stroud', at: ['field_of_standards', 'gaol_marches', 'cinderhold'], need: { after: ['l_wire', 'l_over'] },
    offer: ['Sit with me. Here, on the ground. It\'s safer.', 'You deserve to know why I drew on you in the Vale.'],
    yes: 'Hear Averil out', no: 'Not now',
    steps: [
      { do: 'stay', who: 'averil_stroud', sec: 40, label: 'Sit with Averil', lines: [{ if: 'rose_glove', who: 'hero', say: 'A woman in the Hollow sent this. Left hand.' }, { if: 'rose_glove', who: 'it', say: 'She eases the glove over the thorns. A perfect fit.' }, 'At the top, Velscour offered me his chair.', 'I sat. He walked a lap of the room. He laughed like a boy.', 'I opened the first letter. A gardener wanted a favour.', 'Please let the roses do well this year.', ['it', 'She opens her left hand. A thorn comes straight through her palm.'], 'By noon the roses had grown through every house in Thornwall.', { if: 'l_over', say: 'You thought you were helping Tam when you posted that letter.' }, ['hero', 'How long were you in the chair?'], 'One hour.', 'A cruel soul might sit there and do nothing.', 'A kind one will reach for the next letter.'] },
      { do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.05, limp: true, label: 'Duel Averil to pass', lines: { rise: 'A broken leg will keep you out of that chair. Forgive me.', win: ['I\'ll be waiting at the top, then.', 'God, I hate stairs.'], lose: ['That\'ll heal if you rest it. Go home.', 'You mean to climb on it anyway, don\'t you?'] } },
      { do: 'find', what: 'p_briar', where: 'side', as: 'take', label: 'Examine the rose Averil left', lines: ['Cut on a slant. Rosette cuts the roses in the Hollow the same way.'] } ],
    end: [['it', 'A trail of clipped thorns leads uphill.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Rose, in Water', slot: 'amulet', text: 'It has roots already. It is really doing very well.' } },
    book: 'Averil sat in Velscour\'s chair for an hour. One wish destroyed Thornwall. She\'ll try to stop me again on the last stair.' },

  // ================================================================ 9. Phobos: what does he want with me?
  // In a city where nobody may do anything, every door opens for one person, and a swordsman has been told to lose.  Leaves: one would like to be stopped. A city that is very kind.
  // True: there is a standing order that you are to get to the top in good health.  Believed: luck.
  { id: 'l_through', name: 'To Be Let Through', by: 'wenna_tolliver', at: ['marches_gate', 'cinder_quarter', 'rookeries'], home: true, need: { after: ['l_hour'] },
    offer: ['Did they check your papers at the gate?', 'Father carried mail here thirty years. They searched him down to his fillings.', 'Now they wave an armed exile straight through?', 'Have a look at the orders. I\'ll keep an eye out for the guard.'],
    yes: 'Check the gate orders', no: 'I like open doors',
    steps: [
      { do: 'follow', label: 'Follow the guards\' trail ({n}/{of})', signs: [['h_notice_board', 'Orders for the gate. Admit the exile. No inspection. Underlined twice.'], ['h_lamp_post', 'A line of lamps lights your path. The other side is pitch black.'], ['h_bench', 'A bed made up for you. On the pillow, a note in red. Still nothing?']] },
      { do: 'slay', foe: 'uc_footman', name: 'The Officer of the Gate', title: 'Has orders to lose', trait: 'loses', where: 'far', size: 1.3, rise: 'Bow. Miss. Fall down. I was a bloody fencing master!', fall: 'Put down that I let you! Put that bit in!', label: 'Defeat the officer under orders to lose', then: [['it', 'His sword is blunt. Someone filed down the point.'], ['it', 'His orders list two names. Beside yours, deliver unharmed. Beside his, expendable.'], ['it', 'The guards applaud. One offers to sew him back together.'],
        ['velscour', 'You see, Gribb? They\'d die for me.'], ['gribb', 'Yes, my lord. Shall I tell them they can stop now?']] },
      { do: 'letter', hand: 'official', from: 'Minutes of the Council of Phobos', label: 'Read the orders tucked in his hat', flag: 'l_minutes', text: 'Eleven votes to none: we ask the Lord to make this city safe. The clerk asked: from what? The clerk was asked not to write that down.', back: 'Safe it is. I have locked it. V.' } ],
    end: [['hero', 'The whole city\'s locked. I\'m the exception.'], 'He wants you at the top in one piece.', ['hero', 'Why send an army to lose to me?'], 'Imagine you\'ve sat in one chair for a thousand years. What would you want?', ['hero', 'Someone to take my place.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Not to Be Damaged', slot: 'legs', text: 'An official label, tied on with official string. It was meant for the knees.' } },
    after: ['I\'m still carrying your letter. Feels heavier every mile.'],
    book: 'Velscour wants a replacement. His guards have orders to lose to me. I wonder how many of my victories were gifts.' },

  // ================================================================ 10. The Sky: can nobody help?
  // Heaven asked for one evening off, and has not dared to look out since.  Leaves: one is more alone than before, and out of breath. A visit to people who are not at home.
  // True: heaven asked not to be asked; and the lamps in its cellar are the plan of a lock that was built for twelve.  Believed: there is somebody up here one can turn to.
  { id: 'l_evening', name: 'One Evening', by: 'wenna_tolliver', at: ['cloudbreak_cloister', 'pearl_gates', 'comet_road'], home: true, need: { after: ['l_through'] },
    offer: ['Passed a crow on my way up. Poor bugger was walking.', 'Remember the prayers in the mail car? Here\'s the forwarding address.', 'Heaven itself wrote to Velscour. Signed with a feather.', 'Knock on that statue. I want to know what they asked him for.'],
    yes: 'Knock on the statue', no: 'They will be busy',
    steps: [
      { do: 'find', what: 't_angel_statue', where: 'way', as: 'touch', label: 'Knock on the stone angel', lines: ['Both stone hands cover her ears. Behind the window, a wing stirs.'] },
      { do: 'meet', who: 'window_angel', where: 'side', label: 'Speak to the angel at the window', lines: ['Has evening come yet?', ['hero', 'It\'s still light.'], 'We asked him for one quiet evening. We could hear every prayer at once.', 'We said, "Let them ask somebody else." He\'s heard them all since.', 'Tessariel came begging for help. Go below. She left a model of her lock.'] },
      { do: 'rota', where: 'far', lamps: 12, sec: 42, flag: 'l_plan', label: 'Light the lamps before they fade ({lit}/12)', lines: { up: [['it', 'A green spark flares. Twelve lamps surround it. Each flame lasts a breath.']], out: [['it', 'At best you kept {best} burning. The lock needs all twelve.'], ['it', 'Twelve chains cut into the wall. A different hand holds each one.'], ['hero', 'One hand per chain. The chair\'s in the middle.']] } } ],
    end: ['Can we count on heaven?', ['hero', 'They sent Velscour our prayers so they could sleep.'], 'What\'s that you\'ve sketched?', ['hero', 'Tessariel\'s lock. This is what holds the door shut.'], 'Twelve hands. And Velscour has two.', ['it', 'Wenna folds the drawing carefully and hands it back.'], 'Bring this to the Contract Archive. It\'s time you saw what you signed.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Feather, Unsigned', slot: 'helm', text: 'It came with the letter. It is very white, and has been bitten all along the edge.' } },
    after: ['Next time I need help, I\'ll yell out the window.'],
    book: 'Heaven sent our prayers to Velscour. Tessariel designed her lock for twelve people. How has one man held it so long?' },

  // ================================================================ 11. Hell: who laid me on that altar?
  // In the archive where every yes is filed there is a drawer full of Tuesdays.  Leaves: silence. The question of the first chapter, answered.
  // True: I did.  Believed: they did it to me.
  { id: 'l_hands', name: 'Four Hands', by: 'wenna_tolliver', at: 'contract_archive', need: { after: ['l_evening'] },
    offer: ['Velscour keeps every bargain he\'s ever made in this archive.', 'My father brought one up from the Hollow. Tuesday, the day the count fell.', 'Your mark on the original proves your name. Then I can give you that letter.', 'Get past the keeper and check the drawers. They\'re filed by day.'],
    yes: 'Find Tuesday\'s contract', no: 'I\'m not ready',
    steps: [
      { do: 'guardian', label: 'Defeat the archive guardian' },
      { do: 'find', what: 'v_ink_desk', n: 4, where: 'end', as: 'open', label: 'Search the contract drawers ({n}/{of})', lines: ['Sunday. The smell of candle wax.', 'Monday. Half the requests are for one more day.', 'Thursday. The handle is still wrapped in paper.', 'Tuesday. The drawer slides open at your touch.'] },
      { do: 'letter', hand: 'contract', from: 'The Archive of Signatures, under Tuesday', label: 'Read the Hollow\'s contract', text: 'To the Lord at the Top, from Edric, King of a Country, at present staying with friends. Sir. They have drawn lots here for your altar, and it has come out Philip, who is six. I am told that it is an honour. I am told so by people who did not draw it. You will know, as a man of position, that one has other people for this. Kindly take one of them. I do not mind which. I enclose a ring. Edric R. He does not like the dark. If it cannot be helped.', back: 'Sir. With pleasure. Anybody who says the words. I return the ring. It is glass. V.', own: 'Let it be me.', mine: true, coal: 'and let them come back. pleaSe. PIP.', more: 'Charming. Granted. V.', then: [['it', 'Beneath "Let it be me" is the stroke you drew on Vane\'s cloth.'], ['hero', 'That\'s my mark. I took Pip\'s place.']] },
      { do: 'meet', who: 'wenna_tolliver', where: 'end', label: 'Show Wenna the mark', lines: [['it', 'Wenna compares the stroke to the seal. She reads your old name aloud.'], ['it', 'You hear it just before the bell rings. You remember how to spell it.'],
        ['gribb', 'Sorry about the bell. Shall I read that name out for you?'], ['hero', 'No. I heard her.'], 'Special delivery. I\'ve carried this since the day you died.', 'Damn. I lean to one side without it.'] },
      { do: 'letter', hand: 'red', from: 'To the one who said it', label: 'Read Velscour\'s letter to you', text: 'I have waited for somebody to offer for longer than you would believe. I shall keep the chair warm. Do not hurry; I have found that people are better company when they have had a walk. You will want a coat. V.' } ],
    end: ['He\'s kept that chair warm for you.', ['hero', 'He signed Pip\'s wish, too. I keep coming back.'], 'He\'ll have to let you out. Even if you sit. It\'s in writing.', 'Go home. Ask the smith what happened that night.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Return to Sender', slot: 'amulet', text: 'Let my girl never have to carry this. A. Tolliver. Under it, in red: Granted. And across them both, in her hand: not known at this address.' } },
    after: ['Thought I\'d stop after that delivery. Got up at dawn and packed my bag.'],
    book: 'Pip drew the lot. I took his place. He asked for me back in charcoal and Velscour signed it. Now death can\'t keep me. Neither can the chair.' },

  // A smith who cannot lie has not told you something since the first day, and may now.  Leaves: one is not all right, and then one is asked whether the boots are warm. The heart of it.
  // True: the buckles were open the whole night.  Believed: one was held.
  { id: 'l_tuesday', name: 'Tuesday', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['l_hands'] },
    offer: ['Hero! How are the boo...', ['hero', 'I know who wore the irons.'], ['it', 'Homunculus lays down his hammer. For once, the forge is quiet.'], { if: 'you_knew', say: 'You knew. All those little things we let slip. You worked it out.' }, 'I was supposed to chain you to that altar.', 'Sit by Gertrude a minute. I\'ll tell you what I did instead.'],
    yes: 'Sit by the anvil', no: 'Not today',
    steps: [
      { do: 'stay', who: 'npc_upgrade', sec: 34, label: 'Listen to Homunculus', lines: ['I put the catches inside. Only you knew how to open them.', 'I thought you\'d wait till dark, climb over the wall and run.', 'I hid bread out there. Your other boot, too.', 'At dawn I found you dead. The buckles were open, hero. All night.', 'You could\'ve walked away.', ['hero', 'Then they\'d have come for Pip.'], 'Aye. Took me a while to get that through my skull.'],
        then: [['hero', 'Why did everyone pretend I was a stranger?'], 'You made us promise. The altar takes your name and what you did.', 'If you came back, we were to let you start fresh.', 'You said, "If I remember, I might think I have to do it again."'] },
      { do: 'find', what: 'l_gaolers_key', where: 'side', as: 'close', label: 'Try the buckle behind the forge', lines: ['The catch clicks shut against your skin.'], then: [['it', 'Two fingers and it opens. No force at all.'], ['hero', 'You made good buckles.'], ['it', 'He turns to the fire before you see his face.']] },
      { do: 'meet', who: 'folk_pip', label: 'Speak to Pip', lines: ['I wrote on the paper with a bit of coal. I put please.', ['hero', 'I saw your letter, Pip.'], 'Did it work?', ['hero', 'I\'m here, aren\'t I?'], 'Good. I knew how to spell please.'] },
      { do: 'find', what: 'l_coffin_nail', where: 'house', as: 'read', label: 'Look into the house by the tannery', lines: ['Through a gap in the boards, you see a room you know.'], then: [['it', 'One bed. One chair. One clean plate, put away for morning.'], ['hero', 'I lived here. Three winters, and I ate alone.']] } ],
    end: ['How are the boots, hero?', ['hero', 'Warm. Both of them.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Other Boot', slot: 'boots', text: 'It stood behind the temple wall all winter, next to a loaf. He says that it was for the birds. It is a very good boot.' } },
    after: ['Glad they\'re warm. Been meaning to ask you that properly.'],
    book: 'I stayed on the altar for Pip. The smith had left me a way out. Tonight I found fourteen pots of supper on my step.' },

  // ================================================================ 12. The Castle: then what am I to do up there?
  // Behind the last grand door is a small one, and behind that a room with a narrow bed.  Leaves: it is unbearable, and nobody says so. A room.
  // True: he asked them. Once, politely, in the ninth week.  Believed: he never asked anybody for anything.
  { id: 'l_box', name: 'The Bottom of the Box', by: { thing: 't_arch_door', where: 'side', line: 'A servant\'s door stands ajar. There\'s lamplight under it.' }, at: ['throne_antechambers', 'last_stair'], need: { after: ['l_tuesday'] },
    offer: ['A narrow bed, still made. A shaving glass turned to the wall.', 'A box tied with blue ribbon. The top letters are in different hands.', 'At the bottom, a draft in an unsteady young hand. Signed Velscour.'],
    yes: 'Read Velscour\'s draft', no: 'It is not addressed to me',
    steps: [
      { do: 'letter', hand: 'neat', from: 'At the bottom of the box', label: 'Read his first request for relief', text: 'My lords. It is the ninth week. I am quite well. It was to have been the one night and I expect there is some difficulty with the roads. If one of you could come up, for an hour, so that I might stand up and see to a few things. There is no hurry. A Thursday would do. Your servant, Velscour.' },
      { do: 'find', what: 'l_scroll', where: 'side', as: 'read', label: 'Untie the bundle of replies', lines: ['Thirteen replies on costly paper. He even ironed the ribbon.'] },
      { do: 'letter', hand: 'lords', from: 'Twelve lords. One wrote twice. They all end the same way. We are all so very grateful.', label: 'Read the lords\' excuses', text: 'I was in my boots, dear boy. I was on the stairs.\nNothing would have given me more pleasure.\nYou should see my doctors.\nMy man will be with you directly.\nYou cannot imagine what my week is.\nI did not get your letter.\nI am saving myself for something bigger.\nI have asked my wife.\nI pray for you.\nI took it to be rhetorical.\nI thought that my brother had.\nI thought that my brother had. (Another hand.)\nI should only have been in the way.' },
      { do: 'choose', title: 'What will you leave on the hook?', lines: ['A clean sheet lies waiting for the next reply.', 'An empty hook by the door. Your coat has a loop sewn to fit.'], opts: [
        { name: 'Keep your coat', line: 'He might still come back for his own.', usual: true, sign: 'hand', say: [['it', 'You smooth a crease in the coverlet. It springs straight back.']] },
        { name: 'Hang up your coat', line: 'Leave him a sign that someone came.', sign: 'keep', flag: 'coat_left', pawn: 'chest', say: [['it', 'For a moment the room looks lived in.']], end: [['it', 'A draught climbs straight up the back of your shirt.']], book: 'I hung my coat where Velscour left his. From the chair he can see someone came at last.' } ] } ],
    end: [['it', 'A bed made for one night. The pillow hasn\'t a dent in it.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Ribbon', slot: 'ring', text: 'Blue once. It has been tied and untied until it is as thin as a hair, and somebody has ironed it.' } },
    book: 'Velscour asked the lords for one hour off. Every one of them wrote back to thank him. Nobody came.' },

  // An old captain looks at a drawing of the most dreadful prison in the world, and knows what it is.  Leaves: one wants to cheer, and to cry, and to find a pencil. The turn of the whole story.
  // True: twelve chains, twelve hands, by the hour; and every town has gone on doing its share without knowing.  Believed: somebody has to sit there.
  { id: 'l_rota', name: 'A Change of Watch', by: 'npc_captain', at: 'herrington_hollow', home: true, need: { done: ['l_tuesday'], after: ['l_box'] },
    offer: ['Give me that drawing. Twelve chains holding back one door.', 'Put the cloth under it. See where each chain ends?', ['hero', 'Those are our towns.'], 'Every one stands watch, and nobody remembers why.', 'It\'s a duty roster. Spread the map out. We\'ll try a change of watch.'],
    yes: 'Help Vane test his plan', no: 'Give me a moment',
    steps: [
      { do: 'stay', who: 'npc_captain', sec: 26, label: 'Study the map with Vane', lines: ['The Hollow listens at the well. Stiltwick answers when something knocks.', 'Bellmourn rings the bells. All these little habits keep the lock shut.', ['it', 'Vane sets a crumb on each town. The crumbs form a ring.'], 'He\'s had help for a thousand years. He never knew.', 'Now try your lamps again. This time I\'ll call the watch.'] },
      { do: 'rota', where: 'side', lamps: 12, held: true, label: 'Light the lamps with the watch ({lit}/12)', who: [['npc_upgrade', 'Nights. With Gertrude'], ['folk_bess', 'Before the bread'], ['folk_gorm', 'I am up anyway. I count'], ['folk_brina', 'When the horses are in'], ['folk_tobin', 'I do not sleep. I only lie there'], ['folk_odo', 'Fridays, from the first bird'], ['folk_rosette', 'While the dew is down'], ['folk_greta', 'After the washing-up'], ['folk_ulf', 'Any of them'], ['folk_zahra', 'While the soup stands'], ['folk_pip', 'After my tea'], ['folk_edric', 'Is there a chair? No. Of course not. One will stand']], lines: { up: ['A dozen lamps. Start lighting. We\'ll fall in behind you.'], out: [['it', 'Twelve flames hold steady. For the first time, your hands are empty.']] } } ],
    end: ['I asked for a hundred names. You gave me one stroke. Look at them now.', 'One hour each, twelve hands at a time. We can hold the chains.', ['it', 'Vane runs his thumb over the empty row, then rolls up the cloth.'], 'We\'ll sort out Thursday when we get there.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Pencil, Sharpened Both Ends', slot: 'offhand', text: 'He has had it since the keep. It was to have been for the names of the relief.' } },
    names: [['varrow', '...I have held... for two hundred years... an hour... is nothing...'], ['folk_edric', 'The hour before it gets light. One is awake.'], ['folk_pip', 'after my tea. pleaSe. PIP.']],
    book: 'The towns have been holding the lock all along. Vane\'s watch can take the chains together. Nobody needs to sit.' },

  // A woman who unpicks a sleeve every Friday reads the letter that was kept from her, and says what she has done.  Leaves: one is asked to forgive somebody, and does it by asking about a sleeve.
  // True: she has mended every one of us and sent us up, hoping that we would sit down.  Believed: she is only waiting.
  { id: 'l_sleeve', name: 'Nothing to Wear', by: 'folk_lisandra', at: 'bellmourn', need: { done: ['l_rota', 'l_coat'], after: ['l_box'] },
    offer: ['That\'s dust from his room on your sleeve. I know that colour.', 'Was his bed still made?', ['hero', 'Even the pillow.'], 'Did he ever write to ask for help?'],
    yes: 'Show her his request', no: 'Give her a minute',
    steps: [
      { do: 'give', who: 'folk_lisandra', what: 'the one from the bottom', label: 'Hand Lisandra the draft', lines: [['it', 'Lisandra holds the page at arm\'s length. She won\'t sit down.'], 'Nine weeks. They told me he was happy up there.', 'I\'d have gone up that very night.'] },
      { do: 'stay', who: 'folk_lisandra', sec: 26, label: 'Let Lisandra finish the sleeve', lines: ['You asked me once what those altars were for.', 'He needs a willing replacement. Those three words are how he finds one.', 'I\'ve mended every volunteer\'s cuffs. I could have warned them.', 'I kept thinking, if this one sits, my lad can finally come home.', 'His coat\'s been ready for years. I unpick a sleeve every Friday.'] },
      { do: 'choose', title: 'Will you let her finish?', lines: [['it', 'Her needle hovers over the last stitch of your cuff.']], opts: [
        { name: 'Let her finish the cuff', line: 'She can put her needle away and come with the watch.', usual: true, sign: 'hand', say: ['There. You can come back in it. I\'d like that.'] },
        { name: 'Leave one stitch undone', line: 'Give her a reason to expect you back.', sign: 'keep', flag: 'l_sleeve_open', say: ['Friday, then. Same time.', ['it', 'She puts your name in her book before you\'re out the door.']], book: 'Lisandra left one stitch open in my cuff. I\'ve an appointment on Friday. I\'ll have to come down those stairs.' } ] } ],
    end: ['A hundred floors to climb and I haven\'t a thing to wear.', ['it', 'She lifts the coat off its hook and folds it over her arm.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Thousand Years of Fridays', slot: 'ring', text: 'A thimble, worn through at the tip. She will not be wanting it this Friday.' } },
    after: ['A thousand years to think of what to call him. Late.'],
    book: 'Lisandra knew what waited for us. She kept quiet, hoping one of us would take his place. This time she\'s bringing his coat.' },

  // For the third time somebody stands in the way, and this time she has a hundred floors behind her.  Leaves: one breathes out. A duel that need not be fought.
  // True: nobody has ever told her that one need not sit.  Believed: either she falls, or you sit down.
  { id: 'l_stair', name: 'I Can Do an Hour', by: 'averil_stroud', at: 'last_stair', need: { done: ['l_rota'], after: ['l_hour', 'l_sleeve'] },
    offer: ['I promised you\'d find me here.', 'Nineteen climbers before you. Eleven sit by the Ashwardens\' fire.', 'Eight kept climbing. I dug every grave.', 'Please. Go home. Don\'t make me dig another.'],
    yes: 'Answer Averil', no: 'Not yet',
    steps: [
      { do: 'choose', title: 'How will you get past Averil?', lines: [], opts: [
        { name: 'Show her Vane\'s roster', line: 'Let her see who will hold the chains.', usual: true, sign: 'turn', flag: 'l_averil_hour', say: [['it', 'Averil traces the shifts on the cloth with one finger.'], { if: 'h_roses', who: 'it', say: 'She stops at a familiar hand. While the dew is down.' }, { if: 'h_roses', who: 'averil_stroud', say: 'Rosette. That\'s my little sister.' }, ['hero', 'We take the chains in shifts. Nobody sits.'], ['it', 'The point of her sword comes to rest on the step.'], 'One hour cost me a city. This time I\'ll have help.', 'I can give you an hour.'] },
        { name: 'Challenge her', line: 'Fight for the right to pass.', sign: 'kill', flag: ['l_averil_hour', 'l_averil_hurt'], steps: [{ do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.1, label: 'Duel Averil on the last stair', lines: { rise: 'I wanted to see you walk away.', win: ['Wait. What\'s that on the step?', ['it', 'She sits down hard and spreads the tablecloth across her knees.'], 'You brought a whole watch and led with your fist?', 'Put me down for half an hour. That\'s all this wrist can take.'], lose: ['Stay down. Please. Just this once.', ['it', 'The cloth slips from your pack. She catches it in her good hand.'], 'A roster? You could have shown me that before we drew.', 'Give me half an hour. I\'ll use the other hand.'] } }], hour: 'Half an hour. My good wrist will hold.', book: 'Averil saw the watch list after our duel. She\'s taking half an hour on a chain, bad wrist and all.' } ] } ],
    end: [['it', 'Averil clips a rose from her gauntlet and presses it into your hand.'], 'For Rosette. Tell my sister they\'re still doing well.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Way Up', slot: 'weapon', text: 'Hers. She has stood on every stair in the world with it, facing down. She says that you may as well have it facing the other way.' } },
    hour: 'An hour. I know to the second how long that is.', after: ['I\'ll take the third chain from the left. See you up there.'],
    book: 'Averil let me pass when she saw Vane\'s roster. For the first time in forty years, she\'s climbing the stairs herself.' },

  // An old captain has climbed a hundred floors to say a sentence that nobody ever said to him, and a chair has been kept warm.  Leaves: this is it. The end begins.
  // True: the chair cannot have you; a boy has seen to that, and it is in writing.  Believed: one may get up again.
  { id: 'l_end', name: 'Let It Be Me', by: 'npc_captain', at: 'last_stair', need: { done: ['l_stair'] },
    offer: ['The King lost his breakfast over the rail at ninety floors up.', 'Velscour sent us each a letter. Fine thick paper, every one.', 'We wrapped our sandwiches in them. Didn\'t bother opening them.', 'Smith\'s carrying his anvil. Apparently she can\'t be left alone.', 'The watch is ready. Get him up and we\'ll take the chains.', 'We\'ll be right behind you.', 'Always wanted to be the one who got to say that.'],
    yes: 'Enter the throne room', no: 'One more breath',
    steps: [
      { do: 'choose', at: 'throne_above', title: 'Velscour offers you the chair', lines: [['it', 'The buckle warms against your wrist.'], ['velscour', 'Gribb. Put me through to the exile.'], ['gribb', 'They\'re standing right in front of you, my lord.'], ['it', 'For the first time, you hear his voice without the hiss of the lens.'], ['velscour', 'Long climb, wasn\'t it? Come and sit down.']], opts: [
        { name: 'Show him the watch list', line: 'Refuse his seat. Trust the people who came with you.', usual: true, sign: 'turn', say: [['velscour', 'How thoughtful. You\'ve brought lunch. I do hope there\'s enough for one.'], ['it', 'He sees the crumbs. He hasn\'t read a single name.']] },
        { name: 'Take the seat', line: 'Find out if Pip\'s words can bring you back.', sign: 'keep', flag: 'l_sat', then: true, say: [['it', 'Warm leather closes round your wrists. There\'s a letter in your hand.']], steps: [{ do: 'letter', at: 'throne_above', hand: 'child', from: 'A button is enclosed', label: 'Read your first petition', text: 'Dear Sir, my granny coughs all night. Please make her stop so she can sleep. I can pay one button.', then: [['it', 'Your hand writes "Certainly" before you\'ve even decided what that would mean.'], ['it', 'It takes both hands to put the pen down.'], ['it', 'The chair tightens its grip. Then the leather splits.'], ['it', 'Above the door, Pip\'s charcoal scrawl. And let them come back.'], ['velscour', 'Ah. The small print.']] }] } ] },
      { do: 'guardian', at: 'throne_above', names: true, label: 'Force Velscour from the chair' } ],
    end: [['it', 'In the quiet, somewhere far down the stair, somebody unwraps a sandwich.']],
    pay: { gold: 4, xp: 4, thing: { name: 'The Hook by the Door', slot: 'amulet', text: 'It held nothing for a thousand years. Your coat has a loop. It fits.' } },
    book: 'Velscour stood up. We held the door. He read every name. Then he said he\'d have done Thursdays.' },

  // ================================================================ after it
  // A town that never once asked you to supper has taken the nails out of a door.  Leaves: one is home. The quietest quest of all.
  // Nobody forgives anybody in a speech. There are not enough chairs.
  { id: 'l_supper', name: 'Supper', by: 'folk_greta', at: 'herrington_hollow', need: { done: ['l_end'] },
    offer: ['We\'ve pulled the nails out of your door. Took all morning.', { if: 'nail_out', say: 'Fifty-seven. Somebody beat us to the smallest one.' }, { if: 'nail_in', say: 'Fifty-nine. We saved yours for you.' }, { if: 'nail_left', say: 'Fifty-eight. We each had to pull our own.' }, 'We owe you three winters of invitations. Can we start with supper?', 'We pushed the tables together. We\'re short one chair.', 'It\'s your house. We\'d like you at the head of the table.'],
    yes: 'Bring the last chair', no: 'Give me a moment',
    steps: [
      { do: 'carry', what: 'h_bench', name: 'a chair', both: true, where: 'gate', to: 'house', label: 'Carry the chair to your house', lines: { up: ['Tobin\'s chair. He insists he eats better standing up.'], out: ['You can hear them laughing through your front door.'] } },
      { do: 'find', what: 'none', where: 'house', as: 'open', label: 'Open your front door', lines: ['The hinges drip oil. Everyone brought a can.'] },
      { do: 'stay', who: 'folk_bess', sec: 44, feast: ['folk_bess', 'folk_edric', 'folk_ulf', 'folk_pip', 'folk_zahra', 'folk_gorm', 'folk_greta', 'folk_tobin', 'folk_hilda', 'folk_marta', 'folk_dain', 'folk_hale'], label: 'Join the Hollow for supper', lines: ['The dark loaf\'s yours. It always was.', ['folk_edric', 'Room for a king? I can sit on the floor if need be.'], ['folk_edric', 'Good heavens. This stool has knees.'], ['folk_ulf', 'Ulf, Your Majesty. And you\'re sitting on my lunch.'], ['folk_pip', 'When I\'m king this can be my castle. Can I come in?'], ['hero', 'Pip, you\'re always welcome here.'], ['npc_upgrade', 'A paladin doesn\'t cry. I\'m rusting.'], ['folk_zahra', 'Then go rust over there. I\'ve salted the soup.'], ['folk_gorm', 'Sixty. Counted twice. All sixty home.'],
        ['gribb', 'I\'m sorry. I meant to turn it off. It sounded nice in there.'], ['hero', 'Gribb, have you eaten?'], ['gribb', 'No. I usually wait till he\'s finished.'], ['hero', 'Bess, one more plate. We can send it with Wenna.']] } ],
    end: [['it', 'Tobin looks up as you take your place.'], ['folk_tobin', 'New face. Try to keep it.'], ['it', 'One startled laugh. Then the whole street goes.']],
    pay: { gold: 3, xp: 3, thing: { name: 'One Plate', slot: 'offhand', text: 'For years it sat in the cupboard. Now it\'s in the sink with all the others. Nobody can tell which one it is.' } },
    names: [['folk_greta', 'Tuesdays. I should like it to be Tuesdays.']],
    book: 'Sixty plates to wash, plus one for Gribb. The whole town stayed to help.' },

  // The watch holds, but for one hour in the week, and one night the hero stands it.  Leaves: one is a little afraid, and content. A night watch.
  // True: what knocks only wants to know that somebody is in.  Believed: it wants to get out.
  { id: 'l_watch', name: 'Somebody Is In', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_supper'] },
    offer: ['We hold the chains in shifts now. The door stays shut.', { if: 'l_sat', say: 'You tried the chair. You\'ll know what a relief that is.' }, 'Things still slip through the cracks. That\'s the Breach.', 'One gap in the watch. Thursday. Will you take it tonight?', 'I\'ve found I can sleep again. I\'d like to see if it lasts.'],
    yes: 'Stand the Thursday watch', no: 'Not this week',
    steps: [
      { do: 'stay', what: 'v_lantern', where: 'side', sec: 40, knock: true, label: 'Keep watch and answer the knock', lines: [['it', 'No voices. No footsteps. Then, from the other side of the door...']], answer: [['hero', 'We\'re here.'], ['it', 'Silence. Once was enough.']] } ],
    end: ['How was your first watch?', ['hero', 'One knock. I answered.'], 'Same every time. Funny how I dread the nights when it\'s late.', 'You can\'t take every Thursday. I\'ll find someone to share it.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Empty Hour', slot: 'amulet', text: 'An egg timer from the kitchen of the Keep. It runs for exactly as long as one can bear.' } },
    after: ['A single hour short. I dream about it between snores.'],
    book: 'I stood the empty hour at the Keep. Vane has put the salt cellar on Thursday to cover up the gap.' },

  // Somebody has been at the captain's tablecloth, with ink.  Leaves: one puts the thing down and looks at the wall for a while. The last line of the story, and it is one word.
  // Nobody says anything about it. Nor should you.
  { id: 'l_ink', name: 'Red Ink', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_watch'], felled: ['unbound'] },
    offer: ['Someone\'s written on my tablecloth.', 'I was only gone long enough to put the kettle on.', 'Red ink. There\'s only one man I know who writes in red.'],
    yes: 'Inspect the tablecloth', no: 'Try salt',
    steps: [
      { do: 'find', what: 'l_scroll', as: 'read', where: 'gate', label: 'Check where the salt stood', lines: ['The salt cellar has been moved. There\'s a tidy little ring in the crumbs.'] },
      { do: 'letter', hand: 'red', from: '', label: 'Read the entry for Thursday', text: 'Thursdays.\n\nV.' } ],
    end: [['it', 'Vane reads the name twice. He sharpens his pencil and ticks the last box.']],
    pay: { gold: 4, xp: 4 }, names: [['velscour', 'Thursdays.']],
    book: 'Every hour covered.' },
].map((q) => ({ long: true, ...q }));
