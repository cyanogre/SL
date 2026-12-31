// Bustos a lápiz de color (retratos/, tools/lapiz.py): nueve gestos por persona en un atlas de 3×3.
// En el texto, «^x» al principio de una línea elige el gesto; sin marca lo decide la puntuación.
//   n neutro · a sonrisa · r risa · t tristeza · s sorpresa · e enfado · v vergüenza · p pensativo · l conmovido
export const GESTOS = 'nartsevpl';
export const TRAJE = {}; // quien se ha cambiado de ropa usa otra hoja: { rox: 'roxgala' }
const HAY = ['leo', 'vera', 'odile', 'rox', 'roxgala', 'clara', 'iris', 'sunny', 'bell', 'gus', 'nell', 'lena', 'benny', 'lasalle', 'dorian', 'sereno', 'vivian'], HABLAN = ['leo', 'vera', 'odile', 'rox', 'roxgala', 'clara', 'iris', 'sunny', 'bell', 'gus', 'nell', 'lena', 'benny', 'lasalle', 'dorian', 'vivian'], CAPAS = {}, FALTAN = new Set(), ruta = (f) => new URL(`../retratos/${f}.webp`, import.meta.url).href, IMG = {};
export const mini = (id) => (FALTAN.has(id) || !HAY.includes(id) ? '' : ruta(id + '-m')), hay = (id) => !!IMG[id];
export function carga(id) { return (IMG[id] ??= !HAY.includes(id) ? null : (() => { const i = new Image(); i.src = ruta(id); return i.decode().then(() => (IMG[id] = i), () => { FALTAN.add(id); IMG[id] = null; }); })()); }
export const cargaTodos = () => Promise.all(HAY.map((id) => { if (HABLAN.includes(id) && !CAPAS[id]) { const h = new Image(); h.src = ruta(id + '-h'); CAPAS[id] = h; h.decode().catch(() => { CAPAS[id] = null; }); } const i = new Image(); i.src = ruta(id + '-m'); return Promise.all([carga(id), i.decode().catch(() => {})]); }));
export const limpia = (t) => t.replace(/^[~-]?\s*(\^[a-z])?\s*/, '');
export const indice = (x) => Math.max(0, GESTOS.indexOf(x));
export function gesto(t, id) { const m = /^\^([a-z])/.exec(t), txt = (m ? t.slice(2) : t).trim(), lim = txt.replace(/\^[a-z]/g, ''); let g = m?.[1]; if (!g) { let h = 0; for (const c of lim) h = (h * 31 + c.charCodeAt(0)) >>> 0; g = /^(…|\.{3})/.test(txt) ? 'p' : /[¡!]/.test(txt) ? 's' : /^¿[^?]{1,60}\?/.test(txt) && h % 3 === 0 ? 'p' : 'nnpnn'[h % 5]; } return { g: Math.max(0, GESTOS.indexOf(g)), txt }; }
// El trazo «hierve»: tres copias desplazadas de la misma cara, siete veces por segundo, como un dibujo repasado a mano.
let filtros; const semillas = [2, 7, 13];
function hervor() { if (filtros) return; filtros = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); filtros.setAttribute('width', 0); filtros.setAttribute('height', 0); filtros.style.position = 'absolute'; filtros.innerHTML = semillas.map((s, i) => `<filter id="lap${i}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${s}"/><feDisplacementMap in="SourceGraphic" scale="${2.6}"/></filter>`).join(''); document.body.append(filtros); }
const vivos = new Set();
export function pon(e, id, g) { // pinta un gesto; si cambia, la hoja da un pequeño salto. Las capas de boca y párpados salen de <id>-h.webp
  const de = id; if (IMG[TRAJE[id]] instanceof Image) id = TRAJE[id]; const i = IMG[id]; if (!(i instanceof Image)) { e.classList.toggle('vacio', true); e.style.backgroundImage = ''; e.dataset.k = ''; return; } hervor(); e.classList.remove('vacio'); const k = id + g; if (e.dataset.k === k) return; const nuevo = e.dataset.id !== de; e.dataset.k = k; e.dataset.id = de; e.style.backgroundImage = `url(${i.src})`; const X = (g % 3) * 50, Y = Math.floor(g / 3); e.style.backgroundPosition = `${X}% ${Y * 50}%`; const h = CAPAS[id] instanceof Image ? `url(${CAPAS[id].src})` : ''; for (const [c, d] of [['bo', 0], ['oj', 3]]) { let q = e.querySelector('.' + c); if (!q) { q = document.createElement('i'); q.className = c; e.append(q); } q.style.backgroundImage = h; q.style.backgroundPosition = `${X}% ${(Y + d) * 20}%`; } e.classList.remove('bote', 'entra'); void e.offsetWidth; e.classList.add(nuevo ? 'entra' : 'bote'); vivos.add(e);
}
// ---------- la hoja viva: la boca sigue las vocales que van saliendo y los ojos parpadean cuando toca ----------
export const boca = { on: false, v: 0 }; let bt = 0, ab = 0, ojo = 2, cer = 0;
function vida(dt) {
  let c = false; if ((bt += dt) > 0.085) { bt = 0; const o = boca.on && boca.v && ab < 2 ? ab + 1 : 0; boca.v = 0; if (!!o !== !!ab) c = true; ab = o; } if (!boca.on && ab) { ab = 0; c = true; }
  if ((ojo -= dt) < 0) { cer = !cer; ojo = cer ? 0.12 : Math.random() < 0.16 ? 0.13 : 2.2 + Math.random() * 3.4; c = true; } if (c) for (const e of vivos) { e.classList.toggle('habla', ab > 0 && !e.classList.contains('calla')); e.classList.toggle('cierra', !!cer); }
}
let hk = 0, ht = 0; export function hierve(dt, habla) { vida(dt); if ((ht += dt) < (habla ? 0.12 : 0.2)) return; ht = 0; hk = (hk + 1) % 3; for (const e of vivos) { if (!e.isConnected) { vivos.delete(e); continue; } if (matchMedia('(prefers-reduced-motion: reduce)').matches) continue; e.style.filter = `url(#lap${hk})`; } }
