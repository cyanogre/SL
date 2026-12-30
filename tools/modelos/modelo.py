"""Herramientas de modelado: ajuste del cuerpo a la lámina, prendas, zapatos, horneado de texturas."""
import bpy, bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image
from base import *

def runs(v, gap, mn):
    o, s, z, e = [], None, 0, 0
    for i, x in enumerate(list(v) + [0] * (gap + 1)):
        if x: s = i if s is None else s; z = 0; e = i
        elif s is not None:
            z += 1
            if z > gap:
                if e - s >= mn: o.append((s, e + 1))
                s = None
    return o
def background(a, tol=16):  # fondo gris conectado con el borde + huecos cerrados
    d = np.abs(a - np.median(a[:8].reshape(-1, 3), 0)).max(2); soft = d <= tol; bg = np.zeros_like(soft); bg[0] = bg[-1] = True; bg[:, 0] = bg[:, -1] = True; bg &= soft
    while True:
        n = bg.copy()
        for _ in range(60): g = n.copy(); g[1:] |= n[:-1]; g[:-1] |= n[1:]; g[:, 1:] |= n[:, :-1]; g[:, :-1] |= n[:, 1:]; n = g & soft
        if n.sum() == bg.sum(): return bg
        bg = n
def spread(rgb, ok, n):  # extiende el color válido hacia fuera: cada hueco toma el del píxel bueno más próximo
    from scipy.ndimage import distance_transform_edt as edt
    if not ok.any(): return rgb.astype(float)
    d, (y, x) = edt(~ok, return_indices=True); o = rgb.astype(float)[y, x]; o[d > n] = rgb[d > n]; return o
def erode(m, n):
    for _ in range(n): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    return m
ALTO = 1.66
class Lamina:
    """Vista técnica (frente, perfil, espalda). Unidades: figura de 1.66 de alto, eje x del personaje, y arriba, z al frente."""
    def __init__(s, path, sx, cx=None, bx=None, line=4):
        s.a = np.asarray(Image.open(path).convert('RGB')).astype(int); s.m = ~background(s.a); r = runs(s.m.sum(1) > 1, 6, 200)[0]; s.top, s.sole = r; s.k = ALTO / (r[1] - r[0]); xs = runs(s.m.sum(0) > 0, 6, 60); assert len(xs) == 3, xs; s.xs = xs
        s.x0 = cx or (xs[0][0] + xs[0][1]) / 2; s.b0 = bx or (xs[2][0] + xs[2][1]) / 2; s.sx = sx; s.line = line; s.clean = spread(s.a, erode(s.m, line), 26)
    def y(s, py): return (s.sole - py) * s.k
    def py(s, y): return s.sole - y / s.k
    def pt(s, px, py): return np.array([(px - s.x0) * s.k, s.y(py)])
    def row(s, view, y, lo=None, hi=None, mid=None):  # tramos de silueta a la altura y (en unidades), recortados a [lo, hi]
        r = s.m[int(np.clip(round(s.py(y)), 0, len(s.m) - 1))]; o = {'f': s.x0, 's': s.sx, 'b': s.b0}[view]; a, b = s.xs['fsb'.index(view)]; lo = a if lo is None else max(a, int(o + lo / s.k)); hi = b if hi is None else min(b, int(o + hi / s.k)); i = np.nonzero(r[lo:hi])[0]
        if not len(i): return None
        if mid is not None:
            c = int(o + mid / s.k) - lo
            if 0 <= c < hi - lo and r[lo + c]:
                l = c; h = c
                while l > 0 and r[lo + l - 1]: l -= 1
                while h < hi - lo - 1 and r[lo + h + 1]: h += 1
                i = np.array([l, h])
        e = 3.2; return (i[0] + lo + e - o) * s.k, (i[-1] + 1 + lo - e - o) * s.k
    def ray(s, p, d, L=.25):  # distancia desde p (frente) en la dirección d hasta salir de la silueta
        t = np.arange(0, L, s.k / 2); X = np.round(s.x0 + (p[0] + d[0] * t) / s.k).astype(int); Y = np.round(s.sole - (p[1] + d[1] * t) / s.k).astype(int); ok = s.m[Y.clip(0, len(s.m) - 1), X.clip(0, s.m.shape[1] - 1)]; j = np.nonzero(~ok)[0]
        return max(0, (t[j[0]] if len(j) else L) - 3.2 * s.k)
    def sample(s, P, view):
        o = {'f': s.x0, 's': s.sx, 'b': s.b0}[view]; u = {'f': P[:, 0], 's': P[:, 2], 'b': -P[:, 0]}[view]; X = o + u / s.k; Y = s.sole - P[:, 1] / s.k; a, b = s.xs['fsb'.index(view)]; X = X.clip(a, b - 1); x0 = np.floor(X).astype(int).clip(0, s.a.shape[1] - 2); y0 = np.floor(Y).astype(int).clip(0, len(s.a) - 2); fx = (X - x0).clip(0, 1)[:, None]; fy = (Y - y0).clip(0, 1)[:, None]; c = s.clean
        return (c[y0, x0] * (1 - fx) + c[y0, x0 + 1] * fx) * (1 - fy) + (c[y0 + 1, x0] * (1 - fx) + c[y0 + 1, x0 + 1] * fx) * fy

