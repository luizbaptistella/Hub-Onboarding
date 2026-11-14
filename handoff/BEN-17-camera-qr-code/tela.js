// BEN-17 · Câmera do QR Code.
// CameraCapture do DS. Figma 2643:32162 e 2643:31575 (lendo), 2643:32188 e 2643:31576 (lido) e 2643:32071 (sem rede).
// O Figma usa moldura quadrada de 314×314 e, quando lê, a barra "Perfeito!"; o DS só tem molduras de documento (card, open).
// Proposta para o DS: moldura quadrada para QR Code. Aqui usa frame "card".
// props.estado = "lendo" | "lido" | "sem-qr" | "sem-rede" | "sem-acesso" (câmera negada: oferece enviar arquivo). sem-qr: a câmera não leu o QR (nova tentativa, sem sair da tela). Sem rede mostra o aviso genérico "Algo deu errado" (decisão do produto: a falha não é detalhada); o texto do Figma 2643:32071 ("No momento não conseguimos acessar nossa rede") não é usado.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen(props) {
    var lido = props.estado === "lido";
    var semQr = props.estado === "sem-qr";
    var semAcesso = props.estado === "sem-acesso";
    // Aviso acima da câmera, alinhado ao gutter da página e anunciado ao leitor de tela.
    var aviso = function (tone, title, text) { return h("div", { className: "ben-cam-alert", role: "alert" }, h(P.Alert, { tone: tone, title: title }, text)); };
    return h("div", { className: "est-device est-device-camera" },
      h(window.Est.StatusBar, { tone: "dark" }),
      semQr ? aviso("warning", "Não conseguimos ler o QR Code", "Enquadre o QR Code inteiro na moldura, com boa luz, e tente de novo.") : null,
      props.estado === "sem-rede" ? aviso("danger", "Algo deu errado", "Não conseguimos concluir agora. Tente novamente em alguns minutos.") : null,
      h(P.CameraCapture, {
        state: semAcesso ? "denied" : lido ? "aligned" : "aligning", frame: "card", instruction: "Enquadre o QR Code na moldura",
        // Estudante físico: depois do QR vem a foto da carteirinha (DEC-15, Sim). Os demais seguem para o envio.
        successMessage: "Perfeito!", onBack: function () { window.history.back(); },
        onCapture: function () { (B.ctx.get().de === "qr-estudante" ? B.nav("BEN-15-tutorial-captura", "carteirinha") : B.nav("BEN-22-dados-recebidos", "padrao"))(); },
        // Sem acesso à câmera o DS exige o caminho alternativo: enviar o arquivo (carteirinha de estudante ou documento). "Abrir configurações" é do sistema do celular.
        onUseUpload: semAcesso ? B.nav("BEN-20-upload-documento", B.ctx.get().de === "qr-estudante" ? "carteirinha" : "vazio") : undefined,
        onOpenSettings: function () {}
      }, semAcesso ? null : h("img", { src: lido ? B.IMG.enquadrado : B.IMG.enquadrando, alt: "", className: "est-camera-feed" })));
  }

  window.Ben["BEN-17"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
