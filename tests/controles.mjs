// Los mandos hacen lo que dicen: derecha es la derecha de la pantalla, a pie, en bici y nadando.
import { play, helpers } from './harness.mjs';
await play(async (p, ok) => {
  await p.evaluate(helpers);
  const R = await p.evaluate(async () => {
    const g = game, T = window.T, out = {}; g.manual = true; g.S.inv.bici = 1; await g.enter(); g.mode = 'play'; g.S.hour = 12;
    const mide = (tecla, bici, x, z, yaw) => { // desplazamiento en pantalla tras un segundo con la tecla pulsada
      T.tp(x, z, yaw + Math.PI); g.cam.yaw = yaw; g.cam.pitch = 0.3; g.cam.snap = 1; g.bici = false; for (let i = 0; i < 5; i++) g.step(1 / 60); if (bici) g.juegos.montar(); g.camera(0); g.G.camera.updateMatrixWorld(); const M = g.G.camera.matrixWorldInverse.clone(), a = g.player.pos.clone().applyMatrix4(M);
      dispatchEvent(new KeyboardEvent('keydown', { code: tecla })); for (let i = 0; i < 55; i++) g.step(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: tecla })); const b = g.player.pos.clone().applyMatrix4(M); g.juegos.apear(true); return [b.x - a.x, a.z - b.z]; };
    for (const [n, x, z] of [['muelle', 20, 126], ['playa', -110, 74]]) for (const yaw of [0, 1.2, 2.9, -1.7]) for (const b of [0, 1]) for (const [t, k] of [['KeyD', 'der'], ['KeyA', 'izq'], ['KeyW', 'del'], ['KeyS', 'atr'], ['ArrowRight', 'der'], ['ArrowLeft', 'izq']]) out[`${n} ${yaw} ${b ? 'bici' : 'pie'} ${t}`] = [k, ...mide(t, b, x, z, yaw)];
    // girar la vista: arrastrar a la derecha mira a la derecha
    const v = () => { g.camera(0.5); g.G.camera.updateMatrixWorld(); return g.G.camera; }; T.tp(20, 126, 0); g.cam.snap = 1; v(); const M = g.G.camera.matrixWorldInverse.clone(); g.mode = 'play'; g.look(80, 0, 0.0052); g.cam.snap = 1; v(); const e = g.G.camera.matrixWorld.elements, d = g.player.pos.clone().set(-e[8], -e[9], -e[10]).transformDirection(M); out.vista = ['vista', d.x, 0]; return out;
  });
  const bien = { der: (x) => x > 1, izq: (x) => x < -1, del: (x, z) => z > 1, atr: (x, z) => z < -1, vista: (x) => x > 0.05 }, mal = Object.entries(R).filter(([, [k, x, z]]) => !bien[k](x, z));
  ok(!mal.length, `mandos en pantalla: ${Object.keys(R).length - mal.length} de ${Object.keys(R).length}`); for (const [n, v] of mal.slice(0, 12)) console.log('   ', n, v.map((q) => (q.toFixed ? q.toFixed(1) : q)).join(' '));
});
