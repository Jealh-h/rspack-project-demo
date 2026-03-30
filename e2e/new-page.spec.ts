import { test, expect } from '@playwright/test';

test.describe('new-page route', () => {
  test('shows new page content at hash route', async ({ page }) => {
    await page.goto('/#/new-page');
    await expect(page.getByText('this is new page')).toBeVisible();
  });

  test('home nav includes link to new-page', async ({ page }) => {
    await page.goto('/#/');
    await page.getByRole('link', { name: 'new-page' }).click();
    await expect(page).toHaveURL(/#\/new-page$/);
    await expect(page.getByText('this is new page')).toBeVisible();
  });
});
