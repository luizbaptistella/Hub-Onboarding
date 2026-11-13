# BEN-10 · Servidor da rede pública · escolha do documento

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Servidor da rede pública de ensino: escolha do documento. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-10` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:33331`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-33331) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 3 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-10.html` |

## Objetivo

Servidor da rede pública de ensino: escolher o documento comprovante (carteira funcional ou holerite).

## Componentes

6 componentes do DS, 11 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Documento servidor de rede pública de ensino" subtitle="Selecione um dos documentos listados abaixo para continuar com a validação." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `DocumentOption` | 2 | `<DocumentOption value="funcional" title="Carteira funcional" description="Carteira funcional de servidor público" />` | description, title, value | — |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |
| `RadioGroup` | 3 | `<RadioGroup legend="Qual documento você vai enviar?" hideLegend value="" onChange={() => {}} />` | value | — |
| `ActionRow` | 3 | `<ActionRow icon="camera" onClick={() => {}}>Tirar foto do documento</ActionRow>` | children, icon | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Nenhum escolhido | [`2643:33331`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-33331) | [telas/fechado](telas/fechado/screen.html) |
| 2 | Carteira funcional aberta | [`2643:33364`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-33364) | [telas/funcional](telas/funcional/screen.html) |
| 3 | Holerite aberto | [`2643:33380`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-33380) | [telas/holerite](telas/holerite/screen.html) |

## Comportamento

- Dois documentos. Carteira funcional abre com foto e upload; Holerite só tem "Tirar foto do documento" no Figma, sem caminho de upload.
- Cada ação abre o formulário de dados funcionais (BEN-11, versão com Cargo).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Servidor da rede pública de ensino | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-11 | Dados funcionais | Tirar foto ou Fazer upload do documento | Caminho principal | Carteira funcional ou holerite (holerite só tem foto) |

## Pendências

- O subtítulo do Holerite no Figma é "Documento internacional" (errado); o hub propõe "Contracheque do mês atual ou do anterior".
- Definir se o holerite aceita upload. O upload aceita só PDF oficial: confirmar se "Tirar foto do documento" continua (ver BEN-16).
- O título do Figma é "Documento Servidor de rede pública de ensino" e o cabeçalho diz "Validação de Professor".
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Carteira funcional abre foto e upload; holerite abre só foto.
- Cada ação leva ao formulário de dados funcionais.
