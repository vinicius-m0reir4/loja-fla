import assert from 'node:assert/strict';
import { Given, When, Then } from '@cucumber/cucumber';
import { CartPage } from '../../src/pages/cart-page.js';
import { ProductPage } from '../../src/pages/product-page.js';

const baseUrl = 'https://www.flamengo.com.br';
const normalize = (text) => text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR');

Given('que acesso o produto {string} no endereço {string}', async function (name, address) {
  this.product = { name, address };
  this.productPage = new ProductPage(this.page, name);
  await this.productPage.open(`${baseUrl}${address}`);
});

Then('o nome e o preço {string} são exibidos na página do produto', async function (price) {
  this.product.price = price;
  const details = normalize(await this.productPage.getSummaryText());
  assert.ok(details.includes(normalize(this.product.name)), 'Nome do produto não encontrado na página');
  assert.ok(details.includes(normalize(price)), `Preço ${price} não encontrado na página`);
});

When(
  'seleciono o tamanho {string} e adiciono o produto ao carrinho',
  async function (size) {
    await this.productPage.addToCart(size);
    this.cartPage = new CartPage(this.page);
    await this.cartPage.waitUntilVisible();
  },
);

Then('o carrinho exibe {string} pelo preço {string}', async function (name, price) {
  const details = normalize(await this.cartPage.getItemText(name));
  assert.ok(details.includes(normalize(name)), 'Nome do produto não encontrado no carrinho');
  assert.ok(details.includes(normalize(price)), `Preço ${price} não encontrado no carrinho`);
});
