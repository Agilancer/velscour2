// Herrington Hollow: thirty-four quests of the town one comes home to, and the twelve slips about Tuesday. Everybody in it lives in src/data/hollow.js; nobody new has moved in.
// How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md. What the town is about, in small: everybody here let somebody else do it once, and has been very busy since.
//
// For whoever writes the next books:
// · rose_glove (h_roses): the hero carries a glove for the left hand, from Rosette, "for whoever it is". It is Averil's size. Meant to be remembered in the MARCHES, at the second meeting. Rosette has not said whom she thinks of, and nobody here says it for her.
// · letters_out / letters_buried (h_shroud): were Abel Tolliver's nine undelivered letters handed out, or sewn into his coat again? Wenna would want to know. abel_named (h_stone): his stone has his name on it, twelve letters by twelve hands.
// · nail_out / nail_in / nail_left (h_nails): what the hero did at the nailed-up door before knowing whose it was. Meant for chapter 11. The smith is the only one who put no nail in.
// · grief_back / grief_kept (h_grief): does Halvard know that he had a wife?
// · table_north (sand.js) is about the same well as h_well and h_line. What knocks there is never said: Nan has it in the palm of her hand, Ferris in his thumb, and it is one knock.
// Nineteen end at home, because this is home: one comes back here anyway, and there somebody is standing with the last line in their hand. The others end where one happens to be.
// The smith and the axe: h_boots, h_bucket, h_exam, h_note, in that order. Captain Vane: h_excuse, h_regret, h_relief. The wake: h_wake, h_shroud, h_stone. The boot of h_boots walks on in h_toll.
export const PEOPLE = {
  // The voice in the axe on the smith's wall (AXE in hollow.js). He speaks and he signs; one never walks up to him.
  varrow: { name: 'Varrow the Rimebound', job: 'In the axe on the wall', look: 'a great two-handed axe, rime on both blades, hung on what is left of seven chains over a dry bucket; an apron over it', k: 'knight', model: 'w_glacier_axe',
    say: ['...good morning... he said...', '...I am waiting... for something... it is not the bucket...'] },
};
export const HALTS = {};

