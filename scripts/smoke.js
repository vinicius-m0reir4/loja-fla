import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { CartPage } from '../src/pages/cart-page.js';
import { ProductPage } from '../src/pages/product-page.js';

const product = {
  name: 'Manto Flamengo Jogo 1 Adidas 2026',
  url: '/loja/manto-flamengo-jogo-1-adidas-2026/p',
  price: 'R$ 349,99',
  size: 'P',
};

const baseUrl = 'https://www.flamengo.com.br';
const browser = await chromium.launch({ headless: false });
const context = await browser.newContext({
  recordVideo: { dir: path.resolve('videos/.raw'), size: { width: 1280, height: 720 } },
});
const page = await context.newPage();

try {
  const productPage = new ProductPage(page, product.name);
  await productPage.open(`${baseUrl}${product.url}`);

  const normalize = (text) => text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR');
  const productDetails = normalize(await productPage.getSummaryText());
  assert.ok(productDetails.includes(normalize(product.name)), 'Nome do produto não encontrado na página');
  assert.ok(productDetails.includes(normalize(product.price)), 'Preço do produto não encontrado na página');

  await productPage.addToCart(product.size);

  const cartPage = new CartPage(page);
  await cartPage.waitUntilVisible();
  const cartDetails = normalize(await cartPage.getItemText(product.name));
  assert.ok(cartDetails.includes(normalize(product.name)), 'Nome do produto não encontrado no carrinho');
  assert.ok(cartDetails.includes(normalize(product.price)), 'Preço do produto não encontrado no carrinho');

  console.log(`OK: ${product.name} — ${product.price} na página e no carrinho.`);
} finally {
  const video = page.video();
  await context.close();
  if (video) {
    await mkdir(path.resolve('videos'), { recursive: true });
    await video.saveAs(path.resolve('videos/smoke-test.webm'));
  }
  await browser.close();
}
