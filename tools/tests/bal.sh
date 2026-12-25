#!/bin/sh
# All twenty at once, three browsers side by side: sh tools/tests/bal.sh [mins] [seed] [extra args]
cd "$(dirname "$0")/../.."; O=tools/tests/out; rm -f $O/bal_*.txt; n=0
for g in ${CL:-ranger,wizard,necromancer,barbarian,dragoon,vampire,monk totem_master,death_knight,arcane_sorcerer,carrion_witch,bard,rogue,paladin slime_lord,boomerang_knight,lancer,dragon_knight,gunner,ninja}; do n=$((n+1)); (timeout 280 node tools/tests/balance.js classes=$g mins=${1:-12} seed=${2:-3} $3 > $O/bal_$n.txt 2>&1) & done; wait
cat $O/bal_*.txt | grep -v 404 | python3 -c "
import sys,json
for l in sys.stdin:
    try: n,r=l.split(None,1); d=json.JSONDecoder().raw_decode(r)[0]; print(n.ljust(17),' '.join(f'{k}={d[k]}' for k in ('t','lvl','kills','deaths','low','boss','idle','leg','out','hp','dmg','ms','q')),'\n      ',d['used'][:300])
    except Exception: print(l[:600].rstrip())"
