// BEN-08 · PcD · dados do laudo médico.
// Figma 2643:31941 (vazio) e 2643:31982 (preenchido). Cinco campos antes do envio do laudo.
// O botão Continuar fica sempre ativo e valida ao enviar (regra do DS): mostra o erro em cada campo vazio e foca o primeiro.
// Depois do formulário, a pessoa escolhe entre fotografar o laudo com a câmera ou enviar um PDF (BEN-31).
// Os valores do Figma preenchido (CRM 123456, SP, 123.456.789-00, J06.9, 15/08/2026) são exemplos.
// Layout do Figma: título verde (PageHeading sem tom neutro), CRM e Estado na mesma linha (Estado com width "short" do DS, 128px; no Figma 98px),
// 16px entre os campos (.ben-form) e "Continuar" sem seta. A data usa o preset "date" do DS (máscara DD/MM/AAAA).
// Os ícones de ajuda (?) ao lado dos rótulos do Figma não têm texto definido nem slot no TextField do DS: ficaram de fora.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
  var CIDS = ["J06.9", "F84.0", "G80.9", "H54.0", "Q90.9"];
  var CAMPOS = [["crm", "Informe o CRM do médico."], ["uf", "Selecione o estado do CRM."], ["doc", "Informe o CPF ou o CNPJ do médico."], ["cid", "Selecione o código CID-10."], ["data", "Informe a data do laudo."]];

  // Formato de cada campo (além de vazio). Devolve a mensagem de erro ou "".
  function formato(k, valor) {
    var t = String(valor).trim(), d = t.replace(/\D/g, "");
    if (k === "crm") return /^\d{3,8}$/.test(t) ? "" : "Informe o CRM só com números.";
    if (k === "doc") return d.length === 11 || d.length === 14 ? "" : "Informe um CPF (11 dígitos) ou um CNPJ (14 dígitos).";
    if (k === "data") {
      var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(t); if (!m) return "Informe a data no formato DD/MM/AAAA.";
      var dt = new Date(+m[3], +m[2] - 1, +m[1]);
      return dt.getFullYear() === +m[3] && dt.getMonth() === +m[2] - 1 && dt.getDate() === +m[1] && dt <= new Date() ? "" : "Informe uma data de laudo válida.";
    }
    return "";
  }

  function Screen(props) {
    var v = props.valores || {};
    var s = React.useState({ crm: v.crm || "", uf: v.uf || "", doc: v.doc || "", cid: v.cid || "", data: v.data || "" }), f = s[0], set = s[1];
    var e = React.useState({}), erros = e[0], setErros = e[1];
    function on(k) { return function (ev) { var n = Object.assign({}, f); n[k] = ev.target.value; set(n); var m = Object.assign({}, erros); delete m[k]; setErros(m); }; }
    function enviar() {
      var m = {}; CAMPOS.forEach(function (c) { if (!String(f[c[0]]).trim()) m[c[0]] = c[1]; else { var fm = formato(c[0], f[c[0]]); if (fm) m[c[0]] = fm; } });
      setErros(m);
      var vazios = Object.keys(m);
      if (vazios.length) { B.focusFirst(CAMPOS.map(function (c) { return "ben-" + c[0]; }).filter(function (id) { return m[id.slice(4)]; })); return; }
      B.nav("BEN-31-pcd-como-enviar", "padrao")();
    }
    return B.Page({
      header: "Laudo Médico", fill: true, tone: "brand",
      title: "Laudo Médico", subtitle: "Preencha corretamente os dados do laudo médico antes de enviá-lo.",
      children: h("div", { className: "ben-form", onKeyDown: B.onEnter(enviar) },
        h("div", { className: "ben-form-row" },
          h(P.TextField, { id: "ben-crm", label: "CRM do médico", placeholder: "000000", inputMode: "numeric", value: f.crm, error: erros.crm, onChange: on("crm") }),
          h(P.Dropdown, { id: "ben-uf", label: "Estado", width: "short", options: UFS, placeholder: "UF", value: f.uf, error: erros.uf, onChange: on("uf") })),
        h(P.TextField, { id: "ben-doc", label: "CNPJ ou CPF do médico", placeholder: "000.000.000-00", inputMode: "numeric", value: f.doc, error: erros.doc, onChange: on("doc") }),
        h(P.Dropdown, { id: "ben-cid", label: "Código CID-10", options: CIDS, placeholder: "Selecione o CID", value: f.cid, error: erros.cid, onChange: on("cid") }),
        h(P.TextField, { id: "ben-data", label: "Data do Laudo", preset: "date", placeholder: "DD/MM/AAAA", value: f.data, error: erros.data, onChange: on("data") })),
      actions: h(P.Button, { variant: "primary", onClick: enviar }, "Continuar")
    });
  }

  window.Ben["BEN-08"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
