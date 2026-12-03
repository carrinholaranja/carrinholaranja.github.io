// Monta os botões de 1 clique da Kiwify a partir de window.FUNIL (funil.js).
// O script oficial (upsell.min.js) procura: #kiwify-upsell-<código> com data-upsell-url / data-downsell-url,
// botões #kiwify-upsell-trigger-<código> (aceitar) e #kiwify-upsell-cancel-trigger-<código> (recusar).
// Ele repassa sozinho os parâmetros da compra (token, code_senha…) para a próxima página.
(function () {
  var etapa = document.body.getAttribute("data-etapa");
  var cfg = (window.FUNIL || {})[etapa] || {};
  var codigo = String(cfg.link || "").replace(/[^A-Za-z0-9]/g, "");
  var base = location.origin + location.pathname.replace(/[^/]*$/, "");
  var url = function (p) { return p ? base + p + ".html" : ""; };
  var caixa = document.getElementById("kiwify");
  if (!caixa) return;
  if (!codigo) { // funil ainda não ligado: não quebra a página
    caixa.innerHTML = '<p class="aviso">Oferta em configuração.</p>';
    return;
  }
  caixa.id = "kiwify-upsell-" + codigo;
  caixa.setAttribute("data-upsell-url", url(cfg.aceitar));
  caixa.setAttribute("data-downsell-url", url(cfg.recusar));
  // um botão de cada por página: o script tira o prefixo do id para achar o código da oferta
  var sim = document.querySelector("[data-aceitar]"), nao = document.querySelector("[data-recusar]");
  if (sim) sim.id = "kiwify-upsell-trigger-" + codigo;
  if (nao) nao.id = "kiwify-upsell-cancel-trigger-" + codigo;
  var s = document.createElement("script");
  s.src = "https://kiwify-snippets.netlify.app/upsell/upsell.min.js";
  document.body.appendChild(s);
})();
