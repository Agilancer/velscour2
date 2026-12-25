"""python -m tools.forge.build <model> [more] [--fast]      (run from the repo root, with the Forge's venv; see docs/FORGE.md)"""
import importlib, pkgutil, sys
from . import models


def table():
    t = {}
    for m in pkgutil.iter_modules(models.__path__):
        mod = importlib.import_module(f'{models.__name__}.{m.name}')
        for f in getattr(mod, 'BUILD', []): t[getattr(f, 'model_name', f.__name__)] = f
    return t


if __name__ == '__main__':
    T = table(); want = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not want: print('models:', ' '.join(T)); sys.exit()
    for w in (T if want == ['all'] else want): T[w]().build()
