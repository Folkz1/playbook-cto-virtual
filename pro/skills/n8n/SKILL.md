# /n8n [ação] [args]

Gerencia workflows N8N via API.

## Credenciais (configurar no setup)
- **URL**: {{N8N_URL}}
- **API Key**: {{N8N_API_KEY}}

## Ações

### list
Listar workflows com status (active/inactive).
```
GET /api/v1/workflows?limit=100
```

### get <workflow_id>
Detalhes de um workflow.
```
GET /api/v1/workflows/{id}
```

### executions <workflow_id> [--limit N]
Listar execuções recentes.
```
GET /api/v1/executions?workflowId={id}&limit={N}
```

### activate <workflow_id>
```
PATCH /api/v1/workflows/{id}
body: {"active": true}
```

### deactivate <workflow_id>
```
PATCH /api/v1/workflows/{id}
body: {"active": false}
```

### trigger <workflow_id> [--data JSON]
Executar manualmente.
```
POST /api/v1/workflows/{id}/run
```

### stats
Resumo: total workflows, ativos, execuções recentes.

### import <file.json>
```
POST /api/v1/workflows
```

### export <workflow_id>
```
GET /api/v1/workflows/{id}
```

## Template de Chamada
```bash
curl -s -H "X-N8N-API-KEY: $N8N_KEY" "$N8N_URL/api/v1/workflows"
```
