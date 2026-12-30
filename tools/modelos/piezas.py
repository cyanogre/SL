"""Piezas de ropa que faltaban: petos, delantales, faldas, capuchas, lazos, mangas de kimono. Contornos en píxeles desde el eje del personaje."""
from vestir import *
from scipy.ndimage import distance_transform_edt as edt, map_coordinates, gaussian_filter
from skimage.draw import polygon
class Poligono:
    """Distancia con signo (m) a un contorno dibujado; ejes: 0 = x de frente, 2 = z de perfil."""
    def __init__(s, p, pts, eje=0, suave=1.5):
        q = np.array(pts, float); s.p = p; s.o = q.min(0) - 12; n = np.ceil((q.max(0) - s.o + 12) * 2).astype(int); m = np.zeros(n[::-1], bool); a, b = polygon((q[:, 1] - s.o[1]) * 2, (q[:, 0] - s.o[0]) * 2, m.shape); m[a, b] = True; s.D = gaussian_filter(np.where(m, .5 - edt(m), edt(~m) - .5) / 2, suave) * p.k; s.eje = eje
    def __call__(s, P): u, v = P[:, s.eje] / s.p.k, s.p.L.sole - P[:, 1] / s.p.k; X, Y = (u - s.o[0]) * 2, (v - s.o[1]) * 2; d = map_coordinates(s.D, [Y.clip(0, s.D.shape[0] - 1), X.clip(0, s.D.shape[1] - 1)], order=1); return d + np.hypot(X - X.clip(0, s.D.shape[1] - 1), Y - Y.clip(0, s.D.shape[0] - 1)) / 2 * s.p.k
class Campo:
    def __init__(s, d, w): s.d_ = d; s.w_ = w
    def d(s, P): return s.d_(P)
    def w(s, P): return s.w_(P)
def blando(a, b, r):  # intersección con canto redondeado
    return np.minimum(np.maximum(a, b) + r, 0) + np.hypot(np.maximum(a + r, 0), np.maximum(b + r, 0)) - r
def lados(p, pts): x = [q[0] for q in pts]; y = [q[1] for q in pts]; return max(abs(min(x)), abs(max(x))) + 8, min(y) - 8, max(y) + 8
def chapa(p, base, g, pts, name='chapa', cara=1, faces=300, views=None, quita=(), z0=0, espejo=False, **k):
    """Pieza cosida encima de otra: sigue su superficie g píxeles por fuera, con el contorno dado visto de frente (cara 1) o de espalda (-1)."""
    o = []
    for m in ((1, -1) if espejo else (1,)):
        q = [(a * m, b) for a, b in pts]; pl = Poligono(p, q); f = lambda P, pl=pl: np.maximum(blando(base.d(P) - g * p.k, pl(P), .0025), z0 * p.k - P[:, 2] * cara); x, y0, y1 = lados(p, q); a, b = p.caja(x, y0, y1); xs = np.array([v[0] for v in q]) * p.k; a[0], b[0] = xs.min() - .012, xs.max() + .012; r = malla(Campo(f, base.w), a, b, faces, vox=.0065, name=name); r.tope = (p.y(y1 - 11), p.y(y0 + 11)); o.append(p.add(r, views or ('f' if cara > 0 else 'b'), quita, **k))
    return o if espejo else o[0]
def placa(p, pts, z0, z1, hueso, name='placa', faces=200, r=.004, views='b', caida=0, espejo=False, color=None, y0=None, **k):
    """Contorno plano con grosor entre z0 y z1; caida inclina la pieza en z según baja."""
    w = hueso if callable(hueso) else (lambda P: np.tile(wb((hueso, 1)), (len(P), 1))); zc, h = (z0 + z1) / 2 * p.k, abs(z1 - z0) / 2 * p.k; yt = p.y(min(q[1] for q in pts) if y0 is None else y0); o = []
    for m in ((1, -1) if espejo else (1,)):
        q = [(a * m, b) for a, b in pts]; pl = Poligono(p, q); f = lambda P, pl=pl: blando(pl(P), np.abs(P[:, 2] - zc - (yt - P[:, 1]) * caida) - h, r); x, ya, yb = lados(p, q); a, b = p.caja(x, ya, yb); xs = np.array([v[0] for v in q]) * p.k; a[0], b[0] = xs.min() - .012, xs.max() + .012; t = malla(Campo(f, w), a, b, faces, vox=.006, name=name)
        if color: t.color = color; p.planas.append(t); o.append(t)
        else: o.append(p.add(t, views, (), **k))
    return o if espejo else o[0]
