// CAD-02 · Código por SMS, versão desktop (1440 × 950). Figma 1619:13117 (frames 4 e 5, "Código Expirado" e "Validação bloqueada").
// Layout do Figma; copy e regras do spec.md: 6 dígitos, 3 tentativas, bloqueio com alerta, reenvio em 30 s.
// O estado "Código Expirado" não existe no spec: o texto vem do Figma e está marcado como lacuna no spec.
// Props (data-props do #est-root): erro (true), bloqueado (true), expirado (true).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, A = window.Acesso, h = React.createElement;
  var VOLTAR = "../../../CAD-01-cadastro-dados-pessoais/screen.html";

  function Screen(props) {
    var st = React.useState("");
    var valor = st[0], setValor = st[1];
    var bloqueado = Boolean(props.bloqueado), expirado = Boolean(props.expirado);
    var corpo = [
      h(P.PageHeading, { key: "t", title: "Insira o seu código", subtitle: "Enviamos um código de 6 dígitos por SMS para o seu celular.", tone: "neutral", focusOnMount: false, documentTitle: false }),
      h(P.ContactRow, { key: "c", channel: "sms", value: "(11) 9****-5432", editLabel: "Editar Celular", onEdit: function () {} })
    ];
    if (bloqueado) corpo.push(h(P.Alert, { key: "a", tone: "danger", title: "Excesso de tentativas." }, "Tente novamente em 30 minutos."));
    if (expirado) corpo.push(h(P.Alert, { key: "a", tone: "warning", title: "Código Expirado" }, "Seu código de verificação expirou. Solicite um novo código."));
    corpo.push(h(P.OTPInput, { key: "o", length: 6, value: valor, onChange: setValor, state: props.erro ? "error" : "default",
      error: props.erro ? "Código incorreto. Tentativas restantes: 2/3" : undefined, disabled: bloqueado || expirado }));
    if (expirado) corpo.push(h(P.Button, { key: "b", variant: "secondary", fullWidth: true, type: "button" }, "Reenviar código de validação"));
    else corpo.push(h(P.ResendPrompt, { key: "r", question: "Não recebeu o código?", actionLabel: "Reenviar código", cooldown: 30, disabled: bloqueado }));
    return A.Desk({ back: VOLTAR, step: 1, footer: true, children: h(React.Fragment, null, corpo) });
  }

  window.Est.mount(Screen);
})();
