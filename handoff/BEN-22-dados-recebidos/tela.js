// BEN-22 · Status · dados recebidos (benefício).
// Figma 2643:32569 ("Tela de status"): StatusScreen com JourneyStepper e contagem de redirecionamento.
// No Figma as quatro etapas aparecem concluídas (a tela vem depois do envio do comprovante) e o rodapé diz "Redirecionando para a captura de
// documentos de identidade...", texto herdado do onboarding. Aqui as quatro ficam concluídas e o rodapé fala da validação (proposta).
// A contagem leva à espera da validação (BEN-23, variante processando). No hub (iframe) o timer não navega.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return h("div", { className: "est-device", style: { background: "var(--bg-brand-bold, #00522e)" } },
      h(window.Est.StatusBar, { tone: "light" }),
      h(P.StatusScreen, { title: "Recebemos seus dados cadastrais!", tone: "success", focusOnMount: false, documentTitle: false,
        footer: h(P.RedirectCountdown, { seconds: 3, onComplete: function () { B.go("BEN-23-validacao-em-analise", "processando"); }, continueLabel: "Continuar agora" },
          "Estamos validando o seu benefício.") },
        h(P.JourneyStepper, { steps: [
          { label: "Cadastro", state: "done" },
          { label: "Captura de documentos", state: "done", icon: "document" },
          { label: "Biometria facial", state: "done", icon: "face" },
          { label: "Validação de benefícios", state: "done", icon: "clipboard" }
        ] })));
  }

  window.Ben["BEN-22"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
