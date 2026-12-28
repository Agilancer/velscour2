// The long line: Let It Be Me. Twenty-eight quests in thirteen chapters, one for each land; the only book that may tell what docs/STORY.md keeps back, and the one in which Thursday matters (elsewhere it is only ever somebody's perfectly good reason not to). How a quest is written down: docs/QUESTS.md.
// How it goes on: each chapter waits for the one before it (`after`: done, or its land cannot be walked yet, and then it is caught up with later). The letters stand here exactly as in STORY 7: whoever changes one changes both.
// Who carries it: Captain Vane (l_face, l_rota, l_end, l_watch, l_ink) · Homunculus (l_buckles, l_tuesday) · Wenna Tolliver, at a halt in every land (l_weigh l_stump l_name l_last l_rail l_through l_evening l_hands) · Averil Stroud, three times (l_rain l_hour l_stair) · whoever wrote (l_handles l_sure l_hear l_wire) · Lisandra (l_coat).
// What is laid down early and paid late: the dark loaf (l_face > l_supper) · sixty souls, crossed out (l_face > l_supper) · the red pin (l_face) · buckles that open from the inside (l_buckles > l_tuesday) · an envelope with nothing in it (l_weigh > l_hands) · one can send it back, once (l_sure > the thing Wenna gives away in l_hands) · twelve lamps (l_evening > l_rota) · Thursdays (l_face > l_box > the Throne > l_ink). Nobody ever points at any of it.
// FLAGS: let_fly (the prayers were shaken out of the train) · coat_left (the hero's own coat hangs on his hook) · l_sat (the hero has sat in the chair) · l_averil_hurt (she was beaten on the last stair) · l_sent (Marrin's second letter went up) · l_emmet_sat (the physician has put the stretcher down) · l_plan (the hero has the drawing of twelve hands) · l_averil_hour (she comes up the chains) · you_knew (eight slips about Tuesday were heard before chapter 11).  From other books: rose_glove (hollow.js).

export const PEOPLE = {
  wenna_tolliver: { name: 'Wenna Tolliver', job: 'Carrier', k: 'merchant', model: 'folk_rowena', act: ['count', 'stand'], look: 'forty, broad, wet boots, a coat with more pockets than buttons, a satchel worn bright by one hip, a brass scale on a string round her neck; she weighs things in her palm without noticing',
    say: ['The road goes where it likes. I go where it goes.', 'I do not read them. I weigh them.', 'Wet again. One gets used to everything but socks.'] },
  averil_stroud: { name: 'Averil Stroud', job: 'Stands in the way', k: 'knight', model: 'npc_captain', act: ['stand', 'peer2'], look: 'tall woman, thirty by her face, plain armour the colour of rain without one mark of rank, hair cut short with a knife; a living rose briar has grown into the left gauntlet and up to the elbow, cut back this morning; stands very straight and never leans on anything',
    say: ['Go home. I mean it well.', 'There is still time to have a cold.'] },
  emmet_sallow: { name: 'Emmet Sallow', job: 'Physician', k: 'church', model: 'folk_halric', act: ['stand', 'despair'], look: 'thin man of fifty in a coat that was black, sleeves turned back, spectacles tied on with bandage; his fingers are curled round the handles of a stretcher, and stay curled when there is none',
    say: ['Left foot first. They like to be told.', 'I had a very good hand, once. People remarked on it.'] },
  tam_fallow: { name: 'Tam Fallow', job: 'Private soldier', k: 'old', model: 'folk_tobin', act: ['stand', 'peer2'], look: 'man of eighty in the coat of a boy of eighteen, sleeves far too short, wire cutters on a string; looks at one place in front of the line and at nothing else',
    say: ['Is it over? I only ask.', 'He was the quick one. I was always the one who fell in.'] },
  king_ones: { name: 'A King of the Sand', job: 'To be the last', k: 'royal', model: 'folk_edric', act: ['stand'], look: 'a dead king wrapped in linen and gold leaf, one hand held out to let somebody go first', say: ['After you.', 'No, no. I am in no hurry.'] },
  king_twos: { name: 'Another', job: 'To be the last', k: 'royal', model: 'folk_halric', act: ['stand'], look: 'the same, but blue glass where the other has gold, and the same hand held out', say: ['I could not possibly.', 'One would so hate to be first.'] },
  man_carried: { name: 'The Man Carried', job: 'Has been on it since the thaw', k: 'old', model: 'folk_tobin', look: 'is never put down in this book: a voice from under a blanket on a stretcher; one leg is missing and is said to be on its way', say: ['Left foot first. I like to be told.', 'I am quite comfortable. That is what worries me.'] },
  cup_man: { name: 'The Cup Bearer', job: 'Waits until his lord lies down', k: 'old', model: 'cup_bearer', act: ['stand'], look: 'a servant of the old kings, brown and dry, bricked into a niche up to the chest, a full cup held out quite straight', say: ['I may go home when my lord lies down.', 'It is not heavy. It is only always there.'] },
  window_angel: { name: 'The One at the Window', job: 'Has not dared to look out', k: 'church', model: 'folk_rosette', act: ['pray2', 'stand'], look: 'an angel with grey, folded wings and ink on the fingers, standing with the face to a shut window', say: ['Is it evening yet?', 'The small ones were the loudest.'] },
  velscour: { name: 'V.', job: 'Answers everybody', k: 'royal', model: 'folk_halric', look: 'never stands anywhere in this book: he only signs', say: ['We shall see.', 'One moment.'] },
};
export const HALTS = {};

