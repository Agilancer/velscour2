// The Frozen Peaks: thirty-six quests, twenty-four of them in Bellmourn, the town that rings once for each of the dead of Phobos and must not stop. Written against docs/STORY.md (letter 7), docs/QUESTS.md and docs/briefs/peaks_cards.md.
// The rule of the town is never explained: everybody is half deaf, talks with their hands and answers the question before last; every few minutes one shift hands the ropes to the next, and for ONE BREATH nothing rings. Then you hear the other bell, higher up, that nobody hung, and everybody looks at his shoes. What that breath is used for:
//   to tell a dead man that he is dead in (p_matthis) · to be married in (p_change) · to say half a sentence in (p_goats) · to confess in (p_confess) · to say sorry in, and at last to be answered (p_sorry) · to ring the town's own dead in (p_half) · to bury a man in who has no name left (p_breath, the best scene of the book). What was never said at all lies in the cellar (p_quiet).
// Chains: p_own > p_lining > p_breath (Leonard Hobday, who got out on another man's courage) · p_suitor > p_hook > p_cousin (the seamstress; see below) · p_spelling > p_jam (the list) · p_confess > p_boots (the ear drops) · p_change > p_quarter, p_sorry.
// Who has to do with whom: Jorun and Piet Aske are married across a rope. Berta Kolb is married to Number Seven, who is dead. Benedikt Greel and Ketil Rowe have not spoken since Benedikt's wife died, whom both of them loved. Anders Berg shouts at Odile, who hears every word. Theodora Quill is the sister of Quill in the Hollow (and cousin to O. Quill in Blackwick, who does not write); Lotte is hers.
//   Wystan Ironhand is Garrick's son who wanted to be a poet, and wrapped axes badly (h_poem in the Hollow; he does not know whether anybody ever looked). Hedda Rye is Bess the baker's aunt. Signe Frost is Halvard's sister, and has a dog of that name. Eugenia Voss owes everybody rent. Stanley Tode sells what her sort left behind (his id is still `mordecai_tode`, because the town reads it: src/lands/bellmourn/people.js). Griselda Stoll has made the town deaf, for its own good; Brother Hush is the only one who has been told, and he takes the drops. Alma Frome knits, and does not know what her son was.
// FOLK_LISANDRA. Three quests in which she mends, and nothing else. Everybody sees her young and very beautiful by day and old by night; the hero sees it the other way about; she finds that restful. There is a coat behind her on the door that she does not finish, and a cousin who answers at length. Nobody in this book may work out who she is, and no line may help them: that belongs to chapter 7 (docs/STORY.md 5).
// Flags for others:
//   hobday_breath / hobday_rung   how the man was buried who got down from the cart. In Phobos, Candle Street 33, over the chandler, there might be somebody who knew what he was called. Then nobody should say it aloud: his friend has got used to the breath.
//   clerk_spelled / clerk_awake   the dead clerk of the registry lies down, or goes on correcting for everybody else (Phobos: his register, and one entry in it with the e missing).
//   voss_key        a key labelled "scullery, Tilly", and bars on the window (Phobos, Dukes' Row: whoever climbed out, or did not). Only whoever gave it back to the lady has it; voss_key_tilly: it lies in Tilly's hand, up in the ice.
//   rye_sisters     Bess in the Hollow gets a silver coin in her flour once a month now.
//   drops_watered   for one night the town could hear.
//   drops_known · henrik_down · quiet_room_open · rope_below · slates_home · thora_home / thora_south (the ones by the wall in the Frozen Ossuary are still sitting there, and she with them: HALTS).
// Whoever has a name in the Frozen Ossuary, and by what rule he fights: the Watch choir · He Answers by Return debt · the Hangman shell · the Man at the Bottom hides (to the Mountainside, once that stands) · Whoever Is under the Jam runs · the Clerk of Drawers tether · the Man Who Wrote It fumbles. Free there: twin, lamp, grows, polite, loses.
// What goes round: the Storr cheese (nobody threw it away) · toes (everybody has a number, and nobody has ten) · what is in the caraway cake (p_confess tells; p_aunt remembers who sat in the box).
// For the builder: the lair `quiet_room` (p_quiet). A cellar seven doors down, and an arena without any sound at all: one sees the blows land, one's own steps and one's own great stroke, and hears nothing. Its guest is all the silence that people paid for and never used; it has a great many mouths, shut. When it falls, everything is said at once.
// Whoever joins this book: a place is kept at the mountainside for somebody from an earlier land who comes this way (see HALTS).

