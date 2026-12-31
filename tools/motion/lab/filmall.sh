# filmall.sh <hero> <prefix> [only what is missing]: every deed of a hero, three at a time, two minutes and a half; run it again if a sheet is missing
. "$(dirname "$0")/env.sh"; D="$R/tools/motion/lab"; h=$1; export h p=$2 D
node "$D/durs.mjs" $h 2>/dev/null | tr '\n' '\0' | xargs -0 -P 3 -I{} bash -c 'x="{}"; a="${x%%|*}"; k="$p$(echo "$a" | tr -d " :~'"'"'")"; [ -s "$LAB/sheets/$h/$k.jpg" ] || bash "$D/film.sh" $h $p "$a" .04 "${x##*|}" 12'
echo "$h: $(ls "$LAB/sheets/$h/" | grep -c "^$2") sheets"
