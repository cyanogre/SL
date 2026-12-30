// Datos del juego: reparto, objetos, herramientas, capacidades, peces, tiendas y recetas.

// ---------- personas ----------
// desc: cómo se la llama hasta que se presenta · color: tinta de su nombre · r: se la puede querer · cuerpo: modelo que usa
export const NPCS = {
  vera: { n: 'Vera Quint', c: 'Vera', edad: 30, of: 'Policía', desc: 'La mujer de la gabardina', color: '#3d5a73', r: 1, voz: 196, casa: 'poli', d: 'La única policía de la isla. Lleva una cerilla sin encender en la boca desde hace dos años.' },
  odile: { n: 'Odile Crane', c: 'Odile', edad: 25, of: 'Enterradora y organista', desc: 'La chica de negro', color: '#5b3f6b', r: 1, voz: 220, casa: 'casaodile', d: 'Cava por las mañanas y toca el órgano por las tardes. Dice que es el mismo oficio.' },
  rox: { n: 'Rox Doyle', c: 'Rox', edad: 31, of: 'Dueña del Medianoche', desc: 'La pelirroja de la barra', color: '#a8432c', r: 1, voz: 185, casa: 'bar', d: 'Canta los viernes. El resto de la semana sirve lo que haga falta para que no se le note.' },
  clara: { n: 'Clara Lasalle', c: 'Clara', edad: 28, of: 'Directora del hotel', desc: 'La mujer del mostrador', color: '#4f6b3f', r: 1, voz: 233, casa: 'hotel', d: 'Lleva el hotel sola desde los veinte. Apunta en una libreta todo lo que se rompe.' },
  iris: { n: 'Iris Volkov', c: 'Iris', edad: 33, of: 'Médica y forense', desc: 'La mujer de los guantes', color: '#8f2f45', r: 1, voz: 175, casa: 'clinica', d: 'La doctora. Juega al ajedrez contra sí misma y hace trampas a favor del otro.' },
  sunny: { n: 'Sunny Baptiste', c: 'Sunny', edad: 26, of: 'Mecánica de barcos', desc: 'La chica del pañuelo amarillo', color: '#b07a14', r: 1, voz: 247, casa: 'taller', d: 'Arregla motores. Habla con ellos y, según ella, contestan mejor que la gente.' },
  vivian: { n: 'Vivian Lasalle', c: 'Vivian', edad: 34, of: 'Cantante. Señora de Lasalle', desc: 'La mujer de los guantes negros', color: '#9c1f33', r: 1, voz: 165, casa: 'hotel', d: 'Se casó con Victor hace dos años, en la ciudad. Lleva un cigarrillo que no enciende y un secreto que tampoco.' },
  bell: { n: 'August Bell', c: 'El capitán Bell', edad: 63, of: 'Capitán del ferry', desc: 'El capitán', color: '#2f4a6b', voz: 110, casa: 'casabell', d: 'Lleva cuarenta años trayendo y llevando a todo el mundo. No hay quien no le deba un favor.' },
  gus: { n: 'Gus Harrow', c: 'Gus', edad: 74, of: 'Pescador', desc: 'El viejo del impermeable', color: '#8a7a1f', voz: 98, casa: 'casagus', d: 'Pesca donde nadie pesca. El Perpetua se llevó a su hijo.' },
  nell: { n: 'Nell Abbott', c: 'Nell', edad: 78, of: 'Cocinera del hotel', desc: 'La señora de la cocina', color: '#7a3f5f', voz: 165, casa: 'hotel', d: 'Hace la misma sopa desde 1931. No admite sugerencias.' },
  benny: { n: 'Benny Cho', c: 'Benny', edad: 33, of: 'Tendero', desc: 'El tipo de la tienda', color: '#2f7a72', voz: 150, casa: 'benny', d: 'Vende de todo y sospecha de casi todo. Tiene un tablón con hilos.' },
  lasalle: { n: 'Victor Lasalle', c: 'Victor', edad: 66, of: 'Dueño del hotel', desc: 'El hombre del bastón', color: '#6b4a34', voz: 105, casa: 'hotel', d: 'Fue el hombre más rico de la isla. Ahora se le olvidan las habitaciones.' },
  dorian: { n: 'Dorian Wells', c: 'Dorian', edad: 37, of: 'Investigador de seguros', desc: 'El huésped de Levante', color: '#5a5f6b', voz: 130, casa: 'hotel', d: 'Buen traje, buenos modales y una maleta que no suelta. Toca el piano demasiado bien.' },
};
export const MUERTOS = { lena: { n: 'Lena Marlowe', edad: 37, color: '#1f7a78', voz: 208 }, sereno: { n: 'El sereno', color: '#6b6f7a', voz: 82 }, leo: { n: 'Leo', edad: 33, color: '#7a2f2a', voz: 140 } };
export const TODOS = { ...NPCS, ...MUERTOS };
export const AMORES = ['vera', 'odile', 'rox', 'clara', 'iris', 'sunny', 'vivian'];
export const ETAPAS = ['Desconocidos', 'Conocidos', 'Confianza', 'Amistad', 'Algo más'];
export const ETAPA_PTS = [0, 0, 8, 20, 34]; // además hace falta haber vivido los episodios de esa persona

