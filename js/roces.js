// Nadie cae bien de entrada. Con cada una hay que aguantar unos días de frialdad (ROCE), un momento que rompe el hielo (HIELO),
// y más adelante Leo mete la pata de verdad (RECAIDA) y le cuesta algo arreglarlo (ARREGLO). Hasta entonces no hay historias, planes ni citas.
import { AMORES, ETAPAS } from './data.js';
import { aqui } from './sitios.js';
import * as audio from './audio.js';
const sfx = audio.sfx, PI = Math.PI;

// cómo lo llama cada una mientras no le cae bien · y cuando vuelve a estar enfadada
const MOTE = { clara: 'Otro curioso', vera: 'Sospechoso', rox: 'Uno más en la barra', odile: 'El que llegó tarde', iris: 'Paciente difícil', sunny: 'El de las instrucciones', vivian: 'Le resulto útil' };
const DOLIDA = { clara: 'Huésped', vera: 'Declarante', rox: 'Público', odile: 'Visita', iris: 'Caso cerrado', sunny: 'El que no escucha', vivian: 'Uno como los demás' };

// dónde se la encuentra para esto. Coordenadas de sala [x, z, giro, sentado], primero Leo y luego ella
const ESC = {
  clara: { en: 'hotel', sala: 'hotel', leo: [-4.6, -0.55, PI], ella: [-4.8, -2.4, 0], cam: [[-2.4, 1.62, 0.9], [-4.8, 1.2, -1.9], -0.02], fin: [-3.4, 0.2] },
  vera: { en: 'poli', sala: 'poli', leo: [-1.6, -0.4, PI, 1], ella: [-1.6, -1.9, 0, 1], cam: [[0.55, 1.5, 0.55], [-1.5, 0.95, -1.35], -0.018], fin: [0.4, 0.9] },
  rox: { en: 'bar', sala: 'bar', leo: [-2.3, -0.7, PI, 1], ella: [-2.6, -2.5, 0], cam: [[-0.3, 1.62, 0.5], [-2.5, 1.25, -1.7], -0.02], fin: [-1.2, 0.5] },
  odile: { en: 'tumbas', leo: [-10.0, 63.3, -2.2], ella: [-11.35, 62.35, 1.05], cam: [[-8.5, 1.7, 60.5], [-10.8, 1.05, 62.85], 0.02] },
  iris: { en: 'clinica', sala: 'clinica', leo: [-2.8, -0.9, PI, 1], ella: [-2.8, -2.6, 0, 1], cam: [[-0.6, 1.5, 0.3], [-2.8, 0.98, -1.9], -0.018], fin: [0.2, 0.9] },
  sunny: { en: 'taller', leo: [62.35, 139.75, 1.95], ella: [63.75, 139.3, -1.2], cam: [[61.5, 1.62, 142.2], [63.1, 1.12, 139.4], 0.012] },
  vivian: { en: 'hotel', sala: 'hotel', leo: [6.4, -0.8, -PI / 2, 1], ella: [4.8, -0.8, PI / 2, 1], cam: [[6.0, 1.35, 1.35], [5.5, 0.98, -0.8], -0.014], fin: [5.6, 0.7] },
};
export const escena = (g, id, f, o = {}) => { const E = ESC[id], p = (q) => ({ x: q[0], z: q[1], yaw: q[2], sit: q[3] }); return g.cine.cita({ sala: E.sala, leo: { ...p(o.leo || E.leo), pose: o.pose || { look: [0, 0.05] } }, con: { [id]: { ...p(o.ella || E.ella), pose: o.ella_ || { look: [0, 0.05] } }, ...(o.mas || {}) }, cam: o.cam || E.cam, mus: o.mus || 'nada', hora: o.hora, fin: E.sala ? { sala: E.sala, x: E.fin[0], z: E.fin[1] } : { x: E.leo[0], z: E.leo[1] } }, f); };

// ---------- saludos cuando no apetece hablar con él ----------
export const SECO = {
  clara: ['^n¿Necesita toallas?', '^pSi es por la puerta, sigue cerrada.', '^nLa salida, antes de las doce. ^pLo digo por si acaso.', '^e¿Otra vez mirando el casillero?'],
  vera: ['^pSiga andando, Marsh. ^nYa sé dónde encontrarle.', '^nNo ha salido de la isla. ^pBien.', '^e¿Me está siguiendo o le estoy siguiendo yo?'],
  rox: ['^aHola, cielo. ^n¡Hola, cielo! ^pEso último era para el de detrás.', '^aGuapo, aparta, que llevo prisa.', '^rMira quién viene. ^p¿Quién eras?'],
  odile: ['^hHombre. ^nHoy has llegado de día.', '^nEstá todo ocupado. ^aEs broma. Hay sitio de sobra.', '^pTu madre está donde la dejaste. ^nAh, no. Que no la dejaste tú.'],
  iris: ['^nSi no sangra, pida hora.', '^p¿Está enfermo? ^nEntonces, buenos días.', '^nNo me ponga esa cara. ^pEsa cara no es un síntoma.'],
  sunny: ['^e¡No toques nada!', '^nEstoy ocupada. ^p¿Hay algún apartado donde ponga qué haces cuando te dicen que estás ocupada?', '^hPaso uno: seguir andando.'],
  vivian: ['^aQué alegría verle, señor Marsh. ^nLe aseguro que se lo digo a todo el mundo.', '^aTiene usted una cara muy honrada. ^pNo la malgaste conmigo.', '^nAhora mismo no me hace falta nada. ^aYa le avisaré.'],
};
export const HERIDA = {
  clara: ['^nSeñor Marsh. ^pTiene correo.', '^nHay toallas en el carro.', '~ Clara cambió de sitio la libreta al verme llegar.'],
  vera: ['^nNo tengo nada que decirle que no quepa en un formulario.', '~ Vera cruzó de acera. Después cruzó de vuelta, porque su coche estaba en la otra.'],
  rox: ['^n¿Qué va a ser?', '^pSon dos dólares. ^nLos demás invitan a reírse. Tú también pagas.'],
  odile: ['^nHola.', '~ Odile saludó a la tumba que yo tenía al lado.'],
  iris: ['^nBuenas tardes.', '^nEl siguiente. ^pUsted no es el siguiente.'],
  sunny: ['^nNo.', '~ Sunny encendió un motor que no tenía ninguna avería y lo dejó encendido.'],
  vivian: ['^aSeñor Marsh. ^nTan atento como siempre.', '~ Me dedicó la sonrisa que usaba con los camareros.'],
};

