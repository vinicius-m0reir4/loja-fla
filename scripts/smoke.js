import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const product = {
  name: 'Manto Flamengo Jogo 1 Adidas 2026',
  url: '/loja/manto-flamengo-jogo-1-adidas-2026/p',
  price: 'R$ 349,99',
  size: 'P',
};

const baseUrl = 'https://www.flamengo.com.br';
const browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
const context = await browser.newContext({
  recordVideo: { dir: path.resolve('videos/.raw'), size: { width: 1280, height: 720 } },
});
const page = await context.newPage();

try {
  await page.goto(`${baseUrl}${product.url}`, { waitUntil: 'domcontentloaded' });

  const summary = page.getByRole('complementary', {
    name: `Resumo de compra de ${product.name}`,
  });
  await summary.waitFor({ state: 'visible' });

  const normalize = (text) => text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR');
  const productDetails = normalize(await summary.innerText());
  assert.ok(productDetails.includes(normalize(product.name)), 'Nome do produto não encontrado na página');
  assert.ok(productDetails.includes(normalize(product.price)), 'Preço do produto não encontrado na página');

  const sizeButton = summary.getByRole('button', { name: product.size, exact: true });
  await sizeButton.click();
  await summary
    .getByRole('button', { name: `Adicionar ${product.name} ao carrinho` })
    .click();

  const cart = page.getByRole('dialog', { name: 'CARRINHO' });
  await cart.waitFor({ state: 'visible' });
  const item = cart.locator('article').filter({
    has: page.getByRole('img', { name: product.name, exact: true }),
  });
  const cartDetails = normalize(await item.innerText());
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
