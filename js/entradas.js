// Cómo entra cada cual en la historia. Nadie se presenta porque sí: cada persona aparece cuando la trama la necesita,
// después de haber dejado rastro, haciendo algo suyo, y ninguna lo hace igual que otra.
import { heightAt } from './terrain.js';
import * as audio from './audio.js';
import { clamp, lerp } from './util.js';
import { viaje } from './camara.js';

const sfx = audio.sfx, PI = Math.PI, suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const I = (c, s) => ({ q: (x, y, z) => c.sala(s, x, y, z), en: (x, z, yaw, o) => ({ ...c.enSala(s, { x, z, yaw }), ...o }), leo: (x, z, yaw) => { const p = c.sala(s, x, 0, z), P = c.g.player; P.pos.set(...p); P.yaw = P.p.yaw = yaw; P.speed = 0; }, va: (x, z, v) => { const p = c.sala(s, x, 0, z); return c.leo(p[0], p[2], v); } });
const andando = (g) => (g.pposa = () => ({ speed: g.player.speed }));
const oculta = (g, id, n) => { (g.apodo ||= {})[id] = n; document.body.classList.add('sil'); }, descubre = (g, id) => { if (g.apodo) delete g.apodo[id]; document.body.classList.remove('sil'); };
// una cucharada cada dos segundos y pico: del plato a la boca
// la hamburguesa se come con las dos manos y mirando al plato
export const bocado = (t) => { const u = (t % 2.5) / 2.5, k = suave(u / 0.3) * suave((0.86 - u) / 0.32), a = lerp(-0.86, -1.2, k), b = lerp(-1.0, -2.0, k); return { sit: 1, arms: [a, lerp(0.02, 0.16, k), b, lerp(0.3, 0.55, k), a, lerp(0.02, 0.16, k), b, lerp(0.3, 0.55, k), 0.8, 0.8], look: [0, lerp(0.3, 0.08, k)], bow: 0.2 * (1 - k * 0.3) }; };
export const cuchara = (t) => { const u = (t % 2.5) / 2.5, k = suave(u / 0.3) * suave((0.86 - u) / 0.32); return { sit: 1, arms: [lerp(-0.78, -1.02, k), lerp(-0.02, 0.1, k), lerp(-0.82, -2.02, k), lerp(0.25, 0.62, k), -0.7, -0.16, -0.92, 0.2, 1.25, 0.7], look: [0, lerp(0.34, 0.12, k)], bow: 0.16 * (1 - k * 0.6) }; };

