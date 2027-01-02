// Mete los modelos de la nana (gente/<id>.js, .png y -cara.png) en un solo archivo, gente/recuerdo.js. node tools/modelos/junta.mjs
import fs from 'node:fs'; const RECUERDO = ['ada', 'leo3', 'leo7', 'leo7ab', 'leo19'];
const R = new URL('../../gente/', import.meta.url), b = (f) => 'data:image/png;base64,' + fs.readFileSync(new URL(f, R)).toString('base64'), C = new Map(), L = [];
const cara = (id) => { const d = b(id + '-cara.png'); if (!C.has(d)) { C.set(d, 'c' + C.size); L.push(`const ${C.get(d)} = '${d}';`); } return C.get(d); };
const P = RECUERDO.map((id) => { const c = cara(id), m = fs.readFileSync(new URL(id + '.js', R), 'utf8').replace(/^export default/, '').trim().replace(/;$/, ''); return `${id}: { m: ${m}, t: '${b(id + '.png')}', f: ${c} }`; });
fs.writeFileSync(new URL('recuerdo.js', R), L.join('\n') + `\nexport default {\n${P.join(',\n')}\n};\n`); console.log('gente/recuerdo.js', fs.statSync(new URL('recuerdo.js', R)).size);
