# Mapeamento · Validação de benefício (meia-entrada)

> Origem das specs `BEN-01` a `BEN-29` (raia **Validação de benefícios** do hub; BEN-12 e BEN-14 foram retirados). Gerado do Figma, conferido com o vault Ellena e atualizado com as respostas do produto em 2026-11-12.

> Fonte: Figma `apbNVzymCikALAJtrz0Zjp` (MVP Palmeiras - Benefício), seção **Onboarding / Meia entrada** (`2643:31574`).
> Leitura tela a tela das 145 telas (todas lidas): cada spec `BEN-*` resume a sua; o texto integral não está no repositório.
> Ligações: os 173 conectores da seção, ligados às telas pela geometria. O grafo completo está em [mapeamento-beneficio.json](mapeamento-beneficio.json).
> Cruzado com: `ellena-hub/handoff/INDEX.md` (a lacuna BEN-G1 virou esta raia), vault Ellena `05-sources/transcricoes/SRC-2026-10-003-call-integracao-jornadas.md` e `SRC-2026-10-002-reuniao-area-logada.md`.
> **Respostas do produto (2026-11-12)** aplicadas nas specs `BEN-*`: estão em §6.1. O que ainda depende de decisão está em §6.2.

## 1. Resumo

A seção tem 378 itens: 145 telas, 173 conectores, 18 decisões (losangos), 12 anotações e 30 outros (prints de referência, ilustrações, componentes soltos).

O produto tem quatro fluxos modulares: cadastro, validação de documentos, biometria facial e validação de benefícios. Cada cliente (tenant) define a ordem deles e pode usar um fluxo sozinho. **No Palmeiras, benefícios é a etapa 4, logo depois da biometria facial (BIO-07).** O fluxo também abre direto pela API, quando o sistema do cliente cria a jornada (`POST /v1/journeys`) com `originUrl` e `returnUrl`.

O fluxo tem cinco partes:

1. **Roteamento de entrada.** O usuário chega pela URL do módulo de benefícios, e o sistema decide o caminho conforme ele tenha ou não uma solicitação anterior.
2. **Escolha.** Depois de "Sua solicitação foi aprovada", inteira ou meia-entrada (inteira termina o fluxo) e, na meia-entrada, a categoria (6 opções).
3. **Comprovação por público.** Seis ramos. Há dois caminhos distintos: **captura por câmera** (foto ou QR Code) e **upload de PDF** (oficial, baixado de site ou app do governo; no laudo médico, qualquer PDF). Documentos são conferidos por OCR, incluindo o QR Code do documento quando houver.
4. **Validação.** Validação automática por OCR e bases oficiais; se não aprova, análise manual na fila de conferência do backoffice. Os status são os mesmos para todos os tipos: aprovado, não aprovado, falhou e expirado.
5. **Resultado e aviso.** Telas de aprovado, reprovado ou em análise; tela de meia-entrada já validada; aviso por e-mail e SMS em todas as situações.

Só os ramos de Estudante, ID Jovem e PcD têm conector até o bloco de validação. Os ramos de Professor, Servidor e Aposentado terminam na conferência da foto ou do upload, sem ligação desenhada.

## 2. Mapa do fluxo

