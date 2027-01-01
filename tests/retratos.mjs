// Caras e ilustraciones: que cada gesto exista, que nadie coquetee con un susto y que cada lámina tenga su archivo. Sin navegador. Uso: node tests/retratos.mjs
import fs from 'node:fs';
const R = new URL('..', import.meta.url).pathname, mal = [], src = fs.readFileSync(R + 'js/retratos.js', 'utf8'), q = (re) => re.exec(src);
const G = [.../GESTOS = (.*?), PEOR/.exec(src)[1].matchAll(/'(.*?)'/g)].map((m) => m[1]).join(''), P = [.../PEOR = (.*?);/.exec(src)[1].matchAll(/'(.*?)'/g)].map((m) => m[1]).join('');
if (G.length !== 27 || new Set(G).size !== 27 || P.length !== 27) mal.push(`alfabeto de gestos: ${G.length}/${P.length}`); for (const c of P) if (G.indexOf(c) > 8) mal.push('PEOR apunta fuera de la primera hoja: ' + c);
const falta = []; const { CARAS, LAMINAS } = await import('../js/arte.js'); const uso = {}, lam = new Set(), hay = (f) => fs.existsSync(R + f);
for (const f of fs.readdirSync(R + 'js').filter((x) => x.endsWith('.js') && x !== 'retratos.js')) { const s = fs.readFileSync(R + 'js/' + f, 'utf8');
  for (const m of s.matchAll(/\^([a-zñ])(?=[\p{Lu}¿¡«…\p{Ll}])/gu)) { if (s[m.index - 1] === '[' || s[m.index - 1] === '\\') continue; uso[m[1]] = (uso[m[1]] || 0) + 1; if (!G.includes(m[1])) mal.push(`${f}: gesto desconocido ^${m[1]} «${s.slice(m.index, m.index + 30)}»`); }
  for (const m of s.matchAll(/\* susto/g)) if (/\^[vcuyg]/.test(s.slice(m.index, m.index + 160).split(/['`]/)[0].split('\n').slice(0, 3).join(' '))) mal.push(`${f}: rubor o ternura junto a un susto «${s.slice(m.index, m.index + 90).replace(/\n/g, ' ')}»`);
  for (const m of s.matchAll(/\* lamina (\w+)|lamina\('(\w+)'\)|lam: '(\w+)'/g)) lam.add(m[1] || m[2] || m[3]); }
for (const n of lam) if (!LAMINAS.has(n)) falta.push('momentos/' + n); for (const n of LAMINAS) if (!hay(`momentos/${n}.webp`)) mal.push('falta momentos/' + n + '.webp'); for (const k of CARAS) if (!hay(`retratos/${k}.webp`)) mal.push('falta retratos/' + k + '.webp'); for (const f of hay('momentos') ? fs.readdirSync(R + 'momentos') : []) if (!lam.has(f.slice(0, -5))) mal.push('ilustración que no sale en ningún sitio: ' + f);
const H = /HABLAN = (\[[^\]]*\]|[^;]*?split\(' '\))/.exec(src), ids = (H?.[1].match(/'([^']+)'/g) || []).join(' ').replace(/'/g, '').split(/\s+/).filter((x) => x && x !== 'sereno');
if (ids.length < 14) mal.push('no leo HABLAN'); for (const k of ids) for (const n of '23') for (const x of ['', '-h']) if (!CARAS.has(k + n + x)) falta.push(k + n + x); if (falta.length) console.log('por dibujar:', falta.join(' '));
console.log('gestos', [...G].map((c) => c + (uso[c] || 0)).join(' '), '· láminas', lam.size); for (const c of G) if (!uso[c]) mal.push('nadie usa ^' + c);
console.log(mal.length ? mal.join('\n') : 'BIEN'); process.exit(mal.length ? 1 : 0);
