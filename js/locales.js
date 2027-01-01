// Para qué sirve cada local: un servicio propio, con su precio y su efecto. Se llega a ellos usando las cosas que ya hay dentro.
import { NPCS } from './data.js';
import * as audio from './audio.js';
const sfx = audio.sfx, hoy = (g, k) => g.S.day - (g.S.flags[k] ?? -9) < 1, una = (g, k, L) => L[(g.S.day + k.length) % L.length];
// de tarde a madrugada, lo de hoy vale también para las tres de esta noche
export const noche = (S, k) => S.day * 24 + S.hour - (S.flags['h_' + k] ?? -99) < 20;
const apunta = (g, k) => { g.S.flags[k] = g.S.day; g.S.flags['h_' + k] = g.S.day * 24 + g.S.hour; };
const rato = async (g, h, L) => { await g.ui.fade(true, '', 0.5); g.avanza(h); await g.ui.lee(L); await g.ui.fade(false, '', 0.5); };
const SERV = {
  // comisaría: el corcho, para preparar un careo; los archivadores, para ganar algo sentado
  repaso: { si: (g) => g.S.done.includes('c1'), k: 'repaso', ya: 'Vera ya me había hecho repasarlo todo esa tarde. Dos veces.', async f(g) {
    if (g.vec.list.vera.esp !== 'poli') return g.piensa('~ Quería repasar el caso con Vera. Encima de la mesa sólo estaba su gorra.');
    if (!(await g.cosas.si('~ Vera apartó las fotos de los perros y me ofreció una chincheta.\n@vera ^nCuéntemelo otra vez. Yo hago de sospechoso.', 'Repasar el caso (1 hora)', 'Otro día'))) return; await rato(g, 1, [una(g, 'repaso', ['Vera hacía de sospechoso con los brazos cruzados. Mentía bastante bien.', 'A la tercera pregunta me corrigió la postura. «No se incline. Parece que le está pidiendo un favor.»', 'Lo repasamos todo. Donde yo decía «creo», ella levantaba un dedo.'])]); apunta(g, 'repaso'); g.sube('labia', 3, 'oficina'); g.trato('vera', 1); g.ui.toast('Hoy y mañana aguanto una respuesta más en los careos');
  } },
  archivador: { si: (g) => g.S.done.includes('c1') && g.S.rel.vera?.met, k: 'denuncias', ya: 'Ya había pasado a limpio las denuncias de ese día. Eran dos, y una la retiraron.', async f(g) {
    if (!g.cosas.puede(6) || !(await g.cosas.si('~ Encima del archivador había un montón de denuncias escritas a mano. El ayuntamiento pagaba por pasarlas a máquina.', 'Pasarlas a limpio (2 horas, cansa 6, $4,50)', 'Hoy no'))) return; g.ui.cierra(); for (let i = 0; i < 9; i++) { sfx('tecla'); await g.cine.pausa(0.13); } g.gasta(6); await rato(g, 2, [una(g, 'archivo', ['«El denunciante manifiesta que su vecino le mira.» En observaciones, Vera había puesto: «Le mira».', '«Sustraída una escalera. El dueño la vio pasar, pero creyó que era otra.»', '«Desaparecido un gato gris. Responde por Alcalde.» Debajo, con otra letra: «No responde».'])]); apunta(g, 'denuncias'); g.dinero(4.5); g.sube('labia', 2, 'oficina');
  } },
  // tienda: la emisora de Benny da el tiempo de mañana y dónde pican
  radioaf: { si: (g) => g.S.rel.benny?.met, k: 'parte', ya: 'Benny había dejado apuntado el parte de ese día en el dorso de una factura.', async f(g) {
    if (!(await g.cosas.si('~ A las en punto, por la emisora de Benny se oía hablar a los barcos.', 'Escuchar el parte del mar ($1)', 'Dejarlo estar'))) return; if (g.S.money < 1) return g.piensa('~ Había un tarro para las pilas. Tendría que volver con un dólar.'); g.dinero(-1); sfx('cinta'); g.avanza(0.3); apunta(g, 'parte');
    const S = g.S, h = [8, 10, 12, 14, 16, 18, 20].filter((h) => g.lluviaEn(S.day + 1, h) > 0); await g.piensa(`~ ${h.length ? `Una voz dijo que mañana llovería ${h[0] < 12 ? 'desde la mañana' : h[0] < 16 ? 'a partir de mediodía' : 'por la tarde'}. Lo dijo como si se disculpara.` : 'Una voz dijo que mañana no iba a llover. Otra voz, más lejos, dijo que eso ya se vería.'}\n~ Luego un patrón contó por dónde andaba el pescado. Lo apunté en la mano.`); g.ui.toast('Hoy pican antes y salen mejores peces');
  } },
  // clínica: recuperar fuerzas sin acostarse
  camilla: { si: (g) => g.S.rel.iris?.met, k: 'consulta', ya: 'La doctora ya me había visto ese día. «Lo que le queda por tomar es la cena», me dijo.', async f(g) {
    if (g.vec.list.iris.esp !== 'clinica') return g.piensa('~ La doctora no estaba. Me senté en la camilla y crujió el papel.'); const P = g.player; if (P.st > g.maxSt() * 0.85) return g.di('iris', '^nEstá usted bien. ^pNo se acostumbre a que se lo digan.');
    if (!(await g.cosas.si('@iris ^nSúbase la manga. ^p¿Cuánto hace que no duerme seis horas?\n~ Señaló la camilla con el bolígrafo.', 'Que me vea la doctora ($4)', 'Estoy bien'))) return; if (g.S.money < 4) return g.di('iris', '^nEntonces siéntese un rato y no toque nada. Eso es gratis.'); g.dinero(-4); await rato(g, 1, [una(g, 'camilla', ['Me puso una inyección de vitaminas y me tapó con una manta. Cuando abrí los ojos había pasado una hora y tenía la manta mejor puesta.', 'Me tomó la tensión dos veces. Luego apagó la luz y dijo que tenía que ordenar unos papeles. Los ordenó sin hacer ruido.', '«Cierre los ojos», me dijo. Conté las gotas del grifo hasta cuarenta.'])]); P.st = Math.max(P.st, Math.min(g.maxSt(), P.st + g.maxSt() * 0.6)); apunta(g, 'consulta'); g.trato('iris', 1);
  } },
  // radio: antes de volver a emitir, el transistor; después, dedicar un disco
  mesamezcla: { si: (g) => g.S.done.includes('c4'), k: 'cabina', ya: 'Ya había pasado por la cabina ese día. El piloto rojo aún estaba templado.', async f(g) {
    if (!g.S.flags.emitido) { if (!g.S.inv.transistor || !g.cosas.puede(5) || !(await g.cosas.si('~ En un cajón de la mesa de mezclas había alcohol, algodón y un juego de pilas sin estrenar.', 'Limpiar el transistor (cansa 5)', 'Dejarlo'))) return; await g.cosas.trabajo('trabaja', 5, 2, 'clac'); g.avanza(0.5); apunta(g, 'cabina'); return g.ui.toast('Esta noche se oirá mejor: la hora que falta dura más'); }
    const L = Object.keys(NPCS).filter((id) => g.S.rel[id]?.met && id !== 'bell'); if (g.S.money < 2 || !(await g.cosas.si('~ Junto a la mesa de mezclas había una lata con monedas y una hoja. «Discos dedicados. Dos dólares. Letra clara.»', 'Dedicar un disco ($2)', 'Hoy no'))) return; const id = await g.ui.lista('¿A quién se lo dedico?', L.map((v) => ({ t: g.nom(v), s: NPCS[v].c, v }))); if (!id) return; g.dinero(-2); sfx('cinta'); g.avanza(0.4); apunta(g, 'cabina'); g.trato(id, 3); await g.piensa(`~ «De un huésped del hotel, para ${g.nom(id)}.» Lo leí yo. Me salió la voz más grave de lo que quería.\n~ A esa hora en la isla todo el mundo tiene la radio puesta.`);
  } },
};
export async function servicio(g, id) { const s = SERV[id]; if (!s || g.hora.on || !s.si(g)) return; if (hoy(g, s.k)) return g.piensa(`~ ${s.ya}`); return s.f(g); }
export const hay = (g, id) => !!SERV[id].si(g);
export const pica = (S) => (S.flags.parte === S.day ? 1.4 : 1);
export const extra = (S) => (noche(S, 'vela') ? 20 : 0) + (noche(S, 'cabina') && !S.flags.emitido ? 25 : 0);
export function vela(g) { apunta(g, 'vela'); g.ui.toast('La vela dura hasta las tres: esta noche habrá más tiempo'); }
// lo que se lee en el cuaderno, debajo del mapa
export const USOS = [
  ['hotel', 'Hotel Lasalle', 'a cualquier hora', 'Dormir, comer con Nell y arreglar averías. Si llevo pescado, me lo fríe. En la máquina del cuarto escribo manuales.'],
  ['bar', 'El Medianoche', 'de once a dos y media', 'Beber algo, tocar el piano, servir detrás de la barra. Una ronda suelta la lengua antes de un careo.'],
  ['poli', 'Comisaría', 'de siete a diez y media', 'Repasar el caso con Vera, delante de su mesa, y pasar denuncias a limpio en los archivadores.'],
  ['benny', 'Benny’s', 'de siete a diez y media', 'Comprar y vender. En la emisora se oye el parte: si lloverá mañana y dónde pican.'],
  ['clinica', 'Clínica', 'de ocho a once', 'Que la doctora me vea en la camilla, si no me tengo en pie. Y el ajedrez.'],
  ['capilla', 'Santa Cecilia', 'de siete a doce', 'Una vela por la tarde alarga la hora de las tres. El órgano, si Odile no está.'],
  ['radio', 'Radio Merrow', 'a cualquier hora', 'Desde la mesa de mezclas se limpia el transistor. Cuando vuelva a emitir, se dedican discos.'],
  ['curva', 'La Curva', 'de siete a diez', 'Al norte. Gasolina, comida caliente y recados para quien tenga coche.'],
  ['conserva', 'La conservera', 'de siete a ocho', 'Junto a La Curva. Pagan el pescado mejor que en la lonja, y siempre falta alguien en la cinta.'],
  ['faro', 'Faro de Punta Merrow', 'a cualquier hora', 'Desde la linterna se ve dónde hay tierra removida. Se me queda en el mapa ese día.'],
  ['cabana', 'La cabaña de Ada', 'a cualquier hora', 'Arreglarla, cocinar lo que traigo y guardar lo que encuentro.'],
];
