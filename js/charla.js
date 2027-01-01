import { CHARLA3, SALUDO3 } from './trio.js';
// Comidas, conversaciones del día, saludos al pasar y ratos juntos.
// CHARLA: t guion · e/e2 etapa mínima/máxima · c/c2 capítulo mínimo/máximo · si condición · pri antes que nada · rep se puede repetir · en dónde se puede decir (sitios.js)

// la sopa de cada mañana, con Nell delante o con su nota
export const SOPAS = {
  nell: ['«¿A ti te gustaba el puerro?» Le dije que sí. Nell se volvió hacia la cocina. «¡Clara! ¡Que sí le gusta!»', 'Nell me miraba desde la puerta. «Le falta sal», dijo. Puse la mano encima del salero.', '«¿Por qué comes tan deprisa, hijo?» No me había dado cuenta. Nell se sentó conmigo hasta que acabé.', 'Me untó un trozo de pan con el ajo que había quedado en el fondo. «Prueba.» Luego se hizo otro para ella.', '«Sopla, Leo.» Esta vez me lo dijo a tiempo.', 'Había ido dejando la zanahoria en el borde del plato. Nell me la volvió a meter con el dedo.', 'Le dije que había dormido bien. Nell me apartó el pelo de la frente para verme los ojos. «Ya, ya.»'],
  sola: ['Entre los dos platos asomaba una punta del papel de siempre. *«306. CALIENTE»*. Lo saqué con cuidado de que no se mojara.', 'Nell había añadido a lápiz *«Ojo con la guindilla»*. La encontré partida por la mitad. La otra mitad me la había comido ya.', 'Me había dejado el pan envuelto en la servilleta. Todavía estaba tibio por la parte de abajo.', 'De las diez mesas del comedor, Nell me había puesto el cubierto en la única desde la que se veía la tele de la cocina.', 'Debajo de *«306. CALIENTE»* ponía *«Hoy bajo tarde. Si quieres más, entra»*. Entré.'],
};
// lo que se come en la barra de Benny y lo que sale de la libreta de Ada
export const PLATOS = {
  hamburguesa: ['«Dime qué tal, que he cambiado de carnicero.» Benny se inclinó por encima del mostrador. «Y si viene el otro, tú no sabes nada.»', 'Me chorreó la salsa hasta el codo. Benny me sujetó la hamburguesa mientras me remangaba.', '«La lechuga es de mi huerto.» Bajó la voz. «De momento sólo me ha salido ésa.»', 'Estaba cruda por dentro. Se la enseñé a Benny y se puso tan colorado que acabé pidiéndole perdón.'],
  tarta: ['Benny cortó la tarta de calabaza por el lado más tostado. Se había fijado en que me gustaba.', 'Llevaba nata en la punta de la nariz. Me vi al salir, en el retrovisor de una furgoneta.', '«¿Te gusta? La hago yo.» Al otro lado del cristal pasó Nell con el molde vacío. Benny se agachó a por el cambio.'],
  guiso: ['*«Que apenas hierva»*, ponía en la libreta. Acerqué la oreja a la cazuela. Aún tuve que bajar un poco el fuego.', 'En la silla de mi madre se comía muy bajo. Busqué un cojín y encontré dos, atados juntos con una cinta.', 'Mientras se enfriaba el guiso limpié un redondel en el cristal empañado. Desde la mesa se veía llegar a la gente un buen trecho antes de que llamaran.'],
  asado: ['Le eché limón al pescado y me escoció un corte que no sabía que tenía.', 'Antes de meterlo en el horno medí el pescado a palmos. Dos y un poco. Me habría gustado que lo viera Gus.'],
  revuelto: ['En la receta de las setas había una mancha de mantequilla justo donde decía cuánto ajo. Me pasé un poco.', 'Se oía el viento en el tubo de la cocina. Fui rebañando la sartén con pan hasta que no hizo falta sacar un plato.'],
  compota: ['Encontré un trozo de canela en rama entre las manzanas. Lo sequé con la servilleta y volví a meterlo en el tarro.', 'Me la comí aún templada. De pequeño me gustaba fría y mi abuela me dejaba el cuenco en el alféizar.'],
};
export const TRAGOS = {
  copa: ['El primer trago de bourbon me calentó hasta las orejas.', 'Me duró la copa una cara entera del disco. Al darle la vuelta pedí otro dedo.', 'Se me pegó un hielo al labio. Lo solté con la lengua, de espaldas a la barra.', 'Esperé a que se derritiera un poco el hielo. Así me gustaba más.'],
  cafe: ['Me había propuesto tomarme el café y subir a acostarme. Acabé pidiendo el periódico.', 'Rox me giró la taza para que cogiera el asa sin dejar el lápiz.', 'Al soplar se me derramó un poco en el platillo. Esperé a que se volviera Rox para bebérmelo.'],
};
export const SALUDO = {
  ...SALUDO3,
  vera: ['Marsh. Un segundo.', '[poli]Puede pasar. Ya he terminado.', '¿Sabe que lleva el bolsillo descosido?', 'Hoy salgo a las seis. En principio.', 'Átese el cordón, que lo va pisando.'],
  odile: ['¡Leo! ¿Me quitas una hojita del pelo?', 'Hoy he subido por la tapia. Se me han quedado las llaves dentro.', 'A Harold ya le he dado recuerdos tuyos.', '¿Vas con tiempo? Tengo un rato hasta el entierro.', '¿Te gustan los crisantemos? Me han sobrado un montón.'],
  rox: ['[bar]¿Qué te pongo, cielo?', '[bar]Ah, eres tú. Pasa por aquí detrás.', '[bar]Dime que no he salido a cantar con esto en los dientes.', '[bar]Siéntate un rato, anda. Te hago sitio.', '[bar]¿Tú me oyes bien desde el fondo?', '[fuera|benny]¿Adónde vas tan serio, cielo?', '[fuera|benny]Ay, qué luz. ¿Siempre hay tanta?', '[fuera|benny]Luego te veo, ¿no?'],
  clara: ['[hotel]Un momento, que tengo a uno al teléfono.', '[hotel]¿Ha quedado café abajo?', '[hotel]Cuidado en el tercer escalón. Ya he avisado.', 'Hay un poco de tinta ahí, al lado de la nariz.', '[hotel]Cincuenta y seis… Un momento, por favor.', '[fuera|capilla]¿Queda alguien en recepción?', '[fuera|capilla]He salido. Mírame.'],
  iris: ['¿Desde cuándo cojea de ese pie?', 'Ahora suelte el aire. Despacio.', '[clinica]Quédese un momento ahí, a la luz.', '[clinica]¿Quiere llevar las negras?', '¿Sigue despertándose a la misma hora?'],
  sunny: ['[taller]¡Leo! ¡Mira, mira lo que hace ahora!', '[taller]¡Escucha! ¿A que ya no da los golpecitos?', '[taller]¡Que está recién pintado! ¿Dónde te has dado?', '¡Hoy sí que la saco al agua!', '¡Leo! ¡Espera, que voy para allá también!', 'Si ves una tuerca por ahí, ¡es mía! ¡Una de latón!'],
  bell: ['¡Hombre, muchacho! ¿Qué tal por el hotel?', 'Voy para arriba. ¿Algo que llevar?', 'Hoy se ha podido desayunar en cubierta.', '¿Un poco de pan? Está recién hecho.', '¿Hay que avisar a alguien para la vuelta?'],
  gus: ['No.', '…', 'Ya.', '[fuera]Pica poco.', 'Hm.'], nell: ['Ponte algo encima, anda.', '¿Qué es eso de que ya has comido?', 'Enderézate un poco, hijo.', 'Te guardo un plato. Luego vienes.', '[hotel]¡Despacio, que acabo de fregar!'],
  benny: ['Un poco más bajo, Leo, por favor.', '[benny]¿Se me ve desde fuera con esto puesto?', '¿Tú sabes cuánto vive una gaviota?', '[benny]Si quieres una hamburguesa te la hago ahora, que estoy solo.', 'Oye, cuando yo me callo, ¿tú oyes un zumbido?'],
  lasalle: ['Buenas noches. Perdone, ¿ha desayunado usted ya?', '¿Han venido los músicos en el de la mañana?', 'Yo tenía un jersey igual. Me lo hizo mi señora.', 'Si ve a Ada, dígale que puede subir.', '¡Pero si la última vez venía usted de pantalón corto!'], vivian: ['¿Sigue usted sin fumar?', 'Señor Marsh, qué bien. Ya conozco a alguien.', '[fuera]¿Me da el brazo hasta la esquina? Hay adoquines.', '¿Se me ha corrido el rímel?', 'Pase usted delante, que me he perdido.', 'Anoche le oí escribir. ¿Pudo acabarlo?'], dorian: ['[fuera]Señor Marsh, ¿me acompaña un trecho?', 'Si preguntan por mí, sigo de vacaciones.', '¿Ha visto qué tarde se nos ha hecho?', 'Le falta un botón. Lo he visto en la escalera.', '¿Qué se cuenta de mí por el hotel?'],
};
const R = (t, en) => ({ t, rep: 1, en });
export const CHARLA = {
  ...CHARLA3,
  vera: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `
      ^pLa señora Lasalle me ha pedido fuego.
      - A mí también.
      ^nLe he dicho que no tenía.
      ~ Se sacó la piruleta de la boca y la miró al trasluz.
      ^p¿A usted le ha preguntado qué se oye a través de la pared?
      - No.
      ^nCompruébelo. Y si le pide que le guarde algo, ábralo delante de ella.` },
    { en: 'poli', t: `
      ^n¿Le importa quedarse aquí cinco minutos?
      - Claro que no. ¿A quién esperamos?
      ^pA nadie. ^cLlevo desde las ocho sin hablar con nadie.
      - Pues dígame dónde me siento.` },
    { t: `
      ^nVamos a ensayar. Pregúnteme a qué hora llegué a casa.
      - ¿A qué hora llegó usted a casa?
      ^nA las diez. ^pAhora pregúnteme dónde oí el boletín de las diez.
      - ¿Dónde lo oyó?
      ^nEn el Medianoche.
      ~ Fui a decirle que se había equivocado. Vera asintió.
      ^aEso. ^nPruebe con los demás.
      * attr labia 3` },
    { c: 2, en: 'poli', t: `
      ^p¿Es suya la bicicleta de la puerta?
      - No.
      ^nMenos mal. ^pAhí ya tuve que multar al cura.` },
    { e: 2, t: `
      ^nEn la ciudad llevaba Homicidios. Un caso tapaba al otro.
      - ¿Y aquí?
      ^pAquí hay uno. De hace doce años. ^nMe lo llevo a casa los fines de semana. Y aquí los fines de semana son larguísimos.` },
    { e: 2, t: `
      ~ A Vera se le cayó la piruleta. Rodó hasta mi zapato.
      ^nEra la última.
      - Está casi entera.
      ^cYa. Llevaba toda la mañana sin morderla. ^pEs cuestión de disciplina.
      ? ¿Siempre son de fresa? | a
      ? ¿Quiere un chicle? | b
      =a
      ^pProbé las de limón. Un detenido me preguntó si estaba triste.
      - ¿Y qué le dijo?
      ^hLe quité dos días.
      =b
      ^s¿Tiene?
      ~ Partí el último por la mitad.
      ^aGracias. ^pDeme también el papel, que envuelvo a la difunta.
      * rel vera 1
      ==` },
    { e: 2, c: 4, t: `
      ^pLe he quitado una cosa de la ficha.
      - ¿Se puede saber qué?
      ^n«De paso».
      - No sé cuánto voy a quedarme.
      ^iYa. ^nSi hace falta lo vuelvo a poner.` },
    { e: 3, t: `
      ~ Me quitó una pelusa del cuello del abrigo. Le quedó la mano apoyada en el hombro.
      ^vPerdone.
      - Deje.
      ~ Con la otra me colocó bien el cuello.` },
    { e: 4, en: 'fuera', t: `
      ^nLeo, venga un…
      ~ Pasaron dos hombres. Vera esperó a que doblaran la esquina.
      - Ya se han ido.
      ^cSí. ^p¿Le importa que le llame así delante de la gente?` },
    R(`
      ^p¿Ha oído un silbido?
      - He sido yo.
      ^nAh. Siga.`), R(`^nAcabo de hacer la ronda. ^p¿Ha visto usted abierto el estanco?`), R(`
        ^p¿Ha dormido algo?
        - Un par de horas.
        ^nIgual que yo. ^p¿Le hago un café?`, 'poli'),
  ],
  odile: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `
      ^a¡Ya sé cómo se hace! Pisas primero con la punta y así no se te clava el tacón en la hierba.
      - ¿Quién te ha enseñado?
      ^nLa del sombrero. Iba a ver a Lena. ^pMe ha pedido que me aparte un poquito. ^kY a Lena le ha dicho «Perdona, que es un momento».` },
    { en: 'fuera', t: `
      - ¿No te da miedo quedarte aquí de noche?
      ^pUn poco, al cerrar la verja. ^nHasta que llego a las casas no hay luz. ^a¿Bajas conmigo?` },
    { t: `
      ^p¿Se me nota mucho por detrás?
      - ¿El qué?
      ^a¡Qué bien! ^nMe he sentado en el barro. Por eso me hago las faldas negras.` },
    { t: `
      ^aLe he tocado un pasodoble a Harold. Justo al acabar me ha caído a los pies un clavel de los suyos.
      ^p¿Tú crees que era para mí?
      ? Claro, te lo ha tirado a ti | a
      ? Habrá sido el viento | b
      =a
      ^g¿Me lo pones aquí? ^aCon el rabito detrás de la oreja aguanta.
      * rel odile 1
      =b
      ^pPuede ser. ^nSe lo voy a dejar en agua de todas formas.
      ==` },
    { e: 2, t: `
      ^nDe pequeña enterraba los bichos en una caja de puros. ^iMi madre me llevó al médico.
      - ¿Por eso?
      ^aEs que la guardaba en la mesilla. ^nMe dejaron hacerles un sitio en el jardín.` },
    { e: 2, c: 5, si: (g) => g.S.done.includes('o3'), en: 'capilla', t: `
      ^p¿Me sujetas el libro por abajo?
      - ¿Te paso las páginas?
      ^aDe eso ya se ocupan.
      ~ La hoja se levantó un poco por la esquina. Odile repitió dos compases hasta que acabó de pasar.` },
    { e: 3, t: `
      ^s¡Anda, a ti también te sale aquí!
      ~ Juntó la palma de su mano con la mía. Teníamos un callo en el mismo sitio.
      - Será de la pala.
      ^gSí. ^yEspera un poquito.` },
    { e: 3, t: `
      ^pLeo, ¿tú tienes sitio en el cementerio de tu pueblo?
      - Que yo sepa, no.
      ^cAh. ^p¿Te importa que deje libre el de al lado del mío?` },
    { e: 4, t: `
      ^yAnoche soñé que éramos viejísimos. Me acompañabas a comprar cortinas.
      - ¿Y cuáles cogimos?
      ^gUnas de cuadritos. ^aEsta mañana he visto unas iguales. Ven, que te las enseño.` },
    R(`^aHoy tengo la tarde libre. ^p¿Tú también?`), R(`~ Tarareaba una de misa. Me sabía la segunda voz y la hice muy bajito. Odile volvió a empezar.`), R(`^nHoy se cava estupendamente. ^a¿Te apetece un rato? Te dejo la grande.`, 'fuera'),
  ],
  rox: [
    { pri: 1, si: (g) => g.S.flags.vivian, en: 'bar', t: `
      ^e«Qué bajito.» Eso ha dicho la señora Lasalle de mi escenario. ^nCoge ese extremo, cielo.
      - ¿Lo vas a subir?
      ^aLo voy a sacar un poco. Me ha enseñado dónde ponerlo para que se me vea desde la puerta.
      ~ Entre los dos lo adelantamos un palmo.
      ^p¿Te has fijado en los zapatos que lleva? Los ha cosido ella. ^nYo también he andado de gira con un solo par.` },
    { t: `
      - ¿Y el nombre de Medianoche?
      ^hA esa hora cerraba yo antes.
      - ¿Y qué pasó?
      ^nQue me quedaba a tomar la última con los que se quedaban a ayudarme a cerrar.` },
    { en: 'bar', t: `
      ^p¿Me vas a pedir otro?
      - No.
      ^nPues quítame el vaso de aquí, que llevo un rato a punto de echarte.` },
    { en: 'bar', t: `
      ~ Estaba fregando y cantaba bajito. Cerré el grifo para oírla mejor.
      ^aAnda, sigue tú.
      - No me la sé.
      ^nCon los platos, cielo.` },
    { e: 2, t: `
      ^p¿En qué mes estamos?
      - Octubre.
      ^nAh, pues éste es del año pasado.
      ~ Me enseñó un sobre con matasellos de marzo.
      ^hEs mi tercer marido. Me felicita por mi cumpleaños. ^pDebo de haberle dicho veinte veces que es en julio.` },
    { e: 2, c: 3, t: `
      ^nEn el setenta y seis iba a grabar un disco en la ciudad. Hasta el muelle llegué.
      - ¿Qué pasó?
      ^pBajó del barco un hombre con una jaula de canarios. Me preguntó dónde podía desayunar.
      - Y lo acompañaste al hotel.
      ^oSí. ^nYa había vuelto a casa a dejar la maleta antes de que llegara el barco.` },
    { e: 2, en: 'bar', t: `
      ^nBájale la tapa al piano, ¿quieres?
      - ¿Se ha acabado por hoy?
      ^pYo sí. ^iY si lo dejo abierto me siento ahí hasta las tantas a ver si me sale.` },
    { e: 3, en: 'bar', t: `
      ~ Al ir a coger la copa le cogí dos dedos. Aflojé la mano. Ella no.
      ^uCielo, tengo gente esperando.
      - Ya voy.
      ~ Me quedé un poco más.` },
    { e: 4, t: `
      ^aAnoche te quedaste frito. Hasta roncaste un poco.
      - Haberme despertado.
      ^hTe desperté, cielo. ^gDijiste que te quedabas y te diste la vuelta.` },
    { e: 3, c: 5, t: `
      ^pAquella noche Victor invitó a todos. Yo estaba cantando.
      - ¿Te acuerdas de a quién invitó?
      ^tDe los de la primera mesa, sí. ^nA los demás no los veía con el foco.` },
    R(`^a¿Lo de siempre? ^nDime que sí, que ya te lo he puesto.`, 'bar'), R(`^pA ver, ¿así se me oye? ^nHoy voy a tener que cantar pegada al micro.`, 'bar'), R(`~ Me guiñó un ojo por el espejo. Tardé en darme cuenta de que me estaba señalando el trapo.`, 'bar'),
    R(`^aVoy a por hielo. ^nSi me ves volver con otra cosa, tú no has visto nada.`, 'fuera|benny'), R(`^nDe día no me conoce nadie, cielo. ^hAyer me preguntó la hora uno que se sabe todas mis canciones.`, 'fuera|benny'), R(`^p¿Tú crees que va a llover? ^nHe tendido cuatro manteles.`, 'fuera|benny'),
  ],
  clara: [
    { c: 7, pri: 1, si: (g) => g.S.discos.includes('d6'), en: 'hotel', t: `
      ^p¿Qué llevas ahí? Te vas a cargar la funda.
      ~ Se la di. Sin sacar el disco, fue leyendo los títulos con la uña. Se paró en el último.
      ^s¡Anda! ^iSi hasta tengo bien el título.
      - ¿Es la que cantas tú?
      ^gLa cantaba mi madre. Yo ya no sé si el final me lo he inventado o qué.
      - Salimos de dudas en un momento.
      ^s¡Espera!
      ~ Tenía el brazo del tocadiscos levantado.
      ^cDéjamelo aquí, ¿quieres? ^pMañana ven un poco antes de que abra y lo oímos juntos.` },
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `
      ^nVivian está en la 305.
      - La de la gotera.
      ^cSí. ^nMañana la cambio.
      ~ Abrió la libreta por el plano de las habitaciones.
      ^pAnoche le cantó a papá. A la mitad de la canción ya estaba dormido. ^oY yo llevo cuatro años subiéndole la pastilla y el vaso de agua.` },
    { c2: 2, en: 'hotel', t: `
      ^n¿Mucha prisa?
      - Depende.
      ^pHay que sujetar una silla mientras encolo una pata. ^nEl grifo ya lo he arreglado yo.` },
    { en: 'hotel', t: `
      ~ Al llegar a sesenta, Clara dejó de contar toallas.
      - Sesenta y una.
      ^nUn momento. ^pAda me hacía parar aquí para mirar por la ventana. Decía que se me iba a estropear la vista.
      ~ Miré yo también. Se veía un trozo de tejado.` },
    { c2: 5, t: `
      ^nPapá quiere saber si la orquesta cena antes de tocar o después.
      - ¿Y qué le ha dicho?
      ^aQue antes. ^pAhora me hacen falta ocho nombres para la mesa. Llevo desde el lunes con los mismos cuatro.` },
    { c: 2, e: 2, si: (g) => g.S.flags.cabana, t: `
      ^pOye, ¿a ti Ada te ponía números en los calcetines?
      - Me lo hacía mi abuela. Por carta se lo mandaba ella.
      ^r¡Anda! ^aA mí me faltaba el nueve. ^gMe miraba los pies cada vez que iba a tirar uno por si lo llevaba puesto.` },
    { c: 3, c2: 4, si: (g) => g.S.flags.hermana, en: 'hotel', t: `
      ^pHabríamos dormido en el mismo cuarto, ¿sabes?
      - ¿Tú y yo?
      ^nEn la cabaña. Cabían dos camas si sacábamos el armario.
      - Yo habría querido la de la ventana.
      ^eÉsa era la mía.
      ~ Por un momento me dieron ganas de discutírselo.` },
    { c: 5, si: (g) => g.S.flags.libre, en: 'hotel', t: `
      ~ Clara me puso el café y se quedó de pie con su taza en la mano.
      - ¿Vas a sentarte?
      ^iNo sé. ^pDesde lo del banco no sé muy bien qué hacer cuando te veo.
      - Siéntate aquí.` },
    { e: 3, c: 5, si: (g) => g.S.flags.libre, en: 'hotel', t: `
      ^nMira, donde pone «persona a la que avisar».
      ~ Detrás de mi nombre había tachado «hermano».
      - Déjame ahí, de todas formas.
      ^l¿Sí? ^nPues ponme el teléfono de la editorial también.` },
    { e: 4, en: 'hotel', t: `
      ^uNo va a sonar el despertador.
      - ¿Qué le pasa?
      ^aLe he quitado yo la campanilla. ^cSigue durmiendo.` },
    { c: 6, pri: 1, si: (g) => g.S.done.includes('c6'), en: 'hotel', t: `
      ^kNell ha vuelto a ponerle el plato a papá.
      - ¿Se lo has dicho?
      ^nNo. En cuanto se vuelve, lo quito. ^gHoy ha sido el gato el que ha llegado antes.
      ~ Se rio un poco. Le acerqué la silla.` },
    R(`^nYa está todo. ^pUn momento, ¿he cerrado la puerta de atrás?`, 'hotel'), R(`^aDe momento funciona todo. ^nHasta el ascensor.`, 'hotel'), R(`~ Clara me dio los buenos días sin dejar de sumar. Le oí repetir en voz baja la última cifra.`, 'hotel'),
    { pri: 1, si: (g) => g.S.flags.nana === 'a' && g.S.flags.cabana, en: 'hotel', t: `
      ^pLa otra noche no te lo dije. ^nLo de la canción.
      - Te la cantaba ella.
      ^iCuando me preguntaste dónde la había aprendido, por poco te digo que en casa de tu madre. ^iY luego no te lo dije.
      - Yo creía que se la había inventado para mí.
      ^iYo también lo creía.
      ~ Dobló una servilleta en cuatro. Me di cuenta de que la estaba tarareando otra vez, y de que paraba donde paraba mi madre a coger aire.` },
    R(`^nHe dejado en recepción el cartelito de «Vuelvo enseguida». ^iLa última vez volví a las tres horas.`, 'fuera|capilla'), R(`^p¿Desde aquí se ve la luz de la entrada?\n      - No.\n      ^nPues la he apagado. Muy bien.`, 'fuera|capilla'), R(`^aEstoy paseando. ^nMe lo he apuntado y todo.`, 'fuera|capilla'),
  ],
  iris: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `
      ^p¿La señora Lasalle tiene la habitación junto a la suya?
      - Sí.
      ^nDice que duerme bien.
      - A las cuatro la oigo andar de un lado a otro.
      ^nEso me temía. ^p¿Descalza?` },
    { en: 'clinica', t: `
      ^n¿Fuma?
      - No.
      ^n¿Alcohol?
      - Alguna copa.
      ^p¿Hay alguien a quien quiera avisar si tiene que quedarse aquí?
      ~ Tardé en contestar.
      ^nNo es necesario que me dé el nombre ahora.` },
    { en: 'clinica', t: `
      - ¿No se lía usted jugando con los dos colores?
      ^nA veces. ^pCon las blancas tenía previsto un mate en cuatro y ahora no lo encuentro.
      - ¿Me deja ver?
      ^aPruebe. Siéntese en mi sitio.` },
    { en: 'clinica', t: `
      ^pMire al pie del parte, señor Marsh. ¿Qué falta?
      - No lo sé.
      ^nLa hora del examen. ^tLa dejé en blanco.` },
    { e: 2, c: 3, en: 'clinica', t: `
      ^nPedí este destino porque apenas había urgencias. ^pLlevaba once días aquí cuando trajeron a Lena.
      ~ Aparté el codo de la mesa.
      ^tSí. Ahí.` },
    { e: 2, en: 'clinica', t: `
      ~ Sin dejar de mirar por la ventana, me tomó el pulso.
      ^pSetenta y dos. Cuando ha entrado tenía sesenta.
      - He venido deprisa.
      ^nLleva diez minutos sentado. ^gVoy a soltarle la mano y repetimos.` },
    { e: 3, en: 'clinica', t: `
      ^p¿Le molesta que le explore con guantes?
      - Me extraña que los lleve también para jugar al ajedrez.
      ^iEs que tengo las manos muy frías. ^nEn cuanto toco a alguien se aparta. Sobre todo los niños.
      ~ Le ofrecí la mano. Se quitó el guante derecho y me la cogió. Tuve que hacer un esfuerzo para dejarla donde estaba.
      ^pEstá usted apretando los dientes.
      - Un poco.
      ^lYa se me van calentando.
      * rel iris 2` },
    { e: 3, c: 5, t: `
      ^nHe corregido la hora en la ficha de Lena. ^p¿Quiere verla?
      - ¿Ha firmado?
      ^lSí. ^nCon la fecha de hoy.` },
    { e: 4, t: `
      ^nEsta noche he dormido siete horas seguidas.
      - ¿Y eso?
      ^cNo lo sé. ^gMe apetecía contárselo.` },
    R(`^nHoy tiene usted mejor color. ^pAcérquese.`), R(`^pSi enroco ahora… ^nPerdone. ¿Decía usted?`, 'clinica'), R(`^nAbra la boca. ^aTiene un hilo en el labio.`),
    R(`^nHe salido a andar. Es lo que receto. ^iA mí me aburre bastante.`, 'fuera'), R(`^pEse señor de ahí. ^nLe dije que no cargara peso. ^aLleva una lavadora.`, 'fuera'),
  ],
  sunny: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `
      ^s¡Me ha llamado «encanto»! La del sombrero. ^aMe ha visto con la biela en la mano y me ha dicho «¿Me dejas pasar, encanto?».
      - Estás empapada.
      ^cYa. ^r¡Es que he probado a andar por el pantalán igual que ella!` },
    { t: `
      ^a¡A ver qué tal vas de motores! ¿Esto qué es?
      ~ Me enseñó una pieza llena de grasa.
      ? ¿Un pistón? | a
      ? ¿Una biela? | b
      ? ¿Un pendiente? | c
      =a
      ^n¡Caliente! ^aEl pistón va aquí, mira. Esto es la biela.
      =b
      ^s¡Sí! ^r¡Ven aquí, que te voy a dar un…! ^vUy, perdona. A ver la camisa.
      * rel sunny 1
      =c
      ^r¡Espera, espera!
      ~ Se la arrimó a la oreja y se recogió el pelo con la otra mano.
      ^a¿Me hago otro?
      * rel sunny 1
      ==` },
    { en: 'taller', t: `^e¡Ahora no me hagas esto, bonita, que está Leo! ^iAyer arrancó a la primera. Te lo juro.` },
    { t: `
      ^p¿Tú a veces te imaginas a tu madre de vieja?
      - Con gafas. Las de mi abuela.
      ^gYo a mi padre con toda la barba blanca. ^iAyer hasta le vi una calva aquí detrás.` },
    { e: 2, si: (g) => !g.S.done.includes('s2') && !g.S.q.s2, en: 'taller', t: `
      ^a¡Mi padre grabó un disco aquí, en el taller! Nosotras hacíamos los coros. ^pOye, si das con él, no lo pongas sin mí, ¿eh?
      - Te aviso.
      ^gEs que en un trozo me río y él para de cantar.` },
    { e: 2, c: 4, en: 'taller', t: `
      ^pOye, lo de «Con un uso razonable, durará muchos años», ¿es tuyo también?
      - Sí. Va al final, donde la garantía.
      ^iPues una temporada que estuve bastante mal lo tuve puesto ahí, en el espejo.
      - ¿Recortaste el manual?
      ^s¡No! ^aLo copié a mano, hombre.` },
    { e: 3, t: `
      ~ Me limpió una mancha de la mejilla con el pulgar.
      ^s¡Huy! ^iEspera, que con éste ha sido peor.
      ~ Se miró las dos manos.
      - Aquí tienes el pañuelo.
      ^gYa lo veo.
      ~ Siguió con el pulgar.` },
    { e: 3, t: `
      ^vOye, mañana ya no hace falta que me ayudes.
      - Bueno. Hasta otro día, entonces.
      ^s¡No, mañana! ^vVen a la misma hora, que salimos a dar una vuelta.` },
    { e: 4, en: 'taller', t: `
      ^s¡Leo! ¿Desde cuándo está parado el motor?
      - Un buen rato. ¿Por qué?
      ^v¿Y se me oía cantar desde ahí?
      - Sí.
      ^aAh, bueno. ^lPues sigo.` },
    R(`^a¡A la primera! ^g¿Ves, bonita? ¡Y hoy con gente delante!`, 'taller'), R(`^s¿Grasa en la oreja? ^r¿En cuál?`), R(`~ Sunny le pedía a un tornillo que aguantara un poquito más. Me agaché para darle luz.`, 'taller'),
    R(`^a¡Escucha! Ése que viene cojea del tercer cilindro. ^r¡El coche, hombre, el coche!`, 'fuera'), R(`^nHoy me he lavado las manos dos veces. ^p¿Se nota?\n      ~ Me las enseñó por los dos lados.\n      - Se nota.\n      ^gEs que quería que se notara.`), R(`^s¡Me has pillado descansando! ^nLlevo un minuto. ^vBueno, dos.`),
  ],
  bell: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `
      ^a¿Qué tal se ha instalado la señora Lasalle? ^p¿Le llegaron bien las cinco maletas?
      - Yo en el vestíbulo vi cuatro.
      ^nPues bajé cinco. ^hLas podía haber bajado todas de un viaje, con lo poco que pesaban. ^pOiga, ¿y de verdad se ha casado con Victor?
      - Creí que usted lo sabría.
      ^tEs la primera noticia que tengo, hijo. Y eso que a Victor lo acompañé yo a comprar el traje.` },
    { c2: 6, en: 'muelle', t: `
      ^nAl salir, en cuanto pasamos el espigón, aflojo un poco. ^gDesde el puente se ve a los de abajo correr a la otra banda para seguir diciendo adiós.
      - Desde ahí todavía se ve el muelle.
      ^lSí, hijo. Todavía se ve.` },
    { c2: 6, t: `^aMi mujer me pidió que la sacara a bailar porque yo no me atrevía. ^pDiecinueve años estuvimos casados y siempre me lo tuvo que pedir ella.` },
    { c2: 6, e: 2, en: 'fuera', t: `
      ~ Bell me dio pan para las gaviotas. Me señaló una que tenía una pata encogida.
      ^nA ésa no, que ya ha comido.
      - Parece que está coja.
      ^hEspere a que me vuelva de espaldas.` },
    { c: 3, c2: 6, t: `
      ^p¿Cómo va lo de su madre, Leo? ¿Ha encontrado a alguien que le cuente algo?
      - Sí. Lo que pasa es que luego me voy al hotel y me quedo dándole vueltas.
      ^nVéngase a cenar a casa una noche. ^hYo ceno tarde.
      ~ Me dejó la mano en el hombro mientras yo pensaba qué excusa darle.
      - A mí me viene bien tarde.` },
    { c: 5, c2: 6, si: (g) => !!g.S.flags.lapida, t: `
      ^pMe ha dicho Nell que ya le han puesto el nombre a la tumba de Ada.
      - Sí. Creí que le habían avisado.
      ^tNo, hijo. ^p¿Fue mucha gente?` },
    { c2: 7, rep: 1, t: `^p¿Le han secado ya el abrigo? ^nTengo otro a bordo.` }, { c2: 7, rep: 1, en: 'muelle', t: `^aHoy se puede tomar el café en cubierta. ^nLe saco una silla.` },
  ],
  gus: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 9, en: 'fuera', t: `
      ^p¿Has visto a la del sombrero?
      - Sí.
      ^nMi mujer andaba así.
      ~ La miró hasta que dobló la esquina.
      ^pBueno, sin los tacones.` },
    { en: 'muelle|fuera', t: `
      ~ Llevábamos media hora pescando cuando Gus se levantó. Creí que se iba.
      ^nVoy por café. ¿Solo?
      * rel gus 1` },
    { en: 'muelle', t: `
      - Me están comiendo el cebo.
      ^nA ver.
      ~ Recogió un poco de sedal y me devolvió la caña. Ya se veía la sardina.` },
    { c: 3, en: 'fuera', t: `
      ~ Gus apartó un cangrejo con la punta de la bota.
      ^pA Danny le daban miedo. ^kLes decía «perdona» para que le dejaran pasar.` },
    { c: 5, e: 2, t: `
      ^nHoy me han despertado los de la lonja.
      - Hacen un ruido de mil demonios.
      ^aHe dormido hasta las cinco.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, en: 'fuera', t: `
      ^pAnoche, cuando Lena dijo lo de Danny…
      - Sí.
      ^gHacía tiempo que no oía yo el apellido detrás.
      ~ Siguió limpiando el pescado.
      ^nHoy uno de la lonja me ha dado el pésame.
      - ¿Y usted?
      ^iLe he dado un abadejo.` },
    R('^nNo.'), R(`
      ^nAjá.
      ~ Sin levantar la vista, me acercó el termo.`), R(`~ Gus recogió el sedal de mi lado del bolardo para que pudiera sentarme.`, 'muelle'),
  ],
  nell: [
    { pri: 1, si: (g) => g.S.flags.cl_beso && g.S.flags.hermana && !g.S.flags.libre, t: `
      ^nLa niña no come. ^pHace una semana me contó que andaba contenta por uno y ahora me deja el plato entero.
      - ¿Te dijo quién?
      ^eNo. ^nY yo no se lo pregunté, que para eso tengo ojos.
      ~ Siguió pelando la misma patata hasta que no quedó casi nada.
      ^kYo sé cosas de esta casa que no me tocaba contar a mí, hijo. ^tSi os hacen daño, acuérdate de que te lo dije tarde.` },
    { pri: 1, si: (g) => g.S.flags.vivian, en: 'hotel', t: `
      ^nA la señora Lasalle le subes esto. Y te esperas a que acabe.
      - Acabo de bajarte el plato vacío.
      ^aYa lo he visto. Ha rebañado con pan hasta el borde. ^nY si te dice que ella no ha pedido más, le echas la culpa a Nell.` },
    { en: 'hotel', t: `
      ^p¿Tú qué has comido hoy?
      - Un bocadillo.
      ^n¿Y qué llevaba?
      - No me acuerdo.
      ^eAnda, siéntate. ^nQuedan lentejas.` },
    { en: 'hotel', t: `
      ^nPrueba a ver cómo está de sal.
      - Un poco…
      ^r¡Ay, esa ceja! ^kTu madre tampoco se atrevía a decírmelo.` },
    { c: 3, t: `
      ^pTom se calzaba en el rellano, por no despertarme. ^oY yo a las cuatro menos diez ya tenía los ojos abiertos.
      - ¿A qué hora salía?
      ^nA las cuatro. ^kDoce años oyéndole dar con el codo en la puerta al atarse las botas.` },
    { c: 5, e: 2, si: (g) => !!g.S.flags.lapida, t: `
      ^nHe subido a ver a tu madre esta mañana. ^pLe he contado que comes aquí.
      - ¿Le has dicho que me lo acabo todo?
      ^lEso lo primero, hijo.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, en: 'hotel', t: `
      ^p¿Le falta algo a la sopa?
      ~ Me tomé otra cucharada.
      - Un poco de sal.
      ^z¿A que sí? ^aHacía doce años que nadie me pedía la sal.
      ~ Se sentó a mi lado a tomarse un plato.` },
    R(`^nTraga, hijo, que no te entiendo.`, 'hotel'), R(`^n¿Otra vez sopa? ^aSi hay croquetas, hombre. Mira en el horno.`, 'hotel'), R(`~ Sin dejar de hablar con la mujer que traía los huevos, me metió una patata asada en el bolsillo del abrigo.`, 'hotel'),
    R(`^nHe dejado el caldo a fuego lento. ^pSi hueles a quemado, corre tú, que llegas antes.`, 'fuera|capilla'), R(`^nAbróchate, hijo. ^aQue luego el que tose eres tú y la que te oye soy yo.`, 'fuera|capilla'),
  ],
  benny: [
    { pri: 1, si: (g) => g.S.flags.vivian, en: 'benny', t: `
      ^pAyer la doctora se llevó hilo. Hoy ha vuelto por una aguja. ^nEs para venir todos los días. ¿Sabes lo que hace mientras le doy el cambio?
      - ¿Qué hace?
      ^pMira por encima de mi hombro.
      - Tienes ahí el espejo.
      ^cYa. ^p¿Tú crees que desde aquí se ve bien?` },
    { t: `
      ^p¿A ti te han dado alguna vez un billete de autobús de éstos?
      - Aquí no he visto pasar ninguno.
      ^nBaja la voz. ^pYo tengo seis. Todos de este mes.` },
    { t: `
      ^pAnoche la luz del faro de enfrente me daba aquí. En el ojo.
      - ¿Y eso?
      ^pSe está moviendo la isla, Leo. ^dAl principio pensé que se me había movido la cama.` },
    { c: 2, en: 'benny', t: `
      ^p¿La doctora te ha dicho para qué quiere tanto helado de vainilla?
      - Supongo que se lo come.
      ^nSe lleva dos cucharillas.
      ~ Hablaba tan bajo que tuve que inclinarme por encima del mostrador.
      ^c¿La otra es para ti?` },
    { e: 2, en: 'benny', t: `
      ^aMira lo que me ha mandado mi niña. En noviembre cumple doce.
      ~ Lo desplegó en el mostrador. En el dibujo apenas se le veía a él, de lo grande que era el tablón.
      - ¿Y ésta de aquí?
      ^gElla. ^iBueno, ahora vive con su madre. Se la llevó al continente.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, en: 'benny', t: `
      - ¿Y el tablón?
      ^nLo he quitado.
      ~ En la pared, sujeto con dos chinchetas, estaba el dibujo.
      ^gVoy a mandarle a mi niña una foto de cómo ha quedado.` },
    R(`^pCógeme una lata de atún. ^nLa voy a pesar ahora y otra vez esta noche.`, 'benny'), R(`^iLo de la oferta era hasta ayer. ^aEspera, que te lo paso igual.`, 'benny'), R(`
      ^p¿Te han seguido?
      - No.
      ^sEntonces viene a la tienda. ^cQuédate un momento, anda.`, 'benny'),
    R(`^pNo mires ahora. ^cDetrás. Esa gaviota es la de ayer.`, 'fuera'), R(`^nHe cerrado un rato. ^iHe dejado una nota diciendo que estoy dentro, por si acaso.`, 'fuera'),
  ],
  lasalle: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `
      ^gLa señora que viene a cantarme por las noches… ^p¿Recuerda usted su nombre de pila?
      - Vivian.
      ^iVivian. ^n¿Sería tan amable de escribírmelo aquí, en el puño? ^tAyer me lo apunté en un papel y se llevaron la bandeja.` },
    { c2: 5, t: `
      ^a¿Baila usted?
      - Bastante mal.
      ^nPues haga el favor de acompañarme a la pista. ^aLe presento a mi mujer, que me ha enseñado a mí.` },
    { c2: 5, en: 'hotel', t: `
      ^p¿Conoce usted a la señorita de la libreta? ^nHa tenido la gentileza de subirme las zapatillas. Le he dado una propina y se ha echado a llorar.
      ~ Clara seguía allí, al otro lado del mostrador.
      ^k¿Habrá sido poco?` },
    { c: 3, c2: 5, t: `
      ^nCuando Ada tiraba la cucharilla al suelo, había que cambiar de conversación. ^p¿Lo ha oído usted?
      - No, señor.
      ^oPues ya van tres. ^nHábleme usted de otra cosa, por favor.` },
    { c2: 5, rep: 1, t: `^a¡Hombre, el pequeño de los Marsh! ^p¿En qué curso está usted ya?` }, { c2: 5, rep: 1, t: `^p¿Sigue lloviendo? ^nEs por mandar a alguien al muelle con paraguas.` },
  ],
  vivian: [
    { t: `^aHe ido a ver qué ponían en el cine. ^iYa, ya he visto la cadena. ^p¿Lleva mucho cerrado? Me parece que vine una vez con una película.` },
    { t: `
      ~ Vivian se quitó el sombrero para arreglarse el pelo. Tenía una marca roja en la frente.
      - Le queda pequeño.
      ^aUna talla. ^nAntes de cantar vendía sombreros. ^pMe quedé éste el día que cerramos. Llevaba seis meses viéndomelo puesto en el espejo.` },
    { c2: 5, t: `
      ^hHoy mi marido me ha preguntado si estoy casada.
      - ¿Qué le ha dicho?
      ^nQue sí, que muy bien casada. ^kHa querido ver una foto de la boda.
      - ¿Se la ha enseñado?
      ^tSólo la parte en que salgo yo.` },
    { c2: 5, t: `^pA las nueve y media subo a cantarle. Bajito, por si se ha dormido. ^gAyer me salté una estrofa y me la cantó él con los ojos cerrados.` },
    { en: 'hotel', t: `^aClara me ha dejado dos toallas oscuras para el pelo. ^p¿Se me nota mucho la raíz? ^iAcerque la lámpara, hombre, desde ahí qué va a ver.` },
    { en: 'hotel', t: `
      ^aQué amable, señor Marsh. ^p¿Me deja pasar?
      ~ Le estaba sujetando la puerta desde el medio.` },
    { e: 2, t: `
      ^p¿Le ha dicho Dorian que íbamos a irnos juntos de gira?
      - No.
      ^nLlevábamos dos años y pico. El martes de la salida se presentó en la estación sin equipaje. ^tMe traía un seguro de viaje.` },
    { e: 2, t: `
      ^aDéjeme la mano un momento.
      ~ Me frotó con el pulgar una mancha de tinta.
      - No sale.
      ^nYa lo sé.` },
    { e: 2, c: 5, t: `
      ^pMíreme de perfil. ^i¿También usted me encuentra parecido con Lena?
      - No, Vivian.
      ~ Se quedó de perfil un rato más.` },
    { e: 3, t: `
      ^pSeñor Marsh, ¿le molestaría separar un poquito la cama de la pared?
      - Perdone. Anoche no pegué ojo.
      ^iYa. ^aA la vuelta número cuarenta y dos estuve por darle las buenas noches.` },
    { e: 3, c: 7, t: `^nMe han estrechado el anillo. ^pPensé en venderlo, ¿sabe? ^kLuego, al ir a quitármelo, tuve que sentarme un rato.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.vpoliza, t: `
      ^p¿Ha visto a Clara? Cuando ha leído el papel que había en el mostrador se ha sentado en el suelo. ^nMe he sentado con ella.
      - ¿Le ha preguntado algo?
      ^nSi lo había dejado yo. Le he dicho que no sabía nada.
      ~ Se quitó una pelusa de la falda.
      ^zAl levantarme me ha dicho «Gracias, Vivian». ^gDos veces esta semana, Leo.
      - ¿Le ha dado las gracias dos veces?
      ^tUsted el otro día. Y hoy ella. ^kVivian.` },
    { e: 4, t: `
      ~ Encendí una cerilla y se la acerqué al cigarrillo.
      ^s¡Espera!
      ~ Ya le había chamuscado el filtro.
      - Perdona.
      ^aDos años llevaba yo con este cigarrillo. ^y¿Me lo dices otra vez?
      - Perdona, Vivian.` },
    R(`^aVoy a tomarme una copa al Medianoche. ^p¿Nos vemos allí?`), R(`^aHoy hasta he traído cerillas. ^p¿Dónde las habré puesto?`), R(`^oHoy preferiría estar sola. ^iUn momento, que se me está pasando.`),
  ],
  dorian: [
    { pri: 1, si: (g) => g.S.flags.vivian, en: 'bar', t: `
      - ¿Conocía usted a la señora Lasalle?
      ~ Dorian terminó de tocar con la izquierda. La derecha la tenía en el bolsillo.
      ^p¿Le ha hablado de mí?
      - ¿Dónde se conocieron?
      ^aEn una tienda de sombreros. Entré a comprarle uno a mi madre. ^tDos años estuve con Vivian y no llegué a presentárselas.` },
    { pri: 1, si: (g) => g.S.flags.vpoliza, t: `
      ^pDoscientos mil dólares. «Beneficiaria, Lena Marlowe.» ^nLea lo que le puse al margen.
      - «Consultar con el señor Lasalle. Posible error.»
      ^iSí. ^pTuve el nombre delante todo ese tiempo y ni siquiera me molesté en averiguar quién era.` },
    { en: 'bar', t: `^aOiga, ¿me pasaría usted la página? ^iLlevo un buen rato repitiendo estos dos compases a ver si se anima.` },
    { t: `
      ~ Dorian abrió la pitillera de plata y me ofreció un cigarrillo.
      - Gracias. No fumo.
      ^aYo tampoco, ya. ^nPruebe uno, son de chocolate.` },
    { c: 3, t: `^pNell me ha traído sopa a la habitación. ^tNo sé si sabe que soy de la compañía que no le pagó un céntimo por lo de su marido.` },
    { c: 4, en: 'bar', t: `
      ^aSeñor Marsh, hace días que me preguntan por usted.
      - ¿Quién?
      ^pEn el bar, por ejemplo, me han preguntado si salía usted con alguien.
      - ¿Y qué ha dicho?
      ^nQue por qué no se lo preguntaban a usted. ^hPor lo visto, no se deja ver.
      ~ Dorian juntó las hojas de la partitura y les dio un par de golpes contra la tapa del piano.
      ^pEn fin. Esta noche me han invitado a mí.` },
    R(`^aAquí me tiene, de vacaciones. ^n¿Me alcanza esa carpeta, por favor?`), R(`^p¿Se va ya? ^aEspere, hombre, que me he aprendido la que le gusta.`, 'bar'),
  ],
};
export const RATO = {
  vera: [['[fuera]Acompañé a Vera en la ronda. Al llegar a la farola de la esquina se quitó la piruleta de la boca.', '«Aquí se decide si se chupa o se muerde.» Nos quedamos un rato allí. Al final la mordió. Sonó en toda la calle.'], ['Vera me enseñó a distinguir por los zapatos a los que venían de trabajar en la lonja. Le dije que a ése lo habría reconocido yo también. Era Gus.']],
  odile: [['[fuera]Tumbados en la hierba, vimos pasar una nube igualita a Harold, según Odile. Le pregunté cómo sabía qué cara tenía. Se lo pensó. «Por la nariz», dijo.'], ['[capilla]Me encargué del fuelle mientras Odile tocaba. De vez en cuando asomaba la cabeza por un lado del órgano para ver si seguía allí.'], ['[dentro]Odile me preguntó qué música querría yo «para luego». Le dije que no lo había pensado. Sacó un papelito del bolsillo. «Yo te había apuntado dos.»']],
  rox: [['[bar]Mientras secaba los vasos le conté a Rox una cosa de mi abuela. Se sentó en el fregadero a escucharme con las manos llenas de espuma.'], ['[bar]Rox puso un disco y se quitó los zapatos. Al llegar al estribillo bajó el volumen de golpe. Me dio un poco de corte que me oyera cantar. «Sigue, cielo, que aquí entro yo.»'], ['[fuera|benny]Dimos un paseo hasta el final de la acera. Cuando pitó el ferry, Rox le puso letra al pitido. Rimaba casi todo.', '«De día canto fatal», dijo. Le dije que no se notaba. «Porque es de día, cielo.»']],
  clara: [['[hotel]Para doblar las sábanas teníamos que andar el uno hacia el otro con los brazos abiertos. A la cuarta nos entró la risa.', 'Clara contó las que quedaban. «Todavía hay para un rato», dijo.'], ['[hotel]Clara me dejó tachar de la libreta lo que ya estaba arreglado. Al llegar a mi nombre me quitó el lápiz y siguió tachando ella.'], ['[fuera|capilla]Dimos la vuelta al pueblo. Desde cada esquina Clara contaba las ventanas encendidas del hotel. Siempre le faltaba una.', '«Es la mía», caí yo al rato. «Ya», dijo ella. «Es que me gusta contarla la última.»']],
  iris: [['[clinica]Iris me dio mate en catorce jugadas. Le dije que había perdido la dama por ir a por su alfil.', '«Vuelva a ponerla en su sitio», dijo. Jugamos desde ahí hasta la hora de cenar.'], ['[clinica]Tomamos helado de vainilla en la sala de autopsias. Iris me cedió la silla y se sentó en la mesa. Le costó un poco subir.'], ['[fuera|benny|hotel|bar]Iris me tomó el pulso antes de una cuesta y después. «Sesenta y ocho. Noventa y uno.» Me pidió que no hablara hasta que bajara. Estuvimos bastante rato así, con su mano en mi muñeca.']],
  vivian: [['[fuera]Vivian me colocó el sombrero un poco de lado y me llevó a verme en el escaparate de Benny.', '«Más cerca.» En el cristal se nos veía muy bien a los dos.'], ['[fuera]Del brazo de Vivian me enteré de que en aquel cine, durante una semana, habían puesto una película en la que salía ella.', '«¿Hacía usted de protagonista?» Se me agarró un poco más fuerte. «De la que le vende el billete de tren.»'], ['Se le había abierto una costura del guante. Me lo puso a mí para coserlo. De vez en cuando me preguntaba si me hacía daño y yo le decía que un poco, para que levantara la vista.']],
  sunny: [['[taller|embarcadero]Con la lancha amarrada, Sunny me enseñó a atracar. «¡Ahora despacio, que hay un señor pescando!» Gus, desde el muelle, recogió la caña para dejarnos pasar.'], ['[taller|embarcadero]Pintamos la quilla a medias. Al ir a lavarme, Sunny me dijo que esperara, que quería ver de qué color me quedaban los ojos con el pelo azul.'], ['[fuera|benny|bar]Sunny me enseñó a distinguir los coches por el ruido, de espaldas a la carretera. Acerté uno. Era el que estaba aparcado.']],
};
export const SOMBRA = {
  vera: ['Iba a proponerle a Vera que me dejase acompañarla en la ronda. Desde la esquina vi en la persiana la sombra de un hombre quitándose el sombrero.', 'Vera se lo probó. Se lo vi hacer dos veces antes de que se apagara la luz.', 'A la mañana siguiente lo vi salir de comisaría. Llevaba en la boca un palito blanco.', 'Ella se quedó a la puerta y me saludó desde allí. «Buenos días, Marsh.» Hacía tiempo que me llamaba Leo, incluso delante de la gente.'],
  odile: ['Desde abajo se oía el órgano de la capilla. A la mitad de la cuesta me di cuenta de que tocaban dos.', 'Al llegar al último escalón oí a Odile reírse. «Es que se me va el pie», decía. Él le pidió que se corriera un poco en el banco.', 'Estaba esperando a que volvieran a tocar cuando oí a Odile echar el cerrojo.', 'Bajé contando los escalones. Me salieron ciento seis y estuve a punto de volver a subir por el que me faltaba.'],
  rox: ['El Medianoche había cerrado temprano. Dentro, Dorian le estaba sacando al piano la melodía de la canción que Rox dejaba a medias.', '«Hasta ahí ya me la sé, cielo.» Él siguió tocando y Rox probó a cantar el final sin letra.', 'Me habría quedado a escucharla un rato más. Entonces le oí decir muy bajito «A ver, quítate eso, que te estás ahogando».', 'Al día siguiente, al descorrer Rox las cortinas, vi que había sujetado una de ellas con la corbata de Dorian.'],
  clara: ['Al pasar por la segunda planta vi la libreta verde en el suelo, junto a la puerta de la 204. Me agaché a recogerla.', 'Dentro se oyó una risa. Por un momento habría jurado que era Lena. Luego oí a Clara decir que tenía que bajar, que llevaba una hora la recepción sola.', 'La esperé abajo. Cuando llegó se estaba abrochando el puño de la blusa con los dientes.', 'Le di la libreta. La abrió por la mitad y se puso a apuntar algo. Al cabo de un rato me pidió un lápiz.'],
  iris: ['En la clínica encontré el tablero con las piezas puestas. Me senté del lado de las negras y vi la pitillera de plata al lado de mi codo.', 'Encima de la pitillera estaban los guantes de Iris, doblados.', 'Oí hablar al otro lado de la puerta del fondo. Él dijo algo de un taxi y ella le contestó que a esas horas ya no había. Conocía esa voz suya de recién despierta.', 'Días después me preguntó por qué había faltado a la partida. Le dije que había ido. «Ah», dijo. Tardó un poco en volver a mirarme.'],
  vivian: ['A las once, cansado de esperar a que se oyera algo en la 305, me levanté a abrir la ventana.', 'Los vi en el pantalán. Él le resguardaba la llama con las manos y Vivian, inclinada hacia él, se dejaba encender el cigarrillo.', 'Se lo pasaron el uno al otro sin fumar. Los oí subir juntos y, al poco rato, al otro lado de la pared, a Vivian buscando las horquillas que se le habían caído.', 'A la mañana siguiente coincidimos en la escalera. «Ayer era martes, Leo. Quedamos en que si el martes seguíamos aquí los dos…» Me dejó pasar.'],
  sunny: ['La *Perdón* no estaba en el muelle. Esperé en el taller, separando los tornillos por tamaños en las tapas de los botes.', 'Volvieron al anochecer. En el cuello de la camisa de Dorian se veían las marcas de cuatro dedos manchados de grasa. Sunny venía cantando.', '«¡Leo! ¡Ay, que ibas a venir hoy!» Se volvió a mirarle a él. «¿Te importa ir pidiendo? Enseguida voy.»', 'Me preguntó si había esperado mucho. Iba a decirle que acababa de llegar y me dio vergüenza. Tenía todos los tornillos del taller encima de la mesa.'],
};
