# Memória do projeto · Ellena Hub

Fatos e decisões que não estão óbvios no código. Quem chega ao projeto (pessoa ou agente) deve ler isto junto com o [AGENTS.md](AGENTS.md) e o [README.md](README.md). Atualizada em 2026-11-13.

Sem segredos aqui: valores de tokens, senhas e chaves ficam só no painel do Render e no gerenciador de senhas do time.

## Repositórios

- **Repositório principal:** `ellena-ai/ellena-product-hub` (privado). Nele entram branches, PRs e a `main`.
- **Repositório antigo:** `luizbaptistella/Hub-Onboarding`. Ainda é o `origin` do clone local e ainda é a origem do serviço no Render até que a troca seja feita (ver [pendencias.md](pendencias.md)).
- O código do time foi trazido para o `ellena-product-hub` no PR #2 (squash, commit `5fd0f88`, em 2026-11-13).

## Como o time trabalha

- Nada vai direto para a `main`. Toda mudança entra por PR.
- Merge sempre por **squash**. A mensagem do commit sai do título e da descrição do PR.
- A descrição do PR tem os trailers `Tela:`, `Motivo:` e `Ref:`. O hub lê esses trailers para montar a aba Histórico de cada tela.
- Depois do merge, apagar a branch (regra do time).

## Deploy (Render)

- Serviço `ellena-hub`, plano gratuito. A configuração é gerenciada por Blueprint a partir do `render.yaml` da raiz.
- `HOST=0.0.0.0` exige `APP_PASSWORD` configurado: sem ele, o servidor se recusa a subir (ver `app/src/server.mjs`). Provavelmente foi a causa dos primeiros deploys com erro, mas o log desses deploys não foi analisado.
- `MCP_TOKEN` é um token de máquina separado da senha de login. Não reaproveitar o token de outro projeto: ele daria acesso ao MCP deste hub a quem usa o outro projeto.
- Ao trocar qualquer variável no painel, o Render oferece redeploy. Os deploys deste serviço podem falhar por causa de variável faltando: olhar primeiro o log.

## Autorização da organização `ellena-ai`

- A organização exige **SSO (SAML)**. Tokens e apps só funcionam depois de autorizados para ela.
- Um token fine-grained criado para a organização fica **Pending** até um admin aprovar em *Settings → Personal access tokens → Pending requests*.
- O GitHub CLI pede autorização SSO separada, mesmo com o login ativo no navegador. Quando dá 403 com link de SSO, o conserto é renovar o login do `gh` (`gh auth refresh -h github.com -s repo`).
- O app do Render precisa estar instalado e com acesso ao repositório dentro da organização. Quem faz isso é um dono ou admin.

## Handoff e telas

- O `handoff/` é uma pasta por tela. Parte dele é gerada por `../build-tools/build.py`, que fica **fora** deste repositório.
- Edições manuais em arquivos gerados se perdem na próxima regeneração, se a fonte (`flowdata.py`, `specdata.py`, `compdata.py`) não for atualizada junto.
- Alguns specs e `screen.html` têm links absolutos `file:///Users/...`. Eles são legado do gerador e não devem ser copiados para novos arquivos.

## Testes

- `npm --prefix app test` e `npm --prefix mcp-server test` usam `node --test`, sem dependências extras.
- As contagens esperadas (telas, nós, decisões) vêm de `handoff/flow.json`, e não são mais números fixos. Ao acrescentar telas, os testes continuam valendo.
- Localmente, em 2026-11-13: `app` 61/61 e `mcp-server` 8/8.

## Decisões tomadas

- O hub é **somente leitura**, com uma exceção: `POST /api/propostas`, o modo de edição que abre PR. Não abrir novas rotas de escrita sem decisão do time.
- O hub serve `/hub/` com CSP própria e bloqueia `app/`, `mcp-server/` e `node_modules/`. Manter esse bloqueio.
- Os três arquivos de instrução (AGENTS.md, CLAUDE.md, README.md) ficam na raiz, e o CLAUDE.md importa o AGENTS.md para não duplicar regras.
