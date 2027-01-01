# El palito de Vera: lo que lleva en la boca es una piruleta, así que la punta es blanca y no de cerilla. Se pasa después de tools/lapiz.py vera
import random
from PIL import Image, ImageDraw
P = [(301, 194), (673, 199), (1067, 181), (294, 603), (669, 575), (1039, 603), (279, 968), (665, 977), (1061, 940)]
Q = [(322, 181), (697, 243), (1045, 224), (323, 560), (684, 558), (684, 957)]
def blanco(f, L, r):
    i = Image.open(f).convert('RGBA'); px = i.load()
    for x0, y0 in L:
        for x in range(x0 - r, x0 + r + 1):
            for y in range(y0 - r, y0 + r + 1):
                if not (0 <= x < i.width and 0 <= y < i.height): continue
                r_, g, b, a = px[x, y]; m = (r_ + g + b) / 3
                if a > 140 and 105 < m < 232: k = min(1, (m - 105) / 35); px[x, y] = tuple(round(c + (w - c) * k) for c, w in zip((r_, g, b), (250, 244, 233))) + (a,)
    return i
blanco('retratos/vera.webp', P, 5).save('retratos/vera.webp', quality=90, method=6)
i = blanco('retratos/vera3.webp', Q, 7)
# la de la mano, entera: una bola de caramelo a lápiz
random.seed(7); z = 6; R = 17; n = (2 * R + 8) * z; c = n / 2; b = Image.new('RGBA', (n, n)); d = ImageDraw.Draw(b); m = Image.new('L', (n, n)); ImageDraw.Draw(m).ellipse([c - R * z, c - R * z, c + R * z, c + R * z], fill=255)
d.rectangle([0, 0, n, n], fill=(206, 84, 74, 255))
for k in range(150): x = random.uniform(-R, R) * z + c; y = random.uniform(-R, R) * z + c; l = random.uniform(5, 13) * z; w = (x - c + y - c) / (R * z); col = (150, 44, 46) if w > 0.25 else (232, 128, 112) if w < -0.5 else (186, 62, 58); d.line([x, y, x + l * 0.7, y - l * 0.7], fill=col + (120,), width=z)
d.ellipse([c - 9 * z, c - 11 * z, c - 3 * z, c - 6 * z], fill=(252, 226, 214, 255)); b.putalpha(m); o = ImageDraw.Draw(b)
for k in (0, 1): o.ellipse([c - R * z + k * 3, c - R * z - k * 2, c + R * z + k * 2, c + R * z + k * 3], outline=(70, 42, 40, 210), width=z)
b = b.resize((n // z, n // z), Image.LANCZOS); i.alpha_composite(b, (1090 - b.width // 2, 572 - b.height // 2)); i.save('retratos/vera3.webp', quality=90, method=6)