export const QUESTS = [
  // ---- the first evening ------------------------------------------------------------------------------------------------------------------------------------

  // A woman sold a hero a pot to wear, and would like to know whether it held.  Leaves: a laugh that stops half way down.  A tale of good workmanship.
  // True: she saw that he would not be able to see out of it, and sold it all the same.  Believed: she is worried about the pot.
  { id: 'h_pot', name: 'A Pot, to Wear', by: 'folk_marta', at: 'herrington_hollow',
    offer: ['That hero with the pot on his head has not been back.', 'He went to the Ruined Temple in it. It was a very good pot.', 'I only want to know if it held. Would you look?'],
    yes: 'I will look for the pot.', no: 'Not today.',
    steps: [
      { do: 'follow', at: 'ruined_temple', label: 'Follow whoever wore the pot: {n} of {of}', signs: [
        ['t_column_broken', 'Red glaze on the stone, at the height of a head.'],
        ['t_weeper_statue', 'Glaze on the saint, too. He has left her a copper for it.'],
        ['t_bone_pile', 'A pot, upright, with somebody in it. It has no holes for the eyes.'] ] } ],
    end: ['And the pot?', ['hero', 'Not a crack.'], 'I said that it was a good pot.', 'I could have said: go home. I said: two for one.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Good Pot', slot: 'helm', text: 'He said that he had only the one head, so she still has the other. It stands on the shelf with its face to the wall.' } },
    hour: 'First thing. Nobody has ever needed an urn before breakfast.', after: ['What do you want it for? I ask that now. I ask it first.'],
    book: 'Marta asks now what the pot is for. It has cost her three sales, and she can tell you their names.' },

  // The captain wants names for a watch, and has got eleven excuses.  Leaves: warm, and a little ashamed on behalf of the captain.  A very small roll call.
  // True: the one man who would have signed carried the boards, and cannot read, and nobody told him what they said.  Believed: nobody in this town will.
  { id: 'h_excuse', name: 'Nobody Could, Just Now', by: 'npc_captain', at: 'herrington_hollow',
    offer: ['Watch: none. Men: none. I have put up three sheets for names.', 'An hour each. That is all I ask. It is for the town watch.', 'They have hung since Monday. Bring me whoever has signed.'],
    yes: 'I will look at the sheets.', no: 'Later, Captain.',
    steps: [
      { do: 'follow', label: 'Read the sheets: {n} of {of}', signs: [
        ['h_notice_board', 'Under the line, very small: I would, but my back.'],
        ['h_notice_board', 'This one says: I thought that somebody had. And under it: so did I.'],
        ['h_notice_board', 'And here: Gladly, after the harvest. There has been no harvest for years.'] ] },
      { do: 'meet', who: 'folk_ulf', label: 'Ask the man who put them up', lines: ['I hung them straight. I stood by each one until dark. It seemed polite.', ['hero', 'You have not signed.'], 'I cannot read it. Does it want something?', ['hero', 'An hour.'], 'Is that all? I thought that it was a tax.'] } ],
    end: ['Excuses, eleven. Names, one. Ulf.', 'He carried those boards. I stood there and told him where.', 'It did not come into my head to ask him.'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'Any of them. If somebody tells me when it is over.', who: 'folk_ulf', after: ['He signed with a cross. It is the straightest thing on the map.'],
    book: 'Ulf has carried the boards in again. He can write his name now, and it takes him most of a page.' },

  // A priest cannot bury a man whom nobody will admit to having known.  Leaves: one wants to go home and ask somebody what they are called.  A wake, with witnesses.
  // True: he was the post for thirty years, and every one of them knew him, by sight, wet.  Believed: a stranger.
  { id: 'h_wake', name: 'Whose Wake Is It', by: 'folk_agatha', at: 'herrington_hollow',
    offer: ['One coffin, four mourners, and not a name to read out.', 'Each of them says that the others knew him.', 'I cannot bury somebody as Somebody. There is a form. Would you ask?'],
    yes: 'I will find out who he was.', no: 'Not now, Mother.',
    steps: [
      { do: 'listen', who: ['folk_cael', 'folk_maeve'], label: 'Hear what the mourners know', lines: [['folk_cael', 'Never late. Not once in thirty years, and wet to the skin.'], ['folk_maeve', 'Did you never ask him in?'], ['folk_cael', 'I thought that you had.'], ['folk_maeve', 'He always said that he must be getting on.']] },
      { do: 'find', what: 't_offering_box', as: 'open', label: 'Look through his things', lines: ['Dog biscuits. Each in paper, and each with a name: Barley. Scamp. Shep.'] } ],
    end: [['hero', 'He knew the name of every dog in the town.'], 'Then he was the post.', 'He knew what our dogs are called. And we have to ask each other.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Trousers of the Post', slot: 'legs', text: 'In the left pocket are crumbs. He was never bitten in thirty years, and everybody put it down to luck.' } },
    hour: 'Between the last one and the next. It is about as long as a cup of broth.', after: ['I have written: the Post. It is what we shouted after him.'],
    book: 'The lid says: the Post. All three dogs have been to see him, and sat, and gone home again.' },

  // ---- after the temple --------------------------------------------------------------------------------------------------------------------------------------

  // The smith has mended left boots for the hanged, because it is always the left one that they kick off.  Leaves: a grin, and a small cold draught behind it.  An errand of mercy, with one boot too many.
  // True: the fourth boot is the hero's own, from before; he cannot lie, so he talks about something else.  Believed: he cannot count.
  { id: 'h_boots', name: 'Left Boots', by: 'npc_upgrade', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['I have blessed four left boots, hero. One of them is lined.', 'The hanged on the Gallows Road kick theirs off. It is always the left.', 'They hang there all night with one cold foot. Would you?'],
    yes: 'Give me the boots.', no: 'Not today, smith.',
    steps: [
      { do: 'find', what: 'v_barr_boots', n: 3, as: 'lay', at: 'gallows_road', where: 'way', label: 'Boots for the hanged: {n} of {of}', lines: ['It fits. He stops turning on his rope. He had been looking for it.', 'Too big. There is a sock in the toe. He has thought of that.', 'That was the last bare foot on this road. One boot is over.'] } ],
    end: [['hero', 'There was one too many.'], 'I would not call it a mistake. I would not call it anything.', ['hero', 'It is my size.'], 'A great many people have that size. How is your other foot?'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Left Boot, Blessed', slot: 'boots', text: 'Mended twice, by somebody who knew how its owner walks. He will not say whose it was. He says that the stitching is good.' } },
    hour: 'Nights, with Gertrude. She does not sleep either. She is iron.', after: ['I can do right boots now. No. It was a left one.'],
    book: 'The hanged on the Gallows Road no longer turn on their ropes. It was only ever the one foot that was cold.' },

  // A weaponsmith wants three axes fetched in, because his son wrapped the grips so badly.  Leaves: one would like to take something apart and look.  A letter in four lines, eleven years in the post.
  // True: they turn in the hand on purpose, so that his father will unwrap them and find what is written there.  Believed: the boy had no hands for it.
  { id: 'h_poem', name: 'Short with People', by: 'npc_weapons', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['Three axes of ours are lying on the Gallows Road. Lost, not sold.', 'My son wrapped the grips. They turn in the hand. He never learnt it.', 'I will not have bad work of ours in a ditch. Fetch them in?'],
    yes: 'I will fetch them.', no: 'Not today.',
    steps: [
      { do: 'follow', at: 'gallows_road', label: 'Axes with a bad grip: {n} of {of}', signs: [
        ['w_pit_axe', 'Under the leather is writing: My father taught me iron, and which end.'],
        ['w_chain_axe', 'Under this one: He had no time for what I had to say.'],
        ['w_skull_axe', 'And on the third: So I wrap badly, that he has to mend.'] ] },
      { do: 'give', who: 'npc_weapons', what: 'three axes', label: 'Take the axes to Garrick', lines: [['hero', 'There is writing under the grips.'], 'There is one of his over the door. I meant to mend it.'] } ],
    end: [['it', 'Under the leather: He takes the leather off. He looks, one day.'], 'Twelve winters that has hung there.', 'I told everybody that he could not wrap a grip.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Badly Wrapped', slot: 'weapon', text: 'It turns in the hand, so that sooner or later one has to look why.' } },
    hour: 'After closing. I read until late. I am slow at it.', after: ['I have written back. Under a grip. It does not scan yet.'],
    book: 'Garrick has taken the leather off every axe in the shop. He says that it is because of the damp.' },

  // An old woman has listened at the well for forty years and would like her soup hot, once.  Leaves: a hand laid flat on something, to see.  The rule of the town, from above.
  // True: she is stone deaf, has it through the stone, and the no is her own.  Believed: the well says no.
  { id: 'h_well', name: 'The Well Says No', by: 'folk_bramble', at: 'herrington_hollow', need: { felled: ['ruined_temple'] },
    offer: ['Hush. Stand where I can see your mouth.', 'Somebody has to listen. So the soup is cold. Forty years of cold soup.', 'You listen, and I shall eat. If it says anything but no, wave.'],
    yes: 'I will listen.', no: 'Another day, Nan.',
    steps: [
      { do: 'stay', who: 'folk_bramble', sec: 22, label: 'Listen at the well while Nan eats', lines: [['it', 'Water. Dark. Nothing says anything.'], ['it', 'Then, a long way down, something knocks. Once.'], ['hero', 'It does not say no. It knocks.'], 'Barley, dear. They put an onion in.', ['it', 'She has not turned round. Her left hand lies flat on the stone.']] },
      { do: 'meet', who: 'folk_hilda', label: 'Ask the midwife about Nan', lines: ['Nan? Deaf as a step. Since the winter when she was nineteen.', 'We do not mention it. She thinks that we have not noticed.'] } ],
    end: [['hero', 'You cannot hear it.'], 'Face me when you mumble.', 'It is in the hand, dear. It was always in the hand.', 'And the no is mine. Somebody has to say it.'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'All of them, dear. But you might bring the soup.', after: ['It knocked. I said no. That is how it goes.'],
    book: 'Somebody brings Nan Bramble hot soup every evening now. It is never the same person twice, and nobody has arranged it.' },

  // A tailor has cut a shroud for eleven stone and the dead man weighs twelve.  Leaves: an argument, for the rest of the evening.  The post, undelivered.
  // True: he knew bad news by its weight, and kept it, and let them go on hoping; it was love, and it was not his to give.  Believed: he was only stout.
  { id: 'h_shroud', name: 'A Stone Too Heavy', by: 'folk_perrin', at: 'herrington_hollow', need: { done: ['h_wake'], felled: ['ruined_temple'] },
    offer: ['I cut the shroud for eleven stone. He came out at twelve.', 'It was in the lining of his coat. Nine letters he never handed over.', 'He could tell by the weight what was in them.', 'One is for the weaver. Go and listen to her first, would you?'],
    yes: 'I will listen to her.', no: 'Not today.',
    steps: [
      { do: 'listen', who: ['folk_ottilie', 'folk_tomas'], label: 'Listen to the weaver', lines: [['folk_tomas', 'Another shirt? That makes seven.'], ['folk_ottilie', 'He will want one when he writes. It is only the roads.'], ['folk_tomas', 'This one is bigger.'], ['folk_ottilie', 'He will have grown.']] },
      { do: 'choose', title: 'Nine letters, nine doors', lines: [['folk_perrin', 'He never told them that there was nothing. He said: not today.'], ['folk_perrin', 'I can sew them in again. Or you can go round.']], opts: [
        { name: 'Sew them in again', line: 'They go down with him, and nobody will ever know.', usual: true, flag: 'letters_buried', say: [['folk_perrin', 'Then I shall cut the shroud a little longer. He was a proud man.']], end: ['Twelve stone. I have let it out. Nobody will ask.'], book: 'Ottilie is at the eighth shirt. It is the best of them.' },
        { name: 'Take them round', line: 'Nine people will stop looking up when it knocks.', flag: 'letters_out', say: [['folk_perrin', 'Then go to her last. Let her finish the sleeve.']], end: ['Eleven stone, to the ounce. One would not have thought it of paper.'], book: 'Ottilie sells shirts now. There are seven, in seven sizes, and nobody haggles.' } ] } ],
    end: ['Twelve stone. I have let it out. Nobody will ask.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Coat, Too Heavy', slot: 'shoulders', text: 'Unpicked by one and sewn up by another. It was a stone too heavy for years, and he always said that it was the rain.' } },
    hour: 'Evenings, as long as the light is good enough for black thread.', after: ['I weigh things in my hand now. I wish I had never begun.'], book: 'Ottilie is at the eighth shirt. It is the best of them.' },

  // ---- after the Gallows Road -------------------------------------------------------------------------------------------------------------------------------

  // The last of the drowned choir wants to see where they left their shoes.  Leaves: cold, all the way through.  A sum that does not come out.
  // True: she sent the girl from the bakery in her place, so that nobody should see a gap.  Believed: she was ill in bed, and thirty-nine went in.
  { id: 'h_forty', name: 'Forty', by: 'npc_chorus', at: 'herrington_hollow', need: { felled: ['gallows_road'] },
    offer: ['We were forty. They went in at the mill, and left their shoes.', 'There must be thirty-nine pairs on the weir. I have never been.', 'Would you walk there with me? I shall not sing on the way.'],
    yes: 'I will walk with you.', no: 'Another day, Sister.',
    steps: [
      { do: 'lead', who: 'npc_chorus', at: 'drownmill', where: 'gate', to: 'end', label: 'Bring Sister Halla to the weir', lines: { up: 'So this is the path. They said that it was muddy.', on: ['They sang the whole way down. I could hear it from my bed.', 'I had a hot brick at my feet. It was very comfortable.'], fear: 'Should I sing? I think that it makes them worse.', out: 'There they stand. How tidy. Would you count? I know the number.' } },
      { do: 'find', what: 'v_altar_shoes', n: 4, as: 'touch', at: 'drownmill', where: 'end', label: 'Count the shoes: {n} rows of {of}', lines: ['Ten pairs, with their toes to the water.', 'Ten more. One pair has odd laces.', 'And ten. Moss has grown in them.', 'And ten. The last pair is white with flour.'] },
      { do: 'stay', who: 'npc_chorus', at: 'drownmill', where: 'end', sec: 16, label: 'Tell Sister Halla the number', lines: [['hero', 'Forty.'], 'Thirty-nine. I had a cold.', ['hero', 'One pair is floury.'], 'The girl from the bakery. She cannot sing at all.'] } ],
    end: ['I told her to move her lips. One would have seen the gap.'],
    pay: { gold: 2, xp: 2 }, hour: 'When it rains. I never catch cold now. I have tried.', after: ['Listen for the fortieth. She only moves her lips.'],
    book: 'Sister Halla leaves a gap now at the end of every song. It is as long as a name.' },

  // The alchemist wants her empties back.  Leaves: one never throws a bottle away again.  A comedy about who pays, literally.
  // True: the red comes out of the people of the town, on Mondays, by turns, with a biscuit after.  Believed: it is about the glass.
  { id: 'h_red', name: 'Red for Blood', by: 'npc_alchemist', at: 'herrington_hollow', need: { felled: ['gallows_road'] },
    offer: ['I want my empties back, dear. Glass does not grow.', 'Heroes drink up and throw. There are four at least in the Crowfield.', 'What is scratched underneath is only the batch. You need not read it.'],
    yes: 'I will bring the bottles.', no: 'Not today, Mother.',
    steps: [
      { do: 'find', what: 'l_life_flask', n: 4, as: 'take', at: 'crowfield', where: 'way', label: 'Empty bottles: {n} of {of}', lines: ['Scratched underneath: BESS. MOSTLY RYE.', 'This one says: ULF. A BIG ONE.', 'And this: ELOWEN R. HER THIRD THIS WEEK.', 'And this: TOBIN. KEEP AWAY FROM FIRE.'] },
      { do: 'stay', who: 'npc_alchemist', sec: 15, label: 'Bring Mother Wren her bottles', lines: ['Red for blood, dear. What did you think that it was for?', ['folk_ulf', 'Same arm, Mother?'], 'The other one, Ulf. And sit down for it this time.', ['it', 'There is a queue behind him. You roll up your sleeve.']] } ],
    end: ['Not you, dear. We have had yours. Have a biscuit.'],
    pay: { gold: 1, xp: 1 }, hour: 'When the last of them has had his biscuit and got up again.', after: ['Bring it back when it is empty. Somebody filled it.'],
    book: 'Nobody in the Hollow throws a bottle away. There is always a name on it.' },

  // Two coppers lie on the toll plank, very cold, and nobody has come in.  Leaves: one laughs, and then counts it out again.  A ghost who only wants to be in the right.
  // True: she had him hanged for two coppers in her first year; now he has two, from his eyes, and a boot to come in.  Believed: a joke of the children.
  { id: 'h_toll', name: 'Two Coppers', by: { thing: 'l_gold_pile', line: 'Money on the toll plank, so cold that a finger sticks to it.' }, at: 'herrington_hollow', need: { done: ['h_boots'], felled: ['gallows_road'] },
    offer: [['folk_brina', 'Do not touch that. I am thinking.'], ['folk_brina', 'Toll is two coppers. Nobody has paid it since the war.'], ['folk_brina', 'They were here this morning. And I let nobody in.']],
    yes: 'I will ask the watch.', no: 'Leave it lying.',
    steps: [
      { do: 'listen', who: ['folk_hale', 'folk_gorm'], label: 'Hear what the watch saw', lines: [['folk_hale', 'That track by the fence. Last week it was one boot and one foot.'], ['folk_hale', 'Tonight it is two boots.'], ['folk_gorm', 'I counted one too many coming in. He waited while I did it.'], ['folk_gorm', 'He held the gate for me.']] },
      { do: 'meet', who: 'folk_brina', label: 'Ask Brina who owes her a toll', lines: ['There was one. My first year. Two coppers short, and it was the law.', 'He said that he would pay as soon as he had it.', ['hero', 'They put coppers on the eyes of the hanged.'], 'So he had it.'] } ],
    end: [['folk_brina', 'I shall have to cross him out. He is paid up.'], ['folk_brina', 'Somebody ought to tell him that he can use the road.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Coppers, Cold', slot: 'ring', text: 'They were laid on his eyes so that he should rest. He owed it, and could not.' } },
    hour: 'Dusk, at the gate. If he comes by again I should like to be in.', who: 'folk_brina', after: [['folk_brina', 'He came by. He nodded. I nodded.']],
    book: 'There is no toll on the north road now. One comes in every night all the same, holds the gate for Gorm, and goes home.' },

  // ---- after the Crowfield and the mill ------------------------------------------------------------------------------------------------------------------

  // Three children need somebody dead, and Grinner will not lie still.  Leaves: one gets up with something in one's eye.  A game.
  // True: for one of the four it is no game at all; he wants to see it done again, the getting up.  Believed: it passes the time until supper.
  { id: 'h_funeral', name: 'Somebody Has to Be It', by: 'folk_greener', at: 'herrington_hollow', need: { felled: ['crowfield'] },
    offer: ['We need somebody dead! Grinner will not lie still.', ['folk_grinner', 'There is a hole. And a speech!'], ['folk_gobble', 'I ate the flowers.'], 'You are good at it. Everybody says so. Would you?'],
    yes: 'I will lie down.', no: 'Not today.',
    steps: [
      { do: 'stay', who: 'folk_greener', sec: 28, label: 'Be dead for the children', lines: ['Shut your eyes! They were very brave, and they smelled.', ['folk_grinner', 'What was the name?'], 'We are not to say.', ['folk_gobble', 'They never bit me. Not once.'], ['it', 'Something small is laid on your chest. It is a button.'], ['folk_pip', 'Now you have to get up.'], ['folk_pip', 'That is the best bit. Nobody else ever does that bit.']] } ],
    end: ['AGAIN!'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Button for the Dead', slot: 'amulet', text: 'Pip laid it on your chest, and stood by to see whether you would get up. He had his fingers crossed. Both hands.' } },
    hour: 'Until supper. After that it is dark, and we are not allowed.', after: ['Soot is dead today. He is bad at it. He keeps purring.'],
    book: 'There has been a funeral every day since. The dead get up each time, and each time there is cheering.' },

  // A door in a lane has fifty-eight nails in it, and no two are alike.  Leaves: a prickling in the neck.  A riddle that nobody will help with.
  // True: each of them put one in, so that nobody should have done it. (Whose door it is, chapter 11 says. Not here.)  Believed: it is to keep something in.
  { id: 'h_nails', name: 'Nobody Did', by: { thing: 'l_coffin_nail', line: 'The last house on the tanner side. There are fifty-eight nails in one door.' }, at: 'herrington_hollow', need: { felled: ['drownmill'] },
    offer: [['it', 'A horseshoe nail. A hat pin. A gilt tack. No two of them alike.'], ['it', 'And one low down, very small, and bent in four places.'], ['folk_mira', 'Nobody lives there. Nobody did.']],
    yes: 'I will ask the smith.', no: 'Walk on.',
    steps: [
      { do: 'meet', who: 'npc_upgrade', label: 'Ask the smith about his nails', lines: ['I gave the church its nails. Those are good nails.', ['hero', 'There is none of yours in that door.'], 'No. I did not put one in. Everybody else did.', 'What I mean is: are your boots warm? That is a fine bird.'] },
      { do: 'choose', title: 'Fifty-eight, and one of them bent', lines: [['it', 'The small one was never driven home. A finger would do it.']], opts: [
        { name: 'Pull out the small one', line: 'It did not want to go in. One can see that.', usual: true, flag: 'nail_out', say: [['it', 'It comes at once. It had only been leaning there.']], pay: { gold: 1, xp: 1, thing: { name: 'A Small Bent Nail', slot: 'ring', text: 'Hit a great many times by somebody who had been told to. Bent right round, it fits a finger.' } }, book: 'There are fifty-seven nails in the door. Nobody has said anything about the other one, and everybody has looked.' },
        { name: 'Drive one in yourself', line: 'Then you are one of them.', flag: 'nail_in', say: [['it', 'Fifty-nine. Behind you in the lane somebody has stopped walking.']], book: 'There are fifty-nine nails in the door. When you go by, people look at their shoes.' },
        { name: 'Leave it as it is', line: 'Whoever did this did not want to be asked.', flag: 'nail_left', say: [['it', 'You go. The lane is very quiet until you are round the corner.']], book: 'There are fifty-eight nails in the door, and nobody lives there.' } ] } ],
    end: [['it', 'Nobody lives there. Somebody has swept the step. It was done this morning.']],
    pay: { gold: 1, xp: 1 }, hour: 'On my round. I could go past that door again. We all go the other way.', who: 'folk_mira', after: [['folk_mira', 'It is no further, going round. One gets used to it.']],
    book: 'There are fifty-seven nails in the door. Nobody has said anything about the other one, and everybody has looked.' },

  // ---- after the orchard ------------------------------------------------------------------------------------------------------------------------------------

  // A boy who may not leave the gate is building a castle and wants a stone from everywhere.  Leaves: one stands up straighter.  An invitation.
  // True: he has left out the gate on purpose.  Believed: he has forgotten it, he is six.
  { id: 'h_castle', name: 'It Is Not Ready', by: { thing: 'p_cairn', line: 'A heap of stones in the lane, with a handkerchief for a flag.' }, at: 'herrington_hollow', need: { felled: ['weeping_orchard'] },
    offer: [['folk_pip', 'That is the castle. It is not ready. Mind the moat.'], ['folk_pip', 'It wants a stone from everywhere. I am not allowed out of the gate.'], ['folk_pip', 'You are, though.']],
    yes: 'I will bring stones.', no: 'Another time.',
    steps: [
      { do: 'wait', places: 3, label: 'A stone from each place: {n} of {of}' },
      { do: 'give', who: 'folk_pip', what: 'three stones', label: 'Bring Pip the stones', lines: ['That one is good. That one was somebody. That one goes on top.', ['hero', 'There is no gate in it.'], 'No. Otherwise they come and fetch one.', ['hero', 'How does one get in?']] } ],
    end: [['folk_pip', 'One has to be asked.'], ['folk_pip', 'You are asked.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Bun', slot: 'amulet', text: 'He had eaten the other half before he thought of you. There is a beetle with it, to make up.' } },
    hour: 'noon. it iS liteSt then. PIP.', who: 'folk_pip', after: [['folk_pip', 'Soot has moved in. He was not asked. He is the enemy.']],
    book: 'The castle in the lane has a stone from every place that you have been. There is still no gate in it.' },

  // The smith has found his saint a vessel at last, a suit with legs.  Leaves: one looks at a bucket with new eyes.  A surprise, for the wrong one.
  // True: the axe has stopped wanting to leave, and would rather hang over the bucket than say so.  Believed: it has waited two hundred years for exactly this.
  { id: 'h_bucket', name: 'Not a Bucket', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_boots'], felled: ['weeping_orchard'] },
    offer: ['Saint Varrow has asked me for a vessel for two hundred years.', 'I gave him a bucket. I was young in the faith.', 'In the barrow is a suit with legs. Its knight has finished with it.', ['varrow', '...I can... hear you... smith...']],
    yes: 'I will fetch the suit.', no: 'Not today, smith.',
    steps: [
      { do: 'slay', foe: 'briar_knight', at: 'thornwood_barrow', where: 'far', name: 'The Knight Who Was Still in It', title: 'It is his suit', size: 1.4, with: 'cup_bearer:2', trait: 'shell', rise: 'One moment. I am still in it.', fall: 'Mind the left knee. It sticks.', label: 'Fetch the black suit out of the barrow' } ],
    end: ['Step in, Saint Varrow. It has knees.', ['varrow', '...where would it... stand...'], 'By the gate. They would see you from the road.', ['varrow', '...one would not see... the anvil... from there...'], ['varrow', '...what was wrong... with the bucket...']], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Knees of a Black Knight', slot: 'legs', text: 'The left one sticks. He did say so.' } },
    hour: '...I have held... for two hundred years... an hour... is nothing...', who: 'varrow', after: ['He asked for the bucket. After all this time. He is humble, that one.'],
    book: 'The suit stands in the yard and holds the broom. The axe hangs where it hung, over the bucket.' },

  // ---- the barrow, the sanctuary, the wilds ------------------------------------------------------------------------------------------------------------

  // A shepherd's dog counts the sheep every night and gets to none.  Leaves: nothing but good.  The smallest flock in the world.
  // True: it is she who cannot sleep until he has counted.  Believed: the dog is not very clever.
  { id: 'h_count', name: 'Something to Count', by: 'folk_rowena', at: 'herrington_hollow', need: { felled: ['thornwood_barrow'] },
    offer: ['Shep counts the sheep every night. He gets to none, and looks at me.', 'I had sixty. He thinks that he has mislaid them.', 'He needs something to count. It need not be a sheep. One would do.'],
    yes: 'I will find him something.', no: 'Not today.',
    steps: [
      { do: 'kill', n: 8, of: ['moor_wolf'], at: 'forsaken_wilds', label: 'Make the way quiet: {n} wolves of {of}' },
      { do: 'carry', what: 'beast_rabbit', name: 'A rabbit, asleep', rule: 'asleep', at: 'forsaken_wilds', where: 'way', label: 'Carry the rabbit, and do not wake it', lines: { up: 'It is asleep in the warm bed of a wolf. It has no idea.', hurt: 'One ear goes up.', out: 'Still asleep. It has missed the whole thing.' } } ],
    end: ['One! Did you hear him? He got to one!', 'He went straight to bed. It is the first time since the spring.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Wool, the Last of It', slot: 'shoulders', text: 'From sixty sheep, saved in a drawer. Shep is to be allowed to smell it if he asks.' } },
    hour: 'When he counts. I am up anyway, and move my lips.', after: ['Nine this morning. He came in to tell me. He is exhausted.'],
    book: 'It was one rabbit. Then it was nine, and then it was forty. Shep has never been so tired, or so happy.' },

  // Two men are throwing dice for a duchy, and both of them cheat, to lose.  Leaves: in high spirits, and wanting soup.  A farce with one grown-up in it.
  // True: whoever wins has to feed the people on it, and both have been to look.  Believed: the Duke is a gambler and is being robbed.
  { id: 'h_duchy', name: 'The Loser Takes the Duchy', by: 'npc_gamble', at: 'herrington_hollow', need: { felled: ['sealed_sanctuary'] },
    offer: ['Step closer, you have an honest face! I need it for a moment.', 'I am winning, friend. Every throw! I cannot stop it!', 'Watch the Duke. Somebody is cheating, and it is not only me.'],
    yes: 'I will watch the dice.', no: 'Not today.',
    steps: [
      { do: 'listen', who: ['folk_halric', 'npc_gamble'], label: 'Watch the dice', lines: [['folk_halric', 'Three ones. What rotten luck. The duchy stays with you, then.'], ['npc_gamble', 'I would not dream of it! I saw you turn that die, Your Grace.'], ['folk_halric', 'And I saw you turn yours. Have you been there?'], ['npc_gamble', 'Once. There is no roof, and they all asked me for bread.']] },
      { do: 'meet', who: 'folk_ysabet', label: 'Tell the Duchess', lines: ['Are they still at it? Give me those.', ['it', 'She throws once. She does not look at the dice.'], 'Mine. Now I should like to see it, please. You may walk in front.'] },
      { do: 'lead', who: 'folk_ysabet', at: 'forsaken_wilds', where: 'gate', to: 'end', label: 'Show the Duchess her duchy', lines: { up: 'So this is mine. What a very strong smell of goblin.', on: ['Is that a tenant, or a bear? I shall learn it.', 'He always said: the west fields. He never said that they were wet.'], fear: 'Stand up straight. They are only lodgers.', out: 'No roof. Quite right. I shall want a broom, and a large pot.' } } ],
    end: ['Ruined, friend! Both of us! It is marvellous!', ['folk_ysabet', 'The rent is due on the first. You may bring onions.']], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Ermine, Turned', slot: 'shoulders', text: 'She has cut out the crest for a duster. What is left is warmer without it.' } },
    hour: 'Sunset. One can see all of it then, and none of the details.', who: 'folk_ysabet', after: ['I have never lost so well. I may stop playing. Toss you for it?'],
    book: 'The Duchess is mending the roof herself. The Duke holds the ladder, and is not allowed to bet on it.' },

  // The captain sends an order to four hundred dead men who are still on parade: dismissed.  Leaves: one looks away, so that he need not.  A report.
  // True: it was he who wrote to them that there was nobody to spare, and two years later the same letter was sent to him.  Believed: he does it because he knows how it is.
  { id: 'h_regret', name: 'With Sincere Regret', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['h_excuse'], felled: ['forsaken_wilds'] },
    offer: ['The old Barracks. Four hundred men. They asked for relief, ten years ago.', 'They are still on parade. Nobody has told them to stop.', 'I have written the order. One word: dismissed. Would you put it up?'],
    yes: 'I will put it up.', no: 'Later, Captain.',
    steps: [
      { do: 'hold', what: 'v_barr_roster', at: 'abandoned_barracks', where: 'way', sec: 35, label: 'Let them read the order', lines: ['They read slowly. Some of them read it out to the others.', 'At the back, one takes off his helmet.', 'The yard is empty. One can hear the rope on the flagpole.'] },
      { do: 'letter', at: 'abandoned_barracks', hand: 'official', from: 'On the same board, behind the glass', text: 'To the officer commanding. Sir. We have your letter, and it has gone to all our hearts. At the present moment there is unfortunately nobody to spare. We have every confidence that you will manage. With sincere regret, R. Vane, Captain.' } ],
    end: ['Was there anything else on that board?', ['hero', 'Your letter.'], 'I was sent the same one, two years after. Word for word.', 'I remember that I thought: what sort of man writes this.'], home: true,
    pay: { gold: 1, xp: 1 }, hour: 'When the captain has gone to bed. He waits until he thinks that I have.', who: 'folk_odo', after: ['It hangs over my table now. I was good at it.'],
    book: 'Four hundred men have gone off duty. The captain has pinned up his own letter where he has to look at it.' },

  // ---- the bells, the vaults, the bones ------------------------------------------------------------------------------------------------------------------

  // An old fisherman has no hook on his line and would like to have supper with a lady.  Leaves: glad, and wide awake.  The rule of the town, from below; and a courtship at a yard a week.
  // True: what knocks on his line is what knocks in her well, and for forty years each has thought that it was only they.  Believed: he is a bad fisherman.
  { id: 'h_line', name: 'No Hook on It', by: 'folk_ferris', at: 'herrington_hollow', need: { done: ['h_well'], felled: ['abandoned_barracks'] },
    offer: ['There is no hook on it. Do not tell anybody. Something might bite.', 'It knocks on the line, evenings. I have it in my thumb.', 'I want to ask a lady to supper. But then who holds it?'],
    yes: 'Give me the line.', no: 'Not this evening.',
    steps: [
      { do: 'meet', who: 'folk_bramble', label: 'Ask Nan Bramble to supper', lines: ['Supper? With whom?', ['hero', 'With Ferris.'], 'The one who chews? Well. A quarter of an hour. My hand is cold.'] },
      { do: 'stay', who: 'folk_ferris', sec: 18, label: 'Hold the line for Ferris', lines: [['it', 'The line hangs straight. Then it knocks, once, against your thumb.'], ['it', 'And from the well, up the lane: once. It is the same knock.'], ['hero', 'It is under both of them.']] } ],
    end: ['She shouts.', ['folk_bramble', 'He eats with his mouth open.'], 'Again on Sunday, she says. I had not asked. She shouted it.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'A Turn of Fishing Line', slot: 'ring', text: 'Wound twice round the finger. One feels it there, now and then, evenings.' } },
    hour: 'When there is mist. Then nobody can see that I have no hook.', after: ['Forty years I have sat here. She was forty yards away the whole time.'],
    book: 'He has moved his stool a yard up the bank. She has moved hers a yard down the lane. At this rate it will be spring.' },

  // The candlemaker crosses people off when their candle goes out, and the hero's went out on Monday.  Leaves: nobody says anything for a while.  A tale of horror about a draught.
  // True: the shelf stands by the door; a woman whom he crossed off on the second day lived for forty-one.  Believed: the flame knows.
  { id: 'h_candle', name: 'The Shelf by the Door', by: 'folk_quill', at: 'herrington_hollow', need: { felled: ['bellfounders_yard'] },
    offer: ['Everybody who goes down gets a candle. When it goes out, that is that.', 'Yours went out on Monday. I looked up, and there you stood, buying tallow.', 'I do not like that. Take it down with you. See what it does.'],
    yes: 'I will carry my own candle.', no: 'Let it stand where it is.',
    steps: [
      { do: 'carry', what: 't_candle_floor', name: 'Your own candle', rule: 'lit', at: 'charnel_vaults', label: 'Carry your candle through the Vaults', lines: { up: 'It is longer than the others. In the side he has cut: {cls}.', hurt: 'It is out. You are not.', out: 'It is burning. It does not seem to be about you at all.' } },
      { do: 'letter', at: 'charnel_vaults', where: 'end', hand: 'shaky', from: 'Scratched into the wall, low down', text: 'Day 1. My leg is under the lid. It does not hurt. Quill has my candle, so they will see. Day 2. Nobody. Day 9. I sing, so that they can find me. Day 20. I have eaten the tallow. I shall tell Quill, he will laugh. Day 33. It must look very like the others. I ought to have asked for a thicker one. Day 41. It must be burning still. Otherwise somebody would have come for my things. LINNET' } ],
    end: [['hero', 'Linnet. Forty-one days.'], 'I crossed her off on the second.', 'There is a draught by the door. That is where the shelf stands.', 'I shall move the shelf.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Your Own Candle', slot: 'offhand', text: 'It was a short one, to begin with, and for somebody else. One can see the join.' } },
    hour: 'All of them. But somebody else must keep the list.', after: ['Fifty-three I have crossed off. I am going through them again. By name.'],
    book: 'The shelf stands by the chimney now. Not one candle has gone out since, and Quill cannot look at them.' },

  // The curator has most of a saint, and would like to see all of her, for the label.  Leaves: one waves at strangers.  A restoration that goes too well.
  // True: she only ever lay still because she was in pieces.  Believed: she is an exhibit.
  { id: 'h_saint', name: 'Gone Out', by: 'npc_socket', at: 'herrington_hollow', need: { felled: ['charnel_vaults'] },
    offer: ['I have most of a saint. Every parish wanted a piece of her.', 'The rest went up to the Ossuary, in small boxes.', 'I want to see all of her, once. It is for the label.'],
    yes: 'I will fetch the rest.', no: 'Not today.',
    steps: [
      { do: 'follow', at: 'hanging_ossuary', label: 'Boxes with a piece of her: {n} of {of}', signs: [
        ['v_oss_small', 'A hand, in velvet. It closes round yours, politely.'],
        ['v_altar_casket', 'A knee. The card says: much knelt upon.'],
        ['v_oss_small', 'Both feet. They have been kissed until they shone.'] ] },
      { do: 'order', label: 'Put her together again', things: ['v_altar_shoes', 'p_reliquary', 'l_saints_finger'], rhyme: 'First what she stood on, then what for, then what she waved with.' } ],
    end: ['She sat up. She thanked me. She asked for her shoes.', ['hero', 'Where is she now?'], 'Out. She has not been for a walk in four hundred years.', 'The museum regrets nothing.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'Shoes for a Saint', slot: 'boots', text: 'He had them made for her, to measure. She looked at them very kindly, and went barefoot.' } },
    hour: 'Opening hours. Nobody has ever come in.', after: ['She waved, going by. With the right hand. I was so relieved.'],
    book: 'In the case lies a card: GONE OUT. Jamie dusts it on Mondays.' },

  // A stone has been left leaning on a wall, with a chisel, and it says: A.  Leaves: one is let in, by eleven people who will never mention it.  A conspiracy of the ashamed.
  // True: everybody who knew him goes out by night and cuts one letter, and each thinks that the others do not know.  Believed: the mason has forgotten it.
  { id: 'h_stone', name: 'A Name for the Stone', by: { thing: 't_gravestone', line: 'A new stone, leaning on a wall, with a chisel. It says: A.' }, at: 'herrington_hollow', need: { done: ['h_shroud'], felled: ['hanging_ossuary'] },
    offer: [['it', 'Under the A, in chalk: one each. After dark. Nobody looks.'], ['folk_dain', 'That stone? I am a mason, and I have not seen it.']],
    yes: 'I will come by again.', no: 'Walk on.',
    steps: [
      { do: 'wait', places: 2, label: 'Let a few nights go by: {n} of {of}' },
      { do: 'find', what: 't_gravestone', as: 'cut', label: 'Look at the stone again', flag: 'abel_named', lines: ['ABEL TOLLIVE, and room for one more. The chisel is still warm.'], then: [['hero', 'R.']] },
      { do: 'listen', who: ['folk_dain', 'folk_greta'], label: 'Hear what the mason hears at night', lines: [['folk_greta', 'It stands under your window. You must hear something.'], ['folk_dain', 'A chisel. Somebody else every night. One cried. This one was quick.'], ['folk_greta', 'And you?'], ['folk_dain', 'I lie there and do not shout: hold it flatter.']] } ],
    end: [['folk_dain', 'Twelve letters, twelve hands, and every one of them crooked.'], ['folk_dain', 'It is the best stone that I have never made.']],
    pay: { gold: 3, xp: 3, thing: { name: 'An Apron for Whoever Came', slot: 'chest', text: 'It hung beside the chisel. Twelve people have wiped their hands on it, and some of them their faces.' } },
    hour: 'Nights. I am awake anyway. Somebody is always tapping.', who: 'folk_dain', after: [['folk_dain', 'I have still not seen it. I have set it straight.']],
    book: 'ABEL TOLLIVER, it says. Everybody admires it, and everybody wonders aloud who can have done it.' },

  // In the catacombs something huge sits dead against a wall with a soup spoon in its chest.  Leaves: one wants to go in to him and sit down.  A tall story, with evidence.
  // True: every one of his tall stories is true, and in this one he was the one who stood outside and held the coat.  Believed: he makes them up.
  { id: 'h_spoon', name: 'A Lovely Funeral', by: { thing: 't_bone_pile', where: 'side', line: 'Something huge, sitting down, long dead. A soup spoon sticks out of its chest.' }, at: 'skull_catacombs',
    offer: [['it', 'On the handle: PROPERTY OF THE INN, HERRINGTON HOLLOW.'], ['hero', 'So there was a lad with a spoon.']],
    yes: 'Pull it out.', no: 'Leave it in.',
    steps: [
      { do: 'slay', foe: 'bog_crown', name: 'The One with the Spoon in It', title: 'Fifty years without a bite', size: 1.7, trait: 'grows', where: 'side', rise: 'Fifty years with that in me, and not a bite to eat.', fall: 'Is there any soup?', label: 'Take the spoon away from it' },
      { do: 'give', who: 'folk_tobin', at: 'herrington_hollow', what: 'a soup spoon', label: 'Take the spoon to Old Tobin', lines: ['That is our pattern! And they laughed. Every one of them laughed.', ['hero', 'You were there.'], 'Outside. He said: hold my coat, Tobin. I shall be back for the soup.'] } ],
    end: [['folk_tobin', 'It is upstairs. I have had it fifty years.'], ['folk_tobin', 'It is a good coat. I never could put it down.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Soup Spoon', slot: 'weapon', text: 'It has killed one demon and stirred eleven thousand bowls of soup. It prefers the soup.' } },
    hour: 'After supper. I can hold things. I have had the practice.', who: 'folk_tobin', after: [['folk_tobin', 'Now ask me about the leg.']],
    book: 'The coat hangs by the fire at the inn, brushed. Nobody sits under it, and nobody laughs when Tobin begins.' },

  // ---- Thornwick, the necropolis, the cathedral ---------------------------------------------------------------------------------------------------------

  // The captain has written once more that there is nobody to spare, and has torn it up.  Leaves: a lump in the throat the size of an egg.  A relief.
  // True: on the fourth day in the keep there was one egg left, and he ate it.  Believed: he was the one who was let down.
  { id: 'h_relief', name: 'This Once', by: 'npc_captain', at: 'herrington_hollow', need: { done: ['h_regret'], felled: ['skull_catacombs'] },
    offer: ['A castle is holding out at Thornwick. Seven men. They ask for relief.', 'I wrote: nobody to spare. I write it very well by now.', 'I have torn it up.', 'I should like to send somebody. This once.'],
    yes: 'I will go.', no: 'I cannot, Captain.',
    steps: [
      { do: 'guardian', at: 'hollow_bastion', label: 'Hold Thornwick until it is light', then: [['it', 'On the wall somebody begins to cheer, and stops. They are out of practice.']] },
      { do: 'letter', at: 'hollow_bastion', hand: 'shaky', from: 'Put into your hand at the gate of Thornwick', text: 'To Captain Vane. Sir. Somebody came. I do not know how else to put it. We had given up looking at the road, on account of the men. There is one egg left. We have talked about it and nobody will have it, so it goes to you, with our respects. The garrison of Thornwick, seven.' } ],
    end: ['Read me the beginning again.', ['hero', 'Somebody came.'], 'We had an egg, too. On the fourth day. I was the captain.', 'I ate it behind a door. I have never told anybody.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'One Egg, Boiled', slot: 'amulet', text: 'It came down from Thornwick in a helmet. Nobody in the Hollow will have it, either.' } },
    hour: 'Whatever is left.', after: ['Somebody came. I say it over to myself. It is a good short report.'],
    book: 'There is a ring on the tablecloth where Thornwick is, the size of an eggcup. He puts his hand there when it is cold.' },

  // Half a coffin stands in the necropolis, addressed to a princess, and the half of the duke that is in it holds a lady's glove.  Leaves: tender, and it was funny a moment ago.  A delivery to the right address.
  // True: he loved the knight who always beat him, and she knew it and thought that there was time.  Believed: he belonged to the Princess, in two parts.
  { id: 'h_half', name: 'The Other Half of the Duke', by: { thing: 'v_oss_openbox', where: 'side', line: 'Half a coffin, sawn lengthwise. So is he.' }, at: 'moonlit_necropolis', need: { felled: ['skull_catacombs'] },
    offer: [['it', 'On the lid: PRINCESS ISOLDE. THE OTHER HALF WAS SENT AHEAD.'], ['it', 'His hand is shut round a glove. White, very long, a lady\'s.']],
    yes: 'Take her the glove.', no: 'Shut the lid.',
    steps: [
      { do: 'meet', who: 'folk_isolde', at: 'herrington_hollow', label: 'Take the glove to the Princess', lines: ['Not mine. I have small hands, and I never met him.', 'Which half of him was holding it?', ['hero', 'The left.'], 'With the heart in it. That one was never addressed to me.'] },
      { do: 'give', who: 'folk_elsabet', at: 'herrington_hollow', what: 'a long white glove', label: 'Find out whose glove it is', lines: ['I lost that in the necropolis.', ['hero', 'He had it in his hand.'], 'He asked whether he might keep it until he was married.', 'It seemed such a short time.'] } ],
    end: [['folk_elsabet', 'We used to spar. He fell over better than anybody.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Wedding Ring', slot: 'ring', text: 'It came with the wrong half of him. The Princess has had it polished, and would rather that you had it.' } },
    hour: 'After practice. I have nobody to practise with.', who: 'folk_elsabet', after: [['folk_elsabet', 'You fall over quite well. It is not the same.']],
    book: 'Both halves lie in one coffin now. Elsabet put the glove back, and Isolde held the lantern.' },

  // An armourer has beaten a dent out for a widow, who wants it back.  Leaves: one stands quite still.  A love story, and the evidence is a dent.
  // True: nobody ever hit him there; it was her chin, every evening for thirty years.  Believed: it is a memory of some battle.
  { id: 'h_dent', name: 'She Wants It Back', by: 'npc_armor', at: 'herrington_hollow', need: { felled: ['hollow_bastion'] },
    offer: ['I beat a dent out for the Dowager. She wants it back.', 'I have tried the hammer. I have tried the mule. I have tried Ulf.', 'Perhaps it takes a king. There is one walking, in the Necropolis.', 'Put this on. Let him hit you here, and come home.'],
    yes: 'I will wear it.', no: 'Find somebody else.',
    steps: [
      { do: 'slay', foe: 'grave_lord', at: 'moonlit_necropolis', where: 'far', name: 'King Osmund, Twice Buried', title: 'A king of the old school', size: 1.5, trait: 'debt', rise: 'I shall hit harder until you answer. It is only polite.', fall: 'That was a good straight one. It will show.', label: 'Let a king hit you' },
      { do: 'stay', who: 'folk_agnes', sec: 22, label: 'Let the Dowager look at the dent', lines: ['Too hard, child. That is a quarrel.', ['npc_armor', 'Then show me. I shall put it on. I am his height.'], 'A little to the left. And stop holding your breath.', ['it', 'The old woman lays her chin where the dent was. She stands like that.']] } ],
    end: ['Nobody ever hit him there. Every evening, she says. Thirty years.', 'She is coming again tomorrow. I said that I would hold still.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Breastplate, Without the Dent', slot: 'chest', text: 'The same steel, to the same measure, and quite smooth. Give it thirty years.' } },
    hour: 'Evenings. I am standing there anyway, and am not to move.', after: ['Hold still, I tell everybody. It is harder than I thought.'],
    book: 'There is the beginning of a dent in Stevie\'s own breastplate, high up on the left. She has not beaten it out.' },

  // A lapidary wants one stone that remembers nothing, so that he can sleep.  Leaves: one would like to have been cheated by either of them.  A piece of bad business between gentlemen.
  // True: the ring is glass; the King knows it, the jeweller knows it, and each is being kind; and the money is for bread.  Believed: a proud man is selling a treasure.
  { id: 'h_glass', name: 'It Remembers Nothing', by: 'npc_gems', at: 'herrington_hollow', need: { felled: ['moonlit_necropolis'] },
    offer: ['Friend, have you ever tried to sleep in a room full of relics?', 'They remember. All night, and out loud.', 'I want one stone that remembers nothing. Try the cathedral. Try the windows.'],
    yes: 'I will look for one.', no: 'Not today.',
    steps: [
      { do: 'find', what: 'l_widows_eye', n: 3, as: 'take', at: 'desecrated_cathedral', label: 'Pieces of church glass: {n} of {of}', lines: ['It is warm on one side. It remembers an afternoon.', 'This one remembers somebody who was afraid, and kept looking up.', 'This one remembers the glazier. He sang.'] },
      { do: 'give', who: 'npc_gems', what: 'three pieces of glass', label: 'Take the glass to Zafir', lines: ['An afternoon! A fright! A tenor! Take them away, friend, they are lovely.', 'Hush, now. A customer. With a crown on.'] },
      { do: 'listen', who: ['folk_edric', 'npc_gems'], label: 'Stand aside while the King sells', lines: [['folk_edric', 'It is our best ring. It came back to us lately.'], ['npc_gems', 'And what does it remember, Majesty?'], ['folk_edric', 'Being admired. Nothing else, I am afraid.'], ['npc_gems', 'Nothing. For that I shall have to pay you a great deal.']] } ],
    end: ['It is glass, friend. He knows it. I know it.', 'I paid for a diamond. He went and bought flour. He hid the sack.', 'I shall sleep tonight.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'It Remembers an Afternoon', slot: 'ring', text: 'A piece of yellow out of a church window. It is always warm on the one side.' } },
    hour: 'The small hours. My room is so quiet now that I would hear anything.', after: ['It says nothing at all, friend. I lie there and listen to it.'],
    book: 'There was white bread at the inn for a week, and nobody could say who had paid for it.' },

  // The smith may sit the examination for paladin: one night by a lamp that has not lit for a hundred years, and three questions.  Leaves: one is proud of somebody who has failed.  An examination, and the wrong one learns something.
  // True: the lamp burns for him; and he fails, because he cannot lie and will not say.  Believed: he is a fool who thinks that he is a paladin.
  { id: 'h_exam', name: 'The Examination', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_bucket'], felled: ['moonlit_necropolis'] },
    offer: ['The Order has written, hero. I may sit the examination. For paladin.', 'One night on my knees by the lamp in the cathedral, and three questions.', 'If one is worthy it lights. It has not lit for a hundred years.', 'Would you keep them off me? I shall have my eyes shut.'],
    yes: 'I will stand by you.', no: 'Not tonight.',
    steps: [
      { do: 'hold', who: 'npc_upgrade', at: 'desecrated_cathedral', where: 'side', sec: 45, label: 'Stand by the smith at his vigil', lines: ['Do not mind me, hero. I am being still.', 'I have a cramp. It is a holy one.', ['it', 'The lamp over his head is burning. It is green. His eyes are shut.']] },
      { do: 'listen', who: ['folk_aldric', 'npc_upgrade'], label: 'Hear the questions', lines: [['folk_aldric', 'Have you ever done a thing that you are ashamed of?'], ['npc_upgrade', 'Yes.'], ['folk_aldric', 'What was it?'], ['npc_upgrade', 'How are your boots, Sir Aldric?']] } ],
    end: ['I have failed, hero. He was very kind about it.', ['hero', 'The lamp was burning. It was green.'], 'Green? Then that was only me, hero. Mine is always green.', ['it', 'Sir Aldric opens his mouth, and shuts it. He leaves it shut.']], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'Question Two, Unanswered', slot: 'offhand', text: 'It says: what was it? Where the answer goes there is a thumb print, and somebody has tried to rub it out.' } },
    hour: 'In writing, this one: the hour before matins. One need not talk.', who: 'folk_aldric', after: ['I may sit it again in seven years. I am already practising.'],
    book: 'Sir Aldric keeps his vow of silence now. In the mornings he bows to the smith, who looks round to see whom he means.' },

  // The Queen would like to know how the King can sleep.  Leaves: one goes past every closed door more quietly.  A marriage, in the dark.
  // True: neither of them does; he sits outside the boy's door and she under his window, and each has put something in the bed.  Believed: he does not care.
  { id: 'h_sleep', name: 'Is It Morning', by: 'folk_elowen', at: 'herrington_hollow', need: { felled: ['desecrated_cathedral'] },
    offer: ['The King sleeps. I wonder how he does it.', 'I have not liked to ask. We say good morning, and that is all.', 'Look in on him tonight, would you? I never asked you to.'],
    yes: 'I will look in on him.', no: 'That is not for me.',
    steps: [
      { do: 'find', what: 'beast_dog_hound', as: 'open', label: 'Look into the bed of the King', lines: ['There is a hound under the nightcap. It has been told not to bark.'] },
      { do: 'listen', who: ['folk_pip', 'folk_edric'], label: 'Listen at the door of the boy', lines: [['folk_pip', 'Is it morning?'], ['folk_edric', 'Nearly.'], ['folk_pip', 'You said that before.'], ['folk_edric', 'It is nearer now.']], then: [['it', 'He sits on the floor, against the door, with his crown on.']] } ],
    end: [['hero', 'He does not sleep. He sits outside the door of the boy.'], 'Outside the door.', 'I have the window. There is a bolster in my bed as well.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Nightcap, Borrowed', slot: 'helm', text: 'The hound wore it for weeks, so that the Queen should not know. He has asked for it back.' } },
    hour: 'The hour before it gets light. I am awake.', who: 'folk_edric', after: ['I have put a chair by the door. We have not mentioned it.'],
    book: 'There are two chairs outside that door now. The hound has the whole bed.' },

  // The cooper has a small coffin standing about that nobody ordered, and wants it gone.  Leaves: one could shout for joy, and does not quite know why.  A launching.
  // True: she measured somebody for it, and it was not needed. (She does not say whom, and nobody asks.)  Believed: a mistake in the workshop.
  { id: 'h_boat', name: 'It Floats', by: { thing: 'l_small_coffin', line: 'A small coffin on the trestle of the cooper, finished, with dust on it.' }, at: 'herrington_hollow', need: { lvl: 22, done: ['h_funeral'], felled: ['desecrated_cathedral'] },
    offer: [['folk_greta', 'That is nobody\'s. I measured wrong.'], ['folk_greta', 'I never measure wrong. Take it away, would you?'], ['folk_greta', 'I have had the axe to it twice. I cannot do it.']],
    yes: 'I will take it away.', no: 'Let it stand.',
    steps: [
      { do: 'carry', what: 'l_small_coffin', name: 'A small coffin', rule: 'whole', to: 'gate', label: 'Take the small coffin away', lines: { up: 'It is very well made. It weighs next to nothing.', out: 'Four people who come up to your belt take it out of your arms.' } },
      { do: 'stay', who: 'folk_greener', sec: 18, label: 'See what they want with it', lines: ['It FLOATS!', ['folk_gobble', 'Whose turn is it?'], ['folk_grinner', 'Pip\'s. He never gets to go on anything.'], ['it', 'Pip sits in it, very upright, with a ladle for an oar.']] },
      { do: 'meet', who: 'folk_greta', label: 'Tell the cooper what became of it', lines: ['On the pond? With whom in it?', ['hero', 'Pip. His knees stick out.'], 'His knees.'] } ],
    end: [['folk_greta', 'He does not fit. He has grown.'], ['folk_greta', 'There. I told you that I had measured wrong.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Ladle, for an Oar', slot: 'offhand', text: 'It has been round the pond six times. The admiral says that you may hold it.' } },
    hour: 'I could do Wednesdays. Nothing is ever due on a Wednesday.', who: 'folk_greta', after: [['folk_greta', 'It has sprung a leak. I have never been so glad of a leak.']],
    book: 'There is a boat on the pond with brass handles. Four captains share it, and Ferris has been told to keep to the left.' },

  // ---- further out ----------------------------------------------------------------------------------------------------------------------------------------------

  // Somebody leaves cut roses along the Black Wood, a day's walk apart, and the knight from Thornwall knows the sort.  Leaves: a thorn, under the nail.  A trail, and a sentence that is said once too often.
  // True: she knows only one person who cuts them so, and will not say it. (Who it is: the Marches. Not here.)  Believed: somebody is mocking her.
  { id: 'h_roses', name: 'Cut on the Slant', by: 'folk_rosette', at: 'herrington_hollow', need: { felled: ['altar_beneath'] },
    offer: ['Somebody leaves roses along the Black Wood. Cut, not broken.', 'They are Thornwall roses. I burnt the last of those myself.', 'Follow them for me. And do not pick them up. They hold on.'],
    yes: 'I will follow the roses.', no: 'Not now.',
    steps: [
      { do: 'follow', at: 'black_wood', label: 'Follow the roses: {n} of {of}', signs: [
        ['p_briar', 'A briar, cut last night. It has taken root already.'],
        ['p_bramble_a', 'Another, a day older. Cut on the slant, with a very good blade.'],
        ['p_briar', 'And a day older. Blood on the thorns, and none on the ground.'],
        ['v_wood_seat', 'It is done here, sitting down, of a morning. One place is worn.'] ] },
      { do: 'stay', who: 'folk_rosette', sec: 15, label: 'Tell Rosette what you saw', lines: ['On the slant?', ['hero', 'Every one.'], 'So that they drink. Our mother showed us.', ['hero', 'Us?']] } ],
    end: ['The roses are doing well. I say that to everybody.', 'Should you meet whoever it is: this is for the left hand.'],
    pay: { gold: 1, xp: 1, thing: { name: 'For the Left Hand', slot: 'gloves', text: 'The leather is sewn double at the wrist, where a briar would sit. She does not say how she knows. It is not your size.' } }, flag: 'rose_glove',
    hour: 'While the dew is down. One cuts them then. One was taught to.', after: ['Was it the left? No. Do not tell me.'],
    book: 'Rosette cuts her flowers on the slant again. She had given it up.' },

  // An enchantress wants a shade for her lamp, because it is her husband and he stares.  Leaves: one smiles at a lamp.  A marriage, brightly lit.
  // True: for six years he has been watching the door behind her.  Believed: he looks at her.
  { id: 'h_lamp', name: 'He Looks at Me', by: 'npc_enchant', at: 'herrington_hollow', need: { felled: ['black_wood'] },
    offer: ['He looks at me. All night. My husband. The lamp.', 'I have turned him to the wall. The wall is not the same.', 'Bring me a veil for him. Something in the grotto spins them.'],
    yes: 'I will bring a veil.', no: 'Not tonight.',
    steps: [
      { do: 'take', what: 'a length of veil', n: 3, of: ['veil_spinner'], rate: .6, at: 'fungal_grotto', label: 'Veil for a lamp: {n} of {of}' },
      { do: 'give', who: 'npc_enchant', what: 'a veil', label: 'Take the veil to Lily Belle', lines: ['There. Dark. How restful.', ['it', 'Under the veil the light moves a little to the left.'], 'What is he looking at? I am over here.', ['hero', 'The door.']] } ],
    end: ['Six years. I thought that he was looking at me.', 'Nothing has ever come in by that door. I did wonder.', 'Take it off him. He could look at me now and then.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Lampshade', slot: 'helm', text: 'It was made for a husband. It fits most heads.' } },
    hour: 'After dark. We are both up. He does the looking.', after: ['He looked at me last night. It was only a flicker.'],
    book: 'The lamp stands by the door now, facing out. Lily Belle sleeps without a veil, and nobody else knows it.' },

  // The note that hung on the axe said: do not. The smith would like to know what.  Leaves: one says good morning to somebody.  The end of a tale about two people who never talk about it.
  // True: he had done exactly what it said for two hundred years, by accident, every morning.  Believed: it was a warning.
  { id: 'h_note', name: 'It Said Do Not', by: 'npc_upgrade', at: 'herrington_hollow', need: { done: ['h_exam'], felled: ['iron_express'] },
    offer: ['That note, hero, that was on the axe. It said: do not.', 'I took it down, for it was rude. But do not what?', 'It was torn. The old master kept his papers in the Infernal Forge.', 'Behind the Hammer. He was a tidy man. Would you look?'],
    yes: 'I will find the other half.', no: 'Let it rest.',
    steps: [
      { do: 'guardian', at: 'infernal_forge', label: 'Get past the Hammer Itself' },
      { do: 'find', what: 'l_scroll', at: 'infernal_forge', where: 'end', as: 'read', label: 'Find the other half of the note', lines: ['A torn edge, and four words: leave him by himself.'] } ],
    end: [['hero', 'Do not leave him by himself.'], 'Two hundred years, and I never knew. What have I been doing?', ['varrow', '...good morning... you said...'], 'Well, of course I said good morning.', ['varrow', '...every... morning...']], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'Both Halves of a Note', slot: 'amulet', text: 'One half has been used to wipe a hammer. They fit all the same.' } },
    hour: 'Mornings, too. I am told that it matters.', after: ['Good morning. I say it to everybody now, to be on the safe side.'],
    book: 'The note hangs over the forge in a frame, both halves. The axe has asked, twice, whether it hangs straight.' },

  // A knight pawned something nine years ago, the term is up, and the pawnbroker wants to be rid of it.  Leaves: two readers who will not speak to each other.  A returned article.
  // True: it is his grief, and with it went his wife, and that he ever had one.  Believed: he is a man who does not feel the cold.
  { id: 'h_grief', name: 'Nine Years, No Interest', by: 'npc_infernal', at: 'herrington_hollow', need: { felled: ['infernal_forge'] },
    offer: ['The knight by the stove pawned something with me. Nine years ago.', 'The term is up. I do not keep grief. It damps the other goods.', 'It is in the Ossuary, on ice. Bring it to him. It wakes easily.', 'He will say that it is not his. That means that he paid.'],
    yes: 'I will bring it to him.', no: 'Keep it a while yet.',
    steps: [
      { do: 'carry', what: 'v_altar_casket', name: 'A box, and what is in it', rule: 'asleep', at: 'frozen_ossuary', label: 'Carry it out of the ice, asleep', lines: { up: 'It is no heavier than a loaf, and it is warm.', hurt: 'Something in it turns over, and says a name.', out: 'It has cold feet. One can feel them through the lid.' } },
      { do: 'meet', who: 'folk_halvard', label: 'Bring Halvard what is his', lines: ['Mine? I own nothing as warm as that. What is in it?', ['hero', 'Your wife.'], 'Then I had one.'] },
      { do: 'choose', title: 'It is asleep, and it is his', lines: [['folk_halvard', 'Is that a thing that one opens?']], opts: [
        { name: 'Open it', line: 'He will feel the cold again. And the feet.', usual: true, flag: 'grief_back', say: [['folk_halvard', 'Sunniva. She used to put her feet on me. They were like ice.'], ['folk_halvard', 'It is cold in here. How long has it been so cold?']], end: ['He wept on my carpet. It is all in order.'], hour: 'Before it gets light. She was always up then, and I pretended to be asleep.', who: 'folk_halvard', book: 'Halvard stands so close to the stove now that he smells of scorching. He swears at his feet, and people let him.' },
        { name: 'Tell him that it is empty', line: 'He will go on not feeling it.', flag: 'grief_kept', say: [['folk_halvard', 'A pity. It felt as if it might have been somebody nice.']], end: ['Then I shall keep it. It has begun to hum. I listen, evenings.'], book: 'Halvard does not feel the cold. Now and then he looks at people who are holding hands, as one looks at a word in another language.' } ] } ],
    end: ['He wept on my carpet. It is all in order.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Her Bed Socks', slot: 'boots', text: 'They were in the box as well, rolled up. They are much too small, and they fit.' } },
    hour: 'An hour after closing. That is when they come and want it back.', after: ['I had a soul. I looked at the receipt again last night.'], book: 'Halvard stands so close to the stove now that he smells of scorching. He swears at his feet, and people let him.' },

  // The King wishes to make a knight of the hero, in the square, before everybody.  Leaves: one stands there, and does not know where to look.  The last quest of the town.
  // True: he wants to get down on his knees, and has thought of an occasion. (What for, chapter 11 says.)  Believed: he would like to be a king once more, with a sword.
  { id: 'h_floor', name: 'It Is the Floors', by: 'folk_edric', at: 'herrington_hollow', need: { lvl: 40, done: ['h_sleep', 'h_castle', 'h_boat'] },
    offer: ['We wish to make a knight of you. It is overdue.', 'There is a cushion, a sword, and some wine. In some order.', 'It wants people. They have all said that they will come. Would tonight do?'],
    yes: 'I will be there.', no: 'Another evening.',
    steps: [
      { do: 'order', label: 'Set out what the King needs', things: ['h_sacks', 'w_saint_sword', 'p_chalice'], rhyme: 'First the cushion, then the sword, and the wine last. One will want it.' },
      { do: 'stay', who: 'folk_edric', sec: 26, label: 'Stand before the King', lines: ['One says a few words, now. One had them written down.', ['it', 'The whole town is in the square. Nobody speaks. One can hear the well.'], ['folk_elowen', 'Edric.'], ['it', 'He lays the sword down. He takes off his crown, and lays that down.'], ['it', 'Then he gets down on the stones. One knee. After a while the other.']] } ],
    end: ['It is the floors.', 'One sees them so much better from here.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The Sword of State', slot: 'weapon', text: 'It was to have been laid on your shoulder. He put it down, to have both hands free.' } },
    hour: 'The same hour as his. There are two chairs.', who: 'folk_elowen', after: ['We have had the floor swept. We may be needing it again.'],
    book: 'Nobody in the Hollow has said a word about it. The next morning they swept the square, all of them, before he was up.' },
];

