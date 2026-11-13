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
3. **Comprovação por público.** Seis ramos, cada um com o próprio comprovante. O upload aceita só PDF oficial, baixado das plataformas do governo. O QR Code é o do próprio documento, e é ele que permite validar.
4. **Validação.** Validação automática nas bases oficiais; se não aprova, análise manual na fila de conferência do backoffice. Os status são os mesmos para todos os tipos: aprovado, não aprovado, falhou e expirado.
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
                        └─ Não ─► ◇ Erro de conexão?
                                     ├─ Sim ─► Erro de conexão
                                     └─ Não ─► Erro inesperado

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
  V -- Não --> CX{Erro de conexão?}
  CX -- Sim --> E1[Erro de conexão]
  CX -- Não --> E2[Erro inesperado]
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

### 6.1 Decididas pelo produto (2026-11-12)
1. **Entrada:** no Palmeiras, benefícios é a etapa 4, depois da biometria (BIO-07). O fluxo também abre direto pela API (`POST /v1/journeys`, com `originUrl` e `returnUrl`). No fim, entrando pela API a pessoa volta ao `returnUrl` (pode mudar por tipo de ingresso); entrando pelo onboarding, vai para a área do cliente (AREA-01).
2. **Duas aprovações:** "Sua solicitação foi aprovada" fecha a validação cadastral e leva à escolha entre ingresso inteira (termina o fluxo) e meia-entrada. "Meia-entrada já validada!" é para quem já tem o benefício aprovado e dentro da validade: a API responde `APPROVED` direto, sem jornada nova, e as telas levam a "Cadastro Concluído!".
3. **20 segundos:** passou disso, a pessoa fica em "Avaliando… Mantenha essa página aberta" até o resultado aparecer ali. O resultado também vai por e-mail, SMS e webhook ao cliente.
4. **"Aprovado?":** validação automática nas bases oficiais. Se não aprova, vai para análise manual, feita por pessoas na fila de conferência do backoffice. "Enviado para análise? Não" é reprovação, e a pessoa vê o motivo para corrigir e tentar de novo. Status: aprovado, não aprovado, falhou, expirado.
5. **Selfie:** a tela da carteirinha física com selfie entrou por engano e saiu.
6. **Professor, Servidor e Aposentado:** declaração da escola e CTPS não são aceitas por enquanto; o QR Code é o do próprio documento, e documento sem QR Code não é válido; o CNDB terá tutorial próprio, e cada documento terá o seu.
7. **Públicos:** Idoso é automático pela idade, sem documento. Aposentado: só INSS. Crianças, CadÚnico e BPC ficam fora desta fase.
8. **Upload:** só PDF oficial (baixado das plataformas do governo); sem foto nem imagem da galeria.
9. **Cabeçalho e botões:** progresso "4 de 4"; botões sempre ativos, validando ao enviar com erro em cada campo (se algum precisar ficar desativado, `aria-disabled` e um texto explica o que falta).
10. **Canal do resultado:** e-mail e SMS em todas as situações.

### 6.2 Ainda em aberto
1. **Caminhos de foto:** com "só PDF oficial", "Tirar foto do documento", a câmera do documento (BEN-16), a conferência da foto (BEN-18) e os tutoriais de foto (carteirinha, laudo, carteira funcional, holerite) saem? E a câmera fica só para o QR Code? O hub mantém esses caminhos até a resposta.
2. **Sequência do estudante:** `31726 → 32379 → 32119 → 32404` leva do QR Code direto ao upload do PDF? O passo a passo da digital (`32421`) continua? O hub mantém a foto da carteirinha depois do QR (DEC-15 "Sim").
3. **Rótulos de "Aprovado?":** no Figma "Reprovada" leva à falha do documento estudantil e "Aprovada" leva a "Enviado para análise?"; pela regra do produto, seria o contrário (se aprova, não precisa de análise; se não aprova, vai para análise manual). As etiquetas estão trocadas?
4. **Onde termina o fluxo de validação:** BEN-23 ("Entendi"), BEN-24 ("Tentar novamente" e "Continuar") e BEN-26 não têm saída desenhada. O fluxo de envio também não chega a "Cadastro Concluído!" (só as meia-entradas já validadas chegam).
5. **BIO-07:** o destino hoje é AREA-01 (provisório). Trocar para benefícios mexe na tela e na spec de BIO-07, que são de outra raia.
6. **Textos propostos pelo hub** (PDF oficial, "e SMS", CNDB, subtítulos das categorias, rótulos "Rede de ensino") precisam de validação do design.
7. **Saídas sem conector no Figma:** "Direcionamento direto? → Sim", "Possui solicitação? → Não" e "Cadastro concluído? → Não"; entrada de BEN-01 e de BEN-02 desde BIO-07; "Benefício disponível" sem entrada.

