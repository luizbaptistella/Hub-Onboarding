# BEN-24 · Benefício reprovado

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Benefício reprovado, com motivos ou divergências. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-24` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32470`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32470) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 5 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-24.html` |

## Objetivo

Informar que o benefício foi reprovado (não aprovado) com os motivos, para a pessoa corrigir e tentar de novo. É a reprovação do backend, não erro de captura.

## Componentes

3 componentes do DS, 14 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" language={false} help={false} />` | — | — |
| `ResultHero` | 5 | `<ResultHero tone="danger" title="Benefício não validado" description="Encontramos um problema nas informações enviadas. Confira o motivo abaixo." />` | description, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 8 | `<Button variant="primary" iconEnd="refresh" onClick={() => {}}>Tentar novamente</Button>` | children, iconEnd, variant | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Lista de motivos da reprovação | Título e lista simples. Proposta: usar List do DS. |

Falha não usa `StatusScreen`: usa `ResultHero` em tom de erro (regra do DS). A lista de motivos é peça local (`.ben-motivos`); proposta: `List` do DS.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Um motivo | [`2643:32470`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32470) | [telas/um-motivo](telas/um-motivo/screen.html) |
| 2 | Vários motivos | [`2643:32502`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32502) | [telas/varios-motivos](telas/varios-motivos/screen.html) |
| 3 | Falha no documento estudantil | [`2643:31630`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31630) | [telas/documento-estudantil](telas/documento-estudantil/screen.html) |
| 4 | Resposta da consulta: reprovado | [`2643:31691`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31691) | [telas/consulta](telas/consulta/screen.html) |
| 5 | Dados não conferem (padrão DOC-22, sem Figma) | sem Figma | [telas/divergencias](telas/divergencias/screen.html) |

## Comportamento

- Um motivo, vários motivos, falha na validação do documento estudantil (quatro motivos), dados que não conferem (divergências) e a resposta da consulta ("Seu benefício foi reprovado"). Motivos e textos são os do Figma, como nas telas de erro de DOC-11 e DOC-22.
- **Costura com os erros:** falha de captura (QR não lido, conexão, erro inesperado) não chega aqui; fica em BEN-17 ou BEN-26. Aqui só entra o que o backend decidiu depois do envio.
- "Tentar novamente" reinicia o envio do comprovante. No hub volta à escolha de categoria, porque o protótipo não guarda o passo anterior. Na falha do documento estudantil há ainda "Veja como tirar uma boa foto".

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-18 | Análise concluída? | Aprovado? Reprovada | Erro ou nova tentativa | Falha na validação do documento estudantil |
| BEN-23 | Validação em análise | Aprovado? Reprovada | Erro ou nova tentativa | Falha na validação do documento estudantil |
| DEC-18 | Análise concluída? | Aprovado? Dados não conferem | Erro ou nova tentativa | Divergência entre OCR, cadastro e formulário (padrão DOC-22). Mostra a lista de divergências |
| BEN-23 | Validação em análise | Aprovado? Dados não conferem | Erro ou nova tentativa | Divergência entre OCR, cadastro e formulário (padrão DOC-22). Mostra a lista de divergências |
| DEC-19 | Aprovado? | Enviado para análise? Não | Erro ou nova tentativa | Benefício reprovado com vários motivos |
| DEC-11 | Solicitação aprovada? | Reprovada? Sim | Erro ou nova tentativa | Resposta da consulta: reprovado |
| BEN-23 | Validação em análise | Resultado reprovado (espera na página) | Erro ou nova tentativa | Proposta do hub: a espera termina nos motivos da reprovação. Simulação: ?res=reprovado |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-02 | Categorias de meia-entrada | Tentar novamente | Voltar | Decisão do produto: volta à escolha da categoria |
| BEN-15 | Tutorial da captura do comprovante | Veja como tirar uma boa foto | Caminho alternativo | Falha do documento estudantil: tutorial da carteirinha |
| AREA-01 | Meu cadastro | Continuar | Caminho alternativo | Variante consulta: sai para a área do cliente |
| BEN-11 | Dados funcionais | Revisar dados informados | Caminho principal | Variante divergências: volta ao formulário de dados funcionais usado (4 ou 5 campos) |
| BEN-02 | Categorias de meia-entrada | Enviar novos arquivos | Caminho alternativo | Variante divergências: volta à escolha da categoria |

## Pendências

- Os motivos são exemplos; os reais vêm do backend.
- No Figma a falha estudantil lista "QRCode identificado" como erro, mas a frase descreve um sucesso. Mantido como está no Figma, por decisão do produto; vale confirmar com o design.
- O um motivo diz "Confira o motivo" e a caixa diz "Motivos identificados:" (plural); o hub usa "Motivo identificado:".
- "Tentar novamente" volta à escolha da categoria (decisão do produto). Não é o mesmo comprovante: o hub não guarda o passo anterior.
- Destino de "Continuar" não está desenhado. A área logada (AREA-01, benefício reprovado) leva a DOC-01.
- A variante "divergências" é proposta sem Figma. Segue o padrão de DOC-22 (dados que não conferem); o CTA leva a revisar os dados (BEN-11).

## Critérios de aceite

- O título é o único `h1`.
- Cada motivo aparece como item da lista.
- "Tentar novamente" é a ação principal.
