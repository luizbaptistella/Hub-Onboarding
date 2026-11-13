# CLAUDE.md

As regras do projeto valem para qualquer agente e ficam no AGENTS.md:

@AGENTS.md

## Específico do Claude Code

- **Handoff pelo MCP.** Se o servidor `ellena-hub` estiver conectado, prefira as ferramentas dele a abrir pastas:
  `hub_get_screen`, `hub_get_screen_components`, `hub_get_flow` e `hub_search`. Como conectar: [mcp-server/README.md](mcp-server/README.md).
- **Design systems nos artefatos.** A fonte do DS Palmeiras · Onboarding e do DS Ellena (backoffice) são artefatos do
  claude.ai. Leia o artefato com a ferramenta Artifact (`read` com o caminho do arquivo) em vez de deduzir pelo bundle copiado.
- **Revisão de componente do DS.** Pedidos como "revisa o componente X" ou "aplica a proposta" seguem a skill
  `ds-component-review`.
- **Verificação visual.** Para conferir uma tela, suba a app (`node app/src/server.mjs`) e abra
  `http://127.0.0.1:8800/hub/` no navegador do app, em largura de celular (375 px) para as telas do onboarding.
