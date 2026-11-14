# Pendências · Ellena Hub

Lista do que ainda falta para o hub funcionar do jeito que o time quer. Atualizada em 2026-11-13 (varredura completa do handoff, da app, do MCP e do git).
Quando algo for resolvido, marque com `[x]` e registre a data ao lado. Não apague itens concluídos: eles mostram o histórico.

Como a varredura foi feita: `handoff/INDEX.md`, `handoff/flow.json`, `handoff/mapeamento-beneficio.md`, a seção "Lacunas e perguntas" de cada `spec.md`, `git` (branches, worktrees, remotes) e os testes. Os itens sem data foram confirmados por leitura de arquivo; os que dependem de painel externo (Render, GitHub) são o que o time precisa conferir na tela.

Testes rodados em 2026-11-13: `app` 61/61 e `mcp-server` 8/8, sem falhas.

---

## 1. Deploy e infraestrutura (Render)

- [ ] **Apontar o serviço `ellena-hub` para `ellena-ai/ellena-product-hub`, branch `main`.** Hoje o Render ainda puxa `luizbaptistella/Hub-Onboarding`. Bloqueado: o app do Render não tem acesso ao repositório na organização `ellena-ai`. Quem resolve é um **dono ou admin** da organização em `github.com/organizations/ellena-ai/settings/installations` → Render → Configure → marcar `ellena-product-hub`.
- [ ] **Confirmar o deploy e a aba Em validação** depois de apontar o repositório. Deve listar os PRs abertos em `ellena-ai/ellena-product-hub`.
- [ ] **Confirmar que o `GITHUB_TOKEN` está ativo.** O token fine-grained `ellena-hub-render` foi criado e aguardava aprovação da organização. Sem aprovação, a aba Em validação e as propostas do modo de edição não funcionam. Caminho: *Settings → Personal access tokens → Pending requests* (admin da organização).
- [ ] **Avaliar o plano gratuito do Render.** A instância gratuita dorme sem uso e pode atrasar requisições em 50 segundos ou mais.
- [x] Variáveis `GITHUB_REPO`, `GITHUB_TOKEN`, `APP_PASSWORD` e `MCP_TOKEN` configuradas no Render. Login funcionando em 2026-11-13.
- [x] `MCP_TOKEN` trocado por um valor novo, gerado só para este serviço (não reaproveitar token de outro projeto).
- [x] Deploy inicial concluído com sucesso (2026-11-13), rodando o commit antigo do repositório antigo.

## 2. Repositórios, branches e código

