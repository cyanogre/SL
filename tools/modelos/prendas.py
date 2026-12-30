"""Ropa, calzado, pelo y accesorios. Cada prenda nace de volúmenes medidos en la lámina, unidos y remallados en quads."""
from modelo import *
def obj(p):
    m = bpy.data.meshes.new('m'); m.from_pydata([tuple(v) for v in p.V], [], p.F); o = bpy.data.objects.new('m', m); bpy.context.scene.collection.objects.link(o); return o
def evaluated(o, name=''):
    dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); m = e.to_mesh(); q = Pieza([v.co[:] for v in m.vertices], [tuple(f.vertices) for f in m.polygons], name); e.to_mesh_clear(); bpy.data.objects.remove(o); return q
def join(ps):
    V, F, n = [], [], 0
    for p in ps: V.append(p.V); F += [tuple(i + n for i in f) for f in p.F]; n += len(p.V)
    q = Pieza(np.concatenate(V), F, ps[0].name); q.color = ps[0].color; return q
def union(ps, vox=.007, smooth=12, faces=1400, name=''):
    """Une volúmenes cerrados, los suaviza y los remalla en cuadriláteros limpios."""
    o = obj(join(ps)); m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox; q = evaluated(o, name); q.smooth(smooth, .5, keep=False)
    if faces:
        o = obj(q); bpy.context.view_layer.objects.active = o; o.select_set(True); r = bpy.ops.object.quadriflow_remesh(mode='FACES', target_faces=faces, use_mesh_symmetry=False, seed=1); o.select_set(False); 
        if 'FINISHED' in r: V = [v.co[:] for v in o.data.vertices]; q = Pieza(V, [tuple(f.vertices) for f in o.data.polygons], name)
        else: print('quadriflow falla', name)
        bpy.data.objects.remove(o)
    return q
def torso(L, pys, hw=None, x=0, e=2.3, n=32, z=None, dz=0, mid=.02, grow=0, clip=(-.14, .14)):
    """Anillos horizontales: ancho de la vista frontal (o de la tabla hw en píxeles) y fondo del perfil (o tabla z)."""
    R = []
    for p in pys:
        y = L.y(p); w = None
        if hw:
            ks = [a[0] for a in hw]
            if ks[0] <= p <= ks[-1]: h = np.interp(p, ks, [a[1] for a in hw]) * L.k; w = (x - h, x + h)
        w = w or L.row('f', y, *clip, x); d = (np.interp(p, [a[0] for a in z], [a[1] for a in z]), np.interp(p, [a[0] for a in z], [a[2] for a in z])) if z else L.row('s', y, None, None, mid)
        if z: d = tuple((t - L.sx) * L.k for t in d)
        R.append((y, w[0] - grow, w[1] + grow, d[0] - grow + dz, d[1] + grow + dz))
    A = np.array(R); 
    for c in range(1, 5): A[:, c] = smooth1(A[:, c], 1)
    return loft([ring((a + b) / 2, y, (c + d) / 2, (b - a) / 2, (d - c) / 2, n, e) for y, a, b, c, d in A])
def tubo(L, p0, p1, ts, r=None, dr=1.0, n=20, e=2.0, close=(True, True), grow=0, lim=None):
    """Tubo a lo largo de p0→p1; radios de la silueta frontal o tabla r=[(t, delante, detrás)] en unidades."""
    p0, p1 = np.array(p0), np.array(p1); ax = p1 - p0; u = ax / np.linalg.norm(ax); nr = np.array([u[1], -u[0], 0]); nr /= np.linalg.norm(nr); zz = np.cross(u, nr); zz *= np.sign(zz[2]); R = []
    for t in ts:
        c = p0 + ax * t
        if r: a, b = np.interp(t, [q[0] for q in r], [q[1] for q in r]), np.interp(t, [q[0] for q in r], [q[2] for q in r])
        else: a, b = L.ray(c, nr[:2]), L.ray(c, -nr[:2])
        if lim: a, b = min(a, lim), min(b, lim)
        R.append((a + grow, b + grow))
    R = np.array(R); R[:, 0] = smooth1(R[:, 0], 1); R[:, 1] = smooth1(R[:, 1], 1); g = np.arange(n) / n * 2 * np.pi; f = lambda v: np.sign(v) * np.abs(v) ** (2 / e); o = []
    for t, (a, b) in zip(ts, R): c = p0 + ax * t + nr * (a - b) / 2; h = (a + b) / 2; o.append(c + np.outer(f(np.sin(g)), nr) * h + np.outer(f(np.cos(g)), zz) * h * dr)
    if np.dot(np.cross(o[0][1] - o[0][0], o[0][2] - o[0][1]), u) > 0: o = [q[::-1] for q in o]
    return loft(o, close)