def rot(a, b):  # rotación mínima que lleva a sobre b
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c + 1e-9)
NEXT = dict(clavicle='upperarm', upperarm='lowerarm', lowerarm='hand', hand='fingers', fingers='tip', thigh='calf', calf='foot', foot='ball', ball='toe', spine_01='spine_02', spine_02='spine_03', spine_03='neck_01', neck_01='head', head='headtop', pelvis='spine_01')
def tail(b): n, s = (b[:-2], b[-2:]) if b[-2:] in ('_l', '_r') else (b, ''); return NEXT[n] + s
def refit(V, J1, radial, head=1.0):
    """Lleva la malla base a las articulaciones J1 (escala cada hueso a lo largo y a lo ancho)."""
    J0 = joints(V); g = np.linalg.norm(J1['neck_01'] - J1['pelvis']) / np.linalg.norm(J0['neck_01'] - J0['pelvis']); out = np.zeros_like(V); trunk = [b for b in BONES if b.startswith('spine') or b in ('pelvis', 'neck_01')]
    ys0 = [J0[b][1] for b in trunk] + [J0['head'][1]]; ys1 = [J1[b][1] for b in trunk] + [J1['head'][1]]; zs0 = [J0[b][2] for b in trunk] + [J0['head'][2]]; zs1 = [J1[b][2] for b in trunk] + [J1['head'][2]]; o = np.argsort(ys0); ys0, ys1, zs0, zs1 = (np.array(t)[o] for t in (ys0, ys1, zs0, zs1))
    for i, b in enumerate(BONES[:24]):
        w = W[:, i:i + 1]
        if b in trunk:  # tronco: estirado vertical continuo
            y = V[:, 1]; Y = np.interp(y, ys0, ys1); lo = y < ys0[0]; hi = y > ys0[-1]; sl = (ys1[1] - ys1[0]) / (ys0[1] - ys0[0]); Y[lo] = ys1[0] + (y[lo] - ys0[0]) * g; Y[hi] = ys1[-1] + (y[hi] - ys0[-1]) * g
            r = radial.get(b.split('_')[0], radial.get('trunk', g)); P = np.stack([V[:, 0] * r, Y, np.interp(y, ys0, zs1) + (V[:, 2] - np.interp(y, ys0, zs0)) * r], 1)
        elif b == 'head': P = J1['head'] + (V - J0['head']) * head
        else:
            a0, a1 = J0[b], J0[tail(b)]; c0, c1 = J1[b], J1[tail(b)]; R = rot(a1 - a0, c1 - c0); u = (a1 - a0) / np.linalg.norm(a1 - a0); L = np.linalg.norm(c1 - c0) / np.linalg.norm(a1 - a0); r = radial.get(b.split('_')[0], g); d = V - a0; al = (d @ u)[:, None] * u; P = c0 + (al * L + (d - al) * r) @ R.T
        out += w * P
    return out
def smooth1(a, n=2):
    a = np.array(a, float)
    for _ in range(n): b = np.pad(a, 1, 'edge'); a = (b[:-2] + 2 * b[1:-1] + b[2:]) / 4
    return a
def suave(T, v, g=3):  # perfil suave: polinomio de grado bajo
    g = min(g, len(T) - 1); return np.poly1d(np.polyfit(T, v, g))
