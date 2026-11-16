# BEN-21 · Conferir o arquivo enviado

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Conferência do arquivo enviado. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-21` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34535`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34535) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-21.html` |

## Objetivo

Conferir o PDF oficial enviado antes da validação. Também é a conferência da carteirinha digital.

## Componentes

4 componentes do DS, 5 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Confira se o documento que você enviou está legível." subtitle="É importante que a foto do seu documento esteja legível, para validarmos ele o quanto an…` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Image` | 1 | `<Image src="../DOC-05-crnm-confirmacao-frente/img/frente.jpg" alt="Prévia do documento enviado" fit="contain" round…` | — | — |
| `Button` | 2 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | children, iconEnd, variant | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Prévia da foto | Área que estica entre o título e os botões para mostrar a foto (Image do DS dentro). |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Prévia do arquivo | [`2643:34535`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34535) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Confira se o documento que você enviou está legível." Continuar segue para a validação; "Enviar outro arquivo" volta ao upload (BEN-20).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-20 | Upload do documento | Enviar documento | Caminho principal | Documento de identidade |
| BEN-20 | Upload do documento | Enviar documento | Caminho alternativo | Carteirinha digital (PDF oficial): conferência do arquivo, nunca da foto |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-20 | Upload do documento | Enviar outro arquivo | Voltar | — |
| BEN-22 | Status · dados recebidos | Continuar → Rodou com sucesso? Sim | Caminho principal | — |
| BEN-26 | Falha de sistema (tela genérica) | Continuar → Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |

## Pendências

- Seis cópias no Figma (1176 a 1181), com uma imagem gerada por IA como exemplo.
- A prévia do hub é uma foto; para PDF, definir se mostra a primeira página.
- Mantido com o nome "legível" do Figma; para PDF talvez seja "Confira se o arquivo está completo". Validar com o design.
- Esta é a conferência do arquivo antes do envio. A leitura de dados e de QR é por OCR depois, na validação (DEC-18/19).
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Continuar leva à validação.
- Enviar outro arquivo volta ao upload.
