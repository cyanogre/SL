// Voces de la gente: palabras sueltas, risas, suspiros y toses, grabadas con ElevenLabs. Una voz por persona.
// Todas van en sonidos/voces.mp3, una detrás de otra: [segundo, duración]. Quien no está aquí sólo tiene el sonidito al hablar.
// Lo de Leo suena desde sonidos/leo.mp3, con los mismos segundos (ver tools/voz_leo.py).
export const VOCES = {
  gus: {hola:[[0,0.663]],adios:[[0.783,0.553]],mmm:[[1.456,0.727]],ya:[[2.303,0.381]],risa:[[2.804,0.359]],suspiro:[[3.283,0.68]],eh:[[4.084,0.31]],no:[[4.513,0.358]],tos:[[4.991,0.311]]},
  leo: {hola:[[5.422,0.398]],adios:[[5.94,0.641]],mmm:[[6.7,0.794]],ya:[[7.614,0.434]],risa:[[8.168,0.71]],suspiro:[[8.998,0.697]],ejem:[[11.256,0.574]],bostezo:[[11.95,0.703]],jadeo:[[12.773,0.781]]},
  vera: {hola:[[27.726,0.871]],adios:[[28.717,0.822]],mmm:[[29.66,0.58]],ya:[[30.359,0.652]],risa:[[31.132,0.385]],suspiro:[[31.637,0.684]],eh:[[32.441,0.697]],no:[[33.258,0.586]],aire:[[33.964,0.672]]},
  clara: {hola:[[49.581,0.527]],adios:[[50.228,0.72]],mmm:[[51.068,0.757]],ya:[[51.945,0.702]],risa:[[52.767,0.839]],suspiro:[[53.726,0.672]],eh:[[54.518,0.524]],no:[[55.162,1.017]],aire:[[56.298,0.76]]},
  vivian: {hola:[[74.013,1.569]],adios:[[75.702,0.694]],mmm:[[76.516,0.605]],ya:[[77.242,0.403]],risa:[[77.764,0.265]],suspiro:[[78.149,0.527]],eh:[[78.796,0.783]],no:[[79.699,0.927]],aire:[[80.746,0.599]]},
  nell: {hola:[[81.465,1.067]],adios:[[82.652,1.024]],mmm:[[83.796,0.832]],ya:[[84.748,0.861]],risa:[[85.73,0.489]],suspiro:[[86.339,0.625]],eh:[[87.084,0.495]],no:[[87.699,0.766]],tos:[[88.586,0.708]]},
  bell: {hola:[[89.413,1.266]],adios:[[90.799,0.861]],mmm:[[91.779,0.787]],ya:[[92.686,0.565]],risa:[[93.371,1.034]],suspiro:[[94.525,0.73]],eh:[[95.375,0.358]],no:[[95.853,0.47]],tos:[[96.443,0.855]]},
  dorian: {hola:[[118.088,1.283]],adios:[[119.491,0.788]],mmm:[[120.399,0.717]],ya:[[121.236,0.754]],risa:[[122.11,0.359]],suspiro:[[122.589,0.628]],eh:[[123.337,1.033]],no:[[124.489,0.659]],ejem:[[125.268,0.51]]},
  odile: {hola:[[125.898,0.421]],adios:[[126.44,0.716]],mmm:[[127.276,0.759]],ya:[[128.155,0.421]],risa:[[128.696,0.491]],suspiro:[[129.307,0.611]],eh:[[130.037,0.393]],no:[[130.55,1.028]],aire:[[131.698,1.051]]},
  rox: {hola:[[150.609,0.898]],adios:[[151.627,1.125]],mmm:[[152.872,0.642]],ya:[[153.634,0.379]],risa:[[154.133,0.565]],suspiro:[[154.818,0.627]],eh:[[155.565,0.506]],no:[[156.192,0.896]],ejem:[[157.207,0.56]]},
  sunny: {hola:[[172.958,0.779]],adios:[[173.856,0.781]],mmm:[[174.758,0.564]],ya:[[175.442,0.86]],risa:[[176.421,0.552]],suspiro:[[177.093,0.531]],eh:[[177.744,0.533]],no:[[178.397,0.405]],aire:[[178.923,0.608]]},
  lasalle: {hola:[[193.038,1.698]],adios:[[194.855,1.141]],mmm:[[196.116,0.804]],ya:[[197.04,0.801]],risa:[[197.961,0.514]],suspiro:[[198.596,0.771]],eh:[[199.486,0.273]],no:[[199.88,0.687]],tos:[[200.687,0.515]]},
  iris: {hola:[[201.322,1.389]],adios:[[202.831,0.611]],mmm:[[203.562,0.674]],ya:[[204.356,0.461]],risa:[[204.936,0.439]],suspiro:[[205.495,0.527]],eh:[[206.142,0.651]],no:[[206.913,0.945]],aire:[[207.978,0.535]]},
  benny: {hola:[[208.633,0.699]],adios:[[209.452,1.228]],mmm:[[210.799,0.742]],ya:[[211.661,0.772]],risa:[[212.553,0.645]],suspiro:[[213.319,0.557]],eh:[[213.996,0.312]],no:[[214.428,0.628]],ejem:[[215.175,0.354]]},
  sereno: {hola:[[215.649,0.684]],adios:[[216.453,0.957]],mmm:[[217.53,0.555]],ya:[[218.205,0.391]],suspiro:[[218.716,1.055]],alto:[[219.891,1.337],[221.348,1.787],[223.255,1.262]]},
  gente: {tos_viejo:[[224.637,0.736]],tos_mujer:[[225.492,0.643],[226.256,0.96]],tos_hondo:[[227.336,1.454]],gato:[[233.974,0.808],[234.902,0.789]]}
};
// Frases enteras de la historia, tal como salen escritas: [texto, segundo, duración]. Para añadir una basta con grabarla y apuntarla aquí
export const FRASES = {
  leo: [
    ["Me llamo Leo Marsh. Tengo treinta y tres años y escribo manuales de electrodomésticos.", 13.674, 5.377],
    ["Llevo once días intentando acordarme de qué le pregunté.", 19.171, 3.505],
    ["Nunca he conseguido acordarme de qué fue lo que pregunté.", 22.796, 2.856],
    ["No lo sé. Lo que me cuenten.", 25.771, 1.835]
  ],
  vera: [
    ["Vera Quint. ¿De quién es la carta?", 34.756, 2.406],
    ["Lo siento. Creía que venía por eso.", 37.282, 2.356],
    ["Ha cortado usted un candado municipal, Marsh.", 39.758, 2.373],
    ["¿A quién le dijo que venía a la isla?", 42.251, 1.798],
    ["Que nadie toque nada. Marsh, ¿qué ha tocado?", 44.169, 2.81],
    ["Cierre la puerta. He detenido al señor Wells.", 47.099, 2.362]
  ],
  clara: [
    ["¿Ha tocado usted el timbre?", 57.178, 1.335],
    ["Buenas noches. Perdone el recibimiento.", 58.633, 2.598],
    ["¿La trescientos siete?", 61.351, 1.352],
    ["Ese teléfono está desconectado.", 62.823, 1.765],
    ["Espera. Si mi madre era Lena, tú y yo…", 64.708, 3.374],
    ["Ada. Que ya está la cena.", 68.202, 1.678],
    ["Entonces soy tu hermana.", 70.0, 1.493],
    ["Hazme sitio. Está mojado por ese lado.", 71.613, 2.28]
  ],
  bell: [
    ["Sujete bien el sobre, que en cuanto doblemos viene el aire de frente.", 97.418, 4.626],
    ["August Bell. Llevo este barco desde el cuarenta y seis.", 102.164, 4.097],
    ["Pues pregunte despacio. Aquello nos dolió a todos.", 106.381, 3.898],
    ["Lo pensé. Pero hoy toca el pan.", 110.399, 3.004],
    ["Anda, hijo. Respira por la nariz, que por la boca te vas a ahogar.", 113.523, 4.445]
  ],
  odile: [
    ["¿Te importa apartarte un poco? Es que me tapas la luz.", 132.869, 3.59],
    ["Y estás pisando a Harold.", 136.579, 1.609],
    ["Los entierro y luego les toco el órgano.", 138.308, 2.616],
    ["Ada Marsh. A los demás les digo el nombre cuando paso.", 141.044, 3.514],
    ["Ya puedes salir. ¡Uy, qué bien!", 144.678, 2.336],
    ["Todavía nadie. El señor Ames está muy malo.", 147.134, 3.355]
  ],
  rox: [
    ["La otra no está terminada.", 157.887, 2.043],
    ["Que si has cenado, cielo.", 160.05, 1.539],
    ["Eso no es cenar. Espera ahí.", 161.709, 1.769],
    ["¡Mira que pedirte permiso! Soy Rox. El bar es mío.", 163.598, 3.731],
    ["Y come, que se te enfría.", 167.449, 1.564],
    ["Eran de mi primer marido. Dame la mano. No, la derecha.", 169.133, 3.705]
  ],
  sunny: [
    ["¡Ésa es la del diez! ¡La otra, la otra!", 179.65, 2.519],
    ["Oye. Seas quien seas: échate un poquito para atrás.", 182.289, 3.516],
    ["¿Leo… Marsh? ¿El de la batidora?", 185.925, 2.869],
    ["Te presento a la Señorita.", 188.914, 1.64],
    ["Clara, cariño. Buenas noches.", 190.674, 2.244]
  ]
};
// Lo que se repite a diario (saludos, gracias, síes y noes): suena siempre que esté escrito tal cual, suelto entre signos, aunque ya se haya oído.
// 'hola', 'ya'... es la toma de VOCES donde se dice; un par de números, otro trozo de la cinta.
export const DIARIO = {
  leo: { 'Hola': 'hola', 'Hasta luego': 'adios', 'Vale': 'ya', 'No lo sé': [25.771, 0.58] },
  vera: { 'Usted dirá': 'hola', 'Tenga cuidado': 'adios', 'Ya veo': 'ya', '¿Cómo dice': 'eh', 'Pues no': 'no', 'Lo siento': [37.282, 0.78] },
  clara: { 'Dígame': 'hola', 'Que descanse': 'adios', 'De acuerdo': 'ya', '¿Perdón': 'eh', 'Ay, no': 'no', 'Buenas noches': [58.633, 0.96], 'Espera': [64.708, 0.52] },
  vivian: { 'Vaya, usted': 'hola', 'Hasta otra': 'adios', 'Ya': 'ya', '¿De veras': 'eh', 'Por favor': 'no' },
  nell: { 'Hola, hijo': [232.18, 0.731], 'Buenos días': [229.03, 0.882], 'Buenas tardes': [230.032, 0.945], 'Buenas noches': [231.097, 0.963], 'Gracias': [233.031, 0.823], 'Bueno, bueno': 'ya', 'Ay': 'eh', 'Anda ya': 'no' },
  bell: { 'Buenas, muchacho': 'hola', 'Buena mar': 'adios', 'Ajá': 'ya', '¿Eh': 'eh', 'Quia': 'no', 'Lo pensé': [110.399, 0.86] },
  gus: { 'Buenas': 'hola', 'Bueno': 'adios', 'Ya': 'ya', '¿Eh': 'eh', 'Bah': 'no' },
  dorian: { 'Hombre, Marsh': 'hola', 'Nos vemos': 'adios', 'Entiendo': 'ya', '¿No me diga': 'eh', 'Qué va': 'no' },
  odile: { 'Hola': 'hola', 'Hasta pronto': 'adios', 'Claro': 'ya', '¿Sí': 'eh', 'No, no': 'no' },
  rox: { 'Hola, cielo': 'hola', 'Hasta luego, cielo': 'adios', 'Ya': 'ya', 'Anda': 'eh', 'Quita, quita': 'no' },
  sunny: { 'Hola, hola': 'hola', 'Hasta luego': 'adios', 'Vale, vale': 'ya', 'Hala': 'eh', 'Jo': 'no', 'Buenas noches': [192.05, 0.868] },
  lasalle: { 'Ah… buenas': 'hola', 'Vaya con cuidado': 'adios', 'Sí, sí': 'ya', '¿Cómo': 'eh', 'No, hombre': 'no' },
  iris: { 'Ah. Usted': 'hola', 'Cuídese': 'adios', 'Bien': 'ya', '¿Ah, sí': 'eh', 'En absoluto': 'no' },
  benny: { 'Buenas': 'hola', 'Yo no he dicho nada': 'adios', 'Ya, ya': 'ya', '¿Qué': 'eh', 'Que no': 'no' },
  sereno: { 'Caballero': 'hola', 'Buenas noches': 'adios', 'Ya': 'ya' },
};
const BUSCA = Object.entries(DIARIO).reduce((o, [id, D]) => { o[id] = Object.entries(D).map(([x, c]) => { const [s, d] = Array.isArray(c) ? c : VOCES[id][c][0]; return { x, s, d, k: id + x, r: new RegExp(`(?<=^|[.!?…:;,«"“(—¡]\\s*¡?)${x}(?=[.!?…,;:»"”]|$)`, 'i') }; }); return o; }, {});
const dichas = new Set(), hace = {}, RATO = 25e3; // una frase de la historia se oye una vez por partida abierta: repetida suena a disco. Lo de diario, cada rato
export function frasesDe(id, t, ya = performance.now()) {
  const F = (FRASES[id] || []).flatMap(([x, s, d]) => { const i = t.indexOf(x); return i < 0 || dichas.has(x) ? [] : [{ x, s, d, i, n: x.length }]; }); let u = 0;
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
