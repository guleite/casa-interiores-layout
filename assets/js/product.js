/* Produto — galeria, variações, quantidade, frete simulado, sanfonas, relacionados e barra fixa no celular.
   Na loja real: seções "Informações do produto", "Descrição do produto" e "Produtos relacionados" do Ipanema. */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, Cart = window.Cart, $ = UI.$, $$ = UI.$$, esc = UI.esc, I = UI.icons;
  var p = CI.byId(new URLSearchParams(location.search).get('id')) || CI.byId('sofa-ipe');
  var st = { cor: p.cores[0].nome, tam: p.tamanhos ? p.tamanhos[0] : null, qtd: 1, foto: 0 };
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.title = p.nome + ' — Casa Interiores e Design';
  var catUrl = 'categoria.html?cat=' + p.categoria;
  var sep = '<span aria-hidden="true">/</span>';
  $('[data-migalhas]').innerHTML = '<a href="index.html">Início</a>' + sep + '<a href="' + catUrl + '">' + esc(CI.catName(p.categoria)) + '</a>' +
    (p.sub ? sep + '<a href="' + catUrl + '&amp;sub=' + p.sub + '">' + esc(CI.subs[p.sub]) + '</a>' : '') +
    sep + '<span aria-current="page">' + esc(p.nome) + '</span>';

  /* ---------- galeria ---------- */
  var fotos = p.imgs.concat(p.ambientadas || []).map(function (fid, i) {
    return { id: fid, alt: i >= p.imgs.length ? p.nome + ' em um ambiente decorado' : (i === 0 ? p.nome : p.nome + ', outro ângulo') };
  });
  var gal = $('[data-galeria]'), trilho = $('[data-trilho-gal]');
  trilho.innerHTML = fotos.map(function (f, i) {
    return '<figure class="gal-slide"><img src="' + CI.img(f.id, 1100, 1375) + '" alt="' + esc(f.alt) + '" width="1100" height="1375"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></figure>';
  }).join('');
  $('[data-miniaturas]').innerHTML = fotos.map(function (f, i) {
    return '<li><button type="button" class="gal-mini" data-foto="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + fotos.length + '"' + (i ? '' : ' aria-current="true"') + '><img src="' + CI.img(f.id, 200, 250) + '" alt="" width="100" height="125"></button></li>';
  }).join('');
  $('[data-pontos]').innerHTML = fotos.map(function (f, i) { return '<span' + (i ? '' : ' class="on"') + '></span>'; }).join('');
  gal.setAttribute('data-ativa', '0');

  function mostraFoto(i, rolar) {
    i = Math.max(0, Math.min(fotos.length - 1, i));
    st.foto = i;
    gal.setAttribute('data-ativa', i);
    $$('.gal-mini').forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $$('[data-pontos] span').forEach(function (s, k) { s.classList.toggle('on', k === i); });
    if (rolar) trilho.scrollTo({ left: i * trilho.clientWidth, behavior: reduz ? 'auto' : 'smooth' });
  }
  $('[data-miniaturas]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-foto]'); if (b) mostraFoto(+b.getAttribute('data-foto'), true);
  });
  trilho.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); mostraFoto(st.foto + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostraFoto(st.foto - 1, true); }
  });
  var tRol;
  trilho.addEventListener('scroll', function () {
    clearTimeout(tRol);
    tRol = setTimeout(function () { var i = Math.round(trilho.scrollLeft / trilho.clientWidth); if (i !== st.foto) mostraFoto(i, false); }, 90);
  }, { passive: true });
  window.addEventListener('resize', function () { trilho.scrollLeft = st.foto * trilho.clientWidth; });

  // zoom no hover (só com mouse, no desktop): a foto amplia a partir do ponto sob o cursor
  var podeZoom = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)');
  trilho.addEventListener('mousemove', function (e) {
    if (!podeZoom.matches) return;
    var img = e.target.closest && e.target.closest('.gal-slide img'); if (!img) return;
    var r = img.getBoundingClientRect();
    img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100).toFixed(1) + '% ' + ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%';
    img.classList.add('zoom');
  });
  trilho.addEventListener('mouseleave', function () { $$('.gal-slide img.zoom').forEach(function (i) { i.classList.remove('zoom'); }); });

  var off = p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
  var selo = $('[data-selo]');
  if (off || p.selo) { selo.hidden = false; selo.textContent = off ? '−' + off + '%' : p.selo; if (off) selo.classList.add('selo-oferta'); }

  /* ---------- área de compra ---------- */
  var cat = $('[data-cat]'); cat.textContent = CI.catName(p.categoria); cat.href = catUrl;
  $('[data-nome]').textContent = p.nome;
  $('[data-preco]').textContent = CI.money(p.preco);
  if (p.precoAntigo) { var s = $('[data-preco-antigo]'); s.hidden = false; s.textContent = CI.money(p.precoAntigo); }
  $('[data-pix]').textContent = CI.money(CI.pix(p.preco));
  $('[data-parcela]').textContent = 'ou 10x de ' + CI.money(CI.parcela(p.preco)) + ' sem juros no cartão';

  // acabamento (variação "Cor" na Nuvemshop)
  $('[data-cores]').innerHTML = p.cores.map(function (c, i) {
    return '<button type="button" class="amostra" data-cor="' + esc(c.nome) + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(c.nome) + '" title="' + esc(c.nome) + '" style="--c:' + c.hex + '"></button>';
  }).join('');
  $('[data-cor-nome]').textContent = st.cor;
  $('[data-cores]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cor]'); if (!b) return;
    st.cor = b.getAttribute('data-cor');
    $$('[data-cor]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $('[data-cor-nome]').textContent = st.cor;
    atualizaWhats(); atualizaKit(false);
  });

  // tamanho (variação "Tamanho")
  if (p.tamanhos) {
    $('[data-bloco-tam]').hidden = false;
    $('[data-tamanhos]').innerHTML = p.tamanhos.map(function (t, i) { return '<button type="button" class="chip" data-tam="' + esc(t) + '" aria-pressed="' + (i === 0) + '">' + esc(t) + '</button>'; }).join('');
    $('[data-tam-nome]').textContent = st.tam;
    $('[data-tamanhos]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tam]'); if (!b) return;
      st.tam = b.getAttribute('data-tam');
      $$('[data-tam]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $('[data-tam-nome]').textContent = st.tam;
      atualizaWhats(); atualizaKit(false);
    });
  }

  // quantidade
  var qBtns = $$('[data-q]');
  qBtns[0].innerHTML = I.menos; qBtns[1].innerHTML = I.mais;
  qBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      st.qtd = Math.max(1, Math.min(10, st.qtd + (+b.getAttribute('data-q'))));
      $('[data-q-n]').textContent = st.qtd;
    });
  });

  $$('[data-comprar]').forEach(function (b) {
    b.addEventListener('click', function () {
      Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: st.qtd });
      UI.openCart();
    });
  });
  // "Comprar agora": adiciona e segue direto para o checkout (na loja real, o da Nuvemshop)
  $('[data-comprar-agora]').addEventListener('click', function () {
    Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: st.qtd });
    UI.open('checkout');
  });

  var wa = $('[data-whats-prod]');
  wa.innerHTML = I.whats.replace('width="26" height="26"', 'width="20" height="20"') + 'Tirar dúvidas no WhatsApp';
  function atualizaWhats() {
    wa.href = CI.whatsapp + '?text=' + encodeURIComponent('Olá! Tenho uma dúvida sobre o produto ' + p.nome + ' (' + st.cor + (st.tam ? ', ' + st.tam : '') + ').');
  }
  atualizaWhats();

  /* ---------- frete simulado (na loja real, calculadora nativa da Nuvemshop) ---------- */
  var cep = $('#cep'), erro = $('[data-cep-erro]'), opcoes = $('[data-frete-opcoes]');
  try { var salvo = localStorage.getItem('ci-cep'); if (salvo) cep.value = salvo; } catch (e) {}
  cep.addEventListener('input', function () {
    var d = cep.value.replace(/\D/g, '').slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  });
  $('[data-frete]').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = CI.frete(cep.value, p.preco * st.qtd);
    if (r.erro) {
      erro.textContent = r.erro; erro.hidden = false;
      cep.classList.add('erro'); cep.setAttribute('aria-invalid', 'true');
      opcoes.innerHTML = ''; cep.focus();
      return;
    }
    erro.hidden = true; cep.classList.remove('erro'); cep.removeAttribute('aria-invalid');
    try { localStorage.setItem('ci-cep', cep.value); } catch (e2) {}
    opcoes.innerHTML = r.opcoes.map(function (o) {
      return '<li><span><strong>' + esc(o.nome) + '</strong><small>' + esc(o.prazo) + '</small></span><b' + (o.valor ? '' : ' class="gratis"') + '>' + (o.valor ? CI.money(o.valor) : 'Grátis') + '</b></li>';
    }).join('');
  });

  // garantias
  var fabrica = p.categoria === 'sofas'; // a fábrica própria faz os sofás
  $('[data-garantia-1]').innerHTML = fabrica
    ? '<span>' + I.martelo + '</span>Feito na nossa fábrica, com medida e tecido sob encomenda'
    : '<span>' + I.caminhao + '</span>Frete grátis no DF em compras acima de R$ 1.500';
  $$('[data-icone]').forEach(function (el) { el.innerHTML = I[el.getAttribute('data-icone')]; });

  /* ---------- compre junto: o produto e duas peças que o completam, com desconto nelas ----------
     Na loja real: app de compre junto da Loja de Aplicativos Nuvemshop. */
  var pctKit = CI.compreJunto.desconto;
  var kitIds = (CI.compreJunto.pares[p.id] || []).filter(function (id) { return id !== p.id && CI.byId(id); });
  if (kitIds.length < 2) { // produto sem par definido: peças mais baratas do mesmo ambiente, de outras categorias
    CI.products.filter(function (x) {
      return x.id !== p.id && x.categoria !== p.categoria && x.preco < p.preco && kitIds.indexOf(x.id) < 0 &&
        x.ambientes.some(function (a) { return p.ambientes.indexOf(a) > -1; });
    }).sort(function (a, b) { return a.preco - b.preco; }).forEach(function (x) { if (kitIds.length < 2) kitIds.push(x.id); });
  }
  var kit = [p].concat(kitIds.map(CI.byId));
  var precoKit = function (x) { return Math.round(x.preco * (100 - pctKit)) / 100; };
  var cj = $('[data-compre-junto]');
  cj.innerHTML =
    '<div class="cj-cab"><h2 class="cj-tit" id="cj-tit">Compre junto</h2>' +
      '<p>Peças que completam esta escolha, com <b>' + pctKit + '% de desconto</b> quando vão junto.</p></div>' +
    '<div class="cj-corpo"><ul class="cj-itens">' + kit.map(function (x, i) {
      var este = i === 0, link = 'produto.html?id=' + x.id;
      return '<li class="cj-item" data-cj-item="' + x.id + '">' +
        '<div class="cj-foto">' +
          (este ? '' : '<a href="' + link + '" tabindex="-1" aria-hidden="true">') + '<img src="' + CI.img(x.imgs[0], 400, 400) + '" alt="" loading="lazy" width="400" height="400">' + (este ? '' : '</a>') +
          '<label class="cj-marca"><input class="cj-check" type="checkbox" checked data-cj="' + x.id + '" aria-label="Levar ' + esc(x.nome) + ' no conjunto"></label>' +
        '</div>' +
        '<div class="cj-info"><p class="cj-nome">' + (este ? '<b>Este item:</b> ' + esc(x.nome) : '<a href="' + link + '">' + esc(x.nome) + '</a>') + '</p>' +
          (este ? '<p class="cj-var" data-cj-var></p>' : '') +
          '<p class="cj-preco" data-cj-preco="' + x.id + '"></p></div></li>';
    }).join('') + '</ul>' +
    '<div class="cj-resumo">' +
      '<p class="cj-de" data-cj-de></p>' +
      '<p class="cj-total-rot" data-cj-rot></p>' +
      '<p class="cj-total" data-cj-total></p>' +
      '<p class="cj-economia" data-cj-economia></p>' +
      '<p class="muted small" data-cj-cond></p>' +
      '<button class="btn btn-escuro btn-bloco" type="button" data-cj-add></button>' +
      '<p class="sr-only" aria-live="polite" data-cj-status></p>' +
    '</div></div>';

  function atualizaKit(anuncia) {
    var marcados = $$('[data-cj]', cj).filter(function (c) { return c.checked; }).map(function (c) { return CI.byId(c.getAttribute('data-cj')); });
    var comPrincipal = marcados.indexOf(p) > -1, n = marcados.length;
    var preco = function (x) { return x !== p && comPrincipal ? precoKit(x) : x.preco; };
    var de = marcados.reduce(function (s, x) { return s + x.preco; }, 0);
    var total = Math.round(marcados.reduce(function (s, x) { return s + preco(x); }, 0) * 100) / 100;
    var eco = Math.round((de - total) * 100) / 100;
    $('[data-cj-var]', cj).textContent = [st.cor, st.tam].filter(Boolean).join(', ');
    kit.forEach(function (x, i) {
      var dentro = marcados.indexOf(x) > -1;
      $('[data-cj-item="' + x.id + '"]', cj).classList.toggle('fora', !dentro);
      $('[data-cj-preco="' + x.id + '"]', cj).innerHTML = i > 0 && comPrincipal
        ? '<s><span class="sr-only">De </span>' + CI.money(x.preco) + '</s><strong><span class="sr-only">por </span>' + CI.money(precoKit(x)) + '</strong><span class="cj-off">−' + pctKit + '%</span>'
        : '<strong>' + CI.money(x.preco) + '</strong>';
    });
    var desc = $('[data-cj-de]', cj);
    desc.hidden = !eco;
    desc.innerHTML = '<span>Preço das ' + n + ' peças separadas</span><s>' + CI.money(de) + '</s>';
    $('[data-cj-rot]', cj).textContent = n > 1 ? 'Comprando junto' : n === 1 ? 'Preço' : 'Nenhuma peça escolhida';
    $('[data-cj-total]', cj).textContent = CI.money(total);
    var ecoEl = $('[data-cj-economia]', cj);
    ecoEl.classList.toggle('aviso', !eco);
    ecoEl.textContent = eco ? 'Você economiza ' + CI.money(eco) : (n && !comPrincipal ? 'O desconto de ' + pctKit + '% vale ao levar junto com ' + p.nome + '.' : '');
    ecoEl.hidden = !ecoEl.textContent;
    var cond = $('[data-cj-cond]', cj);
    cond.textContent = n ? 'ou 10x de ' + CI.money(CI.parcela(total)) + ' sem juros, ou ' + CI.money(CI.pix(total)) + ' no Pix' : 'Marque as peças que quer levar.';
    var add = $('[data-cj-add]', cj);
    add.disabled = !n;
    add.textContent = n > 1 ? 'Adicionar as ' + n + ' ao carrinho' : 'Adicionar ao carrinho';
    if (anuncia) $('[data-cj-status]', cj).textContent = n ? 'Conjunto com ' + (n === 1 ? '1 peça' : n + ' peças') + ': ' + CI.money(total) + (eco ? ', economia de ' + CI.money(eco) : '') + '.' : 'Nenhuma peça escolhida.';
  }
  cj.addEventListener('change', function (e) { if (e.target.matches('[data-cj]')) atualizaKit(true); });
  $('[data-cj-add]', cj).addEventListener('click', function () {
    var marcados = $$('[data-cj]', cj).filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-cj'); });
    var comPrincipal = marcados.indexOf(p.id) > -1;
    marcados.forEach(function (id) {
      if (id === p.id) Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: 1 });
      else Cart.add(id, comPrincipal ? { kitDe: p.id, kitPct: pctKit } : {});
    });
    UI.openCart();
  });
  atualizaKit(false);

  /* ---------- descrição e sanfonas ---------- */
  $('[data-descricao]').textContent = p.descricao;

  // fotos ambientadas em grade de 2 (na loja real, imagens inseridas na descrição do produto)
  var amb2 = (p.ambientadas || []).concat(p.imgs.slice(1)).slice(0, 2);
  $('[data-ambientadas]').innerHTML = amb2.map(function (fid, i) {
    return '<figure><img src="' + CI.img(fid, 700, 875) + '" alt="' + esc(p.nome) + (i ? ', detalhe' : ' em um ambiente decorado') + '" loading="lazy" width="700" height="875"></figure>';
  }).join('');

  var d = p.dimensoes;
  // a qual tamanho as medidas pertencem: o informado em dimensoes.tam (tamanhos sem número, como "6 lugares")
  // ou o que tem a largura cadastrada (2,60 m → 260 cm; 60 × 80 cm → 60 cm)
  var tamMedidas = d.tam || (p.tamanhos || []).filter(function (t) {
    var n = parseFloat(t.replace(',', '.')); if (/ m$/.test(t)) n = Math.round(n * 100);
    return n === d.l;
  })[0];
  var sanfonas = [
    ['Medidas', desenho(d) +
      '<dl class="medidas"><div><dt>Largura</dt><dd>' + d.l + ' cm</dd></div><div><dt>Profundidade</dt><dd>' + d.p + ' cm</dd></div><div><dt>Altura</dt><dd>' + d.a + ' cm</dd></div></dl>' +
      (p.tamanhos ? '<p class="muted small">' + (tamMedidas ? 'Medidas do tamanho ' + esc(tamMedidas) + '. Os outros tamanhos mudam a largura.' : 'Medidas de referência. Elas mudam conforme o tamanho escolhido.') + '</p>' : '')],
    ['Material e acabamento', '<p>' + esc(p.material) + '. Acabamentos disponíveis: ' + p.cores.map(function (c) { return esc(c.nome.toLowerCase()); }).join(', ') + '.</p>' +
      '<p>Para limpar, use um pano macio e seco. Evite sol direto por longos períodos para preservar a cor do tecido e da madeira.</p>'],
    ['Entrega e montagem', '<p>No DF, a entrega é feita pela nossa equipe, que monta a peça no local. Para outros estados, enviamos por transportadora parceira, em embalagem reforçada.</p>' +
      '<p>Se preferir, retire na loja em Vicente Pires. Avisamos pelo WhatsApp quando estiver pronto.</p>'],
    ['Trocas e garantia', '<p>Você tem 7 dias depois do recebimento para desistir da compra. Peças da nossa fábrica têm 1 ano de garantia contra defeitos de fabricação.</p>']
  ];
  $('[data-sanfonas]').innerHTML = sanfonas.map(function (s, i) {
    return '<details class="sanfona"' + (i === 0 ? ' open' : '') + '><summary>' + s[0] + '<span class="sanfona-ic" aria-hidden="true"></span></summary><div class="sanfona-corpo">' + s[1] + '</div></details>';
  }).join('');

  // desenho técnico: frente e lateral na mesma escala (ou vista de cima, para peças planas)
  function desenho(d) {
    var W = 440, H, pad = 40, gap = 60;
    var cota = function (x1, y1, x2, y2, txt, vert) {
      var t = vert
        ? '<text x="' + (x1 - 10) + '" y="' + ((y1 + y2) / 2) + '" transform="rotate(-90 ' + (x1 - 10) + ' ' + ((y1 + y2) / 2) + ')" text-anchor="middle">' + txt + '</text>'
        : '<text x="' + ((x1 + x2) / 2) + '" y="' + (y1 + 18) + '" text-anchor="middle">' + txt + '</text>';
      var tick = vert
        ? '<path d="M' + (x1 - 4) + ' ' + y1 + 'h8M' + (x1 - 4) + ' ' + y2 + 'h8"/>'
        : '<path d="M' + x1 + ' ' + (y1 - 4) + 'v8M' + x2 + ' ' + (y1 - 4) + 'v8"/>';
      return '<g class="cota"><path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>' + tick + t + '</g>';
    };
    var vista = function (x, y, w, h, nome) { return '<text class="vista" x="' + x + '" y="' + (y - 10) + '">' + nome + '</text><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>'; };
    var svg, Hmax = 220;
    if (d.a < 5) {
      var k1 = Math.min((W - pad * 2) / d.l, (Hmax - pad * 2) / d.p);
      var w1 = d.l * k1, h1 = d.p * k1, x0 = (W - w1) / 2, y0 = pad;
      H = h1 + pad * 2;
      svg = vista(x0, y0, w1, h1, 'Vista de cima') + cota(x0, y0 + h1 + 14, x0 + w1, y0 + h1 + 14, d.l + ' cm') + cota(x0 - 14, y0, x0 - 14, y0 + h1, d.p + ' cm', true);
    } else {
      var k = Math.min((W - pad * 2 - gap) / (d.l + d.p), (Hmax - pad * 2) / d.a);
      var fl = Math.max(d.l * k, 4), lp = Math.max(d.p * k, 4), fa = Math.max(d.a * k, 4);
      H = fa + pad * 2;
      var chao = H - pad, xa = pad, xb = pad + fl + gap;
      svg = vista(xa, chao - fa, fl, fa, 'Frente') + cota(xa, chao + 14, xa + fl, chao + 14, d.l + ' cm') + cota(xa - 14, chao - fa, xa - 14, chao, d.a + ' cm', true) +
        vista(xb, chao - fa, lp, fa, 'Lateral') + cota(xb, chao + 14, xb + lp, chao + 14, d.p + ' cm');
    }
    return '<svg class="desenho" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Desenho com as medidas: ' + d.l + ' cm de largura, ' + d.p + ' cm de profundidade e ' + d.a + ' cm de altura">' + svg + '</svg>';
  }

  /* ---------- inspiração: o ambiente da peça ---------- */
  var amb = CI.ambientes.filter(function (a) { return a.slug === p.ambientes[0]; })[0] || CI.ambientes[0];
  $('[data-inspira]').href = 'ambientes.html#' + amb.slug;
  var iimg = $('[data-inspira-img]'); iimg.src = CI.img(amb.img, 1000, 1250); iimg.alt = amb.nome + ' decorada pela Casa Interiores';
  $('[data-inspira-tit]').textContent = amb.nome;
  $('[data-inspira-desc]').textContent = amb.texto + ' Veja as peças que montam este ambiente.';

  /* ---------- complete o ambiente: mesmo ambiente, de preferência outra categoria ----------
     (sem repetir as peças que já aparecem no compre junto) */
  var livre = function (x) { return x.id !== p.id && kitIds.indexOf(x.id) < 0; };
  var cand = CI.products.filter(function (x) { return livre(x) && x.ambientes.some(function (a) { return p.ambientes.indexOf(a) > -1; }); })
    .sort(function (a, b) { return (a.categoria === p.categoria) - (b.categoria === p.categoria); })
    .concat(CI.products.filter(livre));
  var rel = [], vistas = {};
  cand.forEach(function (x) { if (rel.length < 4 && !vistas[x.categoria]) { vistas[x.categoria] = 1; rel.push(x); } }); // uma por categoria
  cand.forEach(function (x) { if (rel.length < 4 && rel.indexOf(x) < 0) rel.push(x); });
  $('[data-relacionados]').innerHTML = rel.map(UI.productCard).join('');

  /* ---------- barra fixa de compra no celular ---------- */
  var barra = $('[data-barra-compra]'), principal = $('.compra [data-comprar]');
  $('[data-barra-nome]').textContent = p.nome;
  $('[data-barra-preco]').textContent = CI.money(p.preco);
  // checa na rolagem (e não com IntersectionObserver) para não falhar quando a rolagem pula o botão de uma vez
  var mostrando = false, pedido = false;
  function confereBarra() {
    pedido = false;
    var mostra = principal.getBoundingClientRect().bottom < 0;
    if (mostra === mostrando) return;
    mostrando = mostra;
    barra.classList.toggle('visivel', mostra);
    barra.setAttribute('aria-hidden', !mostra);
    barra.querySelector('button').tabIndex = mostra ? 0 : -1;
    document.body.classList.toggle('com-barra', mostra);
  }
  window.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(confereBarra); } }, { passive: true });
  confereBarra();
});
