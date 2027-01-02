# Monta cuadros/corcho.webp, cuadros/recortes.webp y js/recortes.js. python3 tools/encargo/tablon.py <carpeta de salida de va.sh>
import sys, os
from PIL import Image, ImageFilter, ImageDraw, ImageOps, ImageEnhance
import numpy as np
from scipy import ndimage as nd
O = sys.argv[1]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def celdas(n, c, f):
    m = Image.open(f'{O}/{n}.d/{n}.png').convert('RGB'); a, b = m.width / c, m.height / f
    return [m.crop((round(i * a), round(j * b), round((i + 1) * a), round((j + 1) * b))) for j in range(f) for i in range(c)]
def recorta(m): # fuera lo oscuro que toca el borde: queda la silueta del papel
    a = np.asarray(m).astype(float); osc = a.max(2) < 96; osc[:3] = osc[-3:] = True; osc[:, :3] = osc[:, -3:] = True; L, _ = nd.label(osc); borde = set(L[3]) | set(L[-4]) | set(L[:, 3]) | set(L[:, -4]) | {L[0, 0]}; borde.discard(0)
    al = ~np.isin(L, list(borde)); al = nd.binary_opening(al, iterations=3); L, n = nd.label(al); al = L == (1 + np.argmax(nd.sum(al, L, range(1, n + 1)))); al = nd.binary_erosion(nd.binary_fill_holes(al), iterations=1)
    y, x = np.where(al); M = Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8)); q = m.convert('RGBA'); q.putalpha(M); return q.crop((x.min(), y.min(), x.max() + 1, y.max() + 1))
def foto(m, b=14): m = m.crop((6, 6, m.width - 6, m.height - 6)); return ImageOps.expand(m, (b, b, b, b), '#ddd3bd').convert('RGBA')
A = celdas('recortes', 4, 3); B = celdas('fotosmuelle', 3, 1); N = ['ferry', 'reloj', 'estudio', 'mapa', 'hotel', 'perpetua', 'luces', 'pulpo', 'faro', 'copas', 'cinta', 'leo']
P = {k: foto(m) if k == 'copas' else recorta(m) for k, m in zip(N, A)}
for k, m in zip(['ada', 'muelle', 'fiesta'], B): P[k] = recorta(m) if k != 'x' else m; P[k].thumbnail((300, 560), Image.LANCZOS)
W = 1480; x = y = h = 4; X = {}; L = Image.new('RGBA', (W, 2200), (0, 0, 0, 0)); h = 0
for k, m in sorted(P.items(), key=lambda q: -q[1].height):
    if x + m.width + 4 > W: x = 4; y += h + 6; h = 0
    L.paste(m, (x, y)); X[k] = [x, y, m.width, m.height]; x += m.width + 6; h = max(h, m.height)
L = L.crop((0, 0, W, y + h + 4)); L.save(f'{R}/cuadros/recortes.webp', quality=86, method=6)
c = Image.open(f'{O}/corchovacio.d/corchovacio.png').convert('RGB'); c = ImageOps.fit(c, (1536, 932), Image.LANCZOS); c = ImageEnhance.Color(ImageEnhance.Brightness(c).enhance(0.86)).enhance(0.72); c.save(f'{R}/cuadros/corcho.webp', quality=80, method=6)
open(f'{R}/js/recortes.js', 'w').write('// Dónde está cada recorte en cuadros/recortes.webp: x, y, ancho, alto. Lo escribe tools/encargo/tablon.py\nexport const RECORTE = ' + str(X).replace("'", '') + ';\n'); print(L.size, X)
