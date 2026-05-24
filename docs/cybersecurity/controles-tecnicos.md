# Controles tecnicos

## Validacao de entradas

As APIs devem validar corpo, parametros de rota e query string por schema. Requisicoes invalidas retornam HTTP 400 com mensagem curta e sem detalhes internos.

Exemplo de erro seguro:

```json
{
  "error": "VALIDATION_ERROR",
  "message": "Dados enviados em formato invalido.",
  "correlationId": "req_01HX9K2AA"
}
```

Exemplo de regras:

| Entrada | Validacao |
| --- | --- |
| `vin` | regex `^[A-HJ-NPR-Z0-9]{17}$` |
| `page` | inteiro entre 1 e 500 |
| `limit` | inteiro entre 1 e 100 |
| `marca` | lista permitida ou texto normalizado |
| `riscoEvasao` | `baixo`, `medio` ou `alto` |

## Sanitizacao

- Remover tags HTML de campos livres.
- Escapar dados exibidos na interface.
- Bloquear caracteres de controle.
- Usar allowlist para campos de ordenacao.
- Nao repassar entrada do usuario para shell, scripts ou caminhos de arquivo.

## Banco de dados

Regras obrigatorias:

- Queries parametrizadas.
- Usuario do banco com menor privilegio possivel.
- Migrações versionadas.
- Backups criptografados.
- Separacao entre banco de desenvolvimento, homologacao e producao.

## JWT

Claims minimas:

```json
{
  "sub": "user_123",
  "role": "analista",
  "iss": "ford-conecta",
  "aud": "ford-conecta-api",
  "iat": 1716570000,
  "exp": 1716570900
}
```

Boas praticas:

- algoritmo assimetrico recomendado: RS256 ou ES256;
- segredo/chave fora do repositorio;
- validacao de `issuer`, `audience`, `exp` e assinatura;
- refresh token armazenado com hash no banco;
- revogacao em logout ou suspeita de incidente.

## RBAC

| Recurso | usuario | analista | administrador |
| --- | --- | --- | --- |
| Ver proprio perfil | sim | sim | sim |
| Ver cliente 360 | nao | sim | sim |
| Criar lead | nao | sim | sim |
| Consultar predicao | nao | sim | sim |
| Exportar relatorio | nao | limitado | sim |
| Gerenciar usuarios | nao | nao | sim |
| Alterar politicas | nao | nao | sim |

## Rate limiting

| Endpoint | Limite |
| --- | --- |
| `POST /auth/login` | 5 tentativas por 10 minutos por IP/email |
| `POST /auth/refresh` | 20 por hora por usuario |
| `GET /clientes` | 100 por minuto por usuario |
| `POST /predicoes` | 30 por minuto por usuario |
| `POST /leads` | 60 por minuto por usuario |

## CORS

Permitir somente origens oficiais configuradas por ambiente:

- app mobile/cockpit publicado;
- ambiente de homologacao;
- localhost apenas em desenvolvimento.

Nao usar `*` em producao.

## Assinatura de payload

Para chamadas entre APIs e servicos internos, usar HMAC SHA-256 com timestamp para evitar alteracao e replay.

Headers sugeridos:

```http
X-Payload-Timestamp: 2026-05-24T22:00:00Z
X-Payload-Signature: sha256=<assinatura>
```

Validacoes:

- timestamp com janela maxima de 5 minutos;
- assinatura calculada sobre metodo, path, timestamp e body;
- comparacao em tempo constante.

## Tratamento seguro de erros

O cliente recebe apenas erro funcional. Stack trace, SQL, nomes de tabela, caminhos de arquivo e tecnologia usada ficam fora da resposta.

| Situacao | HTTP | Codigo |
| --- | --- | --- |
| Entrada invalida | 400 | `VALIDATION_ERROR` |
| Nao autenticado | 401 | `UNAUTHORIZED` |
| Sem permissao | 403 | `FORBIDDEN` |
| Recurso nao encontrado | 404 | `NOT_FOUND` |
| Muitas requisicoes | 429 | `RATE_LIMITED` |
| Erro interno | 500 | `INTERNAL_ERROR` |

