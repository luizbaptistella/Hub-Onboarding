// BEN-11 · Dados funcionais (Professor e Servidor da rede pública).
// Figma: 2643:34044, 34161, 34345 e 34111 (4 campos) e 2643:34227, 34268 e 34307 (5 campos, com Cargo).
// O formulário aparece depois da escolha do comprovante e antes do envio. Os selects dependem de dados da rede (a definir).
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS): mostra o erro em cada campo vazio e foca o primeiro.
// props.cargo = true mostra o campo Cargo e o rótulo "Órgão empregador / Secretaria".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var s = React.useState({ rede: "", local: "", orgao: "", matricula: "", cargo: "" }), f = s[0], set = s[1];
    var e = React.useState({}), erros = e[0], setErros = e[1];
    var CAMPOS = [["rede", "Selecione a rede de ensino."], ["local", "Selecione o estado e o município da rede."], ["orgao", "Selecione o órgão empregador."], ["matricula", "Informe a matrícula funcional."]];
    if (props.cargo) CAMPOS.push(["cargo", "Informe o cargo."]);
    function on(k) { return function (ev) { var n = Object.assign({}, f); n[k] = ev.target.value; set(n); var m = Object.assign({}, erros); delete m[k]; setErros(m); }; }
    function enviar() {
      var m = {}; CAMPOS.forEach(function (c) { if (!String(f[c[0]]).trim()) m[c[0]] = c[1]; });
      setErros(m);
      if (Object.keys(m).length) { B.focusFirst(CAMPOS.map(function (c) { return "ben-" + c[0]; }).filter(function (id) { return m[id.slice(4)]; })); return; }
      B.nav("BEN-15-tutorial-captura", "holerite")();
    }
    return B.Page({
      header: "Dados funcionais", fill: true,
      title: "Dados funcionais", subtitle: "Preencha os dados abaixo para continuar o cadastro do servidor.",
      children: h("div", { className: "est-form" },
        h(P.Select, { id: "ben-rede", label: "Rede de ensino", options: ["Rede estadual", "Rede municipal", "Rede federal"], placeholder: "Selecione a rede", value: f.rede, error: erros.rede, onChange: on("rede") }),
        h(P.Select, { id: "ben-local", label: "Estado e município da rede", options: ["São Paulo, SP", "Campinas, SP", "Santos, SP"], placeholder: "Selecione o estado e o município", value: f.local, error: erros.local, onChange: on("local") }),
        h(P.Select, { id: "ben-orgao", label: props.cargo ? "Órgão empregador / Secretaria" : "Órgão empregador", options: ["Secretaria da Educação"], placeholder: "Selecione o órgão empregador", value: f.orgao, error: erros.orgao, onChange: on("orgao") }),
        h(P.TextField, { id: "ben-matricula", label: "Matrícula funcional", placeholder: "000000", value: f.matricula, error: erros.matricula, onChange: on("matricula") }),
        props.cargo ? h(P.TextField, { id: "ben-cargo", label: "Cargo", placeholder: "Digite o cargo", value: f.cargo, error: erros.cargo, onChange: on("cargo") }) : null),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-11"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
