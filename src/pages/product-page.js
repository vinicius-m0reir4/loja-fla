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
    await this.waitForPrivacyDialog();
    await this.dismissPopups();
  }

  async waitForPrivacyDialog() {
    const privacyDialog = this.page.getByRole('dialog', { name: 'Controle sua privacidade' });
    try {
      await privacyDialog.waitFor({ state: 'visible', timeout: 5000 });
    } catch (error) {
      if (error.name !== 'TimeoutError') {
        throw error;
      }
    }
  }

  async getSummaryText() {
    return this.summary.innerText();
  }

  async dismissPopups() {
    const sponsoredPopupCloseButton = this.page.getByRole('button', {
      name: /^Fechar popup /,
    });
    if (await sponsoredPopupCloseButton.isVisible()) {
      await sponsoredPopupCloseButton.click();
      await sponsoredPopupCloseButton.waitFor({ state: 'hidden' });
    }

    const privacyDialog = this.page.getByRole('dialog', { name: 'Controle sua privacidade' });
    if (await privacyDialog.isVisible()) {
      await privacyDialog.getByRole('button', { name: 'Rejeitar', exact: true }).click();
      await privacyDialog.waitFor({ state: 'hidden' });
    }
  }

  async addToCart(size) {
    await this.dismissPopups();
    await this.summary.getByRole('button', { name: size, exact: true }).click();
    await this.dismissPopups();
    const addButton = this.summary.getByRole('button', {
      name: `Adicionar ${this.productName} ao carrinho`,
      exact: true,
    });
    await addButton.click();
  }
}