// ---------- los primeros días: una conversación corta por día, sin que nadie se derrita ----------
export const ROCE = {
  clara: [`
    ^n¿Le han dicho ya lo de la cámara?
    - ¿Qué cámara?
    ^nEn la segunda planta no se hacen fotos. ^eA la 307, menos. El año pasado uno se llevó el número de la puerta. Con un destornillador. ^pDejó propina.
    ? Yo no he venido por eso | a
    ? ¿Cuánto dejó? | b
    =a
    ^pEso me dijo él.
    =b
    ^nDos dólares. ^hEl número costaba tres.
    * rel clara 1
    ==
    ~ Volvió a sus cuentas. Había puesto un siete nuevo, de otra marca. Era un poco más alto que los otros.`, `
    ~ Clara tenía el libro de registro abierto por mi firma.
    ^n¿Cuántas noches piensa quedarse?
    - Todavía no lo sé.
    ^oLo digo porque el martes cambio las sábanas de los que se quedan, y los miércoles las de los que se van.
    ? Cámbielas cuando le venga mejor | a
    ? Puedo cambiarlas yo | b
    =a
    ^eCuando me viene mejor es el martes. ^nPor eso le pregunto.
    =b
    ^s¿Sabe hacer las esquinas?
    - Como en los hospitales.
    ^pYa veremos.
    ~ Por la noche encontré la cama deshecha y las sábanas dobladas encima. Las esquinas las hice dos veces.
    * rel clara 1
    ==`],
  vera: [`
    ^nSiéntese, Marsh. ^p¿A qué hora llegó usted a la isla?
    - En el último ferry.
    ^nEso es un barco. ^eLe he preguntado la hora.
    - Sobre las ocho.
    ^p¿Y fue directamente al hotel?
    - Sí.
    ~ Lo apuntó. Subrayó algo que no era la hora.
    ? ¿Soy sospechoso? | a
    ? ¿Qué ha subrayado? | b
    =a
    ^nDe lo de 1974, no. Tenía usted veintiún años y vivía lejos. ^pLo he comprobado.
    =b
    ^n«Sí.» ^pLa gente que dice la verdad suele explicarla.
    ==`, `
    ~ Vera estaba mirando mi carné de conducir. Lo tenía ella desde el primer día.
    ^pEn la foto parece usted más simpático.
    - Me lo pidió el fotógrafo.
    ^nAquí no se lo ha pedido nadie. ^eY se nota.
    ? ¿Cuándo me lo devuelve? | a
    ? ¿Usted sale bien en la suya? | b
    =a
    ^nCuando sepa por qué me ha mentido.
    ~ No dijo en qué. Guardó el carné en el cajón y el cajón hizo más ruido que de costumbre.
    =b
    ^nNo. ^hPor eso me saqué la placa.
    * rel vera 1
    ==`],
  rox: [`
    ^a¿Qué te pongo, cielo?
    - ¿Se acuerda de mí?
    ^aClaro que sí, cielo.
    ~ Al del gorro también se lo llamó. Y al repartidor. Y a una silla, al apartarla.
    ? Me llamo Leo | a
    ? Póngame lo que a la silla | b
    =a
    ^nMuy bien. ^p¿Con hielo?
    =b
    ^sUy. ^aEste sabe contar.
    * rel rox 1
    ==`, `
    ~ Rox estaba probando el micro. Me señaló con él.
    ^aSeñoras y señores, aquí tenemos al hombre que escribe cómo se enchufa una tostadora.
    ~ Se rieron los de la barra. Uno dio palmadas.
    ^h¿Y qué pone? ¿«Paso uno: búsquese una pared»?
    ? «Paso uno: saque el pan de la bolsa.» | a
    ? Aguantar sin decir nada | b
    =a
    ~ Esta vez se rieron más que antes. Rox me miró un segundo, haciendo cálculos.
    ^pNo te vengas arriba, que aquí la que cobra soy yo.
    * rel rox 1
    =b
    ^n¿Ves? ^aTan formalito. Te voy a poner una copa de agua.
    ==`],
  odile: [`
    ^a¡Hola! ¿Vienes a ver a tu madre?
    - Sí.
    ^n¿Cuántos años hacía que no venías?
    - No sabía que estaba aquí.
    ^a¡Ah! ^nEso lo dicen mucho. También «es que me pilla lejos». ^rY «a ella no le gustaban las flores». ¡Ésa es la mejor!
    ~ Se reía con toda la cara. Los ojos no le acompañaban.
    ? Yo no he dicho nada de eso | a
    ? ¿Y usted qué les contesta? | b
    =a
    ^nTodavía.
    =b
    ^aQue a las cinco se cierra. ^hNo se cierra nunca.
    * rel odile 1
    ==`, `
    ~ Me dio un cubo y un cepillo sin preguntar.
    ^nLa tuya ya está limpia. ^pFriego la de tu madre los jueves. Llevo cinco años. ^aCon que me des las gracias una vez está bien.
    ? Gracias | a
    ? ¿Por qué lo hace? | b
    =a
    ^nDe nada. ^hYa está. ¿Ves qué rápido?
    ~ Se llevó el cubo otra vez. No me dejó fregar.
    =b
    ^nPorque alguien tenía que venir los jueves.
    ~ Lo dijo sin reírse. Fue la primera vez.
    * rel odile 1
    ==`],
  iris: [`
    ^n¿Qué le duele?
    - Nada.
    ^eEntonces está usted ocupando la silla de alguien a quien sí.
    ~ En la sala de espera no había nadie.
    ? Esperaré fuera | a
    ? ¿De quién? | b
    =a
    ^nFuera hace frío. ^pEspere de pie.
    =b
    ^nDel siguiente. ^hSiempre viene uno.
    * rel iris 1
    ==`, `
    ~ Había dos tazas en la mesa. Retiró una en cuanto entré.
    ^nNo es para usted.
    - No he dicho nada.
    ^pHa mirado.
    ~ Se puso a rellenar un formulario. Al cabo de un rato noté que era el de un paciente muerto en 1981.
    ? Me voy | a
    ? Ahí ha puesto mal la fecha | b
    =a
    ^nCierre bien. ^pNo, de la otra manera. Hacia usted.
    =b
    ~ Miró la fecha. La corrigió.
    ^nGracias. ^ePuede retirarse.
    * rel iris 1
    ==`],
  sunny: [`
    ^e¡Mira, el que escribe como si la gente fuera tonta!
    - ¿Perdón?
    ^e«Compruebe que el aparato está enchufado.» ^n¡Que lo pone tres veces! ^p¿Tú a cuánta gente conoces que se le olvide tres veces?
    ? A bastante | a
    ? La tercera la añadió el abogado | b
    =a
    ^e¿Lo ves? ¡Como si fuéramos tontos!
    =b
    ^s¿Hay un abogado de enchufes?
    - Dos.
    ^nVaya vida.
    * rel sunny 1
    ==`, `
    ~ Sunny tenía una batidora abierta encima del banco, con todas las piezas en fila.
    ^nA ver. ^pTú que eres el que sabe. ¿Ésta cuál es?
    ~ Era una arandela con una muesca. No la había visto en mi vida.
    ? La junta del eje | a
    ? No tengo ni idea | b
    =a
    ^e¡Mentira! ^nEs de una lavadora. La he puesto yo ahí para ver qué decías.
    =b
    ^s…
    ^nVale. ^pÉsa era la buena.
    ~ No me dijo cuál era la pieza.
    * rel sunny 1
    ==`],
  vivian: [`
    ^aSeñor Marsh, qué detalle que se siente. ^p¿Le importaría mirar hacia la puerta mientras hablamos?
    - ¿A quién esperamos?
    ^aA nadie. ^nMe gusta saber cuándo llega.
    ~ Me preguntó por mi trabajo, por mi viaje y por mi cuello de la camisa. Escuchaba de maravilla. Al levantarme caí en que no me había contado nada.
    ? Preguntarle por su marido | a
    ? Irme sin preguntar | b
    =a
    ^aEra un hombre muy puntual. ^nVe qué fácil. Ya sabe usted lo mismo que la policía.
    =b
    ^p…Es usted el primero que no pregunta.
    * rel vivian 1
    ==`, `
    ^aNecesito a un caballero un momento. ^n¿Ve usted a alguno?
    ~ Me puso en la mano un vaso, para que pareciera que llevábamos rato charlando. Dorian cruzó el vestíbulo, nos miró y siguió andando.
    ^nYa está. ^aHa estado usted perfecto.
    ? ¿De qué he hecho? | a
    ? La próxima vez avíseme | b
    =a
    ^aDe pared. ^nLas hay mucho peores.
    =b
    ^pSi le aviso, pone cara de avisado.
    ~ Se llevó el vaso. En el borde no había carmín, y eso que había fingido beber dos veces.
    * rel vivian 1
    ==`],
};

