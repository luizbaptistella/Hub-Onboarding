// Peças comuns das telas de validação de benefício (BEN-01 em diante, meia-entrada).
// Depende de estrangeiro.js (window.Est: barra de status e montagem) e do bundle do DS (window.PalmeirasOnboarding).
// window.Ben.Page: moldura de página (barra de status, AppHeader com "Etapa 4 de 4", título, conteúdo e ações).
// Botões sempre ativos: validam ao enviar, mostram o erro no campo e levam o foco ao primeiro erro (Ben.focusFirst).
// window.Ben.go / path: navegação entre telas do hub. Dentro de iframe (hub, gerador) a navegação por timer não acontece.
// window.Ben.IMG: imagens de apoio (as ilustrações do Figma ainda não foram exportadas; usam as do fluxo de documento).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement;
  var ROOT = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var HANDOFF = ROOT + "handoff/";

  // iframe do hub ou página do gerador (build-tools/beneficio/gen-*.html, que renderiza todas as variantes numa página só).
  function isEmbedded() {
    try { if (window.top !== window.self) return true; } catch (e) { return true; }
    return Boolean(document.querySelector("section[data-slug]"));
  }
  // slug "" = a tela só tem screen.html na raiz da pasta (ex.: AREA-01).
  function path(folder, slug) { return HANDOFF + folder + (slug === "" ? "" : "/telas/" + (slug || "padrao")) + "/screen.html"; }
  function go(folder, slug) { if (isEmbedded()) return; location.assign(path(folder, slug)); }
  // Clique do usuário: navega mesmo dentro do hub (a miniatura não clica).
  function nav(folder, slug) { return function () { location.assign(path(folder, slug)); }; }

  var IMG = {
    passo1: HANDOFF + "DOC-03-crnm-tutorial-frente/img/passo-1.jpg",
    passo2: HANDOFF + "DOC-03-crnm-tutorial-frente/img/passo-2.jpg",
    passo3: HANDOFF + "DOC-03-crnm-tutorial-frente/img/passo-3.jpg",
    enquadrando: HANDOFF + "DOC-04-crnm-camera-frente/img/camera-enquadrando.jpg",
    enquadrado: HANDOFF + "DOC-04-crnm-camera-frente/img/camera-enquadrado.jpg",
    foto: HANDOFF + "DOC-05-crnm-confirmacao-frente/img/frente.jpg"
  };

  // Moldura padrão: barra de status, AppHeader com etapa, título e subtítulo, conteúdo e ações no rodapé.
  // opts.header: título do AppHeader (padrão "Validação de benefício"); opts.progress: { current, total } ou false.
  function Page(o) {
    var header = o.header || "Validação de benefício";
    return h("div", { className: "est-device" },
      h(window.Est.StatusBar),
      h(P.AppHeader, { back: o.back === false ? false : { label: "Voltar" }, title: header,
        progress: o.progress === false ? undefined : (o.progress || { current: 4, total: 4 }), language: false, help: o.help === false ? false : { label: "Ajuda" } }),
      h("main", { className: "est-body" + (o.fill ? " est-body-fill" : "") },
        o.title ? h(P.PageHeading, { tone: o.tone || "neutral", focusOnMount: false, documentTitle: false, title: o.title, subtitle: o.subtitle }) : null,
        o.children,
        o.actions ? h("div", { className: "est-actions" }, o.actions) : null),
      o.legal ? h("div", { className: "est-legal" }, h(P.LegalFooter, null)) : null);
  }

  // Lista de opções com um card por categoria (BenefitOption do Figma → OptionCard do DS).
  function Options(list, onPick) {
    return h("div", { className: "ben-options" }, list.map(function (o) {
      return h(P.OptionCard, { key: o.title, icon: o.icon, title: o.title, description: o.description, onClick: function () { onPick && onPick(o); } });
    }));
  }

  // Validar ao enviar (regra do DS): depois de mostrar os erros, leva o foco ao primeiro campo com erro.
  function focusFirst(ids) {
    setTimeout(function () {
      for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (el) { el.focus(); return; } }
    }, 0);
  }

  var FOTO = { icon: "camera", label: "Tirar foto do documento" };
  var UPLOAD = { icon: "upload", label: "Fazer upload do documento" };

  // Escolha do comprovante: um DocumentOption por documento, que abre com as formas de envio (foto e/ou upload).
  // o.docs: [{ value, title, description, actions: [FOTO | UPLOAD], to: { camera: [pasta, slug], upload: [pasta, slug] } }]
  function DocChoice(o) {
    var st = React.useState(o.open || ""), value = st[0], setValue = st[1];
    return Page({
      title: o.title, subtitle: o.subtitle, legal: true,
      children: h(P.RadioGroup, { legend: o.legend, hideLegend: true, value: value, onChange: setValue },
        o.docs.map(function (d) {
          return h(P.DocumentOption, { key: d.value, value: d.value, title: d.title, description: d.description },
            d.actions.map(function (a, i) {
              var dest = d.to && d.to[a.icon === "camera" ? "camera" : "upload"];
              return h(P.ActionRow, { key: i, icon: a.icon, onClick: dest ? nav(dest[0], dest[1]) : undefined }, a.label);
            }));
        }))
    });
  }

  window.Ben = { Page: Page, Options: Options, focusFirst: focusFirst, DocChoice: DocChoice, FOTO: FOTO, UPLOAD: UPLOAD, IMG: IMG, go: go, nav: nav, path: path, isEmbedded: isEmbedded };
})();
