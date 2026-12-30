// Bustos a lápiz de color (retratos/, tools/lapiz.py): nueve gestos por persona en un atlas de 3×3.
// En el texto, «^x» al principio de una línea elige el gesto; sin marca lo decide la puntuación.
//   n neutro · a sonrisa · r risa · t tristeza · s sorpresa · e enfado · v vergüenza · p pensativo · l conmovido
export const GESTOS = 'nartsevpl';
const HAY = ['leo', 'vera', 'odile', 'rox', 'clara', 'iris', 'sunny', 'bell', 'gus', 'nell', 'lena', 'benny', 'lasalle', 'dorian', 'sereno'], FALTAN = new Set(), ruta = (f) => new URL(`../retratos/${f}.webp`, import.meta.url).href, IMG = {};
export const mini = (id) => (FALTAN.has(id) || !HAY.includes(id) ? '' : ruta(id + '-m')), hay = (id) => !!IMG[id];
export function carga(id) { return (IMG[id] ??= !HAY.includes(id) ? null : (() => { const i = new Image(); i.src = ruta(id); return i.decode().then(() => (IMG[id] = i), () => { FALTAN.add(id); IMG[id] = null; }); })()); }
export const cargaTodos = () => Promise.all(HAY.map((id) => { const i = new Image(); i.src = ruta(id + '-m'); return Promise.all([carga(id), i.decode().catch(() => {})]); }));
export const limpia = (t) => t.replace(/^[~-]?\s*(\^[a-z])?\s*/, '');
export const indice = (x) => Math.max(0, GESTOS.indexOf(x));
export function gesto(t, id) { const m = /^\^([a-z])/.exec(t), txt = (m ? t.slice(2) : t).trim(), lim = txt.replace(/\^[a-z]/g, ''); let g = m?.[1]; if (!g) { let h = 0; for (const c of lim) h = (h * 31 + c.charCodeAt(0)) >>> 0; g = /^(…|\.{3})/.test(txt) ? 'p' : /[¡!]/.test(txt) ? 's' : /^¿[^?]{1,60}\?/.test(txt) && h % 3 === 0 ? 'p' : 'nnpnn'[h % 5]; } return { g: Math.max(0, GESTOS.indexOf(g)), txt }; }
// El trazo «hierve»: tres copias desplazadas de la misma cara, siete veces por segundo, como un dibujo repasado a mano.
let filtros; const semillas = [2, 7, 13];
function hervor() { if (filtros) return; filtros = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); filtros.setAttribute('width', 0); filtros.setAttribute('height', 0); filtros.style.position = 'absolute'; filtros.innerHTML = semillas.map((s, i) => `<filter id="lap${i}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${s}"/><feDisplacementMap in="SourceGraphic" scale="${2.6}"/></filter>`).join(''); document.body.append(filtros); }
const vivos = new Set();
export function pon(e, id, g) { // pinta un gesto; si cambia, la hoja da un pequeño salto
  const i = IMG[id]; if (!(i instanceof Image)) { e.classList.toggle('vacio', true); e.style.backgroundImage = ''; e.dataset.k = ''; return; } hervor(); e.classList.remove('vacio'); const k = id + g; if (e.dataset.k === k) return; const nuevo = e.dataset.id !== id; e.dataset.k = k; e.dataset.id = id; e.style.backgroundImage = `url(${i.src})`; e.style.backgroundPosition = `${(g % 3) * 50}% ${Math.floor(g / 3) * 50}%`; e.classList.remove('bote', 'entra'); void e.offsetWidth; e.classList.add(nuevo ? 'entra' : 'bote'); vivos.add(e);
}
let hk = 0, ht = 0; export function hierve(dt, habla) { if ((ht += dt) < (habla ? 0.12 : 0.2)) return; ht = 0; hk = (hk + 1) % 3; for (const e of vivos) { if (!e.isConnected) { vivos.delete(e); continue; } if (matchMedia('(prefers-reduced-motion: reduce)').matches) continue; e.style.filter = `url(#lap${hk})`; } }
