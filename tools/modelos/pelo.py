"""Pelo: una masa lisa que envuelve el cráneo y mechones largos que nacen en la coronilla, siguen esa masa y sueltan la punta."""
from rostro import *
from prendas import cr
def orient(p, c=None):  # caras hacia fuera respecto al eje de la pieza
    return p
class Melena:
    """rh=[(|acimut|, radio)], arriba/abajo: radios verticales, todo en píxeles de la lámina, alrededor de (y, x de perfil)."""
    def __init__(s, L, cx, sx, y, z, el0=-25, dentro=3, abre=9, p=2.3, seed=1, el1=(-25, -20, -25), topes=None):
        """Mide el volumen del pelo en las siluetas de frente y perfil: radio desde (y, z) para cada elevación. el1: elevación mínima fiable
        (lados, delante, detrás); por debajo se mantiene el radio horizontal. abre: tamaño de las puntas que no cuentan como volumen."""
        from scipy.ndimage import binary_opening
        s.L = L; s.k = L.k; s.c = np.array([0, L.y(y), (z - sx) * L.k]); s.p = p; E = s.E = np.arange(-90, 91, 3.); yy, xx = np.mgrid[-abre:abre + 1, -abre:abre + 1]; m = binary_opening(L.m[:int(y) + 150], xx ** 2 + yy ** 2 <= abre ** 2)
        def ray(x0, sg):
            o = []
            for e in np.radians(E): t = np.arange(20, 160, .5); X = np.round(x0 + sg * np.cos(e) * t).astype(int).clip(0, m.shape[1] - 1); Y = np.round(y - np.sin(e) * t).astype(int).clip(0, m.shape[0] - 1); q = np.nonzero(~m[Y, X] | (y - np.sin(e) * t < 0))[0]; o.append(t[q[0]] if len(q) else 160)
            return np.array(o)
        def limpio(r, lo, tope=None):
            r = r.copy(); i = E < lo; h = (r * np.cos(np.radians(E)))[~i][:3].mean(); r[i] = h / np.maximum(np.cos(np.radians(E[i])), .5); r = np.minimum(r, tope or 999); return gf(r, 1.6, mode='nearest') - dentro
        t = topes or (None,) * 3; s.Rx = limpio((ray(cx, 1) + ray(cx, -1)) / 2, el1[0], t[0]); s.Rf = limpio(ray(z, 1), el1[1], t[1]); s.Rb = limpio(ray(z, -1), el1[2], t[2]); a = (s.Rx[-1] + s.Rf[-1] + s.Rb[-1]) / 3; w = np.clip((E - 60) / 30, 0, 1); s.Rx, s.Rf, s.Rb = (q * (1 - w) + a * w for q in (s.Rx, s.Rf, s.Rb)); s.r = np.random.default_rng(seed); s.L_ = []; s.y0 = y; s.z0 = z; s.sx = sx
    def dir(s, az, el): a, e = np.radians(az), np.radians(el); return np.array([np.sin(a) * np.cos(e), np.sin(e), np.cos(a) * np.cos(e)])
    def radio(s, az, el):
        if el > 90: az, el = az + 180, 180 - el
        a = np.radians(az); I = lambda q: np.interp(el, s.E, q); z = I(s.Rf if np.cos(a) > 0 else s.Rb); return ((abs(np.sin(a)) / I(s.Rx)) ** s.p + (abs(np.cos(a)) / z) ** s.p) ** (-1 / s.p)
    def pt(s, az, el, h=0): return s.c + s.dir(az, el) * (s.radio(az, el) + h) * s.k
    def px(s, x, y, z): return np.array([x * s.k, s.L.y(y), (z - s.sx) * s.k])  # x desde el eje, y e z en píxeles de la lámina
    def casco(s, borde, grosor=9, n=44, m=12):
        """Masa base: de la coronilla a la línea borde=[(|acimut|, elevación)], con el canto vuelto hacia el cráneo."""
        f = Pch([a for a, _ in borde], [b for _, b in borde]); R = []; A = np.arange(n) / n * 360; lo = np.array([float(f(abs((a + 180) % 360 - 180))) for a in A])
        for t in np.linspace(0, 1, m): R.append(np.array([s.pt(a, 86 + (l - 86) * t, -1.5) for a, l in zip(A, lo)]))
        R.append(np.array([s.pt(a, l - 3, -1.5 - grosor * .5) for a, l in zip(A, lo)])); R.append(np.array([s.pt(a, l + 1, -1.5 - grosor) for a, l in zip(A, lo)])); q = loft(R, (True, False), 'casco'); q.V[-1] = s.pt(0, 90, -1.5); q.nm = q.normals(); return q
    def mechon(s, pts, w, th=.22, n=11, shade=0, tip=.03, base=.5, cae=.5, curva=.10, m=5, mezcla=.6, bone='head', up=None):
        """pts: (acimut, elevación, separación en px) o puntos xyz. w: medio ancho en px. cae: dónde empieza a afilarse."""
        P = np.array([p if isinstance(p, np.ndarray) else s.pt(*p) for p in pts]); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1) ** .6)]; t0 = d / d[-1]; T = 1 - (1 - np.linspace(0, 1, n)) ** 1.35; C = np.stack([cr(t0, P[:, i], T) for i in range(3)], 1); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1)[:, None] + 1e-9
        O = np.tile(np.array(up, float), (n, 1)) if up is not None else C - s.c - np.array([0, -8 * s.k, 0]); O = O - (O * D).sum(1)[:, None] * D; O /= np.linalg.norm(O, axis=1)[:, None] + 1e-9; Sd = np.cross(D, O); w = w * s.k; R = []; g = np.arange(m) / m * 2 * np.pi
        for i, t in enumerate(T):
            k = np.interp(t, [0, .10, .3, cae, cae + (1 - cae) * .55, 1], [base * .6, base, .92, 1, .60, tip]); a = w * k; b = w * th * min(1, k * 1.3); x = np.sin(g); c = np.cos(g); R.append(C[i] + np.outer(x * a, Sd[i]) + np.outer(np.where(c > 0, c, c * .35) * b - x ** 2 * a * curva * 2, O[i]))
        p = loft(R[::-1]); p.lock = (np.repeat(T[::-1], m).tolist() + [1, 0], (list(g / (2 * np.pi)) * n) + [0, 0], shade); nn = p.normals(); e = p.V - s.c + np.array([0, 10 * s.k, 0]); e /= np.linalg.norm(e, axis=1)[:, None]; face = (nn * e).sum(1) > -.1; nn = np.where(face[:, None], nn * (1 - mezcla) + e * mezcla, nn); p.nm = nn / np.linalg.norm(nn, axis=1)[:, None]; w_ = np.zeros(len(BONES)); w_[B[bone]] = 1; p.bone = w_; s.L_.append(p); return p
