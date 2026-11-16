Fonte: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja
Extraído em: 2026-11-13
Método: leitura visual por captura de tela (o conteúdo está em iframe isolado, sem acesso ao HTML); os cinco filtros (Todos, P1, P2, P3, Só iOS, Só Android) foram aplicados e lidos do topo ao fim; cada filtro foi conferido contra a linha da tabela "Todos"
Aba: Plano de testes

# Plano de testes

## Cabeçalho da seção

- Número da seção: 01
- Título: Plano de testes · device cloud
- Texto introdutório (integral): "Lista para a device cloud, em ordem de prioridade. Se um modelo não estiver disponível, vale qualquer aparelho com a mesma tela. A cobertura é a fatia do celular na web com tela idêntica."

## Cards de resumo (três)

| Card (rótulo) | Valor | Descrição |
|---|---|---|
| P1 · BLOQUEIA LANÇAMENTO | 49,5% | 8 aparelhos |
| P1 + P2 · REGRESSÃO | 67,6% | 15 aparelhos |
| P3 · VERIFICAÇÃO PONTUAL | Tablets | iPad e Galaxy Tab A |

## Filtros (chips)

Chips: Todos (padrão na abertura), P1, P2, P3, Só iOS, Só Android. Os seis estados foram aplicados e lidos.

## Tabela: device cloud (lista completa, filtro "Todos")

Colunas: #, PRIORIDADE, APARELHO (OU EQUIVALENTE), SO A TESTAR, NAVEGADORES, TELA, COBERTURA, ACUMULADO.

| # | Prioridade | Aparelho (ou equivalente) | SO a testar | Navegadores | Tela (px) | Cobertura | Acumulado |
|---|---|---|---|---|---|---|---|
| 1 | P1 | iPhone 13 (ou 12; 14; 16e) | iOS 18 e a mais recente aceita | Safari, Chrome, in-app Instagram/WhatsApp | 390x844 | 10,7% | 10,7% |
| 2 | P1 | Samsung Galaxy A16 ou A17 | Android 15 e 16 | Chrome, Samsung Internet, Webview | 384x832 | 8,8% | 19,5% |
| 3 | P1 | iPhone 15 (ou 16) | iOS 26 e 27 | Safari, in-app | 393x852 | 7,0% | 26,5% |
| 4 | P1 | Google Pixel 7 (ou Galaxy A71) | Android 16 | Chrome, Webview | 412x915 | 5,7% | 32,2% |
| 5 | P1 | iPhone 11 (ou XR) | iOS 18 e 26 (XR para no 18) | Safari | 414x896 | 4,7% | 36,9% |
| 6 | P1 | Samsung Galaxy A07 ou A05 (entrada HD+) | Android 15 | Chrome, Samsung Internet | 360x800 | 4,5% | 41,4% |
| 7 | P1 | iPhone 16 Pro Max (ou 17 Pro Max) | iOS 27 | Safari | 440x956 | 4,2% | 45,6% |
| 8 | P1 | Motorola Moto G15 (ou G54/G84) | Android 15 | Chrome, Webview | 432x960 | 3,9% | 49,5% |
| 9 | P2 | Xiaomi Redmi Note 13 | Android 13 e 14 | Chrome | 393x873 | 3,9% | 53,4% |
| 10 | P2 | iPhone 15 Pro Max (ou 16 Plus) | iOS 26 e 27 | Safari | 430x932 | 3,4% | 56,8% |
| 11 | P2 | Android Full HD+ 20:9 intermediário (Samsung ou Motorola) | Android 13 e 14 | Chrome | 385x854 | 3,3% | 60,1% |
| 12 | P2 | iPhone 16 Pro (ou 17; 17 Pro) | iOS 27 | Safari | 402x874 | 2,8% | 62,9% |
| 13 | P2 | Samsung Galaxy S23 (ou S22; S24) | Android 14 a 16 | Samsung Internet, Chrome | 360x780 | 2,5% | 65,4% |
| 14 | P2 | iPhone SE 3ª geração | iOS 18 e 26 | Safari | 375x667 | 1,3% | 66,7% |
| 15 | P2 | Motorola Moto G06 ou G05 | Android 15 | Chrome | 360x820 | 1,0% | 67,6% |
| 16 | P3 | iPad 10ª geração ou Air | iPadOS 18 e 26 | Safari | 820x1180 | sem % (rótulo "tablet") | 67,6% |
| 17 | P3 | Samsung Galaxy Tab A | Android 14 | Chrome | 800x1280 | sem % (rótulo "tablet") | 67,6% |

