// BEN-24 · Benefício reprovado.
// Falha não usa StatusScreen: usa ResultHero em tom de erro (regra do DS). Figma:
//   um-motivo 2643:32470 · varios-motivos 2643:32502 · documento-estudantil 2643:31630 · consulta 2643:31691
// Os motivos são os do Figma (exemplos; os reais vêm do backend). No um-motivo o Figma diz "Confira o motivo" e a caixa diz "Motivos identificados:".
// "Falha na validação do documento estudantil" lista "QRCode identificado" como erro, mas descreve um sucesso: aqui vira "QR Code não identificado".
// props.estado = "um-motivo" | "varios-motivos" | "documento-estudantil" | "consulta".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    "um-motivo": { title: "Benefício não validado", text: "Encontramos um problema nas informações enviadas. Confira o motivo abaixo.", head: "Motivo identificado:", motivos: ["QR Code não identificado"], cta: "Tentar novamente" },
    "varios-motivos": { title: "Benefício não validado", text: "Encontramos alguns problemas nas informações enviadas. Confira os motivos abaixo.", head: "Motivos identificados:",
      motivos: ["A imagem da carteirinha não é nítida", "A face na carteirinha diverge da selfie"], cta: "Tentar novamente" },
    "documento-estudantil": { title: "Falha na validação do documento estudantil", text: "Sua validação foi reprovada pelos motivos listados abaixo. Você pode tentar novamente.", head: "Erros identificados:",
      motivos: ["QR Code não identificado", "Informações não estão nítidas", "Documento está ilegível", "Documento não identificado"], cta: "Tentar novamente", ajuda: "Veja como tirar uma boa foto" },
    "consulta": { title: "Seu benefício foi reprovado", text: "Verificamos sua solicitação e identificamos que o documento enviado não é válido para comprovar o benefício.", cta: "Tentar novamente", sec: "Continuar" }
  };

  function Screen(props) {
    var t = T[props.estado] || T["um-motivo"];
    return B.Page({ help: false, progress: false, fill: true,
      children: [
        h(P.ResultHero, { key: "r", tone: "danger", title: t.title, description: t.text, focusOnMount: false, documentTitle: false }),
        t.motivos ? h("div", { key: "m", className: "ben-motivos" }, h("p", { className: "ben-motivos-title" }, t.head),
          h("ul", null, t.motivos.map(function (m) { return h("li", { key: m }, m); }))) : null
      ],
      actions: [
        h(P.Button, { key: "t", variant: "primary", iconEnd: "refresh", onClick: B.nav("BEN-02-categorias", "padrao") }, t.cta),
        t.ajuda ? h(P.Button, { key: "a", variant: "secondary", iconEnd: "help", onClick: function () {} }, t.ajuda) : null,
        t.sec ? h(P.Button, { key: "s", variant: "secondary", onClick: function () {} }, t.sec) : null
      ] });
  }

  window.Ben["BEN-24"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
