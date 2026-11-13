// BEN-05 · ID Jovem · método de validação.
// Figma 2643:32025: capturar o QR Code do cartão ID Jovem ou inserir o código copiado do site.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({
      title: "Validação ID Jovem",
      subtitle: "Selecione a forma como prefere validar seu benefício do ID Jovem.",
      legal: true,
      children: B.Options([
        { icon: "qr_code_scanner", title: "Capturar QR Code", to: ["BEN-15-tutorial-captura", "qr-idjovem"] },
        { icon: "keyboard", title: "Inserir código ID Jovem", to: ["BEN-06-idjovem-acesse-o-site", "padrao"] }
      ], function (o) { B.nav(o.to[0], o.to[1])(); })
    });
  }

  window.Ben["BEN-05"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
