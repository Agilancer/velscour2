"""Blender without a window: blender -b --factory-startup -P tools/blend/run.py -- <book> <out> [name ...]        books: tools/blend/<book>.py"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib; a = sys.argv[sys.argv.index('--') + 1:]; B = importlib.import_module(a[0]); import atelier as A
for n in a[2:] or list(B.BOOK):
    t = time.time(); A.tidy(); print('MADE', B.BOOK[n]().save(a[1]), f'{time.time() - t:.1f} s', flush=True)
