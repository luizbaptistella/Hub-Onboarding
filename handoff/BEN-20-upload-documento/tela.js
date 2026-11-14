// BEN-20 · Upload do documento.
// UploadArea do DS. Figma: 2643:34653, 34719, 34782, 34844, 34906 e 34968 (área vazia) e 2643:32268 (carteirinha digital).
// Aceita só PDF oficial, baixado das plataformas do governo, até 5 MB. O Figma diz "a partir da galeria do celular" e "Apenas documentos oficiais
// em PDF"; vale o PDF, e o texto da galeria sai. O botão Enviar fica sempre ativo e valida ao enviar (regra do DS): sem arquivo, mostra o erro e foca o campo.
// props.alvo = "documento" | "carteirinha". props.arquivo = nome do arquivo já escolhido.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = { documento: { title: "Faça upload do seu documento", label: "Documento", header: "Validação de benefício", oficial: true },
            carteirinha: { title: "Faça upload da sua carteirinha de estudante", label: "Carteirinha de estudante", header: "Validação estudantil", oficial: true },
            laudo: { title: "Envie o PDF do laudo médico", label: "Laudo médico", header: "Laudo Médico", oficial: false } };

  var RECUSA = { tipo: "Este arquivo não é um PDF oficial. Use o PDF baixado do site ou do app do governo, sem foto nem imagem da galeria." };

  function Screen(props) {
    var t = T[props.alvo] || T.documento;
    var st = React.useState(props.arquivo ? { name: props.arquivo, size: 1258291 } : null), file = st[0], setFile = st[1];
    var er = React.useState(props.erro ? RECUSA[props.erro] : ""), erro = er[0], setErro = er[1];
    function enviar() {
      if (!file) { setErro("Escolha o PDF oficial do documento para continuar."); B.focusFirst(["ben-upload"]); return; }
      B.ctx.set({ alvo: props.alvo || "documento" }); // a BEN-21 usa para "Enviar outro arquivo" voltar ao mesmo upload
      B.nav("BEN-21-conferir-arquivo", "padrao")();
    }
    var sub = t.oficial ? "Escolha o PDF oficial, baixado da plataforma do governo. Não use foto nem imagem da galeria."
      : "Envie o PDF do laudo, de qualquer origem. Os dados são conferidos por OCR.";
    return B.Page({
      header: t.header, fill: true, title: t.title, subtitle: sub,
      children: h(P.UploadArea, { id: "ben-upload", label: t.label, file: file, status: erro ? "error" : "idle", error: erro || undefined,
        accept: "application/pdf", typeError: t.oficial ? RECUSA.tipo : "O arquivo deve ser um PDF.", hint: t.oficial ? "PDF oficial de site ou app do governo, até 5 MB." : "PDF de qualquer origem, até 5 MB.",
        onFile: function (f) { setFile({ name: f.name, size: f.size }); setErro(""); }, onRemove: function () { setFile(null); } }),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Enviar documento")
    });
  }

  window.Ben["BEN-20"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
