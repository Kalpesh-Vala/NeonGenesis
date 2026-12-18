import { dist, random, hash } from './world.js';
import { weapons, goods, enemies, recipes } from './data.js';
import { gear, tiers } from './operators.js';
export const houses = [
  ['Neon Vanguard', 'Marshal Vega', '#3ee4ff', 'Fortify the bridges', 0, 1, 'We trade steel for safe passage. Protect the line.'],
  ['Machine Collective', 'Node 47', '#c493ff', 'Reclaim the grid', 1, 0, 'Consensus favors synthesis. Resistance raises our price.'],
  ['Crimson Syndicate', 'Rook', '#ff5272', 'Control fuel depots', 4, 4, 'Every road pays a toll. Friends get a discount.'],
  ['Forgotten Colonists', 'Eli Sol', '#8bfc90', 'Revive the green belt', 2, 3, 'Our seeds survived the fires. Help us find water.']
];
export const zones = [
  ['Hull Nine', 'Spaceport hangar', -4096, 3072, 7, 0, 4, 'Coolant breach. Stay clear of the engine vents.', 'The last shuttle launched empty. The flight recorder still hears breathing.'],
  ['Deep Helix', 'Subterranean laboratory', 4096, 1024, 8, 2, 3, 'Disable the reactor by purging its three relays.', 'The growth tanks were built to preserve memories. One still holds Mira’s voice.'],
  ['Black Vault', 'Classified arsenal', 3072, -4096, 9, 4, 1, 'Cut the power to unmask the hidden command chamber.', 'An empty suit signed the final evacuation order. The operator was already dead.']
];
export const bosses = [
  ['LEVIATHAN', 1850, 84, 29, 770, 328, 16, 1.7, '#ff9d38'],
  ['THE ARCHITECT', 1630, 70, 28, 760, 370, 13, 1.8, '#ba77ff'],
  ['VOID REAPER', 1440, 132, 24, 785, 224, 14, 1.35, '#fc326e']
];
enemies.push(...bosses);
const towns = ['Aegis Station', 'Arc Furnace', 'Ember Gate', 'Moss Landing', 'North Ferry', 'Spindle', 'Starfall', 'Old Canal'];
const coordinates = [
  [-1024, 1024],
  [1536, -1024],
  [-2048, -1024],
  [1536, 2048],
  [-1024, -2048],
  [2560, 512],
  [-2048, 2560],
  [512, 1536]
];
export function initialize(s) {
  const v = s.v2;
  if (!v || v.factions.length) return;
  v.factions = houses.map((h, i) => ({
    rep: [10, -28, -16, 5][i],
    stock: [80, 20, 15, 17, 11, 5],
    units: 4,
    tech: 1,
    allies: [],
    action: 'Gather',
    turn: 0
  }));
  v.towns = coordinates.map(([x, y], i) => ({
    x,
    y,
    id: i,
    owner: i < 4 ? i : -1,
    name: towns[i],
    kind: 'town',
    hp: i < 4 ? 150 : 0,
    buildings: i < 4 ? 1 : 0
  }));
  v.gates = zones.map(([name,, x, y], i) => ({
    x,
    y,
    name,
    id: i,
    kind: 'gate'
  }));
  const rnd = random(hash(s.seed + '-events'));
  v.caches = [];
  for (let i = 0; i < 9; i++) {
    for (let attempt = 0; attempt < 32; attempt++) {
      const x = 512 * (Math.floor(rnd() * 15) - 7),
        y = 512 * (i % 2 ? -1 : 1) * (3 + Math.floor(rnd() * 6)) + 128;
      const item = {
        x,
        y,
        name: 'Echo ' + (i + 1),
        kind: 'echo',
        id: i
      };
      if (v.towns.some(o => dist(item, o) < 260) || v.gates.some(o => dist(item, o) < 640) || v.caches.some(o => dist(item, o) < 390)) continue;
      v.caches.push(item);
      break;
    }
  }
  v.stations = [{
    name: 'Haven rail',
    kind: 'station',
    x: 0,
    y: -192,
    id: 0
  }, ...v.towns.slice(0, 4).map((t, i) => ({
    kind: 'station',
    x: t.x,
    y: t.y + 128,
    name: t.name + ' rail',
    id: i + 1
  }))];
  v.route = null;
  v.fields = [];
  v.market = {
    stock: [120, 20, 15, 16, 13, 7],
    rep: 0
  };
}
export function factionTurn(g) {
  const {
      s
    } = g,
    v = s.v2;
  for (const [i, f] of v.factions.entries()) {
    const h = houses[i],
      own = v.towns.filter(t => t.owner === i),
      rnd = random(hash(s.seed + ':' + i + ':' + f.turn++));
    const goodsRate = 1 + own.reduce((n, t) => n + t.buildings, 0);
    for (let j = 0; j < 6; j++) f.stock[j] = Math.min(300, f.stock[j] + (j === h[4] ? goodsRate * 2 : j === 0 ? goodsRate : 1));
    // Neighboring leaders offer mutual protection only when their strength is comparable.
    const ally = v.factions[(i + 1) % 4];
    if (f.turn % 7 === 0 && i % 2 === 0) {
      const accord = Math.abs(ally.units - f.units) <= 2 && f.stock[h[4]] > 5;
      f.allies = accord ? [i + 1] : [];
      ally.allies = accord ? [i] : [];
    }
    if (f.allies.length) {
      const partner = v.factions[f.allies[0]],
        product = h[4];
      if (f.stock[product] > 2) {
        f.stock[product] -= 2;
        partner.stock[product] += 2;
      }
    }
    const damaged = own.find(t => t.hp < 120);
    if (damaged && f.stock[0] >= 6) {
      f.stock[0] -= 6;
      damaged.hp += 40;
      f.action = 'Rebuilding ' + damaged.name;
    } else if (f.turn % 4 === 0 && f.tech < 8 && f.stock[2] >= 4) {
      f.stock[2] -= 4;
      f.tech++;
      f.action = 'Researching weapons';
    } else if (f.units < 4 + f.tech && f.stock[0] >= 8) {
      f.units++;
      f.stock[0] -= 8;
      f.action = 'Recruiting';
    } else if (own.some(t => t.buildings < 4) && f.turn % 3 === 0 && f.stock[0] >= 12) {
      const t = own.find(a => a.buildings < 4);
      t.buildings++;
      f.stock[0] -= 12;
      t.hp += 25;
      f.action = 'Building at ' + t.name;
    } else {
      const available = v.towns.filter(t => t.owner !== i && !f.allies.includes(t.owner));
      const neutral = available.filter(t => t.owner === -1);
      const rivals = neutral.length ? neutral : available;
      const rated = rivals.map(t => {
        const foe = v.factions[t.owner];
        const reach = own.length ? Math.min(...own.map(a => dist(a, t))) : dist(v.towns[i], t);
        const strategy = [t.buildings * 9, (foe?.tech || 1) * 4, -t.hp * .21, -reach * .012][i];
        return {
          town: t,
          score: strategy + 12 * rnd() - reach * .003
        };
      });
      const target = rated.sort((a, b) => b.score - a.score)[0]?.town;
      if (!target) continue;
      const defender = v.factions[target.owner];
      if (defender && defender.units > f.units + 1) {
        f.action = 'Retreating';
        f.units++;
        continue;
      }
      if (defender) {
        target.hp -= 10 + f.tech * 6 + f.units * 4;
        f.units = Math.max(0, f.units - 2);
        defender.units = Math.max(0, defender.units - 1);
        defender.action = 'Defending ' + target.name;
      }
      f.action = 'Assault on ' + target.name;
      if (target.hp <= 0) {
        target.owner = i;
        target.hp = 155;
        target.buildings = 1;
        f.action = 'Secured ' + target.name;
      }
    }
  }
  for (const t of v.towns) {
    if (t.owner < 0 || dist(t, s.p) > 820) continue;
    const owner = v.factions[t.owner];
    if (owner.rep < 0 && owner.units && s.bots.filter(e => e.outpost === t.id).length < 2) {
      const point = g.free(t, 105);
      g.spawn(houses[t.owner][5], point.x, point.y, {
        faction: t.owner,
        outpost: t.id,
        max: 70 + owner.tech * 22,
        hp: 70 + owner.tech * 22,
        alert: 5
      });
    }
    if (owner.rep >= 0) for (const e of s.bots) if (e.outpost === t.id && e.faction === t.owner) {
      e.hp = 0;
      g.burst(e.x, e.y, houses[t.owner][2], 6);
    }
    if (owner.rep >= 25) {
      for (const e of s.bots) if (e.faction !== t.owner && dist(e, t) < 425) g.hit(e, 35 + owner.tech * 15);
    }
  }
}
export function diplomacy(g, i, act) {
  const f = g.s.v2.factions[i];
  if (!f) return;
  if (act === 'aid' && g.pay([10, 0, 0, 2])) {
    f.rep = Math.min(100, f.rep + 18);
    f.stock[0] += 10;
    f.stock[3] += 2;
  } else if (act === 'sabotage' && g.pay([0, 8])) {
    f.units = Math.max(0, f.units - 3);
    f.rep = Math.max(-100, f.rep - 25);
    for (const t of g.s.v2.towns) if (t.owner === i) t.hp = Math.max(1, t.hp - 50);
  } else return;
  g.notify(f.rep >= 25 ? 'Alliance active · Defensive fire online' : 'Reputation ' + f.rep);
}
export function quote(g, i, buy, house = -1) {
  const v = g.s.v2,
    f = v.factions[house] || v.market;
  const base = [1, 2, 4, 3, 3, 12][i];
  const value = Math.max(2, Math.ceil(base * (1 + (18 - Math.min(36, f.stock[i])) / 42) * (1 - f.rep * .002) * (houses[house]?.[4] === i ? .75 : 1)));
  return buy ? value : Math.max(1, value - 2);
}
export const commissions = [0,1,6,7,8];
export function commissionPrice(g, id, house) {
  if(!commissions.includes(id)) return Infinity;
  const materials=recipes[id][2];
  return materials.reduce((total,n,i)=>total+n*(i===0?1:quote(g,i,true,house)),3);
}
export function exchange(g, kind, id, house, nonce) {
  const {
      s
    } = g,
    {
      v2: v,
      p,
      stock
    } = s,
    f = v.factions[house] || v.market;
  if (!Number.isInteger(house) || house < -1 || house > 3) return false;
  if (!Number.isSafeInteger(nonce) || nonce !== v.historySequence + 1 || !Number.isInteger(id)) return false;
  let cost = 0,
    desc = '';
  const buy = kind === 'buy';
  if ((buy || kind === 'sell') && id > 0 && goods[id]) {
    cost = quote(g, id, buy, house) * (buy ? 1 : -1);
    if (buy && (stock[id] >= g.cap || f.stock[id] < 1) || !buy && (!stock[id] || f.stock[0] < -cost) || stock[0] < cost || stock[0] - cost > g.cap) return false;
    f.stock[id] += buy ? -1 : 1;
    stock[id] += buy ? 1 : -1;
    desc = (buy ? 'Buy ' : 'Sell ') + goods[id];
  } else if (['purchase', 'vend'].includes(kind) && id >= 5 && weapons[id]) {
    const take = kind === 'purchase';
    cost = (26 + tiers.indexOf(weapons[id][4]) * 14) * (take ? 1 : -.5);
    if (p.weapons.includes(id) === take || stock[0] < cost || stock[0] - cost > g.cap || f.stock[0] < -cost || v.reload > 0) return false;
    if (take) {
      p.weapons.push(id);
      gear(s, id);
      p.weapon = id;
    } else {
      p.weapons = p.weapons.filter(w => w !== id);
      if (p.weapon === id) p.weapon = 0;
      delete v.equipment[id];
    }
    desc = (take ? 'Acquire ' : 'Sell ') + weapons[id][0];
  } else if (kind === 'commission' && commissions.includes(id)) {
    const [name,,materials,stat] = recipes[id];
    cost = commissionPrice(g,id,house);
    if(stock[0]<cost || materials.some((n,i)=>n>f.stock[i])) return false;
    if(id<=1 ? p.med+p.cell>=g.pack : p[stat]>=(id===8?3:5)) return false;
    materials.forEach((n,i)=>{f.stock[i]-=n});
    p[stat]++;
    g.grid();
    desc = 'Commission '+name;
  } else return false;
  stock[0] -= cost;
  f.stock[0] += cost;
  v.historySequence = nonce;
  v.history.unshift(desc + ' · ' + (cost > 0 ? '−' : '+') + Math.abs(cost) + ' metal');
  v.history.length = Math.min(20, v.history.length);
  g.sound('pickup');
  return true;
}
export function markers(v) {
  if (!v) return [];
  return [...v.towns, ...v.stations, ...v.gates, ...v.caches, ...(v.route?.keys || [])];
}
export function travel(g, id) {
  const v = g.s.v2,
    station = v.stations[id];
  if (v.ride !== -1 || !station || !v.activated.includes(id) || !v.stations.some(o => dist(o, g.s.p) < 96 && v.activated.includes(o.id)) || v.route) return false;
  if (g.world.collision(station.x, station.y, 24)) return false;
  g.s.p.x = station.x;
  g.s.p.y = station.y;
  g.load();
  g.scan();
  g.sound('level');
  return true;
}
export function encounter(g, o) {
  const {
      s
    } = g,
    v = s.v2;
  if (o.kind === 'station') {
    if (!v.activated.includes(o.id)) v.activated.push(o.id);
    g.events.open?.('rail', o);
  } else if (o.kind === 'town') {
    if (o.owner < 0) g.notify('Abandoned outpost · Territory unclaimed');else g.events.open?.('trade', o);
  } else if (o.kind === 'echo') {
    v.logs.push(o.name + ' · ' + ['We marked a safe railway below Haven.', 'Warden holds the western factories.', 'The shipyards went dark at 03:12.', 'Three relays guard the vault.'][o.id % 4]);
    v.caches.splice(v.caches.indexOf(o), 1);
    g.collect([24, 10, 4, 6, 2, 1]);
    g.xp(55);
    g.notify('Terminal log recovered · See Journal');
    for (let j = 0; j < 3; j++) {
      const q = g.free(o, 210);
      g.spawn(j, q.x, q.y, {
        alert: 5
      });
    }
  } else if (o.kind === 'gate') {
    if (v.cleared.includes(o.id)) {
      g.notify('Vault cleared · Reward secured');
      return true;
    }
    if (v.route) {
      g.notify('Finish or abandon your active expedition first');
      return true;
    }
    const zone = zones[o.id],
      keys = [];
    for (let k = 0; k < o.id + 2; k++) {
      const angle = k * Math.PI * 2 / (o.id + 2);
      const node = {
        index: k,
        kind: 'key',
        name: ['Salvage flight recorder', 'Purge cooling relay', 'Disarm vault lock'][o.id],
        x: o.x + Math.round(Math.cos(angle) * 256),
        y: o.y + Math.round(Math.sin(angle) * 256)
      };
      keys.push(node);
      for (let j = 0; j < 2; j++) {
        const pt = g.free(node, 95);
        g.spawn(zone[5 + j], pt.x, pt.y, {
          alert: 4,
          sector: o.id,
          squad: 'vault-' + o.id,
          wing: j ? 1 : -1
        });
      }
    }
    v.route = {
      id: o.id,
      keys,
      started: s.time
    };
    g.notify(zone[7]);
    s.mark = null;
  } else if (o.kind === 'key') {
    const route = v.route;
    if (route.id === 1 && route.keys[0] !== o) {
      g.notify('Purge relays in order · Follow the gold marker');
      return true;
    }
    if (route.id === 2 && s.bots.some(e => e.hp > 0 && e.sector === 2 && dist(e, o) < 155)) {
      g.notify('Destroy nearby sentries before disarming the lock');
      return true;
    }
    v.route.keys.splice(v.route.keys.indexOf(o), 1);
    g.collect([8, 4, 3, 1]);
    g.xp(30);
    if (!v.route.keys.length) {
      const id = v.route.id,
        gate = v.gates[id];
      g.spawn(zones[id][4], gate.x, gate.y, {
        alert: 30
      });
    }
  } else return false;
  return true;
}
export function bossReward(g, e) {
  const v = g.s.v2,
    id = e.type - 7,
    zone = zones[id];
  if (!v || !zone || v.cleared.includes(id)) return;
  v.cleared.push(id);
  v.route = null;
  v.fields = [];
  v.logs.push(zone[0] + ' · ' + zone[8]);
  const w = [16, 19, 13][id];
  if (!g.s.p.weapons.includes(w)) g.s.p.weapons.push(w);
  gear(g.s, w).rank = 4;
  g.notify('Recovered ' + weapons[w][0] + ' Mk IV');
  g.collect([38, 20, 8, 11, 4, 4]);
}
export function tactics(g, e, dt) {
  const {
      s
    } = g,
    v = s.v2,
    p = s.p;
  if (e.type < 7 || !v) return;
  e.special = (e.special ?? 2) - dt;
  if (e.special > 0) return;
  if (!e.warn) {
    e.warn = {
      x: p.x,
      y: p.y
    };
    e.special = 1.15;
    e.veiled = e.type === 9;
    g.sound('alert');
    return;
  }
  const target = e.warn;
  e.special = 5 - e.phase * .72 - Math.min(.6, v.mastery[p.weapon] / 300);
  e.warn = null;
  e.veiled = false;
  if (e.type === 7) {
    const a = Math.atan2(target.y - e.y, target.x - e.x);
    for (let j = 0; j < 45 && dist(e, target) > 12; j++) g.world.move(e, Math.cos(a) * 7, Math.sin(a) * 7, e.r);
    if (dist(p, target) < 110) g.hurt(34);
    g.explode(target, 110, '#ff8932');
    for (const b of [...s.base]) if (dist(target, b) < 110) g.hurt(110, b);
  } else if (e.type === 8) {
    v.fields.push({
      ...target,
      until: s.time + 9
    });
    g.explode(target, 98, '#bf6aff');
  } else {
    const spot = g.free(target, 64);
    e.x = spot.x;
    e.y = spot.y;
    for (let j = 0; j < e.phase; j++) {
      const a = g.free(e, 125);
      g.spawn(4, a.x, a.y, {
        hp: 1,
        alert: 6,
        decoy: true
      });
    }
    if (dist(p, target) < 88) g.hurt(21);
    g.explode(target, 88, '#d02aff');
  }
}
export function frontierStep(g, dt) {
  const {
      s
    } = g,
    v = s.v2;
  if (!v) return;
  if (s.tick > 0 && s.tick % 12 === 0 && v.turn !== s.tick) {
    factionTurn(g);
    v.turn = s.tick;
  }
  if (v.fields.length) v.fields = v.fields.filter(a => a.until > s.time);
  if (v.fields.some(o => dist(s.p, o) < 98)) g.hurt(13 * dt);
  if (v.route) {
    const id = v.route.id,
      o = v.gates[id];
    if (dist(s.p, o) > 700) {
      s.bots = s.bots.filter(e => e.type !== 7 + id && e.sector !== id);
      v.route = null;
      v.fields = [];
      g.notify('Expedition abandoned · Return to the beacon');
    } else if (hazards(s).some(a => dist(a, s.p) < 53)) g.hurt((9 + 4 * id) * dt);
  }
}
export function hazards(s) {
  const v = s.v2;
  if (!v?.route) return [];
  const {
    x,
    y,
    id
  } = v.gates[v.route.id];
  return Array.from({
    length: 3 + id
  }, (_, k) => ({
    x: x + Math.cos(k * Math.PI * 2 / (3 + id) + s.time * .24 * id) * 155,
    y: y + Math.sin(k * Math.PI * 2 / (3 + id) + s.time * .24 * id) * 155
  }));
}