// ---------- objetos ---------- (p: precio de venta · v: lo que cuesta en la tienda · st: energía)
export const ITEMS = {
  // comer
  cafe: { n: 'Café para llevar', v: 1, st: 8, ic: 'cafe', d: 'Aguado. Pero caliente, y en vaso de cartón.' },
  bocadillo: { n: 'Bocadillo de atún', v: 2, st: 18, ic: 'bocadillo', d: 'Pan de ayer, atún de siempre.' },
  hamburguesa: { n: 'Hamburguesa de Benny', v: 4, st: 32, ic: 'hamburguesa', d: 'Benny jura que lleva carne. Lo jura mucho.' },
  tarta: { n: 'Tarta de calabaza', v: 3, st: 26, ic: 'tarta', d: 'Una porción triangular, como las esquinas.' },
  chocolate: { n: 'Chocolatina', v: 1, st: 10, ic: 'choco', d: 'Se dobla antes de partirse.' },
  sopa: { n: 'Sopa de Nell', p: 3, st: 36, ic: 'sopa', d: 'En un termo. Pesa como una frase de tu madre.' },
  manzana: { n: 'Manzana', p: 0.4, st: 6, ic: 'manzana', d: 'De los árboles de Harrow. Agria.' },
  setas: { n: 'Setas', p: 1.2, st: 4, ic: 'seta', d: 'De las que se comen. Creo.' },
  moras: { n: 'Moras', p: 0.6, st: 5, ic: 'mora', d: 'Las últimas del año.' },
  castanas: { n: 'Castañas', p: 0.8, st: 6, ic: 'castana', d: 'Brillan como si alguien las hubiera encerado.' },
  guiso: { n: 'Guiso de pescado', p: 7, st: 55, ic: 'guiso', d: 'Lo he hecho yo. No lo digo por presumir, sino por avisar.' },
  asado: { n: 'Pescado a la brasa', p: 5, st: 42, ic: 'asado', d: 'Quemado por un lado y crudo por el otro. En el centro, perfecto.' },
  revuelto: { n: 'Revuelto de setas', p: 5, st: 40, ic: 'revuelto', d: 'La receta estaba en la libreta de Ada, con una cruz al lado.' },
  compota: { n: 'Compota de manzana', p: 4, st: 34, ic: 'compota', d: 'Sabe a domingo en casa ajena.' },
  // materiales
  tabla: { n: 'Tabla', p: 0.5, v: 2, ic: 'tabla', d: 'De barco o de casa. Aquí es lo mismo con unos años de diferencia.' },
  clavos: { n: 'Caja de clavos', v: 2, ic: 'clavos', d: 'Suenan a trabajo.' },
  pintura: { n: 'Bote de pintura', v: 5, ic: 'bote', d: 'Verde azulado. El color con el que se pintan aquí las cosas que se quieren conservar.' },
  lena: { n: 'Leña', p: 0.6, ic: 'lena', d: 'Abedul. Prende enseguida y no dura nada.' },
  chatarra: { n: 'Chatarra', p: 0.7, ic: 'chatarra', d: 'Algo que fue parte de algo.' },
  tela: { n: 'Tela de cortina', v: 6, ic: 'tela', d: 'Tres metros. Benny no pregunta para qué.' },
  bujia: { n: 'Bujía', v: 4, ic: 'bujia', d: 'Para un motor que lleva doce años pensándoselo.' },
  bota: { n: 'Una bota', p: 0.1, ic: 'botas', d: 'La izquierda. Siempre es la izquierda.' },
  cebo: { n: 'Cebo', v: 0.5, ic: 'cebo', d: 'Los peces pican antes. No me hace sentir mejor.' },
  // tesoros menudos
  vidrio: { n: 'Vidrio de mar', p: 1.5, ic: 'vidrio', d: 'Una botella que ha tenido tiempo de pensar.' },
  concha: { n: 'Concha', p: 0.8, ic: 'concha', d: 'Si te la acercas al oído, oyes tu propia sangre. Nadie lo dice.' },
  moneda: { n: 'Moneda antigua', p: 4, ic: 'moneda', d: 'La cara está tan gastada que podría ser cualquiera.' },
  crisantemo: { n: 'Crisantemo', p: 1, ic: 'flor', d: 'La única flor que no se queja del frío.' },
  // cosas de la historia
  carta: { n: 'La carta 107', ic: 'carta', k: 1, d: 'De mi madre. Salió en octubre de 1974 y llegó hace once días.' },
  llavepon: { n: 'Llave de Poniente', ic: 'llave', k: 1, d: 'Con un llavero de latón que pesa más que la puerta.' },
  llavenor: { n: 'Llave del Noroeste', ic: 'llave', k: 1, d: 'El llavero dice «NO». Estaba donde nadie barre.' },
  transistor: { n: 'Transistor', ic: 'radio', k: 1, d: 'Recibe una emisora que cerró hace doce años. Sólo de tres a cuatro.' },
  bobina: { n: 'La bobina', ic: 'bobina', k: 1, d: 'Siete pulgadas de cinta. Olía a polvo y a música.' },
  llavero: { n: 'Llave de la cabaña', ic: 'llave', k: 1, d: 'Me la dio Clara. No me la dio del todo: tardó en soltarla.' },
  petaca: { n: 'La petaca del capitán', ic: 'petaca', k: 1, d: '«Para el frío, muchacho.» Lleva grabada un ancla.' },
  // lo que alguien echa de menos
  mechero: { n: 'Mechero de plata', ic: 'mechero', k: 1, d: 'Con unas iniciales: R. Q.' },
  etiqueta: { n: 'Un programa de club', ic: 'papel', k: 1, d: 'Noviembre de 1984. «Esta noche, Miss Vivian Vale.» Por detrás lleva pegada una etiqueta.' },
  partitura: { n: 'Partitura manchada', ic: 'papel', k: 1, d: 'Una canción sin título. En la última página alguien dejó de escribir.' },
  reina: { n: 'Reina negra', ic: 'reina', k: 1, d: 'De ajedrez. La tiró al mar alguien que iba perdiendo.' },
  cuentakm: { n: 'Cuentakilómetros', ic: 'reloj', k: 1, d: 'Marca 9 millas. Las nueve que faltaban.' },
  metronomo: { n: 'Metrónomo', ic: 'metro', k: 1, d: 'Cojea. Un tiempo largo y uno corto, como quien vuelve a casa.' },
  libreta: { n: 'Libreta de averías', ic: 'libreta', k: 1, d: 'La Rosa de los Vientos. «Lo que se ha roto», tomo IX.' },
};
export const cosa = (id) => FISHMAP[id] || ITEMS[id];

