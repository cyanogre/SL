// Los momentos grandes. Cada uno paga algo que se dejó dicho antes: el botón de Riku, el escalón ciento ocho,
// la nota que falta, el cuarenta y uno. Las escenas (cámara, música, tiempo) están en escenas.js.
export const PEAK = {
  // III
  faro: [
    'El haz salió del cabo y se puso a palpar el agua, como quien busca las gafas en la mesilla.',
    'A cuatro kilómetros de allí, al otro lado de la montaña, alguien estaba doblando toallas.',
    '«Me pasó por los pies —me contó Chiyo, mucho después—. Pensé que era un coche. Aquí no hay coches.»',
    '«Me quedé quieta y conté. No había contado en doce años. A los doce segundos, volvió.»',
    '«Así que me senté en el suelo y la dejé pasar por encima. Una vez. Otra. Como cuando te peinan.»',
    'Dice que no lloró. Dice que era el vapor. Al decirlo se rio muy fuerte, y por una vez la risa medía lo mismo que la frase.',
  ],
  // VII. la línea abierta: hay que colgar, o no colgar
  linea: ['No colgué.', 'Se oía el mar detrás de ella. Se la oía respirar. Se oyó cómo pinchaba un trozo de melocotón.', '—¿Sigues ahí? —dijo.', '—Sigo aquí.', '—Pues cuelga tú, anda. Que si no, no cuelga nadie.', 'Hubo un silencio de once segundos. Esta vez no los conté. Bueno, sí.', '—Oye —dijo. Y luego—: Nada. Que me alegro de que lo hayas cogido.'],
  colgar: {
    si: ['Colgué yo. Despacio, con las dos manos, como se tapa a alguien que duerme.', 'La otra vez también le di la vuelta al teléfono así. Pero la otra vez estaba sonando.'],
    no: ['Cayó la última moneda. No colgó nadie: se acabó, que es otra cosa. Me quedé con el auricular en la oreja hasta que el tono dejó de parecer una voz.', 'Después lo puse en su sitio, despacio, con las dos manos, como se tapa a alguien que duerme.'],
  },
  // VII. ciento ocho
  escalones: {
    antes: ['Mi abuela me esperaba al pie de la escalinata con el abrigo de los entierros y una fiambrera envuelta en un pañuelo.', 'No subía al santuario desde hacía doce años. Decía que eran las rodillas. Con esas mismas rodillas la había visto yo por la mañana subirse a una silla a cambiar una bombilla.', '—Son ciento siete —dijo—. Los voy a contar. No me hables mientras cuento.', 'Habló ella todo el rato.'],
    tramos: [
      [14, 'f', [['sachi', ['^aTu madre los subía corriendo, al salir de la escuela. La cartera le daba en la espalda. Desde la cocina se la oía llegar.']]]],
      [33, 'r', [['sachi', ['^nDiscutíamos. Yo le decía: ciento siete. Los llevo barriendo toda la vida. Y ella: ciento ocho, mamá.', '^aUna niña de siete años. Con esa cara. Ciento ocho.']]]],
      [51, 'l', [['sachi', ['^pEl día que se casó los bajamos las dos. Ella delante, para que no la viera. Se nos oía contar.']]]],
      [68, 'f', [['sachi', ['^vEspera.', '^nDame el brazo.']], [null, ['~^sEn treinta y siete años no me había pedido el brazo. Pesaba poquísimo. Era como llevar un abrigo con alguien dentro.']]], 1],
      [90, 'r', [['sachi', ['^tAquella noche oí la puerta. Eran las dos y media. Pensé: ya cerrará, que siempre la deja abierta.', '^lMe di la vuelta en la cama. Es todo lo que hice. Darme la vuelta.']], [null, ['~^tNo dije nada. Le sujeté mejor el brazo. Yo también le había dado la vuelta a una cosa, aquella noche, a la misma hora.']]]],
    ],
    cima: [['sachi', ['^nCiento siete.']], [null, ['~^pSe quedó parada en el último escalón. Delante no había más que suelo.']], ['sachi', ['^pAquí era donde discutíamos.']]],
    salto: '~^sMe soltó el brazo. Se arregló el abrigo. Juntó los pies.',
    ocho: [['sachi', ['^sCiento ocho.', '^lHabía que saltar.']]],
    vista: [[null, ['~^nDesde arriba se ve el mar entero, sin nada que lo tape. Entonces entendí lo de las rodillas.']], ['sachi', ['^nHe dicho que estaba en la lápida. He dicho que estaba en el cielo. Al niño le dije que en el ferry.', '^tEstá ahí. Lo sé desde el primer día. Ahí es donde está.']]],
    nombre: ['^s¡Natsuko!', '~^tLo dijo hacia fuera, con la boca abierta, como se llama a alguien que está jugando en la calle. En doce años no le había oído ese nombre más que hacia dentro.', '^l¡Natsuko! ¡A cenar, que se enfría!'],
    fin: [[null, ['~^lEl mar siguió a lo suyo. Abajo, en el pueblo, se encendió una ventana. Luego otra.']], ['sachi', ['^lBueno.', '^aYa la he llamado. Si no viene, es que no tiene hambre.']]],
    bajada: ['Dejamos la fiambrera abierta en el último escalón. Arroz, una ciruela y once rodajas de nabo.', 'La bajada no la contó nadie.', 'Aquella noche había dos cuencos en la mesa. Desde que llegué había habido tres. Yo había dado por hecho que el tercero era una costumbre. Lo era.'],
  },
  // VIII. la nota que falta
  fa: {
    llegada: ['~^nGen no estaba. La marea había bajado y la cala olía a cuerda mojada. En el atril había una hoja escrita a lápiz, y en la esquina, una hache.', '~^pNo sé tocar. Sé seguir instrucciones.'],
    pulsa: 'Pulsa para tocar la nota siguiente',
    hueco: ['~^sLa tecla bajó y dentro sólo sonó madera. Era el fa.', '~^pMiré la hoja. Encima de esa nota alguien había dibujado una boca. Pequeña, redonda, como de pez.', '~^nVolví a empezar. Esta vez, al llegar, no me paré.'],
    silbo: ['Vino del mar. Una sola nota, un poco baja, con aire por los lados. Cabía exactamente en el hueco.', 'Gen había parado el motor. Esperó a que la canción diera la vuelta, y cuando llegó el sitio la puso otra vez.', 'Haruko se pasó treinta y un años hablando en esa barca. Me pareció que por fin le estaban contestando.'],
    gen: (S) => [['gen', (S.fr.gen?.h || 0) >= 4 ? ['^n...', '^pTe conté lo del profesor. Lo de las mañanas.', '^tNo te conté que le quité el fa. Es lo único que hice.'] : ['^n...', '^pEl fa se lo quité yo.', '^tHaruko quiso a otro un invierno. El que le enseñó esa canción. Yo no dije nada. Quité el fa. Es lo único que hice.']], ['gen', ['^pElla tampoco dijo nada. Al llegar ahí, silbaba. Treinta años. Nunca me dijo que lo sabía.', '^vYo aprendí cuando ya no estaba. Para que no me oyera hacerlo mal.']], [null, ['~^nDe la caja de los anzuelos, de debajo de los anzuelos, sacó un pañuelo, y del pañuelo un martillito de fieltro. Le pregunté si lo poníamos.']], ['gen', ['^lNo.', '^aAhí es donde se silba.']]],
  },
  // VIII. contar hasta sesenta
  sesenta: {
    4: 'Contaba hacia el mar.', 7: 'Mi abuela movía los labios.', 13: 'Isamu se había puesto firme, como si pasara un barco.', 18: 'Chiyo no se reía.', 23: 'No se fue nadie.', 30: 'Treinta es la mitad. No lo parece.', 37: 'Empezó a ir más despacio.',
    falla: 'En el cuarenta y uno se equivocaba siempre.',
    41: 'Lo dijeron todos.', 44: 'Tadashi, un poco tarde y con mucha seguridad.', 48: 'Gen también. Con la espalda no: con la voz.', 51: 'Nao lloraba con cara de estar haciendo cuentas.', 54: 'Nadie le dejó volver a empezar.', 58: '',
    riku: ['^lGracias.', '^aNo se lo había dicho. Creía que se había ido en el ferry y que ya se lo diría.'],
    boton: '~^tMi abuela subió a la tarima, escalón por escalón. Le abrochó el botón de arriba. El que lleva siempre suelto.',
    sachi: ['^n¿Has cenado?', '^lPues ya está. Luego cenas.'],
  },
  // Aki y la caja
  ferry: ['El ferry soltó el cabo. Aki no dijo adiós con la mano. Levantó la caja de filtros por encima de la cabeza, con los dos brazos, como el trofeo de un deporte al que sólo se jugaba en nuestra casa.', 'No la bajó. El barco se fue haciendo pequeño, la caja también, y los brazos seguían arriba.', 'Conté. Es lo que hago. Al llegar a once me di cuenta de que no estaba esperando nada, y seguí contando por gusto.'],
  // la última firma
  devolver: ['Me quedé en la parada con un abrigo doblado, una gorra y unas botas. Pesaban lo que pesa la ropa.', 'Al rato pasó Mochi. Olió las botas, se metió en una y se durmió.', 'Y entonces, poco a poco, el pueblo empezó a hacer ruido. Un grifo. Una puerta. Alguien que tosía, se daba la vuelta y seguía durmiendo.'],
  quedar: ['Desde la parada se ve la cabina. La luz parpadeaba cada vez que sonaba el timbre, como si por dentro también contara.', 'Mochi vino a sentarse entre los dos. Al décimo tono me miró.', 'Al undécimo no miró a nadie. Los gatos saben cuándo se ha acabado una cosa.'],
};