- [x] PR #2 mesclado na `main` do `ellena-ai/ellena-product-hub` (commit `5fd0f88`, squash), em 2026-11-13.
- [x] Testes ajustados ao handoff atual. Confirmados na varredura de 2026-11-13: `app` 61/61 e `mcp-server` 8/8.
- [ ] **Apagar a branch `feat/ds-backoffice-aba`** (local e `ellena/feat/ds-backoffice-aba`). Confirmado: a árvore dela é idêntica à `ellena/main` (`git diff ellena/main HEAD` vazio); o commit não é ancestral só porque a PR foi mesclada por squash. Falta a decisão do time para apagar, pela regra *Automatically delete head branches*. O que se perde ao apagar: nenhum conteúdo; os 7 SHAs individuais (72ff2ca a 1b8819e) e a sequência de commits. O Histórico do hub passa a mostrar um item só (o squash `5fd0f88`). Só a cópia local some do reflog; o remoto `ellena/feat/ds-backoffice-aba` continua em `1b8819e` até ser apagado também.
- [ ] **Limpar as worktrees antigas:** `.claude/worktrees/competent-kilby-156a63` (branch `claude/competent-kilby-156a63`, 4 commits à frente da `main`) e a worktree de `feat/ds-backoffice` na pasta de scratchpad da sessão. Conferir se o conteúdo já está na `main` e remover com `git worktree remove`.
- [ ] **Revisar as branches locais e remotas antigas.** Já são ancestrais da `main` e podem ser apagadas: `edicao-manual`, `feat/ben-meia-entrada`, `feat/versionamento-telas`. Não são ancestrais, mas podem ter sido mescladas por squash (conferir no GitHub antes de apagar): `chore/repo-ellena`, `feat/aba-telas`, `feat/area-01-lista-compacta`, `feat/ds-backoffice`, `feat/fluxograma-voltar`, `fix/marcacao-css`.
- [x] **Levar `memory.md` e `pendencias.md` para o repositório por PR** (decidido em 2026-11-13). Branch `chore/pendencias-e-memoria`, a partir da `ellena/main`. Falta o merge.
- [ ] **Corrigir os 23 arquivos de `handoff/` com links absolutos `file:///Users/...`** (13 pastas: REC-01, REC-02, REC-04, REC-06, REC-08, ENT-01, ENT-03, ENT-04, BEN-06, BEN-15, BEN-18, BEN-19, BEN-21). Eles só funcionam na máquina de quem gerou. Trocar por caminhos relativos. Como o `handoff/` é gerado, a correção tem de entrar na fonte do gerador, senão volta na próxima regeneração.
- [ ] **Decidir o destino do `origin` antigo** (`luizbaptistella/Hub-Onboarding`): arquivar, apagar ou manter só como espelho.
- [ ] **Documentar ou trazer para o repositório o gerador do handoff** (`../build-tools/build.py`, com `flowdata.py`, `specdata.py` e `compdata.py`). Hoje ele fica fora do repo, e a próxima regeneração pode sobrescrever edições feitas à mão.
- [ ] **Conferir se o bundle do DS no hub está atualizado.** `ds/bundle.js` e `ds/bundle.css` são de 2026-11-05. Não verifiquei contra o artefato atual do DS Palmeiras · Onboarding (leitura pelo Artifact tool). `design-system-backoffice/bundle.js` é de 2026-11-13.

## 3. Handoff: consistência dos dados

Os itens desta seção saem de cruzar `INDEX.md`, `flow.json` e as pastas de tela. A fonte correta é o gerador (seção 2), e não a edição à mão.

- [ ] **15 pastas de tela sem `components.json`** (o hub mostra componentes vazios para elas, e o MCP `hub_get_screen_components` não responde):
  - Acesso e cadastro: `CAD-09-primeiro-acesso-criar-senha` (o próprio spec diz "marcação ainda não gerada a partir do Figma"), `CAD-10-criacao-de-senha`.
  - Familiares: `FAM-15-codigo-do-contato-do-familiar`, `FAM-18-convite-indisponivel`, `FAM-19-cancelar-convite`, `FAM-20-erro-ao-carregar-familiares`.
  - FAM-G2 (9 pastas): `captura-do-documento`, `captura-do-verso`, `cin-captura-frente`, `cin-captura-verso`, `cin-tutorial-frente`, `confirmacao-da-frente`, `confirmacao-do-verso`, `preparacao-do-cadastro`, `selecao-do-documento`.
- [ ] **Status divergente entre `INDEX.md` e `flow.json` em 25 telas.** Para decidir qual está certo, ver a tela no Figma ou com o produto.
  - DOC-47 a DOC-55 e DOC-56 a DOC-67 (21 telas): `flow.json` diz `proposta`; o `INDEX` diz "Desenhada no hub".
  - FAM-15, FAM-18 e FAM-19: `flow.json` diz `sem-figma`; o `INDEX` diz "Aprovada". FAM-20: `flow.json` diz `sem-figma`; o `INDEX` diz "Proposta, a validar".
