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
# medidas de su lámina (arte/referencias/modelos/eddie.webp): altura sobre la barbilla y media anchura de la cara, en metros. 1 px = .000333 m, con la distancia barbilla-ojos del modelo
ANCHO_EDDIE = [(0, .024), (.006, .034), (.0125, .041), (.02, .049), (.03, .0585), (.045, .064), (.07, .0665), (.125, .066), (.165, .0625), (.2, .056), (.24, .044)]
CRANEO = None
def encaja_eddie(P, hy, pelo):  # cada altura de la cara, al ancho que tiene en el dibujo
    P = P.copy(); y0 = CRANEO[:, 1].min(); h = P[:, 1] - y0
    if pelo: return P
    hs = np.linspace(0, .22, 45); w = np.array([np.abs(CRANEO[np.abs(CRANEO[:, 1] - y0 - a) < .009][:, 0]).max() for a in hs]); k = np.interp(h, *np.array(ANCHO_EDDIE).T) / np.interp(h, hs, w); P[:, 0] *= k; return P
def peina_eddie(P, hy):  # hacia atrás, con el nacimiento donde lo tiene el dibujo y los lados recogidos
    from moldea import paso
    P = P.copy(); x, y, z = P[:, 0].copy(), P[:, 1] - hy, P[:, 2].copy(); f = paso(.0, .07, z); a = paso(.11, .17, y); P[:, 1] -= f * .012 * (1 - a); P[:, 2] += f * a * .004
    l = (1 - paso(.1, .17, y)) * paso(.05, .085, np.abs(x)); P[:, 0] -= np.sign(x) * .004 * l; n = (1 - paso(.01, .1, y)) * paso(.0, .05, -z); P[:, 1] -= n * .034; P[:, 2] += n * .012; return P
def proyecta(th, cab, hy, hoja, piel, quita, cx, yb, esc):  # el dibujo de frente, sobre la piel: nariz, pómulos y barba. quita: cajas con lo que ya llevan las calcomanías
    import cv2
    D = np.asarray(Image.open(hoja).convert('RGB')).copy(); m = np.zeros(D.shape[:2], np.uint8)
    for x0, y0, x1, y1 in quita: m[y0:y1, x0:x1] = 255
    D = cv2.inpaint(cv2.resize(D, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), cv2.resize(m, None, fx=.5, fy=.5, interpolation=cv2.INTER_NEAREST), 9, cv2.INPAINT_TELEA); D = cv2.GaussianBlur(D, (0, 0), 1.6).astype(float); md = np.median(D[225:290, 130:280].reshape(-1, 3), 0); D *= np.array(piel) / md; D = np.array(piel) + (D - np.array(piel)) * .72; yy, xx = np.mgrid[:D.shape[0], :D.shape[1]]; w = np.clip((yy - 118) / 12, 0, 1) * np.clip(1 - (np.abs(xx - 201) - 76) / 12 * (yy < 262), 0, 1).clip(0, 1); w = cv2.GaussianBlur(w.astype(np.float32), (0, 0), 4)[..., None]; D = D * w + np.array(piel) * (1 - w)
    U = cab['U'] / 65535 * 1024; P = encaja_eddie(np.column_stack([cab['P'][:, 0], hy + (cab['P'][:, 1] - hy) * 1.05, cab['P'][:, 2]]), hy, 0); y0 = CRANEO[:, 1].min(); I = cab['I'].reshape(-1, 3); nz = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); nz = nz[:, 2] / (np.linalg.norm(nz, axis=1) + 1e-12); vn = np.zeros(len(P)); c = np.zeros(len(P)); [(np.add.at(vn, I[:, i], nz), np.add.at(c, I[:, i], 1)) for i in range(3)]; vn /= np.maximum(c, 1)
    src = np.column_stack([cx + P[:, 0] / esc, yb - (P[:, 1] - y0) / esc]) / 2; out = np.zeros((1024, 1024, 3)); W = np.zeros((1024, 1024))
    for t in I:
        if vn[t].max() < .15: continue
        a = np.floor(U[t].min(0)).astype(int) - 1; b = np.ceil(U[t].max(0)).astype(int) + 2; a = a.clip(0, 1023); b = b.clip(1, 1024); gx, gy = np.meshgrid(np.arange(a[0], b[0]) + .5, np.arange(a[1], b[1]) + .5); A = np.column_stack([U[t][1] - U[t][0], U[t][2] - U[t][0]])
        if abs(np.linalg.det(A)) < 1e-6: continue
        q = np.linalg.inv(A) @ np.stack([gx.ravel() - U[t][0, 0], gy.ravel() - U[t][0, 1]]); l = np.stack([1 - q[0] - q[1], q[0], q[1]]); ok = (l > -.04).all(0)
        if not ok.any(): continue
        s = (l.T @ src[t]).astype(np.float32); w = np.clip((l.T @ vn[t] - .15) / .3, 0, 1); col = cv2.remap(D.astype(np.float32), s[:, 0].reshape(-1, 1), s[:, 1].reshape(-1, 1), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).reshape(-1, 3); yy, xx = (gy.ravel()[ok] - .5).astype(int), (gx.ravel()[ok] - .5).astype(int); out[yy, xx] = col[ok]; W[yy, xx] = w[ok]
    z = (out.sum(2) > 0) & (out.mean(2) > 70); W = W * z; W = cv2.GaussianBlur(W, (0, 0), 1.2) * (W > 0); th[:] = th * (1 - W[..., None]) + out * W[..., None]