// ---------- el momento en que algo cede ----------
export const HIELO = {
  clara: async (g) => { let v; await escena(g, 'clara', async () => { sfx('timbre'); await g.cine.pausa(0.5); await g.di('clara', `
      ~ Cuando bajé, delante del mostrador había una pareja con chubasqueros iguales. Él llevaba una cámara colgada. Ella tenía ya la mano encima del timbre.
      ~ [El hombre] Nos han dicho que es la tercera puerta. Sólo la puerta. Dos fotos y nos vamos.
      ^nEstá cerrada.
      ~ [La mujer] Si usted tenía quince años, ¿no? ¿Dormía aquí cuando pasó?
      ~ Clara iba a contestar. Había abierto el libro por una página en blanco y tenía el lápiz en la mano.
      ? Decirles que esa habitación es la mía | a
      ? Ponerme delante del mostrador | b
      =a
      - La 307 está ocupada. Duermo mal y la tercera puerta cruje.
      ~ [El hombre] ¿Usted? ¿Duerme ahí?
      - Anoche llamaron por teléfono. ¿Fueron ustedes?
      ~ Se miraron. Ella retiró la mano del timbre.
      =b
      ~ Me puse en medio. No se me ocurrió nada que decir, así que me quedé allí. Hay gente que eso lo lleva muy mal.
      ~ [El hombre] Oiga, sólo era una foto.
      - Ya la tiene.
      ~ Le había estado apuntando con la cámara a ella desde que entró. Bajó el brazo.
      ==`); sfx('puerta'); await g.cine.pausa(1.6); await g.di('clara', `
      ~ Se quedó el olor de los chubasqueros mojados.
      ~ Clara puso el timbre debajo del mostrador. Luego lo sacó y lo volvió a poner encima.
      ^tVienen todos los octubres. ^nCreía que usted era de ésos. ^iLe puse en la 306 para tenerle vigilado.
      - ¿Y qué ha visto?
      ^pQue deja los zapatos juntos. ^nY que no ha hecho ni una foto.
      ~ Arrancó del libro la hoja que había empezado y escribió en otra, de su puño y letra, «Leo Marsh, sin fecha de salida».
      ^gEsta noche no se la cobro.
      * rel clara 3`); }); return v; },
  vera: (g) => escena(g, 'vera', async () => { await g.di('vera', `
      ~ Vera no levantó la vista. Delante tenía mi carné, mi declaración y una piruleta sin desenvolver, los tres en fila.
      - Le dije que fui directamente al hotel.
      ^nEso dijo.
      - No es verdad. Bajé del barco y me metí en la cabina de la plaza. Estuve cuarenta minutos.
      ^p¿A quién llamó?
      - A nadie. Tenía la mano en el teléfono. Fuera llovía y no me decidía a entrar en el hotel.
      ~ Escribió una línea. La pluma rascaba.
      ? No se lo dije porque me daba vergüenza | a
      ? Dígame que eso no es un delito | b
      =a
      ^nLa vergüenza se pone en «Observaciones».
      =b
      ^nOcupación indebida de cabina. ^hQuince centavos.
      ==`); await g.cine.pausa(0.8); sfx('cajon'); await g.di('vera', `
      ^pTreinta y ocho. ^nFueron treinta y ocho minutos. Yo estaba en el muelle.
      - ¿Lo sabía?
      ^nDesde la primera noche. ^pQuería ver cuánto tardaba en decírmelo.
      ~ Empujó el carné por la mesa con un dedo. Lo paró justo antes del borde.
      ^cHa tardado menos que la mayoría. ^nLa mayoría no viene.
      * rel vera 3`); }),
  rox: (g) => escena(g, 'rox', async () => { await g.di('rox', `
      ~ El bar estaba lleno y no sonaba nada. Rox abrió la boca y le salió aire.
      ~ Escribió en una servilleta: «Afónica. Dos días. No lo digas».
      ~ [Uno de la barra] ¡Rox! ¡La de siempre!
      ~ Cogió la servilleta otra vez. Apretó tanto que la rompió.
      ? Subir al escenario | a
      ? Decirles que hoy no canta | b
      =b
      - Hoy no canta.
      ~ [El mismo] ¿Y quién lo hace, tú?
      ~ Por alguna razón, eso les pareció una idea.
      ==`); sfx('acople'); await g.cine.pausa(0.9); await g.di('rox', `
      ~ El micro estaba más alto de lo que parecía desde las mesas. Me saqué del bolsillo lo único que llevaba escrito.
      - «Máquina de hielo Frostline, modelo dos. Enhorabuena por su compra.»
      ~ Silencio. Alguien dejó un vaso.
      - «Antes de nada, compruebe que no está dentro de la máquina.»
      ~ Se rió una mesa. Seguí leyendo. Cuando llegué a «si el hielo sale caliente, no es hielo», lloraba de risa hasta el pianista. Se reían de mí, no conmigo. Desde allí arriba se nota perfectamente.
      ~ Leí catorce páginas.`); sfx('aplauso'); await g.cine.pausa(1.8); await g.di('rox', `
      ~ Al cerrar me puso un plato delante. Croquetas. No las había pedido.
      ^i(Gracias.)
      ~ No tenía voz. Lo dijo moviendo los labios. Después cogió la servilleta y escribió algo más. Me la pasó doblada.
      ~ «Buenas noches, Leo.»
      ~ Era la primera vez que me llamaba por mi nombre. A todos los demás los llamaba cielo.
      * rel rox 3`); }),
  odile: (g) => escena(g, 'odile', async () => { await g.di('odile', `
      ~ Odile no me había oído llegar. Yo no iba hacia la tumba de mi madre. Me había parado en otra, pequeña, llena de líquenes, a la que le faltaba media fecha.
      ~ Estuve diez minutos. No se me ocurría nada, así que le conté qué día era y qué barcos habían entrado.
      ^s¿Lo conocías?
      - No.
      ^p¿Y qué haces?
      - No tiene flores. Y aquí sopla menos.
      ~ Odile se sentó en el bordillo, a mi lado. Por primera vez no hizo ningún chiste.
      ? ¿Quién era? | a
      ? Me iba ya | b
      =a
      ^nNo se sabe. Lo trajo el mar en el veintinueve. ^tLe puse Arthur, porque me daba cosa decirle «oiga».
      =b
      ^nQuédate un poco. ^tSe llama Arthur. Bueno, se lo puse yo. Lo trajo el mar y nadie preguntó.
      ==`); await g.cine.pausa(1.4); await g.di('odile', `
      ^nSabes, la gente llega tarde, llora mucho, me da propina y no vuelve. ^ePropina. ^pPor eso me río. Si no me río, les tiro el cubo.
      - Yo también llegué tarde.
      ^nDoce años. ^gPero has venido tres veces esta semana.
      ~ Se limpió la mano en la falda, la miró por los dos lados y me la tendió otra vez, como si no nos hubiéramos presentado.
      ^aOdile. ^cÉsta está limpia.
      * rel odile 3`); }),
  iris: (g) => escena(g, 'iris', async () => { await g.di('iris', `
      @toby ^k¡Que no! ¡Que con eso no!
      ~ En la camilla había un niño pelirrojo con un impermeable amarillo. Se tapaba una oreja con las dos manos. La doctora sostenía unas pinzas.
      ^nTiene un garbanzo en el oído. ^eLleva ahí desde el domingo. Está germinando.
      @toby ^eEra una antena.
      ^nVolkov, clínica, buenas tardes, no es un buen momento, señor Marsh.
      ? Sujetarle la cabeza | a
      ? Explicarle lo que le van a hacer | b
      =a
      ~ Me lavé las manos sin que me lo dijera. Le puse una en la frente y otra en la nuca.
      - Paso uno: te quedas como una foto. Paso dos: la doctora mete la punta de las pinzas. Está fría.
      =b
      - Paso uno: te quedas como una foto. Paso dos: la doctora mete la punta de las pinzas. Está fría. ¿Tú qué haces en el paso dos?
      @toby ^pSer una foto.
      ~ Le sostuve la cabeza. Pesaba menos de lo que esperaba.
      ==
      @toby ^m¿Y el paso tres?
      - El tres te lo cuento después.`, { }); sfx('plop'); await g.cine.pausa(1); await g.di('iris', `
      ~ El garbanzo cayó en la bandeja. Tenía un brote de dos centímetros.
      @toby ^s¡Ha salido! ^r¡Ahora oigo el doble!
      ~ Salió corriendo con él en un tarro. La doctora se quedó mirando mis manos, no mi cara.
      ^pTiene usted buen pulso ^npara ser un estorbo.
      - ¿Eso es un cumplido?
      ^nEs una observación clínica.
      ~ Fue al armario y sacó la segunda taza. La puso de mi lado de la mesa y le dio la vuelta al asa para que me quedara a mano.
      ^c¿Azúcar?
      * rel iris 3`); }, { leo: [0.35, -1.0, PI / 2], ella: [1.45, -2.15, 0.15], cam: [[-0.9, 1.7, 0.9], [1.2, 1.05, -1.4], 0.014], mas: { toby: { ...(({ x, z }) => ({ x: 1.55, z: -1.15 }))({}), y: 0.02, yaw: -PI / 2, sit: 1, pose: { look: [0, 0.1], arms: [-1.9, 0.5, -1.9, 0, null, 0, 0, 0, 0.4, 0] } } } }),
  sunny: (g) => escena(g, 'sunny', async () => { await g.di('sunny', `
      ~ La batidora seguía abierta. Me senté en un cajón y dejé el manual encima del banco, por la página once.
      - No he desmontado una batidora en mi vida.
      ^s¿Ninguna?
      - Me mandan los planos. Escribo lo que creo que pasa.
      ~ Sunny dejó la llave. Pensé que iba a echarme.
      ^r¡Claro! ¡Por eso pone que el tornillo sale hacia la izquierda!
      - ¿Hacia dónde sale?
      ^a¡No sale! ¡Está pegado! ^nLlevo dos años queriendo decírselo a alguien.
      ? Enséñemelo | a
      ? Dígamelo y lo corrijo | b
      =a
      ~ Me enseñó. Tardamos una hora en desmontarla. Me sobraron dos piezas y a ella le pareció poquísimo.
      =b
      ~ Me lo fue dictando con la cabeza dentro del motor. Yo taché la página entera. Debajo cupieron cuatro palabras.
      ==`); await g.cine.pausa(0.8); await g.di('sunny', `
      ^p¿Y qué ponemos?
      - «Primero, mírela un rato.»
      ~ Sunny lo leyó en voz baja. Lo pegó en la pared con cinta aislante. Al lado había otra frase, escrita con rotulador, medio tapada por un calendario.
      ~ «Si el aparato persiste, desenchúfelo.» La palabra «aparato» estaba tachada. No había puesto nada encima.
      - Eso es mío.
      ^cNo. ^nEso ya es mío. ^aTú escribe otra cosa.
      ~ Me dio un trapo para las manos. Era el limpio. Me di cuenta porque sólo había uno.
      * rel sunny 3`); }),
  vivian: (g) => escena(g, 'vivian', async () => { await g.di('vivian', `
      ~ Vivian estaba sola. Al verme llegar se le puso la sonrisa, igual que se enciende la luz de una nevera.
      ^aSeñor Marsh. Justo a quien necesitaba.
      - ¿Para qué?
      ^a…Déjeme pensar. ^nTodavía no lo sé.
      ~ Me senté. No miré a la puerta.
      - Hoy no hace falta que me sonría.
      ~ Tardó en apagarse. Primero los ojos, luego lo demás. Debajo había una cara más joven y muy cansada.
      ? No decir nada más | a
      ? ¿Cuánto hace que no descansa? | b
      =b
      ^nDesde que aprendí que funcionaba. ^pTendría doce años. El casero nos dejó un mes más.
      ==`); await g.cine.pausa(2.4); await g.di('vivian', `
      ~ Estuvimos así un buen rato. Nell pasó con una bandeja, nos vio callados y volvió a la cocina con ella.
      ^oEs agotador, ¿sabe? ^nUna empieza a hacerlo para que no le hagan daño, y luego ya no encuentra el interruptor.
      - Aquí puede dejarla en el perchero.
      ~ Se rió por la nariz. Un ruido feo, corto. Se llevó la mano a la boca.
      ^sAy, Dios. ^cEso no lo había oído nadie.
      - Yo no he oído nada.
      ^gGracias, ^nseñor Marsh. ^pLeo. ^iPerdone. Quería ver cómo sonaba.
      * rel vivian 3`); }),
};

