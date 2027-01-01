// La cuenta de la 306. Cada noche cuesta seis dólares; los arreglos del hotel se pueden cobrar en noches. Con tres noches sin pagar se pierde la habitación, y con ella la partida.
// Deja de costar cuando se tiene cama propia en la cabaña o cuando Clara deja de apuntarla (capítulo cinco).
export const NOCHE = 6, FIADO = 3;
export const gratis = (g) => !!g.S.flags.libre || g.cap() >= 6 || (!!g.S.obra.cama && g.S.flags.duerme === 'cabana');
export const cuenta = (g) => { const f = g.S.flags; if (!g.S.inv.llave306 || gratis(g)) return ''; return f.debe ? `debo ${f.debe} ${f.debe > 1 ? 'noches' : 'noche'}` : f.noches ? `${f.noches} ${f.noches > 1 ? 'noches pagadas' : 'noche pagada'}` : 'hoy por pagar'; };
export function salda(g, n) { const f = g.S.flags; for (; n > 0; n--) if (f.debe > 0) f.debe--; else f.noches = (f.noches || 0) + 1; g.ui.tk = ''; } // primero lo que se debe
const DEBE = [null,
  ['hotel', '~ Encontré un papel doblado por debajo de la puerta. «Señor Marsh: anoche no pudo ser. Se lo apunto. C. Lasalle.»\n~ ^iMe miré los bolsillos. Me los miré otra vez, como si fueran de otro.\n~ Clara aceptaba arreglos a cambio de noches. En el vestíbulo siempre había algo roto.'],
  ['hotel', '~ Otro papel. «Son dos. Mi padre mira el libro los viernes y no sé qué decirle. Si pudiera usted arreglar algo…» Había empezado una frase más y la había tachado.\n~ ^iUna noche más sin pagar y tendría que darle la llave.']];
export function amanece(g) {
  const S = g.S, f = S.flags; if (!S.inv.llave306 || (g.auto && !g.cobra)) return; f.cobrado ??= S.day - 1; f.noches ??= 0; let pag = 0, gas = 0, deb = 0;
  for (; f.cobrado < S.day - 1; f.cobrado++) { if (gratis(g)) continue; if (f.noches > 0) { f.noches--; gas++; } else if (S.money >= NOCHE) { S.money = Math.round((S.money - NOCHE) * 100) / 100; pag++; } else { f.debe = (f.debe || 0) + 1; deb++; } }
  g.ui.tk = ''; if (!f.debe) g.foto = 1; if (deb) { const n = Math.min(f.debe, FIADO); (g.avisos ||= []).push(() => (n >= FIADO ? pierde(g) : g.piensa(DEBE[n][1]))); } else if (pag) (g.avisos ||= []).push(async () => g.ui.toast(`La 306: −$${pag * NOCHE}. Me quedan $${S.money}`)); else if (gas) (g.avisos ||= []).push(async () => g.ui.toast(f.noches ? `Me ${f.noches > 1 ? 'quedan' : 'queda'} ${f.noches} ${f.noches > 1 ? 'noches pagadas' : 'noche pagada'}` : 'Ésa era la última noche pagada'));
}
export async function mostrador(g) { // el cuaderno verde de Clara
  const S = g.S, f = S.flags; if (gratis(g)) return g.piensa(f.libre || g.cap() >= 6 ? '~ En el cuaderno verde de Clara, en la línea de la 306, donde iba el precio había una raya.' : '~ En la línea de la 306 ponía «guarda la llave». Ya no dormía allí.');
  const d = f.debe || 0, L = []; if (d) L.push(`? Pagar lo que debo ($${d * NOCHE}) | d | money ${d * NOCHE}`); if (d > 1) L.push(`? Pagar una ($${NOCHE}) | 1 | money ${NOCHE}`); if (!d) L.push(`? Pagar una noche por adelantado ($${NOCHE}) | 1 | money ${NOCHE}`, `? Pagar tres ($${NOCHE * 3 - 2}) | 3 | money ${NOCHE * 3 - 2}`); L.push('? Ver qué hay roto | r', '? Nada | n');
  const v = await g.conversa(() => g.di('~', `~ El cuaderno verde de Clara estaba abierto por la 306. ${d ? `«Debe ${d}.» Lo había escrito muy pequeño.` : f.noches ? `«Pagado. ${f.noches} ${f.noches > 1 ? 'noches' : 'noche'}.»` : 'La casilla de esta noche estaba en blanco.'}\n${L.join('\n')}`)); if (!v || v === 'n') return;
  if (v === 'r') { const A = g.cosas.av.filter((e) => !e.off), m = g.S.tools.includes('caja'); return g.piensa(!m ? '~ En la página de al lado había una lista de averías. Sin herramientas no iba a arreglar ninguna.' : A.length ? `~ En la página de al lado Clara llevaba la lista de averías. ${A.map((e) => `«${e.label}.»`).join(' ')}\n~ Al lado de cada una había apuntado lo que valía: «una noche».` : '~ La lista de averías de hoy estaba tachada entera. Mañana habría otra. En aquel hotel siempre había otra.'); }
  const n = v === 'd' ? d : +v, c = n === 3 && !d ? NOCHE * 3 - 2 : n * NOCHE; g.dinero(-c); salda(g, n); g.sfx('apunte'); g.trato('clara', d ? 1 : 0); g.avanza(0.1); g.ui.toast(cuenta(g)[0].toUpperCase() + cuenta(g).slice(1)); g.sync();
}
// se acabó: a la calle, y al ferry
export async function pierde(g) {
  const S = g.S; g.ocupado = 1; g.mode = 'cut'; g.musica = 'tristeza'; await g.ui.fade(true, '', 1.4);
  await g.ui.lee(['Clara estaba esperándome en el vestíbulo con la libreta cerrada. «Son tres, señor Marsh. Lo he estirado todo lo que he podido.»', 'Le puse la llave en el mostrador. Ella la limpió con la manga antes de colgarla. No me miró hasta que tuve la maleta en la mano.', 'Dormí en el banco de la taquilla. A las nueve el capitán me subió la maleta al barco. «No se preocupe por el billete», me dijo. Estaba de muy buen humor.', 'Desde la popa vi la ventana de la 307. Conté siete tonos. Con el ruido del motor no supe si los había oído.', 'No he vuelto a saber nada de mi madre.']);
  g.ui.cartel('Me fui de Merrow', 'Sin un dólar'); await g.cine.pausa(2.2); const dia = g.ultimaFoto?.(); g.ui.cierra(true); const v = g.auto ? 'd' : await g.ui.lista('Se acabó el dinero', [...(dia ? [{ t: 'Volver a la última mañana sin deudas', s: 'Con lo que sé ahora', v: 'd' }] : []), { t: 'Empezar de nuevo', s: 'El ferry vuelve a salir', v: 'n' }]);
  g.musica = null; g.ocupado = 0; g.avisos = []; g.perdido = (g.perdido || 0) + 1; if (v !== 'n' && dia) return g.vuelve(dia); return g.empieza();
}
