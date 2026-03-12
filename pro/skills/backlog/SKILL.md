# /backlog

Gerencia tarefas com prioridades (ALTA, MÉDIA, BAIXA).

## Uso
```
/backlog              — ver tarefas pendentes
/backlog add "tarefa" — adicionar tarefa
/backlog done 3       — marcar como concluída
/backlog priorizar    — reorganizar por importância
```

## Formato BACKLOG.md
```markdown
## ALTA (Prioridade — Receita/Urgente)
- [ ] Tarefa crítica que gera receita ou é urgente

## MÉDIA (Produtividade)
- [ ] Melhoria importante mas não urgente

## BAIXA (Nice-to-have)
- [ ] Ideia futura, otimização

## Em Andamento
- [ ] 🔄 Tarefa sendo executada agora

## Concluídas
- [x] Tarefa feita (YYYY-MM-DD)
```

## Instruções
1. Ler BACKLOG.md
2. Executar a ação solicitada
3. Ao adicionar: classificar automaticamente a prioridade
4. Ao concluir: mover para "Concluídas" com data
5. Salvar BACKLOG.md atualizado
6. Mostrar resumo: X pendentes (Y alta, Z média)
