export class CartPage {
  constructor(page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: 'CARRINHO' });
  }

  async waitUntilVisible() {
    await this.dialog.waitFor({ state: 'visible' });
  }

  async getItemText(productName) {
    const item = this.dialog.locator('article').filter({
      has: this.page.getByRole('img', { name: productName, exact: true }),
    });
    await item.waitFor({ state: 'visible' });
    return item.innerText();
  }
}
