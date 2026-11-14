// BEN-30 · Benefício expirado (proposta, sem Figma).
// A API tem o status "expirado" (o benefício existia mas a validade acabou), e o Figma não desenha esse caso.
// Tela de falha/aviso no padrão do DS: ResultHero em tom de aviso, sem StatusScreen. "Enviar novo comprovante" volta à escolha da categoria.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({ help: false, progress: false, fill: true,
      children: h(P.ResultHero, { tone: "warning", icon: "event_busy", title: "Seu benefício expirou",
        description: "A validade do seu benefício acabou. Envie um novo comprovante para validar de novo.", focusOnMount: false, documentTitle: false }),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: B.nav("BEN-02-categorias", "padrao") }, "Enviar novo comprovante") });
  }

  window.Ben["BEN-30"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
