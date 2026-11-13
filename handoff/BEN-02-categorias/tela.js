// BEN-02 · Categorias.
// "Qual é o seu benefício?" (Figma 2643:31726 e 2643:35845): seis categorias de meia-entrada, uma por OptionCard do DS.
// Subtítulos de PcD, Jovem e Aposentado: proposta do hub. O Figma cita BPC/INSS, CadÚnico e "Comprovante de aposentadoria", mas BPC, CadÚnico
// e outros tipos de aposentadoria ficam fora desta fase (só INSS) e não estão habilitados no tenant Palmeiras.
// A nota do idoso lembra que a meia-entrada dele é automática pela idade (60 anos ou mais) e não é categoria.
// Variante "alternativa": mesma tela com a ordem de 2643:35845 (Jovem de baixa renda em 2º, PcD em 3º).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var CAT = {
    estudante: { icon: "school", title: "Estudante", description: "Carteirinha estudantil (CIE)", to: "BEN-03-estudante-formato" },
    pcd: { icon: "accessible", title: "Pessoa com deficiência", description: "Laudo médico", to: "BEN-08-pcd-laudo" },
    jovem: { icon: "badge", title: "Jovem de baixa renda", description: "15 a 29 anos · ID Jovem", to: "BEN-05-idjovem-metodo" },
    professor: { icon: "cast_for_education", title: "Professor", description: "Rede pública ou particular · holerite", to: "BEN-09-professor-documento" },
    servidor: { icon: "apartment", title: "Servidor da rede pública de ensino", description: "Comprovante de vínculo", to: "BEN-10-servidor-documento" },
    aposentado: { icon: "elderly", title: "Aposentado", description: "Aposentado pelo INSS", to: "BEN-13-aposentado-inss" }
  };
  var ORDEM = {
    fluxo: ["estudante", "pcd", "jovem", "professor", "servidor", "aposentado"],
    alternativa: ["estudante", "jovem", "pcd", "professor", "servidor", "aposentado"]
  };

  function Screen(props) {
    var lista = (ORDEM[props.ordem] || ORDEM.fluxo).map(function (k) { return CAT[k]; });
    return B.Page({
      title: "Qual é o seu benefício?",
      subtitle: "Escolha sua categoria. Na próxima etapa você envia o comprovante.",
      legal: true,
      children: [
        B.Options(lista, function (o) { B.nav(o.to, "padrao")(); }),
        h("div", { key: "nota", className: "ben-note" },
          h("span", { className: "po-icon", "aria-hidden": "true" }, "info"),
          h("span", null, "Tem 60 anos ou mais? Sua meia-entrada é aplicada automaticamente pela idade."))
      ]
    });
  }

  window.Ben["BEN-02"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