// ---------- y luego, la pata ----------
export const RECAIDA = {
  clara: (g) => escena(g, 'clara', () => g.di('clara', `
      ~ No había nadie en recepción. La libreta verde estaba encima del mostrador, abierta. Sólo quería apuntarle que se había fundido la bombilla de la segunda.
      ~ Leí una línea. Luego leí la página.
      ~ «Hoy L. se ha reído. No sé qué hacer con la cara cuando se ríe. Él no lo sabe. Mejor.»
      ~ Cuando levanté la vista, Clara estaba al otro lado con las toallas en los brazos.
      ? Estaba buscando un lápiz | a
      ? Lo he leído | b
      =a
      ~ El lápiz estaba detrás de su oreja. Los dos lo miramos, cada uno como pudo.
      =b
      ^n¿Hasta dónde?
      - Hasta abajo.
      ==
      ^tLlevo escribiendo ahí desde que tenía quince años. ^nEs el único sitio de este hotel donde no entra nadie. ^pAquí todas las puertas las abro yo.
      ~ Cerró la libreta. No dio un golpe. Hubiera sido mejor.
      ^fSu correo está en el casillero, señor Marsh.`)),
  vera: (g) => escena(g, 'vera', () => g.di('vera', `
      ^nSiéntese.
      ~ Tenía el expediente abierto. Fue pasando las hojas de una en una, con la punta de la goma, y las contó en voz alta.
      ^nUna. ^nDos. ^nCuatro.
      ~ La tres la llevaba yo en el bolsillo interior del abrigo. La había cogido la tarde anterior, mientras ella atendía el teléfono. Quería leerla despacio.
      ? Sacarla y ponerla en la mesa | a
      ? Preguntarle qué falta | b
      =a
      ~ La alisé como pude. Tenía una marca de café que antes no tenía.
      =b
      ^eNo me obligue a registrarle, Marsh.
      ~ La saqué. Se había doblado por la firma.
      ==
      ^tEse papel es lo único que tengo para reabrir esto. ^eUna prueba que ha estado en el bolsillo del hijo ya no es una prueba. Es un recuerdo.
      - Iba a devolverla.
      ^nYa. ^pLe devolví yo a usted el carné.
      ~ Abrió la puerta y se quedó sujetándola, sin mirarme, hasta que salí.`)),
  rox: (g) => escena(g, 'rox', () => g.di('rox', `
      ~ Se reían todos en la barra. Me habían preguntado por qué no se casaba Rox otra vez y yo había contado lo de la caja de los tres maridos. Lo conté bien. Hice hasta la voz.
      ~ [Uno de la barra] ¡Y el zapato! ¡Di lo del zapato!
      ~ Cuando me volví, ella estaba detrás, con la bandeja apoyada en la cadera.
      ^a¿Y el final? ^nNo les has contado el final.
      - Rox…
      ^aQue luego salió corriendo, el pobre, con un pie descalzo. ^r¡Aplaudid, hombre, que se lo ha currado!
      ~ Aplaudieron. Ella sonreía con todos los dientes. Dejó la bandeja delante de mí y dijo lo siguiente muy bajito.
      ^wEso te lo conté a ti.`)),
  odile: (g) => escena(g, 'odile', () => g.di('odile', `
      ~ Habíamos quedado a las cinco. El aniversario de Harold. Me había dicho dos veces que era importante y las dos veces le dije que sí.
      ~ Llegué a las seis y cuarto. Me había parado a ayudar a uno con una rueda. La rueda la podía haber cambiado él.
      ~ Odile estaba recogiendo unas sillas plegables. Había puesto dos. En una seguía el programa, escrito a mano. «Unas palabras, por Leo.»
      ? Lo siento. Me he liado | a
      ? ¿Puedo decirlas ahora? | b
      =a
      ^hEs que pilla lejos, ¿no?
      =b
      ^nYa se ha ido la luz.
      ==
      - Odile.
      ^nNo pasa nada. ^aSi aquí lo hacen todos.
      ~ Plegó la segunda silla y se pilló el dedo. No dijo ni ay.
      ^kYo creía que tú ya no eras de ésos.`)),
  iris: (g) => escena(g, 'iris', () => g.di('iris', `
      ^nHoy me han traído tres infusiones, una almohada de lavanda y una receta de la abuela del cartero. ^pPara dormir.
      - ¿Qué receta?
      ^eConsiste en contar ovejas muertas. ^n¿A quién se lo ha dicho?
      ~ Se lo había dicho a Nell. Le había dicho que la doctora no dormía desde hacía años y que no lo contara. Nell lo había contado con esa misma frase.
      ? Estaba preocupado por usted | a
      ? A Nell. Sólo a Nell | b
      =a
      ^nEso es un motivo. ^eNo es un permiso.
      =b
      ^nDecírselo a Nell es como ponerlo en el campanario.
      ==
      ^oVoy a contarle cómo funciona esto. La gente de aquí me enseña sus manchas, sus bultos y sus miedos porque cree que yo no tengo ninguno. ^nHoy me han mirado la cara antes de sentarse.
      ~ Se quitó los guantes, los dejó en la mesa, uno encima del otro, y abrió el libro de citas.
      ^fNo tengo hueco, señor Marsh.`)),
  sunny: (g) => escena(g, 'sunny', () => g.di('sunny', `
      ~ Quería darle una sorpresa. El motor de *Perdón* llevaba una semana en el banco, a medio montar, y yo me había aprendido el plano. Me quedé hasta las dos. Arrancó a la primera.
      ~ Sunny lo estaba mirando. Estaba en marcha, suave, sin un tirón.
      - Está arreglado.
      ^nYa lo oigo.
      ~ Lo apagó.
      ? ¿No te alegras? | a
      ? ¿He hecho algo mal? | b
      =a
      ^t¿Tú sabes cuántas veces lo ha montado mi padre? ^nCuarenta. Y cada vez apuntaba una cosa. Yo iba por la treinta y nueve.
      =b
      ^nNo. ^tLo has hecho perfecto. ^kEse es el problema.
      ==
      ~ En el banco había unas etiquetas pequeñas, con flechas, escritas por ella. Las había apartado yo para que no estorbaran.
      ^nTodo el mundo me quita las cosas de las manos para hacérmelas más rápido. ^eY ahora tú, que ni sabías por dónde se abre una batidora.
      ~ Se metió debajo de otra lancha. Sólo se le veían las botas.
      ^kCierra al salir.`)),
  vivian: (g) => escena(g, 'vivian', () => g.di('vivian', `
      ^aMe ha llamado una amiga de Portland. ^nTrabaja en el registro civil. ^aDice que un señor Marsh, muy educado, preguntó ayer si yo había estado casada de verdad.
      ~ Había llamado desde la cabina. Di mi nombre porque me pareció más honrado.
      ? Tenía que saberlo | a
      ? Podía haberle preguntado a usted | b
      =a
      ^nClaro. ^aTodos tienen que saberlo.
      =b
      ^nPodía. ^tLe habría contestado. Eso es lo ridículo.
      ==
      ^p¿Y qué le dijeron?
      - Que sí.
      ^aQué alivio, ¿verdad?
      ~ Volvió a encenderse la sonrisa. La de la nevera. Estaba perfecta.
      ^nNo se preocupe, señor Marsh. Es lo que hace todo el mundo. ^bEs que por un momento se me había olvidado que usted también era todo el mundo.`)),
};

