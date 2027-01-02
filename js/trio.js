// Eddie Pym, taxista; Maud Ames, once años y una oficina; Toby, nueve años y una emisora hecha con un embudo.
// Aquí está lo suyo: cómo se les conoce, de qué hablan y qué les pasa. Maud y Toby son niños: con ellos sólo hay juego y cariño.
import * as audio from './audio.js';
const sfx = audio.sfx, PI = Math.PI, emitido = (g) => g.S.flags.emitido;
export const TAXI = [33.2, 117.2, PI / 2], PARADA_TAXI = [32.6, 118.7, 0.15], OFICINA = [27.6, 131.6];
const hoy = (g, id, n) => { g.S.rel[id].hoy = g.S.day; g.trato(id, n); };

// ---------- presentaciones ----------
// c: la cámara y los actores · k: las ayudas de entradas.js
export const ESCENA3 = {
  // detrás de un mostrador que no es suyo, comiéndose un desayuno que tampoco
  async eddie(c, g, { q, en, leo, va }, { oculta, descubre }) {
    const P = g.player; await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ eddie: en(-4.8, -2.4, 0, { pose: { look: [0.1, 0.34], arms: [-0.5, -0.1, -0.9, 0, -1.25, -0.12, -1.7, 0, 0.6, 1.1] } }) }); leo(-0.6, 1.9, PI + 0.5); oculta(g, 'eddie', 'El de la chaqueta verde'); c.corta((t) => [...q(-2.0 - t * 0.02, 1.62, 1.0), ...q(-4.7, 1.15, -2.2)]); await c.pausa(0.9);
      await c.voz(['Detrás del mostrador no estaba Clara. Había un hombre con una chaqueta verde de conductor, el libro de registro abierto y una tostada en la boca.']); await va(-4.5, -0.6, 1.5); P.yaw = PI; sfx('timbre'); await c.pausa(0.5); A.eddie.pose = { look: [0, 0.05], arms: [null, 0, 0, 0, -0.9, -0.1, -1.5, 0, 0, 1] }; c.corta((t) => [...q(-3.6 - t * 0.012, 1.58, 0.25), ...q(-4.8, 1.38, -2.35)]); await c.pausa(0.5);
      await c.habla('eddie', `
        ^a¡Buenos días! Bienvenido al Hotel Lasalle. ^n¿Tenía reserva?
        - Duermo aquí.
        ^aEntonces la tiene. ^p¿Desea desayunar?
        - Se lo está comiendo usted.
        ~ Miró la tostada. Al lado del plato había un papel. *«306. CALIENTE.»*
        ^nLa estaba comprobando.
        ~ Yo conocía aquella voz. La había tenido dos horas y media sentada en mi sofá.
        - Meridian.
        ^p¿Cómo dice?
        - Enciclopedia Meridian. Doce tomos, lomo de piel. Abril del setenta y nueve.
        ~ Dejó de masticar.`); sfx('clac'); c.corta((t) => [...q(-4.35 - t * 0.008, 1.55, -0.95), ...q(-4.8, 1.46, -2.38)]); await c.pausa(0.8);
      await c.habla('eddie', `
        ^sNo.
        - Faltaba el siete.
        ^e¡Porque eran once! ¡Yo dije once!
        - Dijo doce.
        ~ Se lo pensó. Lo pensó en serio, con la tostada en alto.
        ^iSí que suena a mí.
        ? Quiero mi tomo siete | a
        ? Me costó ciento cuarenta dólares | b
        =a
        ^p¿Qué iba en el siete?
        - De «Isla» a «Ladrón».
        ~ Apretó los labios. Aguantó bastante.
        ^rPerdone. ^aPerdone, es que está muy bien.
        =b
        ^sCiento cuarenta. ^n¿Y los pagó?
        - En tres plazos.
        ^gVaya. ^iA mí me parecía carísima.
        ==
        ^p¿Y ha venido usted hasta aquí por un libro?
        - No.
        ~ Soltó el aire que llevaba guardando desde la palabra «Meridian».`); descubre(g, 'eddie'); g.presenta('eddie'); void g.ui.rotulo('eddie'); await c.pausa(1.2); g.musica = 'bar';
      await c.habla('eddie', `
        ^aEntonces somos amigos. Eddie Pym. ^nTaxista. Lo otro lo dejé.
        - ¿Todo?
        ^hCasi todo lo otro.
        ~ Me dio la mano por encima del mostrador. Cuando la retiró, llevaba mi reloj. Lo miró, me miró a mí y me lo volvió a abrochar.
        ^iPerdón. ^nEs la costumbre. Como el que se muerde las uñas.
        ~ [Una voz desde la escalera] Eddie. Sal de mi mostrador.
        ~ Clara no había levantado la voz. Él ya estaba del otro lado, con la tostada.
        ^aMe iba, jefa. ^cOiga. Lo de la enciclopedia, a la agente Quint no hace falta contárselo. A cambio, la primera carrera se la dejo gratis.
        - ¿Adónde?
        ^nEn esta isla hay una carretera. ^hAdonde quiera, mientras esté en la carretera.
        ~ Ya en la puerta se volvió.
        ^p¿En serio le faltaba justo ése?
        - Siete años llevo sin saber lo que es una isla.
        ^rPues ha venido usted a buen sitio, jefe.`);
    });
  },
  async maud(c, g, K, { oculta, descubre }) {
    const P = g.player, [x, z] = OFICINA, y = g.G.col.ground(x, z + 1.2, 5, 1); await c.rueda(async () => {
      g.musica = 'nada'; const A = c.pone({ maud: { x, z: z - 0.72, yaw: 0, pose: { look: [0, 0.4], arms: [-0.5, -0.1, -0.95, 0, -0.62, -0.1, -1.0, 0, 0.5, 0.9] } } }); P.pos.set(x, y, z + 1.15); P.yaw = P.p.yaw = PI; P.speed = 0; oculta(g, 'maud', 'La niña del tampón'); c.corta((t) => [x + 1.6 - t * 0.015, y + 1.35, z + 1.9, x - 0.1, y + 0.95, z - 0.5]); await c.pausa(0.7); sfx('stamp'); await c.pausa(0.5); sfx('stamp'); await c.pausa(0.4);
      await c.voz(['Alguien había puesto una tabla encima de dos cajas de pescado. En un cartón decía OFICINA, y debajo, más pequeño, HAY QUE HACER COLA. No había nadie. Me puse en la cola.']);
      await c.habla('maud', `
        ^nEl siguiente.
        ~ Miré hacia atrás por si acaso.
        - Yo.
        ^n¿Nombre?
        - Leo Marsh.
        ~ Lo escribió. Le costó más el Leo que el Marsh.
        ^n¿Motivo?
        - Ninguno. Pasaba por aquí.
        ~ Mojó el sello, sopló y lo estampó. *«SIN MOTIVO.»*
        ^nCinco centavos.
        - ¿Por qué?
        ^nPor ésa. Las preguntas son a cinco centavos.
        ~ Busqué una moneda.`); if (g.S.money >= 0.05) g.dinero(-0.05); sfx('coin'); A.maud.pose = null; descubre(g, 'maud'); g.presenta('maud'); void g.ui.rotulo('maud'); await c.pausa(1);
      await c.habla('maud', `
        ^nMaud Ames. Directora. ^pSe buscan cosas perdidas. Cosas, a cinco. Personas, a diez. Perros, gratis.
        - ¿Y si no las encuentras?
        ^nEntonces se devuelve. Una cosa que no pasó no se cobra.
        ? Estoy buscando a mi madre | a
        ? ¿Desde cuándo tienes esto? | b
        =a
        ~ Mojó el sello. No lo usó.
        ^p¿Desde cuándo está perdida?
        - Desde 1974.
        ^sYo no había nacido. ^nLa pongo arriba del todo, entonces.
        =b
        ^nDesde que se puso malo mi abuelo. ^tEn casa hay que hablar bajito. ^nAquí se puede dar golpes.
        ~ Dio uno, para que lo viera.
        ==
        ~ Me arrancó un recibo. Ponía la fecha, la hora y «Señor triste. Ha pagado».`);
    });
  },
  async toby(c, g, K, { oculta, descubre }) {
    const P = g.player, n = g.vec.list.toby, x = n.pos.x, z = n.pos.z, a = n.p.yaw, sx = Math.sin(a), cz = Math.cos(a), y = g.G.col.ground(x, z, n.pos.y + 1, 1); await c.rueda(async () => {
      const A = c.pone({ toby: { x, z, yaw: a, pose: { look: [0, -0.1] } } }); P.pos.set(x + sx * 1.35, y, z + cz * 1.35); P.yaw = P.p.yaw = a + PI; P.speed = 0; oculta(g, 'toby', 'Un embudo'); c.corta((t) => [x + sx * 1.6 + cz * (1.7 - t * 0.01), y + 1.3, z + cz * 1.6 - sx * 1.7, x + sx * 0.3, y + 1.0, z + cz * 0.3]); await c.pausa(0.5); sfx('acople', 0.5); await c.pausa(0.5);
      await c.habla('toby', `
        ^r¡Atención, atención! ¡Aquí Radio Embudo! ¡Ha aparecido un señor!
        - Hola.
        ^n¡El señor dice hola!
        ~ Hablaba por un embudo de cocina atado con cuerda. Los auriculares no estaban enchufados a nada. El cable le colgaba por la espalda como una cola.
        ^pSeñor, ¿es usted peligroso?
        - Creo que no.
        ^n¡Cree que no!
        ? ¿Quién te escucha? | a
        ? ¿Puedo saludar? | b
        =a
        ^aSeis. ^nMi hermano, Nell, la señorita Sunny, dos gatos y uno que no quiere que se sepa.
        =b
        ~ Me puso el embudo delante. Olía a aceite.
        - Hola, abuela.
        ^p¿Le oye?
        - Está en el continente.
        ^nPues hable más fuerte.
        * rel toby 2
        ==`); descubre(g, 'toby'); g.presenta('toby'); void g.ui.rotulo('toby'); await c.pausa(1);
      await c.habla('toby', `
        ^aSoy Toby. ^nMi hermano es Hugo, el del bar. Yo soy el importante.
        ~ Se pegó el embudo a la boca otra vez.
        ^n¡Y ahora, el tiempo! ^pHace frío. ^a¡Y ahora, música!
        ~ Silbó cuatro notas. Yo las conocía. No supe de qué.
        - ¿Dónde has aprendido eso?
        ^nSuena por la noche. ^hCuando no suena nada.`);
    });
  },
};
export const AQUI3 = {
  eddie: { sala: 'hotel', si: (g) => g.S.day >= 2 && !!g.S.inv.llave306 }, maud: { sala: null, si: () => true }, toby: { sala: null, si: () => true },
};
export const AJENO3 = {
  eddie: ['~ Un hombre de chaqueta verde sacaba brillo a un taxi amarillo con la manga. Al verme se agachó detrás de la rueda.', '~ El del taxi se había subido el periódico hasta los ojos. Lo tenía del revés.'],
  maud: ['~ Una niña con abrigo de marinero comía sola, muy recta. Cuando terminó, firmó la cuenta.'], toby: ['~ Un niño pelirrojo le explicaba algo a un gato por un embudo.'],
};

