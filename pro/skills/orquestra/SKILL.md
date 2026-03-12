# /orquestra [ação] [args]

Central de inteligência. CRM, RAG, briefings, WhatsApp, gravações.

## Credenciais (configurar no setup)
- **Backend**: {{ORQUESTRA_URL}}
- **Token**: {{ORQUESTRA_TOKEN}}

## Ações

### status
Visão geral: contatos, memória, mensagens.
```
GET /api/contacts
GET /api/memory/stats
```

### msgs [busca]
Buscar mensagens.
```
GET /api/messages?search=<busca>&page_size=20
```

### conversa <contato>
Ver conversa completa de um contato.
```
GET /api/contacts?search=<contato>  → pegar contact_id
GET /api/messages/conversation/{contact_id}
```

### rag <query>
Busca semântica na memória vetorial (pgvector).
```
GET /api/memory/search?q=<query>&limit=10
```

### brief
Briefing diário gerado por IA.
```
GET /api/briefs              → último
POST /api/briefs/generate    → gerar novo
```

### contatos [busca]
```
GET /api/contacts?search=<busca>
```

### projetos
```
GET /api/projects
```

### ingest <texto>
Ingerir conteúdo na memória semântica.
```
POST /api/memory/ingest
body: {"content": "...", "source_type": "manual"}
```

### agendar <telefone> <horário> <mensagem>
Agendar envio de WhatsApp.
```
POST /api/scheduled-messages
body: {"phone": "...", "message_text": "...", "scheduled_for": "..."}
```

## Stack Técnica
- Backend: FastAPI + PostgreSQL + pgvector
- RAG: embeddings text-embedding-3-small, HNSW cosine similarity
- WhatsApp: Evolution API v2
- Briefing: Claude Sonnet, cron diário