```
Onboarding: BIO-07 (etapa 4 do Palmeiras)     ou     API: POST /v1/journeys (originUrl, returnUrl)
 → Usuário direcionado para o módulo de benefícios
 → URL /{hash}.{tenant}.ac.ellena.ai/validacao-beneficio
 → ◇ Veio com direcionamento direto para benefício específico?
      ├─ Sim ─► (sem conector; modo pré-selecionado da API)
      └─ Não ─► ◇ Possui solicitação de benefício cadastrada?
                  ├─ Não ─► (sem conector)
                  └─ Sim ─► Consulta status do último benefício (regra de localidade do tenant)
                            → ◇ Solicitação aprovada?
                                 ├─ Sim ─► ◇ Cadastro concluído? ─ Sim ─► "Sua solicitação foi aprovada" (fecha a validação cadastral)
                                 │                               │         → Continuar → Tipo de ingresso
                                 │                               │              ├─ Inteira ─► fim do fluxo
                                 │                               │              └─ Meia-entrada ─► Categorias (abaixo)
                                 │                               └ Não ─► (sem conector)
                                 └─ Não ─► ◇ Reprovada? ─ Sim ─► status-reprovado
                                                       └ Não ─► Screen - Em Análise

Categorias: "Qual é o seu benefício?" (6 categorias + nota do idoso)
      ├─ Estudante ─────────► §3.1
      ├─ Pessoa com deficiência ─► §3.3
      ├─ Jovem de baixa renda ──► §3.2
      ├─ Professor ─────────► §3.4
      ├─ Servidor da rede pública de ensino ─► §3.5
      └─ Aposentado (só INSS) ─► §3.6
 Idoso não é categoria: a meia-entrada é automática pela idade (ELDERLY_60_PLUS), sem envio de documento.

Ramos com envio ──► ◇ Rodou com sucesso?
                        ├─ Sim ─► "Recebemos seus dados cadastrais!" (4 etapas concluídas)
                        │         → ◇ Análise concluída?
                        │              ├─ Ainda não, demorou mais de 20 s ─► "Avaliando as informações preenchidas..."
                        │              │      (a pessoa fica nessa tela até o resultado aparecer ali; também vai por e-mail, SMS e webhook)
                        │              └─ Sim ─► ◇ Aprovado?  (validação automática nas bases oficiais)
                        │                          ├─ Reprovada ─► Falha na validação do documento estudantil
                        │                          └─ Aprovada ─► ◇ Enviado para análise?  (análise manual, por pessoas)
                        │                                          ├─ Não ─► Benefício não validado (reprovação, com motivos)
                        │                                          └─ Sim ─► ◇ Já possui uma análise em andamento?
                        │                                                      ├─ Não ─► Validação em análise
                        │                                                      └─ Sim ─► "Você já tem uma validação em andamento"
                        └─ Não ─► Falha de sistema: tela genérica, sem detalhar o tipo (decisão do produto)

Resultado direto da API (bloco à direita, sem conector de entrada)
 ◇ Benefício disponível (a API responde benefit.status APPROVED, sem abrir jornada nova) ─► Meia-entrada já validada! × 7
 ─► "Cadastro Concluído!" (documentos enviados; aviso por e-mail e SMS)
 → Redirecionamento: API → returnUrl do cliente (pode mudar por tipo de ingresso); onboarding → área do cliente (AREA-01)
 → ◇ Resultado da análise ─ Aprovado ─► SMS de aprovação
                          └ Reprovado ─► SMS de reprovação
```

```mermaid
flowchart LR
  A[Módulo de benefícios] --> B{Direcionamento direto?}
  B -- Não --> C{Possui solicitação?}
  C -- Sim --> D[Consulta status do último benefício] --> E{Solicitação aprovada?}
  E -- Sim --> F{Cadastro concluído?} -- Sim --> S1[Sua solicitação foi aprovada] --> I[Inteira ou meia-entrada]
  I -- Inteira --> FIM([Fim do fluxo])
  I -- Meia-entrada --> K[Qual é o seu benefício?]
  E -- Não --> G{Reprovada?}
  G -- Sim --> S2[status-reprovado]
  G -- Não --> S3[Em análise]
  B -. Sim, sem conector .-> R
  C -. Não, sem conector .-> I
  K --> R[Ramos por público]
  R --> V{Rodou com sucesso?}
  V -- Sim --> T[Recebemos seus dados] --> AC{Análise concluída?}
  AC -- Ainda não, 20 s --> EA[Avaliando, mantenha a página aberta]
  AC -- Sim --> AP{Aprovado? automática}
  AP -- Reprovada --> DS[Falha na validação]
  AP -- Aprovada --> EN{Enviado para análise? manual}
  EN -- Não --> RM[Reprovado, com motivos]
  EN -- Sim --> JA{Análise em andamento?}
  JA -- Não --> EA2[Validação em análise]
  JA -- Sim --> NV[Já existe validação em andamento]
  V -- Não --> FS[Falha de sistema, tela genérica]

  BD{{Benefício disponível: API APPROVED}} --> VAL[Meia-entrada já validada x7] --> CC[Cadastro Concluído] --> RD{Entrou pela API?}
  RD -- Sim --> RU([returnUrl do cliente])
  RD -- Não --> AR([AREA-01])
```

