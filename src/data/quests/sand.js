// The Sea of Sand: twenty quests, nine in Sunscorch Oasis, eleven at the gates and by things found; five of them are about people from the sand who have got as far as the Vale, the Forge and the ice, and can be played before the land is built.
// How a quest is written down: docs/QUESTS.md. What is true: docs/STORY.md (chapter 4: ten kings, ten letters, one sentence). The place and its people: docs/briefs/sand_cards.md.
// What the land is about, in small: everybody here is owed something, and everybody is sure that somebody else will pay. The dead are polite about it. The living have stopped.
//
// For whoever writes the next books:
// · DIRECTLY (s_directly, s_directly_2, s_directly_3) is meant for the last land. He is the one of whom the Sultan Who Sent Somebody wrote "My man will be with you directly" (STORY 8), and he has read his own name out of that sentence. Nobody was ever sent. He went.
//   In the sand it is never said to whom. Whoever writes the Castle may let him arrive: he has a cushion, half a lunch, and a hard-boiled egg that he has kept for the gentleman for a thousand years. Flags: directly_sent (he has been met), directly_knew (he has told the hero that he always knew), directly_told (the hero read the sheet to him in s_directly_2).
// · table_north: Micah Trestle has let a laid table down the well of Herrington Hollow, and sits behind the spices with Zahra since.
// · crown_each: every one of the ten kings has a crown of his own now, and thinks that he alone has it.
// · eye_broken / eye_kept: does anybody still keep an eye on the third well? (Ansel Crank at the wheel says it, at the gate of the Oasis.) · amber_kept / amber_down · perkin_counts / perkin_told
export const PEOPLE = {
  // ---- Sunscorch Oasis. Most have an answer about the third well, and no two the same.
  dessa_dipper: { name: 'Dessa Dipper', job: 'Water, by the mouthful', look: 'woman of seventy-eight, small and very straight under a yoke with two water skins, wet hem, a brass measure on a string; she watches your throat', k: 'merchant', act: ['stand', 'talk'],
    say: ['One copper a mouthful. Two if you want to be the first to drink it.', 'I leave the third well alone. It\'s got a regular customer.', 'My grandson went looking for solid water. Boy\'ll believe anything.'], model: 'folk_hilda', is: 'npc_alchemist' },
  hendry_fuller: { name: 'Hendry Fuller', job: 'Has something for the water seller', look: 'man of fifty burnt black by the sun, neat rags, a slate round his neck, lips pressed shut, both cheeks as round as apples', k: 'worker', act: ['stand', 'wave'],
    say: ['Evening! Good evening! Sorry, catching up on twenty-two years of greetings.', 'Heard a joke on the road. Finally got to laugh yesterday.'], model: 'folk_cael' },
  merle_tamarisk: { name: 'Merle Tamarisk', job: 'Buys bones back from the road', look: 'broad woman of sixty in a hide skirt, sleeves rolled, wire and pliers in her belt, a man of bones hung over one shoulder like washing', k: 'worker', act: ['fit', 'stand'],
    say: ['Another knee? He had two when he left. I\'ve got five now.', 'Still missing one little piece. Can\'t say I\'ve looked very hard.', 'The well sends everything back clean. Think it\'d take a husband?'], model: 'folk_bramble' },
  vetch_amory: { name: 'Vetch Amory', job: 'Glass, ground fine', look: 'thin man of forty, leather apron white with glass dust, a patch over the left eye, the right one red from want of sleep', k: 'worker', act: ['polish', 'peer'],
    say: ['I used to grind the clearest lenses in the market. Now I leave a flaw.', 'Please don\'t lean over that well. One of us is enough.'], model: 'npc_socket', is: 'npc_gems' },
  neville_noon: { name: 'Neville Noon', job: 'Shade, by the hour', look: 'stout man of seventy in a striped coat, twelve furled parasols on his back like quills, ink on his fingers; he always stands in the sun himself', k: 'merchant', act: ['count', 'talk'],
    say: ['You\'re standing beside the shade. That\'s half price.', 'Sunburn\'s good for something. I use the long strips to tie my parcels.'], model: 'folk_tomas' },
  obed_rest: { name: 'Obed Rest', job: 'Gravedigger, nothing to do', look: 'big slow man of forty-five, clean hands, sand to the knees, a spade worn as thin as a spoon, a towel over one arm', k: 'worker', act: ['stand', 'chop'],
    say: ['I put them in whole. Last week one climbed out arse first.', 'Dessa wants her water back after I wash the bodies. You tell her.', 'Whoever dug that third well\'s just showing off.'], model: 'folk_dain' },
  hesper_slant: { name: 'Hesper Slant', job: 'Reads pegs, one hour a day', look: 'lean woman of fifty-five, hair cropped on the left so that it throws no shade, wax tablets at her belt, one cheek burnt and the other pale', k: 'merchant', act: ['read', 'peer2'],
    say: ['Move, please. I\'ve only got an hour of light and I bite.', 'I could read the pegs by that well. I\'d rather read something else.'], model: 'folk_marta' },
  prosper_stint: { name: 'Prosper Stint', job: 'Keeps the ledger of the market', look: 'narrow man of fifty buttoned to the chin in all that heat, a ledger chained to his wrist, a reed pen behind each ear', k: 'merchant', act: ['count', 'read'],
    say: ['Lost fingers go under expenses. Thumbs count as tools.', 'I file the well\'s receipts under "miscellaneous".'], model: 'folk_quill', is: 'npc_captain' },
  hal_merriday: { name: 'Hal Merriday', job: 'Getting married', look: 'wiry man of sixty with the legs of a runner, a wine-red wedding coat let out with four different cloths, sandals worn through, a dry flower in the buttonhole', k: 'worker', act: ['stand', 'wave'],
    say: ['Friday\'s the big day. It\'s been Friday any day now for years.', 'Sent our wedding supper down the well before it went cold.'], model: 'npc_gamble' },
  clemence_pew: { name: 'Clemence Pew', job: 'Waiting, in the front row', look: 'woman of fifty-nine in a veil gone yellow, upright in a pew among bones, a bag on her knees with both hands on it', k: 'old', act: ['sit'],
    say: ['I\'ve saved him a seat. Had to use my elbows at first.', 'Sweated through this veil one summer. Stands up on its own now.'], model: 'folk_agnes' },
  // ---- the man who was sent
  directly: { name: 'Directly', job: 'Sent by somebody', look: 'old servant, thin and very upright, white gloves gone grey, a cushion under one arm, a small lunch tied up with string, a folded paper in the breast pocket; he dusts a thing before he sits on it', k: 'old', act: ['stand', 'peer2'],
    say: ['Excuse me, are you expecting somebody to take over?', 'Terribly sorry about the delay. I was only meant to stay an hour.'], model: 'folk_perrin' },
  sentry_lowe: { name: 'Sentry Lowe', job: 'Has not been relieved', look: 'dead soldier in a kettle helmet, candle wax on the brim, at attention more from habit than from muscle', k: 'guard', act: ['stand'],
    say: ['Nobody gets past me. It\'d help if someone tried.', 'I\'d kill for five minutes off my feet.'], model: 'folk_gorm' },
  // ---- from the sand, and met elsewhere
  // ---- at the wheel of the third well. Which of the two one meets depends on what became of the eye.
  ansel_kept: { name: 'Ansel Crank', job: 'Works the third well', look: 'short wide man of fifty with enormous forearms, wool in both ears, who never once turns his back on the wheel', k: 'worker', act: ['stand', 'talk'],
    say: ['Vetch keeps an eye on the well. I keep an eye on Vetch.', 'Something pulled the bucket down on Sunday. Vetch told me to let go.'], model: 'folk_ferris' },
  ansel_blind: { name: 'Ansel Crank', job: 'Works the third well, and whistles', look: 'the same man, paler, whistling', k: 'worker', act: ['peer2', 'stand'],
    say: ['I whistle while I work now. Helps when you\'re down to one man.', 'That well knows the whole tune now. Last night I heard the harmony.'], model: 'folk_ferris' },
  micah_trestle: { name: 'Micah Trestle', job: 'Lays tables', look: 'big shy man of forty with a folding table on his back like a shell, a napkin over one shoulder; he combs his beard before he speaks', k: 'worker', act: ['sit', 'despair'],
    say: ['Don\'t trouble yourself. I brought my own table. Well, I had one.', 'We set a place every night back home. Nobody\'s met the guest.'], model: 'folk_ulf' },
  isidore_plumb: { name: 'Isidore Plumb', job: 'Draws a red point', look: 'round old man with a chart unrolled down his front like a bib, red ink on his nose, a lantern on his hat', k: 'old', act: ['peer2', 'point'],
    say: ['You\'re early. On my chart you\'re still two streets away.', 'Try not to double back. It smears the ink.'], model: 'folk_zebulon' },
  dorothea_quadrant: { name: 'Dorothea Quadrant', job: 'Does the cloudy nights', look: 'small old woman with a folding rule and two pairs of spectacles, who never looks up', k: 'old', act: ['read', 'argue'],
    say: ['He watches the stars. I watch him near the edge of the roof.', 'Kept last month\'s drawing. Excellent attention to detail.'], model: 'npc_alchemist' },
  toby_carat: { name: 'Toby Carat', job: 'Runs errands for a king', look: 'plump young man with too many rings, holding a clinking sack shut with both hands, forever looking behind him', k: 'merchant', act: ['peer2', 'stand'],
    say: ['You\'ve never seen me in your life. Understood?', 'If anyone asks, the parcels are full of turnips.'], model: 'npc_gems' },
  mother_ferrule: { name: 'Mother Ferrule', job: 'Gilds. Has for a long while', look: 'old woman of the forge in leather to the chin, gold leaf in every wrinkle, two fingers short', k: 'worker', act: ['polish', 'talk'],
    say: ['You can cover a lot of cheap brass with a pinch of gold.', 'Ask a king if he needs a spare. Watch him sweat.'], model: 'folk_greta' },
  wim_dipper: { name: 'Wim Dipper', job: 'Fetching ice', look: 'lanky lad of seventeen from the south in two coats, one over the other, blue nose, a wet sack over his shoulder', k: 'worker', act: ['peer', 'warm'],
    say: ['The block was as big as me when I started walking.', 'Nobody at home believes water can freeze. Wait till I show them.'], model: 'folk_finn' },
  // ---- at the gates and on the roads of the land
  ruda_hock: { name: 'Ruda Hock', job: 'Camel surgeon', look: 'stocky woman of forty, arms bare to the shoulder, a needle as long as a hand behind one ear, tar on everything', k: 'worker', act: ['warm', 'stand'],
    say: ['One stitch. Last patient never complained and he had two humps.', 'Camel spat right in my mouth at noon. Saved me a copper.'], model: 'folk_rowena', is: 'npc_socket' },
  private_hobb: { name: 'Private Hobb', job: 'On the noon watch', look: 'legionary dead for a thousand years and dried brown, scale shirt, tall shield, one hand over his eyes; his shadow is a spot between his boots', k: 'guard', act: ['stand', 'peer2'],
    say: ['Lost my nose at noon. Conveniently it\'s still noon.', 'Decent posting. Plenty of sun.'], model: 'folk_hale' },
  ada_winnow: { name: 'Ada Winnow', job: 'Holds a parasol', look: 'woman of seventy, brown and dry as a date, a faded striped parasol held out at arm length over a block of amber and never over herself; the right arm is twice as thick as the left', k: 'old', act: ['stand'],
    say: ['Neville sent a chair, a lad and a bill for the chair.', 'Come round the front, will you? Give Col someone new to look at.'], model: 'folk_agatha' },
  ada_free: { name: 'Ada Winnow', job: 'Sits in the sun', look: 'the same woman without the parasol, both arms hanging', k: 'old', act: ['sit', 'stand'],
    say: ['Col wanted me to move. I rather like the new place.', 'I keep lifting my arms. Force of habit.'], model: 'folk_agatha' },
  col_winnow: { name: 'Col Winnow', job: 'Nineteen', look: 'boy of nineteen in a drover shirt, both arms thrown out, mouth open in a shout, set in honey-coloured amber; from behind one sees the tooth of something very large', k: 'worker', act: ['stand'],
    say: ['Mum! Watch out!', 'Quick, get clear!'], model: 'folk_finn' },
  letty_skerritt: { name: 'Letty Skerritt', job: 'Married to that one there', look: 'woman of fifty in a good bonnet, a basket on her arm, dry to the hem; she stands in a finger of water, and the water has not noticed', k: 'worker', act: ['stand', 'argue'],
    say: ['Four years, Barty! I only went to fetch help!', 'It\'s always twice as far as it looks out here.'], model: 'folk_nell' },
  barty_skerritt: { name: 'Barty Skerritt', job: 'Said that he would wait', look: 'man of fifty-five, hat held in both hands, white salt in steps from his boots to his knees, and later to his belt', k: 'worker', act: ['stand'],
    say: ['I gave her my word I\'d wait.', 'Comfortable enough. Can\'t speak for anything below the knee.'], model: 'folk_ferris' },
  perkin_dozen: { name: 'Perkin Dozen', job: 'Counting', look: 'small unshaven man, eyes like two holes in a cloth, a knotted rope that runs off behind him out of sight, lips always moving', k: 'worker', act: ['count'],
    say: ['Four. I squeeze a whole conversation between ticks now.', 'Five. Hear how clear that one was?'], model: 'folk_tobin' },
  perkin_slept: { name: 'Perkin Dozen', job: 'Not counting', look: 'the same man shaved, and without the rope', k: 'worker', act: ['sit', 'stand'],
    say: ['Ten hours straight. Dreamt somebody else was counting.', 'Went back to check on it. Hasn\'t missed a beat.'], model: 'folk_tobin' },
  mungo_dale: { name: 'Mungo Dale', job: 'Owes Linus a copper', look: 'old gentleman in a quilted green gown in the painted doorway of a tomb, waving a handkerchief across the gorge', k: 'old', act: ['wave', 'stand'],
    say: ['I\'m quite certain the debt is mine. I\'d swear to it.', 'There\'s Linus. Give him a wave so he knows we\'re friendly.'], model: 'folk_halric' },
  linus_coll: { name: 'Linus Coll', job: 'Owes Mungo a copper', look: 'old gentleman in the same gown in red, in the doorway opposite', k: 'old', act: ['wave', 'stand'],
    say: ['Mungo always lights his lamp first. Such a thoughtful man.', 'Two waves from Mungo this morning. I had to give him three.'], model: 'folk_tomas' },
  philippa_stave: { name: 'Philippa Stave', job: 'Teaches music', look: 'straight-backed woman of sixty, copper pins in her hair, a baton, seven singed sheets pinned to her coat', k: 'old', act: ['stand', 'listen'],
    say: ['Please stop humming. The dune changes key to match you.', 'Lucas came in a beat early. You\'ll find him scattered over there.'], model: 'folk_ysabet' },
  king_of_dusk: { name: 'The King of Dusk', job: 'The last of the ten', look: 'one of the Ten, dried and royal, a head taller than anybody, a tail of dressed stone over one shoulder that he carries as if it were a train', k: 'royal', act: ['stand', 'talk'],
    say: ['Of course I\'m the last. Would someone kindly plug the draught through my ribs?', 'The others should be dropping any moment. Take a seat.'], model: 'folk_halric' },
  king_of_dawn: { name: 'The King of First Light', job: 'The last of the ten, he says', look: 'one of the Ten, half of him a pillar of rose-coloured salt, one hand always a little raised, as if to let somebody go first', k: 'royal', act: ['stand', 'talk'],
    say: ['Pardon me for staying seated. I\'m waiting to be last.', 'Let the poor fellow think he\'s last. I\'ve got the paperwork.'], model: 'folk_edric' },
  // ---- nothing is wanted of the hero here. They are only there, and one is glad of it
  soft_piran: { name: 'Soft Piran', job: 'Waits for news of his bones', look: 'man of fifty without a bone in him, folded in a laundry basket with his hat on top, very clean', k: 'worker', act: ['sit'],
    say: ['My bones went home without me. Didn\'t even stop to say goodbye.', 'They\'re welcome to stay there. Just tell me they\'re warm.', 'Give me a roll onto my side? I\'d like to see who\'s coming.'], model: 'folk_quill' },
  gil_foremost: { name: 'Gil Foremost', job: 'Leads the blind', look: 'first of a row in white veils, one hand out before him, another man holding on to his coat', k: 'church', act: ['stand', 'talk'],
    say: ['Keep this quiet. I can\'t see a damn thing either.', 'They\'ve got such faith in me. I hate to let them down.'], model: 'folk_cael' },
  will_hindmost: { name: 'Will Hindmost', job: 'Walks last', look: 'last of the same row, veil pushed up on his forehead, a fistful of the coat in front', k: 'church', act: ['stand', 'peer2'],
    say: ['I can see fine. I steer him from back here by tugging his coat.', 'Gil thinks he\'s leading us. Let him have that.'], model: 'folk_ferris' },
  minnie_sheet: { name: 'Minnie Sheet', job: 'Makes the beds', look: 'thin woman in a grey apron, arms full of linen, a candle that burns black', k: 'worker', act: ['warm', 'stand'],
    say: ['Four hundred beds and never a complaint. I wish somebody\'d snore.', 'I\'ll take the hours after midnight. I had twins.'], model: 'folk_agatha' },
};

