# BEN-17 · Câmera do QR Code

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Câmera do QR Code. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-17` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:32162`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32162) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 4 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-17.html` |

## Objetivo

Ler o QR Code do documento com a câmera do celular. É a captura por câmera do QR Code; o upload é outro caminho.

## Componentes

2 componentes do DS, 6 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `CameraCapture` | 4 | `<CameraCapture state="aligning" frame="card" instruction="Enquadre o QR Code na moldura" successMessage="Perfeito!" onBack={() => {}} onCapture={() => {}} onUseUpload={() => {}} onOpenSet…` | state | No app, autoCapture={true} (captura automática decidida). No hub, a captura automática só liga depois do primeiro toque no visor. |
| `Alert` | 2 | `<Alert tone="warning" title="Não conseguimos ler o QR Code">Enquadre o QR Code inteiro na moldura, com boa luz, e tente de novo.</Alert>` | children, title, tone | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Vídeo da câmera (simulado) | No app é o <video> da câmera (getUserMedia), passado como children do CameraCapture. Aqui é uma foto. |

Usa o `CameraCapture` do DS. O Figma usa moldura quadrada de 314×314 para o QR Code; o DS só tem molduras de documento (`card` e `open`). Proposta para o DS: moldura quadrada.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Lendo o QR Code | [`2643:32162`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32162) | [telas/lendo](telas/lendo/screen.html) |
| 2 | QR Code não lido (nova tentativa) | [`2643:32188`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32188) | [telas/sem-qr](telas/sem-qr/screen.html) |
| 3 | QR Code lido | [`2643:32188`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32188) | [telas/lido](telas/lido/screen.html) |
| 4 | Sem rede no scanner | [`2643:32071`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-32071) | [telas/sem-rede](telas/sem-rede/screen.html) |

## Comportamento

- "Enquadre o QR Code na moldura". Ao ler, a barra fica verde com "Perfeito!".
- **QR não lido (`sem-qr`):** a câmera não leu o código. Aparece o aviso "Não conseguimos ler o QR Code" e a pessoa tenta de novo na mesma tela. Isso é tentativa local, não é reprovação.
- **Sem conexão (`sem-rede`):** aparece "No momento não conseguimos acessar nossa rede. Verifique sua conexão" (DEC-14).
- **Documento sem QR Code:** não é válido e a validação não segue. Quem reprova por "QR Code não identificado" é o backend, depois do envio (DEC-19 → BEN-24).
- "Enviar arquivo" na câmera leva ao upload do PDF oficial (BEN-20). É um atalho da câmera, não um caminho de captura.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-14 | Conexão com a internet está ok? | Sim | Caminho principal | Scanner lendo |
| DEC-14 | Conexão com a internet está ok? | Não | Erro ou nova tentativa | Aviso de rede no scanner |
| DEC-15 | QR Code identificado com sucesso? | Não · QR não lido na câmera | Erro ou nova tentativa | Nova tentativa na própria câmera. A reprovação por QR não identificado vem do backend, depois do envio (DEC-19) |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-15 | QR Code identificado com sucesso? | QR Code lido | Automática (timer) | — |

## Pendências

- Quatro cópias do Figma (2643:31575, 31576, 32162, 32188) com a mesma estrutura. O estado de QR não lido não está desenhado: a variante `sem-qr` é proposta.
- As ilustrações do Figma ainda não foram exportadas para o hub: a tela usa imagens de apoio do fluxo de documento (DOC-03, DOC-04 e DOC-05).
- Nos fluxos de Professor, Servidor e Aposentado a leitura de QR Code vem depois da foto do documento, mas o tutorial copiou o texto da carteirinha de estudante: o QR é o do próprio documento.
- Tempo limite de leitura não está desenhado. Confirmar se "Enviar arquivo" na câmera deve existir, já que o upload só aceita PDF oficial.

## Critérios de aceite

- O QR Code lido mostra "Perfeito!".
- QR não lido mostra o aviso e deixa tentar de novo na câmera.
- Sem rede, o aviso aparece sem trocar de tela.
