"""Compara cada modelo con su lámina en la misma escala y con los mismos ejes: silueta a silueta y contorno sobre dibujo."""
import sys, os, subprocess, json
import numpy as np
from PIL import Image
S = '/tmp/claude-0/s/013373170184/scratchpad/'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modelo import Lamina, background
EJES = dict(haru=(328, 757, 1209), sachi=(303, 757, None), gen=(313, 757, None), nao=(317, 757, None), mio=(313, 757, None), riku=(320, 757, None), tadashi=(302, 757, None), hana=(298, 760, None), isamu=(296, 745, None), chiyo=(313, 765, None), emi=(319, 760, None), aoi=(320, 757, None), sora=(317, 780, None), ren=(305, 745, None), leo=(311, 754, None), vera=(292, 756, None), rox=(295, 766, None), iris=(292, 757, None), odile=(312, 759, None), clara=(306, 758, None), dorian=(292, 745, None), lasalle=(310, 757, None), lena=(307, 760, None), gus=(315, 755, None), benny=(312, 757, None), nell=(300, 757, None), sunny=(280, 760, None), bell=(296, 745, None), vivian=(315, 761, 1203), roxgala=(295, 766, None))
def prep(id):
    cx, sx, bx = EJES[id]; L = Lamina(S + f'm/{id}/turn.png', sx=sx, cx=cx, bx=bx); k = L.k; return L, ['m/%s_o.png' % id, f'm=m/{id}/s.json&sin=1&v=0,-1.571,3.1416&w=1536&h=1024&vh={1024 * k}&cy={(L.sole - 512) * k}&line=1&bg=00ff00']
def comp(id, L, zona=None):
    m = np.asarray(Image.open(S + f'm/{id}_o.png').convert('RGB')).astype(int); mm = np.abs(m - m[2, 2]).max(2) > 60; m[~mm] = 205; o = np.full((1024, 1536, 3), 235, np.uint8); d = np.full((1024, 1536, 3), 205, np.uint8); res = []
    for i, c in enumerate((L.x0, L.sx, L.b0)):
        c = int(round(c)); a, b = L.xs[i]; x0, x1 = max(a - 14, c - 256, 0), min(b + 14, c + 256, L.a.shape[1]); s0 = x0 - c + 256 + 512 * i; W = x1 - x0; ref = L.m[:, x0:x1]; mod = mm[:, s0:s0 + W]; q = o[:, s0:s0 + W]; q[ref & mod] = (170, 170, 170); q[ref & ~mod] = (225, 50, 40); q[~ref & mod] = (40, 90, 230); t = L.a[:, x0:x1].astype(float) * .55 + 110; e = mod & ~(np.roll(mod, 1, 0) & np.roll(mod, -1, 0) & np.roll(mod, 1, 1) & np.roll(mod, -1, 1)); e |= np.roll(e, 1, 1); t[e] = (0, 60, 255); d[:, s0:s0 + W] = t.clip(0, 255); hz = slice(L.top, int(L.top + 175)); iou = lambda z: (ref[z] & mod[z]).sum() / max(1, (ref[z] | mod[z]).sum()); res.append((float(round(iou(slice(None)) * 100, 1)), float(round(iou(hz) * 100, 1))))
    Image.fromarray(np.concatenate([o, d], 1)).save(S + f'm/{id}_dif.png'); y0, y1 = max(0, L.top - 12), L.top + 208; h = [Image.fromarray(x[y0:y1, 512 * i + 256 - 130:512 * i + 256 + 130]).resize((546, 462), Image.LANCZOS) for x in (o, d, m.astype(np.uint8)) for i in range(3)]; c = Image.new('RGB', (1640, 1390)); [c.paste(p, ((i % 3) * 547, (i // 3) * 463)) for i, p in enumerate(h)]; c.save(S + f'm/{id}_difc.png'); print(id, 'coincidencia cuerpo/cabeza %: frente', res[0], 'perfil', res[1], 'espalda', res[2])
if __name__ == '__main__':
    ids = sys.argv[1:]; P = {i: prep(i) for i in ids}; subprocess.run(['node', 'view.js'] + [t for i in ids for t in P[i][1]], cwd=S, timeout=110); [comp(i, P[i][0]) for i in ids]