def revuelto(M, n=30, a0=62, largo=((0, -42), (50, -36), (75, -14), (118, 0)), alto=26, w=12, vuelo=1.0, sg=None, raiz=.5, jit=1.0):
    """Melena corta y despeinada: cada mechón acaba a una altura distinta entre el borde y la capa alta, con la punta vuelta hacia fuera."""
    r = M.r; f = Pch([a for a, _ in largo], [b for _, b in largo]); A = np.linspace(a0, 360 - a0, n); q = (np.arange(n) * .618) % 1
    for i in np.argsort(-q)[::-1]:
        a = A[i] + r.uniform(-3, 3) * jit; d = np.sign(a - 180.01) if sg is None else sg; lo = float(f(abs(a - 180))); h = q[i]; e = lo + (alto - lo) * max(0, h * 1.25 - .25) + r.uniform(-3, 3) * jit; o = 1 + 5 * h; v = vuelo * r.uniform(.7, 1.3) * (.35 if 180 - abs(a - 180) < 88 else 1); M.mechon([(180 + (a - 180) * raiz, 74, o * .5), (180 + (a - 180) * .92, 50, o), (a, e + (50 - e) * .5, o + 1), (a + 3 * d, e + (50 - e) * .16, o + 2), (a + 10 * d * v, e - 1, o + 5 * v), (a + 21 * d * v, e + 3 * v, o + 13 * v)], w * r.uniform(.85, 1.15), n=12)
def flequillo(M, filas, sube=0):
    """filas: (acimut raíz, acimut punta, elevación punta, medio ancho)."""
    for a0, a1, e1, w in filas: g = 1 if a1 > a0 else -1; M.mechon([(a0, 68 + sube, 0), (a0 * .7 + a1 * .3, 54 + sube * .6, 3), (a0 * .25 + a1 * .75, 34, 3), (a1, 16 + e1 * .4, 0), (a1 + 4 * g, e1, -6)], w, n=9, cae=.55)
def tira(col, w=96, h=92):
    """Textura del mechón: brillo en banda, puntas más oscuras y un filo de sombra a cada lado (u: contorno, v: raíz→punta)."""
    hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float); h0, h1, h2, h3 = (hx(c) for c in col); X, Y = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); a = X * 2 * np.pi; sd = np.sin(a); c = np.repeat(h0[None, None], h, 0).repeat(w, 1); band = np.abs(Y - .30 - .035 * np.sin(sd * 9)) < .045 + .03 * np.cos(sd * 5); c[band & (np.abs(sd) < .8)] = h1; m = np.clip((Y - .72) / .28, 0, 1)[..., None]; c = c * (1 - m * .55) + h2 * m * .55; c[np.cos(a) < -.3] = h2; c[np.abs(sd) > .96] = h2 * .75 + h3 * .25; return c
