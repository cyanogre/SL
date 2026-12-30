"""Cabeza de anime como superficie lisa: cada corte horizontal sale del contorno frontal y del perfil de la lámina."""
from modelo import *
from scipy.interpolate import PchipInterpolator as Pch
from scipy.ndimage import gaussian_filter1d as gf
XF = [0, .045, .095, .15, .22, .31, .42, .54, .66, .77, .87, .945, .988]  # columnas de media cara (x/ancho)
RT = [4, 20, 38, 56, 74, 92, 110, 128, 146, 163]  # columnas traseras (grados desde el lateral)
def sup(x, e): return (1 - np.clip(np.abs(x), 0, 1) ** e) ** (1 / e)
class Rostro:
    """Medidas en píxeles: cont=[(y, medio ancho)] de la barbilla a los ojos, perfil=[(y, x)] del perfil sin nariz marcada aparte."""
    def __init__(s, L, cx, sx, eye, chin, cont, perfil, mand, oreja, top, nuca=None, nariz=(3.4, 5.2), crane=1.05, socket=2.2, mejilla=1.0, ef=2.75, plano=38):
        s.L = L; s.cx = cx; s.sx = sx; e = chin - eye; W_ = cont[-1][1]; py = np.array([p[0] for p in perfil], float); px = np.array([p[1] for p in perfil], float); fy = eye + (py - eye) * np.where(py > eye, (chin - eye) / (py.max() - eye), 1); s.t = lambda y: (chin - np.asarray(y, float)) / e
        T = s.t(fy); o = np.argsort(T); T, px = T[o], px[o]; nas = np.interp(1.0, T, px)
        # perfil base (sin nariz) y resalte de la nariz
        i = px.argmax(); below = T < T[i] - .05; tn = T[i]; sub = tn - .125; base = [(t, x) for t, x in zip(T, px) if t < sub or t > .97]; tb = np.array([b[0] for b in base]); xb = np.array([b[1] for b in base]); fB0 = Pch(tb, xb); fP = Pch(T, px); s.nose = lambda t: np.clip(fP(np.clip(t, T[0], T[-1])) - fB0(np.clip(t, tb[0], tb[-1])), 0, None); tt = np.linspace(tb[0], tb[-1], 200); xs_ = gf(fB0(tt), 200 * .075 / (tb[-1] - tb[0]), mode='nearest'); fB = Pch(tt, np.where(tt < .1, fB0(tt) + (xs_ - fB0(tt)) * np.clip(tt / .1, 0, 1), xs_)); s.labio = lambda t: fB0(np.clip(t, tb[0], tb[-1])) - fB(np.clip(t, tb[0], tb[-1])); s.tn = tn
        tc = np.array([s.t(c[0]) for c in cont]); w = Pch(tc, [c[1] for c in cont]); s.w0 = W_; mt = np.array([s.t(m[1]) for m in mand]); mx = np.array([m[0] for m in mand], float); back = nuca or nas - 2.85 * W_; ear = mand[-1]
        t0 = 1.18; Tb = np.concatenate([mt, [mt[-1] + .10, mt[-1] + .25, max(.92, mt[-1] + .4), t0]]); Xb = np.concatenate([mx, [ear[0] - 16, ear[0] - 33, back + 5, back]]); bB = Pch(Tb, Xb); cz = Pch([0, .12, .3, .6, 1, t0], [px[0] - 3, px[0] - 9, nas - plano + 6, nas - plano + 1, nas - plano, nas - plano - 2]); H = s.t(top) - t0
        rows = list(np.r_[.006, .022, .05, .085, .125, .17, .215, .26, .305, .35, .395, .44, .48, .52, .56, .6, .64, .68, .72, .77, .82, .88, .95, 1.03, 1.11, t0]); K = 13; sk = [(t0 + H * np.sin(a), a) for a in np.linspace(0, np.pi / 2, K + 1)[1:-1]]; R = []; s.rows = []
        def fila(t, a=None):
            if a is None: wd = float(w(np.clip(t, tc[0], tc[-1]))); f = float(fB(np.clip(t, tb[0], tb[-1]))); b = float(bB(np.clip(t, Tb[0], Tb[-1]))); c = float(cz(t)); wd *= 1 + (crane - 1) * np.clip((t - 1) / (t0 - 1), 0, 1) * .5
            else:
                q = np.sin(a); r = (1 - q ** 2.25) ** (1 / 2.05); wd = W_ * (1 + (crane - 1) * (.5 + .5 * np.sin(min(1, q * 1.7) * np.pi / 2))) * r; f0 = float(fB(min(t0, tb[-1]))); c0 = float(cz(t0)); c = c0 - 4 * q; f = c + (f0 - c0 + 1) * (1 - q ** 2.7) ** (1 / 2.2); b = c - (c0 - back) * (1 - q ** 2.5) ** (1 / 2.1)
            c = min(max(c, b + (f - b) * .25), b + (f - b) * .8); xs = np.array(XF); X = np.concatenate([xs * wd]); Z = c + (f - c) * sup(xs, ef if t > .3 else 2.0 + (ef - 2) * t / .3); g = np.radians(RT); Xr = np.cos(g) ** (2 / 2.1) * wd if False else np.abs(np.cos(np.radians(np.array(RT) * .5 + 0))) * 0 + wd * np.cos(np.radians(np.linspace(0, 90, len(RT) + 2)[1:-1])) ** .96; Zr = c - (c - b) * np.sin(np.radians(np.linspace(0, 90, len(RT) + 2)[1:-1])) ** .96
            X = np.r_[X, wd, Xr, 0]; Z = np.r_[Z, c, Zr, b]; return X, Z, wd, f, c
        for t, a in [(t, None) for t in rows] + sk:
            X, Z, wd, f, c = fila(t, a); fr = np.clip((Z - c) / max(f - c, 1e-3), 0, 1)
            if a is None:
                sn = np.interp(t, [tn - .16, tn - .08, tn, tn + .12, .95], [nariz[1] * 1.0, nariz[1] * 1.12, nariz[1] * .95, nariz[0] * 1.05, nariz[0]]); Z = Z + (Z > c) * (s.nose(t) * np.exp(-(X / sn) ** 2) + s.labio(t) * np.exp(-(X / (.24 * W_)) ** 2) - socket * np.exp(-((X - .57 * W_) / (.27 * W_)) ** 2 - ((t - .98) / .17) ** 2) + mejilla * np.exp(-((X - .56 * W_) / (.3 * W_)) ** 2 - ((t - .56) / .16) ** 2)) * np.clip(fr * 3, 0, 1)
            y = chin - t * e; h = np.stack([X * L.k, np.full(len(X), L.y(y)), (Z - sx) * L.k], 1); m = h[1:-1][::-1].copy(); m[:, 0] *= -1; R.append(np.r_[h, m])
        R = np.array(R)[::-1]; p = s.piel = loft(R, name='cabeza'); m, n = R.shape[:2]; p.V[-2] = [0, L.y(top), R[0][:, 2].mean()]; p.V[-1] = R[-1].mean(0) - [0, .001, 0]; s.grid = (m, n); s.R = R; p.smooth(1, .4, pin=False, keep=True); s.arco()
        s.top = L.y(top); s.W = W_ * L.k; s.oreja_ = oreja; s.chin = chin; s.eye = eye; s.e = e
        p.W = np.zeros((len(p.V), len(BONES))); p.W[:, B['head']] = 1
    def arco(s):  # u: distancia recorrida sobre la piel desde el eje de la cara, para que ojos y boca no se estiren al girar
        m, n = s.grid; v = s.piel.V[:m * n].reshape(m, n, 3); d = np.linalg.norm(np.diff(np.concatenate([v, v[:, :1]], 1), axis=1), axis=2); a = np.concatenate([np.zeros((m, 1)), np.cumsum(d, 1)], 1); tot = a[:, -1:]; a = a[:, :-1]; a = np.where(np.arange(n) > n // 2, a - tot, a); s.u = np.r_[a.ravel(), 9, 9]; s.nx = n
    def orejas(s):
        """Oreja con hélice, concha hundida y lóbulo; devuelve (piel, concha) para cada lado."""
        L = s.L; ex, ey, h = s.oreja_; o = []; n = 20; g = np.arange(n) / n * 2 * np.pi; tr = BVHTree.FromPolygons([Vector(v) for v in s.piel.V], s.piel.F)
        yy = np.cos(g); xx = np.sin(g) * np.interp(yy, [-1, -.5, .3, 1], [.62, .74, 1.0, .9]) * .62; H = h / 2 * L.k
        for m in (1, -1):
            c = np.array([0, L.y(ey), (ex - s.sx) * L.k]); hit = tr.ray_cast(Vector((m * .4, c[1], c[2] + .10 * h * L.k)), Vector((-m, 0, 0)))[0]; c[0] = hit[0] if hit else m * s.W; a = np.radians(30); b = np.array([m * np.sin(a), 0, -np.cos(a)]); up = np.array([m * .10, .985, -.12]); up /= np.linalg.norm(up); nr = np.cross(up, b) * m; nr /= np.linalg.norm(nr); nr = nr if nr[0] * m > 0 else -nr; c = c + b * H * .42 + nr * H * .02; R = []
            for r, d in ((.62, -.30), (.95, -.22), (1.06, -.04), (1.04, .10), (.92, .17), (.78, .12), (.68, .0)): R.append(c + np.outer(xx * r, b) * H + np.outer(yy * r, up) * H + nr * d * H)
            q = loft(R, (False, False)); fl = np.dot(np.cross(q.V[1] - q.V[0], q.V[n] - q.V[0]), nr); 
            C = [c + np.outer(xx * r - .02, b) * H + np.outer(yy * r, up) * H + nr * d * H for r, d in ((.70, .03), (.5, -.10), (.2, -.12))]; q2 = loft(C, (False, True))
            for w in (q, q2):
                f = w.F[2 * n if len(w.F) > 3 * n else 0]; ce = w.V.mean(0); N_ = np.cross(w.V[f[1]] - w.V[f[0]], w.V[f[2]] - w.V[f[0]]); ref = (w.V[list(f)].mean(0) - ce) if w is q else nr
                if N_ @ ref < 0: w.F = [t[::-1] for t in w.F]
                w.W = np.zeros((len(w.V), len(BONES))); w.W[:, B['head']] = 1
            o.append((q, q2))
        return o
