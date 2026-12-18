import { goods, icons, colors, tech, branches, buildings, recipes, researchCost, weapons, story, quests, regions, enemies } from './data.js';
import { clamp, dist, snap, region } from './world.js';
import { drawMap } from './render.js';
import {extra,preview,createForm,links,extraPanel,roster,workshop,compare,destinations,preferences,skillKeys} from './expansion-ui.js'
import {classes,gear,guns} from './operators.js'
import {chassis,mount} from './vehicles.js'
import {zones} from './frontier.js'
import { icon } from './icons.js';
export const $ = id => document.getElementById(id);
export const tabs = {
  inventory: ['Arsenal', 'I', 'box'],
  craft: ['Crafting', 'C', 'tool'],
  build: ['Build', 'B', 'home'],
  tech: ['Research', 'T', 'chip'],
  missions: ['Missions', 'J', 'missions'],
  map: ['Map', 'M', 'map']
};
const label = {
  new: 'New game',
  settings: 'Settings',
  manual: 'Field manual',
  pause: 'Paused',
  manage: 'Structure',
  trade: 'Relay Market',
  rescue: 'Vault 06',
  victory: 'Frontier secured',
  death: 'Signal lost'
};
const btn = (action, text, cls = '', disabled = false) => `<button data-act="${action}" class="btn ${cls}" ${disabled ? 'disabled' : ''}>${text}</button>`;
const square = (act, title, img) => `<button class="square" data-act="${act}" aria-label="${title}" title="${title}">${icon(img)}</button>`;
const cost = (s, res) => `<div class="cost">${res.map((n, i) => n ? `<span class="${n > s.stock[i] ? 'bad' : ''}">${n} ${goods[i]}</span>` : '').filter(Boolean).join(' · ')}</div>`;
const escapes = {
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  '&': '&amp;'
};
const escape = s => s.replace(/[<>&"]/g, x => escapes[x]);
export const clock = n => Math.floor(Math.max(0, n) / 60) + ':' + String(Math.floor(Math.max(0, n) % 60)).padStart(2, '0');
const controls = [['W A S D', 'Move'], ['Shift / Alt', 'Sprint / Walk'], ['Space', 'Dodge in movement direction'], ['Mouse / Left click', 'Aim / Fire or swing'], ['Right click', 'EMP burst · 32 energy'], ['1 – 5', 'Equip weapon'], ['H / F', 'Medkit / Power cell'], ['Q', 'Orbital strike after research'], ['E', 'Mine, talk, activate, manage'], ['B / Left click', 'Choose structure / Place'], ['Right click / Esc', 'Cancel placement'], ['I / C / T', 'Arsenal / Craft / Research'], ['J / M', 'Missions / World map'], ['Z / X / L / U','Class skills / ultimate'],['K / O / P','Skills / Garage / Factions'],['V / N / Y','Board or exit / Mine / Execute'],['G / R','Hold and release to charge / Reload'],['Wheel', 'Camera zoom'], ['Esc', 'Back / Pause'], ['F3', 'Performance monitor']];
function manual() {
  return `<div class="grid"><div><h3 class="cyan">Commander briefing</h3>
 <p>2189. The machine uprising silenced every city. Your command center is the last working uplink. Rebuild the grid and reclaim the frontier.</p>
 <h3>Survive the first night</h3><p>Move to a glowing cache. Use E to mine it, then follow the gold ring to the next one. Loot from fallen machines collects automatically. Shoot rusted wrecks for scrap. Your rifle never runs dry.</p>
 <h3>Establish Haven</h3><p>Build within 410 units of your position. Generators and consumers share one grid. A damaged generator may disable defenses. Approach a structure and press E to repair, upgrade or dismantle it. Replace a lost command center with B.</p>
 <h3>Beyond the ward</h3><p>Read the mission log for contracts. Follow gold markers or click the world map to plot a course. Clear your waypoint to restore guidance. Underground labs lie through the eastern tunnel. A trader sells rare fragments southwest of spawn.</p>
 <p>Red indicators mark machines. Clear guards and use E on red relays to take back territory. Fight at range and dodge sniper fire. Use EMP to stun groups. The night shift starts at 19:00. Raids can hit while you are away.</p></div>
 <div><h3 class="cyan">Controls</h3>${controls.map(([k, v]) => `<div class="row detail"><kbd>${k}</kbd>${v}</div>`).join('')}</div></div>`;
}
export function utility(settings) {
  $('utility').innerHTML = square('mute', settings.mute ? 'Unmute' : 'Mute', settings.mute ? 'mute' : 'sound') + square('full', 'Toggle fullscreen', 'full');
}
export function home(saved, settings) {
  $('home').hidden = false;
  $('hud').hidden = true;
  $('overlay').hidden = true;
  $('menu').innerHTML = [['new', 'New game', 'play'], ['continue', 'Continue', 'resume'], ['roster','Characters','bot'], ['arena','Multiplayer','aim'], ['settings', 'Settings', 'settings'], ['manual', 'Field manual', 'book']].map(([k, t, img]) => {
    const lock = k === 'continue' && !saved;
    return `<button data-act="${k}" ${lock ? 'disabled title="No saved campaign"' : ''} class="${k === (saved ? 'continue' : 'new') ? 'chosen' : ''}">${icon(img)}${t}${lock ? icon('lock', 'lock') : icon('arrow', 'arrows')}</button>`;
  }).join('');
  utility(settings);
}
export function notify(msg) {
  const line = document.createElement('div');
  line.textContent = msg;
  const box = $('toast');
  if (box.children.length >= 3) box.firstChild.remove();
  box.append(line);
  setTimeout(() => line.remove(), 3400);
}
function settingsMenu(settings) {
  return preferences(settings)+[['music', 'Music volume'], ['sfx', 'Effects volume'], ['mute', 'Mute all audio'], ['motion', 'Camera shake and motion'], ['contrast', 'High contrast HUD'], ['tutorial', 'Contextual hints'], ['debug', 'Performance monitor']].map(([id, name], i) => `<label class="row">${name}<input data-option="${id}" ${i < 2 ? 'type="range" min="0" max="100" value="' + settings[id] + '"' : 'type="checkbox" ' + (settings[id] ? 'checked' : '')}></label>`).join('') + '<div class="actions">' + btn('full', 'Fullscreen') + btn('close', 'Done', 'primary') + '</div>';
}
function newMenu(saved) {
  return `<span class="label">Earth &nbsp; // &nbsp; 2189</span><p>Machines have taken the cities. Salvage the ruins, fortify your settlement and reclaim the network.</p>
 <label class="row">Operation<select id="mode"><option value="campaign">Campaign</option><option value="survival">Survival · 10 min</option></select></label>
 <label class="row">Difficulty<select id="difficulty"><option value="0">Explorer</option><option selected value="1">Commander</option><option value="2">Veteran</option></select></label>
 <label class="row">World seed<input type="text" id="seed" spellcheck="false" maxlength="32" value="NG-${Math.floor(10000 + Math.random() * 90000)}"></label>
 <p>Campaign ends with a network reboot. Survival ends after ten minutes of escalating raids. Free play follows either victory.</p>
 <small>Deployment creates a separate character slot.</small>
 <div class="actions">${btn('close', 'Back')}${btn('start', 'Deploy ' + icon('arrow'), 'primary')}</div>`;
}
const counts = s => s.stock.map((n, i) => `<span title="${goods[i]}" style="--t:${colors[i]}">${icon(icons[i])}${n}</span>`).join('');
function missionText(s) {
  if (s.stage === 6 && !s.base.some(b => !b.type)) return 'Rebuild your command center with B.';
  if (s.stage === 6) return s.raid ? "Defend Haven, then transmit at the core." : s.metrics.defenses ? story[6][1] : "Press E at your command center to start the final defense.";
  return story[s.stage][1] + (s.stage === 0 ? '  ' + Math.min(3, s.metrics.nodes) + ' / 3' : '');
}
function localMenu(id, g, b) {
  const {
      s
    } = g,
    {
      p
    } = s;
  switch (id) {
    case 'death':
      return `<div class="down">${icon("bot")}</div><h3 class="pink">Commander down</h3><p>The uplink can print a new body. Recovery costs 15% of stored resources. Buildings, research and mission progress are retained. ${s.mode === 'survival' && !s.won ? 'Your survival timer will restart.' : ''}</p>${btn('respawn', 'Respawn at Haven', 'wide primary')}${btn('quit', 'Return to title', 'wide')}`;
    case 'victory':
      return `<span class="label">Operation complete</span><p>${s.mode === 'campaign' ? 'The Spire falls silent. Your engineer reroutes the Genesis signal through Haven. One by one, lights come back on across the frontier.' : 'Ten minutes under siege. Your signal has reached the evacuation fleet and the survivors are safe.'}</p>
 <p>${clock(s.time)} elapsed · ${s.metrics.kills} machines defeated · ${s.metrics.defenses} raids repelled</p>${btn('close', 'Continue exploring', 'wide primary')}${btn('quit', 'Save and return', 'wide')}`;
    case 'pause':
      return `<div class="label">Seed &nbsp; ${escape(s.seed)} · ${clock(s.time)}</div><p>${['Explorer', 'Commander', 'Veteran'][s.difficulty]} &nbsp; / &nbsp; ${s.mode} · Autosave every 30 seconds</p>` + [['close', 'Resume'], ['save', 'Save game'], ['settings', 'Settings'], ['manual', 'Field manual'], ['quit', 'Save and return to title']].map(([a, t], i) => btn(a, t, 'wide ' + (!i ? 'primary' : ''))).join('');
    case 'rescue':
      return `<span class="label">Mira · Systems engineer</span><p>“I thought I was the last one. Take my override key. Once your research uplink is live, you can wake ARCHON at the northern Spire. Dodge between its volleys and save your EMP for the reinforcements.”</p>${btn('close', 'Return to field', 'wide primary')}`;
    case 'trade':
      return `<span class="label">Rook · Salvage broker</span><p>“Metal buys anything down here. I reset my prices every hundred seconds.”</p>` + goods.slice(1).map((name, j) => {
        const i = j + 1,
          price = [0, 2, 3, 2, 2, 10][i] + Math.floor(s.time / 100) % 2;
        return `<div class="row"><span>${icon(icons[i])} ${name} ×${s.stock[i]}</span>${btn('buy:' + i, 'Buy −' + price, '', s.stock[0] < price || s.stock[i] >= g.cap)}${btn('sell:' + i, 'Sell +' + Math.max(1, price - 1), '', !s.stock[i] || s.stock[0] + Math.max(1, price - 1) > g.cap)}</div>`;
      }).join('') + `<p>Metal available &nbsp; ${s.stock[0]} / ${g.cap}</p>`;
    case 'manage':
      return `<h3>${buildings[b.type][0]} · Level ${b.level}</h3><p>${buildings[b.type][4]}</p>
 <div class="row">Integrity <strong>${Math.ceil(b.hp)} / ${b.max}</strong></div>
 <div class="row">Power <strong>${b.powered ? 'Online' : 'Offline'} · ${g.power} generated / ${g.demand} used</strong></div>
 ${b.type === 2 ? '<p>Mining metal' + (b.ore == null ? '' : ' + ' + goods[b.ore]) + ' ' + (b.ore === 5 ? ' every 30 seconds (metal every 5)' : ' every 5 seconds') + '.</p>' : ''}
 <p>Upgrade cost</p>${b.level < 3 ? cost(s, g.cost(b.type, b.level)) : 'Max rank'}
 <div class="actions">${btn('upgrade', 'Upgrade', 'primary', b.level >= 3 || !g.can(g.cost(b.type, b.level)))}${btn('repair', 'Repair · ' + Math.ceil((b.max - b.hp) / 35) + ' metal', '', b.hp >= b.max || !g.can([Math.ceil((b.max - b.hp) / 35)]))}</div>
 ${b.type ? btn('dismantle', 'Dismantle · recover 60%', 'wide') : btn('raid', 'Call raid early', 'wide', s.raid)}`;
    case 'inventory':
      return `<h3>Level ${p.level} · ${p.xp} / ${p.level * 80} XP</h3>
 <p>Armor Mk ${p.armor} &nbsp; / &nbsp; Tuning Mk ${p.tune} &nbsp; / &nbsp; Shield Mk ${p.coil} &nbsp; / &nbsp; ${g.drones} escort drones</p>
 ${workshop(s)}<div class="grid">${p.weapons.map(i => {
        const [name, dmg, delay, n, rarity, desc] = weapons[i];
        return `<button class="card ${i === p.weapon ? 'online' : ''}" data-act="equip:${i}"><div class="bar"><span class="label">${rarity}</span><kbd>${i<5?i+1:'Mk '+gear(s,i).rank}</kbd></div><strong>${name}</strong><small>${desc}</small><small>${dmg} base DMG · ${(1 / delay).toFixed(1)}/s · ${n} energy</small>${compare(s,i)}<span class="label">${i === p.weapon ? 'Equipped' : 'Equip'}</span></button>`;
      }).join('')}</div>
 <p>Pack &nbsp; ${p.med + p.cell} / ${g.pack} &nbsp; · &nbsp; Storage limit ${g.cap} per resource</p>
 <div class="actions">${btn('med', 'H · Medkit ×' + p.med, '', !p.med || p.hp === p.maxHp)}${btn('cell', 'F · Cell ×' + p.cell, '', !p.cell || p.energy === p.maxEnergy)}</div>
 <p>${goods.map((n, i) => n + ' ' + s.stock[i]).join(' &nbsp; / &nbsp; ')}</p>`;
    case 'craft':
      return `<div class="grid">${recipes.map(([name, desc, res], i) => `<div class="card"><strong>${name}</strong><small>${desc}</small>${cost(s, res)}${btn('make:' + i, g.recipeReason(i) || 'Fabricate', '', !!g.recipeReason(i))}</div>`).join('')}</div>`;
    case 'build':
      return `<div class="bar"><h3>Power ${g.power} MW &nbsp; / &nbsp; Demand ${g.demand} MW</h3><span class="label">${s.base.length} structures</span></div>
 <p>Select a blueprint, then click a clear tile near you. Press E at an existing structure to manage it.</p>
 <div class="grid">${buildings.map(([name, hp, watts,, desc, img], i) => !i && s.base.some(b => !b.type) ? '' : `<button data-act="plan:${i}" class="card"><div class="bar">${icon(img)}<strong>${name}</strong><small>${watts > 0 ? '+' : ''}${watts} MW</small></div><small>${desc}</small>${cost(s, g.cost(i))}</button>`).join('')}</div>`;
    case 'tech':
      return `<p>Follow each branch from left to right. Tiers 2–4 require a powered lab. Select an available technology to research it.</p>` + branches.map((name, j) => `<div class="branch"><h3>${name}</h3>${tech.slice(j * 4, j * 4 + 4).map(([title, desc], k) => {
        const i = j * 4 + k,
          why = g.researchReason(i);
        return `<button data-act="research:${i}" title="${why || 'Research now'}" class="card ${g.has(i) ? 'online' : ''}"><b>${title}</b><small>${desc}</small>${g.has(i) ? '<span class="label">✓ Online</span>' : cost(s, researchCost(i))}${why && !g.has(i) ? '<small class="bad">' + why + '</small>' : ''}</button>`;
      }).join('')}</div>`).join('');
    case 'missions':
      return `<span class="label">Campaign · ${story[s.stage][0]}</span><p>${missionText(s)} &nbsp; ${s.raid ? 'Raid in progress' : 'Next raid in ' + clock(s.nextRaid - s.time)}</p>
 <div class="grid">${quests.map(([name, desc, n, metric, reward], i) => `<div class="card"><strong>${name}</strong><small>${desc} · ${Math.min(s.metrics[metric], n)} / ${n}</small><span class="label">Reward</span>${cost({
        ...s,
        stock: reward
      }, reward)}${btn('accept:' + i, s.done.includes(i) ? 'Complete' : s.accepted.includes(i) ? 'In progress' : 'Accept contract', '', s.accepted.includes(i))}</div>`).join('')}</div>
 <p>Achievements · ${s.badges.join(' / ') || 'None unlocked'}</p>`;
    case 'map':
      return `<div class="bar"><span class="label">Seed ${escape(s.seed)} &nbsp; / &nbsp; ${s.metrics.regions} regions</span>${btn('unmark', 'Clear waypoint', '', !s.mark)}</div>
 <p>Click to plot a waypoint. Cyan marks allies and trade. Red marks threats. Gold marks signals.</p><canvas id="atlas" width="1024" height="1024"></canvas>${destinations(s)}`;
  }
}
export function panel(id, g, b, settings, saved, refresh = false) {
  const modal = $('overlay'),
    scroll = refresh ? modal.querySelector('.content')?.scrollTop : 0;
  const title = tabs[id]?.[0] || label[id]||extra[id];
  const inner = id === 'settings' ? settingsMenu(settings) : id==='new'?createForm(newMenu(false)):id==='roster'?roster(b):id==='manual'?manual():extra[id]||id==='trade'?extraPanel(id,g,b):localMenu(id,g,b);
  modal.innerHTML = `<div class="panel ${tabs[id] || extra[id] || ['manual','trade','new'].includes(id) ? '' : 'narrow'}" role="dialog" aria-label="${title}">
 <div class="title"><h2>${title}</h2>${id === 'death' ? '' : square('close', 'Close', 'close')}</div>
 ${tabs[id] ? '<div class="tabs">' + Object.entries(tabs).map(([k, [name, letter]]) => btn(k, letter + ' · ' + name, k === id ? 'active' : '')).join('') + '</div><div class="stock" style="position:static;transform:none;padding:10px">' + counts(g.s) + '</div>' : ''}
 <div class="content">${g&&(tabs[id]||extra[id])?links():''}${inner}</div></div>`;
  modal.hidden = false;
  if (scroll) modal.querySelector('.content').scrollTop = scroll;
  if(id==='new')preview()
  if (id === 'map') drawMap($('atlas'), g, true);
}
export function createHud() {
  $('home').hidden = true;
  $('hud').hidden = false;
  $('overlay').hidden = true;
  $('hud').innerHTML = `
 <div class="vitals"><div class="bar"><span class="label" id="level"></span><span class="detail" id="xp"></span></div>
 ${['Health', 'Shield', 'Stamina', 'Energy'].map((name, i) => `<div class="stat" title="${name}" style="--t:${['#ff487d', '#32dcff', '#94ef86', '#c295ff'][i]}">${icon(['plus', 'shield', 'run', 'bolt'][i])}<i><b id="stat${i}"></b></i><span id="value${i}"></span></div>`).join('')}</div>
 <div class="stock" id="counts"></div>
 <button data-act="map" title="Open world map [M]" class="radar"><span class="label" id="district"></span><canvas id="mini" width="340" height="316"></canvas><span class="detail" id="time"></span></button>
 <button class="objective" data-act="missions"><span id="goal" class="gold"></span><span class="detail" id="task"></span><span class="detail" id="raid"></span></button>
 <div class="hot">${Object.entries({
    ...tabs,
    pause: ['Pause', 'Esc', 'pause']
  }).map(([k, [text, l, img]]) => `<button title="${text} [${l}]" aria-label="${text}" data-act="${k}">${icon(img)}<small>${l}</small></button>`).join('')}</div>
 <div class="gun"><span class="label" id="weapon"></span><div class="detail" id="abilities"></div><div class="detail cyan" id="skills"></div></div>
 <div class="tip" id="tip" hidden></div><div class="boss" id="boss" hidden></div><div class="debug" id="debug" hidden></div>`;
}
export function updateHud(g, settings, plan, aim, fps) {
  const {
      s
    } = g,
    p = s.p;
  const write = (id, v) => {
    if ($(id).textContent !== v) $(id).textContent = v;
  };
  write('level', 'LV ' + p.level + '  //  '+classes[s.v2.look.cls][0]);
  write('xp', p.xp + ' / ' + p.level * 80 + ' XP');
  [p.hp, p.shield, p.stamina, p.energy].forEach((v, i) => {
    $('stat' + i).style.width = clamp(v / [p.maxHp, p.maxShield, 100, p.maxEnergy][i] * 100, 0, 100) + '%';
    write('value' + i, '' + Math.ceil(v));
  });
  const hash = s.stock.join(',');
  if ($('counts').dataset.hash !== hash) {
    $('counts').innerHTML = counts(s);
    $('counts').dataset.hash = hash;
  }
  write('district', regions[region(p.x, p.y)][0]);
  write('time', clock(g.hour * 60) + ' · ' + ['Clear', 'Rain', 'Fog', 'Storm'][s.weather]);
  drawMap($('mini'), g);
  write('goal', 'J  /  ' + (s.mode === 'survival' && !s.won ? 'Survive ' + clock(600 - s.time + s.survivalStart) : story[s.stage][0]));
  write('task', missionText(s));
  write('raid', s.raid ? '⚠ Raid in progress' : !s.base.some(b => !b.type) ? 'Core lost · Rebuild with B' : 'Raid ' + clock(s.nextRaid - s.time) + '  ·  Grid ' + g.demand + '/' + g.power + ' MW');
  write('weapon', p.weapon + 1 + '  /  ' + weapons[p.weapon][0]);
  write('abilities', 'H ×' + p.med + '   ·   EMP ' + (p.emp > 0 ? Math.ceil(p.emp) + 's' : p.energy < 32 ? 'low' : 'ready') + (g.has(3) ? ' · Q ' + Math.ceil(p.orb) + 's' : ''));
  const v=s.v2,a=gear(s,p.weapon),f=mount(s)
  if(v.route){
   write('goal',zones[v.route.id][0])
   write('task',v.route.keys.length?v.route.keys[0].name+' · '+v.route.keys.length+' left':'Eliminate the guardian')
  }
  write('weapon',f?chassis[f.type][0]+' · '+Math.ceil(f.hp)+' HP · '+Math.ceil(f.fuel)+' EN':weapons[p.weapon][0]+'  /  '+(v.reload>0?'Reloading':v.charge?'Charge '+Math.round(v.charge/1.4*100)+'%':p.weapon===1?'Combo ×'+(v.combo+1):a.mag+' · '+(p.weapon?v.ammo[guns[p.weapon][1]]:'∞')))
  write('skills',f?'V Exit · O Garage':skillKeys.map((key,i)=>key+' '+(v.cool[i]>0?Math.ceil(v.cool[i]):'●')).join('  ')+' · K Skills')
  const o = g.nearby();
  let msg = '';
  if (plan != null) msg = buildings[plan][0] + ' · ' + (g.valid(plan, snap(aim.x), snap(aim.y)) || 'Click to place') + ' · Esc to cancel';else if (o) msg = '[E] ' + (o.kind === 'node' ? 'Mine ' + goods[o.type] : o.kind === 'building' ? !o.type && s.stage === 6 ? s.metrics.defenses ? 'Reboot network' : 'Defend Haven' : 'Manage ' + buildings[o.type][0] : o.name);else if (settings.tutorial && s.time < 16 && s.stage === 0) msg = 'WASD Move  ·  E Salvage  ·  Left click Fire  ·  Space Dodge';else if (settings.tutorial && s.stage > 0 && s.stage < 4 && s.time < 50) msg = 'B Build  ·  E Manage  ·  T Research  ·  J Contracts';else if (s.event) msg = 'Supply pod · ' + clock(s.event.end - s.time) + ' remaining';
  $('tip').hidden = !msg;
  write('tip', msg);
  const boss = s.bots.find(e => e.type >= 5 && dist(e, p) < 960);
  $('boss').hidden = !boss;
  if (boss) $('boss').innerHTML = `${enemies[boss.type][0]} &nbsp; // &nbsp; PHASE 0${boss.phase}<div class="health"><b style="width:${100 * boss.hp / boss.max}%"></b></div>`;
  $('debug').hidden = !settings.debug;
  if (settings.debug) write('debug', Math.round(fps) + ' FPS · '+(1000/fps).toFixed(1)+' ms · 60 Hz\n' + (g.active?.length||0) + ' active · ' + g.shots.length + ' shots\n' + g.world.chunks.size + ' chunks · ' + clock(s.time) + '\nX ' + Math.round(p.x) + '  Y ' + Math.round(p.y));
}
