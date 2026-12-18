import { ArenaClient } from './multiplayer.js';
import { Game, initial, readSave } from './game.js';
import { Renderer } from './render.js';
import { snap, clamp, EDGE } from './world.js';
import { AudioEngine } from './audio.js';
import { $, home, utility, panel, createHud, updateHud, notify, tabs } from './ui.js';
let storage;
try {
  storage = window.localStorage;
} catch {}
const configKey = 'neon.settings';
const settings = {
  mute: false,
  music: 34,
  sfx: 62,
  contrast: false,
  motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  tutorial: true,
  debug: false
};
try {
  const previous = JSON.parse(storage.getItem(configKey));
  for (const k in settings) if (typeof previous?.[k] === typeof settings[k]) settings[k] = typeof settings[k] === 'number' ? clamp(previous[k], 0, 100) : previous[k];
} catch {}
const audio = new AudioEngine(settings),
  view = new Renderer($('world'));
let game,
  screen = '',
  building,
  plan = null,
  saved = readSave(storage),
  lastSave = 0;
const keys = new Set(),
  mouse = {
    x: view.w * .61,
    y: view.h * .46
  };
const input = {
  attack: false,
  dodge: false
};
const arena=new ArenaClient(view,settings,audio,notify,()=>{
 arena.online=false
 clear();show();home(saved,settings)
})
function configure() {
  document.body.classList.toggle('no-motion', !settings.motion);
  document.body.classList.toggle('contrast', settings.contrast);
  audio.volume();
  utility(settings);
  try {
    storage.setItem(configKey, JSON.stringify(settings));
  } catch {}
}
function clear() {
  keys.clear();
  input.attack = input.dodge = false;
}
function save(silent = false) {
  if (!game) return false;
  lastSave = game.s.time;
  if (!game.save(storage)) {
    if (!silent) notify('Storage unavailable · save failed');
    return false;
  }
  if (!silent) notify('Progress saved');
  return true;
}
function show(id = '', b) {
  clear();
  plan = null;
  screen = id;
  building = b;
  if (id) {
    $('home').inert = $('hud').inert = true;
    panel(id, game, building, settings, saved);
    if (id === 'death' || id === 'victory') save(true);
  } else {
    $('overlay').hidden = true;
    $('home').inert = $('hud').inert = false;
  }
}
function refresh() {
  panel(screen, game, building, settings, saved, true);
}
function start(state) {
  $('toast').replaceChildren();
  if (!state) {
    notify('Unable to read save');
    return;
  }
  game = new Game(state, {
    notify,
    sound: n => audio.play(n),
    open: show
  });
  createHud();
  show();
  view.x = state.p.x;
  view.y = state.p.y;
  lastSave = state.time;
  if (game.dead) show('death');else if (!save(true)) notify('Local saving unavailable');
  render(1);
}
function back() {
  if (screen === 'death') return;
  if (game && ['manual', 'settings'].includes(screen)) {
    show('pause');
    return;
  }
  if (screen || plan != null) show();else if (game) show('pause');
}
function choose(el) {
  if (!el || el.disabled) return;
  $('menu').querySelector('.chosen')?.classList.remove('chosen');
  el.classList.add('chosen');
}
function action(act) {
  const [id, val] = act.split(':'),
    i = Number(val);
  audio.start();
  audio.play('ui');
  if(id==='arena'){clear();arena.open();return}
  if(id==='net'){arena.action(act);return}
  if (id === 'close') {
    back();
    return;
  }
  if (id === 'mute') {
    settings.mute = !settings.mute;
    configure();
    return;
  }
  if (id === 'full') {
    try {
      const result = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
      result?.catch(() => notify('Fullscreen unavailable'));
    } catch {
      notify('Fullscreen unavailable');
    }
    return;
  }
  if (id === 'start') {
    const state = initial($('seed').value.trim() || '2189', Number($('difficulty').value), $('mode').value);
    if (state.mode === 'survival') state.nextRaid = 64;
    start(state);
    return;
  }
  if (id === 'continue') {
    start(readSave(storage));
    return;
  }
  if (tabs[id] || ['new', 'settings', 'manual', 'pause'].includes(id)) {
    show(id);
    return;
  }
  if (!game) return;
  switch (id) {
    case 'save':
      save();
      return;
    case 'quit':
      if (!save(true) && screen !== 'death' && !window.confirm('Saving failed. Return to the title and lose unsaved progress?')) return;
      game = null;
      saved = readSave(storage);
      show();
      home(saved, settings);
      return;
    case 'respawn':
      game.respawn();
      show();
      view.x = game.s.p.x;
      view.y = game.s.p.y;
      save(true);
      return;
    case 'make':
      game.craft(i);
      break;
    case 'med':
    case 'cell':
      game.use(id);
      break;
    case 'equip':
      game.equip(i);
      break;
    case 'accept':
      game.accept(i);
      break;
    case 'plan':
      show();
      plan = i;
      return;
    case 'research':
      {
        const why = game.researchReason(i);
        if (why) {
          notify(why);
          return;
        }
        game.research(i);
        break;
      }
    case 'repair':
    case 'upgrade':
      game.manage(building, id);
      break;
    case 'dismantle':
      game.manage(building, id);
      show();
      return;
    case 'buy':
    case 'sell':
      game.trade(i, id === 'buy');
      break;
    case 'unmark':
      game.s.mark = null;
      break;
    case 'raid':
      game.raid();
      show();
      return;
    default:
      return;
  }
  refresh();
}
document.addEventListener('click', ev => {
  const button = ev.target.closest('button[data-act]');
  if (button && !button.disabled) {
    action(button.dataset.act);
    return;
  }
  if (ev.target.id === 'atlas') {
    const r = ev.target.getBoundingClientRect();
    game.s.mark = {
      x: ((ev.clientX - r.left) / r.width * 2 - 1) * EDGE,
      y: ((ev.clientY - r.top) / r.height * 2 - 1) * EDGE
    };
    show();
    notify('Waypoint set');
  }
});
document.addEventListener('input', ev => {
  const k = ev.target.dataset.option;
  if (!k) return;
  settings[k] = ev.target.type === 'range' ? Number(ev.target.value) : ev.target.checked;
  configure();
});
$('menu').addEventListener('pointerover', ev => choose(ev.target.closest('button')));
$('menu').addEventListener('focusin', ev => choose(ev.target.closest('button')));
window.addEventListener('keydown', ev => {
  const k = ev.code;
  if(arena.active){
    if(k==='Escape'){ev.preventDefault();arena.stop()}
    else if(k==='F3'){ev.preventDefault();settings.debug=!settings.debug;configure()}
    else if(arena.state)keys.add(k)
    return
  }
  if (k === 'Escape') {
    ev.preventDefault();
    if (!ev.repeat) back();
    return;
  }
  if (ev.target.matches?.('input,select')) return;
  if (!game && !screen) {
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      const buttons = [...$('menu').querySelectorAll('button:not(:disabled)')],
        index = buttons.findIndex(el => el.classList.contains('chosen'));
      ev.preventDefault();
      choose(buttons[(buttons.length + index + (k === 'ArrowDown' ? 1 : -1)) % buttons.length]);
      audio.play('ui');
    }
    if (k === 'Enter' && !ev.repeat && !ev.target.closest?.('.utility')) {
      ev.preventDefault();
      $('menu').querySelector('.chosen').click();
    }
    return;
  }
  if (!game || ev.repeat) return;
  if (screen && !tabs[screen]) return;
  if (k === 'F3') {
    ev.preventDefault();
    settings.debug = !settings.debug;
    configure();
    return;
  }
  const tab = Object.keys(tabs).find(id => 'Key' + tabs[id][1] === k);
  if (tab) {
    show(screen === tab || tab === 'build' && plan != null ? '' : tab);
    return;
  }
  if (screen) return;
  if (k === 'Space') {
    ev.preventDefault();
    input.dodge = true;
  }
  if (k === 'KeyE' && plan == null) game.interact();
  if (k === 'KeyH') game.use('med');
  if (k === 'KeyF') game.use('cell');
  if (k === 'KeyQ') game.ability('orb');
  if (/^Digit[1-5]$/.test(k)) game.equip(Number(k.slice(-1)) - 1);
  if (!screen) keys.add(k);
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('pointermove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener('pointerup', () => {input.attack = false;arena.fire=false});
window.addEventListener('pointercancel', clear);
$('world').addEventListener('contextmenu', e => e.preventDefault());
$('world').addEventListener('pointerdown', e => {
  if(arena.active&&arena.state){arena.fire=e.button===0;mouse.x=e.clientX;mouse.y=e.clientY;return}
  if (!game || screen) return;
  e.preventDefault();
  audio.start();
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  const a = view.point(mouse);
  if (plan != null) {
    if (e.button === 2 || e.button === 0 && game.build(plan, snap(a.x), snap(a.y))) plan = null;
  } else if (e.button === 0) {
    input.attack = true;
    const p = game.s.p;
    p.angle = Math.atan2(a.y - p.y, a.x - p.x);
    game.attack();
  } else if (e.button === 2) game.ability('emp');
});
$('world').addEventListener('wheel', ev => {
  if (game && !screen) view.zoom = clamp(view.zoom - Math.sign(ev.deltaY) * .12, .65, 1.8);
});
window.addEventListener('resize', () => {
  view.resize();
  if (game) render(1);
});
window.addEventListener('blur', () => {
  arena.fire=false;
  clear();
  if (game && !screen) show('pause');
});
window.addEventListener('pagehide', () => save(true));
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game) {
    if (!screen) show('pause');
    save(true);
  }
});
function render(dt) {
  view.draw(game, mouse, plan, settings, dt);
  if (hudWait <= 0 || dt >= 1) {
    updateHud(game, settings, plan, view.point(mouse), fps);
    hudWait = .095;
  }
}
let prev = 0,
  acc = 0,
  hudWait = 0,
  fps = 60;
