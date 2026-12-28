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
    says: { step: 'I am on my way.', wait: 'Thank you for waiting.', light: 'Thank you for the light.', road: 'Thank you for keeping the road clear.', down: 'Thank you for coming down to meet me.', rail: 'Thank you for the banister.', knee: 'Thank you. I needed to sit down.', two: 'There are the stairs. Thank you.', three: 'Thank you. I know the way.', near: 'I can see it from here. Thank you.', arrive: 'Here we are. Thank you. Good night.', fall: 'I was on the stairs.' },
    hint: 'He must not reach the stairs. Break a knee.', letter: 'I was in my boots, dear boy. I was on the stairs.', from: 'The Lord Who Was Already on the Stairs', hand: 'neat',
    gift: { name: 'One Boot, Never Muddied', slot: 'boots', text: 'He had it on already, and was on his way down. The sole has never touched the ground.', power: ['The Tread', 'It has only ever come down once.', 'step@2: shove, stun .8; speed+8'] },
  },
  margravine: {
    name: 'The Margravine Who Would Have Loved To', short: 'The Margravine', title: 'She would have loved to', model: 'great_margravine', land: 'darkforest', lvl: 12,
    way: ['gallows_oak', 'fairy_ring', 'trial_glades', 'antler_court', 'charcoal_camp', 'black_wood'], lent: ['black_wood', 'moonlit_necropolis', 'forsaken_wilds', 'weeping_orchard'], first: 2,
    hp: 8400, dmg: 38, tall: 7.0, floor: .46, glow: [.9, .5, .55], blood: 1.2, voice: 'lady',
    idea: 'Her arms close: be elsewhere',
    says: { hold: 'Thank you for your arms.', flowers: 'Thank you for the flowers.', stay: 'Thank you for staying.', kiss: 'Thank you for coming so close.', there: 'There. There. Thank you.', two: 'Do sit with me. Thank you.', three: 'Nothing would have given me more pleasure.', quiet: 'You have gone quiet. Thank you.', fall: 'Thank you for holding me.' },
    hint: 'What she holds, she loves. Let it be something else.', letter: 'Nothing would have given me more pleasure.', from: 'The Margravine Who Would Have Loved To', hand: 'neat',
    gift: { name: 'Her Left Sleeve', slot: 'gloves', text: 'It goes round a horse, twice. The horse is still in it, and looks almost loved.', power: ['Her Arms Close', 'There. There.', 'hit/24@4: pull, ward 6'] },
  },
  earl: {
    name: 'The Earl Who Has Not Been at All Well', short: 'The Earl', title: 'He has not been at all well', model: 'great_earl', land: 'fen', lvl: 18,
    way: ['swamp_abbey', 'blackfen_hold', 'gallowmarsh', 'sunken_village', 'leechwater', 'reedmaze'], lent: ['black_wood', 'weeping_orchard', 'crowfield', 'gallows_road'], first: 2,
    hp: 5900, dmg: 38, tall: 7.2, floor: .46, glow: [.72, .9, .30], blood: 1.4, voice: 'sick',
    idea: 'Worse round him, better he',
    says: { ill: 'Thank you for asking.', cough: 'Thank you for bearing with me.', basin: 'Thank you for the basin. That was a kidney.', doctors: 'Thank you for the doctors.', better: 'Thank you. I feel so much better.', worse: 'Oh. It has come back. Thank you.', two: 'Thank you. It is going round.', three: 'Thank you. This one is my favourite.', bath: 'Thank you. I shall try the bath.', fall: 'Thank you. I am quite well.' },
    hint: 'What he makes ill keeps him well. Put it out of its misery.', letter: 'You should see my doctors.', from: 'The Earl Who Has Not Been at All Well', hand: 'shaky',
    gift: { name: 'The Doctor in the Jar', slot: 'offhand', text: 'The last of nine physicians, and the only one he did not outlive. It is a leech. It still asks after him.', power: ['Bled for His Own Good', 'It takes a little, and gives a little back.', 'kill%25@1.5: heal 3; [low] leech+2'] },
  },
  sultan: {
    name: 'The Sultan Who Sent Somebody', short: 'The Sultan', title: 'His man will be with you directly', model: 'great_sultan', land: 'sand', lvl: 27,
    way: ['sunscar_citadel', 'copper_ziggurat', 'salt_flats', 'red_erg', 'golden_expanse', 'caravan_road'], lent: ['moonlit_necropolis', 'forsaken_wilds', 'crowfield', 'gallows_road'], first: 2,
    hp: 3500, dmg: 35, tall: 7.2, floor: .46, glow: [1, .74, .34], blood: 1.2, voice: 'lord',
    idea: 'One never fights him',
    says: { send: 'Thank you. I am sending three.', pay: 'Thank you for receiving my man.', coins: 'Thank you for your trouble.', seat: 'Thank you for finding him a seat.', all: 'Thank you. That will be all.', two: 'Thank you. I am sending two.', three: 'Thank you. I have nobody left.', self: 'Thank you for having me.', hand: 'Would somebody. Thank you.', change: 'Thank you. You have dropped this.', fall: 'Thank you. This time it was me.' },
    hint: 'Get through whoever he sends. Then he has to pay you.', letter: 'My man will be with you directly.', from: 'The Sultan Who Sent Somebody', hand: 'neat',
    gift: { name: 'The Fee', slot: 'ring', text: 'He paid his man in full, and in advance. His man has not set out yet either.', power: ['Paid in Advance', 'One rolls it, and people fall over.', 'hit/30@3: coin 3, stun .6; gold+60'] },
  },
  twins: {
    name: 'The Twin Margraves, Each of Whom Thought the Other Had', short: 'The Twin Margraves', title: 'Each thought the other had', model: 'great_twin', other: 'great_twin_b', land: 'marches', lvl: 57,
    way: ['phobos_road', 'field_of_standards', 'ashen_wastes', 'red_badlands', 'no_kings_land'], lent: ['forsaken_wilds', 'black_wood', 'moonlit_necropolis', 'gallows_road'], first: 2,
    hp: 4800, dmg: 43, tall: 6.6, floor: .46, glow: [.62, .72, 1], blood: 1.2, voice: 'lord', pair: true,
    idea: 'Whoever is pointed at is safe',
    says: { point: 'Thank you, but my brother has it.', line: 'Thank you for settling it.', both: 'Thank you. No, thank you.', after: 'After you. Thank you.', two: 'Thank you. We shall both see to it.', three: 'Thank you. Then neither.', down: 'Then he will do it. Thank you.', up: 'I thought you had. Thank you.', fall: 'I thought that you had.' },
    hint: 'Whoever is pointed at cannot be hurt. Strike the one who points.', letter: 'My brother will be there for the two of us.', second: 'My brother will be there for the two of us.', from: 'The Twin Margraves, two letters, the same day', hand: 'neat',
    gift: { name: 'The Other Letter', slot: 'amulet', text: 'It came the same day as the first, and says the same, word for word. Only the hand is different.', power: ['My Brother Has It', 'Whoever is pointed at is safe.', 'hurt/12@9: safe 1.4'] },
  },
  countess: {
    name: 'The Countess Who Has Such a Lot On', short: 'The Countess', title: 'She has such a lot on', model: 'great_countess', land: 'phobos', lvl: 65,
    way: ['phobos_marches', 'kings_mile', 'bone_yards', 'cinder_quarter', 'marches_gate'], lent: ['forsaken_wilds', 'moonlit_necropolis', 'weeping_orchard', 'crowfield'], first: 2,
    hp: 8800, dmg: 43, tall: 7.0, floor: .46, glow: [1, .66, .78], blood: 1.2, voice: 'lady', arms: 4,
    idea: 'Four things, and none finished',
    says: { fan: 'Thank you for the air.', letter: 'Thank you for your letter.', tea: 'Thank you for the tea.', bell: 'Thank you for ringing.', where: 'Where was I. Thank you.', fifth: 'And the fifth was. Thank you.', done: 'Thank you. That is one done.', two: 'Thank you. I can manage five.', three: 'Thank you. All of it, then.', fall: 'Thank you. I have a moment now.' },
    hint: 'She finishes nothing. Strike one hand until it does.', letter: 'You cannot imagine what my week is.', from: 'The Countess Who Has Such a Lot On', hand: 'neat',
    gift: { name: 'A Free Hour', slot: 'amulet', text: 'A small gold watch, stopped at ten past four. She had been keeping it for somebody, and then she had it valued.', power: ['An Hour to Herself', 'She never knew what to do with it.', 'tick/12: cool 2; cdr+8'] },
  },
};
export const ORDER = Object.keys(LORDS);
/** What each of their gifts can do: a small thing he did himself. It stands among the powers with a name (data/relics.js) and is never found anywhere else. */
for (const id of ORDER) { const [name, lore, text] = LORDS[id].gift.power; RELICS['lord_' + id] = { id: 'lord_' + id, name, lore, text }; }
