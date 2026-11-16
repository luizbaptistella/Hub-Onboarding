# BEN-28 · Cadastro concluído

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Cadastro concluído. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-28` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31596`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31596) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-28.html` |

## Objetivo

Confirmar que os documentos foram enviados para análise e redirecionar.

## Componentes

2 componentes do DS, 2 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `StatusScreen` | 1 | `<StatusScreen title="Cadastro concluído!" tone="success" description="Seus documentos foram enviados para análise. O status da aprovação será comunicado por e-mail e SMS." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `RedirectCountdown` | 1 | `<RedirectCountdown seconds={3} continueLabel="Continuar agora" onComplete={() => {}}>Vamos te redirecionar automaticamente para a próxima etapa.</RedirectCountdown>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

StatusScreen do DS com `RedirectCountdown` no rodapé.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Cadastro concluído | [`2643:31596`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31596) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Cadastro concluído! Seus documentos foram enviados para análise. O status da aprovação será comunicado por e-mail e SMS." e "Vamos te redirecionar automaticamente para a próxima etapa."
- Destino do redirecionamento (DEC-23): entrando pela API (`POST /v1/journeys`), a pessoa volta ao `returnUrl` informado pelo cliente, que pode ser diferente para cada tipo de ingresso. Entrando pelo onboarding, vai para a área do cliente (AREA-01). O hub mostra o caminho do onboarding.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-27 | Meia-entrada já validada | Cadastro concluído | Caminho principal | A API já responde benefit APPROVED, sem abrir jornada nova: não há o que validar |
| BEN-23 | Validação em análise | Resultado aprovado (espera na página) | Automática (timer) | Proposta do hub: a espera termina em Cadastro concluído. Simulação: ?res=aprovado |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| AREA-01 | Meu cadastro | Fim da jornada → Entrou por jornada da API? Não · entrou pelo onboarding | Caminho principal | Vai para a área do cliente |
| BEN-29 | SMS do resultado (apoio do protótipo) | Resultado da análise | Caminho alternativo | Aprovado ou reprovado: SMS ao usuário |

## Pendências

- O Figma não tem rótulo de etapa no cabeçalho nem botão; a contagem de 3 s e o "Continuar agora" são proposta do hub.
- O texto do Figma diz "via SMS"; o hub usa "por e-mail e SMS" (decisão do produto), a validar com o design.

## Critérios de aceite

- Depois da contagem, abre a área logada (onboarding) ou o `returnUrl` (API).
- O título é o único `h1`.
