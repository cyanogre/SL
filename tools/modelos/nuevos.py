"""Lo propio de Eddie, Maud, Toby y el sereno: dibujo de las telas, cara en sombra, rasgos recoloreados y lo que llevan colgado. Lo usa mezcla.py."""
import os, numpy as np
from PIL import Image
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../gente/')
def mat(t, h0, h1, s0=.3, s1=1.01, l0=0, l1=260):
    from mezcla import matiz
    h, s = matiz(t); l = t.mean(2); return (h >= h0) & (h <= h1) & (s > s0) & (s <= s1) & (l >= l0) & (l <= l1)
Y, X = np.mgrid[:1024, :1024]
def caja(x0, y0, x1, y1): return (X > x0) & (X < x1) & (Y > y0) & (Y < y1)
def claro(th, zona, cab):  # el flequillo del dueño del cráneo, fuera: se queda la piel
    from mezcla import matiz
    z = zona(cab); h, s = matiz(th); l = th.mean(2); pi = z & (h > 8) & (h < 42) & (s > .2) & (l > 130); md = np.median(th[pi], 0); w = z & (Y < 215) & (np.abs(th - md).sum(2) > 46); th[w] = md
def eddie(tb, th, zona, ropa, cab, hy):
    from PIL import ImageDraw
    l = tb.mean(2, keepdims=True); R = tb[..., 0]; nar = mat(tb, 8, 44, .32) & (R > 188); mar = mat(tb, 8, 44, .2) & ~nar
    def pol(*L):
        im = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(im)
        for q in L: d.polygon(q, fill=255)
        return np.asarray(im) > 0
    pun = lambda m: [(m - x, y) for x, y in ((0, 596), (14, 598), (46, 612), (36, 642), (0, 634))]; cam = caja(160, 388, 256, 662) | caja(900, 655, 996, 726) | caja(0, 795, 170, 865); torso = caja(0, 388, 940, 662) | caja(0, 795, 170, 865); pan = caja(550, 12, 1024, 396) | caja(415, 655, 800, 682) | caja(855, 655, 903, 682); zap = (caja(415, 682, 905, 745) | caja(175, 795, 680, 826))
    bor = caja(151, 400, 172, 660) | caja(240, 400, 258, 660) | caja(118, 627, 290, 664) | caja(420, 631, 520, 662) | caja(636, 628, 808, 662) | caja(158, 386, 256, 403) | caja(418, 386, 492, 404) | caja(674, 388, 778, 405) | caja(0, 795, 170, 865) | pol([(x, y) for x, y in ((0, 596), (14, 598), (46, 612), (36, 642), (0, 634))], pun(412), [(515 + x, y) for x, y in ((0, 596), (8, 598), (40, 612), (30, 642), (0, 634))], pun(930)) | caja(558, 0, 1024, 12)
    w = cam & mat(tb, 4, 60, .08) & (R > 165); tb[w] = np.array([232, 227, 214.]); tb[w & (((X + Y * .25) % 37) < 2)] *= .88
    w = torso & ~cam & mar & ~bor; w |= cam & mar & ~bor & ~caja(172, 400, 240, 662) & ~caja(900, 655, 996, 726); tb[w] = (np.array([44, 82, 62.]) * np.clip(l / 92, .3, 1.25))[w]
    w = bor & ~caja(172, 404, 240, 662) & mar; tb[w] = (np.array([226, 210, 172.]) * np.clip(l / 92, .35, 1.06))[w]
    br = torso & ~bor & ~cam & (((X * 1.1 + Y * .9) % 46) < 3) & (l[..., 0] > 62); tb[br] = tb[br] * .84 + np.array([150, 186, 160.]) * .16  # el raso brilla a rayas
    w = pan & mat(tb, 20, 48, .1); tb[w] = (np.array([54, 62, 82.]) * np.clip(l / 168, .35, 1.15))[w]
    w = zap & ~pan; tb[w] = (np.array([96, 58, 36.]) * np.clip(l / 190, .28, 1.15))[w]
    v = pol([(182, 404), (232, 404), (207, 452)]) & (tb.mean(2) > 120); tb[v] = (222, 168, 128); im = Image.fromarray(tb.clip(0, 255).astype('u1')); d = ImageDraw.Draw(im); d.line([(190, 412), (207, 440), (224, 412)], fill=(206, 160, 62), width=2); d.ellipse([204, 438, 210, 446], fill=(226, 182, 80)); tb[:] = np.asarray(im)