- [ ] **Códigos FAM-G2 repetidos no `INDEX.md`.** As 9 linhas usam o mesmo código `FAM-G2`, e o `flow.json` tem códigos próprios (`FAM-G2-0` a `FAM-G2-5`, `FAM-G2-CIN-1` a `FAM-G2-CIN-3`, e `FAM-G2-1` reaproveitando a BIO-01). O status também não bate: `FAM-G2-1` é "desenhada" no `flow.json` e "Substituída pela BIO-01" no `INDEX`; `FAM-G2-2` é "sem-figma" no `flow.json` e "Aprovada" no `INDEX`. Os códigos precisam ser únicos antes de o MCP e a aba Histórico apontarem para a tela certa.
- [ ] **Telas com Figma defasado:** DOC-47 a DOC-55 (node do Figma não bate mais com a implementação do hub). Atualizar o Figma ou registrar que o hub é a referência.
- [ ] **Lacunas do fluxo ainda sem tela:** `E1004` (DEC-10, "sem conector no Figma"), `E1031` (BEN-05 para BEN-06, "Inserir código ID Jovem") e as saídas da seção 4 sem conector. São marcadas como "Lacuna (a desenhar)" no `flow.json`.
- [ ] **Texto de exemplo no FAM-13** (termo de responsabilidade de menor): `screen.html` e `spec.md` usam lorem ipsum. Texto final e versionamento em aberto (P6).
- [ ] **Pasta `handoff/componentes/` sem entrada no `INDEX.md`.** É o inventário de componentes do DS, então pode ser intencional. Confirmar e, se for, dizer isso no `README` do handoff.
- [ ] **Numeração com lacunas de propósito:** BEN-12 e BEN-14 foram retirados do benefício (ver `mapeamento-beneficio.md`, linha 3 e 174). Não é erro; registrado para ninguém procurar essas telas.

## 4. Benefício (BEN): pendências de produto

Fonte: `handoff/mapeamento-beneficio.md`, seção 6.2 (em aberto) e 6.3 (conteúdo e Figma).

