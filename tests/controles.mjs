// Los mandos hacen lo que dicen: derecha es la derecha de la pantalla, a pie y en bicicleta, mire a donde mire la cámara. node tests/controles.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap8.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const g = game, T = window.T, out = {}; g.S = JSON.parse(save); g.arranca(); g.S.tools.push('bici'); g.S.q = {}; g.S.flags.v_hotel = 1; g.sala = null; g.int.mete(null); g.mode = 'play'; g.S.hour = 12; g.player.st = g.maxSt(); await T.quieto(); g.vec.tick = () => {}; for (const n of g.vec.todos) n.pos.set(0, 0, 400); // que nadie pase por delante
    const M = () => { g.G.camera.updateMatrixWorld(); return g.G.camera.matrixWorldInverse.clone(); };
    const mide = (tecla, bici, x, z, yaw) => { // desplazamiento en pantalla tras un segundo con la tecla pulsada
      T.tp(x, z, null, yaw + Math.PI); g.player.st = g.maxSt(); g.cam.yaw = yaw; g.cam.pitch = 0.3; g.camara.corta(); T.paso(4, 1 / 60); if (bici) g.juegos.montar(); T.paso(2, 1 / 60); const m = M(), a = g.player.pos.clone().applyMatrix4(m);
      dispatchEvent(new KeyboardEvent('keydown', { code: tecla })); T.paso(55, 1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: tecla })); const b = g.player.pos.clone().applyMatrix4(m); g.juegos.apear(true); return [b.x - a.x, a.z - b.z]; };
    for (const [n, x, z] of [['plaza', 20, 126], ['playa', -110, 74]]) for (const yaw of [0, 1.2, 2.9, -1.7]) for (const b of [0, 1]) for (const [t, k] of [['KeyD', 'der'], ['KeyA', 'izq'], ['KeyW', 'del'], ['KeyS', 'atr'], ['ArrowRight', 'der'], ['ArrowLeft', 'izq']]) out[`${n} ${yaw} ${b ? 'bici' : 'pie'} ${t}`] = [k, ...mide(t, b, x, z, yaw)];
    return out;
  }, save);
  const bien = { der: (x) => x > 0.8, izq: (x) => x < -0.8, del: (x, z) => z > 0.8, atr: (x, z) => z < -0.8 }, mal = Object.entries(R).filter(([, [k, x, z]]) => !bien[k](x, z));
  ok(!mal.length, `mandos en pantalla: ${Object.keys(R).length - mal.length} de ${Object.keys(R).length}`); for (const [n, v] of mal.slice(0, 16)) console.log('   ', n, v.map((q) => (q.toFixed ? q.toFixed(1) : q)).join(' '));
}, { fast: 1 });
