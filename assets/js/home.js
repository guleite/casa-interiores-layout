/* Home — banner rotativo, categorias, vitrines, ambientes, materiais, depoimentos, Instagram */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, I = UI.icons, esc = UI.esc;

  // imagens estáticas das seções
  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });
  $$('.vit-seta, .seta-btn').forEach(function (b) {
    var prev = b.getAttribute('data-vit-seta') === '-1' || b.getAttribute('data-trilho-btn') === '-1';
    b.innerHTML = prev ? I.setaEsq : I.seta;
  });

  /* ---------- 1. banner rotativo: lançamento, oferta, coleção, fábrica e serviço ----------
     Na loja real: seção "Banner rotativo (Slideshow)" do Ipanema. Cada slide tem uma imagem para computador
     e outra para celular, com os blocos de Título, Texto e Botão por cima (o cartão bordô é um bloco Grupo). */
  var ipe = CI.byId('sofa-ipe');
  var maiorDesc = CI.products.reduce(function (m, p) { return p.precoAntigo ? Math.max(m, Math.round((1 - p.preco / p.precoAntigo) * 100)) : m; }, 0);
  // tom: "escuro" = texto claro sobre foto escura; "claro" = texto escuro sobre foto clara; "cartao" = texto num cartão bordô
  // fp / fpM: ponto de foco do recorte [x, y] no computador e no celular
  var vits = [
    { aba: 'Sofá Ipê', tag: 'Lançamento', tom: 'claro', img: CI.P.hero3, fp: [.72, .55], fpM: [.7, .62],
      tit: 'Chegou o Sofá Ipê', txt: 'Curvas em bouclé e assento fundo para a família inteira. Feito na nossa fábrica, em três tamanhos.',
      preco: '<strong>' + CI.money(ipe.preco) + '</strong> ou 10x de ' + CI.money(CI.parcela(ipe.preco)) + ' sem juros',
      cta: 'Ver o Sofá Ipê', href: 'produto.html?id=sofa-ipe' },
    { aba: 'Ofertas', tag: 'Oferta de fim de ano', tom: 'cartao', img: CI.P.hero1, fp: [.62, .6], fpM: [.5, .6],
      tit: 'Até ' + maiorDesc + '% de desconto no fim de ano', txt: 'Peças selecionadas com preço especial até 31 de dezembro. Em 10x sem juros ou com 5% de desconto no Pix.',
      cta: 'Ver as ofertas', href: 'categoria.html?oferta=1' },
    { aba: 'Coleção Cerrado', tag: 'Coleção', tom: 'escuro', img: CI.P.cerrado, fp: [.62, .5], fpM: [.5, .5],
      tit: 'Coleção Cerrado', txt: 'Tons de terra, couro natural e madeira escura, inspirados na paisagem de Brasília.',
      cta: 'Ver a coleção', href: 'categoria.html?colecao=cerrado' },
    { aba: 'Feito na fábrica', tag: 'Da nossa fábrica', tom: 'escuro', img: CI.P.fabrica, fp: [.62, .6], fpM: [.62, .6],
      tit: 'Seu sofá, do seu jeito', txt: 'Você escolhe o modelo, a medida e o tecido. A gente fabrica aqui em Brasília e entrega montado no DF.',
      cta: 'Ver como funciona', href: '#fabrica' },
    { aba: 'Design de interiores', tag: 'Atendimento', tom: 'claro', img: CI.P.hero2, fp: [.62, .5], fpM: [.66, .55],
      tit: 'Projeto da sala com a nossa equipe', txt: 'Traga as medidas e fotos do ambiente, ou receba a nossa equipe em casa para montar uma proposta.',
      cta: 'Conhecer o serviço', href: 'sobre.html#design' }
  ];
  function recorte(id, w, h, fp) { return CI.img(id, w, h) + '&crop=focalpoint&fp-x=' + fp[0] + '&fp-y=' + fp[1]; }
  var vit = $('.vitrine'), palco = $('[data-vit-palco]'), caixa = $('[data-vit-slides]'), abasBox = $('[data-vit-abas]'), pausaV = $('[data-vit-pausa]');
  caixa.innerHTML = vits.map(function (s, i) {
    return '<div class="vit-slide tom-' + s.tom + '" id="vit-slide-' + i + '" role="tabpanel" aria-roledescription="slide" aria-label="' + (i + 1) + ' de ' + vits.length + ': ' + esc(s.aba) + '">' +
      '<picture><source media="(max-width: 700px)" srcset="' + recorte(s.img, 800, 1000, s.fpM) + '">' +
      '<img src="' + recorte(s.img, 1800, 790, s.fp) + '" alt="" width="1800" height="790"' + (i ? ' fetchpriority="low"' : ' fetchpriority="high"') + '></picture>' +
      '<div class="vit-txt"><span class="vit-tag">' + esc(s.tag) + '</span><h2 class="vit-tit">' + esc(s.tit) + '</h2><p class="vit-desc">' + esc(s.txt) + '</p>' +
      (s.preco ? '<p class="vit-preco">' + s.preco + '</p>' : '') +
      '<a class="btn ' + (s.tom === 'claro' ? 'btn-escuro' : 'btn-claro') + ' vit-cta" href="' + s.href + '">' + esc(s.cta) + '</a></div></div>';
  }).join('');
  abasBox.innerHTML = vits.map(function (s, i) {
    return '<button class="vit-aba" type="button" role="tab" id="vit-aba-' + i + '" aria-controls="vit-slide-' + i + '"><span class="vit-aba-nome">' + esc(s.aba) + '</span><span class="vit-prog" aria-hidden="true"><i></i></span></button>';
  }).join('');
  var vSlides = $$('.vit-slide', caixa), vAbas = $$('.vit-aba', abasBox), vAtual = 0;
  function vMostra(i, pessoa) {
    vAtual = (i + vits.length) % vits.length;
    // a troca só é anunciada pelo leitor de tela quando foi a pessoa que pediu
    caixa.setAttribute('aria-live', pessoa ? 'polite' : 'off');
    vSlides.forEach(function (s, k) { var on = k === vAtual; s.classList.toggle('ativo', on); s.inert = !on; });
    vAbas.forEach(function (a, k) { var on = k === vAtual; a.setAttribute('aria-selected', String(on)); a.tabIndex = on ? 0 : -1; });
  }

  // troca automática: a barra da aba ativa enche (CSS) e, quando termina, entra o próximo destaque.
  // Para enquanto o mouse está sobre o carrossel, quando o foco do teclado entra nele (volta só pelo botão),
  // com o botão de pausa e com "reduzir movimento" (aí nem começa).
  var ICO_PAUSA = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';
  var ICO_PLAY = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var semMov = window.matchMedia('(prefers-reduced-motion: reduce)'), vPausado = false, vMouse = false;
  function vAuto() {
    vit.setAttribute('data-auto', semMov.matches ? 'off' : (vPausado || vMouse ? 'parado' : 'on'));
    pausaV.hidden = semMov.matches;
    pausaV.innerHTML = vPausado ? ICO_PLAY : ICO_PAUSA;
    pausaV.setAttribute('aria-label', vPausado ? 'Retomar a troca automática dos destaques' : 'Pausar a troca automática dos destaques');
  }
  if (semMov.addEventListener) semMov.addEventListener('change', vAuto);
  abasBox.addEventListener('animationend', function (e) {
    if (e.animationName === 'vitEnche' && vit.getAttribute('data-auto') === 'on') vMostra(vAtual + 1, false);
  });
  pausaV.addEventListener('click', function () { vPausado = !vPausado; vAuto(); });
  vit.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { vMouse = true; vAuto(); } });
  vit.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { vMouse = false; vAuto(); } });
  vit.addEventListener('focusin', function (e) {
    if (vit.contains(e.relatedTarget)) return;
    if (e.target.matches && e.target.matches(':focus-visible')) { vPausado = true; vAuto(); }
  });
  $$('[data-vit-seta]').forEach(function (b) {
    b.addEventListener('click', function () { vMostra(vAtual + (+b.getAttribute('data-vit-seta')), true); });
  });
  abasBox.addEventListener('click', function (e) {
    var a = e.target.closest('.vit-aba'); if (a) vMostra(vAbas.indexOf(a), true);
  });
  abasBox.addEventListener('keydown', function (e) {
    var alvo = { ArrowRight: vAtual + 1, ArrowLeft: vAtual - 1, Home: 0, End: vits.length - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault(); vMostra(alvo, true); vAbas[vAtual].focus();
  });
  var vx0 = null, vy0 = null;
  palco.addEventListener('touchstart', function (e) { vx0 = e.touches[0].clientX; vy0 = e.touches[0].clientY; }, { passive: true });
  palco.addEventListener('touchend', function (e) {
    if (vx0 === null) return;
    var dx = e.changedTouches[0].clientX - vx0, dy = e.changedTouches[0].clientY - vy0; vx0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) vMostra(vAtual + (dx < 0 ? 1 : -1), true);
  });
  vMostra(0, false); vAuto();

  /* ---------- 2. benefícios ---------- */
  var ben = [
    [I.caminhao, 'Frete grátis no DF', 'Em compras acima de R$ 1.500'],
    [I.cartao, '10x sem juros', 'Ou 5% de desconto no Pix'],
    [I.martelo, 'Fábrica própria', 'Sofás sob medida para o seu espaço'],
    [I.loja, 'Loja em Vicente Pires', 'Venha sentar e tocar os tecidos']
  ];
  $('[data-beneficios]').innerHTML = ben.map(function (b) { return '<div class="ben">' + b[0] + '<div><h3>' + b[1] + '</h3><p>' + b[2] + '</p></div></div>'; }).join('');

  /* ---------- 3. categorias (trilho) ---------- */
  var trilho = $('[data-trilho]');
  trilho.innerHTML = CI.categories.map(function (c, i) {
    var n = CI.products.filter(function (p) { return p.categoria === c.slug; }).length;
    return '<a class="cat" href="categoria.html?cat=' + c.slug + '"><div class="cat-img moldura"><img src="' + CI.img(c.img, 600, 800) + '" alt="" loading="lazy" width="600" height="800"></div>' +
      '<h3><span class="cat-n" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' + c.nome + '</h3><p>' + n + (n === 1 ? ' produto' : ' produtos') + '</p></a>';
  }).join('');
  $$('[data-trilho-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = trilho.querySelector('.cat');
      trilho.scrollBy({ left: (+b.getAttribute('data-trilho-btn')) * (c ? c.offsetWidth + 20 : 300) * 2, behavior: 'smooth' });
    });
  });

  /* ---------- 5 e 8. vitrines ---------- */
  var novos = CI.products.filter(function (p) { return p.selo === 'Novo'; }).slice(0, 4);
  var vendidos = ['sofa-jatoba', 'sofa-paranoa', 'poltrona-buriti', 'mesa-alvorada', 'aparador-noroeste', 'luminaria-cupula', 'tapete-juta', 'mesa-lateral-baru'].map(CI.byId);
  $('[data-grade="novos"]').innerHTML = novos.map(UI.productCard).join('');
  $('[data-grade="vendidos"]').innerHTML = vendidos.map(UI.productCard).join('');

  /* ---------- 6. coleção Cerrado ---------- */
  $('[data-cerrado]').innerHTML = ['sofa-jatoba', 'poltrona-pequi', 'mesa-centro-lago'].map(function (id) {
    var p = CI.byId(id);
    return '<li><a href="produto.html?id=' + id + '"><img src="' + CI.img(p.imgs[0], 200, 240) + '" alt="" loading="lazy" width="100" height="120"><span>' + esc(p.nome) + '<b>' + CI.money(p.preco) + '</b></span></a></li>';
  }).join('');

  /* ---------- 7. ambientes ---------- */
  $('[data-amb]').innerHTML = CI.ambientes.map(function (a, i) {
    return '<a class="amb amb-' + i + '" href="ambientes.html#' + a.slug + '"><img src="' + CI.img(a.img, i === 0 ? 900 : 900, i === 0 ? 1200 : 700) + '" alt="" loading="lazy"><div class="amb-txt"><h3>' + a.nome + '</h3><p>' + a.texto + '</p><span class="link">Ver o ambiente</span></div></a>';
  }).join('');

  /* ---------- 10. materiais ---------- */
  var mats = [
    [CI.P.madeira, 'Madeira maciça', 'Freijó, nogueira e eucalipto tratado, com os veios à mostra.'],
    [CI.P.boucle, 'Bouclé', 'Laçadas miúdas, toque macio e boa resistência ao uso diário.'],
    [CI.P.linho, 'Linho', 'Fibra natural que respira e fica mais bonita com o tempo.'],
    [CI.P.couro, 'Couro natural', 'Ganha tons mais profundos conforme é usado.']
  ];
  $('[data-materiais]').innerHTML = mats.map(function (m) { return '<li class="mat"><img src="' + CI.img(m[0], 600, 600) + '" alt="Textura de ' + m[1].toLowerCase() + '" loading="lazy" width="600" height="600"><h3>' + m[1] + '</h3><p>' + m[2] + '</p></li>'; }).join('');

  /* ---------- 11. depoimentos ---------- */
  var depo = [
    ['O sofá chegou exatamente na medida que combinamos. A equipe montou e ainda ajudou a posicionar na sala.', 'Mariana R.', 'Águas Claras'],
    ['Fui à loja ver um tapete e saí com a sala resolvida. Atendimento de quem entende de decoração.', 'Felipe S.', 'Sudoeste'],
    ['A Mesa Alvorada é ainda mais bonita pessoalmente. Chegou no prazo e muito bem embalada.', 'Ana Paula M.', 'Lago Sul']
  ];
  var estrelas = new Array(6).join(I.estrela);
  $('[data-depo]').innerHTML = depo.map(function (d) { return '<figure class="depo-card"><div class="estrelas" aria-label="5 de 5 estrelas">' + estrelas + '</div><blockquote>' + d[0] + '</blockquote><figcaption><b>' + d[1] + '</b> ' + d[2] + '</figcaption></figure>'; }).join('');

  /* ---------- 12. Instagram ---------- */
  $('[data-insta]').innerHTML = CI.P.insta.map(function (id) { return '<li><a href="https://www.instagram.com/casa.interioresedesign/" target="_blank" rel="noopener" aria-label="Ver publicação no Instagram"><img src="' + CI.img(id, 500, 500) + '" alt="" loading="lazy" width="500" height="500"></a></li>'; }).join('');

  /* ---------- 14. newsletter ---------- */
  var form = $('[data-news]'), err = $('[data-news-erro]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = form.querySelector('input');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) {
      inp.classList.add('erro'); err.hidden = false; err.textContent = 'Digite um e-mail válido, como nome@email.com.'; inp.focus(); return;
    }
    inp.classList.remove('erro'); err.hidden = true; inp.value = '';
    UI.toast('Cadastro feito. Seu cupom de 5% chega no seu e-mail.');
  });
});
