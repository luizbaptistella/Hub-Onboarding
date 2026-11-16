# BEN-25 · Benefício aprovado

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Benefício aprovado. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-25` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31706`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31706) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-25.html` |

## Objetivo

Informar que a solicitação foi aprovada. Fecha a validação cadastral (resposta da consulta do último benefício).

## Componentes

3 componentes do DS, 3 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={false} />` | — | — |
| `ResultHero` | 1 | `<ResultHero tone="success" title="Sua solicitação foi aprovada" description="Seus documentos foram verificados com sucesso. Você já pode aproveitar seus benefícios." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="primary" onClick={() => {}}>Continuar</Button>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Solicitação aprovada | [`2643:31706`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31706) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Sua solicitação foi aprovada. Seus documentos foram verificados com sucesso. Você já pode aproveitar seus benefícios." CTA "Continuar".
- Continuar leva à escolha entre comprar ingresso inteira ou meia-entrada (BEN-01). Se escolher inteira, o fluxo termina ali.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-11 | Solicitação aprovada? | Cadastro concluído? Sim | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-01 | Tipo de ingresso | Continuar | Caminho principal | Fecha a validação cadastral; aqui a pessoa escolhe comprar inteira (termina o fluxo) ou meia-entrada (BEN-02) |

## Pendências

- Esta tela é diferente da meia-entrada já validada (BEN-27): aqui fecha a validação cadastral; lá o benefício já estava aprovado e dentro da validade.
- No Figma o CTA não tem destino desenhado; a ligação com BEN-01 vem da explicação do produto.

## Critérios de aceite

- O título é o único `h1`.
- Continuar abre a escolha entre inteira e meia-entrada.
