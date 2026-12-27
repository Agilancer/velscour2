"""What was laid on again in the barracks after the critics had seen them. stuffs_crowfield.py takes these in, and bake.py takes that one in.
A stuff: picture (or a colour), metres to a tile, tint, roughness, metal."""
import os
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex') + '/'; one = (1, 1, 1)
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STUFFS = dict(
    barr_tar=((.168, .180, .200), 1, one, .80, 0),            # the painted foot of every wall: slate blue. Tar was a black slot the height of a man
    barr_board=((.135, .140, .150), 1, one, .86, 0),          # what the names are chalked on
    barr_wash=(os.path.join(ROOT, 'assets', 'tex', 'whitewash_c.webp'), 3.3, one, .92, 0),
    barr_gut=((.150, .036, .028), 1, one, .46, 0),            # it has hung there since the first winter
    barr_bootleg=((.118, .100, .086), 1, one, .82, 0),        # boots nobody has blacked for a long time
)
