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

Para ver o navegador na tela pelo PowerShell do Windows:

```powershell
$env:HEADLESS = "false"
npm run test:bdd
```

Use `npm run test:smoke` na segunda linha para visualizar o fluxo simples. Feche e abra um novo terminal para limpar a variável `HEADLESS`.

Os testes conferem o nome e o preço na página do produto e novamente no carrinho. Cada execução gera vídeos WebM em `videos/`; o BDD grava um vídeo por cenário. Os produtos, tamanhos e valores ficam definidos na feature e podem mudar conforme a loja atualiza o catálogo.

Os testes apenas adicionam produtos ao carrinho e não finalizam a compra. Como o site é externo, disponibilidade e preços podem mudar.
