import { chromium } from 'playwright';

const failures = [];
const checks = [];
const check = (ok, message) => (ok ? checks : failures).push(message);
const base = process.env.ANTHEO_URL || 'http://127.0.0.1:4173/';
const widths = [320, 360, 390, 430, 1280];

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });

  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.locator('button[data-a="openDemo"]').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('button[data-a="openDemo"]').click();
  await page.locator('.nav3').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('#root .pane').waitFor({ state: 'visible', timeout: 10000 });
  check(true, 'demo business opens from onboarding');

  const screens = [
    ['Today', async () => page.locator('.nav3 button[data-v="today"]').click()],
    ['Business', async () => page.locator('.nav3 button[data-v="business"]').click()],
    ['Report', async () => {
      const target = page.locator('[data-t="report/month"]').first();
      if (await target.count()) await target.click();
      else await page.locator('[data-a="go"][data-t^="report/"]').first().click();
    }],
    ['Advice', async () => {
      const target = page.locator('[data-a="go"][data-t^="advice/"]').first();
      if (await target.count()) await target.click();
      else await page.locator('[data-a="tab"][data-v="advice"]').click();
    }],
    ['Shop', async () => {
      // Shop is intentionally a destination inside Business, not a primary nav tab.
      await page.locator('.nav3 button[data-v="business"]').click();
      await page.locator('[data-a="go"][data-t="shop"]').first().waitFor({ state: 'visible', timeout: 10000 });
      await page.locator('[data-a="go"][data-t="shop"]').first().click();
    }],
    ['Log / Add', async () => page.locator('.nav3 button[data-v="log"]').click()]
  ];

  for (const [name, action] of screens) {
    console.log('CHECK SCREEN ' + name);
    try {
      await action();
      await page.waitForTimeout(180);
      check((await page.locator('#root').innerText()).trim().length > 0, name + ' renders content');
    } catch (error) {
      check(false, name + ' navigation: ' + error.message);
    }
  }

  // Return to the main screen before measuring responsive layout.
  // A fresh page preserves the demo data but clears transient sheets and modal state.
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.nav3 button[data-v="today"]').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('.nav3 button[data-v="today"]').click();
  await page.waitForTimeout(100);
  for (const width of widths) {
    console.log('CHECK VIEWPORT ' + width);
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(80);
    const layout = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      headingOverflow: [...document.querySelectorAll('#root h1, #root h2, #root h3, #root button, #root label')]
        .filter(el => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && s.display !== 'none' &&
            (el.scrollWidth > el.clientWidth + 2) && s.overflowX !== 'auto' && s.overflowX !== 'scroll';
        }).slice(0, 12).map(el => ({ tag: el.tagName, text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 70), width: el.clientWidth, scroll: el.scrollWidth }))
    }));
    check(layout.document <= layout.viewport + 1 && layout.body <= layout.viewport + 1,
      width + 'px has no page-level horizontal overflow (doc ' + layout.document + ', body ' + layout.body + ')');
    check(layout.headingOverflow.length === 0,
      width + 'px has no clipped heading/button/label text' + (layout.headingOverflow.length ? ': ' + JSON.stringify(layout.headingOverflow) : ''));
  }

  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      dm: document.fonts.check('16px "DM Sans"'),
      instrument: document.fonts.check('24px "Instrument Serif"'),
      heading: getComputedStyle(document.querySelector('#root h1, #root h2, #root h3') || document.body).fontFamily
    };
  });
  check(fonts.dm, 'DM Sans font face loads');
  check(fonts.instrument, 'Instrument Serif font face loads');
  check(/Instrument Serif/.test(fonts.heading), 'editorial heading resolves to Instrument Serif');

  check(pageErrors.length === 0, 'no uncaught browser exceptions' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
  check(consoleErrors.length === 0, 'no browser console errors' + (consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''));

  await context.close();
} catch (error) {
  console.error('BROWSER QA CRASH: ' + (error?.stack || error));
  process.exitCode = 1;
} finally {
  await browser.close();
}

for (const message of checks) console.log('PASS ' + message);
for (const message of failures) console.error('FAIL ' + message);
console.log(`Browser QA: ${checks.length} passed, ${failures.length} failed.`);
if (failures.length) process.exit(1);