export const HALTS = {
  // ---- what can be played today
  forsaken_wilds: [{ who: 'micah_trestle', act: 'despair', when: { not: ['s_evening'] } }],
  moonlit_necropolis: [{ who: 'isidore_plumb', act: 'peer2' }],
  infernal_forge: [{ who: 'toby_carat', act: 'warm' }],
  frozen_ossuary: [{ who: 'wim_dipper', act: 'warm' }],
  herrington_hollow: [{ who: 'micah_trestle', act: 'sit', when: { done: ['s_evening'] } }],
  // ---- the sand
  sunscorch_oasis: [{ who: 'hendry_fuller', act: 'talk', when: { done: ['s_mouthful'] } }, { who: 'ansel_kept', act: 'talk', when: { flag: ['eye_kept'] } }, { who: 'ansel_blind', act: 'peer2', when: { flag: ['eye_broken'] } }, { who: 'ada_free', act: 'sit', when: { flag: ['amber_down'] } }, { who: 'perkin_slept', act: 'sit', when: { flag: ['perkin_told'] } }],
  caravan_road: [{ who: 'ruda_hock', act: 'warm' }],
  salt_flats: [{ who: 'letty_skerritt', act: 'argue' }],
  gypsum_sea: [{ who: 'gil_foremost', act: 'stand' }, { who: 'will_hindmost', act: 'peer2' }],
  amber_wastes: [{ who: 'ada_winnow', act: 'stand', when: { flag: ['amber_kept'] } }],
  sunless_temple: [{ who: 'minnie_sheet', act: 'warm' }],
  black_glass: [{ who: 'perkin_dozen', act: 'count', when: { not: ['perkin_told'] } }],
  bone_wastes: [{ who: 'soft_piran', act: 'sit' }],
  storm_sands: [{ who: 'philippa_stave', act: 'listen' }],
  throne_of_ten: [{ who: 'directly', act: 'stand', when: { done: ['s_directly_2'], not: ['s_directly_3'] } }],
};