def zapato(L, cx, toe, heel, hwm, open_py, sole=.018, n=22, side=1, sw=1.0, tab=None):
    """Zapatilla o zapato: sección a lo largo del pie con la altura del perfil; suela aparte algo más ancha."""
    zt, zh = (toe - L.sx) * L.k, (heel - L.sx) * L.k; ln = zt - zh; T = np.concatenate([[.02, .045, .08], np.linspace(.14, .86, 13), [.91, .945, .97]]); W_ = lambda t: hwm * L.k * np.interp(t, [0, .05, .2, .45, .72, .88, .96, 1], [.42, .66, .80, .84, 1, .86, .62, .36]); up = []; ymax = L.y(open_py)
    g = np.arange(n) / n * 2 * np.pi
    for t in T:
        z = zh + ln * t; X = int(np.clip(L.sx + z / L.k, 0, L.m.shape[1] - 1)); col = np.nonzero(L.m[int(L.py(.2)):, X])[0]; h = (L.y(col[0] + int(L.py(.2))) - 1.5 * L.k) if len(col) else .03; h = min(h, ymax); w = W_(t) * .93; hh = max(h - sole * .15, .012) / 2; c = np.array([cx, sole * .15 + hh, z]); s, k = np.sin(g), np.cos(g); e = 2.5; f = lambda v: np.sign(v) * np.abs(v) ** (2 / e); xx = f(s) * w; yy = f(k) * hh; nar = np.where(yy > 0, 1 - .2 * (yy / hh) * np.clip((h - .05) / .05, 0, 1), 1); up.append(np.stack([c[0] + xx * nar, c[1] + yy, np.full(n, z)], 1))
    up = np.array(up); up[1:-1] = (up[:-2] + 2 * up[1:-1] + up[2:]) / 4; A = loft(up); 
    out = []; m = 28
    for i in range(m): a = i / m * 2 * np.pi; t = .5 - .5 * np.cos(a); sg = np.sign(np.sin(a)) or 1; r = W_(np.clip(t, 0, 1)) * min(1, abs(np.sin(a)) * 2.2); out.append((cx - sg * r * sw, zh - .002 + (ln + .004) * t))
    out = np.array(out); c = out.mean(0); B_ = loft([np.stack([(c[0] + (out[:, 0] - c[0]) * q), np.full(m, y), c[1] + (out[:, 1] - c[1]) * q], 1) for y, q in ((sole * 1.25, .97), (sole * 1.1, 1.0), (sole * .5, 1.01), (.003, 1.0), (0, .96))]); A.borde = [i for i, f in enumerate(A.F) if A.V[list(f), 1].mean() > ymax - .03]; return A, B_
class Pelo:
    """Pelo por mechones: cada uno es una pieza curva con volumen que nace en la coronilla y termina en punta."""
    def __init__(s, V, F, c, seed=1): s.tree = BVHTree.FromPolygons([Vector(v) for v in V], [f for f in F if min(W[i, B['head']] for i in f) > .5]); s.c = np.array(c); s.L = []; s.r = np.random.default_rng(seed)
    def dir(s, az, el): a, e = np.radians(az), np.radians(el); return np.array([np.sin(a) * np.cos(e), np.sin(e), np.cos(a) * np.cos(e)])
    def hull(s, d):  # radio del cráneo en esa dirección
        h = s.tree.ray_cast(Vector(s.c + d * .5), Vector(-d)); return np.linalg.norm(np.array(h[0]) - s.c) if h[0] else .1
    def lock(s, pts, w, th=.35, up=None, lift=None, n=8, tip=.06, base=.55, peak=.4, flat=.5, shade=0):
        """pts: puntos (acimut, elevación, separación del cráneo) o vectores xyz ya calculados."""
        P = np.array([s.c + s.dir(a, e) * (s.hull(s.dir(a, e)) + h) if not isinstance(a, np.ndarray) else a for a, e, h in pts]); t0 = np.linspace(0, 1, len(P)); T = np.linspace(0, 1, n)
        C = np.stack([cr(t0, P[:, i], T) for i in range(3)], 1); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; O = C - s.c - np.array([0, -.01, 0]); O -= (O * D).sum(1)[:, None] * D; O /= np.linalg.norm(O, axis=1)[:, None]; S = np.cross(D, O); R = []; m = 6; g = np.arange(m) / m * 2 * np.pi
        for i, t in enumerate(T):
            k = np.interp(t, [0, .12, peak, .75, .92, 1], [base * .7, base, 1, .72, .34, tip]); a, b = w * k, w * k * th; q = [S[i] * np.sin(x) * a + O[i] * (np.cos(x) * b * (1 if np.cos(x) > 0 else flat)) - O[i] * (np.sin(x) ** 2) * a * .18 for x in g]; R.append(C[i] + np.array(q))
        p = loft(R[::-1]); p.lock = (np.repeat(T[::-1], m).tolist() + [1, 0], (list(g / (2 * np.pi)) * n) + [0, 0], shade); s.L.append(p); return p
def cr(t, v, T):  # Catmull-Rom
    v = np.asarray(v, float); t = np.asarray(t, float)
    if len(v) == 2: return np.interp(T, t, v)
    m = np.gradient(v, t); i = np.clip(np.searchsorted(t, T, 'right') - 1, 0, len(t) - 2); h = t[i + 1] - t[i]; u = (T - t[i]) / h; return (2 * u**3 - 3 * u**2 + 1) * v[i] + (u**3 - 2 * u**2 + u) * h * m[i] + (-2 * u**3 + 3 * u**2) * v[i + 1] + (u**3 - u**2) * h * m[i + 1]
