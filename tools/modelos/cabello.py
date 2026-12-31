"""Pelo medido en la lámina: se separa del resto por color en las tres vistas y se levanta un volumen liso cuyas siluetas y bordes
(flequillo, patillas, nuca) son los dibujados. Las puntas que asoman de la silueta se añaden como mechones propios."""
from rostro import *
from skimage.measure import marching_cubes
from scipy.ndimage import binary_opening, binary_closing, binary_dilation, distance_transform_edt as edt, label, map_coordinates, gaussian_filter
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
disco = lambda r: np.hypot(*np.mgrid[-r:r + 1, -r:r + 1]) <= r + .3
class Vistas:
    """Máscaras de pelo por vista en un marco común: columnas −R..R alrededor del eje, filas 0..H de la lámina. En la espalda x va invertida."""
    R = 170
    def __init__(s, L, y1, colores, otros=(), fuera=(), bordes=None, tinta=78, lejos=9, dentro=(), limpia=(), claro=0, linea=(), rojo=999):
        s.L = L; H = s.H = int(y1); s.y1 = y1; hc = np.array([hx(c) for c in colores]); oc = np.array([hx(c) for c in ('#ffcc99', '#e9a877', '#d98e60', '#ffffff', '#f3b88a', '#c97a50') + tuple(otros)]); s.m = {}; s.tex = {}; s.sil = {}; s.rgb = {}
        for v, o in (('f', L.x0), ('s', L.sx), ('b', L.b0)):
            o = int(round(o)); a, b = L.xs['fsb'.index(v)]; x0, x1 = max(a, o - s.R), min(b, o + s.R + 1); A = np.full((H, 2 * s.R + 1, 3), 205.); M = np.zeros(A.shape[:2], bool); sl = slice(x0 - o + s.R, x1 - o + s.R); A[:, sl] = L.a[:H, x0:x1]; M[:, sl] = L.m[:H, x0:x1]
            bg = L.a[2, 2].astype(float); M &= ~((np.abs(A - bg).max(2) < 13) & (np.sqrt(((hc - bg) ** 2).sum(1)).min() > 40)); dh = np.sqrt(((A[:, :, None] - hc) ** 2).sum(-1)).min(-1); do = np.sqrt(((A[:, :, None] - oc) ** 2).sum(-1)).min(-1); lum = A @ [.3, .59, .11]; dark = (lum < tinta) & (dh > 26); si = M & ~dark & (dh < do * .9); no = (M & ~dark & ~si)
            for w, xa, ya, xb, yb in fuera:
                if w == v: si[ya:yb, xa + s.R:xb + s.R] = False; no[ya:yb, xa + s.R:xb + s.R] = M[ya:yb, xa + s.R:xb + s.R]; dark[ya:yb, xa + s.R:xb + s.R] = False
            for w, xa, ya, xb, yb, *todo in dentro:  # sombras negras (o todo lo dibujado) que sí son pelo
                if w == v: q = np.zeros_like(si); q[ya:yb, xa + s.R:xb + s.R] = True; q &= M & ((dh < do * 1.15) | (lum < 75) | bool(todo)); si |= q; no &= ~q
            si = binary_opening(si, disco(1)); no = binary_opening(no, disco(1)); d1, d2 = edt(~si), edt(~no); h = M & (d1 < d2) & (d1 < lejos); lb, n = label(binary_opening(h, disco(1)))
            if n: c = np.bincount(lb.ravel())[1:]; keep = [i + 1 for i in range(n) if c[i] > max(60, c.max() * .012)]; h &= binary_dilation(np.isin(lb, keep), iterations=2)
            s.tex[v] = h & ((dh < do) & (lum > 58) | (lum < 58)) & (lum > claro)
            for w, xa, ya, xb, yb in limpia:
                if w == v: s.tex[v][ya:yb, xa + s.R:xb + s.R] = False
            hu, n = label(~h & M)
            if n: c = np.bincount(hu.ravel()); c[0] = 9999; h |= (c < 160)[hu]
            for w, *q in linea:  # nacimiento del pelo dibujado a mano: v de la vista, polígonos (px desde el eje, fila); 'e' vale para los dos lados de la cara
                for m_ in ((1, -1) if w == 'e' else (1,)):
                    if v != ('f' if w == 'e' else w): continue
                    from skimage.draw import polygon
                    yy, xx = polygon([p[1] for p in q], [m_ * p[0] + s.R for p in q], h.shape); z = np.zeros_like(h); z[yy, xx] = True; z &= M; h |= z; s.tex[v] &= ~z | (dh < do * .7); s.tex[v] |= z & (dh < do * .6) & (lum < 215) & (lum > claro)
            s.tex[v] &= (A[..., 0] - A[..., 2] < rojo) & ~binary_dilation(M & ~h, iterations=2)  # el borde con la piel viene teñido: no sirve de color de pelo
            s.m[v] = h; s.sil[v] = M; s.rgb[v] = A
    def parte(s, f=None, s_=None, b=None, espejo=None, fondo=None, suave=0, todo=False):
        """Copia con las máscaras recortadas a un polígono [(x o z, fila)…] por vista; None deja esa vista sin datos."""
        from skimage.draw import polygon
        import copy; o = copy.copy(s); o.m = {}
        for v, q in (('f', f), ('s', s_), ('b', b)):
            m = np.zeros_like(s.m[v])
            if q is True: m = s.m[v].copy()
            elif q is not None:
                q = [(q[0], q[1]), (q[2], q[1]), (q[2], q[3]), (q[0], q[3])] if not hasattr(q[0], '__len__') else q; yy, xx = polygon([p[1] for p in q], [(-p[0] if v == 'b' else p[0]) + s.R for p in q], m.shape); m[yy, xx] = (s.sil if todo else s.m)[v][yy, xx]
            o.m[v] = m
        if espejo is not None and espejo < 0:  # manda la mitad izquierda de la imagen frontal (y su lado en la espalda)
            for v in 'fb': q = o.m[v]; a, b = (q[:, :s.R], q[:, s.R + 1:]) if v == 'f' else (q[:, s.R + 1:], q[:, :s.R]); b[:] = a[:, ::-1]
        elif espejo is not None: q = o.m['f']; q[espejo:, :s.R] = q[espejo:, :s.R:-1]  # la mitad derecha del dibujo manda por debajo de esa fila
        if fondo is not None: r = o.m['f'].any(1) if o.m['f'].any() else o.m['b'].any(1); rr = np.nonzero(r)[0]; yc, hh = (rr[0] + rr[-1]) / 2, (rr[-1] - rr[0]) / 2 + 3; zc = sum(fondo) / 2 + s.R; hz = (fondo[1] - fondo[0]) / 2
        if fondo is not None:
            for y in rr: w = hz * np.sqrt(max(.2, 1 - ((y - yc) / hh) ** 2)); o.m['s'][y, int(round(zc - w)):int(round(zc + w))] = True
            o.sin = ('s',)  # pieza que sólo se ve de frente: fondo dado en z
        if todo: o.tex = {v: o.m[v].copy() for v in 'fsb'}
        if suave:  # telas: contorno alisado
            for v in 'fsb': o.m[v] = gaussian_filter(binary_closing(np.pad(o.m[v], 9), disco(4))[9:-9, 9:-9].astype(float), suave) > .5
        return o
    def hoja(s): return np.concatenate([np.where(s.m[v][..., None], s.rgb[v] * .35 + np.array([40, 90, 230]) * .65, s.rgb[v]) for v in 'fsb'], 1).astype('uint8')