// ---------- saludos y charla ----------
export const SALUDO3 = {
  eddie: ['¡Jefe! ¿Libre? Yo siempre.', 'No he sido yo. Ah, hola.', '¿Le falta algo de los bolsillos? Por preguntar.', 'Hoy he hecho tres carreras. Dos eran yo, que se me había olvidado el almuerzo.', 'Si le preguntan, yo estaba con usted.', 'Camine, camine. Luego dicen que no hago descuentos.'],
  maud: ['El siguiente.', 'Hoy hay cola. Soy yo.', 'Eso es una pregunta. Cinco centavos.', 'Firme aquí. No, aquí.', 'Su caso sigue arriba del todo.'],
  toby: ['¡Noticia! ¡Ha vuelto el señor!', '¡Silencio, que estoy en directo!', '¿Me ha oído? ¡He dicho su nombre!', 'Hoy tengo siete. Ha venido otro gato.', '¡Cambio! Ahora le toca decir «corto».'],
};
const R = (t, en) => ({ t, rep: 1, en });
export const CHARLA3 = {
  eddie: [
    { t: `
      ^n¿Ve a ése? ^cEl del abrigo de camello. Lo llevo todas las semanas a la noria. Se sienta, mira el agua y vuelve. ^pMe paga la espera.
      - ¿Y qué hace allí?
      ^nEso mismo le pregunté yo.
      - ¿Qué le contestó?
      ^hQue le saliera lo mismo la vuelta.` },
    { t: `
      ^p¿Le puedo decir una cosa? Llevo tres años conduciendo por aquí y a mí no me cuenta nada nadie. ^nUsted lleva cuatro días y le han llorado ya dos personas.
      - Será la cara.
      ^nEs la cara. ^pTiene usted cara de que se va a ir. ^tLa gente le cuenta las cosas a quien se va a ir.
      ~ Se quedó mirando el contador. Estaba apagado.
      ^aA mí me ven cara de quedarme. ^hY mire que lo intento.` },
    { t: `
      - ¿Cuánto dura una enciclopedia puerta a puerta?
      ^nDos años. ^aEra bueno, ¿eh? Le vendí una a un señor que no tenía estanterías. ^nLe vendí también las estanterías.
      - ¿Y por qué lo dejó?
      ~ Le dio vueltas a la medalla de la cadena.
      ^tUna señora de Bangor. Abrió la puerta y me preguntó si había comido. ^nMe puso un plato. Yo llevaba el contrato en la mano. ^iSalí de allí, me subí al primer ferry y vomité. Por el ferry. ^pCreo.` },
    { c: 2, t: `
      ^nLa agente Quint me ha puesto otra. ^p«Estacionar con actitud.»
      - Eso no existe.
      ^aYa existe. ^lLo ha escrito ella.` },
    { c: 3, t: `
      ^cJefe. ¿Usted y la pelirroja…?
      - No.
      ^c¿Y la de los guantes?
      - Tampoco.
      ^sHombre. ^aEntonces es que no se ha enterado usted.
      - ¿De qué?
      ^rNada, nada. ^nYa se lo dirán. Yo me lo pasaría muy bien siendo usted un martes.` },
    { c: 4, t: `
      ~ Eddie estaba sentado en el capó, comiéndose un bocadillo. Lo partió por la mitad antes de que yo llegara.
      ^nEl suyo es el que tiene la aceituna.
      - ¿Y si no hubiera venido?
      ^hMe comía los dos. Pero el suyo, con remordimientos.` },
    { c: 4, c2: 5, pri: 1, t: `
      ^a¡Anoche, jefe! ¡Tenía que haber venido! Conté lo de Victor en el Medianoche. ^n«Mi socio, mi socio», y un barco, y una mujer con una rebeca. ^rHice el bastón con un taco de billar.
      - ¿Se lo contó él?
      ^nMe lo cuenta todo cuando lo llevo a la clínica. Al bajar ya no se acuerda de habérmelo contado. ^pPero de lo otro cada día se acuerda de un poco más.
      - ¿Quién estaba en el bar?
      ^a¡Todo el mundo! Gus se fue antes del final. Dorian me invitó a una copa. El capitán, a dos. ^hEse hombre ríe poco, pero paga.
      ~ Se le fue apagando la sonrisa. No sabía por qué. Yo tampoco.` },
    { c: 7, pri: 1, si: emitido, t: `
      ^nLa noche de la radio me quedé en el coche hasta que se hizo de día. ^tLuego di una vuelta a la isla. Solo. Las luces apagadas no, ¿eh? Encendidas.
      - ¿Por qué?
      ^pPor si alguien tenía que ir a algún sitio. ^gNo subió nadie. Pero me saludaron en todas las casas.` },
    R('^a¡Jefe! ^pNo mire ahora, pero le está mirando una señora. ^nYa puede mirar. ^hSe ha ido.'), R('^n¿Sabe qué es lo malo de ser el único taxi? ^pQue si te pierdes no puedes llamar a otro.'), R('^oHoy no tengo ganas de hablar. ^nAyer, en cambio. ^a¡Ayer tenía que haber venido!'),
  ],
  maud: [
    { t: `
      ~ Maud tenía una lista. Me la enseñó tapando los nombres con el brazo.
      ^nEsta semana: un guante izquierdo, un canario, una receta y las ganas.
      - ¿Las ganas de qué?
      ^nNo lo puso. ^pHe mirado en la playa.` },
    { t: `
      ^n¿Usted sabe hacer la firma con los ojos cerrados?
      - No lo he probado nunca.
      ~ Me pasó el lápiz. Salió un garabato.
      ^nIgual que la de mi abuelo ahora. ^pÉl los tiene abiertos.
      ~ Le puso el sello encima. *«VÁLIDO.»*` },
    { c: 2, t: `
      ^n«Director» se escribe igual que «directora», pero con prisa.
      - ¿Quién dice eso?
      ^nYo. Está escrito.` },
    { c: 3, si: (g) => g.S.rel.toby?.met, t: `
      ^eToby ha dicho por el embudo que tengo una oficina «de mentira».
      - ¿Y es verdad?
      ^nEso son cinco centavos. ^pLe he puesto una multa. Me la ha pagado con un botón. ^iEl botón es bueno.` },
    { c: 5, t: `
      ^nMi abuelo me cuenta siempre lo mismo. Que él ataba el ferry. ^pQue la noche de la niebla también lo ató.
      - ¿Y qué más?
      ^nQue en la avería no hubo avería. ^pNo sé qué quiere decir. Se lo he apuntado sin sello. No me lo ha demostrado.` },
    R('^nHoy cierro antes. ^pTengo dentista. ^hEs mentira, pero queda muy bien.'), R('^nTome. ^pUn recibo. De ayer, que se me olvidó.'),
  ],
  toby: [
    { t: `
      ^n¿Cuál es su palabra favorita? Es para el concurso.
      - No lo he pensado.
      ^a¡Ha dicho «pensado»! ^r¡Es la del premio!
      ~ El premio era una tuerca. Estaba caliente, de llevarla en la mano.` },
    { t: `
      ^eMi hermano dice que no puedo decir «murió» por la radio.
      - ¿Quién se ha muerto?
      ^nUna medusa. ^pHe dicho que se ha ido a vivir a la arena.` },
    { c: 2, t: `
      ^c¿Le digo un secreto? Hay un señor que sale de noche con un farol. ^nYo le saludo desde la ventana.
      - ¿Y él?
      ^nÉl también. ^aSe quita la gorra. Debajo tiene cara, ¿eh? Hugo dice que no, pero es que Hugo mira mal.` },
    { c: 3, t: `
      ^p¿A usted le daban miedo las cosas?
      - Me siguen dando.
      ^s¿Cuáles?
      - Los teléfonos.
      ~ Lo pensó muy serio.
      ^nA mí me daba miedo el pasillo. Ahora entro hablando. ^aSi vas hablando, parece que sois dos.` },
    { c: 4, si: (g) => g.S.rel.eddie?.met, t: `
      ^r¡Eddie me deja decir «taxi libre» por el embudo! ¡Me da un centavo por cada vez!
      - ¿Cuántas veces lo dices?
      ^nCien. ^iPero me da un centavo.` },
    R('^nEl parte del mar. ^pEl mar está. ^a¡Cambio!'), R('^a¡Noticia de última hora! ^pHoy hay sopa. ^n¡Cambio y corto!'),
  ],
};
export const AUN3 = { eddie: ['^nAquí no, jefe. ^cEn el taxi, con las ventanillas subidas.'], maud: ['^nEso, en la oficina. ^pAquí no tengo el sello.'], toby: ['^nAhora no puedo. ^a¡Estoy buscando noticias!'] };
export const INI3 = {}, PASO3 = { 'e1.0': 'poli' };

