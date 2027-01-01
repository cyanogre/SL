// Decorado de ChatGPT (js/decorado/): lo que viste cada sala por dentro (pon), la pared de la puerta (frente) y las fachadas.
import { SALA as A } from './decorado/hotel.js';
import { SALA as B } from './decorado/tienda.js';
import { SALA as C } from './decorado/piedra.js';
import { FACHADA, CHOCA } from './decorado/calle.js';

export const DECO = { ...A, ...B, ...C };
// viste las fachadas: m es el Mesher del pueblo, E los edificios [x, z, giro, ancho, fondo, suelo]
export function viste(m, E, col) {
  E.filter((e) => !e.sobria).forEach(([x, z, ry, w, d, y], i) => { if (!FACHADA[i]) return; m.at(x, y, z, ry, (m) => FACHADA[i](m, w, d)); const c = Math.cos(ry), s = Math.sin(ry); for (const [a, b, hx, hz, h] of CHOCA[i] || []) col.box(x + a * c + b * s, z - a * s + b * c, hx, hz, ry, y - 0.6, y + h); });
}
