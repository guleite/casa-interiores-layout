/* Produto — avaliações dos clientes: resumo com nota média, filtros, lista e formulário para avaliar.
   Na loja real: app de avaliações da Loja de Aplicativos Nuvemshop, que pede a avaliação depois da entrega.
   Aqui, as avaliações são ILUSTRATIVAS: montadas a partir dos textos de exemplo abaixo, sempre iguais para o mesmo produto. */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, esc = UI.esc, I = UI.icons;
  var box = $('[data-avaliacoes]'); if (!box) return;
  var p = CI.byId(new URLSearchParams(location.search).get('id')) || CI.byId('sofa-ipe');

  /* ---------- textos de exemplo: [nota, título, texto] ---------- */
  var TEXTOS = {
    sofas: [
      [5, 'Conforto de verdade', 'O assento é fundo na medida certa e o encosto segura bem as costas. Já passamos tardes inteiras vendo filme nele.'],
      [5, 'Chegou na medida combinada', 'Pedimos sob medida para caber entre a janela e a porta. Chegou com a largura exata e a equipe montou tudo.'],
      [5, 'Tecido lindo pessoalmente', 'Fui à loja tocar os tecidos antes de decidir. A cor ao vivo é ainda mais bonita do que nas fotos.'],
      [4, 'Ótimo sofá, prazo apertado', 'O sofá é ótimo, mas a fabricação levou alguns dias além do previsto. Avisaram pelo WhatsApp e cumpriram a nova data.'],
      [5, 'Montagem impecável', 'Os montadores chegaram no horário, protegeram o piso e levaram as embalagens embora.'],
      [4, 'Confira as medidas', 'Ficou lindo, mas ocupa mais espaço na sala do que eu imaginava. Vale medir com calma antes.'],
      [5, 'Estrutura firme', 'Comparei com sofás de outras lojas e a estrutura de madeira faz diferença. Firme e sem rangidos.'],
      [3, 'Bom, mas a cor variou', 'O sofá é confortável, mas o tecido veio um pouco mais claro do que a amostra da loja. Ofereceram a troca da capa.'],
      [5, 'Ajuda para escolher', 'A consultora mandou fotos de outras cores do tecido pelo WhatsApp. Facilitou muito a escolha.']
    ],
    poltronas: [
      [5, 'Virou o lugar favorito da casa', 'Coloquei a {peca} perto da janela e agora todo mundo disputa o lugar.'],
      [5, 'Confortável e firme', 'Assento firme sem ser duro. Dá para ficar sentado bastante tempo sem cansar.'],
      [5, 'Acabamento caprichado', 'A madeira é bem lixada, sem farpas, e o tecido veio sem nenhum fio puxado.'],
      [4, 'Linda, mas demorou um pouco', 'A {peca} é linda, mas chegou alguns dias depois do previsto. Avisaram antes pelo WhatsApp.'],
      [5, 'Combina com tudo', 'Comprei pensando em um lugar, mas ela funciona bem em qualquer canto da casa.'],
      [4, 'Boa compra', 'Gostei bastante. O assento é um pouco mais alto do que eu esperava, mas logo acostumei.'],
      [5, 'Chegou sem nenhum arranhão', 'Veio muito bem embalada e protegida nos cantos. Montagem simples.']
    ],
    mesas: [
      [5, 'Madeira linda', 'Os veios da madeira são ainda mais bonitos pessoalmente. Dá para ver o cuidado no acabamento.'],
      [5, 'Montada e nivelada', 'A equipe montou, conferiu o nível e ainda deu dicas de como limpar a madeira.'],
      [4, 'Bonita, pede cuidado', 'A peça é linda, mas marca se apoiar copo gelado direto na madeira. Com porta-copos, tudo certo.'],
      [5, 'Medida certa', 'O desenho com as medidas na página ajudou muito. Medi o espaço em casa e encaixou perfeitamente.'],
      [5, 'Sólida de verdade', 'Pesada e firme, nada balança. Dá para sentir que vai durar muitos anos.'],
      [3, 'Chegou com um risco', 'Veio com um pequeno risco na lateral. A loja mandou alguém retocar em dois dias e ficou como nova.'],
      [5, 'Todo mundo pergunta', 'Toda visita pergunta onde comprei. Combinou com os móveis que já tínhamos.']
    ],
    iluminacao: [
      [5, 'Luz aconchegante', 'A luz fica quente e suave, perfeita para o fim do dia. Mudou o clima do ambiente.'],
      [5, 'Decora até apagada', 'Mesmo desligada, ela é uma peça bonita. Fica linda no canto da sala.'],
      [4, 'Linda, lâmpada à parte', 'Gostei muito. Só não vem com lâmpada, então vale comprar uma de luz quente junto.'],
      [5, 'Bem embalada', 'Veio protegida peça por peça. A montagem levou poucos minutos.'],
      [5, 'Acabamento artesanal', 'Dá para ver que é feita à mão. Cada detalhe é único.'],
      [4, 'Cabo poderia ser maior', 'A peça é linda, mas precisei de uma extensão para alcançar a tomada.']
    ],
    tapetes: [
      [5, 'Textura linda', 'A fibra natural tem uma textura muito bonita e deixou a sala mais aconchegante.'],
      [4, 'Solta fibra no começo', 'Nas primeiras semanas soltou algumas fibras, depois parou. É normal em material natural.'],
      [5, 'Tamanho perfeito', 'Ficou exatamente do tamanho que eu imaginava embaixo da mesa de centro.'],
      [5, 'Fácil de cuidar', 'Aspirador uma vez por semana e pronto. Continua bonito depois de meses.'],
      [5, 'Combinou com o sofá', 'A consultora sugeriu esse tapete para o nosso sofá e acertou em cheio.']
    ],
    cortinas: [
      [5, 'Caimento lindo', 'O linho cai de um jeito muito bonito e deixa entrar uma luz suave.'],
      [5, 'Serviu certinho', 'Seguimos a tabela de medidas e serviu certinho na janela. A instalação foi rápida.'],
      [4, 'Amassa um pouco', 'Linho amassa, isso já era esperado. Depois de passar a vapor fica perfeita.'],
      [5, 'Mudou o quarto', 'Deixou o quarto mais claro e aconchegante ao mesmo tempo.'],
      [4, 'Não escurece totalmente', 'Ótima para a sala. No quarto, precisei colocar um blecaute por trás.']
    ],
    decoracao: [
      [5, 'Lindo pessoalmente', 'As cores são ainda mais bonitas do que na foto. Deu vida à sala.'],
      [5, 'Presente certeiro', 'Comprei para presentear e a pessoa amou. Veio muito bem embalado.'],
      [4, 'Tom um pouco diferente', 'Gostei, mas o tom é um pouco mais escuro do que parecia na tela.'],
      [5, 'Feito com cuidado', 'Dá para ver que tem trabalho manual. Cada detalhe é único.'],
      [5, 'Era o que faltava', 'Com essa compra, a sala finalmente ficou com cara de pronta.'],
      [5, 'Chegou rápido', 'Chegou antes do prazo e bem protegido.']
    ],
    geral: [
      [5, 'Atendimento atencioso', 'Tirei todas as dúvidas pelo WhatsApp antes de comprar. Responderam rápido e mandaram mais fotos da peça.'],
      [5, 'Segunda compra na loja', 'Já é a segunda vez que compro na Casa Interiores. A qualidade e o atendimento continuam ótimos.'],
      [4, 'Gostei bastante', 'Produto bonito e bem acabado. Só achei que o prazo de entrega poderia ser um pouco menor.'],
      [5, 'Igual às fotos', 'Chegou exatamente como nas fotos do site. Bem embalado e sem nenhum defeito.']
    ]
  };
  var PESSOAS = [
    ['Juliana C.', 'Asa Norte, DF'], ['Ricardo T.', 'Lago Sul, DF'], ['Camila F.', 'Noroeste, DF'], ['Bruno A.', 'Taguatinga, DF'],
    ['Patrícia N.', 'Sudoeste, DF'], ['Gustavo O.', 'Guará, DF'], ['Fernanda V.', 'Asa Sul, DF'], ['Leonardo P.', 'Vicente Pires, DF'],
    ['Beatriz G.', 'Jardim Botânico, DF'], ['Thiago M.', 'Águas Claras, DF'], ['Larissa B.', 'Lago Norte, DF'], ['Eduardo K.', 'Goiânia, GO'],
    ['Renata D.', 'Park Way, DF'], ['Marcelo H.', 'Sobradinho, DF'], ['Isabela Q.', 'Cruzeiro, DF'], ['André Z.', 'Octogonal, DF']
  ];

  /* ---------- sorteio com semente: o mesmo produto mostra sempre as mesmas avaliações ---------- */
  var s = 2166136261;
  for (var c = 0; c < p.id.length; c++) { s ^= p.id.charCodeAt(c); s = Math.imul(s, 16777619); }
  function rnd() {
    s = s + 0x6D2B79F5 | 0;
    var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function um(a) { return a[Math.floor(rnd() * a.length)]; }

  var chave = p.sub === 'cortinas' ? 'cortinas' : p.categoria;
  var peca = p.nome.split(' ')[0].toLowerCase(); // "poltrona" ou "cadeira"
  var base = embaralha((TEXTOS[chave] || []).concat(TEXTOS.geral));
  var n = Math.min(base.length, 6 + Math.floor(rnd() * 6));
  var pessoas = embaralha(PESSOAS);
  var fotos = (p.ambientadas || []).concat(p.imgs.slice(1));
  var dias = [];
  for (var d = 0; d < n; d++) dias.push(4 + Math.floor(rnd() * 300));
  dias.sort(function (a, b) { return a - b; });
  var avs = base.slice(0, n).map(function (t, i) {
    return {
      nota: t[0], tit: t[1], txt: t[2].replace('{peca}', peca), nome: pessoas[i][0], local: pessoas[i][1],
      data: new Date(Date.now() - dias[i] * 864e5), util: Math.floor(rnd() * rnd() * 14),
      cor: um(p.cores).nome, tam: p.tamanhos ? um(p.tamanhos) : null, foto: null, ordem: i
    };
  });
  // até duas pessoas enviaram foto da peça em casa
  avs.filter(function (a) { return a.nota >= 4; }).slice(1, 3).forEach(function (a, i) { if (fotos[i]) a.foto = fotos[i]; });

  /* ---------- resumo ---------- */
  var total = avs.length;
  var media = avs.reduce(function (m, a) { return m + a.nota; }, 0) / total;
  var mediaTxt = (Math.round(media * 10) / 10).toFixed(1).replace('.', ',');
  var dist = [5, 4, 3, 2, 1].map(function (k) { return { k: k, q: avs.filter(function (a) { return a.nota === k; }).length }; });
  var recomendam = Math.round(avs.filter(function (a) { return a.nota >= 4; }).length / total * 100);
  var comFoto = avs.filter(function (a) { return a.foto; }).length;
  var plural = function (q, um, varios) { return q + ' ' + (q === 1 ? um : varios); };

  function estrelas(nota) {
    var h = '';
    for (var i = 1; i <= 5; i++) h += i <= nota ? I.estrela : I.estrela.replace('<svg ', '<svg class="vazia" ');
    return '<span class="estrelas" role="img" aria-label="' + nota + ' de 5 estrelas">' + h + '</span>';
  }
  // estrelas com preenchimento parcial, para a nota média
  function estrelasMedia(cls) {
    var cinco = new Array(6).join(I.estrela);
    return '<span class="estrelas-media ' + (cls || '') + '" role="img" aria-label="Nota média ' + mediaTxt + ' de 5">' +
      '<span class="vazias" aria-hidden="true">' + cinco + '</span><span class="cheias" aria-hidden="true" style="width:' + (media / 5 * 100).toFixed(1) + '%">' + cinco + '</span></span>';
  }

  // linha logo abaixo do nome do produto
  var topo = $('[data-aval-topo]');
  if (topo) topo.innerHTML = estrelasMedia() + '<a href="#avaliacoes"><b>' + mediaTxt + '</b> de 5 (' + plural(total, 'avaliação', 'avaliações') + ')</a>';

  var ESTRELA_INPUT = I.estrela.replace('width="14" height="14"', 'width="28" height="28"');
  box.innerHTML =
    '<div class="aval-resumo">' +
      '<h2 class="h-sec">Avaliações dos clientes</h2>' +
      '<div class="aval-media"><strong>' + mediaTxt + '</strong><div>' + estrelasMedia('grande') + '<p class="muted small">' + plural(total, 'avaliação', 'avaliações') + '</p></div></div>' +
      '<ul class="aval-barras">' + dist.map(function (x) {
        return '<li><button type="button" class="aval-barra" data-filtro="' + x.k + '" aria-pressed="false"' + (x.q ? '' : ' disabled') + ' aria-label="Mostrar só as avaliações de ' + plural(x.k, 'estrela', 'estrelas') + ' (' + x.q + ')">' +
          '<span class="aval-barra-rot">' + x.k + I.estrela + '</span><span class="aval-trilho"><i style="width:' + (x.q / total * 100) + '%"></i></span><span class="aval-barra-q">' + x.q + '</span></button></li>';
      }).join('') + '</ul>' +
      '<p class="aval-recomenda"><b>' + recomendam + '%</b> das pessoas recomendam este produto</p>' +
      '<button class="btn btn-linha" type="button" data-aval-escrever aria-expanded="false" aria-controls="aval-form">Escrever uma avaliação</button>' +
      '<form class="aval-form" id="aval-form" data-aval-form hidden novalidate>' +
        '<fieldset class="aval-campo-nota"><legend>Sua nota</legend><div class="aval-nota-input" data-nota-input>' +
          [1, 2, 3, 4, 5].map(function (k) {
            return '<input class="sr-only" type="radio" name="nota" id="nota-' + k + '" value="' + k + '"><label for="nota-' + k + '" data-k="' + k + '" title="' + plural(k, 'estrela', 'estrelas') + '">' + ESTRELA_INPUT + '<span class="sr-only">' + plural(k, 'estrela', 'estrelas') + '</span></label>';
          }).join('') +
        '</div></fieldset>' +
        '<p class="msg-erro" id="erro-nota" data-erro="nota" hidden>Escolha uma nota de 1 a 5 estrelas.</p>' +
        '<label class="aval-rot" for="aval-titulo">Título <span class="muted">(opcional)</span></label>' +
        '<input class="campo" id="aval-titulo" name="titulo" maxlength="80" placeholder="Resuma em poucas palavras">' +
        '<label class="aval-rot" for="aval-texto">Sua avaliação</label>' +
        '<textarea class="campo" id="aval-texto" name="texto" rows="4" aria-describedby="erro-texto" placeholder="Conte como foi a compra, a entrega e o uso da peça"></textarea>' +
        '<p class="msg-erro" id="erro-texto" data-erro="texto" hidden>Escreva pelo menos 10 caracteres sobre a sua experiência.</p>' +
        '<label class="aval-rot" for="aval-nome">Seu nome</label>' +
        '<input class="campo" id="aval-nome" name="nome" autocomplete="given-name" aria-describedby="erro-nome">' +
        '<p class="msg-erro" id="erro-nome" data-erro="nome" hidden>Informe o seu nome.</p>' +
        '<button class="btn btn-escuro" type="submit">Enviar avaliação</button>' +
      '</form>' +
      '<p class="aval-obrigado" data-aval-obrigado tabindex="-1" hidden></p>' +
    '</div>' +
    '<div class="aval-col">' +
      '<div class="aval-ferramentas">' +
        '<div class="aval-chips" role="group" aria-label="Filtrar avaliações">' +
          '<button class="chip" type="button" data-filtro="todas" aria-pressed="true">Todas (' + total + ')</button>' +
          (comFoto ? '<button class="chip" type="button" data-filtro="fotos" aria-pressed="false">Com fotos (' + comFoto + ')</button>' : '') +
        '</div>' +
        '<label class="aval-ordem"><span>Ordenar por</span><select class="campo" data-aval-ordem>' +
          '<option value="recentes">Mais recentes</option><option value="maior">Nota mais alta</option><option value="menor">Nota mais baixa</option><option value="uteis">Mais úteis</option>' +
        '</select></label>' +
      '</div>' +
      '<p class="aval-status muted small" data-aval-status aria-live="polite"></p>' +
      '<ul class="aval-lista" data-aval-lista></ul>' +
      '<button class="btn btn-linha" type="button" data-aval-mais>Ver mais avaliações</button>' +
      '<p class="aval-aviso muted small">Avaliações ilustrativas, criadas para esta proposta de layout.</p>' +
    '</div>';

  /* ---------- lista: filtro, ordem e "ver mais" ---------- */
  var st = { filtro: 'todas', ordem: 'recentes', mostrar: 4 }, POR_VEZ = 4;
  var lista = $('[data-aval-lista]', box), status = $('[data-aval-status]', box), mais = $('[data-aval-mais]', box);
  var fmtData = function (dt) { return dt.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }); };
  function filtradas() {
    var r = avs.filter(function (a) {
      if (st.filtro === 'todas') return true;
      if (st.filtro === 'fotos') return !!a.foto;
      return a.nota === +st.filtro;
    });
    var ord = {
      recentes: function (a, b) { return b.data - a.data; },
      maior: function (a, b) { return b.nota - a.nota || b.data - a.data; },
      menor: function (a, b) { return a.nota - b.nota || b.data - a.data; },
      uteis: function (a, b) { return b.util - a.util || b.data - a.data; }
    }[st.ordem];
    return r.sort(ord);
  }
  function item(a) {
    return '<li class="aval" tabindex="-1">' +
      '<div class="aval-topo">' + estrelas(a.nota) + '<time datetime="' + a.data.toISOString().slice(0, 10) + '">' + fmtData(a.data) + '</time></div>' +
      '<h3 class="aval-titulo">' + esc(a.tit) + '</h3><p class="aval-texto">' + esc(a.txt) + '</p>' +
      '<p class="aval-variacao"><span>Acabamento: ' + esc(a.cor) + '</span>' + (a.tam ? '<span>Tamanho: ' + esc(a.tam) + '</span>' : '') + '</p>' +
      (a.foto ? '<img class="aval-foto" src="' + CI.img(a.foto, 240, 300) + '" alt="Foto de ' + esc(a.nome) + ' com a peça em casa" loading="lazy" width="120" height="150">' : '') +
      '<div class="aval-rodape"><p class="aval-autor"><b>' + esc(a.nome) + '</b> ' + esc(a.local) + '</p>' +
      '<button class="aval-util" type="button" data-util="' + a.ordem + '" aria-pressed="' + !!a.marcada + '">Útil (' + a.util + ')</button></div></li>';
  }
  function desenha(focoEm) {
    var r = filtradas(), vis = r.slice(0, st.mostrar);
    lista.innerHTML = vis.map(item).join('');
    mais.hidden = vis.length >= r.length;
    var qual = st.filtro === 'todas' ? '' : st.filtro === 'fotos' ? ' com fotos' : ' de ' + plural(+st.filtro, 'estrela', 'estrelas');
    status.textContent = 'Mostrando ' + vis.length + ' de ' + plural(r.length, 'avaliação', 'avaliações') + qual + '.';
    $$('[data-filtro]', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filtro') === String(st.filtro))); });
    if (focoEm !== undefined && lista.children[focoEm]) lista.children[focoEm].focus();
  }
  box.addEventListener('click', function (e) {
    var f = e.target.closest('[data-filtro]');
    if (f) {
      var v = f.getAttribute('data-filtro');
      // clicar de novo na mesma barra de estrelas volta para todas
      st.filtro = (v === String(st.filtro) && v !== 'todas') ? 'todas' : v;
      st.mostrar = POR_VEZ; desenha(); return;
    }
    if (e.target.closest('[data-aval-mais]')) { var de = st.mostrar; st.mostrar += POR_VEZ; desenha(de); return; }
    var u = e.target.closest('[data-util]');
    if (u) {
      var a = avs[+u.getAttribute('data-util')];
      a.marcada = !a.marcada; a.util += a.marcada ? 1 : -1;
      u.setAttribute('aria-pressed', String(a.marcada)); u.textContent = 'Útil (' + a.util + ')';
    }
  });
  $('[data-aval-ordem]', box).addEventListener('change', function (e) { st.ordem = e.target.value; st.mostrar = POR_VEZ; desenha(); });
  desenha();

  /* ---------- formulário: na loja real, o app guarda e publica depois da moderação ---------- */
  var abrir = $('[data-aval-escrever]', box), form = $('[data-aval-form]', box), obrigado = $('[data-aval-obrigado]', box), notaBox = $('[data-nota-input]', box);
  abrir.addEventListener('click', function () {
    var abre = form.hidden;
    form.hidden = !abre; abrir.setAttribute('aria-expanded', String(abre));
    if (abre) $('#nota-1', form).focus();
  });
  // estrelas do formulário: acendem até a escolhida (e até a apontada pelo mouse)
  function acende(k) { notaBox.setAttribute('data-ver', k || ''); }
  notaBox.addEventListener('change', function (e) { notaBox.setAttribute('data-nota', e.target.value); acende(e.target.value); $('[data-erro="nota"]', form).hidden = true; });
  notaBox.addEventListener('mouseover', function (e) { var l = e.target.closest('label'); if (l) acende(l.getAttribute('data-k')); });
  notaBox.addEventListener('mouseleave', function () { acende(notaBox.getAttribute('data-nota')); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nota = $('input[name="nota"]:checked', form), texto = $('#aval-texto', form), nome = $('#aval-nome', form);
    var erros = [
      [!nota, 'nota', $('#nota-1', form)],
      [texto.value.trim().length < 10, 'texto', texto],
      [!nome.value.trim(), 'nome', nome]
    ];
    var primeiro = null;
    erros.forEach(function (x) {
      $('[data-erro="' + x[1] + '"]', form).hidden = !x[0];
      if (x[1] !== 'nota') { x[2].classList.toggle('erro', x[0]); if (x[0]) x[2].setAttribute('aria-invalid', 'true'); else x[2].removeAttribute('aria-invalid'); }
      if (x[0] && !primeiro) primeiro = x[2];
    });
    if (primeiro) { primeiro.focus(); return; }
    form.hidden = true; abrir.hidden = true;
    obrigado.textContent = 'Obrigado, ' + nome.value.trim().split(' ')[0] + '! Sua avaliação foi enviada e aparece aqui depois que a nossa equipe conferir.';
    obrigado.hidden = false; obrigado.focus();
  });
});