// ---------- lo que cuesta arreglarlo ----------
export const ARREGLO = {
  clara: (g) => escena(g, 'clara', async () => { await g.di('clara', `
      ~ Puse encima del mostrador mi cuaderno. El de las tapas de hule. No se lo había enseñado a nadie.
      ^nEso no es correo.
      - Es lo que llevo apuntado desde que llegué. Está todo.
      ^p¿Para qué lo quiero?
      - Para que estemos igual.
      ~ Le dio la vuelta al cuaderno sin abrirlo. Luego lo abrió por la mitad, que era justo por donde yo no quería.
      ? Quedarme mientras lo lee | a
      ? Decirle que hay una página mala | b
      =a
      ~ Leía despacio. Yo miré el casillero. Sé cuántas llaves tiene porque las conté tres veces.
      =b
      - La del martes es mala.
      ^nEntonces empiezo por ésa.
      ==`); await g.cine.pausa(1.8); sfx('hoja'); await g.di('clara', `
      ^nAquí pone que tengo «cara de estar escuchando una gotera».
      - Sí.
      ~ Cogió el lápiz de detrás de la oreja. Pensé que iba a tacharlo. Corrigió una tilde.
      ^nY «mostrador» no lleva hache. ^a¿En qué estarías pensando?
      ~ Se lo guardó debajo del brazo.
      ^gMe lo quedo hasta mañana. ^cY la mía no vuelvas a leerla. Si quieres saber algo que ponga, me lo preguntas. ^nA lo mejor te lo digo.
      * rel clara 3`); }),
  vera: (g) => escena(g, 'vera', async () => { await g.di('vera', `
      - Vengo a declarar.
      ^p¿Sobre qué?
      - Sobre un robo. El del folio tres.
      ~ Vera metió una hoja en la máquina sin decir nada. Puso la fecha. Esperó con los dedos encima de las teclas.
      ? Contarlo tal como fue | a
      ? Contarlo tal como fue, con el café | b
      ==
      ~ Dicté despacio para que le diera tiempo. «El declarante aprovechó que la agente estaba al teléfono.» Levantó una ceja al llegar a «aprovechó», pero lo escribió.`); sfx('tecla'); await g.cine.pausa(1.2); g.dinero(-Math.min(10, g.S.money)); sfx('coin'); await g.di('vera', `
      ^nDiez dólares de multa. ^pFirme aquí.
      ~ Firmé. Pagué. Me dio un recibo y grapó la declaración al expediente, justo detrás del folio tres.
      ^nAsí consta que salió de esta casa y que volvió. ^tCon esto, a lo mejor un juez lo admite. ^cNo estaba usted obligado.
      - Lo sé.
      ~ Me miró como se mira algo que pesa más de lo que parecía.
      ^nSiéntese, Marsh. ^hYa que ha pagado.
      * rel vera 3`); }),
  rox: (g) => escena(g, 'rox', async () => { await g.di('rox', `
      ~ Había once personas. Las conté desde el escenario. Rox estaba secando un vaso y no levantó la cabeza.
      - La otra noche conté una cosa que no era mía.
      ~ [Uno de la barra] ¡El zapato!
      - Era una historia buena porque era de ella. Yo sólo hice la voz. Así que ahora voy a hacer el ridículo con algo mío.
      ? Cantar | a
      ? Cantar mirando al suelo | b
      ==`); sfx('acople'); await g.cine.pausa(1); await g.di('rox', `
      ~ Canté la primera estrofa de una nana. Es lo único que me sé. Desafiné en la segunda línea y ya no volví a encontrar el tono. El pianista intentó seguirme. Hacia la mitad lo dejó por imposible.
      ~ Nadie se rió. Fue bastante peor.
      ~ En el último verso oí otra voz por debajo, muy floja, tirando de la mía hacia donde tenía que ir. Rox seguía con el vaso en la mano.`); await g.cine.pausa(1.6); await g.di('rox', `
      ^pHijo mío. ^nQué espanto.
      - Ya.
      ^nHas subido tú solo a eso. ^gDelante de estos buitres.
      ~ Me quitó el micro y lo dejó en su sitio. Luego me arregló el cuello de la camisa, de un tirón.
      ^nLo que yo te cuente después de cerrar se queda después de cerrar. ^f¿Estamos?
      - Estamos.
      ^aPues bájate, Leo. Que me vacías el local.
      * rel rox 3`); }, { leo: [3.4, -1.5, 0.1], ella: [-1.6, -2.5, 0.5], cam: [[1.2, 1.55, 1.5], [2.8, 1.2, -1.5], -0.02] }),
  odile: (g) => escena(g, 'odile', async () => { await g.di('odile', `
      ~ Subí a las cinco y media de la mañana. Helaba. Harold tenía hojas pegadas y una cagada de gaviota en la hache.
      ~ Lo froté con el cepillo hasta que se me durmieron las manos. Después saqué el papel que no había leído y se lo leí. Eran cinco líneas. Me salieron cortas.
      ~ Cuando acabé, Odile estaba en la verja. No sé desde cuándo.
      ? No te he oído llegar | a
      ? He llegado tarde otra vez | b
      =a
      ^nHe llegado hace un rato. ^pNo quería interrumpir a Harold.
      =b
      ^nA las cinco y media de la mañana no se llega tarde a ningún sitio.
      ==`); await g.cine.pausa(1.4); g.gasta?.(6, 'manos'); await g.di('odile', `
      ~ Se agachó y tocó la piedra. Estaba mojada.
      ^nTe has dejado el canto de abajo. ^gNadie se acuerda del canto de abajo.
      ~ Me quitó el cepillo y lo hizo ella. Con el otro codo me empujó un termo.
      ^pLo del final, lo de que «a las cinco y cuarto seguía habiendo luz»… ^c¿lo has escrito tú?
      - Ayer.
      ^nA Harold le ha gustado. ^aY mira que es difícil.
      * rel odile 3`); }, { hora: 6.2 }),
  iris: (g) => escena(g, 'iris', async () => { await g.di('iris', `
      - Vengo a darle algo para que lo cuente usted.
      ^nYo no cuento nada, señor Marsh.
      - Por eso.
      ~ Cogí un formulario del montón y empecé a rellenarlo. Nombre. Edad. «Motivo de la consulta.»
      ? Escribir lo de la cabina de teléfono | a
      ? Escribir lo del olor de la casa de mi padre | b
      =a
      ~ «El paciente marca un número que no existe desde 1974 y espera a que lo cojan. Duración: años.»
      =b
      ~ «El paciente no ha cambiado el jabón desde que tenía nueve años, por si ella volvía y no reconocía la casa.»
      ==
      ~ Se lo pasé. Lo leyó de pie. Leía como leen los médicos, primero el final.`); await g.cine.pausa(2); await g.di('iris', `
      ^t¿Lo sabe alguien?
      - Ahora usted.
      ~ Sacó la pluma. En «Tratamiento» no puso nada. En «Confidencial» hizo una cruz y apretó.
      ^nCuatro. ^oDuermo cuatro horas. Los domingos, cinco. ^pDesde que tenía veintiún años.
      - ¿Lo apunto?
      ^nNo. ^cRecuérdelo usted.
      ~ Guardó mi ficha en el cajón con llave, no en el archivador. Buscó en el libro de citas.
      ^nParece que tengo un hueco. ^h¿Le viene bien ahora?
      * rel iris 3`); }),
  sunny: (g) => escena(g, 'sunny', async () => { await g.di('sunny', `
      ~ *Perdón* estaba otra vez en el banco, en piezas. Sunny salió de debajo de la lancha.
      ^e¿Qué has hecho?
      - Lo he desmontado. Está como lo dejaste. He puesto las etiquetas donde estaban.
      ~ Me había costado toda la mañana. Montar es fácil. Para desmontar algo igual que lo tenía otro hay que pensar como el otro.
      ~ Sunny fue pieza por pieza. Le dio la vuelta a una flecha.
      ? ¿Está bien? | a
      ? Me voy, que tienes trabajo | b
      =a
      ^nEsta iba mirando a la pared. ^pTodas las demás, sí.
      =b
      ^nEspera. ^pEsta flecha iba mirando a la pared.
      ==`); await g.cine.pausa(0.9); g.gasta?.(6, 'manos'); await g.di('sunny', `
      ~ Cogió un lápiz y buscó en el cuaderno de su padre una hoja en blanco. Arriba puso «40». Se quedó mirando el número.
      ^t¿Te puedes sentar ahí? ^nSin tocar. ^pSólo por si me pongo triste.
      - ¿Y si te pones triste qué hago?
      ^nPasarme la del doce.
      ~ Tardó tres horas. Le pasé la del doce dos veces. A la segunda no le hacía falta.
      ^s…¡Arranca! ^k¡Arranca, Leo!
      * rel sunny 3`); sfx('motor'); await g.cine.pausa(1.2); }),
  vivian: (g) => escena(g, 'vivian', async () => { await g.di('vivian', `
      ~ Me senté delante de ella y vacié los bolsillos encima de la mesa. Las llaves. La cartera. Un tornillo. Un billete de ferry sin usar. La carta de mi madre.
      ^p¿Qué es esto?
      - Lo que llevo. Puede mirar lo que quiera. Y preguntarme tres cosas. No tiene que llamar a ningún registro.
      ~ Vivian no tocó nada al principio. Luego cogió el tornillo.
      ^n¿De qué es?
      - No lo sé. Lo encontré el primer día. Me da miedo tirarlo y que se caiga algo.
      ~ La segunda la pensó más.
      ^n¿Alguna vez se ha alegrado de que una mujer no le pidiera que se quedara?
      ? Una vez | a
      ? Todas | b
      =a
      - Una. Me alegré una semana.
      =b
      - Todas. Luego, no.
      ==`); await g.cine.pausa(1.6); await g.di('vivian', `
      ~ La tercera la hizo con el billete en la mano.
      ^pEste billete tiene fecha del día siguiente de llegar. ^n¿Por qué sigue aquí?
      - Iba a contestarle que por el caso.
      ^n¿Y?
      - Se me ha olvidado comprar otro.
      ~ Fue devolviéndome las cosas de una en una. El tornillo se lo quedó.
      ^aEn prenda. ^nMe han mentido muchas veces, Leo. Casi siempre mejor. ^gGracias por hacerlo tan mal.
      * rel vivian 3`); }),
};