export const PEOPLE = {
  // ---- Bellmourn (`is` says which keeper each of them will be)
  ingrith_hallow: { name: 'Ingrith Hallow', job: 'Bell-Warden', look: 'gaunt, tall woman of seventy, grey plait down to the belt, sleeves tied up with rope ends, burnt palms, a list in her belt; never quite turns her back to the bells', k: 'guard', act: ['count', 'stand'], model: 'folk_agatha', is: 'npc_captain', say: ['One name, one stroke. If you want to be useful, be quiet.', 'No bed since the fourth winter. I sleep against whoever is nearest.', 'Her cakes are always so moist. I have never asked how.', 'Next.'] },
  folk_lisandra: { name: 'Lisandra', job: 'Mends coats', look: 'by day, for the hero, a very old, very straight woman with a needle in her collar; by lamplight a young one of whom one would remember nothing but the eyes. For everybody else the other way about. One coat hangs behind her on the door, always the same one', k: 'worker', act: ['weave', 'weave2'], model: 'folk_agnes', say: ['Elbows first, hearts later. Elbows are quicker.', 'Everybody comes back for a coat. I can wait.', 'I was engaged once. It went on rather.'] },
  leonard_hobday: { name: 'Leonard Hobday', job: 'Got out of Phobos. Will not sit', look: 'thin man of fifty in a coarse coat too wide for him, stands on one leg and then on the other, gives way to everybody, one hand behind his ear', k: 'worker', act: ['listen', 'stand'], model: 'folk_tomas', say: ['After you. No, please. I have had my turn.', 'I always stand. Sitting down does not agree with me.'] },
  cecily_orrell: { name: 'Cecily Orrell', job: 'Reader of the lists', look: 'woman of forty-five, ink on her lips, a scarf wound three times round a lost voice, breadcrumbs on the lectern', k: 'worker', act: ['read'], model: 'folk_ottilie', say: ['Do I look tired? It is only the light. And the names.', 'I have lost my voice twice. Nobody noticed. They watch my lips.', 'Do not lean on the list. The last one left a ring.', 'Rosamund\'s board has been corrected too. It says soup now. It said soap.'] },
  wystan_ironhand: { name: 'Wystan Ironhand', job: 'One line for each of the dead', look: 'the shoulders of a smith and a very small pencil, ink on the knuckles, an axe by his chair with shavings of paper on it', k: 'worker', act: ['read', 'despair'], model: 'folk_ulf', say: ['"Kept bees." That took me a week.', '"Owed nobody." They all want that one.', 'Garrick Ironhand is my father. He says I am short with people. Quite right.', 'That axe turns in the hand. It is meant to. Somebody might look why.'] },
  hedda_rye: { name: 'Hedda Rye', job: 'Baker of funeral cakes', look: 'woman of sixty-five with the face of Bess the baker, thirty years on and no smile; coins sewn into the hem of her apron', k: 'worker', act: ['knead'], model: 'folk_bess', say: ['Caraway. Yes, again. You did not know them, so do not complain.', 'A mourner choked on one in spring. They stayed on, and ordered more.', 'A penny. Two for heroes. Do not pull that face.'] },
  benedikt_greel: { name: 'Benedikt Greel', job: 'Bell founder', look: 'broad man of sixty, one half of his beard burnt off, hums the note of whatever he looks at', k: 'worker', act: ['hammer2', 'polish'], model: 'npc_smith', is: 'npc_weapons', say: ['Bells and blades are one bronze. It depends what you want to hear.', 'A bell is honest. You hit it, and it says so.', 'Ketil says it is the tongue. I hope his falls out.'] },
  ketil_rowe: { name: 'Ketil Rowe', job: 'Tongue wright', look: 'long man of sixty with a wooden mallet that he talks with, answers the question before last', k: 'worker', act: ['chip', 'stand'], model: 'npc_weapons', is: 'npc_upgrade', say: ['On Monday. No, that was what the last one asked.', 'Benedikt makes a very fine chamber pot. It is I who makes it talk.', 'I have made sixty tongues. Not one of them ever contradicted me.'] },
  odile_berg: { name: 'Odile Berg', job: 'Felt maker. Stops ears', look: 'woman of fifty, wool in her hair, an amused mouth, cups her hand to her ear a little late', k: 'merchant', act: ['knead', 'talk'], model: 'folk_marta', is: 'npc_armor', say: ['WHAT? Oh. Plugs. A penny the pair.', 'Two plugs, a penny. They keep out everything but the wind.', 'People say the oddest things in front of me.'] },
  anders_berg: { name: 'Anders Berg', job: 'Shovels roofs. Paid by the roof', look: 'broad man of fifty-five, red ears, a wooden shovel, a ladder over his shoulder that sweeps the square when he turns round', k: 'worker', act: ['chop', 'point'], model: 'folk_gorm', say: ['I CLEAR IT. IT TOLLS. IT SLIDES. I CLEAR IT.', 'MIND YOUR HEAD! That was meant for the last one.'] },
  arne_lank: { name: 'Arne Lank', job: 'Guide. Rope by the metre', look: 'wiry man of forty, coils of rope on both shoulders and one empty hook at his belt, looks up before he answers', k: 'worker', act: ['weave2', 'stand'], model: 'folk_finn', say: ['The mountain is no trouble. It is the last four metres.', 'They do not like me in the inn. I drink outside. There is a view.', 'Seven toes. In this trade that is a full set.'] },
  theodora_quill: { name: 'Theodora Quill', job: 'Candle maker. Keeps the time', look: 'woman of thirty-eight, wax to the elbows, measures everything with her forefinger, also people', k: 'worker', act: ['dip'], model: 'folk_greta', is: 'npc_enchant', say: ['Half a finger of candle, that is how long you have been standing there.', 'My brother in the Hollow makes them smaller every year. I make them burn.', 'Nobody here can hear a clock strike. So they look at me.'] },
  signe_frost: { name: 'Signe Frost', job: 'Sledge dogs, and what goes up', look: 'woman of forty-five in furs, whistles through two fingers out of habit, does not look round', k: 'worker', act: ['stand', 'stamp'], model: 'folk_rowena', say: ['HALVARD! Down! Not my brother. My brother never came when he was called.', 'I name the dogs after people who have left. I like to shout it.', 'What drops off goes to the dogs. They are very fond of guides.', 'He writes that he does not feel the cold. I know what that means.'] },
  berta_kolb: { name: 'Berta Kolb', job: 'Married to Number Seven', look: 'small round woman of sixty, a covered bowl under her arm, a clean cloth over it', k: 'old', act: ['stand', 'peer2'], model: 'folk_nell', say: ['He never complains. He never did.', 'It is dumplings. It is always dumplings on a working day.', 'There is a smell. I have told everybody that it is the goats.'] },
  matthis_kolb: { name: 'Matthis Kolb', job: 'Number Seven, day and night', look: 'dead man of sixty-three with hoar in his moustache, sleeves rolled up, pulls a rope and has never missed a stroke', k: 'worker', act: ['lift'], model: 'folk_ferris', say: ['Cannot stop now. Nearly through.', 'Is that Berta? Tell her the dumplings were lovely.'] },
  jorun_aske: { name: 'Jorun Aske', job: 'Leads the day shift', look: 'woman of forty-eight, one shoulder higher than the other, always stands so that she can see the ropes on her left', k: 'worker', act: ['lift', 'stand'], model: 'folk_mira', say: ['Short, please. I have learnt to like it short.', 'Days. Left hand above right. Do not look up.'] },
  piet_aske: { name: 'Piet Aske', job: 'Leads the night shift', look: 'man of fifty, pale from never having seen noon, breath on his fingers, gone grey on one side first', k: 'worker', act: ['lift', 'warm'], model: 'folk_hale', say: ['Nights. She leaves the rope warm.', 'Say it quickly. I always do.'] },
  corvin_sloane: { name: 'Corvin Sloane', job: 'Ringer, tied to his rope', look: 'man of thirty-five with red eyes and rope burns round both wrists, sways a little', k: 'worker', act: ['lift', 'despair'], model: 'folk_dain', say: ['I am awake. I am only blinking.', 'Pinch me. Harder. Thank you.'] },
  brother_hush: { name: 'Brother Hush', job: 'Hears confession', look: 'kindly, stone deaf old brother with an ear like a cauliflower turned to whoever is speaking, and always the wrong one', k: 'church', act: ['pray2', 'listen'], model: 'folk_cael', is: 'npc_chorus', say: ['Yes, my child. Three prayers. Oh, you only wanted the time?', 'Peace be with you. What? Peace. PEACE!'] },
  rosamund_orpen: { name: 'Rosamund Orpen', job: 'Keeps the inn', look: 'large calm woman with a towel over her shoulder and a slate of debts, reads lips across three tables', k: 'merchant', act: ['polish'], model: 'folk_zahra', say: ['I know everything, and I have forgotten all of it. That is the trade.', 'Madam Voss pays on Monday. It has been a long Monday.', 'Soup, bed, or somebody to talk to. The soup is the best of them.', 'There is cheese. It came from the Crags. Nobody asks for seconds.'] },
  eugenia_voss: { name: 'Eugenia Voss', job: 'A lady of Phobos, until Monday', look: 'lady of sixty in a travelling hat, sits on her trunks, gloves on, a necklace with gaps in it', k: 'royal', act: ['sit', 'stand'], model: 'folk_ysabet', is: 'npc_gems', say: ['I sell a stone now and then. Only to travel lighter.', 'It is charming here. For a few days.', 'Until Monday, then.'] },
  mordecai_tode: { name: 'Stanley Tode', job: 'Unclaimed luggage', look: 'stout man in a fur that was somebody else\'s, chalk behind his ear, stands on a trunk', k: 'merchant', act: ['wave', 'talk'], model: 'npc_gamble', is: 'npc_gamble', say: ['Unclaimed, unopened, unexplained! One silver, and no bringing it back.', 'This one ticks. This one used to.', 'They all left in such a hurry. I am only slower.', 'Crying is free. The trunk is one silver.'] },
  lotte_quill: { name: 'Lotte Quill', job: 'Eight. Can still hear', look: 'girl of eight, no cap over her ears, a stub of chalk on a string, wax on her elbows', k: 'kids', act: ['stand', 'peer2'], model: 'folk_pip', say: ['I can hear you. You do not have to shout.', 'Goats have wooden bells so that they do not count.', 'I like it best when they change. It is like holding your nose.'] },
  aldous_pewsey: { name: 'Aldous Pewsey', job: 'Clerk, from beyond the gate', look: 'dead man, exquisitely neat, hat in his hand, a very sharp pencil, stands where the light just stops', k: 'worker', act: ['stand', 'read'], model: 'npc_socket', say: ['I was never here. I should not like to be a nuisance.', 'Two l\'s, strictly speaking.'] },
  gudrun_tamm: { name: 'Gudrun Tamm', job: 'Goats with wooden bells', look: 'woman of forty in a goatskin, and above it a new blue hat', k: 'worker', act: ['stand', 'wave'], model: 'folk_ilse', say: ['That one is Madam. She has eaten a hymn.', 'They have wooden bells. The real ones are all in use.', 'Madam had some cheese from the Crags. She has been thoughtful since.'] },
  emil_sauer: { name: 'Emil Sauer', job: 'Cooper, slow of speech', look: 'large, slow man of forty-two, shavings in his beard, breathes in before he speaks as if he were going to dive', k: 'worker', act: ['hammer2', 'stand'], model: 'folk_perrin', say: ['I am a man of few words. They take their time.', 'There is something on my roof again. I can feel it chewing.'] },
  valentin_reck: { name: 'Valentin Reck', job: 'Number Thirty-one', look: 'handsome young man of twenty-four with an armful of firewood, sorted; hair combed with water that has frozen', k: 'worker', act: ['stand', 'lift'], model: 'folk_rowan', say: ['Four widows have walked into that pillar, looking at me.', 'I stack it by size. It is a language. She has not answered.', 'Number Thirty-one is mine. Listen. No, that was Thirty.'] },
  griselda_stoll: { name: 'Griselda Stoll', job: 'Ear drops, coughs, chilblains', look: 'brisk woman of sixty with a tray of small brown bottles, watches one\'s mouth and not one\'s eyes, writes so hard that the pen goes through', k: 'merchant', act: ['stir2', 'pick'], model: 'npc_alchemist', is: 'npc_alchemist', say: ['Drops, every evening, both ears. It is for your own good.', 'Look at me when you talk. No, closer. I read lips.', 'It stings because it works.', 'Ear drops, coughs, toes. I do not put them back. I tidy.'] },
  henrik_stoll: { name: 'Henrik Stoll', job: 'Was gone for an afternoon', look: 'barefoot, delighted man of ninety in the coat of a man of fifty, draws mountains in the air with one arm', k: 'old', act: ['talk', 'point'], model: 'folk_zebulon', say: ['I WAS ONLY GONE FOR THE AFTERNOON!', 'She nods in all the right places.'] },
  thora_lind: { name: 'Thora Lind', job: 'Going south', look: 'woman of eighty-four in a hat with cherries on it, gloves buttoned, bag on her knees', k: 'old', act: ['sit', 'wave'], model: 'folk_hilda', say: ['I have had my share. I can count loaves as well as anybody.', 'The cat is called Bishop. He answers to nothing.'] },
  alma_frome: { name: 'Alma Frome', job: 'Knits gloves for the ringers', look: 'tiny woman of eighty with a ball of black wool in her pocket that unrolls behind her', k: 'old', act: ['weave2'], model: 'folk_bramble', say: ['Hold out your hands. I knit for all the ringers. Nobody should be cold.', 'My boy has a good position in Phobos. With the state.'] },
  // ---- on the road
  other_hobday: { name: 'The Man in the Drawer', job: 'Hobday, it says on his toe', look: 'dead man of fifty, awake in a drawer of ice, long arms out of a good coat too short for him', k: 'worker', act: ['stand'], model: 'folk_quill', say: ['Hobday. Leonard Hobday. It is on the ticket.', 'Candle Street, over the chandler. Is it about the papers?'] },
  lene_ostrow: { name: 'Lene Ostrow', job: 'Combs his hair on Sundays', look: 'woman of sixty-eight in her good coat, a comb in her breast pocket, a man\'s wedding ring on her thumb', k: 'old', act: ['sit', 'warm'], model: 'folk_hilda', say: ['I bring his razor as well. He has never needed it.', 'I tell him about the neighbours. He was always fond of scandal.'] },
  ebbe_lund: { name: 'Ebbe Lund', job: 'Night watch. Reads to them', look: 'heavy man of forty in three coats, a book in one hand and a lamp in the other, walks on the sides of his boots', k: 'guard', act: ['read', 'sit'], model: 'folk_gorm', say: ['They are no trouble. They only want to know what happens next.', 'I tried them with poetry. They turned over, all of them at once.'] },
  otto_brandt: { name: 'Otto Brandt', job: 'Sits on the step', look: 'man of seventy with a halter over his arm and no mule, ice in the turn-ups of his trousers', k: 'old', act: ['sit', 'despair'], model: 'folk_ferris', say: ['The mule is dead as well. One thing after another.', 'I would move over, but it is slippery just there.'] },
  jens_falk: { name: 'Jens Falk', job: 'Leads people through the Waste', look: 'white-bearded man with a storm lantern and a staff with notches, moves his lips when nobody is talking', k: 'worker', act: ['count', 'stand'], model: 'folk_bjorn', say: ['You walk, you count. Do not get those the wrong way round.', 'In there you see four paces. I would not wish for five.'] },
  // the five who walk with him (p_toomany). With Jens that is six, and there are six of them in the picture
  waste_anselm: { name: 'Anselm Haberl', job: 'Walks third', look: 'broad man with a pedlar\'s frame on his back and a scarf frozen into a board', k: 'worker', act: ['stand', 'warm'], model: 'folk_ulf', say: ['I have wet my trousers. It was warm for a moment.', 'I counted. I am not going to tell you.'] },
  waste_berit: { name: 'Berit Moll', job: 'Walks second', look: 'stout woman in two skirts and a horse blanket, a goose under her arm', k: 'worker', act: ['stand', 'warm'], model: 'folk_nell', say: ['The goose is not for sharing. I have said so.', 'Whoever is behind me smells of nothing at all.'] },
  waste_cort: { name: 'Cort Vessel', job: 'Walks fifth', look: 'thin man with a bandaged nose who keeps his chin on his chest', k: 'worker', act: ['stand', 'warm'], model: 'folk_quill', say: ['Walk faster. Or let me walk in the middle.', 'I owe three of these people money. It is a long way.'] },
  waste_dorle: { name: 'Dorle Finch', job: 'Walks fourth', look: 'young woman in a man\'s boots, a rope round her waist that nobody holds', k: 'worker', act: ['stand', 'warm'], model: 'folk_mira', say: ['Somebody took my hand back there. It was very polite.', 'If I fall down, do not make a speech.'] },
  waste_egon: { name: 'Egon Prell', job: 'Walks last, he says', look: 'old man with a stick and icicles in both ears, looks over his shoulder', k: 'worker', act: ['stand', 'warm'], model: 'folk_tobin', say: ['I am the last. I have always been the last. So who is that?', 'Everybody farts in the cold. It is how we keep together.'] },
  aurelia_quist: { name: 'Aurelia Quist', job: 'First on the Summit', look: 'lean woman of sixty with a snow-burnt nose and a medal that she struck herself, stands one step higher than whoever is there', k: 'royal', act: ['argue', 'point'], model: 'folk_brina', say: ['The air is thin. So is her memory.', 'I have written a book about it. She has written to the printer.'] },
  frieda_stahl: { name: 'Frieda Stahl', job: 'First on the Summit', look: 'square woman of sixty with the same medal, a little larger, stands one step higher than that', k: 'royal', act: ['argue', 'despair'], model: 'folk_agnes', say: ['She has a cough at this height. She had it then.', 'I do not say that she lies. I say that she pants.'] },
  lorenz_pohl: { name: 'Lorenz Pohl', job: 'Coachman. Waiting', look: 'man of forty-five with a large crooked nose, on a coach box, in a coat with four capes that has been taken in three times', k: 'worker', act: ['sit', 'warm'], model: 'folk_finn', say: ['They are good horses. They are great-grandchildren, too.', 'I was born on this box. My mother was bringing him his soup.'] },
  minna_voigt: { name: 'Minna Voigt', job: 'Maid. Has given notice', look: 'maid of twenty in a grey cloak, frost to the knees, one bag held in both hands', k: 'worker', act: ['stand'], model: 'folk_marta', say: ['I have only this one bag.', 'Is it midnight yet?'] },
  ragna_storr: { name: 'Ragna Storr', job: 'Widow, for twelve days', look: 'upright woman of sixty-six in black oilskin, a spoon in her belt, looks at what circles overhead', k: 'old', act: ['stand', 'point'], model: 'folk_agnes', say: ['We have always gone to the birds. It is clean, and it is free.', 'Twelve days a widow. I have never slept so well.'] },
  ivar_storr: { name: 'Ivar Storr', job: 'Gets the field', look: 'big man of forty who looks at his hands', k: 'worker', act: ['despair', 'stand'], model: 'folk_hale', say: ['I loved my father. I loved the field.', 'Do not look at me. Look at her.'] },
  dagny_storr: { name: 'Dagny Storr', job: 'Gets Mother', look: 'big woman of thirty-eight, sleeves wet from washing up, looks at her brother\'s hands', k: 'worker', act: ['argue', 'stand'], model: 'folk_nell', say: ['Father always finished his plate.', 'Ivar gets the field. I get Mother.'] },
  gerda_lamm: { name: 'Gerda Lamm', job: 'Has a son in there', look: 'woman of sixty with a sack of slates on her knees that she holds like a child', k: 'old', act: ['sit', 'peer2'], model: 'folk_bramble', say: ['He had a voice like a wren. You could hear him three fields off.', 'I put a cloth over them when it rains.'] },
  peter_lamm: { name: 'Peter Lamm', job: 'Silent for thirteen years', look: 'monk of twenty-one, a slate round his neck and chalk behind his ear; what he says is written, and stands in quotation marks', k: 'church', act: ['stand'], model: 'folk_cael', say: ['"Please do not shout. I am out of practice."', '"It is loud out here. I like it."'] },
  alwin_spratt: { name: 'Alwin Spratt', job: 'Has stopped calling', look: 'very small old man with snow in his ears, takes his hand from his mouth only to eat', k: 'old', act: ['wave', 'sit'], model: 'folk_tobin', say: ['Quietly, please. There is more of it up there.', 'It comes when I wave. I ought to have thought of that.'] },
  bo: { name: 'Bo', job: 'A dog', look: 'big old sheepdog, snow on its back in the shape of the last night', k: 'kids', model: 'beast_dog_shepherd', say: ['It looks at your boots, and then at the mountain.', 'It gives you a paw, because that is usually what is wanted.'] },
};

export const HALTS = {
  frozen_ossuary: [{ who: 'ebbe_lund', act: 'read' }, { who: 'lene_ostrow', act: 'sit', when: { not: ['p_sunday'] } }, { who: 'thora_lind', act: 'sit', when: { flag: ['thora_south'] } }, { who: 'otto_brandt', act: 'sweep', when: { done: ['p_door'] } }],      // the step is clear, and he goes on clearing it
  white_waste: [{ who: 'jens_falk', act: 'count' }],
  mountainside: [{ who: 'arne_lank', act: 'sit', when: { done: ['p_rope'] } }],                    // a place is kept beside him for whoever comes up from an earlier land: { who: '...', when: { flag: ['...'] } }
  snowy_summit: [{ who: 'aurelia_quist', act: 'argue' }, { who: 'frieda_stahl', act: 'argue' }],
  everfrost_palace: [{ who: 'lorenz_pohl', act: 'sit' }],
  storm_crags: [{ who: 'ragna_storr', act: 'stand' }, { who: 'ivar_storr', act: 'despair' }, { who: 'dagny_storr', act: 'argue' }],
  wind_monastery: [{ who: 'gerda_lamm', act: 'sit', when: { not: ['p_slates'] } }],
  silent_pass: [{ who: 'alwin_spratt', act: 'wave', when: { done: ['p_dog'] } }, { who: 'bo', when: { done: ['p_dog'] } }],
};

