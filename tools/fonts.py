"""Descarga subconjuntos woff2 de las tipografías del juego (Special Elite, Apache 2.0; Courier Prime, OFL)."""
import os, re, urllib.parse, urllib.request
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
latin = ''.join(map(chr, range(32, 127))) + ''.join(map(chr, range(0xA1, 0x100))) + '‘’“”–—…€•¥×★·←↓→«»♯♭'
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA)).read()
for name, fam in [('special-elite', 'Special Elite'), ('courier-prime', 'Courier Prime:wght@400'), ('courier-prime-b', 'Courier Prime:wght@700')]:
    css = get(f'https://fonts.googleapis.com/css2?family={urllib.parse.quote_plus(fam, safe=":@")}&text={urllib.parse.quote(latin)}').decode()
    data = get(re.search(r'url\((.*?)\)', css).group(1)); assert data[:4] == b'wOF2', data[:4]
    open(f'{root}/fonts/{name}.woff2', 'wb').write(data); print(name, len(data))