/** What they let slip about that Tuesday, each after one quest, each about themselves; never plainer than docs/STORY.md section 5. They promised. */
export const TUESDAY = [
  { who: 'folk_marta', after: 'h_pot', text: 'I sold nothing on Tuesday. Not one thing. I stood here all the same.' },
  { who: 'npc_weapons', after: 'h_poem', text: 'I had an axe in my hand, that Tuesday. I looked at it. Then I hung it up again.' },
  { who: 'folk_bramble', after: 'h_well', text: 'I was not listening on Tuesday, dear. I had taken my hand off the stone.' },
  { who: 'npc_chorus', after: 'h_forty', text: 'I sang on Tuesday. Nobody else did. I thought that they would come in. They always come in late.' },
  { who: 'folk_bess', after: 'h_red', text: 'I burnt the rye on Tuesday. I was standing right beside it.' },
  { who: 'folk_gorm', after: 'h_toll', text: 'I counted everybody on the Tuesday. In the evening I counted again. One fewer. Mind the step.' },
  { who: 'folk_ferris', after: 'h_line', text: 'One could hear the well on Tuesday. Down here. That is how quiet we were.' },
  { who: 'folk_finn', after: 'h_castle', text: 'I held a horse on Tuesday, saddled. All day. Somebody was to come for it, and did not.' },
  { who: 'folk_edric', after: 'h_sleep', text: 'We wore the crown on Tuesday. It was the least that one could do. It was, too.' },
  { who: 'folk_quill', after: 'h_candle', text: 'I had the candle ready before Tuesday. A short one. Then I had to make a longer one.' },
  { who: 'folk_tobin', after: 'h_spoon', text: 'I stood up, on Tuesday. On this leg. And then I sat down again.' },
  { who: 'folk_greta', after: 'h_boat', text: 'I had measured. Before the Tuesday. One is asked, and one gets out the rule. A small one.' },
];
