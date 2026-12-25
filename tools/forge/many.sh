#!/bin/bash
# Bake several models at once, one process each, three at a time. usage: tools/forge/many.sh [--fast] <model...>
F=""; [ "$1" = "--fast" ] && F=--fast && shift
export NUMBA_NUM_THREADS=1; printf '%s\n' "$@" | xargs -P 4 -I{} sh -c "\${PY:-/opt/bl/venv/bin/python} -m tools.forge.build {} $F 2>&1 | grep -E 'wrote|Error|line '"
