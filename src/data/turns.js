// What the plain blow of every hero can be turned into: three ways each, from level 3, 10 and 18 on (the Paladin has his five hammers: data/mods.js). One line, one way:
//   hero | id | level | element | name | what happens: see WAYS in game/turns.js | its numbers | particle | mark on the floor | what the card says ({s}: the share of the blow, {t}: seconds, {n}: how many)
// s is a share of the blow that set it off. It happens once a blow, to the first who is hit, however many the blow meets. No two lines may look alike: tools/tests/turns.mjs.
const LINES = `
ranger|thorn|3|poison|Briar Heart|pool s=.18 t=3 r=1.3 m=slow|leaf|thorn|Thorns grow where it lands for {t} s: {s} of the shot twice a second, and they hold on.
ranger|flock|10|phys|The Flock Follows|jump s=.45 n=3|feather|circle|{n} arrows go on to others standing near, for {s} each.
ranger|moon|18|light|Falling Moons|rain s=.2 n=4 r=1|flare|star|{n} small moons come down round whoever is hit, for {s} each.
wizard|magma|3|fire|Burning Ground|pool s=.2 t=3 r=1.4|flame|fire|The floor burns {t} s where it bursts: {s} of the fireball twice a second.
wizard|glass|10|cold|Cold Centre|ring s=.4 r=2.3 m=freeze|ice|web|It is ice inside. All near take {s} and some freeze where they stand.
wizard|echo|18|arcane|Said Twice|again s=.4 t=.55 r=1.6|rune|circle|Half a second later it bursts once more, for {s}.
necromancer|splint|3|phys|Splinters|star s=.35 n=5 l=4|splinter|crack|The spear breaks in the body. {n} splinters fly on for {s} each.
necromancer|leech|10|blood|Thirsty Bone|sip s=.3 heal=2|skull|pit|Drinks {s} more out of the wound, and heals you 2% of your life.
necromancer|grave|18|shadow|Open Grave|pull s=.45 r=3.4|skull|pit|The ground opens, drags everyone near together and bites them for {s}.
barbarian|quake|3|phys|Ground Gives Way|lane s=.5 l=4.5|smoke|crack|The blow runs on through the floor behind them for {s}.
barbarian|gore|10|blood|Wet Work|ring s=.45 r=2 m=bleed|gob|gore|What comes out hits the others for {s} and leaves them bleeding.
barbarian|rage|18|fire|Red Mist|self what=as amt=7 t=4 s=.25|ember|fire|Lands {s} harder and makes you 7% quicker for {t} s.
dragoon|wind|3|phys|Wind Behind It|lane s=.45 l=6 m=knock|sweep|slash|The thrust goes on without the spear, six strides far, for {s}.
dragoon|ember|10|fire|Dragon's Tongue|again s=.35 t=.4 r=1.5 m=burn|ember|fire|The wound catches fire and goes off for {s}.
dragoon|sky|18|light|Out of a Clear Sky|rain s=.45 n=1 r=1.5|zap|ring|A spear of lightning follows from above, for {s}.
totem_master|arc|3|light|Forked Spirit|jump s=.5 n=2|zap|star|The shock leaps to {n} more for {s} each.
totem_master|moss|10|poison|Old Moss|pool s=.16 t=4 r=1.5|mote|frost|Moss with an appetite stays for {t} s: {s} twice a second.
totem_master|ghost|18|arcane|Grandfather Helps|again s=.4 t=.7 r=1.2|spirit|pit|An ancestor hits the same one again for {s}. He was waiting.
death_knight|rime|3|cold|Hoarfrost|ring s=.35 r=2.2 m=slow|ash|frost|Frost runs out over the floor: {s} to all near, and they slow.
death_knight|worm|10|poison|Worm in the Wound|mine s=.9 t=3 r=2|drop|burst|Something is left inside. After {t} s, or when they die, it bursts for {s}.
death_knight|toll|18|shadow|Toll|self what=armor amt=8 t=5 s=.3|ash|spin|Takes {s} more and hardens your armour by 8% for {t} s.
arcane_sorcerer|spark|3|arcane|Star Dust|star s=.3 n=6 l=3.4|flare|star|The stars break into {n} smaller ones, for {s} each.
arcane_sorcerer|weight|10|shadow|Heavier Than It Looks|pull s=.35 r=3.6|orb|spin|A small weight is left in the air. It pulls everyone near to it for {s}.
arcane_sorcerer|comet|18|cold|Late Comet|rain s=.5 n=1 r=1.7 m=slow|ice|burst|A comet that was on its way already arrives for {s}.
carrion_witch|maggot|3|poison|Good Soil|mine s=.8 t=2.5 r=1.9|gob|gore|Flies hatch in the wound. After {t} s, or at death, they burst out for {s}.
carrion_witch|crow|10|shadow|Crows at Table|jump s=.4 n=3|crow|pit|{n} crows carry a piece of it to others: {s} each.
carrion_witch|moon|18|blood|Blood Moon|sip s=.35 heal=2.5|bat|circle|Bites for {s} more and heals you 2.5% of your life.
bard|chord|3|arcane|In Thirds|again s=.3 t=.3 r=1.3|note|ring|The note is heard again a moment later, for {s}.
bard|crowd|10|phys|Sing Along|jump s=.4 n=4|note|burst|The tune gets stuck in {n} more heads for {s} each.
bard|drum|18|light|Encore|self what=dmg amt=8 t=5 s=.2|note|star|{s} on top, and applause: you hit 8% harder for {t} s.
slime_lord|puddle|3|acid|Puddle|pool s=.18 t=3.5 r=1.4 m=slow|bubble|gore|Leaves a puddle for {t} s: {s} twice a second, and it is sticky.
slime_lord|split|10|acid|It Runs in the Family|star s=.35 n=4 l=3|gob|gore|The ball has {n} little ones. They hit for {s} each.
slime_lord|gulp|18|poison|Swallow|pull s=.5 r=3|bubble|pit|Draws everyone near into the same mouthful, for {s}.
boomerang_knight|gale|3|phys|Tail Wind|lane s=.4 l=5 m=knock|feather|ring|The wind it pulls along cuts on behind them, for {s}.
boomerang_knight|ricochet|10|light|Round the Houses|jump s=.5 n=2|spark|spin|Glances off and finds {n} more, for {s} each.
boomerang_knight|catch|18|holy|Safe Hands|self what=block amt=7 t=5 s=.25|mote|ring|{s} harder, and you block 7% more for {t} s.
lancer|flare|3|holy|Sun on Steel|ring s=.4 r=2.1|mote|holy|The point flashes: {s} to all near whoever is struck.
lancer|pierce|10|light|Clean Through|lane s=.55 l=6.5|flare|burst|The light goes in at the front and out at the back: {s} to all behind.
lancer|oath|18|holy|Oath Kept|self what=armor amt=9 t=5 s=.25|cross|holy|{s} harder, and your armour is 9% stronger for {t} s.
dragon_knight|ash|3|fire|Ashes|pool s=.18 t=3 r=1.3 m=burn|ash|frost|Embers lie where the blade went in for {t} s: {s} twice a second.
dragon_knight|roar|10|phys|Dragon's Temper|ring s=.45 r=2.4 m=knock|smoke|burst|The blow roars. All near are thrown back and take {s}.
dragon_knight|wyrm|18|arcane|Second Head|again s=.4 t=.45 r=1.7|flame|slash|A second jaw closes where the first one bit, for {s}.
gunner|hollow|3|phys|Hollow Points|star s=.3 n=5 l=3.6|spark|circle|The bullet comes apart inside. {n} pieces fly on for {s} each.
gunner|powder|10|fire|Too Much Powder|again s=.35 t=.25 r=1.6|smoke|crack|The charge goes off a moment late, for {s} to all near.
gunner|tesla|18|light|Live Round|jump s=.45 n=3 m=slow|zap|web|The round is charged: {n} more twitch for {s} each.
monk|wave|3|phys|The Palm Goes On|lane s=.45 l=4.5 m=knock|swirl|burst|The push carries on through the body to whoever stands behind: {s}.
monk|lotus|10|fire|Lotus|ring s=.4 r=2.2 m=burn|petal|burst|A lotus of fire opens under them: {s} to all near.
monk|breath|18|holy|Breathe In|sip s=.3 heal=2.5|petal|circle|{s} more, and every blow gives back 2.5% of your life.
rogue|venom|3|poison|Dirty Knife|pool s=.15 t=4 r=1.2|drop|pool|The poison drips from them for {t} s: {s} twice a second to all near.
rogue|vein|10|blood|Third Cut|again s=.35 t=.35 r=1.1 m=bleed|claw|gore|A cut nobody saw opens a moment later for {s}.
rogue|shade|18|shadow|Borrowed Shadow|jump s=.55 n=2|smoke|pit|Your shadow strikes {n} others for {s} each.
ninja|petals|3|phys|Falling Petals|star s=.3 n=5 l=3.4|petal|star|The cut sheds {n} petals. They are sharp: {s} each.
ninja|seal|10|shadow|Paper Seal|mine s=.95 t=2.5 r=2|rune|ring|A seal stays on them. After {t} s, or at death, it goes off for {s}.
ninja|storm|18|light|Thunder Waits|rain s=.22 n=3 r=1.1|zap|crack|{n} bolts that were waiting for a reason fall for {s} each.
vampire|spill|3|blood|Spilt Wine|pool s=.18 t=3 r=1.3|drop|gore|What is spilt boils for {t} s: {s} twice a second.
vampire|bats|10|shadow|House Guests|jump s=.4 n=3|bat|spin|{n} bats leave by the wound and visit the neighbours for {s} each.
vampire|kiss|18|blood|Deep Kiss|sip s=.35 heal=3|petal|pool|Takes {s} more, and gives you 3% of your life.
`;
/** Which skill of theirs: the plain blow they begin with. */
export const PLAIN = (cls) => ({ totem_master: 'totem_master.2.0' }[cls] || cls + '.0.0');
export const TURNS = {};
for (const l of LINES.trim().split('\n')) {
  const [cls, id, lvl, el, name, how, p, mark, text] = l.split('|'), [way, ...N] = how.split(' '), q = { way }; for (const w of N) { const [k, v] = w.split('='); q[k] = isNaN(+v) ? v : +v; }
  const say = text.replace(/\{s\}/g, Math.round(q.s * 100) + '%').replace(/\{t\}/g, q.t).replace(/\{n\}/g, q.n);
  (TURNS[cls] ||= []).push({ id, name, lvl: +lvl, el, say, m: {}, turn: { ...q, el, p, mark } });
}
