# Ellena Hub · Palmeiras · Onboarding

Hub do produto **Palmeiras · Onboarding**: o fluxograma das jornadas, o protótipo navegável de cada tela, o handoff
para desenvolvimento (specs, componentes e marcação) e os design systems usados, tudo numa aplicação web com login
do time e um servidor MCP para consultar o handoff direto no Claude.

## O que tem aqui

| Pasta ou arquivo | O que é |
|---|---|
| `index.html` | Hub: fluxograma em canvas com as raias da jornada, painel de cada tela, histórico e Em validação. Servido em `/hub/`. |
| `*.css`, `*.js` na raiz | Peças comuns do protótipo das telas (`acesso.js`, `estrangeiro.js`, `beneficio.js`, `area.js`, `comments.js`…). |
| `handoff/` | Uma pasta por tela (`<CÓDIGO>-<nome>/`) com `spec.md`, `components.json`, `screen.html` e variantes em `telas/`. Comece por [handoff/INDEX.md](handoff/INDEX.md) e [handoff/README.md](handoff/README.md). |
| `ds/` | Bundle do DS **Palmeiras · Onboarding** (`bundle.js`, `bundle.css`), copiado do artefato do DS. |
| `design-system/` | Tokens e componentes CSS do onboarding e do Benefício, com assets. Ver [design-system/DESIGN-SYSTEM.md](design-system/DESIGN-SYSTEM.md). |
| `design-system-backoffice/` | DS **Ellena** do backoffice (aba Backoffice do DS no hub). Ver [design-system-backoffice/README.md](design-system-backoffice/README.md). |
| `app/` | Aplicação web (Node 20, sem dependências): login, API JSON em `/api`, MCP em `/mcp`, hub em `/hub/`. |
| `mcp-server/` | Servidor MCP somente leitura sobre o handoff. Ver [mcp-server/README.md](mcp-server/README.md). |
| `VERSIONAMENTO.md` | Como o hub mostra o histórico de cada tela e o que está em validação. |
| `handoff/PROPOSTAS.md` | Modo de edição das telas: propostas de alteração que viram PR. |
| `render.yaml` | Deploy no Render. |

## Rodar localmente

Pré-requisito: Node 20+.

```bash
npm --prefix mcp-server install
```

```bash
node app/src/server.mjs
```

Abra http://127.0.0.1:8800. Sem `APP_PASSWORD`, o login fica desligado (só em `127.0.0.1`); o hub fica em
http://127.0.0.1:8800/hub/. O `npm install` do `mcp-server` é necessário porque a app usa o SDK MCP dele.

## Testes

```bash
npm --prefix app test
```

```bash
npm --prefix mcp-server test
```

Os testes usam o `node --test` nativo, sem dependências extras.

## Variáveis de ambiente

| Variável | Padrão | Uso |
|---|---|---|
| `APP_PASSWORD` | (vazio) | Senha única do time. Obrigatória fora de `127.0.0.1`. |
| `HOST` / `PORT` | `127.0.0.1` / `8800` | Endereço da app. |
| `COOKIE_SECURE`, `TRUST_PROXY` | (vazio) | `1` em produção (atrás do proxy do Render, com HTTPS). |
| `MCP_TOKEN` | (vazio) | Token Bearer do `/mcp`. Sem ele, o endpoint fica desligado. |
| `GITHUB_TOKEN`, `GITHUB_REPO` | (vazio), remote `origin` | Aba Em validação e PRs das propostas. No Render, `GITHUB_REPO` é `ellena-ai/ellena-product-hub` (`render.yaml`). Ver [VERSIONAMENTO.md](VERSIONAMENTO.md). |
| `PROPOSTAS_LOCAL` | (vazio) | `1` grava propostas no disco local em vez de abrir PR. |
| `HUB_HANDOFF_DIR` | `handoff/` | Pasta do handoff servida pelo MCP. |

Nenhum segredo vai para o repositório: senha e tokens ficam no painel do Render e no canal de segredos do time.

## Como contribuir

Repositório principal: https://github.com/ellena-ai/ellena-product-hub

1. Crie uma branch; nada vai direto para a `main`.
2. Use o modelo de commit (`git config commit.template .gitmessage`) e preencha os trailers `Tela:`, `Motivo:` e `Ref:`.
   O hub lê esses trailers na aba Histórico de cada tela.
3. Abra o PR pelo modelo de `.github/pull_request_template.md` e use **squash merge**.

Detalhes em [VERSIONAMENTO.md](VERSIONAMENTO.md).

## Precedência das fontes

**DS Palmeiras · Onboarding > `spec.md` da tela > implementação atual.** Quando duas fontes discordam, vale a da esquerda.

## Deploy

O Render usa o [render.yaml](render.yaml): instala o `mcp-server`, sobe `node app/src/server.mjs` e checa `/healthz`.
Segredos (`APP_PASSWORD`, `MCP_TOKEN`, `GITHUB_TOKEN`) são definidos no painel do serviço.
