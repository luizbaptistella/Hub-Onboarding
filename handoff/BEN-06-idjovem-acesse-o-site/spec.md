# BEN-06 · ID Jovem · acesse o site

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** ID Jovem: instrução para pegar o código no site. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-06` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31807`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31807) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-06.html` |

## Objetivo

ID Jovem: orientar a pessoa a entrar no site do ID Jovem e copiar o código da conta.

## Componentes

1 componente do DS, 1 instância, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Tutorial` | 1 | `<Tutorial label="Como pegar o código do ID Jovem" title="Validação de benefício" steps={[{ title: "Acesse o site do ID Jovem", description: "Entre no site do ID Jovem, faça login com seus…` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Tutorial do DS com um passo. O print do site no Figma não foi exportado; a tela usa imagem de apoio.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Acesse o site do ID Jovem | [`2643:31807`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31807) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Texto do Figma: "Entre no site do ID Jovem, faça login com seus dados e copie o código exibido na sua conta."
- Continuar abre o campo do código (BEN-07).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-05 | ID Jovem · método de validação | Inserir código ID Jovem | Lacuna (a desenhar) | Sem conector no Figma |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-07 | ID Jovem · código de validação | Continuar | Caminho principal | — |

## Pendências

- O botão do último passo do Tutorial do DS tem sempre o ícone de câmera; aqui o passo não abre a câmera. Proposta para o DS: ícone configurável no último passo.
- O frame se chama "Professor-02" no Figma (2643:31807), mas o conteúdo é do ID Jovem.
- A entrada desta tela não tem conector no Figma.
- As ilustrações do Figma ainda não foram exportadas para o hub: a tela usa imagens de apoio do fluxo de documento (DOC-03, DOC-04 e DOC-05).

## Critérios de aceite

- Continuar abre BEN-07.
- O título "Acesse o site do ID Jovem" é o único `h1`.
