# BEN-06 · ID Jovem · acesse o site

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** ID Jovem: instrução para pegar o código no site, com o login do usuário. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-06` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31807`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31807) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-06.html` |

## Objetivo

ID Jovem: orientar a pessoa a entrar no site do ID Jovem e copiar o código da conta.

## Componentes

1 componente do DS, 2 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Tutorial` | 2 | `<Tutorial label="Como pegar o código do ID Jovem" title="Validação de benefício" steps={[{ title: "Acesse o site do ID Jovem", description: "Entre no site do ID Jovem, faça login com seus…` | defaultStep | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Tutorial do DS com dois passos, como no Figma (dois pontos no carrossel). As duas imagens foram exportadas do Figma: o print do site (2643:31817) e o desenho da tela do código com o campo destacado (2643:31870).

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Passo 1 · Acesse o site do ID Jovem | [`2643:31807`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31807) | [telas/padrao](telas/padrao/screen.html) |
| 2 | Passo 2 · Cole o código | [`2643:31860`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31860) | [telas/passo-2](telas/passo-2/screen.html) |

## Comportamento

- Passo 1, "Acesse o site do ID Jovem": "Entre no site do ID Jovem, faça login com seus dados e copie o código exibido na sua conta."
- Passo 2, "Cole o código no campo abaixo.": "Insira o código copiado do site do ID Jovem no campo abaixo para validar seu benefício."
- Continuar avança; no passo 2, abre o campo do código (BEN-07).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-05 | ID Jovem · método de validação | Inserir código ID Jovem | Caminho alternativo | Caminho 2: o código sai do site do ID Jovem, depois do login do usuário |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-07 | ID Jovem · código de validação | Continuar | Caminho principal | — |

## Pendências

- O botão do último passo do Tutorial do DS tem sempre o ícone de câmera; aqui o passo não abre a câmera. Proposta para o DS: ícone configurável no último passo.
- Os frames se chamam "Professor-02" e "Professor-03" no Figma (2643:31807 e 2643:31860), mas o conteúdo é do ID Jovem.
- A entrada desta tela não tem conector no Figma.

## Critérios de aceite

- Continuar no passo 1 mostra o passo 2; no passo 2 abre BEN-07.
- O título do passo é o único `h1`.