## 3. Ramos por público

Nodes sem prefixo são `2643:`, exceto onde indicado (`2716:`).

Padrão comum no Figma: **escolha do comprovante → formulário de dados (quando há) → tutorial (2 passos) → câmera (enquadrar, enquadrado) → conferência da foto**, ou **tutorial de upload → arquivo → conferência**. Alguns ramos fecham com a leitura de um QR Code. O produto definiu que o upload aceita **só PDF oficial** (arquivos baixados das plataformas do governo, sem foto nem imagem da galeria); o que isso muda nos caminhos de foto está em §6.2.

### 3.1 Estudante (CIE)
Sequência indicada pelo produto: `31726` (categorias) → `32379` (formato da carteirinha) → `32119` (capture o QR Code) → `32404` (tutorial do upload).

| Passo | Tela | Node |
|---|---|---|
| Formato da carteirinha | "Quase lá! Agora só falta verificar seus dados" (Física / Digital) | `2643:32379` (nome do frame: IDJovem-02) |
| Captura do QR | "Capture o QR Code" | `2643:32119` (nome: PCD-02) |
| ◇ Conexão com a internet está ok? | Não → erro de rede no scanner | `2643:32071` |
| Câmera do QR | lendo / lido | `2643:32162` → `2643:32188` |
| ◇ QR Code identificado com sucesso? | Não → status-reprovado-1-motivo | `2643:32470` |
| Foto da carteirinha | tutorial → enquadrando → enquadrada → dica de foto legível | `2643:32139` → `32202` → `32229` → `32103` |
| **Digital** · passo a passo | carteirinha digital → tutorial de upload → upload → revisão | `2643:32421` → `32404` → `32268` → `32248` |
| Fim | ◇ Rodou com sucesso? | |

O passo a passo da carteirinha **física**, com selfie (`2643:32332`), entrou no Figma por engano e saiu do fluxo.

### 3.2 Jovem de baixa renda (ID Jovem)
| Passo | Tela | Node |
|---|---|---|
| Método | "Validação ID Jovem": Capturar QR Code / Inserir código ID Jovem | `2643:32025` |
| **QR Code** | captura → scanner → lido | `2643:31618` → `31575` → `31576` |
| **Código** | "Acesse o site do ID Jovem" → passos → código preenchido | `2643:31807` (nome: Professor-02) → `31860` → `31639` → `31655` |
| Fim | ◇ Rodou com sucesso? | |

CadÚnico fica fora desta fase e não é habilitado no tenant Palmeiras. A entrada do caminho por código (`31807`) não tem conector.

### 3.3 Pessoa com deficiência
| Passo | Tela | Node |
|---|---|---|
| Formulário do laudo | vazio → preenchido | `2643:31941` → `31982` |
| Tutorial | "Abra o laudo médico" → enquadrar | `2643:31833` → `31891` |
| Câmera | scanner → enquadrado → revisão | `2643:31577` → `31578` → `31579` |
| Fim | ◇ Rodou com sucesso? | |

BPC/INSS fica fora desta fase: só o laudo médico tem telas.

### 3.4 Professor
Tela de escolha "Documento professor" com 3 opções: CNDB (Carteira Nacional Docente do Brasil), Carteira funcional e Holerite. Cada opção expandida (`34144` CNDB, `34381` Carteira funcional, `34401` Holerite) mostra dois botões, "Tirar foto do documento" e "Fazer upload do documento", e cada botão leva a uma versão do formulário "Dados funcionais 3/4" (Nome da escola, Estado e município da rede, Órgão empregador, Matrícula funcional):

| Opção | Foto | Upload |
|---|---|---|
| CNDB (`34144`) | `34044` → tutorial holerite `33467` → `33695` → câmera `33401` → `33405` → `33410` → QR `35659` → `35720` → `35799` | `34111` → tutorial `35037` → `35092` → upload `34653` → conferência `34535` |
| Carteira funcional (`34381`) | `34078` → `33507` → `33761` → `33403` → `33407` → `33425` | `34161` → `35065` (fim do conector; `35377` → `34719` → `34554` sem ligação) |
| Holerite (`34401`) | `34194` → `33735` → `33992` → `33406` → `33424` → `33493` | `34345` → `35116` → `35401` → `34782` → `34574` |

