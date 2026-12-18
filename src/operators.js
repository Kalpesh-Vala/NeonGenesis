import { weapons, recipes } from './data.js';
import { clamp, dist, hash, random } from './world.js';
export const classes = [
// Call sign, accent, HP, shield, energy, speed, passives, active abilities and ultimate
['Titan', '#ffb54d', 155, 80, 85, .9, 'Front armor −30% · melee +40%', ['Bulwark', 'Aftershock', 'Fortify', 'Iron dawn']],
  ['Phantom', '#dd8aff', 92, 40, 120, 1.19, 'Long dodge · +70% from cloak', ['Veil', 'Blink', 'Backstab', 'Nightfall']],
  ['Netrunner', '#49f3ff', 98, 52, 150, 1, 'Permanent drone · quick charge', ['Hijack', 'Static', 'Overclock', 'Blackout']],
  ['Ranger', '#a2ff72', 110, 50, 100, 1.08, 'Deep scan · stabilized fire', ['Deadeye', 'Slipstream', 'Snare', 'Arrow storm']],
  ['Sentinel', '#45ffd3', 125, 65, 110, .97, 'Passive healing · stronger medkits', ['Mend', 'Restore', 'Sanctuary', 'Resurgence']],
  ['Reaper', '#ff487d', 105, 38, 128, 1.05, 'Plasma +35% · siphon on kill', ['Flare', 'Rupture', 'Blood rush', 'Supernova']]
];
export const skills = [
  ['Absorb damage for 3s', 'Stun within 245 units', 'Refill shield and gain frontal guard', 'Shockwave and 6s invulnerability'],
  ['Hide from sensors for 6s', 'Warp up to 240 units', 'Warp behind a nearby enemy and strike', 'Cloak and strike nearby enemies'],
  ['Turn a nearby machine against its squad', 'Freeze nearby machines', 'Deploy two drones for 12s', 'Freeze and overload the district'],
  ['Double damage for 5s', 'Sprint freely at high speed', 'Plant a mine at your feet', 'Precision strike at your aim point'],
  ['Restore 55 HP', 'Recover shield and energy', 'Repair nearby structures', 'Full recovery and settlement repair'],
  ['Plasma burst at cursor', 'Explode enemies near you', 'Overdrive weapons for 6s', 'Ignite a wide plasma storm']
];
export const appearance = {
  body: ['Athletic', 'Heavy', 'Agile'],
  face: ['Oval', 'Angular', 'Round'],
  skin: ['#f4c49a', '#c47d53', '#784331', '#452728'],
  hair: ['Sweep', 'Crest', 'Buzz', 'Braids'],
  hairColor: ['#182039', '#a8edff', '#ea346f', '#fcba55'],
  eyes: ['#43f5ff', '#a9fa61', '#ff458d', '#ffb633'],
  armor: ['Scout', 'Vanguard', 'Bastion'],
  helmet: ['Open', 'Visor', 'Sealed'],
  outfit: ['Night', 'Steel', 'Ivory'],
  accessory: ['Scarf', 'Comms', 'Halo'],
  theme: classes.map(c => c[1]).concat('#fff2b6')
};
export const tiers = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
export const guns = [
// id matches weapons. magazine, ammo index, projectile speed, count, scatter, explosion
[32, 0, 830, 1, .02, 0],
  [0, 0, 0, 1, 0, 0],
  [6, 1, 670, 7, .078, 0],
  [10, 2, 640, 1, .02, 112],
  [4, 2, 1180, 1, .007, 0],
  [42, 0, 780, 1, .082, 0],
  [15, 0, 1080, 1, .009, 0],
  [24, 0, 875, 3, .045, 0],
  [5, 1, 470, 1, .035, 144],
  [8, 2, 755, 2, .055, 80],
  [55, 0, 805, 1, .055, 0],
  [8, 1, 590, 5, .125, 0],
  [22, 2, 990, 1, .018, 40],
  [3, 0, 1190, 1, .003, 0],
  [12, 1, 600, 2, .18, 100],
  [18, 0, 850, 1, .035, 0],
  [6, 2, 555, 1, .025, 180],
  [30, 2, 940, 1, .01, 0],
  [4, 1, 720, 11, .05, 0],
  [9, 2, 1080, 3, .032, 65]
];
export const ammo = ['Kinetic', 'Shells', 'Ion'];
export const attachment = ['Stock', 'Stabilizer', 'Amplifier', 'Quick mag'];
const extra = [
  ['Wasp SMG', 10, .067, 0, 'Common', 'Rapid suppression'],
  ['Meridian DMR', 52, .32, 0, 'Uncommon', 'Precise long-range rounds'],
  ['Trident', 14, .25, 0, 'Rare', 'Three-round fan'],
  ['Breach mortar', 118, .92, 0, 'Rare', 'Slow blast shells'],
  ['Aurora', 47, .44, 8, 'Epic', 'Twin ion bursts'],
  ['Bison LMG', 22, .115, 0, 'Uncommon', 'Heavy magazine'],
  ['Sawtooth', 25, .53, 0, 'Common', 'Wide pellet sweep'],
  ['Solstice', 31, .18, 3, 'Rare', 'Small blast radius'],
  ['Longbow', 155, .91, 0, 'Epic', 'High velocity sniper'],
  ['Hydra', 58, .6, 0, 'Epic', 'Twin explosive shells'],
  ['Kestrel', 32, .2, 0, 'Common', 'Light sidearm'],
  ['Eclipse', 149, .86, 16, 'Legendary', 'Wide implosion'],
  ['Needle', 23, .095, 3, 'Rare', 'Ion repeater'],
  ['Avalanche', 21, .82, 0, 'Epic', 'Eleven flechettes'],
  ['Starforge', 61, .55, 13, 'Legendary', 'Triple plasma array']
];
weapons[0][4] = weapons[1][4] = 'Common';
weapons[0][5] = 'Self-replenishing kinetic supply';
for (const [i, w] of extra.entries()) {
  weapons.push(w);
  const t = tiers.indexOf(w[4]);
  recipes.push([w[0], w[5], [14 + t * 7, 4 + t * 2, t * 2, 2 + t, 0, Math.max(0, t - 2)], i + 5]);
}
export function gear(s, id) {
  const v = s.v2;
  if (!v.equipment[id]) {
    const roll = random(hash(s.seed + '-' + v.serial++ + '-' + id));
    v.equipment[id] = {
      power: Math.floor(roll() * 14),
      spread: Math.floor(roll() * 13),
      durability: 100,
      mod: 0,
      rank: 0,
      mag: guns[id][0]
    };
  }
  return v.equipment[id];
}
export function operator(s, look = {}) {
  const p = s.p;
  const cls = classes[look.cls] ? Number(look.cls) : 0;
  const style = {
    name: String(look.name || 'Nova').replace(/[<>&"]/g, '').trim().slice(0, 18) || 'Nova',
    cls
  };
  for (const [k, opts] of Object.entries(appearance)) style[k] = Number.isInteger(look[k]) && opts[look[k]] ? look[k] : k === 'theme' ? cls : 0;
  s.version = 2;
  s.v2 = {
    look: style,
    serial: 0,
    equipment: {},
    mastery: Array(20).fill(0),
    skill: [0, 0, 0, 0],
    cool: [0, 0, 0, 0],
    classXP: 0,
    ammo: [110, 38, 60],
    reload: 0,
    recoil: 0,
    charge: 0,
    combo: 0,
    mines: [],
    buff: {},
    logs: [],
    history: [],
    historySequence: 0,
    fleet: [],
    ride: -1,
    activated: [],
    cleared: [],
    factions: []
  };
  for (const w of p.weapons) gear(s, w);
  if (s.time === 0) {
    p.hp = classes[cls][2];
    p.shield = classes[cls][3];
    p.energy = classes[cls][4];
  }
  return s;
}
export function buff(s, id) {
  return !!s.v2 && s.v2.buff[id] > s.time;
}
function warp(g, point) {
  const p = g.s.p,
    d = dist(p, point),
    a = Math.atan2(point.y - p.y, point.x - p.x);
  for (let i = 0; i < Math.min(240, d) - 5; i += 6) g.world.move(p, Math.cos(a) * 6, Math.sin(a) * 6, 14);
}
export function mine(g) {
  const {
    p,
    v2: v
  } = g.s;
  if (v.mines.length >= 8 || !g.pay([3, 1])) return false;
  v.mines.push({
    x: p.x,
    y: p.y
  });
  g.sound('build');
  return true;
}
export function cast(g, i) {
  const {
      s
    } = g,
    {
      v2: v,
      p
    } = s;
  if (!v || !Number.isInteger(i) || i < 0 || i > 3 || v.cool[i] > 0 || g.dead || v.ride !== -1) return false;
  const n = v.look.cls * 4 + i,
    r = 1 + v.skill[i] * .2,
    energy = [10, 16, 22, 45][i];
  if (p.energy < energy) {
    g.notify('Insufficient suit energy');
    return false;
  }
  const target = g.aim && dist(g.aim, p) < 700 ? g.aim : p;
  const pack = s.bots.filter(e => e.hp > 0 && dist(e, p) < 350).sort((a, b) => dist(a, p) - dist(b, p));
  const nearest = pack[0];
  const boost = (id, t) => v.buff[id] = s.time + t * r;
  const blast = (at, size, damage, stun = false) => {
    g.area(at, size, damage * r, stun);
    g.explode(at, size, classes[v.look.cls][1]);
  };
  if ([6, 8].includes(n) && !nearest) {
    g.notify('No machine in range');
    return false;
  }
  p.energy -= energy;
  switch (n) {
    case 0:
      p.immune = 3 * r;
      break;
    case 1:
      blast(p, 245, 65, true);
      break;
    case 2:
      p.shield = p.maxShield;
      boost('guard', 8);
      break;
    case 3:
      p.immune = 6 * r;
      blast(p, 365, 270);
      break;
    case 4:
      boost('cloak', 6);
      break;
    case 5:
      warp(g, target);
      p.immune = .5;
      break;
    case 6:
      warp(g, nearest);
      g.hit(nearest, 160 * r, true);
      p.immune = 1;
      break;
    case 7:
      boost('cloak', 8);
      for (const e of pack) g.hit(e, 245 * r, true);
      break;
    case 8:
      nearest.hacked = 7 * r;
      nearest.stun = 7 * r;
      break;
    case 9:
      blast(p, 300, 35, true);
      for (const e of pack) e.stun = 4 * r;
      break;
    case 10:
      boost('drones', 12);
      g.grid();
      break;
    case 11:
      blast(p, 530, 270, true);
      for (const e of pack) e.stun = 6 * r;
      break;
    case 12:
      boost('focus', 5);
      break;
    case 13:
      boost('haste', 7);
      break;
    case 14:
      v.mines.push({
        x: p.x,
        y: p.y
      });
      if (v.mines.length > 8) v.mines.shift();
      break;
    case 15:
      blast(target, 220, 430);
      break;
    case 16:
      p.hp = Math.min(p.maxHp, p.hp + 55 * r);
      break;
    case 17:
      p.shield = p.maxShield;
      p.energy = p.maxEnergy;
      break;
    case 18:
    case 19:
      for (const b of s.base) if (n === 19 || dist(p, b) < 420) b.hp = Math.min(b.max, b.hp + 170 * r);
      if (n === 19) {
        p.hp = p.maxHp;
        p.shield = p.maxShield;
        p.immune = 4;
      } else boost('guard', 6 * r);
      g.grid();
      break;
    case 20:
      blast(target, 98, 95);
      break;
    case 21:
      blast(p, 238, 125);
      break;
    case 22:
      boost('focus', 6);
      boost('haste', 6);
      break;
    case 23:
      blast(p, 440, 490);
      break;
  }
  v.classXP += 5;
  v.cool[i] = [7, 10, 15, 44][i] / (1 + v.skill[i] * .1);
  g.effect(p.x, p.y, classes[v.look.cls][1], 'ring', .4, 90);
  g.sound('skill');
  g.notify(classes[v.look.cls][7][i]);
  return true;
}
export function reload(g) {
  const {
    p,
    v2: v
  } = g.s;
  if (!v || v.reload > 0 || p.weapon === 1) return;
  const w = p.weapon,
    a = gear(g.s, w);
  if (a.mag === guns[w][0]) return;
  if (w && !v.ammo[guns[w][1]]) {
    g.notify('Fabricate ammunition in Arsenal');
    return;
  }
  v.reload = a.mod === 3 ? .52 : .93;
  v.reloading = w;
  g.sound('build');
}
export function maintain(g, dt) {
  const {
      s
    } = g,
    {
      v2: v,
      p
    } = s;
  if (!v) return;
  for (let i = 0; i < 4; i++) v.cool[i] = Math.max(0, v.cool[i] - dt);
  v.recoil = Math.max(0, v.recoil - dt * .48);
  if (v.reload > 0 && (v.reload -= dt) <= 0) {
    const w = v.reloading,
      a = gear(s, w),
      [cap, k] = guns[w],
      n = Math.min(cap - a.mag, w ? v.ammo[k] : cap);
    if (w) v.ammo[k] -= n;
    a.mag += n;
    v.reload = 0;
  }
  if (v.look.cls === 4) p.hp = Math.min(p.maxHp, p.hp + dt * 1.2);
  if (v.look.cls === 2) p.energy = Math.min(p.maxEnergy, p.energy + dt * 4);
  for (let i = v.mines.length - 1; i >= 0; i--) {
    const point = v.mines[i];
    if (s.bots.some(e => dist(e, point) < 70)) {
      g.explode(point, 152, '#ff8945');
      g.area(point, 152, 182, true);
      v.mines.splice(i, 1);
    }
  }
}
export function execute(g) {
  const {
      p,
      bots
    } = g.s,
    e = bots.find(a => a.hp > 0 && a.hp <= a.max * .28 && dist(a, p) < 116 && g.world.clear(p, a));
  if (g.s.v2.ride >= 0) return;
  if (!e) {
    g.notify('Finish a nearby machine below 28% HP');
    return;
  }
  g.effect(e.x, e.y, '#ffa0ea', 'beam', .31, 18);
  g.hit(e, e.hp + 1, true);
  p.immune = .5;
}
export function damageFactor(s, w) {
  const v = s.v2,
    a = gear(s, w),
    cls = v.look.cls;
  return (1 + a.power * .01 + a.rank * .12 + (a.mod === 2 ? .24 : 0) + Math.min(.2, v.mastery[w] * .001)) * (cls === 0 && w === 1 ? 1.4 : cls === 5 && guns[w][1] === 2 ? 1.35 : 1) * (a.durability > 0 ? 1 : .55) * (buff(s, 'cloak') && cls === 1 ? 1.7 : 1) * (buff(s, 'focus') ? 2 : 1);
}
export function prepareShot(g) {
  const {
      s
    } = g,
    {
      v2: v,
      p
    } = s,
    w = p.weapon,
    a = gear(s, w);
  if (v.reload > 0) return null;
  if (w !== 1 && !a.mag) {
    reload(g);
    return null;
  }
  if (w !== 1) a.mag--;
  const [,, speed, count, scatter, blast] = guns[w];
  const spread = (a.mod === 1 ? .35 : 1) * (v.look.cls === 3 ? .56 : 1) * (1 + a.spread * .01);
  const dir = p.angle + (hash(s.seed + v.mastery[w]) % 201 / 100 - 1) * (v.recoil + (count === 1 ? scatter : 0)) * spread;
  v.recoil = Math.min(.14, v.recoil + .035);
  const charge = 1 + Math.min(v.charge, 1.4);
  v.charge = 0;
  v.combo = w === 1 && v.lastSwing > s.time - .72 ? (v.combo + 1) % 3 : 0;
  if (w === 1) v.lastSwing = s.time;
  a.durability = clamp(a.durability - (a.mod === 2 ? .43 : .2), 0, 100);
  v.mastery[w]++;
  if (w !== 1 && !a.mag) reload(g);
  return {
    dir,
    speed,
    count,
    scatter: scatter * spread,
    blast,
    factor: damageFactor(s, w) * charge * (1 + v.combo * .35)
  };
}
export function improve(g, kind, id) {
  const {
      s
    } = g,
    {
      p,
      v2: v
    } = s,
    a = gear(s, p.weapon);
  if (kind === 'mod' && attachment[id] && a.mod !== id && g.pay([6, 2, 0, 1])) a.mod = id;else if (kind === 'fix' && a.durability < 100 && g.pay([5])) a.durability = 100;else if (kind === 'rank' && a.rank < 4 && g.pay([12, 4, 2])) a.rank++;else if (kind === 'ammo' && ammo[id] && v.ammo[id] < 999 && g.pay([4, 2])) v.ammo[id] = Math.min(999, v.ammo[id] + [60, 18, 28][id]);else if (kind === 'train' && v.skill[id] < 3 && v.skill.reduce((x, y) => x + y, 0) < p.level + Math.floor(v.classXP / 100)) v.skill[id]++;else return false;
  g.sound('build');
  return true;
}
