// Datos del juego: reparto, objetos, herramientas, capacidades, peces, tiendas y recetas.

// ---------- personas ----------
// desc: cómo se la llama hasta que se presenta · color: tinta de su nombre · r: se la puede querer · cuerpo: modelo que usa
export const NPCS = {
  vera: { n: 'Vera Quint', c: 'Vera', edad: 30, of: 'Policía', desc: 'La mujer de la gabardina', color: '#3d5a73', r: 1, voz: 210, casa: 'poli', d: 'La única policía de la isla. Lo que lleva en la boca es una piruleta de fresa. Interroga sin sacársela.' },
  odile: { n: 'Odile Crane', c: 'Odile', edad: 25, of: 'Enterradora y organista', desc: 'La chica de negro', color: '#5b3f6b', r: 1, voz: 167, casa: 'casaodile', d: 'Cava por las mañanas y toca el órgano por las tardes. Se ha puesto lápida, por si acaso.' },
  rox: { n: 'Rox Doyle', c: 'Rox', edad: 31, of: 'Dueña del Medianoche', desc: 'La pelirroja de la barra', color: '#a8432c', r: 1, voz: 230, casa: 'bar', d: 'Sirve copas toda la semana y canta los viernes. Hay una canción que nunca termina.' },
  clara: { n: 'Clara Lasalle', c: 'Clara', edad: 28, of: 'Directora del hotel', desc: 'La mujer del mostrador', color: '#4f6b3f', r: 1, voz: 191, casa: 'hotel', d: 'Lleva el hotel desde los veinte años. Apunta en una libreta verde todo lo que se rompe.' },
  iris: { n: 'Iris Volkov', c: 'Iris', edad: 33, of: 'Médica y forense', desc: 'La mujer de los guantes', color: '#8f2f45', r: 1, voz: 181, casa: 'clinica', d: 'La única médico de la isla. Juega al ajedrez sola y le da la vuelta al tablero en cada jugada.' },
  sunny: { n: 'Sunny Baptiste', c: 'Sunny', edad: 26, of: 'Mecánica de barcos', desc: 'La chica del peto amarillo', color: '#b07a14', r: 1, voz: 226, casa: 'taller', d: 'Arregla motores y les va contando cómo le ha ido el día.' },
  vivian: { n: 'Vivian Lasalle', c: 'Vivian', edad: 34, of: 'Cantante. Señora de Lasalle', desc: 'La mujer de los guantes negros', color: '#9c1f33', r: 1, voz: 213, casa: 'hotel', d: 'Se casó con Victor hace dos años, en la ciudad. En la isla no lo sabía nadie.' },
  bell: { n: 'August Bell', c: 'El capitán Bell', edad: 63, of: 'Capitán del ferry', desc: 'El capitán', color: '#2f4a6b', voz: 118, casa: 'casabell', d: 'Lleva cuarenta años trayendo y llevando a todo el mundo. Cuesta encontrar a alguien a quien no le haya hecho un favor.' },
  gus: { n: 'Gus Harrow', c: 'Gus', edad: 74, of: 'Pescador', desc: 'El viejo del impermeable', color: '#8a7a1f', voz: 97, casa: 'casagus', d: 'Pescador. Su hijo Danny iba en el Perpetua.' },
  nell: { n: 'Nell Abbott', c: 'Nell', edad: 78, of: 'Cocinera del hotel', desc: 'La señora de la cocina', color: '#7a3f5f', voz: 207, casa: 'hotel', d: 'Hace la misma sopa desde 1931. Le sale un poco salada. No se lo dice nadie.' },
  benny: { n: 'Benny Cho', c: 'Benny', edad: 33, of: 'Tendero', desc: 'El tipo de la tienda', color: '#2f7a72', voz: 161, casa: 'benny', d: 'Vende de todo y sospecha de casi todo. En la trastienda tiene un tablón con hilos.' },
  lasalle: { n: 'Victor Lasalle', c: 'Victor', edad: 66, of: 'Dueño del hotel', desc: 'El hombre del bastón', color: '#6b4a34', voz: 134, casa: 'hotel', d: 'Fue el hombre más rico de la isla. Ahora pone etiquetas en las cosas para no perderlas.' },
  dorian: { n: 'Dorian Wells', c: 'Dorian', edad: 37, of: 'Investigador de seguros', desc: 'El huésped de la 204', color: '#5a5f6b', voz: 102, casa: 'hotel', d: 'Lleva tres semanas descansando en la 204. Por las noches toca el piano en el Medianoche.' },
  eddie: { n: 'Eddie Pym', c: 'Eddie', edad: 32, of: 'Taxista. Único', desc: 'El de la chaqueta verde', color: '#2f6b4a', voz: 137, casa: 'hotel', d: 'Conduce el único taxi de la isla. Antes vendía enciclopedias de puerta en puerta. A mí me vendió una. Le faltaba un tomo.' },
  maud: { n: 'Maud Ames', c: 'Maud', edad: 11, of: 'Directora de la oficina', desc: 'La niña del tampón', color: '#3f5a78', voz: 335, casa: 'casaames', d: 'Busca cosas perdidas a cinco centavos. Si no aparecen, devuelve el dinero.' },
  toby: { n: 'Toby', c: 'Toby', edad: 9, of: 'Radio Embudo', desc: 'El niño del embudo', color: '#b0562a', voz: 306, casa: 'hotel', d: 'Hermano pequeño de Hugo, el del bar. Emite a todas horas por un embudo de cocina. Lo oyen seis.' },
};
export const MUERTOS = { lena: { n: 'Lena Marlowe', edad: 37, color: '#1f7a78', voz: 208 }, sereno: { n: 'El sereno', color: '#6b6f7a', voz: 111 }, carbonilla: { n: 'Carbonilla', color: '#c98a35', voz: 262 }, leo: { n: 'Leo', edad: 33, color: '#7a2f2a', voz: 114 } };
export const TODOS = { ...NPCS, ...MUERTOS };
export const AMORES = ['vera', 'odile', 'rox', 'clara', 'iris', 'sunny', 'vivian'];
export const ETAPAS = ['Desconocidos', 'Conocidos', 'Confianza', 'Amistad', 'Algo más'];
export const ETAPA_PTS = [0, 0, 8, 20, 34]; // además hace falta haber vivido los episodios de esa persona

