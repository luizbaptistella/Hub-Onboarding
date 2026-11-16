Fonte: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja
Extraído em: 2026-11-13
Método: leitura visual por captura de tela (o conteúdo está em iframe isolado, sem acesso ao HTML); os dois chips foram aplicados e lidos do topo ao fim; segmentos sem rótulo lidos pelo tooltip ao passar o cursor
Aba: Desempenho

# Desempenho

## Cabeçalho da seção

- Número da seção: 01
- Título: Desempenho real (Chrome UX Report)
- Texto introdutório (integral): "Experiência de usuários reais do Chrome no palmeiras.com.br, de 14/10 a 10/11/2026. O site de ingressos não tem dados suficientes no CrUX."

## Filtro de escopo (chips)

Chips: "Site inteiro" (padrão na abertura) e "Página inicial". Os dois estados foram aplicados e lidos.

## Gráfico: "Distribuição das experiências por métrica"

- Legenda (integral): Bom (verde), Precisa melhorar (amarelo), Ruim (vermelho), e a nota "valor = p75 (75% das visitas ficam abaixo dele)".
- Cada métrica tem uma linha para Mobile e uma para Desktop. Os valores à direita são o p75 (cor: verde = Bom; amarelo = Precisa melhorar, pela classificação do tooltip).
- Métricas: LCP (Largest Contentful Paint), INP (Interaction to Next Paint), CLS (Cumulative Layout Shift), FCP (First Contentful Paint), TTFB (Time to First Byte).

### Estado "Site inteiro" (padrão)

| Métrica · dispositivo | Bom | Precisa melhorar | Ruim | p75 |
|---|---|---|---|---|
| LCP · Mobile | 66% | 20% | 14% | 3 s |
| LCP · Desktop | 76% | 13% | 11% (tooltip; sem rótulo visível) | 2,5 s (Bom) |
| INP · Mobile | 58% | 35% | 7% (tooltip; sem rótulo visível) | 281 ms (Precisa melhorar) |
| INP · Desktop | 87% | 9% (tooltip; sem rótulo visível) | 4% (tooltip; sem rótulo visível) | 128 ms (Bom) |
| CLS · Mobile | 65% | 16% | 19% | 0,19 |
| CLS · Desktop | 46% | 30% | 24% | 0,24 |
| FCP · Mobile | 57% | 25% | 18% | 2,5 s |
| FCP · Desktop | 70% | 17% | 14% | 2,1 s |
| TTFB · Mobile | 43% | 40% | 18% | 1,4 s |
| TTFB · Desktop | 52% | 29% | 19% | 1,4 s |

Observação: o card de INP Mobile mostra no tooltip o p75 "281 ms (Precisa melhorar)"; o texto do tooltip estava parcialmente cortado na captura, e a classificação foi lida pela cor e pela linha visível.

### Estado "Página inicial"

| Métrica · dispositivo | Bom | Precisa melhorar | Ruim | p75 |
|---|---|---|---|---|
| LCP · Mobile | 79% | 13% | 7% (tooltip; sem rótulo visível) | 2,3 s (Bom) |
| LCP · Desktop | 87% | 7% (tooltip; sem rótulo visível) | 6% (tooltip; sem rótulo visível) | 1,8 s (Bom) |
| INP · Mobile | 56% | 38% | 6% (tooltip; sem rótulo visível) | 262 ms (Precisa melhorar) |
| INP · Desktop | 91% | 7% (tooltip; sem rótulo visível) | 2% (tooltip; sem rótulo visível) | 122 ms (Bom) |
| CLS · Mobile | 88% | 5% (tooltip; sem rótulo visível) | 7% (tooltip; sem rótulo visível) | 0 (Bom) |
| CLS · Desktop | 85% | 7% (tooltip; sem rótulo visível) | 8% (tooltip; sem rótulo visível) | 0 (Bom) |
| FCP · Mobile | 66% | 23% | 11% (tooltip; sem rótulo visível) | 2,1 s (Precisa melhorar) |
| FCP · Desktop | 78% | 14% | 8% (tooltip; sem rótulo visível) | 1,7 s (Bom) |
| TTFB · Mobile | 48% | 43% | 10% (tooltip; sem rótulo visível) | 1,1 s (Precisa melhorar) |
| TTFB · Desktop | 59% | 33% | 8% (tooltip; sem rótulo visível) | 1 s (Precisa melhorar) |

Observação: os rótulos de Bom, Precisa melhorar e Ruim do estado Página inicial foram lidos nas barras quando visíveis; os valores sem rótulo vieram do tooltip.

## Texto de destaque (callout)

Exibido abaixo do gráfico nos dois estados (texto integral):

> No celular, o site inteiro falha nas três Core Web Vitals. A resposta a toques (INP) é a que mais sofre nos Android de entrada, por isso eles estão no P1 do plano de testes.

## Notas e rodapé

Expansor "Como os números foram calculados" (aberto na captura; texto integral igual ao da Visão geral):

> Base: exportações do GA4 do app, do site oficial (palmeiras.com.br) e do site de ingressos (ingressospalmeiras.com.br), consolidadas por canal, categoria, sistema, navegador e resolução. Os percentuais são participação nos usuários ativos somados por combinação; o mesmo usuário pode aparecer em mais de uma linha, então a soma passa um pouco do total do relatório. "Web" soma site oficial e ingressos. No app, Windows, macOS, Linux e Chrome OS foram tratados como desktop. Telas com menos de 300 usuários em cada combinação foram agrupadas em "Outras".

## Estados capturados

| Controle | Tipo | Opções | Status |
|---|---|---|---|
| Abas de navegação | Aba | 8 abas | Lido |
| Chips de escopo | Filtro (chip) | Site inteiro (padrão), Página inicial | Lido nos dois estados |
| Gráfico "Distribuição das experiências por métrica" | Depende do chip | Site inteiro, Página inicial | Lido nos dois estados; segmentos sem rótulo via tooltip |
| Expansor "Como os números foram calculados" | Expansor | Recolhido / expandido | Lido expandido |
