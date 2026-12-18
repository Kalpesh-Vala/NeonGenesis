import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';
import { SAVE } from '../src/game.js';
test('packaged game boots, navigates, saves and continues in a DOM', async () => {
  const w = new Window({
    url: 'http://localhost:3000/',
    settings: {
      disableJavaScriptFileLoading: true,
      disableCSSFileLoading: true
    }
  });
  const d = w.document;
  const styles = d.createElement('style');
  styles.textContent = readFileSync('style.css', 'utf8');
  d.head.append(styles);
  d.body.innerHTML = readFileSync('index.html', 'utf8').split('<body>')[1].split('<script')[0];
  let frame,
    t = 0,
    draws = 0;
  const ctx = new Proxy({
    globalAlpha: 1,
    createRadialGradient() {
      return {
        addColorStop() {}
      };
    }
  }, {
    get(obj, k) {
      return obj[k] ?? ((...args) => {
        draws++;
        assert.ok(!args.some(x => typeof x === 'number' && !Number.isFinite(x)), String(k));
      });
    }
  });
  w.HTMLCanvasElement.prototype.getContext = () => ctx;
  w.requestAnimationFrame = fn => {
    frame = fn;
  };
  const advance = n => {
    for (let i = 0; i < n; i++) frame(t += 16.7);
  };
  const el = id => d.getElementById(id);
  const click = act => {
    const parent = el('overlay').hidden ? el('home').hidden ? el('hud') : el('home') : el('overlay');
    const button = parent.querySelector('[data-act="' + act + '"]');
    assert.ok(button, 'button exists ' + act);
    assert.ok(!button.disabled, 'enabled ' + act);
    button.click();
  };
  const press = (code, type = 'keydown') => w.dispatchEvent(new w.KeyboardEvent(type, {
    code
  }));
  const save = () => JSON.parse(w.localStorage.getItem(SAVE));
  try {
    Object.assign(globalThis, {
      window: w,
      document: d,
      requestAnimationFrame: w.requestAnimationFrame
    });
    await import('../game.js');
    assert.ok(el('menu').querySelector('[data-act=continue]').disabled);
    click('settings');
    click('close');
    click('manual');
    click('close');
    click('mute');
    click('arena');
    click('net:practice');
    advance(100);
    assert.ok(el('matchTop').textContent.includes('Duel'));
    click('net:exit');
    click('new');
    el('cls').value = '0';
    el('call').value = 'Atlas';
    el('helmet').value = '2';
    el('helmet').dispatchEvent(new w.Event('input', {
      bubbles: true
    }));
    assert.ok(el('preview').querySelector('svg'));
    el('seed').value = 'test';
    click('start');
    advance(8);
    assert.ok(draws > 1000);
    assert.ok(el('home').hidden);
    const shortcuts = d.querySelector('#hud .hot');
    assert.equal(shortcuts.querySelectorAll('button').length, 7);
    const bar = w.getComputedStyle(shortcuts);
    assert.equal(bar.display, 'flex');
    assert.equal(bar.flexDirection, 'row');
    assert.equal(bar.flexWrap, 'nowrap');
    assert.equal(bar.bottom, '22px');
    assert.equal(save().seed, 'test');
    press('KeyD');
    advance(20);
    press('KeyD', 'keyup');
    press('KeyE');
    press('Escape');
    click('save');
    const paused = save();
    assert.ok(paused.p.x > 40);
    assert.equal(paused.metrics.nodes, 1);
    advance(60);
    click('save');
    assert.equal(save().time, paused.time);
    click('settings');
    click('close');
    click('close');
    click('inventory');
    click('equip:1');
    click('craft');
    click('make:0');
    click('missions');
    click('accept:0');
    click('tech');
    click('research:0');
    click('map');
    assert.ok(el('atlas'));
    click('build');
    click('plan:1');
    el('world').dispatchEvent(new w.PointerEvent('pointerdown', {
      clientX: w.innerWidth / 2 + 65,
      clientY: w.innerHeight / 2 + 110,
      button: 0
    }));
    advance(10);
    press('Escape');
    click('quit');
    const saved = save();
    assert.equal(saved.p.weapon, 1);
    assert.equal(saved.p.med, 4);
    assert.deepEqual(saved.tech, [0]);
    assert.deepEqual(saved.accepted, [0]);
    assert.equal(saved.base.length, 2);
    click('continue');
    advance(2);
    press('Escape');
    click('save');
    assert.equal(save().p.x, saved.p.x);
    assert.equal(save().base.length, 2);
    assert.equal(save().metrics.nodes, 1);
    assert.equal(save().v2.look.helmet, 2);
    click('close');
    press('KeyK');
    assert.match(el('overlay').textContent, /Atlas/);
    click('train:0');
    click('diplomacy');
    assert.match(el('overlay').textContent, /Machine Collective/);
    click('journal');
    assert.match(el('overlay').textContent, /Achievements/);
    click('garage');
    assert.match(el('overlay').textContent, /Cybercycle/);
    press('Escape');
    press('Escape');
    click('quit');
    click('roster');
    assert.match(el('overlay').textContent, /Atlas/);
    click('new');
    el('call').value = 'Iris';
    el('cls').value = '1';
    el('cls').dispatchEvent(new w.Event('input', {
      bubbles: true
    }));
    assert.match(el('preview').textContent, /Phantom/);
    click('start');
    advance(2);
    press('KeyO');
    click('order:0');
    click('board:0');
    press('Escape');
    advance(9);
    press('Escape');
    click('quit');
    assert.equal(save().v2.look.name, 'Atlas');
    assert.equal(JSON.parse(w.localStorage.getItem(SAVE + '.1')).v2.ride, 0);
    click('roster');
    click('slot:0');
    advance(1);
    press('Escape');
    click('quit');
    assert.equal(save().v2.skill[0], 1);
    // Exercise the JSON download and file input without needing OS picker dialogs.
    click('roster');
    const original=w.localStorage.getItem(SAVE);
    let download;
    w.HTMLAnchorElement.prototype.click=function(){download=this.href};
    click('export:0');
    const exported=await (await fetch(download)).text();
    assert.equal(exported,original);
    const picker=el('import');
    Object.defineProperty(picker,'files',{value:[new w.File([exported],'slot.json',{type:'application/json'})]});
    picker.dispatchEvent(new w.Event('change',{bubbles:true}));
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(JSON.parse(w.localStorage.getItem(SAVE+'.2')).v2.look.name,'Atlas');
    assert.equal(w.localStorage.getItem(SAVE),original);
    press('Escape');click('quit');
    for (const mode of ['team', 'royale', 'coop']) {
      click('arena');
      el('rules').value = mode;
      click('net:practice');
      advance(260);
      click('net:exit');
    }
  } finally {
    await w.happyDOM.abort();
    w.close();
  }
});
test('portable edition embeds the tested JS and local assets', () => {
  const html = readFileSync('NeonGenesis.html', 'utf8');
  assert.ok(html.includes('<script>' + readFileSync('game.js', 'utf8') + '</script>'));
  for (const name of ['mark.svg', 'frontier.png', 'geist.woff2']) {
    assert.ok(html.includes(readFileSync('assets/' + name).toString('base64')));
  }
  assert.ok(!html.includes('assets/'));
});
