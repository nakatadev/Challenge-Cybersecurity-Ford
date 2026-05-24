# Ford Conecta

Projeto da sprint do Challenge Ford FIAP 2026. A proposta da Ford Conecta e criar uma plataforma de retencao pos-venda para aumentar o VIN Share, conectando o Cockpit da Concessionaria, o App do Cliente, APIs REST, banco de dados e motor de Machine Learning.

## Integrantes

Rodrigo Nakata - 556417
Arthur Abonizio - 555506
Gabriel Padula - 554907

## Escopo da entrega de Cybersecurity

A camada de seguranca foi documentada como parte transversal da solucao. Ela cobre:

- validacao e normalizacao de entradas;
- sanitizacao contra SQL Injection, XSS, command injection e payloads malformados;
- autenticacao com JWT assinado, expiracao curta e renovacao controlada;
- autorizacao por papeis: usuario, analista e administrador;
- protecao de APIs com HTTPS/TLS 1.2+, CORS restrito, rate limiting e assinatura de payloads;
- criptografia e privacidade para dados pessoais, VIN, leads e historico de manutencao;
- logs estruturados sem dados sensiveis, monitoramento e trilha de auditoria.

## Documentos principais

- [Entrega de Cybersecurity](docs/cybersecurity/entrega-cybersecurity.md)
- [Controles tecnicos](docs/cybersecurity/controles-tecnicos.md)
- [Privacidade, retencao e descarte](docs/cybersecurity/privacidade-retencao.md)
- [Logs, monitoramento e auditoria](docs/cybersecurity/logs-monitoramento-auditoria.md)
- [Evidencias de codigo](docs/cybersecurity/evidencias-codigo.md)
- [Contrato OpenAPI das APIs](docs/api/openapi.yaml)

## Codigo implementado

Foi incluida uma API Node.js/Express em `src/` para demonstrar os controles pedidos na rubrica de Cybersecurity.

Principais pontos:

- `src/server.js`: headers de seguranca, CORS restrito, limite de payload e rotas protegidas.
- `src/security/validation.js`: validacao, normalizacao e sanitizacao de entradas.
- `src/security/auth.js`: JWT com expiracao e RBAC.
- `src/security/rateLimit.js`: rate limiting para login e APIs.
- `src/security/payloadSignature.js`: verificacao HMAC de integridade de payload.
- `src/security/logger.js`: logs estruturados, mascaramento e auditoria.
- `src/security/errorHandler.js`: erros seguros sem stack trace.

## Como executar

```bash
npm install
npm start
```

Usuarios de exemplo para demonstracao:

| Papel | Email | Senha |
| --- | --- | --- |
| administrador | admin@fordconecta.com.br | Admin@12345 |
| analista | analista@fordconecta.com.br | Analista@12345 |
| usuario | cliente@fordconecta.com.br | Cliente@12345 |
