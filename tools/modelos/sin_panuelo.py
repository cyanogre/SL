"""Sunny va sin pañuelo: lo que noir.py y banador.py pintan de amarillo en la cabeza pasa a ser pelo, con su luz. Después de hornear: python3 tools/modelos/sin_panuelo.py"""
import os
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/gente/'
CAJAS = {'sunny': [(300, 0, 548, 122), (480, 540, 673, 670)], 'sunnybano': [(305, 0, 548, 125), (288, 505, 740, 670)]}
OSC, MED, CLA = (np.array(c, float) for c in ((32, 27, 23), (54, 44, 38), (86, 70, 59)))
for k, L in CAJAS.items():
    im = Image.open(R + k + '.png').convert('RGBA'); a = np.asarray(im).astype(float).copy()
    for x0, y0, x1, y1 in L:
        q = a[y0:y1, x0:x1]; r, g, b = q[..., 0], q[..., 1], q[..., 2]; am = (r - b > 42) & (g - b > 30) & (q[..., 3] > 0)
        y, x = np.mgrid[y0:y1, x0:x1]; l = np.clip((r - 90) / 150, 0, 1); l = np.clip(l * .62 + .2 * np.sin(x * .9 + 2.2 * np.sin(y * .45)) + .1 * np.sin(y * 1.3 + x * .3), 0, 1)[..., None]  # mechones
        c = np.where(l < .5, OSC + (MED - OSC) * l * 2, MED + (CLA - MED) * (l - .5) * 2); q[..., :3] = np.where(am[..., None], c, q[..., :3])
    o = Image.fromarray(a.round().clip(0, 255).astype(np.uint8)); o.save(R + k + '.png', optimize=True); print(k, os.path.getsize(R + k + '.png'))