// ---------- objetos ---------- (p: precio de venta · v: lo que cuesta en la tienda · st: energía)
export const ITEMS = {
  // comer
  cafe: { n: 'Café para llevar', v: 1, st: 8, ic: 'cafe', d: 'Aguado, pero caliente. En vaso de cartón.' },
  pan: { n: 'Barra de pan', st: 12, ic: 'pan', d: 'De la panadería de arriba. Cruje. Se acaba antes de las nueve.' },
  bocadillo: { n: 'Bocadillo de atún', v: 2, st: 18, ic: 'bocadillo', d: 'Pan de ayer, atún de siempre.' },
  hamburguesa: { n: 'Hamburguesa de Benny', v: 4, st: 32, barra: 1, ic: 'hamburguesa', d: 'Benny jura que lleva carne.' },
  tarta: { n: 'Tarta de calabaza', v: 3, st: 26, barra: 1, ic: 'tarta', d: 'Nell la corta más grande si le caes bien.' },
  chocolate: { n: 'Chocolatina', v: 1, st: 10, ic: 'choco', d: 'Se dobla sin partirse. Es de Gus.' },
  manzana: { n: 'Manzana', p: 0.4, st: 6, ic: 'manzana', d: 'De los árboles de Harrow. Ácida.' },
  setas: { n: 'Setas', p: 1.2, st: 4, ic: 'seta', d: 'Shiitake, en los troncos caídos del pinar y de los abedules. Vuelven a los tres días, o al día siguiente de llover.' },
  moras: { n: 'Moras', p: 0.6, st: 5, ic: 'mora', d: 'Las últimas del año.' },
  castanas: { n: 'Castañas', p: 0.8, st: 6, ic: 'castana', d: 'Brillan tanto que parecen de adorno.' },
  guiso: { n: 'Guiso de pescado', p: 7, st: 55, ic: 'guiso', d: 'Lo he hecho yo. Le falta algo y no sé qué es.' },
  asado: { n: 'Pescado a la brasa', p: 5, st: 42, ic: 'asado', d: 'Quemado por un lado y crudo por el otro. El centro está muy bien.' },
  revuelto: { n: 'Revuelto de setas', p: 5, st: 40, ic: 'revuelto', d: 'Receta de la libreta de Ada. Al lado hay una cruz y pone «a Leo no le gustan».' },
  compota: { n: 'Compota de manzana', p: 4, st: 34, ic: 'compota', d: 'Receta de la libreta de Ada. «Que se enfríe antes de taparla.»' },
  // materiales
  tabla: { n: 'Tabla', p: 0.5, v: 2, ic: 'tabla', d: 'De barco o de casa. Está seca y sirve.' },
  clavos: { n: 'Caja de clavos', v: 2, ic: 'clavos', d: 'De tres medidas. Casi todos rectos.' },
  pintura: { n: 'Bote de pintura', v: 5, ic: 'bote', d: 'Verde azulado. En la isla lo usan para todo, creo que porque Benny compró demasiado.' },
  lena: { n: 'Leña', p: 0.6, ic: 'lena', d: 'Abedul. Prende enseguida y dura poco.' },
  chatarra: { n: 'Chatarra', p: 0.7, ic: 'chatarra', d: 'Una pieza de algo. Sunny sabrá de qué.' },
  tela: { n: 'Tela de cortina', v: 6, ic: 'tela', d: 'Tres metros. Benny no me ha preguntado para qué.' },
  bujia: { n: 'Bujía', v: 4, ic: 'bujia', d: 'Para un motor que lleva cuatro días sin arrancar.' },
  bota: { n: 'Una bota', p: 0.1, ic: 'botas', d: 'La izquierda.' },
  sedal: { n: 'Sedal trenzado', v: 12, ic: 'sedal', k: 1, uno: 1, d: 'Aguanta más tirón antes de romperse.' },
  farol: { n: 'Farol de pesca', v: 18, ic: 'farol', k: 1, uno: 1, d: 'De noche los peces pican antes, y se acercan los que de día no se ven.' },
  nasa: { n: 'Nasa', v: 14, ic: 'nasa', k: 1, uno: 1, d: 'Se echa en la argolla del pantalán y pesca sola mientras se duerme.' },
  termo: { n: 'Termo', v: 9, ic: 'termo', k: 1, uno: 1, d: 'Sentado en un banco se descansa mucho más.' },
  forro: { n: 'Forro para el abrigo', v: 26, ic: 'tela', k: 1, uno: 1, d: 'De lana. Con él puesto, la lluvia deja de cansar.' },
  cebo: { n: 'Cebo', v: 0.5, pack: 5, ic: 'cebo', d: 'Lombrices. Cada picada gasta una. Debajo de las piedras salen gratis; Benny las vende de cinco en cinco.' },
  // tesoros menudos
  vidrio: { n: 'Vidrio de mar', p: 1.5, ic: 'vidrio', d: 'Verde. Era una botella.' },
  concha: { n: 'Concha', p: 0.8, ic: 'concha', d: 'Se oye el mar si te la acercas a la oreja. También se oye con un vaso.' },
  moneda: { n: 'Moneda antigua', p: 4, ic: 'moneda', d: 'La cara está tan gastada que no se sabe de quién es.' },
  crisantemo: { n: 'Crisantemo', p: 1, ic: 'flor', d: 'Crece por los caminos en octubre. Odile los corta en diagonal.' },
  // cosas de la historia
  carta: { n: 'La carta 107', ic: 'carta', k: 1, d: 'De mi madre. Escrita en octubre de 1974, echada al buzón hace dos semanas.' },
  llave306: { n: 'Llave de la 306', ic: 'llave', k: 1, d: 'Con una chapa de madera que pesa más que la llave.' },
  llave307: { n: 'Llave de la 307', ic: 'llave', k: 1, d: 'Estaba dentro del reloj, atada en un trapo de cocina.' },
  transistor: { n: 'Transistor', ic: 'radio', k: 1, d: 'De tres a cuatro de la mañana coge una emisora que cerró hace doce años.' },
  bobina: { n: 'La bobina', ic: 'bobina', k: 1, d: 'Siete pulgadas de cinta. Venía envuelta en un paño del hotel.' },
  llavero: { n: 'Llave de la cabaña', ic: 'llave', k: 1, d: 'Me la dio Clara. Al salir hay que tirar un poco de la puerta.' },
  tomo7: { n: 'Enciclopedia Meridian, VII', ic: 'libreta', k: 1, d: '«Isla – Ladrón.» Con dos notas a lápiz de Eddie Pym.' },
  petaca: { n: 'La petaca del capitán', ic: 'petaca', k: 1, d: 'Aguardiente de ciruela. Lleva grabada un ancla. Me la regaló el primer día.' },
  // lo que se lleva por una misión (cuándo, en llevo.js)
  cajarox: { n: 'La caja de Rox', ic: 'caja', k: 1, d: 'Una cosa de cada marido. Pesa más por el lado de los bolos.' },
  fotorox: { n: 'Foto de Rox', ic: 'postal', k: 1, d: 'Veinte años, el velo enganchado en la antena de un coche y la boca abierta de risa. Estaba en el fondo de la caja. Debería dársela.' },
  cartairis: { n: 'La carta de Iris', ic: 'carta', k: 1, d: 'Para el Colegio de Médicos. La doctora ha ido dos veces a Correos y ha vuelto las dos con ella.' },
  maletaviv: { n: 'La maleta de Vivian', ic: 'caja', k: 1, d: 'El cierre no agarra. Hay que llevarla con una mano debajo.' },
  fotobenny: { n: 'Foto del Pico', ic: 'postal', k: 1, d: 'Salió sola al caérseme la cámara. Encima de mi mano hay tres puntos verdes.' },
  carbon: { n: 'Esquina de papel carbón', ic: 'papel', k: 1, d: 'Al trasluz se lee «Lasalle» y, debajo, «segunda llave».' },
  // lo que alguien echa de menos
  mechero: { n: 'Mechero de plata', ic: 'mechero', k: 1, d: 'Con unas iniciales. R. Q.' },
  etiqueta: { n: 'Un programa de club', ic: 'papel', k: 1, d: 'Noviembre de 1984. «Esta noche, Miss Vivian Vale.» Por detrás lleva pegada una etiqueta de Victor.' },
  partitura: { n: 'Partitura manchada', ic: 'papel', k: 1, d: 'Una canción sin título. En la última página pone «Seguir mañana».' },
  reina: { n: 'Reina negra', ic: 'reina', k: 1, d: 'De ajedrez, negro. Apareció entre las redes.' },
  cuentakm: { n: 'Cuentakilómetros', ic: 'reloj', k: 1, d: 'Marca nueve millas.' },
  metronomo: { n: 'Metrónomo', ic: 'metro', k: 1, d: 'Se atrasa cuatro minutos al día. Iris lo sabe y no lo ha arreglado.' },
  libreta: { n: 'Libreta de averías', ic: 'libreta', k: 1, d: 'Hotel Lasalle. «Lo que se ha roto», tomo IX. Letra de Clara.' },
};
export const cosa = (id) => FISHMAP[id] || ITEMS[id];

