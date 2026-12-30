"""Atlas y hojas de gestos para el juego: PNG con paleta y a tamaño de uso. python texturas.py <carpeta de modelos> ids…"""
import sys, os
from PIL import Image
src, ids = sys.argv[1], sys.argv[2:]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../gente/')
for id in ids:
    a = Image.open(f'{src}/{id}/atlas.png').convert('RGB'); m = Image.new('RGB', (1024, 1424)); m.paste(a, (0, 0)); m.paste(a.crop((104, 4, 296, 28)).resize((1024, 400), 0), (0, 1024))  # las muestras de color liso pesan más de lo que ocupan
    a.quantize(240, palette=m.quantize(240, Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE), dither=Image.Dither.NONE).save(f'{out}{id}.png', optimize=True)
    c = Image.open(f'{src}/{id}/cara.png').convert('RGBA'); c = c.convert('RGBa').resize((512, 512), Image.LANCZOS).convert('RGBA'); c.save(f'{out}{id}-cara.png', optimize=True)
    print(id, os.path.getsize(f'{out}{id}.png') // 1024, os.path.getsize(f'{out}{id}-cara.png') // 1024, 'KB')
