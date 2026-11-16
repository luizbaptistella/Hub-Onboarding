# BEN-01 · Tipo de ingresso

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Escolha entre ingresso inteiro e meia-entrada. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-01` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31749`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31749) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-01.html` |

## Objetivo

Escolher entre comprar ingresso inteira (sem comprovação) e meia-entrada (exige comprovação). No fluxo da consulta vem depois de "Sua solicitação foi aprovada" (BEN-25).

## Componentes

3 componentes do DS, 3 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Compra de ingresso" language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Chegou a hora de comprar seu ingresso!" subtitle="Estudantes, professores, PCDs e outros grupos têm direito a meia-entrada." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Cartão de ingresso | Cartão que imita um ingresso (recorte com picotes, divisória tracejada e selo lateral), reconstruído do Figma 2643:31760 e 2643:31780 com o vetor original. O DS não tem cartão de ingresso. Proposta para o DS. |

Os dois cartões de ingresso são peças locais (`.ben-ticket`): o DS não tem cartão de ingresso. Proposta para o DS.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Inteira ou meia-entrada | [`2643:31749`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31749) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Comprar meia-entrada" abre a escolha da categoria (BEN-02). "Comprar inteira" sai do módulo de benefícios e **termina o fluxo**: não tem tela aqui.
- O selo "Exige comprovação" avisa que a meia-entrada passa pela validação. O Figma escreve "Exige comprovação de documentos." (com ponto e componente Badge/Success em amarelo); o hub usa o Badge do DS em tom de aviso, sem ponto.
- A tela não tem número de etapa: acontece antes da validação do benefício.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-09 | Veio com direcionamento direto para benefício específico? | Possui solicitação de benefício cadastrada? Não | Lacuna (a desenhar) | Sem conector no Figma |
| BEN-25 | Benefício aprovado | Continuar | Caminho principal | Fecha a validação cadastral; aqui a pessoa escolhe comprar inteira (termina o fluxo) ou meia-entrada (BEN-02) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Comprar meia-entrada | Caminho principal | Comprar inteira sai do módulo e termina o fluxo. Sem conector no Figma |
| AREA-01 | Meu cadastro | Comprar inteira | Caminho principal | Inteira não pede comprovante: sai do módulo para a área do cliente (proposta do hub) |

## Pendências

- Sem conector no Figma: não está desenhado como se chega aqui (DEC-10, "Não") nem como "Comprar meia-entrada" leva a BEN-02.
- O texto de apoio do Figma diz "PCD's ... tem direito" (apóstrofo e falta de acento em "têm"); o hub corrige para "PCDs ... têm direito".
- Se o cliente já indicou um benefício (DEC-09, "Sim"), esta tela é pulada. O Figma não desenha esse caminho.

## Critérios de aceite

- "Comprar meia-entrada" abre BEN-02; "Comprar inteira" sai do módulo.
- O título é o único `h1`.
- O rodapé legal aparece no fim da tela.
