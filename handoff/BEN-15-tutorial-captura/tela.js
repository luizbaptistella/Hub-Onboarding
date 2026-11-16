// BEN-15 · Tutorial da captura do comprovante.
// Tutorial do DS antes da câmera, um conjunto de passos por comprovante. Figma:
//   qr-estudante 2643:32119 · carteirinha 2643:32139 · qr-idjovem 2643:31618 · laudo 2643:31833 e 31891
//   carteira-funcional 2643:32960 e 33124 · holerite 2643:33467 e 33695 (também 33042 e 33235).
// As ilustrações do Figma ainda não foram exportadas (várias estão com a marca "Placeholder"): usam imagens de apoio do fluxo de documento.
// O número do passo no Figma fica "01" nos dois passos; o Tutorial do DS numera sozinho.
// props.tipo = chave de PASSOS; props.step abre num passo.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var I = B.IMG;

  var CORPO_ABRIR = function (doc) { return "É importante que o " + doc + " não esteja rasgado, amassado, manchado ou ilegível. Posicione-o em uma superfície limpa e bem iluminada."; };
  var CORPO_ENQ = "Enquadre o documento dentro da moldura, certifique-se de que a imagem está nítida e todas as informações legíveis.";

  var PASSOS = {
    "qr-estudante": { label: "Como capturar o QR Code da carteirinha", header: "Validação estudantil", finish: "Continuar", to: ["BEN-17-camera-qr-code", "lendo"],
      steps: [{ title: "Capture o QR Code", description: "Aponte a câmera para o QR Code presente na sua carteirinha de estudante. Certifique-se de que o código esteja visível e bem iluminado.", image: I.passo1 }] },
    "cartao-idjovem": { label: "Como fotografar o cartão ID Jovem", header: "Validação de benefício", finish: "Continuar", to: ["BEN-16-camera-documento", "cartao-idjovem"],
      steps: [{ title: "Fotografe o cartão ID Jovem", description: "Enquadre o cartão inteiro na moldura, com o nome e os dados legíveis. Em seguida, a leitura do QR Code.", image: I.passo3, frame: true }] },
    "qr-idjovem": { label: "Como capturar o QR Code do ID Jovem", header: "Validação de benefício", finish: "Continuar", to: ["BEN-17-camera-qr-code", "lendo"],
      steps: [{ title: "Capture o QR Code", description: "Aponte a câmera para o QR Code presente no seu cartão ID Jovem. Certifique-se de que o código esteja visível e bem iluminado.", image: I.passo1 }] },
    "carteirinha": { label: "Como fotografar a carteirinha", header: "Validação estudantil", finish: "Continuar", to: ["BEN-16-camera-documento", "enquadrando"],
      steps: [{ title: "Tire uma foto da carteirinha de estudante.", description: "Enquadre a carteirinha de estudante dentro da moldura, certifique-se de que a imagem está nítida e todas as informações legíveis.", image: I.passo3, frame: true }] },
    "laudo": { label: "Como fotografar o laudo médico", header: "Laudo Médico", finish: "Continuar", to: ["BEN-16-camera-documento", "enquadrando"],
      steps: [{ title: "Abra o laudo médico", description: CORPO_ABRIR("laudo"), image: I.passo2 },
              { title: "Enquadre o laudo no centro da moldura.", description: CORPO_ENQ, image: I.passo3, frame: true }] },
    "carteira-funcional": { label: "Como fotografar a carteira funcional", header: "Validação da carteira funcional", finish: "Continuar", to: ["BEN-16-camera-documento", "enquadrando"],
      steps: [{ title: "Abra a carteira funcional", description: "Prepare sua carteira funcional de professor. Deixe-a totalmente visível em uma superfície limpa e bem iluminada, sem reflexos ou informações encobertas.", image: I.passo2 },
              { title: "Enquadre a carteira no centro da moldura.", description: "Posicione sua carteira funcional de professor dentro da moldura. Mantenha todos os cantos visíveis e confira se a foto e os dados estão nítidos e legíveis.", image: I.passo3, frame: true }] },
    // CNDB: tutorial próprio (pedido do produto). Sem Figma: texto proposto pelo hub, a validar com o design. O QR Code do documento é o que valida.
    "cndb": { label: "Como validar a CNDB", header: "Validação da CNDB", finish: "Continuar", to: ["BEN-17-camera-qr-code", "lendo"],
      steps: [{ title: "Abra a CNDB", description: "Deixe a Carteira Nacional Docente do Brasil atualizada e com o QR Code visível, em um lugar bem iluminado.", image: I.passo2 },
              { title: "Enquadre o QR Code da carteira.", description: "Enquadre o QR Code para a leitura. A validação também confere os dados do documento por OCR.", image: I.passo3, frame: true }] },
    "holerite": { label: "Como fotografar o holerite", header: "Validação do holerite", finish: "Continuar", to: ["BEN-16-camera-documento", "enquadrando"],
      steps: [{ title: "Abra o holerite", description: CORPO_ABRIR("holerite"), image: I.passo2 },
              { title: "Enquadre o holerite no centro da moldura.", description: "Enquadre o holerite dentro da moldura, certifique-se de que a imagem está nítida e todas as informações legíveis.", image: I.passo3, frame: true }] }
  };

  // Versão desktop (1440 × 950), "Continue no celular": o computador mostra o QR Code e o celular faz a captura.
  // Figma 1619:13171 (qr-code-redirect). Não há texto no spec para esta tela: o copy é do Figma e está como lacuna.
  // Chrome próprio do desenho (marca, sino e avatar), sem a casca do onboarding.
  function QrDesktop() {
    var A = window.Acesso;
    function icone(nome) { return h("span", { className: "po-icon", "aria-hidden": "true" }, nome); }
    return h("div", { className: "ben-qr-page" },
      h("header", { className: "ben-qr-top" },
        h("img", { className: "ben-qr-logo", src: A.ASSETS + "logo-palmeiras.png", alt: "Palmeiras" }),
        h("div", { className: "ben-qr-actions", "aria-hidden": "true" }, icone("notifications"), h("span", { className: "ben-qr-avatar" }, "JD"))),
      h("main", { className: "ben-qr-dialog" },
        h("button", { type: "button", className: "ben-qr-close", "aria-label": "Fechar", onClick: function () { window.history.back(); } }, icone("close")),
        h("h1", { className: "ben-qr-title" }, "Continue a validação pelo celular."),
        h("p", { className: "ben-qr-lead" }, "Para concluir, você vai fotografar sua carteirinha de estudante e confirmar sua identidade pelo celular. O processo leva cerca de 2 minutos."),
        h("div", { className: "ben-qr-req" },
          h("div", { className: "ben-qr-req-item" }, h("span", { className: "ben-qr-req-icone" }, icone("badge")),
            h("div", null, h("b", null, "Tenha sua carteirinha de estudante em mãos"), h("span", null, "Você vai fotografá-la na próxima etapa."))),
          h("span", { className: "ben-qr-req-sep", "aria-hidden": "true" }),
          h("div", { className: "ben-qr-req-item" }, h("span", { className: "ben-qr-req-icone" }, icone("smartphone")),
            h("div", null, h("b", null, "Use um celular com câmera"), h("span", null, "As próximas etapas serão feitas pelo celular.")))),
        h("div", { className: "ben-qr-options" },
          h("section", { className: "ben-qr-primary" },
            h("h2", null, "Continue pelo QR Code"),
            h("p", null, "Abra a câmera do celular e aponte para o código abaixo."),
            h("img", { className: "ben-qr-code", src: A.deskAssets + "qr-pattern.png", alt: "QR Code para continuar pelo celular", width: 189, height: 189 }),
            h("span", { className: "ben-qr-hint" }, icone("photo_camera"), "Aponte a câmera para o QR code")),
          h("section", { className: "ben-qr-secondary" },
            h("h2", null, "Ou receba o link por e-mail"),
            h("p", null, "Enviaremos para o e-mail que você já confirmou."),
            h("p", { className: "ben-qr-label" }, "E-mail confirmado"),
            h("p", { className: "ben-qr-email" }, "usuario@email.com"),
            h(P.Button, { variant: "primary", type: "button", fullWidth: true }, "Enviar link por e-mail"),
            h("p", { className: "ben-qr-note" }, icone("schedule"), "Assim que a captura começar no celular, esta tela é atualizada automaticamente."))),
        h("p", { className: "ben-qr-foot" }, "Não conseguiu escanear? Certifique-se de que a iluminação está adequada ou tente usar outro leitor de QR Code.")));
  }

  function Screen(props) {
    if (props.device === "desktop") return QrDesktop();
    var t = PASSOS[props.tipo] || PASSOS.holerite;
    return h("div", { className: "est-device" },
      h(window.Est.StatusBar),
      h(P.Tutorial, {
        label: t.label, title: t.header,
        steps: t.steps.map(function (s) { return { title: s.title, description: s.description, image: s.image, imageAlt: "", frame: s.frame }; }),
        defaultStep: props.step || 1, finishLabel: t.finish,
        // Sair do tutorial volta uma tela. Ao concluir, guarda de qual tutorial veio (a câmera do QR decide o próximo passo por ele).
        onExit: function () { window.history.back(); },
        onFinish: function () { B.ctx.set({ de: props.tipo || "holerite" }); B.nav(t.to[0], t.to[1])(); }
      }));
  }

  window.Ben["BEN-15"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
