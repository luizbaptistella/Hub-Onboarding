# BEN-11 · Dados funcionais

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Dados funcionais de professor e servidor. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-11` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34044`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34044) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 3 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-11.html` |

## Objetivo

Professor e servidor: informar ou confirmar os dados funcionais. Matrícula e órgão passam a ser cadastrados (decisão do produto, 2026-11-13).

## Componentes

5 componentes do DS, 16 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Dados funcionais" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Dados funcionais" subtitle="Preencha os dados abaixo para continuar o cadastro do servidor." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |
| `Select` | 9 | `<Select id="ben-rede" label="Nome da escola" options={["Rede estadual", "Rede municipal", "Rede federal"]} placeholder="Selecione a rede" value="" onChange={() => {}} />` | id, label, options, placeholder, value | — |
| `TextField` | 4 | `<TextField id="ben-matricula" label="Matrícula funcional" placeholder="000000" value="" onChange={() => {}} />` | id, label, placeholder, value | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | 4 campos | [`2643:34161`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34161) | [telas/quatro-campos](telas/quatro-campos/screen.html) |
| 2 | 5 campos, com Cargo | [`2643:34227`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34227) | [telas/cinco-campos](telas/cinco-campos/screen.html) |
| 3 | Preenchido com os dados do cadastro (sem Figma) | sem Figma | [telas/do-cadastro](telas/do-cadastro/screen.html) |

## Comportamento

- Quatro campos (rede, estado e município da rede, órgão empregador e matrícula funcional) ou cinco, com Cargo. A versão de cinco campos chama o órgão de "Órgão empregador / Secretaria".
- **Dados do cadastro:** matrícula e órgão são guardados no cadastro. Quando já existem, o formulário chega preenchido (variante "Preenchido com os dados do cadastro") e a pessoa só confirma.
- Continuar fica sempre ativo e valida ao enviar: mostra o erro em cada campo vazio e leva o foco ao primeiro. Com tudo preenchido, leva ao tutorial do comprovante (BEN-15) no fluxo de foto, ou ao tutorial de upload (BEN-19) no de upload.
- Os dados do formulário são cruzados com o documento por OCR (BEN-21 e a validação). Divergência leva à tela de dados que não conferem (BEN-24, variante divergências).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-09 | Professor · escolha do documento | Tirar foto ou Fazer upload do documento | Caminho principal | CNDB, carteira funcional ou holerite; cada um tem duas versões do formulário (foto e upload) |
| BEN-10 | Servidor da rede pública · escolha do documento | Tirar foto ou Fazer upload do documento | Caminho principal | Carteira funcional ou holerite (holerite só tem foto) |
| BEN-24 | Benefício reprovado | Revisar dados informados | Caminho principal | Variante divergências: volta ao formulário de dados funcionais usado (4 ou 5 campos) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Continuar | Caminho principal | Foto: tutorial do holerite ou da carteira funcional |
| BEN-19 | Tutorial do upload | Continuar | Caminho alternativo | Upload: tutorial do upload |

## Pendências

- Onde o cadastro recebe matrícula e órgão pela primeira vez: no próprio formulário (BEN-11) ou numa tela do cadastro (CAD)? Hoje o hub salva no formulário.
- O rótulo do Figma é "Nome da escola" com o placeholder "Selecione a rede"; o hub usa o mesmo rótulo do Figma.
- O cabeçalho "Dados funcionais 3/4" aparece só neste formulário. A matrícula do Figma aparece com "000000" como valor.
- O Figma tem nove cópias do formulário; só as versões de 4 e 5 campos têm estrutura distinta.
- Origem dos dados dos selects (rede, município e órgão): lista de exemplo; deve vir de uma base da rede de ensino.

## Critérios de aceite

- Com algum campo vazio, Continuar mostra o erro nesse campo.
- Com dados já no cadastro, o formulário chega preenchido.
- A versão com Cargo mostra o campo extra e o rótulo "Órgão empregador / Secretaria".
