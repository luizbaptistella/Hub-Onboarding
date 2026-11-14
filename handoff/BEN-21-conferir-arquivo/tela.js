// BEN-21 · Conferir o arquivo enviado.
// Figma 2643:34535, 34554, 34574, 34593, 34612 e 34631 (frames "iPhone 14 Plus - 1176 a 1181", seis cópias de uma mesma tela).
// O Figma usa o cabeçalho "Validação de Identidade" e uma imagem gerada por IA como exemplo; aqui usa "Validação de benefício".
// Continuar segue para a validação; Enviar outro arquivo volta ao upload.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    var alvo = B.ctx.get().alvo;
    return B.Page({
      header: alvo === "carteirinha" ? "Validação estudantil" : alvo === "laudo" ? "Laudo Médico" : undefined, fill: true, title: "Confira se o documento que você enviou está legível.",
      subtitle: "É importante que o arquivo do seu documento esteja legível, para validarmos ele o quanto antes.",
      children: h("div", { className: "est-photo" },
        h(P.Image, { src: B.IMG.foto, alt: "Prévia do documento enviado", fit: "contain", rounded: true, loading: "eager", height: "100%" })),
      actions: [
        h(P.Button, { key: "c", variant: "primary", iconEnd: "arrow_forward", onClick: B.nav("BEN-22-dados-recebidos", "padrao") }, "Continuar"),
        h(P.Button, { key: "o", variant: "secondary", iconEnd: "upload", onClick: B.nav("BEN-20-upload-documento", { carteirinha: "carteirinha", laudo: "laudo" }[B.ctx.get().alvo] || "vazio") }, "Enviar outro arquivo")
      ]
    });
  }

  window.Ben["BEN-21"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
