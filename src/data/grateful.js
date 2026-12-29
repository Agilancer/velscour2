// The Grateful: the lords who were asked for something, and wrote back that they could not, just now. As tall as church towers, on their knees, and they cannot stop saying thank you; what they thank for dies of it.
// Only words and numbers. How they walk the map and what they do: quest/grateful.js. The paper: docs/GRATEFUL.md. Their letters are the canon's own words (docs/STORY.md, section 8); nobody changes a comma.
//
//   land     the land that is his by right; way: the places he crosses, from the far end of the land to the near one, against the stream of the heroes: one for every place that is finished anywhere. Only those that can be walked today count (a lord whose land is not built yet borrows a way: `lent`)
//   lvl      what one should have reached to meet him. hp and dmg in the measure of a guardian (data/foes.js), so that data/scale.js makes the numbers
//   tall     how many times a man's size he is made; floor: how high his knees lie above nought in the model
//   says     what he says, by the deed; always the same words for the same deed, nine of them at the most
//   letter   what is in the envelope · from: who signs · gift: one thing with a name and two lines, once
import { RELICS } from './relics.js';
export const SO = 'We are so very grateful.';
export const LORDS = {
  stairs: {
    name: 'The Lord Who Was Already on the Stairs', short: 'The Lord on the Stairs', title: 'He is on his way', model: 'great_stairs', land: 'vale', lvl: 6,
    way: ['moonlit_necropolis', 'forsaken_wilds', 'weeping_orchard', 'crowfield', 'gallows_road'], first: 1,
    hp: 5900, dmg: 38, tall: 7.4, floor: .46, glow: [1, .62, .26], blood: 1.2, voice: 'lord',
    idea: 'He walks and never arrives',
    says: { step: 'Coming! I\'ve got my boots on!', wait: 'Still here? Thank you for waiting.', light: 'Ah, thank you. I can\'t see the landing.', road: 'Thank you. Just clear a path for me.', down: 'You came all this way? Thank you.', rail: 'Thank you. I\'ll hang on to that.', knee: 'Thank you. Bad knee, this one.', two: 'My stairs! Oh, thank you.', three: 'No directions, thank you. I live here.', near: 'Nearly there. Thank you. Nearly.', arrive: 'Thank you. I\'ll take it from here.', fall: 'I swear I was on the stairs.' },
    hint: 'Break his knee before he reaches the stairs.', letter: 'I was in my boots, dear boy. I was on the stairs.', from: 'The Lord Who Was Already on the Stairs', hand: 'neat',
    gift: { name: 'One Boot, Never Muddied', slot: 'boots', text: 'He had it on already, and was on his way down. The sole has never touched the ground.', power: ['The Tread', 'It has only ever come down once.', 'step@2: shove, stun .8; speed+8'] },
  },
  margravine: {
    name: 'The Margravine Who Would Have Loved To', short: 'The Margravine', title: 'She would have loved to', model: 'great_margravine', land: 'darkforest', lvl: 12,
    way: ['gallows_oak', 'fairy_ring', 'trial_glades', 'antler_court', 'charcoal_camp', 'black_wood'], lent: ['black_wood', 'moonlit_necropolis', 'forsaken_wilds', 'weeping_orchard'], first: 2,
    hp: 8400, dmg: 38, tall: 7.0, floor: .46, glow: [.9, .5, .55], blood: 1.2, voice: 'lady',
    idea: 'Get out of her arms',
    says: { hold: 'Thank you. Give us a hug.', flowers: 'Flowers! For me? Oh, thank you.', stay: 'Thank you for staying so still.', kiss: 'A little closer, dear. Thank you.', there: 'I heard that crack. Thank you, dear.', two: 'Thank you. There\'s room for one more.', three: 'I\'d love to. Thank you for asking.', quiet: 'Thank you. I do like a quiet house.', fall: 'Oh. You\'re holding me. Thank you.' },
    hint: 'Let her hug something else. She squeezes hard.', letter: 'Nothing would have given me more pleasure.', from: 'The Margravine Who Would Have Loved To', hand: 'neat',
    gift: { name: 'Her Left Sleeve', slot: 'gloves', text: 'It goes round a horse, twice. The horse is still in it, and looks almost loved.', power: ['Her Arms Close', 'There. There.', 'hit/24@4: pull, ward 6'] },
  },
  earl: {
    name: 'The Earl Who Has Not Been at All Well', short: 'The Earl', title: 'He has not been at all well', model: 'great_earl', land: 'fen', lvl: 18,
    way: ['swamp_abbey', 'blackfen_hold', 'gallowmarsh', 'sunken_village', 'leechwater', 'reedmaze'], lent: ['black_wood', 'weeping_orchard', 'crowfield', 'gallows_road'], first: 2,
    hp: 6200, dmg: 38, tall: 7.2, floor: .46, glow: [.72, .9, .30], blood: 1.4, voice: 'sick',
    idea: 'Your sickness heals him',
    says: { ill: 'I\'ve been better, thank you.', cough: 'Thank you. Stand clear when I cough.', basin: 'The basin! Thank you. Was that my kidney?', doctors: 'Nine doctors, thank you. None left.', better: 'That\'s much better, thank you.', worse: 'It\'s back. Thank you for noticing.', two: 'Thank you. It\'s catching, you know.', three: 'This one\'s new. Thank you.', bath: 'Hot bath, thank you. Lid on.', fall: 'All better now. Thank you.' },
    hint: 'Kill the creatures he infects before they heal him.', letter: 'You should see my doctors.', from: 'The Earl Who Has Not Been at All Well', hand: 'shaky',
    gift: { name: 'The Doctor in the Jar', slot: 'offhand', text: 'The last of nine physicians, and the only one he did not outlive. It is a leech. It still asks after him.', power: ['Bled for His Own Good', 'It takes a little, and gives a little back.', 'kill%25@1.5: heal 3; [low] leech+2'] },
  },
  sultan: {
    name: 'The Sultan Who Sent Somebody', short: 'The Sultan', title: 'His man will be with you directly', model: 'great_sultan', land: 'sand', lvl: 27,
    way: ['sunscar_citadel', 'copper_ziggurat', 'salt_flats', 'red_erg', 'golden_expanse', 'caravan_road'], lent: ['moonlit_necropolis', 'forsaken_wilds', 'crowfield', 'gallows_road'], first: 2,
    hp: 3500, dmg: 35, tall: 7.2, floor: .46, glow: [1, .74, .34], blood: 1.2, voice: 'lord',
    idea: 'He pays others to fight',
    says: { send: 'Three volunteers! Thank you, gentlemen.', pay: 'Thank you. He\'s been fully paid.', coins: 'Keep the change. Thank you.', seat: 'Thank you. He\'ll need a chair now.', all: 'That\'ll be all, thank you.', two: 'Two more, please. Thank you.', three: 'No more volunteers? Thank you anyway.', self: 'Just us, then. Thank you.', hand: 'A hand, please? Anyone? Thank you.', change: 'You\'ve dropped a coin. Thank you.', fall: 'I came myself this time. Thank you.' },
    hint: 'Defeat his men to make him pay you.', letter: 'My man will be with you directly.', from: 'The Sultan Who Sent Somebody', hand: 'neat',
    gift: { name: 'The Fee', slot: 'ring', text: 'He paid his man in full, and in advance. His man has not set out yet either.', power: ['Paid in Advance', 'One rolls it, and people fall over.', 'hit/30@3: coin 3, stun .6; gold+60'] },
  },
  twins: {
    name: 'The Twin Margraves, Each of Whom Thought the Other Had', short: 'The Twin Margraves', title: 'Each thought the other had', model: 'great_twin', other: 'great_twin_b', land: 'marches', lvl: 57,
    way: ['phobos_road', 'field_of_standards', 'ashen_wastes', 'red_badlands', 'no_kings_land'], lent: ['forsaken_wilds', 'black_wood', 'moonlit_necropolis', 'gallows_road'], first: 2,
    hp: 4800, dmg: 43, tall: 6.6, floor: .46, glow: [.62, .72, 1], blood: 1.2, voice: 'lord', pair: true,
    idea: 'Whoever is pointed at is safe',
    says: { point: 'My brother\'s taking care of it, thank you.', line: 'Thank you. That settles it.', both: 'Thank you. He said thank you, too.', after: 'You first. Thank you.', two: 'We\'ll both go, then. Thank you.', three: 'Neither of us? Thank you.', down: 'My brother can manage alone, thank you.', up: 'Thank you. You did go, didn\'t you?', fall: 'But I thought you went.' },
    hint: 'Hit the twin who\'s pointing. His brother\'s protected.', letter: 'My brother will be there for the two of us.', second: 'My brother will be there for the two of us.', from: 'The Twin Margraves, two letters, the same day', hand: 'neat',
    gift: { name: 'The Other Letter', slot: 'amulet', text: 'It came the same day as the first, and says the same, word for word. Only the hand is different.', power: ['My Brother Has It', 'Whoever is pointed at is safe.', 'hurt/12@9: safe 1.4'] },
  },
  countess: {
    name: 'The Countess Who Has Such a Lot On', short: 'The Countess', title: 'She has such a lot on', model: 'great_countess', land: 'phobos', lvl: 65,
    way: ['phobos_marches', 'kings_mile', 'bone_yards', 'cinder_quarter', 'marches_gate'], lent: ['forsaken_wilds', 'moonlit_necropolis', 'weeping_orchard', 'crowfield'], first: 2,
    hp: 8800, dmg: 43, tall: 7.0, floor: .46, glow: [1, .66, .78], blood: 1.2, voice: 'lady', arms: 4,
    idea: 'Four jobs and nothing done',
    says: { fan: 'Thank you. It\'s stifling in here.', letter: 'Thank you. Leave it with the others.', tea: 'Two sugars, thank you.', bell: 'Thank you. I\'ll be right there.', where: 'Where was I? Ah, thank you.', fifth: 'What was the fifth one? Thank you.', done: 'There! One down. Thank you.', two: 'Five at once? Of course. Thank you.', three: 'All of them today? Thank you.', fall: 'I\'ve got a minute now. Thank you.' },
    hint: 'Keep hitting the same hand until it\'s out of action.', letter: 'You cannot imagine what my week is.', from: 'The Countess Who Has Such a Lot On', hand: 'neat',
    gift: { name: 'A Free Hour', slot: 'amulet', text: 'A small gold watch, stopped at ten past four. She had been keeping it for somebody, and then she had it valued.', power: ['An Hour to Herself', 'She never knew what to do with it.', 'tick/12: cool 2; cdr+8'] },
  },
};
export const ORDER = Object.keys(LORDS);
/** What each of their gifts can do: a small thing he did himself. It stands among the powers with a name (data/relics.js) and is never found anywhere else. */
for (const id of ORDER) { const [name, lore, text] = LORDS[id].gift.power; RELICS['lord_' + id] = { id: 'lord_' + id, name, lore, text }; }
