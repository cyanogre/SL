// Nada en el aire ni metido en el terreno: cada objeto del exterior tiene que apoyar en el suelo, en el agua o en otra cosa. node tests/apoyos.mjs [cuántos]
import { createRequire } from 'node:module'; import { serve } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const port = 8900 + (process.pid % 90), srv = await serve(port), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); await p.addInitScript('window.LIBRO = []');
await p.goto(`http://localhost:${port}/?q=0`); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 90000 });
const R = await p.evaluate(async () => {
  const { heightAt } = await import('/js/terrain.js'), { waterLevel } = await import('/js/fishing.js'), mundo = LIBRO[0].q, agua = (x, z) => { const w = waterLevel(x, z); return Number.isFinite(w) ? w : 0; };
  // cada pieza, con sus vértices en el mundo
  const L = LIBRO.filter((r) => r.q === mundo).map((r) => { const a = r.g.attributes.position, e = r.m, V = []; let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14]; V.push([X, Y, Z]); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); x0 = Math.min(x0, X); x1 = Math.max(x1, X); z0 = Math.min(z0, Z); z1 = Math.max(z1, Z); } return { ...r, V, y0, y1, x0, x1, z0, z1 }; });
  const rej = new Map(), cel = (x, z) => Math.floor(x / 3) + ',' + Math.floor(z / 3); L.forEach((r, i) => { r.i = i; r.pa = i; for (let x = Math.floor(r.x0 / 3); x <= Math.floor(r.x1 / 3); x++) for (let z = Math.floor(r.z0 / 3); z <= Math.floor(r.z1 / 3); z++) { const k = x + ',' + z; (rej.get(k) || rej.set(k, []).get(k)).push(r); } });
  // 1) en el aire: grupos de piezas que se tocan y que no llegan a ningún suelo
  const raiz = (i) => { while (L[i].pa !== i) i = L[i].pa = L[L[i].pa].pa; return i; }, T0 = 0.07, toca = (a, b, T = a.mat === 'sign' || b.mat === 'sign' ? 0.4 : T0) => a.x0 < b.x1 + T && b.x0 < a.x1 + T && a.z0 < b.z1 + T && b.z0 < a.z1 + T && a.y0 < b.y1 + T && b.y0 < a.y1 + T;
  for (const C of rej.values()) for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) if (toca(C[i], C[j])) { const a = raiz(C[i].i), b = raiz(C[j].i); if (a !== b) L[a].pa = b; }
  const grupos = new Map(); for (const r of L) { const k = raiz(r.i); (grupos.get(k) || grupos.set(k, []).get(k)).push(r); } const aire = [];
  for (const G of grupos.values()) { let g = 1e9, q = null; for (const r of G) for (const v of r.V) { const d = v[1] - Math.max(heightAt(v[0], v[2]), agua(v[0], v[2])); if (d < g) { g = d; q = v; } } if (g > 0.05) aire.push([+g.toFixed(2), ...q.map((v) => +v.toFixed(1)), G.length, G[0].c]); }
  // 2) cojos y enterrados: lo que cada objeto (cada at() suelto) apoya abajo, frente a lo que tiene debajo
  const O = new Map(); for (const r of L) if (r.n) (O.get(r.n) || O.set(r.n, []).get(r.n)).push(r); const cojo = [], hondo = [];
  const pega = (r) => (rej.get(cel((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2)) || []).some((t) => t.n !== r.n && toca(t, r));
  for (const [n, G] of O) {
    const y0 = Math.min(...G.map((r) => r.y0)), y1 = Math.max(...G.map((r) => r.y1)), cx = G[0].m[12], cz = G[0].m[14]; let gmin = 1e9, gmax = -1e9, gq = null, smax = -1e9, sq = null, libre = 0, tot = 0;
    const rue = G.filter((r) => r.c === '#26292d' && r.y1 - r.y0 > 0.6); // un coche apoya en las ruedas
    for (const r of rue.length > 3 ? rue : G) { if (r.y0 > y0 + 0.28 && !(rue.length > 3)) continue; for (const v of r.V) { if (v[1] > r.y0 + 0.12) continue; const h = heightAt(v[0], v[2]), w = agua(v[0], v[2]); let s = Math.max(h, w); for (const t of rej.get(cel(v[0], v[2])) || []) if (t !== r && (t.n !== n || t.y0 < r.y0 - 0.02) && t.x0 - 0.05 < v[0] && t.x1 + 0.05 > v[0] && t.z0 - 0.05 < v[2] && t.z1 + 0.05 > v[2] && t.y1 > s && t.y0 < v[1] + 0.05) s = Math.max(s, Math.min(v[1], t.y1)); tot++; const g = v[1] - s; gmin = Math.min(gmin, g); if (g > gmax && !(g > 0.2 && pega(r))) { gmax = g; gq = v; } } }
    for (const r of G) for (const v of r.V) { const d = heightAt(v[0], v[2]) - v[1]; if (v[1] > y0 + (y1 - y0) * 0.3 && d > smax) { smax = d; sq = v; } }
    const et = (d, q) => [+d.toFixed(2), +q[0].toFixed(1), +q[1].toFixed(1), +q[2].toFixed(1), G.length, G[0].c, +(y1 - y0).toFixed(1)]; if (gmax > 0.2 && gmin < 0.14) cojo.push(et(gmax, gq)); if (smax > 0.25) hondo.push(et(smax, sq));
  }
  const or = (A) => A.sort((a, b) => b[0] - a[0]); return { n: L.length, aire: or(aire), cojo: or(cojo), hondo: or(hondo) };
});
if (process.env.JSON) (await import('node:fs')).writeFileSync(process.env.JSON, JSON.stringify(R)); const N = +process.argv[2] || 12; let mal = 0; for (const [k, t] of [['aire', 'en el aire'], ['cojo', 'con una pata en el aire'], ['hondo', 'con la mitad de arriba enterrada']]) { mal += R[k].length; console.log(`${R[k].length ? 'MAL ' : 'ok  '} ${R[k].length} ${t}`); for (const f of R[k].slice(0, N)) console.log('    ', f.join('  ')); }
console.log(mal ? `${mal} problemas` : `Todo correcto (${R.n} piezas)`); await b.close(); srv.close(); process.exit(mal ? 1 : 0);
