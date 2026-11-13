// BEN-10 · Servidor da rede pública de ensino · escolha do documento.
// Figma 2643:33331 (nada escolhido), 2643:33364 (Carteira funcional) e 2643:33380 (Holerite).
// Dois comprovantes. Carteira funcional abre com foto e upload; no Figma, Holerite só tem fluxo de foto (sem caminho de upload desenhado).
// O subtítulo de Holerite no Figma está errado ("Documento internacional"); aqui usa o texto proposto no spec.
// props.open = "funcional" | "holerite" | "".
(function () {
  "use strict";
  var B = window.Ben;
  var DOCS = [
    { value: "funcional", title: "Carteira funcional", description: "Carteira funcional de servidor público", actions: [B.FOTO, B.UPLOAD],
      to: { camera: ["BEN-11-servidor-dados", "cinco-campos"], upload: ["BEN-11-servidor-dados", "cinco-campos"] } },
    { value: "holerite", title: "Holerite", description: "Contracheque do mês atual ou do anterior", actions: [B.FOTO],
      to: { camera: ["BEN-11-servidor-dados", "cinco-campos"] } }
  ];

  function Screen(props) {
    return B.DocChoice({ title: "Documento servidor de rede pública de ensino", subtitle: "Selecione um dos documentos listados abaixo para continuar com a validação.",
      legend: "Qual documento você vai enviar?", docs: DOCS, open: props.open });
  }

  window.Ben["BEN-10"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
