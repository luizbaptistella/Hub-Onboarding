# BEN-07 · ID Jovem · código de validação

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** ID Jovem: código de validação. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-07` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31639`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31639) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 3 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-07.html` |

## Objetivo

ID Jovem: informar o código de validação copiado do site.

## Componentes

4 componentes do DS, 8 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |
| `PageHeading` | 3 | `<PageHeading tone="neutral" title="Código de validação" subtitle="Insira no campo abaixo o código de validação de sua carteirinha ID Jovem." />` | subtitle, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `TextField` | 3 | `<TextField id="ben-codigo" label="Código da carteirinha" placeholder="Insira aqui o código da sua carteirinha" value="" onChange={() => {}} />` | value | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Vazio | [`2643:31639`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31639) | [telas/vazio](telas/vazio/screen.html) |
| 2 | Preenchido | [`2643:31655`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31655) | [telas/preenchido](telas/preenchido/screen.html) |
| 3 | Cole o código | [`2643:31860`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31860) | [telas/colar](telas/colar/screen.html) |

## Comportamento

- Um campo de texto. Continuar fica sempre ativo e valida ao enviar: sem código, mostra "Insira o código da sua carteirinha ID Jovem." no campo e leva o foco a ele. Com código, abre a validação (DEC-16).
- Três versões no Figma: vazia (placeholder "Insira aqui o código da sua carteirinha"), preenchida e "Cole o código no campo abaixo."
- O código de exemplo do Figma (ASA8K9J857865AS) é valor de teste, não placeholder.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-06 | ID Jovem · acesse o site | Continuar | Caminho principal | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-16 | Rodou com sucesso? | Continuar | Caminho principal | Código preenchido |

## Pendências

- A versão "Cole o código" se chama "Professor-03" no Figma (2643:31860).
- Formato e tamanho do código a definir com o ID Jovem. Não há erro de código inválido desenhado.
- Colar o código do site pode trazer espaços; definir se o campo remove.

## Critérios de aceite

- Com o campo vazio, Continuar mostra o erro e foca o campo.
- Com código, abre a tela de dados recebidos.
