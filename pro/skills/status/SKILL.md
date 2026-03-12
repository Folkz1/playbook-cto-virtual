# /status

Visão geral rápida de todos os projetos ativos.

## Uso
```
/status              — visão geral completa
/status git          — só estado git
/status backlog      — só tarefas pendentes
```

## O que verificar
1. `git status` — arquivos modificados, branch atual, se está limpo
2. `git log --oneline -5` — últimos 5 commits
3. BACKLOG.md — contagem de tarefas por prioridade
4. Testes — último resultado se disponível
5. Erros recentes — últimas falhas se houver

## Output
```
┌─────────────────────────────────────────────┐
│ STATUS — nome-projeto                       │
├─────────┬────────┬──────────┬───────────────┤
│ Branch  │ main   │ Clean    │ ✅            │
├─────────┴────────┴──────────┴───────────────┤
│ Últimos commits:                            │
│   a1b2c3d feat: add user dashboard          │
│   d4e5f6g fix: login redirect loop          │
├─────────────────────────────────────────────┤
│ Backlog:                                    │
│   ALTA:  2 pendentes                        │
│   MÉDIA: 3 pendentes                        │
│   BAIXA: 1 pendente                         │
└─────────────────────────────────────────────┘
```

## Multi-projeto
Se CLAUDE.md lista múltiplos projetos, mostrar tabela:
```
| Projeto    | Branch | Dirty | Último commit            | Backlog |
|------------|--------|-------|--------------------------|---------|
| meu-saas   | main   | ✅    | feat: add dashboard (2h) | 3 ALTA  |
| api-client | dev    | ⚠️ 3  | fix: auth bug (1d)       | 1 ALTA  |
```
