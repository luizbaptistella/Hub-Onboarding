// BEN-11 · Dados funcionais (Professor e Servidor da rede pública).
// Figma: 2643:34044, 34161, 34345 e 34111 (4 campos) e 2643:34227, 34268 e 34307 (5 campos, com Cargo).
// O formulário aparece depois da escolha do comprovante e antes do envio. Os selects dependem de dados da rede (a definir).
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS): mostra o erro em cada campo vazio e foca o primeiro.
// props.cargo = true mostra o campo Cargo e o rótulo "Órgão empregador / Secretaria".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  // Tutorial de foto por documento (slugs de BEN-15). Sem parâmetro, cai no holerite.
  var TUTORIAL_FOTO = { cndb: "cndb", funcional: "carteira-funcional", holerite: "holerite" };

  // A matrícula e o órgão passam a ser cadastrados (decisão do produto). Quando já existem no cadastro, o formulário chega preenchido (props.valores).
  function Screen(props) {
    // Valores: os do cadastro (props.valores) ou, sem eles, os já digitados (Ben.ctx.form, voltam preenchidos ao usar Voltar).
    var v = props.valores || B.ctx.get().form || {};
    // doc e modo que chegaram pela URL ficam na sessão (telas seguintes, como "Revisar dados" da BEN-24, leem de lá).
    React.useEffect(function () { var q = new URLSearchParams(window.location.search); if (q.get("doc") && q.get("modo")) B.ctx.set({ doc: q.get("doc"), modo: q.get("modo"), formulario: props.cargo ? "cinco-campos" : "quatro-campos" }); }, []);
    var s = React.useState({ rede: v.rede || "", local: v.local || "", orgao: v.orgao || "", matricula: v.matricula || "", cargo: v.cargo || "" }), f = s[0], set = s[1];
    var e = React.useState({}), erros = e[0], setErros = e[1];
    var CAMPOS = [["rede", "Selecione a rede de ensino."], ["local", "Selecione o estado e o município da rede."], ["orgao", "Selecione o órgão empregador."], ["matricula", "Informe a matrícula funcional."]];
    if (props.cargo) CAMPOS.push(["cargo", "Informe o cargo."]);
    function on(k) { return function (ev) { var n = Object.assign({}, f); n[k] = ev.target.value; set(n); if (!props.valores) B.ctx.set({ form: n }); var m = Object.assign({}, erros); delete m[k]; setErros(m); }; }
    function enviar() {
      var m = {}; CAMPOS.forEach(function (c) { if (!String(f[c[0]]).trim()) m[c[0]] = c[1]; });
      setErros(m);
      if (Object.keys(m).length) { B.focusFirst(CAMPOS.map(function (c) { return "ben-" + c[0]; }).filter(function (id) { return m[id.slice(4)]; })); return; }
      // Foto leva ao tutorial do comprovante escolhido (BEN-15); upload leva ao tutorial do upload (BEN-19).
      // doc e modo vêm da URL; sem URL (volta da BEN-24, abertura direta) valem os guardados na sessão (Ben.ctx).
      var q = new URLSearchParams(window.location.search), c = B.ctx.get(), modo = q.get("modo") || c.modo, doc = q.get("doc") || c.doc;
      if (modo === "upload") B.nav("BEN-19-upload-tutorial", "identidade")();
      else B.nav("BEN-15-tutorial-captura", TUTORIAL_FOTO[doc] || "holerite")();
    }
    return B.Page({
      header: "Dados funcionais", fill: true,
      title: "Dados funcionais", subtitle: "Preencha os dados abaixo para continuar o cadastro do servidor.",
      children: h("div", { className: "est-form", onKeyDown: B.onEnter(enviar) },
        h(P.Dropdown, { id: "ben-rede", label: "Nome da escola", options: ["Rede estadual", "Rede municipal", "Rede federal"], placeholder: "Selecione a rede", value: f.rede, error: erros.rede, onChange: on("rede") }),
        h(P.Dropdown, { id: "ben-local", label: "Estado e município da rede", options: ["São Paulo, SP", "Campinas, SP", "Santos, SP"], placeholder: "Selecione o estado e o município", value: f.local, error: erros.local, onChange: on("local") }),
        h(P.Dropdown, { id: "ben-orgao", label: props.cargo ? "Órgão empregador / Secretaria" : "Órgão empregador", options: ["Secretaria da Educação"], placeholder: "Selecione o órgão empregador", value: f.orgao, error: erros.orgao, onChange: on("orgao") }),
        h(P.TextField, { id: "ben-matricula", label: "Matrícula funcional", placeholder: "000000", value: f.matricula, error: erros.matricula, onChange: on("matricula") }),
        props.cargo ? h(P.TextField, { id: "ben-cargo", label: "Cargo", placeholder: "Digite o cargo", value: f.cargo, error: erros.cargo, onChange: on("cargo") }) : null),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-11"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