// ---------- herramientas ----------
// El orden es el de la cuadrícula del cuaderno. Lo que no se tiene sale en silueta.
export const TOOLS = [
  { id: 'caja', n: 'Caja de herramientas', d: 'La del hotel. Está casi completa. Falta la llave del siete.', ab: 'Hacer chapuzas en el hotel' },
  { id: 'cana', n: 'Caña de pescar', d: 'De Gus. El mango está gastado por donde la cogía él.', ab: 'Pescar (F) donde haya agua honda' },
  { id: 'linterna', n: 'Linterna', d: 'De mi madre. Las pilas eran nuevas.', ab: 'Entrar en sitios oscuros y andar por el bosque de noche' },
  { id: 'camara', n: 'Cámara instantánea', d: 'Benny me la cambió por un favor. Todavía no me ha dicho cuál.', ab: 'Repetir las postales y guardar pruebas' },
  { id: 'botas', n: 'Botas de goma', d: 'Las botas de Danny Harrow. Me quedan un número grandes.', ab: 'Cruzar el barro sin hundirse; la lluvia cansa menos' },
  { id: 'pala', n: 'Pala', d: 'De Odile. Tiene otra en la capilla.', ab: 'Cavar donde la tierra está removida y abrir el derrumbe' },
  { id: 'hacha', n: 'Hacha', d: 'Pesa más de lo que parece. El mango lo ha lijado alguien con mucha paciencia.', ab: 'Leña para la cabaña y el árbol caído del norte' },
  { id: 'bici', n: 'Bicicleta', d: 'Verde. Sunny le ha puesto dos frenos. Me ha visto bajar la cuesta.', ab: 'Montar (B): más rápido y cansa la mitad' },
  { id: 'ganzuas', n: 'Ganzúas', d: 'De Rox. Eran de su primer marido.', ab: 'Abrir cerraduras viejas' },
  { id: 'cizalla', n: 'Cizalla', d: 'Sunny la llama la Señorita. Corta lo que le pongas.', ab: 'Abrir la verja de Radio Merrow' },
  { id: 'coche', n: 'El coche de mi madre', d: 'Verde, de tres marchas. El asiento está puesto para alguien más bajo.', ab: 'Conducir. Gasta gasolina; los surtidores están en La Curva' },
  { id: 'inglesa', n: 'Llave inglesa', d: 'De Clara. Lleva marcadas las iniciales del hotel.', ab: 'Generadores, calderas y norias' },
  { id: 'walkie', n: 'Walkie-talkie', d: 'El otro lo tiene Vera. A veces lo enciende y no dice nada.', ab: 'Que venga alguien cuando no puedes más' },
  { id: 'lancha', n: 'La «Perdón»', d: 'La lancha de Sunny. El nombre ya venía puesto.', ab: 'Cruzar la bahía: embarcadero, playa y faro' },
];
export const TMAP = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

