// CAD-04 · Código por e-mail, versão desktop (1440 × 950). Figma 1619:13117 (frames "OTP / Desktop / e-mail").
// Layout do Figma; copy e regras do spec.md: 6 dígitos, 3 tentativas, reenvio em 30 s. O botão "Confirmar código"
// do Figma não entra: o spec valida sozinho ao completar o 6º dígito.
// Props (data-props do #est-root): preenchido (true), erro (true), bloqueado (true).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, A = window.Acesso, h = React.createElement;
  var VOLTAR = "../../../CAD-02-codigo-por-sms/screen.html";

  function Screen(props) {
    var st = React.useState(props.preenchido ? "482715" : "");
    var valor = st[0], setValor = st[1];
    var bloqueado = Boolean(props.bloqueado);
    return A.Desk({ back: VOLTAR, step: 1, footer: true, children: h(React.Fragment, null,
      h(P.PageHeading, { title: "Insira o seu código", subtitle: "Enviamos um código de 6 dígitos para o seu e-mail.", tone: "neutral", focusOnMount: false, documentTitle: false }),
      h(P.ContactRow, { channel: "email", value: "joao****@email.com", editLabel: "Editar Email", onEdit: function () {} }),
      h(P.OTPInput, { length: 6, value: valor, onChange: setValor, state: props.erro ? "error" : "default",
        error: props.erro ? "Código incorreto. Tentativas restantes: 2/3" : undefined, disabled: bloqueado }),
      h(P.ResendPrompt, { question: "Não recebeu o código?", actionLabel: "Reenviar código", cooldown: 30, disabled: bloqueado })) });
  }

  window.Est.mount(Screen);
})();
