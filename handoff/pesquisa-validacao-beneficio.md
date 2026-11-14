# Pesquisa · Validação cruzada dos comprovantes do benefício

> Documento de design, não é tela. Data: 2026-11-13. Fontes ao fim de cada tópico.
> Escopo: como diferenciar um comprovante verdadeiro de um adulterado, usando (a) dados do OCR cruzados com os cadastros dos outros módulos, (b) padrões do documento, (c) metadados de PDF e imagem e (d) QR Code, quando houver.

## 1. Resumo

Nenhum sinal isolado decide. Metadados são fáceis de apagar; OCR lê o que está escrito, inclusive o que foi forjado; QR Code só prova algo quando é assinado. A proposta é uma **pontuação de triagem**: vários sinais independentes, somados, levam a aprovação automática, análise manual pela fila do backoffice ou recusa. Nenhum sinal sozinho reprova.

## 2. Camada 1: cruzamento de dados (a mais forte)

Os dados que o OCR lê do documento são comparados com os cadastros que já existem:

| Campo do documento | Cadastro de origem | Observação |
|---|---|---|
| Nome completo | CAD-01 (dados pessoais) e documento de identidade já validado | comparar sem acento e com tolerância de OCR |
| CPF | CAD-01 | campo de maior peso; divergência é sinal forte |
| Data de nascimento | CAD-01 | também define a elegibilidade do idoso (60+) |
| Nome da mãe, quando o documento tiver | documento de identidade validado | só se o módulo de documento guardar |
| Matrícula, órgão, rede (holerite, carteira funcional) | **não existe no cadastro**: vem do formulário BEN-11 | o formulário é a fonte declarada; o documento confirma |
| Validade do documento | — | vencido é motivo objetivo |

Pontos de atenção:
- **O cadastro de matrícula não existe** nos módulos atuais. Para holerite e carteira funcional, a comparação é entre o formulário (BEN-11) e o documento, e o CPF e o nome vêm do cadastro. Precisa de confirmação: o produto quer guardar matrícula e órgão no cadastro?
- Mesmo com todos os campos batendo, quem forja um documento pode forjar os dados junto. Por isso o cruzamento é necessário, mas não basta.
- Comparação com tolerância: OCR erra acento, "0" e "O", e espaços. Cada campo precisa de regra própria.

