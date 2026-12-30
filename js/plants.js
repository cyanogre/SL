// Vegetación instanciada: árboles frondosos, pinos, abetos, abedules, hierba y hojarasca.
import * as THREE from '../vendor/three.module.min.js';
import { rng, noise, smooth, lerp } from './util.js';
import { shared, GROUND_GLSL, SIZE, heightAt, normalAt, splatAt, PADDIES, POND, PLACES } from './terrain.js';
import { Mesher } from './mesher.js';

function leafTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = rng(kind.length * 9 + 1); x.translate(64, 64);
  const n = kind === 'pine' ? 46 : kind === 'cedar' ? 30 : kind === 'bamboo' ? 11 : 26;
  for (let i = 0; i < n; i++) {
    x.save(); const v = 178 + r() * 77 | 0; x.fillStyle = `rgb(${v},${v},${v})`;
    if (kind === 'pine') { x.rotate(-Math.PI / 2 + (r() - 0.5) * 2.7); x.translate(0, r() * 10); x.fillRect(4, -1.6, 34 + r() * 24, 3.4); }
    else if (kind === 'bamboo') { x.translate((r() - 0.5) * 40, (r() - 0.5) * 50); x.rotate(Math.PI / 2 + (r() - 0.5) * 1.5); x.beginPath(); x.ellipse(20, 0, 27, 5, 0, 0, 7); x.fill(); }
    else if (kind === 'cedar') { x.translate((r() - 0.5) * 80, (r() - 0.5) * 80); x.rotate(r() * 6); x.beginPath(); x.ellipse(0, 0, 19, 7, 0, 0, 7); x.fill(); }
    else { const a = r() * 6.28, d = Math.sqrt(r()) * 44; x.translate(Math.cos(a) * d, Math.sin(a) * d); x.rotate(a + (r() - 0.5) * 2); x.beginPath(); x.ellipse(0, 0, 16, 9, 0, 0, 7); x.fill(); }
    x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
}
function cards(blobs, seed, size, count) { // tarjetas de hojas con normales esféricas
  const r = rng(seed), pos = [], nor = [], uv = [], idx = [], ao = []; const cy = blobs.reduce((s, b) => s + b[1], 0) / blobs.length, area = blobs.reduce((s, b) => s + b[3] * b[3], 0);
  const n = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Vector3(), up = new THREE.Vector3();
  for (const b of blobs) { const k = Math.round((count * b[3] * b[3]) / area); for (let i = 0; i < k; i++) {
    const y = 1 - (2 * (i + 0.5)) / k, a = i * 2.39996 + seed, q = Math.sqrt(1 - y * y); n.set(Math.cos(a) * q, y, Math.sin(a) * q); const sq = b[4] ?? 1;
    c.set(b[0] + n.x * b[3] * 0.82, b[1] + n.y * b[3] * 0.82 * sq, b[2] + n.z * b[3] * 0.82);
    up.set(r() - 0.5, r() - 0.5, r() - 0.5); const f = n.clone().add(up.multiplyScalar(0.9)).normalize(); u.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(f).normalize(); v.crossVectors(f, u);
    const s = size * (0.75 + r() * 0.5), o = pos.length / 3, nn = n.clone(); nn.y = nn.y * 0.8 + 0.35; nn.normalize(); const shade = lerp(0.6, 1.08, smooth(-1, 0.8, n.y * 0.7 + (c.y - cy) / 4));
    for (const [e, g] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(c.x + (u.x * e + v.x * g) * s, c.y + (u.y * e + v.y * g) * s, c.z + (u.z * e + v.z * g) * s); nor.push(nn.x, nn.y, nn.z); uv.push((e + 1) / 2, (g + 1) / 2); ao.push(shade, shade, shade); }
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(ao, 3)); g.setIndex(idx); return g;
}
const WIND = `#include <begin_vertex>
 #ifdef USE_INSTANCING
  vec3 ip=vec3(instanceMatrix[3]); float ph=ip.x*.07+ip.z*.05; float hh=max(position.y-1.,0.);
  transformed.x+=(sin(uTime*1.3+ph)*.012+sin(uTime*2.9+ph*3.+position.y)*.006)*hh*uWind; transformed.xyz+=normal*sin(uTime*3.1+position.x*3.+position.z*2.+ph*9.)*.022*uWind;
 #endif`;
export function leafMaterial(kind, toonMap) {
  const m = new THREE.MeshToonMaterial({ map: leafTex(kind), gradientMap: toonMap, alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: shared.uTime, uWind: shared.uWind });
    s.vertexShader = 'uniform float uTime,uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', WIND);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;')
      .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n float cd=length(vViewPosition); if(cd<4.5 && fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.0058))))>(cd-1.4)/3.1) discard;');
  };
  return m;
}
const trunkMesh = (fn) => { const m = new Mesher(); m.jitter = 0; fn(m); return m; };

