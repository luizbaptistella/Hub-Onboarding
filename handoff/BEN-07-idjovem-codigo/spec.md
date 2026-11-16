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
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-07.html` |

## Objetivo

ID Jovem: informar o código de validação copiado do site.

## Componentes

4 componentes do DS, 5 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Código de validação" subtitle="Insira no campo abaixo o código de validação de sua carteirinha ID Jovem." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |
| `TextField` | 2 | `<TextField id="ben-codigo" label="Código da carteirinha" placeholder="Insira aqui o código da sua carteirinha" value="" onChange={() => {}} />` | value | — |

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

## Comportamento

- Um campo de texto. Continuar fica sempre ativo e valida ao enviar: sem código, mostra "Insira o código da sua carteirinha ID Jovem." no campo e leva o foco a ele. Com código, abre a validação (DEC-16).
- Duas versões no Figma: vazia (placeholder "Insira aqui o código da sua carteirinha") e preenchida. O frame "Cole o código no campo abaixo." (2643:31860) é o passo 2 do tutorial da BEN-06.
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
| BEN-22 | Status · dados recebidos | Continuar → Rodou com sucesso? Sim | Caminho principal | — |
| BEN-26 | Falha de sistema (tela genérica) | Continuar → Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |

## Pendências

- Formato e tamanho do código a definir com o ID Jovem. Não há erro de código inválido desenhado.
- Colar o código do site pode trazer espaços; definir se o campo remove.

## Critérios de aceite

- Com o campo vazio, Continuar mostra o erro e foca o campo.
- Com código, abre a tela de dados recebidos.