export const QUESTS = [
  // ============================================================================================================ Bellmourn
  // A wife wants to know what her husband does with his dinner, because he died on his rope this winter and nobody has told him.  Leaves: one straightens somebody's collar.  A love story in dumplings.
  // True: he has known it all along, and was going to tell her on a Sunday. What he lacks is somebody to take the rope.  Believed: he has not noticed.
  { id: 'p_matthis', name: 'It Is Always Dumplings', by: 'berta_kolb', at: 'bellmourn',
    offer: ['Number Seven, by the pillar. That is my husband. He died this winter.', 'He was on the rope at the time, and he did not stop.', 'We have not mentioned it. He takes things hard.', 'But I should like him home. Would you see what he does with his dinner?'],
    yes: 'I will look at his dinner', no: 'That is for you to tell him',
    steps: [
      { do: 'find', what: 't_clay_jar', n: 3, as: 'open', where: 'side', label: 'Look under his bench: {n} of {of} bowls', lines: ['Dumplings, from today. He has folded the cloth.', 'Dumplings, from last week. One of them has a finger in it. His.', 'The first bowl. Scratched into the lid: do not tell Berta.'] },
      { do: 'listen', who: ['berta_kolb', 'matthis_kolb'], label: 'Be there when the shift changes', on: [['it', 'The ropes change hands. For one breath nothing rings.']], lines: [['berta_kolb', 'Matthis. It is about your health.'], ['matthis_kolb', 'I know, Berta. I meant to tell you on Sunday.'], ['berta_kolb', 'Since when?'], ['matthis_kolb', 'Since it happened. You had just washed the shirts.']] },
      { do: 'stay', who: 'matthis_kolb', sec: 12, label: 'Take his rope, so that he can sit', lines: [['it', 'You take Number Seven. It pulls. It has not been let go for months.'], ['berta_kolb', 'They are still warm. They always were. Mind the finger.']] } ],
    end: ['He wants to finish the week. He never could leave a thing half done.', 'On Sunday I fetch him. I have aired the good sheet.'], home: true,
    pay: { gold: .6, xp: .6, thing: { name: 'Do Not Tell Berta', slot: 'offhand', text: 'The lid of a dinner bowl. He scratched it in the first week, and then had nobody to give it to.' } },
    hour: 'Dinner time. I have it free now.', after: ['Number Seven is free. They have asked me whether I can pull.'], book: 'Matthis Kolb finished his week and went home. Number Seven is Berta now. She brings her own dinner.' },

  // Two people who lead the two shifts have been married for twenty-three years, one breath at a time, and want an hour in one piece.  Leaves: one looks up from the table at whoever is there.  A love story by the clock, and a hole in the ringing where she ought to stand.
  // True: they have learnt to need no more than a breath; their hands go on pulling when there is no rope, and what matters is said when he goes.  Believed: what they lacked was time.
  { id: 'p_change', name: 'The Change of the Ringers', by: 'jorun_aske', at: 'bellmourn', need: { lvl: 47 },
    offer: ['I have days and he has nights. I hand him the rope.', 'That is the marriage. One breath, morning and evening.', 'In twenty-three years it comes to seven hours. I have worked it out.', 'I want one hour, in one piece. Would you stand at my rope?'],
    yes: 'Sit down, both of you', no: 'I would lose count',
    steps: [
      { do: 'hold', what: 'v_bellm_rope', where: 'side', sec: 26, quiet: true, label: 'Stand at Jorun\'s rope while they try it', lines: ['It is her rope. It is worn in two places, for small hands.', 'Four of them pull. There is a hole where the fifth should be.', 'Something at the gate leans into the hole.'] },
      { do: 'choose', title: 'The fifth rope hangs still', lines: [], opts: [
        { name: 'Pull it yourself', line: 'You will be late every time, and they will both hear it.', usual: true, steps: [
          { do: 'listen', who: ['piet_aske', 'jorun_aske'], label: 'See how they are getting on', lines: [['it', 'They have a table, a candle and two bowls. Nobody is holding anything.'], ['piet_aske', 'You have gone grey.'], ['jorun_aske', 'You only ever see me from the left.'], ['it', 'Both of them have begun to pull. There is no rope.'], ['piet_aske', 'Somebody is late on the fifth.'], ['jorun_aske', 'Do not get up.']] } ] },
        { name: 'Shout for Jorun', line: 'The gate will stay shut. They have only just sat down.', say: [['it', 'She is there before the shout is. She has her spoon in her hand.']], end: ['He had breathed in. He was going to say something.', 'You did right. Now get out of my sight.'],
          book: 'Jorun Aske is back at her rope. Piet has not said what it was that he had breathed in for.' } ] } ],
    end: ['He got up. He had wanted to say it sitting down.', 'At the rope it took one breath. Eat something, he said.'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'The Eighth Hour', slot: 'gloves', text: 'Rope gloves, one of his and one of hers. They fit best when somebody is letting go.' } },
    hour: 'At the change. Put us in one square, and do not knock.', after: ['He has asked for an hour next winter. I said we would see.'], book: 'Jorun and Piet Aske have used half an hour. They are saving the rest.' },

  // A man who got out of Phobos listens day and night for one name, and dares not ask how far they are; the page with his street has been eaten.  Leaves: one's own name, for a moment, sounds odd.  A ghost story about a living man.
  // True: it is his own. Another man answered to it.  Believed: he is waiting for a wife, or a daughter.
  { id: 'p_own', name: 'He Listens for One Name', by: 'leonard_hobday', at: 'bellmourn', need: { lvl: 47 }, flag: 'hobday_own',
    offer: ['Go on talking, it does not disturb me. I only listen for one name.', 'Eleven years. I have not sat down. I might miss it.', 'If it comes, they must not ring. You will tell her that? They must not!', 'Would you ask the reader how far she is with Candle Street?'],
    yes: 'I will ask the reader', no: 'Ask her yourself',
    steps: [
      { do: 'meet', who: 'cecily_orrell', label: 'Ask the reader about Candle Street', lines: ['Candle Street is page nine hundred. Somebody has torn it out.', 'The dead come down at night. Not all of them care to be read.', 'I cannot read out a hole. Would you get me the pieces?'] },
      { do: 'take', at: 'frozen_ossuary', what: 'a piece of page nine hundred', n: 3, of: ['snow_blind', 'rime_bones'], rate: .6, label: 'Pieces of page nine hundred: {n} of {of}', then: [['it', 'The last piece was in a stomach. It had got quite far.']] },
      { do: 'letter', from: 'The list of Phobos, page nine hundred', hand: 'official', label: 'Put the page together', text: 'Candle Street. Number 29, the widow Lanyon. Number 30, shut up, nobody in. Number 31, Berrin Amery and wife. Number 33, over the chandler, Leonard Hobday, clerk of works. Came to the last cart with a seat in his name. Called for at the gate by the watch. Got down when he was called. Not seen since.', then: [['hero', 'That is his own name.']] } ],
    end: ['They called for Hobday. I was on the cart. I could not get up.', 'The man next to me said: that is me. And he got down.', 'He lies there under my name. It will be the wrong bell.', 'And I never asked him his.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Seat on the Last Cart', slot: 'legs', text: 'It was still warm. They drove off with it empty, so as not to have to talk about it.' } },
    hour: 'Whenever you like. It is his time. I only look after it.', after: ['Page eight hundred and ninety-nine. She reads fast today.'], book: 'Leonard Hobday is on the list of the dead, and stands under the bells to stop them.' },

  // The dead man who got down in his place lies somewhere in the ice, awake, and could be asked what he is called; the watch that took him is still calling.  Leaves: a cold hand on the back of the neck, and then a kind of awe.  A search with an empty drawer at the end of it.
  // True: he has kept it up so well that there is nothing left of him but the other one.  Believed: one only has to ask.
  { id: 'p_lining', name: 'The Man Who Got Down', by: 'leonard_hobday', at: 'bellmourn', need: { done: ['p_own'] },
    offer: ['This is his coat. He took mine, so that they would take him.', 'Whoever was stopped at the gate went up to the ice, with a ticket.', 'He will be awake. They all are. Would you ask him what his name is?'],
    yes: 'I will ask him', no: 'Let him rest',
    steps: [
      { do: 'follow', at: 'frozen_ossuary', label: 'Follow the tickets to Candle Street', signs: [['v_oss_tags', 'Tickets, sorted by street. Candle Street is further in.'], ['t_sarcophagus', 'Berrin Amery and wife. One drawer. It was cheaper.'], ['v_oss_openbox', 'Leonard Hobday. The drawer is open. Somebody has called him out.']] },
      { do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'rime_bones', name: 'The Watch, Still Calling', title: 'Eleven years at one name', size: 1.4, trait: 'choir', with: 'rime_bones:3', label: 'Silence the watch at the gate', rise: 'Hobday! Leonard Hobday! Get down from the cart!', fall: 'Next name.' },
      { do: 'meet', who: 'other_hobday', at: 'frozen_ossuary', where: 'side', label: 'Ask him what his name is', lines: ['Is it me again? Hobday. Leonard Hobday. I am getting down.', ['hero', 'He got away. He is alive.'], 'Then I can stop. I am not him. I only kept his name safe.', ['hero', 'What is your own name?'], 'Give me a moment. I was always so careful not to think of it.'], then: [['it', 'He thinks for a long time. Then he shakes his head.']] } ],
    end: [['hero', 'He says Hobday. He has nothing else.'], 'Still?', 'Then he is better at it than I am.'], home: true,
    pay: { gold: 1.5, xp: 2, thing: { name: 'Short in the Sleeves', slot: 'chest', text: 'He wore it for another man, and never once pushed up the cuffs. It might have given him away.' } },
    who: 'other_hobday', hour: 'Any time you like. I am awake.', after: ['They are at Candle Street. I am going to stand a little nearer.'], book: 'There is a Leonard Hobday in the ice and a Leonard Hobday in the square. They would have got on.' },

  // Page nine hundred has come, and a man has his arms round the bell: it is the wrong name, and there is not a right one.  Leaves: one holds one's own breath, and notices it. The best scene of the book.  A burial.
  // True: Bellmourn has always had a stroke that belongs to nobody, and has been ashamed of it.  Believed: without a name there is no bell, and without a bell no sleep. Whether he sleeps nobody says; ring Hobday for him, and he does, as Hobday.
  { id: 'p_breath', name: 'No Bell for Him', by: 'ingrith_hallow', at: 'bellmourn', need: { done: ['p_lining'] },
    offer: ['Page nine hundred, and a man has his arms round my bell.', 'He says it is the wrong name. He says there is not a right one.', 'One name, one stroke. I have nothing else to ring.', 'You have spoken to the other fellow. What am I to do?'],
    yes: 'Let me talk to Hobday', no: 'Read the next page',
    steps: [
      { do: 'meet', who: 'leonard_hobday', label: 'Talk to the man round the bell', lines: ['If they ring Hobday he will think: good, it still holds.', 'He will lie there and go on being me.', 'He can keep mine, if it helps. I have hardly used it.'] },
      { do: 'choose', title: 'What do they ring for him?', lines: ['The ropes change in a moment. Make up your mind.'], opts: [
        { name: 'Give him the silence', line: 'When the ropes change, it is quiet. That quiet can be his.', usual: true, flag: 'hobday_breath', steps: [
          { do: 'stay', who: 'leonard_hobday', sec: 16, label: 'Stand with them when the ropes change', lines: [['ingrith_hallow', 'Page nine hundred. One man. No name.'], ['it', 'The ropes change hands. Nothing rings.'], ['leonard_hobday', 'That is you.'], ['it', 'For once nobody looks at his shoes.'], ['ingrith_hallow', 'Next.']] } ] },
        { name: 'Ring Hobday for him', line: 'He can sleep. The living one will have to be somebody else.', flag: 'hobday_rung', say: [['leonard_hobday', 'Ring it properly, then. He was very good.']], end: ['One clear stroke. Signe says that he has shut his eyes.', 'And this one? What do I write down for him?'], who: 'leonard_hobday', hour: 'Nights. I have nobody to be, nights.', book: 'Leonard Hobday sleeps under another man\'s name. The other man answers to Candle Street.', pay: { gold: 3.5, xp: 3, thing: { name: 'Thirty-Three, Candle Street', slot: 'amulet', text: 'A house number, on a ribbon. He needed something to answer to.' } } } ] } ],
    end: ['I was always ashamed of that gap.', 'It comes round every few minutes. We ring for nobody else so often.'], home: true,
    pay: { gold: 3, xp: 3, thing: { name: 'The Breath Between', slot: 'amulet', text: 'There is nothing in it. They hung it on a ribbon so that it should not get lost.' } },
    hour: 'When the page turns. I have a hand free then.', after: ['Page nine hundred and twelve. We are in the next street now.'], book: 'The breath between two shifts belongs to a man nobody can name. In Bellmourn they look up for it now.' },

  // The best-looking ringer in town has brought firewood for a year to the beauty who mends coats, and wants her asked to supper.  Leaves: a grin, and later something softer.  A comedy of errors in which only one person makes one.
  // True: he sat there until morning with the woman he is in love with, and called her grandmother. The firewood is coffins.  Believed: there are two of them. (The hero sees them the wrong way round. Nobody says why, and she says only that it is restful.)
  { id: 'p_suitor', name: 'No Conversation', by: 'valentin_reck', at: 'bellmourn',
    offer: ['Do not turn round. At the coats. Have you ever seen such hair?', ['hero', 'It is very white.'], 'You want to have your eyes looked at.', 'A year I have brought her firewood. She says: over there.', 'Fetch her this week\'s, and ask her to supper! I go to pieces.'],
    yes: 'I will fetch it, and ask', no: 'You have legs',
    steps: [
      { do: 'find', at: 'frozen_ossuary', where: 'side', what: 'h_firewood', n: 3, as: 'take', wakes: 'rime_bones:2', label: 'Firewood for her: {n} of {of}', lines: ['Birch. It was a chair once.', 'Ash. Somebody is still sitting on it.', 'A coffin lid. The owner would like it back.'] },
      { do: 'meet', who: 'folk_lisandra', at: 'bellmourn', label: 'Ask her to supper for him', lines: ['There are coffin nails in this. He will say that it is pine.', 'After dark, then. He is to bring a chair, and not to expect much.', ['hero', 'He thinks you are twenty.'], 'By day they all see a girl. You see me. I find that restful.'] },
      { do: 'listen', who: ['valentin_reck', 'folk_lisandra'], at: 'bellmourn', label: 'Look in after dark', lines: [['valentin_reck', 'Good evening, grandmother. Is she in?'], ['folk_lisandra', 'She is out. Sit down. Can you peel?'], ['valentin_reck', 'I have never told this to anybody.'], ['folk_lisandra', 'Thinner.']] } ],
    end: ['She never came. I sat with the grandmother until it got light.', 'I have not talked like that in my life.', 'The young one is very pretty. But she has no conversation.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'For a Girl Who Laughs', slot: 'ring', text: 'Brass, and much too big. The grandmother told him to keep it for somebody who laughs.' } },
    hour: 'After supper. When I have been to see the grandmother.', after: ['The girl was short with me again. Her grandmother says: give it up.'], book: 'Valentin Reck has given up the girl at the coats. He takes her grandmother firewood, and stays.' },

  // The night shift has four coats between ten; there is a wall full of them in a barracks, whose owners said that they would only be a moment.  Leaves: one looks at one's own seams.  A tale about mending.
  // True: she wants to see how they were mended, by whom, and in what temper; and one of the stitches is hers.  Believed: it is about being warm.
  { id: 'p_hook', name: 'Left on a Hook', by: 'folk_lisandra', at: 'bellmourn', need: { done: ['p_suitor'] },
    offer: ['The night shift has four coats between ten. They take turns being cold.', 'There is a barracks down in the Vale with a whole wall of them.', 'On hooks. The owners said that they would only be a moment.', 'Would you bring me three? And see how they were mended. I like to know.'],
    yes: 'I will fetch them', no: 'They may come back for them',
    steps: [
      { do: 'slay', foe: 'shroud_warden', at: 'abandoned_barracks', where: 'side', name: 'The Cloakroom Sentry', size: 1.4, trait: 'tether', rise: 'No name, no coat! They nailed me to these hooks, and nobody TIPS!', fall: 'Mind the lining.', label: 'Get past whoever minds the coats' },
      { do: 'follow', at: 'abandoned_barracks', label: 'Take down three good coats: {n} of {of}', signs: [['v_barr_wall_coats', 'A sergeant\'s. Both elbows done by somebody who was cross with him.'], ['v_barr_bunks', 'A recruit\'s, let out twice. There is still an inch in the hem.'], ['v_barr_racks', 'A captain\'s. Shot through the chest, and mended. The thread is very good.']] } ],
    end: [['hero', 'Somebody mended this after he was shot.'], 'I did. He walked in with the hole, and asked if it was worth it.', 'I said: the coat, yes.', 'The one on my door I never finish. On Fridays I unpick it.'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'Looked After', slot: 'chest', text: 'Somebody has mended the hole where it went in. She used the good thread.' } },
    who: 'corvin_sloane', hour: 'Nights. I have a coat now, every night.', after: ['That is your own stitching. I can tell. You pull too hard.'], book: 'Three ringers have coats. The fourth, on the seamstress\'s door, is still not finished.' },

  // She writes to a cousin every week, always ends the same way, and asks what other people put.  Leaves: one would like to have such a cousin, and then is not sure.  A tale of three last lines, one of them fought for.
  // True: everybody puts the same thing, in other words.  Believed: she is short of a phrase. (Of the cousin no more is said than this. It waits for l_coat: whoever has heard of the long engagement may think what they like about the size of the room, and nobody helps them. He does not ask for it, and he does not say that he knows her: he only mentions the cold.)
  { id: 'p_cousin', name: 'Keep Warm', by: 'folk_lisandra', at: 'bellmourn', need: { done: ['p_hook'], after: ['l_coat'] },
    offer: ['I write to a cousin, once a week. He answers at length.', 'I always end the same way. This week I could not think how.', 'Up in the ice they still have their letters in their hands.', 'What do other people put, at the bottom? Read me three.'],
    yes: 'I will read you three', no: 'Put: yours truly',
    steps: [
      { do: 'find', what: 'l_scroll', n: 2, at: 'frozen_ossuary', as: 'read', wakes: 'rime_bones:2', label: 'How others end a letter: {n} of {of}', lines: ['"More tomorrow." It is dated the last day.', '"Do not wait up." He was licking the envelope. He still is.'] },
      { do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'frost_lich', name: 'He Answers by Return', title: 'Has not finished writing', size: 1.2, trait: 'debt', label: 'Read how the third one ends', rise: 'Wait! I have not put how it ends!', fall: 'The key is under the stone. There. Send that.' },
      { do: 'wait', places: 1, label: 'Wait for the cousin to answer' } ],
    end: ['I put what I always put. Keep warm.', 'Here he is. Fourteen pages. He does go on.', 'And under his name, quite small: it is cold. I came without a coat.', 'Hand me the thread.'], home: true,
    pay: { gold: 1.5, xp: 2, thing: { name: 'All Darning', slot: 'gloves', text: 'Grey wool, darned so often that there is hardly any glove left. She says that it holds better than the wool did.' } },
    who: 'signe_frost', hour: 'Post days. I take hers down first. It is the heaviest.', after: ['Fourteen pages, and not a word about whether he eats.'], book: 'The seamstress in Bellmourn still ends her letters the same way. The answers have got a line longer.' },

  // A man who shouts all day has saved six winters for a silver ear horn, because his wife is stone deaf.  Leaves: warm ears.  A comedy of a good marriage.
  // True: she hears perfectly, sells the plugs and does not wear them, and knows that he will stop if he finds out.  Believed: she misses what he says to her.
  { id: 'p_horn', name: 'Say That Again', by: 'anders_berg', at: 'bellmourn',
    offer: ['SPEAK UP! No, never mind, I do the talking.', 'My wife is stone deaf. You have seen her. The felt shop.', 'Six winters of roofs I have saved. A silver ear horn, from the south!', 'It was on the goods train. So were the robbers. WOULD YOU?'],
    yes: 'I will find your parcel', no: 'Shout a little louder',
    steps: [
      { do: 'kill', n: 8, at: ['coldharbour', 'iron_express'], label: 'Ask the raiders for a parcel: {n} of {of}' },
      { do: 'slay', at: ['coldharbour', 'iron_express'], where: 'way', foe: 'rail_raider', name: 'The Man Who Hears Everything', title: 'Has your parcel in his ear', size: 1.3, trait: 'choir', with: 'rail_raider:3', label: 'Get the horn out of his ear', rise: 'NOT SO LOUD! I can hear your boots! I can hear your TEETH!', fall: 'Oh. It has gone nice and quiet.' },
      { do: 'meet', who: 'odile_berg', at: 'bellmourn', label: 'Take it to Odile Berg', lines: ['Oh, no. Put it away. Quick, he is coming down the ladder.', 'I hear perfectly well. I sell the plugs. I do not wear them.', 'All day he shouts nice things at my back. If he knows, he stops.'] },
      { do: 'listen', who: ['anders_berg', 'odile_berg'], at: 'bellmourn', label: 'Watch her try it', lines: [['anders_berg', 'I SAID: A BACKSIDE LIKE TWO LOAVES.'], ['odile_berg', 'It is no use, Anders. Like two what?'], ['anders_berg', 'LOAVES! TWO! WARM ONES!'], ['odile_berg', 'Nearly.']] } ],
    end: ['A swindle, that horn. I have to say everything three times.', 'I do not mind. It is true all three times.'], home: true,
    pay: { gold: 1, xp: 1, thing: { name: 'A Horn, Blown Through', slot: 'offhand', text: 'There is nothing wrong with it. She has stuffed it with the best felt in the shop. Some of it is still the raider\'s ear.' } },
    hour: 'After it has snowed. Before it slides again.', after: ['A VOICE LIKE A SLEDGE, I SAID! No. That came out wrong.'], book: 'Odile Berg says that the horn is no use at all. He has to say everything three times.' },

  // Somebody pushes corrections to the list of the dead under the barred gate, from the wrong side, and leaves one out because it is only his own.  Leaves: one spells one's own name, slowly.  A very small ghost story with a decision in it.
  // True: he is dead himself, and will be gone as soon as he is spelt right; and then nobody looks over the other four thousand pages.  Believed: a pedant with too much time.
  { id: 'p_spelling', name: 'Seventeen Corrections', by: { thing: 'l_scroll', where: 'gate', line: 'A sheet of paper, pushed under the barred gate. From the other side.' }, at: 'bellmourn', need: { lvl: 47 },
    offer: ['"Seventeen names on your list are spelt wrong. Sorrel has two r."', '"Nobody can sleep when another man\'s name is rung for him."', '"There is an eighteenth. I leave it out. It is only mine."'],
    yes: 'Take it to the reader', no: 'Push it back under',
    steps: [
      { do: 'give', who: 'cecily_orrell', what: 'seventeen corrections', label: 'Give the sheet to the reader', lines: ['Two r! Oh, no. That was my second winter.', 'This is a clerk from Phobos. A dead one. He must come at night.'] },
      { do: 'meet', who: 'aldous_pewsey', where: 'gate', label: 'Wait at the gate for the next sheet', lines: ['Good evening. I had hoped not to be seen. Is it the r?', ['hero', 'What is the eighteenth?'], 'Pewsey. There is an e before the y. You read me without it.', 'Read it right, and I can lie down. It is of no importance.'] },
      { do: 'choose', title: 'The eighteenth correction', lines: [['aldous_pewsey', 'There are four thousand pages. I had meant to look them all over.']], opts: [
        { name: 'Have him read with the e', line: 'He will lie down. Whoever else is wrong stays wrong.', usual: true, sign: 'candle', flag: 'clerk_spelled', steps: [
          { do: 'stay', who: 'aldous_pewsey', where: 'gate', sec: 12, label: 'Stand with him while it is read', lines: [['it', 'She reads it slowly. She has underlined the e.'], 'That is it. That is really very', ['it', 'A hat in the snow, and a pencil, freshly sharpened.']] } ] },
        { name: 'Say nothing about the e', line: 'He gets no sleep. Everybody else will be spelt right.', sign: 'keep', flag: 'clerk_awake', say: [['aldous_pewsey', 'How very kind. Then I shall just look over page nine hundred.']], end: [['cecily_orrell', 'Forty sheets this week. He has such a lovely hand.'], ['cecily_orrell', 'He has left himself out on every one of them.']], pay: { gold: 1, xp: 2, thing: { name: 'A Very Sharp Pencil', slot: 'weapon', text: 'He has others. He would not hear of your going up there with a blunt one.' } }, book: 'All of Phobos is spelt right but for one clerk. He still comes to the gate at night, and says that he is not tired.' } ] } ],
    end: [['cecily_orrell', 'I have his pencil now. I am almost afraid of it.'], ['cecily_orrell', 'On the back of the sheet he had put: and page 214, when convenient.']],
    pay: { gold: 1, xp: 1.5, thing: { name: 'The Eighteenth Correction', slot: 'amulet', text: 'A single letter, cut out of a page with great care. It is an e.' } },
    who: 'cecily_orrell', hour: 'While the ink dries. Up here that takes half the night.', after: [['cecily_orrell', 'With two r. I say them under my breath first, now.']], book: 'Seventeen people in Phobos have turned over. The eighteenth was the clerk.' },

  // The reader once had breakfast on the list, two pages stuck together, and the people on them have got up.  Leaves: one laughs with one's hand over one's mouth.  A farce with twenty-two dead in it.
  // True: the Bell-Warden has done the same, with cherry.  Believed: Cecily is the only one who ever made a mistake here.
  { id: 'p_jam', name: 'Page 214', by: 'cecily_orrell', at: 'bellmourn', need: { done: ['p_spelling'] },
    offer: ['It was plum jam. I was having breakfast on the list. I know.', 'Two pages stuck together. I read straight on.', 'Twenty-two people. They heard us go past.', 'They have got up. One carries his own leg. Keep them off me?'],
    yes: 'Read. I will hold them', no: 'Tell the Warden first',
    steps: [
      { do: 'hold', who: 'cecily_orrell', sec: 50, of: ['rime_bones', 'snow_blind'], at: 'frozen_ossuary', where: 'far', label: 'Keep them off her while she reads', lines: ['I shall be quick. Each one lies down when he is called.', 'Fourteen! Mr Harker, I have DONE you, do lie down!', 'That is twenty-two, and the leg. No. There is one under the jam.'] },
      { do: 'slay', foe: 'snow_blind', name: 'Whoever Is under the Jam', at: 'frozen_ossuary', where: 'far', trait: 'runs', rise: 'You had your thumb on me quite long enough. I am off!', fall: 'It was plum, then.', label: 'See to the one she could not read' } ],
    end: ['I have told Ingrith. She threw the inkwell at me.', 'Then she went quite white, and asked: which jam?', 'Hers was cherry.'], home: true,
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Page Two Hundred and Fourteen', slot: 'offhand', text: 'It comes open with a small sound. Twenty-two people have asked her to eat somewhere else.' } },
    who: 'ingrith_hallow', hour: 'Breakfast. Standing up. Nowhere near the book.', after: ['I take my bread out to the goats now. It is safer.'], book: 'Twenty-two people in Phobos were called a little late. Nobody in Bellmourn will say which page the cherry is on.' },

  // A ringer once slept on his feet for a quarter of an hour, and nothing happened; he wants somebody to find that something did.  Leaves: one is asked what one would want to know oneself.  A detective story whose client should not have hired anybody.
  // True: every door in the street stood open that night, and one person went out: his father.  Believed: nothing happened, and so all of it is for nothing.
  { id: 'p_quarter', name: 'Nothing Happened', by: 'corvin_sloane', at: 'bellmourn', need: { done: ['p_change'], lvl: 49 },
    offer: ['Tie that tighter. I must not be able to let go.', 'I did, once. I slept on my feet, for a quarter of an hour.', 'It was quite still. And nothing happened. I have kept that to myself.', 'Something MUST have happened. If not, what am I ringing for? Go and look!'],
    yes: 'I will look', no: 'Then be glad',
    steps: [
      { do: 'follow', label: 'Find out what happened: {n} of {of}', signs: [['h_gate_post', 'The bar on the gate is new. The old one had been lifted off, gently.'], ['v_ink_desk', 'A diary on the sill: this morning every door in the street stood open.'], ['h_notice_board', 'The inn\'s book, that night: nobody came in. It is underlined.'], ['t_gravestone', 'Bruno Sloane, sixty. Went out that night in his nightshirt, and froze.']] },
      { do: 'choose', title: 'What did the quarter of an hour do?', lines: [], opts: [
        { name: 'Only the doors', line: 'It was not for nothing. He will not know what it cost.', usual: true },
        { name: 'Nothing happened', line: 'He can untie himself. He will think that it was all for nothing.', say: ['Nothing. I thought so.'], end: ['Then I shall go to bed, if it is all the same.'], hour: 'Do not count on me. I sleep now.', book: 'Corvin Sloane has put down the rope and sleeps like a stone. There is one hand fewer on the night shift.' },
        { name: 'Show him the stone', line: 'He will know what it is for. It was his father.', say: ['He never could find his boots. We thought it was his age.'], end: ['Tie it again. Round both hands.'], hour: 'Nights, from one end to the other.', book: 'Corvin Sloane rings double shifts, tied by both hands. He has not said why, and they have stopped asking.', pay: { gold: 1.5, xp: 1.5, thing: { name: 'Both Hands', slot: 'gloves', text: 'Two loops and one knot between them. He asked for somebody else to tie it.' } } } ] } ],
    end: ['Every one of them. And nobody came in.', 'Did anybody go out?'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'A Second Knot', slot: 'gloves', text: 'Rope, cut to the length of one wrist. It has been untied in its sleep, once.' } },
    hour: 'Nights. Two knots, and somebody to kick me.', after: ['That winter was a mild one. I always said so.'], book: 'Corvin Sloane has asked for a second knot. He has begun to ask people who was up that night.' },

  // A man who writes one line for each of the dead has to write one for the hangman of the King's Mile, and his mother and one of his widows are both here.  Leaves: one turns the sentence over and over.  A trial by obituary, with the accused in three hoods.
  // True: he was gentle, and it made no difference.  Believed: one of the two women must be wrong about him.
  { id: 'p_hangman', name: 'A Line for the Hangman', by: 'wystan_ironhand', at: 'bellmourn', need: { lvl: 49 },
    offer: ['A name, a stroke, and one line. I do the lines.', 'My father gave me an axe. I use it on long words.', 'This is the hangman of the King\'s Mile. Twenty-seven years in office.', 'His mother is here. So is one of his widows. What do I write?'],
    yes: 'Let me hear them both', no: 'Write that it snowed',
    steps: [
      { do: 'listen', who: ['alma_frome', 'eugenia_voss'], label: 'Hear what the two of them say', lines: [['alma_frome', 'He was always cold, as a boy. I knitted him a hood.'], ['eugenia_voss', 'He asked my husband whether the knot was comfortable.'], ['alma_frome', 'He would. He had such nice manners.'], ['eugenia_voss', 'He was wearing the hood.']] },
      { do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'rime_bones', name: 'The Hangman of the King\'s Mile', title: 'In three hoods, all of them knitted', size: 1.6, trait: 'shell', label: 'Hear what the man himself has to say', rise: 'Hold still. Is it comfortable? Do say, if it is not!', fall: 'That was the last hood. Now I am cold again.' },
      { do: 'choose', at: 'bellmourn', title: 'What is read over the hangman?', lines: [['it', 'He is back on his shelf, and he is listening.']], opts: [
        { name: 'His name. Nothing else', line: 'Nobody is hurt by it. Nobody is answered.', usual: true, sign: 'hand', say: ['No line. That has never been done.'] },
        { name: 'What he did', line: 'The widow can go home. His mother will be standing there.', sign: 'kill', end: ['His mother thanked me. She does not hear well. She liked my voice.'], book: 'What the hangman of the King\'s Mile did was read out in full. His mother tells everybody how beautifully it was put.', pay: { gold: 1.5, xp: 1.5, thing: { name: 'Is It Comfortable', slot: 'amulet', text: 'A noose, beautifully made. He had lined it with wool.' } } },
        { name: 'That he was always cold', line: 'It is true. The widow will hear it, too.', sign: 'candle', end: ['The widow laughed out loud. Then she gave his mother her shawl.'], book: 'The hangman\'s mother and the hanged man\'s widow share a shawl. Neither of them has said why.' } ] } ],
    end: ['It rang for a long while. It does, when nobody talks over it.', 'Each of them thought that I had left it out for her sake.'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'His Mother\'s Hood', slot: 'helm', text: 'Black wool, double knit, with two eyeholes added later by somebody else.' } },
    hour: 'Late. I am always still looking for a word.', after: ['I have cut it again. There was a word in it.'], book: 'The hangman of the King\'s Mile has a name and no line. People ask Wystan what it was. He says: short.' },

  // A bell founder has secretly cast a small bell for the town's own dead, who never get one, and will do anything for a tongue but ask the man who makes them.  Leaves: one good clear note, and it goes on for some time.  A tale of two craftsmen and a dead woman with more sense than both.
  // True: his wife ordered the tongue before she died, and paid for it, and has been waiting four years for one of them to open his mouth.  Believed: they quarrel about bells.
  { id: 'p_half', name: 'Half a Bell', by: 'benedikt_greel', at: 'bellmourn', need: { lvl: 48 },
    offer: ['Sixty bells for Phobos. When one of us dies, a sledge and a blanket.', 'I have cast a small one for ours. For my wife Else first.', 'It wants a tongue. There is a yard in the Vale where they collect them.', 'Bring me a small one. And Ketil can kiss my clapper!'],
    yes: 'I will get you a tongue', no: 'I would ask Ketil',
    steps: [
      { do: 'take', at: 'bellfounders_yard', what: 'a small tongue', n: 3, of: ['tongue_cutter'], rate: .6, label: 'Small tongues: {n} of {of}', then: [['it', 'None is small enough. One is a real one. It says: put me back.']] },
      { do: 'meet', who: 'ketil_rowe', at: 'bellmourn', label: 'Say a word to Ketil', lines: ['A small one? This drawer. It is paid for.', ['hero', 'Who paid for it?'], 'His wife, before she died. He will never ask me, she said.', 'Give him a year, she said. That is four years ago. The stubborn pig!'] },
      { do: 'stay', who: 'benedikt_greel', at: 'bellmourn', sec: 12, label: 'Stand by when the sixty stop', lines: [['it', 'The sixty stop. A very small bell says one thing.'], ['ketil_rowe', 'That is her.'], 'That is my bell.'] } ],
    end: ['It fits. She had measured mine with her apron string.', 'Four years she waited for me to open my mouth.'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'A Yoke for Two', slot: 'shoulders', text: 'Bell founders carry on the left, tongue wrights on the right. Until last week it had been two yokes.' } },
    hour: 'When one of ours goes. I let the big ones wait for that.', after: ['It has rung twice now. People ask which one that is. I say: ours.'], book: 'Bellmourn has a sixty-first bell, for its own. Nobody has asked who gave permission. It is very small.' },

  // A baker who charges heroes double is loved from afar by the miller, who puts a silver coin in her flour; and since winter there is none.  Leaves: one laughs at a clean collar, and then buys somebody a loaf.  A family quarrel settled in a mill.
  // True: it was her sister, every month, for twenty years, and this winter the sister died of having nothing left.  Believed: it is love. (Bess in the Hollow says it herself, any day: heroes eat free, that was my mother, she died poor.)
  { id: 'p_aunt', name: 'Heroes Pay Double', by: 'hedda_rye', at: 'bellmourn', need: { lvl: 47 }, flag: 'rye_sisters',
    offer: ['Heroes pay double. My sister fed them for nothing. She died poor.', 'Every month there is a silver coin in my flour. It is the miller.', 'Twenty years, and never a word. I put on a clean collar for him.', 'Since winter there is none. Ask that tight arse what I have done!'],
    yes: 'I will ask at the mill', no: 'At double? No',
    steps: [
      { do: 'find', what: 'v_mill_sacks', at: 'drownmill', where: 'side', n: 3, as: 'open', wakes: 'mill_sackman:2', label: 'Sacks for Bellmourn: {n} of {of}', lines: ['For the inn, it says. It is breathing.', 'For the priest. That one has boots on.', 'For Hedda Rye. It is only flour. There is no coin.'] },
      { do: 'slay', at: 'drownmill', where: 'far', foe: 'mill_flathand', name: 'Her Admirer', title: 'He has no idea', size: 1.3, trait: 'fumbles', label: 'Ask her admirer', rise: 'In love? With which one? They all have collars!', fall: 'The coin? Her sister brought it. She walked here. Every month.' } ],
    end: ['Her. I told everybody that she was a fool with money.', 'Twenty years of clean collars. I never once wrote to her.', 'Sit. Eat. Heroes eat free.', { if: 'p_confess', who: 'hero', say: 'I have eaten, thank you.' }, { if: 'p_confess', say: 'So it was you in that box.' }], home: true,
    pay: { gold: 1.5, xp: 1, thing: { name: 'A Coin from the Flour', slot: 'ring', text: 'Silver. She broke a tooth on the first one, and thought it forward of him.' } },
    hour: 'Four in the morning. The ovens like company.', after: ['Caraway or caraway? For you, nothing. Take it before I think.'], book: 'Once a month Bess the baker in the Hollow finds a silver coin in her flour. Nobody has told her that it runs in the family.' },

  // A slow cooper calls across the square at every change of the ringers, never gets to the end of it, and she has bought a hat.  Leaves: one is still laughing at the word "roof" in the evening, and is a little ashamed.  A comedy of one sentence, with a corpse in it.
  // True: he wants to know whether that is her husband on his roof.  Believed, by her and everybody: he is going to ask for her hand. In the end he does not get to ask that either.
  { id: 'p_goats', name: 'Meaning to Ask', by: 'gudrun_tamm', at: 'bellmourn',
    offer: ['At every change he calls across the square. It is always the same.', '"Gudrun, I have been meaning to ask you." And then it tolls again.', 'I am a widow since the winter, near enough. I have bought a hat.', 'Stand beside him, would you, and get me the rest of it?'],
    yes: 'I will get you the rest', no: 'Ask the goats',
    steps: [
      { do: 'stay', who: 'emil_sauer', sec: 12, label: 'Stand beside Emil Sauer at the change', lines: [['it', 'The bells stop.'], 'Gudrun, I have been meaning to ask you', ['it', 'The bells begin again. From here you can hear him finish.'], 'whether that is your husband on my roof.'] },
      { do: 'meet', who: 'gudrun_tamm', label: 'Tell her the rest of it', lines: [['hero', 'Your husband is on his roof.'], 'So that is where the drunken sod got to.', 'It is a nice hat, though.'] },
      { do: 'find', what: 'v_bellm_ladder', where: 'house', as: 'lay', label: 'Get him down off the roof', lines: ['Frozen to the chimney, one fist round a hind leg. The goat is well.'], then: [['it', 'The other goats have had his hat, and the seat of his trousers.']] },
      { do: 'choose', title: 'The fist will not open', lines: [['it', 'He has one end of the goat. The goat wants to go home.']], opts: [
        { name: 'Break the fingers', line: 'The goat goes free. He goes into the ground in one piece, nearly.', usual: true, say: [['it', 'They snap one at a time. The goat does not look round.']] },
        { name: 'Take it off at the wrist', line: 'It is quicker. The goat will have to live with it.', say: ['He never held on to me like that.'], end: ['I wore the hat to bury the rest of him.', 'Emil says that he had been meaning to ask me something else.'],
          book: 'Emil Sauer and Gudrun Tamm are married. One of the goats goes about with a hand on its leg, and will not have it touched.' } ] } ],
    end: ['It took three men and a kettle to get him flat.', 'I wore the hat to bury him. Emil says there was something else.'],
    pay: { gold: .6, xp: .6, thing: { name: 'A Hat Bought Too Early', slot: 'helm', text: 'Blue, with a feather. A goat has had the feather. It has been to one funeral, and is hoping for better.' } },
    hour: 'Milking. He holds the lantern.', after: ['He has mended the ladder. Nobody asked him to.'], book: 'Emil Sauer and Gudrun Tamm are married. It was done in one breath. He said yes before he was asked.' },

  // A guide whom nobody drinks with, because they say that he cut his partner's rope, wants the rope back.  Leaves: silence on a good ledge.  A trial with one exhibit, and a witness who fights.
  // True: it was cut from below, by the other man, to save him; and he would sooner they went on thinking the worst of him than that of a dead man who gave up.  Believed: he does not remember, or says so.
  { id: 'p_rope', name: 'He Would Like It Back', by: 'arne_lank', at: 'bellmourn', need: { lvl: 48 }, flag: 'rope_below',
    offer: ['Rope, by the metre. I should like it back.', ['hero', 'Do people come back?'], 'The rope does, mostly.', 'One never did. A red thread in it, and my partner on it.', 'They say that I cut it. I cannot remember. Go and look.'],
    yes: 'I will bring you the rope', no: 'Some things stay lost',
    steps: [
      { do: 'follow', at: ['mountainside', 'frozen_ossuary'], label: 'Follow the two climbers', signs: [['p_cairn', 'Two cups, set upside down. They had stopped for tea.'], ['v_oss_stay', 'An iron in the rock. The knot on it has held for eight years.'], ['v_oss_rope', 'Nine metres of rope. A red thread. The end is a clean cut.']] },
      { do: 'slay', at: ['mountainside', 'frozen_ossuary'], where: 'side', foe: 'snow_blind', name: 'The Man at the Bottom', title: 'Eight years down there', size: 1.3, trait: 'hides', label: 'Ask the man at the bottom', rise: 'Do not pull! He will come down after me!', fall: 'He got up there? Good. Then it was long enough.', then: [['it', 'He has a knife in his hand. The red thread is still on the blade.']] } ],
    end: [['hero', 'He cut it himself. From below.'], 'From below.', 'Eight years I could have been angry with him.', 'Do not tell them. They are used to me.'], home: true,
    pay: { gold: 1, xp: 1.5, thing: { name: 'Nine Metres, Red Thread', slot: 'legs', text: 'A climbing harness, cut through above the buckle. He had tested the other man\'s knot first.' } },
    hour: 'First light. You can see then what you are holding on to.', after: ['Rope, by the metre. Keep it, if you like.'], book: 'Arne Lank no longer asks for his rope back. In Bellmourn they still say that he cut it. He lets them.' },

  // An innkeeper lets a cellar without bells by the hour, and for a week now it has been taken and nobody comes out.  Leaves: ringing ears.  A horror story about good intentions.
  // True: people went down there to say something, and did not; what they left unsaid has filled the room. The guest had come to practise a confession.  Believed: he is ill, or dead. (Waits for the lair: see the top.)
  { id: 'p_quiet', name: 'The Quiet Room', by: 'rosamund_orpen', at: 'bellmourn', need: { lvl: 50 }, flag: 'quiet_room_open',
    offer: ['I let a cellar, seven doors down. No bells. A silver an hour.', 'People go there to say things. They come up and have not said them.', 'It has been taken for a week. The silver lies there. Nobody comes out.', 'I knocked. It did not make a sound. Would you go down?'],
    yes: 'I will see who is in there', no: 'Nobody, paying? Keep him',
    steps: [
      { do: 'follow', label: 'Go down behind the seven doors', signs: [['v_lantern', 'The first door. You can still hear the bells, and a cart.'], ['v_lantern', 'The fourth door. You can hear your own boots, and your collar.'], ['v_lantern', 'The seventh door. You say something. It does not arrive.']] },
      { do: 'lair', lair: 'quiet_room', where: 'side', label: 'Clear the quiet room', then: [['it', 'In the corner sits the guest, his silver stacked. He has no jaw left.'], ['it', 'Everything that was never said down here is said at once.'], ['it', '"I never liked your mother." "It was me." "That was not mutton."']] } ],
    end: ['Four farewells, two proposals and a murder. All before supper.', 'The murder was my guest. He had gone down to practise saying it.', 'One of the farewells was mine. My husband is doing the dishes.'], home: true,
    pay: { gold: 2, xp: 2, thing: { name: 'An Hour, Paid in Advance', slot: 'ring', text: 'A silver piece, very cold. Put to the ear, it clears its throat.' } },
    hour: 'Closing time. Nobody tells me anything then.', after: ['The cellar is for potatoes now. They do not want to talk either.'], book: 'Everything has been said in Bellmourn, and most of it taken back. The cellar is full of potatoes.' },

  // A child who can still hear has written down what the town says under its breath when the bells stop, and thinks that somebody ought to answer.  Leaves: tears, the good kind, and then every hair stands up.  A miracle that costs a breath too many.
  // True: all of them say sorry, to their shoes; and while they are being forgiven nobody rings, and the doors know it.  Believed, by them: nobody can hear it.
  { id: 'p_sorry', name: 'What They Say in Between', by: { thing: 'h_notice_board', where: 'way', line: 'On the notice board, very low down, somebody small has been writing.' }, at: 'bellmourn', need: { done: ['p_change'], lvl: 50 },
    offer: ['"When the bells stop. Baker: sorry about the cake. Dog lady: sorry, sorry."', '"Roof man: sorry. Bell-Warden: sorry. They say it to their shoes."', '"Nobody ever answers. That is not polite."'],
    yes: 'Find whoever wrote that', no: 'Wipe it off',
    steps: [
      { do: 'meet', who: 'lotte_quill', label: 'Ask at the candle maker\'s', lines: ['That was me. I can still hear. I spit the drops out.', 'What do you say, when somebody says sorry?', ['hero', 'You say: that is all right.'], 'Lift me up.'] },
      { do: 'stay', who: 'lotte_quill', sec: 15, label: 'Hold her up under the big bell', lines: [['it', 'The bells stop. All round the square they say it, very low.'], 'THAT IS ALL RIGHT!', ['it', 'Sixty ropes, and nobody picks one up. One breath. Two.'], ['it', 'On the third, every door in the square opens by itself, a hand wide.'], ['ingrith_hallow', 'RING!']] },
      { do: 'find', what: 't_arch_door', n: 2, as: 'close', label: 'Shut the doors again: {n} of {of}', lines: ['Mr Berg, in his nightshirt, asleep, on his way out. You turn him round.', 'This one pulls. It shuts in the end. There is hair in the hinge.'] } ],
    end: [['lotte_quill', 'They have stopped whispering it. Now they shout.'], ['lotte_quill', 'I got a cake. It is caraway.']],
    pay: { gold: .8, xp: 1.5, thing: { name: 'That Is All Right', slot: 'offhand', text: 'A copybook. Under the last line somebody with a large hand has written, very small: thank you.' } },
    who: 'theodora_quill', hour: 'When she is asleep. That is never before ten.', after: [['lotte_quill', 'I may do it again on Monday. But they have to keep ringing.']], book: 'Once a week Lotte is lifted up and tells them that it is all right. They bar their doors first now.' },

  // A lady has lived out of her trunks for eleven years because they are leaving on Monday, and wants one of them back that was sold.  Leaves: one hears a small key turn. A terrible one, in good gloves.  A comedy of manners with a scullery in it.
  // True: they locked the maid in when they left, to save the silver, and forgot.  Believed: a snob who cannot admit that she is poor. She is that, too. The luggage man has read the label, and was keeping it until she could be made to pay: the one real scoundrel in the town. (Tilly was a grown woman, and lies in the ice; whoever holds the key may take it to one of the two.)
  { id: 'p_voss', name: 'Until Monday', by: 'eugenia_voss', at: 'bellmourn', need: { lvl: 49 },
    offer: ['Not on the trunk, please. We are leaving on Monday.', 'I have never unpacked. It is not worth it for a few days.', 'That man with the luggage has sold two of them. To ringers!', 'Would you get me back the small one? There was something I meant to do.'],
    yes: 'I will fetch the small one', no: 'Monday is soon enough',
    steps: [
      { do: 'meet', who: 'mordecai_tode', label: 'Ask the man who sells lost luggage', lines: ['Unclaimed! One of them barked for a week. Nobody claimed that, either.', 'The small one? I was saving that. A lady pays more once she is settled.'] },
      { do: 'find', what: 't_chest', as: 'open', label: 'Open the small trunk', lines: ['Fish forks, counted. Under them a key. The label says: scullery, Tilly.'] },
      { do: 'choose', title: 'Fish forks, and a key', lines: [], opts: [
        { name: 'Give her the key', line: 'She will remember what it was that she meant to do.', usual: true, sign: 'hand', flag: 'voss_key' },
        { name: 'Take it up to Tilly', line: 'If she is on the shelves. The lady will never know.', sign: 'candle', flag: 'voss_key_tilly', steps: [
          { do: 'find', at: 'frozen_ossuary', where: 'side', what: 'v_oss_tags', as: 'lay', wakes: 'rime_bones:3', label: 'Find Tilly on the shelves', lines: ['Tilly, scullery, twenty-six. There is not a nail left on her fingers.'], then: [['it', 'On her ticket: found behind a locked door. You lay the key in her hand.']] } ],
          end: ['Only forks? How odd. I was sure that there was something else.', 'It will come to me. On Monday, I dare say.'], book: 'Eugenia Voss is still leaving on Monday. On a shelf in the ice lies a scullery maid with a key in her hand.',
          pay: { gold: 1.5, xp: 1.5, thing: { name: 'From the Inside', slot: 'amulet', text: 'The label off a key. You left her the key itself. In the morning her drawer was locked, and nobody could get in.' } } } ] } ],
    end: ['So that is where it was.', 'We locked the maid in when we went out. Everybody did. The silver.', 'She will have climbed out of the window. A sensible girl.', 'There are bars on the window.'], home: true,
    pay: { gold: 1.5, xp: 1, thing: { name: 'Scullery, Tilly', slot: 'amulet', text: 'A brass key, polished every Saturday. It only turns from the outside.' } },
    hour: 'Mondays. The carriage is always late.', after: ['Monday has been put off. I have something to think about.'], book: 'Eugenia Voss has unpacked. She has asked at the inn that her door should never be locked, on either side.' },

  // A deaf priest gives everybody three prayers, and wants somebody to hear for once what the woman says who comes every Friday and weeps.  Leaves: one laughs at the wrong moment, and looks at the little bottle by the bed.  A comedy in a box, and then a decision about a whole town.
  // True: it is not the bells that make them deaf. She does, so that nobody hears the bell on the mountain and goes up to it.  Believed: it is the noise. (Who is right about her: two readers, two answers.)
  { id: 'p_confess', name: 'Three Prayers', by: 'brother_hush', at: 'bellmourn', need: { lvl: 48 }, flag: 'drops_known',
    offer: ['Would you sit in my box for an hour? I am quite deaf.', 'I have not heard a confession since the second winter.', 'I give everybody three prayers. It seemed about right.', 'But one of them comes every Friday, and weeps. I ought to know.'],
    yes: 'I will sit in the box', no: 'I have enough of my own',
    steps: [
      { do: 'listen', who: ['hedda_rye', 'griselda_stoll'], label: 'Hear confession, one breath at a time', lines: [['hedda_rye', 'I spit in the caraway dough, Father. It is the one pleasure I have.'], ['it', 'A man\'s voice: my wife\'s mother was on the list. I rang twice.'], ['griselda_stoll', 'It was never the bells, Father. It is my ear drops.'], ['griselda_stoll', 'There is another bell, on the mountain. It calls. Five got up and went.'], ['griselda_stoll', 'So I made them all deaf. Nobody has gone since.']] },
      { do: 'choose', title: 'She has made a whole town deaf', lines: ['Well? Is it very bad?'], opts: [
        { name: 'Say that it is the drops', line: 'He will not hear you. They stay deaf, and they stay alive.', usual: true, sign: 'hand', say: [['hero', 'It is the drops.'], 'The drops? Every evening, thank you. They do me a world of good.'] },
        { name: 'Water the drops', line: 'Tonight they can all hear again. The other bell, too.', sign: 'turn', flag: ['drops_known', 'drops_watered'], steps: [
          { do: 'hold', at: ['mountainside', 'frozen_ossuary'], where: 'gate', who: 'griselda_stoll', sec: 45, label: 'Turn back whoever goes up', lines: ['Who has been at my bottles? Stand there. Nobody goes past us!', 'That is Emil! Hit what has him by the sleeve! Not him!', 'Five, the first winter. Tonight it was nobody. Give me that bottle.'] } ],
          end: ['She told me something, and I heard it. Oh dear.', 'I gave her three prayers. I had nothing larger.'], book: 'For one night Bellmourn could hear. Fourteen people were found on the mountain road in their nightshirts, and nobody asks them about it.', pay: { gold: 1.5, xp: 2, thing: { name: 'Mostly Water', slot: 'amulet', text: 'A little brown bottle. She has written on the label: whoever did this, shake well, and drink it.' } } } ] } ],
    end: ['So. Three prayers?'], home: true,
    pay: { gold: .8, xp: .8, thing: { name: 'Both Ears, Every Evening', slot: 'amulet', text: 'A little brown bottle. She writes the labels herself, and presses very hard.' } },
    hour: 'Vespers. I shall not hear anybody coming, but I shall be there.', after: ['She was here again. I gave her four. I had a feeling.'], book: 'The whole town is deaf, and it is not the bells. One person knows, and tells it every Friday to a deaf man.' },

  // A pair of warm boots has come down the mountain by itself with a note in it about soup, and somebody barefoot is still up there.  Leaves: one looks at the boots in one's bag, and wonders how much she has understood.  A homecoming.
  // True: he went up in the first winter to see who was ringing, and thinks that it is still the same afternoon; up there each toll takes a year. He means to go back before dark. She cannot hear him say so, and gives his boots away.  Believed: he is dead. (Whether she knows, nobody says.)
  { id: 'p_boots', name: 'Down for Supper', by: { thing: 'v_barr_boots', where: 'gate', line: 'A pair of boots has come down the mountain by itself. They are still warm.' }, at: 'bellmourn', need: { done: ['p_confess'] }, flag: 'henrik_down',
    offer: ['"Coming down. Boots too heavy. Put the soup on. H."', '"P.S. It is only a bell. I do not see what the fuss is about."'],
    yes: 'Find out whose soup', no: 'Stand them by the wall',
    steps: [
      { do: 'meet', who: 'griselda_stoll', label: 'Ask who is expecting anybody', lines: ['That is Henrik! He went up in the first winter, to see who was ringing.', 'Last year it was his hat. Before that the trousers. I did worry.', 'Up there every stroke is a year. He thinks it is still that afternoon.'] },
      { do: 'lead', at: ['mountainside', 'frozen_ossuary'], where: 'way', who: 'henrik_stoll', to: 'end', label: 'Bring Henrik Stoll down for his supper', lines: { up: 'Have you seen a pair of boots? They went on ahead.', on: ['It is only a bell. It knows your name, that is all.'], fear: 'Careful! I have nothing on my feet!', out: 'That is our chimney. Is my hair straight?' } },
      { do: 'listen', at: 'bellmourn', who: ['henrik_stoll', 'griselda_stoll'], label: 'See him in at the door', lines: [['henrik_stoll', 'I WAS ONLY GONE FOR THE AFTERNOON! Is that soup?'], ['griselda_stoll', 'Leek. Sit down. You have got old.'], ['henrik_stoll', 'I said that I would be back up there by dark.'], ['it', 'She watches his mouth, and nods. She takes her own drops.']] } ],
    end: [['griselda_stoll', 'He goes round and round, looking for his boots.'], ['griselda_stoll', 'You may as well have them. He will not be going out.']],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Too Heavy to Come Home In', slot: 'boots', text: 'They walked down by themselves. He asks for them every evening. She tells him that they are at the cobbler\'s.' } },
    who: 'griselda_stoll', hour: 'Evenings. He talks, and I sit in front of the door.', after: [['griselda_stoll', 'I think he is telling me about the view. He does this with his arm.']], book: 'Henrik Stoll came down for his supper, forty years older and in his socks. His wife has not heard a word of it. She says that he looks well.' },

  // An old woman in a hat with cherries on it waits for the sledge that is to take her south, to her sister.  Leaves: one puts down one's spoon. The hardest choice of the book.  A departure.
  // True: there is no south. When bread is short the old ones have themselves driven to the ice, and everybody has always known it, and nobody has ever said so. Those who sit there do not let go of a sleeve.  Believed, or agreed: she is going on a journey.
  { id: 'p_south', name: 'Going South', by: 'thora_lind', at: 'bellmourn', need: { lvl: 51 },
    offer: ['Is this the sledge? I am going south, to my sister.', 'I have given away the chair, the cat and the good spoon.', ['signe_frost', 'I only go as far as the ice. Somebody takes them on from there.'], ['signe_frost', 'She has paid. My back is bad today. Would you take her?']],
    yes: 'I will see you there', no: 'Wait for the spring',
    steps: [
      { do: 'lead', who: 'thora_lind', at: 'frozen_ossuary', where: 'gate', to: 'end', label: 'Take Thora Lind as far as the ice', lines: { up: 'I have packed for one. Is it far?', on: ['Everybody goes south in the end. Inga went last winter. She never wrote.', 'They are good people. Nobody said a word. They only looked at the loaf.'], fear: 'Shoo! I have PAID!', out: 'Oh. It is smaller than I thought.' }, then: [['it', 'Along the wall sit old people in travelling clothes, a bag on every knee.']] },
      { do: 'choose', at: 'frozen_ossuary', title: 'This is the south', lines: ['There is Inga. She has kept me a place.'], opts: [
        { name: 'Take her home', line: 'One more at table. They will all have to look at the loaf.', usual: true, sign: 'turn', flag: 'thora_home', say: ['Home? But I have said goodbye to everybody.'], steps: [
          { do: 'hold', at: 'frozen_ossuary', where: 'end', who: 'thora_lind', sec: 40, of: ['rime_bones'], label: 'Get her out of their hands', lines: ['Inga, I am only going to fetch something. Let go of my sleeve.', 'They have such grips! Not now! I am going HOME!', 'I shall say that the road was closed.'] } ] },
        { name: 'Sit her down by Inga', line: 'It is what she packed for. There will be enough bread.', sign: 'hand', flag: 'thora_south', say: ['Move up, Inga. You might have written.'], end: [['signe_frost', 'They always wave. I do not look round.']], who: 'signe_frost', hour: 'Not Fridays. On Fridays I drive.', book: 'Thora Lind has gone south. There was a second helping on Sunday. Nobody took it.', pay: { gold: 1.5, xp: 2, thing: { name: 'The Good Spoon', slot: 'ring', text: 'Horn, bent to fit a finger. Hedda could not bring herself to eat with it.' } } } ] } ],
    end: [['signe_frost', 'We told them that the road was closed. Nobody looked at her.'], ['signe_frost', 'Hedda put the spoon back by her plate. She did not say anything.']],
    pay: { gold: 1, xp: 2, thing: { name: 'Packed for One', slot: 'shoulders', text: 'A travelling shawl with a heel of bread sewn in. She had thought that it would be a longer journey.' } },
    hour: 'Wednesdays. I had already said goodbye to all of them.', after: ['The cat will not come back to me. He has made other arrangements.'], book: 'Thora Lind is back from the south. Since then nobody in Bellmourn has asked for the sledge.' },

  // The Bell-Warden's sums do not come out: six weeks' work has taken eleven years, and she asks somebody to tell her that she is old.  Leaves: very cold. One of the terrible ones.  A mystery made of arithmetic.
  // True: as many are brought in every night as are rung to sleep by day; Phobos is not over.  Believed: she counts badly. (She goes on, and chalks up the number less one. That is not a lie for herself.)
  { id: 'p_count', name: 'Six Weeks, at Most', by: 'ingrith_hallow', at: 'bellmourn', need: { lvl: 50 },
    offer: ['Ninety names a day, one stroke each. I have never missed one.', 'There are four thousand on the shelves. That is six weeks.', 'It has been eleven years. I am old, and I count badly.', 'Take my lamp along the shelves. Would you tell me that I am wrong?'],
    yes: 'I will count them', no: 'Perhaps you are tired',
    steps: [
      { do: 'carry', what: 'v_pitlamp', name: 'The Warden\'s lamp', rule: 'lit', at: 'frozen_ossuary', where: 'gate', to: 'end', label: 'Carry the lamp along the shelves', lines: { up: 'It lights thirty toes at a time.', hurt: 'Dark. You can hear how many there are.', out: 'The last shelf is new. Somebody has swept up the shavings.' }, then: [['it', 'In the book, every evening: ninety out. Ninety in.']] } ],
    end: [['hero', 'New ones are brought in every night.'], 'Then they are still dying down there.', 'Eleven years I thought it was my sums. The bastards!', ['it', 'She chalks up the number, less one. They like it to go down.']], home: true,
    pay: { gold: 1.5, xp: 2, thing: { name: 'The Evening Number', slot: 'ring', text: 'A stub of chalk in a silver holder. It has never once been right, and never once gone up.' } },
    hour: 'After dark. When nobody can read the board.', after: ['Less one. Do not say anything.'], book: 'The number on the board in Bellmourn goes down by one every evening. Two people know.' },

  // ============================================================================================================ the Frozen Ossuary, and what is found there
  // There is a drawer in the ice with your name on the ticket, and somebody has kept a record of how often you left it.  Leaves: one feels one's own pulse.  A complaint from an official.
  // True: he has changed your pillow every time, and would only have liked to be shown how it is done.  Believed: he wants you back. (Nobody explains why the hero gets up. The one who asks is dead by then.)
  { id: 'p_ticket', name: 'Discharged', by: { thing: 'v_oss_tags', where: 'way', line: 'A toe ticket, on a nail. It has your size on it.' }, at: 'frozen_ossuary',
    offer: ['"Drawer three hundred and twelve. In. Discharged. In. Discharged. In."', '"Came in two halves. Left in one. I did not ask."', '"This is not an inn."'],
    yes: 'Find whoever wrote that', no: 'Hang it up again',
    steps: [
      { do: 'slay', foe: 'frost_lich', name: 'The Clerk of Drawers', where: 'side', trait: 'tether', rise: 'I cannot leave this desk until it adds up. Lie DOWN!', fall: 'So that is how it is done.', label: 'Speak to the Clerk of Drawers' },
      { do: 'letter', from: 'The Clerk of Drawers, under remarks', hand: 'neat', label: 'Read what he wrote about you', on: [['it', 'In the desk lie a pillow, aired, and his book.']], text: 'Drawer three hundred and twelve. A quiet tenant. Comes in cold, goes out by the front. I have changed the pillow each time. I asked once how it is done, and was told: I just get up. I have tried this every morning for two hundred years. I do not grudge it. I would only have liked to be shown.' } ],
    end: [['it', 'You write it in for him, under remarks. Discharged.']],
    pay: { gold: 1, xp: 1, thing: { name: 'One Pillow, Hardly Used', slot: 'shoulders', text: 'Down, in a clean slip. He changed it every time you left.' } },
    who: 'signe_frost', hour: 'When I have unloaded. There is nobody to sign for them now.', after: [['it', 'The ticket is still on its nail. The ink has faded.']], book: 'The drawers of the ossuary no longer add up. One of them is empty, and so is the chair at the desk.' },

  // A woman of sixty-eight combs the hair of a husband of twenty-four every Sunday, and wants him carried to the only grate in the place, behind the Bride, so that he can catch up.  Leaves: quite still. One of the three best.  A love story in one evening.
  // True: by the fire he will grow old, and then go; she knows it, she has brought no more wood than for that.  Believed: she wants to say goodbye.
  { id: 'p_sunday', name: 'He Used to Be Older', by: 'lene_ostrow', at: 'frozen_ossuary',
    offer: ['Sundays I comb his hair. He went in at twenty-four.', 'He was older than me then. By a year. He was unbearable about it.', 'I am sixty-eight. He will take me for his mother.', 'There is a grate behind the Bride. Carry him there. He must catch up.'],
    yes: 'I will carry him', no: 'He is well where he is',
    steps: [
      { do: 'carry', what: 'v_oss_coffin', name: 'Anton, twenty-four', rule: 'whole', where: 'gate', to: 'end', label: 'Carry Anton to the grate, in one piece', lines: { up: 'He is smiling. Somebody had just said something.', hurt: 'A crack, behind the ear. She will see that.', out: 'By the fire the frost goes out of his hair. The white stays.' } },
      { do: 'stay', who: 'lene_ostrow', where: 'end', sec: 18, label: 'Sit with them', lines: ['Forty. You are going thin on top. I said you would.', 'Fifty. That is when we would have had the garden.', ['it', 'Sixty-eight. For a little while they are the same age.'], 'No more wood. Please. Leave it like that.'] } ],
    end: ['He got past me again, at the end. He looked so pleased.'],
    pay: { gold: 1, xp: 1.5, thing: { name: 'A Comb for Sundays', slot: 'amulet', text: 'Horn. There is dark hair in it, and some white. It is all from one man.' } },
    hour: 'Sundays. I am not doing anything on Sundays now.', after: ['I have let the fire go out. It had done what it was for.'], book: 'Anton Ostrow died of a Sunday, by a fire, at seventy. His wife was there. He was older than her again.' },

  // The night watchman reads to the dead because they lie awake, and the book breaks off with the captain on a cliff.  Leaves: one has laughed, and looks up at the top shelf.  A performance before four thousand, and one of them throws feet.
  // True: whoever wrote it is lying on the top shelf, was holding on to that cliff himself when he stopped, and wants his man to fall.  Believed: nobody knows how it goes on.
  { id: 'p_captain', name: 'What Became of the Captain', by: 'ebbe_lund', at: 'frozen_ossuary',
    offer: ['Do not slam that! They have only just settled.', 'They lie awake, so I read to them. One chapter a night.', 'The book breaks off, with the captain on a cliff. So I invent.', 'Last night I gave them a wedding. They threw a foot. Find me something!'],
    yes: 'I will see what lies about', no: 'Let him fall off',
    steps: [
      { do: 'find', what: 'v_oss_bundle', n: 3, as: 'take', wakes: 'rime_bones:2', label: 'Find something for the story: {n} of {of}', lines: ['A ham bone. It is not from a pig.', 'A spoon with three teeth in it. Somebody was very hungry.', 'Only a door. It is a privy door, and it is bolted.'] },
      { do: 'hold', who: 'ebbe_lund', where: 'gate', sec: 36, spare: true, of: ['rime_bones', 'snow_blind'], label: 'They come to listen. Do not hit anybody', lines: ['Six wolves he killed with that spoon! Not one of them died quickly!', 'Put that down! You are standing in my front row!', 'And there stood a privy. He had held it for twelve chapters. Good night!'] },
      { do: 'slay', foe: 'frost_lich', name: 'The Man Who Wrote It', title: 'Top shelf', where: 'side', size: 1.3, trait: 'fumbles', label: 'Somebody on the top shelf objects', rise: 'A PRIVY? I left that man on a CLIFF! With HONOUR!', fall: 'Over the edge, I say. Slowly. And let them see the rocks.' } ],
    end: ['Listen to them knock. That is how they clap.', 'He goes over the edge now, every night. The top shelf claps loudest.'],
    pay: { gold: 1.2, xp: 1.2, thing: { name: 'Volume Six, Unfinished', slot: 'offhand', text: 'It breaks off in the middle of a cliff. The last page is torn, by somebody who was holding on.' } },
    hour: 'After the last chapter. They will not let me go before.', after: ['Three new ones tonight. They smell of mice. One is still chewing.'], book: 'The captain goes over the edge every evening. By demand, he is back on the cliff the next night, with the spoon.' },

  // A man stands frozen at the gate with a wedding bouquet and polished boots, only a little late.  Leaves: one tells a lie, and it is not even one.  A wedding, seen from outside.
  // True: she did not wait. She married the best man, and they both went under at the table.  Believed: she sits there because of him.
  { id: 'p_late', name: 'Only a Little Late', by: { thing: 'p_flowers', where: 'gate', line: 'A wedding bouquet, frozen hard. The man who is holding it is, too.' }, at: 'frozen_ossuary',
    offer: ['"Do not marry him. I am only a little late. Casimir."', 'It is for the Bride under the ice. The card is sixty years old.', 'His boots are polished. They have never been past this gate.'],
    yes: 'Take her the flowers', no: 'Sixty years is late',
    steps: [
      { do: 'carry', what: 'p_flowers', name: 'Casimir\'s flowers', rule: 'whole', where: 'gate', to: 'end', label: 'Take the flowers to the Bride, unbroken', lines: { up: 'They ring when you walk.', hurt: 'A petal has gone. It rang.', out: 'The Bride is quiet. One of her hands has come out of the ice.' } },
      { do: 'find', what: 'p_flowers', where: 'end', as: 'lay', label: 'Lay them in her hand', lines: ['There is a ring on it. There is one on the man beside her.'], then: [['it', 'His place card says: best man.']] } ],
    end: [['it', 'You tell Casimir, on your way out: she had them in her hand.'], ['it', 'The ice has cracked, at both corners of his mouth.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Never Past the Gate', slot: 'boots', text: 'Good boots, polished for the day. The soles are like new.' } },
    who: 'ebbe_lund', hour: 'After I have shut the gate. I sit with the groom. He is no trouble.', after: [['it', 'The flowers are gone. He holds his hand as if they were not.']], book: 'Casimir is still standing at the gate with his hand held out. He has been told that she had them.' },

  // In there a breath freezes and the last word stays in it; a man wants his wife's, whom he left on the step while he saw to the mule.  Leaves: one looks where one puts one's feet, and thinks of somebody.  A love story of three words.
  // True: it is what she said to him every day of his life, and what she died of.  Believed: it will be something for him to keep.
  { id: 'p_door', name: 'What She Said', by: 'otto_brandt', at: 'frozen_ossuary',
    offer: ['In there a breath freezes, and the last word stays in it.', 'My wife died on this step. I was seeing to the mule.', 'The thieves have it now. They carry them about in their sleeves.', 'Twenty-six years married. Would you find me what she said?'],
    yes: 'I will get her breath back', no: 'Perhaps it was nothing',
    steps: [
      { do: 'take', what: 'a stolen breath', n: 4, of: ['breath_thief'], rate: .6, label: 'Stolen breaths taken back: {n} of {of}' },
      { do: 'stay', who: 'otto_brandt', where: 'gate', sec: 14, label: 'Uncork them, one by one', lines: [['it', 'The first one says: not yet. That is a man.'], ['it', 'The second one says: and another thing.'], ['it', 'The third one says: mind the step, Otto.'], 'That is her.'] } ],
    end: ['Every evening, for twenty-six years. I never once minded it.', 'It was icy. I had said that I would see to it, after the mule.', ['it', 'He gets up, and fetches a shovel.']],
    pay: { gold: 1, xp: 1, thing: { name: 'The Word in the Bottle', slot: 'amulet', text: 'A breath, corked. It only ever says the one thing, and it is right.' } },
    hour: 'Early. Before anybody can come. I do the step first.', after: ['Good morning. Mind the step.'], book: 'Otto Brandt has cleared the step. He does it every morning before it is light, and then he stands beside it.' },

  // ============================================================================================================ higher up (offered from the day on which each place stands)
  // A guide through the whiteout set out with six and counts seven, and does not like to ask.  Leaves: one looks round, once, and counts.  A ghost story: first one is afraid of him, and only the snow says what he was doing back there.
  // True: the seventh walks along to see that they arrive, sets the posts straight, does for whatever comes from behind, and goes back in.  Believed: something has got in among them. Six walk with you and can be counted; the snow has counted seven. (For the builder of the Waste: during the `hold` every third foe that comes at the hero's back is already falling.)
  { id: 'p_toomany', name: 'The Seventh Cup', by: 'jens_falk', at: 'white_waste',
    offer: ['Stand still, all of you. Seven.', 'We set out six. I have known every one of them for years.', 'All seven.', 'I do not like to ask. Would you stay with us, and count?'],
    yes: 'I will count them', no: 'Seven is a good number',
    steps: [
      { do: 'hold', where: 'way', who: 'jens_falk', sec: 40, label: 'Stand back to back with them', lines: ['Backs together, and count aloud. Six of us!', 'Seven. That was behind me. It is cold behind me.', 'Something is choking back there. Do not turn round.'] },
      { do: 'lead', who: 'jens_falk', with: ['waste_berit', 'waste_anselm', 'waste_dorle', 'waste_cort', 'waste_egon'], where: 'here', to: 'end', label: 'Bring Jens Falk and his people across', lines: { up: 'Not a word to the others. They have counted, too.', on: ['Five of them, and me. So who is treading in my tracks?'], fear: 'Close up! All of you! Whoever you are!', out: 'That is the last post. Look behind it. I would rather not.' } },
      { do: 'find', what: 'v_marker', where: 'here', n: 3, as: 'read', label: 'Count their tracks: {n} of {of}', lines: ['Seven pairs of boots in deep snow, and yours. One has left no dent.', 'He walked behind the slowest one, all the way.', 'Six pairs go on. One has turned round, and set the post straight.'], then: [['it', 'On his side of the road lie five wolves, strangled, quite neatly.']] } ],
    end: [['hero', 'Six.'], 'I had it all ready, what I was going to say to him.', 'I still know all seven of them.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Tin, and Still Warm', slot: 'amulet', text: 'A cup, on a string. They had poured seven without thinking. This is the one that stays warm.' } },
    hour: 'Dusk. You can still count then.', after: ['Six. I pour seven.'], book: 'Jens Falk brings people through the White Waste. He always sets out with one cup too many.' },

  // In the visitors' book at the foot of the mountain the last entries are all by one man, and they are about the weather and the weight of his bag.  Leaves: one turns somebody's chair to the window.  A climb, by way of remarks.
  // True: the bag is his wife, in an urn, and she would have said: told you so.  Believed: a fool who went on.
  { id: 'p_remarks', name: 'Remarks', by: { thing: 'p_lectern', where: 'gate', line: 'A visitors\' book on a chain. The last entries are all by one man.' }, at: 'mountainside',
    offer: ['"Pleasant start. Bag heavy. T. Rudge."', '"Second ledge. I would advise anybody to turn back here."', '"I did not, of course."'],
    yes: 'Follow his remarks', no: 'Sign, and turn back',
    steps: [
      { do: 'follow', label: 'Follow T. Rudge up the mountain', signs: [['p_cairn', '"Third ledge. Wind. She would have said: told you so."'], ['h_bench', '"Sat down with her. A mistake. My trousers froze fast. Got up without."'], ['v_satchel', '"Left the food here. I cannot carry both."'], ['p_shrine', '"She is heavier than on the day we married."'], ['t_urn', '"Top. Cloud. Something large up here. I have wished it good afternoon."']] },
      { do: 'guardian', label: 'Fell the Summit Warden' },
      { do: 'find', what: 't_urn', where: 'end', as: 'turn', label: 'See what he carried up', lines: ['An urn, in his scarf. His wife. He has set her facing the rock.'], then: [['it', 'You turn her round. The cloud has gone. You can see as far as Bellmourn.']] } ],
    end: [['it', 'He sits beside her, frozen through. He has put his hat where it was needed.'], ['it', 'You sign the book for them. View excellent.']],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Heavier Than When We Married', slot: 'shoulders', text: 'A carrying frame with one strap worn through. He had padded it on her side.' } },
    who: 'arne_lank', hour: 'Whenever somebody signs out at the bottom. I check the book.', after: [['it', 'Somebody has written underneath: they seem very happy.']], book: 'Mr and Mrs Rudge are at the top, out of the wind. In the book at the bottom it says: view excellent.' },

  // Two ladies who were each the first on the Summit have spoken of nothing else since, and want the flag.  Leaves: one drinks one's tea.  A comedy of rank, toes, and a cup held out.
  // True: a porter was there before either, to put the kettle on, and they left him to pack up.  Believed: one of them is lying.
  { id: 'p_first', name: 'First to the Top', by: 'aurelia_quist', at: 'snowy_summit',
    offer: ['I was first. I left four toes up there.', ['frieda_stahl', 'I was first. I left five. Hers were small ones.'], 'Twenty-eight years I have waited for that old boot to die first.', ['frieda_stahl', 'My flag is up there. Fetch it, and she will be quiet.']],
    yes: 'I will fetch the flag', no: 'Say that it was a draw',
    steps: [
      { do: 'find', what: 'v_barr_tent', where: 'far', as: 'touch', label: 'Get to the flag', lines: ['The flag is a shirt, on a tent pole. A man sits under it.'], then: [['it', 'He holds out a cup of tea. His hand has frozen to it.']] },
      { do: 'choose', title: 'Three cups, and a flag', lines: [], opts: [
        { name: 'Take the flag', line: 'He has guarded it for twenty-eight years. He will not let go.', usual: true, sign: 'kill', steps: [
          { do: 'slay', foe: 'snow_blind', name: 'The Man at the Top', title: 'Has put the kettle on', where: 'far', trait: 'polite', rise: 'Do sit DOWN, ladies! It is getting COLD!', fall: 'I will just pack up.', label: 'Take the flag from him', then: [['it', 'Three cups, rinsed. Nine toes on a saucer, in order of arrival.']] } ] },
        { name: 'Drink the tea', line: 'It is as old as the flag. He is watching to see if you like it.', sign: 'hand', say: [['it', 'It is solid. You say that it is very good.']], steps: [
          { do: 'hold', where: 'far', what: 'v_barr_kettle', sec: 40, label: 'Keep his kettle on', lines: ['He fusses with the cups. Something is coming up after the smell.', 'He has put out a fourth cup, for them', 'He rinses all four, lies down, and is no trouble to anybody.'] } ],
          end: ['Did he say anything about us?', ['hero', 'He asked if it was strong enough.'], ['frieda_stahl', 'It was filthy. We never told him.']], book: 'The first man on the Summit was called Nils. Somebody has drunk his tea at last.' } ] } ],
    end: ['The porter! He went ahead to put the kettle on.', ['frieda_stahl', 'And stayed behind to pack. We said: do not be long.'], ['hero', 'He took me for one of you.'], 'So I was second.', ['frieda_stahl', 'Third.']],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'The Kettle at the Top', slot: 'helm', text: 'Tin, much dented. It was up there before either of them.' } },
    hour: 'Tea time. We shall see which of us is there first.', after: ['We speak now. It is mostly about him.'], book: 'The first man on the Summit was called Nils. He had gone ahead to make the tea.' },

  // A coachman whose great-grandfather was told to wait at the back door of a palace would like to be allowed to go home.  Leaves: one is happy, and does a sum in one's head.  A fairy tale with an inheritance.
  // True: she only went back for her bag, ninety years ago, and she takes him for the one who waited. He lets her.  Believed: nobody is coming.
  { id: 'p_wait', name: 'Two Horses, Back Door', by: 'lorenz_pohl', at: 'everfrost_palace',
    offer: ['My great-grandfather was told to wait. Back door, two horses.', 'Nobody said for how long.', 'Four of us have had piles on this box. I would like to go home.', 'Somebody in a grey cloak. Would you see if she is coming?'],
    yes: 'I will see if she is coming', no: 'A little longer',
    steps: [
      { do: 'hold', who: 'minna_voigt', where: 'far', sec: 40, label: 'Stay with her until her feet wake up', lines: ['I only went back for my bag. Is the coach still there?', 'I do not dance! I have told them all that I do not dance!', 'There. That is the left foot.'] },
      { do: 'lead', who: 'minna_voigt', to: 'end', label: 'Bring Minna Voigt out through the ballroom', lines: { up: 'I can hear two horses. He has driven round to the front!', on: ['I nearly stayed. My feet had stopped hurting. That is how it gets you.', 'He has a crooked nose. You will like him.'], fear: 'I have given NOTICE!', out: 'There is the coach. You waited.' } },
      { do: 'wait', places: 1, label: 'Let them drive' } ],
    end: ['I have his nose. So I said: yes.', 'By the bridge she was very old. She never let go of my sleeve.', 'We got there a little after midnight.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'Grey Gloves, for Travelling', slot: 'gloves', text: 'A maid\'s, hardly worn. She had been saving them.' } },
    hour: 'Midnight. It runs in the family.', after: ['I still sit up here sometimes. It is only a bench now.'], book: 'Lorenz Pohl has taken the horses out. His son wants to be a baker.' },

  // In a land where the dead are given to the birds, the birds will not have Olaf Storr, and his widow wants to know what is wrong with him.  Leaves: a laugh with an aftertaste.  A murder story in which the birds are the police.
  // True: his children poisoned him, both, each without the other's knowledge, and the last of it was hers.  Believed: he was a hard man, and it shows.
  { id: 'p_choosy', name: 'The Birds Will Not Have Him', by: 'ragna_storr', at: 'storm_crags',
    offer: ['Twelve days he has lain up there, and they will not touch him.', 'They had the goat. They had the bishop. They looked at Olaf, and left.', 'Birds know. What is wrong with my husband?', 'You have a strong stomach, by the look of you. Go and smell him.'],
    yes: 'I will go and smell him', no: 'I would not have him either',
    steps: [
      { do: 'find', what: 'v_oss_lowered', where: 'way', as: 'touch', label: 'Have a look at Olaf Storr', lines: ['He smells of mice. That is poison. He has had it for weeks.'], then: [['it', 'One crow did try his nose. It is lying next to him.']] },
      { do: 'listen', who: ['ivar_storr', 'dagny_storr'], where: 'gate', label: 'Hear what his children tell each other', lines: [['ivar_storr', 'Only a drop. In his beer. He would not let go of the field.'], ['dagny_storr', 'In the beer? I did the soup.'], ['ivar_storr', 'Then who did the cheese?'], ['dagny_storr', 'I thought that was you.']] },
      { do: 'hold', who: 'ivar_storr', where: 'gate', sec: 40, of: ['ap_crow'], label: 'Keep the birds off Ivar Storr', lines: ['They have come back! They have changed their minds about Father!', 'They are not looking at Father! They are looking at ME!', ['ragna_storr', 'Birds know. And he had such a good appetite, right to the last spoon.']] } ],
    end: ['Then you can dig. In rock. Both of you. I shall hold the lamp.', 'And nobody says another word about my cheese.'],
    pay: { gold: 1.5, xp: 1, thing: { name: 'Olaf\'s Spoon', slot: 'ring', text: 'Horn, bent into a ring. The whole family has stirred with it.' } },
    hour: 'Meal times. I no longer eat with them.', after: ['I do my own cooking now.'], book: 'Olaf Storr lies in the rock. It took his children until spring. The birds come by to look.' },

  // A dog sits in the snow before a mountain that has come down, and does not turn round when one speaks to it.  Leaves: one raises a hand, to see whether it would come; and does not count the sticks.  A tale of two who cannot reach each other by voice.
  // True: it is deaf, it comes from Bellmourn, and he has always known that; one calls all the same. That is what brought the mountain down, and there were people on the road.  Believed: it did not hear him because it had run too far.
  { id: 'p_dog', name: 'He Had Only Been Calling', by: { thing: 'beast_dog_shepherd', where: 'gate', line: 'A dog. It is watching the mountain, not you.' }, at: 'silent_pass',
    offer: ['On the collar it says: Bo.', 'It has sat a hollow into the snow.', 'It does not turn round when you speak to it.'],
    yes: 'Come along, then', no: 'Leave it sitting',
    steps: [
      { do: 'lead', who: 'bo', where: 'gate', to: 'end', label: 'Go up the pass with Bo', lines: { up: [['it', 'It looks round once, to see whether this is allowed.']], on: [['it', 'It has stopped. It has smelt a glove. There is a hand in the glove.'], ['it', 'It is the wrong hand. It walks on, faster.']], fear: 'It opens its mouth. No sound comes', out: [['it', 'It has sat down in front of the broken snow, and waits.']] } },
      { do: 'stay', who: 'alwin_spratt', where: 'end', sec: 14, label: 'See who is sitting in the snow', lines: [['it', 'A small old man, hand over his mouth. He looks up at the mountain.'], 'Bo.', ['it', 'It has not heard. It is deaf. It comes from Bellmourn.'], ['it', 'But it has seen him.']] } ],
    end: [['alwin_spratt', 'I called the whole morning. Then the mountain came down.'], ['alwin_spratt', 'There were nine people on the road. I had seen their lamps.'], ['alwin_spratt', 'I knew that it is deaf. I called all the same.']],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'The Whistle He Dropped', slot: 'amulet', text: 'He had whistled first. When that did no good he raised his voice.' } },
    who: 'alwin_spratt', hour: 'Feeding time. I shall not call. Keep an eye on the gate.', after: [['it', 'It looks at your hands now, and not at the mountain.']], book: 'Bo and Alwin Spratt live at the foot of the pass, beside nine sticks in the snow. When supper is ready, he waves.' },

  // A woman has brought thirteen slates to a monastery where nobody may speak, one from her son for every Easter, and wants somebody to read them to her.  Leaves: one would give anything to be thirteen slates earlier. One of the three best.  A tale about not being able to read.
  // True: on the first one stands: please come and fetch me.  Believed: he is well. (She says it to people. She does not say that she believes it.)
  { id: 'p_slates', name: 'Once Every Easter', by: 'gerda_lamm', at: 'wind_monastery', flag: 'slates_home',
    offer: ['My boy is in there. They may not speak, so he writes to me.', 'A slate every Easter. Thirteen of them. I have brought them all.', 'I tell people they say that he is well.', 'I cannot read. Would you?'],
    yes: 'Show me the slates', no: 'I am sure he is well',
    steps: [
      { do: 'find', what: 'v_oss_board', n: 3, where: 'gate', as: 'read', label: 'Read the slates: {n} of {of}', lines: ['The first. A child\'s letters. "Please come and fetch me."', 'The seventh. He writes well by now. "I am still here."', 'This Easter. "I suppose that you cannot read."'], then: ['Well? Is he well?', ['hero', 'He would like to come home.']] },
      { do: 'lead', who: 'peter_lamm', where: 'way', to: 'end', label: 'Take Peter Lamm past the man who said no', lines: { up: '"Is it Easter?"', on: ['"Is she very old?"'], fear: '"BEHIND YOU."', out: '"He is quiet now. May I be loud?"' } },
      { do: 'stay', who: 'gerda_lamm', where: 'end', sec: 12, label: 'Somebody has come in after you', lines: ['I could not sit still at the gate. Which of you is mine?', ['it', 'He wipes the slate clean, and gives it to her.'], ['peter_lamm', 'Me.']] } ],
    end: ['He has quite a deep voice. I was listening for a small one.', 'I shall learn to read now. He says not to start with the slates.'],
    pay: { gold: 1.5, xp: 2, thing: { name: 'I Am Still Here', slot: 'offhand', text: 'A slate, wiped thirteen times. You can still read every one.' } },
    hour: 'Easter. I always keep that free.', after: ['We have got as far as M. He says it is for milk.'], book: 'Peter Lamm is home. Thirteen slates hang in the kitchen with their faces to the wall.' },
];
