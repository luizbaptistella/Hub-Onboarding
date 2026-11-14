// BEN-23 · Validação em análise.
// Quatro telas do Figma, todas "o resultado ainda não saiu":
//   processando 2643:32550 · espera na página ("Avaliando as informações preenchidas...", "Mantenha essa página aberta")
//   pos-captura 2643:32526 · análise manual na fila do backoffice, resultado por e-mail e SMS, CTA "Entendi"
//   ja-em-andamento 2643:32538 · já existe validação aberta ("Você já tem uma validação em andamento")
//   consulta 2643:31677 · resposta da consulta do último benefício ("Sua solicitação está em análise", CTA "Continuar")
// O Figma chama 2643:32550 de "status-em-analise-pos-captura", igual a 2643:32526: são telas diferentes.
// props.estado = "processando" | "pos-captura" | "ja-em-andamento" | "consulta".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  var T = {
    "pos-captura": { title: "Validação em análise", text: "Estamos analisando suas informações. Você receberá o resultado por e‑mail e SMS quando ela for concluída.", cta: "Entendi" },
    "ja-em-andamento": { title: "Validação em análise", text: "Você já tem uma validação em andamento. Aguarde o resultado, que será enviado por e‑mail e SMS.", cta: "Entendi" },
    "consulta": { title: "Sua solicitação está em análise", text: "Estamos verificando seus documentos. Você será notificado quando o resultado estiver disponível.", cta: "Continuar" }
  };

  // Resultado simulado da espera (DEC-19), pela URL: ?res=aprovado (padrão) | reprovado | analise. Proposta do hub: o Figma não desenha a saída
  // desta tela. No hub (iframe) o timer não navega. Aprovado leva a "Cadastro concluído" (BEN-28); reprovado, aos motivos (BEN-24);
  // análise manual, à tela "Validação em análise" (pos-captura).
  // O resultado vem de ?res= (guardado na sessão por qualquer tela BEN; ?res= vazio limpa). Com ele, uma jornada inteira termina em qualquer tela de resultado.
  var RESULTADO = {
    aprovado: ["BEN-28-cadastro-concluido", "padrao"], reprovado: ["BEN-24-reprovado", "varios-motivos"], analise: ["BEN-23-validacao-em-analise", "pos-captura"],
    falha: ["BEN-26-erro-de-sistema", "padrao"], expirado: ["BEN-30-beneficio-expirado", "padrao"], "um-motivo": ["BEN-24-reprovado", "um-motivo"],
    estudantil: ["BEN-24-reprovado", "documento-estudantil"], divergencias: ["BEN-24-reprovado", "divergencias"], "consulta-aprovada": ["BEN-25-aprovado", "padrao"]
  };
  var ESPERA_MS = 6000;
  // "Entendi" e "Continuar": a pessoa já fez a parte dela e o resultado chega por e-mail e SMS; sai para a área do cliente (AREA-01).
  var SAIDA = B.nav("AREA-01-meu-cadastro", "@screen--beneficio-analise.html"); // o card de benefício da área do cliente mostra "Em análise"

  function Screen(props) {
    var isProcessando = props.estado === "processando";
    React.useEffect(function () {
      if (!isProcessando) return undefined;
      var dest = RESULTADO[B.ctx.get().res] || RESULTADO.aprovado;
      var timer = setTimeout(function () { B.go(dest[0], dest[1]); }, ESPERA_MS);
      return function () { clearTimeout(timer); };
    }, [isProcessando]);
    if (isProcessando) {
      return B.Page({ back: false, help: false, fill: true,
        children: [
          h(P.LoadingState, { key: "l", title: "Avaliando as informações preenchidas...", description: "Estamos validando o seu benefício." }),
          h(P.Alert, { key: "a", tone: "warning", title: "Mantenha essa página aberta" }, "O resultado será exibido aqui assim que estiver pronto. Você também receberá por e‑mail e SMS.")
        ] });
    }
    var t = T[props.estado] || T["pos-captura"];
    return B.Page({ back: false, help: false, progress: false, fill: true,
      // Figma: relógio em tom de aviso (âmbar), não a ampulheta azul.
      children: h(P.ResultHero, { tone: "warning", icon: "schedule", title: t.title, description: t.text, focusOnMount: false, documentTitle: false }),
      actions: h(P.Button, { variant: "primary", onClick: SAIDA }, t.cta) });
  }

  window.Ben["BEN-23"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