- [ ] **Caminhos de foto:** "só PDF oficial" (decisão do produto) deixa em dúvida se "Tirar foto do documento", a câmera do documento (BEN-16), a conferência da foto (BEN-18) e os tutoriais de foto saem. O hub mantém tudo até a resposta.
- [ ] **Sequência do estudante:** `31726 → 32379 → 32119 → 32404` leva do QR Code direto ao upload do PDF? O passo a passo da carteirinha digital (BEN-04) continua? O hub mantém a foto da carteirinha depois do QR (DEC-15).
- [ ] **Rótulos de "Aprovado?" possivelmente trocados:** no Figma, "Reprovada" leva à falha do documento estudantil e "Aprovada" leva a "Enviado para análise?". Pela regra do produto, seria o contrário. Confirmar com o produto.
- [ ] **Telas sem saída desenhada:** BEN-23 ("Entendi"), BEN-24 ("Tentar novamente" e "Continuar") e BEN-26 não têm destino no Figma. Em 2026-11-14 o hub passou a ligar, como proposta a confirmar com o produto: BEN-23 "Entendi" e "Continuar" e BEN-24 consulta "Continuar" saem para a área do cliente (AREA-01); a espera de BEN-23 (processando) termina, depois de 6 s, em Cadastro concluído (BEN-28; simulação `?res=aprovado|reprovado|analise`); BEN-24 "Veja como tirar uma boa foto" abre o tutorial da carteirinha; BEN-26 "Reportar problema" abre AJD-01. Confirmar também se o resultado aprovado depois da validação vai para BEN-28 ou para BEN-25 (hoje BEN-25 só vem da consulta e leva à escolha inteira ou meia).
- [ ] **Saída por `returnUrl` (DEC-23, Sim) e "Comprar inteira" (BEN-01):** não há tela nem destino. O fim da jornada pela API volta ao site do cliente (externo); "Comprar inteira" termina o fluxo. O hub só implementa o ramo do onboarding (BEN-28 para AREA-01). Definir a saída e, se for uma tela do hub, desenhá-la.
- [ ] **Etapa de QR nas fotos de professor, servidor e aposentado:** o Figma passa pela câmera do QR depois da foto (`35659`, `35680`, `35700`); o hub vai da conferência da foto direto para o envio, e o tutorial da CNDB abre direto o QR sem foto para OCR. Decidir se o QR vem depois da foto (e como pular quando o documento não tem QR, ver decisão 9).
- [ ] **Entrada pela biometria:** BIO-07 não navega para benefícios (a spec diz BEN-01, o `flow.json` diz DEC-09, e a tela é estática). Alinhar spec, mapa e tela de BIO-07 (outra raia).
- [ ] **Voltar e Ajuda do cabeçalho:** o Voltar volta uma tela no histórico do protótipo (sem histórico, por URL direta, não faz nada). A Ajuda (?) abre AJD-01, como proposta do hub; confirmar o destino da ajuda dentro do fluxo.
- [x] **Variantes antigas sem uso:** `BEN-26/telas/conexao`, `falhou` e `inesperado` e `BEN-18/telas/arquivo` foram removidas em 2026-11-14 (a decisão é uma só tela de falha, BEN-26 padrão). Se o `build-tools` ainda gera essas pastas, tirar da fonte do gerador.
- [ ] **Resultado simulado (`?res=`):** abrir qualquer tela BEN com `?res=falha|expirado|reprovado|um-motivo|estudantil|divergencias|analise|consulta-aprovada|aprovado` guarda o resultado na sessão da aba, e a espera da BEN-23 termina nele (`?res=` vazio limpa). É recurso do protótipo, não do produto.
- [ ] **AJD-01 é só marcação estática:** o Voltar e os botões não funcionam. A Ajuda (?) do cabeçalho e o "Reportar problema" da BEN-26 levam a ela e a pessoa não consegue sair pelo botão da própria tela (outra raia).
- [ ] **Telas de status sem Figma:** BEN-30 (benefício expirado) é proposta sem Figma. A API tem os status "expirado" e "falhou", e não há tela de "falhou" no Figma.
- [ ] **BIO-07 com destino provisório:** o destino hoje é AREA-01. Trocar para benefícios mexe na tela e na spec de BIO-07, que são de outra raia.
- [ ] **Textos propostos pelo hub** (PDF oficial, "e SMS", CNDB, subtítulos das categorias) precisam de validação do design.
- [ ] **Alvos de toque e componentes do DS:** Voltar e Ajuda do cabeçalho (40 px), Dropdown e campos (42 px), "Remover arquivo" do UploadArea (40 px) e os links do rodapé legal (25 px) ficam abaixo de 44 px; os links "Termos de Uso" e "Política de Privacidade" do `LegalFooter` apontam para `/termos-de-uso` e `/politica-de-privacidade`, que não existem no protótipo. A área de upload vazia (BEN-20) não tem chamada visível além do rótulo e da dica. Tudo isso é correção no artefato do DS.
- [ ] **Diferenças do Figma que dependem do DS** (a correção é no artefato do DS, não no hub): moldura da câmera (`open` é estreita e alta, a do Figma é quase tela cheia e a do QR é quadrada), botão de voltar e obturador visíveis nas câmeras, ícone de câmera no último passo dos tutoriais, título de 24 px e subtítulo cinza onde o Figma usa 20 px e subtítulo preto (BEN-18, 20, 21), tons de verde da marca (`#006437` no Figma, `#00522e` no tema), fundo de página `#f7f7f8` nas telas de resultado, ícone "?" ao lado dos rótulos dos campos (BEN-08, BEN-13) e "Pausar" no `RedirectCountdown` de BEN-22 e BEN-28.
- [ ] **Telas do Figma com tratamento diferente do hub (decidir qual vale):** BEN-28 é uma tela clara com o escudo no Figma e uma `StatusScreen` verde no hub; BEN-27 tem mascote por público (ilustrações ainda não exportadas); BEN-23 processando tem o mascote no Figma e o spinner no hub; BEN-05 usa linhas simples no Figma e cartões grandes com mascote no hub; BEN-07 tem rótulo visível no campo e o Figma só placeholder; BEN-15 tem 3 slides no Figma (laudo, carteira funcional e holerite) e 2 passos no hub.
- [ ] **Inconsistências no Figma do benefício** a corrigir ou confirmar: nomes de frame trocados (PCD-02, Professor-02, IDJovem-02, "Servidor público" para aposentado); cabeçalhos de biometria em telas de benefício; progresso "3 de 4" no Figma contra "4 de 4" do produto; rótulo do conector não bate com o banner em três telas "já validada" (`32685`, `32716`, `32747`); placeholders visuais (`32747` usa print colado); textos do upload que falam em "foto" e "galeria" (`32404`, `34653`, `32268`), contrariando o PDF oficial.