Todos os tutoriais de foto falam em **holerite**, inclusive para CNDB e carteira funcional; o produto definiu que o CNDB terá tutorial próprio e que cada documento terá o seu. A declaração da escola e a CTPS não são aceitas por enquanto. O upload reaproveita o template de CIN ("Faça upload do seu CIN").

### 3.5 Servidor da rede pública de ensino
Escolha "Documento Servidor de rede pública de ensino" (`33331`) com 2 opções:

| Opção | Foto | Upload |
|---|---|---|
| Carteira funcional (`33364`) | `34227` → "Abra a carteira funcional" `32960` → "Enquadre" `33124` → `33220` (imagem) … câmera `32928` → `32930` → `32932` → QR `35680` → `35747` → `35828` | `34268` → `35140` → `35425` → `34844` → `34593` |
| Holerite (`33380`) | `34307` → `33042` → `33235` → `32929` → `32931` → `32946` | sem caminho |

### 3.6 Aposentado
**Só quem é aposentado pelo INSS.** Outros tipos de aposentadoria ficam fora desta fase. A categoria abre direto o número do benefício (NB); a tela "Como você se aposentou?" (`33347`, `2716:32357`, `2716:32581`) e o ramo "Servidor público aposentado" (`34478`, `34506`) saíram do hub (BEN-12 e BEN-14).

| Passo | Tela | Node |
|---|---|---|
| Número do benefício | "Aposentado pelo INSS" (NB) | `34439` e `34458` |
| Tutorial e envio | no Figma: holerite `33533` → `33801` → `33402` → `33408` → `33439` → QR `35700` → `35773` → `35814` (foto) ou `35221` → `35504` → `34906` → `34612` (upload) | |

## 4. Telas de resultado e aviso

| Tela | Texto principal | CTA | Node |
|---|---|---|---|
| Recebemos seus dados cadastrais! | JourneyStepper de 4 etapas, "Redirecionando para a captura de documentos de identidade..." | timer | `2643:32569` |
| Validação em análise | "Você receberá o resultado por e-mail quando ela for concluída." (o produto definiu e-mail e SMS) | Entendi | `2643:32526` |
| Validação em análise (já em andamento) | "Você já tem uma validação em andamento. Aguarde o resultado…" | Entendi | `2643:32538` |
| Avaliando (espera síncrona) | "Avaliando as informações preenchidas...", alerta "Mantenha essa página aberta / O resultado será exibido aqui" | sem CTA | `2643:32550` |
| Sua solicitação está em análise | "Você será notificado quando o resultado estiver disponível." | Continuar | `2643:31677` |
| Sua solicitação foi aprovada | "Você já pode aproveitar seus benefícios." | Continuar | `2643:31706` |
| Seu benefício foi reprovado | "…o documento enviado não é válido para comprovar o benefício." | Continuar / Tentar novamente | `2643:31691` |
| Benefício não validado (1 motivo / vários) | lista de motivos | — | `2643:32470` / `32502` |
| Falha na validação do documento estudantil | 4 motivos | Veja como tirar uma boa foto / Tentar novamente | `2643:31630` |
| Erro de conexão / Erro inesperado | — | Reportar problema / Tentar novamente | `2643:31632` / `31627` |
| Meia-entrada já validada! × 7 | banner "Você ganhou 50% de desconto"; só muda o nome do público | Comprar ingresso com desconto | `2643:32623` a `32809` |
| Cadastro Concluído! | "O status da aprovação será comunicado via SMS." (o produto definiu e-mail e SMS) | redireciona | `2643:31596` |
| SMS aprovado / reprovado | mensagem do remetente "Palmeiras" | — | `2643:32840` / `32883` |

## 5. Cruzamento com o hub e o vault

