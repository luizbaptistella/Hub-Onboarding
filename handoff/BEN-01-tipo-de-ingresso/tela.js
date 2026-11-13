// BEN-01 · Tipo de ingresso.
// Primeira tela do módulo de benefícios (Figma 2643:31749): escolher entre ingresso inteiro e meia-entrada.
// Inteira não exige comprovação e sai do módulo (o fluxo termina); meia-entrada abre a escolha da categoria (BEN-02).
// No fluxo da consulta, esta tela vem depois de "Sua solicitação foi aprovada" (BEN-25).
// Os dois cartões são peças locais (.ben-ticket): o DS não tem cartão de ingresso. Proposta para o DS.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({
      header: "Compra de ingresso", progress: false,
      title: "Chegou a hora de comprar seu ingresso!",
      subtitle: "Estudantes, professores, PCDs e outros grupos têm direito a meia-entrada.",
      legal: true,
      children: h("div", { className: "ben-options" },
        h("p", { className: "est-motivos-title" }, "Qual tipo de ingresso você quer comprar?"),
        h("div", { className: "ben-ticket ben-ticket-bold" },
          h("p", { className: "ben-ticket-kicker" }, "Compra mais rápida"),
          h("p", { className: "ben-ticket-title" }, "Inteira"),
          h("p", { className: "ben-ticket-text" }, "Sem comprovação, compra rápida em poucos cliques."),
          h(P.Button, { variant: "secondary", size: "sm", iconEnd: "arrow_forward", onClick: function () {} }, "Comprar inteira")),
        h("div", { className: "ben-ticket" },
          h(P.Badge, { tone: "warning" }, "Exige comprovação"),
          h("p", { className: "ben-ticket-title" }, "Meia-entrada"),
          h("p", { className: "ben-ticket-text" }, "Para estudantes, professores, PcD e outros públicos com direito."),
          h(P.Button, { variant: "secondary", size: "sm", iconEnd: "arrow_forward", onClick: B.nav("BEN-02-categorias", "padrao") }, "Comprar meia-entrada")))
    });
  }

  window.Ben["BEN-01"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