## 5. Lacunas e perguntas abertas, por área

Fonte: seção "Lacunas e perguntas" de cada `spec.md`. Ordem: o que bloqueia a implementação primeiro.

### Cadastro e acesso
- [ ] **CAD-10:** destino após a tela Carregando (o Figma não mostra; assumido DOC-01 ou DOC-02); duração do Carregando; no Figma, a senha `Verdao1914` aparece com o requisito de caractere especial marcado, mas não tem caractere especial (a variante calcula pela regra); campo de confirmação vazio no Figma, diferente da spec anterior; "Verdao" é apelido do Palmeiras e não está na lista de termos bloqueados; confirmar a regra "as 2 últimas senhas" com produto e servidor.
- [ ] **CAD-01:** formulário da aba Estrangeiro; destino do link Termos de Uso; textos de erro de CPF, data e e-mail são provisórios (só o do celular vem do Figma).
- [ ] **CAD-02:** botão Ajuda do cabeçalho sem ação; o texto diz 30 min de bloqueio, mas a implementação atual não conta o tempo.
- [ ] **CAD-04:** duração do toast não definida no Figma.
- [ ] **CAD-07:** busca de endereço pelo CEP não existe (cidade vem do estado, com lista de demonstração); estados de erro sem Figma; o node citado (`1619:11471`) é o mesmo de CAD-04, conferir o node certo.
- [ ] **CAD-09:** título da barra "Primeiro Acesso" diferente da tela seguinte, confirmar que é o desejado; marcação ainda não gerada (ver seção 3).
- [ ] **REC-01 / REC-08 / REC-09:** comprovação de identidade (documento, selfie) e canal de resposta para a recuperação da conta, ainda não definidos.

### Documento
- [ ] **DOC-01:** regras de formato e tamanho do upload.
- [ ] **Conferência dos dados lidos (DOC-47 a DOC-55):** ainda não definido se a leitura do documento mostra os dados antes do envio.

### Biometria
- [ ] **BIO-01:** ilustrações dos passos (hoje é placeholder).
- [ ] **BIO-02:** integração com o SDK de liveness e mensagens reais de reprovação.
- [ ] **BIO-04:** foto real (hoje é placeholder de imagem).
- [ ] **BIO-05:** no fim do bloqueio de 3 tentativas, o destino é BIO-06 (erro com suporte) ou volta para BIO-01? Produto precisa confirmar.
- [ ] **BIO-06:** telefone e e-mail do suporte, a definir pelo produto.
- [ ] **BIO-07:** confirmar se o timer de 10 s se mantém antes de benefícios (ver seção 4).

### Área logada, ajuda e notificações
- [ ] **AREA-01:** destinos dos atalhos; Privacidade e Senha no menu sem fluxo; banner Avanti oculto nesta fase.
- [ ] **AREA-02:** tocar em notificação de convite está definido (abre FAM-17); para as demais, em aberto. Falta marcar como lida e o estado vazio. Tela sem Figma.
- [ ] **AREA-03:** fluxos de alterar senha, verificação em duas etapas e sair dos outros aparelhos.
- [ ] **AREA-04:** tela de resultado do encerramento (hoje é o aviso no login).
- [ ] **AJD-01:** o protocolo é gerado no front só para a demonstração; no produto vem do backend.
- [ ] **AJD-02:** prazo de resposta a definir pelo atendimento.

