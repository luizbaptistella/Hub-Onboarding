// BEN-18 · Conferir a foto.
// Só foto (câmera). Upload de PDF oficial vai direto para a conferência do arquivo (BEN-21), que é outra tela. Figma: 2643:31579 e 33410 (documento), 2643:32103 (carteirinha).
// A pessoa vê a foto e escolhe continuar ou tirar outra.
// props.tipo = "documento" | "carteirinha".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    documento: { title: "Confira se a imagem está legível.", subtitle: "É importante que a foto do seu documento esteja legível, para validarmos ele o quanto antes.",
      outro: "Tirar outra foto", icon: "photo_camera", volta: ["BEN-16-camera-documento", "enquadrando"] },
    carteirinha: { title: "Confira se sua foto está legível.", subtitle: "Confira se a foto do documento está nítida para agilizar a análise.",
      outro: "Tirar outra foto", icon: "photo_camera", volta: ["BEN-16-camera-documento", "enquadrando"] },
    idjovem: { title: "Confira se o cartão está legível.", subtitle: "Confira se o cartão inteiro e os dados estão nítidos, sem reflexo.",
      outro: "Tirar outra foto", icon: "photo_camera", volta: ["BEN-16-camera-documento", "cartao-idjovem"] },
  };

  function Screen(props) {
    var t = T[props.tipo] || T.documento;
    // Cabeçalho do envio: carteirinha de estudante e laudo têm o seu, como nas telas anteriores do mesmo ramo.
    var header = props.tipo === "carteirinha" ? "Validação estudantil" : B.ctx.get().de === "laudo" ? "Laudo Médico" : undefined;
    return B.Page({
      header: header, fill: true, title: t.title, subtitle: t.subtitle,
      children: h("div", { className: "est-photo" },
        h(P.Image, { src: B.IMG.foto, alt: "Foto do documento enviada", fit: "contain", rounded: true, loading: "eager", height: "100%" })),
      actions: [
        h(P.Button, { key: "c", variant: "primary", iconEnd: "arrow_forward", onClick: props.tipo === "idjovem" ? B.nav("BEN-15-tutorial-captura", "qr-idjovem") : B.nav("BEN-22-dados-recebidos", "padrao") }, "Continuar"),
        h(P.Button, { key: "o", variant: "secondary", iconEnd: t.icon, onClick: B.replace(t.volta[0], t.volta[1]) }, t.outro) // replace: o Voltar não faz ping-pong com a câmera
      ]
    });
  }

  window.Ben["BEN-18"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
