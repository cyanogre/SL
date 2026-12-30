// Juega las 12 misiones en tres tramos independientes: node tests/misiones.mjs [1|2|3]; sin número, los tres a la vez.
import { spawn } from 'node:child_process';
import { play, helpers } from './harness.mjs';
const part = +process.argv[2];
if (!part) { const c = await Promise.all([1, 2, 3].map((n) => new Promise((r) => { let o = ''; const k = spawn(process.execPath, [process.argv[1], n]); k.stdout.on('data', (d) => (o += d)); k.stderr.on('data', (d) => (o += d)); k.on('close', (e) => { console.log(`--- tramo ${n}\n${o}`); r(e); }); }))); process.exit(c.some(Boolean) ? 1 : 0); }
await play(async (p, ok) => {
  await p.evaluate(helpers); const ev = (f, a) => p.evaluate(f, a), done = (q) => ev((q) => game.S.done.includes(q), q);
  await ev(() => { game.manual = true; document.querySelector('[data-a=n]').click(); }); await p.fill('#nm', 'Prueba'); await p.click('[data-go]'); ok(await ev(() => new Promise((r) => setTimeout(r, 9000)).then(T.idle)), 'intro');
  const talk = (id) => ev((id) => T.talk(id), id), use = (id) => ev((id) => T.use(id), id), fish = (...a) => ev((a) => T.fish(...a), a);
  const seed = (done, inv = {}) => ev(([done, inv]) => { const S = game.S; S.q = {}; S.done = done; S.inv = { cana: 1, cebo: 9, ...inv }; S.stamps = []; S.hour = 9; game.vil.reset(); game.sync(); }, [done, inv]);
  if (part === 1) {
  await talk('sachi'); await talk('gen'); ok(await ev(() => game.S.inv.cana === 1), 'caña'); console.log('  lances hasta el aji:', await fish(20, 186.2, 0, 'aji')); await talk('sachi'); ok(await done('llegada'), 'llegada');
  await talk('riku'); for (const s of ['santuario', 'bambu', 'estanque', 'playa', 'grullas', 'viento', 'onsen', 'faro', 'cima']) await use(s); ok(await ev(() => game.S.stamps.length === 9), '9 sellos'); await talk('riku'); ok(await done('sellos'), 'sellos'); await talk('riku'); ok(await ev(() => game.S.q.cima?.s === 1), 'cima avanza con los sellos ya puestos'); await talk('riku'); ok(await done('cima'), 'cima');
  }
  if (part === 2) {
  await seed(['llegada']);
  await talk('mio'); const cat = () => ev(async () => { const c = game.vil.cats.find((c) => c.name === 'Mochi'); if (!T.at(c.x, c.z, (f) => f.kind === 'cat')) throw Error('Mochi inalcanzable ' + [c.x, c.z]); game.act(); return T.idle(); }); await cat(); console.log('  lances hasta la iwashi:', await fish(20, 186.2, 0, 'iwashi')); await cat(); await talk('mio'); ok(await done('mochi'), 'mochi');
  await talk('nao'); for (const k of ['hana', 'isamu', 'chiyo', 'nao']) await talk(k); ok(await done('reparto'), 'reparto');
  await talk('tadashi'); const J = await ev(() => game.G.world.inter.filter((e) => e.kind === 'jizo').map((e) => e.id)); for (const j of J) await use(j); await talk('tadashi'); ok(await done('jizo'), 'jizo');
  await talk('isamu'); await talk('chiyo'); await ev(() => { game.S.hour = 20.5; }); const lv = await ev(() => game.G.world.inter.find((e) => e.kind === 'lever').id); await use(lv); ok(await ev(() => game.beam), 'faro encendido'); await talk('isamu'); ok(await done('faro'), 'faro');
  }
  if (part === 3) {
  await seed(['llegada', 'sellos', 'mochi', 'reparto', 'jizo', 'faro']);
  await talk('hana'); await use('sombrero'); await use('kakashi'); await talk('hana'); ok(await done('sombrero'), 'sombrero');
  await ev(() => { game.S.hour = 9; game.vil.reset(); }); const pick = (id, n) => ev(async ([id, n]) => { for (const f of game.forage.filter((f) => f.id === id && f.m.visible)) { if ((game.S.inv[id] || 0) >= n) break; if (!T.at(f.x, f.z, (e) => e === f)) { T.log.push(['no alcanzo', id, f.x, f.z]); continue; } game.act(); await T.idle(); } return game.S.inv[id]; }, [id, n]);
  await talk('chiyo'); await pick('yomogi', 5); await talk('chiyo'); ok(await done('hierbas'), 'hierbas'); await talk('emi'); await pick('vidrio', 6); await talk('emi'); ok(await done('colores'), 'colores');
  await ev(() => { game.S.hour = 9; for (const k of 'abcdef') game.S.fish[k] ||= { n: 1, max: 1 }; game.vil.reset(); }); await talk('gen'); ok(await ev(() => !!game.S.q.nushi), 'nushi aceptada'); await ev(() => { for (const k of 'abcdef') delete game.S.fish[k]; });
  const sp = await ev(() => { for (let a = 0; a < 6.28; a += 0.1) for (let r = 12; r < 23; r += 0.5) { const x = 72 + Math.sin(a) * r, z = -28 + Math.cos(a) * r; if (game.G.col.blocked(x, z, 0.4)) continue; T.tp(x, z, a + Math.PI); if (game.fishing.spot()?.zone === 'estanque') return [x, z, a + Math.PI]; } }); ok(!!sp, 'orilla del estanque'); await ev(() => { game.S.hour = 5; game.player.st = 100; }); console.log('  lances hasta el nushi:', await fish(...sp, 'nushi')); await talk('gen'); ok(await done('nushi'), 'nushi');
  await talk('tadashi'); for (const k of ['gen', 'mio', 'hana', 'emi', 'chiyo']) await talk(k); ok(await ev(() => game.S.inv.farolillo === 5), '5 farolillos'); for (let i = 0; i < 5; i++) await use('hook' + i);
  await ev(async () => { game.S.hour = 19.2; T.tp(24, 128, 0); for (let i = 0; i < 3; i++) game.step(1 / 30); }); ok(await ev(() => game.mode === 'cut'), 'empieza el festival');
  for (let i = 0; i < 14 && !(await done('linternas')); i++) await ev(() => T.idle()); ok(await done('linternas'), 'linternas'); ok(await ev(() => !!game.S.flags.fest), 'festival celebrado');
  await ev(async () => { T.at(game.it('casa')?.x ?? -30, game.it('casa')?.z ?? 101, (f) => f.kind === 'home'); game.act(); await T.idle(); }); const d = await ev(() => [game.S.day, game.S.hour]); ok(d[1] > 6 && d[1] < 7, 'dormir hasta la mañana');
  const l = await ev(() => T.log); const F = l.filter((x) => typeof x[1] === 'boolean'); console.log(`  pesca: ${F.length} lances, ${F.filter((x) => x[1]).length} capturas; no alcanzados: ${JSON.stringify(l.filter((x) => typeof x[1] !== 'boolean'))}`);
  await ev(() => game.save()); await p.reload(); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 60000 }); await p.click('[data-a=c]'); await p.waitForFunction("game.mode==='play'"); ok(await done('linternas'), 'la partida se recupera');
  }
});
