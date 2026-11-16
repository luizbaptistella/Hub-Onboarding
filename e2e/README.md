# Testes de navegador (e2e)

Playwright sobre as telas do handoff. As dependências ficam nesta pasta, separadas da app e do MCP.

## Como rodar

Pré-requisitos: Node 20+ e o Google Chrome instalado (os testes usam o Chrome do sistema, sem baixar navegador).

```bash
npm --prefix mcp-server install   # uma vez: a app usa o SDK MCP desta pasta
npm --prefix e2e install          # uma vez
npm --prefix e2e test             # tudo: mobile (375 px) e desktop (1440 px)
```

A suíte sobe a app sozinha em `http://127.0.0.1:8801` (`E2E_PORT` muda a porta) e reaproveita uma que já esteja de pé.

## O que cobre

- `tests/smoke.spec.mjs`: abre cada variante de `handoff/flow.json` e confere que a tela renderiza, não tem rolagem
  horizontal, não tem erro no console e não tem recurso local com erro. Fontes e CDN externos são ignorados.
- `tests/a11y.spec.mjs`: axe-core (WCAG 2.0/2.1 A e AA). Falha só em impacto `critical`. O resultado completo de cada
  tela vai para `axe-results/` (não versionado), com as violações `serious`, `moderate` e `minor`.

- `tests/fluxos.spec.mjs`: percorre o protótipo como uma pessoa faria. Login (campos vazios, CPF e senha válidos,
  credenciais rejeitadas) e recuperação de senha (celular até voltar ao login, aba E-mail, campos vazios, código errado
  três vezes, código expirado, senha fraca e senhas diferentes). Usa o código `847291` (certo) e `000000` (expirado),
  constantes de `acesso.js`, e CPF e telefone fictícios válidos.

A lista de telas sai do `flow.json`: uma tela ou variante nova entra nos testes sem editar nada aqui.

## Limites

- Os fluxos cobrem só login e recuperação de senha. As telas de cadastro (`CAD-*`) são marcação estática, sem script:
  têm `data-go`, mas nada o executa, então não dá para percorrê-las no navegador.

## Notas

- As telas carregam React e fontes por CDN. Por isso há 1 nova tentativa (2 no CI): ela cobre atraso de rede, e uma
  falha real falha de novo. O relatório marca esses casos como "flaky".
- Esta suíte não faz parte de `npm --prefix app test` nem de `npm --prefix mcp-server test`.
