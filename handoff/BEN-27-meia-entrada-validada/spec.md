# BEN-27 · Meia-entrada já validada

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Meia-entrada já validada, uma variante por público. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-27` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32623`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32623) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 7 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-27.html` |

## Objetivo

Mostrar que a meia-entrada já está validada e levar à compra do ingresso com desconto.

## Componentes

4 componentes do DS, 4 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="brand" title="Meia-entrada já validada!" subtitle="Seu benefício de meia-entrada já está validado. Clique no banner abaixo para comprar seu ingresso com desconto." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="secondary" onClick={() => {}}>Comprar ingresso com desconto</Button>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Banner da meia-entrada validada | Banner verde com o público, "Você ganhou 50% de desconto" e o botão de compra. O DS não tem banner de ingresso. Proposta para o DS. |

O banner é peça local (`.ben-banner`): o DS não tem banner de ingresso. Proposta para o DS.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Estudante | [`2643:32623`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32623) | [telas/estudante](telas/estudante/screen.html) |
| 2 | Idoso | [`2643:32654`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32654) | [telas/idoso](telas/idoso/screen.html) |
| 3 | PCD | [`2643:32685`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32685) | [telas/pcd](telas/pcd/screen.html) |
| 4 | Professor (rede pública) | [`2643:32716`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32716) | [telas/professor](telas/professor/screen.html) |
| 5 | ID Jovem | [`2643:32747`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32747) | [telas/idjovem](telas/idjovem/screen.html) |
| 6 | Servidor (rede pública) | [`2643:32778`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32778) | [telas/servidor](telas/servidor/screen.html) |
| 7 | Aposentado | [`2643:32809`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32809) | [telas/aposentado](telas/aposentado/screen.html) |

## Comportamento

- Aparece para quem já tem o benefício aprovado e dentro da validade: a API responde direto com `benefit: {status: APPROVED}`, sem abrir uma jornada nova. O idoso entra aqui, pela idade.
- Como não há nada a validar, as telas levam a "Cadastro Concluído!" (BEN-28).
- Título "Meia-entrada já validada!" e o banner com o selo MEIA-ENTRADA, o público, "Você ganhou 50% de desconto no seu ingresso" e o botão "Comprar ingresso com desconto".
- Sete variantes, uma por público: Estudante, Idoso, PCD, Professor (rede pública), ID Jovem, Servidor (rede pública) e Aposentado. Só muda o nome do público.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-09 | Veio com direcionamento direto para benefício específico? | Benefício disponível? Sim · benefício aprovado e válido | Caminho principal | Meia-entrada já validada do público |
| DEC-09 | Veio com direcionamento direto para benefício específico? | Benefício disponível? Um por público | Caminho principal | Estudante, Idoso, PCD, Professor, ID Jovem, Servidor e Aposentado |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-28 | Cadastro concluído | Cadastro concluído | Caminho principal | A API já responde benefit APPROVED, sem abrir jornada nova: não há o que validar |

## Pendências

- Em três telas o rótulo do conector do Figma não bate com o banner (2643:32685 PCD, 32716 Professor, 32747 ID Jovem): o hub usa o público do banner.
- O desconto de 50% é igual em todos os públicos; confirmar se vem do tenant.
- A entrada ("Benefício disponível") não tem conector no Figma; é a resposta direta da API.
- O Figma 2643:32747 usa um print colado como imagem.
- **Pixel a pixel com o Figma (2026-11-14).** O banner (332 x 450) usa camadas absolutas com as medidas do Figma, os sete mascotes e o grafismo (`img/`, exportados do Figma; os PNGs foram reduzidos para 512 px de largura). Rodapé só com o copyright (sem Termos de Uso e Política de Privacidade), fundo `#f7f7f8` e título `#006437`, como no Figma. As cores do banner e da tela são as do Figma (`#006437`, `#aff062`, `#b0e671`, `#002313`, `#d9d9de`, `#55555f`, `#92929d`), não tokens do DS: o DS não tem banner de ingresso nem esse verde. O "50" usa Inter Black (900), carregada nos `screen.html`.
- A barra de status do celular (mock) mostra 9:41 e o Figma mostra 11:00; o cabeçalho é o AppHeader do DS. Não foram alterados.
- As marcações estáticas dos `screen.html` desta tela ficaram com o banner antigo até a próxima regeneração (a página monta o banner novo pelo `tela.js`).

## Critérios de aceite

- O público do banner é o da variante.
- O botão de compra é a ação principal.
