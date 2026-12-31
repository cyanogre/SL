// Voces de la gente: palabras sueltas, risas, suspiros y toses, grabadas con ElevenLabs. Una voz por persona.
// Todas van en sonidos/voces.mp3, una detrás de otra: [segundo, duración]. Quien no está aquí sólo tiene el sonidito al hablar.
export const VOCES = {
  gus: {hola:[[0,0.663]],adios:[[0.783,0.553]],mmm:[[1.456,0.727]],ya:[[2.303,0.381]],risa:[[2.804,0.359]],suspiro:[[3.283,0.68]],eh:[[4.084,0.31]],no:[[4.513,0.358]],tos:[[4.991,0.311]]},
  leo: {hola:[[5.422,0.39]],adios:[[5.932,0.649]],mmm:[[6.701,0.793]],ya:[[7.614,0.464]],risa:[[8.198,0.724]],suspiro:[[9.042,0.693]],eh:[[9.855,0.31]],no:[[10.286,0.927]],ejem:[[11.332,0.559]],bostezo:[[12.011,0.746]],jadeo:[[12.877,0.77]]},
  vera: {hola:[[13.768,0.896]],adios:[[14.783,0.847]],mmm:[[15.75,0.591]],ya:[[16.461,0.648]],risa:[[17.229,0.38]],suspiro:[[17.729,0.665]],eh:[[18.515,0.691]],no:[[19.325,0.584]],aire:[[20.029,0.669]]},
  clara: {hola:[[20.818,0.527]],adios:[[21.465,0.72]],mmm:[[22.305,0.873]],ya:[[23.298,0.725]],risa:[[24.143,0.861]],suspiro:[[25.124,0.657]],eh:[[25.901,0.531]],no:[[26.552,0.997]],aire:[[27.669,0.75]]},
  vivian: {hola:[[28.539,1.566]],adios:[[30.226,0.69]],mmm:[[31.036,0.605]],ya:[[31.761,0.438]],risa:[[32.319,0.297]],suspiro:[[32.736,0.522]],eh:[[33.378,0.786]],no:[[34.284,0.928]],aire:[[35.332,0.597]]},
  nell: {hola:[[36.048,1.06]],adios:[[37.228,1.042]],mmm:[[38.39,0.935]],ya:[[39.445,0.872]],risa:[[40.437,0.503]],suspiro:[[41.061,0.646]],eh:[[41.826,0.487]],no:[[42.433,0.76]],tos:[[43.313,0.701]]},
  bell: {hola:[[44.134,1.265]],adios:[[45.519,0.873]],mmm:[[46.512,0.823]],ya:[[47.455,0.603]],risa:[[48.178,1.035]],suspiro:[[49.333,0.75]],eh:[[50.203,0.355]],no:[[50.678,0.471]],tos:[[51.269,0.846]]},
  dorian: {hola:[[52.236,1.305]],adios:[[53.66,0.792]],mmm:[[54.572,0.767]],ya:[[55.459,0.758]],risa:[[56.337,0.342]],suspiro:[[56.799,0.64]],eh:[[57.559,1.036]],no:[[58.715,0.686]],ejem:[[59.521,0.548]]},
  odile: {hola:[[60.19,0.433]],adios:[[60.742,0.739]],mmm:[[61.601,0.744]],ya:[[62.465,0.406]],risa:[[62.991,0.478]],suspiro:[[63.589,0.649]],eh:[[64.358,0.414]],no:[[64.892,1.028]],aire:[[66.04,1.064]]},
  rox: {hola:[[67.224,0.896]],adios:[[68.24,1.165]],mmm:[[69.525,0.648]],ya:[[70.292,0.386]],risa:[[70.799,0.556]],suspiro:[[71.475,0.655]],eh:[[72.249,0.52]],no:[[72.889,0.9]],ejem:[[73.909,0.559]]},
  sunny: {hola:[[74.588,0.777]],adios:[[75.485,0.78]],mmm:[[76.384,0.599]],ya:[[77.104,0.855]],risa:[[78.079,0.556]],suspiro:[[78.754,0.527]],eh:[[79.401,0.532]],no:[[80.053,0.413]],aire:[[80.586,0.602]]},
  lasalle: {hola:[[81.308,1.701]],adios:[[83.129,1.156]],mmm:[[84.405,0.834]],ya:[[85.359,0.836]],risa:[[86.314,0.521]],suspiro:[[86.955,0.783]],eh:[[87.858,0.282]],no:[[88.261,0.691]],tos:[[89.072,0.494]]},
  iris: {hola:[[89.685,1.39]],adios:[[91.196,0.609]],mmm:[[91.925,0.709]],ya:[[92.753,0.467]],risa:[[93.34,0.432]],suspiro:[[93.892,0.528]],eh:[[94.54,0.643]],no:[[95.302,0.943]],aire:[[96.366,0.535]]},
  benny: {hola:[[97.021,0.71]],adios:[[97.85,1.23]],mmm:[[99.2,0.783]],ya:[[100.103,0.781]],risa:[[101.004,0.691]],suspiro:[[101.816,0.581]],eh:[[102.516,0.301]],no:[[102.937,0.614]],ejem:[[103.671,0.358]]},
  sereno: {hola:[[104.149,0.698]],adios:[[104.967,0.967]],mmm:[[106.054,0.54]],ya:[[106.714,0.4]],suspiro:[[107.234,1.14]],alto:[[108.494,1.355],[109.969,1.8],[111.889,1.278]]},
  gente: {tos_viejo:[[113.287,0.736]],tos_mujer:[[114.143,0.643],[114.906,0.96]],tos_hondo:[[115.986,1.454]]}
};
// lo que dice el texto manda: si la frase empieza por una palabra grabada, se oye esa
const LETRA = [['mmm', /^(m{2,}|hum|ejem)/i], ['risa', /^[¡(]?(ja|je|ji)[ ,]?(ja|je|ji)/i], ['tos', /^[(¡]?cof/i], ['eh', /^¿(eh|cómo|qué|perdón|sí|ah,? sí|de veras|de verdad)[ ,?]/i], ['ya', /^(ya|ajá|vale|claro|de acuerdo|entiendo|bien|bueno)[.,…]/i], ['no', /^¡?(bah|quia|jo|qué va|venga ya|anda ya|quita)\b/i]];
// si no, según la cara que pone: [qué se oye, cada cuánto]
const CARA = { r: ['risa', 0.4], a: ['risa', 0.9], t: ['suspiro', 0.65], s: ['eh', 0.45], e: ['no', 0.3], v: ['aire', 0.45], p: ['mmm', 0.5], l: ['suspiro', 0.5], n: ['', 0] };
const mem = {}; // de cada uno: última cara, líneas desde que hizo algún ruido y cuál fue
export function reaccion(id, texto, cara, azar = Math.random) {
  const V = VOCES[id]; if (!V) return null; const m = (mem[id] ||= { c: '', n: 9, u: '' }), cambia = cara !== m.c; m.c = cara; m.n++;
  const t = texto.replace(/^[«"—\s]+/, ''); let q = LETRA.find(([k, r]) => V[k] && r.test(t))?.[0]; if (q && m.n < 2 && q === m.u) q = null;
  if (!q && cambia && m.n > 2) { const [k, p] = CARA[cara] || CARA.n, s = k === 'aire' ? (V.aire ? 'aire' : 'ejem') : k; if (s && V[s] && !(s === m.u && m.n < 5) && azar() < p) q = s; }
  if (q) { m.n = 0; m.u = q; } return q || null;
}
export const dijo = (id, q) => Object.assign((mem[id] ||= { c: '', n: 9, u: '' }), { n: 0, u: q }); // para que no salude y se ría a la vez
