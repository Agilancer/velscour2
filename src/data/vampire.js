// The Vampire, new to this game: the last communicant of a church that drank the wrong thing. Four trees of nine, in the format of skilldata.js.
// He is paid in blood: what lies on the floor flows into his chalice (game/signatures.js), and a full chalice sets the horror loose.
export const VAMPIRE_TREES = ['Red Communion', 'The Night Court', 'The Long Duel', 'What Waits Beneath'];
export const VAMPIRE = [
  ['Blood Lash|beam|blood|drain|free wc=0.8 range=0.9 leech', 'Exsanguinate|curse|blood|sigil|curse=decay,leech r=1.4 dur=7 cd=6', 'Crimson Spears|proj|blood|spear|n=5 spread=44 pierce bleed',
    'Sanguine Nova|nova|blood|blood|r=1.5 knock leech cd=4', 'Pool of Communion|zone|blood|blood|r=1.7 dur=7 slow leech cd=8', 'Chains of the Host|chain|blood|chain|n=6 slow cd=3',
    'Red Rain|rain|blood|blood|n=26 r=2 dur=3 leech cd=9', 'Heartseeker|proj|blood|orb|n=3 home exp r=1.2 dmg=1.5 cd=4', 'Last Supper|corpse|blood|gore|n=6 heal r=1.6 cd=5'],
  ['Bat Swarm|proj|shadow|bat|n=4 home spread=80 leech', 'Mist Step|blink|shadow|smoke|range=1.3 nova cd=3', 'Night Veil|buff|shadow|smoke|buff=speed,crit amt=30 dur=14 cd=20',
    'Coffin Lid|wall|shadow|spike|dur=5 block cd=9', 'Midnight Mass|zone|shadow|void|follow r=1.5 dur=8 slow cd=12', 'Dread Gaze|curse|shadow|sigil|curse=fear,weaken r=1.5 at=self cd=10',
    'Wings of the Court|cyclone|shadow|bat|n=3 dur=5 cd=7', 'Thralls|summon|shadow|ghoul|sum=thrall n=3 max=3 dur=30 cd=16', 'Eclipse of the House|aoe|shadow|blackhole|pull r=2.1 dur=3 cd=12'],
  ['Riposte|melee|phys|thrust|free wc=1.1 bleed', 'Rose Flourish|melee|blood|slash|n=4 dmg=0.6 cleave bleed', 'Lunge of the Duke|dash|phys|thrust|range=1.3 bleed cd=2',
    'Thousand Thorns|melee|blood|thrust|n=9 dmg=0.42 arc=60 bleed cd=2.5', 'Silver Edge|buff|phys|aura|buff=as,leech amt=32 dur=16 cd=24', 'Waltz|whirl|blood|slash|dur=2.2 leech cd=6',
    'Heart Removal|melee|blood|smash|dmg=3 exp r=1.4 cd=4', 'Black Rose Waltz|leap|blood|slash|r=1.7 dmg=1.8 bleed cd=5', 'The Final Bow|strike|blood|blade|n=7 cd=8'],
  ['Claw Wave|fissure|blood|claw|n=3 spread=40 bleed', 'Thick Blood|buff|blood|shield|buff=armor,thorns amt=35 dur=22 cd=25', 'Screech|nova|shadow|shout|r=1.5 stun knock cd=6',
    'Marrow Spikes|trap|blood|spike|n=4 bleed cd=5', 'Leech Wings|dash|shadow|bat|n=2 leech cd=5', 'Crown of Teeth|orbit|blood|bone|n=6 dur=7 cd=9',
    'Butcher of Angels|leap|blood|smash|r=2 dmg=2.4 stun cd=7', 'Undying|heal|blood|blood|amt=40 cd=14', 'The Horror|buff|blood|transform|transform pulse buff=dmg,as,leech amt=48 dur=15 cd=45'],
];
