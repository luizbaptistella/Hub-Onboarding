// BEN-03 · Estudante · formato da carteirinha.
// Figma 2643:32379 (frame chamado IDJovem-02, mas o conteúdo é de estudante).
// A pessoa escolhe se a carteirinha é física ou digital. O toque no card avança; não há botão de continuar.
// Física vai direto ao tutorial do QR Code (o passo a passo da física, com selfie, saiu do fluxo); Digital abre o passo a passo da digital (BEN-04).
// Os dois cards são peças locais (.ben-fmt), reconstruídas pixel a pixel do Figma (2643:32390 e 2643:32396): borda #46b780 de 1,5 px,
// título verde, chevron e a ilustração do mascote (img/mascote-carteirinha-*.png) recortada como no Figma. Sem rodapé, como no Figma.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var img = function (n) { return BASE + "img/" + n; };

  function Card(o) {
    return h("button", { type: "button", className: "ben-fmt ben-fmt-" + o.tipo, onClick: B.nav(o.to[0], o.to[1]) },
      h("span", { className: "ben-fmt-head" },
        h("span", { className: "ben-fmt-title" }, o.titulo),
        h("img", { className: "ben-fmt-chevron", src: img("chevron.svg"), alt: "", width: 22, height: 24 })),
      h("span", { className: "ben-fmt-art", "aria-hidden": "true" },
        h("img", { src: img("mascote-carteirinha-" + o.tipo + ".png"), alt: "" })));
  }

  function Screen() {
    return B.Page({
      header: "Validação estudantil",
      title: "Quase lá! Agora só falta verificar seus dados",
      subtitle: "Primeiramente, selecione o formato da sua carteirinha de estudante para iniciar a validação.",
      children: h("div", { className: "ben-fmts", role: "group", "aria-label": "Formato da carteirinha de estudante" },
        Card({ tipo: "fisica", titulo: "Carteirinha Física", to: ["BEN-15-tutorial-captura", "qr-estudante"] }),
        Card({ tipo: "digital", titulo: "Carteirinha Digital", to: ["BEN-04-estudante-passo-a-passo", "digital"] }))
    });
  }

  window.Ben["BEN-03"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