// ---------- lo que les pasa ----------
const CASO = {
  nell: { o: 'el dedal', t: `
    ~ Nell estaba de espaldas, pelando zanahorias. El bolsillo del delantal quedaba justo a la altura de mi mano.
    - Nell, ¿qué lleva hoy la sopa?
    ^nLo de siempre, hijo.
    ~ Metí el dedal. Ella siguió pelando.
    ^nEse chico come fatal. ^pDile que los martes hago albóndigas.
    - ¿Qué chico?
    ^hNinguno. ^nYo no he notado nada.` },
  benny: { o: 'las gafas de repuesto', t: `
    ~ Benny llevaba tres años convencido de que las gafas se las había llevado el Gobierno.
    - Oiga, ¿eso de ahí fuera es un helicóptero?
    ^s¿¡Dónde!?
    ~ Las dejé en el estante, entre dos latas de tomate. Cuando volvió a entrar las vio. Se quedó blanco.
    ^zLas han devuelto. ^wLeo. ^n¡Saben que lo sé!
    ~ Le pregunté si eso era bueno.
    ^aEs buenísimo. ^eEs horrible.` },
  gus: { o: 'la navaja', t: `
    ~ Gus tenía la caja de los aparejos abierta. Me agaché como si fuera a atarme el zapato.
    ^nEl otro lado.
    - ¿Cómo?
    ^nLa navaja va en el otro lado.
    ~ La cambié de sitio. Gus no apartó los ojos del corcho.
    ^pEl del taxi me llevó al médico el invierno pasado. Tres veces. ^nYo le dejo la caja abierta.` },
};
export const VIDAS5 = {
  eddie: [
    { id: 'e1', n: 'Estacionar con actitud', c: 1, p: 0, pts: 6, si: (g) => g.S.rel.vera?.met, falta: 'Primero tengo que conocer a la policía.', ini: `
        ^cJefe. Usted escribe, ¿no? Papeles y eso.
        - Manuales.
        ^aMe vale. ^nTengo once multas. ^pLa agente Quint dice que a la doce me quita el coche.
        - ¿Y qué quiere que haga yo?
        ^nIr a verla y poner esa cara.
        - ¿Qué cara?
        ^aÉsa. ^nParece que trae usted una mala noticia y que le da pena darla.
        ? A ver esas multas | si
        ? Hoy no me da la cara para tanto | no`, pasos: [
      { t: 'Hablar con Vera de las multas de Eddie', d: 'En la comisaría', en: { npc: 'vera' }, h: [7.5, 20], esp: 'Por el día, en la comisaría.', run: async (g) => { await g.di('vera', `
        - Vengo por lo de Eddie Pym.
        ^n¿Qué le ha robado?
        - Nada. Bueno, una tostada.
        ~ Vera sacó una carpeta. Era más gorda que la de mi madre.
        ^n«Estacionar encima de una boca de riego.» «Estacionar encima de la misma boca de riego, diciendo que era otra.» ^p«Circular con una oveja en el asiento delantero.»
        - ¿Sin cinturón?
        ^nEl cinturón lo llevaba la oveja.
        ~ Pasó la hoja con demasiado cuidado.
        ^nLéalas. Ninguna se repite. ^pEs la única persona de esta isla que me obliga a pensar.
        ? A lo mejor lo hace por eso | a
        ? ¿Y si lo paga trabajando? | b
        =a
        ^p¿Por qué?
        - Porque usted le escribe.
        ~ Cerró la carpeta. Tardó en soltar la goma.
        =b
        ^nNo tiene oficio conocido.
        - Tiene un coche. Y en la clínica hace falta alguien que lleve a los viejos.
        ==
        ^nEl señor Ames vive en lo alto de la cuesta y tiene consulta los martes. ^eQue lo lleve él. Once martes. ^nGratis. Y sin oveja.
        ~ Firmó el papel. En el margen, sin que se lo pidiera nadie, añadió «y que lo ayude a subir los escalones».`); hoy(g, 'vera', 1); } },
      { t: 'Darle a Eddie la sentencia', d: 'En la parada del taxi, delante del hotel', en: { npc: 'eddie' }, h: [9, 23], esp: 'De día, en la parada del taxi.', run: async (g) => { await g.di('eddie', `
        ~ La leyó dos veces. La segunda, moviendo los labios.
        ^sOnce martes. ^p¿Y las multas?
        - Me ha dicho que las puede tirar.
        ~ No dijo nada. Abrió la guantera para guardar el papel. Dentro había un taco atado con una goma. Estaban todas, por orden de fecha. Las había alisado.
        - Eddie.
        ^iNo me mire así. ^nEs que a mí no me escribe nadie más.
        ~ Puso la sentencia la primera. Arrancó el motor para hacer ruido y lo volvió a parar.
        ^aBueno. ^nPues ya soy del ayuntamiento, jefe. ^p¿Usted cree que me darán una gorra?
        * rel eddie 2`); g.avanza(0.3); } },
    ], fin: (g) => { g.trama.tras = 'e5'; } },
    { id: 'e5', n: 'Adonde quiera ir', c: 1, p: 0, pts: 8, prisa: 1, suelta: 1, si: (g) => g.S.done.includes('e1'), falta: 'Eddie todavía tiene que arreglar lo de las multas.', ini: `
        ~ Eddie limpió el retrovisor con el aliento y la manga. Me miró por él.
        ^nJefe. ^pLleva usted medio año con esa cara.
        - Llevo días.
        ^nPues la cara es de medio año. ^cSuba. ^aInvita la casa.
        - ¿Adónde?
        ^hEso me lo tiene que decir usted.
        ? Subir al taxi | si
        ? Otro día, Eddie | no`, pasos: [
      { t: 'Subir al taxi de Eddie', d: 'En la parada del taxi, delante del hotel', en: { npc: 'eddie' }, libre: 1, sitio: { eddie: [32.6, 118.7, 0.15] }, run: async (g) => { await g.trio.parada(); await g.conversa(() => g.di('eddie', `
        ~ Me abrió la puerta con una reverencia. El asiento olía a pino y a tabaco de otra persona.
        ^nCinturón, jefe.
        - Está roto.
        ^hPor eso se lo digo. ^pPara que lo agarre con la mano.`), 'eddie'); await g.trio.numero(); await g.conversa(() => g.di('eddie', `
        ~ La plaza estaba donde siempre. El motor no había llegado a arrancar. El taxímetro marcaba tres dólares con siete.
        - Eddie. No nos hemos movido.
        ^c¿No? ^pPues se ha despeinado usted mucho para estar quieto.
        ~ Me pasé la mano por el pelo. Me cayó en la rodilla un papelito de color, recortado a mano.
        - Ese foco. El del final.
        ^nQué foco.
        - El de la silla. No había nadie.
        ~ Eddie apagó la luz del cartel. Tardó un momento en quitar el dedo del interruptor.
        ^sÉse no lo puse yo, jefe.
        ? ¿Quién falta, Eddie? | a
        ? Cóbrese | b
        =a
        ^tUno hace la lista de quién ha venido. ^pY siempre sobra una silla. ^nEn este pueblo llevamos años sin decir de quién es.
        =b
        ^nTres con siete. ^pNo, guárdeselo. ^tPor ese precio, aquí, a la gente se le quitan las ganas de cantar.
        ==
        ~ Me guardé el papelito en el bolsillo del abrigo. Abroché el botón que quedaba.
        * rel eddie 3`), 'eddie'); g.S.flags.numero = 1; g.avanza(0.5); g.save(); } },
    ] },
    { id: 'e2', n: 'Robar al revés', c: 3, p: 6, pts: 7, si: (g) => ['nell', 'benny', 'gus'].every((k) => g.S.rel[k]?.met), falta: 'Eddie tiene algo en el maletero. Todavía no conozco a la gente que hace falta.', ini: `
        ~ Eddie abrió el maletero y lo cerró otra vez. Miró a los dos lados y lo volvió a abrir.
        ^cHay una caja de zapatos. No se asuste.
        ~ Dentro había un dedal, un silbato, una navaja, tres mecheros, unas gafas y el pomo de una puerta.
        - ¿Todo esto lo ha robado usted?
        ^n«Robar» es cuando lo quieres para algo. ^iEsto se me queda en la mano. Llego a casa y está ahí.
        - ¿Y el pomo?
        ^tEse día estaba nervioso.
        ~ Cerró la caja con los dos brazos, como si tuviera frío.
        ^nLo quiero devolver. ^pPero si se enteran, tendrán que mirarme de otra manera. Y a mí me gusta cómo me miran. ^hTirando a mal, pero con confianza.
        ? Lo hacemos sin que se enteren | si
        ? Necesito pensármelo | no`, pasos: [
      { t: 'Devolver las cosas sin que se note', d: 'El dedal de Nell, las gafas de Benny, la navaja de Gus', n: 3, en: { npcs: ['nell', 'benny', 'gus'] }, h: [7, 21], esp: 'De día, cuando estén entretenidos.', lista: (g, s) => [['nell', 'Nell: el dedal'], ['benny', 'Benny: las gafas de repuesto'], ['gus', 'Gus: la navaja']].map(([k, t]) => [t, !!s.d[k]]), run: async (g, k) => { await g.di(k, CASO[k].t); sfx('clac'); hoy(g, k, 1); } },
      { t: 'Contarle a Eddie cómo ha ido', d: 'En la parada del taxi', en: { npc: 'eddie' }, h: [9, 23], esp: 'De día, en la parada del taxi.', run: async (g) => { await g.di('eddie', `
        ^c¿Se han dado cuenta?
        ~ Podía decirle que no. Tenía delante una cara que llevaba toda la mañana esperando que le dijera que no.
        ? Lo saben desde siempre | a
        ? Nell hace albóndigas los martes | b
        =a
        - Lo sabían. Todos. Desde el principio.
        =b
        - Nell dice que los martes hace albóndigas. Que comes fatal.
        ==
        ^s…
        - Gus deja la caja abierta a propósito. Y Nell se guarda el dedal en el bolsillo de fuera. En el de dentro lleva las tijeras.
        ~ Eddie se sentó en el bordillo. Se le había soltado el mechón y no se lo apartó.
        ^wPara que no me cortara.
        - Supongo.
        ~ Estuvimos un rato mirando pasar un coche. Era el mismo coche dos veces.
        ^k¿Sabe lo peor, jefe? ^tQue creía que era buenísimo.
        ~ Se rió, y luego ya no era risa. Le pasé el pañuelo. Me lo devolvió. También me devolvió la cartera.
        ^iEra la última. ^gLo juro.
        * rel eddie 3`); g.avanza(0.5); } },
    ] },
    { id: 'e3', n: 'Hice hasta la voz', c: 7, p: 12, pts: 8, si: (g) => !emitido(g), falta: 'Ya no está en la parada. Está dando vueltas.', ini: `
        ~ El taxi tenía el motor apagado y los cristales empañados. En el asiento de atrás había una maleta.
        ^nSuba si quiere. ^tNo vamos a ningún sitio.
        - ¿Se marcha?
        ~ Había puesto las dos manos en el volante.
        ^tHace tres semanas traje a Victor de la clínica. Iba muy despejado. Me contó que había vuelto a acordarse. De una mujer, de un barco, de «mi socio». ^nEra una historia buenísima, jefe.
        - Eddie.
        ^kLa conté esa noche en el Medianoche. Con la barra llena. ^wHice hasta la voz.
        ? ¿Quién estaba? | a
        ? No dijiste nada con mala intención | b
        =a
        ^tTodo el mundo. ^nÉsa es la cosa. Estaba todo el mundo. Me aplaudieron.
        =b
        ^eYa. ^tLa intención la tenía estupenda.
        ==
        ^xAlguien de los que se reían dejó de reírse. Y yo no lo vi, porque estaba mirando a los que se reían.
        ~ Me dio las llaves del coche.
        ^nEs del depósito para arriba. El embrague va duro. ^tCuídemelo.
        ? Dame un día antes de irte | si
        ? Ahora no sé qué decirte | no`, pasos: [
      { t: 'Buscar a Eddie antes de que salga el ferry', d: 'Al final del pantalán, con la maleta', en: { npc: 'eddie' }, h: [6, 22], esp: 'Por el día, en el pantalán.', sitio: { eddie: [21.4, 176.8, -PI / 2] }, run: async (g) => { await g.di('eddie', `
        ~ El ferry había salido hacía una hora. Eddie seguía en el pantalán, sentado encima de la maleta.
        - Lo has perdido.
        ^nLo he visto irse. ^iNo es lo mismo, pero se parece.
        ~ Me senté al lado. La maleta era pequeña para dos.
        ^tTodas las veces que me he ido de un sitio me he sentido mejor. ^nUna hora. Luego llegas al siguiente y estás tú otra vez.
        ? Necesito a alguien con un coche | a
        ? Necesito a alguien que no se vaya | b
        =a
        ^p¿Para qué?
        =b
        ~ Se quedó mirando la punta de los zapatos.
        ^wEso no me lo había pedido nadie.
        ==
        - Una noche de éstas vamos a subir a la emisora. Quiero un coche al pie de la cuesta, con los faros encendidos. Por si hay que bajar corriendo.
        ^p¿Y si no baja nadie?
        - Entonces te quedas allí. Toda la noche.
        ^nEsperando.
        - Esperando.
        ~ Abrió la maleta. Estaba vacía. Había metido una piedra para que pesara.
        ^iEs que si no, daba pena. ^gVale. ^nHasta que amanezca. ^lSin contarlo, ¿eh? A nadie.
        - A nadie. Socio.
        ~ Se levantó tan deprisa que casi se cae al agua.
        ^s¿Cómo ha dicho?
        - Que no lo cuentes.
        ^vNo, no. ^lLo de después.
        * rel eddie 3
        * flag faros 1`); g.avanza(0.5); } },
    ] },
    { id: 'e4', n: 'De «Isla» a «Ladrón»', c: 7, p: 14, pts: 10, suelta: 1, si: (g) => emitido(g) && g.S.done.includes('e2'), falta: 'Todavía queda una noche por pasar.', ini: `
        ^nJefe. ^iTengo que enseñarle una cosa y no se me puede enfadar.
        - Eso no es un buen principio.
        ^nYa. ^pLevántese un momento del asiento. No, del mío.
        ~ Encima del asiento del conductor había un cojín. Debajo del cojín había un libro.
        ? Darle la vuelta al libro | si
        ? Luego, Eddie | no`, pasos: [
      { t: 'Abrir el tomo siete', d: 'En la parada del taxi', en: { ya: 1 }, run: async (g) => { await g.di('eddie', `
        ~ Lomo de piel. Enciclopedia Meridian. *VII. Isla – Ladrón.*
        - Estás sentado encima.
        ^iEs que no llego a ver bien el morro. ^nEs un coche muy bajo.
        - Siete años.
        ^tLo cogí de su caja antes de entrar en su casa. Me hacía falta uno. ^nEl doce era más gordo, pero me daba pena quedarme sin el final.
        ~ Lo abrí por la primera página. Tenía la forma de Eddie. *«Isla. Porción de tierra rodeada de agua por todas partes.»* Debajo alguien había escrito a lápiz, con letra de multa contestada: *«Y de gente. Comprobado. E. P.»*
        ? No está mal escrito | a
        ? Es la mejor entrada de toda la enciclopedia | b
        =a
        ^l¿En serio? ^iLe di muchas vueltas.
        =b
        ~ Se puso colorado hasta las orejas. En tres años no se lo había visto nadie.
        ==
        ~ Busqué «Ladrón», al final. También había una nota. *«Ver Pym, E. (no: ya no).»*
        ^nLléveselo. Es suyo. ^pYo me siento encima de las multas.
        ~ Me lo puse debajo del brazo. Pesaba lo que tenía que pesar.
        - Me debes ciento cuarenta dólares.
        ^sPero si ya está completa.
        - Con siete años de retraso.
        ~ Se vació los bolsillos en mi mano. Catorce dólares, un caramelo y una llave que no era suya.
        ^nA plazos.
        - A plazos.
        ^p¿Cuántos?
        - Los que hagan falta. Así no te puedes ir.
        ~ Se miró las manos vacías. Las cerró, las abrió.
        ^gOiga. ^c¿Seguimos siendo…?
        - Socios, Eddie.
        ~ Puso el cartel de LIBRE, lo miró un momento y lo volvió a quitar.
        ^lSuba delante, hombre. ^aDetrás van los clientes.
        * rel eddie 6`); g.dinero(14); g.give('tomo7'); g.avanza(0.5); await g.ui.fade(true, '', 0.6); await g.ui.lee(['Dimos la vuelta entera a la isla. No puso el contador.', 'Habló todo el rato. En la última curva se calló, y estuvimos callados hasta la plaza. Era la primera vez que le oía hacerlo.']); await g.ui.fade(false, '', 0.6); } },
    ] },
  ],
  maud: [
    { id: 'm1', n: 'Un silbato de atar barcos', c: 2, p: 0, pts: 6, ini: `
        ~ Maud había puesto el sello boca abajo. Era la primera vez.
        ^nTengo un caso que no puedo cobrar.
        - ¿De quién es?
        ^nDe la familia. ^pMi abuelo ha perdido el silbato. El de avisar a los barcos. Lo busca por la noche, en la cama, debajo de la almohada.
        - ¿Dónde lo usó la última vez?
        ~ Me miró con respeto.
        ^sEsa pregunta es buena. ^nSe la pago yo.
        ~ Me dio cinco centavos.
        ^nEn el pantalán. Pero yo sola no puedo ir hasta el final. ^iEs una norma de mi madre. No es miedo.
        ? Voy yo hasta el final | si
        ? Hoy tengo la mañana ocupada | no`, pasos: [
      { t: 'Buscar el silbato al final del pantalán', d: 'Donde se atan los cabos del ferry', en: { zona: [20, 184, 4.5] }, libre: 1, run: (g) => g.piensa('~ Debajo del último noray había una rendija, y en la rendija algo que brillaba. Tuve que meter el brazo hasta el codo.\n~ Era un silbato de latón. Lo soplé sin querer, al quitarle la arena. En el agua, lejos, contestó una boya.') },
      { t: 'Llevarle el silbato a Maud', d: 'En su oficina, en el muelle', en: { npc: 'maud' }, h: [9, 19], esp: 'De día, en la oficina.', run: async (g) => { await g.di('maud', `
        ~ Lo puso encima de la tabla y lo miró por los dos lados.
        ^nEs éste. ^pTiene la marca de los dientes.
        - ¿Cuánto le vas a cobrar?
        ~ Abrió el libro. Escribió «Silbato. Encontrado». Se quedó con el lápiz en el aire.
        ^tSi se lo cobro, ya está. Caso cerrado. ^pY luego no le falta nada más, y no me llama.
        ? No se lo cobres todavía | a
        ? Cóbrale con una pregunta | b
        =a
        ^p¿Se puede dejar un caso abierto adrede?
        - La policía lo hace.
        ^aEntonces es legal.
        =b
        ^sUna pregunta. ^nLe puedo preguntar cómo se hace el nudo. ^gCada día me enseña un nudo y cada día se le olvida que ya me lo ha enseñado.
        ==
        ~ Sacó un sello que no le había visto. Lo tenía envuelto en un pañuelo. *«PENDIENTE.»*
        ^nÉste no lo uso con nadie.
        ~ Aquella noche, desde la ventana de la 306, oí un pitido en lo alto de la cuesta. Dos cortos y uno largo. Al rato, otra vez.
        * rel maud 3`); g.avanza(0.3); } },
    ] },
    { id: 'm2', n: 'Este papel no caduca', c: 5, p: 8, pts: 9, ini: `
        ^nUsted escribe instrucciones, ¿no? De las que la gente cumple.
        - No las cumple casi nadie.
        ^nPero están firmadas.
        ~ Había traído una hoja en blanco, muy limpia, entre dos cartones.
        ^nNecesito una para mi abuelo. ^tLos mayores hablan en la cocina. Dicen «esta semana» y luego me ven y dicen «esta semana hay feria».
        ~ Le temblaba un poco el lápiz. Lo dejó en la mesa para que no se le notara.
        ^pQue ponga que no se puede morir antes del domingo. ^nEl domingo canto en la capilla. Tengo una frase yo sola.
        ? Trae ese papel | si
        ? Esto tengo que pensarlo bien | no`, pasos: [
      { t: 'Escribir las instrucciones del señor Ames', d: 'En la oficina, con Maud', en: { ya: 1 }, run: async (g) => { const v = await g.di('maud', `
        ~ Me senté en la caja de los clientes. He escrito doscientos manuales. Nunca me había costado tanto un título.
        - «Instrucciones para el señor Ames.»
        ^nPunto uno.
        - «Uno. Compruebe que está en la cama y que tiene la manta hasta arriba.»
        ^nPunto dos.
        ? «Dos. No se apague antes del domingo» | a
        ? «Dos. Si nota algo raro, llame a Maud» | b
        =a
        ^sEso está muy bien dicho. ^tParece una lámpara.
        =b
        ^nYo vengo enseguida. ^pDuermo con los zapatos puestos.
        ==
        - ¿Algo más?
        ~ Lo estuvo pensando. Había una gaviota en la cola de la oficina.
        ^cTres. ^tQue si tiene que irse, que avise. ^kQue no me entere por la cocina.
        ~ Lo escribí tal cual. Firmé. Firmó ella. Le puso el sello con las dos manos, apretando hasta que crujió la tabla.
        * rel maud 3`); sfx('stamp'); return v; } },
      { t: 'Saber cómo ha ido el domingo', d: 'Dentro de un par de días, en la oficina', dia: 2, espd: 'Maud me ha pedido que vuelva cuando haya cantado', en: { npc: 'maud' }, h: [9, 19], esp: 'De día, en la oficina.', run: async (g) => { await g.di('maud', `
        ^nVino. ^lEn el taxi de Eddie. Lo subieron entre él y Hugo, con silla y todo.
        - ¿Y la frase?
        ^nMe salió alta. ^aA Odile le gustó. Dice que los de fuera también la oyeron.
        ~ Tardé en entender quiénes eran los de fuera.
        - ¿Y tu abuelo cómo está?
        ~ Maud sacó la hoja. Estaba doblada en cuatro y tenía una mancha de sopa. Debajo de las firmas había otra, que parecía un nudo.
        ^nDice que el papel habla del domingo. Que del lunes no pone nada, y que él no va a arriesgarse a hacerlo mal. ^aQue le mandemos otro.
        ? Vamos a hacerle uno para el mes que viene | a
        ? Uno sin fecha | b
        =a
        ^nEs más caro.
        =b
        ~ Negó con la cabeza.
        ^nSin fecha no vale. ^tUna cosa sin fecha es mentira. ^aPero podemos hacer muchos.
        ==
        ~ Hicimos cuatro. Cuando acabamos se había hecho de noche y ella cerró la oficina. Me dio la mano para cruzar.
        ^nEs por usted, ¿eh? ^iQue es nuevo y hay coches.
        * rel maud 5`); g.avanza(1); } },
    ] },
  ],
  toby: [
    { id: 't1', n: 'Radio Embudo', c: 2, p: 0, pts: 6, ini: `
        ^t¡Atención! ^nRadio Embudo tiene un problema.
        - ¿Qué problema?
        ^nQue la antena es una cuchara. ^pHugo dice que con una cuchara no llega ni a la esquina. ^eHe ido a la esquina. ¡Y es verdad!
        - ¿Qué hace falta?
        ^nChatarra. ^aDe la buena. De la que pincha.
        ? Veré qué encuentro | si
        ? Hoy no llevo nada que pinche | no`, pasos: [
      { t: 'Llevarle chatarra a Toby para la antena', d: 'La hay en la playa y por los muelles', en: { npc: 'toby' }, cond: (g) => g.S.inv.chatarra, casi: '^p¿Pincha?\n~ Le enseñé las manos vacías.\n^n¡Seguimos buscando! ¡Cambio!', h: [8, 19.5], esp: 'De día. Toby cena temprano.', run: async (g) => { g.take('chatarra', 1); sfx('clac'); await g.di('toby', `
        ~ Atamos el hierro a una escoba y la escoba a Toby. Quedaba alta. Cuando se agachaba le daba a la gente.
        ^a¡Probando! ^r¡Ha venido el señor de las máquinas! ¡Dice que todo se puede arreglar!
        - Yo no he dicho eso.
        ^n¡Dice que no lo ha dicho!
        ~ Me acercó el embudo.
        ^pAhora la entrevista. ¿Qué quería ser de pequeño?
        ? Quería tener una radio | a
        ? Quería que me llamaran por teléfono | b
        =a
        ^l¿Como ésta?
        - Peor.
        =b
        ^p¿Quién?
        - Mi madre.
        ~ Toby tapó el embudo con la mano. Las radios de verdad también hacen eso.
        ^c¿Y llamaba?
        - Los primeros de mes.
        ==
        ~ Se quedó callado un momento entero. Después volvió a destapar.
        ^n¡Atención, señora! ¡Su hijo está aquí, en el muelle! ¡Está bien! ¡Lleva bufanda! ^pCambio.
        ~ Nos quedamos los dos escuchando. Una gaviota. Un cabo que crujía.
        ^cEs que tarda. ^nEstá lejos.
        * rel toby 4`); g.avanza(0.4); } },
    ] },
    { id: 't2', n: 'Un minuto de radio de verdad', c: 7, p: 6, pts: 9, si: emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ~ Toby no llevaba el embudo. Lo había dejado en el suelo, boca abajo, como una campana.
        ^nYa no hace falta. ^tAhora hay una de verdad.
        - ¿Oíste lo de la otra noche?
        ^nCon Hugo. Me dejó quedarme. ^pLa señora decía el tiempo igual que yo. ^tPero a ella sí la oía la gente.
        ? ¿Quieres subir a la emisora? | si
        ? A mí me gustaba más la tuya | no`, pasos: [
      { t: 'Darle a Toby un minuto en Radio Merrow', d: 'Él ya ha cogido el abrigo', en: { ya: 1 }, run: async (g) => { await g.ui.fade(true, '', 0.5); await g.ui.lee(['Subimos en el taxi de Eddie. Hugo nos hizo prometer tres cosas. Cumplimos dos.']); await g.cine.cita({ sala: 'radio', hora: 19, leo: { x: -2.6, z: -0.8, yaw: PI, sit: 1, pose: { look: [0, 0.1] } }, con: { toby: { x: -2.6, z: -2.4, yaw: 0, sit: 1, pose: { look: [0, 0.05] } } }, cam: [[-0.9, 1.35, 0.2], [-2.6, 0.95, -1.7], -0.014], mus: 'nada', fin: { sala: 'radio', x: 0.9, z: 1 } }, async () => { sfx('clac'); await g.di('toby', `
        ~ Se encendió la luz roja. Toby se agarró al borde de la mesa. Había traído el embudo debajo del abrigo, por si acaso.
        ^dNo me sale.
        - ¿Qué dirías por el otro?
        ~ Se puso el embudo en la boca. Lo arrimó al micrófono.
        ^n…Atención. ^pAquí Radio Embudo. ^aY Radio Merrow también. ^nLas dos.
        ~ Le hice una seña. Siguió.
        ^nEl tiempo. Hace frío. ^pEl mar está. ^lBuenas noches a Hugo. Buenas noches a Nell. A la señorita Sunny. A Maud, que no me ha multado hoy. A Eddie, taxi libre, taxi libre, taxi libre. Al señor del farol.
        ~ Le quedaba medio minuto. Miró el reloj, que ya andaba.
        ^cY a la señora de antes. ^gLa del tiempo. ^nQue ya lo digo yo, que descanse.
        ~ Quité la luz roja antes de que se me oyera respirar.`); }); await g.ui.lee(['Cuando bajamos a la plaza, Nell estaba en la puerta del hotel con un abrigo encima del delantal. Sacó la mano por la manga y dijo: «Recibido».']); g.sala = null; g.int.mete(null); g.player.pos.set(24, g.G.col.ground(24, 119.5, 5, 1), 119.5); g.camara.corta(); await g.ui.fade(false, '', 0.6); hoy(g, 'toby', 5); } },
    ] },
  ],
};

// ---------- el taxi y la oficina, en la calle ----------
const VIAJES = [
  ['El Hotel Lasalle', [28.4, 108.9, PI], 1], ['El Medianoche', [1.2, 108.4, PI], 1], ['La capilla y el cementerio', [7.4, 58.4, -1.6], 2], ['La clínica', [82.4, 107, -0.6], 2], ['La playa', [-98.6, 78, -1.6], 2], ['La lonja y el taller', [54.2, 131.6, 1.2], 1],
  ['La Curva, al otro lado', [-8, -93, PI], 4, 'b_barro'],
];
export class Trio {
  constructor(g, Mesher) { // el taxi lo pone coches.js; aquí, la mesa de Maud
    this.g = g; const G = g.G, [x, z] = OFICINA, y = (this.y = G.col.ground(x, z, 6, 1)), m = new Mesher(); m.jitter = 0; for (const s of [-1, 1]) { m.box(0.44, 0.3, 0.42, '#8a6a48', s * 0.42, 0, 0, { j: 0 }); m.box(0.46, 0.3, 0.4, '#9a7a54', s * 0.42, 0.31, 0, { j: 0 }); for (const h of [0.08, 0.2, 0.39, 0.51]) m.box(0.45, 0.02, 0.43, '#5f4630', s * 0.42, h, 0, { j: 0 }); }
    m.box(1.5, 0.045, 0.56, '#b08d62', 0, 0.62, 0, { j: 0 }); m.box(0.34, 0.03, 0.24, '#3f5a78', 0.28, 0.665, -0.04, { j: 0 }); m.box(0.3, 0.02, 0.21, '#efe6cf', 0.28, 0.69, -0.04, { j: 0 }); m.tube(0.05, 0.055, 0.03, '#6a2c2c', -0.1, 0.665, 0.04, { n: 12 }); m.tube(0.036, 0.04, 0.09, '#a98a5c', -0.42, 0.665, -0.06, { n: 10 }); m.box(0.36, 0.3, 0.34, '#8a6a48', 0, 0, 1.25, { j: 0 });
    const b = m.build(G.mats); b.position.set(x, y, z); G.scene.add(b); G.col.box(x, z, 0.78, 0.32, 0, y - 1, y + 0.7);
    this.cartel(b); G.world.inter.push({ kind: 'taxi', id: 'taxi', x: TAXI[0], z: TAXI[1] + 1.3, y: G.col.ground(TAXI[0], TAXI[1] + 1.3, 6, 1), r: 2.2, label: 'El taxi de Eddie' });
  }
  async cartel(b) { const T = await import('../vendor/three.module.min.js'), c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#c9a878'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#2b2622'; x.textAlign = 'center'; x.font = '700 46px "Courier Prime", "Special Elite", monospace'; x.save(); x.translate(128, 46); x.rotate(-0.02); x.fillText('OFICINA', 0, 0); x.font = '400 20px "Courier Prime", "Special Elite", monospace'; x.fillText('HAY QUE HACER COLA', 3, 32); x.restore(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const q = new T.Mesh(new T.PlaneGeometry(0.84, 0.31), new T.MeshLambertMaterial({ map: t })); q.position.set(0, 0.42, 0.285); q.userData.sinCaras = 1; b.add(q); }
  // «Whatever You Need, Boss»: el número entero, y de vuelta a la misma plaza de la que no salió nadie
  async parada() { // los dos junto al taxi, y de noche: si es pronto, se espera
    const g = this.g, S = g.S, P = g.player, pronto = S.hour >= 5 && S.hour < 20; await g.ui.fade(true, pronto ? 'Me contó tres veces lo de la boca de riego. Cuando acabó ya era de noche.' : '', pronto ? 1.6 : 0.5); if (pronto) { S.hour = 20.5; } g.sala = null; S.sala = null; g.int.mete(null); P.pos.set(33.7, 3, 119.9); P.pos.y = g.G.col.ground(P.pos.x, P.pos.z, 4, 1); P.yaw = P.md = P.p.yaw = -2.4; P.speed = 0; g.vec.reset(); g.sync(); g.cam.yaw = 0.6; g.camara.corta(); await g.ui.fade(false, '', 0.7);
  }
  async numero() {
    const g = this.g, P = g.player, p = P.pos.clone(), y = P.yaw, h = g.S.hour; if (g.auto) return; sfx('portazo', 0.5); await g.ui.fade(true, '', 0.5); if (h >= 5 && h < 20) g.S.hour = 21; await (await import('./numero.js')).numero(g); g.S.hour = h; P.pos.copy(p); P.yaw = P.md = P.p.yaw = y; P.speed = 0; g.camara.corta(); g.sync(); await g.ui.fade(false, '', 1.2);
  }
  // los dos sentados dentro, el motor que arranca y el taxi que sale de la plaza
  async subida() {
    const g = this.g, c = g.cine, P = g.player, { G, ru } = g.coches.taxi, p0 = G.position.clone(), R = TAXI[2], s = Math.sin(R), k = Math.cos(R); if (g.auto) return; await g.ui.fade(true, '', 0.4); sfx('portazo', 0.5);
    await c.rueda(async () => {
      let sale = 0, v = 0, d = 0, t0 = 0; const plaza = (u, h = 0.1) => { const q = p0.clone().set(u, h, -0.33).applyQuaternion(G.quaternion).add(G.position); return { x: q.x, y: q.y, z: q.z }; }, A = c.pone({ eddie: { ...plaza(0.36, 0.04), yaw: R, sit: 1, sin: 1, pose: { look: [-0.5, 0], arms: [-0.95, -0.05, -0.55, 0, -0.95, -0.05, -0.55, 0, 0.7, 0.7] } } });
      const pon = () => { Object.assign(A.eddie, plaza(0.36, 0.04)); const q = plaza(-0.36); P.pos.set(q.x, q.y, q.z); P.yaw = P.p.yaw = R; }; pon(); g.pposa = () => ({ sit: 1, look: [sale ? 0.15 : 0.45, 0] });
      const ojo = [p0.x + 3.4, p0.y + 1.42, p0.z + 1.5]; c.corta((t) => { const dt = Math.min(0.05, Math.max(0, t - t0)); t0 = t; if (sale) { v = Math.min(5, v + dt * 2.2); d += v * dt; } G.position.set(p0.x + s * d, p0.y + (sale === 0 ? 0 : 0.006 * Math.sin(t * 46)), p0.z + k * d); for (const r of ru) r.r.rotation.x = d / 0.35; pon(); return [...ojo, p0.x + d * 0.75, p0.y + 1.16, p0.z - 0.1]; });
      await g.ui.fade(false, '', 0.45); await c.pausa(0.7); sfx('portazo', 0.4); await c.pausa(0.5); sfx('arranque', 0.6); await c.pausa(0.9); A.eddie.pose.look = [0, 0]; sale = 1; await c.pausa(1.1); await g.ui.fade(true, '', 0.5); sale = 0; d = 0;
    }); G.position.copy(p0);
  }
  async taxi() {
    const g = this.g, S = g.S, e = g.vec.list.eddie; if (!S.rel.eddie?.met) return g.piensa('~ Un taxi amarillo con una oveja de peluche en el salpicadero. El cartel decía LIBRE. Debajo habían escrito, con otra letra: «casi siempre».');
    if (S.hour >= 23.5 || S.hour < 7 || (S.q.e3 && S.q.e3.p === 0)) return g.piensa('~ El taxi estaba cerrado. En el parabrisas había una nota: «Estoy durmiendo. Si es urgente, también».');
    const H = g.trama.map.e5, inv = S.q.e5 || g.trama.libre(H); const gratis = !S.flags.carrera || S.done.includes('e4'), aqui = e.p.root.visible && !e.home; if (inv && aqui) return void (g.trama.tras = 'e5'); /* si Eddie tiene algo que enseñar, no hay menú que valga */ const L = VIAJES.filter((v) => !v[3] || S.flags[v[3]]), i = await g.ui.lista(aqui ? '«¿Adónde, jefe?»' : 'Eddie no está. Dejó dicho que silbara.', (S.flags.numero || inv ? [{ t: 'Adonde quiera ir', s: inv ? 'Invita la casa' : '«Whatever You Need, Boss»', v: -1 }] : []).concat(L.map((v, k) => ({ t: v[0], s: gratis ? (S.done.includes('e4') ? 'Los socios no pagan' : 'La primera es gratis') : '', e: gratis ? '' : `$${v[2]}`, no: !gratis && S.money < v[2] ? 'No me llega el dinero' : 0, v: k + 1 })))); if (!i) return; if (i < 0) return inv ? void (g.trama.tras = 'e5') : this.numero(); const v = L[i - 1], [x, z, ry] = v[1];
    if (!gratis) g.dinero(-v[2]); S.flags.carrera = (S.flags.carrera || 0) + 1; await this.subida(); g.avanza(0.2); const D = DICHOS[(S.flags.carrera - 1) % DICHOS.length]; await g.ui.lee([D]); const P = g.player; let px = x, pz = z; for (let d = 0, ok = 0; d < 6 && !ok; d += 0.5) for (let a = 0; a < 6.2 && !ok; a += 0.78) { const X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (!g.G.col.blocked(X, Z, 0.5)) { px = X; pz = Z; ok = 1; } } P.pos.set(px, g.G.col.ground(px, pz, 60, 60), pz); P.yaw = P.md = ry; P.speed = 0; g.cam.yaw = ry + PI; g.camara.corta(); g.vec.reset?.(); g.sync(); sfx('portazo', 0.5); await g.ui.fade(false, '', 0.6); g.trato('eddie', 0.3); g.save();
  }
}
const DICHOS = ['«El cinturón es para los clientes que se aburren», dijo Eddie. Habló de una prima suya, de un eclipse y de por qué no hay que fiarse de los hombres con dos relojes. Llegamos en mitad del eclipse.', 'Condujo con una mano. Con la otra me fue señalando las casas donde había comido.', '«¿Música o conversación?» Le dije que música. Empezó a cantar.', 'Frenó en mitad de la cuesta para que cruzara un gato. Esperó a que llegara al otro lado. Le preguntó si necesitaba algo más.', '«Por aquí es más corto», dijo. Pasamos dos veces por delante del mismo buzón.', 'Aquel día Eddie apenas habló. Al bajarme me dijo: «¿Ve? También sé. Pero me duele aquí», y se tocó la mandíbula.', 'Me contó el final de una película que yo no había visto, y luego el final que le habría puesto él. El suyo duraba más.'];
