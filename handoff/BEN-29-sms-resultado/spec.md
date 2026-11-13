# BEN-29 · SMS do resultado (apoio do protótipo)

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** SMS do resultado (apoio do protótipo). Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-29` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32840`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32840) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-29.html` |

## Objetivo

Mostrar o SMS que o servidor envia com o resultado da análise. Apoio do protótipo, não é tela do app.

## Componentes

0 componentes do DS, 0 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| SMS recebido (mock do sistema) | Conversa do app de mensagens com o SMS do resultado. Mock do sistema operacional, não implementar. |

Sem componente do DS: é o mock do app de mensagens (`.est-sms-*`). Não implementar.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | SMS de aprovação | [`2643:32840`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32840) | [telas/aprovado](telas/aprovado/screen.html) |
| 2 | SMS de reprovação | [`2643:32883`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32883) | [telas/reprovado](telas/reprovado/screen.html) |

## Comportamento

- Aprovado: "Seu cadastro de Meia-Entrada foi APROVADO com sucesso." e lembra de levar o documento original no dia do evento.
- Reprovado: avisa que o documento não é o oficial ou aceito, lembra o que a CIE aceita e pede o documento correto.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-28 | Cadastro concluído | Resultado da análise | Caminho alternativo | Aprovado ou reprovado: SMS ao usuário |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| — | | | | |

## Pendências

- Os frames se chamam "sms-otp-template" no Figma, mas não são OTP.
- O SMS de reprovação tem campos de template sem preencher ([Tipo de Benefício], [Mencione o documento correto]).
- A regra "declarações ou boletos não são aceitos pela lei" é específica de estudante; vale para os outros públicos?
- Texto jurídico e canal (SMS, e-mail ou os dois) a validar.

## Critérios de aceite

- O texto do SMS é o do Figma.
- Os campos de template são preenchidos pelo servidor.
