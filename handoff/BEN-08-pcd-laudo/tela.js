// BEN-08 · PcD · dados do laudo médico.
// Figma 2643:31941 (vazio) e 2643:31982 (preenchido). Cinco campos antes do envio do laudo.
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS): mostra o erro em cada campo vazio e foca o primeiro.
// Os valores do Figma preenchido (CRM 123456, SP, 123.456.789-00, J06.9, 15/08/2026) são exemplos.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
  var CIDS = ["J06.9", "F84.0", "G80.9", "H54.0", "Q90.9"];
  var CAMPOS = [["crm", "Informe o CRM do médico."], ["uf", "Selecione o estado do CRM."], ["doc", "Informe o CPF ou o CNPJ do médico."], ["cid", "Selecione o código CID-10."], ["data", "Informe a data do laudo."]];

  function Screen(props) {
    var v = props.valores || {};
    var s = React.useState({ crm: v.crm || "", uf: v.uf || "", doc: v.doc || "", cid: v.cid || "", data: v.data || "" }), f = s[0], set = s[1];
    var e = React.useState({}), erros = e[0], setErros = e[1];
    function on(k) { return function (ev) { var n = Object.assign({}, f); n[k] = ev.target.value; set(n); var m = Object.assign({}, erros); delete m[k]; setErros(m); }; }
    function enviar() {
      var m = {}; CAMPOS.forEach(function (c) { if (!String(f[c[0]]).trim()) m[c[0]] = c[1]; });
      setErros(m);
      var vazios = Object.keys(m);
      if (vazios.length) { B.focusFirst(CAMPOS.map(function (c) { return "ben-" + c[0]; }).filter(function (id) { return m[id.slice(4)]; })); return; }
      B.nav("BEN-15-tutorial-captura", "laudo")();
    }
    return B.Page({
      header: "Laudo Médico", fill: true,
      title: "Laudo Médico", subtitle: "Preencha corretamente os dados do laudo médico antes de fotografá-lo.",
      children: h("div", { className: "est-form" },
        h(P.TextField, { id: "ben-crm", label: "CRM do médico", placeholder: "000000", value: f.crm, error: erros.crm, onChange: on("crm") }),
        h(P.Select, { id: "ben-uf", label: "Estado", options: UFS, placeholder: "UF", value: f.uf, error: erros.uf, onChange: on("uf") }),
        h(P.TextField, { id: "ben-doc", label: "CNPJ ou CPF do médico", placeholder: "000.000.000-00", value: f.doc, error: erros.doc, onChange: on("doc") }),
        h(P.Select, { id: "ben-cid", label: "Código CID-10", options: CIDS, placeholder: "Selecione o CID", value: f.cid, error: erros.cid, onChange: on("cid") }),
        h(P.TextField, { id: "ben-data", label: "Data do Laudo", placeholder: "DD/MM/AAAA", value: f.data, error: erros.data, onChange: on("data") })),
      actions: h(P.Button, { variant: "primary", iconEnd: "arrow_forward", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-08"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
