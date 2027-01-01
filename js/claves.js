// Palabras clave en color: personas, sitios, objetos y pistas, y horas. En los diálogos, los avisos, el cuaderno y las misiones.
import { NPCS } from './data.js';
import { PLACES } from './terrain.js';

const APE = { vera: ['Quint'], odile: ['Crane'], rox: ['Doyle'], iris: ['Volkov'], sunny: ['Baptiste'], bell: ['capitán Bell', 'Bell'], gus: ['Harrow'], nell: ['Abbott'], lasalle: ['Lasalle'], dorian: ['Wells'], eddie: ['Pym'], maud: ['Maud Ames', 'señor Ames'] };
const GENTE = [...Object.entries(NPCS).flatMap(([k, n]) => [n.n, n.c.replace(/^El /, ''), ...(APE[k] || [])]), 'Lena Marlowe', 'Lena', 'Ada Marsh', 'Ada', 'Danny Harrow', 'Danny', 'Harold Finch', 'Harold', 'Tom Abbott', 'Sam Pike', 'Eli Pike', 'Okafor', 'Margaret', 'el sereno'];
const SITIOS = [...Object.values(PLACES).map((p) => p.name.replace(/^(La|Los|Las|El) (?=[a-z])/, '')), 'Isla Merrow', 'Merrow', 'Medianoche', 'Benny’s', 'Radio Merrow', 'Punta Merrow', 'Santa Cecilia', 'cabaña de Ada', 'cabaña', 'emisora', 'faro', 'capilla', 'clínica', 'comisaría', 'cementerio', 'lonja', 'el Pico', 'estanque', 'pantalán', 'bodega', 'la feria', 'la noria', 'el taller', 'al taller', 'del taller', 'embarcadero', 'el despacho', 'del despacho', 'banco del roble', ...[101, 107, 204, 306, 307].flatMap((n) => ['la ' + n, 'habitación ' + n])];
const COSAS = ['Perpetua', 'expediente Marlowe', 'expediente', 'bobina A', 'bobina', 'caja B', 'póliza', 'petaca', 'libro de registro', 'libro de amarres', 'diario del faro', 'partida de nacimiento', 'parte de la centralita', 'centralita', 'mesa de escucha', 'reloj de pie', 'reloj de la emisora', 'reloj de la pared', 'tumba cuarenta y uno', 'carta 107', 'transistor', 'metrónomo', 'reina negra', 'mechero de plata', 'mechero', 'partitura', 'cuentakilómetros', 'libreta de averías', 'caja de herramientas', 'caña de pescar', 'linterna', 'cámara instantánea', 'botas de goma', 'hacha', 'bicicleta', 'ganzúas', 'cizalla', 'llave inglesa', 'walkie-talkie', 'llave de la 306', 'llave de la 307', 'llave de la cabaña', 'papeles de la bodega', 'Halcyon Mutual'];
const HORAS = ['las tres y siete', 'tres y siete', '3:07', '2:50', '(?:18|19|20) de octubre', 'el dieciocho de octubre', 'diecinueve de octubre', 'octubre de(?:l| 19)?74', 'octubre del setenta y cuatro'];
const N = 'una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce', FR = `(?: y media| y cuarto| menos cuarto| y siete)?(?: de la (?:mañana|tarde|noche|madrugada))?`;
const CUANDO = [`(?:a partir de|después de|antes de|desde|hasta|entre|a) las? (?:${N})(?: y las? (?:${N}))?${FR}`, `de (?:${N}) a (?:${N})(?: de la (?:mañana|tarde|noche))?`, 'a última hora de la tarde', '(?:al|cuando|a que) (?:caer|caiga) la (?:tarde|noche)', 'antes de que anochezca', 'cuando anochezca', '(?:por|esta) (?:la )?(?:mañana|tarde|noche)', 'mañana por la (?:mañana|tarde|noche)', 'de (?:noche|día)(?! de)', '(?:los|el) (?:lunes|martes|miércoles|jueves|viernes|sábados?|domingos?)', 'ferry de las (?:ocho y media|8:30)', '8:30'];

// lo que quiere decir cada color, en los diálogos, en el cuaderno y en los careos: siempre lo mismo
export const COLOR = { p: ['Quién', 'Personas, y lo que hicieron con otros', 'quién'], l: ['Dónde', 'Sitios, y dónde estaba cada uno', 'dónde'], o: ['Qué', 'Objetos, papeles y lo que pasó de verdad', 'qué'], h: ['Cuándo', 'Horas y días', 'cuándo'] };
export const chapas = (c) => [...(c || '')].map((k) => `<span class="chp ${k}">${COLOR[k][0]}</span>`).join('');
export const leyenda = (largo) => (largo ? `<ul class="col">${Object.entries(COLOR).map(([k, [n, d]]) => `<li><span class="chp ${k}">${n}</span><span>${d}</span></li>`).join('')}</ul>` : Object.entries(COLOR).map(([k, [n]]) => `<span class="k ${k}">${n}</span>`).join(''));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), ord = (L) => [...new Set(L)].sort((a, b) => b.length - a.length);
const monta = (cuando) => { const T = new Map(), pon = (L, k) => { for (const x of L) T.has(x.toLowerCase()) || T.set(x.toLowerCase(), [k, x]); }; pon(COSAS, 'o'); pon(SITIOS, 'l'); pon(GENTE, 'p'); const H = cuando ? [...CUANDO, ...HORAS] : HORAS; return { T, re: new RegExp(`(?<=^|[^\\p{L}\\p{N}^]|\\^[a-zñ])(?:${ord([...COSAS, ...SITIOS, ...GENTE]).map(esc).join('|')}|(?<h>${H.join('|')}))(?![\\p{L}\\p{N}])`, 'giu') }; };
let A = null, B = null;
// h: texto ya escapado, puede llevar etiquetas. cuando: también los «a partir de las nueve» de las misiones
export function claves(h, cuando = false) {
  const { T, re } = cuando ? (B ||= monta(true)) : (A ||= monta(false)), visto = new Set();
  return h.replace(/<[^>]+>|[^<]+/g, (t) => (t[0] === '<' ? t : t.replace(re, (m, ...a) => {
    const g = a[a.length - 1], b = m.toLowerCase(), [k, x] = g?.h ? ['h', ''] : T.get(b) || []; if (!k || visto.has(b)) return m; // una vez por texto basta
    if (/\p{Lu}/u.test(x) && (m.slice(1) !== x.slice(1) || (m[0] !== x[0] && /\p{Lu}/u.test(x[0])))) return m; // «el pico de la sábana» no es el Pico
    visto.add(b); return `<span class="k ${k}">${m}</span>`;
  })));
}
