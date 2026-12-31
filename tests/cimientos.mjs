// Ningún edificio flota ni se hunde: el suelo de la puerta queda a ras y los bordes no bajan más que el zócalo. node tests/cimientos.mjs
import { createRequire } from 'node:module';
import { serve } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const port = 8071, srv = await serve(port), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage();
await p.goto(`http://localhost:${port}/?q=0`); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 90000 });
const mal = await p.evaluate(async () => {
  const { EDIFICIOS } = await import('/js/arquitectura.js'), { heightAt } = await import('/js/terrain.js'), M = [];
  EDIFICIOS.forEach(([x, z, ry, w, d, y, px = 0], i) => { const h = (a, c) => heightAt(x + a * Math.cos(ry) + c * Math.sin(ry), z - a * Math.sin(ry) + c * Math.cos(ry)) - y, puerta = h(px, d / 2 + 0.5); if (Math.abs(puerta) > 0.15) M.push(`${i} (${x},${z}): la puerta queda a ${(-puerta).toFixed(2)} m del suelo`); for (let k = 0; k <= 8; k++) for (const [a, c] of [[w * (k / 8 - 0.5), d / 2], [w * (k / 8 - 0.5), -d / 2], [w / 2, d * (k / 8 - 0.5)], [-w / 2, d * (k / 8 - 0.5)]]) if (h(a, c) < -0.95) { M.push(`${i} (${x},${z}): asoma el hueco bajo la pared`); return; } });
  return [EDIFICIOS.length, M];
});
console.log(mal[1].length ? 'MAL\n' + mal[1].join('\n') : `BIEN: ${mal[0]} edificios asentados`); await b.close(); srv.close(); process.exit(mal[1].length ? 1 : 0);