export const ESCENA = {
  // ---------- Clara: a oscuras. Primero la voz, luego las manos, y la cara al volver la luz ----------
  async clara(c, g) {
    const P = g.player, { q, en, leo, va } = I(c, 'hotel');
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ clara: en(-6.5, -2.5, -1.95, { pose: { crouch: 1 } }) }); leo(-0.4, 2.7, PI - 0.4); andando(g);
      c.corta((t) => [...q(1.7 - t * 0.03, 1.95, 3.5), ...q(-3.4, 0.95, -1.5)]); await c.pausa(0.5); await va(-3.7, -0.55, 1.6); P.yaw = PI;
      await c.voz(['El vestíbulo estaba encendido y no había nadie. Encima del mostrador, al lado de un timbre de latón, había un cartel escrito a máquina: NO TOCAR EL TIMBRE.', 'Lo vi cuando ya tenía el dedo encima.']);
      g.pposa = () => ({ arms: [-1.0, 0, -0.5, 0, null, 0, 0, 0, 0.4, 0] }); await c.pausa(0.45); sfx('timbre'); await c.pausa(0.55); sfx('palanca'); g.apagon = 1; await c.pausa(1.1);
      oculta(g, 'clara', 'Una voz de mujer'); c.corta((t) => [...q(-2.3 - t * 0.02, 1.55, 1.5), ...q(-4.6, 1.0, -1.4)]); andando(g);
      await c.habla('clara', `
        ^e¿Ha tocado usted el timbre?
        - Sí.
        ^e¿Y el cartel?
        - Lo he visto tarde.
        ~ La voz venía de debajo del mostrador.
        ^nPues se ha quedado el ascensor entre dos pisos. ^p¿Ha oído gritar a alguien?
        - No.
        ^nMenos mal. Deje eso ahí y venga a sujetarme una cosa.`);
      leo(-6.35, -0.72, PI); c.haz(1); g.pposa = () => ({ bow: 0.28, look: [-0.2, 0.3], arms: [-1.18, 0.02, -0.28, 0, null, 0, 0, 0, 1.2, 0] }); c.corta((t) => [...q(-3.75 - t * 0.015, 1.72, -2.75), ...q(-6.75, 0.95, -2.15)]); await c.pausa(0.6);
      await c.habla('clara', `
        ~ Me pasó una linterna. Tenía un lápiz detrás de la oreja y las dos manos metidas en la pared.
        ^nAlúmbreme aquí. ^pUn poco más abajo.
        - ¿No sería mejor cortar la corriente?
        ^nHabría que bajar al sótano, y al sótano no se baja. ^e¡Quieta la luz!
        - Perdón. Todavía se me mueve el suelo.
        ^nPues respire hondo, que estoy tocando el que da calambre.
        ~ Al otro lado de la pared se oyó una voz de mujer. «¡Clara! ¿Has sido tú?»
        ^e¡No, Nell! ¡Ha sido un cliente!
        ~ Se quedó un momento con las manos quietas.
        ^p¿Es usted cliente?`); g.presenta('clara'); await c.pausa(0.3); sfx('palanca'); await c.pausa(0.35); g.apagon = 0; c.haz(0); descubre(g, 'clara');
      Object.assign(A.clara, en(-5.2, -2.42, -1.2), { pose: { crouch: 0.7 } }); leo(-5.05, -0.72, PI); g.pposa = () => ({}); c.corta((t) => [...q(-4.3 - t * 0.012, 1.5 + t * 0.004, -0.85 - t * 0.02), ...q(-5.2, 1.3, -2.42)]); await c.pausa(0.35); A.clara.pose = null; A.clara.gira = 0.12; await c.pausa(1.1); g.musica = 'dusk';
      await c.voz(['Cuando volvió la luz se quedó un momento parpadeando. Tendría unos años menos que yo. Llevaba una mancha de hollín en la frente y no lo sabía.', 'Se colocó al otro lado del mostrador, abrió una libreta verde y apuntó la hora de la avería. Entonces me miró como si acabara de verme entrar.']); void g.ui.rotulo('clara'); await c.pausa(1.6); c.corta((t) => [...q(-4.05 - t * 0.012, 1.6, 0.25), ...q(-5.2, 1.36, -2.4)]);
      await c.habla('clara', `
        ^nBuenas noches. ^vPerdone el recibimiento. ¿Quería una habitación?
        - Si está abierto.
        ^nSí. ^p¿Cuántas noches?
        ? No lo sé todavía | f
        ? Una. A lo mejor dos | u
        ? Quisiera la 307 | 7
        =f
        ^nDejo la salida en blanco, entonces.
        - Querría la 307, si puede ser.
        =u
        ^nLe apunto una. Si se queda, avíseme antes de las doce.
        - Querría la 307, si puede ser.
        =7
        ^p¿La trescientos siete?
        - Sí.
        ==
        ~ Dejó el lápiz encima del libro.
        ^p¿Ha estado usted antes en esa habitación?
        - Me la recomendaron.
        ^n¿Quién?
        ~ Tenía la carta a mano. Me abroché el abrigo.
        - Una persona que trabajó aquí.
        ^nLleva cerrada desde el setenta y cuatro. No hay llave. ^pPuedo darle la 306, justo al lado.
        * dicho clara1
        - Me vale.
        ^nFirme aquí, por favor.
        ~ Firmé. Le dio la vuelta al libro.
        ^sLeo Marsh. ^p¿Sigue usted viviendo en la misma casa?
        - Sí.
        ~ Me di cuenta después de contestar.
        - Perdone, ¿nos conocemos?
        ^vNo. ^nSon seis dólares.
        ~ Me dio la llave y volvió a coger el lápiz.
        ^p¿A qué se dedica, señor Marsh?
        - Escribo manuales de electrodomésticos.
        ^n¿Y de ascensores entiende algo?`); g.dinero(-6); g.give('llave306');
    });
  },

  // ---------- Nell: de espaldas, y con un plato que nadie ha pedido ----------
  async nell(c, g) {
    const P = g.player, S = g.S, { q, en, leo, va } = I(c, 'hotel'), rec = { ...g.int.punto('hotel', 'recepcion'), esp: 'hotel' };
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ nell: en(7.05, -3.02, PI), clara: rec }); leo(0.7, 0.9, PI); andando(g); c.corta((t) => [...q(3.3, 1.35, 1.2 - t * 0.02), ...q(0.7, 0.85, -0.9)]); await c.pausa(0.3); await va(0.85, -0.42, 1.2); sfx('step', 'wood'); await c.pausa(0.7); for (let i = 0; i < 3; i++) { sfx('cazo'); await c.pausa(0.32); }
      await c.voz(['Pisé el primer escalón y crujió. En la otra punta del vestíbulo, alguien dio tres golpes con un cucharón en el borde de una olla.']);
      P.yaw = 2.1; A.nell.pose = { arms: [null, 0, 0, 0, -1.25, 0.95, -0.12, 0, 0, 1.5] }; oculta(g, 'nell', 'Una espalda'); c.corta((t) => [...q(4.7 + t * 0.015, 1.5, -0.6), ...q(7, 1.12, -3.1)]); await c.pausa(0.5);
      await c.habla('nell', `
        ^n¿Y ése adónde va sin cenar?
        ~ Era por mí, aunque lo preguntaba como si yo no estuviera. No se había vuelto. Con la mano libre señalaba una silla.
        - Gracias, pero iba a acostarme.
        ^nLlevas toda la tarde en ese barco. Siéntate, que es un plato y ya está.
        ? De verdad que no tengo hambre | a
        ? Es que no quiero molestar | b
        =a
        ^nEso me lo dices cuando la hayas probado.
        =b
        ^aMás me molestas ahí de pie.
        ==`); descubre(g, 'nell');
      sfx('clac'); leo(4.8, -0.8, PI / 2); g.pposa = () => ({ sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0.2, 0] }); c.corta((t) => [...q(5.3, 1.42, 1.75 - t * 0.02), ...q(5.4, 0.88, -0.95)]); c.plato(1, ...q(5.3, 0.79, -0.8)); c.bol.visible = false; c.cub.visible = true; Object.assign(A.nell, en(6.75, -2.7, -0.7), { pose: { carry: 1 } }); await c.pausa(0.7);
      await c.voz(['Aparté la máquina de escribir de la silla y me senté.']);
      c.cada = () => { const n = g.vec.list.nell.p, a = A.nell.yaw; c.bol.visible = true; c.bol.position.set(A.nell.x + Math.sin(a) * 0.4, 80 + 0.98 * (n.s || 1), A.nell.z + Math.cos(a) * 0.4); }; g.pposa = () => ({ sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0.7, 0] }); const z = q(5.62, 0, -1.62); await c.va('nell', z[0], z[2], 0.95); A.nell.gira = -0.35; A.nell.pose = { carry: 1, bow: 0.55 }; await c.pausa(0.5); c.cada = null; c.bol.position.set(...q(5.3, 0.79, -0.8)); sfx('plato'); A.nell.pose = null; c.humo = q(5.3, 0.88, -0.8); await c.pausa(0.7);
      c.corta((t) => [...q(4.35 + t * 0.01, 1.42, 0.35), ...q(5.35, 1.12, -1.35)]); await c.habla('nell', `
        ~ Al dejar el plato me vio la cara. Se inclinó un poco más.
        ^pVuélvete hacia la luz.
        - ¿Pasa algo?
        ^sAy, Dios mío. ^lSi tienes hasta las orejas de Ada.
        ~ Me toqué una. Mi madre se las tapaba siempre con el pelo.
        - Soy Leo.
        ^nYa sé que eres Leo. ^tSopla, hijo, que te vas a quemar.`); g.presenta('nell');
      g.pposa = () => cuchara(c.tc = (c.tc || 0) + 0.0001 + g.dtf); c.tc = 0; c.cub.visible = false; c.enmano(1); c.corta((t) => [...q(6.35 - t * 0.02, 1.34, 0.75), ...q(5.12, 1.06, -1.0)]); const s0 = P.st = Math.min(P.st, g.maxSt() - 34); for (let i = 0; i < 2; i++) { await c.pausa(1); sfx('sorbo'); await c.pausa(1.5); P.st = s0 + 12 * (i + 1); }
      await c.voz(['Estaba buenísima y tenía demasiada sal. Me la comí entera.']); P.st = Math.min(g.maxSt(), s0 + 36);
      Object.assign(A.nell, en(6.4, -0.8, -PI / 2), { sit: 1, gira: null, pose: { arms: [-0.72, -0.1, -1.0, 0, -0.72, -0.1, -1.0, 0, 0.5, 0.5] } }); c.corta((t) => [...q(5.6 + t * 0.01, 1.5, 1.7), ...q(5.6, 0.92, -0.85)]); void g.ui.rotulo('nell'); await c.pausa(0.8);
      await c.habla('nell', `
        ^nDe pie, a ver hasta dónde me llegas.
        - ¿Ahora?
        ^aNo, hombre, acaba de cenar. ^pTu abuela le mandaba lo que ibas midiendo y ella lo marcaba en la puerta de la cabaña. Tom decía que a ese paso no ibas a caber.
        - ¿Quién es Tom?
        ^nMi marido. Tom Abbott. ^p¿Nunca te habló de nosotros?
        - Me decía que me abrigara.
        ~ Nell se sentó enfrente. Puso derecho el salero.
        ^p¿Has estado ya en comisaría?
        - No.
        ^nPues cuando vayas, fíjate bien en lo que dije. Dije que no la vi en la cocina. ^eQue no la vi, ¿eh? Yo aquella noche entraba y salía.
        - La creo.
        ^tTodavía no has leído lo que pone.
        ~ Me retiró el plato. Debajo había un papel doblado en cuatro. «306. CALIENTE».
        ^nTrae eso mañana y te doy el desayuno. ^aY si no bajas, subo yo. Con lo mal que tengo las rodillas.`); await g.ui.fade(true, '', 0.6); g.avanza(0.6);
    }); leo(0.9, 0.35, PI); g.camara.corta(); await g.ui.fade(false, '', 0.6); g.ui.toast('La barra de abajo es lo que me queda de día. Comer, sentarse y dormir la devuelven');
  },

  // ---------- Vera: antes de conocerla ya he leído lo que piensa de mí ----------
  async vera(c, g) {
    const { q, en, leo, va } = I(c, 'poli'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ vera: en(2.12, -0.6, -0.95, { no: 1, pose: { bow: -0.06, arms: [null, 0, 0, 0, -0.35, -0.3, -1.15, 0.5, 0, 0.9] } }) }); leo(0.2, 2.2, PI); andando(g); c.corta((t) => [...q(3.6 - t * 0.03, 2.0, 3.0), ...q(-1.8, 0.85, -1.3)]); await va(-0.62, -0.42, 1.5); P.yaw = -2.4;
      await c.voz(['No había nadie. Al lado de la máquina de escribir humeaba una taza de café.', 'Me acerqué a ver si era del mismo modelo que la mía. En la hoja que había en el rodillo se hablaba de mis zapatos.']);
      g.pposa = () => ({ bow: 0.34, look: [0, 0.4], arms: [-0.5, -0.05, -0.5, 0, null, 0, 0, 0, 0.3, 0] }); c.corta((t) => [...q(-0.95, 1.85 - t * 0.02, -0.3), ...q(-1.6, 0.8, -1.2)]); await c.pausa(0.6);
      await g.ui.lee(['LLEGADAS. Lunes, 6 de octubre. 17:10.<br>Un varón. Treinta y pocos. Zapatos de ciudad, suela nueva. Una maleta y una máquina de escribir.', 'Al bajar se toca dos veces el bolsillo de dentro del abrigo. Lleva algo ahí y le da miedo perderlo.', 'Apellido: ¿Marsh?'], { papel: 1 });
      sfx('cerrojo'); A.vera.no = 0; P.yaw = 1.55; g.pposa = () => ({ look: [0.1, 0] }); c.corta((t) => [...q(0.05 + t * 0.012, 1.55, 0.95), ...q(2.25, 1.32, -0.75)]); await c.pausa(0.9);
      await c.habla('vera', `
        ^n¿Ha llegado ya a lo del bolsillo?
        ~ Era la mujer del muelle. Estaba apoyada en los barrotes del calabozo, con la cerilla apagada en la boca.
        - Perdone. Venía a hablar con la policía.
        ^nLe escucho.
        ~ Saqué la carta. Ella alargó la mano y yo volví a guardármela.
        - Querría saber primero qué pasó aquí en octubre del setenta y cuatro.`); const a = q(0.35, 0, -1.7), b = q(-1.6, 0, -1.98); P.yaw = -2.6; A.vera.pose = null; c.corta((t) => [...q(-2.95 + t * 0.012, 1.72, 0.95), ...q(-1.05, 1.08, -1.6)]); await c.va('vera', a[0], a[2], 1.35); await c.va('vera', b[0], b[2], 1.35); Object.assign(A.vera, { ...en(-1.6, -1.95, 0), sit: 1, gira: 0.35 }); sfx('apunte'); void g.ui.rotulo('vera'); await c.pausa(0.8);
      await c.habla('vera', `
        ^p¿Marsh?
        - Leo Marsh.
        ~ Borró los dos signos de interrogación.
        ^nVera Quint. ^p¿De quién es la carta?
        - De mi madre. Llegó hace once días.
        ~ Dejó la goma encima de la mesa.
        ^s¿Me permite?
        ~ Le di sólo el sobre. Lo acercó a la lámpara.
        ^nVeintidós de septiembre del ochenta y seis. Aquí, en Merrow. ^pO sea que quien la ha echado me da los buenos días. ^n¿Me deja hacer una copia?
        - Del sobre.`); g.presenta('vera'); leo(-1.6, -0.25, PI); g.pposa = () => ({ sit: 1, arms: [-0.7, 0.05, -1.0, 0, -0.7, 0.05, -1.0, 0, 0.5, 0.5], look: [0, 0.3] }); c.corta((t) => [...q(0.65 - t * 0.012, 1.5, -0.35), ...q(-1.7, 1.02, -1.15)]); sfx('cajon'); await c.pausa(0.5);
      await c.habla('vera', `
        ^nDel sobre, entonces. ^pLea esto mientras tanto. Aquí, por favor, que no puede salir.
        ~ Sacó una carpeta del cajón. Cuatro folios. En el tercero tuve que volver atrás, porque creí que me había saltado una línea.
        * pista expediente
        - Aquí pone que mi madre mató a Lena Marlowe.
        ^s¿No lo sabía?
        - Me dijeron que se había ahogado.
        ~ Dejó de mirarme por primera vez desde que había entrado.
        ^tLo siento. Creía que venía por eso.
        ~ Leí el párrafo entero. A las tres y siete mi madre había matado a su amiga en la emisora. Después se había tirado al mar.
        - Aquí pone hasta el minuto.
        ^nSí. ^pMire quién firma la hora.
        ~ Al pie del parte médico había una firma de cuatro palos seguidos, como una valla. No se entendía el nombre.
        - Mi madre había comprado un billete para ir a verme el lunes.
        ^p¿Eso lo dice la carta?
        ~ La saqué del abrigo y la puse encima de la mesa. La leyó sin prisa. Al llegar al «Tres» le dio la vuelta a la hoja, por si seguía detrás.
        ^nUn fiscal me diría que es una carta de la sospechosa. ^tY que llega doce años tarde. ^nLlevo dos años queriendo reabrir esto. Si encuentra algo que contradiga esos cuatro folios, tráigamelo.
        ? Se lo traeré | s
        ? ¿Y si descubro que fue ella? | n
        =s
        ^nBien. ^p¿Sigue en el hotel?
        - En la 306.
        =n
        ^tTambién me lo trae. ^nAunque sea de madrugada.
        * rel vera 1
        ==
        ~ Me devolvió la carta y el sobre. Había hecho dos copias de cada.
        - Una será para mí.
        ^nUna es para el expediente. ^pLa otra me la llevo a casa.`); g.sfx('tecla');
    }); leo(-0.2, 0.6, 0);
  },

  // ---------- Victor: no sabe quién es él, pero sabe quién era yo ----------
  async lasalle(c, g) {
    const { q, en, leo } = I(c, 'hotel'), P = g.player, S = g.S;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ lasalle: en(-0.35, 1.5, -2.8), clara: en(-3.3, -2.38, 0.6) }), x = q(-1.12, 0, -1.6), bas = () => { sfx('baston'); }; leo(-1.42, -3.02, PI); g.pposa = () => ({ crouch: 0.75, bow: 0.3, look: [0, 0.2], arms: [-1.1 - 0.12 * Math.sin(g.time * 5), 0, -0.6, 0, -0.95, 0, -0.75, 0, 1, 1] }); c.corta((t) => [...q(-1.75 + t * 0.01, 1.62, -0.35), ...q(-1.38, 0.92, -3.3)]); sfx('clac'); await c.pausa(1); sfx('clac'); await c.pausa(0.6);
      let u = 0, k = 0; c.cada = (dt) => { u += dt; if (u > [0.34, 0.34, 0.6][k % 3]) { u = 0; k % 3 < 2 ? bas() : sfx('step', 'wood'); k++; } }; const ya = c.va('lasalle', x[0], x[2], 0.72); await c.voz(['Tenía medio cuerpo metido en el reloj cuando oí el bastón. Dos golpes y un paso. Dos golpes y un paso. Venía sin ninguna prisa.']); await ya; c.cada = null; A.lasalle.gira = PI; await c.voz(['Se paró justo detrás de mí.']);
      g.apodo = { ...g.apodo, lasalle: 'Alguien, a mi espalda' }; await c.habla('lasalle', `
        ^p¿Y el cubo?
        ~ Yo tenía un muelle en la mano y no podía soltarlo.
        - ¿Qué cubo?
        ^nEl rojo. ^tSe lo llevó la marea y mandé al botones a buscarlo con una barca. ^s¿No apareció?`); g.pposa = () => ({ look: [0, 0] }); P.yaw = 0.2; A.lasalle.gira = 2.75; g.musica = 'tristeza'; c.corta((t) => [...q(-0.02 - t * 0.008, 1.5, -2.02), ...q(-1.2, 1.38, -1.58)]); await c.pausa(1); await c.voz(['Era un señor mayor, con chaleco, muy bien peinado. Me miraba con cariño, un poco hacia abajo, como si yo midiera la mitad.', 'Aquel verano yo tenía siete años. En la isla no se lo había contado a nadie.']);
      delete g.apodo.lasalle; await c.habla('lasalle', `
        - No. No apareció.
        ^eQué inútil, ese muchacho. ^tY usted se marchó al día siguiente. Fue una pena. Con la gracia que tenía, preguntándolo todo.
        - ¿Qué pregunté?
        ~ Lo pensó de verdad. Empezó a mover los labios. Vi que lo tenía, que estaba a punto de decírmelo, y luego vi cómo se le iba.
        ^p…Perdone. ¿Usted trabaja aquí?
        - Estoy arreglando el reloj.
        ^nAh, muy bien. Yo estoy esperando al señor Lasalle. Me han dicho que baja enseguida.`); Object.assign(A.clara, en(-2.62, -2.36, 1.0)); A.clara.gira = 1.05; A.lasalle.gira = 2.5; c.corta((t) => [...q(-2.25 + t * 0.012, 1.66, 0.55), ...q(-1.75, 1.2, -2.3)]); sfx('step', 'wood'); await c.pausa(0.8); g.talking = null;
      await c.habla('lasalle', `
        @clara ^tPapá.
        ~ Clara estaba a un par de metros, con la libreta apretada contra el pecho.
        @clara ^nEl señor Lasalle eres tú.
        ^s¿Yo? ^pEntonces el que falta es mi socio. ¿Cómo se llama este hombre, por el amor de Dios?
        @clara ^nVen. Te he dejado el desayuno arriba.
        ^nUn momento, hija. ^pJoven, antes de cerrar, saque la llave, que le va a dar al péndulo.
        - ¿Qué llave?
        ^nLa de Ada. ^p¿Cómo se llamaba, Clara? El que venía a verla por lo de la bodega.`); g.presenta('lasalle'); void g.ui.rotulo('lasalle'); await c.pausa(2.2); A.lasalle.no = 1; A.clara.gira = 0.4; for (let i = 0; i < 6; i++) setTimeout(() => (i % 3 < 2 ? sfx('baston') : sfx('step', 'wood')), g.auto ? 0 : 300 + i * 420); leo(-1.42, -3.02, PI); g.pposa = () => ({ crouch: 0.75, bow: 0.3, arms: [-1.1 - 0.12 * Math.sin(g.time * 5), 0, -0.6, 0, -0.95, 0, -0.75, 0, 1, 1] }); c.corta((t) => [...q(-0.5 - t * 0.015, 1.3, -1.7), ...q(-1.4, 0.85, -3.5)]); for (let i = 0; i < 3; i++) { sfx('clac'); await c.pausa(0.8); } g.gasta(10, 'manos'); g.sube('manos', 8);
      await g.di('~', `
        ~ Había un trapo de cocina en el fondo de la caja. Una punta se había enganchado en el péndulo. Lo desenvolví.
        ~ Una llave de latón con la chapa del hotel. 307.
        * give llave307
        ~ El reloj tenía toda la cuerda dada. Me bastó con apartar el trapo y empujar un poco el péndulo.`); g.ui.cierra(); S.flags.reloj = 1; sfx('bell'); await c.pausa(1.6);
    }); leo(-0.7, -2.2, 0.3);
  },

  // ---------- Benny: un altavoz, un mostrador y mi cara clavada con una chincheta ----------
  async benny(c, g) {
    const { q, en, leo, va } = I(c, 'benny'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ benny: en(-1.05, -1.9, 0, { y: 78.6, no: 1 }) }); leo(0.6, 2.4, PI + 0.5); andando(g); c.corta((t) => [...q(2.6 - t * 0.03, 1.95, 3.1), ...q(-1.5, 0.95, -1.3)]); await va(-1.1, 0.12, 1.5); P.yaw = PI; await c.voz(['No se veía a nadie. Una radio mal sintonizada, un ventilador parado, una cámara de fotos encima del mostrador.']); sfx('acople'); oculta(g, 'benny', 'El altavoz'); await c.pausa(0.7);
      await c.habla('benny', `
        ^pCierra la puerta.
        ~ La voz salía de un altavoz que había encima de las latas.
        - ¿Está abierto?
        ^pDepende. ¿Vienes solo?
        - Sí.
        ^pCoge algo de la estantería. Lo que sea. Para que desde fuera parezca que compras.
        ? Coger un bote de melocotón | m
        ? Coger uno de guisantes | g
        =m
        ^nMuy bien. El melocotón es de lo más normal.
        =g
        ^s¿Guisantes? ^aNadie compra guisantes. Me gusta.
        * rel benny 1
        ==
        - ¿Hay alguien fuera?
        ^pNo. Ése es el problema, que nunca hay nadie. ^n¿A ti no te parece raro?
        ~ Miré por el escaparate. La calle estaba vacía. Llevaba vacía toda la mañana y hasta ese momento no me había molestado.
        ^aVale. Subo.`); descubre(g, 'benny'); c.corta((t) => [...q(-2.2, 1.5, 0.3), ...q(-1.15, 1.32, -1.9)]); await c.pausa(0.35); A.benny.no = 0; let t0 = 0; c.cada = (dt) => { t0 += dt; const u = clamp(t0 / 0.32); A.benny.y = 78.6 + 1.4 * (1 - (1 - u) ** 3) + Math.sin(u * PI) * 0.1; if (u >= 1) { A.benny.y = 80; c.cada = null; } }; sfx('jump'); g.pposa = () => ({ inc: -0.25 }); await c.pausa(0.9); g.pposa = () => ({}); if (g.auto) A.benny.y = 80;
      await c.habla('benny', `
        ~ Estaba debajo del mostrador. Había estado ahí todo el rato, con un micrófono. Llevaba gafas de sol y una etiqueta de precio pegada en la camisa: «BENNY. $0,75».
        ^nSon sesenta centavos, lo del bote. ^v¿Te he asustado?
        - Un poco.
        ^vPerdona. Es que no entra casi nadie, y cuando entra alguien me pongo nervioso. ^pVen un momento. Tengo una cosa que me parece que es tuya.`); void g.ui.rotulo('benny'); g.presenta('benny'); await g.ui.fade(true, '', 0.3); Object.assign(A.benny, en(3.15, -2.45, -2.5), { gira: -2.3 }); leo(1.25, -2.2, PI - 0.25); c.corta(viaje(q(2.1, 1.7, 0.7), q(1.85, 1.75, -1.0), q(2, 1.6, -3.3), q(1.8, 1.78, -3.3), 5)); await g.ui.fade(false, '', 0.3); await c.pausa(0.5);
      await c.habla('benny', `
        ~ En la pared del fondo tenía un tablón lleno de recortes unidos con hilo rojo. En el centro, con una chincheta nueva, había una foto mía bajando del ferry.
        * rotulo foto
        - Ése soy yo.
        ^vSí. Hago fotos a todo el que baja. ^nTe puse en medio porque no sabía con quién unirte.
        ~ Al lado había otra foto, muy vieja: una mujer de espaldas con un cubo de fregar. Debajo, a lápiz, ponía: «A. MARSH. ¿DÓNDE ESTÁ?».
        - Con ella. Es mi madre.
        ~ Se quitó las gafas de sol. Tenía cara de dormir poco.
        ^s¿Eres el hijo? ^pMi padre… ^nEspera. No. Vuelve otro día, que quiero contártelo por orden y ahora mismo no me sale.
        ~ Cortó un trozo de hilo y unió las dos fotos. Le temblaban un poco las manos.`);
    }); leo(1.3, -1.3, 0);
  },

  // ---------- Rox: una canción a la que le falta la última nota, y un trapo ----------
  async rox(c, g) {
    const { q, en, leo, va } = I(c, 'bar'), P = g.player, S = g.S, N = [[57, 0.9], [60, 0.45], [64, 1.2], [62, 0.5], [60, 0.5], [59, 0.5], [60, 1.3], [64, 0.9], [67, 0.45], [65, 1.1], [64, 0.5], [62, 0.5], [59, 1.8]];
    await c.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.25); const lleno = S.hour >= 17.4 || S.hour < 5, V = g.vec.list, pian = lleno && V.dorian.k === 'bar:piano', fuera = Object.keys(V).filter((k) => /tab[45]|res/.test(V[k].k || '')), A = c.pone({ rox: en(3.6, -1.75, 0.1, { y: 80.26 }), ...(pian ? { dorian: { ...g.int.punto('bar', 'piano'), esp: 'bar', sin: 1, pose: { arms: [-0.4, -0.05, -0.75, 0, -0.4, -0.05, -0.75, 0, 0.4, 0.4], look: [0.5, 0] } } } : {}) }); if (lleno) { g.actores.resto = 1; for (const k of fuera) g.actores[k] = () => null; } A.rox.y = 80.26; leo(0.1, 2.75, PI - 0.6); andando(g);
      let i = 0, t0 = 0.3; c.cada = (dt) => { t0 -= dt; if (t0 <= 0 && i < N.length) { audio.voz('vibra', N[i][0], N[i][1], 0.2); t0 = N[i][1] * 0.82; i++; } }; A.rox.pose = null; let ft = 0; const canta = () => { ft += g.dtf; return { talk: i < N.length, look: [0.15 * Math.sin(ft * 0.7), -0.08], arms: [-0.55, 0.12, -1.75, 0.1, -0.1 - 0.1 * Math.sin(ft * 1.1), 0.14 + 0.1 * Math.sin(ft), -0.35, 0, 0.9, 0.15] }; }; Object.defineProperty(A.rox, 'pose', { get: () => canta(), configurable: true });
      await g.ui.lee([lleno ? `La oí desde la puerta. Cantaba sola, sin acompañamiento. ${pian ? 'El pianista había levantado las manos de las teclas y el' : 'El'} bar entero se había callado para oírla.` : 'La oí desde la puerta. El bar estaba vacío, sin luces, y ella cantaba en el escenario como si hubiera gente.']); c.corta((t) => [...q(5.3 - t * 0.05, 1.75, 1.0 - t * 0.02), ...q(3.6, 1.55, -1.75)]); await g.ui.fade(false, '', 1.2); await c.pausa(2.6);
      c.corta((t) => [...q(-1.9 + t * 0.03, 1.9, 3.4), ...q(3.0, 1.15, -1.3)]); await va(0.4, 0.6, 1.0); P.yaw = 2.2; if (!g.auto) for (let k = 0; i < N.length && k < 40; k++) await c.pausa(0.25); await c.pausa(0.9);
      await c.voz(['Se paró justo antes de la última frase. No se había equivocado. Se quedó callada y dejó el micrófono en su sitio.']); Object.defineProperty(A.rox, 'pose', { value: { arms: [null, 0, 0, 0, -0.1, 0.5, -1.35, 0.4, 0, 0.8] }, writable: true, configurable: true }); A.rox.gira = -0.95;
      await c.habla('rox', `
        - Le falta el final.
        ^p¿Tú también te la sabes?
        - No.
        ^aAh, bueno.
        ~ Bajó del escenario. El escalón apenas le llegaba al tobillo.
        ${lleno ? '^pMesa no hay, ya lo ves. ^nLo que me falta es un camarero.' : '^pEstá cerrado, cielo. ^nPero ya que has entrado…'} ^n¿Tienes prisa?
        - No.
        ^aPues coge esto.`); sfx('cast'); await c.pausa(0.35); sfx('hoja');
      // corte: él detrás de la barra, ella en el taburete del cliente
      leo(-2.3, -2.42, 0); g.pposa = () => { const s = Math.sin(g.time * 7); return { look: [0, 0.22], arms: [-0.72 + 0.05 * s, 0.22, -1.35 - 0.08 * s, 0.35, -0.72, 0.1, -1.35, -0.2, 1.1, 1.2] }; }; Object.assign(A.rox, { ...en(-2.3, -0.7, PI), y: 80, sit: 1, gira: null }); A.rox.pose = { arms: [-0.9, 0.16, -1.5, 0.3, -0.72, -0.2, -0.9, 0.2, 0.4, 0.4] }; c.vaso(1); c.corta((t) => [...q(-0.25 - t * 0.02, 1.62, -0.3), ...q(-2.55, 1.2, -1.65)]); await c.pausa(0.9);
      await c.voz(['Era un trapo. Cuando me quise dar cuenta estaba detrás de la barra, secando vasos, y ella se había sentado en un taburete, en el lado de los clientes.']); void g.ui.rotulo('rox');
      await c.habla('rox', `
        ^nPor dentro también, cielo. ^p¿Me dejas sentarme cinco minutos?
        - Claro.
        ^r¡Mira que pedirte permiso! ^aSoy Rox. El bar es mío.
        - Leo Marsh.
        ~ Estiró la mano para que le devolviera el trapo. Se lo di.
        ^pTú eres de Ada.
        - Sí. Me han dicho que le hizo un vestido.
        ^nMe lo arregló. ^aMe lo cogió de aquí, conmigo dentro. Me daba unos pinchazos…
        ~ Se llevó la mano al costado. Se quedó así un momento.
        - Me gustaría saber…
        ^nYa. ^p¿Te importa acabar tú? Son sólo los de esa bandeja.
        ~ Me devolvió el trapo. Esta vez se quedó de pie a mi lado.`); g.presenta('rox'); c.vaso(0);
    }); leo(-3.4, 0.35, PI);
  },

  // ---------- Iris: no da la mano, toma el pulso ----------
  async iris(c, g) {
    const { q, en, leo, va } = I(c, 'clinica'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const TAB = { look: [0, 0.42], arms: [-0.8, 0.02, -0.85, 0.1, -0.62, -0.05, -1.05, 0.1, 0.6, 0.6] }, A = c.pone({ iris: en(-2.8, -2.6, 0, { sit: 1, pose: TAB }) }); leo(0.5, 2.1, PI + 0.5); andando(g); let tc = 0; c.cada = (dt) => { if ((tc += dt) > 1) { tc = 0; sfx('segundo'); } };
      c.corta((t) => [...q(1.5 - t * 0.03, 1.8, 2.2), ...q(-2.6, 0.95, -2.0)]); await c.pausa(0.4); await va(-1.55, -0.45, 1.4); P.yaw = -2.4; await c.voz(['Una mujer con guantes granates jugaba al ajedrez sola. Movió un peón, giró el tablero y se puso a pensar la respuesta.']); A.iris.pose = { look: [0, 0.42], arms: [-1.3, 0.12, -0.15, 0, -0.62, -0.05, -1.05, 0.1, 0.1, 0.6] }; await c.pausa(0.7);
      await c.voz(['Me señaló la silla sin levantar la vista. Luego alargó la mano hacia mí, con la palma hacia arriba, y esperó.', 'Tardé en entender que no me estaba saludando. Quería mi muñeca.']);
      leo(-2.8, -0.95, PI); g.pposa = () => ({ sit: 1, bow: 0.4, arms: [-0.5, 0, -0.9, 0, -1.42, 0.1, -0.03, 0, 0.3, 0.1], look: [0, -0.25] }); c.corta((t) => [...q(-0.35 - t * 0.012, 1.42, -1.62), ...q(-2.8, 0.98, -1.8)]); A.iris.pose = { bow: 0.34, look: [0.5, -0.3], arms: [-1.72, 0.1, -0.05, 0, -0.9, -0.05, -0.75, 0.1, 0.5, 0.6] }; await c.pausa(1.6);
      await c.habla('iris', `
        ^nEspere a recobrar el aliento.
        ~ Tenía los dedos fríos. Miraba el segundero de la pared.
        ^nSetenta y dos. ^pDígame qué le pasa.
        ? A nada. Pasaba por aquí | a
        ? No duermo bien | b
        ? A preguntarle por mi madre | c
        =a
        ^pHa subido hasta aquí. ^nSi le da apuro, cierro la puerta.
        =b
        ^n¿Desde cuándo?
        - Desde que llegué a la isla.
        ^p¿Y antes de venir?
        - Antes dormía bien.
        =c
        ^n¿Es paciente mía?
        - Lo dudo.
        * rel iris 1
        ==
        - Me llamo Leo Marsh.
        ~ Dejó de mirar el segundero. Seguía sujetándome la muñeca.`); c.corta((t) => [...q(-1.95 - t * 0.01, 1.5, -0.85), ...q(-2.8, 1.18, -2.75)]); A.iris.pose = { bow: 0.3, look: [0, -0.26], arms: [-1.68, 0.1, -0.05, 0, -0.9, -0.05, -0.75, 0.1, 0.5, 0.6] }; await c.pausa(0.6);
      await c.habla('iris', `
        ~ En la mesa había un talonario de recetas. La de arriba estaba en blanco, con la firma puesta. Reconocí la valla del parte médico.
        - Usted firmó lo de Lena Marlowe.
        ^nSí.
        - A las tres y siete.
        ^pEso es lo que pone.
        ~ Me soltó la muñeca. Se alisó el guante dedo por dedo.
        - Perdone. Creí que lo había firmado usted.
        ^nLo firmé yo. Iris Volkov. ^pTenía veintiún años.
        ~ Me levanté. Al ir a abrir la puerta la oí detrás de mí.
        ^tSeñor Marsh, ¿no va a preguntarme a qué hora llegué?`); g.presenta('iris'); c.cada = null; void g.ui.rotulo('iris'); A.iris.pose = TAB; await c.pausa(3);
    }); leo(-1.9, -0.35, -2.5);
  },

  // ---------- Gus: tres veces «no», y el mar en medio ----------
  async gus(c, g) {
    const P = g.player, S = g.S, y = 2.35, W = (x, z, yaw) => { P.pos.set(x, y, z); P.pos.y = g.G.col.ground(x, z, 3.4, 1); P.yaw = P.p.yaw = yaw; P.speed = 0; }; let A;
    await c.rueda(async () => {
      g.musica = 'nada'; A = c.pone({ gus: { x: 19.2, z: 186, yaw: 0, cana: 1, pose: { fish: 1 }, sin: 1 } }); W(20.9, 183.4, -0.5); andando(g); g.apodo = { ...g.apodo, gus: 'El impermeable' };
      const salto = async (h, f) => { await g.ui.fade(true, '', 0.22); S.hour += h; g.sync(); f?.(); await g.ui.fade(false, '', 0.22); };
      c.corta(() => [47, 3.4, 200, 21, 5.2, 184]); await c.pausa(1.6); await c.habla('gus', `
        - ¿Gus Harrow?
        ^nNo.`); sfx('gull'); await c.pausa(1.6); await salto(0.35, () => c.corta(() => [34, 3.2, 193.5, 20.4, 3.9, 184.6])); await c.pausa(1); await c.habla('gus', `
        - Creo que conoció usted a mi madre.
        ^nNo.`); await c.pausa(1.4); sfx('gull'); await c.pausa(0.8); await salto(0.35, () => { W(21.35, 184.55, 0.02); g.pposa = () => ({ sit: 1, look: [0, 0.02], arms: [-0.35, -0.08, -0.9, 0, -0.35, -0.08, -0.9, 0, 0.6, 0.6] }); c.corta((t) => [24.6 - t * 0.02, 3.55, 189.6, 20.2, 3.15, 185]); }); await c.pausa(0.9);
      await c.voz(['Me senté en el bolardo de al lado. Al cabo de un rato se me durmió un pie.', 'Cada vez que metía la mano en el abrigo para sacar la carta, el hombre se volvía a mirarme.']); await c.pausa(0.8); await c.habla('gus', `
        ^p¿Se lee bien?
        - ¿El qué?
        ~ Señaló mi bolsillo con la barbilla.
        ^nLa dirección.
        - Sí. La esquina está un poco manchada.
        ~ Recogió tanto sedal que el corcho dio contra la punta de la caña.`); c.corta((t) => [20.6, 3.75, 188.1 - t * 0.02, 19.25, 3.75, 186]); A.gus.pose = { fish: 1, look: [0.75, 0.05] }; await c.pausa(1.4); await c.habla('gus', `
        - No le he dicho que trajera una carta.
        ^nNo.
        ~ Esperé. Volvió a echar la caña, esta vez muy cerca del muelle.
        ^p¿Sabes pescar?
        - No.
        ^nTen.
        * tool cana
        ^nAllí hay más fondo. Cuando se hunda el corcho, tiras. Si tira él, aflojas.
        - Yo quería hablar con usted.
        ^nYa.
        ~ Me puso la mano en el codo para que no me fuera.
        ^tTráeme uno. El que sea.
        - ¿Y luego?
        ^pLuego hablamos.
        ~ Iba ya por la mitad del pantalán cuando me llamó.
        ^n¡Leo!
        ~ Me volví.
        ^vHarrow. Soy yo.`); delete g.apodo.gus; g.presenta('gus'); void g.ui.rotulo('gus'); c.corta(viaje([23, 3.6, 189], [30, 4.4, 196], [20.2, 3.2, 185], [20.4, 3.6, 184.6], 6)); await c.pausa(2.6);
    }); W(19.7, 180.6, PI);
  },

  // ---------- Dorian: toca mis pasos ----------
  async dorian(c, g) {
    const { q, en, leo, va } = I(c, 'bar'), P = g.player, E = [53, 56, 60, 58, 61, 60, 56, 58, 65, 63, 60, 61];
    await c.rueda(async () => {
      g.musica = 'nada'; let toca = 0; const pi = g.int.punto('bar', 'piano'), A = c.pone({ dorian: { ...pi, esp: 'bar', sin: 1, get pose() { const s = Math.max(0, toca); return { arms: [-0.75, -0.06, -0.72 - 0.14 * s, 0, -0.75, -0.06, -0.72 - 0.1 * s, 0, 0.3, 0.3], look: [0, 0.12] }; } } }); g.actores.resto = 1; leo(-0.35, 2.8, PI); andando(g);
      let d = 0, n = 0, a = P.pos.clone(); c.cada = (dt) => { toca = Math.max(0, toca - dt * 4); d += Math.hypot(P.pos.x - a.x, P.pos.z - a.z); a.copy(P.pos); if (d > 0.62) { d = 0; audio.voz('piano', E[n++ % E.length], 0.9, 0.2); toca = 1; } };
      c.corta((t) => [...q(1.4 + t * 0.03, 2.05, 3.7), ...q(3.0, 0.95, -1.2)]); await c.pausa(0.7); await va(-0.2, 0.75, 1.15); await va(1.5, 0.35, 1.15); await c.voz(['El hombre del abrigo de camello tocaba algo lento, de espaldas a la sala.', 'Tardé medio bar en darme cuenta de que iba al compás de mis pasos.']);
      c.corta((t) => [...q(3.15, 0.34, 1.35), ...q(1.55, 0.16, 0.2)]); await c.pausa(1.0); await c.voz(['Me paré. El piano se paró.']); await va(2.15, 0.3, 1.1); if (d > 0.2) { audio.voz('piano', 60, 1.2, 0.2); toca = 1; d = 0; } await c.pausa(0.9); await c.voz(['Di un paso. Sonó una nota.', 'Alguien se rió en la barra.']); void va(3.5, -0.35, 1.7); await c.pausa(0.95); c.cada = null;
      leo(3.75, -0.2, 2.35); c.corta((t) => [...q(3.95 + t * 0.012, 1.72, -1.75), ...q(5.5, 1.36, -1.72)]); g.pposa = () => ({}); await c.pausa(0.8); await c.habla('dorian', `
        ^aNo se enfade. Es que hace usted un ruido muy regular. Anda como si fuera contando.
        - Me ha visto entrar.
        ^nLe he oído. Llevo tres semanas descansando en esa habitación y ya distingo a todo el mundo por la escalera. ^aEs lo que tiene descansar.
        ~ Sacó una tarjeta con dos dedos y la dejó encima del piano. Con la otra mano seguía tocando.
        - No hace falta. Ya tengo una.
        ~ Puse la mía al lado. Eran iguales.
        ^s…Ah.
        ~ Dejó de tocar.
        ^nDorian Wells. ^p¿Y dónde la ha encontrado, si se puede saber?
        - En la cocina de mi madre. Debajo de la mesa.`); g.presenta('dorian'); void g.ui.rotulo('dorian'); sfx('clac'); await c.pausa(1.2);
    }); leo(4.05, -0.35, 2.3);
  },

  // ---------- Odile: desde dentro de un agujero ----------
  async odile(c, g) {
    const P = g.player, X = -10.2, Z = 61.4, y = heightAt(X, Z), H = (x, z) => heightAt(x, z), W = (x, z, yaw) => { P.pos.set(x, g.G.col.ground(x, z, H(x, z) + 1, 1), z); P.yaw = P.p.yaw = yaw; P.speed = 0; };
    await c.rueda(async () => {
      g.musica = 'nada'; g.niebla = 0.32; const A = c.pone({ odile: { x: X, y: y - 1.5, z: Z + 0.1, yaw: 0, no: 1 } }), amb = g.G.amb || g.amb; W(-9.4, 67.2, PI); andando(g); let u = 0; c.cada = (dt) => { if ((u -= dt) < 0) { u = 1.7; sfx('pala'); setTimeout(() => amb?.puff?.(X + 0.9, y + 0.5, Z, 9, '#6b5a42', { v: 1.6 }), g.auto ? 0 : 160); } };
      c.corta((t) => [-2.6 - t * 0.05, y + 3.3, 70.4 - t * 0.08, -10.4, y + 0.7, 61.6]); await c.pausa(1.2); void c.leo(-10.15, 63.1, 1.15); await c.voz(['No se veía a nadie, pero de un agujero salía tierra, a paladas, con mucha regularidad.', 'Dentro, alguien tarareaba un himno. Siempre se saltaba la misma nota.']); c.anda = null; W(-10.15, 63.05, PI); c.cada = null;
      g.pposa = () => ({ bow: 0.62, look: [0, 0.35] }); oculta(g, 'odile', 'El agujero'); c.corta((t) => [X + 0.12, y + 0.16, Z - 0.55, -10.15, y + 1.32 + t * 0.004, 62.95]); await c.pausa(0.8);
      await c.habla('odile', `
        ^n¿Te importa apartarte un poco? Es que me tapas la luz.
        - Perdone.
        ^aY estás pisando a Harold.
        ~ Miré al suelo y di un paso atrás.
        - Perdón, Harold.
        ~ La pala se paró.
        ^s…A él no le pide perdón casi nadie. ^lEspera, que salgo. ¿Me das la mano?`); descubre(g, 'odile'); A.odile.no = 0; A.odile.y = y - 0.92; A.odile.pose = { look: [0, -0.45], arms: [-2.35, 0.1, -0.2, 0, null, 0, 0, 0, 0.1, 0] }; g.pposa = () => ({ bow: 0.9, look: [0, 0.4], arms: [-1.3, 0.1, -0.05, 0, null, 0, 0, 0, 0.2, 0] }); c.corta((t) => [-9.05, y + 2.25, 64.3 - t * 0.02, X, y + 0.3, Z + 0.4]); await c.pausa(1.2);
      await c.voz(['Una cara muy blanca, una mancha de tierra en la mejilla y los labios pintados de oscuro. Tendría veintitantos años.']); sfx('jump'); let k = 0; const x0 = X, z0 = Z + 0.1; g.pposa = () => ({ inc: -0.2, pull: 0.5, arms: [-0.9, 0, -0.9, 0, null, 0, 0, 0, 1.2, 0] }); await new Promise((r) => { const fin = () => { c.cada = null; Object.assign(A.odile, { x: -11.35, z: 62.35, y: H(-11.35, 62.35), pose: null }); r(); }; if (g.auto) return fin(); c.cada = (dt) => { k += dt / 0.55; const e = suave(k); A.odile.x = lerp(x0, -11.35, e); A.odile.z = lerp(z0, 62.35, e); A.odile.y = lerp(y - 0.92, H(-11.35, 62.35), Math.min(1, e * 1.25)) + Math.sin(e * PI) * 0.18; if (k >= 1) fin(); }; }); sfx('land'); A.odile.gira = 1.05; W(-10.0, 63.15, -2.2); g.pposa = () => ({}); c.corta((t) => [-8.75 + t * 0.01, y + 1.66, 60.35, -10.85, y + 1.12, 62.85]); g.musica = 'dusk'; await c.pausa(1);
      await c.habla('odile', `
        ~ Me había dejado la mano negra hasta la muñeca.
        ^vUy. Con limón se va. ^nNormalmente aviso antes. Hay gente que no me la quiere dar cuando sabe a qué me dedico.
        - ¿Lo hace usted todo?
        ^aLos entierro y luego les toco el órgano. Somos pocos y nos repartimos los trabajos.`); c.corta((t) => [-12.55 - t * 0.012, y + 1.0, 61.75, -12.92, y + 0.6, 63.45]); sfx('pala'); await c.pausa(1.8);
      await c.habla('odile', `
        ~ Junto a la tapia había una lápida pequeña, muy nueva. «ODILE CRANE. 1961 –».
        - ¿Ésa es la suya?
        ^nMe sobró piedra y me daba pena tirarla. ^pA la gente le pareció fatal. ^v¿A ti te da miedo?
        - Me parece práctico.
        ~ Se rió. Se tapó la boca con la mano y se manchó también la barbilla.
        ^l¿Cómo te llamas?
        - Leo Marsh.
        ^p¿Marsh? ^nPues de ésos no tengo ninguno.`); g.presenta('odile'); c.corta((t) => [-13.05 + t * 0.012, y + 1.7, 64.0, -10.7, y + 1.18, 62.55]); await c.habla('odile', `
        - Me han dicho que aquí hay una tumba de más.
        ^s¿Quién te lo ha dicho?
        - Uno de seguros. En el libro hay cuarenta y él ha contado cuarenta y una.
        ^l¿Las ha contado? ^nYo se lo dije al cura, cuando había cura, y me mandó contar otra vez.
        ~ Señaló una piedra sin nombre.
        ^pCuando llegué, en el ochenta y uno, ya estaba. Hay una foto de Todos los Santos del setenta y cuatro en la sacristía. Ahí se ve la tierra recién removida.
        - ¿Y las flores?
        ^nNuevas cada semana. Siempre con ese nudo. ^vUn día madrugué para ver quién las traía. A las cinco ya estaban puestas.
        * pista tumba41
        ^a¿Tienes un rato? Ayúdame a acabar ésta y te enseño la foto. Me han pedido que la tenga para el jueves.
        - ¿Quién se ha muerto?
        ^vTodavía nadie. El señor Ames está muy malo. ^pNo se lo digas a su hija.`); g.niebla = undefined;
    }); g.niebla = undefined; W(-10.0, 63.3, -2.2);
  },

  // ---------- Sunny: unas botas, un motor y una explosión pequeña ----------
  async sunny(c, g) {
    const P = g.player, S = g.S, y = g.G.col.ground(62.8, 138.6, 3.4, 1.4), W = (x, z, yaw) => { P.pos.set(x, g.G.col.ground(x, z, y + 1, 1.2), z); P.yaw = P.p.yaw = yaw; P.speed = 0; };
    await c.rueda(async () => {
      g.musica = 'nada'; const amb = g.G.amb || g.amb, A = c.pone({ sunny: { x: 63.85, y: y + 0.13, z: 138.15, yaw: 0, rx: -PI / 2, sin: 1, pose: { arms: [-2.5, 0.1, -0.7, 0, -2.4, 0.1, -0.8, 0, 0.6, 0.6] } } }); W(61.6, 141.6, PI - 0.5); andando(g); c.corta((t) => [65.35 - t * 0.02, y + 0.5, 140.55 - t * 0.02, 63.55, y + 0.42, 137.3]); void c.leo(62.55, 138.7, 1.2); await c.pausa(1); sfx('clac'); await c.pausa(0.5); oculta(g, 'sunny', 'Unas botas');
      await c.habla('sunny', `
        ~ Debajo de una lancha asomaban unas botas. Alguien discutía con el motor.
        ^e…pues si te duele, me lo dices, pero no me eches humo, que así no hay manera. ^s¡Ay! ¿Quién anda ahí? ¿Me pasas la del doce? ¡Corre, que se me cae!
        ~ En el suelo había tres llaves.
        ? Darle ésta | 10
        ? Darle la mediana | 12
        ? Darle la más grande | g
        =10
        ^r¡Ésa es la del diez! ¡La otra, la otra!
        =12
        ^s¡Ésa! ¡Gracias! ^rA la primera no acierta nadie.
        * rel sunny 1
        =g
        ^r¡Con ésa no, que arranco el muelle! ¡La del doce!
        ==
        ~ Se la puse en la mano y la mano desapareció. Se oyeron tres golpes.
        ^pOye. ^vSeas quien seas: échate un poquito para atrás.`); sfx('motor'); await c.pausa(1.7); sfx('boom', 0.8); for (let i = 0; i < 3; i++) amb?.puff?.(63.9, y + 0.5, 137.6, 14, '#2b2a2c', { v: 1.4 }); g.pposa = () => ({ inc: -0.35, arms: [-1.3, 0.5, -1.4, 0, -1.3, 0.5, -1.4, 0, 0.2, 0.2] }); await c.pausa(0.25);
      descubre(g, 'sunny'); W(64.05, 140.75, PI); g.pposa = () => ({ look: [0, 0.4] }); void c.va('sunny', 63.85, 140.05, 4.2); c.corta((t) => [62.75 + t * 0.012, y + 2.25, 141.7, 63.8, y + 0.3, 138.9]); A.sunny.pose = { arms: [-0.35, 0.5, -0.5, 0, -0.35, 0.5, -0.5, 0, 0.3, 0.3] }; await c.pausa(1.3); if (g.auto) A.sunny.z = 140.05;
      await c.habla('sunny', `
        ~ Salió rodando boca arriba y se paró a mis pies. Tenía la cara negra, menos los ojos.
        ^s¿Ha explotado?
        - Un poco.
        ^l¿Sólo un poco? ^r¡La última vez rompí dos cristales!`); g.pposa = () => ({}); Object.assign(A.sunny, { x: 63.75, z: 139.3, yaw: -1.2, rx: 0, y: undefined, pose: null, sin: 0, go: null }); W(62.35, 139.75, 1.95); c.corta((t) => [61.5 + t * 0.012, y + 1.62, 142.2, 63.1, y + 1.12, 139.4]); g.musica = 'day'; void g.ui.rotulo('sunny'); await c.pausa(0.8);
      await c.habla('sunny', `
        ~ Se limpió la mano en el mono, la miró, vio que estaba peor que antes y me ofreció el codo.
        ^aSunny. Lo pone aquí, me lo bordé yo. ^vLa ene está del revés. Me di cuenta al acabar.
        - Leo.
        ^p¿Leo… Marsh? ^s¿El de la batidora?
        - ¿Cómo?
        ^r¡El manual! ¡Lo pone detrás, en letra pequeña! ^lTengo uno tuyo. Página once: «Si el aparato persiste, desenchúfelo». Me la leo mucho. ^vNo por la batidora.
        ~ Llevaba doce años escribiendo manuales y era la primera vez que conocía a alguien que hubiera leído uno.
        - Necesito subir a Radio Merrow.
        ~ Se quedó seria de golpe.
        ^s¿A la emisora? ^tMi padre la oía todas las noches. ^pLa carretera está cortada por un derrumbe, pero eso con una pala se pasa. Lo malo es la verja. Tiene un candado así.
        - ¿Y con qué se corta un candado así?
        ^aCon la Señorita. ^vEs una cizalla. ^nTe la presto, pero me hace falta una bujía. Ésta lleva cuatro días sin arrancar. ^aSe llama *Perdón*. Venía ya con el nombre puesto.
        ^nBujías tiene Benny. ^vLo que pasa es que yo a Benny le debo dinero, y cuando paso por delante me agacho. ^l¿Vas tú?`); g.presenta('sunny');
    }); W(62.35, 140.4, 0.2);
  },
};