### Familiares (FAM)
- [ ] **Regra de parentesco:** o texto de FAM-01 (cônjuge, filhos menores de 18, pais aposentados ou 60+) não bate com FAM-03, que também lista irmãos e avós. Definir a regra e alinhar as duas telas.
- [ ] **FAM-03:** "Voltar" sempre abre FAM-17, mesmo quando a pessoa veio de FAM-01.
- [ ] **FAM-09 (busca):** limite de consultas (P1): após a segunda espera de 30 min, a busca bloqueia; mascaramento de nome e CPF (P2), validar com produto; o Figma diz "Tente novamente mais tarde" e a spec §6 fala em mostrar o tempo de espera (`retry_after`), escolher um; SELF_LINK (422) não é tratado na implementação atual; confirmar com o backend se a checagem é feita pelo servidor ou pelo front.
- [ ] **FAM-10:** conta de convidado menor de idade não aparece como resultado (regra da spec), a tela não trata esse caso.
- [ ] **FAM-11:** limite de 3 reenvios por convite (P4), confirmar; e o caminho B exige OTP de cada contato (tela em FAM-15, ainda com estados pendentes).
- [ ] **FAM-12:** Receita indisponível (P11): confirmar se a tela tenta de novo sozinha antes do erro. Retenção de cadastros abandonados de 30 dias (P5), assumida também para validações da Receita; confirmar.
- [ ] **FAM-13:** texto final do termo e versionamento (P6), hoje lorem ipsum.
- [ ] **FAM-14:** ao cadastrar agora, o familiar recebe login e cria a senha no fim do cadastro (PENDENTE_SENHA até concluir). Confirmar o fluxo.
- [ ] **FAM-15 (código do contato):** premissas a validar: quem digita o código (titular, no próprio celular), ordem (e-mail primeiro, depois celular), bloqueio de 30 min copiado de CAD-02 (a spec não define), validade de 5 min e estado "Expirado", que não existe nas telas CAD e foi criado aqui.
- [ ] **FAM-16:** a entrada pelo link ainda não está na implementação atual; a tela aparece só pelo menu de cenários.
- [ ] **FAM-17:** convite expirado mantém o vínculo em PENDENTE_CONVITE até reenvio ou cancelamento (P8); na implementação atual, a aba Meus familiares da área logada só abre FAM-01 (troca para a lista quando há atividade não desenhada); cancelar convite (FAM-19) falta ligar na implementação; convidado com validação pendente pode aceitar o convite (confirmar); convites de vários titulares: assumido que a seção funciona como lista (confirmar).
- [ ] **FAM-18:** uma mensagem para os três casos (410 e 409 da spec §8.3 não se diferenciam). Se o produto quiser textos separados, a tela vira duas variantes.
- [ ] **FAM-19:** texto do corpo ("O convite para [Nome] vai ser cancelado…") e ordem dos botões em validação. Falta texto para o caso de convite já cancelado ou aceito por outro aparelho (409).
- [ ] **FAM-20:** tela de erro ao carregar familiares, proposta a validar.
- [ ] **FAM-G2 (captura do documento do familiar):** premissas a validar: textos em terceira pessoa (adaptados de BIO-01); três passos (o passo de roupa saiu; se o produto quiser de volta, a tela tem 4 passos); moldura do rosto `ScanFrame` 3:4, proporção minha porque o DS não define; botão de preenchimento de 3 s está em `ajustes-ds.css`, não no `Button` do DS, então a implementação precisa dela; imagens e mascote são placeholder.
- [ ] **FAM-G2 (confirmação do verso):** a captura facial do familiar ainda não foi desenhada (é o próximo passo depois do verso); verso de RG e CNH é conferido, diferente do CRNM (decisão de 2026-11-08); confirmar se o produto quer pular o verso para algum documento.

## 6. Acesso e ferramentas

- [ ] **Autorizar SSO no GitHub CLI para `ellena-ai`.** Sem isso, `gh` dá 403 em qualquer comando do repositório. Caminho: `gh auth refresh -h github.com -s repo` e confirmar o código no navegador. Alternativa: fazer PRs e merges pelo site.
- [ ] **Revisar quem tem acesso ao `ellena-product-hub`** (*Settings → Collaborators and teams*). Os arquivos de instrução ficam visíveis para quem tem leitura.

## 7. Validação (depois do deploy)

- [ ] **Conferir o hub em produção** depois do deploy com o código novo: telas BEN-01 a BEN-27, aba Backoffice do DS, histórico por tela e Em validação.
