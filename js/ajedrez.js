// El tablero de la doctora: un final por día. Mate en una, siempre. Iris deja la posición y una nota.
import * as audio from './audio.js';
const sfx = audio.sfx, wait = (ms) => new Promise((r) => setTimeout(r, ms));
// posición, soluciones y nota. Las que empiezan por «n» las mueven las negras: hace falta la reina.
const L = [
  ['6k1/5ppp/8/8/8/8/5PPP/4R1K1', 'e1e8', 'Murió en su propia casa, rodeado de los suyos. Nadie se apartó.'],
  ['k7/8/1K6/8/8/8/8/7R', 'h1h8', 'Causa de la muerte: un pasillo muy largo.'],
  ['5rk1/5ppp/8/8/8/3Q4/2B2PPP/6K1', 'd3h7', 'Una dama no llega sola a ningún sitio. Alguien la mira desde lejos.'],
  ['7k/R7/5N2/8/8/8/5PPP/6K1', 'a7h7', 'El caballo no toca a nadie. Sólo sujeta la puerta.'],
  ['r1b3rk/pp4pp/2p5/4N3/8/1P6/P4PPP/6K1', 'e5f7', 'Asfixia. Lo rodearon para protegerlo.'],
  ['5r2/4Nppk/8/8/8/R7/5PPP/6K1', 'a3h3', 'Salió a tomar el aire. No se lo recomiendo.'],
  ['2kr3r/p2n1ppp/2p5/8/5B2/8/PP3PPP/5BK1', 'f1a6', 'Dos testigos en diagonal. No se conocían.'],
  ['1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4', 'd1d8', 'Pasó en la ópera, en 1858. El muerto tenía mejores asientos.'],
  ['7k/6pp/3b4/8/7q/8/5PP1/5RK1', 'h4h2', 'n Juegan negras. Ya puedo. Gracias.'],
  ['3rkr2/8/8/8/2Q5/8/8/6K1', 'c4e6', 'Las torres no lo ahogaron. Sólo estaban ahí, muy rectas, mirando.'],
  ['3qkb1r/ppp2ppp/8/8/4N3/8/PPP1RPPP/6K1', 'e4f6', 'Dos avisos a la vez. No se puede contestar a los dos.'],
  ['6k1/5ppp/8/8/8/5b1q/5P2/5RK1', 'h3g2 h3h1', 'n Negras. Hay dos maneras. Me tranquiliza que haya dos.'],
  ['6rk/6pp/7N/8/2B5/8/5PPP/6K1', 'h6f7', 'La segunda vez que pasa lo mismo deja de ser un accidente.'],
  ['2k5/8/8/8/2b5/1q6/P7/K1R5', 'b3a2', 'n La última. Pierdo yo. No me avise.'],
];
export const FINALES = L.length;
const G = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }, N = { k: 'El rey', q: 'La reina', r: 'La torre', b: 'El alfil', n: 'El caballo', p: 'El peón' };
const casa = (i) => 'abcdefgh'[i % 8] + (8 - (i >> 3)), idx = (s) => 'abcdefgh'.indexOf(s[0]) + (8 - +s[1]) * 8;
function tablero(f) { const t = []; for (const c of f.replaceAll('/', '')) if (+c) for (let i = 0; i < +c; i++) t.push(null); else t.push(c); return t; }
function mueve(T, a, b) { // ¿se mueve así esa pieza?
  const p = T[a], w = p < 'a', k = p.toLowerCase(), dx = (b % 8) - (a % 8), dy = (b >> 3) - (a >> 3), ax = Math.abs(dx), ay = Math.abs(dy); if (T[b] && T[b] < 'a' === w) return false; if (k === 'n') return ax * ay === 2; if (k === 'k') return Math.max(ax, ay) === 1;
  if (k === 'p') { const d = w ? -1 : 1; return dx ? ax === 1 && dy === d && !!T[b] : !T[b] && (dy === d || (dy === 2 * d && a >> 3 === (w ? 6 : 1) && !T[a + 8 * d])); }
  if (!(((k === 'r' || k === 'q') && (!dx || !dy)) || ((k === 'b' || k === 'q') && ax === ay))) return false; const s = Math.sign(dx) + 8 * Math.sign(dy); for (let i = a + s; i !== b; i += s) if (T[i]) return false; return true;
}
export async function ajedrez(J) {
  const g = J.g, S = g.S, R = (J.rec.aj ||= { n: 0, d: 0 }), iris = S.rel.iris?.met; if (R.n >= L.length) return g.piensa('~ El tablero estaba puesto para empezar. Las blancas de su lado. Las negras del mío.\n~ Llevaba así una semana. Ninguno de los dos decía nada.');
  if (R.d === S.day) return g.piensa('~ Un final por día. Lo ponía en una tarjeta, con letra de receta: «Uno. No insista».'); const [f, sol, nota] = L[R.n], neg = nota[0] === 'n' && nota[1] === ' ', tx = neg ? nota.slice(2) : nota;
  if (neg && !S.done.includes('i1')) return g.piensa('~ Había una posición a medias. Faltaba la reina negra. En su sitio, un tapón de frasco esperaba con mucha dignidad.');
  if ((await g.conversa(() => g.di('~', `~ Una posición sobre el tablero y una tarjeta apoyada en el rey muerto. «${tx}»\n~ Debajo: «Mate en una».\n? Sentarme | 1\n? Hoy no | 0`))) !== '1') return;
  const T = tablero(f), A = (J.act = { k: 'ajedrez', c: 60, s: null, mal: 0, r0: false }); g.mode = 'juego';
  const d = g.ui.panelJuego('ajedrez', `<div class="tab">${T.map((p, i) => `<button data-i="${i}" class="${((i % 8) + (i >> 3)) % 2 ? 'o' : ''}" aria-label="${casa(i)}">${p ? `<b class="${p < 'a' ? 'w' : 'n'}">${G[p.toLowerCase()]}\uFE0E</b>` : ''}</button>`).join('')}</div><p>Juegan ${neg ? 'negras' : 'blancas'}. Mate en una.</p>`, (k) => tecla(k)), B = [...d.querySelectorAll('[data-i]')];
  const pinta = () => B.forEach((b, i) => { b.classList.toggle('cur', i === A.c); b.classList.toggle('sel', i === A.s); }), dice = (t) => g.ui.panelJuegoTxt(t), mia = (i) => T[i] && T[i] < 'a' === !neg;
  const toca = async (i) => {
    if (A.fin0) return; A.c = i; if (mia(i)) { A.s = A.s === i ? null : i; sfx('tic'); return pinta(); } if (A.s == null) { sfx('no'); dice(T[i] ? 'Ésa es de la doctora.' : 'Ahí no hay nadie.'); return pinta(); }
    const a = A.s, p = T[a].toLowerCase(); if (!mueve(T, a, i)) { sfx('no'); dice(`${N[p]} no se mueve así.`); A.s = null; return pinta(); } sfx('clac'); const h = B[a].innerHTML, h2 = B[i].innerHTML; B[i].innerHTML = h; B[a].innerHTML = ''; A.s = null; pinta();
    if (sol.split(' ').includes(casa(a) + casa(i))) { A.fin0 = 1; A.r0 = true; sfx('stamp'); dice('Mate.'); await wait(g.auto ? 5 : 1300); if (J.act === A) J.salir(); return; }
    A.fin0 = 1; A.mal++; dice(['Todavía respira.', 'Se escapa. Y encima saluda.', 'Casi. En un certificado no se pone «casi».', '«Vuelva a mirar. Mirar no duele.» Lo ponía en el dorso.'][Math.min(3, A.mal - 1)]); await wait(g.auto ? 5 : 950); B[a].innerHTML = h; B[i].innerHTML = h2; A.fin0 = 0;
  };
  const tecla = (k) => { if (k === 'esc') return J.salir(); const m = { left: -1, right: 1, up: -8, down: 8 }[k]; if (m) { const n = A.c + m; if (n >= 0 && n < 64 && !(Math.abs(m) === 1 && n >> 3 !== A.c >> 3)) A.c = n; sfx('ui'); return pinta(); } if (k === 'ok') toca(A.c); };
  d.querySelector('.tab').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) toca(+b.dataset.i); }; pinta(); A.sol = () => { const s = sol.split(' ')[0]; A.c = idx(s.slice(0, 2)); tecla('ok'); A.c = idx(s.slice(2)); tecla('ok'); };
  if (!(await new Promise((r) => (A.fin = r)))) return; R.n++; R.d = S.day; g.avanza(0.4); g.sube('ojo', A.mal ? 2 : 4, 'ajedrez'); const n = R.n, fin = n >= L.length;
  await g.piensa(fin ? `~ Tumbé al rey blanco con un dedo. Era el de ella.\n~ Dentro de la caja de las piezas había un papel doblado. «Ha tardado catorce días en ganarme. Yo tardé once años en dejarme ganar. I. V.»` : [A.mal ? '~ Mate. A la primera no, pero mate. Le di la vuelta a la tarjeta y dejé la hora apuntada.' : '~ Mate. Dejé al rey tumbado. Es la costumbre. También es la costumbre de la casa.', '~ Al día siguiente habría otra. Era como tener correspondencia con alguien muy callado.', '~ Escribí «mate» en la tarjeta. Ella había dejado el hueco justo para la palabra.'][n % 3]);
  if (iris) await g.di('~', `* rel iris ${fin ? 6 : 1}`); g.save();
}
