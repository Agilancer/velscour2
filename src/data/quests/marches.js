// The Red Marches: six castles, six kings, and nobody left who can say who began it. Twenty tales about people who would sooner not talk about it. (docs/STORY.md 5, 7 and 9; docs/briefs/marches_cards.md)
// Eight end bittersweet, three well, six terribly, three strangely. One letter to the Lord at the Top lies about in here, and nobody mentions it: it is on the back of a ring.
//
// WHO COMES BACK. Sim Colley, three times: at the Barracks (m_relief) he is a boy with a piece of paper; in the camp (m_five) he cannot stop; in No King's Land (m_stake) he says the same four words again, and means them. (Whoever plays the queen there does not meet him again.)
//   Muriel Pollard and Father Orme (m_varley, m_post) have never met and are by now as good as married. Private people; nobody ought to tell them, unless the hero does.
//   Tam Fallow belongs to the long line (l_wire, l_over). Father Orme did his spelling, twice, and says so once he is dead, after m_post. Nobody in here speaks of him as if he lived.
// THE RULE OF THE TOWN (everybody gets a ladleful) from the inside in m_over, from the outside in m_place. Nobody says what it is for. Nobody has asked.
// NO KING'S LAND is where the camp fetches what it needs: a shirt (m_over), a warm hat (m_place), a button (m_button), a horse (m_onions), planks (m_grave), an evening (m_post), a queen (m_stake). Three with names walk there, and no two fight alike: Colonel Blount drops his sword, Dunmow bolts, Merridew and Sarn are two.
// WHAT CAN BE DONE TODAY: m_varley, m_relief (the Abandoned Barracks), m_boot (Catacombs, Necropolis), m_horn (Forsaken Wilds, Thornwick Motte). A siege and a train have no gate to sit at, so what belongs to the Endless Siege and to Saint Vey's Crossing is given out next door.
//
// FLAGS for whoever writes next:
//   m_bread_arrived     for PHOBOS: the bread was for a village behind Enid Bessel's cart, and nobody there is alive to eat it; so it went on to the city. It is twenty-two years old and has killed a guard. The coffins went to the village.
//   m_varleys_go_on     for the CASTLE: Muriel has the morning watch and Father Orme six days of the week. If both come up the chains with sandwiches, they will be standing next to one another, and neither will know. Leave it so, or do not.
//   m_muriel_signed     the other way: she has written to him under her own name. He knows that there is a Muriel Pollard, and has not answered.
//   m_colley_relieved   a hero has said "You are relieved" to somebody, aloud. It is the first time in this world that anybody has.
//   m_hero_present      the hero has answered to the name of Abbot, once.
//   m_fenn_home         the prisoner has been won, the two captains are down, and the lines shoot again. Without it the game goes on.
//   m_percy_went / m_barney_went   which of the two is "the first man hit" in the War Itself. He is still asking what that was, and his boots shine.
//   m_garth_knows, m_linney_lies, m_gant_wanted, m_capon_walks (Gervase Capon now sits at the long table of the camp, over a second bowl)
//
// FOR WHOEVER BUILDS THE CAMP: the queue is a real queue. m_place, m_over, m_button and m_onions all begin in it or two paces from it.

