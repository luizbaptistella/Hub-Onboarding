// BEN-26 · Falha de sistema (tela genérica).
// Única tela para qualquer falha do sistema: conexão, erro inesperado, validação que não concluiu. Decisão do produto:
// não informar o tipo de falha, para não dar pistas a fraudadores. Falha não usa StatusScreen (regra do DS).
// Tentar novamente volta à escolha da categoria (mesma regra da reprovação; o protótipo não guarda o passo anterior).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({ help: false, progress: false, fill: true,
      children: h(P.ResultHero, { tone: "danger", icon: "error", title: "Algo deu errado",
        description: "Não conseguimos concluir sua solicitação agora. Tente novamente em alguns minutos.", focusOnMount: false, documentTitle: false }),
      actions: [
        h(P.Button, { key: "t", variant: "primary", iconEnd: "refresh", onClick: B.nav("BEN-02-categorias", "padrao") }, "Tentar novamente"),
        h(P.Button, { key: "r", variant: "secondary", iconEnd: "report", onClick: B.nav("AJD-01-ajuda-abrir-chamado", "") }, "Reportar problema")
      ] });
  }

  window.Ben["BEN-26"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