def brazo(V, W_, L, u, e, h, sel, tramo, dr=.92, mano=.93):
    """Brazo liso: eje curvo hombro-codo-muñeca y radio suave medido en la silueta; conserva los vértices y sus pesos."""
    u, e, h = (np.array(q) for q in (u, e, h)); l1, l2 = np.linalg.norm(e - u), np.linalg.norm(h - e); N = 60; S0 = np.linspace(-.25, 2.25, N); pt = lambda s: np.where(s[:, None] < 1, u + (e - u) * s[:, None], e + (h - e) * (s[:, None] - 1)); C = pt(S0)
    for _ in range(40): C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4
    D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; T, r, c = [], [], []
    radios = tramo[2] if len(tramo) > 2 else None; tramo = tramo[:2]
    for s in np.linspace(*tramo, 16):
        k = np.argmin(np.abs(S0 - s)); q = C[k]; d = D[k, :2] / np.linalg.norm(D[k, :2]); n = np.array([d[1], -d[0]]); a, b = L.ray(q, n), L.ray(q, -n); T.append(s); r.append((a + b) / 2); c.append((a - b) / 2)
    if radios: r = list(np.interp(T, [q[0] for q in radios], [q[1] for q in radios]) * L.k); c = [0.] * len(T)  # bajo una manga ancha la silueta no dice nada del brazo
    pr, pc = suave(T, r), suave(T, c, 2); idx = np.nonzero(sel)[0]; P = V[idx]; d2 = ((P[:, None] - C[None]) ** 2).sum(2); k = d2.argmin(1).clip(1, N - 2); t = ((P - C[k]) * D[k]).sum(1); q = C[k] + D[k] * t[:, None]; ss = S0[k] + t / np.where(S0[k] < 1, l1, l2); o = P - q; o -= (o * D[k]).sum(1)[:, None] * D[k]; o /= np.linalg.norm(o, axis=1)[:, None] + 1e-9; n = np.stack([D[k][:, 1], -D[k][:, 0], np.zeros(len(k))], 1); n /= np.linalg.norm(n, axis=1)[:, None]; sc = ss.clip(*tramo); R_ = pr(sc)[:, None]; on = (o * n).sum(1)[:, None]; oz = o - on * n; Q = q + n * pc(sc)[:, None] + (on * n + oz * dr) * R_
    w = np.clip((1 + mano - ss) / .16, 0, 1) * np.clip((ss + .1) / .25, 0, 1); w = w * w * (3 - 2 * w); V = V.copy(); V[idx] = P + (Q - P) * w[:, None]; return V
def pierna_lisa(V, L, sel, y0, y1, m, e=2.05, k=.9, xmin=.004):
    """Pierna lisa entre y0 (tobillo) e y1 (ingle): secciones elípticas con ancho de frente y fondo de perfil suavizados."""
    Y = np.linspace(y0, y1, 30); A = []
    for y in Y: f = L.row('f', y, *((xmin, .3) if m > 0 else (-.3, -xmin))); z = L.row('s', y, None, None, 0); A.append((*f, *z))
    A = np.array(A); P = [suave(Y, A[:, i], 7) for i in range(4)]; idx = np.nonzero(sel)[0]; v = V[idx]; y = v[:, 1]; yc = y.clip(y0, y1); a, b, c, d = (p(yc) for p in P); cx, cz, rx, rz = (a + b) / 2, (c + d) / 2, (b - a) / 2, (d - c) / 2
    ys = np.linspace(y.min(), y.max(), 40); mx = np.array([np.median(v[np.abs(y - t) < .02, 0]) if (np.abs(y - t) < .02).any() else 0 for t in ys]); mz = np.array([(v[np.abs(y - t) < .02, 2].min() + v[np.abs(y - t) < .02, 2].max()) / 2 if (np.abs(y - t) < .02).any() else 0 for t in ys]); lo = np.array([(v[np.abs(y - t) < .02, 0].min() + v[np.abs(y - t) < .02, 0].max()) / 2 if (np.abs(y - t) < .02).any() else 0 for t in ys]); ox, oz = v[:, 0] - np.interp(y, ys, smooth1(lo, 3)), v[:, 2] - np.interp(y, ys, smooth1(mz, 3)); th = np.arctan2(ox / rx, oz / rz); s_, c_ = np.sin(th), np.cos(th); f = lambda q: np.sign(q) * np.abs(q) ** (2 / e); X = cx + rx * f(s_); Z = cz + rz * f(c_); w = np.clip((y - y0 + .035) / .035, 0, 1) * k; w = np.where(y > y0, np.maximum(w, k), w); V = V.copy(); V[idx, 0] += (X - v[:, 0]) * w; V[idx, 2] += (Z - v[:, 2]) * w; return V
