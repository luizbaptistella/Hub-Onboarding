# BEN-03 · Estudante · formato da carteirinha

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Estudante: formato da carteirinha. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-03` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32379`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32379) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-03.html` |

## Objetivo

Estudante: escolher se a carteirinha é física ou digital.

## Componentes

2 componentes do DS, 2 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação estudantil" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Quase lá! Agora só falta verificar seus dados" subtitle="Primeiramente, selecione o formato da sua carteirinha de estudante para iniciar a validação." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Card de formato da carteirinha | Card grande com título, chevron e ilustração do mascote, reconstruído do Figma 2643:32390 e 2643:32396 (usado também na BEN-05, como melhoria). O DS não tem card com ilustração. Proposta para o DS. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Física ou digital | [`2643:32379`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32379) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Dois cartões clicáveis: "Carteirinha Física" e "Carteirinha Digital". O toque avança; não há botão de continuar.
- Física → tutorial do QR Code da carteirinha (BEN-15, variante QR Code da carteirinha). Digital → passo a passo da carteirinha digital (BEN-04).
- O passo a passo da física, com selfie (2643:32332), entrou no Figma por engano e saiu do fluxo.
- O cabeçalho mostra "Validação estudantil", como no Figma.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Estudante | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Carteirinha Física | Caminho principal | Tutorial do QR Code da carteirinha (2643:32119). O passo a passo da física, com selfie, saiu do fluxo |
| BEN-04 | Estudante · passo a passo (carteirinha digital) | Carteirinha Digital | Caminho alternativo | Variante digital |

## Pendências

- O frame se chama "IDJovem-02" no Figma, mas o conteúdo é de estudante (2643:32379). Existe outra "IDJovem-02" (2643:32025) que é a escolha de método do ID Jovem (BEN-05).
- A sequência indicada pelo produto é 2643:31726 → 32379 → 32119 → 32404 (categorias, formato, QR Code, tutorial do upload). Confirmar se, depois do QR Code, o estudante vai direto ao upload do PDF.
- O Figma usa ilustração em cada cartão; o hub usa o ícone do `OptionCard`.
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Cada cartão leva ao caminho certo.
- O título "Quase lá! Agora só falta verificar seus dados" é o único `h1`.