- **Hub:** a etapa era a lacuna `BEN-G1` ("Validação de benefícios, etapa 4 de 4"), que virou esta raia. Confirmado pelo produto: no Palmeiras, benefícios é a etapa 4, logo depois da biometria. A ligação `E40 BIO-07 → BEN-G1` foi trocada por `BIO-07 → DEC-09`. A `E39 BIO-07 → AREA-01` continua como estava (é de outra raia): se o destino de BIO-07 passar a ser benefícios, a tela e a spec de BIO-07 também mudam.
- **API de jornadas (call de 21/10):**
  - `journey.mode` `PRESELECTED` / `USER_CHOICE` corresponde à decisão "Veio com direcionamento direto para benefício específico?".
  - "Jornada já aberta (devolve a existente)" corresponde à tela "já existe validação em andamento" (`32538`).
  - A API responde direto com `benefit: {status: APPROVED}`, sem jornada nova, para quem já tem o benefício: é o "Benefício disponível" e a meia-entrada já validada.
  - Os status da API (aprovado, não aprovado, falhou, expirado) não têm tela de **expirado** nem de **falhou** no Figma.
  - O redirecionamento final usa o `returnUrl` quando a entrada é pela API.
- **Catálogo de públicos:** a call lista Estudante, ID Jovem, Idoso, Criança até 2 anos, Criança de 2 a 12, PCD, Professor e Funcionário de rede pública. O Figma tem 6 categorias e trata Idoso como automático. Crianças, CadÚnico, BPC e outros tipos de aposentadoria ficam fora desta fase e não são habilitados no tenant Palmeiras (`BENEFIT_NOT_ENABLED`).
- **Área logada (AREA-01):** tem o card "Benefício Meia-Entrada" com os status Concluído, Ação necessária, Reprovado, Em análise e Aguardando. O reprovado leva a DOC-01, e BEN-24 leva à escolha de categoria. O vault diz que cada etapa não concluída vira card, e que o usuário finaliza a etapa onde parou.
- **Notificação:** o resultado vai por e-mail e SMS em todas as situações (aprovado, em análise e não aprovado). O Figma diz e-mail nas telas "em análise" e SMS em "Cadastro Concluído!".

## 6. Decisões do produto e pontos em aberto

### 6.1 Decididas pelo produto
1. **Entrada:** no Palmeiras, benefícios é a etapa 4, depois da biometria (BIO-07). O fluxo também abre direto pela API (`POST /v1/journeys`, com `originUrl` e `returnUrl`). No fim, entrando pela API a pessoa volta ao `returnUrl`; entrando pelo onboarding, vai para a área do cliente (AREA-01).
2. **Duas aprovações:** "Sua solicitação foi aprovada" fecha a validação cadastral e leva à escolha entre inteira (termina o fluxo) e meia-entrada. "Meia-entrada já validada!" é para quem já tem o benefício aprovado e válido: a API responde `APPROVED` direto.
3. **20 segundos:** passou disso, a pessoa fica em "Avaliando… Mantenha essa página aberta" até o resultado aparecer ali. O resultado também vai por e-mail, SMS e webhook.
4. **"Aprovado?":** validação automática. Se não aprova, análise manual pela fila de conferência do backoffice. "Enviado para análise? Não" é reprovação, e a pessoa vê o motivo para corrigir.
5. **Selfie:** a tela da carteirinha física com selfie saiu.
6. **Professor, Servidor e Aposentado:** declaração da escola e CTPS não são aceitas por enquanto. Cada documento terá o seu tutorial; o CNDB tem tutorial próprio.
7. **Públicos:** Idoso é automático pela idade, sem documento. Aposentado: só INSS. Crianças, CadÚnico e BPC ficam fora desta fase.
8. **Dois caminhos:** captura por câmera (foto ou QR Code) e upload de PDF. Upload de documento oficial: só PDF de site ou app do governo. **Laudo médico (PcD): PDF de qualquer origem**, e a foto do laudo continua na câmera.
9. **Validação por OCR:** os dados e o QR Code do documento são lidos por OCR, se houver. Ausência de QR **não** reprova automaticamente (confirmado em 2026-11-13).
10. **Cabeçalho e botões:** progresso "4 de 4"; botões sempre ativos, validando ao enviar com erro em cada campo.
11. **Canal do resultado:** e-mail e SMS em todas as situações.
12. **Erros de sistema:** uma tela genérica ("Algo deu errado"), sem detalhar o tipo de falha, para não dar pistas a fraudadores.
13. **Retry após reprovação:** volta à escolha da categoria.

