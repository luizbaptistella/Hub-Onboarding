# BEN-18 · Conferir a foto

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Conferência da foto (só câmera). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-18` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31579`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31579) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 3 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-18.html` |

## Objetivo

Conferir se a foto do documento ficou legível antes de enviar. Só para o caminho de câmera.

## Componentes

4 componentes do DS, 7 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `Image` | 1 | `<Image src="../DOC-05-crnm-confirmacao-frente/img/frente.jpg" alt="Foto do documento enviada" fit="contain" rounded…` | — | — |
| `Button` | 2 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | children, iconEnd, variant | — |
| `PageHeading` | 3 | `<PageHeading tone="neutral" title="Confira se a imagem está legível." subtitle="É importante que a foto do seu documento esteja legível, para validarmos ele o quanto antes." />` | subtitle, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Prévia da foto | Área que estica entre o título e os botões para mostrar a foto (Image do DS dentro). |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Foto do documento | [`2643:31579`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31579) | [telas/documento](telas/documento/screen.html) |
| 2 | Foto da carteirinha | [`2643:32103`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32103) | [telas/carteirinha](telas/carteirinha/screen.html) |
| 3 | Cartão ID Jovem | [`2643:31618`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31618) | [telas/idjovem](telas/idjovem/screen.html) |

## Comportamento

- Duas versões: foto do documento ("Confira se a imagem está legível.") e foto da carteirinha ("Confira se sua foto está legível.").
- "Continuar" segue para a validação. "Tirar outra foto" volta à câmera.
- O upload de PDF oficial **não passa por esta tela**: vai à conferência do arquivo (BEN-21).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-16 | Câmera do documento | Foto tirada | Caminho principal | Documento enquadrado; a captura leva à conferência (só foto: câmera) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-16 | Câmera do documento | Tirar outra foto | Voltar | — |
| BEN-22 | Status · dados recebidos | Continuar → Rodou com sucesso? Sim | Caminho principal | — |
| BEN-26 | Falha de sistema (tela genérica) | Continuar → Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |
| BEN-15 | Tutorial da captura do comprovante | Continuar | Caminho principal | ID Jovem: depois da foto do cartão, a captura do QR Code |

## Pendências

- O Figma repete a revisão do documento em várias cópias (Professor-08, PCD-08 etc.).
- A foto do hub é uma imagem de apoio.
- Confirmar se a foto do documento ainda existe em algum comprovante, já que o upload é PDF oficial e a câmera ficou para o QR Code (ver BEN-16).

## Critérios de aceite

- Continuar leva à validação.
- Tirar outra foto volta à câmera.
