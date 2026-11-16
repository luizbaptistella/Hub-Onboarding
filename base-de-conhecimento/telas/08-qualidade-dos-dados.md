Fonte: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja
Extraído em: 2026-11-13
Método: leitura visual por captura de tela (o conteúdo está em iframe isolado, sem acesso ao HTML); a aba não tem filtros, então foi lida no estado único do topo ao fim
Aba: Qualidade dos dados

# Qualidade dos dados

## Cabeçalho da seção

- Título: Qualidade dos dados
- Subtítulo (integral): "O que foi corrigido ou deixado de fora, e o que falta para fechar o estudo."

## Cards de qualidade (quatro)

Cada card tem um marcador colorido à esquerda (vermelho para o primeiro; amarelo para os demais). Texto integral:

1. **Tráfego suspeito excluído.** Telas quadradas de desktop no site oficial (1366x1366, 1600x1600 e 1280x1200) somam **1.340.336** usuários, cerca de **14,8%** do site. Parecem robôs ou navegação automatizada e ficaram fora de todas as análises.
2. **Medição do app em dúvida.** No celular do app, o iOS aparece com **85,4%** dos usuários, muito acima da web e do mercado brasileiro. A maioria dos usuários iOS do app está sem resolução registrada. Vale validar a instrumentação Android antes de usar essa divisão.
3. **Sem versões nem modelos na base.** As exportações do GA4 não trazem versão de SO, versão de navegador nem modelo do aparelho. Versões vêm do StatCounter (mercado) e modelos são deduzidos pela tela.
4. **Período não informado.** Os arquivos exportados não trazem o intervalo de datas.

Observação: o card 4 diz "Período não informado", mas a aba Desempenho registra o período de 14/10 a 10/11/2026 (Chrome UX Report). Os dois textos estão registrados como exibidos.

## Bloco: "Próximas fontes para completar o estudo"

Quatro itens (texto integral):

- **Google Play Console e App Store Connect:** usuários do app por modelo e versão de SO, e travamentos por aparelho.
- **GA4:** nova extração com versão de SO, versão de navegador, marca e modelo do aparelho, no mesmo período para os três canais.
- **Gateway de pagamento e bilheteria:** conversão e falhas de checkout por navegador e aparelho.
- **Web Vitals no GA4:** desempenho real do site de ingressos, que o CrUX não cobre.

## Notas e rodapé

Expansor "Como os números foram calculados" (aberto na captura; texto integral igual ao da Visão geral):

> Base: exportações do GA4 do app, do site oficial (palmeiras.com.br) e do site de ingressos (ingressospalmeiras.com.br), consolidadas por canal, categoria, sistema, navegador e resolução. Os percentuais são participação nos usuários ativos somados por combinação; o mesmo usuário pode aparecer em mais de uma linha, então a soma passa um pouco do total do relatório. "Web" soma site oficial e ingressos. No app, Windows, macOS, Linux e Chrome OS foram tratados como desktop. Telas com menos de 300 usuários em cada combinação foram agrupadas em "Outras".

## Estados capturados

| Controle | Tipo | Opções | Status |
|---|---|---|---|
| Abas de navegação | Aba | 8 abas | Lido |
| Filtros, chips ou dropdowns | Não há controle nesta aba | Não aplicável | Não aplicável |
| Expansor "Como os números foram calculados" | Expansor | Recolhido / expandido | Lido expandido |
