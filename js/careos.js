// Careos: una persona, varias frases y alguna que no aguanta.
// dec: {t: lo que dice, pr: al presionar, p: la pista que lo desmiente, ok: lo que pasa entonces, des: cómo queda la frase}
export const CAREOS = {
  dorian: {
    id: 'dorian', q: 'dorian', n: 'El hombre que descansa', intro: `
      ^aPregunte. Adoro que me pregunten. Casi nunca hay que contestar.
      ~ Tenía las manos quietas sobre las teclas. Había que mirarle las manos, no la sonrisa.
      ~ En un careo puedo *presionar* para que hable más, o *enseñar una pista* cuando una frase no cuadre. Si me equivoco, pierdo crédito.`,
    dec: [
      { t: 'Llegué hace un par de días. En su mismo ferry, casi.', pr: `
          - ¿Un par?
          ^aEl tiempo aquí es una cosa muy relativa. Hay días que duran una semana y tardes que no pasan.
          - Y hay libros donde se apunta.
          ^n…Eso dicen.`, p: 'registro', ok: `
          - Clara apunta hasta lo que se rompe. El quince de septiembre. Tres semanas.
          ~ La sonrisa siguió en su sitio, pero sin nadie dentro.
          ^pQué letra tan clara tiene esa mujer.`, des: 'Llegué hace tres semanas.' },
      { t: 'No sé nada de esa cabaña de poniente. Ni sé que haya una cabaña.', pr: `
          - Yo no he dicho dónde estaba.
          ^s¿No?
          ^aEntonces lo habré oído. En un bar se oye todo.`, p: 'tarjeta', ok: `
          - Se le cayó esto. Debajo de la mesa.
          ~ La cogió con dos dedos y la leyó como si fuera de otro.
          ^r«Halcyon Mutual. Protegemos lo que flota.» ^nSiempre me ha parecido un lema pésimo. Lo que flota no necesita protección.`, des: 'Entré en la cabaña. No me llevé nada.' },
      { t: 'Toco el piano. Es lo único que hago.', pr: `
          - Toca muy bien para no hacer otra cosa.
          ^lMi madre quería un concertista. Mi padre, un contable. Les salió alguien que toca lo que le piden y luego lo factura.` },
      { t: 'Y no me interesa en absoluto la historia de su madre.', pr: `
          - ¿Seguro?
          ^pSu madre me interesa como a usted el mar. No es que me guste. Es que está en todas partes.` },
    ],
    mal: ['^aEso es un papel, señor Marsh. No un argumento.', '^nSiga. Estoy aprendiendo mucho de usted.', '^r¿Toco algo mientras lo busca?'],
    cae: '^aVuelva cuando lo tenga ordenado. Estaré aquí. Descansando.\n~ Volvió a tocar justo donde lo había dejado. Eso fue lo peor.',
    fin: `
      ^nBien. ^aEs usted mejor de lo que aparenta. No es difícil, pero me alegro.
      Trabajo para una aseguradora. En octubre del setenta y cuatro, un pesquero que se llamaba Perpetua se fue a pique con cinco hombres. ^pEl seguro se pagó en tres días. ¿Sabe cuánto tarda mi compañía en pagar algo? Yo todavía espero unas dietas de 1983.
      * pista poliza
      - L. y B.
      La ele es fácil. Dormimos los dos en su hotel. ^nLa be me trae de cabeza. Buscaba papeles en casa de su madre, no la encontré a ella, ni a ellos.
      - ¿Por qué me lo cuenta?
      ^aPorque a mí no me habla nadie y a usted le dan sopa.
      ^pY por otra cosa. Una tontería. Me dio por contar las tumbas de arriba. Los muertos son lo único que en una aseguradora sabemos contar. ^sEn el libro hay cuarenta. Fuera hay cuarenta y una.`,
  },
  iris: {
    id: 'iris', q: 'iris', n: 'La hora de la muerte', intro: `
      ~ Había dos sillas y un tablero. Se quedó con las negras. Me pareció una confesión, pero yo veía confesiones en todas partes.
      Hable, señor Marsh. Pero piense primero. La mayoría de la gente mueve por no estarse quieta.`,
    dec: [
      { t: 'Examiné el cuerpo a las seis de la mañana. Hice mi trabajo.', pr: `
          - ¿Quién la llamó?
          ^nEl capitán Bell. Él trajo la camilla. ^pSiempre es él quien trae la camilla.` },
      { t: 'Murió a las tres y siete. El reloj se paró en el forcejeo.', pr: `
          - ¿Hubo forcejeo?
          ^eHabía un reloj parado. Me dijeron que hubo forcejeo.`, p: ['silencio', 'reloj'], ok: `
          - A las tres en punto tenía que hablar por la radio. Hay una cinta. No habló nadie.
          ~ El alfil se le quedó en la mano.
          ^sA las tres…
          - A las tres ya no podía hablar. ¿A quién iba a forcejear a y siete?`, des: 'A las tres en punto ya estaba muerta.' },
      { t: 'La temperatura del cuerpo era compatible con esa hora.', pr: `
          - ¿Compatible?
          ^pEs una palabra muy útil. Casi todo es compatible con casi todo, si se dice con bata.`, p: 'temperatura', ok: `
          - Entre las dos cuarenta y las dos cincuenta y cinco. Es su letra.
          ~ Miró la ficha mucho rato. No como quien lee, sino como quien encuentra una foto suya de joven.
          ^t…Hacía la «t» así. Ya no la hago así.`, des: 'La temperatura decía las tres menos diez.' },
      { t: 'Ada Marsh estaba en la emisora. Todo el mundo lo dijo.', pr: `
          - ¿Quién es todo el mundo?
          ^n…Un hombre muy simpático que me ofreció café.`, p: 'centralita', ok: `
          - A las tres menos diez mi madre conectaba una llamada en el hotel. Del Norte al faro. Aquí está. Con esta letra me enseñó a atarme los zapatos.
          ^sEntonces, a esa hora…
          - A esa hora Lena se estaba muriendo a cinco kilómetros de ella.
          * hilo inocente`, des: 'Ada Marsh estaba en el hotel.' },
    ],
    mal: ['^nEsa pieza no se mueve así.', '^eInteresante. Falso, pero interesante.', '^pLe veo a usted cuatro jugadas por detrás. No es un insulto. Es una medida.'],
    cae: '^nLo dejamos en tablas. No por usted. Por la hora.',
    fin: `
      ~ Tumbó su rey. Lo hizo despacio, con un dedo, y se quedó mirando cómo rodaba.
      ^tTenía veintiún años, media carrera en otro idioma y un visado que caducaba en noviembre. El médico de verdad se había ido en septiembre. ^nMe dijeron: «Ponga la hora del reloj, doctora, y todos podremos dormir». ^tEra la primera vez que alguien me llamaba doctora. ^nYo no he dormido desde entonces. Es una ironía bastante mala.
      - ¿Quién se lo dijo?
      Victor Lasalle. Pero lo leía. ^pLo leía de un papel que le había escrito otro. Se equivocó en una palabra y volvió a empezar la frase.
      ^tDoce años jugando contra mí misma, señor Marsh. ¿Sabe quién gana? La que se calla.
      ? No se ha callado hoy | a
      ? ¿Por qué dejó la ficha donde pudiera encontrarla? | b
      =a
      ^l…No. ^aHoy no.
      * rel iris 3
      =b
      ^aPorque ya no me quedaba nadie contra quien perder.
      * rel iris 3
      ==
      ^nHay otra cosa. ^tEsta no la firmé, la archivé. Estaba entre los papeles que me mandaron quemar. No quemo papeles. Es lo único bueno que puedo decir de mí.
      * pista partida
      ~ La leí dos veces. La segunda, el nombre seguía ahí.
      ~ Clara.`,
  },
  victor: {
    id: 'victor', q: 'lasalle', n: 'El hombre que olvida', intro: `
      ~ El despacho estaba muy ordenado. Demasiado. Había etiquetas pegadas en las cosas: «lámpara», «hija», «no abrir».
      ^nSiéntese, siéntese. Usted es el del reloj. ^aFunciona. Se lo agradezco. Ahora sé qué hora es, lo que me ahorra preguntar.`,
    dec: [
      { t: 'El Perpetua. Una desgracia. El seguro lo llevó la compañía, yo no vi un centavo.', pr: `
          ^pCinco hombres. Me sé los nombres. ^tHay cosas que no me sé y esos cinco nombres me los sé.`, p: 'poliza', ok: `
          - «L. y B.» Se cobró en tres días.
          ~ Se miró las manos, una y otra, como si buscara cuál de las dos.
          ^tEra mucho dinero. ^nCompramos ascensor. Nunca subió hasta el tercero.`, des: 'Cobramos el seguro del Perpetua.' },
      { t: 'La señorita Marlowe leía los partes que le mandaba el continente. Yo no tenía nada que ver.', pr: `
          ^lTenía una manera de decir «buenas noches»… Uno se quedaba con ganas de que lo fueran.`, p: 'bobinaA', ok: `
          - El parte de aquel día se lo dieron escrito. Lo cuenta ella. Se oye reír a un hombre.
          ~ Cerró los ojos.
          ^s¿Tiene usted su voz? ^l¿La tiene ahí?
          ~ No supe si me lo preguntaba el dueño del hotel o alguien mucho más joven.`, des: 'El parte falso salió de este despacho.' },
      { t: 'Y no tuve nunca ningún socio.', pr: `
          ^p¿Socio? ^n…Hay una etiqueta que lo dice. La quité. Ya no sé dónde la puse.`, p: ['poliza', 'manifiesto'], des: 'Tenía un socio.', ok: `
          - En esa sociedad hay dos letras, señor Lasalle.
          ^p…Dos. ^nSí. Venía por la puerta de abajo. Nunca por el vestíbulo. Se limpiaba los pies.` },
      { t: 'A mi hija la quiero más que a nada. Eso no hace falta que lo apunte.', pr: `
          ~ Miró la etiqueta que decía «hija». No la leía. La acariciaba.
          ^lEs que esa la escribí yo.` },
    ],
    mal: ['^p¿Y usted quién me ha dicho que era?', '^nPerdone. Me he ido un momento.', '^eJoven, está usted en mi despacho y en mi año.'],
    cae: '^p¿Ya es la hora de comer?\n~ Se había marchado, sin levantarse de la silla.',
    fin: `
      - ¿Cómo se llamaba?
      ~ Abrió la boca. Se le quedó abierta. He visto a gente buscar las llaves con esa cara.
      ^tTenía una risa estupenda. ^pEs lo único que no se me va. Entraba, se reía, y yo pensaba: no puede pasar nada malo.
      * dicho victor1
      ^tEra una niebla muy blanca. Él me dijo: «Quédate en el hotel, Victor. Que te vean». Y yo me dejé ver. ^lMe dejé ver toda la noche. No he hecho nunca nada tan bien.
      - ¿Y Lena?
      ^l…Tenía que venir a las tres. Íbamos a contárselo a la niña. Los dos.
      - ¿A qué niña?
      ~ Me miró con muchísima cortesía. Ya no estaba.
      ^n¿Es usted el del ascensor? No sube hasta el tercero.`,
  },
  gus: {
    id: 'gus', q: 'gus', n: 'El hombre que no salió', intro: `
      ~ Estaba arreglando una red que no tenía ningún agujero.
      ^nVienes con cara de papel.`,
    dec: [
      { t: 'Esa noche no salí. Estaba en la cama.', pr: `
          ^eCon niebla no se sale.
          - ¿Quién ha dicho que hubiera niebla?
          ^n…Tú.
          ~ Yo no lo había dicho.`, p: 'faro', ok: `
          - Tres y veinte. «La barca de Harrow sale hacia el norte, sin luces.» Lo apuntó el farero.
          ~ La aguja de la red se paró.
          ^tJoder con el farero. ^nVeinte años sin saludarme y va y me apunta.`, des: 'Salí a las tres y veinte.' },
      { t: 'No sé quién está enterrado en la cuarenta y uno.', pr: `
          ^nPregúntale a la de negro, que para eso cobra.`, p: 'tumba41', ok: `
          - Las flores van atadas con un nudo de pescador. El mismo que tienes en la mano.
          ~ Se miró la mano. Era un nudo pequeño, bien hecho, de los que se hacen sin pensar.
          ^l…Es que con cinta se vuelan.`, des: 'Sé quién está en la cuarenta y uno.' },
      { t: 'Tu madre se fue en una barca. Se encontró vacía. Es lo que hay.', pr: `
          ^t¿Tú sabes lo difícil que es que una barca vuelva sola a un puerto? ^nPues volvió.` },
      { t: 'A quién ayudé y a quién no es cosa mía.', pr: `
          - Me dijiste que el que más ayuda es el que más debe.
          ^e¡Pues eso! ^t…Pues eso.` },
    ],
    mal: ['^nNo.', '^eQue no.', '~ Escupió al mar. No cerca. Tampoco lejos.'],
    cae: '^nVete a casa, chico. Hoy no te sale.',
    fin: `
      ~ Dejó la red. Le costó más que levantar un ancla.
      ^tVenía de poner velas por Danny. Una semana hacía. Vi la barca en las rocas del norte, y a ella, al lado. ^lParecía que se había sentado a descansar.
      - ¿Estaba viva?
      Un rato. ^tMe dijo tres cosas. La primera, que no la entregara. Que si la encontraban, buscarían lo que llevaba y lo que había escondido, y que entonces irían a por la niña.
      - ¿La segunda?
      ^l«Dile al chico que venga cuando se me hayan pasado las ganas de contárselo.» ^nNo la entendí. No soy de letras. Tenía una carta en el bolsillo, con sello. La número ciento siete. Le dije que la echaría.
      ~ El agua chocaba contra la madera con mucha paciencia.
      ^tY no la eché. Doce años en una lata. Me daba miedo que vinieras. ^nEn septiembre el médico del continente me dijo una cosa. Y me dio más miedo que no vinieras.
      - ¿Y la tercera?
      ^lQue la sopa llevaba demasiada sal. ^aSe rió. Se murió riéndose de la sopa de Nell.
      ~ No recuerdo haberme sentado, pero estaba sentado. Gus me puso la mano en la nuca. Pesaba como una bolsa de red mojada. La dejó allí mucho rato.
      La enterré donde la vieran las campanas. ^tNo supe qué poner en la piedra. Y luego ya fue tarde para poner algo.`,
  },
  bell: {
    id: 'bell', q: 'bell', n: 'El hombre más simpático de la isla', intro: `
      ~ El motor iba a media marcha. Entre la isla y el continente hay una hora y veinte de no estar en ningún sitio.
      ^r¡Marsh! ¿Un traguito? ^aHace frío para hablar en serio.
      - Vamos a hablar en serio.
      ~ Se rió. Era de verdad una risa estupenda.`,
    dec: [
      { t: 'Ya te lo dije, muchacho. Aquella noche yo estaba en el continente.', pr: `
          ^aCon la avería y todo, cómo no me voy a acordar. ^n…Con el mal tiempo, quiero decir.`, p: 'amarre', ok: `
          - «Del 18 al 20 de octubre, ferry amarrado en Merrow por avería. A. Bell.» Su letra es muy redonda.
          ^aVaya. ^nSiempre he sido ordenado. Es un defecto espantoso.`, des: 'El ferry no salió de Merrow. Yo tampoco.' },
      { t: 'Lo de la niebla lo oí contar. Aquí se cuenta todo.', pr: `
          - ¿Quién se lo contó?
          ^pUf. ¿Quién no?`, p: 'faro', ok: `
          - Cuarenta minutos, me dijo. Ni uno más. Nadie en la isla lo sabe. Está en un solo cuaderno, en lo alto de un faro. Para saberlo hay que haber estado dentro, contándolos.
          ~ Tocó el timón. Un grado. Nada.
          ^tSe hacen muy largos. ^nCuarenta minutos sin ver las manos que tienes delante.
          * hilo continente`, des: 'Conté los cuarenta minutos.' },
      { t: 'Con Victor no tuve más negocio que traerle las toallas.', pr: `
          ^tPobre Victor. ^nYa no sabía ni con quién brindaba.`, p: ['manifiesto', 'poliza'], ok: `
          - V. L. y A. B. Diez años de cajas. Y un pesquero que se cruzó con una de sus noches y vio lo que no debía.
          ^eEllos no tenían que salir. ^tDije en el parte que había calma para que salieran los otros. ^nNadie me preguntó nunca por esa parte. Me la sabía de memoria y nadie me preguntó.
          * hilo socio`, des: 'Victor y yo éramos socios.' },
      { t: 'Y la última vez que lo vi, estaba vivo y me dio las buenas noches.', pr: `
          ^lSe quedó en su butaca. Con su manta. ^nParecía contento.
          - ¿Qué bebieron?
          ^aNosotros… ¿Quién ha dicho que bebiéramos?`, p: ['petaca', 'copas'], ok: `
          - Dos copas. Una demasiado limpia. Ciruela. «En toda la isla no hay otro», me dijo. Tengo la prueba en el bolsillo desde el primer día. Me la regaló usted.
          ~ Miró la petaca con cariño. No como se mira una prueba, sino como se mira a un perro que te ha seguido hasta el autobús.
          ^aEs que hacía frío, muchacho. Y tú venías sin guantes.`, des: 'Brindé con Victor la noche en que murió.' },
    ],
    mal: ['^r¡Eso no, hombre! Respira. Vuelve a mirar.', '^aTu madre también apuntaba mucho. No te enfades. Lo digo con admiración.', '^nCuidado con la barandilla. Resbala.'],
    cae: '^aSiéntate, que te has mareado. Damos la vuelta y mañana lo intentas otra vez.\n~ Lo peor es que lo decía en serio. Dio la vuelta. Me ayudó a bajar.',
    fin: `
      ~ Paró el motor. El ferry siguió un rato por educación.
      ^nSubí a pedirle que no lo leyera. Sólo a pedírselo. Llevaba café. ^tElla me dijo: «August, tú eres el mejor hombre que conozco. Por eso vas a contarlo tú». Y me acercó el micrófono.
      ~ Se miró las manos. Eran unas manos buenísimas. Habían traído a la isla a todos sus niños y se habían llevado a todos sus viejos.
      ^tHabría podido aguantar que me insultara.
      - ¿Y mi madre?
      Le corté el cabo. No la toqué. ^tNo he tocado a nadie desde aquella noche, que no fuera para ayudarle a bajar. ^lLlevo doce años ayudando a bajar a la gente. No se acaba nunca. Bajan y bajan.
      ~ Un hombre malo habría sido más fácil. Lo pensé entonces y lo pienso ahora.`,
  },
};
