// BEN-16 · Câmera do documento (comprovante).
// CameraCapture do DS, moldura de documento aberto. Figma 2643:31577 (enquadrando) e 2643:31578 (enquadrado), e as cópias de Professor, Servidor e Aposentado.
// O vídeo é simulado com uma foto. Tocar no visor alterna enquadrando e enquadrado; enquadrado captura sozinho em cerca de 1 s no app (autoCapture).
// "Enviar arquivo" (onUseUpload, só sem acesso à câmera) leva ao upload (BEN-20). A captura leva à conferência da foto (BEN-18).
// props.state = "aligning" | "aligned" | "denied" | "unavailable".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var st = React.useState(props.state || "aligning"), state = st[0], setState = st[1];
    // O destino depois da foto depende do comprovante: o cartão do ID Jovem volta à conferência do cartão, não à de documento.
    var live = state === "aligning" || state === "aligned" || state === "capturing";
    var photo = state === "aligned" || state === "capturing" ? B.IMG.enquadrado : B.IMG.enquadrando;
    // Simulação da câmera: tocar no visor alterna enquadrando e enquadrado. O toque vale para o visor todo (a moldura cobre a imagem), menos nos botões.
    function alternar(e) { if (!live || (e.target.closest && e.target.closest("button, a"))) return; setState(state === "aligned" ? "aligning" : "aligned"); }
    return h("div", { className: "est-device est-device-camera", onClick: alternar },
      h(window.Est.StatusBar, { tone: "dark" }),
      h(P.CameraCapture, {
        state: state, frame: "open", instruction: "Enquadre o documento no centro da moldura",
        onBack: function () { window.history.back(); },
        // A conferência segue o tutorial de origem (guardado em Ben.ctx.de): cartão ID Jovem, carteirinha de estudante ou documento.
        onCapture: function () { var de = B.ctx.get().de; B.nav("BEN-18-conferir-foto", props.tipo === "idjovem" ? "idjovem" : de === "carteirinha" ? "carteirinha" : "documento")(); },
        // Sem acesso à câmera, o DS exige a opção de enviar arquivo (câmera nunca é o único caminho). Fora desse estado, não há atalho.
        // O upload segue o tipo do envio: carteirinha de estudante, laudo (PDF de qualquer origem) ou documento.
        onUseUpload: state === "denied" || state === "unavailable" ? B.nav("BEN-20-upload-documento", { carteirinha: "carteirinha", laudo: "laudo" }[B.ctx.get().de] || "vazio") : undefined,
        onOpenSettings: function () {}
      }, live ? h("img", { src: photo, alt: "", className: "est-camera-feed" }) : null));
  }

  window.Ben["BEN-16"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
