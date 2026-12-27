// The long line: Let It Be Me. Twenty-five quests in thirteen chapters, one for each land; the only book that may tell what docs/STORY.md keeps back, and the only one in which anybody says Thursday. How a quest is written down: docs/QUESTS.md.
// How it goes on: each chapter waits for the one before it (`after`: done, or its land cannot be walked yet, and then it is caught up with later). The letters stand here exactly as in STORY 7: whoever changes one changes both.
// Who carries it: Captain Vane (l_face, l_rota, l_end, l_watch, l_ink) · Homunculus (l_buckles, l_tuesday) · Wenna Tolliver, at a halt in every land (l_weigh l_stump l_name l_last l_rail l_through l_evening l_hands) · Averil Stroud, three times (l_rain l_hour l_stair) · whoever wrote (l_handles l_sure l_hear l_wire) · Lisandra (l_coat).
// What is laid down early and paid late: the dark loaf (l_face > l_supper) · sixty souls, crossed out (l_face > l_supper) · the red pin (l_face) · buckles that open from the inside (l_buckles > l_tuesday) · an envelope with nothing in it (l_weigh > l_hands) · one can send it back, once (l_sure > the thing Wenna gives away in l_hands) · twelve lamps (l_evening > l_rota) · Thursdays (l_face > l_box > the Throne > l_ink). Nobody ever points at any of it.
// FLAGS: l_sent (Marrin's second letter went up) · l_emmet_sat (the physician has put the stretcher down) · l_plan (the hero has the drawing of twelve hands) · l_averil_hour (she comes up the chains) · you_knew (eight slips about Tuesday were heard before chapter 11).  From other books: rose_glove (hollow.js).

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
  velscour: { name: 'V.', job: 'Answers everybody', k: 'royal', model: 'folk_halric', look: 'never stands anywhere in this book: he only signs', say: ['We shall see.', 'One moment.'] },
};
export const HALTS = {};