14. **Cruzamento de dados e fraude:** o OCR confere os dados do documento com os cadastros dos outros módulos; padrões do documento, metadados de PDF e imagem e QR (quando houver) são sinais de triagem, nenhum reprova sozinho. Pesquisa e proposta em [pesquisa-validacao-beneficio.md](pesquisa-validacao-beneficio.md).
15. **Holerite e carteira funcional** são conferidos pelos dados do usuário nos outros módulos (CPF, nome) e pelo formulário BEN-11. **Matrícula e órgão passam a ser cadastrados** (confirmado em 2026-11-13); onde o cadastro recebe esses campos pela primeira vez ainda precisa ser definido.
16. **Câmera do QR sem atalho.** O atalho "Enviar arquivo" saiu da câmera do QR e da câmera do documento. Exceção: no estado "sem acesso à câmera", o DS exige o caminho alternativo.
17. **ID Jovem, dois caminhos:** (1) câmera, com foto do cartão e leitura do QR; (2) código digitado, copiado do site do ID Jovem depois do login do usuário.

### 6.2 Ainda em aberto
1. **QR do documento: resolvido** (confirmado em 2026-11-13: lido por OCR se houver; ausência não reprova). A resposta anterior dizia que documento sem QR Code não é válido; a última diz que QR é lido por OCR "se houver". Hoje o hub segue a última (ausência de QR não reprova automaticamente), marcado como a confirmar.
2. **Como saber que o PDF oficial é oficial.** Cruzamento de dados e QR por OCR, mais sinais de triagem (metadados e padrões). Ver [pesquisa-validacao-beneficio.md](pesquisa-validacao-beneficio.md). Ainda não definido o limiar de análise manual.
5. **Professor (CNDB, carteira funcional, holerite):** ver §8. Foto e upload de todos mantidos como no Figma; a regra de PDF oficial depende de qual documento é oficial.
6. **Textos propostos pelo hub** (PDF oficial, "e SMS", CNDB, laudo em PDF, tela genérica de falha, benefício expirado) precisam de validação do design.
7. **Saídas sem conector no Figma:** "Direcionamento direto? → Sim", "Possui solicitação? → Não" e "Cadastro concluído? → Não". Pelo hub, as ligações já estão definidas, mas são proposta.

### 6.3 Conteúdo e Figma
8. Nomes de frame trocados (PCD-02, Professor-02, IDJovem-02, "sms-otp-template").
9. Cabeçalhos "Validação de Identidade", "Validação de Professor" e "Validação facial" em telas de benefício.
10. Nas telas "já validada", o rótulo do conector não bate com o público do banner em três casos.
11. Placeholders visuais, passo "01" repetido, valores de exemplo em campos ("000000" na matrícula) e "[Tipo de Benefício]" sem preencher no SMS.
12. O Figma tem textos de "foto" e "galeria" no upload que contradizem o PDF.

## 7. Costura de erros e resultados

Regra: **de onde vem o problema define a tela e o destino.** Falha de captura se resolve tentando de novo no mesmo passo. Decisão do backend não é retentável na mesma tela. Falha de sistema não é detalhada.

| Origem | O que aconteceu | Tela | Destino | Retenta? |
|---|---|---|---|---|
| Câmera (QR) | QR Code não lido | BEN-17 `sem-qr` | a própria câmera | sim, local |
| Câmera (QR) | sem conexão | BEN-17 `sem-rede` | a própria câmera | sim |
| Upload | arquivo não é PDF (ou PDF de documento oficial não aceito) | BEN-20 `erro-arquivo` (no campo) | o próprio campo | sim, outro arquivo |
| Sistema | falha genérica (conexão, inesperado, validação não concluída) | BEN-26 (uma tela) | escolha da categoria | sim |
| Backend | reprovado (motivos do Figma) | BEN-24 | escolha da categoria | sim |
| Backend | dados não conferem (OCR x cadastro x formulário) | BEN-24 `divergencias` (padrão DOC-22) | revisar dados (BEN-11) | sim |
| Backend | benefício expirado | BEN-30 (proposta) | escolha da categoria | sim, novo comprovante |
| Backend | em análise manual | BEN-23 `pos-captura` | fim (e-mail e SMS) | não |
| Backend | já existe validação em andamento | BEN-23 `ja-em-andamento` | fim (e-mail e SMS) | não |
| Consulta | benefício em análise | BEN-23 `consulta` | fim | não |
| Consulta | benefício reprovado | BEN-24 `consulta` | escolha da categoria | sim |

