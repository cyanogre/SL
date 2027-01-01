"""En bañador, para la poza de los baños: python banador.py leo sunny… → <carpeta>/<id>bano.
La cabeza, el pelo y las medidas son los de cada cual; de cuello para abajo, el cuerpo de MakeHuman ajustado a sus articulaciones y un bañador de los de antes, entero y con pernera."""
import sys, os, shutil
import vestir, noir
from noir import *
TELA = dict(leo=('#27394a', '#c9b48a'), vera=('#2c4a6a', '#e0d6bd'), odile=('#3d2a4a', '#8f7fa3'), rox=('#7a2f2c', '#e6d9bf'), clara=('#4f6b5a', '#e6d9bf'), iris=('#3a3739', '#a9a4a0'), sunny=('#c08a34', '#f0e2c0'), vivian=('#1f2226', '#c9a24a'))
class Alto(Exception): pass
def medidas(id):  # la ficha sin la ropa: se corta la receta justo después de tomar las medidas
    o = {}; cab = vestir.Persona.cabeza
    def para(s): o['p'] = s; raise Alto
    vestir.Persona.cabeza = para
    try: getattr(noir, id)()
    except Alto: pass
    finally: vestir.Persona.cabeza = cab
    return o['p']
def bano(id):
    n = id + 'bano'; os.makedirs(vestir.S + n, exist_ok=True); shutil.copy(vestir.S + id + '/turn.png', vestir.S + n + '/turn.png')
    if os.path.exists(vestir.S + id + '/face.png'): shutil.copy(vestir.S + id + '/face.png', vestir.S + n + '/face.png')
    p = medidas(id); p.id = n; p.cabeza(); el = id == 'leo'; V, W_ = p.V[:13380].copy(), W[:13380]; J, y = p.J, p.y; piel = hexa(p.col['piel']); c1, c2 = (hexa(t) for t in TELA[id])
    c = Pieza(V, p.bf); c.W = W_; c.smooth(5, .5, pin=False, keep=True)
    cab = W_[:, [B['head']]].sum(1) > .5; manos = W_[:, [B[f'{b}_{d}'] for b in ('hand', 'fingers') for d in 'lr']].sum(1) > .5
    f = [q for q in c.F if not cab[list(q)].any()]; ids = sorted({i for q in f for i in q}); mp = {i: k for k, i in enumerate(ids)}; q = Pieza(c.V[ids], [[mp[i] for i in t] for t in f], 'cuerpo'); nn = c.normals(); d = decimar(Pieza(q.V, q.F, 'cuerpo'), .42); t = BVHTree.FromPolygons([Vector(v) for v in q.V], q.F); gi = np.array(ids); d.nm = np.zeros((len(d.V), 3)); d.W = np.zeros((len(d.V), len(BONES)))
    for i, v in enumerate(d.V): co, no, fi, _ = t.find_nearest(Vector(v)); g = gi[list(q.F[fi])]; w = 1 / (np.linalg.norm(c.V[g] - np.array(co), axis=1) + 1e-5); w /= w.sum(); d.nm[i] = nr(w @ nn[g]); d.W[i] = w @ W_[g]
    ing = J['pelvis'][1] - .075; cin = J['spine_01'][1] + .035; bajo = J['thigh_l'][1] - (.2 if el else .12); hom = J['clavicle_l'][1]; pecho = J['spine_03'][1]; xh = abs(J['upperarm_l'][0])
    def color(P, N, C):
        h, x = P[:, 1], np.abs(P[:, 0]); o = np.tile(piel, (len(P), 1)) * (1 - .10 * np.clip(-N[:, 1:2], 0, 1)) * (1 - .05 * (1 - np.clip(N[:, 2:3], 0, 1)))
        brz = x > xh - .012 + np.clip(h - hom, 0, 1) * .2
        if el: m = (h < cin) & (h > bajo); rib = m & ((h > cin - .018) | (h < bajo + .012))
        else:
            esc = np.where(N[:, 2] > 0, hom - .048, hom - .085) + np.clip(x - .015, 0, .2) * .12; tir = (x > xh * .42) & (x < xh * .78); sis = xh - .028 - np.clip(hom - .05 - h, 0, .07) * -.28; m = (h > bajo) & (((h < esc) & (x < sis)) | (tir & (h < hom + .06))) & ~brz; rib = m & ((h < bajo + .012) | (np.abs(h - (J['spine_02'][1] + .01)) < .011) | ((h > esc - .012) & ~tir))
        o[m] = c1 * (1 - .12 * (1 - np.clip(N[m, 2:3], 0, 1))) * (1 + .05 * np.sin(h[m] * 420)[:, None] * (0 if el else 1)); o[rib] = c2 if el else c1 * .66 + c2 * .1; mn = (h > hom + .02) & (x < .1); return o
    p.add(d, 'fsb', color_fn=color); d.lado = .8; p.pelo(**PELO[id]); p.terminar()
if __name__ == '__main__':
    for n in sys.argv[1:]: bano(n)
