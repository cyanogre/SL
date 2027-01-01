// La segunda parte de los que no buscan a nadie: Bell, Gus, Nell, Benny, Victor y Dorian. Guiones escritos con ChatGPT.
// Bell se hace querer antes de que se sepa; Victor y Wells caen mal y luego no; lo de después de la emisión lleva c: 7 y flags.emitido.
import { hoy } from './vidas1.js';
const PI = Math.PI, emitido = (g) => g.S.flags.emitido, luego = 'Que pase lo que tiene que pasar en la radio.';
// un rincón de una sala, en las medidas de la sala (lo que pide cine.cita)
const R = (g, s, k) => { const q = g.int.punto(s, k), c = g.int.S[s]; return { x: q.x - c.cx, y: q.y - 80, z: q.z - c.cz, yaw: q.yaw, sit: q.sit }; };
const PLAYA = [-102.4, 63.4], ORILLA = [-112.5, 98.6];
export const VIDAS4 = {
  bell: [
    { id: 'b2', n: 'Los que viajan solos', c: 3, p: 6, pts: 6, si: (g) => g.cap() < 7, ini: `
        ^a¡El hombre que escribe las instrucciones!
        - Depende. ¿Qué se le ha roto?
        ^nNada. Quiero que me haga usted un letrero para la taquilla.
        ~ Me enseñó el dorso de un horario del ferry.
        ^p«Los pasajeros que viajen solos deberán comunicarlo al capitán.»
        - ¿Para qué?
        ^iAhí es donde me he atascado yo también.
        ? Déjeme ver cómo embarcan | si
        ? Hoy tengo que acabar una cosa | no`, pasos: [
      { t: 'Ver embarcar a los pasajeros', d: 'En el pantalán del ferry, por la mañana', en: { npc: 'bell' }, h: [7.8, 10.3], esp: 'Por la mañana, de ocho a diez, en el pantalán.', sitio: { bell: [20.8, 183.4, 0.2] }, run: async (g) => { await g.di('bell', `
        ~ Me quedé junto a la taquilla con el horario y un lápiz.
        ~ Una señora dejó dos maletas en el suelo para buscar el billete. Al incorporarse le faltaba una.
        ~ Bell ya la había subido a bordo.
        ^aLa verde se la he puesto arriba, señora. Al lado de donde se sienta usted siempre.
        ~ Vino un hombre con una niña dormida en brazos. Bell le sacó el billete del bolsillo de la americana.
        - ¿Y si le saco yo los billetes a la gente y usted se ocupa de las maletas?
        ^nMuy bien. Tome.
        ~ Me dio la gorra.
        - ¿Hace falta?
        ^pPruebe sin ella.
        ~ El primer pasajero al que le pedí el billete me preguntó cuánto quería por llevarle la bicicleta.
        ~ Me puse la gorra.
        ~ Al cabo de un rato quedaba un señor en el banco, con una bolsa de papel entre las rodillas.
        - Falta ése.
        ^kÉse ha venido a despedir a la señora de la maleta verde.
        ~ Bell bajó otra vez por la pasarela.
        ^gVamos, Arthur. Desde arriba la ve usted hasta que demos la vuelta.
        ~ Le dejó la gorra para que se despidiera con ella.`); g.avanza(1.5); hoy(g, 'bell', 2); } },
      { t: 'Probar el letrero con el capitán', d: 'En el pantalán, por la tarde', en: { npc: 'bell' }, h: [15.8, 18.5], esp: 'Por la tarde, a partir de las cuatro, en el pantalán.', sitio: { bell: [20.8, 183.4, 0.2] }, run: async (g) => { await g.di('bell', `
        - «Si necesita ayuda para embarcar, pregunte por August.»
        ^p¿Sin el Bell?
        - Con el Bell igual preguntan por su padre.
        ^rMi padre les habría cobrado.
        ~ Sujeté el papel al cristal de la taquilla. Bell se alejó unos pasos para leerlo.
        ^nAhora haga usted de pasajero. Vamos a probar con la lancha, que queda más baja.
        ~ Me dio una maleta vacía. Al poner el pie en el primer banco se me fue la suela.
        * susto
        ~ Bell me cogió la mano. Se quedó quieto hasta que tuve los dos pies dentro.
        ^lDéjeme a mí la maleta, hijo. Aquí resbala.
        - ^hMe he hecho un poco de daño en el orgullo.
        ^aPara eso llevo yo cuarenta años bajando de espaldas.
        ~ Volví a subir. Al otro lado del cristal había aparecido una señora con un canario en una jaula.
        ^s¿Ve usted? Ya tenemos uno.
        - Vaya. Yo le sujeto esto.
        ~ Me quedé con la jaula mientras él iba a buscarle un sitio al canario donde no le diera el aire.
        ~ Antes de irme le añadí al letrero «También a la vuelta».
        * rel bell 2`); g.avanza(1); hoy(g, 'bell', 3); } },
    ] },
    { id: 'b3', n: 'La cena del capitán', c: 4, p: 12, pts: 7, si: (g) => g.cap() < 7, ini: `
        ^pLeo, ¿sigue usted cenando tarde?
        - Cuando me dejan.
        ^aPues esta noche tengo lenguado. Le he dicho al de la lonja que éramos dos.
        - ¿Y si le digo que no puedo?
        ^nMañana tengo lenguado.
        ~ Se sacó del bolsillo una lista de la compra escrita en un sobre.
        ^iLo único que le pediría es que pasara por la tienda. A Benny se le ha olvidado una cosa.
        ? ¿Qué le falta? | si
        ? Tendré que dejarlo para otra noche | no`, pasos: [
      { t: 'Recoger el encargo del capitán', d: 'En la tienda de Benny', en: { npc: 'benny' }, h: [7.8, 18.6], esp: 'La tienda abre a las ocho.', run: async (g) => { await g.di('benny', `
        - Me manda el capitán.
        ^p¿A por el postre?
        - No me ha dicho qué era.
        ^gEntonces sí.
        ~ Benny abrió el congelador. Había media docena de tartas envueltas en papel de plata.
        ^nElige tú. La de arriba es de limón. Las de abajo son todas de limón también.
        - Pues la de arriba.
        ~ Al sacar la caja vi que llevaba mi apellido escrito en un costado.
        - ¿Y las otras?
        ^iTambién.
        - Benny.
        ^nHace unos días me preguntó qué tarta compraba tu madre cuando venías a verla.
        ~ Le di la vuelta a la caja. Era de las que llevaban seis rosetones de nata y una guinda en medio.
        - ^gMe dejaba comerme la guinda antes de meterla en la nevera.
        ^p¿Seguro que era ésta?
        - Sí.
        ^aMenos mal. El viernes me llegan otras seis de chocolate.`); hoy(g, 'benny', 1); } },
      { t: 'Cenar en casa del capitán', d: 'La casa blanca del salvavidas, junto al puerto. A partir de las nueve y media', en: { zona: [60.4, 122, 3.6] }, h: [21.4, 25], esp: 'A partir de las nueve y media de la noche, en su casa.', libre: 1, sitio: { bell: [null] }, run: async (g) => { await g.cine.cita({ hora: Math.max(g.S.hour < 5 ? 23 : g.S.hour, 21.5), leo: { x: 60.5, z: 122.3, yaw: PI / 2 }, con: { bell: { x: 62.3, z: 122, yaw: -PI / 2 } }, cam: [[57.8, 1.9, 125.9], [61.8, 1.3, 122.1], 0.02], fin: { x: 59.6, z: 122.2 } }, async (A) => { const t = `
        ~ Bell me abrió con un delantal que llevaba dos pinzas de la ropa a la altura de los hombros.
        ^aDe Margaret. A mí me viene un poco largo.
        ~ Había puesto la mesa en la cocina. En mi sitio había un periódico doblado por los deportes.
        - ¿Le gusta el fútbol?
        ^nMuy poco. A usted tampoco, por lo que veo.
        ~ Se llevó los dos periódicos. Debajo del suyo había un crucigrama a medio hacer.
        ~ Cenamos con la radio puesta. Le gané tres dólares apostando cuánto iba a pedir un señor por una cómoda.
        ^p¿Le corto un trozo?
        - Espere.
        ~ Saqué la guinda con los dedos. Bell me acercó el plato para que no manchara el mantel.
        - ^iA mi madre le dije que en la editorial me habían dado un despacho.
        ^p¿Y dónde trabaja usted?
        - En una mesa que hay detrás de la fotocopiadora. Cuando hacen muchas copias tengo que abrir la ventana.
        ~ Bell recogió las espinas de mi plato con el tenedor.
        ^g¿Tiene usted un cajón que cierre con llave?
        - Sí.
        ^aPues yo en el puente tardé once años en tener uno.
        ~ Me hizo café. Se sentó enfrente y esperó a que me lo terminara.
        - ¿Usted no toma?
        ^nA estas horas me quita el sueño.
        * lamina
        ~ Al levantarme encontré los tres dólares debajo de la taza.
        ^gEl jueves ponen los muebles otra vez, Leo.
        * rel bell 3`.split('\n'), i = t.findIndex((l) => /Había puesto la mesa/.test(l)); await g.di('bell', t.slice(0, i).join('\n')); g.ui.cierra(); await g.ui.fade(true, '', 0.5); g.sfx('puerta'); A.bell.no = 1; g.player.oculto = 1; g.cine.corta((u) => [54.5 + u * 0.05, 4.6, 128.5 - u * 0.05, 65, 4.3, 122]); await g.ui.lamina('bell'); await g.ui.fade(false, '', 0.8); await g.di('bell', t.slice(i).join('\n')); }); g.player.oculto = 0; g.avanza(1.5); g.player.st = g.maxSt(); hoy(g, 'bell', 3); } },
    ] },
  ],
  gus: [
    { id: 'g3', n: 'Un hombre para los remos', c: 7, p: 18, pts: 8, si: emitido, falta: luego, ini: `
        ^nNecesito un favor.
        - ¿Se ha abierto alguna de las tablas?
        ^nEstán bien.
        ~ Me enseñó un papel doblado en cuatro. «Se ofrece hombre para salir a pescar. Madrugador.»
        ^pLo ha puesto Hugo. El de la bandeja.
        - ¿El camarero del Medianoche?
        ^nEl hijo del de la lonja. Lleva tres mañanas plantado delante de mi puerta.
        ^iMira a ver si se ha ido ya.
        ? Voy a echar un vistazo | si
        ? Luego me acerco, Gus | no`, pasos: [
      { t: 'Ver si Hugo sigue esperando a Gus', d: 'Delante de la choza de Gus, por la mañana temprano', en: { zona: [...PLAYA, 8] }, h: [5, 11.2], esp: 'Por la mañana temprano, en la playa.', libre: 1, run: async (g) => { await g.vec.traePublico(); await g.cine.cita({ leo: { x: PLAYA[0] - 0.9, z: PLAYA[1] + 0.5, yaw: PI / 2 }, con: { hugo: { x: PLAYA[0] + 0.5, z: PLAYA[1] + 0.5, yaw: -PI / 2, look: [0, 0.25] }, gus: { x: 0, z: 0, no: 1 } }, cam: [[PLAYA[0] - 2.6, 1.75, PLAYA[1] + 3.6], [PLAYA[0], 1.25, PLAYA[1] + 0.4], 0.02], mus: 'day', fin: { x: PLAYA[0] - 1.5, z: PLAYA[1] + 2 } }, async (A) => { A.hugo.look = [0, 0.02]; await g.di('~', `
        ~ Hugo estaba de pie delante de la choza, con el cuello del abrigo subido hasta las orejas y un despertador en el bolsillo. Dormía.
        - Buenos días.
        ~ Abrió un ojo. El despertador marcaba las seis menos cuarto.
        - ¿Te ha dicho Gus que vengas a esta hora?
        ~ Negó con la cabeza.
        - ¿Te ha dicho alguna hora?
        ~ Volvió a negar.
        ~ Se sacó del bolsillo de atrás un bocadillo aplastado. Me ofreció la mitad buena.
        - ¿Sabes remar?
        ~ Cogió los dos remos como cogía la bandeja.
        - Bueno. Eso se aprende.
        ~ Me preguntó si el señor Harrow pegaba.
        - ^s¿Quién te ha dicho eso?
        ~ Su padre le había dicho que, como volviera a despertarle a las cuatro y media, iba a cobrar. Hugo tenía veintidós años y me lo contó muerto de risa. Luego dejó de reírse. «¿Pero pega?»
        ~ Le dije que no. Le enseñé a poner los remos. Le pedí que me dejara el despertador un rato.
        ~ Al darle la vuelta encontré una tira de esparadrapo pegada a la campana.`); }); g.avanza(0.5); } },
      { t: 'Llevarle el despertador a Gus', d: 'Junto a su choza, a primera hora de la tarde', en: { npc: 'gus' }, h: [12.9, 15.6], esp: 'Después de comer, junto a su choza.', sitio: { gus: [-102.4, 63.4, 1] }, run: async (g) => { await g.di('gus', `
        ~ Puse el despertador de Hugo encima de un cajón de pescado.
        ^p¿Se lo ha dejado?
        - Se lo he pedido yo. ¿Sabes por qué tiene eso pegado detrás?
        ^nPara que suene menos.
        - Le da miedo despertar a su padre.
        ~ Gus le dio cuerda. Se quedó con la llave entre el índice y el pulgar.
        ^kEl de Danny lo metía yo debajo de la almohada.
        - ¿El tuyo?
        ^nEl suyo. Así me levantaba antes y le hacía algo caliente.
        ~ Dio una vuelta más a la llave.
        ^iAnoche estuve delante de la casa de Bell.
        - Me lo ha dicho Vera.
        ^kPensé que si salía le iba a preguntar qué tenía que haberle dicho yo a Danny para que se quedara en casa.
        - ^t¿Y se lo preguntaste?
        ^nMe preguntó él a mí si tenía frío.
        ~ El despertador empezó a sonar. Gus lo paró contra la barriga.
        ^p¿Sabe nadar ése?
        - No se lo he preguntado.
        ^nPues mañana se lo preguntas. Antes de subir.
        - ¿Voy yo también?
        ^p¿Tú sabes nadar?`); hoy(g, 'gus', 3); } },
      { t: 'Salir los tres a la bahía', d: 'En la orilla, delante de la choza. Muy temprano', en: { zona: [...PLAYA, 9] }, dia: 1, h: [4.9, 8.2], esp: 'Mañana, entre las cinco y las ocho, delante de la choza.', espd: 'Mañana, a las cinco y cuarto, en la playa.', libre: 1, sitio: { gus: [-102.4, 63.4, 1] }, run: async (g) => { await g.vec.traePublico(); const [x, z] = ORILLA; await g.cine.cita({ hora: 6.4, leo: { x: x + 1, z, yaw: 0, pose: { look: [0.35, 0] } }, con: { gus: { x: x - 1, z: z + 0.1, yaw: 0.3, look: [-0.3, 0] }, hugo: { x, z: z - 0.2, yaw: 0, look: [0, 0.05] } }, cam: [[x + 3.2, 1.9, z + 3.6], [x, 1.15, z], 0.02], mus: 'day', fin: { x: x + 2, z: z - 2 } }, async () => { const t = `
        ~ A las cinco y cuarto estábamos los tres en la orilla. Hugo se había traído una toalla para demostrar que sabía nadar.
        ^nGuarda eso. Tú en medio.
        ~ Gus le dejó los remos. A los diez minutos seguíamos viendo el mismo lado de la choza.
        - Si vamos a dar otra vuelta me cambio de sitio, que me da el sol en un ojo.
        ~ Hugo soltó un remo para taparse la boca.
        ^e¡El remo!
        ~ Lo cogí por la punta antes de que se lo llevara el agua.
        ~ Gus se había puesto de pie. Tenía las manos abiertas.
        ^iPerdona.
        ~ Se sentó al lado de Hugo y metió los pies debajo del banco.
        ^nA ver. El de la derecha, un poco menos.
        ~ Pasamos la boya. Hugo empezó a silbar una canción de la radio.
        ~ Miré a Gus.
        ^p¿Qué?
        - Nada.
        ~ Al volver, Hugo preguntó si mañana tenía que traer el despertador.
        ^nMañana te llamo yo.
        ~ Le dio el bocadillo que le había preparado. Hugo se lo guardó en el bolsillo de atrás.
        ^eAhí no, hombre. Que luego te sientas.
        * rel gus 3`.split('\n'), i = t.findIndex((l) => /Gus le dejó los remos/.test(l)), j = t.findIndex((l) => /^\s*~ Al volver/.test(l)); await g.di('gus', t.slice(0, i).join('\n')); g.ui.cierra(); await g.ui.fade(true, '', 0.7); g.sfx('splash', 0.5); await g.ui.lamina('gus'); await g.ui.fade(false, '', 0.8); await g.di('gus', t.slice(i, j).join('\n')); g.ui.cierra(); await g.ui.fade(true, '', 0.7); void g.ui.lamina(); g.avanza(1.5); await g.ui.fade(false, '', 0.8); await g.di('gus', t.slice(j).join('\n')); }); hoy(g, 'gus', 4); } },
    ] },
  ],
  nell: [
    { id: 'n3', n: 'De ocho a ocho y media', c: 4, p: 14, pts: 7, ini: `
        ^e¿Quién te ha dicho que me duele el pie?
        - Nadie. Estás pelando patatas sentada en un cubo.
        ^nPues ahora viene la de los huevos y me hace falta el cubo.
        ~ Intentó levantarse. Le sujeté la fuente.
        ^iHijo, ¿tú has servido alguna vez un comedor?
        - En una boda. Se casaba un primo mío.
        ^p¿Y siguen juntos?
        ? Déjame servir a mí una noche | si
        ? No me atrevo, Nell | no`, pasos: [
      { t: 'Apuntar las cenas con Clara', d: 'En la recepción, antes de las ocho', en: { npc: 'clara' }, h: [18.2, 20.4], esp: 'Por la tarde, a partir de las seis y media, en recepción.', sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla' }, run: async (g) => { await g.di('clara', `
        - Nell se va a sentar un rato. Necesito saber qué ha pedido cada uno.
        ^s¿Has conseguido que se siente?
        - De momento he conseguido que me dé el delantal.
        ~ Clara abrió la libreta verde por una página con manchas de aceite.
        ^nHay tres de pescado, dos tortillas, una sopa sin fideos y una sopa con los fideos de la otra.
        - ¿Y esto de aquí?
        ^pLa cena de Nell.
        ~ Debajo de los pedidos había una raya pequeña a lápiz.
        - ¿Una raya?
        ^nCuando sobra algo lo apunta ahí. Luego lo descuenta de lo que hay que comprar mañana.
        ~ Pasé unas cuantas páginas. La última palabra escrita debajo de la raya era «guisantes».
        - ¿Qué le gusta a Nell?
        ^iA ver.
        ~ Clara empezó por la libreta que tenía abierta. Acabó sacando una de las de abajo del todo.
        ^aAquí. Los miércoles, cuando venía Tom, pedían lo mismo.
        - Revuelto de setas.
        ^nY una botella pequeña de cerveza. A ella le gustaba bebérsela en la copa del helado.`); hoy(g, 'clara', 1); } },
      { t: 'Servirle la cena a Nell', d: 'En el comedor del hotel, a las ocho', en: { npc: 'nell' }, h: [19.6, 21.8], esp: 'A las ocho, en el comedor del hotel.', sitio: { nell: 'hotel:mesa2', clara: 'hotel:recepcion' }, run: async (g) => { await g.di('nell', `
        ~ A las ocho y siete había servido las dos tortillas y tenía un señor detrás explicándome cómo se hacían.
        ^nDile que el domingo libramos, por si quiere venir él.
        ~ Le puse a Nell la silla del rincón, donde podía ver la ventanilla.
        ~ Hice el revuelto. Esta vez dejé los huevos un poco más.
        - ¿Cerveza?
        ^s¿De dónde has sacado esa copa?
        - Del estante de las copas.
        ^pPues en ésa caben dos botellines. Ten cuidado.
        ~ La primera vez que llamaron desde el comedor se levantó hasta la mitad.
        ? Ir a ver qué quieren | voy
        ? Pedirle que me diga cómo se lleva la bandeja | bandeja
        =voy
        ~ Fui yo. El de la tortilla quería felicitar al cocinero.
        - Dice que le ha gustado mucho.
        ^aPues dile que mañana hay otra.
        * rel nell 1
        =bandeja
        ^nApóyatela aquí. En la parte de los dedos. Así puedes abrir la puerta con el culo.
        ~ Lo probé. Se oyó un aplauso en la mesa del fondo.
        ^r¡Ése es el de la tortilla!
        * rel nell 2
        ==
        ~ Al volver me encontré la copa vacía y a Nell quitándose un zapato por debajo de la mesa.
        ^gEl miércoles que viene, si puedes, hazme un poco más de cena.
        - ¿Te has quedado con hambre?
        ^nPara que cenes tú también, hijo.`); g.avanza(1); g.gasta(3, 'manos'); g.sube('manos', 4, 'cocina'); hoy(g, 'nell', 3); } },
    ] },
    { id: 'n4', n: 'La cazuela de la leche', c: 7, p: 18, pts: 9, si: emitido, falta: luego, ini: `
        ^p¿Tú crees que esto sale?
        ~ Nell inclinó la cazuela. En el fondo había un círculo de leche quemada del tamaño de un disco pequeño.
        - ¿Cuánto lleva en remojo?
        ^iDesde que oí a Tom por la radio.
        ~ Se corrigió mientras vaciaba el agua.
        ^kDesde que oí el nombre.
        ^nBenny tiene unos estropajos de esos que vienen con el jabón dentro. ¿Me traes uno?
        ? Ahora vuelvo | si
        ? Voy a dejarla un poco más en remojo | no`, pasos: [
      { t: 'Comprar un estropajo de los que llevan jabón', d: 'En la tienda de Benny', en: { npc: 'benny' }, h: [7.8, 18.6], esp: 'La tienda abre a las ocho.', run: async (g) => { await g.di('benny', `
        - Un estropajo de los que llevan jabón. Para Nell.
        ^p¿Para aluminio o para hierro?
        - Para una cazuela en la que se ha quemado la leche.
        ~ Benny sacó una caja de debajo del mostrador.
        ^nÉstos. Dile que se ponga guantes.
        ~ Al ir a pagar se me cayó una moneda. Los dos nos agachamos a buscarla.
        - Benny, cuando nos dejasteis solos en la emisora, ¿tú oíste entrar a alguien?
        ^p¿En el estudio?
        - Sí.
        ^nDesde el pasillo se ve la puerta. No entró nadie.
        ~ Encontré la moneda debajo de su zapato. Tuve que pedirle que levantara el pie.
        - ^d¿Y lo último que se oyó? ¿Lo de Clara?
        ^nEso sí. Hasta se oyó cómo arrimabas el micrófono.
        - La cinta se había acabado.
        ~ Benny dejó de apretar las teclas de la caja.
        ^iLeo, yo desenchufé el otro magnetófono. Me lo pidió Sunny.
        ~ Me dio el estropajo. Me fui sin esperar el cambio.`); g.dinero(-Math.min(0.5, g.S.money)); hoy(g, 'benny', 1); } },
      { t: 'Volver a mirar la silla del estudio', d: 'En Radio Merrow, con luz de día', en: { it: 'micro' }, h: [6.8, 18.8], esp: 'De día. De noche no subo.', run: async (g) => { await g.di('~', `
        ~ Abrí la puerta del estudio y la sujeté con la papelera.
        ~ La silla seguía donde la había dejado Lena.
        ~ Me quedé en el pasillo. Desde allí se veía mal el asiento.
        - ^mHa venido alguien a recoger.
        ~ Entré. En el respaldo había una hebra de lana.
        ~ Me acerqué al magnetófono. Seguí el cable con la mano hasta el enchufe.
        ~ Lo encontré en el suelo.
        ~ Giré la bobina vacía. Al soltarla dio media vuelta hacia atrás.
        * susto
        ~ Le di con la cadera a la mesa. El cenicero cayó al suelo y se partió en dos.
        - ^x¡Joder!
        ~ Recogí los trozos con un papel. Los tuve que recoger otra vez porque se me abrió la mano.
        ~ Me senté en la silla de Lena. Desde allí quedaba el reloj un poco a la izquierda.
        ~ Recordé que había mirado hacia ese lado antes de preguntarme si Clara estaría despierta.
        ~ Saqué la hebra del respaldo y la guardé en la caja de los estropajos.
        ~ Bajé todo el camino por la carretera. Por el atajo del bosque me daba miedo.`); g.avanza(0.5); } },
      { t: 'Fregar la cazuela con Nell', d: 'En la cocina del hotel, por la tarde', en: { npc: 'nell' }, h: [16.8, 20.8], esp: 'Por la tarde, a partir de las cinco, en la cocina.', sitio: { nell: 'hotel:ventanilla' }, run: async (g) => { await g.di('nell', `
        ~ Nell me metió las manos en el agua antes de que le enseñara la caja.
        ^s¡Pero si las traes heladas!
        - ^dHe estado en la radio.
        ^nYa me ha dicho Benny que ibas para arriba.
        - Nell, cuando se acabó la cinta vino Lena. Se sentó al lado mío.
        ~ Nell cerró el grifo con el codo.
        - He vuelto a mirar los aparatos. He hablado con Benny. Llevo desde anoche buscando dónde me he equivocado.
        ^p¿Te dijo algo a ti?
        - Me preguntó si Clara estaría despierta.
        ^kEstaba despierta. Le contestó y todo.
        ~ Le enseñé la hebra. Nell la cogió con los dedos mojados.
        ^pA ésta se le enganchaban siempre las mangas en la pulsera.
        - ^iMe dio miedo, Nell. Y le acerqué el micrófono igual.
        ^nClaro, hijo. Te lo habría pedido.
        * lamina nell
        ~ Me arrimó un taburete. Frotamos un rato, cada uno por un lado.
        ^kA mí me habría gustado que dijera que Tom había vuelto al muelle. Aunque sólo fuera a buscar el tabaco.
        - ¿Se lo dejaba en casa?
        ^gTodos los días que intentaba dejar de fumar.
        * lamina
        ~ Se soltó la costra entera. Debajo había una fecha arañada en el aluminio.
        ^aNuestro primer miércoles aquí. Le dio por marcar todas las cazuelas porque en el hotel desaparecían.
        ~ Nell puso la cazuela al fuego con leche limpia.
        - ^pLlevaba la rebeca mal abrochada.
        ^n¿Quién?
        - Lena. Cuando se sentó conmigo.
        ~ Esta vez pude decirlo sin mirar a la puerta.
        * rel nell 3`); g.avanza(0.75); hoy(g, 'nell', 4); } },
    ] },
  ],
  benny: [
    { id: 'y3', n: 'El hombre de la escalera', c: 5, p: 16, pts: 7, ini: `
        ^pTú sabes hacer fotos sin que salga el dedo, ¿verdad?
        - Casi siempre.
        ^gMi niña ha recibido las cuatro. Me ha hecho una pregunta.
        ~ Me enseñó el final de una carta escrita en papel cuadriculado.
        - «Papá, ¿sigues subiendo la escalera de culo?»
        ^eUna vez, Leo. Una vez que me vio bajar de una escalera.
        ^pEsta noche subo al Pico. ¿Te importa llevar la cámara?
        - Las luces salen los sábados.
        ^nPor eso voy hoy. Quiero una foto mía, no suya.
        ? Te veo arriba | si
        ? Esta noche lo tengo complicado | no`, pasos: [
      { t: 'Fotografiar a Benny en el Pico', d: 'Junto a los prismáticos, de noche', en: { zona: [-22.4, -43.4, 7] }, h: [19.6, 24], esp: 'De noche, a partir de las ocho, en lo alto del Pico.', libre: 1, sitio: { benny: [-22.4, -43.4, 2.6] }, run: (g) => g.cine.cita({ hora: Math.max(g.S.hour < 5 ? 23 : g.S.hour, 20.6), leo: { x: -21.2, z: -41.6, yaw: PI + 0.5 }, con: { benny: { x: -22.1, z: -43.2, yaw: 0.45, pose: { crouch: 0.8, bow: 0.75, look: [0, 0.3] } } }, cam: [[-18.6, 1.9, -40.2], [-21.8, 1.3, -42.8], 0.02], fin: { x: -21, z: -41 } }, async (A) => { const t = `
        ~ Encontré a Benny a cuatro patas junto a los prismáticos. Había dejado las gafas encima de una piedra.
        ^nEstoy buscando una moneda.
        - ¿De cuánto?
        ^iTodavía no lo sé.
        ~ Le ayudé a levantarse. Se puso de espaldas al pueblo con los ojos cerrados.
        ^nCuando quieras.
        ~ Enfoqué. Por encima de su oreja izquierda aparecieron las tres luces verdes.
        - Benny, abre los ojos un momento.
        ^p¿Ya?
        ~ Las luces bajaron hasta quedar a la altura de su hombro. Una se metió por detrás del cuello del abrigo.
        * susto
        - ^x¡Quítate eso!
        ~ Le tiré del abrigo. Benny salió de una manga y me dejó puesto a mí el resto.
        ^e¡Que llevo las llaves en el bolsillo!
        ~ Sacudí el abrigo en el suelo. Abrí los dos bolsillos. Le di la vuelta al forro.
        - ^dSería la luz del faro. O el piloto de la cámara.
        ~ Apagué la cámara. La luz se veía a través del puño de mi jersey.
        ~ Me tapé el brazo con la otra mano. Tenía los dedos verdes por dentro.
        - ^sBenny, mírame la mano. Dime que tú también lo ves.
        ^mEstoy mirando desde hace un rato.
        ~ Las tres luces salieron juntas hacia el faro.
        ~ Benny se sentó en la piedra. Debajo crujieron las gafas.`.split('\n'), i = t.findIndex((l) => /ayudé a levantarse/.test(l)); await g.di('benny', t.slice(0, i).join('\n')); A.benny.pose = null; await g.di('benny', t.slice(i).join('\n')); hoy(g, 'benny', 3); }) },
      { t: 'Mirar la última foto con Benny', d: 'En la tienda, mañana', en: { npc: 'benny' }, dia: 1, h: [7.8, 18.6], esp: 'De día, en la tienda.', espd: 'Mañana, en la tienda. Esta noche ninguno de los dos va a dormir.', run: async (g) => { await g.di('benny', `
        ~ Dejé encima del mostrador la foto que había salido de la cámara al caérseme.
        ^pVamos a verla con la lupa.
        - Antes dime una cosa. ¿Cuántas viste?
        ^nTres. Una te salió por aquí.
        ~ Me tocó la costura del puño. Retiré el brazo.
        - ^dAnoche dormí con la luz encendida.
        ^nYo con las gafas de sol. Son las únicas que me quedan.
        ~ En la foto se veía el pueblo entero, bastante torcido. En primer término, Benny y yo peleándonos por un abrigo.
        ~ Encima de mi mano había tres puntos verdes.
        ^s¡Han salido!
        ~ Fue al tablón a buscar una chincheta. Volvió con la caja entera.
        ? Guardar la foto para su hija | hija
        ? Ampliar primero la parte de las luces con la lupa | lupa
        =hija
        - Mira la cara que has puesto. Tu niña va a querer ver esto.
        ^p¿Tú crees que se va a reír?
        - Yo llevo un buen rato haciendo esfuerzos.
        * rel benny 2
        =lupa
        ~ Debajo de la lupa se distinguían las uñas de mi mano a través de los tres puntos.
        - ^dYa lo he visto bastante.
        ^nYo también.
        ~ Benny dejó la lupa boca abajo.
        * rel benny 1
        ==
        ^p¿Te importa si le mando la foto? Para el tablón puedo hacer un dibujo.
        - Ponle que al final encontraste la moneda.
        ^r¡Y era de un dólar!
        ~ Le presté el lápiz. Dibujó un dólar enorme entre las dos rodillas.`); hoy(g, 'benny', 3); } },
    ] },
    { id: 'y4', n: 'Una llamada a cobro revertido', c: 7, p: 20, pts: 9, si: emitido, falta: luego, ini: `
        ^iLeo, ¿me puedes hacer de niña de doce años?
        - Depende de lo que pagues.
        ~ Benny sacó una hoja de papel con dos columnas. En una ponía «Papá». En la otra, «Posiblemente ella».
        ^pTengo que llamarla. Me ha llegado una carta suya con seis signos de interrogación.
        - ¿Qué te pregunta?
        ^iQue si sigo viviendo en la tienda.
        ? Venga. Empieza por llamar | si
        ? Ahora mismo no me sale la voz | no`, pasos: [
      { t: 'Ensayar la llamada desde el hotel', d: 'Con el teléfono de recepción, por la tarde', en: { npc: 'clara' }, h: [14.6, 17.3], esp: 'Por la tarde, a partir de las tres, en recepción.', sitio: { clara: 'hotel:recepcion', benny: 'benny:caja' }, run: async (g) => { await g.di('clara', `
        - Clara, ¿puedo llamar a la tienda?
        ^nMarca el tres. Si te contesta con voz de mujer, cuelga y vuelve a marcar.
        - ¿Por qué?
        ^pPorque es la pescadería.
        ~ Marqué el tres. Benny descolgó antes de que acabara el primer tono.
        - ^aHola, papá.
        ~ Al otro lado se oyó caer algo metálico.
        ~ Benny me pidió que esperara. Luego empezó a leer.
        - Sí. Bien. En el colegio bien. Mamá bien.
        ~ Me preguntó si me acordaba del señor que hacía las fotos.
        - Sí. El guapo.
        ~ Hubo un silencio largo. Clara levantó la vista de la libreta.
        - ^pBenny, ¿eso lo tienes apuntado?
        ~ Me dijo que a partir de «el señor» ya no sabía por dónde íbamos.
        - Pregúntame algo que quieras saber tú.
        ~ Le oí respirar dos veces.
        ~ Quería saber si todavía le daba miedo tirar de la cadena en el ferry.
        - Eso. Pregúntale eso.
        ^p¿Puedo saber qué estáis haciendo?
        - Estoy intentando que Benny llame a su hija.
        ^aAh. Pues dile que lleva diez minutos hablando con ella a tarifa de hotel.`); hoy(g, 'clara', 1); } },
      { t: 'Hacer la foto de la pared', d: 'En la tienda de Benny', en: { npc: 'benny' }, h: [7.8, 18.6], esp: 'De día, en la tienda.', sitio: { benny: 'benny:caja' }, run: async (g) => { await g.di('benny', `
        ~ En la pared del fondo quedaban cuatro agujeros grandes y unos cuantos cientos de agujeros pequeños.
        ~ En el centro, sujeto con dos chinchetas, estaba el dibujo de la niña.
        ^p¿Desde dónde te parece que se ve mejor?
        - Ponte tú al lado. Un poco más a la derecha.
        ~ Benny recogió la barriga.
        - Respira, que me queda poca película.
        ~ Hice la foto. Mientras salía, Benny acercó el teléfono al borde del mostrador.
        ^nMe he aprendido el número.
        ~ Marcó. Al tercer intento dejó el papel de las dos columnas debajo de la caja.
        ^kHola, cariño. Soy papá.
        ~ Aparté la vista. En el dibujo, Benny llevaba un delantal con un bolsillo para cada cosa.
        ^s¿La foto del monte? Sí, soy yo.
        ^e¡El señor guapo es el que me está quitando el abrigo!
        ~ Tuve que salir un momento a la calle.
        * lamina benny
        ~ Cuando volví estaba sentado en el suelo, con el cable pasado por encima de la cabeza.
        ^pOye, una cosa. Cuando vuelvas a venir, ¿quieres que te espere dentro del barco?
        ~ Escuchó un rato.
        ^gBueno. Pues voy al baño contigo y tiro yo.
        * lamina
        ~ Me hizo señas para que me acercara el auricular.
        ^aDice que te cuente lo que ha dicho de las luces.
        - ¿Qué ha dicho?
        ^rQue por qué les he pintado un dólar debajo.
        ~ En el reverso de la foto nueva escribió «Aquí duermo». Dibujó una flecha que señalaba el piso de arriba.
        * rel benny 3`); hoy(g, 'benny', 4); } },
    ] },
  ],
  lasalle: [
    { id: 'z2', n: 'El manual del propietario', c: 3, p: 5, pts: 6, si: (g) => g.cap() < 6, ini: `
        ^p¿Es usted el que escribe lo de las lavadoras?
        - Entre otras cosas.
        ^nTengo un trabajo bastante sencillo. Unas instrucciones para el personal.
        - ¿De qué clase?
        ^pRecibir a un huésped, darle la llave, cobrarle. Procuraremos que le quepa en una hoja.
        ~ Me tendió una pluma sin quitarle el capuchón.
        ^nSi tiene usted dificultades con la ortografía, mi hija se lo pasa a limpio.
        ? Vamos a ver cómo lo hacen abajo | si
        ? Tendrá que buscarme otro día | no`, pasos: [
      { t: 'Hacer una entrada en recepción', d: 'Con Clara, por la mañana', en: { npc: 'clara' }, h: [6.8, 12.3], esp: 'Por la mañana, en recepción.', sitio: { clara: 'hotel:recepcion' }, run: async (g) => { await g.di('clara', `
        - Tu padre quiere unas instrucciones para recibir a los huéspedes.
        ^p¿A quién va a contratar?
        - A alguien que tenga dificultades con la ortografía, por lo visto.
        ~ Clara me dejó pasar al otro lado del mostrador. Se fue hasta la puerta y volvió arrastrando un paragüero.
        ^nBuenos días. Quería una habitación con baño.
        - ¿Cuántas noches?
        ^aUna. A lo mejor dos. Tengo el sueño muy ligero.
        ~ Le di la llave de la 305.
        ^nAhí se oye la maquinaria del ascensor.
        ~ Le di otra.
        ^pÉsa da al patio de la cocina.
        - ¿Y usted dónde quiere dormir, señora?
        ^rEn mi casa. Como todo el mundo.
        ~ Volvió a dejar el paragüero en la entrada. Me enseñó las anotaciones diminutas que había debajo de cada gancho del casillero.
        - ¿Quién escribió esto?
        ^gÉl. El año que vino una señora que se despertaba con el ruido de su propio reloj.
        ~ Copié las notas. En el gancho de la 306 ponía «Preguntar si escribe de noche».
        - ¿Esto es de ahora?
        ^nLo puso el día que llegaste.`); g.avanza(0.75); hoy(g, 'clara', 1); } },
      { t: 'Entregarle la primera hoja al señor Lasalle', d: 'En su despacho, por la tarde', en: { npc: 'lasalle' }, h: [14.6, 18], esp: 'Por la tarde, a partir de las tres, en su despacho.', sitio: { lasalle: 'despacho:mesa' }, run: async (g) => { await g.di('lasalle', `
        ~ Victor se puso las gafas para leer. Al llegar al final de la hoja volvió al principio.
        ^p«Pregúntele al cliente si ha hecho buen viaje.»
        - Eso me lo he inventado yo.
        ^nYa se nota. Si ha hecho mal viaje se lo cuenta a usted entero y se le llena el vestíbulo.
        ~ Taché el primer renglón.
        ^p¿Y si ha hecho mal viaje?
        - Acaba de decirme que no se lo pregunte.
        ^iSí. Me refería a qué hago yo en ese caso.
        ~ Le miré las manos. Llevaba un dedo puesto sobre las palabras «entregar la llave».
        - Le ofrece usted una silla.
        ^nUna silla.
        ~ Lo anoté al margen. Victor acercó la hoja hasta tocarla con la nariz.
        ^i¿Me lo podría poner un poco más grande?
        - Se va a ir a dos páginas.
        ^nPonga las que hagan falta.
        ~ Al levantarse tiró del cajón de la mesa. Había seis copias de las instrucciones de una plancha eléctrica.
        - Ése lo escribí yo.
        ^pSí. Se lo pedí a la editorial.
        - ¿Tiene usted esa plancha?
        ^tNo. Quería ver si era capaz de entenderle.
        ~ Me devolvió la pluma. Esta vez le había quitado el capuchón.
        ^fLa silla antes que la llave, señor Marsh. Apúntemelo así.
        * rel lasalle 2`); g.dinero(3); hoy(g, 'lasalle', 3); } },
    ] },
    { id: 'z3', n: 'Una tarde de asuntos propios', c: 4, p: 9, pts: 8, si: (g) => g.cap() < 6, ini: `
        ^pSeñor Marsh, ¿sabe usted qué hace mi hija cuando sale del hotel?
        - Tendrá usted que preguntárselo a ella.
        ^nLo he hecho. Me ha dicho que va al banco, a la lavandería y a pagar una factura.
        ~ Sacó las dos hojas del manual. Las había cosido por el margen con hilo negro.
        ^cQuiero hacer yo la recepción un rato. Que salga a comprarse algo.
        - ¿Se lo ha propuesto?
        ^kSe ha reído. Luego me ha pedido perdón.
        ? Voy a buscarle un cliente para practicar | si
        ? Vamos a dejarlo para otro día | no`, pasos: [
      { t: 'Hacer la maleta del señor Marsh', d: 'En la 306, en el armario', en: { it: 'armario' }, run: (g) => g.di('~', `
        ~ Vacié la maleta encima de la cama. En el fondo conservaba el resguardo del equipaje del ferry.
        ~ Metí dos camisas, un par de calcetines y el neceser.
        ~ Me miré en el espejo. Con el abrigo abrochado y la raya al otro lado parecía un viajante de comercio.
        ~ Bajé hasta el descansillo.
        ~ Volví a subir.
        ~ Si Victor me reconocía, iba a pensar que me estaba burlando de él.
        ? Llevar mi nombre verdadero en la maleta | nombre
        ? Añadir una queja por escrito para que la resuelva | queja
        =nombre
        ~ Escribí «Leo Marsh» en el reverso del resguardo. Debajo puse la dirección de la editorial.
        ~ Me entretuve un poco en dibujar el sello de la empresa.
        ~ Al guardar el lápiz me di cuenta de que había puesto «Despacho».
        ~ Lo dejé.
        =queja
        ~ Arranqué una hoja del bloc del hotel.
        ~ «La almohada de mi habitación tiene un bulto considerable en el centro.»
        ~ La doblé y me la metí en el bolsillo.
        ~ A la almohada le di un par de golpes por si se arreglaba mientras tanto.
        ==
        ~ Cogí la maleta. Antes de salir me aseguré de llevar dinero para pagar una noche.`) },
      { t: 'Dejar al señor Lasalle al cargo', d: 'En el vestíbulo, a media tarde', en: { npc: 'lasalle' }, h: [18, 20], esp: 'Por la tarde, a partir de las seis y media, en el vestíbulo.', libre: 1, sitio: { lasalle: 'hotel:sofa', clara: 'hotel:recepcion' }, run: (g) => { const a = R(g, 'hotel', 'recepcion'), x = a.x, z = a.z + 2.35; return g.cine.cita({ sala: 'hotel', leo: { x: x - 0.1, z, yaw: PI }, con: { lasalle: { ...a, x: x - 0.25 }, clara: { x: x + 1.95, z: z - 0.8, yaw: -2.0 } }, cam: [[x + 2.9, 1.8, z + 2.1], [x + 0.2, 1.15, z - 1.2], 0.015], mus: 'day', fin: { sala: 'hotel', x: -1.6, z: 1 } }, async (A) => { const t = `
        ~ Victor se levantó del sofá al verme entrar con la maleta.
        ^aBuenas tardes, señor Marsh. ¿Ha hecho usted buen viaje?
        - Bastante malo.
        ~ Miró la primera página. Me acercó la silla.
        @clara ^pPapá, ¿qué haces?
        ^nTrabajar. Si tienes que salir, sal ahora.
        ~ Clara me miró por encima de su hombro. Le enseñé la maleta.
        @clara ^cVoy a la plaza. Si pasa algo, estoy en la plaza.
        ~ En cuanto se cerró la puerta, Victor me agarró por la manga.
        ^s¿Dónde están las llaves?
        - Detrás de usted.
        ^nYa. Ya las veo.
        ~ Sonó el teléfono. Victor levantó el auricular y me lo puso en la mano.
        - Hotel Lasalle, buenas tardes.
        ~ Querían saber si podían traer un perro.
        ^p¿Grande?
        - ¿Es grande?
        ~ Me dijeron que mediano. Se lo dije a Victor.
        ^nTodos los perros son medianos por teléfono. Déle la de abajo, que tiene salida al patio.
        ~ Confirmé la reserva. Victor la apuntó en el libro con una letra pequeña, perfectamente recta.
        ^aYa hemos hecho para pagarle a usted.
        - Y para una almohada nueva, si no le importa.
        ^nApúntela. Las de arriba tienen un bulto en el centro.`.split('\n'), i = t.findIndex((l) => /se cerró la puerta/.test(l)); await g.di('lasalle', t.slice(0, i).join('\n')); g.sfx('puerta'); A.clara.no = 1; g.avanza(0.5); await g.di('lasalle', t.slice(i).join('\n')); hoy(g, 'lasalle', 2); }); } },
      { t: 'Esperar a que vuelva Clara', d: 'En el vestíbulo, a las ocho', en: { npc: 'lasalle' }, h: [19.6, 22], esp: 'A las ocho, en el vestíbulo.', libre: 1, sitio: { lasalle: 'hotel:recepcion', clara: [null] }, run: (g) => { const a = R(g, 'hotel', 'recepcion'), x = a.x, z = a.z + 2.35; return g.cine.cita({ sala: 'hotel', leo: { x: x - 0.9, z: z - 0.1, yaw: PI - 0.3 }, con: { lasalle: { ...a }, clara: { x: x + 0.35, z, yaw: PI, no: 1 } }, cam: [[x + 2.8, 1.75, z + 1.9], [x, 1.2, z - 1.1], 0.015], fin: { sala: 'hotel', x: -1.6, z: 1 } }, async (A) => { const t = `
        ~ A las ocho Victor llevaba un rato consultando la última página del manual, que estaba en blanco.
        ^iDisculpe. La señorita que estaba aquí antes, ¿ha dicho si iba a volver?
        - Sí. Mire en el bolsillo del chaleco.
        ~ Sacó dos monedas, un botón de nácar y la etiqueta doblada por la mitad.
        ^p«Clara. Es tu hija.»
        ~ Me pidió la pluma. Escribió algo en la última hoja, tapándolo con la mano.
        ~ Clara volvió con una bolsa de papel pequeña.
        @clara ^aHe ido hasta el paseo. ¿Sabéis lo que han puesto al lado de la farmacia?
        ^s¿Dónde se ha metido usted?
        ~ Clara se paró en seco.
        ^iPerdone. Un momento, por favor.
        ~ Volvió a leer el papelito.
        ^gEnséñame lo que te has comprado, hija.
        ~ Clara sacó un par de pendientes. Se había puesto uno por el camino y no conseguía cerrar el otro.
        * lamina victor
        ~ Victor le apartó el pelo de la oreja. Acertó con el cierre a la primera.
        @clara ^c¿Y vosotros qué tal?
        ^aHa llamado un perro. Se queda hasta el lunes.
        ~ Clara se echó a reír con la frente apoyada en el hombro de su padre.
        * lamina
        ~ Al recoger el manual vi lo que había escrito en la última página.
        ~ «Si la señorita tarda, tiene derecho. Le he dado yo la tarde.»
        ~ Debajo había dejado un hueco para su firma. Le señalé dónde.
        ^p¿Me hace usted una copia para el cajón?
        - ^oSí, señor Lasalle.
        * rel lasalle 3
        * rel clara 1`.split('\n'), i = t.findIndex((l) => /Clara volvió con/.test(l)); await g.di('lasalle', t.slice(0, i).join('\n')); g.sfx('puerta'); A.clara.no = 0; await g.di('lasalle', t.slice(i).join('\n')); hoy(g, 'lasalle', 4); hoy(g, 'clara', 2); }); } },
    ] },
  ],
  dorian: [
    { id: 'd2', n: 'Conforme y recibido', c: 4, p: 6, pts: 5, ini: `
        ^aSeñor Marsh. He estado pensando en esas cabrillas suyas.
        - ¿Quiere la revancha?
        ^nQuiero aprovechar que tiene usted buen pulso y se lleva bien con la señora Abbott.
        ~ Me ofreció una carpeta de cartón con una goma roja.
        ^pMe falta una firma. A usted se la dará sin leer el papel.
        - ^e¿Y eso le parece bien?
        ^hMe parece bastante probable.
        ? Déjeme leerlo a mí primero | si
        ? Búsquese a otro | no`, pasos: [
      { t: 'Leer el papel del señor Wells', d: 'En la 306, en la mesa de la máquina', en: { it: 'maquina' }, run: async (g) => { await g.di('~', `
        ~ Quité la goma. Había un original, dos copias y una hoja de papel carbón.
        ~ «La abajo firmante reconoce haber sido informada de las actuaciones emprendidas por Halcyon Mutual.»
        ~ El párrafo siguiente ocupaba catorce líneas. Lo leí tres veces.
        ~ Reconocí una frase que usábamos en la editorial cuando un aparato hacía más ruido del anunciado.
        ~ «Dentro de los límites que cabe razonablemente esperar.»
        ~ Puse una hoja en la máquina.
        ~ Escribí «¿Qué han hecho ustedes?».
        ~ Debajo escribí «¿Cuándo?».
        ~ Fui a sacar el papel carbón. A contraluz se veían las letras de lo último que habían escrito encima.
        ~ Distinguí «Lasalle» y un poco más abajo «segunda llave».
        ~ La primera vez que intenté leer el resto se me mancharon los dedos. La segunda rompí una esquina.
        ~ Guardé la esquina en el sobre.
        ~ Al cerrar la carpeta vi que en las copias ya habían puesto la fecha.
        ~ Era la de mañana.`); g.avanza(0.5); } },
      { t: 'Llevarle el formulario a Nell', d: 'En la cocina del hotel, a mediodía', en: { npc: 'nell' }, h: [11.4, 15.4], esp: 'A mediodía, en la cocina del hotel.', sitio: { nell: 'hotel:ventanilla' }, run: async (g) => { await g.di('nell', `
        - Wells quiere que firmes esto.
        ^nDéjalo ahí, que tengo las manos pringadas.
        ~ Apartó el plato de harina con el codo y empezó a leer.
        ^pA ver, hijo. ¿Qué actuaciones?
        - Le he hecho la misma pregunta por escrito.
        ~ Le enseñé mi hoja. Se secó las manos en el delantal.
        ^nAcércame la pluma.
        - Nell, si quieres lo devuelvo yo.
        ^eQue me acerques la pluma, Leo.
        ~ En el primer hueco escribió «Dos visitas».
        ~ En el segundo, «En la primera pidió sopa. En la segunda también».
        ^p¿Le pongo de qué?
        - Si te acuerdas.
        ^nDe puerros. Las dos veces.
        ~ Firmó debajo de lo que había escrito y tachó el resto de la página.
        ^ñCuando murió Tom venía un señor de esa compañía todos los martes. Se sentaba en esa silla.
        - ¿Y qué te decía?
        ^pQue el martes siguiente traía el cheque.
        ~ Nell me devolvió la carpeta.
        ^nLa silla acabó en la cocina. Por lo menos ahí me hacía falta.`); hoy(g, 'nell', 2); } },
      { t: 'Devolverle la carpeta al señor Wells', d: 'Por la noche, al piano del Medianoche', en: { npc: 'dorian' }, h: [19.4, 23], esp: 'Por la noche, en el Medianoche.', sitio: { dorian: 'bar:piano', rox: 'bar:barra' }, run: async (g) => { await g.di('dorian', `
        ~ Wells terminó la pieza antes de abrir la carpeta. Leyó la hoja de Nell apoyado en el atril.
        ^pDe puerros. Sí.
        - Le ha dejado sitio al final por si quiere añadir algo.
        ^nMe va a costar bastante explicar esto en la oficina.
        - ^ePruebe a leerlo en voz alta.
        ~ Retiró la partitura y puso mi hoja detrás.
        ^p«¿Qué han hecho ustedes? ¿Cuándo?»
        ~ Miró hacia la barra. Rox secaba un vaso.
        ^n¿Ha leído usted también el carbón?
        - Lo de Lasalle y la segunda llave. Sí.
        ~ Cerró la tapa del piano. Tuve que retirar la mano.
        ^qEn adelante tenga la amabilidad de dejar mis papeles como los encuentra.
        - En adelante lleve usted mismo sus papeles.
        ~ Me levanté. Wells se agachó a recoger algo debajo del taburete.
        ^nSe ha dejado esto.
        ~ Era la esquina de papel carbón. Me la guardé en el bolsillo.
        ^p¿Le ha dicho la señora Abbott cómo se llamaba el hombre que iba a verla los martes?
        - ¿Para qué lo quiere saber?
        ^ñPara ver si sigue trabajando con nosotros.
        ~ Volvió a abrir el piano. Tocó las primeras notas de la pieza que acababa de terminar.
        ~ Se equivocó en el mismo sitio tres veces.`); g.S.rel.dorian.hoy = g.S.day; } },
    ] },
    { id: 'd3', n: 'La copia para el interesado', c: 7, p: 8, pts: 9, si: emitido, falta: luego, ini: `
        ^nSeñor Marsh, vengo a pedirle otro favor.
        - Si lleva usted una carpeta, ya sabe dónde tengo la habitación.
        ^iLa he dejado arriba. Quería que me prestara la máquina de escribir.
        - ¿Qué le pasa a la suya?
        ^pQue en la oficina conocen la letra.
        ~ Se sacó del bolsillo una hoja doblada. Reconocí las dos preguntas que le había escrito.
        ^tQuiero contestarle a la señora Abbott. Y necesito cinco copias.
        ? Vamos a buscar papel carbón | si
        ? Esta mañana tengo que trabajar | no`, pasos: [
      { t: 'Conseguir papel carbón', d: 'En la tienda de Benny', en: { npc: 'benny' }, h: [7.8, 18.6], esp: 'La tienda abre a las ocho.', run: async (g) => { await g.di('benny', `
        - Necesito papel carbón. Cinco hojas buenas.
        ^p¿Las quieres para escribir o para averiguar qué ha escrito otro?
        - Para escribir.
        ^hEntonces me quedan.
        ~ Benny sacó un paquete del estante más alto. Dentro había hojas azules y negras.
        ^nLas negras manchan menos. Las azules se leen mejor.
        - Son para hacer cinco copias de una carta de Wells.
        ~ Benny volvió a meter el paquete en el estante.
        ^p¿Y la carta es para quién?
        - Para las familias de los del Perpetua.
        ~ Se subió otra vez al taburete.
        ^nPues llévate diez. A la quinta copia, si el que escribe no pega fuerte, parece que te han mandado una hoja en blanco.
        ~ Me dio también cinco sobres largos.
        - ¿Cuánto te debo?
        ^p¿Le vas a pasar la cuenta a él?
        - Sí.
        ^aEspera, que tengo unos sobres mejores.`); hoy(g, 'benny', 1); } },
      { t: 'Escribir el informe con el señor Wells', d: 'En la 306, por la tarde', en: { it: 'maquina' }, h: [14.6, 18], esp: 'Por la tarde, a partir de las tres, en la 306.', libre: 1, run: (g) => { const s = R(g, 'h306', 'silla'); return g.cine.cita({ sala: 'h306', leo: { x: s.x - 1.05, z: s.z + 0.15, yaw: 2.2, pose: { look: [0.1, 0.18] } }, con: { dorian: { ...s, sit: 1, pose: { sit: 1, arms: [-0.62, 0.05, -0.95, 0, -0.62, 0.05, -0.95, 0, 0.4, 0.4], look: [0, 0.16] } } }, cam: [[s.x - 2.6, 1.7, s.z + 2.5], [s.x - 0.3, 0.95, s.z - 0.3], 0.012], fin: { sala: 'h306', x: 1.2, z: 1 } }, async () => { for (let i = 0; i < 6; i++) { g.sfx('tecla'); await g.cine.pausa(0.14); } await g.di('dorian', `
        ~ Wells se subió las mangas del abrigo. Llevaba los puños de la camisa sujetos con dos clips.
        ^nCuando quiera.
        - Va a escribir usted. Si quiere, le corrijo la ortografía.
        ~ Me miró un momento. Luego se sentó.
        ~ Escribió la dirección de Halcyon Mutual y la fecha. A continuación puso su nombre completo.
        ^pMe llamo Dorian Ernest. Le agradeceré que eso se quede en esta habitación.
        ~ La primera página salió limpia. En la segunda tuvo que parar para cambiar el carbón.
        - «El investigador tuvo conocimiento…» ¿Qué investigador?
        ^nYo.
        - Pues ponga «tuve».
        ~ Sacó las seis hojas. Volvió a empezar.
        ^iEn el setenta y cuatro yo abría el correo. Recibí una carta de la señora Abbott con una factura del entierro.
        - ¿Qué hizo con ella?
        ^iLa devolví. Faltaba el número de póliza.
        ~ Buscó la tecla de la u con el índice.
        ^pMe acuerdo porque me contestó con el número de la tumba.
        ~ Esperé a que acabara de escribir.
        - ¿Y lo de la segunda llave?
        ^nLa de la caja donde guardan en la compañía las reclamaciones antiguas. Pedí autorización para sacar las de Lasalle.
        - ¿Se la dieron?
        ^iNo.
        ~ Añadió una línea a la carta. «Las saqué el lunes siguiente.»
        ~ Al sacar el papel de la máquina comprobó primero que se leyera la última copia.`); g.avanza(1); hoy(g, 'dorian', 3); }); } },
      { t: 'Acompañar al señor Wells a ver a Nell', d: 'En el comedor del hotel, a la hora de la cena de Nell', en: { npc: 'nell' }, h: [20.6, 22.2], esp: 'A las nueve, en el comedor del hotel.', libre: 1, sitio: { nell: 'hotel:mesa2', dorian: 'hotel:centro' }, run: (g) => { const a = R(g, 'hotel', 'mesa2'); return g.cine.cita({ sala: 'hotel', leo: { x: a.x - 0.95, z: a.z + 0.35, yaw: 1.9 }, con: { nell: { ...a, sit: 1, look: [0.3, -0.1] }, dorian: { x: a.x + 1.0, z: a.z - 0.85, yaw: -0.75, look: [0, 0.15] } }, cam: [[a.x + 0.9, 1.65, a.z + 2.75], [a.x + 0.25, 1.05, a.z - 0.1], 0.008], fin: { sala: 'hotel', x: 2.6, z: 1.4 } }, async () => { await g.di('dorian', `
        ~ Nell se había sentado a cenar. Dorian esperó a que dejara el tenedor en el plato.
        ^iSeñora Abbott, le he traído esto. Hay otro sobre para cada una de las demás familias.
        @nell ^p¿Dónde tengo que firmar?
        ^nEn ninguna parte.
        ~ Nell leyó la primera página. Al llegar a la segunda se quitó las gafas y las limpió con la servilleta.
        @nell ^bLo del entierro se lo había contado yo a muy poca gente.
        ^nConservo su carta.
        ~ Sacó del bolsillo un sobre pequeño. En la esquina llevaba un número escrito a lápiz azul.
        @nell ^p¿Era usted?
        ^iSí, señora.
        * lamina dorian
        ~ Nell le dio la vuelta al sobre. Le temblaba un poco la mano.
        @nell ^eTuve que pedirle a mi hermana el dinero del autobús para ir a recoger sus cosas.
        ^iLo siento.
        @nell ^nYa.
        * lamina
        ~ Dorian apartó la silla para irse.
        @nell ^p¿Y ahora qué va a pasar?
        ^nEl lunes van a tener mi informe. El martes, si no le han escrito, llámeme a este número. Es el de mi casa.
        ~ Le apuntó también las horas a las que estaba seguro de encontrarse allí.
        @nell ^nEl martes, entonces.
        ~ Cuando llegamos a la puerta, Nell me llamó.
        @nell ^pLeo, dile a ése que se ha dejado la cartera.
        ~ Dorian volvió a por ella. Nell había metido dentro el recibo de los sobres de Benny.
        ^hVeo que ha tenido usted la precaución de pedírselos buenos, señor Marsh.
        - Los mejores.
        ~ Se quedó junto a la mesa hasta que Nell terminó de apuntar el número en su libreta.
        * rel dorian 3`); hoy(g, 'dorian', 4); hoy(g, 'nell', 3); }); } },
    ] },
  ],
};
