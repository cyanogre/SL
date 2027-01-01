// La vida de cada cual: episodios personales. Se abren con el trato, con los días y con la historia. Nunca de golpe.
import { VIDAS1 } from './vidas1.js';
import { VIDAS2 } from './vidas2.js';
import { VIDAS3 } from './vidas3.js';
import { VIDAS4 } from './vidas4.js';
import { VIDAS5 } from './trio.js';
export const HISTORIAS = { ...VIDAS1, ...VIDAS2, ...VIDAS3, ...VIDAS5 };
for (const id in VIDAS4) HISTORIAS[id] = [...HISTORIAS[id], ...VIDAS4[id]]; // siempre al final: el orden se guarda en la partida
