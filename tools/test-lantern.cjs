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
        pathToFileURL(path.resolve(__dirname, '../lantern-designer/index.html')).href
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
      assert.equal(await page.locator('#lamp').getAttribute('data-shape'), 'round');
      const shadow = await page.locator('.paper').evaluate((el) => getComputedStyle(el).boxShadow);
      assert.notEqual(shadow, 'none');
      await page.getByRole('button', { name: 'Jade paper' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#color').inputValue(), '#81c8b5');
      await page.locator('#shape').selectOption('cylinder');
      assert.equal(await page.locator('#lamp').getAttribute('data-shape'), 'cylinder');
      await page.locator('#pattern').selectOption('dots');
      assert.equal(await page.locator('#lamp').getAttribute('data-pattern'), 'dots');
      await page.locator('#brightness').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#level').textContent(), '100%');
      await page.getByRole('button', { name: 'Switch light off' }).click();
      assert.equal(
        await page.locator('#lamp').evaluate((e) => e.style.getPropertyValue('--light')),
        '0'
      );
      assert.equal(await page.locator('#brightness').inputValue(), '100');
      await page.getByRole('button', { name: 'Switch light on' }).click();
      assert.equal(
        await page.locator('#lamp').evaluate((e) => e.style.getPropertyValue('--light')),
        '1'
      );
      await page.getByRole('button', { name: 'Restore lantern' }).click();
      assert.equal(await page.locator('#brightness').inputValue(), '70');
      assert.equal(await page.locator('#color').inputValue(), '#ef9665');
      assert.equal(await page.locator('#lamp').getAttribute('data-shape'), 'round');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yoru-lantern-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Paper Glow pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
