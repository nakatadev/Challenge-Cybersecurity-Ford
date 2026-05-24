# Logs, monitoramento e auditoria

## Formato de log

Logs devem ser estruturados em JSON para facilitar busca, alertas e correlacao.

```json
{
  "timestamp": "2026-05-24T22:10:00Z",
  "level": "info",
  "correlationId": "req_01HX9K2AA",
  "event": "lead.created",
  "userId": "user_123",
  "role": "analista",
  "ip": "192.0.2.10",
  "result": "success"
}
```

## Mascaramento

Campos proibidos em log:

- senha;
- tokens;
- chaves privadas;
- segredos HMAC;
- documento completo;
- telefone completo;
- email completo quando nao for necessario;
- payload completo de clientes ou veiculos.

Exemplos aceitos:

| Dado | Mascara |
| --- | --- |
| CPF/documento | `***.***.***-12` |
| telefone | `******7890` |
| email | `m***@dominio.com` |
| VIN | `1F***1234` |

## Eventos de auditoria

Registrar sempre:

- login bem-sucedido e falho;
- logout;
- renovacao de token;
- criacao, alteracao e exclusao de usuario;
- alteracao de papel;
- consulta de cliente 360;
- criacao de lead;
- exportacao de relatorio;
- chamada de predicao;
- alteracao de configuracao de seguranca.

## Alertas

| Evento | Regra | Severidade |
| --- | --- | --- |
| Falha de login | 5 falhas em 10 minutos | media |
| Forca bruta | 20 falhas por IP em 10 minutos | alta |
| Acesso negado | 10 respostas 403 por usuario em 15 minutos | media |
| Consulta massiva | mais de 500 clientes em 10 minutos | alta |
| Exportacao | qualquer exportacao fora do horario comercial | media |
| Mudanca de papel | qualquer alteracao para administrador | alta |

## Trilha de auditoria

Cada acao critica deve guardar:

- quem executou;
- papel do usuario;
- data e hora;
- origem da requisicao;
- recurso afetado;
- antes/depois quando houver mudanca de configuracao;
- resultado da operacao.

## Resposta a incidente

Fluxo minimo:

1. Identificar evento e escopo.
2. Bloquear usuario, token ou origem suspeita.
3. Preservar logs.
4. Validar se houve exposicao de dados.
5. Comunicar responsaveis do projeto.
6. Corrigir causa raiz.
7. Registrar aprendizado e atualizar controles.

