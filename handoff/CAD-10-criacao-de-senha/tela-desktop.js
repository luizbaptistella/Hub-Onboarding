// CAD-10 · Criação de senha, versão desktop (1440 × 950). Figma 2173:31712 (estados em 2173:30869 a 2173:31580).
// Layout do Figma; conteúdo e regras do spec.md: os 4 requisitos mudam ao digitar (A.Rules), erro por campo,
// notificação no topo para senha já usada e termo do Palmeiras, e o estado Carregando.
// Props (data-props do #est-root): senha, confirma, erro ("obrigatorios" | "requisitos" | "diferentes"),
// aviso ("usada" | "palmeiras") e carregando (true). Casca desktop: A.Desk em acesso.js.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, A = window.Acesso, h = React.createElement;
  var VOLTAR = "../../../CAD-09-primeiro-acesso-criar-senha/telas/desktop-padrao/screen.html";
  var MSG = {
    obrigatoria: "Digite sua senha",
    confirma: "Repita sua senha",
    requisitos: "A senha não atende aos requisitos.",
    diferentes: "As senhas não coincidem."
  };
  var AVISO = {
    usada: { title: "Senha já utilizada.", text: "Você não pode repetir as 2 últimas senhas. Crie uma senha diferente." },
    palmeiras: { title: "Senha muito frágil.", text: "Não utilize termos relacionados ao Palmeiras, incluindo Palmeiras e SEP (Sociedade Esportiva Palmeiras), pois tornam a senha mais previsível." }
  };

  function Screen(props) {
    var st = React.useState({ senha: props.senha || "", confirma: props.confirma || "" });
    var v = st[0], setV = st[1];
    function digitar(name) {
      return function (e) { var val = e.target.value; setV(function (p) { var x = Object.assign({}, p); x[name] = val; return x; }); };
    }
    var erro = props.erro, aviso = props.aviso ? AVISO[props.aviso] : null;
    var errSenha = erro === "obrigatorios" ? MSG.obrigatoria : erro === "requisitos" ? MSG.requisitos : undefined;
    var errConfirma = erro === "obrigatorios" ? MSG.confirma : erro === "diferentes" ? MSG.diferentes : undefined;

    var cartao;
    if (props.carregando) {
      cartao = h("div", { className: "est-desk-loading" },
        h(A.Logo, { size: "lg" }),
        h("div", { className: "est-loadbar", role: "progressbar", "aria-label": "Carregando informações" }, h("span", { className: "est-loadbar-fill" })),
        h("p", { className: "est-load-text" }, "Carregando informações..."));
    } else {
      cartao = h(React.Fragment, null,
        h(P.PageHeading, { title: "Crie sua senha", subtitle: "Defina uma senha forte para seu acesso.", tone: "brand", focusOnMount: false, documentTitle: false }),
        aviso ? h(P.Alert, { tone: "danger", title: aviso.title }, aviso.text) : null,
        h("form", { className: "est-form est-login-form", noValidate: true, onSubmit: function (e) { e.preventDefault(); } },
          h(P.TextField, { label: "Nova senha", preset: "password", name: "senha", placeholder: "Insira sua senha", autoComplete: "new-password",
            value: v.senha, error: errSenha, onChange: digitar("senha") }),
          h(P.TextField, { label: "Confirmar senha", preset: "password", name: "confirma", placeholder: "Repita sua senha", autoComplete: "new-password",
            value: v.confirma, error: errConfirma, onChange: digitar("confirma") }),
          h(A.Rules, { value: v.senha }),
          h(P.Button, { variant: "primary", fullWidth: true, type: "submit" }, "Confirmar")));
    }
    return A.Desk({ back: VOLTAR, step: 1, footer: true, children: cartao });
  }

  window.Est.mount(Screen);
})();
