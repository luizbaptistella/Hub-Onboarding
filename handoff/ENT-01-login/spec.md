# ENT-01 · Login

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.
> **Em revisão (2026-11-09).** Login com CPF ou e-mail e senha. Inclui os estados de erro nos campos, credenciais inválidas e conta encerrada. Desenhada no Figma; DS aplicado.

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `ENT-01` |
| Raia | Acesso e recuperação de senha |
| Figma | [`1620:26870`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1620-26870) (arquivo `apbNVzymCikALAJtrz0Zjp`) |
| Status | Desenhada no Figma, com o DS aplicado |
| Marcação | 9 variantes em [telas/](telas/) ([tela.js](tela.js)) · gerador `build-tools/acesso/gen-ENT-01.html` |

## Objetivo

Entrar com CPF ou e-mail e senha, recuperar a senha ou começar um cadastro novo.

## Componentes

9 componentes do DS, 105 instâncias, mais 6 peças fora do DS. Todos são renderizados pelo bundle real do DS (`ellena-hub/ds/bundle.js`). Lista para máquina, com props, opções e estados: [components.json](components.json). Documentação de cada componente no artefato do DS (Palmeiras · Onboarding), em `project/components/<Nome>/README.md`.

| Componente | Instâncias | JSX (exemplo) | Varia entre variantes | Observação |
|---|---|---|---|---|
| `AppHeader` | 6 | `<AppHeader back={false} title="Login" language={{ defaultValue: "pt-BR" }} help={false} />` | — | — |
| `PageHeading` | 9 | `<PageHeading title="Faça seu login" subtitle="Faça seu login para começar ou cadastre-se." tone="brand" />` | — | No app, use o padrão de focusOnMount e documentTitle. No hub ficam desligados para não roubar o foco do iframe. |
| `TextField` | 18 | `<TextField label="Número do seu CPF ou E-Mail" name="identificador" placeholder="000.000.000-00" autoComplete="username" inputMode="text" value="" onChange={() => {}} />` | autoComplete, className, error, inputMode, label, name, placeholder, preset, value | — |
| `TextLink` | 9 | `<TextLink variant="standalone" href="../REC-01-recuperar-senha/telas/celular-vazio/screen.html">Esqueceu sua senha?</TextLink>` | — | — |
| `Button` | 18 | `<Button variant="primary" type="submit">Entrar</Button>` | children, type, variant | — |
| `DividerText` | 9 | `<DividerText>ou entrar com:</DividerText>` | children | — |
| `SocialButton` | 27 | `<SocialButton provider="google" layout="icon" intent="signin" type="button" loading={false} onClick={() => {}} />` | loading, provider | — |
| `LegalFooter` | 6 | `<LegalFooter className="est-legal">© 2026 Ellena. Todos os direitos reservados.</LegalFooter>` | — | — |
| `Alert` | 3 | `<Alert tone="danger" title="Credenciais inválidas">Confira seu CPF, e-mail ou senha e tente novamente.</Alert>` | children, title, tone | — |

Peças fora do DS (só implementadas ou propostas para o DS):

| Peça | Observação |
|---|---|
| Barra de status do celular | Mock do sistema operacional (hora, sinal, Wi-Fi, bateria). Não implementar. |
| Marca do Palmeiras | Escudo com a estrela sobre um círculo branco (assets logo-palmeiras.png e logo-palmeiras-bg-ellipse.svg do DS, grupo Logos). O DS não tem um componente de marca. |
| Cabeçalho do fluxo desktop | Seta de voltar, título e etapa do cadastro, progresso e seletor de idioma da versão desktop. Layout fora do DS (proposta). |
| Progresso do cadastro (desktop) | Quatro traços da etapa, 48 px no atual e 32 px nos demais, sem valor de texto. O ProgressBar do DS não tem essa proporção. Proposta para o DS. |
| Seletor de idioma (desktop) | Bandeira, PT-BR e chevron em pílula, na versão desktop. Fora do DS (proposta). |
| Painel institucional (desktop) | Foto da camisa com o escudo e a chamada "Onde quer que vá, estamos juntos." na coluna direita, 805 px. Layout de página, fora do DS. |

## Variantes

Gerado do mapa do hub (`handoff/flow.json`).

