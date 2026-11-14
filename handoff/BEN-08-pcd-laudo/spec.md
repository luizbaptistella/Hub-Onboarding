# BEN-08 · PcD · dados do laudo médico

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** PcD: dados do laudo médico. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-08` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31941`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31941) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-08.html` |

## Objetivo

PcD: informar os dados do laudo médico antes de enviá-lo, por foto ou por PDF.

## Componentes

5 componentes do DS, 13 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Laudo Médico" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="brand" title="Laudo Médico" subtitle="Preencha corretamente os dados do laudo médico antes de fotografá-lo." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="primary" onClick={() => {}}>Continuar</Button>` | — | — |
| `TextField` | 6 | `<TextField id="ben-crm" label="CRM do médico" placeholder="000000" inputMode="numeric" value="" onChange={() => {}} />` | id, inputMode, label, placeholder, preset, value | — |
| `Select` | 4 | `<Select id="ben-uf" label="Estado" width="short" options={["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "R…` | id, label, options, placeholder, value, width | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Vazio | [`2643:31941`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31941) | [telas/vazio](telas/vazio/screen.html) |
| 2 | Preenchido | [`2643:31982`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31982) | [telas/preenchido](telas/preenchido/screen.html) |

## Comportamento

- Cinco campos: CRM do médico, Estado (UF), CNPJ ou CPF do médico, Código CID-10 e Data do laudo. Todos obrigatórios.
- Continuar fica sempre ativo e valida ao enviar: mostra o erro em cada campo vazio e leva o foco ao primeiro. Com tudo preenchido, abre a escolha da forma de envio (BEN-31).
- Os valores do Figma preenchido (CRM 123456, SP, 123.456.789-00, J06.9, 15/08/2026) são exemplos.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Pessoa com deficiência | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-31 | PcD · como enviar o laudo | Continuar | Caminho principal | Dados do laudo preenchidos: escolha entre foto e PDF |

## Pendências

- BPC/INSS não é habilitado no tenant Palmeiras nesta fase: só o laudo médico tem telas.
- Máscaras e validações de CRM, CPF/CNPJ, CID-10 e data do laudo a definir. A lista de CID-10 do hub é de exemplo.
- Os dados do laudo são conferidos por OCR junto com o arquivo (foto ou PDF). Definir quais campos o OCR precisa achar, e o que acontece quando um campo não confere.
- O cabeçalho "Laudo Médico" com "3/4" no Figma conta etapas que o fluxo não explica; o hub mostra "Etapa 4 de 4".

## Critérios de aceite

- Com algum campo vazio, Continuar mostra o erro nesse campo.
- Com todos preenchidos, abre a escolha foto ou PDF.
