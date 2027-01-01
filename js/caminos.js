// Leo no ha estado nunca en la isla: nadie le manda a un sitio sin decirle cómo se va. Y si no hay a quien preguntar, mira el plano del ferry.
// S.sab: los sitios de los que sabe algo (1, se lo han explicado; 2, ha estado)
import { PLACES } from './terrain.js';
import { delPaso } from './sitios.js';
const L = { // x, z, radio, «al sitio», cómo se va
  hotel: [30, 107, 14, 'al hotel', 'Al fondo de la plaza, el del rótulo rojo.'],
  puerto: [20, 126, 20, 'al puerto', 'Cruzando la plaza, donde atraca el ferry.'],
  muelle: [20, 172, 26, 'al pantalán', 'Desde la plaza, todo recto hacia el mar, hasta que se acaben las tablas.'],
  roble: [8.6, 129, 11, 'al banco del roble', 'En la plaza, junto al agua. Mirando al mar, a la derecha: el único árbol grande.'],
  poli: [52, 107, 12, 'a la comisaría', 'Saliendo del hotel, a la izquierda. La puerta del farol azul.'],
  benny: [64, 106, 11, 'a la tienda de Benny', 'Saliendo del hotel, a la izquierda, pasada la comisaría. Tiene el nombre en el escaparate.'],
  bar: [1, 107, 12, 'al Medianoche', 'Saliendo del hotel, a la derecha, en la misma acera. De noche se ve el letrero.'],
  clinica: [83, 101, 13, 'a la clínica', 'Por la calle del hotel hacia la izquierda, hasta donde se acaban las casas.'],
  taller: [60, 138, 13, 'al taller de la lonja', 'Por el borde del puerto, mirando al mar hacia la izquierda. Pegado a la lonja.'],
  embarcadero: [54, 158, 11, 'al embarcadero', 'Pasado el taller de la lonja, donde están amarradas las barcas pequeñas.'],
  capitan: [62, 122, 10, 'a casa del capitán', 'Por el borde del puerto, hacia la lonja. Una casa blanca con un salvavidas en la pared.'],
  cabana: [-30, 102, 13, 'a la cabaña', 'Por la calle del hotel hacia la derecha. Se pasa el bar y se sigue, sin subir, hasta la cala de poniente.'],
  capilla: [11, 50, 13, 'a Santa Cecilia', 'Entre el hotel y el bar salen unos escalones. Son ciento siete y acaban en la puerta.'],
  cementerio: [-16, 60, 15, 'al cementerio', 'Entre el hotel y el bar salen unos escalones. Antes de llegar a la capilla hay un camino a la izquierda.'],
  casanegra: [-30, 61, 11, 'a la casa negra', 'Es el camino del cementerio, pero sin entrar. Se sigue un poco más.'],
  playa: [-108, 80, 22, 'a la playa de la Feria', 'Por la calle del hotel hacia la derecha, hasta la carretera. Se pasa el motel y se baja: se ve la noria desde lejos.'],
  choza: [-99, 63, 12, 'a la choza de Gus', 'Hacia la playa de la Feria, por la carretera del motel. Al final de la arena hay una choza con redes.'],
  motel: [-88, 104, 14, 'al motel', 'Por la calle del hotel hacia la derecha, saliendo del pueblo.'],
  campo: [98, 50, 18, 'a los campos de los Harrow', 'Pasada la clínica, la carretera sube hasta las calabazas. El granero está arriba.'],
  estanque: [67, 2, 16, 'al estanque', 'Entre el hotel y la comisaría sale un camino de huertas. Todo para arriba, y al final a la derecha.'],
  faro: [142, 17, 16, 'al faro', 'Pasada la clínica se sube hasta las calabazas. Allí sale un sendero a la derecha, hacia la punta.'],
  radio: [60, -76, 17, 'a Radio Merrow', 'Por la carretera de las calabazas, siempre hacia el norte. Hay un derrumbe y, más allá, una antena.'],
  piano: [80, -62, 14, 'hasta ese piano', 'Por la carretera de las calabazas, hacia el norte. Antes de la emisora hay que meterse entre los árboles.'],
  cima: [-22, -45, 14, 'al Pico', 'Detrás de la capilla empieza el sendero. Da vueltas, pero siempre sube.'],
  abedules: [-62, 21, 16, 'a los abedules', 'Detrás de la capilla empieza un sendero. Cuando se parte en dos, el de la izquierda.'],
};
// pasos cuyo sitio no sale del propio paso, y los que nadie tiene por qué explicar en ese momento (lo piensa él)
const FIJO = { 'n1.0': 'cima', 'n2.0': 'abedules', 'd1.0': 'playa', 'g1.0': 'estanque', 'i3.0': 'cabana', 'o1.0': 'capilla', 'o5.0': 'casanegra', 'r2.0': 'piano', 's2.0': 'campo', 'b3.1': 'capitan', 'e1.1': 'hotel', 'e3.0': 'muelle', 'n4.0': 'benny', 'b3.0': 'benny', 'd3.0': 'benny', 'y3.1': 'benny', 'y4.1': 'benny', 'c2.7': 'bar', 'r3.0': 'bar', 'd2.2': 'bar', 'i2.0': 'clinica', 'b2.0': 'muelle', 'g3.1': 'choza' }, SOLO = new Set(['c5.0', 'c5.5']);
const SALA = { h306: 'hotel', h307: 'hotel', despacho: 'hotel', bodega: 'hotel', tumbas: 'cementerio' };
// cada uno empieza a explicarse a su manera
const ABRE = {
  clara: ['^nEs fácil.', '^oEspere, que se lo digo bien.'], claraT: ['^nEs fácil.', '^oEspera, que te lo digo bien.'], nell: ['^nNo tiene pérdida, hijo.', '^aAquí no se pierde nadie.'], benny: ['^nMira.', '^oTe lo dibujaría, pero no tengo papel.'], rox: ['^nEs fácil, cielo.', '^hCon esos zapatos, despacio.'],
  iris: ['^nEscuche.', '^nEstá a un paseo.'], gus: ['^nA pie.', '^n¿Ves la calle? Pues por ahí.'], odile: ['^a¡Ay, claro, que no eres de aquí!', '^nEs un paseo muy bonito.'], sunny: ['^a¡Está chupado!', '^nAtento.'], vera: ['^nTome nota.', '^nNo tiene pérdida, Marsh.'],
  bell: ['^aSe lo explico en un momento.', '^nEn una isla siempre se llega, Leo.'], lasalle: ['^nCon mucho gusto.', '^nPermítame.'], dorian: ['^nYo me perdí la primera vez.', '^hPreguntando. Así fui yo.'], vivian: ['^nMe lo explicaron a mí el primer día.', '^nCreo que es así.'], eddie: ['^aEn taxi, conmigo. ^nA pie, es lo siguiente.', '^nJefe, eso me lo sé dormido.'],
  maud: ['^nEstá en mi plano.', '^nApunte.'], toby: ['^a¡Yo lo sé!', '^nEs superfácil.'],
};
const PIDE = ['¿Por dónde se va ', '¿Cómo se llega ', 'No sé ir '];
const dist = (k, x, z) => Math.hypot(L[k][0] - x, L[k][1] - z);
function sab(S) { // en las partidas de antes: lo que quede cerca de lo ya visto
  if (S.sab) return S.sab; const o = (S.sab = { hotel: 1, puerto: 2, muelle: 2 }), V = S.seen || [], viejo = S.day > 3 || S.done.includes('c1'); for (const k in L) if (V.some((p) => p !== 'puerto' && PLACES[p] && dist(k, PLACES[p].x, PLACES[p].z) < 20)) o[k] = 2; if (viejo) for (const k of ['poli', 'benny', 'bar', 'roble', 'clinica']) o[k] = 2; return o;
}
export const sabe = (g, k) => !k || !!sab(g.S)[k];
// qué sitio es el de un paso; nulo si depende de por dónde ande alguien
export function sitio(g, q, i, p) {
  const c = `${q.id}.${i}`; if (FIJO[c]) return FIJO[c]; const e = p?.en; if (!e) return null; const id = e.npc || e.npcs?.[0]; if (id) { const w = delPaso(q.id, i, id)?.split('|')[0]; return w && L[SALA[w] || w] ? SALA[w] || w : null; }
  let x, z; if (e.zona) [x, z] = e.zona; else { const s = e.sala || (e.it && g.it([].concat(e.it)[0])?.sala), t = s ? g.vec.puertaDe(s) : e.it && g.it([].concat(e.it)[0]); if (s && L[SALA[s] || s]) return SALA[s] || s; if (!t) return e.ev === 'abre' && e.k === 'valla' ? 'radio' : null; x = t.x; z = t.z; }
  let b = null, m = 1e9; for (const k in L) { const d = dist(k, x, z) / L[k][2]; if (d < m) { m = d; b = k; } } return m < 1.2 ? b : null;
}
export const deAhora = (g, q) => { const s = g.S.q[q.id]; return s ? sitio(g, q, s.p, g.trama.paso(q)) : null; };
async function dicen(g, id, k, A) { const n = (g.S.flags.pregunta = (g.S.flags.pregunta || 0) + 1), P = PIDE[n % PIDE.length], a = k === 'choza' && id === 'gus' ? 'a tu choza' : L[k][3]; g.S.sab[k] = 1; await g.trama.di(id, `- ${P}${a}${P[0] === '¿' ? '?' : '.'}\n${A[n % A.length]} ^p${L[k][4]}`); }
// al acabar de hablar: si lo siguiente es ir a un sitio que no conoce, pregunta
export async function explica(g, id, q, i) {
  while (q && i >= q.pasos.length) { q = g.trama.map[q.sig]; i = 0; } const A = ABRE[id === 'clara' && g.S.flags.hielo_clara ? 'claraT' : id]; if (!q || !A || SOLO.has(`${q.id}.${i}`)) return; const r = q.pasos[i], p = r.antes || (r.cadena ? { en: { npcs: [r.cadena[0][0]] } } : r), k = sitio(g, q, i, p); if (sabe(g, k)) return; await dicen(g, id, k, A);
}
// en una cadena, el que habla manda al siguiente
export async function manda(g, id, q, i) { const p = q.pasos[i], s = g.S.q[q.id], c = p.cadena?.find(([k]) => k !== id && !s.d?.[k]); if (!c) return explica(g, id, q, i + 1); const w = delPaso(q.id, i, c[0]), k = SALA[w] || w, A = ABRE[id]; if (!L[k] || !A || sabe(g, k)) return; await dicen(g, id, k, A); }
// a solas: lo que dice el plano
export function plano(g, q) { const k = deAhora(g, q); if (sabe(g, k) || g.trama.espera(q)) return ''; g.S.sab[k] = 1; return ` A ver el plano del ferry. ${L[k][4]}`; }
export function anda(g) { if (g.sala || g.hora.on) return; const o = sab(g.S), [x, z] = g.fuera(); for (const k in L) if (o[k] !== 2 && dist(k, x, z) < L[k][2]) o[k] = 2; }
// para el mapa: de los sitios con nombre, los que conoce de oídas
export const deOidas = (g, k) => !!sab(g.S)[k];
