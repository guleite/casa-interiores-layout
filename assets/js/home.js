/* Home — slideshow, categorias, vitrines, ambientes, materiais, depoimentos, Instagram */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, I = UI.icons, esc = UI.esc;

  // imagens estáticas das seções
  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });
  $$('.hero-seta, .seta-btn').forEach(function (b) {
    var prev = b.getAttribute('data-hero') === '-1' || b.getAttribute('data-trilho-btn') === '-1';
    b.innerHTML = prev ? I.setaEsq : I.seta;
  });

  /* ---------- 1. slideshow do hero ---------- */
  var slides = [
    { img: CI.P.hero1, leg: 'Sala de estar com o Sofá Jatobá', prod: 'sofa-jatoba' },
    { img: CI.P.hero2, leg: 'Sala clara com a Cortina Linho natural', prod: 'cortina-linho' },
    { img: CI.P.hero3, leg: 'O bouclé do Sofá Ipê, feito na nossa fábrica', prod: 'sofa-ipe' }
  ];
  var box = $('[data-hero-slides]'), card = $('[data-hero-card]'), leg = $('[data-hero-leg]'), num = $('[data-hero-n]');
  box.innerHTML = slides.map(function (s, i) {
    return '<figure class="slide' + (i === 0 ? ' ativo' : '') + '"><img src="' + CI.img(s.img, 1000, 1300) + '" alt="' + esc(s.leg) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' width="1000" height="1300"></figure>';
  }).join('');
  var atual = 0, timer = null;
  function mostra(i) {
    atual = (i + slides.length) % slides.length;
    $$('.slide', box).forEach(function (f, k) { f.classList.toggle('ativo', k === atual); });
    var s = slides[atual], p = CI.byId(s.prod);
    leg.textContent = s.leg;
    num.textContent = atual + 1;
    card.href = 'produto.html?id=' + p.id;
    card.innerHTML = '<img src="' + CI.img(p.imgs[0], 160, 200) + '" alt="" width="80" height="100"><span><small>' + esc(CI.catName(p.categoria)) + '</small>' + esc(p.nome) + '<b>' + CI.money(p.preco) + '</b></span>' + I.seta;
    if (primeira) { primeira = false; return; }
    card.classList.remove('troca'); void card.offsetWidth; card.classList.add('troca');
  }
  var primeira = true;
  // troca automática: para com o botão de pausa, com o mouse sobre a foto, com o foco dentro do hero
  // e com "reduzir movimento". O contador só é anunciado quando a troca é feita pela pessoa.
  var hero = $('.hero'), cont = $('.hero-cont'), pausa = $('[data-hero-pausa]');
  var ICO_PAUSA = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';
  var ICO_PLAY = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var pausado = false, comMouse = false, comFoco = false;
  function auto() {
    clearInterval(timer);
    var roda = !pausado && !comMouse && !comFoco && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero.setAttribute('data-auto', roda ? 'on' : 'off');
    if (roda) timer = setInterval(function () { cont.setAttribute('aria-live', 'off'); mostra(atual + 1); }, 6000);
  }
  function pintaPausa() {
    pausa.innerHTML = pausado ? ICO_PLAY : ICO_PAUSA;
    pausa.setAttribute('aria-pressed', String(pausado));
    pausa.setAttribute('aria-label', pausado ? 'Retomar a troca automática das fotos' : 'Pausar a troca automática das fotos');
  }
  pausa.addEventListener('click', function () { pausado = !pausado; pintaPausa(); auto(); });
  pintaPausa();
  $$('[data-hero]').forEach(function (b) { b.addEventListener('click', function () { cont.setAttribute('aria-live', 'polite'); mostra(atual + (+b.getAttribute('data-hero'))); auto(); }); });
  var porta = $('.hero-porta');
  porta.addEventListener('mouseenter', function () { comMouse = true; auto(); });
  porta.addEventListener('mouseleave', function () { comMouse = false; auto(); });
  hero.addEventListener('focusin', function () { comFoco = true; auto(); });
  hero.addEventListener('focusout', function (e) { if (!hero.contains(e.relatedTarget)) { comFoco = false; auto(); } });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { mostra(atual + (dx < 0 ? 1 : -1)); auto(); }
  });
  mostra(0); auto();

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
