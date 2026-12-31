"""Bocas que hablan sacadas de la boca cerrada de cada uno: la línea de los labios se abre un poco y el labio de abajo baja. python labios.py ids…  (gente/<id>-cara.png)
Las de ChatGPT eran más grandes que la cara y parecían de otra persona. La casilla 0 (cerrada) y los ojos no se tocan."""
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../gente/'); K = 4
# casilla: ancho, abertura (partes del ancho), comisuras arriba, dientes arriba
F = {1: (1.0, .045, .03, 1), 2: (.94, .17, .01, 1), 3: (1.0, .075, .02, 2), 4: (.62, .07, 0, 0), 5: (.98, .11, .015, 1), 6: (.70, .16, 0, 0), 7: (1.06, .15, .05, 1)}
FIJO = dict(benny=(.44, .6, 34, 94), lasalle=(.42, .58, 38, 92), aldo=(.42, .58, 38, 92), bell=None)  # con bigote: entre qué filas está la línea y de dónde a dónde; el bigote no se estrecha
def linea(c, id):
    if id in FIJO and not FIJO[id]: return 44, 84, np.full(41, 65.)  # barba cerrada: sólo se ve la abertura
    F0 = FIJO.get(id)
    al = c[..., 3] / 255.; os_ = al * (255 - c[..., :3].mean(2)); h, w = al.shape; y0, y1 = (int(h * F0[0]), int(h * F0[1])) if F0 else (int(h * .36), int(h * .56)); z = os_[y0:y1]
    fu = z.max(0) > max(60, z.max() * .5); m = w // 2; a = b = m; hueco = 0
    for s in (-1, 1):
        x = m; hu = 0; u = m
        while 0 < x < w - 1 and hu < w * .03: x += s; hu = 0 if fu[x] else hu + 1; u = x if fu[x] else u
        if s < 0: a = u
        else: b = u
    if F0: a, b = F0[2:]
    # camino oscuro y suave de comisura a comisura
    C = -z[:, a:b + 1]; n = C.shape[1]; D = C.copy(); T = np.zeros(C.shape, int)
    for x in range(1, n):
        P = np.stack([np.roll(D[:, x - 1], d) + (1e6 * 0) + abs(d) * 14 for d in (-1, 0, 1)]); k = P.argmin(0); T[:, x] = k - 1; D[:, x] += P.min(0)
    y = np.zeros(n); y[-1] = D[:, -1].argmin()
    for x in range(n - 1, 0, -1): y[x - 1] = np.clip(y[x] - T[int(y[x]), x], 0, len(C) - 1)
    return a, b, g1(y, n * .03, mode='nearest') + y0
def hace(c, id, f):
    an, ab, com, di = f; H = c.shape[0]; q = np.asarray(Image.fromarray(c).convert('RGBa').resize((H * K, H * K), Image.BICUBIC)).astype(float); a, b, y = linea(c, id); a, b, y = a * K, (b + 1) * K, np.interp(np.arange((b - a + 1) * K) / K, np.arange(len(y)), y) * K; W = b - a; cx = (a + b) / 2; N = H * K
    Y, X = np.mgrid[0:N, 0:N].astype(float); sx = cx + (X - cx) / an; sr = sx.copy()
    u = (sx - cx) / (W / 2); L = np.interp(sx, np.arange(a, a + len(y)), y); L = L - com * W * np.abs(u).clip(0, 1) ** 2.4; g = ab * W * np.sqrt(np.clip(1 - np.abs(u / .93) ** 2.3, 0, 1)); arr = g * .22; aba = g * .78
    if id in FIJO: sr = np.where(Y < L - 2, X, sx)
    com_ = com * W * np.abs(u).clip(0, 1) ** 2.4 * np.clip(1 - np.abs(Y - L) / (W * .25), 0, 1); med = np.clip(1.35 - np.abs(u), 0, 1); sy = np.where(Y < L, Y + arr * np.clip(1 - (L - Y) / (W * .22), 0, 1), Y - aba * med * np.clip(1.6 - (Y - L) / (W * .4), 0, 1)) + com_
    o = np.stack([map_coordinates(q[..., i], [sy, sr], order=1, mode='constant') for i in range(4)], 2)
    # el hueco: oscuro, con los dientes de arriba y la lengua apenas insinuados
    d = np.minimum(Y - (L - arr), (L + aba) - Y); de = np.where(np.abs(u) < .93, d, -9.); m = np.clip(de / 1.6 + .5, 0, 1) * (g > 2.2); t = (Y - (L - arr)) / np.maximum(g, 1); osc = np.array([58, 24, 28.]); I = np.repeat(osc[None, None], N, 0).repeat(N, 1)
    if di: v = np.clip((min(.34, .07 / max(ab, .01) * .6) if di == 1 else .8) - t, 0, 1); k = np.clip(v * g / 2.4, 0, 1) * np.clip((.8 - np.abs(u)) * 9, 0, 1); I = I * (1 - k[..., None]) + np.array([232, 218, 200.]) * k[..., None]
    k = np.clip((t - .68) * 5, 0, .55) * (np.abs(u) < .6) * (ab > .1); k = gf(k, 2.5)[..., None]; I = I * (1 - k) + np.array([158, 74, 70.]) * k
    bo = np.clip(1 - np.abs(de - .2) / 2.2, 0, 1)[..., None] * .75; I = I * (1 - bo) + np.array([44, 20, 22.]) * bo; m = m[..., None]; o[..., :3] = o[..., :3] * (1 - m) + I * m; o[..., 3:] = o[..., 3:] * (1 - m) + 255 * m
    return np.asarray(Image.fromarray(o.clip(0, 255).astype('uint8'), 'RGBa').resize((H, H), Image.LANCZOS).convert('RGBA'))
if __name__ == '__main__':
    for id in sys.argv[1:]:
        p = G + id + '-cara.png'; A = np.asarray(Image.open(p).convert('RGBA')).copy(); w = A.shape[1] // 4; c = A[2 * w:3 * w, :w].copy()
        if id == 'pilar':  # se ríe siempre
            for n in F: r, k = 2 + n // 4, n % 4; A[r * w:r * w + w, k * w:k * w + w] = c
            Image.fromarray(A).save(p, optimize=True); continue
        for n, f in F.items(): r, k = 2 + n // 4, n % 4; A[r * w:r * w + w, k * w:k * w + w] = hace(c, id, f)
        a, b, y = linea(c, id); print(id, 'línea', a, b, round(float(y.mean()))); Image.fromarray(A).save(os.environ.get('SAL', G) + id + '-cara.png', optimize=True)
