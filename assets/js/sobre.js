/* Sobre e contato — imagens, ícones e validação do formulário de contato
   (na loja real, o formulário nativo da página de contato da Nuvemshop). */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, I = UI.icons;

  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });
  $$('[data-icone]').forEach(function (el) { el.innerHTML = I[el.getAttribute('data-icone')] || ''; });

  var form = $('[data-contato]');
  var regras = [
    ['ct-nome', function (v) { return v ? '' : 'Digite seu nome.'; }],
    ['ct-email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Digite um e-mail válido, como nome@email.com.'; }],
    ['ct-msg', function (v) { return v.length >= 10 ? '' : 'Escreva sua mensagem, com pelo menos 10 caracteres.'; }]
  ];
  function confere(id, regra) {
    var campo = document.getElementById(id), erro = document.getElementById(id + '-erro');
    var msg = regra(campo.value.trim());
    erro.textContent = msg; erro.hidden = !msg;
    campo.classList.toggle('erro', !!msg);
    if (msg) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var primeiro = null;
    regras.forEach(function (r) { if (!confere(r[0], r[1]) && !primeiro) primeiro = document.getElementById(r[0]); });
    if (primeiro) { primeiro.focus(); return; }
    form.reset();
    UI.toast('Mensagem enviada. Respondemos em até 1 dia útil.');
  });
  // depois do primeiro erro, o campo é revisto ao sair dele
  regras.forEach(function (r) {
    document.getElementById(r[0]).addEventListener('blur', function () {
      if (this.classList.contains('erro')) confere(r[0], r[1]);
    });
  });
});
