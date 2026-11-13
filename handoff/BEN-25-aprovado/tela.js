// BEN-25 · Benefício aprovado.
// Figma 2643:31706 ("screen-sucesso"): ResultHero de sucesso e Continuar. Resposta da consulta do último benefício.
// Fecha a validação cadastral. Continuar leva à escolha entre comprar ingresso inteira (termina o fluxo) ou meia-entrada (BEN-01).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({ help: false, progress: false, fill: true,
      children: h(P.ResultHero, { tone: "success", title: "Sua solicitação foi aprovada", description: "Seus documentos foram verificados com sucesso. Você já pode aproveitar seus benefícios.", focusOnMount: false, documentTitle: false }),
      actions: h(P.Button, { variant: "primary", onClick: B.nav("BEN-01-tipo-de-ingresso", "padrao") }, "Continuar") });
  }

  window.Ben["BEN-25"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
