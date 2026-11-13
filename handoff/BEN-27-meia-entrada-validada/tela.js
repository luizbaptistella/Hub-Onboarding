// BEN-27 · Meia-entrada já validada.
// Figma: 2643:32623 a 32809 (sete telas, uma por público). Só muda o nome do público no banner; o desconto é 50%.
// O banner é peça local (.ben-banner): o DS não tem banner de ingresso. Proposta para o DS.
// No Figma o rótulo do conector não bate com o banner em três telas (32685, 32716 e 32747); aqui cada variante usa o público do banner:
//   32623 Estudante · 32654 Idoso · 32685 PCD · 32716 Professor (Rede pública de ensino) · 32747 ID Jovem · 32778 Servidor (Rede pública de ensino) · 32809 Aposentado
// props.publico = "estudante" | "idoso" | "pcd" | "professor" | "idjovem" | "servidor" | "aposentado".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var PUBLICOS = { estudante: "Estudante", idoso: "Idoso", pcd: "PCD", professor: "Professor (Rede pública de ensino)",
    idjovem: "ID Jovem", servidor: "Servidor (Rede pública de ensino)", aposentado: "Aposentado" };

  function Screen(props) {
    var nome = PUBLICOS[props.publico] || PUBLICOS.estudante;
    return B.Page({ tone: "brand", progress: false, legal: true,
      title: "Meia-entrada já validada!",
      subtitle: "Seu benefício de meia-entrada já está validado. Clique no banner abaixo para comprar seu ingresso com desconto.",
      children: h("div", { className: "ben-banner" },
        h("span", { className: "ben-banner-badge" }, "MEIA-ENTRADA"),
        h("p", { className: "ben-banner-who" }, nome),
        h("p", { className: "ben-banner-text" }, "Você ganhou"),
        h("p", { className: "ben-banner-pct" }, "50", h("small", null, "%")),
        h("p", { className: "ben-banner-text" }, "de desconto no seu ingresso"),
        h(P.Button, { variant: "secondary", iconEnd: "arrow_forward", onClick: function () {} }, "Comprar ingresso com desconto"))
    });
  }

  window.Ben["BEN-27"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
