// BEN-04 · Estudante · passo a passo (carteirinha digital).
// Resumo das 3 etapas antes de começar. Figma 2643:32421. StepNumber do DS em cada passo.
// O passo a passo da carteirinha física (2643:32332, com selfie) entrou no Figma por engano e saiu do fluxo.
// O upload aceita só PDF oficial, baixado das plataformas do governo; os textos de "foto" do Figma viraram "PDF" (proposta do hub).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var DIGITAL = {
    title: "Valide sua carteirinha em 3 passos",
    subtitle: "É rápido e simples. Tenha seu benefício de meia-entrada pronto em minutos.",
    passos: [
      ["Clique em “Fazer upload do documento”.", "Você nos enviará o PDF oficial da sua carteirinha de estudante digital."],
      ["Selecione sua carteirinha digital", "Selecione o PDF da sua carteirinha de estudante salvo em seu celular."],
      ["Envie sua carteirinha", "O arquivo deve conter seus dados estudantis e o QR Code."]
    ]
  };

  function Screen() {
    var f = DIGITAL;
    return B.Page({
      header: "Validação estudantil", title: f.title, subtitle: f.subtitle, fill: true,
      children: h("ol", { className: "ben-options", style: { listStyle: "none", margin: 0, padding: 0 } },
        f.passos.map(function (p, i) {
          return h("li", { key: i, style: { display: "flex", gap: "12px", alignItems: "flex-start" } },
            h(P.StepNumber, { value: i + 1, total: 3, decorative: true }),
            h("div", null, h("p", { className: "est-motivos-title" }, p[0]), h("p", { className: "ben-ticket-text" }, p[1])));
        })),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: B.nav("BEN-19-upload-tutorial", "carteirinha-digital") }, "Continuar")
    });
  }

  window.Ben["BEN-04"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