export const PEOPLE = {
  // ---- met today, in the Vale
  muriel_pollard: { name: 'Muriel Pollard', job: 'Reads and writes for people', look: 'woman of fifty, thin, two shawls, ink to the second knuckle, a folding desk on her knees that she closes when anybody looks', k: 'merchant', model: 'folk_ottilie',
    say: ['A penny for bad news. It is shorter.', 'They all cry in the same place. It is where I have put a comma.'] },
  sim_colley: { name: 'Sim Colley', job: 'The relief', look: 'nineteen, thin, a greatcoat cut for a much larger man, an order in a tin tube round his neck', k: 'guard', model: 'folk_finn',
    say: ['I have kept it dry the whole way. It is addressed to a colonel.', 'They gave me a whistle as well. They did not say who for.'] },
  godfrey_mott: { name: 'Sergeant Godfrey Mott', job: 'Buys left boots', look: 'fifty, heavy, the right leg ash wood from the knee, one boot polished like a mirror, a brush in his fist', k: 'guard', model: 'folk_bastian',
    say: ['They gave me a medal for the leg. The leg got a bigger one.', 'People ask whether it hurts. I ask them which.'] },
  rhoda_coyle: { name: 'Rhoda Coyle', job: 'Gunner, on the other side', look: 'forty-eight, arms like a smith, grey plait, sits on a little gun carriage and pushes the wheels herself', k: 'worker', model: 'folk_brina',
    say: ['I was never light on my feet. It has stopped mattering.', 'They say the war will end one day. I hope to be dead first.'] },
  captain_garth: { name: 'Captain Dudley Garth', job: 'Lost his horn, once', look: 'eighty-one, straight as a nail, white moustache, on his belt an iron ring with nothing hanging in it', k: 'knight', model: 'folk_aldric',
    say: ['Ask me about the horn. Everybody does. I do not mind.', 'I have been asked to forty weddings on account of one morning.'] },

  // ---- the Camp of the Broken Banner. is: the trade they keep there, once it stands
  horace_trapnell: { name: 'Horace Trapnell', job: 'Cook. Hangman to two kings.', look: 'sixty, very large and very clean, white sleeves to the elbow, a knotted measuring cord that he never puts down', k: 'worker', model: 'npc_armor', is: 'npc_alchemist',
    say: ['Hands off the ladle, please. Thank you. You have a good straight neck.', 'The second king had me hang the first. I charged them both.'] },
  cyril_twill: { name: 'Cyril Twill', job: 'Tailor, turns coats', look: 'forty, small and quick, a coat that is sky blue outside and oxblood inside, or the other way about, pins in his mouth', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['I can turn that for you. By morning you were never there.', 'Everybody in here has a lining. I do not ask to see it.'] },
  brida_coull: { name: 'Brida Coull', job: 'Beats swords into spoons', look: 'woman of forty-five, square, burnt apron, a row of spoons stuck through the band of her hat', k: 'worker', model: 'folk_brina', is: 'npc_upgrade',
    say: ['Six spoons to a sword. Five, if it has to go back again.', 'That sword was in Colonel Blount. So was the stew. He gets about.'] },
  josse_alder: { name: 'Josse Alder', job: 'Carves legs', look: 'fifty, thin, shavings in his beard, two good legs of which he is a little ashamed', k: 'worker', model: 'folk_quill', is: 'npc_weapons',
    say: ['The colonel wants a braver leg. The last two ran away with him.', 'I used to split one pair of boots. Neither of them comes now. Good.'] },
  nance: { name: 'Nance', job: 'Buttons', look: 'woman of sixty, broad, forty jars on a door laid flat, a shawl pinned close at the neck in all weathers, thimbles on four fingers', k: 'merchant', model: 'folk_marta', is: 'npc_gems',
    say: ['Everybody loses one in the end. They come up with the potatoes.', 'That is horn, that is bone, and that one I do not ask about.'] },
  ferrers_dashwood: { name: 'Ferrers Dashwood', job: 'In debt to both sides', look: 'fifty, handsome once, one boot and one dancing shoe, a bandage where the left ear was, always half behind something', k: 'merchant', model: 'folk_halric', is: 'npc_gamble',
    say: ['I am not hiding. I am standing behind this on purpose.', 'I bet my ear on a horse. The horse has it now.'] },
  father_orme: { name: 'Father Ezra Orme', job: 'Chaplain, six faiths, by weekday', look: 'sixty, narrow, six stoles one over another, a pencil behind each ear', k: 'church', model: 'folk_cael', is: 'npc_enchant',
    say: ['What day is it? Then I can bless you. Hold still.', 'I wrote a letter for a lad once that I should like to have back.'] },
  the_onion_man: { name: 'The Man with the Onions', job: 'Peels onions', look: 'seventy, beautiful hands, a sack for an apron over a very good shirt, a pale ring round his forehead where something sat for thirty years', k: 'old', model: 'folk_ferris',
    say: ['One begins at the root. I was told so quite sharply, and it is true.', 'Kindly do not get up.'] },
  wilkin_skeggs: { name: 'Wilkin Skeggs', job: 'Carrots', look: 'fifty, bow-legged, a groom\'s gaiters, holds everything as if it might bolt', k: 'worker', model: 'folk_dain',
    say: ['A carrot wants a firm hand and no surprises.', 'I sit beside him all day with a knife. He has never wondered.'] },
  seth_lidstone: { name: 'Seth Lidstone', job: 'Gravedigger, on half pay', look: 'sixty-five, all shoulders, clay to the thigh, a carpenter\'s square hung round his neck', k: 'worker', model: 'folk_tobin',
    say: ['Six foot by two and a half. They never say a word. They just leave.', 'I air them in the daytime. Somebody ought to.'] },
  number_nine: { name: 'Somebody in Number Nine', job: 'Resting', look: 'forty, pink, well fed, a nightcap; one only ever sees him from the chest up, over the edge of a grave', k: 'worker', model: 'folk_bjorn',
    say: ['There is nobody here. Mind the flowers.', 'I haunted the quartermaster for you. He has left his trousers.'] },
  alban_purvis: { name: 'Alban Purvis', job: 'Carter, once', look: 'thirty, fair, very upright, a red scarf wound high under the chin in all weathers; to look round he turns from the waist', k: 'worker', model: 'folk_ulf',
    say: ['After you. No, truly. I like the standing.', 'It smells very well tonight. I can still do that part.'] },
  private_linney: { name: 'Private Linney', job: 'Dead, and improperly dressed', look: 'twenty, dead, freckled, brushed and polished, one hand holding the coat shut where the third button was', k: 'guard', model: 'folk_hale',
    say: ['I must be off. We start at ten.', 'I do my boots every evening. It is only the coat.'] },
  private_tibbs: { name: 'Private Tibbs', job: 'Dead, not entered', look: 'thirty, dead, small, hat in both hands, a number on his collar that is somebody else\'s', k: 'guard', model: 'folk_tomas',
    say: ['I can wait. I have been given a number. It is not mine.', 'They were very civil at the desk. They looked straight through me.'] },
  leopold_gant: { name: 'Leopold Gant', job: 'Baker. Killed in action.', look: 'forty, floury, very cheerful, a black band round his own arm', k: 'merchant', model: 'folk_gorm',
    say: ['A penny each. The dead do not haggle.', 'I have had some very kind letters about me.'] },
  luke_hallet: { name: 'Luke Hallet', job: 'Is keeping a place', look: 'thirty, bareheaded, hair stiff with lilac mud, talks with both hands', k: 'guard', model: 'folk_halvard',
    say: ['Stew. I told him. Did I not tell you?', 'I only went to fetch him. He bit me. That was the first winter.'] },
  saul_hallet: { name: 'Saul Hallet', job: 'Does not believe it', look: 'thirty-five, the same face over the other side\'s coat, buttoned to the chin, arms folded', k: 'guard', model: 'folk_odo',
    say: ['Somebody is paying for it. That is all I say.', 'I have looked under the table. Legs.'] },

  // ---- further on
  lancelot_fenn: { name: 'Lieutenant Lancelot Fenn', job: 'Prisoner of both sides', look: 'thirty-five, long, well shaved by somebody else, tied to a dining chair with a very neat bow', k: 'knight', model: 'folk_varric',
    say: ['It is nearly dark, and they like me facing left.', 'One side does the breakfast. The other has the better blankets.'] },
  captain_merridew: { name: 'Captain Merridew', job: 'Of the left-hand line', look: 'dead, grey moustache, dried mud to the hat, holds his cards against his medals', k: 'guard', model: 'npc_captain',
    say: ['My deal, I think. It generally is.', 'One does not discuss it in front of the men.'] },
  captain_sarn: { name: 'Captain Sarn', job: 'Of the right-hand line', look: 'dead, stout, spectacles with one glass, a regimental flag spread over his knees for the crumbs', k: 'guard', model: 'folk_bastian',
    say: ['A very decent player. He loses beautifully.', 'I believe it was about a bridge. Or was that the last one?'] },
  gervase_capon: { name: 'Gervase Capon', job: 'Taster to three kings', look: 'sixty, round as a cask, green in the face, a napkin tucked in, a fork on a chain round his neck', k: 'old', model: 'folk_bjorn',
    say: ['Not that door. There is something on the handle. Cherries, I think.', 'I have dined with kings for forty years, and I am starving.'] },
  phoebe_ledward: { name: 'Phoebe Ledward', job: 'Keeps the board', look: 'woman of sixty, upright, chalk to the elbow, a duster in her belt like a sword, a great black board on her back', k: 'old', model: 'folk_hilda',
    say: ['Nothing today. If you come by tomorrow, it will be the same.', 'People ask me how it is spelt. I have had practice.'] },
  maud_tranter: { name: 'Maud Tranter', job: 'Drives the war train', look: 'forty, soot, goggles pushed up, the left arm browner than the right from the window of the cab', k: 'worker', model: 'folk_rowena',
    say: ['Forty wagons and a chapel. The chapel is the heavy one.', 'I look out on the left. There is more to see on the left.'] },
  linnet_shaw: { name: 'Linnet Shaw', job: 'At supper', look: 'twenty-eight, sleeves rolled, her best dress, scorched all along the hem, salt on her fingers', k: 'worker', model: 'folk_mira',
    say: ['Have something to eat. It is hot until ten, and then it is very hot.', 'I have burnt in this dress every night for years. It was for best.'] },
  clement_ashby: { name: 'Clement Ashby', job: 'Has a question', look: 'thirty, big hands, a clean collar with a smut on it, one fist always in the pocket where the ring is', k: 'worker', model: 'folk_rowan',
    say: ['Is it that late? No? Then I had better not begin.', 'You can set a clock by that tower. I do.'] },
  percival_wyndham: { name: 'Ensign Percival Wyndham', job: 'Has been chosen', look: 'twenty-two, sky blue and white, a plume a metre high that he has to think about in doorways, stockinged feet', k: 'knight', model: 'folk_rowan',
    say: ['It is only the pen. But somebody has to hold it.', 'I have practised standing. One would not think that one could.'] },
  barney_crewe: { name: 'Ensign Barney Crewe', job: 'Never minds', look: 'twenty-four, broad, freckled, the same sky blue a size too small, usually with somebody else\'s hat in his hand', k: 'knight', model: 'folk_finn',
    say: ['Percy has the bed by the window. I never mind.', 'Somebody has to hold the coats.'] },
  lucas_umber: { name: 'Lucas Umber', job: 'Painter to two courts', look: 'fifty, ash to the knee, burnt-out candles round the brim of his hat, a rag at his belt that has seen more use than the brush', k: 'worker', model: 'folk_zebulon',
    say: ['A king is easy. It is all collar.', 'I once did a duke in gloves. I was happy that year.'] },
  enid_bessel: { name: 'Enid Bessel', job: 'Carts coffins', look: 'woman of fifty, oilskins, a pipe turned upside down against the rain, a deed with a seal worn like a bib', k: 'merchant', model: 'folk_rowena',
    say: ['On a clear day one sees Thornwall from up here. It is the red part.', 'That is not snoring. That is the mule.'] },
  eustace_bunce: { name: 'Eustace Bunce', job: 'Carts bread', look: 'sixty, mild, moss on both shoulders with flour in it', k: 'merchant', model: 'folk_ferris',
    say: ['It was a soft loaf when I set out. It has broken an axle.', 'The first mule was the best. We did her with thyme.'] },
};

// when: { not } works like the rest (ledger.js, meets). What belongs to a siege or a train sits next door to it.
export const HALTS = {
  abandoned_barracks: [{ who: 'sim_colley', act: 'stand', when: { not: ['m_five'] } }, { who: 'muriel_pollard', act: 'read', when: { not: ['m_varley'] } }],
  herrington_hollow: [{ who: 'muriel_pollard', act: 'read', when: { done: ['m_varley'] } }],
  skull_catacombs: [{ who: 'godfrey_mott', act: 'polish', when: { not: ['m_boot'] } }],
  moonlit_necropolis: [{ who: 'rhoda_coyle', act: 'sit', when: { done: ['m_boot'] } }, { who: 'godfrey_mott', act: 'warm', when: { done: ['m_boot'] } }],
  ironcrown: [{ who: 'gervase_capon', act: 'sit', when: { not: ['m_egg'] } }, { who: 'phoebe_ledward', act: 'polish' }],
  cinderhold: [{ who: 'linnet_shaw', act: 'warm' }],
  ashen_wastes: [{ who: 'lucas_umber', act: 'peer' }],
  solenne_palace: [{ who: 'percival_wyndham', act: 'stand', when: { not: ['m_front'] } }],
  phobos_road: [{ who: 'enid_bessel', act: 'sit' }, { who: 'eustace_bunce', act: 'warm' }],
};