export const QUESTS = [
  // ================================================================ 1. The Vale: who laid me on that altar?
  // A captain who wants a hundred names for a watch bleeds one volunteer onto his map, and holds out a pencil.  Leaves: one smiles, and something itches. A comedy at a table.
  // True: every one of them knows you, and has promised not to say so.  Believed: one is new here.
  { id: 'l_face', name: 'New Face', by: 'npc_captain', at: 'herrington_hollow', home: true,
    offer: ['Name?', ['hero', 'I do not know.'], 'You are bleeding on the Fen. No, leave it. It is only the Fen.', ['it', 'His tablecloth is a map. He dabs at you with a crust.'], 'Things come over that wall at night. I need a hundred names for the watch.', 'One hour each. Ask at the gate what name they wrote for you.'],
    yes: 'I will ask at the gate', no: 'I am not a volunteer',
    steps: [
      { do: 'find', what: 'h_notice_board', as: 'read', label: 'See what the gate has you down as', lines: ['Souls: sixty. That is crossed out. Fifty-nine, it says, since Tuesday.'], then: [['folk_gorm', 'I have you down as one, in. Yesterday I had one and a half.'], ['folk_gorm', 'The half did the talking. New face. Try to keep it.']] },
      { do: 'meet', who: 'folk_bess', label: 'Take the captain his bread', lines: ['This loaf is for him. And the dark one is for you. You always.', 'Everybody. I meant everybody. Everybody takes the dark loaf.'] },
      { do: 'letter', quill: true, label: 'Make your mark on the tablecloth', from: 'Captain Vane holds out the pencil', text: 'No name? Then make a mark. One stroke will do.', then: ['One. That leaves ninety-nine. And which hour could you do?', ['hero', 'Any of them.']] } ],
    end: ['They all say that. Then I say Thursday, and they have a cough.', 'Nobody can ever do Thursdays.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Red Pin', slot: 'amulet', text: 'On his map the red pins are the dead. He had this one in already. He pulled it out when you came up to the table, and would not say why.' } },
    who: 'hero', hour: 'Any of them.', after: ['Ninety-nine. I say it every morning. I have got used to the number.', 'I ask about Thursdays. They look at their boots.', 'Fifty-nine and an arm, says Gorm. He has asked round. Nobody is short.'],
    book: 'There is one stroke on a tablecloth that has room for a hundred names. It is yours.' },

  // A smith wants his buckles back from the temple, and would like not to be asked what they were for.  Leaves: one laughs at him, and then looks at one's wrists. A comedy with a hole in it.
  // True: he made them to open from the inside, and they had been open all night.  Believed: he is stingy about brass.
  { id: 'l_buckles', name: 'They Are Good Buckles', by: 'npc_upgrade', at: 'herrington_hollow', home: true, need: { done: ['l_face'] },
    offer: ['Hero! Good boots. Excellent boots. How are the boots?', ['hero', 'You wanted something.'], 'I lent somebody some irons. For wrists. For a thing in the temple.', 'I want my buckles back. I smote a rat in there. It smote back.'],
    yes: 'I will fetch your buckles', no: 'The boots are fine',
    steps: [
      { do: 'find', what: 'l_gaolers_key', n: 3, at: 'ruined_temple', where: 'way', as: 'take', label: 'Buckles off the altar: {n} of {of}', lines: ['A strap, and the buckle on it. It is not torn.', 'The second is not cut, either.', 'The third has a small brass tongue. It is on the inside.'] },
      { do: 'slay', foe: 'wax_priest', name: 'The Verger', title: 'Tidied up afterwards', with: 'bell_acolyte:2', where: 'far', size: 1.2, label: 'Somebody is wearing the fourth', rise: 'You were to stay where you were put!', fall: 'You lay so still. We were very pleased with you.' },
      { do: 'find', what: 'l_gaolers_key', where: 'here', as: 'take', label: 'The fourth fell off him', lines: ['It has been polished. You try it on your wrist. It fits.'] } ],
    end: ['One, two, three, four. They have kept beautifully.', ['hero', 'Who were they for?'], 'Boots! I was about to say something about boots.', { say: 'A paladin does not lie. He may, however, hammer.', act: 'chop' }],
    pay: { gold: 1, xp: 2, thing: { name: 'Brass Tongue, Spare', slot: 'ring', text: 'He made five, in case. He has gone red, and says that it is the forge.' } },
    after: ['How are the boots? I ask everybody. It is a perfectly ordinary question.'],
    book: 'The buckles hang behind the forge, on the one nail that he cannot see from the anvil.' },

  // A carrier has lost three letters, the crows are wearing two of them, and the third does not want to be caught.  Leaves: a cold spot. A chase over a field.
  // True: it is the King's letter, it was answered, and there is one in her satchel for you.  Believed: paper blows about.
  { id: 'l_weigh', name: 'I Weigh Them', by: 'wenna_tolliver', at: 'gallows_road', home: true, need: { done: ['l_buckles'] },
    offer: ['Hold this scale. Higher. No. The bag is still too light.', 'My father dropped his post on the temple stair. The wind has had three.', 'I do not read them. I weigh them, and three are missing.', 'They will be in the fields. The crows line their coats with my post.'],
    yes: 'I will look in the fields', no: 'Let the wind have them',
    steps: [
      { do: 'take', what: 'a letter', n: 2, at: 'crowfield', of: ['crow_coat', 'hired_man'], rate: .6, label: 'Letters out of warm coats: {n} of {of}', then: [['it', 'To the Lord at the Top. Sealed with a thumb. The whole thumb.'], ['it', 'The next is from a farmer. He asks for rain.'], ['it', 'In red: Certainly. V. The hand that held it is still reaping.']] },
      { do: 'find', what: 'l_scroll', where: 'way', as: 'blow', label: 'The third one is running away', lines: ['From Herrington Hollow, to the Lord at the Top. Empty. One red tick.'], then: [['hero', 'Somebody at home wrote to somebody.']] } ],
    end: ['That tick is his. It went up to him, and he answered it.', ['hero', 'Who?'], 'The one at the top. He answers all of them.', 'I used to think that was nice of him.', ['hero', 'Is there one for me?'], 'No.', ['it', 'She has said it to the scale.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Postage', slot: 'ring', text: 'A copper ring off a mail sack. It is what she pays whoever carries for her. Nobody has ever thought of asking for more.' } },
    flag: 'l_envelope', hour: 'Mornings. On Thursdays I do the far side.', after: ['There is nothing for you. I said so.', 'Forty-four. One of them is only an envelope. I weigh it all the same.'],
    book: 'Wenna Tolliver has her forty-four again. One of them is empty, and she has noticed that it is not the lightest.' },

  // Somebody in armour the colour of rain asks the hero to go home, and means it.  Leaves: one is ashamed, and does not know of what. A duel.
  // True: she has been where you are going.  Believed: she is in somebody's pay.
  { id: 'l_rain', name: 'Go Home', by: 'averil_stroud', at: 'altar_beneath', need: { done: ['l_weigh'] },
    offer: ['You are going up. I can tell by the shoulders.', ['hero', 'Somebody up there knows who I am.'], 'He does. That is what he is good at.', 'Go home. I mean it well.', ['hero', 'I have none.'], 'Then I am sorry. Would you draw, please?'],
    yes: 'Draw', no: 'Not today',
    steps: [
      { do: 'duel', who: 'averil_stroud', foe: 'averil', label: 'Stand up to her', lines: { win: ['That was very good.', 'He likes the good ones best.'], lose: ['Stay down a moment. It is only breath. It comes back.', 'I did that as gently as it can be done.'] } },
      { do: 'guardian', label: 'Fell the lord of the Vale' },
      { do: 'find', what: 'p_briar', where: 'end', as: 'touch', label: 'Something lies on the last step', lines: ['A rose, cut this morning. There is blood on the thorns, and it is hers.'] } ],
    end: [['it', 'She has waited to see whether you would go home. Then she has gone up.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Good Advice', slot: 'gloves', text: 'Go home, she said. They fit well, and there are thorns on the inside.' } },
    book: 'A woman in armour the colour of rain asked you to go home. Nobody else in the Vale has ever said please.' },

  // ================================================================ 2. The Forest: what does he want for it?
  // A father has been pretending to be a tree stump for seventeen years, so as not to be given a letter.  Leaves: one would like to sit down beside him. A letter, refused.
  // True: he knows what is in it, and is afraid of what it costs. It costs nothing.  Believed: it is a bill.
  { id: 'l_stump', name: 'He Is Being a Stump', by: 'wenna_tolliver', at: ['charcoal_camp', 'black_wood'], home: true, need: { after: ['l_rain'] },
    offer: ['You see him, by the fire? He has seen me. He is being a stump.', 'Last year a dog believed him. He never moved. Father had to admire it.', 'My father carried this one for seventeen years. He would never take it.', 'He does not know you. He might forget to be afraid.'],
    yes: 'I will give it to him', no: 'Leave him be',
    steps: [
      { do: 'give', who: 'hob_marrable', what: 'a letter', label: 'Give the stump his letter', lines: ['Is it long?', ['hero', 'No.'], 'Then read it to me. I know my half. I have never heard his.'] },
      { do: 'letter', hand: 'shaky', from: 'Hob Marrable, charcoal burner', label: 'Read it to him', text: 'My girl went in after the goat. I called till I had no voice. The goat came home. I am not asking for her, I know what people are when they ask for that. Only let nobody be lost in there again. Nobody\'s child. Not ever. Hob Marrable, charcoal burner.', back: 'Nobody will be lost in there again. I shall always know exactly where they are. V.',
        then: [['hob_marrable', 'Exactly where they are. That is more than I ever did.'], ['hob_marrable', 'I have waited seventeen years for somebody to come about the money.'], ['hob_marrable', 'Nobody has. That is what frightens me.'], ['hob_marrable', 'Hold it up to the wood. It ought to know who asked.']] },
      { do: 'hold', what: 't_root_mass', where: 'way', sec: 35, label: 'Hold it up while the wood reads', lines: ['You nail it up. Every leaf on this side turns round.', 'It reads slowly', 'The bark closes over it. It has kept that, too.'] } ],
    end: ['Did he sign for it?', ['hero', 'The wood did.'], 'That will do. I have had worse.', ['hero', 'He wants nothing for it. The one at the top.'], 'No. He never has. I would feel better if he did.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Seventeen Years of Not at Home', slot: 'shoulders', text: 'Her father carried it until his coat had a hollow there. The hollow has been let out twice.' } },
    after: ['One lighter. I met him on the road today. He was being a milestone.'],
    book: 'Hob Marrable has had his letter. He still turns into a stump when she comes by, but he waves.' },

  // ================================================================ 3. The Fen: why would anybody ask him?
  // There is a letter for you, and you may have it if you say your name.  Leaves: one laughs three times, each time less. A comedy about a whole town with a hot potato in its mouth.
  // True: they all know it, and each of them nearly says it.  Believed: they have forgotten, or are rude.
  { id: 'l_name', name: 'Ask for It by Name', by: 'wenna_tolliver', at: 'stiltwick', need: { after: ['l_stump'] },
    offer: ['I told you there was nothing for you.', 'There is one for you.', 'I may not hand it over. You have to ask for it by your name.', ['hero', 'I do not know my name.'], 'Then ask at home. It is a small place. They will have noticed.'],
    yes: 'I will ask them at home', no: 'You could tell me',
    steps: [
      { do: 'meet', who: 'folk_tobin', shy: true, at: 'herrington_hollow', label: 'Catch Old Tobin, who has seen you', lines: ['Eighty years old, and I ran. Your name? It is.', ['it', 'He opens his mouth. He puts his pipe in it.'], 'It is a good one. That is all that I can tell you.'] },
      { do: 'listen', who: ['folk_gorm', 'folk_brina'], at: 'herrington_hollow', label: 'Hear what they say at the gate', lines: [['folk_gorm', 'Did you get asked as well? I bit my tongue. Look. Right through.'], ['folk_brina', 'I said that I am bad with names.'], ['folk_gorm', 'You know every horse that ever went through this gate.'], ['folk_brina', 'The horses do not ask.']] },
      { do: 'choose', at: 'herrington_hollow', title: 'He is six, and has promised', lines: [['folk_pip', 'I know it! I promised. I can say what it rhymes with.']], opts: [
        { name: 'Let him keep it', line: 'He has gone red up to the ears.', usual: true, sign: 'hand', say: [['folk_pip', 'You did not ask. You can have half my bun.']] },
        { name: 'Ask him again', line: 'It would take one word.', sign: 'kill', say: [['folk_pip', 'It is. It.'], ['it', 'He puts the whole bun in his mouth, so that nothing can come out.']], pay: { gold: 1, xp: 2, thing: { name: 'Crumbs, from Pip', slot: 'amulet', text: 'All that was left of the bun. He did not say it. Nobody could have, with that in his mouth.' } }, book: 'Fifty-nine people know what you are called. You have tried to make a small boy break his word, and he was better than you.' } ] } ],
    end: ['Nobody, then. No. I did not think so.', 'It is on the front. I may not read it out.', 'I have said it to myself, on the road. It suits you.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Whole Bun, from Pip', slot: 'amulet', text: 'He gave it to you for not asking a third time. Nobody has bitten it. It has been looked at a great deal.' } },
    after: ['It is still here. It will not go off.'],
    book: 'Fifty-nine people know what you are called. Every one that you asked went to see about something in the oven.' },

  // A physician has carried a stretcher for years with nobody at the other end, and in his pocket is a letter that says he may put it down.  Leaves: one's hands hurt. A war story without a war.
  // True: he asked that nobody should die, because he could not carry any more of them out. Now he can never stop carrying them in.  Believed: he is looking for a hospital.
  { id: 'l_handles', name: 'You Have Two Hands', by: 'emmet_sallow', at: ['leechwater', 'reedmaze', 'stiltwick'], need: { after: ['l_name'] },
    offer: ['You. You have two hands. Take the other end.', 'There is nobody at the other end. Not since last winter.', 'It is not far. It only never stops.', ['man_carried', 'Good evening. I am the one underneath.']],
    yes: 'Take the other end', no: 'I cannot carry him',
    steps: [
      { do: 'carry', what: 'stretcher', or: 'v_barr_stretcher', at: ['leechwater', 'reedmaze', 'drownmill'], where: 'gate', to: 'end', name: 'the other end', both: true, who: 'emmet_sallow', label: 'Carry the other end. Set down: {n} times', lines: { up: ['Left foot first. He likes to be told.', ['man_carried', 'Is my other leg coming? It had the good sock on.'], 'It is following. Do not look round.'], down: ['Do not put it down! Not here!', 'You have put it down. He noticed.', 'Well. It is down. Everybody rests.'], out: ['There. You may let go. I cannot, but you may.', 'It is in my waistcoat. Read it to me. I should like to be sure.'] } },
      { do: 'letter', hand: 'neat', from: 'Emmet Sallow, physician', label: 'Read what is in his waistcoat', text: 'Sir. I have four hundred in the church and eleven beds. I am not a religious man, so I write to you. I know better than to ask for a cure. Only let them not die. I cannot carry any more of them out. Emmet Sallow, physician.', back: 'They will not. You may put down the stretcher. V.' },
      { do: 'choose', title: 'He may put it down', lines: ['There. It does say so.', ['it', 'He has not put it down.']], opts: [
        { name: 'Take your end again', line: 'There is always one more, and he has a good hand.', usual: true, sign: 'hand', say: ['Good. Left foot first.'], end: ['Eleven today. None of them is any better.', 'One of them told a joke. He laughed until he came open.'], book: 'Emmet Sallow goes round with his stretcher. At the other end there is mostly somebody now. They take turns, though nobody has called it that.' },
        { name: 'Loosen his fingers', line: 'He will have to look at them.', sign: 'keep', flag: 'l_emmet_sat', say: [['it', 'They do not open by themselves. You do it one at a time.'], 'Oh.', 'I had forgotten that they were mine.'], end: ['I have sat down. There is a chair here. There always was, they say.'], hour: 'Now and then. I have to practise going home.', book: 'Emmet Sallow sat for an afternoon with his hands in his lap. In the evening he washed them, and went back in. Without the stretcher.' } ] } ],
    end: ['Eleven today. None of them is any better.', 'One of them told a joke. He laughed until he came open.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Other End', slot: 'gloves', text: 'Two handles, worn to the shape of a hand. Not of his.' } },
    hour: 'Between rounds. On Thursdays there are no rounds. There is only Thursday.', after: ['Left foot first. You remember.'],
    book: 'Emmet Sallow goes round with his stretcher. At the other end there is mostly somebody now.' },

  // ================================================================ 4. The Sand: does he never refuse?
  // Ten kings are too polite to lie down first, and ten servants are walled in until they do.  Leaves: a laugh that goes dry. A farce among the dead, and who pays for it.
  // True: each was to be the last, so none of them can go first.  Believed: ten tombs with ten curses.
  { id: 'l_last', name: 'After You', by: 'wenna_tolliver', at: ['red_canyon_tombs', 'pyramid_khepra', 'caravan_road'], home: true, need: { after: ['l_handles'] },
    offer: ['Ten kings wrote to him on one day. All ten wrote the same.', 'I took it for one man with ten rings.', 'Ten answers came down. I cannot deliver a single one. They are all out.', 'Dead, I mean, and out. Lay the letters on their coffins, would you?'],
    yes: 'I will lay them down', no: 'Let them come and ask',
    steps: [
      { do: 'find', what: 't_sarcophagus', n: 2, where: 'way', as: 'lay', label: 'Letters for the kings: {n} of {of}', lines: ['Nobody in. Scratched on the inside of the lid: after you.', 'Nobody in. But beside the lid is a niche, and it is not empty.'] },
      { do: 'meet', who: 'cup_man', where: 'side', label: 'Ask the man in the wall', lines: [['it', 'He is walled in to the chest. He holds a cup, quite straight.'], 'I may go home when my lord lies down. That was the arrangement.', ['hero', 'When was that?'], 'My wife was expecting. It will be walking by now.', ['it', 'There are ten niches.']] },
      { do: 'letter', hand: 'neat', from: 'Ten kings, ten seals', label: 'Read what the kings wrote', text: 'Let me be the last to die.', back: 'You shall be. V.' },
      { do: 'listen', who: ['king_ones', 'king_twos'], where: 'far', label: 'Two of them are talking by a grave', lines: [['king_ones', 'After you.'], ['king_twos', 'One could not possibly. One is to be the last. One has it in writing.'], ['king_ones', 'So has one.'], ['it', 'They bow. A head rolls into the grave. They agree: it does not count.']] },
      { do: 'slay', foe: 'grave_lord', name: 'King Ankaru the Courteous', title: 'After you', trait: 'polite', where: 'side', size: 1.35, label: 'Put one of them to bed', rise: 'One would not dream of going first. One insists!', fall: 'How very rude. Oh. It is soft.', then: [['it', 'A niche is open. Somebody with a cup walks up into the sun.'], ['it', 'On the top step stands the cup. It has not been spilt.']] } ],
    end: ['Did they take them?', ['hero', 'One of them lay down. Then he got up, to be polite.'], 'They have it in writing. Each of them is to be the last.', ['hero', 'Does he ever say no?'], 'Not once. I have begun to wish that he would.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Let Me Be the Last', slot: 'ring', text: 'The seal of one of ten kings. All ten were cut by one man, on one day. He is said to have asked whether they had spoken to each other.' } },
    after: ['Sand in my drawers, up to here. Ten kings bowed, and not one helped.'],
    book: 'Ten kings stand round one grave in the evenings. One of them has been in it, and will not stop talking about how soft it is.' },

  // ================================================================ 5. The Seas: does he know what he is doing?
  // A woman who asked the sea for one man and got everything back would like to write again.  Leaves: whichever one does, one goes down that stair more quietly. The choice of the first half.
  // True: he asked her whether she was sure. She was angry, and she was. She means to give back everybody else's.  Believed: she wants to take back a mistake.
  { id: 'l_sure', name: 'Everything', by: 'marrin_teague', at: 'ninth_bell', need: { after: ['l_last'] },
    offer: ['The sea had him for nineteen years. Now he sits at my table. Drowned.', 'At supper he coughed up a crab. We looked at it. We ate it.', 'It gave them all back. They drip on my stairs, every night at nine.', 'I should like to write again. There is no dry paper in this town.'],
    yes: 'I will find you dry paper', no: 'Sleep on it',
    steps: [
      { do: 'carry', what: 'l_scroll', name: 'the dry sheet', rule: 'whole', where: 'gate', at: ['wreckers_cove', 'dawnwake', 'gullwrack_light'], label: 'Keep one sheet dry', lines: { up: ['One sheet, in a tin. It is the driest thing for miles.'], hurt: ['One corner is wet', 'Two corners', 'It is mostly corners'], out: ['It is damp. One can write round it.'], broken: ['It is a wet rag. She will have to write very small.'] } },
      { do: 'letter', at: 'ninth_bell', hand: 'neat', from: 'Marrin Teague, as it came back to her', label: 'Marrin Teague shows you the first one', text: 'He said he would be back for supper. That is nineteen years. I lay his place and my sister says it is not healthy. I do not want money. Let the sea give back what it took. Marrin Teague.', back: 'Everything? V.', own: 'Everything.' },
      { do: 'choose', title: 'It only wants taking to the post', at: 'ninth_bell', lines: [['it', 'She writes one line. It takes her the whole candle.'], 'Read it out. I have not the courage.', ['hero', 'Take the others back. Leave me mine.'], 'It is not a nice letter. I know what it is.'], opts: [
        { name: 'Put it on the fire', line: 'Then they stay, all of them, and she has to meet them on the stair.', usual: true, sign: 'candle', say: ['No. I did not think that you would.', 'Put the kettle on, then. They will all be here at nine.'], end: ['He wants more salt. Nineteen years in it, and he wants more salt.'], book: 'Marrin Teague greets every one of them on the stair. She has learnt their names, and is careful not to say them.' },
        { name: 'Take it to the post', line: 'She asks him to drown the neighbours again.', sign: 'quick', flag: 'l_sent', say: ['Go quickly. Before I am sorry.'], steps: [{ do: 'wait', places: 2, label: 'Wait for an answer: {n} of {of}' }, { do: 'letter', hand: 'red', from: 'By return of post, to Marrin Teague', label: 'An answer has come', text: 'Madam.\n\nI did ask.\n\nV.' }], end: ['He asked me once. Everything, I said. So it stays.', 'I have laid for him. What else should I do.'], book: 'The answer hangs over the stove, where other people have a saint. Nobody on the stair knows what she asked for the second time. She does.' } ] } ],
    end: ['He wants more salt. Nineteen years in it, and he wants more salt.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Penny Stamp', slot: 'ring', text: 'One word, by the same post. It was the dearest penny that anybody in Ninth Bell ever spent, and it was a wet year for pennies.' } },
    hour: 'After nine. Not Thursdays. Thursday is fish, and they get upset.', after: ['It is all right. I can hear them breathe. Most of them.'],
    book: 'Marrin Teague greets every one of them on the stair.' },

  // A captain has filled six days of the week, and wants to know what is wrong with the seventh.  Leaves: one laughs three times, and then sits down on a floor. A comedy that ends under a table.
  // True: it was a Thursday on which they had promised him relief.  Believed: people are lazy.
  { id: 'l_thursday', name: 'Nobody Can Do Thursdays', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['l_name', 'h_relief'], after: ['l_sure'] },
    offer: ['Monday is full. I turn people away on Mondays.', 'Thursday: none. I have moved the pins. I have turned the cloth round.', 'I have tried the dead. They are busy that day.', 'Find out what is wrong with it.'],
    yes: 'I will ask about Thursday', no: 'Try a Friday',
    steps: [
      { do: 'listen', who: ['folk_gorm', 'folk_bess'], label: 'Hear what they have against it', lines: [['folk_bess', 'Thursday I bake for Friday. The dark one has to lie.'], ['folk_gorm', 'Thursday I count twice. It never comes out, so I count again.'], ['folk_bess', 'You had two and a hand last week.'], ['folk_gorm', 'It waved. What was I to do?']] },
      { do: 'meet', who: 'folk_odo', label: 'Ask Odo, who knows the captain', lines: ['It is not the town.', 'He keeps his hand on that row. You could not get a pen in.'] },
      { do: 'stay', who: 'npc_captain', sec: 20, label: 'Sit with the captain', lines: ['Four days we held. Relief was promised for the Thursday.', 'On the Thursday there came a letter.', ['it', 'He has gone under the table. There is a blanket there, and a cup.'], ['it', 'You sit down on the floor beside him.']] },
      { do: 'choose', title: 'His hand lies on the Thursday', lines: [['it', 'He has not noticed. The cloth is worn white under it.']], opts: [
        { name: 'Lay yours beside it', line: 'He need not hold that row by himself.', usual: true, sign: 'hand', say: [['it', 'He moves over. There is room for two. There always was.']] },
        { name: 'Lift it off', line: 'He will have to see what is written there.', sign: 'turn', say: ['Nothing. I thought so. I have been keeping it free for them.'], book: 'The captain holds his cup with both hands on Thursdays. The row is empty, and everybody can see it.' } ] } ],
    end: ['Put: empty. Somebody is sure to turn up.', ['it', 'He says it the way he must have said it to the men.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Blanket for the Dog', slot: 'shoulders', text: 'It lives under the captain\'s table, with a cup and a candle end. He has no dog.' } },
    who: 'folk_odo', hour: 'Fridays, from the first bird. Somebody should be there when he comes out.', after: ['Six days in seven. There are kingdoms that have managed on less.'],
    book: 'The captain has put a crumb on the empty row. It looks less empty, he says, if somebody has eaten there.' },

  // ================================================================ 6. The Deep: who carries the letters?
  // One of the twelve mail bags on the Express is always warm, and at the bottom of it lies something for you.  Leaves: one looks up. A train story.
  // True: it is prayers. All of it goes up to the same address.  Believed: somebody is sleeping in the bag.
  { id: 'l_rail', name: 'The Warm Bag', by: 'wenna_tolliver', at: ['blackwick_junction', 'stiltwick'], need: { after: ['l_sure'] },
    offer: ['This is as far as I walk. From here it goes by rail.', 'All of it goes up. The Express has a car for the post.', 'Twelve bags. I hang them out, and she takes them. One is always warm.', 'It is empty, they say. I sat on it. It asked me to move.'],
    yes: 'I will look in the post car', no: 'Let it roll by',
    steps: [
      { do: 'guardian', at: 'iron_express', label: 'Stop the Express, and look into the post car', then: [['it', 'Eleven bags are cold. One bites. The twelfth is warm.'], ['it', 'It is prayers. One of them is still going on.'], ['it', 'Let the milk come in. Let him not find me. Let it be quick.'], ['it', 'At the bottom is a clean sheet. At its foot, in red: And you?']] },
      { do: 'choose', at: 'iron_express', title: 'The twelfth bag is warm', lines: [], opts: [
        { name: 'Hang it back on its hook', line: 'They were meant for somebody.', usual: true, sign: 'hand', say: [['it', 'It leans towards the front of the train, like a dog that knows the way.']] },
        { name: 'Shake it out of the door', line: 'Then he does not get them. Nor does anybody.', sign: 'turn', flag: 'let_fly', say: [['it', 'They go out over the gorge like starlings. One is about piles.']], end: ['You let them fly. I have no column for that.', 'There is a village that got rain. Nobody had signed for it.'], book: 'A bag of prayers was shaken out over Hangmans Gorge. Some of them came true by themselves, a few days late, and rather small.' } ] },
      { do: 'meet', who: 'wenna_tolliver', at: ['hollowmere_halt', 'infernal_forge'], label: 'Tell the Carrier what is in the bag', lines: [['hero', 'It is prayers. They go to him.'], 'Those are not addressed to him. Somebody sends them on.', 'The cook had one foot out of the door. Then the soup screamed.', ['hero', 'There was a sheet for me. There is nothing on it.'], 'Everybody writes to him in the end. You never have. He has noticed.'] } ],
    end: ['The Express stood still. So for one night nobody got what he had asked for.', 'I went round and looked. Most of them had managed.'],
    pay: { gold: 2, xp: 3, thing: { name: 'Mailbag Number Twelve', slot: 'shoulders', text: 'Empty, and still warm. If you hold it to your ear, somebody asks for rain, and somebody next door asks for none.' } },
    after: ['It goes up on the hour again. I watched it. I did not wave.'],
    book: 'The Iron Express was a night late, once. In four villages people still talk of how well they slept.' },

  // ================================================================ 7. The Peaks: who is he?
  // A bell-warden wants to know what the dead do all night who can hear nothing but her.  Leaves: one lies on one's back and cannot swallow. A ghost story, in snow.
  // True: she wrote that they had only to look up. Now they lie on their backs and look up.  Believed: they lie awake because they are damned.
  { id: 'l_hear', name: 'They Had Only to Look Up', by: 'ingrith_hallow', at: 'bellmourn', home: true, need: { after: ['l_rail'] },
    offer: ['SPEAK UP! Not that it helps.', 'I rang three days for help, once. A whole city took it for a wedding.', 'So I wrote to somebody. Now they hear me ring. All their dead do.', 'I have never gone to see what it does to them.'],
    yes: 'I will go and look', no: 'Better not to know',
    steps: [
      { do: 'letter', hand: 'neat', from: 'Ingrith Hallow, Bell-Warden', label: 'Read what hangs in the belfry', text: 'We rang for three days. They could see the smoke from there, they had only to look up. They thought it was a wedding. I have rung for forty years and I do not ask to be thanked. Let them hear us. Ingrith Hallow, Bell-Warden.', back: 'They will hear nothing else. V.' },
      { do: 'follow', at: ['frozen_ossuary', 'white_waste'], label: 'See what the dead of Phobos do: {n} of {of}', signs: [['p_ice_a', 'A man on his back in the ice. His eyes are open.'], ['p_ice_b', 'A woman. She has taken her hat off, to see better.'], ['p_ice_a', 'A whole row, shoulder to shoulder. Not one of them looks at you.']], then: [['it', 'They are looking up.']] },
      { do: 'stay', what: 'p_ice_b', where: 'side', sec: 16, pose: 'lie', label: 'Lie down beside them', lines: ['It is very cold. There are a great many stars.', 'One of them moves over, to make room.', ['hero', 'I can hear it, too.']] } ],
    end: ['Well? What do they do, all night?', ['hero', 'They lie on their backs. They look up.'], 'I wrote that. They had only to look up. I was so angry.', 'What sort of bastard answers a thing like that?', 'Ask the woman who mends coats. She used to know him.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Beeswax, for the Ears', slot: 'helm', text: 'Every ringer in Bellmourn has two plugs of it. Hers are as good as new.' } },
    after: ['I ring it a little softer now. They heard me the first time.'],
    book: 'Ingrith Hallow went up to the ice herself in the end. She lay down beside them for a while, and looked up. It is a very fine sky.' },

  // A woman who mends coats was engaged once, to the one you are going to kill.  Leaves: from here on one hates him differently. The middle of the story, told with pins in the mouth.
  // True: all of it, and that she keeps something back.  Believed: she is an old woman with a cousin.
  { id: 'l_coat', name: 'A Long Engagement', by: 'folk_lisandra', at: 'bellmourn', home: true, need: { after: ['l_hear'] },
    offer: ['Take that off. Who mended it last? A blacksmith?', ['hero', 'Yes.'], 'I can see where he was sorry.', 'I need thread that holds. It wants somebody who died in a good coat.'],
    yes: 'I will find you a thread', no: 'It will do as it is',
    steps: [
      { do: 'take', what: 'good thread', n: 3, at: ['white_waste', 'frozen_ossuary'], label: 'Thread out of good coats: {n} of {of}' },
      { do: 'stay', who: 'folk_lisandra', at: 'bellmourn', sec: 44, label: 'Stand still while she sews', lines: ['Something fell out of the lining. It is an ear. Is it yours?', 'Arms up. You are going to the top, they tell me.', ['hero', 'To kill him.'], 'You came off one of those altars. I can tell by the cuffs.', ['hero', 'What are they for?'], 'Ask me when I am braver. Arms down.', 'I was engaged to him. It was a long engagement.', 'There was a door that somebody had to sit against. For one night.', 'Twelve lords came to draw lots for it. They talked all night. Nobody drew.', 'He was twenty-six. He said: let it be me.', 'He left his good coat on a hook. He would be back for breakfast.', ['hero', 'And then?'], 'Breakfast. Nobody ate it.'] } ],
    end: ['There. That will hold. I cannot say the same for what is in it.', ['hero', 'I am still going up.'], 'I should hope so. Somebody ought to.', ['it', 'She bites off the thread. For a thousand years old, she has good teeth.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Your Coat, Mended', slot: 'chest', text: 'New hem, new collar, and a loop sewn in at the neck, so that it can be left on a hook. She would not hear of leaving out the loop.' } },
    hour: 'She would rather not say.', after: ['Hang it up when you come in. That is all that I ask of anybody.'],
    book: 'Lisandra has mended your coat. The other one still hangs on her door. She has gone on with the sleeve.' },

  // ================================================================ 8. The Marches: what happens to whoever gets to the top?
  // An old soldier in a boy's coat wants to fetch his brother out of the wire, where he has been since Monday.  Leaves: one's arms are empty. A war story, the shortest there is.
  // True: it was a Monday sixty years ago, and the war has gone on so that it should not have been for nothing.  Believed: the brother is alive.
  { id: 'l_wire', name: 'Since Monday', by: 'tam_fallow', at: ['no_kings_land', 'red_badlands', 'ashen_wastes'], need: { after: ['l_coat'] },
    offer: ['Is it over?', ['hero', 'No.'], 'No. I only ask.', 'My brother is in the wire since Monday. That is his hand.', 'It was a Monday sixty years ago. I know that. I can count.', 'Somebody would have to keep them off me while I cut.'],
    yes: 'Cut. I will stand here', no: 'Not under this fire',
    steps: [
      { do: 'hold', who: 'tam_fallow', where: 'way', sec: 45, label: 'Keep them off him while he cuts', lines: ['Do not look round. He never liked being looked at.', 'That is the one hand. He has let go with the one hand.', ['it', 'He has him out. He stands there with his arms full of a coat.']] },
      { do: 'letter', hand: 'neat', from: 'Tam Fallow, his mark', label: 'There is a letter in the coat', text: 'Sir. They say it is over tomorrow and the kings will shake hands. My brother is in the wire since Monday. I am not clever. Only let it not have been for nothing. Tam Fallow, his mark. Written for him by the chaplain.', back: 'Then it had better go on. V.' },
      { do: 'lead', who: 'tam_fallow', to: 'gate', label: 'Bring them both out', lines: { up: ['I have him. You go in front.'], on: ['I asked for it not to have been for nothing.', 'They have been seeing to that ever since. Every day.'], fear: 'Mind him!', out: ['Here, under the thorn. It was always dry here.', 'You take the feet. Oh.', 'He weighs nothing.'] } } ],
    end: ['I ought to have asked for a spade.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Coat of a Boy of Eighteen', slot: 'chest', text: 'Both of them had one. The sleeves of this one were never let out.' } },
    hour: 'Tuesdays. By then it is not Monday any more.', after: ['It has not stopped. I thought that perhaps it would, if I got him out.'],
    book: 'Tam Fallow has buried his brother. He has asked at both headquarters whether it is over, and they have both said that they will look into it.' },

  // An old soldier writes once more, so short that nobody can take it wrong, and you post it for him.  Leaves: one looks at one's own hands. The blow.
  // True: there is nothing that cannot be taken wrong by somebody who enjoys it.  Believed: this time it will work.
  { id: 'l_over', name: 'Three Words', by: 'tam_fallow', at: 'no_kings_land', need: { done: ['l_wire'] },
    offer: ['I have written again. The chaplain did the spelling.', 'It is three words. Nobody can take three words wrong.', 'The box is at the crossroads. I do not like to leave him yet.'],
    yes: 'I will post it', no: 'Do not send it',
    steps: [
      { do: 'carry', what: 'l_scroll', name: 'three words', rule: 'whole', where: 'gate', label: 'Post it for him, without a stain', lines: { up: ['Let it stop. The ink is not dry yet.'], hurt: ['There is blood on it', 'It is mostly yours', 'It can still be read'], out: ['The box is full. This one goes in as if somebody had pulled.'] } },
      { do: 'wait', places: 1, label: 'By return of post: {n} of {of}' },
      { do: 'letter', hand: 'neat', from: 'Tam Fallow, his mark', label: 'An answer has come', text: 'Sir. Let it stop. Tam Fallow, his mark.', back: 'For you, certainly. V.', more: 'Whoever brought this held it so carefully. I noticed.' },
      { do: 'find', what: 't_gravestone', where: 'side', as: 'touch', label: 'Bring it to him, under the thorn', lines: ['He sits by the grave with his cap off. He has stopped looking.'], then: [['it', 'He is quite cold. Behind you the guns have not missed a beat.']] } ],
    end: [['it', 'A spade is leaning on the thorn. It has come by the same post.']],
    pay: { gold: 2, xp: 3, thing: { name: 'You Will Want This', slot: 'weapon', text: 'A good ash spade, sharpened. That was all that it said, on the label round the handle, in red.' } },
    hour: 'Mondays, now. I do not mind them any more.',
    book: 'Tam Fallow lies beside his brother. The war has been told. It has said that it will look into it.' },

  // She who told you to go home tells you why, on the ground, because she would rather you practised on the ground.  Leaves: one does not want to win. A confession and a duel.
  // True: she sat there for one hour, forty years ago, and answered one nice letter.  Believed: she is a coward, or his.
  { id: 'l_hour', name: 'One Hour', by: 'averil_stroud', at: ['field_of_standards', 'gaol_marches', 'cinderhold'], need: { after: ['l_wire', 'l_over'] },
    offer: ['Sit. No, on the ground. I would rather that you practised on the ground.', 'I am going to tell you something. And then you will go home.'],
    yes: 'I am listening', no: 'Not now',
    steps: [
      { do: 'stay', who: 'averil_stroud', sec: 40, label: 'Sit on the ground with her', lines: [{ if: 'rose_glove', who: 'hero', say: 'Somebody sends you this. For the left hand.' }, { if: 'rose_glove', who: 'it', say: 'She draws it on over the thorns. It fits. She does not ask from whom.' }, 'There is a chair at the top. He asks you to sit. So nicely.', 'I sat. He went for a walk round the room. He laughed.', 'I answered one letter for him. It was a nice one.', 'Let the roses do well this year.', ['it', 'She turns her left hand over. The briar goes right through.'], 'They did well. They grew through every house in Thornwall.', { if: 'l_over', say: 'You posted a letter for an old man. That was a nice one, too.' }, ['hero', 'How long did you sit there?'], 'One hour.', 'Somebody cruel would soon be bored with it. The kind ones want to help.', 'That chair needs kind people.'] },
      { do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.05, limp: true, label: 'She would rather break your leg', lines: { rise: 'I would rather break your leg than see you sit down.', win: ['Then I shall have to be on the stairs. At the very top.', 'I am so tired of stairs.'], lose: ['There. It will mend. Go home on it.', 'You are not going to, are you.'] } },
      { do: 'find', what: 'p_briar', where: 'side', as: 'take', label: 'She has left something', lines: ['A rose, cut on the slant. Rosette at home cuts them like that.'] } ],
    end: [['it', 'She has gone. She always leaves before anybody can thank her.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Rose, in Water', slot: 'amulet', text: 'It has roots already. It is really doing very well.' } },
    book: 'Averil Stroud got up from that chair, because he had not had his fill of walking about. She says that it was the longest hour that there has ever been.' },

  // ================================================================ 9. Phobos: what does he want with me?
  // In a city where nobody may do anything, every door opens for one person, and a swordsman has been told to lose.  Leaves: one would like to be stopped. A city that is very kind.
  // True: there is a standing order that you are to get to the top in good health.  Believed: luck.
  { id: 'l_through', name: 'To Be Let Through', by: 'wenna_tolliver', at: ['marches_gate', 'cinder_quarter', 'rookeries'], home: true, need: { after: ['l_hour'] },
    offer: ['Have you noticed? Nobody has asked you for your papers.', 'My father came through here for thirty years. They kept two of his teeth.', 'You walk at that gate, and it opens.', 'I do not like it when a thing goes easily.'],
    yes: 'I will see who opens it', no: 'I like open doors',
    steps: [
      { do: 'follow', label: 'Find out who is being so kind: {n} of {of}', signs: [['h_notice_board', 'One exile, on foot, going north. To be let through. Underlined twice.'], ['h_lamp_post', 'The lamps are lit on one side of the street. It is your side.'], ['h_bench', 'A bed, made up. On the pillow a clean sheet, in red: Still nothing?']] },
      { do: 'slay', foe: 'uc_footman', name: 'The Officer of the Gate', title: 'Has orders to lose', trait: 'loses', where: 'far', size: 1.3, rise: 'First I bow. Then I am to miss. I have never missed, you bastard!', fall: 'I let you. Write that down. I let you do all of that.', label: 'Somebody has been told to lose to you', then: [['it', 'His sword is blunt. It has been blunted with great care.'], ['it', 'He has orders of his own. Beside his name it says: may be damaged.'], ['it', 'His men applaud. They have brought needle and thread.']] },
      { do: 'letter', hand: 'official', from: 'Minutes of the Council of Phobos', label: 'Read what he carries in his hat', flag: 'l_minutes', text: 'Eleven votes to none: we ask the Lord to make this city safe. The clerk asked: from what? The clerk was asked not to write that down.', back: 'Safe it is. I have locked it. V.' } ],
    end: [['hero', 'They have orders not to hurt me.'], 'Then he wants you up there in good condition.', ['hero', 'What for?'], 'What would you want, if you had been sitting for a thousand years?', ['hero', 'To get up.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Not to Be Damaged', slot: 'legs', text: 'An official label, tied on with official string. It was meant for the knees.' } },
    after: ['Your letter is still here. I look at it more often, that is all.'],
    book: 'Every door between Phobos and the Castle has been oiled. You have not met anybody who knows who did it. They all have oil on their cuffs.' },

  // ================================================================ 10. The Sky: can nobody help?
  // Heaven asked for one evening off, and has not dared to look out since.  Leaves: one is more alone than before, and out of breath. A visit to people who are not at home.
  // True: heaven asked not to be asked; and the lamps in its cellar are the plan of a lock that was built for twelve.  Believed: there is somebody up here one can turn to.
  { id: 'l_evening', name: 'One Evening', by: 'wenna_tolliver', at: ['cloudbreak_cloister', 'pearl_gates', 'comet_road'], home: true, need: { after: ['l_through'] },
    offer: ['I have never been so far up. I passed a crow. It was walking.', 'A letter went up from here. No name on it, only a feather.', 'So they have written to him as well. Up here. To him.', 'Would you knock? I have not got the right boots on.'],
    yes: 'I will knock', no: 'They will be busy',
    steps: [
      { do: 'find', what: 't_angel_statue', where: 'way', as: 'touch', label: 'Knock', lines: ['She has her fingers in her ears. They have turned to stone, both of them.'] },
      { do: 'meet', who: 'window_angel', where: 'side', label: 'Somebody is standing at a window', lines: ['Is it evening yet?', ['hero', 'No.'], 'He said one evening. I have not dared to look out since.', 'We could hear all of you, at once. The small ones are the loudest.', 'There are twelve lamps in the cellar. Twelve people were to hold a door.'] },
      { do: 'rota', where: 'far', lamps: 12, sec: 42, flag: 'l_plan', label: 'Keep all twelve lamps alight: {lit} of 12', lines: { up: [['it', 'Twelve lamps in a ring, a green spark in the middle. They burn a breath.']], out: [['it', 'You have had {best} at once. It wants twelve.'], ['it', 'Behind each lamp a hand is cut into the wall. No two are alike.'], ['hero', 'I have only the two.']] } } ],
    end: ['Well? Will they help?', ['hero', 'They have asked not to be asked.'], 'And what is that you have drawn there?', ['hero', 'Twelve hands. No two alike.'], 'Nobody has twelve hands.', ['it', 'She looks at the drawing for a long time. She does not weigh it.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Feather, Unsigned', slot: 'helm', text: 'It came with the letter. It is very white, and has been bitten all along the edge.' } },
    after: ['I have told nobody. Who would I tell? I should only have to pray.'],
    book: 'It is quiet in heaven in the evenings. They have got what they asked for. One of them has been seen at the window.' },

  // ================================================================ 11. Hell: who laid me on that altar?
  // In the archive where every yes is filed there is a drawer full of Tuesdays.  Leaves: silence. The question of the first chapter, answered.
  // True: I did.  Believed: they did it to me.
  { id: 'l_hands', name: 'Four Hands', by: 'wenna_tolliver', at: 'contract_archive', need: { after: ['l_evening'] },
    offer: ['This is where they file the yeses.', 'My father brought a great many in. He never saw one come out.', 'There is one in there that is yours.', 'I should like to put your letter down. Look under the Tuesdays.'],
    yes: 'I will look under Tuesday', no: 'I do not want to know',
    steps: [
      { do: 'guardian', label: 'Get past whoever keeps the files' },
      { do: 'find', what: 'v_ink_desk', n: 4, where: 'end', as: 'open', label: 'The drawers: {n} of {of}', lines: ['Sundays. Full. It smells of candles.', 'Mondays. Full. Most of it is about Tuesday.', 'Thursdays. This one has never been opened.', 'Tuesdays. It opens before you have pulled.'] },
      { do: 'letter', hand: 'contract', from: 'The Archive of Signatures, under Tuesday', label: 'Read what lies on top', text: 'To the Lord at the Top, from Edric, King of a Country, at present staying with friends. Sir. They have drawn lots here for your altar, and it has come out Philip, who is six. I am told that it is an honour. I am told so by people who did not draw it. You will know, as a man of position, that one has other people for this. Kindly take one of them. I do not mind which. I enclose a ring. Edric R. He does not like the dark. If it cannot be helped.', back: 'Sir. With pleasure. Anybody who says the words. I return the ring. It is glass. V.', own: 'Let it be me.', mine: true, coal: 'and let them come back. pleaSe. PIP.', more: 'Charming. Granted. V.', then: [['it', 'Under the words somebody has made a mark. You know that stroke.'], ['hero', 'It is mine.']] },
      { do: 'meet', who: 'wenna_tolliver', where: 'end', label: 'Go to Wenna. She has her bag open', lines: [['it', 'She takes out the one that is for you, and reads out the front.'], ['it', 'A bell strikes. You see her mouth move. She does not say it twice.'], 'There. Delivered.', 'It is odd. I stand crooked without it.'] },
      { do: 'letter', hand: 'red', from: 'To the one who said it', label: 'Open it', text: 'I have waited for somebody to offer for longer than you would believe. I shall keep the chair warm. Do not hurry; I have found that people are better company when they have had a walk. You will want a coat. V.' } ],
    end: ['He thinks that you are coming up to sit down.', ['hero', 'I said that I would.'], 'So you did. Somebody has put something under it, though. In charcoal.', 'I should go home for a bit. They have been holding their breath.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Return to Sender', slot: 'amulet', text: 'Let my girl never have to carry this. A. Tolliver. Under it, in red: Granted. And across them both, in her hand: not known at this address.' } },
    after: ['I still go round. I had thought that I would stop. Then it was morning.'],
    book: 'Nobody laid you on that altar. You had said: let it be me. Nobody had ever asked you to supper.' },

  // A smith who cannot lie has not told you something since the first day, and may now.  Leaves: one is not all right, and then one is asked whether the boots are warm. The heart of it.
  // True: the buckles were open the whole night.  Believed: one was held.
  { id: 'l_tuesday', name: 'Tuesday', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['l_hands'] },
    offer: ['Hero! How are the.', ['hero', 'I have read it.'], ['it', 'He puts the hammer down. You have never seen him do that.'], { if: 'you_knew', say: 'You knew. You have known for weeks, and never said a word.' }, 'I made the irons. Somebody had to, and I am the smith.', 'Would you sit with me? Gertrude does not mind.'],
    yes: 'Sit down on the anvil', no: 'Not today',
    steps: [
      { do: 'stay', who: 'npc_upgrade', sec: 34, label: 'Sit with the smith', lines: ['I made them so that they open from the inside. I told nobody but you.', 'I thought: when it is dark, up you get, and off over the wall.', 'I had put bread behind the wall. And the other boot.', 'In the morning I went up. They were open, hero. The whole night.', 'You could have got up.', ['hero', 'And then they would have come for the boy.'], 'Yes. That is what I told Gertrude.'] },
      { do: 'find', what: 'l_gaolers_key', where: 'side', as: 'close', label: 'They hang behind the forge. Put one on', lines: ['It shuts with a small, well-made click.'], then: [['it', 'Two fingers. It opens. It always would have.'], ['hero', 'They are good buckles.'], ['it', 'He has to see to something in the fire.']] },
      { do: 'meet', who: 'folk_pip', label: 'Somebody is waiting to be talked to', lines: ['I wrote on it. With a coal. I put please.', ['hero', 'I saw.'], 'Did it work?', ['hero', 'Yes.'], 'Good.'] },
      { do: 'find', what: 'l_coffin_nail', where: 'house', as: 'read', label: 'The last house on the tanner side', lines: ['The door is nailed up. You can see in at the window.'], then: [['it', 'One room. One chair. One plate, washed and put away.'], ['hero', 'I lived here.']] } ],
    end: ['So. How are the boots?', ['hero', 'Warm.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Other Boot', slot: 'boots', text: 'It stood behind the temple wall all winter, next to a loaf. He says that it was for the birds. It is a very good boot.' } },
    after: ['Warm? Good. Good. I only ask.'],
    book: 'In the evening there was a pot of something on your step, and then there was another. By midnight there were fourteen. Nobody had seen anybody.' },

  // ================================================================ 12. The Castle: then what am I to do up there?
  // Behind the last grand door is a small one, and behind that a room with a narrow bed.  Leaves: it is unbearable, and nobody says so. A room.
  // True: he asked them. Once, politely, in the ninth week.  Believed: he never asked anybody for anything.
  { id: 'l_box', name: 'The Bottom of the Box', by: { thing: 't_arch_door', where: 'side', line: 'A small door, such as servants use. It is not locked.' }, at: ['throne_antechambers', 'last_stair'], need: { after: ['l_tuesday'] },
    offer: ['A narrow bed, made. A shaving glass with its face to the wall.', 'A box of letters. Every one of them has been answered.', 'There is one right at the bottom that has not.'],
    yes: 'Read it', no: 'It is not addressed to me',
    steps: [
      { do: 'letter', hand: 'neat', from: 'At the bottom of the box', label: 'Read the one at the bottom', text: 'My lords. It is the ninth week. I am quite well. It was to have been the one night and I expect there is some difficulty with the roads. If one of you could come up, for an hour, so that I might stand up and see to a few things. There is no hurry. A Thursday would do. Your servant, Velscour.' },
      { do: 'find', what: 'l_scroll', where: 'side', as: 'read', label: 'There is a ribbon round the rest', lines: ['Thirteen answers, on very good paper. He has ironed the ribbon.'] },
      { do: 'letter', hand: 'lords', from: 'Twelve lords; the Marches had two. At the foot of each: we are all so very grateful', label: 'Read the answers', text: 'I was in my boots, dear boy. I was on the stairs.\nNothing would have given me more pleasure.\nYou should see my doctors.\nMy man will be with you directly.\nYou cannot imagine what my week is.\nI did not get your letter.\nI am saving myself for something bigger.\nI have asked my wife.\nI pray for you.\nI took it to be rhetorical.\nI thought that my brother had.\nI thought that my brother had. (Another hand.)\nI should only have been in the way.' },
      { do: 'choose', title: 'There is a hook by the door', lines: ['On the table is a clean sheet. Nothing is written at its foot.', 'The hook is empty. There is a loop in your collar.'], opts: [
        { name: 'Leave the hook empty', line: 'It is waiting for another coat.', usual: true, sign: 'hand', say: [['it', 'You straighten the bed. There was nothing wrong with it.']] },
        { name: 'Hang up your coat', line: 'You go on without it until the next guardian is dead.', sign: 'keep', flag: 'coat_left', pawn: 'chest', say: [['it', 'It looks as if somebody lived here.']], end: [['it', 'You go on in your shirt. It is colder than one would think.']], book: 'For one night there was a coat on the hook. The door had been left open, so that it could be seen from the chair.' } ] } ],
    end: [['it', 'The bed was made for one night. Nobody has ever slept in it.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Ribbon', slot: 'ring', text: 'Blue once. It has been tied and untied until it is as thin as a hair, and somebody has ironed it.' } },
    book: 'He wrote to them once. It is a short letter, and there is no reproach in it.' },

  // An old captain looks at a drawing of the most dreadful prison in the world, and knows what it is.  Leaves: one wants to cheer, and to cry, and to find a pencil. The turn of the whole story.
  // True: twelve chains, twelve hands, by the hour; and every town has gone on doing its share without knowing.  Believed: somebody has to sit there.
  { id: 'l_rota', name: 'I Know What This Is', by: 'npc_captain', at: 'herrington_hollow', home: true, need: { done: ['l_tuesday'], after: ['l_box'] },
    offer: ['Twelve chains. Twelve hands. And in the middle, one man.', 'I know what this is.', ['hero', 'It is a prison.'], 'It is not a prison. It is a duty roster.', 'Twelve were to take turns. The first one went on, and the rest went home.'],
    yes: 'Say that again', no: 'Give me a moment',
    steps: [
      { do: 'stay', who: 'npc_captain', sec: 26, label: 'Go over the tablecloth with him', lines: ['Look. Here they listen at a well. Here they answer when it knocks.', 'Here they ring. Here they stamp. I took it all for bad habits.', ['it', 'He puts a crumb on every town. It makes a ring.'], 'They never stopped. They have only forgotten what it was for.', 'Show me these lamps of yours. I must run round a thing to understand it.'] },
      { do: 'rota', where: 'side', lamps: 12, held: true, label: 'Keep all twelve lamps alight: {lit} of 12', who: [['npc_upgrade', 'Nights. With Gertrude'], ['folk_bess', 'Before the bread'], ['folk_gorm', 'I am up anyway. I count'], ['folk_brina', 'When the horses are in'], ['folk_tobin', 'I do not sleep. I only lie there'], ['folk_odo', 'Fridays, from the first bird'], ['folk_rosette', 'While the dew is down'], ['folk_greta', 'After the washing-up'], ['folk_ulf', 'Any of them'], ['folk_zahra', 'While the soup stands'], ['folk_pip', 'After my tea'], ['folk_edric', 'Is there a chair? No. Of course not. One will stand']], lines: { up: ['It cannot be done. I can see that from here. Go on.'], out: [['it', 'Twelve. You stand in the middle, and your hands are empty.']] } } ],
    end: ['A hundred names. The first of them is only a stroke.', 'It comes out. Every hour of every day has somebody in it. But for one.', ['it', 'He looks at the empty row for a while. Then he rolls up the cloth.'], 'We shall have to manage.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Pencil, Sharpened Both Ends', slot: 'offhand', text: 'He has had it since the keep. It was to have been for the names of the relief.' } },
    names: [['varrow', '...I have held... for two hundred years... an hour... is nothing...'], ['folk_edric', 'The hour before it gets light. One is awake.'], ['folk_pip', 'after my tea. pleaSe. PIP.']],
    book: 'A captain who once held a keep for four days, waiting for somebody to come, has found out how it is done. You ask.' },

  // A woman who unpicks a sleeve every Friday reads the letter that was kept from her, and says what she has done.  Leaves: one is asked to forgive somebody, and does it by asking about a sleeve.
  // True: she has mended every one of us and sent us up, hoping that we would sit down.  Believed: she is only waiting.
  { id: 'l_sleeve', name: 'Nothing to Wear', by: 'folk_lisandra', at: 'bellmourn', need: { done: ['l_rota', 'l_coat'], after: ['l_box'] },
    offer: ['You have been in his room. It is all over your sleeve.', 'Was the bed made?', ['hero', 'Yes.'], 'It would be. And did he ever ask for anything?'],
    yes: 'Give her the letter', no: 'Not that I saw',
    steps: [
      { do: 'give', who: 'folk_lisandra', what: 'the one from the bottom', label: 'Give her the one without an answer', lines: [['it', 'She reads it standing. She has to hold it a long way off.'], 'The ninth week. They told me that he was quite well.', 'I was free on Thursdays. I was free on all of them.'] },
      { do: 'stay', who: 'folk_lisandra', sec: 26, label: 'Stand still while she does the sleeve', lines: ['You asked me what the altars are for.', 'He needs somebody who says the words. I have mended every one of you.', 'I did the cuffs, and I said nothing.', 'I thought: let this one sit down. Then mine can come home.', 'It has been done for years. I unpick it on Fridays.'] },
      { do: 'choose', title: 'The needle has stopped', lines: [['it', 'One stitch is open. It is a small one.']], opts: [
        { name: 'Let her close it', line: 'Then she has nothing left to do on Fridays.', usual: true, sign: 'hand', say: ['There. It will outlast you. They all have.'] },
        { name: 'Take the arm away', line: 'You would have to come back for that stitch.', sign: 'keep', flag: 'l_sleeve_open', say: ['On Friday, then.', ['it', 'She has written it down before you are out of the door.']], book: 'One stitch is open in your left sleeve. Nobody goes up a hundred floors with that, unless they mean to come down again.' } ] } ],
    end: ['A hundred floors. And I have nothing to wear.', ['it', 'She looks at the empty row for a while. She writes nothing in it.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Thousand Years of Fridays', slot: 'ring', text: 'A thimble, worn through at the tip. She will not be wanting it this Friday.' } },
    after: ['I have had a thousand years to find a word for him. Late.'],
    book: 'The hook on the seamstress\'s door is empty. For the first time the coat has two sleeves.' },

  // For the third time somebody stands in the way, and this time she has a hundred floors behind her.  Leaves: one breathes out. A duel that need not be fought.
  // True: nobody has ever told her that one need not sit.  Believed: either she falls, or you sit down.
  { id: 'l_stair', name: 'I Can Do an Hour', by: 'averil_stroud', at: 'last_stair', need: { done: ['l_rota'], after: ['l_hour', 'l_sleeve'] },
    offer: ['That is far enough.', 'Nineteen came before you. Eleven I turned round. They sit by a fire.', 'Eight would not turn round. I have dug all eight myself.', 'Draw, or go home. I would so much rather that you went home.'],
    yes: 'I have brought something', no: 'Not yet',
    steps: [
      { do: 'choose', title: 'She stands on the last stair', lines: [], opts: [
        { name: 'Hold out the tablecloth', line: 'It is only a list. It has crumbs on it.', usual: true, sign: 'turn', flag: 'l_averil_hour', say: [['it', 'She reads it the way one reads a letter from home.'], { if: 'h_roses', who: 'it', say: 'Her finger has stopped at a row. While the dew is down, it says.' }, { if: 'h_roses', who: 'averil_stroud', say: 'That is my sister.' }, ['hero', 'Nobody sits. Everybody does an hour.'], ['it', 'She reads it again, from the top. Her sword is pointing at the floor.'], 'I sat for one hour.', 'I can do an hour.'] },
        { name: 'Draw', line: 'She has asked for it three times. She has said please.', sign: 'kill', flag: ['l_averil_hour', 'l_averil_hurt'], steps: [{ do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.1, label: 'Stand up to her, for the last time', lines: { rise: 'I am sorry. I am so very sorry.', win: ['You have dropped something.', ['it', 'It is the tablecloth. She reads it, sitting on the stair.'], 'Why did you not say so?', 'Half an hour is what I can do now. It is the wrist.'], lose: ['Stay down. Please. This once.', ['it', 'Something has fallen out of your coat. She picks it up, and reads it.'], 'Why did you not say so?', 'I can do an hour.'] } }], hour: 'Half an hour. With the other hand.', book: 'Averil Stroud stood in the way of twenty people in forty years. The last of them hurt her before showing her a list.' } ] } ],
    end: [['it', 'She cuts the briar back, once, and gives you what was on it.'], 'That is for my sister. She will say that they are doing well.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Way Up', slot: 'weapon', text: 'Hers. She has stood on every stair in the world with it, facing down. She says that you may as well have it facing the other way.' } },
    hour: 'An hour. I know how long it is.', after: ['Go on up. I shall be on the third chain from the left.'],
    book: 'Averil Stroud stood in the way of twenty people in forty years, and let the last one by.' },

  // An old captain has climbed a hundred floors to say a sentence that nobody ever said to him, and a chair has been kept warm.  Leaves: this is it. The end begins.
  // True: the chair cannot have you; a boy has seen to that, and it is in writing.  Believed: one may get up again.
  { id: 'l_end', name: 'Let It Be Me', by: 'npc_captain', at: 'last_stair', need: { done: ['l_stair'] },
    offer: ['A hundred floors. The King was sick off the ninetieth. It has not landed.', 'Everybody had a letter this morning. One each, on very good paper.', 'Nobody has opened theirs. They have wrapped the sandwiches in them.', 'Gertrude is on the forty-first floor. He says that she is resting.', 'They are at the chains. Somebody has to go in, and get him up.', 'We shall be right behind you.', 'I have always wanted to say that to somebody.'],
    yes: 'I will go in', no: 'One more breath',
    steps: [
      { do: 'choose', at: 'throne_above', title: 'He has kept the chair warm', lines: [['velscour', 'You will have had a long climb. Sit.'], ['it', 'There is a cushion on it. It has been plumped up for you.']], opts: [
        { name: 'Hold out the tablecloth', line: 'It has crumbs on it, and a hundred names.', usual: true, sign: 'turn', say: [['velscour', 'How charming. You have brought a picnic.'], ['it', 'He has not read it. He has only seen the crumbs.']] },
        { name: 'Sit down', line: 'You said that you would.', sign: 'keep', flag: 'l_sat', then: true, say: [['it', 'It is warm. It fits. There is a letter in your hand already.']], steps: [{ do: 'letter', at: 'throne_above', hand: 'child', from: 'A button is enclosed', label: 'Read the letter in your hand', text: 'Dear Sir. My granny coughs all night and can not sleep. Could she stop. I have a button.', then: [['it', 'The pen has begun by itself. It has got as far as: Certainly.'], ['it', 'You put it down. It takes both hands.'], ['it', 'Then the chair lets go of you. It has to.'], ['it', 'Over the door hangs your page. In charcoal: and let them come back.'], ['velscour', 'Ah.']] }] } ] },
      { do: 'guardian', at: 'throne_above', names: true, label: 'Get Lord Velscour out of the chair' } ],
    end: [['it', 'It is very quiet. Then, a long way down, somebody unwraps a sandwich.']],
    pay: { gold: 4, xp: 4, thing: { name: 'The Hook by the Door', slot: 'amulet', text: 'It held nothing for a thousand years. Your coat has a loop. It fits.' } },
    book: 'Lord Velscour has been relieved.' },

  // ================================================================ after it
  // A town that never once asked you to supper has taken the nails out of a door.  Leaves: one is home. The quietest quest of all.
  // Nobody forgives anybody in a speech. There are not enough chairs.
  { id: 'l_supper', name: 'Supper', by: 'folk_greta', at: 'herrington_hollow', need: { done: ['l_end'] },
    offer: ['The nails are out. I have them in a bucket. They were in very deep.', { if: 'nail_out', say: 'Fifty-seven. Somebody had drawn the small one before us.' }, { if: 'nail_in', say: 'Fifty-nine. One of them was yours. We have kept it apart.' }, { if: 'nail_left', say: 'Fifty-eight. We each drew our own. That was the hard part.' }, 'We thought. That is, nobody has said it. We thought: supper.', 'It is one room. So we have carried the tables out to it.', 'Would you come? It is your house.'],
    yes: 'I will bring a chair', no: 'Give me a moment',
    steps: [
      { do: 'carry', what: 'h_bench', name: 'a chair', both: true, where: 'gate', to: 'house', label: 'Bring a chair', lines: { up: ['It is Tobin\'s. He says that he stands better.'], out: ['Every door in the street is open. There is nobody in any of them.'] } },
      { do: 'find', what: 'none', where: 'house', as: 'open', label: 'The last house on the tanner side', lines: ['The door is open. Somebody has oiled it. Everybody has.'] },
      { do: 'stay', who: 'folk_bess', sec: 44, feast: ['folk_bess', 'folk_edric', 'folk_ulf', 'folk_pip', 'folk_zahra', 'folk_gorm', 'folk_greta', 'folk_tobin', 'folk_hilda', 'folk_marta', 'folk_dain', 'folk_hale'], label: 'Sit down to supper', lines: ['The dark one is yours. It always was.', ['folk_edric', 'Is this taken? One does not mind the floor. One has got used to it.'], ['folk_edric', 'Somebody is sitting on one. It is warm. Who is it?'], ['folk_ulf', 'It is Ulf, Your Majesty. You are very bony.'], ['folk_pip', 'When I am king this can be the castle. I have to be asked in.'], ['hero', 'You are asked.'], ['npc_upgrade', 'A paladin does not weep. I am rusting.'], ['folk_zahra', 'Then rust away from the soup.'], ['folk_gorm', 'Sixty. I have counted twice. It comes out.']] } ],
    end: [['it', 'You are the last to sit down. Somebody looks up.'], ['folk_tobin', 'New face. Try to keep it.'], ['it', 'Nobody laughs. And then everybody does.']],
    pay: { gold: 3, xp: 3, thing: { name: 'One Plate', slot: 'offhand', text: 'It was washed and put away for a long time. It is in the wash with fifty-nine others now, and nobody can say any more which one it is.' } },
    names: [['folk_greta', 'Tuesdays. I should like it to be Tuesdays.']],
    book: 'Nobody said that they were sorry. They did the washing-up, all of them, and it took until morning, because nobody would go home first.' },

  // The watch holds, but for one hour in the week, and one night the hero stands it.  Leaves: one is a little afraid, and content. A night watch.
  // True: what knocks only wants to know that somebody is in.  Believed: it wants to get out.
  { id: 'l_watch', name: 'Somebody Is In', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_supper'] },
    offer: ['We hold. A hundred people are not a chair, but we hold.', { if: 'l_sat', say: 'You have sat in it. Was it soft? No. Do not tell me.' }, 'It leaks a little round the edges. That is what you have out there.', 'And one row is empty. You know which. Nobody ever takes it.', 'I would, but I am asleep by then. I sleep now. It is delightful.'],
    yes: 'I will stand it', no: 'Not this week',
    steps: [
      { do: 'stay', what: 'v_lantern', where: 'side', sec: 40, knock: true, label: 'Stand the empty hour', lines: [['it', 'It is very still.']], answer: [['hero', 'Yes. Somebody is in.'], ['it', 'It does not knock again.']] } ],
    end: ['Quiet night?', ['hero', 'It knocked once.'], 'It always does. I have got fond of it. No. I have not.', 'You cannot stand every Thursday. I shall think of somebody.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Empty Hour', slot: 'amulet', text: 'An egg timer from the kitchen of the Keep. It runs for exactly as long as one can bear.' } },
    after: ['One hole in the whole week. I dream of it. I snore, the geese say.'],
    book: 'On the tablecloth there is one row with nothing in it. The captain has put the salt there, so that nobody sees.' },

  // Somebody has been at the captain's tablecloth, with ink.  Leaves: one puts the thing down and looks at the wall for a while. The last line of the story, and it is one word.
  // Nobody says anything about it. Nor should you.
  { id: 'l_ink', name: 'Red Ink', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_watch'], felled: ['unbound'] },
    offer: ['Somebody has been at my tablecloth.', 'I only went to see about the kettle.', 'It is ink. It will not come out.'],
    yes: 'Let me see', no: 'Try salt',
    steps: [
      { do: 'find', what: 'l_scroll', as: 'read', where: 'gate', label: 'Look at the tablecloth', lines: ['The salt has been moved to one side. It has been moved very politely.'] },
      { do: 'letter', hand: 'red', from: '', label: 'Look at the empty row', text: 'Thursdays.\n\nV.' } ],
    end: [['it', 'The captain reads it twice. Then he sharpens his pencil, and puts a tick.']],
    pay: { gold: 4, xp: 4 }, names: [['velscour', 'Thursdays.']],
    book: 'It comes out.' },
].map((q) => ({ long: true, ...q }));
