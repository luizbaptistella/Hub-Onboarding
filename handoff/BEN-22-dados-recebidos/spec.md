# BEN-22 · Status · dados recebidos

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Dados recebidos, antes da validação. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-22` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32569`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32569) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-22.html` |

## Objetivo

Confirmar o recebimento dos dados e mostrar as etapas da jornada, já concluídas, antes do resultado da validação.

## Componentes

3 componentes do DS, 3 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `StatusScreen` | 1 | `<StatusScreen title="Recebemos seus dados cadastrais!" tone="success" />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `JourneyStepper` | 1 | `<JourneyStepper steps={[{ label: "Cadastro", state: "done" }, { label: "Captura de documentos", state: "done", icon: "document" }, { label: "Biometria facial", state: "done", icon: "face"…` | — | — |
| `RedirectCountdown` | 1 | `<RedirectCountdown seconds={3} continueLabel="Continuar agora" onComplete={() => {}}>Estamos validando o seu benefício.</RedirectCountdown>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

StatusScreen do DS com `JourneyStepper` e `RedirectCountdown` no rodapé.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Dados recebidos | [`2643:32569`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32569) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Título "Recebemos seus dados cadastrais!" e as quatro etapas concluídas: Cadastro, Captura de documentos, Biometria facial e Validação de benefícios.
- Contagem curta e "Continuar agora" levam à espera da validação (BEN-23, processando). No hub (iframe) o timer não navega.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-07 | ID Jovem · código de validação | Rodou com sucesso? Sim | Caminho principal | — |
| BEN-18 | Conferir a foto | Rodou com sucesso? Sim | Caminho principal | — |
| BEN-21 | Conferir o arquivo enviado | Rodou com sucesso? Sim | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-19 | Aprovado? | Resposta do servidor → Análise concluída? Sim | Caminho principal | — |
| BEN-23 | Validação em análise | Resposta do servidor → Análise concluída? Ainda não, demorou mais de 20 s | Caminho alternativo | Fica em "Avaliando as informações preenchidas..." até o resultado aparecer ali; o resultado também vai por e-mail, SMS e webhook |

## Pendências

- No Figma o rodapé diz "Redirecionando para a captura de documentos de identidade..." (texto herdado do onboarding); o hub usa "Estamos validando o seu benefício." (proposta).
- Duração da contagem a definir (3 s é proposta).
- É a mesma tela de BIO-07 e DOC-10, com outro texto e com as quatro etapas concluídas.

## Critérios de aceite

- As quatro etapas aparecem concluídas.
- Depois da contagem, abre a espera da validação.
