/* Ambientes — um bloco por ambiente. No Ipanema: página de categoria "Ambientes"
   com "Imagem com texto" + "Produtos em destaque" repetidos para cada ambiente. */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, Cart = window.Cart, $ = UI.$, $$ = UI.$$, esc = UI.esc;

  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });

  var DETALHE = {
    sala: 'Base clara de linho e bouclé, madeira natural no aparador e uma luminária de piso para a luz da noite.',
    jantar: 'Madeira maciça na mesa e nas cadeiras, cerâmica crua no centro e um aparador para guardar a louça boa.',
    quarto: 'Bouclé macio, uma mesa lateral de madeira curvada, luz de piso para ler e juta no chão.',
    office: 'Couro caramelo, um aparador ripado para os livros, cerâmica artesanal e um quadro para descansar os olhos.'
  };

  $('[data-amb-atalhos]').innerHTML = CI.ambientes.map(function (a) { return '<a class="chip" href="#' + a.slug + '">' + esc(a.nome) + '</a>'; }).join('');

  $('[data-amb-blocos]').innerHTML = CI.ambientes.map(function (a, i) {
    var todos = CI.products.filter(function (p) { return p.ambientes.indexOf(a.slug) > -1; });
    var sel = [], vistas = {};
    todos.forEach(function (p) { if (sel.length < 4 && !vistas[p.categoria]) { vistas[p.categoria] = 1; sel.push(p); } }); // uma peça por categoria
    todos.forEach(function (p) { if (sel.length < 4 && sel.indexOf(p) < 0) sel.push(p); });
    var total = sel.reduce(function (s, p) { return s + p.preco; }, 0);
    return '<section class="sec amb-bloco' + (i % 2 ? ' amb-inv' : '') + '" id="' + a.slug + '" data-ipanema="Imagem com texto + Produtos em destaque" data-tipo="secao">' +
      '<div class="wrap">' +
        '<div class="amb-cab">' +
          '<div class="amb-foto moldura"><img src="' + CI.img(a.img, 1000, 1250) + '" alt="' + esc(a.nome) + ' decorada pela Casa Interiores" loading="lazy" width="1000" height="1250"></div>' +
          '<div class="amb-intro">' +
            '<h2 class="h-sec">' + esc(a.nome) + '</h2>' +
            '<p class="lead">' + esc(a.texto) + '</p>' +
            '<p class="muted">' + esc(DETALHE[a.slug] || '') + '</p>' +
            '<div class="amb-compra" data-ipanema="Comprar o ambiente (app de kits)" data-tipo="app">' +
              '<dl class="amb-conjunto"><div><dt>As ' + sel.length + ' peças abaixo</dt><dd>' + CI.money(total) + '</dd></div><div><dt>No Pix</dt><dd>' + CI.money(CI.pix(total)) + '</dd></div></dl>' +
              '<div class="hero-ctas"><button class="btn btn-escuro" type="button" data-leva="' + sel.map(function (p) { return p.id; }).join(',') + '">Levar as ' + sel.length + ' peças</button>' +
              (todos.length > sel.length ? '<a class="link" href="categoria.html?amb=' + a.slug + '">Ver os ' + todos.length + ' produtos</a>' : '') + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="grade">' + sel.map(UI.productCard).join('') + '</div>' +
      '</div></section>';
  }).join('');

  $('[data-amb-blocos]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-leva]'); if (!b) return;
    b.getAttribute('data-leva').split(',').forEach(function (id) { Cart.add(id); });
    UI.openCart();
  });

  // os blocos nascem depois do carregamento: refaz o salto para #ambiente
  if (location.hash) {
    var alvo = document.getElementById(location.hash.slice(1));
    if (alvo) alvo.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
});
