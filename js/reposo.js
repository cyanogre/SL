// Qué hace con las manos quien está de pie sin hacer nada: cada uno lo suyo, nunca los brazos tendidos hacia delante.
// Da a Person.update la función `mano`: a qué punto del mundo va cada palma.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), suave = (u) => u * u * (3 - 2 * u), q_ = new THREE.Quaternion();
// posturas de cada uno, de la más suya a la que menos
const SUYAS = { mateo: ['copa', 'bolsillo'], aldo: ['espalda', 'copa'], hugo: ['bolsillos', 'cruza'], vera: ['cruza', 'bolsillos'], bell: ['espalda', 'bolsillo'], gus: ['bolsillos', 'bolsillos'], dorian: ['bolsillo', 'espalda'], iris: ['bolsillos', 'cruza'], rox: ['cadera', 'cruza'], nell: ['cadera', 'suelto'], benny: ['cruza', 'suelto'], odile: ['espalda', 'suelto'], sunny: ['cadera', 'bolsillo'], vivian: ['suelto', 'cadera'], clara: ['suelto', 'espalda'], lasalle: ['espalda', 'suelto'], eddie: ['bolsillo', 'cadera'], maud: ['espalda', 'cruza'], toby: ['suelto', 'espalda'], sereno: ['espalda', 'espalda'] };
// por mano: [hueso, x hacia fuera, y, z hacia delante]; la derecha y la izquierda no hacen lo mismo
const POS = {
  bolsillos: { R: ['pelvis', 0.2, -0.05, 0.075], L: ['pelvis', 0.2, -0.05, 0.075], codo: 1.1 }, bolsillo: { R: null, L: ['pelvis', 0.2, -0.05, 0.075], codo: 1.1 },
  espalda: { R: ['pelvis', 0.02, 0.02, -0.17], L: ['pelvis', -0.01, 0.055, -0.19], codo: 1.5 }, cadera: { R: null, L: ['pelvis', 0.12, 0.1, 0.02], codo: 2.4 },
  cruza: { R: ['spine3', -0.08, 0.03, 0.17], L: ['spine3', -0.03, -0.03, 0.2], codo: 1.1 }, copa: { R: ['spine3', 0.13, -0.17, 0.27], L: ['pelvis', 0.2, -0.05, 0.075], codo: 0.45 }, suelto: null };
let mats = null; export const conMateriales = (m) => (mats = m);
function vaso(p) { if (p.vaso || !mats) return p.vaso; const m = new Mesher(); m.jitter = 0; m.tube(0.033, 0.028, 0.095, '#cfd9d2', 0, -0.045, 0, { n: 12 }); m.tube(0.03, 0.028, 0.045, '#b9792f', 0, -0.035, 0, { n: 12 }); const g = (p.vaso = m.build(mats)); g.traverse((o) => (o.userData.sinCaras = 1)); g.position.set(0, -0.012, 0.045); p.handR.add(g); return g; }
export function reposo(p, id, t) { // t: reloj del juego. Devuelve lo que se mezcla en update(), o null si va con los brazos sueltos
  const L = SUYAS[id]; if (!L) return null; const f = id.length * 5.3 + id.charCodeAt(0), k = L[Math.floor((t + f) / 24) % 2], D = POS[k]; if (p.vaso) p.vaso.visible = k === 'copa'; if (!D) return null;
  const u = (t + f * 1.7) % 11, trago = k === 'copa' ? suave(Math.max(0, Math.min(1, u / 0.9, (3 - u) / 0.9))) : 0; if (k === 'copa') { const v = vaso(p); if (v) { v.visible = true; p.plomo(v, trago * 0.5); } }
  return { mano: (yo) => { const M = { codo: D.codo }, y = yo.root.getWorldQuaternion(q_).clone(), s = yo.s, r = Math.sin(t * 0.7 + f) * 0.006; for (const l of ['R', 'L']) { const d = D[l]; if (!d) continue; const m = l === 'L' ? 1 : -1; M[l] = yo.B[d[0]].getWorldPosition(V(0, 0, 0)).add(V(m * d[1] * s, (d[2] + r) * s, d[3] * s).applyQuaternion(y)); } if (trago > 0) M.R.lerp(yo.boca().add(V(-0.03, -0.045, 0.085).applyQuaternion(y)), trago); return M; } };
}
export function suelta(p) { if (p.vaso) p.vaso.visible = false; }