def barba(th, cab, hy, col=(136, 84, 58), k=.24):  # sombra de dos días en mandíbula y bigote
    from PIL import ImageDraw, ImageFilter
    from moldea import paso
    U = cab['U'] / 65535 * 1024; P = cab['P']; I = cab['I'].reshape(-1, 3); Q = P[I].mean(1); x, y, z = np.abs(Q[:, 0]), Q[:, 1] - hy, Q[:, 2]
    a = (1 - paso(.008, .05, y + .25 * np.maximum(0, .03 - x) - .22 * x)) * paso(-.03, .03, z); im = Image.new('L', (1024, 1024), 0); d = ImageDraw.Draw(im)
    for t in np.argsort(a): g = [tuple(U[v]) for v in I[t]]; d.polygon(g, fill=int(255 * a[t]), outline=int(255 * a[t]))
    m = np.asarray(im.filter(ImageFilter.GaussianBlur(2))).astype(float)[..., None] / 255 * k; r = np.random.default_rng(5).random((1024, 1024, 1)); th[:] = th * (1 - m * (.6 + .8 * r)) + np.array(col, float) * m * (.6 + .8 * r)
def eddie(tb, th, zona, ropa, cab, hy):
    from mezcla import matiz
    from PIL import ImageDraw
    U = cab['U'] / 65535 * 1024; P = cab['P']; I = cab['I'].reshape(-1, 3); Q = P[I].mean(1); h_, s_ = matiz(th); z = zona(cab); md = np.median(th[z & (h_ > 8) & (h_ < 42) & (s_ > .2) & (th.mean(2) > 150)], 0); im = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(im)
    for t in range(len(I)):
        if Q[t, 1] - hy > .088: g = [tuple(U[v]) for v in I[t]]; d.polygon(g, fill=255, outline=255)  # de las cejas para arriba, piel limpia: ni flequillo ni raya del dueño del cráneo
    th[np.asarray(im) > 0] = md; barba(th, cab, hy); th[np.asarray(im) > 0] = (222, 168, 128)
    proyecta(th, cab, hy, G + '../arte/referencias/modelos/eddie.webp', (222, 168, 128), [(205, 335, 400, 445), (435, 335, 605, 445), (320, 560, 515, 625), (335, 180, 420, 375)], 403, 750, .000333)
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
# --- los recuerdos de la nana
def peina_leo3(P, hy, an=.86, ba=1.42):  # pelo de niño: recogido a los lados y hasta la nuca
    from moldea import paso
    P = P.copy(); y = P[:, 1] - hy; y0 = .13; k = 1 - paso(-.02, .07, P[:, 2]); d = np.minimum(y - y0, 0); P[:, 1] += d * (ba - 1) * k; P[:, 0] *= an + (1 - an) * paso(.1, .2, y) * .5; P[:, 2] = np.where(P[:, 2] < 0, P[:, 2] * .93, P[:, 2]); return P
peina_leo7 = peina_leo7ab = lambda P, hy: peina_leo3(P, hy, .89, 1.3)
def sitios(C):  # dónde está, en el cuerpo, cada punto de la textura: (x, y, z) y cuánto mira al frente
    U = C['U'] / 65535 * 1024; P = C['P']; I = C['I'].reshape(-1, 3); M = np.full((1024, 1024, 4), np.nan)
    for t in I:
        a = np.floor(U[t].min(0)).astype(int) - 1; b = np.ceil(U[t].max(0)).astype(int) + 2; a = a.clip(0, 1023); b = b.clip(1, 1024); gx, gy = np.meshgrid(np.arange(a[0], b[0]) + .5, np.arange(a[1], b[1]) + .5); A = np.column_stack([U[t][1] - U[t][0], U[t][2] - U[t][0]])
        if abs(np.linalg.det(A)) < 1e-6: continue
        q = np.linalg.inv(A) @ np.stack([gx.ravel() - U[t][0, 0], gy.ravel() - U[t][0, 1]]); l = np.stack([1 - q[0] - q[1], q[0], q[1]]); ok = (l > -.35).all(0)
        if not ok.any(): continue
        n = np.cross(P[t[1]] - P[t[0]], P[t[2]] - P[t[0]]); n = n[2] / (np.linalg.norm(n) + 1e-12); yy, xx = (gy.ravel()[ok] - .5).astype(int), (gx.ravel()[ok] - .5).astype(int); M[yy, xx, :3] = l.T[ok] @ P[t]; M[yy, xx, 3] = n
    return M