// ---------- herramientas ----------
// El orden es el de la cuadrícula del cuaderno. Lo que no se tiene sale en silueta.
export const TOOLS = [
  { id: 'caja', n: 'Caja de herramientas', d: 'La del hotel. Con esto se arreglan grifos, pestillos y casi ninguna vida.', ab: 'Hacer chapuzas en el hotel' },
  { id: 'cana', n: 'Caña de pescar', d: 'De Gus. «No es buena. Tú tampoco. Vais a llevaros bien.»', ab: 'Pescar (F) donde haya agua honda' },
  { id: 'linterna', n: 'Linterna', d: 'De mi madre. Las pilas son nuevas. Eso me dio que pensar.', ab: 'Entrar en sitios oscuros y andar por el bosque de noche' },
  { id: 'camara', n: 'Cámara instantánea', d: 'Benny me la cambió por una promesa. Todavía no me ha dicho cuál.', ab: 'Repetir las postales y guardar pruebas' },
  { id: 'botas', n: 'Botas de goma', d: 'Un número más grande. Dentro cabe también el calcetín del pescador anterior.', ab: 'Cruzar el barro sin hundirse; la lluvia cansa menos' },
  { id: 'pala', n: 'Pala', d: 'De Odile. «Devuélvemela limpia o no me la devuelvas.»', ab: 'Cavar donde la tierra está removida y abrir el derrumbe' },
  { id: 'hacha', n: 'Hacha', d: 'La estrené contra un árbol que ya estaba en el suelo. Ganó él, por puntos.', ab: 'Leña para la cabaña y el árbol caído del norte' },
  { id: 'bici', n: 'Bicicleta', d: 'Verde. Sunny le puso dos frenos porque me ha visto conducirme.', ab: 'Montar (B): más rápido y cansa la mitad' },
  { id: 'ganzuas', n: 'Ganzúas', d: 'De Rox. No le pregunté. Ella tampoco me preguntó.', ab: 'Abrir cerraduras viejas' },
  { id: 'cizalla', n: 'Cizalla', d: 'Corta alambre, candados y excusas.', ab: 'Abrir la verja de Radio Merrow' },
  { id: 'inglesa', n: 'Llave inglesa', d: 'Pesa como una decisión.', ab: 'Generadores, calderas y norias' },
  { id: 'walkie', n: 'Walkie-talkie', d: 'El otro lo tiene Vera. A veces lo enciende y no dice nada.', ab: 'Que venga alguien cuando no puedes más' },
  { id: 'lancha', n: 'La «Perdón»', d: 'La lancha de Sunny. El nombre estaba ya puesto cuando la encontró.', ab: 'Cruzar la bahía: embarcadero, playa y faro' },
];
export const TMAP = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

