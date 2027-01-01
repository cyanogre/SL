// Lo que se dice tiene que pasar donde se dice: nadie seca la barra en mitad de la calle.
// Sitios: una sala ('bar', 'hotel', 'clinica'…), 'dentro', 'fuera' o una zona al aire libre de las de abajo. Varios, separados por '|'.
import { AUN3, INI3, PASO3 } from './trio.js';
const ZONAS = { taller: [59.5, 136, 13], muelle: [20, 170, 27], embarcadero: [54.5, 158, 9], choza: [-100.5, 63.5, 12], tumbas: [-15, 59, 21] };
export const SALA_N = { bar: 'en el Medianoche', hotel: 'en el hotel', poli: 'en la comisaría', benny: 'en la tienda de Benny', clinica: 'en la clínica', capilla: 'en la capilla', despacho: 'en el despacho de Victor', taller: 'en el taller, junto a la lonja', muelle: 'en el pantalán', embarcadero: 'en el embarcadero', choza: 'en su choza de la playa', tumbas: 'en el cementerio', fuera: 'al aire libre' };
export function aqui(g, w) { if (!w) return true; const P = g.player.pos; return w.split('|').some((k) => (k === 'fuera' ? !g.sala : k === 'dentro' ? !!g.sala : ZONAS[k] ? !g.sala && Math.hypot(P.x - ZONAS[k][0], P.z - ZONAS[k][1]) < ZONAS[k][2] : g.sala === k)); }
export const sitioTxt = (w) => w.split('|').map((k) => SALA_N[k]).join(' o ');

// dónde empieza cada historia, cuando lo que se cuenta sólo puede pasar allí
export const INI = { v2: 'poli', v3: 'poli', r1: 'bar', r2: 'bar', l1: 'hotel', l3: 'hotel', l4: 'hotel', l5: 'hotel', i1: 'clinica', i2: 'clinica', i3: 'clinica', i5: 'clinica', s1: 'taller', s4: 'embarcadero|taller', n3: 'hotel', n4: 'hotel', y1: 'benny', x4: 'hotel', ...INI3 };
// y dónde sigue, paso a paso
export const PASO = {
  'v1.1': 'poli', 'v2.0': 'fuera', 'v2.1': 'fuera', 'r1.1': 'bar', 'r2.1': 'bar', 'l1.0': 'hotel', 'i1.1': 'clinica', 'i3.1': 'clinica', 's1.0': 'taller', 's2.1': 'taller', 'n1.0': 'hotel', 'n2.0': 'hotel', 'g1.0': 'choza', 'g2.0': 'choza', 'o1.0': 'tumbas', 'o2.1': 'tumbas', 'z1.0': 'hotel', 'x1.1': 'hotel', 'x3.0': 'poli', 'y1.1': 'benny', 'y2.1': 'benny', 'd1.1': 'fuera',
  'c2.0': { nell: 'hotel', benny: 'benny', rox: 'bar', iris: 'clinica' }, 'c2.2': 'fuera', 'c3.4': 'benny', 'c3.6': 'clinica', 'c3.7': 'hotel', 'c4.1': 'taller|embarcadero', 'c5.2': 'fuera', 'c5.4': 'clinica', 'c6.2': 'bar', ...PASO3,
};
export const delPaso = (q, i, id) => { const w = PASO[q + '.' + i]; return typeof w === 'object' ? w[id] : w; };
export const ENCARGO = { n3: 'hotel', r1: 'bar', r2: 'bar', i1: 'clinica', i2: 'clinica', g1: 'fuera', s1: 'taller', c2: 'hotel', q1: 'poli' };

// quien se cruza con Leo en otra parte se lo dice, a su manera
const AUN = {
  vera: ['^nEn comisaría, Marsh. ^pAquí no tengo dónde apuntarlo.', '^nEso lo vemos en mi mesa. ^nAquí nos está mirando una señora.'],
  odile: ['^aArriba, ¿vale? ^nAllí te lo enseño todo.', '^nEso mejor en el cementerio. ^iAquí me pierdo.'],
  rox: ['^nEso, en el bar, cielo. ^aAquí soy una señora que pasea.', '^pPásate luego por el Medianoche. ^nAquí no tengo ni dónde apoyarte una copa.'],
  clara: ['^nPásate por el hotel, ¿quieres? ^iAquí no llevo la libreta.', '^nEso en recepción. ^gQue he salido para que no me pregunte nadie nada.'],
  iris: ['^nVenga a la clínica. ^nAquí hay mala luz.', '^nEn la consulta, señor Marsh. ^pNo me gusta diagnosticar de pie.'],
  sunny: ['^a¡En el taller! ^nAquí no tengo ni un destornillador.', '^s¡Ay, sí! ^nPero luego, en el taller, que allí lo tengo todo tirado a mano.'],
  gus: ['^nAquí no.', '^nLuego. ^nAllí abajo.'],
  nell: ['^nEso, en la cocina, hijo. ^aAquí no tengo ni un plato.', '^nVente luego al hotel. ^nQue de pie no se habla de nada bueno.'],
  benny: ['^pAquí no. ^cEn la tienda.', '^cMás bajo. ^nLuego te pasas y lo vemos con la puerta cerrada.'],
  dorian: ['^nEsto mejor dando un paseo. ^aAquí dentro se oye todo.'], vivian: ['^nEn el hotel, señor Marsh. ^iAquí me da un poco de apuro.'], bell: ['^nLuego, hijo. ^aBúscame por el muelle.'], lasalle: ['^pPerdone, ¿no íbamos a vernos en el hotel?'], ...AUN3,
};
export const aun = (g, id) => { const L = AUN[id]; return L[(g.S.day + (g.S.hour | 0)) % L.length]; };
// «[bar]texto»: sólo allí. Devuelve los que valen aquí, ya sin la marca
export const valen = (g, L) => L.filter((t) => { const m = /^\[([^\]]+)\]/.exec([].concat(t)[0]); return !m || aqui(g, m[1]); }).map((t) => (Array.isArray(t) ? [t[0].replace(/^\[[^\]]+\]/, ''), ...t.slice(1)] : t.replace(/^\[[^\]]+\]/, '')));