function frame(t) {
  const dt = clamp((t - prev) / 1000, 0, .1);
  prev = t;
  audio.tick(!!arena.state||!!game && !screen);
  if(arena.active){fps+=((1/Math.max(.001,dt))-fps)*.06;arena.update(dt,keys,mouse,fps)}
  else if (game && !screen) {
    fps += (1 / Math.max(.001, dt) - fps) * .06;
    acc += dt;
    hudWait -= dt;
    input.dx = +keys.has('KeyD') - keys.has('KeyA');
    input.dy = +keys.has('KeyS') - keys.has('KeyW');
    input.sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    input.walk = keys.has('AltLeft') || keys.has('AltRight');
    input.aim = view.point(mouse);
    while (acc >= 1 / 60 && !screen) {
      game.step(1 / 60, input);
      acc -= 1 / 60;
    }
    render(dt);
    if (game.s.time - lastSave >= 30 && !save(true)) notify('Autosave failed · Check browser storage');
  } else acc = 0;
  requestAnimationFrame(frame);
}
home(saved, settings);
configure();
document.querySelector('.rain').innerHTML = Array.from({
  length: 82
}, (_, i) => `<i class="${i % 3 ? '' : 'ash'}" style="left:${Math.random() * 100}%;animation-duration:${i % 3 ? .7 + Math.random() : 4 + Math.random() * 7}s;animation-delay:-${Math.random() * 10}s"></i>`).join('');
requestAnimationFrame(frame);