| # | Variante | Figma | Arquivo |
|---|---|---|---|
| 1 | Padrão | [`1620:26870`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1620-26870) | [telas/padrao](telas/padrao/screen.html) |
| 2 | Preenchido | [`1620:26928`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1620-26928) | [telas/preenchido](telas/preenchido/screen.html) |
| 3 | Erro nos campos (sem Figma) | sem Figma | [telas/erro-campos](telas/erro-campos/screen.html) |
| 4 | Credenciais inválidas | [`1845:54220`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1845-54220) | [telas/credenciais-invalidas](telas/credenciais-invalidas/screen.html) |
| 5 | Conta encerrada (sem Figma) | sem Figma | [telas/conta-encerrada](telas/conta-encerrada/screen.html) |
| 6 | Abrindo o login do Google (sem Figma) | sem Figma | [telas/social-abrindo](telas/social-abrindo/screen.html) |
| 7 | Desktop · Padrão | [`1666:34106`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1666-34106) | [telas/desktop-padrao](telas/desktop-padrao/screen.html) |
| 8 | Desktop · Preenchido | [`1666:34153`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1666-34153) | [telas/desktop-preenchido](telas/desktop-preenchido/screen.html) |
| 9 | Desktop · Credenciais inválidas | [`1889:57270`](https://www.figma.com/design/apbNVzymCikALAJtrz0Zjp/?node-id=1889-57270) | [telas/desktop-credenciais-invalidas](telas/desktop-credenciais-invalidas/screen.html) |

## Comportamento

- O campo de acesso detecta o tipo: enquanto houver só dígitos e pontuação de CPF, aplica a máscara 000.000.000-00 e valida os dígitos verificadores; com "@" ou letras, vira e-mail, sem máscara, validado pelo formato.
- Entrar fica sempre ativo e valida ao enviar (regra do DS). O foco vai para o primeiro campo com erro e nada é enviado. Erros: CPF ou e-mail inválido (texto do DS) e "Informe sua senha.".
- Campos válidos: abre o carregamento (ENT-02). Se o servidor rejeitar, o login volta com o aviso "Credenciais inválidas" no topo, os dois campos em vermelho e o texto do erro só no aviso (o texto do campo fica oculto na tela e disponível ao leitor de tela). No protótipo, a senha `errada` simula a rejeição.
- Conta encerrada: quando se chega de AREA-04, aparece o aviso informativo "Sua conta foi encerrada." (`?encerrada=1`). Ele some ao digitar.
- Esqueceu sua senha? abre REC-01. Criar cadastro abre CAD-01.
- Google, Apple e Microsoft: o botão mostra o carregamento ("Abrindo…") e abre o login do provedor, que é uma tela externa, fora do hub (DEC-08). Volta com um de três resultados: entra (ENT-02), conta sem cadastro (ENT-03) ou erro do provedor (ENT-04). No protótipo: Google entra, Apple não tem cadastro, Microsoft falha.
- O seletor de idioma do cabeçalho (PT-BR, ES, EN) vem do DS; a troca de textos entre idiomas não está definida para esta tela.

## Entradas e saídas

Gerado do mapa do hub (`handoff/flow.json`). Decisões (DEC-…) são avaliações da própria tela, sem tela própria.

**Entradas (de onde se chega)**

| De | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| CAD-01 | Cadastro · Dados pessoais | Voltar | Voltar | — |
| BIO-05 | Bloqueio · 3 tentativas | Sair e continuar depois | Sair do fluxo | — |
| BIO-06 | Erro com suporte | Sair e continuar depois | Sair do fluxo | — |
| AREA-01 | Meu cadastro | Menu › Sair | Sair do fluxo | — |
| FAM-16 | Convite · entrada pelo link (sem conta) | Já tenho conta | Caminho alternativo | — |
| AREA-04 | Encerrar conta | Encerrar conta | Caminho principal | Senha preenchida; o login mostra o aviso de conta encerrada |
| DOC-15 | Sessão expirada no documento | Entrar | Sair do fluxo | Volta para esta etapa depois do login |
| DOC-25 | Bloqueio por tentativas no documento | Sair e continuar depois | Sair do fluxo | Dados e documentos enviados ficam salvos |
| FAM-18 | Convite indisponível (expirado, cancelado ou já usado) | Entrar na minha conta | Caminho principal | — |
| ENT-00 | Splash | Cerca de 2 s | Automática (timer) | Ao abrir o app |
| ENT-01 | Login | Preencheu corretamente? Não · erro no campo | Erro ou nova tentativa | CPF ou e-mail malformado, ou senha vazia |
| ENT-02 | Carregando login | Credenciais aceitas? Não · credenciais inválidas | Erro ou nova tentativa | Aviso no topo e campos em vermelho |
| ENT-03 | Login social · conta sem cadastro | Entrar com CPF ou e-mail, ou Voltar | Caminho alternativo | — |
| ENT-04 | Login social · erro do provedor | Tentar novamente ou Voltar | Erro ou nova tentativa | — |
| REC-01 | Recuperar senha | Voltar | Voltar | — |
| REC-09 | Solicitação enviada | Voltar ao login | Caminho principal | — |
| REC-02 | Código por SMS (recuperação) | Voltar ao login | Sair do fluxo | Só no bloqueio por tentativas |
| REC-04 | Código por e-mail (recuperação) | Voltar ao login | Sair do fluxo | Só no bloqueio por tentativas |
| REC-06 | Nova senha | Voltar | Voltar | O código já foi usado: não volta a REC-04 |
| REC-07 | Senha alterada com sucesso | Ir para o login | Caminho principal | Sem login automático |

**Saídas (para onde se vai)**

| Para | Tela | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| ENT-02 | Carregando login | Entrar → Preencheu corretamente? Sim | Caminho principal | CPF ou e-mail válido e senha preenchida |
| ENT-01 | Login | Entrar → Preencheu corretamente? Não · erro no campo | Erro ou nova tentativa | CPF ou e-mail malformado, ou senha vazia |
| CAD-01 | Cadastro · Dados pessoais | Criar cadastro | Caminho principal | — |
| REC-01 | Recuperar senha | Esqueceu sua senha? | Caminho alternativo | — |
| ENT-02 | Carregando login | Entrar com Google, Apple ou Microsoft → Login social concluído? Sim | Caminho principal | Provedor autenticou e a conta tem cadastro |
| ENT-03 | Login social · conta sem cadastro | Entrar com Google, Apple ou Microsoft → Login social concluído? Não · conta sem cadastro | Caminho alternativo | Autenticou, mas não há cadastro ligado a essa conta |
| ENT-04 | Login social · erro do provedor | Entrar com Google, Apple ou Microsoft → Login social concluído? Não · cancelado ou erro do provedor | Erro ou nova tentativa | Pessoa cancelou ou o serviço não respondeu |

**Desktop (variantes -D)**

Ligações da versão desktop. A marcação fica em `telas/desktop-*` desta pasta.

| De | Para | Gatilho | Tipo | Condição |
|---|---|---|---|---|
| CAD-01-D | ENT-01-D | Voltar | Voltar | — |
| ENT-01-D | CAD-01-D | Criar cadastro | Caminho principal | — |

## Pendências

- **Login social:** as telas ENT-03 e ENT-04 são propostas sem Figma. A tela de consentimento do provedor é externa e não está desenhada aqui. Falta definir se a conta social vincula a um cadastro existente pelo e-mail.
- **Conta não encontrada, bloqueio por tentativas e senha expirada:** o Figma só desenha "Credenciais inválidas". Definir se há limite de tentativas e o que acontece depois dele.
- Os textos de erro de CPF e e-mail são os do DS (provisórios, ver DESIGN-SYSTEM.md).
- O Figma usa o título "Login" pequeno no cabeçalho, sem seta de voltar; o DS aplica `AppHeader` com `back={false}`.
- O botão do Google, Apple e Microsoft usa o layout só com ícone (`layout="icon"`), marcado como depreciado no DS. O padrão do DS é largura total com texto.

## Critérios de aceite

- Com CPF ou e-mail inválido, ou senha vazia, mostra o erro no campo e não navega.
- Com campos válidos, abre ENT-02; com senha `errada`, volta com "Credenciais inválidas".
- Esqueceu sua senha? abre REC-01; Criar cadastro abre CAD-01.
- O aviso de credenciais inválidas e o de conta encerrada nunca aparecem juntos.
