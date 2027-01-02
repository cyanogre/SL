// El número de Eddie: la carrera no atraviesa nada, las ruedas no se hunden, la cámara no se mete en el suelo, y al saltarlo todo vuelve a su sitio
import { play } from './harness.mjs';
import fs from 'node:fs';
const save = fs.readFileSync(new URL('./partidas/cap8.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(async (save) => { const g = game; g.noGuarda = 1; g.S = { ...g.S, ...JSON.parse(save) }; g.S.sala = null; g.S.hour = 22.2; for (const k in g.vec.list) (g.S.rel[k] ||= {}).met = 1; g.arranca(); g.sala = null; g.int.mete(null); g.mode = 'play'; g.player.pos.set(32.6, 3, 118.9); g.vec.reset(); const X = g.coches.taxi.G; window.__a = [...X.position.toArray(), ...X.quaternion.toArray()]; g.__T = 0; const M = await import('/js/numero.js'); window.__n = await M.prepara(g); void M.numero(g).then(() => (window.__x = 1)); }, save);
  await p.waitForFunction(() => document.querySelector('.canto'), null, { timeout: 60000 }); await p.waitForTimeout(1200);
  const r = await p.evaluate(async () => {
    const g = game, n = window.__n, { heightAt } = await import('/js/terrain.js'), col = g.G.col, X = g.coches.taxi, choca = new Set(), hunde = [], cam = [], nan = []; g.manual = 1; const [tx, tz] = [window.__a[0], window.__a[2]];
    for (const [i, f] of n.rut.F.entries()) { if (i % 6) continue; const s = Math.sin(f[3]), c = Math.cos(f[3]), T = (6.9 + i / 120).toFixed(1); for (const [u, w] of [[0.9, 2.2], [-0.9, 2.2], [0.9, -2.2], [-0.9, -2.2], [0.9, 0], [-0.9, 0]]) { const x = f[0] + u * c + w * s, z = f[2] - u * s + w * c; if (Math.hypot(x - tx, z - tz) > 6 && Math.hypot(x - 97.6, z + 28) > 4 && col.blocked(x, z, 0.05)) choca.add(T); } if (f[1] < f[10] - 0.14) hunde.push(T); }
    for (let T = 0.5; T < 108; T += 0.5) { g.__T = T; g.step(1 / 30); g.step(1 / 30); const q = g.G.camera.position, R = g.vec.list.eddie.p.root.position; if (![q.x, q.y, q.z, X.G.position.x, R.y, R.x].every(Number.isFinite)) nan.push(T); if (T < 56.9 && q.y < Math.max(heightAt(q.x, q.z), 0) + 0.15) cam.push(T); }
    return { choca: [...choca], hunde, cam, nan, largo: n.rut.largo };
  });
  ok(!r.choca.length, 'el taxi no atraviesa nada ' + r.choca); ok(!r.hunde.length, 'ni se hunde en la carretera ' + r.hunde); ok(!r.cam.length, 'la cámara va por encima del suelo ' + r.cam); ok(!r.nan.length, 'todo tiene un sitio en cada segundo ' + r.nan);
  await p.evaluate(() => { const g = game; g.__T = 44; for (let i = 0; i < 8; i++) g.step(1 / 30); g.__T = 200; g.manual = 0; });
  await p.waitForFunction(() => window.__x, null, { timeout: 20000 });
  const f = await p.evaluate(() => { const g = game, X = g.coches.taxi, n = window.__n, b = [...X.G.position.toArray(), ...X.G.quaternion.toArray()]; return { d: Math.max(...b.map((v, i) => Math.abs(v - window.__a[i]))), pier: [g.player.p, ...Object.values(g.vec.list).map((v) => v.p)].every((p) => p.B.calfL.scale.x === 1), cosas: [...n.cach, ...n.valla, n.tabl, ...n.todos.map((p) => p.root)].every((o) => !o.visible), quieto: g.coches.quieto, rueda: X.ru.every((r) => r.e.position.y === 0.35), gancho: g.teatro }; });
  ok(f.d < 1e-6 && f.rueda, 'al acabar, el taxi está donde estaba'); ok(f.pier && f.cosas, 'y nadie se ha quedado a medias'); ok(!f.quieto && !f.gancho, 'y el tráfico vuelve a andar');
  // y el despertar en la clínica: se llega al final y no queda nada puesto
  await p.evaluate(async () => { const g = game; window.__h = g.scene.children.length; window.__d = 0; const M = await import('/js/despertar.js'); void M.despierta(g).then(() => (window.__d = 1), (e) => (window.__d = String(e))); });
  for (let i = 0; i < 160 && !(await p.evaluate(() => window.__d)); i++) { await p.waitForTimeout(150); await p.evaluate(() => game.ui.key('ok')); }
  const d = await p.evaluate(() => { const g = game, P = g.player.p; return { fin: window.__d, sala: g.sala || '', hijos: g.scene.children.length - window.__h, gancho: !!g.teatro, tumbado: Math.abs(P.root.rotation.x) > 0.01, pierna: P.B.thighL.scale.x, filtro: g.G.renderer.domElement.style.filter, yeso: g.vec.list.eddie.p.B.foreL.children.filter((o) => !o.isBone && o.isGroup && o.children.some((q) => q.isMesh && !q.isSkinnedMesh) && o.scale.y !== 1).length }; });
  ok(d.fin === 1 && !d.sala, 'Leo despierta en la clínica y vuelve a la calle ' + d.fin); ok(!d.hijos && !d.gancho && !d.tumbado && d.pierna === 1 && !d.filtro && !d.yeso, 'y allí no se queda nada ' + JSON.stringify(d));
}, { fast: 1, q: '?q=1' });