def vistas_por_cara(p, lado=.8, junta=.4):
    """Qué dibujo (0 frente, 1 perfil, 2 espalda) viste cada cara: el que la mira más de frente, pactado con sus vecinas para que no haya mezclas a rayas."""
    n = len(p.F); c = p.V[np.array([list(f)[:3] for f in p.F])]; q = np.cross(c[:, 1] - c[:, 0], c[:, 2] - c[:, 0]); q /= np.linalg.norm(q, axis=1)[:, None] + 1e-12; D = np.stack([np.clip(q[:, 2], 0, 1), np.abs(q[:, 0]) * lado, np.clip(-q[:, 2], 0, 1)], 1); D[:, 1] = np.where(D.max(1) < .2, 0, D[:, 1]); ar = {}
    for i, f in enumerate(p.F):
        for a, b in zip(f, (*f[1:], f[0])): ar.setdefault((min(a, b), max(a, b)), []).append(i)
    e = np.array([(g[0], g[1]) for g in ar.values() if len(g) == 2]); e = np.concatenate([e, e[:, ::-1]]); P = D.copy()
    for _ in range(10): a = P.copy(); np.add.at(a, e[:, 0], P[e[:, 1]]); P = a / 4
    v = (P + .5 * D).argmax(1)
    for _ in range(30): a = np.zeros((n, 3)); np.add.at(a, (e[:, 0], v[e[:, 1]]), 1.); v = (D + P * .5 + junta * a).argmax(1)
    return v
