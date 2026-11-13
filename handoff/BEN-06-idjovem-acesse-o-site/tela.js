// BEN-06 · ID Jovem · acesse o site.
// Figma 2643:31807 (frame chamado Professor-02, mas o conteúdo é do ID Jovem): instrução para pegar o código no site.
// Tutorial do DS com um passo. A imagem do Figma é um print do site e ainda não foi exportada: usa uma imagem de apoio.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return h("div", { className: "est-device" },
      h(window.Est.StatusBar),
      h(P.Tutorial, {
        label: "Como pegar o código do ID Jovem", title: "Validação de benefício",
        steps: [{ title: "Acesse o site do ID Jovem",
          description: "Entre no site do ID Jovem, faça login com seus dados e copie o código exibido na sua conta.",
          image: B.IMG.passo1, imageAlt: "" }],
        continueLabel: "Continuar", finishLabel: "Continuar",
        onExit: function () {}, onFinish: B.nav("BEN-07-idjovem-codigo", "vazio")
      }));
  }

  window.Ben["BEN-06"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