Fontes: a prática de extrair campos por OCR e comparar com dados externos é o padrão dos fornecedores de verificação de identidade. [Klippa, detecção de fraude em documentos](https://www.klippa.com/en/blog/information/document-fraud/) · [Veryfi, detecção de fraude](https://www.veryfi.com/fraud-detection/). Não encontrei benchmark independente de acurácia.

## 3. Camada 2: padrões do documento (sinais visuais)

- **Campos em conflito dentro do próprio documento**: texto visível e dado codificado (MRZ, código de barras, QR) que não batem. Quando os dois são alterados juntos, o OCR não vê nada suspeito; por isso esta checagem só ajuda quando o documento tem os dois.
- **Recaptura de tela**: a pessoa fotografa a tela de um computador ou celular em que está aberto um documento. Sinais: bordas de tela, moiré, reflexo de pixels, cores típicas de screenshot. Fornecedores anunciam essa detecção; não achei dados independentes de acurácia.
- **Print de tela enviado como arquivo**: formato e proporção de screenshot, ausência de metadados de câmera.

Fontes: [CheckFile.ai, ataques de recaptura de tela](https://www.checkfile.ai/en-IE/blog/screen-recapture-attack-detection-document-fraud) · [Matil.ai, detecção de fraude em documentos](https://matil.ai/en/blog/document-fraud-detection).

## 4. Camada 3: metadados (triagem, não prova)

### PDF
- **Producer e Creator**: um holerite ou documento oficial deveria ter o produtor do sistema que o emitiu. Se o último programa a salvar foi um editor comum (Word, LibreOffice, Preview, driver de impressão), é um sinal. Ressalva: "Imprimir como PDF" no navegador também gera esse valor, então cria falsos positivos.
- **ModDate depois de CreationDate** sem explicação: sinal. Pesquisas sobre PDF malicioso usam a diferença entre as duas datas como atributo.
- **Atualizações incrementais**: um PDF editado com ferramenta comum tende a ter mais de uma revisão (vários `%%EOF`). Uma revisão só é o normal de um arquivo gerado de uma vez.
- **Camada de texto diferente da imagem**: é o sinal mais útil. Se o texto extraível do PDF (o que o OCR lê direto) não bate com o que aparece renderizado, o conteúdo foi editado depois.
- **Conflito entre metadados**: o dicionário de informações e o XMP podem divergir quando uma ferramenta atualiza só um deles.

Limites: quem reescreve o arquivo inteiro ou imprime a página editada em um PDF novo apaga quase todos esses rastros. Por isso metadado é triagem.

### Imagem (foto da câmera ou arquivo enviado)
- **EXIF**: fabricante e modelo do aparelho, data de captura, software. Foto tirada pela câmera do celular costuma ter isso; foto de tela ou arquivo editado, muitas vezes não.
- Metadado pode ser removido legitimamente (apps de mensagem costumam remover), então ausência não é prova.

Fontes: [DEV Community, detecção programática de adulteração em PDF](https://dev.to/iurii_rogulia/detect-pdf-tampering-programmatically-developer-guide-295) · [TrueDoc, guia de forense de metadados de PDF](https://truedoc.io/blog/pdf-metadata-forensics-guide) · [arXiv 2507.00827, técnica de detecção de adulteração em PDF](https://arxiv.org/pdf/2507.00827).

## 5. Camada 4: QR Code

- **QR assinado (gov.br, ICP-Brasil)**: o validador do ITI (VALIDAR) confirma quem assinou e se o arquivo foi alterado depois da assinatura. Documentos assinados pelo gov.br trazem código de verificação ou QR. Esta é a checagem mais forte que existe para PDF oficial.
- **QR de conferência em portal** (ex.: CNDB no portal do MEC, carteira estadual com QR no site da Secretaria): a checagem consulta o portal. Exige integração com cada órgão, e não é uniforme.
- **QR sem assinatura** (ex.: QR da carteirinha de estudante, do ID Jovem): lê os dados impressos, mas não prova a origem. Serve como cruzamento com o OCR, não como prova.

Limites: a validação do ITI cobre assinaturas ICP-Brasil e gov.br. Documento sem assinatura nem QR não tem como ser provado por este caminho.

Fontes: [Validador de Assinaturas, ITI](https://validar.iti.gov.br/) · [Cartilha de uso do VALIDAR, ITI](https://validar.iti.gov.br/Docs/cartilha-de-uso.pdf) · [ITI, validador de documentos digitais](https://www.gov.br/iti/pt-br/assuntos/noticias/indice-de-noticias/validador-de-documentos-digitais-tem-nova-funcionalidade).

## 6. Como combinar (proposta)

> Decisões de 2026-11-13: (a) QR do documento é lido por OCR se houver, e a ausência não reprova; (b) BEN-24 mantém os motivos do Figma, como DOC-11 e DOC-22, e o conflito com a regra de não detalhar falhas fica registrado (falha de sistema segue genérica); (c) matrícula e órgão passam a ser cadastrados.

| Situação | Resultado | Tela |
|---|---|---|
| Dados batem, sem sinais, QR assinado válido quando existir | aprovação automática | BEN-25 |
| Dados batem, sinais leves (metadado ausente, recaptura provável) | análise manual pela fila de conferência | BEN-23 (em análise) |
| Dado não bate (CPF, nome, data) ou documento vencido | análise manual; reprovação só depois da análise | BEN-23 / BEN-24 |
| Vários sinais fortes (dados em conflito, QR assinado inválido, camada de texto alterada) | recusa | BEN-24, **sem detalhar** os sinais |

**Conflito com a decisão do produto (registrado, decidido em 2026-11-13: manter os motivos):** a resposta 3 diz que falhas não devem ser detalhadas para não dar pistas a fraudadores. A tela BEN-24 hoje mostra motivos ("A face na carteirinha diverge da selfie", "QR Code não identificado"). Pela pesquisa, mostrar "dados não conferem" ou "camada de texto alterada" entrega exatamente a pista que o produto quer esconder. A alternativa seria mostrar só "Não conseguimos validar" e mandar para análise manual. O produto escolheu manter os motivos.

## 7. Riscos e limites

- Nenhuma checagem acima tem benchmark independente. Os números são de fornecedores.
- Falso positivo tem custo: pessoa legítima que imprime pelo navegador ou tem metadados removidos não pode ser recusada. Por isso a regra é encaminhar para análise, não recusar.
- Dados pessoais (CPF, nome, data de nascimento, biometria) são cruzados entre módulos. Vale confirmar o tratamento com o jurídico antes de implementar.
- A checagem de holerite e carteira funcional depende de dados que o cadastro atual não tem (matrícula, órgão).

## 8. Próximos passos

1. Definir a lista de campos que o OCR deve achar por documento (CIN, CNH, CNDB, holerite, carteira funcional, laudo, carteirinha, ID Jovem).
2. Decidir se matrícula e órgão entram no cadastro.
3. Definir o limiar da pontuação e quem revisa a fila de análise.
4. Trocar a tela de recusa por uma tela genérica, sem os sinais.
5. Testar com documentos reais e verdadeiros, adulterados e recapturados, antes de automatizar a aprovação.