def sd2(m): return gaussian_filter(np.where(m, .5 - edt(m), edt(~m) - .5), .7)
class Volumen:
    """Campo en píxeles de lámina sobre una rejilla (u: x, v: fila, w: z). V: Vistas; R: Rostro."""
    def __init__(s, V, R, h=1.5, grosor=5.3, abre=13, giros=(), pega=7., liso=6., eje=-8., ancho=(4., 60.), mete=1.8, hueco=None, e=2.25, zf=None, tufos=True, extra=None, arriba=None, gorro=None, corta=False, prof=None):
        L = V.L; Rn = V.R; s.L = L; s.V = V; s.h = h; mk = V.m; rows = np.nonzero((mk['f'] | mk['s'] | mk['b']).any(1))[0]; v0, v1 = rows[0] - 5, min(rows[-1] + 5, V.H - 1); s.hay = {v: mk[v].any() for v in 'fsb'}; cs = np.nonzero(mk['s'].any(0))[0] - Rn; cu = np.nonzero((mk['f'] | mk['b'][:, ::-1]).any(0))[0] - Rn; s.U = np.arange(cu[0] - 6, cu[-1] + 7, h); s.Y = np.arange(v0, v1, h); s.Z = np.arange(cs[0] - 6, max(cs[-1], 62 if grosor else cs[-1]) + 7, h); nu, nv, nw = len(s.U), len(s.Y), len(s.Z)
        # piel: ocupación por cortes horizontales, distancia y mapas de profundidad por vista
        from skimage.draw import polygon
        loops = np.stack([R.R[:, :, 0] / L.k, R.R[:, :, 2] / L.k], 2); lv = np.array([L.py(r[0, 1]) for r in R.R]); occ = np.zeros((nu, nv, nw), bool); s.ytop = lv[0]
        for j, y in enumerate(s.Y):
            if lv[0] <= y <= lv[-1]: i = np.searchsorted(lv, y); i = max(1, i); t = (y - lv[i - 1]) / (lv[i] - lv[i - 1]); q = loops[i - 1] * (1 - t) + loops[i] * t; a, b = polygon((q[:, 0] - s.U[0]) / h, (q[:, 1] - s.Z[0]) / h, (nu, nw)); occ[a, j, b] = True
        s.occ = occ; SK = s.SK = gaussian_filter((np.where(occ, .5 - edt(occ), edt(~occ) - .5)) * h, .6)
        def llena(D, ok): return D[tuple(edt(~ok, return_indices=True)[1])] if ok.any() else D
        an = occ.any(2); Df = llena(np.where(an, s.Z[nw - 1 - occ[:, :, ::-1].argmax(2)], 0), an); Db = llena(np.where(an, -s.Z[occ.argmax(2)], 0), an); an = occ.any(0); Ds = llena(np.where(an, np.abs(s.U[nu - 1 - occ[::-1].argmax(0)]), 0), an)
        s.D = dict(f=Df, b=Db, s=Ds)
        for v, q in (prof or {}).items(): s.D[v] = np.full_like(s.D[v], q)
        # masa: anchos por fila de las siluetas de pelo sin las puntas
        op = {v: binary_opening(binary_closing(np.pad(m, 12), disco(4))[12:-12, 12:-12], disco(abre)) for v, m in mk.items()}; op['z'] = binary_opening(mk['s'], disco(5))
        def ext(m, y):
            r = np.nonzero(m[int(y)])[0]; return (r[0] - Rn, r[-1] - Rn + 1) if len(r) else None
        YY = np.arange(v0, v1); fr = [ext(op['f'], y) for y in YY]; bk = [ext(op['b'], y) for y in YY]; si = [ext(op['s'], y) for y in YY]; sf = [ext(op['z'], y) for y in YY]
        def serie(L_, i):
            ok = [j for j, q in enumerate(L_) if q]; return np.interp(np.arange(len(L_)), ok, [L_[j][i] for j in ok])
        xs_ = [q for q in ((serie(fr, 0), serie(fr, 1)) if any(fr) else None, (-serie(bk, 1), -serie(bk, 0)) if any(bk) else None) if q]; xl = np.min([q[0] for q in xs_], 0); xr = np.max([q[1] for q in xs_], 0)
        if eje is None: eje = (np.median(serie(si, 0)) + np.median(serie(si, 1))) / 2
        fila = isinstance(eje, str); zb, zf_ = serie(si, 0), serie(sf if not fila else si, 1); ex = gf((zb + zf_) / 2, liso, mode='nearest'); ejf = ex if fila else np.full(len(YY), float(eje)); eje = float(np.median(ex)) if fila else eje; g = lambda q, k=liso: gf(q, k, mode='nearest'); zf_ = g(np.maximum(zf_, ejf + 6), 2.); xl, xr, zb = map(g, (xl, xr, zb)); top = [min(j for j, q in enumerate(l) if q) for l in (fr, bk, sf) if any(l)]; t0 = min(top); t1 = max(max(j for j, q in enumerate(l) if q) for l in (fr, bk, sf) if any(l)); s.filas = (YY, xl, xr, zb, zf_)
        I = lambda q: np.interp(s.Y, YY, q)[None, :, None]; U, Yy, W = s.U[:, None, None], s.Y[None, :, None], s.Z[None, None, :]; cx, rx, cz = (I(xl) + I(xr)) / 2, (I(xr) - I(xl)) / 2, I(ejf); a, b = U - cx, W - cz; rz = np.where(b > 0, I(zf_) - cz, cz - I(zb)); q = ((np.abs(a) / rx) ** e + (np.abs(b) / rz) ** e) ** (1 / e); r = np.hypot(a, b); M = np.where(q > .15, r * (1 - 1 / np.maximum(q, 1e-6)), -np.minimum(rx, rz) * .9); M = np.maximum(M, YY[t0] - Yy); M = M if grosor and not corta else np.maximum(M, Yy - YY[t1]); M = gaussian_filter(M, 1.2)
        sm = lambda a, b, k: np.minimum(a, b) - (np.maximum(k - np.abs(a - b), 0) / k) ** 2 * k / 4
        s.eje = eje; mapa = lambda m2, ax: map_coordinates(sd2(m2), np.meshgrid(s.Y, ax + Rn, indexing='ij'), order=1, mode='nearest'); M = M if not grosor else sm(M, np.maximum(SK - grosor, np.minimum(mapa(mk['s'], s.Z)[None] - 1.5, Yy - R.eye)), 6.)
        if extra is not None: M = extra(s, M)
        # lo que cada vista enseña como piel, ropa o fondo se vacía por delante de la piel
        s.S2 = {}; 
        def corte(F, vs='fsb', fondo=True):
            for v in vs:
                if not s.hay[v]: continue
                q = mapa(mk[v], s.Z if v == 's' else s.U if v == 'f' else -s.U); fon = mapa(~V.sil[v], s.Z if v == 's' else s.U if v == 'f' else -s.U) < 0
                if not fondo: q = np.where(fon, -99, q); fon = fon & False
                if v == 's': D = np.where(fon, -99, s.D['s'] - 1.5); F = np.maximum(F, np.minimum(q[None], np.abs(U) - D[None]))
                else: D = np.where(fon.T, -99, s.D[v] - 1.5); F = np.maximum(F, np.minimum(q.T[:, :, None], (W if v == 'f' else -W) - D[:, :, None]))
            return F
        s.corte = corte; F = corte(M); s.masa = F; s.tufos = []; s.vistos = []
        # puntas que asoman de la silueta
        if tufos:
            T = np.full_like(F, 9.); Td = np.full_like(F, 9.)
            for v in 'fsb':
                if not s.hay[v]: continue
                m = mk[v]; ax = s.Z if v == 's' else s.U if v == 'f' else -s.U; G = np.where(W > eje, 9., F) if v == 'b' else F; mn = F.min(0) if v == 's' else F.min(2).T; am = np.abs(s.U[F.argmin(0)]) if v == 's' else s.Z[G.argmin(2)].T; P = mapa_inv(mn, s.Y, ax + Rn, m.shape); AM = mapa_inv(am, s.Y, ax + Rn, m.shape, 0.); res = m & ~(P < .6); res = binary_opening(res, np.ones((2, 2))); lb, n = label(res, np.ones((3, 3)))
                for i in range(1, n + 1):
                    c = lb == i
                    if c.sum() < 14 or (v == 'b' and s.visto(c[:, ::-1])): continue
                    Q = m & (np.maximum(edt(~c), 0) < 11); base = Q & (P < 0); ce = np.argwhere(c).mean(0); sd = sd2(Q); Rr = max(3., -sd[c | base].min()); w0 = np.median(AM[base]) if base.any() else -8.; w0 = (0. if grosor else float(np.median((xl + xr) / 2))) if v == 's' else w0; s.tufos.append((v, c.sum(), Rr, w0, ce - [0, Rn]))
                    if v == 'f': s.vistos.append(c)
                    box = np.argwhere(Q); y0, x0 = box.min(0) - 6; y1, x1 = box.max(0) + 6; cw = eje
                    def pon(phi, dest, lim):
                        c_, s_ = np.cos(np.radians(phi)), np.sin(np.radians(phi)); up = U * c_ - (W - cw) * s_; wp = U * s_ + (W - cw) * c_ + cw; a_, d_ = (wp, up) if v == 's' else ((up if v == 'f' else -up), wp - w0); jj = (s.Y > y0) & (s.Y < y1); a_ = np.broadcast_to(a_, F.shape)[:, jj]; d_ = np.broadcast_to(d_, F.shape)[:, jj]; yy = np.broadcast_to(Yy, F.shape)[:, jj]; ok = (a_ + Rn > x0) & (a_ + Rn < x1) & (np.abs(d_) < 9 * Rr); f = np.full(a_.shape, 9.); f[ok] = map_coordinates(sd, [yy[ok], a_[ok] + Rn], order=1, mode='nearest') + d_[ok] ** 2 / (ancho[v == 's'] * Rr) + lim; f = np.maximum(f, (mapa(mk['f'], s.U)[jj].T[:, :, None] if v == 's' and ce[1] - Rn > 15 else -99)); dest[:, jj] = np.minimum(dest[:, jj], f)
                    pon(0, T, 0)
                    for g_ in giros: pon(g_, Td, 1.2)
            F = sm(sm(F, corte(Td), pega) if giros else F, corte(T, 's', fondo=False), pega)
        for g in gorro or (): F = bajo_gorro(s, F, g)
        s.F = F + mete if hueco is None else np.maximum(F + mete, hueco - s.SK)
    def visto(s, c): return any((c & d).sum() > .25 * c.sum() for d in s.vistos)
    def pieza(s, caras=9000, nombre='pelo', hueso='head'):
        F = np.maximum(s.F, -(s.SK + 2.5)); F = F.copy(); F[0] = F[-1] = 5; F[:, 0] = F[:, -1] = 5; F[:, :, 0] = F[:, :, -1] = 5; v, t, _, _ = marching_cubes(F + 1e-4, 0, spacing=(s.h,) * 3, allow_degenerate=False); k = s.L.k; o = np.array([s.U[0], s.Y[0], s.Z[0]]); q = v + o; lb = islas(t, len(v)); c = np.bincount(lb[t[:, 0]]); t = t[c[lb[t[:, 0]]] > max(40, len(t) * .012)]; P = np.stack([q[:, 0] * k, [s.L.y(y) for y in q[:, 1]], q[:, 2] * k], 1); p = Pieza(P, t, nombre); e = P[t]; vol = (np.cross(e[:, 1] - e[:, 0], e[:, 2] - e[:, 0]) * e[:, 0]).sum(); p.F = p.F if vol > 0 else [f[::-1] for f in p.F]
        p.smooth(3, .5, pin=False); n0 = len(p.F); p = decimar2(p, min(1, caras / n0)); idx = lambda V: [(V[:, 0] / k - o[0]) / s.h, ((s.L.sole - V[:, 1] / k) - o[1]) / s.h, (V[:, 2] / k - o[2]) / s.h]; Fs = gaussian_filter(s.F, 1.6); G = np.stack([map_coordinates(g, idx(p.V), order=1, mode='nearest') for g in np.gradient(Fs)], 1) * [1, -1, 1]; ng = G / (np.linalg.norm(G, axis=1)[:, None] + 1e-9); nn = p.normals(); nn = nn * .5 + ng * .5; p.nm = nn / (np.linalg.norm(nn, axis=1)[:, None] + 1e-9)
        sk = map_coordinates(s.SK, idx(p.V), order=1, mode='nearest'); p.F = [f for f in p.F if sk[list(f)].max() > -.8]; p.W = np.zeros((len(p.V), len(BONES))); p.W[:, B[hueso]] = 1; ok = np.zeros(s.L.m.shape, bool)
        for v, o_ in (('f', s.L.x0), ('s', s.L.sx), ('b', s.L.b0)): a = int(round(o_)) - s.V.R; fo = erode(s.V.sil[v], 4); fo[:, :6] = fo[:, -6:] = False; m = fo & s.V.tex[v] & (s.V.m[v] if v not in getattr(s.V, 'sin', ()) else True); x0, x1 = max(0, -a), min(m.shape[1], s.L.m.shape[1] - a); ok[:s.V.H, a + x0:a + x1] |= m[:, x0:x1]
        tin = ok & ~binary_dilation(s.L.a.max(2) < 46, iterations=1); T = getattr(s.L, 'otra', s.L.a); r_ = spread(T, tin if tin.sum() > 60 else ok, 9999); p.clean = np.where(ok[..., None], T, r_); p.nitidez = 10; p.vista = vistas_por_cara(p); print(nombre, 'caras', n0, '->', len(p.F), 'puntas', len(s.tufos)); return p
