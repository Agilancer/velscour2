// Who lives under the bells. Who they are, what they look like and what they say stands in the book of the Peaks (data/quests/peaks.js), because twenty-four of its stories begin here; this page only adds what they do with their hands, where they stand, and what a keeper says over the counter.
// Everybody in Bellmourn is half deaf: they talk with their hands and answer the question before last.
import { PEOPLE as BOOK } from '../../data/quests/peaks.js';
const of = (id, o = {}) => { const { is, ...p } = BOOK[id] || { name: id, say: [] }; void is; return { ...p, ...o }; };
/** Each keeper's trade, and whose it is in the book. */
export const TRADE = { captain: 'ingrith_hallow', weapons: 'benedikt_greel', armor: 'odile_berg', upgrade: 'ketil_rowe', enchant: 'theodora_quill', alchemist: 'griselda_stoll', gems: 'eugenia_voss', gamble: 'mordecai_tode', chorus: 'brother_hush' };
/** Whoever has a body of his own here (tools/borrow/bellmfolk.py). They stand, walk and talk like any townsperson. Everybody else has the body that the book names. */
export const OWN = ['folk_bellm_anders', 'folk_bellm_gudrun', 'folk_bellm_signe', 'folk_bellm_matthis'];
const own = (n) => ({ model: 'folk_bellm_' + n });
export const PEOPLE = {
  keepers: {
    captain: of('ingrith_hallow', { act: ['count', 'read'], after: 'I wish she\'d quit checking my name against the dead.', idle: 'Ingrith let me listen for a bit. Didn\'t know any of them.', thanks: ['One less name for us to ring tonight.', 'Quiet a minute. I\'ve got to catch this next name.', 'I can cross that one off now. Thanks.'] }),
    weapons: of('benedikt_greel', { act: ['hammer2', 'polish'], sparks: true, after: 'Benedikt thinks I ought to fight in A flat.', idle: 'He played a tune on my knuckles.', thanks: ['That was going to be a bell till I saw the size of you.', 'A bit flat. So\'s the poor bastard you hit with it.', 'If it breaks, bring me both halves.'] }),
    armor: of('odile_berg', { act: ['knead', 'fit'], after: 'Odile threw in some wool for my ears.', idle: 'She wanted to measure me. Last time it was for a box.', thanks: ['Felt on the inside, iron on the outside.', 'You won\'t hear the blow. You\'ll still feel it.', 'If it starts to rub, bring it back.'] }),
    upgrade: of('ketil_rowe', { act: ['chip', 'hammer2'], sparks: true, after: 'Ketil says it\'s in tune now.', idle: 'We shouted about the weather for a bit.', thanks: ['Try swinging it now. Better, eh?', 'I put a new tongue in it. That\'s the bit that rings.', 'I could hear that one through my feet!'] }),
    enchant: of('theodora_quill', { act: ['dip', 'weave'], after: 'Theodora got wax all down my neck.', idle: 'I lit a candle for the last poor bastard.', thanks: ['Took one of your hairs to bind the spell. Sorry.', 'If it flickers, somebody\'s lying. Or there\'s a draught.', 'There. Took half a finger of wax.'] }),
    alchemist: of('griselda_stoll', { act: ['stir2', 'pick'], after: 'Red\'s for drinking. I wrote it on my hand.', idle: 'She asked if I could hear her. I said half past three.', thanks: ['If it stings, it\'s working.', 'Take a spoonful when it hurts. Don\'t finish the bottle.', 'Give it a good shake. You\'ll be doing that yourself soon.'] }),
    gems: of('eugenia_voss', { act: ['polish', 'stand'], after: 'Eugenia\'s leaving on Monday. Again.', idle: 'She had me sit on her trunk so she could shut it.', thanks: ['Do wear it. It\'s been in a box for years.', 'One less thing to pack on Monday.', 'When we get back to Phobos I\'d love to buy it back.'] }),
    gamble: of('mordecai_tode', { act: ['lift', 'count'], after: 'There\'s a name on it. Shit, it\'s mine.', idle: 'I saw my bag in there. I\'m wearing it.', thanks: ['Oh, that\'s what was rattling about in there.', 'If you see a name on it, do me a favour. Scratch it off.', 'That smell ought to go away eventually.'] }),
    chorus: of('brother_hush', { act: ['pray2', 'listen'], after: 'He asked me to sing along. Lucky he\'s deaf.', idle: 'I confessed to three murders. He heard two.', thanks: ['I hope that\'s how it goes. Last heard it nine years ago.', 'Speak up next time. The Lord\'s getting on a bit too.', 'Did I say pears? Three prayers, my child.'] }),
  },
  // where and how they stand is in index.js: this town is composed by hand, like a picture
  folk: {
    // ---- at the ropes. The fifth is nobody's
    jorun_aske: of('jorun_aske', { act: ['bellm_ring'] }), matthis_kolb: of('matthis_kolb', { ...own('matthis'), act: ['bellm_ring'] }), corvin_sloane: of('corvin_sloane', { act: ['bellm_ring'] }), valentin_reck: of('valentin_reck', { act: ['bellm_ring'] }), piet_aske: of('piet_aske', { act: ['warm'] }),
    // ---- round the Frame
    cecily_orrell: of('cecily_orrell'), leonard_hobday: of('leonard_hobday', { act: ['listen'] }), berta_kolb: of('berta_kolb', { act: ['peer2', 'stand'] }), lotte_quill: of('lotte_quill', { act: ['stand', 'peer2'] }), alma_frome: of('alma_frome'), wystan_ironhand: of('wystan_ironhand', { act: ['read', 'despair'] }),
    // ---- in the streets
    hedda_rye: of('hedda_rye'), lisandra: of('folk_lisandra'), arne_lank: of('arne_lank'), rosamund_orpen: of('rosamund_orpen'), signe_frost: of('signe_frost', { ...own('signe'), act: ['stamp', 'peer2'] }), gudrun_tamm: of('gudrun_tamm', { ...own('gudrun'), act: ['bellm_crook'] }), emil_sauer: of('emil_sauer'), anders_berg: of('anders_berg', { ...own('anders'), act: ['bellm_lean'] }), thora_lind: of('thora_lind', { act: ['sit'] }), henrik_stoll: of('henrik_stoll'),
  },
  beasts: [],
  chats: [
    ['any', 'Is it snowing?', 'No, she\'s his cousin.', 'Ah. That explains the nose.'],
    ['any', 'How are your ears?', 'Half past four.', 'About the same, then.'],
    ['any', 'Did you get any sleep?', 'A bit, between bells.', 'Which two?'],
    ['any', 'WHAT DID SHE SAY?', 'WHO?', 'OH, FORGET IT.'],
    ['any', 'Snow took your chimney off.', 'Good. Saves me sweeping it.'],
    ['any', 'How come you always look down when it goes quiet?', 'So I can check your laces.', 'Oh, thanks.'],
    ['worker', 'Who rang the fifth?', 'Nobody touches that rope.', 'It was warm this morning.', 'Then nobody was up early.'],
    [['leonard_hobday', 'cecily_orrell'], 'Have you got to Candle Street?', 'I\'ll tell you when I do.', 'You won\'t forget?', 'You won\'t let me.'],
    [['berta_kolb', 'alma_frome'], 'Matthis could use a pair of gloves.', 'Same size?', 'He\'s down to eight fingers.'],
    [['anders_berg', 'emil_sauer'], 'THERE\'S A GOAT ON YOUR ROOF!', 'I was just going to...', 'WHAT?', '...ask him to leave.'],
    [['benedikt_greel', 'ketil_rowe'], 'Tell him the bell sounds flat.', 'Tell him it sounds sad.', 'Tell him it\'s a bloody bell.'],
  ],
  know: [
    { when: (W) => W.visits < 2, text: () => 'When the ringers change over, look at your shoes. That\'s what we do.' },
    { when: (W) => W.visits < 2, text: () => 'We ring for the dead of Phobos. Once they hear their name, they can sleep.' },
    { when: (W) => W.won, text: (W) => `You killed ${W.boss}? Spell that for me. It goes on the list.` },
    { when: (W) => W.deaths > 1, text: (W) => `We\'ve rung for you ${W.deaths} times. At least lie still till we finish.` },
    { when: (W) => W.scars > 4, text: (W) => `${W.scars} scars and you\'ve still got both ears. How\'s the hearing?` },
    { when: (W) => W.rich, text: () => 'I can hear your purse over the bells. That\'s a first.' },
    { when: (W) => W.poor, text: () => 'Hungry? Hedda sells funeral cake for a penny. Here, have mine.' },
    { when: null, text: () => 'Mind the eaves. The big bells shake the snow loose.' },
    { when: null, text: () => 'Go ahead, try that pale rope. Listen for an answer up the mountain.' },
  ],
};
