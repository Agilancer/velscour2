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
    say: ['Bad news is a penny. Nobody wants a second page of it.', 'I put in a comma where I think they\'ll need a good cry.'] },
  sim_colley: { name: 'Sim Colley', job: 'The relief', look: 'nineteen, thin, a mail coat cut for a much larger man, an order in a tin tube round his neck', k: 'guard', model: 'folk_finn',
    say: ['I\'ve kept the colonel\'s orders dry all the way here.', 'They gave me a whistle. No idea who\'s meant to come running.'] },
  godfrey_mott: { name: 'Sergeant Godfrey Mott', job: 'Buys left boots', look: 'fifty, heavy, the right leg ash wood from the knee, one boot polished like a mirror, a brush in his fist', k: 'guard', model: 'folk_bastian',
    say: ['Got a medal for losing my leg. They buried the leg with a bigger one.', 'Which leg hurts? Depends on the weather.'] },
  rhoda_coyle: { name: 'Rhoda Coyle', job: 'Gunner, on the other side', look: 'forty-eight, arms like a smith, grey plait, sits on a little gun carriage and pushes the wheels herself', k: 'worker', model: 'folk_brina',
    say: ['I was never much of a runner anyway.', 'I hope somebody tells me when the war ends. I\'d hate to keep firing.'] },
  captain_garth: { name: 'Captain Dudley Garth', job: 'Lost his horn, once', look: 'eighty-one, straight as a nail, white moustache, on his belt an iron ring with nothing hanging in it', k: 'knight', model: 'folk_aldric',
    say: ['Everybody knows about the horn. Some of them were even there.', 'Forty wedding invitations on account of one morning.'] },

  // ---- the Camp of the Broken Banner. is: the trade they keep there, once it stands
  horace_trapnell: { name: 'Horace Trapnell', job: 'Cook. Hangman to two kings.', look: 'sixty, very large and very clean, white sleeves to the elbow, a knotted measuring cord that he never puts down', k: 'worker', model: 'npc_armor', is: 'npc_alchemist',
    say: ['Leave the ladle alone. Lovely straight neck you\'ve got there.', 'Second king paid me to hang the first. Billed them both.'] },
  cyril_twill: { name: 'Cyril Twill', job: 'Tailor, turns coats', look: 'forty, small and quick, a coat that is sky blue outside and oxblood inside, or the other way about, pins in his mouth', k: 'merchant', model: 'folk_perrin', is: 'npc_armor',
    say: ['I\'ll turn that coat inside out. Come morning you were never here.', 'Nobody needs to know what colours you\'re wearing underneath.'] },
  brida_coull: { name: 'Brida Coull', job: 'Beats swords into spoons', look: 'woman of forty-five, square, burnt apron, a row of spoons stuck through the band of her hat', k: 'worker', model: 'folk_brina', is: 'npc_upgrade',
    say: ['Six spoons from one sword. Five if you want the sword back.', 'That blade\'s been inside Colonel Blount. So has the stew.'] },
  josse_alder: { name: 'Josse Alder', job: 'Carves legs', look: 'fifty, thin, shavings in his beard, two good legs of which he is a little ashamed', k: 'worker', model: 'folk_quill', is: 'npc_weapons',
    say: ['Colonel wants a braver leg. Says the last two ran away.', 'Used to split a pair of boots between two customers. Hope they met.'] },
  nance: { name: 'Nance', job: 'Buttons', look: 'woman of sixty, broad, forty jars on a door laid flat, a shawl pinned close at the neck in all weathers, thimbles on four fingers', k: 'merchant', model: 'folk_marta', is: 'npc_gems',
    say: ['I find most of my brass buttons when I dig up the potatoes.', 'That\'s horn. That\'s bone. Let\'s not ask about the green one.'] },
  ferrers_dashwood: { name: 'Ferrers Dashwood', job: 'In debt to both sides', look: 'fifty, handsome once, one boot and one dancing shoe, a bandage where the left ear was, always half behind something', k: 'merchant', model: 'folk_halric', is: 'npc_gamble',
    say: ['I\'m quite comfortable behind this barrel. Tell them I\'ve gone out.', 'Lost my ear betting on a horse. Bloody horse wore it home.'] },
  father_orme: { name: 'Father Ezra Orme', job: 'Chaplain, six faiths, by weekday', look: 'sixty, narrow, six stoles one over another, a pencil behind each ear', k: 'church', model: 'folk_cael', is: 'npc_enchant',
    say: ['Remind me what day it is. I keep six kinds of blessings.', 'There\'s a letter I wrote for a soldier I\'d give anything to take back.'] },
  the_onion_man: { name: 'The Man with the Onions', job: 'Peels onions', look: 'seventy, beautiful hands, a sack for an apron over a very good shirt, a pale ring round his forehead where something sat for thirty years', k: 'old', model: 'folk_ferris',
    say: ['Start at the root. First order anybody ever gave me.', 'Keep your seats, please. I\'m off duty.'] },
  wilkin_skeggs: { name: 'Wilkin Skeggs', job: 'Carrots', look: 'fifty, bow-legged, a groom\'s gaiters, holds everything as if it might bolt', k: 'worker', model: 'folk_dain',
    say: ['Firm hand with a carrot. Never let it surprise you.', 'I sit beside him all day with a knife. He never looks up.'] },
  seth_lidstone: { name: 'Seth Lidstone', job: 'Gravedigger, on half pay', look: 'sixty-five, all shoulders, clay to the thigh, a carpenter\'s square hung round his neck', k: 'worker', model: 'folk_tobin',
    say: ['Six feet long, well drained. They climb right out without a word.', 'I leave the lids up while the sun\'s out.'] },
  number_nine: { name: 'Somebody in Number Nine', job: 'Resting', look: 'forty, pink, well fed, a nightcap; one only ever sees him from the chest up, over the edge of a grave', k: 'worker', model: 'folk_bjorn',
    say: ['Grave\'s empty. Mind the flowers on your way out.', 'Gave the quartermaster a good haunting. You can keep the trousers.'] },
  alban_purvis: { name: 'Alban Purvis', job: 'Carter, once', look: 'thirty, fair, very upright, a red scarf wound high under the chin in all weathers; to look round he turns from the waist', k: 'worker', model: 'folk_ulf',
    say: ['Go ahead of me. I like waiting in line.', 'Smells wonderful. I can still enjoy that part.'] },
  private_linney: { name: 'Private Linney', job: 'Dead, and improperly dressed', look: 'twenty, dead, freckled, brushed and polished, one hand holding the coat shut where the third button was', k: 'guard', model: 'folk_hale',
    say: ['I\'d best be off. Inspection\'s at ten.', 'My boots pass every time. It\'s the coat they\'re after.'] },
  private_tibbs: { name: 'Private Tibbs', job: 'Dead, not entered', look: 'thirty, dead, small, hat in both hands, a number on his collar that is somebody else\'s', k: 'guard', model: 'folk_tomas',
    say: ['Happy to wait. They\'ve given me a number, even if it belongs to someone else.', 'Clerk at the desk looked right through me. Very civil about it.'] },
  leopold_gant: { name: 'Leopold Gant', job: 'Baker. Killed in action.', look: 'forty, floury, very cheerful, a black band round his own arm', k: 'merchant', model: 'folk_gorm',
    say: ['Penny a bun. Never had a dead customer haggle yet.', 'Lovely things people write about you once you\'re buried.'] },
  luke_hallet: { name: 'Luke Hallet', job: 'Is keeping a place', look: 'thirty, bareheaded, hair stiff with lilac mud, talks with both hands', k: 'guard', model: 'folk_halvard',
    say: ['I told him they\'d feed us both. He wants proof.', 'Tried to bring my brother back that first winter. He bit me.'] },
  saul_hallet: { name: 'Saul Hallet', job: 'Does not believe it', look: 'thirty-five, the same face over the other side\'s coat, buttoned to the chin, arms folded', k: 'guard', model: 'folk_odo',
    say: ['Somebody has to pay for all that stew.', 'Checked under the table for a catch. Just legs. Most of them attached.'] },

  // ---- further on
  lancelot_fenn: { name: 'Lieutenant Lancelot Fenn', job: 'Prisoner of both sides', look: 'thirty-five, long, well shaved by somebody else, tied to a dining chair with a very neat bow', k: 'knight', model: 'folk_varric',
    say: ['Nearly dark. They prefer me facing left for the deal.', 'One army brings breakfast. The other\'s got better blankets.'] },
  captain_merridew: { name: 'Captain Merridew', job: 'Of the left-hand line', look: 'dead, grey moustache, dried mud to the hat, holds his cards against his medals', k: 'guard', model: 'npc_captain',
    say: ['Is it my deal? I could\'ve sworn it was my deal.', 'Let\'s keep this between officers, shall we?'] },
  captain_sarn: { name: 'Captain Sarn', job: 'Of the right-hand line', look: 'dead, stout, spectacles with one glass, a regimental flag spread over his knees for the crumbs', k: 'guard', model: 'folk_bastian',
    say: ['Lovely fellow across the table. Loses like a gentleman.', 'Were we fighting over a bridge? Or was that the last war?'] },
  gervase_capon: { name: 'Gervase Capon', job: 'Taster to three kings', look: 'sixty, round as a cask, green in the face, a napkin tucked in, a fork on a chain round his neck', k: 'old', model: 'folk_bjorn',
    say: ['Keep away from that handle. Smells of cherries to me.', 'Forty years dining with kings. I\'d kill for a sandwich.'] },
  phoebe_ledward: { name: 'Phoebe Ledward', job: 'Keeps the board', look: 'woman of sixty, upright, chalk to the elbow, a duster in her belt like a sword, a great black board on her back', k: 'old', model: 'folk_hilda',
    say: ['Any news? Come back tomorrow and I\'ll tell you the same thing.', 'I can write the whole report with my eyes shut.'] },
  maud_tranter: { name: 'Maud Tranter', job: 'Drives the war train', look: 'forty, soot, goggles pushed up, the left arm browner than the right from the window of the cab', k: 'worker', model: 'folk_rowena',
    say: ['Forty wagons and a chapel to haul. What do they feed the priest?', 'I keep my eye on the left window. Best view on the line.'] },
  linnet_shaw: { name: 'Linnet Shaw', job: 'At supper', look: 'twenty-eight, sleeves rolled, her best dress, scorched all along the hem, salt on her fingers', k: 'worker', model: 'folk_mira',
    say: ['Eat before ten. After that the cutlery starts melting.', 'I\'ve burned in this dress every night for years. My best one too.'] },
  clement_ashby: { name: 'Clement Ashby', job: 'Has a question', look: 'thirty, big hands, a clean collar with a smut on it, one fist always in the pocket where the ring is', k: 'worker', model: 'folk_rowan',
    say: ['Has it got that late? No? Good. I\'ve got time.', 'I keep my watch set by that tower.'] },
  percival_wyndham: { name: 'Ensign Percival Wyndham', job: 'Has been chosen', look: 'twenty-two, sky blue and white, a plume a metre high that he has to think about in doorways, stockinged feet', k: 'knight', model: 'folk_rowan',
    say: ['I know it\'s only a pen. I still want to hold it properly.', 'Been practising how to stand. Harder than it looks.'] },
  barney_crewe: { name: 'Ensign Barney Crewe', job: 'Never minds', look: 'twenty-four, broad, freckled, the same sky blue a size too small, usually with somebody else\'s hat in his hand', k: 'knight', model: 'folk_finn',
    say: ['Percy likes a window bed. I can sleep anywhere.', 'I\'ll look after the coats. Somebody has to.'] },
  lucas_umber: { name: 'Lucas Umber', job: 'Painter to two courts', look: 'fifty, ash to the knee, burnt-out candles round the brim of his hat, a rag at his belt that has seen more use than the brush', k: 'worker', model: 'folk_zebulon',
    say: ['Painting a king is easy. Half of him\'s collar.', 'Painted a duke in gloves once. Happiest year of my life.'] },
  enid_bessel: { name: 'Enid Bessel', job: 'Carts coffins', look: 'woman of fifty, oilskins, a pipe turned upside down against the rain, a deed with a seal worn like a bib', k: 'merchant', model: 'folk_rowena',
    say: ['See that red patch in the distance? That\'s Thornwall.', 'The mule\'s snoring. I\'m wide awake.'] },
  eustace_bunce: { name: 'Eustace Bunce', job: 'Carts bread', look: 'sixty, mild, moss on both shoulders with flour in it', k: 'merchant', model: 'folk_ferris',
    say: ['Softest bread in town when I left. Broke an axle with it yesterday.', 'First mule tasted best. We still had thyme.'] },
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
    offer: [{ say: 'Threepence to read a letter, four to write it. No filthy limericks.', act: 'read' }, 'I read Corporal Varley\'s letters to his wife Joan. Wrote her replies too.', 'Joan died seven years ago. I kept writing so Ned wouldn\'t lose heart.', 'Now he says he\'s coming home. Find him before he finds an empty house.'],
    yes: 'I\'ll look for Ned.', no: 'Let him come home.',
    steps: [
      { do: 'follow', label: 'Trace Corporal Varley {n}/{of}', signs: [['v_barr_roster', 'Varley, E. Forty marks for attendance. On the next line the ink froze.'], ['v_barr_mess', 'Ned cut his name into the table. The soup\'s a block of ice.'], ['v_barr_letters', 'Seven unopened letters from Joan. Nobody left to read them aloud.']] },
      { do: 'slay', foe: 'uc_footman', name: 'Corporal Ned Varley', title: 'Present', size: 1.15, trait: 'shell', where: 'far', rise: 'Corporal Varley reporting! Frozen solid, sir, but reporting!', fall: 'Any post from Joan?', label: 'Put Corporal Varley to rest', then: [['it', 'Joan\'s first letter lies folded against his chest, worn through at the creases.']] } ],
    home: true, end: [['hero', 'Ned died that first winter.'], 'He went before Joan, then. They\'re both gone.', 'Sit down. Sorry. I need the chair myself.', 'Who\'s been writing to me all these years?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Yours, Ned', slot: 'amulet', text: 'A cross, a blot and the print of a thumb. It was the only part of the letter that was his.' } },
    hour: 'Mornings till ten. Then I read out the post.', after: ['My pen keeps straying back to the words "Dear Ned".'], book: 'Both Varleys are dead. Muriel has been writing as Joan for seven years. Who\'s been answering as Ned?' },

  // They asked for a thousand men to take over the guard. It went through the office, and what came out is a boy of nineteen who needs a signature.  Leaves: something cold at the back of the neck.  A farce with a trapdoor.
  // True: whoever takes over the guard is the guard, until somebody takes his place.  Believed: one signature, and he can go home. (Nobody here knows of whom this is also true. Nobody is to say so.)
  { id: 'm_relief', name: 'A Thousand Men', by: 'sim_colley', at: 'abandoned_barracks',
    offer: ['Sim Colley, reporting for duty. I\'m here to relieve the garrison.', 'They asked for a thousand soldiers. Sent me instead.', 'All I need\'s the commander\'s signature.', 'I knocked. Something started screaming. Then chewing. You first, please.'],
    yes: 'I\'ll get that signature.', no: 'I like it by the fire.',
    steps: [
      { do: 'guardian', label: 'Defeat the garrison commander', then: [['hero', 'Signature here, please.'], ['it', 'The hand comes off with the pen. No signature.']] },
      { do: 'order', where: 'end', things: ['v_barr_colours', 'v_barr_drums', 'v_barr_stove'], rhyme: 'Light the colours first, then the drum, then the stove. Guard dismissed.', wrong: 'uc_footman:2', label: 'Light the signals in order {n}/{of}', then: [['it', 'The men on the wall sit down. One takes his boots off, feet included.']] } ],
    home: true, end: ['My orders say I stay here till somebody takes my place.', 'That\'s fine for a thousand men. What do I do when I need a piss?', ['hero', 'You are relieved.'], 'Oh, thank you. I thought I\'d be here for good.', 'Hang on. Who relieves you?'],
    pay: { gold: 1, xp: 1, thing: { name: 'Mail Coat, Relief, One', slot: 'chest', text: 'It was cut for a larger man. So was the order.' } }, flag: 'm_colley_relieved',
    hour: 'Mondays if you can tell me when I\'m relieved.', after: ['Still got my orders. Nice to have an end to them.'], book: 'Sim Colley relieved the entire garrison. I relieved Sim Colley. He\'s the only one who asked who takes my place.' },

  // A sergeant with one leg has shared every pair of boots with a woman he has never seen; now her note says that she needs no more of them.  Leaves: one laughs, and would like to see them walk in.  A love story by the pair, with a gun in it.
  // True: the frost has had her other foot as well.  Believed: she is dead, or has found somebody with two.
  { id: 'm_boot', name: 'She Takes the Rights', by: 'godfrey_mott', at: 'skull_catacombs',
    offer: [{ say: 'Left boots only. My right leg\'s ash wood. Had woodworm twice.', act: 'polish' }, 'A woman buys the right boot every time I buy the left.', 'We leave notes in the toes. She says I walk like a siege engine.', 'Last note says she won\'t need another. Find her before I go hopping off.'],
    yes: 'I\'ll follow the boots.', no: 'Give her some space.',
    steps: [
      { do: 'find', what: 'v_barr_boots', at: 'moonlit_necropolis', where: 'way', as: 'read', n: 3, label: 'Search the right boots {n}/{of}', lines: ['Twice resoled. His note still tucked inside. "Is your house cold too?"', 'Worn thin on one side. "Fifty today. Nobody knows."', 'A brand new boot. Nobody\'s ever worn it.'] },
      { do: 'hold', who: 'rhoda_coyle', at: 'moonlit_necropolis', where: 'far', sec: 45, label: 'Defend Rhoda at her gun', lines: [['rhoda_coyle', 'Cover me while I load! If I can\'t run, neither can these bastards!'], ['rhoda_coyle', 'Ha! Split him in two! Oh hell, the legs are still coming!'], ['rhoda_coyle', 'Forty yards by moonlight, sitting down. You saw that, didn\'t you?']] },
      { do: 'give', who: 'rhoda_coyle', what: 'the new boot', at: 'moonlit_necropolis', where: 'far', label: 'Give Rhoda the unworn boot', lines: ['Beautiful work. Now where would I put it?', 'Lost the last foot to frost. Came off in the old boot.', ['hero', 'The man who buys the left one\'s looking for you.'], 'He won\'t have to chase me far.'] } ],
    end: ['Both feet? Well, she\'s got wheels. I\'ve got a leg. We\'ll manage.', 'Tell her Wednesday. I\'ll get a running start on Tuesday.'],
    pay: { gold: 1, xp: 1, thing: { name: 'It Pinches', slot: 'boots', text: 'A pair at last, left and right. In each toe is a bit of paper, folded very small.' } },
    hour: 'Nights. It\'s the missing leg that keeps me up.', after: ['She knew my tread from the gate. Siege engine, she says.'], book: 'Godfrey and Rhoda have stopped leaving notes in their boots. On Wednesdays they meet for supper by a tomb.' },

  // A war horn lies where somebody threw it, and the old man who threw it is proud of that to this day: his forty went home.  Leaves: one does not know what one would have said.  A terrible one. The choice hurts, and is meant to. The ditch and the cairns are closed to jokes.
  // True: forty others on the left did not know that it was off, and went alone.  Believed: here somebody did one good thing, and it cost nobody anything.
  { id: 'm_horn', name: 'Five to Six', by: { thing: 'p_warhorn', where: 'side', line: 'A war horn lies deep in the thorns. Someone threw it hard.' }, at: 'forsaken_wilds',
    offer: [['it', 'Teeth marks score the mouthpiece. The signal never sounded.'], ['hero', 'Who was waiting to hear it?']],
    yes: 'Trace the abandoned signal.', no: 'Leave the horn here.',
    steps: [
      { do: 'follow', label: 'Search both sides of the hill {n}/{of}', signs: [['v_hurdle', 'Forty men waited in the right ditch. No blood. Tracks lead home.'], ['p_cairn', 'Left ditch. Forty cairns on the slope beyond it. They charged alone.'], ['v_markstone', 'On the last stone someone scratched "We looked to the right."']] },
      { do: 'hold', what: 'p_warhorn', at: 'forsaken_wilds', where: 'far', sec: 45, of: ['uc_footman', 'uc_pikeman'], label: 'Sound the horn and hold your ground', lines: [['it', 'Your blast brings the cairns down. Hands shove the stones aside.'], ['it', 'The dead charge down the hill. Their signal\'s come years too late.'], ['it', 'The last soldier looks right. This time someone stands beside him.']] },
      { do: 'meet', who: 'captain_garth', at: 'hollow_bastion', label: 'Find Captain Garth at the bastion', lines: ['My old horn! Gather round, lads. This is the one!', 'I was to signal my men to charge. Threw it into a thorn bush instead.', 'Saved forty lives. Half this valley calls one of those men Grandad.', 'Best thing I ever did. You\'ve seen the hill, then?'] },
      { do: 'choose', title: 'Do you tell Garth about the left flank?', opts: [
        { name: 'Say that it was quiet there', line: 'Let him remember the forty men he saved.', usual: true, say: [['captain_garth', 'Quiet enough to hear the lads walking home.']], end: [['captain_garth', 'Tonight I\'ll show them how I threw it. With the actual horn!']], book: 'Garth shows the horn in the chapel every Sunday. Nobody visits the graves on the left.' },
        { name: 'Tell him who was on the left', line: 'Tell him forty others charged without his support.', flag: 'm_garth_knows', say: [['captain_garth', 'The left flank? But they\'d have heard... Oh, God. They heard nothing.'], ['hero', 'They kept looking to the right for you.']], end: [['captain_garth', 'How long do you suppose they waited for us?']], book: 'Garth stopped telling the story. At five to six each morning he stands facing the left flank.' } ] } ],
    end: [['captain_garth', 'Tonight I\'ll show them how I threw it. With the actual horn!']], who: 'captain_garth', hour: 'Five to six. I\'m always awake by then.', after: [{ ifnot: 'm_garth_knows', who: 'captain_garth', say: 'Showed them the throw in chapel. Caught the priest twice.' }, { if: 'm_garth_knows', who: 'captain_garth', say: 'I can\'t tell that story any more. I see the other forty.' }],
    pay: { gold: 1, xp: 1, thing: { name: 'The Ring It Hung From', slot: 'ring', text: 'He threw the horn as far as he could. The ring he has never been able to get off.' } }, book: 'Garth shows the horn in the chapel every Sunday. Nobody visits the graves on the left.' },

  // ============================================================================================ the Camp of the Broken Banner
  // The cook was hangman to two kings and never an inch out; now there is a ladleful too many in the pot every morning.  Leaves: one's own throat.  A courtesy between two men who have met before, with a colonel in it who has not one courtesy in him. The rule of the town, from the inside.
  // True: a man he hanged pours it back, because he cannot swallow and does not like to be the exception.  Believed: somebody has miscounted, or is not hungry.
  { id: 'm_over', name: 'One Ladle Over', by: 'horace_trapnell', at: 'broken_banner',
    offer: [{ say: 'Twelve stone four, I\'d say. Used to weigh men by eye for the gallows.', act: 'stir' }, 'Now I serve stew. Four hundred and twelve mouths. Same number of ladles.', 'Pot\'s empty at dusk. By morning one helping\'s back.', 'Fetch me a clean straining cloth off Colonel Blount. Then find who\'s wasting supper.'],
    yes: 'I\'ll get you that cloth.', no: 'It\'s just soup.',
    steps: [
      { do: 'slay', foe: 'uc_footman', at: 'no_kings_land', where: 'far', name: 'Colonel Hector Blount', title: 'Has Never Retreated', size: 1.45, with: 'uc_footman:2', trait: 'fumbles', rise: 'A Blount never retreats! I charged the other way! Three times!', fall: 'Spare the shirt! Take a leg, I\'ve got two!', label: 'Kill Colonel Blount for his clean shirt' },
      { do: 'follow', at: 'broken_banner', label: 'Trace the extra helping {n}/{of}', signs: [['h_cauldron', 'Stew runs down the back of the pot, away from the queue.'], ['t_barrel', 'A washed helmet with a strap that\'s been cut loose and tied again.'], ['h_bench', 'A worn spot on the bench. The man in the scarf sits bolt upright.']] },
      { do: 'meet', who: 'alban_purvis', label: 'Speak to the man in the scarf', lines: ['I put mine back. Haven\'t swallowed a thing since the hanging.', 'Everybody gets a ladleful here. I\'d hate to be the exception.', 'Trapnell put the rope on himself. Never saw my face under the hood.', 'Tell him it was quick. Don\'t say how quick. He keeps records.'] } ],
    home: true, end: [['hero', 'Purvis can\'t swallow. Says the hanging was quick.'], 'Alban Purvis. Eleven stone two. Stole a ham.', 'Did he happen to say how quick?', { say: 'Hand me that shirt. I\'ll strain his stew myself.', act: 'stir' }],
    pay: { gold: 1, xp: 1, thing: { name: 'Six Foot One', slot: 'amulet', text: 'A length of rope with a ticket on it: eleven stone two, fair hair, polite. He kept them all.' } },
    hour: 'From four till the soup boils. I\'m up early anyway.', after: ['Strain his helping twice now. Stays down a little longer.'], book: 'Trapnell strains the stew through a colonel\'s shirt for the man he hanged. The pot stays empty now.' },

  // In the line for stew stands a helmet that has kept somebody's place for seven winters; one takes it to him.  Leaves: warm hands, and a finger. One of the good ones.  A quarrel between brothers. The rule of the town, from the outside.
  // True: he went to fetch his brother from the other side, and the brother has been asking ever since what the catch is.  Believed: whoever left it there is dead.
  // Twenty-one lines: one of them is only said when things go wrong on the way.
  { id: 'm_place', name: 'Everybody Gets One', by: { thing: 'v_barr_bucket', where: 'gate', line: 'A steaming helmet of stew holds someone\'s place in the queue.' }, at: 'broken_banner', need: { done: ['m_over'] },
    offer: [['horace_trapnell', 'Luke Hallet\'s helmet. Went to fetch his brother seven winters back.'], ['horace_trapnell', 'I still fill it every night. Rule here is everybody gets a ladleful.'], ['hero', 'How about I take it to him for once?']],
    yes: 'Bring Luke his supper.', no: 'Leave the helmet.',
    steps: [
      { do: 'carry', what: 'v_barr_bucket', name: 'A helmet of stew', rule: 'whole', to: 'gate', label: 'Carry the full helmet without spilling', lines: { up: 'Hot onions sting your eyes. The stew\'s right up to the brim.', out: 'The queue closes behind you, then opens to leave Luke his place.' } },
      { do: 'hold', what: 'v_campfire', at: 'no_kings_land', where: 'way', sec: 40, label: 'Defend the fire while the stew heats', lines: [['it', 'The stew\'s cold. So\'s the poor devil who lit this fire.'], ['it', 'A finger floats up. That wasn\'t in the recipe.'], ['it', 'You fish it out. Most of it. The stew bubbles.']] },
      { do: 'listen', who: ['luke_hallet', 'saul_hallet'], at: 'no_kings_land', where: 'way', label: 'Overhear the Hallet brothers', lines: [['saul_hallet', 'You\'re my brother, Luke. You want me to eat with the enemy?'], ['luke_hallet', 'At the Banner they\'ll feed you whatever colours you\'re wearing.'], ['saul_hallet', 'Seven winters you\'ve said that. We\'ve eaten the mule. Then the colonel.'], ['luke_hallet', 'There\'s potatoes in this, Saul. Look.'], ['saul_hallet', 'There were potatoes in the colonel too.']] },
      { do: 'lead', who: 'saul_hallet', at: 'no_kings_land', to: 'end', label: 'Escort Saul through No King\'s Land', lines: { up: 'One potato proves nothing. All right, lead on.', on: ['What happens if I tell them whose side I\'m on?'], fear: 'Knew there\'d be a bloody catch!', out: 'So where do I queue for supper?' } } ],
    end: [['horace_trapnell', 'Told me twice he was the enemy. Told him twice to mind the steam.'], ['saul_hallet', 'Can I have seconds? Just testing the rule.']], who: 'saul_hallet', hour: 'One evening. I\'d like to see what the catch is.', after: [['saul_hallet', 'Extra onions. That\'s how they get you to talk.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Seven Winters, Still Warm', slot: 'helm', text: 'For seven years they filled this helmet with stew. Mind the fingernail in the strap.' } }, book: 'Luke and Saul eat at the same table again. Twenty-three ladlefuls and Saul\'s still waiting for the catch.' },

  // A dead private is a button short and gets put on extra digging for it every night; the button woman looks for it every evening and never finds it.  Leaves: one does up one's own coat.  A mother's story in which nobody says the word. The choice hurts.
  // True: she has had it on a string round her neck since the beginning; as long as he is short of it he comes to her table.  Believed: it is a very small button and a very large war.
  { id: 'm_button', name: 'The Third Button', by: 'private_linney', at: 'broken_banner', need: { done: ['m_place'] },
    offer: ['Third button down. Missing. I\'m out of uniform.', 'Every night they put me on grave duty for it.', 'Every dawn I finish digging. One button and I could lie down.', 'Brass lion facing right. Try the graves I dug last night.'],
    yes: 'I\'ll search the graves.', no: 'Can\'t you pin it shut?',
    steps: [
      { do: 'find', what: 'v_bell_grave', n: 3, at: 'no_kings_land', where: 'way', as: 'dig', wakes: 'uc_footman:2', label: 'Search Linney\'s graves {n}/{of}', lines: ['Square pit. One spoon and most of a foot.', 'He disturbed an old burial and put the bones back in alphabetical order.', 'Two knee prints at the bottom of this one. No button.'] },
      { do: 'listen', who: ['private_linney', 'nance'], at: 'broken_banner', label: 'Listen at Nance\'s button stall', lines: [['private_linney', 'Evening, ma\'am. Brass lion facing right. Any luck?'], ['nance', 'I\'ll check... No, love. Try again tomorrow.'], ['private_linney', 'Thank you, ma\'am. Always so kind to me.'], ['nance', 'Have you had your supper, lad?']], then: [['it', 'A brass lion peeks from under her shawl. Facing right.']] },
      { do: 'choose', title: 'Ask Nance for the button?', lines: [['nance', 'First button my boy ever learnt to fasten on his own.']], opts: [
        { name: 'Say nothing', line: 'Let her see him every evening. He\'ll keep digging all night.', usual: true, say: [['nance', 'I asked for my evenings with him back. Didn\'t know it\'d cost him nights.']], end: ['Still nothing? Never mind. I\'ll try her stall again tomorrow.'], hour: 'Evenings. But not at ten.', book: 'Every evening Nance hides her son\'s button to see him again. Every night he digs till dawn.' },
        { name: 'Hold out your hand for it', line: 'Let Linney rest. He won\'t have a reason to visit Nance again.', flag: 'm_linney_lies', say: [['nance', 'Here, let me. You\'ll sew it on crooked.'], ['private_linney', 'Much obliged, ma\'am. Have we met before?'], ['nance', 'Never mind, love. Turn round. Let me see how smart you look.']], end: [['nance', 'I\'ll close before ten now. He was the only one who came that late.']], hour: 'Ten at night. I have nothing on at ten.', book: 'Nance sewed the lion button onto her son\'s coat. Linney finally lay down. She shuts the stall early now.' } ] } ],
    end: ['Still nothing? Never mind. I\'ll try her stall again tomorrow.'], who: 'nance', hour: 'Any evening except at ten.', after: ['She turns out every jar for me. Takes her time.'],      // with m_linney_lies he has gone: take him out of the line
    pay: { gold: 1, xp: 1, thing: { name: 'Improperly Dressed', slot: 'chest', text: 'A private soldier\'s coat with a gap over the heart. The wind has been in and out of it for years.' } }, book: 'Every evening Nance hides her son\'s button to see him again. Every night he digs till dawn.' },

  // A man who peels onions had forty thousand men once, and knew one of them by name; he would like to hear that this one got home.  Leaves: one laughs aloud, and then somebody is not laughing.  A comedy of manners with a pale ring round its forehead, and a chase in the middle.
  // True: Dunmow was the horse. And it is the hero who has just put him down.  Believed: he knew one. (The groom does not spare him out of kindness. He sits beside him with a knife, and wants to be asked.)
  { id: 'm_onions', name: 'The One He Knew by Name', by: 'the_onion_man', at: 'broken_banner',
    offer: [{ say: 'Onions. That\'s why my eyes are running.', act: 'chop' }, 'Had forty thousand men under me once. Knew one by name.', 'Dunmow held my horse in the rain. I made a point of thanking him.', 'Find out if he lived. The others keep asking me for their legs back.'],
    yes: 'I\'ll look for Dunmow.', no: 'Ask the wounded.',
    steps: [
      { do: 'slay', foe: 'uc_rider', at: 'no_kings_land', where: 'way', name: 'Dunmow', title: 'Known by Name', size: 1.25, trait: 'runs', rise: 'Get me down! Died three winters ago and he STILL won\'t stop!', fall: 'Thank you! That bastard galloped straight through my funeral!', label: 'Bring down Dunmow and the dead rider', then: [['it', 'A slip under the saddle reads "King\'s horse. Held by W. Skeggs."']] },
      { do: 'meet', who: 'wilkin_skeggs', at: 'broken_banner', label: 'Find W. Skeggs in camp', lines: ['That\'s me. I chop carrots right beside His Majesty.', 'Dunmow was the horse you just put down.', 'The king asked "Who\'s this?" I thought he meant the horse.', 'Both my brothers died in that ditch. He remembers the bloody horse.'] } ],
    home: true, end: [['hero', 'Your groom\'s right beside you chopping carrots.'], 'Dunmow? Just there? All this time?', ['hero', 'Dunmow was your horse.'], 'My horse. Oh, hell. I thanked the horse.', 'What\'s the fellow\'s name? Wait. I\'ll ask him myself.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Dunmow', slot: 'amulet', text: 'A horse brass, kept very bright. Of forty thousand in that army he was the one the King knew by name. He got as far as you.' } },
    hour: 'Sundays. I\'ve kept people waiting long enough.', after: ['Skeggs. Brothers Wat and Joe. Thirty-one names so far.'], book: 'The king knew his horse by name. Now he\'s learning the names of the men who rode for him.' },

  // A gravedigger is on half pay because his dead get up every evening and go to work; only Number Nine stays, and he would like to know what he did right.  Leaves: a grin that lasts.  A farce in a churchyard, seen from the bottom of a grave.
  // True: Number Nine is alive and has never been so comfortable, and Seth knows it.  Believed: here at last is one who rests in peace.
  { id: 'm_grave', name: 'Number Nine Stays In', by: 'seth_lidstone', at: 'broken_banner',
    offer: [{ say: 'Watch the edge there. Just got that grave square.', act: 'stamp' }, 'They dock half my wages when the dead climb out at dusk.', 'Every grave empties except number nine. Five years he\'s stayed put.', 'Lie in number ten tonight. Listen for what I got right.'],
    yes: 'I\'ll try the grave next door.', no: 'Leave him in peace.',
    steps: [
      { do: 'stay', what: 'v_bell_grave', pose: 'lie', sec: 15, label: 'Lie down in Number Ten', lines: [['it', 'Dusk. The whole row climbs out. Two men share a leg.'], ['it', 'Someone rolls over in number nine and lets out a magnificent fart.'], ['number_nine', 'Is he gone? Five years of peace and quiet in here. Don\'t spoil it.']], then: [['number_nine', 'Left wall\'s damp. Fetch some dry planks and I\'ll haunt someone for you.']] },
      { do: 'take', what: 'a dry plank', n: 3, of: ['uc_pavise', 'uc_footman'], at: 'no_kings_land', label: 'Strip dry planks from shields {n}/{of}' },
      { do: 'listen', who: ['seth_lidstone', 'number_nine'], at: 'broken_banner', label: 'Listen as Seth checks on number nine', lines: [['seth_lidstone', 'Evening, Nine. Nice and dry now?'], ['number_nine', 'Left side\'s a treat. Thanks.'], ['seth_lidstone', 'That\'ll be the drain talking.'], ['number_nine', 'Of course. Drains get lonely.'], ['seth_lidstone', 'Brought the drain a bit of cheese.']] } ],
    home: true, end: ['Well? What\'s keeping him in there?', ['hero', 'He\'s comfortable. Quite the appetite, too.'], 'I take pride in my work. Still waiting on a thank you from the rest.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Square at the Corners', slot: 'weapon', text: 'It has dug four hundred graves, and one of them gave satisfaction.' } },
    hour: 'Nights. They\'re all out and I\'m here anyway.', after: ['Drain\'s working nicely. Asking for a pillow now.'], book: 'Number nine has dry walls, cheese and a second blanket. Seth is remarkably obliging for a gravedigger.' },

  // A dead man was left off the list of the fallen because the page was full, and his wife cannot have the pension; there would be room, if somebody came off it.  Leaves: ink on one's fingers.  A terrible one, with stamps. The choice hurts.
  // True: the baker who sells the buns is on it, and very happy to be dead; and no sum of this kind can be put right without somebody getting up.  Believed: a clerk's mistake can be mended.
  { id: 'm_sum', name: 'Not on the List', by: 'private_tibbs', at: 'broken_banner', need: { done: ['m_onions'] },
    offer: ['Sorry to bother you. I\'m dead and the clerk forgot to put me down.', 'Says the page is full. Till I\'m on that list my wife gets no pension.', 'Find it in the Haunted Library. Mind the clerk. He bites.'],
    yes: 'I\'ll check the death roll.', no: 'I haven\'t got all year.',
    steps: [
      { do: 'find', what: 't_lectern', at: 'haunted_library', where: 'way', as: 'read', label: 'Read the list of war dead', lines: ['Official count reported to the King, 11,204 fallen. No amendments.'], then: [['hero', 'Gant, L., baker? He sold me a bun this morning.']] },
      { do: 'slay', foe: 'bone_tallyman', at: 'haunted_library', where: 'far', name: 'The Clerk of the Fallen', title: 'Final', size: 1.4, trait: 'grows', rise: 'Final means FINAL! Get down there and stay counted!', fall: 'Eleven thousand two hundred and five. Bugger.', label: 'Defeat the clerk guarding the list' },
      { do: 'meet', who: 'leopold_gant', at: 'broken_banner', label: 'Ask the baker why he\'s listed as dead', lines: ['Killed in action. Best thing that ever happened to me.', 'They sent my wife a leg. She buried it with honours. I\'ve still got both.', 'If I\'m alive I\'m a deserter. They\'ll hang me.'] },
      { do: 'choose', title: 'How do you add Tibbs to the roll?', lines: [['it', 'The King has his total. One more name puts the whole count out.']], opts: [
        { name: 'Strike out Gant', line: 'Secure the pension by exposing Gant as a deserter.', flag: 'm_gant_wanted', say: ['That fits neatly. I haven\'t taken another man\'s place, have I?'], end: [['leopold_gant', 'Two soldiers want a word about my being alive. I\'ve offered them buns.']], book: 'Tibbs is officially dead. His wife gets her pension. The soldiers have come for Gant.' },
        { name: 'Write him in the margin', line: 'Keep Gant safe. The new total will force a recount.', usual: true, say: ['There I am, by the binding! Look close and you\'ll see me.'], end: ['They caught the extra name. Eleven thousand of us got up for a recount.', 'Fellow beside me just got to sleep. Been trying since spring.'], book: 'I squeezed Tibbs into the margin to spare Gant. The army woke eleven thousand dead to check the count.' } ] } ],
    end: ['They caught the extra name. Eleven thousand of us got up for a recount.', 'Fellow beside me just got to sleep. Been trying since spring.'], hour: 'Saturdays. Nobody would miss me then.', after: ['That list goes on for ever. And every one had somebody at home.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Errors Excepted', slot: 'ring', text: 'A clerk\'s seal. He set it under eleven thousand men, and was out by one.' } }, book: 'I squeezed Tibbs into the margin to spare Gant. The army woke eleven thousand dead to check the count.' },

  // A chaplain has written home for a dead corporal for so long that he has promised to come home; now he sends the truth, by you.  Leaves: one is happy for two people who are lying to each other, or sorry for two who have stopped.  The end of a love story that has only just begun. (After m_varley.)
  // True: the widow he confesses to is dead as well, and the woman who reads it has to decide what Joan would say.  Believed: a wife will hear today that she has been a widow for years.
  // One line of what he says afterwards is only heard by whoever has been in No King's Land since Tam Fallow's three words were answered (long, l_over).
  { id: 'm_post', name: 'Dear Ned', by: 'father_orme', at: 'broken_banner', need: { done: ['m_varley'] },
    offer: ['Six faiths to tend, one for each day. On the seventh I write letters.', 'I wrote Ned Varley\'s for him. When he died I couldn\'t bring myself to stop.', 'His Joan writes such lovely replies. I even promised her I\'d come home.', 'Here\'s the truth. Deliver it before I burn the bloody thing again.'],
    yes: 'I\'ll get this to Muriel.', no: 'Burn it if you like.',
    steps: [
      { do: 'give', who: 'muriel_pollard', what: 'the chaplain\'s letter', at: 'herrington_hollow', label: 'Bring Orme\'s letter to Muriel in the Hollow', lines: ['That\'s Ned\'s writing! Let me see.', 'A chaplain? This man once told me he\'d milked a hen.', 'A page and a half begging Joan\'s pardon. Poor soul.', 'Clear the road through No King\'s Land. I need tonight to think.'] },
      { do: 'kill', n: 12, at: 'no_kings_land', label: 'Kill foes in No King\'s Land {n}/{of}' },
      { do: 'choose', at: 'herrington_hollow', label: 'Return to Muriel in the Hollow', title: 'Whose name should Muriel sign?', lines: [['muriel_pollard', 'I wrote two replies. Didn\'t sleep a wink. Which do we send?']], opts: [
        { name: 'There is no hurry, Ned', line: 'Keep writing as the Varleys. They\'ll have a letter each week.', usual: true, flag: 'm_varleys_go_on',
          steps: [{ do: 'letter', at: 'broken_banner', hand: 'neat', from: 'Joan Varley', label: 'Read Joan\'s letter at the Banner', text: 'Dear Ned, a chaplain writes to say you\'re dead. I do wish they\'d check these things first. I\'ve had the roof mended. The hen\'s up there again. As for coming home, take your time. Just write and tell me why you\'re late. Those are my favourite letters. Your Joan.' }] },
        { name: 'Joan is dead. I am Muriel', line: 'Let Orme learn who has really been answering him.', flag: 'm_muriel_signed',
          steps: [{ do: 'letter', at: 'broken_banner', hand: 'neat', from: 'Muriel Pollard', label: 'Read Muriel\'s letter at the Banner', text: 'Dear Father, Joan Varley died of a cough seven years ago. I\'m the woman who wrote for her. One way and another you\'ve spent seven years married to me. I invented the roof. The hen was quite real and is also dead. I charge fourpence a letter. Consider us even. Muriel Pollard.' }],
          end: ['Seven years I\'ve been faithful to a woman who wasn\'t Joan.', ['hero', 'She was writing to a man who wasn\'t Ned.'], 'Well, then. How does one address a stranger after seven years?'], hour: 'Six days. On the seventh I sit in front of a sheet of paper.', book: 'Muriel signed her own name. Father Orme has burned four replies so far. Most of the fifth is about the hen.' } ] } ],
    home: true, end: ['Consulted all six faiths. No objections to keeping a dead man in ink.', 'Remind me how to begin?', ['hero', 'Start with "Dear Joan."']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Quarrel About a Hen', slot: 'offhand', text: 'Seven years of letters, tied up with wool. She does not do poems. There is one in here.' } },
    hour: 'Six days a week. On the seventh I write to my wife.', after: ['Still wondering about that hen. She sounded so convincing.', { if: 'l_over', say: 'I wrote Tam Fallow\'s last request for him. His answer came. Tam\'s gone.' }], book: 'Muriel and Father Orme still write as Joan and Ned. In their letters even the hen is alive and well.' },

  // In a camp full of deserters somebody stands in the rain at five and calls the roll. They want him stopped, kindly; they have tried throwing things.  Leaves: one stands up straight, alone in one's kitchen.  A bitter comedy that turns over in its sleep. The roll itself is closed to jokes. (After m_relief.)
  // True: he reads out the garrison whose place he took, because somebody ought to notice who is absent.  Believed: he is calling them.
  // Twenty-one lines on either way: the roll is the scene, and it needs its six. Four hundred men, the same four hundred as in the Hollow (h_regret).
  { id: 'm_five', name: 'Five in the Morning', by: 'cyril_twill', at: 'broken_banner', need: { done: ['m_relief'] },
    offer: [{ say: 'Hold the seam flat. That\'s it. Now, about this morning racket.', act: 'fit' }, 'We\'re deserters here. Last thing we want is somebody calling the roll.', 'Every morning at five that lad stands out in the rain reading names.', 'Ask him nicely to stop. We\'ve tried boots. Bastard ducks.'],
    yes: 'I\'ll speak to him at five.', no: 'He\'ll tire himself out.',
    steps: [
      { do: 'stay', who: 'sim_colley', sec: 17, label: 'Join Sim Colley for roll call', lines: ['First name. Abbot!', 'I give each man time to answer. Common courtesy.', ['hero', 'The garrison\'s gone, Sim.'], 'I know. Somebody ought to notice they\'re missing.'] },
      { do: 'choose', title: 'Do you answer for Abbot?', opts: [
        { name: 'Say: here', line: 'Stand in for a soldier you\'ve never met.', usual: true, flag: 'm_hero_present', say: [['sim_colley', 'Abbot present! Thank you. That\'s one accounted for.']] },
        { name: 'Leave the gap', line: 'Let the dead man\'s place stay empty.', say: [['sim_colley', 'That\'s the sound I usually get.'], ['it', 'A sleepy voice from a tent mutters, "Here."']] } ] },
      { do: 'give', who: 'cyril_twill', what: 'the roll', label: 'Bring the roll to Cyril Twill', lines: ['Four hundred names? Hell of a strain on one throat.', 'Leave that with me. We\'ll split the names between us.'] },
      { do: 'listen', who: ['sim_colley', 'cyril_twill'], label: 'Listen to the next morning\'s roll call', lines: [['sim_colley', 'Number one. Abbot!'], ['cyril_twill', 'Here, lad.'], ['sim_colley', 'Two. Ames!'], ['horace_trapnell', 'Present! Somebody stir the stew for me.'], ['sim_colley', 'Three hundred and eighty. Varley!'], ['father_orme', 'Here. Ned Varley is here.']] } ],
    home: true, end: ['I answered to four names before breakfast.', 'One of them was apparently a right bastard. Said "here" anyway.'],
    pay: { gold: 2, xp: 2, thing: { name: 'Present, More or Less', slot: 'helm', text: 'A forage cap, turned once. It has answered to four names, and none of them was under it.' } },
    hour: 'After dark. I can be on either side by then.', after: ['Five sharp tomorrow. I\'m three privates and a corporal.'], book: 'The whole camp takes roll with Sim now. Four hundred men answer to their names in two hundred voices.' },

  // Two dead captains play cards for a prisoner every night, and nobody ever wins him twice running. A gambler wants to know which of them cheats, and then they deal the hero in.  Leaves: a smile with something behind it.  A card trick. The end of Sim Colley's road. (After m_five.)
  // True: both cheat, and both in order to lose, for whoever wins has to have the man shot, and the war goes on.  Believed: they are fighting over a man.
  { id: 'm_stake', name: 'Won and Lost', by: 'ferrers_dashwood', at: 'broken_banner', need: { done: ['m_five'] },
    offer: ['Stand close. Both those men behind you want their money back.', 'I bet on two dead captains playing cards for a prisoner.', 'Neither ever wins twice running. Four thousand hands. Someone\'s cheating.', 'Find out who before I lose my other ear.'],
    yes: 'I\'ll watch them play.', no: 'Try paying your debts.',
    steps: [
      { do: 'meet', who: 'lancelot_fenn', at: 'no_kings_land', where: 'far', label: 'Find Lieutenant Fenn in No King\'s Land', lines: ['Leave the ropes on. They\'re very particular about the knot.', 'Four thousand games for me. Never felt so popular.', 'Hide behind the dead horse. They deal at dusk.'] },
      { do: 'listen', who: ['captain_merridew', 'captain_sarn'], at: 'no_kings_land', where: 'far', label: 'Watch the captains from behind the horse', lines: [['captain_merridew', 'I saw that queen slide under the table.'], ['captain_sarn', 'And I saw you sit on two kings.'], ['captain_merridew', 'Two wins running ends the truce. One win if it\'s a stranger.'], ['captain_sarn', 'Winner shoots the prisoner. Loser opens fire on the winner.'], ['captain_merridew', 'Your deal, then.']] },
      { do: 'choose', at: 'no_kings_land', title: 'You\'re holding the winning card', lines: [['lancelot_fenn', 'Please don\'t let on that I know what they\'re doing.'], ['it', 'The captains deal you in. The queen lands in your hand.']], opts: [
        { name: 'Drop her under the table', line: 'Keep the truce alive. Fenn stays tied to his chair.', usual: true,
          steps: [{ do: 'meet', who: 'sim_colley', at: 'no_kings_land', where: 'far', label: 'Meet Sim, the prisoner\'s relief', lines: ['I\'m here to relieve the prisoner. Mondays and Fridays now.', ['lancelot_fenn', 'Scratch your nose first, Colley. Bloody agony if you forget.'], ['lancelot_fenn', 'Pull the knots tighter. We mustn\'t look like we enjoy this.']] }] },
        { name: 'Play the queen', line: 'Free Fenn. The captains will fight and the armies will start shooting.', flag: 'm_fenn_home',
          steps: [{ do: 'slay', foe: 'uc_footman', at: 'no_kings_land', where: 'far', name: 'Merridew and Sarn', title: 'Four Thousand Games', size: 1.4, trait: 'twin', rise: 'Four thousand games I threw away! I used to be bloody good at cards!', fall: 'Cut the deck...', label: 'Defeat the two captains to free Fenn' }],
          end: ['One card? I had my good ear on a draw!', 'Fenn went home. Found a stranger in his bed. Wants the chair back.'], who: 'ferrers_dashwood', hour: 'Evenings. There is nothing left to bet on.', book: 'I won Fenn his freedom. With the game over, the armies in No King\'s Land opened fire again.' } ] } ],
    end: ['Both cheating to lose? I\'ve just bet the other ear on a winner!'], who: 'sim_colley', hour: 'Fridays too. I know when to stop.',
    pay: { gold: 3, xp: 3, thing: { name: 'Queen, Much Trodden On', slot: 'offhand', text: 'A playing card with a boot print on it. In every one of four thousand games she would have ended it.' } },
    after: ['Taking bets on which of my creditors drops dead first.'], book: 'The captains keep playing to spare Fenn. Sim takes the chair twice a week so Fenn can stretch his legs.' },

  // ============================================================================================ on the road through the land
  // A taster has dined with kings for forty years, one forkful of everything, and would like to have a whole egg.  Leaves: hunger, and affection.  A small meal, and how long it takes until one knows.
  // True: he can eat it; what he cannot do is sit there afterwards by himself.  Believed: it is about an egg.
  { id: 'm_egg', name: 'All of an Egg', by: 'gervase_capon', at: 'ironcrown',
    offer: ['Don\'t shake my hand. I\'m between poisons.', 'Forty years tasting royal dinners. One bite, then they whisk the plate away.', 'Just once I\'d like to finish a meal.', 'There\'s a hen out back. Bring an egg? Stay while I eat it?'],
    yes: 'I\'ll get you a whole egg.', no: 'Eat what they gave you.',
    steps: [
      { do: 'carry', what: 'v_rookegg', name: 'An egg', rule: 'whole', where: 'way', to: 'gate', label: 'Carry the egg back without cracking it', lines: { up: 'A brown egg, still warm. One feather sticks to it.', hurt: 'A hairline crack. Nothing leaking yet.', out: 'He\'s been waiting with his napkin tucked under his chin.' } },
      { do: 'stay', who: 'gervase_capon', sec: 21, label: 'Stay beside Gervase while he eats', lines: ['So that\'s what a second bite tastes like.', 'Now we give it fifteen minutes. That\'s usually when the screaming starts.', 'Everybody else stands by the door about now.', ['hero', 'I\'m staying. It was just an egg.'], 'They were all just something.'] } ],
    end: ['A whole egg. And company afterwards. Thank you.', 'Tell me, is it true there\'s a bottom to a bowl of soup?'],
    pay: { gold: 1, xp: 1, thing: { name: 'The Rest of It', slot: 'amulet', text: 'A silver egg spoon on a chain. In forty years it had never gone in twice.' } }, flag: 'm_capon_walks',
    hour: 'After meals, while I\'m waiting.', after: ['Twenty-three poisonings. I\'d still have the duck again.'], book: 'Gervase finished an egg and lived. In the Broken Banner he reached the bottom of his first bowl of soup.' },

  // Three women have chalked the same two words on the same board for ninety years, and the last of them would like to write something else, once.  Leaves: one tiptoes away.  The largest victory of the war, and what becomes of it.  Funny, until one thinks about it.
  // True: when there is news she cannot bring herself to write it, for they have beans in the ground out there.  Believed: she wants news.
  // For the builder: a lair, `noon_field`. The besiegers have thrown something dead over the wall every noon for ninety years, and all of it came down in one place. By now it is getting up together. Its mouth stands at Ironcrown, behind the ridge. What it is that they throw is not said here: that belongs to whoever builds it.
  { id: 'm_news', name: 'No News', by: 'phoebe_ledward', at: 'ironcrown',
    offer: [{ say: 'Day 32,874 of the siege. Still no news.', act: 'polish' }, 'Grandmother wrote that. Mother wrote it. I\'m using the same damned chalk.', 'I\'d like to write something worth reading before I die.', 'Find out what\'s landing in the yard at noon. Start there.'],
    yes: 'I\'ll check the yard.', no: 'I\'ve got nothing for you.',
    steps: [
      { do: 'lair', lair: 'noon_field', at: 'ironcrown', where: 'side', on: ['They sling corpses over at noon. Uncle looked up once. Closed coffin.'], label: 'Clear the Yard Where They Land', then: ['The whole yard got up? That\'s a regular noon. Try the Old Keep.'] },
      { do: 'guardian', at: 'endless_siege', label: 'Defeat the Lord of the Endless Siege', then: [['it', 'The guns fall silent. Hens cluck beyond the walls.']] } ],
    home: true, end: [['hero', 'It\'s over. The siege is broken.'], 'Ninety years. You ended it before dinner.', 'If I tell them, they\'ll march us out. We\'ve got crops. A wedding Saturday.', ['it', 'She writes "Day 32,875. No news."']],
    pay: { gold: 2, xp: 2, thing: { name: 'A Stub of Chalk', slot: 'offhand', text: 'Three women have written the same two words with it. There is enough left for about one more.' } },
    hour: 'Mornings. Best be indoors by noon.', after: ['After the beans come in. I might tell them then.'], book: 'I ended the siege. Phoebe\'s keeping quiet so the garrison can harvest its beans and make it to Saturday\'s wedding.' },

  // A painter keeps two kings standing hand in hand because he cannot get the hands right, and asks for some to look at.  Leaves: one looks at one's own right hand.  A lie that holds up better than a treaty.
  // True: he paints perfect hands every day, and wipes them off, for as long as they stand like that neither can sign the order for war.  Believed: he is a poor painter with vain sitters.
  { id: 'm_hands', name: 'Not Good at Hands', by: 'lucas_umber', at: 'ashen_wastes',
    offer: [{ say: 'Out of my light. I\'m painting those two kings shaking hands.', act: 'peer' }, 'They\'re sworn to hold that pose till I finish. Supposed to take an afternoon.', 'Can\'t get their hands right. Never could paint fingers.', 'Bring me a few off the field to study. Right hands, preferably.'],
    yes: 'I\'ll lend you a hand.', no: 'Put gloves on them.',
    steps: [
      { do: 'take', what: 'a good right hand', n: 3, label: 'Collect right hands from the fallen {n}/{of}', then: [['it', 'A bloody handful. One still has a death grip on your sleeve.']] },
      { do: 'stay', who: 'lucas_umber', sec: 21, label: 'Watch Lucas paint the handshake', lines: ['That\'s a left. That\'s a foot. Fine, I\'ll manage.', ['it', 'He paints a flawless handshake without once looking at your examples.'], ['it', 'One sweep of a damp rag and the hands disappear.'], 'Long as they\'re holding hands, neither can sign an order for war.'] } ],
    end: ['The guards will ask you what\'s taking so long. What\'ll you tell them?', ['hero', 'The thumb\'s all wrong.'], 'Damn. Better start from scratch tomorrow.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Two Hands, Nearly Finished', slot: 'gloves', text: 'Cut from a canvas and sewn up the sides. They are perfect. He made you promise to say that they are not.' } },
    hour: 'Daylight. Can\'t say how long each hand\'ll take.', after: ['Left one\'s been dead since spring. Holds lovely and still now.'], book: 'Lucas wipes out the perfect handshake every day. Two kings keep posing instead of signing their orders for war.' },

  // Every time two enemy trains pass, he holds up one letter for her; today his hand was up, and he did not wave.  Leaves: one puts one's hand up, to see how it would look. A terrible one, and closed to jokes from the bridge on.  A love story with a fuse in it.
  // True: the sentence is a warning, the bridge is mined, and they have killed him for telling her and tied his arm up at the window.  Believed: it will be a proposal.
  { id: 'm_wave', name: 'He Did Not Wave', by: { thing: 'v_barr_marker', where: 'far', line: 'A discarded slate by the rails bears one huge chalk letter. P.' }, at: 'red_badlands',
    offer: [['it', 'On the back, "For M. on the other engine."'], ['hero', 'Somebody on that train\'s expecting a message.']],
    yes: 'Deliver the slate to M.', no: 'Leave the slate here.',
    steps: [
      { do: 'give', who: 'maud_tranter', what: 'the slate', at: 'crossing_saint_vey', label: 'Bring the slate to Maud Tranter', lines: ['His handwriting! The other driver shows me one letter each time we pass.', 'Six years spelling out WHEN I STOP WAVING.', 'Today just his hand was flapping. Check the track for the missing slates!'] },
      { do: 'find', what: 'v_barr_marker', n: 3, at: 'crossing_saint_vey', where: 'way', as: 'read', label: 'Recover the missing letters {n}/{of}', lines: ['An S scrawled in a hurry.', 'A T beside a bloody thumbprint.', 'The O is split down the middle. Thrown from a moving train.'], then: [['maud_tranter', 'S, T, O, then your P. WHEN I STOP WAVING, STOP.']] },
      { do: 'hold', what: 'p_portwinch', at: 'crossing_saint_vey', where: 'way', sec: 40, label: 'Guard the brake until the train stops', lines: [['maud_tranter', 'Lean into it! She takes a mile to stop!'], ['maud_tranter', 'Lantern on the bridge. That man\'s wearing enemy colours.'], ['maud_tranter', 'Fuse right under my boot. They\'ve mined the bridge!']] } ],
    end: [['it', 'His train crawls past. A rope holds his arm up at the window.'], ['it', 'They killed him this morning and rigged his hand to wave.'], ['maud_tranter', 'First good look I ever got at his face.'], ['maud_tranter', 'They didn\'t know he always waved from the elbow.']], who: 'maud_tranter', hour: 'Evenings, barring a late train.', after: [['maud_tranter', 'New driver\'s taken over. Doesn\'t wave. I still do.']],
    pay: { gold: 1, xp: 1, thing: { name: 'From the Elbow', slot: 'gloves', text: 'Maud\'s left glove is almost white. Six years of waving every day from the cab.' } }, book: 'The driver\'s warning stopped Maud short of a mined bridge. She still waves to a man whose name she never learnt.' },

  // Cinderhold falls every night at ten, always just before Linnet Shaw can answer him; she needs four breaths more.  Leaves: one is glad, and then one reads what is engraved in the ring.  A love story under a falling tower. A good one, with one cold thing in it.
  // True: he asks late on purpose, so as not to hear it. And it was he who wrote away to have that evening once again.  Believed: they have no luck.
  { id: 'm_earlier', name: 'Four Breaths More', by: 'linnet_shaw', at: 'cinderhold',
    offer: ['Sit down. Tower falls at ten. Same as every night.', 'Every time we sit down to supper Clement asks me to marry him.', 'Then the wall comes down before I can answer. Years of this.', 'Hold the gate four breaths longer. I want him to hear me.'],
    yes: 'I\'ll buy you four breaths.', no: 'Write him a note.',
    steps: [
      { do: 'hold', what: 'h_gate_post', where: 'gate', sec: 45, label: 'Hold the gate past ten', lines: [['linnet_shaw', 'He\'s getting up. Watch him knock over the salt.'], ['linnet_shaw', 'There he goes, taking the long way round the table.'], ['linnet_shaw', 'He\'s seen you still holding the gate. White as a bloody sheet.']] },
      { do: 'listen', who: ['clement_ashby', 'linnet_shaw'], where: 'gate', label: 'Listen to Clement\'s proposal', lines: [['clement_ashby', 'Linnet, will you... Hang on. The tower should be falling.'], ['linnet_shaw', 'It\'s running late tonight. Finish the question.'], ['clement_ashby', 'I wait till the last second so I won\'t have to hear you say no.'], ['linnet_shaw', 'I know. I\'ve got a clock too.'], ['linnet_shaw', 'Ask me earlier next time.']] },
      { do: 'wait', places: 1, label: 'Clear one place for their next supper' } ],
    end: ['He asked before the soup tonight.', 'Told him I\'d think about it. We\'ve got till ten.'],
    pay: { gold: 1, xp: 1, thing: { name: 'As Often as You Like', slot: 'ring', text: 'He had written away to have that one evening over again. The answer is engraved inside: As often as you like. V.' } },
    hour: 'Evenings till ten. After that I\'m usually on fire.', after: ['We\'ve picked curtains. They\'re always first to catch fire.'], book: 'Cinderhold falls every night at ten. Clement proposes at seven now so Linnet has time to answer.' },

  // An ensign has been chosen to stand in front tomorrow and hold the pen, and would like his boots to shine.  Leaves: one never wants to polish anything again. The worst of them, and there is not one hard word in it. The choice hurts.
  // True: somebody will stand there. If he does not, his friend does, in his boots.  Believed: it is a very great day.
  // It is the day before the first day of the war, and nobody in Solenne has any reason to think so. What is to be signed is not said: that belongs to the War Itself.
  { id: 'm_front', name: 'A Good Place in Front', by: { thing: 'v_barr_boots', where: 'gate', line: 'An immaculate pair of boots. A card asks for one last polish before tomorrow.' }, at: 'solenne_palace',
    offer: [['percival_wyndham', 'Are you here about the boots? They\'ve chosen me for the signing!'], ['percival_wyndham', 'Tomorrow on the hill I\'ll stand out front holding the pen.'], ['percival_wyndham', 'Mother\'s coming to watch. Could you make these shine for her?']],
    yes: 'I\'ll polish them.', no: 'They look fine to me.',
    steps: [
      { do: 'find', what: 'v_barr_boots', where: 'gate', as: 'wash', label: 'Polish the boots for the signing', lines: ['You can see your face in the toecaps. They\'ll catch the sun for miles.'] },
      { do: 'choose', title: 'What do you tell Ensign Wyndham?', lines: [['percival_wyndham', 'How do I look? They say even the far ranks will see me.']], opts: [
        { name: 'Tell him that he will do', line: 'Percy will be standing in plain sight when the armies meet.', usual: true, flag: 'm_percy_went', say: [['percival_wyndham', 'Really? Mother\'s going to be so proud!']],
          steps: [{ do: 'stay', who: 'percival_wyndham', at: 'field_of_standards', where: 'way', sec: 17, label: 'Find Percy at the front of the field', lines: ['What was that crack? Came from the far ranks.', 'Legs went out from under me. Are my boots all right?', ['hero', 'Still shining, Percy. Stay down.'], 'Good. Mother\'ll spot them.'] }],
          end: [['barney_crewe', 'Saved Percy some breakfast. Reckon he\'s still up there signing things.']], who: 'barney_crewe', hour: 'Mornings. I never mind.', book: 'Ensign Wyndham stood in front for the signing. The first shot of the battle hit him.' },
        { name: 'Tell him to be ill tomorrow', line: 'Someone else will have to stand in his place. He\'ll ask a friend.', flag: 'm_barney_went', say: [['percival_wyndham', 'Call in sick? I suppose Barney could go. Barney never minds.']],
          steps: [{ do: 'stay', who: 'barney_crewe', at: 'field_of_standards', where: 'way', sec: 17, label: 'Find Percy\'s replacement on the hill', lines: ['Percy\'s caught cold. I\'m standing in. Just till lunch.', 'Damn boots pinch. What was that crack? Why can\'t I feel my legs?', ['hero', 'Sit down, Barney. Easy.'], 'I thought I was sitting down.'] }],
          end: [['percival_wyndham', 'Feeling much better. Seen Barney? He\'s got my boots.']], who: 'percival_wyndham', hour: 'Mornings, in front. I owe somebody the front.', book: 'Barney took Percy\'s place in the polished boots. The first shot of the battle hit him.' } ] } ],
    end: [['barney_crewe', 'Saved Percy some breakfast. Reckon he\'s still up there signing things.']], who: 'barney_crewe', hour: 'Mornings would suit me.',
    after: [{ if: 'm_percy_went', who: 'barney_crewe', say: 'They moved me to the window bed. Percy used to have that one.' }, { if: 'm_barney_went', who: 'percival_wyndham', say: 'Nobody\'s returned my boots. I can\'t quite bring myself to ask.' }],
    pay: { gold: 2, xp: 2, thing: { name: 'For Tomorrow, Please', slot: 'boots', text: 'One can see one\'s face in them. They have been up a hill, once. Nobody has walked down in them.' } }, book: 'Ensign Wyndham stood in front for the signing. The first shot of the battle hit him.' },

  // Two carts met on an aqueduct one cart wide, twenty-two years ago, and both have right of way.  Leaves: a laugh, and then one counts the coffins.  A farce with a view.
  // True: the bread was for a village that has starved while they argued, and now it is the coffins that are wanted there.  Believed: somebody has to give way, and then all will be well.
  { id: 'm_cart', name: 'One Cart Wide', by: 'enid_bessel', at: 'phobos_road',
    offer: ['I\'ve the right of way. King\'s seal, right there.', 'He\'s got one too. Trouble with having six bloody kings.', 'Twenty-two years nose to nose. Third mule. We ate the others.', 'Ask him to back up. I\'m not speaking to him till noon.'],
    yes: 'I\'ll speak to the carter.', no: 'Take the long way round.',
    steps: [
      { do: 'meet', who: 'eustace_bunce', label: 'Ask Eustace Bunce to back up', lines: ['I\'ve bread for the village behind her. They\'ll be starving!', 'Those coffins were empty when we met. People keep trying to squeeze past.', ['hero', 'Swap loads. Hitch the mules to the back.'], 'The back. Twenty-two bloody years and we never thought of that.'] },
      { do: 'hold', who: 'eustace_bunce', sec: 45, of: ['uc_footman'], label: 'Defend the carters as they swap loads', lines: [['eustace_bunce', 'The dead can smell the bread! They\'ve brought plates!'], ['enid_bessel', 'Hit him with the pine coffin, you fool! The oak\'s already sold!'], ['eustace_bunce', 'He bit the bread. His jaw\'s still in the loaf.']] },
      { do: 'wait', places: 1, label: 'Clear one place while the carts travel' } ],
    end: ['Took that bread to the village. Nobody came to a single door.', ['eustace_bunce', 'They\'ll need the coffins now, then.'], 'They will. Let me past. I have right of way.', ['eustace_bunce', 'So do I. Tea? Could be a long wait.']],
    pay: { gold: 1, xp: 1, thing: { name: 'Right of Way', slot: 'ring', text: 'A king\'s seal, on a ribbon. There were two of them, and both were in the right.' } }, flag: 'm_bread_arrived',
    hour: 'Afternoons. I\'m not speaking to anyone in the morning.', after: ['Phobos got the bread in the end. One roll killed a guard. They\'ve ordered more.'], book: 'The village starved while the carts waited. Its bread went on to Phobos. Its coffins are stuck halfway down the road.' },
];
