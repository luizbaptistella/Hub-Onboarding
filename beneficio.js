// Peças comuns das telas de validação de benefício (BEN-01 em diante, meia-entrada).
// Depende de estrangeiro.js (window.Est: barra de status e montagem) e do bundle do DS (window.PalmeirasOnboarding).
// window.Ben.Page: moldura de página (barra de status, AppHeader com "Etapa 4 de 4", título, conteúdo e ações).
// Botões sempre ativos: validam ao enviar, mostram o erro no campo e levam o foco ao primeiro erro (Ben.focusFirst).
// window.Ben.go / path: navegação entre telas do hub. Dentro de iframe (hub, gerador) a navegação por timer não acontece.
// window.Ben.ctx: contexto da jornada na sessão (get, set, reset). window.Ben.onEnter: Enter num campo envia o formulário.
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
  // slug "" = a tela só tem screen.html na raiz da pasta (ex.: AREA-01); "@arquivo.html" = outro arquivo na raiz da pasta (ex.: "@screen--beneficio-analise.html").
  // query (opcional): texto já codificado, ex. "doc=funcional&modo=foto", para a tela seguinte saber de onde veio.
  function path(folder, slug, query) {
    var q = query ? "?" + query : "";
    if (typeof slug === "string" && slug.charAt(0) === "@") return HANDOFF + folder + "/" + slug.slice(1) + q;
    return HANDOFF + folder + (slug === "" ? "" : "/telas/" + (slug || "padrao")) + "/screen.html" + q;
  }
  // Navegação por timer: troca a entrada do histórico (replace). Sem isso o Voltar cairia de novo na tela do contador e o timer reenviaria a pessoa.
  function go(folder, slug) { if (isEmbedded()) return; location.replace(path(folder, slug)); }
  // Imagem da própria tela: handoff/<pasta>/img/<arquivo>.
  function asset(folder, file) { return HANDOFF + folder + "/img/" + file; }
  // Clique do usuário: navega mesmo dentro do hub (a miniatura não clica).
  function nav(folder, slug, query) { return function () { location.assign(path(folder, slug, query)); }; }
  // Igual a nav, mas troca a entrada do histórico (ex.: "Tirar outra foto" não deve criar uma volta infinita entre conferência e câmera).
  function replace(folder, slug, query) { return function () { location.replace(path(folder, slug, query)); }; }

  // Contexto da jornada entre telas (documento e modo escolhidos, de onde veio o QR, tipo de upload). Fica na sessão da aba;
  // sem sessionStorage (modo privado, iframe sem acesso) as telas usam os valores padrão.
  var CTX_KEY = "ben-ctx";
  function ctxGet() { try { return JSON.parse(window.sessionStorage.getItem(CTX_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function ctxSet(patch) {
    try { var c = ctxGet(); Object.keys(patch).forEach(function (k) { c[k] = patch[k]; }); window.sessionStorage.setItem(CTX_KEY, JSON.stringify(c)); } catch (e) {}
  }
  // Nova jornada: limpa o contexto, mas mantém o resultado simulado (?res=) escolhido para o teste.
  function ctxReset() { try { var res = ctxGet().res; window.sessionStorage.removeItem(CTX_KEY); if (res) ctxSet({ res: res }); } catch (e) {} }
  // Resultado simulado da validação: qualquer tela BEN aberta com ?res=<resultado> guarda o valor na sessão (res vazio limpa) e a espera da BEN-23
  // termina nesse resultado (aprovado, reprovado, analise, falha, expirado, um-motivo, estudantil, divergencias, consulta-aprovada).
  (function () {
    try {
      var q = new URLSearchParams(window.location.search);
      if (q.has("res")) ctxSet({ res: q.get("res") || null });
    } catch (e) {}
  })();
  // Voltar do cabeçalho: volta uma tela no histórico (o protótipo navega por páginas).
  function voltar() { try { window.history.back(); } catch (e) {} }
  // Enter num campo envia o formulário (não há <form>: os botões são type=button e validam ao enviar).
  function onEnter(fn) {
    return function (e) {
      if (e.key !== "Enter" || e.defaultPrevented) return;
      var t = e.target; if (!t || t.tagName !== "INPUT") return;
      e.preventDefault(); fn();
    };
  }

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
  // opts.className: classe extra na moldura (tela com visual próprio); opts.footer: rodapé próprio no lugar do rodapé legal.
  function Page(o) {
    var header = o.header || "Validação de benefício";
    return h("div", { className: "est-device" + (o.className ? " " + o.className : "") },
      h(window.Est.StatusBar),
      h(P.AppHeader, { back: o.back === false ? false : { label: "Voltar", onClick: voltar }, title: header,
        progress: o.progress === false ? undefined : (o.progress || { current: 4, total: 4 }), language: false, help: o.help === false ? false : { label: "Ajuda", onClick: nav("AJD-01-ajuda-abrir-chamado", "") } }),
      h("main", { className: "est-body" + (o.fill ? " est-body-fill" : "") },
        o.title ? h(P.PageHeading, { tone: o.tone || "neutral", focusOnMount: false, documentTitle: false, title: o.title, subtitle: o.subtitle }) : null,
        o.children,
        o.actions ? h("div", { className: "est-actions" }, o.actions) : null),
      o.legal ? h("div", { className: "est-legal" }, h(P.LegalFooter, null)) : (o.footer || null));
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
  // Tocar no cartão já aberto fecha ele: o rádio não dispara onChange ao ser clicado de novo, então o clique é tratado aqui.
  function DocChoice(o) {
    var st = React.useState(o.open || ""), value = st[0], setValue = st[1];
    function toggleOnHeadClick(e) {
      var head = e.target.closest ? e.target.closest(".po-docopt-head") : null;
      if (!head) return;
      var input = head.querySelector("input[type=radio]");
      if (input && input.value === value) {
        // Cancela a ativação do label: senão o navegador clica de novo no rádio (que acabou de ser desmarcado) e reabre o cartão.
        e.preventDefault();
        setValue("");
        input.focus(); // sem isso o foco cai no body depois de fechar com o toque
      }
    }
    // Esc fecha o cartão aberto e devolve o foco ao rádio (o teclado não tinha como fechar).
    function closeOnEscape(e) {
      if (e.key !== "Escape" || !value) return;
      var input = document.querySelector('.po-docopt-input[value="' + value + '"]');
      e.preventDefault(); setValue("");
      setTimeout(function () { if (input) input.focus(); }, 0);
    }
    return Page({
      title: o.title, subtitle: o.subtitle, legal: true,
      children: h("div", { onClick: toggleOnHeadClick, onKeyDown: closeOnEscape },
        h(P.RadioGroup, { legend: o.legend, hideLegend: true, value: value, onChange: setValue },
          o.docs.map(function (d) {
            return h(P.DocumentOption, { key: d.value, value: d.value, title: d.title, description: d.description },
              d.actions.map(function (a, i) {
                var modo = a.icon === "camera" ? "foto" : "upload";
                var dest = d.to && d.to[modo === "foto" ? "camera" : "upload"];
                var ir = dest ? nav(dest[0], dest[1], "doc=" + d.value + "&modo=" + modo) : null;
                // Guarda o documento, o modo e o formulário de dados (4 ou 5 campos) para as telas seguintes e para "Revisar dados" da BEN-24.
                return h(P.ActionRow, { key: i, icon: a.icon, onClick: ir ? function () { ctxSet({ doc: d.value, modo: modo, formulario: dest[1], de: null, alvo: null }); ir(); } : undefined }, a.label);
              }));
          })))
    });
  }

  window.Ben = { Page: Page, Options: Options, focusFirst: focusFirst, DocChoice: DocChoice, FOTO: FOTO, UPLOAD: UPLOAD, IMG: IMG, go: go, nav: nav, replace: replace, path: path, asset: asset, isEmbedded: isEmbedded, onEnter: onEnter, ctx: { get: ctxGet, set: ctxSet, reset: ctxReset } };
})();
