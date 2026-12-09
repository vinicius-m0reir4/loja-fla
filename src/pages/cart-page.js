export class CartPage {
  constructor(page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: 'CARRINHO' });
  }

  async waitUntilVisible() {
    if (!(await this.dialog.isVisible())) {
      const cartButton = this.page.getByRole('button', { name: 'Carrinho', exact: true });
      if ((await cartButton.getAttribute('aria-expanded')) !== 'true') {
        await cartButton.click();
      }
    }
    await this.dialog.waitFor({ state: 'visible' });
  }

  async getItemText(productName) {
    const item = this.dialog.locator('article').filter({ hasText: productName });
    await item.waitFor({ state: 'visible' });
    return item.innerText();
  }
}
