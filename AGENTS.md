# AGENTS.md · Ellena Hub

Instruções para agentes de IA (Claude Code, Codex, Cursor e afins) que trabalham neste repositório.
Visão geral do projeto para pessoas: [README.md](README.md).

## Idioma e tom

- Tudo em **pt-BR**: textos de interface, specs, mensagens de commit, títulos de PR e comentários de código.
- Textos de tela seguem o DS e o `spec.md` da tela. Não invente copy; se faltar texto, deixe a lacuna explícita.
- Sem emoji em interface, specs ou commits.

## Comandos

```bash
npm --prefix mcp-server install   # uma vez; a app usa o SDK MCP desta pasta
node app/src/server.mjs           # http://127.0.0.1:8800 (login desligado sem APP_PASSWORD); hub em /hub/
npm --prefix app test             # testes da app (node --test)
npm --prefix mcp-server test      # testes do MCP (node --test)
npm --prefix e2e install          # uma vez; testes de navegador (Playwright), ver e2e/README.md
npm --prefix e2e test             # sobe a app em 8801 e roda fumaça e acessibilidade de todas as telas
```

Rode os dois `test` antes de dar uma mudança em `app/` ou `mcp-server/` por concluída. Se um teste já falhava antes
da sua mudança, diga isso no resumo em vez de mascarar.

## Mapa do repositório

- `index.html` (raiz): o hub, fluxograma em canvas. Servido em `/hub/`.
- `*.css` e `*.js` da raiz: peças comuns do protótipo das telas (`acesso.js`, `estrangeiro.js`, `beneficio.js`, `area.js`…).
  Cada arquivo começa com um comentário dizendo de quais telas ele é e do que depende.
- `handoff/<CÓDIGO>-<nome>/`: uma pasta por tela, com `spec.md`, `components.json`, `screen.html`, `telas/<variante>/` e `tela.js`.
- `handoff/INDEX.md`, `flow.json`, `componentes.md`, `dados.md`: índice, mapa do fluxo, inventário de componentes e dados compartilhados.
- `ds/bundle.js` e `ds/bundle.css`: bundle do DS Palmeiras · Onboarding (`window.PalmeirasOnboarding`), copiado do artefato do DS.
- `design-system/`: tokens (`tokens-onboarding.css`, `tokens.css`) e `components.css`.
- `design-system-backoffice/`: DS Ellena do backoffice (desktop, tema escuro). É outro produto; não misture com o onboarding mobile.
- `design_system.md` dentro de cada pasta de DS (`design-system/`, `design-system-backoffice/`): manifesto que o hub lê.
  Declara id, nome, formato, bundle, regras e a lista de tokens em `## Tokens`. Caminhos são relativos à pasta. Ver `app/src/design-systems.mjs`.
- `app/src/`: servidor HTTP (`server.mjs`), API (`api.mjs`), login (`auth.mjs`), DS no hub (`ds.mjs`, `ds-backoffice.mjs`),
  propostas (`propostas.mjs`) e histórico/Em validação (`versioning.mjs`). `app/public/`: interface da app.
- `mcp-server/src/`: `hub.mjs` lê e indexa o handoff (usado também pela app); `server.mjs` registra as ferramentas MCP.

## Como achar e implementar uma tela

1. Ache o código em `handoff/INDEX.md` (ex.: `CAD-02`).
2. Leia só a pasta dessa tela: `spec.md`, `components.json` e o `screen.html` da variante.
3. Ligações com outras telas: seções **Entradas** e **Saídas** do spec e `handoff/flow.json`.
4. Precedência: **DS Palmeiras · Onboarding > `spec.md` > implementação atual.**

Prefixos dos códigos: `ENT` entrada, `REC` recuperação de senha, `CAD` cadastro, `DOC` documento, `BIO` biometria,
`AREA` área logada, `AJD` ajuda, `FAM` familiares, `BEN` benefício, `DEC` decisão, `*-G1`/`*-G2` lacuna.

## Regras do design system

- Use os componentes e tokens do DS. Nada de cor, espaçamento ou tamanho solto em hex/px quando existe token.
- Não edite `ds/bundle.js`, `ds/bundle.css` nem `design-system-backoffice/bundle.js` à mão: eles vêm dos artefatos do DS.
  Se o DS precisa mudar, a mudança é no artefato e o bundle é copiado de novo.
- O `screen.html` é marcação de referência. Não copie classes locais (fora do DS) sem conferir.
- Peças fora do DS (barra de status do celular, mocks do sistema) estão marcadas no spec como "não implementar".

## Arquivos gerados

Boa parte do `handoff/` (specs, `screen.html`, `components.json`, `INDEX.md`, `handoff/README.md`, `dados.md`, `flow.json`)
é gerada por `build-tools/build.py`, que fica **fora deste repositório** (na pasta irmã `../build-tools/`).

- Ao editar um arquivo gerado à mão, diga isso no PR: a próxima regeneração sobrescreve a edição se a fonte
  (`flowdata.py`, `specdata.py`, `compdata.py`) não for atualizada junto.
- Não introduza links absolutos `file:///Users/...`. Alguns specs já têm (vieram do gerador); use caminhos relativos.

## Git, commits e PRs

- Nada vai direto para a `main`. Trabalhe numa branch e abra PR; o merge é **squash**.
- Título do commit/PR no imperativo, em pt-BR, dizendo o que mudou (ex.: "Troca o texto do SMS na CAD-02").
- Preencha os trailers que o hub lê na aba Histórico (modelo em `.gitmessage` e `.github/pull_request_template.md`):

  ```
  Tela: CAD-02, CAD-03
  Motivo: por que a mudança foi feita
  Ref: Figma 1620:29884, ticket ou link
  ```

- Commit, push e PR só quando a pessoa pedir.
- O repositório principal é **`ellena-ai/ellena-product-hub`** (remote `ellena`). PRs e branches vão para ele.
  O `origin` (`luizbaptistella/Hub-Onboarding`) é o repositório anterior: não empurre para ele sem pedido explícito.
- O `render.yaml` define `GITHUB_REPO=ellena-ai/ellena-product-hub`. Sem essa variável (rodando local), o hub usa o
  remote `origin`, que nesta máquina ainda é o repositório anterior.

## Segurança

- A app é somente leitura, com uma exceção: `POST /api/propostas`. Não abra novas rotas de escrita sem pedido.
- Segredos (`APP_PASSWORD`, `MCP_TOKEN`, `GITHUB_TOKEN`) nunca entram no repositório, em testes ou em logs.
- `/hub/` tem CSP própria (scripts só de `self` e `cdnjs.cloudflare.com`, fontes do Google). Novas libs externas
  precisam caber nela ou ajustar `HUB_HEADERS` em `app/src/server.mjs` de propósito.
- `sendHubFile` bloqueia `app/`, `mcp-server/`, `e2e/`, `node_modules/` e pastas com ponto. Mantenha esse bloqueio.

## Propostas do modo de edição

PRs de branches `proposta/…` trazem um `handoff/<tela>/propostas/PROP-….json`. Para incorporar, siga
[handoff/PROPOSTAS.md](handoff/PROPOSTAS.md): confira a base, confira contra o DS, aplique em todas as variantes e
atualize o `components.json`.
