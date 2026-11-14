// BEN-05 · ID Jovem · método de validação.
// Figma 2643:32025 (frame chamado IDJovem-02): capturar o cartão e o QR Code pela câmera, ou inserir o código copiado do site do ID Jovem.
// Versão melhorada (pedido do produto): mesmo conteúdo do Figma, no padrão de cards grandes com ilustração da BEN-03 (2643:32379), peça local .ben-fmt.
// Ilustrações provisórias (img/mascote-*-provisorio.png): são as da carteirinha de estudante da BEN-03. Falta arte do mascote com o cartão ID Jovem
// e com o código do site. "Capturar QR Code" do Figma virou "Capturar cartão e QR Code": o caminho 1 fotografa o cartão e depois lê o QR Code.
// Sem rodapé, como na BEN-03.
(function () {
  "use strict";
  var h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var img = function (n) { return BASE + "img/" + n; };

  // tipo define o recorte da ilustração (mesmos valores da BEN-03): "fisica" para o cartão, "digital" para o celular.
  function Card(o) {
    return h("button", { type: "button", className: "ben-fmt ben-fmt-" + o.tipo, onClick: B.nav(o.to[0], o.to[1]) },
      h("span", { className: "ben-fmt-head" },
        h("span", { className: "ben-fmt-title" }, o.titulo),
        h("img", { className: "ben-fmt-chevron", src: img("chevron.svg"), alt: "", width: 22, height: 24 })),
      h("span", { className: "ben-fmt-art", "aria-hidden": "true" },
        h("img", { src: img(o.arte), alt: "" })));
  }

  function Screen() {
    return B.Page({
      title: "Validação ID Jovem",
      subtitle: "Selecione a forma como prefere validar seu benefício do ID Jovem.",
      children: h("div", { className: "ben-fmts", role: "group", "aria-label": "Forma de validação do ID Jovem" },
        Card({ tipo: "fisica", arte: "mascote-cartao-provisorio.png", titulo: "Capturar cartão e QR Code", to: ["BEN-15-tutorial-captura", "cartao-idjovem"] }),
        Card({ tipo: "digital", arte: "mascote-codigo-provisorio.png", titulo: "Inserir código ID Jovem", to: ["BEN-06-idjovem-acesse-o-site", "padrao"] }))
    });
  }

  window.Ben["BEN-05"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
