const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../stamp-card/index.html')).href);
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
      assert.equal(await page.locator('#card-stamps [data-active=true]').count(), 2);
      await page.getByRole('button', { name: 'Toggle Moon stamp' }).click();
      assert.equal(await page.locator('#card-stamps [data-active=true]').count(), 3);
      await page.locator('#title').fill('Moon < lantern & flower');
      await page.locator('#ink').selectOption('jade');
      assert.equal(await page.locator('#card-heading').textContent(), 'Moon < lantern & flower');
      assert.equal(await page.locator('[data-stamp=moon] use').getAttribute('stroke'), '#427568');
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download SVG' }).click()
      ]);
      assert.equal(download.suggestedFilename(), 'yoru-festival-memory.svg');
      const bytes = await fs.readFile(await download.path(), 'utf8');
      assert.match(bytes, /Moon &lt; lantern &amp; flower/);
      assert.equal((bytes.match(/data-active="true"/g) || []).length, 3);
      assert.match(bytes, /<symbol id="moon-icon"/);
      assert.match(bytes, /href="#moon-icon"/);
      assert.equal((bytes.match(/https?:\/\//g) || []).length, 1);
      await page.screenshot({ path: '/tmp/yoru-stamps-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Restore card' }).click();
      assert.equal(await page.locator('#card-stamps [data-active=true]').count(), 2);
      assert.equal(await page.locator('#title').inputValue(), 'A night under lanterns');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Moon Stamps pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
