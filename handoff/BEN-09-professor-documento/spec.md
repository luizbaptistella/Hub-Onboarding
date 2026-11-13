# BEN-09 · Professor · escolha do documento

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Professor: escolha do documento. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-09` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34418`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34418) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 4 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-09.html` |

## Objetivo

Professor: escolher o documento comprovante (CNDB, carteira funcional ou holerite) e a forma de envio.

## Componentes

6 componentes do DS, 16 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Documento professor" subtitle="Selecione um dos documentos listados abaixo para continuar com a validação." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `DocumentOption` | 3 | `<DocumentOption value="cndb" title="CNDB" description="Carteira Nacional Docente do Brasil" />` | description, title, value | — |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |
| `RadioGroup` | 4 | `<RadioGroup legend="Qual documento você vai enviar?" hideLegend value="" onChange={() => {}} />` | value | — |
| `ActionRow` | 6 | `<ActionRow icon="camera" onClick={() => {}}>Tirar foto do documento</ActionRow>` | children, icon | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Nenhum escolhido | [`2643:34418`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34418) | [telas/fechado](telas/fechado/screen.html) |
| 2 | CNDB aberta | [`2643:34144`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34144) | [telas/cndb](telas/cndb/screen.html) |
| 3 | Carteira funcional aberta | [`2643:34381`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34381) | [telas/funcional](telas/funcional/screen.html) |
| 4 | Holerite aberto | [`2643:34401`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34401) | [telas/holerite](telas/holerite/screen.html) |

## Comportamento

- Três documentos em `DocumentOption`; o escolhido abre com "Tirar foto do documento" e "Fazer upload do documento". Não há botão de continuar: o toque numa das ações avança.
- No Figma cada documento leva a um formulário de dados funcionais (BEN-11), com duas versões, uma para foto e outra para upload.
- A declaração da escola e a CTPS **não são aceitas** por enquanto (nota do Figma "Vamos inserir declaração da escola e CTPS?").
- O CNDB (Carteira Nacional Docente do Brasil) terá um tutorial próprio; cada documento terá o seu, e o conteúdo clonado entre as telas do Figma será adaptado a cada um.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Professor | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-11 | Dados funcionais | Tirar foto ou Fazer upload do documento | Caminho principal | CNDB, carteira funcional ou holerite; cada um tem duas versões do formulário (foto e upload) |

## Pendências

- Os subtítulos do Figma estão errados: "Carteira funcional" com "Carteira Nacional de Habilitação" e "Holerite" com "Documento internacional" (copiados de outro componente). O hub propõe "Carteira funcional de professor" e "Contracheque do mês atual ou do anterior".
- O tutorial próprio do CNDB não existe no Figma: o hub traz uma versão proposta (BEN-15, variante CNDB) para validar com o design. Hoje o Figma leva o CNDB ao tutorial "Abra o holerite".
- O upload aceita só PDF oficial. Confirmar se "Tirar foto do documento" continua nesta tela (ver BEN-16).
- Prints de pesquisa do Figma sobre QR Code: o CNDB sempre tem (consulta ao MEC); declaração com assinatura digital às vezes; holerite e carteira funcional dependem da rede. Documento sem QR Code não é válido.
- O Figma usa rótulos de cabeçalho de outras etapas ("Validação de Identidade", "Validação de Professor", "Validação facial") e mostra 3 de 4 segmentos de progresso nas telas de captura. O hub usa "Validação de benefício" e "Etapa 4 de 4" (benefícios é a última etapa do produto) em toda a raia. As telas de resultado (BEN-23 a BEN-26) não têm barra de progresso no Figma, e o hub segue isso.

## Critérios de aceite

- Tocar num documento abre as formas de envio.
- Cada forma de envio leva ao formulário de dados funcionais.
