# BEN-04 · Estudante · passo a passo (carteirinha digital)

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Estudante com carteirinha digital: resumo das etapas. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-04` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32421`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32421) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-04.html` |

## Objetivo

Estudante com carteirinha digital: mostrar as três etapas do envio antes de começar.

## Componentes

4 componentes do DS, 6 instâncias, mais 3 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação estudantil" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Valide sua carteirinha em 3 passos" subtitle="É rápido e simples. Tenha seu benefício de meia-entrada pronto em minutos." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `StepNumber` | 3 | `<StepNumber value={1} total={3} decorative />` | value | — |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Lista de motivos | Lista simples (título + ul). Proposta: usar List do DS. |
| Cartão de ingresso | Cartão com selo, título, texto e botão (Inteira e Meia-entrada). O DS não tem cartão de ingresso. Proposta para o DS. |

Os números dos passos usam o `StepNumber` do DS. As ilustrações do Figma por passo não foram exportadas.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Carteirinha digital | [`2643:32421`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32421) | [telas/digital](telas/digital/screen.html) |

## Comportamento

- Três passos: "Clique em “Fazer upload do documento”", "Selecione sua carteirinha digital" e "Envie sua carteirinha". Continuar abre o tutorial do upload (BEN-19).
- O upload aceita só PDF oficial, baixado das plataformas do governo. Os textos de "foto" do Figma viraram "PDF" (proposta do hub).
- A variante da carteirinha física (2643:32332, com selfie) saiu: entrou no Figma por engano.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-03 | Estudante · formato da carteirinha | Carteirinha Digital | Caminho alternativo | Variante digital |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-19 | Tutorial do upload | Continuar | Caminho principal | Digital: tutorial do upload |

## Pendências

- Os textos com "PDF" são proposta do hub e precisam ser validados com o design.
- No Figma o espaço duplo em "sua  carteirinha" e as aspas desbalanceadas em ”Fazer upload do documento”. foram corrigidos no hub.
- Confirmar se este passo a passo continua: a sequência indicada pelo produto (2643:31726 → 32379 → 32119 → 32404) não o inclui.

## Critérios de aceite

- As três etapas aparecem numeradas, na ordem.
- Continuar leva ao tutorial do upload.
