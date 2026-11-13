# BEN-19 · Tutorial do upload

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Tutorial do upload. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-19` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32404`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32404) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-19.html` |

## Objetivo

Preparar o envio do arquivo: o upload aceita só PDF oficial, baixado das plataformas do governo.

## Componentes

1 componente do DS, 2 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Tutorial` | 2 | `<Tutorial label="Como enviar a carteirinha digital" title="Validação estudantil" steps={[{ title: "Escolha o PDF oficial da sua carteirinha.", description: "Use o arquivo baixado da plata…` | label, steps, title | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Usa o `Tutorial` do DS.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Carteirinha digital (PDF) | [`2643:32404`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32404) | [telas/carteirinha-digital](telas/carteirinha-digital/screen.html) |
| 2 | Documento oficial (PDF) | [`2643:35037`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-35037) | [telas/identidade](telas/identidade/screen.html) |

## Comportamento

- Carteirinha digital e documento de identidade: "Escolha o PDF oficial ..." com a orientação de não usar foto nem imagem da galeria. Continuar abre o envio do arquivo (BEN-20).
- O slide "Faça a edição da foto do documento, caso precise" (2643:35092) saiu: PDF oficial não se edita.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-04 | Estudante · passo a passo (carteirinha digital) | Continuar | Caminho principal | Digital: tutorial do upload |
| BEN-11 | Dados funcionais | Continuar | Caminho alternativo | Upload: tutorial do upload |
| BEN-13 | Aposentado pelo INSS · número do benefício | Continuar | Caminho principal | Envio do PDF oficial da carta de concessão do INSS |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-20 | Upload do documento | Continuar | Caminho principal | Depois de escolher o arquivo na galeria do celular |

## Pendências

- O botão do último passo do Tutorial do DS tem sempre o ícone de câmera; aqui o passo não abre a câmera. Proposta para o DS: ícone configurável no último passo.
- Os textos de "PDF oficial" são proposta do hub: o Figma diz "Escolha uma boa foto do seu documento de identidade" (a validar com o design).
- O marcador do passo fica em "01" no Figma.
- Os frames se chamam "onboarding/ID/CIN/upload/intro-02/03"; muitos têm imagem com a tarja "Placeholder".
- O título fala em "documento de identidade" mesmo para holerite e carteira funcional.
- As ilustrações do Figma ainda não foram exportadas para o hub: a tela usa imagens de apoio do fluxo de documento (DOC-03, DOC-04 e DOC-05).

## Critérios de aceite

- O último slide leva ao envio do arquivo.
