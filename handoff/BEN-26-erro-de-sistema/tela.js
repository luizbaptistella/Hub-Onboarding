// BEN-26 · Erro de sistema na validação.
// ResultHero em tom de erro. Figma 2643:31632 (erro de conexão) e 2643:31627 (erro inesperado).
// O Figma reaproveita os guias da biometria: cabeçalho "Validação facial" e, no erro de conexão, o texto "Infelizmente sua validação foi reprovada...",
// que não combina com o título. Aqui o cabeçalho é "Validação de benefício" e o texto do erro de conexão é o do DOC-12 (proposta).
// props.estado = "conexao" | "inesperado".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    conexao: { icon: "wifi_off", title: "Erro de conexão", text: "Verifique sua internet e tente de novo. Suas informações foram mantidas." },
    inesperado: { icon: "error", title: "Erro inesperado", text: "Aconteceu um erro inesperado, por favor tente novamente mais tarde." },
    falhou: { icon: "error", title: "Não conseguimos concluir a validação", text: "Houve uma falha ao validar seu benefício. Tente de novo; suas fotos e o arquivo foram mantidos." }
  };

  function Screen(props) {
    var t = T[props.estado] || T.conexao;
    return B.Page({ help: false, progress: false, fill: true,
      children: h(P.ResultHero, { tone: "danger", icon: t.icon, title: t.title, description: t.text, focusOnMount: false, documentTitle: false }),
      actions: [
        h(P.Button, { key: "t", variant: "primary", iconEnd: "refresh", onClick: function () {} }, "Tentar novamente"),
        h(P.Button, { key: "r", variant: "secondary", iconEnd: "report", onClick: function () {} }, "Reportar problema")
      ] });
  }

  window.Ben["BEN-26"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
