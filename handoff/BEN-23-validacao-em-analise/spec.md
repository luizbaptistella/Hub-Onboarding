# BEN-23 · Validação em análise

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Validação em análise. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-23` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32526`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32526) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 4 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-23.html` |

## Objetivo

Informar que o resultado ainda não saiu: espera na página, análise manual, validação já aberta ou resposta da consulta.

## Componentes

5 componentes do DS, 12 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 4 | `<AppHeader back={false} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={false} />` | progress | — |
| `LoadingState` | 1 | `<LoadingState title="Avaliando as informações preenchidas..." description="Estamos validando o seu benefício." />` | — | — |
| `Alert` | 1 | `<Alert tone="warning" title="Mantenha essa página aberta">O resultado será exibido aqui assim que estiver pronto. Você também receberá por e-mail e SMS.</Alert>` | — | — |
| `ResultHero` | 3 | `<ResultHero tone="info" icon="hourglass_top" title="Validação em análise" description="Estamos analisando suas informações. Você receberá o resultado por e-mail e SMS quando ela for concl…` | description, title | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `Button` | 3 | `<Button variant="primary" onClick={() => {}}>Entendi</Button>` | children | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Usa `LoadingState` e `Alert` na espera e `ResultHero` nas demais.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Processando, aguarde nesta página | [`2643:32550`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32550) | [telas/processando](telas/processando/screen.html) |
| 2 | Em análise após a captura | [`2643:32526`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32526) | [telas/pos-captura](telas/pos-captura/screen.html) |
| 3 | Já existe validação em andamento | [`2643:32538`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32538) | [telas/ja-em-andamento](telas/ja-em-andamento/screen.html) |
| 4 | Resposta da consulta: em análise | [`2643:31677`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31677) | [telas/consulta](telas/consulta/screen.html) |

## Comportamento

- Processando (2643:32550): passou de 20 s, a pessoa fica em "Avaliando as informações preenchidas..." até o resultado aparecer ali. O resultado também vai por e-mail e SMS e chega ao cliente pelo webhook, então quem fechar a página também recebe a resposta.
- Em análise após a captura (2643:32526): a validação automática não aprovou e o comprovante foi para análise manual, feita por pessoas na fila de conferência do backoffice. "Você receberá o resultado por e-mail e SMS." CTA "Entendi".
- Já existe validação em andamento (2643:32538): "Você já tem uma validação em andamento. Aguarde o resultado, que será enviado por e-mail e SMS." Corresponde à regra da API: jornada já aberta devolve a existente.
- Consulta (2643:31677): "Sua solicitação está em análise", CTA "Continuar".
- O resultado sai por e-mail e SMS em todas as situações: aprovado, em análise e não aprovado.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-22 | Status · dados recebidos | Análise concluída? Ainda não, demorou mais de 20 s | Caminho alternativo | Fica em "Avaliando as informações preenchidas..." até o resultado aparecer ali; o resultado também vai por e-mail, SMS e webhook |
| DEC-20 | Enviado para análise? | Já possui uma análise em andamento? Não | Caminho principal | Em análise após a captura |
| DEC-20 | Enviado para análise? | Já possui uma análise em andamento? Sim | Caminho alternativo | Já existe validação em andamento |
| DEC-12 | Reprovada? | Benefício expirado? Não | Caminho alternativo | Resposta da consulta: em análise |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-24 | Benefício reprovado | Resultado pronto → Aprovado? Reprovada | Erro ou nova tentativa | Falha na validação do documento estudantil |
| BEN-24 | Benefício reprovado | Resultado pronto → Aprovado? Dados não conferem | Erro ou nova tentativa | Divergência entre OCR, cadastro e formulário (padrão DOC-22). Mostra a lista de divergências |
| DEC-20 | Enviado para análise? | Resultado pronto → Aprovado? Aprovada | Caminho principal | — |
| AREA-01 | Meu cadastro | Entendi ou Continuar | Caminho principal | Sai para a área do cliente; o resultado chega por e-mail e SMS (proposta do hub: o Figma não desenha a saída) |
| BEN-28 | Cadastro concluído | Resultado aprovado (espera na página) | Automática (timer) | Proposta do hub: a espera termina em Cadastro concluído. Simulação: ?res=aprovado |
| BEN-24 | Benefício reprovado | Resultado reprovado (espera na página) | Erro ou nova tentativa | Proposta do hub: a espera termina nos motivos da reprovação. Simulação: ?res=reprovado |

## Pendências

- O Figma dá o mesmo nome "status-em-analise-pos-captura" às telas 32526 e 32550, que são diferentes (análise manual e espera na página).
- A tela de espera não tem saída desenhada: o resultado aparece nela. O hub liga a espera ao resultado (DEC-19), mas não há telas de resultado dentro da espera.
- O texto do Figma diz "e-mail"; o hub acrescentou "e SMS" (decisão do produto), a validar com o design.
- O destino de "Entendi" e de "Continuar" não está desenhado (provavelmente a área do cliente ou a URL de retorno).

## Critérios de aceite

- A espera não tem botão e pede para manter a página aberta.
- As demais têm um único CTA.