// las que no dependen de un paso concreto: basta con entrar donde están, si ya hay un motivo
export const AQUI = {
  benny: { sala: 'benny', si: (g) => g.S.flags.chapuzas }, rox: { sala: 'bar', si: (g) => g.S.flags.chapuzas }, iris: { sala: 'clinica', si: (g) => g.S.pistas.includes('expediente') },
  dorian: { sala: 'bar', si: (g) => g.S.pistas.includes('registro') && g.S.hour >= 19.4 && g.S.hour < 23 },
};

// acercarse a alguien antes de que le toque: se le ve vivir, y nada más
export const AJENO = {
  vera: ['~ Una mujer con gabardina miraba el agua. Al pasar yo, me miró los zapatos.', '~ Llevaba una cerilla en la boca. Pensé en ofrecerle fuego, pero no parecía que lo estuviera esperando.'],
  odile: ['~ Una chica vestida de negro cruzaba la calle con una pala al hombro. Me dio las buenas tardes. Luego se las dio a alguien que yo no vi.', '~ Iba hablando sola, en voz baja. Se paraba de vez en cuando, como si le contestaran.', '~ «Los martes no puedo», iba diciendo. No había nadie con ella.'],
  rox: ['~ Una mujer pelirroja miraba el precio de un bote de kétchup. Lo dejó, volvió a cogerlo y volvió a dejarlo.', '~ Iba tarareando una canción. En cierto punto se callaba y la empezaba otra vez.'],
  iris: ['~ Me crucé con una mujer de guantes granates. No me miró la cara. Me miró el cuello, un segundo.', '~ Llevaba un alfil negro en la mano y le daba vueltas entre los dedos sin darse cuenta.'],
  sunny: ['~ Una chica con un pañuelo amarillo pasó corriendo con una hélice debajo del brazo. «¡Luego!», me dijo. No nos conocíamos.', '~ Estaba metida en un motor hasta los hombros. Le contaba lo que había desayunado.', '~ «¡No toques nada!», gritó. Yo no había tocado nada. Creo que se lo decía a sí misma.'],
  gus: ['~ Un hombre con impermeable amarillo. Le di las buenas tardes. Me miró, miró al suelo y no contestó.', '~ Estaba sentado de cara a la pared. Cuando entré se levantó y se fue. No se había terminado el vaso.'],
  benny: ['~ Un hombre con gafas de sol cambió de acera al verme. Al rato volvió a cambiar.', '~ Le hablaba a la solapa de su camisa. Me saludó con la cabeza, sin dejar de hablar.'],
  dorian: ['~ Un hombre con abrigo de camello me sujetó la puerta. «Precioso día», dijo. Estaba empezando a llover.', '~ Leía el periódico. En todo el rato que estuve allí no pasó una página.', '~ Me preguntó si era yo el de la máquina de escribir. Le dije que sí. «Se le oye pensar», dijo, y siguió andando.'],
  lasalle: ['~ Un señor mayor con chaleco miraba la escalera como si esperase a alguien. Me saludó con el bastón, muy educado, y siguió esperando.', '~ «¿Han dado ya las tres?», me preguntó. Le dije que no. Pareció aliviado.'],
  nell: ['~ Una mujer pequeña cruzaba la plaza con una bolsa de cebollas. Me ofrecí a llevársela. «Tú come más», me dijo.'],
  vivian: ['~ Me crucé en el pasillo con una mujer de sombrero. Me aparté para dejarla pasar y me dio las gracias sin mirarme.'],
  clara: ['~ Estaba midiendo una puerta. Apuntó la medida en una libreta verde, volvió a medirla y la apuntó otra vez.'],
};

