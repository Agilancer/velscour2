"""Bodies to try the clay on: nobody lives here."""
from atelier import *
from folk import joints
from flesh import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
@make
def nude():
    T = Thing('nude', 5, body=1, height=1.9); at = T.at = joints(1.9, 1., 1.1, 1., .42, .02); man(T, at, gaunt=.65, head=dict(mouth=.5, gaunt=.8), hands=dict(curl=.35, splay=.14), feet={}, claws=.004); return T
@make
def fed():
    T = Thing('fed', 5, body=1, height=1.9); at = T.at = joints(1.9, 1.1, 1.05, .95, .42, .10); man(T, at, wide=1.12, gaunt=.0, bulk=1.25, belly=.9, head=dict(mouth=.1, gaunt=.0, nose=.0), hands=dict(curl=.6, thick=1.25), feet=dict(claw=0)); return T
