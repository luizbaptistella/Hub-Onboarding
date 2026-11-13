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
  };

  function Screen(props) {
    var t = T[props.tipo] || T.documento;
    return B.Page({
      fill: true, title: t.title, subtitle: t.subtitle,
      children: h("div", { className: "est-photo" },
        h(P.Image, { src: B.IMG.foto, alt: "Foto do documento enviada", fit: "contain", rounded: true, loading: "eager", height: "100%" })),
      actions: [
        h(P.Button, { key: "c", variant: "primary", iconEnd: "arrow_forward", onClick: B.nav("BEN-22-dados-recebidos", "padrao") }, "Continuar"),
        h(P.Button, { key: "o", variant: "secondary", iconEnd: t.icon, onClick: B.nav(t.volta[0], t.volta[1]) }, t.outro)
      ]
    });
  }

  window.Ben["BEN-18"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
