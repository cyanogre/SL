// Que nada se pise en las conversaciones: bustos, nombre, texto, opciones, avisos y reloj, con las frases y las opciones más largas
// del juego, en cinco pantallas. Uso: node tests/solapes.mjs [ancho alto]
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { play } from './harness.mjs';
const AQUI = fileURLToPath(import.meta.url), TAM = [[390, 780], [360, 640], [844, 390], [1280, 720], [1920, 1080]], [w, h] = process.argv.slice(2).map(Number);
if (!w) {
  const cola = [...TAM], mal = [];
  const corre = async () => {
    while (cola.length) {
      const t = cola.shift();
      await new Promise((r) => {
        let o = ''; const k = spawn(process.execPath, [AQUI, ...t]);
        k.stdout.on('data', (d) => (o += d)); k.stderr.on('data', (d) => (o += d));
        k.on('close', (c) => { console.log(`== ${t.join('×')}\n${o}`); if (c) mal.push(t.join('×')); r(); });
      });
    }
  };
  await Promise.all([corre(), corre(), corre()]); console.log(mal.length ? 'Con solapes: ' + mal : 'Sin solapes'); process.exit(mal.length ? 1 : 0);
}

// ---------- frases y opciones de todo el juego, sacadas del texto fuente ----------
const JS = AQUI.replace(/tests\/solapes\.mjs$/, 'js/'), frases = { leo: new Set(), otro: new Set(), nar: new Set() }, grupos = [];
for (const f of fs.readdirSync(JS).filter((f) => f.endsWith('.js'))) {
  let G = []; const cierra = () => { if (G.length > 1) grupos.push(G); G = []; };
  for (const s of fs.readFileSync(JS + f, 'utf8').split(/\n|\\n|`/)) {
    const l = s.trim(), m = l.match(/^\?\s+([^|]{3,140})\|\s*\w+/); if (m) { G.push(m[1].trim()); continue; } cierra();
    if (/\$\{|=>|;$|\bconst\b|\bg\./.test(l) || l.length < 30) continue;
    if (/^- /.test(l)) frases.leo.add(l.slice(2)); else if (/^~ /.test(l)) frases.nar.add(l.slice(2)); else if (/^(@\w+ )?\^[a-z]/.test(l)) frases.otro.add(l.replace(/^@\w+ /, '').replace(/^\^[a-z]/, ''));
  }
  cierra();
}
const largas = (S) => [...S].sort((a, b) => b.length - a.length).filter((_, i) => [0, 1, 4, 30].includes(i)), T = { leo: largas(frases.leo), otro: largas(frases.otro), nar: largas(frases.nar) };
const pesa = (G) => G.reduce((a, t) => a + 26 + t.length, 0), ops = grupos.sort((a, b) => pesa(b) - pesa(a)).filter((_, i) => [0, 1, 3, 12].includes(i));

const medir = async ({ T, ops, save }) => {
  const g = game, ui = g.ui, todos = (s) => [...document.querySelectorAll(s)], fallos = [], espera = (ms) => new Promise((r) => setTimeout(r, ms * 12)), quieta = async () => { await espera(60); for (let i = 0; i < 40 && document.getAnimations().some((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations !== Infinity); i++) await espera(25); }; // hasta que no se mueva nada
  g.S = JSON.parse(save); g.arranca(); g.sync(); g.sala = null; g.int.mete(null); g.S.hour = 12; g.mode = 'dialog'; document.body.dataset.m = 'dialog'; g.rapido = true; for (let i = 0; i < 20; i++) g.step(0.05);
  const rect = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, letra = (e) => { const g = document.createRange(); g.selectNodeContents(e); return rect(g); };
  const pisa = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 2 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 2, fuera = (a) => a[0] < -1 || a[1] < -1 || a[2] > innerWidth + 1 || a[3] > innerHeight + 1;
  const ve = (e) => { if (!e || e.hidden) return false; let o = 1; for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden') return false; o *= +c.opacity; } return o > 0.4 && e.offsetWidth > 1; };
  let n = 0, alto = 0; const mide = (que) => {
    n++; const D = todos('.dlg'); if (D.length !== 1) { fallos.push(`${que}: ${D.length} diálogos a la vez`); return; }
    const d = D[0], q = (s) => d.querySelector(s), P = [], el = d.classList.contains('elige');
    if (q('p').textContent) P.push(['texto', letra(q('p'))]); if (ve(q('.caja > b')) && q('.caja > b').textContent) P.push(['nombre', rect(q('.caja > b'))]);
    for (const [s, m] of [['.izq', 'Leo'], ['.der', 'el otro']]) if (ve(q(s)) && !q(s).classList.contains('vacio')) P.push(['busto de ' + m, rect(q(s))]);
    d.querySelectorAll('.ops button').forEach((b, i) => P.push(['opción ' + (i + 1), rect(b)]));
    todos('.toast').filter(ve).forEach((b) => P.push(['aviso', rect(b)]));
    for (const s of ['.hor', '.mis']) { const e = document.querySelector(s); if (ve(e)) P.push([s === '.hor' ? 'reloj' : 'objetivo', rect(e)]); }
    const B = rect(q('.caja')); alto = Math.max(alto, (B[3] - B[1]) / innerHeight); if (fuera(B)) fallos.push(`${que}: la caja se sale`);
    P.forEach(([a, r], i) => {
      if (fuera(r)) fallos.push(`${que}: ${a} se sale de la pantalla (${r.map(Math.round)})`);
      if (/opción|reloj|aviso|objetivo/.test(a) && pisa(r, B)) fallos.push(`${que}: ${a} pisa la caja`);
      for (const [b, s] of P.slice(i + 1)) if (pisa(r, s)) fallos.push(`${que}: ${a} pisa ${b}`);
    });
    if (!el) { const p = letra(q('p')); if (p[3] > B[3] + 1 || p[1] < B[1] - 1) fallos.push(`${que}: el texto se sale de su caja`); }
  };
  const seguir = async () => { ui.key('ok'); await espera(25); };
  for (const id of ['clara', 'dorian']) {
    for (const [k, L] of [['otro', T.otro], ['leo', T.leo], ['~', T.nar]]) for (const t of L) { const pr = ui.linea(k === 'otro' ? id : k, t, id); await quieta(); mide(`${id}/${k} «${t.slice(0, 26)}…»`); await seguir(); await pr; }
    for (const G of ops) { const pr = ui.elige(G.map((t, i) => ({ t, v: i, no: i === 1 ? 'Todavía no hay confianza para eso' : null })), id); await quieta(); mide(`${id}/opciones «${G[0].slice(0, 26)}…»`); ui.key('ok'); await pr; await espera(25); }
    ui.cierra(true); await quieta();
  }
  // pensamiento a solas, con avisos en pantalla
  ui.toast('Has encontrado una bobina de cinta con una fecha escrita a lápiz'); ui.toast('Ánimo +3'); ui.toast('Pescado: 2 caballas'); { const pr = ui.linea('~', T.nar[0], null); await quieta(); mide('a solas, con avisos'); await seguir(); await pr; } ui.cierra(true); await quieta();
  // dos conversaciones pedidas a la vez: la segunda espera
  { const a = g.conversa(() => g.di('clara', '^nUna frase cualquiera.'), 'clara'), b = g.conversa(() => g.di('gus', '^nOtra frase cualquiera.'), 'gus'); await quieta(); mide('dos a la vez'); let v = 0; Promise.all([a, b]).then(() => (v = 1)); for (let i = 0; i < 40 && !v; i++) { ui.key('ok'); await espera(60); if (todos('.dlg.on').length > 1) fallos.push('dos diálogos abiertos a la vez'); } if (!v) fallos.push('una conversación pedida a la vez que otra se queda colgada'); }
  // paseando: objetivo, reloj, energía, nombre del sitio, avisos y botones táctiles
  g.mode = 'play'; g.S.q.zz = 0; delete g.S.q.zz; for (let i = 0; i < 6; i++) g.step(0.05); for (let i = 0; i < 300 && +getComputedStyle(document.querySelector('#hud')).opacity < 0.98; i++) await espera(50); const reloj = window.setTimeout; window.setTimeout = () => 0; /* que no caduquen mientras se miden */ ui.lugar('Playa de la Feria', 'Cerrada por temporada'); ui.toast('Has encontrado una bobina de cinta con una fecha escrita a lápiz'); ui.toast('Ojo +3'); ui.toast('2 × Caballa'); window.setTimeout = reloj; ui.prompt([{ k: 'E', t: 'Hablar con el capitán Bell', f() {} }]);
  document.querySelector('.ene .lapiz')?.style.setProperty('--w', '120px'); for (const b of todos('.tb')) b.hidden = false; for (let i = 0; i < 90 && (+getComputedStyle(document.querySelector('.lug')).opacity < 0.98 || document.querySelector('.toast')?.getAnimations().some((a) => a.playState === 'running')); i++) await espera(25); n++;
  { const N = { '.mis': 'objetivo', '.hor': 'reloj', '.ene': 'energía', '.cua': 'cuaderno', '.lug': 'nombre del sitio', '.toast': 'aviso', '.prm button': 'acción', '.stick': 'mando', '.tb': 'botón' }, P = Object.entries(N).flatMap(([s, m]) => todos(s).filter(ve).map((e) => [m + (s === '.tb' ? ' ' + e.className : ''), rect(e)]));
    if (P.length < 8) fallos.push('paseando: faltan piezas en pantalla; sólo hay ' + P.map((x) => x[0]) + ' (modo ' + document.body.dataset.m + ' ' + document.body.className + ')'); P.forEach(([a, r], i) => { if (fuera(r)) fallos.push(`paseando: ${a} se sale`); for (const [b, s] of P.slice(i + 1)) if (pisa(r, s) && !(/^botón/.test(a) && /^botón/.test(b))) fallos.push(`paseando: ${a} pisa ${b}`); }); }
  return { n, alto, fallos: [...new Set(fallos)] };
};
await play(async (p, ok) => {
  const save = fs.readFileSync(new URL('./partidas/cap5.json', import.meta.url), 'utf8'), r = await p.evaluate(medir, { T, ops, save });
  for (const f of r.fallos) ok(false, f); ok(r.n > 30, `${r.n} pantallas medidas (${frases.leo.size + frases.otro.size + frases.nar.size} frases y ${grupos.length} grupos de opciones leídos); la caja llega al ${Math.round(r.alto * 100)} % del alto`);
}, { w, h, fast: 12, q: w < 1000 ? '?q=0&touch' : '?q=0' });
