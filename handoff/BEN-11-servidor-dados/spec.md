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
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-11.html` |

## Objetivo

Professor e servidor: informar os dados funcionais antes de enviar o comprovante.

## Componentes

5 componentes do DS, 9 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Dados funcionais" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Dados funcionais" subtitle="Preencha os dados abaixo para continuar o cadastro do servidor." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Select` | 4 | `<Select id="ben-rede" label="Rede de ensino" options={["Rede estadual", "Rede municipal", "Rede federal"]} placeholder="Selecione a rede" value="" onChange={() => {}} />` | id, label, options, placeholder | — |
| `TextField` | 2 | `<TextField id="ben-matricula" label="Matrícula funcional" placeholder="000000" value="" onChange={() => {}} />` | id, label, placeholder | — |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |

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

## Comportamento

- Quatro campos (rede, estado e município da rede, órgão empregador e matrícula funcional) ou cinco, com Cargo. A versão de cinco campos chama o órgão de "Órgão empregador / Secretaria".
- Continuar fica sempre ativo e valida ao enviar: mostra o erro em cada campo vazio e leva o foco ao primeiro. Com tudo preenchido, leva ao tutorial do comprovante (BEN-15) no fluxo de foto, ou ao tutorial de upload (BEN-19) no de upload.
- As listas dos selects (rede, município e órgão) são de exemplo; devem vir de uma base da rede de ensino.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-09 | Professor · escolha do documento | Tirar foto ou Fazer upload do documento | Caminho principal | CNDB, carteira funcional ou holerite; cada um tem duas versões do formulário (foto e upload) |
| BEN-10 | Servidor da rede pública · escolha do documento | Tirar foto ou Fazer upload do documento | Caminho principal | Carteira funcional ou holerite (holerite só tem foto) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Continuar | Caminho principal | Foto: tutorial do holerite ou da carteira funcional |
| BEN-19 | Tutorial do upload | Continuar | Caminho alternativo | Upload: tutorial do upload |

## Pendências

- O rótulo do Figma é "Nome da escola" com o placeholder "Selecione a rede"; o hub usa "Rede de ensino" (proposta).
- O cabeçalho "Dados funcionais 3/4" aparece só neste formulário. A matrícula do Figma aparece com "000000" como valor.
- O Figma tem nove cópias do formulário; só as versões de 4 e 5 campos têm estrutura distinta.
- Origem dos dados dos selects e validação da matrícula a definir.

## Critérios de aceite

- Com algum campo vazio, Continuar mostra o erro nesse campo.
- A versão com Cargo mostra o campo extra e o rótulo "Órgão empregador / Secretaria".