// ---------- capacidades ---------- (suben usándolas; cada nivel cuesta un poco más que el anterior)
export const ATTR = {
  piernas: { n: 'Piernas', d: 'Andar, subir y correr. Más energía cada día.', ef: 'energía', niv: ['La cuesta de la capilla sigue siendo personal, pero ya nos saludamos.', 'He llegado al hotel sin apoyarme en ninguna farola.', 'He subido los ciento siete escalones hablando. Solo, pero hablando.', 'Las botas ya no hacen ruido de novato.', 'Alguien me ha preguntado un camino y he sabido contestar.', 'El pico está donde estaba. El que se ha movido soy yo.', 'Podría dar la vuelta a la isla antes de comer. No digo que vaya a hacerlo.', 'Corro y el que respira fuerte es el viento.', 'Ya no cuento los escalones. Ellos me cuentan a mí.', 'Se me ha olvidado lo que era estar cansado de estar sentado.'] },
  manos: { n: 'Manos', d: 'Pescar, arreglar, cavar y cortar. El trabajo cansa menos y se paga mejor.', ef: 'trabajo', niv: ['Me ha salido un callo. Lo he mirado un buen rato.', 'He clavado un clavo a la primera. No había testigos.', 'Ya no leo el manual. Doce años escribiéndolos.', 'Mis manos han arreglado una cosa mientras yo pensaba en otra.', 'Sunny me ha prestado una herramienta sin mirarme de reojo.', 'El nudo ha salido solo.', 'Reconozco una rosca pasada por el sonido.', 'He dado un consejo sobre bisagras. Me han hecho caso.', 'Mi madre decía que las manos se acuerdan. Tenía razón.', 'Si se rompe, que se rompa. Aquí estoy.'] },
  ojo: { n: 'Ojo', d: 'Fijarse en las cosas. Se ve más lejos lo que merece la pena.', ef: 'vista', niv: ['He visto la mancha antes que la pared.', 'La gente lleva mucho escrito en los zapatos.', 'Ya sé qué ventanas se encienden y cuáles no se apagan.', 'He notado que faltaba un cuadro. Por el rectángulo.', 'Las mentiras tienen buena postura. La verdad se rasca.', 'He distinguido un barco por la forma de no hacer ruido.', 'Alguien ha pasado por aquí con prisa y con una maleta.', 'Miro un cajón y sé que tiene doble fondo.', 'Veo venir la niebla diez minutos antes que el faro.', 'Mi madre lo dejó todo a la vista. Hacía falta aprender a mirar.'] },
  labia: { n: 'Labia', d: 'Hablar con la gente. Los careos perdonan más y salen respuestas nuevas.', ef: 'credibilidad', niv: ['He sostenido una conversación sobre el tiempo sin hacerme daño.', 'He aprendido a callarme al final de las frases.', 'Alguien ha seguido hablando porque yo no hice nada.', 'Pregunto por el perro y me cuentan el divorcio.', 'He dicho que no y ha sonado amable.', 'Ya distingo un «bien» de un «bien».', 'Me han contado un secreto como quien presta un paraguas.', 'Sé cuándo hay que pedir otra copa y cuándo hay que pedir perdón.', 'Digo la verdad y parece un truco. Es el truco.', 'Hay gente que sólo quería que le preguntaran.'] },
};
export const NIV = (xp) => { let n = 0, s = 0; while (n < 10 && xp >= (s += 16 + n * 14)) n++; return n; };
export const FALTA = (xp) => { let n = 0, s = 0; while (n < 10) { const k = 16 + n * 14; if (xp < s + k) return (xp - s) / k; s += k; n++; } return 1; };