def fit_rows(V, L, sel, view, y0, y1, clip=None, mid=None, n=40, blend=.02, axis=None, w=None):
    """Ajusta los extremos en x (vista f) o z (vista s) de cada fila horizontal a la silueta entre y0 e y1."""
    ax = axis if axis is not None else (0 if view == 'f' else 2); T = np.linspace(y0, y1, n); half = max((y1 - y0) / n, .006); A = []; Y = []
    for y in T:
        i = sel & (np.abs(V[:, 1] - y) < half); r = L.row(view, y, *(clip or (None, None)), mid)
        if i.sum() > 2 and r: A.append((V[i, ax].min(), V[i, ax].max(), *r)); Y.append(y)
    A = np.array(A).T; lo, hi, tl, th = (smooth1(q, 3) for q in A); y = V[:, 1]; f = lambda q: np.interp(y, Y, q); a = (V[:, ax] - f(lo)) / (f(hi) - f(lo)); N = f(tl) + a * (f(th) - f(tl)); b = np.clip(np.minimum((y - y0) / blend + 1, (y1 - y) / blend + 1), 0, 1) if blend else 1.; out = V.copy(); out[:, ax] += (N - V[:, ax]) * b * (sel * 1. if w is None else w); return out

class Pieza:
    def __init__(s, V, F, name='', mat=0): s.V = np.array(V, float); s.F = [tuple(int(i) for i in f) for f in F]; s.name = name; s.mat = mat; s.W = None; s.views = 'fsb'; s.color = None; s.uv = None; s.borde = []
    def bm(s):
        b = bmesh.new(); vs = [b.verts.new(v) for v in s.V]; b.verts.ensure_lookup_table()
        for f in s.F:
            if len(set(f)) > 2:
                try: b.faces.new([vs[i] for i in dict.fromkeys(f)])
                except ValueError: pass
        b.normal_update(); return b
    def take(s, b):
        b.verts.index_update(); s.V = np.array([v.co[:] for v in b.verts]); s.F = [tuple(v.index for v in f.verts) for f in b.faces]; b.free(); return s
    def cut(s, co, no, near=None):  # corta con un plano y se queda con el lado contrario a la normal; near(v): zona afectada
        b = s.bm(); fs = [f for f in b.faces if near is None or all(near(v.co) for v in f.verts)]; g = list({v for f in fs for v in f.verts}) + list({e for f in fs for e in f.edges}) + fs; bmesh.ops.bisect_plane(b, geom=g, dist=1e-5, plane_co=Vector(co), plane_no=Vector(no), clear_outer=True); return s.take(b)
    def normals(s): b = s.bm(); b.verts.ensure_lookup_table(); n = np.array([v.normal[:] for v in b.verts]); b.free(); return n
    def adj(s):
        e = set()
        for f in s.F:
            for i in range(len(f)): a, c = f[i], f[(i + 1) % len(f)]; e.add((min(a, c), max(a, c)))
        return np.array(sorted(e))
    def border(s):
        from collections import Counter
        c = Counter((min(a, b), max(a, b)) for f in s.F for a, b in zip(f, f[1:] + f[:1])); return np.array([e for e, n in c.items() if n == 1]).reshape(-1, 2)
    def smooth(s, n=5, k=.5, w=None, pin=True, keep=False):  # laplaciano; w: peso por vértice
        e = s.adj(); N = len(s.V); dg = np.bincount(e.ravel(), minlength=N)[:, None].clip(1); bd = np.zeros(N, bool)
        if pin and len(s.border()): bd[s.border().ravel()] = True
        ww = (np.ones(N) if w is None else w) * ~bd
        for i in range(n):
            for kk in ((k, -k * 1.04) if keep else (k,)):
                a = np.zeros_like(s.V); np.add.at(a, e[:, 0], s.V[e[:, 1]]); np.add.at(a, e[:, 1], s.V[e[:, 0]]); s.V = s.V + (a / dg - s.V) * (ww * kk)[:, None]
        return s
    def pulir(s, n=12):  # alisa los bordes abiertos a lo largo de su propio contorno
        from collections import defaultdict
        a = defaultdict(list)
        for p, q in s.border(): a[p].append(q); a[q].append(p)
        ids = [i for i in a if len(a[i]) == 2]; nb = np.array([a[i] for i in ids])
        if len(ids):
            for k in range(n): v = s.V.copy(); v[ids] = s.V[ids] * .5 + s.V[nb].mean(1) * .5; s.V = v
        return s
    def rim(s, depth=.012, inner=.006):  # dobladillo: vuelve el borde hacia dentro para dar grosor
        n = s.normals(); es = {(a, b) for f in s.F for a, b in zip(f, f[1:] + f[:1])}; bd = [(a, b) for a, b in es if (b, a) not in es]
        if not bd: return s
        ids = sorted({i for e in bd for i in e}); m1 = {}; e = s.adj(); inw = {i: [] for i in ids}; S = set(ids)
        for a, b in e:
            if a in S and b not in S: inw[a].append(b)
            if b in S and a not in S: inw[b].append(a)
        V = list(s.V)
        for i in ids:
            d = (np.mean([s.V[j] for j in inw[i]], 0) - s.V[i]) if inw[i] else np.zeros(3); L = np.linalg.norm(d); d = d / L if L > 1e-6 else d; m1[i] = (len(V), len(V) + 1); V.append(s.V[i] - n[i] * inner); V.append(s.V[i] - n[i] * inner * 1.2 + d * depth)
        s.borde = [i for i, f in enumerate(s.F) if S & set(f)] + list(range(len(s.F), len(s.F) + 2 * len(bd))); s.F += [(b, a, m1[a][0], m1[b][0]) for a, b in bd] + [(m1[b][0], m1[a][0], m1[a][1], m1[b][1]) for a, b in bd]; s.V = np.array(V); return s
    def bind(s, src, n=0):  # pesos desde la superficie del cuerpo más cercana
        s.W = np.zeros((len(s.V), len(BONES)))
        for i, v in enumerate(s.V):
            co, no, fi, d = src.tree.find_nearest(Vector(v)); f = src.F[fi]; P = src.V[list(f)]; w = 1 / (np.linalg.norm(P - np.array(co), axis=1) + 1e-5); s.W[i] = (w[:, None] * src.W[list(f)]).sum(0) / w.sum()
        s.smooth_w(n); return s
    def smooth_w(s, n):
        e = s.adj(); dg = np.bincount(e.ravel(), minlength=len(s.V))[:, None].clip(1)
        for _ in range(n): a = np.zeros_like(s.W); np.add.at(a, e[:, 0], s.W[e[:, 1]]); np.add.at(a, e[:, 1], s.W[e[:, 0]]); s.W = (s.W + a / dg) / 2