def bajo_gorro(s, F, g, hol=3.):
    """Quita todo el pelo que quede por encima del ala del gorro, salvo lo que está bien metido dentro de él."""
    ins = g.F < 0; alg = ins.any(1); low = np.where(alg, g.Y[ins.shape[1] - 1 - ins[:, ::-1].argmax(1)], 0.); i = edt(~alg, return_indices=True)[1]; low = gaussian_filter(low[tuple(i)], 1.5); UU, WW = np.meshgrid(s.U, s.Z, indexing='ij'); L_ = map_coordinates(low, [(UU - g.U[0]) / g.h, (WW - g.Z[0]) / g.h], order=1, mode='nearest')
    Q = np.stack(np.meshgrid((s.U - g.U[0]) / g.h, (s.Y - g.Y[0]) / g.h, (s.Z - g.Z[0]) / g.h, indexing='ij')); H = map_coordinates(g.F, Q, order=1, mode='constant', cval=20.); F = F if getattr(g, 'ladeado', 0) else np.maximum(F, np.minimum(L_[:, None, :] - s.Y[None, :, None] - 5, H + hol)); Rn = s.V.R; U, W = s.U[:, None, None], s.Z[None, None, :]; ins = H < 0; nu, nv, nw = ins.shape
    for v in 'fsb':  # donde la lámina enseña gorro, el pelo no puede estar por delante de él
        ax = s.Z if v == 's' else s.U if v == 'f' else -s.U; q = map_coordinates(sd2(g.V.m[v]), np.meshgrid(s.Y.clip(0, g.V.H - 1), ax + Rn, indexing='ij'), order=1, mode='nearest'); q[s.Y > g.V.H - 2] = 9; tr = lambda d, a: np.where(a, d, np.nan)
        if v == 's': a = ins.any(0); up = tr(s.U[nu - 1 - ins[::-1].argmax(0)], a)[None]; dn = tr(s.U[ins.argmax(0)], a)[None]; D = {0: np.maximum(U - up, dn - U), 1: U - up, -1: dn - U}[getattr(g, 'lado', 0)]; C = np.minimum(-q[None], D + 1.5)
        else: a = ins.any(2); D = (W - tr(s.Z[nw - 1 - ins[:, :, ::-1].argmax(2)], a)[:, :, None]) if v == 'f' else (tr(s.Z[ins.argmax(2)], a)[:, :, None] - W); C = np.minimum(-q.T[:, :, None], D + 1.5)
        F = np.maximum(F, np.nan_to_num(C, nan=-99.))
    return F
def islas(t, n):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    i = np.concatenate([t[:, 0], t[:, 1]]); j = np.concatenate([t[:, 1], t[:, 2]]); return connected_components(coo_matrix((np.ones(len(i)), (i, j)), (n, n)), directed=False)[1]
def mapa_inv(q, Y, X, shape, fuera=9.):  # de la rejilla del volumen a la máscara de la lámina
    yy, xx = np.mgrid[:shape[0], :shape[1]]; sgn = 1 if X[1] > X[0] else -1; return map_coordinates(q, [(yy - Y[0]) / (Y[1] - Y[0]), (xx - X[0]) / (X[1] - X[0])], order=1, mode='constant', cval=fuera)
def decimar2(p, r):
    m = bpy.data.meshes.new('m'); m.from_pydata([tuple(v * 20) for v in p.V], [], p.F); o = bpy.data.objects.new('m', m); bpy.context.scene.collection.objects.link(o); q = o.modifiers.new('d', 'DECIMATE'); q.ratio = r; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); t = e.to_mesh(); p.V = np.array([v.co[:] for v in t.vertices]) / 20; p.F = [tuple(f.vertices) for f in t.polygons]; e.to_mesh_clear(); bpy.data.objects.remove(o); return p