// mientras sigue dolida y aún no toca arreglarlo
const TODAVIA = {
  clara: '^nAhora estoy ocupada.\n~ Estaba sacando punta a un lápiz que ya tenía punta.\n~ Pensé que no me bastaba con pedir perdón. Tendría que darle algo que me costara lo mismo.', vera: '^nEstoy de servicio.\n~ El expediente ya no estaba encima de la mesa. Había una llave nueva en el cajón.\n~ Si quería que volviera a fiarse, tendría que constar por escrito.', rox: '^n¿Solo o con hielo?\n~ No me llamó cielo. Ni nada.\n~ Yo la había dejado en ridículo delante de todos. Aquello no se arreglaba en voz baja.',
  odile: '^nCuidado, que ahí está recién sembrado.\n~ Habló conmigo como se habla con una familia.\n~ A Harold le debía unas palabras. Y habría que llegar antes que ella.', iris: '^nNo tengo hueco.\n~ El libro de citas estaba en blanco. Lo tapó con el brazo.\n~ Yo sabía una cosa suya y ella no sabía ninguna mía. Por ahí habría que empezar.', sunny: '^nPuedes dejarlo ahí.\n~ No había traído nada.\n~ El motor seguía en el banco, funcionando perfectamente. Era lo que peor le sentaba.', vivian: '^aQué considerado es usted siempre.\n~ La frase estaba envuelta para regalo. Dentro no había nada.\n~ Si quería que se fiara de mí, tendría que dejarme registrar.',
};

