Fonte: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja
Extraído em: 2026-11-13
Método: leitura visual por captura de tela (o conteúdo está em iframe isolado, sem acesso ao HTML); tooltips lidos ao passar o cursor sobre segmentos sem rótulo
Aba: Visão geral

# Visão geral

## Cabeçalho do painel

- Rótulo do topo: ELLENA × PALMEIRAS · CERTIFICAÇÃO DE PLATAFORMA
- Título de destaque: Universo de dispositivos do torcedor palmeirense
- Texto introdutório (integral): "O celular concentra **81,3%** do site oficial e **75,5%** do site de ingressos. Telas de 360 a 440 px cobrem **92,6%** do celular, e os 8 aparelhos prioritários cobrem **49,5%** com a tela exata."
- Metadado: "Updated 1 hour ago" (texto exibido na abertura; a data relativa depende do momento da captura)
- Barra superior do painel: título "Palmeiras × Ellena — Inteligência de dispositivos e plano de testes", botão Share e ícone de comentários (não acessados, por restrição de leitura)

## Navegação entre abas

Abas, nesta ordem: Visão geral (ativa na abertura), Dispositivos e SO, Navegadores, Telas e aparelhos, Versões, Desempenho, Plano de testes, Qualidade dos dados.

## Seção 01 · Visão geral: cards de indicadores

| Card (rótulo) | Valor | Descrição no card (texto integral) |
|---|---|---|
| CELULAR · SITE OFICIAL | 81,3% | Participação nos usuários ativos, sem o tráfego suspeito |
| CELULAR · INGRESSOS | 75,5% | Maior fatia de desktop entre os canais: a compra também acontece no computador |
| IOS NO CELULAR · INGRESSOS | 51,2% | Contra 36,9% no site oficial: quem compra usa mais iPhone |
| NAVEGADOR EMBUTIDO · INGRESSOS | 17,4% | Android Webview + Safari in-app (links abertos no Instagram, WhatsApp etc.) |
| TELAS DE 360 A 440 PX | 92,6% | Do celular na web: a faixa que precisa funcionar sem defeito |
| COBERTURA DO PLANO DE TESTES | 49,5% | 8 aparelhos P1, com tela idêntica. Com os P2: 67,6% |

Observação: no card "CELULAR · INGRESSOS", o rótulo "Maior fatia de desktop entre os canais" está no texto do card, como exibido. Não há rótulo de categoria além dos textos acima.

## Gráfico: "Celular domina todos os canais"

- Título: Celular domina todos os canais
- Subtítulo (integral): "Participação por categoria de dispositivo. Site oficial sem o tráfego suspeito de telas quadradas."
- Legenda: Mobile (verde), Desktop (azul-acinzentado), Tablet e outros (laranja).
- Barras empilhadas, rótulos de cada segmento visível e tooltip conferido:

| Canal | Mobile | Desktop | Tablet e outros |
|---|---|---|---|
| Site oficial | 81% (rótulo) | 18% (rótulo; tooltip: 18,1% · 1.404.579 usuários) | 0,5% (tooltip: 41.059 usuários; sem rótulo visível) |
| Ingressos | 76% (rótulo) | 24% (rótulo) | 0,5% (tooltip: 4.329 usuários; sem rótulo visível) |
| App | 97% (rótulo) | 2,6% (sem rótulo visível; tooltip: 6.278 usuários) | não exibido (nenhum segmento com tooltip) |

## Bloco: "O que isso significa para a certificação"

Itens da lista (texto integral):

- Android + Chrome e iOS + Safari são o núcleo: juntos, **81,1%** do celular na web.
- O checkout precisa funcionar dentro de navegadores embutidos: **17,4%** do celular no site de ingressos chega assim.
- No desktop, Windows + Chrome e Edge cobrem quase tudo; macOS fica em **9,1%**.
- Os celulares mais vendidos do país são Android de entrada (Galaxy A07, Moto G06): desempenho neles é parte do "funcionar perfeito".
- As versões vêm do mercado brasileiro (StatCounter). Para a base do Palmeiras, falta extrair versão de SO e navegador no GA4.

## Metodologia: "Como os números foram calculados"

Seção recolhida por padrão. Foi expandida para leitura (clique no título do bloco; nenhum dado alterado). Texto integral:

> Base: exportações do GA4 do app, do site oficial (palmeiras.com.br) e do site de ingressos (ingressospalmeiras.com.br), consolidadas por canal, categoria, sistema, navegador e resolução. Os percentuais são participação nos usuários ativos somados por combinação; o mesmo usuário pode aparecer em mais de uma linha, então a soma passa um pouco do total do relatório. "Web" soma site oficial e ingressos. No app, Windows, macOS, Linux e Chrome OS foram tratados como desktop. Telas com menos de 300 usuários em cada combinação foram agrupadas em "Outras".

## Lacunas e avisos (rodapé e notas)

- Aviso metodológico: a soma de percentuais pode passar do total, porque o mesmo usuário aparece em mais de uma linha.
- Lacuna declarada: versão de SO e navegador da base do Palmeiras ainda não extraída do GA4 (bloco de significado).
- Fonte declarada: versões vêm do StatCounter (mercado brasileiro).

## Estados capturados

| Controle | Tipo | Opções | Resultado |
|---|---|---|---|
| Abas de navegação | Aba | 8 abas (ver acima) | Visão geral lida no estado padrão |
| "Como os números foram calculados" | Expansor | Recolhido / expandido | Lido expandido (texto integral acima) |
| Tooltips do gráfico "Celular domina todos os canais" | Hover | Segmentos sem rótulo | Lidos (valores acima) |

Não há filtro, dropdown ou chip nesta aba.
