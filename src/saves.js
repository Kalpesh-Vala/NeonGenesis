import { SAVE, legacy, readSave } from './game.js';
import { operator, appearance, classes, guns } from './operators.js';
import { chassis } from './vehicles.js';
import { initialize } from './frontier.js';
const last = SAVE + '.last';
const key = id => id === -1 ? legacy : id === 0 ? SAVE : SAVE + '.' + id;
const at = (storage, k) => {
  try {
    return storage?.getItem(k);
  } catch {
    return null;
  }
};
const index = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
const values = (a, n) => Array.isArray(a) && a.length === n && a.every(v => Number.isFinite(v) && v >= 0);
const point = o => Number.isFinite(o.x + o.y) && Math.max(Math.abs(o.x), Math.abs(o.y)) <= 5200;
// Loaded strings can reach the UI. Only allow plain data in all save fields.
function clean(o) {
  if (typeof o === 'number') return Number.isFinite(o);
  if (typeof o === 'string') return !/[<>"&]/.test(o);
  if (o && typeof o === 'object') return Object.entries(o).every(([k, v]) => !['__proto__', 'constructor', 'prototype'].includes(k) && clean(v));
  return true;
}
function valid(s) {
  const {
    v2: v,
    p
  } = s;
  if (!clean({
    ...s,
    seed: ''
  }) || !p.weapons.includes(0) || new Set(p.weapons).size !== p.weapons.length || s.time > 1e8 || Math.abs(s.time - s.tick) > 2) return false;
  if (!s.badges.every(t => typeof t === 'string') || !Array.isArray(s.done) || !s.p.weapons.every(i => index(i, 20))) return false;
  if (!s.base.every(b => index(b.type, 10) && b.hp > 0 && b.max > 0 && index(b.level - 1, 3))) return false;
  if (s.version === 1) return !v && s.bots.every(e => e.type < 7);
  if (!index(v.look.cls, classes.length) || typeof v.look.name !== 'string' || !v.look.name.length || v.look.name.length > 18) return false;
  for (const [k, choices] of Object.entries(appearance)) if (!index(v.look[k], choices.length)) return false;
  if (![v.historySequence, v.serial, v.charge, v.combo, v.recoil, v.reload, v.classXP].every(Number.isFinite) || !v.buff || typeof v.buff !== 'object') return false;
  if (!v.equipment || typeof v.equipment !== 'object' || !v.skill.every(n => index(n, 4)) || !v.ammo.every(n => index(n, 1000))) return false;
  if (!values(v.cool, 4) || !values(v.skill, 4) || !values(v.ammo, 3) || !values(v.mastery, 20)) return false;
  for (const i of p.weapons) {
    const a = v.equipment[i];
    if (![a.durability, a.power, a.spread].every(Number.isFinite) || !index(a.mag, guns[i][0] + 1) || !index(a.mod, 4) || !index(a.rank, 5)) return false;
  }
  if (v.reload > 0 && !p.weapons.includes(v.reloading)) return false;
  for (const k of ['logs', 'history', 'activated', 'cleared', 'fleet', 'factions', 'mines', 'fields', 'towns', 'stations', 'gates', 'caches']) if (!Array.isArray(v[k])) return false;
  if (![...v.logs, ...v.history].every(t => typeof t === 'string') || v.fleet.length > 8 || !index(v.ride + 1, v.fleet.length + 1)) return false;
  if (v.fleet.some(f => !index(f.type, 5) || !index(f.paint, 5) || ![f.vx, f.vy, f.hp, f.fuel, f.cargo, f.heading].every(Number.isFinite) || f.hp <= 0 || f.cargo > chassis[f.type][9])) return false;
  if (v.route && (!index(v.route.id, 3) || !Array.isArray(v.route.keys))) return false;
  if (![...v.fleet, ...v.towns, ...v.stations, ...v.gates, ...v.caches, ...v.fields, ...v.mines, ...(v.route?.keys || [])].every(point)) return false;
  if (v.towns.length !== 8 || v.towns.some(o => !index(o.owner + 1, 5) || !Number.isFinite(o.hp + o.buildings)) || v.stations.length !== 5 || v.gates.length !== 3 || v.factions.length !== 4 || !values(v.market.stock, 6)) return false;
  for (const [kind, group] of [['station', v.stations], ['town', v.towns], ['gate', v.gates]]) {
    if (group.some((o, i) => o.id !== i || o.kind !== kind || typeof o.name !== 'string')) return false;
  }
  if (v.caches.some(o => o.kind !== 'echo' || typeof o.name !== 'string') || v.route?.keys.some(o => o.kind !== 'key' || typeof o.name !== 'string')) return false;
  if (s.bots.some(e => e.faction != null && !index(e.faction, 4))) return false;
  return v.factions.every(f => values(f.stock, 6) && Number.isFinite(f.rep + f.tech + f.units + f.turn) && Array.isArray(f.allies) && f.allies.every(i => index(i, 4)));
}
export function decode(raw) {
  try {
    if (!raw || raw.length > 5000000) return null;
    const state = readSave({
      getItem: () => raw
    });
    if (!state || !valid(state)) return null;
    if (state.version === 1) {
      operator(state, {
        name: 'Legacy'
      });
      initialize(state);
    }
    return state;
  } catch {
    return null;
  }
}
export function slots(storage) {
  function load(id) {
    return decode(at(storage, key(id)));
  }
  function list() {
    const result = [];
    for (let id = -1; id < 64; id++) {
      const s = load(id);
      if (s) result.push({
        id,
        name: s.v2.look.name,
        cls: classes[s.v2.look.cls][0],
        mode: s.mode,
        level: s.p.level,
        time: s.time
      });
    }
    return result;
  }
  return {
    load,
    list,
    recent() {
      const id = Number(at(storage, last));
      return load(id) ? id : list().at(-1)?.id;
    },
    next() {
      for (let i = 0; i < 64; i++) if (at(storage, key(i)) == null) return i;
      return null;
    },
    save(g, id) {
      if (!index(id, 64) || !g.save(storage, key(id))) return false;
      try {
        storage.setItem(last, String(id));
      } catch {}
      return true;
    },
    export(id) {
      return at(storage, key(id));
    }
  };
}