export function buildPlants(scene, mats, toonMap, quality, blocked, colliders) {
  const R = rng(2024), out = { trees: [] };
  const kinds = {
    broad: { leaf: 'broad', cards: cards([[0, 4.6, 0, 1.9], [1.4, 3.9, 0.5, 1.35], [-1.3, 4.1, -0.5, 1.4], [0.2, 3.7, -1.4, 1.25], [-0.3, 3.8, 1.35, 1.25], [0.4, 5.9, 0.1, 1.15]], 3, 0.62, quality ? 150 : 90), cols: ['#b8743a', '#a4582f', '#c79440', '#8a6a34', '#77743f', '#94602f'], trunk: (m) => { m.tube(0.34, 0.2, 3.4, '#6b5140'); m.at(0, 2.2, 0, 0.4, (m) => m.tube(0.14, 0.07, 1.9, '#6b5140'), 0, -0.75); m.at(0, 2.4, 0, 2.6, (m) => m.tube(0.14, 0.07, 1.7, '#6b5140'), 0, -0.7); } },
    pine: { leaf: 'pine', cards: cards([[0.9, 5.7, 0, 1.25, 0.42], [-0.6, 4.6, 0.6, 1.35, 0.4], [1.7, 4, -0.7, 1.15, 0.4], [-1.3, 3.5, -0.4, 1.1, 0.4], [0.3, 6.6, -0.2, 0.85, 0.5]], 8, 0.6, quality ? 120 : 70), cols: ['#3d5a48', '#46634c', '#365246'], trunk: (m) => { m.at(0, 0, 0, 0, (m) => { m.tube(0.3, 0.22, 2.4, '#7a5a48'); m.at(0, 2.35, 0, 0, (m) => { m.tube(0.22, 0.13, 2.4, '#7a5a48'); m.at(0, 2.3, 0, 0, (m) => m.tube(0.13, 0.06, 1.8, '#7a5a48'), 0, 0.45); m.at(0, 1.2, 0, 2.3, (m) => m.tube(0.1, 0.05, 1.7, '#7a5a48'), 0, -1.1); }, 0, -0.55); }, 0, 0.16); m.at(0.2, 2.6, 0, 0.5, (m) => m.tube(0.1, 0.05, 1.9, '#7a5a48'), 0, -1.15); } },
    cedar: { leaf: 'cedar', cards: cards([[0, 2.9, 0, 1.45, 0.9], [0, 4.6, 0, 1.25], [0, 6.3, 0, 1.0, 1.1], [0, 7.8, 0, 0.72, 1.2], [0, 9, 0, 0.42, 1.5]], 5, 0.58, quality ? 130 : 80), cols: ['#35524a', '#2f4a45', '#405d4a'], trunk: (m) => m.tube(0.3, 0.1, 8, '#7b5442') },
    mikan: { leaf: 'broad', cards: cards([[0, 1.9, 0, 1.05], [0.5, 1.6, 0.4, 0.7], [-0.5, 1.7, -0.3, 0.7]], 6, 0.42, 70), cols: ['#7a7a42'], trunk: (m) => { m.tube(0.13, 0.09, 1.3, '#6b5140'); const r = rng(5); for (let i = 0; i < 15; i++) { const a = r() * 6.28, y = r() * 1.6 - 0.7; m.sph(0.115, '#b8402e', Math.cos(a) * 1.12 * Math.cos(y * 0.8), 1.85 + y * 0.8, Math.sin(a) * 1.12 * Math.cos(y * 0.8), { n: 6 }); } } },
    bamboo: { leaf: 'broad', cards: cards([[0.1, 6.4, 0, 1.15, 1.2], [0.6, 5.1, 0.3, 0.85], [-0.55, 5.4, -0.3, 0.85], [0.1, 7.8, 0, 0.75, 1.2], [-0.2, 4.4, 0.5, 0.6]], 4, 0.4, quality ? 74 : 40), cols: ['#dcae42', '#d09a34', '#c98a30', '#e0ba55'], trunk: (m) => { // abedules: tronco blanco con marcas negras
      m.tube(0.17, 0.12, 4, '#ded8c8', 0, 0, 0, { n: 8 }); m.tube(0.12, 0.04, 4.2, '#d6cfbd', 0, 3.95, 0, { n: 7 }); for (let i = 0; i < 13; i++) { const a = i * 2.4, y = 0.3 + i * 0.52, q = y < 4 ? 0.17 - y * 0.0125 : 0.12 - (y - 4) * 0.019; m.box(0.13, 0.05 + (i % 3) * 0.03, 0.03, '#33302d', Math.sin(a) * q * 0.93, y, Math.cos(a) * q * 0.93, { r: [0, a, 0], j: 0 }); } for (let i = 0; i < 4; i++) m.at(0, 3.6 + i * 0.7, 0, i * 1.9, (m) => m.tube(0.05, 0.02, 1.3, '#cfc8b6', 0, 0, 0, { n: 5 }), 0, -0.9); } },
  };
  const spots = Object.fromEntries(Object.keys(kinds).map((k) => [k, []]));
  const clear = (x, z, r) => { for (let a = 0; a < 6.28; a += 1.05) if (splatAt(x + Math.cos(a) * r, z + Math.sin(a) * r, 0) > 0.1 || splatAt(x + Math.cos(a) * r, z + Math.sin(a) * r, 1) > 0.1 || splatAt(x + Math.cos(a) * r, z + Math.sin(a) * r, 3) > 0.1) return false; return !blocked(x, z, r); };
  const openAt = ['cima', 'perpetua', 'viento', 'faro', 'campo', 'banos', 'radio'].map((k) => PLACES[k]);
  const grid = new Map(), far = (x, z, d) => { const a = Math.floor(x / 4), b = Math.floor(z / 4); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (const p of grid.get(a + i + ',' + (b + j)) || []) if (Math.hypot(p[0] - x, p[1] - z) < Math.min(d, 7)) return false; return true; };
  const put = (k, x, z, s) => { const y = heightAt(x, z), key = Math.floor(x / 4) + ',' + Math.floor(z / 4); if (!grid.has(key)) grid.set(key, []); grid.get(key).push([x, z]); spots[k].push([x, y - 0.12, z, s, R() * 6.28]); if (k !== 'mikan') colliders.circle(x, z, (k === 'bamboo' ? 0.13 : 0.34) * s, y - 1, y + 7); else colliders.circle(x, z, 0.4, y - 1, y + 2.4); out.trees.push([x, z]); };
  for (let i = 0; i < 260; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 27, x = -62 + Math.cos(a) * d * 1.15, z = 21 + Math.sin(a) * d; if (heightAt(x, z) > 3 && clear(x, z, 1.1) && far(x, z, 2.1)) put('bamboo', x, z, 0.85 + R() * 0.4); }
  for (const [x, z] of [[-18, 91], [-14, 95], [-40, 90], [-22, 86], [112, 50], [115, 44], [113, 56], [112, 40], [52, 88], [58, 91], [64, 88], [70, 90], [76, 88]]) if (clear(x, z, 1)) put('mikan', x, z, 0.95 + R() * 0.25);
  const want = quality > 1 ? 620 : quality ? 480 : 320;
  for (let i = 0, n = 0; i < 9000 && n < want; i++) {
    const x = (R() - 0.5) * 350, z = (R() - 0.5) * 290, h = heightAt(x, z); if (h < 2.9 || h > 60) continue;
    const ny = normalAt(x, z).y; if (ny < 0.74) continue; if (openAt.some((p) => Math.hypot(p.x - x, p.z - z) < 13) || Math.hypot(x - POND.x, z - POND.z) < 23 || (Math.abs(x + 62) < 32 && Math.abs(z - 21) < 27) || (h > 8 && Math.hypot(x - 44, z - 62) < 10)) continue;
    const f = noise(x * 0.018 + 50, z * 0.018 + 50) * 0.7 + noise(x * 0.06, z * 0.06) * 0.3; if (f < 0.42 + (h > 40 ? 0.12 : 0) - (R() < 0.05 ? 0.3 : 0)) continue;
    const coast = h < 7, k = coast ? (R() < 0.75 ? 'pine' : 'broad') : h > 30 ? (R() < 0.7 ? 'cedar' : 'pine') : noise(x * 0.02 + 9, z * 0.02) > 0.56 ? 'cedar' : R() < 0.86 ? 'broad' : 'pine';
    const s = (0.8 + R() * 0.55) * (k === 'broad' ? 1.12 : 1); if (!clear(x, z, 2.1) || !far(x, z, k === 'broad' ? 4.4 : 3.3)) continue; put(k, x, z, s); n++;
  }
  // árbol sagrado junto al santuario
  const G = new THREE.Group(), q = new THREE.Quaternion(), M = new THREE.Matrix4(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  put('broad', -1.5, 40, 1.9); put('broad', 24, 40, 1.7); put('cedar', 0, 56.5, 1); put('cedar', 21.5, 60, 1.1);
  for (const k in kinds) {
    const K = kinds[k], tb = trunkMesh(K.trunk).build({ base: mats.base }).children[0].geometry, lm = leafMaterial(K.leaf, toonMap), cells = new Map();
    for (const s of spots[k]) { const key = Math.floor(s[0] / 110) + ',' + Math.floor(s[2] / 110); if (!cells.has(key)) cells.set(key, []); cells.get(key).push(s); }
    for (const list of cells.values()) for (const [g, m, isLeaf] of [[tb, mats.base, 0], [K.cards, lm, 1]]) {
      const im = new THREE.InstancedMesh(g, m, list.length);
      list.forEach((s, i) => { const y = k === 'cedar' ? 1.08 : 1; M.compose(new THREE.Vector3(s[0], s[1], s[2]), q.setFromAxisAngle(Y, s[4]), new THREE.Vector3(s[3], s[3] * y, s[3])); im.setMatrixAt(i, M); C.set(isLeaf ? K.cols[(s[4] * 97 | 0) % K.cols.length] : '#ffffff').multiplyScalar(isLeaf ? 1.12 + ((s[4] * 31) % 1) * 0.3 : 1); im.setColorAt(i, C); });
      im.castShadow = true; im.receiveShadow = !isLeaf || quality > 0; im.computeBoundingSphere(); im.boundingSphere.radius += 2; G.add(im);
    }
  }
  scene.add(G);
  out.grass = grass(scene, quality); flora(scene, mats, toonMap, quality, R, clear); return out;
}

function grass(scene, quality) {
  const n = [14000, 42000, 85000][quality], RAD = [26, 36, 48][quality], g = new THREE.InstancedBufferGeometry(), r = rng(5), off = new Float32Array(n * 4);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.32, 0.5, 0, 0.32, 0.5, 0, 0, 1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
  for (let i = 0; i < n; i++) off.set([r() * RAD * 2, r() * RAD * 2, r(), r()], i * 4); g.setAttribute('aO', new THREE.InstancedBufferAttribute(off, 4));
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), uC = { value: new THREE.Vector2() };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uC });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 aO; uniform vec2 uC; uniform float uTime,uWind; uniform vec3 uPlayer; varying vec4 vG; varying vec2 vP; ${GROUND_GLSL}`)
      .replace('#include <beginnormal_vertex>', `vec2 gp=uC+mod(aO.xy-uC,${(RAD * 2).toFixed(1)})-${RAD.toFixed(1)}; float gh=hAt(gp); vec3 objectNormal=normalize(vec3(hAt(gp-vec2(1.5,0.))-hAt(gp+vec2(1.5,0.)),3.,hAt(gp-vec2(0.,1.5))-hAt(gp+vec2(0.,1.5))));`)
      .replace('#include <begin_vertex>', `float gm=texture2D(tSplat,gp/${SIZE}.0+.5).b; float gd=distance(gp,cameraPosition.xz); float gs=smoothstep(.25,.75,gm)*smoothstep(.70,.82,objectNormal.y)*(1.-smoothstep(${(RAD * 0.62).toFixed(1)},${(RAD * 0.98).toFixed(1)},distance(gp,uC)));
        float cl=nz(gp*.03); gs*=mix(.5,1.25,smoothstep(.35,.7,cl)); float hgt=(.22+.38*aO.z*aO.z+.12*aO.w)*gs, wid=.085*(.7+aO.w*.6)*min(gs*3.,1.); float an=aO.w*6.283; vec2 dir=vec2(cos(an),sin(an));
        vec3 transformed=vec3(gp.x,gh-.03,gp.y); transformed.xz+=dir*position.x*wid; transformed.y+=position.y*hgt;
        float gu=nz(gp*.012+vec2(uTime*.05,uTime*.02)); vec2 bend=vec2(.55,.2)*(gu-.35)*1.5*uWind+dir.yx*.35*(aO.z-.4)+vec2(sin(uTime*3.+gp.x+aO.z*6.))*.05*uWind; vec2 aw=gp-uPlayer.xz; float pd=length(aw); bend+=aw/max(pd,.05)*(1.-smoothstep(.2,1.1,pd))*1.5*step(abs(uPlayer.y-gh),1.);
        transformed.xz+=bend*position.y*position.y*hgt; transformed.y-=dot(bend,bend)*.22*position.y*hgt; if(gs<.03) transformed.y-=5.; vG=vec4(position.y,aO.z,gh,gu); vP=gp;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vG; varying vec2 vP; ${GROUND_GLSL}`)
      .replace('#include <color_fragment>', 'vec3 gc=grassColor(vP,vG.z)*(1.-.22*uWet); diffuseColor.rgb=mix(gc*.86,gc*1.2+vec3(.05,.055,0.),vG.x)*(.93+.14*vG.y)+vec3(.05,.06,.02)*smoothstep(.55,.75,vG.w)*vG.x;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;');
  };
  const mesh = new THREE.Mesh(g, m); g.instanceCount = n; mesh.frustumCulled = false; mesh.receiveShadow = quality > 0; scene.add(mesh);
  return { center: (x, z) => uC.value.set(x, z), setDensity: (f) => (g.instanceCount = Math.floor(n * f)) };
}

function flora(scene, mats, toonMap, quality, R, clear) { // flores secas, helechos, hojarasca, juncos, arbustos
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const inst = (fn, list, tint) => { if (!list.length) return; const m = trunkMesh(fn), cells = new Map(), geo = m.build({ base: mats.sway }).children[0].geometry; for (const s of list) { const k = Math.floor(s[0] / 90) + ',' + Math.floor(s[2] / 90); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(s); }
    for (const l of cells.values()) { const im = new THREE.InstancedMesh(geo, mats.sway, l.length); l.forEach((s, i) => { M.compose(new THREE.Vector3(s[0], s[1], s[2]), q.setFromAxisAngle(Y, s[4] ?? R() * 6.28), new THREE.Vector3(s[3], s[3], s[3])); im.setMatrixAt(i, M); im.setColorAt(i, C.set(tint ? tint[(R() * tint.length) | 0] : '#fff')); }); im.receiveShadow = true; im.castShadow = quality > 1; im.computeBoundingSphere(); scene.add(im); } };
  const scatter = (n, test, d = 0.5) => { const o = []; for (let i = 0; i < n * 14 && o.length < n; i++) { const x = (R() - 0.5) * 330, z = (R() - 0.5) * 280, h = heightAt(x, z); if (h > 3 && splatAt(x, z, 2) > 0.7 && normalAt(x, z).y > 0.8 && test(x, z, h) && clear(x, z, d)) o.push([x, h, z, 0.8 + R() * 0.5]); } return o; };
  const petal = (c, cc) => (m) => { m.tube(0.012, 0.012, 0.3, '#5d9445', 0, 0, 0, { n: 4 }); for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.28; m.sph(0.05, c, Math.cos(a) * 0.055, 0.31, Math.sin(a) * 0.055, { n: 5, s: [1, 0.4, 1] }); } m.sph(0.032, cc, 0, 0.33, 0, { n: 5 }); };
  const patch = (k, t) => (x, z) => noise(x * 0.05 + k, z * 0.05 + k) > t, F = quality > 1 ? 1 : 0.6;
  inst(petal('#d8cfb4', '#a5702e'), scatter(260 * F, patch(3, 0.62)), ['#ffffff', '#f3e6d0']); inst(petal('#b0643f', '#5b3a24'), scatter(200 * F, patch(23, 0.64)), ['#ffffff', '#e8c8a8']); inst(petal('#8a7396', '#c9a24a'), scatter(200 * F, patch(43, 0.64)), ['#ffffff', '#e0d0f0']);
  // helechos secos, hojarasca y setas
  const fern = (m) => { for (let i = 0; i < 8; i++) { const a = i * 0.785; m.box(0.13, 0.02, 0.72, i % 2 ? '#a5702e' : '#8a6a34', Math.sin(a) * 0.3, 0.3, Math.cos(a) * 0.3, { r: [-0.5, a, 0] }); } }; inst(fern, scatter(260 * F, patch(83, 0.5), 0.6), ['#ffffff', '#e0b890', '#c8b878']);
  const leaves = (m) => { const r = rng(17), cs = ['#b8692e', '#c98a35', '#8a4a2b', '#9a7a35']; for (let i = 0; i < 9; i++) m.box(0.2, 0.015, 0.15, cs[i % 4], (r() - 0.5) * 1.5, 0.03 + r() * 0.03, (r() - 0.5) * 1.5, { r: [0, r() * 6, 0] }); }; inst(leaves, scatter(420 * F, patch(103, 0.4), 0.5));
  const seta = (m) => { for (const [x, z, s] of [[0, 0, 1], [0.2, 0.1, 0.7], [-0.14, 0.16, 0.6]]) { m.tube(0.035 * s, 0.03 * s, 0.17 * s, '#e0d4ba', x, 0, z, { n: 6 }); m.sph(0.1 * s, '#a5432e', x, 0.17 * s, z, { n: 8, s: [1, 0.6, 1] }); } }; inst(seta, scatter(70 * F, patch(123, 0.55), 0.5), ['#ffffff', '#e8c080', '#c8a088']);
  const bush = (m) => { for (const [x, y, z, r] of [[0, 0.45, 0, 0.62], [0.45, 0.35, 0.2, 0.45], [-0.42, 0.36, -0.15, 0.47], [0.05, 0.34, -0.45, 0.42]]) m.sph(r, '#66703f', x, y, z, { n: 8 }); };
  inst(bush, scatter(190 * F, patch(63, 0.55), 1), ['#ffffff', '#f0c890', '#d8a070', '#e0e0b0']);
  const hyd = (m) => { bush(m); const r = rng(3); for (let i = 0; i < 15; i++) { const a = r() * 6.28, b = r() * 1.2 + 0.15; m.sph(0.15, '#ffffff', Math.cos(a) * Math.cos(b) * 0.78, 0.42 + Math.sin(b) * 0.62, Math.sin(a) * Math.cos(b) * 0.7, { n: 7, s: [1, 0.8, 1] }); } };
  const hs = []; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) hs.push([10 + s * (4.3 + R() * 0.4), 0, 65 + i * 2.6, 0.85 + R() * 0.3]); for (let i = 0; i < 9; i++) hs.push([-40.6 + R() * 0.5, 0, 90 + i * 1.5, 0.8 + R() * 0.3]); for (const [x, z] of [[-68, -84], [-66, -79], [-48, -96], [88, 48], [90, 40], [27, 58]]) hs.push([x, 0, z, 1]);
  hs.forEach((h) => (h[1] = heightAt(h[0], h[2]))); inst(hyd, hs, ['#c9a98a', '#b08a7a', '#a89a8a', '#8f7a80']);
  const sun = (m) => { m.tube(0.03, 0.025, 1.55, '#8a7a42', 0, 0, 0, { n: 5 }); for (const [y, a] of [[0.5, 0], [0.85, 2.4], [1.15, 4.4]]) m.sph(0.24, '#7a6f3e', Math.cos(a) * 0.2, y, Math.sin(a) * 0.2, { n: 6, s: [1, 0.18, 0.75], r: [0, -a, -0.3] }); m.at(0, 1.6, 0.04, 0, (m) => { for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.28; m.sph(0.13, '#a5762e', Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0, { n: 5, s: [1.1, 0.5, 0.25], r: [0, 0, a] }); } m.sph(0.19, '#3f2a1c', 0, 0, 0.02, { n: 8, s: [1, 1, 0.45] }); }, 0.25); };
  const sf = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = 109 + i * 1.15 + R() * 0.4, z = 66 + j * 1.5 + R() * 0.4; if (heightAt(x, z) > 2.6 && splatAt(x, z, 0) < 0.1) sf.push([x, heightAt(x, z), z, 0.9 + R() * 0.3, -0.5 + R() * 0.4]); } inst(sun, sf);
  const reed = (m) => { for (let i = 0; i < 7; i++) { const a = i * 0.9; m.tube(0.025, 0.006, 1 + (i % 3) * 0.3, '#9a8f52', Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14, { n: 3, r: [Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2] }); } m.tube(0.05, 0.05, 0.26, '#7a4f2c', 0.05, 1.1, 0, { n: 6 }); }; const rd = []; for (let i = 0; i < 46; i++) { const a = R() * 6.28; if (a > 1.0 && a < 2.4) continue; const d = 15.8 + R() * 2; const x = POND.x + Math.cos(a) * d, z = POND.z + Math.sin(a) * d / 1.12; rd.push([x, heightAt(x, z), z, 0.9 + R() * 0.4]); } inst(reed, rd);
  const lily = (m) => { m.add(new THREE.CircleGeometry(0.42, 12, 0.3, 5.7).rotateX(-Math.PI / 2), '#5f6f45'); }; const flower = (m) => { m.add(new THREE.CircleGeometry(0.42, 12, 0.3, 5.7).rotateX(-Math.PI / 2), '#5f6f45'); for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28 + r * 0.4; m.sph(0.12, r ? '#e8dcc0' : '#d0b89a', Math.cos(a) * (0.13 - r * 0.06), 0.08 + r * 0.05, Math.sin(a) * (0.13 - r * 0.06), { n: 5, s: [1, 0.5, 0.5], r: [0, -a, 0.6] }); } };
  const L = []; for (let i = 0; i < 34; i++) { const a = R() * 6.28, d = 7 + R() * 7; if (a > 0.9 && a < 2.3) continue; L.push([POND.x + Math.cos(a) * d, POND.level + 0.03, POND.z + Math.sin(a) * d / 1.12, 0.8 + R() * 0.6]); } inst(lily, L.slice(8)); inst(flower, L.slice(0, 8));
}
