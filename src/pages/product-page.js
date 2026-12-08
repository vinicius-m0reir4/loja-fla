export class ProductPage {
  constructor(page, productName) {
    this.page = page;
    this.productName = productName;
    this.summary = page.getByRole('complementary', {
      name: `Resumo de compra de ${productName}`,
    });
  }

  async open(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.summary.waitFor({ state: 'visible' });
  }

  async getSummaryText() {
    return this.summary.innerText();
  }

  async addToCart(size) {
    await this.summary.getByRole('button', { name: size, exact: true }).click();
    await this.summary
      .getByRole('button', { name: `Adicionar ${this.productName} ao carrinho` })
      .click();
  }
}
