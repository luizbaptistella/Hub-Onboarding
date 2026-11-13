# BEN-20 · Upload do documento

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Upload do PDF oficial. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-20` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34653`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34653) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 4 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-20.html` |

## Objetivo

Enviar o PDF oficial do comprovante. É o caminho de upload, separado da captura por câmera.

## Componentes

4 componentes do DS, 13 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Enviar documento</Button>` | — | — |
| `AppHeader` | 4 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | title | — |
| `PageHeading` | 4 | `<PageHeading tone="neutral" title="Faça upload do seu documento" subtitle="Escolha o PDF oficial, baixado da plataforma do governo. Não use foto nem imagem da galeria." />` | title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `UploadArea` | 4 | `<UploadArea id="ben-upload" label="Documento" status="idle" accept="application/pdf" typeError="Este arquivo não é um PDF oficial. Use o PDF baixado do site ou do app do governo, sem foto…` | error, file, label, status | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Usa o `UploadArea` do DS.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Área vazia | [`2643:34653`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34653) | [telas/vazio](telas/vazio/screen.html) |
| 2 | Arquivo recusado (não é PDF oficial) | sem Figma | [telas/erro-arquivo](telas/erro-arquivo/screen.html) |
| 3 | Carteirinha digital | [`2643:32268`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32268) | [telas/carteirinha](telas/carteirinha/screen.html) |
| 4 | Arquivo escolhido (sem Figma) | sem Figma | [telas/arquivo](telas/arquivo/screen.html) |

## Comportamento

- Aceita **só PDF oficial**, baixado de site ou app do governo, até 5 MB. Não aceita foto nem imagem da galeria.
- Arquivo que não é PDF oficial (`erro-arquivo`) é recusado no próprio campo: "Este arquivo não é um PDF oficial. Use o PDF baixado do site ou do app do governo, sem foto nem imagem da galeria." Não muda de tela; a pessoa escolhe outro arquivo.
- Enviar documento fica sempre ativo e valida ao enviar: sem arquivo, mostra o erro no campo e leva o foco a ele. Com arquivo válido, vai à conferência do arquivo (BEN-21) para todos os comprovantes em PDF, inclusive a carteirinha digital.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-19 | Tutorial do upload | Continuar | Caminho principal | Depois de escolher o arquivo na galeria do celular |
| BEN-21 | Conferir o arquivo enviado | Enviar outro arquivo | Voltar | — |
| BEN-26 | Falha de sistema na validação | Tentar novamente | Voltar | Erro de sistema refaz o envio do mesmo arquivo; o hub leva ao upload |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-21 | Conferir o arquivo enviado | Enviar documento | Caminho principal | Documento de identidade |
| BEN-21 | Conferir o arquivo enviado | Enviar documento | Caminho alternativo | Carteirinha digital (PDF oficial): conferência do arquivo, nunca da foto |

## Pendências

- O Figma diz "a partir da galeria do celular" e "Apenas documentos oficiais em PDF": vale o PDF, e o texto da galeria sai.
- O Figma diz "Faça upload do seu CIN" em telas de holerite e de carteira funcional, e "Fazer upload documento" no texto contra "Fazer upload do documento" no botão.
- Como validar que o PDF é oficial (assinatura, origem, QR Code do documento)? O hub só checa o tipo e o tamanho.
- Os textos do hub são proposta: "PDF oficial de site ou app do governo, até 5 MB."
- Seis cópias no Figma (1182 a 1187).
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Sem arquivo, o botão mostra o erro no campo.
- Arquivo que não é PDF oficial mostra a recusa no campo, sem trocar de tela.
