# BEN-30 · Benefício expirado

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Benefício expirado (proposta, sem Figma). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-30` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | sem Figma (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Proposta do hub (sem Figma), com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-30.html` |

## Objetivo

Informar que o benefício expirou (status "expirado" da API): a validade acabou e é preciso um novo comprovante.

## Componentes

3 componentes do DS, 3 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={false} />` | — | — |
| `ResultHero` | 1 | `<ResultHero tone="warning" icon="schedule" title="Seu benefício expirou" description="A validade do seu benefício acabou. Envie um novo comprovante para validar de novo." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 1 | `<Button variant="primary" iconEnd="arrow_forward" onClick={() => {}}>Enviar novo comprovante</Button>` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

`ResultHero` em tom de aviso (`warning`). Sem `StatusScreen`.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Benefício expirado (sem Figma) | sem Figma | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- "Seu benefício expirou" e "Envie um novo comprovante para validar de novo." CTA "Enviar novo comprovante" volta à escolha da categoria (BEN-02).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-12 | Reprovada? | Benefício expirado? Sim | Caminho principal | Validade do benefício acabou (status expirado) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Enviar novo comprovante | Caminho principal | Volta à escolha da categoria (o protótipo não guarda a categoria anterior) |

## Pendências

- Proposta sem Figma: o Figma não tem tela de benefício expirado, nem o status "expirado" da API (aprovado, não aprovado, falhou, expirado).
- Texto e tom a validar com o design. O hub usa aviso (amarelo), não erro (vermelho), porque o comprovante antigo estava correto.
- Caminho até esta tela: DEC-24, depois da consulta do último benefício (DEC-11 → DEC-12).

## Critérios de aceite

- O título é o único `h1`.
- "Enviar novo comprovante" é a ação principal.
