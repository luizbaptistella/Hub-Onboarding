# BEN-31 · PcD · como enviar o laudo

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** PcD: como enviar o laudo (foto ou PDF). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-31` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | sem Figma (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Proposta do hub (sem Figma), com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-31.html` |

## Objetivo

PcD: escolher como enviar o laudo médico, fotografando com a câmera ou enviando um PDF de qualquer origem.

## Componentes

4 componentes do DS, 5 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Como enviar o laudo médico?" subtitle="Você pode fotografar o laudo com a câmera do celular ou enviar um PDF." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `OptionCard` | 2 | `<OptionCard icon="photo_camera" title="Tirar foto do laudo" description="Câmera do celular" onClick={() => {}} />` | description, icon, title | — |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Foto ou PDF (sem Figma) | sem Figma | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Duas opções: "Tirar foto do laudo" (câmera, BEN-15 variante laudo) e "Enviar PDF do laudo" (upload, BEN-20 variante laudo).
- Os dois caminhos são distintos. O PDF não precisa ser oficial e é conferido por OCR.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-08 | PcD · dados do laudo médico | Continuar | Caminho principal | Dados do laudo preenchidos: escolha entre foto e PDF |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Tirar foto do laudo | Caminho principal | Câmera do celular: tutorial "Abra o laudo médico" |
| BEN-20 | Upload do documento | Enviar PDF do laudo | Caminho alternativo | Upload de PDF de qualquer origem; a conferência é por OCR |

## Pendências

- Proposta sem Figma. O Figma não mostra essa escolha: vai do formulário do laudo direto ao tutorial da foto, e o upload do laudo não tem tela.
- Confirmar se o laudo pode ser enviado só por uma das formas, ou se as duas aparecem sempre.

## Critérios de aceite

- As duas opções levam aos caminhos corretos.
- O título é o único `h1`.
