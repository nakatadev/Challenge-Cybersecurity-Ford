# Privacidade, retencao e descarte

## Dados protegidos

A Ford Conecta trata como sensiveis os dados que identificam cliente, veiculo, historico de manutencao, comportamento de compra e predicoes de risco.

Exemplos:

- nome, email, telefone e documento;
- VIN e placa;
- historico de manutencao;
- perfil comportamental;
- risco de evasao;
- ofertas, lembretes e interacoes comerciais;
- dados usados no motor de Machine Learning.

## Principios

- Coletar apenas dados necessarios para retencao pos-venda.
- Separar identificadores pessoais de dados analiticos sempre que possivel.
- Proteger dados em repouso, transito, logs e backups.
- Documentar endpoints que expõem dados.
- Registrar acesso a dados de cliente e consultas massivas.

## Pseudonimizacao para ML

Antes de treinar modelos:

- trocar `clienteId` por identificador tecnico;
- remover nome, email, telefone, documento e endereco;
- manter somente atributos relevantes para treinamento;
- armazenar a tabela de correspondencia em ambiente protegido e separado;
- impedir uso de variaveis futuras no modelo preditivo.

## Retencao

| Categoria | Prazo | Acao |
| --- | --- | --- |
| Cadastro ativo de cliente | enquanto houver relacao comercial | manter protegido |
| Leads convertidos | 24 meses apos conclusao | anonimizar |
| Leads descartados | 12 meses | anonimizar ou excluir |
| Historico de manutencao | 5 anos | arquivar criptografado |
| Logs comuns | 180 dias | excluir |
| Auditoria critica | 5 anos | manter criptografado |
| Datasets de ML | ate fim da finalidade | excluir ou anonimizar |

## Descarte seguro

O descarte deve ocorrer por job agendado, com registro de auditoria contendo data, quantidade de registros e categoria removida. O log nao deve guardar conteudo dos registros descartados.

## Exposicao acidental

Medidas de prevencao:

- `.env` e segredos fora do Git;
- dumps de banco fora do repositorio;
- mascaramento de dados em logs;
- revisao antes de exportar relatorios;
- permissao especifica para exportacao;
- bloqueio de endpoints nao documentados em producao.

