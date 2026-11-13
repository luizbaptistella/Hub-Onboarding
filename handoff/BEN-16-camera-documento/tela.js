// BEN-16 · Câmera do documento (comprovante).
// CameraCapture do DS, moldura de documento aberto. Figma 2643:31577 (enquadrando) e 2643:31578 (enquadrado), e as cópias de Professor, Servidor e Aposentado.
// O vídeo é simulado com uma foto. Tocar no visor alterna enquadrando e enquadrado; enquadrado captura sozinho em cerca de 1 s no app (autoCapture).
// "Enviar arquivo" (onUseUpload) leva ao upload (BEN-19). A captura leva à conferência da foto (BEN-18).
// props.state = "aligning" | "aligned" | "denied" | "unavailable".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var st = React.useState(props.state || "aligning"), state = st[0], setState = st[1];
    var live = state === "aligning" || state === "aligned" || state === "capturing";
    var photo = state === "aligned" || state === "capturing" ? B.IMG.enquadrado : B.IMG.enquadrando;
    return h("div", { className: "est-device est-device-camera" },
      h(window.Est.StatusBar, { tone: "dark" }),
      h(P.CameraCapture, {
        state: state, frame: "open", instruction: "Enquadre o documento no centro da moldura",
        onBack: function () {}, onCapture: B.nav("BEN-18-conferir-foto", "documento"),
        onUseUpload: B.nav("BEN-19-upload-tutorial", "identidade"), onOpenSettings: function () {}
      }, live ? h("img", { src: photo, alt: "", className: "est-camera-feed",
        onClick: function () { setState(state === "aligned" ? "aligning" : "aligned"); } }) : null));
  }

  window.Ben["BEN-16"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
