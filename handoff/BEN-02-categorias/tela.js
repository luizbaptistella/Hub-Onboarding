// BEN-02 · Categorias.
// "Qual é o seu benefício?" (Figma 2643:31726 e 2643:35845): seis categorias de meia-entrada.
// Cada categoria é o componente BenefitOption do Figma (2421:33718, "Botão de categoria de meia-entrada"), reconstruído pixel a pixel
// como peça local (.ben-opt) com os ícones originais do Figma (img/icone-*.svg). O OptionCard do DS tem borda, ícones e pesos diferentes.
// Proposta para o DS: BenefitOption. A nota do idoso também segue o Figma (2643:31742).
// Subtítulos de PcD, Jovem e Aposentado: proposta do hub. O Figma cita BPC/INSS, CadÚnico e "Comprovante de aposentadoria", mas BPC, CadÚnico
// e outros tipos de aposentadoria ficam fora desta fase (só INSS) e não estão habilitados no tenant Palmeiras.
// Variante "alternativa": mesma tela com a ordem de 2643:35845 (Jovem de baixa renda em 2º, PcD em 3º).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var img = function (n) { return BASE + "img/" + n; };

  // slug: variante de entrada da tela de destino (BEN-08 abre vazio; BEN-09 e BEN-10 abrem com nenhum documento escolhido); sem slug, "padrao".
  var CAT = {
    estudante: { icone: "estudante", title: "Estudante", description: "Carteirinha estudantil (CIE)", to: "BEN-03-estudante-formato" },
    pcd: { icone: "pcd", title: "Pessoa com deficiência", description: "Laudo médico", to: "BEN-08-pcd-laudo", slug: "vazio" },
    jovem: { icone: "jovem", title: "Jovem de baixa renda", description: "15 a 29 anos · ID Jovem", to: "BEN-05-idjovem-metodo" },
    professor: { icone: "professor", title: "Professor", description: "Rede pública ou particular · holerite", to: "BEN-09-professor-documento", slug: "fechado" },
    servidor: { icone: "servidor", title: "Servidor da rede pública de ensino", description: "Comprovante de vínculo", to: "BEN-10-servidor-documento", slug: "fechado" },
    aposentado: { icone: "aposentado", title: "Aposentado", description: "Aposentado pelo INSS", to: "BEN-13-aposentado-inss" }
  };
  var ORDEM = {
    fluxo: ["estudante", "pcd", "jovem", "professor", "servidor", "aposentado"],
    alternativa: ["estudante", "jovem", "pcd", "professor", "servidor", "aposentado"]
  };

  // BenefitOption: a linha inteira é o botão; ícone, título e apoio; chevron à direita.
  function Opcao(c) {
    return h("li", { key: c.icone },
      h("button", { type: "button", className: "ben-opt", onClick: function () { B.ctx.reset(); B.nav(c.to, c.slug || "padrao")(); } },
        h("span", { className: "ben-opt-icon", "aria-hidden": "true" }, h("img", { src: img("icone-" + c.icone + ".svg"), alt: "", width: 20, height: 20 })),
        h("span", { className: "ben-opt-text" },
          h("span", { className: "ben-opt-title" }, c.title),
          h("span", { className: "ben-opt-desc" }, c.description)),
        h("img", { className: "ben-opt-chevron", src: img("chevron.svg"), alt: "", width: 20, height: 20 })));
  }

  function Screen(props) {
    var lista = (ORDEM[props.ordem] || ORDEM.fluxo).map(function (k) { return CAT[k]; });
    return B.Page({
      title: "Qual é o seu benefício?",
      subtitle: "Escolha sua categoria. Na próxima etapa você envia o comprovante.",
      legal: true,
      children: h("div", { className: "ben-cats" },
        h("ul", { className: "ben-opts", "aria-label": "Categorias de meia-entrada" }, lista.map(Opcao)),
        h("div", { className: "ben-nota" },
          h("img", { src: img("info.svg"), alt: "", width: 16, height: 16 }),
          h("p", null, "Tem 60 anos ou mais? Sua meia-entrada é aplicada automaticamente pela idade.")))
    });
  }

  window.Ben["BEN-02"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
