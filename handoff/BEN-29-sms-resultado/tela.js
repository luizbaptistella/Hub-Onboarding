// BEN-29 · SMS do resultado (apoio do protótipo).
// Figma 2643:32840 (aprovado) e 2643:32883 (reprovado), frames chamados "sms-otp-template" (não são OTP). Mock do app de mensagens, não implementar:
// é o conteúdo do SMS que o servidor envia. O texto do SMS de reprovação traz campos de template sem preencher ([Tipo de Benefício], [Mencione o documento correto]).
// props.estado = "aprovado" | "reprovado".
(function () {
  "use strict";
  var h = React.createElement, A = window.Acesso;

  var TEXTO = {
    aprovado: ["🎉 Boas notícias! Seu cadastro de Meia-Entrada foi APROVADO com sucesso.",
      "Agora você pode acessar nosso site e usar seu benefício para comprar ingressos. Seu benefício está automaticamente liberado na sua conta/perfil.",
      "Lembre-se: no dia do evento, você deve apresentar o documento de comprovação original (ex.: CIE, ID Jovem ou RG) junto com o ingresso.",
      "Boas compras! 🎫"],
    reprovado: ["⚠️ Atenção: seu cadastro de Meia-Entrada foi REPROVADO.",
      "Verificamos sua solicitação e identificamos que o documento enviado não é o oficial ou aceito para comprovar o benefício de [Tipo de Benefício, ex.: Estudante].",
      "Lembre-se: para estudantes, é aceita a Carteira de Identificação Estudantil (CIE) padronizada, emitida por entidades nacionais (UNE, UBES, ANPG). Declarações ou boletos não são aceitos pela lei.",
      "🔄 Por favor, envie o documento correto ([Mencione o documento correto, ex.: CIE/DNE]) para reavaliarmos seu cadastro.",
      "Obrigado pela compreensão!"]
  };

  function Screen(props) {
    var linhas = TEXTO[props.estado] || TEXTO.aprovado;
    return h("div", { className: "est-device est-sms" },
      h(window.Est.StatusBar),
      h("header", { className: "est-sms-head" },
        h("span", { className: "est-sms-back po-icon", "aria-hidden": "true" }, "chevron_left"),
        h("div", { className: "est-sms-contact" }, h(A.Logo, { size: "xs" }), h("p", { className: "est-sms-name" }, "Palmeiras ", h("span", { className: "po-icon", "aria-hidden": "true" }, "chevron_right"))),
        h("span", { className: "po-icon est-sms-help", "aria-hidden": "true" }, "help")),
      h("main", { className: "est-sms-thread" },
        h("p", { className: "est-sms-when" }, "HOJE 14:32"),
        h("div", { className: "est-sms-bubble" },
          linhas.map(function (l, i) { return h("p", { key: i, className: "ben-sms-text" }, l); }),
          h("span", { className: "est-sms-time" }, "14:32"))),
      h("div", { className: "est-sms-compose", "aria-hidden": "true" },
        h("span", { className: "po-icon" }, "photo_camera"), h("span", { className: "po-icon" }, "apps"),
        h("span", { className: "est-sms-input" }, "Mensagem", h("span", { className: "est-sms-send" }, h("span", { className: "po-icon" }, "arrow_upward")))));
  }

  window.Ben["BEN-29"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
