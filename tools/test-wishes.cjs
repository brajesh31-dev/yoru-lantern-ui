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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../wish-tags/index.html')).href);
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
      assert.equal(await page.locator('.tag').count(), 2);
      await page.locator('#note').fill('Practice kindness.');
      await page.locator('#tint').selectOption('jade');
      await page.getByRole('button', { name: 'Tie a tag' }).click();
      assert.equal(await page.locator('.tag').count(), 3);
      assert.equal(await page.locator('.tag').last().getAttribute('data-tint'), 'jade');
      await page.getByRole('button', { name: 'Edit tag 3' }).click();
      await page.locator('#note').fill('Practice kindness every day.');
      await page.locator('#tint').selectOption('lilac');
      await page.getByRole('button', { name: 'Save tag' }).click();
      assert.equal(
        await page.locator('.tag').last().locator('p').textContent(),
        'Practice kindness every day.'
      );
      await page.getByRole('button', { name: 'Remove tag 3' }).click();
      assert.equal(await page.locator('.tag').count(), 2);
      await page.getByRole('button', { name: 'Undo last removal' }).click();
      assert.equal(await page.locator('.tag').last().getAttribute('data-tint'), 'lilac');
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download notes' }).click()
      ]);
      assert.equal(download.suggestedFilename(), 'yoru-wish-tags.txt');
      const bytes = await fs.readFile(await download.path(), 'utf8');
      assert.match(bytes, /TAG 03 \(lilac\)\nPractice kindness every day\./);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yoru-wishes-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Wish Ribbons pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
