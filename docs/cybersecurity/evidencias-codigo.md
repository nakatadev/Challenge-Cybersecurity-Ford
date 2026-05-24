# Evidencias de codigo para Cybersecurity

Este arquivo serve como guia para os prints da entrega. Cada item aponta onde o requisito aparece no codigo.

| Requisito | Evidencia no codigo |
| --- | --- |
| Validacao de entrada | `src/security/validation.js` |
| Limite de tamanho do payload | `src/server.js`, linha do `express.json({ limit: "100kb" })` |
| Sanitizacao contra XSS e command injection | `src/security/validation.js`, funcoes `safeText` e regex de bloqueio |
| Normalizacao de parametros | `src/security/validation.js`, schemas com `trim`, `toLowerCase`, `toUpperCase` e `coerce` |
| Tratamento seguro de erros | `src/security/errorHandler.js` |
| JWT com expiracao | `src/security/auth.js` |
| Controle por papeis RBAC | `src/security/auth.js` e rotas em `src/routes/*.js` |
| Rate limiting | `src/security/rateLimit.js` |
| CORS restrito e headers de seguranca | `src/server.js` |
| Assinatura HMAC de payload | `src/security/payloadSignature.js` |
| Logs estruturados e mascaramento | `src/security/logger.js` |
| Auditoria de acoes criticas | `src/security/logger.js` e chamadas `audit(...)` nas rotas |
| Protecao de dados em exemplos | `src/data/clientes.js`, com email e telefone mascarados |

## Prints recomendados

1. `src/server.js`: mostrar Helmet, CORS, limite de JSON, rate limit e rotas.
2. `src/security/validation.js`: mostrar schemas e bloqueio de HTML/comandos.
3. `src/security/auth.js`: mostrar assinatura/verificacao JWT e RBAC.
4. `src/security/payloadSignature.js`: mostrar HMAC e comparacao segura.
5. `src/security/logger.js`: mostrar logs com `redact` e auditoria.
6. `src/security/errorHandler.js`: mostrar resposta sem stack trace.

