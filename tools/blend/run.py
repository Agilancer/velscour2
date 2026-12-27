"""Blender without a window: blender -b --factory-startup -P tools/blend/run.py -- <book> <out> [name ...]        books: tools/blend/<book>.py"""
import sys, os, time, traceback; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib; a = sys.argv[sys.argv.index('--') + 1:]; B = importlib.import_module(a[0]); import atelier as A
for n in a[2:] or list(B.BOOK):
    t = time.time(); A.tidy()
    try: print('MADE', B.BOOK[n]().save(a[1]), f'{time.time() - t:.1f} s', flush=True)
    except (Exception, SystemExit) as e: q = traceback.extract_tb(e.__traceback__)[-1]; print('BAD', n, f'{type(e).__name__}: {e}'[:400], f'(Error in {os.path.basename(q.filename)} line {q.lineno})', flush=True)          # one that fails does not take the others with it
