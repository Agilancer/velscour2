#!/bin/bash
# The sheets of the title for the critics, at the quality each screen really gets: tools/review/title_court.sh <outdir>      about a minute
# looks: three screens whole and close; moves: a drop's life, a splash, a haul of the arms, the tap
O=$1; mkdir -p $O/raw; cd "$(dirname "$0")/../.."; R=$O/raw; T="timeout 100 node tools/review/title.js"; s() { a=(); for i in $(seq 1 $3); do a+=($(python3 -c "print(round($1+$2*$i,3))")); done; IFS=,; echo "${a[*]}"; }
( $T $R/desk.png 1280 720 "t=5&dpr=2&seed=3&real" 9.4; $T $R/drop.png 1280 720 "t=4&dpr=1&seed=4&still&calm" $(s 4 .1 31) ) & 
( $T $R/up.png 390 844 "t=5&dpr=3&seed=3&low&real" 8.5; $T $R/side.png 844 390 "t=6&dpr=3&seed=6&low&real"; $T $R/tap.png 390 844 "t=5&dpr=2&seed=8&low&surge=5" $(s 5 .134 15) ) &
( $T $R/haul.png 1280 720 "t=2&dpr=1&seed=5" $(s 2 .0667 31) ) & wait
python3 tools/review/title_court.py $O
