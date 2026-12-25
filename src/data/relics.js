// Powers with a name of their own. A legendary thing, mythic or abyssal, carries one; a relic for one of the god's wounds may as well. Language: power.js.
// The words after the name are what is written on it. Some are for anybody, some are for one way of fighting; `for` steers the drops toward who can use them.
const R = `
sexton|The Sexton's Shovel|He buried himself last, to be sure of the work.|kill%12: raise 14; call+20
wet_matches|A Box of Wet Matches|They light. That is the worrying part.|hit.cold%15@.3: burn 120; [burning chilled] dmg+60
second_shadow|A Shadow with a Second Head|It leaves a little after you do.|cast/7: echo 100
toll|The Toll|Paid in full, both ways.|tick/8: stun 1.2, amp
bitten_coin|Bitten Coin|Real. Somebody checked.|find+40 gold+80; <find*30> dmg+1
midwife_scissors|The Midwife's Scissors|One end is for the living.|allydie: burst 160; calls+1
saint_molar|A Molar of Saint Ode|Still aches on Fridays.|kill.hand: heal 3; exec+5
thirteenth_nail|The Thirteenth Nail|They only needed twelve.|crit@.4: rush.critD 9 6 8
long_match|The Long Match|Burns at both ends, and then in the middle.|dot+50 ail+25; kill@.4: spread
drowned_bell|The Drowned Bell|Rings at low tide and at your death.|cast.round/3: echo 100; round+20
patient_knife|The Patient Knife|Waited nine years in a loaf of bread.|[still] crit+15 critD+50
widow_thread|Widow's Thread|Everything she sewed is still sewn.|jump+3; [marked] line+50
unsent_letter|The Unsent Letter|Dear God, it begins, and does not get better.|cast.word: cast.any 90
glass_eye|The Eye That Was Swallowed|It has seen the inside of a bishop.|[far] crit+12 missile+30
pit_dog|Collar of the Pit Dog|Good boy.|calls+1; allyhit%10: bleed 120
red_thimble|The Red Thimble|Holds more than it should.|leech+2; [full] dmg+35
hanged_man_step|The Hanged Man's Last Step|There was one more than he thought.|step: rush.dmg 45 4 1; step%25: cool 2
chandler|The Chandler's Apron|Tallow, he said. He never said whose.|<candles*7> dmg+14; fire+20
cradle|A Cradle for Something Large|It has been slept in recently.|allydie@.5: cast.call 100; call+20
plumb_line|The Plumb Line|Straight down. Always, straight down.|cast.ground/3: echo 90; ground+20
blind_archer|The Blind Archer's Ring|She listened.|proj+2; more.missile-10
sour_milk|Sour Milk|From a black goat, from a bad year.|poison+30; hit%20@.3: poison 80
rib_key|A Key Cut from a Rib|It opens him.|[fresh] dmg+70; kill: rush.speed 10 3 3
porcelain|The Porcelain Hand|Do not shake it.|ward+25; wardgone: shove, rush.dmg 60 6 1
night_ledger|The Night Ledger|Debts in the left column. The right column is empty.|<nails*12> dmg+4
ninth_life|The Ninth Life|Eight careful owners.|low: heal 45, safe 2
swarm_mouth|A Mouth Full of Bees|Smile.|hurt@.4: poison 200, spikes 60
two_faced|The Two-Faced Coin|Heads, you win. Tails, it does.|cast.fire: rush.cold 60 6 1; cast.cold: rush.fire 60 6 1
executioner_hood|Hood of the Headsman's Boy|Too big for him. It was never washed.|exec+8; champion: rush.dmg 80 15 1
magpie|The Magpie's Third Egg|Not hers. Not an egg.|orb: rush.dmg 7 8 10; speed+6
spindle|The Spindle|One prick, and nobody sleeps again.|as+10; cast/12: rush.as 40 5 1
hollow_crown|The Hollow Crown|It hums when it is about to be worn.|<allies*14> dmg+4; [army] reduce+8
salt_wife|The Salt Wife|She looked back, and is still looking.|hold@.5: ward 6, cool .8; hold+25
empty_cup|The Empty Cup|Drink.|[dry] dmg+80; mregenP+20
leper_bell|The Leper's Bell|Unclean, it says, and everyone agrees.|[near] dot+80; dot+20
anvil|The Anvil That Was Dropped|From how high is not recorded.|cast.step/2: echo 110; step+20
fatted_calf|The Fatted Calf|It knows.|lifeP+25; [full] as+12
black_mirror|The Black Mirror|It is a moment slow.|evade@.4: cast.any 110; evade+5
tin_soldier|The Tin Soldier|One leg, no complaints.|[still] reduce+15 as+15
wormwood|Wormwood|A third part of the waters.|hit.acid@.5: amp; acid+30
bishop_glove|The Bishop's Other Glove|He was asked about it at length.|holy+30; cast.holy/5: cast.any 80
grave_wine|Grave Wine|Notes of oak. Notes of the deceased.|flask: rush.dmg 60 10 1, safe 1.5; flasks+1
teeth_necklace|Milk Teeth on a String|Thirty-two children, or one very old one.|crit.hand/2: bleed 90; hand+20
storm_jar|The Storm in the Jar|It has been let out to walk.|crit.light@.4: again 50; light+25
widdershins|Widdershins|The wrong way round, nine times.|round+25; tick/5: cast.round 70
ossuary_lamp|The Ossuary Lamp|Burns fat. Asks no questions.|<corpses*10> dmg+6; kill%20: burst 60
unborn|The Unborn King|He will be so disappointed.|sig+40; sig: heal 20, rush.dmg 40 8 1
iron_maiden|A Hinge from the Maiden|Well oiled.|thornP+100; <block*60> thornP+3
hourglass_sand|Sand from the Wrong Glass|It falls up.|cast/10: cool 3
choir_tongue|The Choirmaster's Tongue|He has not stopped.|dur+25 word+30; cast.word@1: stun .8
moth_lamp|The Lamp the Moths Fear|It eats them.|arcane+30; kill.arcane: mana 6, rush.arcane 5 6 6
red_carpet|The Red Carpet|It was white at the start of the evening.|kill@.2: rush.area 2 6 10; kill%20: tear 5
last_word|The Last Word|Yours, for once.|ult+30; ult: cool 8, cast.any 150
debt_collector|The Debt Collector's Hook|Principal, and interest.|[marked] exec+10; curse: rush.dmg 10 8 4
crowbar|A Very Honest Crowbar|No legend. It works.|more.dmg+18
twelve_steps|Twelve Steps Down|There were eleven when you started.|<streak*12> dmg+5; kill: rush.speed 2 4 10
flint_heart|The Flint Heart|Strike it.|hurt@.6: burn 250; armorP+25
butcher_bill|The Butcher's Bill|Itemised.|<foes*8> dmg+6 leech+.3
rosary|A Rosary of Knuckles|Fifty-nine. One is counting.|hit/40: smite 10, heal 10
vow|The Broken Vow|It cuts better in two pieces.|[bloody] dmg+45 as+10
`;
export const RELICS = {}; for (const l of R.trim().split('\n')) { const [id, name, lore, text] = l.split('|'); RELICS[id] = { id, name, lore, text }; }
export const RELIC_IDS = Object.keys(RELICS);
/** Small finds for the god's wounds: teeth, nails, knots of hair. One to four amounts, more with rank. */
export const SHARD = { noun: ['Tooth', 'Knucklebone', 'Rosary Bead', 'Knot of Hair', 'Coffin Nail', 'Glass Eye', 'Finger-bone', 'Wax Heart', 'Bell Clapper', 'Thorn'], of: ['of a Drowned Nun', 'of the Second Choir', 'of the Hanged Cook', 'of Somebody Kind', 'of the Tax Year', 'of a Good Dog', 'of the Wrong Saint', 'of Nobody in Particular', 'of the Eleventh Child', 'of a Man Called Ash'],
  roll: { dmg: [5, 9], hand: [8, 14], missile: [8, 14], ground: [8, 14], round: [8, 14], line: [8, 14], step: [8, 14], call: [8, 14], word: [7, 12], crit: [1, 2.5], critD: [9, 16], as: [2, 4], cdr: [2, 4], area: [2, 5], dur: [4, 8], lifeP: [3, 6], regenP: [.2, .4], leech: [.2, .5], armorP: [6, 12], res: [2, 4], block: [1, 2.5], evade: [1, 2.5], ward: [2, 4], thornP: [10, 20], speed: [2, 4], ail: [5, 10], dot: [6, 12], hold: [5, 10], ult: [5, 10], sig: [5, 10], find: [5, 10], phys: [8, 14], holy: [8, 14], fire: [8, 14], cold: [8, 14], light: [8, 14], poison: [8, 14], shadow: [8, 14], arcane: [8, 14], blood: [8, 14], acid: [8, 14] } };
