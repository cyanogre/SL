// El caso: pistas, frases que alguien dijo y conclusiones. Todo acaba en el cuaderno.
export const PISTAS = {
  carta: { n: 'La carta 107', d: 'De mi madre. La empezó a tinta y la terminó a lápiz, la noche en que desapareció. «Uno. El lunes no voy a poder. Ven tú. Dos. Pide la 307. Está todo allí. Tres.» El matasellos es de Merrow, del 22 de septiembre de este año. Alguien la ha tenido guardada doce años.' },
  expediente: { n: 'El expediente Marlowe', d: 'Lena Marlowe, locutora. Muerta en la emisora a las 3:07 del 19 de octubre de 1974. La hora la da el reloj de la pared, «roto en el forcejeo». Única sospechosa: Ada Marsh, amiga de la víctima, desaparecida.' },
  centralita: { n: 'El parte de la centralita', d: 'De puño y letra de mi madre, 19 de octubre: «2:50. De la 101 al faro. Hablan tres minutos». A las tres menos diez estaba sentada en el hotel, no en la emisora.' },
  escuchas: { n: 'La mesa de escucha', d: 'Desde la 307 se oían todas las llamadas del hotel, y mi madre las grababa. Falta la última cinta.' },
  silencio: { n: 'La cinta del padre de Benny', d: 'Grababa la radio todas las noches. El 19 de octubre, a las tres en punto, tenía que hablar Lena. Se oye la sala, una silla que se arrastra y nadie que hable.' },
  tarjeta: { n: 'La tarjeta de la cabaña', d: 'Dorian Wells. Seguros marítimos. Estaba debajo de la mesa de la cabaña y no tenía polvo. Todo lo demás sí.' },
  registro: { n: 'El libro de registro', d: 'Habitación 204: D. Wells. Motivo de la visita: «descanso». Entró el 15 de septiembre.' },
  poliza: { n: 'La póliza del Perpetua', d: 'El pesquero se hundió el 11 de octubre de 1974 con cinco hombres. El seguro se cobró tres días después, a nombre de una sociedad: «L. y B.».' },
  tumba41: { n: 'La tumba cuarenta y uno', d: 'Sin nombre. La tierra es de octubre del 74. Todas las semanas alguien deja flores frescas, atadas con un nudo de pescador.' },
  bobinaA: { n: 'La bobina A', d: 'Lena ensayando lo que iba a decir por la radio: que el parte de «mar en calma» del 11 de octubre era falso y que se lo dieron escrito. Al fondo entra un hombre riéndose. La segunda parte está en la caja B.' },
  temperatura: { n: 'La ficha tachada', d: 'Letra de la doctora, 1974: «Temperatura compatible con muerte entre las 2:40 y las 2:55». Está tachado. Encima, a máquina: «3:07».' },
  partida: { n: 'Una partida de nacimiento', d: '«Clara, nacida el 2 de marzo de 1958. Madre: Ada Marsh. Padre: no consta.»' },
  reloj: { n: 'El reloj de la emisora', d: 'No se rompió en ningún forcejeo. Lo pararon por detrás, a mano, con una horquilla del pelo.' },
  cajaB: { n: 'La caja B', d: 'No está. El polvo de la estantería dibuja un hueco limpio: se la han llevado este mes.' },
  faro: { n: 'El diario del faro', d: '«19 oct. 1974. Niebla, 40 minutos. Al despejar se ve la barca de Harrow junto a las rocas.» Al margen: «2:50. Llama L. desde el hotel. Pregunta si hay niebla». Nadie más lo apuntó.' },
  partida2: { n: 'La partida verdadera', d: '«Clara, nacida el 2 de marzo de 1958. Madre: Lena Marlowe. Padre: Victor Lasalle.» Mi madre dijo que era suya para que Lena no perdiera el trabajo.' },
  copas: { n: 'Dos copas', d: 'En la mesa de Victor. La suya, con sus huellas y un resto de aguardiente de ciruela. La otra, fregada, sin ninguna. Huele a jabón.' },
  manifiesto: { n: 'Los papeles de la bodega', d: 'Diez años de cajas que nunca pasaron por la aduana. Cada entrega lleva dos iniciales: V. L. y A. B. La letra es redonda, muy clara.' },
  petaca: { n: 'La petaca del capitán', d: 'Me la dio en el barco, el primer día. Aguardiente de ciruela. «El aguardiente lo hago yo. No hay otro en toda la isla.»' },
  amarre: { n: 'El libro de amarres', d: '«Del 18 al 20 de octubre de 1974: ferry amarrado en Merrow por avería.» Firmado: A. Bell. Tres renglones más abajo: «Lunes 21: A. Marsh, ida. Pagado. No se presentó».' },
};
// qué demuestra cada pista: p quién, l dónde, o qué, h cuándo (los colores de claves.js)
const PRUEBA = { carta: 'l', expediente: 'h', centralita: 'l', escuchas: 'l', silencio: 'h', tarjeta: 'l', registro: 'h', poliza: 'p', tumba41: 'o', bobinaA: 'o', temperatura: 'h', partida: 'p', reloj: 'h', cajaB: 'o', faro: 'lh', partida2: 'p', copas: 'o', manifiesto: 'p', petaca: 'o', amarre: 'l' };
for (const k in PISTAS) PISTAS[k].c = PRUEBA[k];
export const DICHOS = {
  bell1: { t: 'Me pilló en el continente, durmiendo como un bendito.', q: 'bell', c: 'en el ferry' },
  bell2: { t: 'Cuarenta minutos, ni uno más. Para cuando se levantó, faltaban las dos.', q: 'bell', c: 'en el ferry' },
  clara1: { t: 'La 307 está cerrada desde 1974. No hay llave.', q: 'clara', c: 'en recepción' },
  nell1: { t: 'Ayer mismo me peleé yo con Clara. ¿Tú también te has creído que la mató?', q: 'nell', c: 'en la cocina' },
  rox1: { t: 'Oí a Victor discutir con el camarero. Que a su cuenta no, que lo apuntara a la de su socio.', q: 'rox', c: 'en la barra' },
  iris1: { t: 'Las tres y siete. Copié la hora del reloj de la pared.', q: 'iris', c: 'en la clínica' },
  gus1: { t: 'En este puerto, el que más ayuda es el que más debe.', q: 'gus', c: 'en el muelle' },
  vivian1: { t: 'Estaba cerrado por dentro. Se oían dos copas y a un hombre riéndose.', q: 'vivian', c: 'en voz baja' },
  victor1: { t: 'La cara no la veo. La risa sí. Se reía en la escalera de la bodega y yo ya sabía que había venido.', q: 'lasalle', c: 'en su despacho' },
};
export const HILOS = {
  inocente: 'A las tres menos diez mi madre estaba en la centralita del hotel. A esa hora Lena ya se estaba muriendo, en la otra punta de la isla. No fue ella.',
  hora: 'Mi madre paró el reloj a propósito, en las tres y siete. Tres, cero, siete. Era el número de una habitación.',
  clara: 'Clara es hija de Lena y de Victor. No somos hermanos. Mi madre mintió por una amiga, y yo era el único que podía estropearlo.',
  continente: 'El capitán dijo que aquella noche estaba en el continente. Pero sabía cuánto duró la niebla, y en el continente no hubo.',
  socio: 'L. y B. Lasalle y Bell. El hombre del aguardiente de ciruela.',
};
// la carta que trae a Leo a la isla
export const CARTA107 = { t: ['Leo: ésta no la voy a echar al buzón. Es para ensayar lo del lunes. Ya tengo el billete.', 'Buenos días, Leo. __Soy mamá.__ Soy mamá. ¿Me dejas pasar?', 'Me dices que te explique por qué me fui o que no te escriba más. Me fui por el sueldo. En cuanto tuve casa te traje conmigo. Tenías siete años. Nos duró dos semanas.', 'Un día, en la cocina del hotel, me hiciste una pregunta con la boca llena. A la mañana siguiente te subí al barco. Tu abuela te diría que dabas guerra. No dabas ninguna. Es que habías acertado.', '¿Te acuerdas de qué era? Te debo la respuesta desde entonces. A partir de esta noche, a las tres, ya te la puedo dar.', '|Uno. El lunes no voy a poder. Ven tú.', '|Dos. Pide la 307. Está todo allí.', '|Tres.'], c: '<span>107</span><span>Viernes, 18 de octubre de 1974</span>' };
