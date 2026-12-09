# loja-fla

## Testes web da loja oficial do Flamengo

Testes automatizados da loja em `https://www.flamengo.com.br/loja`, usando Playwright, Cucumber e Page Objects.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
npx playwright install chromium
```

## Execução

```bash
# Fluxo simples: um produto
npm run test:smoke

# Cenários BDD: dois produtos definidos em features/carrinho.feature
npm run test:bdd
```

Os testes conferem o nome e o preço na página do produto e novamente no carrinho. Avisos de privacidade e pop-ups patrocinados que possam bloquear a navegação são tratados automaticamente; quando o aviso de cookies aparece, o teste rejeita os cookies opcionais. Cada execução gera vídeos WebM em `videos/`; o BDD grava um vídeo por cenário. Os produtos, tamanhos e valores ficam definidos na feature e podem mudar conforme a loja atualiza o catálogo.

Os testes apenas adicionam produtos ao carrinho e não finalizam a compra. Como o site é externo, disponibilidade e preços podem mudar.
