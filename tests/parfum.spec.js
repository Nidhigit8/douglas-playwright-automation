const { test, expect } = require('@playwright/test');
const { ParfumPage } = require('../pages/ParfumPage');

test.describe('Douglas Parfum Stable Tests', () => {

  test('Navigate to Parfum page', async ({ page }) => {
    const parfum = new ParfumPage(page);

    await parfum.navigate();
    await parfum.acceptCookies();

    await expect(page).toHaveURL(/parfum/);
  });

  test('Verify product list is displayed', async ({ page }) => {
    const parfum = new ParfumPage(page);

    await parfum.navigate();
    await parfum.acceptCookies();

    const count = await parfum.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

 test('Verify product cards are loaded', async ({ page }) => {
  const parfum = new ParfumPage(page);

  await parfum.navigate();
  await parfum.acceptCookies();

  // Wait for at least one product card to exist in DOM
  await page.waitForSelector('[data-testid="product-tile"]', { timeout: 10000 });

  const count = await parfum.getProductCount();
  expect(count).toBeGreaterThan(0);
});


  test('Verify page does not show Access Denied', async ({ page }) => {
    const parfum = new ParfumPage(page);

    await parfum.navigate();
    await parfum.acceptCookies();

    await expect(page.locator('text=Access Denied')).toHaveCount(0);
  });

});
