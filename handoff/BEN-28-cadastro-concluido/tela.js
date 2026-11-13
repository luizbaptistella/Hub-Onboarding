// BEN-28 · Cadastro concluído.
// Figma 2643:31596 (frame "iPhone 14 Plus - 1169"): documentos enviados para análise, aviso por SMS e redirecionamento automático.
// StatusScreen do DS com RedirectCountdown no rodapé (regra do DS). O Figma não tem rótulo de etapa no cabeçalho, nem botão.
// Destino do redirecionamento: entrando pela API, a pessoa volta ao returnUrl do cliente (pode mudar por tipo de ingresso); entrando pelo
// onboarding, vai para a área do cliente (AREA-01). Aqui o hub mostra o caminho do onboarding.
// A contagem de 3 s e o botão "Continuar agora" são proposta do hub. No hub (iframe) o timer não navega.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return h("div", { className: "est-device", style: { background: "var(--bg-brand-bold, #00522e)" } },
      h(window.Est.StatusBar, { tone: "light" }),
      h(P.StatusScreen, { title: "Cadastro concluído!", tone: "success", focusOnMount: false, documentTitle: false,
        description: "Seus documentos foram enviados para análise. O status da aprovação será comunicado por e-mail e SMS.",
        footer: h(P.RedirectCountdown, { seconds: 3, onComplete: function () { B.go("AREA-01-meu-cadastro", ""); }, continueLabel: "Continuar agora" },
          "Vamos te redirecionar automaticamente para a próxima etapa.") }));
  }

  window.Ben["BEN-28"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
