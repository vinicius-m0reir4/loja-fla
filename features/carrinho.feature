# language: pt

Funcionalidade: Conferir produtos da loja oficial no carrinho
  Como torcedor
  Quero confirmar que o produto e o preço não mudam
  Ao adicioná-lo ao carrinho

  Esquema do Cenário: O produto mantém o nome e o preço até o carrinho
    Dado que acesso o produto "<produto>" no endereço "<endereco>"
    Então o nome e o preço "<preco>" são exibidos na página do produto
    Quando seleciono o tamanho "<tamanho>" e adiciono o produto ao carrinho
    Então o carrinho exibe "<produto>" pelo preço "<preco>"

    Exemplos:
      | produto                                | endereco                                      | preco      | tamanho |
      | Manto Flamengo Jogo 1 Adidas 2026      | /loja/manto-flamengo-jogo-1-adidas-2026/p    | R$ 349,99 | P       |
      | Manto Flamengo Jogo 1 Branco Adidas 2026 | /loja/manto-flamengo-branco-adidas-2026/p | R$ 449,99 | P       |
