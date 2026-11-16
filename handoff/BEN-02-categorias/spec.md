# BEN-02 · Categorias de meia-entrada

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-12).** Escolha da categoria de meia-entrada. Desenhada no Figma (seção Onboarding / Meia entrada); DS aplicado. Mapa do fluxo: [mapeamento-beneficio.md](../mapeamento-beneficio.md).

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `BEN-02` |
| Raia | Validação de benefícios (meia-entrada) |
| Figma | [`2643:31726`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31726) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 2 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/beneficio/gen-BEN-02.html` |

## Objetivo

Escolher a categoria de meia-entrada. Na próxima etapa a pessoa envia o comprovante daquela categoria.

## Componentes

3 componentes do DS, 3 instâncias, mais 3 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 1 | `<AppHeader back={{ label: "Voltar" }} title="Validação de benefício" progress={{ current: 4, total: 4 }} language={false} help={{ label: "Ajuda" }} />` | — | — |
| `PageHeading` | 1 | `<PageHeading tone="neutral" title="Qual é o seu benefício?" subtitle="Escolha sua categoria. Na próxima etapa você envia o comprovante." />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `LegalFooter` | 1 | `<LegalFooter />` | — | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Categoria de meia-entrada (BenefitOption) | Linha clicável com ícone, título, apoio e chevron, reconstruída do Figma 2421:33718 com os ícones originais. O OptionCard do DS tem borda, ícones e pesos diferentes. Proposta para o DS: BenefitOption. |
| Nota informativa | Faixa cinza com ícone e uma frase (nota do idoso, Figma 2643:31742). Proposta: usar Alert tone="info" do DS. |

Cada categoria é um `OptionCard` do DS (no Figma, o componente BenefitOption: "Botão de categoria de meia-entrada. Toque leva à captura do comprovante da categoria"). A nota sobre idosos é uma peça local (`.ben-note`); proposta: usar `Alert` em tom informativo.

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Ordem do fluxo | [`2643:31726`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-31726) | [telas/padrao](telas/padrao/screen.html) |
| 2 | Ordem alternativa | [`2643:35845`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=2643-35845) | [telas/alternativa](telas/alternativa/screen.html) |

## Comportamento

- Seis categorias: Estudante, Pessoa com deficiência, Jovem de baixa renda, Professor, Servidor da rede pública de ensino e Aposentado. Cada uma abre o fluxo do seu comprovante: Estudante → BEN-03; PcD → BEN-08; Jovem → BEN-05; Professor → BEN-09; Servidor → BEN-10; Aposentado → BEN-13.
- **Idoso não é categoria:** a meia-entrada dele é automática pela idade (60 anos ou mais), a partir da data de nascimento (`ELDERLY_60_PLUS`), sem envio de documento. Quem já tem o benefício aprovado cai em "Meia-entrada já validada!" (BEN-27).
- **Aposentado:** só quem é aposentado pelo INSS. Outros tipos de aposentadoria ficam fora desta fase.
- **Fora desta fase:** crianças (0 a 2 e 2 a 12 anos), CadÚnico e BPC não são habilitados no tenant Palmeiras (a API devolve `BENEFIT_NOT_ENABLED`).
- Duas versões da tela no Figma, com ordens diferentes: a do fluxo (2643:31726) e a alternativa (2643:35845: Jovem em 2.º e PcD em 3.º).

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| DEC-09 | Veio com direcionamento direto para benefício específico? | Benefício disponível? Não · sem benefício aprovado | Caminho alternativo | Segue para a escolha da categoria |
| BEN-01 | Tipo de ingresso | Comprar meia-entrada | Caminho principal | Comprar inteira sai do módulo e termina o fluxo. Sem conector no Figma |
| BEN-30 | Benefício expirado | Enviar novo comprovante | Caminho principal | Volta à escolha da categoria (o protótipo não guarda a categoria anterior) |
| BEN-24 | Benefício reprovado | Tentar novamente | Voltar | Decisão do produto: volta à escolha da categoria |
| BEN-26 | Falha de sistema (tela genérica) | Tentar novamente | Voltar | Volta à escolha da categoria (mesma regra da reprovação; o protótipo não guarda o passo anterior) |
| BEN-24 | Benefício reprovado | Enviar novos arquivos | Caminho alternativo | Variante divergências: volta à escolha da categoria |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| BEN-03 | Estudante · formato da carteirinha | Estudante | Caminho principal | — |
| BEN-08 | PcD · dados do laudo médico | Pessoa com deficiência | Caminho principal | — |
| BEN-05 | ID Jovem · método de validação | Jovem de baixa renda | Caminho principal | — |
| BEN-09 | Professor · escolha do documento | Professor | Caminho principal | — |
| BEN-10 | Servidor da rede pública · escolha do documento | Servidor da rede pública de ensino | Caminho principal | — |
| BEN-13 | Aposentado pelo INSS · número do benefício | Aposentado | Caminho principal | Só aposentado pelo INSS; outros tipos de aposentadoria ficam fora. Sem tela de escolha da origem |

## Pendências

- Definir qual ordem vale. A variante "Ordem do fluxo" é a da seção ligada por conectores.
- Os subtítulos de PcD ("Laudo médico"), Jovem ("15 a 29 anos · ID Jovem") e Aposentado ("Aposentado pelo INSS") são proposta do hub: o Figma cita BPC/INSS, CadÚnico e "Comprovante de aposentadoria", que ficam fora da fase.
- Os ícones das categorias são proposta; o Figma usa ícones próprios (icon/meia/estudante etc.).

## Critérios de aceite

- As seis categorias aparecem na ordem da variante escolhida.
- Tocar numa categoria abre a tela do seu comprovante.
- A nota do idoso aparece abaixo da lista, sem ser selecionável.
