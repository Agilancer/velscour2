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
    say: ['A copper the mouthful. Twopence if nobody has had it before.', 'From the third well I do not sell. It has a customer.', 'My grandson has gone for hard water. He will believe anything.'], model: 'folk_hilda', is: 'npc_alchemist' },
  hendry_fuller: { name: 'Hendry Fuller', job: 'Has something for the water seller', look: 'man of fifty burnt black by the sun, neat rags, a slate round his neck, lips pressed shut, both cheeks as round as apples', k: 'worker', act: ['stand', 'wave'],
    say: ['Good evening! Good evening. I have twenty-two years of them.', 'Somebody told me a joke, out there. I laughed yesterday. It had kept.'], model: 'folk_cael' },
  merle_tamarisk: { name: 'Merle Tamarisk', job: 'Buys bones back from the road', look: 'broad woman of sixty in a hide skirt, sleeves rolled, wire and pliers in her belt, a man of bones hung over one shoulder like washing', k: 'worker', act: ['fit', 'stand'],
    say: ['That is a knee. He had two. I have five.', 'One part never turned up. I cannot say that I looked for long.', 'Things come up clean from the third well. I have thought of sending him.'], model: 'folk_bramble' },
  vetch_amory: { name: 'Vetch Amory', job: 'Glass, ground fine', look: 'thin man of forty, leather apron white with glass dust, a patch over the left eye, the right one red from want of sleep', k: 'worker', act: ['polish', 'peer'],
    say: ['A good glass shows what is there. I make them a little worse now.', 'Do not lean over the third well. One of us is enough.'], model: 'npc_socket', is: 'npc_gems' },
  neville_noon: { name: 'Neville Noon', job: 'Shade, by the hour', look: 'stout man of seventy in a striped coat, twelve furled parasols on his back like quills, ink on his fingers; he always stands in the sun himself', k: 'merchant', act: ['count', 'talk'],
    say: ['That is not shade. That is next to shade. Half price.', 'I peel. The long strips I put by. They are good for tying things.'], model: 'folk_tomas' },
  obed_rest: { name: 'Obed Rest', job: 'Gravedigger, nothing to do', look: 'big slow man of forty-five, clean hands, sand to the knees, a spade worn as thin as a spoon, a towel over one arm', k: 'worker', act: ['stand', 'chop'],
    say: ['I lay them down whole. They get up in whatever order it comes.', 'I wash them in Dessa\'s water. She asks for it back.', 'The third well is deeper. I do not like it. Somebody is showing off.'], model: 'folk_dain' },
  hesper_slant: { name: 'Hesper Slant', job: 'Reads pegs, one hour a day', look: 'lean woman of fifty-five, hair cropped on the left so that it throws no shade, wax tablets at her belt, one cheek burnt and the other pale', k: 'merchant', act: ['read', 'peer2'],
    say: ['You are in my light. I have one hour. I have bitten people for less.', 'The third well has pegs round it. I never have the light. I say.'], model: 'folk_marta' },
  prosper_stint: { name: 'Prosper Stint', job: 'Keeps the ledger of the market', look: 'narrow man of fifty buttoned to the chin in all that heat, a ledger chained to his wrist, a reed pen behind each ear', k: 'merchant', act: ['count', 'read'],
    say: ['Fingers I enter under losses. Only the thumbs go under tools.', 'The third well is under sundries.'], model: 'folk_quill', is: 'npc_captain' },
  hal_merriday: { name: 'Hal Merriday', job: 'Getting married', look: 'wiry man of sixty with the legs of a runner, a wine-red wedding coat let out with four different cloths, sandals worn through, a dry flower in the buttonhole', k: 'worker', act: ['stand', 'wave'],
    say: ['It will be Friday. It is always going to be Friday.', 'Our wedding supper went down the third well. It was getting cold.'], model: 'npc_gamble' },
  clemence_pew: { name: 'Clemence Pew', job: 'Waiting, in the front row', look: 'woman of fifty-nine in a veil gone yellow, upright in a pew among bones, a bag on her knees with both hands on it', k: 'old', act: ['sit'],
    say: ['I kept his place. People would have sat in it.', 'I sweated clean through this veil, the first summer. Now it stands up alone.'], model: 'folk_agnes' },
  // ---- the man who was sent
  directly: { name: 'Directly', job: 'Sent by somebody', look: 'old servant, thin and very upright, white gloves gone grey, a cushion under one arm, a small lunch tied up with string, a folded paper in the breast pocket; he dusts a thing before he sits on it', k: 'old', act: ['stand', 'peer2'],
    say: ['Forgive me. You would not happen to be waiting for somebody?', 'It was only to be the hour. I am so sorry to be late.'], model: 'folk_perrin' },
  sentry_lowe: { name: 'Sentry Lowe', job: 'Has not been relieved', look: 'dead soldier in a kettle helmet, candle wax on the brim, at attention more from habit than from muscle', k: 'guard', act: ['stand'],
    say: ['Nobody passes. Nobody has tried.', 'I could do with a sit.'], model: 'folk_gorm' },
  // ---- from the sand, and met elsewhere
  // ---- at the wheel of the third well. Which of the two one meets depends on what became of the eye.
  ansel_kept: { name: 'Ansel Crank', job: 'Works the third well', look: 'short wide man of fifty with enormous forearms, wool in both ears, who never once turns his back on the wheel', k: 'worker', act: ['stand', 'talk'],
    say: ['I sit up with Vetch now. He watches the well. I do not ask.', 'It took the bucket on Sunday. Vetch said: let go. So I let go.'], model: 'folk_ferris' },
  ansel_blind: { name: 'Ansel Crank', job: 'Works the third well, and whistles', look: 'the same man, paler, whistling', k: 'worker', act: ['peer2', 'stand'],
    say: ['Nobody looks down there for me now. So I whistle.', 'I whistle at the well while I work. Last night it had learnt the tune.'], model: 'folk_ferris' },
  micah_trestle: { name: 'Micah Trestle', job: 'Lays tables', look: 'big shy man of forty with a folding table on his back like a shell, a napkin over one shoulder; he combs his beard before he speaks', k: 'worker', act: ['sit', 'despair'],
    say: ['I am no trouble. I have brought my own table. I had.', 'At home we lay one every evening. I could not say who for.'], model: 'folk_ulf' },
  isidore_plumb: { name: 'Isidore Plumb', job: 'Draws a red point', look: 'round old man with a chart unrolled down his front like a bib, red ink on his nose, a lantern on his hat', k: 'old', act: ['peer2', 'point'],
    say: ['You are early. On the paper you are not here yet.', 'Do not cross your own line, if you can help it. It smudges.'], model: 'folk_zebulon' },
  dorothea_quadrant: { name: 'Dorothea Quadrant', job: 'Does the cloudy nights', look: 'small old woman with a folding rule and two pairs of spectacles, who never looks up', k: 'old', act: ['read', 'argue'],
    say: ['He looks at the stars. I look at him. One of us has to.', 'I kept last month\'s. It is very well observed.'], model: 'npc_alchemist' },
  toby_carat: { name: 'Toby Carat', job: 'Runs errands for a king', look: 'plump young man with too many rings, holding a clinking sack shut with both hands, forever looking behind him', k: 'merchant', act: ['peer2', 'stand'],
    say: ['I am not here.', 'If anybody asks, it is turnips.'], model: 'npc_gems' },
  mother_ferrule: { name: 'Mother Ferrule', job: 'Gilds. Has for a long while', look: 'old woman of the forge in leather to the chin, gold leaf in every wrinkle, two fingers short', k: 'worker', act: ['polish', 'talk'],
    say: ['Gold is thin. That is the use of it.', 'I have made one too many of most things.'], model: 'folk_greta' },
  wim_dipper: { name: 'Wim Dipper', job: 'Fetching ice', look: 'lanky lad of seventeen from the south in two coats, one over the other, blue nose, a wet sack over his shoulder', k: 'worker', act: ['peer', 'warm'],
    say: ['It was as big as me when I set out. It always is.', 'Where I come from they think that it is a story. Hard water.'], model: 'folk_finn' },
  // ---- at the gates and on the roads of the land
  ruda_hock: { name: 'Ruda Hock', job: 'Camel surgeon', look: 'stocky woman of forty, arms bare to the shoulder, a needle as long as a hand behind one ear, tar on everything', k: 'worker', act: ['warm', 'stand'],
    say: ['It is one stitch. The last one did not complain. He was a camel.', 'A camel spat in my mouth at noon. I said thank you.'], model: 'folk_rowena', is: 'npc_socket' },
  private_hobb: { name: 'Private Hobb', job: 'On the noon watch', look: 'legionary dead for a thousand years and dried brown, scale shirt, tall shield, one hand over his eyes; his shadow is a spot between his boots', k: 'guard', act: ['stand', 'peer2'],
    say: ['All quiet. My nose came off at noon. It is still noon.', 'It is a good post. It gets the sun.'], model: 'folk_hale' },
  ada_winnow: { name: 'Ada Winnow', job: 'Holds a parasol', look: 'woman of seventy, brown and dry as a date, a faded striped parasol held out at arm length over a block of amber and never over herself; the right arm is twice as thick as the left', k: 'old', act: ['stand'],
    say: ['Neville has sent a chair, and a boy, and a bill for the chair.', 'Go round by the other side, would you? He is looking that way.'], model: 'folk_agatha' },
  ada_free: { name: 'Ada Winnow', job: 'Sits in the sun', look: 'the same woman without the parasol, both arms hanging', k: 'old', act: ['sit', 'stand'],
    say: ['He told me to move. So I have moved. It is nice here.', 'I never know where to put my arms.'], model: 'folk_agatha' },
  col_winnow: { name: 'Col Winnow', job: 'Nineteen', look: 'boy of nineteen in a drover shirt, both arms thrown out, mouth open in a shout, set in honey-coloured amber; from behind one sees the tooth of something very large', k: 'worker', act: ['stand'],
    say: ['Look out!', 'Behind you!'], model: 'folk_finn' },
  letty_skerritt: { name: 'Letty Skerritt', job: 'Married to that one there', look: 'woman of fifty in a good bonnet, a basket on her arm, dry to the hem; she stands in a finger of water, and the water has not noticed', k: 'worker', act: ['stand', 'argue'],
    say: ['I only went for help. Four years, you great lump!', 'It was further than it looked. Everything is, here.'], model: 'folk_nell' },
  barty_skerritt: { name: 'Barty Skerritt', job: 'Said that he would wait', look: 'man of fifty-five, hat held in both hands, white salt in steps from his boots to his knees, and later to his belt', k: 'worker', act: ['stand'],
    say: ['I said that I would wait here.', 'It is quite comfortable. Below the knee I have no opinion.'], model: 'folk_ferris' },
  perkin_dozen: { name: 'Perkin Dozen', job: 'Counting', look: 'small unshaven man, eyes like two holes in a cloth, a knotted rope that runs off behind him out of sight, lips always moving', k: 'worker', act: ['count'],
    say: ['...and four. I go between two ticks. It has made me very quick.', '...and five. That was a good one.'], model: 'folk_tobin' },
  perkin_slept: { name: 'Perkin Dozen', job: 'Not counting', look: 'the same man shaved, and without the rope', k: 'worker', act: ['sit', 'stand'],
    say: ['Ten hours. I dreamt that somebody else was doing it.', 'I went back to look. It has not missed me.'], model: 'folk_tobin' },
  mungo_dale: { name: 'Mungo Dale', job: 'Owes Linus a copper', look: 'old gentleman in a quilted green gown in the painted doorway of a tomb, waving a handkerchief across the gorge', k: 'old', act: ['wave', 'stand'],
    say: ['I owe him. It is the one thing that I am sure of.', 'There is Linus. Wave, would you? I would not like him to think.'], model: 'folk_halric' },
  linus_coll: { name: 'Linus Coll', job: 'Owes Mungo a copper', look: 'old gentleman in the same gown in red, in the doorway opposite', k: 'old', act: ['wave', 'stand'],
    say: ['Mungo has lit his lamp. He always lights it first. It is too much.', 'He waved twice this morning. I have had to wave three times.'], model: 'folk_tomas' },
  philippa_stave: { name: 'Philippa Stave', job: 'Teaches music', look: 'straight-backed woman of sixty, copper pins in her hair, a baton, seven singed sheets pinned to her coat', k: 'old', act: ['stand', 'listen'],
    say: ['Do not hum. It hears that, and goes up.', 'Lucas came in too early. He is all over that dune. Four out of ten.'], model: 'folk_ysabet' },
  king_of_dusk: { name: 'The King of Dusk', job: 'The last of the ten', look: 'one of the Ten, dried and royal, a head taller than anybody, a tail of dressed stone over one shoulder that he carries as if it were a train', k: 'royal', act: ['stand', 'talk'],
    say: ['I am the last, you know. There is a draught. It goes through me.', 'The others will be going any moment. I am only waiting for them.'], model: 'folk_halric' },
  king_of_dawn: { name: 'The King of First Light', job: 'The last of the ten, he says', look: 'one of the Ten, half of him a pillar of rose-coloured salt, one hand always a little raised, as if to let somebody go first', k: 'royal', act: ['stand', 'talk'],
    say: ['Forgive me if I do not get up. I am the last.', 'He means well, the other one. He believes that it is he.'], model: 'folk_edric' },
  // ---- nothing is wanted of the hero here. They are only there, and one is glad of it
  soft_piran: { name: 'Soft Piran', job: 'Waits for news of his bones', look: 'man of fifty without a bone in him, folded in a laundry basket with his hat on top, very clean', k: 'worker', act: ['sit'],
    say: ['Mine went home without me. There was no quarrel. They just got up.', 'I do not want them back. I want to know that they are warm.', 'Could you turn me over? Thank you. I like to see who is coming.'], model: 'folk_quill' },
  gil_foremost: { name: 'Gil Foremost', job: 'Leads the blind', look: 'first of a row in white veils, one hand out before him, another man holding on to his coat', k: 'church', act: ['stand', 'talk'],
    say: ['Do not tell the others, but I cannot see either.', 'They hold on so nicely. I do not like to say.'], model: 'folk_cael' },
  will_hindmost: { name: 'Will Hindmost', job: 'Walks last', look: 'last of the same row, veil pushed up on his forehead, a fistful of the coat in front', k: 'church', act: ['stand', 'peer2'],
    say: ['I can see, you know. I steer him from back here, by the coat.', 'Do not tell him. He is so proud of it.'], model: 'folk_ferris' },
  minnie_sheet: { name: 'Minnie Sheet', job: 'Makes the beds', look: 'thin woman in a grey apron, arms full of linen, a candle that burns black', k: 'worker', act: ['warm', 'stand'],
    say: ['Four hundred beds every night. Nobody has ever complained. That worries me.', 'The hours after midnight nobody wanted. I knew them already. I had twins.'], model: 'folk_agatha' },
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
    offer: ['Swallow. Now open. Good. That is how I sell water.', 'One man walked off with his mouth full. Twenty-two years ago, on credit.', 'I said that I wanted it back. He nodded.', 'It is not the copper. I want to know if he was a liar.'],
    yes: 'I will ask along the road.', no: 'Let him have it.',
    steps: [
      { do: 'follow', at: 'caravan_road', label: 'Follow a man who could not ask the way', signs: [['h_trough', 'A note under a stone: was offered water here. Could not accept.'], ['h_signpost', 'Scratched into the post: the eight thousandth day. Nearly sneezed.'], ['p_cairn', 'A grave, kindly made. It says: he would keep telling jokes.']] },
      { do: 'lead', who: 'hendry_fuller', where: 'side', to: 'end', label: 'Bring him to the water seller', lines: { up: [['it', 'He bows. His cheeks are as round as apples. He points to the town.']], on: ['Mm.', 'Mm mm. Mm.'], fear: 'MMF!', out: [['it', 'He has begun to run. You can hear it slosh.']] } },
      { do: 'listen', who: ['hendry_fuller', 'dessa_dipper'], at: 'sunscorch_oasis', label: 'Stand aside, and let him pay', lines: [['it', 'He bends over her bowl and lets it go. It takes a while.'], ['dessa_dipper', 'That is more than I gave you. Some of it is you.'], ['hendry_fuller', 'You said that you wanted it back.'], ['dessa_dipper', 'I say that to everybody. Twenty-two years, and not one word!'], ['hendry_fuller', 'I wanted to say thank you. My mouth was full.']] } ],
    end: ['He has not stopped talking since. I gave him a mouthful to hold.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Half a Mouthful', slot: 'amulet', text: 'Water, twenty-two years old, in a bead of glass. There are two such beads. She says that hers is the better half.' } },
    hour: 'Noon. Nobody else will carry water at noon.', after: ['I sold what was over. The man said that it had body.'], book: 'Hendry Fuller has paid. He talks from first light until the lamps are out, and Dessa Dipper has moved her stool nearer.' },

  // A widow buys her husband back from the road, bone by bone, and wants the last one, and the truth about it.  Leaves: the wish to go home and be civil to somebody.  A marriage, afterwards.
  // True: he was walking out on her. She knew it from the first rib, for bones lie on that road the way they were going; and she is laying him the other way about.  Believed: he died on the way home, and one can spare her something.
  { id: 's_bones', name: 'Which Way He Lay', by: 'merle_tamarisk', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['Would you hold his arm? He is nearly finished.', 'My husband. I buy him back from the road, a bit at a time.', 'Bones lie there the way that they were going. Everybody knows that.', 'I want the right hand. And look which way it points.'],
    yes: 'I will look for the hand.', no: 'Not I.',
    steps: [
      { do: 'find', what: 'v_bones', n: 4, where: 'way', as: 'dig', at: 'caravan_road', wakes: 'tomb_shield:2', label: 'Right hands along the road: {n} of {of}', lines: ['A right hand. It points to the town. No ring.', 'Another. It has hold of a wooden camel, for somebody at home.', 'Two, with one empty bottle. Both were going to the town. No ring.', 'A ring. This one points the other way. It had been running.'], then: [['hero', 'He was leaving.']] },
      { do: 'give', who: 'merle_tamarisk', what: 'a right hand', at: 'sunscorch_oasis', label: 'Bring her the hand', lines: ['There you are, you old fool.'] },
      { do: 'choose', title: 'And? Which way did it point?', opts: [
        { name: 'Towards the town', line: 'It is what a kind person would say.', usual: true, say: [['merle_tamarisk', 'Yes. So they all say.'], ['merle_tamarisk', 'Eleven people have brought me bits of him. All of them kind.']] },
        { name: 'Away from it', line: 'It is what she asked.', say: [['merle_tamarisk', 'Thank you.'], ['merle_tamarisk', 'Eleven people I have asked. You are the first.']], book: 'Merle Tamarisk has turned her husband round. She no longer asks anybody which way he lay.' } ] } ],
    home: true, end: ['I knew it from the first rib.', ['it', 'She lays him out before the gate, every bone, his face to the town.'], 'I was never looking for him. I am turning him round.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Glove That Would Not Turn', slot: 'gloves', text: 'She has turned all of him round but the right hand. It would not lie the other way.' } },
    hour: 'Dusk. It is when they come home, those who do.', after: ['Step over him. Everybody does. He always did lie in the way.'], book: 'At the gate of Sunscorch a man of bones lies with his face to the town, as if he had only just come home.' },

  // A glass grinder made an eye so good that it sees, threw it down the third well, and it still does.  Leaves: one would like to ask him how he is, and then somebody else.  A ghost story without the ghost.
  // True: what he minds is not what he sees but that nobody may ask him, so nobody asks him anything.  Believed: he knows a secret and wants to be rid of it. (What he sees he never says, to anybody, in any book.)
  { id: 's_eye', name: 'It Has No Lid', by: 'vetch_amory', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['My glass eye lies down the third well. I still see through it.', 'Do not ask what is there. Everybody stops asking how I sleep, too.', 'At first light the supper plate comes up, eye and all. Fetch it.'],
    yes: 'I will fetch it.', no: 'Not this night.',
    steps: [
      { do: 'stay', who: 'vetch_amory', sec: 14, label: 'Sit up with him until the chain moves', lines: [['vetch_amory', 'I shut my eyes, and there it is: the bottom of that well.'], ['hero', 'I am not going to ask.'], ['vetch_amory', 'No. Nobody bloody does.'], ['it', 'The chain stops. Something has hold of the other end. Then it lets go.']] },
      { do: 'find', what: 'l_widows_eye', as: 'touch', label: 'Take it off the washed plate', lines: ['The plate is clean. The eye lies on it. It has been crying.'] },
      { do: 'choose', title: 'What shall become of it?', opts: [
        { name: 'Break it', line: 'He will sleep. Nobody will be looking.', usual: true, flag: 'eye_broken', say: [['it', 'Under your heel it goes like a grape. He touches his cheek.'], ['vetch_amory', 'Oh. It is dark on that side.'], ['vetch_amory', 'How lovely.']] },
        { name: 'Let it down again', line: 'Somebody will be looking. It will be him.', flag: 'eye_kept', say: [['vetch_amory', 'I thought that you might.'], ['vetch_amory', 'Then ask me something. Anything else.']], end: ['The man from the well sits up with me now. We talk about glass.'], hour: 'Nights. I am looking anyhow.', book: 'Vetch Amory keeps an eye on the third well. Somebody sits up with him now, and asks him how he is.' } ] } ],
    end: ['I slept. I dreamt of a wall. I never liked a wall so much.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Eye Made Badly', slot: 'amulet', text: 'He did this one wrong on purpose, and it took him twice as long. It sees nothing. It is a great comfort.' } },
    hour: 'Not nights. I am asleep nights. I do like saying it.', after: ['And how are you? There. It is not difficult.'], book: 'Vetch Amory sleeps until noon. The man at the wheel of the third well has begun to whistle at his work, rather loudly.' },

  // A man who hires out shade wants back a parasol that was hired for an afternoon, forty years ago.  Leaves: silence.  A farce that walks into a tragedy and takes its hat off.
  // True: she has held it over her son ever since, who is set in amber with half a word in his mouth and a tooth in his back; the sun would let him out, and he would live for one breath.  Believed: an old woman owes a greedy man money.
  // Both ends counted it has 25 lines, of which one hears 18 or 19: the second end is a scene and could not be shorter.
  // The block with the boy in it (col_winnow) wants building, as a set piece near the way in to the Amber Wastes, and she beside it; until then a block of ice stands in for it.
  { id: 's_parasol', name: 'Forty Years of Shade', by: 'neville_noon', at: 'sunscorch_oasis', need: { lvl: 26 },
    offer: ['You are standing in two coppers of shade. Go on, I am not counting.', 'A woman took one of my parasols to the Amber. For the afternoon.', 'That was forty years ago. With interest, she owes me the town.', 'Fetch the parasol. For the town I can wait.'],
    yes: 'I will fetch the parasol.', no: 'Let her keep it.',
    steps: [
      { do: 'meet', who: 'ada_winnow', at: 'amber_wastes', where: 'gate', label: 'Find the parasol, in the Amber Wastes', lines: [['ada_winnow', 'Not there. You are letting the sun on him.'], ['it', 'In the amber stands a boy, arms out, his mouth wide open.'], ['ada_winnow', 'He is nineteen. He has been nineteen for forty years.'], ['ada_winnow', 'He was shouting to me. The word is Mother, or it is Move.']] },
      { do: 'hold', what: 'p_ice_b', where: 'gate', sec: 45, label: 'Hold the shade over him until evening', lines: [['ada_winnow', 'Take the pole. The sun has gone round.'], ['ada_winnow', 'Keep their hammers off him!'], ['ada_winnow', 'There. That is another day.']] },
      { do: 'choose', title: 'She is seventy. The sun is not.', lines: [['ada_winnow', 'My arms are going. I have until spring, perhaps.'], ['ada_winnow', 'If he comes out he has one breath. I have seen his back.']], opts: [
        { name: 'Keep the shade up', line: 'He stays nineteen. Somebody will have to hold it after her.', usual: true, flag: 'amber_kept', say: [['ada_winnow', 'Then I shall not know which word it was.'], ['ada_winnow', 'Well. I have got used to both.']] },
        { name: 'Take it down', line: 'He will finish the word. There will not be many more.', flag: 'amber_down', say: [['it', 'It runs off him like honey, and he draws his breath.'], ['col_winnow', 'Move!'], ['col_winnow', 'Did she get away? There was a woman here.'], ['ada_winnow', 'She did. She is quite safe.']], end: ['She brought it back herself. I charged her for the afternoon.', 'One copper. She had it ready.'], hour: 'Afternoons. My arms are free.', book: 'Ada Winnow has moved, as she was told. She lives by the second well now, and sits in the sun.' } ] } ],
    end: ['And my parasol?', ['hero', 'She needs it.'], 'I have sent a second one, and a boy with a chair. I deny it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'An Afternoon of Shade', slot: 'shoulders', text: 'Cut from an old parasol. The pole has a hollow in it, where one hand has held it for forty years.' } },
    who: 'ada_winnow', hour: 'Afternoons. I have my arm up anyhow.', after: ['Old women sit free now. It is a rule. I was against it.'], book: 'Two people hold a parasol over a boy in the Amber Wastes now. One of them is paid for it by Neville Noon, who denies it.' },

  // A gravedigger has the best grave in the country and nobody who will stay in it.  Leaves: one is tired, in the good way.  A comedy with an evening in it.
  // True: where they died the hour stands still, so for them the day is not over, and nobody goes to bed at noon. One has only to show them an evening.  Believed: the dead are restless, and want killing again.
  { id: 's_rest', name: 'The Best Grave in Sunscorch', by: 'obed_rest', at: 'sunscorch_oasis', need: { lvl: 24 },
    offer: ['Mind the edge. Best grave in the country, and nobody in it.', 'I bury them at noon. At supper they are up again.', 'It is not their fault. Where they died it is still the same day.', 'Bring me one who is tired.'],
    yes: 'I will find somebody tired.', no: 'Let them walk.',
    steps: [
      { do: 'slay', foe: 'tomb_shield', name: 'The Sergeant of the Noon Watch', size: 1.35, trait: 'shell', where: 'side', at: 'golden_expanse', label: 'Ask the noon watch who is tired', rise: 'Nobody here is tired! It is noon!', fall: 'And what comes after it?' },
      { do: 'lead', who: 'private_hobb', where: 'side', to: 'end', label: 'Bring him out of the noon', lines: { up: ['Is it one yet? I am to be relieved at one.', 'It has been noon for rather a long time.'], on: ['There is something black on my boots. It is getting longer.', 'It has legs. It is me.'], fear: 'Get behind the shield!', out: ['The sky is going red. Is that allowed?'] } },
      { do: 'stay', who: 'private_hobb', at: 'sunscorch_oasis', sec: 14, label: 'Sit with him while it gets dark', lines: [['private_hobb', 'So it goes down. I had heard that it did.'], ['it', 'The stripes on the ground go out, one after the other.'], ['private_hobb', 'It was a long day.']], then: [['it', 'He takes off his boots, puts them side by side, and lies down.']] } ],
    end: ['He is still in. I have been to look four times.', 'There are sixty at the gate this morning. They have heard. They stink.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots, Side by Side', slot: 'boots', text: 'Toes to the wall, as people put them who mean to sleep. He had had them on for a thousand years.' } },
    hour: 'From sundown. It is when they like to go in.', after: ['I have a second spade now, and a queue.'], book: 'Obed Rest has six men digging. In the evening the dead sit along the wall to see it go red, and then they go in.' },

  // The hymn that Sunscorch sings at its burials turns out to be the masons' bill for ten pyramids, to be paid by the last of the kings.  Leaves: a grin, and a second thought.  A farce of manners.
  // True: for a thousand years each of the ten has been certain that he is the last (they have it in writing, STORY 7, letter 4); shown the bill, each of them swears that it was always the other, and they come to blows.  Believed: kings who have stolen must be made to pay.
  { id: 's_bill', name: 'Payable by the Last', by: 'hesper_slant', at: 'sunscorch_oasis', need: { lvl: 25 },
    offer: ['Stay out of my light. I have one hour of it a day.', 'Thirty years ago I read this town its hymn, off a wall in Khepra.', 'We sing it at every burial. Stone, sand, ramps, beer.', 'I looked at it again. It has numbers. It is a bill.'],
    yes: 'Let us see the last line.', no: 'Leave it a hymn.',
    steps: [
      { do: 'order', at: 'pyramid_khepra', where: 'side', things: ['p_roaster', 'p_pikes', 'p_throne'], rhyme: 'Baker, archer, king: each hands the light to the next one down.', wrong: 'shroud_warden:3', label: 'Bring the sun down to the wall' },
      { do: 'letter', from: 'A wall in Khepra', hand: 'old', text: 'To the ten kings, for ten tombs. Stone. Sand. Ramps. Beer for seven thousand. Widows, four thousand. Not paid. Not paid. Not paid. To be paid by whichever of you is the last. The masons, and their children, and theirs.' },
      { do: 'slay', foe: 'bone_tallyman', name: 'The Keeper of the Royal Purse', size: 1.4, trait: 'debt', where: 'far', label: 'Ask the royal purse for it', rise: 'Your bill is in hand. Come closer, and so are you!', fall: 'It is still in hand. That is my hand, over there.' },
      { do: 'listen', who: ['king_of_dusk', 'king_of_dawn'], at: 'throne_of_ten', where: 'way', label: 'Show it to whichever king is the last', lines: [['king_of_dusk', 'I am the last, naturally. What have you there?'], ['king_of_dawn', 'My dear fellow. I am the last. I have it in writing.'], ['hero', 'It is a bill. The last one pays.'], ['king_of_dusk', 'HE pays! He is the last! Look, I am dead already!'], ['king_of_dawn', 'Liar! I was dead long before you! Smell me!'], ['it', 'They are hitting each other with their own legs. It is about even.']] } ],
    end: ['All ten have signed it. Every one of them says: he pays.', 'Four thousand widows. I threw a pot at the wall. It was my pot.', 'So the tombs are ours. Obed wants the one with the view.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Not Paid, Three Times', slot: 'offhand', text: 'A tally of wages, in seven thousand hands. The last column is empty, and quite clean.' } },
    hour: 'Forenoons. The hour that has the light from the left.', after: ['We still sing it. You cannot bury people to nothing.'], book: 'Sunscorch owns ten pyramids. Nobody has told the kings. The bill is still sung at every burial, and people still cry at the beer.' },

  // The man who keeps the ledger wants to prove that nothing happens if one evening the third well gets no supper.  Leaves: one looks round once, on the stairs.  A ghost story about manners. (The second half of s_evening: it is Micah's evening that nobody lays.)
  // True: something knocks, not loudly; and he finds that he cannot sit there with half a loaf at home. That is all that is ever told of it.  Believed: he is a miser, or else the town is a fool. He is neither, and his sum is right.
  { id: 's_supper', name: 'A Night Without Supper', by: 'prosper_stint', at: 'sunscorch_oasis', need: { lvl: 24, done: ['s_evening'] },
    offer: ['Three hundred and sixty-five suppers a year. Down a hole.', 'Every night somebody feeds the well. Tonight nobody will. I saw to it.', 'There are hungry people at the gate. They can have it.', 'Nobody will sit up with me, to see that nothing happens.'],
    yes: 'I will sit up with you.', no: 'I would rather not.',
    steps: [
      { do: 'stay', who: 'prosper_stint', sec: 20, label: 'Sit by the third well. Nothing will happen', lines: [['prosper_stint', 'There. It is past the hour. Write down: nothing.'], ['it', 'The dogs get up, and go to the other side of the square.'], ['prosper_stint', 'Write down: nothing, so far.'], ['it', 'Somebody knocks. Three times, from below, and not at all loudly.'], ['prosper_stint', 'It is a step higher! Bugger the sum! I have bread at home. RUN!']] },
      { do: 'order', things: ['v_veil', 'p_cake', 'p_chalice', 't_candle_floor'], rhyme: 'Cut into the rim: the cloth, the bread, the cup. The light last.', label: 'Lay the table, in the right order' } ],
    end: ['It came up empty, and washed, and quite early.', 'I did the sum again. One supper is cheaper than that knock.'],
    pay: { gold: 1, xp: 1, thing: { name: 'A Napkin Ring', slot: 'ring', text: 'It lay in the bucket in the morning. He had lost it when he was six, and in another town.' } },
    hour: 'Suppertime. I have stopped writing down why.', after: ['I lay for two now. The other one goes out to the gate.'], book: 'No evening in Sunscorch has gone without. The man who wanted to put a stop to it keeps the list of whose turn it is.' },

  // An old servant is standing in for half the town, for a man on his way to be hanged among others, and has no hour left in which to find the street he was sent to.  Leaves: anger, which breaks a stool and has nowhere else to go.  A bazaar comedy with a cold floor.
  // True: on the sheet above his own somebody wrote: send nobody, say that we have. Hesper wants it kept from him, and the hero decides. (He knows. He says so in s_directly_3; whoever read it to him hears it then in other words: directly_told.)  Believed: a rubbed-out address can be read, and then he will get there.
  { id: 's_directly_2', name: 'Standing In', by: 'directly', at: 'sunscorch_oasis', need: { lvl: 25, done: ['s_directly'] },
    offer: ['Forgive me, I cannot bow. I am holding this noose for a gentleman.', 'He will be back before the drop, he says.', 'This paper says where I am really expected. The address has rubbed off.', 'A lady here could read it. But I am never free.'],
    yes: 'Take that off your neck.', no: 'Another time.',
    steps: [
      { do: 'order', things: ['way_noose', 'h_signpost', 'h_stall_red'], where: 'side', rhyme: ['directly', 'The noose first. Then the queue. The awning last. There is a lady under it.'], label: 'Give them back what he is holding', then: ['How light I feel. I had forgotten that I have arms.'] },
      { do: 'give', who: 'hesper_slant', what: 'a paper, folded very small', label: 'Take his paper to Hesper Slant', lines: ['Flat. Flatter. Now let the sun lie down on it.', 'The address is gone. But on the sheet above somebody wrote, and pressed hard.'] },
      { do: 'letter', from: 'Pressed through from the sheet above', hand: 'official', text: 'Send nobody. Say that we have. Make it sound kind.', then: [['it', 'She breaks her pen. Then she breaks the stool.'], ['hesper_slant', 'A thousand years that man has looked! They had a whole palace, the bastards!'], ['hesper_slant', 'I could not read it. Tell him that. There was a cloud.']] },
      { do: 'meet', who: 'directly', label: 'Go back to him with the paper', lines: ['How quick you are. I have only been given a goat to hold.', 'Did she find the address?'] },
      { do: 'choose', title: 'He asks it without looking at you', opts: [
        { name: 'Say that there was a cloud', usual: true, line: 'It is what she told you to say. He will go on looking.', say: ['Ah. There so often is.'] },
        { name: 'Read it to him', flag: 'directly_told', line: 'Send nobody. Say that we have. Make it sound kind.', say: [['it', 'He takes the paper back, and folds it very small.'], 'That is very like him. He would not want me to worry.'], end: ['Thank you. Most people tell me that there was a cloud.', 'Would you pass me the noose?'], book: 'Directly has been told that nobody was to be sent. He thanked you, and asked the next person the way.' } ] } ],
    home: true, end: ['Could she read any of it?', ['hero', 'That it should be kind.'], 'That is very like him. Would you pass me the noose?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Gloves for Holding On', slot: 'gloves', text: 'It will only be for an hour, they said, and gave him the rope. That was in spring.' } },
    hour: 'Whenever somebody has only the one thing to see to.', after: ['A gentleman has asked me to see the tooth puller for him. Twice.'], book: 'Directly holds an awning, two goats and somebody\'s place at the gallows. Of everybody who comes by he asks the way.' },

  // The chapel walked off with the bride in it five minutes before the wedding, and the groom has been running after it for thirty-one years.  Leaves: one would like to dance.  A romance, at speed.
  // True: she has sat in the front pew ever since; the priest had just asked whether anybody objects, and died; and nobody has.  Believed: he is a poor old fool, and there will be a skeleton in a veil.
  { id: 's_late', name: 'Late for His Own', by: 'hal_merriday', at: 'sunscorch_oasis', need: { lvl: 29 },
    offer: ['Is it straight, the collar? I am getting married.', 'It was to be at ten. At five to, the chapel walked off.', 'Thirty-one years ago. The coat has been let out four times.', 'It is on a beetle. I have outrun horses, and it has longer legs.'],
    yes: 'I will stop the beetle.', no: 'Another day.',
    steps: [
      { do: 'kill', n: 20, at: 'scarab_hunt', label: 'Past the ushers: {n} of {of}', on: ['Those are the ushers. Bride or groom, they say, and go for the throat.'] },
      { do: 'guardian', at: 'scarab_hunt', label: 'Stop the beetle that has the chapel on it' },
      { do: 'listen', who: ['clemence_pew', 'hal_merriday'], at: 'scarab_hunt', where: 'end', label: 'In at the chapel door', lines: [['it', 'Bones in every pew. In the first, an old woman in a veil.'], ['clemence_pew', 'You are late.'], ['clemence_pew', 'The organist played on for a week. It was his elbow, mostly.'], ['clemence_pew', 'The priest had just asked if anybody objects. Then he died.'], ['clemence_pew', 'I have sat here since. Nobody has.'], ['hal_merriday', 'Does anybody?'], ['hero', 'Nobody.']] } ],
    end: ['I sat down beside her. I had not sat down since breakfast.', ['clemence_pew', 'I used to see him from the window. He ran very nicely.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Collar, Let Out Four Times', slot: 'shoulders', text: 'Every time, he told the tailor that it was wanted for Friday.' } },
    hour: 'Fridays, from ten. We shall be early.', after: ['We are looking for a house. It has to stay where it is.'], book: 'Hal Merriday and Clemence Pew live by the second well. He gets up in the night to see that the house is still there.' },

  // ================================================================ from the sand, met elsewhere: to be played today
  // A shy man has come nine hundred miles to collect an evening from a woman, and has lost the table for it.  Leaves: warm.  A love story, laid for two. (Begins the town's rule: at home everybody has one evening a year on which it is their turn to lay a table for the third well. s_supper goes on with it.)
  // True: he does not want her turn at the well made good; he laid it for her six times, in saffron, and it was never for the well; the seventh came up untouched, and something knocked until morning, and he has come to save her life.  Believed: she ran off from a debt and he is the collector.
  { id: 's_evening', name: 'A Table, Laid', by: 'micah_trestle', at: 'forsaken_wilds', need: { lvl: 5 },
    offer: ['Have you seen a table go by? It was laid.', 'I put it down to ask the way, and somebody walked off with it.', 'At home we feed the well by turns. It was her turn. She ran.', 'This year hers came up untouched. To put that right I need the table.'],
    yes: 'Table first. Then the town.', no: 'I have not seen it.',
    steps: [
      { do: 'carry', what: 'p_table', name: 'A table, laid', rule: 'whole', where: 'way', to: 'end', label: 'Bring the table through, and spill nothing', lines: { up: ['The bread is gone. Somebody has left a tooth for it.'], hurt: ['There goes the gravy', 'The pie has left us', 'Save the salt!'], out: ['It is through. There is a goblin in the gravy. He is not moving.'], broken: ['It is firewood with a spoon on it. The salt is safe.'] } },
      { do: 'listen', who: ['folk_zahra', 'micah_trestle'], at: 'herrington_hollow', label: 'Hear whether she pays', lines: [['folk_zahra', 'It was my turn to feed it, and I ran. That is seven years ago.'], ['micah_trestle', 'I laid it for you. Every year. In saffron.'], ['folk_zahra', 'That is a great deal of saffron for a hole in the ground.'], ['micah_trestle', 'It was not for the hole.'], ['micah_trestle', 'This year it sent yours back. Then it knocked until it got light.'], ['it', 'All three of you look round at the well.'], ['folk_zahra', 'Give me the table.']] },
      { do: 'stay', who: 'folk_bramble', sec: 12, label: 'Let the table down the well of the Hollow', lines: [['folk_bramble', 'What have you given it? It has stopped talking.'], ['folk_zahra', 'My supper. I laid it myself.'], ['folk_bramble', 'All these years I have listened. I never asked if it had eaten.']] } ],
    end: ['We had ours on the rim, off the one plate.', 'She says that I must come again. I have not gone yet.'],
    pay: { gold: 1, xp: 1, thing: { name: 'For the Bread', slot: 'ring', text: 'A goblin tooth, left on a plate by somebody who had eaten the bread. It was the only thing that they had on them.' } },
    flag: 'table_north', hour: 'Evenings. I always cook for one too many.', after: ['She has moved the pepper over, so that I can sit.'], book: 'There is a second stool behind the spices in Herrington Hollow. Now and then the well there gets a table, and is quieter for it.' },

  // Beside a stair that was sealed from the inside stands a sentry box with a cushion in it. Whoever sits down is taken for somebody else.  Leaves: one has met a gentleman, and is worried about him.  A comedy of errands; the first of three.
  // True: he was sent to relieve one man for one hour, lost the address, and relieves everybody he meets instead; a dead sentry can go at last.  Believed: a mad old man with a card.
  // For the last land: this is the first person in the game who says what the hero is climbing towards, and nobody can know it: "You are sitting. Then it is you."
  { id: 's_directly', name: 'Back Directly', by: { thing: 'v_barr_sentrybox', where: 'side', line: 'A sentry box with a cushion in it, and a card: back directly.' }, at: 'sealed_sanctuary', need: { lvl: 6 },
    offer: ['The cushion has been dusted. Beside it is a lunch, tied up with string.'],
    yes: 'Sit down and wait.', no: 'Walk on.',
    steps: [
      { do: 'stay', who: 'directly', where: 'side', sec: 22, label: 'Sit on the cushion', lines: [['directly', 'You are sitting. Then it is you. I have come to relieve you.'], ['hero', 'I only sat down.'], ['directly', 'Ah. It is never the gentleman. I always hope.'], ['directly', 'I was to sit for him an hour. The address has rubbed off.'], ['directly', 'They wrote: my man will be with you, Directly. That is my name.']] },
      { do: 'find', what: 'v_barr_roster', where: 'way', as: 'read', label: 'Put him on the roster', on: [['directly', 'The sentry here will not go. I am not on his list.']], lines: ['Under relief there is nothing, all the way back to the sealing.'], then: [['hero', 'I have written you in.']] },
      { do: 'listen', who: ['sentry_lowe', 'directly'], where: 'way', label: 'See the sentry relieved', lines: [['sentry_lowe', 'Who goes there?'], ['directly', 'Your relief. If it is convenient.'], ['sentry_lowe', 'So I can go?'], ['sentry_lowe', 'There was something that I was going to do.']], then: [['it', 'He goes six steps, sits down, and is a good belt and some bones.'], ['it', 'Directly folds him along the creases, and puts him in the box.']] } ],
    end: [['directly', 'I stood his hour, and swept out the box. Some of it was him.']],
    pay: { gold: 1, xp: 1, thing: { name: 'A Whistle, Never Blown', slot: 'amulet', text: 'He was to blow it if his relief did not come. He had not liked to make a fuss.' } },
    flag: 'directly_sent', who: 'directly', hour: 'One hour. It is what I was engaged for.', after: [['it', 'The cushion has gone. The box has been swept.']], book: 'The sentry on the Black Stair has been relieved. The man who did it is still looking for the right address.' },

  // An astronomer has drawn everywhere the hero has walked, and it is very nearly a goose.  Leaves: one looks up, on the way home.  A quarrel between two old scholars, and then something else.
  // The joke that everybody makes about such a drawing is made in the first minute and is then out of the way.
  // True: it is a hand, and it is waving; at whoever is looking; and in thirty years nothing up there has ever waved at him.  Believed: it is a joke about a goose.
  // (The night on which the red point did not move is the one on the altar, STORY 3.13. He takes it for a dirty glass. Nobody is to explain it here.)
  { id: 's_goose', name: 'Very Nearly a Goose', by: 'isidore_plumb', at: 'moonlit_necropolis', need: { lvl: 8 },
    offer: ['It is you! Do not stand there. Walk about. You are spoiling the line.', 'A red point on our dome goes where you go. I draw it.', 'Last month it was a cock. Not the bird. It is turned to the wall.', 'This time it is very nearly a goose. It only wants a beak.'],
    yes: 'I will walk you a beak.', no: 'Draw somebody else.',
    steps: [
      { do: 'order', things: ['t_angel_statue', 'p_throne', 'v_marker', 'p_cairn'], where: 'side', wrong: 'grave_lord:1', rhyme: ['isidore_plumb', 'The angel first. Then the king. Back to the post. Stop at the stones.'], label: 'Walk him a beak', then: ['A beak at last, and not last month again! It has a nail on it.'] },
      { do: 'wait', places: 1, label: 'Go on as you were. He is drawing' },
      { do: 'find', what: 'l_scroll', at: 'herrington_hollow', as: 'read', label: 'Look at the sheet he has drawn', lines: ['One red line, from your first step to this one. It has five of something.'] },
      { do: 'listen', who: ['isidore_plumb', 'dorothea_quadrant'], at: 'herrington_hollow', label: 'See what you have drawn', lines: [['isidore_plumb', 'Neck. Wing. Goose.'], ['dorothea_quadrant', 'A goose has no thumb, Isidore.'], ['isidore_plumb', 'One whole night it did not move. I thought the glass was dirty.'], ['dorothea_quadrant', 'It is a hand. It is held up, like this.'], ['isidore_plumb', 'What for?'], ['dorothea_quadrant', 'It is waving.']] } ],
    end: ['Thirty years I have looked at the sky. Nothing in it ever waved.', 'I waved back. I hope that was right.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Very Nearly a Map', slot: 'offhand', text: 'Everywhere that you have been, in one red line. In the corner somebody has written: beak to follow.' } },
    hour: 'Clear nights. Dorothea does the cloudy ones.', after: ['Left at the next one, if you do not mind. No reason.'], book: 'Under a dome in the south somebody waves at a red point, every clear night.' },

  // Ten kings share one crown; each has secretly had it copied; and the man who runs the errand has put all eleven down together.  Leaves: one counts one's change.  A farce with a good last door.
  // True: the crown that he brought was a copy as well, from the last time that a nervous man was sent; and the first one was brass, and they knelt to it all the same. Nobody has the crown. Nobody ever had.  Believed: one of the eleven is real, and can be told.
  { id: 's_crowns', name: 'Ten Orders for One Crown', by: 'toby_carat', at: 'infernal_forge', need: { lvl: 40 },
    offer: ['Softly. I am here for a king. I may not say which.', 'He wants the crown copied, to have it when it is not his turn.', { if: 's_directly_3', who: 'toby_carat', say: 'Put to bed, I hear? They all got up again, to see who had.' }, 'So do the other nine. Each has begged me not to tell the rest.', 'I came with one crown. I have eleven. I put them down together.'],
    yes: 'I will find the real one.', no: 'Take any of them.',
    steps: [
      { do: 'find', what: 'p_pitcrown', n: 3, where: 'gate', as: 'turn', label: 'Look inside the crowns: {n} of {of}', lines: ['Inside the rim: property of the last king.', 'Inside this one, in another hand: property of the last king.', 'This one says it twice.'] },
      { do: 'slay', where: 'way', foe: 'slag_giant', name: 'He Who Knows What You Are Worth', size: 1.4, trait: 'grows', label: 'Get the touchstone out of him', on: ['They have a stone that can tell gold. That big one swallowed it.'], rise: 'Copper. Copper. Tin. And you? Come here. I want to bite you!', fall: 'Oh. I had thought that I was gold.', then: [['it', 'It is in there, and low down. You wipe it twice.']] },
      { do: 'give', who: 'mother_ferrule', what: 'the best of the eleven', label: 'Ask the old woman who gilds', lines: ['Black on all eleven. What you brought me was a copy. I made it.', 'Four hundred years ago. A nervous man, with ten orders. Just like you.', ['hero', 'And the first one?'], 'Brass. He could not pay for gold. They knelt to it all the same.'] } ],
    end: ['I have sent one to each. They are delighted. They pity the others.', 'I tried the last one on, in the dark. I stood up for myself.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Eleventh Crown', slot: 'helm', text: 'It is brass. When it was carried in, everybody stood up.' } },
    flag: 'crown_each', hour: 'Nights. And not a word to the other nine.', after: ['Ten kings, ten crowns. I have never known them so quiet.'], book: 'Each of the ten kings has the crown now, and is sorry for the other nine.' },

  // A lad from the desert wants a block of ice with nobody in it, for his grandmother, who has sold water all her life and never seen it hard.  Leaves: gooseflesh, and a warm hand on it.  A ghost story for a kitchen.
  // True: the clear one has a last breath in it, and when it melts on her tongue it asks something.  Believed: in the Frozen Ossuary there is one block without anybody.
  { id: 's_ice', name: 'With Nobody in It', by: 'wim_dipper', at: 'frozen_ossuary', need: { lvl: 42 },
    offer: ['Somebody. Somebody. Two people. A foot.', 'Their last breath freezes in there too, with the last words in it.', 'I want a block with nobody in it. It is for my grandmother.', 'She has sold water for sixty years, and has never seen it hard.'],
    yes: 'I will find an empty one.', no: 'There is no empty one.',
    steps: [
      { do: 'find', what: 'p_ice_a', n: 3, as: 'touch', label: 'Look into the ice: {n} of {of}', lines: [['wim_dipper', 'That one winked. No. That was the thaw.'], 'Two men. They do not seem to have known about each other.', 'Nobody. Only a bubble, as big as a plum.'] },
      { do: 'carry', what: 'p_ice_b', name: 'A block with nobody in it', rule: 'asleep', where: 'side', to: 'end', label: 'Bring it through, and quietly', lines: { up: ['It is as clear as a window. The bubble in it is warm.'], hurt: ['Something in there has turned over', 'The others have heard it', 'It is mumbling'], out: ['It is in one piece. And it is snoring.'] } },
      { do: 'wait', places: 2, on: [['wim_dipper', 'I have put my coat round it. Now I run.']], label: 'He is running south with it' } ],
    end: ['When I got home only the bubble was left.', 'She put it on her tongue. Somebody asked: is it over now?', 'Grandmother said: yes, dear. It is over now.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Better Coat', slot: 'chest', text: 'He had two. He ran home in the thin one, because the ice had the other.' } },
    hour: 'Before sunrise. With ice you have to start early.', after: ['She still sells by the mouthful. But she listens to each one first.'], book: 'Dessa Dipper has seen water hard. She says that it was cold, and had very good manners.' },

  // ================================================================ the roads of the land
  // The First Camel has knelt over the road for a thousand years because he was told to stay, and nobody knows the word that lets him up.  Leaves: one wants to have a dog.  An old story about a dog, eight metres high.
  // True: the word is Good. His man went ahead to look, turned back, and died with it in his hand.  Believed: something terrible is tied up here, and one had better not wake it. (It is terrible. It is pleased.)
  // The lair is first_camel: a dune valley, the leash hanging; he gets up, and is a whole mountain of bones that is overjoyed: leaps, rolls, shakes himself, fetches a wrecked cart and drops it on you. Nothing he does is meant ill. At the end he does not die, he is tired, and lies down on his side.
  { id: 's_button', name: 'Told to Stay', by: { thing: 'p_leashpost', where: 'way', line: 'A leash on a post. The other end is as high as a church.' }, at: 'caravan_road', need: { lvl: 24 },
    offer: ['There is a tag: his name is Button. He stays until he is told.', 'The tag is a thousand years old. So is he. He has stayed.'],
    yes: 'Find out how to tell him.', no: 'Let him lie.',
    steps: [
      { do: 'meet', who: 'ruda_hock', where: 'gate', label: 'Ask the camel surgeon', lines: ['Oh, he is dead. I have looked. Only nobody has told him.', 'He could snap that rope by sneezing. He is being good.', 'There is a word for it. His man went ahead, and took it along.'] },
      { do: 'find', what: 'v_bones', where: 'far', as: 'read', label: 'Find the first man on this road', lines: ['The first bones of all. They face the post. He was coming back.'], then: [['it', 'He holds a slip with one word on it. The word is: good.']] },
      { do: 'lair', lair: 'first_camel', where: 'way', label: 'Say it to him', on: [['ruda_hock', 'Stand well back when you say it. He will be pleased.']] } ],
    end: [['ruda_hock', 'He ran about a bit. There used to be a hill there.'], ['ruda_hock', 'He fetched me a merchant. He was so proud. I said: drop it.'], ['ruda_hock', 'They kneel while they are waiting. He is lying on his side now.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Tag That Says Button', slot: 'amulet', text: 'The collar that it hung on would go round a house. On the back, in a small hand: he likes his nose rubbed.' } },
    who: 'ruda_hock', hour: 'Early. Beasts do not care what hour it is.', after: [['ruda_hock', 'Say good when you go by. It costs nothing.']], book: 'The First Camel lies on his side by the road. The caravans say good to him as they pass, and he does not get up.' },

  // Across a gorge live two old friends, each of whom insists on owing the other a copper, and the man who carried it last lies on the bridge.  Leaves: a bad taste, and a laugh one is not proud of.  A comedy of manners with eleven dead.
  // True: they have sent the same coin to and fro for years, and never asked what became of whoever took it. Either the hero lies, and the friendship is over and so is the dying; or he runs back, and both go on.  Believed: a debt can be brought across and settled.
  { id: 's_purse', name: 'No, I Insist', by: { thing: 'v_satchel', where: 'way', line: 'A dead man by the bridge, with a purse held out before him.' }, at: 'red_canyon_tombs', need: { lvl: 27 },
    offer: ['It is addressed: to Linus, over there. I owe you this. Mungo.', 'And under it: to Mungo. No, I insist. Linus. And so on, eleven times.'],
    yes: 'Take it across.', no: 'Let it lie.',
    steps: [
      { do: 'meet', who: 'mungo_dale', where: 'way', label: 'Bring the purse to Mungo', lines: ['Has he sent it back again? The dear man. I could not possibly.', 'He thinks that he owes me. I know that I owe him.', 'Take it over to him, would you? The last fellow was so slow.'] },
      { do: 'follow', label: 'Over the bridges, to Linus', signs: [['v_bones', 'The tenth. He had it under his hat, to keep it dry.'], ['v_bones', 'The seventh had written on his sleeve where his wife lives.'], ['v_bones', 'The first fell furthest. It was a better bridge then.']], then: [['it', 'You look into the purse. It is one copper.']] },
      { do: 'meet', who: 'linus_coll', where: 'far', label: 'Tell Linus', lines: ['He will not have it? Nor will I! Run back, and say...'] },
      { do: 'choose', title: 'A copper, for the twelfth time', opts: [
        { name: 'He kept it', line: 'It is a lie. They will never speak again. Nobody else will fall.', usual: true, say: [['linus_coll', 'Kept it?'], ['linus_coll', 'I see. I thought that I knew the man.']] },
        { name: 'I will run back', line: 'They are so fond of each other. It is one more time over the bridge.', steps: [{ do: 'carry', what: 'v_satchel', name: 'One copper', rule: 'whole', where: 'far', to: 'end', label: 'Take it back over the gorge', lines: { up: ['A rope and eleven boards. There used to be twelve.'], hurt: ['There goes a board', 'That was the good board', 'It is mostly rope now'], out: ['He is waving already. He has put another copper to it.'] } }], end: [['mungo_dale', 'He sent it back? The dear man! I could not possibly. Take it over.'], ['hero', 'I am the twelfth.'], ['mungo_dale', 'Are you? The last fellow never said a word. Off you go!']], book: 'Mungo and Linus are still the best of friends. On the bridge lies a purse again, held out before somebody.' } ] } ],
    end: [['mungo_dale', 'Linus has kept it? I would not have thought it of him.'], ['mungo_dale', 'After all those men! Kindly tell him nothing.']],
    pay: { gold: 1, xp: 1, thing: { name: 'One Copper, With Thanks', slot: 'ring', text: 'Twelve people have carried it. In a good year it buys a mouthful of water.' } },
    who: 'mungo_dale', hour: 'Any hour that Linus has not got.', after: [['it', 'Two doors face each other across the gorge. Both are shut.']], book: 'Mungo and Linus no longer wave to each other. Nobody has fallen off the bridge since.' },

  // A woman wants her husband to stop standing in the salt and come home.  Leaves: one's own footsteps are very loud for a while.  A marriage, and a ghost who has not been told.
  // One walks beside her first and sees it in the water; then one is told.
  // True: she died fetching help and came back all the same; he has seen that the water does not move when she walks, and stays so that she has somebody to be cross with.  Believed: he is stubborn, and will die of it.
  { id: 's_rings', name: 'Up to His Knees', by: 'letty_skerritt', at: 'salt_flats', need: { lvl: 27 },
    offer: ['Look at him. I said wait here. I did not say take root.', 'The salt is at his knees. It has had his toes. Get OUT, man!', 'Four years I have shouted at him to come home. He looks at my feet.', 'Walk me over there. Somebody has to hold me back.'],
    yes: 'I will walk with you.', no: 'Leave him standing.',
    steps: [
      { do: 'lead', who: 'letty_skerritt', where: 'gate', to: 'end', label: 'Walk beside her, very close', lines: { up: ['I shall pull him out by the ears. He can do without ears.'], on: [['it', 'You leave rings in the water. She does not.'], 'You walk very close. I am a married woman.', ['it', 'Now there are rings on both sides. They are all yours.']], fear: 'Mind my skirts!', out: ['There! Look at him! Up to the belt!'] } },
      { do: 'meet', who: 'barty_skerritt', where: 'end', label: 'Hear what he has to say', lines: ['There you are. I heard you coming.', ['it', 'She stops to put her bonnet straight. He speaks quickly.'], 'She went for help, and died of it. She came back all the same.', 'If I go, who will she be cross with? Do not tell her.'] } ],
    end: ['He heard me coming. He has not said that in four years.', 'I gave him such a talking to.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Boots for Two', slot: 'boots', text: 'In shallow water they sound like a second pair. She thinks that it is hers.' } },
    who: 'barty_skerritt', hour: 'Any. I am not going anywhere. I have looked for my feet.', after: ['He is in up to the belt. It suits him. He never stood straight.'], book: 'Barty Skerritt stands in salt to the belt. Every evening somebody tells him off, and the water does not move.' },

  // A man counts every tick of the crater and dares not sleep, because nobody knows what happens if one is missed.  Leaves: one lies awake.  A small trial, in which the hero is the witness.
  // True: the hero loses count in the fight, and it ticks all the same.  Believed: he is mad; or else he is all that holds it.
  { id: 's_tick', name: 'Eleven Million and Six', by: 'perkin_dozen', at: 'black_glass', need: { lvl: 30 },
    offer: ['...and six. Quickly. I have until the next one.', 'Somebody has to count. I have never dared to see what happens otherwise.', '...and seven. I have not slept since spring. At four million I wet myself.', 'Can you count?'],
    yes: 'I can count.', no: 'Not today.',
    steps: [
      { do: 'hold', what: 'h_sacks', sec: 45, where: 'gate', label: 'Count for him while he sleeps', lines: [['perkin_dozen', '...and eight. Yours. Not so loud.'], ['perkin_dozen', 'Mm. Carry one. Mm.'], ['perkin_dozen', 'What? Where are we?']], then: [['hero', 'I lost it when they came.'], ['it', 'The ring went out under the glass without you. Every time.']] },
      { do: 'choose', title: 'He wants the number', lines: [['perkin_dozen', 'The number. Quick, the next one is coming.']], opts: [
        { name: 'Say a number', line: 'He goes on counting. He will not sleep again.', usual: true, flag: 'perkin_counts', say: [['perkin_dozen', '...and thirty.']] },
        { name: 'It went on by itself', line: 'He can stop. He could have stopped long ago.', flag: 'perkin_told', say: [['perkin_dozen', 'By itself.'], ['perkin_dozen', 'The whole time?'], ['perkin_dozen', 'Then what was I for?']], end: ['I lay down and listened. It was doing very well without me.', 'I count birds now. There are none. It is restful.'], hour: 'Whenever you like. But I shall not count it.', book: 'Perkin Dozen sleeps ten hours. When he wakes he goes and looks at it, as one looks in on a child.' } ] } ],
    end: ['...and ninety. You may go. I have it.'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Next Number', slot: 'ring', text: 'He wrote it down for you, in case he should die in between.' } },
    hour: 'All of them. Somebody has to.', after: ['Do you hear it, too? Good. Then it is not only me.'], book: 'Perkin Dozen has not missed one. He has asked for you, in case he should ever have to sleep again.' },

  // Seven pupils have written down the song of the dune as far as the last note, which is where the lightning strikes; somebody who gets up again could hear it to the end.  Leaves: one waits for something.  A music lesson, and a horror story.
  // True: the last note is a breath, drawn in. It has not been singing. It has been getting ready to.  Believed: the song has an end, and it is a beautiful one.
  { id: 's_note', name: 'The Last Bar Is Empty', by: { thing: 'l_scroll', where: 'side', line: 'A sheet of music, singed all round. The last bar is empty.' }, at: 'storm_sands', need: { lvl: 31 },
    offer: ['Next to it stands a pair of shoes. They have turned to glass.', 'On the back: I have it all but the end. Two more beats.'],
    yes: 'Find out how it ends.', no: 'Put it back.',
    steps: [
      { do: 'meet', who: 'philippa_stave', where: 'gate', label: 'Ask whose hand this is', lines: [['philippa_stave', 'That is Edmund. He always rushed.'], ['philippa_stave', 'Before the lightning the dune sings. It strikes on the last note.'], ['philippa_stave', 'Seven pupils. Seven sheets. All the same, and all of them stop there.'], ['philippa_stave', 'Harriet asked whether there was a repeat. There was.'], ['philippa_stave', 'I am told that you get up again.'], ['hero', 'So far.']] },
      { do: 'hold', what: 'v_markstone', sec: 30, where: 'way', label: 'Stand where it sings, to the end', lines: ['It comes up through the boots. It is quite a low note.', 'It climbs. Your teeth have begun to hum.', 'White. Then you are on your back, and it is very quiet.'] },
      { do: 'give', who: 'philippa_stave', what: 'the last note', where: 'gate', label: 'Tell her how it ends', lines: [['philippa_stave', 'Well? Sing it. Do not describe it.'], ['hero', 'It is not a note. It breathes in.'], ['philippa_stave', 'In?'], ['philippa_stave', 'Then that was not the song.']] } ],
    end: [['philippa_stave', 'I have told my seven. They still stand out there, all glass, pencils up.'], ['philippa_stave', 'I shall stay on here. It is about to begin.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Glass Shoes', slot: 'boots', text: 'Edmund always rushed. In these he stood quite still, right to the end.' } },
    who: 'philippa_stave', hour: 'After a storm. You hear so much better.', after: [['philippa_stave', 'Hush. It has not breathed out yet.']], book: 'At the edge of the Storm Sands sits Philippa Stave with a clean sheet, one hand raised.' },

  // Ten kings have each asked an old servant, in confidence, to stand in for them; and at last somebody stands in for him.  Leaves: a lump in the throat that is still there in the last land.  The end of a chain of three, and the beginning of something. (STORY 8, The Sultan Who Sent Somebody.)
  // True: he knew from the first day that nobody was to be sent. There was only him in the room, so he went.  Believed: he is simple, and has been lied to.
  { id: 's_directly_3', name: 'Only Me in the Room', by: 'directly', at: 'throne_of_ten', need: { lvl: 32, done: ['s_directly_2'] },
    offer: ['Ten gentlemen have asked me to stand in. Each for himself, in confidence.', 'They would so like to lie down. Each of them is waiting for the others.', 'It would be a help if somebody saw them all off at once.', 'I have said: for an hour.'],
    yes: 'I will see them off.', no: 'Not yet.',
    steps: [
      { do: 'guardian', label: 'See ten kings to bed' },
      { do: 'stay', who: 'directly', where: 'end', sec: 26, label: 'Stand in for the man who stands in', lines: [['directly', 'The sundial has lost its nail. I stand here and throw the shadow.'], ['hero', 'Sit down. I will stand.'], ['directly', 'Nobody has ever said that.'], { ifnot: 'directly_told', who: 'directly', say: 'I know what was on that sheet, you know. I was holding the lamp.' }, { if: 'directly_told', who: 'directly', say: 'You read it out so nicely. I knew it. I was holding the lamp.' }, ['directly', 'He said: say that somebody is coming. There was only me in the room.'], ['directly', 'So I went.']], then: [['it', 'He unties the string and eats half of it, very slowly.']] } ],
    end: ['I have one tooth left. I went to the tooth puller for seven gentlemen.', 'It would do for the egg. But I have kept the egg for the gentleman.', 'Good. That was the hour. Somebody is expecting me.'],
    pay: { gold: 3, xp: 3, thing: { name: 'The String from a Packed Lunch', slot: 'ring', text: 'She had tied it in a bow, so that it would come undone quickly. It was only to be for an hour.' } },
    flag: 'directly_knew', hour: 'Whichever one the gentleman is most tired of.', after: ['It is not that door either. It was a very nice door.'], book: 'Directly went on in the evening, with a cushion, half a lunch and an egg. He is expected.' },
];