// ---------- capacidades ---------- (suben usándolas; cada nivel cuesta un poco más que el anterior)
export const ATTR = {
  piernas: { n: 'Piernas', d: 'Andar, subir y correr. Más energía cada día.', ef: 'energía', niv: ['He subido la cuesta de la capilla parándome sólo dos veces.', 'He llegado al hotel sin apoyarme en ninguna farola.', 'He subido los ciento siete escalones hablando con Odile. Contestaba yo también.', 'Las botas han dejado de hacerme daño.', 'Me han preguntado por dónde se va al faro y he sabido explicarlo.', 'He llegado al Pico y todavía me quedaban ganas de volver andando.', 'Hoy le he dado la vuelta a media isla antes de comer. Nell me ha puesto dos platos.', 'He corrido bajo la lluvia desde la lonja hasta el hotel. Clara ha apuntado el charco.', 'Ya no voy contando los escalones.', 'En la ciudad cogía el autobús para tres paradas. Me he acordado hoy, en el camino del norte.'] },
  manos: { n: 'Manos', d: 'Pescar, arreglar, cavar y cortar. El trabajo cansa menos y se paga mejor.', ef: 'trabajo', niv: ['Me ha salido un callo. Se lo he enseñado a Nell y me ha dicho que ya era hora.', 'He clavado un clavo a la primera. No había nadie mirando.', 'He arreglado un grifo sin leer las instrucciones. Las había escrito yo.', 'He cambiado una junta mientras pensaba en otra cosa.', 'Sunny me ha dejado su llave buena.', 'El nudo me ha salido solo. Gus lo ha visto y no ha dicho nada.', 'Reconozco una rosca pasada por el ruido.', 'Me han pedido consejo sobre unas bisagras y me han hecho caso.', 'He encontrado en la cabaña un cajón arreglado por mi madre. Lo hacía igual que yo.', 'Hoy no se me ha roto nada.'] },
  ojo: { n: 'Ojo', d: 'Fijarse en las cosas. Se ve más lejos lo que merece la pena.', ef: 'vista', niv: ['He visto una mancha de humedad antes que Clara.', 'Benny lleva zapatos nuevos. No se lo ha dicho a nadie.', 'Ya sé qué ventanas de la plaza se encienden primero.', 'En el pasillo del segundo falta un cuadro. Se ve el rectángulo en la pared.', 'Cuando Dorian miente, toca más despacio.', 'He distinguido la lancha de Sunny por el ruido, desde la cama.', 'He sabido que iba a cambiar el tiempo por la rodilla de Nell. Se frota la izquierda.', 'He encontrado un cajón con doble fondo. Dentro había otro cajón más pequeño.', 'He visto venir la niebla diez minutos antes que el faro.', 'Mi madre dejaba las cosas a la vista, a la altura de los ojos. A la altura de los suyos.'] },
  labia: { n: 'Labia', d: 'Hablar con la gente. Los careos perdonan más y salen respuestas nuevas.', ef: 'credibilidad', niv: ['He hablado un cuarto de hora del tiempo con una señora de la lonja. Va a llover.', 'Hoy he esperado a que Vera terminase la frase. Tenía otra después.', 'Me han contado una historia entera porque me quedé callado.', 'He preguntado por un perro y me han contado un divorcio.', 'He dicho que no a otro plato de sopa y Nell no se ha enfadado.', 'Le he preguntado a Clara cómo estaba y ha contestado «bien». Le he vuelto a preguntar.', 'Me han contado un secreto. No lo voy a escribir aquí.', 'He pedido perdón el mismo día.', 'He dicho lo que pensaba en voz alta. No se ha caído nada.', 'Hoy he hecho siete preguntas. Las he contado al acostarme.'] },
};
export const NIV = (xp) => { let n = 0, s = 0; while (n < 10 && xp >= (s += 16 + n * 14)) n++; return n; };
export const FALTA = (xp) => { let n = 0, s = 0; while (n < 10) { const k = 16 + n * 14; if (xp < s + k) return (xp - s) / k; s += k; n++; } return 1; };

