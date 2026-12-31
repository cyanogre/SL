"""Público del Medianoche: gente que sólo sale en el concierto. Reutiliza las medidas de un vecino y cambia todo lo que se ve.

ChatGPT repinta la lámina del vecino como otra persona, con la misma silueta; aquí se encaja figura a figura y se ejecuta la receta del
vecino tal cual (cuerpo, ropa y pelo salen iguales, sin huecos); al hornear, la textura se lee de la lámina nueva.
python publico.py <carpeta de láminas> ids…"""
import sys, os, re, inspect
import numpy as np
from PIL import Image
DE = dict(mateo='dorian', noemi='iris', aldo='lasalle', celia='clara', tom='leo', pilar='nell', hugo='gus')
np.set_printoptions(threshold=10 ** 9)
S = os.environ.get('LAMINAS', '/tmp/claude-0/s/013373170184/scratchpad/m/')
def masc(a): return np.abs(a.astype(int) - np.median(a[:6].reshape(-1, 3), 0)).sum(2) > 46
def figuras(m):  # las tres figuras, por columnas vacías
    c = m.sum(0) > 3; o = []; i = 0
    while i < len(c):
        if c[i]:
            j = i
            while j < len(c) and c[j:j + 14].any(): j += 1
            if j - i > 60: o.append((i, j))
            i = j
        else: i += 1
    return o
def encaja(a, b):  # lleva cada figura de b a la caja de su pareja en a
    ma, mb = masc(a), masc(b); A, B = figuras(ma), figuras(mb); assert len(A) == len(B) == 3, (A, B); o = a.copy(); o[:] = np.median(a[:6].reshape(-1, 3), 0)
    for (x0, x1), (u0, u1) in zip(A, B):
        ya, yb = np.nonzero(ma[:, x0:x1].sum(1) > 1)[0], np.nonzero(mb[:, u0:u1].sum(1) > 1)[0]
        t = Image.fromarray(b).resize((x1 - x0, ya[-1] - ya[0] + 1), Image.LANCZOS, box=(u0, yb[0], u1, yb[-1] + 1)); o[ya[0]:ya[-1] + 1, x0:x1] = np.asarray(t)
    mo = masc(o); print('coinciden', round((mo & ma).sum() / (mo | ma).sum(), 3)); return o
def hx(c): return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
def colores(txt, a, b, alto=None):  # alto: sólo de la cabeza
    a, b = a[:alto], b[:alto]
    M = {}; fa, fb = a.reshape(-1, 3).astype(int), b.reshape(-1, 3).astype(int); v = masc(a).ravel(); fa, fb = fa[v], fb[v]
    for c in sorted(set(re.findall(r'#[0-9a-f]{6}', txt))):
        d = np.abs(fa - hx(c)).sum(1); q = d < max(16, np.partition(d, 60)[60] + 2)
        if q.sum() > 50 and np.partition(d, 60)[60] < 60: m = np.median(fb[q], 0).astype(int); M[c] = '#%02x%02x%02x' % tuple(m)
    return M
def cara(base, a, b, M, pelo, piel):  # cejas, iris y párpados con los colores nuevos
    f = np.asarray(Image.open(S + base + '/face.png').convert('RGB')).astype(float); g = (f[..., 1] > 200) & (f[..., 0] < 90) & (f[..., 2] < 90); H = f.shape[0]; o = f.copy(); lu = f.mean(2)
    r, G, B_ = f[..., 0], f[..., 1], f[..., 2]; sk = ~g & (r > G + 12) & (G > B_ + 6) & (r > 120) & (r - B_ < 130); k = hx(M[piel]) / hx(piel); o[sk] = (f * np.clip(k, .3, 1.4))[sk]
    ce = np.zeros_like(g); import scipy.ndimage as nd; lab, n = nd.label(~g[:H // 2]); 
    for i, s in enumerate(nd.find_objects(lab)):  # en cada casilla, las manchas de arriba son las cejas
        cy = (s[0].start + s[0].stop) / 2; fila = (H // 4) * (int(cy) // (H // 4)); w = s[1].stop - s[1].start; otras = [t for t in nd.find_objects(lab) if abs((t[1].start + t[1].stop) / 2 - (s[1].start + s[1].stop) / 2) < H / 12 and (t[0].start + t[0].stop) / 2 // (H // 4) == cy // (H // 4) and t is not s and (t[0].start + t[0].stop) / 2 > cy + 12]
        if otras and w > H / 40: ce[:H // 2][lab == i + 1] = True
    p = hx(M.get(pelo, pelo)); m = lu[ce].mean() if ce.any() else 1; o[ce] = np.clip(p * .8 * (lu[ce] / m)[:, None], 0, 255); return Image.fromarray(o.clip(0, 255).astype('uint8'))
if __name__ == '__main__':
    import noir; from vestir import Persona; from scipy.ndimage import distance_transform_edt as edt; lam = sys.argv[1]; ini, fin = Persona.__init__, Persona.terminar
    for id in sys.argv[2:]:
        base = DE[id]; os.makedirs(S + id, exist_ok=True); im = Image.open(S + base + '/turn.png').convert('RGB'); im.save(S + id + '/turn.png'); a = np.asarray(im); b = encaja(a, np.asarray(Image.open(f'{lam}/{id}/{id}.png').convert('RGB'))); m = masc(b); q = edt(~m, return_distances=False, return_indices=True); T = np.where(m[..., None], b, b[q[0], q[1]]).astype(int)
        src = inspect.getsource(getattr(noir, base)); P = noir.PELO[base]; piel = P['otros'][0]; M = {**colores(src + repr(P) + repr(noir.CARAS[base]), a, b), **colores(repr(P['colores']) + piel, a, b, 150)}; cara(base, a, b, M, P['colores'][0], piel).save(S + id + '/face.png'); pasa = lambda c: M.get(c, c)
        def init(s, _, *r, **k): ini(s, id, *r, **k); s.L.otra = T
        def term(s):
            from salida import limpia
            f = hx(M[piel]) / hx(piel); pi, so = s.col['piel'], s.col['sombra']; nu = lambda c: '#%02x%02x%02x' % tuple((hx(c) * f).clip(0, 255).astype(int)); M[pi], M[so] = nu(pi), nu(so)
            for p in s.ps:
                if not hasattr(p, 'clean'): p.clean = limpia(s.L, getattr(p, 'quita', ()))
                if hasattr(p, 'canto'): p.canto.color = pasa(p.canto.color)
            for p in s.planas:
                if isinstance(getattr(p, 'color', None), str): p.color = pasa(p.color)
            s.col = {k: pasa(c) if isinstance(c, str) else c for k, c in s.col.items()}; s.L.a = T; s.L.piel = hx(s.col['piel']); fin(s)
        Persona.__init__, Persona.terminar = init, term; getattr(noir, base)()