export const QUESTS = [
  // ============================================================================================ the Vale: what can be done today
  // A woman who writes letters for people wants a husband kept from coming home, because his wife is dead and she has been answering for her.  Leaves: a chill, and then one would like to read those letters.  A love story, seen from behind.
  // True: he died before she did; two strangers have been writing to each other as a married couple for seven years.  Believed: a man is on his way, and will find an empty house.
  { id: 'm_varley', name: 'A Man Is Coming Home', by: 'muriel_pollard', at: 'abandoned_barracks',
    offer: [{ say: 'Threepence to read it, four to write it. I do not do poems.', act: 'read' }, 'Ned Varley in there cannot write. His Joan could not read. So they had me.', 'She has been dead for seven years. I have been answering.', 'Now he says that he is coming home. Could you stop him?'],
    yes: 'I will speak to him.', no: 'Let him come.',
    steps: [
      { do: 'follow', label: 'Find Corporal Varley: {n} of {of}', signs: [['v_barr_roster', 'Varley, E., corporal. Present, forty times. Then the ink froze.'], ['v_barr_mess', 'His name, cut into the table with a spoon. There is ice in the plate.'], ['v_barr_letters', 'Seven letters to Corporal Varley, not opened. Nobody was left to read them out.']] },
      { do: 'slay', foe: 'uc_footman', name: 'Corporal Ned Varley', title: 'Present', size: 1.15, trait: 'shell', where: 'far', rise: 'Present. Frozen through, but present.', fall: 'Is that from Joan?', label: 'Speak to Corporal Varley', then: [['it', 'In his coat is her first letter. He has held it until it wore through.']] } ],
    home: true, end: [['hero', 'He has been dead since the first winter.'], 'Before her, then. Well. That is the two of them.', 'Sit down. No. I will sit down.', 'Then who has been writing to me?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Yours, Ned', slot: 'amulet', text: 'A cross, a blot and the print of a thumb. It was the only part of the letter that was his.' } },
    hour: 'Mornings until ten. After ten they come to hear what their letters say.', after: ['He has written again. I have sharpened a pen. I do not know what for.'], book: 'Ned Varley and his Joan are both dead. Their letters to one another are going very well.' },

  // They asked for a thousand men to take over the guard. It went through the office, and what came out is a boy of nineteen who needs a signature.  Leaves: something cold at the back of the neck.  A farce with a trapdoor.
  // True: whoever takes over the guard is the guard, until somebody takes his place.  Believed: one signature, and he can go home. (Nobody here knows of whom this is also true. Nobody is to say so.)
  { id: 'm_relief', name: 'A Thousand Men', by: 'sim_colley', at: 'abandoned_barracks',
    offer: ['Is this the fort? I am sent to take over the guard.', 'They asked for a thousand men. They got me.', 'Somebody in there has to sign for me.', 'I did knock. Somebody screamed, and then it chewed. After you.'],
    yes: 'I will ask.', no: 'Stay by the fire.',
    steps: [
      { do: 'guardian', label: 'Find whoever is in command', then: [['hero', 'Sign here.'], ['it', 'You give him the pen. The hand comes off with it. No signature.']] },
      { do: 'order', where: 'end', things: ['v_barr_colours', 'v_barr_drums', 'v_barr_stove'], rhyme: 'Lamp to the colours. Lamp to the drum. Light the stove. They may sit.', wrong: 'uc_footman:2', label: 'Stand the garrison down: {n} of {of}', then: [['it', 'All along the wall they sit down. One of them takes off his boots.']] } ],
    home: true, end: ['It says: stay on guard until somebody takes your place.', 'I think that was meant for a thousand. It is only me.', ['hero', 'You are relieved.'], 'Oh. Thank you.', 'And who takes your place?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Greatcoat, Relief, One', slot: 'chest', text: 'It was cut for a larger man. So was the order.' } }, flag: 'm_colley_relieved',
    hour: 'Mondays. If somebody says exactly when it stops.', after: ['I would go home. They have me down as being here.'], book: 'The garrison was relieved by Sim Colley, nineteen. He read the order out twice, to be fair to the back row.' },

  // A sergeant with one leg has shared every pair of boots with a woman he has never seen; now her note says that she needs no more of them.  Leaves: one laughs, and would like to see them walk in.  A love story by the pair, with a gun in it.
  // True: the frost has had her other foot as well.  Believed: she is dead, or has found somebody with two.
  { id: 'm_boot', name: 'She Takes the Rights', by: 'godfrey_mott', at: 'skull_catacombs',
    offer: [{ say: 'Left boots only. The right leg is ash. It has had the worm twice.', act: 'polish' }, 'I buy the left boot. For years some woman has bought the right one.', 'We put notes in the toes. She says that I walk heavy.', 'This one says: I shall not need another. Find her, or I start hopping.'],
    yes: 'I will look for her.', no: 'Leave her be.',
    steps: [
      { do: 'find', what: 'v_barr_boots', at: 'moonlit_necropolis', where: 'way', as: 'read', n: 3, label: 'Right boots: {n} of {of}', lines: ['Soled twice. His note is still in the toe: is yours a cold house too?', 'Worn thin on one side. In the toe: fifty today. Nobody knows.', 'As good as new. Nobody has ever put a foot in it.'] },
      { do: 'hold', who: 'rhoda_coyle', at: 'moonlit_necropolis', where: 'far', sec: 45, label: 'Load the gun for her', lines: [['rhoda_coyle', 'You! Powder first, then the ball. I cannot run, so they will not either!'], ['rhoda_coyle', 'Ha! In two! The legs are still coming. Load, damn you!'], ['rhoda_coyle', 'Forty yards, by moonlight, sitting down. Do say that you saw that.']] },
      { do: 'give', who: 'rhoda_coyle', what: 'the new boot', at: 'moonlit_necropolis', where: 'far', label: 'Bring her the new one', lines: ['It is a lovely boot. I have nowhere to put it.', 'Frost. It came off in the boot. I did think of sending it him.', ['hero', 'He is looking for you.'], 'I am not hard to catch.'] } ],
    end: ['Both? She has wheels, and I have one leg. That is nearly a couple.', 'Tell her Wednesday. I shall have to hop.'],
    pay: { gold: 1, xp: 1, thing: { name: 'It Pinches', slot: 'boots', text: 'A pair at last, left and right. In each toe is a bit of paper, folded very small.' } },
    hour: 'Nights. It is the leg that is not there that keeps me awake.', after: ['She heard me from the gate. She says that I do walk heavy.'], book: 'Godfrey Mott and Rhoda Coyle have a table in the lee of a tomb. Under it stands one boot, and nobody needs it.' },

  // A war horn lies where somebody threw it, and the old man who threw it is proud of that to this day: his forty went home.  Leaves: one does not know what one would have said.  A terrible one. The choice hurts, and is meant to. The ditch and the cairns are closed to jokes.
  // True: forty others on the left did not know that it was off, and went alone.  Believed: here somebody did one good thing, and it cost nobody anything.
  { id: 'm_horn', name: 'Five to Six', by: { thing: 'p_warhorn', where: 'side', line: 'A war horn in a thorn bush. It was not lost there. It was thrown.' }, at: 'forsaken_wilds',
    offer: [['it', 'There are tooth marks in the mouthpiece. Nobody has blown it.'], ['hero', 'Somebody was meant to.']],
    yes: 'Look for where he stood.', no: 'Leave it in the thorns.',
    steps: [
      { do: 'follow', label: 'Where the captain stood: {n} of {of}', signs: [['v_hurdle', 'A ditch. Forty men lay here, waiting for the horn. No blood. They went home.'], ['p_cairn', 'To the left, another ditch. Before it stand forty cairns, all facing uphill.'], ['v_markstone', 'Scratched on the last one: we looked to the right.']] },
      { do: 'hold', what: 'p_warhorn', at: 'forsaken_wilds', where: 'far', sec: 45, of: ['uc_footman', 'uc_pikeman'], label: 'It is five to six. Blow it', lines: [['it', 'You blow. All along the hill the cairns fall over, from the inside.'], ['it', 'Forty dead men come down the hill, and at you. You are late.'], ['it', 'The last one stops, and looks to the right. This time somebody is there.']] },
      { do: 'meet', who: 'captain_garth', at: 'hollow_bastion', label: 'Find the captain who has no horn', lines: ['My horn! Look, everybody. This is the very one.', 'I was to blow the attack with it. I threw it in the thorns.', 'Forty men went home. Half the people in this valley are their grandchildren.', 'It is the one good thing I ever did. Did you find the place?'] },
      { do: 'choose', title: 'He asks if you found the place', opts: [
        { name: 'Say that it was quiet there', line: 'He keeps the one good thing he ever did.', usual: true, say: [['captain_garth', 'It was. One could hear them walking home.']], end: [['captain_garth', 'I shall tell it tonight. I can do the throw with the real one.']], book: 'The horn hangs in the chapel at Thornwick. The garrison is shown it on Sundays. Nobody goes up to see the cairns.' },
        { name: 'Tell him who was on the left', line: 'Forty men waited for him. Somebody ought to know it.', flag: 'm_garth_knows', say: [['captain_garth', 'The left? They would have heard. That is, they would not have heard.'], ['hero', 'They looked to the right.']], end: [['captain_garth', 'Did they wait long, do you think, before they went?']], book: 'Captain Garth has given up telling it. He goes up to the heath at five to six, and faces left.' } ] } ],
    end: [['captain_garth', 'I shall tell it tonight. I can do the throw with the real one.']], who: 'captain_garth', hour: 'Five to six in the morning. I am always awake at five to six.', after: [{ ifnot: 'm_garth_knows', who: 'captain_garth', say: 'I do the throw with the real one now. I have hit the priest twice.' }, { if: 'm_garth_knows', who: 'captain_garth', say: 'I have stopped telling it. It was about the other forty.' }],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ring It Hung From', slot: 'ring', text: 'He threw the horn as far as he could. The ring he has never been able to get off.' } }, book: 'The horn hangs in the chapel at Thornwick. The garrison is shown it on Sundays. Nobody goes up to see the cairns.' },

  // ============================================================================================ the Camp of the Broken Banner
  // The cook was hangman to two kings and never an inch out; now there is a ladleful too many in the pot every morning.  Leaves: one's own throat.  A courtesy between two men who have met before, with a colonel in it who has not one courtesy in him. The rule of the town, from the inside.
  // True: a man he hanged pours it back, because he cannot swallow and does not like to be the exception.  Believed: somebody has miscounted, or is not hungry.
  { id: 'm_over', name: 'One Ladle Over', by: 'horace_trapnell', at: 'broken_banner',
    offer: [{ say: 'Twelve stone four. I weigh people by eye. It is an old habit.', act: 'stir' }, 'Four hundred and twelve in the line, four hundred and twelve ladles. I count.', 'And in the morning there is one too many in the pot.', 'I hanged men for two kings. Never one mistake. Who is it?'],
    yes: 'I will find him.', no: 'It is only soup.',
    steps: [
      { do: 'slay', foe: 'uc_footman', at: 'no_kings_land', where: 'far', name: 'Colonel Hector Blount', title: 'Has Never Retreated', size: 1.45, with: 'uc_footman:2', trait: 'fumbles', rise: 'A Blount never retreats! I advanced AWAY from them! Three times!', fall: 'Not the shirt! It is clean on Sunday! Take the leg!', label: 'First a fine cloth. The colonel has a shirt' },
      { do: 'follow', at: 'broken_banner', label: 'Who puts it back? {n} of {of}', signs: [['h_cauldron', 'Drips down the back of the pot, where nobody stands in line.'], ['t_barrel', 'A helmet, rinsed and set to dry. Its strap has been cut, and knotted again.'], ['h_bench', 'One place on the bench is worn. Whoever sits there sits very straight.']] },
      { do: 'meet', who: 'alban_purvis', label: 'The man in the scarf', lines: ['You have caught me. I pour it back. I cannot swallow.', 'Everybody gets one. I did not like to be the exception.', 'He has not known me. I had the bag over my head.', 'Say that it was quick. Not how quick. He would write it down.'] } ],
    home: true, end: [['hero', 'Alban Purvis. He cannot swallow. He says it was quick.'], 'Purvis. Eleven stone two. It was about a ham.', 'Did he say how quick?', { say: 'Pass me that cloth. No, the fine one.', act: 'stir' }],
    pay: { gold: 1, xp: 1, thing: { name: 'Six Foot One', slot: 'amulet', text: 'A length of rope with a ticket on it: eleven stone two, fair hair, polite. He kept them all.' } },
    hour: 'From four until the pot boils. I always had to be up early.', after: ['I strain the last one. He holds it out a little longer now.'], book: 'Horace Trapnell puts the last bowl through a colonel\'s shirt. There is nothing over in the morning.' },

  // In the line for stew stands a helmet that has kept somebody's place for seven winters; one takes it to him.  Leaves: warm hands, and a finger. One of the good ones.  A quarrel between brothers. The rule of the town, from the outside.
  // True: he went to fetch his brother from the other side, and the brother has been asking ever since what the catch is.  Believed: whoever left it there is dead.
  // Twenty-one lines: one of them is only said when things go wrong on the way.
  { id: 'm_place', name: 'Everybody Gets One', by: { thing: 'v_barr_bucket', where: 'gate', line: 'A helmet in the line for stew, full and steaming. People step round it.' }, at: 'broken_banner', need: { done: ['m_over'] },
    offer: [['horace_trapnell', 'Luke Hallet. He said, keep my place. That is seven winters ago.'], ['horace_trapnell', 'I fill it when it comes to him. Everybody gets one.'], ['hero', 'Has nobody ever brought it to him?']],
    yes: 'Take it out to him.', no: 'Step round it.',
    steps: [
      { do: 'carry', what: 'v_barr_bucket', name: 'A helmet of stew', rule: 'whole', to: 'gate', label: 'Take it out, and do not spill', lines: { up: 'It is full to the brim, and it smells of onions.', out: 'Behind you the line closes up, thinks better of it, and leaves a gap.' } },
      { do: 'hold', what: 'v_campfire', at: 'no_kings_land', where: 'way', sec: 40, label: 'Warm it up on a dead man\'s fire', lines: [['it', 'The stew has gone cold. So has the man whose fire this is.'], ['it', 'Something floats up. It is a finger. It was not in there before.'], ['it', 'It is hot. You take the finger out again. Most of it.']] },
      { do: 'listen', who: ['luke_hallet', 'saul_hallet'], at: 'no_kings_land', where: 'way', label: 'Find out where Luke Hallet is', lines: [['saul_hallet', 'You are my brother, Luke. And you eat with the enemy.'], ['luke_hallet', 'Four hundred of them at one table, and nobody asks about your coat.'], ['saul_hallet', 'Seven winters of your stew. We have eaten the mule, and the colonel.'], ['luke_hallet', 'There are potatoes in it, Saul.'], ['saul_hallet', 'There were potatoes in the colonel.']] },
      { do: 'lead', who: 'saul_hallet', at: 'no_kings_land', to: 'end', label: 'Bring the brothers through', lines: { up: 'That is a potato. It proves nothing.', on: ['And if I say which side I am from? Out loud?'], fear: 'I knew it. I said so. Did I not say so?', out: 'Which end does one stand at?' } } ],
    end: [['horace_trapnell', 'He told me twice that he was the enemy. I said: mind, hot.'], ['saul_hallet', 'Is there more? I only ask to see what happens.']], who: 'saul_hallet', hour: 'One evening. To see what the catch is.', after: [['saul_hallet', 'Onions today. That is how they soften you up.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Seven Winters, Still Warm', slot: 'helm', text: 'It stood in a line and was filled every evening, for nobody. There is a fingernail in the strap.' } }, book: 'The brothers Hallet eat at one table. Saul has had twenty-three bowls now, and is still looking for the catch.' },

  // A dead private is a button short and gets put on extra digging for it every night; the button woman looks for it every evening and never finds it.  Leaves: one does up one's own coat.  A mother's story in which nobody says the word. The choice hurts.
  // True: she has had it on a string round her neck since the beginning; as long as he is short of it he comes to her table.  Believed: it is a very small button and a very large war.
  { id: 'm_button', name: 'The Third Button', by: 'private_linney', at: 'broken_banner', need: { done: ['m_place'] },
    offer: ['Please do not look. I am improperly dressed.', 'Third button down. They punish me for it, every night.', 'So I dig until it is light. With a button I could lie down.', 'Brass, a lion, looking right. I may have lost it where I dig.'],
    yes: 'I will look for it.', no: 'Hold it shut.',
    steps: [
      { do: 'find', what: 'v_bell_grave', n: 3, at: 'no_kings_land', where: 'way', as: 'dig', wakes: 'uc_footman:2', label: 'Dig where he digs: {n} of {of}', lines: ['Dug square. At the bottom lie a spoon, and most of a foot.', 'Here he dug through somebody. He has put him back, in the wrong order.', 'The deepest of all. No button. Only the prints of two knees.'] },
      { do: 'listen', who: ['private_linney', 'nance'], at: 'broken_banner', label: 'Ten at night, at her table', lines: [['private_linney', 'Good evening, ma\'am. Have you one like this?'], ['nance', 'Let me see. No. Not today, my love. Ask me tomorrow.'], ['private_linney', 'Thank you for looking, ma\'am. It is very good of you.'], ['nance', 'Have you eaten?']], then: [['it', 'Under her shawl, on a string, a brass lion looks right.']] },
      { do: 'choose', title: 'She has had it on her all along', lines: [['nance', 'That was the first one he could do up by himself.']], opts: [
        { name: 'Say nothing', line: 'He will come every evening, and dig every night.', usual: true, say: [['nance', 'I asked for evenings, and I got them. Nobody told me about the nights.']], end: ['No luck? Never mind. I shall ask her again tomorrow.'], hour: 'Evenings. But not at ten.', book: 'Every evening at ten a soldier asks for a button, and a woman looks for it, very thoroughly.' },
        { name: 'Hold out your hand for it', line: 'He can lie down. He will not come again.', flag: 'm_linney_lies', say: [['nance', 'I will do it. You would sew it on crooked.'], ['private_linney', 'There. Thank you, ma\'am. Do I know you?'], ['nance', 'No, my love. Turn round. Let me look at you.']], end: [['nance', 'I shall shut at ten from now on. There was only the one customer.']], hour: 'Ten at night. I have nothing on at ten.', book: 'Private Linney is properly dressed, and has lain down. The button woman shuts early.' } ] } ],
    end: ['No luck? Never mind. I shall ask her again tomorrow.'], who: 'nance', hour: 'Evenings. But not at ten.', after: ['She has not found it yet. She is very thorough.'],      // with m_linney_lies he has gone: take him out of the line
    pay: { gold: 1, xp: 1, thing: { name: 'Improperly Dressed', slot: 'chest', text: 'A private soldier\'s coat with a gap over the heart. The wind has been in and out of it for years.' } }, book: 'Every evening at ten a soldier asks for a button, and a woman looks for it, very thoroughly.' },

  // A man who peels onions had forty thousand men once, and knew one of them by name; he would like to hear that this one got home.  Leaves: one laughs aloud, and then somebody is not laughing.  A comedy of manners with a pale ring round its forehead, and a chase in the middle.
  // True: Dunmow was the horse. And it is the hero who has just put him down.  Believed: he knew one. (The groom does not spare him out of kindness. He sits beside him with a knife, and wants to be asked.)
  { id: 'm_onions', name: 'The One He Knew by Name', by: 'the_onion_man', at: 'broken_banner',
    offer: [{ say: 'It is the onions. A man may weep at an onion.', act: 'chop' }, 'I had forty thousand men once. I knew one of them by name.', 'Dunmow. He held my horse, in the rain. I said, thank you, Dunmow.', 'Did he get home? I cannot ask. Some of them want their legs back.'],
    yes: 'I will ask for Dunmow.', no: 'Ask them yourself.',
    steps: [
      { do: 'slay', foe: 'uc_rider', at: 'no_kings_land', where: 'way', name: 'Dunmow', title: 'Known by Name', size: 1.25, trait: 'runs', rise: 'Get me off! I have not been able to steer since I died!', fall: 'At last! He never stopped once when I asked him, the bastard!', label: 'There is a Dunmow in No King\'s Land', then: [['it', 'In the saddle, a wet chit: King\'s horse, forty minutes. Held by W. Skeggs.']] },
      { do: 'meet', who: 'wilkin_skeggs', at: 'broken_banner', label: 'Ask in the camp for W. Skeggs', lines: ['That is me. Carrots. He has the bench next to mine.', 'Dunmow was the horse.', 'He asked who this was. I thought that he meant the horse.', 'Both my brothers are in that ditch. And he knows the name of the horse.'] } ],
    home: true, end: [['hero', 'The man on the carrots held your horse.'], 'Dunmow? There? All this time?', ['hero', 'His name is not Dunmow.'], 'Not. Then who was. Oh. The horse.', 'What is he called? No. Do not tell me. I shall ask him.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Dunmow', slot: 'amulet', text: 'A horse brass, kept very bright. Of forty thousand in that army he was the one the King knew by name. He got as far as you.' } },
    hour: 'Sundays. I kept people waiting for years. It is my turn.', after: ['Skeggs. And the brothers, Wat and Joe. I am up to thirty-one.'], book: 'He knows thirty-one names now. Two of them want their legs back.' },

  // A gravedigger is on half pay because his dead get up every evening and go to work; only Number Nine stays, and he would like to know what he did right.  Leaves: a grin that lasts.  A farce in a churchyard, seen from the bottom of a grave.
  // True: Number Nine is alive and has never been so comfortable, and Seth knows it.  Believed: here at last is one who rests in peace.
  { id: 'm_grave', name: 'Number Nine Stays In', by: 'seth_lidstone', at: 'broken_banner',
    offer: [{ say: 'Mind the edge. I have only just got it square.', act: 'stamp' }, 'They all climb out again at dusk. So I am on half pay.', 'All but Number Nine. Five years, and not a stir.', 'What did I do right? Lie down in Number Ten tonight, and listen.'],
    yes: 'I will lie down in Ten.', no: 'Let him lie.',
    steps: [
      { do: 'stay', what: 'v_bell_grave', pose: 'lie', sec: 15, label: 'Lie down in Number Ten', lines: [['it', 'Dusk. All along the row they get up. Two of them share a leg.'], ['it', 'In Number Nine somebody turns over, and breaks wind.'], ['number_nine', 'Pardon. Is he gone? Five years I have had in here. Do not spoil it.']], then: [['number_nine', 'It is damp on the left. Bring planks, and I will haunt somebody for you.']] },
      { do: 'take', what: 'a dry plank', n: 3, of: ['uc_pavise', 'uc_footman'], at: 'no_kings_land', label: 'Shields. The wood is dry: {n} of {of}' },
      { do: 'listen', who: ['seth_lidstone', 'number_nine'], at: 'broken_banner', label: 'Seth comes to say good night', lines: [['seth_lidstone', 'Evening, Nine. Dry enough for you?'], ['number_nine', 'It is now. On the left.'], ['seth_lidstone', 'That was the drain.'], ['number_nine', 'Yes.'], ['seth_lidstone', 'I have brought the drain some cheese.']] } ],
    home: true, end: ['Well? What is it about that one?', ['hero', 'He is comfortable.'], 'I do try. The rest of that row has never once said thank you.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Square at the Corners', slot: 'weapon', text: 'It has dug four hundred graves, and one of them gave satisfaction.' } },
    hour: 'Nights. They are all out, and I am there in any case.', after: ['Dry as a bone on the left now. So I am told.'], book: 'Number Nine has a shelf now, and a second blanket. Seth Lidstone says that the dead have simple needs.' },

  // A dead man was left off the list of the fallen because the page was full, and his wife cannot have the pension; there would be room, if somebody came off it.  Leaves: ink on one's fingers.  A terrible one, with stamps. The choice hurts.
  // True: the baker who sells the buns is on it, and very happy to be dead; and no sum of this kind can be put right without somebody getting up.  Believed: a clerk's mistake can be mended.
  { id: 'm_sum', name: 'Not on the List', by: 'private_tibbs', at: 'broken_banner', need: { done: ['m_onions'] },
    offer: ['I am dead, and nobody has written it down. I am sorry to trouble you.', 'The page was full. Until I am on the list, my wife gets no pension.', 'It is in the library, and so is the clerk. He bites.'],
    yes: 'I will look at the list.', no: 'It is a long list.',
    steps: [
      { do: 'find', what: 't_lectern', at: 'haunted_library', where: 'way', as: 'read', label: 'The list of the fallen, under War', lines: ['Eleven thousand two hundred and four. Announced to the King. Final.'], then: [['hero', 'Gant, L., baker. He has sold me a bun.']] },
      { do: 'slay', foe: 'bone_tallyman', at: 'haunted_library', where: 'far', name: 'The Clerk of the Fallen', title: 'Final', size: 1.4, trait: 'grows', rise: 'Final means final! Lie down and be counted!', fall: 'Eleven thousand two hundred and five. Oh.', label: 'Speak to the clerk about the total' },
      { do: 'meet', who: 'leopold_gant', at: 'broken_banner', label: 'Speak to Leopold Gant, killed in action', lines: ['Killed, yes. It was the making of me.', 'They sent my wife a leg. Not mine. She buried it with honours.', 'If I am not dead I have run away. They hang you for that.'] },
      { do: 'choose', title: 'The total has been announced', lines: [['it', 'The total is fixed. If Tibbs goes on, Gant comes off.']], opts: [
        { name: 'Strike out Gant', line: 'Mrs Tibbs is paid. They will come for the baker.', flag: 'm_gant_wanted', say: ['How neat. That was not somebody\'s place, was it?'], end: [['leopold_gant', 'Two gentlemen are here about my being alive. I have given them buns.']], book: 'Private Tibbs is dead, officially. Leopold Gant is alive, officially, and they are looking for him.' },
        { name: 'Write him in the margin', line: 'Very small. Gant is safe, and the total will be wrong by one.', usual: true, say: ['There I am. It is only a matter of knowing where to look.'], end: ['They found the total wrong. Eleven thousand of us had to get up.', 'One had only just got to sleep. He had been trying since the spring.'], book: 'Private Tibbs stands in the margin of a very long list. For his sake eleven thousand dead have got up to be counted. It took until morning.' } ] } ],
    end: ['They found the total wrong. Eleven thousand of us had to get up.', 'One had only just got to sleep. He had been trying since the spring.'], hour: 'Saturdays. Nobody would notice that I was missing.', after: ['It is a very long list. I had not thought it would be so long.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Errors Excepted', slot: 'ring', text: 'A clerk\'s seal. He set it under eleven thousand men, and was out by one.' } }, book: 'Private Tibbs stands in the margin of a very long list. For his sake eleven thousand dead have got up to be counted. It took until morning.' },

  // A chaplain has written home for a dead corporal for so long that he has promised to come home; now he sends the truth, by you.  Leaves: one is happy for two people who are lying to each other, or sorry for two who have stopped.  The end of a love story that has only just begun. (After m_varley.)
  // True: the widow he confesses to is dead as well, and the woman who reads it has to decide what Joan would say.  Believed: a wife will hear today that she has been a widow for years.
  // One line of what he says afterwards is only heard by whoever has been in No King's Land since Tam Fallow's three words were answered (long, l_over).
  { id: 'm_post', name: 'Dear Ned', by: 'father_orme', at: 'broken_banner', need: { done: ['m_varley'] },
    offer: ['I keep six faiths, a day for each. On the seventh I write letters.', 'My corporal could not write. He died, and I have gone on for him.', 'She writes back so well. Last month I told her I was coming home.', 'This is the truth. Take it from me, before I burn it again.'],
    yes: 'I will take it to her.', no: 'Burn it, Father.',
    steps: [
      { do: 'give', who: 'muriel_pollard', what: 'the chaplain\'s letter', at: 'herrington_hollow', label: 'Take it to where Joan\'s letters go', lines: ['That is his hand. Give it here.', 'A chaplain! He told me once that he had milked the hen.', 'He is sorry for a page and a half. He begs Joan\'s pardon.', 'Go and kill something. Joan wants an evening.'] },
      { do: 'kill', n: 12, at: 'no_kings_land', label: 'Kill something, for Joan: {n} of {of}' },
      { do: 'choose', at: 'herrington_hollow', label: 'Go back to Muriel Pollard', title: 'And what does Joan say?', lines: [['muriel_pollard', 'I have written two. I have not been to bed.']], opts: [
        { name: 'There is no hurry, Ned', line: 'Joan stays alive, and so does he. They go on, a page a week.', usual: true, flag: 'm_varleys_go_on',
          steps: [{ do: 'letter', at: 'broken_banner', hand: 'neat', from: 'Joan Varley', label: 'Joan has answered', text: 'Dear Ned. I have had a letter from some chaplain, who says that you are dead. I do not know where they find these people. The roof has been seen to. The hen sits on it. You ask when you should come. There is no hurry. Only write and say why you are late, you were always so good at that. Your Joan.' }] },
        { name: 'Joan is dead. I am Muriel', line: 'It is the truth, for once. He will lose a wife by it.', flag: 'm_muriel_signed',
          steps: [{ do: 'letter', at: 'broken_banner', hand: 'neat', from: 'Muriel Pollard', label: 'Somebody has answered', text: 'Dear Father. Joan Varley died seven years ago, of a cough. I read and write for people. You have been married to me. I made up the roof. The hen was real, but she is dead as well. I do not do poems. Muriel Pollard.' }],
          end: ['Seven years I have been faithful to that woman. She was somebody else.', ['hero', 'So was Ned.'], 'Yes. How does one begin a letter to a stranger?'], hour: 'Six days. On the seventh I sit in front of a sheet of paper.', book: 'Ned and Joan Varley are dead, and have at last been told. Father Orme has written to Muriel Pollard four times, and burnt it. The fifth is mostly about the hen.' } ] } ],
    home: true, end: ['I have read it to all six faiths. Not one of them objects.', 'How do I begin?', ['hero', 'Dear Joan.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Quarrel About a Hen', slot: 'offhand', text: 'Seven years of letters, tied up with wool. She does not do poems. There is one in here.' } },
    hour: 'Six days. On the seventh I write to my wife.', after: ['I still think about that hen. I was so sure about that hen.', { if: 'l_over', say: 'I spelt three words for Tam Fallow. They were answered. He is dead.' }], book: 'Father Orme goes on writing as Ned, and Muriel Pollard goes on answering as Joan. The hen is well.' },

  // In a camp full of deserters somebody stands in the rain at five and calls the roll. They want him stopped, kindly; they have tried throwing things.  Leaves: one stands up straight, alone in one's kitchen.  A bitter comedy that turns over in its sleep. The roll itself is closed to jokes. (After m_relief.)
  // True: he reads out the garrison whose place he took, because somebody ought to notice who is absent.  Believed: he is calling them.
  // Twenty-one lines on either way: the roll is the scene, and it needs its six. Four hundred men, the same four hundred as in the Hollow (h_regret).
  { id: 'm_five', name: 'Five in the Morning', by: 'cyril_twill', at: 'broken_banner', need: { done: ['m_relief'] },
    offer: [{ say: 'Hold that end. No, the side that used to be the outside.', act: 'fit' }, 'Everybody in this camp is a deserter. We hate to hear names read out.', 'Now at five a lad stands in the rain and calls the roll.', 'Go and stop him. Nicely. We have thrown boots, and a full pot. He ducks.'],
    yes: 'I will get up at five.', no: 'Let him shout.',
    steps: [
      { do: 'stay', who: 'sim_colley', sec: 17, label: 'Stand with him at five', lines: ['One. Abbot.', 'Then I leave a gap. It is only manners.', ['hero', 'They have gone, Colley.'], 'I know they are absent. Somebody ought to notice.'] },
      { do: 'choose', title: 'One. Abbot. He leaves the gap', opts: [
        { name: 'Say: here', line: 'You are not Abbot. He knows that, and he will write it down.', usual: true, flag: 'm_hero_present', say: [['sim_colley', 'Present. Thank you. That is one.']] },
        { name: 'Leave the gap', line: 'Abbot is dead. Nobody ought to answer for him.', say: [['sim_colley', 'Yes. That is how he sounds.'], ['it', 'From one of the tents, very low, somebody says: here.']] } ] },
      { do: 'give', who: 'cyril_twill', what: 'the roll', label: 'Take the roll to the tailor', lines: ['Four hundred. That is a great deal of list for one voice.', 'Leave it here. I will share them out.'] },
      { do: 'listen', who: ['sim_colley', 'cyril_twill'], label: 'Five in the morning, again', lines: [['sim_colley', 'One. Abbot.'], ['cyril_twill', 'Here.'], ['sim_colley', 'Two. Ames?'], ['horace_trapnell', 'Present. Somebody watch the pot.'], ['sim_colley', 'Three hundred and eighty. Varley.'], ['father_orme', 'Here. Yes. Here.']] } ],
    home: true, end: ['There are more names than there are of us. I was four people.', 'One of mine was a swine, by all accounts. I said here.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Present, More or Less', slot: 'helm', text: 'A forage cap, turned once. It has answered to four names, and none of them was under it.' } },
    hour: 'After dark. By then I can be on either side.', after: ['I have to be up at five. I am three men and a corporal.'], book: 'At five they call the garrison. Four hundred men answer, in some two hundred voices.' },

  // Two dead captains play cards for a prisoner every night, and nobody ever wins him twice running. A gambler wants to know which of them cheats, and then they deal the hero in.  Leaves: a smile with something behind it.  A card trick. The end of Sim Colley's road. (After m_five.)
  // True: both cheat, and both in order to lose, for whoever wins has to have the man shot, and the war goes on.  Believed: they are fighting over a man.
  { id: 'm_stake', name: 'Won and Lost', by: 'ferrers_dashwood', at: 'broken_banner', need: { done: ['m_five'] },
    offer: ['Walk slowly. I owe the man behind you. And the one in front.', 'Two dead captains play cards every night for a prisoner. I bet on it.', 'Neither of them has ever won him twice running. That is not luck.', 'One of them cheats. Find out which, before I lose the other ear.'],
    yes: 'I will watch the game.', no: 'Pay your debts.',
    steps: [
      { do: 'meet', who: 'lancelot_fenn', at: 'no_kings_land', where: 'far', label: 'Find the prisoner', lines: ['Do not untie me. They are very particular about the knot.', 'I have been won four thousand times. I was never popular before.', 'Get down behind the dead horse. They begin when it is dark.'] },
      { do: 'listen', who: ['captain_merridew', 'captain_sarn'], at: 'no_kings_land', where: 'far', label: 'Watch the game from behind the horse', lines: [['captain_merridew', 'You had the queen. You have dropped her under the table.'], ['captain_sarn', 'So I have. You are sitting on two kings.'], ['captain_merridew', 'If one of us were to win, that would be the end of it.'], ['captain_sarn', 'And then one of us would have to shoot him.'], ['captain_merridew', 'Your deal.']] },
      { do: 'choose', at: 'no_kings_land', title: 'They have dealt you a hand', lines: [['lancelot_fenn', 'You heard them. Do not tell them that I can hear.'], ['it', 'They have dealt you in. You are holding the queen.']], opts: [
        { name: 'Drop her under the table', line: 'Nobody wins. He stays tied to his chair, and alive.', usual: true,
          steps: [{ do: 'meet', who: 'sim_colley', at: 'no_kings_land', where: 'far', label: 'Somebody is coming over with a kettle', lines: ['I am the relief. Mondays and Fridays.', ['lancelot_fenn', 'Scratch your nose now. Afterwards it is too late.'], ['lancelot_fenn', 'Tighter than that. It must not look as if we liked it.']] }] },
        { name: 'Play the queen', line: 'You win him, and he goes home. Then they have only the war left.', flag: 'm_fenn_home',
          steps: [{ do: 'slay', foe: 'uc_footman', at: 'no_kings_land', where: 'far', name: 'Merridew and Sarn', title: 'Four Thousand Games', size: 1.4, trait: 'twin', rise: 'Four thousand games I have lost! Four THOUSAND! I was so good at it!', fall: 'Your deal.', label: 'You have won. They take it badly' }],
          end: ['You won him? With one card? I had both ears on a draw.', 'He went home. Somebody else was in his bed. He wants his chair back.'], who: 'ferrers_dashwood', hour: 'Evenings. There is nothing left to bet on.', book: 'Lieutenant Fenn has been won for good. In No King\'s Land the two lines have begun to shoot again, and nobody remembers who dealt.' } ] } ],
    end: ['Both to lose? Then nobody can ever win. I have bet the other ear.'], who: 'sim_colley', hour: 'Fridays as well. I do not have to be told when it stops.',
    pay: { gold: 3, xp: 3, thing: { name: 'Queen, Much Trodden On', slot: 'offhand', text: 'A playing card with a boot print on it. In every one of four thousand games she would have ended it.' } },
    after: ['I have a new wager. It is which of my creditors dies first.'], book: 'The game goes on. The prisoner has Mondays and Fridays to himself, and does not know what to do with them.' },

  // ============================================================================================ on the road through the land
  // A taster has dined with kings for forty years, one forkful of everything, and would like to have a whole egg.  Leaves: hunger, and affection.  A small meal, and how long it takes until one knows.
  // True: he can eat it; what he cannot do is sit there afterwards by himself.  Believed: it is about an egg.
  { id: 'm_egg', name: 'All of an Egg', by: 'gervase_capon', at: 'ironcrown',
    offer: ['Do not shake hands. I am between poisons.', 'Forty years I have tasted for kings. One forkful, and they take it away.', 'I have never had the rest of anything.', 'There is a hen in the yard. Could I have an egg? All of it?'],
    yes: 'One egg.', no: 'Eat what you are given.',
    steps: [
      { do: 'carry', what: 'v_rookegg', name: 'An egg', rule: 'whole', where: 'way', to: 'gate', label: 'An egg, in one piece', lines: { up: 'Brown, with a feather on it. It is still warm.', hurt: 'It has a crack. It has not gone through.', out: 'He has laid a napkin. He has been ready for some time.' } },
      { do: 'stay', who: 'gervase_capon', sec: 21, label: 'Sit with him while he eats it', lines: ['So it goes on, after the first bite. I had wondered.', 'Now we wait. A quarter of an hour. Then we know if I die.', 'They always went and stood by the door for this part.', ['hero', 'It was only an egg.'], 'They were all only something.'] } ],
    end: ['Well. It seems that I have had an egg.', 'Is it true that soup has a bottom?'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Rest of It', slot: 'amulet', text: 'A silver egg spoon on a chain. In forty years it had never gone in twice.' } }, flag: 'm_capon_walks',
    hour: 'After meals. I have to wait in any case.', after: ['I have been poisoned twenty-three times. The duck I would have again.'], book: 'Gervase Capon walked to the Broken Banner, and got to the bottom of a bowl. There was a carrot.' },

  // Three women have chalked the same two words on the same board for ninety years, and the last of them would like to write something else, once.  Leaves: one tiptoes away.  The largest victory of the war, and what becomes of it.  Funny, until one thinks about it.
  // True: when there is news she cannot bring herself to write it, for they have beans in the ground out there.  Believed: she wants news.
  // For the builder: a lair, `noon_field`. The besiegers have thrown something dead over the wall every noon for ninety years, and all of it came down in one place. By now it is getting up together. Its mouth stands at Ironcrown, behind the ridge. What it is that they throw is not said here: that belongs to whoever builds it.
  { id: 'm_news', name: 'No News', by: 'phoebe_ledward', at: 'ironcrown',
    offer: [{ say: 'Day 32,874. No news.', act: 'polish' }, 'My grandmother wrote that. My mother wrote that. I have her chalk.', 'Once, before I die, I should like to write something else.', 'You look like somebody to whom things happen. Could you do something?'],
    yes: 'I will see what I can do.', no: 'Nothing comes to mind.',
    steps: [
      { do: 'lair', lair: 'noon_field', at: 'ironcrown', where: 'side', on: ['They throw something dead over at noon. My uncle looked up. Shut coffin.'], label: 'Do something: see where it comes down', then: ['A yard full of the dead got up? That is not news. That is noon.'] },
      { do: 'guardian', at: 'endless_siege', label: 'Do something larger, at the Old Keep', then: [['it', 'The guns stop. One can hear hens.']] } ],
    home: true, end: [['hero', 'The siege is over.'], 'Ninety years, and you did it before dinner.', 'They have beans in the ground out there. There is a wedding on Saturday.', ['it', 'She takes the chalk. Day 32,875. No news.']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Stub of Chalk', slot: 'offhand', text: 'Three women have written the same two words with it. There is enough left for about one more.' } },
    hour: 'Mornings. By noon one has to be indoors.', after: ['No news. It is a great responsibility.'], book: 'The longest siege in the world has been over for some time. Phoebe Ledward will mention it when the beans are in.' },

  // A painter keeps two kings standing hand in hand because he cannot get the hands right, and asks for some to look at.  Leaves: one looks at one's own right hand.  A lie that holds up better than a treaty.
  // True: he paints perfect hands every day, and wipes them off, for as long as they stand like that neither can sign the order for war.  Believed: he is a poor painter with vain sitters.
  { id: 'm_hands', name: 'Not Good at Hands', by: 'lucas_umber', at: 'ashen_wastes',
    offer: [{ say: 'You are in my light. Behind you two kings are shaking hands.', act: 'peer' }, 'They have to keep still until I have done. It was to be an afternoon.', 'I am not good at hands. I was never good at hands.', 'If I had some to look at. They lie about, unused. Rights, if possible.'],
    yes: 'I will bring you some.', no: 'Paint gloves.',
    steps: [
      { do: 'take', what: 'a good right hand', n: 3, label: 'Right hands, in fair condition: {n} of {of}', then: [['it', 'They drip. One of them is still holding on to your sleeve.']] },
      { do: 'stay', who: 'lucas_umber', sec: 21, label: 'Watch him paint them', lines: ['This one is a left. And this one is a foot. Never mind.', ['it', 'He never looks at any of them. He paints both hands in an hour.'], ['it', 'They are the best you have ever seen. Then he takes the rag, and wipes.'], 'While they hold hands, neither can sign the order for war.'] } ],
    end: ['They will stop you at the gate, and ask how far I have got.', ['hero', 'The thumb is wrong.'], 'Is it? So it is. I shall have to begin again.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Hands, Nearly Finished', slot: 'gloves', text: 'Cut from a canvas and sewn up the sides. They are perfect. He made you promise to say that they are not.' } },
    hour: 'Daylight. I could not say how long. Hands take what they take.', after: ['The left one died in the spring. He holds the pose much better now.'], book: 'The picture is very nearly finished. Lucas Umber has been heard to say that it is the thumb.' },

  // Every time two enemy trains pass, he holds up one letter for her; today his hand was up, and he did not wave.  Leaves: one puts one's hand up, to see how it would look. A terrible one, and closed to jokes from the bridge on.  A love story with a fuse in it.
  // True: the sentence is a warning, the bridge is mined, and they have killed him for telling her and tied his arm up at the window.  Believed: it will be a proposal.
  { id: 'm_wave', name: 'He Did Not Wave', by: { thing: 'v_barr_marker', where: 'far', line: 'A slate by the rails, with one chalk letter on it, very large: P.' }, at: 'red_badlands',
    offer: [['it', 'On the back: for M., on the other engine.'], ['hero', 'M. will be waiting for it.']],
    yes: 'Take it to the other engine.', no: 'Leave it lie.',
    steps: [
      { do: 'give', who: 'maud_tranter', what: 'the slate', at: 'crossing_saint_vey', label: 'Find M., on the armoured train', lines: ['That is his! He drives the other train. One letter each time we pass.', 'Six years. So far I have: WHEN I STOP WAVING.', 'Today his hand was up, and he did not wave. Are there any more?'] },
      { do: 'find', what: 'v_barr_marker', n: 3, at: 'crossing_saint_vey', where: 'way', as: 'read', label: 'Slates along the line: {n} of {of}', lines: ['An S, chalked in a hurry.', 'A T. There is a red thumb on the corner.', 'An O. It was thrown hard, and has broken across.'], then: [['maud_tranter', 'S, T, O, and yours is the P. When I stop waving, stop.']] },
      { do: 'hold', what: 'p_portwinch', at: 'crossing_saint_vey', where: 'way', sec: 40, label: 'Hold the brake', lines: [['maud_tranter', 'She does not stop in under a mile. Lean on it.'], ['maud_tranter', 'Somebody is out on the bridge with a lamp. He is not one of ours.'], ['maud_tranter', 'There. That is a fuse, by my boot. The whole bridge is mined.']] } ],
    end: [['it', 'His engine goes by at a walk. His arm is up. It is tied.'], ['it', 'The rest of him has been dead since this morning.'], ['maud_tranter', 'So that is what he looks like.'], ['maud_tranter', 'They did not know that he does it from the elbow.']], who: 'maud_tranter', hour: 'Between trains. There is more between than there was.', after: [['maud_tranter', 'They have put another man on his engine. He does not wave. I do.']],
    pay: { gold: 1, xp: 1, thing: { name: 'From the Elbow', slot: 'gloves', text: 'A driver\'s gauntlets. The left one is bleached by the sun. She held it out of a window every day for six years.' } }, book: 'Maud Tranter stopped a boot\'s length short. She waves whenever the other train goes by. She never got as far as asking his name.' },

  // Cinderhold falls every night at ten, always just before Linnet Shaw can answer him; she needs four breaths more.  Leaves: one is glad, and then one reads what is engraved in the ring.  A love story under a falling tower. A good one, with one cold thing in it.
  // True: he asks late on purpose, so as not to hear it. And it was he who wrote away to have that evening once again.  Believed: they have no luck.
  { id: 'm_earlier', name: 'Four Breaths More', by: 'linnet_shaw', at: 'cinderhold',
    offer: ['Sit, if you like. The tower comes down at ten.', 'Every night at supper Clement asks me to marry him, and then the wall goes.', 'It is years now. I have never once got as far as the answer.', 'I need four breaths more. Could you keep them off the gate?'],
    yes: 'I will hold the gate.', no: 'You could write it down.',
    steps: [
      { do: 'hold', what: 'h_gate_post', where: 'gate', sec: 45, label: 'Hold the gate until she has answered', lines: [['linnet_shaw', 'He has got up. He always knocks the salt over first.'], ['linnet_shaw', 'He is going round by the window. He is in no hurry at all.'], ['linnet_shaw', 'He has seen that you are still there. He has turned quite white.']] },
      { do: 'listen', who: ['clement_ashby', 'linnet_shaw'], where: 'gate', label: 'Supper, four breaths longer', lines: [['clement_ashby', 'Linnet, will you. That is. The tower ought to have come down.'], ['linnet_shaw', 'It is late tonight. Go on.'], ['clement_ashby', 'I always ask just before. So that I need not hear it.'], ['linnet_shaw', 'I know. I can tell the time.'], ['linnet_shaw', 'Ask me earlier.']] },
      { do: 'wait', places: 1, label: 'Let them have an evening' } ],
    end: ['Tonight he asked before the soup.', 'I have said that I shall think about it. We have until ten.'],
    pay: { gold: 1, xp: 1, thing: { name: 'As Often as You Like', slot: 'ring', text: 'He had written away to have that one evening over again. The answer is engraved inside: As often as you like. V.' } },
    hour: 'Evenings, until ten. After that I am usually on fire.', after: ['We have chosen the curtains. They always catch first.'], book: 'Cinderhold still falls at ten. Clement Ashby asks at seven now, and they have the evening.' },

  // An ensign has been chosen to stand in front tomorrow and hold the pen, and would like his boots to shine.  Leaves: one never wants to polish anything again. The worst of them, and there is not one hard word in it. The choice hurts.
  // True: somebody will stand there. If he does not, his friend does, in his boots.  Believed: it is a very great day.
  // It is the day before the first day of the war, and nobody in Solenne has any reason to think so. What is to be signed is not said: that belongs to the War Itself.
  { id: 'm_front', name: 'A Good Place in Front', by: { thing: 'v_barr_boots', where: 'gate', line: 'Boots outside a door, and a card: to be shined for tomorrow, please.' }, at: 'solenne_palace',
    offer: [['percival_wyndham', 'Oh, are you the boots? I am so sorry. I have been chosen, you see.'], ['percival_wyndham', 'There is a signing tomorrow, on the hill. I stand in front, with the pen.'], ['percival_wyndham', 'Mother is coming to look. Could you get them to shine?']],
    yes: 'I will shine them.', no: 'Leave them as they are.',
    steps: [
      { do: 'find', what: 'v_barr_boots', where: 'gate', as: 'wash', label: 'Shine the boots', lines: ['They come up very well. One can see a whole face in the toe.'] },
      { do: 'choose', title: 'He asks you how he looks', lines: [['percival_wyndham', 'Will I do? They say that one will see me from everywhere.']], opts: [
        { name: 'Tell him that he will do', line: 'He goes up the hill in the morning, in front.', usual: true, flag: 'm_percy_went', say: [['percival_wyndham', 'Do you think so? I shall not sleep.']],
          steps: [{ do: 'stay', who: 'percival_wyndham', at: 'field_of_standards', where: 'way', sec: 17, label: 'Look for him on the hill', lines: ['There you are. Did you hear something, just now?', 'I have had to sit down. Is there anything on the boots?', ['hero', 'No. One can see them from everywhere.'], 'Oh, good.'] }],
          end: [['barney_crewe', 'I have kept Percy some breakfast. They will be making a fuss of him.']], who: 'barney_crewe', hour: 'Mornings. I never mind.', book: 'Ensign Wyndham had a good place, in front. He was the first thing that happened.' },
        { name: 'Tell him to be ill tomorrow', line: 'Somebody has to hold the pen. He will ask a friend.', flag: 'm_barney_went', say: [['percival_wyndham', 'Ill? But somebody has to. I could ask Barney. Barney never minds.']],
          steps: [{ do: 'stay', who: 'barney_crewe', at: 'field_of_standards', where: 'way', sec: 17, label: 'See who is standing in front', lines: ['Percy has a cold. I said I would. It is only for the morning.', 'They are his boots. They pinch. What was that, just now?', ['hero', 'Sit down, Barney.'], 'I believe that I am sitting.'] }],
          end: [['percival_wyndham', 'I feel quite well now. Is Barney down yet? He has my boots.']], who: 'percival_wyndham', hour: 'Mornings, in front. I owe somebody the front.', book: 'Ensign Wyndham had a cold that morning. His boots went without him.' } ] } ],
    end: [['barney_crewe', 'I have kept Percy some breakfast. They will be making a fuss of him.']], who: 'barney_crewe', hour: 'Mornings. I never mind.',
    after: [{ if: 'm_percy_went', who: 'barney_crewe', say: 'I have the bed by the window now. I never minded the other one.' }, { if: 'm_barney_went', who: 'percival_wyndham', say: 'Nobody has brought my boots back. I have not liked to ask.' }],
    pay: { gold: 2, xp: 2, thing: { name: 'For Tomorrow, Please', slot: 'boots', text: 'One can see one\'s face in them. They have been up a hill, once. Nobody has walked down in them.' } }, book: 'Ensign Wyndham had a good place, in front. He was the first thing that happened.' },

  // Two carts met on an aqueduct one cart wide, twenty-two years ago, and both have right of way.  Leaves: a laugh, and then one counts the coffins.  A farce with a view.
  // True: the bread was for a village that has starved while they argued, and now it is the coffins that are wanted there.  Believed: somebody has to give way, and then all will be well.
  { id: 'm_cart', name: 'One Cart Wide', by: 'enid_bessel', at: 'phobos_road',
    offer: ['I have right of way. It is in writing. Look, a seal.', 'So has he. That is what comes of having six kings.', 'Twenty-two years, nose to nose. This is my third mule. We ate the others.', 'Tell him to back. I am not speaking to him until noon.'],
    yes: 'I will speak to him.', no: 'Go round him.',
    steps: [
      { do: 'meet', who: 'eustace_bunce', label: 'Speak to the other cart', lines: ['Back? I have bread for the village behind her. They are hungry.', 'Four of her coffins were empty when we met. People try to squeeze past.', ['hero', 'Change loads. Hitch the mules behind.'], 'Behind. Well. Twenty-two years, and nobody thought of behind. Damn you.'] },
      { do: 'hold', who: 'eustace_bunce', sec: 45, of: ['uc_footman'], label: 'Cover them while they change loads', lines: [['eustace_bunce', 'They can smell it! Dead for years, and they have brought plates!'], ['enid_bessel', 'Not with the oak one! Hit him with the pine! The oak is sold!'], ['eustace_bunce', 'He has bitten the loaf. The jaw has stayed in it.']] },
      { do: 'wait', places: 1, label: 'Let the bread arrive' } ],
    end: ['I took them his bread. Nobody came to the door. Nobody at all.', ['eustace_bunce', 'Then they will be wanting the coffins.'], 'They will. I have right of way.', ['eustace_bunce', 'So have I. Shall I put the kettle on?']],
    pay: { gold: 1, xp: 1, thing: { name: 'Right of Way', slot: 'ring', text: 'A king\'s seal, on a ribbon. There were two of them, and both were in the right.' } }, flag: 'm_bread_arrived',
    hour: 'Afternoons. In the mornings I am not speaking to anybody.', after: ['They have his bread in Phobos now. One roll killed a guard. They want more.'], book: 'Both carts are back in the middle, nose to nose. On one of them are the coffins for the people who had ordered the bread.' },
];
