// Dónde hay techo: una foto de las alturas de lo construido, tomada desde arriba una sola vez. Con ella la lluvia se para en los tejados, los porches y los toldos.
import * as THREE from '../vendor/three.module.min.js';

export const TECHO = { t: { value: null }, c: { value: new THREE.Vector3(-175, 195, 1 / 370) }, n: 0, a: null }; // c: x del borde izquierdo, z del borde de abajo, 1 / lado
const LADO = 370, ALTO = 72, LARGO = 84; // los interiores están a 80 de altura: quedan fuera
export function mideTechos(R, scene, calidad) {
  const n = (TECHO.n = calidad ? 2048 : 1024), rt = new THREE.WebGLRenderTarget(n, n, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }), cam = new THREE.OrthographicCamera(-LADO / 2, LADO / 2, LADO / 2, -LADO / 2, 0, LARGO), c = TECHO.c.value;
  cam.position.set(c.x + LADO / 2, ALTO, c.y - LADO / 2); cam.up.set(0, 0, -1); cam.lookAt(cam.position.x, 0, cam.position.z); cam.updateMatrixWorld();
  const tapa = [], m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, blending: THREE.NoBlending }); // sólo lo que no se mueve: el bloque grande de edificios
  for (const o of scene.children) { let t = 0; o.traverse((q) => { if (q.isMesh) t += (q.geometry.index?.count || q.geometry.attributes.position.count) / 3; }); if (t < 20000 && o.visible) { o.visible = false; tapa.push(o); } }
  const s0 = R.shadowMap.enabled, col = R.getClearColor(new THREE.Color()), al = R.getClearAlpha(); R.shadowMap.enabled = false; scene.overrideMaterial = m; R.setRenderTarget(rt); R.setClearColor('#ffffff', 1); R.clear(); R.render(scene, cam);
  const px = new Uint8Array(n * n * 4); R.readRenderTargetPixels(rt, 0, 0, n, n, px); const a = (TECHO.a = new Uint8Array(n * n)); for (let i = 0; i < a.length; i++) a[i] = px[i * 4];
  R.setRenderTarget(null); R.setClearColor(col, al); scene.overrideMaterial = null; R.shadowMap.enabled = s0; for (const o of tapa) o.visible = true; m.dispose(); TECHO.t.value = rt.texture;
}
// altura de lo más alto que hay construido en ese punto; muy abajo si no hay nada
export const altura = (x, z) => { const n = TECHO.n, c = TECHO.c.value, i = ((x - c.x) * c.z * n) | 0, j = ((c.y - z) * c.z * n) | 0; return !TECHO.a || i < 0 || j < 0 || i >= n || j >= n ? -99 : TECHO.a[j * n + i] > 254 ? -99 : ALTO - (LARGO * TECHO.a[j * n + i]) / 256; };
export const cubierto = (p) => altura(p.x, p.z) > p.y + 2;
export const TECHO_GLSL = `#include <packing>
uniform sampler2D tTecho; uniform vec3 cTecho; float techo(vec2 q){ vec2 u=vec2(q.x-cTecho.x,cTecho.y-q.y)*cTecho.z; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return -99.; float d=unpackRGBAToDepth(texture2D(tTecho,u)); return d>.998?-99.:${ALTO}.-${LARGO}.*d; }
`;