**Decisão de 2026-11-13:** BEN-24 mantém os motivos do Figma (como DOC-11 e DOC-22), e a falha de sistema continua genérica (BEN-26). Conflito registrado: os motivos de fraude podem dar pistas.

**Consequências:**
- O erro de QR no Figma (`Não → status-reprovado-1-motivo`) era reprovação do backend, mas aparece na câmera. Pela regra, a câmera só retenta.
- As três telas de falha do Figma (`.Guide/Connection-error`, `.Guide/Unexpected-error` e a falha de validação) viram uma só: BEN-26. A decisão do produto não distingue os tipos de falha.
- O texto do Figma "sua validação foi reprovada" no erro de conexão contradiz o título. Não existe mais como tela própria.
- "Sua solicitação foi aprovada" e "Meia-entrada já validada" não são o mesmo estado: o primeiro fecha a validação cadastral; o segundo é um benefício que já estava válido.

## 8. Verificação dos documentos de professor (busca, 2026-11-13)

Confirmar o que é emitido pelo governo e aceita PDF oficial (resposta 5).

- **CNDB (Carteira Nacional Docente do Brasil): oficial, federal.** É emitida pelo MEC pelo sistema Mais Professores. A versão digital é baixada depois da confirmação, e cada carteira tem QR Code para verificar a autenticidade no portal do MEC ("Consultar Validade"). Por isso **a CNDB é candidata a PDF oficial**. Fontes: [Consultar Validade (MEC)](https://maisprofessores.mec.gov.br/consultar-validade), [Carteira Nacional Docente do Brasil, MEC](https://www.gov.br/mec/pt-br/acesso-a-informacao/perguntas-frequentes/mais-professores/carteira-nacional-docente-do-brasil), [Portaria MEC 697/2025](https://abmes.org.br/arquivos/legislacoes/Portaria-mec-697-2025-10-14.pdf). Ressalvas: a busca não confirmou se a leitura do QR também mostra o contrato ativo; um blog diz que a carteira física chega em até 90 dias, sem fonte oficial.
- **Holerite de servidor estadual (SP): oficial, quando o estado paga.** O SOU.SP deixa o servidor visualizar e baixar o contracheque em PDF ("Visualizar PDF"). Para municipal (ex.: prefeitura de São Paulo), o portal é o CLIC. Fontes: [Contracheque, SOU.SP](https://www.sou.sp.gov.br/sou.sp/tutoriais/servidores-ativos/contracheque-demonstrativo-de-pagamento), [Manual CLIC (prefeitura SP)](https://clic.prefeitura.sp.gov.br/storage/uploads/2025/11/06/1.0%20Manual%20para%20Extra%C3%A7%C3%A3o%20de%20Holerites%20dos%20Servidores%20Ativos,%20Aposentados%20e%20Ex-servidores%20da%20PMSP%20no%20SIGPEC%20(1).pdf). Ou seja: **o holerite é PDF oficial só quando vem do portal do governo do estado ou município**, não do contracheque que a escola ou a empresa emite. A busca não confirmou o endereço atual do SOU.SP.
- **Carteira funcional de professor: depende do estado.** Não existe um padrão nacional. Exemplo oficial encontrado: Maranhão, pela Seduc (Portaria 1.462), em formato digital, com QR Code de confirmação no site da Secretaria. Como o caso é estadual, **não dá para tratar como PDF oficial sem saber a rede**. As fontes são notícias de ~2019 e sites comerciais, então precisa confirmar com a Secretaria de cada estado. Fonte: [Identidade funcional para professores, Maranhão](https://www.educacao.ma.gov.br/identidade-funcional-para-professores-da-rede-estadual-ja-esta-disponivel-em-app/).

**Consequência para as telas:**
- CNDB: upload de PDF oficial (BEN-20 documento) e foto com câmera, como no Figma.
- Holerite: PDF oficial só se vier do portal do governo; o hub mantém "PDF oficial" e precisa de regra por rede.
- Carteira funcional: regra por estado; por ora o hub trata como documento oficial de rede, a confirmar.
- Holerite de Servidor e Professor da rede particular: pode não haver PDF oficial. Confirmar.
