// BEN-07 · ID Jovem · código de validação.
// Figma 2643:31639 (vazio), 2643:31655 (preenchido) e 2643:31860 ("Cole o código", frame chamado Professor-03).
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS): sem código, mostra o erro no campo e foca nele.
// O valor de exemplo do Figma (ASA8K9J857865AS) não é placeholder.
// props.codigo = valor inicial; props.colar = true usa o título "Cole o código no campo abaixo."
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var st = React.useState(props.codigo || ""), codigo = st[0], setCodigo = st[1];
    var er = React.useState(props.erro || ""), erro = er[0], setErro = er[1];
    function enviar() {
      if (!codigo.trim()) { setErro("Insira o código da sua carteirinha ID Jovem."); B.focusFirst(["ben-codigo"]); return; }
      B.nav("BEN-22-dados-recebidos", "padrao")();
    }
    return B.Page({
      fill: true,
      title: props.colar ? "Cole o código no campo abaixo." : "Código de validação",
      subtitle: props.colar ? "Insira o código copiado do site do ID Jovem no campo abaixo para validar seu benefício."
        : "Insira no campo abaixo o código de validação de sua carteirinha ID Jovem.",
      children: h("div", { className: "ben-field" },
        h(P.TextField, { id: "ben-codigo", label: "Código da carteirinha", placeholder: "Insira aqui o código da sua carteirinha", value: codigo, error: erro || undefined,
          onChange: function (e) { setCodigo(e.target.value); setErro(""); } })),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-07"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
