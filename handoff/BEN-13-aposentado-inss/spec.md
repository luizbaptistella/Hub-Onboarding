# BEN-13 · Aposentado pelo INSS · número do benefício

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Aposentado pelo INSS: número do benefício. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-13` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:34439`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34439) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-13.html` |

## Objetivo

Aposentado pelo INSS: informar o número do benefício (NB).

## Componentes

4 componentes do DS, 4 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Aposentado pelo INSS" subtitle="Informe o número do benefício (NB). Ele aparece no extrato de pagamento e na carta de concessão do INSS." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `TextField` | 1 | `<TextField id="ben-nb" label="Número do benefício (NB)" placeholder="000.000.000-0" inputMode="numeric" value="" onChange={() => {}} />` | — | — |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Continuar</Button>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Número do benefício (NB) | [`2643:34439`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-34439) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Só aposentado pelo INSS entra nesta fase; a tela "Como você se aposentou?" e a opção "Servidor público aposentado" saíram do fluxo. A categoria Aposentado abre esta tela direto.
- Um campo, com a explicação "Ele aparece no extrato de pagamento e na carta de concessão do INSS." Continuar fica sempre ativo e valida ao enviar: sem NB, mostra o erro no campo e foca nele.
- Depois do NB, abre o tutorial do upload (BEN-19), com o PDF oficial da carta de concessão.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Aposentado | Caminho principal | Só aposentado pelo INSS; outros tipos de aposentadoria ficam fora. Sem tela de escolha da origem |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-19 | Tutorial do upload | Continuar | Caminho principal | Envio do PDF oficial da carta de concessão do INSS |

## Pendências

- O Figma mostra "000.000.000-0" com cor de valor preenchido; no hub é texto de exemplo.
- Máscara e validação do NB a definir.
- O Figma leva o aposentado a foto e upload (tutorial do holerite): como o upload aceita só PDF oficial, o hub leva ao upload. Confirmar.

## Critérios de aceite

- Com o NB vazio, Continuar mostra o erro e foca o campo.
