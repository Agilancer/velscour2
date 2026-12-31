# gate.sh <command ...>: at most six browsers at once over all helpers: waits for a free place, runs the command, gives the place back
. "$(dirname "$0")/env.sh"; mkdir -p "$LAB/gates"
while :; do for i in 1 2 3 4 5 6; do g="$LAB/gates/$i"; if mkdir "$g" 2>/dev/null; then trap 'rmdir "$g" 2>/dev/null' EXIT; "$@"; exit $?; fi; [ -n "$(find "$g" -maxdepth 0 -mmin +6 2>/dev/null)" ] && rmdir "$g" 2>/dev/null; done; sleep 1; done
