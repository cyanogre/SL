"""Descarga subconjuntos woff2 (licencia OFL) con sólo los caracteres que usa el juego."""
import glob, os, re, urllib.parse, urllib.request
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = ''.join(open(f, encoding='utf8').read() for f in glob.glob(root + '/js/*.js') + [root + '/index.html'])
cjk = ''.join(sorted(set(re.findall(r'[\u3040-\u30ff\u4e00-\u9fff]', src))))
latin = ''.join(map(chr, range(32, 127))) + ''.join(map(chr, range(0xA1, 0x100))) + 'ŌōŪū‘’“”–—…€•¥×★·'
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA)).read()
for name, fam, text in [('yuji-boku-subset', 'Yuji+Boku', cjk + latin), ('zen-maru-500', 'Zen+Maru+Gothic:wght@500', latin + cjk), ('zen-maru-700', 'Zen+Maru+Gothic:wght@700', latin + cjk)]:
    css = get(f'https://fonts.googleapis.com/css2?family={fam}&text={urllib.parse.quote(text)}').decode()
    data = get(re.search(r'url\((.*?)\)', css).group(1)); assert data[:4] == b'wOF2', data[:4]
    open(f'{root}/fonts/{name}.woff2', 'wb').write(data); print(name, len(data))
