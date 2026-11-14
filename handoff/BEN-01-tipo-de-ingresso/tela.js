// BEN-01 · Tipo de ingresso.
// Figma 2643:31749 ("meia-entrada / 1 · final (banner A + cards)"): escolher entre ingresso inteira e meia-entrada.
// Inteira não exige comprovação e sai do módulo (o fluxo termina); meia-entrada abre a escolha da categoria (BEN-02).
// No fluxo da consulta, esta tela vem depois de "Sua solicitação foi aprovada" (BEN-25).
// Os dois cartões de ingresso são peças locais (.ben-tk), reconstruídas pixel a pixel do Figma (2643:31760 e 2643:31780):
// o recorte com picotes e a borda são o vetor original do Figma (img/ingresso-*.svg), e o texto, os botões e os ícones
// ficam em posição absoluta com as medidas do Figma. O DS não tem cartão de ingresso: proposta para o DS.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var img = function (n) { return BASE + "img/" + n; };

  function Ticket(o) {
    return h("div", { className: "ben-tk ben-tk-" + o.tipo },
      h("div", { className: "ben-tk-bg", "aria-hidden": "true" }, h("img", { src: img("ingresso-" + o.tipo + ".svg"), alt: "" })),
      h("div", { className: "ben-tk-text" },
        o.topo,
        h("div", { className: "ben-tk-head" },
          h("h2", { className: "ben-tk-title" }, o.titulo),
          h("p", { className: "ben-tk-desc" }, o.descricao)),
        h("button", { type: "button", className: "ben-tk-btn ben-tk-btn-" + o.botao, onClick: o.onClick },
          h("span", null, o.acao),
          h("img", { src: img(o.botao === "primary" ? "seta-branca.svg" : "seta-verde.svg"), alt: "", width: 16, height: 16 }))),
      h("div", { className: "ben-tk-side", "aria-hidden": "true" },
        h("img", { className: "ben-tk-side-icon", src: img("icone-" + o.tipo + ".svg"), alt: "" }),
        h("p", { className: "ben-tk-side-label" }, o.selo)));
  }

  function Screen() {
    return B.Page({
      header: "Compra de ingresso", progress: false,
      title: "Chegou a hora de comprar seu ingresso!",
      subtitle: "Estudantes, professores, PCDs e outros grupos têm direito a meia-entrada.",
      legal: true,
      children: h("section", { className: "ben-escolha", "aria-labelledby": "ben-escolha-q" },
        h("p", { className: "ben-escolha-q", id: "ben-escolha-q" }, "Qual tipo de ingresso você quer comprar?"),
        h("div", { className: "ben-tickets" },
          Ticket({ tipo: "inteira", titulo: "Inteira", descricao: "Sem comprovação, compra rápida em poucos cliques.",
            topo: h("p", { className: "ben-tk-kicker" }, "Compra mais rápida"),
            botao: "primary", acao: "Comprar inteira", // Inteira não pede comprovante: a validação termina e a pessoa sai do módulo para a área do cliente (AREA-01). Proposta do hub: o Figma não desenha a saída.
            selo: "INTEIRA", onClick: B.nav("AREA-01-meu-cadastro", "") }),
          Ticket({ tipo: "meia", titulo: "Meia-entrada", descricao: "Para estudantes, professores, PcD e outros públicos com direito.",
            topo: h("span", { className: "ben-tk-badge" }, "Exige comprovação de documentos."),
            botao: "outline", acao: "Comprar meia-entrada", selo: h(React.Fragment, null, "MEIA", h("br"), "ENTRADA"),
            onClick: B.nav("BEN-02-categorias", "padrao") })))
    });
  }

  window.Ben["BEN-01"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
