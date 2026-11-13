// BEN-09 · Professor · escolha do documento.
// Figma 2643:34418 (nada escolhido), 2643:34144 (CNDB), 2643:34381 (Carteira funcional) e 2643:34401 (Holerite).
// Três comprovantes; o escolhido abre com "Tirar foto do documento" e "Fazer upload do documento". Não há botão de continuar.
// Os subtítulos de Carteira funcional e Holerite no Figma estão errados ("Carteira Nacional de Habilitação", "Documento internacional");
// aqui usam o texto proposto no spec. props.open = "cndb" | "funcional" | "holerite" | "".
(function () {
  "use strict";
  var B = window.Ben;
  var A = [B.FOTO, B.UPLOAD];
  var DOCS = [
    { value: "cndb", title: "CNDB", description: "Carteira Nacional Docente do Brasil", actions: A,
      to: { camera: ["BEN-11-servidor-dados", "quatro-campos"], upload: ["BEN-11-servidor-dados", "quatro-campos"] } },
    { value: "funcional", title: "Carteira funcional", description: "Carteira funcional de professor", actions: A,
      to: { camera: ["BEN-11-servidor-dados", "quatro-campos"], upload: ["BEN-11-servidor-dados", "quatro-campos"] } },
    { value: "holerite", title: "Holerite", description: "Contracheque do mês atual ou do anterior", actions: A,
      to: { camera: ["BEN-11-servidor-dados", "quatro-campos"], upload: ["BEN-11-servidor-dados", "quatro-campos"] } }
  ];

  function Screen(props) {
    return B.DocChoice({ title: "Documento professor", subtitle: "Selecione um dos documentos listados abaixo para continuar com a validação.",
      legend: "Qual documento você vai enviar?", docs: DOCS, open: props.open });
  }

  window.Ben["BEN-09"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
