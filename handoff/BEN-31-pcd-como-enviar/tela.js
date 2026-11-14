// BEN-31 · PcD · como enviar o laudo (proposta, sem Figma).
// Depois do formulário do laudo, a pessoa escolhe a forma de envio: fotografar com a câmera do celular ou enviar um PDF.
// Decisão do produto: foto e PDF são dois caminhos distintos. O PDF pode ser de qualquer origem (o laudo não é emitido por site do governo) e é conferido por OCR.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({
      title: "Como enviar o laudo médico?",
      subtitle: "Você pode fotografar o laudo com a câmera do celular ou enviar um PDF.",
      legal: true,
      children: B.Options([
        { icon: "photo_camera", title: "Tirar foto do laudo", description: "Câmera do celular", to: ["BEN-15-tutorial-captura", "laudo"] },
        { icon: "upload_file", title: "Enviar PDF do laudo", description: "Arquivo de qualquer origem", to: ["BEN-20-upload-documento", "laudo"] }
      ], function (o) { B.nav(o.to[0], o.to[1])(); })
    });
  }

  window.Ben["BEN-31"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