// ---------- peces ----------
export const FISH = [
  { id: 'sardina', n: 'Sardina', z: ['puerto', 'playa', 'cabo'], w: 10, s: [10, 22], p: 0.8, dif: 1, c: ['#4f7fa8', '#eef4f5', '#4f7fa8'], h: 0.27, d: 'Va siempre en grupo. Ésta venía la última.' },
  { id: 'jurel', n: 'Jurel', z: ['puerto', 'playa'], w: 9, s: [15, 32], p: 1.2, dif: 1, c: ['#7f9fb8', '#e9f1f2', '#e6c04a'], h: 0.36, d: 'Sirve para sopa y para que te sigan los gatos.' },
  { id: 'caballa', n: 'Caballa', z: ['puerto', 'cabo'], w: 7, s: [25, 48], p: 2, dif: 2, c: ['#3f7f8f', '#eef2ea', '#2f5f70'], h: 0.3, rayas: 1, d: 'Tira muy fuerte para lo que pesa.' },
  { id: 'abadejo', n: 'Abadejo', z: ['puerto', 'cabo'], w: 5, s: [30, 65], p: 2.8, dif: 2, c: ['#8f8a6a', '#efe9d2', '#7a7452'], h: 0.34, d: 'Los ojos no le caben en la cabeza.' },
  { id: 'bacalao', n: 'Bacalao', z: ['cabo'], w: 4, s: [45, 100], p: 4.5, dif: 3, c: ['#9a8f6b', '#efe7cf', '#7d7350'], h: 0.38, bigotes: 1, d: 'De esto vivía la isla cuando había flota.' },
  { id: 'lenguado', n: 'Lenguado', z: ['playa'], w: 4, s: [28, 60], p: 4, dif: 3, c: ['#a88a5f', '#c7a877', '#8a6e48'], f: 'plano', d: 'Se hace pasar por el fondo. He estado a punto de pisarlo.' },
  { id: 'lubina', n: 'Lubina', z: ['cabo', 'puerto'], w: 3, hr: [16, 24], s: [45, 95], p: 5.5, dif: 3, c: ['#8fa3a8', '#f1f4f2', '#7a8d92'], h: 0.3, d: 'Sale a cazar cuando se encienden las farolas.' },
  { id: 'calamar', n: 'Calamar', z: ['puerto', 'cabo'], w: 6, hr: [19, 5], s: [18, 42], p: 3.2, dif: 2, c: ['#f0dfe0', '#d99aa8', '#c77f92'], f: 'calamar', d: 'Viene a la luz de la linterna.' },
  { id: 'pulpo', n: 'Pulpo', z: ['puerto', 'playa'], w: 2.6, s: [30, 70], p: 5, dif: 3, c: ['#a8553d', '#dba58c', '#8f3f2c'], f: 'pulpo', d: 'Tiene tres corazones. Uno se le para cuando nada. Lo pone en un libro de Benny.' },
  { id: 'congrio', n: 'Congrio', z: ['cabo', 'puerto'], w: 2.4, hr: [18, 5], s: [80, 170], p: 7, dif: 4, c: ['#5f6a70', '#b9c0bd', '#454f55'], f: 'anguila', d: 'Según Gus, vive dentro del Perpetua.' },
  { id: 'fletan', n: 'Fletán', z: ['cabo'], w: 1.4, s: [90, 180], p: 14, dif: 5, c: ['#6f6a55', '#8f8a70', '#57523f'], f: 'plano', d: 'Casi no cabía en el muelle. Hubo que ponerlo de lado.' },
  { id: 'carpa', n: 'Carpa', z: ['estanque'], w: 8, s: [25, 60], p: 1.5, dif: 1, c: ['#8f8a5a', '#e2dcae', '#7a7448'], h: 0.4, d: 'No opone mucha resistencia.' },
  { id: 'trucha', n: 'Trucha', z: ['estanque'], w: 6, hr: [5, 18], s: [20, 45], p: 3, dif: 2, c: ['#8a8f5f', '#f2e9d0', '#b3543f'], h: 0.3, manchas: 1, d: 'No se sabe quién las trajo al estanque. Nell se pone colorada si le preguntas.' },
  { id: 'anguila', n: 'Anguila', z: ['estanque'], w: 3, hr: [18, 5], s: [45, 95], p: 5, dif: 4, c: ['#4a5548', '#c9bf8a', '#3a4438'], f: 'anguila', d: 'Cruza el océano para nacer y luego se queda aquí, en un charco.' },
  { id: 'lucio', n: 'Lucio', z: ['estanque'], w: 2.2, s: [50, 100], p: 7, dif: 4, c: ['#5f7350', '#dfe3bd', '#48593c'], h: 0.24, rayas: 1, d: 'Tiene los dientes hacia atrás. Sunny tardó diez minutos en sacarle el anzuelo.' },
  { id: 'alcalde', n: 'El Alcalde', z: ['estanque'], w: 1, s: [120, 150], p: 40, dif: 5, c: ['#7a6a3f', '#efe0ae', '#a8432c'], h: 0.33, manchas: 1, bigotes: 1, d: 'Vive en el coche hundido, en el asiento del conductor.' },
];
export const FISHMAP = Object.fromEntries(FISH.map((f) => [f.id, f]));
export const ZONES = { puerto: 'Puerto', playa: 'Playa de la Feria', cabo: 'Costa y faro', estanque: 'Estanque Negro' };