def loft(rings, closed=(True, True), name=''):  # anillos (m, n, 3) en sentido antihorario vistos desde arriba, de arriba abajo
    R = np.array(rings); m, n = R.shape[:2]; V = R.reshape(-1, 3); F = [(i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n) for i in range(m - 1) for j in range(n)]; V = list(V)
    for c, i, o in ((closed[0], 0, 1), (closed[1], m - 1, -1)):
        if c: k = len(V); V.append(R[i].mean(0)); F += [(i * n + j, i * n + (j + 1) % n, k)[::o] for j in range(n)]
    return Pieza(V, F, name)
def ring(cx, y, cz, rx, rz, n=24, e=2.0, rzb=None):  # superelipse horizontal; rzb: fondo distinto por detrás
    a = np.arange(n) / n * 2 * np.pi; s, c = np.sin(a), np.cos(a); q = lambda v: np.sign(v) * np.abs(v) ** (2 / e); rz_ = np.where(c < 0, rz if rzb is None else rzb, rz); return np.stack([cx + rx * q(s), np.full(n, y), cz + rz_ * q(c)], 1)
def tapado(cuerpo, prendas, d=.06, margen=1):
    """Vértices de piel bajo la ropa: el punto de prenda más cercano no es un borde."""
    h = np.zeros(len(cuerpo.V), bool)
    for p in prendas:
        t = BVHTree.FromPolygons([Vector(v) for v in p.V], p.F); bd = set(p.borde)
        for i, v in enumerate(cuerpo.V):
            if not h[i]: co, no, fi, q = t.find_nearest(Vector(v), d); h[i] = fi is not None and fi not in bd
    e = cuerpo.adj()
    for _ in range(margen): k = ~h; nb = np.zeros(len(h), bool); np.logical_or.at(nb, e[:, 0], k[e[:, 1]]); np.logical_or.at(nb, e[:, 1], k[e[:, 0]]); h &= ~nb
    return h
def decimar(p, ratio):
    m = bpy.data.meshes.new('m'); m.from_pydata([tuple(v) for v in p.V], [], p.F); o = bpy.data.objects.new('m', m); bpy.context.scene.collection.objects.link(o); q = o.modifiers.new('d', 'DECIMATE'); q.ratio = ratio; q.use_symmetry = True; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); t = e.to_mesh(); p.V = np.array([v.co[:] for v in t.vertices]); p.F = [tuple(f.vertices) for f in t.polygons]; e.to_mesh_clear(); bpy.data.objects.remove(o); return p
def dump(parts, path):
    import json; o = []
    for p in parts:
        T = [t for f in p.F for t in ([f] if len(f) == 3 else [(f[0], f[i], f[i + 1]) for i in range(1, len(f) - 1)])]; o.append(dict(p=np.round(p.V, 4).ravel().tolist(), i=np.array(T).ravel().tolist(), c=p.color or '#ffc99a'))
    json.dump(dict(parts=o), open(path, 'w'))
