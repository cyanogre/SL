"""Ropa como superficies implícitas lisas: volúmenes medidos en la lámina que se funden sin costuras ni bultos."""
from pelo import *
from skimage.measure import marching_cubes
def nr(v): v = np.asarray(v, float); return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
def wb(*ps):  # vector de pesos
    w = np.zeros(len(BONES))
    for b, k in ps: w[B[b]] += k
    return w
class Pila:
    """Volumen vertical por cortes horizontales: y (de abajo arriba), x izquierda/derecha, z atrás/delante."""
    def __init__(s, y, xl, xr, zb, zf, e=2.3, pesos=None, liso=1.6, cap=True):
        o = np.argsort(y); y, xl, xr, zb, zf = (np.asarray(q, float)[o] for q in (y, xl, xr, zb, zf)); Y = np.linspace(y[0], y[-1], 90); h = Y[1] - Y[0]; g = lambda v: gf(np.interp(Y, y, v), max(.1, liso * .01 / h), mode='nearest'); s.y = Y; s.cx = (g(xl) + g(xr)) / 2; s.rx = (g(xr) - g(xl)) / 2; s.cz = (g(zb) + g(zf)) / 2; s.rz = (g(zf) - g(zb)) / 2; s.e = e; s.pesos = pesos
    def d(s, P):
        y = P[:, 1]; I = lambda v: np.interp(y, s.y, v); a, b = P[:, 0] - I(s.cx), P[:, 2] - I(s.cz); q = ((np.abs(a) / I(s.rx)) ** s.e + (np.abs(b) / I(s.rz)) ** s.e) ** (1 / s.e); r = np.hypot(a, b); d = np.where(q > .15, r * (1 - 1 / np.maximum(q, 1e-6)), -np.minimum(I(s.rx), I(s.rz)) * .9); h = np.maximum(s.y[0] - y, y - s.y[-1]); return np.where(h > 0, np.where(d > 0, np.hypot(np.maximum(d, 0), h), np.maximum(h, d)), np.maximum(d, h))
    def w(s, P): return s.pesos(P)