// rastros: lo que se oye o se ve de lejos antes de conocer a nadie. No paran el juego.
const libre = (g, id) => !g.S.rel[id]?.met, h = (g, a, b) => (g.S.hour >= a && g.S.hour < b) || (g.S.hour + 24 >= a && g.S.hour + 24 < b);
export const OIDO = [
  { id: 'flash', z: [63.6, 108.6, 11], si: (g) => libre(g, 'benny') && h(g, 7, 21), s: 'clac', t: 'Un fogonazo blanco detrás del escaparate. Luego bajaron una persiana, muy despacio.' },
  { id: 'botas', z: [60, 141, 17], si: (g) => libre(g, 'sunny') && h(g, 7, 19), s: 'boom', a: 0.35, t: 'Algo explotó en el taller. «¡Estoy bien!», gritó una voz de mujer. Nadie había preguntado.' },
  { id: 'himno', z: [9, 56, 17], si: (g) => libre(g, 'odile') && h(g, 14.5, 18.4), s: 'organo', t: 'En la capilla alguien tocaba un himno. Faltaba una nota, siempre la misma.' },
  { id: 'cancion', z: [0.6, 108, 9], si: (g) => libre(g, 'rox') && h(g, 18.5, 26), t: 'En el Medianoche cantaba una mujer. Se paró antes del final. Esperé un rato, pero no siguió.', n: [57, 60, 64, 62, 60, 59] },
  { id: 'tablero', z: [86, 100, 12], si: (g) => libre(g, 'iris') && h(g, 19, 25), t: 'En una ventana de la clínica, una mujer movió una pieza de ajedrez, se levantó, dio la vuelta a la mesa y se sentó en la otra silla.' },
  { id: 'camello', z: [30, 111, 9], si: (g) => libre(g, 'dorian') && g.S.day > 1 && h(g, 8, 19), t: 'Un hombre con abrigo de camello salió del hotel, miró el reloj, se subió el cuello y volvió a entrar.' },
  { id: 'amarillo', z: [20, 152, 9], si: (g) => libre(g, 'gus') && h(g, 5, 18), s: 'gull', t: 'Al final del muelle había alguien pescando con un impermeable amarillo. No llovía.' },
  { id: 'baston', sala: 'hotel', si: (g) => libre(g, 'lasalle') && g.S.flags.chapuzas && g.cap() === 1, s: 'baston', t: 'En el piso de arriba, un bastón. Dos golpes y un paso. Dos golpes y un paso. Luego se cerró una puerta.' },
  { id: 'cartel', z: [22.7, 139.4, 5], si: (g) => g.cap() >= 3 && !g.S.flags.vivian, s: 'hoja', t: 'En la taquilla del ferry habían arrancado medio cartel. «VALE. Una sola noche.» De ella quedaban un guante negro y la mitad de un sombrero.' },
];
