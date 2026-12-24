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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../stall-queue/index.html')).href);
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
      assert.equal(await page.locator('#waiting').textContent(), '3 / 6 WAITING');
      const issue = page.getByRole('button', { name: 'Issue new ticket' }),
        serve = page.getByRole('button', { name: 'Serve next' }),
        undo = page.getByRole('button', { name: 'Return last served' });
      await issue.focus();
      await page.keyboard.press('Enter');
      await issue.click();
      await issue.click();
      assert.equal(await page.locator('#waiting').textContent(), '6 / 6 WAITING');
      assert.equal(await issue.isDisabled(), true);
      await serve.click();
      assert.equal(await page.locator('#last').textContent(), '001');
      assert.equal(await page.locator('.ticket').first().locator('b').textContent(), '002');
      await issue.click();
      assert.equal(await undo.isDisabled(), true);
      await serve.click();
      assert.equal(await page.locator('#last').textContent(), '002');
      await undo.click();
      assert.equal(await page.locator('.ticket').first().locator('b').textContent(), '002');
      assert.equal(await page.locator('#last').textContent(), '001');
      assert.equal(await page.locator('#waiting').textContent(), '6 / 6 WAITING');
      await page.getByRole('button', { name: 'Reset stall' }).click();
      assert.equal(await page.locator('#waiting').textContent(), '3 / 6 WAITING');
      assert.equal(await page.locator('#last').textContent(), '—');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yoru-queue-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Stall Tickets pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
