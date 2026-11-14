# BEN-16 · Câmera do documento

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Câmera do documento. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-16` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31577`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31577) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 4 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-16.html` |

## Objetivo

Fotografar o comprovante com a câmera, com moldura de documento aberto.

## Componentes

1 componente do DS, 4 instâncias, mais 2 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `CameraCapture` | 4 | `<CameraCapture state="aligning" frame="open" instruction="Enquadre o documento no centro da moldura" onBack={() => {}} onCapture={() => {}} onOpenSettings={() => {}} />` | state | No app, autoCapture={true} (captura automática decidida). No hub, a captura automática só liga depois do primeiro toque no visor. |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Vídeo da câmera (simulado) | No app é o <video> da câmera (getUserMedia), passado como children do CameraCapture. Aqui é uma foto. |

Usa o `CameraCapture` do DS. O vídeo é simulado com uma foto.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Enquadrando | [`2643:31577`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31577) | [telas/enquadrando](telas/enquadrando/screen.html) |
| 2 | Enquadrado | [`2643:31578`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31578) | [telas/enquadrado](telas/enquadrado/screen.html) |
| 3 | Cartão ID Jovem | [`2643:31577`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31577) | [telas/cartao-idjovem](telas/cartao-idjovem/screen.html) |
| 4 | Sem acesso à câmera (sem Figma) | sem Figma | [telas/sem-acesso](telas/sem-acesso/screen.html) |

## Comportamento

- "Enquadre o documento no centro da moldura" e, ao enquadrar, "Enquadramento perfeito!". Captura automática em cerca de 1 s no app; no hub, tocar no visor alterna os estados.
- A captura leva à conferência da foto (BEN-18). Não há atalho para upload na câmera: upload é um caminho separado (BEN-19).
- Sem acesso à câmera (sem Figma): usa o estado `denied` do DS, que oferece "Enviar arquivo" e "Abrir configurações". Essa é a única exceção ao "sem atalho": o DS exige um caminho alternativo quando a câmera não funciona.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-15 | Tutorial da captura do comprovante | Continuar | Caminho principal | Tutorial de foto do documento ou da carteirinha |
| BEN-18 | Conferir a foto | Tirar outra foto | Voltar | — |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-18 | Conferir a foto | Foto tirada | Caminho principal | Documento enquadrado; a captura leva à conferência (só foto: câmera) |
| BEN-20 | Upload do documento | Enviar arquivo | Caminho alternativo | Sem acesso à câmera: upload de PDF do tipo do envio (carteirinha, laudo ou documento) |

## Pendências

- O upload aceita só PDF oficial (decisão do produto). Confirmar se a câmera do documento e a foto continuam como caminho, ou se a câmera fica só para o QR Code (BEN-17).
- O Figma repete esta câmera em dezenas de cópias (PcD, Professor, Servidor, Aposentado), que só mudam a imagem.
- A moldura se chama "Mask-RG" no Figma.
- O estado sem acesso à câmera não está desenhado.

## Critérios de aceite

- Enquadrado mostra o sucesso e captura.
- Sem câmera, a pessoa ainda consegue enviar arquivo.
