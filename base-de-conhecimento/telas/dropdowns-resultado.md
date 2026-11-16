# Dropdowns do painel "Palmeiras × Ellena — Inteligência de dispositivos e plano de testes"

Extração de três dropdowns que não tinham sido lidos antes. Painel: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja

Resultado geral: nenhum dos três controles abriu. Nenhuma opção foi lida. Cada controle recebeu no máximo 4 tentativas.

## 1. Dispositivos e SO > Sistemas operacionais > CANAL (padrão "Web (site + ingressos)")

- Estado: não abriu.
- Tentativas:
  1. Clique no rótulo "CANAL". O controle recebeu foco (contorno visível), mas o menu não abriu.
  2. Clique duplo na caixa do controle. Sem efeito.
  3. Rolagem para centralizar o controle na tela (y ≈ 370 de 746), depois clique na caixa. Sem efeito.
  4. Shift+Tab, depois Tab para devolver o foco ao controle, depois tecla espaço. Sem efeito.
- Estado final: valor inalterado, "Web (site + ingressos)".

## 2. Dispositivos e SO > Sistemas operacionais > CATEGORIA (padrão "Mobile")

- Estado: não abriu.
- Tentativas:
  1. Clique no rótulo "CATEGORIA". Recebeu foco, sem menu.
  2. Clique duplo na caixa. Sem efeito.
  3. Mouse sobre a caixa, pausa de 1 s, depois clique na caixa. Sem efeito.
  4. Shift+Tab, depois Tab para devolver o foco, depois tecla Enter. Sem efeito.
- Estado final: valor inalterado, "Mobile".

## 3. Telas e aparelhos > CANAL (padrão "Web (site + ingressos)")

- Estado: não abriu.
- Tentativas:
  1. Clique no rótulo "CANAL". Recebeu foco, sem menu.
  2. Clique duplo na caixa. Sem efeito.
  3. Rolagem de 1 tique para centralizar o controle, depois clique na caixa. Sem efeito.
  4. Shift+Tab, depois Tab para devolver o foco, depois tecla espaço. Sem efeito.
- Estado final: valor inalterado, "Web (site + ingressos)".

## Abordagens não usadas

- Redimensionamento da janela e recarga da página (abordagem 5). Não foi usada porque o limite de 4 tentativas por controle foi atingido antes.
- Espera de 2 s após clique, usada nas tentativas acima (abordagem 2). Não houve mudança visual depois da espera.

## Observações

- Os controles têm aparência de caixa customizada (cantos arredondados, seta à direita), não de select nativo visível. Em todos os casos, o clique deu foco sem abrir lista visível. Pode ser que o menu seja renderizado em camada que a captura de tela não mostra, mas isso não foi confirmado.
- Para navegar até as abas, foram clicadas apenas as abas de navegação "Dispositivos e SO" e "Telas e aparelhos". Nenhum filtro foi alterado.
- Nenhum dado foi enviado, baixado ou alterado. Share, comentários e botões de ação não foram tocados.
- COBERTURA.md e README.md não foram editados. Nenhum commit foi feito.
