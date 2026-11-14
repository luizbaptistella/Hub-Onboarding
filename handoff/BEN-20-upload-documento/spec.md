# BEN-20 · Upload do documento

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Upload de PDF (oficial, ou qualquer PDF no laudo). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-20` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34653`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34653) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 5 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-20.html` |

## Objetivo

Enviar um PDF. Caminho de upload, separado da câmera. Para documentos do governo o PDF precisa ser oficial; o laudo médico aceita qualquer PDF.

## Componentes

4 componentes do DS, 16 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Enviar documento</Button>` | — | — |
| `AppHeader` | 5 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | title | — |
| `PageHeading` | 5 | `<PageHeading tone="neutral" title="Faça upload do seu documento" subtitle="Escolha o PDF oficial, baixado da plataforma do governo. Não use foto nem imagem da galeria." />` | subtitle, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `UploadArea` | 5 | `<UploadArea id="ben-upload" label="Documento" status="idle" accept="application/pdf" typeError="Este arquivo não é um PDF oficial. Use o PDF baixado do site ou do app do governo, sem foto…` | error, file, hint, label, status, typeError | — |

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
| 3 | Laudo médico em PDF (qualquer origem) | sem Figma | [telas/laudo](telas/laudo/screen.html) |
| 4 | Carteirinha digital | [`2643:32268`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32268) | [telas/carteirinha](telas/carteirinha/screen.html) |
| 5 | Arquivo escolhido (sem Figma) | sem Figma | [telas/arquivo](telas/arquivo/screen.html) |

## Comportamento

- **Documento oficial** (identidade, carteirinha, CNDB, holerite, carta de concessão do INSS): só PDF oficial, baixado de site ou app do governo, até 5 MB. Sem foto nem imagem da galeria.
- **Laudo médico** (`laudo`): qualquer PDF, até 5 MB. Os dados são conferidos por OCR.
- Arquivo recusado (`erro-arquivo`): mensagem no próprio campo, sem trocar de tela. Não diz se o PDF é ou não oficial além do necessário.
- Enviar documento fica sempre ativo e valida ao enviar: sem arquivo, mostra o erro no campo e leva o foco a ele. Com arquivo válido, vai à conferência (BEN-21) para todos.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-31 | PcD · como enviar o laudo | Enviar PDF do laudo | Caminho alternativo | Upload de PDF de qualquer origem; a conferência é por OCR |
| BEN-19 | Tutorial do upload | Continuar | Caminho principal | Depois de escolher o arquivo na galeria do celular |
| BEN-21 | Conferir o arquivo enviado | Enviar outro arquivo | Voltar | — |
| BEN-17 | Câmera do QR Code | Enviar arquivo | Caminho alternativo | Sem acesso à câmera (proposta sem Figma): upload de PDF, carteirinha para o estudante e documento para os demais |
| BEN-16 | Câmera do documento | Enviar arquivo | Caminho alternativo | Sem acesso à câmera: upload de PDF do tipo do envio (carteirinha, laudo ou documento) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-21 | Conferir o arquivo enviado | Enviar documento | Caminho principal | Documento de identidade |
| BEN-21 | Conferir o arquivo enviado | Enviar documento | Caminho alternativo | Carteirinha digital (PDF oficial): conferência do arquivo, nunca da foto |

## Pendências

- Como validar que o PDF oficial é de fato oficial? Pela resposta do produto a validação é por OCR e leitura do QR Code do documento, se houver. Ainda não está definido o que faz o hub quando o OCR não acha o QR ou os dados.
- O Figma diz "a partir da galeria do celular" e "Apenas documentos oficiais em PDF": vale o PDF, e o texto da galeria sai.
- O Figma diz "Faça upload do seu CIN" em telas de holerite e de carteira funcional, e "Fazer upload documento" no texto contra "Fazer upload do documento" no botão.
- Seis cópias no Figma (1182 a 1187). Para o laudo não há tela de upload no Figma: o hub usa a mesma tela com o texto do laudo.
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Sem arquivo, o botão mostra o erro no campo.
- Arquivo recusado mostra a mensagem no campo, sem trocar de tela.
- No laudo, qualquer PDF é aceito.
