class ParfumPage {
  constructor(page) {
    this.page = page;

    this.acceptCookiesBtn = page.locator('button:has-text("Alle akzeptieren")');
    this.productCards = page.locator('[data-testid="product-tile"]');
  }

  async navigate() {
    await this.page.goto('https://www.douglas.de/de/c/parfum/01', {
      waitUntil: 'domcontentloaded'
    });
  }

  async acceptCookies() {
    if (await this.acceptCookiesBtn.first().isVisible({ timeout: 3000 })) {
      await this.acceptCookiesBtn.first().click();
    }
  }

  async getProductCount() {
    return await this.productCards.count();
  }
}

module.exports = { ParfumPage };
