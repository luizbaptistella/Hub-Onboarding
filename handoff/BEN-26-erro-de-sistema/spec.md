# BEN-26 · Falha de sistema na validação

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Falha de sistema na validação (conexão, erro inesperado, validação que falhou). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-26` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31632`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31632) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 3 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-26.html` |

## Objetivo

Mostrar falha de sistema na validação: conexão, erro inesperado ou validação que falhou (status "falhou" da API). Todas voltam a uma nova tentativa.

## Componentes

3 componentes do DS, 6 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={false} />` | — | — |
| `Button` | 2 | `<Button variant="primary" iconEnd="refresh" onClick={() => {}}>Tentar novamente</Button>` | children, iconEnd, variant | — |
| `ResultHero` | 3 | `<ResultHero tone="danger" icon="wifi_off" title="Erro de conexão" description="Verifique sua internet e tente de novo. Suas informações foram mantidas." />` | description, icon, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

`ResultHero` em tom de erro. Falha não usa `StatusScreen` (regra do DS).

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Erro de conexão | [`2643:31632`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31632) | [telas/conexao](telas/conexao/screen.html) |
| 2 | Validação falhou (sem Figma) | sem Figma | [telas/falhou](telas/falhou/screen.html) |
| 3 | Erro inesperado | [`2643:31627`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31627) | [telas/inesperado](telas/inesperado/screen.html) |

## Comportamento

- **Erro de conexão** (`conexao`): verifique a internet e tente de novo. As informações foram mantidas.
- **Erro inesperado** (`inesperado`): "Aconteceu um erro inesperado, por favor tente novamente mais tarde."
- **Validação falhou** (`falhou`, sem Figma): "Não conseguimos concluir a validação". Corresponde ao status "falhou" da API, diferente de reprovação. Tentar novamente refaz a validação com o mesmo arquivo.
- Em todas, "Tentar novamente" é a ação principal e "Reportar problema" é secundária. Nenhuma mostra motivo de reprovação.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-17 | Erro de conexão? | Sim | Erro ou nova tentativa | Erro de conexão |
| DEC-17 | Erro de conexão? | Não | Erro ou nova tentativa | Erro inesperado |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-20 | Upload do documento | Tentar novamente | Voltar | Erro de sistema refaz o envio do mesmo arquivo; o hub leva ao upload |

## Pendências

- Os guias do Figma vêm da biometria: o cabeçalho diz "Validação facial" e o erro de conexão diz "Infelizmente sua validação foi reprovada..." (contradiz o título). O hub usa o texto do DOC-12 (proposta).
- A variante `falhou` não tem Figma; o caminho até ela (qual decisão a leva) também não está desenhado.
- "Tentar novamente" volta à captura ou refaz só a validação? Hoje o protótipo não guarda o passo anterior.

## Critérios de aceite

- "Tentar novamente" é a ação principal em todas.
- Nenhuma mostra o texto de reprovação.
