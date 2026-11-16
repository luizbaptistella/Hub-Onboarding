# BEN-26 · Falha de sistema (tela genérica)

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Falha de sistema genérica na validação (uma tela só). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-26` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31627`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31627) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 1 variante em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-26.html` |

## Objetivo

Mostrar uma falha de sistema genérica na validação. Única tela para conexão, erro inesperado e validação que não concluiu.

## Componentes

3 componentes do DS, 4 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={false} />` | — | — |
| `ResultHero` | 1 | `<ResultHero tone="danger" icon="error" title="Algo deu errado" description="Não conseguimos concluir sua solicitação agora. Tente novamente em alguns minutos." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 2 | `<Button variant="primary" iconEnd="refresh" onClick={() => {}}>Tentar novamente</Button>` | children, iconEnd, variant | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

`ResultHero` em tom de erro. Falha não usa `StatusScreen` (regra do DS).

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Falha de sistema, texto genérico | [`2643:31627`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31627) | [telas/padrao](telas/padrao/screen.html) |

## Comportamento

- Texto genérico: "Algo deu errado" e "Não conseguimos concluir sua solicitação agora. Tente novamente em alguns minutos."
- **Decisão do produto:** não informar o tipo de falha (conexão, inesperado, validação), para não dar pistas a fraudadores. Por isso não há variantes por causa.
- "Tentar novamente" volta à escolha da categoria (mesma regra da reprovação). "Reportar problema" é secundário.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-07 | ID Jovem · código de validação | Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |
| BEN-18 | Conferir a foto | Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |
| BEN-21 | Conferir o arquivo enviado | Rodou com sucesso? Não | Erro ou nova tentativa | Falha de sistema (tela genérica) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Tentar novamente | Voltar | Volta à escolha da categoria (mesma regra da reprovação; o protótipo não guarda o passo anterior) |
| AJD-01 | Ajuda · abrir chamado | Reportar problema | Caminho alternativo | Abre o chamado de ajuda |

## Pendências

- Os guias do Figma vêm da biometria (cabeçalho "Validação facial"); o texto de erro de conexão do Figma diz "sua validação foi reprovada", o que contradiz o título. Aqui o texto é o genérico.
- O Figma tem três telas de falha (conexão, inesperado e falhou na consulta). Ficam numa só, por decisão do produto; a referência é o 2643:31627.
- Confirmar se o "Tentar novamente" deve voltar à categoria ou ao envio, já que o hub não guarda o passo anterior.

## Critérios de aceite

- Só existe uma tela de falha de sistema.
- Ela não mostra o tipo de falha nem o texto de reprovação.
