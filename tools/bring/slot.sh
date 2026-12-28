# slot.sh <command...>: at most $N heavy jobs at once on this machine, whoever starts them; waits for a free place
L="${S:?a scratch folder that all builders share}/slots"; mkdir -p "$L"; N=${SLOTS:-3}; me=
while [ -z "$me" ]; do for i in $(seq $N); do if mkdir "$L/$i" 2>/dev/null; then me="$L/$i"; break; fi; if [ -n "$(find "$L/$i" -maxdepth 0 -mmin +12 2>/dev/null)" ]; then rmdir "$L/$i" 2>/dev/null; fi; done; [ -z "$me" ] && sleep .$((RANDOM % 6 + 4)); done
trap 'rmdir "$me" 2>/dev/null' EXIT INT TERM; "$@"
