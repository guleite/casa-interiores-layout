/* Casa Interiores e Design — layout compartilhado, carrinho e componentes.
   Sem módulos ES (funciona com duplo clique / file://). */
(function () {
  var CI = window.CI;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- ícones (traço 1.5) ---------- */
  var I = {
    busca: '<svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    conta: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.6 4.2-5.3 7.5-5.3s6.2 1.7 7.5 5.3"/></svg>',
    sacola: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 8h14l-1.1 12H6.1z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    fechar: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    seta: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    setaEsq: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    baixo: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    mais: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    menos: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    lixo: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
    caminhao: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    cartao: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    martelo: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 20 13 11M14.5 4.5l5 5-3 3-5-5z"/><path d="m12 6 2-2"/></svg>',
    loja: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 20V10M20 20V10M3 10h18l-2-5H5zM9 20v-5h6v5"/></svg>',
    estrela: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    whats: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.1z"/></svg>',
    insta: '<svg class="icon" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    camadas: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="m12 4 8 4-8 4-8-4z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/></svg>'
  };

  /* ---------- carrinho ---------- */
  var KEY = 'ci-cart';
  var listeners = [];
  // lê e saneia: descarta itens de produtos que não existem mais e quantidades inválidas,
  // para que os índices usados por +/− e Remover sejam os mesmos da lista mostrada
  function read() {
    var raw = null, v;
    try { raw = localStorage.getItem(KEY); v = JSON.parse(raw); } catch (e) { v = null; }
    if (!Array.isArray(v)) return [];
    var limpo = v.filter(function (it) { return it && typeof it === 'object' && CI.byId(it.id); })
      .map(function (it) {
        var o = { id: it.id, cor: it.cor == null ? null : String(it.cor), tamanho: it.tamanho == null ? null : String(it.tamanho), qtd: Math.max(1, parseInt(it.qtd, 10) || 1) };
        // item do "compre junto": guarda com qual produto foi comprado e o desconto do conjunto
        var pct = parseInt(it.kitPct, 10);
        if (it.kitDe && CI.byId(it.kitDe) && pct > 0 && pct <= 50) { o.kitDe = String(it.kitDe); o.kitPct = pct; }
        return o;
      });
    var json = JSON.stringify(limpo);
    if (json !== raw) { try { localStorage.setItem(KEY, json); } catch (e) {} }
    return limpo;
  }
  function write(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} listeners.forEach(function (f) { f(); }); }
  var Cart = {
    items: function () { return read(); },
    add: function (id, o) {
      o = o || {};
      if (!CI.byId(id)) return;
      var p = CI.byId(id);
      var cor = o.cor || (p.cores && p.cores[0] ? p.cores[0].nome : null);
      var tam = o.tamanho || (p.tamanhos ? p.tamanhos[0] : null);
      var qtd = Math.max(1, parseInt(o.qtd, 10) || 1);
      var kitDe = o.kitDe && CI.byId(o.kitDe) && o.kitPct > 0 ? o.kitDe : null;
      var a = read();
      for (var i = 0; i < a.length; i++) {
        if (a[i].id === id && a[i].cor === cor && a[i].tamanho === tam && (a[i].kitDe || null) === kitDe) { a[i].qtd += qtd; write(a); return; }
      }
      var novo = { id: id, cor: cor, tamanho: tam, qtd: qtd };
      if (kitDe) { novo.kitDe = kitDe; novo.kitPct = o.kitPct; }
      a.push(novo);
      write(a);
    },
    // o desconto do "compre junto" só vale enquanto o produto principal estiver no carrinho
    kitAtivo: function (it, lista) {
      return !!it.kitDe && (lista || read()).some(function (x) { return x.id === it.kitDe && !x.kitDe; });
    },
    precoUnit: function (it, lista) {
      var p = CI.byId(it.id);
      return Cart.kitAtivo(it, lista) ? Math.round(p.preco * (100 - it.kitPct)) / 100 : p.preco;
    },
    setQty: function (i, q) { var a = read(); if (!a[i]) return; a[i].qtd = Math.max(1, parseInt(q, 10) || 1); write(a); },
    remove: function (i) { var a = read(); a.splice(i, 1); write(a); },
    clear: function () { write([]); },
    count: function () { return Cart.items().reduce(function (s, it) { return s + it.qtd; }, 0); },
    subtotal: function () { var a = read(); return Math.round(a.reduce(function (s, it) { return s + Cart.precoUnit(it, a) * it.qtd; }, 0) * 100) / 100; },
    onChange: function (fn) { listeners.push(fn); }
  };
  window.addEventListener('storage', function (e) { if (e.key === KEY) listeners.forEach(function (f) { f(); }); });

  /* ---------- card de produto ---------- */
  function productCard(p, opts) {
    opts = opts || {};
    var off = p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
    var selo = off ? '<span class="selo selo-oferta">−' + off + '%</span>' : (p.selo ? '<span class="selo">' + esc(p.selo) + '</span>' : '');
    var url = 'produto.html?id=' + encodeURIComponent(p.id);
    return '<article class="card">' +
      '<div class="card-top"><a class="card-media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
        '<img class="card-img" src="' + CI.img(p.imgs[0], 640, 800) + '" alt="' + esc(p.nome) + '" loading="lazy" width="640" height="800">' +
        (p.imgs[1] ? '<img class="card-img card-img-2" src="' + CI.img(p.imgs[1], 640, 800) + '" alt="" loading="lazy" width="640" height="800">' : '') +
        selo +
      '</a>' +
      '<button class="card-add" type="button" data-add="' + esc(p.id) + '" aria-label="Adicionar ' + esc(p.nome) + ' ao carrinho">' + I.mais + '<span>Adicionar</span></button></div>' +
      '<div class="card-info">' +
        '<h3 class="card-nome"><a href="' + url + '">' + esc(p.nome) + '</a></h3>' +
        '<p class="card-mat">' + esc(p.material) + '</p>' +
        '<p class="card-preco">' + (p.precoAntigo ? '<s>' + CI.money(p.precoAntigo) + '</s> ' : '') + '<strong>' + CI.money(p.preco) + '</strong></p>' +
        '<p class="card-cond">' + CI.money(CI.pix(p.preco)) + ' no Pix · ou 10x de ' + CI.money(CI.parcela(p.preco)) + '</p>' +
      '</div>' +
    '</article>';
  }

  /* ---------- estrutura comum ---------- */
  /* Menu principal. No desktop cada item abre um megamenu:
     links (submenu nativo) · fotos (app ou código do tema) · banner em destaque (nativo do Ipanema). */
  var conta = function (f) { return CI.products.filter(f).length; };
  var nProd = function (n) { return n + (n === 1 ? ' produto' : ' produtos'); };
  var foto = function (nome, href, img, info) { return { nome: nome, href: href, img: img, info: info }; };
  var fotoCat = function (slug) {
    var c = CI.categories.filter(function (x) { return x.slug === slug; })[0];
    return foto(c.nome, 'categoria.html?cat=' + slug, c.img, nProd(conta(function (p) { return p.categoria === slug; })));
  };
  var fotoSub = function (sub, cat, prod) {
    return foto(CI.subs[sub], 'categoria.html?cat=' + cat + '&sub=' + sub, CI.byId(prod).imgs[0], nProd(conta(function (p) { return p.sub === sub; })));
  };
  var novos = CI.products.filter(function (p) { return p.selo === 'Novo'; });
  var desconto = function (p) { return p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0; };
  var ofertas = CI.products.filter(function (p) { return p.precoAntigo; }).sort(function (a, b) { return desconto(b) - desconto(a); });
  var MENU = [
    { nome: 'Móveis', href: 'categoria.html?cat=sofas',
      itens: [['Sofás', 'categoria.html?cat=sofas'], ['Poltronas e cadeiras', 'categoria.html?cat=poltronas'], ['Mesas e aparadores', 'categoria.html?cat=mesas']],
      todos: ['Ver todos os móveis', 'categoria.html'],
      fotos: [fotoCat('sofas'), fotoCat('poltronas'), fotoCat('mesas')],
      banner: { img: CI.P.fabrica, tit: 'Sofá sob medida, feito na nossa fábrica', txt: 'Você escolhe o modelo, a medida e o tecido. Fica pronto em cerca de 30 dias.', cta: 'Pedir orçamento', href: 'index.html#fabrica' } },
    { nome: 'Decoração', href: 'categoria.html?cat=decoracao',
      itens: [['Almofadas', 'categoria.html?cat=decoracao&sub=almofadas'], ['Quadros', 'categoria.html?cat=decoracao&sub=quadros'], ['Vasos e objetos', 'categoria.html?cat=decoracao&sub=vasos'], ['Iluminação', 'categoria.html?cat=iluminacao']],
      todos: ['Ver toda a decoração', 'categoria.html?cat=decoracao'],
      fotos: [fotoSub('almofadas', 'decoracao', 'almofadas-terra'), fotoSub('vasos', 'decoracao', 'vasos-ceramica'), fotoCat('iluminacao')],
      banner: { img: CI.byId('quadro-arcos').imgs[0], tit: 'Chegaram agora', txt: novos.length + ' peças novas entre móveis, luz e objetos.', cta: 'Ver lançamentos', href: 'categoria.html?selo=Novo' } },
    { nome: 'Tapetes e cortinas', href: 'categoria.html?cat=tapetes',
      itens: [['Tapetes', 'categoria.html?cat=tapetes&sub=tapetes'], ['Cortinas', 'categoria.html?cat=tapetes&sub=cortinas']],
      todos: ['Ver tapetes e cortinas', 'categoria.html?cat=tapetes'],
      fotos: [fotoSub('tapetes', 'tapetes', 'tapete-juta'), fotoSub('cortinas', 'tapetes', 'cortina-linho')],
      banner: { img: CI.P.tapeteSala, tit: 'Frete grátis no DF', txt: 'Em compras acima de ' + CI.money(CI.freteGratis).replace(',00', '') + '. Tapete, cortina e sofá entram na mesma conta.', cta: 'Ver como funciona a entrega', href: 'sobre.html#faq' } },
    { nome: 'Ambientes', href: 'ambientes.html',
      itens: CI.ambientes.map(function (a) { return [a.nome, 'ambientes.html#' + a.slug]; }),
      todos: ['Ver todos os ambientes', 'ambientes.html'],
      fotos: CI.ambientes.map(function (a) { return foto(a.nome, 'ambientes.html#' + a.slug, a.img, conta(function (p) { return p.ambientes.indexOf(a.slug) > -1; }) + ' peças'); }),
      banner: { img: CI.P.loja, tit: 'Ajuda para montar o ambiente', txt: 'Nossa equipe de design sugere peças, cores e medidas para a sua casa.', cta: 'Conhecer o serviço', href: 'sobre.html#design' } },
    { nome: 'Coleções', href: 'categoria.html?colecao=cerrado',
      itens: [['Coleção Cerrado', 'categoria.html?colecao=cerrado'], ['Lançamentos', 'categoria.html?selo=Novo'], ['Ofertas', 'categoria.html?oferta=1']],
      fotos: [foto('Lançamentos', 'categoria.html?selo=Novo', CI.byId('sofa-ipe').imgs[0], novos.length + ' peças novas'),
        foto('Ofertas', 'categoria.html?oferta=1', ofertas[0].imgs[0], 'Até ' + desconto(ofertas[0]) + '% de desconto')],
      banner: { img: CI.P.cerrado, tit: 'Coleção Cerrado', txt: 'Tons de terra, couro natural e madeira escura, inspirados na paisagem de Brasília.', cta: 'Ver a coleção', href: 'categoria.html?colecao=cerrado' } },
    { nome: 'Sobre', href: 'sobre.html' }
  ];

  function fotoHTML(f) {
    return '<a class="mf" href="' + f.href + '"><span class="mf-img"><img src="' + CI.img(f.img, 400, 500) + '" alt="" loading="lazy" width="400" height="500"></span>' +
      '<span class="mf-nome">' + esc(f.nome) + '</span><small>' + esc(f.info) + '</small></a>';
  }
  function bannerHTML(b, extra) {
    return '<a class="mega-banner' + (extra || '') + '" href="' + b.href + '" data-ipanema="Banner em destaque do menu" data-tipo="nativo">' +
      '<span class="mb-img"><img src="' + CI.img(b.img, 640, 420) + '" alt="" loading="lazy" width="640" height="420"></span>' +
      '<span class="mb-txt"><b>' + esc(b.tit) + '</b><span>' + esc(b.txt) + '</span><span class="mb-cta">' + esc(b.cta) + I.seta + '</span></span></a>';
  }
  function linksHTML(m) {
    return '<ul class="mega-links">' + m.itens.map(function (it) { return '<li><a href="' + it[1] + '">' + it[0] + '</a></li>'; }).join('') + '</ul>' +
      (m.todos ? '<a class="link mega-todos" href="' + m.todos[1] + '">' + m.todos[0] + '</a>' : '');
  }
  function megaHTML(m, i) {
    return '<div class="mega" id="mega-' + i + '"><div class="wrap mega-in">' +
      '<div class="mega-col" data-ipanema="Submenu" data-tipo="nativo">' + linksHTML(m) + '</div>' +
      '<div class="mega-fotos" data-n="' + m.fotos.length + '" data-ipanema="Fotos no menu (app ou código do tema)" data-tipo="app">' + m.fotos.map(fotoHTML).join('') + '</div>' +
      (m.banner ? bannerHTML(m.banner) : '') +
    '</div></div>';
  }

  function headerHTML() {
    var nav = MENU.map(function (m, i) {
      if (!m.itens) return '<li><a class="nav-link" href="' + m.href + '">' + m.nome + '</a></li>';
      return '<li class="has-sub"><a class="nav-link" href="' + m.href + '">' + m.nome + '</a>' + megaHTML(m, i) + '</li>';
    }).join('');
    // no celular: cada item abre com fotos roláveis + links; o banner em destaque fica no pé da gaveta
    var drawer = MENU.map(function (m, i) {
      if (!m.itens) return '<li><a class="dr-link" href="' + m.href + '">' + m.nome + '</a></li>';
      return '<li><details><summary class="dr-link">' + m.nome + I.baixo + '</summary>' +
        '<div class="dr-fotos" data-ipanema="Fotos no menu (app ou código do tema)" data-tipo="app">' + m.fotos.map(fotoHTML).join('') + '</div>' +
        '<div class="dr-sub">' + linksHTML(m) + '</div></details></li>';
    }).join('');
    return '' +
      '<div class="anuncio" data-ipanema="Mensagem no cabeçalho" data-tipo="app"><div class="wrap anuncio-in">' +
        '<span>Frete grátis no DF em compras acima de ' + CI.money(CI.freteGratis).replace(',00', '') + '</span>' +
        '<span class="anuncio-2">Até 10x sem juros no cartão</span>' +
        '<a href="sobre.html#loja" class="anuncio-3">Loja em Vicente Pires, aberta de segunda a sábado</a>' +
      '</div></div>' +
      '<header class="topo" data-ipanema="Cabeçalho" data-tipo="nativo"><div class="wrap topo-in">' +
        '<button class="ic-btn so-mobile" type="button" data-open="drawer" aria-label="Abrir menu">' + I.menu + '</button>' +
        '<a class="marca" href="index.html" aria-label="Casa Interiores e Design — página inicial"><img src="assets/img/logo-escuro.png" alt="Casa Interiores — Móveis &amp; Decoração" width="592" height="184"></a>' +
        '<nav class="nav" aria-label="Principal"><ul>' + nav + '</ul></nav>' +
        '<div class="acoes">' +
          '<button class="ic-btn" type="button" data-open="busca" aria-label="Buscar">' + I.busca + '</button>' +
          '<a class="ic-btn so-desk" href="#" aria-label="Minha conta" onclick="return false">' + I.conta + '</a>' +
          '<button class="ic-btn sacola" type="button" data-open="carrinho" aria-label="Abrir carrinho">' + I.sacola + '<span class="badge" data-cart-count>0</span></button>' +
        '</div>' +
      '</div></header>' +
      '<div class="veu" data-veu></div>' +
      '<aside class="gaveta gaveta-esq" id="drawer" aria-label="Menu" aria-hidden="true">' +
        '<div class="gaveta-top"><img src="assets/img/logo-escuro.png" alt="Casa Interiores" class="gaveta-logo"><button class="ic-btn" data-close aria-label="Fechar menu">' + I.fechar + '</button></div>' +
        '<ul class="dr-menu">' + drawer + '</ul>' +
        bannerHTML(MENU[0].banner, ' dr-banner') +
        '<a class="btn btn-salvia btn-bloco" href="' + CI.whatsapp + '" target="_blank" rel="noopener">' + I.whats.replace('width="26" height="26"', 'width="20" height="20"') + 'Falar no WhatsApp</a>' +
      '</aside>' +
      '<div class="busca" id="busca" role="dialog" aria-modal="true" aria-label="Buscar produtos" aria-hidden="true" data-ipanema="Busca com sugestões" data-tipo="app">' +
        '<div class="wrap">' +
          '<div class="busca-top"><label class="sr-only" for="q">Buscar</label>' + I.busca +
          '<input id="q" class="busca-campo" type="search" placeholder="O que você procura? Sofá, tapete, luminária…" autocomplete="off">' +
          '<button class="ic-btn" data-close aria-label="Fechar busca">' + I.fechar + '</button></div>' +
          '<div class="busca-sug"><p class="muted small">Categorias</p><div class="chips">' +
            CI.categories.map(function (c) { return '<a class="chip" href="categoria.html?cat=' + c.slug + '">' + c.nome + '</a>'; }).join('') +
          '</div></div>' +
          '<div class="busca-res" data-busca-res></div>' +
        '</div>' +
      '</div>' +
      '<aside class="gaveta gaveta-dir" id="carrinho" aria-label="Carrinho" aria-hidden="true" data-ipanema="Carrinho lateral" data-tipo="nativo">' +
        '<div class="gaveta-top"><h2 class="gaveta-tit">Seu carrinho <span class="muted" data-cart-count-txt></span></h2><button class="ic-btn" data-close aria-label="Fechar carrinho">' + I.fechar + '</button></div>' +
        '<div class="mini" data-mini></div>' +
      '</aside>' +
      '<div class="modal" id="checkout" role="dialog" aria-modal="true" aria-labelledby="ck-tit" aria-hidden="true"><div class="modal-box">' +
        '<button class="ic-btn modal-x" data-close aria-label="Fechar">' + I.fechar + '</button>' +
        '<p class="tag-nativo">Checkout nativo Nuvemshop</p>' +
        '<h2 id="ck-tit" class="modal-tit">Aqui o cliente segue para o pagamento seguro</h2>' +
        '<p class="muted">Na loja publicada, este botão leva ao checkout da Nuvemshop, com identificação, entrega e pagamento por Pix, cartão em até 10x ou boleto. O checkout mantém o logo e as cores da marca.</p>' +
        '<button class="btn btn-escuro" data-close>Voltar à loja</button>' +
      '</div></div>';
  }

  function footerHTML() {
    var col = function (t, links) { return '<div class="rod-col"><h3>' + t + '</h3><ul>' + links.map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('') + '</ul></div>'; };
    return '<footer class="rodape on-dark" data-ipanema="Rodapé" data-tipo="nativo"><div class="wrap">' +
      '<div class="rod-top">' +
        '<div class="rod-marca"><img src="assets/img/logo-claro.png" alt="Casa Interiores — Móveis &amp; Decoração" width="592" height="184">' +
        '<p>Móveis, tapetes, cortinas e objetos para casas de Brasília. Sofás feitos na nossa fábrica.</p>' +
        '<div class="rod-redes"><a href="https://www.instagram.com/casa.interioresedesign/" target="_blank" rel="noopener" aria-label="Instagram">' + I.insta + '</a>' +
        '<a href="' + CI.whatsapp + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + I.whats.replace('width="26" height="26"', 'width="22" height="22"') + '</a></div></div>' +
        col('Institucional', [['Sobre a Casa Interiores', 'sobre.html'], ['Nossa fábrica', 'sobre.html#fabrica'], ['Design de interiores', 'sobre.html#design'], ['Perguntas frequentes', 'sobre.html#faq'], ['Contato', 'sobre.html#contato']]) +
        col('Categorias', [['Sofás', 'categoria.html?cat=sofas'], ['Poltronas e cadeiras', 'categoria.html?cat=poltronas'], ['Mesas e aparadores', 'categoria.html?cat=mesas'], ['Iluminação', 'categoria.html?cat=iluminacao'], ['Tapetes e cortinas', 'categoria.html?cat=tapetes'], ['Decoração', 'categoria.html?cat=decoracao']]) +
        col('Atendimento', [['Fale no WhatsApp', CI.whatsapp], ['Entrega e montagem', 'sobre.html#faq'], ['Trocas e devoluções', 'sobre.html#faq'], ['Sofá sob medida', 'sobre.html#fabrica'], ['Meus pedidos', '#']]) +
        '<div class="rod-col"><h3>Loja física</h3><p>Vicente Pires, Brasília (DF)<br>Aberta de segunda a sábado</p><p><a class="link" href="https://www.google.com/maps/search/Casa+Interiores+e+Design+Vicente+Pires" target="_blank" rel="noopener">Como chegar</a></p></div>' +
      '</div>' +
      '<div class="rod-base">' +
        '<div class="pagto" aria-label="Formas de pagamento"><span>Pix</span><span>Visa</span><span>Mastercard</span><span>Elo</span><span>Amex</span><span>Boleto</span></div>' +
        '<p>© 2026 Casa Interiores e Design · CNPJ 00.000.000/0001-00 · Loja na plataforma Nuvemshop</p>' +
      '</div>' +
    '</div></footer>' +
    '<a class="whats" href="' + CI.whatsapp + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp" data-ipanema="Botão de WhatsApp" data-tipo="nativo">' + I.whats + '<span>Fale com a gente</span></a>' +
    '<button class="ip-toggle" type="button" aria-pressed="false" data-ip-toggle>' + I.camadas + '<span>Ver seções do Ipanema</span></button>' +
    '<div class="ip-legenda" aria-hidden="true"><span class="lg lg-secao">Seção do tema</span><span class="lg lg-nativo">Recurso nativo</span><span class="lg lg-app">App ou CSS · a confirmar</span></div>' +
    '<div class="toast" role="status" aria-live="polite" data-toast></div>';
  }

  /* ---------- gavetas, busca, modal ---------- */
  var openEl = null, lastFocus = null, inertes = [];
  // deixa inerte tudo o que não está no caminho até o painel aberto: o Tab não sai do painel
  function isola(el) {
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      Array.prototype.forEach.call(n.parentElement.children, function (irmao) {
        if (irmao !== n && !irmao.inert && !/^(SCRIPT|STYLE)$/.test(irmao.tagName) && !irmao.hasAttribute('data-toast') && !irmao.hasAttribute('data-veu')) { irmao.inert = true; inertes.push(irmao); }
      });
    }
  }
  function libera() { inertes.forEach(function (n) { n.inert = false; }); inertes = []; }
  function open(id) {
    var el = document.getElementById(id); if (!el) return;
    close();
    lastFocus = document.activeElement;
    openEl = el;
    isola(el);
    el.classList.add('aberto'); el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('travado');
    if (id === 'drawer' || id === 'carrinho' || id === 'filtros') $('[data-veu]').classList.add('aberto');
    var f = el.querySelector(id === 'busca' ? 'input' : 'button, a, input');
    if (f) setTimeout(function () { f.focus(); }, 60);
  }
  function close() {
    if (!openEl) return;
    libera();
    openEl.classList.remove('aberto'); openEl.setAttribute('aria-hidden', 'true');
    $('[data-veu]').classList.remove('aberto');
    document.body.classList.remove('travado');
    openEl = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- mini carrinho ---------- */
  function freteBar(sub) {
    var falta = CI.freteGratis - sub;
    var pct = Math.min(100, Math.round(sub / CI.freteGratis * 100));
    return '<div class="frete-bar"><p>' + (falta > 0 ? 'Faltam <strong>' + CI.money(falta) + '</strong> para frete grátis no DF' : '<strong>Você ganhou frete grátis</strong> para o DF') + '</p>' +
      '<div class="barra"><span style="width:' + pct + '%"></span></div></div>';
  }
  function linhaItem(it, i, grande) {
    var p = CI.byId(it.id), lista = Cart.items(), ativo = Cart.kitAtivo(it, lista), unit = Cart.precoUnit(it, lista);
    var opts = [it.cor, it.tamanho].filter(Boolean).join(' · ');
    var kit = it.kitDe ? CI.byId(it.kitDe) : null;
    var kitTxt = !kit ? '' : ativo
      ? '<p class="item-kit">Compre junto: ' + it.kitPct + '% de desconto</p>'
      : '<p class="item-kit item-kit-off">Desconto de ' + it.kitPct + '% ao levar junto com ' + esc(kit.nome) + '</p>';
    return '<li class="item' + (grande ? ' item-g' : '') + '">' +
      '<a href="produto.html?id=' + p.id + '" class="item-img"><img src="' + CI.img(p.imgs[0], 240, 300) + '" alt="' + esc(p.nome) + '" width="120" height="150"></a>' +
      '<div class="item-info"><a href="produto.html?id=' + p.id + '" class="item-nome">' + esc(p.nome) + '</a>' +
        (opts ? '<p class="item-opts">' + esc(opts) + '</p>' : '') + kitTxt +
        '<div class="item-linha"><div class="qtd" role="group" aria-label="Quantidade">' +
          '<button type="button" data-qtd="-1" data-i="' + i + '" aria-label="Diminuir">' + I.menos + '</button>' +
          '<span aria-live="polite">' + it.qtd + '</span>' +
          '<button type="button" data-qtd="1" data-i="' + i + '" aria-label="Aumentar">' + I.mais + '</button></div>' +
          '<span class="item-precos">' + (ativo ? '<s><span class="sr-only">De </span>' + CI.money(p.preco * it.qtd) + '</s>' : '') + '<strong class="item-preco">' + (ativo ? '<span class="sr-only">por </span>' : '') + CI.money(Math.round(unit * it.qtd * 100) / 100) + '</strong></span></div>' +
        '<button type="button" class="item-rm" data-rm="' + i + '">' + I.lixo + 'Remover</button>' +
      '</div></li>';
  }
  function renderMini() {
    var box = $('[data-mini]'); if (!box) return;
    var items = Cart.items(), sub = Cart.subtotal();
    if (!items.length) {
      box.innerHTML = '<div class="vazio"><div class="vazio-ic" aria-hidden="true">' + I.sacola + '</div><p class="vazio-tit">Seu carrinho está vazio</p><p class="muted">Comece pelos sofás feitos na nossa fábrica ou pelos lançamentos da semana.</p>' +
        '<a class="btn btn-escuro" href="categoria.html?cat=sofas">Ver sofás</a><a class="link" href="categoria.html?selo=Novo">Ver lançamentos</a></div>';
      return;
    }
    box.innerHTML = freteBar(sub) + '<ul class="itens">' + items.map(function (it, i) { return linhaItem(it, i); }).join('') + '</ul>' +
      '<div class="mini-rodape"><div class="mini-sub"><span>Subtotal</span><strong>' + CI.money(sub) + '</strong></div>' +
      '<p class="muted small">' + CI.money(CI.pix(sub)) + ' no Pix ou 10x de ' + CI.money(CI.parcela(sub)) + '. Frete calculado no próximo passo.</p>' +
      '<button class="btn btn-escuro btn-bloco" type="button" data-checkout>Finalizar compra</button>' +
      '<a class="btn btn-linha btn-bloco" href="carrinho.html">Ver carrinho completo</a></div>';
  }
  function renderCount() {
    var n = Cart.count();
    $$('[data-cart-count]').forEach(function (b) { b.textContent = n; b.classList.toggle('on', n > 0); });
    $$('[data-cart-count-txt]').forEach(function (b) { b.textContent = n ? '(' + n + (n === 1 ? ' item)' : ' itens)') : ''; });
  }

  /* ---------- toast ---------- */
  var tt;
  function toast(msg) {
    var t = $('[data-toast]'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ---------- overlay Ipanema ---------- */
  function toggleIpanema(force) {
    var on = typeof force === 'boolean' ? force : !document.body.classList.contains('ip-on');
    document.body.classList.toggle('ip-on', on);
    $('[data-ip-toggle]').setAttribute('aria-pressed', String(on));
    $$('.ip-tag').forEach(function (t) { t.remove(); });
    if (on) {
      $$('[data-ipanema]').forEach(function (el) {
        var t = document.createElement('span');
        t.className = 'ip-tag ip-' + (el.getAttribute('data-tipo') || 'secao');
        t.textContent = el.getAttribute('data-ipanema');
        // em <details>, a etiqueta vai no <summary> para aparecer mesmo com a sanfona fechada
        var host = el.tagName === 'DETAILS' ? (el.querySelector('summary') || el) : el;
        host.classList.add('ip-alvo');
        if (getComputedStyle(host).position === 'static') host.classList.add('ip-rel');
        host.appendChild(t);
      });
    } else {
      $$('.ip-alvo').forEach(function (el) { el.classList.remove('ip-alvo', 'ip-rel'); });
    }
    try { sessionStorage.setItem('ci-ip', on ? '1' : ''); } catch (e) {}
  }

  /* ---------- fallback de imagem ---------- */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.fb) return;
    img.dataset.fb = '1';
    img.classList.add('img-fallback');
    var label = (img.alt || 'Casa Interiores').slice(0, 40);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="#E7DFD3"/><rect x="150" y="210" width="100" height="120" rx="12" fill="none" stroke="#8B9A86" stroke-width="3"/><text x="200" y="380" text-anchor="middle" font-family="Jost, sans-serif" font-size="18" fill="#6A645D">' + label.replace(/[<&]/g, '') + '</text></svg>');
  }, true);

  /* ---------- montar ---------- */
  function mount() {
    var h = $('[data-site-header]'); if (h) h.outerHTML = headerHTML();
    var f = $('[data-site-footer]'); if (f) f.outerHTML = footerHTML();

    // link ativo
    var page = document.body.getAttribute('data-page');
    $$('.nav-link').forEach(function (a) {
      var href = a.getAttribute('href');
      if ((page === 'ambientes' && href === 'ambientes.html') || (page === 'sobre' && href === 'sobre.html')) a.classList.add('ativo');
    });

    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : e.target.parentElement;
      var o = t.closest('[data-open]'); if (o) { e.preventDefault(); open(o.getAttribute('data-open')); return; }
      if (t.closest('[data-close]') || t.closest('[data-veu]')) { e.preventDefault(); close(); return; }
      var add = t.closest('[data-add]');
      // como na loja: adicionar abre o carrinho lateral (o foco volta ao botão ao fechar)
      if (add) { e.preventDefault(); Cart.add(add.getAttribute('data-add')); open('carrinho'); return; }
      var q = t.closest('[data-qtd]');
      if (q) { var i = +q.getAttribute('data-i'); var it = Cart.items()[i]; if (it) Cart.setQty(i, it.qtd + (+q.getAttribute('data-qtd'))); return; }
      var rm = t.closest('[data-rm]'); if (rm) { Cart.remove(+rm.getAttribute('data-rm')); return; }
      if (t.closest('[data-checkout]')) { e.preventDefault(); open('checkout'); return; }
      if (t.closest('[data-ip-toggle]')) { toggleIpanema(); return; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      // Esc dentro do megamenu: fecha o painel e devolve o foco ao item do menu
      var li = document.activeElement && document.activeElement.closest && document.activeElement.closest('.has-sub');
      if (li) { li.classList.add('calado'); li.classList.remove('aberto'); li.querySelector('.nav-link').focus(); return; }
      close();
    });

    // megamenu: em telas de toque sem mouse, o 1º toque abre o painel e o 2º segue o link
    var semMouse = window.matchMedia('(hover: none)');
    $$('.has-sub').forEach(function (li) {
      li.querySelector('.nav-link').addEventListener('click', function (e) {
        if (!semMouse.matches || li.classList.contains('aberto')) return;
        e.preventDefault();
        $$('.has-sub.aberto').forEach(function (x) { x.classList.remove('aberto'); });
        li.classList.add('aberto');
      });
      li.addEventListener('mouseleave', function () { li.classList.remove('calado'); });
      li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) li.classList.remove('calado', 'aberto'); });
    });
    document.addEventListener('click', function (e) {
      if (!(e.target.closest && e.target.closest('.has-sub'))) $$('.has-sub.aberto').forEach(function (x) { x.classList.remove('aberto'); });
    });

    // header com sombra ao rolar
    var topo = $('.topo');
    var onScroll = function () { topo.classList.toggle('rolado', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // busca ao digitar
    var q = $('#q'), res = $('[data-busca-res]');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase();
      if (v.length < 2) { res.innerHTML = ''; return; }
      var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
      var hits = CI.products.filter(function (p) { return norm(p.nome + ' ' + p.material + ' ' + CI.catName(p.categoria)).indexOf(norm(v)) > -1; }).slice(0, 6);
      res.innerHTML = hits.length
        ? '<p class="muted small">Produtos</p><ul class="busca-lista">' + hits.map(function (p) { return '<li><a href="produto.html?id=' + p.id + '"><img src="' + CI.img(p.imgs[0], 120, 150) + '" alt="" width="60" height="75"><span>' + esc(p.nome) + '<small>' + CI.money(p.preco) + '</small></span></a></li>'; }).join('') + '</ul>'
        : '<p class="muted">Nenhum produto encontrado para “' + esc(q.value) + '”. Tente “sofá”, “mesa” ou “linho”.</p>';
    });

    // Enter leva à página de resultados (na loja real, a busca nativa da Nuvemshop)
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && q.value.trim()) location.href = 'categoria.html?q=' + encodeURIComponent(q.value.trim());
    });

    Cart.onChange(function () { renderMini(); renderCount(); });
    renderMini(); renderCount();
    // espera os scripts da página montarem as seções dinâmicas antes de etiquetar
    setTimeout(function () { try { if (sessionStorage.getItem('ci-ip')) toggleIpanema(true); } catch (e) {} }, 0);
  }

  window.UI = { productCard: productCard, openCart: function () { open('carrinho'); }, open: open, close: close, toast: toast, icons: I, esc: esc, linhaItem: linhaItem, freteBar: freteBar, toggleIpanema: toggleIpanema, $: $, $$: $$ };
  window.Cart = Cart;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
