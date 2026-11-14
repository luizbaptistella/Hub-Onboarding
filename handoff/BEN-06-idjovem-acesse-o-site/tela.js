// BEN-06 · ID Jovem · como pegar o código no site.
// Tutorial do DS com dois passos, como no Figma (dois pontos no carrossel):
//   1. Figma 2643:31807 (frame chamado Professor-02): "Acesse o site do ID Jovem". Imagem: print do site exportado do Figma (2643:31817),
//      composto no quadro 426/532 do frame (fundo branco com 2% de preto, print em 6,61%/3,96%, 86,38% x 87,97%): img/site-idjovem-tela.png.
//   2. Figma 2643:31860 (frame chamado Professor-03): "Cole o código no campo abaixo." Imagem: o desenho da tela do código com o campo
//      destacado (2643:31870), exportado do Figma: img/codigo-idjovem-tela.png.
// O último passo abre o campo do código (BEN-07). props.passo = etapa inicial (1 ou 2), para o hub mostrar as duas.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");

  var PASSOS = [
    { title: "Acesse o site do ID Jovem",
      description: "Entre no site do ID Jovem, faça login com seus dados e copie o código exibido na sua conta.",
      image: BASE + "img/site-idjovem-tela.png", imageAlt: "Página Validar Carteirinha do site do ID Jovem, com o campo do código" },
    { title: "Cole o código no campo abaixo.",
      description: "Insira o código copiado do site do ID Jovem no campo abaixo para validar seu benefício.",
      image: BASE + "img/codigo-idjovem-tela.png", imageAlt: "Tela Código de validação com o código colado no campo" }
  ];

  function Screen(props) {
    return h("div", { className: "est-device" },
      h(window.Est.StatusBar),
      h(P.Tutorial, {
        label: "Como pegar o código do ID Jovem", title: "Validação de benefício",
        steps: PASSOS, defaultStep: props.passo || Number(new URLSearchParams(window.location.search).get("passo")) || 1,
        continueLabel: "Continuar", finishLabel: "Continuar",
        // Voltar do passo 1 volta à tela anterior. Ao concluir, o passo fica na URL: o Voltar da BEN-07 reabre este tutorial no último passo.
        onExit: function () { window.history.back(); },
        onFinish: function () { try { window.history.replaceState(null, "", window.location.pathname + "?passo=" + PASSOS.length); } catch (e) {} B.nav("BEN-07-idjovem-codigo", "vazio")(); }
      }));
  }

  window.Ben["BEN-06"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