const hecho = (S, id, k) => !!S.flags[k + '_' + id], viejo = (g, id) => (g.trama.vidas[id] || []).some((h) => g.S.done.includes(h.id) || g.S.q[h.id]);
// 'hielo' mientras no se ha roto, 'roto' mientras está dolida, '' si todo va bien
export function frio(g, id) { const S = g.S, r = S.rel[id]; if (!AMORES.includes(id) || !r?.met) return ''; if (!hecho(S, id, 'hielo') && r.e < 2 && !viejo(g, id)) return 'hielo'; return hecho(S, id, 'roto') && !hecho(S, id, 'hecho') ? 'roto' : ''; }
// las partidas que ya iban por la amistad no dan marcha atrás
export const arreglada = (g, id) => !AMORES.includes(id) || hecho(g.S, id, 'hecho') || g.S.rel[id]?.e >= 3 || g.S.done.includes((g.trama.vidas[id] || [])[2]?.id) || !!g.S.q[(g.trama.vidas[id] || [])[2]?.id];
export const etapa = (g, id, e) => { const f = frio(g, id); return f === 'hielo' ? MOTE[id] : f === 'roto' ? DOLIDA[id] : ETAPAS[e]; };
export const mote = (id) => MOTE[id];
export const falta = (g, id) => { const f = frio(g, id); return f === 'hielo' ? 'Todavía no le caigo bien. Hablar con ella otro día, sin empujar.' : f === 'roto' ? 'He metido la pata. Pedir perdón no basta: hay que volver mañana y arreglarlo.' : ''; };
// ¿toca meter la pata? Con dos historias vividas, otro día y sin nada entre manos
const toca = (g, id) => { const S = g.S, H = g.trama.vidas[id] || [], r = S.rel[id]; return !hecho(S, id, 'roto') && !arreglada(g, id) && H[1] && S.done.includes(H[1].id) && !H.some((h) => S.q[h.id]) && S.day > (r.ult ?? 0) && !S.cita && (id !== 'clara' || !!S.flags.libre); };
const sitio = (g, id) => (g.auto && !g.sitios) || aqui(g, ESC[id].en);

