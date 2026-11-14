// BEN-24 · Benefício reprovado.
// Falha não usa StatusScreen: usa ResultHero em tom de erro (regra do DS). Figma:
//   um-motivo 2643:32470 · varios-motivos 2643:32502 · documento-estudantil 2643:31630 · consulta 2643:31691
// Os motivos são os do Figma (exemplos; os reais vêm do backend). No um-motivo o Figma diz "Confira o motivo" e a caixa diz "Motivos identificados:".
// "Falha na validação do documento estudantil" lista "QRCode identificado" como erro, mas descreve um sucesso: o hub mantém o texto do Figma.
// Destinos: Tentar novamente e Enviar novos arquivos voltam à escolha da categoria; Revisar dados volta ao formulário BEN-11 usado; "Veja como
// tirar uma boa foto" abre o tutorial da carteirinha (BEN-15); Continuar (consulta) sai para a área do cliente (AREA-01). Ícone "cancel" como no Figma.
// props.estado = "um-motivo" | "varios-motivos" | "documento-estudantil" | "consulta" | "divergencias".
// Motivos e textos do Figma, mantidos (decisão do produto). Mesmo padrão de DOC-11 (motivos) e DOC-22 (divergências).
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    "um-motivo": { title: "Benefício não validado", text: "Encontramos um problema nas informações enviadas. Confira o motivo abaixo.", head: "Motivo identificado:", motivos: ["QR Code não identificado"], cta: "Tentar novamente" },
    "varios-motivos": { title: "Benefício não validado", text: "Encontramos alguns problemas nas informações enviadas. Confira os motivos abaixo.", head: "Motivos identificados:",
      motivos: ["A imagem da carteirinha não é nítida", "A face na carteirinha diverge da selfie"], cta: "Tentar novamente" },
    "documento-estudantil": { title: "Falha na validação do documento estudantil", text: "Sua validação foi reprovada pelos motivos listados abaixo. Você pode tentar novamente.", head: "Erros identificados:",
      motivos: ["QRCode identificado", "Informações não estão nítidas", "Documento está ilegível", "Documento não identificado"], cta: "Tentar novamente", ajuda: "Veja como tirar uma boa foto", ajudaNav: ["BEN-15-tutorial-captura", "carteirinha"] },
    "divergencias": { title: "Os dados não conferem", text: "Os dados lidos no documento são diferentes dos que você informou ou dos que já estão no seu cadastro. Confira o que está diferente:",
      head: "Divergências encontradas:", motivos: ["Nome diferente do cadastrado", "CPF diferente do cadastrado", "Matrícula diferente da informada", "Documento fora da validade"],
      cta: "Revisar dados informados", ctaNav: ["BEN-11-servidor-dados", "quatro-campos"], sec: "Enviar novos arquivos", secNav: ["BEN-02-categorias", "padrao"] },
    "consulta": { title: "Seu benefício foi reprovado", text: "Verificamos sua solicitação e identificamos que o documento enviado não é válido para comprovar o benefício.", cta: "Tentar novamente", sec: "Continuar", secNav: ["AREA-01-meu-cadastro", "@screen--beneficio-reprovado.html"] }
  };

  function Screen(props) {
    var t = T[props.estado] || T["um-motivo"];
    // "Revisar dados informados" volta ao formulário de dados funcionais que a pessoa usou (4 ou 5 campos, guardado em Ben.ctx).
    var cta = t.ctaNav ? [t.ctaNav[0], B.ctx.get().formulario || t.ctaNav[1]] : ["BEN-02-categorias", "padrao"];
    return B.Page({ help: false, progress: false, fill: true,
      children: [
        h(P.ResultHero, { key: "r", tone: "danger", icon: "cancel", title: t.title, description: t.text, focusOnMount: false, documentTitle: false }),
        t.motivos ? h("div", { key: "m", className: "ben-motivos" }, h("p", { className: "ben-motivos-title" }, t.head),
          h("ul", null, t.motivos.map(function (m) { return h("li", { key: m }, m); }))) : null
      ],
      actions: [
        h(P.Button, { key: "t", variant: "primary", iconEnd: t.ctaNav ? "edit" : "refresh", onClick: B.nav(cta[0], cta[1]) }, t.cta),
        t.ajuda ? h(P.Button, { key: "a", variant: "secondary", iconEnd: "help", onClick: B.nav(t.ajudaNav[0], t.ajudaNav[1]) }, t.ajuda) : null,
        t.sec ? h(P.Button, { key: "s", variant: "secondary", onClick: B.nav(t.secNav[0], t.secNav[1]) }, t.sec) : null
      ] });
  }

  window.Ben["BEN-24"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