def solido(p, f=None, s_=None, b=None, hueso='spine_03', caras=700, fondo=None, campo=None, name='solido', suave=1.4, prof=None, espejo=False, **k):
    """Volumen que respeta tres contornos dibujados (capucha, pañuelo, bolsas)."""
    from cabello import Vistas, Volumen
    if name == 'cuello' and f and b:  # las solapas bajan más por delante que por la nuca: la silueta de espalda no debe cortarlas
        F, m = max(v for _, v in f), max(v for _, v in b); i = next((i for i in range(len(b)) if b[i][1] == m == b[(i + 1) % len(b)][1]), None)
        if i is not None and F > m: b = b[:i + 1] + [(b[i][0], F + 2), (b[(i + 1) % len(b)][0], F + 2)] + b[i + 1:]
    o = []
    for m in ((1, -1) if espejo else (1,)):
        q = {a: c for a, c in (('f', f), ('s_', s_), ('b', b)) if c}; q = {a: [(u * (m if a != 's_' else 1), v) for u, v in c] for a, c in q.items()}; H = max(v for c in q.values() for _, v in c) + 14
        if H > p.L.m.shape[0]: H = p.L.m.shape[0]
        V = Vistas(p.L, H, ('#808080',)).parte(**q, fondo=fondo, suave=suave, todo=True); v = Volumen(V, p.R, prof=prof, **{**dict(grosor=0, eje='fila', tufos=False, abre=2, liso=2, mete=.2), **k}); t = v.pieza(caras, name); t.W = campo.w(t.V) if campo else np.tile(wb((hueso, 1)), (len(t.V), 1)); t.nitidez = 5; p.ps.append(t); o.append(t)
    return o if espejo else o[0]
def cae(p, k=.85):  # pesos de falda: cadera arriba, muslo y pantorrilla abajo, repartidos a izquierda y derecha
    hy, ky = p.J['thigh_l'][1], p.J['calf_l'][1]
    def w(P):
        x, y = P[:, 0], P[:, 1]; l = np.clip(.5 + x / .16, 0, 1); l = l * l * (3 - 2 * l); t = np.clip((hy + .02 - y) / .22, 0, 1) * k; c = np.clip((ky + .06 - y) / .12, 0, 1); W = np.zeros((len(P), len(BONES))); W[:, 0] = 1 - t; W[:, B['thigh_l']] = t * (1 - c) * l; W[:, B['thigh_r']] = t * (1 - c) * (1 - l); W[:, B['calf_l']] = t * c * l; W[:, B['calf_r']] = t * c * (1 - l); return W
    return w
def falda(p, filas, arriba, abajo, forro, abierta=None, e=2.2, faces=700, name='falda', views='fsb', quita=(), delante=False, liso=2., **k):
    """filas=[(y, medio ancho, x atrás, x delante)]. abierta: z (px de lámina) a partir de la cual no hay tela (por detrás, o por delante)."""
    R = np.array([(p.y(y), -w * p.k, w * p.k, p.z(a), p.z(b)) for y, w, a, b in filas]); T = Pila(*R.T, e=e, pesos=cae(p), liso=liso); a, b = p.caja(max(f[1] for f in filas) + 12, arriba - 14, abajo + 14); c = [plano((0, p.y(arriba), 0), (0, 1, 0)), plano((0, p.y(abajo), 0), (0, -1, 0))]
    if callable(abierta): c.append(abierta)
    elif abierta is not None: c.append(plano((0, 0, p.z(abierta)), (0, 0, 1 if delante else -1)))
    q = malla(T, a, b, faces, name=name, forro=forro, cortes=c); q.tope = (p.y(abajo - 7), p.y(arriba + 5)); q.pila = T; return p.add(q, views, quita, **k)
def pantalon(p, tronco, perneras, arriba, abajo, forro, faces=1100, quita=(), k=.012, name='pantalon', hasta=None, **kw):
    """tronco: argumentos de Persona.tronco; perneras: filas de Persona.pernera."""
    T = p.tronco(**tronco); P = [p.pernera(d, perneras) for d in 'lr']; U = Union([T] + P, k); a, b = p.caja(150, arriba - 12, abajo + 14); q = malla(U, a, b, faces, name=name, forro=forro, cortes=[plano((0, p.y(arriba), 0), (0, 1, 0)), plano((0, p.y(abajo), 0), (0, -1, 0))]); q.tope = (p.y((hasta or abajo) - 5), 9); p.add(q, 'fsb', quita, **kw); p.pel = T; p.per = P; return U
def larga(p0, ts, tope=99, tdentro=.8):  # radios medidos de una manga larga
    return lambda p, d: [(-.05, p0, p0), (.12, p0, p0)] + [(t, a, min(b, tope) if t < tdentro else b) for t, a, b in p.medir(d, ts)]
def tirante(p, campo, pts, w, th, color, sep=0, hueso=None, n=30):  # correa por puntos en px (x, y, z) apoyada en la superficie
    return [p.cinta([p.P(p.cx + a * m, b, p.sx + c) for a, b, c in pts], w * p.k, th * p.k, color, None, hueso, campo, n=n, sep=sep * p.k) for m in (1, -1)]