class Tubo:
    """Volumen a lo largo de una curva; ra/rb: radios hacia fuera y hacia dentro (en el plano frontal), rz: medio fondo."""
    def __init__(s, C, ra, rb, rz, ref=(0, 0, 1), e=2.1, pesos=None):
        s.C = np.asarray(C, float); n = len(s.C); D = nr(np.gradient(s.C, axis=0)); s.D = D; ref = np.asarray(ref, float); s.Z = nr(ref - (D @ ref)[:, None] * D); s.N = np.cross(D, s.Z); s.ra, s.rb, s.rz = (np.broadcast_to(np.asarray(v, float), n).copy() for v in (ra, rb, rz)); s.e = e; s.pesos = pesos; s.n = n; s.h = np.linalg.norm(np.diff(s.C, axis=0), axis=1).mean()
    def loc(s, P):
        k = np.concatenate([((p[:, None] - s.C[None]) ** 2).sum(2).argmin(1) for p in np.array_split(P, max(1, len(P) // 20000))]); t = ((P - s.C[k]) * s.D[k]).sum(1); i = (k + t / s.h); return k, t, i
    def d(s, P):
        k, t, i = s.loc(P); ii = i.clip(0, s.n - 1); I = lambda v: np.interp(ii, np.arange(s.n), v); In = lambda M: np.stack([I(M[:, j]) for j in range(3)], 1); q = P - In(s.C); N, Z = nr(In(s.N)), nr(In(s.Z)); a, b = (q * N).sum(1), (q * Z).sum(1); ra = np.where(a > 0, I(s.ra), I(s.rb)); u = ((np.abs(a) / ra) ** s.e + (np.abs(b) / I(s.rz)) ** s.e) ** (1 / s.e); r = np.hypot(a, b); d = np.where(u > .15, r * (1 - 1 / np.maximum(u, 1e-6)), -np.minimum(ra, I(s.rz)) * .9); h = np.maximum(-i, i - s.n + 1) * s.h; return np.where(h > 0, np.where(d > 0, np.hypot(np.maximum(d, 0), h), np.maximum(h, d)), d)
    def w(s, P): return s.pesos(s.loc(P)[2].clip(0, s.n - 1) / (s.n - 1))
class Limite:
    """Volumen que termina un poco más allá de un plano: así una manga abierta no se come el costado."""
    def __init__(s, c, co, no, mas=.014): s.c = c; s.co = np.array(co, float); s.no = nr(no); s.mas = mas
    def d(s, P): return np.maximum(s.c.d(P), (P - s.co) @ s.no - s.mas)
    def w(s, P): return s.c.w(P)
def smin(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k / 4
class Union:
    def __init__(s, ps, k=.03, off=0): s.ps = ps; s.k = k if hasattr(k, '__len__') else [k] * (len(ps) - 1); s.off = off
    def d(s, P):
        d = s.ps[0].d(P)
        for p, k in zip(s.ps[1:], s.k): d = smin(d, p.d(P), k)
        return d - s.off
    def w(s, P, tau=.014):
        D = np.stack([p.d(P) for p in s.ps]); E = np.exp(-(D - D.min(0)) / tau); E /= E.sum(0); return sum(e[:, None] * p.w(P) for e, p in zip(E, s.ps))
def grad(f, P, h=.0012): return np.stack([(f(P + v) - f(P - v)) / (2 * h) for v in np.eye(3) * h], 1)
def proyecta(f, P, it=4, plano=None):
    for _ in range(it):
        g = grad(f, P); 
        if plano is not None: g = g - (g @ plano)[:, None] * plano
        P = P - np.clip(f(P) / np.maximum((g * g).sum(1), .15), -.02, .02)[:, None] * g
    return P
def malla(c, lo, hi, faces=1200, vox=.0085, name='', cortes=(), forro='#444444', grosor=.006, fondo=.03, extra=None):
    """Superficie de nivel → quads → proyección exacta. cortes: (punto, normal, filtro) deja abierta la prenda; el canto va aparte."""
    lo, hi = np.array(lo, float), np.array(hi, float); n = np.ceil((hi - lo) / vox).astype(int) + 1; ax = [lo[i] + np.arange(n[i]) * vox for i in range(3)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3); 
    def f(P):  # el volumen acaba 2 cm más allá de cada abertura: así la tapa es superficie de verdad y el corte cae siempre sobre tela lisa
        d = c.d(P) if extra is None else extra(P, c.d(P))
        for g_ in cortes: d = np.maximum(d, -(g_(P) + .022))
        return d
    D = np.concatenate([f(p) for p in np.array_split(G, max(1, len(G) // 200000))]).reshape(n); D[0] = D[-1] = 1; D[:, 0] = D[:, -1] = 1; D[:, :, 0] = D[:, :, -1] = 1; v, t, _, _ = marching_cubes(D + 1.7e-5, 0, spacing=(vox,) * 3, allow_degenerate=False); p = Pieza(v + lo, [tuple(q[::-1]) for q in t], name)
    e = p.V[[q[1] for q in p.F]] - p.V[[q[0] for q in p.F]]; e2 = p.V[[q[2] for q in p.F]] - p.V[[q[0] for q in p.F]]; vol = (np.cross(e, e2) * p.V[[q[0] for q in p.F]]).sum(); p.F = p.F if vol > 0 else [q[::-1] for q in p.F]
    if faces:
        from prendas import obj, evaluated
        o = obj(p); m_ = o.modifiers.new('r', 'REMESH'); m_.mode = 'VOXEL'; m_.voxel_size = vox * .9; q = evaluated(o); q.smooth(3, .5, pin=False); q.V *= 20; o = obj(q); bpy.context.view_layer.objects.active = o; o.select_set(True); r = bpy.ops.object.quadriflow_remesh(mode='FACES', target_faces=faces, use_mesh_symmetry=False, seed=1); o.select_set(False)
        print('quads', name, r, len(p.F), '->', len(o.data.polygons))
        if 'FINISHED' in r: p = Pieza([np.array(q.co) / 20 for q in o.data.vertices], [tuple(q.vertices) for q in o.data.polygons], name)
        bpy.data.objects.remove(o)
    p.smooth(2, .4, pin=False); p.V = proyecta(f, p.V, 5); p.campo = c; p.f = f; bordes = []
    for g_ in cortes: recorta(p, f, g_)
    g = grad(f, p.V); p.nm = nr(g); p.W = c.w(p.V); p.forro = forro; p.cantos(grosor, fondo) if cortes else None; return p
def recorta(p, f, g):
    """Abre la malla donde g < 0: divide las aristas en g = 0, suelda los trocitos y lleva el borde a la curva exacta."""
    G_ = g(p.V); G_ = np.where(np.abs(G_) < .0016, 0, G_); V = list(p.V); key = {}; F_ = []
    def corte(a, b):
        k = (min(a, b), max(a, b))
        if k not in key: t = G_[a] / (G_[a] - G_[b]); key[k] = len(V); V.append(V[a] + (V[b] - V[a]) * t)
        return key[k]
    for q in p.F:
        s_ = [G_[i] for i in q]
        if min(s_) >= 0: F_.append(q); continue
        if max(s_) <= 0: continue
        o = []
        for a, b in zip(q, q[1:] + q[:1]):
            if G_[a] >= 0: o.append(a)
            if G_[a] * G_[b] < 0: o.append(corte(a, b))
        if len(o) > 2: F_.append(tuple(o))
    p.V = np.array(V); p.F = F_; b = p.bm(); b.verts.ensure_lookup_table(); bmesh.ops.delete(b, geom=[v for v in b.verts if not v.link_faces], context='VERTS'); bd = [v for v in b.verts if v.is_boundary and abs(g(np.array([v.co[:]]))[0]) < .002]; bmesh.ops.remove_doubles(b, verts=bd, dist=.005); p.take(b); i = np.unique(p.border().ravel()); i = i[np.abs(g(p.V[i])) < .004]; v = p.V[i]
    for _ in range(6): v = proyecta(f, v, 1); q = grad(g, v); v = v - np.clip(g(v) / np.maximum((q * q).sum(1), .05), -.01, .01)[:, None] * q
    p.V[i] = v
def plano(co, no, near=None):  # conserva el lado contrario a la normal
    co, no = np.array(co, float), nr(no); return lambda P: np.where(np.ones(len(P), bool) if near is None else near(P), -(P - co) @ no, 1.)
def cantos(p, grosor, fondo):
    """Canto visible de las aberturas: tira que vuelve hacia dentro siguiendo el borde."""
    es = {(a, b) for f in p.F for a, b in zip(f, f[1:] + f[:1])}; bd = [(a, b) for a, b in es if (b, a) not in es]; ids = sorted({i for e in bd for i in e}); mp = {i: k for k, i in enumerate(ids)}; S = set(ids); e = p.adj(); inw = np.zeros((len(ids), 3)); 
    for a, b in e:
        for x, y in ((a, b), (b, a)):
            if x in S and y not in S: inw[mp[x]] += p.V[y] - p.V[x]
    n = p.nm[ids]; d = nr(inw); d = nr(d - (d * n).sum(1)[:, None] * n)
    A = np.array([[mp[a], mp[b]] for a, b in bd]); 
    for _ in range(6): s = d.copy(); np.add.at(s, A[:, 0], d[A[:, 1]]); np.add.at(s, A[:, 1], d[A[:, 0]]); d = nr(s)
    k = len(ids); V = np.concatenate([p.V[ids], p.V[ids] - n * grosor, p.V[ids] - n * grosor * 1.6 + d * fondo]); F_ = [(b, a, a + k, b + k) for a, b in A] + [(b + k, a + k, a + 2 * k, b + 2 * k) for a, b in A]; q = Pieza(V, F_, p.name + '_canto'); q.W = np.concatenate([p.W[ids]] * 3); p.canto = q; q.color = p.forro
Pieza.cantos = cantos
def prenda_loft(R, name='', closed=(True, True)): return loft(R, closed, name)