// ---------- peces ----------
export const FISH = [
  { id: 'sardina', n: 'Sardina', z: ['puerto', 'playa', 'cabo'], w: 10, s: [10, 22], p: 0.8, dif: 1, c: ['#4f7fa8', '#eef4f5', '#4f7fa8'], h: 0.27, d: 'Nunca viene sola. Se le nota.' },
  { id: 'jurel', n: 'Jurel', z: ['puerto', 'playa'], w: 9, s: [15, 32], p: 1.2, dif: 1, c: ['#7f9fb8', '#e9f1f2', '#e6c04a'], h: 0.36, d: 'Sirve para sopa, para gatos y para empezar.' },
  { id: 'caballa', n: 'Caballa', z: ['puerto', 'cabo'], w: 7, s: [25, 48], p: 2, dif: 2, c: ['#3f7f8f', '#eef2ea', '#2f5f70'], h: 0.3, rayas: 1, d: 'Nerviosa. Tira como si llegara tarde.' },
  { id: 'abadejo', n: 'Abadejo', z: ['puerto', 'cabo'], w: 5, s: [30, 65], p: 2.8, dif: 2, c: ['#8f8a6a', '#efe9d2', '#7a7452'], h: 0.34, d: 'Tiene cara de haberlo visto todo y no haber entendido nada.' },
  { id: 'bacalao', n: 'Bacalao', z: ['cabo'], w: 4, s: [45, 100], p: 4.5, dif: 3, c: ['#9a8f6b', '#efe7cf', '#7d7350'], h: 0.38, bigotes: 1, d: 'De esto vivía la isla. Antes.' },
  { id: 'lenguado', n: 'Lenguado', z: ['playa'], w: 4, s: [28, 60], p: 4, dif: 3, c: ['#a88a5f', '#c7a877', '#8a6e48'], f: 'plano', d: 'Se hace pasar por el fondo. Conozco gente así.' },
  { id: 'lubina', n: 'Lubina', z: ['cabo', 'puerto'], w: 3, hr: [16, 24], s: [45, 95], p: 5.5, dif: 3, c: ['#8fa3a8', '#f1f4f2', '#7a8d92'], h: 0.3, d: 'Caza cuando se encienden las farolas.' },
  { id: 'calamar', n: 'Calamar', z: ['puerto', 'cabo'], w: 6, hr: [19, 5], s: [18, 42], p: 3.2, dif: 2, c: ['#f0dfe0', '#d99aa8', '#c77f92'], f: 'calamar', d: 'Viene a la luz. Luego se arrepiente.' },
  { id: 'pulpo', n: 'Pulpo', z: ['puerto', 'playa'], w: 2.6, s: [30, 70], p: 5, dif: 3, c: ['#a8553d', '#dba58c', '#8f3f2c'], f: 'pulpo', d: 'Tres corazones. Uno se para cuando nada.' },
  { id: 'congrio', n: 'Congrio', z: ['cabo', 'puerto'], w: 2.4, hr: [18, 5], s: [80, 170], p: 7, dif: 4, c: ['#5f6a70', '#b9c0bd', '#454f55'], f: 'anguila', d: 'Vive en el Perpetua, según Gus. Le guarda el sitio a alguien.' },
  { id: 'fletan', n: 'Fletán', z: ['cabo'], w: 1.4, s: [90, 180], p: 14, dif: 5, c: ['#6f6a55', '#8f8a70', '#57523f'], f: 'plano', d: 'Una puerta con ojos.' },
  { id: 'carpa', n: 'Carpa', z: ['estanque'], w: 8, s: [25, 60], p: 1.5, dif: 1, c: ['#8f8a5a', '#e2dcae', '#7a7448'], h: 0.4, d: 'Aburrida como una siesta. Agradable como una siesta.' },
  { id: 'trucha', n: 'Trucha', z: ['estanque'], w: 6, hr: [5, 18], s: [20, 45], p: 3, dif: 2, c: ['#8a8f5f', '#f2e9d0', '#b3543f'], h: 0.3, manchas: 1, d: 'Nadie sabe quién las trajo. Nell sí, pero no lo dice.' },
  { id: 'anguila', n: 'Anguila', z: ['estanque'], w: 3, hr: [18, 5], s: [45, 95], p: 5, dif: 4, c: ['#4a5548', '#c9bf8a', '#3a4438'], f: 'anguila', d: 'Cruza el océano para nacer. Luego se queda en este charco.' },
  { id: 'lucio', n: 'Lucio', z: ['estanque'], w: 2.2, s: [50, 100], p: 7, dif: 4, c: ['#5f7350', '#dfe3bd', '#48593c'], h: 0.24, rayas: 1, d: 'Dientes hacia atrás. Lo que entra no vuelve.' },
  { id: 'alcalde', n: 'El Alcalde', z: ['estanque'], w: 1, s: [120, 150], p: 40, dif: 5, c: ['#7a6a3f', '#efe0ae', '#a8432c'], h: 0.33, manchas: 1, bigotes: 1, d: 'Vive en el coche hundido. Se le vota cada cuatro años y siempre gana.' },
];
export const FISHMAP = Object.fromEntries(FISH.map((f) => [f.id, f]));
export const ZONES = { puerto: 'Puerto', playa: 'Playa de la Feria', cabo: 'Costa y faro', estanque: 'Estanque Negro' };

