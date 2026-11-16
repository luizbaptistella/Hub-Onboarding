# Telas · painel "Palmeiras × Ellena — Inteligência de dispositivos e plano de testes"

Fonte: https://claude.ai/artifact/VGHzvByvM2sVyRQzHbbTja (Dashboard, compartilhado por outra organização)
Extraído em: 2026-11-13

## Método

O conteúdo do painel renderiza dentro de um iframe isolado, sem acesso ao HTML. A extração foi feita por leitura visual: captura de tela de cada aba, do topo ao fim, com os valores lidos dos rótulos. Valores ilegíveis estão marcados como "ilegível"; nada foi estimado. Não há dados pessoais (avatar, nome, e-mail).

## Abas

| Arquivo | Aba |
|---|---|
| [01-visao-geral.md](01-visao-geral.md) | Visão geral |
| [02-dispositivos-e-so.md](02-dispositivos-e-so.md) | Dispositivos e SO |
| [03-navegadores.md](03-navegadores.md) | Navegadores |
| [04-telas-e-aparelhos.md](04-telas-e-aparelhos.md) | Telas e aparelhos |
| [05-versoes.md](05-versoes.md) | Versões |
| [06-desempenho.md](06-desempenho.md) | Desempenho |
| [07-plano-de-testes.md](07-plano-de-testes.md) | Plano de teste |
| [08-qualidade-dos-dados.md](08-qualidade-dos-dados.md) | Qualidade dos dados |

## Lacunas conhecidas

- Telas e aparelhos: o dropdown CANAL foi lido a partir de prints enviados pela pessoa, com os 4 canais. Nas curvas dos canais Site oficial, Ingressos e App, as barras da tela 21 em diante não têm valor individual transcrito; a cobertura acumulada no fim da curva e as 20 primeiras telas estão registradas.
- Dispositivos e SO (card Sistemas operacionais): fechado. Os dropdowns CANAL e CATEGORIA foram lidos a partir de prints enviados pela pessoa, com as 12 combinações. O registro das tentativas automáticas está em [dropdowns-resultado.md](dropdowns-resultado.md).
- Os segmentos sem rótulo visível de Desempenho, Visão geral e Dispositivos e SO foram lidos pelo tooltip ao passar o cursor. Nenhum valor ficou sem leitura.

Cobertura de cada filtro, opção e seção: [COBERTURA.md](COBERTURA.md).

## Pontos de atenção (inconsistências do próprio painel)

- Resolução 360x780: 2,5% com acumulado 65,4% na lista de device cloud (Plano de teste) e acumulado 68,0% em Telas e aparelhos. Registrado sem resolver.
- Versões: a soma das barras difere do card em 0,1 p.p. (arredondamento). Registrado como exibido.
- Período: Qualidade dos dados diz "Período não informado", mas Desempenho traz 14/10 a 10/11/2026. Os dois textos foram mantidos como estão.
- Navegadores: o bloco "Navegador dentro de cada sistema" não muda com o filtro de categoria; é sempre celular e web.
- Dispositivos e SO: App com Tablet mostra os mesmos valores de App com Mobile (iOS 85,4%, Android 14,6%). Não dá para afirmar, só pela captura, se é o dado ou se o gráfico não atualizou.
