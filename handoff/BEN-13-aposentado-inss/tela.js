// BEN-13 · Aposentado pelo INSS · número do benefício.
// Figma 2643:34439 e 2643:34458. Um campo, o NB, que aparece no extrato de pagamento e na carta de concessão.
// Só aposentado pelo INSS entra nesta fase; "Servidor público aposentado" e a tela "Como você se aposentou?" saíram do fluxo.
// O Figma mostra "000.000.000-0" com cor de valor preenchido; aqui é texto de exemplo (placeholder).
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    var st = React.useState(B.ctx.get().nb || ""), nb = st[0], setNb = st[1]; // o NB digitado volta preenchido ao usar Voltar
    var er = React.useState(""), erro = er[0], setErro = er[1];
    function enviar() {
      if (!nb.trim()) { setErro("Informe o número do benefício (NB)."); B.focusFirst(["ben-nb"]); return; }
      if (nb.replace(/\D/g, "").length !== 10) { setErro("Informe o NB com 10 dígitos."); B.focusFirst(["ben-nb"]); return; }
      B.ctx.set({ nb: nb, de: null, alvo: null });
      B.nav("BEN-19-upload-tutorial", "identidade")();
    }
    // Título em verde da marca (tone brand), como no Figma 2643:34439 e como na BEN-08.
    return B.Page({
      fill: true, tone: "brand",
      title: "Aposentado pelo INSS",
      subtitle: "Informe o número do benefício (NB). Ele aparece no extrato de pagamento e na carta de concessão do INSS.",
      children: h("div", { className: "est-form", onKeyDown: B.onEnter(enviar) },
        h(P.TextField, { id: "ben-nb", label: "Número do benefício (NB)", placeholder: "000.000.000-0", inputMode: "numeric", value: nb, error: erro || undefined,
          onChange: function (e) { setNb(e.target.value); setErro(""); } })),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-13"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
