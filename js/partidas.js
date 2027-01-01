// Las tres partidas. Cada una ocupa su hueco, con su propia «última mañana sin deudas». node tests/huecos.mjs
import { fecha, hora } from './ui.js';
const lee = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const KEY = 'merrow-v1', CAP = ['Recién llegado', 'Capítulo uno', 'Capítulo dos', 'Capítulo tres', 'Capítulo cuatro', 'Capítulo cinco', 'Capítulo seis', 'Capítulo siete', 'Capítulo ocho'], N = ['uno', 'dos', 'tres'];
export const HUECOS = [1, 2, 3], llave = (n) => (n > 1 ? `${KEY}-p${n}` : KEY); // la primera usa la llave de siempre: quien ya jugaba no pierde nada
export const partida = (n) => { const s = lee(llave(n)); return s?.v === 1 ? s : null; }, manana = (n) => lee(llave(n) + '-m');
export const graba = (n, S) => pon(llave(n), S) && pon(KEY + '-hueco', n), grabaManana = (n, S) => pon(llave(n) + '-m', S);
export const vacia = (n) => { try { localStorage.removeItem(llave(n)); localStorage.removeItem(llave(n) + '-m'); } catch {} };
export const ultimo = () => { const n = +lee(KEY + '-hueco') || 1; return partida(n) ? n : HUECOS.find(partida) || 1; };
const cap = (S) => +(Object.keys(S.q).concat(S.done).filter((k) => /^c\d/.test(k)).map((k) => k[1]).sort().pop() || 0);
export const resumen = (S) => { const F = fecha(S.day); return `${F.s} ${F.n} de ${F.m}, ${hora(S.hour)}`; };
const fila = (n, aqui) => { const S = partida(n); return { t: `Partida ${N[n - 1]}${aqui === n ? ' (ésta)' : ''}`, s: S ? `${CAP[cap(S)] || ''} · ${resumen(S)} · $${S.money}` : 'Vacía', v: n }; };
const pisa = (ui, n, t) => ui.lista(`Se borrará la partida ${N[n - 1]}`, [{ t, s: resumen(partida(n)), v: 1 }, { t: 'Dejarla como está', v: 0 }]);
// desde el título. Devuelve { n, nueva } o nada
export async function elige(ui) {
  for (;;) {
    const n = await ui.lista('Partidas', HUECOS.map((i) => fila(i))); if (!n) return null; if (!partida(n)) return { n, nueva: 1 };
    const v = await ui.lista(`Partida ${N[n - 1]}`, [{ t: 'Continuar', s: resumen(partida(n)), v: 'c' }, { t: 'Empezar de nuevo', s: 'El ferry vuelve a salir', v: 'n' }, { t: 'Borrar la partida', v: 'b' }]);
    if (v === 'c') return { n }; if (v === 'n' && (await pisa(ui, n, 'Empezar de nuevo'))) return { n, nueva: 1 }; if (v === 'b' && (await pisa(ui, n, 'Borrarla'))) vacia(n);
  }
}
// desde el cuaderno: la de siempre, o una copia en otro hueco. Se sigue jugando en la misma
export async function guarda(g) {
  const n = await g.ui.lista('Guardar en…', HUECOS.map((i) => fila(i, g.ranura))); if (!n) return; if (n !== g.ranura && partida(n) && !(await pisa(g.ui, n, 'Guardar encima'))) return;
  let ok = g.save(); if (n !== g.ranura && ok) { const S = partida(g.ranura), m = manana(g.ranura); vacia(n); ok = graba(n, S) && (!m || grabaManana(n, m)); graba(g.ranura, S); } g.ui.toast(ok ? `Guardado en la partida ${N[n - 1]}` : 'No se ha podido guardar: el navegador no me deja');
}
