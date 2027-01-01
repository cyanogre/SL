// Las puertas de la calle: dónde está la hoja de cada una, el hueco oscuro que queda al abrirla y el giro. La gente entra y sale andando; la pared la tapa, nadie se apaga.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { heightAt } from './terrain.js';
import { EDIFICIOS } from './arquitectura.js';
import { CASA, CASA_PUB } from './rutinas.js';
import { clamp, damp } from './util.js';
import * as audio from './audio.js';
const HOJA = { bar: '#5b2730', hotel: '#3b4a42', poli: '#4a3427', benny: '#2d5558', casa_benny: '#c08a34', clinica: '#3f6f5f', faro: '#a93d2e', cabana: '#a5542f', capilla: '#4a3427', radio: '#4a5a5f', odile: '#7a4f9a', sunny: '#a93d2e', bell: '#2f5670', gus: '#2f5670', nell: '#6d2c34', vera: '#34506b', rox: '#7a2f2c', iris: '#8f2f45' };
export class Puertas {
  constructor(g) {
    this.g = g; this.d = {}; this.o = g.G.world.puertas;
    for (const C of [CASA, CASA_PUB]) for (const id in C) { const c = C[id]; if (typeof c === 'string') continue; let b = null, bd = 1e9; for (const e of EDIFICIOS) { const d = Math.hypot(e[0] - c[0], e[1] - c[1]); if (d < bd) { bd = d; b = e; } } const [ex, ez, ry, , d, , px] = b, s = Math.sin(ry), q = Math.cos(ry), l = d / 2 + 1.3, x = ex + px * q + l * s, z = ez - px * s + l * q; this.o[this.o[id] ? 'casa_' + id : id] = { x, z, ry, y: heightAt(x, z), casa: 1 }; }
  }
  // el plano de la fachada se mide una vez, la primera vez que alguien va a cruzarla
  de(id) {
    if (this.d[id]) return this.d[id]; const o = this.o[id]; if (!o) return null; const g = this.g, sx = Math.sin(o.ry || 0), sz = Math.cos(o.ry || 0); if (!this.M) { this.M = []; g.G.scene.updateMatrixWorld(true); g.G.scene.traverse((m) => { if (m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && m.geometry.boundingSphere !== undefined) this.M.push(m); }); }
    const R = new THREE.Raycaster(); R.far = 6; let f = 9; for (const h of [1, 1.4]) { R.set(new THREE.Vector3(o.x, o.y + h, o.z), new THREE.Vector3(-sx, 0, -sz)); const q = R.intersectObjects(this.M, false)[0]; if (q) f = Math.min(f, q.distance); } if (f > 5) f = 1.2;
    const px = o.x - sx * f, pz = o.z - sz * f, su = (k) => g.G.col.ground(px + sx * k, pz + sz * k, o.y + 1.5, 1.4), y = Math.max(su(0.3), su(0.5)), d = { id, x: px, z: pz, sx, sz, y, f, k: 0, pide: 0, den: [px - sx * 1.05, pz - sz * 1.05], fue: [o.x, o.z] };
    const m = new Mesher(), c = HOJA[id] || '#4a3427', c2 = '#' + new THREE.Color(c).multiplyScalar(0.72).getHexString(); m.jitter = 0; m.box(1.02, 2.1, 0.05, c, 0.51, 0, 0.025, { j: 0 }); for (const a of [0.14, 1.12]) for (const q of [-0.001, 0.051]) m.box(0.7, 0.8, 0.012, c2, 0.51, a, q, { j: 0 }); m.sph(0.045, '#d9b04a', 0.92, 1, 0.08, { n: 6 }); m.sph(0.045, '#d9b04a', 0.92, 1, -0.03, { n: 6 });
    d.g = new THREE.Group(); d.g.position.set(px, y, pz); d.g.rotation.y = o.ry || 0; d.hoja = m.build(g.G.mats); d.hoja.position.set(-0.51, 0, 0.05); const h = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.1).translate(0, 1.05, 0.03), new THREE.MeshBasicMaterial({ color: '#1d1611' })); d.g.add(d.hoja, h); d.g.visible = false; g.G.scene.add(d.g); return (this.d[id] = d);
  }
  dist(d, x, z) { return (x - d.x) * d.sx + (z - d.z) * d.sz; } // >0 por fuera
  update(dt) { const g = this.g; for (const id in this.d) { const d = this.d[id], a = d.pide > 0; d.pide -= dt; if (a && d.k < 0.02 && !d.on) { d.on = 1; const q = Math.hypot(g.player.pos.x - d.x, g.player.pos.z - d.z); if (!g.auto && !g.sala && q < 15 && g.mode !== 'title') audio.sfx('puerta', clamp(1.15 - q / 15)); } if (!a) d.on = 0; d.k = damp(d.k, a ? 1 : 0, a ? 7 : 5, dt); d.g.visible = d.k > 0.015; d.hoja.rotation.y = -1.9 * d.k; } }
}
