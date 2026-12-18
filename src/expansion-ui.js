import { appearance, classes, skills, gear, damageFactor, guns, ammo, attachment, tiers } from './operators.js';
import { weapons, goods, sites, recipes } from './data.js';
import { houses, zones, markers, quote, commissions, commissionPrice } from './frontier.js';
import { chassis, paints } from './vehicles.js';
import { dist } from './world.js';
export const extra = {
  roster: 'Characters',
  operator: 'Operator',
  garage: 'Motor pool',
  diplomacy: 'Factions',
  journal: 'Field journal',
  rail: 'Underground rail'
};
export const skillKeys = ['Z', 'X', 'L', 'U'];
const btn = (action, t, disabled = false) => `<button class="btn" data-act="${action}" ${disabled ? 'disabled' : ''}>${t}</button>`;
const row = (title, content) => `<div class="row"><span>${title}</span>${content}</div>`;
const select = (id, title, opts, selected = 0) => `<label class="row">${title}<select id="${id}">${opts.map((x, i) => `<option value="${i}" ${i === selected ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
const list = (arr, render) => arr.map(render).join('');
const cards = (arr, render) => `<div class="grid">${list(arr, (o, i) => `<section class="card">${render(o, i)}</section>`)}</div>`;
const $ = id => document.getElementById(id);
const colors = ['Copper', 'Amethyst', 'Arctic', 'Lime', 'Mint', 'Rose', 'Solar'];
export function createForm(setup) {
  return `<div class="creator"><section><div id="preview"></div>
 ${select('cls', 'Specialization', classes.map(c => c[0]))}
 <label class="row">Call sign<input type="text" id="call" maxlength="18" value="Nova"></label>
 </section><section>${setup}</section></div>
 <details open><summary>Customize appearance</summary><div class="creator choices">${list(Object.entries(appearance), ([k, o]) => {
    const labels = {
      skin: ['Honey', 'Bronze', 'Umber', 'Ebony'],
      hairColor: ['Midnight', 'Ice', 'Ruby', 'Gold'],
      eyes: ['Cyan', 'Lime', 'Ruby', 'Amber'],
      theme: colors.slice(0, 6)
    };
    return select(k, k === 'hairColor' ? 'Hair color' : k, labels[k] || o);
  })}</div></details>`;
}
export function readLook() {
  const a = {
    cls: +$('cls').value,
    name: $('call').value
  };
  for (const k of Object.keys(appearance)) a[k] = +$(k).value;
  return a;
}
export const fabric = ['#203550', '#566683', '#c3e2ef'];
function portrait(a) {
  const c = appearance.theme[a.theme],
    skin = appearance.skin[a.skin],
    eye = appearance.eyes[a.eyes],
    hair = appearance.hairColor[a.hairColor],
    metal = fabric[a.outfit];
  const fringe = ['M-31 0Q-40-45 14-39L44-48 26-31 42-33 23-12 5-20-28 3Z', 'M-29-7L-24-32-7-24-5-51 11-32 21-38 29-17 28-7Z', 'M-29-8Q-35-41 0-39Q34-40 30-8Q0-28-29-8Z', 'M-35 26L-34-18Q-22-51 17-36L34-23 37 28 26 41 20-13 0-24-22-9-23 39Z'][a.hair];
  return `<svg viewBox="-160 -88 320 215" role="img" aria-label="Operator portrait" style="color:${c}">
 <g stroke="currentColor" fill="none" opacity=".42"><circle r="75" cy="17" stroke-dasharray="1 4" stroke-width="6"/><path d="M-149-48h62l27 27M149 75H89l-39-39M-130 100V76h10M124-39v-23h23"/></g>
 <g class="pilot" stroke="#081123" stroke-width="3" stroke-linejoin="round">
 ${a.accessory === 2 ? '<ellipse cy="-58" rx="44" ry="8" stroke="currentColor" fill="none"/>' : ''}
 <g transform="scale(${[1, 1.19, .85][a.body]} 1)"><path d="M-95 140L-82 76-26 49H26L82 76 95 140" fill="${metal}"/>
 ${list([-1, 1], d => `<g transform="scale(${d} 1)"><path d="M8 109L46 57 91 67 103 107 65 99 54 137H10Z" fill="#101b32"/><path d="M40 74L53 ${54 - a.armor * 7} 87 ${63 - a.armor * 6} 100 90 72 84 59 103Z" fill="${metal}"/>
 <path d="M19 116L49 84M62 64L85 71" stroke="currentColor" stroke-width="5"/>
 ${list(Array.from({
    length: 1 + a.armor
  }), (_, i) => `<path d="M72 ${97 + i * 8}l27 6" stroke="#849eb3"/>`)}</g>`)}
 <path d="M-39 52L-21 32H21L39 52 11 98H-11Z" fill="#172136"/><path d="M-10 86L0 73 10 86 0 99Z" fill="currentColor"/></g>
 <path d="M-16 21V60L0 70 16 60V21" fill="${skin}"/>
 <g transform="scale(${[1, .91, 1.12][a.face]} 1)">
 <path d="M-30-13Q0-52 30-13L26 20 10 38H-10L-26 20Z" fill="${skin}"/>
 <path d="M0 0L-4 15 3 16M-8 24H7" stroke="#572e38" stroke-width="1.6" fill="none"/>
 ${list([-1, 1], d => `<g transform="scale(${d} 1)"><path d="M7 2L23-3 17 6H9Z" fill="${eye}"/><path d="M7-5L24-10M21 12L17 18" stroke="#292031"/></g>`)}
 <path d="${fringe}" fill="${hair}"/>
 ${a.helmet ? `<path d="M-34-10L0-5 34-10 30 11 0 14-30 11Z" fill="#0b182a"/><path d="M-28-3L0 3 28-3" stroke="${eye}" fill="none"/>` : ''}
 ${a.helmet === 2 ? `<path d="M-36-8L-32-34 0-50 32-34 36-8 0-15Z M-30 12L0 8 30 12 16 40H-16Z" fill="${metal}"/><path d="M0-42v20M-9 23H9M-7 30H7" stroke="currentColor"/>` : ''}</g>
 ${a.accessory === 0 ? '<path d="M-33 37L32 46 35 63-12 76-41 57-62 81-47 45Z" fill="currentColor"/>' : a.accessory === 1 ? '<path d="M-30-31V9L-12 25" stroke="currentColor" fill="none"/><rect x="-37" y="-10" width="12" height="25" fill="currentColor"/>' : ''}
 </g></svg>`;
}
export function preview() {
  if (!$('preview')) return;
  const a = readLook(),
    [name, c, hp, shield, power, speed, traits] = classes[a.cls];
  $('preview').innerHTML = `${portrait(a)}<h3 style="color:${c}">${name}</h3><p>${hp} HP · ${shield} SHD · ${power} EN · ${Math.round(speed * 100)}% speed<br>${traits}</p>`;
}
export function roster(items) {
  return `<p>Continue a character or import a JSON backup as a new slot. Legacy saves open as a separate Titan copy.</p>${list(items, s => row(`<strong>${s.name}</strong><br>Lv ${s.level} · ${s.cls} · ${s.mode} · ${Math.floor(s.time / 60)} min`, btn('slot:' + s.id, s.id === -1 ? 'Copy 1.0' : 'Play') + btn('export:' + s.id, 'Export'))) || '<p>No saved characters on this device.</p>'}<div class="actions">${btn('new', 'New character')}<label class="row">Import save<input type="file" id="import" accept=".json,application/json"></label></div>`;
}
export const bindings = {
  KeyW: 'North',
  KeyA: 'West',
  KeyS: 'South',
  KeyD: 'East',
  KeyE: 'Interact',
  KeyR: 'Reload',
  KeyQ: 'Orbital',
  KeyH: 'Medkit',
  KeyF: 'Cell',
  KeyV: 'Board',
  KeyN: 'Mine',
  KeyY: 'Execute',
  KeyG: 'Charge',
  KeyZ: 'Ability 1',
  KeyX: 'Ability 2',
  KeyL: 'Ability 3',
  KeyU: 'Ultimate',
  KeyI: 'Arsenal',
  KeyC: 'Craft',
  KeyB: 'Build',
  KeyT: 'Research',
  KeyJ: 'Missions',
  KeyM: 'Map',
  KeyK: 'Operator',
  KeyP: 'Factions',
  KeyO: 'Garage'
};
export function preferences(s) {
  return `<label class="row">Interface volume<input data-option="ui" type="range" min="0" max="100" value="${s.ui}"></label>
 ${select('quality', 'Graphics', ['Performance', 'Balanced', 'Ultra'], s.quality)}
 <label class="row">Resolution scale<select data-option="scale">${list([50, 67, 80, 100], n => `<option value="${n}" ${s.scale === n ? 'selected' : ''}>${n}%</option>`)}</select></label>
 <details><summary>Key bindings</summary><p>Changing a binding swaps the two keys. The field guide and on-screen hints use default keys.</p>${list(Object.entries(bindings), ([code, label]) => `<label class="row">${label}<select data-bind="${code}">${list(Object.keys(bindings), k => `<option value="${k}" ${s.keys[k] === code ? 'selected' : ''}>${k.slice(3)}</option>`)}</select></label>`)}</details>`;
}
export const links = () => `<div class="actions links">${list([['operator', 'K · Skills'], ['garage', 'O · Garage'], ['diplomacy', 'P · Factions'], ['journal', 'Journal']], ([k, title]) => btn(k, title))}</div>`;
export function workshop(s) {
  const {
      p,
      v2: v
    } = s,
    i = p.weapon,
    a = gear(s, i);
  return `<hr><h3>${weapons[i][0]} · Mk ${a.rank} · ${attachment[a.mod]}</h3>
 <p>${Math.ceil(a.durability)}% condition · +${a.power}% power / +${a.spread}% scatter · Mastery ${v.mastery[i]} shots</p>
 <div class="actions">${btn('fix', 'Repair · 5 metal', a.durability >= 100)}${btn('rank', 'Upgrade · 12 metal / 4 energy / 2 crystals', a.rank >= 4)}</div>
 <p>Attachments cost 6 metal, 2 energy and 1 component. Stabilize aim, boost damage at the cost of wear or shorten reloads.</p>
 <div class="actions">${list(attachment.slice(1), (m, k) => btn('mod:' + (k + 1), m, a.mod === k + 1))}</div>
 <p>Craft ammunition for 4 metal and 2 energy per pack. The Vektor has unlimited reserves.</p>
 <div class="actions">${list(ammo, (m, k) => btn('ammo:' + k, `${m} ×${v.ammo[k]} +${[60, 18, 28][k]}`))}</div><hr>`;
}
export function compare(s, i) {
  const w = s.p.weapon;
  const hit = id => Math.round(weapons[id][1] * guns[id][3] * damageFactor(s, id));
  const delta = hit(i) - hit(w);
  return `<small>${i === 1 ? 'Melee' : ammo[guns[i][1]] + ' · ' + gear(s, i).mag + '/' + guns[i][0]} · ${hit(i)} volley ${delta ? '(' + (delta > 0 ? '+' : '') + delta + ')' : ''}</small>`;
}
export function destinations(s) {
  const v = s.v2,
    all = [sites[1], ...markers(v), ...v.fleet];
  return `<h3>Navigation</h3><p>Select a signal to track it. Press E at rail stations to connect them. Leaving an expedition by more than 700 units resets it.</p>
 <div class="grid">${list(all, (o, i) => btn('track:' + i, (o.name || chassis[o.type][0]) + ' · ' + Math.round(dist(o, s.p) / 10) + ' m'))}</div>`;
}
export function extraPanel(id, g, b) {
  const {
      s
    } = g,
    {
      p,
      v2: v
    } = s;
  if (id === 'operator') {
    const c = classes[v.look.cls],
      points = p.level + Math.floor(v.classXP / 100) - v.skill.reduce((a, b) => a + b, 0);
    return `<div class="creator"><section id="preview">${portrait(v.look)}<h3>${v.look.name} · ${c[0]}</h3>
  <p>${p.maxHp} HP · ${p.maxShield} shield · ${p.maxEnergy} energy<br>${c[6]}</p>
  ${btn('solar', p.level >= 3 ? 'Cycle suit color' : 'Solar dye · reach level 3', p.level < 3)}</section>
  <section><h3>${points} skill points</h3><p>Lv ${p.level} · ${v.classXP} class XP · Gain a point per level and every 100 class XP. Ranks reduce cooldowns.</p>
  ${list(c[7], (name, i) => row(`<kbd>${skillKeys[i]}</kbd> ${name} · ${[10, 16, 22, 45][i]} EN<br><small>${skills[v.look.cls][i]}</small>`, btn('train:' + i, 'Rank ' + v.skill[i] + '/3 +', points <= 0 || v.skill[i] === 3)))}</section></div>`;
  }
  if (id === 'journal') return `<h3>Achievements</h3>${cards(['First spark', 'Futurist', 'Cartographer', 'Fortress', 'Liberator'], (name, i) => `<strong class="${s.badges.includes(name) ? 'cyan' : ''}">${s.badges.includes(name) ? '✓ ' : ''}${name}</strong><small>${['Destroy a machine', 'Research six technologies', 'Visit six regions', 'Repel three raids', 'Defeat Archon'][i]}</small>`)}
 <h3>Recovered logs</h3>${list(v.logs, t => `<p>${t}</p>`) || '<p>Look for Echo terminals and clear expeditions to recover memories.</p>'}
 <h3>Transaction history</h3>${list(v.history, t => `<p>${t}</p>`) || '<p>No purchases yet. Track Relay Market from the map.</p>'}`;
  if (id === 'garage') return `<p>Order a vehicle on clear ground. Press V nearby to board or exit. Carry spare metal in the hold. Destroyed vehicles lose their cargo.</p>
 ${list(v.fleet, (f, i) => {
    const m = chassis[f.type],
      far = dist(p, f) > 135;
    return `<h3 style="color:${paints[f.paint]}">${m[0]} · ${Math.round(dist(p, f) / 10)} m</h3><p>Hull ${Math.ceil(f.hp)}/${m[4]} · Power ${Math.ceil(f.fuel)}/${m[6]} · Cargo ${f.cargo}/${m[9]}</p><div class="actions">
 ${btn('track:' + (1 + markers(v).length + i), 'Track')}${btn(v.ride === i ? 'toggle' : 'board:' + i, v.ride === i ? 'Exit' : 'Board', far || v.ride !== -1 && v.ride !== i)}
 ${list(['paint', 'repair', 'refill', 'load', 'unload'], (a, j) => btn(a + ':' + i, ['Paint', 'Repair · ' + Math.ceil((m[4] - f.hp) / 35) + ' M', f.type === 2 || f.type === 3 ? 'Refill · 5 EN' : 'Refill · 2 fuel', 'Load 10', 'Unload 10'][j], far))}</div>`;
  })}
 <hr>${cards(chassis, (a, i) => `<strong>${a[0]}</strong><small>${a[1]} speed · ${a[4]} HP · ${a[7]} DMG</small><small>${a[10].map((n, k) => n ? n + ' ' + goods[k] : '').filter(Boolean).join(' · ')}</small>${btn('order:' + i, 'Order', !g.can(a[10]) || v.fleet.length >= 8)}`)}`;
  if (id === 'diplomacy') return `<p>Allied settlements fire on machines at +25 reputation. Hostile settlements deploy patrols. Aid costs 10 metal and 2 components. Sabotage costs 8 energy.</p>
 ${cards(v.factions, (f, i) => `<strong style="color:${houses[i][2]}">${houses[i][0]} · ${f.rep}</strong><small>${houses[i][1]} / ${houses[i][3]}</small>
 <small>${f.units} units · Tech ${f.tech} · ${f.stock[0]} metal<br>${f.action}<br>Ally · ${houses[f.allies[0]]?.[0] || 'None'}</small><div class="actions">${btn('aid:' + i, 'Aid +18')}${btn('sabotage:' + i, 'Sabotage −25')}</div>
 ${list(v.towns, t => t.owner === i ? btn('track:' + (1 + t.id), t.name + ' · ' + t.buildings + ' structures') : '')}`)}
 <hr><h3>Expeditions</h3>${cards(zones, (z, i) => `<strong>${z[0]}</strong><small>${z[1]} · ${z[7]}</small>${btn('track:' + (1 + v.towns.length + v.stations.length + i), v.cleared.includes(i) ? 'Cleared' : 'Track beacon')}`)}`;
  if (id === 'rail') return `<p>Activate each station in person. Dismount before travelling.</p>${list(v.stations, (o, i) => row(o.name, btn('travel:' + i, b === o ? 'Here' : v.activated.includes(i) ? 'Travel' : 'Locked', o === b || v.ride !== -1 || !v.activated.includes(i))))}`;
  if (id === 'trade') {
    const house = b.owner ?? -1,
      h = houses[house],
      f = v.factions[house] || v.market,
      trade = (a, i, t) => btn('exchange:' + i + ':' + a + ':' + (v.historySequence + 1), t);
    return `<h3>${h ? h[1] + ' · ' + h[0] : 'Mira · Relay broker'}</h3><p>${h ? h[6] : 'I can build to order while you wait.'}</p>
 <p>Your metal ${s.stock[0]} · Broker metal ${f.stock[0]}</p>
 ${list(goods.slice(1), (n, k) => {
      const i = k + 1;
      return row(n + ' ×' + s.stock[i] + ' · Stock ' + f.stock[i], trade('buy', i, 'Buy ' + quote(g, i, true, house)) + trade('sell', i, 'Sell ' + quote(g, i, false, house)));
    })}
 <hr><h3>Workshop orders</h3><p>Pay in metal. The broker supplies materials from the stock above.</p>
 ${list(commissions,i=>row(recipes[i][0],trade('commission',i,commissionPrice(g,i,house)+' metal')))}<hr><h3>Equipment</h3>
 ${list(weapons.slice(5), (w, k) => {
      const i = k + 5,
        own = p.weapons.includes(i),
        cost = 26 + tiers.indexOf(w[4]) * 14;
      return row(w[0] + ' · ' + w[4], trade(own ? 'vend' : 'purchase', i, own ? 'Sell ' + cost / 2 : 'Buy ' + cost));
    })}`;
  }
}