FINO = [(.5, 23), (1, 22), (1.4, 20.5), (1.75, 17), (1.93, 15.5)]
RECIO = [(.5, 25), (1, 24), (1.4, 23), (1.75, 19), (1.93, 17.5)]
def junto(p, campo, x, y, z): return proyecta(campo.d, np.array([p.P(p.cx + x, y, p.sx + z)]), 8)[0]

def abrigo(p):  # pesos de una prenda entera: tronco por arriba, falda por abajo
    c = cae(p); hy = p.J['thigh_l'][1]
    def w(P): a = np.clip((P[:, 1] - hy - .02) / .04, 0, 1)[:, None]; return p.espina(P) * a + c(P) * (1 - a)
    return w
def mangota(p, pts, corte, h=(24, 8), largo=150, r=.012, ymax=999, dz=2):
    """Mangas de kimono: contorno de frente (lado izquierdo) con grosor que se afina al colgar. corte = dos puntos de la boca. Devuelve campos y cortes."""
    o, cs = [], []
    for d, m in (('l', 1), ('r', -1)):
        pl = Poligono(p, [(a * m, b) for a, b in pts], suave=2.5); u, e, w_ = (p.J[f'{b}_{d}'] for b in ('upperarm', 'lowerarm', 'hand')); ax = np.array([u, e, w_])
        def px(P, m=m, ax=ax):
            x = P[:, 0] * m; ya = np.interp(x, ax[:, 0] * m, ax[:, 1]); za = np.interp(x, ax[:, 0] * m, ax[:, 2]); return x, (ya - P[:, 1]) / p.k, za
        def f(P, pl=pl, px=px): _, c, za = px(P); t = np.clip((c - 8) / largo, 0, 1); return blando(pl(P), np.abs(P[:, 2] - za - dz * p.k) - (h[0] + (h[1] - h[0]) * t) * p.k, r)
        def w(P, px=px, d=d, u=u, e=e, w_=w_):
            x, c, _ = px(P); t = np.where((P - e) @ (w_ - e) > 0, 1 + ((P - e) @ (w_ - e)) / ((w_ - e) @ (w_ - e)), ((P - u) @ (e - u)) / ((e - u) @ (e - u))); k = np.clip((t - .8) / .4, 0, 1); k = k * k * (3 - 2 * k); b = np.clip(.12 - t, 0, .4); g = np.clip((c - 26) / 70, 0, 1) * np.clip((x / p.k - ax[0, 0] * (1 if ax[0, 0] > 0 else -1) / p.k + 10) / 30, 0, 1); W = np.zeros((len(P), len(BONES))); W[:, B[f'upperarm_{d}']] = (1 - k) * (1 - b); W[:, B[f'lowerarm_{d}']] = k; W[:, B[f'clavicle_{d}']] = b * (1 - k); W *= (1 - g)[:, None]; W[:, B[f'manga_{d}']] += g; return W / W.sum(1, keepdims=True)
        a, b = (np.array(q, float) for q in corte); t = b - a; n = nr(np.array([-t[1] * -1, 0]) + np.array([0, -t[0]])); n = n if n[0] > 0 else -n; c = np.array([(a + b)[0] / 2 * m * p.k, p.y((a + b)[1] / 2), 0]); no = np.array([n[0] * m, -n[1], 0]); yl, xl = p.y(ymax), (min(a[0], b[0]) - 40) * p.k
        o.append(Campo(f, w)); cs.append(plano(c, no, lambda P, m=m, yl=yl, xl=xl: (P[:, 1] > yl) & (P[:, 0] * m > xl)))
    return o, cs
def kimono(p, hw, zt, bajo, hombro, z, r, cuello, pts, corte, forro, faces=1200, h=(24, 8), largo=150, ymax=999, quita=(), k=(.03, .02, .02), x=None, **kw):
    T = p.tronco(hw[0][0], bajo + 14, hw=hw, z=zt); C = p.canesu(hombro, z, r); p.tr = T; M, cs = mangota(p, pts, corte, h, largo, ymax=ymax); U = Union([T, C] + M, list(k)); xm = max(q[0] for q in pts) + 14; ym = max(max(q[1] for q in pts), bajo) + 14; a, b = p.caja(xm, hombro[0][1] - 8, ym); q = malla(U, a, b, faces, name='kimono', forro=forro, cortes=[plano((0, p.y(bajo), 0), (0, -1, 0), lambda P: np.abs(P[:, 0]) < (max(v[1] for v in hw) + 4) * p.k), p.boca_cuello(*cuello[:5], **(cuello[5] if len(cuello) > 5 else {}))] + cs); p.cam = U; p.mangas_ = M; return p.add(q, 'fsb', quita, **{'lado': .5, **kw})
