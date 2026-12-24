const assert = require('node:assert/strict'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(
        pathToFileURL(path.resolve(__dirname, '../festival-itinerary/index.html')).href
      );
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      assert.equal(await page.locator('#sum').textContent(), '100 min');
      assert.equal(await page.locator('#unique').textContent(), '100 min');
      await page.getByRole('checkbox', { name: 'Folk music' }).focus();
      await page.keyboard.press('Space');
      assert.equal(await page.locator('#sum').textContent(), '145 min');
      assert.equal(await page.locator('#unique').textContent(), '130 min');
      assert.match(await page.locator('#conflict-list').textContent(), /15 min overlap/);
      await page.getByRole('checkbox', { name: 'Story circle' }).check();
      assert.equal(await page.locator('#sum').textContent(), '180 min');
      assert.equal(await page.locator('#unique').textContent(), '145 min');
      assert.equal(await page.locator('#conflict-list li').count(), 2);
      assert.match(await page.locator('#conflict-list').textContent(), /20 min overlap/);
      await page.getByRole('button', { name: 'Clear selections' }).click();
      assert.equal(await page.locator('#unique').textContent(), '0 min');
      assert.equal(await page.locator('.lane').count(), 0);
      await page.getByRole('button', { name: 'Restore sample evening' }).click();
      assert.equal(await page.locator('#sum').textContent(), '100 min');
      assert.equal(await page.locator('#conflict-list li').count(), 0);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yoru-itinerary-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Night Parade pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
