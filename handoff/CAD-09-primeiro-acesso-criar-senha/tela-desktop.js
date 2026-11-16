// CAD-09 · Primeiro acesso, versão desktop (1440 × 950). Figma 2173:30820.
// Layout do Figma; texto e ações do spec.md: "Crie sua senha", a introdução e o botão Continuar (abre CAD-10 desktop).
// Casca desktop: A.Desk em acesso.js.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, A = window.Acesso, h = React.createElement;
  var VOLTAR = "../../../CAD-08-status-dados-recebidos/screen.html";
  var PROXIMO = "../../../CAD-10-criacao-de-senha/telas/desktop-padrao/screen.html";

  function Screen() {
    return A.Desk({ back: VOLTAR, step: 1, footer: true, children: h(React.Fragment, null,
      h("div", { className: "est-desk-mark" }, h(A.Logo, { size: "lg" })),
      h(P.PageHeading, { title: "Crie sua senha",
        subtitle: "Este é seu primeiro acesso à plataforma oficial do Palmeiras. Defina uma senha para garantir a segurança da sua conta e continuar.",
        tone: "brand", focusOnMount: false, documentTitle: false }),
      h(P.Button, { variant: "primary", fullWidth: true, type: "button", onClick: function () { window.location.assign(PROXIMO); } }, "Continuar")) });
  }

  window.Est.mount(Screen);
})();
