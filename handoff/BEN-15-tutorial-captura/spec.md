# BEN-15 · Tutorial da captura do comprovante

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Tutorial da captura do comprovante. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-15` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32119`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32119) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 9 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-15.html` · versão desktop em [telas/desktop-continue-celular](telas/desktop-continue-celular/screen.html) (Figma `1619:13171`) |

## Objetivo

Preparar a captura do comprovante: tutorial com um a dois passos, conforme o documento.

## Componentes

1 componente do DS, 8 instâncias, mais 1 peça fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `Tutorial` | 8 | `<Tutorial label="Como capturar o QR Code da carteirinha" title="Validação estudantil" steps={[{ title: "Capture o QR Code", description: "Aponte a câmera para o QR Code presente na sua ca…` | label, steps, title | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |

Usa o `Tutorial` do DS (até 3 passos). Os números de passo do Figma ficam em "01" nos dois passos; o DS numera sozinho.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | QR Code da carteirinha | [`2643:32119`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32119) | [telas/qr-estudante](telas/qr-estudante/screen.html) |
| 2 | Cartão ID Jovem (foto) | [`2643:31618`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31618) | [telas/cartao-idjovem](telas/cartao-idjovem/screen.html) |
| 3 | QR Code do ID Jovem | [`2643:31618`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31618) | [telas/qr-idjovem](telas/qr-idjovem/screen.html) |
| 4 | Foto da carteirinha | [`2643:32139`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32139) | [telas/carteirinha](telas/carteirinha/screen.html) |
| 5 | Laudo médico | [`2643:31833`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31833) | [telas/laudo](telas/laudo/screen.html) |
| 6 | Carteira funcional | [`2643:32960`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32960) | [telas/carteira-funcional](telas/carteira-funcional/screen.html) |
| 7 | Holerite | [`2643:33467`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-33467) | [telas/holerite](telas/holerite/screen.html) |
| 8 | CNDB (proposta, sem Figma) | sem Figma | [telas/cndb](telas/cndb/screen.html) |

## Comportamento

- Sete conjuntos: QR Code da carteirinha, QR Code do ID Jovem, foto da carteirinha, laudo médico, carteira funcional, holerite e **CNDB** (proposta, sem Figma).
- QR Code leva à verificação de conexão e ao scanner (DEC-14, BEN-17). Os demais levam à câmera do documento (BEN-16).
- Cada documento terá o seu tutorial, e o conteúdo clonado entre telas do Figma será adaptado a cada um (decisão do produto).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-03 | Estudante · formato da carteirinha | Carteirinha Física | Caminho principal | Tutorial do QR Code da carteirinha (2643:32119). O passo a passo da física, com selfie, saiu do fluxo |
| BEN-05 | ID Jovem · método de validação | Capturar cartão e QR Code pela câmera | Caminho principal | Caminho 1: foto do cartão ID Jovem, depois o QR Code (câmera) |
| BEN-31 | PcD · como enviar o laudo | Tirar foto do laudo | Caminho principal | Câmera do celular: tutorial "Abra o laudo médico" |
| BEN-11 | Dados funcionais | Continuar | Caminho principal | Foto: tutorial do holerite ou da carteira funcional |
| BEN-17 | Câmera do QR Code | QR Code identificado com sucesso? Sim | Caminho principal | Estudante: tutorial da foto da carteirinha |
| BEN-18 | Conferir a foto | Continuar | Caminho principal | ID Jovem: depois da foto do cartão, a captura do QR Code |
| BEN-24 | Benefício reprovado | Veja como tirar uma boa foto | Caminho alternativo | Falha do documento estudantil: tutorial da carteirinha |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-17 | Câmera do QR Code | Continuar → Conexão com a internet está ok? Sim | Caminho principal | Scanner lendo |
| BEN-17 | Câmera do QR Code | Continuar → Conexão com a internet está ok? Não | Erro ou nova tentativa | Aviso de rede no scanner |
| BEN-16 | Câmera do documento | Continuar | Caminho principal | Tutorial de foto do documento ou da carteirinha |

## Pendências

- As ilustrações do Figma ainda não foram exportadas para o hub: a tela usa imagens de apoio do fluxo de documento (DOC-03, DOC-04 e DOC-05).
- Várias ilustrações do Figma estão cobertas por uma tarja "Placeholder" (carteira funcional, holerite).
- O tutorial do CNDB é proposta do hub: abre a carteira com o QR Code visível e enquadra o QR Code. Validar texto e imagens com o design.
- O upload aceita só PDF oficial, e os tutoriais de foto (carteirinha, laudo, carteira funcional e holerite) falam em fotografar. Confirmar se saem.
- As camadas internas se chamam ".Doc/CIN-Frente" (herdadas do tutorial de CIN).

## Critérios de aceite

- O último passo leva à câmera ou ao scanner.
- Voltar no primeiro passo sai do tutorial.

- Versão desktop "Continue no celular" (Figma 1619:13171): não há texto no spec para esta tela. O copy veio do Figma e está como lacuna: "Continue a validação pelo celular.", a introdução, os dois cartões (QR Code e e-mail) e a nota de atualização automática. Copy do Figma aprovado pela pessoa que pediu a inclusão (2026-11-15). O e-mail mostrado é um dado de exemplo. O botão "Enviar link por e-mail" não tem destino no hub.
