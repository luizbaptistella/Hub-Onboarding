// BEN-23 · Validação em análise.
// Quatro telas do Figma, todas "o resultado ainda não saiu":
//   processando 2643:32550 · espera na página ("Avaliando as informações preenchidas...", "Mantenha essa página aberta")
//   pos-captura 2643:32526 · análise manual na fila do backoffice, resultado por e-mail e SMS, CTA "Entendi"
//   ja-em-andamento 2643:32538 · já existe validação aberta ("Você já tem uma validação em andamento")
//   consulta 2643:31677 · resposta da consulta do último benefício ("Sua solicitação está em análise", CTA "Continuar")
// O Figma chama 2643:32550 de "status-em-analise-pos-captura", igual a 2643:32526: são telas diferentes.
// props.estado = "processando" | "pos-captura" | "ja-em-andamento" | "consulta".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    "pos-captura": { title: "Validação em análise", text: "Estamos analisando suas informações. Você receberá o resultado por e-mail e SMS quando ela for concluída.", cta: "Entendi" },
    "ja-em-andamento": { title: "Validação em análise", text: "Você já tem uma validação em andamento. Aguarde o resultado, que será enviado por e-mail e SMS.", cta: "Entendi" },
    "consulta": { title: "Sua solicitação está em análise", text: "Estamos verificando seus documentos. Você será notificado quando o resultado estiver disponível.", cta: "Continuar" }
  };

  function Screen(props) {
    if (props.estado === "processando") {
      return B.Page({ back: false, help: false, fill: true,
        children: [
          h(P.LoadingState, { key: "l", title: "Avaliando as informações preenchidas...", description: "Estamos validando o seu benefício." }),
          h(P.Alert, { key: "a", tone: "warning", title: "Mantenha essa página aberta" }, "O resultado será exibido aqui assim que estiver pronto. Você também receberá por e-mail e SMS.")
        ] });
    }
    var t = T[props.estado] || T["pos-captura"];
    return B.Page({ back: false, help: false, progress: false, fill: true,
      children: h(P.ResultHero, { tone: "info", icon: "hourglass_top", title: t.title, description: t.text, focusOnMount: false, documentTitle: false }),
      actions: h(P.Button, { variant: "primary", onClick: function () {} }, t.cta) });
  }

  window.Ben["BEN-23"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
