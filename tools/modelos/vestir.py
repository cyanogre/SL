"""Constructor de personajes: ficha de medidas en píxeles → cuerpo, cara, pelo, ropa y calzado."""
from tela import *
S = os.environ.get('LAMINAS', '/tmp/claude-0/s/013373170184/scratchpad/m/')
hexa = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
class Persona:
    def __init__(s, id, cx, sx, eye, chin, top, cont, perfil, mand, oreja, sh, el, wr, kn, tip, hip, knee, ank, pie, heel, toe, cuello, sexo='female', edad='young', musculo='average', peso='average', extra=(), radial={}, piel='#ffcc99', sombra='#e2a271', bx=None, mas={}, **k):
        s.id = id; L = s.L = Lamina(S + id + '/turn.png', sx=sx, cx=cx, bx=bx); s.cx = cx; s.sx = sx; s.k = L.k; s.chin = chin; L.piel = hexa(k['piel_']) if 'piel_' in k else None; s.eye = eye; s.pie = pie; s.boca = k.get('boca'); s.cont = cont; s.perfil = perfil; s.heel = heel; s.toe = toe; s.col = dict(piel=piel, sombra=sombra); s.pielauto(piel, sombra, cx); s.ps = []; s.planas = []; s.cuello = cuello; s.o = k
        s.R = Rostro(L, cx, sx, eye, chin, cont, perfil, mand, oreja, top, **mas); V = body(sexo, edad, musculo, peso, extra) * .111; P = s.P; mid = lambda p: (lambda r: (r[0] + r[1]) / 2 / L.k + sx)(L.row('s', L.y(p), None, None, .02)); py = hip[1] - 15; nk = cuello[0][1]; nb = cuello[-1][1]
        J = {'pelvis': P(cx, py, mid(py)), 'spine_01': P(cx, py - 40, mid(py - 40)), 'spine_02': P(cx, py - 85, mid(py - 85)), 'spine_03': P(cx, sh[1] + 68, mid(sh[1] + 68)), 'neck_01': P(cx, chin + 27, nb), 'head': P(cx, chin - 12, nk), 'headtop': P(cx, top, nk)}; az = nb + 3
        for d, m in (('l', 1), ('r', -1)):
            q = lambda p, z: P(cx + (p[0] - cx) * m, p[1], z); J.update({f'clavicle_{d}': q((cx + 12, sh[1] - 10), az + 5), f'upperarm_{d}': q(sh, az), f'lowerarm_{d}': q(el, az), f'hand_{d}': q(wr, az + 4), f'fingers_{d}': q(kn, az + 6), f'tip_{d}': q(tip, az + 8), f'thigh_{d}': q(hip, mid(hip[1])), f'calf_{d}': q(knee, mid(knee[1])), f'foot_{d}': q(ank, mid(ank[1]) if ank[1] < 912 else heel + 42), f'ball_{d}': q((pie, 962), toe - 50), f'toe_{d}': q((pie, 966), toe - 14), f'manga_{d}': q((el[0] * .45 + wr[0] * .55, el[1] * .45 + wr[1] * .55), az)})
        J['pelo_a'] = J['pelo_b'] = J['head']; s.J = J; s.V = refit(V, J, dict(dict(neck=.88, upperarm=.85), **radial)); s.dom = W[:, :24].argmax(1); s.cuer = np.arange(len(V)) < 13380; s.bf = [tuple(q) for q in F[G == 'body']]
    def pielauto(s, piel, sombra, cx):
        from ojos import piel_de
        c = piel_de(s.L, cx, s.eye - 20, s.chin - 4); h = lambda c: '#%02x%02x%02x' % tuple(int(v) for v in np.clip(c, 0, 255)); s.col = dict(piel=h(c), sombra=h(c * [.90, .76, .66]))
    def P(s, px, py, sx): return np.array([(px - s.cx) * s.k, s.L.y(py), (sx - s.sx) * s.k])
    def y(s, p): return s.L.y(p)
    def z(s, p): return (np.asarray(p, float) - s.sx) * s.k
    def isin(s, *b): return np.isin(s.dom, [B[x] for x in b])
    def espina(s, P):  # pesos del tronco según la altura
        b = ['pelvis', 'spine_01', 'spine_02', 'spine_03']; ys = np.array([s.J[q][1] for q in b]) + np.array([.02, .02, .03, .03]); y = P[:, 1]; w = np.zeros((len(P), len(BONES))); 
        for i, q in enumerate(b): e = np.zeros(4); e[i] = 1; w[:, B[q]] = np.interp(y, ys, e)
        return w
    # --- piel
    def miembros(s, brazos=(.62, 1.93), piernas=None, calc=None):
        """Brazos y piernas anatómicos ajustados a la silueta. calc: fila donde empieza el calcetín."""
        L = s.L; V = s.V; arm = lambda d: s.isin(f'lowerarm_{d}', f'upperarm_{d}', f'hand_{d}') & s.cuer
        for d, m in (('l', 1), ('r', -1)):
            if brazos: V = brazo(V, W, L, *(s.J[f'{b}_{d}'] for b in ('upperarm', 'lowerarm', 'hand')), arm(d), brazos)
            if piernas: V = pierna_lisa(V, L, s.isin(f'thigh_{d}', f'calf_{d}', f'foot_{d}') & s.cuer & (V[:, 1] < s.y(piernas[0] - 40)) & (V[:, 1] > s.y(piernas[1]) - .05), s.y(piernas[1]), s.y(piernas[0] + 8), m)
        c = Pieza(V[:13380], s.bf); c.W = W[:13380]; y = c.V[:, 1]; ab = c.W[:, [B[b] for b in ('upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r')]].sum(1) > .6; c.smooth(4, .5, w=(ab | (y < s.y(500)) & (y > s.y(890))) * 1., pin=False, keep=True); s.V[:13380] = c.V; nn = c.normals(); o = []
        am = c.W[:, [B[f'{b}_{d}'] for b in ('upperarm', 'lowerarm', 'hand', 'fingers') for d in 'lr']].sum(1) > .5
        def parte(sel, name, dec):
            f = [q for q in s.bf if sel[list(q)].all()]; ids = sorted({i for q in f for i in q}); mp = {i: k for k, i in enumerate(ids)}; p = Pieza(c.V[ids], [[mp[i] for i in q] for q in f], name); q = decimar(Pieza(p.V, p.F, name), dec); t = BVHTree.FromPolygons([Vector(v) for v in p.V], p.F); q.nm = np.zeros((len(q.V), 3)); q.W = np.zeros((len(q.V), len(BONES))); gi = np.array(ids)
            for i, v in enumerate(q.V): co, no, fi, d_ = t.find_nearest(Vector(v)); g = gi[list(p.F[fi])]; w = 1 / (np.linalg.norm(c.V[g] - np.array(co), axis=1) + 1e-5); w /= w.sum(); q.nm[i] = nr(w @ nn[g]); q.W[i] = w @ c.W[g]
            return q
        if brazos:
            vis = brazos[0]; keep = am.copy()
            for d in 'lr':
                u, e, h_ = s.J[f'upperarm_{d}'], s.J[f'lowerarm_{d}'], s.J[f'hand_{d}']; lado_ = c.V[:, 0] * (1 if d == 'l' else -1) > 0
                if vis > 1: keep &= ~(lado_ & (1 + ((c.V - e) @ (h_ - e)) / ((h_ - e) @ (h_ - e)) < vis - .16)); continue
                t = ((c.V - u) @ (e - u)) / ((e - u) @ (e - u)); keep &= ~((c.V[:, 0] * (1 if d == 'l' else -1) > 0) & (t < vis - .22) & (np.abs(c.V[:, 0]) < abs(e[0])))
            q = parte(keep, 'brazos', .3); q.color = s.col['piel']; s.planas.append(q)
        if piernas:
            lg = c.W[:, [B[f'{b}_{d}'] for b in ('thigh', 'calf', 'foot') for d in 'lr']].sum(1) > .5; q = parte(lg & (y < s.y(piernas[0] - 36)) & (y > s.y(piernas[1]) - .03), 'piernas', .5); q.color = s.col['piel']
            if calc:
                r = Pieza(q.V, q.F, 'calcetin'); r.nm = q.nm; r.W = q.W; a = Pieza(q.V, q.F); f1 = [f for f in q.F if q.V[list(f), 1].max() > s.y(calc + 9)]; r = parte(lg & (y < s.y(calc) + .03) & (y > s.y(piernas[1]) - .03), 'calcetin', .6); r.V = r.V + r.nm * .003; b = r.bm(); wl = b.verts.layers.int.new('i'); b.verts.ensure_lookup_table()
                for i, v in enumerate(b.verts): v[wl] = i
                bmesh.ops.bisect_plane(b, geom=list(b.verts) + list(b.edges) + list(b.faces), dist=1e-6, plane_co=Vector((0, s.y(calc), 0)), plane_no=Vector((0, 1, 0)), clear_outer=True); tr = KD(r.V); r2 = Pieza([], []); r2.take(b); j = [tr(v) for v in r2.V]; r2.nm = r.nm[j]; r2.W = r.W[j]; r2.name = 'calcetin'; r2.views = 'fsb'; r2.tope = (s.y(piernas[1] - 12), s.y(calc + 5)); s.ps.append(r2); q.F = f1
            s.planas.append(q)
    def pelo(s, y1, colores, otros=(), fuera=(), partes=({},), caras=9000, tinta=78, lejos=9, barba=None, dentro=(), limpia=(), linea=(), claro=0, rojo=999, adornos=(), gorro=None, **k):
        """Pelo (y gorro) levantado de las tres siluetas; y1: última fila. partes: polígonos f, s_, b por vista, hueso y ajustes de Volumen."""
        from cabello import Vistas, Volumen, map_coordinates
        e = s.o['ojos']; nz = max(x for _, x in s.perfil) - s.sx; ey = s.eye; fuera = tuple(fuera) + tuple(('f', *q) for q in ((6, int(ey - 8), int(e['xe'] - 4), int(ey + e['abajo'] + 1)), (int(4 - e['xe']), int(ey - 8), -6, int(ey + e['abajo'] + 1)))) + (('s', int(nz - 30), int(ey - 7), int(nz), int(ey + e['abajo'])),); s.vis = Vistas(s.L, y1, colores, otros, fuera, tinta=tinta, lejos=lejos, dentro=dentro, limpia=limpia, linea=linea, claro=claro, rojo=rojo); s.cabs = []; vg = (); vols = []
        if gorro:  # pieza aparte, con su propia máscara de color; el pelo se recorta por debajo de su ala
            vg = []
            for g_ in (gorro if isinstance(gorro, (list, tuple)) else [gorro]):
                g_ = dict(g_); m = {a: g_.pop(a) for a in ('f', 's_', 'b') if a in g_}; ld, bj = g_.pop('lado', 0), g_.pop('bajo', None); Vg = Vistas(s.L, max(y for q in m.values() for _, y in q) + 14, colores).parte(**m, suave=g_.pop('suave', 1.6), todo=True); n = g_.pop('caras', 2600); vg.append(Volumen(Vg, s.R, **{**dict(grosor=0, eje='fila', tufos=False, abre=5, liso=2.5, mete=.4), **g_})); vg[-1].lado = ld; vg[-1].ladeado = bool(bj); q = vg[-1].pieza(n, 'gorro'); s.ps.append(q); s.cabs.append(q); H = Vg.H
                cu = s.vis.parte(**bj, todo=True) if bj else None  # sombrero ladeado: debajo hay pelo hasta donde diga «bajo»
                for v in 'fsb': s.vis.m[v][:H] |= Vg.m[v][:s.vis.H] & (cu.m[v][:H] if bj else True); s.vis.tex[v][:H] &= ~Vg.m[v][:s.vis.H]
        for q in partes:
            q = dict(q); m = {a: q.pop(a) for a in ('f', 's_', 'b', 'espejo', 'fondo') if a in q}; hue = q.pop('hueso', 'head'); ech = q.pop('echa', None); n = q.pop('caras', caras if not m or q.get('grosor', 1) else 2200); V = s.vis.parte(**m) if m else s.vis; v = Volumen(V, s.R, gorro=vg, **{**k, **q}); vols.append(v); p = v.pieza(n, hueso=hue); s.ps.append(p)
            if ech: d = np.interp(s.L.py(p.V[:, 1]), *zip(*ech)) * s.k if hasattr(ech[0], '__len__') else -np.maximum(s.y(ech[0]) - p.V[:, 1], 0) * ech[1]; p.sh = np.stack([0 * d, 0 * d, d], 1)  # (fila, caída) o [(fila, adelanto en px)…]
            s.cabs.append(p); s.vol = getattr(s, 'vol', v)
        s.cab = s.cabs[0]; h = s.R.piel; nn = h.normals(); x, y, z = h.V[:, 0] / s.k, s.L.sole - h.V[:, 1] / s.k, h.V[:, 2] / s.k; t = np.zeros(len(x)); ps = []  # cuero cabelludo: piel que en la lámina va cubierta
        for v, a, w in (('f', x, np.clip(nn[:, 2], 0, 1) ** 2), ('s', z, nn[:, 0] ** 2), ('b', -x, np.clip(-nn[:, 2], 0, 1) ** 2)): m_ = s.vis.m[v]; ok = y < len(m_) - 1; t += w * np.where(ok, m_[np.round(y).astype(int).clip(0, len(m_) - 1), np.round(a).astype(int) + s.vis.R], 0)
        s.cuero = (t / np.maximum((nn[:, [0, 2]] ** 2).sum(1), 1e-6) > .5) & (y < s.eye + 24) & ~((np.abs(x) < 39) & (y > s.eye - 48) & (z > 12) & ~s.vis.m['f'][np.round(y).astype(int).clip(0, len(s.vis.m['f']) - 1), np.round(x).astype(int) + s.vis.R]) | (y < s.R_top(8)); cae = lambda v: map_coordinates(v.F, [(x - v.U[0]) / v.h, (y - v.Y[0]) / v.h, (z - v.Z[0]) / v.h], order=1, mode='nearest'); s.cuero &= np.min([cae(v) for v in vols], 0) < 1.5; s.col['cuero'] = '#%02x%02x%02x' % tuple(int(v * .82) for v in hexa(colores[0]))
        if barba: b_ = dict(barba); V = Vistas(s.L, b_.pop('y1'), b_.pop('colores'), b_.pop('otros'), b_.pop('fuera', ()), tinta=70, claro=84).parte(f=b_.pop('f'), s_=b_.pop('s_')); v = Volumen(V, s.R, **{**dict(grosor=6.5, abre=6, liso=3, eje=20., corta=True), **b_}); s.barba = v.pieza(2600, 'barba'); s.ps.append(s.barba)
        for tipo, *q in adornos: getattr(s, tipo)(*q)
    def tira(s, color, pts, hueso='head', n=7, caras=None):
        """Tubo de color liso por puntos (x, y, z, radio) en píxeles: coleteros, mechones sueltos, horquillas, patillas de gafas."""
        q = np.array(pts, float); cer = np.allclose(q[0, :3], q[-1, :3]); t = np.linspace(0, len(q) - 1, max(9, (len(q) - 1) * 5 + 1)); from scipy.interpolate import CubicSpline
        C = CubicSpline(np.arange(len(q)), q, bc_type='periodic' if cer else 'natural')(t); C[:, 3] = np.maximum(C[:, 3], .25); P = np.stack([C[:, 0] * s.k, [s.y(v) for v in C[:, 1]], C[:, 2] * s.k], 1); D = nr(np.gradient(P, axis=0)); 
        if cer: D[0] = D[-1] = nr(P[1] - P[-2])
        u = nr(np.cross(D, [0.13, .2, 1.])); w = np.cross(D, u); a = np.arange(n) * 2 * np.pi / n; V = (P[:, None] + (np.cos(a)[None, :, None] * u[:, None] + np.sin(a)[None, :, None] * w[:, None]) * C[:, 3][:, None, None] * s.k).reshape(-1, 3); m = len(P); fs = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m - 1) for j in range(n)]
        if not cer: fs += [tuple(range(n))[::-1], tuple((m - 1) * n + j for j in range(n))]
        p = Pieza(V, fs, 'tira'); e = np.array([V[list(f)[:3]] for f in fs]); vol = (np.cross(e[:, 1] - e[:, 0], e[:, 2] - e[:, 0]) * (e[:, 0] - V.mean(0))).sum(); p.F = fs if vol > 0 else [f[::-1] for f in fs]; p.nm = p.normals(); p.W = np.zeros((len(V), len(BONES))); p.W[:, B[hueso]] = 1; p.color = color; s.planas.append(p); return p
    def aro(s, color, c, r, eje, g, hueso='head', m=12):
        """Coletero: aro de radio r (o par) y grosor g alrededor de c con el eje dado."""
        e = nr(np.array(eje, float)); u = nr(np.cross(e, [.1, .2, 1.])); w = np.cross(e, u); r = r if hasattr(r, '__len__') else (r, r); a = np.linspace(0, 2 * np.pi, m + 1); return s.tira(color, [(*(np.array(c) + u * np.cos(t) * r[0] + w * np.sin(t) * r[1]), g * (1 + .18 * (i % 2))) for i, t in enumerate(a)][:-1] + [(*(np.array(c) + u * r[0]), g)], hueso)
    def R_top(s, d): return s.L.sole - s.R.piel.V[:, 1].max() / s.k + d
    def cabeza(s):
        p = s.R.piel; p.nm = p.normals(); p.color = s.col['piel']; s.planas.append(p)
        for a, b in s.R.orejas(): a.color = s.col['piel']; b.color = s.col['sombra']; a.nm = a.normals(); b.nm = b.normals(); s.planas += [a, b]
    def escote(s, campo, y1, off=2.5, k=.018, cuello_e=2.05):
        """Cuello y base del pecho: tubo inclinado fundido con los hombros, justo por debajo de la ropa. cuello=[(y, z centro, medio ancho, medio fondo)] de arriba abajo."""
        c = s.cuello; Y = np.linspace(c[0][0], c[-1][0], 24); I = lambda j: np.interp(Y, [q[0] for q in c], [q[j] for q in c]); C = np.stack([np.zeros(24), [s.y(v) for v in Y], s.z(I(1))], 1); t = lambda u: np.stack([wb(('neck_01', 1)) * (1 - a) + wb(('head', 1)) * a for a in np.clip(1 - u * 2.6, 0, 1)]); T = Tubo(C, I(2) * s.k, I(2) * s.k, I(3) * s.k, e=cuello_e, pesos=t); s.tcuello = T; U = Union([Desp(campo, off * s.k + k * .22), T], k); lo = [-.15, s.y(y1), -.2]; hi = [.15, s.y(c[0][0]) + .01, .2]
        p = malla(U, lo, hi, 700, .008, 'escote', cortes=[plano((0, s.y(y1 - 6), 0), (0, -1, 0))]); p.color = s.col['piel']; del p.canto; s.planas.append(p); return p
    # --- ropa
    def tronco(s, y0, y1, hw=None, z=None, e=2.35, paso=6, grow=0, liso=1.8, clip=(-.16, .16)):
        """Pila medida: hw=[(y, medio ancho)] o silueta frontal; z=[(y, x atrás, x delante)] o perfil."""
        L = s.L; R = []
        for p in np.arange(y0, y1 + .1, paso):
            a = (np.interp(p, [q[0] for q in hw], [q[1] for q in hw]) * L.k,) if hw else None; f = (-a[0], a[0]) if a else L.row('f', L.y(p), *clip, 0); d = tuple(s.z(np.interp(p, [q[0] for q in z], [q[i] for q in z])) for i in (1, 2)) if z else L.row('s', L.y(p), None, None, .02); h = (f[1] - f[0]) / 2; R.append((L.y(p), -h - grow * L.k, h + grow * L.k, d[0] - grow * L.k, d[1] + grow * L.k))
        return Pila(*np.array(R).T, e=e, pesos=s.espina, liso=liso)
    def canesu(s, hombro, z, r, e=2.2):
        """Hombros: tubo de lado a lado; hombro=[(x, y del borde superior)], z=[(x, x atrás, x delante)], r=[(x, medio alto)] en px desde el eje."""
        xm = hombro[-1][0]; X = np.linspace(-xm, xm, 41); a = np.abs(X); I = lambda t, j=1: np.interp(a, [q[0] for q in t], [q[j] for q in t]); g = lambda v: gf(v, 2.2, mode='nearest'); top = g(I(hombro)); rv = g(I(r)); zb, zf = g(I(z, 1)), g(I(z, 2)); C = np.stack([X * s.k, [s.y(v) for v in top + rv], s.z((zb + zf) / 2)], 1)
        def w(u):
            x = (u * 2 - 1) * xm; q = np.clip((np.abs(x) - xm * .45) / (xm * .5), 0, 1) * .75; return np.stack([wb(('spine_03', 1 - v), ('clavicle_l' if p > 0 else 'clavicle_r', v)) for p, v in zip(x, q)])
        return Tubo(C, rv * s.k, rv * s.k, (zf - zb) / 2 * s.k, ref=(0, 0, 1), e=e, pesos=w)
    def manga(s, d, t1, r, rz=((0, 24), (2, 24)), t0=-.05, dz=0, n=30):
        """Manga hasta t1 (1 codo, 2 muñeca). r=[(t, radio fuera, radio dentro)] en px, o número de muestras medidas en la silueta desde t."""
        u, e, h = (s.J[f'{b}_{d}'] + [0, 0, dz * s.k] for b in ('upperarm', 'lowerarm', 'hand')); pt = lambda t: u + (e - u) * t if t < 1 else e + (h - e) * (t - 1); T = np.linspace(t0, t1 + .12, n); C = np.array([pt(t) for t in T])
        for _ in range(12): C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4
        m = 1 if d == 'l' else -1
        if callable(r): r = r(d)
        a = gf(np.interp(T, [q[0] for q in r], [q[1] for q in r]), 1.5, mode='nearest') * s.k; b = gf(np.interp(T, [q[0] for q in r], [q[2] for q in r]), 1.5, mode='nearest') * s.k; D = nr(np.gradient(C, axis=0)); N = np.cross(D, [0, 0, 1.]); out = N[:, 0] * m > 0; ra = np.where(out, a, b); rb = np.where(out, b, a)
        def w(q):
            t = t0 + q * (t1 + .12 - t0); k = np.clip((t - .82) / .36, 0, 1); k = k * k * (3 - 2 * k); c = np.clip(.12 - t, 0, .4); return np.stack([wb((f'upperarm_{d}', (1 - a) * (1 - b)), (f'lowerarm_{d}', a), (f'clavicle_{d}', b * (1 - a))) for a, b in zip(k, c)])
        s.tubos = getattr(s, 'tubos', {}); s.tubos[d] = Tubo(C, ra, rb, np.interp(T, [q[0] for q in rz], [q[1] for q in rz]) * s.k, e=2.1, pesos=w); return s.tubos[d]
    def medir(s, d, ts):  # radios de la silueta frontal alrededor del eje del brazo
        u, e, h = (s.J[f'{b}_{d}'] for b in ('upperarm', 'lowerarm', 'hand')); o = []
        for t in ts: a, b, k = (u, e, t) if t < 1 else (e, h, t - 1); q = a + (b - a) * k; D = nr((b - a)[:2]); n = np.array([D[1], -D[0]]) * (1 if d == 'l' else -1); n = n if n[0] * (1 if d == 'l' else -1) > 0 else -n; o.append((t, s.L.ray(q, n) / s.k, s.L.ray(q, -n) / s.k))
        return o
    def fin_manga(s, d, t): u, e, h = (s.J[f'{b}_{d}'] for b in ('upperarm', 'lowerarm', 'hand')); a, b, k = (u, e, t) if t <= 1 else (e, h, t - 1); return a + (b - a) * k, nr(b - a)
    def corte_manga(s, d, t, inc=0):
        c, n = s.fin_manga(d, t); m = 1 if d == 'l' else -1; T, tr = s.tubos[d], s.tr; return plano(c, n, lambda P: (P[:, 0] * m > 0) & (T.d(P) < tr.d(P) - .004) & ((P - c) @ n > -.06))
    def boca_cuello(s, yf, zf, yb, zb, ancho, e=2.1, pico=0, recta=False):
        """Escote: óvalo de medio ancho dado entre el punto delantero y el trasero; pico afila la parte delantera (cuello en V)."""
        a, b = s.P(s.cx, yf, zf), s.P(s.cx, yb, zb); c = (a + b) / 2; d = nr(a - b); h = np.linalg.norm(a - b) / 2; w = ancho * s.k; y = s.y(max(yf, yb) + 40)
        def g(P): q = P - c; u = q[:, 2] / (d[2] * h) if recta else q @ d / h; v = np.abs(q[:, 0]) / (w * (1 - pico * np.clip(u, 0, 1))); r = (np.abs(u) ** e + v ** e) ** (1 / e); return np.where(P[:, 1] > y, (r - 1) * min(w, h), 1.)
        return g
    def pernera(s, d, filas, e=2.2, rz=None, y0=None):
        """filas=[(y, x dentro, x fuera, x atrás, x delante)] en px desde el eje; None = medido en la silueta."""
        m = 1 if d == 'l' else -1; R = []
        for f in filas:
            y, a, b, zb, zf = (*f, None, None, None, None)[:5]; q = s.L.row('f', s.y(y), *((.002, .3) if m > 0 else (-.3, -.002))) if a is None else None; a, b = (sorted((abs(q[0]), abs(q[1]))) if q else (a * s.k, b * s.k)); z = s.L.row('s', s.y(y), None, None, 0) if zb is None else (s.z(zb), s.z(zf)); R.append((s.y(y), *sorted((a * m, b * m)), *z))
        hy, ky, ay = s.J['thigh_l'][1], s.J['calf_l'][1], s.J['foot_l'][1]
        def w(P): y = P[:, 1]; t = np.clip((hy + .03 - y) / .10, 0, 1); c = np.clip((ky + .06 - y) / .12, 0, 1); return np.stack([wb(('pelvis', 1 - a), (f'thigh_{d}', a * (1 - b)), (f'calf_{d}', a * b)) for a, b in zip(t, c)])
        return Pila(*np.array(R).T, e=e, pesos=w, liso=1.4)
    def add(s, p, views='fsb', quita=(), **k):
        p.views = views; p.quita = quita
        for a, b in k.items(): setattr(p, a, b)
        s.ps.append(p); return p
    def caja(s, x, y0, y1, z=.3): return [-x * s.k, s.y(y1), -z], [x * s.k, s.y(y0), z]
    def anillo(s, pila, y, grow=0, n=30):  # sección horizontal de una pila
        yy = s.y(y); I = lambda v: np.interp(yy, pila.y, v); return ring(I(pila.cx), yy, I(pila.cz), I(pila.rx) + grow * s.k, I(pila.rz) + grow * s.k, n, pila.e)
    def banda(s, pila, y0, y1, g=3, hueco=4, n=24, name='banda', solo=False, bisel=1.5):
        """Vuelta o cinturón: sección rectangular redondeada alrededor de la pila."""
        A = lambda y, q: s.anillo(pila, y, q, n); R = [A(y0 + 6, -hueco), A(y0, -hueco), A(y0, g - bisel), A(y0 + bisel, g), A((y0 + y1) / 2, g + .3), A(y1 - bisel, g), A(y1, g - bisel), A(y1, -hueco), A(y1 - 6, -hueco)]; p = loft(R, (False, False), name); p.nm = p.normals(); 
        out = np.repeat([0, 0, 0, 1, 1, 1, 0, 0, 0], n).astype(bool); r = p.V - np.stack([np.interp(p.V[:, 1], pila.y, pila.cx), p.V[:, 1], np.interp(p.V[:, 1], pila.y, pila.cz)], 1); p.nm = np.where(out[:, None], nr(r), p.nm); p.W = pila.pesos(p.V); p.tope = (s.y(y1 - 10), s.y(y0 + 9)); return p
    def zapatos(s, y0, abre, hw=None, x=None, suela=956, sw=.6, e=2.35, n=22, filas=16, color='#d8cfc0', lado=1.6, fondo=.02, recto=None, sube=0, quita=(), tope=None):
        """Calzado por cortes horizontales con el largo del perfil y el ancho del frente; suela aparte. y0: planta."""
        L = s.L; g = np.arange(n) / n * 2 * np.pi; fz = lambda y: L.row('s', s.y(y), None, None, None); 
        for i, m in enumerate((1, -1)):
            Y = np.linspace(abre, suela + 6, 160); M = []
            for y in Y: a = fz(y); b = L.row('f', s.y(y), *((.002, .3) if m > 0 else (-.3, -.002))); b = sorted((abs(b[0]), abs(b[1]))); M.append((*a, *b))
            M = np.array(M); M = np.stack([gf(M[:, j], g_, mode='nearest') for j, g_ in enumerate((5, 3, 12, 12))], 1); ar = np.r_[0, np.cumsum(np.hypot(np.diff(Y) * s.k, np.diff(M[:, 1])))]; t = np.linspace(0, ar[-1], filas); yy = np.interp(t, ar, Y); Q = np.stack([np.interp(yy, Y, M[:, j]) for j in range(4)], 1); f = lambda v, q: np.sign(v) * np.abs(v) ** (2 / q)
            def corte(y, q, gr=0, ee=e): zb, zf, xa, xb = q; c = (zb + zf) / 2; h = (zf - zb) / 2 + gr; w = (xb - xa) / 2 + gr; cx = (xa + xb) / 2 * m; ln = np.clip((h / w - 1), 0, 1); return np.stack([cx + f(np.sin(g), ee) * w * (1 + .07 * ln * np.cos(g) - .10 * ln * np.clip(-np.cos(g), 0, 1)), np.full(n, s.y(y)), c + f(np.cos(g), ee) * h], 1)
            R = ([corte(yy[0] - sube, Q[0])] if sube else []) + [corte(y, q) for y, q in zip(yy, Q)]; p = loft(R, (False, False), f'zapato{i}'); p.nm = p.normals(); p.W = np.zeros((len(p.V), len(BONES))); d = 'lr'[i]; ca = np.clip((p.V[:, 1] - s.y(905)) / .05, 0, 1); an = s.J[f'foot_{d}'][2]; ba = np.clip((p.V[:, 2] - s.J[f'ball_{d}'][2] + .01) / .03, 0, 1) * (1 - ca); p.W[:, B[f'calf_{d}']] = ca; p.W[:, B[f'foot_{d}']] = (1 - ca) * (1 - ba); p.W[:, B[f'ball_{d}']] = (1 - ca) * ba; p.forro = color; r = [np.array([p.V[j] for j in range(n)])]; c0 = r[0].mean(0); r += [c0 + (r[0] - c0) * .86 + [0, -.001, 0], c0 + (r[0] - c0) * .84 - [0, fondo * .6, 0]]; q = loft(r, (False, True), 'canto'); q.F = [f_[::-1] for f_ in q.F]; q.W = np.repeat(p.W[:1], len(q.V), 0); q.color = color; p.canto = q; s.add(p, 'fsb', quita, lado=lado, tope=(-9, s.y(abre + 4)))
            q0 = Q[-1]; b = [corte(suela - 1, q0, sw * s.k * .3), corte(suela + .5, q0, sw * s.k * .9), corte(suela + 3, q0, sw * s.k), corte(y0 - 3, q0, sw * s.k), corte(y0, q0, sw * s.k * .3)]; b = loft(b, (False, True), f'suela{i}'); b.nm = b.normals(); b.W = np.zeros((len(b.V), len(BONES))); ba = np.clip((b.V[:, 2] - s.J[f'ball_{d}'][2] + .01) / .03, 0, 1); b.W[:, B[f'foot_{d}']] = 1 - ba; b.W[:, B[f'ball_{d}']] = ba; s.add(b, lado=lado)
    # --- accesorios de color liso
    def liso(s, p, color, w=None, nm=None):
        p.color = color; p.nm = p.normals() if nm is None else nm
        if w is not None: p.W = np.tile(w if not isinstance(w, str) else wb((w, 1)), (len(p.V), 1))
        p.grupo = getattr(s, 'grupo', None); s.planas.append(p); return p
    def bloque(s, c, a, b, d, color, w, e=4.5, n=14, taper=.0):  # caja redondeada: medios lados a (x), b (y), d (z)
        return s.liso(loft([ring(c[0], c[1] + b * f, c[2], a * g * (1 - taper * f), d * g * (1 - taper * f), n, e) for f, g in ((1, .66), (.96, .88), (.82, 1), (-.82, 1), (-.96, .88), (-1, .66))]), color, w)
    def bola(s, c, r, color, w='head', n=14, m=9, e=2): r = np.broadcast_to(np.array(r, float), 3); return s.liso(loft([ring(c[0], c[1] + r[1] * np.cos(a), c[2], r[0] * np.sin(a), r[2] * np.sin(a), n, e) for a in np.linspace(.12, np.pi - .12, m)]), color, w)
    def cinta(s, pts, w, th, color, ref, hueso=None, campo=None, n=26, e=5, taper=None, name='cinta', sep=0):
        """Tira plana por los puntos (m); ref: normales de la cara ancha o campo sobre el que se apoya."""
        P_ = np.array(pts, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=1))]; t = d / d[-1]; T = np.linspace(0, 1, n); C = np.stack([cr(t, P_[:, i], T) for i in range(3)], 1)
        if campo is not None: C = proyecta(campo.d, C, 6); N = nr(grad(campo.d, C)); C = C + N * (th + sep); 
        else: r = np.array(ref, float); N = np.stack([cr(t, r[:, i], T) for i in range(3)], 1) if r.ndim == 2 else np.tile(r, (n, 1))
        if campo is not None:
            for _ in range(3): C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4
        D = nr(np.gradient(C, axis=0)); N = nr(N - (N * D).sum(1)[:, None] * D); Sd = np.cross(D, N); m = 8; g = (np.arange(m) + .5) / m * 2 * np.pi; f = lambda v: np.sign(v) * np.abs(v) ** (2 / e); R = [C[i] + np.outer(f(np.sin(g)), Sd[i]) * w * (1 if taper is None else np.interp(T[i], [0, 1], taper)) + np.outer(f(np.cos(g)), N[i]) * th for i in range(n)]; p = loft(R[::-1], name=name); 
        if hueso is None: p.W = campo.w(p.V)
        return s.liso(p, color, hueso)
    def mochila(s, campo, c1, c2, c3, y0, y1, x=.082, w=.125, d=.115, metal='#d9cdb8', alto=None):
        """Mochila de paseo: cuerpo, solapa, bolsillos, hebillas y correas apoyadas en la superficie de la prenda."""
        s.grupo = 'mochila'; Y0, Y1 = s.y(y0), s.y(y1); h = Y0 - Y1; back = lambda px, y: proyecta(campo.d, np.array([[px, y, -.12]]), 8)[0]; zb = min(back(0, y)[2] for y in np.linspace(Y0 - .03, Y1 + .1, 6)) + .006; cz = zb - d / 2; bk = 'spine_03'; bl = s.bloque; ym = (Y0 + Y1) / 2
        bl((0, ym, cz), w, h / 2, d / 2, c1, bk); bl((0, Y0 - h * .17, cz - .004), w * 1.04, h * .20, d / 2 + .010, c2, bk); bl((0, Y1 + h * .24, cz - d / 2 - .010), w * .70, h * .18, .026, c2, bk); bl((0, Y1 + h * .385, cz - d / 2 - .013), w * .73, h * .045, .028, c1, bk)
        for m in (1, -1): bl((m * (w + .010), Y1 + h * .23, cz), .024, h * .17, d * .36, c2, bk); bl((m * w * .42, Y0 - h * .35, cz - d / 2 - .010), .007, .030, .005, c3, bk, n=8); bl((m * w * .42, Y0 - h * .40, cz - d / 2 - .014), .011, .010, .005, metal, bk, n=8)
        s.cinta([(-.028, Y0 - .012, zb - .03), (-.022, Y0 + .022, zb - .03), (.022, Y0 + .022, zb - .03), (.028, Y0 - .012, zb - .03)], .008, .005, c3, (0, 0, 1), bk, n=12)
        for m in (1, -1):
            q = lambda px, y, z: np.array([px * m, y, z]); up = s.y(alto or y0); front = [(x, up - .03, .16), (x, up - .08, .16), (x * 1.02, up - .13, .16), (x * 1.09, up - .175, .13), (x * 1.24, up - .205, .08), (x * 1.42, up - .225, .02), (x * 1.3, up - .235, -.04), (x * 1.1, up - .235, -.10)]; pts = [q(x * .92, up - .05, -.12), q(x * .94, up + .01, -.07), q(x * .97, up + .05, .01), q(x, up + .02, .09)] + [q(*v) for v in front]; s.cinta(pts, .019, .005, c3, None, None, campo, n=34)
        s.grupo = None
def KD(V):
    from mathutils.kdtree import KDTree
    k = KDTree(len(V)); [k.insert(Vector(v), i) for i, v in enumerate(V)]; k.balance(); return lambda v: k.find(Vector(v))[1]
class Desp:  # el mismo volumen, hundido unos milímetros
    def __init__(s, c, o): s.c = c; s.o = o
    def d(s, P): return s.c.d(P) + s.o
    def w(s, P): return s.c.w(P)
