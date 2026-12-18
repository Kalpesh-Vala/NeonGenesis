// npm run online in another terminal. Use an isolated NEON_DB for test guests.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({
  headless: process.env.HEADED !== '1'
});
const errors = [];
const open = async () => {
  const context = await browser.newContext({
    viewport: {
      width: 1280,
      height: 720
    }
  });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(process.env.NEON_URL || 'http://localhost:3002');
  return page;
};
const act = (p, id) => p.locator('[data-act="' + id + '"]:visible').first().click();
try {
  const a = await open();
  for (const [width, height] of [[1280, 720], [1920, 1080], [2560, 1440]]) {
    await a.setViewportSize({
      width,
      height
    });
    assert.ok(await a.locator('#menu button').evaluateAll(els => els.every(el => {
      const b = el.getBoundingClientRect();
      return b.top >= 0 && b.bottom < innerHeight && b.right <= innerWidth;
    })));
    await act(a, 'new');
    await a.selectOption('#cls', '3');
    await a.fill('#call', 'Quartz');
    await a.selectOption('#hair', '3');
    await act(a, 'start');
    await a.waitForSelector('#hud .hot');
    assert.ok(await a.locator('#hud .hot').evaluate(el => {
      const b = el.getBoundingClientRect();
      return b.top > innerHeight * .75 && b.bottom <= innerHeight && b.width > b.height * 4;
    }));
    await a.reload();
    await act(a, 'continue');
    await a.keyboard.press('k');
    await a.getByText(/Quartz · Ranger/).waitFor();
    await a.keyboard.press('Escape');
    await a.keyboard.press('Escape');
    await act(a, 'quit');
  }
  await act(a, 'full');
  await a.waitForFunction(() => !!document.fullscreenElement);
  await a.evaluate(() => document.exitFullscreen());
  const b = await open();
  for (const p of [a, b]) {
    await act(p, 'arena');
    await p.fill('#call', p === a ? 'Aurora' : 'Blaze');
    await act(p, 'net:connect');
    await p.locator('[data-act="net:create"]').waitFor();
  }
  await act(a, 'net:create');
  const code = await a.locator('b.gold').innerText();
  await b.fill('#invite', code);
  await act(b, 'net:join');
  await act(b, 'net:ready');
  await a.getByText('Ready', {
    exact: true
  }).first().waitFor();
  await act(a, 'net:ready');
  await a.getByText('Unready', {
    exact: true
  }).waitFor();
  await act(a, 'net:start');
  for (const p of [a, b]) await p.waitForSelector('#matchTop');
  await a.bringToFront();
  const {
    width,
    height
  } = a.viewportSize();
  await a.mouse.move(width * .83, height * .5);
  await a.mouse.down();
  for (const p of [a, b]) await p.getByText('Aurora wins', {
    exact: true
  }).waitFor({
    timeout: 35000
  });
  await a.mouse.up();
  assert.deepEqual(errors, []);
  console.log('Browser regression passed');
} finally {
  await browser.close();
}
