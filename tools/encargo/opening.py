#!/usr/bin/env python3
"""Dibujos del opening, con ChatGPT: hojas de fotogramas sobre verde y fondos sin nadie. La animación la pone js/opening.js.
Uso: python3 tools/encargo/opening.py <carpeta> [nombres]   pide los que falten (de tres en tres)
     python3 tools/encargo/opening.py --monta <carpeta>      quita el verde, recorta los fotogramas y los deja en opening/"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
COMUN = """Use your image generation tool to create ONE horizontal image, 3:2 (1536x1024), and save it as img.png in the current directory. Do not write code to draw it.
Art direction: a production still from the opening sequence of a prestige late-1980s / early-1990s Japanese animated mystery film for adults. Hand-painted cel animation: clean confident ink lines of varied weight, flat cel colours with exactly two hard-edged shadow tones plus a rim light, mature realistic proportions (small mouths, natural sized eyes, real noses, adult faces; not chibi, not cute, not 3D). Setting: a small foggy island, October 1986. Night palette of deep teal and ink blue against warm amber lamp light, brick red accents. All characters are adults, fully dressed. No text, no lettering, no numbers, no frame, no border, no signature, no watermark.
"""
HOJA = """This is an ANIMATION SHEET: six drawings in an exact grid of 3 columns x 2 rows, read left to right, top to bottom, every cell exactly the same size. {que} In all six cells the same character, same scale, same camera, same position inside the cell, same clothes and lighting: only what is described changes, so that flipping through them animates smoothly. Nothing crosses from one cell into the next: leave a clear margin around each drawing. Background: one perfectly flat pure chroma green (#00FF00) everywhere, no gradient, no shadow on it, no lines between cells, and no green at all in the character.
"""
SEIS = """This is a CAST SHEET: six different characters, one per cell, in an exact grid of 3 columns x 2 rows, every cell exactly the same size. Each is shown from the waist up, head at the same height and same size in every cell, with a clear margin all around: nothing crosses into the next cell. Background: one perfectly flat pure chroma green (#00FF00) everywhere, no gradient, no lines between cells, and no green at all on the characters (if their clothes are green in the reference, paint them dark teal-blue or grey).
"""
FONDO = "This is a BACKGROUND PAINTING in gouache for that film, painted edge to edge, with NO people and no animals in it. "
LEO = 'The attached sheet shows Leo: keep his face, tousled dark hair, red scarf and tan trench coat exactly recognisable. Leo, 33. '
L = {
 'corre': (['leo'], LEO + HOJA.format(que='A RUN CYCLE in pure side view, full body, running to the RIGHT at full sprint: 1 contact with right heel, 2 down on the right leg, 3 right leg pushing off with left knee high, 4 both feet in the air, 5 down on the left leg, 6 left leg pushing off with right knee high. Arms swing opposite to the legs with closed relaxed fists. Coat tails and scarf stream behind him to the left, in a different wave in every cell. Determined face.')),
 'ojos': (['leo'], LEO + HOJA.format(que='EXTREME CLOSE-UP of his face, front view, from forehead to chin, filling each cell: 1 eyes closed, 2 eyes a quarter open, 3 half open, 4 fully open looking straight at the camera with a sharp amber reflection, 5 fully open with the hair blown to the right by wind, 6 fully open looking to the side, hair blown higher. Cool blue light on the left half, amber light on the right half.')),
 'gira': (['leo'], LEO + HOJA.format(que='He TURNS AROUND, from the knees up: 1 seen from behind, hands in coat pockets, 2 from behind starting to turn his head over his left shoulder, 3 three-quarter back view, 4 profile, 5 three-quarter front view, 6 front view looking at the camera. Wind moves the coat, scarf and hair differently in each cell.')),
 'rox': (['rox'], 'The attached sheet shows Rox: keep her face and long wavy red hair exactly recognisable. Rox, 31, singer in a small jazz bar, in an elegant high-necked long-sleeved dark red stage dress. ' + HOJA.format(que='She SINGS at a 1950s chrome microphone on a stand, from the waist up, three-quarter view: 1 mouth closed breathing in with eyes closed, 2 mouth slightly open, 3 mouth open on a long note with head a little back, 4 mouth round in an O, one hand rising, 5 mouth half open, eyes opening to the camera, 6 closed-mouth half smile. Her hair moves slightly. Single warm spotlight from above.')),
 'ellas': (['clara', 'vera', 'odile', 'iris', 'sunny', 'vivian'], 'The six attached sheets show, in order, Clara (28, blonde braid, round glasses), Vera (30, police officer in uniform), Odile (25), Iris (33, doctor), Sunny (26, mechanic), Vivian (34, elegant). Keep each face, hair and outfit exactly recognisable. ' + SEIS + 'Order: top row Clara, Vera, Odile; bottom row Iris, Sunny, Vivian. Each in an attractive, confident, mysterious pose of her own, three-quarter view, all LOOKING AWAY from the camera to one side, wind in their hair: Clara hugging an old register book, Vera adjusting the collar of her uniform, Odile holding her own sleeve, Iris with hands in the pockets of her white coat, Sunny with a big wrench on her shoulder, Vivian holding the brim of her hat.'),
 'ellas2': (['@ellas'], 'The attached image is the first drawing of a cast sheet of six women. Redraw EXACTLY the same sheet, same grid, same positions, same scale, same outfits, same line and colours, same flat green (#00FF00) background, as the NEXT KEY DRAWING of the animation: now every one of the six has turned her eyes and slightly her face TOWARDS THE CAMERA, and the wind has moved hair and loose cloth a little further. Clara with a small hesitant smile, Vera stern, Odile shy, Iris cool, Sunny grinning, Vivian with a knowing half smile. Nothing else changes.'),
 'ellos': (['nell', 'bell', 'gus', 'lasalle', 'dorian', 'benny'], 'The six attached sheets show, in order, Nell (the older hotel cook), Captain Bell (stout, white beard, navy cap), Gus (gaunt old fisherman, knitted cap, yellow oilskin), Victor (old gentleman, hotel owner), Dorian (37, man in a suit) and Benny (shopkeeper with glasses and moustache). Keep each face and outfit exactly recognisable. ' + SEIS + 'Order: top row Nell, Bell, Gus; bottom row Victor, Dorian, Benny. All face the camera and SMILE politely like friendly neighbours, lit warmly from the front.'),
 'ellos2': (['@ellos'], 'The attached image is the first drawing of a cast sheet of six islanders. Redraw EXACTLY the same sheet, same grid, same positions, same scale, same outfits, same line and colours, same flat green (#00FF00) background, as the NEXT KEY DRAWING of the animation: the smiles are gone, all six look down and aside, hiding something, and the light is now cold blue from below with the upper half of each face in hard-edged shadow. Nothing else changes.'),
 'ada': ([], HOJA.format(que='A woman of about 40 in 1974, seen ONLY FROM BEHIND, full body, WALKING AWAY from the camera: a walk cycle of six drawings. Dark hair pinned up with a single hairpin and one loose lock, dark cardigan, long skirt with cream and ochre vertical stripes, white hotel apron tied in a bow at the back, holding a lit lantern in her right hand. Her face is never visible. Warm rim light from the lantern.')),
 'pueblo': ([], FONDO + 'A steep little harbour town at night seen from the sea: wooden and brick houses climbing a hill, a brick hotel with a mansard roof in the middle, a stone staircase up to a clock tower on top, a lighthouse far on the right, thick fog lying between the rows of houses, all windows dark except a few amber ones, black water with reflections in the lower quarter. Big empty teal sky with stars in the upper third.'),
 'calle': ([], FONDO + 'A straight harbour street at night in pure side view, like a long scrolling background: brick and clapboard shop fronts, shutters, lit and unlit windows, street lamps, a red telephone box, wet cobbles in the lower fifth reflecting the lamps. Horizontal composition, strictly frontal, no vanishing point; left and right edges must match in height and tone so the strip can repeat.'),
 'puerta': ([], FONDO + 'A surreal symmetrical shot: a single old hotel door standing alone in the centre, slightly ajar, in an endless dark space with fog on a mirror-like wet floor; intense amber light pours out through the gap and draws a long wedge on the floor toward the camera. One-point perspective. The sides dissolve into ink blue darkness.'),
 'arbol': ([], FONDO + 'A surreal dream image: a huge bare oak at night whose branches are hung with hundreds of old brass keys on red ribbons instead of leaves, faint fog, a few last orange leaves, a low moon behind the branches making the keys glint. The trunk is in the centre, seen slightly from below.'),
 'cristal': ([], FONDO + 'The inside view through the big window of a closed bakery at night, looking out to a blurred street lamp and blurred amber and teal lights: the glass fills almost the whole picture, covered with condensation and hundreds of fine raindrops and running trails, empty bread baskets in silhouette along the bottom edge. The centre of the glass is clean, misty and empty.'),
 'radio': ([], FONDO + 'Extreme close-up of the front of a 1950s wooden radio in the dark, strictly frontal: a wide horizontal glowing amber glass dial strip right across the middle of the picture with fine plain tick marks only and NO needle, NO numbers and NO letters, woven speaker cloth above, two big bakelite knobs below at left and right, dust in the light.'),
 'cielo': ([], FONDO + 'A vast sky just before dawn over a calm sea, seen from a clifftop: towering dramatic cumulus clouds painted in the classic Japanese film background style, violet and teal above, burning orange and pink at the horizon, first ray of sun, long grass bending in the wind along the bottom edge, tiny island silhouettes far away.'),
}


def pide(O, n):
    ids, t = L[n]; d = f'{O}/{n}'; os.makedirs(d, exist_ok=True)
    if os.path.exists(d + '/img.png'): return f'ya {n}'
    a = []
    for k in ids:
        if k[0] == '@': Image.open(f'{O}/{k[1:]}/img.png').save(f'{d}/ref.png'); a += ['-i', f'{d}/ref.png']; continue
        Image.open(f'{R}/arte/referencias/lapiz/{k}.webp').convert('RGB').resize((768, 768)).save(f'{d}/{k}.png'); a += ['-i', f'{d}/{k}.png']
    with open(d + '/log.txt', 'w') as lg:
        try: subprocess.run(['codex', 'exec', '-m', os.environ.get('CODEX_M', 'gpt-6-luna'), '-c', 'model_reasoning_effort="low"', '--skip-git-repo-check', '-s', 'workspace-write', *a, '-'], cwd=d, input=COMUN + t, text=True, stdout=lg, stderr=lg, timeout=900)
        except subprocess.TimeoutExpired: pass
    return ('bien ' if os.path.exists(d + '/img.png') else 'MAL ') + n


def sin_verde(i):
    import numpy as np
    a = np.asarray(i.convert('RGB')).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.maximum(r, b); d = g - m
    al = np.clip(1 - (d - 28) / 110, 0, 1); g = np.minimum(g, m + 6 * al); k = np.clip(al, .05, 1)[..., None]; c = np.stack([r, g, b], -1); c = np.where(al[..., None] > .98, c, np.clip(c * (1 / np.sqrt(k)), 0, 255) * np.sqrt(k)) # sin halo verde en el pelo
    return Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA')


def monta(O):
    import numpy as np
    S = f'{R}/opening'; os.makedirs(S, exist_ok=True)
    for n in L:
        f = f'{O}/{n}/img.png'
        if not os.path.exists(f): continue
        i = Image.open(f).convert('RGB')
        if i.getpixel((4, 4))[1] > 200 and i.getpixel((4, 4))[0] < 90: # hoja sobre verde
            i = sin_verde(i.resize((1536, 1024), Image.LANCZOS))
            if n.endswith('2') and os.path.exists(f'{O}/{n[:-1]}/img.png'): # cada casilla, encajada con la de su primera pose
                b = np.asarray(sin_verde(Image.open(f'{O}/{n[:-1]}/img.png').resize((1536, 1024), Image.LANCZOS)))[..., 3].astype(np.float32); o = Image.new('RGBA', i.size); A = np.asarray(i)[..., 3].astype(np.float32)
                for k in range(6):
                    x, y = k % 3 * 512, k // 3 * 512; p, q = A[y:y+512, x:x+512][::4, ::4], b[y:y+512, x:x+512][::4, ::4]; c = np.fft.ifft2(np.fft.fft2(q) * np.conj(np.fft.fft2(p))).real; dy, dx = np.unravel_index(c.argmax(), c.shape); dy, dx = [(v - 128 if v > 64 else v) * 4 for v in (dy, dx)]
                    if max(abs(dx), abs(dy)) > 40: dx = dy = 0
                    w = Image.new('RGBA', (512, 512)); w.paste(i.crop((x, y, x + 512, y + 512)), (int(dx), int(dy))); o.paste(w, (x, y)); print(n, k, dx, dy)
                i = o
        i.save(f'{S}/{n}.webp', quality=84, method=6, alpha_quality=90); print(n, os.path.getsize(f'{S}/{n}.webp'))


if __name__ == '__main__':
    if sys.argv[1] == '--monta': monta(os.path.abspath(sys.argv[2])); sys.exit()
    O = os.path.abspath(sys.argv[1]); N = sys.argv[2:] or list(L)
    for T in ([n for n in N if not n.endswith('2')], [n for n in N if n.endswith('2')]): # las segundas poses se copian de las primeras
        with ThreadPoolExecutor(3) as e:
            for r in e.map(lambda n: pide(O, n), T): print(r, flush=True)
