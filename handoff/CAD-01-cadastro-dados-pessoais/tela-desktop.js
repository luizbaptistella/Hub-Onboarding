// CAD-01 · Cadastro · Dados pessoais, versão desktop (1440 × 950). Figma 1619:13586.
// Layout do Figma; conteúdo do spec.md: CPF, data de nascimento, celular, e-mail, abas Brasileiro/Estrangeiro, Termos de Uso
// e novidades. Fora desta versão, por decisão: o "Código de Uso" e a "Verification checkbox" do Figma.
// Componentes do DS (window.PalmeirasOnboarding). Variante: props em data-props do #est-root (erro: "cpf" | "email" | "termos").
// Layout do desktop em acesso.css (.est-desk*), igual ao ENT-01 desktop.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement;
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var DESK = BASE + "../../assets/desktop/";
  var BACK = "../../../ENT-01-login/telas/desktop-padrao/screen.html";   // Voltar leva ao login (ENT-01)
  var ERR = {
    cpf: "CPF inválido. Use o formato 000.000.000-00.",
    email: "E-mail inválido. Use o formato nome@exemplo.com.",
    termos: "Para continuar, aceite os Termos de Uso."
  };

  function Screen(props) {
    var st = React.useState({ cpf: props.cpf || "", nascimento: props.nascimento || "", celular: props.celular || "", email: props.email || "" });
    var v = st[0], setV = st[1];

    function campo(name, label, preset, placeholder, autoComplete) {
      return h(P.TextField, { label: label, preset: preset, name: name, placeholder: placeholder, autoComplete: autoComplete,
        value: v[name], error: props.erro === name ? ERR[name] : undefined,
        onChange: function (e) { var val = e.target.value; setV(function (p) { var x = Object.assign({}, p); x[name] = val; return x; }); } });
    }

    return h("div", { className: "est-desk" },
      h("section", { className: "est-desk-work" },
        h("header", { className: "est-desk-nav" },
          h("div", { className: "est-desk-nav-start" },
            h("a", { className: "est-desk-back", href: BACK, "aria-label": "Voltar" }, h("img", { src: DESK + "arrow-left.svg", alt: "" })),
            h("div", { className: "est-desk-title" }, h("b", null, "Cadastro de Torcedor"), h("span", null, "Passo 1 de 4"))),
          h("div", { className: "est-desk-steps", "aria-hidden": "true" }, h("i", { className: "is-on" }), h("i", null), h("i", null), h("i", null)),
          h("div", { className: "est-desk-lang", "aria-hidden": "true" }, h("img", { src: DESK + "bandeira-br.png", alt: "" }), h("span", null, "PT-BR"), h("img", { src: DESK + "chevron-down.svg", alt: "" }))),
        h("div", { className: "est-desk-body" },
          h("div", { className: "est-desk-card" },
            h(P.PageHeading, { title: "Bem-vindo(a) ao Palmeiras", subtitle: "Crie o seu cadastro em poucos passos", tone: "brand", focusOnMount: false, documentTitle: false }),
            h(P.Tabs, { label: "Nacionalidade", items: [{ value: "Brasileiro", label: "Brasileiro" }, { value: "Estrangeiro", label: "Estrangeiro" }], defaultValue: "Brasileiro" }),
            h("form", { className: "est-form est-login-form", noValidate: true, onSubmit: function (e) { e.preventDefault(); } },
              campo("cpf", "Número do seu CPF", "cpf", "000.000.000-00", "off"),
              campo("nascimento", "Data de nascimento", "date", "DD/MM/AAAA", "bday"),
              campo("celular", "Número do seu celular", "phone", "(00) 00000-0000", "tel-national"),
              campo("email", "Seu e-mail", "email", "seuemail@exemplo.com", "email"),
              h("div", { className: "est-cad-checks" },
                h(P.Checkbox, { name: "termos", error: props.erro === "termos" ? ERR.termos : undefined },
                  "Li e concordo com os ", h(P.TextLink, { variant: "inline", href: "#" }, "Termos de Uso"), "."),
                h(P.Checkbox, { name: "marketing" }, "Quero receber novidades e ofertas do Palmeiras.")),
              h(P.Button, { variant: "primary", fullWidth: true, type: "submit" }, "Iniciar validação"))))),
      h("aside", { className: "est-desk-brand" },
        h("img", { className: "est-desk-photo", src: DESK + "escudo-camisa.jpg", alt: "" }),
        h("div", { className: "est-desk-copy" },
          h("p", { className: "est-desk-claim" }, "Onde quer que vá,", h("br"), "estamos juntos."),
          h("p", { className: "est-desk-claim-sub" }, "Acesse benefícios exclusivos, compre ingressos de forma", h("br"), "prioritária e faça parte da maior família das Américas."))));
  }

  window.Est.mount(Screen);
})();