def tine(tb, w, col, med, lo=.35, hi=1.15): tb[w] = (np.array(col, float) * np.clip(tb.mean(2, keepdims=True) / med, lo, hi))[w]
def ada(tb, th, zona, ropa, cab, hy):  # jersey verde, falda de rayas mostaza y el delantal del hotel, como en la presentación
    claro(th, zona, cab); M = sitios(ropa); x, y, z, n = np.moveaxis(M, 2, 0); tela = mat(tb, 160, 200, .25); cin = y[mat(tb, 8, 30, .3) & (y > .8) & (y < 1.3)]; Yc = np.nanmedian(cin); print('cintura', Yc)
    fal = tela & (caja(555, 0, 960, 406) | caja(0, 400, 256, 812)); med = np.median(tb.mean(2)[tela]); an = np.arctan2(x, z); ray = np.cos(an * 26) > .35
    tor = tela & ~fal; tine(tb, tor, (48, 84, 70), med); tine(tb, fal & ray, (196, 146, 62), med); tine(tb, fal & ~ray, (150, 102, 42), med)
    an_ = .145 + np.clip(Yc - y, 0, 1) * .16; bajo = Yc - .56; d = (y < Yc + .03) & (y > bajo) & (np.abs(x) < an_) & (n > .12) & (z > 0); de = d & (fal | tela | mat(tb, 8, 50, .3)); l = tb.mean(2, keepdims=True); tb[de] = (np.array([236, 226, 204.]) * np.clip(.86 + (l / 118 - .8) * .5, .66, 1.03))[de]
    bor = de & ((np.abs(np.abs(x) - an_ + .012) < .0035) | (np.abs(y - bajo - .02) < .0035)); tb[bor] *= .78
    cint = mat(tb, 8, 30, .3) & (np.abs(y - Yc) < .05); tb[cint] = (np.array([232, 222, 200.]) * np.clip(tb.mean(2, keepdims=True) / 84, .5, 1.05))[cint]
    for a in (-.04, -.031, -.022, -.012, .013, .021, .032, .04): pinta3(th, cab, hy, (a, .046 + .007 * np.sin(a * 900)), 1.1, (196, 128, 92))
def brazos(tb, ropa, piel):  # los brazos al aire de quien prestó el peto
    w = caja(0, -1, 1024, 16) & mat(tb, 14, 27, .5, .8, 70, 130); tb[w] = piel
def leo3(tb, th, zona, ropa, cab, hy): claro(th, zona, cab); brazos(tb, ropa, (244, 198, 168)); w = mat(tb, 30, 58, .35); tine(tb, w, (176, 74, 54), np.median(tb.mean(2)[w]))
def leo7(tb, th, zona, ropa, cab, hy):
    claro(th, zona, cab); brazos(tb, ropa, (238, 186, 150)); w = mat(tb, 30, 58, .35); tine(tb, w, (70, 98, 138), np.median(tb.mean(2)[w])); M = sitios(ropa); y = M[..., 1]; c = zona(ropa) & mat(tb, -1, 361, -1, .16, 120); tb[c & (np.sin(y * 210) > .2)] *= np.array([.36, .44, .62])
def leo7ab(tb, th, zona, ropa, cab, hy): claro(th, zona, cab)
def leo19(tb, th, zona, ropa, cab, hy): claro(th, zona, cab); w = mat(tb, 8, 36, .28) & (caja(0, 375, 1024, 875) & ~caja(100, 780, 580, 890) & ~caja(380, 660, 560, 735) | (sitios(ropa)[..., 1] > 1.0)); tine(tb, w, (64, 78, 104), np.median(tb.mean(2)[w])); w = mat(tb, 338, 361, .3) | mat(tb, -1, 9, .45) & caja(350, 640, 800, 780); tine(tb, w, (206, 168, 96), np.median(tb.mean(2)[w]))
def pinta3(th, cab, hy, c, r, col):  # una mancha en la piel, dada en medidas de la cabeza
    from PIL import ImageDraw
    T = cab['I'].reshape(-1, 3); P = cab['P'] - [0, hy, 0]; U = cab['U'] / 65535 * 1024; w = np.where((P[:, 2] > .05))[0]; i = w[np.argsort(np.hypot(P[w, 0] - c[0], P[w, 1] - c[1]))[:5]]; d = np.hypot(P[i, 0] - c[0], P[i, 1] - c[1]) + 1e-4; u = (U[i] / d[:, None]).sum(0) / (1 / d).sum(); m = np.hypot(X - u[0], (Y - u[1])) < r; th[m] = th[m] * .45 + np.array(col) * .55