def sereno(tb, th, zona, ropa, cab, hy):
    w = mat(tb, 20, 60, .4, 1, 60); k = ((X + Y) % 7 < 2) | ((X - Y) % 7 < 2); tb[w & k] *= .74
    b = mat(tb, 25, 55, .35, 1, 60) & zona(dict(U=ropa['U'], I=ropa['I'].reshape(-1, 3)[ropa['P'][ropa['I'].reshape(-1, 3)][:, :, 1].max(1) < 1.27].ravel())); tb[b] = tb[b] * .45 + 8
    # la visera deja en sombra de la nariz para arriba; la mandíbula recoge la luz del farol
    U = cab['U'] / 65535 * 1024; P = cab['P']; I = cab['I'].reshape(-1, 3); yt = P[I][:, :, 1].mean(1) - hy; o = np.argsort(yt)
    from PIL import ImageDraw, ImageFilter
    im = Image.new('L', (1024, 1024), 0); d = ImageDraw.Draw(im)
    for t in o: a = float(np.clip((yt[t] - .018) / .06, 0, 1)); g = [tuple(U[v]) for v in I[t]]; d.polygon(g, fill=int(255 * a), outline=int(255 * a))
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(2))).astype(float)[..., None] / 255; th[:] = th * (1 - a) + (th * .3 + np.array([6, 5, 12.])) * a
    f = (1 - a[..., 0]) > .5; r = np.random.default_rng(3).random((1024, 1024)); w = f & (r < .24) & zona(dict(U=cab['U'], I=I[(yt < .02)].ravel())); th[w] = th[w] * .72 + np.array([96, 92, 90.]) * .28
