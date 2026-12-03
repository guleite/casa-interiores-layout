/* Casa Interiores e Design — dados do protótipo (produtos, categorias, ambientes).
   Fotos: Unsplash (licença gratuita), via hotlink. Substituir pelas fotos reais na versão final. */
(function () {
  var P = {
    hero1: '1675767528183-628d7e46ae59', // sala, sofá mostarda e luminária
    hero2: '1775029676739-86443af4010d', // sofá claro, almofada oliva
    hero3: '1694721025063-08eff99ba558', // curva em bouclé
    curvoSala: '1605610973140-02080d1905ec',
    cerrado: '1768946131536-39b5f3ec329d', // sofá curvo escuro
    bordoMood: '1745343907783-d978b09ab02e',
    salaNeutra: '1691036561573-4b76998b60de',
    jantar: '1656403002413-2ac6137237d6',
    quarto: '1699942681763-d1da9f692489',
    office: '1772475385529-92037713a057',
    madeira: '1768591189203-8c05a55a36f5',
    boucle: '1643313260651-9c335822ecde',
    linho: '1776278515617-09ab61ec1eb8',
    couro: '1571829604981-ea159f94e5ad',
    fabrica: '1762803841519-25bb12e01579',
    fabrica2: '1762803841292-4bd571730968',
    marcenaria: '1779031242515-205111711b23',
    loja: '1740760540552-11d27a7e8df7',
    tapeteSala: '1778088442792-29c430a4c93f',
    insta: ['1780672823934-1f6b7ebae149', '1677761640321-b80251be00ca', '1753932847231-7949af383b98', '1749476101623-f9e0078029c7', '1689155627959-03a8e553ef33', '1771254077475-175e329486c7']
  };

  function img(id, w, h) {
    return 'https://images.unsplash.com/photo-' + id + '?w=' + w + (h ? '&h=' + h : '') + '&fit=crop&auto=format&q=75';
  }

  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  // espaço inseparável entre "R$" e o valor: o preço nunca quebra em duas linhas
  function money(n) { return brl.format(n).replace(/\s/g, '\u00a0'); }
  function pix(n) { return Math.round(n * 0.95 * 100) / 100; }
  function parcela(n) { return Math.round((n / 10) * 100) / 100; }

  var products = [
    { id: 'sofa-ipe', nome: 'Sofá Ipê curvo', categoria: 'sofas', ambientes: ['sala'], preco: 8990, selo: 'Novo',
      cores: [{ nome: 'Bouclé off-white', hex: '#E9E3D8' }, { nome: 'Bouclé oliva', hex: '#6E7458' }, { nome: 'Linho areia', hex: '#CDBFA9' }],
      tamanhos: ['2,20 m', '2,60 m', '3,00 m'], material: 'Bouclé e madeira maciça', dimensoes: { l: 260, p: 105, a: 78 },
      imgs: ['1637846048269-9c04d7b1ab6a', '1694721025063-08eff99ba558'], ambientadas: ['1605610973140-02080d1905ec', '1775029676739-86443af4010d'],
      descricao: 'Linhas curvas e assento profundo para receber a família inteira. Fabricado na nossa fábrica, com estrutura em eucalipto tratado, espuma D33 e acabamento em bouclé de toque macio.' },
    { id: 'sofa-jatoba', nome: 'Sofá Jatobá capitonê', categoria: 'sofas', ambientes: ['sala'], preco: 7490, precoAntigo: 8290,
      cores: [{ nome: 'Veludo caramelo', hex: '#B07A3C' }, { nome: 'Veludo bordô', hex: '#6B2C2C' }, { nome: 'Veludo oliva', hex: '#5E6448' }],
      tamanhos: ['2,10 m', '2,40 m'], material: 'Veludo e pés em madeira', dimensoes: { l: 240, p: 95, a: 82 },
      imgs: ['1659005766979-45ab682d1d0b', '1675767528183-628d7e46ae59'], ambientadas: ['1675767528183-628d7e46ae59', '1768946131536-39b5f3ec329d'],
      descricao: 'Capitonê discreto no encosto e veludo encorpado. Um sofá com presença, que aquece a sala sem pesar.' },
    { id: 'sofa-paranoa', nome: 'Sofá Paranoá', categoria: 'sofas', ambientes: ['sala'], preco: 6290,
      cores: [{ nome: 'Linho oliva', hex: '#5F6B4E' }, { nome: 'Linho cru', hex: '#D8CDB9' }],
      tamanhos: ['2,00 m', '2,30 m'], material: 'Linho e base em madeira', dimensoes: { l: 230, p: 92, a: 80 },
      imgs: ['1555041469-a586c61ea9bc', '1604061986761-d9d0cc41b0d1'], ambientadas: ['1604061986761-d9d0cc41b0d1'],
      descricao: 'Desenho reto, braços finos e almofadas soltas. Funciona bem em salas compactas de apartamento.' },
    { id: 'poltrona-nuvem', nome: 'Poltrona Nuvem', categoria: 'poltronas', ambientes: ['sala', 'quarto'], preco: 3290, selo: 'Novo',
      cores: [{ nome: 'Bouclé off-white', hex: '#E9E3D8' }, { nome: 'Bouclé areia', hex: '#CDBFA9' }],
      material: 'Bouclé', dimensoes: { l: 88, p: 82, a: 70 },
      imgs: ['1684165610413-2401399e0e59', '1768946131690-247c5319f0d8'], ambientadas: ['1739980153522-23e9fbca080b'],
      descricao: 'Formas arredondadas, giratória e envolvente. Fica linda sozinha num canto de leitura.' },
    { id: 'poltrona-buriti', nome: 'Poltrona Buriti', categoria: 'poltronas', ambientes: ['sala', 'quarto'], preco: 2190,
      cores: [{ nome: 'Linho cru', hex: '#D8CDB9' }, { nome: 'Linho oliva', hex: '#5F6B4E' }],
      material: 'Madeira maciça e linho', dimensoes: { l: 70, p: 78, a: 86 },
      imgs: ['1634148737510-727f137375e0', '1634148739177-775032f3feb1'], ambientadas: ['1634148739177-775032f3feb1'],
      descricao: 'Braços em madeira maciça torneada e assento em linho. Leve no visual, firme no uso.' },
    { id: 'poltrona-pequi', nome: 'Poltrona Pequi', categoria: 'poltronas', ambientes: ['sala', 'office'], preco: 3890,
      cores: [{ nome: 'Couro caramelo', hex: '#A5683F' }, { nome: 'Couro café', hex: '#4E3426' }],
      material: 'Couro natural', dimensoes: { l: 74, p: 72, a: 80 },
      imgs: ['1612372606404-0ab33e7187ee', '1571829604981-ea159f94e5ad'], ambientadas: ['1612372606404-0ab33e7187ee'],
      descricao: 'Couro natural com costura aparente. Ganha tons mais profundos com o tempo de uso.' },
    { id: 'cadeira-sucupira', nome: 'Cadeira Sucupira', categoria: 'poltronas', ambientes: ['jantar'], preco: 890,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Nogueira', hex: '#6A4A32' }],
      material: 'Madeira maciça', dimensoes: { l: 46, p: 52, a: 82 },
      imgs: ['1699588772787-1eed3b726e0a', '1774294067819-91abcd349372'], ambientadas: ['1771254077475-175e329486c7'],
      descricao: 'Encosto anatômico em madeira maciça. Combina com a Mesa Alvorada.' },
    { id: 'mesa-alvorada', nome: 'Mesa de jantar Alvorada', categoria: 'mesas', ambientes: ['jantar'], preco: 5490,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Nogueira', hex: '#6A4A32' }],
      tamanhos: ['6 lugares', '8 lugares'], material: 'Madeira maciça', dimensoes: { l: 200, p: 95, a: 76, tam: '6 lugares' },
      imgs: ['1758977404038-8aa1845d6635', '1643036078703-61c3a61fecb5'], ambientadas: ['1656403002413-2ac6137237d6'],
      descricao: 'Tampo em freijó maciço com veios aparentes e pés levemente inclinados. Feita para receber.' },
    { id: 'aparador-noroeste', nome: 'Aparador Noroeste ripado', categoria: 'mesas', ambientes: ['sala', 'jantar', 'office'], preco: 3990,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Carvalho claro', hex: '#D2B48C' }],
      material: 'MDF com lâmina natural', dimensoes: { l: 180, p: 45, a: 75 },
      imgs: ['1767963758785-b9def36c13e3', '1713810958247-01dbd76b4a61'], ambientadas: ['1767963758785-b9def36c13e3'],
      descricao: 'Portas ripadas que escondem a bagunça e deixam o ambiente em ordem.' },
    { id: 'mesa-centro-lago', nome: 'Mesa de centro Lago', categoria: 'mesas', ambientes: ['sala'], preco: 1790,
      cores: [{ nome: 'Madeira de demolição', hex: '#8A6446' }],
      material: 'Madeira maciça', dimensoes: { l: 120, p: 60, a: 38 },
      imgs: ['1777513538143-8525eb3943f6', '1581428982868-e410dd047a90'], ambientadas: ['1581428982868-e410dd047a90'],
      descricao: 'Baixa e robusta, com prateleira inferior para livros e cestos.' },
    { id: 'mesa-lateral-baru', nome: 'Mesa lateral Baru', categoria: 'mesas', ambientes: ['sala', 'quarto'], preco: 990, precoAntigo: 1190,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }],
      material: 'Madeira curvada', dimensoes: { l: 45, p: 45, a: 55 },
      imgs: ['1772442364436-6ee6e42302a2', '1749476101623-f9e0078029c7'], ambientadas: ['1749476101623-f9e0078029c7'],
      descricao: 'Lâmina de madeira curvada em peça única. Serve de apoio ao lado do sofá ou da cama.' },
    { id: 'luminaria-cupula', nome: 'Luminária de piso Cúpula', categoria: 'iluminacao', ambientes: ['sala', 'quarto'], preco: 1190,
      cores: [{ nome: 'Cúpula linho', hex: '#E6DCC8' }],
      material: 'Linho e madeira', dimensoes: { l: 40, p: 40, a: 160 },
      imgs: ['1673939859210-23d8444237ff', '1759647020559-2f91a4290ae4'], ambientadas: ['1759647020559-2f91a4290ae4'],
      descricao: 'Cúpula em linho que espalha uma luz quente e difusa. Ideal ao lado da poltrona de leitura.' },
    { id: 'abajur-barro', nome: 'Abajur Barro', categoria: 'iluminacao', ambientes: ['quarto', 'office'], preco: 590, selo: 'Novo',
      cores: [{ nome: 'Cerâmica crua', hex: '#E8E1D6' }, { nome: 'Cerâmica terra', hex: '#9C6B4E' }],
      material: 'Cerâmica artesanal', dimensoes: { l: 30, p: 30, a: 48 },
      imgs: ['1667312939978-64cf31718a6e', '1580130281320-0ef0754f2bf7'], ambientadas: ['1753932847231-7949af383b98'],
      descricao: 'Base em cerâmica modelada à mão. Cada peça sai com pequenas diferenças.' },
    { id: 'tapete-juta', nome: 'Tapete Juta redondo', categoria: 'tapetes', sub: 'tapetes', ambientes: ['sala', 'quarto'], preco: 1390,
      cores: [{ nome: 'Juta natural', hex: '#C7A979' }],
      tamanhos: ['1,50 m', '2,00 m'], material: 'Juta e algodão', dimensoes: { l: 200, p: 200, a: 1 },
      imgs: ['1762758889413-64d717f81b0d', '1759722666813-5b972f5c4625'], ambientadas: ['1778088442792-29c430a4c93f'],
      descricao: 'Trama manual em juta com borda em algodão. Textura natural que aquece o piso.' },
    { id: 'cortina-linho', nome: 'Cortina Linho natural', categoria: 'tapetes', sub: 'cortinas', ambientes: ['quarto', 'sala'], preco: 990,
      cores: [{ nome: 'Linho cru', hex: '#E3D9C6' }, { nome: 'Linho areia', hex: '#CDBFA9' }],
      tamanhos: ['2,80 × 2,50 m', '3,00 × 2,80 m'], material: 'Linho', dimensoes: { l: 300, p: 1, a: 280 },
      imgs: ['1578500467296-441a11d5d55a', '1682421938316-4b186e25174c'], ambientadas: ['1689155627959-03a8e553ef33'],
      descricao: 'Caimento leve, filtra a luz sem escurecer o ambiente. Sob medida sob consulta.' },
    { id: 'almofadas-terra', nome: 'Kit almofadas Terra', categoria: 'decoracao', sub: 'almofadas', ambientes: ['sala', 'quarto'], preco: 289,
      cores: [{ nome: 'Areia e ferrugem', hex: '#B5653A' }],
      material: 'Linho e algodão', dimensoes: { l: 50, p: 15, a: 50 },
      imgs: ['1611490135455-3a02bb9eb653', '1780672823995-72e9a5416f12'], ambientadas: ['1780672823934-1f6b7ebae149'],
      descricao: 'Duas almofadas 50 × 50 cm com capas removíveis e enchimento de fibra.' },
    { id: 'vasos-ceramica', nome: 'Trio de vasos Cerâmica crua', categoria: 'decoracao', sub: 'vasos', ambientes: ['sala', 'jantar'], preco: 349,
      cores: [{ nome: 'Cerâmica crua', hex: '#E8E1D6' }],
      material: 'Cerâmica', dimensoes: { l: 18, p: 18, a: 32 },
      imgs: ['1631125915902-d8abe9225ff2', '1631125915973-e0d155a14e4e'], ambientadas: ['1677761640321-b80251be00ca'],
      descricao: 'Três alturas, mesmo acabamento fosco. Lindos com galhos secos ou sozinhos.' },
    { id: 'quadro-arcos', nome: 'Quadro Arcos', categoria: 'decoracao', sub: 'quadros', ambientes: ['sala', 'office'], preco: 790, selo: 'Novo',
      cores: [{ nome: 'Moldura freijó', hex: '#B98B5E' }, { nome: 'Moldura preta', hex: '#22201E' }],
      tamanhos: ['60 × 80 cm', '80 × 110 cm'], material: 'Impressão fine art e moldura em madeira', dimensoes: { l: 60, p: 3, a: 80 },
      imgs: ['1761156254622-7b66649b1f69', '1767614373251-94259ec635f3'], ambientadas: ['1796152511405-75f2c08c72ec'],
      descricao: 'Composição de arcos em tons de terra, do mesmo desenho que inspira a nossa marca.' }
  ];

  var categories = [
    { slug: 'sofas', nome: 'Sofás', img: '1659005766979-45ab682d1d0b' },
    { slug: 'poltronas', nome: 'Poltronas e cadeiras', img: '1684165610413-2401399e0e59' },
    { slug: 'mesas', nome: 'Mesas e aparadores', img: '1758977404038-8aa1845d6635' },
    { slug: 'iluminacao', nome: 'Iluminação', img: '1759647020559-2f91a4290ae4' },
    { slug: 'tapetes', nome: 'Tapetes e cortinas', img: '1759722666813-5b972f5c4625' },
    { slug: 'decoracao', nome: 'Decoração', img: '1631125915902-d8abe9225ff2' }
  ];

  var ambientes = [
    { slug: 'sala', nome: 'Sala de estar', img: P.salaNeutra, texto: 'Sofás que reúnem, poltronas para ler e luz para as noites longas.' },
    { slug: 'jantar', nome: 'Sala de jantar', img: P.jantar, texto: 'Mesa grande, cadeiras confortáveis e uma conversa que não acaba.' },
    { slug: 'quarto', nome: 'Quarto', img: P.quarto, texto: 'Tecidos naturais, luz baixa e poucos objetos bem escolhidos.' },
    { slug: 'office', nome: 'Home office', img: P.office, texto: 'Madeira, ordem e uma poltrona boa para pensar.' }
  ];

  function byId(id) { for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i]; return undefined; }
  function catName(slug) { for (var i = 0; i < categories.length; i++) if (categories[i].slug === slug) return categories[i].nome; return slug; }
  function ambName(slug) { for (var i = 0; i < ambientes.length; i++) if (ambientes[i].slug === slug) return ambientes[i].nome; return slug; }

  /* Frete simulado. Retorna {erro} ou {opcoes:[{nome, prazo, valor}]} (valor 0 = grátis). */
  function frete(cep, subtotal) {
    var d = String(cep || '').replace(/\D/g, '');
    if (d.length !== 8 || /[a-z]/i.test(String(cep))) return { erro: 'CEP inválido. Digite os 8 números, por exemplo 72000-000.' };
    var pre = parseInt(d.slice(0, 2), 10);
    var df = pre >= 70 && pre <= 73;
    var opcoes = df
      ? [{ nome: 'Entrega expressa', prazo: '2 dias úteis', valor: 89.9 },
         { nome: 'Entrega padrão', prazo: '4 dias úteis', valor: subtotal >= 1500 ? 0 : 49.9 }]
      : [{ nome: 'Transportadora', prazo: '10 dias úteis', valor: 99.9 },
         { nome: 'Entrega padrão', prazo: '7 dias úteis', valor: 149.9 }];
    opcoes.push({ nome: 'Retirar na loja em Vicente Pires', prazo: 'pronto em 1 dia útil', valor: 0 });
    return { opcoes: opcoes, df: df };
  }

  var colecoes = {
    cerrado: { nome: 'Coleção Cerrado', ids: ['sofa-jatoba', 'poltrona-pequi', 'mesa-centro-lago', 'tapete-juta', 'almofadas-terra', 'abajur-barro'] }
  };
  var subs = { almofadas: 'Almofadas', quadros: 'Quadros', vasos: 'Vasos e objetos', tapetes: 'Tapetes', cortinas: 'Cortinas' };

  /* Compre junto: as duas peças que completam cada produto (na loja real, montadas no app de compre junto)
     e o desconto que elas ganham quando vão junto com o produto principal. */
  var compreJunto = {
    desconto: 15,
    pares: {
      'sofa-ipe': ['almofadas-terra', 'tapete-juta'],
      'sofa-jatoba': ['almofadas-terra', 'mesa-lateral-baru'],
      'sofa-paranoa': ['mesa-centro-lago', 'almofadas-terra'],
      'poltrona-nuvem': ['mesa-lateral-baru', 'luminaria-cupula'],
      'poltrona-buriti': ['mesa-lateral-baru', 'abajur-barro'],
      'poltrona-pequi': ['luminaria-cupula', 'almofadas-terra'],
      'cadeira-sucupira': ['mesa-alvorada', 'vasos-ceramica'],
      'mesa-alvorada': ['cadeira-sucupira', 'vasos-ceramica'],
      'aparador-noroeste': ['vasos-ceramica', 'quadro-arcos'],
      'mesa-centro-lago': ['vasos-ceramica', 'tapete-juta'],
      'mesa-lateral-baru': ['abajur-barro', 'vasos-ceramica'],
      'luminaria-cupula': ['poltrona-buriti', 'mesa-lateral-baru'],
      'abajur-barro': ['mesa-lateral-baru', 'vasos-ceramica'],
      'tapete-juta': ['mesa-centro-lago', 'almofadas-terra'],
      'cortina-linho': ['almofadas-terra', 'tapete-juta'],
      'almofadas-terra': ['vasos-ceramica', 'quadro-arcos'],
      'vasos-ceramica': ['quadro-arcos', 'almofadas-terra'],
      'quadro-arcos': ['vasos-ceramica', 'aparador-noroeste']
    }
  };

  window.CI = {
    P: P, img: img, money: money, pix: pix, parcela: parcela,
    products: products, categories: categories, ambientes: ambientes, colecoes: colecoes, subs: subs, compreJunto: compreJunto,
    byId: byId, catName: catName, ambName: ambName, frete: frete,
    whatsapp: 'https://wa.me/5561981957946',
    freteGratis: 1500
  };
})();