export const QUESTS = [
  // ================================================================ 1. The Vale: who laid me on that altar?
  // A captain who wants a hundred names for a watch puts somebody down who has none.  Leaves: one smiles, and something itches. A comedy at a table.
  // True: every one of them knows you, and has promised not to say so.  Believed: one is new here.
  { id: 'l_face', name: 'New Face', by: 'npc_captain', at: 'herrington_hollow', home: true,
    offer: ['Name?', ['hero', 'I do not know.'], 'Rank?', ['hero', 'I do not know that either.'], 'A volunteer, then. I need a hundred for the watch.', 'Ask at the gate what they have you down as. I like things to agree.'],
    yes: 'I will ask at the gate.', no: 'I am not a volunteer.',
    steps: [
      { do: 'meet', who: 'folk_gorm', label: 'Ask the watchman what you are down as', lines: ['I have you down as one. In. That is what I write: one, in.', ['hero', 'And under what name?'], 'It is only a tally. New face. Try to keep it.'] },
      { do: 'find', what: 'h_notice_board', as: 'read', label: 'Look at the board by the gate', lines: ['Souls: sixty. Somebody has crossed that out, and put fifty-nine.'] },
      { do: 'meet', who: 'folk_bess', label: 'Take the captain his bread', lines: ['That is for him. And this is for you. You look thin.', 'The dark one, you always. Everybody. Everybody takes the dark one.'] } ],
    end: ['No name. Then I shall put: one.', 'That leaves ninety-nine. And when could you do?', ['hero', 'Whenever it is.'], 'Everybody can do whenever. Nobody can ever do Thursdays.'],
    pay: { gold: 1, xp: 2, thing: { name: 'A Red Pin', slot: 'amulet', text: 'On his map the red pins are the dead. He had this one in already. He pulled it out when you came up to the table, and would not say why.' } },
    who: 'hero', hour: 'Whenever it is.', after: ['Ninety-nine. I say it every morning. One gets used to a number.'],
    book: 'There is one name on a tablecloth that has room for a hundred. It is not a name. It says: one.' },

  // A smith wants his buckles back from the temple, and would like not to be asked what they were for.  Leaves: one laughs at him, and then looks at one's wrists. A comedy with a hole in it.
  // True: he made them to open from the inside, and they had been open all night.  Believed: he is stingy about brass.
  { id: 'l_buckles', name: 'They Are Good Buckles', by: 'npc_upgrade', at: 'herrington_hollow', home: true, need: { done: ['l_face'] },
    offer: ['Hero! Good boots. Excellent boots. How are the boots?', ['hero', 'You wanted something.'], 'I lent somebody some irons. For a thing in the temple.', 'I should like my buckles back. They are good buckles.'],
    yes: 'I will fetch your buckles.', no: 'The boots are fine.',
    steps: [
      { do: 'find', what: 'l_gaolers_key', n: 4, at: 'ruined_temple', where: 'far', as: 'take', label: 'Buckles from the altar: {n} of {of}', lines: ['A strap, and the buckle on it. It is not torn.', 'The second is not cut, either.', 'The third has a small brass tongue. It is on the inside.', 'One pulls with two fingers, and it opens.'], then: [['hero', 'I had two fingers.']] } ],
    end: ['One, two, three, four. They have kept beautifully.', ['hero', 'Who were they for?'], 'Boots! I was about to say something about boots.', { say: 'A paladin does not lie. He may, however, hammer.', act: 'chop' }],
    pay: { gold: 1, xp: 2, thing: { name: 'Brass Tongue, Spare', slot: 'ring', text: 'He made five, in case. It opens from the inside. He has gone red, and says that it is the forge.' } },
    after: ['How are the boots? I ask everybody. It is a perfectly ordinary question.'],
    book: 'The buckles hang behind the forge, on the one nail that he cannot see from the anvil.' },

  // A carrier has lost three letters out of her father's bag, and one of them turns out to be an envelope.  Leaves: a cold spot. A ghost story by weight.
  // True: it is the King's letter, it was answered, and there is one in her satchel for you.  Believed: paper blows about.
  { id: 'l_weigh', name: 'I Weigh Them', by: 'wenna_tolliver', at: 'gallows_road', home: true, need: { done: ['l_buckles'] },
    offer: ['Hold this string. Higher. No, it is light. It is still light.', 'My father dropped his bag on the temple stair. The wind has had three.', 'I do not read them. I weigh them, and three are missing.', 'They will be in the fields. Paper goes where people have been.'],
    yes: 'I will look in the fields.', no: 'Let the wind have them.',
    steps: [
      { do: 'find', what: 'l_scroll', n: 3, at: 'crowfield', where: 'way', as: 'take', label: 'Letters in the field: {n} of {of}', lines: ['To the Lord at the Top. It smells of cow.', 'To the Lord at the Top. The stamp is upside down. So is the spelling.', 'To the Lord at the Top, from Herrington Hollow. It is open, and empty.'], then: [['hero', 'Somebody at home wrote to somebody.']] } ],
    end: ['A red tick. So it has been up, and it has been answered.', ['hero', 'By whom?'], 'By the one at the top. He answers all of them.', ['hero', 'Is there one for me?'], 'No.', ['it', 'She has said it to the scale.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Postage', slot: 'ring', text: 'A copper ring off a mail sack. It is what she pays whoever carries for her. Nobody has ever thought of asking for more.' } },
    flag: 'l_envelope', hour: 'Mornings. It is on my way round.', after: ['There is nothing for you. I said so.', 'Forty-four. One of them is only an envelope. I weigh it all the same.'],
    book: 'Wenna Tolliver has her forty-four again. One of them is empty, and she has noticed that it is not the lightest.' },

  // Somebody in armour the colour of rain asks the hero to go home, and means it.  Leaves: one is ashamed, and does not know of what. A duel.
  // True: she has been where you are going.  Believed: she is in somebody's pay.
  { id: 'l_rain', name: 'Go Home', by: 'averil_stroud', at: 'altar_beneath', need: { done: ['l_weigh'] },
    offer: ['You are going up. One can tell by the shoulders.', ['hero', 'Somebody up there knows who I am.'], 'He does. That is what he is good at.', 'Go home. I mean it well.', ['hero', 'I have none.'], 'Then I am sorry. Would you draw, please?'],
    yes: 'Draw.', no: 'Not today.',
    steps: [
      { do: 'duel', who: 'averil_stroud', foe: 'averil', label: 'Stand up to her', lines: { win: ['That was very good.', 'Good is what he likes.'], lose: ['Stay down a moment. It is only breath. It comes back.', 'I did that as gently as it can be done.'] } },
      { do: 'guardian', label: 'Fell the lord of the Vale' },
      { do: 'find', what: 'p_briar', where: 'end', as: 'touch', label: 'Something lies on the last step', lines: ['A rose, cut this morning. There is blood on the thorns, and it is hers.'] } ],
    end: [['it', 'She has waited to see whether you would go home. Then she has gone up.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Good Advice', slot: 'gloves', text: 'Go home, she said. They fit well, and there are thorns on the inside.' } },
    book: 'A woman in armour the colour of rain asked you to go home. Nobody else in the Vale has ever said please.' },

  // ================================================================ 2. The Forest: what does he want for it?
  // A father has been pretending to be a tree stump for seventeen years, so as not to be given a letter.  Leaves: one would like to sit down beside him. A letter, refused.
  // True: he knows what is in it, and is afraid of what it costs. It costs nothing.  Believed: it is a bill.
  { id: 'l_stump', name: 'He Is Being a Stump', by: 'wenna_tolliver', at: ['charcoal_camp', 'black_wood'], home: true, need: { after: ['l_rain'] },
    offer: ['You see him, by the fire? He has seen me. He is being a stump.', 'I have had this one for him for seventeen years. He will not take it.', 'A letter that is not taken gets heavier. I have it on the scale.', 'He does not know you. He might forget to be afraid.'],
    yes: 'I will give it to him.', no: 'Leave him be.',
    steps: [
      { do: 'give', who: 'hob_marrable', what: 'a letter', label: 'Give the stump his letter', lines: ['Is it heavy?', ['hero', 'No.'], 'Then read it to me. I know my half. I have never heard his.'] },
      { do: 'letter', hand: 'shaky', from: 'Hob Marrable, charcoal burner', label: 'Read it to him', text: 'My girl went in after the goat. I called till I had no voice. The goat came home. I am not asking for her, I know what people are when they ask for that. Only let nobody be lost in there again. Nobody\'s child. Not ever. Hob Marrable, charcoal burner.', back: 'Nobody will be lost in there again. I shall always know exactly where they are. V.',
        then: [['hob_marrable', 'Exactly where they are. That is more than I ever did.'], ['hob_marrable', 'I have waited seventeen years for somebody to come about the money.'], ['hob_marrable', 'Nobody has. That is what frightens me.'], ['hob_marrable', 'Put it where the wood can read it. It ought to know who asked.']] },
      { do: 'find', what: 't_root_mass', where: 'far', as: 'lay', wakes: 'root_crawler:3', label: 'Nail it up where the wood can read it', lines: ['The bark closes over it. It has kept that, too.'] } ],
    end: ['Did he sign for it?', ['hero', 'The wood did.'], 'That will do. I have had worse.', ['hero', 'He wants nothing for it. The one at the top.'], 'No. He never has. You would be surprised what that weighs.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Seventeen Years of Not at Home', slot: 'shoulders', text: 'Her father carried it until his coat had a hollow there. The hollow has been let out twice.' } },
    after: ['One lighter. I keep listing to the other side.'],
    book: 'Hob Marrable has had his letter. He still turns into a stump when she comes by, but he waves.' },

  // ================================================================ 3. The Fen: why would anybody ask him?
  // There is a letter for you, and you may have it if you say your name.  Leaves: one laughs three times, each time less. A comedy about a whole town with a hot potato in its mouth.
  // True: they all know it, and each of them nearly says it.  Believed: they have forgotten, or are rude.
  { id: 'l_name', name: 'Ask for It by Name', by: 'wenna_tolliver', at: 'stiltwick', need: { after: ['l_stump'] },
    offer: ['I told you there was nothing for you.', 'There is one for you.', 'I cannot give it you. You have to ask for it by your name.', ['hero', 'I do not know my name.'], 'Then somebody at home will. It is a small place. They will have noticed.'],
    yes: 'I will ask them at home.', no: 'You could tell me.',
    steps: [
      { do: 'find', what: 't_lectern', at: 'herrington_hollow', as: 'read', label: 'Look yourself up in the register', lines: ['A page has been cut out of the parish book. It was done very neatly.'] },
      { do: 'meet', who: 'folk_tobin', at: 'herrington_hollow', label: 'Ask Old Tobin, who has known everybody', lines: ['Your name? It is.', ['it', 'He stands up. He sits down again.'], 'It is a good one. That is all that I can tell you.'] },
      { do: 'listen', who: ['folk_gorm', 'folk_brina'], at: 'herrington_hollow', label: 'Hear what they say at the gate', lines: [['folk_gorm', 'Did you get asked as well?'], ['folk_brina', 'I said that I am bad with names.'], ['folk_gorm', 'You know every horse that ever went through this gate.'], ['folk_brina', 'The horses do not ask.']] },
      { do: 'meet', who: 'folk_pip', at: 'herrington_hollow', label: 'Ask somebody who cannot lie yet', lines: ['I know it! I promised. I can say what it rhymes with.', ['hero', 'What does it rhyme with?'], 'I promised that as well.'] } ],
    end: ['Nobody, then. No. I did not think so.', 'It is on the front. I could read it out. It is against the rules.', 'It is not heavy, if that helps. It weighs exactly as much as a yes.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Half a Bun, from Pip', slot: 'amulet', text: 'He gave it to you for not asking a third time. He had been saving the other half for this, too.' } },
    after: ['It is still here. It will not go off.'],
    book: 'Sixty people know what you are called. You have asked four of them, and every one went to see about something in the oven.' },

  // A physician has carried a stretcher for years with nobody at the other end, and in his pocket is a letter that says he may put it down.  Leaves: one's hands hurt. A war story without a war.
  // True: he asked that nobody should die, because he could not carry any more of them out. Now he can never stop carrying them in.  Believed: he is looking for a hospital.
  { id: 'l_handles', name: 'You Have Two Hands', by: 'emmet_sallow', at: ['leechwater', 'reedmaze', 'stiltwick'], need: { after: ['l_name'] },
    offer: ['You. You have two hands. Take the other end.', 'There is nobody at the other end. There has not been since the thaw.', 'It is not far. It only never stops.', 'Careful. He is awake. They are all awake.'],
    yes: 'Take the other end.', no: 'I cannot carry him.',
    steps: [
      { do: 'lead', who: 'emmet_sallow', label: 'Carry the other end', lines: { up: ['Left foot first. He likes to be told.'], on: ['I wrote to the bishop. I wrote to the college. I wrote to a king.', 'Nobody answered. Then somebody gave me an address.', 'He answered by return of post. Do you know what that is like?'], fear: 'Do not put it down. Not here.', out: ['There. You may let go. I cannot, but you may.', 'It is in my waistcoat. Read it to me. I should like to be sure.'] } },
      { do: 'letter', hand: 'neat', from: 'Emmet Sallow, physician', label: 'Read what is in his waistcoat', text: 'Sir. I have four hundred in the church and eleven beds. I am not a religious man, so I write to you. I know better than to ask for a cure. Only let them not die. I cannot carry any more of them out. Emmet Sallow, physician.', back: 'They will not. You may put down the stretcher. V.' },
      { do: 'choose', title: 'He may put it down', lines: ['There. It does say so.', ['it', 'He has not put it down.']], opts: [
        { name: 'Take your end again', line: 'There is always one more, and he has a good hand.', usual: true, sign: 'hand', say: ['Good. Left foot first.'], end: ['Eleven today. None of them is any better. One of them told a joke.'], book: 'Emmet Sallow goes round with his stretcher. At the other end there is mostly somebody now. They take turns, though nobody has called it that.' },
        { name: 'Loosen his fingers', line: 'He will have to look at them.', sign: 'keep', flag: 'l_emmet_sat', say: [['it', 'They do not open by themselves. You do it one at a time.'], 'Oh.', 'I had forgotten that they were mine.'], end: ['I have sat down. There is a chair here. There always was, they say.'], hour: 'Now and then. I have to practise going home.', book: 'Emmet Sallow sat for an afternoon with his hands in his lap. In the evening he washed them, and went back in. Without the stretcher.' } ] } ],
    end: ['Eleven today. None of them is any better. One of them told a joke.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Other End', slot: 'gloves', text: 'Two handles, worn to the shape of a hand. Not of his.' } },
    hour: 'Between rounds. There is no between, but put me down.', after: ['Left foot first. You remember.'],
    book: 'Emmet Sallow goes round with his stretcher. At the other end there is mostly somebody now.' },

  // ================================================================ 4. The Sand: does he never refuse?
  // Ten kings asked for the same thing on the same day, and all ten were told yes.  Leaves: a laugh that goes dry. A farce among the dead.
  // True: each was to be the last, so none of them can go first.  Believed: ten tombs with ten curses.
  { id: 'l_last', name: 'After You', by: 'wenna_tolliver', at: ['red_canyon_tombs', 'pyramid_khepra', 'caravan_road'], home: true, need: { after: ['l_handles'] },
    offer: ['Ten of these went up on one day. Ten seals, and one sentence.', 'I took it for one man with ten rings.', 'Ten answers came down. I cannot deliver a single one. They are all out.', 'Dead, I mean, and out. Lay them on the lids, would you?'],
    yes: 'I will lay them down.', no: 'Let them come and ask.',
    steps: [
      { do: 'find', what: 't_sarcophagus', n: 4, where: 'way', as: 'lay', label: 'Letters for the kings: {n} of {of}', lines: ['Nobody in. Scratched on the inside of the lid: after you.', 'Nobody in. This one says: no, no. After you.', 'This one has been walked out of so often that there is a step.', 'And over this door, a hand high: let me be the last.'] },
      { do: 'letter', hand: 'neat', from: 'Ten kings, ten seals', label: 'Read one. They are all the same', text: 'Let me be the last.', back: 'You shall be. V.' },
      { do: 'listen', who: ['king_ones', 'king_twos'], where: 'side', label: 'Two of them are talking by a grave', lines: [['king_ones', 'After you.'], ['king_twos', 'I could not possibly. I am to be the last.'], ['king_ones', 'So am I. I have it in writing.'], ['king_twos', 'So have I.'], ['it', 'They bow. They have bowed so often that the floor has four hollows.']] } ],
    end: ['Did they take them?', ['hero', 'They let each other go first.'], 'All ten. And he said yes to all ten.', ['hero', 'Does he ever say no?'], 'I have weighed a great many of his. A no would weigh something.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Let Me Be the Last', slot: 'ring', text: 'The seal of one of ten kings. All ten were cut by one man, on one day. He is said to have asked whether they had spoken to each other.' } },
    after: ['Sand in the bag. It weighs nothing, and there is such a lot of it.'],
    book: 'Ten kings stand round one grave in the evenings, and wait for somebody to begin.' },

  // ================================================================ 5. The Seas: does he know what he is doing?
  // A woman who asked the sea for one man and got everything back would like to write again.  Leaves: whichever one does, one goes down that stair more quietly. The choice of the first half.
  // True: he asked her whether she was sure. She was angry, and she was. She means to give back everybody else's.  Believed: she wants to take back a mistake.
  { id: 'l_sure', name: 'Everything', by: 'marrin_teague', at: 'ninth_bell', need: { after: ['l_last'] },
    offer: ['I laid his place for nineteen years. Now he sits in it.', 'So does the one next door, in hers. And the one after that.', 'The top one asked me whether I was sure. My own sister never did.', 'I should like to write again. There is no dry paper in this town.'],
    yes: 'I will find you dry paper.', no: 'Sleep on it.',
    steps: [
      { do: 'take', what: 'a dry sheet', n: 3, at: ['wreckers_cove', 'dawnwake', 'gullwrack_light'], label: 'Dry paper: {n} of {of}' },
      { do: 'letter', at: 'ninth_bell', hand: 'neat', from: 'Marrin Teague, as it came back to her', label: 'Marrin Teague shows you the first one', text: 'He said he would be back for supper. That is nineteen years. I lay his place and my sister says it is not healthy. I do not want money. Let the sea give back what it took. Marrin Teague.', back: 'Everything? V.\n\nAnd under it, in her hand, sent up again by the same post: Everything.' },
      { do: 'choose', title: 'It only wants taking to the post', at: 'ninth_bell', lines: [['it', 'She writes one line. It takes her the whole candle.'], 'Read it out. I have not the courage.', ['hero', 'Take the others back. Leave me mine.'], 'It is not a nice letter. I know what it is.'], opts: [
        { name: 'Put it on the fire', line: 'Then they stay, all of them, and she has to meet them on the stair.', usual: true, sign: 'candle', say: ['No. I did not think that you would.', 'Put the kettle on, then. They will all be here at nine.'], end: ['He wants more salt. Nineteen years in it, and he wants more salt.'], book: 'Marrin Teague greets every one of them on the stair. She has learnt their names, and is careful not to say them.' },
        { name: 'Take it to the post', line: 'Every other house in the street loses somebody a second time.', sign: 'quick', flag: 'l_sent', say: ['Go quickly. Before I am sorry.'], steps: [{ do: 'wait', places: 2, label: 'Wait for an answer: {n} of {of}' }, { do: 'letter', hand: 'red', from: 'By return of post, to Marrin Teague', label: 'An answer has come', text: 'Madam.\n\nI did ask.\n\nV.' }], end: ['Well. He did.', 'I have laid for him. What else should I do.'], book: 'The answer hangs over the stove, where other people have a saint. Nobody on the stair knows what she asked for the second time. She does.' } ] } ],
    end: ['He wants more salt. Nineteen years in it, and he wants more salt.'],
    pay: { gold: 2, xp: 2, thing: { name: 'A Penny Stamp', slot: 'ring', text: 'One word, by the same post. It was the dearest penny that anybody in Ninth Bell ever spent, and it was a wet year for pennies.' } },
    hour: 'After nine. When they have all sat down.', after: ['It is all right. One can hear them breathe. Most of them.'],
    book: 'Marrin Teague greets every one of them on the stair.' },

  // ================================================================ 6. The Deep: who carries the letters?
  // A carrier wants to know why one of the twelve mail bags on the Express is always warm.  Leaves: one looks up. A train story.
  // True: it is prayers. All of it goes up to the same address.  Believed: somebody is sleeping in the bag.
  { id: 'l_rail', name: 'The Warm Bag', by: 'wenna_tolliver', at: ['blackwick_junction', 'stiltwick'], need: { after: ['l_sure'] },
    offer: ['This is as far as I walk. From here it goes by rail.', 'All of it goes up. The Express has a car for the post.', 'Twelve bags. I hang them out, and she takes them. One is always warm.', 'There is nothing in it, they say. I should like to know what sort.'],
    yes: 'I will look in the post car.', no: 'Let it roll by.',
    steps: [
      { do: 'guardian', at: 'iron_express', label: 'Stop the Express, and look into the post car', then: [['it', 'Twelve bags. Eleven are letters.'], ['it', 'The twelfth is prayers. They are still warm. Somebody has only just said them.'], ['it', 'In the cab, in a frame, hangs one that has been answered.']] },
      { do: 'letter', at: 'iron_express', hand: 'neat', from: 'O. Quill, stationmaster', label: 'Read what hangs in the cab', text: 'At fourteen minutes past six on the ninth the relief train came into Hangmans Gorge eleven minutes late, because the driver had stopped for a man with a broken cart. There were two hundred on the bridge. I have worked out what eleven minutes are. Let the trains never be late again. O. Quill, stationmaster.', back: 'They will not stop for anything. V.' },
      { do: 'meet', who: 'wenna_tolliver', at: ['hollowmere_halt', 'infernal_forge'], label: 'Tell the Carrier what sort of nothing', lines: [['hero', 'It is prayers.'], 'Those are not even addressed to him.', ['hero', 'Somebody sends them on.'], 'And you stopped it. She has not stood still in thirty-one years.', 'So for one night nobody got what he had asked for.', 'I went round and looked. Most of them had managed.'] } ],
    end: [['it', 'She writes it down: late, one night. Then she underlines it, twice.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Mailbag Number Twelve', slot: 'shoulders', text: 'Empty, and still warm. If one holds it to one\'s ear, somebody asks for rain, and somebody next door asks for none.' } },
    after: ['It goes up on the hour again. I watched it. I did not wave.'],
    book: 'The Iron Express was a night late, once. In four villages people still talk of how well they slept.' },

  // ================================================================ 7. The Peaks: who is he?
  // A bell-warden wants to know what the dead do all night who can hear nothing but her.  Leaves: one cannot swallow. A ghost story, in snow.
  // True: she wrote that they had only to look up. Now they lie on their backs and look up.  Believed: they lie awake because they are damned.
  { id: 'l_hear', name: 'They Had Only to Look Up', by: 'ingrith_hallow', at: 'bellmourn', home: true, need: { after: ['l_rail'] },
    offer: ['Speak up. Not that it helps.', 'I rang three days for help, once. A whole city took it for a wedding.', 'So I wrote to somebody. Now they hear me. They hear nothing else.', 'I ring them to sleep, one by one. I have never gone to look.'],
    yes: 'I will go and look.', no: 'Better not to know.',
    steps: [
      { do: 'find', what: 'l_scroll', as: 'read', label: 'Look at what hangs in the belfry', lines: ['It hangs in a frame between the ropes. They touch it as they go by.'] },
      { do: 'letter', hand: 'neat', from: 'Ingrith Hallow, Bell-Warden', label: 'Read what hangs in the belfry', text: 'We rang for three days. They could see the smoke from there, they had only to look up. They thought it was a wedding. I have rung for forty years and I do not ask to be thanked. Let them hear us. Ingrith Hallow, Bell-Warden.', back: 'They will hear nothing else. V.' },
      { do: 'follow', at: ['frozen_ossuary', 'white_waste'], label: 'See what the dead of Phobos do: {n} of {of}', signs: [['p_ice_a', 'A man on his back in the ice. His eyes are open.'], ['p_ice_b', 'A woman. She has taken her hat off, to see better.'], ['p_ice_a', 'A whole row, shoulder to shoulder. Not one of them looks at you.']], then: [['it', 'They are looking up.']] } ],
    end: ['Well? What do they do, all night?', ['hero', 'They lie on their backs. They look up.'], 'I wrote that. They had only to look up. I was so angry.', 'What sort of man answers a thing like that?', 'Ask the one who mends coats. She broke a needle when I swore at him.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Beeswax, for the Ears', slot: 'helm', text: 'Every ringer in Bellmourn has two plugs of it. Hers are as good as new.' } },
    after: ['I ring it a little softer now. They have heard me. One need not shout.'],
    book: 'Ingrith Hallow went up to the ice herself in the end. She lay down beside them for a while, and looked up. It is a very fine sky.' },

  // A woman who mends coats was engaged once, to the one you are going to kill.  Leaves: from here on one hates him differently. The middle of the story, told with pins in the mouth.
  // True: all of it.  Believed: she is an old woman with a cousin.
  { id: 'l_coat', name: 'A Long Engagement', by: 'folk_lisandra', at: 'bellmourn', home: true, need: { after: ['l_hear'] },
    offer: ['Take that off. Who mended it last? A blacksmith?', ['hero', 'Yes.'], 'One can see where he was sorry.', 'I need thread that holds. It wants somebody who died in a good coat.'],
    yes: 'I will find you a thread.', no: 'It will do as it is.',
    steps: [
      { do: 'take', what: 'good thread', n: 4, at: ['white_waste', 'frozen_ossuary'], label: 'Thread out of good coats: {n} of {of}' },
      { do: 'stay', who: 'folk_lisandra', at: 'bellmourn', sec: 46, label: 'Stand still while she sews', lines: ['Arms up. You are going to the top, they tell me.', ['hero', 'To kill him.'], 'I was engaged to him. It was a long engagement. Arms down.', 'There was a door that somebody had to sit against. For one night.', 'Twelve lords came, to draw lots for it. They were still discussing the hat.', 'He was twenty-six. He said: let it be me.', 'He left his good coat on a hook. He would be back for breakfast.', ['hero', 'And then?'], 'Breakfast.', 'I was told not to fuss.'] } ],
    end: ['There. That will hold. I cannot say the same for what is in it.', ['hero', 'I am still going up.'], 'I should hope so. Somebody ought to.', ['it', 'She bites off the thread. For a thousand years old, she has good teeth.']],
    pay: { gold: 3, xp: 3, thing: { name: 'Your Coat, Mended', slot: 'chest', text: 'New hem, new collar, and a loop sewn in at the neck, so that it can be left on a hook. She would not hear of leaving out the loop.' } },
    hour: 'She would rather not say.', after: ['Hang it up when you come in. That is all that I ask of anybody.'],
    book: 'Lisandra has mended your coat. The other one still hangs on her door. She has gone on with the sleeve.' },

  // ================================================================ 8. The Marches: what happens to whoever gets to the top?
  // An old soldier in a boy's coat wants to fetch his brother out of the wire, where he has been since Monday.  Leaves: one's arms are empty. A war story, the shortest there is.
  // True: it was a Monday sixty years ago, and the war has gone on so that it should not have been for nothing.  Believed: the brother is alive.
  { id: 'l_wire', name: 'Since Monday', by: 'tam_fallow', at: ['no_kings_land', 'red_badlands', 'ashen_wastes'], need: { after: ['l_coat'] },
    offer: ['Is it over?', ['hero', 'No.'], 'No. I only ask.', 'My brother is in the wire since Monday. That is his hand.', 'It was a Monday sixty years ago. I know that. I can count.', 'Somebody would have to keep them off me while I cut.'],
    yes: 'Cut. I will stand here.', no: 'Not under this fire.',
    steps: [
      { do: 'hold', who: 'tam_fallow', where: 'way', sec: 45, label: 'Keep them off him while he cuts', lines: ['Do not look round. He never liked being looked at.', 'That is the one hand. He has let go with the one hand.', ['it', 'He has him out. He stands there with his arms full of a coat.']] },
      { do: 'letter', hand: 'neat', from: 'Tam Fallow, his mark', label: 'There is a letter in the coat', text: 'Sir. They say it is over tomorrow and the kings will shake hands. My brother is in the wire since Monday. I am not clever. Only let it not have been for nothing. Tam Fallow, his mark. Written for him by the chaplain.', back: 'Then it had better go on. V.' },
      { do: 'lead', who: 'tam_fallow', to: 'gate', label: 'Bring them both out', lines: { up: ['I have him. You go in front.'], on: ['I asked for it not to have been for nothing.', 'They have been seeing to that ever since. Every day.'], fear: 'Mind him!', out: ['Here, under the thorn. It was always dry here.', 'You take the feet. Oh.', 'He weighs nothing.'] } } ],
    end: ['I ought to have asked for a spade.'],
    pay: { gold: 2, xp: 2, thing: { name: 'The Coat of a Boy of Eighteen', slot: 'chest', text: 'Both of them had one. The sleeves of this one were never let out.' } },
    hour: 'Any day but Monday.', after: ['It has not stopped. I thought that perhaps it would, if I got him out.'],
    book: 'Tam Fallow has buried his brother. He has asked at both headquarters whether it is over, and they have both said that they will look into it.' },

  // She who told you to go home tells you why, on the ground, because she would rather you practised on the ground.  Leaves: one does not want to win. A confession and a duel.
  // True: she sat there for one hour, forty years ago, and answered one nice letter.  Believed: she is a coward, or his.
  { id: 'l_hour', name: 'One Hour', by: 'averil_stroud', at: ['field_of_standards', 'gaol_marches', 'cinderhold'], need: { after: ['l_wire'] },
    offer: ['You did not go home.', ['hero', 'I said that I had none.'], 'Sit. No, on the ground. I would rather that you practised on the ground.', 'I am going to tell you something. And then you will go home.'],
    yes: 'I am listening.', no: 'Not now.',
    steps: [
      { do: 'stay', who: 'averil_stroud', sec: 50, label: 'Sit on the ground with her', lines: [{ if: 'rose_glove', who: 'hero', say: 'Somebody sends you this. For the left hand.' }, { if: 'rose_glove', who: 'it', say: 'She draws it on over the thorns. It fits. She does not ask from whom.' }, 'There is a chair at the top. He asks one to sit. So nicely.', 'He went for a walk round the room. He was so stiff. He laughed.', 'I answered one letter for him. It was a nice one.', 'Let the roses do well this year.', ['it', 'She turns her left hand over. The briar goes right through.'], 'I come from Thornwall.', ['hero', 'How long did you sit there?'], 'One hour.', 'Cruel people get bored, and get up. The kind ones want to help.', 'It is kind people that chair eats the world with. I have watched you.'] },
      { do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.05, label: 'She would rather break your leg', lines: { rise: 'I would rather break your leg than see you sit down.', win: ['Then I shall have to be on the stairs. At the very top.', 'I am so tired of stairs.'], lose: ['There. It will mend. Go home on it.', 'You are not going to, are you.'] } },
      { do: 'meet', who: 'folk_rosette', at: 'herrington_hollow', label: 'Take the rose to Rosette of Thornwall', lines: ['Is that from the Black Wood?', ['hero', 'It is from somebody who cuts on the slant.'], 'Put it in water, would you. I cannot see where I have put the jug.'] } ],
    end: [['folk_rosette', 'The roses are doing well.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Rose, in Water', slot: 'amulet', text: 'It has roots already. It is really doing very well.' } },
    book: 'Averil Stroud got up from that chair. As far as anybody knows, she is the only one who ever has. She says that she does not know how.' },

  // ================================================================ 9. Phobos: what does he want with me?
  // In a city where nobody may do anything, every door opens for one person.  Leaves: one would like to be stopped. A city that is very kind.
  // True: there is a standing order that you are to get to the top in good health.  Believed: luck.
  { id: 'l_through', name: 'To Be Let Through', by: 'wenna_tolliver', at: ['marches_gate', 'cinder_quarter', 'rookeries'], home: true, need: { after: ['l_hour'] },
    offer: ['Have you noticed? Nobody has asked you for your papers.', 'I have come through that gate for twenty years. They still count my teeth.', 'You walk at it, and it opens.', 'I do not like a thing to be light that ought to be heavy.'],
    yes: 'I will see who opens it.', no: 'I like open doors.',
    steps: [
      { do: 'follow', label: 'Find out who is being so kind: {n} of {of}', signs: [['h_notice_board', 'One exile, on foot, going north. To be let through. Underlined twice.'], ['h_lamp_post', 'The lamps are lit on one side of the street. It is your side.'], ['h_bench', 'A bed, made up. Soup, still hot. Nobody anywhere.'], ['l_scroll', 'Standing order. Not to be damaged. Under it, one letter, in red.']] },
      { do: 'slay', foe: 'uc_footman', name: 'The Officer of the Gate', title: 'One must be seen to try', trait: 'polite', where: 'far', size: 1.3, rise: 'I am so sorry about this. One has to be seen to try.', fall: 'Not the knees, they told us. Mind the knees.', label: 'Somebody has been told to lose to you', then: [['it', 'His sword is blunt. It has been blunted with great care.']] },
      { do: 'letter', hand: 'neat', from: 'Minutes of the Council of Phobos', label: 'Read what he carries in his hat', flag: 'l_minutes', text: 'Resolved, by eleven votes to none, the gallery having been cleared, that the Lord be asked to make this city safe. The clerk asked: from what. The clerk was asked not to write that down.', back: 'Safe it is. I have locked it. V.' } ],
    end: [['hero', 'They have orders not to hurt me.'], 'Then he wants you up there in good condition.', ['hero', 'What for?'], 'What does anybody want who has been sitting for a thousand years?', ['hero', 'To get up.']],
    pay: { gold: 2, xp: 2, thing: { name: 'Not to Be Damaged', slot: 'legs', text: 'An official label, tied on with official string. It was meant for the knees.' } },
    after: ['It weighs what it always did. I look at it more often, that is all.'],
    book: 'Every door between Phobos and the Castle has been oiled. You have not met anybody who knows who did it. They all have oil on their cuffs.' },

  // ================================================================ 10. The Sky: can nobody help?
  // Somebody up here once wrote to him too, and signed with a feather.  Leaves: one is more alone than before, and then not. A visit to people who are not at home.
  // True: heaven asked not to be asked; and the lamps in its cellar are the plan of a lock that was built for twelve.  Believed: there is somebody up here one can turn to.
  { id: 'l_evening', name: 'One Evening', by: 'wenna_tolliver', at: ['cloudbreak_cloister', 'pearl_gates', 'comet_road'], home: true, need: { after: ['l_through'] },
    offer: ['I have never been so far up. It does something to the ears.', 'One went up from here without a name. There was a feather in it.', 'So they have written to him as well. Up here. To him.', 'I had thought it would be lighter, this high. Would you knock?'],
    yes: 'I will knock.', no: 'They will be busy.',
    steps: [
      { do: 'find', what: 't_angel_statue', n: 3, where: 'way', as: 'touch', label: 'Knock: {n} of {of}', lines: ['She has her fingers in her ears. They have turned to stone, both of them.', 'This one has shut the window, and stands with his back to it.', 'The last one looks up. It asks whether it is evening yet.'] },
      { do: 'letter', hand: 'neat', from: 'No signature. A feather.', label: 'Read what they wrote', text: 'We hear all of it. You cannot know. All of it, at once, always, and the small ones are the loudest. We are not asking for much. One evening. Let them ask somebody else.', back: 'Send them to me. I have the evenings free. V.' },
      { do: 'rota', where: 'far', lamps: 12, sec: 42, flag: 'l_plan', label: 'Keep all twelve lamps alight: {lit} of 12', lines: { up: [['it', 'Twelve lamps in a ring, a green spark in the middle. They burn a breath.']], out: [['it', 'You have had five at once. You have never had six.'], ['it', 'Behind each lamp a hand is cut into the wall. No two are alike.'], ['hero', 'It was never meant for one.']] } } ],
    end: ['Well? Will they help?', ['hero', 'They have asked not to be asked.'], 'And what is that you have drawn there?', ['hero', 'Twelve hands. It is how he is held.'], ['it', 'She lays the drawing on her scale. It hardly moves.'], ['wenna_tolliver', 'That is odd. For so many hands.']],
    pay: { gold: 3, xp: 3, thing: { name: 'A Feather, Unsigned', slot: 'helm', text: 'It came with the letter. It is very white, and has been bitten all along the edge.' } },
    after: ['I have told nobody. Who would one tell? One would only have to pray.'],
    book: 'It is quiet in heaven in the evenings. They have got what they asked for. One of them has been seen at the window.' },

  // ================================================================ 11. Hell: who laid me on that altar?
  // In the archive where every yes is filed there is one with your weight on it.  Leaves: silence. The question of the first chapter, answered.
  // True: I did.  Believed: they did it to me.
  { id: 'l_hands', name: 'Four Hands', by: 'wenna_tolliver', at: 'contract_archive', need: { after: ['l_evening'] },
    offer: ['This is where they file the yeses.', 'I have brought a great many in. I have never seen one come out.', 'There is one in there that weighs exactly what yours does.', 'I should like to put yours down. Look under the Tuesdays.'],
    yes: 'I will look under Tuesday.', no: 'I do not want to know.',
    steps: [
      { do: 'guardian', label: 'Get past whoever keeps the files' },
      { do: 'letter', hand: 'contract', from: 'The Archive of Signatures, under Tuesday', label: 'Look under the Tuesdays', where: 'end', text: 'To the Lord at the Top, from Edric, King of a Country, at present staying with friends. Sir. They have drawn lots here and it has come out Philip, who is six. I am told that it is an honour. I am told so by people who did not draw it. You will know, as a man of position, that one has other people for this. Kindly take one of them. I do not mind which. I enclose a ring. Edric R. He does not like the dark. If it cannot be helped.', back: 'Sir. With pleasure. Anybody who says the words. I return the ring. It is glass. V.', own: 'Let it be me.', coal: 'and let them come back. pleaSe. PIP.', more: 'Charming. Granted. V.', then: [['it', 'The third hand is a good plain hand. You had not known that.'], ['hero', 'It is mine.']] },
      { do: 'meet', who: 'wenna_tolliver', where: 'end', label: 'Go to Wenna. She has her bag open', lines: [['it', 'She takes out the one that is for you, and reads out the front.'], ['it', 'A bell strikes. You see her mouth move. She does not say it twice.'], 'There. Delivered.', 'It is odd. One leans.'] },
      { do: 'letter', hand: 'red', from: 'To the one who said it', label: 'Open it', text: 'I have waited for somebody to offer for longer than you would believe. I shall keep the chair warm. Do not hurry; I have found that people are better company when they have had a walk. You will want a coat. V.' } ],
    end: ['He thinks that you are coming up to sit down.', ['hero', 'I said that I would.'], 'So you did. Somebody has put something under it, though. In charcoal.', 'I should go home for a bit. They have been holding their breath.'],
    pay: { gold: 3, xp: 3, thing: { name: 'Return to Sender', slot: 'amulet', text: 'Let my girl never have to carry this. A. Tolliver. Under it, in red: Granted. And across them both, in her hand: not known at this address.' } },
    after: ['I still go round. I had thought that I would stop. Then it was morning.'],
    book: 'Nobody laid you on that altar. You had said: let it be me. You had only ever been asked to supper twice.' },

  // A smith who cannot lie has not told you something since the first day, and may now.  Leaves: one is not all right, and then one is asked whether the boots are warm. The heart of it.
  // True: the buckles were open the whole night.  Believed: one was held.
  { id: 'l_tuesday', name: 'Tuesday', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['l_hands'] },
    offer: ['Hero! How are the.', ['hero', 'I have read it.'], ['it', 'He puts the hammer down. You have never seen him do that.'], { if: 'you_knew', say: 'You knew. You have known for weeks, and never said a word.' }, 'I made the irons. Somebody had to, and I am the smith.', 'Would you sit with me? Gertrude does not mind.'],
    yes: 'Sit down on the anvil.', no: 'Not today.',
    steps: [
      { do: 'stay', who: 'npc_upgrade', sec: 34, label: 'Sit with the smith', lines: ['I made them so that they open from the inside. I told nobody but you.', 'I thought: when it is dark, up you get, and off over the wall.', 'I had put bread behind the wall. And the other boot.', 'In the morning I went up. They were open, hero. The whole night.', 'You could have got up.', ['hero', 'And then they would have come for the boy.'], 'Yes. That is what I told Gertrude.'] },
      { do: 'find', what: 't_arch_door', as: 'open', label: 'The last house on the tanner side', lines: ['One room. One chair. One plate, washed and put away, to save somebody the trouble.'], then: [['hero', 'I lived here.']] },
      { do: 'meet', who: 'folk_pip', label: 'Somebody is sitting on the step outside', lines: ['I wrote on it. With a coal. I put please.', ['hero', 'I saw.'], 'Did it work?', ['hero', 'Yes.'], 'Good.'] } ],
    end: ['So. How are the boots?', ['hero', 'Warm.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Other Boot', slot: 'boots', text: 'It stood behind the temple wall all winter, next to a loaf. He says that it was for the birds. It is a very good boot.' } },
    after: ['Warm? Good. Good. I only ask.'],
    book: 'In the evening there was a pot of something on your step, and then there was another. By midnight there were nineteen. Nobody had seen anybody.' },

  // ================================================================ 12. The Castle: then what am I to do up there?
  // Behind the last grand door is a small one, and behind that a room with a narrow bed.  Leaves: it is unbearable, and nobody says so. A room.
  // True: he asked them. Once, politely, in the ninth week.  Believed: he never asked anybody for anything.
  { id: 'l_box', name: 'The Bottom of the Box', by: { thing: 't_arch_door', where: 'side', line: 'A small door, such as servants use. It is not locked.' }, at: ['throne_antechambers', 'last_stair'], need: { after: ['l_tuesday'] },
    offer: ['A narrow bed, made. A shaving glass with its face to the wall.', 'A box of letters. Every one of them has been answered.', 'There is one right at the bottom that has not.'],
    yes: 'Read it.', no: 'It is not addressed to me.',
    steps: [
      { do: 'letter', hand: 'neat', from: 'At the bottom of the box', label: 'Read the one at the bottom', text: 'My lords. It is the ninth week. I am quite well. It was to have been the one night and I expect there is some difficulty with the roads. If one of you could come up, for an hour, so that I might stand up and see to a few things. There is no hurry. A Thursday would do. Your servant, Velscour.' },
      { do: 'find', what: 'l_scroll', where: 'side', as: 'read', label: 'There is a ribbon round the rest', lines: ['Twelve answers, on very good paper. He has kept the ribbon.'] },
      { do: 'letter', hand: 'lords', from: 'Twelve lords, twelve hands', label: 'Read the twelve', text: 'I was in my boots, dear boy. I was on the stairs.\nNothing would have given me more pleasure.\nYou should see my doctors.\nMy man will be with you directly.\nI thought that my brother had. (Two of these.)\nYou cannot imagine what my week is.\nI did not get your letter.\nI am saving myself for something bigger.\nI pray for you.\nI have asked my wife.\nI took it to be rhetorical.\nI should only have been in the way.', back: 'We are all so very grateful.' } ],
    end: [['it', 'The bed is a hand too short. It has a hollow in it, even so.'], ['it', 'By the door is a hook. There is nothing on it.']],
    pay: { gold: 3, xp: 3, thing: { name: 'The Ribbon', slot: 'ring', text: 'Blue once. It has been tied and untied until it is as thin as a hair, and somebody has ironed it.' } },
    book: 'He wrote to them once. It is a short letter, and there is no reproach in it.' },

  // An old captain looks at a drawing of the most dreadful prison in the world, and knows what it is.  Leaves: one wants to cheer, and to cry, and to find a pencil. The turn of the whole story.
  // True: twelve chains, twelve hands, by the hour; and every town has gone on doing its share without knowing.  Believed: somebody has to sit there.
  { id: 'l_rota', name: 'It Was Built for Twelve', by: 'npc_captain', at: 'herrington_hollow', home: true, need: { done: ['l_tuesday'], after: ['l_box'] },
    offer: ['Twelve chains. Twelve hands. And in the middle, one man.', 'I know what this is.', ['hero', 'It is a prison.'], 'That is not a prison. That is a duty roster.', 'Somebody has filled in the first line, and gone home.'],
    yes: 'Fill in the rest.', no: 'Say that again.',
    steps: [
      { do: 'meet', who: 'npc_upgrade', label: 'Ask the smith for an hour', lines: ['A hundred floors? With Gertrude?', 'She has been up worse. No. She has not.', 'Put me down for the nights. She can come. She is iron.'] },
      { do: 'stay', who: 'npc_captain', sec: 32, label: 'Go over the tablecloth with him', lines: ['Look. Here they listen at a well. Here they answer when it knocks.', 'Here they ring. Here they lay a table, and let it down on a rope.', 'Here they stamp. I took it all for bad habits.', ['it', 'He puts a crumb on every town. It makes a ring.'], 'They never stopped. They have only forgotten what it was for.'] },
      { do: 'meet', who: 'folk_edric', label: 'The King is waiting to be asked', lines: ['We have never been on a list. One has people for that.', ['hero', 'One has.'], 'Quite. The hour before it gets light. One is awake.', 'Is there a chair? No. Of course not. One will stand.'] } ],
    end: ['It comes out. Every hour of every day, but for the one.', ['it', 'He looks at the empty row for a while. Then he rolls up the cloth.'], 'We shall have to manage.'],
    pay: { gold: 3, xp: 3, thing: { name: 'A Pencil, Sharpened Both Ends', slot: 'offhand', text: 'He has had it since the keep. It was to have been for the names of the relief.' } },
    names: [['npc_upgrade', 'Nights. With Gertrude.'], ['varrow', '...I have held... for two hundred years... an hour... is nothing...'], ['folk_edric', 'The hour before it gets light. One is awake.'], ['folk_pip', 'after my tea. pleaSe. PIP.']],
    book: 'A captain who once held a keep for four days, waiting for somebody to come, has found out how one does it. One asks.' },

  // For the third time somebody stands in the way, and this time she has a hundred floors behind her.  Leaves: one breathes out. A duel that need not be fought.
  // True: nobody has ever told her that one need not sit.  Believed: either she falls, or you sit down.
  { id: 'l_stair', name: 'I Can Do an Hour', by: 'averil_stroud', at: 'last_stair', need: { done: ['l_rota'], after: ['l_hour'] },
    offer: ['That is far enough.', 'Eleven came before you. I turned them round. They are sitting by a fire.', 'You will sit down up there. You are the kind that does.', 'Draw, or go home. I would so much rather that you went home.'],
    yes: 'I have brought something.', no: 'Not yet.',
    steps: [
      { do: 'choose', title: 'She stands on the last stair', lines: [], opts: [
        { name: 'Hold out the tablecloth', line: 'It is only a list. It has crumbs on it.', usual: true, sign: 'turn', flag: 'l_averil_hour', say: [['it', 'She reads it the way one reads a letter from home.'], 'These are names.', ['hero', 'Nobody sits. Everybody does an hour.'], ['it', 'She reads it again, from the top. Her sword is pointing at the floor.'], 'I sat for one hour.', 'I can do an hour.'] },
        { name: 'Draw', line: 'She has asked for it three times. She has said please.', sign: 'kill', flag: 'l_averil_hour', steps: [{ do: 'duel', who: 'averil_stroud', foe: 'averil', size: 1.1, label: 'Stand up to her, for the last time', lines: { rise: 'I am sorry. I am so very sorry.', win: ['You have dropped something.', ['it', 'It is the tablecloth. She reads it, sitting on the stair.'], 'Why did you not say so?', 'I can do an hour.'], lose: ['Stay down. Please. This once.', ['it', 'Something has fallen out of your coat. She picks it up, and reads it.'], 'Why did you not say so?', 'I can do an hour.'] } }] } ] } ],
    end: [['it', 'She cuts the briar back, once, and gives you what was on it.'], 'That is for my sister. She will say that they are doing well.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Way Up', slot: 'weapon', text: 'Hers. She has stood on every stair in the world with it, facing down. She says that you may as well have it facing the other way.' } },
    hour: 'An hour. I know how long it is.', after: ['Go on up. I shall be on the third chain from the left.'],
    book: 'Averil Stroud stood in the way of twelve people in forty years, and let the last one by.' },

  // An old captain has climbed a hundred floors to say a sentence that nobody ever said to him.  Leaves: this is it. The end begins.
  // True and believed are the same thing now.
  { id: 'l_end', name: 'Let It Be Me', by: 'npc_captain', at: 'last_stair', need: { done: ['l_stair'] },
    offer: ['A hundred floors. I counted. It is something to do.', 'The others are on the chains. They wanted to know about sandwiches.', 'Somebody has to go in first, and get him out of that chair.', 'He will ask you to sit down. I am told that he asks very nicely.', 'We shall be right behind you.', 'I have always wanted to say that to somebody.'],
    yes: 'I will go in.', no: 'One more breath.',
    steps: [{ do: 'guardian', at: 'throne_above', label: 'Get Lord Velscour out of the chair' }],
    end: [['it', 'It is very quiet. Then, a long way down, somebody unwraps a sandwich.']],
    pay: { gold: 4, xp: 4, thing: { name: 'His Good Coat', slot: 'chest', text: 'It has hung on a hook for a thousand years, and then on a door in Bellmourn. She has finished the second sleeve. It was too large for him by then. It is about your size.' } },
    book: 'Lord Velscour has been relieved.' },

  // ================================================================ after it
  // A town that never once asked you to supper has taken fifty-eight nails out of a door.  Leaves: one is home. The quietest quest of all.
  // Nobody forgives anybody in a speech. There are not enough chairs.
  { id: 'l_supper', name: 'Supper', by: 'folk_greta', at: 'herrington_hollow', need: { done: ['l_end'] },
    offer: ['Fifty-eight nails. I have them in a bucket. They were in very deep.', 'We thought. That is, nobody has said it. We thought: supper.', 'It is one room. We shall have to sit on one another.', 'Would you come? It is your house.'],
    yes: 'I will bring a chair.', no: 'Give me a moment.',
    steps: [
      { do: 'find', what: 't_arch_door', as: 'open', label: 'The last house on the tanner side', lines: ['The door is open. Somebody has oiled it. Everybody has.'] },
      { do: 'stay', who: 'folk_bess', sec: 40, label: 'Sit down to supper', lines: ['The dark one is yours. It always was.', ['folk_edric', 'Is this taken? One does not mind the floor. One has got used to it.'], ['folk_pip', 'When I am king this can be the castle. It is small.'], ['npc_upgrade', 'A paladin does not weep. It is the onions.'], ['folk_zahra', 'There are no onions.'], ['folk_gorm', 'Sixty. I have counted twice. It comes out.']] } ],
    end: [['it', 'You are the last through the door with your chair. Somebody looks up.'], ['folk_tobin', 'New face. Try to keep it.'], ['it', 'Nobody laughs. And then everybody does.']],
    pay: { gold: 3, xp: 3, thing: { name: 'One Plate', slot: 'offhand', text: 'It was washed and put away for a long time. It is in the wash with fifty-nine others now, and nobody can say any more which one it is.' } },
    names: [['folk_greta', 'Tuesdays. I should like it to be Tuesdays.']],
    book: 'Nobody said that they were sorry. They did the washing-up, all of them, and it took until morning, because nobody would go home first.' },

  // The watch holds, but for one hour in the week, and one night the hero stands it.  Leaves: one is a little afraid, and content. A night watch.
  // True: what knocks only wants to know that somebody is in.  Believed: it wants to get out.
  { id: 'l_watch', name: 'Somebody Is In', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_supper'] },
    offer: ['We hold. A hundred people are not a chair, but we hold.', 'It leaks a little round the edges. That is what you have out there.', 'And there is a hole in the week. You know which.', 'I would, but I am asleep by then. I sleep now. It is delightful.'],
    yes: 'I will stand it.', no: 'Not this week.',
    steps: [
      { do: 'hold', what: 't_candelabra', where: 'side', sec: 40, label: 'Stand the empty hour, and keep the light in', lines: [['it', 'It is very still. Then, under the floor, something knocks.'], ['hero', 'Yes. Somebody is in.'], ['it', 'It does not knock again. It had only wanted to know.']] } ],
    end: ['Quiet night?', ['hero', 'It knocked once.'], 'It always does. One gets fond of it. No. One does not.', 'You cannot stand every one of them. I shall think of something.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Empty Hour', slot: 'amulet', text: 'An egg timer from the kitchen of the Keep. It runs for exactly as long as one can bear.' } },
    after: ['One hole in the whole week. I dream of it. I have dreams now.'],
    book: 'On the tablecloth there is one row with nothing in it. The captain has put the salt there, so that nobody sees.' },

  // Somebody has been at the captain's tablecloth, with ink.  Leaves: one puts the thing down and looks at the wall for a while. The last line of the story, and it is one word.
  // Nobody says anything about it. Nor should you.
  { id: 'l_ink', name: 'Red Ink', by: 'npc_captain', at: 'tessariels_keep', home: true, need: { done: ['l_watch'], felled: ['unbound'] },
    offer: ['Somebody has been at my tablecloth.', 'I only went to see about the kettle.', 'It is ink. It will not come out.'],
    yes: 'Let me see.', no: 'Try salt.',
    steps: [
      { do: 'find', what: 'l_scroll', as: 'read', where: 'gate', label: 'Look at the tablecloth', lines: ['The salt has been moved to one side. It has been moved very politely.'] },
      { do: 'letter', hand: 'red', from: '', label: 'Look at the empty row', text: 'Thursdays.\n\nV.' } ],
    end: [['it', 'The captain reads it twice. Then he sharpens his pencil, and puts a tick.']],
    pay: { gold: 4, xp: 4 }, names: [['velscour', 'Thursdays.']],
    book: 'It comes out.' },
].map((q) => ({ long: true, ...q }));
