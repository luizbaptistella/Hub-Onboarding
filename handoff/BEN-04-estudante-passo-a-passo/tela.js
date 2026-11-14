// BEN-04 · Estudante · passo a passo (carteirinha digital).
// Resumo das 3 etapas antes de começar. Figma 2643:32421.
// O passo a passo da carteirinha física (2643:32332, com selfie) entrou no Figma por engano e saiu do fluxo.
// A lista de passos é peça local (.ben-passos), reconstruída pixel a pixel do Figma (2643:32429): ilustração 168x140 com fundo #f0f4ef
// recortada como no Figma (img/passo-*.png), selo verde de 24 px com o número (o StepNumber do DS é cinza e tem outro tamanho) e texto ao lado.
// O upload aceita só PDF oficial, baixado das plataformas do governo; os textos de "foto" do Figma viraram "PDF" (proposta do hub).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var img = function (n) { return BASE + "img/" + n; };

  var PASSOS = [
    ["Clique em “Fazer upload do documento”.", "Você nos enviará o PDF oficial da sua carteirinha de estudante digital."],
    ["Selecione sua carteirinha digital", "Selecione o PDF da sua carteirinha de estudante salvo em seu celular."],
    ["Envie sua carteirinha", "O arquivo deve conter seus dados estudantis e o QR Code."]
  ];

  function Passo(p, i) {
    var n = i + 1;
    return h("li", { key: n, className: "ben-passo ben-passo-" + n },
      h("span", { className: "ben-passo-art", "aria-hidden": "true" },
        h("span", { className: "ben-passo-box" }, h("img", { src: img("passo-" + n + ".png"), alt: "" })),
        h("span", { className: "ben-passo-num" }, n)),
      h("span", { className: "ben-passo-text" },
        h("span", { className: "ben-passo-title" }, h("span", { className: "po-sr-only" }, "Passo " + n + ": "), p[0]),
        h("span", { className: "ben-passo-desc" }, p[1])));
  }

  function Screen() {
    return B.Page({
      header: "Validação estudantil", fill: true,
      title: "Valide sua carteirinha em 3 passos",
      subtitle: "É rápido e simples. Tenha seu benefício de meia-entrada pronto em minutos.",
      children: h("ol", { className: "ben-passos" }, PASSOS.map(Passo)),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: B.nav("BEN-19-upload-tutorial", "carteirinha-digital") }, "Continuar")
    });
  }

  window.Ben["BEN-04"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
