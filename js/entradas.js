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
      await c.voz(['El vestíbulo estaba encendido y vacío. Una lámpara, un libro abierto, un reloj parado. Encima del mostrador había un timbre de latón con un cartel: NO TOCAR EL TIMBRE.', 'Lo leí después.']);
      g.pposa = () => ({ arms: [-1.0, 0, -0.5, 0, null, 0, 0, 0, 0.4, 0] }); await c.pausa(0.45); sfx('timbre'); await c.pausa(0.55); sfx('palanca'); g.apagon = 1; await c.pausa(1.1);
      oculta(g, 'clara', 'El mostrador'); c.corta((t) => [...q(-2.3 - t * 0.02, 1.55, 1.5), ...q(-4.6, 1.0, -1.4)]); andando(g);
      await c.habla('clara', `
        ^e¿Ha sido usted?
        - He tocado el timbre.
        ^nEl timbre no se toca. ^pVa por la misma línea que la luz. No me pregunte por qué. ^eLo sé, y me da vergüenza.
        ~ Hablaba el mostrador. Una voz de mujer, abajo, en alguna parte, con algo metálico entre los dientes.
        ^nNo se quede ahí. Dé la vuelta y sujéteme esto.
      `);
      leo(-6.35, -0.72, PI); c.haz(1); g.pposa = () => ({ bow: 0.28, look: [-0.2, 0.3], arms: [-1.18, 0.02, -0.28, 0, null, 0, 0, 0, 1.2, 0] }); c.corta((t) => [...q(-3.75 - t * 0.015, 1.72, -2.75), ...q(-6.75, 0.95, -2.15)]); await c.pausa(0.6);
      await c.habla('clara', `
        ~ «Esto» era una linterna. Alumbré una nuca, un lápiz detrás de una oreja y dos manos metidas hasta la muñeca dentro de la pared.
        ^nMás a la derecha. ^eLa otra derecha.
        - ¿Es seguro?
        ^nNo. ^p¿Le tiembla?
        - He venido en barco.
        ^aPues respire despacio. No quiero quedarme pegada delante de un desconocido.
        ~ Desde detrás de una pared, otra voz, vieja y con mucho sitio dentro: «¡Clara! ¿Has sido tú?».
        ^eSiempre soy yo, Nell.
        ~ Me pareció una respuesta muy honrada para alguien a quien todavía no le había visto la cara.
      `); g.presenta('clara'); await c.pausa(0.3); sfx('palanca'); await c.pausa(0.35); g.apagon = 0; c.haz(0); descubre(g, 'clara');
      Object.assign(A.clara, en(-5.2, -2.42, -1.2), { pose: { crouch: 0.7 } }); leo(-5.05, -0.72, PI); g.pposa = () => ({}); c.corta((t) => [...q(-4.3 - t * 0.012, 1.5 + t * 0.004, -0.85 - t * 0.02), ...q(-5.2, 1.3, -2.42)]); await c.pausa(0.35); A.clara.pose = null; A.clara.gira = 0.12; await c.pausa(1.1); g.musica = 'dusk';
      await c.voz(['Y entonces la vi. Así, de golpe, como se ven las cosas cuando vuelve la luz: todas a la vez y sin haberse preparado.', 'Una libreta verde. Una mancha de hollín en la frente. La expresión de quien acaba de arreglar algo y sospecha que volverá a romperse.']); void g.ui.rotulo('clara'); await c.pausa(1.6); c.corta((t) => [...q(-4.05 - t * 0.012, 1.6, 0.25), ...q(-5.2, 1.36, -2.4)]);
      await c.habla('clara', `
        ^nBuenas noches. Está cerrado.
        - La puerta estaba abierta.
        El hotel está abierto. La temporada está cerrada. ^aSon dos cosas distintas y sólo una se nota en la factura.
        ^p¿Cuántas noches?
        ? Las que hagan falta | f
        ? Una. A lo mejor dos | u
        ? Quisiera la 307 | 7
        =f
        Eso no es un número. ^aPero lo apunto, porque es más honrado que un número.
        =u
        La gente que dice «una, a lo mejor dos» se queda un mes. Lo tengo comprobado. Lo apunto todo.
        =7
        ^sLa 307 no.
        - ¿Está ocupada?
        ^pEstá cerrada. Desde antes de que hubiera que explicar por qué.
        ==
        ^nFirme aquí. Con letra clara, que luego vienen a preguntar.
        ~ Firmé. Leo Marsh. Giró el libro para leerlo y el lápiz se le cayó de la oreja.
        ^s…Marsh.
        - Marsh.
        ^nAquí hubo una Marsh.
        - Era mi madre.
        ~ No dijo que lo sentía. Recogió el lápiz del suelo y comprobó la punta. Me pareció una manera muy decente de sentirlo.
        ^nLe doy la 306. La cama es buena, la ventana cierra y la pared del fondo es más fina de lo que debería.
        - ¿Y qué hay al otro lado?
        ^pLa 307. ^nQue está cerrada desde 1974. No hay llave.
        * dicho clara1
        Seis dólares. ^aY si sabe usted sujetar algo más que una linterna, hablamos.
        - Escribo manuales de electrodomésticos.
        ^r¿Los escribe? Entonces es culpa suya.
      `); g.dinero(-6); g.give('llave306');
    });
  },

  // ---------- Nell: de espaldas, y con un plato que nadie ha pedido ----------
  async nell(c, g) {
    const P = g.player, S = g.S, { q, en, leo, va } = I(c, 'hotel'), rec = { ...g.int.punto('hotel', 'recepcion'), esp: 'hotel' };
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ nell: en(7.05, -3.02, PI), clara: rec }); leo(0.7, 0.9, PI); andando(g); c.corta((t) => [...q(3.3, 1.35, 1.2 - t * 0.02), ...q(0.7, 0.85, -0.9)]); await c.pausa(0.3); await va(0.85, -0.42, 1.2); sfx('step', 'wood'); await c.pausa(0.7); for (let i = 0; i < 3; i++) { sfx('cazo'); await c.pausa(0.32); }
      await c.voz(['El primer escalón crujió. En la otra punta del vestíbulo, un cucharón golpeó tres veces el borde de una olla. Como un juez.']);
      P.yaw = 2.1; A.nell.pose = { arms: [null, 0, 0, 0, -1.25, 0.95, -0.12, 0, 0, 1.5] }; oculta(g, 'nell', 'Una espalda'); c.corta((t) => [...q(4.7 + t * 0.015, 1.5, -0.6), ...q(7, 1.12, -3.1)]); await c.pausa(0.5);
      await c.habla('nell', `
        ^n¿Y ése adónde va?
        ~ No se había vuelto. Una espalda pequeña, un lazo de delantal y un brazo señalando una silla.
        - A dormir. Buenas noches.
        ^nSiéntate.
        ~ Me acordé de la carta. *«Tres. Di que no a la sopa; te la pondrán igual.»* Me pareció un buen momento para empezar a hacerle caso a mi madre.
        ? No, gracias. No tengo hambre | a
        ? De verdad que no hace falta | b
        =a
        ^aYa.
        =b
        ^aClaro que no. ^nTampoco hacen falta las sillas, y mira.
        ==
      `); descubre(g, 'nell');
      sfx('clac'); leo(4.8, -0.8, PI / 2); g.pposa = () => ({ sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0.2, 0] }); c.corta((t) => [...q(5.3, 1.42, 1.75 - t * 0.02), ...q(5.4, 0.88, -0.95)]); c.plato(1, ...q(5.3, 0.79, -0.8)); c.bol.visible = false; c.cub.visible = true; Object.assign(A.nell, en(6.75, -2.7, -0.7), { pose: { carry: 1 } }); await c.pausa(0.7);
      await c.voz(['No recuerdo haberme sentado.']);
      c.cada = () => { const n = g.vec.list.nell.p, a = A.nell.yaw; c.bol.visible = true; c.bol.position.set(A.nell.x + Math.sin(a) * 0.4, 80 + 0.98 * (n.s || 1), A.nell.z + Math.cos(a) * 0.4); }; g.pposa = () => ({ sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0.7, 0] }); const z = q(5.62, 0, -1.62); await c.va('nell', z[0], z[2], 0.95); A.nell.gira = -0.35; A.nell.pose = { carry: 1, bow: 0.55 }; await c.pausa(0.5); c.cada = null; c.bol.position.set(...q(5.3, 0.79, -0.8)); sfx('plato'); A.nell.pose = null; c.humo = q(5.3, 0.88, -0.8); await c.pausa(0.7);
      c.corta((t) => [...q(4.35 + t * 0.01, 1.42, 0.35), ...q(5.35, 1.12, -1.35)]); await c.habla('nell', `
        ~ Dejó el plato. No se fue. Me miraba las orejas. Mucho rato, para ser unas orejas.
        ^sVirgen santa.
        - ¿Pasa algo?
        ^nQue se te enfría. ^pTienes las orejas de Ada.
        ~ Nadie me había dicho nunca que tuviera las orejas de nadie. Me las toqué. Estaban frías y seguían donde siempre.
        - ¿La conocía?
        ^nCome.
      `); g.presenta('nell');
      g.pposa = () => cuchara(c.tc = (c.tc || 0) + 0.0001 + g.dtf); c.tc = 0; c.cub.visible = false; c.enmano(1); c.corta((t) => [...q(6.35 - t * 0.02, 1.34, 0.75), ...q(5.12, 1.06, -1.0)]); const s0 = P.st = Math.min(P.st, g.maxSt() - 34); for (let i = 0; i < 2; i++) { await c.pausa(1); sfx('sorbo'); await c.pausa(1.5); P.st = s0 + 12 * (i + 1); }
      await c.voz(['Estaba buena. Me molestó un poco. Uno no viene a una isla así a que la sopa esté buena.']); P.st = Math.min(g.maxSt(), s0 + 36);
      Object.assign(A.nell, en(6.4, -0.8, -PI / 2), { sit: 1, gira: null, pose: { arms: [-0.72, -0.1, -1.0, 0, -0.72, -0.1, -1.0, 0, 0.5, 0.5] } }); c.corta((t) => [...q(5.6 + t * 0.01, 1.5, 1.7), ...q(5.6, 0.92, -0.85)]); void g.ui.rotulo('nell'); await c.pausa(0.8);
      await c.habla('nell', `
        ^tCompartimos cocina dieciocho años. ^nUna no conoce a nadie en una cocina. Una sabe cómo corta la cebolla, que es más.
        ~ Se había sentado enfrente a vigilar que el plato bajara. Cada vez que yo levantaba la cuchara, ella asentía un poco, como quien cuenta billetes.
        ^nLos días en esta isla se gastan, hijo. Se gastan de verdad: subes una cuesta y se te ha ido medio martes. ^aO comes, o te sientas un rato, o te metes en la cama. No hay más remedios. He mirado.
        - Está muy buena.
        ^nYa lo sé.
        ~ Me quitó el plato antes de que terminara de buscar dónde dejarlo. Debajo había un papel doblado en cuatro, con aceite en una esquina: *«306. CALIENTE.»*
        ^nAhí tendrás uno cada mañana. ^aSi no bajas, subo yo. Y yo con las escaleras tengo mal carácter.
      `); await g.ui.fade(true, '', 0.6); g.avanza(0.6);
    }); leo(0.9, 0.35, PI); g.camara.corta(); await g.ui.fade(false, '', 0.6); g.ui.toast('La barra de abajo es lo que me queda de día. Comer, sentarse y dormir la devuelven');
  },

  // ---------- Vera: antes de conocerla ya he leído lo que piensa de mí ----------
  async vera(c, g) {
    const { q, en, leo, va } = I(c, 'poli'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ vera: en(2.12, -0.6, -0.95, { no: 1, pose: { bow: -0.06, arms: [null, 0, 0, 0, -0.35, -0.3, -1.15, 0.5, 0, 0.9] } }) }); leo(0.2, 2.2, PI); andando(g); c.corta((t) => [...q(3.6 - t * 0.03, 2.0, 3.0), ...q(-1.8, 0.85, -1.3)]); await va(-0.62, -0.42, 1.5); P.yaw = -2.4;
      await c.voz(['No había nadie. Tres sillas, una lámpara verde, un café que todavía humeaba.', 'En la mesa había una hoja metida en la máquina. No soy de leer lo ajeno. Pero en la primera línea ponía mis zapatos.']);
      g.pposa = () => ({ bow: 0.34, look: [0, 0.4], arms: [-0.5, -0.05, -0.5, 0, null, 0, 0, 0, 0.3, 0] }); c.corta((t) => [...q(-0.95, 1.85 - t * 0.02, -0.3), ...q(-1.6, 0.8, -1.2)]); await c.pausa(0.6);
      await g.ui.lee(['LLEGADAS. Lunes, 6 de octubre. 17:10.<br>Varón, treinta y pocos. Zapatos de ciudad. Suela nueva: no piensa andar mucho. Se equivoca.<br>Una maleta. Una máquina de escribir que no va a usar.', 'Se quedó en cubierta mirando el horizonte como si le debiera dinero.<br>Apellido: ¿Marsh?', 'La interrogación estaba borrada y vuelta a escribir. Dos veces.'], { papel: 1 });
      sfx('cerrojo'); A.vera.no = 0; P.yaw = 1.55; g.pposa = () => ({ look: [0.1, 0] }); c.corta((t) => [...q(0.05 + t * 0.012, 1.55, 0.95), ...q(2.25, 1.32, -0.75)]); await c.pausa(0.9);
      await c.habla('vera', `
        ^nLa página siguiente es mejor.
        ~ Estaba apoyada en los barrotes de la celda, por la parte de fuera. No la había oído entrar. Creo que de eso se trataba.
        - Estaba abierto.
        ^aYa. Lo dejo abierto para ver quién lee.
        ~ Era la mujer del muelle. Tenía la misma cerilla en la boca, sin encender. No la mordía. La llevaba.
        - Me han dicho que no le ofrezca fuego.
        ^nLe han dicho bien. Lo dejé hace dos años. ^aLa cerilla es para tener algo que no hacer.
      `); const a = q(0.35, 0, -1.7), b = q(-1.6, 0, -1.98); P.yaw = -2.6; A.vera.pose = null; c.corta((t) => [...q(-2.95 + t * 0.012, 1.72, 0.95), ...q(-1.05, 1.08, -1.6)]); await c.va('vera', a[0], a[2], 1.35); await c.va('vera', b[0], b[2], 1.35); Object.assign(A.vera, { ...en(-1.6, -1.95, 0), sit: 1, gira: 0.35 }); sfx('apunte'); void g.ui.rotulo('vera'); await c.pausa(0.8);
      await c.habla('vera', `
        ~ Cogió un lápiz y le quitó la interrogación a mi apellido.
        ^pMarsh. ^nEntonces no viene usted por el aire puro.
        - Vengo por mi madre. Buscaba a la policía.
        ^nHay tres sillas y una mujer. Haga la cuenta.
        ~ En la placa de la mesa ponía *V. QUINT*.
        - ¿La uve?
        ^aDe Vera. Y de vámonos, según el día.
      `); g.presenta('vera'); leo(-1.6, -0.25, PI); g.pposa = () => ({ sit: 1, arms: [-0.7, 0.05, -1.0, 0, -0.7, 0.05, -1.0, 0, 0.5, 0.5], look: [0, 0.3] }); c.corta((t) => [...q(0.65 - t * 0.012, 1.5, -0.35), ...q(-1.7, 1.02, -1.15)]); sfx('cajon'); await c.pausa(0.5);
      await c.habla('vera', `
        ^nEste armario tiene cuarenta y seis expedientes. Cuarenta y cinco son de barcas robadas, y siempre es la misma barca. ^tEl otro lo heredé. ^nLéalo aquí. No me lo doble.
        ~ Era delgado. Una vida entera, o el final de dos, y no llegaba al grosor de un manual de tostadora.
        * pista expediente
        - Aquí pone que mi madre mató a una mujer.
        Ahí pone que alguien escribió que su madre mató a una mujer. ^nYo entonces ni siquiera era policía. ^pNo me gustan los casos que cierran tan bien. Las puertas de verdad rozan.
        ~ Abajo, a la derecha, había una firma. Parecía el dibujo de una valla.
        - ¿Y esto?
        ^nLa doctora. No es mala letra. Es otro alfabeto.
        - Entonces ayúdeme.
        ^nNo. ^pNo puedo reabrirlo por un apellido. Tráigame algo que roce.
        ? Lo haré | s
        ? ¿Y si lo que encuentro no le gusta a nadie? | n
        =s
        ^aCasi lo ha dicho convencido.
        =n
        ^aEntonces es que lo ha encontrado.
        * rel vera 1
        ==
        Y Marsh. ^nEn esta isla son cuarenta y tantos y todos lo saludarán. No confunda eso con otra cosa.
        ~ Al salir oí la máquina. Tecleó una línea, muy corta, y sacó la hoja de un tirón.
      `); g.sfx('tecla');
    }); leo(-0.2, 0.6, 0);
  },

  // ---------- Victor: no sabe quién es él, pero sabe quién era yo ----------
  async lasalle(c, g) {
    const { q, en, leo } = I(c, 'hotel'), P = g.player, S = g.S;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ lasalle: en(-0.35, 1.5, -2.8), clara: en(-3.3, -2.38, 0.6) }), x = q(-1.12, 0, -1.6), bas = () => { sfx('baston'); }; leo(-1.42, -3.02, PI); g.pposa = () => ({ crouch: 0.75, bow: 0.3, look: [0, 0.2], arms: [-1.1 - 0.12 * Math.sin(g.time * 5), 0, -0.6, 0, -0.95, 0, -0.75, 0, 1, 1] }); c.corta((t) => [...q(-1.75 + t * 0.01, 1.62, -0.35), ...q(-1.38, 0.92, -3.3)]); sfx('clac'); await c.pausa(1); sfx('clac'); await c.pausa(0.6);
      let u = 0, k = 0; c.cada = (dt) => { u += dt; if (u > [0.34, 0.34, 0.6][k % 3]) { u = 0; k % 3 < 2 ? bas() : sfx('step', 'wood'); k++; } }; const ya = c.va('lasalle', x[0], x[2], 0.72); await c.voz(['Tenía medio cuerpo dentro del reloj cuando oí el bastón. Dos golpes, un paso. Dos golpes, un paso.']); await ya; c.cada = null; A.lasalle.gira = PI; await c.voz(['Luego, nada. La nada estaba justo detrás de mí.']);
      g.apodo = { ...g.apodo, lasalle: 'Alguien, a mi espalda' }; await c.habla('lasalle', `
        ^p¿Y el cubo?
        ~ No me volví del todo. Tenía un muelle en la mano.
        - ¿Qué cubo?
        ^nEl rojo. ^tSe lo llevó la marea. Lloró usted una tarde entera, y yo mandé al botones en una barca. ^s¿No apareció?
      `); g.pposa = () => ({ look: [0, 0] }); P.yaw = 0.2; A.lasalle.gira = 2.75; g.musica = 'tristeza'; c.corta((t) => [...q(-0.02 - t * 0.008, 1.5, -2.02), ...q(-1.2, 1.38, -1.58)]); await c.pausa(1); await c.voz(['Un chaleco, un bastón, unos ojos muy amables que no terminaban de llegar.', 'Yo tenía siete años aquel verano. No se lo había contado a nadie en la isla. No se lo había contado a nadie, en realidad.']);
      delete g.apodo.lasalle; await c.habla('lasalle', `
        - …No. No apareció.
        ^eHabrá que descontárselo al botones.
        - ¿Quién es usted?
        ^s¿Yo? ^nYo estoy esperando al señor Lasalle. Un hombre ocupadísimo. ^pLlevo aquí desde la guerra y no hay manera de que baje.
      `); Object.assign(A.clara, en(-2.62, -2.36, 1.0)); A.clara.gira = 1.05; A.lasalle.gira = 2.5; c.corta((t) => [...q(-2.25 + t * 0.012, 1.66, 0.55), ...q(-1.75, 1.2, -2.3)]); sfx('step', 'wood'); await c.pausa(0.8); g.talking = null;
      await c.habla('lasalle', `
        @clara ^tPapá.
        ~ Clara se había quedado quieta, con la libreta contra el pecho.
        @clara ^nEl señor Lasalle es él. ^vHay días que no coinciden.
        ^s…Ah. ^lPues entonces ya se lo puedo decir. Ada no quiere que toquen el reloj. Dice que la llave le quita el hambre.
        - ¿Ada Marsh?
        ^r¿Hay otra?
      `); g.presenta('lasalle'); void g.ui.rotulo('lasalle'); await c.pausa(2.2); A.lasalle.no = 1; A.clara.gira = 0.4; for (let i = 0; i < 6; i++) setTimeout(() => (i % 3 < 2 ? sfx('baston') : sfx('step', 'wood')), g.auto ? 0 : 300 + i * 420); leo(-1.42, -3.02, PI); g.pposa = () => ({ crouch: 0.75, bow: 0.3, arms: [-1.1 - 0.12 * Math.sin(g.time * 5), 0, -0.6, 0, -0.95, 0, -0.75, 0, 1, 1] }); c.corta((t) => [...q(-0.5 - t * 0.015, 1.3, -1.7), ...q(-1.4, 0.85, -3.5)]); for (let i = 0; i < 3; i++) { sfx('clac'); await c.pausa(0.8); } g.gasta(10, 'manos'); g.sube('manos', 8);
      await g.di('~', `
        ~ No estaba roto. Estaba atascado. En la caja del péndulo, envuelto en un trapo de cocina, había un llavero de latón.
        ~ 307.
        * give llave307
        ~ «La llave le quita el hambre al reloj.» Lo había dicho en voz alta. Llevaba doce años diciéndolo en voz alta, y a nadie se le había ocurrido escucharlo.
        ~ Quité el trapo, empujé el péndulo con un dedo y el reloj dio la hora como quien retoma una frase.
      `); g.ui.cierra(); S.flags.reloj = 1; sfx('bell'); await c.pausa(1.6);
    }); leo(-0.7, -2.2, 0.3);
  },

  // ---------- Benny: un altavoz, un mostrador y mi cara clavada con una chincheta ----------
  async benny(c, g) {
    const { q, en, leo, va } = I(c, 'benny'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ benny: en(-1.05, -1.9, 0, { y: 78.6, no: 1 }) }); leo(0.6, 2.4, PI + 0.5); andando(g); c.corta((t) => [...q(2.6 - t * 0.03, 1.95, 3.1), ...q(-1.5, 0.95, -1.3)]); await va(-1.1, 0.12, 1.5); P.yaw = PI; await c.voz(['No había nadie. Una radio encendida entre dos emisoras, un ventilador, cuatro clases de cinta aislante.']); sfx('acople'); oculta(g, 'benny', 'El altavoz'); await c.pausa(0.7);
      await c.habla('benny', `
        ^pNo mires arriba.
        ~ Miré arriba. Había un altavoz, un espejo redondo y una mancha de humedad con forma de Portugal.
        ^e¡He dicho que no mires arriba! ^nActúa con normalidad. Coge un bote de melocotón.
        - Sólo quería…
        ^p¡El bote!
        ? Coger el bote de melocotón | m
        ? Coger el de guisantes | g
        =m
        ~ Cogí el bote. Me sentí normal. Es una sensación más rara de lo que parece.
        =g
        ^s…Guisantes. ^pEso no lo había previsto nadie. ^aBien. Muy bien.
        * rel benny 1
        ==
        ^p¿Te ha seguido alguien?
        - No.
        ^n¿Y cómo lo sabes, si no has mirado?
        ~ Tardé en contestar. Era una buena pregunta. De hecho, volví la cabeza.
        ^aÉse eres tú. ^nSubo.
      `); descubre(g, 'benny'); c.corta((t) => [...q(-2.2, 1.5, 0.3), ...q(-1.15, 1.32, -1.9)]); await c.pausa(0.35); A.benny.no = 0; let t0 = 0; c.cada = (dt) => { t0 += dt; const u = clamp(t0 / 0.32); A.benny.y = 78.6 + 1.4 * (1 - (1 - u) ** 3) + Math.sin(u * PI) * 0.1; if (u >= 1) { A.benny.y = 80; c.cada = null; } }; sfx('jump'); g.pposa = () => ({ inc: -0.25 }); await c.pausa(0.9); g.pposa = () => ({}); if (g.auto) A.benny.y = 80;
      await c.habla('benny', `
        ~ Salió de debajo del mostrador como sale una tostada. Llevaba gafas de sol. Estábamos dentro.
        ^nPrecio del bote, sesenta centavos. Precio de la conversación, según.
        ~ En la camisa llevaba pegada una etiqueta naranja de las de marcar latas. *BENNY. $0,75.*
        - ¿Setenta y cinco centavos?
        ^aEstoy de oferta. ^pVen. Te voy a enseñar una cosa que no has visto.
      `); void g.ui.rotulo('benny'); g.presenta('benny'); await g.ui.fade(true, '', 0.3); Object.assign(A.benny, en(3.15, -2.45, -2.5), { gira: -2.3 }); leo(1.25, -2.2, PI - 0.25); c.corta(viaje(q(2.1, 1.7, 0.7), q(1.85, 1.75, -1.0), q(2, 1.6, -3.3), q(1.8, 1.78, -3.3), 5)); await g.ui.fade(false, '', 0.3); await c.pausa(0.5);
      await c.habla('benny', `
        ~ Era un tablón con hilos rojos. Había recortes, mapas, un pez con gafas. En el centro, con una chincheta nueva, estaba yo.
        ~ Yo, bajando del ferry con cara de haber perdido algo. Me acordé del fogonazo detrás del escaparate.
        * rotulo foto
        - Ése soy yo.
        ^pTodavía no lo sabemos. ^nDe momento te tengo entre «Faro» y «Rusia». No es personal. Es por sitio.
        ~ De mi foto salía un hilo. Lo seguí con el dedo. Llegaba a otra, muy vieja: una mujer de espaldas con un cubo de fregar. Debajo, a lápiz: *A. MARSH, ¿DÓNDE?*
        ^s…Tú. ^p¿Cómo has dicho que te llamabas?
        - No lo he dicho.
        ^lNo hace falta. Os vais igual de los sitios. Con un hombro primero.
      `);
    }); leo(1.3, -1.3, 0);
  },

  // ---------- Rox: una canción a la que le falta la última nota, y un trapo ----------
  async rox(c, g) {
    const { q, en, leo, va } = I(c, 'bar'), P = g.player, S = g.S, N = [[57, 0.9], [60, 0.45], [64, 1.2], [62, 0.5], [60, 0.5], [59, 0.5], [60, 1.3], [64, 0.9], [67, 0.45], [65, 1.1], [64, 0.5], [62, 0.5], [59, 1.8]];
    await c.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.25); const lleno = S.hour >= 17.4 || S.hour < 5, V = g.vec.list, pian = lleno && V.dorian.k === 'bar:piano', fuera = Object.keys(V).filter((k) => /tab[45]|res/.test(V[k].k || '')), A = c.pone({ rox: en(3.6, -1.75, 0.1, { y: 80.26 }), ...(pian ? { dorian: { ...g.int.punto('bar', 'piano'), esp: 'bar', sin: 1, pose: { arms: [-0.4, -0.05, -0.75, 0, -0.4, -0.05, -0.75, 0, 0.4, 0.4], look: [0.5, 0] } } } : {}) }); if (lleno) { g.actores.resto = 1; for (const k of fuera) g.actores[k] = () => null; } A.rox.y = 80.26; leo(0.1, 2.75, PI - 0.6); andando(g);
      let i = 0, t0 = 0.3; c.cada = (dt) => { t0 -= dt; if (t0 <= 0 && i < N.length) { audio.voz('vibra', N[i][0], N[i][1], 0.2); t0 = N[i][1] * 0.82; i++; } }; A.rox.pose = null; let ft = 0; const canta = () => { ft += g.dtf; return { talk: i < N.length, look: [0.15 * Math.sin(ft * 0.7), -0.08], arms: [-0.55, 0.12, -1.75, 0.1, -0.1 - 0.1 * Math.sin(ft * 1.1), 0.14 + 0.1 * Math.sin(ft), -0.35, 0, 0.9, 0.15] }; }; Object.defineProperty(A.rox, 'pose', { get: () => canta(), configurable: true });
      await g.ui.lee([lleno ? `La oí antes de verla. Una voz sola. ${pian ? 'El del piano había levantado las manos, y el' : 'El'} bar entero había dejado los vasos en la mesa para no hacer ruido.` : 'La oí antes de verla. Bajaba una canción sin ayuda de nadie: ni piano, ni luces, ni público.']); c.corta((t) => [...q(5.3 - t * 0.05, 1.75, 1.0 - t * 0.02), ...q(3.6, 1.55, -1.75)]); await g.ui.fade(false, '', 1.2); await c.pausa(2.6);
      c.corta((t) => [...q(-1.9 + t * 0.03, 1.9, 3.4), ...q(3.0, 1.15, -1.3)]); await va(0.4, 0.6, 1.0); P.yaw = 2.2; if (!g.auto) for (let k = 0; i < N.length && k < 40; k++) await c.pausa(0.25); await c.pausa(0.9);
      await c.voz(['Se paró una nota antes del final. La nota se quedó en el aire, esperando, como un taxi.']); Object.defineProperty(A.rox, 'pose', { value: { arms: [null, 0, 0, 0, -0.1, 0.5, -1.35, 0.4, 0, 0.8] }, writable: true, configurable: true }); A.rox.gira = -0.95;
      await c.habla('rox', `
        - Falta una.
        ^nFalta siempre. ^aEs lo único que no le fío a nadie.
        ~ Me miró desde el escenario, que tenía un palmo de alto. Ella lo hacía parecer más.
        ${lleno ? '^pEstá lleno, cielo.' : '^pEstá cerrado, cielo.'} ^n¿Tienes manos?
        - Dos.
        ^aCógelo al vuelo.
      `); sfx('cast'); await c.pausa(0.35); sfx('hoja');
      // corte: él detrás de la barra, ella en el taburete del cliente
      leo(-2.3, -2.42, 0); g.pposa = () => { const s = Math.sin(g.time * 7); return { look: [0, 0.22], arms: [-0.72 + 0.05 * s, 0.22, -1.35 - 0.08 * s, 0.35, -0.72, 0.1, -1.35, -0.2, 1.1, 1.2] }; }; Object.assign(A.rox, { ...en(-2.3, -0.7, PI), y: 80, sit: 1, gira: null }); A.rox.pose = { arms: [-0.9, 0.16, -1.5, 0.3, -0.72, -0.2, -0.9, 0.2, 0.4, 0.4] }; c.vaso(1); c.corta((t) => [...q(-0.25 - t * 0.02, 1.62, -0.3), ...q(-2.55, 1.2, -1.65)]); await c.pausa(0.9);
      await c.voz(['Era un trapo. Cuarenta segundos en el Medianoche y ya trabajaba en él. Ella se había sentado en el lado de los clientes.']); void g.ui.rotulo('rox');
      await c.habla('rox', `
        ^nPor dentro también. ^aHay hombres que secan el borde y hombres que secan el vaso.
        - Escribo manuales.
        ^rEntonces sécalo por orden.
        ~ Encima de las botellas había un cartel: *ROX DOYLE, LOS VIERNES*. Un vestido, un foco y una mujer que no debía dinero a nadie.
        - Ésa es usted.
        ^pÉsa no ha pasado una mala noche en su vida. ^nYo soy la otra. Rox. Y de tú, que el usted me cobra años.
        - Leo.
        ~ Me miró como se mira una etiqueta para ver la cosecha.
        ^pTreinta y tres. Mala añada. ^rLuego mejora.
      `); g.presenta('rox'); c.vaso(0);
    }); leo(-3.4, 0.35, PI);
  },

  // ---------- Iris: no da la mano, toma el pulso ----------
  async iris(c, g) {
    const { q, en, leo, va } = I(c, 'clinica'), P = g.player;
    await c.rueda(async () => {
      g.musica = 'nada'; const TAB = { look: [0, 0.42], arms: [-0.8, 0.02, -0.85, 0.1, -0.62, -0.05, -1.05, 0.1, 0.6, 0.6] }, A = c.pone({ iris: en(-2.8, -2.6, 0, { sit: 1, pose: TAB }) }); leo(0.5, 2.1, PI + 0.5); andando(g); let tc = 0; c.cada = (dt) => { if ((tc += dt) > 1) { tc = 0; sfx('segundo'); } };
      c.corta((t) => [...q(1.5 - t * 0.03, 1.8, 2.2), ...q(-2.6, 0.95, -2.0)]); await c.pausa(0.4); await va(-1.55, -0.45, 1.4); P.yaw = -2.4; await c.voz(['Una mujer con guantes granates jugaba al ajedrez contra nadie. Movió un peón. Giró el tablero. Se miró a sí misma con desconfianza.']); A.iris.pose = { look: [0, 0.42], arms: [-1.3, 0.12, -0.15, 0, -0.62, -0.05, -1.05, 0.1, 0.1, 0.6] }; await c.pausa(0.7);
      await c.voz(['No levantó la vista. Me señaló la silla. Luego alargó el guante hacia mí y lo dejó allí, en el aire, con la palma hacia arriba.', 'Tardé en entender que no quería darme la mano. Quería mi muñeca.']);
      leo(-2.8, -0.95, PI); g.pposa = () => ({ sit: 1, bow: 0.4, arms: [-0.5, 0, -0.9, 0, -1.42, 0.1, -0.03, 0, 0.3, 0.1], look: [0, -0.25] }); c.corta((t) => [...q(-0.35 - t * 0.012, 1.42, -1.62), ...q(-2.8, 0.98, -1.8)]); A.iris.pose = { bow: 0.34, look: [0.5, -0.3], arms: [-1.72, 0.1, -0.05, 0, -0.9, -0.05, -0.75, 0.1, 0.5, 0.6] }; await c.pausa(1.6);
      await c.habla('iris', `
        ^nNo hable.
        ~ Miraba el segundero de la pared. Tenía los dedos helados. Se notaba a través de la piel del guante.
        ^pSetenta y dos. ^nDiga su nombre.
        - Leo Marsh.
        ^pSetenta y cuatro. ^nVerdad. Diga a qué ha venido.
        ? A descansar | a
        ? A que me vea un médico | b
        ? A preguntar por mi madre | c
        =a
        ^aNoventa y uno. ^nMiente usted con el corazón. Es un sitio muy poco práctico para mentir.
        =b
        ^aOchenta y ocho. ^nY además no le duele nada. Lástima. Lo hacía usted bien con la cara.
        =c
        ^s…Setenta y dos. ^pQué raro. A la gente la verdad la altera.
        * rel iris 1
        ==
        - ¿Saluda siempre así?
        ^nLa mano la da cualquiera. El pulso hay que pedirlo.
      `); c.corta((t) => [...q(-1.95 - t * 0.01, 1.5, -0.85), ...q(-2.8, 1.18, -2.75)]); A.iris.pose = { bow: 0.3, look: [0, -0.26], arms: [-1.68, 0.1, -0.05, 0, -0.9, -0.05, -0.75, 0.1, 0.5, 0.6] }; await c.pausa(0.6);
      await c.habla('iris', `
        ~ Detrás de ella había un título enmarcado. Un sello, una cinta y cuatro líneas de letras que parecían vallas. Yo había visto esa valla hacía poco, al pie de un expediente.
        - No sé leerlo.
        ^nNadie. ^pPor eso lo tengo colgado.
        - Es la misma firma. Usted es la doctora Volkov. Usted puso la hora.
        ~ No contestó. Movió un alfil con la mano libre, sin mirar.
        ~ Pero yo seguía teniendo la muñeca entre sus dedos, y los dedos también tienen pulso. No llevo reloj. Aun así, conté más de cien.
        ^s…
        ~ Me soltó. Se estiró el guante, dedo por dedo, hasta que no le quedó ni una arruga.
        ^nIris Volkov. ^pMueven las negras. ¿Quería algo más?
      `); g.presenta('iris'); c.cada = null; void g.ui.rotulo('iris'); A.iris.pose = TAB; await c.pausa(3);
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
        No.
      `); sfx('gull'); await c.pausa(1.6); await salto(0.35, () => c.corta(() => [34, 3.2, 193.5, 20.4, 3.9, 184.6])); await c.pausa(1); await c.habla('gus', `
        - Me han dicho que usted…
        No.
      `); await c.pausa(1.4); sfx('gull'); await c.pausa(0.8); await salto(0.35, () => { W(21.35, 184.55, 0.02); g.pposa = () => ({ sit: 1, look: [0, 0.02], arms: [-0.35, -0.08, -0.9, 0, -0.35, -0.08, -0.9, 0, 0.6, 0.6] }); c.corta((t) => [24.6 - t * 0.02, 3.55, 189.6, 20.2, 3.15, 185]); }); await c.pausa(0.9);
      await c.voz(['Me senté. Pasó una gaviota. Pasó otra, o la misma. Estuvimos un rato así, él sin ser Gus Harrow y yo sin preguntar.']); await c.pausa(0.8); await c.habla('gus', `
        ^p…Ese bolardo tiene dueña.
        - ¿Quién?
        ~ Miró debajo de mí, como si yo tapara algo.
        - Soy el hijo de Ada Marsh.
        ~ El sedal se quedó quieto. Creo que hasta el agua se quedó quieta, por educación.
      `); c.corta((t) => [20.6, 3.75, 188.1 - t * 0.02, 19.25, 3.75, 186]); A.gus.pose = { fish: 1, look: [0.75, 0.05] }; await c.pausa(1.4); await c.habla('gus', `
        ^t…Ya.
        ^n¿Sabes pescar?
        - No.
        Entonces no sabes callarte. ^eY yo no hablo con gente que no sabe callarse. Toma.
        * tool cana
        No es buena. Tú tampoco. Vais a llevaros bien. ^nTe pones donde esté hondo, la tiras y esperas. Cuando el corcho se hunda, tiras. Si tira él, aflojas. No es difícil. Es largo.
        Tráeme uno. Me da igual cuál. Y luego ya veremos si hablo.
        - ¿Y a quién le digo que me la ha dejado?
        ~ Se lo pensó. Pasó la gaviota.
        ^e…Harrow.
      `); delete g.apodo.gus; g.presenta('gus'); void g.ui.rotulo('gus'); c.corta(viaje([23, 3.6, 189], [30, 4.4, 196], [20.2, 3.2, 185], [20.4, 3.6, 184.6], 6)); await c.pausa(2.6);
    }); W(19.7, 180.6, PI);
  },

  // ---------- Dorian: toca mis pasos ----------
  async dorian(c, g) {
    const { q, en, leo, va } = I(c, 'bar'), P = g.player, E = [53, 56, 60, 58, 61, 60, 56, 58, 65, 63, 60, 61];
    await c.rueda(async () => {
      g.musica = 'nada'; let toca = 0; const pi = g.int.punto('bar', 'piano'), A = c.pone({ dorian: { ...pi, esp: 'bar', sin: 1, get pose() { const s = Math.max(0, toca); return { arms: [-0.75, -0.06, -0.72 - 0.14 * s, 0, -0.75, -0.06, -0.72 - 0.1 * s, 0, 0.3, 0.3], look: [0, 0.12] }; } } }); g.actores.resto = 1; leo(-0.35, 2.8, PI); andando(g);
      let d = 0, n = 0, a = P.pos.clone(); c.cada = (dt) => { toca = Math.max(0, toca - dt * 4); d += Math.hypot(P.pos.x - a.x, P.pos.z - a.z); a.copy(P.pos); if (d > 0.62) { d = 0; audio.voz('piano', E[n++ % E.length], 0.9, 0.2); toca = 1; } };
      c.corta((t) => [...q(1.4 + t * 0.03, 2.05, 3.7), ...q(3.0, 0.95, -1.2)]); await c.pausa(0.7); await va(-0.2, 0.75, 1.15); await va(1.5, 0.35, 1.15); await c.voz(['El hombre del abrigo de camello tocaba algo lento, de espaldas a la sala. Tardé medio bar en darme cuenta de qué era.', 'Eran mis pasos.']);
      c.corta((t) => [...q(3.15, 0.34, 1.35), ...q(1.55, 0.16, 0.2)]); await c.pausa(1.0); await c.voz(['Me paré. El piano se paró.']); await va(2.15, 0.3, 1.1); if (d > 0.2) { audio.voz('piano', 60, 1.2, 0.2); toca = 1; d = 0; } await c.pausa(0.9); await c.voz(['Di un paso. Una nota.', 'Alguien en la barra se rió dentro del vaso.']); void va(3.5, -0.35, 1.7); await c.pausa(0.95); c.cada = null;
      leo(3.75, -0.2, 2.35); c.corta((t) => [...q(3.95 + t * 0.012, 1.72, -1.75), ...q(5.5, 1.36, -1.72)]); g.pposa = () => ({}); await c.pausa(0.8); await c.habla('dorian', `
        ^aCamina usted en fa menor, señor Marsh. Es un tono de gente que trae preguntas.
        - Sabe mi nombre.
        ^nSé el de todos. Es una isla pequeña y yo tengo mucho tiempo: estoy descansando. ^aEs agotador.
        ~ Sin dejar de mirar las teclas sacó una tarjeta con dos dedos y la puso encima del piano, donde otros dejan la copa. Buen papel. Las esquinas, enteras.
        - No hace falta. Ya tengo una.
        ~ Puse la mía al lado. Eran la misma. La mía olía a la casa de mi madre.
        ^s…Ah.
        ~ Una mano se le quedó en el aire, encima de un si bemol que no llegó.
        ^nDorian Wells. ^pPero eso ya lo ha leído. ¿Dónde se me cayó?
        - Debajo de una mesa que no es suya.
      `); g.presenta('dorian'); void g.ui.rotulo('dorian'); sfx('clac'); await c.pausa(1.2);
    }); leo(4.05, -0.35, 2.3);
  },

  // ---------- Odile: desde dentro de un agujero ----------
  async odile(c, g) {
    const P = g.player, X = -10.2, Z = 61.4, y = heightAt(X, Z), H = (x, z) => heightAt(x, z), W = (x, z, yaw) => { P.pos.set(x, g.G.col.ground(x, z, H(x, z) + 1, 1), z); P.yaw = P.p.yaw = yaw; P.speed = 0; };
    await c.rueda(async () => {
      g.musica = 'nada'; g.niebla = 0.32; const A = c.pone({ odile: { x: X, y: y - 1.5, z: Z + 0.1, yaw: 0, no: 1 } }), amb = g.G.amb || g.amb; W(-9.4, 67.2, PI); andando(g); let u = 0; c.cada = (dt) => { if ((u -= dt) < 0) { u = 1.7; sfx('pala'); setTimeout(() => amb?.puff?.(X + 0.9, y + 0.5, Z, 9, '#6b5a42', { v: 1.6 }), g.auto ? 0 : 160); } };
      c.corta((t) => [-2.6 - t * 0.05, y + 3.3, 70.4 - t * 0.08, -10.4, y + 0.7, 61.6]); await c.pausa(1.2); void c.leo(-10.15, 63.1, 1.15); await c.voz(['No había nadie. Una pala trabajando. Tierra que salía del suelo a puñados, y nadie que la tirara.', 'Alguien tarareaba un himno. Se saltaba siempre la misma nota, y cuando llegaba a ella contaba: uno, y seguía.']); c.anda = null; W(-10.15, 63.05, PI); c.cada = null;
      g.pposa = () => ({ bow: 0.62, look: [0, 0.35] }); oculta(g, 'odile', 'El agujero'); c.corta((t) => [X + 0.12, y + 0.16, Z - 0.55, -10.15, y + 1.32 + t * 0.004, 62.95]); await c.pausa(0.8);
      await c.habla('odile', `
        ^aNo te asomes tanto. Me haces sombra y me da por pensar que eres un cliente.
        - Perdón.
        ^nEstás pisando a Harold.
        ~ Miré al suelo. Hierba.
        - Perdón, Harold.
        ^sTe ha salido natural. ^aA casi nadie le sale. Anda, dame la mano.
      `); descubre(g, 'odile'); A.odile.no = 0; A.odile.y = y - 0.92; A.odile.pose = { look: [0, -0.45], arms: [-2.35, 0.1, -0.2, 0, null, 0, 0, 0, 0.1, 0] }; g.pposa = () => ({ bow: 0.9, look: [0, 0.4], arms: [-1.3, 0.1, -0.05, 0, null, 0, 0, 0, 0.2, 0] }); c.corta((t) => [-9.05, y + 2.25, 64.3 - t * 0.02, X, y + 0.3, Z + 0.4]); await c.pausa(1.2);
      await c.voz(['Una cara muy blanca, una mancha de tierra en la mejilla y los labios de un color que no viene en las cajas normales.']); sfx('jump'); let k = 0; const x0 = X, z0 = Z + 0.1; g.pposa = () => ({ inc: -0.2, pull: 0.5, arms: [-0.9, 0, -0.9, 0, null, 0, 0, 0, 1.2, 0] }); await new Promise((r) => { const fin = () => { c.cada = null; Object.assign(A.odile, { x: -11.35, z: 62.35, y: H(-11.35, 62.35), pose: null }); r(); }; if (g.auto) return fin(); c.cada = (dt) => { k += dt / 0.55; const e = suave(k); A.odile.x = lerp(x0, -11.35, e); A.odile.z = lerp(z0, 62.35, e); A.odile.y = lerp(y - 0.92, H(-11.35, 62.35), Math.min(1, e * 1.25)) + Math.sin(e * PI) * 0.18; if (k >= 1) fin(); }; }); sfx('land'); A.odile.gira = 1.05; W(-10.0, 63.15, -2.2); g.pposa = () => ({}); c.corta((t) => [-8.75 + t * 0.01, y + 1.66, 60.35, -10.85, y + 1.12, 62.85]); g.musica = 'dusk'; await c.pausa(1);
      await c.habla('odile', `
        ~ No me soltó la mano. Le dio la vuelta y la miró, como si buscara el precio. Me la había dejado negra hasta la muñeca.
        ^aSale con limón. ^pLo otro, no.
        - ¿Qué otro?
        ^nHaberle dado la mano a la enterradora.
      `); c.corta((t) => [-12.55 - t * 0.012, y + 1.0, 61.75, -12.92, y + 0.6, 63.45]); sfx('pala'); await c.pausa(1.8);
      await c.habla('odile', `
        ~ Señaló con la barbilla una lápida pequeña, muy nueva. *ODILE CRANE. 1961 –*. Después del guion no había nada.
        - ¿Se ha hecho usted la suya?
        ^nSobraba piedra. ^aMe falta un dato, pero no tengo prisa. ¿Y tú, qué pondrías?
        - Leo Marsh.
        ^p¿Marsh de Marsh? ^nHm. Es que hay apellidos que suenan mejor en piedra.
      `); g.presenta('odile'); c.corta((t) => [-13.05 + t * 0.012, y + 1.7, 64.0, -10.7, y + 1.18, 62.55]); await c.habla('odile', `
        - Me han dicho que aquí hay una tumba de más.
        ^s¿Quién lo ha contado?
        - Un hombre de seguros.
        ^r¡Alguien ha contado mis muertos! ^lNadie cuenta nunca mis muertos.
        ^nTengo cuarenta y una tumbas y cuarenta nombres. Llegué en el ochenta y uno y ya estaba así. En el libro no pone nada. En la tierra, sí: la tierra es del setenta y cuatro. ^pLa tierra no sabe mentir. Le falta imaginación.
        - ¿Y las flores?
        ^aLas trae alguien. Cada semana. No lo he visto nunca, y eso que yo aquí veo a gente que ni siquiera está. Están atadas con un nudo muy raro.
        * pista tumba41
        ^nTe cambio una cosa por otra. Necesito una fosa para el jueves.
        - ¿Quién se ha muerto?
        ^pTodavía nadie. Por eso es para el jueves.
      `); g.niebla = undefined;
    }); g.niebla = undefined; W(-10.0, 63.3, -2.2);
  },

  // ---------- Sunny: unas botas, un motor y una explosión pequeña ----------
  async sunny(c, g) {
    const P = g.player, S = g.S, y = g.G.col.ground(62.8, 138.6, 3.4, 1.4), W = (x, z, yaw) => { P.pos.set(x, g.G.col.ground(x, z, y + 1, 1.2), z); P.yaw = P.p.yaw = yaw; P.speed = 0; };
    await c.rueda(async () => {
      g.musica = 'nada'; const amb = g.G.amb || g.amb, A = c.pone({ sunny: { x: 63.85, y: y + 0.13, z: 138.15, yaw: 0, rx: -PI / 2, sin: 1, pose: { arms: [-2.5, 0.1, -0.7, 0, -2.4, 0.1, -0.8, 0, 0.6, 0.6] } } }); W(61.6, 141.6, PI - 0.5); andando(g); c.corta((t) => [65.35 - t * 0.02, y + 0.5, 140.55 - t * 0.02, 63.55, y + 0.42, 137.3]); void c.leo(62.55, 138.7, 1.2); await c.pausa(1); sfx('clac'); await c.pausa(0.5); oculta(g, 'sunny', 'Unas botas');
      await c.habla('sunny', `
        ~ Debajo de una lancha asomaban unas botas y una discusión. La discusión era con el motor.
        ^e…y no me mires así, que la junta te la cambié yo con estas manos. ^nSi te duele, me lo dices. Pero no me sueltes humo, que eso no es hablar.
        ^s¡Ay! ¿Hay alguien? ¡Dame la del doce! ¡La del doce, corre!
        ~ En el suelo había tres llaves.
        ? Darle ésta | 10
        ? Darle la mediana | 12
        ? Darle la más grande | g
        =10
        ^r¡Ésa es la del diez! ¡Se le nota en la cara! ^s¡La otra, la otra!
        =12
        ^s¡Ésa! ^r¡Uy, qué limpias tienes las manos!
        * rel sunny 1
        =g
        ^s¡Con ésa se desmonta la isla! ^r¡La del doce, alma de cántaro!
        ==
        ~ Se la puse en la mano. La mano desapareció. Hubo tres golpes, una palabra que no viene en mis manuales y un silencio.
        ^p…No te va a gustar el ruido.
      `); sfx('motor'); await c.pausa(1.7); sfx('boom', 0.8); for (let i = 0; i < 3; i++) amb?.puff?.(63.9, y + 0.5, 137.6, 14, '#2b2a2c', { v: 1.4 }); g.pposa = () => ({ inc: -0.35, arms: [-1.3, 0.5, -1.4, 0, -1.3, 0.5, -1.4, 0, 0.2, 0.2] }); await c.pausa(0.25);
      descubre(g, 'sunny'); W(64.05, 140.75, PI); g.pposa = () => ({ look: [0, 0.4] }); void c.va('sunny', 63.85, 140.05, 4.2); c.corta((t) => [62.75 + t * 0.012, y + 2.25, 141.7, 63.8, y + 0.3, 138.9]); A.sunny.pose = { arms: [-0.35, 0.5, -0.5, 0, -0.35, 0.5, -0.5, 0, 0.3, 0.3] }; await c.pausa(1.3); if (g.auto) A.sunny.z = 140.05;
      await c.habla('sunny', `
        ~ Salió rodando boca arriba, a mucha velocidad, y se paró justo a mis pies. Un pañuelo amarillo, dos ojos y hollín.
        ^s¿Ha explotado?
        - Un poco.
        ^r¡Pero poco! ¡La última vez fue mucho!
      `); g.pposa = () => ({}); Object.assign(A.sunny, { x: 63.75, z: 139.3, yaw: -1.2, rx: 0, y: undefined, pose: null, sin: 0, go: null }); W(62.35, 139.75, 1.95); c.corta((t) => [61.5 + t * 0.012, y + 1.62, 142.2, 63.1, y + 1.12, 139.4]); g.musica = 'day'; void g.ui.rotulo('sunny'); await c.pausa(0.8);
      await c.habla('sunny', `
        ~ Se limpió la mano en el mono, luego se limpió el mono con la mano, y al final me dio el codo.
        - ¿Sunny?
        ^aLo pone aquí. Me lo bordé yo. ^vLa ene me salió al revés, pero así sé que es mío.
        ^aY ésta es la *Perdón*. Venía ya con el nombre. Imagínate el dueño anterior.
        - Leo.
        ^r¡Ya sé quién eres! ¡El de los manuales! ¡Tengo uno tuyo! El de la batidora. Página once: «Si el aparato persiste». ^aSi el aparato persiste, dice. Me lo leo cuando estoy triste.
        ~ Era la primera vez que conocía a alguien que hubiera llegado a la página once.
        - Quiero subir a Radio Merrow.
        ^s¿A la emisora? Uy. ^pLa carretera del norte está cortada. Hay un derrumbe, que con una pala se pasa. Y luego está la verja, que con una pala no.
        - ¿Y con qué?
        ^aCon la Señorita. ^rLa cizalla. Se llama así porque es fina y no perdona. ^nTe la presto. Pero la Perdón lleva doce… bueno, cuatro días sin arrancar y me falta una bujía. Benny tiene. Yo a Benny le debo dinero y paso por delante agachada.
        Tráemela y la Señorita es tuya hasta que se te olvide devolverla.
      `); g.presenta('sunny');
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
  vera: ['~ La mujer de la gabardina miraba el agua. Al pasar yo, miró mis zapatos. Luego, el agua otra vez. Parecía que comparaba.', '~ Llevaba una cerilla en la boca. Pensé en ofrecerle fuego. Algo en la cerilla me dijo que no.'],
  odile: ['~ Una chica de negro cruzaba la calle con una pala al hombro. Saludó a un muro. Con mucha familiaridad.', '~ Iba hablando sola, muy bajito. No era un monólogo: dejaba huecos para las respuestas.', '~ «Los martes no», le dijo a nadie. Y siguió andando.'],
  rox: ['~ Una pelirroja leía la etiqueta de un bote de kétchup como quien lee una carta. No parecía el momento.', '~ Tarareaba algo. Al llegar a cierto sitio, se callaba, daba un trago y volvía a empezar.'],
  iris: ['~ Una mujer con guantes granates se cruzó conmigo. Me miró el cuello, no la cara. Un segundo. Como quien lee un contador.', '~ Andaba muy recta. Llevaba un alfil negro en la mano y lo movía entre los dedos sin mirarlo.'],
  sunny: ['~ La chica del pañuelo amarillo pasó corriendo con una hélice debajo del brazo. «¡Luego!», me dijo. No sé qué era luego.', '~ Estaba dentro de un motor hasta los hombros. Le contaba lo que había desayunado.', '~ «¡No toques nada!», gritó. Yo no había tocado nada. Creo que se lo decía a ella misma.'],
  gus: ['~ Un impermeable amarillo, sentado, con un hombre dentro. Le di las buenas tardes. Las buenas tardes se las llevó el viento.', '~ Miraba su vaso como se mira el mar. Me senté lo bastante lejos.'],
  benny: ['~ El hombre de las gafas de sol cambió de acera al verme. Luego volvió a cambiar. Luego se escondió detrás de una farola. Asomaba por los dos lados.', '~ Hablaba con la solapa de su camisa. La solapa, de momento, no contestaba.'],
  dorian: ['~ Un abrigo de camello con un hombre muy correcto dentro. «Precioso día», dijo. Llovía o iba a llover. Lo dijo igual.', '~ Leía el periódico. No pasó una sola página en todo el rato. Me gustó su paciencia. No me gustó nada más.', '~ Me sujetó la puerta. Hay gente que sujeta una puerta y parece que se queda con ella.'],
  lasalle: ['~ Un anciano con chaleco miraba la escalera como si esperase a alguien. Me saludó con el bastón, con muchísima educación, y siguió esperando.', '~ «¿Ya han dado las tres?», me preguntó. Dije que no. «Menos mal», dijo.'],
  nell: ['~ Una mujer pequeña cruzaba la plaza con una bolsa de cebollas más grande que ella. Le ofrecí ayuda. Me ofreció una cebolla.'],
  vivian: ['~ Pasó dejando el pasillo un poco más estrecho. No me vio. Tuve la sensación de que lo había hecho a propósito.'],
  clara: ['~ Tomaba medidas de una puerta que ya estaba puesta. La apuntó en una libreta verde. No me vio.'],
};

// rastros: lo que se oye o se ve de lejos antes de conocer a nadie. No paran el juego.
const libre = (g, id) => !g.S.rel[id]?.met, h = (g, a, b) => (g.S.hour >= a && g.S.hour < b) || (g.S.hour + 24 >= a && g.S.hour + 24 < b);
export const OIDO = [
  { id: 'flash', z: [63.6, 108.6, 11], si: (g) => libre(g, 'benny') && h(g, 7, 21), s: 'clac', t: 'Un fogonazo blanco detrás del escaparate. Luego, una persiana bajando muy despacio.' },
  { id: 'botas', z: [60, 141, 17], si: (g) => libre(g, 'sunny') && h(g, 7, 19), s: 'boom', a: 0.35, t: 'Algo explotó en el taller. «¡Estoy bien!», gritó una voz de mujer. Y luego, más bajito: «Tú no. Tú estás fatal».' },
  { id: 'himno', z: [9, 56, 17], si: (g) => libre(g, 'odile') && h(g, 14.5, 18.4), s: 'organo', t: 'En la capilla alguien tocaba un himno. Faltaba una nota. Siempre la misma.' },
  { id: 'cancion', z: [0.6, 108, 9], si: (g) => libre(g, 'rox') && h(g, 18.5, 26), t: 'Del Medianoche salía una canción. Se paró justo antes del final. Nadie aplaudió. Debían de saberlo.', n: [57, 60, 64, 62, 60, 59] },
  { id: 'tablero', z: [86, 100, 12], si: (g) => libre(g, 'iris') && h(g, 19, 25), t: 'En la clínica, una ventana. Una mujer de guantes granates movía una pieza, se levantaba, daba la vuelta a la mesa y se sentaba en la otra silla.' },
  { id: 'camello', z: [30, 111, 9], si: (g) => libre(g, 'dorian') && g.S.day > 1 && h(g, 8, 19), t: 'Un hombre con abrigo de camello salió del hotel, consultó el reloj y se puso a descansar. Parecía trabajo.' },
  { id: 'amarillo', z: [20, 152, 9], si: (g) => libre(g, 'gus') && h(g, 5, 18), s: 'gull', t: 'Al final del muelle había un punto amarillo. No se movía. Al rato decidí que era una persona.' },
  { id: 'baston', sala: 'hotel', si: (g) => libre(g, 'lasalle') && g.S.flags.chapuzas && g.cap() === 1, s: 'baston', t: 'En el piso de arriba, un bastón. Dos golpes, un paso. Dos golpes, un paso. Luego, una puerta.' },
  { id: 'cartel', z: [22.7, 139.4, 5], si: (g) => g.cap() >= 3 && !g.S.flags.vivian, s: 'hoja', t: 'En la taquilla del ferry, un cartel a medio arrancar. «VALE. Una sola noche.» Quedaban un guante negro, medio sombrero y una sonrisa.' },
];
