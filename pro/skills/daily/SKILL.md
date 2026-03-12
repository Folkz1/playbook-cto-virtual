# /daily

Briefing matinal completo. Roda ao iniciar o dia ou início de sessão.

## Pipeline

### 1. Git Status (todos os projetos)
Para cada projeto listado no CLAUDE.md:
```bash
cd <path> && git log -3 --format="%h %s (%ar)" && git status --porcelain | wc -l
```

### 2. BACKLOG.md
Ler BACKLOG.md e listar:
- Tarefas ALTA pendentes (prioridade)
- O que foi concluído recentemente
- O que está em andamento

### 3. WhatsApp (se módulo ativo)
Se tiver Evolution API configurada:
```
GET {{EVOLUTION_URL}}/chat/findChats/{{INSTANCE}}
```
Resumir mensagens recentes de clientes que precisam de ação.

### 4. Backend Orquestra (se configurado)
Se tiver Orquestra backend:
```
GET {{ORQUESTRA_URL}}/api/briefs?limit=1
GET {{ORQUESTRA_URL}}/api/messages?page_size=30
```

## Output
```
BOM DIA {{NOME}} - [data]

PENDENTE HOJE (priorizado)
  1. [!] Ação urgente
  2. [-] Ação normal
  3. [BACKLOG] Tarefa ALTA pendente

ENTREGUE RECENTE
  - Commits/deploys recentes

PROJETOS
  Projeto: branch | último commit | dirty files

WHATSAPP (se ativo)
  Cliente: resumo da mensagem

RECOMENDAÇÃO
  Priorizar X porque Y
```

## Regras
- Ser direto, sem enrolação
- Destacar o que GERA RECEITA primeiro
- Cruzar backlog com git para não repetir coisas já feitas
