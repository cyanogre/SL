// Retratos de los diálogos: nueve gestos por persona en un atlas de 3×3 (gente/retratos, tools/retratos.py).
// En el texto, «^x» al principio de una línea elige el gesto. Sin marca, lo decide la puntuación y el carácter de cada cual.
//   n neutro · a sonrisa · r risa · t tristeza · s sorpresa · e enfado · v vergüenza · p pensativo · l lágrimas
export const GESTOS = 'nartsevpl';
export const LADO = 104;
export const NARRA = ['haru', 'aoi', 'sora', 'ren']; // quien narra tiene la cara del aspecto elegido
const QUIENES = [...NARRA, 'sachi', 'gen', 'nao', 'mio', 'riku', 'tadashi', 'hana', 'isamu', 'chiyo', 'emi', 'sereno', 'locutora', 'aki', 'shun'];
const SUELE = { sachi: 'nnpna', gen: 'nnpnn', nao: 'npana', mio: 'ararp', riku: 'anpan', tadashi: 'npanp', hana: 'npann', isamu: 'nvpnn', chiyo: 'rarar', emi: 'pnapn', sereno: 'nnpnp', locutora: 'npnna', aki: 'npanp', shun: 'anpav' };
const ruta = (id) => new URL(`../gente/retratos/${id}.png`, import.meta.url).href, IMG = {};

export async function cargaRetratos() { // devuelve la cara neutra de cada persona, para listas y fichas
  const c = document.createElement('canvas'), x = c.getContext('2d'), por = {}; c.width = c.height = LADO;
  await Promise.all(QUIENES.map(async (id) => { const i = (IMG[id] = new Image()); i.src = ruta(id); await i.decode(); }));
  for (const id of QUIENES) { x.clearRect(0, 0, LADO, LADO); x.drawImage(IMG[id], 0, 0, LADO, LADO, 0, 0, LADO, LADO); por[id] = c.toDataURL(); } NARRA.forEach((id, i) => (por['p' + i] = por[id])); return por;
}
export const limpia = (t) => t.replace(/^~?(\^[a-z-])?/, '');
// separa narración, gesto y texto
export function lee(t, id) {
  const nar = t[0] === '~', s = nar ? t.slice(1) : t, m = /^\^([a-z])/.exec(s), txt = m ? s.slice(2) : s; let g = m?.[1];
  if (!g) {
    let h = 0; for (const c of txt) h = (h * 31 + c.charCodeAt(0)) >>> 0; const su = nar || !SUELE[id] ? 'npnpnna' : SUELE[id];
    g = /^\.{3}/.test(txt) ? 'p' : /[¡!]/.test(txt) ? (nar ? 's' : id === 'chiyo' || id === 'mio' ? 'r' : 's') : /^¿[^?]{1,60}\?/.test(txt) ? (h % 2 ? 's' : 'p') : su[h % su.length];
  }
  return { nar, g: Math.max(0, GESTOS.indexOf(g)), txt };
}
// pinta un gesto en un elemento; si cambia la cara, un pequeño bote
export function pon(e, id, g, espejo) {
  if (!IMG[id]) { e.hidden = true; return; } e.hidden = false; const k = id + g; if (e.dataset.k === k) return; const nuevo = e.dataset.id !== id; e.dataset.k = k; e.dataset.id = id; e.style.backgroundImage = `url(${IMG[id].src})`; e.style.backgroundPosition = `${(g % 3) * 50}% ${Math.floor(g / 3) * 50}%`; e.classList.toggle('esp', !!espejo);
  e.classList.remove('bote', 'entra'); void e.offsetWidth; e.classList.add(nuevo ? 'entra' : 'bote');
}
