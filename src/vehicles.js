import { dist } from './world.js';
// model, top speed, acceleration, mass radius, hull, armor, endurance, shot, delay, capacity, cost
export const chassis = [
  ['Cybercycle', 450, 650, 17, 160, .15, 85, 21, .12, 25, [18, 3, 0, 2, 1]],
  ['Armored rover', 294, 406, 23, 430, .42, 120, 52, .27, 90, [38, 4, 0, 6, 3]],
  ['Hoverboard', 360, 510, 15, 100, .05, 120, 31, .18, 12, [16, 10, 2, 1]],
  ['Combat mech', 217, 750, 24, 520, .46, 120, 85, .41, 44, [55, 14, 6, 6, 3, 1]],
  ['Siege tank', 177, 218, 28, 740, .61, 105, 155, .85, 120, [74, 14, 2, 9, 5, 2]]
];
export const paints = ['#28f4ff', '#ff3985', '#ffb84b', '#ab8cff', '#7ce879'];
export const mount = s => s.v2?.fleet[s.v2.ride];
export function vehicle(g, action, index) {
  const {
      s
    } = g,
    {
      v2: v,
      p
    } = s;
  if (!v || g.dead) return false;
  if (action === 'order') {
    if (!Number.isInteger(index) || index < 0) return false;
    const model = chassis[index];
    if (!model || v.fleet.length >= 8 || !g.can(model[10])) return false;
    const a = g.free(p, 82);
    if (g.world.collision(a.x, a.y, model[3]) || dist(p, a) > 135 || v.fleet.some(f => dist(f, a) < 45)) return false;
    g.pay(model[10]);
    v.fleet.push({
      ...a,
      type: index,
      hp: model[4],
      fuel: model[6],
      cargo: 0,
      paint: index,
      vx: 0,
      vy: 0,
      heading: 0
    });
    g.notify('Vehicle delivered · press V to board');
    return true;
  }
  if (action === 'toggle') {
    if (v.ride !== -1) {
      const f = mount(s);
      f.vx = f.vy = 0;
      v.ride = -1;
      return true;
    }
    let best = 108;
    for (const [id, other] of v.fleet.entries()) if (dist(p, other) < best && g.world.clear(p, other)) {
      best = dist(p, other);
      index = id;
    }
    action = 'board';
  }
  const f = v.fleet[index];
  if (!f || dist(f, p) > 135) return false;
  const a = chassis[f.type];
  if (action === 'board' && v.ride === -1 && g.world.clear(p, f)) {
    p.x = f.x;
    p.y = f.y;
    v.ride = index;
    p.dodge = 0;
  } else if (action === 'paint') f.paint = (f.paint + 1) % paints.length;else if (action === 'repair' && f.hp < a[4] && g.pay([Math.ceil((a[4] - f.hp) / 35)])) f.hp = a[4];else if (action === 'refill' && f.fuel < a[6] && g.pay(f.type === 2 || f.type === 3 ? [0, 5] : [0, 0, 0, 0, 2])) f.fuel = a[6];else if (action === 'load' && f.cargo < a[9] && s.stock[0] > 0) {
    const n = Math.min(10, a[9] - f.cargo, s.stock[0]);
    s.stock[0] -= n;
    f.cargo += n;
  } else if (action === 'unload' && f.cargo > 0 && g.cap > s.stock[0]) {
    const n = Math.min(10, g.cap - s.stock[0], f.cargo);
    s.stock[0] += n;
    f.cargo -= n;
  } else return false;
  return true;
}
export function drive(g, i, dt) {
  const {
      p
    } = g.s,
    f = mount(g.s),
    a = chassis[f.type];
  const dx = i.dx || 0,
    dy = i.dy || 0,
    n = Math.max(1, Math.hypot(dx, dy)),
    top = f.fuel > 0 ? a[1] : 0;
  const ease = 1 - Math.exp(-dt * a[2] / a[1] * (f.type === 2 ? 1.2 : 2.6));
  f.vx += (dx / n * top - f.vx) * ease;
  f.vy += (dy / n * top - f.vy) * ease;
  if (Math.hypot(f.vx, f.vy) > 10) {
    f.heading = Math.atan2(f.vy, f.vx);
    g.world.move(p, f.vx * dt, f.vy * dt, a[3]);
    f.fuel = Math.max(0, f.fuel - dt);
    f.x = p.x;
    f.y = p.y;
    if ((f.engine = (f.engine || 0) - dt) < 0) {
      g.sound('engine', f.type);
      f.engine = .22;
    }
  }
  i.dodge = false;
  if (i.attack) mountedShot(g);
}
export function mountedShot(g) {
  const {
      p
    } = g.s,
    f = mount(g.s),
    a = chassis[f.type];
  if (p.cd > 0 || f.fuel <= 0) return;
  p.cd = a[8];
  f.fuel = Math.max(0, f.fuel - .2);
  g.fire(p, p.angle, 810, a[7], paints[f.paint], false, f.type > 2 ? 100 : 0);
  g.sound('gun', f.type + 3);
}
export function impact(g, n) {
  const s = g.s,
    v = s.v2,
    f = mount(s);
  f.hp -= n * (1 - chassis[f.type][5]);
  if (f.hp <= 0) {
    g.explode(f, 128, '#ff7134');
    v.fleet.splice(v.ride, 1);
    v.ride = -1;
    s.p.immune = 1;
    g.notify('Vehicle destroyed · cargo lost');
  }
}
