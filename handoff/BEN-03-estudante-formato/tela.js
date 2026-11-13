// BEN-03 · Estudante · formato da carteirinha.
// Figma 2643:32379 (frame chamado IDJovem-02, mas o conteúdo é de estudante).
// A pessoa escolhe se a carteirinha é física ou digital. O toque no card avança; não há botão de continuar.
(function () {
  "use strict";
  var P = window.PalmeirasOnboarding, h = React.createElement, B = window.Ben;

  function Screen() {
    return B.Page({
      header: "Validação estudantil",
      title: "Quase lá! Agora só falta verificar seus dados",
      subtitle: "Primeiramente, selecione o formato da sua carteirinha de estudante para iniciar a validação.",
      legal: true,
      children: B.Options([
        { icon: "badge", title: "Carteirinha Física", to: ["BEN-15-tutorial-captura", "qr-estudante"] },
        { icon: "smartphone", title: "Carteirinha Digital", to: ["BEN-04-estudante-passo-a-passo", "digital"] }
      ], function (o) { B.nav(o.to[0], o.to[1])(); })
    });
  }

  window.Ben["BEN-03"] = { Screen: Screen };
  window.Est.mount(Screen);
})();
