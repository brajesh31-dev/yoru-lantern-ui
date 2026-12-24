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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../token-budget/index.html')).href);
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
      assert.equal(await page.locator('.coin').count(), 30);
      await page.getByRole('button', { name: 'Add Mini lantern' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#remaining').textContent(), '22 left');
      assert.equal(await page.locator('.coin').count(), 22);
      await page.getByRole('button', { name: 'Add Paper fan' }).click();
      assert.equal(await page.locator('#spent').textContent(), '12 / 30 USED');
      await page.locator('#budget').fill('10');
      assert.equal(await page.locator('#remaining').textContent(), '18 left');
      await page.locator('#budget').press('Tab');
      assert.equal(await page.locator('#budget').inputValue(), '30');
      await page.locator('#budget').fill('13');
      assert.equal(await page.locator('#remaining').textContent(), '1 left');
      assert.equal(
        await page.getByRole('button', { name: 'Add Souvenir ribbon' }).isDisabled(),
        true
      );
      await page.getByRole('button', { name: 'Undo last choice' }).click();
      assert.equal(await page.locator('#remaining').textContent(), '5 left');
      assert.equal(await page.locator('#ledger li').count(), 1);
      await page.getByRole('button', { name: 'Restore example' }).click();
      assert.equal(await page.locator('.coin').count(), 30);
      assert.equal(await page.locator('#ledger li').count(), 0);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yoru-budget-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Festival Purse pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
