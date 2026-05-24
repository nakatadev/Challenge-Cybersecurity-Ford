# Entrega de Cybersecurity

## Objetivo

A seguranca da Ford Conecta foi desenhada como uma camada transversal entre app mobile, Cockpit da Concessionaria, APIs REST, banco PostgreSQL e motor de Machine Learning. O foco e proteger dados pessoais, VIN, leads, historico de manutencao, predicoes e acoes comerciais.

## 1. Seguranca de entrada e validacao de dados - 20 pontos

Todas as entradas vindas do app, cockpit, integracoes e jobs de ML devem passar por validacao de schema antes de chegar aos servicos de negocio.

Controles definidos:

- Campos `marca`, `modelo`, `versao`, `vin`, `email`, `telefone`, `documento`, `perfilCliente` e datas possuem formato e tamanho maximo.
- Parametros de busca sao normalizados: espacos extras removidos, letras padronizadas e filtros convertidos para tipos esperados.
- SQL Injection e prevenido com queries parametrizadas/ORM, sem concatenar strings em comandos SQL.
- XSS e prevenido com escape de saida no front-end e bloqueio de HTML em campos textuais de cadastro.
- Command injection e evitado proibindo execucao de comandos do sistema a partir de entradas de usuario.
- Payload flooding e reduzido com limite de tamanho por requisicao e rate limiting por usuario/IP.
- Erros sao tratados com mensagens genericas para o cliente e detalhes somente em logs internos sanitizados.

Padroes minimos:

| Campo | Regra |
| --- | --- |
| VIN | 17 caracteres alfanumericos, sem I, O ou Q |
| Marca | texto entre 2 e 40 caracteres |
| Modelo | texto entre 1 e 60 caracteres |
| Versao | texto entre 1 e 80 caracteres |
| Email | formato de email, maximo 120 caracteres |
| Telefone | formato E.164 ou nacional normalizado |
| Observacoes | maximo 500 caracteres, sem HTML |

## 2. Autenticacao e autorizacao - 20 pontos

A autenticacao usa JWT assinado com chave forte. O access token tem vida curta e o refresh token possui renovacao controlada.

Regras:

- Access token com expiracao de 15 minutos.
- Refresh token com expiracao maxima de 7 dias.
- Rotacao de refresh token a cada renovacao.
- Bloqueio de refresh token antigo depois do uso.
- Senhas armazenadas com hash forte e salt.
- MFA recomendado para administradores.

RBAC:

| Papel | Permissoes |
| --- | --- |
| usuario | consultar os proprios dados, agendamentos e ofertas |
| analista | consultar leads, visualizar clientes da concessionaria e registrar acoes comerciais |
| administrador | gerenciar usuarios, papeis, configuracoes, integracoes e politicas |

## 3. Protecao de APIs e servicos - 20 pontos

As APIs devem aceitar trafego externo apenas por HTTPS com TLS 1.2 ou superior.

Controles definidos:

- CORS restrito aos dominios oficiais do app e cockpit.
- Rate limiting por IP, usuario autenticado e endpoint sensivel.
- Throttling maior para login, predicao e consultas massivas.
- Headers de seguranca: `Strict-Transport-Security`, `X-Content-Type-Options`, `Content-Security-Policy` e `Referrer-Policy`.
- Assinatura HMAC para payloads criticos entre servicos.
- Rejeicao de requests sem `Content-Type` esperado.

Endpoints sensiveis, como login, criacao de leads, predicao e exportacao de dados, exigem logs de auditoria.

## 4. Seguranca de dados e privacidade - 25 pontos

Dados pessoais, historico de manutencao, leads e identificadores de veiculo sao tratados como dados sensiveis.

Controles definidos:

- Criptografia em repouso para banco, backups e arquivos exportados.
- Pseudonimizacao de dados pessoais antes de treinar modelos de ML.
- Minimizacao de dados em dashboards: mostrar apenas o necessario para a acao de negocio.
- Retencao com descarte ou anonimizacao de registros antigos.
- Proibicao de dados sensiveis em logs, dumps, prints e endpoints nao documentados.

Politica resumida:

| Dado | Retencao | Acao apos prazo |
| --- | --- | --- |
| Logs de aplicacao | 180 dias | descarte seguro |
| Auditoria critica | 5 anos | arquivamento criptografado |
| Leads inativos | 24 meses | anonimizacao |
| Dados de ML | enquanto houver finalidade | pseudonimizacao ou descarte |

## 5. Monitoramento, logs e auditoria - 15 pontos

Os logs sao estruturados em JSON, com identificador de correlacao, usuario, papel, endpoint, resultado e timestamp.

Nao registrar:

- senha;
- token JWT ou refresh token;
- CPF/documento completo;
- telefone completo;
- payload completo de cliente;
- chaves, segredos ou strings de conexao.

Eventos monitorados:

- cinco ou mais falhas de login em dez minutos;
- tentativa de acesso a rota sem permissao;
- consulta massiva de clientes;
- criacao ou alteracao de papel de usuario;
- alteracao de configuracao de seguranca;
- chamada anormal ao endpoint de predicao.

## Evidencias sugeridas

- Contrato OpenAPI com `bearerAuth` e respostas de erro padronizadas.
- Tabela de RBAC.
- `.env.example` sem segredos reais.
- Documento de logs e auditoria.
- Politica de retencao e privacidade.
- Prints dos arquivos em `src/security/` e `src/routes/`, conforme o guia `docs/cybersecurity/evidencias-codigo.md`.
