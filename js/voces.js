// Voces de la gente: palabras sueltas, risas, suspiros y toses, grabadas con ElevenLabs. Una voz por persona.
// Todas van en sonidos/voces.mp3, una detrás de otra: [segundo, duración]. Quien no está aquí sólo tiene el sonidito al hablar.
// Van tal como se grabaron, sólo recortadas y niveladas: cambiarles el tono las deforma. Es el sonidito (voz, en data.js) el que se ajusta a ellas.
// el «¿Leo?» de la primera noche: la voz de Ada pasada por la pared, con un eco que llega antes que ella (1,2 s)
export const PARED = { s: 437.333, d: 4.98 };
export const VOCES = {
  toby: {hola:[[431.135,0.59]],adios:[[431.845,0.82]],mmm:[[432.785,0.93]],ya:[[433.835,0.49]],eh:[[434.445,0.41]],no:[[434.975,0.55]],risa:[[435.645,0.7]],suspiro:[[436.465,0.52]]},
  maud: {hola:[[381.315,0.45]],adios:[[381.885,0.68]],mmm:[[382.685,1.05]],ya:[[383.855,0.47]],eh:[[384.445,0.39]],no:[[384.955,0.47]],risa:[[385.545,0.93]],suspiro:[[386.595,0.51]]},
  eddie: {hola:[[307.094,1.0]],adios:[[341.024,1.07]],mmm:[[342.214,0.78]],ya:[[343.114,0.48]],eh:[[343.714,0.39]],no:[[344.224,1.33]],risa:[[345.674,0.78]],suspiro:[[346.574,0.71]]},
  gus: {hola:[[0,0.663]],adios:[[0.783,0.553]],mmm:[[1.456,0.727]],ya:[[2.303,0.381]],risa:[[2.804,0.359]],suspiro:[[3.283,0.68]],eh:[[4.084,0.31]],no:[[4.513,0.358]],tos:[[4.991,0.311]]},
  leo: {hola:[[5.422,0.39]],adios:[[5.932,0.649]],mmm:[[6.701,0.793]],ya:[[7.614,0.464]],risa:[[8.198,0.724]],suspiro:[[9.042,0.693]],ejem:[[11.332,0.559]],jadeo:[[12.877,0.77]]},
  vera: {hola:[[27.805,0.896]],adios:[[28.821,0.847]],mmm:[[29.788,0.591]],ya:[[30.498,0.648]],risa:[[31.267,0.38]],suspiro:[[31.767,0.665]],eh:[[32.552,0.691]],no:[[33.363,0.584]],aire:[[34.067,0.669]]},
  clara: {hola:[[49.821,0.527]],adios:[[50.467,0.72]],mmm:[[51.307,0.873]],ya:[[52.301,0.725]],risa:[[53.146,0.861]],suspiro:[[54.127,0.657]],eh:[[54.904,0.531]],no:[[55.555,0.997]],aire:[[56.672,0.75]]},
  vivian: {hola:[[74.411,1.566]],adios:[[76.098,0.69]],mmm:[[76.908,0.605]],ya:[[77.633,0.438]],risa:[[78.191,0.297]],suspiro:[[78.608,0.522]],eh:[[79.249,0.786]],no:[[80.156,0.928]],aire:[[81.203,0.597]]},
  nell: {hola:[[81.92,1.06]],adios:[[83.1,1.042]],mmm:[[84.262,0.935]],ya:[[85.317,0.872]],risa:[[86.309,0.503]],suspiro:[[86.932,0.646]],eh:[[87.698,0.487]],no:[[88.305,0.76]],tos:[[89.185,0.701]]},
  bell: {hola:[[90.006,1.265]],adios:[[91.391,0.873]],mmm:[[92.384,0.823]],ya:[[93.327,0.603]],risa:[[94.05,1.035]],suspiro:[[95.205,0.75]],eh:[[96.075,0.355]],no:[[96.55,0.471]],tos:[[97.141,0.846]]},
  dorian: {hola:[[118.885,1.305]],adios:[[120.309,0.792]],mmm:[[121.221,0.767]],ya:[[122.108,0.758]],risa:[[122.986,0.342]],suspiro:[[123.448,0.64]],eh:[[124.208,1.036]],no:[[125.364,0.686]],ejem:[[126.17,0.548]]},
  odile: {hola:[[126.839,0.433]],adios:[[127.391,0.739]],mmm:[[128.25,0.744]],ya:[[129.114,0.406]],risa:[[129.64,0.478]],suspiro:[[130.238,0.649]],eh:[[131.007,0.414]],no:[[131.541,1.028]],aire:[[132.689,1.064]]},
  rox: {hola:[[151.692,0.896]],adios:[[152.708,1.165]],mmm:[[153.993,0.648]],ya:[[154.76,0.386]],risa:[[155.267,0.556]],suspiro:[[155.943,0.655]],eh:[[156.718,0.52]],no:[[157.357,0.9]],ejem:[[158.377,0.559]]},
  sunny: {hola:[[174.118,0.777]],adios:[[175.015,0.78]],mmm:[[175.915,0.599]],ya:[[176.634,0.855]],risa:[[177.609,0.556]],suspiro:[[178.285,0.527]],eh:[[178.931,0.532]],no:[[179.583,0.413]],aire:[[180.116,0.602]]},
  lasalle: {hola:[[194.265,1.701]],adios:[[196.086,1.156]],mmm:[[197.362,0.834]],ya:[[198.316,0.836]],risa:[[199.271,0.521]],suspiro:[[199.912,0.783]],eh:[[200.816,0.282]],no:[[201.218,0.691]],tos:[[202.029,0.494]]},
  iris: {hola:[[202.643,1.39]],adios:[[204.153,0.609]],mmm:[[204.882,0.709]],ya:[[205.711,0.467]],risa:[[206.297,0.432]],suspiro:[[206.849,0.528]],eh:[[207.497,0.643]],no:[[208.26,0.943]],aire:[[209.323,0.535]]},
  benny: {hola:[[209.978,0.71]],adios:[[210.808,1.23]],mmm:[[212.157,0.783]],ya:[[213.061,0.781]],risa:[[213.961,0.691]],suspiro:[[214.773,0.581]],eh:[[215.473,0.301]],no:[[215.894,0.614]],ejem:[[216.628,0.358]]},
  sereno: {hola:[[217.106,0.698]],adios:[[217.924,0.967]],mmm:[[219.011,0.54]],ya:[[219.671,0.4]],suspiro:[[220.191,1.14]],alto:[[221.451,1.355],[222.926,1.8],[224.846,1.278]]},
  gente: {tos_viejo:[[226.244,0.736]],tos_mujer:[[227.1,0.643],[227.863,0.96]],tos_hondo:[[228.943,1.454]],gato:[[235.581,0.808],[236.509,0.789]]}
};
// Frases enteras de la historia, tal como salen escritas: [texto, segundo, duración]. Para añadir una basta con grabarla y apuntarla aquí
export const FRASES = {
  toby: [
    ["¡Atención, atención! ¡Aquí Radio Embudo! ¡Ha aparecido un señor!", 387.465, 4.9],
    ["¡El señor dice hola!", 392.485, 1.49],
    ["Señor, ¿es usted peligroso?", 394.095, 2.24],
    ["¡Cree que no!", 396.455, 0.98],
    ["Pues hable más fuerte.", 397.555, 1.25],
    ["Soy Toby.", 398.925, 0.99],
    ["Yo soy el importante.", 400.035, 1.67],
    ["¡Y ahora, el tiempo! Hace frío. ¡Y ahora, música!", 401.825, 4.91],
    ["¡Noticia! ¡Ha vuelto el señor!", 406.855, 2.23],
    ["¡Silencio, que estoy en directo!", 409.205, 2.02],
    ["¿Me ha oído? ¡He dicho su nombre!", 411.345, 2.38],
    ["Hoy tengo siete. Ha venido otro gato.", 413.845, 2.79],
    ["¡Cambio! Ahora le toca decir «corto».", 416.755, 2.64],
    ["¡Es la del premio!", 419.515, 1.27],
    ["¿Le digo un secreto?", 420.905, 1.26],
    ["Si vas hablando, parece que sois dos.", 422.285, 2.39],
    ["El mar está. ¡Cambio!", 424.795, 1.79],
    ["¡Cambio y corto!", 426.705, 1.08],
    ["¡Que no! ¡Que con eso no!", 427.905, 1.91],
  ],
  maud: [
    ["El siguiente.", 347.655, 0.9],
    ["¿Nombre?", 348.675, 0.63],
    ["¿Motivo?", 349.425, 0.71],
    ["Cinco centavos.", 350.255, 1.25],
    ["Las preguntas son a cinco centavos.", 351.625, 2.48],
    ["Maud Ames. Directora.", 354.225, 2.02],
    ["Hoy hay cola. Soy yo.", 356.365, 1.67],
    ["Eso es una pregunta. Cinco centavos.", 358.155, 2.74],
    ["Firme aquí. No, aquí.", 361.015, 1.98],
    ["Su caso sigue arriba del todo.", 363.115, 1.91],
    ["Una cosa que no pasó no se cobra.", 365.145, 2.25],
    ["¿Desde cuándo está perdida?", 367.515, 1.54],
    ["Yo no había nacido.", 369.175, 1.13],
    ["En casa hay que hablar bajito.", 370.425, 1.9],
    ["Esa pregunta es buena.", 372.445, 1.38],
    ["Es una norma de mi madre. No es miedo.", 373.945, 2.49],
    ["Entonces es legal.", 376.555, 1.3],
    ["Es mentira, pero queda muy bien.", 377.975, 2.11],
  ],
  eddie: [
    ["¡Buenos días! Bienvenido al Hotel Lasalle.", 298.074, 2.72],
    ["¡Jefe! ¿Libre? Yo siempre.", 302.024, 2.48],
    ["No he sido yo. Ah, hola.", 304.624, 2.35],
    ["¿Le falta algo de los bolsillos? Por preguntar.", 308.214, 2.82],
    ["Hoy he hecho tres carreras. Dos eran yo, que se me había olvidado el almuerzo.", 311.154, 4.69],
    ["Si le preguntan, yo estaba con usted.", 315.964, 2.14],
    ["Camine, camine. Luego dicen que no hago descuentos.", 318.224, 3.37],
    ["¡Porque eran once! ¡Yo dije once!", 321.714, 2.42],
    ["Sí que suena a mí.", 324.254, 1.15],
    ["Perdone, es que está muy bien.", 325.524, 1.84],
    ["Entonces somos amigos. Eddie Pym.", 327.484, 2.5],
    ["En esta isla hay una carretera.", 330.104, 1.84],
    ["Pues ha venido usted a buen sitio, jefe.", 332.064, 2.08],
    ["Me vale.", 334.264, 0.64],
    ["No me mire así.", 335.024, 1.07],
    ["La gente le cuenta las cosas a quien se va a ir.", 336.214, 2.73],
    ["¿Usted cree que me darán una gorra?", 339.064, 1.84],
  ],
  ada: [
    ["¿Leo? Soy yo, hijo. ¿Me oyes bien?", 237.627, 3.1],
    ["Me has colgado.", 240.847, 1.0],
    ["Nos dan tres minutos, Leo. Ya hemos gastado uno.", 241.967, 3.11],
    ["¿Te sigues comiendo la guinda antes de llegar a casa?", 245.197, 2.45],
    ["Ay, qué voz tienes. Anda, di algo más.", 247.767, 3.07],
    ["No cuelgues, ¿eh? ¿Has cenado?", 250.957, 2.17],
    ["¿Y cómo estaba de sal?", 253.247, 1.38],
    ["Pues ahora ya no le digas nada, que se va a llevar un disgusto.", 254.747, 2.99],
    ["¿Te acuerdas de la cama que te puse aquel verano?", 257.857, 2.29],
    ["Pues la dejé abierta hasta septiembre, Leo. Para entrar en el cuarto tenía que pasar de lado.", 260.267, 4.84],
    ["Aquí estoy, hijo. Te iba a decir que no me dieron vacaciones. Tuve quince días en septiembre.", 265.227, 5.46],
    ["Si sigue la niña detrás del mostrador, llévale algo de cenar.", 270.807, 3.2],
    ["Ya lo sé, hombre.", 274.127, 1.16],
    ["Y tú abróchate el cuello, anda.", 275.407, 1.71],
    ["¿Te ha llegado bien la carta?", 277.237, 1.29],
    ["¿Qué querías cambiar?", 278.647, 1.04],
    ["Ciento ocho. Ya puedes dejar de buscarme.", 279.807, 2.67],
    ["Ciento nueve. Come caliente por lo menos una vez al día.", 282.597, 3.46],
    ["Ciento diez… Ah, sí. Abre las ventanas por la mañana, aunque haga frío.", 286.177, 4.32],
    ["Ciento once. Si algún día te apetece volver a escribirme…", 290.617, 3.78],
    ["Aunque estés enfadado conmigo, Leo. Me escribes igual.", 294.517, 3.2],
  ],
  leo: [
    ["Me llamo Leo Marsh. Tengo treinta y tres años y escribo manuales de electrodomésticos.", 13.768, 5.366],
    ["Llevo once días intentando acordarme de qué le pregunté.", 19.254, 3.501],
    ["Nunca he conseguido acordarme de qué fue lo que pregunté.", 22.875, 2.85],
    ["No lo sé. Lo que me cuenten.", 25.845, 1.84]
  ],
  vera: [
    ["Vera Quint. ¿De quién es la carta?", 34.856, 2.408],
    ["Lo siento. Creía que venía por eso.", 37.384, 2.376],
    ["Ha cortado usted un candado municipal, Marsh.", 39.88, 2.376],
    ["¿A quién le dijo que venía a la isla?", 42.375, 1.781],
    ["Que nadie toque nada. Marsh, ¿qué ha tocado?", 44.276, 2.81],
    ["Cierre la puerta. He detenido al señor Wells.", 47.207, 2.494]
  ],
  clara: [
    ["¿Ha tocado usted el timbre?", 57.542, 1.338],
    ["Buenas noches. Perdone el recibimiento.", 59, 2.608],
    ["¿La trescientos siete?", 61.728, 1.355],
    ["Ese teléfono está desconectado.", 63.203, 1.775],
    ["Espera. Si mi madre era Lena, tú y yo…", 65.098, 3.382],
    ["Ada. Que ya está la cena.", 68.6, 1.673],
    ["Entonces soy tu hermana.", 70.392, 1.496],
    ["Hazme sitio. Está mojado por ese lado.", 72.008, 2.283]
  ],
  bell: [
    ["Sujete bien el sobre, que en cuanto doblemos viene el aire de frente.", 98.107, 4.625],
    ["August Bell. Llevo este barco desde el cuarenta y seis.", 102.852, 4.109],
    ["Pues pregunte despacio. Aquello nos dolió a todos.", 107.081, 3.915],
    ["Lo pensé. Pero hoy toca el pan.", 111.116, 3.069],
    ["Anda, hijo. Respira por la nariz, que por la boca te vas a ahogar.", 114.305, 4.459]
  ],
  odile: [
    ["¿Te importa apartarte un poco? Es que me tapas la luz.", 133.873, 3.632],
    ["Y estás pisando a Harold.", 137.625, 1.609],
    ["Los entierro y luego les toco el órgano.", 139.354, 2.622],
    ["Ada Marsh. A los demás les digo el nombre cuando paso.", 142.096, 3.534],
    ["Ya puedes salir. ¡Uy, qué bien!", 145.749, 2.335],
    ["Todavía nadie. El señor Ames está muy malo.", 148.204, 3.368]
  ],
  rox: [
    ["La otra no está terminada.", 159.056, 2.061],
    ["Que si has cenado, cielo.", 161.237, 1.525],
    ["Eso no es cenar. Espera ahí.", 162.881, 1.757],
    ["¡Mira que pedirte permiso! Soy Rox. El bar es mío.", 164.759, 3.738],
    ["Y come, que se te enfría.", 168.616, 1.547],
    ["Eran de mi primer marido. Dame la mano. No, la derecha.", 170.283, 3.715]
  ],
  sunny: [
    ["¡Ésa es la del diez! ¡La otra, la otra!", 180.838, 2.532],
    ["Oye. Seas quien seas: échate un poquito para atrás.", 183.49, 3.525],
    ["¿Leo… Marsh? ¿El de la batidora?", 187.135, 2.874],
    ["Te presento a la Señorita.", 190.129, 1.648],
    ["Clara, cariño. Buenas noches.", 191.897, 2.248]
  ]
};
// Lo que se repite a diario (saludos, gracias, síes y noes): suena siempre que esté escrito tal cual, suelto entre signos, aunque ya se haya oído.
// 'hola', 'ya'... es la toma de VOCES donde se dice; un par de números, otro trozo de la cinta.
export const DIARIO = {
  leo: { 'Hola': 'hola', 'Hasta luego': 'adios', 'Vale': 'ya', 'No lo sé': [25.845, 0.58] },
  vera: { 'Usted dirá': 'hola', 'Tenga cuidado': 'adios', 'Ya veo': 'ya', '¿Cómo dice': 'eh', 'Pues no': 'no', 'Lo siento': [37.384, 0.78] },
  clara: { 'Dígame': 'hola', 'Que descanse': 'adios', 'De acuerdo': 'ya', '¿Perdón': 'eh', 'Ay, no': 'no', 'Buenas noches': [59, 0.96], 'Espera': [65.098, 0.52] },
  vivian: { 'Vaya, usted': 'hola', 'Hasta otra': 'adios', 'Ya': 'ya', '¿De veras': 'eh', 'Por favor': 'no' },
  nell: { 'Hola, hijo': [233.788, 0.731], 'Buenos días': [230.637, 0.882], 'Buenas tardes': [231.639, 0.945], 'Buenas noches': [232.704, 0.963], 'Gracias': [234.639, 0.823], 'Bueno, bueno': 'ya', 'Ay': 'eh', 'Anda ya': 'no' },
  bell: { 'Buenas, muchacho': 'hola', 'Buena mar': 'adios', 'Ajá': 'ya', '¿Eh': 'eh', 'Quia': 'no', 'Lo pensé': [111.116, 0.86] },
  gus: { 'Buenas': 'hola', 'Bueno': 'adios', 'Ya': 'ya', '¿Eh': 'eh', 'Bah': 'no' },
  dorian: { 'Hombre, Marsh': 'hola', 'Nos vemos': 'adios', 'Entiendo': 'ya', '¿No me diga': 'eh', 'Qué va': 'no' },
  odile: { 'Hola': 'hola', 'Hasta pronto': 'adios', 'Claro': 'ya', '¿Sí': 'eh', 'No, no': 'no' },
  rox: { 'Hola, cielo': 'hola', 'Hasta luego, cielo': 'adios', 'Ya': 'ya', 'Anda': 'eh', 'Quita, quita': 'no' },
  sunny: { 'Hola, hola': 'hola', 'Hasta luego': 'adios', 'Vale, vale': 'ya', 'Hala': 'eh', 'Jo': 'no', 'Buenas noches': [193.273, 0.868] },
  lasalle: { 'Ah… buenas': 'hola', 'Vaya con cuidado': 'adios', 'Sí, sí': 'ya', '¿Cómo': 'eh', 'No, hombre': 'no' },
  iris: { 'Ah. Usted': 'hola', 'Cuídese': 'adios', 'Bien': 'ya', '¿Ah, sí': 'eh', 'En absoluto': 'no' },
  benny: { 'Buenas': 'hola', 'Yo no he dicho nada': 'adios', 'Ya, ya': 'ya', '¿Qué': 'eh', 'Que no': 'no' },
  eddie: { 'Hasta luego, jefe': 'adios', 'Ya': 'ya', '¿Eh': 'eh', 'No, no': 'no', 'Buenas noches': [300.914, 0.99] },
  maud: { 'Hola': 'hola', 'Adiós': 'adios', 'Ya': 'ya', '¿Eh': 'eh', 'No': 'no', 'Buenas noches': [380.205, 0.99] },
  toby: { 'Hola': 'hola', 'Adiós': 'adios', 'Ya': 'ya', '¿Eh': 'eh', 'No': 'no', 'Buenas noches': [429.935, 1.08] },
  sereno: { 'Caballero': 'hola', 'Buenas noches': 'adios', 'Ya': 'ya' },
};
// Maud tiene once años y estas tomas las grabó una voz de mujer: no se usan hasta tener las de una niña
for (const o of [VOCES, FRASES, DIARIO]) delete o.maud;
const BUSCA = Object.entries(DIARIO).reduce((o, [id, D]) => { o[id] = Object.entries(D).map(([x, c]) => { const [s, d] = Array.isArray(c) ? c : VOCES[id][c][0]; return { x, s, d, k: id + x, r: new RegExp(`(?<=^|[.!?…:;,«"“(—¡]\\s*¡?)${x}(?=[.!?…,;:»"”]|$)`, 'i') }; }); return o; }, {});
const dichas = new Set(), hace = {}, RATO = 25e3; // una frase de la historia se oye una vez por partida abierta: repetida suena a disco. Lo de diario, cada rato
export function frasesDe(id, t, ya = performance.now()) {
  const F = (FRASES[id] || []).flatMap(([x, s, d]) => { const i = t.indexOf(x); return i < 0 || dichas.has(x) ? [] : [{ x, s, d, i, n: x.length }]; }).filter((f, _, L) => !L.some((o) => o !== f && o.n > f.n && f.i >= o.i && f.i + f.n <= o.i + o.n)); let u = 0;
  for (const b of BUSCA[id] || []) { if (u || ya - (hace[b.k] ?? -1e9) < RATO) continue; const m = b.r.exec(t); if (!m || F.some((f) => m.index < f.i + f.n && m.index + b.x.length > f.i)) continue; F.push({ x: m[0], s: b.s, d: b.d, i: m.index, n: m[0].length, k: b.k }); u = 1; }
  return F.sort((a, b) => a.i - b.i);
}
export const dicha = (f) => (f.k ? (hace[f.k] = performance.now()) : dichas.add(f.x));
const LETRA = [['mmm', /^(m{2,}|hum|ejem)/i], ['risa', /^[¡(]?(ja|je|ji)[ ,]?(ja|je|ji)/i], ['tos', /^[(¡]?cof/i]];
// si no, según la cara que pone, un ruido sin palabras y sólo de vez en cuando: [qué se oye, cada cuánto]
const CARA = { r: ['risa', 0.35], a: ['risa', 0.5], t: ['suspiro', 0.4], v: ['aire', 0.3], p: ['mmm', 0.3], l: ['suspiro', 0.3] };
const mem = {}; // de cada uno: última cara, líneas desde que hizo algún ruido y cuál fue
export function reaccion(id, texto, cara, azar = Math.random) {
  const V = VOCES[id]; if (!V) return null; const m = (mem[id] ||= { c: '', n: 9, u: '' }), cambia = cara !== m.c; m.c = cara; m.n++;
  const t = texto.replace(/^[«"—\s]+/, ''); let q = LETRA.find(([k, r]) => V[k] && r.test(t))?.[0]; if (q && m.n < 2 && q === m.u) q = null;
  if (!q && cambia && m.n > 2) { const [k, p] = CARA[cara] || ['', 0], s = k === 'aire' ? (V.aire ? 'aire' : 'ejem') : k; if (s && V[s] && !(s === m.u && m.n < 5) && azar() < p) q = s; }
  if (q) { m.n = 0; m.u = q; } return q || null;
}
export const dijo = (id, q) => Object.assign((mem[id] ||= { c: '', n: 9, u: '' }), { n: 0, u: q }); // para que no salude y se ría a la vez
