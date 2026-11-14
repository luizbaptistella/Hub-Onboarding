# BEN-05 · ID Jovem · método de validação

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** ID Jovem: câmera (cartão e QR) ou código digitado. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-05` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32025`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32025) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-05.html` |

## Objetivo

Jovem de baixa renda: escolher como validar o ID Jovem, por QR Code ou por código.

## Componentes

2 componentes do DS, 2 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Validação ID Jovem" subtitle="Selecione a forma como prefere validar seu benefício do ID Jovem." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Card de formato da carteirinha | Card grande com título, chevron e ilustração do mascote, reconstruído do Figma 2643:32390 e 2643:32396 (usado também na BEN-05, como melhoria). O DS não tem card com ilustração. Proposta para o DS. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | QR Code ou código | [`2643:32025`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32025) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- **Caminho 1, câmera:** "Capturar cartão e QR Code" abre a foto do cartão ID Jovem (BEN-15, variante cartão), depois a conferência do cartão (BEN-18), depois o QR Code pela câmera (BEN-15, variante QR, e BEN-17).
- **Caminho 2, código:** "Inserir código do ID Jovem" abre as instruções do site (BEN-06). A pessoa entra no site com o próprio login, copia o código da conta e o digita em BEN-07.
- Só o ID Jovem tem fluxo. CadÚnico não é habilitado no tenant Palmeiras nesta fase.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Jovem de baixa renda | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Capturar cartão e QR Code pela câmera | Caminho principal | Caminho 1: foto do cartão ID Jovem, depois o QR Code (câmera) |
| BEN-06 | ID Jovem · acesse o site | Inserir código ID Jovem | Caminho alternativo | Caminho 2: o código sai do site do ID Jovem, depois do login do usuário |

## Pendências

- A ligação com BEN-06 não tem conector no Figma.

## Critérios de aceite

- Os dois cartões levam aos caminhos corretos.
- O título é o único `h1`.