# --- rasgos: cejas, bigote y piel de la hoja de otro, con otros colores
def rasgos(id, de, pelo, piel):
    from mezcla import matiz, tono
    A = np.asarray(Image.open(G + de + '-cara.png').convert('RGBA')).astype(float).copy(); c = A[..., :3]; h, s = matiz(c); l = c.mean(2); n = A.shape[0]; y = np.arange(n)[:, None] % (n // 4) / (n / 4); fila = np.arange(n)[:, None] * 4 // n; al = A[..., 3] > 20
    if id[:4] in ('ada', 'leo3', 'leo7'): w = al & (fila > 1) & ((h < 9) | (h > 345)) & (s < .46) & (l > 120); c[w] = tono(c[w], piel, np.median(l[w])) if w.any() else c[w]
    if piel is not None: w = al & (h > 8) & (h < 42) & (s > .2) & (s < .72) & (l > 105); c[w] = tono(c[w], piel, np.median(l[w]))
    w = al & (fila < 2) & (y < .42) & (l < 150)
    if w.any(): c[w] = tono(c[w], pelo, np.median(l[w]))
    if id == 'sereno': A[:n // 2, :, 3] = 0; c[n // 2:] *= .9
    if id[:4] in ('leo3', 'leo7'):  # cejas de niño, más finas
        b = (fila < 2)[:, 0] & (y[:, 0] < .44); a = A[..., 3].copy(); k = 3 if id == 'leo3' else 2; m = a.copy()
        for d in range(1, k + 1): m = np.minimum(m, np.minimum(np.roll(a, d, 0), np.roll(a, -d, 0)))
        os_ = (fila < 2)[:, 0] & (y[:, 0] < .44); A[os_, :, 3] = m[os_]
    if id == 'leo19':
        q = n // 4
        for k in range(8): f, k = divmod(k, 4); A[f * q:f * q + q, k * q:k * q + round(q * .17), 3] = 0; A[f * q:f * q + q, k * q + round(q * .83):k * q + q, 3] = 0
    if id == 'eddie':  # las comisuras, arriba: una más que la otra
        q = n // 4; B = A.copy()
        for f in (2, 3):
            for k in range(4):
                import cv2
                C = A[f * q:f * q + q, k * q:k * q + q].astype(np.float32); u = (np.arange(q) - q / 2) / (q * .22); dy = q * .034 * np.clip(np.abs(u), 0, 1.3) ** 1.6 * np.where(u > 0, 1.25, .7); gx, gy = np.meshgrid(np.arange(q), np.arange(q)); B[f * q:f * q + q, k * q:k * q + q] = cv2.remap(C, gx.astype(np.float32), (gy + dy[None]).astype(np.float32), cv2.INTER_LINEAR)
        A = B
        for f in (0, 1):
            for k in range(4): A[f * q:f * q + q, k * q:k * q + round(q * .182), 3] = 0; A[f * q:f * q + q, k * q + round(q * .818):k * q + q, 3] = 0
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
    if id == 'ada':  # el moño: un cordón de pelo enrollado a la altura de la nuca, con su única horquilla
        y1, z1 = y0 + .125, cz - .082
        for k, (r, e, col) in enumerate(((.034, .025, (62, 37, 27)), (.014, .024, (72, 44, 31)))): a = np.linspace(0, 2 * np.pi, 19)[:-1]; pon(tubo([(np.cos(t) * r, y1 + np.sin(t) * r * .92, z1 - .01 * k - .004 * np.sin(t * 2 + k)) for t in a], [e * (1 + .12 * np.sin(t * 3 + k)) for t in a], 9, 1), col, 5)
        pon(tubo([(-.062, y1 + .03, z1 - .018), (0, y1 + .004, z1 - .04), (.064, y1 - .026, z1 - .016)], [.0026, .003, .0022], 6), (176, 58, 44), 5); pon(tubo([(-.066, y1 + .032, z1 - .01), (-.06, y1 + .029, z1 - .013)], [.006, .006], 8), (206, 150, 74), 5)
    if id == 'maud':
        z = .128
        for sx in (-1, 1): pon(tubo([(sx * .062, y0 + .01, cz + .07), (sx * .05, y0 - .05, .112), (0, y0 - .135, z)], .003, 5), (150, 104, 62))
        pon(tubo([(0, y0 - .135, z), (0, y0 - .15, z), (0, y0 - .165, z), (0, y0 - .19, z + .002)], [.008, .014, .009, .012], 10), (140, 78, 44)); pon(tubo([(-.027, y0 - .2, z + .002), (.027, y0 - .2, z + .002)], [.013, .013], 4), (150, 54, 40))
    return L
