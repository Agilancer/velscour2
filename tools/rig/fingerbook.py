# The recipes of fingers.py: which suits have new fingers, and what is theirs. '*' holds for both hands.
HANDS['barbarian_pitborn'] = {'*': dict(r=.0145), 'R': {}, 'L': {}}
OPEN = [(.044, .000, .028), (.061, .012, .048), (.081, .028, .060), (.100, .044, .063), (.115, .056, .060)]          # the thumb of a hand that lies open under something
WIDE = [(.052, .000, .028), (.074, .022, .056), (.096, .056, .066), (.114, .088, .054), (.124, .104, .032)]          # and of one round a pole as thick as an arm
HANDS['totem_master_carver'] = {'*': dict(r=.0125, gone=lambda Q, bare: bare & (Q[:, 2] > .046) & (Q[:, 0] > .06)), 'R': dict(thumb=WIDE), 'L': dict(thumb=OPEN)}
