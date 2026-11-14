// BEN-19 · Tutorial do upload.
// Figma: 2643:32404 (carteirinha digital) e 2643:35037 e 35065 (identidade). O upload aceita só PDF oficial, baixado das plataformas do governo:
// não aceita foto nem imagem da galeria. Os textos de "boa foto" do Figma viraram "PDF oficial" (proposta do hub, a validar com o design).
// O slide "Faça a edição da foto do documento" (2643:35092) saiu: PDF oficial não se edita.
// props.tipo = "carteirinha-digital" | "identidade".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var I = B.IMG;

  var T = {
    "carteirinha-digital": { label: "Como enviar a carteirinha digital", header: "Validação estudantil",
      steps: [{ title: "Escolha o PDF oficial da sua carteirinha.", description: "Use o arquivo baixado da plataforma oficial. Não use foto nem imagem da galeria.", image: I.passo1 }] },
    "identidade": { label: "Como enviar o documento", header: "Validação de benefício",
      steps: [{ title: "Escolha o PDF oficial do seu documento.", description: "Use o arquivo baixado da plataforma oficial do governo, sem edição. Não use foto nem imagem da galeria.", image: I.passo1 }] }
  };

  function Screen(props) {
    var t = T[props.tipo] || T.identidade;
    return h("div", { className: "est-device" },
      h(window.Est.StatusBar),
      h(P.Tutorial, {
        label: t.label, title: t.header,
        steps: t.steps.map(function (s) { return { title: s.title, description: s.description, image: s.image, imageAlt: "" }; }),
        defaultStep: props.step || 1, finishLabel: "Continuar",
        // A carteirinha digital segue para o upload da carteirinha; os demais documentos, para o upload do documento.
        onExit: function () { window.history.back(); },
        onFinish: B.nav("BEN-20-upload-documento", props.tipo === "carteirinha-digital" ? "carteirinha" : "vazio")
      }));
  }

  window.Ben["BEN-19"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
