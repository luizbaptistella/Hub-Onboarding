# BEN-05 · ID Jovem · método de validação

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** ID Jovem: método de validação. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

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

4 componentes do DS, 5 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Validação ID Jovem" subtitle="Selecione a forma como prefere validar seu benefício do ID Jovem." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `OptionCard` | 2 | `<OptionCard icon="qr_code_scanner" title="Capturar QR Code" onClick={() => {}} />` | icon, title | — |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | QR Code ou código | [`2643:32025`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32025) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Capturar QR Code" abre o tutorial do QR Code do ID Jovem (BEN-15). "Inserir código ID Jovem" abre as instruções do site (BEN-06).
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
| BEN-15 | Tutorial da captura do comprovante | Capturar QR Code | Caminho principal | Tutorial do QR Code do ID Jovem |
| BEN-06 | ID Jovem · acesse o site | Inserir código ID Jovem | Lacuna (a desenhar) | Sem conector no Figma |

## Pendências

- A ligação com BEN-06 não tem conector no Figma.

## Critérios de aceite

- Os dois cartões levam aos caminhos corretos.
- O título é o único `h1`.