Cores: pílulas P1 em verde, P2 em verde escuro, P3 em cinza; barras de cobertura em vermelho (P1) e amarelo (P2); P3 sem barra, com o rótulo "tablet".

Observação: a resolução 360x780 tem cobertura de 2,5% nesta aba (linha 13, acumulado 65,4%) e também na aba Telas e aparelhos (linha 14, acumulado 68,0%). Os acumulados diferem entre as duas abas; a diferença está registrada como exibida.

## Visões filtradas (conferência)

| Filtro | Linhas exibidas | Observação |
|---|---|---|
| P1 | 1 a 8 | Valores iguais à tabela "Todos" |
| P2 | 9 a 15 | Valores iguais à tabela "Todos" |
| P3 | 16 e 17 | Ambas com rótulo "tablet" |
| Só iOS | 1, 3, 5, 7, 10, 12, 14 e 16 (8 linhas) | Inclui iPad 10ª geração ou Air |
| Só Android | 2, 4, 6, 8, 9, 11, 13, 15 e 17 (9 linhas) | Inclui Samsung Galaxy Tab A |

## Bloco: "Fluxos a rodar em cada aparelho P1"

Cinco cards (texto integral):

1. Home e notícias: "Layout em 360 px, rolagem, imagens e estabilidade (CLS)."
2. Cadastro e login: "Inclui biometria facial e recuperação de senha."
3. Compra de ingresso: "Até o pagamento: cartão com 3-D Secure e Pix."
4. Link de venda em app: "Abrir pelo Instagram e WhatsApp e concluir a compra no navegador embutido."
5. Desempenho em 4G: "Medir carregamento e toque nos Android de entrada (#6 e #15)."

## Bloco: "Desktop (fora da device cloud mobile)"

Três itens (texto integral):

- Windows 11 · Chrome e Edge · 1366x768 e 1920x1080 (também 1536x864, notebook com zoom de 125%)
- macOS · Safari e Chrome · 1440x900
- Telas de 320 px podem ser checadas no emulador do Chrome, sem custo de device cloud

## Notas e rodapé

Expansor "Como os números foram calculados" (aberto na captura; texto integral igual ao da Visão geral):

> Base: exportações do GA4 do app, do site oficial (palmeiras.com.br) e do site de ingressos (ingressospalmeiras.com.br), consolidadas por canal, categoria, sistema, navegador e resolução. Os percentuais são participação nos usuários ativos somados por combinação; o mesmo usuário pode aparecer em mais de uma linha, então a soma passa um pouco do total do relatório. "Web" soma site oficial e ingressos. No app, Windows, macOS, Linux e Chrome OS foram tratados como desktop. Telas com menos de 300 usuários em cada combinação foram agrupadas em "Outras".

## Estados capturados

| Controle | Tipo | Opções | Status |
|---|---|---|---|
| Abas de navegação | Aba | 8 abas | Lido |
| Chips de prioridade e sistema | Filtro (chip) | Todos (padrão), P1, P2, P3, Só iOS, Só Android | Lido nos seis estados |
| Tabela device cloud | Depende do chip | Seis estados acima | Lida nos seis estados |
| Cards de resumo | Sem filtro | Não há | Lidos no estado único |
| Blocos "Fluxos", "Desktop" e expansor | Sem filtro / expansor | Expansor: recolhido / expandido | Lidos |