def maud(tb, th, zona, ropa, cab, hy):
    claro(th, zona, cab); b = zona(dict(U=ropa['U'], I=ropa['I'].reshape(-1, 3)[ropa['P'][ropa['I'].reshape(-1, 3)][:, :, 1].max(1) < .87].ravel())); tb[b] = (np.array([66, 66, 78.]) * np.clip(tb.mean(2, keepdims=True) / 90, .3, 1.4))[b]
    w = ropa['P'][:, 2] > -9; z = zona(dict(U=ropa['U'], I=ropa['I'].reshape(-1, 3)[(ropa['P'][ropa['I'].reshape(-1, 3)][:, :, 1].mean(1) > 1.355) & (np.abs(ropa['P'][ropa['I'].reshape(-1, 3)][:, :, 0]).max(1) < .056)].ravel())); tb[z] = np.where(((Y // 4) % 2 == 0)[..., None], (232, 226, 212), (44, 54, 84))[z]
def toby(tb, th, zona, ropa, cab, hy):
    claro(th, zona, cab)
    for x, y, r in ((-.045, .05, 1.6), (-.036, .042, 1.5), (-.027, .052, 1.4), (-.05, .038, 1.3), (.045, .05, 1.6), (.036, .041, 1.5), (.027, .051, 1.4), (.05, .039, 1.3), (-.012, .058, 1.3), (.011, .06, 1.2)): pinta3(th, cab, hy, (x, y), r, (176, 92, 50))
    Q = ropa['P'][ropa['I'].reshape(-1, 3)]; z = zona(dict(U=ropa['U'], I=ropa['I'].reshape(-1, 3)[(Q[:, :, 1].mean(1) > 1.24) & (np.abs(Q[:, :, 0]).max(1) < .09) & (Q[:, :, 1].mean(1) > 1.24 + np.abs(Q[:, :, 0].mean(1)) * 1.4)].ravel())); l = tb.mean(2, keepdims=True) / 130; tb[z] = (np.array([96, 64, 44.]) * np.clip(l, .5, 1.3))[z]; tb[z & (X % 4 == 0)] *= .8
    n = tb.mean(2) > 0; bajo = np.zeros((1024, 1024), bool)
    z = zona(dict(U=ropa['U'], I=ropa['I'].reshape(-1, 3)[(Q[:, :, 1].max(1) < .2)].ravel())); w = z & mat(tb, 20, 60, .2); tb[w] = np.array([92, 58, 38.]) * np.clip(tb[w].mean(-1, keepdims=True) / 130, .3, 1.3)
def pinta3(th, cab, hy, c, r, col):  # una mancha en la piel, dada en medidas de la cabeza
    from PIL import ImageDraw
    T = cab['I'].reshape(-1, 3); P = cab['P'] - [0, hy, 0]; U = cab['U'] / 65535 * 1024; w = np.where((P[:, 2] > .05))[0]; i = w[np.argsort(np.hypot(P[w, 0] - c[0], P[w, 1] - c[1]))[:5]]; d = np.hypot(P[i, 0] - c[0], P[i, 1] - c[1]) + 1e-4; u = (U[i] / d[:, None]).sum(0) / (1 / d).sum(); m = np.hypot(X - u[0], (Y - u[1])) < r; th[m] = th[m] * .45 + np.array(col) * .55
# --- rasgos: cejas, bigote y piel de la hoja de otro, con otros colores
def rasgos(id, de, pelo, piel):
    from mezcla import matiz, tono
    A = np.asarray(Image.open(G + de + '-cara.png').convert('RGBA')).astype(float).copy(); c = A[..., :3]; h, s = matiz(c); l = c.mean(2); n = A.shape[0]; y = np.arange(n)[:, None] % (n // 4) / (n / 4); fila = np.arange(n)[:, None] * 4 // n; al = A[..., 3] > 20
    if piel is not None: w = al & (h > 8) & (h < 42) & (s > .2) & (s < .72) & (l > 105); c[w] = tono(c[w], piel, np.median(l[w]))
    w = al & (fila < 2) & (y < .42) & (l < 150)
    if w.any(): c[w] = tono(c[w], pelo, np.median(l[w]))
    if id == 'sereno': A[:n // 2, :, 3] = 0; c[n // 2:] *= .9
    Image.fromarray(A.clip(0, 255).astype('u1')).save(G + id + '-cara.png', optimize=True)
# --- cosas colgadas: auriculares y embudo, tampón de goma
def tubo(C, r, n=8, cierra=0, tapa=1):
    C = np.asarray(C, float); m = len(C); r = np.broadcast_to(r, m); P, N, I = [], [], []
    for i in range(m):
        t = C[(i + 1) % m if cierra else min(i + 1, m - 1)] - C[i - 1 if cierra else max(i - 1, 0)]; t /= np.linalg.norm(t) + 1e-9; a = np.cross(t, [0, 0, 1.] if abs(t[2]) < .9 else [1., 0, 0]); a /= np.linalg.norm(a); b = np.cross(t, a)
        for k in range(n): q = k / n * 2 * np.pi; d = a * np.cos(q) + b * np.sin(q); P.append(C[i] + d * r[i]); N.append(d)
    for i in range(m if cierra else m - 1):
        for k in range(n): a, b, c, d = i * n + k, i * n + (k + 1) % n, ((i + 1) % m) * n + k, ((i + 1) % m) * n + (k + 1) % n; I += [a, c, b, b, c, d]
    if tapa and not cierra:
        for i, sg in ((0, 1), (m - 1, -1)):
            o = len(P); P.append(C[i]); N.append((C[0] - C[1]) * sg if i == 0 else C[-1] - C[-2])
            for k in range(n): a, b = i * n + k, i * n + (k + 1) % n; I += [o, a, b] if i == 0 else [o, b, a]
    N = np.array(N); return np.array(P), N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9), np.array(I)
def cosas(id, J, tb):
    L = []; lug = [0]
    def pon(g, col, hueso=3):
        P, N, I = g; x = 8 + lug[0] * 12; lug[0] += 1; tb[1008:1020, x - 6:x + 6] = col; n = len(P); si = np.zeros((n, 4)); si[:, 0] = hueso; sw = np.zeros((n, 4)); sw[:, 0] = 255
        L.append(dict(P=P, N=np.round(N * 127), U=np.tile([x / 1024 * 65535, 1014 / 1024 * 65535], (n, 1)), si=si, sw=sw, I=I))
    cz = J[4][2]; y0 = J[4][1]
    if id == 'toby':
        a = np.linspace(-.15, 1.15, 15) * np.pi; aro = [(np.cos(t) * .098, y0 + .012 + .018 * np.sin(t), cz - np.sin(t) * .1) for t in a]; pon(tubo(aro, .0075), (70, 66, 66))
        for sx in (-1, 1): c = np.array([sx * .094, y0 - .012, cz + .07]); d = np.array([sx * .55, .1, .83]); d /= np.linalg.norm(d); pon(tubo([c - d * .014, c - d * .012, c + d * .008, c + d * .012], [.03, .036, .036, .026], 14), (92, 88, 86)); pon(tubo([c + d * .012, c + d * .016], [.022, .019], 12), (168, 160, 148))
        x = J[3][1]; z = .125; pon(tubo([(0, y0 - .12, z + .004), (0, y0 - .125, z + .004), (0, y0 - .165, z + .006), (0, y0 - .215, z + .008)], [.034, .035, .011, .008], 14), (150, 150, 148))
        for sx in (-1, 1): pon(tubo([(sx * .07, y0 + .0, cz + .085), (sx * .045, y0 - .06, .118), (sx * .03, y0 - .12, z + .004)], .0028, 5), (120, 92, 58))
    if id == 'maud':
        z = .128
        for sx in (-1, 1): pon(tubo([(sx * .062, y0 + .01, cz + .07), (sx * .05, y0 - .05, .112), (0, y0 - .135, z)], .003, 5), (150, 104, 62))
        pon(tubo([(0, y0 - .135, z), (0, y0 - .15, z), (0, y0 - .165, z), (0, y0 - .19, z + .002)], [.008, .014, .009, .012], 10), (140, 78, 44)); pon(tubo([(-.027, y0 - .2, z + .002), (.027, y0 - .2, z + .002)], [.013, .013], 4), (150, 54, 40))
    return L
