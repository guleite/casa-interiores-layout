/* Carrinho — itens, frete por CEP, cupom e total.
   Simula a página de carrinho nativa da Nuvemshop; "Finalizar compra" leva ao checkout nativo. */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, Cart = window.Cart, $ = UI.$, esc = UI.esc;
  var CUPONS = { BEMVINDO5: 0.05 };
  var st = { cep: '', freteNome: null, cupom: null };

  var cep = $('#cp-cep'), cepErro = $('[data-cp-cep-erro]'), opcoesBox = $('[data-cp-opcoes]');
  var cupomIn = $('#cp-cupom'), cupomMsg = $('[data-cp-cupom-msg]');

  try { var salvo = localStorage.getItem('ci-cep'); if (salvo && !CI.frete(salvo, 0).erro) { cep.value = salvo; st.cep = salvo; } } catch (e) {}

  function render() {
    // guarda o foco nos botões +/− (a lista é redesenhada)
    var ativo = document.activeElement, foco = null;
    if (ativo && ativo.closest && ativo.closest('[data-cp-itens]') && ativo.hasAttribute('data-qtd')) foco = '[data-qtd="' + ativo.getAttribute('data-qtd') + '"][data-i="' + ativo.getAttribute('data-i') + '"]';

    var items = Cart.items(), sub = Cart.subtotal(), n = Cart.count();
    $('[data-cp-n]').textContent = n ? '(' + n + (n === 1 ? ' item)' : ' itens)') : '';
    $('[data-cp-vazio]').hidden = !!items.length;
    $('[data-cp-cheio]').hidden = !items.length;
    sugestoes();
    if (!items.length) return;

    $('[data-cp-barra]').innerHTML = UI.freteBar(sub);
    $('[data-cp-itens]').innerHTML = items.map(function (it, i) { return UI.linhaItem(it, i, true); }).join('');
    if (foco) { var b = $('[data-cp-itens] ' + foco); if (b) b.focus(); }

    var desc = st.cupom ? Math.round(sub * CUPONS[st.cupom] * 100) / 100 : 0;
    var frete = null, r = st.cep ? CI.frete(st.cep, sub) : null;
    if (r && !r.erro) {
      var sel = r.opcoes.filter(function (o) { return o.nome === st.freteNome; })[0];
      if (!sel) { // padrão: a entrega (sem ser retirada) mais barata
        sel = r.opcoes.filter(function (o) { return !/^Retirar/.test(o.nome); }).sort(function (a, b) { return a.valor - b.valor; })[0];
        st.freteNome = sel.nome;
      }
      frete = sel.valor;
      opcoesBox.hidden = false;
      opcoesBox.innerHTML = '<legend class="sr-only">Escolha a entrega</legend>' + r.opcoes.map(function (o) {
        return '<label class="f-op frete-op"><input type="radio" name="cp-frete" value="' + esc(o.nome) + '"' + (o.nome === st.freteNome ? ' checked' : '') + '>' +
          '<span><strong>' + esc(o.nome) + '</strong><small>' + esc(o.prazo) + '</small></span><b' + (o.valor ? '' : ' class="gratis"') + '>' + (o.valor ? CI.money(o.valor) : 'Grátis') + '</b></label>';
      }).join('');
    } else { opcoesBox.hidden = true; opcoesBox.innerHTML = ''; }

    var total = sub - desc + (frete || 0);
    $('[data-r-sub]').textContent = CI.money(sub);
    $('[data-r-desc-linha]').hidden = !desc;
    $('[data-r-desc]').textContent = '− ' + CI.money(desc);
    $('[data-r-frete]').textContent = frete === null ? 'Calcule abaixo' : (frete ? CI.money(frete) : 'Grátis');
    $('[data-r-total]').textContent = CI.money(total);
    $('[data-r-cond]').textContent = 'ou ' + CI.money(CI.pix(sub - desc) + (frete || 0)) + ' no Pix, ou 10x de ' + CI.money(CI.parcela(total)) + ' sem juros no cartão';
  }

  function sugestoes() {
    var noCarrinho = Cart.items().map(function (it) { return it.id; });
    var lista = CI.products.filter(function (p) { return p.preco <= 1000 && noCarrinho.indexOf(p.id) < 0; }).slice(0, 4);
    $('[data-cp-sugestoes-sec]').hidden = !lista.length;
    $('[data-cp-sugestoes]').innerHTML = lista.map(UI.productCard).join('');
  }

  /* ---------- frete ---------- */
  cep.addEventListener('input', function () {
    var d = cep.value.replace(/\D/g, '').slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  });
  $('[data-cp-frete]').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = CI.frete(cep.value, Cart.subtotal());
    if (r.erro) {
      cepErro.textContent = r.erro; cepErro.hidden = false;
      cep.classList.add('erro'); cep.setAttribute('aria-invalid', 'true'); cep.focus();
      st.cep = ''; st.freteNome = null; render();
      return;
    }
    cepErro.hidden = true; cep.classList.remove('erro'); cep.removeAttribute('aria-invalid');
    st.cep = cep.value; st.freteNome = null;
    try { localStorage.setItem('ci-cep', cep.value); } catch (e2) {}
    render();
  });
  opcoesBox.addEventListener('change', function (e) {
    if (e.target.name !== 'cp-frete') return;
    st.freteNome = e.target.value;
    render();
    var marcado = opcoesBox.querySelector('input:checked'); if (marcado) marcado.focus();
  });

  /* ---------- cupom ---------- */
  $('[data-cp-cupom]').addEventListener('submit', function (e) {
    e.preventDefault();
    var cod = cupomIn.value.trim().toUpperCase();
    cupomMsg.hidden = false;
    if (CUPONS[cod]) {
      st.cupom = cod;
      cupomMsg.className = 'small msg-ok';
      cupomMsg.textContent = 'Cupom ' + cod + ' aplicado: ' + Math.round(CUPONS[cod] * 100) + '% de desconto nos produtos.';
      cupomIn.classList.remove('erro'); cupomIn.removeAttribute('aria-invalid');
    } else {
      st.cupom = null;
      cupomMsg.className = 'small msg-erro';
      cupomMsg.textContent = cod ? 'Cupom inválido. Confira se o código está igual ao do e-mail.' : 'Digite o código do cupom.';
      cupomIn.classList.add('erro'); cupomIn.setAttribute('aria-invalid', 'true'); cupomIn.focus();
    }
    render();
  });

  Cart.onChange(render);
  render();
});