export const QUESTS = [
  // ================================================================ Sunscorch Oasis
  // A man bought a mouthful of water on credit, swore to bring it back, and has.  Leaves: one laughs, and then one is moved, and is annoyed about it.  A love story, told as a debt.
  // True: he has not swallowed for twenty-two years, has nearly died of thirst twice with his mouth full, and only ever wanted to say thank you.  Believed: he bolted with a copper's worth of water.
  { id: 's_mouthful', name: 'One Mouthful, Owing', by: 'dessa_dipper', at: 'sunscorch_oasis', need: { lvl: 23 },
    offer: ['Drink. Swallow. Open wide. Right, you\'re paid up.', 'Hendry Fuller took a mouthful on credit twenty-two years ago.', 'I told him I wanted it back. He nodded and left.', 'Find him on the caravan road. I want to know what his word\'s worth.'],
    yes: 'Follow Hendry\'s trail', no: 'Forgive his debt',
    steps: [
      { do: 'follow', at: 'caravan_road', label: 'Follow Hendry along the road', signs: [['h_trough', 'A note reads "Offered water. Had to refuse."'], ['h_signpost', 'Scratched into the post, "Day eight thousand. Nearly sneezed."'], ['p_cairn', 'A jester\'s grave. Hendry\'s scratched "Nearly made me laugh" on the stone.']] },
      { do: 'lead', who: 'hendry_fuller', where: 'side', to: 'end', label: 'Guide Hendry back towards the oasis', lines: { up: [['it', 'Hendry points towards town. Something bulges in both cheeks.']], on: ['Mmm?', 'Mm hm. Mmmm!'], fear: 'MMMPH!', out: [['it', 'He breaks into a run. You can hear the sloshing.']] } },
      { do: 'listen', who: ['hendry_fuller', 'dessa_dipper'], at: 'sunscorch_oasis', label: 'Watch Hendry settle his debt', lines: [['it', 'He empties his cheeks into Dessa\'s bowl. It takes some time.'], ['dessa_dipper', 'That\'s twice what I gave you. Half of that\'s you!'], ['hendry_fuller', 'You said you wanted it back.'], ['dessa_dipper', 'I tell everybody that! Twenty-two years without a word?'], ['hendry_fuller', 'I\'ve been trying to say thank you. My mouth was full.']] } ],
    end: ['He hasn\'t shut up since. I\'ve given him another sip to hold.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Mouthful', slot: 'amulet', text: 'Water, twenty-two years old, in a bead of glass. There are two such beads. She says that hers is the better half.' } },
    hour: 'Midday. Somebody has to bring the water.', after: ['Sold the extra. Fellow said he liked a drink with a bit of body.'], book: 'Hendry returned the very mouthful he borrowed. Dessa grumbles about the chatter but moves her stool a little closer every day.' },

  // A widow buys her husband back from the road, bone by bone, and wants the last one, and the truth about it.  Leaves: the wish to go home and be civil to somebody.  A marriage, afterwards.
  // True: he was walking out on her. She knew it from the first rib, for bones lie on that road the way they were going; and she is laying him the other way about.  Believed: he died on the way home, and one can spare her something.
  { id: 's_bones', name: 'Which Way He Lay', by: 'merle_tamarisk', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['Hold this arm for me, love. I\'ve nearly got him back together.', 'My husband died on the caravan road. I pay travellers for his bones.', 'Out there bones always point the way a man was going.', 'Find his right hand. Look for a ring. Remember which way he pointed.'],
    yes: 'Find her husband\'s hand', no: 'Decline the search',
    steps: [
      { do: 'find', what: 'v_bones', n: 4, where: 'way', as: 'dig', at: 'caravan_road', wakes: 'tomb_shield:2', label: 'Search the road for the ringed hand ({n}/{of})', lines: ['One hand points home. No ring.', 'Another clutches a wooden camel small enough for a child\'s hand.', 'Two men sharing an empty bottle. Heading home. Neither married.', 'A wedding ring. The fingers point away from town.'], then: [['hero', 'He was walking out on her.']] },
      { do: 'give', who: 'merle_tamarisk', what: 'a right hand', at: 'sunscorch_oasis', label: 'Return the ringed hand to Merle', lines: ['There\'s my old fool. All of him, at last.'] },
      { do: 'choose', title: 'Which way was he going?', opts: [
        { name: 'Say he was coming home', line: 'Spare her the knowledge that he was leaving.', usual: true, say: [['merle_tamarisk', 'That\'s what everyone tells me.'], ['merle_tamarisk', 'Eleven people brought him back. Eleven little kindnesses.']] },
        { name: 'Say he was leaving', line: 'Tell her what the hand showed you.', say: [['merle_tamarisk', 'Thank you for telling me straight.'], ['merle_tamarisk', 'Eleven people I\'ve asked. Eleven, before one told me the truth.']], book: 'Merle turned her husband\'s bones towards home. She won\'t need to ask again which way he was going.' } ] } ],
    home: true, end: ['I knew from the angle of the very first rib.', ['it', 'Merle arranges his bones at the gate. This time he faces the town.'], 'I couldn\'t make him stay. I can turn him round.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Glove That Would Not Turn', slot: 'gloves', text: 'She has turned all of him round but the right hand. It would not lie the other way.' } },
    hour: 'Dusk. That\'s when people come home, if they come.', after: ['Step over him, love. He always did lie in the way.'], book: 'Merle knew her husband was leaving. She bought his bones back piece by piece and laid them facing home.' },

  // A glass grinder made an eye so good that it sees, threw it down the third well, and it still does.  Leaves: one would like to ask him how he is, and then somebody else.  A ghost story without the ghost.
  // True: what he minds is not what he sees but that nobody may ask him, so nobody asks him anything.  Believed: he knows a secret and wants to be rid of it. (What he sees he never says, to anybody, in any book.)
  { id: 's_eye', name: 'It Has No Lid', by: 'vetch_amory', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['Lost my glass eye down the third well. I can still see through it.', 'Can\'t shut it. Can\'t sleep. Don\'t ask me what I see.', 'It rides up on the supper plate at dawn. Get it for me.'],
    yes: 'Retrieve the glass eye', no: 'Leave the well alone',
    steps: [
      { do: 'stay', who: 'vetch_amory', sec: 14, label: 'Wait with Vetch for the supper chain', lines: [['vetch_amory', 'I close my good eye and I\'m staring straight down that well.'], ['hero', 'I won\'t ask what\'s down there.'], ['vetch_amory', 'Nobody asks how I\'m doing either.'], ['it', 'The chain jerks to a stop. Something lets go.']] },
      { do: 'find', what: 'l_widows_eye', as: 'touch', label: 'Lift the glass eye from the plate', lines: ['Someone washed the plate. The eye in the middle is weeping.'] },
      { do: 'choose', title: 'What happens to the eye?', opts: [
        { name: 'Crush the glass', line: 'Vetch can sleep. The well loses its watcher.', usual: true, flag: 'eye_broken', say: [['it', 'It bursts like a ripe grape. Vetch touches his cheek.'], ['vetch_amory', 'I can\'t see a bloody thing on that side.'], ['vetch_amory', 'Oh, that\'s wonderful.']] },
        { name: 'Lower the eye again', line: 'The watch continues at the cost of another night\'s sleep.', flag: 'eye_kept', say: [['vetch_amory', 'Had a feeling you\'d want someone keeping watch.'], ['vetch_amory', 'Stay a bit? Ask me about something else. Anything.']], end: ['Ansel at the wheel keeps me company now. We talk about glass.'], hour: 'Nights. I\'m watching the well all night anyway.', book: 'Vetch still sees into the third well. Ansel stays up with him now and remembers to ask how he is.' } ] } ],
    end: ['Slept all night. Dreamt about a blank wall. Most beautiful thing I\'ve ever seen.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Eye Made Badly', slot: 'amulet', text: 'He did this one wrong on purpose, and it took him twice as long. It sees nothing. It is a great comfort.' } },
    hour: 'Daytime. I sleep at night. Listen to me saying that.', after: ['How are you today? See how easy it is to ask?'], book: 'Vetch sleeps till noon. Alone at the wheel, Ansel has taken to whistling loudly into the well.' },

  // A man who hires out shade wants back a parasol that was hired for an afternoon, forty years ago.  Leaves: silence.  A farce that walks into a tragedy and takes its hat off.
  // True: she has held it over her son ever since, who is set in amber with half a word in his mouth and a tooth in his back; the sun would let him out, and he would live for one breath.  Believed: an old woman owes a greedy man money.
  // Both ends counted it has 25 lines, of which one hears 18 or 19: the second end is a scene and could not be shorter.
  // The block with the boy in it (col_winnow) wants building, as a set piece near the way in to the Amber Wastes, and she beside it; until then a block of ice stands in for it.
  { id: 's_parasol', name: 'Forty Years of Shade', by: 'neville_noon', at: 'sunscorch_oasis', need: { lvl: 26 },
    offer: ['That\'s two coppers\' worth of my shade you\'re standing in.', 'A woman rented a parasol for one afternoon in the Amber Wastes.', 'Forty years ago. With interest she owes me most of Sunscorch.', 'Fetch the parasol. We\'ll discuss the town later.'],
    yes: 'Recover Neville\'s parasol', no: 'Stay in the shade',
    steps: [
      { do: 'meet', who: 'ada_winnow', at: 'amber_wastes', where: 'gate', label: 'Find Ada in the Amber Wastes', lines: [['ada_winnow', 'Mind the sun! Keep it off my son!'], ['it', 'A young man stands trapped in amber, mouth open mid-cry.'], ['ada_winnow', 'Col was nineteen when it caught him. Forty years he\'s stayed nineteen.'], ['ada_winnow', 'He was shouting at me. Either "Mother" or "Move".']] },
      { do: 'hold', what: 'p_ice_b', where: 'gate', sec: 45, label: 'Defend Col and keep him shaded', lines: [['ada_winnow', 'Here, take the pole. Follow the shade.'], ['ada_winnow', 'Don\'t let those hammers touch him!'], ['ada_winnow', 'Sun\'s going down. Thank you. One more day.']] },
      { do: 'choose', title: 'Keep Col suspended in amber?', lines: [['ada_winnow', 'My arms won\'t last another summer. Sunshine melts the amber.'], ['ada_winnow', 'There\'s a tooth buried in his back. He\'ll have one breath, maybe two.']], opts: [
        { name: 'Leave him in the shade', line: 'He stays nineteen. Someone else must take over when Ada can\'t.', usual: true, flag: 'amber_kept', say: [['ada_winnow', 'Then I\'ll never know which word he meant.'], ['ada_winnow', 'I\'ve had forty years to get used to both.']] },
        { name: 'Let the sunshine in', line: 'Col can finish speaking, but he\'ll die when the amber melts.', flag: 'amber_down', say: [['it', 'The amber runs like honey. Col takes one breath.'], ['col_winnow', 'MOVE!'], ['col_winnow', 'Did she get clear? There was a woman standing here.'], ['ada_winnow', 'She did, darling. You saved her.']], end: ['Ada brought the parasol back herself. Charged her for one afternoon.', 'She\'d kept that copper ready forty years.'], hour: 'Afternoons. I\'ve got both arms free now.', book: 'Col spent his last breath making sure his mother was safe. Ada sits in the sun beside the second well now.' } ] } ],
    end: ['Well? Where\'s my parasol?', ['hero', 'Ada needs it more than you do.'], 'Sent another. And a lad with a chair. Tell anyone and I\'ll deny it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Afternoon of Shade', slot: 'shoulders', text: 'Cut from an old parasol. The pole has a hollow in it, where one hand has held it for forty years.' } },
    who: 'ada_winnow', hour: 'Afternoons. I\'m usually holding a parasol anyway.', after: ['Free shade for old women now. Damnedest rule. Who agreed to that?'], book: 'Ada shares the long watch over her son with a lad paid by Neville Noon. Mention it and Neville will deny everything.' },

  // A gravedigger has the best grave in the country and nobody who will stay in it.  Leaves: one is tired, in the good way.  A comedy with an evening in it.
  // True: where they died the hour stands still, so for them the day is not over, and nobody goes to bed at noon. One has only to show them an evening.  Believed: the dead are restless, and want killing again.
  { id: 's_rest', name: 'The Best Grave in Sunscorch', by: 'obed_rest', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['Finest grave in Sunscorch. Can\'t keep a tenant till supper.', 'I bury them at noon. Up they pop, complaining it\'s still light.', 'Where they died the sun never sets. They don\'t know the day\'s over.', 'Bring me a tired soul from the Golden Expanse. Let\'s try something.'],
    yes: 'Find a weary soldier', no: 'Let the dead walk',
    steps: [
      { do: 'slay', foe: 'tomb_shield', name: 'The Sergeant of the Noon Watch', size: 1.35, trait: 'shell', where: 'side', at: 'golden_expanse', label: 'Defeat the Sergeant of the Noon Watch', rise: 'NOBODY SLEEPS ON MY WATCH! IT\'S HIGH NOON!', fall: 'What comes after noon?' },
      { do: 'lead', who: 'private_hobb', where: 'side', to: 'end', label: 'Escort Private Hobb out of the noon sun', lines: { up: ['Has it struck one? My relief comes at one.', 'Been noon a fair while now.'], on: ['Something black at my heels. Getting longer by the minute.', 'It\'s got legs. Bloody hell. That\'s me!'], fear: 'Get behind me! Close ranks!', out: ['There\'s the oasis! Sky\'s going red. Should somebody report that?'] } },
      { do: 'stay', who: 'private_hobb', at: 'sunscorch_oasis', sec: 14, label: 'Watch the sunset with Hobb', lines: [['private_hobb', 'They told me the sun goes down. I never believed them.'], ['it', 'Long shadows merge. The last strip of light slips off the dunes.'], ['private_hobb', 'Been a hell of a long day.']], then: [['it', 'He sets his boots neatly beside the grave and lies down.']] } ],
    end: ['He\'s still asleep. I\'ve checked four times.', 'Sixty more dead at the gate. Word travels fast. So does the smell.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots, Side by Side', slot: 'boots', text: 'Toes to the wall, as people put them who mean to sleep. He had had them on for a thousand years.' } },
    hour: 'Sunset. That\'s when they like to turn in.', after: ['Got a second spade now. Still a queue round the block.'], book: 'One sunset let Hobb rest at last. Now the dead line the wall each evening to see the sky turn red before burial.' },

  // The hymn that Sunscorch sings at its burials turns out to be the masons' bill for ten pyramids, to be paid by the last of the kings.  Leaves: a grin, and a second thought.  A farce of manners.
  // True: for a thousand years each of the ten has been certain that he is the last (they have it in writing, STORY 7, letter 4); shown the bill, each of them swears that it was always the other, and they come to blows.  Believed: kings who have stolen must be made to pay.
  { id: 's_bill', name: 'Payable by the Last', by: 'hesper_slant', at: 'sunscorch_oasis', need: { lvl: 25 },
    offer: ['You\'re blocking my light. I get one hour a day.', 'Thirty years ago I copied our funeral hymn from a wall at Khepra.', 'Stone, sand, ramps, beer. We sing it at every burial.', 'I went back. Those little marks are prices. We\'ve been singing a bill.'],
    yes: 'Find out who owes it', no: 'Keep singing',
    steps: [
      { do: 'order', at: 'pyramid_khepra', where: 'side', things: ['p_roaster', 'p_pikes', 'p_throne'], rhyme: 'Start at the baker\'s fire. Pass the light to the spears, then the throne.', wrong: 'shroud_warden:3', label: 'Shine sunlight on the inscription' },
      { do: 'letter', from: 'An account carved into the pyramid wall', hand: 'old', text: 'Ten tombs for ten kings. Stone, sand and ramps. Beer for seven thousand workers. Provision for four thousand widows. Outstanding in full. Payment falls to the last of you to die. Signed by the masons, their children and their children\'s children.' },
      { do: 'slay', foe: 'bone_tallyman', name: 'The Keeper of the Royal Purse', size: 1.4, trait: 'debt', where: 'far', label: 'Defeat the Keeper of the Royal Purse', rise: 'Payment in hand! Come closer and I\'ll stuff it up your arse!', fall: 'There\'s my hand. Over there. Keep the change.' },
      { do: 'listen', who: ['king_of_dusk', 'king_of_dawn'], at: 'throne_of_ten', where: 'way', label: 'Present the bill to the kings', lines: [['king_of_dusk', 'I\'m the last king, obviously. What\'s that you\'re holding?'], ['king_of_dawn', 'I\'m the last, you embalmed idiot. I\'ve got it in writing.'], ['hero', 'The last king owes four thousand widows.'], ['king_of_dusk', 'HE\'S LAST! Look at me! I\'m stone dead!'], ['king_of_dawn', 'I died centuries before you! Smell me!'], ['it', 'Two kings tear off their own legs and start beating each other with them.']] } ],
    end: ['Ten royal signatures. Every last one says "He pays."', 'Four thousand widows. I smashed my best pot when I read that.', 'We\'re taking the tombs instead. Obed wants the one with the view.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Not Paid, Three Times', slot: 'offhand', text: 'A tally of wages, in seven thousand hands. The last column is empty, and quite clean.' } },
    hour: 'Midmorning. The light comes in sideways then.', after: ['We still sing the bill. Can\'t bury people in silence.'], book: 'Sunscorch has claimed ten pyramids in back pay. The funeral hymn survives. People still weep when they reach the beer.' },

  // The man who keeps the ledger wants to prove that nothing happens if one evening the third well gets no supper.  Leaves: one looks round once, on the stairs.  A ghost story about manners. (The second half of s_evening: it is Micah's evening that nobody lays.)
  // True: something knocks, not loudly; and he finds that he cannot sit there with half a loaf at home. That is all that is ever told of it.  Believed: he is a miser, or else the town is a fool. He is neither, and his sum is right.
  { id: 's_supper', name: 'A Night Without Supper', by: 'prosper_stint', at: 'sunscorch_oasis', need: { lvl: 24, done: ['s_evening'] },
    offer: ['Every night we lower a hot meal into the third well.', 'That\'s three hundred and sixty-five suppers a year. Down a hole!', 'Tonight I gave the food to the hungry folk at the gate.', 'Stay up with me. I need a witness when nothing happens.'],
    yes: 'Watch the unfed well', no: 'Leave Prosper to it',
    steps: [
      { do: 'stay', who: 'prosper_stint', sec: 20, label: 'Watch the third well with Prosper', lines: [['prosper_stint', 'Past supper. Enter "nothing" in the book, please.'], ['it', 'Every dog in the square gets up and moves away from the well.'], ['prosper_stint', 'Better add "so far".'], ['it', 'Three quiet knocks rise from below. Each closer than the last.'], ['prosper_stint', 'It\'s coming up! Bugger the sums! Get the bread!']] },
      { do: 'order', things: ['v_veil', 'p_cake', 'p_chalice', 't_candle_floor'], rhyme: 'Spread the cloth. Bread next, then the cup. Light the candle last.', label: 'Set the well\'s table in order' } ],
    end: ['Plate came back clean before morning. Almost as if it was in a hurry.', 'Did the sums again. One supper\'s cheaper than hearing that knock.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Napkin Ring', slot: 'ring', text: 'It lay in the bucket in the morning. He had lost it when he was six, and in another town.' } },
    hour: 'Supper time. I\'ll see to it personally.', after: ['I make two dinners now. One goes straight to the gate.'], book: 'Prosper learned why Sunscorch feeds the well. Now he organises supper for the well and the hungry families at the gate.' },

  // An old servant is standing in for half the town, for a man on his way to be hanged among others, and has no hour left in which to find the street he was sent to.  Leaves: anger, which breaks a stool and has nowhere else to go.  A bazaar comedy with a cold floor.
  // True: on the sheet above his own somebody wrote: send nobody, say that we have. Hesper wants it kept from him, and the hero decides. (He knows. He says so in s_directly_3; whoever read it to him hears it then in other words: directly_told.)  Believed: a rubbed-out address can be read, and then he will get there.
  { id: 's_directly_2', name: 'Standing In', by: 'directly', at: 'sunscorch_oasis', need: { lvl: 25, done: ['s_directly'] },
    offer: ['Forgive me for not bowing. I\'m keeping this noose warm for a gentleman.', 'He promised to be back before they kick the stool out.', 'My orders have faded. A lady in town can read lost addresses.', 'Would you take her the paper? I\'m rather tied up.'],
    yes: 'Free Directly for a moment', no: 'Leave him on duty',
    steps: [
      { do: 'order', things: ['way_noose', 'h_signpost', 'h_stall_red'], where: 'side', rhyme: ['directly', 'Noose first. Then give back my spot in line. The awning goes last.'], label: 'Return the things Directly is holding', then: ['Good heavens. I\'d entirely forgotten I had elbows.'] },
      { do: 'give', who: 'hesper_slant', what: 'a paper, folded very small', label: 'Ask Hesper to recover the address', lines: ['Flatten it against the light. A little flatter.', 'Address is gone. But the writer pressed hard on the sheet above.'] },
      { do: 'letter', from: 'Imprint from a missing order', hand: 'official', text: 'Send nobody. Tell him we\'ve sent a man. Be sure it sounds kind.', then: [['it', 'Hesper snaps her pen. Then she breaks the stool.'], ['hesper_slant', 'A thousand years looking for a job that doesn\'t exist. Those palace bastards!'], ['hesper_slant', 'Tell him a cloud hid the writing. Please.']] },
      { do: 'meet', who: 'directly', label: 'Bring the paper back to Directly', lines: ['That was quick. I\'ve only picked up one goat.', 'Could she make out the address?'] },
      { do: 'choose', title: 'What should Directly hear?', opts: [
        { name: 'Blame the cloud', usual: true, line: 'He\'ll keep searching. Hesper thinks that\'s kinder.', say: ['Ah. The weather does like to interfere.'] },
        { name: 'Read the order aloud', flag: 'directly_told', line: 'Tell him the palace never intended to send a man.', say: [['it', 'He takes the paper back and folds it into a tiny square.'], 'That\'s just like my master. He\'d hate me to worry.'], end: ['Thank you for reading it. Most people blame a cloud.', 'Now, could I trouble you for the noose?'], book: 'I read the order aloud. Directly thanked me, folded the paper and asked the next traveller for directions.' } ] } ],
    home: true, end: ['Did she make out anything at all?', ['hero', 'Just the bit about being kind.'], 'How like him. Would you mind passing me that noose?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Gloves for Holding On', slot: 'gloves', text: 'It will only be for an hour, they said, and gave him the rope. That was in spring.' } },
    hour: 'Whenever someone needs me to take their place.', after: ['I\'m due at the tooth puller\'s for another man. Twice.'], book: 'I blamed the weather. Directly still asks the way while holding an awning, two goats and a place at the gallows.' },

  // The chapel walked off with the bride in it five minutes before the wedding, and the groom has been running after it for thirty-one years.  Leaves: one would like to dance.  A romance, at speed.
  // True: she has sat in the front pew ever since; the priest had just asked whether anybody objects, and died; and nobody has.  Believed: he is a poor old fool, and there will be a skeleton in a veil.
  { id: 's_late', name: 'Late for His Own', by: 'hal_merriday', at: 'sunscorch_oasis', need: { lvl: 29 },
    offer: ['Straighten my collar? I\'m late for my wedding.', 'At five to ten the chapel got up and ran away.', 'It\'s built on a beetle. I can outrun a horse. That thing has six legs.', 'Thirty-one years chasing my bride. Please stop the damn beetle.'],
    yes: 'Stop the wedding beetle', no: 'Let Hal keep chasing',
    steps: [
      { do: 'kill', n: 20, at: 'scarab_hunt', label: 'Cut through the ushers ({n}/{of})', on: ['Mind the ushers. They ask whose side you\'re on, then go for the throat.'] },
      { do: 'guardian', at: 'scarab_hunt', label: 'Defeat the scarab carrying the chapel' },
      { do: 'listen', who: ['clemence_pew', 'hal_merriday'], at: 'scarab_hunt', where: 'end', label: 'Listen at the chapel door', lines: [['it', 'Bones fill the pews. One elderly woman waits under a veil.'], ['clemence_pew', 'You\'re late, Hal.'], ['clemence_pew', 'The organist played a whole week. Mostly on the strength of one elbow.'], ['clemence_pew', 'The priest asked if anyone objected. Then he died.'], ['clemence_pew', 'I\'ve waited in case somebody did.'], ['hal_merriday', 'Well? Any objections?'], ['hero', 'Not a single one.']] } ],
    end: ['Sat beside her at last. First sit-down since breakfast.', ['clemence_pew', 'I watched him from the window. Such a lovely stride.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Collar, Let Out Four Times', slot: 'shoulders', text: 'Every time, he told the tailor that it was wanted for Friday.' } },
    hour: 'Fridays at ten. We\'ll be early for once.', after: ['Looking for a house now. Something with no legs at all.'], book: 'Hal caught his wedding chapel. He and Clemence live by the second well. Sometimes he wakes up to check the house hasn\'t moved.' },

  // ================================================================ from the sand, met elsewhere: to be played today
  // A shy man has come nine hundred miles to collect an evening from a woman, and has lost the table for it.  Leaves: warm.  A love story, laid for two. (Begins the town's rule: at home everybody has one evening a year on which it is their turn to lay a table for the third well. s_supper goes on with it.)
  // True: he does not want her turn at the well made good; he laid it for her six times, in saffron, and it was never for the well; the seventh came up untouched, and something knocked until morning, and he has come to save her life.  Believed: she ran off from a debt and he is the collector.
  { id: 's_evening', name: 'A Table, Laid', by: 'micah_trestle', at: 'forsaken_wilds', need: { lvl: 5 },
    offer: ['Have you seen a dinner table go by? Fully laid, ready to eat?', 'I stopped for directions. Somebody made off with the whole spread.', 'Zahra fled Sunscorch before her turn feeding the well. I\'ve covered for her.', 'This year the well refused. Help me get supper to her in the Hollow.'],
    yes: 'Recover the table', no: 'Let Micah search',
    steps: [
      { do: 'carry', what: 'p_table', name: 'A table, laid', rule: 'whole', where: 'way', to: 'end', label: 'Carry the table without spilling supper', lines: { up: ['Someone ate the bread and left a tooth in payment.'], hurt: ['Gravy overboard!', 'There goes the pie!', 'Hold on to the salt!'], out: ['The table survives. A goblin floats face down in the gravy.'], broken: ['Only kindling and a spoon left. At least the salt survived.'] } },
      { do: 'listen', who: ['folk_zahra', 'micah_trestle'], at: 'herrington_hollow', label: 'Listen to Zahra and Micah in the Hollow', lines: [['folk_zahra', 'Seven years ago it was my turn to feed the well. I ran.'], ['micah_trestle', 'I\'ve laid supper in your place every year. Always saffron.'], ['folk_zahra', 'That\'s a lot of saffron to waste on a hole.'], ['micah_trestle', 'I wasn\'t thinking of the hole.'], ['micah_trestle', 'This time your plate came back full. The knocking lasted till morning.'], ['it', 'Three heads turn towards the Hollow\'s well.'], ['folk_zahra', 'Help me lay a fresh table. I\'ll do it myself.']] },
      { do: 'stay', who: 'folk_bramble', sec: 12, label: 'Lower Zahra\'s supper into the Hollow well', lines: [['folk_bramble', 'Whatever did you give it? The knocking\'s stopped.'], ['folk_zahra', 'My supper. I set the table myself this time.'], ['folk_bramble', 'All those years listening. Never thought it might want a meal.']] } ],
    end: ['Zahra and I shared a plate sitting on the rim.', 'She asked when I\'d be back. Haven\'t found a reason to leave.'],
    pay: { gold: 1, xp: 1, thing: { name: 'For the Bread', slot: 'ring', text: 'A goblin tooth, left on a plate by somebody who had eaten the bread. It was the only thing that they had on them.' } },
    flag: 'table_north', hour: 'Evenings. I always make an extra helping.', after: ['She shifted the pepper sacks for me. Room for two now.'], book: 'Micah stays with Zahra in the Hollow. On quiet evenings they share a plate by the well after lowering its supper.' },

  // Beside a stair that was sealed from the inside stands a sentry box with a cushion in it. Whoever sits down is taken for somebody else.  Leaves: one has met a gentleman, and is worried about him.  A comedy of errands; the first of three.
  // True: he was sent to relieve one man for one hour, lost the address, and relieves everybody he meets instead; a dead sentry can go at last.  Believed: a mad old man with a card.
  // For the last land: this is the first person in the game who says what the hero is climbing towards, and nobody can know it: "You are sitting. Then it is you."
  { id: 's_directly', name: 'Back Directly', by: { thing: 'v_barr_sentrybox', where: 'side', line: 'A card on the sentry box reads "Back Directly".' }, at: 'sealed_sanctuary', need: { lvl: 6 },
    offer: ['Someone\'s fluffed the cushion and tied a neat string round a packed lunch.'],
    yes: 'Wait on the cushion', no: 'Leave the post alone',
    steps: [
      { do: 'stay', who: 'directly', where: 'side', sec: 22, label: 'Sit in the sentry box', lines: [['directly', 'Someone sitting down! At last! I\'ve come to relieve you.'], ['hero', 'I just needed somewhere to sit.'], ['directly', 'Oh. Wrong chair again.'], ['directly', 'My master promised him one hour\'s relief. The address wore off my orders.'], ['directly', '"My man will be with you directly." I\'m Directly. How do you do?']] },
      { do: 'find', what: 'v_barr_roster', where: 'way', as: 'read', label: 'Add Directly to the duty roster', on: [['directly', 'This sentry won\'t leave until he sees my name on the list.']], lines: ['The relief column is blank all the way back to the sealing.'], then: [['hero', 'There. You\'re on duty now.']] },
      { do: 'listen', who: ['sentry_lowe', 'directly'], where: 'way', label: 'Listen as Directly takes the watch', lines: [['sentry_lowe', 'Halt! State your business!'], ['directly', 'Your relief, sir. Whenever you\'re ready.'], ['sentry_lowe', 'You mean I\'m free to go?'], ['sentry_lowe', 'I had plans once. What were they?']], then: [['it', 'Six steps later, the sentry sits down and collapses into a beltful of bones.'], ['it', 'Directly folds the uniform along its creases and gathers up the rest.']] } ],
    end: [['directly', 'I kept his post an hour. Swept up what was left of him, too.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Whistle, Never Blown', slot: 'amulet', text: 'He was to blow it if his relief did not come. He had not liked to make a fuss.' } },
    flag: 'directly_sent', who: 'directly', hour: 'An hour. My master was very specific about that.', after: [['it', 'The sentry box is spotless. The lunch and cushion have moved on.']], book: 'Directly can\'t find the man he was sent to relieve. Until he does, he\'s taking an hour of everyone else\'s watch.' },

  // An astronomer has drawn everywhere the hero has walked, and it is very nearly a goose.  Leaves: one looks up, on the way home.  A quarrel between two old scholars, and then something else.
  // The joke that everybody makes about such a drawing is made in the first minute and is then out of the way.
  // True: it is a hand, and it is waving; at whoever is looking; and in thirty years nothing up there has ever waved at him.  Believed: it is a joke about a goose.
  // (The night on which the red point did not move is the one on the altar, STORY 3.13. He takes it for a dirty glass. Nobody is to explain it here.)
  { id: 's_goose', name: 'Very Nearly a Goose', by: 'isidore_plumb', at: 'moonlit_necropolis', need: { lvl: 8 },
    offer: ['You! Move a bit to the left. You\'re ruining the picture.', 'A red star on our dome traces your steps. I draw the line.', 'Last month you drew a magnificent cock. We keep that one facing the wall.', 'This month\'s nearly a goose. Would you walk me a beak?'],
    yes: 'Trace the missing beak', no: 'Hold still',
    steps: [
      { do: 'order', things: ['t_angel_statue', 'p_throne', 'v_marker', 'p_cairn'], where: 'side', wrong: 'grave_lord:1', rhyme: ['isidore_plumb', 'Angel to throne, throne to post, then finish at the pile of stones.'], label: 'Walk Isidore\'s route in order', then: ['That\'s a fine beak! Odd little fingernail on the end, though.'] },
      { do: 'wait', places: 1, label: 'Finish one area while Isidore draws' },
      { do: 'find', what: 'l_scroll', at: 'herrington_hollow', as: 'read', label: 'Inspect the drawing in the Hollow', lines: ['One red line traces your travels. Five long shapes spread from the centre.'] },
      { do: 'listen', who: ['isidore_plumb', 'dorothea_quadrant'], at: 'herrington_hollow', label: 'Hear what the astronomers make of it', lines: [['isidore_plumb', 'There\'s the neck. There\'s a wing. Clearly a goose.'], ['dorothea_quadrant', 'Show me a goose with a thumb, Isidore.'], ['isidore_plumb', 'The star stopped all night once. I spent hours polishing the glass.'], ['dorothea_quadrant', 'It\'s a hand. See the palm? Hold yours like this.'], ['isidore_plumb', 'Why would anybody hold it up like that?'], ['dorothea_quadrant', 'It\'s waving at us, you fool.']] } ],
    end: ['Thirty years watching the sky and that\'s the first hello I\'ve had.', 'I waved back. Seemed rude to leave you hanging.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Very Nearly a Map', slot: 'offhand', text: 'Everywhere that you have been, in one red line. In the corner somebody has written: beak to follow.' } },
    hour: 'Clear nights. Dorothea covers the cloudy ones.', after: ['A little left at the next corner, if you please. Artistic reasons.'], book: 'My trail across Isidore\'s dome drew a waving hand. On clear nights he waves back.' },

  // Ten kings share one crown; each has secretly had it copied; and the man who runs the errand has put all eleven down together.  Leaves: one counts one's change.  A farce with a good last door.
  // True: the crown that he brought was a copy as well, from the last time that a nervous man was sent; and the first one was brass, and they knelt to it all the same. Nobody has the crown. Nobody ever had.  Believed: one of the eleven is real, and can be told.
  { id: 's_crowns', name: 'Ten Orders for One Crown', by: 'toby_carat', at: 'infernal_forge', need: { lvl: 40 },
    offer: ['Keep this quiet. I\'m here on royal business for one of the ten kings.', 'He wants a copy of the crown for the days he can\'t wear it.', { if: 's_directly_3', who: 'toby_carat', say: 'Heard you put them all to bed. They got up to check who went first.' }, 'The other nine had exactly the same brilliant idea.', 'I put all eleven down together. Which one\'s the original?'],
    yes: 'Test the crowns', no: 'Pick one at random',
    steps: [
      { do: 'find', what: 'p_pitcrown', n: 3, where: 'gate', as: 'turn', label: 'Inspect the crown linings ({n}/{of})', lines: ['One owner engraved inside. "The Last King."', 'Different handwriting. Same proud claim to be last.', 'This one claims the honour twice.'] },
      { do: 'slay', where: 'way', foe: 'slag_giant', name: 'He Who Knows What You Are Worth', size: 1.4, trait: 'grows', label: 'Kill the appraiser for his touchstone', on: ['Gold leaves a mark on the touchstone. Unfortunately that brute swallowed it.'], rise: 'Copper. Tin. Now you. Hold still while I bite!', fall: 'But I was solid gold... wasn\'t I?', then: [['it', 'You find the stone a long way down. It takes two good wipes.']] },
      { do: 'give', who: 'mother_ferrule', what: 'the best of the eleven', label: 'Ask Mother Ferrule to test the crowns', lines: ['Eleven black streaks. All copies. I made the one you brought in.', 'Four centuries ago. Nervous little man with ten orders. Ring a bell?', ['hero', 'What about the very first crown?'], 'Brass. They couldn\'t afford gold. Everybody knelt anyway.'] } ],
    end: ['Sent one to each king. All ten believe they got the original.', 'I tried the spare on. Caught myself standing up straighter.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Eleventh Crown', slot: 'helm', text: 'It is brass. When it was carried in, everybody stood up.' } },
    flag: 'crown_each', hour: 'Nights. Please keep the other nine out of this.', after: ['One crown apiece and blessed silence. Worth every ounce of brass.'], book: 'All ten kings believe they own the real crown. Toby Carat has the eleventh, which is just as real.' },

  // A lad from the desert wants a block of ice with nobody in it, for his grandmother, who has sold water all her life and never seen it hard.  Leaves: gooseflesh, and a warm hand on it.  A ghost story for a kitchen.
  // True: the clear one has a last breath in it, and when it melts on her tongue it asks something.  Believed: in the Frozen Ossuary there is one block without anybody.
  { id: 's_ice', name: 'With Nobody in It', by: 'wim_dipper', at: 'frozen_ossuary', need: { lvl: 42 },
    offer: ['Frozen man. Frozen couple. Frozen foot. Doesn\'t anybody sell plain ice?', 'Last breaths freeze in these blocks. The words freeze too.', 'I need a clear one for my grandmother, Dessa.', 'Sixty years selling water and she\'s never seen it solid.'],
    yes: 'Find an empty block', no: 'Leave the ice alone',
    steps: [
      { do: 'find', what: 'p_ice_a', n: 3, as: 'touch', label: 'Search for clear ice ({n}/{of})', lines: [['wim_dipper', 'That one winked at me. Might just be a drip.'], 'Two men look equally surprised to be sharing a block.', 'Clear ice. Just one trapped bubble the size of a plum.'] },
      { do: 'carry', what: 'p_ice_b', name: 'A block with nobody in it', rule: 'asleep', where: 'side', to: 'end', label: 'Carry the ice without waking it', lines: { up: ['The bubble gives off a little heat through the ice.'], hurt: ['Something stirs in the bubble.', 'The other blocks stir in reply.', 'A sleepy voice mumbles inside.'], out: ['The block reaches Wim intact. It snores.'] } },
      { do: 'wait', places: 2, on: [['wim_dipper', 'Wrapped it in my best coat. See you at the oasis!']], label: 'Finish two areas while Wim heads south' } ],
    end: ['By the time I got home I had one frozen bubble left.', 'Gran put it on her tongue. A voice asked, "Is it over yet?"', 'She said, "Yes, love. You can rest now."'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Better Coat', slot: 'chest', text: 'He had two. He ran home in the thin one, because the ice had the other.' } },
    hour: 'Before sunrise. I learnt that carrying ice.', after: ['Gran listens to every cup before she sells a drop.'], book: 'Wim brought Dessa her first taste of ice. The last breath inside it finally got an answer.' },

  // ================================================================ the roads of the land
  // The First Camel has knelt over the road for a thousand years because he was told to stay, and nobody knows the word that lets him up.  Leaves: one wants to have a dog.  An old story about a dog, eight metres high.
  // True: the word is Good. His man went ahead to look, turned back, and died with it in his hand.  Believed: something terrible is tied up here, and one had better not wake it. (It is terrible. It is pleased.)
  // The lair is first_camel: a dune valley, the leash hanging; he gets up, and is a whole mountain of bones that is overjoyed: leaps, rolls, shakes himself, fetches a wrecked cart and drops it on you. Nothing he does is meant ill. At the end he does not die, he is tired, and lies down on his side.
  { id: 's_button', name: 'Told to Stay', by: { thing: 'p_leashpost', where: 'way', line: 'A leash stretches from a wooden post to a collar high as a church.' }, at: 'caravan_road', need: { lvl: 24 },
    offer: ['A brass tag reads "Button. Stay until I give the word."', 'A thousand years of sand have piled up around his knees.'],
    yes: 'Find the word for Button', no: 'Let him rest',
    steps: [
      { do: 'meet', who: 'ruda_hock', where: 'gate', label: 'Ask Ruda how to release the camel', lines: ['Been dead for ages. I\'m a camel surgeon. I checked.', 'A sneeze would snap that lead. He\'s staying because he was told.', 'His master went ahead with the word that\'ll set him free.'] },
      { do: 'find', what: 'v_bones', where: 'far', as: 'read', label: 'Search the road for Button\'s master', lines: ['A man\'s bones face the tethering post. He died coming back.'], then: [['it', 'His fist holds one word on a scrap of paper. "Good."']] },
      { do: 'lair', lair: 'first_camel', where: 'way', label: 'Enter the First Camel\'s lair and free him', on: [['ruda_hock', 'Stand well back before you say it. He gets excited.']] } ],
    end: [['ruda_hock', 'He took a little run. Remember that hill we used to have?'], ['ruda_hock', 'Fetched me a merchant. Wagged his tail till I said, "Drop it!"'], ['ruda_hock', 'See him lying on his side? He\'s finally stopped waiting.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Tag That Says Button', slot: 'amulet', text: 'The collar that it hung on would go round a house. On the back, in a small hand: he likes his nose rubbed.' } },
    who: 'ruda_hock', hour: 'Early mornings. Camels keep their own hours.', after: [['ruda_hock', 'Tell him he\'s good when you pass. A little praise goes a long way.']], book: 'A thousand years after his master left, Button heard the word that freed him. The caravans pass a sleeping camel now.' },

  // Across a gorge live two old friends, each of whom insists on owing the other a copper, and the man who carried it last lies on the bridge.  Leaves: a bad taste, and a laugh one is not proud of.  A comedy of manners with eleven dead.
  // True: they have sent the same coin to and fro for years, and never asked what became of whoever took it. Either the hero lies, and the friendship is over and so is the dying; or he runs back, and both go on.  Believed: a debt can be brought across and settled.
  { id: 's_purse', name: 'No, I Insist', by: { thing: 'v_satchel', where: 'way', line: 'A corpse by the bridge holds out a purse to anyone passing.' }, at: 'red_canyon_tombs', need: { lvl: 27 },
    offer: ['A tag reads "To Linus. Let me settle my debt. Mungo."', 'Below it, "To Mungo. No, I insist. Linus." Eleven crossings in all.'],
    yes: 'Carry the purse', no: 'Leave the coin alone',
    steps: [
      { do: 'meet', who: 'mungo_dale', where: 'way', label: 'Give Mungo the purse', lines: ['Linus sent it back? Bless him. I can\'t possibly accept.', 'He thinks he owes me when it\'s plainly the other way round.', 'Take it across, would you? Last courier\'s taking forever.'] },
      { do: 'follow', label: 'Trace the couriers\' path to Linus', signs: [['v_bones', 'The tenth courier had tucked the purse beneath his hat against the rain.'], ['v_bones', 'The seventh wrote his wife\'s address on his sleeve.'], ['v_bones', 'The first fell furthest. More of the bridge was standing then.']], then: [['it', 'Inside the purse lies a single copper.']] },
      { do: 'meet', who: 'linus_coll', where: 'far', label: 'Speak to Linus across the gorge', lines: ['What\'s this? Mungo won\'t accept it? Then send it straight back!'] },
      { do: 'choose', title: 'Eleven dead over one copper', opts: [
        { name: 'Tell each the other kept it', line: 'End the friendship with two lies. Nobody else has to cross.', usual: true, say: [['linus_coll', 'You mean Mungo took my money after all?'], ['linus_coll', 'Well. I thought I knew my friend.']] },
        { name: 'Carry the coin back', line: 'Keep their friendship alive and risk a twelfth crossing.', steps: [{ do: 'carry', what: 'v_satchel', name: 'One copper', rule: 'whole', where: 'far', to: 'end', label: 'Cross the gorge with the purse intact', lines: { up: ['Eleven sound planks, one rope and a very long drop.'], hurt: ['Make that ten planks.', 'There goes the good one.', 'Trust in rope.'], out: ['Mungo waves you over. He\'s already writing the return address.'] } }], end: [['mungo_dale', 'Dear old Linus. Can\'t let him pay. You\'ll take it back?'], ['hero', 'Eleven dead couriers. I\'m number twelve.'], ['mungo_dale', 'Really? Nobody mentioned it. Off you go, then!']], book: 'Mungo and Linus are still fast friends. Another courier is making ready to cross the bridge.' } ] } ],
    end: [['mungo_dale', 'Linus accepted it? After everything I\'ve done for him?'], ['mungo_dale', 'Then tell him... no. Don\'t tell him anything.']],
    pay: { gold: 1, xp: 1, thing: { name: 'One Copper, With Thanks', slot: 'ring', text: 'Twelve people have carried it. In a good year it buys a mouthful of water.' } },
    who: 'mungo_dale', hour: 'Any time Linus isn\'t on duty.', after: [['it', 'Two closed doors face each other across the gorge.']], book: 'I told each man the other kept the coin. They won\'t speak to each other. Nobody else has fallen from the bridge.' },

  // A woman wants her husband to stop standing in the salt and come home.  Leaves: one's own footsteps are very loud for a while.  A marriage, and a ghost who has not been told.
  // One walks beside her first and sees it in the water; then one is told.
  // True: she died fetching help and came back all the same; he has seen that the water does not move when she walks, and stays so that she has somebody to be cross with.  Believed: he is stubborn, and will die of it.
  { id: 's_rings', name: 'Up to His Knees', by: 'letty_skerritt', at: 'salt_flats', need: { lvl: 27 },
    offer: ['I told Barty to wait here. I didn\'t tell him to grow roots.', 'The salt\'s up to his knees. Already ate his toes.', 'Four years shouting at him to come home. He just stares at my feet.', 'Take me to him. You\'ll need to hold me back.'],
    yes: 'Escort Letty to Barty', no: 'Stay clear of the row',
    steps: [
      { do: 'lead', who: 'letty_skerritt', where: 'gate', to: 'end', label: 'Walk beside Letty across the flats', lines: { up: ['I\'ll haul him up by his ears. He won\'t miss those.'], on: [['it', 'Ripples spread from your boots. Letty\'s steps make none.'], 'A little space, please. I\'m a married woman.', ['it', 'Now the water ripples on both sides. Every ring is yours.']], fear: 'Keep that muck off my skirts!', out: ['Up to his belt now! BARTY!'] } },
      { do: 'meet', who: 'barty_skerritt', where: 'end', label: 'Speak to Barty in the salt', lines: ['Hello, love. Heard you coming a mile away.', ['it', 'While Letty straightens her bonnet, Barty leans close.'], 'She died going for help. Came back anyway.', 'If I leave, who\'ll she tell off? Let her think I hear her feet.'] } ],
    end: ['He heard me coming. Been four years since he said that.', 'Still gave him a good earful.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots for Two', slot: 'boots', text: 'In shallow water they sound like a second pair. She thinks that it is hers.' } },
    who: 'barty_skerritt', hour: 'Any hour. I looked down. I know where I\'m staying.', after: ['Salt\'s holding him straight for once. It\'s quite becoming.'], book: 'The salt rises round Barty. Every evening he waits to hear his wife scold him, and pretends her footsteps still make a splash.' },

  // A man counts every tick of the crater and dares not sleep, because nobody knows what happens if one is missed.  Leaves: one lies awake.  A small trial, in which the hero is the witness.
  // True: the hero loses count in the fight, and it ticks all the same.  Believed: he is mad; or else he is all that holds it.
  { id: 's_tick', name: 'Eleven Million and Six', by: 'perkin_dozen', at: 'black_glass', need: { lvl: 30 },
    offer: ['Eleven million and six. Quick, before the next tick.', 'I\'m counting the rings under this glass. Afraid they\'ll stop if I do.', 'And seven. No sleep since spring. Bit a man around four million.', 'Can you take over for a minute?'],
    yes: 'Take over the count', no: 'Leave Perkin counting',
    steps: [
      { do: 'hold', what: 'h_sacks', sec: 45, where: 'gate', label: 'Guard Perkin and count the rings', lines: [['perkin_dozen', 'Eight. Your turn. Quietly, please.'], ['perkin_dozen', 'Mmm... carry the one...'], ['perkin_dozen', 'What? How far did you get?']], then: [['hero', 'Lost count when the fighting started.'], ['it', 'Another ring spreads beneath the glass. Then another. It never stopped.']] },
      { do: 'choose', title: 'Perkin needs the next number', lines: [['perkin_dozen', 'Quick! What number are we on?']], opts: [
        { name: 'Give him a number', line: 'He\'ll carry on counting. Sleep has to wait.', usual: true, flag: 'perkin_counts', say: [['perkin_dozen', 'Twenty-nine, thirty... I\'ve got it.']] },
        { name: 'Tell him it kept ticking', line: 'He can put an end to months of counting.', flag: 'perkin_told', say: [['perkin_dozen', 'They kept going without me?'], ['perkin_dozen', 'All those months?'], ['perkin_dozen', 'Then what did I do it for?']], end: ['I lay down and listened to it tick all by itself.', 'I count birds now. Haven\'t seen one yet. Bliss.'], hour: 'Any time. Please don\'t make me count the hours.', book: 'Perkin sleeps ten hours at a stretch. When he wakes he checks on the rings, the way a parent checks a sleeping child.' } ] } ],
    end: ['Ninety... ninety-one. Go on. I\'ve got it from here.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Next Number', slot: 'ring', text: 'He wrote it down for you, in case he should die in between.' } },
    hour: 'Every hour. Someone has to keep count.', after: ['You hear the ticking too? Thank God.'], book: 'I gave Perkin a number to start from. He\'s still counting and still waiting for someone to take over.' },

  // Seven pupils have written down the song of the dune as far as the last note, which is where the lightning strikes; somebody who gets up again could hear it to the end.  Leaves: one waits for something.  A music lesson, and a horror story.
  // True: the last note is a breath, drawn in. It has not been singing. It has been getting ready to.  Believed: the song has an end, and it is a beautiful one.
  { id: 's_note', name: 'The Last Bar Is Empty', by: { thing: 'l_scroll', where: 'side', line: 'A scorched sheet of music lies open at an empty final bar.' }, at: 'storm_sands', need: { lvl: 31 },
    offer: ['Beside it, two shoes turned to glass.', 'One line on the back reads "Two more beats and I\'ll have the ending."'],
    yes: 'Learn the missing notes', no: 'Leave the sheet',
    steps: [
      { do: 'meet', who: 'philippa_stave', where: 'gate', label: 'Show Philippa the burnt music', lines: [['philippa_stave', 'Edmund\'s hand. He always rushed the last bar.'], ['philippa_stave', 'The dune sings just before lightning strikes. The bolt lands on the final note.'], ['philippa_stave', 'Seven pupils tried to write it down. Seven sheets ending in exactly that gap.'], ['philippa_stave', 'Harriet asked if there was a repeat. Unfortunately, yes.'], ['philippa_stave', 'I hear you can get back up after dying.'], ['hero', 'So far, yes.']] },
      { do: 'hold', what: 'v_markstone', sec: 30, where: 'way', label: 'Hold your ground through the final note', lines: ['A deep hum climbs the soles of your boots.', 'The pitch rises. Your teeth sing along.', 'White light. Sand against your back. One great intake of breath.'] },
      { do: 'give', who: 'philippa_stave', what: 'the last note', where: 'gate', label: 'Give Philippa the ending', lines: [['philippa_stave', 'Well? Sing the last note for me.'], ['hero', 'There wasn\'t a note. It drew breath.'], ['philippa_stave', 'Drew breath? Inwards?'], ['philippa_stave', 'Then the whole thing was just the preparation.']] } ],
    end: [['philippa_stave', 'I\'ve told my seven pupils. Still out there in glass, pencils poised.'], ['philippa_stave', 'Bring me a fresh page. The song\'s about to start.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Glass Shoes', slot: 'boots', text: 'Edmund always rushed. In these he stood quite still, right to the end.' } },
    who: 'philippa_stave', hour: 'After a storm. You can hear everything then.', after: [['philippa_stave', 'Listen carefully. It still hasn\'t breathed out.']], book: 'The last note was a breath drawn in. Philippa sits at the edge of the Storm Sands waiting to hear the first real note.' },

  // Ten kings have each asked an old servant, in confidence, to stand in for them; and at last somebody stands in for him.  Leaves: a lump in the throat that is still there in the last land.  The end of a chain of three, and the beginning of something. (STORY 8, The Sultan Who Sent Somebody.)
  // True: he knew from the first day that nobody was to be sent. There was only him in the room, so he went.  Believed: he is simple, and has been lied to.
  { id: 's_directly_3', name: 'Only Me in the Room', by: 'directly', at: 'throne_of_ten', need: { lvl: 32, done: ['s_directly_2'] },
    offer: ['All ten kings have privately asked me to take their place.', 'They\'re exhausted. Each wants the others to lie down first.', 'Help me put all ten to bed at once, would you?', 'I\'ve promised them an hour. That\'s all I can spare.'],
    yes: 'Face the ten kings', no: 'Let them wait',
    steps: [
      { do: 'guardian', label: 'Defeat the guardian of the ten kings' },
      { do: 'stay', who: 'directly', where: 'end', sec: 26, label: 'Take Directly\'s place at the sundial', lines: [['directly', 'The sundial broke. I stand here so the kings can measure their hour.'], ['hero', 'Sit down, Directly. I\'ll cast the shadow.'], ['directly', 'Oh. Nobody\'s ever offered before.'], { ifnot: 'directly_told', who: 'directly', say: 'I knew what those orders said. I held the lamp while he wrote them.' }, { if: 'directly_told', who: 'directly', say: 'I knew every word you read me. I was there holding the lamp.' }, ['directly', 'He promised to send someone. I looked around. We were alone.'], ['directly', 'So I packed my lunch and went.']], then: [['it', 'Directly unwraps his packed lunch. For the first time he eats half of it.']] } ],
    end: ['One tooth left. I\'ve been to the tooth puller for seven other men.', 'I could manage the egg. But that belongs to the gentleman who\'s waiting.', 'There\'s the hour gone. Thank you. I must find him.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The String from a Packed Lunch', slot: 'ring', text: 'She had tied it in a bow, so that it would come undone quickly. It was only to be for an hour.' } },
    flag: 'directly_knew', hour: 'Whichever hour the gentleman most needs to get up and stretch.', after: ['Tried another door today. Lovely people. Wrong address.'], book: 'Directly knew nobody had been sent. That\'s why he went himself. He\'s still carrying the cushion, half his lunch and an egg.' },
];
