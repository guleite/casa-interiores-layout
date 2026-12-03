# Casa Interiores e Design: proposta de layout do e-commerce

Protótipo navegável da nova loja virtual da Casa Interiores e Design, loja de móveis e decoração em Vicente Pires, Brasília (DF). O layout foi pensado para ser montado no tema **Ipanema da Nuvemshop**.

## Páginas

- `index.html`: página inicial, aberta por um carrossel de banners (lançamento, oferta, coleção, fábrica e serviço de design)
- `categoria.html`: lista de produtos com filtros e busca
- `produto.html`: página de produto, com "Compre junto" (conjunto com 15% de desconto) e avaliações dos clientes
- `ambientes.html`: inspiração por ambiente
- `carrinho.html`: carrinho com cálculo de frete
- `sobre.html`: institucional, loja física, FAQ e contato

## Como ver

Abra `index.html` no navegador. O site é HTML, CSS e JavaScript puros, sem instalação.

O botão **"Ver seções do Ipanema"**, no canto inferior esquerdo, marca cada bloco com o recurso do tema que o monta: nativo, seção do tema ou app.

## Observações

- As fotos são do Unsplash e devem ser trocadas pelas fotos reais da loja.
- Depoimentos, avaliações, CNPJ, horário, endereço e políticas são textos provisórios.
- As avaliações dos produtos são fictícias, geradas a partir de textos de exemplo em `assets/js/avaliacoes.js`. Na loja publicada, elas vêm de um app de avaliações da Nuvemshop, com as avaliações reais dos clientes.
- Os pares do "Compre junto" e o desconto de 15% ficam em `assets/js/data.js` (`compreJunto`). Na loja publicada, o bloco vem de um app de compre junto da Nuvemshop, onde a loja escolhe as peças e o desconto de cada conjunto.
- O checkout é ilustrativo: na loja publicada, o cliente segue para o checkout nativo da Nuvemshop.
- As páginas têm `noindex` para não aparecerem nos buscadores.