// lo que pasa al hablarle, si no está para historias. Devuelve null si todo va bien
export function responde(g, id) {
  const S = g.S, r = S.rel[id], T = g.trama; if (!AMORES.includes(id) || g.hora.on) return null; const f = frio(g, id), nuevo = r.hoy !== S.day, dia = () => { r.hoy = S.day; };
  const vive = (k, t) => T.solo(async () => { dia(); S.flags[`${k}_${id}`] = S.day; await t[id](g); g.etapa(id); g.avanza(0.5); g.sync(); g.save(); });
  if (f === 'hielo') { if (!nuevo) return 'seco'; const n = r.ro || 0; if (n >= 2 && sitio(g, id)) return () => vive('hielo', HIELO); if (n >= ROCE[id].length) return 'seco'; return () => T.bloque(async () => { dia(); r.ro = n + 1; await g.di(id, ROCE[id][n]); g.trato(id, 1); g.sube('labia', 2, 'habla', id); }, id); }
  if (f === 'roto') { if (!nuevo) return 'herida'; if (S.day > S.flags['roto_' + id] && hecho(S, id, 'aun') && S.day > S.flags['aun_' + id] && sitio(g, id)) return () => vive('hecho', ARREGLO); return () => T.bloque(async () => { dia(); S.flags['aun_' + id] ||= S.day; await g.di(id, TODAVIA[id]); }, id); }
  if (nuevo && toca(g, id) && sitio(g, id)) return () => vive('roto', RECAIDA).then(() => { r.p = Math.max(0, r.p - 3); });
  return null;
}
