// CAD-07 · Endereço, versão desktop (1440 × 950). Figma 1845:55450 (vazio) e 1868:56278 (preenchido).
// Layout do Figma; título, subtítulo, campos, regras e erros do spec.md. Cidade fica desativada até escolher o estado.
// Props (data-props do #est-root): cep, rua, numero, complemento, uf, cidade e erro (true).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, A = window.Acesso, h = React.createElement;
  var VOLTAR = "../../../CAD-06-e-mail-verificado/screen.html";
  var UFS = ["SP", "RJ", "MG", "PR", "RS", "BA", "PE", "DF"];
  var CIDADES = { SP: ["São Paulo", "Campinas"], RJ: ["Rio de Janeiro", "Niterói"] };

  function Screen(props) {
    var st = React.useState({ cep: props.cep || "", rua: props.rua || "", numero: props.numero || "", complemento: props.complemento || "",
      uf: props.uf || "", cidade: props.cidade || "", semComp: false });
    var v = st[0], setV = st[1];
    function set(name) {
      return function (e) { var val = e.target.value; setV(function (p) { var x = Object.assign({}, p); x[name] = val; return x; }); };
    }
    var erro = Boolean(props.erro);
    return A.Desk({ back: VOLTAR, step: 1, footer: true, children: h(React.Fragment, null,
      h(P.PageHeading, { title: "Qual é o seu endereço?", subtitle: "Informe onde você mora para concluir o cadastro.", tone: "neutral", focusOnMount: false, documentTitle: false }),
      h("form", { className: "est-form est-login-form", noValidate: true, onSubmit: function (e) { e.preventDefault(); } },
        h(P.TextField, { label: "CEP", preset: "cep", name: "cep", placeholder: "00000-000", required: true, autoComplete: "postal-code",
          value: v.cep, error: erro ? "CEP inválido. Use o formato 00000-000." : undefined, onChange: set("cep") }),
        h(P.TextField, { label: "Rua", name: "rua", placeholder: "Nome da rua", required: true, autoComplete: "address-line1",
          value: v.rua, error: erro && !v.rua ? "Informe o nome da rua." : undefined, onChange: set("rua") }),
        h("div", { className: "est-cad-row" },
          h(P.TextField, { label: "Número", name: "numero", placeholder: "000", required: true, value: v.numero, onChange: set("numero") }),
          h(P.TextField, { label: "Complemento", name: "complemento", placeholder: "Apto, bloco", autoComplete: "address-line2",
            value: v.complemento, disabled: v.semComp, onChange: set("complemento") })),
        h(P.Checkbox, { name: "sem-complemento", checked: v.semComp, onChange: function (on) { setV(function (p) { return Object.assign({}, p, { semComp: on, complemento: on ? "" : p.complemento }); }); } },
          "Não possuo complemento"),
        h("div", { className: "est-cad-row" },
          h(P.Select, { label: "Cidade", name: "cidade", options: CIDADES[v.uf] || [], placeholder: "Selecione a cidade", required: true,
            disabled: !v.uf, value: v.cidade, onChange: set("cidade") }),
          h(P.Select, { label: "Estado", name: "uf", options: UFS, placeholder: "Selecione", required: true, value: v.uf,
            onChange: function (e) { var uf = e.target.value; setV(function (p) { return Object.assign({}, p, { uf: uf, cidade: "" }); }); } })),
        h(P.Button, { variant: "primary", fullWidth: true, type: "submit" }, "Continuar"))) });
  }

  window.Est.mount(Screen);
})();