// ---------- comprar y cocinar ----------
export const TIENDA = ['cafe', 'bocadillo', 'hamburguesa', 'tarta', 'chocolate', 'cebo', 'tabla', 'clavos', 'pintura', 'tela', 'bujia'];
export const RECETAS = [
  { id: 'asado', in: { '*pez': 1, lena: 1 } }, { id: 'revuelto', in: { setas: 2, lena: 1 } }, { id: 'compota', in: { manzana: 3, lena: 1 } }, { id: 'guiso', in: { '*pez': 2, setas: 1, lena: 2 } },
];
// La cabaña se arregla por partes. Cada parte da algo.
export const OBRAS = [
  { id: 'limpia', n: 'Limpiar y desclavar las ventanas', in: {}, st: 26, d: 'Doce años de polvo tienen el tacto de la harina.', da: 'Se puede estar dentro' },
  { id: 'fuego', n: 'La chimenea', in: { lena: 4, chatarra: 1 }, st: 16, d: 'Había un nido en el tiro. Vacío. Lo dejé encima de la repisa.', da: 'Sentarse al fuego: se recupera energía' },
  { id: 'cama', n: 'Una cama', in: { tabla: 5, clavos: 1, tela: 1 }, st: 22, d: 'La hice del tamaño que me pareció. Me pareció para dos. No lo comenté con nadie.', da: 'Dormir en casa: se amanece con más energía' },
  { id: 'cocina', n: 'La cocina', in: { chatarra: 3, tabla: 2, pintura: 1 }, st: 20, d: 'El fuego del fogón es azul. Me quedé mirándolo hasta que me acordé de que tenía hambre.', da: 'Cocinar con la libreta de Ada' },
  { id: 'vitrina', n: 'Las vitrinas', in: { tabla: 6, clavos: 2, pintura: 1 }, st: 22, d: 'Para guardar cosas a la vista. Parece una contradicción y es un mueble.', da: 'Exponer lo que vas encontrando' },
  { id: 'radio', n: 'La radio de Ada', in: { chatarra: 4 }, st: 14, d: 'Sólo coge una emisora, y según a qué hora.', da: 'La hora perdida dura más' },
];
// Postales de cuando la isla tenía verano; se repite la foto desde el mismo sitio, fuera de temporada.
export const POSTALES = [
  { id: 'puerto', n: 'Puerto Merrow, 1962', x: 8, z: 134, r: 6, d: 'Banderines, sombrillas, una niña con un helado del tamaño de su cabeza.', h: 'Los mismos amarres. El hueco del helado.' },
  { id: 'noria', n: 'La noria', x: -110, z: 68, r: 8, d: 'La cola daba la vuelta a la caseta de tiro.', h: 'Sigue habiendo viento en las cestas. Es el único que no paga.' },
  { id: 'hotel', n: 'La Rosa, completo', x: 30, z: 113, r: 5, d: '«Completo» en rojo. Un botones que sonríe con los dos brazos ocupados.', h: 'Una ventana encendida en el tercero. No debería.' },
  { id: 'capilla', n: 'Boda en Santa Cecilia', x: 11, z: 53, r: 6, d: 'Arroz en el aire, detenido para siempre a la altura de los sombreros.', h: 'Hojas en el aire. También se han parado.' },
  { id: 'faro', n: 'Faro de Punta Merrow', x: 138, z: 20, r: 7, d: 'Un matrimonio señala un barco. El barco no sale.', h: 'He señalado yo también. Seguía sin haber barco.' },
  { id: 'estanque', n: 'Bañistas del estanque', x: 66, z: 1, r: 6, d: 'Ocho personas en fila. En la del final, el agua ya está negra.', h: 'El pantalán y nadie. El agua, igual.' },
  { id: 'banos', n: 'Baños de Santa Brígida', x: -58, z: -84, r: 7, d: 'Señores con gorro de goma jugando al ajedrez con el agua al cuello.', h: 'El vapor ocupa el sitio de los señores.' },
  { id: 'motel', n: 'Motel Siesta, piscina climatizada', x: -72, z: 100, r: 6, d: 'Una mujer se tira del trampolín. Lleva veinte años sin llegar al agua.', h: 'No hay agua. Mejor que no llegue.' },
  { id: 'cima', n: 'Vista desde el Pico', x: -22, z: -46, r: 7, d: '«Desde aquí se ve todo», escribió alguien por detrás. Es la letra de mi madre.', h: 'Desde aquí se ve todo. Tenía razón.' },
];
export const DISCOS = [
  { id: 'd0', n: 'Medianoche', a: 'Rox Doyle', bpm: 84, k: 57, prog: 0, voz: 'vibra' }, { id: 'd1', n: 'Fuera de temporada', a: 'Orquesta Lasalle, 1961', bpm: 120, k: 60, prog: 1, voz: 'piano' },
  { id: 'd2', n: 'Un impermeable para dos', a: 'Los Mojados', bpm: 104, k: 55, prog: 2, voz: 'sax' }, { id: 'd3', n: 'Niebla', a: 'Sin intérprete', bpm: 66, k: 58, prog: 3, voz: 'vibra' },
  { id: 'd4', n: 'La cerilla', a: 'Trío Quint', bpm: 76, k: 62, prog: 0, voz: 'sax' }, { id: 'd5', n: 'Nueve millas', a: 'Baptiste e hijas', bpm: 128, k: 59, prog: 2, voz: 'piano' }, { id: 'd6', n: 'Para la niña que no se duerme', a: 'Lena Marlowe', bpm: 62, k: 60, prog: 1, voz: 'piano' },
];
export const GATOS = [['Cerilla', '#2f2c35', '#3f3b46', '#c98a35', [26.5, 110.5]], ['Señor Paul', '#5b5a62', '#8b8a92', null, [-3, 107]], ['Sopa', '#fbf6ea', '#fff', '#c97a3a', [36, 104.5]], ['Contable', '#e9e2d0', '#fff', '#5b5a62', [47, 128]], ['Difunta', '#1f1e24', '#2c2a33', null, [-14, 63]], ['Tercera', '#d0a060', '#f3e3c4', null, [-90, 103]]];