// ---------- comprar y cocinar ----------
export const TIENDA = ['cafe', 'bocadillo', 'hamburguesa', 'tarta', 'chocolate', 'cebo', 'tabla', 'clavos', 'pintura', 'tela', 'bujia', 'sedal', 'farol', 'nasa', 'termo', 'forro'];
export const RECETAS = [
  { id: 'asado', in: { '*pez': 1, lena: 1 } }, { id: 'revuelto', in: { setas: 2, lena: 1 } }, { id: 'compota', in: { manzana: 3, lena: 1 } }, { id: 'guiso', in: { '*pez': 2, setas: 1, lena: 2 } },
];
// La cabaña se arregla por partes. Cada parte da algo.
export const OBRAS = [
  { id: 'limpia', n: 'Limpiar y desclavar las ventanas', in: {}, st: 26, d: 'Doce años de polvo. Lo saqué a paladas, y luego con un pincel.', da: 'Se puede estar dentro' },
  { id: 'fuego', n: 'La chimenea', in: { lena: 4, chatarra: 1 }, st: 16, d: 'En el tiro de la chimenea había un nido vacío. Lo he dejado en la repisa.', da: 'Sentarse al fuego: se recupera energía' },
  { id: 'cama', n: 'Una cama', in: { tabla: 5, clavos: 1, tela: 1 }, st: 22, d: 'La hice de dos plazas. Tenía madera de sobra.', da: 'Dormir en casa: se amanece con más energía' },
  { id: 'cocina', n: 'La cocina', in: { chatarra: 3, tabla: 2, pintura: 1 }, st: 20, d: 'El fogón funciona. La primera cerilla se me apagó. La segunda también.', da: 'Cocinar con la libreta de Ada' },
  { id: 'vitrina', n: 'Las vitrinas', in: { tabla: 6, clavos: 2, pintura: 1 }, st: 22, d: 'Con cristal delante, para que no coja polvo lo que encuentro.', da: 'Exponer lo que vas encontrando' },
  { id: 'radio', n: 'La radio de Ada', in: { chatarra: 4 }, st: 14, d: 'Sólo coge una emisora, y según a qué hora.', da: 'La hora perdida dura más' },
];
// Postales de cuando la isla tenía verano; se repite la foto desde el mismo sitio, fuera de temporada.
export const POSTALES = [
  { id: 'puerto', n: 'Puerto Merrow, 1962', x: 8, z: 134, r: 6, d: 'Banderines, sombrillas y una niña con un helado más grande que su cabeza.', h: 'Los mismos amarres. Me he puesto donde estaba la niña.' },
  { id: 'noria', n: 'La noria', x: -110, z: 68, r: 8, d: 'La cola daba la vuelta a la caseta de tiro.', h: 'Sólo estaba yo. Las cestas se movían un poco con el viento.' },
  { id: 'hotel', n: 'Hotel Lasalle, completo', x: 30, z: 113, r: 5, d: 'El rótulo encendido en rojo y un botones sonriendo con los dos brazos ocupados.', h: 'En la foto sale encendida una ventana del tercero. Es la 307.' },
  { id: 'capilla', n: 'Boda en Santa Cecilia', x: 11, z: 53, r: 6, d: 'El arroz está en el aire, a la altura de los sombreros.', h: 'Soplaba viento. Han salido las hojas en el mismo sitio que el arroz.' },
  { id: 'faro', n: 'Faro de Punta Merrow', x: 138, z: 20, r: 7, d: 'Un matrimonio señala un barco. En la foto no se ve el barco.', h: 'He señalado yo también, para ver qué miraban. Desde aquí se ve la emisora.' },
  { id: 'estanque', n: 'Bañistas del estanque', x: 66, z: 1, r: 6, d: 'Ocho personas en fila, con el agua por la cintura. El último no mira a la cámara.', h: 'El pantalán, sin nadie. Al revelarla he contado las sombras. Hay una.' },
  { id: 'banos', n: 'Baños de Santa Brígida', x: -58, z: -84, r: 7, d: 'Señores con gorro de goma jugando al ajedrez con el agua al cuello.', h: 'Mucho vapor. Se oía mover una pieza.' },
  { id: 'motel', n: 'Motel Siesta, piscina climatizada', x: -72, z: 100, r: 6, d: 'Una mujer se tira del trampolín. La foto está hecha justo antes de que llegue al agua.', h: 'La piscina está vacía. He mirado de todas formas.' },
  { id: 'cima', n: 'Vista desde el Pico', x: -22, z: -46, r: 7, d: '«Desde aquí se ve todo», pone por detrás. Es la letra de mi madre.', h: 'Tenía razón. Se ve hasta la ventana de la cabaña.' },
];
export const DISCOS = [
  { id: 'd0', n: 'Medianoche', a: 'Rox Doyle', bpm: 84, k: 57, prog: 0, voz: 'vibra' }, { id: 'd1', n: 'Fuera de temporada', a: 'Orquesta Lasalle, 1961', bpm: 120, k: 60, prog: 1, voz: 'piano' },
  { id: 'd2', n: 'Un impermeable para dos', a: 'Los Mojados', bpm: 104, k: 55, prog: 2, voz: 'sax' }, { id: 'd3', n: 'Niebla', a: 'Sin intérprete', bpm: 66, k: 58, prog: 3, voz: 'vibra' },
  { id: 'd4', n: 'Fresa', a: 'Trío Quint', bpm: 76, k: 62, prog: 0, voz: 'sax' }, { id: 'd5', n: 'Nueve millas', a: 'Baptiste e hijas', bpm: 128, k: 59, prog: 2, voz: 'piano' }, { id: 'd6', n: 'Para la niña que no se duerme', a: 'Lena Marlowe', bpm: 62, k: 60, prog: 1, voz: 'piano' },
];
export const GATOS = [['Carbonilla', '#2f2c35', '#3f3b46', '#c98a35', [26.5, 110.5]], ['Señor Paul', '#5b5a62', '#8b8a92', null, [-3, 107]], ['Sopa', '#fbf6ea', '#fff', '#c97a3a', [36, 104.5]], ['Contable', '#e9e2d0', '#fff', '#5b5a62', [47, 128]], ['Difunta', '#1f1e24', '#2c2a33', null, [-14, 63]], ['Tercera', '#d0a060', '#f3e3c4', null, [-90, 103]]];
