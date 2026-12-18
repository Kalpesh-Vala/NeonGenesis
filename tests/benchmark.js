import { cpus, platform, arch } from 'node:os';
import { Game, initial } from '../src/game.js';
import { operator } from '../src/operators.js';
import { random } from '../src/world.js';
console.log(process.version, platform(), arch(), cpus()[0]?.model);
console.log('Simulation only, fixed 60 Hz, 60 warmup and 360 measured ticks. No graphics or network.');
for (const count of [100, 250, 500]) {
  const g = new Game(operator(initial('benchmark'))),
    s = g.s,
    rng = random(count);
  s.bots = [];
  s.p.immune = 1e5;
  while (s.bots.length < count) {
    const x = rng() * 1500 - 750,
      y = rng() * 1500 - 750;
    if (!g.world.collision(x, y, 25) && Math.hypot(x, y) < 790) g.spawn(s.bots.length % 5, x, y, {
      raid: true,
      alert: 60
    });
  }
  // Raid units stay simulated even when far from the pilot.
  const samples = [];
  for (let n = 0; n < 420; n++) {
    const t = performance.now();
    g.step(1 / 60, {});
    const ms = performance.now() - t;
    if (g.active.length !== count) throw Error('Inactive entity in sample');
    if (n >= 60) samples.push(ms);
  }
  samples.sort((a, b) => a - b);
  const total = samples.reduce((a, b) => a + b, 0);
  console.log(count, 'active | mean', (total / samples.length).toFixed(3), 'ms | p95', samples[341].toFixed(3), 'ms | max', samples.at(-1).toFixed(3), 'ms');
}
