// BEN-17 · Câmera do QR Code.
// CameraCapture do DS. Figma 2643:32162 e 2643:31575 (lendo), 2643:32188 e 2643:31576 (lido) e 2643:32071 (sem rede).
// O Figma usa moldura quadrada de 314×314 e, quando lê, a barra "Perfeito!"; o DS só tem molduras de documento (card, open).
// Proposta para o DS: moldura quadrada para QR Code. Aqui usa frame "card".
// props.estado = "lendo" | "lido" | "sem-qr" | "sem-rede". sem-qr: a câmera não leu o QR (nova tentativa, sem sair da tela). Sem rede mostra o aviso "No momento não conseguimos acessar nossa rede. Verifique sua conexão".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var lido = props.estado === "lido";
    var semQr = props.estado === "sem-qr";
    return h("div", { className: "est-device est-device-camera" },
      h(window.Est.StatusBar, { tone: "dark" }),
      semQr ? h(P.Alert, { tone: "warning", title: "Não conseguimos ler o QR Code" }, "Enquadre o QR Code inteiro na moldura, com boa luz, e tente de novo.") : null,
      props.estado === "sem-rede" ? h(P.Alert, { tone: "danger", title: "Sem conexão" }, "No momento não conseguimos acessar nossa rede. Verifique sua conexão.") : null,
      h(P.CameraCapture, {
        state: lido ? "aligned" : "aligning", frame: "card", instruction: "Enquadre o QR Code na moldura",
        successMessage: "Perfeito!", onBack: function () {}, onCapture: B.nav("BEN-22-dados-recebidos", "padrao"),
        onUseUpload: B.nav("BEN-19-upload-tutorial", "carteirinha-digital"), onOpenSettings: function () {}
      }, h("img", { src: lido ? B.IMG.enquadrado : B.IMG.enquadrando, alt: "", className: "est-camera-feed" })));
  }

  window.Ben["BEN-17"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
