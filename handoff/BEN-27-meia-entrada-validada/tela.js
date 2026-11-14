// BEN-27 · Meia-entrada já validada.
// Figma: 2643:32623 a 32809 (sete telas, uma por público). Só muda o nome do público, o mascote e o recorte do mascote; o desconto é 50%.
// Pixel a pixel como o Figma: banner de 332 x 450 com camadas absolutas (grafismo, mascote, "Você ganhou 50%", cabeçalho e botão), rodapé só com o
// copyright, fundo #f7f7f8 e título em #006437. O banner é peça local (.ben-banner): o DS não tem banner de ingresso. Proposta para o DS.
// No Figma o rótulo do conector não bate com o banner em três telas (32685, 32716 e 32747); aqui cada variante usa o público do banner:
//   32623 Estudante · 32654 Idoso · 32685 PCD · 32716 Professor (Rede pública de ensino) · 32747 ID Jovem · 32778 Servidor (Rede pública de ensino) · 32809 Aposentado
// props.publico = "estudante" | "idoso" | "pcd" | "professor" | "idjovem" | "servidor" | "aposentado".
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;
  var PASTA = "BEN-27-meia-entrada-validada";

  // Por público, medidas do Figma (px, dentro do banner de 332 x 450):
  //   nome: texto do público e, quando houver, o complemento em linha menor · fonte: tamanho do nome · topo: topo do bloco "Você ganhou"
  //   pct: cor do "50%" · m: caixa do mascote (esquerda, topo, largura, altura); crop: o mascote do estudante é recortado dentro da caixa.
  var PUBLICOS = {
    estudante: { nome: ["Estudante"], fonte: 46, topo: 139, pct: "#b0e671", m: { l: 197, t: 125, w: 124, h: 251, crop: true } },
    idoso: { nome: ["Idoso"], fonte: 46, topo: 149, pct: "#aff062", m: { l: 186, t: 142, w: 146, h: 219 } },
    pcd: { nome: ["PCD"], fonte: 46, topo: 149, pct: "#aff062", m: { l: 185, t: 131, w: 146, h: 219 } },
    professor: { nome: ["professor", "(Rede pública de ensino)"], fonte: 45, topo: 149, pct: "#aff062", m: { l: 189, t: 141, w: 146, h: 219 } },
    idjovem: { nome: ["ID Jovem"], fonte: 46, topo: 149, pct: "#aff062", m: { l: 194, t: 128, w: 126, h: 232 } },
    servidor: { nome: ["Servidor", "(Rede pública de ensino)"], fonte: 41, topo: 149, pct: "#aff062", m: { l: 179, t: 133, w: 153, h: 230 } },
    aposentado: { nome: ["Aposentado"], fonte: 40, topo: 149, pct: "#aff062", m: { l: 185, t: 130, w: 153, h: 229 } }
  };

  function Screen(props) {
    var chave = PUBLICOS[props.publico] ? props.publico : "estudante";
    var p = PUBLICOS[chave], m = p.m;
    var imgStyle = m.crop ? { top: 0, left: "-20.37%", width: "135.19%", height: "100%" } : { top: 0, left: 0, width: "100%", height: "100%" };
    return B.Page({
      className: "ben-validada", tone: "brand", progress: false,
      title: "Meia-entrada já validada!",
      subtitle: "Seu benefício de meia-entrada já está validado. Clique no banner abaixo para comprar seu ingresso com desconto.",
      footer: h("div", { className: "ben-copy-wrap" }, h("p", { className: "ben-copy" }, "© 2026 Ellena. Todos os direitos reservados.")),
      // "Clique no banner abaixo": o banner inteiro leva ao mesmo destino do botão (o botão segue acessível por teclado).
      children: h("div", { className: "ben-banner", onClick: function (e) { if (!(e.target.closest && e.target.closest("button"))) B.nav("BEN-28-cadastro-concluido", "padrao")(); } },
        h("img", { className: "ben-banner-graf", src: B.asset(PASTA, "g-" + chave + ".svg"), alt: "" }),
        h("div", { className: "ben-banner-mascote", style: { left: m.l, top: m.t, width: m.w, height: m.h } },
          h("img", { src: B.asset(PASTA, "mascote-" + chave + ".png"), alt: "", style: imgStyle })),
        h("div", { className: "ben-banner-offer", style: { top: p.topo } },
          h("p", { className: "ben-banner-text" }, "Você ganhou"),
          h("p", { className: "ben-banner-pct", style: { color: p.pct } },
            h("span", { className: "ben-banner-pct-num" }, "50"), h("span", { className: "ben-banner-pct-sign" }, "%")),
          h("p", { className: "ben-banner-text ben-banner-text-sm" }, "de desconto no seu ingresso")),
        h("div", { className: "ben-banner-head" },
          h("span", { className: "ben-banner-badge" }, "MEIA-ENTRADA"),
          h("p", { className: "ben-banner-who" },
            h("span", { style: { fontSize: p.fonte } }, p.nome[0]),
            p.nome[1] ? h("span", { className: "ben-banner-who-extra" }, p.nome[1]) : null)),
        // A compra é no sistema do cliente (externo); no protótipo o botão segue o mapa (BEN-27 para BEN-28, Cadastro concluído).
        h(P.Button, { variant: "secondary", onClick: B.nav("BEN-28-cadastro-concluido", "padrao") }, "Comprar ingresso com desconto"))
    });
  }

  window.Ben["BEN-27"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