### 6.3 Conteúdo e Figma
8. Nomes de frame trocados (PCD-02, Professor-02, IDJovem-02, "Servidor público" para aposentado, "sms-otp-template").
9. Cabeçalhos "Validação de Identidade", "Validação de Professor" e "Validação facial" em telas de benefício; 3 de 4 segmentos de progresso no Figma contra "4 de 4" do produto.
10. Nas telas "já validada", o rótulo do conector não bate com o público do banner em três casos: `32685` (conector Professor, banner PCD), `32716` (conector ID Jovem, banner "Professor") e `32747` (conector PCD, banner ID Jovem).
11. Placeholders visuais (a validada `32747` usa um print colado), passo "01" repetido, valores de exemplo em campos ("000000" na matrícula) e "[Tipo de Benefício]" sem preencher no SMS.
12. A tela "Recebemos seus dados cadastrais!" (`32569`) mostra as quatro etapas concluídas, o que faz sentido depois do envio; o rodapé ainda diz "Redirecionando para a captura de documentos de identidade...".
13. Os textos do Figma que falam em "foto" e "galeria" no upload (`32404`, `34653`, `32268`) contradizem o PDF oficial.

## 7. Costura de erros e resultados (proposta do hub, 2026-11-12)

O Figma tem erros que se repetem com textos e cabeçalhos diferentes, e resultados que não se encaixam. A regra abaixo organiza tudo por **de onde o problema vem**. Cada tipo tem uma tela e um destino só.

**Princípio:** uma falha de captura se resolve tentando de novo no mesmo passo, sem perder o que já foi feito. Uma decisão do backend (reprovação, análise, expiração) não é retentável na mesma tela: a pessoa corrige o comprovante ou espera.

| Origem | O que aconteceu | Tela | Destino | Retenta? |
|---|---|---|---|---|
| Câmera (QR) | QR Code não lido | BEN-17 `sem-qr` | a própria câmera | sim, local |
| Câmera ou upload | sem conexão | BEN-17 `sem-rede` / BEN-26 `conexao` | o passo de envio | sim, mantém o arquivo |
| Upload | arquivo não é PDF oficial | BEN-20 `erro-arquivo` (no campo) | o próprio campo | sim, outro arquivo |
| Sistema | erro inesperado | BEN-26 `inesperado` | o passo de envio | sim |
| Validação | status "falhou" (API) | BEN-26 `falhou` | refazer a validação | sim |
| Backend | reprovado (QR não identificado, nítidez, documento ilegível...) | BEN-24 | escolha da categoria (hoje) | sim, com correção |
| Backend | benefício expirado | BEN-30 (proposta) | escolha da categoria | sim, novo comprovante |
| Backend | em análise manual | BEN-23 `pos-captura` | fim (e-mail e SMS) | não |
| Backend | já existe validação em andamento | BEN-23 `ja-em-andamento` | fim (e-mail e SMS) | não |
| Consulta | benefício em análise | BEN-23 `consulta` | fim | não |
| Consulta | benefício reprovado | BEN-24 `consulta` | escolha da categoria | sim |

**Consequências desta regra:**
- O erro de QR no Figma (`Não → status-reprovado-1-motivo`) era uma reprovação do backend, mas o momento em que aparece é o da câmera. Pela regra, a câmera só retenta; a reprovação por "QR Code não identificado" vem depois do envio (DEC-15 e DEC-19).
- As telas `.Guide/Connection-error` e `.Guide/Unexpected-error` têm cabeçalho "Validação facial" (herdado da biometria). Viram BEN-26 com cabeçalho de benefício.
- O erro de conexão do Figma diz "sua validação foi reprovada", o que contradiz o título. Virou "Verifique sua internet". Erro não é reprovação.
- O "Falha na validação do documento estudantil" é a mesma coisa que o "benefício não validado": ambos são reprovação do backend, por isso ficam em BEN-24 (variante de motivos).
- "Sua solicitação foi aprovada" e "Meia-entrada já validada" não são o mesmo estado: o primeiro fecha a validação cadastral, o segundo é um benefício que já estava válido (API `APPROVED`).

**Em aberto, ligado a esta costura:**
1. "Tentar novamente" após reprovação volta à categoria; o correto é voltar ao mesmo comprovante. O protótipo precisa guardar a categoria escolhida.
2. Como saber que o PDF é oficial? Hoje o hub só checa tipo e tamanho. A validação real (origem, assinatura, QR do documento) é do backend, e a tela de recusa precisa diferenciar "não é PDF" de "PDF não é oficial".
3. A validação falhou (`falhou`) não tem caminho desenhado; por ora fica na tela de falha de sistema.
