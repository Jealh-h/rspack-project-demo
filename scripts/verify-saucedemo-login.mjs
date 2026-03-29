import { chromium } from 'playwright';

const url = 'https://www.saucedemo.com/';
const user = 'standard_user';
const pass = 'secret_sauce';

// Prefer system Chrome so `npx playwright install chromium` is not required.
const browser = await chromium.launch({
  headless: true,
  channel: 'chrome',
});
const page = await browser.newPage();

try {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-test="username"]').fill(user);
  await page.locator('[data-test="password"]').fill(pass);
  await page.locator('[data-test="login-button"]').click();

  await page.waitForURL(/inventory\.html$/);

  const inventoryTitle = await page.locator('.title').first().textContent();
  const itemCount = await page.locator('.inventory_item').count();

  const ok =
    page.url().includes('inventory.html') &&
    inventoryTitle?.includes('Products') &&
    itemCount > 0;

  console.log(JSON.stringify({ ok, url: page.url(), inventoryTitle: inventoryTitle?.trim(), itemCount }, null, 2));
  process.exit(ok ? 0 : 1);
} finally {
  await browser.close();
}
