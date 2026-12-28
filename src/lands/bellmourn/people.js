// Who lives under the bells. Who they are, what they look like and what they say stands in the book of the Peaks (data/quests/peaks.js), because twenty-four of its stories begin here; this page only adds what they do with their hands, where they stand, and what a keeper says over the counter.
// Everybody in Bellmourn is half deaf: they talk with their hands and answer the question before last.
import { PEOPLE as BOOK } from '../../data/quests/peaks.js';
const of = (id, o = {}) => { const { is, ...p } = BOOK[id] || { name: id, say: [] }; void is; return { ...p, ...o }; };
/** Each keeper's trade, and whose it is in the book. */
export const TRADE = { captain: 'ingrith_hallow', weapons: 'benedikt_greel', armor: 'odile_berg', upgrade: 'ketil_rowe', enchant: 'theodora_quill', alchemist: 'griselda_stoll', gems: 'eugenia_voss', gamble: 'mordecai_tode', chorus: 'brother_hush' };
/** Whoever has a body of his own here (tools/blend/bellmourn_folk.py), and how he carries himself. Everybody else has the body that the book names. */
export const OWN = {
  folk_bellm_matthis: { gait: 'march', feel: 'heavy' }, folk_bellm_anders: { gait: 'burden', R: 'shovel' }, folk_bellm_signe: { gait: 'stride', R: 'hook' }, folk_bellm_gudrun: { gait: 'stride', R: 'staff' },
};
const own = (n) => ({ model: 'folk_bellm_' + n, moves: 'folk_bellm_' + n });
export const PEOPLE = {
  keepers: {
    captain: of('ingrith_hallow', { act: ['count', 'read'], after: 'Signed. If you do not come back I shall need the spelling.', idle: 'Nothing for you today. You are not on the list. That is good news.', thanks: ['One less who rings for somebody.', 'Good. Now stand still, there is a name coming.', 'I have moved you to the bottom of the page.'] }),
    weapons: of('benedikt_greel', { act: ['hammer2', 'polish'], sparks: true, after: 'Hit something with it. Then listen. It should be an A.', idle: 'Yours is in tune. Do not let Ketil touch it.', thanks: ['It was going to be a bell. It had other plans.', 'A little flat. So is whoever you hit with it.', 'If it cracks, bring me both halves. I like to know.'] }),
    armor: of('odile_berg', { act: ['knead', 'fit'], after: 'TURN ROUND. You need not shout, I only said it for my husband.', idle: 'You are warm enough. It is the ears I worry about.', thanks: ['Felt inside, iron outside. Like most men I know.', 'It takes the sound out of a blow. Not the blow.', 'Wool remembers. Do not tell it anything.'] }),
    upgrade: of('ketil_rowe', { act: ['chip', 'hammer2'], sparks: true, after: 'Wednesday. No, wait. What did you say?', idle: 'It speaks well enough. One should not teach a thing more words than it needs.', thanks: ['Now it says what it means.', 'A longer tongue. They always want a longer tongue.', 'Sixty-one. You are the sixty-first that I have made talk.'] }),
    enchant: of('theodora_quill', { act: ['dip', 'weave'], after: 'There. It will burn three fingers longer than you do.', idle: 'You have light enough. Go on, it is a quarter to.', thanks: ['Wax and one hair of yours. I did not ask.', 'If it gutters, somebody is lying. Or the window is open.', 'Two thumbs and a half. That is how long it took. I measured.'] }),
    alchemist: of('griselda_stoll', { act: ['stir2', 'pick'], after: 'Drops in the ears, the red one in the mouth. Not the other way about. We had one.', idle: 'There is nothing wrong with you. Sit down, and we will find something.', thanks: ['It ought to sting. If it tickles, come back at once.', 'One spoon for pain, two for grief. For three I should need a name.', 'Shake it first. Then it is its turn.'] }),
    gems: of('eugenia_voss', { act: ['polish', 'stand'], after: 'My husband gave it to me for a Tuesday. I never cared for it.', idle: 'I have nothing to sell. I am only passing through.', thanks: ['Do wear it. It has been so dull for it here.', 'You have saved me carrying it. On Monday.', 'I shall want it back, of course. When things are as they were.'] }),
    gamble: of('mordecai_tode', { act: ['lift', 'count'], after: 'No bringing it back! Nobody ever has. One or two of them did not have the hands.', idle: 'You have no silver? Then we have both lost our luggage.', thanks: ['Oh, that. I wondered why it was so heavy.', 'There was a name on it. There was.', 'Do not mind the smell. It has travelled.'] }),
    chorus: of('brother_hush', { act: ['pray2', 'listen'], after: 'Go in peace. A fleece? No, my child. Ask Odile.', idle: 'You are forgiven. What was it?', thanks: ['I sang it as I remember it. I have not heard it for nine years.', 'Louder next time. He up there is no younger than I am.', 'Three prayers. Or was it three pears? Either will do you good.'] }),
  },
  // where and how they stand is in index.js: this town is composed by hand, like a picture
  folk: {
    // ---- at the ropes. The fifth is nobody's
    jorun_aske: of('jorun_aske', { act: ['bellm_ring'] }), matthis_kolb: of('matthis_kolb', { ...own('matthis'), act: ['bellm_ring'] }), corvin_sloane: of('corvin_sloane', { act: ['bellm_ring'] }), valentin_reck: of('valentin_reck', { act: ['bellm_ring'] }), piet_aske: of('piet_aske', { act: ['warm'] }),
    // ---- round the Frame
    cecily_orrell: of('cecily_orrell'), leonard_hobday: of('leonard_hobday', { act: ['listen'] }), berta_kolb: of('berta_kolb', { act: ['peer2', 'stand'] }), lotte_quill: of('lotte_quill', { act: ['stand', 'peer2'] }), alma_frome: of('alma_frome'), wystan_ironhand: of('wystan_ironhand', { act: ['read', 'despair'] }),
    // ---- in the streets
    hedda_rye: of('hedda_rye'), lisandra: of('folk_lisandra'), arne_lank: of('arne_lank'), rosamund_orpen: of('rosamund_orpen'), signe_frost: of('signe_frost', { ...own('signe'), act: ['stamp', 'peer2'] }), gudrun_tamm: of('gudrun_tamm', { ...own('gudrun') }), emil_sauer: of('emil_sauer'), anders_berg: of('anders_berg', { ...own('anders') }), thora_lind: of('thora_lind', { act: ['sit'] }), henrik_stoll: of('henrik_stoll'),
  },
  beasts: [],
  chats: [
    ['any', 'Is it raining?', 'No, she is his cousin.', 'I thought as much.'], ['any', 'How is your hearing?', 'Half past four.', 'Mine too.'], ['any', 'Did you sleep?', 'On the stroke. Between two of them.', 'Which two?'], ['any', 'WHAT DID SHE SAY?', 'WHO?', 'NEVER MIND.'], ['any', 'Your roof has come down.', 'Good. Then I need not go up.'],
    ['any', 'What do you do in the breath?', 'I look at my shoes.', 'I know. So do I. I know yours, too.'], ['worker', 'Who has the fifth?', 'Nobody has the fifth.', 'It was warm this morning.', 'Then nobody was up early.'], [['leonard_hobday', 'cecily_orrell'], 'How far are you?', 'It is a long street, Mr Hobday.', 'I only ask.'], [['berta_kolb', 'alma_frome'], 'He takes a large.', 'All the dead take a large, dear.'],
    [['anders_berg', 'emil_sauer'], 'THERE IS A GOAT ON YOUR ROOF.', 'I have been meaning', 'WHAT?', 'to mention it.'], [['benedikt_greel', 'ketil_rowe'], 'It is flat.', 'It is not flat. It is sad.', 'It is a bell, Ketil.'],
  ],
  know: [
    { when: (W) => W.visits < 2, text: () => 'New? Then: when they stop, look at your shoes. Everybody does.' }, { when: (W) => W.visits < 2, text: () => 'Nobody will tell you what you hear in between. We do not know what you mean.' }, { when: (W) => W.won, text: (W) => `${W.boss}? Dead? How is it spelt? We ring for everybody.` }, { when: (W) => W.deaths > 1, text: (W) => `${W.deaths} times. We rang for you. It would be polite to stay down.` },
    { when: (W) => W.scars > 4, text: (W) => `${W.scars} scars. And both ears! You are a lucky person.` }, { when: (W) => W.rich, text: () => 'You ring when you walk. It is out of time.' }, { when: (W) => W.poor, text: () => 'A funeral cake is a penny. For you, a look.' }, { when: null, text: () => 'Mind the eaves. When she tolls, it slides.' }, { when: null, text: () => 'The fifth rope? That is not ours. We only sweep round it.' },
  ],
};
